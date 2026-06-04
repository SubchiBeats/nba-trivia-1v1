# NBA Trivia 1v1

[![Play now](https://img.shields.io/badge/▶%20Play%20now-subchibeats.github.io-ffca3a?style=flat-square)](https://subchibeats.github.io/nba-trivia-1v1/)
[![Made with](https://img.shields.io/badge/Built%20with-HTML%20%C2%B7%20CSS%20%C2%B7%20JS-111?style=flat-square)](#tech-stack)
[![No dependencies](https://img.shields.io/badge/Dependencies-0-2ea44f?style=flat-square)](#tech-stack)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

> **🏀 Play it in your browser: https://subchibeats.github.io/nba-trivia-1v1/**
> &nbsp;·&nbsp; also at https://sahibsnbatrivia.netlify.app/

A fast, arcade-styled **basketball trivia game** where you go head-to-head against
the CPU. Every correct answer sends your pixel player driving to the rim for a
bucket; every miss — or shot-clock violation — lets the CPU score. First to the
better answer wins the possession, and the crowd gets louder the hotter you get.

Built as a single-page, **zero-dependency** web app: plain HTML, CSS and
JavaScript with no frameworks, no build step, and no network calls. The entire
question bank, game engine, animation system and sound design ship in three
static files.

---

## Demo / Screenshots

**🏀 Play now:** https://subchibeats.github.io/nba-trivia-1v1/

| Start screen | In-game |
|--------------|---------|
| ![Start screen](docs/start.png) | ![In-game board](docs/game.png) |

---

## Tech stack

| Area | Details |
|------|---------|
| Markup | **HTML5**, semantic structure, native `<dialog>` for the start modal |
| Styling | **CSS3** — pixel-art court, sprites, hoops and crowd built entirely with CSS; `shape-rendering: crispEdges` SVG center logo |
| Logic | **Vanilla JavaScript** (ES6+) — no frameworks, no libraries, no bundler |
| Animation | **Web Animations API** (`element.animate`) for the ball arc, plus CSS keyframes for drives, shakes and crowd cheers |
| Audio | **Web Audio API** — procedurally synthesised SFX (swish, tick, score/miss tones) and a layered crowd-cheer generator; no audio files |
| Data | A self-contained question bank generated at runtime from a structured season dataset (1950s–2020s) plus a curated set of "variety" questions |
| Tooling | **None.** Fully static, runs from the filesystem |

---

## Features

- **1v1 vs CPU** — answer correctly to score; miss or run out the shot clock and
  the CPU scores. Play to a final tally.
- **Large, auto-generated question bank** — champions, runners-up, Finals
  matchups, MVPs and Finals MVPs are generated programmatically for every season
  from **1950–2025**, then combined with ~70 hand-written "variety" questions
  (records, nicknames, draft, contracts, family/brothers, fun facts).
- **Shot clock** — selectable **24s / 14s / off**; the on-court clock ticks down
  with audio warnings in the final seconds, and expiry is a turnover.
- **Game settings** — filter by **difficulty** (easy/medium/hard), **era**
  (1950s–2020s), and **match length** (10 / 20 / 30 / 50 / all matching).
- **Balanced question selection** — questions are drawn round-robin across
  categories so a match never over-indexes on one topic.
- **Pixel-art arena** — animated players, hoops with nets, backboards, crowd
  rows, arena lights and a center-court logo, all in pure CSS.
- **Score animations** — your player drives to the hoop, the ball follows a
  physics-style arc to the rim, the net flashes, and a "+1" burst pops.
- **Procedural audio** — synthesised shot/score/miss/tick tones and a crowd
  cheer, each independently toggleable (**SFX** and **Cheer** buttons).
- **Live HUD & stats** — score, question counter, streak, correct/wrong tally,
  accuracy %, current pool size, and a reactive **crowd meter** with rolling
  play-by-play commentary.
- **Keyboard controls** — `1`–`4` to answer, `Enter` for next question, `P` to
  pause.
- **Pause / resume** and **start-new-game** any time.
- **Mobile-friendly** responsive layout with compact cards.
- **Accessible touches** — `aria-live` question region, `aria-pressed` toggles,
  and labelled controls.

---

## Run locally

No build tools, package manager, or server required.

```bash
# Just open it
#   double-click nba-trivia-1v1/index.html

# Or serve it (optional)
cd nba-trivia-1v1
python -m http.server 8000
#   then visit http://localhost:8000
```

Audio is initialised on first interaction (a browser autoplay requirement), so
sound kicks in once you start a game or click a control.

---

## Project structure

```
.
├── index.html       # Root redirect -> nba-trivia-1v1/ (so GitHub Pages serves the game)
└── nba-trivia-1v1/
    ├── index.html   # Game shell — HUD, court, question card, settings, start dialog
    ├── style.css    # All styling: pixel court, sprites, hoops, crowd, layout, responsive
    └── script.js    # Question bank generation, game engine, animations, audio
```

### How the question bank works (`script.js`)

- `SEASONS` — a per-decade dataset of `[year, champion, runner-up, MVP, Finals MVP]`.
- `buildSeasonQuestions()` — expands that dataset into champions/awards questions
  with plausible multiple-choice distractors drawn from the same era's teams and
  players.
- `VARIETY_QUESTIONS` — a curated list of records/nicknames/draft/fun-fact
  questions across every era.
- `QUESTION_BANK` — the combined pool the game filters and samples from.

---

## License

Released under the [MIT License](LICENSE).

---

## Built by

Made by **Sahib Singh** — I build websites and creative, dependency-free web
apps (games, tools, interactive pages) from scratch.

- 🏀 Play it: https://subchibeats.github.io/nba-trivia-1v1/ &nbsp;·&nbsp; https://sahibsnbatrivia.netlify.app/
- 📸 Instagram: [@subchibeats](https://instagram.com/subchibeats)
- ✉️ Web work: `subchibeats@gmail.com`

> Want a custom browser game or interactive site? Get in touch.
