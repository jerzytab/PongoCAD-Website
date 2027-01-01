---
title: Comparing and versions
description: What has changed between two drawings and how to go back to an old version.
---
{since:0.2}

## Comparing two files

A drawing came back from somebody else and you do not know what was changed in it? Open yours, type {COMPARE} and choose the other file, `.pongo` or `.dxf`.

| Color | Meaning |
| --- | --- |
| green | added |
| red | removed |
| orange | changed, with the old shape in a dashed line |

Click a difference on the list to see it in the drawing. **Take Over Selected** makes it in yours, and the rest stays as it was. {UNDO} takes back all that was taken over.

If the colors seem the wrong way round, tell in the window whether that file is newer or older.

> Different properties of layers and contents of blocks are only named, not taken over. In files from other programs a moved object may be shown as removed and added.

## Versions of a drawing

Instead of files such as `plan2`, `plan_final` and `plan_final_new`, save versions:

1. Type {SAVEVERSION} before a larger change.
2. Write what is in this version, for example "before moving the windows".

This does not save the drawing itself. <kbd>Ctrl</kbd>+<kbd>S</kbd> still does that.

The versions are in one file beside the drawing, for example `plan.pongohistory`. When you move or rename the drawing, do the same with that file. When you send the drawing, you can leave it out.

## Going back to an old version

{HISTORY} opens a panel with the list of versions. If the drawing is in a git repository, press **Only this file** first.

- **A click** shows what that version changed.
- **A double click** compares it with the drawing. You can bring back what you choose.
- **Open as a Copy** shows the whole old version in a new tab and leaves the drawing alone.
- **Two versions** selected with <kbd>Ctrl</kbd> can be compared with each other.

## Git

Commits, branches and sending to a server have [their own chapter](doc:manual/git).
