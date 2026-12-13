# Horde DNA · Pelle di Cenere

**Stato: INTEGRATA in v0.11.3** (Claude, 13/12/2026, su richiesta di Nicholas «procedi con l'integrazione»). Avviso con illustrazione e testo su due righe; il sigillo «◆ Contromossa» nella slot esisteva già e mostra la carta scelta dalla logica esistente (nessuna regola nuova). Verificato in automatico a 1366×768 e 1920×1080: avviso, contromossa sigillata (es. Lancia di Selce, mai una carta di fuoco), 0 errori. **MANUAL TEST REQUIRED** in una partita vera.

![Bestia con Pelle di Cenere](../../assets/horde-dna-ash@game.webp)

## Cosa vede il giocatore

- All’attivazione della mutazione, l’avviso esistente mostra la nuova illustrazione, il nome «Pelle di Cenere» e il testo «L’orda subisce il 70% di danni da fuoco in meno.»
- In seconda riga «I Divisori si dividono più spesso.»
- Alla prossima Slot, mostrare il sigillo «◆ Contromossa» sopra la carta già selezionata dalla logica esistente. «Lancia di Selce» è l’esempio della demo. La carta effettiva dipende da era e pool.
- Il sigillo ha testo oltre al colore. Conservare visibili nome, rarità e angolo del livello.

## Perché

L’avviso comunica sia l’effetto sia la tattica da cambiare. Il sigillo collega la mutazione alla risposta nel punto in cui il giocatore deve prendere una decisione.

## Integrazione e verifica

- Riutilizzare l’evento dell’avviso esistente e la carta di contromossa restituita dalla logica esistente. Conservare tempistiche di gioco, effetti, scelta al click e garanzia della prossima Slot. Nessuna nuova regola di reroll.
- In gioco usare `assets/horde-dna-ash@game.webp` (400 × 300, 39.310 byte).
- Rischio da verificare: l’avviso può coprire il gioco e il sigillo può alterare l’altezza della carta. Preferire il punto di ancoraggio del layout Reliquia e una sola riga per l’effetto principale.
- Verificato: formati WebP e corrispondenza dei testi con la descrizione di `ash` in `content/horde-dna.json`.
- **MANUAL TEST REQUIRED.** Eseguire una partita sul PC di Nicholas, attivare `ash`, verificare avviso e Slot successiva a 1366 × 768 e 1920 × 1080. Controllare che la carta marcata cambi quando cambia il pool e che restino leggibili rarità e livello.
