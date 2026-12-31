---
title: Podkłady i obrazy
description: Inny rysunek, strona PDF albo skan w tle, ustawione w skali.
---
## Inny rysunek jako podkład

{XATTACH} pokazuje w Twoim rysunku inny plik `.pongo` albo `.dxf`, bez kopiowania go. Gdy ten plik się zmieni, zmieni się też podkład. Dzięki temu jedna osoba rysuje rzut, a druga dodaje na nim instalację.

- {EXTERNALREFERENCES} pokazuje listę podkładów i mówi, czy ich pliki są na miejscu.
- {XCLIP} pokazuje tylko część podkładu.
- {XBIND} zamienia go w zwykły blok, który nie potrzebuje już pliku.

## Skan albo zdjęcie

1. Wpisz {IMAGEATTACH}, wybierz plik i wskaż jego lewy dolny narożnik.
2. Wpisz {FITIMAGE}, żeby nadać mu właściwą skalę i położenie.
3. Kliknij na obrazie znany punkt i podaj, gdzie ma leżeć. Zrób to samo z drugim, najlepiej daleko od pierwszego.

Na zeskanowanym rzucie ze ścianą długości 5 metrów pierwszy punkt to jeden koniec ściany w `0,0`, a drugi to jej drugi koniec w `5000,0`.

{IMAGECLIP} odcina marginesy, {IMAGEADJUST} zmienia jasność i kontrast, a {TRANSPARENCY} pozwala rysunkowi prześwitywać przez przezroczyste części pliku PNG. Umieść obraz na zablokowanej warstwie, żeby nie przesunąć go przypadkiem.

## Strona pliku PDF

{since:0.2}

1. Wpisz {PDFATTACH}, wybierz plik i stronę.
2. Sprawdź skalę, w jakiej jest narysowana. Tę zapisaną na stronie program odczytuje sam.
3. Wskaż lewy dolny narożnik.

Strona ma od razu właściwą wielkość, a kursor przyciąga się do jej linii. Jeśli leży nie tam, gdzie trzeba, dopasuj ją poleceniem {FITIMAGE}, a margines odetnij poleceniem {IMAGECLIP}.

**Bez białego tła kartki** jest dobre dla rysunków. Przy skanach i zdjęciach wyłącz to. Do linii skanu nie da się przyciągać, bo jest tylko obrazem.

> Linie w PDF są zaokrąglone, w planie 1:500 nawet o 2 mm. Ważne wymiary bierz z opisu, a nie z pomiaru.

Plik chroniony hasłem trzeba najpierw zapisać bez hasła.

## Mapa

{since:0.2}

Mapy z plików i z internetu mają [osobny rozdział](doc:manual/maps).

## Gdy brakuje pliku

Rysunek pamięta, gdzie leżą pliki. Jeśli przeniesiesz albo wyślesz go samego, podkładów zabraknie. {ETRANSMIT} pakuje rysunek razem z nimi do jednego pliku `.zip`.
