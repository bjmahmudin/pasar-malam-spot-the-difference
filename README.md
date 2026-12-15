# Pasar Malam — Cari Perbedaannya

An original, offline spot-the-difference game that runs in a desktop browser from static files. No network requests, no build step, no dependencies.

## Play

Open `game/index.html` in a desktop browser (Chrome recommended).

## What's inside

- 3 levels: Pasar Malam (night market), Pelabuhan Senja (sunset harbor), Taman Pagi (morning garden)
- 7 differences per level, shown as two near-identical scenes side by side
- Found differences get markers; a counter shows how many remain
- Timer, wrong-click tracking, hints (H), restart (R), level switch (1–3)
- Keyboard aiming with arrow keys + Enter, mouse and touch also work
- Progress dots, remaining counter, and green check markers on found differences

## Screenshots

Real browser renders of the game live in `screenshots/`:

- `screenshots/01-pasar-malam.png` — level 1, night market
- `screenshots/02-pelabuhan-senja.png` — level 2, sunset harbor
- `screenshots/03-taman-pagi.png` — level 3, morning garden
- `screenshots/04-gameplay.png` — level 1 in play

They were captured with the built-in demo mode (`game/index.html?demo=1&level=1..3`),
which pre-marks 3 differences as found so the markers and remaining counter are visible.
Normal play is unaffected.

## Run with Node

Requires Node.js 22.18 or later.

```bash
node main.ts
```

This writes a ready-to-open copy of the game to `out/index.html`.

## License

MIT
