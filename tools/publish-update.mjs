// ERA OF TEETH — publish an auto-update
// Usage:
//   node tools/publish-update.mjs --version 0.3.0 --notes "Cosa cambia" --html path/to/era-of-teeth.html --owner TUO-USERNAME
// It copies the game payload into update/payload/, computes its SHA-256 and
// rewrites update/version.json. Commit + push, and every installed app will
// offer the update at next launch.

import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const args = {};
for (let i = 2; i < process.argv.length; i += 2) args[process.argv[i].replace(/^--/, '')] = process.argv[i + 1];

const { version, notes = '', html, owner } = args;
if (!version || !html || !owner) {
  console.error('Usage: node tools/publish-update.mjs --version 0.3.0 --notes "..." --html <file.html> --owner <github-username>');
  process.exit(1);
}

mkdirSync(new URL('../update/payload/', import.meta.url), { recursive: true });
const payloadUrl = new URL('../update/payload/index.html', import.meta.url);
copyFileSync(html, payloadUrl);

const buf = readFileSync(payloadUrl);
const sha256 = createHash('sha256').update(buf).digest('hex');

const manifest = {
  version,
  released: new Date().toISOString().slice(0, 10),
  notes,
  files: {
    index: {
      url: `https://raw.githubusercontent.com/${owner}/era-of-teeth/main/update/payload/index.html`,
      sha256,
      size: buf.length
    }
  }
};

writeFileSync(new URL('../update/version.json', import.meta.url), JSON.stringify(manifest, null, 2) + '\n');
console.log(`Published ERA OF TEETH v${version} (${(buf.length / 1024).toFixed(0)} KB, sha256 ${sha256.slice(0, 12)}…)`);
console.log('Now: git add update/ && git commit -m "Release v' + version + '" && git push');
console.log('Installed apps will offer this update at next launch.');
