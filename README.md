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

## Run with Node

Requires Node.js 22.18 or later.

```bash
node main.ts
```

This writes a ready-to-open copy of the game to `out/index.html`.

## License

MIT
