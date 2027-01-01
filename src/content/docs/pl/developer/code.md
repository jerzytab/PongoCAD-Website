---
title: Budowa kodu
description: Moduły, droga polecenia od klawiatury do rysunku i miejsce na Twoje własne.
---
## Moduły

Moduł może używać tylko tych, które są pod nim. Niższe nie wiedzą nic o oknach, więc łatwo i szybko się je testuje.

| Moduł | Co robi |
| --- | --- |
| `src/app` | uruchamia program |
| `src/ui` | okna, panele i obszar rysunku, Qt Widgets |
| `src/assistant` | czat AI |
| `src/automation` | skrypty w Pythonie i AutoLISP, makra |
| `src/lisp` {since:0.2} | interpreter AutoLISP, bez Qt i bez wiedzy o oknach |
| `src/tools` | polecenia, które pytają o punkty i rysują |
| `src/io` | `.pongo`, DXF, paczki i wzory |
| `src/io/geo` {since:0.2} | mapy: GeoPackage, SHP, GML, GeoJSON i odpowiedzi usług WMS, WMTS i WFS |
| `src/io/pdf` {since:0.2} | linie ze stron PDF, do przyciągania |
| `src/io/dwg` {since:0.2} | `pongocad-dwg`, osobny program, który zamienia DWG na DXF i z powrotem |
| `src/geodesy` {since:0.2} | układy współrzędnych map, biblioteka PROJ |
| `src/core/snap` | przyciąganie i orto |
| `src/core/commands` | zmiany rysunku, które można cofnąć |
| `src/core/model` | rysunek: obiekty, warstwy, style |
| `src/core/index` | znajdowanie obiektów według miejsca |
| `src/core/geometry` | punkty, linie, łuki i obliczenia |
| `src/core/text` | język programu |

Nic w `src/core` i `src/tools` nie używa Qt. Moduły map i PDF też nie: czytają pliki i odpowiedzi serwerów, a pobieraniem zajmuje się `src/ui`.

## Droga polecenia

Co się dzieje, gdy ktoś wpisze `LINIA`:

1. Główne okno znajduje nazwę w tabeli poleceń i uruchamia **narzędzie** (Tool).
2. Narzędzie pyta o punkty. Podgląd zwraca jako dane, a obszar rysunku tylko go maluje.
3. Gdy ma wszystko, tworzy obiekt **Command**.
4. Wykonuje go `UndoStack`. Tylko te obiekty zmieniają `Document`, więc wszystko da się cofnąć.
5. Dokument aktualizuje swój indeks, a obszar rysunku maluje ponownie tylko to, co się zmieniło.

## Zasady, od których warto zacząć

- Model liczy w jednostkach rysunku, z osią Y w górę. Piksele są tylko w `ui::Viewport`.
- Liczby z ułamkiem porównuje się przez `isClose()`, nigdy przez `==`.
- Obiektów w danym miejscu szukaj przez `Document::queryEntities()`, a nie pętlą po wszystkich.
- Polecenie bez działania jest wyszarzone. Interfejs niczego nie udaje.

## Dodawanie polecenia

1. **Nazwa** angielska i polska oraz skróty: `src/tools/src/CommandCatalog.cpp`.
2. **Narzędzie**: klasa oparta na `tools::Tool` w `src/tools`. Najlepszym wzorem jest podobne narzędzie.
3. **Pomoc**: `src/tools/src/CommandHelp.cpp`. Z niej powstaje też [lista poleceń](doc:reference/commands) na tej stronie.
4. **Polskie teksty**: `src/core/text/src/Polish*.cpp`. Brakujące tłumaczenia znajduje test.
5. **Test** w `tests/tools`.
6. **Menu albo pasek narzędzi** w `src/ui`, połączone przez `MainWindow::bindCommand`.

## Więcej

Pełny opis jest w dokumencie [architecture.md](repo:docs/architecture.md), po angielsku, a jego powody w [decyzjach](doc:developer/decisions).
