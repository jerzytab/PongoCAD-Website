---
title: Comparing and versions
description: What has changed between two drawings, saved versions, and working with git.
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

{HISTORY} opens a panel with the list of versions.

- **A click** shows what that version changed.
- **A double click** compares it with the drawing. You can bring back what you choose.
- **Open as a Copy** shows the whole old version in a new tab and leaves the drawing alone.
- **Two versions** selected with <kbd>Ctrl</kbd> can be compared with each other.

## Git

Git is a program that keeps the history of a whole folder and can send it to a server. If you do not know it, the versions described above are enough.

{COMMIT} opens a panel with the files changed since the last commit:

1. Click a drawing to see what has changed in it.
2. Tick the files. Changed drawings are ticked at once, other files are not.
3. Write what has changed and press **Commit** or **Commit and Send**.

The drawing is not in a repository? **Create Repository** makes one in its folder, and **Add Server** tells where to send it. The commits are then seen in the panel of {HISTORY}, together with the saved versions.

Git has to be installed separately. Getting the commits of others, branches and merging are left to other programs.

> Everybody who has access to the repository sees the old versions too. Deleting a file later does not remove them.
