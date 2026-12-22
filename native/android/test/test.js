// Έλεγχος μέσα στην πραγματική εφαρμογή Android, χωρίς internet: οθόνες, σύνδεσμος απορρήτου, GPS, Bluetooth, πίσω, screenshots.
const { _android } = require('playwright-core'), fs = require('fs'), { execSync } = require('child_process');
const PKG = 'gr.barbaris.survival72', wait = t => new Promise(r => setTimeout(r, t)), bad = [];
const check = (n, ok, x) => { console.log((ok ? 'OK   ' : 'FAIL ') + n + (x !== undefined ? ' – ' + x : '')); if (!ok) bad.push(n); };
(async () => {
  const [dev] = await _android.devices();
  const page = await (await dev.webView({ pkg: PKG }, { timeout: 60000 })).page();
  page.on('pageerror', e => { bad.push('pageerror ' + e); console.log('pageerror', e.message); });
  page.on('dialog', d => d.accept().catch(() => {}));
  const ev = (f, a) => page.evaluate(f, a), shot = n => dev.screenshot({ path: 'out/' + n + '.png' });
  await wait(5000);
  await shot('00_first_run');
  check('native', await ev(() => window.NATIVE_APP) === 'android', await ev(() => navigator.userAgent.match(/Chrome\/[\d.]+/)[0]));
  check('offline', !(await ev(() => navigator.onLine)));
  check('έκδοση σελίδας', await ev(() => APP_V) === fs.readFileSync('../../../docs/survival/index.html', 'utf8').match(/APP_V='(\d+)'/)[1], await ev(() => APP_V));
  check('πύλη όρων', await ev(() => !!document.querySelector('#tgate')));
  const open = async lang => {
    await ev(l => { LS.s('lang', l); LS.s('terms_ok', { v: TERMS_V, t: Date.now() }); LS.s('msname', l === 'en' ? 'George' : 'Γιώργος');
      const day = n => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
      const mk = (tid, e, n, k) => { const it = kFromTpl(tid); it.forEach((x, i) => { x.p = i % 5 ? 1 : 0; if (x.f) x.ex = day(200 + i * 9); }); const f = it.filter(x => x.f); f.slice(0, k).forEach((x, i) => { x.ex = day(12 + i * 9); }); return { id: 1000 + tid.length, e, n, tpl: tid, items: it, chk: Date.now() - 20 * 864e5 }; };
      LS.s('kits', [mk('bag72', '🎒', l === 'en' ? 'George’s bag' : 'Σακίδιο Γιώργου', 2), mk('car', '🚗', l === 'en' ? 'Car' : 'Αυτοκίνητο', 1)]); }, lang);
    await ev(() => location.replace(location.pathname + '?r=' + Date.now())); await wait(3000);
    check(lang + ' γλώσσα', await ev(() => LANG) === lang);
  };
  await open('en');
  const tools = await ev(() => TOOLS.map(t => t[0]).filter(x => !/night|awake|fake|sound|pulse|mag/.test(x)));
  for (const t of tools) { await ev(x => tool(x), t); await wait(350); const n = await ev(() => document.querySelector('main').innerText.length); check('εργαλείο ' + t, n > 30, n); }
  for (const r of ['home', 'cat/now', 'cat/aid', 'cat/list', 'cat/gear', 'cat/wild', 'cat/tips', 'a/quake', 'a/cpr', 'a/cyber', 'phones', 'me', 'sos', 'compass', 'wx', 'morse', 'sun', 'near', 'panic', 'comm', 'mesh', 'gps', 'kit', 'dx', 'warm', 'cpr', 'search', 'about', 'legal']) {
    await ev(x => go(x), r); await wait(500);
    const n = await ev(() => document.querySelector('main').innerText.length + document.querySelectorAll('main input').length * 100); check('οθόνη ' + r, n > 30, n);
  }
  for (const r of ['home', 'about', 'legal']) { await ev(x => go(x), r); await wait(400); check('σύνδεσμος απορρήτου: ' + r, await ev(() => !!document.querySelector('main footer a[href$="/privacy/survival.html"]'))); }
  check('χωρίς λήψη APK μέσα στην εφαρμογή', await ev(async () => { for (const r of ['home', 'wx', 'gps', 'about', 'tools']) { go(r); await new Promise(k => setTimeout(k, 300)); if (document.querySelector('main a[href*=".apk"]')) return false } return true }));
  // Bluetooth: ανοίγει χωρίς σφάλμα (το εικονικό κινητό δεν έχει δεύτερη συσκευή απέναντι)
  await ev(() => { go('mesh'); msStart(); }); await wait(4000);
  check('Bluetooth κατάσταση', ['on', 'off', 'unsupported'].includes(await ev(() => MS.st.s)), await ev(() => MS.st.s));
  await ev(() => __mesh(JSON.stringify({ v: 1, i: 'aabbccddeeff', k: 'm', t: 0, h: 0, n: 'Test', u: '112233445566', x: 'hello', ts: Date.now() }), 'x')); await wait(400);
  check('κουμπιά αποκλεισμού και αναφοράς', await ev(() => /Block/.test(document.querySelector('#mslist').innerText) && /Report/.test(document.querySelector('#mslist').innerText)));
  await ev(() => { msStop(); LS.s('mshist', []); });
  // με κλειστό Bluetooth το Android ρωτάει «να ανοίξει;» – κλείνουμε το παράθυρο, αλλιώς το πρώτο «Πίσω» πάει σε αυτό
  const focus = () => String(execSync('adb shell dumpsys window').toString().match(/mCurrentFocus=.*/));
  if (!focus().includes(PKG)) { console.log('παράθυρο συστήματος: ' + focus()); execSync('adb shell input keyevent KEYCODE_BACK'); await wait(1500); }
  check('η εφαρμογή είναι μπροστά', focus().includes(PKG), focus());
  for (let k = 1; k <= 5; k++) {
    await ev(() => go('tools')); await wait(500); await ev(() => go('phones')); await wait(500);
    const t0 = Date.now(); execSync('adb shell input keyevent KEYCODE_BACK');
    let h; do { await wait(100); h = await ev(() => location.hash); } while (h !== '#tools' && Date.now() - t0 < 8000);
    check('Πίσω ' + k, h === '#tools', `${h} σε ${Date.now() - t0} ms`);
  }
  for (const lang of ['en', 'el']) {
    await open(lang); let n = 0;
    for (const [name, r, t] of [['home', 'home', 800], ['now', 'cat/now', 800], ['quake', 'a/quake', 800], ['aid', 'cat/aid', 800], ['panic', 'panic', 800], ['kit', 'kit', 800], ['mesh', 'mesh', 2500], ['gps', 'gps', 9000], ['skills', 'dx', 1500], ['warm', 'warm', 800]]) {
      await ev(x => go(x), r); await wait(t); await ev(() => scrollTo(0, 0)); await wait(300);
      await shot(`${lang}_${String(++n).padStart(2, '0')}_${name}`);
      if (name === 'gps') { const s = await ev(() => document.querySelector('main').innerText.replace(/\s+/g, ' ').slice(0, 160)); check(lang + ' GPS από τον δέκτη', /±\s*\d+/.test(s), s); }
    }
  }
  const log = execSync('adb logcat -d', { maxBuffer: 1 << 28 }).toString().split('\n').filter(l => /ANR in gr\.barbaris\.survival72|Process: gr\.barbaris\.survival72/.test(l));
  check('χωρίς ANR ή crash της εφαρμογής', !log.length, log[0] || 'καθαρό');
  console.log(bad.length ? 'ΑΠΟΤΥΧΙΕΣ: ' + bad.join(', ') : 'ΟΛΑ ΟΚ');
  process.exit(bad.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
