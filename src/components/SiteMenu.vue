<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';

defineProps<{
  links: { href: string; label: string; current: boolean }[];
  openLabel: string;
  closeLabel: string;
}>();

const open = ref(false);
const onKey = (event: KeyboardEvent) => {
  if (event.key === 'Escape') open.value = false;
};
onMounted(() => addEventListener('keydown', onKey));
onBeforeUnmount(() => removeEventListener('keydown', onKey));
</script>

<template>
  <nav class="menu">
    <button type="button" :aria-expanded="open" aria-controls="site-links" @click="open = !open">
      {{ open ? closeLabel : openLabel }}
    </button>
    <ul id="site-links" :class="{ open }">
      <li v-for="link in links" :key="link.href">
        <a :href="link.href" :aria-current="link.current ? 'page' : undefined" @click="open = false">{{ link.label }}</a>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
button { display: none; }
ul { display: flex; gap: 4px; list-style: none; margin: 0; padding: 0; }
a { display: flex; align-items: center; min-height: 44px; padding: 0 14px; border-radius: 6px; color: var(--ink); text-decoration: none; font: 600 18px/1.2 var(--head); }
a:hover { background: var(--soft); }
a[aria-current] { color: var(--rust); }
@media (max-width: 900px) {
  button { display: block; min-height: 44px; padding: 0 16px; border: 2px solid var(--rule); border-radius: 7px; background: #fff; color: var(--ink); font: 600 17px/1 var(--head); cursor: pointer; }
  ul { display: none; position: absolute; inset: 100% 0 auto; flex-direction: column; padding: 10px var(--gutter) 18px; background: #fff; box-shadow: 0 14px 24px rgb(0 0 0 / .18); }
  ul.open { display: flex; }
  a { padding: 0; min-height: 50px; border-bottom: 1px solid var(--rule); border-radius: 0; font-size: 20px; }
}
</style>
