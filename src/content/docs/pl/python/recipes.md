---
title: Przepisy w Pythonie
description: "Krótkie skrypty do skopiowania i zmiany: dane z pliku, wiele rysunków naraz, arkusze i zestawienia."
---
Zapisz przepis jako plik `.py` i przeciągnij go na okno PongoCAD. Więcej przykładów jest [w repozytorium](repo:docs/skrypty/).

## Punkty z pliku CSV

Plik ma kolumny `nazwa`, `x` i `y`, oddzielone przecinkami. Każdy wiersz staje się punktem z podpisem. Jeśli plik pochodzi z polskiego Excela i ma średniki, dodaj `delimiter=";"` w `DictReader`.

```python
import csv

import pongocad as pc


@pc.command("PUNKTYCSV", title="Punkty z pliku CSV")
def csv_points(height: float = 2.5):
    path = pc.ask_files("Plik z punktami", filter="CSV (*.csv)")[0]
    layer = pc.layers.ensure("Punkty", color="green")
    with open(path, newline="", encoding="utf-8-sig") as file:
        for row in csv.DictReader(file):
            place = pc.Point(float(row["x"]), float(row["y"]))
            pc.add_point(place, layer=layer)
            pc.add_text(row["nazwa"], place + (height, height), height, layer=layer)
```

## Długości linii według warstw

Sumuje linie, polilinie i łuki, a wynik wstawia jako tabelę.

```python
from collections import defaultdict

import pongocad as pc


@pc.command("DLUGOSCI", title="Długości według warstw")
def lengths():
    total = defaultdict(float)
    for entity in pc.entities():
        if entity.type in ("line", "polyline", "arc"):
            total[entity.layer] += entity.length
    rows = [["Warstwa", "Długość"]] + [[name, round(value, 2)] for name, value in sorted(total.items())]
    pc.add_table(rows, pc.ask_point("Lewy górny narożnik"), title="Długości")
```

## Arkusz z widokiem i PDF

```python
import pongocad as pc


@pc.command("SZYBKIARKUSZ", title="Arkusz i PDF")
def quick_sheet():
    layout = pc.add_layout(paper="A3", view=False)
    with layout:
        low, high = layout.printable
        width, height = high - low
        pc.add_rectangle(low, width, height)
        pc.add_view(low + (5, 5), width - 10, height - 10, scale="1:50")
    path = pc.ask_save_file("Zapisz PDF", name="arkusz.pdf", filter="PDF (*.pdf)")
    pc.drawing().export_pdf(path, layout)
```

## Jedna zmiana w całym folderze

Otwiera każdy rysunek bez pokazywania go, ustawia wysokość tekstów i zapisuje kopie w podfolderze.

```python
import pongocad as pc


@pc.command("WYSOKOSCI", title="Wysokość tekstów w folderze")
def text_heights(height: float = 3.5):
    folder = pc.ask_folder("Folder z rysunkami")
    out = folder / "poprawione"
    out.mkdir(exist_ok=True)
    for path in sorted(folder.glob("*.pongo")):
        try:
            with pc.open_drawing(path) as drawing:
                pc.update(pc.entities("text"), height=height)
                drawing.save(out / path.name)
        except pc.Error as error:
            print(f"Pominięto {path.name}: {error}")
        else:
            print(path.name)
```

## Blok z numerem

Tworzy blok z atrybutem i wstawia go z kolejnymi numerami.

```python
import pongocad as pc


@pc.command("NUMERY", title="Numery w kółkach")
def numbers(first: int = 1, last: int = 5, radius: float = 4.0):
    if all(block.name != "Numer" for block in pc.blocks()):
        circle = pc.add_circle((0, 0), radius)
        text = pc.add_attribute("NR", (-radius / 2, -radius / 2), height=radius)
        pc.define_block("Numer", [circle, text])
    for number in range(first, last + 1):
        pc.insert_block("Numer", pc.ask_point(f"Miejsce numeru {number}"), attributes={"NR": number})
```

> Gdy przerwiesz skrypt klawiszem <kbd>Esc</kbd>, rysunek zostanie taki, jaki był wcześniej. Podaj więc od razu właściwy ostatni numer.
