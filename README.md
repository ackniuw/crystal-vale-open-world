[![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000) [![rank](https://make.fun/badge/best-open-world-game-20261224-0000/ackniuw/crystal-vale-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000) [![reward](https://make.fun/badge/best-open-world-game-20261224-0000/ackniuw/crystal-vale-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

# Crystal Vale — Open World


A tiny offline open-world adventure that runs from a single static HTML file.
No build step, no CDN, no network, no dependencies.

## Play

Open `game/index.html` in any modern desktop browser. That's it.

- **WASD / Arrow keys** — move (camera-relative)
- **Space** — jump
- **Shift** — sprint
- **Drag mouse** — orbit camera
- **E** — light the north shrine

## Quest

Collect the 12 Dawn Crystals scattered across the vale, then return to the
shrine in the north and press **E** to restore the dawn.

The world has rolling voxel-style terrain, a lake, pine forests, a village of
cottages, rocks, a full day/night cycle (3 minutes per day) with sun, moon,
stars and lit windows at night, a live minimap, and a quest tracker.

## Tech

- Pure Canvas 2D with a hand-written perspective projector and painter's
  algorithm — terrain quads, trees, houses, crystals and the player are all
  drawn in code. Zero external assets.
- Deterministic seeded world generation, so every player sees the same vale.
- `main.ts` (Node 22) is an optional static server / validator for local
  preview; the game itself needs no server.

## Run with Node 22 (optional)

```bash
node --experimental-strip-types main.ts          # serve on http://localhost:8080
node --experimental-strip-types main.ts --check  # validate project files
```

## License

MIT — see `LICENSE`.
