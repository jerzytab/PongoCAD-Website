<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { files, fileUrl, megabytes, release } from '../data/release';
import type { Lang } from '../data/site';

const props = defineProps<{ lang: Lang }>();
const t = props.lang === 'pl'
  ? { choose: 'Wybierz system', get: 'Pobierz', install: 'Instalowanie w terminalu, w folderze z plikiem', copy: 'Kopiuj', copied: 'Skopiowano', failed: 'Zaznacz i skopiuj ręcznie', sum: 'Suma SHA-256', young: 'Wersja na Linuksa jest nowa: instaluje się, uruchamia i przechodzi testy automatyczne, ale nikt nie używał jej jeszcze na co dzień.', unsigned: 'Pliki nie są podpisane, więc Windows może ostrzec przed nieznanym wydawcą. Pobieraj je tylko stąd lub z GitHuba.', other: 'Wygląda na to, że nie używasz teraz Windowsa ani Linuksa. PongoCAD działa tylko w tych systemach.' }
  : { choose: 'Choose your system', get: 'Download', install: 'Installing in a terminal, in the folder with the file', copy: 'Copy', copied: 'Copied', failed: 'Select and copy it by hand', sum: 'SHA-256 sum', young: 'The Linux version is new: it installs, starts and passes the automatic tests, but nobody has used it daily yet.', unsigned: 'The files are not signed, so Windows may warn about an unknown publisher. Download them only from here or from GitHub.', other: 'It looks like you are not on Windows or Linux right now. PongoCAD works only on these systems.' };

const chosen = ref(files[0]!.id);
const unsupported = ref(false);
const copyLabel = ref(t.copy);
const file = computed(() => files.find((f) => f.id === chosen.value)!);

onMounted(() => {
  const agent = navigator.userAgent;
  if (/Android|iPhone|iPad|Macintosh|CrOS/.test(agent)) unsupported.value = true;
  else if (/Linux/.test(agent)) chosen.value = /Ubuntu|Debian/.test(agent) ? 'deb' : /Fedora/.test(agent) ? 'rpm' : 'appimage';
});

async function copy(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    copyLabel.value = t.copied;
  } catch {
    copyLabel.value = t.failed;
  }
  setTimeout(() => (copyLabel.value = t.copy), 2500);
}
</script>

<template>
  <div class="picker">
    <p v-if="unsupported" class="other">{{ t.other }}</p>
    <fieldset>
      <legend>{{ t.choose }}</legend>
      <label v-for="f in files" :key="f.id" :class="{ on: f.id === chosen }">
        <input v-model="chosen" type="radio" name="system" :value="f.id" />{{ f.system[lang] }}
      </label>
    </fieldset>
    <div class="card" aria-live="polite">
      <h2>{{ file.system[lang] }}</h2>
      <p>{{ file.note[lang] }}</p>
      <a class="btn" :href="fileUrl(file.file)">{{ t.get }} {{ release.version }} ({{ megabytes(file.bytes, lang) }})</a>
      <p class="name">{{ file.file }}</p>
      <template v-if="file.install">
        <h3>{{ t.install }}</h3>
        <pre tabindex="0">{{ file.install }}</pre>
        <button type="button" @click="copy(file.install)">{{ copyLabel }}</button>
      </template>
      <p class="note">{{ file.family === 'linux' ? t.young : t.unsigned }}</p>
      <details><summary>{{ t.sum }}</summary><code>{{ file.sha256 }}</code></details>
    </div>
  </div>
</template>

<style scoped>
.picker { display: grid; grid-template-columns: minmax(240px, 1fr) 2fr; gap: 32px; align-items: start; }
.other { grid-column: 1 / -1; margin: 0; max-width: none; padding: 14px 18px; background: #fff3d6; border-radius: 8px; }
fieldset { border: 0; padding: 0; margin: 0; display: grid; gap: 6px; }
legend { font: 600 20px var(--head); margin-bottom: 12px; padding: 0; }
label { display: flex; align-items: center; gap: 12px; min-height: 50px; padding: 0 16px; border-radius: 7px; background: var(--soft); cursor: pointer; }
label:hover { background: var(--rule); }
label.on { background: var(--canvas); color: #fff; }
label:focus-within { outline: 3px solid var(--blue); outline-offset: 2px; }
input { accent-color: var(--orange); width: 18px; height: 18px; flex: none; }
.card { border: 1px solid var(--rule); border-radius: 8px; padding: clamp(20px, 3vw, 36px); }
.card h2 { font-size: 32px; margin-bottom: .2em; }
.name { font: 14px var(--mono); color: var(--muted); margin: 10px 0 24px; overflow-wrap: anywhere; }
.note { color: var(--muted); margin-top: 22px; }
button { margin-top: 10px; min-height: 44px; padding: 0 18px; border: 2px solid var(--rule); border-radius: 7px; background: #fff; color: var(--ink); font: 600 16px var(--head); cursor: pointer; }
button:hover { background: var(--soft); }
summary { cursor: pointer; padding-block: 8px; }
details code { overflow-wrap: anywhere; }
@media (max-width: 820px) { .picker { grid-template-columns: minmax(0, 1fr); } }
</style>
