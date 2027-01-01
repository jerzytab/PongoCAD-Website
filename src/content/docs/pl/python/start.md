---
title: Pierwszy skrypt w Pythonie
description: Własne polecenie w Pythonie, od pustego pliku do rzędu zwymiarowanych otworów.
picture: holes
---
## Czego potrzebujesz

Zainstaluj [Pythona](https://www.python.org/downloads/) 3.11 lub nowszego. PongoCAD sam go znajdzie. Jeśli masz kilka wersji, wybierz jedną w oknie {OPTIONS}, w dziale **Skrypty**. Biblioteki `pongocad` nie trzeba instalować: jest w programie.

## Napisz

Zapisz to jako `otwory.py`:

```python
import pongocad as pc


@pc.command("OTWORY", title="Rząd otworów")
def holes(count: int = 5, spacing: float = 20.0, diameter: float = 8.0):
    start = pc.ask_point("Pierwszy otwór")
    layer = pc.layers.ensure("Otwory", color="red")
    circles = []
    for i in range(count):
        circles.append(pc.add_circle(start + (i * spacing, 0), diameter / 2, layer=layer))

    below = start - (0, diameter / 2 + 12)
    for left, right in zip(circles, circles[1:]):
        pc.add_linear_dimension(left.center, right.center, below)
    print(f"Otwory: {count}")
```

## Uruchom

1. Przeciągnij plik na okno PongoCAD albo wybierz go poleceniem {SCRIPT}.
2. Program pokaże, jakie polecenia dodaje plik, i zapyta, co zrobić. **Zainstaluj** zachowuje je na następne uruchomienia, a **Tylko teraz** do zamknięcia programu.
3. Wpisz `OTWORY`. Program zapyta o liczbę, rozstaw i średnicę, a potem o pierwszy otwór.

Coś wygląda źle? {UNDO} cofa wszystko, co zrobił skrypt, w jednym kroku.

## Jak to działa

- `@pc.command` zamienia funkcję w polecenie. Nazwa musi być inna niż nazwy wbudowane.
- **Argumenty stają się pytaniami.** Typ mówi, co można wpisać, a <kbd>Enter</kbd> przyjmuje wartość domyślną.
- `pc.ask_point` czeka na kliknięcie albo wpisane współrzędne.
- `pc.layers.ensure` bierze warstwę, a gdy jej nie ma, tworzy ją.
- `print` pisze w konsoli PongoCAD.

Lepszą treść pytań podaje się w `labels`:

```python
@pc.command("OTWORY", title="Rząd otworów", labels={"count": "Liczba otworów", "spacing": "Rozstaw środków"})
```

Argument z listą możliwości pokazuje je jako opcje:

```python
import typing

def sheet(paper: typing.Literal["A4", "A3", "A2"] = "A3"):
    ...
```

## Bez polecenia

Plik bez `@pc.command` uruchamia się raz, od razu po Twojej zgodzie. To dobre do jednorazowej pracy, na przykład poprawienia jednego rysunku.

## Warto wiedzieć

- Skrypt pracuje na kopii. Rysunek zmienia się dopiero wtedy, gdy skrypt dobrze się skończy, więc po błędzie albo <kbd>Esc</kbd> zostaje taki, jaki był.
- Pliki zapisane przez skrypt zostają, a cofnięcie ich nie usuwa.
- Możesz używać każdej biblioteki zainstalowanej w Twoim Pythonie, na przykład `openpyxl` do plików Excela.
- Gdy zmienisz plik, program znów zapyta o zgodę.

> Skrypt może zrobić to samo, co każdy inny program na Twoim komputerze. Uruchamiaj tylko te, którym ufasz albo które rozumiesz.

Dalej: [gotowe przepisy](doc:python/recipes) i [lista funkcji](doc:python/api).
