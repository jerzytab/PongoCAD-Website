// What the search of the documentation looks through: every part of a chapter, every command and function.
import type { APIRoute } from 'astro';
import api from '../data/api.json';
import { chapterIds, docUrl, made } from '../data/docs';
import { chapter, chapterTitles } from '../data/docs-text';
import help from '../data/help.json';
import { isOut } from '../data/since';
import { langs, type Lang } from '../data/site';

export const getStaticPaths = () => langs.map((lang) => ({ params: { lang } }));

const plain = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as Lang;
  const titles = await chapterTitles(lang);
  const found: { title: string; where: string; text: string; href: string; names?: string }[] = [];
  for (const c of help.commands) {
    found.push({
      title: c.name[lang], where: titles.get('reference/commands')! + (isOut(c.since) ? '' : ` · ${c.since}`), text: c.about[lang].replace(/\{(-?[A-Z0-9]+)\}/g, '$1'),
      href: `${docUrl('reference/commands', lang)}#${c.id.toLowerCase()}`,
      names: [c.name.pl, c.name.en, c.short.pl, c.short.en, ...c.others.pl, ...c.others.en].filter(Boolean).join(' '),
    });
  }
  for (const id of chapterIds.filter((one) => !made[one])) {
    const { html: whole, title, description } = await chapter(id, lang);
    const html = whole.replace(/<(p|span) class="since"[\s\S]*?<\/\1>/g, '');
    const [, ...parts] = html.split(/<h2 id="([^"]+)">/);
    found.push({ title, where: '', text: description, href: docUrl(id, lang) });
    for (let i = 0; i < parts.length; i += 2) {
      const [heading, text] = parts[i + 1]!.split('</h2>');
      found.push({ title: plain(heading!), where: title, text: plain(text!), href: `${docUrl(id, lang)}#${parts[i]}` });
    }
  }
  for (const item of api.flatMap((group) => group.items)) {
    found.push({ title: item.name, where: titles.get('python/api')!, text: item.code, href: `${docUrl('python/api', lang)}#${item.name}`, names: item.name });
  }
  return new Response(JSON.stringify(found), { headers: { 'Content-Type': 'application/json' } });
};
