import {
  BoxGeometry,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  LineBasicMaterial,
  LineSegments,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshToonMaterial,
  Points,
  PointsMaterial,
  Quaternion,
  Sphere,
  Vector3,
  type Raycaster,
} from 'three';
import type { HallPart } from './forbiddenFile';
import { SKY_LAYER } from '../../../engine/render/LookPipeline';
import { createRandom } from '../../../engine/utils/random';
import { yieldToMain } from '../../../engine/utils/yieldToMain';
import { applyExploreFocus, createToonPlaster, type MonumentModel } from '../../../engine/stages/shared/monument';
import { DIM, FIGURES, HALL, MODEL_SHIFT, MODEL_URL, PLASTER, REST, SCALE, SEED, TINT, type ForbiddenState } from './forbiddenCityConfig';

/** The parts of the maquette that have a card in the Explore chapter (ids of the cards in src/cities/forbidden-city/story.ts). */
export type ForbiddenPart = 'roof' | 'dougong' | 'columns' | 'terrace' | 'ramp' | 'beasts';

/** What an instanced piece does with the state. */
type Role =
  /** A set of dougong of the ring; `order` 0..1 is when it arrives in the build. */
  | { kind: 'ring'; order: number }
  /** A piece of a corner set; `order` as above, `index` of the piece, `dir` where it goes when the set comes apart (only the south-east one does, `apart`). */
  | { kind: 'corner'; order: number; index: number; dir: [number, number, number]; apart: boolean }
  /** A figure of the ridge: `index` 0 is the immortal, 1..10 the beasts. */
  | { kind: 'figure'; index: number }
  /** A building of the complex: `order` 0..1 is when it rises (nearest to the axis first). */
  | { kind: 'context'; order: number };

interface Piece {
  part: ForbiddenPart;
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
 * A mesh of the imported hall. Its geometry is around its own origin (its anchor). `order` 0..1 is when it arrives in the build;
 * `hall` pieces rock in the earthquake and burn; `rise` pieces come up out of the pedestal, the rest fall onto the hall; `roof`
 * pieces lift to show the dougong.
 */
interface HallGroup {
  node: string;
  part: ForbiddenPart;
  order: number;
  tint: number;
  hall: boolean;
  rise?: boolean;
  roof?: boolean;
}

const HALL_NODES: readonly HallGroup[] = [
  { node: 'terrace1', part: 'terrace', order: 0, tint: TINT.marble, hall: false, rise: true },
  { node: 'terrace2', part: 'terrace', order: 0.14, tint: TINT.marbleMid, hall: false, rise: true },
  { node: 'terrace3', part: 'terrace', order: 0.28, tint: TINT.marbleTop, hall: false, rise: true },
  { node: 'plinth', part: 'terrace', order: 0.36, tint: TINT.marble, hall: false, rise: true },
  { node: 'columns', part: 'columns', order: 0.46, tint: TINT.column, hall: true },
  { node: 'walls', part: 'columns', order: 0.54, tint: TINT.vermilion, hall: true },
  { node: 'doors', part: 'columns', order: 0.58, tint: TINT.door, hall: true },
  { node: 'frieze', part: 'roof', order: 0.6, tint: TINT.qinglu, hall: true },
  { node: 'plaque', part: 'columns', order: 0.62, tint: TINT.plaque, hall: true },
  { node: 'brackets', part: 'dougong', order: 0.64, tint: TINT.qingluBlue, hall: true },
  { node: 'roofLower', part: 'roof', order: 0.78, tint: TINT.tile, hall: true, roof: true },
  { node: 'roofUpper', part: 'roof', order: 0.9, tint: TINT.tile, hall: true, roof: true },
  { node: 'ridge', part: 'roof', order: 0.98, tint: TINT.tile, hall: true, roof: true },
];

interface HallMesh {
  group: HallGroup;
  mesh: Mesh<BufferGeometry, MeshToonMaterial>;
  /** Where its origin stands in the model (meters, `y` over the pedestal). */
  anchor: Vector3;
}

/** A mesh smaller than this share of its size is hidden (uniform scale, so no axis ever collapses alone). */
const MIN_SCALE = 0.004;
/** How the build is spread: a piece takes `WINDOW` of the progress to arrive, how high it falls from, how far a terrace rises from below. */
const WINDOW = 0.18;
const FALL = 9;
const RISE = 10;
/** The pieces of a corner set come apart one after another: share of the progress the last one starts late. */
const STAGGER = 0.8;
/** Tone by instance: how much a plaster piece may be darker than its tint, so the light draws each one a little different. */
const TONE_SPREAD = 0.08;
/** The axis: width, where it starts in the south and how far it runs to the north (meters; it goes on into the fog). */
const AXIS = { width: 1.6, start: 170, length: 1270 };
/** The sky: radius of the dome of stars, how many, elevation of the Pole Star over the northern horizon (degrees), turn speed (radians per second). */
const SKY = { radius: 2400, stars: 420, pole: 20, speed: 0.012 };
/** Rocking of the hall in the earthquake: roll and pitch (radians), sideways shift (meters), frequency (radians per second). */
const SWAY = { roll: 0.03, pitch: 0.012, shift: 0.5, speed: 9 };

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (value: number) => {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
};
/** Share of its arrival a piece with `order` has made for the build progress. */
const arrive = (order: number, progress: number) => smooth((progress - order * (1 - WINDOW)) / WINDOW);
/** The context: eave overhang per side, platform height, courtyard step and wall height, and the three fixed sizes (width, depth, wall, roof). */
const EAVE = 4.5;
const PLATFORM = 2;
const COURT = 46;
const WALL_HEIGHT = 7;
const SIZES = {
  hall: [26, 18, 6.5, 5],
  pavilion: [16, 16, 5, 4],
  gallery: [12, 30, 5, 3.6],
} as const satisfies Record<string, readonly [number, number, number, number]>;

/**
 * A hip roof of base 1 x 1 and height 1, with a ridge along x of half the length, and skirts that curve: shallow at the eave and
 * steeper toward the ridge (three rings between eave and ridge). One geometry for every roof of the context, so it stays one draw call.
 */
function hipRoof() {
  const rings = [0, 1 / 3, 2 / 3, 1].map((t) => ({ halfX: 0.5 + (0.25 - 0.5) * t, halfZ: 0.5 * (1 - t), y: t ** 1.8 }));
  const corners = (ring: (typeof rings)[number]) => [
    [-ring.halfX, ring.y, -ring.halfZ],
    [ring.halfX, ring.y, -ring.halfZ],
    [ring.halfX, ring.y, ring.halfZ],
    [-ring.halfX, ring.y, ring.halfZ],
  ];
  const positions: number[] = [];
  for (let index = 0; index < rings.length - 1; index++) {
    const lower = corners(rings[index]);
    const upper = corners(rings[index + 1]);
    for (let side = 0; side < 4; side++) {
      const next = (side + 1) % 4;
      positions.push(...lower[side], ...upper[next], ...lower[next], ...lower[side], ...upper[side], ...upper[next]);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new Float32BufferAttribute(new Array((positions.length / 3) * 2).fill(0), 2));
  geometry.computeVertexNormals();
  return geometry;
}

const TONED = new Set<number>([TINT.marble, TINT.marbleMid, TINT.marbleTop, TINT.wall, TINT.roof, TINT.base]);

const matrix = new Matrix4();
const position = new Vector3();
const scale = new Vector3();
const rotation = new Quaternion();
const UP = new Vector3(0, 1, 0);
const color = new Color();
const plasterColor = new Color(PLASTER.color);
const accent = new Color(TINT.accent);
const ground = new Color(TINT.ground);
let reducedQuery: MediaQueryList | undefined;
const prefersReducedMotion = () => (reducedQuery ??= window.matchMedia('(prefers-reduced-motion: reduce)')).matches;

interface HallSource {
  group: HallGroup;
  geometry: BufferGeometry;
  anchor: Vector3;
}

/** Loads the hall (meshopt GLB) and makes its normals, in a worker (on the main thread if there is none). Nothing is written anywhere but the returned list, so a stale load cannot touch a newer one. */
async function loadHall(): Promise<HallSource[]> {
  const parts = await readHallOffThread(HALL_NODES.map((group) => group.node));
  return HALL_NODES.map((group) => {
    const part = parts.find((candidate) => candidate.node === group.node);
    if (!part) throw new Error(`forbidden.glb has no ${group.node}`);
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(part.position, 3));
    geometry.setAttribute('normal', new Float32BufferAttribute(part.normal, 3));
    return { group, geometry, anchor: new Vector3(part.origin[0] + MODEL_SHIFT.x, part.origin[1] + MODEL_SHIFT.y, part.origin[2] + MODEL_SHIFT.z) };
  });
}

async function readHallOffThread(nodes: string[]): Promise<HallPart[]> {
  const onMainThread = async () => {
    const { readHall } = await import('./forbiddenFile');
    return readHall(await (await fetch(MODEL_URL)).arrayBuffer(), nodes);
  };
  if (typeof Worker === 'undefined') return onMainThread();
  const worker = new Worker(new URL('./forbiddenWorker.ts', import.meta.url), { type: 'module' });
  try {
    return await new Promise<HallPart[]>((resolve, reject) => {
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

/** Pieces of a corner set (a stack of dou blocks, gong arms and the ang lever on the diagonal), in the frame of the corner: `at` is the center of the base, x and z growing outward. `dir` is where each goes when it comes apart. */
const CORNER: readonly { size: [number, number, number]; at: [number, number, number]; dir: [number, number, number]; tint: number; diagonal?: boolean }[] = [
  { size: [1.8, 0.7, 1.8], at: [0, 0, 0], dir: [0, -0.3, 0], tint: TINT.qingluBlue },
  { size: [4, 0.45, 0.75], at: [1.1, 0.7, 0], dir: [0.7, 0.1, 0], tint: TINT.vermilion },
  { size: [0.75, 0.45, 4], at: [0, 0.7, 1.1], dir: [0, 0.1, 0.7], tint: TINT.vermilion },
  { size: [0.9, 0.5, 0.9], at: [2.4, 1.15, 0], dir: [0.9, 0.5, 0], tint: TINT.qingluBlue },
  { size: [0.9, 0.5, 0.9], at: [0, 1.15, 2.4], dir: [0, 0.5, 0.9], tint: TINT.qingluBlue },
  { size: [5, 0.5, 0.8], at: [1.5, 1.65, 0], dir: [1, 0.9, 0], tint: TINT.vermilion },
  { size: [0.8, 0.5, 5], at: [0, 1.65, 1.5], dir: [0, 0.9, 1], tint: TINT.vermilion },
  { size: [0.7, 0.55, 6.4], at: [1.2, 2.15, 1.2], dir: [0.8, 1.4, 0.8], tint: TINT.qingluBlue, diagonal: true },
  { size: [1.4, 0.5, 1.4], at: [0, 2.15, 0], dir: [0, 1.4, 0], tint: TINT.qingluBlue },
];

/**
 * The Hall of Supreme Harmony as a painted maquette (docs/ART-DIRECTION.md §6, docs/briefs/forbidden-city.md): the hall, its terrace
 * of three levels and the brackets come from an imported model (`forbidden.glb`, thirteen meshes, each with its own toon material of
 * the common plaster, painted in the real colors by tint); around it, instanced boxes for the ring of dougong, the corner set that
 * comes apart and the guardians of the ridge, two instanced meshes (boxes and pyramids) for the buildings of the complex that fade
 * into the fog, the line of the axis, the stars that turn around the Pole Star, and the ghost outline of the burnt hall.
 * `setState` is a pure function of the state; only the earthquake and the sky move with the clock (`update`).
 */
export class ForbiddenCity implements MonumentModel<ForbiddenState> {
  readonly root = new Group();
  /** Everything that rocks: the hall without its terrace, turning about the top of the plinth. */
  private readonly hall = new Group();
  private readonly plaster = createToonPlaster(PLASTER.color, PLASTER.bands);
  private readonly random = createRandom(SEED);
  private readonly geometries: BufferGeometry[] = [];
  private readonly batches: Batch[] = [];
  private readonly meshes: HallMesh[] = [];
  private readonly boxPieces: Piece[] = [];
  private readonly wallPieces: Piece[] = [];
  private readonly roofPieces: Piece[] = [];
  private boxes!: Batch;
  private state: ForbiddenState = { ...REST };
  private highlight: ForbiddenPart | null = null;
  private matricesPlaced = false;
  private swayTime = 0;
  private swaying = false;
  private skyAngle = 0;
  private readonly axisLine: Mesh<BoxGeometry, MeshBasicMaterial>;
  private readonly ghost: LineSegments<BufferGeometry, LineBasicMaterial>;
  private readonly stars: Points<BufferGeometry, PointsMaterial>;
  private readonly poleStar: Points<BufferGeometry, PointsMaterial>;
  private readonly poleAxis: Vector3;

  private constructor() {
    this.root.name = 'forbidden-city';
    this.root.scale.setScalar(SCALE);
    this.hall.name = 'forbidden-hall';
    this.hall.position.set(0, HALL.floor, 0);
    this.root.add(this.hall);

    this.axisLine = new Mesh(new BoxGeometry(1, 1, 1), new MeshBasicMaterial({ color: TINT.accent }));
    this.axisLine.name = 'forbidden-axis';
    this.axisLine.layers.set(SKY_LAYER);
    this.axisLine.frustumCulled = false;
    this.axisLine.visible = false;

    this.ghost = new LineSegments(this.buildGhost(), new LineBasicMaterial({ color: TINT.accent, transparent: true, opacity: 0, depthWrite: false }));
    this.ghost.name = 'forbidden-ghost';
    this.ghost.layers.set(SKY_LAYER);
    this.ghost.frustumCulled = false;
    this.ghost.visible = false;

    const pole = (SKY.pole * Math.PI) / 180;
    // The Pole Star stands over the north (-z); the other stars turn about the line from the center to it.
    this.poleAxis = new Vector3(0, Math.sin(pole), -Math.cos(pole));
    this.stars = this.buildStars();
    this.poleStar = this.buildPoleStar();
    this.root.add(this.axisLine, this.ghost, this.stars, this.poleStar);
  }

  /** Loads the hall, then builds the rest in slices (the complex, then the dougong, then the figures), handing the main thread back between them. */
  static async create() {
    const source = await loadHall();
    await yieldToMain();
    const model = new ForbiddenCity();
    model.buildHall(source);
    await yieldToMain();
    model.buildRing();
    model.buildCorners();
    model.buildFigures();
    await yieldToMain();
    model.buildContext();
    model.assemble();
    return model;
  }

  // ---------- Lines and sky ----------

  /** Ghost of the hall (what the fire took): the plinth, the columns, the two roofs and their ridges, as thin lines. */
  private buildGhost() {
    const { columns, floor, lower, upper } = HALL;
    const points: number[] = [];
    const segment = (a: number[], b: number[]) => points.push(...a, ...b);
    const rect = (halfX: number, halfZ: number, y: number) => {
      const corners = [[halfX, y, halfZ], [halfX, y, -halfZ], [-halfX, y, -halfZ], [-halfX, y, halfZ]];
      corners.forEach((corner, index) => segment(corner, corners[(index + 1) % 4]));
      return corners;
    };
    const base = rect(columns.halfX, columns.halfZ, floor);
    const top = rect(columns.halfX, columns.halfZ, lower.eave);
    base.forEach((corner, index) => segment(corner, top[index]));
    const wall = rect(columns.halfX + 1.9, columns.halfZ - 0.4, lower.top);
    const eave = rect(lower.halfX, lower.halfZ, lower.eave);
    eave.forEach((corner, index) => segment(corner, wall[index]));
    const upperEave = rect(upper.halfX, upper.halfZ, upper.eave);
    const ridge = [[-upper.halfX + 5.2, upper.top, 0], [upper.halfX - 7.7, upper.top, 0]];
    segment(ridge[0], ridge[1]);
    upperEave.forEach((corner) => segment(corner, corner[0] > 0 ? ridge[1] : ridge[0]));
    for (let step = -4; step <= 4; step++) segment([step * 8, floor, columns.halfZ], [step * 8, lower.eave, columns.halfZ]);
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(points, 3));
    return geometry;
  }

  /** Faint star field on a dome; the Group-less points are turned about the pole axis in `update` (out of the ink pass and not touched by the fog). */
  private buildStars() {
    const random = createRandom(SEED + 5);
    const positions = new Float32Array(SKY.stars * 3);
    for (let index = 0; index < SKY.stars; index++) {
      // Down to a little under the horizon: from a high camera the dome is seen past the edge of the pedestal.
      const rise = -0.25 + 1.2 * random() ** 0.9;
      const flat = Math.sqrt(Math.max(1 - rise * rise, 0));
      const turn = random() * Math.PI * 2;
      positions.set([SKY.radius * flat * Math.cos(turn), SKY.radius * rise, SKY.radius * flat * Math.sin(turn)], index * 3);
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
    const stars = new Points(geometry, new PointsMaterial({ color: 0xe8e4ff, size: 2, sizeAttenuation: false, transparent: true, opacity: 0.6, depthWrite: false, fog: false }));
    stars.name = 'forbidden-stars';
    stars.layers.set(SKY_LAYER);
    stars.frustumCulled = false;
    return stars;
  }

  private buildPoleStar() {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(this.poleAxis.clone().multiplyScalar(SKY.radius).toArray(), 3));
    const star = new Points(geometry, new PointsMaterial({ color: 0xffffff, size: 5, sizeAttenuation: false, transparent: true, opacity: 0.95, depthWrite: false, fog: false }));
    star.name = 'forbidden-pole-star';
    star.layers.set(SKY_LAYER);
    star.frustumCulled = false;
    return star;
  }

  // ---------- Building the pieces (real meters) ----------

  /** A tint a little darker, at random but always the same: no two pieces take the light alike. */
  private tone(tint: number) {
    if (!TONED.has(tint)) return tint;
    return color.setHex(tint).multiplyScalar(1 - this.random() * TONE_SPREAD).getHex();
  }

  private piece(list: Piece[], part: ForbiddenPart, role: Role, tint: number, at: [number, number, number], size: [number, number, number], turn = 0) {
    list.push({ part, tint: this.tone(tint), position: new Vector3(...at), size: new Vector3(...size), turn, role });
  }

  /** The meshes of the imported hall: the terrace and plinth go on the root, the rest on the rocking group. */
  private buildHall(source: HallSource[]) {
    for (const { group, geometry, anchor } of source) {
      const mesh = new Mesh(geometry, this.plaster.material.clone());
      mesh.name = `forbidden-${group.node}`;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      this.meshes.push({ group, mesh, anchor });
      (group.hall ? this.hall : this.root).add(mesh);
    }
  }

  /** The ring of dougong under the eaves: one set (dou, two gong, a cross arm and a small dou) every 4 m on the line of the columns, from the corners in. */
  private buildRing() {
    const { halfX, halfZ } = HALL.columns;
    const sets: { x: number; z: number; outX: number; outZ: number }[] = [];
    for (let x = -32; x <= 32; x += 4) for (const sz of [-1, 1]) sets.push({ x, z: sz * halfZ, outX: 0, outZ: sz });
    for (let z = -16; z <= 16; z += 4) for (const sx of [-1, 1]) sets.push({ x: sx * halfX, z, outX: sx, outZ: 0 });
    sets.forEach((set, index) => {
      const role: Role = { kind: 'ring', order: 0.66 + 0.1 * (index / sets.length) };
      // `along` is toward the outside of the hall, `across` is the other horizontal axis; sizes are (across, height, along).
      const add = (across: number, height: number, along: number, offsetAlong: number, y: number, tint: number, wide = false) => {
        const alongX = set.outX !== 0;
        const size: [number, number, number] = alongX ? [wide ? across : along, height, wide ? along : across] : [wide ? along : across, height, wide ? across : along];
        const at: [number, number, number] = [set.x + set.outX * offsetAlong, HALL.ring.from + y, set.z + set.outZ * offsetAlong];
        this.piece(this.boxPieces, 'dougong', role, tint, at, size);
      };
      add(1.3, 0.7, 1.3, 0, 0, TINT.qingluBlue);
      add(0.55, 0.45, 3, 0.75, 0.7, TINT.vermilion);
      add(3, 0.45, 0.55, 0, 0.7, TINT.vermilion, true);
      add(0.9, 0.5, 0.9, 1.5, 1.15, TINT.qinglu);
      add(0.55, 0.5, 4, 1, 1.65, TINT.vermilion);
    });
  }

  /** The four corner sets; the south-east one is the one that comes apart in chapter 3. */
  private buildCorners() {
    const { halfX, halfZ } = HALL.columns;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const apart = sx === 1 && sz === 1;
        CORNER.forEach((cornerPiece, index) => {
          const role: Role = { kind: 'corner', order: 0.7, index, dir: [sx * cornerPiece.dir[0], cornerPiece.dir[1], sz * cornerPiece.dir[2]], apart };
          const at: [number, number, number] = [sx * halfX + sx * cornerPiece.at[0], HALL.ring.from + cornerPiece.at[1], sz * halfZ + sz * cornerPiece.at[2]];
          this.piece(this.boxPieces, 'dougong', role, cornerPiece.tint, at, cornerPiece.size, cornerPiece.diagonal ? Math.atan2(sx, sz) : 0);
        });
      }
    }
  }

  /** The immortal on the phoenix and the ten beasts, on the hip ridge of the south-east corner of the upper roof, from the eave up. */
  private buildFigures() {
    const { from, to } = HALL.hip;
    const run = [to[0] - from[0], to[1] - from[1], to[2] - from[2]];
    const horizontal = Math.hypot(run[0], run[2]);
    const dir = [run[0] / horizontal, run[2] / horizontal];
    const turn = Math.atan2(dir[0], dir[1]);
    for (let index = 0; index < FIGURES; index++) {
      const t = 0.05 + (0.9 * index) / (FIGURES - 1);
      const at = (along = 0, lift = 0): [number, number, number] => [from[0] + run[0] * t + dir[0] * along, from[1] + run[1] * t + lift, from[2] + run[2] * t + dir[1] * along];
      const role: Role = { kind: 'figure', index };
      if (index === 0) {
        // The immortal stands on a phoenix: a tall thin body over a long low one.
        this.piece(this.boxPieces, 'beasts', role, TINT.tile, at(0, 0.1), [0.7, 0.55, 1.4], turn);
        this.piece(this.boxPieces, 'beasts', role, TINT.tile, at(0, 0.6), [0.45, 1.4, 0.45], turn);
      } else {
        // A beast: a body along the ridge and a head forward (toward the corner).
        this.piece(this.boxPieces, 'beasts', role, TINT.tile, at(0, 0.1), [0.7, 0.8, 1], turn);
        this.piece(this.boxPieces, 'beasts', role, TINT.tile, at(-0.55, 0.65), [0.45, 0.5, 0.45], turn);
      }
    }
  }

  /**
   * A building of the complex in the manner of the palace: stone platform, brick plinth under red walls, a band of shadow under the eaves,
   * and a wide hip roof with a ridge cap. Heights in meters; `order` follows the distance to the axis. The ridge runs along the longer side.
   * A building that already stands on a base of its own (`base` > 0: the gate and the halls of the axis) skips the platform.
   */
  private building(x: number, z: number, width: number, depth: number, wall: number, roofHeight: number, base = 0) {
    const order = clamp01((Math.abs(x) / 330) * 0.75 + (Math.abs(z) / 400) * 0.25);
    const role: Role = { kind: 'context', order };
    const platform = base === 0 ? PLATFORM : 0;
    if (platform) this.piece(this.wallPieces, 'terrace', role, TINT.base, [x, 0, z], [width + 4, platform, depth + 4]);
    const floor = base + platform;
    const plinth = wall * 0.34;
    this.piece(this.wallPieces, 'terrace', role, TINT.brick, [x, floor, z], [width, plinth, depth]);
    this.piece(this.wallPieces, 'terrace', role, TINT.wall, [x, floor + plinth, z], [width, wall - plinth, depth]);
    this.piece(this.wallPieces, 'terrace', role, TINT.shade, [x, floor + wall - 0.9, z], [width + 0.2, 0.9, depth + 0.2]);
    const along = depth > width;
    const turn = along ? Math.PI / 2 : 0;
    const [long, short] = along ? [depth, width] : [width, depth];
    const top = floor + wall;
    this.piece(this.roofPieces, 'roof', role, TINT.roof, [x, top, z], [long + 2 * EAVE, roofHeight, short + 2 * EAVE], turn);
    this.piece(this.wallPieces, 'terrace', role, TINT.ridgeCap, [x, top + roofHeight, z], [(long + 2 * EAVE) * 0.5, 0.8, 1.4], turn);
  }

  /** A courtyard wall with its tile cap: long, thin and red. `along` is the axis it runs on. */
  private courtyardWall(x: number, z: number, length: number, along: 'x' | 'z', order: number) {
    const role: Role = { kind: 'context', order };
    const size = (height: number, thick: number): [number, number, number] => (along === 'x' ? [length, height, thick] : [thick, height, length]);
    this.piece(this.wallPieces, 'terrace', role, TINT.wall, [x, 0, z], size(WALL_HEIGHT, 1.2));
    this.piece(this.wallPieces, 'terrace', role, TINT.roof, [x, WALL_HEIGHT, z], size(0.9, 2));
  }

  /**
   * The rest of the palace, in strict north-south order and symmetric about the axis: a gate and long galleries around the first courtyard,
   * the two halls behind the hall, and courtyards (siheyuan) of three fixed sizes (hall, pavilion, gallery) walled in red, with streets
   * between them. Chance only skips some far houses.
   */
  private buildContext() {
    // The Gate of Supreme Harmony, at the south end of the courtyard, and the galleries along its east and west sides.
    this.piece(this.wallPieces, 'terrace', { kind: 'context', order: 0.05 }, TINT.base, [0, 0, 150], [66, 3.5, 36]);
    this.building(0, 150, 56, 22, 10, 8, 3.5);
    for (const sx of [-1, 1]) {
      for (let z = -10; z <= 130; z += 30) this.building(sx * 92, z + 12, ...SIZES.gallery);
    }
    // The central hall and the preserving hall behind the Hall of Supreme Harmony, each on its own base.
    this.piece(this.wallPieces, 'terrace', { kind: 'context', order: 0.05 }, TINT.base, [0, 0, -78], [46, 3, 46]);
    this.building(0, -78, 28, 28, 12, 8, 3);
    this.piece(this.wallPieces, 'terrace', { kind: 'context', order: 0.08 }, TINT.base, [0, 0, -135], [66, 3, 34]);
    this.building(0, -135, 50, 22, 10, 7, 3);
    // Courtyards east and west: each one a hall at the north, closed by red walls on the other three sides.
    for (const sx of [-1, 1]) {
      for (let column = 0; column < 4; column++) {
        const x = sx * (150 + column * COURT);
        for (let z = -280; z <= 200; z += COURT) {
          if (column > 1 && this.random() < 0.12) continue;
          const order = clamp01((Math.abs(x) / 330) * 0.75 + (Math.abs(z) / 400) * 0.25);
          this.building(x, z - 8, ...SIZES.hall);
          this.courtyardWall(x, z + 17, COURT - 8, 'x', order);
          this.courtyardWall(x - 17, z, COURT - 8, 'z', order);
          this.courtyardWall(x + 17, z, COURT - 8, 'z', order);
        }
      }
    }
    // Behind the palace: rows of pavilions.
    for (let row = 0; row < 3; row++) {
      for (let x = -108; x <= 108; x += 36) this.building(x, -200 - row * 46, ...SIZES.pavilion);
    }
  }

  private assemble() {
    const box = new BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    const roof = hipRoof();
    this.geometries.push(box, roof);

    const make = (name: string, geometry: BufferGeometry, pieces: Piece[], sphere: Sphere, parent: Group) => {
      const mesh = new InstancedMesh(geometry, this.plaster.material, pieces.length);
      mesh.name = `forbidden-${name}`;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      // Fixed bounds (picking tests the sphere first).
      mesh.boundingSphere = sphere;
      mesh.setColorAt(0, new Color(1, 1, 1));
      const batch = { mesh, pieces };
      this.batches.push(batch);
      parent.add(mesh);
      return batch;
    };
    // The instances of the hall live in the rocking group, whose origin is the top of the plinth: the mesh goes back down by that.
    this.boxes = make('dougong', box, this.boxPieces, new Sphere(new Vector3(0, 20, 0), 60), this.hall);
    this.boxes.mesh.position.y = -HALL.floor;
    make('walls', box, this.wallPieces, new Sphere(new Vector3(0, 10, 0), 700), this.root);
    make('roofs', roof, this.roofPieces, new Sphere(new Vector3(0, 10, 0), 700), this.root);
    this.setState(REST);
  }

  // ---------- State ----------

  /** How much of the hall is left in the fire (1 whole, 0 gone). */
  private whole(state: ForbiddenState) {
    return 1 - smooth(state.burn / 0.4);
  }

  /** Sets the pose in the shared scratch objects for an instanced piece. Every scale is uniform except the rise of a building, which grows in height. */
  private place(piece: Piece, state: ForbiddenState) {
    position.copy(piece.position);
    scale.copy(piece.size);
    if (piece.turn === 0) rotation.identity();
    else rotation.setFromAxisAngle(UP, piece.turn);
    const { role } = piece;
    switch (role.kind) {
      case 'ring':
      case 'corner': {
        const e = arrive(role.order, state.build);
        scale.multiplyScalar(smooth(e / 0.5) * this.whole(state));
        position.y += (1 - e) * FALL;
        if (role.kind === 'corner' && role.apart) {
          // Each piece starts a little after the one before and ends together with the last.
          const share = smooth(state.explode * (1 + STAGGER) - (role.index / (CORNER.length - 1)) * STAGGER);
          position.x += role.dir[0] * HALL.spread * share;
          position.y += role.dir[1] * HALL.spread * share;
          position.z += role.dir[2] * HALL.spread * share;
        }
        return;
      }
      case 'figure': {
        const s = clamp01(state.beasts - role.index);
        scale.multiplyScalar(smooth(s) * this.whole(state));
        position.y += (1 - s) * 2 + state.lift * HALL.lift;
        return;
      }
      case 'context': {
        const e = smooth(arrive(role.order, state.context));
        position.y *= e;
        scale.y *= e;
        if (e < 0.002) scale.setScalar(0);
        return;
      }
    }
  }

  /** How much of the accent a piece wears. */
  private glow(piece: Piece, state: ForbiddenState) {
    const { role } = piece;
    switch (role.kind) {
      case 'corner': {
        const e = arrive(role.order, state.build);
        const arriving = (1 - smooth((e - 0.3) / 0.7)) * smooth(e / 0.1) * state.focus;
        return role.apart ? Math.max(arriving, smooth(state.explode / 0.15)) : arriving;
      }
      case 'ring': {
        const e = arrive(role.order, state.build);
        return (1 - smooth((e - 0.3) / 0.7)) * smooth(e / 0.1) * state.focus;
      }
      case 'figure':
        return state.mark;
      default:
        return 0;
    }
  }

  /** Poses a mesh of the hall for a state: it arrives in its order (falling or rising), the roofs lift, the fire takes it. */
  private placeHall({ group, mesh, anchor }: HallMesh, state: ForbiddenState) {
    const e = arrive(group.order, state.build);
    const size = smooth(e / 0.5) * (group.hall ? this.whole(state) : 1);
    let y = anchor.y + (group.rise ? -(1 - e) * RISE : (1 - e) * FALL);
    if (group.roof) y += state.lift * HALL.lift;
    if (group.hall) y -= HALL.floor;
    mesh.position.set(anchor.x, y, anchor.z);
    mesh.scale.setScalar(size);
    mesh.visible = size > MIN_SCALE;
  }

  /** How much of the accent a mesh of the hall wears: the part that arrives, and a flash while it burns. */
  private glowHall(group: HallGroup, state: ForbiddenState) {
    const e = arrive(group.order, state.build);
    const arriving = (1 - smooth((e - 0.3) / 0.7)) * smooth(e / 0.1) * state.focus;
    return group.hall ? Math.max(arriving, 0.8 * Math.sin(Math.PI * clamp01(state.burn))) : arriving;
  }

  /** Paints a piece for a state: its tint, the accent where it marks something, and the rest sinking toward the ground meanwhile. */
  private paint(tint: number, glow: number, chosen: boolean, state: ForbiddenState) {
    color.setHex(tint);
    if (glow > 0) color.lerp(accent, 0.85 * glow);
    const dim = DIM * state.focus * (1 - glow);
    if (dim > 0) color.lerp(ground, dim);
    // In Explore the chosen part goes to the accent and the rest sinks toward the ground.
    if (this.highlight) applyExploreFocus(color, chosen, accent, ground);
    return color;
  }

  /** Places and paints every piece for a story state. Call it on the frames where the state moves. */
  setState(state: ForbiddenState) {
    // `focus` and `mark` only change colors.
    const shapeMoved = !this.matricesPlaced || (Object.keys(state) as (keyof ForbiddenState)[]).some((key) => key !== 'focus' && key !== 'mark' && state[key] !== this.state[key]);
    this.matricesPlaced = true;
    Object.assign(this.state, state);

    for (const { mesh, pieces } of this.batches) {
      pieces.forEach((piece, index) => {
        if (shapeMoved) {
          this.place(piece, state);
          if (Math.min(scale.x / piece.size.x, scale.y / piece.size.y, scale.z / piece.size.z) < MIN_SCALE && piece.role.kind !== 'context') scale.setScalar(0);
          matrix.compose(position, rotation, scale);
          mesh.setMatrixAt(index, matrix);
        }
        mesh.setColorAt(index, this.paint(piece.tint, this.glow(piece, state), piece.part === this.highlight, state));
      });
      if (shapeMoved) mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }

    for (const each of this.meshes) {
      if (shapeMoved) this.placeHall(each, state);
      const { group, mesh } = each;
      this.paint(group.tint, this.glowHall(group, state), group.part === this.highlight, state);
      mesh.material.color.copy(plasterColor).multiply(color);
    }

    // The line of the axis, drawn from the south to the north (into the fog, toward the Pole Star).
    this.axisLine.visible = state.axis > 0.002;
    this.axisLine.scale.set(AXIS.width, 0.25, AXIS.length * state.axis);
    this.axisLine.position.set(0, 0.13, AXIS.start - (AXIS.length * state.axis) / 2);

    // The ghost of the burnt hall.
    this.ghost.visible = state.burn > 0.01;
    this.ghost.material.opacity = 0.9 * smooth(state.burn / 0.3);

    // false = only colors changed (the story skips the shadow refresh).
    return shapeMoved;
  }

  /** The earthquake rocks the hall while `sway` is above 0 and the stars turn about the Pole Star; both on the clock, not on the scroll. */
  update(deltaSeconds: number) {
    if (prefersReducedMotion()) return false;
    this.skyAngle += SKY.speed * deltaSeconds;
    this.stars.quaternion.setFromAxisAngle(this.poleAxis, this.skyAngle);
    const strength = this.state.sway;
    if (strength > 0.001) {
      this.swayTime += deltaSeconds;
      const wave = Math.sin(this.swayTime * SWAY.speed);
      this.hall.rotation.z = strength * SWAY.roll * wave;
      this.hall.rotation.x = strength * SWAY.pitch * Math.sin(this.swayTime * SWAY.speed * 0.8 + 1);
      this.hall.position.x = strength * SWAY.shift * Math.sin(this.swayTime * SWAY.speed + 0.5);
      this.swaying = true;
      return true;
    }
    if (!this.swaying) return false;
    // Back to still, with one more frame to draw it.
    this.hall.rotation.set(0, 0, 0);
    this.hall.position.x = 0;
    this.swaying = false;
    return true;
  }

  setHighlight(part: string | null) {
    this.highlight = part as ForbiddenPart | null;
  }

  /** The part under the ray. */
  pick(raycaster: Raycaster): string | null {
    const hits = raycaster.intersectObjects([this.boxes.mesh, ...this.meshes.filter((each) => each.mesh.visible).map((each) => each.mesh)], false);
    for (const hit of hits) {
      if (hit.object === this.boxes.mesh) {
        if (hit.instanceId !== undefined) return this.boxes.pieces[hit.instanceId].part;
        continue;
      }
      const found = this.meshes.find((each) => each.mesh === hit.object);
      if (found) return this.partAt(found.group, hit.point);
    }
    return null;
  }

  /** The part of a mesh at a world point: on the first level, the middle of the front stair is the imperial ramp. */
  private partAt(group: HallGroup, point: Vector3): ForbiddenPart {
    if (group.node !== 'terrace1') return group.part;
    const x = (point.x - this.root.position.x) / SCALE;
    const z = (point.z - this.root.position.z) / SCALE;
    return Math.abs(x) < 7 && z > 27 ? 'ramp' : 'terrace';
  }

  get current(): ForbiddenState {
    return this.state;
  }

  dispose() {
    this.batches.forEach(({ mesh }) => mesh.dispose());
    this.meshes.forEach(({ mesh }) => {
      mesh.geometry.dispose();
      mesh.material.dispose();
    });
    this.geometries.forEach((geometry) => geometry.dispose());
    this.plaster.dispose();
    for (const mesh of [this.axisLine]) {
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
    for (const lines of [this.ghost]) {
      lines.geometry.dispose();
      lines.material.dispose();
    }
    for (const points of [this.stars, this.poleStar]) {
      points.geometry.dispose();
      points.material.dispose();
    }
    this.root.removeFromParent();
  }
}
