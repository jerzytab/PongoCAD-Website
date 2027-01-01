---
title: Version control (git)
description: Commits, the history of a project, branches and merging the work of several people.
---
{since:0.2}

## What git gives you

Git remembers the states of a whole folder: drawings, scripts and other files. Each such state, a commit, has an author, a date and a description. Commits can be sent to a server, such as GitHub.

For one drawing on one computer, [versions of a drawing](doc:manual/versions#versions-of-a-drawing) are enough. Git helps when a project has many files or several people work on it.

Git is a separate program. Install it from [git-scm.com](https://git-scm.com).

## A repository

1. Save the drawing in the folder of the project.
2. Type {COMMIT} to open the panel.
3. Choose **Create a git repository...**, or **Share on GitHub, GitLab...** to give a server at once.

The address of the server is that of an empty repository which you create there first. Git itself asks for the password, and PongoCAD does not see it.

## A commit

1. Tick files on the list. Changed drawings and scripts are ticked at once, new files are not.
2. Click a file to see what has changed in it. In a drawing added objects are green and removed ones red.
3. Write what has changed, for example "windows moved by 20 cm".
4. Press **Commit** or **Commit and Push**. The second one also sends the commits to the server.

**A double click** on a file shows both versions side by side. **Roll Back** brings the ticked files back from the last commit, so your changes in them that were not committed are lost.

## History

{HISTORY} shows the commits of the whole repository. Click a commit and then a file to see the changes. Two commits selected with <kbd>Ctrl</kbd> can be compared. **Only this file** leaves the versions of the open drawing or script on the list.

## Branches

A branch is a separate line of work, for example a variant with a larger terrace. Changes on it do not touch the main version.

1. Click the name of the branch in the corner above the list of files.
2. Choose **New Branch...** or one that is there.

Open files are read again. Git does not let you switch when your changes would be lost. Make a commit first then.

## Merging branches

1. Go to the branch that is to get the changes.
2. Choose **Merge Changes...** and the other branch. The program says at once how many files will come and how many questions there are.
3. Where both branches changed the same thing, a tab shows your version, the other one and the result. Choose **Keep Mine**, **Take the Other** or **Keep Both**.
4. Press **Finish Merging**.

Files change only at the end, so you can give up until then. If one person moves a door and another changes its color, both changes are joined without a question.

> The program does not know whether the result makes sense as a design, for example when one person moves a wall and another puts a window in it. After merging look through the list of changed files. **Withdraw the Merge** works until you make another commit or push the changes.

## What is not here

Getting the commits of others from a server has to be done in another program or in a terminal, with `git pull`. In a repository shared with others, do that before pushing.

PDF and DWG files and images are not merged: one of the two versions is chosen. So keep drawings in `.pongo`.

> Whoever has access to the repository also sees all the old versions and the e-mail addresses of the authors. Deleting a file later does not remove them.
