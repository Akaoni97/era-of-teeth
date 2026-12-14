# Payload snello — specifica tecnica (musica esterna + gzip update)

**Data:** 14/12/2026 · **Autore:** Bubu · **Stato:** APPROVATA da Nicholas il 14/12/2026 · implementazione Claude in `v0.18.0 «Payload Snello»` (parti A + B + C3; C1, C2 e C4 restano fuori per non toccare arte e audio approvati)
**Base:** live v0.15.0 «I Signori dell'Orda e le Forgiature» (`update/version.json`: 24.177.306 byte = 23,06 MiB).
**Prerequisito:** da eseguire **prima** del Campione 4 ere (v0.18.0), così outfit/modelli entrano nel margine liberato.
**Riferimento numeri:** `docs/proposte/2026-12-14-budget-peso-payload.md` (audit v0.14.0, ripartizione esatta).
**Vincolo:** `src/index.html` resta sorgente unico; questa specifica non tocca codice, lo descrive per Claude (v0.16.0 in corso su src, zero conflitto).

## Obiettivo in numeri

| Voce | Oggi (v0.15.0) | Target | Come |
|---|---:|---:|---|
| Payload `index.html` | 23,06 MiB | **≤18 MiB** (stretch 17) | musica fuori (−5,80) + pulizie (−1,0/1,6) |
| Download auto-update | 23,06 MiB grezzi | **≤12,5 MiB** | gzip del payload senza musica (~17 MiB → ~12,3 stimati) |
| Musica | 5,80 MiB nel file, parse a ogni avvio | file separati, scaricati **una volta**, poi cache | `update/assets/` versionati + hash |
| Margine modelli futuri | tetto duro 26 MiB, liberi ~2,9 | liberi **~8 MiB** sotto tetto | Campione 4 ere ≤0,90 + edifici ≤2,0 entrano larghi |

Regola invariata: tetto duro **26 MiB**; sopra 24 MiB `publish-update.mjs` avvisa, sopra 26 blocca salvo ok Nicholas.

## A. Musica fuori dal file HTML (−5,80 MiB)

### Architettura

1. **Asset separati versionati in repo:**
   - `update/assets/music-menu-v1.ogg` («The Sleeping Bastion»)
   - `update/assets/music-game-v1.ogg` («Weight of the Fallen Realm»)
   - Nome con versione nel file: mai sovrascrivere un asset pubblicato; traccia nuova = `v2`, il vecchio resta finché il manifest non lo referenzia più (cache vecchie non si rompono).
2. **Manifest esteso** (`update/version.json`, retrocompatibile — campi nuovi ignorati dagli updater vecchi):
   ```json
   "assets": {
     "musicMenu": { "url": "https://raw.githubusercontent.com/akaoni97/era-of-teeth/main/update/assets/music-menu-v1.ogg", "sha256": "…", "size": 0 },
     "musicGame": { "url": "https://raw.githubusercontent.com/akaoni97/era-of-teeth/main/update/assets/music-game-v1.ogg", "sha256": "…", "size": 0 }
   }
   ```
   `tools/publish-update.mjs` calcola sha256/size degli asset presenti e li scrive nel manifest; se gli asset non cambiano, URL/hash restano identici release dopo release.
3. **Loader nel gioco** (sostituisce i blocchi `#menuTrackOgg` / `#gameTrackOgg` data-URI):
   - Ordine di risoluzione per ciascuna traccia: **(1)** cache locale → **(2)** fetch dall'URL manifest (o URL noto incorporato come costante, per il sito che non legge il manifest) → **(3)** fallback WebAudio procedurale immediato.
   - Il fallback parte **subito** al primo clic (come oggi: musica procedurale adattiva già presente nel modulo `Music`); quando la traccia vera è pronta, crossfade morbido (1,5–2 s) verso la traccia, senza buco né doppia musica. Se il fetch fallisce o è lento (>8 s), resta il procedurale per la sessione e si riprova alla prossima.
   - Mai bloccare menù/intro/partita in attesa della musica: il gioco è giocabile al 100% senza tracce.
4. **Cache locale per superficie:**
   - **App Electron (.exe):** l'updater scarica gli asset mancanti nella cartella dati app (`assets/` accanto a `index.html` aggiornato), verifica sha256 prima di usarli; il gioco li legge via percorso relativo/`file://`. **Offline totale dopo il primo download**: avvio senza rete = tracce da disco. Primo avvio offline (zip appena estratto, mai connesso): fallback procedurale, nessun errore visibile oltre l'indicatore discreto esistente.
     - Nello zip Windows le due tracce possono viaggiare già incluse (zip +~4,4 MiB binari, senza base64): primo avvio offline con musica vera. Consigliato.
   - **Sito Muse (incorporato):** fetch HTTPS da `raw.githubusercontent.com` (CORS `*` verificato su raw) + **Cache Storage API** (`caches.open('eot-assets-v1')`) o HTTP cache del browser; chiave = URL versionato, quindi cache-first senza invalidazione. Se Cache Storage non è disponibile nell'iframe, degrada a HTTP cache; se anche il fetch è bloccato, fallback procedurale.
   - **File singolo aperto da disco (doppio clic):** fetch `file://` non affidabile → fallback procedurale immediato, nessun tentativo rumoroso in console oltre un warning unico.
5. **Integrità:** sha256 verificato su download Electron (come già fa l'updater per il payload); nel browser verifica opzionale via `crypto.subtle` solo se il costo è trascurabile — l'URL versionato su raw GitHub è già la garanzia pratica. Hash mismatch = scarta, fallback, ritenta alla prossima sessione (mai loop di retry).

### Rischi e mitigazioni

| Rischio | Mitigazione |
|---|---|
| Offline primo avvio | fallback procedurale immediato; tracce nello zip .exe |
| CORS sito/iframe | raw.githubusercontent serve `Access-Control-Allow-Origin: *`; testare nell'incorporato Muse prima della release, non solo standalone |
| Cache stantia | URL versionati immutabili (`-v1`, `-v2`): nessuna invalidazione da gestire |
| Doppia musica / buco audio | crossfade unico gestito dal modulo `Music`, stato `mode` già esistente; un solo percorso di start/stop |
| Updater vecchi (≤v0.15.0) | manifest retrocompatibile: campi `assets` aggiuntivi ignorati; il payload nuovo deve funzionare anche se l'updater non scarica gli asset (fetch dal gioco o fallback) |
| Repo che cresce | asset binari ~4,4 MiB una tantum; versioni nuove rare (solo cambio traccia) |

## B. Download auto-update compresso (−29% circa)

1. `publish-update.mjs` produce anche `update/payload/index.html.gz` (gzip -9) e aggiunge al manifest, dentro `files.index`: `gzUrl`, `gzSha256`, `gzSize` (campi additivi, retrocompatibili).
2. Updater Electron: se `gzUrl` presente, scarica il `.gz`, decomprime in memoria (`zlib.gunzip`), verifica **sha256 del decompresso** contro `files.index.sha256` esistente, poi sostituisce con backup `.bak` come oggi. Qualsiasi errore → ripiega sul download grezzo attuale. Updater vecchi ignorano i campi e scaricano il grezzo: nessuna rottura.
3. Stima: payload senza musica ~17,2 MiB → gzip ~12,3 MiB (rapporto −29% misurato sull'intero file in audit; da rimisurare sul file snello). Ogni aggiornamento futuro risparmia ~5 MiB di download.
4. A regime (non ora): pacchetti asset versionati anche per carte/modelli; il core scenderebbe sotto 2 MiB. Fuori scope di questa specifica: prima musica+gzip, misurare, poi decidere.

## C. Pulizie mirate (−1,0/1,6 MiB stimati, prove visive prima)

In ordine, ciascuna con confronto a dimensione reale e ok Nicholas dove tocca l'immagine:

1. **Intro 28 strati (2,40 MiB):** strati `medio` a 1600 px di larghezza (intro breve e in movimento) e/o lazy-load quadri 2–7 dopo il primo quadro. Stima −0,5/0,7 MiB. Chi salta l'intro non paga il parse completo.
2. **SFX (2,36 MiB):** loop ambiente/guerra in Opus mono 48–64 kbps, taglio code silenziose; one-shot intatti. Stima −0,4/0,6 MiB. Ascolto comparativo prima/dopo (MANUAL TEST Nicholas).
3. **Texture duplicate (CSS 1,05 + 3D 1,24 MiB):** legno/pietra da una sola sorgente incorporata riusata da CSS e Three.js. Stima −0,4/0,6 MiB, zero cambio visivo se la sorgente è la stessa.
4. **Carte (4,25 MiB):** ricompressione WebP q70–75 solo dopo prova visiva Slot/Codex a dimensione reale. Stima −0,6/0,8 MiB. Ultima, perché tocca l'arte approvata.

Somma prudente A+C1+C2: 23,06 − 5,80 − 0,5 − 0,4 ≈ **16,4 MiB**; anche con stime dimezzate si resta **sotto 18 MiB**. C3/C4 sono margine extra, non servono al target.

## Sequenza consigliata (un passo per release, verificabile)

1. **v0.17.0 «Payload Snello»**: musica esterna + manifest assets + fallback/crossfade + tracce nello zip .exe. Misura: payload ≤17,5 MiB.
2. **Stessa o successiva**: gzip update + updater con ripiego grezzo. Misura: download ≤12,5 MiB.
3. **Pulizie C1+C2** (intro/SFX) con prove. Misura: payload ≤17 MiB stabili.
4. Solo dopo: **Campione 4 ere v0.18.0** dentro il margine (outfit ≤180 KB/era, totale ≤0,90 MiB da audit).

## Criteri di verifica (tutti, prima di dichiarare fatto)

- **Numeri:** peso payload e `.gz` stampati da `publish-update.mjs`; manifest coerente (size/sha256 payload, gz, asset); delta per categoria rispetto all'audit.
- **Robot:** run classica + Ciclo intere senza errori, con musica vera, con fallback forzato (fetch bloccato) e con cache già calda.
- **Superfici:** app .exe online (primo download asset), app .exe **offline** dopo cache e da zip fresco, sito Muse incorporato (fetch+CORS reali), file singolo da disco (fallback pulito).
- **Audio:** nessun buco/doppia traccia al crossfade menù↔partita, volume/muto rispettati, indicatore menù coerente.
- **MANUAL TEST REQUIRED Nicholas:** tempi avvio a freddo e auto-update su connessione reale, qualità SFX ricompressi, fluidità intro alleggerita.
- **Rollback:** payload precedente resta scaricabile; se la musica esterna dà problemi, una release che rimette i data-URI ripristina tutto senza toccare gli asset in repo.

## Esito v0.18.0 (Claude, 14/12)

| Voce | Prima (v0.17.2) | Dopo (v0.18.0) |
|---|---:|---:|
| Payload `index.html` | 23,63 MiB | **17,75 MiB** |
| Download auto-update (`.gz`) | 23,63 MiB | **12,25 MiB** |
| Musica | nel file, decodificata a ogni avvio | `update/assets/*-v1.ogg`, scaricata una volta, poi cache |

- **A** fatta come da specifica. Differenza: un file aperto da disco in un browser non prova la rete (solo procedurale, nessun errore in console); il sito e l'app sì.
- **B** fatta: `.gz` + campi additivi; il tool verifica che il `.gz` si decomprima nel payload identico.
- **C3**: nessun vero duplicato tra le texture CSS e quelle 3D (immagini diverse al confronto pixel): non unificato. Tolte le texture della vecchia prova carte legno/pietra (−92 KB, zero cambio visivo).
- **C1, C2, C4** non toccate (arte e audio approvati).
