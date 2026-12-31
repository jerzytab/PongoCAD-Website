---
title: Solving problems
description: The most common surprises and what to do about them.
---
## I cannot see my drawing

Type {ZOOMEXTENTS}. If the screen is still empty, turn on all the layers with {LAYON} and {LAYTHW}. If the drawing shrinks to a dot, something lies very far away: select it with a window and erase it.

## A command does nothing

Look at the command line. The program is probably waiting for a point, a number or a selection. <kbd>Enter</kbd> ends the selection of objects, <kbd>Esc</kbd> cancels, <kbd>F1</kbd> explains.

Is the console gone? <kbd>Ctrl</kbd>+<kbd>9</kbd> brings it back.

## The program does not know the command

Names belong to the language of the program: {TRIM} in one is not the same word as in the other. Type the English name with an underscore, `_TRIM`, or look for the command in the [list](doc:reference/commands).

## I cannot select or erase an object

Its layer may be locked: use {LAYULK} and click the object. If a click selects a whole set, it is a group or a block. Turn off the selection of groups with {PICKSTYLE}, or double-click the block to edit it.

## The cursor jumps

Snapping is on. Turn off object snap with <kbd>F3</kbd>, or steps with <kbd>F9</kbd>.

## Lines go only level and upright

Ortho is on. Turn it off with <kbd>F8</kbd>.

## A hatch does not find the area

The outline has a gap. See [Hatches](doc:manual/texts#hatches).

{AUDIT} finds gaps {since:0.2}. Set the largest gap that is a mistake, click a problem to see it, and press **Repair Selected**. The same window shows lines that cover each other and those that could be one object.

## Dimensions or texts cannot be seen

They are too small for the scale of the drawing. See [Too small or too large](doc:manual/dimensions#too-small-or-too-large).

## A dashed line looks solid

The dashes are too short or too long for the size of the drawing. Change them all with {LTSCALE}. In a plan drawn in millimetres try 10, then 20 or 50.

## The printout has the wrong scale

Check the scale of the view in {PROPERTIES}, and choose "actual size" in the window of the printer.

## I cannot see the map

{since:0.2}

Check in this order:

- the layer is ticked in the panel of {MAP}, and {MAPZOOM} shows it,
- the [coordinate system](doc:manual/maps#the-coordinate-system) and the unit of the drawing are right,
- the project area is not somewhere else: {MAPAREA} and <kbd>Enter</kbd> bring back whole maps,
- for a map from the internet: there is a connection, and you have allowed the server.

## Scripts do not work

PongoCAD needs Python 3.11 or newer installed on the computer. If you have it and the program does not find it, choose it in {OPTIONS}, under **Scripts**. See [Your first script](doc:python/start).

## It is still wrong

[Report the problem](https://github.com/jerzytab/PongoCAD/issues), also with the {REPORTBUG} command. Write what you did, what happened and what you expected, and add a small drawing that shows it. Remove personal data first. A security problem goes [another way](repo:SECURITY.md).
