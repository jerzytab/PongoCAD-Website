---
title: Selecting and editing
description: Picking objects, moving and copying them, trimming, grips and undoing.
---
## Selecting

You can select first and start a command later, or the other way round.

- **A click** adds an object, <kbd>Shift</kbd> and a click takes it out.
- **Two clicks beside objects** draw a window. To the right it takes what is whole inside, to the left also what it only touches.
- **Dragging** with the button held draws a lasso of any shape. The direction matters in the same way.
- <kbd>Ctrl</kbd>+<kbd>A</kbd> takes everything, <kbd>Esc</kbd> nothing.

In a large drawing {QSELECT} finds objects by kind, layer or color, and {FILTER} by several conditions, such as circles with a radius over 50.

## Moving, copying, repeating

{MOVE}, {COPY}, {ROTATE}, {SCALE} and {MIRROR} work alike: select the objects, press <kbd>Enter</kbd>, give the points. The base point is the point you hold the objects by, so a corner or a center is a good choice.

{ARRAY} repeats objects in rows and columns, around a point or along a line. {OFFSET} draws a parallel line or a larger outline at a given distance.

## Fitting lines together

| Command | What it does |
| --- | --- |
| {TRIM} | cuts off what sticks out between crossings |
| {EXTEND} | lengthens to the nearest object |
| {FILLET} | rounds a corner; with radius 0 it makes a sharp one |
| {CHAMFER} | cuts a corner |
| {JOIN} | makes one object of several |
| {BREAK} | makes a gap |
| {STRETCH} | moves a part of a drawing, and the lines that lead to it follow |

Several parts at once {since:0.2}: in {TRIM} and {EXTEND} hold the mouse button and drag across everything that is to go or to be extended.

## Grips

A selected object shows blue squares. Click one and move it, or type a length. This is the quickest way to change one line or the radius of a circle.

## Properties

{PROPERTIES}, or <kbd>Ctrl</kbd>+<kbd>1</kbd>, opens a panel with all that can be changed in the selected objects: the layer, the color, the length, the text. A change is made in all of them at once. {MATCHPROP} gives objects the look of another one.

## Groups

{GROUP} joins objects, so that a click on one selects all. They keep their layers, and {UNGROUP} separates them. If the same thing repeats many times in a drawing, make a [block](doc:manual/blocks) instead.

## Undoing

<kbd>Ctrl</kbd>+<kbd>Z</kbd> takes back the last step and <kbd>Ctrl</kbd>+<kbd>Y</kbd> does it again. A whole script is one step.
