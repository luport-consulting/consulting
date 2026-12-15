import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { read, walk, size } from './common.mjs';
// Muster zusammengesetzt, damit der Name nicht im Klartext im Repo steht
const NAME = new RegExp(['Fr', 'ank'].join(''), 'i');
const NAME_FILE = new RegExp(['Fr', 'anks-File'].join(''), 'i');

const projects = () => {
  const ctx = {};
  vm.runInNewContext(read('data/projects.js') + ';this.P=PROJECTS;', ctx);
  return JSON.parse(JSON.stringify(ctx.P));
};

test('Startseite: Hülle mit Akzent consulting, Marke Luport, Breadcrumb Luport Consulting', () => {
  const h = read('index.html');
  assert.match(h, /<html lang="de" data-site="consulting"/);
  assert.match(h, /<a class="brand" href="https:\/\/luport\.de\/" target="_top"[^>]*>\s*<span class="dot"><\/span> Luport\s*<\/a>/);
  assert.match(h, /id="crumb-area" href="\/">Luport Consulting<\/a>/);
  assert.match(h, /Software · Werkzeuge · <span class="accent">Lösungen<\/span>/);
  assert.match(h, /Kleine, maßgeschneiderte Software von Luport\. Werkzeuge öffnen sich direkt hier/);
  assert.match(h, /<iframe id="frame"/);
  assert.ok(h.includes('href="https://luport.de/impressum.html"') && h.includes('href="https://luport.de/datenschutz.html"'));
});

test('CNAME consulting.luport.de, README mit Urheberhinweis', () => {
  assert.equal(read('CNAME').trim(), 'consulting.luport.de');
  assert.match(read('README.md'), /© Fabrizio La Verde \/ Luport\. Alle Rechte vorbehalten\./);
  assert.match(read('.gitignore'), /^\.env$/m);
});

test('zwei Einträge: file-aggregator (Viewer, absolute URL) und yakup (externe Kundenreferenz)', () => {
  const p = projects();
  assert.equal(p.length, 2);
  const y = p[1];
  assert.equal(y.id, 'yakup');
  assert.equal(y.name, 'Yakup – Schmerzfrei durch Bewegung');
  assert.equal(y.external, true);
  assert.equal(y.href, 'https://www.yakup-bewegung.de/');
  assert.equal(y.file, undefined);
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
    const t = read(f.replace(/.*\/luport-consulting-site\//, ''));
    for (const m of t.matchAll(/\bsrc="([^"]*)"/g)) assert.ok(!/^(https?:)?\/\//.test(m[1]), `${f}: ${m[0]}`);
    for (const m of t.matchAll(/<link\b[^>]*\bhref="([^"]*)"/g)) assert.ok(!/^(https?:)?\/\//.test(m[1]), `${f}: ${m[0]}`);
    assert.ok(!/@import|fonts\.googleapis/.test(t), f);
  }
  assert.ok(!NAME.test(read('index.html') + read('README.md')));
});

test('Untertitel: Werkzeuge öffnen sich hier, Kundenprojekte auf eigener Website', () => {
  const h = read('index.html');
  assert.ok(h.includes('Kleine, maßgeschneiderte Software von Luport. Werkzeuge öffnen sich direkt hier, Kundenprojekte auf ihrer eigenen Website.'));
  assert.ok(h.includes('Small, tailor-made software by Luport. Tools open right here, client projects on their own website.'));
});
