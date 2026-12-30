---
title: Sheets and printing
description: Views in chosen scales, a frame and a title block, printing and PDF.
picture: sheet
---
## The model and sheets

In the **Model** you draw at full size. A **sheet** is a piece of paper on which you arrange views of the model, each in its own scale. The tabs are at the bottom of the window, and one drawing may have many sheets.

## From a drawing to a sheet

1. Click **+** beside the tabs, or type {LAYOUT}.
2. Set the paper, its direction and margins with {PAGESETUP}.
3. Type {MVIEW} and draw a rectangle: a window onto the model.
4. Select the frame of the view and choose its scale in {PROPERTIES}, for example 1:50.
5. Draw the frame and the title block on the sheet, in real millimetres.

Double-click inside a view to move what it shows, and press <kbd>Esc</kbd> to leave it. {SCALELISTEDIT} adds scales that are not on the list.

> After setting the scale, do not zoom inside the view: this changes the scale. Panning is safe.

## Different layers in views

A layer can be frozen in one view only, for example furniture in the plan of walls. {LAYVPI} leaves the layer of the object you click in one view and freezes it in the others.

## A title block for many drawings

Draw it once on a sheet and save the file. {LAYOUTTEMPLATE} adds that sheet to another drawing, with its paper, frame and views. The scale, the date and the name of the file can be [fields](doc:manual/texts#fields), which fill themselves in.

## Printing and PDF

| Command | Result |
| --- | --- |
| {PRINT} | on a printer, after a preview |
| {EXPORTPDF} | the open sheet or the model as a PDF |
| {PUBLISH} | all sheets in one PDF |

Printing in black is in {PAGESETUP}. When you print a PDF from another program, choose "actual size" there. "Fit to page" spoils the scale. Check it with a ruler on one dimension.
