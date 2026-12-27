# JulSql — Portfolio 🗡️

> Interactive **Zelda-like (NES)** portfolio: explore a pixel-art overworld where each project in
> production is a place to discover. Bilingual **FR / EN**, React + TypeScript + Vite.

[![Tests](https://github.com/julsql/portfolio/actions/workflows/tests.yml/badge.svg)](https://github.com/julsql/portfolio/actions/workflows/tests.yml)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-ready-2496ED?logo=docker&logoColor=white)

## 📸 Preview

<p align="center">
  <img src="docs/screenshots/title.png" alt="Title screen" width="49%">
  <img src="docs/screenshots/overworld.png" alt="Explorable overworld" width="49%">
</p>

## ✨ Features

- **Explorable overworld**: move your hero (arrows / ZQSD / WASD, or the touch D-pad). Walk onto a
  place to open the project card (Zelda-like "bump" interaction).
- **3 realms**: 🏰 Websites · 🗿 Applications · 🪙 Tools.
- Alternative **list view** (accessible, mobile, SEO) through the 📜 button.
- **FR/EN i18n** (`react-i18next`): browser language (French by default), forced with `?lang=fr` or
  `?lang=en`.
- **My projects in production**, with a direct link to each site from the title screen.

## 🛠️ Stack

| Layer      | Technology                            |
| ---------- | ------------------------------------- |
| UI         | React 19 + TypeScript                 |
| Build      | Vite 8                                |
| i18n       | i18next + react-i18next               |
| Tests      | Vitest + Testing Library              |
| Style      | Plain CSS (pixel art, NES fonts)      |
| Production | Docker (multi-stage) → nginx          |

## 🚀 Getting started

Prerequisites: Node.js and npm (CI and the Docker image use Node 26).

```bash
git clone https://github.com/julsql/portfolio.git
cd portfolio
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run test       # unit tests (Vitest)
npm run test:watch # unit tests in watch mode
npm run build      # type check + production build into dist/
npm run preview    # preview the build
npm run format     # Prettier
```

No environment variables are needed.

## 🐳 Docker

```bash
# Build and run locally (serves the site on http://localhost:8011)
docker compose -f docker-compose-local.yml up --build
```

The image is multi-stage: Node builds the static site, then nginx serves it (with SPA fallback, gzip
and caching of fingerprinted assets).

## 📦 Architecture

```
src/
├── audio/           # sound.ts: sound engine and event → file mapping
├── components/      # TitleScreen, SceneView, Hero, ProjectModal, ListView, Hud, TouchControls…
├── data/
│   ├── projects.ts  # the projects, the castles and their public links
│   ├── scenes.ts    # the scenes: tiles, landmarks, enemies
│   ├── map.ts       # tile grid generation
│   └── sprites.ts   # sprite URLs (public/sprites/)
├── hooks/
│   └── useMovement.ts  # hero movement + collisions + opening projects
├── i18n/            # config + fr.json / en.json locales
├── styles/          # global.css + zelda.css
└── types/
```

Adding a project = an entry in `src/data/projects.ts`, a landmark in a scene (`src/data/scenes.ts`)
and its texts in `src/i18n/locales/{fr,en}.json` under the `projects.<id>` key.

## 🤖 CI/CD

- **`tests.yml`**: on every pull request and push to `main` → Vitest tests, build, Docker image build.
- **`docker.yml`**: on `main`, builds and pushes the image to **GHCR**
  (`ghcr.io/julsql/portfolio:latest`). It is the only artefact produced by CI, which never touches
  the cluster.

The site runs on **k3s**. Deployment is automatic: after the push, CI notifies the server (Keel
webhook), which updates its pods. No manual SSH or `kubectl`. The manifests live in the private
**`k3s-manifests`** repository.

## 🎵 Sound credits

All sound effects (`public/sound/*.wav`) are provided by **HelpTheWretched** —
[noproblo.dayjo.org/zeldasounds](https://noproblo.dayjo.org/zeldasounds/) — and come from
**The Legend of Zelda: Ocarina of Time**. See `src/audio/sound.ts` for the full `event → file`
mapping, and [SOUNDS.md](SOUNDS.md) for the catalogue.

## 👤 Author

**JulSql** — fullstack web developer · [github.com/julsql](https://github.com/julsql)
