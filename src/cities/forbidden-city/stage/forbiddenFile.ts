import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Float32BufferAttribute, type Mesh } from 'three';

/** Edges sharper than this stay sharp (the normals are made on load; the file only has positions). */
const CREASE = (40 * Math.PI) / 180;

/** One mesh of the hall as plain arrays (they cross a worker without copying). Positions are in meters around the origin of the node. */
export interface HallPart {
  node: string;
  position: Float32Array;
  normal: Float32Array;
  /** Origin of the node in the model. */
  origin: [number, number, number];
}

/**
 * Reads the GLB (meshopt, quantized positions) and makes the creased normals of each named node. The file stores each node as
 * normalized integers with the size in the node scale, so the scale is baked into the positions here (~0.3 s on a desktop).
 */
export async function readHall(file: ArrayBuffer, nodes: readonly string[]): Promise<HallPart[]> {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.parseAsync(file, '');
  return nodes.map((name) => {
    const node = gltf.scene.getObjectByName(name) as Mesh | undefined;
    if (!node) throw new Error(`forbidden.glb has no ${name}`);
    const source = node.geometry.getAttribute('position');
    // Real floats first: the quantized attribute would read back as raw integers through `.array`.
    const flat = new Float32Array(source.count * 3);
    for (let index = 0; index < source.count; index++) {
      flat[index * 3] = source.getX(index) * node.scale.x;
      flat[index * 3 + 1] = source.getY(index) * node.scale.y;
      flat[index * 3 + 2] = source.getZ(index) * node.scale.z;
    }
    node.geometry.setAttribute('position', new Float32BufferAttribute(flat, 3));
    const geometry = toCreasedNormals(node.geometry, CREASE);
    const part: HallPart = {
      node: name,
      position: geometry.getAttribute('position').array as Float32Array,
      normal: geometry.getAttribute('normal').array as Float32Array,
      origin: [node.position.x, node.position.y, node.position.z],
    };
    node.geometry.dispose();
    return part;
  });
}
