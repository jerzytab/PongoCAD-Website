---
title: Narysuj pokój
description: "Pierwszy prawdziwy rysunek w około dziesięć minut: ściany, drzwi, okno, wymiar i PDF."
picture: room
---
Oto co narysujesz. Pokój ma 5 na 4 metry, a 1 jednostka rysunku to 1 milimetr. Zacznij nowy rysunek i wpisuj poniższe wiersze, po każdym naciskając <kbd>Enter</kbd>. Pusty wiersz to sam <kbd>Enter</kbd>: kończy polecenie.

> To nazwy z polskiej wersji programu. Jeśli używasz angielskiej, zmień język tej strony, a zmienią się też nazwy.

## Ściany

Jedna zamknięta polilinia biegnie po wewnętrznej stronie, skręca w otworze drzwi i wraca po zewnętrznej. Ściany mają grubość 250.

```text
PLINIA
1000,0
0,0
0,4000
5000,4000
5000,0
1900,0
@0,-250
5250,-250
5250,4250
-250,4250
-250,-250
1000,-250
Z
```

`5000,4000` to miejsce na rysunku: X, przecinek, Y. `@0,-250` liczy się od ostatniego punktu: 250 w dół. `Z` zamyka kształt.

Widzisz tylko fragment? Wpisz {ZOOMEXTENTS}.

## Drzwi

Skrzydło to linia długości 900, a jego droga to łuk rysowany od środka:

```text
LINIA
1000,0
@0,900

ŁUK
S
1000,0
1900,0
1000,900
```

## Okno

```text
PROSTOKĄT
1750,4000
@1500,250
LINIA
1750,4125
@1500,0

```

## Wymiar

Wymiary mają swoją wielkość na papierze, tutaj dla wydruku w skali 1:50. Wpisz {DIMSTYLE}, ustaw **Skalę globalną** na 50 i naciśnij OK. Potem:

```text
WYMLINIOWY
0,-250
5000,-250
2500,-900
```

Dwa pierwsze punkty wyznaczają, co mierzysz, a trzeci miejsce linii wymiarowej.

## Napis

Miejsce, wysokość, obrót i słowa. Pusty wiersz na końcu kończy polecenie.

```text
TEKST
2300,2000
200
0
Pokój

```

Jak duży jest pokój? Wpisz {AREA} i podaj jego cztery wewnętrzne narożniki: `0,0`, `5000,0`, `5000,4000` i `0,4000`, a potem <kbd>Enter</kbd>. Wynik to 20000000 milimetrów kwadratowych, czyli 20 m².

## Do pliku PDF

1. Zapisz rysunek: <kbd>Ctrl</kbd>+<kbd>S</kbd>.
2. Kliknij **+** obok zakładki Model na dole. Powstanie arkusz.
3. Wpisz {MVIEW} i narysuj na arkuszu prostokąt. Pojawi się w nim pokój.
4. Zaznacz ramkę widoku i ustaw jego skalę 1:50 w panelu {PROPERTIES}.
5. Wpisz {EXPORTPDF}, obejrzyj podgląd i wybierz nazwę pliku.

## Co dalej

- Wypełnij ściany poleceniem {HATCH}.
- Rozłóż ściany, drzwi i napisy na [osobne warstwy](doc:manual/layers).
- Zrób z drzwi [blok](doc:manual/blocks), żeby rysować je tylko raz.
