---
title: Pliki, DXF i DWG
description: Zapisywanie, wymiana rysunków z innymi programami i odzyskiwanie ich po awarii.
---
## Który format

| Format | Do czego |
| --- | --- |
| `.pongo` | Twoja praca. Zachowuje wszystko i zajmuje mało miejsca |
| `.dxf` | wymiana z AutoCAD-em i innymi programami |
| `.pdf` | dla osób, które tylko oglądają albo drukują |

Oryginał trzymaj w `.pongo`, a DXF zapisuj tylko po to, żeby komuś go dać. DXF nie przechowuje wszystkiego, co potrafi PongoCAD.

## Pliki DWG

PongoCAD 0.1 nie otwiera DWG. Poproś autora o DXF albo zamień plik w programie, który czyta DWG i zapisuje DXF, i otwórz wynik. Obsługa DWG jest planowana, zobacz [plan rozwoju](page:roadmap).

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

> Wersja 0.1 jest młoda. Kopie ważnych rysunków trzymaj także w innym miejscu.

## Porządek w rysunku

{AUDIT} znajduje puste teksty, duplikaty i brakujące pliki. {PURGE} usuwa nieużywane bloki, warstwy i style.
