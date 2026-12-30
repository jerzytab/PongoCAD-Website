<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import type { Lang } from '../data/site';

const props = defineProps<{ lang: Lang }>();
const id = 'command-line';

interface Point { x: number; y: number }
type Shape = { kind: 'path'; points: Point[]; closed: boolean } | { kind: 'circle'; center: Point; radius: number };
type Tool = 'PLINE' | 'LINE' | 'CIRCLE';

const pl = props.lang === 'pl';
const t = pl
  ? {
      canvas: 'Obszar rysunku', file: 'Rysunek1.pongo', grid: 'Siatka', polar: 'Biegunowo', close: 'Zamknij', input: 'Wiersz poleceń', ready: 'Wpisz polecenie:', first: 'Podaj pierwszy punkt:',
      next: 'Podaj następny punkt', center: 'Podaj środek okręgu:', radius: 'Podaj promień:',
      unknown: 'Tu działają tylko PLINIA, LINIA i OKRĄG. Resztę znajdziesz w programie.', bad: 'Podaj punkt, na przykład 100,50 albo @200,0.',
      badRadius: 'Podaj promień większy od zera, na przykład 50.', or: 'lub', few: 'Do zamknięcia potrzeba trzech punktów.', closed: 'Zamknięto kształt.', done: 'Gotowe.',
      step: 'Wpisz za mnie', clear: 'Wyczyść', hello: 'Trójkąt powstanie z pięciu wpisów: PLINIA, 0,0, @400,0, @0,300 i Z.',
      finish: 'To jest trójkąt 400 × 300. Spróbuj teraz: OKRĄG, potem 100,75 i 50.',
    }
  : {
      canvas: 'Drawing area', file: 'Drawing1.pongo', grid: 'Grid', polar: 'Polar', close: 'Close', input: 'Command line', ready: 'Type a command:', first: 'Specify the first point:',
      next: 'Specify the next point', center: 'Specify the center:', radius: 'Specify the radius:',
      unknown: 'Only PLINE, LINE and CIRCLE work here. The program has the rest.', bad: 'Type a point, such as 100,50 or @200,0.',
      badRadius: 'Type a radius above zero, such as 50.', or: 'or', few: 'Closing needs three points.', closed: 'The shape is closed.', done: 'Done.',
      step: 'Type it for me', clear: 'Clear', hello: 'Five entries make a triangle: PLINE, 0,0, @400,0, @0,300 and C.',
      finish: 'That is a triangle, 400 × 300. Now try CIRCLE, then 100,75 and 50.',
    };

const commands: Record<string, Tool> = {
  PLINE: 'PLINE', PL: 'PLINE', LINE: 'LINE', L: 'LINE', CIRCLE: 'CIRCLE',
  ...(pl ? { PLINIA: 'PLINE', LINIA: 'LINE', OKRĄG: 'CIRCLE', OKRAG: 'CIRCLE', O: 'CIRCLE' } : { C: 'CIRCLE' }),
};
const names: Record<Tool, string> = pl
  ? { PLINE: 'PLINIA', LINE: 'LINIA', CIRCLE: 'OKRĄG' }
  : { PLINE: 'PLINE', LINE: 'LINE', CIRCLE: 'CIRCLE' };
const closeWords = pl ? ['Z', 'ZAMKNIJ'] : ['C', 'CLOSE'];
const script = [names.PLINE, '0,0', '@400,0', '@0,300', closeWords[0]];

const shapes = ref<Shape[]>([]);
const tool = ref<Tool | null>(null);
const points = ref<Point[]>([]);
const text = ref('');
const step = ref(0);
const log = ref<string[]>([t.hello]);
const logBox = ref<HTMLElement>();

const canClose = computed(() => tool.value !== null && tool.value !== 'CIRCLE' && points.value.length > 2);
const prompt = computed(() => {
  if (!tool.value) return t.ready;
  if (tool.value === 'CIRCLE') return points.value.length ? t.radius : t.center;
  if (!points.value.length) return t.first;
  return canClose.value ? `${t.next} ${t.or} [${t.close}]:` : `${t.next}:`;
});

/** The drawing area is drawn in pixels; its size follows the page. */
const size = ref({ w: 700, h: 360 });
const canvas = ref<SVGSVGElement>();
const gridOn = ref(true);

const view = computed(() => {
  const { w, h } = size.value;
  const fit = (left: number, bottom: number, right: number, top: number) => {
    const scale = Math.min(w / (right - left), h / (top - bottom)) * 0.8;
    return { scale, x: w / 2 - (scale * (left + right)) / 2, y: h / 2 + (scale * (bottom + top)) / 2 };
  };
  const all = [...points.value];
  for (const shape of shapes.value) {
    if (shape.kind === 'path') all.push(...shape.points);
    else {
      const { center: c, radius: r } = shape;
      all.push({ x: c.x - r, y: c.y - r }, { x: c.x + r, y: c.y + r });
    }
  }
  // The usual view stays as long as everything is in sight.
  const usual = fit(0, 0, 400, 300);
  const seen = (p: Point) => {
    const x = usual.x + p.x * usual.scale;
    const y = usual.y - p.y * usual.scale;
    return x >= 0 && x <= w && y >= 0 && y <= h;
  };
  if (all.every(seen)) return usual;
  const xs = [0, 400, ...all.map((p) => p.x)];
  const ys = [0, 300, ...all.map((p) => p.y)];
  return fit(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys));
});
const sx = (x: number) => view.value.x + x * view.value.scale;
const sy = (y: number) => view.value.y - y * view.value.scale;
const line = (list: Point[], closed = false) =>
  list.map((p, i) => `${i ? 'L' : 'M'}${sx(p.x).toFixed(1)} ${sy(p.y).toFixed(1)}`).join('') + (closed ? 'Z' : '');

/** Distance between thin lines of the grid: 1, 2 or 5 times a power of ten, at least 30 pixels. */
const gridStep = computed(() => {
  const least = 30 / view.value.scale;
  const power = 10 ** Math.floor(Math.log10(least));
  return ([1, 2, 5].find((n) => n * power >= least) ?? 10) * power;
});
const grid = computed(() => {
  const { w, h } = size.value;
  const { x, y, scale } = view.value;
  const step = gridStep.value * scale;
  const paths = { thin: '', thick: '' };
  for (let n = Math.ceil(-x / step); x + n * step <= w; n++) paths[n % 5 ? 'thin' : 'thick'] += `M${(x + n * step).toFixed(1)} 0V${h}`;
  for (let n = Math.ceil((y - h) / step); y - n * step >= 0; n++) paths[n % 5 ? 'thin' : 'thick'] += `M0 ${(y - n * step).toFixed(1)}H${w}`;
  return paths;
});

/** Where the mouse points, in units of the drawing. */
const cursor = ref<Point | null>(null);
const snapped = ref(false);
const ends = computed(() => [...points.value, ...shapes.value.flatMap((s) => (s.kind === 'path' ? s.points : [s.center]))]);

function locate(event: MouseEvent): Point {
  const box = canvas.value!.getBoundingClientRect();
  const x = ((event.clientX - box.left) * size.value.w) / box.width;
  const y = ((event.clientY - box.top) * size.value.h) / box.height;
  const end = tool.value ? ends.value.find((p) => Math.hypot(sx(p.x) - x, sy(p.y) - y) < 10) : undefined;
  snapped.value = !!end;
  if (end) return end;
  const step = gridStep.value / 10;
  const round = (value: number) => Number((Math.round(value / step) * step).toFixed(4));
  return { x: round((x - view.value.x) / view.value.scale), y: round((view.value.y - y) / view.value.scale) };
}
const onMove = (event: PointerEvent) => {
  if (event.pointerType !== 'touch') cursor.value = locate(event);
};
function onPick(event: MouseEvent) {
  const point = locate(event);
  const last = points.value.at(-1);
  if (tool.value === 'CIRCLE' && last) enter(plain(Math.hypot(point.x - last.x, point.y - last.y)));
  else if (tool.value) enter(`${plain(point.x)},${plain(point.y)}`);
  focusInput();
}
/** A number as it can be typed: no exponent and no more than four decimals. */
const plain = (value: number) => String(Number(value.toFixed(4)));

const polar = computed(() => {
  const last = points.value.at(-1);
  if (!cursor.value || !last || !tool.value) return null;
  const dx = cursor.value.x - last.x;
  const dy = cursor.value.y - last.y;
  const x = sx(cursor.value.x);
  const y = sy(cursor.value.y);
  const angle = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
  return {
    text: `${t.polar}: ${Math.hypot(dx, dy).toFixed(4)} < ${angle.toFixed(2)}°`,
    style: {
      left: `${x}px`,
      top: `${y}px`,
      transform: `translate(${x > size.value.w - 270 ? 'calc(-100% - 14px)' : '14px'}, ${y > size.value.h - 50 ? 'calc(-100% - 14px)' : '16px'})`,
    },
  };
});
const coordinates = computed(() => {
  const p = cursor.value ?? points.value.at(-1) ?? { x: 0, y: 0 };
  return `${p.x.toFixed(4)}, ${p.y.toFixed(4)}`;
});

const input = ref<HTMLInputElement>();
/** Only with a mouse: on a phone it would open the keyboard. */
function focusInput() {
  if (matchMedia('(pointer: fine)').matches) input.value?.focus({ preventScroll: true });
}
let watcher: ResizeObserver | undefined;
onMounted(() => {
  watcher = new ResizeObserver(([entry]) => {
    const { width, height } = entry!.contentRect;
    if (width && height) size.value = { w: width, h: height };
  });
  watcher.observe(canvas.value!);
});
onBeforeUnmount(() => watcher?.disconnect());

function parsePoint(value: string): Point | null {
  const found = /^(@?)(-?\d+(?:\.\d+)?)([,<])(-?\d+(?:\.\d+)?)$/.exec(value);
  if (!found) return null;
  const [, relative, a, sign, b] = found;
  const first = Number(a);
  const second = Number(b);
  const angle = (second * Math.PI) / 180;
  const point = sign === ',' ? { x: first, y: second } : { x: first * Math.cos(angle), y: first * Math.sin(angle) };
  const last = relative ? points.value.at(-1) : undefined;
  const result = last ? { x: last.x + point.x, y: last.y + point.y } : point;
  return Math.abs(result.x) < 1e5 && Math.abs(result.y) < 1e5 ? result : null;
}

function finish(closed = false) {
  if (tool.value !== 'CIRCLE' && points.value.length > 1) shapes.value.push({ kind: 'path', points: points.value, closed });
  tool.value = null;
  points.value = [];
}

/** Carries out one line and returns what to answer, if anything. */
function run(value: string): string | undefined {
  if (!tool.value) {
    if (!value) return undefined;
    const found = commands[value];
    if (!found) return t.unknown;
    tool.value = found;
    return undefined;
  }
  if (!value) {
    finish();
    return t.done;
  }
  if (tool.value === 'CIRCLE' && points.value.length) {
    const radius = Number(value);
    if (!(radius > 0 && radius < 1e5)) return t.badRadius;
    shapes.value.push({ kind: 'circle', center: points.value[0]!, radius });
    finish();
    return t.done;
  }
  if (tool.value !== 'CIRCLE' && closeWords.includes(value)) {
    if (points.value.length < 3) return t.few;
    finish(true);
    return t.closed;
  }
  const point = parsePoint(value);
  if (!point) return t.bad;
  points.value.push(point);
  return undefined;
}

function enter(raw: string) {
  const value = raw.trim().toLocaleUpperCase(props.lang).replace(/\s*([,<])\s*/g, '$1');
  const asked = prompt.value;
  const expected = step.value < script.length && value === script[step.value];
  const answer = run(value);
  log.value.push(`${asked} ${value}`);
  if (answer) log.value.push(answer);
  if (expected && ++step.value === script.length) log.value.push(t.finish);
  if (!tool.value && step.value < script.length) step.value = 0;
  log.value = log.value.slice(-30);
  text.value = '';
  nextTick(() => logBox.value?.scrollTo({ top: logBox.value.scrollHeight }));
}

/** A button of a tool ends the command that is on, as in the program. */
function start(next: Tool) {
  finish();
  step.value = 0;
  enter(names[next]);
  focusInput();
}
function cancel() {
  finish();
  if (step.value < script.length) step.value = 0;
  text.value = '';
}

function clear() {
  shapes.value = [];
  tool.value = null;
  points.value = [];
  step.value = 0;
  text.value = '';
  log.value = [t.hello];
}
function typeForMe() {
  // The steps make sense only from an empty command or from where they stopped.
  if (step.value === 0 && tool.value) finish();
  enter(script[step.value]!);
}
</script>

<template>
  <div class="demo">
    <div class="window">
      <div class="tabs" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="16" height="16"><path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" stroke-width="1.5" /></svg>
        <span>Start</span><span class="on">{{ t.file }}<i>×</i></span><span>+</span>
      </div>
      <div class="middle">
        <div class="tools">
          <button v-for="(name, id) in names" :key="id" type="button" :aria-label="name" :title="name" :aria-pressed="tool === id" @click="start(id)">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#dfe1e5" stroke-width="1.7" aria-hidden="true">
              <template v-if="id === 'LINE'"><path d="M5 19L19 5" /><path class="dots" d="M3 17h4v4H3zM17 3h4v4h-4z" /></template>
              <template v-else-if="id === 'PLINE'"><path d="M4 19L9 6l6 11 5-13" /><path class="dots" d="M2 17h4v4H2zM18 2h4v4h-4z" /></template>
              <template v-else><circle cx="12" cy="12" r="8.5" /><path class="dots" d="M10 10h4v4h-4z" /></template>
            </svg>
          </button>
        </div>
        <div class="area">
          <svg ref="canvas" class="canvas" :viewBox="`0 0 ${size.w} ${size.h}`" preserveAspectRatio="xMidYMid slice" role="img" :aria-label="t.canvas" @pointermove="onMove" @pointerleave="cursor = null" @click="onPick">
            <template v-if="gridOn"><path class="thin" :d="grid.thin" /><path class="thick" :d="grid.thick" /></template>
            <path class="axis-x" :d="`M${view.x} ${view.y}H${size.w}`" />
            <path class="axis-y" :d="`M${view.x} ${view.y}V0`" />
            <g class="ucs" :transform="`translate(${view.x} ${view.y})`">
              <path d="M-5 -5h10v10h-10zM0 0H42M0 0V-42" /><text x="47" y="4">X</text><text x="-4" y="-47">Y</text>
            </g>
            <template v-for="(shape, i) in shapes" :key="i">
              <path v-if="shape.kind === 'path'" class="shape" :d="line(shape.points, shape.closed)" />
              <circle v-else class="shape" :cx="sx(shape.center.x)" :cy="sy(shape.center.y)" :r="shape.radius * view.scale" />
            </template>
            <path v-if="points.length > 1" class="shape" :d="line(points)" />
            <template v-if="cursor && points.length">
              <circle v-if="tool === 'CIRCLE'" class="shape" :cx="sx(points[0]!.x)" :cy="sy(points[0]!.y)" :r="Math.hypot(cursor.x - points[0]!.x, cursor.y - points[0]!.y) * view.scale" />
              <path :class="tool === 'CIRCLE' ? 'track' : 'shape'" :d="line([points.at(-1)!, cursor])" />
            </template>
            <rect v-for="(p, i) in points" :key="`p${i}`" class="grip" :x="sx(p.x) - 4" :y="sy(p.y) - 4" width="8" height="8" />
            <g v-if="cursor" :transform="`translate(${sx(cursor.x)} ${sy(cursor.y)})`">
              <path class="cross" :d="tool ? 'M-48 0H48M0 -48V48' : 'M-48 0H-5M5 0H48M0 -48V-5M0 5V48M-5 -5h10v10h-10z'" />
              <path v-if="snapped" class="snap" d="M-7 -7h14v14h-14z" />
            </g>
          </svg>
          <div v-if="polar" class="polar" :style="polar.style" aria-hidden="true">{{ polar.text }}</div>
          <svg class="compass" viewBox="0 0 84 84" aria-hidden="true">
            <circle cx="42" cy="42" r="34" /><path d="M24 24h36v36H24z" />
            <g><text x="42" y="14">N</text><text x="42" y="78">S</text><text x="10" y="46">W</text><text x="74" y="46">E</text><text class="top" x="42" y="46">{{ pl ? 'GÓRA' : 'TOP' }}</text></g>
          </svg>
        </div>
      </div>
      <div ref="logBox" class="log" role="log" tabindex="0" :aria-label="t.input"><div v-for="(entry, i) in log" :key="i">{{ entry }}</div></div>
      <form @submit.prevent="enter(text)">
        <span class="sign" aria-hidden="true">&gt;_</span>
        <label :for="id"><b v-if="tool">{{ names[tool] }}</b> <template v-if="canClose">{{ t.next }} {{ t.or }} </template><template v-else>{{ prompt }}</template></label>
        <span v-if="canClose" class="option">[<button type="button" @click="enter(closeWords[0]!)"><u>{{ t.close[0] }}</u>{{ t.close.slice(1) }}</button>]:</span>
        <input :id="id" ref="input" v-model="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="40" enterkeyhint="enter" @keydown.esc="cancel" />
      </form>
      <div class="status">
        <span class="sheet">Model</span>
        <span class="coordinates">{{ coordinates }}</span>
        <span class="mode">MODEL</span>
        <button type="button" :aria-label="t.grid" :title="t.grid" :aria-pressed="gridOn" @click="gridOn = !gridOn">
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M1 4h14M1 8h14M1 12h14M4 1v14M8 1v14M12 1v14" stroke="currentColor" stroke-width="1.3" /></svg>
        </button>
      </div>
    </div>
    <div class="actions">
      <button v-if="step < script.length" type="button" class="btn" @click="typeForMe">{{ t.step }}:&nbsp;<code>{{ script[step] }}</code></button>
      <button type="button" class="btn ghost" @click="clear">{{ t.clear }}</button>
    </div>
  </div>
</template>

<style scoped>
/* Colours are taken from the window of the program. */
.window { --panel: #2b2d30; --area: #1e1f22; --edge: #43454a; --accent: #3574f0; overflow: hidden; border: 1px solid var(--edge); border-radius: 8px; background: var(--panel); color: #dfe1e5; font-size: 15px; box-shadow: 0 16px 36px rgb(0 0 0 / .25); }
.window button { border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
.tabs { display: flex; align-items: stretch; height: 38px; padding-left: 14px; background: var(--area); color: #a8adb8; white-space: nowrap; }
.tabs > * { align-self: center; }
.tabs span { display: flex; align-items: center; height: 100%; padding: 0 14px; }
.tabs .on { background: var(--panel); color: #fff; box-shadow: inset 0 -3px var(--accent); }
.tabs i { margin-left: 14px; font-style: normal; color: #868a91; }
.middle { display: flex; border-top: 1px solid var(--edge); }
.tools { display: flex; flex-direction: column; gap: 2px; padding: 8px 4px; }
.tools button { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 6px; }
.tools button:hover { background: var(--edge); }
.tools button[aria-pressed='true'] { background: #2e436e; }
.dots { fill: #548af7; stroke: none; }
.area { position: relative; flex: 1; overflow: hidden; background: var(--area); }
.canvas { width: 100%; height: clamp(260px, 28vw, 360px); cursor: none; touch-action: manipulation; }
.canvas path, .canvas circle { fill: none; }
.thin { stroke: #26282b; }
.thick { stroke: #35373c; }
.axis-x { stroke: #8a3639; }
.axis-y { stroke: #2f7a3e; }
.ucs path { stroke: #7d828c; }
.ucs text { fill: #9a9fa9; font-size: 13px; }
.canvas .shape { stroke: #e3e6ee; stroke-width: 2; }
.track { stroke: #4caf50; stroke-dasharray: 8 4; }
.grip { fill: #548af7; }
.cross { stroke: #fff; }
.canvas .snap { stroke: #5fd068; stroke-width: 2; }
.polar { position: absolute; pointer-events: none; padding: 3px 9px; border: 1px solid #868a91; border-radius: 4px; background: var(--panel); font: 600 13px/1.5 var(--mono); white-space: nowrap; }
.compass { position: absolute; top: 10px; right: 10px; width: 76px; pointer-events: none; text-anchor: middle; font-size: 10px; font-weight: 600; }
.compass circle { fill: none; stroke: #4a4d52; stroke-width: 14; }
.compass path { fill: #6b6f76; stroke: #8d9199; }
.compass text { fill: #fff; }
.compass .top { fill: #1e1f22; }
.log { height: 100px; margin: 6px 6px 0; overflow-y: auto; padding: 8px 12px; background: var(--area); border-top: 3px solid var(--edge); border-radius: 0 0 5px 5px; font: 14px/1.5 var(--mono); color: #ced0d6; overflow-wrap: anywhere; scrollbar-color: #5a5d63 transparent; }
form { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; padding: 6px 12px; }
.sign { padding: 3px 8px; border-radius: 4px; background: var(--edge); font: 600 13px var(--mono); }
.option button { min-height: 32px; padding: 0 5px; border-radius: 3px; background: #4a4d55; }
.option button:hover { background: var(--accent); }
.option u { color: #8ab4ff; font-weight: 600; text-decoration: none; }
input { flex: 1 1 130px; min-height: 44px; padding: 0 8px; border: 0; border-bottom: 1px solid #6f737a; background: transparent; color: #fff; font: 16px var(--mono); caret-color: #fff; }
input:focus-visible { outline: 0; border-color: var(--accent); box-shadow: 0 2px 0 var(--accent); }
.status { display: flex; align-items: center; gap: 12px; min-height: 40px; padding: 0 8px 0 16px; border-top: 1px solid var(--area); font-size: 14px; }
.sheet { align-self: stretch; display: flex; align-items: center; padding: 0 18px; box-shadow: inset 0 3px var(--accent); }
.coordinates { margin-left: auto; font: 13px var(--mono); white-space: nowrap; }
.mode { padding: 3px 12px; border: 1px solid var(--edge); border-radius: 5px; }
.status button { display: grid; place-items: center; width: 36px; height: 32px; border-radius: 5px; }
.status button[aria-pressed='true'] { background: #2e436e; color: #a9c7ff; }
.actions { margin-top: 16px; }
@media (max-width: 520px) {
  .compass, .mode { display: none; }
  .tools { padding-inline: 0; }
  .sheet { padding-inline: 10px; }
}
</style>
