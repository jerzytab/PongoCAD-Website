---
title: Data of objects
description: The number of a plot, the diameter of a pipe or the date of a check, kept with the object and used in filters and tables.
---
{since:0.2}

## When it helps

A plot is not only an outline, but also a number, an owner and an area. A pipe has a diameter and a year. You can keep such things with the object itself instead of writing them beside it.

If the value is to be seen at every symbol, an [attribute of a block](doc:manual/blocks#attributes) is simpler.

## A set of fields

1. Type {DATASETS} and press **Add Set**. Name it, for example `Plots`.
2. Add fields and choose their kinds:

| Kind | For example |
| --- | --- |
| Text | the owner |
| Number | an area, a diameter |
| Date | `2026-12-30`, always year-month-day |
| List | `field; forest; house` |
| Yes or no | connected to water |

A set belongs to the drawing. Deleting a field deletes its values; the program says in how many objects, and {UNDO} brings them back.

## Filling in

1. Select objects and open {PROPERTIES}.
2. In the part **Data** choose **Add set**.
3. Type the values. With many objects selected you fill them in all at once.

Objects [taken over from a map](doc:manual/maps#data-and-taking-over) have their set filled in already.

## Finding

{FILTER} finds objects by their data: plots larger than 1000, pipes from before 1990, or those where something is not filled in.

## Showing it in the drawing

- {FIELD} inserts a text with a value, for example the number in the middle of a plot. Change the data and the text changes by itself.
- {DATAEXTRACTION} makes a table of a set, with one row for each object. Tick **With lengths and areas from the drawing** to compare what was typed with what is measured. The table does not follow later changes, so make it at the end.

## Exchange with others

The data is saved in `.pongo` and `.dxf` files. {MAPEXPORT} takes it to QGIS.

> Names of owners are personal data. Before you send a drawing, check whether the recipient should get them.
