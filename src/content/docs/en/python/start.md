---
title: First script in Python
description: A command of your own in Python, from an empty file to a row of holes with dimensions.
picture: holes
---
## What you need

Install [Python](https://www.python.org/downloads/) 3.11 or newer. PongoCAD finds it by itself. If you have several, choose one in {OPTIONS}, under **Scripts**. You do not install the `pongocad` library: it comes with the program.

## Write it

Save this as `holes.py`:

```python
import pongocad as pc


@pc.command("HOLES", title="Row of holes")
def holes(count: int = 5, spacing: float = 20.0, diameter: float = 8.0):
    start = pc.ask_point("First hole")
    layer = pc.layers.ensure("Holes", color="red")
    circles = []
    for i in range(count):
        circles.append(pc.add_circle(start + (i * spacing, 0), diameter / 2, layer=layer))

    below = start - (0, diameter / 2 + 12)
    for left, right in zip(circles, circles[1:]):
        pc.add_linear_dimension(left.center, right.center, below)
    print(f"Holes: {count}")
```

## Run it

1. Drag the file onto the window of PongoCAD, or choose it with {SCRIPT}.
2. The program shows which commands the file adds and asks what to do. **Install** keeps them for the next starts, **Only Now** until you close the program.
3. Type `HOLES`. The program asks for the number, the spacing and the diameter, and then for the first hole.

Does something look wrong? {UNDO} takes back everything the script did, in one step.

## How it works

- `@pc.command` makes a function a command. The name must be different from the built-in ones.
- **Arguments become questions.** The type says what can be typed, and the default is taken with <kbd>Enter</kbd>.
- `pc.ask_point` waits for a click or typed coordinates.
- `pc.layers.ensure` takes a layer, or makes it when there is none.
- `print` writes in the console of PongoCAD.

Better questions are given in `labels`:

```python
@pc.command("HOLES", title="Row of holes", labels={"count": "How many holes", "spacing": "Distance between centers"})
```

An argument with a list of choices shows them as options:

```python
import typing

def sheet(paper: typing.Literal["A4", "A3", "A2"] = "A3"):
    ...
```

## Without a command

A file without `@pc.command` runs once, right after you agree. This is good for a single job, such as correcting one drawing.

## Good to know

- The script works on a copy. The drawing changes only when the script ends well, so an error or <kbd>Esc</kbd> leaves it as it was.
- Files saved by a script stay, and undoing does not remove them.
- You can use any library installed in your Python, for example `openpyxl` for Excel files.
- After you change the file, the program asks for your consent again.

> A script can do whatever your other programs can. Run only those you trust or understand.

Next: [ready recipes](doc:python/recipes) and the [list of functions](doc:python/api).
