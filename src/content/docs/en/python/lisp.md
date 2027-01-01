---
title: AutoLISP
description: Running .lsp programs made for AutoCAD and writing your own.
---
{since:0.2}

## Running a program

Drag a `.lsp` file onto the window of PongoCAD, or choose it with {SCRIPT}. After you agree, type the name of its command. In the file it is the word after `c:`, so `(defun c:HOLES` adds `HOLES`.

You can also type an expression straight into the command line. It begins with a bracket:

```lisp
(* 2 (+ 120 35))
```

{UNDO} takes back all that one run did, and <kbd>Esc</kbd> stops it. You do not need Python for AutoLISP.

> A program can read, change and delete files. Run only those you trust.

## A command of your own

Write it in the [script editor](doc:python/editor). This one draws a row of holes:

```lisp
; Row of holes
(defun c:HOLES ( / start count spacing i)
  (setq start (getpoint "\nFirst hole: ")
        count (getint "\nHow many: ")
        spacing (getdist start "\nSpacing: ")
        i 0)
  (repeat count
    (command "_.CIRCLE" (polar start 0.0 (* i spacing)) 4.0)
    (setq i (1+ i)))
  (princ))
```

Names of commands with `_` work in every language of the program. The names after the slash are variables of this program only.

## Changing objects

This one sets the height of all single-line texts:

```lisp
(defun c:HEIGHTS ( / height set i data)
  (setq height (getreal "\nNew height: ")
        set (ssget "_X" '((0 . "TEXT")))
        i 0)
  (if set
    (repeat (sslength set)
      (setq data (entget (ssname set i)))
      (entmod (subst (cons 40 height) (assoc 40 data) data))
      (setq i (1+ i))))
  (princ))
```

The numbers are codes of DXF: 0 is the kind of object, 8 the layer and 40 the height of a text or the radius of a circle.

## Measuring

The sum of lengths of the lines, polylines and arcs you select:

```lisp
(defun c:SUMLENGTHS ( / set i object total)
  (setq set (ssget '((0 . "LINE,LWPOLYLINE,ARC")))
        i 0
        total 0.0)
  (if set
    (repeat (sslength set)
      (setq object (ssname set i)
            total (+ total (vlax-curve-getDistAtParam object (vlax-curve-getEndParam object)))
            i (1+ i))))
  (princ (strcat "\nTotal: " (rtos total 2 2)))
  (princ))
```

## What works

| Part | Support |
| --- | --- |
| Numbers, texts, lists, files, `load` | yes |
| `getpoint`, `getdist`, `getkword`, `entsel`, `ssget` | yes |
| `(command ...)` | yes, without options that PongoCAD does not have |
| `entget`, `entmod`, `entmake`, tables of layers and blocks | yes, for most kinds of objects |
| `vlax-curve-...` | yes |
| Other Visual LISP, `vla-...` | no |
| Dialog windows, DCL | no |
| Extended data, code `-3`, and dictionaries | no |
| Compiled `.fas` and `.vlx` files | no |

When a program uses something that is missing, it stops and says the name of it.

## AutoLISP or Python?

AutoLISP is good when you already have programs in it, or need something short. For new, larger ones choose [Python](doc:python/start): it has more libraries and asks for values in a simpler way.
