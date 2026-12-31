---
title: Formaty plików
description: Co jest w plikach .pongo i .pongopack i jak odczytać rysunek we własnym programie.
---
## Rysunek: .pongo

Plik `.pongo` to skompresowany JSON. Składa się z trzech części:

| Bajty | Co to |
| --- | --- |
| 8 | sygnatura `PONG\r\n\x1a\n` |
| 4 | długość tekstu przed kompresją |
| reszta | JSON skompresowany przez zlib |

To wystarczy, żeby odczytać go w Pythonie bez PongoCAD:

```python
import json
import sys
import zlib
from pathlib import Path

data = Path(sys.argv[1]).read_bytes()
if data.startswith(b"PONG\r\n\x1a\n"):
    data = zlib.decompress(data[12:])  # 8 bajtów sygnatury, 4 długości
drawing = json.loads(data)
print(drawing["schema_version"], "obiekty:", len(drawing["entities"]))
```

Plik bez sygnatury jest czytany jako zwykły JSON. Twój program może więc zapisać rysunek bez kompresji, a PongoCAD go otworzy.

## Co jest w JSON-ie

```json
{
  "format": "pongocad-drawing",
  "schema_version": 14,
  "layers": [{ "id": 7, "name": "Ściany" }],
  "entities": [
    { "id": 1, "type": "line", "layer": 7, "color": "bylayer", "start": [0, 0], "end": [5000, 0] }
  ]
}
```

To tylko fragment, który pokazuje budowę. Najlepszym wzorem jest rysunek zapisany w PongoCAD i odczytany powyższym skryptem.

- Długości są w jednostkach rysunku, a oś Y prowadzi w górę.
- `schema_version` mówi, jaka wersja formatu jest potrzebna. Pliku nowszego niż program nie da się otworzyć: pojawia się komunikat, zamiast odczytu tylko części.
- Zawartość może odczytać każdy: kompresja jej nie chroni.

Odczyt i zapis są w `src/io/native`.

## Paczka: .pongopack

[Paczka](doc:manual/symbols) to jeden plik z tekstem JSON: opis, rysunek, którego bloki są symbolami, i skrypty. Nie jest archiwum, więc instalowanie nie zapisze plików poza jej folderem. Więcej w [decyzji o paczkach](repo:docs/adr/0052-packages.md).

## DXF

DXF czyta i zapisuje biblioteka libdxfrw, schowana za interfejsami `IDxfReader` i `IDxfWriter` w `src/io/dxf`. PongoCAD zapisuje tekstowy DXF AutoCAD-a 2007 (AC1021). To, czego nie udało się odczytać, jest liczone i pokazywane użytkownikowi.

## DWG

{since:0.2}

DWG zamienia na DXF i z powrotem program `pongocad-dwg`, zbudowany ze źródeł LibreDWG. Działa jako osobny proces, więc uszkodzony plik nie zamknie PongoCAD. Zapis jest w formacie AutoCAD-a 2004, a wynik zostaje odczytany i porównany z rysunkiem, zanim zastąpi plik. Musi leżeć obok `PongoCAD.exe`.

## Historia: .pongohistory

{since:0.2}

Zapisane wersje rysunku są w jednym pliku CBOR: lista dat, opisów i całych plików `.pongo`. Dla rysunku `plan.pongo` to `plan.pongohistory`, a dla `plan.dxf` to `plan.dxf.pongohistory`.

## Dane i mapy w DXF

{since:0.2}

[Dane obiektów](doc:manual/data) są w DXF jako dane rozszerzone aplikacji `PONGOCAD_DATA`. Układ współrzędnych i lista map to rekordy `PONGOCAD_COORDINATE_SYSTEM` i `PONGOCAD_MAPS`. Inne programy mogą ich nie pokazywać.

Do automatycznej pracy na plikach [skrypty w Pythonie](doc:python/recipes) są często łatwiejsze niż własny program.
