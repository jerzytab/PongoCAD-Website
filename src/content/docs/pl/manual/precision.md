---
title: Dokładne rysowanie
description: Jednostki, wpisywane punkty, przyciąganie i prowadnice, czyli jak sprawić, żeby linie naprawdę się stykały.
---
## Rysuj w pełnej wielkości

Rysuj wszystko w rzeczywistych wymiarach, a o papierze pomyśl później. Ściana długości 5 metrów to 5000 jednostek, gdy rysujesz w milimetrach. Skalę wybiera się dopiero na [arkuszu](doc:manual/sheets).

{UNITS} ustawia jednostkę rysunku i wygląd liczb. Nie zmienia wielkości obiektów.

## Wpisywane punkty

| Wpisujesz | Otrzymujesz |
| --- | --- |
| `100,50` | punkt o X równym 100 i Y równym 50 |
| `@100,50` | 100 w prawo i 50 w górę od ostatniego punktu |
| `100<45` | 100 od ostatniego punktu pod kątem 45° |
| `100` | 100 od ostatniego punktu w stronę kursora |

Ułamki pisze się z kropką, `12.5`, bo przecinek oddziela X od Y. <kbd>Tab</kbd> otwiera przy kursorze pola na długość i kąt.

Najszybszy sposób na ścianę: uruchom {LINE}, wskaż myszą kierunek, wpisz długość i naciśnij <kbd>Enter</kbd>.

## Przyciąganie do obiektów

Przyciąganie łapie końce, środki i przecięcia. <kbd>F3</kbd> włącza je i wyłącza, a {OSNAP} wybiera, co ma być łapane.

<kbd>Shift</kbd> i prawy przycisk myszy pokazują listę punktów do wyboru tylko na ten jeden raz.

> Linia, która tylko wygląda na połączoną, zemści się później: nie da się policzyć pola, a kreskowanie nie znajdzie obszaru. Przyciągaj, zamiast celować na oko.

## Poziomo, pionowo i pod kątem

- <kbd>F8</kbd>, orto: linie idą tylko wzdłuż osi.
- <kbd>F10</kbd>, śledzenie biegunowe: kursor łapie wybrane kąty.
- <kbd>F11</kbd>, śledzenie obiektów: przytrzymaj chwilę kursor na punkcie, a potem odsuń go poziomo albo pionowo.
- <kbd>F7</kbd> pokazuje siatkę, a <kbd>F9</kbd> sprawia, że kursor skacze równymi krokami.

## Linie pomocnicze

{XLINE} rysuje linię bez końców, a {RAY} taką, która zaczyna się w punkcie. Trzymaj je na osobnej warstwie, którą można ukryć albo wyłączyć z wydruku.

## Własne osie

Gdy budynek stoi ukośnie, ustaw osie wzdłuż jego ściany poleceniem {UCS}. Wpisywane punkty i orto będą się ich trzymać. {UCSWORLD} wraca do zwykłych osi.

## Sprawdzanie

{DIST} mierzy odległość dwóch punktów, {AREA} liczy pole, a {ID} pokazuje współrzędne punktu. {LIST} mówi wszystko o obiekcie.
