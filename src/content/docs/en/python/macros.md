---
title: Macros
description: A few commands under one name or shortcut, without programming.
---
{since:0.2}

## Your first macro

If you keep typing the same commands, save them as a macro.

1. Type {MACRO} and press **New**.
2. Give it a name, for example `FRAME`.
3. Type the commands, each in its own line.
4. Set a shortcut if you wish, and save.

From now on `FRAME` in the command line does it all at once. {UNDO} takes back the whole macro in one step, and <kbd>Esc</kbd> stops it.

## How to write lines

First the command, and after spaces the answers to its questions, in the same order as in the console:

```text
RECTANG 0,0 420,297
```

| You write | It means |
| --- | --- |
| `?` | the macro waits until you point at a place or an object, or type something |
| `""` | Enter alone |
| `"Ground floor"` | an answer of several words |
| `P` and `""` | the objects selected before the macro was started |

When a line does not finish its command, you finish it, and then the macro goes on.

## Examples

**A frame of an A3 sheet with a margin:**

```text
RECTANG 0,0 420,297
RECTANG 20,5 415,292
```

**A circle of radius 10 in the place you point at:**

```text
CIRCLE ? 10
```

**The layer `Center` made current, and then a line drawn by hand:**

```text
LAYER S Center ""
LINE
```

Commands that usually open a window, such as {LAYER}, take the letters of options from AutoCAD in a macro. Here `S` means "set current". The layer has to exist already, and `Center` is in every new drawing.

## When a macro is not enough

A macro does not calculate, repeat or check conditions. Press **Open in Script Editor** and you will see it as a small program in [AutoLISP](doc:python/lisp), which you can extend. The command will still work, but the window of macros no longer shows a program changed into something more.

> Options stay in a macro as you typed them. A macro with Polish letters of options works only in the Polish program.
