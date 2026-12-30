<script setup lang="ts">
import { computed, ref } from 'vue';

interface Entry { title: string; where: string; text: string; href: string; names?: string }
const props = defineProps<{ source: string; label: string; hint: string; none: string; failed: string }>();
const text = ref('');
const entries = ref<(Entry & { key: string; body: string; short: string[] })[]>([]);
const failed = ref(false);
let loading: Promise<void> | undefined;

/** "OBRÓĆ" and "obroc" are the same to somebody in a hurry. */
const folded = (value: string) => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ł', 'l');

/** The list is read when somebody wants to search, not with every visit. */
function load() {
  loading ??= fetch(props.source)
    .then((answer) => (answer.ok ? answer.json() : Promise.reject(new Error(answer.statusText))))
    .then((all: Entry[]) => {
      failed.value = false;
      entries.value = all.map((e) => ({ ...e, key: folded(e.title), body: folded(e.text), short: folded(e.names ?? '').split(' ') }));
    })
    .catch(() => {
      failed.value = true;
      loading = undefined;
    });
}
const words = computed(() => folded(text.value).replace(/^_/, '').split(/\s+/).filter(Boolean));
const found = computed(() => {
  const all = words.value;
  if (!all.length) return [];
  const typed = all.join(' ');
  return entries.value
    .map((entry) => {
      let points = 0;
      if (entry.short.includes(typed)) points += 100;
      // One or two letters are a short name; in texts they would be everywhere.
      if (typed.length < 3) return { entry, points };
      for (const word of all) {
        if (entry.key.includes(word)) points += entry.key.startsWith(word) ? 30 : 20;
        else if (entry.short.some((name) => name.startsWith(word))) points += 15;
        else if (entry.body.includes(word)) points += 5;
        else return { entry, points: 0 };
      }
      return { entry, points };
    })
    .filter((one) => one.points)
    .sort((a, b) => b.points - a.points)
    .slice(0, 12);
});
/** The place in the text where the word is. */
function part(entry: (typeof entries.value)[number]) {
  const at = Math.max(0, ...words.value.map((word) => entry.body.indexOf(word)));
  const from = at < 60 ? 0 : entry.text.indexOf(' ', at - 50) + 1;
  return `${from ? '… ' : ''}${entry.text.slice(from, from + 150)}${entry.text.length > from + 150 ? ' …' : ''}`;
}
</script>

<template>
  <div class="search" role="search">
    <label for="docs-search">{{ label }}</label>
    <input id="docs-search" v-model="text" type="search" :placeholder="hint" autocomplete="off" spellcheck="false" @focus="load" @input="load" @keydown.esc="text = ''" />
    <p class="sr" role="status">{{ text && entries.length ? found.length : '' }}</p>
    <ul v-if="found.length">
      <li v-for="{ entry } in found" :key="entry.href + entry.title">
        <a :href="entry.href" @click="text = ''"><strong>{{ entry.title }}</strong><small v-if="entry.where">{{ entry.where }}</small><span>{{ part(entry) }}</span></a>
      </li>
    </ul>
    <p v-else-if="failed" class="none">{{ failed && props.failed }}</p>
    <p v-else-if="words.length && entries.length" class="none">{{ none }}</p>
  </div>
</template>

<style scoped>
.search { position: relative; max-width: 640px; }
label { display: block; margin-bottom: 8px; font: 600 18px/1.3 var(--head); }
input { width: 100%; min-height: 54px; padding: 0 18px; border: 2px solid #8d939f; border-radius: 8px; background: #fff; color: var(--ink); font: 400 18px Barlow, Arial, sans-serif; }
input::placeholder { color: var(--muted); }
ul, .none { position: absolute; z-index: 6; inset: calc(100% + 6px) 0 auto; margin: 0; padding: 8px; max-height: min(60vh, 560px); overflow-y: auto; list-style: none; background: #fff; color: var(--ink); border: 1px solid var(--rule); border-radius: 8px; box-shadow: 0 14px 30px rgb(0 0 0 / .3); }
.none { padding: 16px 18px; max-width: none; }
a { display: grid; grid-template-columns: auto 1fr; gap: 0 12px; align-items: baseline; padding: 10px 12px; border-radius: 6px; color: var(--ink) !important; text-decoration: none; }
a:hover, a:focus-visible { background: var(--soft); }
strong { color: var(--rust); font-weight: 600; overflow-wrap: anywhere; }
small { color: var(--muted); font-size: 15px; }
span { grid-column: 1 / -1; color: var(--muted); font-size: 16px; line-height: 1.45; }
</style>
