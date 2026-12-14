# Totem della Tribù — scena dipinta e Altare dei Trofei

**Data:** 14/12/2026 · **Autore:** Claude (aggiornato Luca 14/12) · **Stato:** **APPROVATA DA NICHOLAS (Prova B rifinita + Layout Reliquia)**, asset finali su `main` pronti per l'integrazione in `src/index.html`.

## Cosa ha detto Nicholas (playtest v0.16.0)

- Il pannello del Totem della Tribù è troppo basilare: vuole una scena sua, molto più bella da vedere.
- I Trofei 3D sono caotici: si mischiano con gli altri oggetti del villaggio, che a loro volta non si leggono ancora bene.
- Il resto va bene.

## 1. Altare dei Trofei (v0.16.1) → Santuario (v0.16.2) → Grotta degli Antenati (v0.16.3, già fatto)

**Aggiornamento v0.16.3** (Nicholas: «non al centro, fa confusione; più in là del villaggio, come una caverna»): Totem e Trofei fuori dal villaggio, a nord-ovest, all'imbocco di una grotta di roccia rivolta verso il Falò, con un sentiero di pietre.

**Aggiornamento v0.16.2** (Nicholas: «vorrei che fosse una parte della mappa ma bella visibile»): l'altare diventa il **Santuario della Tribù**, un luogo fisso dietro il Falò (0, −8,8), sempre presente anche vuoto. Ha piattaforma a gradoni, cerchio di menhir, due bracieri accesi e un Totem più grande con testa intagliata, braccia e cresta di zanne; gli occhi del Totem si accendono con le vittorie. Non ci si costruisce sopra. Il testo sotto descrive la v0.16.1.


**Cosa cambia per il giocatore:**
- Trofei e Totem non sono più sparsi attorno al Falò.
- Stanno tutti su un **altare di pietra ottagonale** a nord-est del Falò, con un alone caldo a terra.
- Il Totem è in fondo all'altare; i 4 Trofei stanno davanti, ciascuno sul suo piedistallo, con un piccolo bagliore quando è guadagnato.
- I piedistalli vuoti restano visibili: si capisce subito che ne mancano.
- L'altare compare con il primo Trofeo o la prima vittoria.

**Perché è meglio:** un solo gruppo con un bordo chiaro si legge come «la collezione della tribù» e non si confonde con steccati, pali e legna.

**Cosa rischia:**
- Un edificio piazzato sopra l'altare si sovrappone visivamente, perché l'altare non ha collisione: è voluto, per non bloccare percorsi e costruzione.
- Gli abitanti possono attraversarlo.

**Verifica:** screenshot di giorno e di notte nel Ciclo, 0 errori, robot completo. **MANUAL TEST REQUIRED:** leggibilità sul PC di Nicholas.

## 2. Pannello del Totem come scena dipinta (dopo le prove di Codex)

**Cosa cambia per il giocatore:** il pannello non è più un riquadro con liste. Diventa il quadro di Codex a tutto schermo, con gli elementi appoggiati nei punti fissi del dipinto:

- **Titolo:** «Il Totem della Tribù» inciso, nella fascia alta del cielo.
- **Zanne Trofeo:** una targa d'osso in alto a destra, con il numero inciso.
- **Trofei:** i 4 Trofei dipinti di Codex (già in repo) sui piedistalli. Quelli guadagnati sono accesi dal fuoco; quelli mancanti sono una sagoma scura, e al passaggio del mouse compare «Abbatti il Lupo di Pietra».
- **Totem:** le 12 scanalature dipinte. Quelle guadagnate (una per vittoria) si accendono d'ambra; i Patti mantenuti diventano piccoli sigilli di ceralacca sul fusto.
- **Origini:** 4 targhe di materiale sulla fascia scura in basso, coi materiali HUD Reliquia già nel gioco (osso, bronzo, ferro, pietra) e le icone Origine di Codex quando la serie della PR #16 sarà approvata.
  - Selezionata: bordo di brace.
  - Bloccata: costo inciso e sagoma spenta.
- **Patti:** 5 sigilli di ceralacca più «Nessun patto». La regola compare al passaggio del mouse o alla selezione; quelli mantenuti hanno il titolo inciso.
- **Pulsanti:** «Gioca ▸» come grande targa di brace; «Indietro» piccolo.
- Tutto senza scorrere a 1366 × 768 e a 1920 × 1080.

**Perché è meglio:** è un luogo del mondo dipinto come le carte, non un modulo. Ogni vittoria si vede come un anello acceso; ogni Trofeo come un oggetto prezioso su un piedistallo.

**Cosa rischia:**
- **Peso:** +≤250 KB per il dipinto. Il payload è a 23,19 MiB, il tetto è 26 MiB.
- **Leggibilità del testo sopra il dipinto:** la fascia bassa deve restare quieta, come chiede la richiesta.
- **Finestre strette:** il quadro si ritaglia ai lati e gli elementi restano agganciati alle percentuali del dipinto.

**Verifica:** screenshot a 1920 × 1080 e 1366 × 768 con 0, 2 e 4 Trofei, con 0, 5 e 12 anelli, con le Origini bloccate e sbloccate. Poi robot di collaudo. **MANUAL TEST REQUIRED:** prima impressione di Nicholas.

**Fino ad allora** resta il pannello attuale della v0.16.0.

## 3. Asset finale e specifica di layout approvati da Nicholas (14/12)

Nicholas ha scelto la **Prova B (fuoco caldo + luna fredda)** con due migliorie esplicite ora approvate nell'anteprima `assets/keyart/scena-totem-anteprima.webp`:
1. **Trofei incassati nella scena (zero effetto sticker):** lo sfondo finale `assets/keyart/scena-totem@game.webp` (1920 × 1080 WebP, **78,7 KB**, oltre 3× sotto il tetto di 250 KB) sostituisce i mattoni piatti con **4 nicchie in pietra scolpita affondate nel terreno** e collegate da una terrazza curva.
2. **Banner e plancia in vero stile gioco Reliquia** (peso extra UI ≈ 0 KB, usa solo asset già incorporati nel gioco).

### Coordinate esatte sullo sfondo (`object-fit: cover; object-position: center` su 16:9)

| Elemento | Posizione (% del quadro) | Note di integrazione |
|---|---|---|
| **12 anelli accesi sul Totem** | `left: 50%`, `top: 23.8%`, `width: 5.0%`, `height: 32.5%` | `flex-direction: column; justify-content: space-between`; accendi dal basso verso l'alto i ring vinti con gradiente ambra caldo + `mix-blend-mode: screen` |
| **Sigilli Patti vinti sul Totem** | `left: 50%`, `top: 56.2%` | piccoli sigilli di ceralacca scura (11 px) alla base del fusto |
| **Nicchia 1 · Lupo di Pietra** | `left: 21.7%`, `top: 52.4%`, `width: 9.5%` | `transform: translate(-50%,-50%)`, aspect 1:1 |
| **Nicchia 2 · Toro di Bronzo** | `left: 37.6%`, `top: 48.2%`, `width: 9.1%` | `transform: translate(-50%,-50%)`, aspect 1:1 |
| **Nicchia 3 · Cinghiale di Ferro** | `left: 62.4%`, `top: 48.2%`, `width: 9.1%` | `transform: translate(-50%,-50%)`, aspect 1:1 |
| **Nicchia 4 · Cavaliere Nero** | `left: 78.3%`, `top: 52.4%`, `width: 9.5%` | `transform: translate(-50%,-50%)`, aspect 1:1 |

### Ricetta CSS per incassare davvero ogni Trofeo nella nicchia

- **Fondo nicchia + ombra di contatto:** ellisse radiale scura sotto la base (`rgba(5,3,2,0.94)` + blur 3 px) e leggera ombra d'alcova dietro al trofeo (`rgba(8,6,5,0.62)`).
- **Armonizzazione luce notturna + bordo anteriore:** sul trofeo `filter: brightness(0.93) contrast(1.06) drop-shadow(0 6px 7px rgba(6,4,3,0.92)) drop-shadow(0 -2px 6px rgba(135,175,220,0.22))` e maschera morbida in basso (`mask-image: linear-gradient(180deg, #000 0%, #000 84%, rgba(0,0,0,0.55) 95%, rgba(0,0,0,0.08) 100%)`), più bagliore caldo radiale del falò (`mix-blend-mode: screen`) sul terzo inferiore e sottile bordo scuro anteriore in pietra.
- **Stato non ancora domato (bloccato):** `filter: grayscale(0.92) brightness(0.28) contrast(1.18)` + `opacity: 0.62`, così appare come bassorilievo scuro incavato nella pietra; targa incisa sotto la nicchia (`«Cavaliere Nero · Non domato»` + tooltip su hover).

### Layout Reliquia approvato (riferimento visivo: `assets/keyart/scena-totem-anteprima.webp`)

- **Fascia alta (`top: 1.1%`):**
  - Sinistra: targa pietra (`hud-pietra@game.webp`) con stemma (`assets/brand/stemma-128.webp`) + `Anelli accesi · X / 12 Vittorie`.
  - Centro: banner scolpito in bronzo/pietra (`hud-bronzo@game.webp`), punte romboidali laterali, linea di brace inferiore, titolo serif `IL TOTEM DELLA TRIBÙ` + sottotitolo *«Santuario delle Eredità · Scegli Origine e Patto»*, con respiro pulito sopra le corna del Totem.
  - Destra: targa reliquia bronzo con castone circolare (`trofeo-lupo-pietra@game.webp`) + contatore `ZANNE TROFEO`.
- **Plancia inferiore (`bottom: 2.4%`, zero scroll a 1366×768 e 1920×1080):**
  - Cornice scolpita `hud-pietra@game.webp` con 4 rivetti di bronzo agli angoli.
  - **Riga 1 (4 Targhe Origine):** ciascuna usa un materiale HUD (`hud-pietra`, `hud-bronzo`, `hud-ferro`, `hud-feudale`), castone circolare incassato con icona reale (`menu/daily.webp`, `icons/origine-cacciatore@game.webp`, `icons/origine-fabbro@game.webp`, `icons/origine-sciamano@game.webp`), etichetta stato (`BASE` / `ATTIVA` con bordo brace / `SBLOCCATA` / costo Zanne con mini-zanna) e riassunto su una riga (prezzo in rosso tenue).
  - **Riga 2 (Patti + Azioni):** icona `icons/evento-altare@game.webp` + 6 sigilli/medaglioni (`Nessuno`, `Fame ×1,5`, `Sangue ×1,5`, `Mura Nude ×2`, `Luna Rossa ×2`, `Silenzio ×1,5`), Patto attivo acceso in ceralacca cremisi con regola esplicita sotto; a destra `INDIETRO` in pietra scura e `GIOCA ▸` forgiato in bronzo/brace luminoso.
