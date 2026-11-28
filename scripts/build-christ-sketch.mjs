// Builds src/cities/rio-de-janeiro/stage/sketchData.ts: the drawing of 1923 and the front outline of the statue (docs/briefs/christ-the-redeemer.md §4).
// `oswald` is the silhouette of public/models/christ.glb seen from the front (traced from a raster of its triangles); `figure1923` is the
// closed outline of the first design, traced over the Revista da Semana page of 1923 on the same landmarks (crown, hands, hem) so the two loops morph point to point.
// Run: node scripts/build-christ-sketch.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

const PER_SIDE = 80; // 5 sides -> 400 points
const CELL = 0.05; // meters per pixel of the raster
const HEIGHT = 30;

const file = readFileSync(new URL('../public/models/christ.glb', import.meta.url));
const loader = new GLTFLoader();
loader.setMeshoptDecoder(MeshoptDecoder);
const gltf = await loader.parseAsync(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength), '');
let geometry;
gltf.scene.traverse((object) => (geometry ??= object.isMesh ? object.geometry : undefined));
const position = geometry.getAttribute('position');
const index = geometry.index;

// ---- Raster of the front projection (x, y) ----
const X0 = -16;
const width = Math.ceil(32 / CELL);
const height = Math.ceil((HEIGHT + 1) / CELL);
const mask = new Uint8Array(width * height);
const cellX = (x) => (x - X0) / CELL;
const cellY = (y) => y / CELL;
for (let at = 0; at < index.count; at += 3) {
  const p = [0, 1, 2].map((k) => [cellX(position.getX(index.getX(at + k))), cellY(position.getY(index.getX(at + k)))]);
  const minX = Math.floor(Math.min(p[0][0], p[1][0], p[2][0]));
  const maxX = Math.ceil(Math.max(p[0][0], p[1][0], p[2][0]));
  const minY = Math.floor(Math.min(p[0][1], p[1][1], p[2][1]));
  const maxY = Math.ceil(Math.max(p[0][1], p[1][1], p[2][1]));
  const area = (p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) - (p[2][0] - p[0][0]) * (p[1][1] - p[0][1]);
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      if (Math.abs(area) < 1e-9) {
        mask[y * width + x] = 1; // sliver: keep its pixels
        continue;
      }
      const a = ((p[1][0] - x) * (p[2][1] - y) - (p[2][0] - x) * (p[1][1] - y)) / area;
      const b = ((p[2][0] - x) * (p[0][1] - y) - (p[0][0] - x) * (p[2][1] - y)) / area;
      const c = 1 - a - b;
      const e = 0.5; // half a pixel of slack so edges overlap and leave no cracks
      const slack = e / Math.sqrt(Math.abs(area) + 1);
      if (a >= -slack && b >= -slack && c >= -slack) mask[y * width + x] = 1;
    }
  }
}
// Close pinholes: fill every pixel that cannot reach the border.
const outside = new Uint8Array(width * height);
const queue = [0];
outside[0] = 1;
while (queue.length) {
  const at = queue.pop();
  const x = at % width;
  const y = (at / width) | 0;
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const nx = x + dx;
    const ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
    const next = ny * width + nx;
    if (outside[next] || mask[next]) continue;
    outside[next] = 1;
    queue.push(next);
  }
}
for (let at = 0; at < mask.length; at++) if (!outside[at]) mask[at] = 1;

// ---- Moore tracing of the outline, clockwise as seen from the front (x right, y up) ----
const solid = (x, y) => x >= 0 && y >= 0 && x < width && y < height && mask[y * width + x] === 1;
let startY = height - 1;
while (!mask.slice(startY * width, (startY + 1) * width).some(Boolean)) startY--;
let startX = 0;
while (!solid(startX, startY)) startX++;
// Neighbours in clockwise order on screen with y up: from west, north-west, north, ... (y up = +y here).
const ring = [[-1, 0], [-1, 1], [0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1]];
const trace = [];
let cx = startX;
let cy = startY;
let from = 0; // we came from the west (empty)
const limit = width * height;
for (let step = 0; step < limit; step++) {
  trace.push([cx, cy]);
  let found = false;
  for (let k = 1; k <= 8; k++) {
    const dir = (from + k) % 8;
    const nx = cx + ring[dir][0];
    const ny = cy + ring[dir][1];
    if (!solid(nx, ny)) continue;
    from = (dir + 4 + 1) % 8; // look again from the neighbour after the one we came from
    cx = nx;
    cy = ny;
    found = true;
    break;
  }
  if (!found || (cx === startX && cy === startY && trace.length > 8)) break;
}
let points = trace.map(([x, y]) => [X0 + (x + 0.5) * CELL, (y + 0.5) * CELL]);
const signedArea = points.reduce((sum, [x, y], i) => {
  const [nx, ny] = points[(i + 1) % points.length];
  return sum + (x * ny - nx * y);
}, 0);
if (signedArea > 0) points.reverse(); // positive = counter-clockwise with y up
// Start at the highest point.
const top = points.reduce((best, p, i) => (p[1] > points[best][1] || (p[1] === points[best][1] && Math.abs(p[0]) < Math.abs(points[best][0])) ? i : best), 0);
points = [...points.slice(top), ...points.slice(0, top)];

// Smooth the stair steps of the raster (moving average over 0.35 m) and drop to the landmarks.
const smooth = (loop, radius) =>
  loop.map((_, i) => {
    let sx = 0;
    let sy = 0;
    for (let k = -radius; k <= radius; k++) {
      const [x, y] = loop[(i + k + loop.length) % loop.length];
      sx += x;
      sy += y;
    }
    return [sx / (2 * radius + 1), sy / (2 * radius + 1)];
  });
const dense = smooth(points, 4);

const landmark = (test) => dense.reduce((best, p, i) => (test(p, dense[best]) ? i : best), 0);
const rightTip = landmark((p, best) => p[0] > best[0]);
const leftTip = landmark((p, best) => p[0] < best[0]);
const feet = dense.map((p, i) => [p, i]).filter(([p]) => p[1] < 0.4);
const baseRight = feet.reduce((best, [p, i]) => (p[0] > dense[best][0] ? i : best), feet[0][1]);
const baseLeft = feet.reduce((best, [p, i]) => (p[0] < dense[best][0] ? i : best), feet[0][1]);
const order = [0, rightTip, baseRight, baseLeft, leftTip];
if (!order.every((value, i) => i === 0 || value > order[i - 1])) throw new Error(`landmarks out of order: ${order.join(', ')}`);

/** `count` points along the polyline of `loop` from index `a` to `b` (inclusive of `a`, exclusive of `b`), evenly by length. */
function resample(path, count) {
  const lengths = [0];
  for (let i = 1; i < path.length; i++) lengths.push(lengths[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]));
  const total = lengths[lengths.length - 1];
  const out = [];
  let at = 0;
  for (let k = 0; k < count; k++) {
    const target = (k / count) * total;
    while (at < path.length - 2 && lengths[at + 1] < target) at++;
    const span = lengths[at + 1] - lengths[at] || 1;
    const t = (target - lengths[at]) / span;
    out.push([path[at][0] + (path[at + 1][0] - path[at][0]) * t, path[at][1] + (path[at + 1][1] - path[at][1]) * t]);
  }
  return out;
}
const bySides = (loop, marks) => marks.flatMap((mark, i) => {
  const end = i + 1 < marks.length ? marks[i + 1] : loop.length;
  const path = loop.slice(mark, end + 1);
  if (end === loop.length) path.push(loop[0]);
  return resample(path, PER_SIDE);
});
const oswald = bySides(dense, order);

// ---- The first design: traced over the page of the Revista da Semana (1 Sep 1923) that the Santuario reproduces ----
// Source: https://www.santuariocristoredentor.com.br/assets/img/paginas/img-paginas_20261029_212727_3aeeadaa.jpg (541 x 769 px, page of
// the Santuario's archive). Coordinates below are pixels of that image; crown at y = 27 and hem at y = 497 become 30 m and 0 (the proportions
// of 1923 are other than the statue's, that is part of what changes), the axis is x = 285.
const K = 30 / (497 - 27);
const P = ([x, y]) => [(x - 285) * K, (497 - y) * K];
const chaikin = (path, rounds) => {
  let current = path;
  for (let r = 0; r < rounds; r++) {
    const next = [current[0]];
    for (let i = 0; i < current.length - 1; i++) {
      const [ax, ay] = current[i];
      const [bx, by] = current[i + 1];
      next.push([ax * 0.75 + bx * 0.25, ay * 0.75 + by * 0.25], [ax * 0.25 + bx * 0.75, ay * 0.25 + by * 0.75]);
    }
    next.push(current[current.length - 1]);
    current = next;
  }
  return current;
};
// Closed outline of the figure with its mantle (no globe, no cross), from the crown, clockwise, over the same five landmarks as the statue.
const sides1923 = [
  // crown -> hand on the cross (the statue's left arm)
  [[277, 27], [292, 29], [305, 38], [312, 55], [314, 75], [318, 92], [332, 106], [344, 128], [352, 152], [364, 178], [380, 200], [398, 213], [414, 232], [421, 255], [422, 262]],
  // hand -> hem corner on the cross side
  [[422, 262], [415, 285], [396, 298], [378, 306], [367, 330], [363, 370], [364, 410], [370, 445], [388, 470], [412, 488], [426, 497]],
  // across the hem
  [[426, 497], [380, 497], [330, 497], [283, 497], [235, 497]],
  // hem -> sleeve that holds the globe
  [[235, 497], [239, 470], [236, 440], [229, 405], [224, 370], [222, 335], [215, 305], [203, 285], [192, 262]],
  // sleeve -> crown
  [[192, 262], [196, 240], [204, 222], [207, 195], [212, 165], [222, 138], [232, 116], [240, 98], [247, 78], [250, 58], [258, 40], [268, 30], [277, 27]],
].map((side) => side.map(P));
const figure1923 = sides1923.flatMap((side, i) => resample(i === 2 ? side : chaikin(side, 2), PER_SIDE));

// ---- Props of 1923: the globe (in the statue's right hand), the tall cross (behind her left arm) and the stepped octagonal plinth ----
const segmentsOf = (loop, closed = true) => loop.flatMap((p, i) => (i + 1 < loop.length || closed ? [[p, loop[(i + 1) % loop.length]]] : []));
const circle = (cx, cy, rx, ry, n = 48) => Array.from({ length: n }, (_, i) => [cx + rx * Math.cos((i / n) * Math.PI * 2), cy + ry * Math.sin((i / n) * Math.PI * 2)]);
const [globeCx, globeCy] = P([242, 186]);
const globeR = 40 * K;
const cross = [[358, 3], [390, 3], [390, 56], [442, 56], [442, 88], [390, 88], [390, 497], [358, 497], [358, 88], [322, 88], [322, 56], [358, 56]].map(P);
const props = [
  ...segmentsOf(circle(globeCx, globeCy, globeR, globeR)),
  ...segmentsOf(circle(globeCx, globeCy, globeR * 0.5, globeR)),
  ...segmentsOf(circle(globeCx, globeCy, globeR, globeR * 0.28)),
  ...segmentsOf(cross),
];
// The octagonal plinth of the page: three stepped tiers (their widths as drawn), squeezed to the 8 m of the real pedestal under the sole.
const tiers = [[4.9, -2.4, 0], [6, -5, -2.4], [8.8, -8, -5]];
const plinth = tiers.flatMap(([half, y0, y1]) => [
  ...segmentsOf([[-half, y0], [half, y0], [half, y1], [-half, y1]]),
  [[-half / 3, y0], [-half / 3, y1]],
  [[half / 3, y0], [half / 3, y1]],
]);

const flat = (list) => list.flatMap(([x, y]) => [+x.toFixed(3), +y.toFixed(3)]);
const flatSegments = (list) => list.flatMap(([a, b]) => [+a[0].toFixed(3), +a[1].toFixed(3), +b[0].toFixed(3), +b[1].toFixed(3)]);
if (oswald.length !== figure1923.length) throw new Error('the two outlines must have the same number of points');
const source = `// GENERATED by scripts/build-christ-sketch.mjs (do not edit by hand). Meters in the front plane of the statue: x across, y up from the sole.
// \`oswald\` and \`figure1923\` are closed loops of the same ${oswald.length} points (x, y pairs), from the crown, clockwise, with the same five landmarks.
export const OSWALD: readonly number[] = ${JSON.stringify(flat(oswald))};
export const FIGURE_1923: readonly number[] = ${JSON.stringify(flat(figure1923))};
/** Globe and cross of 1923, as segments (x0, y0, x1, y1). */
export const PROPS_1923: readonly number[] = ${JSON.stringify(flatSegments(props))};
/** The stepped plinth of 1923 (y < 0, under the sole), as segments. */
export const PLINTH_1923: readonly number[] = ${JSON.stringify(flatSegments(plinth))};
`;
writeFileSync(new URL('../src/cities/rio-de-janeiro/stage/sketchData.ts', import.meta.url), source);
console.log({ traced: trace.length, order, outline: oswald.length, bytes: source.length });
