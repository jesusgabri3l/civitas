// Loads public/models/forbidden.glb the way the page does (GLTFLoader + meshopt + node scale baked + creased normals) to catch load errors without a browser.
// Run: node scripts/check-forbidden-glb.mjs
import { readFileSync } from 'node:fs';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Float32BufferAttribute } from 'three';

const NODES = ['terrace1', 'terrace2', 'terrace3', 'plinth', 'columns', 'walls', 'doors', 'brackets', 'frieze', 'roofLower', 'roofUpper', 'ridge', 'plaque'];
const file = readFileSync(new URL('../public/models/forbidden.glb', import.meta.url));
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
  const source = node.geometry.getAttribute('position');
  const flat = new Float32Array(source.count * 3);
  for (let index = 0; index < source.count; index++) {
    flat[index * 3] = source.getX(index) * node.scale.x;
    flat[index * 3 + 1] = source.getY(index) * node.scale.y;
    flat[index * 3 + 2] = source.getZ(index) * node.scale.z;
  }
  node.geometry.setAttribute('position', new Float32BufferAttribute(flat, 3));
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
