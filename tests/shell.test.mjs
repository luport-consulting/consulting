// Gemeinsame Hülle: byte-gleiche Kopien und Verhalten der Frame-Herkunftsprüfung.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
// Zwei Ordnerstrukturen: flach (alle Repos nebeneinander) oder ~/Projects/marketing
// (luport.de oben, die Bereiche in ai/, studio/, games/, consulting/). Gefunden wird die erste, die es gibt.
const flat = join(here, '..', '..');
const marketing = join(here, '..', '..', '..');
const LAYOUTS = {
  'luport.de': [[flat, 'luport.de'], [marketing, 'luport.de']],
  ai: [[flat, 'luport-ai.github.io'], [marketing, 'ai/luport-ai']],
  studio: [[flat, 'luport-studio.github.io'], [marketing, 'studio/luport-studio']],
  games: [[flat, 'luport-games.github.io/public'], [marketing, 'games/luport-games/public']],
  consulting: [[flat, 'luport-consulting-site'], [marketing, 'consulting/luport-consulting']],
};
const base = (name) => {
  const hit = LAYOUTS[name].map(([root, dir]) => join(root, dir)).find((d) => existsSync(join(d, 'js', 'app.js')));
  if (!hit) throw new Error(`${name}: Startseite nicht gefunden (${LAYOUTS[name].map(([r, d]) => join(r, d)).join(', ')})`);
  return hit;
};
const COPIES = Object.fromEntries(Object.keys(LAYOUTS).map((n) => [n, [join(base(n), 'js/app.js'), join(base(n), 'css/style.css')]]));
const rd = (p) => readFileSync(p, 'utf8');

test('app.js und style.css sind in allen fünf Startseiten byte-gleich', () => {
  for (const i of [0, 1]) {
    const ref = rd(COPIES['luport.de'][i]);
    for (const [name, files] of Object.entries(COPIES)) assert.equal(rd(files[i]), ref, `${name}: ${files[i]}`);
  }
});

test('style.css kennt den Consulting-Akzent (violett)', () => {
  assert.match(rd(COPIES.consulting[1]), /html\[data-site="consulting"\]\{--neon:#a78bfa;--neon-2:#c4b5fd;--neon-rgb:167,139,250\}/);
});

// ---- Helfer aus app.js herausschneiden und mit festem "location" ausführen ----
function helpers(loc) {
  const src = rd(COPIES.consulting[0]);
  const m = /\/\* >>> frame-origin helpers \*\/([\s\S]*?)\/\* <<< frame-origin helpers \*\//.exec(src);
  assert.ok(m, 'Marker frame-origin helpers fehlen');
  const ctx = { location: loc, URL };
  vm.runInNewContext(m[1] + ';this.trustedOrigin=trustedOrigin;this.frameTarget=frameTarget;this.heightFromMessage=heightFromMessage;', ctx);
  return ctx;
}
const prod = { origin: 'https://consulting.luport.de', protocol: 'https:', hostname: 'consulting.luport.de', href: 'https://consulting.luport.de/' };
const local = { origin: 'http://localhost:8715', protocol: 'http:', hostname: 'localhost', href: 'http://localhost:8715/' };
const file = { origin: 'null', protocol: 'file:', hostname: '', href: 'file:///x/index.html' };

test('trustedOrigin: gleiche Herkunft und luport.de ja, Fremde nein', () => {
  const h = helpers(prod);
  assert.ok(h.trustedOrigin('https://consulting.luport.de'));
  assert.ok(h.trustedOrigin('https://luport.de'));
  assert.ok(!h.trustedOrigin('https://evil.example'));
  assert.ok(!h.trustedOrigin('https://luport.de.evil.example'));
  assert.ok(!h.trustedOrigin('http://luport.de'));
  assert.ok(!h.trustedOrigin('http://localhost:8711'), 'localhost nur bei lokaler Vorschau');
  assert.ok(!h.trustedOrigin('null'));
});

test('trustedOrigin: lokale Vorschau erlaubt localhost-Ports, file:// bleibt wie bisher', () => {
  const l = helpers(local);
  assert.ok(l.trustedOrigin('http://localhost:8711'));
  assert.ok(l.trustedOrigin('http://127.0.0.1:8711'));
  assert.ok(!l.trustedOrigin('https://evil.example'));
  const f = helpers(file);
  assert.ok(f.trustedOrigin('null'));
  assert.ok(!f.trustedOrigin('https://evil.example'));
});

test('frameTarget: Ziel-Origin aus der Frame-URL', () => {
  const h = helpers(prod);
  assert.equal(h.frameTarget('https://luport.de/file-aggregator/'), 'https://luport.de');
  assert.equal(h.frameTarget('/cerebro/'), 'https://consulting.luport.de');
  assert.equal(h.frameTarget('about:blank'), '*');
  assert.equal(helpers(file).frameTarget('cerebro/index.html'), '*');
});

test('heightFromMessage: nimmt h und height, prüft Quelle und Herkunft', () => {
  const h = helpers(prod);
  const win = {};
  const msg = (data, origin = 'https://luport.de', source = win) => ({ data, origin, source });
  assert.equal(h.heightFromMessage(msg({ type: 'luport:height', h: 640 }), win), 640);
  assert.equal(h.heightFromMessage(msg({ type: 'luport:height', height: 700 }, 'https://consulting.luport.de'), win), 700);
  assert.equal(h.heightFromMessage(msg({ type: 'luport:height', h: 640 }, 'https://evil.example'), win), 0);
  assert.equal(h.heightFromMessage(msg({ type: 'luport:height', h: 640 }, 'https://luport.de', {}), win), 0);
  assert.equal(h.heightFromMessage(msg({ type: 'other', h: 640 }), win), 0);
  assert.equal(h.heightFromMessage(msg({ type: 'luport:height', h: 'x' }), win), 0);
  assert.equal(h.heightFromMessage(msg({ type: 'luport:height', h: -5 }), win), 0);
  assert.equal(h.heightFromMessage(msg(null), win), 0);
});

test('app.js: nur erlaubte feste URLs, keine externen Skripte', () => {
  const src = rd(COPIES.consulting[0]).replace(/http:\/\/www\.w3\.org\/\d+\/svg/g, '');
  assert.ok(!/https?:\/\/(?!luport\.de|games\.luport\.de)/.test(src));
  assert.ok(existsSync(COPIES.consulting[0]));
});

test('jede Karte öffnet ihre Detailseite im Viewer: kein external/href, keine Detailkarte, kein Link nach außen', () => {
  const src = rd(COPIES.consulting[0]);
  assert.doesNotMatch(src, /isExternal|renderDetail|\$\('detail'\)|a\.target='_blank'/);
  assert.match(src, /if\(!soon\)\{a\.href='#'\+encodeURIComponent\(p\.id\);/);
  assert.match(src, /if\(PROJECTS\[i\]\.id===id&&!PROJECTS\[i\]\.soon\)return PROJECTS\[i\];/);
  assert.doesNotMatch(rd(COPIES.consulting[1]), /\.detail|\.dcta/);
  assert.doesNotMatch(rd(join(base('consulting'), 'index.html')), /id="detail"/);
});

// ---- Robustheit: fremde Frames, kaputter Hash, Escaping ----
function slice(src, from, to) {
  const a = src.indexOf(from), b = src.indexOf(to, a);
  assert.ok(a > -1 && b > a, `Abschnitt ${from} fehlt`);
  return src.slice(a, b);
}

test('attachFit: Frame fremder Herkunft wirft nicht und meldet luport:measure', () => {
  const src = rd(COPIES.consulting[0]);
  const code = slice(src, 'function attachFit', '/* embedded pages report');
  const sent = [];
  const win = new Proxy({}, {
    has() { throw new Error('SecurityError'); },
    get(_t, k) {
      if (k === 'document') throw new Error('SecurityError');
      if (k === 'addEventListener') throw new Error('SecurityError');
      if (k === 'postMessage') return (m, o) => sent.push([m, o]);
    },
  });
  const ctx = { fitObserver: null, state: { frameUrl: 'https://luport.de/file-aggregator/' }, location: { href: 'https://consulting.luport.de/' }, URL, fitFrame() {} };
  vm.runInNewContext(slice(src, 'function frameTarget', '/* height (px)') + code + ';this.attachFit=attachFit;', ctx);
  assert.doesNotThrow(() => ctx.attachFit({ contentWindow: win }));
  assert.equal(JSON.stringify(sent), JSON.stringify([[{ type: 'luport:measure' }, 'https://luport.de']]));
});

test('showProject: Sprache wird vor attachFit gesendet', () => {
  assert.match(rd(COPIES.consulting[0]), /frame\.onload=function\(\)\{markEmbedded\(frame\);sendLangToFrame\(\);attachFit\(frame\);\}/);
});

test('route: kaputter Hash lässt die Seite nicht leer', () => {
  const src = rd(COPIES.consulting[0]);
  const ctx = { location: { hash: '#%E0%A4%A' }, findProject: () => null, state: { openId: null }, $: () => ({ classList: { contains: () => false } }), showHome() {}, showProject() {} };
  vm.runInNewContext(slice(src, 'function route', 'var BASE_TITLE') + ';this.route=route;', ctx);
  assert.doesNotThrow(() => ctx.route());
});

test('renderCards: thumb und desc laufen durch esc()', () => {
  const src = rd(COPIES.consulting[0]);
  assert.match(src, /src="'\+esc\(p\.thumb\)\+'"/);
  assert.match(src, /esc\(p\.desc\.de\)/);
  assert.match(src, /esc\(p\.desc\.en\)/);
});
