import {
  BoxGeometry,
  BufferGeometry,
  Color,
  CylinderGeometry,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  LatheGeometry,
  LineBasicMaterial,
  LineSegments,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshToonMaterial,
  Plane,
  Quaternion,
  ShaderMaterial,
  Shape,
  Sphere,
  Vector2,
  Vector3,
  type Raycaster,
} from 'three';
import type { TombPart } from './tombFile';
import { SKY_LAYER } from '../../../engine/render/LookPipeline';
import { createRandom } from '../../../engine/utils/random';
import { yieldToMain } from '../../../engine/utils/yieldToMain';
import { applyExploreFocus, createToonPlaster, type MonumentModel } from '../../../engine/stages/shared/monument';
import { DIM, domeRadius, MODEL_URL, MOON_DIRECTION, PLASTER, PLINTH_TOP, REST, SCALE, SEED, SHIFT, TAJ, TINT, WATER_Y, type TajState } from './tajMahalConfig';

/** The parts of the maquette that have a card in the Explore chapter (ids of the cards in src/cities/taj-mahal/story.ts). */
export type TajPart = 'terrace' | 'plinth' | 'tomb' | 'dome' | 'pishtaq' | 'minarets' | 'mosque' | 'guesthouse' | 'jali' | 'mumtaz' | 'shahjahan' | 'scaffold' | 'canal';

type BatchName = 'boxes' | 'cylinders' | 'domes' | 'arches' | 'cones';

/** What an instanced piece does with the state. */
type Role =
  | { kind: 'terrace' }
  /** Cypresses, jets and tank of the canal: they rise with the plinth. */
  | { kind: 'garden' }
  /** A panel of the bands of letters: `order` 0..1 is when it arrives in the build (from the axis out), `side` -1 west, 1 east, `share` its height over the arch (0..1). */
  | { kind: 'letter'; order: number; side: number; share: number }
  | { kind: 'wing'; from: number; to: number }
  | { kind: 'inside'; what: 'floor' | 'screen' | 'mumtaz' | 'shahjahan' }
  | { kind: 'scaffold'; what: 'pole' | 'ledger' | 'tarp'; y: number };

interface Piece {
  part: TajPart;
  tint: number;
  /** Center of the base (meters, `y` over the pedestal), size and turn about the vertical. */
  position: Vector3;
  size: Vector3;
  turn: number;
  role: Role;
}

interface Batch {
  mesh: InstancedMesh;
  pieces: Piece[];
}

/**
 * A mesh of the imported tomb. Its geometry is around its own origin, which is where it grows from and where it turns: the foot of a
 * minaret, the base of a slab. `order` 0..1 is when it arrives in the build (from the axis out) and `side` -1 west, 0 on the axis,
 * 1 east (a pair arrives together); `upper` goes away when the chamber opens; `diagonal` slides in along both axes.
 */
interface TombGroup {
  node: string;
  parts: readonly TajPart[];
  order: number;
  side: number;
  upper?: boolean;
  /** The scaffold darkens it (it erases the onion). */
  covered?: boolean;
  /** Minarets: they lean outward along this diagonal. */
  lean?: { dirX: number; dirZ: number };
  diagonal?: boolean;
}

/** The nodes of `taj.glb` and what each one does. The pairs of the build: body center, then the sides, then the crown, the small domes, the minarets by diagonals. */
const TOMB: readonly TombGroup[] = [
  { node: 'TAJ_plinth', parts: ['plinth'], order: 0, side: 0 },
  { node: 'TAJ_body_C', parts: ['tomb', 'pishtaq'], order: 0, side: 0 },
  { node: 'TAJ_body_W', parts: ['tomb', 'pishtaq'], order: 0.14, side: -1 },
  { node: 'TAJ_body_E', parts: ['tomb', 'pishtaq'], order: 0.14, side: 1 },
  { node: 'TAJ_crown', parts: ['dome', 'tomb'], order: 0.5, side: 0, upper: true, covered: true },
  { node: 'TAJ_chhatri_W', parts: ['dome'], order: 0.72, side: -1, upper: true },
  { node: 'TAJ_chhatri_E', parts: ['dome'], order: 0.72, side: 1, upper: true },
  { node: 'TAJ_minaret_WS', parts: ['minarets'], order: 0.84, side: -1, diagonal: true, lean: { dirX: -Math.SQRT1_2, dirZ: Math.SQRT1_2 } },
  { node: 'TAJ_minaret_EN', parts: ['minarets'], order: 0.84, side: 1, diagonal: true, lean: { dirX: Math.SQRT1_2, dirZ: -Math.SQRT1_2 } },
  { node: 'TAJ_minaret_ES', parts: ['minarets'], order: 0.96, side: 1, diagonal: true, lean: { dirX: Math.SQRT1_2, dirZ: Math.SQRT1_2 } },
  { node: 'TAJ_minaret_WN', parts: ['minarets'], order: 0.96, side: -1, diagonal: true, lean: { dirX: -Math.SQRT1_2, dirZ: -Math.SQRT1_2 } },
];

interface TombMesh {
  group: TombGroup;
  mesh: Mesh<BufferGeometry, MeshToonMaterial>;
  /** Where its origin stands in the model (meters, `y` over the pedestal). */
  anchor: Vector3;
}

/** A mesh smaller than this share of its size is hidden (uniform scale, so no axis ever collapses alone). */
const MIN_SCALE = 0.004;

/** How the build is spread: a piece takes `WINDOW` of the progress to arrive, how high it falls from, how far it slides in from the axis. */
const WINDOW = 0.18;
const LIFT = 9;
const SLIDE = 0.4;
/** The letters: how much the biggest one outgrows the smallest when `script` is 1 (about 1.3×), and the panels of a band. */
const LETTER = { grow: 0.26, pitch: 1.9, thickness: 0.3, panels: 8 } as const;
/** The scaffold: poles around the dome, rings of ledgers every `ring` meters. */
const POLES = 56;
const RINGS = { count: 11, gap: 2.2, chords: 28 } as const;
const AXIS_WIDTH = 1.6;
/** Tone by instance: how much a plaster piece may be darker than its tint, so the light draws each one a little different. */
const TONE_SPREAD = 0.08;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (value: number) => {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
};
/** Share of its arrival a piece with `order` has made for the build progress `mirror`. */
const arrive = (order: number, mirror: number) => smooth((mirror - order * (1 - WINDOW)) / WINDOW);
/** Size factor of a letter at `share` of the height: every one the same at `script` 0, growing with the height at 1. */
const letterSize = (share: number, script: number) => 1 + script * (share - 0.5) * LETTER.grow;
/** The accent that runs along the front of the scaffold: the ring at the front and the one right below it. */
const frontGlow = (y: number, scaffold: number) => {
  if (scaffold < 0.002 || scaffold > 0.998) return 0;
  const front = TAJ.scaffold.from + (TAJ.scaffold.to - TAJ.scaffold.from) * scaffold;
  return clamp01(1 - Math.abs(front - y) / 3.5);
};
/** Radius of the onion dome (0..1 of its width) at `u` (0..1 of its height): the same curve is in the water shader. */
const onion = (u: number) => {
  if (u < 0.1) return 0.6 + 0.4 * u;
  if (u < 0.32) return 0.64 + 0.36 * Math.sin(((u - 0.1) / 0.22) * (Math.PI / 2));
  return 0.12 + 0.88 * Math.max(Math.cos(((u - 0.32) / 0.68) * Math.PI * 0.5), 0) ** 0.85;
};
const TONED = new Set<number>([TINT.pale, TINT.terrace, TINT.screen, TINT.sandstone, TINT.shade, TINT.band, TINT.blind, TINT.cypress]);

const matrix = new Matrix4();
const position = new Vector3();
const scale = new Vector3();
const rotation = new Quaternion();
const lean = new Vector3();
const UP = new Vector3(0, 1, 0);
const color = new Color();
const plasterColor = new Color(PLASTER.color);
const accent = new Color(TINT.accent);
const ground = new Color(TINT.ground);
const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

interface TombSource {
  group: TombGroup;
  geometry: BufferGeometry;
  anchor: Vector3;
}

/** Loads the tomb (meshopt GLB, positions only) and makes its normals, in a worker (on the main thread if there is none). Nothing is written anywhere but the returned list, so a stale load cannot touch a newer one. */
async function loadTomb(): Promise<TombSource[]> {
  const nodes = TOMB.map((group) => group.node);
  const parts = await readTombOffThread(nodes);
  return TOMB.map((group) => {
    const part = parts.find((candidate) => candidate.node === group.node);
    if (!part) throw new Error(`taj.glb has no ${group.node}`);
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(part.position, 3));
    geometry.setAttribute('normal', new Float32BufferAttribute(part.normal, 3));
    // The model's origin is the bottom of the plinth, which stands on the terrace.
    return { group, geometry, anchor: new Vector3(part.origin[0], TAJ.terrace.height + part.origin[1], part.origin[2]) };
  });
}

async function readTombOffThread(nodes: string[]): Promise<TombPart[]> {
  const onMainThread = async () => {
    const { readTomb } = await import('./tombFile');
    return readTomb(await (await fetch(MODEL_URL)).arrayBuffer(), nodes);
  };
  if (typeof Worker === 'undefined') return onMainThread();
  const worker = new Worker(new URL('./tombWorker.ts', import.meta.url), { type: 'module' });
  try {
    return await new Promise<TombPart[]>((resolve, reject) => {
      worker.onmessage = ({ data }) => (data.error ? reject(new Error(data.error)) : resolve(data.parts));
      worker.onerror = reject;
      worker.postMessage({ url: MODEL_URL, nodes });
    });
  } catch {
    return onMainThread();
  } finally {
    worker.terminate();
  }
}

/**
 * The canal. A slab of water on the pedestal, out of the ink and AO passes, with a moving surface. The reflection of the tomb is
 * drawn analytically: the ray that bounces off the water toward the eye is followed up to the vertical plane of each part (the
 * facade, the dome, the small domes, the minarets, the wings) and tested against its outline, as the state of the maquette has it.
 * The tomb is reflected as if it stood right at the edge of the water. A glint of the moon shows where the ray meets it.
 */
function createWaterMaterial(origin: Vector3) {
  return new ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uScale: { value: SCALE },
      uOrigin: { value: origin.clone() },
      uBuilt: { value: 1 },
      uWings: { value: 0 },
      uOpen: { value: 0 },
      uScaffold: { value: 0 },
      uHighlight: { value: 0 },
      uMoon: { value: new Vector3(...MOON_DIRECTION) },
      uDeep: { value: new Color(0x06140b) },
      uShallow: { value: new Color(0x1b3d33) },
      uSky: { value: new Color(0x9db4c8) },
      uMarble: { value: new Color(0xe9e4d8) },
      uAccent: { value: new Color(TINT.accent) },
    },
    vertexShader: `
      varying vec3 vWorld; varying vec3 vNormal;
      void main() {
        vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
      }`,
    fragmentShader: `
      uniform float uTime; uniform float uScale; uniform float uBuilt; uniform float uWings; uniform float uOpen; uniform float uScaffold; uniform float uHighlight;
      uniform vec3 uOrigin; uniform vec3 uMoon; uniform vec3 uDeep; uniform vec3 uShallow; uniform vec3 uSky; uniform vec3 uMarble; uniform vec3 uAccent;
      varying vec3 vWorld; varying vec3 vNormal;

      float rect(vec2 q, vec2 c, vec2 h) {
        vec2 d = abs(q - c) - h;
        return 1.0 - smoothstep(-0.3, 0.3, max(d.x, d.y));
      }
      // Where the reflected ray p + t r crosses the vertical plane z = zp: x, height over the water, and 1 if it does.
      vec3 onPlane(vec3 p, vec3 r, float zp) {
        if (r.z > -0.0001) return vec3(0.0);
        float t = (zp - p.z) / r.z;
        if (t < 0.0) return vec3(0.0);
        return vec3(p.x + t * r.x, t * r.y, 1.0);
      }
      // Radius of the dome of the model at height y over the plinth (same curve as domeRadius in tajMahalConfig); -1 outside it.
      float domeRadius(float y) {
        if (y < 24.25 || y > 40.45) return -1.0;
        if (y < 30.5) return 11.4;
        float share = (y - 30.5) / 9.95;
        return 11.4 * sqrt(max(1.0 - share * share, 0.0));
      }
      // 1 where the tomb, as the story has it now, is seen in the water (the arrival windows are the ones of arrive() in TajMahal.ts).
      float tombMask(vec3 p, vec3 r) {
        float m = 0.0;
        float centerOn = smoothstep(0.0, 0.18, uBuilt);
        float sidesOn = smoothstep(0.115, 0.295, uBuilt);
        float crownOn = smoothstep(0.41, 0.59, uBuilt) * (1.0 - uOpen);
        float smallOn = smoothstep(0.59, 0.77, uBuilt) * (1.0 - uOpen);
        float minaretA = smoothstep(0.69, 0.87, uBuilt);
        float minaretB = smoothstep(0.79, 0.97, uBuilt);
        float wingsOn = smoothstep(0.1, 0.7, uWings);
        // Facade of the tomb: the great arch, the walls on each side of it and the wall corners.
        vec3 a = onPlane(p, r, 25.0);
        if (a.z > 0.0) {
          m = max(m, centerOn * rect(a.xy, vec2(0.0, 8.4), vec2(10.8, 8.4)));
          m = max(m, centerOn * rect(a.xy, vec2(0.0, 11.0), vec2(9.8, 11.0)));
          m = max(m, sidesOn * rect(a.xy, vec2(-17.4, 8.4), vec2(6.6, 8.4)));
          m = max(m, sidesOn * rect(a.xy, vec2(17.4, 8.4), vec2(6.6, 8.4)));
        }
        // Drum, dome and finial (center plane); under the scaffold, a cylinder with a flat top.
        vec3 b = onPlane(p, r, 0.0);
        if (b.z > 0.0) {
          float cover = smoothstep(0.02, 0.2, uScaffold);
          float top = 17.7 + 24.8 * uScaffold;
          float radius = domeRadius(b.y);
          float dome = crownOn * (1.0 - smoothstep(-0.3, 0.3, abs(b.x) - radius)) * step(0.0, radius);
          m = max(m, crownOn * rect(b.xy, vec2(0.0, 21.5), vec2(10.8, 4.2)));
          m = max(m, dome * (1.0 - cover));
          m = max(m, cover * rect(b.xy, vec2(0.0, (17.7 + top) * 0.5), vec2(13.2, (top - 17.7) * 0.5 + 0.001)));
          m = max(m, crownOn * rect(b.xy, vec2(0.0, 41.3), vec2(4.3, 1.75)));
          m = max(m, crownOn * rect(b.xy, vec2(0.0, 46.6), vec2(0.7, 3.2)));
        }
        // The small domes of the roof (south pair).
        vec3 c = onPlane(p, r, 14.2);
        if (c.z > 0.0) {
          for (int i = 0; i < 2; i++) {
            float x = i == 0 ? -14.2 : 14.2;
            m = max(m, smallOn * rect(c.xy, vec2(x, 22.9), vec2(3.2, 6.4)));
          }
        }
        // Minarets (south pair: one of each diagonal).
        vec3 d = onPlane(p, r, 44.9);
        if (d.z > 0.0) {
          m = max(m, minaretA * rect(d.xy, vec2(-44.9, 17.5), vec2(3.4, 17.5)));
          m = max(m, minaretB * rect(d.xy, vec2(44.9, 17.5), vec2(3.4, 17.5)));
        }
        // Mosque and guest house.
        vec3 e = onPlane(p, r, 28.0);
        if (e.z > 0.0) {
          for (int i = 0; i < 2; i++) {
            float x = i == 0 ? -99.0 : 99.0;
            m = max(m, wingsOn * rect(e.xy, vec2(x, 5.0), vec2(12.0, 5.0)));
            m = max(m, wingsOn * rect(e.xy, vec2(x, 12.5), vec2(5.4, 3.0)));
          }
        }
        return m;
      }
      void main() {
        if (vNormal.y < 0.5) {
          gl_FragColor = vec4(uDeep, 0.7);
          return;
        }
        vec3 p = (vWorld - uOrigin) / uScale;
        vec3 eye = (cameraPosition - uOrigin) / uScale;
        float t = uTime;
        vec3 view = normalize(p - eye);
        vec3 r = vec3(view.x, -view.y, view.z);
        // Slow swells and the pale sky at a grazing angle.
        float swell = sin(p.x * 0.9 + t * 0.5) * 0.5 + sin(p.z * 0.35 - t * 0.4) * 0.5;
        vec3 color = mix(uDeep, uShallow, 0.5 + 0.25 * swell);
        float fresnel = pow(1.0 - clamp(-view.y, 0.0, 1.0), 3.0);
        color = mix(color, uSky, fresnel * 0.35);
        // The tomb in the water, a little wobbly: 35 % of the marble.
        vec3 wobble = normalize(r + vec3(0.012 * sin(p.z * 0.6 + t * 0.9), 0.0, 0.0));
        float mirror = tombMask(p, wobble);
        color = mix(color, uMarble, mirror * 0.38);
        // The moon on the water.
        float toMoon = max(dot(r, uMoon), 0.0);
        color += vec3(0.86, 0.9, 0.95) * (pow(toMoon, 160.0) + 0.5 * pow(toMoon, 30.0)) * 0.5 * (1.0 - 0.5 * mirror);
        color = mix(color, uAccent, uHighlight * 0.5);
        gl_FragColor = vec4(color, 0.94);
      }`,
    transparent: true,
    depthWrite: false,
    fog: false,
  });
}

/**
 * The Taj Mahal as a marble maquette (docs/ART-DIRECTION.md §6, docs/briefs/taj-mahal.md): the real plan in meters (`tajMahalConfig`),
 * made so that every chapter is a rule of composition: the tomb is built in pairs from the axis (each piece with its twin),
 * the letters of the south arch grow with the height, the crown (roof, drum and dome) goes to an outline to show the chamber, and the
 * scaffold of 1942 climbs from the roof. The tomb is an imported model (`taj.glb`, eleven meshes, each with its own toon material of
 * the common plaster); around it, five instanced draw calls (boxes, cylinders, domes, arches, cones) tinted per instance, the water,
 * the line of the axis, and two lines (the outline and the arc of the lean). `setState` is a pure function of the state.
 */
export class TajMahal implements MonumentModel<TajState> {
  readonly root = new Group();
  private readonly plaster = createToonPlaster(PLASTER.color, PLASTER.bands);
  private readonly random = createRandom(SEED);
  private readonly geometries: BufferGeometry[] = [];
  private readonly batches: Batch[] = [];
  private readonly tomb: TombMesh[] = [];
  private readonly pieces: Record<BatchName, Piece[]> = { boxes: [], cylinders: [], domes: [], arches: [], cones: [] };
  private state: TajState = { ...REST };
  private highlight: TajPart | null = null;
  private matricesPlaced = false;
  private waterTime = 0;
  private readonly water: Mesh<BoxGeometry, ShaderMaterial>;
  private readonly canalLine: Mesh<BoxGeometry, MeshBasicMaterial>;
  private readonly terraceLine: Mesh<BoxGeometry, MeshBasicMaterial>;
  private readonly outline: LineSegments<BufferGeometry, LineBasicMaterial>;
  private readonly fall: LineSegments<BufferGeometry, LineBasicMaterial>;
  private readonly waterPlane = new Plane(new Vector3(0, 1, 0), -WATER_Y * SCALE);
  private readonly hit = new Vector3();

  private constructor() {
    this.root.name = 'taj-mahal';
    this.root.scale.setScalar(SCALE);
    // The tomb is moved north on the pedestal: the long garden takes the south.
    this.root.position.set(0, 0, -SHIFT * SCALE);
    this.geometries.push(new BoxGeometry(1, 1, 1));

    const { canal, terrace } = TAJ;
    this.water = new Mesh(new BoxGeometry(1, 1, 1), createWaterMaterial(this.root.position));
    this.water.name = 'taj-canal';
    this.water.layers.set(SKY_LAYER);
    this.water.frustumCulled = false;
    this.water.scale.set(canal.width, WATER_Y, canal.to - canal.from);
    this.water.position.set(0, WATER_Y / 2, (canal.from + canal.to) / 2);

    const lineMaterial = () => new MeshBasicMaterial({ color: TINT.accent });
    this.canalLine = new Mesh(new BoxGeometry(1, 1, 1), lineMaterial());
    this.terraceLine = new Mesh(new BoxGeometry(1, 1, 1), lineMaterial());
    for (const line of [this.canalLine, this.terraceLine]) {
      line.name = 'taj-axis';
      line.layers.set(SKY_LAYER);
      line.frustumCulled = false;
      line.visible = false;
    }
    this.canalLine.userData.length = canal.to - canal.from;
    this.terraceLine.userData.length = terrace.depth;

    this.outline = new LineSegments(this.buildOutline(), new LineBasicMaterial({ color: 0xede7da, transparent: true, opacity: 0, depthWrite: false }));
    this.outline.name = 'taj-outline';
    this.fall = new LineSegments(this.buildFall(), new LineBasicMaterial({ color: TINT.accent, transparent: true, opacity: 0, depthWrite: false }));
    this.fall.name = 'taj-fall';
    for (const lines of [this.outline, this.fall]) {
      lines.layers.set(SKY_LAYER);
      lines.frustumCulled = false;
      lines.visible = false;
    }
    this.root.add(this.water, this.canalLine, this.terraceLine, this.outline, this.fall);
  }

  /** Loads the tomb, then builds the rest in slices (the garden, the chamber and the wings, then the scaffold), handing the main thread back between them. */
  static async create() {
    const source = await loadTomb();
    await yieldToMain();
    const model = new TajMahal();
    model.buildBase();
    model.buildLetters();
    model.buildGarden();
    await yieldToMain();
    model.buildChamber();
    model.buildWings();
    await yieldToMain();
    model.buildScaffold();
    model.buildTomb(source);
    model.assemble();
    return model;
  }

  // ---------- Lines ----------

  /** Outline of what goes away when the chamber opens: the roof, the drum and the dome (a thin line, in tint). */
  private buildOutline() {
    const { body, drum, dome } = TAJ;
    const points: number[] = [];
    const segment = (a: number[], b: number[]) => points.push(...a, ...b);
    const loop = (ring: number[][]) => ring.forEach((point, index) => segment(point, ring[(index + 1) % ring.length]));
    const edge = body.half - body.chamfer;
    const plan = [[edge, body.half], [body.half, edge], [body.half, -edge], [edge, -body.half], [-edge, -body.half], [-body.half, -edge], [-body.half, edge], [-edge, body.half]];
    loop(plan.map(([x, z]) => [x, PLINTH_TOP + body.lower, z]));
    const circle = (radius: number, y: number, steps = 28) => Array.from({ length: steps }, (_, step) => [Math.cos((step / steps) * Math.PI * 2) * radius, PLINTH_TOP + y, Math.sin((step / steps) * Math.PI * 2) * radius]);
    loop(circle(drum.radius, drum.from));
    loop(circle(drum.radius, drum.to));
    const meridians = 8;
    for (let index = 0; index < meridians; index++) {
      const angle = (index / meridians) * Math.PI * 2;
      const steps = 14;
      // From the widest point up the shoulder, the steps follow an angle so they bunch up toward the top.
      const profile = Array.from({ length: steps + 1 }, (_, step) => {
        const y = dome.widest + Math.sin((step / steps) * (Math.PI / 2)) * (dome.to - dome.widest);
        const radius = step === steps ? 0 : domeRadius(y);
        return [Math.cos(angle) * radius, PLINTH_TOP + y, Math.sin(angle) * radius];
      });
      profile.forEach((point, step) => {
        if (step > 0) segment(profile[step - 1], point);
      });
      if (index < 4) segment([Math.cos(angle) * drum.radius, PLINTH_TOP + drum.from, Math.sin(angle) * drum.radius], [Math.cos(angle) * drum.radius, PLINTH_TOP + drum.to, Math.sin(angle) * drum.radius]);
    }
    for (const y of [dome.widest - 5, dome.widest, dome.widest + 5, dome.widest + 8.5]) loop(circle(domeRadius(y), y, 24));
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(points, 3));
    return geometry;
  }

  /** Arc that the tip of each minaret would draw if it fell outward: it ends well past the plinth. */
  private buildFall() {
    const { minaret } = TAJ;
    const points: number[] = [];
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const dirX = sx / Math.SQRT2;
        const dirZ = sz / Math.SQRT2;
        const steps = 18;
        let previous: number[] | null = null;
        for (let step = 0; step <= steps; step++) {
          const angle = (step / steps) * toRadians(88);
          const point = [sx * minaret.at + dirX * minaret.height * Math.sin(angle), PLINTH_TOP + minaret.height * Math.cos(angle), sz * minaret.at + dirZ * minaret.height * Math.sin(angle)];
          if (previous) points.push(...previous, ...point);
          previous = point;
        }
      }
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(points, 3));
    return geometry;
  }

  // ---------- Building the pieces (real meters) ----------

  /** A plaster tint a little darker, at random but always the same: no two pieces take the light alike. */
  private tone(tint: number) {
    if (!TONED.has(tint)) return tint;
    return color.setHex(tint).multiplyScalar(1 - this.random() * TONE_SPREAD).getHex();
  }

  /** A piece, `y` over the pedestal. */
  private add(group: BatchName, part: TajPart, role: Role, tint: number, at: [number, number, number], size: [number, number, number], turn = 0) {
    this.pieces[group].push({ part, tint: this.tone(tint), position: new Vector3(...at), size: new Vector3(...size), turn, role });
  }

  /** Same, with the height counted from the top of the plinth. */
  private addOnPlinth(group: BatchName, part: TajPart, role: Role, tint: number, x: number, y: number, z: number, size: [number, number, number], turn = 0) {
    this.add(group, part, role, tint, [x, PLINTH_TOP + y, z], size, turn);
  }

  /** The terrace of the river. The plinth, the tomb and the minarets come from the model. */
  private buildBase() {
    const { terrace } = TAJ;
    this.add('boxes', 'terrace', { kind: 'terrace' }, TINT.terrace, [0, 0, 0], [terrace.length, terrace.height, terrace.depth]);
  }

  /** Letters of the south arch: a vertical band on each side of the opening and one over it, panels that grow with the height. */
  private buildLetters() {
    const front = TAJ.pishtaq.front + 0.25;
    const letter = (u: number, y: number, width: number, height: number) => {
      const share = clamp01((y + height / 2) / 22);
      this.addOnPlinth('boxes', 'pishtaq', { kind: 'letter', order: 0.06, side: Math.sign(u), share }, TINT.letters, u, y, front, [width, height, LETTER.thickness]);
    };
    for (const u of [-7.85, 7.85]) for (let index = 0; index < LETTER.panels; index++) letter(u, 1.2 + index * LETTER.pitch, 1.2, 1.45);
    for (let index = 0; index < 6; index++) letter(-4.75 + index * LETTER.pitch, 17.4, 1.45, 1.2);
  }

  /** The tomb: one mesh per piece of the build, each with its own copy of the common plaster (the color of each is set by state). */
  private buildTomb(source: TombSource[]) {
    for (const { group, geometry, anchor } of source) {
      const mesh = new Mesh(geometry, this.plaster.material.clone());
      mesh.name = `taj-${group.node}`;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      mesh.position.copy(anchor);
      this.tomb.push({ group, mesh, anchor });
      this.root.add(mesh);
    }
  }

  /** The garden: cypress rows along the canal, jets on the axis and the raised tank at the middle. They go with the plinth. */
  private buildGarden() {
    const { canal } = TAJ;
    const garden: Role = { kind: 'garden' };
    const middle = (canal.from + canal.to) / 2;
    for (let z = canal.from + 8; z <= canal.to - 6; z += 10) {
      for (const sign of [-1, 1]) this.add('cones', 'canal', garden, TINT.cypress, [sign * (canal.width / 2 + 4.5), 0, z], [2.1, 10.5 + this.random() * 3, 2.1]);
    }
    for (let z = canal.from + 12; z < canal.to; z += 12) {
      if (Math.abs(z - middle) > 9) this.add('cylinders', 'canal', garden, TINT.pale, [0, WATER_Y, z], [0.3, 2.4, 0.3]);
    }
    this.add('cylinders', 'canal', garden, TINT.shade, [0, 0, middle], [8.2, 1.1, 8.2]);
    this.add('cylinders', 'canal', garden, TINT.pale, [0, 1.1, middle], [0.4, 3, 0.4]);
  }

  /** The octagonal chamber: floor, the screen in 24 panels, the cenotaph of Mumtaz at the center and the one of Shah Jahan to the west. */
  private buildChamber() {
    const { body, chamber } = TAJ;
    this.addOnPlinth('boxes', 'tomb', { kind: 'inside', what: 'floor' }, TINT.floor, 0, 0, 0, [2 * body.hole, 0.4, 2 * body.hole]);
    for (let side = 0; side < 8; side++) {
      const angle = (side * Math.PI) / 4;
      for (const step of [-1, 0, 1]) {
        const along = step * (chamber.side / 3);
        const x = Math.cos(angle) * chamber.apothem - Math.sin(angle) * along;
        const z = Math.sin(angle) * chamber.apothem + Math.cos(angle) * along;
        this.addOnPlinth('boxes', 'jali', { kind: 'inside', what: 'screen' }, TINT.screen, x, 0.4, z, [chamber.side / 3 - 0.3, chamber.screen, 0.35], -(angle + Math.PI / 2));
      }
    }
    this.addOnPlinth('boxes', 'mumtaz', { kind: 'inside', what: 'mumtaz' }, TINT.marble, 0, 0.4, 0, [2.3, 1.7, 3.9]);
    this.addOnPlinth('boxes', 'shahjahan', { kind: 'inside', what: 'shahjahan' }, TINT.marble, -4.7, 0.4, 0, [2.7, 2, 4.5]);
    this.addOnPlinth('boxes', 'shahjahan', { kind: 'inside', what: 'shahjahan' }, TINT.marble, -4.7, 2.4, 0.4, [0.55, 0.35, 1.15]);
  }

  /** The mosque (west) and the guest house (east): a block, its niche toward the axis and three domes, in sandstone. */
  private buildWings() {
    const { wing, terrace } = TAJ;
    for (const sign of [-1, 1]) {
      const part: TajPart = sign < 0 ? 'mosque' : 'guesthouse';
      const x = sign * wing.x;
      const facing = -sign;
      this.add('boxes', part, { kind: 'wing', from: 0, to: 0.6 }, TINT.sandstone, [x, terrace.height, 0], [wing.width, wing.height, wing.length]);
      this.add('arches', part, { kind: 'wing', from: 0.3, to: 0.8 }, TINT.arch, [x + facing * (wing.width / 2), terrace.height + 0.8, 0], [7, 8.5, 0.5], Math.atan2(facing, 0));
      for (const z of [-17, 0, 17]) {
        const radius = z === 0 ? 6.5 : 5.2;
        this.add('domes', part, { kind: 'wing', from: 0.45, to: 1 }, TINT.sandstone, [x, terrace.height + wing.height, z], [radius, radius * 1.35, radius]);
      }
    }
  }

  /** The scaffold of 1942: poles and rings of ledgers around the dome, and a dark cylinder inside that erases the onion. Poles and cylinder rise from under the roof. */
  private buildScaffold() {
    const { scaffold } = TAJ;
    const radius = scaffold.radius;
    const height = scaffold.to - scaffold.from;
    for (let index = 0; index < POLES; index++) {
      const angle = (index / POLES) * Math.PI * 2;
      this.addOnPlinth('boxes', 'scaffold', { kind: 'scaffold', what: 'pole', y: scaffold.to }, TINT.bamboo, Math.cos(angle) * radius, scaffold.from, Math.sin(angle) * radius, [0.45, height, 0.45]);
    }
    const chord = 2 * radius * Math.sin(Math.PI / RINGS.chords);
    for (let ring = 0; ring < RINGS.count; ring++) {
      const y = scaffold.from + 1.5 + ring * RINGS.gap;
      for (let index = 0; index < RINGS.chords; index++) {
        const angle = ((index + 0.5) / RINGS.chords) * Math.PI * 2;
        this.addOnPlinth('boxes', 'scaffold', { kind: 'scaffold', what: 'ledger', y }, TINT.bamboo, Math.cos(angle) * radius, y, Math.sin(angle) * radius, [chord + 0.05, 0.35, 0.4], -(angle + Math.PI / 2));
      }
    }
    this.addOnPlinth('cylinders', 'scaffold', { kind: 'scaffold', what: 'tarp', y: scaffold.to }, TINT.tarp, 0, scaffold.from, 0, [radius - 0.3, height, radius - 0.3]);
  }

  private assemble() {
    const box = this.geometries[0].translate(0, 0.5, 0);
    const cylinder = new CylinderGeometry(1, 1, 1, 20).translate(0, 0.5, 0);
    const profile = Array.from({ length: 25 }, (_, step) => new Vector2(onion(step / 24), step / 24));
    const cone = new CylinderGeometry(0, 1, 1, 10, 1).translate(0, 0.5, 0);
    const domeGeometry = new LatheGeometry(profile, 24);
    const arch = new Shape();
    arch.moveTo(-0.5, 0);
    arch.lineTo(0.5, 0);
    arch.lineTo(0.5, 0.6);
    arch.quadraticCurveTo(0.5, 0.9, 0, 1);
    arch.quadraticCurveTo(-0.5, 0.9, -0.5, 0.6);
    arch.lineTo(-0.5, 0);
    const archGeometry = new ExtrudeGeometry(arch, { depth: 1, bevelEnabled: false, curveSegments: 8 });
    this.geometries.push(cylinder, domeGeometry, archGeometry, cone);

    const groups: [BatchName, BufferGeometry][] = [
      ['boxes', box],
      ['cylinders', cylinder],
      ['domes', domeGeometry],
      ['arches', archGeometry],
      ['cones', cone],
    ];
    for (const [name, geometry] of groups) {
      const pieces = this.pieces[name];
      const mesh = new InstancedMesh(geometry, this.plaster.material, pieces.length);
      mesh.name = `taj-${name}`;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      // Fixed bounds (picking tests the sphere first).
      mesh.boundingSphere = new Sphere(new Vector3(0, 40, 0), 330);
      mesh.setColorAt(0, new Color(1, 1, 1));
      this.batches.push({ mesh, pieces });
      this.root.add(mesh);
    }
    this.setState(REST);
  }

  // ---------- State ----------

  /** Sets the pose (position, rotation, scale) in the shared scratch objects for an instanced piece. Every scale is uniform. */
  private place(piece: Piece, state: TajState) {
    position.copy(piece.position);
    scale.copy(piece.size);
    if (piece.turn === 0) rotation.identity();
    else rotation.setFromAxisAngle(UP, piece.turn);
    const { role } = piece;
    switch (role.kind) {
      case 'terrace':
        return;
      case 'garden':
        scale.multiplyScalar(state.plinth);
        return;
      case 'letter': {
        // The letters arrive with the great arch, falling and growing as they land, and grow with the height when `script` rises.
        const e = arrive(role.order, state.mirror);
        scale.multiplyScalar(letterSize(role.share, state.script) * smooth(e / 0.5));
        position.y += (1 - e) * LIFT;
        position.x *= 1 - SLIDE * (1 - e) * Math.abs(role.side);
        return;
      }
      case 'wing':
        scale.multiplyScalar(smooth((state.wings - role.from) / (role.to - role.from)));
        return;
      case 'inside': {
        // The chamber lives inside the walls: it is there with the first pieces and shows when the chamber opens.
        const inside = smooth(arrive(0, state.mirror) / 0.4);
        const opened = smooth((state.open - 0.15) / 0.5);
        if (role.what === 'floor') scale.multiplyScalar(inside);
        else if (role.what === 'shahjahan') {
          scale.multiplyScalar(inside * opened * smooth(state.cenotaph / 0.5));
          position.y -= (1 - state.cenotaph) * 3;
        } else scale.multiplyScalar(inside * opened);
        return;
      }
      case 'scaffold': {
        const { from, to } = TAJ.scaffold;
        if (role.what === 'ledger') {
          const front = from + (to - from) * state.scaffold;
          scale.multiplyScalar(smooth((front - role.y) / 1.2));
          return;
        }
        // Poles and cylinder climb out from under the roof (they are inside the walls until the front reaches it).
        const grown = smooth(state.scaffold / (role.what === 'pole' ? 0.25 : 0.08));
        scale.multiplyScalar(grown);
        position.y -= (1 - state.scaffold) * (to - from) * grown;
        return;
      }
    }
  }

  /** How much of the accent a piece wears: the letters, the cenotaph, the front of the scaffold. */
  private glow(piece: Piece, state: TajState) {
    const { role } = piece;
    switch (role.kind) {
      case 'letter': {
        const e = arrive(role.order, state.mirror);
        return Math.max((1 - smooth((e - 0.3) / 0.7)) * smooth(e / 0.1) * state.focus, state.letters);
      }
      case 'inside':
        return role.what === 'shahjahan' ? state.cenotaph * state.focus : 0;
      case 'scaffold':
        return role.what === 'ledger' ? frontGlow(role.y, state.scaffold) : 0;
      default:
        return 0;
    }
  }

  /** Poses a mesh of the tomb for a state: it arrives in its pair (falling, sliding in from the axis and growing), the crown goes when the chamber opens, the minarets lean. */
  private placeTomb({ group, mesh, anchor }: TombMesh, state: TajState) {
    if (group.node === 'TAJ_plinth') {
      // The plinth sinks into the terrace (its top ends under the terrace top) and comes back up.
      mesh.position.set(anchor.x, anchor.y - (1 - state.plinth) * (TAJ.plinth.height + 0.8), anchor.z);
      mesh.scale.setScalar(1);
      mesh.visible = state.plinth > 0.0005;
      return;
    }
    const e = arrive(group.order, state.mirror);
    const gone = group.upper ? 1 - smooth(state.open / 0.55) : 1;
    const size = smooth(e / 0.5) * gone;
    const slide = 1 - SLIDE * (1 - e) * Math.abs(group.side);
    mesh.position.set(anchor.x * slide, anchor.y + (1 - e) * LIFT, group.diagonal ? anchor.z * slide : anchor.z);
    mesh.scale.setScalar(size);
    mesh.visible = size > MIN_SCALE;
    if (group.lean) {
      // Tilt about the foot of the shaft (its own origin), outward along the diagonal.
      const angle = toRadians(TAJ.minaret.lean) * state.lean;
      lean.set(group.lean.dirX * Math.sin(angle), Math.cos(angle), group.lean.dirZ * Math.sin(angle));
      mesh.quaternion.setFromUnitVectors(UP, lean);
    }
  }

  /** How much of the accent a mesh of the tomb wears: the pair that arrives and the leaning minarets. */
  private glowTomb(group: TombGroup, state: TajState) {
    if (group.parts[0] === 'plinth') return 0;
    const e = arrive(group.order, state.mirror);
    let glow = (1 - smooth((e - 0.3) / 0.7)) * smooth(e / 0.1) * state.focus;
    if (group.lean) glow = Math.max(glow, 0.6 * state.lean * state.focus);
    return glow;
  }

  /** Paints a piece for a state: its tint, the accent where it marks something, and the rest sinking toward the ground meanwhile. */
  private paint(tint: number, glow: number, covered: boolean, chosen: boolean, state: TajState) {
    color.setHex(tint);
    if (glow > 0) color.lerp(accent, 0.85 * glow);
    const dim = DIM * state.focus * (1 - glow);
    if (dim > 0) color.lerp(ground, dim);
    if (covered && state.scaffold > 0) color.lerp(ground, 0.55 * state.scaffold);
    // In Explore the chosen part goes to the accent and the rest sinks toward the ground.
    if (this.highlight) applyExploreFocus(color, chosen, accent, ground);
    return color;
  }

  /** Places and paints every piece for a story state. Call it on the frames where the state moves. */
  setState(state: TajState) {
    // `focus` and `letters` only change colors.
    const shapeMoved = !this.matricesPlaced || (Object.keys(state) as (keyof TajState)[]).some((key) => key !== 'focus' && key !== 'letters' && state[key] !== this.state[key]);
    this.matricesPlaced = true;
    Object.assign(this.state, state);

    for (const { mesh, pieces } of this.batches) {
      pieces.forEach((piece, index) => {
        if (shapeMoved) {
          this.place(piece, state);
          // Every scale is uniform, so a piece only gets small, never flat; hide it once it is a speck (a pure function of the state, so it cannot flicker).
          if (Math.min(scale.x / piece.size.x, scale.y / piece.size.y, scale.z / piece.size.z) < MIN_SCALE) scale.setScalar(0);
          matrix.compose(position, rotation, scale);
          mesh.setMatrixAt(index, matrix);
        }
        mesh.setColorAt(index, this.paint(piece.tint, this.glow(piece, state), false, piece.part === this.highlight, state));
      });
      if (shapeMoved) mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }

    for (const each of this.tomb) {
      if (shapeMoved) this.placeTomb(each, state);
      const { group, mesh } = each;
      const chosen = group.parts.some((part) => part === this.highlight);
      this.paint(TINT.marble, this.glowTomb(group, state), Boolean(group.covered), chosen, state);
      mesh.material.color.copy(plasterColor).multiply(color);
    }

    // The water follows the state (its reflection is the tomb as the story has it).
    const { uniforms } = this.water.material;
    uniforms.uBuilt.value = state.mirror;
    uniforms.uWings.value = state.wings;
    uniforms.uOpen.value = state.open;
    uniforms.uScaffold.value = state.scaffold;
    uniforms.uHighlight.value = this.highlight === 'canal' ? 1 : 0;

    // The line of the axis: first the canal, then the terrace, from south to north.
    const canalLength = this.canalLine.userData.length as number;
    const terraceLength = this.terraceLine.userData.length as number;
    const share = canalLength / (canalLength + terraceLength);
    const canalDone = clamp01(state.axis / share);
    const terraceDone = clamp01((state.axis - share) / (1 - share));
    this.canalLine.visible = canalDone > 0.002;
    this.canalLine.scale.set(AXIS_WIDTH, 0.25, canalLength * canalDone);
    this.canalLine.position.set(0, WATER_Y + 0.125, TAJ.canal.to - (canalLength * canalDone) / 2);
    this.terraceLine.visible = terraceDone > 0.002;
    this.terraceLine.scale.set(AXIS_WIDTH, 0.25, terraceLength * terraceDone);
    this.terraceLine.position.set(0, TAJ.terrace.height + 0.13, TAJ.canal.from - (terraceLength * terraceDone) / 2);

    // The outline of what the open chamber took away, and the arc of the fall of the minarets.
    this.outline.visible = state.open > 0.01;
    this.outline.material.opacity = 0.6 * smooth(state.open / 0.4);
    this.fall.visible = state.lean > 0.01;
    this.fall.material.opacity = 0.9 * state.lean;

    // false = only colors changed (the story skips the shadow refresh).
    return shapeMoved;
  }

  /** Keeps the water moving while the scene is drawn (it never asks for frames by itself). */
  update(deltaSeconds: number) {
    this.waterTime += deltaSeconds;
    this.water.material.uniforms.uTime.value = this.waterTime;
    return false;
  }

  setHighlight(part: string | null) {
    this.highlight = part as TajPart | null;
  }

  /** The part under the ray. */
  pick(raycaster: Raycaster): string | null {
    const hits = raycaster.intersectObjects(
      [...this.batches.map((batch) => batch.mesh), ...this.tomb.filter((each) => each.mesh.visible).map((each) => each.mesh)],
      false,
    );
    for (const hit of hits) {
      const batch = this.batches.find((each) => each.mesh === hit.object);
      if (batch && hit.instanceId !== undefined) return batch.pieces[hit.instanceId].part;
      const piece = this.tomb.find((each) => each.mesh === hit.object);
      if (piece) return this.tombPartAt(piece.group, hit.point);
    }
    // The water is out of the picking layers: the ray is tested against its surface.
    if (raycaster.ray.intersectPlane(this.waterPlane, this.hit)) {
      const x = (this.hit.x - this.root.position.x) / SCALE;
      const z = (this.hit.z - this.root.position.z) / SCALE;
      if (Math.abs(x) <= TAJ.canal.width / 2 && z >= TAJ.canal.from && z <= TAJ.canal.to) return 'canal';
    }
    return null;
  }

  /** The part of a mesh of the tomb at a world point: on a body mesh, the wall of the great arch is the arch and the rest the tomb. */
  private tombPartAt(group: TombGroup, point: Vector3): TajPart {
    if (!group.parts.includes('pishtaq')) return group.parts[0];
    const x = Math.abs((point.x - this.root.position.x) / SCALE);
    const z = Math.abs((point.z - this.root.position.z) / SCALE);
    const near = TAJ.body.half - 4;
    const onArch = (z > near && x < 10.8) || (x > near && z < 10.8);
    return onArch ? 'pishtaq' : 'tomb';
  }

  get current(): TajState {
    return this.state;
  }

  dispose() {
    this.batches.forEach(({ mesh }) => mesh.dispose());
    this.tomb.forEach(({ mesh }) => {
      mesh.geometry.dispose();
      mesh.material.dispose();
    });
    this.geometries.forEach((geometry) => geometry.dispose());
    this.plaster.dispose();
    for (const mesh of [this.water, this.canalLine, this.terraceLine]) {
      mesh.geometry.dispose();
      mesh.material.dispose();
      mesh.removeFromParent();
    }
    for (const lines of [this.outline, this.fall]) {
      lines.geometry.dispose();
      lines.material.dispose();
      lines.removeFromParent();
    }
    this.root.removeFromParent();
  }
}
