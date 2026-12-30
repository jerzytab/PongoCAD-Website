---
title: Wymiary
description: Miary, które idą za obiektami, łańcuchy, odnośniki i ich wielkość na papierze.
picture: plan
---
## Pierwszy wymiar

{DIM} rysuje wymiar, który pasuje do klikniętego obiektu: długość linii, średnicę okręgu. Przesuń kursor tam, gdzie ma być linia wymiarowa, i kliknij.

Gdy potrzebujesz konkretnego rodzaju:

| Polecenie | Co mierzy |
| --- | --- |
| {DIMLINEAR} | odległość w poziomie albo w pionie |
| {DIMALIGNED} | prawdziwą odległość dwóch punktów |
| {DIMANGULAR} | kąt |
| {DIMRADIUS}, {DIMDIAMETER} | okrąg albo łuk |
| {DIMORDINATE} | X albo Y punktu |

## Wiele naraz

- {DIMCONTINUE} tworzy łańcuch: każdy wymiar zaczyna się tam, gdzie skończył się poprzedni.
- {DIMBASELINE} liczy wszystkie od jednej linii.
- {QDIM} wymiaruje naraz wiele zaznaczonych obiektów.
- {DIMSPACE} ustawia równe odstępy między liniami wymiarowymi.

## Idą za obiektami

Wymiar, którego punkty zostały przyciągnięte do obiektu, idzie za nim: przesuń ścianę, a liczba się zmieni. Jeśli któryś tego nie robi, zwiąż go ponownie poleceniem {DIMREASSOCIATE}.

Tekst zmienisz w panelu {PROPERTIES}. `<>` oznacza zmierzoną wartość, więc `min. <>` da „min. 5000”. Nie wpisuj liczb ręcznie: nie zmienią się razem z rysunkiem.

## Za małe albo za duże

Wielkości w stylu to milimetry na papierze. Wpisz {DIMSTYLE} i wybierz jeden z dwóch sposobów:

- **Skala globalna**: wpisz 50, żeby drukować w skali 1:50. Proste i dobre dla jednej skali.
- **Opisowy**: te same wymiary pasują na arkusze w różnych skalach. Bieżącą skalę ustaw na pasku stanu.

W tym samym oknie ustawisz strzałki albo kreski, liczbę miejsc po przecinku i separator.

## Odnośniki

{MLEADER} rysuje strzałkę z opisem. {MLEADERALIGN} ustawia kilka w jednej linii, a {MLEADERCOLLECT} łączy kilka w jeden ze wspólnym opisem. Ich wygląd ustala {MLEADERSTYLE}.

> Wymiar może też **sterować** kształtem, zamiast tylko go opisywać. Zobacz [Wiązania](doc:manual/constraints).
