---
title: Layers
description: Keep walls, dimensions and texts apart, so that you can hide, lock and print them separately.
---
## What they are for

A layer gathers objects that belong together: walls, furniture, dimensions. It gives them a common color, linetype and lineweight, and lets you hide all of them with one click.

A small plan may need only these:

| Layer | What is on it |
| --- | --- |
| Walls | thick lines |
| Doors and windows | thinner lines |
| Furniture | thin gray lines |
| Dimensions | dimensions and leaders |
| Texts | names and descriptions |
| Guides | helpful lines, not printed |

## Making layers

1. Type {LAYER}.
2. Add a layer, give it a name, a color, a linetype and a lineweight.
3. Choose the current layer. New objects go to it.

The list on the toolbar shows the current layer. When objects are selected, choosing a layer there moves them to it.

> Leave the color and linetype of objects at ByLayer. Then a change of the layer changes all of them. {SETBYLAYER} brings back objects that have their own.

## Hiding and locking

- **Off** hides a layer. **Frozen** hides it too, and can be set for one view on a sheet.
- **Locked** objects are seen but cannot be changed by accident.
- **Not printed** objects are seen only on the screen.

You do not have to look for names on the list. These commands take a click on an object:

| Command | What happens to its layer |
| --- | --- |
| {LAYMCUR} | becomes current |
| {LAYOFF} | is hidden; {LAYON} shows all again |
| {LAYISO} | only it stays; {LAYUNISO} brings back the rest |
| {LAYLCK} | is locked; {LAYULK} unlocks it |

## Saved settings

{LAYERSTATE} saves the settings of all layers under a name, for example "For the electrician", and brings them back. {LAYERP} undoes only the last change of layers.

## Tidying up

{LAYMRG} joins layers, {LAYDEL} deletes a layer with its objects, and {PURGE} removes layers that nothing uses.
