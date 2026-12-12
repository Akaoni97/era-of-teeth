# Crescita del villaggio e della popolazione

**Stato:** PROPOSTA (Claude, 12/12/2026) — in attesa della scelta di Nicholas
**Classe:** STRUCTURAL (cambia la progressione di una run)

## Da dove partiamo

Nicholas vuole che la run inizi **senza capanne**: solo il falò e pochi abitanti, e che il villaggio e la popolazione **crescano** durante la partita.

Oggi:
- all'inizio ci sono già 2 capanne decorative (non hanno effetti di gioco);
- gli abitanti partono in 2 e aumentano solo con la carta **Nuovo Abitante**; servono come costruttori (fino a 3 lavorano allo stesso cantiere);
- fra le 100 carte non esiste una carta "Capanna".

Nella build di prova `era-of-teeth-0.9.4-prova-falo.html` le 2 capanne iniziali sono già nascoste (solo grafica, nessun effetto sul gioco).

## Opzioni

### A — Capanne come edificio
Nuova carta edificio **Capanna** (Pietra, comune), piazzata dal giocatore. Ogni capanna dà **+2 posti**. La carta Nuovo Abitante funziona solo se c'è un posto libero.
- Pro: semplice, il giocatore decide tutto.
- Contro: è "una carta in più" da pescare; se la slot non la offre, il villaggio resta fermo.

### B — Crescita automatica
Nessuna carta nuova. A fine ondata, se la popolazione ha superato una soglia, gli abitanti **costruiscono da soli** una capanna in un punto libero, e nasce un abitante ogni 2 ondate.
- Pro: il villaggio cresce sempre, a colpo d'occhio.
- Contro: il giocatore non sceglie, e la crescita non è legata a quello che fa.

### C — Ibrido (consigliata)
- **Partenza:** falò + 2 abitanti con giacigli di pelli, nessuna capanna.
- **Capanna** = edificio piazzato dal giocatore, **+2 posti**. Per non sforare le 100 carte, prende il posto di una carta della Pietra poco scelta (da decidere insieme), oppure resta fuori dalla slot e si sblocca nella pausa dopo l'ondata 1.
- **Nascite:** in ogni pausa fra le ondate nasce **1 abitante** se ci sono posti liberi (**+1** se c'è un Pozzo o un Magazzino). La carta Nuovo Abitante resta e porta subito un abitante in più.
- **Perché conta avere più gente:** costruzioni più rapide (già così oggi). Si può aggiungere un bonus piccolo e leggibile, per esempio +1 Scintilla per abitante a fine ondata.
- **Ere:** le capanne cambiano aspetto con l'era (paglia → canne e bronzo → pietra → graticcio feudale), come fa già oggi la capanna decorativa.

## Cosa cambia per il giocatore

Il primo minuto è più intimo: un fuoco, due persone. Alla fine della run vede **il villaggio che ha costruito lui**, e la sua crescita diventa la misura del progresso.

## Cosa rischia di rompere

- Bilanciamento della costruzione: con meno costruttori all'inizio gli edifici vanno su più lenti.
- Roster delle 100 carte e `content/cards.json` (si rigenera con `tools/extract-content.mjs`).
- Il cancello "divertimento nei primi 3 minuti": senza capanne la scena iniziale deve reggere col falò e gli abitanti (per questo il falò è stato rifatto nella stessa build).

## Come si verifica

- Simulazione: popolazione e numero di capanne ondata per ondata in 20 run automatiche (`__EOT`).
- MANUAL TEST REQUIRED: run completa sul PC di Nicholas; il villaggio a fine run deve "sembrare suo".

## Da decidere (Nicholas)

1. Opzione A, B o C?
2. Se C: la Capanna sostituisce una carta della Pietra (quale?) oppure si sblocca dopo l'ondata 1 fuori dalla slot?
3. Bonus per abitante: sì o no?
