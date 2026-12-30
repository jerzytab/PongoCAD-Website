---
title: Instalacja PongoCAD
description: Na Windowsie i Linuksie, a także aktualizowanie i usuwanie programu.
---
## Windows

1. Pobierz instalator ze [strony pobierania](page:download) i uruchom go.
2. Wybierz, czy instalować dla siebie, czy dla wszystkich. Pierwszy sposób nie wymaga hasła administratora.
3. Wybierz języki programu.
4. Uruchom PongoCAD z menu Start albo kliknij dwukrotnie plik `.pongo`.

> Windows może ostrzec przed nieznanym wydawcą, bo pliki nie są podpisane. Na stronie pobierania jest suma SHA-256 każdego pliku, więc możesz sprawdzić, czy Twój jest cały.

Nie możesz instalować programów? Weź plik `.zip`, rozpakuj go w całości i uruchom `PongoCAD.exe`. Nie przenoś samego programu poza jego folder: potrzebuje plików, które leżą obok.

## Linux

Otwórz terminal w folderze z plikiem i wpisz wiersz dla swojego systemu:

```sh
sudo dnf install ./pongocad-0.1.0-1.fc45.x86_64.rpm      # Fedora 45
sudo apt install ./pongocad_0.1.0_amd64.deb              # Debian 13, Ubuntu 25.04 lub nowsze
sudo pacman -U ./pongocad-0.1.0-1-x86_64.pkg.tar.zst     # Arch Linux
```

Na innych systemach, nie starszych niż Ubuntu 24.04, użyj AppImage. To jeden plik, który działa bez instalacji:

```sh
chmod +x PongoCAD-0.1.0-x86_64.AppImage
./PongoCAD-0.1.0-x86_64.AppImage
```

Wersje na Linuksa instalują się, uruchamiają i przechodzą testy automatyczne, ale nikt nie używał ich jeszcze na co dzień. [Daj znać](page:community), jak działają u Ciebie.

## Aktualizacja

PongoCAD sam nie sprawdza nowych wersji. Gdy się pojawi, uruchom jej instalator: zastąpi starą wersję i zachowa Twoje ustawienia. Co się zmieniło, mówi [dziennik zmian](page:changelog).

## Usuwanie

Na Windowsie użyj listy zainstalowanych programów. Na Linuksie:

```sh
sudo dnf remove pongocad       # Fedora
sudo apt remove pongocad       # Debian i Ubuntu
sudo pacman -R pongocad        # Arch Linux
```

Rysunki, ustawienia i paczki zostają. Gdzie leżą, opisuje rozdział [Ustawienia i czat AI](doc:manual/settings#prywatność).

## W szkole albo firmie

Instalator może działać bez okien, także z wybranymi językami:

```powershell
.\PongoCAD-0.1.0-win64.exe /VERYSILENT /CURRENTUSER /PROGRAMLANGUAGES=pl,en
```
