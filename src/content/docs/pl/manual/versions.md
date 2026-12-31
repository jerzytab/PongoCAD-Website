---
title: Porównywanie i wersje
description: Co się zmieniło między dwoma rysunkami, zapisane wersje i praca z gitem.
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

{HISTORY} otwiera panel z listą wersji.

- **Kliknięcie** pokazuje, co zmieniła dana wersja.
- **Dwukrotne kliknięcie** porównuje ją z rysunkiem. Przywrócisz z niej to, co wybierzesz.
- **Otwórz jako kopię** pokazuje całą dawną wersję w nowej zakładce, bez zmieniania rysunku.
- **Dwie wersje** zaznaczone z klawiszem <kbd>Ctrl</kbd> można porównać ze sobą.

## Git

Git to program, który trzyma historię całego folderu i pozwala wysłać ją na serwer. Jeśli go nie znasz, wystarczą wersje opisane wyżej.

{COMMIT} otwiera panel z plikami zmienionymi od ostatniego commita:

1. Kliknij rysunek, żeby zobaczyć, co się w nim zmieniło.
2. Zaznacz pliki. Zmienione rysunki są zaznaczone od razu, a pozostałe pliki nie.
3. Napisz, co się zmieniło, i naciśnij **Commit** albo **Commit i wyślij**.

Rysunek nie leży w repozytorium? **Utwórz repozytorium** zakłada je w jego folderze, a **Dodaj serwer** podaje, dokąd wysyłać. Commity widać potem w panelu {HISTORY}, razem z zapisanymi wersjami.

Git musi być zainstalowany osobno. Pobieranie cudzych commitów, gałęzie i scalanie zostają innym programom.

> Każdy, kto ma dostęp do repozytorium, widzi także dawne wersje. Późniejsze usunięcie pliku ich nie kasuje.
