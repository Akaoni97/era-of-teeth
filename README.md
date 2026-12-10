# ERA OF TEETH

**Evolve or be eaten.**

A PC-first survivors game where your civilization evolves through the eras — Stone, Bronze, Neon — while the horde evolves against *your* tactics.

> In 10 minutes your civilization goes from club to laser. The horde knows. And it evolves against you.

## The hook: two evolutions at war

Most survivors games evolve only the player. In ERA OF TEETH, both sides evolve:

- **You evolve through eras.** Level up and choose 1 of 3 **Discovery Cards** — Fire, Bronze Spear, Forge, Gunpowder, Tesla Tower. Your villagers build what you discover. Your village, weapons and lights transform era by era.
- **The horde evolves against you (Horde DNA).** The game tracks how you kill. Burn everything? The next wave grows **Ash Skin**. Hide behind area damage? **Shieldbearers** arrive in wide formation. Camp near the village? **Burrowers** ignore you and hunt your buildings. Every mutation is announced — and your next Discovery can counter it.

Defend the village heart, not just your health bar. Survive the Apex. Share your **Civilization Card**: same daily seed for everyone, same horde, your build against your friends'.

## Status

Prototype in development. The first playable PC prototype (one arena, 3 compressed eras, 9 Discovery Cards, 5 enemy types, 2 Horde DNA mutations, 1 Apex) is being playtested before the native PC build.

## Contribute a Discovery in 5 minutes

All game content is data. Add a card, a mutation or an era by editing JSON — no engine code needed:

- `content/discoveries.json` — Discovery Cards
- `content/horde-dna.json` — horde mutations and their counters
- `content/eras.json` — eras and Apex bosses
- `content/enemies.json` — enemy roster

Run the balance harness before opening a PR:

```bash
node tools/simulate.mjs
```

It simulates 1,000 runs and reports time-to-era, DPS curves and whether every mutation has a reachable counter. Contributors are credited in-game.

## Roadmap

1. PC prototype playtest (fun in the first 2 minutes, readable mutations, stable FPS)
2. Native PC build (Godot 4) with 800+ enemies, controller support, Steam Deck target
3. Free demo on itch.io + GitHub Releases
4. Steam page, Next Fest demo, Early Access
5. Online co-op 2–4, Steam Workshop content

## License

Code and content: MIT (see `LICENSE`). The name ERA OF TEETH and the Horde DNA system name are project trademarks.

---

## In italiano

ERA OF TEETH è un survivors per PC in cui la tua civiltà evolve per ere — Pietra, Bronzo, Neon — difendendo un villaggio-cuore, mentre l'orda evolve contro le tue tattiche grazie al sistema Horde DNA. Ogni giorno un seed condiviso, stessa orda per tutti: a fine run condividi la tua Carta Civiltà e sfida gli amici sullo stesso scenario.
