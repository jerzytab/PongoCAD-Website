---
title: Wiązania
description: Równoległe zostaje równoległe, a wpisany wymiar zmienia kształt.
---
## Kiedy się przydają

Bez wiązań każdą linię przesuwasz osobno. Z nimi raz mówisz, co ma zawsze obowiązywać, a reszta sama się dopasuje: linie zostają równoległe, okręgi mają wspólny środek, a płytka zachowuje proporcje. Opłacają się przy częściach i detalach, które powstają w wielu rozmiarach.

## Kształt

1. Wpisz {GEOMCONSTRAINT} i wybierz, co ma obowiązywać, na przykład **Równolegle**.
2. Kliknij obiekt, który zostaje bez zmian.
3. Kliknij ten, który ma się dopasować.

{AUTOCONSTRAIN} znajduje w gotowym rysunku połączone końce, poziome linie i kąty proste, po czym od razu je wiąże. Małe znaczki przy obiektach pokazują, co je łączy, a {CONSTRAINTBAR} pokazuje je albo chowa.

## Wielkość

{DIMCONSTRAINT} dodaje wymiar, który możesz zmieniać. Kliknij go dwukrotnie, wpisz inną liczbę, a obiekty się zmienią.

Zamiast liczby możesz wpisać formułę z nazwami innych wymiarów:

```text
Szerokość / 2
```

{PARAMETERS} pokazuje wszystkie w tabeli. Możesz tam też dodać zmienną na liczbę używaną w wielu miejscach, na przykład grubość blachy.

## Przykład: płytka z otworem

1. Narysuj prostokąt poleceniem {RECTANG}, a w nim okrąg.
2. Zwiąż prostokąt poleceniem {AUTOCONSTRAIN}.
3. Zwymiaruj boki poleceniem {DIMCONSTRAINT} i nazwij je `Szerokość` i `Wysokość`.
4. Odległości od narożnika do środka okręgu zwymiaruj jako `Szerokość / 2` i `Wysokość / 2`.
5. Zmień `Szerokość` w oknie {PARAMETERS}. Otwór zostanie na środku.

## Gdy coś nie chce się ruszyć

Dwa wiązania mogą sobie przeczyć albo wszystko jest już ustalone. Zaznacz obiekty, usuń ich wiązania poleceniem {DELCONSTRAINT} i dodaj ponownie tylko te potrzebne.
