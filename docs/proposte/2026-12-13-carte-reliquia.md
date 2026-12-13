# Carte Reliquia — cornice materiale per era

**Stato: APPROVATA da Nicholas il 13/12/2026** («Reliquia: cornice materiale per era»).
Giudizio suo: le illustrazioni dipinte vanno bene, è il **layout esterno** delle carte a sembrare cartoon (angoli arrotondati, cornici piatte e chiare, badge colorati, colori pastello) e a stonare con key art, stemma e menù premium.
**Ruoli:** Codex dipinge le cornici (richiesta 006, `docs/richieste/codex-006-cornici-carte.md`), Claude fa layout e integrazione in `src/index.html`. Bubu non tocca il codice in questo giro.

## Cosa cambia per il giocatore

La carta smette di essere una card da UI e diventa un **oggetto del mondo**: una reliquia che il villaggio si tramanda, e la cui cornice evolve con l'era in cui la scopri.

- **Via:** angoli tondi, cornici piatte e chiare, badge colorati tondi, pastello, ombre morbide da app mobile.
- **Cornice materiale per era** (stessa carta, cornice diversa a seconda dell'era):
  - **Pietra:** osso e cuoio cucito, legature grezze, bordi irregolari.
  - **Bronzo:** bronzo inciso, patina verde acqua nelle incisioni.
  - **Ferro:** ferro battuto scuro, rivetti, graffi da forgia.
  - **Feudale:** pietra da castello, sigillo in ceralacca rossa stendardo.
- **Illustrazione incassata** nella cornice come pittura su tavola, con ombra interna profonda (non appoggiata sopra).
- **Nome inciso** in Cinzel (come menù e sito), non stampato.
- **Testo effetto su pergamena scura**, leggibile, numeri prima→dopo evidenti.
- **Rarità = materiale e bagliore:** comune cornice opaca, rara incisioni più ricche, epica bagliore ambra vivo ai bordi. Niente stelle/badge colorati.
- **Contromossa = sigillo di zanna** impresso sulla cornice (coerente con stemma e Horde DNA), non un'etichetta.
- **Ombre profonde, texture materica vera** (riuso texture dipinte Codex già in repo dove possibile).
- La **stessa carta scoperta in ere diverse cambia cornice**: la progressione si vede nell'oggetto, non solo nei numeri.

## Perché è meglio

- Coerenza visiva totale: carta, menù premium, stemma, intro dipinta e key art parlano la stessa lingua materica e matura (legge di design: niente cartoon).
- La cornice per era rende leggibile a colpo d'occhio **quando** hai scoperto la carta e quanto è preziosa, senza badge.
- Nello slot la scelta tra 3 carte diventa un momento «reliquia», non un menu di upgrade: è il gancio da clip (flip della carta con cornice che brilla).

## Cosa rischia di rompere

- **Leggibilità:** texture e incisioni possono mangiare nome/testo. Mitigazione: pergamena scura piatta per il testo, contrasto verificato a dimensione reale dello slot.
- **Peso payload:** 4 cornici dipinte + varianti rarità devono restare leggere (WebP, riuso tra carte della stessa era, niente cornice unica per carta).
- **Codex mini-carte e Carta Civiltà:** stesso sistema a dimensione piccola; la cornice deve reggere ridotta senza diventare rumore.
- **Zona sicura illustrazione:** l'etichetta «Nuova scoperta / Lv 1 → 2» in basso a destra va ripensata come sigillo, senza coprire il soggetto.

## Come si verifica

1. **Prove prima (regola repo):** 3 carte di prova — una Pietra, una Bronzo, una Feudale — con illustrazioni esistenti incassate nelle nuove cornici. **Ok di Nicholas prima** di estendere a Ferro, rarità e serie completa.
2. Screenshot slot a **dimensione reale** (3 carte affiancate, 1920×1080 e 1366×768) e Codex mini: nome/testo leggibili, rarità distinta senza badge, contromossa riconoscibile.
3. Verifica automatica avvio/slot senza errori; **MANUAL TEST REQUIRED**: giudizio Nicholas sul suo PC (slot in run vera e alba del Ciclo Ancestrale).

## Note

- Le illustrazioni esistenti (53+ integrate) **non si rifanno**: cambia solo il contenitore.
- Priorità: dopo le collisioni vere (Claude al lavoro) e in parallelo alle prove orda bestiale (Codex 005) — aree diverse, nessun conflitto di file.
