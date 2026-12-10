# ERA OF TEETH — Game Design (prototype)

## Fantasy
You are the champion of a young civilization. In one run, your people go from club to laser — and the horde learns from every kill.

## Pillars
1. **Two evolutions at war** — eras for you, Horde DNA mutations for them.
2. **The village is the heart** — defend a growing civilization, not just a health bar.
3. **Readable adaptation** — every mutation is announced and counterable; the game never secretly scales.

## Run structure (prototype, 7 minutes)
| Time | Era | Beat |
|---|---|---|
| 0:00–2:30 | Stone | Club, first Discoveries, first mutation (~2:00) |
| 2:30–5:00 | Bronze | Forge/Tower online, Shieldbearers, second mutation (~4:30) |
| 5:00–7:00 | Neon | Tesla, Gunpowder, Apex at ~6:30 |

Full game target: 15-minute standard runs, 30-minute Full Evolution, Endless.

## Horde DNA rules
- Tracks damage-type share and player positioning over a rolling 60s window.
- Triggers at most one mutation per era in the prototype.
- Banner + HUD explanation + guaranteed counter in the next draft.
- Mutations add tactics (formations, burrowers), not just HP.

## Daily Horde
One seed per day for everyone: same waves, same mutation timing, shared leaderboard. End-of-run Civilization Card (era reached, kills, mutations countered, auto-named build, seed) is designed for sharing.

## PC targets
- 60 FPS with dense waves on mid-range PCs; honest FPS + enemy counters in the prototype HUD.
- WASD + mouse, dash, controller support, Steam Deck as a target.
- Native build planned in Godot 4; content stays in JSON so design survives the port.
