---
title: How the code is organized
description: Modules, the way of a command from the keyboard to the drawing, and where to add your own.
---
## Modules

A module may use only those below it. The lower ones do not know about windows, so they can be tested quickly.

| Module | What it does |
| --- | --- |
| `src/app` | starts the program |
| `src/ui` | windows, panels and the drawing area, Qt Widgets |
| `src/assistant` | the AI chat |
| `src/automation` | scripts in Python and AutoLISP, macros |
| `src/lisp` {since:0.2} | the AutoLISP interpreter, without Qt and without knowing of windows |
| `src/tools` | commands that ask for points and draw |
| `src/io` | `.pongo`, DXF, packages and patterns |
| `src/io/geo` {since:0.2} | maps: GeoPackage, SHP, GML, GeoJSON and the answers of WMS, WMTS and WFS services |
| `src/io/pdf` {since:0.2} | lines from pages of PDF files, for snapping |
| `src/io/dwg` {since:0.2} | `pongocad-dwg`, a separate program that turns DWG into DXF and back |
| `src/geodesy` {since:0.2} | coordinate systems of maps, the PROJ library |
| `src/core/snap` | snapping and ortho |
| `src/core/commands` | changes of a drawing that can be undone |
| `src/core/model` | the drawing: objects, layers, styles |
| `src/core/index` | finding objects by place |
| `src/core/geometry` | points, lines, arcs and calculations |
| `src/core/text` | the language of the program |

Nothing in `src/core` and `src/tools` uses Qt. Neither do the modules of maps and PDF: they read files and answers of servers, and `src/ui` does the downloading.

## The way of a command

What happens when somebody types `LINE`:

1. The main window finds the name in the table of commands and starts a **tool**.
2. The tool asks for points. It returns a preview as data, and the drawing area only paints it.
3. When it has all it needs, the tool makes a **Command** object.
4. The `UndoStack` executes it. Only commands change a `Document`, so everything can be undone.
5. The document updates its index, and the drawing area paints again only what changed.

## Rules worth knowing first

- The model counts in units of the drawing, with Y up. Pixels are only in `ui::Viewport`.
- Numbers with a fraction are compared with `isClose()`, never with `==`.
- To find objects in a place, ask `Document::queryEntities()` instead of looping over all of them.
- A command without an implementation is grayed out. The interface does not pretend.

## Adding a command

1. **The name**, English and Polish, with short names: `src/tools/src/CommandCatalog.cpp`.
2. **The tool**: a class based on `tools::Tool` in `src/tools`. A similar one is the best pattern.
3. **The help**: `src/tools/src/CommandHelp.cpp`. It also makes the [list of commands](doc:reference/commands) on this website.
4. **Polish texts**: `src/core/text/src/Polish*.cpp`. A test finds missing translations.
5. **A test** in `tests/tools`.
6. **The menu or toolbar** in `src/ui`, connected with `MainWindow::bindCommand`.

## Read more

The full description is in [architecture.md](repo:docs/architecture.md), and the reasons behind it in the [decisions](doc:developer/decisions).
