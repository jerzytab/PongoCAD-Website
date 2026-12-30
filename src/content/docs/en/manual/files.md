---
title: Files, DXF and DWG
description: Saving, exchanging drawings with other programs and getting them back after a failure.
---
## Which format

| Format | What for |
| --- | --- |
| `.pongo` | your work. It keeps everything and takes little space |
| `.dxf` | exchange with AutoCAD and other programs |
| `.pdf` | for people who only look or print |

Keep the original in `.pongo` and save a DXF only to give it to somebody. DXF does not hold everything that PongoCAD can do.

## DWG files

PongoCAD 0.1 does not open DWG. Ask the author for a DXF, or change the file in a program that reads DWG and saves DXF, and open the result. DWG is planned; see the [roadmap](page:roadmap).

## DXF

{OPEN} opens a DXF like any drawing. If some objects could not be read, the program says how many and of what kind. It then asks for a new name when saving, so that the original is not damaged.

{SAVEAS} saves a DXF in the format of AutoCAD 2007, which newer programs read too. {IMPORT} adds objects from another file to the open drawing.

After opening somebody else's file check one known length with {DIST}. If it is 1000 times too small or too large, the author used another unit: use {SCALE}.

## Sending a drawing

{ETRANSMIT} makes one `.zip` with the drawing, its underlays, images and, if you wish, a PDF, a DXF and the fonts.

A drawing may contain personal data: the author in {DWGPROPS}, names of owners, addresses. Look before you send it.

## Saving and getting back

- <kbd>Ctrl</kbd>+<kbd>S</kbd> saves. An interrupted save does not damage the previous version.
- The program makes copies of unsaved drawings by itself every few minutes. You set how often in {OPTIONS}.
- After a failure PongoCAD offers to recover them at the next start. {DRAWINGRECOVERY} asks again.

> Version 0.1 is young. Keep copies of important drawings in another place too.

## Keeping a drawing tidy

{AUDIT} finds empty texts, duplicates and missing files. {PURGE} removes unused blocks, layers and styles.
