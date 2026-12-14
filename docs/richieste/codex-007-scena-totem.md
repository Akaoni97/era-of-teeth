# Richiesta Codex 007 — Scena dipinta del Totem della Tribù

**Da:** Claude, su scelta di Nicholas del 14/12/2026 («Quadro dipinto», dopo il playtest della v0.16.0: il pannello del Totem è troppo basilare, vuole una scena sua).
**Design completo e layout:** `docs/proposte/2026-12-14-totem-scena.md`.
**Prima leggi** `IN-CORSO.md`, `CLAUDE.md` e `AGENTS.md`: stile obbligatorio, prove prima, consegna su branch `codex/...` con PR, mai `main`, `update/` o codice del gioco.

## Il problema

Il pannello del Totem della Tribù (v0.16.0) è una lista di riquadri su fondo scuro. Nicholas vuole che il Totem abbia una **scena sua**: un luogo del mondo dove la tribù custodisce i trofei, bello da guardare, non un modulo.

## Cosa dipingere: un quadro unico, 1920 × 1080

Notte al centro del villaggio. Il **Totem della Tribù** al centro, dietro il bagliore del Falò, con **quattro piedistalli di pietra vuoti** disposti ad arco davanti. Niente personaggi, niente bestie, niente scritte: i Trofei, gli anelli accesi e i pannelli li sovrappone Claude.

Posizioni fisse, perché il codice ci appoggia sopra gli elementi (percentuali del quadro, origine in alto a sinistra):

| Elemento | Posizione | Note |
|---|---|---|
| Fusto del Totem | centro x = 50%, da y = 18% a y = 60% | palo intagliato in legno scuro, largo circa 5% |
| 12 scanalature ad anello sul fusto | uniformi tra y = 24% e y = 56% | scavate e vuote: Claude accende quelle guadagnate |
| Cima del Totem | y = 12–18% | zanne e osso, sagoma netta contro il cielo |
| Piano dei 4 piedistalli (centro del piano) | (22%, 50%) · (37%, 46%) · (63%, 46%) · (78%, 50%) | piani superiori vuoti e piatti, larghi circa 9%: lì sopra va un Trofeo dipinto da 128 px |
| Bagliore del Falò | in basso al centro, fuoco fuori quadro o appena visibile sotto y = 75% | luce calda dal basso su Totem e piedistalli |
| Zona titolo | y = 0–11%, tutta la larghezza | cielo notturno quieto, basso contrasto |
| Zona pannelli | y = 66–100%, tutta la larghezza | terra e pietra scure, quiete, basso contrasto: lì vanno Origini, Patti e pulsanti |
| Angolo alto destro | x = 78–100%, y = 0–16% | quieto: contatore delle Zanne |

## Stile

- Come le carte approvate: pittorico e stilizzato, **non fotorealistico**. Pennellate visibili, silhouette nette, circa 3 toni per forma, materiali riconoscibili: legno intagliato, osso, pietra, bronzo.
- Maturo, niente cartoon e niente horror. Notte con luce calda del fuoco dal basso e un freddo blu-ardesia nel cielo. Niente viola o magenta.
- Il Totem deve leggersi come il cuore della tribù: monumentale ma semplice, dettagli grandi, non rumore fine.
- Originale: nessuno stile di artisti viventi, nessun gioco o marchio esistente.

## Prove prima (obbligatorio)

Fai **3 prove**: stessa composizione e stesse posizioni, cambiano luce e atmosfera.

- **A:** solo fuoco caldo, notte profonda.
- **B:** fuoco più luna fredda.
- **C:** fuoco con braci e fumo che salgono lungo il Totem.

Per ciascuna prova consegna:

- il quadro a 1920 × 1080;
- **un'anteprima a 1366 × 768** con sopra i 4 Trofei di gioco già in repo (`assets/trophies/*@game.webp`) appoggiati sui piedistalli e rettangoli segnaposto per i pannelli in basso, per verificare la leggibilità.

**Serve l'ok di Nicholas su una prova** prima della versione finale.

## Formato e consegna

- Branch `codex/scena-totem` con PR e anteprime.
- **Copia di gioco:** WebP 1920 × 1080, **≤ 250 KB** (tetto del report peso `docs/proposte/2026-12-14-budget-peso-payload.md`). Copia d'archivio a parte, di peso libero.
- Ogni file va registrato in `assets/ASSETS.md` con file, uso, dimensioni, peso, modello, data e prompt: senza la riga non viene integrato.
- L'integrazione nel layout in `src/index.html` la fa **Claude**, dopo l'ok di Nicholas.
