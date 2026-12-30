// What drawings are made of. Lengths are in millimetres and Y goes up, as in PongoCAD.
export type P = readonly [number, number];
export type LayerName =
  | 'walls' | 'poche' | 'insulation' | 'partitions' | 'openings' | 'furniture' | 'floor' | 'axes' | 'dimensions' | 'text' | 'marks';

export type Shape =
  | { kind: 'path'; points: P[]; closed?: boolean; width?: number; layer: LayerName }
  | { kind: 'arc'; center: P; radius: number; from: number; to: number; layer: LayerName }
  | { kind: 'circle'; center: P; radius: number; layer: LayerName }
  | { kind: 'ellipse'; center: P; rx: number; ry: number; turn: number; layer: LayerName }
  /** Lines at these angles, `gap` apart; without lines the area is filled. */
  | { kind: 'hatch'; points: P[]; lines?: { angle: number; gap: number }[]; layer: LayerName }
  | { kind: 'text'; at: P; height: number; text: string; turn?: number; align?: 'left' | 'center'; layer: LayerName }
  /** `line` is where the line of the dimension runs. */
  | { kind: 'dimension'; from: P; to: P; line: P; upright?: boolean; layer: 'dimensions' }
  | { kind: 'table'; at: P; columns: number[]; row: number; title: string; cells: string[][]; layer: 'text' };

export const path = (layer: LayerName, points: P[], closed = false, width?: number): Shape => ({ kind: 'path', layer, points, closed, width });
export const corners = (x: number, y: number, w: number, h: number): P[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export const box = (layer: LayerName, x: number, y: number, w: number, h: number): Shape => path(layer, corners(x, y, w, h), true);
export const circle = (layer: LayerName, x: number, y: number, radius: number): Shape => ({ kind: 'circle', layer, center: [x, y], radius });
export const label = (text: string, x: number, y: number, height: number, more: { turn?: number; align?: 'left' | 'center'; layer?: LayerName } = {}): Shape =>
  ({ kind: 'text', layer: 'text', at: [x, y], height, text, ...more });

/** A rectangle with round corners, drawn with short segments. */
export function soft(layer: LayerName, x: number, y: number, w: number, h: number, r: number): Shape {
  const points: P[] = [];
  for (const [cx, cy, start] of [[x + w - r, y + r, -90], [x + w - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]] as const) {
    for (let a = 0; a <= 90; a += 15) {
      const angle = ((start + a) * Math.PI) / 180;
      points.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
    }
  }
  return path(layer, points, true);
}

/** Puts shapes drawn around 0,0 in a place: mirrored first, then turned by a multiple of 90 degrees. */
export function place(shapes: Shape[], x: number, y: number, turn = 0, mirrored = false): Shape[] {
  const cos = Math.round(Math.cos((turn * Math.PI) / 180));
  const sin = Math.round(Math.sin((turn * Math.PI) / 180));
  const move = ([px, py]: P): P => {
    const qx = mirrored ? -px : px;
    return [x + qx * cos - py * sin, y + qx * sin + py * cos];
  };
  return shapes.map((s): Shape => {
    switch (s.kind) {
      case 'path': case 'hatch': return { ...s, points: s.points.map(move) };
      case 'circle': return { ...s, center: move(s.center) };
      case 'ellipse': return { ...s, center: move(s.center), turn: (mirrored ? -s.turn : s.turn) + turn };
      case 'arc': return { ...s, center: move(s.center), from: (mirrored ? 180 - s.to : s.from) + turn, to: (mirrored ? 180 - s.from : s.to) + turn };
      case 'text': return { ...s, at: move(s.at) };
      case 'dimension': return { ...s, from: move(s.from), to: move(s.to), line: move(s.line) };
      case 'table': return { ...s, at: move(s.at) };
    }
  });
}
