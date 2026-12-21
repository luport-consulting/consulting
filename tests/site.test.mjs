import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { relative } from 'node:path';
import { read, root, walk, size } from './common.mjs';
// Muster zusammengesetzt, damit der Name nicht im Klartext im Repo steht
const NAME = new RegExp(['Fr', 'ank'].join(''), 'i');
const NAME_FILE = new RegExp(['Fr', 'anks-File'].join(''), 'i');

const projects = () => {
  const ctx = {};
  vm.runInNewContext(read('data/projects.js') + ';this.P=PROJECTS;', ctx);
  return JSON.parse(JSON.stringify(ctx.P));
};

test('Startseite: Hülle mit Akzent consulting, Marke Luport, Breadcrumb Luport / Consulting', () => {
  const h = read('index.html');
  assert.match(h, /<html lang="de" data-site="consulting"/);
  assert.match(h, /<a class="brand" href="https:\/\/luport\.de\/" target="_top"[^>]*>\s*<span class="dot"><\/span> Luport\s*<\/a>/);
  assert.match(h, /<a class="root" href="https:\/\/luport\.de\/">Luport<\/a><\/li>\s*<li><a class="area" id="crumb-area" href="\/" aria-current="page">Consulting<\/a>/);
  assert.match(h, /Software · Werkzeuge · <span class="accent">Lösungen<\/span>/);
  assert.match(h, /Kleine, maßgeschneiderte Software von Luport\. Werkzeuge und Kundenprojekte öffnen sich direkt hier/);
  assert.match(h, /<iframe id="frame"/);
  assert.ok(h.includes('href="https://luport.de/impressum.html"') && h.includes('href="https://luport.de/privacy.html"'));
});

test('CNAME consulting.luport.de, README mit Urheberhinweis', () => {
  assert.equal(read('CNAME').trim(), 'consulting.luport.de');
  assert.match(read('README.md'), /© Luport\. Alle Rechte vorbehalten\./);
  assert.match(read('.gitignore'), /^\.env$/m);
});

test('drei Einträge, alle mit eigener Detailseite im Viewer: file-aggregator, yakup und unfallzentrale (Kundenreferenzen)', () => {
  const p = projects();
  assert.equal(p.length, 3);
  const u = p[2];
  assert.equal(u.id, 'unfallzentrale');
  assert.equal(u.external, undefined);
  assert.equal(u.file, 'https://luport.de/unfallzentrale-referenz/');
  assert.equal(u.thumb, 'media/unfallzentrale.webp');
  assert.ok(u.desc.de && u.desc.en && u.alt.de && u.alt.en);
  assert.ok(size('media/unfallzentrale.webp') <= 120 * 1024);
  const y = p[1];
  assert.equal(y.id, 'yakup');
  assert.equal(y.name, 'Yakup – Schmerzfrei durch Bewegung');
  assert.equal(y.external, undefined);
  assert.equal(y.href, undefined);
  assert.equal(y.file, 'https://luport.de/yakup-referenz/');
  assert.equal(y.thumb, 'media/yakup.webp');
  assert.deepEqual(y.tags.map((t) => t.de ?? t), ['Website', 'Kundenprojekt', 'HTML/CSS']);
  assert.match(y.desc.de, /^Website für das Bewegungs- und Mobilitätscoaching von Yakup Filiz: schneller One-Pager mit Terminbuchung, ohne Build-Schritt\.$/);
  assert.ok(y.desc.en && y.alt.de && y.alt.en);
  assert.equal(p[0].id, 'file-aggregator');
  assert.equal(p[0].name, 'File Aggregator');
  assert.equal(p[0].file, 'https://luport.de/file-aggregator/');
  assert.ok(p[0].desc.de && p[0].desc.en && p[0].alt.de && p[0].alt.en);
  assert.ok(!NAME.test(JSON.stringify(p)));
  assert.ok(size('media/yakup.webp') <= 120 * 1024);
});

test('keine externen Requests beim Laden, kein Personenname', () => {
  for (const f of walk().filter((x) => /\.(html|css)$/.test(x))) {
    const t = read(relative(root, f)) // unabhängig vom Ordnernamen;
    for (const m of t.matchAll(/\bsrc="([^"]*)"/g)) assert.ok(!/^(https?:)?\/\//.test(m[1]), `${f}: ${m[0]}`);
    for (const m of t.matchAll(/<link\b[^>]*\bhref="([^"]*)"/g)) assert.ok(!/^(https?:)?\/\//.test(m[1]), `${f}: ${m[0]}`);
    assert.ok(!/@import|fonts\.googleapis/.test(t), f);
  }
  assert.ok(!NAME.test(read('index.html') + read('README.md')));
});

test('Untertitel: Werkzeuge und Kundenprojekte öffnen sich hier', () => {
  const h = read('index.html');
  assert.ok(h.includes('Kleine, maßgeschneiderte Software von Luport. Werkzeuge und Kundenprojekte öffnen sich direkt hier.'));
  assert.ok(h.includes('Small, tailor-made software by Luport. Tools and client projects open right here.'));
});
