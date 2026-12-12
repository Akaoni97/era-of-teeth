# IN CORSO — chi sta lavorando su cosa

**Regola per tutti (Bubu, Claude, Codex): leggi questo file PRIMA di iniziare qualsiasi lavoro.**

1. `git pull`, poi leggi la tabella qui sotto.
2. Se qualcuno sta già lavorando sulla stessa cosa (stessa area del gioco o stessi file), **non lavorarci in parallelo**: scegli un'altra cosa, oppure scrivi nella colonna "Note" della sua riga come puoi aiutare e avvisa Nicholas.
3. Prima di iniziare, **aggiungi la tua riga** (chi, cosa, area/file, da quando) e fai subito commit + push di questo file: così gli altri la vedono.
4. Quando finisci, **sposta la riga in "Finito di recente"** con il risultato (commit, build di prova, PR) e fai push.
5. Il sorgente del gioco è **`src/index.html`**: si modifica solo lì, mai `update/payload/` a mano. Le release si pubblicano da `src/index.html` con `tools/publish-update.mjs --html src/index.html`, solo dopo il "pubblica" di Nicholas.

## In corso adesso

| Chi | Cosa | Area / file | Dal | Note |
|---|---|---|---|---|
| Claude | Movimento del campione: niente più "pattinamento" (corpo che segue la direzione di corsa, rotazione morbida, passo legato alla velocità) + cursore personalizzato | `src/index.html`: aggiornamento del giocatore (`qHeroUpdate`, orientamento del campione), CSS del cursore | 12/12 14:30 | Build di prova per Nicholas stasera |
| Codex | Correzione key art: via la fabbrica dalla copertina itch.io, slogan staccato dalla cresta, torre con ruota nella orizzontale | `assets/keyart/` (PR #2) | 12/12 13:25 | |

## In attesa / da decidere

- **Stile visivo della mappa** (texture dipinte, luce e colori sulla palette delle carte, campione più leggibile): proposta di Claude, decisione di Nicholas su data di lancio 18 o 26 dicembre.
- **Bubu:** confermare che `src/index.html` è la base giusta (v0.9.0 + modifiche approvate) o portare qui il suo sorgente.

## Finito di recente

| Chi | Cosa | Risultato |
|---|---|---|
| Bubu | v0.9.0 «Il Campione» (modelli Quaternius CC0) | Pubblicata 12/12 12:26 |
| Codex | 29 illustrazioni delle carte della Pietra + key art | PR #2 (carte approvate) |
| Claude | Slot (Scintilla garantita, contromosse senza fuoco sotto Cenere), layout carte «Reliquia», 29 illustrazioni integrate, testo Barricata | In `src/index.html` dal 12/12, non ancora pubblicato |
