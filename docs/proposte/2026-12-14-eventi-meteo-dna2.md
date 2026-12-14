# Eventi di rischio, meteo vivo e Horde DNA 2.0 — brief design

**Data:** 14/12/2026 · **Autore:** Bubu · **Stato:** proposta per Nicholas/Claude/OpenBot (richiesta Nicholas 14/12)
**Base:** live v0.14.1 «Giocabilità e Camera Solida»; Claude su v0.15.0 in `src/index.html` — questo brief **non tocca codice**, è in coda. Lancio non prima del 2027.
**Vincoli:** leggi CLAUDE.md (Horde DNA leale: mutazioni annunciate, contromossa garantita, niente resistenze doppie impilate; danno subito inequivocabile; pittorico materico, niente cartoon) e tetti di `2026-12-14-budget-peso-payload.md` (tetto duro payload **26 MiB**, obiettivo ≤22; carta ≤40 KB binari; nessun audio incorporato nuovo, solo sostituzioni; asset nuovi solo con pipeline decimazione/atlas ≤512²).

## Perché (impatto sul giocatore)

Oggi la run è leggibile ma lineare: difendi il falò, l'orda muta, scegli la contromossa. Mancano tre tensioni che fanno rigiocare e raccontare la partita («sono uscito a prendere la Reliquia e l'orda mi ha accerchiato sotto la pioggia» — materiale TikTok vero):

1. **Uscire dal villaggio deve valere il rischio** — eventi ai margini che premiano chi si muove e puniscono chi campeggia (coerente col trigger Fossori già esistente).
2. **Il mondo deve reagire** — meteo per era con effetto meccanico dichiarato, non solo scenografia: cambia le scelte di carte e armi.
3. **L'orda deve imparare anche *come ti muovi e cosa impugni*** — due mutazioni nuove che leggono fuga/kite e danno fisico a bersaglio singolo, oggi non coperte (le tre attuali leggono fuoco, area, campeggio).

Regola d'oro per tutto il brief: **ogni rischio è annunciato, ogni premio è visibile, niente morte a sorpresa.** Se il giocatore perde, deve poter dire «lo sapevo e ho rischiato».

---

## 1. Eventi ai margini della mappa

**Cadenza:** un evento ogni **2–3 ondate**, mai durante ondata Apex né nella pausa Slot; annunciato 5 s prima con corno + freccia/bussola HUD (riuso Bussola Reliquia v0.14.0) + colonna di luce/fumo visibile da lontano. Posizione: margini mappa, **lontano dal falò** (distanza tale da lasciare il villaggio scoperto ~20–40 s: è quello il prezzo). Massimo un evento attivo; se ignorato, scade senza penalità diretta (ma il premio si perde). In Ciclo Ancestrale: solo di giorno (la notte è già l'evento), premio in Scintille maggiorato perché il giorno è tempo di costruzione.

### 1a. Reliquia caduta (a tempo)

- Una reliquia dell'era corrente (osso/bronzo/ferro/sigillo) cade ai margini con **timer 45 s** visibile su HUD e sopra l'oggetto; bestie «guardiane» (3–6, ruolo dell'era) la presidiano.
- **Raccolta:** canale 3 s fermo sul posto (interrotto dai colpi, danno sempre leggibile) — il momento di massima vulnerabilità è il cuore dell'evento.
- **Premio a scelta istantanea** (niente menu che ferma il gioco): +Scintille pari a ~1 carta media, **oppure** reroll gratuito alla prossima Slot, **oppure** riparazione edifici +25%. Default automatico Scintille se non si sceglie entro 5 s (tasti 1/2/3 o click sulle icone HUD).
- Scadenza: la reliquia si spegne, le guardiane rientrano nell'orda. Nessuna penalità: il rischio era il viaggio.

### 1b. Altare del Patto (rischio/ricompensa)

- Altare di pietra ai margini, attivo finché non usato (una volta per era). Avvicinandosi, il patto è **scritto in chiaro prima di accettare** (icona + una riga): es. «+30% Scintille fino a fine era · l'orda +15% velocità», «Carta rara garantita alla prossima Slot · cuore del villaggio −20% vita fino a fine era», «Danno +20% · niente cura alla Slot».
- **Accettazione volontaria** (tieni premuto 2 s): mai automatica, mai ambigua. Il malus è **temporaneo e dichiarato** (fine era o fine run, scritto nel patto), il bonus è immediato.
- Il patto attivo resta visibile in HUD (sigillo piccolo accanto alla Bussola): il giocatore non deve ricordarselo a memoria.

### Bilanciamento eventi

- Premio Reliquia ≈ valore di mezza–una carta: abbastanza da uscire, non abbastanza da diventare obbligatorio. Se i playtest mostrano che «si esce sempre», si alza il presidio, non si abbassa il premio (la fantasia è il rischio).
- Patti: bonus/malus simmetrici in valore percepito; mai malus che tocca leggibilità del danno o controlli (camera/input intoccabili, lezione v0.14.1).
- Eventi **non** impilati con mutazione appena annunciata: prima si capisce la mutazione, poi si rischia (minimo un'ondata di respiro).

---

## 2. Meteo vivo per era (effetto reale, dichiarato)

Un meteo per era, annunciato a inizio era/ondata con banner breve e icona HUD permanente finché dura; effetto **meccanico vero ma leale** (simmetrico o a favore di chi lo legge), intensità crescente verso l'Apex. Solo shader/particelle/grading esistenti: **zero asset nuovi** (vedi budget).

| Era | Meteo | Effetto reale | Lettura per il giocatore |
|---|---|---|---|
| Pietra | **Vento di cenere** (raffiche) | Proiettili e sputi deviati lateralmente in raffica (annunciata da foglie/polvere + suono); fuoco del falò/torri si allunga sottovento (+raggio luce) | Mira controvento o avvicinati; il fuoco copre un lato |
| Bronzo | **Calura e polvere** | Bestie leggermente più lente a mezzogiorno dell'ondata, ma Divisori si dividono prima; acqua/pozzo cura di più | Finestra per costruire/riparare; occhio ai Divisori |
| Ferro | **Pioggia battente** | **Fulmini potenziati** (catena +1 bersaglio, danno elettrico +25%); fuoco −20%; terreno fangoso: tutti −10% velocità fuori dai sentieri/edifici | La pioggia chiama il mago dei fulmini; il fuoco perde |
| Feudale | **Cenere ardente** (pre-Apex) | Pioggia di cenere e braci: zone a terra telegrafate che bruciano chi ci sta sopra (Campione e bestie); visibilità ridotta ai margini, falò più luminoso | Il mondo annuncia il Cavaliere Nero; posizionamento conta |

- **Cenere ardente** parte dall'ondata prima dell'Apex di ogni era in forma leggera e culmina in Feudale: è il segnale «sta arrivando» che si somma all'avviso predatorio v0.14.0, non lo sostituisce.
- Interazioni dichiarate con le mutazioni: pioggia + Pelle di Cenere = l'orda resiste al fuoco ma è bagnata (fulmini restano la contromossa, coerente coi counters esistenti `catenaFulmini`); vento + Formazione Larga = proiettili deviati premiano area e mischia (counters esistenti).
- Accessibilità: opzione «Meteo ridotto» (solo visivo, effetti dimezzati) nelle Opzioni; mai meteo che oscura numeri di danno o HUD.

---

## 3. Horde DNA 2.0 — due mutazioni nuove

Si aggiungono alle tre esistenti (`ash` Pelle di Cenere, `wide` Formazione Larga, `dig` Fossori in `content/horde-dna.json`), stesse regole: **annunciata con banner, contromossa garantita alla Slot successiva, massimo una volta per run, niente doppia resistenza impilata**. Trigger nuovi basati su comportamento, in coda all'ordine esistente senza romperlo.

### 3a. Branco Accerchiante (`surround`)

- **Cosa impara:** il Campione kite-a / fugge in cerchio / sta lontano dal falò senza combattere in mischia.
- **Trigger proposto:** >50% del tempo d'ondata in movimento lontano dal villaggio **e** danno prevalente a distanza, per 2 ondate (soglie da tarare col robot).
- **Effetto:** i Corridori non inseguono più in fila: si dividono in **due archi che chiudono a tenaglia** e tagliano la via di fuga; un «capobranco» per arco (più grosso, occhi rossi marcati) dà il segnale. Velocità invariata: cambia la **geometria**, non i numeri — si legge a colpo d'occhio e si racconta in clip.
- **Contromosse garantite (pool da confermare sugli id reali):** area intorno al Campione e controllo spazio — es. `clavaFuoco`, `pallaFuoco`, `novaGelo`, `radici`, `trappola`, `fossa`, torri (`torre`, `torrePietra`) che coprono il rientro. La contromossa «giusta» è smettere di correre in cerchio e tenere una posizione.
- **Illustrazione Codex:** lupi in arco intorno a una sagoma con falò lontano; palette era corrente, soggetto centrale, niente testo, 400×300 ≤40 KB come le carte.

### 3b. Corazza di Ferro (`ironhide`) — nome da confermare (in Pietra/Bronzo: «Pelle di Pietra/Bronzo» per era)

- **Cosa impara:** danno fisico a bersaglio singolo dominante (spada/lancia/balestra/archibugio in focus su Bruti/Portascudo).
- **Trigger proposto:** >60% del danno d'ondata da armi fisiche a bersaglio singolo per 2 ondate, senza magie d'area rilevanti.
- **Effetto:** Bruti e Portascudo guadagnano **placche visibili dell'era** (osso→bronzo→ferro→acciaio feudale): −50% danno fisico frontale, **fianco e retro pieni**; le placche si **crepano visivamente** coi colpi (feedback inequivocabile) e cadono a soglia vita, tornando vulnerabili. Fuoco/magia/area invariati: è una resistenza **direzionale**, non immunità.
- **Contromosse garantite:** area e magia (`pallaFuoco`, `meteoriti`, `catenaFulmini`, `novaGelo`, `olioBollente`), trappole/fosse (`trappola`, `fossa`, `fossaAcqua`), alleati che attaccano da più lati (`lanciere`, guardia). E la contromossa gratuita: **girargli intorno** — la mutazione premia il posizionamento, non solo la carta.
- **Illustrazione Codex:** Bruto con placche crepate e luce ambra nelle fessure; stessa specifica carte. In gioco le placche sono **materiale/shader sui modelli esistenti** (tinta + emissive nelle crepe), nessun modello nuovo.

### Coordinamento Codex

- 2 illustrazioni mutazione (come l'immagine mutazione esistente, 0,05 MiB nel payload) + eventuali icone meteo/evento in stile icone menù (silhouette spesse, leggibili piccole): **prove-prima** (1 mutazione + 1 icona evento) e ok Nicholas prima della serie, branch `codex/...` + PR, registro `assets/ASSETS.md`. Codex non tocca codice; Claude integra dopo ok.

---

## Budget peso (tetti rispettati)

| Voce | Costo payload stimato | Tetto |
|---|---:|---|
| Eventi (logica + riuso props/icone HUD) | ~0 (codice) | codice 0,83 MiB attuale, crescita KB |
| Meteo (shader/particelle/grading) | ~0 asset | nessun asset nuovo |
| 2 illustrazioni mutazione 400×300 | ≤0,11 MiB nel file | carta ≤40 KB binari l'una |
| Icone evento/meteo (≤6, piccole) | ≤0,05 MiB | come icone menù (0,06 MiB totali) |
| Placche Corazza (shader/materiale) | ~0 | nessun modello nuovo |
| Audio eventi/meteo | 0 | solo sostituzioni WebAudio/SFX esistenti |
| **Totale brief** | **≤0,2 MiB** | tetto duro 26 MiB, obiettivo ≤22: entra senza sforare |

Nessuna carta nuova nel mazzo 100 (le contromosse riusano id esistenti): `content/*.json` si rigenera dal gioco, non si edita a mano.

## Rischi

- **Sovraccarico cognitivo:** eventi + meteo + mutazione insieme = illeggibile. Mitigazione: mai due novità nella stessa ondata; banner uno alla volta; prima ondata di ogni sistema «gentile» (presidio leggero, meteo leggero).
- **Kite punito troppo:** Branco Accerchiante non deve rendere impossibile fuggire, solo costoso correre in cerchio all'infinito. Tenaglia con varco sempre presente (il capobranco è il varco: uccidilo e l'arco si apre).
- **Corazza frustrante:** se il giocatore ha solo fisico e la Slot non offre contromossa vera, è un muro. Contromossa garantita obbligatoria + fianco/retro pieni + placche che cadono: tre vie d'uscita.
- **Meteo che sembra bug:** deviazione proiettili e fango devono essere **annunciati e visibili** (raffica si vede/sente prima), altrimenti sembrano controlli rotti — v0.14.1 ha appena sistemato la fiducia nei controlli, non spenderla.
- **FPS:** particelle meteo a ondata piena (800–1.500 nemici) con budget qualità esistente (ridotte/spente a qualità Bassa), come le braci del menù.
- **Ciclo Ancestrale:** eventi di giorno non devono rubare il tempo di costruzione senza premio adeguato; meteo notturno leggero per non coprire la luce del falò (leggibilità buio ancora da giudizio Nicholas).

## Criteri di verifica

1. **Robot** (`tools/playtest-bot.mjs`): run classica + Ciclo intere con eventi/meteo/mutazioni forzati via seed/debug: 0 errori, 0 blocchi, eventi che scadono/completano, patti che applicano e rimuovono i malus a fine era.
2. **Trigger onesti:** simulazione/slot (`tools/simulate-slot.mjs`): contromossa garantita presente per `surround` e `ironhide` in ogni era; nessuna doppia resistenza impilata con `ash`/`wide`.
3. **Leggibilità (prove visive prima dell'integrazione):** screenshot a dimensione reale 1920×1080 e 1366×768 — banner mutazione, tenaglia dall'alto, placche crepate, timer Reliquia, patto scritto, pioggia Ferro — ok Nicholas prima di chiudere.
4. **FPS:** ondata piena con meteo attivo vs senza, qualità Alta/Ultra; calo accettabile dichiarato prima, misurato dopo.
5. **MANUAL TEST REQUIRED (PC Nicholas):** uscire per la Reliquia vale il rischio? Il patto si capisce in 3 secondi? La tenaglia si legge e si rompe? Pioggia+fulmini si sente? Cenere pre-Apex mette tensione senza coprire il danno?
6. **Peso:** delta payload misurato alla release, dentro i ≤0,2 MiB stimati; sopra, si taglia prima di pubblicare (regola budget).

## Ordine consigliato (dopo v0.15.0, una cosa alla volta)

1. **Reliquia caduta** (riuso massimo, impatto clip immediato) → playtest.
2. **Branco Accerchiante** (solo AI/geometria + 1 illustrazione Codex) → playtest.
3. **Meteo Ferro pioggia/fulmini + cenere pre-Apex** (shader) → playtest.
4. **Altare del Patto + Corazza di Ferro + meteo restanti** → playtest.

Ogni passo: build di prova, ok Nicholas, poi release. Niente pacchetto unico «DNA 2.0» tutto insieme: se qualcosa non morde, deve potersi togliere da solo.
