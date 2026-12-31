import { url, type Lang } from './site';

type Both = Record<Lang, string>;
export type SectionId = 'manual' | 'reference' | 'python' | 'developer';
interface Section { id: SectionId; title: Both; about: Both; slug: Both; chapters: [id: string, slug: Both][] }

/** The parts of the documentation, in the order of the pages. Chapters are the files of src/content/docs,
 *  besides those which are made from the code of PongoCAD: see `made`. */
export const sections: Section[] = [
  {
    id: 'manual', title: { en: 'User manual', pl: 'Podręcznik użytkownika' }, slug: { en: 'manual', pl: 'podrecznik' },
    about: { en: 'From installing to a printed sheet: how to draw, describe, reuse and share your work.', pl: 'Od instalacji do wydrukowanego arkusza: jak rysować, opisywać, używać ponownie i przekazywać swoją pracę.' },
    chapters: [
      ['install', { en: 'installing', pl: 'instalacja' }],
      ['room', { en: 'draw-a-room', pl: 'narysuj-pokoj' }],
      ['window', { en: 'window', pl: 'okno-programu' }],
      ['precision', { en: 'drawing-precisely', pl: 'dokladne-rysowanie' }],
      ['editing', { en: 'selecting-and-editing', pl: 'zaznaczanie-i-edycja' }],
      ['layers', { en: 'layers', pl: 'warstwy' }],
      ['texts', { en: 'texts-tables-hatches', pl: 'teksty-tabele-kreskowanie' }],
      ['dimensions', { en: 'dimensions', pl: 'wymiary' }],
      ['constraints', { en: 'constraints', pl: 'wiazania' }],
      ['blocks', { en: 'blocks', pl: 'bloki' }],
      ['symbols', { en: 'symbols-and-packages', pl: 'symbole-i-paczki' }],
      ['underlays', { en: 'underlays-and-images', pl: 'podklady-i-obrazy' }],
      ['data', { en: 'data-of-objects', pl: 'dane-obiektow' }],
      ['maps', { en: 'maps', pl: 'mapy' }],
      ['sheets', { en: 'sheets-and-printing', pl: 'arkusze-i-wydruk' }],
      ['files', { en: 'files-and-dxf', pl: 'pliki-i-dxf' }],
      ['versions', { en: 'comparing-and-versions', pl: 'porownywanie-i-wersje' }],
      ['settings', { en: 'settings-and-ai-chat', pl: 'ustawienia-i-czat-ai' }],
      ['problems', { en: 'solving-problems', pl: 'rozwiazywanie-problemow' }],
    ],
  },
  {
    id: 'reference', title: { en: 'Commands', pl: 'Polecenia' }, slug: { en: 'reference', pl: 'spis' },
    about: { en: 'Every command step by step and all the keyboard shortcuts, as in the F1 help.', pl: 'Każde polecenie krok po kroku i wszystkie skróty klawiszowe, jak w pomocy pod F1.' },
    chapters: [
      ['commands', { en: 'commands', pl: 'polecenia' }],
      ['keys', { en: 'keyboard-shortcuts', pl: 'skroty-klawiszowe' }],
    ],
  },
  {
    id: 'python', title: { en: 'Python scripts', pl: 'Skrypty w Pythonie' }, slug: { en: 'python', pl: 'python' },
    about: { en: 'Your own commands: from the first script to the list of all functions.', pl: 'Własne polecenia: od pierwszego skryptu do listy wszystkich funkcji.' },
    chapters: [
      ['start', { en: 'first-script', pl: 'pierwszy-skrypt' }],
      ['recipes', { en: 'recipes', pl: 'przepisy' }],
      ['api', { en: 'functions', pl: 'funkcje' }],
    ],
  },
  {
    id: 'developer', title: { en: 'Developer handbook', pl: 'Podręcznik programisty' }, slug: { en: 'developer', pl: 'programista' },
    about: { en: 'Build PongoCAD, find your way in the code and send your first change.', pl: 'Zbuduj PongoCAD, poznaj jego kod i wyślij pierwszą zmianę.' },
    chapters: [
      ['build', { en: 'build-environment', pl: 'srodowisko-budowania' }],
      ['contributing', { en: 'contributing', pl: 'wspolpraca' }],
      ['code', { en: 'how-the-code-is-organized', pl: 'budowa-kodu' }],
      ['tests', { en: 'tests', pl: 'testy' }],
      ['formats', { en: 'file-formats', pl: 'formaty-plikow' }],
      ['packages', { en: 'installers-and-packages', pl: 'instalatory-i-paczki' }],
      ['decisions', { en: 'decisions', pl: 'decyzje' }],
    ],
  },
];

/** Pages made from the code of PongoCAD instead of a file of text. */
export const made: Record<string, { title: Both; description: Both }> = {
  'reference/commands': {
    title: { en: 'All commands', pl: 'Wszystkie polecenia' },
    description: { en: 'Every command of PongoCAD, step by step, with a search.', pl: 'Każde polecenie PongoCAD krok po kroku, z wyszukiwarką.' },
  },
  'reference/keys': {
    title: { en: 'Keyboard shortcuts', pl: 'Skróty klawiszowe' },
    description: { en: 'Keyboard shortcuts of PongoCAD.', pl: 'Skróty klawiszowe PongoCAD.' },
  },
  'python/api': {
    title: { en: 'List of functions', pl: 'Lista funkcji' },
    description: { en: 'All the functions and objects of the pongocad library.', pl: 'Wszystkie funkcje i obiekty biblioteki pongocad.' },
  },
  'developer/decisions': {
    title: { en: 'Decisions', pl: 'Decyzje' },
    description: { en: 'Why PongoCAD works the way it does: the list of decisions.', pl: 'Dlaczego PongoCAD działa tak, a nie inaczej: lista decyzji.' },
  },
};

export const chapterIds = sections.flatMap((s) => s.chapters.map(([id]) => `${s.id}/${id}`));

/** The address without the beginning of the site, such as "documentation/manual/layers". */
export function docPath(id: string, lang: Lang): string {
  const [section, chapter] = id.split('/');
  const found = sections.find((s) => s.id === section);
  const slug = found?.chapters.find(([one]) => one === chapter)?.[1];
  if (!found || !slug) throw new Error(`There is no chapter ${id}`);
  return `${lang === 'pl' ? 'pl/dokumentacja' : 'documentation'}/${found.slug[lang]}/${slug[lang]}`;
}
export const docUrl = (id: string, lang: Lang) => `${url('home', 'en')}${docPath(id, lang)}/`;
