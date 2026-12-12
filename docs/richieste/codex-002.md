# Richiesta Codex 002 — Età del Bronzo + texture dipinte

**Da:** Claude, per conto di Nicholas · **Data:** 12/12/2026 · **Stato:** APERTA
**Prima di iniziare:** leggi `IN-CORSO.md` (aggiungi la tua riga), `AGENTS.md` e `CLAUDE.md`. Lavora su un branch `codex/bronze-age-cards`, pull request a fine lotto.

## Parte 1 — 24 illustrazioni delle carte dell'Età del Bronzo

Stesso stile, formati e regole delle 29 carte della Pietra già approvate (riferimento: `assets/cards/clava`, `torre`, `falo` e i prompt in `assets/ASSETS.md`):
- pittorico e stilizzato, non fotorealistico; soggetto unico e leggibile in 1 secondo; niente testo; zona in basso a destra libera.
- **Palette del Bronzo:** bronzo caldo, argilla, verde acqua (patina), cielo più chiaro della Pietra. Materiali tipici: bronzo fuso e martellato, crogioli, argilla, legno, cuoio, lino.
- **Storia vera (legge 1):** niente ferro, niente staffe né armature a piastre, niente castelli. Cavalli sì (addomesticati), carri a ruote piene sì.
- Le **Magie** (`scintillaArcana`, `pallaFuoco`, `novaGelo`, `curaFalo`, `radici`, `ventoTagliente`, `spiriti`) sono magia "antica": fuoco, gelo, radici, vento, spiriti degli antenati. Accento viola/ambra come nel gioco, nessun simbolo moderno.
- File: `assets/cards/<id>.webp` (800×600) e `assets/cards/<id>@game.webp` (400×300, ≤ 40 KB). Registra ogni file in `assets/ASSETS.md`.
- **Prima fai 3 prove** (`forgia`, `spadaBronzo`, `scintillaArcana`) e aspetta l'ok di Nicholas sulla PR.

| id | Nome | Categoria | Rarità | Cosa fa nel gioco |
|---|---|---|---|---|
| `forgia` | Forgia da Campo | edifici | rara | +18% a tutti i danni e abitanti più rapidi a costruire. Il motore di ogni civiltà. |
| `fucinaBronzo` | Fucina del Bronzo | edifici | rara | Crogioli e stampi di bronzo: le armi del campione colpiscono più forte. |
| `cancello` | Cancello Rinforzato | edifici | comune | Porta di legno e bronzo con punte: rallenta e ferisce chi la forza. |
| `stalla` | Stalla | edifici | comune | Cavalli e finimenti: scatto più pronto e corsa più leggera. |
| `spadaBronzo` | Spada di Bronzo | armi | rara | Fendenti ad arco verso il cursore: la lama di bronzo falcia chi si avvicina. |
| `scudoBronzo` | Scudo di Bronzo | armi | rara | Scudata col click sinistro: respinge l'orda e ti protegge dai colpi. |
| `scintillaArcana` | Scintilla Arcana | magie | rara | La svolta: impari la magia. Click destro lancia l'incantesimo attivo, lo scatto passa a Spazio. Sblocca tutte le carte Magia. |
| `pallaFuoco` | Palla di Fuoco | magie | rara | Sfera di fuoco verso il cursore: esplode e incendia il gruppo colpito. |
| `novaGelo` | Nova di Gelo | magie | rara | Onda di gelo intorno a te: danni e bestie rallentate a metà velocità. |
| `curaFalo` | Cura del Falò | magie | comune | Le fiamme sacre ti ricuciono: cura te e il cuore del villaggio. |
| `radici` | Radici Avvinghianti | magie | comune | Radici dal terreno intorno al cursore: l'orda resta inchiodata sul posto. |
| `ventoTagliente` | Vento Tagliente | magie | comune | Raffica a lama davanti a te: respinge e taglia l'orda. |
| `spiriti` | Richiamo degli Spiriti | magie | epica | Tre spiriti degli antenati combattono al tuo fianco per 14 secondi. |
| `arciereVillaggio` | Arciere del Villaggio | alleati | comune | Arciere che difende il falò a frecce rapide. |
| `fabbro` | Fabbro | alleati | rara | Martello e incudine: costruzioni più rapide e cuore riparato nel tempo. |
| `guaritrice` | Guaritrice | alleati | rara | Erbe e canti antichi: cura il campione a intervalli. |
| `lanciere` | Lanciere | alleati | comune | Lanciere a guardia del cuore: infilza chi si avvicina al falò. |
| `stendardo` | Stendardo | alleati | rara | Lo stendardo della tribù sventola sul falò: il cuore resiste e si rigenera. |
| `scudiero` | Scudiero | alleati | rara | Scudiero al tuo fianco: attira le bestie vicine e le rallenta. |
| `calamita` | Calamita di Scintille | potenziamenti | comune | Le Scintille di Conoscenza volano verso di te da molto più lontano. |
| `pelleDura` | Pelle Dura | potenziamenti | rara | Armatura di cuoio e bronzo: subisci meno danni da ogni colpo. |
| `sangueCaldo` | Sangue Caldo | potenziamenti | comune | Il sangue degli antenati ti ricuce piano piano. |
| `menteLucida` | Mente Lucida | potenziamenti | rara | Pensieri chiari in battaglia: scatto e incantesimi si ricaricano prima. |
| `scintilleGemelle` | Scintille Gemelle | potenziamenti | rara | Ogni tanto una Scintilla ne vale due. |

## Parte 2 — Texture dipinte (stesso stile delle illustrazioni)

Servono al posto delle texture provvisorie generate da Claude per le carte e la slot.

| File | Uso | Formato |
|---|---|---|
| `assets/textures/legno-quercia.webp` | Faccia delle carte di legno (assi di quercia verticali, venatura lungo l'asse, qualche nodo) | 480×720, WebP ≤ 40 KB, **senza** bordi né ombre (il bordo lo disegna il gioco) |
| `assets/textures/pietra-arenaria.webp` | Faccia delle carte di pietra e delle rune della slot (arenaria chiara ocra-grigia, grana e piccoli pori) | 480×720, WebP ≤ 40 KB, uniforme, niente crepe vistose (il testo ci va sopra) |
| `assets/textures/terreno-pietra.webp` | Terreno dell'Età della Pietra (terra battuta, erba rada, sassi piccoli) | 512×512 **tileable senza cuciture**, WebP ≤ 60 KB, vista dall'alto |

Le texture devono restare **chiare e poco contrastate**: sopra ci va testo scuro.

## Consegna
Una PR con tutto, anteprime nella descrizione, riga in `IN-CORSO.md` spostata in "Finito di recente". Nicholas approva guardando, poi Claude integra nel gioco.
