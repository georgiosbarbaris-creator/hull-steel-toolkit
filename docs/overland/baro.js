/* ===== Overland’s Habit · ⏲️ Ενεργό βαρόμετρο κινητού (εφαρμογή iPhone)
   Ο ίδιος κώδικας με την Επιβίωση 72+ (v50), © 2026 Γεώργιος Μπαρμπαρής – Created by George Barbaris.
   Η εφαρμογή διαβάζει τον αισθητήρα πίεσης (nativeBaro → event «nativebaro»), γράφει κάθε 10′ στο ιστορικό,
   δείχνει QNH/QFE, τάση 3 ωρών, συναγερμό πτώσης και «βάρδια βαρόμετρου» όλη τη νύχτα. ===== */
BR.watch=!!LS.g('bwatch',false);BR.alarmT=0;
function brStart(){if(!hasBaro())return;LS.s('bnat',1);if(!BR.on){BR.on=true;BR.err='';try{nativeBaro.start()}catch(e){}}}
function brH(){const i=$('#bh');const v=i&&i.value!==''?+i.value:+LS.g('bh',0);return isFinite(v)?v:0}
document.addEventListener('nativebaro',e=>{const d=e.detail||{};
 if(d.err){BR.err=d.err;BR.on=false;BR.once=false;brUI();return}
 const v=+d.hPa;if(!(v>300&&v<1100))return;BR.err='';BR.v=v;brAuto(v);
 if(BR.once&&!BR.watch&&!onWx()){BR.once=false;brStop()}
 brUI()});
/* αποθήκευση στο ίδιο ιστορικό με τις ενδείξεις που γράφεις με το χέρι – κάθε 10 λεπτά */
function brAuto(v){const L=LS.g('baro',[]),last=L[L.length-1],now=Date.now();
 if(last&&now-last.t<10*60000)return;
 const h=brH(),q=qnh(v,h);L.push({t:now,p:+v.toFixed(1),h,q:+q.toFixed(1),a:1});while(L.length>500)L.shift();LS.s('baro',L);
 if($('#wxr'))wxList();brAlarm()}
/* τάση: η ένδειξη πιο κοντά στις 3 ώρες πριν (όχι παλιότερη από 6 ώρες) */
function brTrend(){const L=LS.g('baro',[]);if(L.length<2)return null;const last=L[L.length-1];let ref=null;
 for(let i=L.length-2;i>=0;i--){const dt=last.t-L[i].t;if(dt>6*3600000)break;if(dt>=50*60000){ref=L[i];if(dt>=3*3600000)break}}
 if(!ref)return null;const hrs=(last.t-ref.t)/3600000;return {last,d3:(last.q-ref.q)/hrs*3,hrs}}
function brAlarm(){const tr=brTrend();if(!tr||tr.d3>-3||Date.now()-tr.last.t>3600000)return;
 if(Date.now()-BR.alarmT<3600000)return;BR.alarmT=Date.now();try{navigator.vibrate&&navigator.vibrate([500,250,500,250,500])}catch(e){}}
const brArrow=d=>d<=-3?'⬇️':d<-1?'↘️':d<=1?'➡️':d<3?'↗️':'⬆️';
let brMode='';
function brUI(){const b=$('#brbox');if(!b)return;
 let mode;if(!window.NATIVE_APP)mode='web';else if(!hasBaro())mode='old';else if(BR.err)mode='e_'+BR.err;else if(BR.v==null)mode='wait';else mode='live';
 if(mode!==brMode||!b.firstChild){brMode=mode;
  if(mode==='web'){b.innerHTML=`<div class="tip" style="margin-top:8px"><b>📱 ${L2('Αυτόματο βαρόμετρο: μέσα στην εφαρμογή iPhone «Overland’s Habit»','Automatic barometer: inside the «Overland’s Habit» iPhone app')}</b><br>${L2('Μια ιστοσελίδα δεν μπορεί να διαβάσει τον αισθητήρα πίεσης του κινητού. Η εφαρμογή τον διαβάζει μόνη της. Εδώ γράφεις ενδείξεις με το χέρι, πιο κάτω.','A web page cannot read the phone’s pressure sensor. The app reads it by itself. Here you type readings by hand, below.')}</div>`;return}
  if(mode==='old'){b.innerHTML=`<div class="warn" style="font-weight:400">${L2('Ενημέρωσε την εφαρμογή (νέα έκδοση) για να διαβάζει το βαρόμετρο του κινητού. Μέχρι τότε γράψε ενδείξεις με το χέρι πιο κάτω.','Update the app (new version) so it can read the phone barometer. Until then, type readings by hand below.')}</div>`;return}
  if(mode==='e_none'){b.innerHTML=`<div class="warn" style="font-weight:400">${L2('Αυτό το κινητό δεν έχει βαρόμετρο (αισθητήρα πίεσης). Γράψε ενδείξεις με το χέρι πιο κάτω – π.χ. από ρολόι, σταθμό ή VHF.','This phone has no barometer (pressure sensor). Type readings by hand below – e.g. from a watch, a station or VHF.')}</div>`;return}
  if(mode==='e_denied'){b.innerHTML=`<div class="warn" style="font-weight:400">${L2('Χρειάζεται άδεια. Άνοιξε: Ρυθμίσεις → Overland’s Habit → «Κίνηση & Γυμναστική» → ναι. Μετά πάτα «Ξεκίνα».','Permission needed. Open: Settings → Overland’s Habit → «Motion & Fitness» → on. Then tap «Start».')}</div><button class="big org" onclick="BR.err='';brStart();brUI()">▶️ ${L2('Ξεκίνα','Start')}</button>`;return}
  if(mode==='wait'){b.innerHTML=BR.on?`<div class="hd" style="font-size:1.6em;margin-top:8px">⏳</div><div class="muted" style="text-align:center">${L2('Διαβάζω τον αισθητήρα πίεσης…','Reading the pressure sensor…')}</div>`:`<div class="muted" style="margin-top:8px">${L2('Το κινητό σου έχει βαρόμετρο. Πάτα για να το διαβάσεις.','Your phone has a barometer. Tap to read it.')}</div><button class="big org" onclick="brStart();brUI()">▶️ ${L2('Διάβασε το βαρόμετρο','Read the barometer')}</button>`;return}
  b.innerHTML=`<div style="text-align:center;margin-top:8px"><div class="muted">${L2('Πίεση στη θάλασσα (QNH)','Sea-level pressure (QNH)')}</div><div class="hd" id="brq">—</div>
  <div class="muted" id="brf"></div><div id="brt" style="margin-top:6px"></div></div>
  <button class="big ${BR.watch?'red':'grn'}" id="brw" onclick="brWatch()"></button>
  <div class="muted" id="brwi"></div>`}
 if(mode!=='live')return;
 const h=brH(),q=qnh(BR.v,h);$('#brq').textContent=q.toFixed(1)+' hPa';
 $('#brf').textContent=L2(`Στο σημείο σου (QFE): ${BR.v.toFixed(1)} hPa · υψόμετρο ${Math.round(h)} m`,`At your spot (QFE): ${BR.v.toFixed(1)} hPa · altitude ${Math.round(h)} m`);
 const tr=brTrend(),t=$('#brt');
 if(tr&&Date.now()-tr.last.t<2*3600000){const d=tr.d3;
  t.innerHTML=`<b>${brArrow(d)} ${d>0?'+':''}${d.toFixed(1)} hPa / 3 ${L2('ώρες','hours')}</b>`+(d<=-3?`<div class="warn">⚠️ ${L2('Η πίεση πέφτει γρήγορα (πάνω από 3 hPa σε 3 ώρες). Έρχεται δυνατός άνεμος ή καταιγίδα. Ασφάλισε σκηνή, τέντα και πράγματα, βρες προφυλαγμένο σημείο.','Pressure is falling fast (more than 3 hPa in 3 hours). Strong wind or a storm is coming. Secure tent, awning and gear, find a sheltered spot.')}</div>`:'')}
 else t.innerHTML=`<span class="muted">${L2('Η τάση φαίνεται μετά από 1 ώρα μετρήσεων. Γράφω μόνος μου κάθε 10 λεπτά, όσο η εφαρμογή είναι ανοιχτή.','The trend shows after 1 hour of readings. I record by myself every 10 minutes while the app is open.')}</span>`;
 const w=$('#brw');w.textContent=BR.watch?'⏹️ '+L2('Σταμάτα τη βάρδια βαρόμετρου','Stop the barometer watch'):'🌙 '+L2('Βάρδια βαρόμετρου (όλη τη νύχτα)','Barometer watch (all night)');w.className='big '+(BR.watch?'red':'grn');
 $('#brwi').innerHTML=BR.watch?L2('🟢 Η βάρδια τρέχει: η οθόνη μένει ανοιχτή και γράφω κάθε 10 λεπτά. Άφησε το κινητό στον φορτιστή, στο ίδιο μέρος.','🟢 The watch is running: the screen stays on and I record every 10 minutes. Leave the phone on the charger, in the same place.'):L2('Το κινητό μετράει μόνο όσο η εφαρμογή είναι ανοιχτή. Η «βάρδια» κρατάει την οθόνη ανοιχτή για να βλέπεις την τάση το πρωί.','The phone measures only while the app is open. The «watch» keeps the screen on so you see the trend in the morning.')}
function brWatch(){BR.watch=!BR.watch;LS.s('bwatch',BR.watch);if(BR.watch){brStart();wake(1)}else{if(!keepOn)wake(0);if(!onWx())brStop()}brUI()}
/* η οθόνη μένει ανοιχτή όσο τρέχει η βάρδια */
{const _wk=wake;wake=function(on){if(!on&&BR.watch)return _wk(1);return _wk(on)}}
/* σελίδα Υψόμετρο & βαρόμετρο: το ζωντανό βαρόμετρο μπαίνει στη θέση της παλιάς σημείωσης */
{const _wx=wx;wx=function(){_wx();
 const bx=M.querySelectorAll(':scope>.box');if(bx.length>1)M.insertBefore(bx[1],bx[0]);
 const wn=[...M.querySelectorAll('.warn')].find(x=>/αισθητήρα πίεσης/.test(x.textContent));if(wn)wn.outerHTML=`<div id="brbox" class="notr"></div>`;
 if(window.NATIVE_APP){const m=[...M.querySelectorAll('.muted')].find(x=>/ακρίβεια μέτρου/.test(x.textContent));
  if(m)m.outerHTML=`<div class="muted notr">${L2('Το GPS δίνει υψόμετρο ±10–30 m. Για ακρίβεια ±1 m άνοιξε το 🛰️ GPS Ακριβείας: ενώνει GPS και βαρόμετρο.','GPS gives altitude ±10–30 m. For ±1 m open 🛰️ Precision GPS: it combines GPS and barometer.')}</div><button class="btn notr" style="margin-top:6px" onclick="go('gps')">🛰️ ${L2('GPS Ακριβείας','Precision GPS')}</button>`}
 const bh=$('#bh');if(bh)bh.addEventListener('change',()=>{LS.s('bh',+bh.value||0);brUI()});
 brMode='';brUI();
 if(hasBaro()&&(LS.g('bnat',0)||BR.watch))brStart()}}
{const _r=render;render=function(r){const a=(r||'').split('/');if(!(a[0]==='t'&&a[1]==='wx')&&!BR.watch)brStop();return _r(r)}}
/* στην εκκίνηση: η βάρδια που έτρεχε συνεχίζει · αλλιώς μία γρήγορη μέτρηση για το ιστορικό */
if(hasBaro()){if(BR.watch){brStart();wake(1)}else if(LS.g('bnat',0)){BR.once=true;brStart()}}
