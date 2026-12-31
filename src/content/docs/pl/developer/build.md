---
title: Środowisko budowania
description: Od pustego folderu do PongoCAD uruchomionego z własnego kodu, na Windowsie i Linuksie.
---
## Pobierz kod

1. Zrób fork [PongoCAD](https://github.com/jerzytab/PongoCAD) na GitHubie.
2. Sklonuj go i przejdź na gałąź, na której trwa praca:

```sh
git clone https://github.com/TwojaNazwa/PongoCAD
cd PongoCAD
git switch development
```

3. Dodaj oryginalne repozytorium, żeby móc pobierać z niego nowe zmiany, i utwórz gałąź na swoją:

```sh
git remote add upstream https://github.com/jerzytab/PongoCAD
git switch -c feature/moja-zmiana
```

## Czego potrzebujesz

| Narzędzie | Wersja |
| --- | --- |
| Kompilator z C++23 | GCC 14, Clang 17, MSVC 19.38 lub nowszy |
| CMake | 3.25 lub nowszy |
| Qt | 6.8 lub nowsze: Core, Gui, Network, Widgets, PrintSupport, Svg |

Do podkładów PDF potrzebny jest też moduł Qt Pdf, w instalatorze Qt pod **Extensions → Qt PDF** {since:0.2}. Bez niego reszta programu działa.

Pozostałe biblioteki, na przykład Catch2 do testów i libdxfrw do DXF, CMake pobiera przy pierwszej konfiguracji. Na gałęzi `development` są wśród nich też LibreDWG i PROJ, więc pierwsze budowanie trwa kilka minut dłużej.

## Linux

W repozytorium jest lista pakietów dla każdego systemu:

```sh
sudo apt install $(cat packaging/linux/debian-packages.txt)               # Debian i Ubuntu
sudo dnf install $(cat packaging/linux/fedora-packages.txt)               # Fedora
sudo pacman -S --needed $(cat packaging/linux/arch-packages.txt)          # Arch Linux
```

Potem zbuduj program:

```sh
cmake --preset debug
cmake --build --preset debug
```

Debian 13 ma najstarsze wersje kompilatora i Qt, które są sprawdzane przy każdej zmianie.

## Windows i CLion

1. Zainstaluj Qt 6 instalatorem z [qt.io](https://www.qt.io/download-qt-installer-oss), w wersji dla MinGW albo MSVC.
2. Otwórz folder repozytorium w CLionie. Sam znajdzie profile `debug` i `release`.
3. W ustawieniach CMake tego profilu dodaj folder swojego Qt:

```text
-DCMAKE_PREFIX_PATH=C:/Qt/6.12.0/mingw_64
```

4. Wybierz cel `pongocad_app` i uruchom go.

Kompilator musi pasować do Qt: MinGW do MinGW, a MSVC do MSVC.

## Windows i MSYS2

Tak działają automatyczne kompilacje. W terminalu UCRT64:

```sh
pacman -S --needed git mingw-w64-ucrt-x86_64-{gcc,cmake,ninja,qt6-base,qt6-svg,python}
cmake --preset ci-windows
cmake --build --preset ci-windows
```

## Ustawienia (presety)

| Preset | Do czego |
| --- | --- |
| `debug` | codzienna praca, z testami |
| `release` | mierzenie szybkości |
| `asan-ubsan` | szukanie błędów pamięci |
| `package` | pliki dla użytkowników |
| `fuzz` | szukanie awarii na uszkodzonych plikach, tylko Linux i Clang |

Wynik trafia do folderu `build/` i podfolderu o nazwie presetu.

## Gdy się nie buduje

- **Nie znaleziono Qt**: sprawdź `CMAKE_PREFIX_PATH`. Ma wskazywać folder, w którym są `bin` i `lib`.
- **Brakuje pamięci**: buduj mniej plików naraz, `cmake --build --preset debug --parallel 2`.
- **Ostrzeżenie przerywa budowanie**: tak ma być. Popraw je, a na próbę dodaj `-DPONGOCAD_WARNINGS_AS_ERRORS=OFF`.
- **Program nie uruchamia się poza CLionem**: nie widzi bibliotek Qt. Dodaj folder `bin` z Qt do `PATH`.

Dalej: [jak wysłać zmianę](doc:developer/contributing).
