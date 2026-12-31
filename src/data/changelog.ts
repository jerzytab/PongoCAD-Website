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

/** Newest first. 0.2 follows the branch development of the program, as of 2026-12-31. */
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
          { title: { pl: 'Pliki DWG', en: 'DWG files' }, text: { pl: 'Otwierasz je jak każdy rysunek i zapisujesz z powrotem w formacie AutoCAD-a 2004. Cudzy oryginał zostaje obok.', en: 'They open like any drawing and are saved back in the format of AutoCAD 2004. The original from somebody else is kept beside.' } },
          { title: { pl: 'Mapy pod rysunkiem', en: 'Maps under the drawing' }, text: { pl: 'Z plików GeoPackage, SHP, GML i GeoJSON, z projektów QGIS albo z internetu, na przykład z Geoportalu. Można do nich przyciągać i pytać o dane.', en: 'From GeoPackage, SHP, GML and GeoJSON files, from QGIS projects or from the internet. You can snap to them and ask for their data.' } },
          { title: { pl: 'Układy współrzędnych', en: 'Coordinate systems' }, text: { pl: 'UKŁADMAPY mówi, gdzie na Ziemi leży rysunek, a PRZELICZMAPĘ przenosi go na przykład z PL-1992 na PL-2000.', en: 'MAPSYSTEM tells where on Earth the drawing lies, and MAPCONVERT moves it to another system.' } },
          { title: { pl: 'Działka po numerze', en: 'A plot by its number' }, text: { pl: 'ZNAJDŹDZIAŁKĘ znajduje w Polsce działkę i rysuje jej granice.', en: 'MAPPLOT finds a plot in Poland and draws its outline.' } },
          { title: { pl: 'Eksport do QGIS', en: 'Export to QGIS' }, text: { pl: 'EKSPORTUJMAPĘ zapisuje obiekty rysunku razem z danymi jako mapę.', en: 'MAPEXPORT saves objects of the drawing with their data as a map.' } },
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
