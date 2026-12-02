import { AdditiveBlending, BoxGeometry, Color, CylinderGeometry, Euler, Group, InstancedMesh, Matrix4, Mesh, PlaneGeometry, Quaternion, ShaderMaterial, Sphere, SphereGeometry, Vector3, type BufferGeometry, type Raycaster } from 'three';
import { SKY_LAYER } from '../../../engine/render/LookPipeline';
import { createRandom } from '../../../engine/utils/random';
import { yieldToMain } from '../../../engine/utils/yieldToMain';
import { applyExploreFocus, createToonPlaster, type MonumentModel } from '../../../engine/stages/shared/monument';
import { COLORS, DJENNE_ENV, HAZE, MOSQUE, MUD, PEDESTAL_WIDTH, REST, SCALE, SEED, TOP, type DjenneState } from './djenneConfig';

/** Sheet of haze computed per pixel (no texture: iOS Safari tinted canvas textures with color speckles). */
function createHazeMaterial() {
  return new ShaderMaterial({
    uniforms: { uColor: { value: new Color(HAZE.color) }, uOpacity: { value: HAZE.opacity } },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      uniform vec3 uColor; uniform float uOpacity; varying vec2 vUv;
      void main() {
        float d = min(length(vUv - 0.5) * 2.0, 1.0);
        gl_FragColor = vec4(uColor, (1.0 - d) * (1.0 - d) * uOpacity);
      }`,
    transparent: true,
    blending: AdditiveBlending,
    depthWrite: false,
    fog: false,
  });
}

/** The flood: how high it stops (m, about half the platform), its colors and how fast it moves. */
const FLOOD = { depth: 1.4, deep: 0x1c3640, shallow: 0x3b6672, sky: 0xaab8b2, glint: 0xffeccc, foam: 0xd9d3c2, speed: 1 } as const;

/**
 * Water of the flood (out of the ink and AO passes, like air): a slab over the pedestal top with a surface that moves. Slow
 * crossing swells shade it between deep and shallow river green-blue; at a grazing angle it reflects the pale sky; thin streaks
 * of the morning sun slide along the swells; a soft line of foam laps the foot of the platform. The sides read as a body of water,
 * darker and see-through. `uTime` drives it, `uFade` brings it in.
 */
function createWaterMaterial(platformHalf: number) {
  return new ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uFade: { value: 0 },
      uPlatform: { value: platformHalf },
      uDeep: { value: new Color(FLOOD.deep) },
      uShallow: { value: new Color(FLOOD.shallow) },
      uSky: { value: new Color(FLOOD.sky) },
      uGlint: { value: new Color(FLOOD.glint) },
      uFoam: { value: new Color(FLOOD.foam) },
    },
    vertexShader: `
      varying vec3 vLocal; varying vec3 vNormal;
      void main() {
        vLocal = (modelMatrix * vec4(position, 1.0)).xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * vec4(vLocal, 1.0);
      }`,
    fragmentShader: `
      uniform float uTime; uniform float uFade; uniform float uPlatform;
      uniform vec3 uDeep; uniform vec3 uShallow; uniform vec3 uSky; uniform vec3 uGlint; uniform vec3 uFoam;
      varying vec3 vLocal; varying vec3 vNormal;
      void main() {
        vec2 p = vLocal.xz;
        if (vNormal.y < 0.5) {
          // Sides: the body of the water.
          gl_FragColor = vec4(uDeep, 0.6 * uFade);
          return;
        }
        float t = uTime;
        // Slow swells crossing each other, and the slope they give the surface (for the streaks of light).
        float swell = sin(p.x * 0.32 + t * 0.55) * 0.55 + sin(p.y * 0.27 - t * 0.45) * 0.45 + sin((p.x + p.y) * 0.7 + t * 0.9) * 0.25;
        vec3 color = mix(uDeep, uShallow, 0.5 + 0.3 * swell);
        // At a grazing angle the water mirrors the pale sky.
        vec3 view = normalize(cameraPosition - vLocal);
        float fresnel = pow(1.0 - clamp(view.y, 0.0, 1.0), 3.0);
        color = mix(color, uSky, fresnel * 0.55);
        // Thin streaks of sun that slide along the swells.
        float ripple = sin(p.x * 2.1 + sin(p.y * 0.8 + t * 0.7) * 2.0 + t * 1.6) * sin(p.y * 1.3 - t * 1.1 + sin(p.x * 0.5) * 1.5);
        float streak = smoothstep(0.9, 0.99, ripple) * smoothstep(0.1, 0.8, swell);
        color += uGlint * streak * 0.3;
        // Foam lapping the foot of the platform.
        float edge = max(abs(p.x), abs(p.y)) - uPlatform;
        float lap = 0.25 + 0.15 * sin(t * 1.2 + (p.x - p.y) * 0.5);
        float foam = (1.0 - smoothstep(0.0, lap, edge)) * step(0.0, edge);
        color = mix(color, uFoam, foam * 0.55);
        gl_FragColor = vec4(color, (0.86 + 0.1 * fresnel) * uFade);
      }`,
    transparent: true,
    depthWrite: false,
    fog: false,
  });
}

/** The parts of the mosque that have a card in the Explore chapter (ids of the cards in src/cities/djenne/story.ts). */
export type MosquePart = 'platform' | 'qibla' | 'pilasters' | 'towers' | 'toron' | 'eggs' | 'hall' | 'courtyard';

/**
 * A stack of courses: a stretch of wall, a buttress or a tower. Everything that grows on the mosque is a run, so the whole maquette
 * is laid, worn, melted and recoated course by course.
 */
interface Run {
  /** Full height (m over the top of the platform) and number of courses. */
  height: number;
  courses: number;
  /** How much of course `index` is laid for a state, 0..1 (a course only starts once the one below it is whole). */
  laid: (state: DjenneState, index: number) => number;
  /** Ruin: share of its height a stretch keeps once melted, and how far its foot spreads (× its thickness). Towers do not melt. */
  keep: number;
  spread: number;
  /** Rain: how hard this run is hit (patches of darker earth). */
  patch: number;
  /** Wave order 0..1 along the building (north to south, or along the wall): what is laid, sprouts or falls in sequence. */
  order: number;
}

/** What a piece does with the state. */
type Role =
  | { kind: 'platform' }
  | { kind: 'floor' }
  | { kind: 'roof'; order: number; tilt: number }
  | { kind: 'course'; run: Run; index: number; thickAxis: 'x' | 'z' }
  | { kind: 'cone'; run: Run; full: number }
  | { kind: 'egg'; run: Run; cone: number }
  | { kind: 'toron'; run: Run; row: number; axis: 'x' | 'z'; face: number; dir: 1 | -1 };

interface Piece {
  part: MosquePart;
  tint: number;
  /** Tint of the same piece worn by the rains. */
  worn: number;
  position: Vector3;
  scale: Vector3;
  role: Role;
  /** Share of the tallest height where the top of the piece is: the new coat reaches it when `coat` passes it. */
  share: number;
  /** Whether the wet front of the coat shows on it: the upright earth does; palm wood and eggs do not, and on the platform, roof
   * and floor it would flood a whole surface. */
  coated: boolean;
}

interface Batch {
  mesh: InstancedMesh;
  pieces: Piece[];
}

const { platform: PLATFORM, buttresses, towers, hall: HALL, course: COURSE } = MOSQUE;
type BatchName = 'boxes' | 'cones' | 'eggs' | 'toron';
/** The buttresses lean on the outer face of the qibla wall: center and depth (x) of each box. */
const BUTTRESS_X = HALL.x1 + 0.25;
const BUTTRESS_SIZE = buttresses.out + 0.5;
const TOWER_DEPTH = 4;
const REACH = HALL.halfDepth - 1.5;
/** Wear: how far a cone blunts (radius up, height down), how much of the way to the worn tint a fully worn piece goes, how much a top course sinks. */
const BLUNT = { radius: 0.4, height: 0.45 } as const;
const WORN_SHARE = 0.85;
const WORN_TOP = 0.3;
/** Width of the band where the coat is crossing a piece (share of the height); how dark and how cool the wet front goes. */
const COAT_EDGE = 0.07;
const COAT_WET = { dark: 0.7, accent: 0.22 } as const;
/** Spread of the waves (how far the last piece lags behind the first) and how soft each course grows. */
const WAVE = 0.8;
const LAG = 0.8;
/** Crest of 1907 (shares of `crest`): buttress and tower courses, cones, toron, eggs. */
const CREST = { body: [0, 0.6], cone: [0.48, 0.82], toron: [0.3, 0.9], egg: [0.82, 1] } as const;
/** The roof panels: how high they fly off and how far they tip. */
const ROOF_LIFT = 6;
const ROOF_TIP = 0.55;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (value: number) => {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
};
/** A wave over `value` (0..1): the piece at `order` 0 goes first, the one at 1 last; each one eases from 0 to 1. */
const wave = (value: number, order: number, spread = WAVE) => smooth(value * (1 + spread) - spread * order);
/** Share of `value` inside the window [from, to]. */
const within = (value: number, [from, to]: readonly [number, number]) => clamp01((value - from) / (to - from));

/** Wear of a piece at `share` of the height: the rains of the year, minus what the new coat already covers. */
const wearAt = (share: number, state: DjenneState) => state.wear * (1 - smooth((state.coat - share) / COAT_EDGE + 0.5));
/** How wet a piece at `share` is: 1 right on the front of the coat, 0 away from it. */
const wetAt = (share: number, state: DjenneState) =>
  state.coat <= 0.002 || state.coat >= 0.998 ? 0 : clamp01(1 - Math.abs(state.coat - share) / COAT_EDGE);

const matrix = new Matrix4();
const position = new Vector3();
const scale = new Vector3();
const rotation = new Quaternion();
const euler = new Euler();
const color = new Color();
const wornColor = new Color();
const accent = new Color(COLORS.accent);
const wetMud = new Color(COLORS.wet);
const ground = new Color(DJENNE_ENV.backdrop);

/**
 * The Great Mosque of Djenné as a maquette in earth tones (docs/ART-DIRECTION.md §6, docs/briefs/djenne.md): the real plan in meters
 * (`djenneConfig`), built of courses of earth so every chapter moves piece by piece: the walls are laid course by course, the roof
 * panels settle and fly off in a wave, the ruin slumps stretch by stretch, the crest of 1907 grows from north to south, the toron
 * sprout out of the walls and the new coat climbs course by course. Four instanced draw calls for the mosque (boxes, cones, eggs,
 * toron) tinted per instance over one white toon material. `setState` is a pure function of the state.
 */
export class GreatMosque implements MonumentModel<DjenneState> {
  readonly root = new Group();
  private readonly mud = createToonPlaster(MUD.color, MUD.bands);
  private readonly geometries: BufferGeometry[] = [];
  private readonly batches: Batch[] = [];
  private readonly pieces = { boxes: [] as Piece[], cones: [] as Piece[], eggs: [] as Piece[], toron: [] as Piece[] };
  private readonly random = createRandom(SEED);
  private state: DjenneState = { ...REST };
  private highlight: MosquePart | null = null;
  private matricesPlaced = false;
  private readonly water: Mesh<BoxGeometry, ShaderMaterial>;
  private readonly haze: Mesh<PlaneGeometry, ShaderMaterial>;
  private waterTime = 0;

  private constructor() {
    this.root.name = 'great-mosque';
    this.root.scale.setScalar(SCALE);
    this.geometries.push(new BoxGeometry(1, 1, 1));
    // The flood covers the pedestal top; the platform stands out of it. The shader works in world units (the root is scaled).
    this.water = new Mesh(new BoxGeometry(1, 1, 1), createWaterMaterial((PLATFORM.size / 2) * SCALE));
    this.water.name = 'djenne-flood';
    this.water.layers.set(SKY_LAYER);
    this.water.frustumCulled = false;
    this.water.visible = false;
    this.root.add(this.water);
    this.haze = new Mesh(new PlaneGeometry(HAZE.size, HAZE.size).rotateX(-Math.PI / 2), createHazeMaterial());
    this.haze.position.y = HAZE.y;
    this.haze.layers.set(SKY_LAYER);
    this.haze.frustumCulled = false;
    this.root.add(this.haze);
  }

  /** Builds in slices (body, then the crest, then toron), handing the main thread back between them. */
  static async create() {
    const model = new GreatMosque();
    const runs = model.buildBody();
    await yieldToMain();
    model.buildCrest(runs);
    await yieldToMain();
    model.buildToron(runs);
    model.assemble();
    return model;
  }

  // ---------- Building the pieces (real meters) ----------

  private add(group: BatchName, part: MosquePart, role: Role, tints: [number, number], at: [number, number, number], size: [number, number, number], top: number, coated = true) {
    const share = (PLATFORM.height + top) / TOP;
    this.pieces[group].push({ part, tint: tints[0], worn: tints[1], position: new Vector3(...at), scale: new Vector3(...size), role, share, coated });
  }

  /** A run of courses standing at (x, z) with a footprint of sx × sz. `thickAxis`: the axis its foot spreads along when it melts. */
  private stack(part: MosquePart, run: Run, x: number, z: number, sx: number, sz: number, thickAxis: 'x' | 'z') {
    const courseHeight = run.height / run.courses;
    for (let index = 0; index < run.courses; index++) {
      this.add('boxes', part, { kind: 'course', run, index, thickAxis }, [COLORS.mudLight, COLORS.mudMid], [x, 0, z], [sx, courseHeight, sz], (index + 1) * courseHeight);
    }
  }

  /** A wall from its center, `length` along `along`, cut into stretches that are laid, worn and melted each on its own. */
  private wall(part: MosquePart, x: number, z: number, length: number, along: 'x' | 'z', height: number) {
    const count = Math.max(1, Math.round(length / MOSQUE.stretch));
    const step = length / count;
    const courses = Math.round(height / COURSE);
    for (let index = 0; index < count; index++) {
      const offset = -length / 2 + step * (index + 0.5);
      const lag = this.random();
      const run: Run = {
        height,
        courses,
        // The walls go up together; each stretch lags a little behind (`lag`), so the top of the work is uneven while it moves and
        // even once it stops (at `FIRST_RISE` or at 1).
        laid: (state, index) => smooth((state.rise * courses - index) * (1 + LAG) - LAG * lag),
        keep: 0.22 + this.random() * 0.34,
        spread: 1.3 + this.random() * 1.2,
        patch: 0.7 + this.random() * 0.45,
        order: lag,
      };
      const [cx, cz] = along === 'x' ? [x + offset, z] : [x, z + offset];
      const [sx, sz] = along === 'x' ? [step + 0.02, MOSQUE.thickness] : [MOSQUE.thickness, step + 0.02];
      this.stack(part, run, cx, cz, sx, sz, along === 'x' ? 'z' : 'x');
    }
  }

  /** Platform, the walls of hall and courtyard, the roof panels, the floor of the courtyard. */
  private buildBody() {
    const { courtyard, thickness } = MOSQUE;
    const halfDepth = HALL.halfDepth;
    this.add('boxes', 'platform', { kind: 'platform' }, [COLORS.mudMid, 0x7a5e44], [0, 0, 0], [PLATFORM.size, 1, PLATFORM.size], 0, false);
    // Qibla wall (east), the two long walls of the hall, the wall between hall and courtyard.
    this.wall('qibla', HALL.x1 - thickness / 2, 0, 2 * halfDepth - thickness, 'z', HALL.wall);
    for (const side of [-1, 1]) this.wall('hall', (HALL.x0 + HALL.x1) / 2, side * (halfDepth - thickness / 2), HALL.x1 - HALL.x0, 'x', HALL.wall);
    this.wall('hall', HALL.x0 + thickness / 2, 0, 2 * halfDepth - thickness, 'z', HALL.wall);
    // Courtyard: its two side walls and the west wall.
    for (const side of [-1, 1]) this.wall('courtyard', (courtyard.x0 + courtyard.x1) / 2, side * (courtyard.halfDepth - thickness / 2), courtyard.x1 - courtyard.x0, 'x', courtyard.wall);
    this.wall('courtyard', courtyard.x0 - thickness / 2, 0, 2 * courtyard.halfDepth, 'z', courtyard.wall);

    // The flat roof of the hall, in panels across it (north to south).
    const panels = MOSQUE.roofPanels;
    const depth = (2 * halfDepth) / panels;
    for (let index = 0; index < panels; index++) {
      const z = -halfDepth + depth * (index + 0.5);
      const tilt = (index % 2 === 0 ? 1 : -1) * (0.6 + this.random() * 0.4);
      this.add('boxes', 'hall', { kind: 'roof', order: index / (panels - 1), tilt }, [COLORS.mudLight, COLORS.mudMid], [(HALL.x0 + HALL.x1) / 2, 0, z], [HALL.x1 - HALL.x0, 0.6, depth + 0.02], HALL.wall + 0.6, false);
    }
    this.add('boxes', 'courtyard', { kind: 'floor' }, [COLORS.mudMid, 0x7a5e44], [(courtyard.x0 + courtyard.x1) / 2, 0, 0], [courtyard.x1 - courtyard.x0, 1, 2 * courtyard.halfDepth], 0.3, false);

    // Buttresses of the qibla wall and the three towers: they grow course by course in a wave from north to south.
    const crestRun = (height: number, z: number, melts: boolean): Run => {
      const courses = Math.round(height / COURSE);
      const order = (z + REACH) / (2 * REACH);
      return {
        height,
        courses,
        laid: (state, index) => smooth(wave(within(state.crest, CREST.body), order) * courses - index),
        keep: melts ? 0.3 : 1,
        spread: melts ? 1.4 : 0,
        patch: 0.75 + this.random() * 0.4,
        order,
      };
    };
    const pilasters = this.buttressZ().map((z) => {
      const run = crestRun(buttresses.height, z, true);
      this.stack('pilasters', run, BUTTRESS_X, z, BUTTRESS_SIZE, buttresses.width, 'x');
      return { run, z };
    });
    const towerRuns = towers.map((tower) => {
      const run = crestRun(tower.height, tower.z, false);
      this.stack('towers', run, HALL.x1, tower.z, TOWER_DEPTH, tower.width, 'x');
      return { run, tower };
    });
    return { pilasters, towers: towerRuns };
  }

  private buttressZ() {
    const { count } = buttresses;
    return Array.from({ length: count }, (_, index) => -REACH + (index * 2 * REACH) / (count - 1));
  }

  /** Cones on the buttresses and the towers, and one ostrich egg on the tip of each tower. */
  private buildCrest(runs: ReturnType<GreatMosque['buildBody']>) {
    const tints: [number, number] = [COLORS.mudLight, COLORS.mudMid];
    runs.pilasters.forEach(({ run, z }) => {
      const radius = buttresses.width / 2 + 0.15;
      this.add('cones', 'pilasters', { kind: 'cone', run, full: buttresses.cone }, tints, [BUTTRESS_X, 0, z], [radius, 1, radius], buttresses.height + buttresses.cone);
    });
    runs.towers.forEach(({ run, tower }) => {
      const radius = tower.width / 2 + 0.2;
      this.add('cones', 'towers', { kind: 'cone', run, full: tower.cone }, tints, [HALL.x1, 0, tower.z], [radius, 1, radius], tower.height + tower.cone);
      this.add('eggs', 'eggs', { kind: 'egg', run, cone: tower.cone }, [COLORS.egg, COLORS.egg], [HALL.x1, 0, tower.z], [0.8, 1.04, 0.8], tower.height + tower.cone + 1, false);
    });
  }

  /** Palm toron: on the buttresses and towers of the qibla wall, and in rows along the long walls of the hall and the courtyard. */
  private buildToron(runs: ReturnType<GreatMosque['buildBody']>) {
    const { courtyard, toron } = MOSQUE;
    const tints: [number, number] = [COLORS.toron, COLORS.toron];
    // The toron of the long walls sprout from east to west; they lean on a run of their own that follows the wall.
    const wallRun = (height: number, x: number): Run => ({
      height,
      courses: Math.round(height / COURSE),
      laid: (state, index) => smooth(state.rise * Math.round(height / COURSE) - index),
      keep: 1,
      spread: 0,
      patch: 1,
      order: clamp01((HALL.x1 - x) / (HALL.x1 - courtyard.x0)),
    });
    const stick = (run: Run, row: number, x: number, z: number, axis: 'x' | 'z', face: number, dir: 1 | -1) =>
      this.add('toron', 'toron', { kind: 'toron', run, row, axis, face, dir }, tints, [x, 0, z], axis === 'x' ? [toron.out, toron.size, toron.size] : [toron.size, toron.size, toron.out], row + toron.size / 2, false);
    runs.pilasters.forEach(({ run, z }) => [2.5, 5, 7.5, 10].forEach((row) => stick(run, row, 0, z, 'x', BUTTRESS_X + BUTTRESS_SIZE / 2, 1)));
    runs.towers.forEach(({ run, tower }) =>
      [-tower.width / 3, 0, tower.width / 3].forEach((dz) => [2.5, 5, 7.5, 10, 12].forEach((row) => stick(run, row, 0, tower.z + dz, 'x', HALL.x1 + TOWER_DEPTH / 2, 1))),
    );
    for (const side of [-1, 1] as const) {
      for (let column = 0; column < 9; column++) {
        const x = HALL.x0 + 2 + column * 2.75;
        const run = wallRun(HALL.wall, x);
        [3, 6, 8.2].forEach((row) => stick(run, row, x, 0, 'z', side * HALL.halfDepth, side));
      }
      for (let column = 0; column < 6; column++) {
        const x = courtyard.x0 + 2 + column * 2.7;
        const run = wallRun(courtyard.wall, x);
        [2.5, 5].forEach((row) => stick(run, row, x, 0, 'z', side * courtyard.halfDepth, side));
      }
    }
  }

  private assemble() {
    const boxGeometry = this.geometries[0];
    const coneGeometry = new CylinderGeometry(0.08, 1, 1, 10);
    const eggGeometry = new SphereGeometry(1, 10, 8);
    this.geometries.push(coneGeometry, eggGeometry);
    const groups: [string, BufferGeometry, Piece[]][] = [
      ['boxes', boxGeometry, this.pieces.boxes],
      ['cones', coneGeometry, this.pieces.cones],
      ['eggs', eggGeometry, this.pieces.eggs],
      ['toron', boxGeometry, this.pieces.toron],
    ];
    for (const [name, geometry, pieces] of groups) {
      const mesh = new InstancedMesh(geometry, this.mud.material, pieces.length);
      mesh.name = `djenne-${name}`;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      // Fixed bounds (picking tests the sphere first).
      mesh.boundingSphere = new Sphere(new Vector3(0, 10, 0), PLATFORM.size);
      mesh.setColorAt(0, new Color(1, 1, 1));
      this.batches.push({ mesh, pieces });
      this.root.add(mesh);
    }
    this.setState(REST);
  }

  // ---------- State ----------

  /** Height of the top of a run for a state (melted and worn as the state says), in meters over the top of the platform. */
  private static top(run: Run, state: DjenneState) {
    let laid = 0;
    for (let index = 0; index < run.courses; index++) laid += run.laid(state, index);
    return (run.height / run.courses) * laid * (1 - state.melt * (1 - run.keep));
  }

  /** Sets the pose (position, rotation, scale) in the shared scratch objects for a piece. */
  private place(piece: Piece, state: DjenneState) {
    position.copy(piece.position);
    scale.copy(piece.scale);
    rotation.identity();
    const { role } = piece;
    // `sink` takes the whole mosque down, in one piece, into the platform (chapter 1): past its tallest tip, eggs included.
    const base = PLATFORM.height - (role.kind === 'platform' ? 0 : (TOP + 4) * state.sink);
    switch (role.kind) {
      case 'platform':
        position.y = PLATFORM.height / 2;
        scale.y = PLATFORM.height;
        return;
      case 'floor':
        scale.y = 0.3 * smooth(state.rise / 0.08);
        position.y = base + scale.y / 2;
        return;
      case 'roof': {
        // Each panel settles from above in a wave and tips off the same way: it is never just there or gone.
        const on = wave(state.roof, role.order);
        const away = 1 - on;
        position.y = base + HALL.wall * state.rise + 0.3 + away * ROOF_LIFT;
        position.x += away * 3 * role.tilt;
        rotation.setFromEuler(euler.set(away * ROOF_TIP * role.tilt, 0, away * ROOF_TIP * 0.5));
        scale.multiplyScalar(smooth(on / 0.35));
        return;
      }
      case 'course': {
        const { run, index } = role;
        const courseHeight = run.height / run.courses;
        // This course grows while the laid count crosses it; it is set down from a little above, like a brick.
        const laid = run.laid(state, index);
        const melt = 1 - state.melt * (1 - run.keep);
        let height = courseHeight * laid * melt;
        if (index === run.courses - 1) height *= 1 - WORN_TOP * wearAt(piece.share, state) * run.patch;
        position.y = base + index * courseHeight * melt + height / 2 + (1 - laid) * 0.8 * (laid > 0 ? 1 : 0);
        scale.y = height;
        // Melted, the foot of a stretch spreads and the upper courses less: a soft mound.
        const foot = 1 + state.melt * run.spread * (1 - index / run.courses) ** 1.5;
        if (role.thickAxis === 'x') scale.x *= foot;
        else scale.z *= foot;
        return;
      }
      case 'cone': {
        const { run } = role;
        const worn = wearAt(piece.share, state);
        const grow = wave(within(state.crest, CREST.cone), run.order);
        const height = role.full * grow * (1 - BLUNT.height * worn);
        position.y = base + GreatMosque.top(run, state) + height / 2;
        scale.set(piece.scale.x * grow * (1 + BLUNT.radius * worn), height, piece.scale.z * grow * (1 + BLUNT.radius * worn));
        return;
      }
      case 'egg': {
        const { run } = role;
        const grow = wave(within(state.crest, CREST.egg), run.order, 0.4);
        const cone = role.cone * wave(within(state.crest, CREST.cone), run.order) * (1 - BLUNT.height * wearAt(piece.share, state));
        scale.multiplyScalar(smooth(grow / 0.5));
        // Each egg is lowered onto its tip.
        position.y = base + GreatMosque.top(run, state) + cone + scale.y * 0.4 + (1 - grow) * 2.5;
        return;
      }
      case 'toron': {
        const { run, row, axis, face, dir } = role;
        // The toron sprout out of the wall once the wall reaches their row, in a wave along the building.
        const reached = smooth((GreatMosque.top(run, state) - row - 0.3) / 0.8);
        const out = wave(within(state.crest, CREST.toron), run.order) * reached;
        const length = MOSQUE.toron.out * out;
        position.y = base + row;
        if (axis === 'x') {
          position.x = face + (dir * length) / 2;
          scale.x = length;
        } else {
          position.z = face + (dir * length) / 2;
          scale.z = length;
        }
        scale.y *= smooth(out / 0.3);
        if (axis === 'x') scale.z *= smooth(out / 0.3);
        else scale.x *= smooth(out / 0.3);
        return;
      }
    }
  }

  /** Paints a piece for a state: its earth worn by the rains in patches, fresh under the coat, wet right on its front. */
  private paint(piece: Piece, state: DjenneState) {
    const patch = piece.role.kind === 'course' || piece.role.kind === 'cone' ? piece.role.run.patch : 1;
    color.setHex(piece.tint).lerp(wornColor.setHex(piece.worn), Math.min(1, WORN_SHARE * wearAt(piece.share, state) * patch));
    if (piece.coated) {
      const wet = wetAt(piece.share, state);
      if (wet > 0) color.lerp(wetMud, COAT_WET.dark * wet).lerp(accent, COAT_WET.accent * wet);
    }
    // In Explore the chosen part goes to the accent and the rest sinks toward the ground.
    if (this.highlight) applyExploreFocus(color, piece.part === this.highlight, accent, ground);
    return color;
  }

  /** Places and paints every piece for a story state. Call it on the frames where the state moves. */
  setState(state: DjenneState) {
    const shapeMoved = !this.matricesPlaced || (Object.keys(state) as (keyof DjenneState)[]).some((key) => state[key] !== this.state[key]);
    this.matricesPlaced = true;
    Object.assign(this.state, state);

    for (const { mesh, pieces } of this.batches) {
      pieces.forEach((piece, index) => {
        if (shapeMoved) {
          this.place(piece, state);
          // A box flat on one axis would draw a sheet with NaN normals (black in the AO and ink passes): hide it whole.
          if (!(scale.x * scale.y * scale.z > 1e-6)) scale.setScalar(0);
          matrix.compose(position, rotation, scale);
          mesh.setMatrixAt(index, matrix);
        }
        mesh.setColorAt(index, this.paint(piece, state));
      });
      if (shapeMoved) mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }

    // false = only colors changed (the story skips the shadow refresh).
    // The flood: a slab over the pedestal top up to `FLOOD.depth` (m), as wide as the pedestal.
    const depth = FLOOD.depth * state.flood;
    this.water.visible = depth > 0.005;
    const width = (PEDESTAL_WIDTH - 0.5) / SCALE;
    this.water.scale.set(width, Math.max(depth, 0.005), width);
    this.water.position.y = depth / 2;
    this.water.material.uniforms.uFade.value = Math.min(1, state.flood * 4);
    return shapeMoved;
  }

  /** Keeps the water moving while it is on screen. */
  update(deltaSeconds: number) {
    if (!this.water.visible) return false;
    this.waterTime += deltaSeconds * FLOOD.speed;
    this.water.material.uniforms.uTime.value = this.waterTime;
    return true;
  }

  setHighlight(part: string | null) {
    this.highlight = part as MosquePart | null;
  }

  /** The part under the ray. */
  pick(raycaster: Raycaster): string | null {
    const hits = raycaster.intersectObjects(
      this.batches.map((batch) => batch.mesh),
      false,
    );
    for (const hit of hits) {
      const batch = this.batches.find((each) => each.mesh === hit.object);
      if (batch && hit.instanceId !== undefined) return batch.pieces[hit.instanceId].part;
    }
    return null;
  }

  get current(): DjenneState {
    return this.state;
  }

  dispose() {
    this.batches.forEach(({ mesh }) => mesh.dispose());
    this.geometries.forEach((geometry) => geometry.dispose());
    this.mud.dispose();
    this.water.geometry.dispose();
    this.water.material.dispose();
    this.haze.geometry.dispose();
    this.haze.material.dispose();
    this.water.removeFromParent();
    this.root.removeFromParent();
  }
}
