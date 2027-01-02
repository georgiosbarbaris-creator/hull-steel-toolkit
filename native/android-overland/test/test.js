// Έλεγχος μέσα στην πραγματική εφαρμογή Android: πρώτο άνοιγμα χωρίς internet, όλες οι οθόνες, GPS, πίσω, screenshots.
const { _android } = require('playwright-core'), fs = require('fs'), { execSync } = require('child_process');
const PKG = 'gr.barbaris.overland', wait = t => new Promise(r => setTimeout(r, t)), bad = [];
const check = (n, ok, x) => { console.log((ok ? 'OK   ' : 'FAIL ') + n + (x !== undefined ? ' – ' + x : '')); if (!ok) bad.push(n); };
(async () => {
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
  for (const r of [...tools, 'home', 'tools', 'learn', 'convoy', 'garage', 'trip', 'map', 'sos', 'backup', 'legal', 'vehdb', 'camper', 'camper/US', 'ctry', 'ctry/world', 'phr', 'rally', 'drive']) {
    await ev(x => go(x), r); await wait(700);
    const len = await ev(() => document.querySelector('main').innerText.length + document.querySelectorAll('main iframe').length * 100);
    check('οθόνη ' + r, len > 40, len);
  }
  for (const r of ['home', 'legal']) { await ev(x => go(x), r); await wait(700); check('σύνδεσμος πολιτικής απορρήτου: ' + r, await ev(() => !!document.querySelector('main footer a[href$="/privacy/overland.html"]'))); }
  // έκδοση Google Play: η οθόνη SOS έχει μόνο τηλέφωνα, θέση και σήματα, και πουθενά οδηγίες πρώτων βοηθειών
  await ev(() => go('sos')); await wait(700); await shot('91_sos');
  const sos = await ev(() => document.querySelector('main').innerText); check('SOS χωρίς πρώτες βοήθειες', /112/.test(sos) && /166/.test(sos) && !/first aid|bleeding|CPR|fracture/i.test(sos) && await ev(() => typeof AID === 'undefined' && typeof AIDS === 'undefined' && typeof icPage === 'undefined'));
  check('χωρίς ιατρική κάρτα', !/medical id|emergency card|allergies|blood type/i.test(sos)); check('User-Agent', /OverlandsHabitApp\/[\d.]+ \(\+https/.test(await ev(() => navigator.userAgent)));
  check('Ακαδημία: μαθήματα', await ev(() => ALL.length === 181 && !ALL.some(l => /firstaid|c1214_scene/.test(l.id))), await ev(() => ALL.length));
  // νέα της 1.2, χωρίς internet: όλα τα οχήματα, καταφύγια του κόσμου, κύριο όχημα στους υπολογιστές, κανάλια
  check('οχήματα', await ev(() => VDB.length) === 1036, await ev(() => VDB.length + ' · ' + VDB.filter(d => d.awd).length + ' χωρίς αργά'));
  await ev(() => go('huts/world')); await wait(3500); await shot('71_huts_world'); const hw = await ev(() => hwLoad().then(() => document.querySelector('main').innerText.replace(/\s+/g, ' ').slice(0, 160))); check('καταφύγια του κόσμου offline', hw.length > 100, hw);
  await ev(() => go('t/c_tilt')); await wait(3500); check('κύριο όχημα στον υπολογιστή', await ev(() => { const d = document.querySelector('main iframe').contentDocument; return /My 4x4|4×4 wagon/.test(d.body.innerText + [...d.querySelectorAll('select')].map(s => s.selectedOptions[0] && s.selectedOptions[0].text).join(' ')); })); await shot('72_calc_vehicle');
  await ev(() => go('t/incl')); await wait(1000); await shot('73_incl_lc120');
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
  // νέα της 1.1: χάρτης μονοπατιών, διαδρομή Α→Β, οδήγηση, καιρός, αναζήτηση (πραγματικές υπηρεσίες)
  const until = async (f, ms) => { const t = Date.now(); let v; do { v = await ev(f); if (v) return v; await wait(500); } while (Date.now() - t < ms); return v; };
  await ev(() => go('map')); await wait(4000); await ev(() => omSet('trail')); await ev(() => MP.map.setView([39.79, 21.18], 13)); await until(() => MP.gl && MP.gl.getMaplibreMap().loaded(), 40000); await wait(3000);
  check('χάρτης μονοπατιών', await ev(() => !!MP.gl && MP.gl.getMaplibreMap().queryRenderedFeatures().length > 20)); await shot('60_trails');
  await ev(() => rpOpen({ lat: 39.7697, lon: 21.1827, n: 'Metsovo' }, { lat: 39.6650, lon: 20.8537, n: 'Ioannina' })); const km = await until(() => RP.res && RP.res.surf && RP.res.km, 60000);
  check('διαδρομή Α→Β', km > 20 && km < 120, km); await shot('61_route');
  await ev(() => fitGo(RP.res, null)); const fit = await until(() => FT.c && FT.c.F && FT.c.F.K.map(k => +k.toFixed(1)).join(' / '), 90000); check('Περνάει το δικό μου;', !!fit, fit); await wait(2500); await shot('74_fit'); await ev(() => fitOff());
  await ev(() => { RP.find = true; rpUI(); document.querySelector('#rfq').value = 'Konitsa'; rfGo(); }); check('αναζήτηση', await until(() => RF.L.length, 25000)); await shot('62_search');
  await ev(() => { RP.find = false; rpUI(); nvPrime(); return rpSave(1); }); await wait(12000); check('οθόνη οδήγησης', await ev(() => NV.on && !!NV.r)); await shot('63_drive');
  await ev(() => go('t/wx')); await wait(1000); await ev(() => wfFor(39.77, 21.18)); check('καιρός', await until(() => wfAll().length, 25000)); await ev(() => go('t/wx')); await wait(2000); await shot('64_weather');
  for (const [n, r] of [['65_country', 'ctry/IT'], ['66_phrases', 'phr/de'], ['67_camper', 'camper/IT'], ['68_vehicles', 'vehdb'], ['69_compass', 't/compass']]) { await ev(x => go(x), r); await wait(3500); await shot(n); }

  // GPX: το αρχείο μένει πραγματικά στις Λήψεις, ακέραιο, και ανοίγει το μενού κοινοποίησης
  const dl = '/sdcard/Download/OverlandsHabit', sh = c => { try { return execSync(`adb shell "${c}"`).toString(); } catch (e) { return ''; } };
  sh(`rm -rf ${dl}`);
  await ev(() => { trk = [{ lat: 39.77, lon: 21.18, t: Date.now() - 60000, e: 1100, a: 5 }, { lat: 39.771, lon: 21.182, t: Date.now(), e: 1110, a: 5 }]; go('t/compass'); });
  await wait(1500); await ev(() => gpxOut()); await wait(5000); await shot('70_gpx');
  const ls = sh(`ls ${dl}`).trim(), gpx = sh(`cat ${dl}/*.gpx`);
  check('GPX καταγραφής στις Λήψεις', /^track_[\d_-]+\.gpx$/.test(ls), ls); check('GPX ακέραιο', /<trkpt lat="39.77".*<ele>.*<time>/.test(gpx) && /<\/gpx>\s*$/.test(gpx), gpx.length);
  check('μενού κοινοποίησης', /chooser|intentresolver/i.test(sh('dumpsys activity activities | grep -i ResumedActivity')));
  execSync('adb shell input keyevent KEYCODE_BACK'); await wait(2000);
  await ev(async () => { const r = { id: 'rT', n: 'Εγγραφή 27/12 · 5,4 km', pts: [[39.77, 21.18, 1100], [39.78, 21.19, 1120]], wps: [], km: 1.4, up: 20, dn: 0, t: Date.now() }; await DB.put('routes', r); return rGpx('rT'); }); await wait(5000);
  const ls2 = sh(`ls ${dl}`).trim().split('\n'); check('GPX αποθηκευμένης διαδρομής', ls2.length === 2 && ls2.every(x => x.trim().endsWith('.gpx')), ls2.join(' , '));
  execSync('adb shell input keyevent KEYCODE_BACK'); await wait(2000);
  // πυξίδα όπως στα νέα WebView (151+): υπάρχει requestPermission και δίνει «granted». Πρέπει να δείχνει Βορρά από το απόλυτο σήμα και να γυρίζει.
  await ev(() => { DeviceOrientationEvent.requestPermission = () => Promise.resolve('granted'); go('home'); }); await wait(700); await ev(() => go('t/compass')); await wait(1500);
  const mag = (x, y) => { execSync('adb emu sensor set acceleration 0:0:9.81'); execSync(`adb emu sensor set magnetic-field ${x}:${y}:-40`); };
  mag(0, 25); await ev(() => document.querySelector('#cbtns button').click()); await wait(6000);
  const dc = await ev(() => [decA, DEC(), document.querySelector('#decs').textContent]); check('πυξίδα: αυτόματη απόκλιση από το GPS', dc[0] > 4 && dc[0] < 6.5 && dc[1] === dc[0], dc.join(' · '));
  const h1 = await ev(() => hdg); await shot('72_compass_on'); mag(-25, 0); await wait(6000); const h2 = await ev(() => hdg), tx = await ev(() => document.querySelector('#hd').textContent);
  check('πυξίδα: δίνει ένδειξη', h1 != null && /^\d{3}°/.test(tx), h1 + ' → ' + h2 + ' · ' + tx); check('πυξίδα: η κόκκινη μύτη δείχνει το Β του δίσκου', await ev(() => { const a = document.querySelector('#ndl').getAttribute('transform'); return !!a && a === document.querySelector('#rose').getAttribute('transform'); })); check('πυξίδα: γυρίζει 90°', h1 != null && Math.abs(Math.abs(((h2 - h1 + 540) % 360) - 180) - 90) < 15, h2 - h1);
  // όχημα: μεταξόνιο σε m στη φόρμα, mm στην αποθήκευση
  await ev(() => go('veh/v1')); await wait(700); const wb = await ev(() => document.querySelector('#vf_wb').value); await ev(() => vehSave('v1')); check('μεταξόνιο', wb === '2.79' && await ev(() => veh().wb) === 2790, wb);

  // εκτύπωση ημερολογίου
  await ev(() => { LS.s('logs', [{ id: 'a', n: 'Pindos', d1: Date.now(), e: [] }]); return logPrint('a'); }); await wait(8000); await shot('92_print');
  const top = execSync('adb shell dumpsys activity activities').toString().match(/(?:topResumedActivity|ResumedActivity).*/g); check('εκτύπωση', /printspooler/i.test(String(top)), top && top[0]);
  const log = execSync('adb logcat -d', { maxBuffer: 1 << 28 }).toString().split('\n').filter(l => /ANR in gr\.barbaris\.overland|Process: gr\.barbaris\.overland/.test(l));
  check('χωρίς ANR ή crash της εφαρμογής', !log.length, log[0] || 'καθαρό');
  fs.writeFileSync('out/result.txt', bad.length ? bad.join('\n') : 'ALL OK');
  console.log(bad.length ? 'ΑΠΟΤΥΧΙΕΣ: ' + bad.join(', ') : 'ΟΛΑ ΟΚ');
  process.exit(bad.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
