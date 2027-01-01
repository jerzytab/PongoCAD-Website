---
title: Porównywanie i wersje
description: Co się zmieniło między dwoma rysunkami i jak wrócić do dawnej wersji.
---
{since:0.2}

## Porównanie dwóch plików

Rysunek wrócił od kogoś innego i nie wiadomo, co w nim zmieniono? Otwórz swój, wpisz {COMPARE} i wybierz drugi plik, `.pongo` albo `.dxf`.

| Kolor | Znaczenie |
| --- | --- |
| zielony | dodane |
| czerwony | usunięte |
| pomarańczowy | zmienione, a dawny kształt linią przerywaną |

Kliknij różnicę na liście, żeby zobaczyć ją na rysunku. **Przyjmij zaznaczone** wprowadza ją u Ciebie, a reszta zostaje bez zmian. {UNDO} cofa wszystko, co zostało przyjęte.

Jeśli kolory wydają się odwrócone, wskaż w oknie, czy tamten plik jest nowszy, czy starszy.

> Różne właściwości warstw i zawartość bloków program tylko wymienia, bez przejmowania. W plikach z innych programów przesunięty obiekt może być pokazany jako usunięty i dodany.

## Wersje rysunku

Zamiast plików `plan2`, `plan_final` i `plan_final_nowy` zapisuj wersje:

1. Wpisz {SAVEVERSION} przed większą zmianą.
2. Napisz, co jest w tej wersji, na przykład „przed przesunięciem okien”.

To nie zapisuje samego rysunku. Do tego nadal służy <kbd>Ctrl</kbd>+<kbd>S</kbd>.

Wersje są w jednym pliku obok rysunku, na przykład `plan.pongohistory`. Gdy przenosisz rysunek albo zmieniasz jego nazwę, zrób to samo z tym plikiem. Wysyłając rysunek, możesz go pominąć.

## Powrót do dawnej wersji

{HISTORY} otwiera panel z listą wersji. Jeśli rysunek leży w repozytorium git, naciśnij najpierw **Tylko ten plik**.

- **Kliknięcie** pokazuje, co zmieniła dana wersja.
- **Dwukrotne kliknięcie** porównuje ją z rysunkiem. Przywrócisz z niej to, co wybierzesz.
- **Otwórz jako kopię** pokazuje całą dawną wersję w nowej zakładce, bez zmieniania rysunku.
- **Dwie wersje** zaznaczone z klawiszem <kbd>Ctrl</kbd> można porównać ze sobą.

## Git

Commity, gałęzie i wysyłanie na serwer mają [osobny rozdział](doc:manual/git).
