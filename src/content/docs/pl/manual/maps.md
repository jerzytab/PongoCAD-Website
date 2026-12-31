---
title: Mapy i działki
description: Mapa pod rysunkiem, z pliku, z QGIS albo z internetu, i działka znaleziona po numerze.
---
{since:0.2}

## Jak to działa

Mapa leży **pod** rysunkiem, jak podkład. Widać ją, można przyciągać do niej punkty i pytać o dane działki, ale nie da się jej przypadkiem zmienić. To, co jest potrzebne w rysunku, przejmujesz jako zwykłe obiekty.

Wszystko jest w menu **Mapa** i w panelu, który otwiera {MAP}. Ptaszek na liście pokazuje albo ukrywa warstwę.

## Układ współrzędnych

Program musi wiedzieć, w jakim miejscu na Ziemi leży rysunek. {MAPSYSTEM} ustawia układ, na przykład PL-2000 z właściwą strefą albo PL-1992, i jednostkę rysunku.

- **Pusty rysunek** sam przejmuje układ pierwszej mapy i metry.
- **Gotowy rysunek** wymaga wybrania układu. Zapytaj geodetę albo sprawdź opis mapy. Program ostrzega, gdy obiekty leżą poza obszarem wybranego układu.

{MAPSYSTEM} tylko mówi, w jakim układzie jest rysunek, i niczego nie przesuwa. Na inny układ przelicza go {MAPCONVERT}.

> Przeliczenie starych układów, takich jak PL-1965, ma dokładność około metra. Program podaje ją po przeliczeniu. Do prac geodezyjnych to za mało.

## Działka po numerze

1. Wpisz {MAPPLOT}.
2. Podaj obręb i numer, na przykład `Krzewina 134`, albo cały identyfikator działki.
3. Wybierz działkę z listy i naciśnij **Dodaj do rysunku**. Dostaniesz jej granice razem z danymi.

**Tylko pokaż miejsce** przenosi tam widok, ale niczego nie rysuje. Wyszukiwanie działa dla działek w Polsce.

## Mapa z internetu

1. Wpisz {MAPSERVICE}.
2. Wybierz mapę z listy albo wpisz adres usługi WMS, WMTS lub WFS.
3. Naciśnij **Połącz** i zaznacz warstwy.

| Z listy | Do czego |
| --- | --- |
| Geoportal: ortofotomapa Polski | zdjęcia lotnicze w tle |
| Geoportal: działki i budynki w Polsce | obraz do oglądania i druku |
| Geoportal: działki i budynki z danymi (WFS) | obiekty z numerami, do których można przyciągać |
| Geoportal: mapa podkładowa Polski | mapa ogólna |

Mapa pobiera się dla oglądanego miejsca, więc bez internetu jej nie będzie. Jeśli zasłania rysunek, użyj **Wygaszenie...** w panelu. Gdy przy liczbie obiektów jest plus, przybliż widok, bo widać tylko część.

Serwer widzi Twój adres IP i oglądane miejsca, ale nie rysunek. Program łączy się tylko z serwerami, na które się zgodzisz. Czy mapę wolno drukować i udostępniać, mówią warunki korzystania z usługi.

## Mapa z pliku

{MAPADD} wkłada pod rysunek pliki GeoPackage, SHP, GML i GeoJSON, a także cały projekt QGIS z kolejnością i kolorami warstw. W pliku GML z ewidencji gruntów działki, budynki i punkty graniczne są osobnymi warstwami do wyboru.

Duży plik? Zaznacz najpierw obszar projektu poleceniem {MAPAREA}. Spoza niego nic nie jest wczytywane.

Rysunek pamięta tylko, gdzie leżą pliki. Wysyłaj go razem z nimi poleceniem {ETRANSMIT}.

## Dane działki i przejmowanie

- {MAPIDENTIFY} pokazuje dane klikniętego obiektu, na przykład numer działki.
- {MAPTAKE} robi z obiektów w oknie zwykłe obiekty rysunku, na warstwie o nazwie mapy.
- Przycisk **Przejmij ten obiekt do rysunku** w panelu przejmuje tylko ten jeden.

Przejęte obiekty zachowują dane. Co z nimi dalej zrobić, mówi rozdział [Dane obiektów](doc:manual/data).

## Praca z QGIS

{MAPEXPORT} zapisuje zaznaczone obiekty, albo wszystkie widoczne, jako mapę. Dla QGIS wybierz **GeoPackage**. SHP skraca nazwy pól do 10 znaków, a GeoJSON jest zawsze w stopniach.

- Zamknięte linie stają się obszarami, a teksty i bloki punktami z danymi.
- Wymiary, tabele i obrazy są pomijane.
- Eksport zastępuje cały plik, więc nie zapisuj go na mapie, którą chcesz zachować.

Gdy ktoś zmieni plik mapy w QGIS, PongoCAD po powrocie do okna zapyta, czy wczytać go ponownie.

## Przykład: dom na działce

1. Zacznij nowy rysunek i dodaj działkę poleceniem {MAPPLOT}. Pusty rysunek dostanie układ PL-1992; jeśli potrzebujesz PL-2000, ustaw go wcześniej poleceniem {MAPSYSTEM}.
2. Podłóż ortofotomapę poleceniem {MAPSERVICE}.
3. Narysuj linię zabudowy poleceniem {OFFSET} od granicy działki. Jednostką jest metr, więc 4 metry to `4`.
4. Narysuj budynek i zwymiaruj jego odległość od granicy.
5. Zrób arkusz w skali, na przykład 1:500. Mapa wydrukuje się razem z rysunkiem.

Taki rysunek pomaga planować, ale nie zastępuje mapy do celów projektowych od geodety.
