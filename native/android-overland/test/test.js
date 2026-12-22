// Έλεγχος μέσα στην πραγματική εφαρμογή Android: πρώτο άνοιγμα χωρίς internet, όλες οι οθόνες, GPS, πίσω, screenshots.
const { _android } = require('playwright-core'), fs = require('fs'), { execSync } = require('child_process');
const PKG = 'gr.barbaris.overland', wait = t => new Promise(r => setTimeout(r, t)), bad = [];
const check = (n, ok, x) => { console.log((ok ? 'OK   ' : 'FAIL ') + n + (x !== undefined ? ' – ' + x : '')); if (!ok) bad.push(n); };
(async () => {
  // το launcher του emulator κολλάει μερικές φορές και το παράθυρό του «δεν ανταποκρίνεται» παίρνει το «Πίσω». Τα δικά μας ANR ελέγχονται στο logcat, στο τέλος.
  execSync('adb shell settings put global hide_error_dialogs 1; adb shell am force-stop com.google.android.apps.nexuslauncher');
  const [dev] = await _android.devices();
  const page = await (await dev.webView({ pkg: PKG }, { timeout: 60000 })).page();
  page.on('pageerror', e => { bad.push('pageerror ' + e); console.log('pageerror', e.message); });
  const ev = (f, a) => page.evaluate(f, a), shot = n => dev.screenshot({ path: 'out/' + n + '.png' });
  await wait(4000);
  await shot('00_first_run');
  check('native', await ev(() => window.NATIVE_APP) === 'android', await ev(() => location.href + ' · WebView ' + navigator.userAgent.match(/Chrome\/[\d.]+/)));
  check('offline', !(await ev(() => navigator.onLine)));
  check('πύλη όρων', await ev(() => !!document.querySelector('#tgate')));
  check('secure context', await ev(() => isSecureContext && !!crypto.subtle));
  const tools = await ev(() => TOOLS.flatMap(g => g[1].map(t => 't/' + t[0])).filter(x => !/night|awake/.test(x)));
  const seed = lang => ev(l => {
    LS.s('lang', l); LS.s('terms_ok', { v: TERMS_V, t: Date.now() });
    LS.s('vehs', [{ id: 'v1', name: l === 'en' ? 'My 4x4' : 'Το 4x4 μου', model: '4×4 wagon 3.0 diesel', curb: 2100, gvw: 2900, roof: 80, clr: 220, app: 32, dep: 25, brk: 22, wade: 700, side: '', track: 1.575, h: 1.88, wb: 2790, tyre: '265/65R17', pf: 32, pr: 35, tank: 87, fuel: 'diesel', cr: 10, co: 15, lock: 'LSD', winch: 4300, snork: 'όχι' }]);
    LS.s('vact', 'v1');
  }, lang);
  const open = async lang => { await seed(lang); await ev(() => location.replace(location.pathname + '?r=' + Date.now())); await wait(3500); check(lang + ' γλώσσα', await ev(() => LANG) === lang); };
  await open('en');
  for (const r of [...tools, 'home', 'tools', 'learn', 'convoy', 'garage', 'trip', 'map', 'sos', 'backup', 'legal']) {
    await ev(x => go(x), r); await wait(700);
    const len = await ev(() => document.querySelector('main').innerText.length + document.querySelectorAll('main iframe').length * 100);
    check('οθόνη ' + r, len > 40, len);
  }
  for (const r of ['home', 'legal']) { await ev(x => go(x), r); await wait(700); check('σύνδεσμος πολιτικής απορρήτου: ' + r, await ev(() => !!document.querySelector('main footer a[href$="/privacy/overland.html"]'))); }
  // έκδοση Google Play: η οθόνη SOS έχει μόνο τηλέφωνα, θέση και σήματα, και πουθενά οδηγίες πρώτων βοηθειών
  await ev(() => go('sos')); await wait(700); await shot('91_sos');
  const sos = await ev(() => document.querySelector('main').innerText); check('SOS χωρίς πρώτες βοήθειες', /112/.test(sos) && /166/.test(sos) && !/first aid|bleeding|CPR|fracture/i.test(sos) && await ev(() => typeof AID === 'undefined'));
  check('Ακαδημία: μαθήματα', await ev(() => ALL.length === 181 && !ALL.some(l => /firstaid|c1214_scene/.test(l.id))), await ev(() => ALL.length));
  // κουμπί «Πίσω» του κινητού, 5 φορές. Το input keyevent επιστρέφει πριν το επεξεργαστεί η εφαρμογή, γι' αυτό περιμένουμε την αλλαγή έως 8″.
  for (let k = 1; k <= 5; k++) {
    await ev(() => go('tools')); await wait(600); await ev(() => go('t/fuel')); await wait(600);
    const focus = String(execSync('adb shell dumpsys window').toString().match(/mCurrentFocus=.*/));
    const t0 = Date.now(); execSync('adb shell input keyevent KEYCODE_BACK');
    let h; do { await wait(100); h = await ev(() => location.hash); } while (h !== '#tools' && Date.now() - t0 < 8000);
    check('Πίσω ' + k, h === '#tools', `${h} σε ${Date.now() - t0} ms · ${focus}`);
  }
  // περιστροφή: η σελίδα δεν ξαναφορτώνει
  await ev(() => { window.__keep = 1; });
  execSync('adb shell settings put system accelerometer_rotation 0; adb shell settings put system user_rotation 1'); await wait(3000);
  check('περιστροφή', await ev(() => window.__keep === 1 && innerWidth > innerHeight)); await shot('90_landscape');
  execSync('adb shell settings put system user_rotation 0'); await wait(2500);
  // screenshots για το Google Play, με internet
  execSync('adb shell cmd connectivity airplane-mode disable'); await wait(12000);
  for (const lang of ['en', 'el']) {
    await open(lang); let n = 0;
    for (const [name, r, t] of [['home', 'home', 1500], ['map', 'map', 11000], ['gps', 'gps', 12000], ['tools', 'tools', 1500], ['air', 't/c_air', 3000], ['incl', 't/incl', 1500], ['learn', 'learn', 1500], ['grade', 't/c_grade', 3000]]) {
      await ev(x => go(x), r); await wait(t);
      if (name === 'air') await ev(() => { const d = document.querySelector('main iframe').contentDocument.querySelector('#howto'); if (d) d.open = false; });
      if (name === 'incl') { await ev(() => inGo()); await wait(1500); }
      await ev(() => scrollTo(0, 0)); await wait(500);
      await shot(`${lang}_0${++n}_${name}`);
      if (name === 'map') { const k = await ev(() => [...document.querySelectorAll('.leaflet-tile')].filter(x => x.naturalWidth > 0).length); check(lang + ' πλακίδια χάρτη', k > 0, k); }
      if (name === 'gps') { const s = await ev(() => document.querySelector('main').innerText.replace(/\s+/g, ' ').slice(0, 120)); check(lang + ' GPS από τον δέκτη', /±\s*\d+/.test(s), s); }
    }
  }
  // εκτύπωση ημερολογίου
  await ev(() => { LS.s('logs', [{ id: 'a', n: 'Pindos', d1: Date.now(), e: [] }]); return logPrint('a'); }); await wait(8000); await shot('92_print');
  const top = execSync('adb shell dumpsys activity activities').toString().match(/(?:topResumedActivity|ResumedActivity).*/g); check('εκτύπωση', /printspooler/i.test(String(top)), top && top[0]);
  const log = execSync('adb logcat -d', { maxBuffer: 1 << 28 }).toString().split('\n').filter(l => /ANR in gr\.barbaris\.overland|Process: gr\.barbaris\.overland/.test(l));
  check('χωρίς ANR ή crash της εφαρμογής', !log.length, log[0] || 'καθαρό');
  fs.writeFileSync('out/result.txt', bad.length ? bad.join('\n') : 'ALL OK');
  console.log(bad.length ? 'ΑΠΟΤΥΧΙΕΣ: ' + bad.join(', ') : 'ΟΛΑ ΟΚ');
  process.exit(bad.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
