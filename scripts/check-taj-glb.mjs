// Loads public/models/taj.glb the way the page does (GLTFLoader + meshopt + creased normals) to catch load errors without a browser.
// Run: node scripts/check-taj-glb.mjs
import { readFileSync } from 'node:fs';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const NODES = ['plinth', 'body_C', 'body_W', 'body_E', 'crown', 'chhatri_W', 'chhatri_E', 'minaret_WS', 'minaret_EN', 'minaret_ES', 'minaret_WN'].map((name) => `TAJ_${name}`);
const file = readFileSync(new URL('../public/models/taj.glb', import.meta.url));
const loader = new GLTFLoader();
loader.setMeshoptDecoder(MeshoptDecoder);
const gltf = await loader.parseAsync(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength), '');
const bad = [];
let triangles = 0;
for (const name of NODES) {
  const node = gltf.scene.getObjectByName(name);
  if (!node?.geometry) {
    bad.push(`missing ${name}`);
    continue;
  }
  const geometry = toCreasedNormals(node.geometry, (40 * Math.PI) / 180);
  const count = geometry.getAttribute('position').count / 3;
  triangles += count;
  if (geometry.getAttribute('normal').array.some(Number.isNaN)) bad.push(`${name}: NaN in the normals`);
  geometry.computeBoundingBox();
  const { min, max } = geometry.boundingBox;
  console.log(name, { triangles: count, anchor: node.position.toArray().map((v) => +v.toFixed(2)), min: min.toArray().map((v) => +v.toFixed(1)), max: max.toArray().map((v) => +v.toFixed(1)) });
}
console.log({ triangles, kilobytes: Math.round(file.byteLength / 1024) });
if (bad.length) {
  console.error(bad.join('\n'));
  process.exit(1);
}
