---
title: Draw a room
description: "Your first real drawing in about ten minutes: walls, a door, a window, a dimension and a PDF."
picture: room
---
This is what you will draw. The room is 5 by 4 metres, and 1 unit of the drawing is 1 millimetre. Start a new drawing and type the lines below, pressing <kbd>Enter</kbd> after each. An empty line is <kbd>Enter</kbd> alone: it ends the command.

> The names are those of the English version of the program. If yours is in Polish, change the language of this page, and the names change too.

## Walls

One closed polyline goes along the inside, turns through the opening of the door and comes back outside. The walls are 250 thick.

```text
PLINE
1000,0
0,0
0,4000
5000,4000
5000,0
1900,0
@0,-250
5250,-250
5250,4250
-250,4250
-250,-250
1000,-250
C
```

`5000,4000` is a place in the drawing: X, a comma, Y. `@0,-250` is counted from the last point: 250 down. `C` closes the shape.

Do you see only a part of it? Type {ZOOMEXTENTS}.

## The door

The leaf is a line 900 long, and its way is an arc drawn from the center:

```text
LINE
1000,0
@0,900

ARC
C
1000,0
1900,0
1000,900
```

## The window

```text
RECTANG
1750,4000
@1500,250
LINE
1750,4125
@1500,0

```

## A dimension

Dimensions have their size on paper, here for a printout at 1:50. Type {DIMSTYLE}, set **Overall scale** to 50 and press OK. Then:

```text
DIMLINEAR
0,-250
5000,-250
2500,-900
```

The first two points are measured, the third one says where the dimension line goes.

## A text

The place, the height, the rotation and the words. The empty line at the end finishes the command.

```text
TEXT
2300,2000
200
0
Room

```

How large is the room? Type {AREA} and give its four inside corners: `0,0`, `5000,0`, `5000,4000` and `0,4000`, then <kbd>Enter</kbd>. The answer is 20000000 square millimetres, that is 20 m².

## To a PDF

1. Save the drawing with <kbd>Ctrl</kbd>+<kbd>S</kbd>.
2. Click **+** beside the Model tab at the bottom. This makes a sheet.
3. Type {MVIEW} and draw a rectangle on the sheet. The room appears in it.
4. Select the frame of the view and set its scale to 1:50 in {PROPERTIES}.
5. Type {EXPORTPDF}, look at the preview and choose the name of the file.

## What next

- Fill the walls with {HATCH}.
- Put the walls, the door and the texts on [separate layers](doc:manual/layers).
- Make the door a [block](doc:manual/blocks), so that you draw it only once.
