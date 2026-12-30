---
title: Instalatory i paczki
description: Tworzenie plików do pobrania dla użytkowników Windowsa i Linuksa.
---
## Windows

Kliknij dwukrotnie `make-release.cmd` w głównym folderze albo uruchom go w terminalu. Potrzebne są:

- **Qt 6 dla MinGW** w `C:\Qt`; inny folder wskaże `set QT_DIR=...`
- **CLion**, bo używany jest jego kompilator, CMake i Ninja; inny folder wskaże `set TOOLS_DIR=...`
- **[Inno Setup 6](https://jrsoftware.org/isdl.php)** do instalatora. Bez niego pozostałe pliki i tak powstaną.

Wynik jest w `build\package\packages`:

| Plik | Co to |
| --- | --- |
| `PongoCAD-<wersja>-win64.exe` | instalator |
| `PongoCAD-<wersja>-win64.zip` | program do rozpakowania i uruchomienia |
| `PongoCAD-<wersja>-source.zip` | kod źródłowy |
| `*.sha256` | sumy do sprawdzenia plików |

> Nie dawaj nikomu samego `PongoCAD.exe`: potrzebuje bibliotek, które leżą obok. Gdy publikujesz własną wersję, opublikuj też jej kod źródłowy. Wymaga tego GPL.

## Linux, z Windowsa

Przy uruchomionym [Docker Desktop](https://www.docker.com/products/docker-desktop/):

```bat
make-release-linux.cmd
```

W `build\linux` powstaną paczki dla Fedory, Debiana i Arch Linuksa oraz AppImage. Za pierwszym razem pobierze się około 2 GB. Tylko jedna z nich: `make-release-linux.cmd debian` albo `fedora`, `arch`, `appimage`.

## Na samym Linuksie

Zainstaluj pakiety z rozdziału [Środowisko budowania](doc:developer/build#linux) i uruchom:

```sh
sh make-release-linux.sh
```

Paczka dla Twojego systemu trafi do `build/linux/packages`.

## Krok po kroku

```sh
cmake --preset package
cmake --build --preset package
cpack --preset package
cpack --preset package-source
```

Na Windowsie dodaj do pierwszego wiersza `-DCMAKE_PREFIX_PATH=` z folderem Qt, a na końcu `cpack --preset installer`.

## Nowa wersja

Zmień numer w `project(... VERSION ...)` w głównym `CMakeLists.txt`. Program, instalator i nazwy plików biorą go stamtąd.
