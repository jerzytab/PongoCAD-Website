---
title: AutoLISP
description: Uruchamianie programów .lsp z AutoCAD-a i pisanie własnych.
---
{since:0.2}

## Uruchamianie programu

Przeciągnij plik `.lsp` na okno PongoCAD albo wybierz go poleceniem {SCRIPT}. Po wyrażeniu zgody wpisz nazwę jego polecenia. W pliku to słowo po `c:`, więc `(defun c:OTWORY` dodaje `OTWORY`.

Wyrażenie możesz też wpisać od razu w linii poleceń. Zaczyna się od nawiasu:

```lisp
(* 2 (+ 120 35))
```

{UNDO} cofa wszystko, co zrobiło jedno uruchomienie, a <kbd>Esc</kbd> je zatrzymuje. Do AutoLISP nie potrzebujesz Pythona.

> Program może czytać, zmieniać i usuwać pliki. Uruchamiaj tylko te, którym ufasz.

## Własne polecenie

Napisz je w [edytorze skryptów](doc:python/editor). To rysuje rząd otworów:

```lisp
; Rząd otworów
(defun c:OTWORY ( / start count spacing i)
  (setq start (getpoint "\nPierwszy otwór: ")
        count (getint "\nIle otworów: ")
        spacing (getdist start "\nRozstaw: ")
        i 0)
  (repeat count
    (command "_.CIRCLE" (polar start 0.0 (* i spacing)) 4.0)
    (setq i (1+ i)))
  (princ))
```

Nazwy poleceń ze znakiem `_` działają w każdym języku programu. Nazwy po ukośniku to zmienne tylko tego programu.

## Zmienianie obiektów

To ustawia wysokość wszystkich tekstów jednowierszowych:

```lisp
(defun c:WYSOKOSCI ( / height set i data)
  (setq height (getreal "\nNowa wysokość: ")
        set (ssget "_X" '((0 . "TEXT")))
        i 0)
  (if set
    (repeat (sslength set)
      (setq data (entget (ssname set i)))
      (entmod (subst (cons 40 height) (assoc 40 data) data))
      (setq i (1+ i))))
  (princ))
```

Liczby to kody z DXF: 0 to rodzaj obiektu, 8 warstwa, a 40 wysokość tekstu albo promień okręgu.

## Mierzenie

Suma długości zaznaczonych linii, polilinii i łuków:

```lisp
(defun c:SUMADL ( / set i object total)
  (setq set (ssget '((0 . "LINE,LWPOLYLINE,ARC")))
        i 0
        total 0.0)
  (if set
    (repeat (sslength set)
      (setq object (ssname set i)
            total (+ total (vlax-curve-getDistAtParam object (vlax-curve-getEndParam object)))
            i (1+ i))))
  (princ (strcat "\nRazem: " (rtos total 2 2)))
  (princ))
```

## Co działa

| Część języka | Obsługa |
| --- | --- |
| Liczby, teksty, listy, pliki, `load` | tak |
| `getpoint`, `getdist`, `getkword`, `entsel`, `ssget` | tak |
| `(command ...)` | tak, bez opcji, których nie ma w PongoCAD |
| `entget`, `entmod`, `entmake`, tabele warstw i bloków | tak, dla większości rodzajów obiektów |
| `vlax-curve-...` | tak |
| Reszta Visual LISP, `vla-...` | nie |
| Okna dialogowe, DCL | nie |
| Dane rozszerzone, kod `-3`, i słowniki | nie |
| Skompilowane pliki `.fas` i `.vlx` | nie |

Gdy program używa czegoś, czego nie ma, zatrzymuje się i podaje nazwę.

## AutoLISP czy Python?

AutoLISP wybierz, gdy masz już w nim programy albo potrzebujesz czegoś krótkiego. Do nowych, większych lepszy jest [Python](doc:python/start): ma więcej bibliotek i prościej pyta o wartości.
