// ERA OF TEETH — publish an auto-update
// Usage:
//   node tools/publish-update.mjs --version 0.3.0 --notes "Cosa cambia" --html path/to/era-of-teeth.html --owner TUO-USERNAME [--allow-oversize yes]
// It copies the game payload into update/payload/, computes its SHA-256 and
// rewrites update/version.json. Commit + push, and every installed app will
// offer the update at next launch.
//
// v0.18.0 «Payload Snello» (docs/proposte/2026-12-14-payload-snello-audio.md):
//   - writes update/payload/index.html.gz (gzip level 9) and adds gzUrl/gzSha256/gzSize to files.index
//     (url/sha256/size of the raw file stay as before: old updaters keep working);
//   - adds the "assets" block (music tracks in update/assets/, versioned names, never overwritten);
//   - prints raw and gzip size: warning above 24 MiB, refuses above 26 MiB unless --allow-oversize yes.

import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { gzipSync, gunzipSync, constants as zc } from 'node:zlib';

const args = {};
for (let i = 2; i < process.argv.length; i += 2) args[process.argv[i].replace(/^--/, '')] = process.argv[i + 1];

const { version, notes = '', html, owner } = args;
if (!version || !html || !owner) {
  console.error('Usage: node tools/publish-update.mjs --version 0.3.0 --notes "..." --html <file.html> --owner <github-username> [--allow-oversize yes]');
  process.exit(1);
}

const MiB = 1024 * 1024;
const WARN_MIB = 24, CAP_MIB = 26, TARGET_RAW_MIB = 17.8, TARGET_GZ_MIB = 12.5;
const sha = (b) => createHash('sha256').update(b).digest('hex');
const mib = (n) => (n / MiB).toFixed(2) + ' MiB';
const raw = (p) => `https://raw.githubusercontent.com/${owner}/era-of-teeth/main/${p}`;

// --- weight check before touching anything ---
const src = readFileSync(html);
if (src.length > CAP_MIB * MiB && args['allow-oversize'] !== 'yes') {
  console.error(`STOP: payload ${mib(src.length)} oltre il tetto duro di ${CAP_MIB} MiB. Serve l'ok di Nicholas (--allow-oversize yes).`);
  process.exit(2);
}

mkdirSync(new URL('../update/payload/', import.meta.url), { recursive: true });
const payloadUrl = new URL('../update/payload/index.html', import.meta.url);
copyFileSync(html, payloadUrl);

const buf = readFileSync(payloadUrl);
const sha256 = sha(buf);

// --- gzip of the payload (level 9, header mtime 0 → same input, same .gz) ---
const gz = gzipSync(buf, { level: zc.Z_BEST_COMPRESSION });
if (sha(gunzipSync(gz)) !== sha256) { console.error('STOP: il .gz non si decomprime nel payload identico.'); process.exit(3); }
writeFileSync(new URL('../update/payload/index.html.gz', import.meta.url), gz);

// --- versioned assets (music) ---
const ASSETS = { musicMenu: 'music-menu-v1.ogg', musicGame: 'music-game-v1.ogg' };
const assets = {};
for (const [key, file] of Object.entries(ASSETS)) {
  const p = new URL('../update/assets/' + file, import.meta.url);
  if (!existsSync(p)) { console.warn(`ATTENZIONE: manca update/assets/${file}: il gioco userà la musica procedurale.`); continue; }
  const b = readFileSync(p);
  assets[key] = { url: raw('update/assets/' + file), sha256: sha(b), size: b.length };
}

const manifest = {
  version,
  released: new Date().toISOString().slice(0, 10),
  notes,
  files: {
    index: {
      url: raw('update/payload/index.html'),
      sha256,
      size: buf.length,
      gzUrl: raw('update/payload/index.html.gz'),
      gzSha256: sha(gz),
      gzSize: gz.length
    }
  }
};
if (Object.keys(assets).length) manifest.assets = assets;

writeFileSync(new URL('../update/version.json', import.meta.url), JSON.stringify(manifest, null, 2) + '\n');
console.log(`Published ERA OF TEETH v${version} (${(buf.length / 1024).toFixed(0)} KB, sha256 ${sha256.slice(0, 12)}…)`);
console.log(`Peso payload grezzo: ${mib(buf.length)} (obiettivo ≤ ${TARGET_RAW_MIB} MiB)${buf.length > TARGET_RAW_MIB * MiB ? '  ← sopra obiettivo' : ''}`);
console.log(`Peso download .gz:   ${mib(gz.length)} (obiettivo ≤ ${TARGET_GZ_MIB} MiB)${gz.length > TARGET_GZ_MIB * MiB ? '  ← sopra obiettivo' : ''}`);
for (const [k, a] of Object.entries(assets)) console.log(`Asset ${k}: ${mib(a.size)} sha256 ${a.sha256.slice(0, 12)}…`);
if (buf.length > WARN_MIB * MiB) console.warn(`AVVISO: payload sopra ${WARN_MIB} MiB (tetto duro ${CAP_MIB} MiB).`);
console.log('Now: git add update/ && git commit -m "Release v' + version + '" && git push');
console.log('Installed apps will offer this update at next launch.');
