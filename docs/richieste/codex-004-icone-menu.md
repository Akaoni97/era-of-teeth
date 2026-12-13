# Richiesta 004 a Codex — Icone del menù principale

**Da:** Bubu, su decisione di Nicholas (13/12/2026: «Brief icone a Codex»)
**Branch:** `codex/icone-menu` · pull request verso `main` · non toccare `main`, `update/` né il codice del gioco
**Prima di iniziare:** leggi `IN-CORSO.md`, `CLAUDE.md` e `AGENTS.md`; aggiungi la tua riga in `IN-CORSO.md`.

## Cosa serve

Rifare le **7 icone del menù principale**, oggi SVG disegnate a mano nel codice (`src/index.html`, `viewBox 0 0 26 26`), una per voce:

| # | Voce (`data-act`) | Icona attuale | Materiale banner |
|---|---|---|---|
| 1 | GIOCA — Daily Horde (`daily`) | Fiamma del falò su legna incrociata | bone |
| 2 | Ciclo Ancestrale (`ciclo`) | Cerchio metà sole dorato / metà luna blu | bronze |
| 3 | Partita Personalizzata (`custom`) | Tre pietre ritte con rune ambra incise | bronze |
| 4 | Codex dell'Orda (`codex`) | Due zanne curve con due occhi rossi | blood |
| 5 | Come si Gioca (`how`) | Pittura rupestre: animale + lancia | bone |
| 6 | Opzioni (`options`) | Ingranaggio d'osso | iron |
| 7 | Crediti (`credits`) | Rotolo di pergamena con righe di testo | castle |

## Vincolo tecnico decisivo

- Le icone sono mostrate a **26×26 px** (30×30 per GIOCA), dentro banner alti 54 px (66 px GIOCA), senza medaglione: sfondo trasparente, glow ambra solo sulla voce selezionata.
- A 26 px il dettaglio pittorico si perde: servono **silhouette spesse e riconoscibili in un secondo**, massimo ~3 toni per forma (stessa legge di stile delle carte approvate), niente linee sottili né texture fini, **nessun testo nelle icone**.
- Possibile ingrandimento a ~40 px dentro il banner: da confermare con Nicholas sulle prove, non deciderlo da solo.

## Stile

Pittorico e materico come le carte approvate e la key art: pennellate visibili, materiali veri (osso, bronzo inciso, ferro battuto, pietra, pergamena), maturo; niente cartoon, niente forme semplici/generiche, niente fotorealismo. Palette coerente col materiale di ogni banner (osso/ocra, bronzo, sangue, ferro, castello).

Proposte per voce (da approvare sulle prove prima di produrre la serie):
1. **GIOCA** — fiamma dipinta con braci, legna incrociata in primo piano.
2. **Ciclo Ancestrale** — sole e luna incisi su disco di pietra.
3. **Partita Personalizzata** — pietre ritte con rune ambra (tenere il concetto attuale, ridipinto).
4. **Codex dell'Orda** — zanne con occhi rossi (tenere il concetto attuale, ridipinto) oppure teschio d'orda.
5. **Come si Gioca** — mano rupestre in ocra, o animale + lancia ridipinti.
6. **Opzioni** — ingranaggio di ferro battuto con rivetti.
7. **Crediti** — pergamena sigillata con zanna.

## Prove prima di tutto (regola repo)

Prima **3 prove** — GIOCA, Codex dell'Orda, Opzioni (le più diverse tra loro) — mostrate **alla dimensione reale di 26/30 px** oltre che ingrandite, su fondo scuro simile al banner. **Ok di Nicholas sulle prove prima di fare le altre 4.** Nicholas approva le prove, Claude integra nel gioco.

## Formato e consegna

- Formato da confermare con le prove: SVG ridisegnate (leggere, scalabili) oppure WebP trasparenti piccole. Proponi tu nelle prove, decide Nicholas.
- Consegna su branch `codex/icone-menu` + pull request verso `main`.
- Registra ogni asset in `assets/ASSETS.md` (provenienza, prompt se generato con AI), come per gli altri asset.
