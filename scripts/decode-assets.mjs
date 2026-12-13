import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'assets-b64');
if (!existsSync(src)) { console.log('No assets-b64 directory, skipping.'); process.exit(0); }
let count = 0;
function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.b64')) {
      const rel = relative(src, p).slice(0, -4);
      const dest = join(root, rel);
      mkdirSync(dirname(dest), { recursive: true });
      writeFileSync(dest, Buffer.from(readFileSync(p, 'utf8'), 'base64'));
      count++;
    }
  }
}
walk(src);
console.log(`Decoded ${count} asset files from assets-b64.`);
