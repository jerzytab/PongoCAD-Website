---
title: Zaznaczanie i edycja
description: Wybieranie obiektów, przesuwanie i kopiowanie, przycinanie, uchwyty i cofanie.
---
## Zaznaczanie

Możesz najpierw zaznaczyć, a potem uruchomić polecenie, albo odwrotnie.

- **Kliknięcie** dodaje obiekt, a <kbd>Shift</kbd> z kliknięciem go odejmuje.
- **Dwa kliknięcia obok obiektów** rysują okno. W prawo bierze to, co całe jest w środku, a w lewo także to, czego tylko dotyka.
- **Przeciąganie** z wciśniętym przyciskiem rysuje lasso o dowolnym kształcie. Kierunek działa tak samo.
- <kbd>Ctrl</kbd>+<kbd>A</kbd> zaznacza wszystko, a <kbd>Esc</kbd> odznacza.

W dużym rysunku {QSELECT} znajdzie obiekty według rodzaju, warstwy albo koloru, a {FILTER} według kilku warunków, na przykład okręgi o promieniu ponad 50.

## Przesuwanie, kopiowanie, powtarzanie

{MOVE}, {COPY}, {ROTATE}, {SCALE} i {MIRROR} działają podobnie: wybierz obiekty, naciśnij <kbd>Enter</kbd>, wskaż punkty. Punkt bazowy to ten, za który trzymasz obiekty, więc dobrze wybrać narożnik albo środek.

{ARRAY} powtarza obiekty w wierszach i kolumnach, dookoła punktu albo wzdłuż linii. {OFFSET} rysuje linię równoległą albo większy obrys w podanej odległości.

## Dopasowywanie linii

| Polecenie | Co robi |
| --- | --- |
| {TRIM} | obcina to, co wystaje poza przecięcie |
| {EXTEND} | wydłuża do najbliższego obiektu |
| {FILLET} | zaokrągla narożnik, a z promieniem 0 robi ostry |
| {CHAMFER} | ścina narożnik |
| {JOIN} | robi jeden obiekt z kilku |
| {BREAK} | robi przerwę |
| {STRETCH} | przesuwa część rysunku, a prowadzące do niej linie idą za nią |

Kilka fragmentów naraz {since:0.2}: w {TRIM} i {EXTEND} przytrzymaj przycisk myszy i przeciągnij przez wszystko, co ma zniknąć albo się wydłużyć.

## Uchwyty

Zaznaczony obiekt pokazuje niebieskie kwadraty. Kliknij jeden i przesuń go albo wpisz długość. To najszybszy sposób, żeby zmienić jedną linię albo promień okręgu.

## Właściwości

{PROPERTIES}, czyli <kbd>Ctrl</kbd>+<kbd>1</kbd>, otwiera panel ze wszystkim, co można zmienić w zaznaczonych obiektach: warstwą, kolorem, długością, tekstem. Zmiana dotyczy wszystkich naraz. {MATCHPROP} nadaje obiektom wygląd innego.

## Grupy

{GROUP} łączy obiekty, więc kliknięcie jednego zaznacza wszystkie. Zachowują swoje warstwy, a {UNGROUP} je rozdziela. Jeśli to samo powtarza się w rysunku wiele razy, zrób z tego [blok](doc:manual/blocks).

## Cofanie

<kbd>Ctrl</kbd>+<kbd>Z</kbd> cofa ostatni krok, a <kbd>Ctrl</kbd>+<kbd>Y</kbd> go przywraca. Cały skrypt to jeden krok.
