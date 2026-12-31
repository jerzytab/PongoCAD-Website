import { getCollection, render, type CollectionEntry } from 'astro:content';
import { chapterIds, docUrl, made } from './docs';
import help from './help.json';
import { sinceMark } from './since';
import { github, langs, url, paths, type Lang, type PageId } from './site';

const names = new Map(help.commands.map((c) => [c.id, c.name]));

/** Turns the short marks of the chapters into links. A wrong one stops the build.
 *  {since:0.2}          which version brought it; in a paragraph of its own it says it in words
 *  {TRIM}               the command, by its name in the language of the page
 *  [text](doc:manual/layers), (page:download), (repo:docs/BUILDING.md), (repo:docs/adr/) */
function filled(html: string, lang: Lang, chapter: string): string {
  return html
    .split(/(<pre[\s\S]*?<\/pre>)/)
    .map((part, i) => i % 2 ? part : part
      .replace(/<p>\{since:([\d.]+)\}<\/p>/g, (_, version: string) => sinceMark(version, lang, true))
      .replace(/\{since:([\d.]+)\}/g, (_, version: string) => sinceMark(version, lang))
      .replace(/\{(-?[A-Z][A-Z0-9]+)\}/g, (_, id: string) => {
        const name = names.get(id);
        if (!name) throw new Error(`${chapter}: there is no command ${id}`);
        return `<a class="cmd" href="${docUrl('reference/commands', lang)}#${id.toLowerCase()}">${name[lang]}</a>`;
      })
      .replace(/href="(doc|page|repo):([^"#]*)(#[^"]*)?"/g, (_, kind: string, to: string, part = '') => {
        if (kind === 'repo') return `href="${github}/${to.endsWith('/') ? 'tree' : 'blob'}/main/${to.replace(/\/$/, '')}${part}"`;
        if (kind === 'page') {
          if (!(to in paths)) throw new Error(`${chapter}: there is no page ${to}`);
          return `href="${url(to as PageId, lang)}${part}"`;
        }
        return `href="${docUrl(to, lang)}${part}"`;
      })
      .replace(/<table>/g, '<div class="scroll"><table>').replace(/<\/table>/g, '</table></div>'))
    .join('');
}

export async function chapter(id: string, lang: Lang) {
  const entries = await getCollection('docs');
  const entry = entries.find((one) => one.id === `${lang}/${id}`) as CollectionEntry<'docs'> | undefined;
  if (!entry) throw new Error(`There is no file src/content/docs/${lang}/${id}.md`);
  const { headings } = await render(entry);
  return { ...entry.data, html: filled(entry.rendered!.html, lang, `${lang}/${id}`), headings: headings.filter((h) => h.depth === 2 || h.depth === 3) };
}

export async function chapterTitles(lang: Lang): Promise<Map<string, string>> {
  const entries = await getCollection('docs');
  for (const { id } of entries) {
    if (!langs.some((l) => chapterIds.some((one) => id === `${l}/${one}`))) throw new Error(`${id}.md is not in src/data/docs.ts`);
  }
  return new Map(chapterIds.map((id) => {
    const title = made[id]?.title[lang] ?? entries.find((one) => one.id === `${lang}/${id}`)?.data.title;
    if (!title) throw new Error(`There is no file src/content/docs/${lang}/${id}.md`);
    return [id, title];
  }));
}
