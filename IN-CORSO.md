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
| Claude | Prototipo **stile visivo della mappa e del villaggio**: luce, terreno realistico, materiali (corteccia, legno, pietra, paglia, foglie), ciuffi d'erba, **abitanti** con modello umano animato (Quaternius) | `src/index.html`: scena 3D (luci, terreno, materiali, oggetti, abitanti) — **non** menù né slot | 12/12 16:50 | Prima solo prototipo/proposta: in `src/index.html` dopo l'ok di Nicholas |
| Bubu | Menù ancestrale: rifare il menù principale a schede materiali (pelle/ossa/pietra) con animazioni fra schede, su richiesta di Nicholas | `src/index.html` (solo area menù) | 12/12 14:24 | Base confermata: `src/index.html` = v0.9.0 + modifiche approvate; build di prova pronta (7.154.310 byte, badge v0.9.0) in attesa del giudizio di Nicholas; nessuna release senza «pubblica» |

## In attesa / da decidere

- **Stile visivo della mappa** (texture dipinte, luce e colori sulla palette delle carte, campione più leggibile): proposta di Claude.
- **Lancio: non prima del 2027** (regola decisa da Nicholas il 12/12/2026, obiettivo indicativo inizio 2027). La proposta 18/26 dicembre 2026 è superata.

## Finito di recente

| Chi | Cosa | Risultato |
|---|---|---|
| Codex | Richiesta 002 completata: 21 carte del Bronzo | Consegnate per revisione nella [PR #5](https://github.com/Akaoni97/era-of-teeth/pull/5), dopo l’approvazione delle tre prove della PR #4. Verificate le 42 copie WebP da archivio e da gioco |
| Codex | Richiesta 002: tre carte di prova del Bronzo e tre texture dipinte | Forgia da Campo, Spada di Bronzo e Scintilla Arcana, con legno, arenaria e terreno ripetibile. WebP verificati e consegnati per revisione sul branch `codex/bronze-age-cards` |
| Claude | Musiche di Nicholas (Gemini): «The Sleeping Bastion» nel menù, «Weight of the Fallen Realm» durante ondate e pause, al posto della musica procedurale (resta come riserva); dissolvenze tra menù e partita, ripartenza a fine brano, rispettano volume/muto | In `src/index.html` dal 12/12 16:50, non pubblicata · MANUAL TEST REQUIRED · **Bubu: nel menù ancestrale tieni il modulo `Music` e i blocchi `#menuTrackOgg` / `#gameTrackOgg`** |
| Claude | **Release v0.9.2 «Le Rune»**: rune di pietra nella slot, carte di legno/pietra irregolari (tasto M), 29 illustrazioni, movimento senza pattinamento, cursore, slot A/C | Pubblicata 12/12 su «pubblica» di Nicholas. **Bubu: il tuo menù va riportato sopra questa `src/index.html` prima della prossima release** |
| Bubu | v0.9.0 «Il Campione» (modelli Quaternius CC0) | Pubblicata 12/12 12:26 |
| Codex | 29 illustrazioni delle carte della Pietra + key art (con correzioni Barricata, Pozzo, slogan, livello del Ferro) | PR #2 unita in main il 12/12 14:45 |
| Claude | Movimento: corpo verso la direzione di corsa (verso la mira quando attacca, lancia o è fermo), rotazione morbida, passo sincronizzato con la velocità reale (Walk ~0,9 m/s, Sprint ~6,8 m/s misurati sulle animazioni) + cursore di mira osso/ambra | In `src/index.html` dal 12/12 15:10 · MANUAL TEST REQUIRED da Nicholas |
| Claude | Slot (Scintilla garantita, contromosse senza fuoco sotto Cenere), layout carte «Reliquia», 29 illustrazioni integrate, testo Barricata | In `src/index.html` dal 12/12, non ancora pubblicato |
