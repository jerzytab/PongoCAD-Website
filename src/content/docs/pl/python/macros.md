---
title: Makra
description: Kilka poleceń pod jedną nazwą albo skrótem, bez programowania.
---
{since:0.2}

## Pierwsze makro

Jeśli ciągle wpisujesz te same polecenia, zapisz je jako makro.

1. Wpisz {MACRO} i naciśnij **Nowy**.
2. Podaj nazwę, na przykład `RAMKA`.
3. Wpisz polecenia, każde w osobnym wierszu.
4. Jeśli chcesz, ustaw skrót klawiszowy, i zapisz.

Od teraz `RAMKA` w linii poleceń robi wszystko za jednym razem. {UNDO} cofa całe makro w jednym kroku, a <kbd>Esc</kbd> je zatrzymuje.

## Jak pisać wiersze

Najpierw polecenie, a po spacjach odpowiedzi na jego kolejne pytania. Tak samo, jak przy wpisywaniu w konsoli:

```text
PROSTOKĄT 0,0 420,297
```

| Zapis | Znaczenie |
| --- | --- |
| `?` | makro czeka, aż wskażesz punkt lub obiekt albo coś wpiszesz |
| `""` | sam Enter |
| `"Rzut parteru"` | odpowiedź z kilku słów |
| `P` i `""` | obiekty zaznaczone przed uruchomieniem makra |

Gdy wiersz nie kończy polecenia, kończysz je Ty, a potem makro idzie dalej.

## Przykłady

**Ramka arkusza A3 z marginesem:**

```text
PROSTOKĄT 0,0 420,297
PROSTOKĄT 20,5 415,292
```

**Okrąg o promieniu 10 w miejscu, które wskażesz:**

```text
OKRĄG ? 10
```

**Warstwa `Osie` jako bieżąca, potem linia rysowana ręcznie:**

```text
WARSTWA S Osie ""
LINIA
```

Polecenia, które zwykle otwierają okno, takie jak {LAYER}, przyjmują w makrze angielskie litery opcji z AutoCAD-a. `S` znaczy tu „ustaw bieżącą”. Warstwa musi już istnieć, a `Osie` są w każdym nowym rysunku.

## Gdy makro to za mało

Makro nie liczy, nie powtarza i nie sprawdza warunków. Naciśnij **Otwórz w edytorze skryptów**, a zobaczysz je jako mały program w [AutoLISP](doc:python/lisp), który możesz rozbudować. Polecenie nadal będzie działać, ale okno makr nie pokaże już zmienionego programu.

> Opcje zostają w makrze tak, jak je wpiszesz. Makro z polskimi literami opcji działa tylko w polskiej wersji programu.
