export type Lang = 'pl' | 'en';
export type PageId = 'home' | 'download' | 'start' | 'roadmap' | 'community';

export const langs: Lang[] = ['pl', 'en'];

/** Polish is the default language and lives at the root; English lives under /en/. */
export const paths: Record<PageId, Record<Lang, string>> = {
  home: { pl: '', en: 'en' },
  download: { pl: 'pobierz', en: 'en/download' },
  start: { pl: 'pierwsze-kroki', en: 'en/first-steps' },
  roadmap: { pl: 'plan-rozwoju', en: 'en/roadmap' },
  community: { pl: 'spolecznosc', en: 'en/community' },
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

export const nav: Record<Lang, { page: PageId; label: string }[]> = {
  pl: [
    { page: 'start', label: 'Pierwsze kroki' },
    { page: 'roadmap', label: 'Plan rozwoju' },
    { page: 'community', label: 'Społeczność' },
  ],
  en: [
    { page: 'start', label: 'First steps' },
    { page: 'roadmap', label: 'Roadmap' },
    { page: 'community', label: 'Community' },
  ],
};
