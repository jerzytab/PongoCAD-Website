export type Lang = 'pl' | 'en';
export type PageId = 'home' | 'overview' | 'changelog' | 'download' | 'start' | 'docs' | 'roadmap' | 'community';

export const langs: Lang[] = ['en', 'pl'];
export const languageNames: Record<Lang, string> = { en: 'English', pl: 'Polski' };

/** English is the default language and lives at the root; Polish lives under /pl/. */
export const paths: Record<PageId, Record<Lang, string>> = {
  home: { en: '', pl: 'pl' },
  overview: { en: 'overview', pl: 'pl/w-skrocie' },
  changelog: { en: 'changelog', pl: 'pl/dziennik-zmian' },
  download: { en: 'download', pl: 'pl/pobierz' },
  start: { en: 'first-steps', pl: 'pl/pierwsze-kroki' },
  docs: { en: 'documentation', pl: 'pl/dokumentacja' },
  roadmap: { en: 'roadmap', pl: 'pl/plan-rozwoju' },
  community: { en: 'community', pl: 'pl/spolecznosc' },
};

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const asset = (file: string) => `${base}/${file}`;
export const url = (page: PageId, lang: Lang) => {
  const path = paths[page][lang];
  return path ? `${base}/${path}/` : `${base}/`;
};

export const github = 'https://github.com/jerzytab/PongoCAD';
export const gitea = 'https://gitea.jerzytab.pl/jerzytab/PongoCAD';
export const marketplace = 'https://gitea.jerzytab.pl/jerzytab/PongoCAD-Marketplace';
export const websiteRepo = 'https://gitea.jerzytab.pl/jerzytab/PongoCAD-Website';
export const doc = (file: string) => `${github}/blob/main/${file}`;

export const labels: Record<Exclude<PageId, 'home'>, Record<Lang, string>> = {
  overview: { pl: 'PongoCAD w skrócie', en: 'PongoCAD in brief' },
  changelog: { pl: 'Dziennik zmian', en: 'Changelog' },
  download: { pl: 'Pobierz', en: 'Download' },
  start: { pl: 'Pierwsze kroki', en: 'First steps' },
  docs: { pl: 'Dokumentacja', en: 'Documentation' },
  roadmap: { pl: 'Plan rozwoju', en: 'Roadmap' },
  community: { pl: 'Społeczność', en: 'Community' },
};

export interface NavLink { href: string; label: string; current?: boolean }
export interface NavGroup { label: string; links: NavLink[] }

export const featuresUrl = (lang: Lang) => `${url('home', lang)}#${lang === 'pl' ? 'mozliwosci' : 'features'}`;

/** The menu at the top: links, and groups that open. */
export function menu(lang: Lang, current?: PageId): (NavLink | NavGroup)[] {
  const link = (page: Exclude<PageId, 'home'>): NavLink => ({ href: url(page, lang), label: labels[page][lang], current: page === current });
  return [
    {
      label: 'Program',
      links: [
        link('overview'),
        { href: featuresUrl(lang), label: lang === 'pl' ? 'Możliwości' : 'Features' },
        link('changelog'),
        link('roadmap'),
      ],
    },
    link('start'),
    link('docs'),
    link('community'),
  ];
}
