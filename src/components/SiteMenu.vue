<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import type { NavGroup, NavLink } from '../data/site';

defineProps<{ items: (NavLink | NavGroup)[]; openLabel: string; closeLabel: string }>();

const root = ref<HTMLElement>();
/** The whole menu, on a narrow screen. */
const open = ref(false);
/** The group that is open, on a wide screen. */
const group = ref('');

function closeAll() {
  open.value = false;
  group.value = '';
}
const onKey = (event: KeyboardEvent) => {
  if (event.key === 'Escape') closeAll();
};
const onPointer = (event: PointerEvent) => {
  if (!root.value?.contains(event.target as Node)) closeAll();
};
const onFocusOut = (event: FocusEvent) => {
  if (event.relatedTarget && !root.value?.contains(event.relatedTarget as Node)) closeAll();
};
onMounted(() => {
  addEventListener('keydown', onKey);
  addEventListener('pointerdown', onPointer);
});
onBeforeUnmount(() => {
  removeEventListener('keydown', onKey);
  removeEventListener('pointerdown', onPointer);
});
</script>

<template>
  <nav ref="root" class="menu" @focusout="onFocusOut">
    <button type="button" class="toggle" :aria-expanded="open" aria-controls="site-links" @click="open = !open">
      {{ open ? closeLabel : openLabel }}
    </button>
    <ul id="site-links" class="bar" :class="{ open }">
      <li v-for="item in items" :key="item.label">
        <template v-if="'links' in item">
          <button type="button" class="group" :class="{ current: item.links.some((l) => l.current) }" :aria-expanded="group === item.label" @click="group = group === item.label ? '' : item.label">
            {{ item.label }}<svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" /></svg>
          </button>
          <ul class="sub" :class="{ open: group === item.label }">
            <li v-for="link in item.links" :key="link.href">
              <a :href="link.href" :aria-current="link.current ? 'page' : undefined" @click="closeAll">{{ link.label }}</a>
            </li>
          </ul>
        </template>
        <a v-else :href="item.href" :aria-current="item.current ? 'page' : undefined" @click="closeAll">{{ item.label }}</a>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
ul { list-style: none; margin: 0; padding: 0; }
button { font-family: var(--head); cursor: pointer; }
.toggle { display: none; }
.bar { display: flex; gap: 4px; }
.bar > li { position: relative; }
a, .group { display: flex; align-items: center; gap: 9px; min-height: 44px; padding: 0 14px; border: 0; border-radius: 6px; background: none; color: var(--ink); text-decoration: none; font: 600 18px/1.2 var(--head); white-space: nowrap; }
a:hover, .group:hover { background: var(--soft); }
a[aria-current], .group.current { color: var(--rust); }
.group[aria-expanded='true'] svg { transform: scaleY(-1); }
.sub { display: none; position: absolute; top: calc(100% + 6px); left: 0; min-width: 230px; padding: 8px; background: #fff; border: 1px solid var(--rule); border-radius: 8px; box-shadow: 0 14px 30px rgb(0 0 0 / .18); }
.sub.open { display: block; }
@media (max-width: 900px) {
  .toggle { display: block; min-height: 44px; padding: 0 16px; border: 2px solid var(--rule); border-radius: 7px; background: #fff; color: var(--ink); font: 600 17px/1 var(--head); }
  .bar { display: none; position: absolute; inset: 100% 0 auto; max-height: calc(100vh - 74px); overflow-y: auto; padding: 10px var(--gutter) 18px; background: #fff; box-shadow: 0 14px 24px rgb(0 0 0 / .18); }
  .bar.open { display: block; }
  /* there is room for everything, so groups are always open */
  .group { display: none; }
  .sub { display: block; position: static; padding: 0; border: 0; border-radius: 0; box-shadow: none; }
  a { padding: 0; min-height: 50px; border-bottom: 1px solid var(--rule); border-radius: 0; font-size: 20px; }
}
</style>
