// A family house: the drawing shown on the home page, also written as a .pongo file by scripts/write-house.mjs.
import { box, circle, corners, label, path, place, soft, type P, type Shape } from './shapes.ts';

type Lang = 'pl' | 'en';
const W = 12400;
const H = 9200;
const WALL = 380;
const INSULATION = 140;
const THIN = 120;

const words = {
  pl: {
    rooms: ['Salon', 'Kuchnia', 'Hol', 'Korytarz', 'Łazienka', 'Sypialnia', 'Pokój'], floors: ['dąb', 'gres', 'gres', 'dąb', 'gres', 'dąb', 'dąb'],
    list: 'Zestawienie pomieszczeń', head: ['Nr', 'Pomieszczenie', 'Podłoga', 'm²'], total: 'Razem',
    openings: 'Okna i drzwi', openingHead: ['Symbol', 'Wymiar', 'Szt.', 'Opis'], notes: ['taras', 'salon, sypialnia', 'kuchnia, pokój', 'kuchnia', 'łazienka', 'wejście', 'wewnętrzne'],
    title: 'Rzut parteru', project: 'Dom jednorodzinny', scale: 'Skala 1:50', elevation: 'Elewacja południowa', detail: 'Ściana zewnętrzna',
  },
  en: {
    rooms: ['Living room', 'Kitchen', 'Hall', 'Corridor', 'Bathroom', 'Bedroom', 'Room'], floors: ['oak', 'tiles', 'tiles', 'oak', 'tiles', 'oak', 'oak'],
    list: 'Schedule of rooms', head: ['No.', 'Room', 'Floor', 'm²'], total: 'Total',
    openings: 'Windows and doors', openingHead: ['Mark', 'Size', 'Pcs', 'Place'], notes: ['terrace', 'living, bedroom', 'kitchen, room', 'kitchen', 'bathroom', 'entrance', 'inside'],
    title: 'Ground floor plan', project: 'Family house', scale: 'Scale 1:50', elevation: 'South elevation', detail: 'Outer wall',
  },
};
export const names = (lang: Lang) => words[lang];

// ---- openings: x goes along the wall, y from its outer face inwards -------------------------------------------------
type Opening = { at: number; width: number; door?: boolean };
const south: Opening[] = [{ at: 1400, width: 3000 }, { at: 8200, width: 2400 }];
const north: Opening[] = [{ at: 1200, width: 1800 }, { at: 4650, width: 1000, door: true }, { at: 8400, width: 1800 }];
const west: Opening[] = [{ at: 1700, width: 2400 }, { at: 6400, width: 1200 }];
const east: Opening[] = [{ at: 4600, width: 800 }];

function window(width: number): Shape[] {
  const sashes = Math.max(1, Math.round(width / 900));
  const out = [
    box('openings', -40, -60, width + 80, 60), path('openings', [[0, WALL], [width, WALL]]),
    box('openings', 0, INSULATION, width, 90),
  ];
  for (let i = 0; i < sashes; i++) {
    const each = width / sashes;
    out.push(box('openings', i * each + 45, INSULATION + 25, each - 90, 40));
    if (i) out.push(path('openings', [[i * each, INSULATION], [i * each, INSULATION + 90]]));
  }
  return out;
}
/** Opens inwards, to the side of growing y. */
function door(width: number, wall: number): Shape[] {
  return [
    box('openings', 0, 0, 50, wall), box('openings', width - 50, 0, 50, wall),
    box('openings', 50, wall, 40, width - 100),
    { kind: 'arc', layer: 'openings', center: [50, wall], radius: width - 100, from: 0, to: 90 },
  ];
}

/** An outer wall of a given length: its layers, outlines and what is in the openings. */
function outerWall(length: number, openings: Opening[], isLong: boolean): Shape[] {
  const out: Shape[] = [];
  const hatch = (a: number, b: number, from: number, to: number, start: number) => {
    const s = Math.max(a, start);
    const e = Math.min(b, length - start);
    return corners(s, from, e - s, to - from);
  };
  let from = 0;
  for (const next of [...openings, { at: length, width: 0 }]) {
    const to = next.at;
    out.push({ kind: 'hatch', layer: 'insulation', points: hatch(from, to, 0, INSULATION, isLong ? 0 : INSULATION) });
    out.push({ kind: 'hatch', layer: 'poche', points: hatch(from, to, INSULATION, WALL, isLong ? INSULATION : WALL), lines: [{ angle: 45, gap: 75 }] });
    for (const depth of [0, INSULATION, WALL]) {
      out.push(path('walls', [[Math.max(from, depth), depth], [Math.min(to, length - depth), depth]]));
    }
    if (next.width) {
      out.push(path('walls', [[to, 0], [to, WALL]]), path('walls', [[to + next.width, 0], [to + next.width, WALL]]));
      if (!('door' in next && next.door)) out.push(...place(window(next.width), to, 0));
    }
    from = to + next.width;
  }
  return out;
}

/** Inner walls, as rectangles between the doors. */
const inner: [x: number, y: number, w: number, h: number][] = [
  [380, 5380, 620, THIN], [3400, 5380, 1000, THIN], [5900, 5380, 480, THIN], // above the living room
  [3780, 5500, THIN, 3320], // kitchen and hall
  [6380, 380, THIN, 3870], [6380, 5150, THIN, 3670], // the long one
  [6500, 3780, 300, THIN], [7700, 3780, 4320, THIN], // bedroom
  [6500, 6000, 700, THIN], [8100, 6000, 3920, THIN], // room
  [8600, 3900, THIN, 300], [8600, 5100, THIN, 900], // bathroom
];

// ---- furniture: stands with its back at y = 0 and faces up ----------------------------------------------------------
const f = 'furniture';
const chair = (): Shape[] => [soft(f, -220, 0, 440, 430, 60), soft(f, -220, -50, 440, 70, 30)];
const plant = (r: number): Shape[] => [
  circle(f, 0, 0, r), circle(f, 0, 0, r * 0.3),
  ...[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
    const [c, s] = [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)];
    return path(f, [[c * r * 0.3, s * r * 0.3], [c * r * 0.62 - s * r * 0.16, s * r * 0.62 + c * r * 0.16], [c * r * 0.95, s * r * 0.95], [c * r * 0.62 + s * r * 0.16, s * r * 0.62 - c * r * 0.16]], true);
  }),
];
function sofa(width: number, seats: number): Shape[] {
  const each = (width - 360) / seats;
  return [
    soft(f, 0, 0, width, 920, 90), path(f, [[180, 920], [180, 220], [width - 180, 220], [width - 180, 920]]),
    ...Array.from({ length: seats }, (_, i) => soft(f, 180 + i * each + 15, 235, each - 30, 670, 60)),
  ];
}
function bed(width: number, pillows: number): Shape[] {
  const each = width / pillows;
  return [
    soft(f, 0, 0, width, 2060, 40), path(f, [[0, 60], [width, 60]]),
    ...Array.from({ length: pillows }, (_, i) => soft(f, i * each + 70, 110, each - 140, 420, 90)),
    path(f, [[0, 720], [width, 720]]), path(f, [[0, 900], [width * 0.45, 720]]),
  ];
}
const night = (): Shape[] => [box(f, 0, 0, 450, 400), circle(f, 225, 200, 110), path(f, [[225, 60], [225, 340]]), path(f, [[85, 200], [365, 200]])];
function wardrobe(width: number): Shape[] {
  const out = [box(f, 0, 0, width, 600), path(f, [[40, 300], [width - 40, 300]]), path(f, [[0, 560], [width, 560]])];
  for (let x = 130; x < width - 60; x += 170) out.push(path(f, [[x - 25, 90], [x + 25, 510]]));
  return out;
}
const toilet = (): Shape[] => [soft(f, -190, 0, 380, 170, 30), { kind: 'ellipse', layer: f, center: [0, 400], rx: 185, ry: 245, turn: 0 }, { kind: 'ellipse', layer: f, center: [0, 410], rx: 125, ry: 175, turn: 0 }];
const basin = (): Shape[] => [box(f, 0, 0, 1200, 500), soft(f, 90, 100, 440, 320, 90), soft(f, 670, 100, 440, 320, 90), circle(f, 310, 250, 25), circle(f, 890, 250, 25), path(f, [[310, 40], [310, 170]]), path(f, [[890, 40], [890, 170]])];
const tub = (): Shape[] => [box(f, 0, 0, 1700, 750), soft(f, 70, 70, 1560, 610, 240), circle(f, 330, 375, 35)];
const shower = (): Shape[] => [box(f, 0, 0, 900, 900), box(f, 35, 35, 830, 830), path(f, [[35, 35], [865, 865]]), path(f, [[35, 865], [865, 35]]), circle(f, 450, 450, 50)];
const washer = (): Shape[] => [box(f, 0, 0, 600, 600), circle(f, 300, 330, 210), circle(f, 300, 330, 150), path(f, [[0, 80], [600, 80]])];
const hob = (): Shape[] => [soft(f, 0, 0, 580, 500, 20), ...[[150, 140, 85], [430, 140, 65], [150, 360, 65], [430, 360, 100]].flatMap(([x, y, r]) => [circle(f, x!, y!, r!), circle(f, x!, y!, r! * 0.55)])];
const sink = (): Shape[] => [soft(f, 0, 0, 1000, 480, 30), soft(f, 40, 70, 420, 370, 60), circle(f, 250, 250, 35), ...[0, 1, 2, 3, 4].map((i) => path(f, [[540 + i * 95, 90], [540 + i * 95, 420]])), path(f, [[250, 20], [250, 160]])];
const desk = (): Shape[] => [box(f, 0, 0, 1400, 600), box(f, 420, 90, 560, 60), soft(f, 470, 260, 460, 170, 20), ...place(chair(), 700, 1150, 180)];

function furniture(): Shape[] {
  const table: Shape[] = [
    soft(f, 0, 0, 1800, 900, 40),
    ...[300, 900, 1500].flatMap((x) => [...place(chair(), x, -330), ...place(chair(), x, 1230, 180)]),
  ];
  return [
    // living room: a corner sofa, a rug, a table and the television
    ...place(sofa(2600, 3), 560, 4000, -90), ...place(table, 3500, 3750),
    soft(f, 1750, 1550, 1500, 2300, 30), soft(f, 1800, 1600, 1400, 2200, 20), soft(f, 2150, 2150, 700, 1200, 40), soft(f, 2190, 2190, 620, 1120, 30),
    box(f, 5900, 1250, 420, 2100), box(f, 5990, 1500, 60, 1600), ...place(plant(300), 780, 780), ...place(plant(260), 5950, 780),
    // kitchen
    path(f, [[3780, 8220], [980, 8220], [980, 5560], [380, 5560]]), box(f, 3180, 8220, 600, 600), path(f, [[3180, 8220], [3780, 8820]]),
    ...place(sink(), 2600, 8760, 180), ...place(hob(), 430, 7250, -90), box(f, 440, 5620, 480, 560), path(f, [[440, 5900], [920, 5900]]),
    soft(f, 1750, 6000, 1300, 800, 40), ...place(chair(), 2080, 5680), ...place(chair(), 2720, 5680), ...place(chair(), 2080, 7120, 180), ...place(chair(), 2720, 7120, 180),
    // hall
    ...place(wardrobe(2300), 6380, 6300, 90), soft(f, 3960, 6100, 380, 1100, 40), soft(f, 3990, 6130, 320, 1040, 30),
    // bathroom
    ...place(tub(), 10320, 3900),
    ...place(basin(), 11300, 6000, 180), ...place(toilet(), 11680, 6000, 180), ...place(shower(), 8720, 5100), ...place(washer(), 8800, 3900),
    // bedroom
    ...place(bed(1800, 2), 12020, 1080, 90), ...place(night(), 12020, 580, 90), ...place(night(), 12020, 2930, 90), ...place(wardrobe(2300), 6500, 2800, -90),
    soft(f, 9500, 780, 1300, 2400, 30),
    // room
    ...place(bed(1000, 1), 12020, 6350, 90), ...place(desk(), 10250, 8820, 180), ...place(wardrobe(1600), 6500, 8720, -90), ...place(plant(230), 11650, 8450),
  ];
}

// ---- the plan -------------------------------------------------------------------------------------------------------
const roomSizes: { x: number; y: number; w: number; h: number; tag: P; beside?: boolean }[] = [
  { x: 380, y: 380, w: 6000, h: 5000, tag: [4550, 2350] }, { x: 380, y: 5500, w: 3400, h: 3320, tag: [2400, 7680] },
  { x: 3900, y: 5500, w: 2480, h: 3320, tag: [4980, 6950] }, { x: 6500, y: 3900, w: 2100, h: 2100, tag: [7950, 4750] },
  { x: 8720, y: 3900, w: 3300, h: 2100, tag: [11000, 5170], beside: true }, { x: 6500, y: 380, w: 5520, h: 3400, tag: [8450, 2250] },
  { x: 6500, y: 6120, w: 5520, h: 2700, tag: [8700, 7650] },
];
const oak = [{ angle: 0, gap: 190 }];
const tiles = [{ angle: 0, gap: 450 }, { angle: 90, gap: 450 }];
const area = (r: { w: number; h: number }) => (r.w * r.h) / 1e6;
export const number = (value: number, lang: Lang, digits = 1) => value.toFixed(digits).replace('.', lang === 'pl' ? ',' : '.');

export function plan(lang: Lang): Shape[] {
  const t = words[lang];
  const out: Shape[] = [];
  roomSizes.forEach((r, i) => out.push({ kind: 'hatch', layer: 'floor', points: corners(r.x, r.y, r.w, r.h), lines: [0, 3, 5, 6].includes(i) ? oak : tiles }));
  out.push(
    ...outerWall(W, south, true), ...place(outerWall(W, north.map((o) => ({ ...o, at: W - o.at - o.width })).reverse(), true), W, H, 180),
    ...place(outerWall(H, west.map((o) => ({ ...o, at: H - o.at - o.width })).reverse(), false), 0, H, -90), ...place(outerWall(H, east, false), W, 0, 90),
  );
  for (const [x, y, w, h] of inner) out.push({ kind: 'hatch', layer: 'partitions', points: corners(x, y, w, h) }, box('walls', x, y, w, h));
  out.push(
    ...place(door(1000, WALL), 5650, H, 180), // entrance
    ...place(door(900, THIN), 6380, 5150, -90), // living room - corridor
    ...place(door(900, THIN), 7700, 3900, 180), ...place(door(900, THIN), 7200, 6000), ...place(door(900, THIN), 8600, 5100, -90),
    box('openings', 4400, 5380, 50, THIN), box('openings', 5850, 5380, 50, THIN), box('openings', 1000, 5380, 50, THIN), box('openings', 3350, 5380, 50, THIN),
    // steps in front of the entrance
    box('walls', 4350, H + 60, 1600, 1100), box('walls', 4350, H + 60, 1600, 800), path('walls', [[4350, H + 1500], [5950, H + 1500], [5950, H + 1160], [4350, H + 1160]], true),
    ...furniture(),
  );
  roomSizes.forEach((r, i) => {
    const [x, y] = r.tag;
    const [cx, cy] = r.beside ? [x - 960, y] : [x, y + 330];
    out.push(circle('text', cx, cy, 150), label(`${i + 1}`, cx, cy, 170), label(t.rooms[i]!, x, y, 230), label(`${number(area(r), lang)} m²`, x, y - 290, 180));
  });
  return out;
}

/** Axes, dimensions and marks around the plan. */
export function around(): Shape[] {
  const out: Shape[] = [];
  const far = -2150;
  [260, 6440, 12140].forEach((x, i) => out.push(path('axes', [[x, far], [x, H + 700]]), circle('axes', x, far - 300, 300), label(`${i + 1}`, x, far - 300, 300, { layer: 'axes' })));
  [260, 5440, 8940].forEach((y, i) => out.push(path('axes', [[far, y], [W + 700, y]]), circle('axes', far - 300, y, 300), label('ABC'[i]!, far - 300, y, 300, { layer: 'axes' })));
  const chain = (stops: number[], line: number, upright: boolean) => {
    for (let i = 1; i < stops.length; i++) {
      const [a, b] = [stops[i - 1]!, stops[i]!];
      out.push(upright
        ? { kind: 'dimension', layer: 'dimensions', from: [-100, a], to: [-100, b], line: [line, a], upright }
        : { kind: 'dimension', layer: 'dimensions', from: [a, -100], to: [b, -100], line: [a, line] });
    }
  };
  const stops = (openings: Opening[], length: number) => [0, ...openings.flatMap((o) => [o.at, o.at + o.width]), length];
  chain(stops(south, W), -700, false); chain([0, 6440, W], -1200, false); chain([0, W], -1700, false);
  chain(stops(west, H), -700, true); chain([0, 5440, H], -1200, true); chain([0, H], -1700, true);
  // the place of the section
  for (const [x, dir] of [[-250, 1], [W + 250, 1]] as const) {
    out.push(path('marks', [[x - 220, 3150], [x + 220, 3150]], false, 45), path('marks', [[x, 3150], [x, 3150 + dir * 480]]),
      { kind: 'hatch', layer: 'marks', points: [[x - 90, 3480], [x + 90, 3480], [x, 3700]] }, label('A', x, 2900, 260, { layer: 'marks' }));
  }
  return out;
}

/** Windows, then doors, in the order of the notes. */
const sizes = [['3000 × 2300', '1'], ['2400 × 1500', '2'], ['1800 × 1200', '2'], ['1200 × 1200', '1'], ['800 × 800', '1'], ['1000 × 2100', '1'], ['900 × 2050', '4']] as const;

/** Schedules, the title and the north arrow, to the right of the plan. */
export function lists(lang: Lang): Shape[] {
  const t = words[lang];
  const x = 14300;
  const total = roomSizes.reduce((sum, r) => sum + area(r), 0);
  const north: P = [20750, -1230];
  return [
    { kind: 'table', layer: 'text', at: [x, 9200], columns: [800, 3000, 1800, 1400], row: 460, title: t.list,
      cells: [t.head, ...roomSizes.map((r, i) => [`${i + 1}`, t.rooms[i]!, t.floors[i]!, number(area(r), lang)]), ['', t.total, '', number(total, lang)]] },
    { kind: 'table', layer: 'text', at: [x, 4050], columns: [1300, 2000, 900, 2800], row: 460, title: t.openings,
      cells: [t.openingHead, ...sizes.map(([size, count], i) => [i < 5 ? `${lang === 'pl' ? 'O' : 'W'}${i + 1}` : `D${i - 4}`, size, count, t.notes[i]!])] },
    label(t.title, x, -900, 520, { align: 'left' }), path('text', [[x, -1300], [x + 5400, -1300]], false, 40),
    label(`${t.project}   ·   ${t.scale}`, x, -1650, 240, { align: 'left' }),
    circle('marks', north[0], north[1], 520), path('marks', [[north[0], north[1] + 520], [north[0] - 280, north[1] - 430], [north[0], north[1] - 210], [north[0] + 280, north[1] - 430]], true),
    { kind: 'hatch', layer: 'marks', points: [[north[0], north[1] + 520], [north[0], north[1] - 210], [north[0] + 280, north[1] - 430]] }, label('N', north[0], north[1] + 740, 320, { layer: 'marks' }),
  ];
}

/** The house seen from the south; the ground is at 0. */
export function elevation(): Shape[] {
  const eaves = 2950;
  const ridge = 7050;
  const slope = (ridge - eaves) / (W / 2);
  const glass = (x: number, y: number, w: number, h: number, sashes: number): Shape[] => [
    box('openings', x, y, w, h),
    ...Array.from({ length: sashes }, (_, i) => box('openings', x + (i * w) / sashes + 70, y + 70, w / sashes - 140, h - 140)),
    ...Array.from({ length: sashes }, (_, i) => path('furniture', [[x + (i * w) / sashes + w / sashes * 0.3, y + h * 0.35], [x + (i * w) / sashes + w / sashes * 0.6, y + h * 0.75]])),
  ];
  return [
    path('walls', [[-2200, 0], [W + 2200, 0]], false, 50),
    { kind: 'hatch', layer: 'floor', points: [[0, 0], [W, 0], [W, eaves], [W / 2, ridge - 150], [0, eaves]], lines: [{ angle: 90, gap: 260 }] },
    path('walls', [[0, 0], [0, eaves - 60]]), path('walls', [[W, 0], [W, eaves - 60]]), box('walls', 0, 0, W, 300),
    path('walls', [[-700, eaves - 700 * slope], [W / 2, ridge], [W + 700, eaves - 700 * slope], [W + 700, eaves - 700 * slope + 260], [W / 2, ridge + 300], [-700, eaves - 700 * slope + 260]], true),
    path('walls', [[8900, 5900], [8900, 7500], [9600, 7500], [9600, 5450]]), box('walls', 8820, 7500, 860, 120),
    ...glass(1400, 300, 3000, 2300, 3), ...glass(8200, 1100, 2400, 1500, 3), ...glass(5200, 3700, 2000, 1500, 2),
    box('walls', 8120, 1030, 2560, 70), box('walls', 5120, 3630, 2160, 70),
  ];
}
