---
title: Współpraca
description: Jak zmiana trafia do PongoCAD i jak pomóc bez pisania kodu.
---
## Bez kodu

- [Zgłoś problem](https://github.com/jerzytab/PongoCAD/issues) i dołącz mały rysunek, który go pokazuje.
- Napisz, do czego używasz PongoCAD. To pomaga zdecydować, co będzie następne.
- Udostępnij symbole w [Marketplace](doc:manual/symbols#udostępnianie-w-marketplace).
- Popraw teksty programu, dokumentów albo [tej strony](https://gitea.jerzytab.pl/jerzytab/PongoCAD-Website).

## Zmiana w kodzie

1. O czymś większym **najpierw napisz w zgłoszeniu**, żeby nikt nie pracował na darmo.
2. [Zbuduj program](doc:developer/build) i utwórz gałąź od `development`.
3. Napisz test, który pokazuje problem, a potem kod.
4. Uruchom [testy](doc:developer/tests) związane ze swoją zmianą.
5. Wyślij pull request do `development`. Jedna zmiana w jednym zgłoszeniu.

Automat buduje program na Linuksie i Windowsie i uruchamia wszystkie testy. Zmianę czyta opiekun projektu, a powody decyzji podaje w zgłoszeniu.

## Nazwy commitów

Po angielsku, według [Conventional Commits](https://www.conventionalcommits.org):

```text
feat: a table can be sorted by a column
fix: the hatch keeps its angle after mirroring
docs: how to build on Fedora
test: an empty DXF file
```

## Gałęzie

| Gałąź | Co na niej jest |
| --- | --- |
| `main` | tylko wydane wersje |
| `development` | bieżąca praca; tu wysyłaj zmiany |
| `feature/...` | jedna zmiana, od `development` |
| `release/...` | przygotowanie wersji |
| `hotfix/...` | pilna poprawka wydanej wersji |

## Styl

- Kod, komentarze i testy są po angielsku. Polskie teksty programu są w słowniku, `src/core/text/src/Polish*.cpp`.
- Kod układa `clang-format`; jego ustawienia są w repozytorium.
- Małe funkcje i czytelne nazwy. Komentarz mówi dlaczego, a nie co.
- Spodziewane błędy zwraca się przez `std::expected`. Wyjątki są na pomyłki programisty.

Wszystkie zasady są w pliku [CLAUDE.md](repo:CLAUDE.md).

## Co można przyjąć

Tylko to, co wolno Ci udostępnić. Ikon, czcionek, wzorów i rysunków z zamkniętych programów nie można przyjąć. Prawa autorskie do Twojej pracy zostają przy Tobie, a udostępniasz ją na licencji projektu, [GPL-3.0-or-later](repo:LICENSE).

Wszystkich obowiązuje [kodeks postępowania](repo:CODE_OF_CONDUCT.md).
