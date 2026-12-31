---
title: Teksty, tabele i kreskowanie
description: Opisy z formatowaniem, tabele, które liczą, i wypełnianie obszarów.
---
## Teksty

{MTEXT} tworzy tekst wielowierszowy, z pogrubieniem, listami i ułamkami. {TEXT} służy do krótkich, jednowierszowych napisów. Kliknij tekst dwukrotnie, żeby go zmienić.

Czcionka i zwykła wysokość są w stylu, {STYLE}. Zmień styl, a zmienią się wszystkie jego teksty.

### Jaka wysokość

Tekst ma być czytelny na papierze. Pomnóż wysokość, jaką ma mieć na wydruku, przez skalę: 2,5 mm w skali 1:50 to 125 jednostek. Jeśli rysunek drukuje się w kilku skalach, zaznacz w stylu **Opisowy**: podajesz wtedy wysokość na papierze, a program zajmuje się resztą. Bieżąca skala jest na pasku stanu.

## Pola

{FIELD} wstawia tekst, który sam się aktualizuje: pole powierzchni pokoju, datę albo nazwę pliku. Gdy przesuniesz ścianę obrysowaną polilinią, powierzchnia się poprawi. Jeśli obiekt zniknie, pole pokaże `####`. Może też pokazywać [dane obiektu](doc:manual/data), na przykład numer działki {since:0.2}.

## Tabele

{TABLE} otwiera okno podobne do małego arkusza kalkulacyjnego. Komórka, która zaczyna się od `=`, jest formułą:

```text
=B2*C2
```

Przycisk **Pole...** wstawia wartość z rysunku. Kliknij tabelę dwukrotnie, żeby ją później zmienić.

{DATAEXTRACTION} liczy, z czego składa się rysunek, na przykład ile jest drzwi każdego rodzaju, i zapisuje to jako tabelę albo plik CSV dla arkusza kalkulacyjnego. Takie zestawienie nie zmienia się razem z rysunkiem, więc zrób je na końcu.

## Kreskowanie

1. Wpisz {HATCH} i wybierz wzór, skalę i kąt.
2. Kliknij wewnątrz zamkniętego obszaru albo wybierz **Obiekty** i kliknij jego krawędzie.

Wzór jest za gęsty albo cały czarny? Zwiększ skalę. Jeśli program nie znajduje obszaru, w obrysie jest przerwa: przybliż narożniki albo narysuj zamknięty obrys poleceniem {BOUNDARY} lub {PLINE}.

{GRADIENT} wypełnia płynnym przejściem kolorów, a {WIPEOUT} zakrywa to, co leży pod spodem. {DRAWORDER} decyduje, co jest na wierzchu.
