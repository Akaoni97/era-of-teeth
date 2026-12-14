# Prove visive — Campione unico Quaternius potenziato (4 ere + Mago)

**Data:** 14/12/2026 · **Autore:** Luca (OpenBot) · **Stato:** PROVE PRONTE PER OK NICHOLAS (nessuna modifica a `src/index.html`)  
**Riferimenti:** `docs/proposte/2026-12-13-campione-unico-quaternius.md` (approvata 13/12) · `docs/proposte/2026-12-14-budget-peso-payload.md`

---

## 1. Cosa mostrano le 3 tavole di prova

Tutte e tre le tavole sono **render 3D reali nel motore Three.js del gioco** usando esattamente i modelli CC0 già presenti in `src/index.html` (`hero`, `peasant`, `ranger`, `ual` con posa `Idle_Loop`) e il terreno reale `assets/textures/terreno-pietra.webp`:

1. **`assets/champion/anteprima-campione-4ere-ravvicinato.webp`** (1920 × 1020): vista ravvicinata 3/4 delle 5 varianti affiancate (Pietra, Bronzo, Ferro, Feudale, Percorso Mago) + riquadro di dettaglio del volto (cicatrice rossa diagonale, occhi ambra, cresta).
2. **`assets/champion/anteprima-campione-prima-dopo.webp`** (1600 × 920): confronto diretto 1:1 tra **Prima (`v0.15.0` attuale in gioco)** e **Dopo (Quaternius potenziato)** nelle 4 ere, con la stessa luce e la stessa camera.
3. **`assets/champion/anteprima-campione-gioco-giorno-notte.webp`** (1920 × 960): leggibilità a **dimensione reale di gioco** (camera isometrica reale) sia di **Giorno** sul terreno dipinto sia di **Notte al Falò** (Ciclo Ancestrale).

---

## 2. Verifica licenze e 4 difetti reali trovati in `v0.15.0`

- **Licenza verificata 100% CC0 (0 €):** sulla pagina ufficiale itch.io di Quaternius (`Modular Character Outfits - Fantasy`) gli outfit gratuiti CC0 sono **Peasant** e **Ranger** (gli altri 10 outfit del pacchetto completo sono a pagamento, $5/Patreon). Riutilizzando esattamente `hero` + `peasant` + `ranger` + `ual` già incorporati nel gioco non si aggiunge **nessun GLB di terzi**, **nessun costo** e **zero rischi di rig o pattinamento**.
- **Difetti reali della `v0.15.0` risolti in queste prove:**
  1. **Sfere occhi sfalsate sul mento:** in `src/index.html` (riga 5277) le due sfere ambra aggiunte a `head` cadevano su bocca/guance invece che nelle orbite; qui vengono rimosse e gli occhi reali (`Eyes` SkinnedMesh + iridi dipinte nella texture del volto) brillano d'ambra nelle orbite giuste.
  2. **Verde "Robin Hood" di Ranger su tutte le ere:** `T_Ranger_BaseColor` era verde brillante, quindi Bronzo, Ferro e Feudale apparivano verdastri con una tinta piatta; le nuove texture UV pittoriche eliminano del tutto il verde e applicano le 4 palette storiche vere.
  3. **Pelle delle cosce che sbucava dai pantaloni:** la base `SuperHero_Male` attraversava le cuciture di `Peasant_Legs` e `Ranger_Legs`; la nuova texture `campione-volto-pelle@game.webp` dipinge una sottotunica scura nella zona UV gambe/bacino, azzerando il clipping.
  4. **Armature scure/primitive e cresta sospesa:** sostituiti cilindri/box e il metallo ad alto `metalness` (che appariva nero senza HDRI) con fascia orizzontale aderente alla fronte, zanne curve scolpite (`TubeGeometry`), armature sagomate a bassa metallicità pittorica (`metalness 0.26–0.34`), mantello asimmetrico sulla **vera spalla sinistra** (`+X`) e cappuccio riggato reale (`Male_Ranger_Head_Hood`) attivato solo per il **Percorso Mago** insieme al bastone con corona di zanne e brace ambra.

---

## 3. Asset pronti e impatto sul budget peso

Budget del report `2026-12-14-budget-peso-payload.md`: **≤ 180 KB per era** (720 KB totali).

| File (copia di gioco) | Uso | Formato | Peso |
|---|---|---|---:|
| `assets/champion/campione-volto-pelle@game.webp` | Volto pittorico, cicatrice rossa, iridi ambra, sottotunica | 256 × 256 WebP | 3,6 KB |
| `assets/champion/campione-pietra@game.webp` | Skin UV Peasant · Età della Pietra (ocra, pelle, pino scuro) | 256 × 256 WebP | 10,5 KB |
| `assets/champion/campione-bronzo@game.webp` | Skin UV Ranger · Età del Bronzo (argilla, bronzo, verde acqua) | 256 × 256 WebP | 12,2 KB |
| `assets/champion/campione-ferro@game.webp` | Skin UV Ranger · Età del Ferro (ferro battuto, blu ardesia) | 256 × 256 WebP | 11,7 KB |
| `assets/champion/campione-feudale@game.webp` | Skin UV Ranger · Età Feudale (acciaio scuro, rosso stendardo) | 256 × 256 WebP | 13,1 KB |
| `assets/champion/campione-mago@game.webp` | Skin UV Ranger + Cappuccio · Percorso Mago (carbone, ambra) | 256 × 256 WebP | 13,2 KB |
| **Totale 6 texture di gioco** | **Tutte e 4 le ere + volto + Mago** | **6 WebP** | **64,3 KB (~86 KB base64)** |

Con ~12 KB di codice Three.js aggiornato in `qBuildChampion` / `qAddSignature` / `qBuildWeapons`, l'intero upgrade pesa **~0,10 MiB totali** (oltre **7× sotto** il budget previsto) e **0 KB di modelli 3D nuovi**.

---

## 4. Criteri di verifica per l'integrazione di Claude (dopo ok Nicholas)

1. **Rimozione definitiva delle sfere-occhi sul mento** (`qAddSignature`, righe 5274–5279) e attivazione emissive ambra sul mesh `Eyes` reale.
2. **Selezione modulare parti Ranger:** nascondere `Male_Ranger_Head_Hood` nelle ere 1–3 e mostrarlo solo quando `G.mage === true` (con switch istantaneo a `campione-mago@game.webp` o variante Mago); nascondere `Male_Ranger_Feet_KneePads` nell'Età del Bronzo per progressione visiva netta.
3. **Firma iconica e animazioni UAL:** verificare `Idle_Loop`, `Walk_Loop`, `Sprint_Loop`, `Sword_Attack`, `Spell_Simple_Shoot`, `Roll`, `Hit_Chest`, `Death01` senza clipping di mantello, tabarro o bastone.
4. **Robot + MANUAL TEST REQUIRED:** `npm run playtest` (classica + Ciclo 12/12, 0 errori), controllo FPS a ondata piena sul PC di Nicholas e verifica leggibilità notturna nel Ciclo Ancestrale.
