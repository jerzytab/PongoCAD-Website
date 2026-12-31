---
title: File formats
description: What is inside .pongo and .pongopack, and how to read a drawing in your own program.
---
## A drawing: .pongo

A `.pongo` file is JSON, compressed. It consists of three parts:

| Bytes | What |
| --- | --- |
| 8 | the signature `PONG\r\n\x1a\n` |
| 4 | the length of the text before compression |
| the rest | the JSON, compressed with zlib |

This is enough to read it in Python, without PongoCAD:

```python
import json
import sys
import zlib
from pathlib import Path

data = Path(sys.argv[1]).read_bytes()
if data.startswith(b"PONG\r\n\x1a\n"):
    data = zlib.decompress(data[12:])  # 8 bytes of the signature, 4 of the length
drawing = json.loads(data)
print(drawing["schema_version"], len(drawing["entities"]), "objects")
```

A file without the signature is read as plain JSON. So your own program can write a drawing without compressing it, and PongoCAD will open it.

## What the JSON has

```json
{
  "format": "pongocad-drawing",
  "schema_version": 14,
  "layers": [{ "id": 7, "name": "Walls" }],
  "entities": [
    { "id": 1, "type": "line", "layer": 7, "color": "bylayer", "start": [0, 0], "end": [5000, 0] }
  ]
}
```

This is only a fragment, to show the shape. The best pattern is a drawing saved by PongoCAD and read with the script above.

- Lengths are in units of the drawing, and Y goes up.
- `schema_version` tells which version of the format is needed. A file newer than the program is refused with a message, instead of being read in part.
- Anybody can read the content: compression does not protect it.

The reading and writing are in `src/io/native`.

## A package: .pongopack

A [package](doc:manual/symbols) is one file of JSON text with a description, a drawing whose blocks are the symbols, and scripts. It is not an archive, so installing it cannot write files outside its folder. More in [the decision about packages](repo:docs/adr/0052-packages.md).

## DXF

DXF is read and written with libdxfrw, behind the interfaces `IDxfReader` and `IDxfWriter` in `src/io/dxf`. PongoCAD writes text DXF of AutoCAD 2007 (AC1021). What it could not read is counted and shown to the user.

## DWG

{since:0.2}

DWG is turned into DXF and back by the program `pongocad-dwg`, built from the sources of LibreDWG. It runs as a separate process, so a damaged file cannot close PongoCAD. Files are written in the format of AutoCAD 2004, and the result is read back and compared with the drawing before it replaces a file. The program has to lie beside `PongoCAD.exe`.

## History: .pongohistory

{since:0.2}

Saved versions of a drawing are in one CBOR file: a list of dates, descriptions and whole `.pongo` files. For `plan.pongo` it is `plan.pongohistory`, and for `plan.dxf` it is `plan.dxf.pongohistory`.

## Data and maps in DXF

{since:0.2}

The [data of objects](doc:manual/data) is in DXF as extended data of the application `PONGOCAD_DATA`. The coordinate system and the list of maps are the records `PONGOCAD_COORDINATE_SYSTEM` and `PONGOCAD_MAPS`. Other programs may not show them.

For automatic work with files [Python scripts](doc:python/recipes) are often easier than your own reader.
