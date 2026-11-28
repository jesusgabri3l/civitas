import { BufferGeometry, Color, Float32BufferAttribute, Group, LineBasicMaterial, LineSegments } from 'three';
import { SKY_LAYER } from '../../../engine/render/LookPipeline';
import { ACCENT } from './rioConfig';
import { FIGURE_1923, OSWALD, PLINTH_1923, PROPS_1923 } from './sketchData';

/** The drawing lies in a plane this far in front of the figure (the statue reaches 2.4 m forward), so the 1923 view shows both silhouettes. */
const PLANE_Z = 3.2;
/** Props (globe and cross) are erased over this share of `sketch`; the plinth fades over this one. */
const PROPS_END = 0.4;
const PLINTH_END = 0.3;

function lineSet(points: Float32Array) {
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(points, 3));
  const lines = new LineSegments(geometry, new LineBasicMaterial({ color: ACCENT, transparent: true, toneMapped: false, fog: false }));
  lines.layers.set(SKY_LAYER);
  lines.frustumCulled = false;
  return lines;
}

/** Segments (x0, y0, x1, y1) flattened into the plane of the drawing as (x, y, z) pairs. */
function segmentPoints(segments: readonly number[]) {
  const out = new Float32Array((segments.length / 4) * 6);
  for (let at = 0, to = 0; at < segments.length; at += 4, to += 6) {
    out.set([segments[at], segments[at + 1], PLANE_Z, segments[at + 2], segments[at + 3], PLANE_Z], to);
  }
  return out;
}

/**
 * The drawing of 1923 and of Oswald (docs/briefs/christ-the-redeemer.md §4), in lines of the accent on the sky layer (as the sketch of
 * Paris): the closed outline of the first design becomes, point by point, the open-armed outline of the statue; the globe and the cross are
 * erased stroke by stroke and the octagonal plinth fades. In meters of the figure (the sole at y = 0): the parent puts it over the pedestal.
 */
export class ChristSketch {
  readonly root = new Group();
  private readonly outline: LineSegments<BufferGeometry, LineBasicMaterial>;
  private readonly props: LineSegments<BufferGeometry, LineBasicMaterial>;
  private readonly plinth: LineSegments<BufferGeometry, LineBasicMaterial>;
  private readonly propsSegments: number;
  private sketch = Number.NaN;

  constructor() {
    this.root.name = 'christ-sketch';
    const points = FIGURE_1923.length / 2;
    this.outline = lineSet(new Float32Array(points * 2 * 3));
    this.props = lineSet(segmentPoints(PROPS_1923));
    this.plinth = lineSet(segmentPoints(PLINTH_1923));
    this.propsSegments = PROPS_1923.length / 4;
    this.root.add(this.outline, this.props, this.plinth);
  }

  /** Interpolates every point of the outline between the two loops (`sketch` 0 = 1923, 1 = Oswald) and draws it as closed segments. */
  private morph(sketch: number) {
    const out = this.outline.geometry.getAttribute('position') as Float32BufferAttribute;
    const points = FIGURE_1923.length / 2;
    const array = out.array as Float32Array;
    const at = (index: number) => {
      const i = ((index % points) + points) % points;
      return [FIGURE_1923[i * 2] + (OSWALD[i * 2] - FIGURE_1923[i * 2]) * sketch, FIGURE_1923[i * 2 + 1] + (OSWALD[i * 2 + 1] - FIGURE_1923[i * 2 + 1]) * sketch];
    };
    for (let index = 0; index < points; index++) {
      const [x0, y0] = at(index);
      const [x1, y1] = at(index + 1);
      array.set([x0, y0, PLANE_Z, x1, y1, PLANE_Z], index * 6);
    }
    out.needsUpdate = true;
  }

  /** `sketch` 0..1 and `fade` (opacity of the whole drawing); `color` lets Explore tint it. */
  setState(sketch: number, fadeShare: number, color: Color) {
    let fade = fadeShare;
    // Squared opacity: when the drawing leaves (scrolling back to the prologue) it is gone in a fraction of a second, not a slow fade.
    const visible = fade > 0.03;
    fade *= fade;
    this.root.visible = visible;
    if (!visible) return;
    if (sketch !== this.sketch) {
      this.sketch = sketch;
      this.morph(sketch);
      this.props.geometry.setDrawRange(0, Math.ceil(this.propsSegments * (1 - Math.min(1, sketch / PROPS_END))) * 2);
      this.props.visible = sketch < PROPS_END;
      this.plinth.visible = sketch < PLINTH_END;
    }
    this.outline.material.opacity = fade;
    this.props.material.opacity = fade;
    this.plinth.material.opacity = fade * (1 - Math.min(1, sketch / PLINTH_END));
    for (const lines of [this.outline, this.props, this.plinth]) lines.material.color.copy(color);
  }

  dispose() {
    for (const lines of [this.outline, this.props, this.plinth]) {
      lines.geometry.dispose();
      lines.material.dispose();
    }
    this.root.removeFromParent();
  }
}
