---
title: Rozwiązywanie problemów
description: Najczęstsze niespodzianki i co z nimi zrobić.
---
## Nie widzę rysunku

Wpisz {ZOOMEXTENTS}. Jeśli ekran nadal jest pusty, włącz wszystkie warstwy poleceniami {LAYON} i {LAYTHW}. Jeśli rysunek zmalał do kropki, coś leży bardzo daleko: zaznacz to oknem i usuń.

## Polecenie nic nie robi

Spójrz na linię poleceń. Program pewnie czeka na punkt, liczbę albo wybór obiektów. <kbd>Enter</kbd> kończy wybieranie obiektów, <kbd>Esc</kbd> anuluje, a <kbd>F1</kbd> objaśnia.

Nie ma konsoli? Przywrócą ją klawisze <kbd>Ctrl</kbd>+<kbd>9</kbd>.

## Program nie zna polecenia

Nazwy zależą od języka programu: polskie {TRIM} po angielsku nazywa się inaczej. Wpisz angielską nazwę z podkreśleniem, `_TRIM`, albo znajdź polecenie na [liście](doc:reference/commands).

## Nie mogę zaznaczyć albo usunąć obiektu

Jego warstwa może być zablokowana: użyj {LAYULK} i kliknij obiekt. Jeśli kliknięcie zaznacza cały zestaw, to grupa albo blok. Wyłącz zaznaczanie grup poleceniem {PICKSTYLE} albo kliknij blok dwukrotnie, żeby go edytować.

## Kursor skacze

Działa przyciąganie. Wyłącz przyciąganie do obiektów klawiszem <kbd>F3</kbd> albo skok klawiszem <kbd>F9</kbd>.

## Linie idą tylko poziomo i pionowo

Włączone jest orto. Wyłącz je klawiszem <kbd>F8</kbd>.

## Kreskowanie nie znajduje obszaru

W obrysie jest przerwa. Zobacz [Kreskowanie](doc:manual/texts#kreskowanie).

Przerwy znajduje {AUDIT} {since:0.2}. Ustaw największą przerwę, która jest błędem, kliknij problem, żeby go zobaczyć, i naciśnij **Napraw zaznaczone**. To samo okno pokazuje linie nałożone na siebie i takie, które mogą być jednym obiektem.

## Nie widać wymiarów albo tekstów

Są za małe w stosunku do rysunku. Zobacz [Za małe albo za duże](doc:manual/dimensions#za-małe-albo-za-duże).

## Linia przerywana wygląda na ciągłą

Kreski są za krótkie albo za długie w stosunku do rysunku. Zmień je wszystkie poleceniem {LTSCALE}. W rzucie rysowanym w milimetrach spróbuj 10, potem 20 albo 50.

## Wydruk ma złą skalę

Sprawdź skalę widoku w panelu {PROPERTIES} i wybierz „rzeczywisty rozmiar” w oknie drukarki.

## Nie widać mapy

{since:0.2}

Sprawdź po kolei:

- czy warstwa ma ptaszka w panelu {MAP}, a polecenie {MAPZOOM} ją pokazuje,
- czy [układ współrzędnych](doc:manual/maps#układ-współrzędnych) i jednostka rysunku są właściwe,
- czy obszar projektu nie leży gdzie indziej: {MAPAREA} i <kbd>Enter</kbd> przywracają całe mapy,
- przy mapie z internetu: czy jest połączenie i czy serwer ma Twoją zgodę.

## Skrypty nie działają

PongoCAD potrzebuje Pythona 3.11 lub nowszego zainstalowanego na komputerze. Jeśli go masz, a program go nie znajduje, wskaż go w oknie {OPTIONS}, w dziale **Skrypty**. Zobacz [Pierwszy skrypt](doc:python/start).

## Nadal jest źle

[Zgłoś problem](https://github.com/jerzytab/PongoCAD/issues), także poleceniem {REPORTBUG}. Napisz, co robisz, co się dzieje i co powinno się stać, i dodaj mały rysunek, który to pokazuje. Najpierw usuń z niego dane osobowe. Problem z bezpieczeństwem zgłasza się [inaczej](repo:SECURITY.md).
