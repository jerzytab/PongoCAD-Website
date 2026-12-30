---
title: Warstwy
description: Oddziel ściany, wymiary i napisy, żeby osobno je ukrywać, blokować i drukować.
---
## Do czego służą

Warstwa zbiera obiekty, które należą do siebie: ściany, meble, wymiary. Daje im wspólny kolor, rodzaj i szerokość linii i pozwala ukryć je wszystkie jednym kliknięciem.

Małemu rzutowi wystarczą na przykład takie:

| Warstwa | Co na niej jest |
| --- | --- |
| Ściany | grube linie |
| Okna i drzwi | cieńsze linie |
| Meble | cienkie szare linie |
| Wymiary | wymiary i odnośniki |
| Opisy | nazwy i objaśnienia |
| Pomocnicze | linie pomocnicze, których się nie drukuje |

## Tworzenie warstw

1. Wpisz {LAYER}.
2. Dodaj warstwę i nadaj jej nazwę, kolor, rodzaj i szerokość linii.
3. Wybierz warstwę bieżącą. Trafią na nią nowe obiekty.

Lista na pasku narzędzi pokazuje warstwę bieżącą. Gdy obiekty są zaznaczone, wybranie na niej warstwy przenosi je tam.

> Zostaw kolor i rodzaj linii obiektów jako JakWarstwa. Wtedy zmiana warstwy zmieni wszystkie. {SETBYLAYER} przywraca to ustawienie obiektom, które mają własne.

## Ukrywanie i blokowanie

- **Wyłączona** warstwa jest niewidoczna. **Zamrożona** też, ale można ją zamrozić tylko w jednym widoku na arkuszu.
- Obiekty na **zablokowanej** warstwie widać, lecz nie można ich przypadkiem zmienić.
- **Niedrukowana** warstwa jest tylko na ekranie.

Nie musisz szukać nazw na liście. Tym poleceniom wystarczy kliknięcie obiektu:

| Polecenie | Co się dzieje z jego warstwą |
| --- | --- |
| {LAYMCUR} | staje się bieżąca |
| {LAYOFF} | znika; {LAYON} pokazuje wszystkie |
| {LAYISO} | zostaje tylko ona; {LAYUNISO} przywraca resztę |
| {LAYLCK} | zostaje zablokowana; {LAYULK} ją odblokowuje |

## Zapisane ustawienia

{LAYERSTATE} zapisuje ustawienia wszystkich warstw pod nazwą, na przykład „Dla elektryka”, i potem je przywraca. {LAYERP} cofa tylko ostatnią zmianę warstw.

## Porządki

{LAYMRG} łączy warstwy, {LAYDEL} usuwa warstwę razem z obiektami, a {PURGE} usuwa warstwy, których nic nie używa.
