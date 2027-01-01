---
title: Kontrola wersji (git)
description: Commity, historia projektu, gałęzie i łączenie pracy kilku osób.
---
{since:0.2}

## Co daje git

Git zapamiętuje kolejne stany całego folderu: rysunków, skryptów i pozostałych plików. Każdy taki stan, commit, ma autora, datę i opis. Commity można wysłać na serwer, na przykład na GitHuba.

Do jednego rysunku na jednym komputerze wystarczą [wersje rysunku](doc:manual/versions#wersje-rysunku). Git przydaje się, gdy projekt ma wiele plików albo pracuje nad nim kilka osób.

Git jest osobnym programem. Zainstaluj go ze [strony git-scm.com](https://git-scm.com).

## Repozytorium

1. Zapisz rysunek w folderze projektu.
2. Wpisz {COMMIT}, żeby otworzyć panel.
3. Wybierz **Utwórz repozytorium gita...**, a jeśli chcesz od razu podać serwer, **Udostępnij na GitHubie, GitLabie...**

Adres serwera to adres pustego repozytorium, które wcześniej tam założysz. O hasło pyta sam git, a PongoCAD go nie widzi.

## Commit

1. Zaznacz pliki na liście. Zmienione rysunki i skrypty są zaznaczone od razu, a nowe pliki nie.
2. Kliknij plik, żeby zobaczyć, co się w nim zmieniło. W rysunku dodane obiekty są zielone, a usunięte czerwone.
3. Napisz, co się zmieniło, na przykład „okna przesunięte o 20 cm”.
4. Naciśnij **Commit** albo **Commit i wypchnij**. Drugi przycisk wysyła commity także na serwer.

**Dwukrotne kliknięcie** pliku pokazuje obie wersje obok siebie. **Cofnij zmiany** przywraca zaznaczone pliki z ostatniego commita, więc Twoje niezapisane w commicie zmiany w nich przepadną.

## Historia

{HISTORY} pokazuje commity całego repozytorium. Kliknij commit, a potem plik, żeby zobaczyć zmiany. Dwa commity zaznaczone z klawiszem <kbd>Ctrl</kbd> można porównać. **Tylko ten plik** zostawia na liście wersje otwartego rysunku albo skryptu.

## Gałęzie

Gałąź to osobny tor pracy, na przykład wariant z większym tarasem. Zmiany na niej nie ruszają głównej wersji.

1. Kliknij nazwę gałęzi w rogu nad listą plików.
2. Wybierz **Nowa gałąź...** albo jedną z istniejących.

Otwarte pliki zostaną wczytane ponownie. Git nie pozwoli przejść na inną gałąź, jeśli miałyby przepaść Twoje zmiany. Zrób wtedy najpierw commit.

## Łączenie gałęzi

1. Przejdź na gałąź, która ma dostać zmiany.
2. Wybierz **Połącz zmiany...** i wskaż drugą gałąź. Program od razu powie, ile plików przyjdzie i ile będzie pytań.
3. Gdy w obu gałęziach zmieniono to samo, zakładka pokaże Twoją wersję, drugą i wynik. Wybierz **Zostaw moje**, **Weź drugie** albo **Zostaw oba**.
4. Naciśnij **Zakończ łączenie**.

Pliki zmieniają się dopiero na końcu, więc do tego czasu możesz przerwać. Jeśli jedna osoba przesunie drzwi, a druga zmieni ich kolor, obie zmiany połączą się bez pytania.

> Program nie wie, czy wynik ma sens jako projekt, na przykład gdy jedna osoba przesunie ścianę, a druga wstawi w niej okno. Po połączeniu przejrzyj listę zmienionych plików. **Cofnij połączenie** działa, dopóki nie zrobisz następnego commita ani nie wypchniesz zmian.

## Czego tu nie ma

Pobieranie cudzych commitów z serwera trzeba zrobić w innym programie albo w terminalu, poleceniem `git pull`. Przed wypchnięciem zmian w repozytorium wspólnym z innymi zrób to najpierw.

Pliki PDF, DWG i obrazy nie są łączone: wybiera się jedną z dwóch wersji. Rysunki trzymaj więc w `.pongo`.

> Kto ma dostęp do repozytorium, widzi też wszystkie dawne wersje i adresy e-mail autorów. Późniejsze usunięcie pliku ich nie kasuje.
