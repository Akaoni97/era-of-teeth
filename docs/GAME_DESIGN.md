# ERA OF TEETH — Game Design (v0.8.0)

> Describes the game as built in v0.8.0. Numbers come from the live build via `tools/extract-content.mjs`.
> Design laws and roles: see `CLAUDE.md` (they win over this file).

## Fantasy
You are the champion of a young civilization, defending the fire at the heart of the village from the Stone Age to the Feudal Age. The horde learns from how you fight.

## Pillars
1. **Two evolutions at war** — real historical eras for you, Horde DNA mutations for them.
2. **The village is the heart** — you decide where to build; villagers raise each building in visible phases.
3. **Readable adaptation** — every mutation is announced and always has a counter in the next slot.
4. **Manual combat** — left click attack, right click dash/spell. Floating damage numbers on every hit.

## Run structure
| Waves | Era | Apex (wave 3, 6, 9, 12) | Card frame |
|---|---|---|---|
| 1–3 | Stone | Stone Wolf | bone and hide |
| 4–6 | Bronze | Bronze Bull | engraved bronze |
| 7–9 | Iron | Iron Boar | wrought iron |
| 10–12 | Feudal | Black Knight | castle stone |

- 12 waves, then victory (Endless mode continues). Between waves: **Horde Pause** → **Discovery Slot** + building placement.
- 11 slot pauses per run → about 11 cards chosen per run.

## Discovery Slot
- 1 free spin per pause, then 15 Sparks per spin; single-card reroll 5 Sparks.
- 3 reels with category symbols → 3 cards, pick 1. Same category on all 3 = **synergy**; jackpot = bonus card.
- Rarity weights: common 55 · rare 30 · epic 11 · legendary 4 (legendaries from the Iron Age).
- **Pity:** after 2 pauses without a rare+, one rare is guaranteed.
- Pool grows with the eras: ~29 cards (Stone) → 53 (Bronze) → 80 (Iron) → 100 (Feudal). Magic cards appear only after learning **Arcane Spark** (Bronze).

## Horde DNA
- Mutations at the start of **waves 4 and 8**, each mutation at most once per run.
- Chosen from play style: magic fire ≥3 → Ash Skin; area magic ≥3 → Wide Formation; camping/teleport ≥4 → Burrowers; else dominant damage type (fire → Ash Skin, projectiles → Wide Formation) or >50% time far from the village → Burrowers.
- **Ash Skin:** −70% fire damage, Splitters split more. **Wide Formation:** Shieldbearers in front, sparse horde; frontal projectiles blocked. **Burrowers:** half of new beasts ignore the champion and go for the heart.
- Banner + HUD chip; the next slot holds a guaranteed counter card.

## Open design questions
See `docs/proposte/` (e.g. 2026-12-12: fire counters under Ash Skin, mage path reliability, Feudal card visibility).

## PC targets
- Stable FPS at full waves on mid-range PCs (FPS and enemy counters in the HUD). Enemy cap configurable (default 420).
- Mouse + keyboard; gamepad supported.
