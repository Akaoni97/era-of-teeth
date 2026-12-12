# Contributing to ERA OF TEETH

The fastest way to help: add content. Everything playable is JSON.

## Propose a Discovery Card (5 minutes)
`content/cards.json` is generated from the live game (`node tools/extract-content.mjs`), so don't edit it directly.
1. Open an issue or a file in `docs/proposte/` with: Italian + English name, era, category, rarity, what it does, and which mutation it `counters` (if any).
2. Say what it changes for the player, why it's better, what it could break, and how to test it.
3. Optionally run `node tools/simulate-slot.mjs` to see how often cards of that era and rarity are offered.
Accepted contributors are credited in-game.

## Add a Horde DNA mutation
1. Copy an entry in `content/horde-dna.json`.
2. Define a fair trigger (what player behavior causes it), a banner, an effect that changes tactics — not just HP — and at least one counter Discovery.
3. Check that at least one counter is not weakened by mutations already active (e.g. no fire counters under Ash Skin).

## Ground rules
- Mutations are always announced and counterable. No hidden scaling.
- Discoveries change how you play; flat "+5% damage" cards need a strong reason.
- Keep the tone mature: energy and matter, no cartoon, no gore.
