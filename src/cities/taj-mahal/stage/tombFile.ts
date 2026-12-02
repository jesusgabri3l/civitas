import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Mesh } from 'three';

/** Edges sharper than this stay sharp (the normals are made on load; the file only has positions). */
const CREASE = (40 * Math.PI) / 180;

/** One group of the tomb as plain arrays (they cross a worker without copying). */
export interface TombPart {
  node: string;
  position: Float32Array;
  normal: Float32Array;
  /** Origin of the node in the model. */
  origin: [number, number, number];
}

/** Reads the GLB (meshopt, positions only) and makes the creased normals of each named node (~0.1 s on a desktop). */
export async function readTomb(file: ArrayBuffer, nodes: readonly string[]): Promise<TombPart[]> {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.parseAsync(file, '');
  return nodes.map((name) => {
    const node = gltf.scene.getObjectByName(name) as Mesh | undefined;
    if (!node) throw new Error(`taj.glb has no ${name}`);
    const geometry = toCreasedNormals(node.geometry, CREASE);
    const part: TombPart = {
      node: name,
      position: geometry.getAttribute('position').array as Float32Array,
      normal: geometry.getAttribute('normal').array as Float32Array,
      origin: [node.position.x, node.position.y, node.position.z],
    };
    node.geometry.dispose();
    return part;
  });
}
