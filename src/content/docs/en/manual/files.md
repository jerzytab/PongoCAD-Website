---
title: Files, DXF and DWG
description: Saving, exchanging drawings with other programs and getting them back after a failure.
---
## Which format

| Format | What for |
| --- | --- |
| `.pongo` | your work. It keeps everything and takes little space |
| `.dxf` | exchange with AutoCAD and other programs |
| `.dwg` {since:0.2} | when somebody asks for a DWG |
| `.pdf` | for people who only look or print |

Keep the original in `.pongo` and save a DXF only to give it to somebody. DXF does not hold everything that PongoCAD can do.

## DWG files

{since:0.2}

{OPEN} opens a DWG like any drawing, and <kbd>Ctrl</kbd>+<kbd>S</kbd> saves it back in the same file. Before the program replaces somebody else's file for the first time, it keeps it beside with " - original" in the name.

- It is saved in the format of AutoCAD 2004, which newer versions open too.
- Dynamic blocks become plain ones, as they look now, and constraints are lost.
- Objects of programs such as Civil 3D and 3D solids are left out. The program says how many of what it left out.

So keep your own work in `.pongo` and make a DWG for others with {EXPORTDWG}. It saves a copy and leaves your drawing in its own file. After saving, the program checks by itself whether anything is missing in the copy.

A DWG can also be attached as an underlay ({XATTACH}) or added to a drawing ({IMPORT}).

### In version 0.1

PongoCAD 0.1 does not open DWG. Ask the author for a DXF, or change the file in a program that reads DWG and saves DXF, and open the result.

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

Older versions of a drawing and comparing files are in [Comparing and versions](doc:manual/versions). {since:0.2}

> Version 0.1 is young. Keep copies of important drawings in another place too.

## Keeping a drawing tidy

{AUDIT} finds empty texts, duplicates and missing files. It also finds [gaps in outlines and lines over each other](doc:manual/problems#a-hatch-does-not-find-the-area) {since:0.2}. {PURGE} removes unused blocks, layers and styles.
