---
title: Installers and packages
description: Making the files that users download, for Windows and Linux.
---
## Windows

Double-click `make-release.cmd` in the main folder, or run it in a terminal. It needs:

- **Qt 6 for MinGW** in `C:\Qt`; another folder with `set QT_DIR=...`
- **CLion**, for its compiler, CMake and Ninja; another folder with `set TOOLS_DIR=...`
- **[Inno Setup 6](https://jrsoftware.org/isdl.php)**, for the installer. Without it the other files are still made.

The result is in `build\package\packages`:

| File | What it is |
| --- | --- |
| `PongoCAD-<version>-win64.exe` | the installer |
| `PongoCAD-<version>-win64.zip` | the program to unpack and run |
| `PongoCAD-<version>-source.zip` | the source code |
| `*.sha256` | sums to check the files |

> Do not give anybody `PongoCAD.exe` alone: it needs the libraries that lie beside it. When you publish your own version, publish its source code too. The GPL requires it.

## Linux, from Windows

With [Docker Desktop](https://www.docker.com/products/docker-desktop/) running:

```bat
make-release-linux.cmd
```

It makes packages for Fedora, Debian and Arch Linux and an AppImage, in `build\linux`. The first time it downloads about 2 GB. One of them alone: `make-release-linux.cmd debian`, or `fedora`, `arch`, `appimage`.

## On Linux itself

Install the packages from [Build environment](doc:developer/build#linux) and run:

```sh
sh make-release-linux.sh
```

The package for your system lands in `build/linux/packages`.

## Step by step

```sh
cmake --preset package
cmake --build --preset package
cpack --preset package
cpack --preset package-source
```

On Windows add `-DCMAKE_PREFIX_PATH=` with the folder of Qt to the first line, and `cpack --preset installer` at the end.

## A new version

Change the number in `project(... VERSION ...)` in the main `CMakeLists.txt`. The program, the installer and the names of files take it from there.
