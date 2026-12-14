# IN CORSO — chi sta lavorando su cosa


**Regola per tutti (Bubu, Claude, Codex): leggi questo file PRIMA di iniziare qualsiasi lavoro.**


1. `git pull`, poi leggi la tabella qui sotto.
2. Se qualcuno sta già lavorando sulla stessa cosa (stessa area del gioco o stessi file), **non lavorarci in parallelo**: scegli un'altra cosa, oppure scrivi nella colonna "Note" della sua riga come puoi aiutare e avvisa Nicholas.
3. Prima di iniziare, **aggiungi la tua riga** (chi, cosa, area/file, da quando) e fai subito commit + push di questo file: così gli altri la vedono.
4. Quando finisci, **sposta la riga in "Finito di recente"** con il risultato (commit, build di prova, PR) e fai push.
5. Il sorgente del gioco è **`src/index.html`**: si modifica solo lì, mai `update/payload/` a mano. Le release si pubblicano da `src/index.html` con `tools/publish-update.mjs --html src/index.html`, solo dopo il "pubblica" di Nicholas.


## In corso adesso


| Chi | Cosa | Area / file | Dal | Note |
|---|---|---|---|---|
| Claude | **v0.14.1 «Giocabilità e Camera Solida»** (playtest Nicholas): camera ancorata al Campione + opzione «Anticipo mira camera», congelamento vero con Slot aperta, fendente visibile, hitstop, input buffer, dash-cancel, anello di mira, movimento reattivo; CLAUDE.md stato attuale | `src/index.html`: camera, input, player, combattimento, Opzioni; `CLAUDE.md` | 14/12 12:55 | release dopo verifica + robot |
| Bubu | **Audit budget peso payload** v0.14.0: ripartizione MB e piano tetto per Campione 4 ere + edifici Sketchfab | `docs/proposte/2026-12-14-budget-peso-payload.md` (sola lettura di `src/index.html`) | 14/12 | src/index.html non toccato |
| Bubu | **Sito ufficiale v0.14.0**: gioco incorporato payload live, testi/devlog v0.12–v0.14 in 4 lingue | spazio Muse `era-of-teeth-sito-ufficiale` (src/index.html NON toccato) | 14/12 | link pubblico NON ripubblicato senza ok Nicholas |


## In attesa / da decidere

- **Campione unico Quaternius potenziato** (`docs/proposte/2026-12-13-campione-unico-quaternius.md`, APPROVATA Nicholas 13/12): Claude/OpenBot controlla e prepara prove visive stesso uomo 4 ere + mago a dimensione reale; ok Nicholas prima di integrazione in `src/index.html`. In coda Orda Bestiale 3D (v0.13.0 live). Catalogo Sketchfab aggiornato con sezione personaggi ere.


- **Catalogo Sketchfab da controllare** (`docs/ricerche/2026-12-13-modelli-sketchfab-candidati.md`, ricerca Bubu 13/12 CC0 + CC-BY, niente scaricato): Claude/OpenBot controlla licenze/stile/rig e propone prove; Nicholas approva prima di qualsiasi introduzione. Collegato a richiesta 005 Orda bestiale.






- **Carte Reliquia, richiesta Codex 006**: Nicholas ha approvato le quattro cornici. Integrate nello Slot e nel Codex sul branch `codex/reliquia-in-gioco` con Orda Bestiale v0.13.0. Varianti di rarità e sigillo di contromossa restano da realizzare.

- **Lancio: non prima del 2027** (regola decisa da Nicholas il 12/12/2026, obiettivo indicativo inizio 2027). La proposta 18/26 dicembre 2026 è superata.


## Finito di recente


| Chi | Cosa | Risultato |
|---|---|---|
| Codex | Richiesta 006: rarità e sigillo Contromossa Reliquia | Due overlay, un sigillo e anteprime Slot/Codex sul branch codex/reliquia-rarita-sigillo. In attesa dell’approvazione di Nicholas. |
| Claude | **Release v0.14.0 «L'HUD Reliquia»** (proposta approvata da Nicholas): 4 materiali HUD di Codex incorporati, cornici/castoni/binario/sigillo ricavati all'avvio dalle cornici Reliquia; medaglione Campione (runa ambra del Mago, tremito ai colpi), Bussola (ondata, tempo, era, avanzamento, arco Sole/Luna inciso nel Ciclo), sigillo Horde DNA ossidiana/osso/rosso, Altare del Falò con «Sotto assedio», castoni LMB e RMB/R, binario XP; Apex con avviso predatorio ~2,2 s e barra in ossidiana con tacche 66%/33%. Tutti gli ID DOM conservati. FPS spostato nelle Opzioni (spento di base) | Pubblicata 13/12, verificata live (manifest + sha256). Prove automatiche a 1920×1080 e 1366×768 (4 ere, Ciclo notte, Mago, Apex, assedio, pausa: 0 errori); robot: run classica 12/12 e Ciclo senza errori né blocchi. **MANUAL TEST REQUIRED**: leggibilità a ondata piena, durata/impatto dell'avviso Apex, cambio materiale tra ere, FPS, layout touch |
| Claude | **Release v0.13.3 «Le Cornici Giuste»** (playtest Nicholas: «le scritte vanno sopra la pietra»): testo delle carte Reliquia dentro il pannello scuro, misurato per ogni cornice (Feudale lontano dal sigillo); rimpicciolimento automatico solo se il testo non ci sta (Codex: 100/100 dentro, 33 ridotte, minimo 72%); categoria e rarità come targhette sull'illustrazione. Robot: aiuti anche al tramonto del Ciclo | Pubblicata 13/12, verificata live. **MANUAL TEST REQUIRED**: leggibilità del testo ridotto sulle carte piccole |
| Claude | **Release v0.13.2 «Le Cento Carte»**: 21 illustrazioni Feudali di Codex (PR #13) nel gioco, **100/100 carte illustrate**; testo delle carte Feudali spostato dal sigillo di ceralacca della cornice. Robot di collaudo: run classica e Ciclo intere senza errori | Pubblicata 13/12, verificata live |
| Claude | **Release v0.13.1 «Le Reliquie del Ferro»**: cornici Reliquia di Codex verificate e corrette (alone di focus e bagliore contromossa sulla cornice), 26 illustrazioni del Ferro nel gioco (79/100), andatura delle bestie dalla velocità vera (fermo/passo/corsa, zampe a ritmo, curve morbide), nuovo suono dei colpi sintetizzato. Nuovo **robot di collaudo** `tools/playtest-bot.mjs` (`npm run playtest`): run classica + Ciclo intere senza errori né blocchi | Pubblicata 13/12, verificata live. **MANUAL TEST REQUIRED**: suono dei colpi, movimento delle bestie |
| Codex | Serie Feudale completa: 21 illustrazioni | [PR #13](https://github.com/Akaoni97/era-of-teeth/pull/13) · Tre prove approvate e 18 carte aggiuntive, con archivio, copie da gioco e anteprima. |
| Codex | Età del Ferro, 26 illustrazioni | [PR #10](https://github.com/Akaoni97/era-of-teeth/pull/10) · Tre prove approvate e 23 carte aggiuntive, con archivio, copie da gioco e anteprima. |
| Bubu | **Brief Campione unico Quaternius in repo** (ok Nicholas 13/12): proposta approvata in `docs/proposte/`, catalogo Sketchfab aggiornato sezione personaggi ere | In repo 13/12 per controllo Claude/OpenBot; prove visive prima integrazione · src/index.html non toccato |
| Claude | **Release v0.13.0 «L'Orda Bestiale»** (decisione di Nicholas: solo bestie vere animate in 3D): via orc/yeti/dragon/goleling/slime; incorporati bear, bear_alpha, stag, fox, husky, rat, snake (+ wolf, bull, spider). Ruoli: Corridori lupi/husky, Divisori e Mini volpi, Sputatori serpenti, Portascudo toro con scudo e zanne, Bruti orso/cervo, Orso Alfa mini-boss (ondate 5, 7, 8, 10, 11), Fossori ratti (ragni di notte nel Ciclo). Occhi rossi, tinte d'era, Pelle di Cenere; crediti CC BY 4.0 (licenze verificate sulle pagine Sketchfab, vedi `assets/models/ORDA-BESTIALE-LICENZE.md`). La richiesta Codex 005 (orda bestiale 2D) è superata dai modelli 3D | Pubblicata 13/12, verificata live (manifest + sha256). **MANUAL TEST REQUIRED**: leggibilità dei ruoli in ondata piena, FPS, Orso Alfa |
| Bubu | **Personaggi Sketchfab per le 4 ere**: ricerca CC0/CC-BY downloadable <60k facce, 3 candidati per era nel catalogo Sketchfab, quartetto prova consigliato | Catalogo aggiornato 13/12 in goal files e `docs/ricerche/`; nessun quartetto coerente stesso volto, prova visiva e ok Nicholas prima · src/index.html non toccato |
| Bubu | **Catalogo modelli Sketchfab in repo**: ricerca CC0 (filtro Nicholas) + allargata CC-BY edifici/props/bestie animate, copia in `docs/ricerche/` per controllo Claude/OpenBot | In repo 13/12, in attesa controllo licenze/stile/rig e prove; niente scaricato, ok Nicholas prima · src/index.html non toccato |
| Claude | **Release v0.12.0 «Le Mura»** (collisioni vere, proposta Bubu approvata da Nicholas): muri a tratto trascinato, cancello punto d'assedio, edifici solidi con vita e crollo, percorso dell'orda, Fossori sotto, Apex sfonda, riparazione in pausa | Pubblicata 13/12, verificata live (manifest + sha256). Esito e test in `docs/proposte/2026-12-13-collisioni-vere.md`. **MANUAL TEST REQUIRED**: FPS a ondata piena, durata assedi, muro trascinato |
| Bubu | **Brief carte Reliquia**: proposta layout cornice materiale per era (Pietra osso/cuoio, Bronzo inciso, Ferro battuto, Feudale pietra/sigillo) + richiesta Codex 006 cornici dipinte, prove-prima 3 carte | Proposta APPROVATA da Nicholas 13/12 in repo; prove Codex in attesa ok Nicholas · src/index.html non toccato |
| Bubu | **Brief collisioni vere per Claude**: proposta `docs/proposte/2026-12-13-collisioni-vere.md` (stato v0.11.5 senza collisioni solide; cerchi da `foot`, nemici attaccano/distruggono edifici, Fossori bypass, performance 800–1.500 nemici) | Proposta in attesa Claude/Nicholas · src/index.html non toccato |
| Claude | **Release v0.11.7 «La Slot che Gira»** (playtest di Nicholas): Slot delle Scoperte che non girava riparata (stato azzerato a ogni pausa e alba del Ciclo, timer del giro tracciati, rune animate anche al primo giro); suono di selezione del menù principale in pietra e legno, discreto anche scorrendo veloce | Pubblicata 13/12, verificata live (manifest + sha256). Test automatici OK in run classica e Ciclo Ancestrale; **MANUAL TEST REQUIRED** sul PC di Nicholas (giro della slot e suono del menù) |
| Bubu | **App .exe v0.11.5 «I Sette Quadri»**: ripacchettata payload live v0.11.5 hash verificato, icona stemma 7/7, config 0.11.5; sito allineato dall'agente principale | Zip aggiornato 13/12 · src/index.html non toccato · MANUAL TEST REQUIRED (avvio/icona PC Nicholas) |
| Bubu | **Design Orda bestiale + richiesta Codex 005**: ogni ruolo una bestia (Corridore lupo, Bruto orso, Sputatore gola gonfia, Portascudo cinghiale, Divisore cuccioli, Fossore talpa-lupo), firma occhi rossi/zanne/materiale era, mutazioni visibili | Design in goal files `ORDA-BESTIALE-DESIGN.md`, richiesta in repo; prove Codex in attesa ok Nicholas · src/index.html non toccato |
| Claude | **Release v0.11.6 «La Terra Dipinta»** (stile visivo della mappa, via libera di Nicholas): texture dipinte di Codex su terreno, legno e pietra (con rilievo conservato) e sulle cornici delle carte; palette per era sui colori delle carte; Campione con bordo di luce ambra e alone a terra | Pubblicata 13/12 · verificato in automatico: Età della Pietra, Età del Ferro, tramonto del Ciclo Ancestrale, 0 errori, FPS di prova invariati · MANUAL TEST REQUIRED (FPS e notte vera sul PC di Nicholas) |
| Claude | **Release v0.11.5 «I Sette Quadri»**: intro con i 7 quadri di Codex a 4 strati in parallasse (selce → fiamma → 4 ere in dissolvenza → campione con stemma), scintille, luce del fuoco, braci e fumo; intro breve = campione e stemma; i 2 quadri di Nicholas restano in `assets/intro/` ma escono dal payload | Pubblicata 13/12 · strati ricompressi a 1920×1080 (28 strati = 1,8 MB) · payload 20,6 MB (prima 18,8) · verificati tutti i momenti, IT/EN, intro breve, arrivo nel menù, 0 errori · MANUAL TEST REQUIRED (fluidità e audio sul PC di Nicholas) |
| Codex | **Richiesta 003 completa**: cinque quadri finali dell'intro (Selce, Bronzo, Ferro, Feudale, Campione) con quattro piani, compositi e punti degli effetti | [PR #9](https://github.com/Akaoni97/era-of-teeth/pull/9) unita su main il 13/12 · tutti e 7 i quadri in `assets/intro/` |
| Claude | **Release v0.11.4 «Le Icone»**: le 7 icone dipinte di Codex (PR #7) nel menù principale a 40 px al posto degli SVG; etichetta Ciclo Ancestrale accorciata a «12 NOTTI» (si sovrapponeva al titolo) | Pubblicata 13/12 · verificato a 1920×1080 e 1366×768: 7 icone caricate, 40×40 px, 0 errori |
| Codex | Richiesta 004, icone del menù | [PR #7](https://github.com/Akaoni97/era-of-teeth/pull/7) · Sette WebP trasparenti 128×128, anteprima in menù a 40 px. |
| Claude | **Release v0.11.3 «Pelle di Cenere»**: avviso Horde DNA con l'illustrazione di Codex e testo su due righe; illustrazione anche nel Codex dell'orda e al tramonto del Ciclo Ancestrale | Pubblicata 13/12 · verificata live e in automatico a 1366×768 e 1920×1080 · MANUAL TEST REQUIRED in partita |
| Bubu | **Icona .exe stemma v0.11.2**: app Windows ripacchettata con `assets/brand/icona.ico` (7/7 icone RT_ICON verificate), payload live v0.11.2 hash verificato, config 0.11.2 | Zip aggiornato 13/12 · MANUAL TEST REQUIRED (avvio/icona sul PC di Nicholas; cache icone Explorer possibile) |
| Claude | **Release v0.11.2 «Lo Stemma»**: stemma dipinto di Nicholas nell'intro e nel menù, favicon; icona app in `assets/brand/icona.ico` | Pubblicata 13/12 · **Bubu:** l'icona del .exe va cambiata nel progetto Electron con `assets/brand/icona.ico` |
| Bubu | **Release v0.11.1 «Ciclo Ancestrale e Le Lingue»** (riparazione): merge a 3 vie base v0.10.3 + v0.10.4 Claude (bandiere lingue all'avvio, via sirene intro, transizione intro→menù sul fuoco) + v0.11.0 Bubu (Ciclo Ancestrale), sovrascritta per base vecchia | Pubblicata 12/12 e verificata live (manifest e hash payload) · MANUAL TEST REQUIRED (giudizio Ciclo Ancestrale: ritmo giorno/notte, buio, FPS notturni sul PC di Nicholas) |
| Claude | **Release v0.10.4 «Le Lingue»**: bandiere delle lingue all'avvio, via le sirene dall'intro, transizione intro→menù sul fuoco | Pubblicata 12/12, poi sovrascritta dalla v0.11.0 su base v0.10.3; ripristinata nella v0.11.1 |
| Bubu | **Release v0.11.0 «Ciclo Ancestrale»**: modalità Giorno/Notte (giorno costruzione a tempo, tramonto annuncio Horde DNA sulle fortificazioni, notte ondata al buio, alba Slot con contromossa, 12 notti, run classica intatta) integrata sopra v0.10.3 | Pubblicata 12/12 su «buta dentro il ciclo ancestrale» di Nicholas · MANUAL TEST REQUIRED (ritmo, buio, FPS notturni sul suo PC) |
| Claude | **Release v0.10.3 «Il Fuoco Eterno»**: intro dipinta a strati sui quadri di Nicholas, audio dal primo tasto, testi IT/EN/FR/ES secondo la lingua del sistema | Pubblicata 12/12 22:20 · verificata live · MANUAL TEST REQUIRED (fluidità e audio sul PC di Nicholas) |
| Codex | Richiesta 003: quadri di prova 2 e 3 dell’intro | Consegnati sul branch `codex/intro-quadri`, quattro strati e anteprima per ciascun quadro. **Stile approvato da Nicholas il 13/12** · Codex sbloccato sugli altri cinque quadri |
| Claude | **24 illustrazioni dell'Età del Bronzo** (Codex, PR #5) integrate nel gioco (`CARD_IMG`, ora 53) | In `src/index.html` dal 12/12 21:15, **non pubblicata** · verificato in gioco: le carte Bronzo nella slot mostrano l'illustrazione, 0 errori |
| Claude | **Release v0.10.2 «Le Carte del Bronzo»**: 24 illustrazioni di Codex per le carte del Bronzo | Pubblicata 12/12 21:25 su via libera di Nicholas · manifest e hash del payload verificati live |
| Codex | Richiesta 002 completata: 21 carte del Bronzo | Consegnate per revisione nella [PR #5](https://github.com/Akaoni97/era-of-teeth/pull/5), dopo l’approvazione delle tre prove della PR #4. Verificate le 42 copie WebP da archivio e da gioco |
| Claude | **Release v0.10.1 «Il Villaggio Vivo»**: mappa di giorno, terreno e materiali realistici, falò rifatto, abitanti animati, crescita del villaggio | Pubblicata 12/12 su «pubblica» di Nicholas · manifest e hash del payload verificati live · MANUAL TEST REQUIRED (FPS, bilanciamento) |
| Bubu | **Release v0.10.0 «Menù Premium»**: menù premium su key art Codex (banner ambra, niente pietre/villaggio dietro), ribasato sopra src con musica vera e rune | Pubblicata 12/12 su «pubblica tutti gli ultimi lavori» di Nicholas |
| Codex | Richiesta 002: tre carte di prova del Bronzo e tre texture dipinte | Forgia da Campo, Spada di Bronzo e Scintilla Arcana, con legno, arenaria e terreno ripetibile. WebP verificati e consegnati per revisione sul branch `codex/bronze-age-cards` |
| Claude | Musiche di Nicholas (Gemini): «The Sleeping Bastion» nel menù, «Weight of the Fallen Realm» durante ondate e pause, al posto della musica procedurale (resta come riserva); dissolvenze tra menù e partita, ripartenza a fine brano, rispettano volume/muto | In `src/index.html` dal 12/12 16:50, non pubblicata · MANUAL TEST REQUIRED · **Bubu: nel menù ancestrale tieni il modulo `Music` e i blocchi `#menuTrackOgg` / `#gameTrackOgg`** |
| Claude | **Release v0.9.2 «Le Rune»**: rune di pietra nella slot, carte di legno/pietra irregolari (tasto M), 29 illustrazioni, movimento senza pattinamento, cursore, slot A/C | Pubblicata 12/12 su «pubblica» di Nicholas. **Bubu: il tuo menù va riportato sopra questa `src/index.html` prima della prossima release** |
| Bubu | v0.9.0 «Il Campione» (modelli Quaternius CC0) | Pubblicata 12/12 12:26 |
| Codex | 29 illustrazioni delle carte della Pietra + key art (con correzioni Barricata, Pozzo, slogan, livello del Ferro) | PR #2 unita in main il 12/12 14:45 |
| Claude | Movimento: corpo verso la direzione di corsa (verso la mira quando attacca, lancia o è fermo), rotazione morbida, passo sincronizzato con la velocità reale (Walk ~0,9 m/s, Sprint ~6,8 m/s misurati sulle animazioni) + cursore di mira osso/ambra | In `src/index.html` dal 12/12 15:10 · MANUAL TEST REQUIRED da Nicholas |
| Claude | Slot (Scintilla garantita, contromosse senza fuoco sotto Cenere), layout carte «Reliquia», 29 illustrazioni integrate, testo Barricata | In `src/index.html` dal 12/12, non ancora pubblicato |
