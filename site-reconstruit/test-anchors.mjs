#!/usr/bin/env node
/* Test des liens et des ancres de toutes les pages de site-reconstruit/.
   - liens #ancre : l'id doit exister dans la page
   - liens locaux (fichier, page + #ancre) : le fichier (et l'id) doit exister
   - ressources (src, feuilles de style, scripts) : le fichier doit exister
   Usage : node site-reconstruit/test-anchors.mjs */
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve, relative, sep } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');

function listPages(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) {
      if (name === 'assets') continue;
      out.push(...listPages(p));
    } else if (name.endsWith('.html')) {
      out.push(p);
    }
  }
  return out;
}

function idsOf(file) {
  const html = readFileSync(file, 'utf8').replace(/<script[\s\S]*?<\/script>/gi, '');
  const ids = [];
  const re = /\sid="([^"]+)"/g;
  let m;
  while ((m = re.exec(html))) ids.push(m[1]);
  return ids;
}

function stripQuery(href) {
  return href.split('#')[0].split('?')[0];
}

const pages = [join(here, 'index.html'), ...listPages(join(here, 'work'))];
const idCache = new Map();
function idsFor(file) {
  const abs = resolve(file);
  if (!idCache.has(abs)) idCache.set(abs, idsOf(abs));
  return idCache.get(abs);
}

let ok = 0;
let ko = 0;
const problems = [];

for (const page of pages) {
  const raw = readFileSync(page, 'utf8');
  const noScripts = raw.replace(/<script[\s\S]*?<\/script>/gi, '');
  const ids = idsOf(page);
  const dups = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dups.length) {
    ko += dups.length;
    problems.push(`${relative(root, page)} : IDs en double → ${[...new Set(dups)].join(', ')}`);
  }
  const rel = relative(here, page);

  const checkLink = (href, label, kind) => {
    if (!href || href.startsWith('mailto:') || href.startsWith('tel:') || /^https?:\/\//.test(href)) return;
    const [target, hash] = href.split('#');
    if (!target) {
      if (!hash) {
        ko++; problems.push(`${rel} : ${kind} vide`);
        return;
      }
      if (!idsFor(page).includes(hash)) {
        ko++; problems.push(`${rel} : ancre #${hash} absente (« ${label} »)`);
        return;
      }
      ok++;
      return;
    }
    const file = resolve(dirname(page), stripQuery(target));
    if (!existsSync(file) || statSync(file).isDirectory()) {
      ko++; problems.push(`${rel} : fichier absent ${target} (« ${label} »)`);
      return;
    }
    if (hash && file.endsWith('.html') && !idsFor(file).includes(hash)) {
      ko++; problems.push(`${rel} : ancre #${hash} absente dans ${target} (« ${label} »)`);
      return;
    }
    ok++;
  };

  /* Liens <a href> */
  const aRe = /<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = aRe.exec(noScripts))) {
    const label = m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() || '(sans texte)';
    checkLink(m[1], label, 'lien');
  }

  /* Liens <link href> et scripts <script src> */
  const linkRe = /<link\b[^>]*href="([^"]*)"/gi;
  while ((m = linkRe.exec(raw))) checkLink(m[1], 'link', 'feuille de style');
  const scriptRe = /<script\b[^>]*src="([^"]*)"/gi;
  while ((m = scriptRe.exec(raw))) checkLink(m[1], 'script', 'script');

  /* Médias : src d'images, src de sources vidéo, poster */
  const mediaRe = /<(?:img|source|video)\b[^>]*\b(?:src|poster)="([^"]*)"/gi;
  while ((m = mediaRe.exec(noScripts))) checkLink(m[1], 'media', 'média');
}

console.log('Test des liens et ancres — site-reconstruit/');
console.log(`Pages : ${pages.length} | Vérifiés OK : ${ok} | KO : ${ko}`);
if (problems.length) {
  console.log('');
  for (const p of problems) console.log('KO  ' + p);
} else {
  console.log('Aucun problème.');
}
process.exit(ko > 0 ? 1 : 0);
