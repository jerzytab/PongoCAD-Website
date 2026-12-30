# PongoCAD website

The website of [PongoCAD](https://github.com/jerzytab/PongoCAD), a free and open-source 2D CAD program.
Made with [Astro](https://astro.build) and [Vue](https://vuejs.org), in Polish (`/`) and English (`/en/`).

```
npm install
npm run dev       # http://localhost:4321
npm run build     # checks the types and writes the site to dist/
```

`dist/` holds plain static files for any web server.

| Variable | Use |
| :--- | :--- |
| `SITE_URL` | public address, turns on canonical and language links |
| `BASE_PATH` | only when the site is in a subfolder, such as `/PongoCAD-Website` |

## Where things are

- `src/data/release.ts`: version, files, sizes and SHA-256 sums. **Change it after every release.**
- `src/data/site.ts`: addresses of pages, menu and links to repositories
- `src/components/pages/`: pages, each with its texts in both languages
- `src/components/*.vue`: the interactive parts: menu, choice of the system, command line
- `src/components/art/`: drawings (SVG)

## Branches

The repository follows git flow, like PongoCAD itself: work goes on in `development`, and `main` holds released
versions only. It is empty until the first one.
