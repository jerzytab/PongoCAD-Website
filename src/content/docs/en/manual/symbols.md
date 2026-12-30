---
title: Symbols and packages
description: Ready symbols from the Marketplace, and how to share your own.
---
## Installing symbols

1. Type {MARKETPLACE}. The program downloads the list of packages.
2. Search by the name of a package or of a symbol, and install.
3. Open the Library panel with {LIBRARY} or <kbd>Ctrl</kbd>+<kbd>2</kbd>, choose a symbol and point at its place.

A symbol becomes an ordinary block of the drawing. Whoever gets your file does not need the package.

> For map signs set the scale of the map and the unit of the drawing at the top of the panel. Then the signs have the right size.

You can also install a `.pongopack` file from your disk, in the same window under **Add from File**.

## Your own package

1. Open or draw a file with your blocks and insert each of them once. Every inserted block becomes a symbol.
2. Type {PACKAGE}, fill in the name, the author, the license and the description.
3. Save the `.pongopack` file.

You can give this file to others at once, or use it on another computer.

## Sharing in the Marketplace

The Marketplace is a public [repository on Gitea](https://gitea.jerzytab.pl/jerzytab/PongoCAD-Marketplace). Propose your package there with a pull request; you need an account on that server.

Share only what you drew yourself or have the right to pass on. Symbols copied from closed programs cannot be accepted.

## Packages with scripts

A package can contain [Python scripts](doc:python/start). They are not run by themselves: the program asks you first, also after an update of the package.
