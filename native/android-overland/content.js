// Περιεχόμενο της έκδοσης Android: αντίγραφο του docs/overland ΧΩΡΙΣ οδηγίες πρώτων βοηθειών.
// Γιατί: το Google Play θεωρεί το «Emergency and first aid» ιατρική κατηγορία και ζητάει λογαριασμό οργανισμού
// (support.google.com/googleplay/android-developer/answer/10788890). Απόφαση του Καπετάνιου 22/12/2026: μόνο στο Android.
// Το docs/overland (web, iPhone) ΔΕΝ αλλάζει. Αν αλλάξει κείμενο που ψάχνουμε εδώ, το build σταματάει με μήνυμα.
// Χρήση: node content.js <φάκελος εξόδου>
const fs = require('fs'), path = require('path'), vm = require('vm');
const SRC = path.join(__dirname, '../../docs/overland'), OUT = path.resolve(process.argv[2] || path.join(__dirname, 'build/content'));
const die = m => { console.error('content.js: ' + m); process.exit(1); };
fs.rmSync(OUT, { recursive: true, force: true }); fs.cpSync(SRC, OUT, { recursive: true });
const rd = f => fs.readFileSync(path.join(OUT, f), 'utf8'), wr = (f, s) => fs.writeFileSync(path.join(OUT, f), s);
// αντικατάσταση που πρέπει να βρεθεί ακριβώς μία φορά
const sub = (s, a, b, w) => { const n = s.split(a).length - 1; if (n !== 1) die(`${w}: βρέθηκε ${n} φορές: ${String(a).slice(0, 70)}`); return s.replace(a, () => b); };
const cut = (s, from, to, b, w) => { const i = s.indexOf(from), j = s.indexOf(to, i); if (i < 0 || j < 0) die(`${w}: δεν βρέθηκε ${from.slice(0, 50)}`); return s.slice(0, i) + b + s.slice(j); };
// αντικείμενο JS μέσα σε αρχείο: διαβάζεται, αλλάζει, ξαναγράφεται ως JSON
function edit(f, head, fn) {
  const s = rd(f), i = s.indexOf(head) + head.length; if (i < head.length) die(f + ': δεν βρέθηκε ' + head);
  let d = 0, q = '', j = i;
  for (; j < s.length; j++) { const c = s[j]; if (q) { if (c === '\\') j++; else if (c === q) q = ''; } else if (c === '"' || c === "'" || c === '`') q = c; else if (c === '{' || c === '[') d++; else if ((c === '}' || c === ']') && !--d) { j++; break; } }
  const o = JSON.parse(JSON.stringify(vm.runInNewContext('(' + s.slice(i, j) + ')'))); fn(o); wr(f, s.slice(0, i) + JSON.stringify(o) + s.slice(j));
}

/* ---------- SOS: μένουν τα τηλέφωνα, η θέση και τα σήματα ---------- */
wr('index.html', cut(rd('index.html'), ' <h3>🩹 Πρώτες βοήθειες, τα βασικά</h3>', '`;upd()}', '', 'SOS'));

/* ---------- Καρτέλα ανάγκης (αλλεργίες, φάρμακα, παθήσεις): ιατρικά στοιχεία, φεύγει όλη ---------- */
fs.rmSync(path.join(OUT, 'ice.js'));
let ix = sub(rd('index.html'), '<script src="ice.js"></script>\n', '', 'ice script'); ix = sub(ix, "if(a==='ice'&&typeof icPage==='function')return icPage(b);", '', 'ice route');
wr('index.html', cut(ix, " ${typeof icPage==='function'?`<button class=\"row\" onclick=\"go('ice')\">", ' <button class="row" onclick="go(\'phr\')">', '', 'ice row'));

wr('sw.js', sub(rd('sw.js'), '"ice.js",', '', 'sw ice'));

/* ---------- Λίστες εξοπλισμού ---------- */
let d = cut(rd('data.js'), '/* ---------- SOS: πρώτες βοήθειες', '/* ---------- Ακαδημία', '', 'AID');
d = cut(d, " {id:'med',", " {id:'nav',", " {id:'med',e:'🦺',n:'Ασφάλεια',i:['Φαρμακείο αυτοκινήτου','Θερμική κουβέρτα']},\n", 'λίστα med');
d = sub(d, "'Κάρτα ιατρικού ιστορικού όλων',", '', 'docs'); d = sub(d, "'Χάπι ναυτίας',", '', 'kids'); wr('data.js', d);

/* ---------- Ακαδημία ---------- */
const DROP = ['c35_firstaid', 'exo_firstaid', 'c1214_scene', 'c1214_panic', 'c57_motion'];
const PARA = { c89_light: [4], c1216_tell_someone: [4], c12_first: [3, 4], exo_heater: [4, 5], exo_warmnight: [6] };      // ενότητες που φεύγουν (πάντα οι τελευταίες, για να μένουν σωστές οι εικόνες)
const QUIZ = { c89_light: [2], c1216_tell_someone: [1], c12_first: [2], exo_heater: [1, 2], exo_planb: [1] };
const BUL = { exo_planb: { 1: [3, 4], 2: [0, 1, 2] }, c1011_animals: { 5: [1] }, c1214_crash: { 0: [1, 2] } };             // κουκκίδες που φεύγουν
const NAME = {
  el: { exo_heater: 'Θέρμανση και μονοξείδιο', c1216_tell_someone: 'Άφησε το πλάνο σου σε κάποιον', c1011_mech_engine: 'Μηχανή, ρεύμα, καύσιμο: επισκευές στο πεδίο' },
  en: { exo_heater: 'Heating and carbon monoxide', c1216_tell_someone: 'Leave your plan with someone', c1011_mech_engine: 'Engine, power, fuel: field repairs' } };
const HEAD = {
  el: { exo_planb: { 1: 'Νερό, κεραυνός, αέρας, μονοξείδιο', 2: 'Σκύλοι, τροχαίο, χάθηκα' }, c1011_animals: { 5: 'Φίδια, λύσσα' } },
  en: { exo_planb: { 1: 'Water, lightning, wind, carbon monoxide', 2: 'Dogs, accidents, getting lost' }, c1011_animals: { 5: 'Snakes, rabies' } } };
const BODY = {
  el: { c89_alt: { 2: 'Ψηλά κουράζεσαι πιο γρήγορα. Κόψε ρυθμό σε κουραστικές δουλειές όπως σκάψιμο ή ανάκτηση και κάνε στάσεις. Αν δεν νιώθεις καλά, κατέβα χαμηλότερα.' } },
  en: { c89_alt: { 2: 'You tire faster up high. Slow down on tiring work such as digging or recovery and take breaks. If you do not feel well, go lower.' } } };
const lessons = lg => A => {
  const by = Object.fromEntries(A.lessons.map(l => [l.id, l])); for (const id of [...DROP, ...Object.keys(PARA), ...Object.keys(BUL)]) if (!by[id]) die('λείπει το μάθημα ' + id);
  A.lessons = A.lessons.filter(l => !DROP.includes(l.id));
  for (const id in BODY[lg]) for (const k in BODY[lg][id]) by[id].p[k][1] = BODY[lg][id][k];
  for (const id in BUL) for (const k in BUL[id]) by[id].p[k][1] = by[id].p[k][1].split('<br>').filter((x, i) => !BUL[id][k].includes(i)).join('<br>');
  for (const id in HEAD[lg]) for (const k in HEAD[lg][id]) by[id].p[k][0] = HEAD[lg][id][k];
  for (const id in PARA) { if (by[id].p.length !== PARA[id][0] + PARA[id].length) die('άλλαξαν οι ενότητες του ' + id); by[id].p.length = PARA[id][0]; }
  for (const id in QUIZ) by[id].q = by[id].q.filter((x, i) => !QUIZ[id].includes(i));
  for (const id in NAME[lg]) by[id].n = NAME[lg][id];
  for (const l of A.lessons) for (const p of l.p) p[1] = p[1].replace('σε προστατεύει από κρυοπαγήματα', 'σε προστατεύει οριακά').replace('it protects you from frostbite', 'it barely protects you').replace('warning triangle, first aid, 112', 'warning triangle, 112').replace('τρίγωνο, φαρμακείο, 112', 'τρίγωνο, 112');
  // ευρετήριο βιβλίου: ίδιο πλήθος γραμμών στις δύο γλώσσες (ταιριάζουν με τη σειρά)
  A.coverage = (A.coverage || []).map(c => { c[1] = c[1].replace(/, φαρμακείο\)|, first-aid kit\)/, ')').replace(/ \/ (Υποθερμία και κρυοπαγήματα|Hypothermia and frostbite)/, ''); if (Array.isArray(c[2])) c[2] = c[2].filter(x => !DROP.includes(x)); return c; });
  return A;
};
const COVX = /^(Το φαρμακείο \(βάση|The first-aid kit \(base)/;
let medKeys = [];
edit('academy-data.js', 'const ACAD=', A => { medKeys = A.lists.med; lessons('el')(A); A.coverage = A.coverage.filter(c => !COVX.test(c[1])); A.lists.med = []; A.lists.docs = A.lists.docs.filter(x => !/ιατρικού/.test(x)); for (const k in A.lists) A.lists[k] = A.lists[k].filter(x => !/υπογλυκαιμ|αλλεργίες/.test(x)); });
edit('academy-en.js', 'const E=', A => { lessons('en')(A); A.coverage = A.coverage.filter(c => !COVX.test(c[1])); });
let im = rd('acad-img.js'); for (const id of DROP) im = im.replace(new RegExp(`^${id}:\\[[\\s\\S]*?(?=^(?:\\w+:\\[|\\}\\);|\\};))`, 'm'), ''); wr('acad-img.js', im);

/* ---------- Εξοπλισμός ---------- */
edit('equip-data.js', 'const EQD=', Q => {
  delete Q.cards.comms_firstaid; const cm = Q.cats.find(c => c.cat === 'comms'); cm.order = cm.order.filter(x => x !== 'comms_firstaid');
  cm.en.intro = sub(cm.en.intro, 'puts out fires, dresses wounds, detects', 'puts out fires, detects', 'comms en'); cm.el.intro = sub(cm.el.intro, 'σβήνει, δένει πληγές, ανιχνεύει', 'σβήνει φωτιές, ανιχνεύει', 'comms el');
  const T = (id, lg, a, b) => { Q.cards[id][lg] = JSON.parse(sub(JSON.stringify(Q.cards[id][lg]), a, b, id + ' ' + lg)); };
  T('packs_solo', 'en', 'First aid kit with tourniquet, haemostatic gauze, elastic bandages, personal medicines for 3 extra days', 'First aid kit');
  T('packs_solo', 'el', 'Φαρμακείο με τουρνικέ, αιμοστατική γάζα, ελαστικούς επιδέσμους, προσωπικά φάρμακα για 3 μέρες παραπάνω', 'Φαρμακείο');
  T('packs_solo', 'en', '"Branded, certified tourniquet, not a copy",', '');
  Q.cards.packs_solo.el = JSON.parse(JSON.stringify(Q.cards.packs_solo.el), (k, v) => Array.isArray(v) ? v.filter(x => !/τουρνικέ|tourniquet/i.test(x)) : v);
  T('packs_family', 'en', "First aid kit with children's fever medicine, thermometer, tick tweezers", 'First aid kit');
  T('packs_family', 'el', 'Φαρμακείο με παιδικά αντιπυρετικά, θερμόμετρο, τσιμπιδάκι για κρότωνες', 'Φαρμακείο');
  T('packs_family', 'en', '"First aid kit checked with the paediatrician for doses",', ''); T('packs_family', 'el', '"Φαρμακείο ελεγμένο από τον παιδίατρο για δοσολογίες",', '');
  T('packs_order', 'en', 'a first aid course, ', ''); T('packs_order', 'el', 'μάθημα πρώτων βοηθειών, ', '');
  T('comms_phonesos', 'en', '"Fill in Medical ID and emergency contacts"', '"Fill in your emergency contacts"'); T('comms_phonesos', 'el', 'το Ιατρικό προφίλ (Medical ID) και ', '');
  T('packs_essentials', 'en', 'First aid kit with your personal medicines', 'First aid kit'); T('packs_essentials', 'el', 'Φαρμακείο με τα προσωπικά σου φάρμακα', 'Φαρμακείο');
});
let ti = rd('tool-img.js'); wr('tool-img.js', sub(ti, "comms_firstaid:[eR('c12_first')],", '', 'tool-img'));

for (const f of ['calc/grade/en.js', 'calc/grade/tips.js']) wr(f, rd(f).replace('Πρώτες βοήθειες, φακός', 'Φαρμακείο, φακός').replace('First aid, head torch', 'First aid kit, head torch'));
let im2 = rd('acad-img.js'); wr('acad-img.js', sub(im2, 'νερό και πρώτες βοήθειες.', 'νερό και φαρμακείο.', 'acad-img'));

/* ---------- Walk-round: το φαρμακείο μόνο ως έλεγχος αντικειμένου ---------- */
edit('walk-guide.js', 'const WKGUIDE=', W => { W['4_3'] = {
  el: { what: 'Κάθε αυτοκίνητο έχει φαρμακείο.', how: '• Κοίτα ότι είναι στη θέση του και σφραγισμένο.<br>• Κοίτα την ημερομηνία λήξης στο κουτί.', ok: 'Στη θέση του, στεγνό, σε ισχύ, εύκολα προσβάσιμο.', bad: 'Λείπει, είναι ληγμένο ή κανείς δεν ξέρει πού είναι.', act: 'Αντικατάστησέ το πριν φύγεις.' },
  en: { what: 'Every car carries a first aid kit.', how: '• Check that it is in its place and sealed.<br>• Check the expiry date on the box.', ok: 'In its place, dry, in date, easy to reach.', bad: 'Missing, out of date, or nobody knows where it is.', act: 'Replace it before you leave.' } }; });

/* ---------- Η Αρχική γράφει την πραγματική έκδοση του Android (versionName) ---------- */
const VER = (fs.readFileSync(path.join(__dirname, 'build.gradle.kts'), 'utf8').match(/versionName = "([\d.]+)"/) || die('δεν βρέθηκε versionName'))[1];
{ const s = rd('phase.js'), re = /(<footer>Overland’s Habit v)[\d.]+( ·)/g; if ((s.match(re) || []).length !== 1) die('έκδοση στην Αρχική'); wr('phase.js', s.replace(re, `$1${VER}$2`)); }

/* ---------- Κείμενα που γράφουν «iPhone» ενώ ισχύουν και εδώ ---------- */
let pn = sub(rd('pnr.js'), 'Το iPhone δεν δίνει', 'Το κινητό δεν δίνει', 'pnr el'); wr('pnr.js', sub(pn, 'iPhone gives no GPS', 'The phone gives no GPS', 'pnr en'));

/* ---------- Λεξικό: φεύγουν οι μεταφράσεις κειμένων που δεν υπάρχουν πια ---------- */
const all = fs.readdirSync(OUT).filter(f => /\.(js|html)$/.test(f) && f !== 'en-ui.js').map(rd).join('\n');
const MED = /first.?aid|\bCPR\b|tourniquet|haemostat|antihist|antisep|painkill|medic(?!al assist)|nausea|hospital, 166|\bwound|bleed|^Fracture|sting relief|\bburn (?:oint|gel)|^Burn$|casualty|allerg|^Hypothermia|^Heatstroke|low blood sugar|ibuprof|thermometer|ointment|splint|defibr|compression|breathing/i;
let gone = 0; edit('en-ui.js', 'const I18N_EN=', D => { for (const k in D) if ((MED.test(D[k]) || medKeys.includes(k)) && !all.includes(k)) { delete D[k]; gone++; } D['Φαρμακείο αυτοκινήτου'] = 'Car first aid kit'; });

/* ---------- Τελικός έλεγχος: τίποτα από οδηγίες πρώτων βοηθειών μέσα στην εφαρμογή ---------- */
const BAD = /\bCPR\b|ΚΑΡΠΑ|tourniquet|τουρνικέ|haemostat|αιμοστατ|πρώτ(?:ες βοήθειες|ων βοηθειών)|first.aid (?:at once|saves|training|course)|recovery position|θωρακικές|chest compress|antihist|αντιισταμ|αντισταμ|painkill|αναλγητ|παυσίπον|frostbit|κρυοπαγ|adrenaline|αδρεναλίν|burn (?:gel|ointment)|εγκαυμάτων|κορτιζ|survival\/|υποθερμία<\/b>|hypothermia<\/b>|rewarm|icPage|\bAIDS\b|Medical ID|Ιατρική ταυτότητα|Καρτέλ(?:α|ες) ανάγκης|redcross\.org|sja\.org|resus\.org|nhs\.uk/gi;
const left = []; (function walk(p) { for (const f of fs.readdirSync(path.join(OUT, p), { withFileTypes: true })) { const q = path.join(p, f.name); if (f.isDirectory()) walk(q); else if (/\.(js|html)$/.test(f.name) && !/^lib\//.test(q)) { const s = rd(q); for (const m of s.matchAll(BAD)) left.push(q + ': …' + s.slice(Math.max(0, m.index - 60), m.index + 60).replace(/\n/g, ' ')); } } })('');
for (let i = left.length; i--;) if (/['#]cpr/.test(left[i])||/id="cpr"/.test(left[i])) left.splice(i, 1); // το πεδίο «κόστος ανά άτομο» λέγεται cpr
if (left.length) die(left.length + ' σημεία με πρώτες βοήθειες:\n' + left.join('\n'));
const c = vm.createContext({}); vm.runInContext(rd('data.js') + rd('academy-data.js') + ';globalThis.n=LESSONS.length+ACAD.lessons.length', c);
console.log(`content.js: OK, ${c.n} μαθήματα, ${gone} μεταφράσεις έφυγαν → ${OUT}`);
