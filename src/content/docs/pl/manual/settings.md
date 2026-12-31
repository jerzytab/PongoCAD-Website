---
title: Ustawienia i czat AI
description: Wygląd, język, skróty, opcjonalny czat i to, co program zapisuje.
---
## Ustawienia

{OPTIONS} otwiera zakładkę z ustawieniami. Zmiany działają od razu, a język i motyw po ponownym uruchomieniu.

- **Wygląd**: ciemny albo jasny motyw, tło rysunku, wielkość kursora i uchwytów.
- **Język**: polski albo angielski, także w nazwach poleceń.
- **Pliki**: jak często robić kopie i jaki format proponować przy zapisie.
- **Skrypty**: który Python je uruchamia.
- **Skróty klawiszowe**: wybierz czynność i naciśnij jej nowe klawisze. {SHORTCUTS} otwiera tę stronę od razu, a [tutaj jest pełna lista](doc:reference/keys).

Te ustawienia należą do Ciebie, a nie do rysunku. Jednostki, skale i style zapisują się osobno w każdym rysunku.

## Czat AI

Czat odpowiada na pytania o otwarty rysunek i potrafi rysować za Ciebie. Jest wyłączony, dopóki go nie włączysz, a cała reszta działa bez niego.

1. Włącz go w oknie {OPTIONS}.
2. Wybierz dostawcę: Claude, Gemini, OpenAI albo Ollama.
3. Wpisz własny klucz. Z Ollamą model może działać na Twoim komputerze, bez klucza.
4. Otwórz czat poleceniem {AICHAT} i napisz, czego potrzebujesz, na przykład: „Narysuj stół 1200 na 800 z czterema krzesłami”.

To, co narysuje, jest tylko propozycją, dopóki jej nie przyjmiesz. Sprawdź wymiary, bo model może się pomylić.

> Pytania i fragmenty rysunku trafiają prosto do wybranego dostawcy. Nie wysyłaj rysunków z cudzymi danymi, jeśli nie masz do tego prawa.

## Prywatność

PongoCAD nie ma kont, reklam ani statystyk. Z internetu korzysta tylko wtedy, gdy otwierasz Marketplace, używasz czatu albo klikasz odnośnik. Dochodzi do tego, gdy wysyłasz commity na serwer, oglądasz [mapy z internetu](doc:manual/maps#mapa-z-internetu) albo szukasz działki {since:0.2}.

| Co | Gdzie na Windowsie |
| --- | --- |
| Ustawienia i ostatnie pliki | rejestr, `HKEY_CURRENT_USER\Software\PongoCAD` |
| Kopie na wypadek awarii | `%LOCALAPPDATA%\PongoCAD\PongoCAD\autosave` |
| Paczki, skrypty i rozmowy | ten sam folder: `packages`, `scripts`, `chats` |
| Pobrane mapy, do 200 MB {since:0.2} | ten sam folder: `cache\maps` |
| Zapisane wersje rysunku {since:0.2} | plik `.pongohistory` obok rysunku |
| Klucze czatu | Menedżer poświadczeń systemu Windows |

Na Linuksie klucz czatu nie jest przechowywany: wpisujesz go po każdym uruchomieniu. Pełny opis jest w dokumencie [PRIVACY.md](repo:PRIVACY.md), po angielsku.
