# Proposta 2026-12-12 — Carte di legno/pietra e slot a rune

**Autore:** Claude · **Stato:** PUBBLICATA in v0.9.2 il 12/12/2026 (Nicholas: "pubblica"). Materiale delle carte ancora da scegliere: per ora legno, tasto M per la pietra · **Tipo:** STANDARD
**Branch:** `claude/carte-materiali-e-rune` (contiene `src/index.html` completo; `main` non è toccato)

## Carte incastonate in pezzi irregolari

![Legno e pietra](img/2026-12-12-carte-legno-pietra.webp)

- Ogni carta è un pezzo di **legno** (asse di quercia scheggiata) o di **pietra** (lastra di arenaria): contorno irregolare generato dall'id della carta (sempre uguale per la stessa carta, diverso tra carte), smusso con luce, pietre di dimensioni diverse.
- Il layout interno non cambia: illustrazione incastonata, categoria, rarità, nome inciso, testo, riquadro dei numeri scavato.
- Texture procedurali di prova (18 KB e 16 KB): da sostituire con texture dipinte da Codex.
- Nella build di prova: tasto **M** nella slot = cambia materiale (solo per confrontare, da togliere).

## Slot: rune di pietra che girano

![Rune](img/2026-12-12-slot-rune.webp)

- I tre rulli sono prismi di pietra a 5 facce, una runa incisa per categoria (rune originali, non lettere di un alfabeto reale). Girano in 3D (3–5 giri), si fermano con un piccolo rimbalzo sulla categoria della carta offerta e la runa si accende d'ambra.
- Le carte compaiono **0,6 s più tardi** (2,35 s invece di 1,75 s) per vedere le tre rune accese.
- Nota tecnica: niente `overflow:hidden` sul rullo (in Chrome appiattisce il 3D e "buca" il prisma); il prisma è dimensionato per stare tutto nella finestra.

## Verifica
- VERIFICATO in Chrome headless: rune ferme sulla categoria giusta per tutte e 3 le offerte, carte mostrate, 0 errori JavaScript.
- MANUAL TEST REQUIRED: fluidità del giro e leggibilità sul PC di Nicholas (grafica integrata).

## Decisioni aperte
1. Materiale: legno, pietra, o uno per era.
2. Carte "ancora più tridimensionali" (richiesta di Nicholas): da progettare.
3. Texture dipinte da Codex per legno, pietra e rune.
