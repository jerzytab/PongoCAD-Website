---
title: Texts, tables and hatches
description: Descriptions with formatting, tables that count and fills of areas.
---
## Texts

{MTEXT} writes a text of many lines, with bold, lists and fractions. {TEXT} is for short notes of one line. Double-click a text to change it.

The font and the usual height are in a style, {STYLE}. Change the style, and all its texts change.

### How high

A text has to be readable on paper. Multiply the height you want there by the scale: 2.5 mm at 1:50 is 125 units. If a drawing is printed in several scales, check **Annotative** in the style: you then give the height on paper, and the program does the rest. The current scale is on the status bar.

## Fields

{FIELD} puts in a text that updates itself, such as the area of a room, the date or the name of the file. When you move a wall outlined by a polyline, the area corrects itself. If the object is erased, the field shows `####`. It can also show the [data of an object](doc:manual/data), such as the number of a plot {since:0.2}.

## Tables

{TABLE} opens a window like a small spreadsheet. A cell that begins with `=` is a formula:

```text
=B2*C2
```

The **Field...** button puts in a value from the drawing. Double-click a table to change it later.

{DATAEXTRACTION} counts what the drawing is made of, for example how many doors of each kind there are, and saves it as a table or a CSV file for a spreadsheet. Such a list does not change with the drawing, so make it at the end.

## Hatches

1. Type {HATCH} and choose a pattern, a scale and an angle.
2. Click inside a closed area, or choose **Objects** and click its edges.

Too dense or solid black? Enlarge the scale. If the program finds no area, its outline has a gap: zoom to the corners, or draw a closed outline with {BOUNDARY} or {PLINE}.

{GRADIENT} fills with a smooth passage of colors, and {WIPEOUT} covers what lies below. {DRAWORDER} decides what is on top.
