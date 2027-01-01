---
title: Script editor
description: Writing and running scripts in the program, with a terminal and changes from git.
---
{since:0.2}

## Write and run

1. Type {SCRIPTEDITOR} and choose a new script: **Program in AutoLISP** or **Script in Python**. It starts with a small example that works.
2. Change it and press <kbd>F5</kbd>. The program goes to the drawing and runs what is in the editor, also when it is not saved.
3. If there is an error, you come back to the line where it happened.

{UNDO} takes back everything the script did in the drawing. To keep its commands after the program is closed, press the last button on the bar of the editor.

## Keys

| Keys | What they do |
| --- | --- |
| <kbd>F5</kbd> | runs the script |
| <kbd>Ctrl</kbd>+<kbd>S</kbd> | saves the script |
| <kbd>Ctrl</kbd>+<kbd>F</kbd>, <kbd>F3</kbd> | finds a text and goes to the next place |
| <kbd>Ctrl</kbd>+<kbd>/</kbd> | turns lines into a comment and back |
| <kbd>Tab</kbd>, <kbd>Shift</kbd>+<kbd>Tab</kbd> | move lines to the right and to the left |
| <kbd>Alt</kbd>+<kbd>F12</kbd> | opens and hides the terminal |

## A script from somebody else

A file opened from the disk runs only after you agree. A script can read, change and delete files, so run only those you trust.

## The terminal

<kbd>Alt</kbd>+<kbd>F12</kbd> opens the shell of the system under the script, in its folder. You can for example install a Python library there:

```powershell
python -m pip install openpyxl
```

<kbd>Ctrl</kbd>+<kbd>C</kbd> copies the selected text, and when nothing is selected, stops the program. Neither scripts nor the AI chat can use the terminal.

## Changes in a script

If the script is in a [git repository](doc:manual/git), bars at the line numbers show the changes since the last commit: green for new lines, blue for changed and red for removed ones. Hold the cursor over a bar to see the earlier text.

The editor does not suggest names and cannot go through a program step by step. Text that was not saved is lost in a crash, so save often.
