// Writes the house of the home page as a PongoCAD drawing, for the picture of the program window.
// Usage: node scripts/write-house.mjs <en|pl> <file.pongo>
import { writeFileSync } from 'node:fs';
import { around, lists, plan } from '../src/drawings/house.ts';

const [lang = 'en', file = 'House.pongo'] = process.argv.slice(2);
const rgb = (hex) => ({ r: parseInt(hex.slice(1, 3), 16), g: parseInt(hex.slice(3, 5), 16), b: parseInt(hex.slice(5, 7), 16) });
const layerNames = lang === 'pl'
  ? { floor: 'Podłogi', insulation: 'Izolacja', poche: 'Kreskowanie ścian', partitions: 'Ściany działowe', furniture: 'Wyposażenie', openings: 'Okna i drzwi', walls: 'Ściany', axes: 'Osie', dimensions: 'Wymiary', text: 'Opisy', marks: 'Oznaczenia' }
  : { floor: 'Floors', insulation: 'Insulation', poche: 'Wall hatch', partitions: 'Partitions', furniture: 'Furniture', openings: 'Windows and doors', walls: 'Walls', axes: 'Axes', dimensions: 'Dimensions', text: 'Text', marks: 'Marks' };
const looks = {
  floor: ['#303339', 5], insulation: ['#6b5320', 5], poche: ['#8b919d', 9], partitions: ['#6d727d', 9], furniture: ['#9aa1af', 13], openings: ['#5b9df5', 18],
  walls: ['#f2f4f8', 35], axes: ['#d0565c', 9, 'CENTER'], dimensions: ['#6bc98a', 13], text: ['#f3c04f', 13], marks: ['#f58a52', 18],
};
const order = Object.keys(looks);
const layers = order.map((name, i) => {
  const [color, lineweight, linetype] = looks[name];
  return { id: i + 1, name: layerNames[name], color: rgb(color), visible: true, frozen: false, locked: false, lineweight, ...(linetype && { linetype }) };
});

const radians = (degrees) => (degrees * Math.PI) / 180;
const vertices = (points, width) => points.map((position) => ({ position, bulge: 0, ...(width && { widths: [width, width] }) }));
const made = {
  path: (s) => (s.points.length === 2 && !s.width
    ? { type: 'line', start: s.points[0], end: s.points[1] }
    : { type: 'polyline', closed: !!s.closed, vertices: vertices(s.points, s.width) }),
  circle: (s) => ({ type: 'circle', center: s.center, radius: s.radius }),
  arc: (s) => ({ type: 'arc', center: s.center, radius: s.radius, start_angle_rad: radians(s.from), end_angle_rad: radians(s.to) }),
  ellipse: (s) => {
    const turn = radians(s.turn + 90); // the longer half goes along y before turning
    return { type: 'ellipse', center: s.center, major_axis: [s.ry * Math.cos(turn), s.ry * Math.sin(turn)], ratio: s.rx / s.ry, start_param_rad: 0, end_param_rad: 2 * Math.PI };
  },
  hatch: (s) => ({
    type: 'hatch', loops: [{ closed: true, vertices: vertices(s.points) }], pattern: s.lines ? 'LINES' : 'SOLID',
    pattern_lines: (s.lines ?? []).map((l) => ({ angle_rad: radians(l.angle), base: [0, 0], offset: [0, l.gap], dashes: [] })), scale: 1, rotation_rad: 0, origin: [0, 0],
  }),
  text: (s) => ({ type: 'text', position: s.at, height: s.height, rotation_rad: radians(s.turn ?? 0), content: s.text, align_h: s.align ?? 'center', align_v: 'middle', style: 'Standard' }),
  dimension: (s) => ({ type: 'dimension', kind: 'linear', first: s.from, second: s.to, line_point: s.line, rotation_rad: s.upright ? Math.PI / 2 : 0, style: 'House' }),
  table: (s) => ({
    type: 'table', position: s.at, rotation_rad: 0, columns: s.columns, rows: [s.row * 1.3, ...s.cells.map(() => s.row)],
    cells: [s.title, ...s.columns.slice(1).map(() => ''), ...s.cells.flat()], title: true, header: true, merged: [], scale: 1, style: 'House',
  }),
};
const shapes = [...plan(lang), ...around(), ...lists(lang)].sort((a, b) => order.indexOf(a.layer) - order.indexOf(b.layer));
const separator = lang === 'pl' ? ',' : '.';
const drawing = {
  format: 'pongocad-drawing', schema_version: 50, name: '', active_layer: order.indexOf('walls') + 1, active: { color: 'bylayer' }, linetype_scale: 25,
  linetypes: [{ name: 'CENTER', description: 'Center', pattern: [31.75, -6.35, 6.35, -6.35] }],
  text_styles: [{ name: 'Standard', font: 'Arial', fixed_height: 0, width_factor: 1, oblique_rad: 0 }], active_text_style: 'Standard',
  dimension_styles: [{ name: 'House', text_height: 190, arrow_size: 110, extension_offset: 60, extension_beyond: 90, text_gap: 60, baseline_spacing: 500, scale: 1, length_factor: 1, decimals: 0, angle_decimals: 0, decimal_separator: separator, trim_zeros: true, arrow: 'oblique', text_style: 'Standard' }],
  active_dimension_style: 'House',
  table_styles: [{ name: 'House', text_style: 'Standard', title_height: 290, header_height: 200, data_height: 200, margin: 100, align_h: 'left', borders: 'all', decimals: 1, decimal_separator: separator }],
  active_table_style: 'House', layers, blocks: [], layouts: [],
  entities: shapes.map((s, i) => ({ ...made[s.kind](s), id: i + 1, layer: order.indexOf(s.layer) + 1, color: 'bylayer', ...(s.kind === 'circle' && { linetype: 'Continuous' }) })),
};
writeFileSync(file, JSON.stringify(drawing));
console.log(`${file}: ${drawing.entities.length} objects`);
