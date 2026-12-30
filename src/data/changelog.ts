import type { Lang } from './site';

type Text = Record<Lang, string>;
export interface Change { title: Text; text: Text }
export interface ChangeGroup { title: Text; changes: Change[] }
export interface ChangelogVersion {
  number: string;
  name: string;
  /** Date of the release; without it the version is still being made. */
  date?: string;
  intro: Text;
  groups: ChangeGroup[];
}

const added: Text = { pl: 'Nowe', en: 'New' };
const fixed: Text = { pl: 'Naprawione', en: 'Fixed' };

/** Newest first. 0.2 follows the branch development of the program, as of 2026-12-30. */
export const changelog: ChangelogVersion[] = [
  {
    number: '0.2',
    name: 'Aquaeductus',
    intro: {
      pl: 'Te zmiany są już w kodzie, ale nie ma ich jeszcze w wersji do pobrania. Lista będzie rosnąć.',
      en: 'These changes are already in the code, but not yet in a version to download. The list will grow.',
    },
    groups: [
      {
        title: added,
        changes: [
          { title: { pl: 'Przycinanie przez przeciągnięcie', en: 'Trimming by dragging' }, text: { pl: 'PRZETNIJ i WYDŁUŻ działają na wszystko, po czym przeciągniesz kursorem.', en: 'TRIM and EXTEND work on everything you drag the cursor across.' } },
          { title: { pl: 'Jedno pole wyszukiwania', en: 'One search field' }, text: { pl: 'Ctrl+Shift+K znajduje polecenia, warstwy, ustawienia i rysunki.', en: 'Ctrl+Shift+K finds commands, layers, settings and drawings.' } },
          { title: { pl: 'Zdrowie rysunku', en: 'Health of the drawing' }, text: { pl: 'SPRAWDŹ znajduje przerwy w obrysach, nakładające się obiekty i linie do połączenia. Naprawisz je pojedynczo albo wszystkie naraz.', en: 'AUDIT finds gaps in outlines, objects that overlap and lines to join. Repair them one by one or all at once.' } },
          { title: { pl: 'Porównywanie rysunków', en: 'Comparing drawings' }, text: { pl: 'PORÓWNAJ pokazuje kolorami, co doszło, zniknęło i się zmieniło. Każdą zmianę możesz przejąć albo zostawić.', en: 'COMPARE shows in colours what was added, removed and changed. Each change can be taken over or left.' } },
          { title: { pl: 'Historia wersji', en: 'History of versions' }, text: { pl: 'ZAPISZWERSJĘ zachowuje wersję z opisem w pliku obok rysunku, a HISTORIA pokazuje wszystkie w panelu.', en: 'SAVEVERSION keeps a version with a description in a file beside the drawing, and HISTORY shows them all in a panel.' } },
          { title: { pl: 'Praca z gitem', en: 'Working with git' }, text: { pl: 'Jeśli rysunek jest w repozytorium, COMMIT pokazuje zmiany, zapisuje je i wysyła na serwer.', en: 'If the drawing is in a repository, COMMIT shows the changes, commits them and sends them to a server.' } },
          { title: { pl: 'Własne dane obiektów', en: 'Own data of objects' }, text: { pl: 'Na przykład numer i właściciel działki. Można po nich filtrować i pokazywać je w tekstach i tabelach.', en: 'Such as the number and the owner of a plot. Filters, texts and tables can use them.' } },
          { title: { pl: 'PDF jako podkład', en: 'PDF as an underlay' }, text: { pl: 'DOŁĄCZPDF kładzie stronę pod rysunkiem w prawdziwym rozmiarze, a kursor trafia w jej linie.', en: 'PDFATTACH puts a page under the drawing in its real size, and the cursor snaps to its lines.' } },
        ],
      },
      {
        title: fixed,
        changes: [
          { title: { pl: 'Awaria przy pliku DXF', en: 'A crash with a DXF file' }, text: { pl: 'Punkt więzu, który wskazywał sam na siebie, nie zamyka już programu.', en: 'A constraint point that lies on itself no longer closes the program.' } },
        ],
      },
    ],
  },
  {
    number: '0.1',
    name: 'Prototypus',
    date: '2026-12-29',
    intro: {
      pl: 'Pierwsza publiczna wersja. Jak mówi nazwa, to prototyp: do wypróbowania, jeszcze nie do polegania na nim.',
      en: 'The first public version. As the name says, it is a prototype: made to be tried, not yet to be relied on.',
    },
    groups: [
      {
        title: { pl: 'Co potrafi', en: 'What it can do' },
        changes: [
          { title: { pl: 'Rysowanie', en: 'Drawing' }, text: { pl: 'Linie, polilinie, łuki, okręgi, elipsy, splajny, multilinie, kreskowania i gradienty, z długościami wpisywanymi przy kursorze.', en: 'Lines, polylines, arcs, circles, ellipses, splines, multilines, hatches and gradients, with lengths typed at the cursor.' } },
          { title: { pl: 'Opis', en: 'Description' }, text: { pl: 'Wymiary podążające za obiektami, odnośniki, formatowane teksty, tabele z formułami i pola.', en: 'Dimensions that follow objects, leaders, formatted texts, tables with formulas and fields.' } },
          { title: { pl: 'Więzy', en: 'Constraints' }, text: { pl: 'Równoległe zostaje równoległe, a wymiar może sterować kształtem.', en: 'Parallel stays parallel, and a dimension can drive the shape.' } },
          { title: { pl: 'Bloki i podkłady', en: 'Blocks and underlays' }, text: { pl: 'Atrybuty, zmienne rozmiary i wyglądy, inne rysunki i obrazy w tle, paczki symboli z Marketplace.', en: 'Attributes, adjustable sizes and looks, other drawings and images as a background, packages of symbols from the Marketplace.' } },
          { title: { pl: 'Druk i wymiana', en: 'Printing and exchange' }, text: { pl: 'Arkusze z widokami w różnych skalach, PDF oraz otwieranie i zapisywanie DXF.', en: 'Sheets with views in their own scales, PDF, and opening and saving DXF.' } },
          { title: { pl: 'Python i czat AI', en: 'Python and an AI chat' }, text: { pl: 'Własne polecenia w Pythonie 3.11 lub nowszym. Czat z własnym kluczem jest wyłączony, dopóki go nie włączysz.', en: 'Your own commands in Python 3.11 or newer. The chat, with your own key, is off until you turn it on.' } },
        ],
      },
    ],
  },
];
