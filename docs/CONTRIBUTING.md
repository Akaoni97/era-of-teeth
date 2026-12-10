# Contributing to ERA OF TEETH

The fastest way to help: add content. Everything playable is JSON.

## Add a Discovery Card (5 minutes)
1. Copy an entry in `content/discoveries.json`.
2. Give it a unique `id`, Italian + English names, an era, a damage type and DPS.
3. Say what it `counters` (enemy or mutation ids).
4. Run `node tools/simulate.mjs` — your card must not break the balance band.
5. Open a PR with the Discovery template. Accepted contributors are credited in-game.

## Add a Horde DNA mutation
1. Copy an entry in `content/horde-dna.json`.
2. Define a fair trigger (what player behavior causes it), a banner, an effect that changes tactics — not just HP — and at least one counter Discovery.
3. Run the harness: mutations without a reachable counter fail CI.

## Ground rules
- Mutations are always announced and counterable. No hidden scaling.
- Discoveries change how you play; flat "+5% damage" cards need a strong reason.
- Keep the tone mature: energy and matter, no cartoon, no gore.
