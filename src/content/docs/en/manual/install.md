---
title: Installing PongoCAD
description: On Windows and Linux, updating and removing the program.
---
## Windows

1. Take the installer from the [download page](page:download) and start it.
2. Choose whether to install for yourself or for everybody. The first way needs no administrator password.
3. Choose the languages of the program.
4. Start PongoCAD from the Start menu, or double-click a `.pongo` file.

> Windows may warn about an unknown publisher, because the files are not signed. The download page has the SHA-256 sum of each file, so you can check that yours is whole.

If you cannot install programs, take the `.zip`, unpack all of it and start `PongoCAD.exe`. Do not move the program out of its folder: it needs the files beside it.

## Linux

Open a terminal in the folder with the file and type the line for your system:

```sh
sudo dnf install ./pongocad-0.1.0-1.fc45.x86_64.rpm      # Fedora 45
sudo apt install ./pongocad_0.1.0_amd64.deb              # Debian 13, Ubuntu 25.04 or newer
sudo pacman -U ./pongocad-0.1.0-1-x86_64.pkg.tar.zst     # Arch Linux
```

On other systems, not older than Ubuntu 24.04, use the AppImage. It is one file that runs without installing:

```sh
chmod +x PongoCAD-0.1.0-x86_64.AppImage
./PongoCAD-0.1.0-x86_64.AppImage
```

The Linux versions install, start and pass the automatic tests, but nobody has used them daily yet. [Tell us](page:community) how they work for you.

## Updating

PongoCAD does not check for new versions by itself. When there is one, run its installer: it replaces the old version and keeps your settings. The [changelog](page:changelog) says what is new.

## Removing

On Windows use the list of installed programs. On Linux:

```sh
sudo dnf remove pongocad       # Fedora
sudo apt remove pongocad       # Debian and Ubuntu
sudo pacman -R pongocad        # Arch Linux
```

Your drawings, settings and packages stay. Where they are is described in [Settings and the AI chat](doc:manual/settings#privacy).

## In a school or a company

The installer can work without windows, also with chosen languages:

```powershell
.\PongoCAD-0.1.0-win64.exe /VERYSILENT /CURRENTUSER /PROGRAMLANGUAGES=en,pl
```
