// The sculpted figure of Christ the Redeemer (public/models/christ.glb): giving the Sacred Heart its relief, cutting its triangles straight along
// the boundary of every region and sharing them out into the three meshes of the maquette (body, loose head and hands, fingertips), and
// fitting the plates of the frame under the skin.
// Pure math over arrays and `three` only (no project imports), so a script can run it in Node.
import type { BufferGeometry, Mesh, Object3D } from 'three';

/** Where the cuts are (see `FIGURE` in rioConfig.ts). */
export interface FigureCuts {
  headFrom: number;
  handFrom: number;
  tipFrom: number;
  heart: { center: readonly [number, number, number]; radius: number; relief: number };
}

/** Source of the figure: indexed positions and normals of the mesh of the file, plus the per-vertex weight of the Sacred Heart (1 at its center). */
export interface FigureSource {
  positions: Float32Array;
  normals: Float32Array;
  index: Uint32Array;
  heart: Float32Array;
}

/** Triangles of the body (and the heart), non-indexed and sorted from the sole up: `drawRange` is the concrete filling it. */
export interface BodyPart {
  positions: Float32Array;
  normals: Float32Array;
  heart: Float32Array;
  /** Centroid height of every triangle, ascending. The body is cut in slabs of `FILL_STEP`, so a triangle never crosses a multiple of it. */
  triangleY: Float32Array;
  /** The cap over the top of the fill at every plane (`y = k * FILL_STEP`, k = 1..): triangles `start[k - 1] .. start[k]`, facing up. Without it the cut is a hollow shell. */
  caps: { positions: Float32Array; normals: Float32Array; start: Uint32Array };
}

/** Head and hands as the loose pieces: non-indexed, the fingertip triangles last. Every vertex knows its piece and whether it is a fingertip. */
export interface LoosePart {
  positions: Float32Array;
  normals: Float32Array;
  piece: Uint8Array;
  tip: Uint8Array;
  /** Triangles that are not fingertips (the first ones in the arrays). */
  mainTriangles: number;
  pieceCount: number;
  /** Center of every piece in the place it has on the figure. */
  centers: Float32Array;
  /** Which group (0 head, 1 right hand, 2 left hand) every piece belongs to, and the center of every group. */
  groupOf: Uint8Array;
  groupCenters: Float32Array;
}

/** The triangles the lightning broke: non-indexed, with the centroid and a random seed per vertex (to scatter them). */
export interface TipsPart {
  positions: Float32Array;
  normals: Float32Array;
  centers: Float32Array;
  seeds: Float32Array;
  /** Mean of all the vertices: where the lightning lands. */
  center: [number, number, number];
}

const BODY = 0;
const HEAD = 1;
const HAND_RIGHT = 2;
const HAND_LEFT = 3;
const TIP = 4;

/** Head: 4 chunks (lower/upper, left/right). Each hand: 3 chunks along its length. */
export const PIECE_COUNT = 10;

/** Height of the slabs the body is cut in: the concrete fills it plane by plane, so its top edge is always a clean horizontal line. */
export const FILL_STEP = 0.2;

const smoothstep = (from: number, to: number, value: number) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/** Reads the first mesh under `root` into plain arrays and lifts the Sacred Heart out of the cloth. */
export function readFigure(root: Object3D, cuts: FigureCuts): FigureSource {
  root.updateMatrixWorld(true);
  let mesh: Mesh | undefined;
  root.traverse((object) => {
    if (!mesh && (object as Mesh).isMesh) mesh = object as Mesh;
  });
  if (!mesh) throw new Error('christ.glb: no mesh found');
  const geometry = mesh.geometry as BufferGeometry;
  const position = geometry.getAttribute('position');
  const normal = geometry.getAttribute('normal');
  if (!normal) throw new Error('christ.glb: the mesh has no normals');
  if (!geometry.index) throw new Error('christ.glb: the mesh is not indexed');
  const positions = new Float32Array(position.count * 3);
  const normals = new Float32Array(position.count * 3);
  const heart = new Float32Array(position.count);
  const [hx, hy, hz] = cuts.heart.center;
  for (let vertex = 0; vertex < position.count; vertex++) {
    const x = position.getX(vertex);
    const y = position.getY(vertex);
    const z = position.getZ(vertex);
    const at = vertex * 3;
    positions[at] = x;
    positions[at + 1] = y;
    positions[at + 2] = z;
    normals[at] = normal.getX(vertex);
    normals[at + 1] = normal.getY(vertex);
    normals[at + 2] = normal.getZ(vertex);
    const distance = Math.hypot(x - hx, y - hy, z - hz);
    heart[vertex] = z > hz - 1 ? 1 - smoothstep(cuts.heart.radius * 0.5, cuts.heart.radius, distance) : 0;
  }
  // The relief: the weight pushes the vertex out along its normal (the cloth is smooth, the Sacred Heart is not).
  for (let vertex = 0; vertex < heart.length; vertex++) {
    if (heart[vertex] <= 0) continue;
    const lift = cuts.heart.relief * heart[vertex];
    for (let axis = 0; axis < 3; axis++) positions[vertex * 3 + axis] += normals[vertex * 3 + axis] * lift;
  }
  return { positions, normals, index: Uint32Array.from(geometry.index.array), heart };
}

// ---------- Straight cuts ----------

/** Vertices of the flat (non-indexed) figure: position (3), normal (3) and the weight of the Sacred Heart. */
const STRIDE = 7;
/** Scratch polygons (doubles, so a vertex cut again by the next plane gets the very same numbers as before). A convex polygon cut by parallel planes never passes 8 corners. */
const POLYGON_MAX = 16;
let rest = new Float64Array(POLYGON_MAX * STRIDE);
let below = new Float64Array(POLYGON_MAX * STRIDE);
let above = new Float64Array(POLYGON_MAX * STRIDE);
let belowCount = 0;
let aboveCount = 0;

const copyVertex = (to: Float64Array, toCorner: number, from: Float64Array, fromCorner: number) => {
  for (let k = 0; k < STRIDE; k++) to[toCorner * STRIDE + k] = from[fromCorner * STRIDE + k];
};

/** Cuts the convex polygon `rest` (`count` corners) with the plane `axis = value` into `below` and `above` (new vertices interpolated, normals renormalized). */
function clip(count: number, axis: number, value: number) {
  belowCount = 0;
  aboveCount = 0;
  for (let i = 0; i < count; i++) {
    const current = i * STRIDE;
    const nextCorner = (i + 1) % count;
    const next = nextCorner * STRIDE;
    const d0 = rest[current + axis] - value;
    const d1 = rest[next + axis] - value;
    if (d0 <= 0) copyVertex(below, belowCount++, rest, i);
    if (d0 >= 0) copyVertex(above, aboveCount++, rest, i);
    if (d0 * d1 < 0) {
      // From the vertex under the plane, so both triangles that share the edge get the very same point (no crack).
      const from = d0 < 0 ? current : next;
      const to = d0 < 0 ? next : current;
      const t = (value - rest[from + axis]) / (rest[to + axis] - rest[from + axis]);
      const at = belowCount * STRIDE;
      for (let k = 0; k < STRIDE; k++) below[at + k] = rest[from + k] + t * (rest[to + k] - rest[from + k]);
      below[at + axis] = value;
      const length = Math.hypot(below[at + 3], below[at + 4], below[at + 5]) || 1;
      for (let k = 3; k < 6; k++) below[at + k] /= length;
      belowCount++;
      copyVertex(above, aboveCount++, below, belowCount - 1);
    }
  }
}

/**
 * Cuts every triangle that crosses one of `values` (planes `axis = value`) along it, so each region ends on a straight, clean line and not on
 * the ragged edge of the mesh (the same idea as `sliceStraight` of the Statue of Liberty). `applies` picks the triangles that are cut
 * (by the corners of its bounding box); the rest are copied.
 */
export function sliceFlat(data: Float32Array, axis: number, values: readonly number[], applies?: (low: readonly number[], high: readonly number[]) => boolean): Float32Array {
  let out = new Float32Array(Math.ceil(data.length * 1.25));
  let used = 0;
  const reserve = (extra: number) => {
    if (used + extra <= out.length) return;
    const grown = new Float32Array(Math.max(out.length * 2, used + extra));
    grown.set(out.subarray(0, used));
    out = grown;
  };
  const emit = (polygon: Float64Array, count: number) => {
    reserve((count - 2) * STRIDE * 3);
    for (let k = 1; k + 1 < count; k++) {
      for (let c = 0; c < 3; c++) {
        const corner = c === 0 ? 0 : c === 1 ? k : k + 1;
        for (let j = 0; j < STRIDE; j++) out[used++] = polygon[corner * STRIDE + j];
      }
    }
  };
  const sorted = Float64Array.from(values).sort();
  const low = [0, 0, 0];
  const high = [0, 0, 0];
  for (let at = 0; at < data.length; at += STRIDE * 3) {
    for (let k = 0; k < 3; k++) {
      low[k] = Math.min(data[at + k], data[at + STRIDE + k], data[at + 2 * STRIDE + k]);
      high[k] = Math.max(data[at + k], data[at + STRIDE + k], data[at + 2 * STRIDE + k]);
    }
    // The planes strictly inside the triangle's span along the axis (`sorted`, so they are contiguous).
    let first = 0;
    while (first < sorted.length && !(sorted[first] > low[axis] + 1e-7)) first++;
    let last = first;
    while (last < sorted.length && sorted[last] < high[axis] - 1e-7) last++;
    if (last === first || (applies && !applies(low, high))) {
      reserve(STRIDE * 3);
      for (let k = 0; k < STRIDE * 3; k++) out[used++] = data[at + k];
      continue;
    }
    for (let k = 0; k < STRIDE * 3; k++) rest[k] = data[at + k];
    let count = 3;
    for (let plane = first; plane < last; plane++) {
      clip(count, axis, sorted[plane]);
      if (belowCount >= 3) emit(below, belowCount);
      const swap = rest;
      rest = above;
      above = swap;
      count = aboveCount;
    }
    if (count >= 3) emit(rest, count);
  }
  return out.slice(0, used);
}

/** The indexed source as flat triangles. */
function flatten(source: FigureSource): Float32Array {
  const { positions, normals, index, heart } = source;
  const data = new Float32Array(index.length * STRIDE);
  for (let corner = 0; corner < index.length; corner++) {
    const vertex = index[corner];
    const at = corner * STRIDE;
    data.set(positions.subarray(vertex * 3, vertex * 3 + 3), at);
    data.set(normals.subarray(vertex * 3, vertex * 3 + 3), at + 3);
    data[at + 6] = heart[vertex];
  }
  return data;
}

/**
 * Closes the cut of a set of triangles that end against the plane `axis = value`: the open edges that lie on it are joined into a flat cap (a fan
 * around their center) that faces `facing` (+1 or -1 along the axis). Without it a piece cut out of the figure is a hollow shell.
 */
function capOf(data: Float32Array, triangles: ArrayLike<number>, axis: number, value: number, facing: 1 | -1): Float32Array {
  // Vertices are the same when they agree to 1e-4 on all three axes: (p, q) are the two axes along the plane, `r` the (tiny) offset from it.
  const [axisP, axisQ] = [0, 1, 2].filter((k) => k !== axis);
  const base = Math.round(value * 1e4);
  const ids = new Map<number, number>();
  const idOf = (at: number) => {
    const p = Math.round(data[at + axisP] * 1e4) + 0x100000;
    const q = Math.round(data[at + axisQ] * 1e4) + 0x100000;
    const r = Math.round(data[at + axis] * 1e4) - base + 2;
    const key = (p * 0x200000 + q) * 8 + r;
    let id = ids.get(key);
    if (id === undefined) ids.set(key, (id = ids.size));
    return id;
  };
  // Every edge on the plane by its two vertex ids (order does not matter): where it was first seen (a, b) and how many triangles share it.
  const edgeOf = new Map<number, number>();
  const edgeA: number[] = [];
  const edgeB: number[] = [];
  const edgeCount: number[] = [];
  for (let i = 0; i < triangles.length; i++) {
    const triangle = triangles[i];
    for (let edge = 0; edge < 3; edge++) {
      const a = (triangle * 3 + edge) * STRIDE;
      const b = (triangle * 3 + ((edge + 1) % 3)) * STRIDE;
      if (Math.abs(data[a + axis] - value) > 1e-4 || Math.abs(data[b + axis] - value) > 1e-4) continue;
      const idA = idOf(a);
      const idB = idOf(b);
      const id = idA < idB ? idA * 0x4000000 + idB : idB * 0x4000000 + idA;
      const found = edgeOf.get(id);
      if (found !== undefined) edgeCount[found]++;
      else {
        edgeOf.set(id, edgeA.length);
        edgeA.push(a);
        edgeB.push(b);
        edgeCount.push(1);
      }
    }
  }
  const boundary: number[] = [];
  for (let edge = 0; edge < edgeA.length; edge++) if (edgeCount[edge] === 1) boundary.push(edge);
  if (boundary.length < 3) return new Float32Array(0);
  const center = [0, 0, 0];
  for (const edge of boundary) for (let k = 0; k < 3; k++) center[k] += (data[edgeA[edge] + k] + data[edgeB[edge] + k]) / (boundary.length * 2);
  const normal = [0, 0, 0];
  normal[axis] = facing;
  const out = new Float32Array(boundary.length * STRIDE * 3);
  let used = 0;
  const put = (x: number, y: number, z: number, heart = 0) => {
    out[used++] = x;
    out[used++] = y;
    out[used++] = z;
    out[used++] = normal[0];
    out[used++] = normal[1];
    out[used++] = normal[2];
    out[used++] = heart;
  };
  for (const edge of boundary) {
    let first = edgeA[edge];
    let second = edgeB[edge];
    const ux = data[first] - center[0];
    const uy = data[first + 1] - center[1];
    const uz = data[first + 2] - center[2];
    const vx = data[second] - center[0];
    const vy = data[second + 1] - center[1];
    const vz = data[second + 2] - center[2];
    const cross = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    if (cross[0] * normal[0] + cross[1] * normal[1] + cross[2] * normal[2] < 0) [first, second] = [second, first];
    put(center[0], center[1], center[2]);
    put(data[first], data[first + 1], data[first + 2]);
    put(data[second], data[second + 1], data[second + 2]);
  }
  return out;
}

/** The arrays one after the other in a new one. */
function joinArrays(parts: readonly Float32Array[]): Float32Array {
  const out = new Float32Array(parts.reduce((sum, part) => sum + part.length, 0));
  let at = 0;
  for (const part of parts) {
    out.set(part, at);
    at += part.length;
  }
  return out;
}

/** Side a piece lies on, relative to the plane: its cap faces the other way. */
function sideOf(data: Float32Array, triangles: readonly number[], axis: number, value: number): 1 | -1 {
  let sum = 0;
  for (const triangle of triangles) for (let corner = 0; corner < 3; corner++) sum += data[(triangle * 3 + corner) * STRIDE + axis] - value;
  return sum > 0 ? -1 : 1;
}

/** Share of the triangles of `source` into the three parts, every region cut straight along its boundary and closed with a flat cap. */
export function splitFigure(source: FigureSource, cuts: FigureCuts) {
  const { headFrom, handFrom, tipFrom } = cuts;
  const middle = (handFrom + tipFrom) / 2 + 0.2;
  // Region boundaries and the chunks of the loose pieces: head (4 chunks), each hand (3 chunks, the last one the fingertips).
  let data = flatten(source);
  data = sliceFlat(data, 1, [headFrom, headFrom + 2]);
  data = sliceFlat(data, 0, [0], (low) => low[1] >= headFrom - 1e-4);
  data = sliceFlat(data, 0, [-tipFrom, -middle, -handFrom, handFrom, middle, tipFrom], (_low, high) => high[1] >= 15);

  const triangles = data.length / (STRIDE * 3);
  const regionOfTriangle = new Uint8Array(triangles);
  const centroid = new Float32Array(triangles * 3);
  for (let triangle = 0; triangle < triangles; triangle++) {
    for (let corner = 0; corner < 3; corner++) {
      for (let axis = 0; axis < 3; axis++) centroid[triangle * 3 + axis] += data[(triangle * 3 + corner) * STRIDE + axis] / 3;
    }
    const x = centroid[triangle * 3];
    const y = centroid[triangle * 3 + 1];
    if (Math.abs(x) >= handFrom) regionOfTriangle[triangle] = x > 0 ? HAND_LEFT : x <= -tipFrom ? TIP : HAND_RIGHT;
    else regionOfTriangle[triangle] = y >= headFrom ? HEAD : BODY;
  }
  const take = (test: (region: number) => boolean) => {
    const list: number[] = [];
    for (let triangle = 0; triangle < triangles; triangle++) if (test(regionOfTriangle[triangle])) list.push(triangle);
    return list;
  };
  const gather = (list: readonly number[]) => {
    const out = new Float32Array(list.length * STRIDE * 3);
    const size = STRIDE * 3;
    for (let to = 0; to < list.length; to++) {
      const from = list[to] * size;
      for (let k = 0; k < size; k++) out[to * size + k] = data[from + k];
    }
    return out;
  };

  // Body: cut in slabs of `FILL_STEP`, ordered from the sole up.
  const slabs = Array.from({ length: Math.ceil(35 / FILL_STEP) }, (_, k) => (k + 1) * FILL_STEP);
  let bodyData = sliceFlat(gather(take((region) => region === BODY)), 1, slabs);
  // The cap of the fill at each plane, from the slab just under it (its triangles are the ones with an edge on the plane).
  const capChunks: Float32Array[] = [];
  let capLength = 0;
  const capStart = new Uint32Array(slabs.length + 1);
  {
    const total = bodyData.length / (STRIDE * 3);
    const buckets: number[][] = Array.from({ length: slabs.length + 1 }, () => []);
    for (let triangle = 0; triangle < total; triangle++) {
      const at = triangle * STRIDE * 3;
      const y = (bodyData[at + 1] + bodyData[at + STRIDE + 1] + bodyData[at + 2 * STRIDE + 1]) / 3;
      buckets[Math.min(slabs.length, Math.max(1, Math.ceil(y / FILL_STEP - 1e-6)))].push(triangle);
    }
    for (let plane = 1; plane <= slabs.length; plane++) {
      const cap = capOf(bodyData, buckets[plane], 1, plane * FILL_STEP, 1);
      capChunks.push(cap);
      capLength += cap.length;
      capStart[plane] = capLength / (STRIDE * 3);
    }
  }
  {
    // The ends of the body that the loose pieces leave open: the neck (y = headFrom) and the two arm stumps (x = +-handFrom).
    const all = Uint32Array.from({ length: bodyData.length / (STRIDE * 3) }, (_, k) => k);
    bodyData = joinArrays([bodyData, capOf(bodyData, all, 1, headFrom, 1), capOf(bodyData, all, 0, handFrom, 1), capOf(bodyData, all, 0, -handFrom, -1)]);
  }
  const bodyCount = bodyData.length / (STRIDE * 3);
  const bodyY = new Float32Array(bodyCount);
  for (let triangle = 0; triangle < bodyCount; triangle++) {
    const at = triangle * STRIDE * 3;
    bodyY[triangle] = (bodyData[at + 1] + bodyData[at + STRIDE + 1] + bodyData[at + 2 * STRIDE + 1]) / 3;
  }
  const bodyOrder = Uint32Array.from({ length: bodyCount }, (_, k) => k).sort((a, b) => bodyY[a] - bodyY[b]);
  const body: BodyPart = {
    positions: new Float32Array(bodyCount * 9),
    normals: new Float32Array(bodyCount * 9),
    heart: new Float32Array(bodyCount * 3),
    triangleY: new Float32Array(bodyCount),
    caps: { positions: new Float32Array((capLength / STRIDE) * 3), normals: new Float32Array((capLength / STRIDE) * 3), start: capStart },
  };
  const capData = joinArrays(capChunks);
  for (let vertex = 0; vertex < capLength / STRIDE; vertex++) {
    for (let k = 0; k < 3; k++) {
      body.caps.positions[vertex * 3 + k] = capData[vertex * STRIDE + k];
      body.caps.normals[vertex * 3 + k] = capData[vertex * STRIDE + 3 + k];
    }
  }
  bodyOrder.forEach((from, to) => {
    for (let corner = 0; corner < 3; corner++) {
      const at = (from * 3 + corner) * STRIDE;
      for (let k = 0; k < 3; k++) {
        body.positions[(to * 3 + corner) * 3 + k] = bodyData[at + k];
        body.normals[(to * 3 + corner) * 3 + k] = bodyData[at + 3 + k];
      }
      body.heart[to * 3 + corner] = bodyData[at + 6];
    }
    body.triangleY[to] = bodyY[from];
  });

  // Loose pieces: head and hands (non-tip first, the fingertips last), every piece closed with flat caps over its cuts.
  const pieceOf = (triangle: number) => {
    const x = centroid[triangle * 3];
    const y = centroid[triangle * 3 + 1];
    if (regionOfTriangle[triangle] === HEAD) return (y > headFrom + 2 ? 2 : 0) + (x > 0 ? 1 : 0);
    const along = Math.abs(x) < middle ? 0 : Math.abs(x) < tipFrom ? 1 : 2;
    return (x < 0 ? 4 : 7) + along;
  };
  const planesOf = (piece: number): [number, number][] =>
    piece < 4 ? [[1, headFrom], [1, headFrom + 2], [0, 0]] : piece < 7 ? [[0, -handFrom], [0, -middle], [0, -tipFrom]] : [[0, handFrom], [0, middle], [0, tipFrom]];
  const main = take((region) => region !== BODY && region !== TIP);
  const tipTriangles = take((region) => region === TIP);
  const groupOfPiece = Uint8Array.from([0, 0, 0, 0, 1, 1, 1, 2, 2, 2]);
  const pieceTriangles: number[][] = Array.from({ length: PIECE_COUNT }, () => []);
  for (const triangle of [...main, ...tipTriangles]) pieceTriangles[pieceOf(triangle)].push(triangle);
  // Flat list of the triangles of the loose mesh: [vertex data of 3 corners, piece, tip flag].
  const entries: { data: Float32Array; at: number; piece: number; tip: number }[] = [];
  const addTriangles = (list: readonly number[], tip: number) => {
    for (const triangle of list) entries.push({ data, at: triangle * STRIDE * 3, piece: pieceOf(triangle), tip });
  };
  const addCaps = (tip: number) => {
    for (let piece = 0; piece < PIECE_COUNT; piece++) {
      if ((piece === 6) !== Boolean(tip)) continue;
      for (const [axis, value] of planesOf(piece)) {
        const cap = capOf(data, pieceTriangles[piece], axis, value, sideOf(data, pieceTriangles[piece], axis, value));
        for (let at = 0; at < cap.length; at += STRIDE * 3) entries.push({ data: cap, at, piece, tip });
      }
    }
  };
  addTriangles(main, 0);
  addCaps(0);
  const mainCount = entries.length;
  addTriangles(tipTriangles, 1);
  addCaps(1);
  const loose: LoosePart = {
    positions: new Float32Array(entries.length * 9),
    normals: new Float32Array(entries.length * 9),
    piece: new Uint8Array(entries.length * 3),
    tip: new Uint8Array(entries.length * 3),
    mainTriangles: mainCount,
    pieceCount: PIECE_COUNT,
    centers: new Float32Array(PIECE_COUNT * 3),
    groupOf: groupOfPiece,
    groupCenters: new Float32Array(9),
  };
  entries.forEach(({ data: source, at, piece, tip }, to) => {
    for (let corner = 0; corner < 3; corner++) {
      const from = at + corner * STRIDE;
      for (let k = 0; k < 3; k++) {
        loose.positions[(to * 3 + corner) * 3 + k] = source[from + k];
        loose.normals[(to * 3 + corner) * 3 + k] = source[from + 3 + k];
      }
      loose.piece[to * 3 + corner] = piece;
      loose.tip[to * 3 + corner] = tip;
    }
  });
  // Centers of the pieces and of the groups: from the real triangles only (the caps lie on their cuts and would pull them).
  const pieceWeight = new Float32Array(PIECE_COUNT);
  const groupWeight = new Float32Array(3);
  for (let piece = 0; piece < PIECE_COUNT; piece++) {
    for (const triangle of pieceTriangles[piece]) {
      const group = groupOfPiece[piece];
      pieceWeight[piece]++;
      groupWeight[group]++;
      for (let axis = 0; axis < 3; axis++) {
        loose.centers[piece * 3 + axis] += centroid[triangle * 3 + axis];
        loose.groupCenters[group * 3 + axis] += centroid[triangle * 3 + axis];
      }
    }
  }
  for (let piece = 0; piece < PIECE_COUNT; piece++) for (let axis = 0; axis < 3; axis++) loose.centers[piece * 3 + axis] /= pieceWeight[piece] || 1;
  for (let group = 0; group < 3; group++) for (let axis = 0; axis < 3; axis++) loose.groupCenters[group * 3 + axis] /= groupWeight[group] || 1;

  // Fingertips: they fall as chunks of plaster, not as loose triangles: the triangles of a 0.45 m cell move together about the center of the cell.
  const tips: TipsPart = {
    positions: new Float32Array(tipTriangles.length * 9),
    normals: new Float32Array(tipTriangles.length * 9),
    centers: new Float32Array(tipTriangles.length * 9),
    seeds: new Float32Array(tipTriangles.length * 3),
    center: [0, 0, 0],
  };
  const cell = (triangle: number) => [0, 1, 2].map((axis) => Math.floor(centroid[triangle * 3 + axis] / 0.45));
  const chunks = new Map<string, { sum: number[]; count: number }>();
  for (const triangle of tipTriangles) {
    const id = cell(triangle).join(',');
    const chunk = chunks.get(id) ?? { sum: [0, 0, 0], count: 0 };
    for (let axis = 0; axis < 3; axis++) chunk.sum[axis] += centroid[triangle * 3 + axis];
    chunk.count++;
    chunks.set(id, chunk);
  }
  tipTriangles.forEach((triangle, to) => {
    const id = cell(triangle).join(',');
    const chunk = chunks.get(id)!;
    const seed = cell(triangle).reduce((sum, value, k) => sum + Math.sin(value * 12.9898 + k * 78.233) * 43758.5453, 0);
    const random = ((seed % 1) + 1) % 1;
    for (let corner = 0; corner < 3; corner++) {
      const at = (triangle * 3 + corner) * STRIDE;
      tips.positions.set(data.subarray(at, at + 3), (to * 3 + corner) * 3);
      tips.normals.set(data.subarray(at + 3, at + 6), (to * 3 + corner) * 3);
      tips.seeds[to * 3 + corner] = random;
      for (let axis = 0; axis < 3; axis++) {
        tips.centers[(to * 3 + corner) * 3 + axis] = chunk.sum[axis] / chunk.count;
        tips.center[axis] += tips.positions[(to * 3 + corner) * 3 + axis] / (tipTriangles.length * 3);
      }
    }
  });
  return { body, loose, tips };
}

// ---------- Frame plates ----------

/** One plate of the frame: an octagon (corners cut) centered at `x, z`, with these radii along x and z (the scale of a unit octagon), always under the skin. */
export interface Section {
  x: number;
  z: number;
  radiusX: number;
  radiusZ: number;
}

const OCTAGON_ANGLES = Array.from({ length: 8 }, (_, k) => Math.PI / 8 + (k * Math.PI) / 4);
const APOTHEM = Math.cos(Math.PI / 8);

/**
 * The plate at height `y`: first the bounding rectangle of the vertices within `band` meters (the arms, further than `halfWidth` from the
 * axis, left out), shrunk by `shrink`; then every corner is pulled in until it is under 88 % of the skin in its direction (a low percentile of
 * the vertices seen from the center that way), so no corner sticks out of a rounded fold (the same rule as `insideAt` of the Statue of
 * Liberty). Read once at load, from the source of the file.
 */
export function plateAt(source: FigureSource, y: number, halfWidth: number, shrink: number, band = 0.5): Section {
  const near: number[] = [];
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  const { positions } = source;
  for (let at = 0; at < positions.length; at += 3) {
    if (Math.abs(positions[at + 1] - y) > band || Math.abs(positions[at]) > halfWidth) continue;
    near.push(at);
    minX = Math.min(minX, positions[at]);
    maxX = Math.max(maxX, positions[at]);
    minZ = Math.min(minZ, positions[at + 2]);
    maxZ = Math.max(maxZ, positions[at + 2]);
  }
  if (near.length === 0) return { x: 0, z: 0, radiusX: 1, radiusZ: 1 };
  const x = (minX + maxX) / 2;
  const z = (minZ + maxZ) / 2;
  const radiusX = ((maxX - minX) / 2 / APOTHEM) * shrink;
  const radiusZ = ((maxZ - minZ) / 2 / APOTHEM) * shrink;
  let factor = 1;
  for (const angle of OCTAGON_ANGLES) {
    const radii: number[] = [];
    for (const at of near) {
      const dx = positions[at] - x;
      const dz = positions[at + 2] - z;
      const delta = Math.atan2(dz, dx) - angle;
      if (Math.abs(Math.atan2(Math.sin(delta), Math.cos(delta))) < 0.3) radii.push(Math.hypot(dx, dz));
    }
    if (radii.length === 0) continue;
    radii.sort((p, q) => p - q);
    const skin = radii[Math.floor(radii.length * 0.1)];
    const corner = Math.hypot(radiusX * Math.cos(angle), radiusZ * Math.sin(angle));
    factor = Math.min(factor, (0.88 * skin) / corner);
  }
  return { x, z, radiusX: radiusX * factor, radiusZ: radiusZ * factor };
}

/**
 * Anchors of the lightning rods: fine points on top of the head and along the arms (the highest vertex of the source near each station).
 * Read from the source of the file, so they sit on the figure whatever the loose pieces do.
 */
export function rodAnchors(source: FigureSource, headFrom: number): [number, number, number][] {
  const anchors: [number, number, number][] = [];
  const { positions } = source;
  const topNear = (x: number, radius: number, minY: number): [number, number, number] | null => {
    let best: [number, number, number] | null = null;
    for (let at = 0; at < positions.length; at += 3) {
      if (Math.abs(positions[at] - x) > radius || positions[at + 1] < minY) continue;
      if (!best || positions[at + 1] > best[1]) best = [positions[at], positions[at + 1], positions[at + 2]];
    }
    return best;
  };
  for (const x of [-0.6, 0, 0.6]) {
    const anchor = topNear(x, 0.25, headFrom);
    if (anchor) anchors.push(anchor);
  }
  for (const sign of [-1, 1]) {
    for (const along of [4.8, 6.8, 8.8, 10.8, 12.8, 14.2]) {
      const anchor = topNear(sign * along, 0.3, 17);
      if (anchor) anchors.push(anchor);
    }
  }
  return anchors;
}
