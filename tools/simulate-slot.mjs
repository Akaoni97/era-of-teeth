// ERA OF TEETH — simulatore della Slot delle Scoperte (v0.8.0) sui dati veri di content/cards.json.
// Replica genOffers()/slotPool()/weightedCard() del gioco e confronta varianti proposte.
// Uso: node tools/simulate-slot.mjs [--runs 20000] [--spins 1] [--seed 42]
// Simula SOLO la slot (cosa viene offerto). Non simula combattimento, vittoria o FPS.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? Number(process.argv[i + 1]) : d; };
const RUNS = arg('runs', 20000), SPINS = arg('spins', 1), SEED = arg('seed', 42);
const CARDS = JSON.parse(fs.readFileSync(path.join(root, 'content/cards.json'), 'utf8')).cards;
const MUTS = JSON.parse(fs.readFileSync(path.join(root, 'content/horde-dna.json'), 'utf8')).mutations;
const byId = Object.fromEntries(CARDS.map(c => [c.id, c]));
const CATS = ['edifici', 'armi', 'magie', 'alleati', 'potenziamenti'];
const RAR_W = { comune: 55, rara: 30, epica: 11, leggendaria: 4 }; // come nel gioco

let s = SEED >>> 0; // RNG deterministico (mulberry32)
const rng = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const pick = a => a[Math.floor(rng() * a.length)];

// Varianti: ogni flag è una proposta indipendente (vedi docs/proposte/).
const VARIANTS = {
  'v0.8.0 attuale': {},
  'A · Scintilla garantita': { guaranteeSpark: true },
  'B · peso per era': { eraWeight: true },
  'C · contromosse senza fuoco sotto Cenere': { noFireUnderAsh: true },
  "D · una carta dell'era in ogni giro": { eraSlot: true },
  'A+B+C insieme': { guaranteeSpark: true, eraWeight: true, noFireUnderAsh: true },
  'A+C+D insieme': { guaranteeSpark: true, noFireUnderAsh: true, eraSlot: true }
};

function slotPool(era, mage) {
  return CARDS.filter(c => c.era_index <= era && !(c.rarity === 'leggendaria' && era < 2) &&
    !(c.category === 'magie' && !mage && c.id !== 'scintillaArcana') && !(['incantatore', 'torreMago'].includes(c.id) && !mage));
}
function weight(c, era, mage, v) {
  let w = RAR_W[c.rarity] || 30;
  if (c.id === 'scintillaArcana' && !mage) w *= 4;
  if (v.eraWeight) { if (c.era_index === era) w *= 3; else if (era - c.era_index >= 2) w *= 0.5; }
  return w;
}
function weightedCard(pool, exclude, cat, rareOnly, era, mage, v) {
  let cand = pool.filter(c => !exclude.includes(c.id) && (!cat || c.category === cat) && (!rareOnly || c.rarity !== 'comune'));
  if (!cand.length) cand = pool.filter(c => !exclude.includes(c.id) && (!rareOnly || c.rarity !== 'comune'));
  if (!cand.length) cand = pool.filter(c => !exclude.includes(c.id));
  if (!cand.length) return null;
  const ws = cand.map(c => weight(c, era, mage, v)); let r = rng() * ws.reduce((a, b) => a + b, 0);
  for (let i = 0; i < cand.length; i++) { r -= ws[i]; if (r < 0) return cand[i]; }
  return cand[cand.length - 1];
}

// Modello di giocatore (ipotesi dichiarata): prende Scintilla Arcana appena la vede, poi la contromossa,
// poi la carta di rarità più alta. Mutazioni: a ondata 4 e 8, scelta a caso tra quelle non attive
// (il gioco la sceglie dallo stile di gioco: qui non simuliamo lo stile, quindi tutte equiprobabili).
const RANK = { comune: 0, rara: 1, epica: 2, leggendaria: 3 };
function run(v) {
  let mage = false, pity = 0, pending = null; const muts = [], seen = new Set(), stats = { mageWave: null, counterOffered: 0, counterFireUnderAsh: 0 };
  for (let wave = 1; wave <= 11; wave++) {
    const era = Math.min(3, Math.floor((wave - 1) / 3));
    // la mutazione scatta all'inizio dell'ondata 4/8, quindi la contromossa arriva nella pausa dopo quell'ondata
    if (wave === 4 || wave === 8) { const m = pick(['ash', 'wide', 'dig'].filter(x => !muts.includes(x))); muts.push(m); pending = m; }
    let chosen = null;
    for (let spin = 0; spin < SPINS && !chosen; spin++) {
      const pool = slotPool(era, mage), ids = pool.map(c => c.id), offers = [], ex = [];
      let counter = null;
      if (pending) {
        let list = MUTS.find(m => m.id === pending).counters.filter(id => ids.includes(id));
        if (v.noFireUnderAsh && muts.includes('ash')) { const nf = list.filter(id => byId[id].damage_type !== 'fire'); if (nf.length) list = nf; }
        if (list.length) counter = byId[pick(list)];
      }
      let jackCat = null;
      if (rng() < 0.12) {
        jackCat = counter ? counter.category : pick(CATS.filter(k => pool.filter(c => c.category === k).length >= 3));
        if (!jackCat || pool.filter(c => c.category === jackCat).length < 3) jackCat = null;
      }
      if (counter) { offers.push({ c: counter, counter: true }); ex.push(counter.id); stats.counterOffered++;
        if (muts.includes('ash') && pending !== 'ash' && counter.damage_type === 'fire') stats.counterFireUnderAsh++; }
      if (v.guaranteeSpark && !mage && era >= 1 && !ex.includes('scintillaArcana')) { offers.push({ c: byId.scintillaArcana }); ex.push('scintillaArcana'); }
      if (v.eraSlot && offers.length < 3) { const c = weightedCard(pool.filter(c => c.era_index === era), ex, null, false, era, mage, v); if (c) { offers.push({ c }); ex.push(c.id); } }
      while (offers.length < 3) { const c = weightedCard(pool, ex, jackCat, false, era, mage, v); if (!c) break; offers.push({ c }); ex.push(c.id); }
      const hasRare = offers.some(o => o.c.rarity !== 'comune');
      if (!hasRare && pity >= 2 && offers.length === 3) { const r = weightedCard(pool, ex, jackCat, true, era, mage, v); if (r) offers[offers[2].counter ? 1 : 2] = { c: r }; }
      pity = offers.some(o => o.c.rarity !== 'comune') ? 0 : pity + 1;
      offers.forEach(o => seen.add(o.c.id));
      const spark = offers.find(o => o.c.id === 'scintillaArcana' && !mage);
      const ctr = offers.find(o => o.counter);
      chosen = spark || ctr || offers.slice().sort((a, b) => RANK[b.c.rarity] - RANK[a.c.rarity])[0];
      if (SPINS > 1 && !spark && !ctr && spin < SPINS - 1 && RANK[chosen.c.rarity] === 0) chosen = null; // rigira se tutto comune
    }
    if (chosen) {
      if (chosen.c.id === 'scintillaArcana' && !mage) { mage = true; stats.mageWave = wave; }
      if (chosen.counter) pending = null;
    }
  }
  return { seen, mage, stats };
}

const pct = x => (100 * x).toFixed(1).padStart(5) + '%';
console.log(`ERA OF TEETH · simulazione slot · ${RUNS} run per variante · ${SPINS} giro/i per pausa · seed ${SEED}`);
console.log('Ipotesi: giocatore prende Scintilla > contromossa > carta più rara; mutazioni equiprobabili. Solo offerte, non combattimento.\n');
const results = {};
for (const [name, v] of Object.entries(VARIANTS)) {
  s = SEED >>> 0;
  const seenCount = Object.fromEntries(CARDS.map(c => [c.id, 0]));
  let mage = 0, mageWaveSum = 0, distinct = 0, cOff = 0, cFire = 0;
  for (let i = 0; i < RUNS; i++) {
    const r = run(v); r.seen.forEach(id => seenCount[id]++); distinct += r.seen.size;
    if (r.mage) { mage++; mageWaveSum += r.stats.mageWave; }
    cOff += r.stats.counterOffered; cFire += r.stats.counterFireUnderAsh;
  }
  const grp = f => { const g = CARDS.filter(f); return g.reduce((a, c) => a + seenCount[c.id], 0) / g.length / RUNS; };
  const neverish = CARDS.filter(c => seenCount[c.id] / RUNS < 0.05).length;
  results[name] = {
    mage: mage / RUNS, mageWave: mage ? mageWaveSum / mage : null, distinct: distinct / RUNS,
    era: [0, 1, 2, 3].map(e => grp(c => c.era_index === e)),
    feudalEpic: grp(c => c.era_index === 3 && c.rarity === 'epica'), legend: grp(c => c.rarity === 'leggendaria'),
    under5: neverish, fireCounter: cFire
  };
  const r = results[name];
  console.log(`== ${name}`);
  console.log(`   Run che diventano mago: ${pct(r.mage)}  (in media dopo l'ondata ${r.mageWave ? r.mageWave.toFixed(1) : '-'})`);
  console.log(`   Carte diverse viste per run: ${r.distinct.toFixed(1)}  · carte viste in meno del 5% delle run: ${r.under5}/100`);
  console.log(`   Probabilità media di vedere una carta, per era:  Pietra ${pct(r.era[0])} · Bronzo ${pct(r.era[1])} · Ferro ${pct(r.era[2])} · Feudale ${pct(r.era[3])}`);
  console.log(`   Epiche feudali: ${pct(r.feudalEpic)} · Leggendarie: ${pct(r.legend)}`);
  console.log(`   Contromosse di FUOCO offerte mentre Pelle di Cenere è attiva: ${cFire} su ${RUNS} run (${pct(cFire / RUNS)} delle run)\n`);
}
fs.writeFileSync(path.join(root, 'tools/simulate-slot.last.json'), JSON.stringify({ runs: RUNS, spins: SPINS, seed: SEED, results }, null, 2));
