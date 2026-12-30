<script setup lang="ts">
import { computed, nextTick, ref } from 'vue';
import type { Lang } from '../data/site';

const props = defineProps<{ lang: Lang }>();

interface Point { x: number; y: number }
type Shape = { kind: 'path'; points: Point[]; closed: boolean } | { kind: 'circle'; center: Point; radius: number };
type Tool = 'PLINE' | 'LINE' | 'CIRCLE';

const pl = props.lang === 'pl';
const t = pl
  ? {
      canvas: 'Obszar rysunku', input: 'Wiersz poleceń', ready: 'Wpisz polecenie:', first: 'Podaj pierwszy punkt:',
      next: 'Podaj następny punkt lub [Zamknij]:', center: 'Podaj środek okręgu:', radius: 'Podaj promień:',
      unknown: 'Tu działają tylko PLINIA, LINIA i OKRĄG. Resztę znajdziesz w programie.', bad: 'Podaj punkt, na przykład 100,50 albo @200,0.',
      badRadius: 'Podaj promień większy od zera, na przykład 50.', few: 'Do zamknięcia potrzeba trzech punktów.', closed: 'Zamknięto kształt.', done: 'Gotowe.',
      step: 'Wpisz za mnie', clear: 'Wyczyść', hello: 'Trójkąt powstanie z pięciu wpisów: PLINIA, 0,0, @400,0, @0,300 i Z.',
      finish: 'To jest trójkąt 400 × 300. Spróbuj teraz: OKRĄG, potem 100,75 i 50.',
    }
  : {
      canvas: 'Drawing area', input: 'Command line', ready: 'Type a command:', first: 'Specify the first point:',
      next: 'Specify the next point or [Close]:', center: 'Specify the center:', radius: 'Specify the radius:',
      unknown: 'Only PLINE, LINE and CIRCLE work here. The program has the rest.', bad: 'Type a point, such as 100,50 or @200,0.',
      badRadius: 'Type a radius above zero, such as 50.', few: 'Closing needs three points.', closed: 'The shape is closed.', done: 'Done.',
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

const prompt = computed(() => {
  if (!tool.value) return t.ready;
  if (tool.value === 'CIRCLE') return points.value.length ? t.radius : t.center;
  return points.value.length ? t.next : t.first;
});

const view = computed(() => {
  const all = [...points.value];
  for (const shape of shapes.value) {
    if (shape.kind === 'path') all.push(...shape.points);
    else {
      const { center: c, radius: r } = shape;
      all.push({ x: c.x - r, y: c.y - r }, { x: c.x + r, y: c.y + r });
    }
  }
  const left = Math.min(0, ...all.map((p) => p.x));
  const right = Math.max(400, ...all.map((p) => p.x));
  const bottom = Math.min(0, ...all.map((p) => p.y));
  const top = Math.max(300, ...all.map((p) => p.y));
  const pad = Math.max(right - left, top - bottom) * 0.12;
  return { x: left - pad, y: -top - pad, w: right - left + 2 * pad, h: top - bottom + 2 * pad };
});
const viewBox = computed(() => `${view.value.x} ${view.value.y} ${view.value.w} ${view.value.h}`);
const mark = computed(() => view.value.w / 90);
const line = (list: Point[], closed = false) => list.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${-p.y}`).join('') + (closed ? 'Z' : '');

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
  log.value = log.value.slice(-30);
  text.value = '';
  nextTick(() => logBox.value?.scrollTo({ top: logBox.value.scrollHeight }));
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
    <svg :viewBox="viewBox" role="img" :aria-label="t.canvas">
      <g class="axes"><path :d="`M${view.x} 0H${view.x + view.w}`" /><path :d="`M0 ${view.y}V${view.y + view.h}`" /></g>
      <template v-for="(shape, i) in shapes" :key="i">
        <path v-if="shape.kind === 'path'" class="shape" :d="line(shape.points, shape.closed)" />
        <circle v-else class="shape" :cx="shape.center.x" :cy="-shape.center.y" :r="shape.radius" />
      </template>
      <path v-if="points.length > 1" class="shape" :d="line(points)" />
      <rect v-for="(p, i) in points" :key="`p${i}`" class="grip" :x="p.x - mark / 2" :y="-p.y - mark / 2" :width="mark" :height="mark" />
    </svg>
    <div ref="logBox" class="log" role="log" tabindex="0" :aria-label="t.input"><div v-for="(entry, i) in log" :key="i">{{ entry }}</div></div>
    <form @submit.prevent="enter(text)">
      <label for="command-line"><b v-if="tool">{{ names[tool] }}</b> {{ prompt }}</label>
      <input id="command-line" v-model="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="40" enterkeyhint="enter" />
    </form>
    <div class="buttons">
      <button v-if="step < script.length" type="button" @click="typeForMe">{{ t.step }}: <code>{{ script[step] }}</code></button>
      <button type="button" class="plain" @click="clear">{{ t.clear }}</button>
    </div>
  </div>
</template>

<style scoped>
.demo { background: var(--canvas); color: #e6e8ec; border-radius: 8px; overflow: hidden; border: 1px solid var(--line); }
svg { width: 100%; height: clamp(230px, 27vw, 330px); }
.axes path { stroke: #4b5a50; stroke-width: 1; vector-effect: non-scaling-stroke; }
.shape { fill: none; stroke: #e8eaf0; stroke-width: 2.5; vector-effect: non-scaling-stroke; }
.grip { fill: var(--blue); }
.log { height: 104px; overflow-y: auto; padding: 10px 16px; background: #17181b; border-top: 1px solid var(--line); font: 14px/1.5 var(--mono); color: #b4bac5; overflow-wrap: anywhere; }
form { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; padding: 10px 16px; background: var(--canvas-2); font: 15px/1.4 var(--mono); }
label b { color: var(--yellow); }
input { flex: 1 1 140px; min-height: 44px; padding: 0 12px; border: 1px solid #6a707c; border-radius: 6px; background: var(--canvas); color: #fff; font: 16px var(--mono); }
.buttons { display: flex; flex-wrap: wrap; gap: 10px; padding: 0 16px 16px; background: var(--canvas-2); }
button { min-height: 44px; padding: 0 16px; border: 0; border-radius: 6px; background: var(--rust); color: #fff; font: 600 17px var(--head); cursor: pointer; }
button:hover { background: var(--rust-dark); }
button.plain { background: transparent; border: 1px solid #6a707c; }
button.plain:hover { background: var(--line); }
</style>
