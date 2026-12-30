---
title: Blocks
description: Draw once and insert many times, also with numbers and adjustable sizes.
picture: blocks
---
## Making a block

A block is a symbol made of several objects: a door, a screw, a title block. Change it once, and all its insertions change.

1. Draw the symbol. Objects on layer `0` take the layer they are inserted on.
2. Type {BLOCK} and give it a name.
3. Point at the base point, by which you will hold it, for example the hinge of a door.
4. Select the objects.

{INSERT} puts the block into the drawing, with a scale and a rotation. {BLOCKS} lists all of them.

## Changing a block

Double-click an insertion. The block editor opens. Make the change, save with {BSAVE} and return with {BCLOSE}.

## Attributes

An attribute is a text that differs in each insertion, such as the number of a room.

1. Type {ATTDEF} and give it a name, a question and a default value.
2. Place it beside the symbol.
3. Make a block of the symbol and the attribute together.

Change the values in {PROPERTIES} or with {EATTEDIT}. {DATAEXTRACTION} lists them in a table.

## One block, many sizes

A door does not need a separate block for each width. In the block editor:

1. Add a parameter with {BPARAMETER}, for example the length of the opening.
2. Say with {BACTION} what changes with it: what stretches, moves, turns or repeats.
3. Save the block.

An insertion now has a grip that changes its width. {BLOOKUPTABLE} adds a list of ready sizes, such as D70, D80 and D90.

## One block, many looks

{BVSTATE} keeps several looks in one block, for example a door from above and from the front. Hide what does not belong to a look with {BVHIDE}. The look is chosen for each insertion.

## Between drawings

{WBLOCK} saves a block as a drawing. To collect symbols for yourself or for others, make a [package](doc:manual/symbols).
