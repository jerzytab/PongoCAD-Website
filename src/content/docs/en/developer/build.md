---
title: Build environment
description: From an empty folder to PongoCAD running from your own code, on Windows and Linux.
---
## Get the code

1. Make a fork of [PongoCAD](https://github.com/jerzytab/PongoCAD) on GitHub.
2. Clone it and go to the branch where the work goes on:

```sh
git clone https://github.com/YourName/PongoCAD
cd PongoCAD
git switch development
```

3. Add the original repository, to be able to take new changes from it, and make a branch for yours:

```sh
git remote add upstream https://github.com/jerzytab/PongoCAD
git switch -c feature/my-change
```

## What you need

| Tool | Version |
| --- | --- |
| Compiler with C++23 | GCC 14, Clang 17 or MSVC 19.38, or newer |
| CMake | 3.25 or newer |
| Qt | 6.8 or newer: Core, Gui, Network, Widgets, PrintSupport, Svg |

PDF underlays also need the Qt Pdf module, in the Qt installer under **Extensions → Qt PDF** {since:0.2}. Without it the rest of the program works.

Other libraries, such as Catch2 for tests and libdxfrw for DXF, are downloaded by CMake during the first configuration. On the branch `development` LibreDWG and PROJ are among them, so the first build takes a few minutes longer.

## Linux

The repository has the list of packages for each system:

```sh
sudo apt install $(cat packaging/linux/debian-packages.txt)               # Debian and Ubuntu
sudo dnf install $(cat packaging/linux/fedora-packages.txt)               # Fedora
sudo pacman -S --needed $(cat packaging/linux/arch-packages.txt)          # Arch Linux
```

Then build:

```sh
cmake --preset debug
cmake --build --preset debug
```

Debian 13 has the oldest versions of the compiler and Qt that are checked with every change.

## Windows with CLion

1. Install Qt 6 with the installer from [qt.io](https://www.qt.io/download-qt-installer-oss), in the version for MinGW or MSVC.
2. Open the folder of the repository in CLion. It finds the profiles `debug` and `release` by itself.
3. In the CMake settings of the profile add the folder of your Qt:

```text
-DCMAKE_PREFIX_PATH=C:/Qt/6.12.0/mingw_64
```

4. Choose the target `pongocad_app` and run it.

The compiler must match Qt: MinGW with MinGW, MSVC with MSVC.

## Windows with MSYS2

This is what the automatic builds use. In the UCRT64 terminal:

```sh
pacman -S --needed git mingw-w64-ucrt-x86_64-{gcc,cmake,ninja,qt6-base,qt6-svg,python}
cmake --preset ci-windows
cmake --build --preset ci-windows
```

## Presets

| Preset | What for |
| --- | --- |
| `debug` | everyday work, with tests |
| `release` | measuring speed |
| `asan-ubsan` | finding errors of memory |
| `package` | files for users |
| `fuzz` | looking for crashes with damaged files, Linux and Clang only |

The result is in the folder `build/` and the name of the preset.

## When it does not build

- **Qt is not found**: check `CMAKE_PREFIX_PATH`. It should point to the folder with `bin` and `lib` inside.
- **The computer runs out of memory**: build fewer files at once, `cmake --build --preset debug --parallel 2`.
- **A warning stops the build**: this is on purpose. Correct it, or for a trial add `-DPONGOCAD_WARNINGS_AS_ERRORS=OFF`.
- **The program does not start outside CLion**: it does not see the libraries of Qt. Add the `bin` folder of Qt to `PATH`.

Next: [how to send a change](doc:developer/contributing).
