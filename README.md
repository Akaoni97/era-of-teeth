# ERA OF TEETH

**Evolve or be eaten.**

A PC-first survivors game: defend the fire at the heart of your village through **4 real historical eras** — Stone, Bronze, Iron, Feudal — while **the horde learns how you play and evolves to stop you**.

## The hook: two evolutions at war

- **You evolve through history.** 12 waves, 3 per era, an Apex every third wave: the Stone Wolf, the Bronze Bull, the Iron Boar and the Black Knight. Between waves, spin the **Discovery Slot**: 3 cards from a roster of **100** in 5 categories (Buildings, Weapons, Magic, Allies & Defenses, Upgrades). You choose where to build; your villagers raise it piece by piece. Learn the **Arcane Spark** in the Bronze Age and you become a mage.
- **The horde evolves against you (Horde DNA).** Burn everything? It grows **Ash Skin**. Rely on projectiles? **Shieldbearers** lead a wide formation. Fight far from home? Half the horde goes straight for your village. Every mutation is announced, and the next slot always holds a counter.
- **Manual combat.** Left click to strike, right click to dash or cast. Every hit shows its damage.

## Status

**v0.8.0** — playable on Windows (auto-updating app) and in the browser on the official site. Public launch planned for December 2026, only if the build passes its quality gates.

## Game data

Design data lives in `content/` and is **generated from the live build** (`node tools/extract-content.mjs`), so it always matches what players get:

- `content/cards.json` — the 100 Discovery cards
- `content/horde-dna.json` — mutations, triggers and counters
- `content/eras.json` — eras, waves and Apex bosses
- `content/enemies.json` — enemy roster

`node tools/simulate-slot.mjs` simulates thousands of runs and reports what the Discovery Slot actually offers (which cards players see, how often the mage path appears, whether counters work).

## License

Code and content: MIT (see `LICENSE`). The name ERA OF TEETH and the Horde DNA system name are project trademarks.

---

## In italiano

**ERA OF TEETH** — *Evolvi o vieni divorato.* Un survivors per PC in cui difendi il falò al centro del villaggio attraverso **4 ere storiche vere** (Pietra, Bronzo, Ferro, Feudale) mentre **l'orda impara come giochi e si evolve per fermarti** (Horde DNA). 12 ondate, un Apex ogni tre, la Slot delle Scoperte con 100 carte in 5 categorie, combattimento manuale e percorso mago dal Bronzo. Ogni mutazione è annunciata e la contromossa è sempre garantita nella slot successiva.
