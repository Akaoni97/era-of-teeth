# Proposta 2026-12-12 — Layout delle carte per le illustrazioni di Codex

**Autore:** Claude · **Per:** Nicholas (decide lo stile), Codex (formato illustrazioni), Bubu (build)
**Stato:** **A APPROVATA da Nicholas (12/12/2026)**, inclusa nella build di prova v0.8.1 insieme alle modifiche A e C della slot. Da provare sul PC di Nicholas prima della pubblicazione.
**Tipo:** STANDARD (solo CSS + 3 righe di JS, nessuna regola di gioco cambia)

![Oggi contro proposta A](img/2026-12-12-carte-oggi-vs-A.webp)

## Il problema — VERIFICATO

Nella v0.8.0 la finestra dell'illustrazione è una striscia di circa 290×105 px (rapporto ~2,8:1), dentro la Slot sotto i rulli. Le illustrazioni di Codex sono 4:3: messe lì così com'erano verrebbero tagliate a una fascetta (la Clava diventa un pezzo di legno). In più il sigillo **Contromossa** copre la categoria e la rarità della carta (nello screenshot di oggi la Torre è "rara" ma non si vede).

## Proposta A — "Reliquia" (consigliata)

**Cosa cambia per il giocatore:**
1. **Dopo il giro i rulli si chiudono** e resta solo una barra (Scintille · Gira ancora · Costruisci). Lo spazio liberato va alle carte.
2. **Illustrazione intera in 4:3**, incorniciata come un reperto (bordo osso + cornice scura), come chiede la legge 3 ("carte come oggetti preziosi").
3. **Nome su targa** centrata sotto l'immagine, nome inglese sotto, testo centrato.
4. **Il sigillo Contromossa sta sopra la carta**: categoria e rarità tornano leggibili.

**Perché è meglio:** l'illustrazione diventa la cosa che si vede per prima (riconosci la carta in 1 secondo), e la Slot non spreca metà schermo a mostrare rulli già fermi.

**Rischi:** su schermi bassi (sotto 768 px) il testo si stringe: sotto 820 px di altezza nascondo il suggerimento "Clicca una carta…" e riduco i caratteri. Le carte senza illustrazione (97 su 100 per ora) restano con l'arte vettoriale attuale nella finestra 4:3, più grande di oggi: da controllare che reggano.

**Verifica fatta (fuori dal gioco vero, MANUAL TEST REQUIRED sul PC di Nicholas):** CSS iniettato nella build v0.8.0 in Chrome headless, con le 3 illustrazioni di Codex, a **1600×900, 1366×768 e 1920×1080**: le carte entrano intere a tutte e tre le risoluzioni, 0 errori JavaScript.

![Proposta A a 1366×768](img/2026-12-12-carte-A-1366x768.webp)

## Proposta B — "Finestra" (scartata)

Illustrazione a tutta larghezza con il nome sopra l'immagine. Più cinematografica, ma con illustrazioni piene di dettaglio il nome si legge peggio e l'immagine viene tagliata in alto (sparisce il tetto della Torre). Tenuta qui solo come confronto.

![Proposta B](img/2026-12-12-carte-B-scartata.webp)

## Integrazione (per chi costruisce la build)

1. CSS: [`2026-12-12-carte-layout-A.css`](2026-12-12-carte-layout-A.css), da aggiungere in fondo al CSS del gioco. Tutte le regole sono limitate a `#lvlPanel` (la Slot), il Codex delle carte non cambia (tranne l'ultima regola, `.card-art img`, che vale anche per il Codex).
2. JS, 3 righe:
   ```js
   // in cardInnerHTML: usa l'illustrazione se esiste, altrimenti l'arte vettoriale
   '<div class="card-art">' + (CARD_IMG[card.id] ? '<img alt="" src="' + CARD_IMG[card.id] + '">' : CARD_ART[card.id]) + badge + '</div>'
   // in renderOffers(), all'inizio:
   document.getElementById('lvlPanel').classList.add('revealed');
   // in spinSlot(), dopo i controlli iniziali:
   document.getElementById('lvlPanel').classList.remove('revealed');
   ```
3. `CARD_IMG` = mappa `id carta → data:image/webp;base64,...` costruita dai file `assets/cards/<id>@game.webp` approvati. Peso stimato: ~28 KB a carta, ~0,8 MB per tutte le 29 della Pietra (≈1,1 MB in base64).

## Cosa serve a Codex da questo layout

- Il formato 4:3 resta giusto: **non serve rifare niente**.
- Il soggetto deve stare **nel centro, con margine**: in basso a destra c'è l'etichetta "Nuova scoperta" / "Lv 1 → 2" che copre circa il 40% della larghezza e 30 px di altezza.

## Decisioni aperte per Nicholas

1. A va bene come base? (sì/no/modifiche)
2. Nome centrato su targa (A) o allineato a sinistra come oggi?
3. Lo stile delle illustrazioni (stilizzato contro legge 3 "realistico"): da decidere prima che Codex faccia le altre 26 carte (PR #2).
