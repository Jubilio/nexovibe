const { test } = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const fs = require('node:fs');

const source = fs.readFileSync('src/lib/season.ts', 'utf8');
const api = {};
new Function('exports', ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText)(api);

function run(isoDate) {
  const attrs = {};
  const links = [
    { rel: 'icon', href: '/icon.svg', type: 'image/svg+xml' },
    { rel: 'icon', href: '/icon.png', type: 'image/png' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
  ];
  const document = {
    documentElement: { setAttribute: (k, v) => { attrs[k] = v; } },
    querySelectorAll: () => links,
  };
  const RealDate = Date;
  class FakeDate extends RealDate { constructor() { super(isoDate); } }
  new Function('document', 'Date', api.christmasSeasonScript)(document, FakeDate);
  return { season: attrs['data-season'], hrefs: links.map(l => l.href) };
}

test('Christmas icon from 1 December to 1 January, every year', () => {
  for (const day of ['2026-12-01T00:00', '2026-12-25T12:00', '2026-12-31T23:59', '2027-01-01T23:59', '2030-12-15T08:00']) {
    const r = run(day);
    assert.equal(r.season, 'natal', day);
    assert.deepEqual(r.hrefs, ['/icon-natal.svg', '/icon-natal.svg', '/apple-touch-icon-natal.png'], day);
  }
});

test('normal icon the rest of the year', () => {
  for (const day of ['2026-11-30T23:59', '2027-01-02T00:00', '2027-06-15T12:00']) {
    const r = run(day);
    assert.equal(r.season, undefined, day);
    assert.deepEqual(r.hrefs, ['/icon.svg', '/icon.png', '/apple-touch-icon.png'], day);
  }
});

test('Christmas icon files exist', () => {
  assert.ok(fs.existsSync('public/icon-natal.svg'));
  assert.ok(fs.existsSync('public/apple-touch-icon-natal.png'));
});
