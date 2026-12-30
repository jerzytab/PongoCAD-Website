---
title: Dimensions
description: Measures that follow objects, chains, leaders and their size on paper.
picture: plan
---
## The first dimension

{DIM} draws the dimension that suits what you click: a length for a line, a diameter for a circle. Move the cursor to where the dimension line should be and click.

When you want a particular kind:

| Command | What it measures |
| --- | --- |
| {DIMLINEAR} | the horizontal or vertical distance |
| {DIMALIGNED} | the real distance between two points |
| {DIMANGULAR} | an angle |
| {DIMRADIUS}, {DIMDIAMETER} | a circle or an arc |
| {DIMORDINATE} | the X or Y of a point |

## Many at once

- {DIMCONTINUE} makes a chain: each dimension starts where the last one ended.
- {DIMBASELINE} counts all of them from one line.
- {QDIM} dimensions many selected objects at once.
- {DIMSPACE} sets equal distances between dimension lines.

## They follow objects

A dimension whose points you snapped to an object follows it: move the wall, and the number changes. If one does not, tie it again with {DIMREASSOCIATE}.

You can change the text in {PROPERTIES}. `<>` stands for the measured value, so `<> min.` gives "5000 min.". Do not type numbers by hand: they will not change with the drawing.

## Too small or too large

The sizes in a style are millimetres on paper. Type {DIMSTYLE} and choose one of two ways:

- **Overall scale**: enter 50 to print at 1:50. Simple and good for one scale.
- **Annotative**: the same dimensions are right on sheets in different scales. Set the current scale on the status bar.

In the same window you set arrows or strokes, decimal places and the separator.

## Leaders

{MLEADER} draws an arrow with a description. {MLEADERALIGN} puts several in one line, and {MLEADERCOLLECT} joins several with a common text into one. Their look is in {MLEADERSTYLE}.

> A dimension can also **drive** the shape instead of only describing it. See [Constraints](doc:manual/constraints).
