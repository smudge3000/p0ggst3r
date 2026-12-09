'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const previewRoot = path.join(root, 'preview', 'v0.8.36');
const read = file => fs.readFileSync(path.join(previewRoot, file));
const html = read('index.html').toString('utf8');
const sw = read('sw.js').toString('utf8');
const manifest = JSON.parse(read('manifest.webmanifest').toString('utf8'));
assert.match(html, /aria-label="App version 0\.8\.36"/, 'candidate HTML has the v0.8.36 version label');
assert.ok(!html.includes('v0.8.29'), 'candidate preview does not retain stale v0.8.29 app labels');
assert.match(sw, /inaba-web-v0836-plan-first-flow-1/, 'candidate service-worker cache matches v0.8.36');
assert.ok(!sw.includes("'./manifest.webmanifest'") && !sw.includes("'./icon-192.png'") && !sw.includes("'./icon-512.png'"), 'isolated preview does not try to cache root-scoped manifest and icon paths');
const scripts = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/g)].map(m => m[1]);
for (const src of scripts) {
  if (/^(?:https?:)?\/\//.test(src)) continue;
  const file = src.replace(/^\.\//, '');
  assert.ok(fs.existsSync(path.join(previewRoot, file)), 'candidate script exists: ' + src);
}
const assetBlock = sw.match(/const ASSETS=\[([\s\S]*?)\];/);
assert.ok(assetBlock, 'candidate service worker declares an asset list');
const assets = [...assetBlock[1].matchAll(/['"]([^'"]+)['"]/g)].map(m => m[1]);
for (const asset of assets) {
  const file = asset.replace(/^\.\//, '');
  if (file === '') continue;
  assert.ok(fs.existsSync(path.join(previewRoot, file)), 'candidate offline asset exists: ' + asset);
}
for (const icon of manifest.icons || []) {
  assert.ok(fs.existsSync(path.join(previewRoot, icon.src)), 'candidate manifest icon exists: ' + icon.src);
}
// A historical preview is a frozen release, not a copy of the moving root.
// Verify the exact archived bytes using the manifest from the supplied baseline.
const crypto = require('node:crypto');
const pinned = JSON.parse(fs.readFileSync(path.join(root,'tests','preview-v0836-sha256.json'),'utf8'));
for (const [file, expected] of Object.entries(pinned)) {
  assert.equal(crypto.createHash('sha256').update(read(file)).digest('hex'), expected, 'frozen preview asset: '+file);
}
console.log('v0.8.36 preview integrity checks passed (' + scripts.length + ' scripts, ' + assets.length + ' offline assets).');
