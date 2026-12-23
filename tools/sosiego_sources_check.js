// Sosiego: έλεγχος ότι κάθε τεχνική έχει πηγές με σύνδεσμο (Apple Guideline 1.4.1).
// Χρήση: node tools/sosiego_sources_check.js [φάκελος για screenshots]
const {chromium,devices}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..','galini'),OUT=process.argv[2];
const MIME={html:'text/html',js:'text/javascript',png:'image/png',webmanifest:'application/json'};
(async()=>{
 const srv=http.createServer((q,r)=>{const f=path.join(ROOT,path.basename(q.url.split('?')[0])||'index.html');
  fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'Content-Type':MIME[f.split('.').pop()]||'text/plain'});r.end(d)})}).listen(0);
 const base='http://localhost:'+srv.address().port+'/';
 const b=await chromium.launch();let bad=0;const fail=m=>{bad++;console.log('✗',m)};
 for(const [dev,name] of [['iPhone 13','iphone'],['iPad (gen 7)','ipad']])for(const lang of ['en','el']){
  const {defaultBrowserType,...d}=devices[dev];
  const c=await b.newContext({...d,serviceWorkers:'block'});const p=await c.newPage();
  p.on('pageerror',e=>fail(`${lang} ${name}: ${e.message}`));
  await p.addInitScript(l=>{if(!localStorage.gal_set)localStorage.setItem('gal_set',JSON.stringify({lang:l,agreed:0}))},lang);
  await p.goto(base);
  // πριν από την αποδοχή των όρων
  await p.click('#srcBtn');if(!await p.locator('.src a').count())fail('no sources before consent');
  await p.click('#srcBk');if(!await p.locator('#gGo').count())fail('back before consent does not return to the terms');
  await p.check('#c1');await p.check('#c2');await p.click('#gGo');await p.click('#iS');
  if(!await p.locator('#srcHome').isVisible())fail('home button');
  const shot=async n=>{if(OUT)await p.screenshot({path:`${OUT}/${name}_${lang}_${n}.png`})};
  await shot('home');
  await p.click('nav [data-v=tech]');await shot('list');
  const ids=await p.$$eval('main .tlist .t',e=>e.map(x=>x.dataset.id));
  for(const id of ids){await p.click(`main .t[data-id=${id}]`);
   const n=await p.locator('#techSrc .src a[href^="https://"]').count();if(!n)fail(`${lang} ${id}: no source`);
   if(id==='recipe'||id==='sos'){await p.locator('#techSrc').scrollIntoViewIfNeeded();await shot('tech_'+id)}
   if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))fail(`${lang} ${id}: overflow`);
   await p.click('#bk');if(!await p.locator('#srcList').count())fail(`${id}: back`)}
  await p.click('#srcList');await shot('sources');
  await p.click('#lng');if((await p.locator('h2').first().textContent()).includes('Sources')===(lang==='en'))fail('language switch');
  await p.click('#lng');await p.click('#srcBk');if(!await p.locator('#srcList').count())fail('back to list');
  await p.click('nav [data-v=points]');if(!await p.locator('#srcPts').count())fail('points');
  const [pop]=await Promise.all([c.waitForEvent('page'),p.click('#srcPts').then(()=>p.locator('.src a').first().click())]);await pop.close();
  const txt=await p.evaluate(()=>JSON.stringify([GAL_SRC,GAL_WHY]));
  if(/\bEFT\b|Emotional Freedom|Craig|Galini|Google|Claude/i.test(txt))fail('forbidden word');
  console.log(`✓ ${name} ${lang}: ${ids.length} τεχνικές`);await c.close();
 }
 await b.close();srv.close();console.log(bad?`${bad} σφάλματα`:'Όλα καλά');process.exit(bad?1:0);
})();
