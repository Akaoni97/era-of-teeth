// ERA OF TEETH — robot di collaudo: gioca una run intera (classica e/o Ciclo Ancestrale) e cerca errori, blocchi e frame pesanti.
//
// Uso:
//   node tools/playtest-bot.mjs                      # run classica + Ciclo, su src/index.html
//   node tools/playtest-bot.mjs --modo classica      # solo run classica (anche: ciclo, entrambe)
//   node tools/playtest-bot.mjs --html update/payload/index.html --ondate 6
//   node tools/playtest-bot.mjs --mortale            # niente aiuti: il Campione e il cuore possono cadere davvero
//   node tools/playtest-bot.mjs --chrome /usr/bin/google-chrome
//
// Richiede Playwright (npm i -D playwright, poi npx playwright install chromium) oppure Chrome installato (--chrome).
// Scrive il resoconto in tools/playtest-bot.last.json ed esce con codice 1 se trova errori o blocchi.
// Il gioco va avanti con __EOT.sim (solo logica, niente render): ~4-8 volte più veloce del tempo reale.
// Cosa misura: errori JS e del ciclo principale, ondate bloccate, costo della logica per frame (ms), nemici, cuore minimo.
// Cosa NON misura: gli FPS veri della scheda video (quelli si vedono solo sul PC: MANUAL TEST REQUIRED).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf('--' + name); return i >= 0 ? (args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true) : def; };
const HTML = path.resolve(root, opt('html', 'src/index.html'));
const MODO = opt('modo', 'entrambe');
const ONDATE = parseInt(opt('ondate', '12'), 10);
const MORTALE = !!opt('mortale', false);
const CHROME = opt('chrome', process.env.CHROME || '');
const OUT = path.resolve(root, opt('out', 'tools/playtest-bot.last.json'));
const STEP = 9, DT = 1 / 30; // ogni mossa del robot = 0,3 s di gioco

let chromium;
try { ({ chromium } = await import('playwright')); }
catch { try { ({ chromium } = await import('playwright-core')); } catch { console.error('Serve Playwright: npm i -D playwright (oppure playwright-core con --chrome).'); process.exit(2); } }

const launchArgs = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required', '--mute-audio'];
const browser = await chromium.launch(CHROME ? { executablePath: CHROME, args: launchArgs } : { args: launchArgs });

async function playRun(modo) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const errors = [];
  page.on('pageerror', e => errors.push('JS: ' + String(e.message || e)));
  page.on('console', m => { if (m.type() === 'error' && !/favicon|GL Driver|ReadPixels/i.test(m.text())) errors.push('console: ' + m.text()); });
  await page.goto(pathToFileURL(HTML).href);
  await page.waitForFunction(() => window.__EOT && window.__EOT.models && (window.__EOT.models().ready || window.__EOT.models().failed), null, { timeout: 60000 });
  const version = await page.evaluate(() => __EOT.version);
  await page.evaluate(() => __EOT.skipIntro());
  await page.waitForTimeout(300);
  await page.evaluate(m => (m === 'ciclo' ? __EOT.startCiclo() : __EOT.start()), modo);
  await page.waitForTimeout(800);
  await page.evaluate(() => __EOT.botMode(true)); // da qui la logica avanza solo col robot

  const waves = []; let cur = null, gameStart = Date.now(), lastProgress = { key: '', t: 0 }, stuck = null;
  let pausaFatta = -1, deaths = 0, wasDead = false, iter = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);

  while (iter++ < 20000) {
    const st = await page.evaluate(() => {
      const G = __EOT.G(); if (!G) return null;
      const w = __EOT.wave();
      return { state: G.state, wave: G.wave, phase: G.phase, ciclo: !!G.ciclo, cicloPhase: G.cicloPhase, time: G.time, waveT: G.waveT, waveDur: G.waveDur,
        px: G.player.x, pz: G.player.z, hp: G.player.hp, maxHp: G.player.maxHp, dead: G.player.dead, heart: G.heart, heartMax: G.heartMax || 500,
        foes: __EOT.foes(), kills: G.kills, era: G.era, slotOpen: !!G.slotOpen, hand: G.hand.slice(), sparks: G.sparks, placing: !!G.placing,
        slot: __EOT.slot ? __EOT.slot() : null, loopError: __EOT.loopError() };
    });
    if (!st) break;
    if (st.loopError && !errors.includes('loop: ' + st.loopError)) errors.push('loop: ' + st.loopError);
    if (st.state !== 'playing') break;
    if (st.wave > ONDATE) break;

    // registro per ondata/notte
    if (!cur || cur.wave !== st.wave) {
      if (cur) waves.push(cur);
      cur = { wave: st.wave, era: st.era, maxFoes: 0, killsStart: st.kills, worstMs: 0, simMs: [], heartMin: st.heart, realS: 0, gameS: 0, tStart: st.time, wallStart: Date.now() };
    }
    cur.maxFoes = Math.max(cur.maxFoes, st.foes); cur.heartMin = Math.min(cur.heartMin, st.heart);
    cur.kills = st.kills - cur.killsStart; cur.gameS = Math.round(st.time - cur.tStart); cur.realS = Math.round((Date.now() - cur.wallStart) / 100) / 10;
    if (st.dead && !wasDead) deaths++; wasDead = st.dead;

    // blocchi: la logica deve avanzare (ondata che non finisce, pausa che non riparte)
    const key = st.wave + ':' + st.phase + ':' + (st.ciclo ? st.cicloPhase : '');
    if (key !== lastProgress.key) lastProgress = { key, t: st.time };
    const limit = st.phase === 'wave' ? Math.max(120, (st.waveDur || 40) * 4) : 150;
    if (st.time - lastProgress.t > limit) { stuck = `fermo in ${key} da ${Math.round(st.time - lastProgress.t)} s di gioco`; break; }

    if (st.phase === 'wave') {
      // una sola chiamata: aiuti, combattimento (mira al più vicino, arretra se accerchiato, resta vicino al villaggio) e 0,3 s di gioco
      const r = await page.evaluate(([mortale, step, dt]) => {
        const G = __EOT.G(), p = G.player;
        if (!mortale){ if (p.hp < p.maxHp * 0.35) p.hp = p.maxHp * 0.7; G.heart = 1e6; } // con aiuti il cuore non cade: si misura solo il danno
        const f = __EOT.nearestFoe(45); let mx = 0, mz = 0;
        if (f){
          __EOT.botAim(f.x, f.z); __EOT.setAttack(true);
          const dx = f.x - p.x, dz = f.z - p.z, d = Math.max(0.01, f.d);
          if (d < 3.2){ mx = -dx/d; mz = -dz/d; if (p.hp < p.maxHp * 0.45 && Math.random() < 0.3) __EOT.dash(); }
          else if (d > 6){ mx = dx/d; mz = dz/d; } else { mx = -dz/d*0.7; mz = dx/d*0.7; }
        } else __EOT.setAttack(false);
        const rr = Math.hypot(p.x, p.z); if (rr > 20){ mx = -p.x/rr; mz = -p.z/rr; }
        __EOT.botMove(mx, mz);
        const before = G.heartDmgTotal || 0;
        const out = __EOT.sim(step, dt, !mortale);
        out.lost = (G.heartDmgTotal || 0) - before; if (!mortale) G.heart = G.heartMax || 500;
        return out;
      }, [MORTALE, STEP, DT]);
      if (r) { cur.worstMs = Math.max(cur.worstMs, r.worst); cur.simMs.push(r.worst); cur.heartDmg = (cur.heartDmg || 0) + r.lost; }
      continue;
    } else {
      await page.evaluate(() => { __EOT.setAttack(false); __EOT.botMove(0, 0); });
      if (pausaFatta !== st.wave && (!st.ciclo || st.cicloPhase === 'giorno')) {
        pausaFatta = st.wave;
        // Slot: giro e scelta (preferenza a edifici nelle prime pause, poi a caso)
        await page.evaluate(() => { if (!__EOT.G().slotOpen) __EOT.openSlot(); });
        for (let k = 0; k < 12; k++) { await page.waitForTimeout(250); const s = await page.evaluate(() => __EOT.slot()); if (s && s.revealed) break; }
        await page.evaluate(() => {
          const s = __EOT.slot(); const offers = (s && s.offers) || [];
          let i = offers.findIndex(o => o.catKey === 'edifici');
          if (i < 0 || Math.random() < 0.4) i = Math.floor(Math.random() * Math.max(1, offers.length));
          __EOT.chooseOffer(i);
        });
        await page.waitForTimeout(150);
        // v0.14.1: con la Slot aperta la simulazione è congelata; se nessuna carta è stata scelta la si chiude
        if (await page.evaluate(() => __EOT.G().slotOpen)) await page.keyboard.press('Escape');
        // costruisce quello che ha in mano (muri compresi: tratto tangente al villaggio)
        await page.evaluate(() => {
          const G = __EOT.G(); let tries = 0;
          while (G.hand.length && tries < 30) {
            const id = G.hand[0]; if (!__EOT.placing()) __EOT.startPlacement(id);
            const a = Math.random() * Math.PI * 2, r = 6 + Math.random() * 9;
            if (__EOT.placeAt(Math.cos(a) * r, Math.sin(a) * r)) { tries = 0; continue; }
            tries++;
            if (tries % 10 === 0) { G.hand.push(G.hand.shift()); }
          }
        });
        if (await page.evaluate(() => !!__EOT.placing())) await page.keyboard.press('Escape');
        await page.evaluate(m => (m ? __EOT.dusk() : __EOT.ready()), st.ciclo);
      }
    }
    const r = await page.evaluate(([mortale, n, dt]) => { // fuori dall'ondata (pausa, giorno, tramonto) valgono gli stessi aiuti
      const G = __EOT.G(); if (!mortale) G.heart = 1e6;
      const before = G.heartDmgTotal || 0, out = __EOT.sim(n, dt, !mortale);
      out.lost = (G.heartDmgTotal || 0) - before; if (!mortale && G.state === 'playing') G.heart = G.heartMax || 500;
      return out;
    }, [MORTALE, STEP, DT]);
    if (r) { cur.worstMs = Math.max(cur.worstMs, r.worst); cur.simMs.push(r.worst); cur.heartDmg = (cur.heartDmg || 0) + (r.lost || 0); }
  }
  if (cur) waves.push(cur);
  const final = await page.evaluate(() => ({ state: __EOT.G().state, wave: __EOT.G().wave, won: !!__EOT.G().won, kills: __EOT.G().kills, loopError: __EOT.loopError() }));
  if (final.loopError && !errors.includes('loop: ' + final.loopError)) errors.push('loop: ' + final.loopError);
  await page.close();
  waves.forEach(w => { const a = w.simMs.slice().sort((x, y) => x - y); w.p95Ms = a.length ? Math.round(a[Math.floor(a.length * 0.95)] * 100) / 100 : 0; w.avgMs = a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length * 100) / 100 : 0; delete w.simMs; delete w.tStart; delete w.wallStart; delete w.killsStart; w.heartMin = Math.round(w.heartMin); });
  return { modo, version, aiuti: !MORTALE, ondateGiocate: waves.length, final, deaths, stuck, errors: [...new Set(errors)], waves, realS: Math.round((Date.now() - gameStart) / 1000) };
}

const modi = MODO === 'entrambe' ? ['classica', 'ciclo'] : [MODO];
const report = { quando: new Date().toISOString(), html: path.relative(root, HTML), runs: [] };
for (const m of modi) {
  process.stdout.write(`\n▶ ${m === 'ciclo' ? 'Ciclo Ancestrale' : 'Run classica'}… `);
  const r = await playRun(m);
  report.runs.push(r);
  console.log(`${r.version} · ${r.ondateGiocate} ${m === 'ciclo' ? 'notti' : 'ondate'} in ${r.realS} s · stato finale: ${r.final.state}${r.final.won ? ' (vinta)' : ''} · cadute del Campione: ${r.deaths}${r.aiuti ? ' (con aiuti)' : ''}`);
  console.log('  ond. era  nemici max  uccisioni  danno al cuore  logica ms media/p95/peggiore  tempo gioco');
  r.waves.forEach(w => console.log(`  ${String(w.wave).padStart(3)}   ${w.era}   ${String(w.maxFoes).padStart(8)}   ${String(w.kills).padStart(9)}   ${String(Math.round(w.heartDmg || 0)).padStart(12)}   ${String(w.avgMs).padStart(9)} / ${String(w.p95Ms).padStart(5)} / ${String(w.worstMs).padStart(5)}   ${String(w.gameS).padStart(5)} s`));
  if (r.stuck) console.log('  ✖ BLOCCO: ' + r.stuck);
  if (r.errors.length) { console.log('  ✖ ERRORI:'); r.errors.slice(0, 12).forEach(e => console.log('    - ' + e)); }
  if (!r.stuck && !r.errors.length) console.log('  ✔ nessun errore, nessun blocco');
}
await browser.close();
fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
console.log(`\nResoconto: ${path.relative(root, OUT)}`);
process.exit(report.runs.some(r => r.stuck || r.errors.length) ? 1 : 0);
