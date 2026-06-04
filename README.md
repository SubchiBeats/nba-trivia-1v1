# NBA Trivia 1v1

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

> _Add screenshots or a GIF walkthrough here._
>
> | Tip-off | Mid-game | Bucket animation |
> |---------|----------|------------------|
> | `docs/start.png` | `docs/game.png` | `docs/score.png` |

Live preview: open `nba-trivia-1v1/index.html` in any modern browser.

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
