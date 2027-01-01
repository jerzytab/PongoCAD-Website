---
title: Edytor skryptów
description: Pisanie i uruchamianie skryptów w programie, z terminalem i zmianami z gita.
---
{since:0.2}

## Napisz i uruchom

1. Wpisz {SCRIPTEDITOR} i wybierz nowy skrypt: **Program w AutoLISP** albo **Skrypt w Pythonie**. Zaczyna się od małego, działającego przykładu.
2. Zmień go i naciśnij <kbd>F5</kbd>. Program przejdzie do rysunku i uruchomi to, co jest w edytorze, także niezapisane.
3. Jeśli wystąpi błąd, wrócisz do wiersza, w którym się pojawił.

{UNDO} cofa w rysunku wszystko, co zrobił skrypt. Żeby jego polecenia zostały po zamknięciu programu, naciśnij ostatni przycisk na pasku edytora.

## Klawisze

| Klawisze | Co robią |
| --- | --- |
| <kbd>F5</kbd> | uruchamia skrypt |
| <kbd>Ctrl</kbd>+<kbd>S</kbd> | zapisuje skrypt |
| <kbd>Ctrl</kbd>+<kbd>F</kbd>, <kbd>F3</kbd> | szuka tekstu i przechodzi do następnego miejsca |
| <kbd>Ctrl</kbd>+<kbd>/</kbd> | zamienia wiersze w komentarz i z powrotem |
| <kbd>Tab</kbd>, <kbd>Shift</kbd>+<kbd>Tab</kbd> | przesuwają wiersze w prawo i w lewo |
| <kbd>Alt</kbd>+<kbd>F12</kbd> | otwiera i chowa terminal |

## Cudzy skrypt

Plik otwarty z dysku uruchomi się dopiero po Twojej zgodzie. Skrypt może czytać, zmieniać i usuwać pliki, więc uruchamiaj tylko te, którym ufasz.

## Terminal

<kbd>Alt</kbd>+<kbd>F12</kbd> otwiera pod skryptem powłokę systemu w jego folderze. Możesz tam na przykład zainstalować bibliotekę Pythona:

```powershell
python -m pip install openpyxl
```

<kbd>Ctrl</kbd>+<kbd>C</kbd> kopiuje zaznaczony tekst, a gdy nic nie jest zaznaczone, zatrzymuje program. Skrypty ani czat AI nie mają dostępu do terminala.

## Zmiany w skrypcie

Jeśli skrypt leży w [repozytorium git](doc:manual/git), kreski przy numerach wierszy pokazują zmiany od ostatniego commita: zielona nowe, niebieska zmienione, a czerwona usunięte. Przytrzymaj nad nią kursor, żeby zobaczyć poprzedni tekst.

Edytor nie ma podpowiadania nazw ani wykonywania programu krok po kroku. Niezapisany tekst przepada przy awarii, więc zapisuj często.
