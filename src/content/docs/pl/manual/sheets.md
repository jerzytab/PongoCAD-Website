---
title: Arkusze i wydruk
description: Widoki w wybranych skalach, ramka i tabelka, drukowanie i PDF.
picture: sheet
---
## Model i arkusze

W **Modelu** rysujesz w pełnej wielkości. **Arkusz** to kartka, na której układasz widoki modelu, każdy we własnej skali. Zakładki są na dole okna, a jeden rysunek może mieć wiele arkuszy.

## Od rysunku do arkusza

1. Kliknij **+** obok zakładek albo wpisz {LAYOUT}.
2. Ustaw papier, jego kierunek i marginesy poleceniem {PAGESETUP}.
3. Wpisz {MVIEW} i narysuj prostokąt: okno na model.
4. Zaznacz ramkę widoku i wybierz jego skalę w panelu {PROPERTIES}, na przykład 1:50.
5. Narysuj na arkuszu ramkę i tabelkę, w prawdziwych milimetrach.

Kliknij dwukrotnie wewnątrz widoku, żeby przesunąć to, co pokazuje, i naciśnij <kbd>Esc</kbd>, żeby z niego wyjść. {SCALELISTEDIT} dodaje skale, których nie ma na liście.

> Po ustawieniu skali nie przybliżaj wewnątrz widoku, bo to ją zmienia. Przesuwanie jest bezpieczne.

## Inne warstwy w każdym widoku

Warstwę można zamrozić tylko w jednym widoku, na przykład meble na rzucie samych ścian. {LAYVPI} zostawia warstwę klikniętego obiektu w jednym widoku, a zamraża ją w pozostałych.

## Tabelka do wielu rysunków

Narysuj ją raz na arkuszu i zapisz plik. {LAYOUTTEMPLATE} dodaje ten arkusz do innego rysunku, razem z papierem, ramką i widokami. Skala, data i nazwa pliku mogą być [polami](doc:manual/texts#pola), które wypełniają się same.

## Drukowanie i PDF

| Polecenie | Wynik |
| --- | --- |
| {PRINT} | na drukarce, po obejrzeniu podglądu |
| {EXPORTPDF} | otwarty arkusz albo model jako PDF |
| {PUBLISH} | wszystkie arkusze w jednym pliku PDF |

Druk na czarno jest w ustawieniach strony, {PAGESETUP}. Gdy drukujesz PDF z innego programu, wybierz w nim „rzeczywisty rozmiar”. „Dopasuj do strony” psuje skalę. Sprawdź linijką jeden wymiar.
