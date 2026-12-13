# Richiesta Codex 006 — Cornici carte Reliquia (materiale per era)

**Da:** Bubu, su scelta di Nicholas del 13/12/2026 («Reliquia: cornice materiale per era»).
**Design completo:** `docs/proposte/2026-12-13-carte-reliquia.md`.
**Prima leggi** `IN-CORSO.md`, `CLAUDE.md` e `AGENTS.md` (stile obbligatorio, prove prima, consegna su branch `codex/...` + PR, mai `main`/`update/`/codice gioco).

## Il problema

Le illustrazioni delle carte vanno bene. È il **layout esterno** a sembrare cartoon: angoli arrotondati, cornici piatte e chiare, badge colorati, pastello. Nicholas vuole la carta come **oggetto del mondo**: cornice di materiale vero che evolve con l'era.

## Cosa dipingere: le cornici

Cornici dipinte vuote (finestra centrale trasparente o mascherabile per incassare l'illustrazione esistente 4:3), una per era, più varianti di rarità ottenibili per luce/incisioni senza ridipingere tutto:

| Era | Cornice | Palette |
|---|---|---|
| Pietra | Osso e cuoio cucito, legature grezze, bordi irregolari | Ocra, osso, verde scuro |
| Bronzo | Bronzo inciso, patina verde acqua nelle incisioni | Bronzo, argilla, verde acqua |
| Ferro | Ferro battuto scuro, rivetti, graffi da forgia | Grigio ferro, blu freddo |
| Feudale | Pietra da castello, sigillo in ceralacca | Pietra castello, rosso stendardo |

Elementi comuni a tutte:

- **Niente angoli tondi, niente pastello, niente badge:** silhouette di oggetto, ombre profonde, texture materica, pennellate visibili, ~3 toni per forma, maturo, no cartoon/horror.
- **Incasso illustrazione:** bordo interno con ombra profonda, l'illustrazione sembra dipinta su tavola dentro la cornice.
- **Targa nome:** fascia incisa in alto (il nome in Cinzel lo mette Claude nel layout; lascia la superficie pulita e leggibile).
- **Pergamena scura** per il testo effetto in basso, piatta e ad alto contrasto.
- **Rarità:** comune opaca · rara incisioni più ricche · epica bagliore ambra ai bordi (variante luce, stessa cornice).
- **Sigillo contromossa:** zanna impressa/sigillo da applicare sopra la cornice (asset separato trasparente).
- La cornice deve reggere **ridotta** (mini-carte Codex) senza diventare rumore: forme spesse, pochi dettagli fini.

## Prove prima (obbligatorio)

**3 prove** con illustrazioni esistenti incassate, una per materiale: **Pietra, Bronzo, Feudale** (Ferro dopo l'ok, è la variante più semplice). Anteprime:

- carta singola grande;
- **slot a dimensione reale**: 3 carte affiancate come in gioco;
- mini a dimensione Codex.

**Ok di Nicholas sulle 3 prove prima** di completare Ferro, rarità e sigillo in serie.

## Formato e consegna

- Branch `codex/cornici-carte` + PR con anteprime. Mai `main`, `update/`, codice gioco.
- Cornici WebP trasparenti, peso contenuto: il gioco è un unico HTML, le cornici si riusano per tutte le carte dell'era. Proponi tu dimensioni/peso nelle prove, Claude conferma in integrazione.
- Ogni asset registrato in `assets/ASSETS.md` (file, uso, dimensioni, peso, modello, data, prompt): senza riga non viene integrato.
- Integrazione layout in `src/index.html`: **Claude**, dopo l'ok di Nicholas sulle prove.

## In parallelo

Richiesta 005 Orda bestiale resta valida: se devi scegliere l'ordine, dillo in `IN-CORSO.md` e avvisa Nicholas. Aree e file diversi, nessun conflitto tecnico.
