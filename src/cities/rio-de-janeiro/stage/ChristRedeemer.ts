import {
  AdditiveBlending,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  DynamicDrawUsage,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  LineBasicMaterial,
  LineSegments,
  Matrix4,
  Mesh,
  PlaneGeometry,
  Quaternion,
  ShaderMaterial,
  Shape,
  Sphere,
  Vector3,
  type Material,
  type Raycaster,
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { SKY_LAYER } from '../../../engine/render/LookPipeline';
import { yieldToMain } from '../../../engine/utils/yieldToMain';
import { applyExploreFocus, createToonPlaster, type MonumentModel } from '../../../engine/stages/shared/monument';
import { ChristSketch } from './ChristSketch';
import { FILL_STEP, plateAt, rodAnchors, readFigure, splitFigure, type BodyPart, type FigureSource, type LoosePart, type Section, type TipsPart } from './christFigure';
import { createLatticeUniforms, patchMosaic, type LatticeUniforms } from './christShading';
import {
  ACCENT,
  BASE_Y,
  CHRIST_MODEL,
  CLOUDS,
  FIGURE,
  FRAME,
  PIECES,
  PLASTER,
  RIO_ENV,
  STRIKE,
  TINT,
  REST,
  type ChristState,
} from './rioConfig';
import { FLASH_SPAN } from './rioStates';

/** The parts that have a card in the Explore chapter (ids of the cards in src/cities/rio-de-janeiro/story.ts). */
export type ChristPart = 'head' | 'hands' | 'heart' | 'mosaic' | 'frame' | 'rods' | 'pedestal';

const UP = new Vector3(0, 1, 0);
const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (from: number, to: number, value: number) => {
  const t = clamp01((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};

/** Meters of the figure: the soapstone figure stands on the pedestal of the monument. */
const FIGURE_Y = CHRIST_MODEL.pedestalHeight;
/** Where the loose pieces first are: high above the table and in front of the plane of the drawing (they never cross it), and they come in one after the other. */
const SCATTER = Array.from({ length: 10 }, (_, piece): [number, number, number] => [Math.sin(piece * 2.4) * 3, 34 + piece * 2, 12 + (piece % 3) * 3]);
/** The fingertips fall for this many meters (from the hand to the table), spreading sideways. */
const FALL = 30;

const accent = new Color(ACCENT);
const ground = new Color(RIO_ENV.backdrop);
const plasterColor = new Color(PLASTER.color);
const white = new Color(1, 1, 1);
const matrix = new Matrix4();
const position = new Vector3();
const scale = new Vector3();
const unitRotation = new Quaternion();
const color = new Color();
const textColor = new Color(STRIKE.rods);

/** Loads the sculpted figure (meshopt-compressed GLB). Nothing is written anywhere but the returned arrays, so a stale load cannot touch a newer one. */
async function loadFigure(): Promise<FigureSource> {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync(FIGURE.url);
  const source = readFigure(gltf.scene, { ...FIGURE, heart: FIGURE.heart });
  gltf.scene.traverse((object) => (object as Mesh).geometry?.dispose());
  return source;
}

/** The cut of the figure in a worker, so the main thread keeps answering; if workers are not there (or fail), the same math runs here. */
async function splitFigureOffThread(source: FigureSource): Promise<ReturnType<typeof splitFigure>> {
  const cuts = { ...FIGURE, heart: FIGURE.heart };
  if (typeof Worker === 'undefined') return splitFigure(source, cuts);
  const worker = new Worker(new URL('./figureWorker.ts', import.meta.url), { type: 'module' });
  try {
    return await new Promise((resolve, reject) => {
      worker.onmessage = ({ data }) => resolve(data);
      worker.onerror = reject;
      worker.postMessage({ source, cuts });
    });
  } catch {
    return splitFigure(source, cuts);
  } finally {
    worker.terminate();
  }
}

/** A block of the pedestal: a rectangle with its corners cut, standing from `y0` for `h` meters, colored by vertex. */
function pedestalBlock(w: number, d: number, h: number, y0: number, tint: number) {
  const hw = w / 2;
  const hd = d / 2;
  const cut = 0.5;
  const shape = new Shape();
  shape.moveTo(-hw + cut, -hd);
  shape.lineTo(hw - cut, -hd);
  shape.lineTo(hw, -hd + cut);
  shape.lineTo(hw, hd - cut);
  shape.lineTo(hw - cut, hd);
  shape.lineTo(-hw + cut, hd);
  shape.lineTo(-hw, hd - cut);
  shape.lineTo(-hw, -hd + cut);
  shape.closePath();
  const geometry = new ExtrudeGeometry(shape, { depth: h, bevelEnabled: false });
  // Extruded along z: lay it down so it grows up from y0.
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, y0, 0);
  return tinted(geometry, tint);
}

function tinted(source: BufferGeometry, tint: number) {
  const geometry = source.index ? source.toNonIndexed() : source;
  geometry.deleteAttribute('uv');
  const paint = new Color(tint);
  const count = geometry.getAttribute('position').count;
  const colors = new Float32Array(count * 3);
  for (let vertex = 0; vertex < count; vertex++) paint.toArray(colors, vertex * 3);
  geometry.setAttribute('color', new BufferAttribute(colors, 3));
  return geometry;
}

/** The pedestal of the monument (8 m, Santuário): base, shaft and cornice, a low door on the front (the chapel is inside). No reliefs: they were never made. */
function createPedestalGeometry() {
  const door = new BoxGeometry(1.8, 2.8, 0.3).translate(0, 1.4 + 1.4, 3.8 + 0.05);
  return mergeGeometries([
    pedestalBlock(9.6, 9, 1.4, 0, TINT.stoneDark),
    pedestalBlock(8.2, 7.6, 5.4, 1.4, TINT.stoneMid),
    pedestalBlock(9, 8.4, 1.2, 6.8, TINT.stoneLight),
    tinted(door, TINT.door),
  ]) as BufferGeometry;
}

/** A tapered box standing from y = 0 to 1 (a pillar that thins as it climbs). */
function createPillarGeometry() {
  const geometry = new BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
  const positions = geometry.getAttribute('position');
  for (let vertex = 0; vertex < positions.count; vertex++) {
    if (positions.getY(vertex) < 0.5) continue;
    positions.setX(vertex, positions.getX(vertex) * 0.6);
    positions.setZ(vertex, positions.getZ(vertex) * 0.6);
  }
  geometry.computeVertexNormals();
  return geometry;
}

/** Soft ring of cloud computed per pixel (air, on the sky layer; no texture, like the mist of Rome and New York): empty where the pedestal stands. */
function createCloudMaterial(opacity: number, seed: number) {
  return new ShaderMaterial({
    uniforms: { uColor: { value: new Color(CLOUDS.color) }, uOpacity: { value: opacity }, uSeed: { value: seed } },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      uniform vec3 uColor; uniform float uOpacity; uniform float uSeed; varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      void main() {
        float r = length(vUv - 0.5) * 2.0;
        float ring = smoothstep(0.08, 0.2, r) * (1.0 - smoothstep(0.5, 1.0, r));
        float n = 0.6 * noise(vUv * 7.0 + uSeed) + 0.4 * noise(vUv * 17.0 - uSeed);
        gl_FragColor = vec4(uColor, ring * (0.35 + 0.9 * n) * uOpacity);
      }`,
    transparent: true,
    blending: AdditiveBlending,
    depthWrite: false,
    fog: false,
  });
}

/** The jagged flash from the sky down to the fingertips, as a flat ribbon in the frontal plane of the statue. */
function createBoltGeometry(target: readonly [number, number, number], width: number = STRIKE.width) {
  const [x, y, z] = target;
  const steps = 9;
  const path: [number, number][] = [];
  for (let step = 0; step <= steps; step++) {
    const t = step / steps;
    const jag = step === steps ? 0 : (step % 2 === 0 ? 1 : -1) * (1.3 + 0.5 * Math.sin(step * 2.7));
    path.push([x - 7 * (1 - t) + jag, y + 40 * (1 - t)]);
  }
  const half = width / 2;
  const vertices: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  path.forEach(([px, py], index) => {
    vertices.push(px - half, py, z + 1.2, px + half, py, z + 1.2);
    uvs.push(0, 0, 1, 0);
    if (index === 0) return;
    const a = (index - 1) * 2;
    indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  });
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  return geometry;
}

/** The flash: a thin white core (a tenth of the ribbon, ~1-2 px on screen) and a soft halo that dies away to the sides. Added to the image after the shape pass (sky layer): no ink, no occlusion, no depth. */
function createBoltMaterial() {
  return new ShaderMaterial({
    uniforms: { uIntensity: { value: 0 }, uColor: { value: new Color(STRIKE.light) } },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      uniform float uIntensity; uniform vec3 uColor; varying vec2 vUv;
      void main() {
        float d = abs(vUv.x - 0.5) * 2.0;
        float core = 1.0 - smoothstep(0.05, 0.12, d);
        float halo = pow(max(1.0 - d, 0.0), 3.0) * 0.3;
        gl_FragColor = vec4(uColor * (core + halo) * uIntensity, 1.0);
      }`,
    transparent: true,
    blending: AdditiveBlending,
    depthTest: false,
    depthWrite: false,
    fog: false,
    side: DoubleSide,
  });
}

/**
 * Christ the Redeemer as a plaster maquette (docs/ART-DIRECTION.md §6, docs/briefs/christ-the-redeemer.md §4): the pedestal, the sculpted
 * figure (GLB) in three meshes whose shapes `setState` moves (the body that the concrete fills from the sole up, the loose head and hands
 * that arrive in chunks, the fingertips the lightning breaks), the frame of four pillars and 12 levels, the drawing of 1923, the flash, the
 * lightning rods and the clouds. About fifteen draw calls. Everything that appears, hides or moves is geometry (the ink pass draws every
 * mesh with its own material swapped, so a shader could not hide anything from it); the shader only paints the mosaic.
 * `setState` places everything for a story state as a pure function of it.
 */
export class ChristRedeemer implements MonumentModel<ChristState> {
  readonly root = new Group();
  /** Everything in the meters of the figure: the sole at y = 0, standing on the pedestal. */
  private readonly figureRoot = new Group();
  private readonly plaster = createToonPlaster(PLASTER.color, PLASTER.bands);
  private readonly pedestalMaterial = this.plaster.material.clone();
  private readonly bodyMaterial = this.plaster.material.clone();
  private readonly looseMaterial = this.plaster.material.clone();
  private readonly tipsMaterial = this.plaster.material.clone();
  private readonly bodyUniforms: LatticeUniforms = createLatticeUniforms(ACCENT, RIO_ENV.backdrop);
  private readonly looseUniforms: LatticeUniforms = createLatticeUniforms(ACCENT, RIO_ENV.backdrop);
  private readonly sketch = new ChristSketch();
  private readonly clouds: Mesh<PlaneGeometry, ShaderMaterial>[] = [];
  private pedestal!: Mesh<BufferGeometry, Material>;
  private bodyMesh!: Mesh<BufferGeometry, Material>;
  private capMesh!: Mesh<BufferGeometry, Material>;
  private looseMesh!: Mesh<BufferGeometry, Material>;
  private tipsMesh!: Mesh<BufferGeometry, Material>;
  private maquette!: Mesh<BufferGeometry, Material>;
  private easel!: Mesh<BoxGeometry, Material>;
  private pillars!: InstancedMesh;
  private plates!: InstancedMesh;
  private rods!: LineSegments<BufferGeometry, LineBasicMaterial>;
  private bolt!: Mesh<BufferGeometry, ShaderMaterial>;
  private readonly body: BodyPart;
  private readonly loose: LoosePart;
  private readonly tips: TipsPart;
  private readonly sections: readonly Section[];
  /** Half of the rectangle of the pillars at the base: inside the smallest plate (the frame is never wider than the skin lets it be). */
  private readonly pillarHalf: { x: number; z: number };
  private readonly anchors: readonly [number, number, number][];
  private readonly restPositions: Float32Array;
  /** Per piece: where it goes on the table (offset from its place on the figure). */
  private readonly tableOffset: Float32Array;
  private readonly pieceColors: Float32Array;
  private state: ChristState = { ...REST };
  private highlight: ChristPart | null = null;
  private appliedHighlight: ChristPart | null | undefined;
  private lastBodyCount = -1;

  private constructor(source: FigureSource, parts: ReturnType<typeof splitFigure>) {
    this.root.name = 'christ-the-redeemer';
    this.figureRoot.position.y = FIGURE_Y;
    this.body = parts.body;
    this.loose = parts.loose;
    this.tips = parts.tips;
    this.restPositions = parts.loose.positions.slice();
    this.pieceColors = new Float32Array(parts.loose.positions.length);
    this.anchors = rodAnchors(source, FIGURE.headFrom);
    // 12 levels, the same distance apart from the sole to the neck (the process does not give their heights).
    this.sections = Array.from({ length: FRAME.levels }, (_, level) => plateAt(source, 0.4 + ((FIGURE.neck - 0.4) * level) / (FRAME.levels - 1), FIGURE.torsoHalf, FRAME.shrink));
    const apothem = Math.cos(Math.PI / 8);
    this.pillarHalf = {
      x: 0.7 * apothem * Math.min(...this.sections.map((section) => section.radiusX)),
      z: 0.7 * apothem * Math.min(...this.sections.map((section) => section.radiusZ)),
    };
    // Where each loose piece goes on the table: the target of its group, minus the center of the group on the figure.
    this.tableOffset = new Float32Array(parts.loose.pieceCount * 3);
    const targets = [PIECES.head, PIECES.handRight, PIECES.handLeft];
    for (let piece = 0; piece < parts.loose.pieceCount; piece++) {
      const group = parts.loose.groupOf[piece];
      for (let axis = 0; axis < 3; axis++) {
        const target = targets[group][axis] - (axis === 1 ? FIGURE_Y : 0);
        this.tableOffset[piece * 3 + axis] = target - parts.loose.groupCenters[group * 3 + axis];
      }
    }
    this.sourceGeometry = this.buildSourceGeometry(source);
  }

  /** The figure as it is in the file (indexed): the workshop maquette is this, small. */
  private readonly sourceGeometry: BufferGeometry;

  private buildSourceGeometry(source: FigureSource) {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new BufferAttribute(source.positions, 3));
    geometry.setAttribute('normal', new BufferAttribute(source.normals, 3));
    geometry.setIndex(new BufferAttribute(source.index, 1));
    return geometry;
  }

  /** Builds in slices (the file, the three parts, then meshes), handing the main thread back between them. */
  static async create() {
    const source = await loadFigure();
    await yieldToMain();
    const model = new ChristRedeemer(source, await splitFigureOffThread(source));
    await yieldToMain();
    model.assemble();
    return model;
  }

  private assemble() {
    const wide = new Sphere(new Vector3(0, 15, 0), 420);
    const box = new BoxGeometry(1, 1, 1);

    // Pedestal of the monument, standing on the exhibit pedestal.
    this.pedestalMaterial.vertexColors = true;
    this.pedestal = new Mesh(createPedestalGeometry(), this.pedestalMaterial);
    this.pedestal.name = 'christ-pedestal';
    this.pedestal.castShadow = true;
    this.pedestal.receiveShadow = true;

    // Body: the triangles from the sole up; the concrete fills them by `drawRange`.
    const bodyGeometry = new BufferGeometry();
    bodyGeometry.setAttribute('position', new BufferAttribute(this.body.positions, 3));
    bodyGeometry.setAttribute('normal', new BufferAttribute(this.body.normals, 3));
    bodyGeometry.setAttribute('aHeart', new BufferAttribute(this.body.heart, 1));
    bodyGeometry.boundingSphere = wide.clone();
    patchMosaic(this.bodyMaterial, this.bodyUniforms, { heart: true, rest: false });
    this.bodyMaterial.side = DoubleSide;
    this.bodyMesh = new Mesh(bodyGeometry, this.bodyMaterial);
    this.bodyMesh.name = 'christ-body';
    this.bodyMesh.castShadow = true;
    this.bodyMesh.receiveShadow = true;
    this.bodyMesh.frustumCulled = false;

    // The cap over the top of the fill (one plane at a time): the fill is never a hollow shell, building or taking the statue apart.
    const capGeometry = new BufferGeometry();
    capGeometry.setAttribute('position', new BufferAttribute(this.body.caps.positions, 3));
    capGeometry.setAttribute('normal', new BufferAttribute(this.body.caps.normals, 3));
    capGeometry.setAttribute('aHeart', new BufferAttribute(new Float32Array(this.body.caps.positions.length / 3), 1));
    capGeometry.boundingSphere = wide.clone();
    this.capMesh = new Mesh(capGeometry, this.bodyMaterial);
    this.capMesh.name = 'christ-fill-cap';
    this.capMesh.castShadow = true;
    this.capMesh.receiveShadow = true;
    this.capMesh.frustumCulled = false;

    // Loose pieces: head and hands. Their positions and colors are rewritten by `setState`.
    const looseGeometry = new BufferGeometry();
    const looseSet = new BufferAttribute(this.loose.positions.slice(), 3);
    looseSet.setUsage(DynamicDrawUsage);
    const looseColors = new BufferAttribute(new Float32Array(this.loose.positions.length).fill(1), 3);
    looseColors.setUsage(DynamicDrawUsage);
    looseGeometry.setAttribute('position', looseSet);
    looseGeometry.setAttribute('normal', new BufferAttribute(this.loose.normals, 3));
    looseGeometry.setAttribute('color', looseColors);
    looseGeometry.setAttribute('aRest', new BufferAttribute(this.restPositions, 3));
    looseGeometry.boundingSphere = wide.clone();
    this.looseMaterial.vertexColors = true;
    this.looseMaterial.side = DoubleSide;
    patchMosaic(this.looseMaterial, this.looseUniforms, { heart: false, rest: true });
    this.looseMesh = new Mesh(looseGeometry, this.looseMaterial);
    this.looseMesh.name = 'christ-head-and-hands';
    this.looseMesh.castShadow = true;
    this.looseMesh.receiveShadow = true;
    this.looseMesh.frustumCulled = false;

    // The fingertips that the lightning breaks, in the accent.
    const tipsGeometry = new BufferGeometry();
    const tipsSet = new BufferAttribute(this.tips.positions.slice(), 3);
    tipsSet.setUsage(DynamicDrawUsage);
    const tipsColors = new Float32Array(this.tips.positions.length);
    for (let vertex = 0; vertex < tipsColors.length / 3; vertex++) white.clone().lerp(accent, 0.35).toArray(tipsColors, vertex * 3);
    tipsGeometry.setAttribute('position', tipsSet);
    tipsGeometry.setAttribute('normal', new BufferAttribute(this.tips.normals, 3));
    tipsGeometry.setAttribute('color', new BufferAttribute(tipsColors, 3));
    tipsGeometry.boundingSphere = wide.clone();
    this.tipsMaterial.vertexColors = true;
    this.tipsMaterial.side = DoubleSide;
    this.tipsMesh = new Mesh(tipsGeometry, this.tipsMaterial);
    this.tipsMesh.name = 'christ-fingertips';
    this.tipsMesh.castShadow = true;
    this.tipsMesh.frustumCulled = false;

    // Workshop maquette (4 m, Landowski's) on a simple easel: the figure of the file, small.
    this.maquette = new Mesh(this.sourceGeometry, this.plaster.material);
    this.maquette.name = 'christ-workshop-maquette';
    this.maquette.castShadow = true;
    this.maquette.receiveShadow = true;
    this.maquette.frustumCulled = false;
    this.easel = new Mesh(box, this.plaster.material);
    this.easel.scale.set(5, PIECES.workshop.easel, 3.2);
    this.easel.position.set(PIECES.workshop.position[0], BASE_Y + PIECES.workshop.easel / 2, PIECES.workshop.position[2]);
    this.easel.castShadow = true;
    this.easel.receiveShadow = true;

    // Frame: four tapered pillars and twelve octagonal level plates (rectangle of the section, corners cut).
    const frameBounds = new Sphere(new Vector3(0, 12, 0), 60);
    this.pillars = new InstancedMesh(createPillarGeometry(), this.plaster.material, 4);
    this.plates = new InstancedMesh(new CylinderGeometry(1, 1, 1, 8).rotateY(Math.PI / 8), this.plaster.material, FRAME.levels);
    for (const mesh of [this.pillars, this.plates]) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      mesh.boundingSphere = frameBounds.clone();
      mesh.setColorAt(0, color.set(TINT.concrete));
    }
    this.pillars.name = 'christ-pillars';
    this.plates.name = 'christ-levels';

    // Lightning rods, fine lines at the top of the head and of the fingers.
    const rodPoints: number[] = [];
    for (const [x, y, z] of this.anchors) rodPoints.push(x, y - 0.05, z, x, y + 0.45, z);
    const rodGeometry = new BufferGeometry();
    rodGeometry.setAttribute('position', new Float32BufferAttribute(rodPoints, 3));
    this.rods = new LineSegments(rodGeometry, new LineBasicMaterial({ color: STRIKE.rods, transparent: true, opacity: 0.7, toneMapped: false, fog: false }));
    this.rods.layers.set(SKY_LAYER);
    this.rods.frustumCulled = false;

    // The single flash.
    this.bolt = new Mesh(createBoltGeometry(this.tips.center, STRIKE.width * 10), createBoltMaterial());
    this.bolt.layers.set(SKY_LAYER);
    this.bolt.frustumCulled = false;

    // Clouds at the foot of the pedestal (air, not shapes: out of the ink pass).
    for (const [index, sheet] of [CLOUDS.low, CLOUDS.high].entries()) {
      const mesh = new Mesh(new PlaneGeometry(sheet.size, sheet.size).rotateX(-Math.PI / 2), createCloudMaterial(sheet.opacity, 3.7 * (index + 1)));
      mesh.position.y = BASE_Y + sheet.y;
      mesh.layers.set(SKY_LAYER);
      mesh.frustumCulled = false;
      this.clouds.push(mesh);
    }

    this.figureRoot.add(this.bodyMesh, this.capMesh, this.looseMesh, this.tipsMesh, this.pillars, this.plates, this.rods, this.bolt, this.sketch.root);
    this.root.add(this.pedestal, this.figureRoot, this.maquette, this.easel, ...this.clouds);
    this.setState(REST);
  }

  // ---------- State ----------

  /** Places and colors every piece for a story state. Call it on the frames where the state moves. */
  setState(state: ChristState): void | boolean {
    let unchanged = true;
    for (const key in state) {
      if (state[key as keyof ChristState] === this.state[key as keyof ChristState]) continue;
      unchanged = false;
      break;
    }
    if (unchanged && this.appliedHighlight === this.highlight) return false;
    const onlyColors = unchanged;
    this.appliedHighlight = this.highlight;
    this.state = { ...state };

    this.placeBody(state);
    this.placeLoose(state);
    this.placeTips(state.strike, state.figure > 0.98);
    this.placeFrame(state);
    this.placeWorkshop(state);
    this.placeLines(state);
    this.placeAir(state);
    this.paintPedestal();
    return onlyColors ? false : undefined;
  }

  /** The concrete fills the figure from the sole: the first `count` triangles (sorted by height) are the ones below the fill. */
  private placeBody(state: ChristState) {
    const { body, mosaic, heart, sketchFade, figure } = state;
    // The fill is the lower of the two: `body` (the concrete rising in chapter 3) and `figure` (the statue taken apart from the top in chapter 1).
    // It goes plane by plane (the body is cut in slabs of `FILL_STEP`): its top edge is a clean horizontal line, and a flat cap closes it.
    const fill = Math.min(body, figure);
    const height = Math.floor((fill * CHRIST_MODEL.figureHeight) / FILL_STEP + 1e-6) * FILL_STEP;
    const heights = this.body.triangleY;
    let count = heights.length;
    if (fill < 0.999) {
      let low = 0;
      let high = heights.length;
      while (low < high) {
        const middle = (low + high) >> 1;
        if (heights[middle] <= height) low = middle + 1;
        else high = middle;
      }
      count = low;
    }
    if (count !== this.lastBodyCount) {
      this.lastBodyCount = count;
      this.bodyMesh.geometry.setDrawRange(0, count * 3);
    }
    this.bodyMesh.visible = count > 0;
    const plane = Math.round(height / FILL_STEP);
    const caps = this.body.caps.start;
    const capped = fill < 0.999 && count > 0 && plane >= 1 && plane < caps.length;
    this.capMesh.visible = capped;
    if (capped) this.capMesh.geometry.setDrawRange(caps[plane - 1] * 3, (caps[plane] - caps[plane - 1]) * 3);
    const uniforms = this.bodyUniforms;
    uniforms.uMosaic.value = mosaic;
    uniforms.uLines.value = this.latticeLines(mosaic);
    uniforms.uHeartPulse.value = heart;
    // In the 1923 view the statue sinks toward the ground color so the drawing in front of it reads.
    uniforms.uGhost.value = 0.65 * sketchFade * smooth(0, 1, body);
    uniforms.uHLOn.value = this.highlight ? 1 : 0;
    uniforms.uHLSkin.value = this.highlight === 'mosaic' ? 1 : 0;
    uniforms.uHLHeart.value = this.highlight === 'heart' ? 1 : 0;
  }

  /** Head and hands: each piece arrives scaled up and from above, in the accent, and joins at the foot of the pedestal; then all rise to the figure. */
  private placeLoose(state: ChristState) {
    const { pieces, hands, strike, mosaic, sketchFade } = state;
    // With the head and hands on the figure they are "assembled" whatever `pieces` says (the prologue has pieces = 0).
    const assembled = 1 - (1 - pieces) * (1 - hands);
    // Taking the statue apart (chapter 1) the plane that lowers through the body also removes head and hands: a piece goes (whole, in its place, not apart
    // from the others) when the plane passes its center. In the build (`pieces` mode) every piece shows.
    const limit = pieces > 0.02 ? Infinity : state.figure * CHRIST_MODEL.figureHeight;
    this.looseMesh.visible = (state.figure > 0.02 || pieces > 0.02) && assembled > 0.001;
    if (!this.looseMesh.visible) return;
    const loose = this.loose;
    const count = loose.pieceCount;
    const geometry = this.looseMesh.geometry;
    const positions = geometry.getAttribute('position') as BufferAttribute;
    const colors = geometry.getAttribute('color') as BufferAttribute;
    const array = positions.array as Float32Array;
    const offsets = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const tints = new Float32Array(count);
    const rise = smooth(0, 1, hands);
    for (let piece = 0; piece < count; piece++) {
      const arrival = clamp01(assembled * 1.5 - (piece / (count - 1)) * 0.5);
      const settle = smooth(0, 1, arrival);
      scales[piece] = clamp01(arrival * 4) * (limit >= loose.centers[piece * 3 + 1] ? 1 : 0);
      tints[piece] = arrival > 0.001 && arrival < 0.999 ? 1 - smooth(0.55, 1, arrival) : 0;
      for (let axis = 0; axis < 3; axis++) {
        offsets[piece * 3 + axis] = SCATTER[piece][axis] * (1 - settle) + this.tableOffset[piece * 3 + axis] * (1 - rise);
      }
    }
    const rest = this.restPositions;
    const pieceOf = loose.piece;
    for (let vertex = 0; vertex < pieceOf.length; vertex++) {
      const piece = pieceOf[vertex];
      const s = scales[piece];
      for (let axis = 0; axis < 3; axis++) {
        const at = vertex * 3 + axis;
        const center = loose.centers[piece * 3 + axis];
        array[at] = center + (rest[at] - center) * s + offsets[piece * 3 + axis];
      }
    }
    positions.needsUpdate = true;

    // While the fingertips are broken they are not in the hand (strike 0.15-0.45); the new tiles come back in the accent.
    const broken = strike > FLASH_SPAN && strike < 0.45;
    const total = broken ? loose.mainTriangles : loose.positions.length / 9;
    geometry.setDrawRange(0, total * 3);
    const restored = strike > 0.45 && strike < 0.75 ? 1 - (strike - 0.45) / 0.3 : 0;

    // Colors: accent while a piece arrives, the 1923 ghost, the concrete tone once lifted, and the Explore focus.
    const ghost = 0.65 * sketchFade * smooth(0, 1, hands);
    const table = this.pieceColors;
    for (let piece = 0; piece < count; piece++) {
      const group = loose.groupOf[piece];
      for (let tip = 0; tip < 2; tip++) {
        color.copy(white).lerp(accent, 0.35 * Math.max(tints[piece], tip ? restored : 0));
        if (this.highlight) applyExploreFocus(color, this.isChosen(group), accent, ground);
        color.lerp(ground, ghost);
        color.toArray(table, (piece * 2 + tip) * 3);
      }
    }
    const colorArray = colors.array as Float32Array;
    const tipOf = loose.tip;
    for (let vertex = 0; vertex < pieceOf.length; vertex++) {
      const from = (pieceOf[vertex] * 2 + tipOf[vertex]) * 3;
      const at = vertex * 3;
      colorArray[at] = table[from];
      colorArray[at + 1] = table[from + 1];
      colorArray[at + 2] = table[from + 2];
    }
    colors.needsUpdate = true;

    const uniforms = this.looseUniforms;
    uniforms.uMosaic.value = mosaic;
    uniforms.uLines.value = this.latticeLines(mosaic);
    // Plaster casts at the foot of the pedestal; concrete once they rise to the figure and wait for their soapstone.
    uniforms.uConcrete.value = 1 - (1 - PLASTER.concrete) * rise;
  }

  /** The lattice is a faint texture; it only draws itself strongly while the strips are laid and in the card of the skin. */
  private latticeLines(mosaic: number) {
    return this.highlight === 'mosaic' ? 0.4 : 0.07 + 0.38 * Math.sin(Math.PI * clamp01(mosaic));
  }

  /** Is the loose group (0 head, 1 and 2 hands) the one under the finger in Explore? */
  private isChosen(group: number) {
    return this.highlight === 'mosaic' || this.highlight === (group === 0 ? 'head' : 'hands');
  }

  /** The fingertips: they fall as debris in the accent, scattered about their own centroids, and shrink away. */
  private placeTips(strike: number, shown: boolean) {
    const live = shown && strike > FLASH_SPAN && strike < 0.55;
    this.tipsMesh.visible = live;
    if (!live) return;
    const fall = clamp01((strike - FLASH_SPAN) / 0.27);
    const fade = smooth(0.4, 0.55, strike);
    const geometry = this.tipsMesh.geometry;
    const positions = geometry.getAttribute('position') as BufferAttribute;
    const array = positions.array as Float32Array;
    const { centers, seeds } = this.tips;
    const base = this.tips.positions;
    for (let vertex = 0; vertex < seeds.length; vertex++) {
      const seed = seeds[vertex];
      const at = vertex * 3;
      const sideways = fall * 1.2;
      array[at] = centers[at] + (base[at] - centers[at]) * (1 - fade) + Math.sin(seed * 40) * sideways;
      array[at + 1] = centers[at + 1] + (base[at + 1] - centers[at + 1]) * (1 - fade) - FALL * fall * fall;
      array[at + 2] = centers[at + 2] + (base[at + 2] - centers[at + 2]) * (1 - fade) + Math.cos(seed * 17) * sideways;
    }
    positions.needsUpdate = true;
  }

  /** The four pillars climb and the levels appear one after the other from the sole (the new one in the accent). Only while the concrete has not covered them. */
  private placeFrame(state: ChristState) {
    const { frame } = state;
    // It depends only on its own state (`frame`): the story retracts it when the skin has closed over it.
    const visible = frame > 0.05;
    this.pillars.visible = visible;
    this.plates.visible = visible;
    if (!visible) return;
    const top = FIGURE.neck;
    let index = 0;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const base = new Vector3(sx * this.pillarHalf.x, 0.1, sz * this.pillarHalf.z);
        const full = new Vector3(sx * this.pillarHalf.x * 0.6, top, sz * this.pillarHalf.z * 0.6);
        const direction = full.clone().sub(base);
        const length = direction.length() * frame;
        position.copy(base);
        scale.set(FRAME.pillar, Math.max(length, 1e-4), FRAME.pillar);
        matrix.compose(position, unitRotation.setFromUnitVectors(UP, direction.normalize()), scale);
        this.pillars.setMatrixAt(index, matrix);
        this.paintFrame(this.pillars, index, 0);
        index++;
      }
    }
    this.pillars.instanceMatrix.needsUpdate = true;

    for (let level = 0; level < FRAME.levels; level++) {
      const section = this.sections[level];
      const y = 0.4 + ((top - 0.4) * level) / (FRAME.levels - 1);
      // Each level appears when the pillars have reached its height.
      const grown = clamp01((frame - ((y - 0.4) / (top - 0.4)) * 0.94) / 0.06);
      position.set(section.x, y, section.z);
      scale.set(section.radiusX, Math.max(FRAME.plate * grown, 1e-4), section.radiusZ);
      matrix.compose(position, unitRotation.identity(), scale);
      this.plates.setMatrixAt(level, matrix);
      this.paintFrame(this.plates, level, grown > 0 && grown < 1 ? 1 : 0);
    }
    this.plates.instanceMatrix.needsUpdate = true;
    for (const mesh of [this.pillars, this.plates]) if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }

  private paintFrame(mesh: InstancedMesh, index: number, fresh: number) {
    color.set(TINT.concrete).lerp(accent, 0.85 * fresh);
    if (this.highlight) applyExploreFocus(color, this.highlight === 'frame', accent, ground);
    mesh.setColorAt(index, color);
  }

  /** The 4 m workshop maquette arrives with the pieces and leaves when they rise to the figure. */
  private placeWorkshop(state: ChristState) {
    const { pieces, hands } = state;
    const share = smooth(0, 1, pieces) * (1 - smooth(0, 1, hands));
    const size = PIECES.workshop.scale * share;
    this.maquette.visible = share > 0.03;
    this.easel.visible = this.maquette.visible;
    if (!this.maquette.visible) return;
    this.maquette.scale.setScalar(size);
    this.maquette.position.set(PIECES.workshop.position[0], BASE_Y + PIECES.workshop.easel, PIECES.workshop.position[2]);
    this.easel.scale.y = PIECES.workshop.easel * smooth(0, 1, pieces);
    this.easel.position.y = BASE_Y + this.easel.scale.y / 2;
  }

  /** The drawing, the lightning rods and the flash. */
  private placeLines(state: ChristState) {
    const { sketch, sketchFade, rods, bolt } = state;
    color.copy(accent);
    if (this.highlight) applyExploreFocus(color, false, accent, ground);
    this.sketch.setState(sketch, sketchFade, color);

    // They leave with the figure (`figure`), not when their own eased value reaches 0.
    this.rods.visible = rods > 0.01 && state.figure > 0.98;
    this.rods.geometry.setDrawRange(0, Math.ceil(this.anchors.length * rods) * 2);
    this.rods.material.color.copy(this.highlight === 'rods' ? accent : textColor);

    this.bolt.visible = bolt > 0.005;
    this.bolt.material.uniforms.uIntensity.value = bolt;
  }

  private placeAir(state: ChristState) {
    const { cloud } = state;
    [CLOUDS.low, CLOUDS.high].forEach((sheet, index) => {
      const mesh = this.clouds[index];
      mesh.visible = cloud > 0.005;
      mesh.material.uniforms.uOpacity.value = sheet.opacity * cloud;
    });
  }

  private paintPedestal() {
    this.pedestalMaterial.color.copy(plasterColor);
    if (this.highlight) applyExploreFocus(this.pedestalMaterial.color, this.highlight === 'pedestal', accent, ground);
  }

  setHighlight(part: string | null) {
    this.highlight = part as ChristPart | null;
  }

  /** The nearest part under the ray (the clouds, the drawing, the flash and the rods sit on the sky layer, which rays skip). */
  pick(raycaster: Raycaster): string | null {
    const targets = [this.bodyMesh, this.looseMesh, this.pedestal, this.plates, this.pillars].filter((object) => object.visible);
    const [hit] = raycaster.intersectObjects(targets, false);
    if (!hit) return null;
    if (hit.object === this.pedestal) return 'pedestal';
    if (hit.object === this.plates || hit.object === this.pillars) return 'frame';
    if (hit.object === this.looseMesh) return hit.face ? (this.loose.groupOf[this.loose.piece[hit.face.a]] === 0 ? 'head' : 'hands') : null;
    if (!hit.face) return null;
    const heart = this.bodyMesh.geometry.getAttribute('aHeart');
    return (heart.getX(hit.face.a) + heart.getX(hit.face.b) + heart.getX(hit.face.c)) / 3 > 0.3 ? 'heart' : 'mosaic';
  }

  get current(): ChristState {
    return this.state;
  }

  dispose() {
    for (const mesh of [this.pedestal, this.bodyMesh, this.capMesh, this.looseMesh, this.tipsMesh, this.bolt, this.rods, ...this.clouds]) {
      mesh.geometry.dispose();
      (mesh.material as Material).dispose();
    }
    for (const mesh of [this.pillars, this.plates]) {
      mesh.geometry.dispose();
      mesh.dispose();
    }
    this.easel.geometry.dispose();
    this.sourceGeometry.dispose();
    this.sketch.dispose();
    this.pedestalMaterial.dispose();
    this.bodyMaterial.dispose();
    this.looseMaterial.dispose();
    this.tipsMaterial.dispose();
    this.plaster.dispose();
    this.root.removeFromParent();
  }
}
