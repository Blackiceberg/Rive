#!/usr/bin/env node
/* Test des ancres : liste chaque href="#…" et dit s'il vise un id existant.
   Usage : node site-reconstruit/test-anchors.mjs */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const htmlPath = join(here, 'index.html');
const html = readFileSync(htmlPath, 'utf8');

/* IDs (hors contenu des balises <script>) */
const withoutScripts = html.replace(/<script[\s\S]*?<\/script>/gi, '');
const ids = [];
const idRe = /\sid="([^"]+)"/g;
let m;
while ((m = idRe.exec(withoutScripts))) ids.push(m[1]);
const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);

const idSet = new Set(ids);

/* Liens ancres */
const links = [];
const aRe = /<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi;
while ((m = aRe.exec(withoutScripts))) {
  const href = m[1];
  if (!href.startsWith('#')) continue;
  const label = m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() || '(sans texte)';
  links.push({ href, label });
}

let ok = 0;
let ko = 0;
const lines = [];
for (const { href, label } of links) {
  let status;
  let target;
  if (href === '#') {
    status = 'KO (href="#" vide)';
    target = '—';
    ko++;
  } else {
    target = href.slice(1);
    if (idSet.has(target)) {
      status = 'OK';
      ok++;
    } else {
      status = 'KO (id absent)';
      ko++;
    }
  }
  lines.push(`${status.padEnd(20)} ${href.padEnd(16)} « ${label} » → ${target}`);
}

console.log('Test des ancres — ' + htmlPath);
console.log('Cibles : ' + links.length + ' | OK : ' + ok + ' | KO : ' + ko);
console.log('');
console.log(lines.join('\n'));
console.log('');
console.log('IDs dans la page (' + ids.length + ') : ' + [...idSet].join(', '));
if (duplicates.length) {
  console.log('IDs en double : ' + [...new Set(duplicates)].join(', '));
} else {
  console.log('IDs en double : aucun');
}

process.exit(ko > 0 || duplicates.length > 0 ? 1 : 0);
