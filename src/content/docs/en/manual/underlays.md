---
title: Underlays and images
description: Another drawing, a map or a scan in the background, set to scale.
---
## Another drawing as an underlay

{XATTACH} shows another `.pongo` or `.dxf` drawing in yours without copying it. When its file changes, the underlay changes too. This way one person draws the plan and another adds the wiring on top of it.

- {EXTERNALREFERENCES} lists the underlays and tells whether their files are in place.
- {XCLIP} shows only a part of one.
- {XBIND} makes it an ordinary block, which no longer needs the file.

## A scan or a photo

1. Type {IMAGEATTACH}, choose the file and point at its lower left corner.
2. Type {FITIMAGE} to give it the right scale and position.
3. Click a known point on the image and say where it should be. Do the same with a second one, best far from the first.

For a scanned plan with a wall 5 metres long, the first point is one end of the wall at `0,0`, and the second is the other end at `5000,0`.

{IMAGECLIP} cuts off the margins, {IMAGEADJUST} changes brightness and contrast, and {TRANSPARENCY} lets the drawing show through see-through parts of a PNG. Put the image on a locked layer, so that you do not move it by accident.

## When a file is missing

The drawing remembers where the files are. If you move or send it alone, the underlays will be missing. {ETRANSMIT} packs the drawing with all of them into one `.zip`.
