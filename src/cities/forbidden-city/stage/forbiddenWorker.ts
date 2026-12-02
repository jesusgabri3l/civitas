// Reads the hall off the main thread (meshopt decode and creased normals are one long task on a phone): the GLB url in, the parts out.
import { readHall } from './forbiddenFile';

self.onmessage = async ({ data }: MessageEvent<{ url: string; nodes: string[] }>) => {
  try {
    const response = await fetch(data.url);
    if (!response.ok) throw new Error(`${data.url}: ${response.status}`);
    const parts = await readHall(await response.arrayBuffer(), data.nodes);
    self.postMessage({ parts }, { transfer: parts.flatMap((part) => [part.position.buffer, part.normal.buffer]) as ArrayBuffer[] });
  } catch (error) {
    self.postMessage({ error: String(error) });
  }
};
