#!/usr/bin/env node
// Φτιάχνει τα αρχεία camper stops της Overland’s Habit από τα TSV του tools/camper_fetch.py (OpenStreetMap, ODbL).
// Χρήση: node tools/camper_build.js <φάκελος με CC.tsv> [YYYY-MM-DD]
// Γράφει docs/overland/camper/CC.txt (lat,lon,είδος,flags,όνομα) και docs/overland/camper-index.js.
'use strict';
const fs = require('fs'), path = require('path');
const IN = path.resolve(process.argv[2] || ''), DATE = process.argv[3] || new Date().toISOString().slice(0, 10);
const APP = path.resolve(__dirname, '../docs/overland'), OUT = path.join(APP, 'camper');
const yes = v => !!v && !/^(no|none|0|false)$/i.test(v);
const isYes = v => /^(yes|only|designated|true)$/i.test(v || '');
// όρια ανά χώρα: κρατάμε την κύρια επικράτεια, όχι υπερπόντια εδάφη [νότος, βορράς, δύση, ανατολή]
const BOX = { US: [18.8, 72, -180, -66], CA: [41, 84, -142, -52], AU: [-44, -9, 112, 154] }, EU = [27, 82, -32, 52];
// όσες χώρες δεν υπάρχουν στον φάκελο εισόδου μένουν όπως είναι
const idx = (() => { try { return JSON.parse(fs.readFileSync(path.join(APP, 'camper-index.js'), 'utf8').match(/const CSI=(\{.*\});/)[1]); } catch (e) { return {}; } })(); let total = 0; const rows = {}, bad = [];
for (const f of fs.readdirSync(IN).filter(f => /^[A-Z]{2}\.tsv$/.test(f)).sort()) {
  const cc = f.slice(0, 2), L = fs.readFileSync(path.join(IN, f), 'utf8').split('\n').filter(Boolean), H = (L.shift() || '').split('\t').map(h => h.replace(/^@/, ''));
  if (!H.includes('lat') || !H.includes('tourism')) { bad.push(cc + ': κεφαλίδα'); continue; }
  const out = [], seen = new Map(), B = BOX[cc] || EU;
  for (const l of L) {
    const c = l.split('\t'), o = {}; H.forEach((h, i) => { o[h] = (c[i] || '').trim().replace(/^"([\s\S]*)"$/, (m, t) => t.replace(/""/g, '"')); });
    const la = +o.lat, lo = +o.lon; if (!o.lat || !o.lon || !(la > B[0] && la < B[1] && lo > B[2] && lo < B[3])) continue;
    if (/^(private|no|military)$/i.test(o.access) || /^only$/i.test(o.permanent_camping) || isYes(o.group_only) || isYes(o.scout)) continue;
    const basic = isYes(o.backcountry) || /^basic$/i.test(o.camp_site), kind = o.tourism === 'caravan_site' ? 0 : basic ? 2 : 1;
    if (kind === 1 && /^no$/i.test(o.caravans) && /^no$/i.test(o.motorhome) && /^no$/i.test(o.tents)) continue;
    let fl = 0;
    if (/^no$/i.test(o.fee)) fl |= 2; else if (yes(o.fee)) fl |= 1;
    if (yes(o.tents)) fl |= 4; if (yes(o.drinking_water)) fl |= 8; if (yes(o.toilets)) fl |= 16;
    if (yes(o.shower)) fl |= 32; if (yes(o.power_supply)) fl |= 64; if (yes(o.sanitary_dump_station)) fl |= 128;
    const n = (o['name:en'] && !/[A-Za-zΑ-Ωα-ωÀ-ž]/.test(o.name) ? o['name:en'] : o.name || o['name:en'] || '').replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60).replace(/^[^\p{L}\p{N}]+$/u, '');
    // διπλό: ίδιο είδος και όνομα σε ~200 μ. (σημείο + περίγραμμα του ίδιου χώρου)
    const k = kind + '|' + n.toLowerCase() + '|', g = (a, b) => k + Math.round(a * 500) + ',' + Math.round(b * 500); let dup = null;
    for (const da of [-1, 0, 1]) for (const db of [-1, 0, 1]) { const x = seen.get(g(la + da / 500, lo + db / 500)); if (x) dup = x; }
    if (dup) { dup[3] |= fl; continue; }
    const r = [la.toFixed(4), lo.toFixed(4), kind, fl, n]; seen.set(g(la, lo), r); out.push(r);
  }
  if (!out.length) { bad.push(cc + ': 0'); continue; }
  out.sort((a, b) => b[0] - a[0] || a[1] - b[1]); rows[cc] = out;
  const la = out.map(r => +r[0]), lo = out.map(r => +r[1]), mn = a => a.reduce((x, y) => Math.min(x, y)), mx = a => a.reduce((x, y) => Math.max(x, y));
  idx[cc] = { n: out.length, b: [mn(la), mn(lo), mx(la), mx(lo)].map(x => +x.toFixed(2)) }; total += out.length;
}
if (!total) { console.error('Κανένα σημείο', bad); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });
for (const cc in rows) fs.writeFileSync(path.join(OUT, cc + '.txt'), rows[cc].map(r => r.join(',')).join('\n') + '\n');
fs.writeFileSync(path.join(APP, 'camper-index.js'), `/* Camper stops και κάμπινγκ: πλήθος και όρια ανά χώρα. Δεδομένα © OpenStreetMap contributors, ODbL. Φτιάχνεται από tools/camper_build.js */\nconst CSD_T=${JSON.stringify(DATE)};\nconst CSI=${JSON.stringify(Object.fromEntries(Object.entries(idx).sort()))};\n`);
console.log(total, 'σημεία,', Object.keys(rows).length, 'χώρες', bad.length ? 'ΠΡΟΣΟΧΗ ' + bad.join(' · ') : ''); console.log(Object.entries(idx).map(([k, v]) => k + ':' + v.n).join(' '));
