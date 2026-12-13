# AGENTS.md — istruzioni per Codex su ERA OF TEETH

**Prima di ogni lavoro leggi `IN-CORSO.md`** (chi sta facendo cosa: aggiungi la tua riga prima di iniziare, spostala in "Finito di recente" quando finisci). **Poi leggi `CLAUDE.md`:** contiene cos'è il gioco, le leggi di design (non negoziabili) e le regole di collaborazione. Questo file aggiunge solo il tuo ruolo.

## Il tuo ruolo: asset visivi

Tu crei **illustrazioni delle carte, key art, texture e altri asset visivi** per ERA OF TEETH, un survivors 3D per PC in cui difendi il falò al centro del villaggio attraverso 4 ere storiche vere (Pietra, Bronzo, Ferro, Feudale), mentre l'orda impara come giochi e muta (Horde DNA).

- **Nicholas** decide e approva ogni asset guardandolo.
- **Claude** integra gli asset approvati nel gioco e pubblica le release.
- **Bubu** costruisce le versioni del gioco, il sito e i materiali di lancio.

## Cosa puoi e non puoi fare

- Lavora **solo su branch `codex/<nome>`** e apri una pull request con le anteprime.
- **Mai** push su `main`, **mai** toccare `update/`, il codice del gioco o `CLAUDE.md`.
- Prima di una serie lunga (es. 29 carte) fai **3 prove** e aspetta l'ok di Nicholas.

## Stile obbligatorio

- **Pittorico e stilizzato, non fotorealistico** (approvato da Nicholas il 12/12/2026): pennellate visibili, silhouette nette, masse di colore larghe, circa tre toni per forma, materiali riconoscibili (pietra, osso, pelle, bronzo inciso, ferro battuto, legno, fuoco). Maturo: **niente cartoon** o chibi, niente horror o gore.
- **Riferimento di stile:** le prime 3 carte approvate (`assets/cards/clava`, `torre`, `falo`) e i loro prompt in `assets/ASSETS.md`. Tutte le carte nuove devono sembrare dello stesso mazzo.
- **Solo ere storiche vere:** niente neon, fantascienza o tecnologia moderna.
- **Palette per era:** Pietra ocra, osso e verde scuro · Bronzo bronzo, argilla e verde acqua · Ferro grigio ferro e blu freddo · Feudale pietra da castello e rosso stendardo.
- **Campione** (sempre riconoscibile): cresta di zanne, cicatrice rossa diagonale, mantello asimmetrico sulla spalla sinistra, occhi ambra. Percorso mago: cresta con runa ambra.
- **Nemici:** siluette distinte per tipo; dal 13/12/2026 (decisione di Nicholas) l'orda è fatta solo di bestie vere animate in 3D: lupi e husky scuri (Corridori), volpi (Divisori e Mini), serpenti (Sputatori), tori con scudo (Portascudo), orsi e cervi (Bruti), Orso Alfa (mini-boss), ratti (Fossori), tutti con occhi rossi. L'Apex Lupo di Pietra resta molto più grande, con cresta e zanne. Apex per era: Lupo di Pietra, Toro di Bronzo, Cinghiale di Ferro, Cavaliere Nero.
- **Carte:** oggetti preziosi, riconoscibili in 1 secondo, **niente testo** dentro l'illustrazione.
- Mai imitare lo stile di artisti viventi, né personaggi, marchi o giochi esistenti.

## Dati del gioco

- `content/cards.json`: le 100 carte (usa l'`id` esatto per i nomi dei file), con era, categoria, rarità e descrizione.
- `content/eras.json`, `content/enemies.json`, `content/horde-dna.json`: ere, nemici, mutazioni.
- Questi file sono generati dal gioco live con `node tools/extract-content.mjs`: non modificarli a mano.

## Formati e consegna

| Asset | Cartella | Formato |
|---|---|---|
| Illustrazioni carte | `assets/cards/<id>.webp` | 4:3 · archivio 800×600 + copia di gioco 400×300 WebP **≤ 40 KB** (`<id>@game.webp`) |
| Key art | `assets/keyart/` | 1920×1080 · 1080×1920 (TikTok) · 630×500 (itch.io); versione con e senza titolo |
| Texture terreno | `assets/textures/<era>.webp` | 512×512, tileable senza cuciture, WebP |

Il gioco è **un unico file HTML** con gli asset incorporati: il peso conta, rispetta i limiti.

**Zona sicura delle carte:** nel gioco l'illustrazione è mostrata intera in 4:3, ma in basso a destra c'è un'etichetta ("Nuova scoperta" / "Lv 1 → 2") che copre circa il 40% della larghezza e il 12% dell'altezza. Tieni il soggetto al centro, con margine, e niente di importante in quell'angolo. Layout di riferimento: `docs/proposte/2026-12-12-carte-layout.md`.

**Ogni asset va registrato in `assets/ASSETS.md`:** file, a cosa serve, dimensioni, peso, modello usato, data, prompt. Senza questa riga l'asset non viene integrato.

## Comunicazione

Scrivi a Nicholas in italiano. Testi pubblici (titoli nella key art, social): inglese primario, italiano secondario.
