# Meta-progressione «Il Totem della Tribù» — Zanne Trofeo, Origini e Patti di Sfida

**Data:** 14/12/2026 · **Autore:** Bubu · **Stato:** proposta per Nicholas/Claude/OpenBot, nessuna implementazione
**Base:** main v0.14.1 «Giocabilità e Camera Solida» live; Claude su v0.15.0 in `src/index.html` (non toccato da questa proposta).
**Vincoli rispettati:** tetto payload 26 MiB e budget per asset del report `docs/proposte/2026-12-14-budget-peso-payload.md`; lancio non prima del 2027; firma iconica del Campione invariata; stile pittorico materico, niente cartoon.

## Perché: cosa cambia per il giocatore

Oggi ogni partita ricomincia da zero: chi perde alla notte 9 ha in mano solo il ricordo. La meta-progressione dà tre cose che ERA OF TEETH ancora non ha:

1. **Un motivo per rigiocare subito** — ogni Apex ucciso e ogni era superata lascia una **Zanna Trofeo** permanente: anche una run persa «paga».
2. **Identità di build tra le run** — le **3 Origini del Campione** cambiano il modo di giocare fin dal primo minuto, non solo i numeri.
3. **La tribù che cresce visivamente** — i Trofei si piantano attorno al Falò: il villaggio racconta la storia del giocatore senza una parola di testo. È anche materiale TikTok: «il mio falò dopo 20 run».

Regola madre (legge di design di Nicholas): **la fortuna aiuta, non sostituisce il lavoro**. Le Origini si sbloccano giocando e vincendo, mai con la Slot; i bonus permanenti sono piccoli e orizzontali (opzioni nuove), non potenza verticale che rende banali le prime ere.

## 1. Valuta: Zanne Trofeo

Valuta meta unica, permanente, salvata in `localStorage`. Si guadagna solo da traguardi veri, mai farmabile in loop brevi:

| Traguardo | Zanne | Note |
|---|---:|---|
| Apex ucciso (Lupo di Pietra / Toro di Bronzo / Cinghiale di Ferro / Cavaliere Nero) | 1 / 2 / 3 / 5 | una volta per run per Apex; nel Ciclo alle notti 3/6/9/12 |
| Era superata (cambio era raggiunto) | 1 | max 3 per run (Pietra→Bronzo→Ferro→Feudale) |
| Vittoria run classica (12 ondate) | 5 | +1 se senza morire mai |
| Vittoria Ciclo Ancestrale (12 notti) | 8 | +2 se senza morire mai |
| Prima vittoria in assoluto | +5 bonus | una tantum, accelera il primo sblocco |
| Patto di Sfida completato | vedi §4 | moltiplicatore, non fonte base |

**Resa tipica stimata:** run persa a metà (2 ere + 2 Apex) ≈ 5 Zanne; run vinta ≈ 16–18; Ciclo vinto ≈ 21–23. Una sessione serale di 3–4 run ≈ 30–60 Zanne.

**Anti-farm:** niente Zanne da ondate singole, uccisioni comuni o Daily Seed ripetuto lo stesso giorno (il Daily paga solo la prima volta al giorno, come traguardo giornaliero +2). Chi molla volontariamente prima dell'Apex non guadagna nulla: la valuta premia il progresso, non il tempo.

## 2. Le 3 Origini del Campione

Si sceglie **una Origine prima della run** (schermata breve dopo il menù, o voce nel menù GIOCA). L'Origine di base «Figlio del Falò» è gratis e neutra: le altre si sbloccano con le Zanne e restano per sempre. Ogni Origine = **1 vantaggio attivo + 1 tratto passivo piccolo + 1 prezzo** (niente scelte ovvie, ogni Origine è un modo di giocare):

### Cacciatore — sblocco 20 Zanne (≈ 2 run buone)
- *Vantaggio:* inizia con **Arco primitivo** già in mano e +15% velocità di movimento fuori dal villaggio (oltre il raggio delle mura/falò).
- *Passivo:* le bestie ferite sotto il 30% di vita sono evidenziate (contorno ambra) e danno +20% Scintille.
- *Prezzo:* edifici di difesa costano +15% Scintille: il Cacciatore vince in campo aperto, non dietro le mura.
- *Fantasia:* run mobile, kiting, eventi ai margini della mappa (sinergia col brief Eventi/Meteo).

### Fabbro del Falò — sblocco 35 Zanne (≈ 4–5 run)
- *Vantaggio:* inizia con **Muro** e **Trappola** già in mano (come il giorno 1 del Ciclo, anche in classica) e costruisce il 25% più in fretta.
- *Passivo:* edifici +20% vita; riparare in pausa costa metà.
- *Prezzo:* −10% velocità di movimento del Campione: il Fabbro è il villaggio, si muove poco e difende tutto.
- *Fantasia:* fortezza, Ciclo Ancestrale, contromossa Fossori letta e punita.

### Sciamano — sblocco 50 Zanne (≈ 7–8 run, traguardo di medio periodo)
- *Vantaggio:* inizia con **Scintilla Arcana** già appresa (percorso mago aperto dal minuto zero, cresta con runa ambra) e barra Mana +25%.
- *Passivo:* la Slot delle Scoperte offre sempre almeno 1 carta Magia tra le 3 (garanzia, non potenza).
- *Prezzo:* −15% vita massima del Campione: fragile, deve restare dietro la linea.
- *Fantasia:* build mago vera dall'inizio, non a metà run se la Slot collabora.

**Bilanciamento orizzontale:** nessun bonus di danno piatto permanente. I vantaggi aprono strategie (arma iniziale, carte in mano, percorso mago), i prezzi chiudono altre strade. Obiettivo misurabile: tasso di vittoria per Origine entro ±5 punti percentuali tra loro a parità di giocatore (robot di collaudo + playtest Nicholas).

**Sblocco totale:** 105 Zanne ≈ 8–12 run, cioè 3–4 serate: abbastanza lungo da essere un traguardo, abbastanza corto da non diventare grind prima del lancio 2027.

## 3. Trofei attorno al Falò

Ogni Apex ucciso per la prima volta pianta un **Trofeo permanente** nel villaggio, visibile in partita e nel menù (il villaggio vivo del menù premium):

- **Zanna del Lupo di Pietra** — zanna gigante conficcata in un ceppo, a nord del Falò.
- **Corna del Toro di Bronzo** — corna montate su palo inciso, a est.
- **Zanna del Cinghiale di Ferro** — zanna con anello di ferro, a sud.
- **Elmo del Cavaliere Nero** — elmo vuoto su lancia spezzata, a ovest.
- **Totem della Tribù** (centro, dietro il Falò): cresce di un anello inciso a ogni vittoria (classica o Ciclo), fino a 12 anelli visibili, poi resta pieno con bagliore ambra. È il «livello account» senza numeri.

**Realizzazione a peso quasi zero:** i Trofei sono composti da geometrie e materiali già nel gioco (osso, legno, bronzo, ferro, texture esistenti): coni/cilindri scolpiti via codice con i materiali d'era, nessuna texture nuova, nessun modello nuovo. Budget: **≤ 15 KB di codice**, 0 KB di asset. Se un domani Codex dipinge i Trofei, valgono i budget del report peso (≤ 250 KB l'uno, prove-prima e ok Nicholas).

I Trofei non hanno collisioni (o footprint minimo fuori dai percorsi degli abitanti): sono memoria, non ostacoli. Di notte la luce del Falò li illumina: leggibili nel Ciclo senza HUD aggiuntivo.

## 4. Patti di Sfida (rigiocabilità)

Prima della run, opzionalmente, si giura **un Patto**: una restrizione volontaria che moltiplica le Zanne Trofeo della run. Sbloccati dopo la prima vittoria (classica o Ciclo):

| Patto | Restrizione | Moltiplicatore Zanne |
|---|---|---:|
| **Patto della Fame** | niente riparazioni in pausa | ×1,5 |
| **Patto del Sangue** | Campione −30% vita massima | ×1,5 |
| **Patto delle Mura Nude** | niente muri né cancello | ×2 |
| **Patto della Luna Rossa** | orda +25% velocità, mutazioni Horde DNA ogni 2 ondate | ×2 |
| **Patto del Silenzio** | niente carte Magia, niente percorso mago | ×1,5 |

- Un solo Patto per run (niente stack che rompono il bilanciamento); il Patto scelto è visibile nell'HUD con un piccolo sigillo e nella schermata di fine run.
- Completare un Patto (vittoria con Patto attivo) segna un **intaglio sul Totem** e sblocca il titolo nel Codex (es. «Giurato della Luna Rossa»): prestigio senza potenza.
- I Patti sono anche contenuto community: Daily Horde + Patto del giorno proposto è un formato TikTok/Discord naturale («oggi Luna Rossa, chi sopravvive?»).

## 5. Salvataggio: localStorage, peso quasi zero

- Una sola chiave, es. `era-of-teeth-meta-v1`, JSON compatto **< 1 KB**: `{ zanne, originiSbloccate[], origineScelta, trofei{apex[]}, vittorie, pattiCompletati[], dailyPagatoIl }`.
- Scrittura solo a fine run / allo sblocco, mai nel loop di gioco: zero costo FPS.
- **Versionato e tollerante:** campi mancanti = valori di base; JSON corrotto = reset morbido con avviso in Crediti/Opzioni («memoria della tribù azzerata») e pulsante «Azzera progressione» nelle Opzioni (con conferma).
- Funziona uguale in app Electron, sito incorporato e browser standalone (stesso file). Limite noto e dichiarato: la progressione è legata al browser/app, non all'account; export/import codice testuale rimandato a dopo il lancio se la community lo chiede.
- **Peso nel payload:** logica + UI Origini/Patti + Trofei procedurali stimati **25–40 KB di codice** totali, 0 asset nuovi: dentro il tetto 26 MiB con margine enorme (il report peso misura il codice intero a 0,83 MiB).

## 6. Impatto atteso e rischi

**Impatto:**
- Ritenzione: ogni run lascia qualcosa di permanente e visibile (Zanne, Trofei, anelli del Totem).
- Varietà: 4 modi di iniziare (base + 3 Origini) × 6 Patti (nessuno + 5) = 24 run «diverse» prima ancora della Slot.
- Identità: il Falò diventa la casa del giocatore; screenshot del villaggio = storia personale, materiale community gratuito.

**Rischi e contromisure:**
- *Grind percepito* → costi sblocco tarati su 2/4–5/7–8 run; prima vittoria con bonus +5; niente valuta da farm ripetitivo.
- *Origine dominante* → prezzi reali su ogni Origine, nessun danno piatto, verifica ±5 punti di vittoria tra Origini; numeri in un unico blocco di costanti tarabile senza toccare la logica.
- *Sciamano troppo forte col percorso mago anticipato* → prezzo in vita e garanzia Slot limitata a 1 carta Magia su 3; da provare col robot in run mago completa.
- *Confusione nuovo giocatore* → Origini e Patti compaiono solo dopo la prima run completata (vinta o persa arrivando almeno al primo Apex); la prima partita resta pulita come oggi.
- *Perdita salvataggio* (pulizia browser) → dichiarato nelle Opzioni; azzeramento solo manuale o JSON corrotto, mai silenzioso a ogni avvio.
- *Peso/FPS* → 0 asset nuovi, scrittura fuori dal loop, Trofei statici istanziati: impatto atteso nullo, da misurare comunque (vedi verifica).

## 7. Criteri di verifica (prima di qualsiasi release)

1. **Robot di collaudo** (`tools/playtest-bot.mjs`): run classica e Ciclo con ciascuna Origine e con 2 Patti (Mura Nude, Luna Rossa): 0 errori, Zanne accreditate corrette a fine run, sblocchi persistenti tra due avvii.
2. **Persistenza:** chiudere e riaprire app/sito → Zanne, Origini, Trofei e anelli Totem identici; JSON corrotto simulato → reset morbido senza blocco.
3. **Peso:** delta payload misurato con l'audit del report peso: atteso ≤ 40 KB, tetto 26 MiB rispettato.
4. **Bilanciamento:** vittorie robot per Origine entro ±5 punti; resa Zanne per run dentro le stime §1 (±20%).
5. **MANUAL TEST REQUIRED (Nicholas, PC):** prima impressione schermata Origini, leggibilità Trofei di notte nel Ciclo, sensazione prezzi/vantaggi (Cacciatore veloce ma mura care; Sciamano fragile), voglia di «ancora una run» dopo una sconfitta con Zanne guadagnate.
6. **Prove visive prima dell'integrazione** se si aggiungono asset dipinti (icone Origini/Patti): 3 prove a dimensione reale, ok Nicholas, budget ≤ 40 KB l'una come le carte.

## Sequenza consigliata

1. Nicholas approva/corregge numeri e fantasie delle Origini (questa proposta).
2. Claude implementa in coda a v0.15.0 (Apex/Forgiature) o come v0.16.0 «Il Totem della Tribù»: prima Zanne+salvataggio+Trofei (valore immediato), poi Origini, poi Patti — tre passi verificabili separatamente, build di prova prima di ogni «pubblica».
3. Codex, solo se Nicholas vuole: icone dipinte Origini/Patti e Trofei, prove-prima.
