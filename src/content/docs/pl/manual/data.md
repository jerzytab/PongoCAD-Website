---
title: Dane obiektów
description: Numer działki, średnica rury albo data przeglądu przy obiekcie, a z tego filtry i tabele.
---
{since:0.2}

## Kiedy się przydają

Działka to nie tylko obrys, lecz także numer, właściciel i powierzchnia. Rura ma średnicę i rok ułożenia. Takie informacje możesz trzymać przy samym obiekcie, zamiast dopisywać je obok.

Jeśli wartość ma być widoczna przy każdym symbolu, prościej użyć [atrybutu bloku](doc:manual/blocks#atrybuty).

## Zestaw pól

1. Wpisz {DATASETS} i naciśnij **Dodaj zestaw**. Nazwij go, na przykład `Działki`.
2. Dodaj pola i wybierz ich rodzaj:

| Rodzaj | Na przykład |
| --- | --- |
| Tekst | właściciel |
| Liczba | powierzchnia, średnica |
| Data | `2026-12-30`, zawsze rok-miesiąc-dzień |
| Lista | `rola; las; dom` |
| Tak lub nie | uzbrojona |

Zestaw należy do rysunku. Usunięcie pola usuwa jego wartości; program mówi, w ilu obiektach, a {UNDO} je przywraca.

## Wypełnianie

1. Zaznacz obiekty i otwórz {PROPERTIES}.
2. W części **Dane** wybierz **Dodaj zestaw**.
3. Wpisz wartości. Dla wielu zaznaczonych obiektów wpisujesz je naraz.

Obiekty [przejęte z mapy](doc:manual/maps#dane-działki-i-przejmowanie) mają swój zestaw od razu wypełniony.

## Szukanie

{FILTER} znajduje obiekty po danych: działki większe niż 1000, rury sprzed 1990 roku albo te, w których czegoś nie wypełniono.

## Pokazanie na rysunku

- {FIELD} wstawia tekst z wartością, na przykład numer w środku działki. Zmień dane, a tekst zmieni się sam.
- {DATAEXTRACTION} robi z zestawu tabelę, po jednym wierszu na obiekt. Zaznacz **Z długościami i polami z rysunku**, żeby porównać wpisane wartości ze zmierzonymi. Tabela nie zmienia się razem z danymi, więc zrób ją na końcu.

## Wymiana z innymi

Dane zapisują się w `.pongo` i `.dxf`. Do QGIS przenosi je {MAPEXPORT}.

> Numery i nazwiska właścicieli to dane osobowe. Zanim wyślesz rysunek, sprawdź, czy odbiorca powinien je dostać.
