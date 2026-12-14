# Budget peso payload — audit v0.14.0 e piano tetto

**Data:** 14/12/2026 · **Autore:** Bubu · **Stato:** proposta per Nicholas/Claude/OpenBot
**Base misurata:** main v0.14.0 «L'HUD Reliquia», `update/version.json` size **24.120.763 byte = 23,00 MiB** (24,12 MB decimali), sha256 `38e67b37…`. `src/index.html` e `update/payload/index.html` identici in peso. Sola lettura: nessun codice toccato.

## Ripartizione esatta (byte nel file, base64 incluso)

| Categoria | Elementi | Byte | MiB | % |
|---|---:|---:|---:|---:|
| Musica (menu + partita) | 2 | 6.078.138 | 5,80 | 25,2% |
| Carte, illustrazioni | 100 | 4.458.056 | 4,25 | 18,5% |
| Modelli 3D (`qmodelsJson`: Campione, orda, UAL) | 14 | 2.857.973 | 2,73 | 11,8% |
| Intro, strati quadri | 28 | 2.521.256 | 2,40 | 10,5% |
| Effetti sonori | 40 | 2.475.452 | 2,36 | 10,3% |
| Texture 3D/terreno | 11 | 1.304.269 | 1,24 | 5,4% |
| Three.js incorporato | 1 | 1.153.971 | 1,10 | 4,8% |
| Texture CSS/materiali | 14 | 1.098.254 | 1,05 | 4,6% |
| Codice HTML/CSS/JS/testi | — | 872.809 | 0,83 | 3,6% |
| Key art menù (landscape+portrait) | 2 | 776.614 | 0,74 | 3,2% |
| Cornici Reliquia | 4 | 213.644 | 0,20 | 0,9% |
| Stemma | 2 | 138.324 | 0,13 | 0,6% |
| Icone menù | 7 | 66.609 | 0,06 | 0,3% |
| Immagine mutazione | 1 | 52.439 | 0,05 | 0,2% |
| Materiali HUD Reliquia | 4 | 42.148 | 0,04 | 0,2% |
| Favicon | 1 | 10.807 | 0,01 | 0,0% |
| **Totale** |  | **24.120.763** | **23,00** | **100%** |

Letture chiave:

- **Audio totale 8,16 MiB (35,5%)**: è la prima voce, più di carte+intro. Le due tracce musicali da sole sono un quarto del file.
- Modelli 3D: il singolo più pesante è `bear` 0,64 MiB; Campione `hero+peasant+ranger+ual` ≈ 0,80 MiB. L'orda bestiale è già efficiente.
- Carte: media **44,6 KB** ciascuna nel file, sopra il tetto di consegna ≤40 KB (AGENTS.md) per effetto base64 (+33%): il binario medio è ~33 KB, conforme; il costo nel payload è il base64.
- Cornici+HUD insieme: 0,24 MiB. La Reliquia è quasi gratis: non è lì il problema.
- **Base64 ovunque = +33%** su ogni asset binario. Compressione gzip-9 dell'intero file: **17,15 MB** (−29%): è il peso reale di download se il canale servisse gzip; oggi l'auto-update scarica il file grezzo da raw.githubusercontent.

## Tetto proposto

1. **Tetto duro payload: 26 MiB** fino al lancio 2027. Oltre, si scarica/si esternalizza prima di aggiungere.
2. **Obiettivo di rientro: ≤22 MiB** con le sole ottimizzazioni sotto, così Campione 4 ere + edifici entrano senza superare il tetto.
3. **Budget per nuovo asset incorporato** (misurato nel file, base64 incluso):
   - outfit Campione per era: ≤180 KB ciascuno (4 ere + mago ≤0,90 MiB), rig/UAL riusati, accessori firma ≤150 KB totali;
   - edificio Sketchfab: ≤250 KB ciascuno (decimazione, texture ≤512² WebP, geometria compressa), massimo 8 edifici nuovi ≤2,0 MiB, istanziati in scena;
   - carta nuova/sostituta: ≤40 KB binari (regola esistente), intro/strati e key art: nessuna aggiunta senza rimozione equivalente;
   - audio nuovo: solo sostituzioni, nessun loop aggiuntivo incorporato.

## Piano concreto (in ordine di resa)

1. **Musica fuori dal percorso critico (−5,80 MiB all'avvio, la mossa decisiva).** Tracce come file separati versionati (`update/assets/music-*.ogg`) scaricati una volta e in cache (Electron: cartella app; sito: HTTP cache), con fallback procedurale già presente se mancano. L'auto-update del codice scende a ~17 MiB e le tracce si riscaricano solo se cambiano. In alternativa Opus 96 kbps: dimezza circa, ma resta nel file.
2. **Download compresso/delta per l'auto-update.** Pubblicare anche `index.html.gz` (17,15 MB oggi) e farlo scaricare all'updater Electron con verifica sha256 del decompresso: −29% a ogni aggiornamento senza toccare il gioco. A regime: pacchetti asset versionati (musica, carte, modelli) aggiornati solo quando cambiano; il core resta <2 MiB.
3. **Carte (−0,6/0,8 MiB stimati).** Ricomprimere le 100 a qualità WebP tarata sulla dimensione reale in Slot/Codex (400×300, provare q70–75 e confronto visivo a dimensione reale prima, ok Nicholas): obiettivo media ≤36 KB nel file.
4. **Intro (−0,5/0,7 MiB stimati).** Gli strati `medio` pesano 0,13–0,25 MiB l'uno: ridurli a 1600 px di larghezza (l'intro è breve e in movimento) o caricare i quadri 2–7 in lazy dopo il primo quadro. L'intro breve già esiste: chi salta non dovrebbe pagare 2,40 MiB di parse.
5. **Texture deduplicate (−0,4/0,6 MiB stimati).** Legno/pietra esistono sia come texture CSS sia come `mat_*` 3D: una sola sorgente incorporata, riusata da CSS e Three.js. Key art portrait (0,40 MiB) solo su schermi verticali: lazy o esterna.
6. **SFX (−0,4/0,6 MiB stimati).** I loop ambiente/guerra sono le voci grosse (0,15–0,34 MiB): Opus mono 48–64 kbps e taglio delle code silenziose; gli one-shot restano.
7. **Modelli nuovi con pipeline obbligatoria.** Ogni GLB Sketchfab/Quaternius entra solo dopo: decimazione a budget triangoli, texture atlas ≤512² WebP, compressione geometria (Draco/meshopt) + gzip + base64, misura finale nel file registrata in `assets/ASSETS.md`. Niente modelli grezzi da Sketchfab nel payload (il cavernicolo valutato il 13/12 era 144 MB: è l'esempio di cosa il budget vieta).
8. **Lazy decode.** Carte, modelli d'era e strati intro decodificati al bisogno (era corrente + prossima), non tutti all'avvio: il peso resta ma avvio e memoria calano; misura con FPS/tempo al menù prima/dopo sul PC di Nicholas (MANUAL TEST REQUIRED).

## Verifica

- Ogni release: `tools/publish-update.mjs` dovrebbe stampare peso totale e delta per categoria (script di audit riusabile da questa analisi) e avvisare sopra 24 MiB, bloccare sopra 26 MiB salvo ok Nicholas.
- Tempi da misurare sul PC di Nicholas: avvio a freddo al menù, download auto-update su connessione reale, prima Slot. Senza queste misure il tetto resta stimato, non provato.
