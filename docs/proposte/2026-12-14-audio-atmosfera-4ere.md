# Brief design — Audio, succo del combattimento e atmosfera per era

**Stato: APPROVATA da Nicholas il 14/12/2026** (brief Bubu, richiesta Nicholas) · implementazione Claude in `v0.18.1 «L'Eco delle Quattro Ere»`: sintesi WebAudio + filtri sui sample CC0 già nel gioco, 0 nuovi sample esterni. Claude implementa in `src/index.html` in coda a v0.17.0 «Payload snello» (la musica esce dal file: vedi `2026-12-14-payload-snello-audio.md`); questo brief non tocca `src/index.html`, `update/` né `assets/`.

## Perché (cancello di qualità)

Copre il cancello **«audio equilibrato»** dei 6 cancelli di CLAUDE.md e si aggancia a Eventi/Meteo/Horde DNA 2.0 (`2026-12-14-eventi-meteo-dna2.md`) e alle 4 ere. Oggi l'audio è già vero (40 SFX CC0 incorporati dalla v0.5.0, musica menu/partita di Nicholas, fallback procedurale WebAudio, bus `masterGain/musicGain/sfxGain`), ma è **piatto tra le ere e fragile a ondata piena**: stessi colpi dalla Pietra al Feudale, telegrafi Apex soprattutto visivi, meteo/eventi futuri senza voce, rischio saturazione con 800–1.500 nemici. L'obiettivo: **sentire l'era, capire il pericolo a orecchio, mai stancare**.

## Mappa: cosa c'è oggi vs cosa manca/è debole

Presenti (catalogo CC0 11/12, verificato): colpi mazza ×2, swing, freccia lancio/impatto, esplosione, scudo bronzo, ossa/legno che si spezzano, fiammata; ringhi bestia ×2, bestia colpita/morta, ruggiti Apex ×2, ululato lupo, sciame, sputo; falò loop, incudine, legna, campana, costruzione, grido battaglia, Campione colpito; UI select/confirm/card/levelup, stinger mutazione ×2, corno era, vittoria/sconfitta; ambience vento/notte/pioggia/grilli, tamburi di guerra loop; musica menu «The Sleeping Bastion» e partita «Weight of the Fallen Realm».

| Area | Oggi | Mancante / debole | Proposta |
|---|---|---|---|
| Armi per era | mazza generica sempre | Pietra osso/pietra, Bronzo metallo, Ferro acciaio/balestra, Feudale archibugio/spada lunga indistinguibili | 1 firma per era (vedi sotto), varianti pitch ±5%, mai più di 3 voci simultanee per tipo |
| Mago | fiammata generica | Scintilla Arcana, fulmini, gelo, runa senza identità | sintesi WebAudio (zap, shimmer, crackle) + 2 sample corti; cast ≠ impatto |
| Apex | ruggito ingresso, morte con rallentatore | **telegrafi muti** (balzo Lupo, carica Toro, zannata Cinghiale, fendente Cavaliere), furia 66/33% senza segnale sonoro | cue telegrafo dedicato per Apex, crescendo in furia, silenzio breve pre-morte + impatto |
| Eventi | — (futuri) | Reliquia caduta, Altare del Patto, Forziere, Forgiatura (suono forgia già presente) | campanella reliquia lontana direzionale, coro basso patto, forziere legno+metallo |
| Meteo | pioggia/vento loop in catalogo | tuono, raffica cenere, calura, cenere ardente pre-Apex non collegati al meteo per era | loop meteo per era a volume basso, tuono raro e lontano, mai coprire telegrafi |
| Giorno/notte (Ciclo) | falò, grilli, notte in catalogo | respiro giorno (uccelli/legna) vs notte (silenzio+falò) non orchestrato | crossfade ambience al tramonto/alba, notte musica −6 dB |
| Villaggio | costruzione, campana | edifici sotto attacco, cuore colpito, riparazione deboli | allarme legno/pietra direzionale, battito cuore sotto 30% |
| UI/Slot | select/confirm/card | rarità Rara/Epica/Leggendaria, sigillo contromossa, reroll senza gradini | arpeggio per rarità, sigillo = timbro grave |

## Firme sonore per era (stesso gesto, materiale diverso)

- **Pietra**: osso, pietra, pelle, legno — colpi sordi, tamburi a mano, flauto d'osso raro. Niente metallo.
- **Bronzo**: primo metallo — clang bronzo caldo, incudine, corno più pieno, pioggia di scintille.
- **Ferro**: acciaio freddo, balestra (scatto+corda), catene, pioggia e tuono lontani (meteo Ferro = fulmini potenziati: il tuono *annuncia* il bonus).
- **Feudale**: campana castello, archibugio primitivo (botto sporco, ricarica lunga), stendardi/vento, cenere ardente prima dell'Apex.
- **Mago (trasversale)**: runa ambra = shimmer acuto riconoscibile in ogni era; il cast cresce con la carta, non col volume.

Regola: il giocatore deve riconoscere l'era **a occhi chiusi in 3 secondi** (test di verifica sotto), senza nuovi loop musicali: cambiano SFX e ambience, la musica resta quella di Nicholas.

## Gerarchia di volumi e mix anti-saturazione

Priorità (dal più forte, in dB relativi al master): **1** danno subito dal Campione e telegrafi Apex (0) · **2** cuore/edificio critico, mutazione Horde DNA (−3) · **3** colpi del Campione, cast Mago (−6) · **4** morti Apex/Forziere/Forgiatura (−6, con ducking musica −4 dB per 1,5 s) · **5** bestie vicine, edifici colpiti (−12, con distanza) · **6** UI/Slot (−14) · **7** ambience/meteo (−24) · **8** musica (base −18, notte −24, Apex −12 con tamburi).

Anti-saturazione a ondata piena (800–1.500 nemici):
- **Budget voci**: max 24 voci SFX simultanee; oltre, ruba la più vecchia/più lontana (voice stealing per priorità, mai telegrafi/danno).
- **Aggregazione**: morti/colpi comuni oltre 30 m diventano un unico «rumore di mischia» filtrato, aggiornato 4 volte/s — niente mitragliatrice di sample.
- **Cooldown per tipo**: stesso SFX max ogni 60–90 ms, pitch ±5% e 3–5 varianti dai pack CC0 già in `raw/`.
- **Compressore/limiter** sul master (DynamicsCompressor) + loudness target: picchi −1 dBFS, SFX one-shot normalizzati ≈ −16 LUFS come da catalogo.
- **Ducking**: musica e ambience si abbassano sotto telegrafi, mutazione e danno subito; risalgono in 0,8 s.
- **Opzioni**: slider separati Musica / Effetti / Ambience + «audio ridotto» (niente aggregazione mischia, voci max 12) per PC deboli e per chi registra clip.

## Budget peso e sintesi WebAudio

Dentro audit peso (tetto duro 26 MiB, target ≤18 dopo Payload snello): **audio nuovo totale ≤0,35 MiB nel payload**.
- Preferire **sintesi WebAudio** (oscillatori, rumore filtrato, inviluppi): telegrafi, cast Mago, rarità Slot, battito cuore, tuono lontano, shimmer runa = **0 byte**.
- Sample nuovi solo dove la sintesi suona finta: archibugio, balestra, campana castello, coro patto — max 6 file, mono Opus/OGG ≤40 KB l'uno (≤0,24 MiB), CC0 verificata o registrati; registrare in `assets/ASSETS.md`.
- Loop meteo/ambience: riusare catalogo esistente (vento/pioggia/notte/grilli/falò), tagliati e ricompressi mono 32–48 kbps; niente loop stereo lunghi nel payload (la musica lunga vive fuori dal file, piano Payload snello).
- Decodifica lazy: sample era successiva decodificati al cambio era, mai tutti all'avvio.

## Ordine a piccoli passi (ogni passo: prova a orecchio Nicholas prima del successivo)

1. **Mix anti-saturazione** (budget voci, aggregazione, ducking, limiter, slider) — nessun asset nuovo, beneficio immediato a ondata piena.
2. **Telegrafi Apex + furia + danno/cuore** in sintesi — il pericolo si sente.
3. **Firme armi per era** con varianti esistenti + pitch/materiale via filtri; archibugio/balestra sample se ok.
4. **Mago** (cast/impatto/runa) in sintesi.
5. **Ambience giorno/notte + meteo per era** agganciati a Eventi/Meteo quando arrivano; eventi Reliquia/Patto con cue direzionali.
6. **Slot rarità/sigilli** e rifinitura loudness con ascolto comparato menu/partita/notte/Apex.

## Rischi

- Saturazione/stanchezza: mitigata da budget voci, aggregazione, cooldown; mai alzare tutto per «sentire di più».
- Telegrafo sonoro che rende il gioco troppo facile o, al contrario, cue persi nel mix: tarare con MANUAL TEST Nicholas (schivata a orecchio, senza guardare il telegrafo a terra).
- Stile incoerente tra sample di fonti diverse: normalizzazione LUFS + filtri per era, prove d'ascolto prima dell'integrazione.
- Peso: tetto 0,35 MiB sopra; se un sample non entra, sintesi o niente.
- Licenze: solo CC0 verificata (o CC-BY con attribuzione in crediti/ASSETS.md); coro tribale CC0 non trovato in catalogo — sintesi/registrazione propria, niente scorciatoie.

## Criteri di verifica

- **Test era a occhi chiusi**: Nicholas riconosce Pietra/Bronzo/Ferro/Feudale da 3 s di combattimento, 4/4.
- **Test telegrafo**: schivata Apex riuscita guidata dal solo cue sonoro in almeno 3 Apex su 4, senza guardare a terra.
- **Ondata piena**: 12/12 classica e Ciclo col robot, 0 errori; voci SFX mai sopra budget (contatore debug), nessun clipping (picchi ≤ −1 dBFS), FPS invariati sul PC di Nicholas.
- **Loudness**: menu, ondata 1, ondata piena, notte Ciclo, Apex — nessun salto fastidioso tra scene; musica mai sopra i telegrafi.
- **Peso**: delta payload misurato e dichiarato in IN-CORSO, dentro 0,35 MiB; avvio e auto-update invariati.
- **MANUAL TEST REQUIRED Nicholas**: ascolto con cuffie e casse, giudizio su firme era, telegrafi, stanchezza dopo una run intera.

## Cosa serve da Nicholas

Ok su: direzione (firme per era + telegrafi sonori), ordine dei passi (mix prima degli asset), tetto peso 0,35 MiB, eventuali sample nuovi (archibugio/balestra/campana/coro) prima di cercarli/scaricarli.

## Esito v0.18.1 (Claude, 14/12)

Passi 1–6 in sintesi WebAudio, **0 sample nuovi** (delta audio nel payload ≈ 0 byte di asset, solo codice). Archibugio, balestra, campana del castello e coro del Patto sono sintetizzati o derivati da `bell-01`/`fire-weapon-01`: se a orecchio suonano finti, il passo successivo è cercare sample CC0 con l'ok di Nicholas. Il battito parte sotto il 30% del Campione **o** del cuore del villaggio. Verifica a orecchio (test era a occhi chiusi, schivata guidata dal suono): MANUAL TEST REQUIRED.
