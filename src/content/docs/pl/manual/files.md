---
title: Pliki, DXF i DWG
description: Zapisywanie, wymiana rysunków z innymi programami i odzyskiwanie ich po awarii.
---
## Który format

| Format | Do czego |
| --- | --- |
| `.pongo` | Twoja praca. Zachowuje wszystko i zajmuje mało miejsca |
| `.dxf` | wymiana z AutoCAD-em i innymi programami |
| `.dwg` {since:0.2} | gdy ktoś prosi właśnie o DWG |
| `.pdf` | dla osób, które tylko oglądają albo drukują |

Oryginał trzymaj w `.pongo`, a DXF zapisuj tylko po to, żeby komuś go dać. DXF nie przechowuje wszystkiego, co potrafi PongoCAD.

## Pliki DWG

{since:0.2}

{OPEN} otwiera DWG jak każdy rysunek, a <kbd>Ctrl</kbd>+<kbd>S</kbd> zapisuje go z powrotem w tym samym pliku. Zanim program po raz pierwszy zastąpi cudzy plik, zostawia go obok z dopiskiem „ - oryginał” w nazwie.

- Zapis jest w formacie AutoCAD-a 2004, który otwierają też nowsze wersje.
- Bloki dynamiczne stają się zwykłymi, w obecnym wyglądzie, a wiązania znikają.
- Obiekty z nakładek takich jak Civil 3D i bryły 3D są pomijane. Program mówi, ile czego pominął.

Dlatego własną pracę trzymaj w `.pongo`, a DWG rób dla odbiorców poleceniem {EXPORTDWG}. Zapisuje ono kopię i zostawia Twój rysunek w jego pliku. Po zapisaniu program sam sprawdza, czy w kopii czegoś nie brakuje.

DWG można też dołączyć jako podkład ({XATTACH}) albo wstawić do rysunku ({IMPORT}).

### W wersji 0.1

PongoCAD 0.1 nie otwiera DWG. Poproś autora o DXF albo zamień plik w programie, który czyta DWG i zapisuje DXF, i otwórz wynik.

## DXF

{OPEN} otwiera DXF jak każdy rysunek. Jeśli części obiektów nie da się odczytać, program mówi, ilu i jakich. Przy zapisie pyta wtedy o nową nazwę, żeby nie uszkodzić oryginału.

{SAVEAS} zapisuje DXF w formacie AutoCAD-a 2007, który czytają też nowsze programy. {IMPORT} dodaje obiekty z innego pliku do otwartego rysunku.

Po otwarciu cudzego pliku sprawdź jedną znaną długość poleceniem {DIST}. Jeśli jest 1000 razy za mała albo za duża, autor używał innej jednostki: użyj {SCALE}.

## Wysyłanie rysunku

{ETRANSMIT} tworzy jeden plik `.zip` z rysunkiem, jego podkładami i obrazami, a jeśli chcesz, także z PDF, DXF i czcionkami.

Rysunek może zawierać dane osobowe: autora w oknie {DWGPROPS}, nazwiska właścicieli, adresy. Sprawdź to przed wysłaniem.

## Zapisywanie i odzyskiwanie

- <kbd>Ctrl</kbd>+<kbd>S</kbd> zapisuje. Przerwany zapis nie uszkodzi poprzedniej wersji.
- Program co kilka minut sam robi kopie niezapisanych rysunków. Jak często, ustawisz w oknie {OPTIONS}.
- Po awarii PongoCAD proponuje odzyskanie ich przy następnym uruchomieniu. {DRAWINGRECOVERY} pyta jeszcze raz.

Dawne wersje rysunku i porównywanie plików opisuje rozdział [Porównywanie i wersje](doc:manual/versions). {since:0.2}

> Wersja 0.1 jest młoda. Kopie ważnych rysunków trzymaj także w innym miejscu.

## Porządek w rysunku

{AUDIT} znajduje puste teksty, duplikaty i brakujące pliki. Znajduje też [przerwy w obrysach i nałożone linie](doc:manual/problems#kreskowanie-nie-znajduje-obszaru) {since:0.2}. {PURGE} usuwa nieużywane bloki, warstwy i style.
