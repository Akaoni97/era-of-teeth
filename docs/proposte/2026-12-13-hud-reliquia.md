# HUD Reliquia — interfaccia materica per era e arrivo Apex

**Stato: APPROVATA da Nicholas il 13/12/2026 · IMPLEMENTATA da Claude in v0.14.0 «L'HUD Reliquia» (13/12/2026, pubblicata e verificata live)** (stile materico con veri materiali dipinti delle 4 ere e sequenza predatoria Apex verificati su anteprima interattiva).
**Giudizio di Nicholas:** l'HUD attuale (5 scatole semitrasparenti da prototipo + barra Apex magenta) stona con il livello raggiunto da carte Reliquia, stemma, menù premium e Orda Bestiale 3D. Ha approvato l'HUD costruito con materiali reali per era (pelle e ossa, bronzo martellato con patina, ferro battuto con rivetti, pietra da castello con stoffa cremisi e ceralacca) e l'arrivo Apex cupo/predatorio (senza viola/rosa).
**Ruoli:** texture interne e anteprime su branch `codex/hud-reliquia` (`assets/hud/`); integrazione HTML/CSS/JS in `src/index.html` a cura di **Claude** (dopo v0.13.1).

Anteprime visive approvate in repo:
- `assets/hud/anteprima-pietra.webp`
- `assets/hud/anteprima-bronzo.webp`
- `assets/hud/anteprima-ferro.webp`
- `assets/hud/anteprima-feudale.webp`
- `assets/hud/anteprima-apex-arrivo.webp`

## Cosa cambia per il giocatore

L'HUD smette di essere una sovrapposizione da prototipo e diventa **un manufatto forgiato negli stessi materiali delle Carte Reliquia**, che cambia fisicamente pelle a ogni passaggio d'Era lasciando libero circa il **90% del campo 3D**.

1. **Quattro ere, quattro materiali dipinti reali (non semplici cambi colore)**
   - **Età della Pietra (`era-0`):** interno in pelle animale conciata su legno scuro (`hud-pietra@game.webp`), bordi con pelliccia, lacci di cuoio intrecciati, punte di selce e ossa legate ricavati da `reliquia-pietra.webp`.
   - **Età del Bronzo (`era-1`):** interno in lamina di bronzo martellato (`hud-bronzo@game.webp`), bordi in bronzo battuto con fregio triangolare inciso e patina verde acqua da `reliquia-bronzo.webp`.
   - **Età del Ferro (`era-2`):** interno in piastre di ferro forgiato con fuliggine (`hud-ferro@game.webp`), bordi in ferro battuto scuro, rivetti martellati e tagli di lama da `reliquia-ferro.webp`.
   - **Età Feudale (`era-3`):** interno in pietra da castello scalpellata (`hud-feudale@game.webp`), bordi in conci di pietra, fasce di stoffa cremisi e vero sigillo di ceralacca rossa da `reliquia-feudale.webp`.

2. **Medaglione del Campione (in alto a sinistra)**
   - Ritratto quadrato in cornice materica d'era (riusa il ritratto del Campione dall'intro `07-campione` già incorporato nel gioco).
   - Quando il giocatore sblocca il percorso Mago (`Scintilla Arcana`), sulla cresta del ritratto si accende la **runa ambra del Mago** e compare la barra **Mana**; negli altri casi restano solo Vita (con scia del danno `#hpGhost` e tacche) e Scatto compatto.
   - Alla ricezione di un colpo, il medaglione trema brevemente e lampeggia rosso.

3. **Bussola centrale unificata (in alto al centro)**
   - Placca unica compatta con **Ondata (`1 / 12`)**, **Orologio** ed **Era** + barra di progresso dell'era integrata alla base.
   - Nel **Ciclo Ancestrale**, l'indicatore giorno/notte diventa un **arco inciso Sole → Luna** senza emoji di sistema.
   - Il sigillo **Horde DNA** (`#dnaChip`) abbandona il viola/rosa e diventa una targhetta compatta in ossidiana, osso e rosso sangue ossidato con la miniatura della mutazione attiva (es. `horde-dna-ash@game.webp`).

4. **Altare del Falò al centro in basso + castoni abilità + binario XP sul bordo**
   - Il **Cuore del villaggio** si sposta dall'angolo basso sinistro al **centro in basso**: braciere materico (riusa `falo@game.webp`) + barra scolpita del Falò. Quando il falò o le mura subiscono danni, il braciere pulsa rosso con etichetta `SOTTO ASSEDIO`.
   - A sinistra dell'altare, **due castoni quadrati materici** per `[LMB]` attacco/arma attiva e `[RMB]` scatto oppure `[RMB / R]` incantesimo attivo con overlay di ricarica radiale (integrando `#spellHud` nello stesso linguaggio visivo).
   - Le **Scintille di Conoscenza** diventano un **binario sottile a tutta larghezza** ancorato al bordo inferiore con la barra materica dell'era, liberando l'angolo in basso a destra.
   - In pausa costruzione, `#pauseBar` si appoggia in modo ordinato appena sopra l'Altare del Falò.

5. **Angolo in alto a destra pulito**
   - Il contatore `FPS` esce dall'HUD di default (spostabile come opzione nelle Opzioni, default spento).
   - Restano solo **Nemici vivi**, **Uccisioni** e i **3 pulsanti compatti** (`Audio`, `Schermo intero`, `Pausa`) incorniciati nello stile materico dell'era.

6. **Arrivo e barra Apex predatori (via il viola/magenta)**
   - **Avviso d'ingresso (~2,2 s):** breve tremore dello schermo, vignetta nera perimetrale, fascia d'ossidiana tagliata da tre squarci d'artiglio, corona di zanne e **due occhi rosso sangue** accesi nel buio, nome solenne del boss e presagio diverso per era:
     - Pietra: *«La valle tace. Il branco ha trovato il tuo odore.»*
     - Bronzo: *«Il terreno trema. Nessun muro basta.»*
     - Ferro: *«L'acciaio si piega. La carica non si ferma.»*
     - Feudale: *«Il fuoco vacilla. È giunta l'ora del ferro nero.»*
   - **Barra Apex persistente (`#bossWrap`):** fauce in ossidiana stretta tra zanne d'osso, riempimento sangue arso con graffi d'artiglio, scia del danno, due tacche d'osso di fase (66% e 33%) e lieve velo d'ombra ai bordi dello schermo finché l'Apex è in vita.

## Perché è meglio

- **Coerenza totale:** HUD, Carte Reliquia, Menù Premium, Intro e Stemma usano letteralmente gli stessi materiali dipinti e la stessa tavolozza storica (niente cartoon, niente elementi da prototipo).
- **Leggibilità tattica superiore:** la vita del Falò sta al centro vicino allo sguardo naturale in combattimento; l'arco XP a tutta larghezza e l'angolo destro snello liberano spazio visivo per l'Orda Bestiale 3D.
- **Impatto emotivo e da clip:** il passaggio d'era che trasforma fisicamente l'HUD e l'ingresso predatorio dell'Apex creano due momenti immediatamente riconoscibili anche nei video brevi.
- **Impatto minimo sul peso del gioco:** **+30,7 KB** totali.

## Architettura leggera (riuso a zero KB delle cornici Reliquia)

Le 4 cornici 600×800 RGBA di Codex (`assets/frames/reliquia-{pietra,bronzo,ferro,feudale}.webp`) sono **già incorporate** in `src/index.html` come `--relic-0..3` (PR #12).

1. **Unici 4 nuovi asset da incorporare (`assets/hud/hud-*@game.webp`, 256×256):**
   - `hud-pietra@game.webp` — 5.568 B
   - `hud-bronzo@game.webp` — 9.970 B
   - `hud-ferro@game.webp` — 8.110 B
   - `hud-feudale@game.webp` — 7.888 B
   - **Totale: 31.536 B (~30,8 KB)** come CSS `--hud-mat-0..3`.

2. **Ritaglio una tantum all'avvio su `<canvas>` offscreen da `--relic-0..3`:**
   - Tutte e 4 le cornici condividono la geometria 600×800 (finestra 4:3 da `x=66..534`, `y=175..525`).
   - All'inizializzazione del gioco si generano in memoria (`toDataURL('image/webp', 0.85)` o `URL.createObjectURL`) e si assegnano alle variabili CSS `--hud-ns-0..3`, `--hud-sq-0..3`, `--hud-rail-0..3` e `--hud-seal-3`:
     - **`nineSlice` (360×200, bordo `B=44`):**
       - `pietra`: lati ossa+corde `(0,125,74,495)` e `(526,125,74,495)`; bordo sup. `(0..600, 0..88)` con angoli larghi 122 px; bordo inf. `(0..600, 712..800)`.
       - `bronzo`: lati `(0,180,68,340)` e `(532,180,68,340)`; angoli sup. `112×102`; fascia centrale sup. con bordo `(112,0,376,52)` + fregio triangolare inciso `(100,134,400,42)`; bordo inf. angoli `(0/488,698,112,102)` + centro `(112,738,376,62)`.
       - `ferro`: lati `(0,180,70,340)` e `(530,180,70,340)`; bordo sup. `(0..600,0..86)` + rivetti angolari reali sovrapposti da `(20,132,52,48)` e `(528,132,52,48)`; bordo inf. `(0..600,716..800)`.
       - `feudale`: lati con fasce cremisi `(0,125,74,440)` e `(526,125,74,440)`; bordo sup. `(0..600,0..96)`; bordo inf. simmetrico dal lato sinistro `(0,706,120,94)` + centro `(120,734,280,66)` così il sigillo di ceralacca resta un overlay nitido separato.
     - **`square` (220×220, bordo `36`):** assemblato dagli angoli e dai bordi del `nineSlice` senza stiramenti, usato su ritratto Campione, braciere Falò e castoni abilità.
     - **`rail` (360×32):** fascia orizzontale per il binario XP (`pietra`: `96,738,408,60`; `bronzo`: `86,134,428,42`; `ferro`: `82,524,436,52`; `feudale`: `96,526,408,56`).
     - **`seal` (140×140, solo Feudale):** sigillo di ceralacca rossa ritagliato da `(416,654,160,146)` con maschera alpha su rosso/nastro per l'angolo della Bussola e dell'Altare del Falò.
   - Le placche usano `border-image-source: var(--hud-ns-X); border-image-slice: 44; border-image-repeat: stretch` sopra lo sfondo scuro con `--hud-mat-X` (opacità controllata per alto contrasto testo avorio).

3. **Riuso asset già presenti nel gioco:** ritratto Campione (`07-campione`), Falò (`falo@game.webp`), Horde DNA (`horde-dna-ash@game.webp`), icone armi/magie esistenti. Zero nuovi asset pesanti.

## Cosa rischia di rompere

- **Compatibilità codice e robot di collaudo (`tools/playtest-bot`):** cambiare gli ID DOM dell'HUD romperebbe aggiornamenti e test automatici. **Mitigazione:** mantenere **tutti gli ID esistenti** (`#hud`, `#hudTL`, `#hudTC`, `#hudTR`, `#hudBtns`, `#hpTxt`, `#hpGhost`, `#hpFill`, `#dashWrap`, `#dashLab`, `#dashTxt`, `#dashFill`, `#manaWrap`, `#manaTxt`, `#manaFill`, `#clock`, `#eraName`, `#eraProg`, `#cicloSun`, `#cicloSunDot`, `#dnaChip`, `#dnaTxt`, `#fpsRow`, `#fpsTxt`, `#foeTxt`, `#capLab`, `#capTxt`, `#killTxt`, `#bossWrap`, `#bossName`, `#bossTxt`, `#bossFill`, `#hudBL`, `#heartTxt`, `#heartFill`, `#hudBR`, `#lvlTxt`, `#xpTxt`, `#xpFill`, `#spellHud`, `#spellIcon`, `#spellCd`, `#spellGlyph`, `#spellName`, `#spellHint`, `#pauseBar`, `#touchUI`).
- **Sovrapposizioni a 1366×768:** Bussola + Sigillo DNA + Barra Apex in alto, oppure `#pauseBar` + Altare Falò + Binario XP in basso possono toccarsi su schermi bassi. **Mitigazione:** usare misure proporzionali (`clamp()`), nascondere la barra Apex durante la pausa e agganciare `#pauseBar` tramite `bottom` dinamico sopra l'Altare.
- **Leggibilità nella notte del Ciclo Ancestrale:** le superfici materiche scure potrebbero fondersi con la notte fonda. **Mitigazione:** sottile bordo interno scuro + leggera luce calda/fredda sul bordo esterno della cornice e testo numeri in `tabular-nums` avorio `#f5ebd6` con ombra netta.
- **Tempo di avvio / FPS:** il ritaglio canvas su 4 immagini 600×800 va eseguito **una sola volta** in modo asincrono (o lazy per era) senza ricreare texture per frame; durante la partita è puro CSS/GPU.
- **Controlli touch (`#touchUI`):** verificare che sui viewport stretti i tasti touch non coprano i castoni abilità o l'Altare del Falò.

## Come si verifica

- **Già verificato (anteprima interattiva):** proporzioni, leggibilità, materiali reali e contrasto su tutte e 4 le ere, Giorno/Tramonto/Notte, percorso Mago, Horde DNA, Assedio, Pausa e ingresso predatorio Apex (`assets/hud/anteprima-*.webp`).
- **Verifica automatica (a carico di Claude in integrazione):**
  1. Avvio partita classica e Ciclo Ancestrale, **0 errori console**, passaggio di tutte le 4 ere con cambio materiale HUD attivo.
  2. Screenshot a **1920×1080** e **1366×768** in: Pietra giorno, Bronzo + Mago + Apex, Ferro + Notte Ciclo Ancestrale + Assedio, Feudale + Pausa costruzione.
  3. Esecuzione completa del robot di collaudo (`tools/playtest-bot`) per confermare zero regressioni su selettori e interazioni (`#pauseBar`, Slot, Costruisci, `#spellHud`).
- **MANUAL TEST REQUIRED (sul PC di Nicholas):**
  - Leggibilità in ondata piena con 800+ nemici e numeri di danno flottanti attivi.
  - Resa emotiva e durata dell'avviso arrivo Apex (tremore + occhi + squarci).
  - Transizione del cambio materiali al passaggio d'era e stabilità degli FPS.
