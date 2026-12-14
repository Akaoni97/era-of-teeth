# Villaggio ed edifici pittorici per 4 ere — brief design

**Data:** 14/12/2026 · **Autore:** Bubu · **Stato: PROPOSTA — in attesa ok Nicholas**
**Base:** main v0.16.1 «L'Altare dei Trofei» (24.314.531 byte = 23,19 MiB). Campione unico 4 ere + Mago approvato da Nicholas (PR #17). Sola proposta: nessun codice, nessun asset scaricato, `src/index.html`/`update/`/`assets/` non toccati.

## Perché ora

Carte (100/100 Reliquia), Campione, orda bestiale, HUD e intro sono pittorici e materici. L'ultimo grande scarto visivo è il **villaggio**: capanne ed edifici costruiti con geometrie semplici e tinte piatte stonano accanto alle carte dipinte e alla key art. È anche ciò che il giocatore guarda per tutta la run e ciò che si vede nei clip TikTok: rifare gli edifici è il salto di prima impressione più grande rimasto, prima del lancio 2027.

Obiettivo: **stesso villaggio che evolve con le ere**, come il Campione — stesse impronte a terra e stesse funzioni, materiali e dettagli che cambiano era dopo era. Niente cambio di gameplay, collisioni, ingombri (`foot`) o bilanciamento: solo resa visiva.

## Regole fisse (non negoziabili)

1. **Budget peso** (audit `2026-12-14-budget-peso-payload.md`): ≤ **250 KB per edificio** misurato nel file (base64 incluso), massimo **8 edifici nuovi ≤2,0 MiB**, tetto duro payload **26 MiB**. Oggi 23,19 MiB: gli edifici entrano solo in sequenza con «Payload snello» (musica fuori −5,80 MiB) o a fronte di rimozioni equivalenti.
2. **Pipeline obbligatoria** per ogni modello esterno: decimazione a budget triangoli, texture atlas ≤512² WebP, compressione geometria + gzip + base64, misura finale registrata in `assets/ASSETS.md`. Niente modelli grezzi.
3. **Licenze**: solo CC0/CC-BY verificate sulla pagina, attribuzione CC-BY in crediti + ASSETS.md. Serie probabili AI (es. noobozkurt ~29k facce uniformi) solo dopo verifica topologia/UV e coerenza con la dichiarazione IA Steam.
4. **Prove-prima**: 3 edifici pilota a dimensione reale in scena (giorno, notte Ciclo, ondata piena) e ok di Nicholas prima della serie. Niente serie completa a scatola chiusa.
5. **Leggibilità**: silhouette riconoscibile in 1 secondo a distanza di gioco, anche di notte; stato danneggiato/crollo leggibile (collisioni vere v0.12.0); ombra di contatto a terra; niente cartoon, niente forme semplici generiche.
6. **FPS**: istanziamento per gli elementi ripetuti (pali, travi, tegole, pietre), un solo materiale/atlas condiviso per era, LOD o semplificazione oltre la distanza di camera. Il menù e la notte non devono pagare gli edifici.

## I 20 edifici veri (da `content/cards.json`, categoria edifici)

| Era | Edifici carta | Priorità visiva |
|---|---|---|
| Pietra | Torre di Guardia, Muro di Pali, Trappola a Spuntoni, Magazzino, Pozzo, Mercato | Alta: è la prima impressione |
| Bronzo | Forgia da Campo, Fucina del Bronzo, Cancello Rinforzato, Stalla | Alta: forgia = cuore dell'era |
| Ferro | Balestra Fissa, Fossa con Pece, Torre di Pietra, Fossa con Acqua, Campanile d'Allarme, Muro di Pietra | Media |
| Feudale | Trabucchino, Torre con Balestrieri, Torre del Mago, Castello Minore | Media: pochi ma iconici |

Più gli elementi fissi di scena: **capanne degli abitanti, Falò centrale, Altare dei Trofei, Totem** — visti in ogni run, vanno trattati come edifici a tutti gli effetti (Altare/Totem appena rifatti in v0.16.0/1: non toccarli, allinearci il resto).

## Piano per era: cosa rifare, cosa migliorare, cosa tenere

### Età della Pietra — «pelle, osso, legno grezzo» (pilota)
- **Rifare**: capanne (tetto di pelli cucite, pali storti, fumo sottile), Magazzino (pelli tese su pali + casse/barili), Mercato (bancarella con tenda di pelle).
- **Migliorare con materiali**: Torre di Guardia (legno grezzo + piattaforma osso/cuoio), Pozzo (pietre a secco + secchio legno), Muro di Pali (pali appuntiti istanziati con variazione, non un blocco unico), Trappola (spuntoni d'osso veri).
- **Candidati catalogo**: Village Fire CC0 (falò animato 454 facce, Avramania), Village Stall CC0 (752), Walltorch CC0 (516), Campfire CC-BY (412), Crates and Barrels CC-BY (7.509). Serie Avramania lowpoly: solo come base geometrica da rimaterializzare materica, mai così com'è.

### Età del Bronzo — «argilla, bronzo, teal»
- **Rifare**: Fucina del Bronzo (forno d'argilla con bocca incandescente, mantice, incudine bronzo) e Forgia da Campo (versione piccola coerente). È l'edificio-simbolo dell'era: merita il budget pieno.
- **Migliorare**: Cancello Rinforzato (legno + bande bronzo), Stalla (tetto paglia, recinto, abbeveratoio), capanne che guadagnano base in mattoni d'argilla.
- **Candidati**: Medieval Forge CC-BY (Arte Hexe, 22.512 facce, da decimare), Medieval Stone Forge CC0 (noobozkurt, 29.961, verifica AI prima), Wooden Gate CC-BY (520), Fence Pack CC-BY (13.384, da ridurre a moduli).

### Età del Ferro — «pietra grigia, ferro battuto, blu freddo»
- **Rifare**: Torre di Pietra (pietra squadrata, feritoie, tetto legno scuro) e Campanile d'Allarme (campana ferro visibile, deve leggersi da lontano).
- **Migliorare**: Muro di Pietra (moduli istanziati con merli irregolari), Balestra Fissa (meccanica legno/ferro leggibile), fosse pece/acqua (superficie materica con riflesso, bordi scavati).
- **Candidati**: Wall Stone CC0 (792, modulare), Mediterranean Stone Wall CC0 (29.917, decimare), Medieval Watchtower House CC-BY (10.544), Watchtower CC-BY (2.106, leggerissima), Wood Walls CC-BY (1.536).

### Età Feudale — «pietra da castello, rosso stendardo»
- **Rifare**: Castello Minore (torrione con stendardo rosso, pietra chiara) — è il premio visivo dell'ultima era.
- **Migliorare**: Torre con Balestrieri (merli + tetto a punta), Torre del Mago (runa ambra, cristallo — coerente col percorso mago del Campione), Trabucchino (legno/ferro, contrappeso leggibile).
- **Candidati**: Medieval House CC-BY (27.778, decimare), Palisade Wall CC-BY (396, moduli), torce CC-BY (1.746). Riferimenti statici CC0 (cottage irlandese, booley huts): solo riferimento visivo, scansioni non game-ready.

### Natura e contorno (stesso giro, budget separato piccolo)
Pine Forest CC-BY (45.304, da istanziare decimata), Oak Trees CC-BY (14.475), Rocks CC-BY (40.041, decimare forte), Stylized Bush CC-BY (988). Alberi e rocce pittorici chiudono lo scarto col terreno dipinto (v0.11.6); attenzione: istanze numerose = rischio FPS numero uno, budget triangoli per istanza scritto prima.

## Palette e materiali condivisi (una sola lingua visiva)

| Era | Materiali | Palette | Accento |
|---|---|---|---|
| Pietra | pelle cucita, osso, legno grezzo, pietra a secco | ocra, osso, verde scuro | ambra del falò |
| Bronzo | argilla, bronzo patinato, legno stagionato | bronzo, argilla, teal | brace della forgia |
| Ferro | pietra grigia squadrata, ferro battuto, legno scuro | grigio, blu freddo | scintilla acciaio |
| Feudale | pietra da castello, tegole, ferro, tessuto | pietra chiara, rosso stendardo | oro/ambra |

- **Un atlas texture per era** (≤512² WebP) condiviso da tutti gli edifici dell'era: legno, pietra, pelle/argilla/tegole, metallo. Stesse texture dipinte in stile carte (painterly materico, non fotorealistico, non cartoon) — idealmente derivate dalle texture terreno/legno/pietra già in gioco (dedupe prevista dall'audit peso).
- **Transizione d'era**: gli edifici esistenti cambiano materiale/dettagli al cambio era (come il Campione cambia outfit), senza cambiare impronta: il villaggio «cresce» sotto gli occhi del giocatore. Da verificare che il cambio non rompa costruzioni in corso e stati danneggiati.
- **Danno visibile**: crepe/scorciatura via texture o decal leggeri, fumo quando l'edificio è sotto attacco, crollo in macerie coerenti col materiale dell'era.

## Ordine a piccoli passi (ogni passo: prove → ok Nicholas → integrazione Claude)

1. **Pilota Pietra (3 edifici)**: capanna, Torre di Guardia, Magazzino/Mercato. Prove in scena giorno/notte/ondata. Se lo stile regge, è la lingua per tutto il resto.
2. **Falò + contorno**: falò animato rimaterializzato, casse/barili/torce, alberi/rocce istanziati con budget FPS misurato.
3. **Bronzo**: Fucina + Forgia da Campo, cancello, stalla; capanne con base argilla.
4. **Ferro**: Torre di Pietra, Campanile, muro modulare, balestra, fosse.
5. **Feudale**: Castello Minore, torri, trabucchino.
6. **Passata coerenza**: transizioni d'era, danno/crollo, notte Ciclo, clip TikTok di confronto prima/dopo.

Sequenza consigliata rispetto al resto: **dopo «Payload snello» v0.17.0** (libera 5,80 MiB) e in parallelo al Campione v0.18.0 solo se le aree non si toccano (Campione = personaggio, edifici = scena; integrazione in `src/index.html` sempre di Claude, un fronte alla volta).

## Budget peso stimato

- 8 edifici nuovi/rifatti a ≤250 KB = **≤2,0 MiB**; gli altri 12 migliorati con materiali/atlas condivisi ≈ **0,3–0,5 MiB**; natura istanziata ≤0,4 MiB. Totale piano ≈ **2,3–2,9 MiB**.
- Con Payload snello (target ≤18 MiB) il totale resta ≈20–21 MiB, sotto il tetto duro 26 MiB con margine per Campione (≤0,90 MiB).
- Senza Payload snello (23,19 MiB oggi) il piano intero **non entra**: in quel caso solo pilota Pietra (≤0,75 MiB) e stop.

## Rischi

- **FPS a ondata piena** (800–1.500 nemici + edifici dettagliati + notte): mitigato da istanziamento, atlas unico, budget triangoli per edificio/istanza, LOD; misura prima/dopo obbligatoria.
- **Stile incoerente** tra autori diversi (lowpoly Avramania vs realistico CC-BY): mitigato da rimaterializzazione con atlas d'era e prove-prima; la geometria è solo base, la pelle è nostra.
- **Licenze/AI**: CC-BY senza attribuzione = violazione; serie AI da verificare; tutto in ASSETS.md + crediti, coerente con disclosure Steam.
- **Leggibilità gameplay**: edifici belli ma confondibili (torre vs campanile, muro vs cancello) o che coprono nemici/numeri di danno: prove a dimensione reale e ondata piena, non render da catalogo.
- **Collisioni/stati**: impronte e `foot` invariati; cambio materiale d'era e crollo non devono rompere assedi, riparazioni, costruzione in fasi degli abitanti.

## Criteri di verifica

1. Prove visive pilota approvate da Nicholas a dimensione reale (1920×1080 e 1366×768, giorno + notte Ciclo).
2. Peso misurato nel file per ogni edificio (≤250 KB) e totale payload ≤26 MiB, registrato in ASSETS.md.
3. FPS prima/dopo a ondata piena e di notte sul PC di Nicholas (MANUAL TEST REQUIRED) + robot run classica/Ciclo 12/12 senza errori.
4. Licenze verificate pagina per pagina, attribuzioni CC-BY in crediti.
5. Confronto prima/dopo in clip: il villaggio deve reggere accanto a carte Reliquia e key art senza stonare.

**Decisione richiesta a Nicholas:** approvare direzione e ordine (pilota Pietra prima) oppure correggere priorità/edifici. Nessun download e nessuna integrazione prima del suo ok.
