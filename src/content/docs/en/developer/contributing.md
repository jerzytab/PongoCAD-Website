---
title: Contributing
description: How a change gets into PongoCAD, and how to help without writing code.
---
## Without code

- [Report a problem](https://github.com/jerzytab/PongoCAD/issues) with a small drawing that shows it.
- Tell us how you use PongoCAD. It helps to decide what comes next.
- Share symbols in the [Marketplace](doc:manual/symbols#sharing-in-the-marketplace).
- Correct texts of the program, the documents or [this website](https://gitea.jerzytab.pl/jerzytab/PongoCAD-Website).

## A change in the code

1. For anything larger **open an issue first**, so that nobody works in vain.
2. [Build the program](doc:developer/build) and make a branch from `development`.
3. Write a test that shows the problem, and then the code.
4. Run the [tests](doc:developer/tests) related to your change.
5. Send a pull request to `development`. One change in one request.

The automatic checks build the program on Linux and Windows and run all the tests. The maintainer reads the change and gives reasons for the decision in the request.

## Names of commits

They follow [Conventional Commits](https://www.conventionalcommits.org):

```text
feat: a table can be sorted by a column
fix: the hatch keeps its angle after mirroring
docs: how to build on Fedora
test: an empty DXF file
```

## Branches

| Branch | What is there |
| --- | --- |
| `main` | released versions only |
| `development` | current work; send changes here |
| `feature/...` | one change, from `development` |
| `release/...` | preparing a version |
| `hotfix/...` | an urgent repair of a released version |

## Style

- The code, comments and tests are in English. Polish texts of the program are in the dictionary, `src/core/text/src/Polish*.cpp`.
- `clang-format` arranges the code; its settings are in the repository.
- Small functions and readable names. A comment says why, not what.
- Expected errors are returned with `std::expected`. Exceptions are for mistakes of the programmer.

All the rules are in [CLAUDE.md](repo:CLAUDE.md).

## What can be accepted

Only what you have the right to share. Icons, fonts, patterns and drawings taken from closed programs cannot be accepted. You keep the copyright to your work and share it under the license of the project, [GPL-3.0-or-later](repo:LICENSE).

Everybody follows the [code of conduct](repo:CODE_OF_CONDUCT.md).
