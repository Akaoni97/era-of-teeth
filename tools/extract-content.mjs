// ERA OF TEETH — estrae i dati di design VERI dal payload del gioco e li scrive in content/*.json.
// Uso: node tools/extract-content.mjs [percorso/index.html]
// Default: update/payload/index.html (la build live). Sola lettura sul payload: non tocca update/.
// Scopo: content/ deve descrivere il gioco che i giocatori hanno davvero, non il vecchio prototipo.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const src = process.argv[2] || path.join(root, 'update/payload/index.html');
const html = fs.readFileSync(src, 'utf8').replace(/data:[a-z/0-9.+-]+;base64,[A-Za-z0-9+/=]+/g, '');

// Prende "var NOME = ..." fino alla fine dell'espressione (bilanciando parentesi, ignorando stringhe).
function grabVar(name) {
  const start = html.indexOf('var ' + name + ' =');
  if (start < 0) throw new Error('Non trovo var ' + name + ' nel payload: la struttura del gioco è cambiata.');
  let i = html.indexOf('=', start) + 1, depth = 0, quote = null, began = false;
  for (; i < html.length; i++) {
    const ch = html[i];
    if (quote) { if (ch === '\\') { i++; continue; } if (ch === quote) quote = null; continue; }
    if (ch === '/' && html[i + 1] === '*') { i = html.indexOf('*/', i + 2) + 1; continue; }
    if (ch === '/' && html[i + 1] === '/') { i = html.indexOf('\n', i); continue; }
    if (ch === "'" || ch === '"' || ch === '`') { quote = ch; continue; }
    if ('[{('.includes(ch)) { depth++; began = true; }
    else if (']})'.includes(ch)) depth--;
    else if (ch === ';' && depth === 0 && began) break;
  }
  return html.slice(start, i + 1);
}
function grabFn(name) {
  const start = html.indexOf('function ' + name + '(');
  let i = html.indexOf('{', start), depth = 0;
  for (; i < html.length; i++) { if (html[i] === '{') depth++; else if (html[i] === '}' && --depth === 0) break; }
  return html.slice(start, i + 1);
}

const code = [grabVar('CAT_INFO'), grabFn('mkCard'), grabVar('CARDS'), grabVar('WEAPONS'),
  grabVar('ETYPES'), grabVar('ERAS'), grabVar('MUTS'),
  html.indexOf('var EN_CARD_DESC =') >= 0 ? grabVar('EN_CARD_DESC') : 'var EN_CARD_DESC = {};',
  'out = { CARDS, WEAPONS, ETYPES, ERAS, MUTS, EN_CARD_DESC };'].join('\n');
const ctx = { out: null };
vm.runInNewContext(code, ctx);
const { CARDS, WEAPONS, ETYPES, ERAS, MUTS, EN_CARD_DESC } = ctx.out;

// Tipo di danno per le mutazioni: dalle armi (WEAPONS.cat) + incantesimi/edifici di fuoco verificati nel codice v0.8.0.
const FIRE_NON_WEAPON = ['pallaFuoco', 'peceEsplosiva', 'meteoriti', 'fiammaEterna', 'apocalisse', 'fossa', 'olioBollente', 'frecceIncendiarie', 'cuoreDrago'];
const ERA_KEYS = ['stone', 'bronze', 'iron', 'feudal'];
const version = JSON.parse(fs.readFileSync(path.join(root, 'update/version.json'), 'utf8')).version;
const meta = { source: 'update/payload/index.html', game_version: version, generated_by: 'tools/extract-content.mjs',
  note: 'Generato dal gioco live. Non modificare a mano: modifica il gioco e rigenera.' };

const cards = CARDS.map(c => ({
  id: c.id, name_it: c.name, name_en: c.en, era: ERA_KEYS[c.era], era_index: c.era,
  category: c.catKey, rarity: c.rar, description_it: c.desc, description_en: EN_CARD_DESC[c.id] || null,
  levels: c.num ? { base: c.num[0], per_level: c.num[1] } : null,
  weapon: WEAPONS[c.id] ? { ...WEAPONS[c.id] } : null,
  damage_type: WEAPONS[c.id] ? WEAPONS[c.id].cat : (FIRE_NON_WEAPON.includes(c.id) ? 'fire' : null),
  requires_magic: c.catKey === 'magie' && c.id !== 'scintillaArcana' || ['incantatore', 'torreMago'].includes(c.id),
  counters: Object.keys(MUTS).filter(m => MUTS[m].counter.includes(c.id))
}));

const write = (f, obj) => fs.writeFileSync(path.join(root, 'content', f), JSON.stringify({ _meta: meta, ...obj }, null, 2) + '\n');
write('cards.json', { cards });
write('enemies.json', { enemies: Object.entries(ETYPES).map(([id, e]) => ({ id, hp: e.hp, speed: e.speed, damage: e.dmg, xp: e.xp, scale: e.scale })) });
write('eras.json', {
  eras: ERAS.map((e, i) => ({ id: ERA_KEYS[i], name_it: e.name, name_en: e.en, apex_it: e.apex, waves: [i * 3 + 1, i * 3 + 2, i * 3 + 3].filter(w => w <= 12), card_frame: e.frame, banner_it: e.banner })),
  run: { waves: 12, waves_per_era: 3, apex_every: 3, slot_pauses: 11, mutations_at_wave_start: [4, 8] }
});
write('horde-dna.json', {
  mutations: Object.entries(MUTS).map(([id, m]) => ({ id, name_it: m.name, effect_it: m.desc, counters: m.counter })),
  trigger_order: [
    'Fuoco magico usato >= 3 volte -> ash', 'Magie ad area >= 3 -> wide', 'Campeggio/teletrasporto >= 4 -> dig',
    'Danno dominante fuoco -> ash', 'Più del 50% del tempo lontano dal villaggio -> dig', 'Danno dominante proiettili -> wide',
    'Altrimenti una mutazione non ancora attiva a caso'],
  rules: ['Annunciata con banner', 'Contromossa garantita nella prossima slot (scelta tra le carte del pool)', 'Ogni mutazione al massimo una volta per run']
});
console.log(`OK: ${cards.length} carte, ${Object.keys(ETYPES).length} nemici, ${ERAS.length} ere, ${Object.keys(MUTS).length} mutazioni (gioco v${version}).`);
