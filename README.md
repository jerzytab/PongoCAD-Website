# 🦧 PongoCAD Website

[![Release of PongoCAD](https://img.shields.io/github/v/release/jerzytab/PongoCAD?label=PongoCAD&color=b5421a)](https://github.com/jerzytab/PongoCAD/releases)
[![Astro 7](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![Vue 3](https://img.shields.io/badge/Vue-3-4FC08D?logo=vuedotjs&logoColor=white)](https://vuejs.org)
[![Languages: English and Polish](https://img.shields.io/badge/languages-English%20%7C%20Polski-3574F0)](#-languages)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](./LICENSE)

![The home page: Open source for CAD, beside the window of PongoCAD](./img/pongocad-website.webp)

> ## 👋 Welcome!
>
> **This repository holds the source code of the website of PongoCAD**, a free and open-source 2D CAD program for
> Windows and Linux.
>
> Here you will find everything you need to **build, change and improve** the website.
>
> ### ⚠️ Looking for the program?
>
> **This repository is _only_ for the website.** The other parts of the project have their own:
>
> - [PongoCAD](https://gitea.jerzytab.pl/jerzytab/PongoCAD) ([GitHub](https://github.com/jerzytab/PongoCAD)) – the program itself
> - [PongoCAD-Marketplace](https://gitea.jerzytab.pl/jerzytab/PongoCAD-Marketplace) – packages of symbols and scripts

![-----------------------------------------------------](./img/orange-gradient.png)

## 📖 Table of Contents

<details open="open">
  <summary>Table of Contents</summary>
  <ol>
    <li><a href="#-project-overview">🚀 Project Overview</a></li>
    <li><a href="#-license">📜 License</a></li>
    <li><a href="#-getting-started">💻 Getting Started</a></li>
    <li><a href="#-folder-structure">📂 Folder Structure</a></li>
    <li><a href="#-after-a-release-of-pongocad">📦 After a Release of PongoCAD</a></li>
    <li><a href="#-languages">🌍 Languages</a></li>
    <li><a href="#️-writing-the-documentation">✍️ Writing the Documentation</a></li>
    <li><a href="#-publishing">🚢 Publishing</a></li>
    <li><a href="#-branches">🌿 Branches</a></li>
    <li><a href="#-contributing">✨ Contributing</a></li>
    <li><a href="#-have-questions">🙋 Have Questions?</a></li>
    <li><a href="#-contributors">🤝 Contributors</a></li>
  </ol>
</details>

![-----------------------------------------------------](./img/orange-gradient.png)

## 🚀 Project Overview

![Three pages: first steps with a command line, download and roadmap](./img/pages.webp)

| Page | English | Polish | What is there |
| :--- | :--- | :--- | :--- |
| 🏠 Home | `/` | `/pl/` | What the program can do, with drawings |
| 📥 Download | `/download/` | `/pl/pobierz/` | Files for every system, chosen by the system of the visitor |
| 🦧 In brief | `/overview/` | `/pl/w-skrocie/` | Facts, parts, formats and the story of the program |
| 📐 First steps | `/first-steps/` | `/pl/pierwsze-kroki/` | A command line that really draws, and more commands |
| 📖 Documentation | `/documentation/` | `/pl/dokumentacja/` | User manual, every command, Python scripts and a developer handbook, with one search |
| 🗺️ Roadmap | `/roadmap/` | `/pl/plan-rozwoju/` | Versions, and what is already done |
| 📝 Changelog | `/changelog/` | `/pl/dziennik-zmian/` | What each version brought, also the one in progress |
| 💬 Community | `/community/` | `/pl/spolecznosc/` | How to report a problem and how to help |

The pages are plain HTML made by Astro. Vue runs only where something moves: the menu, the choice of the system,
the command line and the search in the documentation.

![-----------------------------------------------------](./img/orange-gradient.png)

## 📜 License

This website is licensed under the MIT License. See the [LICENSE](./LICENSE) file for details.

PongoCAD itself has a different license, the
[GNU GPL, version 3 or later](https://github.com/jerzytab/PongoCAD/blob/main/LICENSE).

![-----------------------------------------------------](./img/orange-gradient.png)

## 💻 Getting Started

You need [Node.js](https://nodejs.org) 22.23.4 or newer.

```bash
npm install
npm run dev
```

The website then waits at <http://localhost:4321> and refreshes itself after every change.

| Command | What it does |
| :--- | :--- |
| `npm run dev` | Starts the website on your computer |
| `npm run build` | Checks the types and writes the finished website to `dist/` |
| `npm run preview` | Shows the finished website from `dist/` |

Every push to `development` also puts the website on GitHub Pages, with
[`deploy.yml`](./.github/workflows/deploy.yml). In the settings of the repository on GitHub, **Pages** must have
**GitHub Actions** as its source.

![-----------------------------------------------------](./img/orange-gradient.png)

## 📂 Folder Structure

```plaintext
PongoCAD-Website/
  ├── 🚀  .github/workflows/    # Puts the website on GitHub Pages
  ├── 🖼️  img/                  # Images of this README
  ├── 📄  public/               # Files served as they are (icon, logo)
  ├── 🔧  scripts/              # Reads the help, the library and the decisions of PongoCAD, writes the house as a .pongo file
  ├── 💻  src/
  │   ├── 🖼️  assets/           # Images that Astro makes smaller
  │   ├── 🧩  components/       # Interactive parts in Vue
  │   │   ├── 📐  art/          # Drawings (SVG)
  │   │   ├── 📖  docs/         # Parts of the documentation
  │   │   └── 📄  pages/        # Pages, each with its texts in both languages
  │   ├── 📚  content/docs/     # Chapters of the documentation in Markdown, in en/ and pl/
  │   ├── 🗄️  data/
  │   │   ├── 📝  changelog.ts  # What changed in each version
  │   │   ├── 📚  docs.ts       # Chapters of the documentation, their order and addresses
  │   │   ├── 📖  help.json     # The help of the program, written by scripts/read-help.mjs
  │   │   ├── 📦  release.ts    # Version, files, sizes and SHA-256 sums
  │   │   └── 🔗  site.ts       # Addresses of pages, menu, links to repositories
  │   ├── 🏠  drawings/         # The house shown on the pages, as shapes in millimetres
  │   ├── 🧱  layouts/          # Header, footer and everything around a page
  │   ├── 🧭  pages/            # Makes the addresses of both languages
  │   └── 🎨  styles/           # Colours, type and shared styles
  ├── ⚙️  astro.config.mjs      # Configuration of Astro
  ├── 📜  LICENSE               # License of the website
  └── 📋  package.json          # Commands and dependencies
```

![-----------------------------------------------------](./img/orange-gradient.png)

## 📦 After a Release of PongoCAD

1. Change the version, name, date, files, sizes and SHA-256 sums in [`src/data/release.ts`](./src/data/release.ts).
2. In [`src/data/changelog.ts`](./src/data/changelog.ts) give the version its date and start the next one.
3. Mark what is done in [`src/components/pages/Roadmap.astro`](./src/components/pages/Roadmap.astro).
4. Read the help of the new version into the documentation, with the folder of the PongoCAD repository:
   `node scripts/read-help.mjs ../PongoCAD v0.2.0`. Do not change `src/data/help.json` by hand.
   Then read the Python library and the decisions: `py scripts/read-code.py ../PongoCAD v0.2.0` (`python3` on Linux).
5. Read the chapters in `src/content/docs` that the new version changes. Remove what was said only for the version before it.
6. If the window of the program looks different, write its drawing with `node scripts/write-house.mjs en House.pongo`
   (and `pl Dom.pongo`), open it in PongoCAD and replace the pictures `src/assets/pongocad-window-en.png` and `-pl.png`.
7. Check the "young program" part of [`src/components/pages/Home.astro`](./src/components/pages/Home.astro): it says
   what PongoCAD cannot do yet.

![-----------------------------------------------------](./img/orange-gradient.png)

## 🌍 Languages

English is the default language and lives at `/`, Polish at `/pl/`. The texts of a page are in its file, in the parts
`en` and `pl`, so both are changed in one place. Only the chapters
of the documentation have a file for each language. Names of commands have to be the ones the program really uses.

![-----------------------------------------------------](./img/orange-gradient.png)

## ✍️ Writing the Documentation

A chapter is a Markdown file in `src/content/docs/en` and another in `pl`. A new one also needs a line in
[`src/data/docs.ts`](./src/data/docs.ts). In the text you can write:

| You write | You get |
| :--- | :--- |
| `{TRIM}` | The command in the language of the page, linked to its description. The build stops if there is no such command |
| `{since:0.2}` | A mark with the version that brought it; in a line of its own it is said in words |
| `[layers](doc:manual/layers)` | A link to a chapter; add `#heading` for a part of it |
| `[download](page:download)` | A link to another page of the website |
| `[license](repo:LICENSE)` | A link to a file of PongoCAD |

What is on the branch `development` of PongoCAD but not released yet is described too, with that mark. For new commands the
mark is made by itself: read the help and the code with `origin/development` as the last word of the two commands
[above](#-after-a-release-of-pongocad). When a version gets its date in the changelog, the marks change to “Since version…”.

![-----------------------------------------------------](./img/orange-gradient.png)

## 🚢 Publishing

`npm run build` writes ordinary static files to `dist/`. Any web server can serve them.

| Variable | When to set it |
| :--- | :--- |
| `SITE_URL` | The public address. It turns on the canonical and language links for search engines |
| `BASE_PATH` | Only when the website is in a subfolder, such as `/PongoCAD-Website` |

![-----------------------------------------------------](./img/orange-gradient.png)

## 🌿 Branches

The repository follows git flow, like PongoCAD itself:

- `development` is where work goes on; send changes here
- `main` holds released versions only, and appears with the first one

![-----------------------------------------------------](./img/orange-gradient.png)

## ✨ Contributing

Corrections of texts are as welcome as code. Start a branch from `development`, keep one change in one pull request and
run `npm run build` before you send it. The
[guide for contributors](https://github.com/jerzytab/PongoCAD/blob/main/CONTRIBUTING.md) and the
[code of conduct](https://github.com/jerzytab/PongoCAD/blob/main/CODE_OF_CONDUCT.md) of PongoCAD apply here too.

![-----------------------------------------------------](./img/orange-gradient.png)

## 🙋 Have Questions?

About the website: open an [issue here](https://gitea.jerzytab.pl/jerzytab/PongoCAD-Website/issues).
About the program: open an [issue of PongoCAD](https://github.com/jerzytab/PongoCAD/issues).

![-----------------------------------------------------](./img/orange-gradient.png)

## 🤝 Contributors

- [Krzysztof Łągiewczyk](https://gitea.jerzytab.pl/jerzytab) – author of PongoCAD and of this website

The layout of the website and of this README was inspired by [QGIS](https://github.com/qgis/QGIS-Website).

![-----------------------------------------------------](./img/orange-gradient.png)

Made with 🧡 for everybody who draws.
