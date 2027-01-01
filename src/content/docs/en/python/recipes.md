---
title: Python recipes
description: "Short scripts to copy and change: data from a file, many drawings at once, sheets and lists."
---
Save a recipe as a `.py` file and drag it onto the window of PongoCAD. More examples, with descriptions in Polish, are [in the repository](repo:docs/skrypty/).

## Points from a CSV file

The file has the columns `name`, `x` and `y`. Each row becomes a point with its name.

```python
import csv

import pongocad as pc


@pc.command("CSVPOINTS", title="Points from a CSV file")
def csv_points(height: float = 2.5):
    path = pc.ask_files("File with points", filter="CSV (*.csv)")[0]
    layer = pc.layers.ensure("Points", color="green")
    with open(path, newline="", encoding="utf-8-sig") as file:
        for row in csv.DictReader(file):
            place = pc.Point(float(row["x"]), float(row["y"]))
            pc.add_point(place, layer=layer)
            pc.add_text(row["name"], place + (height, height), height, layer=layer)
```

## Lengths of lines by layer

Adds up lines, polylines and arcs and puts the result in a table.

```python
from collections import defaultdict

import pongocad as pc


@pc.command("LENGTHS", title="Lengths by layer")
def lengths():
    total = defaultdict(float)
    for entity in pc.entities():
        if entity.type in ("line", "polyline", "arc"):
            total[entity.layer] += entity.length
    rows = [["Layer", "Length"]] + [[name, round(value, 2)] for name, value in sorted(total.items())]
    pc.add_table(rows, pc.ask_point("Upper left corner"), title="Lengths")
```

## A sheet with a view and a PDF

```python
import pongocad as pc


@pc.command("QUICKSHEET", title="Sheet and PDF")
def quick_sheet():
    layout = pc.add_layout(paper="A3", view=False)
    with layout:
        low, high = layout.printable
        width, height = high - low
        pc.add_rectangle(low, width, height)
        pc.add_view(low + (5, 5), width - 10, height - 10, scale="1:50")
    path = pc.ask_save_file("Save the PDF", name="sheet.pdf", filter="PDF (*.pdf)")
    pc.drawing().export_pdf(path, layout)
```

## One change in a whole folder

Opens every drawing without showing it, sets the height of texts and saves copies beside the originals.

```python
import pongocad as pc


@pc.command("TEXTHEIGHTS", title="Text height in a folder")
def text_heights(height: float = 3.5):
    folder = pc.ask_folder("Folder with drawings")
    out = folder / "corrected"
    out.mkdir(exist_ok=True)
    for path in sorted(folder.glob("*.pongo")):
        try:
            with pc.open_drawing(path) as drawing:
                pc.update(pc.entities("text"), height=height)
                drawing.save(out / path.name)
        except pc.Error as error:
            print(f"Skipped {path.name}: {error}")
        else:
            print(path.name)
```

## A numbered block

Makes a block with an attribute and inserts it with the next numbers.

```python
import pongocad as pc


@pc.command("NUMBERS", title="Numbers in circles")
def numbers(first: int = 1, last: int = 5, radius: float = 4.0):
    if all(block.name != "Number" for block in pc.blocks()):
        circle = pc.add_circle((0, 0), radius)
        text = pc.add_attribute("NO", (-radius / 2, -radius / 2), height=radius)
        pc.define_block("Number", [circle, text])
    for number in range(first, last + 1):
        pc.insert_block("Number", pc.ask_point(f"Place of number {number}"), attributes={"NO": number})
```

> If you stop a script with <kbd>Esc</kbd>, the drawing stays as it was before. So give the right last number at once.
