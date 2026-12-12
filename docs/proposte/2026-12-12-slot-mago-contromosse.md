# Proposta 2026-12-12 — Slot delle Scoperte: mago, contromosse, carte d'era

**Autore:** Claude · **Per:** Nicholas (decide), Bubu (integra e verifica) · **Gioco analizzato:** v0.8.0 (`update/payload/index.html`, SHA-256 `948ea6a5…0c02`)
**Stato:** **C e A APPROVATE da Nicholas (12/12/2026)** → da integrare in v0.8.1 da Bubu, dopo il playtest di Nicholas. **D in attesa** di una run di prova. Nessun file in `update/` è stato toccato.

Legenda: **VERIFICATO** = letto nel codice v0.8.0 · **SIMULATO** = da `tools/simulate-slot.mjs` (20.000 run, seed 42) · **MANUAL TEST REQUIRED** = serve una run vera sul PC di Nicholas.

---

## In breve

| # | Proposta | Tipo | Cosa ottieni | Rischio |
|---|---|---|---|---|
| **C** | Niente contromosse di fuoco se è attiva Pelle di Cenere | MICRO | Legge 7 rispettata in ogni run | Quasi nullo |
| **A** | Scintilla Arcana offerta di sicuro alla prima pausa del Bronzo | MICRO | Il percorso mago esiste in ogni run, non in 6 su 10 | Slot del Bronzo un po' più "prevedibile" |
| **D** | In ogni giro della slot, almeno 1 carta dell'era in corso | STANDARD | Le carte Feudali si vedono 5 volte di più | Meno carte vecchie: build "Pietra pura" più rare |

**Consiglio:** C + A subito (prima del 18, sono poche righe e sistemano promesse che il gioco fa già). D dopo una run di prova di Nicholas.

---

## C — Contromossa garantita che non funziona (MICRO)

**Il problema — VERIFICATO.** Formazione Larga (`MUTS.wide`) ha 8 contromosse; 5 fanno danno da fuoco: `clavaFuoco` (WEAPONS.cat = fire), `fossa`, `pallaFuoco`, `meteoriti`, `olioBollente` (tutte chiamano `aoeDamage`/`damageEnemy` con `'fire'`). Pelle di Cenere riduce il fuoco del 70% (`if (cat === 'fire' && mutActive('ash')) applied *= 0.3`). Se a ondata 4 arriva Cenere e a ondata 8 Formazione Larga, la slot "garantisce" una contromossa che fa il 30% del danno.

**Quanto succede — SIMULATO.** Nel 13,8% di tutte le run (mutazioni equiprobabili). Quando l'ordine è Cenere → Formazione Larga, la contromossa offerta è di fuoco circa **8 volte su 10**.

**Cosa cambia per il giocatore:** la carta con il sigillo "contromossa" funziona sempre. **Perché è meglio:** è la promessa centrale dell'Horde DNA (legge 7). **Cosa rischia di rompere:** niente di visibile; se un giorno tutte le contromosse disponibili fossero di fuoco, il codice ricade sulla lista originale. **Come si verifica:** dalla console (F12) durante una run: `__EOT.G().mutations.push('ash'); __EOT.forceCounter('wide')`, poi alla pausa gira la slot più volte → la carta "contromossa" non deve mai essere una delle 5 di fuoco. MANUAL TEST REQUIRED.

Codice proposto (in `genOffers()`, subito dopo `var counters = ...filter(...)`):

```js
var FIRE_CARDS = ['clavaFuoco','fossa','pallaFuoco','meteoriti','peceEsplosiva','fiammaEterna','apocalisse','olioBollente','frecceIncendiarie','cuoreDrago'];
if (mutActive('ash')){
  var noFire = counters.filter(function(id){ return FIRE_CARDS.indexOf(id) < 0; });
  if (noFire.length) counters = noFire; // mai una contromossa che l'orda ha già imparato a ignorare
}
```

**Nota:** nel Ferro, per un giocatore senza magia, dopo il filtro l'unica contromossa a Formazione Larga resta l'*Alabarda*. Funziona, ma è una sola carta: se vuoi più varietà, aggiungere un'altra contromossa non di fuoco (es. *Balestra Fissa*, edificio del Ferro) è una scelta di design tua.

---

## A — Il percorso mago in ogni run (MICRO)

**Il problema — VERIFICATO + SIMULATO.** Scintilla Arcana entra nel pool dal Bronzo con peso ×4, ma resta un'estrazione a caso tra ~47 carte. Anche con un giocatore che la prende appena la vede, **solo il 61,5% delle run diventa mago** (67,8% con 2 giri per pausa), in media dopo l'ondata 6,7. Il sito e il menù promettono "dal Bronzo diventi mago".

**Cosa cambia per il giocatore:** alla prima pausa del Bronzo (dopo l'ondata 4) la Scintilla Arcana è sempre tra le 3 carte. Può non prenderla. **Perché è meglio:** 20 carte su 100 (le Magie) diventano raggiungibili in ogni run; il mago arriva all'ondata 4 invece che 6,7 → più tempo per goderselo. **Rischio:** con la contromossa della mutazione di ondata 4 quella pausa ha 2 carte su 3 già decise (contromossa + Scintilla): resta 1 sola carta a caso. **Come si verifica:** 5 run di fila, la pausa dopo l'ondata 4 mostra sempre la Scintilla. MANUAL TEST REQUIRED.

Codice proposto (in `genOffers()`, subito dopo il push della contromossa):

```js
if (!G.mage && G.era >= 1 && !G.sparkOffered){
  var sa = cardById('scintillaArcana');
  if (sa && exclude.indexOf(sa.id) < 0){ offers.push({ card: sa, counter: false }); exclude.push(sa.id); G.sparkOffered = true; }
}
```

(Offerta garantita una volta sola: se il giocatore la rifiuta, torna al peso ×4 normale. `G.sparkOffered` parte `undefined`, quindi non serve toccare `newGame`.)

---

## D — Le carte Feudali non le vede nessuno (STANDARD)

**Il problema — VERIFICATO + SIMULATO.** 12 ondate = 11 pause; il Feudale ne ha solo 2 (dopo le ondate 10 e 11). Il pool è cumulativo e le comuni vecchie pesano 55 contro 11 di un'epica. Risultato attuale: una carta Feudale compare nel **2,0%** delle run, un'epica Feudale nell'1,8%, una leggendaria nello 0,7%. **24 carte su 100** compaiono in meno del 5% delle run. Apocalisse di Cenere, Castello Minore e Cuore di Drago sono di fatto invisibili.

**Cosa cambia per il giocatore:** in ogni giro della slot almeno 1 carta su 3 è dell'era in corso. Entrare nel Feudale significa vedere subito spadoni, trabucchi e balestrieri. **Perché è meglio:** ogni era si sente nuova; il finale ha i suoi pezzi migliori.

| Variante (SIMULATO, 1 giro gratis per pausa) | Feudale | Epiche Feudali | Leggendarie | Carte sotto il 5% |
|---|---|---|---|---|
| v0.8.0 attuale | 2,0% | 1,8% | 0,7% | 24/100 |
| B · peso ×3 all'era in corso (alternativa scartata) | 7,5% | 6,7% | 2,6% | 10/100 |
| **D · 1 carta dell'era per giro** | **10,3%** | **9,6%** | **3,7%** | **7/100** |
| A + C + D insieme | 10,6% | 8,1% | 3,0% | 5/100 |

**Limite onesto:** anche con D il Feudale resta corto (2 pause). Portarlo davvero al centro richiede di cambiare la struttura delle ondate (es. 4 ondate Feudali o una pausa extra) — è STRUCTURAL e non va fatto prima del lancio.

**Rischio:** sinergie "tre della stessa categoria" un po' meno frequenti (la carta d'era non rispetta sempre la categoria del jackpot se l'era non ne ha); carte di Pietra meno viste nelle ere tarde (53,5% → 46%). **Come si verifica:** `node tools/simulate-slot.mjs` + una run completa di Nicholas guardando se la slot nel Ferro/Feudale "sa di nuovo". MANUAL TEST REQUIRED.

Codice proposto (in `genOffers()`, prima del `while (offers.length < 3)`):

```js
var eraPool = pool.filter(function(c){ return c.era === G.era; });
if (offers.length < 3 && eraPool.length){
  var ec = weightedCard(eraPool, exclude, jackpot ? jackCat : null);
  if (ec){ offers.push({ card: ec, counter: false }); exclude.push(ec.id); }
}
```

---

## Note fuori dalla slot (da valutare, nessun codice)

- **Coerenza storica (legge 1):** *Lama di Ossidiana* è leggendaria nel Feudale, ma l'ossidiana è materiale della Pietra. *Cuore di Drago* è fantasy. Opzioni: rinominare (es. "Lama di Damasco", "Cuore del Leone") o spostarle. Decide Nicholas.
- **Simulatore vecchio:** `tools/simulate.mjs` lavorava sulle 9 carte del primo prototipo (era Neon): il suo "PASS" non diceva niente del gioco attuale. Sostituito da `tools/simulate-slot.mjs`, che legge `content/cards.json`.
- **Cosa NON simula `simulate-slot.mjs`:** combattimento, probabilità di vittoria, FPS, il vero stile di gioco che sceglie la mutazione. Misura solo cosa offre la slot.

## Verifica già fatta (fuori dal gioco)

I tre snippet A, C, D sono stati inseriti nel vero `genOffers()` estratto dalla v0.8.0 ed eseguiti 3.000 volte con lo stato di gioco simulato (scenario: Ferro, non mago, Cenere + Formazione Larga attive; poi Feudale da mago). Risultato: sempre 3 carte diverse, Scintilla presente quando prevista, 0 contromosse di fuoco sotto Cenere, sempre almeno 1 carta dell'era. **Questo prova che il codice gira e fa quello che dice, non che il gioco sia più divertente:** quello resta MANUAL TEST REQUIRED su una run vera.

## Test della build di prova v0.8.1 (C + A) — 12/12/2026

Build: `era-of-teeth-0.8.1-prova.html` = payload v0.8.0 + solo gli snippet C e A (nient'altro cambiato). Provata in Chrome headless (WebGL software) con le funzioni di debug `__EOT`, confrontata con la v0.8.0 originale nelle stesse condizioni:

| Controllo | v0.8.0 | v0.8.1 prova |
|---|---|---|
| Pausa dopo il primo Bronzo, non mago: Scintilla Arcana tra le 3 carte | no (Sangue Caldo, Barricata, Lancia di Selce) | **sì** |
| Ondata 8 (Ferro), Cenere + Formazione Larga: contromosse di fuoco su 10 giri a era stabile | **7 su 10** | **0 su 10** (sempre Alabarda) |
| Errori JavaScript nella pagina | 0 | 0 |

Nota del test: nei primi 2 giri, fatti mentre la cinematica di cambio era era ancora in corso (era = Bronzo), la v0.8.1 ha offerto una carta di fuoco: nel Bronzo l'unica contromossa a Formazione Larga è di fuoco, quindi il codice ricade correttamente sulla lista originale. Nel gioco vero Formazione Larga + Cenere insieme arrivano solo dall'ondata 8 (Ferro).

**Ancora da fare (MANUAL TEST REQUIRED):** una run completa di Nicholas sul suo PC con la build di prova, poi integrazione e pubblicazione da parte di Bubu.

## Cosa contiene questo branch

- `content/*.json` rigenerati dal gioco v0.8.0 con `tools/extract-content.mjs` (100 carte, 7 nemici, 4 ere, 3 mutazioni). `content/discoveries.json` (9 carte del prototipo) rimosso: sostituito da `content/cards.json`.
- `tools/simulate-slot.mjs` (nuovo) · `tools/simulate.mjs` (vecchio, rimosso) · `package.json` script `extract` e `simulate` · `docs/CONTRIBUTING.md` aggiornato (le carte si propongono, non si scrivono nel JSON generato).
- `README.md` e `docs/GAME_DESIGN.md` riscritti sullo stato reale (niente più Neon/laser).
- Nessuna modifica a `update/`, a `CLAUDE.md` o al gioco.
