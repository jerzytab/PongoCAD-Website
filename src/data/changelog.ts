import type { Lang } from './site';

type Text = Record<Lang, string>;
/** What was added, named by the thing itself ("Support for GIS"), and below it exactly what came. */
export interface ChangeTopic { title: Text; items: Text[] }
export interface ChangelogVersion {
  number: string;
  name: string;
  /** Date of the release; without it the version is still being made. */
  date?: string;
  intro: Text;
  /** The most important first: the home page shows the first three. */
  topics: ChangeTopic[];
}

const topic = (pl: string, en: string, ...items: [pl: string, en: string][]): ChangeTopic => ({
  title: { pl, en }, items: items.map(([a, b]) => ({ pl: a, en: b })),
});

/** Newest first. 0.2 follows the branch development of the program, as of 2027-01-01 (c2c29bf). */
export const changelog: ChangelogVersion[] = [
  {
    number: '0.2',
    name: 'Aquaeductus',
    intro: {
      pl: 'Te zmiany są już w kodzie, ale nie ma ich jeszcze w wersji do pobrania.',
      en: 'These changes are already in the code, but not yet in a version to download.',
    },
    topics: [
      topic('Wsparcie dla GIS', 'Support for GIS',
        ['Mapy pod rysunkiem z plików GeoPackage, SHP, GML i GeoJSON', 'Maps under the drawing from GeoPackage, SHP, GML and GeoJSON files'],
        ['Wczytywanie projektów QGIS z kolejnością i kolorami warstw', 'Reading QGIS projects with the order and colors of their layers'],
        ['Mapy z internetu: WMS, WMTS i WFS, z gotową listą usług Geoportalu', 'Maps from the internet: WMS, WMTS and WFS, with a list of the services of the Polish Geoportal'],
        ['Układy współrzędnych z listy EPSG i przeliczanie rysunku między nimi', 'Coordinate systems from the EPSG list, and converting a drawing between them'],
        ['Wyszukiwanie działek w Polsce po numerze', 'Finding plots in Poland by their numbers'],
        ['Przyciąganie do map, odczyt danych obiektów i przejmowanie ich do rysunku', 'Snapping to maps, reading the data of their objects and taking them into the drawing'],
        ['Eksport rysunku do GeoPackage, SHP i GeoJSON', 'Exporting a drawing to GeoPackage, SHP and GeoJSON']),
      topic('Wsparcie dla systemu kontroli wersji', 'Support for version control',
        ['Panel zmian od ostatniego commita, z podglądem różnic na rysunku', 'A panel with the changes since the last commit, shown over the drawing'],
        ['Tworzenie repozytorium git, commity i wypychanie ich na serwer', 'Creating a git repository, committing and pushing to a server'],
        ['Historia całego repozytorium i pojedynczego pliku', 'The history of the whole repository and of a single file'],
        ['Gałęzie: tworzenie, przełączanie i łączenie', 'Branches: creating, switching and merging'],
        ['Łączenie rysunków i skryptów, z pytaniami tam, gdzie zmiany się wykluczają', 'Merging drawings and scripts, with questions where the changes clash'],
        ['Cofanie zmian w plikach i różnice dwóch wersji obok siebie', 'Rolling files back, and two versions side by side']),
      topic('Wsparcie dla plików DWG', 'Support for DWG files',
        ['Otwieranie, dołączanie i wstawianie rysunków DWG', 'Opening, attaching and inserting DWG drawings'],
        ['Zapis w formacie AutoCAD-a 2004', 'Saving in the format of AutoCAD 2004'],
        ['Zachowanie oryginału obok przed pierwszym zapisem', 'Keeping the original beside before it is first replaced'],
        ['Sprawdzanie zapisanego pliku i lista tego, czego w nim brakuje', 'Checking the saved file and listing what it lacks']),
      topic('Wsparcie dla AutoLISP', 'Support for AutoLISP',
        ['Uruchamianie plików .lsp i wyrażeń wpisanych w linii poleceń', 'Running .lsp files and expressions typed in the command line'],
        ['Polecenia przez (command ...), pytania do użytkownika i zmienne systemowe', 'Commands through (command ...), questions to the user and system variables'],
        ['Odczyt, wybieranie, tworzenie i zmiana obiektów: entget, ssget, entmake, entmod', 'Reading, selecting, making and changing objects: entget, ssget, entmake, entmod'],
        ['Pomiary krzywych funkcjami vlax-curve', 'Measuring curves with the vlax-curve functions']),
      topic('Edytor skryptów', 'Script editor',
        ['Skrypty w AutoLISP i Pythonie w zakładkach obok rysunków', 'Scripts in AutoLISP and Python in tabs beside the drawings'],
        ['Kolorowanie składni, wyszukiwanie i zaznaczanie par nawiasów', 'Colored syntax, searching and matching brackets'],
        ['Uruchamianie klawiszem F5 i przejście do wiersza z błędem', 'Running with F5 and going to the line of an error'],
        ['Oznaczanie wierszy zmienionych od ostatniego commita', 'Marks at the lines changed since the last commit'],
        ['Wbudowany terminal', 'A built-in terminal']),
      topic('Makra', 'Macros',
        ['Seria poleceń pod jedną nazwą, z własnym skrótem klawiszowym', 'A series of commands under one name, with its own shortcut'],
        ['Miejsca, w których makro czeka na punkt, obiekt albo wartość', 'Places where a macro waits for a point, an object or a value'],
        ['Otwieranie makra w edytorze jako programu w AutoLISP', 'Opening a macro in the editor as a program in AutoLISP']),
      topic('Podkłady PDF', 'PDF underlays',
        ['Dołączanie wybranej strony w skali, także odczytanej z rysunku', 'Attaching a chosen page to scale, also to the one read from it'],
        ['Przyciąganie do linii na stronie', 'Snapping to the lines of a page'],
        ['Przycinanie, dopasowanie do punktów i wydruk', 'Clipping, fitting to points and printing']),
      topic('Dane obiektów', 'Data of objects',
        ['Własne zestawy pól: tekst, liczba, data, lista, tak lub nie', 'Own sets of fields: text, number, date, list, yes or no'],
        ['Wypełnianie dla wielu obiektów naraz', 'Filling in for many objects at once'],
        ['Filtrowanie, pola w tekstach i zestawienia w tabelach', 'Filters, fields in texts and lists in tables'],
        ['Zapis w plikach .pongo i .dxf', 'Saving in .pongo and .dxf files']),
      topic('Porównywanie i wersje rysunków', 'Comparing and versions of drawings',
        ['Różnice dwóch rysunków w kolorach i na liście', 'Differences of two drawings in colors and on a list'],
        ['Przyjmowanie wybranych zmian z drugiego pliku', 'Taking over chosen changes from the other file'],
        ['Wersje z opisem zapisywane obok rysunku, bez gita', 'Versions with descriptions saved beside the drawing, without git']),
      topic('Kontrola rysunku', 'Checking a drawing',
        ['Wykrywanie przerw w obrysach, nałożonych linii i linii do połączenia', 'Finding gaps in outlines, overlapping lines and lines to join'],
        ['Naprawa pojedynczych problemów, całego rodzaju albo wszystkich', 'Repairing single problems, a whole kind or all of them']),
      topic('Wyszukiwanie w całym programie', 'Searching the whole program',
        ['Jedno pole dla poleceń, warstw, ustawień i ostatnich rysunków: Ctrl+Shift+K', 'One field for commands, layers, settings and recent drawings: Ctrl+Shift+K']),
      topic('Przycinanie i wydłużanie przez przeciągnięcie', 'Trimming and extending by dragging',
        ['PRZETNIJ i WYDŁUŻ działają na wszystkie obiekty na drodze kursora', 'TRIM and EXTEND work on all the objects in the way of the cursor']),
      topic('Poprawki błędów', 'Repairs',
        ['Awaria przy pliku DXF, w którym punkt wiązania wskazywał sam na siebie', 'A crash with a DXF file in which a constraint point lay on itself'],
        ['Zawieszenie przy uszkodzonych regionach w pliku DXF', 'A hang with damaged regions in a DXF file']),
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
    topics: [
      topic('Rysowanie i edycja 2D', '2D drawing and editing',
        ['Linie, polilinie, łuki, okręgi, elipsy, splajny i multilinie', 'Lines, polylines, arcs, circles, ellipses, splines and multilines'],
        ['Kreskowania i gradienty', 'Hatches and gradients'],
        ['Przyciąganie do obiektów i wartości wpisywane przy kursorze', 'Object snap and values typed at the cursor'],
        ['Warstwy, grupy i zapisane widoki', 'Layers, groups and saved views']),
      topic('Wymiary i opisy', 'Dimensions and descriptions',
        ['Wymiary podążające za obiektami i odnośniki', 'Dimensions that follow objects, and leaders'],
        ['Teksty z formatowaniem i pola', 'Formatted texts and fields'],
        ['Tabele z formułami', 'Tables with formulas']),
      topic('Wiązania', 'Constraints',
        ['Geometryczne, na przykład równoległość', 'Geometric, such as parallel'],
        ['Wymiarowe, z parametrami i formułami', 'Dimensional, with parameters and formulas']),
      topic('Bloki i podkłady', 'Blocks and underlays',
        ['Bloki z atrybutami, zmiennymi rozmiarami i wyglądami', 'Blocks with attributes, adjustable sizes and looks'],
        ['Inne rysunki i obrazy jako podkład', 'Other drawings and images as underlays'],
        ['Paczki symboli z Marketplace', 'Packages of symbols from the Marketplace']),
      topic('Arkusze i wydruk', 'Sheets and printing',
        ['Arkusze z widokami w różnych skalach', 'Sheets with views in their own scales'],
        ['Drukowanie i eksport do PDF', 'Printing and exporting to PDF']),
      topic('Wsparcie dla plików DXF', 'Support for DXF files',
        ['Otwieranie, zapis i wstawianie rysunków DXF', 'Opening, saving and inserting DXF drawings']),
      topic('Skrypty w Pythonie', 'Python scripts',
        ['Własne polecenia w Pythonie 3.11 lub nowszym', 'Own commands in Python 3.11 or newer']),
      topic('Czat AI', 'AI chat',
        ['Claude, Gemini, OpenAI i Ollama, z własnym kluczem', 'Claude, Gemini, OpenAI and Ollama, with your own key'],
        ['Wyłączony, dopóki nie zostanie włączony w ustawieniach', 'Off until it is turned on in the settings']),
    ],
  },
];
