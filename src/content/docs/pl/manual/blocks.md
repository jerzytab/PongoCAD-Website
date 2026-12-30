---
title: Bloki
description: Narysuj raz, wstawiaj wiele razy, także z numerami i zmiennymi rozmiarami.
picture: blocks
---
## Tworzenie bloku

Blok to symbol z kilku obiektów: drzwi, śruba, tabelka rysunkowa. Zmień go raz, a zmienią się wszystkie wstawienia.

1. Narysuj symbol. Obiekty z warstwy `0` przyjmują warstwę, na którą blok zostanie wstawiony.
2. Wpisz {BLOCK} i podaj nazwę.
3. Wskaż punkt bazowy, za który będziesz trzymać blok, na przykład zawias drzwi.
4. Wybierz obiekty.

{INSERT} wstawia blok do rysunku, ze skalą i obrotem. {BLOCKS} pokazuje listę wszystkich.

## Zmiana bloku

Kliknij wstawienie dwukrotnie. Otworzy się edytor bloku. Wprowadź zmianę, zapisz poleceniem {BSAVE} i wróć poleceniem {BCLOSE}.

## Atrybuty

Atrybut to tekst, który w każdym wstawieniu jest inny, na przykład numer pokoju.

1. Wpisz {ATTDEF} i podaj nazwę, pytanie i wartość domyślną.
2. Umieść go przy symbolu.
3. Zrób blok z symbolu razem z atrybutem.

Wartości zmienisz w panelu {PROPERTIES} albo poleceniem {EATTEDIT}. {DATAEXTRACTION} zbierze je w tabeli.

## Jeden blok, wiele rozmiarów

Drzwi nie potrzebują osobnego bloku dla każdej szerokości. W edytorze bloku:

1. Dodaj parametr poleceniem {BPARAMETER}, na przykład długość otworu.
2. Poleceniem {BACTION} określ, co się z nim zmienia: co się rozciąga, przesuwa, obraca albo powtarza.
3. Zapisz blok.

Wstawienie ma teraz uchwyt, który zmienia szerokość. {BLOOKUPTABLE} dodaje listę gotowych rozmiarów, na przykład D70, D80 i D90.

## Jeden blok, wiele wyglądów

{BVSTATE} trzyma w jednym bloku kilka wyglądów, na przykład drzwi w rzucie i w widoku. To, co do danego wyglądu nie należy, ukryj poleceniem {BVHIDE}. Wygląd wybiera się osobno dla każdego wstawienia.

## Między rysunkami

{WBLOCK} zapisuje blok jako rysunek. Żeby zebrać symbole dla siebie albo innych, zrób [paczkę](doc:manual/symbols).
