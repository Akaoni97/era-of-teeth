# Totem della Tribù — scena dipinta e Altare dei Trofei

**Data:** 14/12/2026 · **Autore:** Claude · **Stato:** direzione APPROVATA da Nicholas il 14/12/2026 («Quadro dipinto» e «Altare dei Trofei»). Il layout del pannello va integrato **dopo l'ok di Nicholas sulle prove di Codex** (richiesta `docs/richieste/codex-007-scena-totem.md`).

## Cosa ha detto Nicholas (playtest v0.16.0)

- Il pannello del Totem della Tribù è troppo basilare: vuole una scena sua, molto più bella da vedere.
- I Trofei 3D sono caotici: si mischiano con gli altri oggetti del villaggio, che a loro volta non si leggono ancora bene.
- Il resto va bene.

## 1. Altare dei Trofei (v0.16.1) → Santuario (v0.16.2) → Grotta degli Antenati (v0.16.3, già fatto)

**Aggiornamento v0.16.3** (Nicholas: «non al centro, fa confusione; più in là del villaggio, come una caverna»): Totem e Trofei fuori dal villaggio, a nord-ovest, all'imbocco di una grotta di roccia rivolta verso il Falò, con un sentiero di pietre.

**Aggiornamento v0.16.2** (Nicholas: «vorrei che fosse una parte della mappa ma bella visibile»): l'altare diventa il **Santuario della Tribù**, un luogo fisso dietro il Falò (0, −8,8), sempre presente anche vuoto. Ha piattaforma a gradoni, cerchio di menhir, due bracieri accesi e un Totem più grande con testa intagliata, braccia e cresta di zanne; gli occhi del Totem si accendono con le vittorie. Non ci si costruisce sopra. Il testo sotto descrive la v0.16.1.


**Cosa cambia per il giocatore:**
- Trofei e Totem non sono più sparsi attorno al Falò.
- Stanno tutti su un **altare di pietra ottagonale** a nord-est del Falò, con un alone caldo a terra.
- Il Totem è in fondo all'altare; i 4 Trofei stanno davanti, ciascuno sul suo piedistallo, con un piccolo bagliore quando è guadagnato.
- I piedistalli vuoti restano visibili: si capisce subito che ne mancano.
- L'altare compare con il primo Trofeo o la prima vittoria.

**Perché è meglio:** un solo gruppo con un bordo chiaro si legge come «la collezione della tribù» e non si confonde con steccati, pali e legna.

**Cosa rischia:**
- Un edificio piazzato sopra l'altare si sovrappone visivamente, perché l'altare non ha collisione: è voluto, per non bloccare percorsi e costruzione.
- Gli abitanti possono attraversarlo.

**Verifica:** screenshot di giorno e di notte nel Ciclo, 0 errori, robot completo. **MANUAL TEST REQUIRED:** leggibilità sul PC di Nicholas.

## 2. Pannello del Totem come scena dipinta (dopo le prove di Codex)

**Cosa cambia per il giocatore:** il pannello non è più un riquadro con liste. Diventa il quadro di Codex a tutto schermo, con gli elementi appoggiati nei punti fissi del dipinto:

- **Titolo:** «Il Totem della Tribù» inciso, nella fascia alta del cielo.
- **Zanne Trofeo:** una targa d'osso in alto a destra, con il numero inciso.
- **Trofei:** i 4 Trofei dipinti di Codex (già in repo) sui piedistalli. Quelli guadagnati sono accesi dal fuoco; quelli mancanti sono una sagoma scura, e al passaggio del mouse compare «Abbatti il Lupo di Pietra».
- **Totem:** le 12 scanalature dipinte. Quelle guadagnate (una per vittoria) si accendono d'ambra; i Patti mantenuti diventano piccoli sigilli di ceralacca sul fusto.
- **Origini:** 4 targhe di materiale sulla fascia scura in basso, coi materiali HUD Reliquia già nel gioco (osso, bronzo, ferro, pietra) e le icone Origine di Codex quando la serie della PR #16 sarà approvata.
  - Selezionata: bordo di brace.
  - Bloccata: costo inciso e sagoma spenta.
- **Patti:** 5 sigilli di ceralacca più «Nessun patto». La regola compare al passaggio del mouse o alla selezione; quelli mantenuti hanno il titolo inciso.
- **Pulsanti:** «Gioca ▸» come grande targa di brace; «Indietro» piccolo.
- Tutto senza scorrere a 1366 × 768 e a 1920 × 1080.

**Perché è meglio:** è un luogo del mondo dipinto come le carte, non un modulo. Ogni vittoria si vede come un anello acceso; ogni Trofeo come un oggetto prezioso su un piedistallo.

**Cosa rischia:**
- **Peso:** +≤250 KB per il dipinto. Il payload è a 23,19 MiB, il tetto è 26 MiB.
- **Leggibilità del testo sopra il dipinto:** la fascia bassa deve restare quieta, come chiede la richiesta.
- **Finestre strette:** il quadro si ritaglia ai lati e gli elementi restano agganciati alle percentuali del dipinto.

**Verifica:** screenshot a 1920 × 1080 e 1366 × 768 con 0, 2 e 4 Trofei, con 0, 5 e 12 anelli, con le Origini bloccate e sbloccate. Poi robot di collaudo. **MANUAL TEST REQUIRED:** prima impressione di Nicholas.

**Fino ad allora** resta il pannello attuale della v0.16.0.
