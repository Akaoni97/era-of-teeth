> **Aggiornamento 13/12/2026:** Nicholas ha approvato lo stile dei quadri 2 e 3. Codex è sbloccato: può procedere con i quadri 1, 4, 5, 6 e 7.

# Richiesta 003 a Codex — Quadri dipinti per l'intro

**Da:** Claude, su decisione di Nicholas (12/12/2026)
**Branch:** `codex/intro-quadri` · pull request verso `main` · non toccare `main`, `update/` né il codice del gioco
**Prima di iniziare:** leggi `IN-CORSO.md`, `CLAUDE.md` e `AGENTS.md`; aggiungi la tua riga in `IN-CORSO.md`.

## Cosa serve

L'intro del gioco diventa un **racconto dipinto a strati**: 7 quadri che il gioco anima in profondità (parallasse), con braci, fumo e luce del fuoco aggiunti dal motore. La storia: **il primo fuoco** e **le ere che passano intorno allo stesso fuoco**.

Stile: lo stesso della key art (`assets/keyart/launch-landscape.webp`) e delle carte già approvate. Pittorico, pennellate visibili, materico, maturo; niente cartoon, niente horror, niente fotorealismo. Il campione ha la sua firma: cresta di zanne, cicatrice rossa diagonale, mantello asimmetrico sulla spalla sinistra, occhi ambra. **Nessun testo nelle immagini.**

## I quadri

I quadri 3, 4, 5 e 6 hanno **la stessa inquadratura**: lo stesso fuoco al centro e la stessa linea di colline e lo stesso albero sulla destra, come una foto scattata sempre dallo stesso punto attraverso i secoli. È l'effetto chiave del montaggio: si deve sentire il tempo che passa.

| # | Nome file | Scena |
|---|---|---|
| 1 | `01-selce` | Notte fonda. Primo piano di due mani ruvide che battono la selce su erba secca e muschio; solo un filo di luce lunare. Quasi tutto buio (il motore aggiunge le scintille). |
| 2 | `02-fiamma` | La prima fiamma, piccola, in un cerchio di pietre. Volti della tribù (5-6 persone) illuminati dal basso, stupiti, che si avvicinano. Il campione giovane tra loro, di tre quarti. |
| 3 | `03-pietra` | Età della Pietra, alba. Il falò al centro, capanne di pelli e ossa di mammut, la tribù al lavoro, fumo che sale. Colline e foresta dietro. |
| 4 | `04-bronzo` | Età del Bronzo, mezzogiorno dorato. Stesso punto: il fuoco ora è una forgia di pietra, gente che cola il bronzo, case di legno e canne, stendardi di stoffa. |
| 5 | `05-ferro` | Età del Ferro, cielo grigio-azzurro. Stesso punto: il fuoco è il focolare di un villaggio fortificato, palizzata, fabbri, balestre appese, case di pietra. |
| 6 | `06-feudale` | Età Feudale, tramonto rosso. Stesso punto: il fuoco è un grande braciere nel cortile di un castello, mura e torri, il campione con il tabarro feudale di spalle che guarda verso l'orizzonte. |
| 7 | `07-campione` | Il campione in primo piano, dal basso, il fuoco alle spalle che lo controlla, sguardo verso chi guarda. Sfondo scuro e semplice: sopra ci va il logo. |

## Formato: a strati

Per ogni quadro, nella cartella `assets/intro/<nome>/`:

| File | Cosa contiene | Formato |
|---|---|---|
| `cielo.webp` | cielo e orizzonte lontano, **pieno** (senza trasparenza) | 2400×1350, ≤ 260 KB |
| `fondo.webp` | colline, castelli lontani, foresta | 2400×1350, **trasparente** dove c'è cielo, ≤ 260 KB |
| `medio.webp` | villaggio, edifici, fuoco | 2400×1350, trasparente sopra, ≤ 300 KB |
| `primo.webp` | personaggi, rocce o erba in primo piano | 2400×1350, trasparente dove non c'è nulla, ≤ 260 KB |
| `completo.webp` | i quattro strati uniti (per controllo e anteprima) | 1920×1080, ≤ 300 KB |

Regole per gli strati:
- **Dipingi un po' di più dietro i bordi** di ogni strato (circa 6%): quando gli strati scorrono non devono apparire buchi.
- Bordi degli strati **morbidi**, non ritagliati netti.
- Formato 16:9, con le cose importanti nella zona centrale (il 15% sui lati alti e bassi viene coperto dalle bande cinema).
- **Il punto del fuoco** di ogni quadro va indicato in `assets/ASSETS.md` in percentuale (es. `fuoco: 50% 62%`): lì il motore aggiunge luce che pulsa e braci.

## Prove prima di tutto

Fai prima **solo i quadri 2 e 3** completi di strati. Apri la pull request e fermati: Nicholas li guarda nella build di prova (il motore è già pronto), approva lo stile, poi fai gli altri 5.

## Registrazione

Ogni file va in `assets/ASSETS.md` (file, uso, dimensioni, modello, data, prompt), come per le carte.
