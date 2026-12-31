import { changelog } from './changelog';
import { url, type Lang } from './site';

/** A version is out when the changelog gives it a date. */
export function isOut(version: string): boolean {
  const found = changelog.find((v) => v.number === version);
  if (!found) throw new Error(`src/data/changelog.ts has no version ${version}`);
  return !!found.date;
}

/** Says in which version something came. In a line it is the number alone, with the words in the hint. */
export function sinceMark(version: string, lang: Lang, inWords = false): string {
  const words = lang === 'pl'
    ? isOut(version) ? `Od wersji ${version}` : `Nowość wersji ${version}, której nie ma jeszcze do pobrania`
    : isOut(version) ? `Since version ${version}` : `New in version ${version}, which cannot be downloaded yet`;
  return inWords ? `<p class="since"><a href="${url('changelog', lang)}">${words}</a></p>` : `<span class="since" title="${words}">${version}</span>`;
}
