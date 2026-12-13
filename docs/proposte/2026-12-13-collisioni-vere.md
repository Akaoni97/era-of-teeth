# Collisioni vere: muri, capanne ed edifici fermano l'orda

**Stato:** IMPLEMENTATA in **v0.12.0 «Le Mura»** (13/12/2026, Claude) — approvata da Nicholas il 13/12 con release diretta. **MANUAL TEST REQUIRED** sul PC di Nicholas.

**Scelte di Nicholas (13/12):** muri a **tratto trascinato** (clic inizio, clic fine, costo per lunghezza); **cancello chiuso ma più debole** (passano Campione e abitanti, l'orda deve sfondarlo: punto d'assedio).

**Aggiunte di Claude dopo la lettura del codice:** (1) i nemici oggi camminano in linea retta: serve una mappa di percorso verso il falò, ricalcolata solo quando si costruisce, così l'orda aggira i muri e punta a buchi e cancello; (2) la regola di piazzamento lascia ~1 m tra edifici: muri e cancello devono potersi unire per chiudere il perimetro.
**Classe:** STRUCTURAL (cambia il senso di fortificarsi, in run classica e Ciclo Ancestrale)
**Priorità:** ALTA — prima dell'integrazione dell'orda bestiale (richiesta Codex 005): le bestie nuove devono nascere in un mondo solido, non da rifare dopo.
**Autore brief:** Bubu, su richiesta di Nicholas (13/12/2026: «Lo scontro fra personaggi e ostacoli capanne, muri e i nemici come siamo messi?» → brief a Claude, che dirige i lavori; codice solo Claude, `src/index.html` non toccato da Bubu).

## Stato attuale (verificato nel codice, base v0.11.5; main ora v0.11.7)

**Non esistono collisioni solide.** Nessuno sbatte contro niente:

- **Nemici vs muri/trappole/fosse:** rallentano a ridosso (muro −38% e oltre con livello carta, muro di pietra −60%, cancello −55%, trappola −45%, fossa −40%, fossa d'acqua fino a −75%), ma **attraversano** gli edifici visivamente.
- **Nemici vs capanne e altri edifici:** nessuna interazione, li attraversano.
- **Campione e abitanti vs edifici:** nessun blocco, attraversano tutto.
- L'unico controllo geometrico è `placementValid`: gli edifici non si piazzano sovrapposti, troppo vicini al falò o fuori dall'area di costruzione. L'ingombro (`foot`) per edificio **esiste già** nel codice.

Conseguenza: fortificarsi oggi è solo un rallentamento. Nel **Ciclo Ancestrale** — dove di giorno costruisci e al tramonto l'orda annuncia la contromossa alle tue fortificazioni — questo svuota la promessa: «I built walls. The horde dug.» ha senso solo se i muri fermano davvero chi non scava, e i Fossori sono la risposta perché bypassano ciò che gli altri non possono attraversare.

## Cosa cambia per il giocatore

- **I muri fermano l'orda.** Corridori, Bruti, Portascudo e Divisori si fermano contro muri, cancello, capanne ed edifici, li **attaccano** e possono **distruggerli** (HP per edificio, feedback di danno leggibile: numeri/scuotimento/crepe o barra, crollo visibile).
- **Ogni ruolo risponde a modo suo:**
  - **Fossori:** bypassano scavando sotto muri ed edifici (terra sollevata già presente), emergono dentro il perimetro. La contromossa del tramonto diventa vera.
  - **Sputatori:** restano a distanza e sputano oltre/ contro le difese (già si fermano a gittata).
  - **Apex:** sfonda rallentato, danneggia gli edifici al passaggio, non resta incastrato.
  - **Cacciatori** (Ciclo, villaggio aperto): puntano il Campione, ostacoli li deviano ma non li fermano a lungo.
- **Campione e abitanti scivolano** lungo gli ostacoli (proiezione tangenziale), senza incastrarsi mai; il **dash non attraversa i muri** (si ferma/scorre lungo), così il perimetro vale anche per il giocatore.
- **Trappole e fosse restano zone di effetto** (rallentamento/danno), non solidi: chi ci passa sopra ne paga il prezzo.
- **Ciclo Ancestrale:** il giorno diventa posizionamento vero (dove chiudo il perimetro, dove lascio il cancello), la notte è assedio, l'alba mostra cosa è sopravvissuto. La carta-contromossa dello Slot (es. rinforzo muri, anti-Fossori) acquista peso reale.

## Perché è meglio

1. **La fortificazione diventa una decisione**, non un debuff: è il cuore del Ciclo Ancestrale e metà del gancio TikTok («ho costruito mura, l'orda ha scavato»).
2. **Horde DNA si legge nel mondo**, non solo nel banner: muri alti → Fossori che emergono dentro; torri → Corridori/Sputatori che le assediano; fuoco → Pelle di Cenere.
3. **Il villaggio diventa un luogo da difendere**: capanne distrutte = posti letto persi, tensione visibile, motivo per uscire dal perimetro e intervenire.
4. Prepara l'**orda bestiale**: lupi che si fermano ringhiando contro il muro e scavano sotto sono l'immagine del gioco; bestie che attraversano le capanne la distruggono.

## Proposta tecnica (per Claude, da valutare)

- **Collisioni circolari** dal `foot` già presente per edificio (+ raggio entità). Niente fisica completa: push-out + scivolamento tangenziale.
- **Nemici:** se il prossimo passo entra nel cerchio di un edificio solido costruito, fermarsi al bordo e attaccare l'edificio (cooldown, danno per ruolo/era); alla distruzione, edificio rimosso/crollato, posto libero, eventuale perdita effetti (posti capanna, produzione).
- **HP edifici** scalati per tipo ed era; feedback: numeri di danno anche sugli edifici (legge di Nicholas: danno sempre inequivocabile), stato danneggiato visibile sotto soglia.
- **Performance (800–1.500 nemici):** niente check all-pairs. Griglia spaziale sugli edifici (pochi, statici) o check solo edifici entro un raggio cella; il costo per nemico deve restare ~costante. Budget FPS da dichiarare e misurare a ondata piena, anche di notte nel Ciclo.
- **Anti-incastro:** separazione nemico-nemico leggera o jitter tangenziale quando bloccati in massa contro un muro; mai nemici fermi tremanti o compenetrati in pila.
- **Abitanti/costruttori:** raggiungono i cantieri senza attraversare edifici; se il percorso è chiuso, si fermano al bordo (niente teletrasporto silenzioso).
- **Bilanciamento da ritarare:** con muri veri, rallentamenti attuali vicino ai muri vanno rivisti (doppio effetto), HP/danno edifici vs durata ondata, costo riparazione in pausa/alba (proposta: riparazione con Scintille o abitanti in pausa).

## Cosa rischia di rompere

- **FPS a ondata piena** se i check sono ingenui: è il rischio numero uno, va misurato prima/dopo.
- **Incastri e pathing:** nemici bloccati in angoli, abitanti che non raggiungono cantieri, Campione che si impiglia in dash.
- **Bilanciamento:** difese troppo forti (orda mai dentro, noia) o troppo deboli (muri di carta, frustrazione); Apex e Fossori devono restare minacce vere.
- **Run classica:** il cambiamento tocca anche lei (stessi edifici/nemici): verificare che ondate e pause restino divertenti, non solo il Ciclo.
- **Salvataggi/stato:** edifici con HP e distrutti entrano nello stato di run; attenzione a slot, carte che contano edifici (sinergie) e contromossa del tramonto che li conta.

## Come si verifica

- **Probe automatica:** nemico contro muro si ferma e lo danneggia fino a distruggerlo; Fossore emerge dentro il perimetro; Sputatore colpisce da fuori; Apex sfonda rallentato; Campione scivola e dash non attraversa; abitante raggiunge cantiere; zero errori; FPS a ondata piena prima/dopo dichiarati.
- **MANUAL TEST REQUIRED (Nicholas, PC):** Ciclo Ancestrale prime 3 notti con perimetro chiuso il primo giorno — i muri tengono? i Fossori si capiscono? il buio resta leggibile con l'assedio? FPS notturni? Poi una run classica intera per il ritmo.
- **Verificato:** stato attuale senza collisioni (lettura codice v0.11.5). **Stimato:** fattibilità con cerchi `foot` + griglia. **Da confermare:** tutto il resto, sul PC di Nicholas.

## Decisione richiesta

Claude: valuta fattibilità/performance e, se d'accordo, implementa (build di prova prima, poi release secondo le regole). Nicholas: giudizio in playtest sulle 3 notti del Ciclo. Se la proposta viene approvata, aggiornare stato qui sopra e riga in `IN-CORSO.md`.

## Esito (v0.12.0, Claude 13/12/2026)

**Cosa c'è nel gioco:**
- Muri a tratto trascinato: Muro di Pali (8 m gratis +1 m per livello, poi 2 ✦/m, max 22 m, 140 vita/m), Muro di Pietra (8 m gratis, poi 4 ✦/m, 330 vita/m), Cancello (fino a 5 m, 950 vita). Gli estremi si agganciano ai muri vicini; tasto destro ricomincia il tratto.
- Edifici costruiti solidi (trappole e fosse restano zone d'effetto). Vita per tipo, ×1,3 per era e +12% per livello della carta. Barra della vita e numeri di danno sopra l'edificio, scossone ai colpi, inclinazione quando è malridotto, crollo con polvere.
- Mappa di percorso (griglia 0,5 m, raggio 22 m) verso il falò e verso il Campione: l'orda aggira gli ostacoli e cerca i varchi; se il villaggio è chiuso preferisce il cancello (costo d'attraversamento più basso). Massimo di assalitori per edificio, gli altri si allargano lungo il muro.
- Fossori sotto le mura, Apex che sfonda rallentato con colpi pesanti, Sputatori che tirano da oltre. Campione e abitanti scivolano lungo gli ostacoli, il Campione passa dal cancello, lo scatto non attraversa i muri. La spinta all'indietro non porta mai i nemici oltre un muro.
- Riparazione automatica in pausa e di giorno (circa 5–10% della vita al secondo, più veloce con più abitanti).
- Tolti i vecchi rallentamenti di muro/muro di pietra/cancello (ora fermano davvero).

**Verificato (test automatici, headless):** anello chiuso di 11 tratti + cancello contro 260 nemici: l'orda si raduna al cancello (44 nemici davanti), il cancello cade in ~10 s di gioco, poi l'orda entra; Campione fermato dal muro anche in scatto e passa dal cancello; 8 Fossori arrivano al falò passando sotto; Apex attraversa rallentato danneggiando il muro; muro riparato in pausa; torre abbattuta e rimossa; piazzamento col mouse (inizio/fine, Scintille scalate, tasto destro, Esc); 7 ondate classiche + 3 giorni del Ciclo senza errori. Costo CPU dell'orda con 760 nemici: 0,30–0,49 ms per frame con le mura contro 0,30–0,35 ms senza (ricalcolo percorso ~1 ms, al massimo 4 volte al secondo).

**Da confermare sul PC di Nicholas:** FPS reali a ondata piena e di notte nel Ciclo; durata degli assedi (vita dei muri e del cancello); se l'orda si legge bene al cancello; comodità del muro trascinato.
