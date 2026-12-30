---
title: Constraints
description: Parallel stays parallel, and a typed dimension changes the shape.
---
## When they help

Without constraints you move each line yourself. With them you say once what should always hold, and the rest fits itself: lines stay parallel, circles keep a common center, a plate keeps its proportions. They pay off for parts and details that come in many sizes.

## Shape

1. Type {GEOMCONSTRAINT} and choose what should hold, for example **Parallel**.
2. Click the object that stays as it is.
3. Click the one that fits itself to it.

{AUTOCONSTRAIN} finds joined ends, level lines and right angles in a finished drawing and ties them at once. Small signs beside objects show what ties them, and {CONSTRAINTBAR} shows or hides the signs.

## Size

{DIMCONSTRAINT} adds a dimension that you can change. Double-click it, type another number, and the objects change.

Instead of a number you can type a formula with names of other dimensions:

```text
Width / 2
```

{PARAMETERS} shows them all in a table. There you can also add a variable for a number used in many places, such as the thickness of a sheet.

## An example: a plate with a hole

1. Draw a rectangle with {RECTANG} and a circle in it.
2. Tie the rectangle with {AUTOCONSTRAIN}.
3. Dimension its sides with {DIMCONSTRAINT} and name them `Width` and `Height`.
4. Dimension the distances from the corner to the center of the circle with `Width / 2` and `Height / 2`.
5. Change `Width` in {PARAMETERS}. The hole stays in the middle.

## When something will not move

Two constraints may contradict each other, or everything is already fixed. Select the objects and remove what ties them with {DELCONSTRAINT}, then add again only what you need.
