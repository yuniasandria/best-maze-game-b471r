# Emberdeep

A three-depth maze crawler in a single HTML file. No assets, no network,
no build step — open `game/index.html` in a desktop browser and play.

## How to play

You are the gold ember at the top-left of each maze. Somewhere in the
corridors are the **ember keys** that unseal the glowing **EXIT** gate in
the far corner. Collect every key, then reach the gate before the
**wardens** — red-eyed hunters that pathfind through the maze toward
you — catch you three times.

- Move with **W A S D** or the **arrow keys**, or **click** any corridor
  and you will walk the shortest route there.
- **P** pauses, **R** restarts, **M** mutes, **H** shows help.
- Steam **vents** (teal rings) add +5 seconds to your clock and cost
  score, so route around them when you can.
- The **minimap fills in as you explore** — dark cells are unseen, and
  the percentage tells you how much of the depth you have mapped.
- The header tracks your **time, moves, keys, hearts and score**; the
  run ledger narrates key pickups, vent hits and warden catches.

## The three depths

1. **Cinder Gallery** — 23×13, 2 keys, 1 warden. Learn the ropes.
2. **Verdigris Vault** — 27×15, 3 keys, 2 wardens.
3. **Violet Abyss** — 31×17, 3 keys, 3 wardens.

Each depth is a seeded recursive-backtracker maze with extra loop holes
knocked through walls, so a chase always has an escape route — if you
can find it. Clearing a depth banks a time-and-hearts bonus; clearing
all three earns a final grade from C to S. Faster, cleaner runs with
more hearts left score higher.

## Screenshots

`screenshots/shot1.png` … `shot4.png` (1280×480) are deterministic
staged scenes — depth 1 start, a warden closing in with one key held,
depth 2 with the exit unsealed, and the escape summary on depth 3.
Regenerate them byte-identically with:

```
python3 make_screenshots.py
```

(uses a locally installed headless Chromium; the game stages each scene
from `?shot=1` … `?shot=4` with fixed seeds.)

## Tech notes

Everything lives in `game/index.html`: canvas rendering, BFS pathfinding
for wardens and click-to-walk, a seeded PRNG for reproducible mazes, and
WebAudio-synthesized sound effects. Nothing is loaded from the network.

![make.fun](https://make.fun/badge/best-maze-game-20261212-1200.svg)
![rank](https://make.fun/badge/best-maze-game-20261212-1200/yuniasandria/best-maze-game-b471r/rank.svg)
![reward](https://make.fun/badge/best-maze-game-20261212-1200/yuniasandria/best-maze-game-b471r/reward.svg)
[Make the best maze game on make.fun](https://make.fun/bounty/best-maze-game-20261212-1200)
