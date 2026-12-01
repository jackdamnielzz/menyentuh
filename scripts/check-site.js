// Full check of the merged site. Usage: node check-all.js <site root>
const fs = require('fs');
const path = require('path');
const root = process.argv[2];
let fails = 0;
const fail = (m) => { fails++; console.log('FAIL ' + m); };
const pages = fs.readdirSync(root).filter((f) => f.endsWith('.html') && !f.startsWith('google'));
for (const f of pages) {
  const html = fs.readFileSync(path.join(root, f), 'utf8');
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  for (const b of blocks) {
    try { JSON.parse(b[1]); } catch (e) { fail(f + ' JSON-LD does not parse'); }
    if (/streetAddress|Albatroslaan/.test(b[1])) fail(f + ' street address in JSON-LD');
  }
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    let u = m[1];
    if (/^(https?:|mailto:|tel:|#|data:)/.test(u)) {
      const own = u.match(/^https:\/\/www\.menyentuh\.nl\/(.*)$/);
      if (!own) continue;
      u = '/' + own[1];
    }
    u = u.split('#')[0].split('?')[0];
    if (u === '' || u === '/') continue;
    if (u.startsWith('/api/')) continue;
    const target = path.join(root, u.replace(/^\//, ''));
    if (!fs.existsSync(target)) fail(f + ' broken link ' + m[1]);
    else if (!path.extname(u)) fail(f + ' link without extension ' + m[1]);
  }
  if (html.includes('?v=20261120')) fail(f + ' old asset version');
  if (f !== 'beheer-afspraken.html' && f !== '404.html' && f !== 'over.html') {
    if (!/rel="canonical"/.test(html)) fail(f + ' no canonical');
    if (!/og:url/.test(html)) fail(f + ' no og:url');
  }
  if (/<footer/.test(html) && !html.includes('tel:+31657768109')) fail(f + ' footer without phone');
  const h1 = (html.match(/<h1/g) || []).length;
  if (f !== 'beheer-afspraken.html' && h1 !== 1) fail(f + ' has ' + h1 + ' h1');
}
const sm = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const locs = [...sm.matchAll(/<loc>https:\/\/www\.menyentuh\.nl\/(.*?)<\/loc>/g)].map((m) => m[1]);
for (const l of locs) if (l && !fs.existsSync(path.join(root, l))) fail('sitemap lists missing ' + l);
console.log('pages ' + pages.length + ', sitemap urls ' + locs.length);
console.log(fails ? 'RESULT FAIL ' + fails : 'RESULT PASS');
process.exit(fails ? 1 : 0);
