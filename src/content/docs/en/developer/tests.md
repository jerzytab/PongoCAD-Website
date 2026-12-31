---
title: Tests
description: Running the tests you need, measuring speed and checks made before a change is accepted.
---
## Running

```sh
ctest --preset debug
```

The whole set takes long. While working, run only the tests related to your change, by a part of the name:

```sh
ctest --preset debug -R "hatch"
```

A test program can also be started alone. It is written with [Catch2](https://github.com/catchorg/Catch2), so it understands names and tags:

```sh
build/debug/tests/pongocad_tests "[trim]"
build/debug/tests/pongocad_tests --list-tags
```

## Test programs

| Program | What it checks |
| --- | --- |
| `pongocad_tests` | geometry, the model, commands and tools, without windows |
| `pongocad_io_tests` | reading and writing files |
| `pongocad_ui_tests` | windows and the drawing area |
| `pongocad_automation_tests` | scripts in Python |
| `pongocad_assistant_tests` | the AI chat, without connecting to a provider |

To run tests of windows without showing them, set `QT_QPA_PLATFORM=offscreen`.

## Writing a test

The folder `tests` mirrors `src`. First write a test that fails, then correct the code. The name says what should hold:

```cpp
TEST_CASE("A line knows its length", "[line]") {
    const Line line{{0.0, 0.0}, {3.0, 4.0}};
    CHECK(isClose(line.length(), 5.0));
}
```

## Errors of memory

```sh
cmake --preset asan-ubsan
cmake --build --preset asan-ubsan
ctest --preset asan-ubsan
```

This build is slower, but it shows reading outside an array or using something already deleted.

## Speed

Benchmarks are run by hand, in a `release` build:

```sh
build/release/tests/pongocad_benchmarks "[!benchmark]"
build/release/pongocad_ui_benchmarks "[!benchmark]"
```

They work on 50 thousand objects. Give the numbers from before and after in the pull request, when it is about speed.

## Damaged files

On Linux with Clang, a few programs feed PongoCAD with spoiled files, from drawings and packages to maps and PDF, and look for crashes:

```sh
cmake --preset fuzz
cmake --build --preset fuzz
sh tests/fuzz/run.sh build/fuzz/tests/fuzz 60
```

A file that breaks the program is left in the folder `found`. Attach it to the issue, unless it shows a [security problem](repo:SECURITY.md).

## Automatic checks

Every push to `main` and `development` and every pull request is built and tested on Linux, also with the checks of memory, and on Windows. The [results](https://github.com/jerzytab/PongoCAD/actions) are public.
