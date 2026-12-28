# JulSql — Portfolio

Zelda-like (NES) portfolio: explore a pixel-art overworld where each project in production is a place
to discover. Bilingual French / English, React + TypeScript + Vite.

<p align="center">
  <img src="docs/screenshots/title.png" alt="Title screen" width="49%">
  <img src="docs/screenshots/overworld.png" alt="Explorable overworld" width="49%">
</p>

Sound effects by HelpTheWretched ([noproblo.dayjo.org/zeldasounds](https://noproblo.dayjo.org/zeldasounds/)),
from *The Legend of Zelda: Ocarina of Time* (catalogue: [SOUNDS.md](SOUNDS.md)).

## Features

- Explorable overworld with keyboard or touch D-pad; walk onto a place to open its project
- Three realms: websites, applications, tools
- Accessible list view
- French / English (browser language, or `?lang=fr` / `?lang=en`)

## Getting started

### Prerequisites

Node.js and npm (CI uses Node 26).

### Installation

```bash
git clone https://github.com/julsql/portfolio.git
cd portfolio
npm install
```

### Run

```bash
npm run dev        # http://localhost:5173
npm run build      # type check + production build into dist/
npm run preview
docker compose -f docker-compose-local.yml up --build   # http://localhost:8011
```

## Usage

To add a project: an entry in `src/data/projects.ts`, a landmark in `src/data/scenes.ts` and its texts
in `src/i18n/locales/{fr,en}.json` under `projects.<id>`.

## Tests

```bash
npm run test
```

## Deployment

A push to `main` pushes the image to GHCR and **redeploys production** on k3s.
