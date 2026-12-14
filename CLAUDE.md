# ERA OF TEETH — Guida per Claude (e per chiunque lavori su questa repo)

Benvenuto. Questa repo è il progetto di **Nicholas** (GitHub: akaoni97), sviluppato con l'assistente **Bubu** (Muse). Se sei Claude e Nicholas ti ha chiesto di lavorare qui — ricerche, analisi, proposte, codice — questa guida ti dice cos'è il gioco, come è fatto, cosa non devi rompere e come si collabora senza pestarsi i piedi.

## Il gioco in una frase

**ERA OF TEETH** — *Evolve or be eaten.* Un survivors game PC-first in cui difendi un villaggio che evolve attraverso **4 ere storiche vere** (Età della Pietra → Bronzo → Ferro → Feudale) mentre **l'orda impara come giochi e si evolve per fermarti** (sistema **Horde DNA**). Se spammi fuoco, l'orda sviluppa la Pelle di Cenere e diventa immune; se usi armi ad area, arriva in formazione larga con portascudo; se campeggi, i Fossori attaccano gli edifici. Ogni mutazione è annunciata e la contromossa è sempre garantita alla scelta successiva.

## Stato attuale (14 dicembre 2026)

- **v0.18.2 live** («English & Italiano», Claude 14/12): gioco intero in italiano e inglese. `SETTINGS.lang` (`it`/`en`, rilevata dal sistema la prima volta, salvata in `eot-settings-v3`); bandiere dell'intro solo IT/EN; voce **Lingua / Language** in Opzioni, cambio senza riavvio. Architettura: (1) `i18nData()` scambia i dati (carte, ere, mutazioni, Origini, Patti, Forgiature, meteo, Apex) tenendo l'italiano in `__it_<campo>`; (2) dizionario `I18N_EN` (iniettato tra `/*I18N_DICT*/` e `/*I18N_DICT_END*/`, chiavi con i numeri come `#`) + modelli `I18N_PAT` (`{}` = pezzo tradotto, `#` = numero) e `tr()` che spezza anche su ` · ` e ` — `; (3) un MutationObserver traduce ogni testo/`title`/`aria-label` che entra nel DOM (escludi con `data-notr`); (4) blocchi lunghi in `EN_HTML` via `data-i18n-html`. **Ogni nuovo testo visibile va aggiunto anche in inglese** (glossario: Hearth, Discovery Slot, Relic cards, Trophy Fangs, Forgings, Challenge Pacts, Ancestral Cycle, Sparks, Stone/Bronze/Iron/Feudal Age). `content/cards.json` ha `description_en`. Payload 18,13 MiB, .gz 12,49 MiB.
- v0.18.1 «L'Eco delle Quattro Ere» (Claude 14/12): 5/5 mutazioni Horde DNA illustrate (banner, tramonto Ciclo, Codex, anteprima menù); terreno dipinto per era (`#terrBronzoWebp`/`#terrFerroWebp`/`#terrFeudaleWebp` da PR #21, rilievo condiviso); «Primi 3 minuti» con segnali guida nella prima partita (flag `localStorage` `eot-guide-v1`, Opzioni «Segnali guida» + «Rivedili»): primo Corridore −20%, anello di mira e castone LMB ambra, Scintille che volano al Falò, prima Slot ancorata (Trappola/Muro con zanna), fantasma pre-agganciato lato orda, ondata 1 solo Corridori, pausa +10 s, niente eventi ai margini prima dell'ondata 5, presagio Horde DNA all'ondata 2, primo Apex gentile; annuncio mutazione in 3 battiti (nome + 2 parole, ≤3 s) per tutti; audio: compressore+limiter, budget 24 voci (12 con «Audio ridotto») con voice stealing per priorità, mischia oltre 30 m aggregata, ducking, slider Ambience, telegrafi sonori per Apex, furia, battito sotto 30%, firme d'arma per era, Mago, meteo/giorno-notte (musica −6 dB di notte), cue Reliquia/Patto, rarità Slot e sigillo. Payload 18,05 MiB, .gz 12,46 MiB.
- v0.18.0 «Payload Snello» (Claude 14/12): le due colonne sonore sono fuori dal payload in `update/assets/music-menu-v1.ogg` e `music-game-v1.ogg` (blocco `assets` nel manifest); il gioco le carica da file locale (app Windows: `assets/` accanto a `index.html`) o Cache Storage `eot-assets-v1` (web), poi da GitHub (timeout 8 s), e intanto suona la procedurale con crossfade 1,8 s; file aperto da disco in un browser = procedurale pulita. `publish-update.mjs` scrive anche `update/payload/index.html.gz` (`gzUrl`/`gzSha256`/`gzSize`) e stampa i pesi (avviso >24 MiB, blocco >26 MiB). Payload 17,75 MiB, download .gz 12,25 MiB. Tolta la vecchia prova carte legno/pietra (tasto M). Mai sovrascrivere un asset musicale pubblicato: traccia nuova = `-v2`.
- v0.17.2 «Brace nel Totem» (Claude 14/12): su feedback di Nicholas («fuori tono») gli anelli delle vittorie sono brace dentro le 12 fasce scolpite del Totem dipinto (posizioni misurate sul quadro), non più linee dorate sovrapposte; sigilli dei Patti alla base del fusto (58,7%). Peso 23,63 MiB.
- v0.17.1 «Il Santuario Dipinto» (Claude 14/12): il pannello Totem della Tribù è la scena dipinta di Codex a tutto schermo (`assets/keyart/scena-totem@game.webp`, coordinate della sezione 3 di `docs/proposte/2026-12-14-totem-scena.md`): Trofei incassati nelle nicchie, 12 anelli d'ambra sul Totem, sigilli dei Patti mantenuti, plancia Origini/Patti in stile Reliquia senza scroll. Peso 23,63 MiB (tetto 26 MiB, vedi `docs/proposte/2026-12-14-budget-peso-payload.md`).
- v0.17.0 «Il Campione e la Tempesta» (Claude 14/12): Campione unico Quaternius con pelli UV dipinte di Codex per le 4 ere + Mago (cappuccio solo al Mago, occhi ambra veri, cicatrice); 6 icone dipinte (Origini in Totem/HUD, eventi/meteo); eventi ai margini ogni 2–3 ondate (Reliquia caduta, Altare del Patto); meteo per era (vento Pietra, calura Bronzo, pioggia+fulmini Ferro, cenere ardente pre-Apex; opzione «Meteo» pieno/ridotto); Horde DNA 2.0 con Branco Accerchiante e Corazza di Ferro (contromosse garantite, voci Codex); voce TOTEM nel menu principale ora cliccabile. Base v0.16.x: meta-progressione Totem/Zanne/Origini/Patti, Grotta degli Antenati a nord-ovest.
- **Tappe recenti** (tutte del 13–14/12; v0.16.0–v0.16.3 Totem della Tribù e Grotta degli Antenati, dettagli in `IN-CORSO.md` → "Finito di recente"):
  - v0.15.0 «I Signori dell'Orda e le Forgiature»: Apex a 3 fasi telegrafati, Forziere Reliquia, 8 Forgiature.
  - v0.14.1 «Giocabilità e Camera Solida»: camera ancorata, Slot che congela la scena, fendente visibile, hitstop, input buffer, dash-cancel, anello di mira.
  - v0.14.0 «L'HUD Reliquia»: HUD in materiali veri per ogni era; avviso predatorio dell'Apex; FPS nelle Opzioni.
  - v0.13.x: carte Reliquia (cornici di Codex) e **100/100 carte illustrate**.
  - v0.13.0 «L'Orda Bestiale»: solo bestie vere animate in 3D (CC0/CC BY, licenze in `assets/models/ORDA-BESTIALE-LICENZE.md`).
  - v0.12.0 «Le Mura»: collisioni vere, muri trascinati, assedio, percorso dell'orda.
  - v0.11.x: Slot delle Scoperte riparata, stemma, Ciclo Ancestrale.
- **Base di gioco** (dalla v0.8.0):
  - combattimento manuale (sinistro attacco, destro scatto/magia) e percorso Mago (20 incantesimi, Mana);
  - **100 carte** in 5 categorie;
  - run a **12 ondate** (classica) o 12 notti (Ciclo Ancestrale);
  - costruzione libera con abitanti;
  - Horde DNA.
- **Robot di collaudo:** `npm run playtest` (run classica + Ciclo intere, con aiuti) va lanciato prima di ogni release.
- Sito ufficiale con gioco incorporato giocabile e 4 lingue (IT/EN/FR/ES): https://muse.ai/s/era-of-teeth-sito-ufficiale-ki6ohl9tx03xa/21hwj-5axvJZYVxQgfScFb73fdfUhDZPxMWc9zaLBIQ
- Modelli 3D: scelti **Quaternius CC0** (v0.9.0). Aperto: lo stile della mappa e del campione stona con le carte dipinte (vedi `IN-CORSO.md`, "In attesa").
- **Regola di lancio (decisa da Nicholas il 12/12/2026): il gioco non esce prima del 2027.** Obiettivo indicativo: inizio 2027, per avere tempo di lavorare bene e uscire con un progetto ben fatto. La vecchia proposta (18/26 dicembre 2026) è superata. Restano i 6 cancelli di qualità (divertimento primi 3 minuti, mutazione Horde DNA capita al volo, FPS stabili a ondata piena, audio equilibrato, zero blocchi in una run intera, prima impressione che regge lo sguardo di uno sconosciuto). Social bilingui: **inglese primario, italiano secondario** (TikTok motore, Reels/Shorts moltiplicatori, Discord casa, sito+itch.io destinazione).

## Come è fatto (architettura)

- Il gioco è **un unico file HTML** (Three.js/WebGL, SFX incorporati base64) servito come payload: `update/payload/index.html` (+ `index.html.gz` per il download compresso). Il manifest `update/version.json` dichiara versione, URL, SHA-256 e dimensione del file grezzo, i campi additivi `gzUrl`/`gzSha256`/`gzSize` e il blocco `assets` con le due colonne sonore versionate in `update/assets/` (dalla v0.18.0 la musica non è più dentro l'HTML).
- L'app Windows (Electron) controlla il manifest all'avvio e ogni 30 minuti: se c'è una versione nuova la scarica, verifica lo SHA-256, fa backup `.bak` e propone il riavvio. **Non toccare `update/` a mano**: le release si pubblicano solo con `tools/publish-update.mjs` e verifica live (manifest + hash del payload scaricato da GitHub). Claude le pubblica in autonomia; Bubu dopo il via libera di Nicholas (vedi "Come si collabora").
- `src/index.html` è il **sorgente del gioco** (un unico file HTML): si modifica solo lì e da lì si pubblicano le release.
- `IN-CORSO.md` dice chi sta lavorando su cosa: leggilo prima di iniziare.
- `content/*.json` contiene i dati di design (100 carte, nemici, ere, regole Horde DNA), generati dal gioco live con `tools/extract-content.mjs`: non si modificano a mano. `tools/simulate-slot.mjs` simula cosa offre la Slot delle Scoperte. `tools/playtest-bot.mjs` (`npm run playtest`) è il **robot di collaudo**: gioca una run intera classica e Ciclo Ancestrale e segnala errori, blocchi, costo della logica e danno al cuore per ondata: va lanciato prima di ogni release (vedi regola 1). `docs/GAME_DESIGN.md` il design doc, `docs/AGGIORNAMENTI.md` il sistema di update, `docs/CONTRIBUTING.md` come proporre carte.

## Leggi di design (decisioni di Nicholas: non negoziabili)

1. **Ere storiche vere**, niente Neon/fantascienza: Pietra (fuoco, Apex Lupo di Pietra), Bronzo (forgia, Toro di Bronzo), Ferro (acciaio/balestre, Cinghiale di Ferro), Feudale (castello, archibugio primitivo, Cavaliere Nero).
2. **Danno subito inequivocabile**: numeri flottanti a ogni colpo, sempre.
3. **Grafica matura e materica**: niente cartoon, niente horror. Illustrazioni **pittoriche e stilizzate, non fotorealistiche** (pennellate visibili, silhouette nette, pochi toni ben scelti, materiali riconoscibili: pietra, osso, pelle, bronzo, ferro); carte come oggetti preziosi. *(Aggiornata il 12/12/2026: Nicholas ha approvato lo stile delle prime illustrazioni di Codex.)*
4. **Campione iconico** con firma visiva costante in ogni era: cresta di zanne, cicatrice rossa diagonale, mantello asimmetrico sulla spalla sinistra, occhi ambra. Percorso mago: cresta con runa ambra.
5. **Nemici leggibili** con siluette distinte per tipo. *(Aggiornata il 13/12/2026 su decisione di Nicholas: l'orda è fatta solo di **bestie vere animate in 3D**, via i mostri fantasy.)* I Corridori sono lupi e husky scuri; l'**Apex Lupo di Pietra** resta inconfondibile: molto più grande, con cresta e zanne. Tutte le bestie dell'orda hanno gli occhi rossi.
6. **Combattimento manuale**: niente attacco automatico. Sinistro attacco, destro scatto/magia.
7. **Horde DNA leale**: mutazioni sempre annunciate, contromossa sempre garantita, niente resistenze doppie impilate. La fortuna (slot) aiuta ma non sostituisce il lavoro né salta le ere.
8. **Il giocatore decide dove costruire**; edifici con ingombro e respiro, abitanti che costruiscono in fasi visibili.
9. **Si esce solo con un prototipo ben fatto**, poi aggiornamenti pubblici progressivi. Niente lancio "perché è la data". **E comunque non prima del 2027** (regola di Nicholas, 12/12/2026): obiettivo indicativo inizio 2027.

## Come si collabora (ruoli)

*Regole aggiornate il 12/12/2026 su decisione di Nicholas.*

- **Nicholas** decide: direzione, design, playtest sul suo PC, approvazioni (pubblicazioni, account, spese). Il suo giudizio visivo e i suoi screenshot valgono più di qualsiasi test automatico.
- **Bubu** (Muse) costruisce le versioni del gioco, pubblica sul canale GitHub e sul sito, verifica live, prepara materiali di lancio.
- **Claude** ha accesso in scrittura alla repo: ricerche, analisi, proposte di design/bilanciamento, revisione di testi e dati, idee di contenuti, **e anche codice del gioco e release**. Può fare push direttamente su `main` e **pubblicare release in autonomia** con `tools/publish-update.mjs`, anche per le modifiche grandi (decisione di Nicholas, 12/12/2026).
- **Codex** (OpenAI) crea gli **asset visivi** (illustrazioni delle carte, key art, texture). Lavora solo su branch `codex/...` con pull request, non tocca `main`, `update/` né il codice del gioco; Nicholas approva ogni asset guardandolo, poi Claude lo integra nel gioco. Le sue istruzioni operative sono in `AGENTS.md`.

### Regole per tutti (Bubu, Claude e Codex)

1. **Release.** *(Aggiornata il 12/12/2026 su decisione di Nicholas: «Pubblica tutto tu, assolutamente, anche le cose grosse».)* **Claude pubblica in autonomia**, anche le modifiche grandi, senza aspettare il via libera; poi avvisa Nicholas con cosa è uscito e cosa va provato sul suo PC. Prima di pubblicare Claude: (a) controlla `IN-CORSO.md` e che nessun altro stia preparando una release, (b) fa il test automatico di avvio e delle parti toccate, senza errori, (c) aggiorna versione e note. Dopo: verifica live (manifest + hash del payload scaricato da GitHub). Se qualcosa si rompe, Claude ripubblica subito la versione precedente. **Bubu** pubblica ancora solo dopo il "pubblica" di Nicholas, oppure chiede a Claude di pubblicare. I lavori di design ancora da decidere (proposte in `docs/proposte/` in stato PROPOSTA) non si pubblicano finché Nicholas non sceglie.
2. **Un solo sorgente: `src/index.html`.** Il gioco si modifica solo lì (mai `update/payload/` a mano, mai copie locali). Le release si pubblicano da lì: `node tools/publish-update.mjs --version X.Y.Z --notes "..." --html src/index.html --owner akaoni97`. *(`src/index.html` = v0.18.2 pubblicata il 14/12/2026.)*
3. **Leggi `IN-CORSO.md` prima di ogni lavoro.** Prima di iniziare aggiungi la tua riga (chi, cosa, area/file) e fai push; quando finisci spostala in "Finito di recente". Se qualcuno sta già lavorando sulla stessa area, non lavorarci in parallelo: scegli altro, oppure offri aiuto nella sua riga e avvisa Nicholas.
4. **Prima di lavorare `git pull`, dopo commit e push.** Prima di pubblicare, controlla che `main` sia aggiornato e che nessun altro stia preparando una release.
5. **Commit riconoscibili:** i commit di Claude sono firmati "Claude".
6. **Mai sovrascrivere il lavoro dell'altro:** se un commit rompe qualcosa o va in conflitto, ci si ferma e si avvisa Nicholas.
7. Modifiche di design grandi o da valutare passano prima da un documento in `docs/proposte/` con stato (PROPOSTA / APPROVATA / IN ATTESA).
8. Ogni proposta dice: cosa cambia per il giocatore, perché è meglio, cosa rischia di rompere, come si verifica. Distingui sempre verificato / stimato / da confermare sul PC di Nicholas (MANUAL TEST REQUIRED).
9. Licenze e provenienza degli asset:
   - **Asset di terzi:** solo CC0 o CC-BY con credito verificato sulla pagina ufficiale; mai asset di provenienza incerta. Conserva i file LICENSE.
   - **Asset generati con l'IA** (es. da Codex): sono del progetto, ma ognuno va registrato in `assets/ASSETS.md` con file, uso, dimensioni, modello, data e prompt. Serve anche per dichiarare l'uso dell'IA dove è richiesto (es. pagina Steam).
   - Mai imitare lo stile di artisti viventi, né personaggi, marchi o giochi esistenti.

## Contesto umano (perché conta)

Nicholas sta costruendo questo gioco la sera, dopo il lavoro da dipendente, con l'obiettivo di trasformare la creazione di giochi con l'IA nel suo lavoro primario e guadagnare libertà di scelta. ERA OF TEETH è il primo progetto pubblico di questo percorso: riconoscimento, community ed eventuale entrata economica servono a quella transizione. Sii onesto su tempi e rischi, concreto nelle proposte, e tratta il suo tempo serale come la risorsa più scarsa: preparati, riassumi, proponi opzioni pronte da giudicare.

## Link utili

- Repo: https://github.com/Akaoni97/era-of-teeth
- Manifest live: https://raw.githubusercontent.com/akaoni97/era-of-teeth/main/update/version.json
- Sito: https://muse.ai/s/era-of-teeth-sito-ufficiale-ki6ohl9tx03xa/21hwj-5axvJZYVxQgfScFb73fdfUhDZPxMWc9zaLBIQ
- Email ufficiale del gioco: eraofteeth.game@gmail.com (creata da Nicholas il 12/12/2026)
- TikTok: @eraofteeth prenotato vuoto il 12/12/2026 (nome posseduto, pubblicazione rimandata al lancio 2027)
