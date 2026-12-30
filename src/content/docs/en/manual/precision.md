---
title: Drawing precisely
description: Units, typed points, snapping and guides, so that lines really meet.
---
## Draw at full size

Draw everything in its real size and think about paper later. A wall of 5 metres is 5000 units when you draw in millimetres. The scale is chosen only on a [sheet](doc:manual/sheets).

{UNITS} sets the unit of the drawing and how numbers look. It does not change the size of objects.

## Typed points

| You type | You get |
| --- | --- |
| `100,50` | the point with X 100 and Y 50 |
| `@100,50` | 100 to the right and 50 up from the last point |
| `100<45` | 100 from the last point at an angle of 45° |
| `100` | 100 from the last point towards the cursor |

Decimals have a dot, `12.5`, because the comma separates X from Y. <kbd>Tab</kbd> opens boxes at the cursor for the length and the angle.

The quickest way to draw a wall: start {LINE}, point in the right direction, type the length, press <kbd>Enter</kbd>.

## Snapping to objects

Snapping catches ends, middles, centers and crossings. <kbd>F3</kbd> turns it on and off, and {OSNAP} chooses what is caught.

For one point only, type the kind when the program asks for a point: `END`, `MID`, `CEN`. <kbd>Shift</kbd> and the right mouse button show the whole list.

> A line that only looks connected causes trouble later: an area cannot be counted and a hatch runs out. Snap instead of aiming by eye.

## Level, upright and at an angle

- <kbd>F8</kbd>, ortho: lines go only along the axes.
- <kbd>F10</kbd>, polar tracking: the cursor catches chosen angles.
- <kbd>F11</kbd>, object tracking: hold the cursor on a point for a moment, then move away level or upright from it.
- <kbd>F7</kbd> shows the grid, <kbd>F9</kbd> makes the cursor jump in equal steps.

## Guides

{XLINE} draws a line without ends and {RAY} one that begins at a point. Keep them on a layer of their own, which you can hide or not print.

## Your own axes

For a building that stands at an angle, set the axes along its wall with {UCS}. Typed points and ortho then follow them. {UCSWORLD} goes back to the ordinary ones.

## Checking

{DIST} measures between two points, {AREA} counts an area, and {ID} shows the coordinates of a point. {LIST} tells everything about an object.
