---
title: Testy
description: Uruchamianie potrzebnych testów, mierzenie szybkości i kontrole przed przyjęciem zmiany.
---
## Uruchamianie

```sh
ctest --preset debug
```

Cały zestaw trwa długo. W trakcie pracy uruchamiaj tylko testy związane ze swoją zmianą, według fragmentu nazwy:

```sh
ctest --preset debug -R "hatch"
```

Program testowy można też uruchomić sam. Używa [Catch2](https://github.com/catchorg/Catch2), więc rozumie nazwy i znaczniki:

```sh
build/debug/tests/pongocad_tests "[trim]"
build/debug/tests/pongocad_tests --list-tags
```

## Programy testowe

| Program | Co sprawdza |
| --- | --- |
| `pongocad_tests` | geometrię, model, polecenia i narzędzia, bez okien |
| `pongocad_io_tests` | odczyt i zapis plików |
| `pongocad_ui_tests` | okna i obszar rysunku |
| `pongocad_automation_tests` | skrypty w Pythonie |
| `pongocad_assistant_tests` | czat AI, bez łączenia się z dostawcą |

Żeby testy okien niczego nie pokazywały, ustaw `QT_QPA_PLATFORM=offscreen`.

## Pisanie testu

Folder `tests` ma ten sam układ co `src`. Najpierw napisz test, który się nie udaje, a potem popraw kod. Nazwa mówi, co ma być prawdą:

```cpp
TEST_CASE("A line knows its length", "[line]") {
    const Line line{{0.0, 0.0}, {3.0, 4.0}};
    CHECK(isClose(line.length(), 5.0));
}
```

## Błędy pamięci

```sh
cmake --preset asan-ubsan
cmake --build --preset asan-ubsan
ctest --preset asan-ubsan
```

Ta wersja działa wolniej, ale pokaże odczyt poza tablicą albo użycie czegoś już usuniętego.

## Szybkość

Pomiary uruchamia się ręcznie, w wersji `release`:

```sh
build/release/tests/pongocad_benchmarks "[!benchmark]"
build/release/pongocad_ui_benchmarks "[!benchmark]"
```

Działają na 50 tysiącach obiektów. Gdy zmiana dotyczy szybkości, podaj w pull requeście wyniki sprzed i po.

## Uszkodzone pliki

Na Linuksie z Clangiem kilka programów podaje PongoCAD zepsute pliki, od rysunków i paczek po mapy i PDF, i szuka awarii:

```sh
cmake --preset fuzz
cmake --build --preset fuzz
sh tests/fuzz/run.sh build/fuzz/tests/fuzz 60
```

Plik, który psuje program, zostaje w folderze `found`. Dołącz go do zgłoszenia, chyba że pokazuje [problem z bezpieczeństwem](repo:SECURITY.md).

## Kontrole automatyczne

Każda zmiana na `main` i `development` i każdy pull request są budowane i testowane na Linuksie, także z kontrolą pamięci, oraz na Windowsie. [Wyniki](https://github.com/jerzytab/PongoCAD/actions) są publiczne.
