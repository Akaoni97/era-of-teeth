# Primi 3 minuti e onboarding senza pareti di testo

**Stato: APPROVATA da Nicholas il 14/12/2026** (brief Bubu 14/12/2026) · implementazione Claude in `v0.18.1 «L'Eco delle Quattro Ere»`
**Cancelli di qualità coperti:** 1) divertimento nei primi 3 minuti; 2) mutazione Horde DNA capita al volo da uno sconosciuto. Secondari: prima impressione, zero blocchi.
**Vincoli:** niente tutorial bloccanti, niente muri di testo, niente asset nuovi pesanti (budget: ≤30 KB codice, 0 asset; tetto payload 26 MiB), combattimento manuale, Horde DNA leale (annunciata + contromossa garantita).

## Cosa succede oggi (analisi sul gioco live v0.16.x)

| Momento | Oggi | Attrito per uno sconosciuto |
|---|---|---|
| Menù | Key art premium, GIOCA Daily Horde evidenziato, 7 voci con icone dipinte | Bene. Rischio: troppe voci pari peso (Ciclo, Personalizzata, Codex) prima di sapere cos'è il gioco |
| Secondi 0–30 | Run classica, ondata 1, Campione al Falò, WASD+mouse | Se non clicca, niente succede: attacco manuale non è ovvio; il primo nemico arriva senza "invito" |
| Ondata 1 | Pochi Corridori, numeri di danno, Scintille | Buono il feedback danno; debole il perché raccogliere Scintille |
| Prima Slot | Fine ondata, 3 carte Reliquia, scena ferma | Momento wow, ma scelta senza contesto: non sa cosa gli serve |
| Prima costruzione | Pausa dell'orda, carta edificio, piazzamento libero, abitanti costruiscono | Bello, ma due sistemi nuovi insieme (carte + costruzione) |
| Prima mutazione | Ondata 4 (cambio era Bronzo), annuncio Horde DNA + sigillo contromossa | Arriva tardi rispetto ai 3 minuti: lo sconosciuto può mollare prima di vedere il gancio |
| Primo Apex | Fine era Pietra (ondata 3), avviso predatorio, 3 fasi telegrafate | Forte, ma se muore lì senza capire perché, è frustrazione non gancio |

**Diagnosi:** il gioco è già ricco; il problema è di *sequenza e segnali*, non di contenuti. Il gancio unico (l'orda impara) si vede troppo tardi e i primi 30 secondi non insegnano il gesto base (clicca per colpire).

## Proposta: micro-segnali diegetici (mai bloccanti)

1. **Il primo clic si insegna da solo (0–10s):** il primo Corridore entra rallentato del 20% e punta il Campione; quando entra nel raggio del fendente, l'arco dell'arma pulsa una volta in ambra e il castone LMB nell'HUD si accende. Nessun testo. Se il giocatore clicca, hitstop+numero+suono fanno il resto. Solo prima run (flag localStorage), poi mai più.
2. **Scintille con destinazione (ondata 1):** le prime Scintille volano visibilmente verso il Falò e il contatore pulsa; alla prima Slot il costo/scelta è già "pagato" in testa: ha visto accumulare, ora spende.
3. **Prima Slot guidata dalla fantasia, non dal testo:** una delle 3 carte è sempre un edificio semplice (Muro o Trappola) con sigillo "consigliata" discreto (zanna ambra, non badge cartoon) solo alla prima Slot in assoluto. Le altre due libere: scelta vera, ma con un ancoraggio.
4. **Costruzione in un gesto:** dopo la prima carta edificio, il ghost di piazzamento appare già agganciato in un punto sensato (anello attorno al Falò, lato da cui è arrivata l'orda) — il giocatore può spostarlo, ma può anche solo confermare. Gli abitanti che corrono a costruire sono il tutorial.
5. **Horde DNA anticipata in miniatura (ondata 2):** non la mutazione piena: un "presagio" — 3–4 bestie con un tratto visibile (es. pelliccia più chiara se hai usato fuoco, formazione larga se hai usato area) e il sigillo Horde DNA nell'HUD che si incide di una tacca con suono di pietra. Nessun malus vero. A ondata 4 la mutazione vera arriva e lo sconosciuto pensa "ah, era questo": il gancio è stato seminato.
6. **Annuncio mutazione in 3 battiti (≤3s):** suono (corno/ululato) → bestie nuove inquadrate dal bordo con tratto evidente → sigillo contromossa che si accende sulla Slot successiva. Testo massimo: nome mutazione, 2 parole. Il resto lo dice la scena.
7. **Primo Apex come spettacolo, non esame:** avviso predatorio già presente; aggiungere che a vita Apex <66% il primo telegrafo è più lento (+30% tempo) solo al primo Apex in assoluto. Muori imparando, non punito.

## Ritmo ondate 1–3 (classica; Ciclo: prime 2 notti analoghe)

- **Ondata 1 (0:00–1:00) — il gesto:** pochi Corridori a ondate brevi, zero Sputatori/Bruti. Obiettivo: 10 colpi andati a segno, prime Scintille, prima Slot a fine ondata.
- **Ondata 2 (1:00–2:00) — la scelta:** prima costruzione + presagio DNA + primi Divisori. Pausa costruzione più lunga del normale (+10s, solo ondata 2 prima run).
- **Ondata 3 (2:00–3:00) — lo spettacolo:** Apex Lupo di Pietra con telegrafi leggibili, Forziere Reliquia alla morte. A 3:00 lo sconosciuto ha visto: colpire, scegliere, costruire, presagio DNA, Boss. Se molla dopo, molla conoscendo il gioco.

Nessun cambio a ondate 4–12, bilanciamento robot invariato fuori dai primi 3 minuti.

## Passi piccoli (ognuno rilasciabile da solo, ok Nicholas per passo)

1. Segnale primo clic + Scintille verso il Falò (solo codice, flag prima run).
2. Prima Slot ancorata + ghost pre-agganciato.
3. Presagio DNA ondata 2 + annuncio 3 battiti.
4. Ritmo ondate 1–3 + primo Apex gentile.
5. (Opzionale) Menù: alla prima apertura, GIOCA più grande e voci secondarie attenuate; dalla seconda apertura menù pieno.

## Rischi

- Segnali scambiati per bug/effetti: mitigare con coerenza ambra=firma Campione, mai rosso (rosso = pericolo/occhi orda).
- Presagio letto come mutazione già attiva: niente malus, tratto solo visivo, sigillo a tacca parziale.
- Veterani infastiditi: tutto dietro flag prima run / prima Slot / primo Apex, disattivabile in Opzioni ("Segnali guida").
- Ritmo ondate 1–3 più lento annoia chi rigioca: applicare il ritmo pieno solo prima run; dalla seconda, tempi attuali.

## Verifica (cancelli 1 e 2)

- **Test sconosciuto (decisivo):** 3 persone mai viste, nessuna spiegazione, osservare in silenzio: (a) primo colpo entro 30s senza aiuto; (b) a fine ondata 1 sa dire cosa sono le Scintille; (c) dopo presagio/mutazione sa dire in una frase cosa fa l'orda ("si adatta a me"); (d) arriva all'Apex o muore sapendo perché. Pass = 2 su 3 su (a)+(c).
- **Robot:** run classica+Ciclo intere, 0 errori, tempi ondate 1–3 registrati; vittorie robot invariate ±5 punti.
- **MANUAL TEST Nicholas:** primi 3 minuti da zero (reset flag), leggibilità segnali a 1366×768, nessuna parete di testo percepita.
- **Peso:** delta payload ≤30 KB, 0 asset nuovi.

## Cosa cambia per il giocatore / perché meglio

Lo sconosciuto capisce il gesto in 10 secondi, il gancio Horde DNA entro 2 minuti e il Boss entro 3 — senza leggere niente. È la differenza tra "altro survivors" e "l'orda impara": il nostro unico vero differenziatore, finalmente in vetrina subito.

## Esito v0.18.1 (Claude, 14/12)

Fatti i passi 1–4 (il 5, menù semplificato alla prima apertura, resta fuori). Differenze: la prima Slot preferisce la **Trappola** (il Muro si traccia in due clic e il fantasma pre-agganciato vale solo per gli edifici a un punto); nella prima partita niente eventi ai margini prima dell'ondata 5, per non sovrapporli a gesto, scelta e Apex; il presagio sceglie il tratto con la stessa logica della mutazione vera (fuoco → Pelle di Cenere, proiettili → Formazione Larga, lontano → Fossori, altrimenti Corazza di Ferro). L'annuncio in 3 battiti vale per tutti, non solo per la prima partita. Da verificare: test sconosciuto con 3 persone.
