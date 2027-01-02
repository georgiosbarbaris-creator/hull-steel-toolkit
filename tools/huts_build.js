#!/usr/bin/env node
// Φτιάχνει το docs/overland/huts-world.txt από τα TSV του tools/huts_fetch.py (OpenStreetMap, ODbL).
// Χρήση: node tools/huts_build.js <φάκελος TSV> <φάκελος με npm: world-atlas, topojson-client, i18n-iso-countries> [YYYY-MM-DD]
// Γραμμή «#CC» = χώρα (ISO), μετά: lat,lon,είδος,σημαίες,υψόμετρο,όνομα. Η χώρα βγαίνει από πολύγωνα (Natural Earth 10m), κοντά σε σύνορα μπορεί να πέφτει έξω λίγα μέτρα.
'use strict';
const fs = require('fs'), path = require('path');
const [IN, PK] = [process.argv[2], process.argv[3]].map(x => path.resolve(x || '')), DATE = process.argv[4] || new Date().toISOString().slice(0, 10);
const topo = require(path.join(PK, 'world-atlas/countries-10m.json')), tj = require(path.join(PK, 'topojson-client')), A2 = Object.fromEntries(require(path.join(PK, 'i18n-iso-countries/codes.json')).map(c => [c[2], c[0]]));
const OUT = path.resolve(__dirname, '../docs/overland/huts-world.txt');
const NAMED = { Kosovo: 'XK', 'N. Cyprus': 'CY', Somaliland: 'SO', 'Siachen Glacier': '' };
const G = tj.feature(topo, topo.objects.countries).features.map(f => {
  const cc = f.id && A2[f.id] || NAMED[f.properties.name] || '', P = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  // δαχτυλίδι που περνάει τις 180° (Ρωσία): το ξετυλίγουμε, και το at() δοκιμάζει και lo+360
  P.forEach((r, i) => { P[i] = r.map(l => { let k = 0; return l.map((p, j) => { if (j) { const d = p[0] - l[j - 1][0]; if (d < -180) k += 360; else if (d > 180) k -= 360; } return [p[0] + k, p[1]]; }); }); });
  return P.map(r => { const X = r[0].map(p => p[0]), Y = r[0].map(p => p[1]); return { cc, r, b: [Math.min(...Y), Math.min(...X), Math.max(...Y), Math.max(...X)] }; });
}).flat();
const inside = (la, lo, r) => { let c = false; for (const l of r) for (let i = 0, j = l.length - 1; i < l.length; j = i++) { const a = l[i], b = l[j]; if ((a[1] > la) !== (b[1] > la) && lo < (b[0] - a[0]) * (la - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
const at = (la, lo0) => { for (const g of G) for (const lo of [lo0, lo0 + 360, lo0 - 360]) if (la >= g.b[0] && la <= g.b[2] && lo >= g.b[1] && lo <= g.b[3] && inside(la, lo, g.r)) return g.cc; return null; };
// παράκτια σημεία που πέφτουν λίγο έξω από το πολύγωνο: ψάχνουμε γύρω
const near = (la, lo) => { let c = at(la, lo); for (const d of [.01, .03, .06, .12, .25, .5, .8]) for (let a = 0; a < 16 && c === null; a++) c = at(la + d * Math.sin(a * Math.PI / 8), lo + d * Math.cos(a * Math.PI / 8) / Math.max(.2, Math.cos(la * Math.PI / 180))); return c || ''; };
// αμφισβητούμενες περιοχές: Κασμίρ/Λαντάκ χωρίς χώρα («ZZ»), Κριμαία Ουκρανία (ψήφισμα ΟΗΕ 68/262)
const country = (la, lo) => la > 32.3 && la < 37.1 && lo > 72.5 && lo < 80.4 && ['IN', 'PK', 'CN', ''].includes(at(la, lo) || '') && !(lo < 74 && la < 34.6) && !(la < 33.2 && lo > 75.5 && lo < 78.3) ? 'ZZ' : la > 44.3 && la < 46.05 && lo > 32.4 && lo < 36.65 && at(la, lo) === 'RU' ? 'UA' : near(la, lo) || 'ZZ';
const no = v => /^(no|none|0|false)$/i.test(v || ''), yes = v => !!v && !no(v);
const by = {}, seen = new Map(), st = { in: 0, priv: 0, dead: 0, dup: 0 };
for (const f of fs.readdirSync(IN).filter(f => /^\d\d\.tsv$/.test(f)).sort()) {
  const L = fs.readFileSync(path.join(IN, f), 'utf8').split('\n').filter(Boolean), H = L.shift().split('\t').map(h => h.replace(/^@/, ''));
  for (const l of L) {
    const c = l.split('\t'), o = {}; H.forEach((h, i) => { o[h] = (c[i] || '').trim().replace(/^"([\s\S]*)"$/, (m, t) => t.replace(/""/g, '"')); });
    const la = +o.lat, lo = +o.lon; if (!o.lat || !o.lon || !isFinite(la) || !isFinite(lo)) continue; st.in++;
    if (/^(private|no|military)$/i.test(o.access)) { st.priv++; continue; }
    if (yes(o.disused) || yes(o.abandoned) || yes(o.ruins)) { st.dead++; continue; }
    const t = o.tourism, kind = t === 'alpine_hut' ? 0 : t === 'wilderness_hut' || o.shelter_type === 'basic_hut' ? 1 : 2;
    let fl = 0;
    if (no(o.fee)) fl |= 2; else if (yes(o.fee)) fl |= 1;
    if (yes(o.drinking_water)) fl |= 4; if (yes(o.toilets)) fl |= 8; if (yes(o.fireplace) || yes(o.stove)) fl |= 16;
    if (yes(o.mattress) || +o.beds > 0 || +o.capacity > 0) fl |= 32; if (yes(o.winter_room)) fl |= 64;
    if (yes(o.locked) || /^(required|yes)$/i.test(o.reservation) || /^(permit|members|customers)$/i.test(o.access) && kind) fl |= 128;
    const e = parseFloat(String(o.ele).replace(',', '.')), el = isFinite(e) && e > -430 && e < 8000 ? Math.round(e) : '';
    const n = (o['name:en'] && !/[A-Za-zΑ-Ωα-ωÀ-ž]/.test(o.name) ? o['name:en'] : o.name || o['name:en'] || '').replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60).replace(/^#+/, '');
    const g = (a, b) => Math.round(a * 1000) + ',' + Math.round(b * 1000); let dup = null;
    for (const da of [-1, 0, 1]) for (const db of [-1, 0, 1]) { const x = seen.get(g(la + da / 1000, lo + db / 1000)); if (x && (x[5] === n || !x[5] || !n)) dup = x; }
    if (dup) { dup[3] |= fl; dup[2] = Math.min(dup[2], kind); dup[5] = dup[5] || n; if (dup[4] === '') dup[4] = el; st.dup++; continue; }
    const r = [la.toFixed(4), lo.toFixed(4), kind, fl, el, n]; seen.set(g(la, lo), r); const cc = country(la, lo); (by[cc] = by[cc] || []).push(r);
  }
}
const K = Object.keys(by).sort(); let T = 0; const kc = [0, 0, 0];
let s = '';for (const c of K) { by[c].sort((a, b) => b[0] - a[0]); T += by[c].length; by[c].forEach(r => kc[r[2]]++); s += '#' + c + '\n' + by[c].map(r => r.join(',')).join('\n') + '\n'; }
fs.writeFileSync(OUT, '#@' + DATE + '\n' + s);
console.log(T, 'καταφύγια,', K.length, 'χώρες, είδη', kc, st, (s.length / 1e6).toFixed(2), 'MB');
console.log(K.map(c => c + ':' + by[c].length).sort((a, b) => b.split(':')[1] - a.split(':')[1]).join(' '));
