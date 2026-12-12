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
| Claude | Stile delle carte: cornice di **legno** o **tessera di pietra** (richiesta di Nicholas), pezzi irregolari, build di prova inviata, in attesa della scelta del materiale | `src/index.html`: solo CSS delle carte (`.card`, `#lvlPanel`), in fondo al foglio di stile | 12/12 14:45 | Nessuna modifica al menù (lo sta facendo Bubu) |
| Claude | Slot: rulli sostituiti da **rune di pietra che girano** (prismi 3D, una runa per categoria, si accendono quando si fermano) | `src/index.html`: solo slot (`spinSlot`, `setReelsIdle`, CSS `.reel`) | 12/12 16:05 | Pronto sul branch `claude/carte-materiali-e-rune` insieme alle carte; in attesa di Nicholas prima di entrare in `src/index.html` su main |
| Bubu | Menù ancestrale: rifare il menù principale a schede materiali (pelle/ossa/pietra) con animazioni fra schede, su richiesta di Nicholas | `src/index.html` (solo area menù) | 12/12 14:24 | Base confermata: `src/index.html` = v0.9.0 + modifiche approvate; build di prova pronta (7.154.310 byte, badge v0.9.0) in attesa del giudizio di Nicholas; nessuna release senza «pubblica» |

## In attesa / da decidere

- **Stile visivo della mappa** (texture dipinte, luce e colori sulla palette delle carte, campione più leggibile): proposta di Claude.
- **Lancio: non prima del 2027** (regola decisa da Nicholas il 12/12/2026, obiettivo indicativo inizio 2027). La proposta 18/26 dicembre 2026 è superata.

## Finito di recente

| Chi | Cosa | Risultato |
|---|---|---|
| Bubu | v0.9.0 «Il Campione» (modelli Quaternius CC0) | Pubblicata 12/12 12:26 |
| Codex | 29 illustrazioni delle carte della Pietra + key art (con correzioni Barricata, Pozzo, slogan, livello del Ferro) | PR #2 unita in main il 12/12 14:45 |
| Claude | Movimento: corpo verso la direzione di corsa (verso la mira quando attacca, lancia o è fermo), rotazione morbida, passo sincronizzato con la velocità reale (Walk ~0,9 m/s, Sprint ~6,8 m/s misurati sulle animazioni) + cursore di mira osso/ambra | In `src/index.html` dal 12/12 15:10 · MANUAL TEST REQUIRED da Nicholas |
| Claude | Slot (Scintilla garantita, contromosse senza fuoco sotto Cenere), layout carte «Reliquia», 29 illustrazioni integrate, testo Barricata | In `src/index.html` dal 12/12, non ancora pubblicato |
