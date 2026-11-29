# Lullock — the bedtime puzzle

[![make.fun](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95.svg)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95) [![rank](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/konzlodon74-dot/lullock-the-bedtime-puzzle/rank.svg)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95) [![reward](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/konzlodon74-dot/lullock-the-bedtime-puzzle/reward.svg)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95)

Bounty: https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95

Lullock is a slow, calm bedtime puzzle. Five concentric rings drift gently around a small lantern heart. Each ring has one gap. Turn the rings — by dragging, or with the arrow keys — until every gap lines up and the light can travel from the center to the edge.

There is no score, no timer, and no way to fail. As each ring settles into place the scene dims a little and the soft pad tone quiets a little, until the whole puzzle is resting in near-darkness and near-silence. Then the rings fade away and a single breathing circle guides four slow breaths — "breathe in… breathe out…" — before a quiet goodnight.

## How to open

Serve the `game/` folder with any static file server and open `index.html` in desktop Chrome, for example:

cd game && python3 -m http.server 8000

then visit http://localhost:8000/ . No install and no network access are needed; everything (art, sound) is generated in the page.

Deterministic screenshot states are available via URL parameters: `?shot=start`, `?shot=play`, `?shot=end`, each optionally with `&seed=N`.
