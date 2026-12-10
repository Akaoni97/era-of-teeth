# Aggiornamenti automatici — ERA OF TEETH

L'app PC si aggiorna da sola: a ogni avvio (e ogni 30 minuti) controlla
`update/version.json` in questa repo. Se c'è una versione più nuova, mostra
"È disponibile la versione X", scarica il payload del gioco (pochi MB),
verifica la firma SHA-256, sostituisce i file e chiede il riavvio.
Se sei offline, il gioco parte normale e riprova al prossimo avvio.

## Attivazione (una volta sola)
1. Crea la repo pubblica GitHub `era-of-teeth` e carica questa cartella.
2. Nell'app installata, apri `resources/app/config.json` e sostituisci
   `akaoni97` con il tuo username GitHub (oppure chiedi a Bubu di
   ricostruire l'app con l'URL già impostato).

## Pubblicare un aggiornamento
```bash
node tools/publish-update.mjs --version 0.3.0 --notes "Cosa cambia in questa versione" --html percorso/era-of-teeth.html --owner akaoni97
git add update/
git commit -m "Release v0.3.0"
git push
```
Da quel momento, ogni giocatore che avvia ERA OF TEETH riceve l'aggiornamento.
Niente più zip da riscaricare a mano.

## Sicurezza
- Il payload viene accettato solo se lo SHA-256 combacia con quello nel manifest.
- Prima della sostituzione viene salvata una copia `index.html.bak`.
- Il manifest deve stare su HTTPS (GitHub raw lo è).
