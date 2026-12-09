/* ===== Skipper’s Habit – κύρια λογική. Created by Capt. George Barbaris, Master Mariner Class A’ =====
   © 2026 Georgios Barmparis. Όλα δουλεύουν χωρίς internet, εκτός από την πρόγνωση καιρού.
   Τα δεδομένα του χρήστη μένουν μόνο στο κινητό (localStorage). */
const VER='1.0';
const LANG=(()=>{try{const s=localStorage.getItem('sk_lang');if(s==='el'||s==='en')return s}catch(e){}return /^el/i.test(navigator.language||'')?'el':'en'})();
document.documentElement.lang=LANG;
const L2=(a,b)=>LANG==='en'?b:a;
const Lx=x=>Array.isArray(x)?(LANG==='en'?x[1]:x[0]):(x==null?'':x);
function setLang(l){try{localStorage.setItem('sk_lang',l)}catch(e){}location.reload()}
const S={get(k,d){try{const v=localStorage.getItem('sk_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('sk_'+k,JSON.stringify(v))}catch(e){}}};
const M=document.getElementById('M'),$=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const IOS=()=>window.NATIVE_APP==='ios';
function nat(cmd,a){try{window.webkit.messageHandlers.native.postMessage({cmd:cmd,a:JSON.stringify(a||{})})}catch(e){}}
function T(t){$('ttl').textContent=t}
$('langBtn').textContent=LANG==='en'?'ΕΛ':'EN';
if(S.get('night',false))document.body.classList.add('night');
function night(){document.body.classList.toggle('night');S.set('night',document.body.classList.contains('night'))}

/* ---------- Γεωγραφία & μορφές ---------- */
const R2D=180/Math.PI,D2R=Math.PI/180;
function dist(a,b,c,d){const R=6371000,p1=a*D2R,p2=c*D2R,dp=(c-a)*D2R,dl=(d-b)*D2R;const h=Math.sin(dp/2)**2+Math.cos(p1)*Math.cos(p2)*Math.sin(dl/2)**2;return 2*R*Math.asin(Math.min(1,Math.sqrt(h)))}
function brg(a,b,c,d){const p1=a*D2R,p2=c*D2R,dl=(d-b)*D2R;const y=Math.sin(dl)*Math.cos(p2),x=Math.cos(p1)*Math.sin(p2)-Math.sin(p1)*Math.cos(p2)*Math.cos(dl);return (Math.atan2(y,x)*R2D+360)%360}
function dm(v,pos,neg,w){const h=v<0?neg:pos;v=Math.abs(v);let d=Math.floor(v),m=(v-d)*60;if(m>=59.9995){d++;m=0}return String(d).padStart(w,'0')+'°'+m.toFixed(3).padStart(6,'0')+'′'+h}
const fLat=v=>dm(v,'N','S',2),fLon=v=>dm(v,'E','W',3);
function radioPos(lat,lon){const p=(v,w,P,N)=>{const h=v<0?N:P;v=Math.abs(v);let d=Math.floor(v),m=(v-d)*60;if(m>=59.995){d++;m=0}return `${String(d).padStart(w,'0')} DEGREES ${m.toFixed(2).padStart(5,'0')} MINUTES ${h}`};return p(lat,2,'NORTH','SOUTH')+', '+p(lon,3,'EAST','WEST')}
const CARD=['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];
const card=d=>CARD[Math.round(((d%360)+360)%360/22.5)%16];
const fD=m=>m<1000?Math.round(m)+' m':(m/1852).toFixed(2)+' nm';
const n0=(v,d)=>{const x=parseFloat(String(v).replace(',','.'));return isFinite(x)?x:d};
const hhmm=t=>new Date(t).toLocaleTimeString(LANG==='en'?'en-GB':'el-GR',{hour:'2-digit',minute:'2-digit'});

/* ---------- GPS (στην εφαρμογή iPhone: ο δέκτης GNSS του κινητού μέσω shim.js) ---------- */
const GPS={fix:null,err:null,ls:new Set(),id:null,
 on(fn){this.ls.add(fn);this._start();if(this.fix)setTimeout(()=>fn(this.fix),0);return()=>{this.ls.delete(fn);this._stop()}},
 _start(){if(this.id!=null||!navigator.geolocation)return;
  this.id=navigator.geolocation.watchPosition(p=>{const c=p.coords;this.err=null;
   this.fix={lat:c.latitude,lon:c.longitude,acc:c.accuracy,spd:c.speed,hd:c.heading,t:p.timestamp||Date.now()};this.ls.forEach(f=>{try{f(this.fix)}catch(e){}})},
   e=>{this.err=e;this.ls.forEach(f=>{try{f(null,e)}catch(x){}})},{enableHighAccuracy:true,maximumAge:0,timeout:60000})},
 _stop(){if(this.ls.size||this.id==null)return;navigator.geolocation.clearWatch(this.id);this.id=null}};
function gpsErrText(e){return e&&e.code===1?L2('⚠️ Δεν έχει δοθεί άδεια θέσης. Ρυθμίσεις → Skipper’s Habit → Τοποθεσία → «Κατά τη χρήση».','⚠️ Location permission not granted. Settings → Skipper’s Habit → Location → “While Using”.'):L2('Αναζήτηση GPS… (έξω, με θέα στον ουρανό)','Searching GPS… (outside, with open sky)')}

/* ---------- Πυξίδα κινητού ---------- */
const COMP={hd:null,on:false,ask(){try{if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission)DeviceOrientationEvent.requestPermission().then(()=>this.start()).catch(()=>{});else this.start()}catch(e){this.start()}},
 start(){if(this.on)return;this.on=true;window.addEventListener('deviceorientation',e=>{if(e.webkitCompassHeading!=null)this.hd=e.webkitCompassHeading;else if(e.absolute&&e.alpha!=null)this.hd=(360-e.alpha)%360},true)}};

/* ---------- Ήχος συναγερμού ---------- */
const SND={ctx:null,osc:null,g:null,tm:null,
 unlock(){try{if(!this.ctx)this.ctx=new(window.AudioContext||window.webkitAudioContext)();if(this.ctx.state==='suspended')this.ctx.resume();const b=this.ctx.createBuffer(1,1,22050),s=this.ctx.createBufferSource();s.buffer=b;s.connect(this.ctx.destination);s.start(0)}catch(e){}},
 siren(){this.unlock();if(!this.ctx||this.osc)return;const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type='square';g.gain.value=0.9;o.connect(g);g.connect(this.ctx.destination);o.start();this.osc=o;this.g=g;let hi=false;
  this.tm=setInterval(()=>{hi=!hi;try{o.frequency.setValueAtTime(hi?1046:784,this.ctx.currentTime)}catch(e){}},380);try{navigator.vibrate&&navigator.vibrate([600,300,600,300,600])}catch(e){}},
 stop(){if(this.tm)clearInterval(this.tm);this.tm=null;try{this.osc&&this.osc.stop()}catch(e){}this.osc=null},
 beep(f,ms){this.unlock();if(!this.ctx)return;const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.frequency.value=f||1000;g.gain.value=.5;o.connect(g);g.connect(this.ctx.destination);o.start();o.stop(this.ctx.currentTime+(ms||60)/1000)}};
let WAKE=null;function wake(on){try{if(on&&navigator.wakeLock&&!WAKE)navigator.wakeLock.request('screen').then(l=>{WAKE=l;l.addEventListener&&l.addEventListener('release',()=>{WAKE=null})}).catch(()=>{});if(!on&&WAKE){WAKE.release();WAKE=null}}catch(e){}}

/* ======================================================================
   ⚓ ΣΥΝΑΓΕΡΜΟΣ ΑΓΚΥΡΑΣ
   Κέντρο = η άγκυρα, ακτίνα = πόσο μακριά μπορεί να πάει το κινητό χωρίς να σέρνεται το σκάφος.
   3 συνεχόμενες θέσεις έξω από τον κύκλο → συναγερμός. Καμία θέση για 2 λεπτά → συναγερμός GPS.
   Στο iPhone ο ίδιος έλεγχος τρέχει και native (WebViewController) → ειδοποίηση με την εφαρμογή στο παρασκήνιο.
   ====================================================================== */
const ANC={a:S.get('anchor',{on:false}),track:S.get('anctrack',[]),out:0,last:0,alarm:'',mute:0,un:null,chk:null,
 start(lat,lon,r){this.a={on:true,lat,lon,r:Math.round(r),t:Date.now(),max:0};this.track=[];this.out=0;this.alarm='';this.mute=0;this.save();this.watch();SND.unlock();SND.beep(1200,120)},
 stop(){this.a={on:false};this.alarm='';this.save();SND.stop();bar();wake(false);if(this.un){this.un();this.un=null}if(this.chk){clearInterval(this.chk);this.chk=null}if(IOS())nat('anchor',{on:false})},
 setR(r){if(!this.a.on)return;this.a.r=Math.max(10,Math.min(1000,Math.round(r)));this.save();if(IOS())nat('anchor',{on:true,lat:this.a.lat,lon:this.a.lon,r:this.a.r,lang:LANG})},
 save(){S.set('anchor',this.a);S.set('anctrack',this.track.slice(-400))},
 watch(){if(!this.a.on)return;wake(true);if(IOS())nat('anchor',{on:true,lat:this.a.lat,lon:this.a.lon,r:this.a.r,lang:LANG});if(!this.un)this.un=GPS.on((f)=>this.fix(f));this.last=Date.now();
  if(!this.chk)this.chk=setInterval(()=>{if(this.a.on&&Date.now()-this.last>120000)this.fire('gps')},10000)},
 fix(f){if(!f||!this.a.on)return;this.last=Date.now();if(f.acc>Math.max(60,this.a.r))return;
  const d=dist(this.a.lat,this.a.lon,f.lat,f.lon);this.d=d;this.acc=f.acc;if(d>(this.a.max||0))this.a.max=d;
  const tp=this.track[this.track.length-1];if(!tp||dist(tp[0],tp[1],f.lat,f.lon)>2||Date.now()-tp[2]>60000){this.track.push([f.lat,f.lon,Date.now()]);if(this.track.length%10===0)this.save()}
  if(d>this.a.r){this.out++;if(this.out>=3)this.fire('drag')}else{this.out=0;if(this.alarm==='gps')this.clear()}
  if(typeof ancDraw==='function')ancDraw()},
 fire(k){if(this.alarm===k&&SND.osc)return;this.alarm=k;bar();if(Date.now()<this.mute)return;SND.siren();
  try{const u=new SpeechSynthesisUtterance(k==='drag'?L2('Συναγερμός άγκυρας. Το σκάφος σέρνεται.','Anchor alarm. The boat is dragging.'):L2('Χάθηκε το GPS.','GPS signal lost.'));u.lang=LANG==='en'?'en-GB':'el-GR';speechSynthesis.speak(u)}catch(e){}},
 clear(){this.alarm='';SND.stop();bar()},
 silence(){this.mute=Date.now()+120000;SND.stop()}};
function bar(){const b=$('alarmBar');if(!b)return;if(ANC.alarm){b.textContent=ANC.alarm==='drag'?L2('⚓ ΣΥΝΑΓΕΡΜΟΣ ΑΓΚΥΡΑΣ – ΤΟ ΣΚΑΦΟΣ ΣΕΡΝΕΤΑΙ!','⚓ ANCHOR ALARM – DRAGGING!'):L2('📡 ΧΑΘΗΚΕ ΤΟ GPS – ΕΛΕΓΞΕ ΤΟ ΣΚΑΦΟΣ','📡 GPS LOST – CHECK THE BOAT');b.classList.add('on')}else b.classList.remove('on')}
if(ANC.a.on)ANC.watch();
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ANC.a.on){WAKE=null;wake(true)}});
window.__anchorNative=function(k){if(k==='drag'||k==='gps')ANC.fire(k)};

let ancDraw=null;
function pAnchor(){T(L2('⚓ Συναγερμός άγκυρας','⚓ Anchor alarm'));const b=S.get('boat',{});
 if(!ANC.a.on){const dep=S.get('anc_in',{d:5,c:30,h:1.2});
  M.innerHTML=`<div class="tip">${L2('Ξυπνάει όλο το σκάφος αν η άγκυρα αρχίσει να σέρνεται ή αν χαθεί το GPS.','Wakes the whole boat if the anchor starts dragging or the GPS is lost.')}</div>
  <div class="box"><div class="grid"><div><label>${L2('Βάθος (m)','Depth (m)')}</label><input id="aD" inputmode="decimal" value="${dep.d}"></div>
  <div><label>${L2('Καδένα έξω (m)','Chain out (m)')}</label><input id="aC" inputmode="decimal" value="${dep.c}"></div>
  <div><label>${L2('Ύψος πλώρης (m)','Bow height (m)')}</label><input id="aH" inputmode="decimal" value="${dep.h}"></div>
  <div><label>${L2('Μήκος σκάφους (m)','Boat length (m)')}</label><input id="aL" inputmode="decimal" value="${b.len||12}"></div></div>
  <div id="aRes" style="margin-top:10px"></div></div>
  <button class="big org" onclick="ancSet('drop')">⚓ ${L2('Η άγκυρα πέφτει ΤΩΡΑ','Anchor is going down NOW')}<small>${L2('Πάτα το όταν η άγκυρα ακουμπά τον βυθό (με το κινητό στην πλώρη)','Press when the anchor touches the bottom (phone at the bow)')}</small></button>
  <button class="big blu" onclick="ancSet('here')">🛥️ ${L2('Είμαι ήδη αγκυροβολημένος','I’m already anchored')}<small>${L2('Κέντρο = εδώ, ο κύκλος γίνεται διπλός για να χωράει το γύρισμα','Centre = here, the circle is doubled to allow for swinging')}</small></button>
  <div id="aG" class="muted"></div>
  <div class="note">${IOS()?L2('Στο iPhone ο συναγερμός δουλεύει και με την εφαρμογή στο παρασκήνιο: θα δεις μπλε ένδειξη θέσης πάνω στην οθόνη και θα έρθει ειδοποίηση με ήχο. Άφησε τον ήχο ανοιχτό και τις ειδοποιήσεις ενεργές. Βάλε το κινητό στον φορτιστή.','On iPhone the alarm also works with the app in the background: you’ll see the blue location indicator and get a notification with sound. Keep the volume up and notifications allowed. Keep the phone on charge.'):L2('Άφησε την εφαρμογή ανοιχτή με την οθόνη αναμμένη και το κινητό στον φορτιστή.','Keep the app open with the screen on and the phone on charge.')}</div>
  <div class="warn">${L2('Ο συναγερμός βοηθά – δεν αντικαθιστά τη βάρδια. Με δυνατό αέρα κάποιος μένει ξύπνιος.','The alarm helps – it does not replace an anchor watch. In strong wind someone stays awake.')}</div>
  <button class="row" onclick="go('guide/anchor')"><span class="e">📖</span><span><b>${L2('Πώς αγκυροβολώ σωστά','How to anchor properly')}</b><small>${L2('μάκρος, βυθός, δοκιμή, αν σέρνεσαι','scope, holding, setting, if you drag')}</small></span></button>
  <button class="row" onclick="go('check/med')"><span class="e">🅿️</span><span><b>${L2('Πρυμνοδέσιμο (Med mooring)','Stern-to (Med mooring)')}</b><small>${L2('βήμα-βήμα','step by step')}</small></span></button>`;
  const calc=()=>{const d=n0($('aD').value,5),c=n0($('aC').value,30),h=n0($('aH').value,1.2),L=n0($('aL').value,12);S.set('anc_in',{d,c,h});
   const vh=d+h,hz=Math.sqrt(Math.max(c*c-vh*vh,0)),ratio=c/Math.max(vh,.1),r=Math.ceil(hz+L+10);
   $('aRes').innerHTML=`<div class="kv"><span>${L2('Μάκρος','Scope')}</span><b style="color:${ratio<4?'var(--red)':ratio<5?'var(--yel)':'var(--grn)'}">${ratio.toFixed(1)} : 1</b><span>${L2('Ακτίνα συναγερμού','Alarm radius')}</span><b>${r} m</b></div>`+(ratio<4?`<div class="warn">${L2('Λίγη καδένα! Θέλει τουλάχιστον','Too little chain! You need at least')} ${Math.ceil(vh*5)} m (5:1).</div>`:'');ANC._r=r};
  ['aD','aC','aH','aL'].forEach(i=>$(i).oninput=calc);calc();
  const un=GPS.on((f,e)=>{const g=$('aG');if(!g)return;g.innerHTML=f?`📍 ${fLat(f.lat)} ${fLon(f.lon)} · ±${Math.round(f.acc)} m`:gpsErrText(e)});CLEAN.push(un);return}
 /* ενεργός */
 M.innerHTML=`<canvas id="aCv" width="640" height="640" style="width:100%;max-width:420px;display:block;margin:0 auto;background:#06101b;border-radius:50%"></canvas>
  <div class="grid" style="margin-top:10px"><div class="box" style="text-align:center"><div class="muted">${L2('Απόσταση από άγκυρα','Distance to anchor')}</div><div class="num" id="aDst">–</div></div>
  <div class="box" style="text-align:center"><div class="muted">${L2('Όριο','Limit')}</div><div class="num" id="aRad">${ANC.a.r}<span class="unit"> m</span></div><button class="btn s" onclick="ANC.setR(ANC.a.r-5);ancDraw()">−5</button><button class="btn s" onclick="ANC.setR(ANC.a.r+5);ancDraw()">+5</button></div></div>
  <div class="box kv"><span>${L2('Μέγιστη απόσταση','Max distance')}</span><b id="aMax">–</b><span>GPS</span><b id="aAcc">–</b><span>${L2('Από τις','Since')}</span><b>${hhmm(ANC.a.t)}</b><span>${L2('Άγκυρα','Anchor')}</span><b style="font-size:.85em">${fLat(ANC.a.lat)} ${fLon(ANC.a.lon)}</b></div>
  ${ANC.alarm?`<button class="big red" onclick="ANC.silence()">🔇 ${L2('Σίγαση 2 λεπτά','Silence 2 minutes')}</button>`:''}
  <button class="big gry" onclick="SND.siren();setTimeout(()=>SND.stop(),2500)">🔊 ${L2('Δοκιμή ήχου','Test sound')}</button>
  <button class="big gry" onclick="ancDark()">🌑 ${L2('Σκοτεινή οθόνη (για τη νύχτα)','Dark screen (for the night)')}</button>
  <button class="big red" onclick="if(confirm(L2('Σταματάω τον συναγερμό άγκυρας;','Stop the anchor alarm?'))){ANC.stop();pAnchor()}">⏹ ${L2('Τέλος – σηκώσαμε άγκυρα','Stop – anchor up')}</button>`;
 ancDraw=function(){const c=$('aCv');if(!c){ancDraw=null;return}const x=c.getContext('2d'),W=c.width,C=W/2,A=ANC.a,sc=(C-30)/Math.max(A.r*1.25,(ANC.d||0)*1.1,(A.max||0)*1.05),cl=Math.cos(A.lat*D2R);
  const P=(la,lo)=>[C+(lo-A.lon)*111320*cl*sc,C-(la-A.lat)*110540*sc];
  x.clearRect(0,0,W,W);x.fillStyle='#06101b';x.fillRect(0,0,W,W);
  x.strokeStyle='#1d3550';x.lineWidth=1;for(let k=1;k<=4;k++){x.beginPath();x.arc(C,C,(C-30)*k/4,0,7);x.stroke()}
  x.fillStyle='#9fb2c6';x.font='bold 26px system-ui';x.textAlign='center';x.fillText('N',C,26);
  x.strokeStyle=ANC.alarm?'#e0483e':'#3fae74';x.lineWidth=5;x.setLineDash([14,10]);x.beginPath();x.arc(C,C,A.r*sc,0,7);x.stroke();x.setLineDash([]);
  x.fillStyle='rgba(242,193,78,.55)';ANC.track.forEach(p=>{const q=P(p[0],p[1]);x.beginPath();x.arc(q[0],q[1],3.5,0,7);x.fill()});
  x.font='44px system-ui';x.fillText('⚓',C,C+15);
  const f=GPS.fix;if(f){const q=P(f.lat,f.lon);x.fillStyle=ANC.alarm?'#e0483e':'#4f9bd9';x.beginPath();x.arc(q[0],q[1],13,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=3;x.stroke()}
  const d=ANC.d;if($('aDst'))$('aDst').innerHTML=d==null?'–':Math.round(d)+'<span class="unit"> m</span>';if($('aRad'))$('aRad').innerHTML=A.r+'<span class="unit"> m</span>';
  if($('aMax'))$('aMax').textContent=A.max?Math.round(A.max)+' m':'–';if($('aAcc'))$('aAcc').textContent=ANC.acc?'±'+Math.round(ANC.acc)+' m':L2('αναζήτηση…','searching…')};
 ancDraw();const iv=setInterval(()=>ancDraw&&ancDraw(),3000);CLEAN.push(()=>{clearInterval(iv);ancDraw=null})}
function ancSet(k){const f=GPS.fix;SND.unlock();
 if(!f||Date.now()-f.t>30000){alert(L2('Δεν υπάρχει ακόμα θέση GPS. Περίμενε λίγο, έξω με θέα στον ουρανό.','No GPS fix yet. Wait a moment outside with open sky.'));return}
 if(f.acc>50&&!confirm(L2('Το GPS είναι ακόμα ανακριβές (±'+Math.round(f.acc)+' m). Συνεχίζω;','GPS is still inaccurate (±'+Math.round(f.acc)+' m). Continue?')))return;
 let r=ANC._r||50;if(k==='here')r=Math.ceil((r-10)*2+10);ANC.start(f.lat,f.lon,r);pAnchor()}
function ancDark(){const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:70;background:#000;color:#5a1010;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:1.1em;text-align:center';
 d.innerHTML=`<div id="dkD" style="font-size:3.4em;font-weight:900;color:#7a1a14"></div><div>${L2('Άγγιξε για επιστροφή','Tap to return')}</div>`;document.body.appendChild(d);
 const iv=setInterval(()=>{if(ANC.alarm){d.remove();clearInterval(iv);return}const e=document.getElementById('dkD');if(e)e.textContent=ANC.d==null?'–':Math.round(ANC.d)+' / '+ANC.a.r+' m'},2000);d.onclick=()=>{clearInterval(iv);d.remove()}}

/* ======================================================================
   🆘 MOB – Άνθρωπος στη θάλασσα
   ====================================================================== */
let MOB=S.get('mob',null);
function mobPress(){COMP.ask();SND.unlock();const f=GPS.fix;const ok=f&&Date.now()-f.t<20000;
 MOB={t:Date.now(),lat:ok?f.lat:null,lon:ok?f.lon:null,acc:ok?f.acc:null};S.set('mob',MOB);SND.beep(1400,300);
 if(!ok){const un=GPS.on(g=>{if(g&&MOB&&MOB.lat==null&&Date.now()-MOB.t<60000){MOB.lat=g.lat;MOB.lon=g.lon;MOB.acc=g.acc;MOB.late=Math.round((Date.now()-MOB.t)/1000);S.set('mob',MOB);un()}})}
 pMob()}
function pMob(){T(L2('🆘 Άνθρωπος στη θάλασσα','🆘 Man overboard'));
 if(!MOB){M.innerHTML=`<button class="big red" style="padding:46px 14px;font-size:1.6em" onclick="mobPress()">🆘 MOB<small style="font-size:.5em">${L2('ΠΑΤΑ ΤΩΡΑ – κρατάει τη θέση και την ώρα','PRESS NOW – saves the position and time')}</small></button>`+mobSteps();const un=GPS.on(()=>{});CLEAN.push(un);return}
 M.innerHTML=`<div class="box" style="text-align:center;border-color:var(--red)">
  <div class="muted">${L2('Ο άνθρωπος είναι προς','The person is towards')}</div>
  <svg id="mArr" viewBox="0 0 100 100" style="width:150px;height:150px;transition:transform .3s"><polygon points="50,6 78,86 50,68 22,86" fill="#e0483e" stroke="#fff" stroke-width="3"/></svg>
  <div class="num" id="mD">–</div><div id="mB" style="font-size:1.3em;font-weight:800"></div><div id="mT" class="muted"></div></div>
  <div class="box"><div class="muted">${L2('Θέση MOB','MOB position')}</div><div class="pos" id="mP">${MOB.lat!=null?fLat(MOB.lat)+'<br>'+fLon(MOB.lon):L2('αναμονή GPS…','waiting for GPS…')}</div></div>
  <button class="big org" onclick="go('radio/mayday/mob')">📻 MAYDAY ${L2('με αυτή τη θέση','with this position')}</button>
  <button class="big blu" onclick="go('plot')">📡 ${L2('Δες το στο plotter','Show on the plotter')}</button>
  <button class="big gry" onclick="shareTxt('MOB '+hhmm(MOB.t)+' '+(MOB.lat!=null?fLat(MOB.lat)+' '+fLon(MOB.lon):''))">📤 ${L2('Αποστολή θέσης','Send position')}</button>`+mobSteps()+
  `<button class="big red" onclick="if(confirm(L2('Τέλος MOB; Η θέση θα σβηστεί.','End MOB? The position will be cleared.'))){MOB=null;S.set('mob',null);pMob()}">✅ ${L2('Τον ανεβάσαμε – τέλος','Recovered – end')}</button>`;
 const up=()=>{const f=GPS.fix;const s=Math.round((Date.now()-MOB.t)/1000);if($('mT'))$('mT').textContent=L2('Πριν ','')+Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+L2('',' ago')+' · '+hhmm(MOB.t)+(f?' · GPS ±'+Math.round(f.acc)+' m':'');
  if(MOB.lat!=null&&$('mP'))$('mP').innerHTML=fLat(MOB.lat)+'<br>'+fLon(MOB.lon);
  if(!f||MOB.lat==null)return;const d=dist(f.lat,f.lon,MOB.lat,MOB.lon),b=brg(f.lat,f.lon,MOB.lat,MOB.lon);
  $('mD').innerHTML=fD(d).replace(' ','<span class="unit"> ')+'</span>';$('mB').textContent=Math.round(b)+'°T '+card(b);
  const h=COMP.hd!=null?COMP.hd:(f.hd!=null&&f.spd>0.8?f.hd:null);$('mArr').style.transform='rotate('+((h==null?b:b-h))+'deg)';$('mArr').style.opacity=h==null?.6:1};
 const un=GPS.on(up);const iv=setInterval(up,1000);CLEAN.push(un,()=>clearInterval(iv));up()}
function mobSteps(){return `<h3>${L2('Τι κάνεις – με τη σειρά','What to do – in order')}</h3>`+[
 L2('ΦΩΝΑΞΕ «Άνθρωπος στη θάλασσα!» – όλοι στο κατάστρωμα.','SHOUT “Man overboard!” – all hands on deck.'),
 L2('Ένας ΔΕΙΧΝΕΙ με το χέρι τον άνθρωπο ΣΥΝΕΧΕΙΑ και δεν κάνει τίποτα άλλο.','One person POINTS at the casualty CONTINUOUSLY and does nothing else.'),
 L2('Ρίξε κυκλικό σωσίβιο / danbuoy / ό,τι επιπλέει, αμέσως.','Throw the lifebuoy / danbuoy / anything that floats, immediately.'),
 L2('Πάτα MOB (εδώ και στο plotter).','Press MOB (here and on the plotter).'),
 L2('Με μηχανή: στρίψε ΠΡΟΣ την πλευρά που έπεσε (να φύγει η προπέλα μακριά του). Μεγάλο σκάφος: στροφή Williamson.','Under power: turn TOWARDS the side they fell (to swing the propeller away). Larger vessel: Williamson turn.'),
 L2('Με πανιά: «quick stop» – πάνε στον αέρα (tack) χωρίς να λασκάρεις τον φλόκο, σταμάτα κοντά του. Μηχανή ON, σχοινιά έξω από την προπέλα.','Under sail: “quick stop” – tack without releasing the jib, stop near them. Engine ON, all lines clear of the propeller.'),
 L2('Δεν τον βλέπεις ή δεν μπορείς να τον ανεβάσεις; DSC + MAYDAY στο VHF 16 αμέσως.','Can’t see them or can’t recover them? DSC + MAYDAY on VHF 16 at once.'),
 L2('Πλησίασε αργά με την πλώρη στον αέρα. Κοντά του η μηχανή σε ΝΕΚΡΟ – ποτέ κοντά στην προπέλα.','Approach slowly, bow into the wind. Near the person, engine in NEUTRAL – never near the propeller.'),
 L2('Ανέβασέ τον με σκάλα, σαμπρέλα (lifesling) ή μανέλα με παλάγκο, όσο πιο οριζόντια γίνεται. Μετά: υποθερμία (δες Πρώτες βοήθειες).','Recover with a ladder, lifesling or halyard with a tackle, as horizontal as possible. Then treat for hypothermia (see First aid).')
].map((s,i)=>`<div class="chk"><div class="bx">${i+1}</div><span style="text-decoration:none;color:var(--tx)">${s}</span></div>`).join('')}

/* ======================================================================
   📻 ΑΣΥΡΜΑΤΟΣ – MAYDAY / PAN-PAN / SÉCURITÉ
   ====================================================================== */
const NATURE=[
 ['sink',['Βουλιάζω / μπάζω νερά','Sinking / taking water'],'WE ARE SINKING'],
 ['fire',['Φωτιά','Fire'],'WE HAVE A FIRE ON BOARD'],
 ['mob',['Άνθρωπος στη θάλασσα','Man overboard'],'MAN OVERBOARD'],
 ['coll',['Σύγκρουση','Collision'],'WE HAVE HAD A COLLISION AND ARE TAKING WATER'],
 ['agr',['Προσάραξη με κίνδυνο','Aground and in danger'],'WE ARE AGROUND AND IN DANGER'],
 ['med',['Σοβαρό ιατρικό – κίνδυνος ζωής','Serious medical – life in danger'],'WE HAVE A PERSON WITH A LIFE-THREATENING MEDICAL EMERGENCY'],
 ['raft',['Εγκαταλείπουμε στη σχεδία','Abandoning to the liferaft'],'WE ARE ABANDONING TO THE LIFERAFT'],
 ['cap',['Ανατροπή','Capsized'],'WE HAVE CAPSIZED']];
const PANN=[
 ['eng',['Βλάβη μηχανής, παρασυρόμαστε','Engine failure, drifting'],'WE HAVE ENGINE FAILURE AND ARE DRIFTING','WE REQUIRE A TOW'],
 ['rud',['Βλάβη πηδαλίου','Steering failure'],'WE HAVE LOST STEERING','WE REQUIRE ASSISTANCE'],
 ['medc',['Ιατρική συμβουλή','Medical advice'],'WE HAVE A CREW MEMBER WHO IS ILL','WE REQUIRE MEDICAL ADVICE'],
 ['dism',['Σπασμένος ιστός','Dismasted'],'WE ARE DISMASTED, NO DANGER TO LIFE AT PRESENT','WE REQUIRE ASSISTANCE']];
function boatId(){const b=S.get('boat',{});const nm=(b.name||'').trim().toUpperCase()||'[BOAT NAME]';
 return {nm,cs:(b.cs||'').trim().toUpperCase(),mmsi:(b.mmsi||'').trim(),pob:b.pob||'',desc:[b.len?b.len+' METRE':'',(b.col||'').toUpperCase(),({sail:'SAILING YACHT',motor:'MOTOR YACHT',cat:'CATAMARAN',rib:'RIB',fish:'FISHING BOAT'})[b.type]||''].filter(Boolean).join(' ')}}
function spell(s){return s.replace(/[^A-Z0-9]/gi,'').toUpperCase().split('').map(c=>/[0-9]/.test(c)?NUMS[+c]:PHON[c.charCodeAt(0)-65]).join(' ')}
let RTAB='mayday',RNAT=null;
function pRadio(sub,arg){T(L2('📻 Ασύρματος VHF','📻 VHF radio'));if(sub)RTAB=sub;if(arg==='mob')RNAT='mob';
 const tabs=[['mayday','MAYDAY'],['pan','PAN-PAN'],['sec','SÉCURITÉ'],['abc',L2('Αλφάβητο','Alphabet')]];
 M.innerHTML=`<div class="seg">${tabs.map(t=>`<button class="${RTAB===t[0]?'on':''}" onclick="RTAB='${t[0]}';pRadio()">${t[1]}</button>`).join('')}</div><div id="rB"></div>
 <button class="row" onclick="go('guide/radio')"><span class="e">📖</span><span><b>${L2('VHF – κανάλια, DSC, σωστή κλήση','VHF – channels, DSC, proper calls')}</b></span></button>
 <div class="tip">📞 ${L2('Από κινητό: <b>112</b> (Ευρώπη) · <b>108</b> Λιμενικό (Ελλάδα). Στη θάλασσα το VHF 16 ακούγεται από όλα τα πλοία γύρω σου – το κινητό μόνο από έναν.','By phone: <b>112</b> (Europe) · <b>108</b> Hellenic Coast Guard (Greece). At sea VHF 16 is heard by every ship around you – a phone call by only one.')}<div style="margin-top:6px"><a class="btn" href="tel:112">📞 112</a><a class="btn" href="tel:108">📞 108</a></div></div>`;
 const B=$('rB');
 if(RTAB==='abc'){B.innerHTML=`<table>${PHON.map((p,i)=>`<tr><td><b>${String.fromCharCode(65+i)}</b></td><td>${p}</td></tr>`).join('')}${NUMS.map((p,i)=>`<tr><td><b>${i}</b></td><td>${p}</td></tr>`).join('')}</table>`;return}
 const id=boatId();
 const sel=(list,cur)=>`<select id="rN">${list.map(n=>`<option value="${n[0]}" ${n[0]===cur?'selected':''}>${Lx(n[1])}</option>`).join('')}</select>`;
 B.innerHTML=(RTAB==='mayday'?`<div class="warn">${L2('MAYDAY μόνο όταν κινδυνεύει ζωή ή το σκάφος. 1) Πάτα το κόκκινο DSC 5″. 2) Κανάλι 16, υψηλή ισχύς. 3) Διάβασε αργά το κείμενο. 4) Χωρίς απάντηση σε 2′: ξανά.','MAYDAY only when life or the vessel is in grave danger. 1) Hold the red DSC button 5 s. 2) Channel 16, high power. 3) Read the script slowly. 4) No answer in 2 min: repeat.')}</div><label>${L2('Τι συμβαίνει','What is happening')}</label>${sel(NATURE,RNAT||'sink')}`:
  RTAB==='pan'?`<div class="note">${L2('PAN-PAN: επείγον, αλλά όχι άμεσος κίνδυνος ζωής. Κανάλι 16.','PAN-PAN: urgent, but no immediate danger to life. Channel 16.')}</div><label>${L2('Τι συμβαίνει','What is happening')}</label>${sel(PANN,'eng')}`:
  `<div class="note">${L2('SÉCURITÉ: προειδοποίηση για κίνδυνο στη ναυσιπλοΐα (πλωτό αντικείμενο, σβηστός φάρος). Κλήση στο 16, μήνυμα σε κανάλι εργασίας.','SÉCURITÉ: navigation warning (floating hazard, unlit light). Call on 16, message on a working channel.')}</div><label>${L2('Ο κίνδυνος (στα αγγλικά)','The hazard (in English)')}</label><input id="rH" value="LARGE FLOATING CONTAINER">`)+
  `<div class="grid"><div><label>${L2('Άτομα στο σκάφος','Persons on board')}</label><input id="rP" inputmode="numeric" value="${esc(id.pob)}"></div><div><label>${L2('Θέση','Position')}</label><div id="rG" class="muted" style="padding-top:8px">GPS…</div></div></div>
  ${id.nm==='[BOAT NAME]'?`<div class="note">${L2('Συμπλήρωσε όνομα, χαρακτηριστικό κλήσης και MMSI στο','Fill in name, call sign and MMSI in')} <a href="#/boat" style="color:var(--yel)">⛵ ${L2('Το σκάφος μου','My boat')}</a></div>`:''}
  <h3>${L2('Διάβασε αυτό στο VHF','Read this on the VHF')}</h3><div class="script" id="rS"></div>
  <button class="big blu" onclick="sayScript()">🔊 ${L2('Διάβασέ το δυνατά (εξάσκηση)','Read it aloud (practice)')}</button>
  <div class="muted">${L2('Όνομα σκάφους με φωνητικό αλφάβητο:','Boat name in phonetic alphabet:')} <b>${esc(spell(id.nm))}</b></div>`;
 const build=()=>{const f=MOB&&RNAT==='mob'&&MOB.lat!=null?{lat:MOB.lat,lon:MOB.lon}:GPS.fix;const pos=f?radioPos(f.lat,f.lon):'[POSITION / DISTANCE AND BEARING FROM A LANDMARK]';
  if($('rG'))$('rG').innerHTML=f?fLat(f.lat)+'<br>'+fLon(f.lon):L2('αναζήτηση GPS…','searching GPS…');
  const pob=($('rP')&&$('rP').value)||'[NUMBER]',ids=`${id.nm}${id.cs?', CALL SIGN '+spell(id.cs):''}${id.mmsi?', MMSI '+id.mmsi.split('').join(' '):''}`;let s='';
  if(RTAB==='mayday'){const n=NATURE.find(x=>x[0]===($('rN')?$('rN').value:'sink'))||NATURE[0];RNAT=n[0];
   s=`<em>MAYDAY, MAYDAY, MAYDAY</em>\nTHIS IS ${id.nm}, ${id.nm}, ${id.nm}${id.cs?', CALL SIGN '+spell(id.cs):''}${id.mmsi?', MMSI '+id.mmsi.split('').join(' '):''}\n<em>MAYDAY</em> ${ids}\nMY POSITION IS ${pos}\n${n[2]}\nI REQUIRE IMMEDIATE ASSISTANCE\n${pob} PERSONS ON BOARD\n${id.desc?id.desc+'\n':''}<em>OVER</em>`}
  else if(RTAB==='pan'){const n=PANN.find(x=>x[0]===($('rN')?$('rN').value:'eng'))||PANN[0];
   s=`<em>PAN-PAN, PAN-PAN, PAN-PAN</em>\nALL STATIONS, ALL STATIONS, ALL STATIONS\nTHIS IS ${id.nm}, ${id.nm}, ${id.nm}${id.cs?', CALL SIGN '+spell(id.cs):''}${id.mmsi?', MMSI '+id.mmsi.split('').join(' '):''}\nMY POSITION IS ${pos}\n${n[2]}\n${n[3]}\n${pob} PERSONS ON BOARD\n${id.desc?id.desc+'\n':''}<em>OVER</em>`}
  else{const h=(($('rH')&&$('rH').value)||'').toUpperCase();s=`<em>SÉCURITÉ, SÉCURITÉ, SÉCURITÉ</em>\nALL STATIONS, ALL STATIONS, ALL STATIONS\nTHIS IS ${id.nm}, ${id.nm}, ${id.nm}\n${h} IN POSITION ${pos}\nVESSELS ARE ADVISED TO KEEP A SHARP LOOKOUT\n<em>OUT</em>`}
  if($('rS'))$('rS').innerHTML=s};
 ['rN','rP','rH'].forEach(i=>{if($(i))$(i).oninput=$(i).onchange=build});build();const un=GPS.on(build);CLEAN.push(un)}
function sayScript(){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance($('rS').textContent.replace(/\n/g,'. '));u.lang='en-GB';u.rate=.85;speechSynthesis.speak(u)}catch(e){alert(L2('Η ανάγνωση δεν υποστηρίζεται εδώ.','Reading aloud is not supported here.'))}}

/* ======================================================================
   🌬️ ΚΑΙΡΟΣ – πρόγνωση (Open-Meteo), βαρόμετρο, Μποφόρ
   ====================================================================== */
let WTAB='fc';
function pWx(){T(L2('🌬️ Καιρός & Μποφόρ','🌬️ Weather & Beaufort'));
 const tabs=[['fc',L2('Πρόγνωση','Forecast')],['baro',L2('Βαρόμετρο','Barometer')],['bft','Beaufort']];
 M.innerHTML=`<div class="seg">${tabs.map(t=>`<button class="${WTAB===t[0]?'on':''}" onclick="WTAB='${t[0]}';pWx()">${t[1]}</button>`).join('')}</div><div id="wB"></div>`;const B=$('wB');
 if(WTAB==='bft'){B.innerHTML=`<table><tr><th>Bf</th><th>kn</th><th>${L2('Κύμα','Wave')}</th><th>${L2('Τι κάνεις','What to do')}</th></tr>${BEAUFORT.map(b=>`<tr><td><span class="pill" style="background:${BFCOL[b[0]]}">${b[0]}</span><br><small>${Lx(b[3])}</small></td><td>${b[1]}–${b[2]>200?'+':b[2]}</td><td>${b[4]} m</td><td><small class="muted">${Lx(b[5])}</small><br>${Lx(b[6])}</td></tr>`).join('')}</table>
  <button class="row" onclick="go('guide/meltemi')"><span class="e">🌬️</span><span><b>${L2('Μελτέμι','Meltemi')}</b><small>${L2('ο καλοκαιρινός αέρας του Αιγαίου','the Aegean summer wind')}</small></span></button>`;return}
 if(WTAB==='baro'){baroPage(B);return}
 const c=S.get('fc',null);B.innerHTML=`<button class="big blu" onclick="getFc()">📡 ${L2('Πρόγνωση για εδώ (3 μέρες)','Forecast for here (3 days)')}<small>${L2('χρειάζεται internet · μετά μένει αποθηκευμένη','needs internet · then stays saved')}</small></button><div id="fcO">${c?fcTable(c):''}</div>
  <div class="note">${L2('Η πρόγνωση είναι από μοντέλο υπολογιστή. Πριν φύγεις, δες και τα επίσημα ναυτιλιακά δελτία (μετεωρολογική υπηρεσία, παράκτιοι σταθμοί στο VHF). Οι ριπές μέσα σε κόλπους και κάτω από βουνά είναι συχνά πολύ δυνατότερες.','The forecast comes from a computer model. Before leaving, also check the official marine forecasts (national weather service, coast radio stations on VHF). Gusts in bays and under mountains are often much stronger.')}</div>
  <div class="muted" style="font-size:.75em">${L2('Δεδομένα καιρού','Weather data')}: Open-Meteo.com (CC BY 4.0)</div>`}
function getFc(){const o=$('fcO');o.innerHTML=`<div class="muted">${L2('Βρίσκω θέση…','Getting position…')}</div>`;
 const go2=f=>{const la=f.lat.toFixed(2),lo=f.lon.toFixed(2);o.innerHTML=`<div class="muted">${L2('Κατεβάζω πρόγνωση…','Downloading forecast…')}</div>`;
  const u1=`https://api.open-meteo.com/v1/forecast?latitude=${la}&longitude=${lo}&hourly=wind_speed_10m,wind_gusts_10m,wind_direction_10m,pressure_msl,precipitation_probability&wind_speed_unit=kn&forecast_days=3&timezone=auto`,
   u2=`https://marine-api.open-meteo.com/v1/marine?latitude=${la}&longitude=${lo}&hourly=wave_height,wave_direction,wave_period&forecast_days=3&timezone=auto`;
  Promise.all([fetch(u1).then(r=>r.json()),fetch(u2).then(r=>r.json()).catch(()=>null)]).then(([a,m])=>{if(!a||!a.hourly)throw 0;const c={t:Date.now(),la,lo,h:a.hourly,w:m&&m.hourly?m.hourly:null};S.set('fc',c);if($('fcO'))$('fcO').innerHTML=fcTable(c)})
   .catch(()=>{if($('fcO'))$('fcO').innerHTML=`<div class="warn">${L2('Δεν υπάρχει σύνδεση. Δοκίμασε όταν έχεις internet.','No connection. Try again when online.')}</div>`})};
 if(GPS.fix&&Date.now()-GPS.fix.t<300000)go2(GPS.fix);else{let done=false;const un=GPS.on((f,e)=>{if(f&&!done){done=true;setTimeout(un,0);go2(f)}else if(e&&e.code===1){o.innerHTML=gpsErrText(e)}});CLEAN.push(un)}}
function fcTable(c){const h=c.h,now=Date.now();let rows='';
 for(let i=0;i<h.time.length;i+=3){const t=new Date(h.time[i]);if(t.getTime()<now-3*3600e3)continue;const kn=h.wind_speed_10m[i],g=h.wind_gusts_10m[i],dir=h.wind_direction_10m[i],b=bft(kn),wv=c.w&&c.w.wave_height?c.w.wave_height[i]:null;
  const day=t.toLocaleDateString(LANG==='en'?'en-GB':'el-GR',{weekday:'short'});
  rows+=`<tr${g>=25?' style="background:#3b1512"':''}><td>${day}<br><b>${String(t.getHours()).padStart(2,'0')}:00</b></td><td><span style="display:inline-block;transform:rotate(${dir+180}deg)">⬆</span> ${card(dir)}</td><td><b>${Math.round(kn)}</b> <small class="muted">(${Math.round(g)})</small></td><td><span class="pill" style="background:${BFCOL[b]}">${b}</span></td><td>${wv==null?'–':wv.toFixed(1)+' m'}</td><td>${h.pressure_msl?Math.round(h.pressure_msl[i]):''}</td></tr>`}
 return `<div class="muted" style="margin:6px 0">${L2('Ενημέρωση','Updated')} ${new Date(c.t).toLocaleString(LANG==='en'?'en-GB':'el-GR',{weekday:'short',hour:'2-digit',minute:'2-digit'})} · ${c.la}, ${c.lo}</div>
 <table><tr><th>${L2('Ώρα','Time')}</th><th>${L2('Από','From')}</th><th>kn (${L2('ριπή','gust')})</th><th>Bf</th><th>${L2('Κύμα','Wave')}</th><th>hPa</th></tr>${rows}</table>
 <div class="muted" style="font-size:.8em">${L2('Κόκκινη γραμμή = ριπές 25 kn και πάνω. Το βελάκι δείχνει προς τα πού φυσάει.','Red row = gusts of 25 kn or more. The arrow points where the wind is blowing to.')}</div>`}
function baroPage(B){const log=S.get('baro',[]);
 const trend=()=>{const l=S.get('baro',[]);if(l.length<2)return null;const last=l[l.length-1];const old=l.filter(x=>last.t-x.t>=2.5*3600e3&&last.t-x.t<=3.5*3600e3);if(!old.length)return null;return last.p-old[old.length-1].p};
 const say=d=>d==null?L2('Χρειάζονται 3 ώρες μετρήσεων για την τάση. Άφησε τη σελίδα ανοιχτή ή γράφε μετρήσεις.','3 hours of readings are needed for the trend. Keep this page open or log readings.'):
  d<=-6?`<div class="warn">${L2('Πτώση','Fall')} ${d.toFixed(1)} hPa/3h – ${L2('ΠΙΘΑΝΟ ΘΥΕΛΛΩΔΗΣ ΑΝΕΜΟΣ. Πήγαινε σε απάγκιο.','GALE LIKELY. Head for shelter.')}</div>`:
  d<=-3?`<div class="warn">${L2('Πτώση','Fall')} ${d.toFixed(1)} hPa/3h – ${L2('ο αέρας θα δυναμώσει. Ετοιμάσου.','wind will increase. Get ready.')}</div>`:
  d>=3?`<div class="note">${L2('Γρήγορη άνοδος','Rapid rise')} +${d.toFixed(1)} hPa/3h – ${L2('μπορεί να φέρει δυνατό αέρα μετά από κακοκαιρία.','can bring strong wind after a front.')}</div>`:
  `<div class="tip">${L2('Σταθερό','Steady')} (${d>0?'+':''}${d.toFixed(1)} hPa/3h) – ${L2('καμία αλλαγή.','no change expected.')}</div>`;
 B.innerHTML=`<div class="box" style="text-align:center"><div class="muted">${L2('Πίεση τώρα','Pressure now')}</div><div class="num" id="bV">–</div><div id="bE" class="muted"></div></div><div id="bT">${say(trend())}</div>
 <div class="box"><label>${L2('Ή γράψε τη μέτρηση από το βαρόμετρο του σκάφους (hPa)','Or log the reading from the boat’s barometer (hPa)')}</label><div style="display:flex;gap:8px"><input id="bM" inputmode="decimal" placeholder="1013"><button class="btn" onclick="const v=n0($('bM').value,0);if(v>900&&v<1100){baroAdd(v,1);pWx()}">+</button></div></div>
 <h3>${L2('Τελευταίες μετρήσεις','Recent readings')}</h3><table>${log.slice(-12).reverse().map(x=>`<tr><td>${new Date(x.t).toLocaleString(LANG==='en'?'en-GB':'el-GR',{weekday:'short',hour:'2-digit',minute:'2-digit'})}</td><td><b>${x.p.toFixed(1)}</b> hPa${x.m?' ✍️':''}</td></tr>`).join('')}</table>
 <div class="tip">${L2('Στη θάλασσα η πίεση του κινητού ≈ πίεση στη στάθμη της θάλασσας. Αυτό που μετράει είναι η ΤΑΣΗ: πτώση 3 hPa σε 3 ώρες = δυνατός αέρας έρχεται.','At sea level the phone reading ≈ sea-level pressure. What matters is the TREND: a fall of 3 hPa in 3 hours = strong wind coming.')}</div>`;
 if(window.nativeBaro){let lastLog=0;const h=e=>{const d=e.detail||{};if(d.err){$('bE')&&($('bE').textContent=d.err==='denied'?L2('Δώσε άδεια «Κίνηση & Γυμναστική» στις Ρυθμίσεις.','Allow “Motion & Fitness” in Settings.'):L2('Το κινητό δεν έχει βαρόμετρο.','This phone has no barometer.'));return}
   if(d.hPa&&$('bV')){$('bV').innerHTML=d.hPa.toFixed(1)+'<span class="unit"> hPa</span>';const l=S.get('baro',[]),la=l[l.length-1];if(!la||Date.now()-la.t>600000){baroAdd(d.hPa,0);$('bT').innerHTML=say(trend())}}};
  document.addEventListener('nativebaro',h);nativeBaro.start();CLEAN.push(()=>{document.removeEventListener('nativebaro',h);nativeBaro.stop()})}
 else $('bE').textContent=L2('Το βαρόμετρο του κινητού διαβάζεται μέσα στην εφαρμογή iPhone. Εδώ μπορείς να γράφεις μετρήσεις.','The phone’s barometer is read inside the iPhone app. Here you can log readings.')}
function baroAdd(p,m){const l=S.get('baro',[]);l.push({t:Date.now(),p:Math.round(p*10)/10,m:m?1:0});S.set('baro',l.filter(x=>Date.now()-x.t<3*86400e3).slice(-500))}

/* ======================================================================
   🚦 COLREG – φώτα, σχήματα, ήχοι, κανόνες, quiz
   ====================================================================== */
const LC={w:'#fffbe6',r:'#ff2a1f',g:'#1fff6a',y:'#ffd21f'};
function colSVG(K,day,noHull){let s=`<svg class="col" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><defs>${Object.keys(LC).map(k=>`<radialGradient id="gl${k}"><stop offset="0" stop-color="${LC[k]}" stop-opacity="1"/><stop offset=".35" stop-color="${LC[k]}" stop-opacity=".7"/><stop offset="1" stop-color="${LC[k]}" stop-opacity="0"/></radialGradient>`).join('')}</defs>`;
 const sm=K.small;const hull=sm?'M70,96 L130,96 L126,106 L76,106 Z':'M28,92 L172,92 L164,106 L42,106 Z';
 if(day){s+=`<rect width="200" height="96" fill="#9cc6ea"/><rect y="96" width="200" height="24" fill="#2f5d87"/><path d="${hull}" fill="#3a3f46"/>`;
  if(sm)s+=`<rect x="92" y="86" width="16" height="10" fill="#e8e8e8"/>`;else s+=`<rect x="110" y="80" width="40" height="12" fill="#e8e8e8"/>`;
  const ms=K.m===2?[[80,36],[135,18]]:K.m===1?[[95,18]]:K.sail?[[95,14]]:[];ms.forEach(m=>s+=`<line x1="${m[0]}" y1="92" x2="${m[0]}" y2="${m[1]}" stroke="#222" stroke-width="2.2"/>`);
  if(K.sail&&K.id==='sail')s+=`<path d="M97,16 L97,88 L150,88 Z" fill="#f4f4f4" stroke="#bbb"/><path d="M93,20 L93,88 L52,88 Z" fill="#f4f4f4" stroke="#bbb"/>`;
  if(K.s&&K.s.length){const x0=K.s[0][1];s+=`<line x1="${ms.length?ms[0][0]:95}" y1="${(ms[0]||[0,20])[1]+2}" x2="${x0}" y2="${K.s[K.s.length-1][2]+10}" stroke="#555" stroke-width=".8"/>`}
  (K.s||[]).forEach(([t,x,y])=>{if(t==='ball')s+=`<circle cx="${x}" cy="${y}" r="6" fill="#111"/>`;else if(t==='cone-up')s+=`<path d="M${x},${y-6} L${x+6},${y+6} L${x-6},${y+6} Z" fill="#111"/>`;else if(t==='cone-dn')s+=`<path d="M${x-6},${y-6} L${x+6},${y-6} L${x},${y+6} Z" fill="#111"/>`;else if(t==='diamond')s+=`<path d="M${x},${y-7} L${x+6},${y} L${x},${y+7} L${x-6},${y} Z" fill="#111"/>`;else if(t==='cyl')s+=`<rect x="${x-5}" y="${y-8}" width="10" height="16" fill="#111"/>`});
  if(!(K.s&&K.s.length))s+=`<text x="100" y="60" text-anchor="middle" font-size="9" fill="#234">${L2('χωρίς σχήμα ημέρας','no day shape')}</text>`}
 else{s+=`<rect width="200" height="120" fill="#03070d"/>`;if(!noHull)s+=`<path d="${hull}" fill="none" stroke="#14202e" stroke-width="1.2"/>`;
  (K.l||[]).forEach(([c,x,y])=>{s+=`<circle cx="${x}" cy="${y}" r="15" fill="url(#gl${c})"/><circle cx="${x}" cy="${y}" r="3.4" fill="${LC[c]}"/>`})}
 return s+'</svg>'}
let CTAB='lights',CDAY=false,QZ={n:0,ok:0,q:null,day:false};
function pColreg(sub){T(L2('🚦 Φώτα & κανόνες (COLREG)','🚦 Lights & rules (COLREG)'));if(sub)CTAB=sub;
 const tabs=[['lights',L2('Φώτα','Lights')],['sound',L2('Ήχοι','Sounds')],['rules',L2('Κανόνες','Rules')],['quiz','Quiz']];
 M.innerHTML=`<div class="seg">${tabs.map(t=>`<button class="${CTAB===t[0]?'on':''}" onclick="CTAB='${t[0]}';pColreg()">${t[1]}</button>`).join('')}</div><div id="cB"></div>`;const B=$('cB');
 if(CTAB==='lights'){B.innerHTML=`<div class="seg"><button class="${!CDAY?'on':''}" onclick="CDAY=false;pColreg()">🌙 ${L2('Νύχτα – φώτα','Night – lights')}</button><button class="${CDAY?'on':''}" onclick="CDAY=true;pColreg()">☀️ ${L2('Μέρα – σχήματα','Day – shapes')}</button></div>
  <div class="tip">${L2('Τα σκάφη φαίνονται από την ΑΡΙΣΤΕΡΗ τους πλευρά (πλώρη αριστερά): βλέπεις τον κόκκινο φανό πλευράς. Οι κάθετοι φανοί είναι ολόγυροι – φαίνονται από παντού.','Vessels are seen from their PORT side (bow to the left): you see the red sidelight. Vertical lights are all-round – visible from every direction.')}</div>`+
  COLREG.map(K=>`<div class="box"><b>${Lx(K.n)}</b> <small class="muted">${L2('Κανόνας','Rule')} ${K.r}</small>${colSVG(K,CDAY)}<div style="font-size:.92em">${Lx(K.d)}</div></div>`).join('');return}
 if(CTAB==='sound'){B.innerHTML=`<div class="muted">• = ${L2('σύντομος (1″)','short (1 s)')} · — = ${L2('παρατεταμένος (4–6″)','prolonged (4–6 s)')}</div><h3>${L2('Ελιγμοί (με ορατότητα)','Manoeuvring (in sight)')}</h3><table>${SOUNDS.map(x=>`<tr><td style="white-space:nowrap;font-weight:900;font-size:1.1em">${x[0]}</td><td>${Lx(x[1])}</td></tr>`).join('')}</table>
  <h3>${L2('Ομίχλη (περιορισμένη ορατότητα)','Fog (restricted visibility)')}</h3><table>${FOG.map(x=>`<tr><td style="white-space:nowrap;font-weight:900;font-size:1.1em">${x[0]}</td><td>${Lx(x[1])}</td></tr>`).join('')}</table>`;return}
 if(CTAB==='rules'){B.innerHTML=RULES.map(r=>`<div class="box"><b>${Lx(r[0])}</b><div>${Lx(r[1])}</div></div>`).join('')+`<button class="row" onclick="go('buoys')"><span class="e">🛟</span><span><b>${L2('Σημαντήρες IALA A','IALA A buoyage')}</b><small>${L2('πλευρικοί, καρδινάλιοι, κίνδυνοι','lateral, cardinal, dangers')}</small></span></button>`;return}
 quizNext(B)}
function quizNext(B){B=B||$('cB');const pool=COLREG.filter(k=>!QZ.day||(k.s&&k.s.length));const K=pool[Math.floor(Math.random()*pool.length)];
 const opts=[K];while(opts.length<4){const o=pool[Math.floor(Math.random()*pool.length)];if(!opts.includes(o)&&JSON.stringify(o.l)!==JSON.stringify(K.l))opts.push(o)}opts.sort(()=>Math.random()-.5);QZ.q=K;
 B.innerHTML=`<div class="seg"><button class="${!QZ.day?'on':''}" onclick="QZ.day=false;quizNext()">🌙 ${L2('Φώτα','Lights')}</button><button class="${QZ.day?'on':''}" onclick="QZ.day=true;quizNext()">☀️ ${L2('Σχήματα','Shapes')}</button></div>
 <div class="box" style="text-align:center"><b>${L2('Τι είναι αυτό;','What is this?')}</b> <span class="muted">${QZ.ok}/${QZ.n}</span>${colSVG(K,QZ.day,!QZ.day)}</div>`+
 opts.map(o=>`<button class="row" onclick="quizAns(this,'${o.id}')">${Lx(o.n)}</button>`).join('')+`<div id="qR"></div>`}
function quizAns(el,id){if(QZ.q.done)return;QZ.q.done=1;QZ.n++;const ok=id===QZ.q.id;if(ok){QZ.ok++;el.style.background='var(--grn)'}else{el.style.background='var(--red)';[...document.querySelectorAll('#cB .row')].forEach(b=>{if(b.getAttribute('onclick').includes("'"+QZ.q.id+"'"))b.style.background='var(--grn)'})}
 $('qR').innerHTML=`<div class="${ok?'tip':'warn'}">${ok?'✅ ':'❌ '}${Lx(QZ.q.d)}</div><button class="big blu" onclick="delete QZ.q.done;quizNext()">${L2('Επόμενο','Next')} ›</button>`}

/* ---------- 🛟 Σημαντήρες ---------- */
function buoySVG(t){const P='M28,88 L52,88 L46,40 L34,40 Z';let s=`<svg viewBox="0 0 80 100" style="width:78px;height:98px;flex:none;background:#9cc6ea;border-radius:10px"><rect y="88" width="80" height="12" fill="#2f5d87"/>`;
 const cone=(y,up,c)=>up?`<path d="M40,${y-7} L47,${y+5} L33,${y+5} Z" fill="${c}"/>`:`<path d="M33,${y-5} L47,${y-5} L40,${y+7} Z" fill="${c}"/>`;
 const bands=(cols)=>{const h=48/cols.length;return `<clipPath id="cp${t}"><path d="${P}"/></clipPath><g clip-path="url(#cp${t})">${cols.map((c,i)=>`<rect x="20" y="${40+i*h}" width="40" height="${h+.5}" fill="${c}"/>`).join('')}</g>`};
 const pole=`<line x1="40" y1="40" x2="40" y2="14" stroke="#222" stroke-width="2"/>`,K='#111',Y='#f2c400';
 if(t==='port')s+=`<rect x="29" y="46" width="22" height="42" fill="#d32f2f"/><line x1="40" y1="46" x2="40" y2="28" stroke="#222" stroke-width="2"/><rect x="34" y="18" width="12" height="12" fill="#d32f2f"/>`;
 else if(t==='stbd')s+=`<path d="M26,88 L54,88 L40,42 Z" fill="#2e8b3a"/><line x1="40" y1="42" x2="40" y2="30" stroke="#222" stroke-width="2"/><path d="M40,16 L48,30 L32,30 Z" fill="#2e8b3a"/>`;
 else if(t==='N')s+=bands([K,Y])+pole+cone(17,1,K)+cone(31,1,K);
 else if(t==='S')s+=bands([Y,K])+pole+cone(17,0,K)+cone(31,0,K);
 else if(t==='E')s+=bands([K,Y,K])+pole+cone(17,1,K)+cone(31,0,K);
 else if(t==='W')s+=bands([Y,K,Y])+pole+cone(17,0,K)+cone(31,1,K);
 else if(t==='iso')s+=bands([K,'#d32f2f',K])+pole+`<circle cx="40" cy="17" r="5" fill="${K}"/><circle cx="40" cy="29" r="5" fill="${K}"/>`;
 else if(t==='safe')s+=`<clipPath id="cps"><path d="${P}"/></clipPath><g clip-path="url(#cps)">${[0,1,2,3,4,5].map(i=>`<rect x="${26+i*5}" y="40" width="5" height="48" fill="${i%2?'#fff':'#d32f2f'}"/>`).join('')}</g>`+pole+`<circle cx="40" cy="20" r="6" fill="#d32f2f"/>`;
 else if(t==='spec')s+=`<path d="${P}" fill="${Y}"/>`+pole+`<path d="M33,13 L47,27 M47,13 L33,27" stroke="${Y}" stroke-width="4"/>`;
 return s+'</svg>'}
function pBuoys(){T(L2('🛟 Σημαντήρες IALA A','🛟 IALA A buoyage'));
 M.innerHTML=`<div class="tip">${L2('Ελλάδα, Ευρώπη, Μεσόγειος, Αφρική, Ασία (εκτός Ιαπωνίας, Κορέας, Φιλιππίνων) = IALA A. Αμερική = IALA B (κόκκινο-πράσινο ανάποδα).','Greece, Europe, Mediterranean, Africa, most of Asia = IALA A. The Americas, Japan, Korea, Philippines = IALA B (red and green reversed).')}</div>`+
 BUOYS.map(b=>`<div class="box" style="display:flex;gap:12px;align-items:center">${buoySVG(b.t)}<div><b>${Lx(b.n)}</b><div style="font-size:.9em">${Lx(b.d)}</div></div></div>`).join('')+
 `<div class="note">${L2('Οι καρδινάλιοι: οι κώνοι δείχνουν πού είναι το μαύρο. Βόρειος: κορυφές πάνω → μαύρο πάνω.','Cardinals: the cones point to where the black is. North: points up → black on top.')}</div>`}

/* ---------- ✅ Checklists ---------- */
function pChecks(id){if(!id){T(L2('✅ Checklists','✅ Checklists'));M.innerHTML=CHECKS.map(c=>{const st=S.get('ck_'+c.id,{}),n=Object.keys(st).filter(k=>st[k]).length;
  return `<button class="row" onclick="go('check/${c.id}')"><span class="e">${c.e}</span><span style="flex:1"><b>${Lx(c.n)}</b><small>${n}/${c.i.length}</small></span></button>`}).join('');return}
 const c=CHECKS.find(x=>x.id===id);if(!c)return pChecks();T(c.e+' '+Lx(c.n));const st=S.get('ck_'+id,{});
 M.innerHTML=c.i.map((it,i)=>`<div class="chk ${st[i]?'ok':''}" onclick="ckT('${id}',${i},this)"><div class="bx">${st[i]?'✓':''}</div><span>${Lx(it)}</span></div>`).join('')+
 `<button class="big gry" style="margin-top:14px" onclick="S.set('ck_${id}',{});pChecks('${id}')">↺ ${L2('Καθάρισμα λίστας','Reset list')}</button>`+
 (id==='med'?`<button class="row" onclick="go('anchor')"><span class="e">⚓</span><span><b>${L2('Μετά: Συναγερμός άγκυρας','Then: Anchor alarm')}</b></span></button>`:'')}
function ckT(id,i,el){const st=S.get('ck_'+id,{});st[i]=!st[i];S.set('ck_'+id,st);el.classList.toggle('ok',!!st[i]);el.querySelector('.bx').textContent=st[i]?'✓':''}

/* ---------- 🧮 Υπολογιστές ---------- */
const CALCS=[['scope','⚓',['Μάκρος άγκυρας','Anchor scope']],['std','⏱️',['Ταχύτητα – χρόνος – απόσταση','Speed – time – distance']],['fuel','⛽',['Καύσιμα & αυτονομία','Fuel & range']],['tide','🌊',['Παλίρροια (κανόνας 12ων)','Tide (rule of twelfths)']],['horiz','🔭',['Ορίζοντας & ορατότητα φάρου','Horizon & light range']],['conv','🔁',['Μετατροπές μονάδων','Unit conversion']]];
function pCalc(id){if(!id){T(L2('🧮 Υπολογιστές','🧮 Calculators'));M.innerHTML=CALCS.map(c=>`<button class="row" onclick="go('calc/${c[0]}')"><span class="e">${c[1]}</span><b>${Lx(c[2])}</b></button>`).join('');return}
 const c=CALCS.find(x=>x[0]===id);if(!c)return pCalc();T(c[1]+' '+Lx(c[2]));const b=S.get('boat',{});const f=(i,l,v)=>`<div><label>${l}</label><input id="${i}" inputmode="decimal" value="${v}"></div>`;let run;
 if(id==='scope'){M.innerHTML=`<div class="box grid">${f('c1',L2('Βάθος (m)','Depth (m)'),5)}${f('c2',L2('Ύψος πλώρης (m)','Bow height (m)'),1.2)}${f('c3',L2('Άνοδος παλίρροιας (m)','Tide rise (m)'),0)}${f('c4',L2('Καδένα στο σκάφος (m)','Chain on board (m)'),b.chain||50)}${f('c5',L2('Μήκος σκάφους (m)','Boat length (m)'),b.len||12)}</div><div id="cO"></div>`;
  run=()=>{const D=n0($('c1').value,0)+n0($('c2').value,0)+n0($('c3').value,0),ch=n0($('c4').value,0),L=n0($('c5').value,0);const r5=Math.ceil(D*5),r7=Math.ceil(D*7);const sw=r=>Math.round(Math.sqrt(Math.max(r*r-D*D,0))+L);
   $('cO').innerHTML=`<table><tr><th></th><th>${L2('Καδένα','Chain')}</th><th>${L2('Ακτίνα γυρίσματος','Swing radius')}</th></tr><tr><td>5:1 ${L2('καλός καιρός','fair weather')}</td><td><b>${r5} m</b></td><td>${sw(r5)} m</td></tr><tr><td>7:1 ${L2('δυνατός αέρας / σχοινί','strong wind / rope')}</td><td><b>${r7} m</b></td><td>${sw(r7)} m</td></tr></table>`+(ch&&ch<r5?`<div class="warn">${L2('Δεν φτάνει η καδένα σου για 5:1 εδώ. Βρες πιο ρηχό σημείο.','Your chain is not enough for 5:1 here. Find shallower water.')}</div>`:'')+`<div class="tip">${L2('Μέτρα το βάθος ΜΑΖΙ με το ύψος της πλώρης. Τα σκάφη γύρω σου γυρίζουν κι αυτά – κράτα απόσταση τουλάχιστον όσο η ακτίνα σου.','Measure depth PLUS bow height. Boats around you swing too – keep at least your swing radius clear.')}</div>`}}
 else if(id==='std'){M.innerHTML=`<div class="box grid">${f('c1',L2('Ταχύτητα (kn)','Speed (kn)'),6)}${f('c2',L2('Απόσταση (nm)','Distance (nm)'),20)}</div><div id="cO"></div>`;
  run=()=>{const v=n0($('c1').value,0),d=n0($('c2').value,0);if(!v)return;const h=d/v,eta=new Date(Date.now()+h*3600e3);$('cO').innerHTML=`<div class="box"><div class="num">${Math.floor(h)}<span class="unit">h</span> ${Math.round((h%1)*60)}<span class="unit">min</span></div><div>${L2('Άφιξη αν φύγεις τώρα','Arrival if you leave now')}: <b>${hhmm(eta)}</b></div></div><div class="muted">1 nm = 1852 m · 1 kn = 1 nm/h</div>`}}
 else if(id==='fuel'){M.innerHTML=`<div class="box grid">${f('c1',L2('Δεξαμενή (L)','Tank (L)'),b.tank||150)}${f('c2',L2('Γεμάτη (%)','Full (%)'),100)}${f('c3',L2('Κατανάλωση (L/h)','Burn (L/h)'),4)}${f('c4',L2('Ταχύτητα (kn)','Speed (kn)'),6)}</div><div id="cO"></div>`;
  run=()=>{const t=n0($('c1').value,0)*n0($('c2').value,0)/100,bn=n0($('c3').value,1),v=n0($('c4').value,0),us=t*2/3,h=us/bn;$('cO').innerHTML=`<div class="box kv"><span>${L2('Καύσιμο τώρα','Fuel now')}</span><b>${Math.round(t)} L</b><span>${L2('Χρήσιμο (κρατάς 1/3 εφεδρεία)','Usable (keep 1/3 reserve)')}</span><b>${Math.round(us)} L</b><span>${L2('Ώρες','Hours')}</span><b>${h.toFixed(1)} h</b><span>${L2('Αυτονομία','Range')}</span><b>${Math.round(h*v)} nm</b><span>${L2('Κατανάλωση ανά μίλι','Burn per mile')}</span><b>${v?(bn/v).toFixed(2):'–'} L/nm</b></div><div class="tip">${L2('Κανόνας 1/3: ένα τρίτο για να πας, ένα για να γυρίσεις, ένα για τα απρόοπτα. Κόντρα σε κύμα η κατανάλωση ανεβαίνει πολύ.','Rule of thirds: one third out, one back, one for the unexpected. Into a head sea consumption rises a lot.')}</div>`}}
 else if(id==='tide'){M.innerHTML=`<div class="box grid">${f('c1',L2('Ύψος ρηχίας LW (m)','LW height (m)'),0.5)}${f('c2',L2('Ύψος πλημμυρίδας HW (m)','HW height (m)'),4.5)}<div><label>${L2('Ώρα LW','LW time')}</label><input id="c3" type="time" value="06:00"></div><div><label>${L2('Ώρα HW','HW time')}</label><input id="c4" type="time" value="12:15"></div></div><div id="cO"></div>`;
  run=()=>{const lw=n0($('c1').value,0),hw=n0($('c2').value,0),tm=s=>{const[a,b]=(s||'0:0').split(':').map(Number);return a*60+b};let t1=tm($('c3').value),t2=tm($('c4').value);if(t2<=t1)t2+=1440;const D=t2-t1,R=hw-lw,c=[0,1,3,6,9,11,12];
   $('cO').innerHTML=`<table><tr><th>${L2('Ώρα','Time')}</th><th>${L2('Ύψος','Height')}</th></tr>${c.map((k,i)=>{const m=t1+D*i/6;return `<tr><td>${String(Math.floor(m/60)%24).padStart(2,'0')}:${String(Math.round(m%60)).padStart(2,'0')}</td><td><b>${(lw+R*k/12).toFixed(2)} m</b></td></tr>`}).join('')}</table><div class="muted">${L2('Ο κανόνας ισχύει για κανονικές ημιημερήσιες παλίρροιες. Στο Αιγαίο η παλίρροια είναι λίγα εκατοστά.','Valid for regular semi-diurnal tides. In the Aegean the tide is only a few centimetres.')}</div>`}}
 else if(id==='horiz'){M.innerHTML=`<div class="box grid">${f('c1',L2('Ύψος ματιού (m)','Height of eye (m)'),2.5)}${f('c2',L2('Ύψος φάρου/αντικειμένου (m)','Light / object height (m)'),40)}</div><div id="cO"></div>`;
  run=()=>{const h=n0($('c1').value,0),H=n0($('c2').value,0);$('cO').innerHTML=`<div class="box kv"><span>${L2('Ο δικός σου ορίζοντας','Your horizon')}</span><b>${(2.08*Math.sqrt(h)).toFixed(1)} nm</b><span>${L2('Βλέπεις τον φάρο από','You see the light from')}</span><b>${(2.08*(Math.sqrt(h)+Math.sqrt(H))).toFixed(1)} nm</b></div><div class="muted">${L2('Γεωγραφική εμβέλεια (με διάθλαση). Η φωτεινή εμβέλεια του χάρτη μπορεί να είναι μικρότερη.','Geographic range (with refraction). The charted luminous range may be shorter.')}</div>`}}
 else{M.innerHTML=`<div class="box grid">${f('c1',L2('Τιμή','Value'),10)}<div><label>${L2('Μονάδα','Unit')}</label><select id="c2"><option value="kn">kn</option><option value="kmh">km/h</option><option value="ms">m/s</option><option value="nm">nm</option><option value="km">km</option><option value="m">m</option><option value="ft">ft</option><option value="fm">fathoms</option></select></div></div><div id="cO"></div>`;
  run=()=>{const v=n0($('c1').value,0),u=$('c2').value,sp={kn:1,kmh:1/1.852,ms:1/0.514444},ln={nm:1852,km:1000,m:1,ft:0.3048,fm:1.8288};let o='';
   if(sp[u]){const kn=v*sp[u];o=`<span>kn</span><b>${kn.toFixed(2)}</b><span>km/h</span><b>${(kn*1.852).toFixed(2)}</b><span>m/s</span><b>${(kn*0.514444).toFixed(2)}</b><span>Beaufort</span><b>${bft(kn)}</b>`}
   else{const m=v*ln[u];o=`<span>nm</span><b>${(m/1852).toFixed(3)}</b><span>km</span><b>${(m/1000).toFixed(3)}</b><span>m</span><b>${m.toFixed(2)}</b><span>ft</span><b>${(m/0.3048).toFixed(1)}</b><span>fathoms</span><b>${(m/1.8288).toFixed(1)}</b><span>${L2('καδένα (shackles 27,5 m)','chain shackles (27.5 m)')}</span><b>${(m/27.432).toFixed(1)}</b>`}
   $('cO').innerHTML=`<div class="box kv">${o}</div>`}}
 M.querySelectorAll('input,select').forEach(e=>e.oninput=e.onchange=run);run()}

/* ---------- 🪢 Κόμποι ---------- */
function pKnots(){T(L2('🪢 Ναυτικοί κόμποι','🪢 Sailing knots'));const ids=['bowline','clove','rt2hh','f8','reef','sheet','fig8loop'];
 M.innerHTML=`<div class="tip">${L2('Πορτοκαλί = η άκρη που δουλεύεις, μπεζ = το σχοινί. Πάτα ένα σχέδιο για να μεγαλώσει.','Orange = the working end, beige = the rope. Tap a drawing to enlarge it.')}</div>`+ids.map(i=>KNOTS2.find(k=>k.id===i)).filter(Boolean).map(kCard).join('')+
 `<div class="box"><b>${L2('Δέσιμο σε κότσο (Cleat hitch)','Cleat hitch')}</b><ol class="ksteps"><li>${L2('Μία ολόκληρη βόλτα γύρω από τη βάση του κότσου, ξεκινώντας από το μακρινό κέρατο.','One full turn round the base of the cleat, starting at the far horn.')}</li><li>${L2('Ένα ή δύο οκτάρια πάνω από τα κέρατα.','One or two figure-eights over the horns.')}</li><li>${L2('Μία ανάποδη θηλιά (hitch) για κλείδωμα – το σχοινί τελειώνει παράλληλα με τα άλλα.','One locking hitch – the tail ends parallel to the other turns.')}</li></ol><div class="muted">${L2('Ποτέ πολλά οκτάρια: δεν λύνεται γρήγορα όταν χρειαστεί.','Never pile on figure-eights: it won’t release quickly when needed.')}</div></div>
 <div class="box"><b>${L2('Κόμπος τριβής (Rolling hitch)','Rolling hitch')}</b><ol class="ksteps"><li>${L2('Δύο βόλτες γύρω από το τεντωμένο σχοινί, προς την πλευρά που τραβάει.','Two turns round the loaded line, towards the direction of pull.')}</li><li>${L2('Μία ακόμα βόλτα από την άλλη πλευρά και πέρασμα κάτω από τον εαυτό της.','One more turn on the other side and tuck under itself.')}</li></ol><div class="muted">${L2('Για να ξεφορτώσεις φλόκο σκαλωμένο στον κόκορα (riding turn).','To take the load off a jammed sheet (riding turn on a winch).')}</div></div>`}

/* ---------- ⛑️ Πρώτες βοήθειες ---------- */
let CPR=null;
function pAid(i){if(i==null){T(L2('⛑️ Πρώτες βοήθειες στη θάλασσα','⛑️ First aid at sea'));M.innerHTML=`<div class="note">${Lx(AID_NOTE)}</div>`+AID.map((a,k)=>`<button class="row" onclick="go('aid/${k}')"><span class="e">${a.e}</span><b>${Lx(a.n)}</b></button>`).join('');return}
 const a=AID[+i];if(!a)return pAid();T(a.e+' '+Lx(a.n));M.innerHTML=a.s.map((s,k)=>`<div class="chk"><div class="bx">${k+1}</div><span style="text-decoration:none;color:var(--tx)">${Lx(s)}</span></div>`).join('')+
 (a.cpr?`<button class="big red" style="margin-top:12px" onclick="cprT()">❤️ ${L2('Μετρονόμος ΚΑΡΠΑ (110/λεπτό)','CPR metronome (110/min)')}</button><div id="cprO" style="text-align:center"></div>`:'')+
 `<div class="tip">📞 <a class="btn" href="tel:112">112</a> · VHF 16 → PAN-PAN / MAYDAY</div><div class="muted" style="font-size:.8em">${Lx(AID_NOTE)}</div>`;CLEAN.push(()=>{if(CPR){clearInterval(CPR);CPR=null}})}
function cprT(){if(CPR){clearInterval(CPR);CPR=null;$('cprO').innerHTML='';return}SND.unlock();let n=0;CPR=setInterval(()=>{n++;SND.beep(n%30===0?600:1000,50);const o=$('cprO');if(o)o.innerHTML=`<div class="num" style="color:var(--red)">${(n-1)%30+1}</div><div class="muted">${(n%30===0)?L2('2 εμφυσήσεις','2 breaths'):''}</div>`},545)}

/* ---------- ⛵ Το σκάφος μου ---------- */
function pBoat(){T(L2('⛵ Το σκάφος μου','⛵ My boat'));const b=S.get('boat',{});const f=(k,l,ph,t)=>`<label>${l}</label><input data-k="${k}" ${t?'inputmode="'+t+'"':''} value="${esc(b[k]||'')}" placeholder="${ph||''}">`;
 M.innerHTML=`<div class="box">${f('name',L2('Όνομα σκάφους','Boat name'),'SEA BREEZE')}<div class="grid"><div>${f('cs',L2('Χαρακτηριστικό κλήσης','Call sign'),'SV1234')}</div><div>${f('mmsi','MMSI','239123456','numeric')}</div></div>
 <label>${L2('Τύπος','Type')}</label><select data-k="type">${[['sail',L2('Ιστιοφόρο','Sailing yacht')],['motor',L2('Μηχανοκίνητο','Motor yacht')],['cat',L2('Καταμαράν','Catamaran')],['rib',L2('Φουσκωτό (RIB)','RIB')],['fish',L2('Αλιευτικό / βάρκα','Fishing boat')]].map(o=>`<option value="${o[0]}" ${b.type===o[0]?'selected':''}>${o[1]}</option>`).join('')}</select>
 <div class="grid"><div>${f('len',L2('Μήκος (m)','Length (m)'),'12','decimal')}</div><div>${f('draft',L2('Βύθισμα (m)','Draft (m)'),'1.9','decimal')}</div><div>${f('col',L2('Χρώμα γάστρας (αγγλικά)','Hull colour (English)'),'WHITE')}</div><div>${f('pob',L2('Άτομα στο σκάφος','Persons on board'),'6','numeric')}</div><div>${f('chain',L2('Καδένα (m)','Chain (m)'),'60','decimal')}</div><div>${f('tank',L2('Δεξαμενή καυσίμου (L)','Fuel tank (L)'),'150','decimal')}</div></div></div>
 <h3>${L2('Τηλέφωνα','Phone numbers')}</h3><div class="box">${f('base',L2('Βάση charter / μαρίνα','Charter base / marina'),'+30…','tel')}${f('tech',L2('Τεχνικός','Technician'),'+30…','tel')}${f('home',L2('Επαφή στη στεριά','Contact ashore'),'+30…','tel')}</div>
 <h3>${L2('Ασφάλεια','Safety')}</h3><div class="box">${f('epirb',L2('EPIRB / PLB κωδικός (HEX ID)','EPIRB / PLB HEX ID'),'')}<div class="grid"><div><label>${L2('Σχεδία – επιθεώρηση','Liferaft – service due')}</label><input data-k="raft" type="date" value="${esc(b.raft||'')}"></div><div><label>${L2('Φωτοβολίδες – λήξη','Flares – expiry')}</label><input data-k="flares" type="date" value="${esc(b.flares||'')}"></div></div></div>
 <div id="bCalls"></div><div class="muted">${L2('Αποθηκεύονται αυτόματα, μόνο σε αυτό το κινητό.','Saved automatically, only on this phone.')}</div>`;
 const calls=()=>{const b=S.get('boat',{});$('bCalls').innerHTML=`<div class="box">`+[['📞 112','112'],['📞 108 '+L2('Λιμενικό','Coast Guard'),'108'],b.base&&['📞 '+L2('Βάση','Base'),b.base],b.tech&&['📞 '+L2('Τεχνικός','Technician'),b.tech],b.home&&['📞 '+L2('Στεριά','Ashore'),b.home]].filter(Boolean).map(x=>`<a class="btn" href="tel:${esc(String(x[1]).replace(/[^+0-9]/g,''))}">${esc(x[0])}</a>`).join('')+
  [b.raft&&[L2('Σχεδία','Liferaft'),b.raft],b.flares&&[L2('Φωτοβολίδες','Flares'),b.flares]].filter(Boolean).map(x=>{const dd=(new Date(x[1])-Date.now())/864e5;return dd<30?`<div class="warn">${x[0]}: ${dd<0?L2('ΕΛΗΞΕ','EXPIRED'):L2('λήγει σε','due in')+' '+Math.ceil(dd)+' '+L2('μέρες','days')}</div>`:''}).join('')+`</div>`};
 M.querySelectorAll('[data-k]').forEach(e=>e.oninput=e.onchange=()=>{const b=S.get('boat',{});b[e.dataset.k]=e.value;S.set('boat',b);calls()});calls()}

/* ---------- 🧭 Θέση, πυξίδα, ημερολόγιο ---------- */
function pPos(){T(L2('🧭 Θέση & ημερολόγιο','🧭 Position & log'));COMP.ask();const log=S.get('log',[]);
 M.innerHTML=`<div class="box" style="text-align:center"><div class="pos" id="pP">…</div><div class="muted" id="pA"></div></div>
 <div class="g3"><div class="box" style="text-align:center"><div class="muted">SOG</div><b id="pS" style="font-size:1.6em">–</b><div class="muted">kn</div></div><div class="box" style="text-align:center"><div class="muted">COG</div><b id="pC" style="font-size:1.6em">–</b><div class="muted">°T</div></div><div class="box" style="text-align:center"><div class="muted">${L2('Πυξίδα','Compass')}</div><b id="pH" style="font-size:1.6em">–</b><div class="muted">°M</div></div></div>
 <button class="big blu" onclick="logAdd()">📝 ${L2('Γράψε θέση στο ημερολόγιο','Log position')}</button>
 <button class="big gry" onclick="const f=GPS.fix;if(f)shareTxt(fLat(f.lat)+' '+fLon(f.lon)+' ('+f.lat.toFixed(5)+', '+f.lon.toFixed(5)+')')">📤 ${L2('Αποστολή θέσης','Send position')}</button>
 <h3>${L2('Ημερολόγιο (logbook)','Logbook')}</h3>${log.length?log.slice().reverse().slice(0,50).map(x=>`<div class="box" style="font-size:.9em"><b>${new Date(x.t).toLocaleString(LANG==='en'?'en-GB':'el-GR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}</b> · ${fLat(x.lat)} ${fLon(x.lon)}${x.sog!=null?' · '+x.sog+' kn':''}${x.cog!=null?' · '+x.cog+'°':''}${x.note?'<br>'+esc(x.note):''}</div>`).join('')+`<button class="btn" onclick="shareTxt(S.get('log',[]).map(x=>new Date(x.t).toISOString().slice(0,16).replace('T',' ')+'  '+fLat(x.lat)+' '+fLon(x.lon)+(x.sog!=null?'  '+x.sog+' kn':'')+(x.cog!=null?'  '+x.cog+'°':'')+(x.note?'  '+x.note:'')).join('\\n'))">📤 ${L2('Εξαγωγή','Export')}</button><button class="btn s" onclick="if(confirm(L2('Σβήνω όλο το ημερολόγιο;','Delete the whole log?'))){S.set('log',[]);pPos()}">🗑</button>`:`<div class="muted">${L2('Άδειο.','Empty.')}</div>`}`;
 const up=(f,e)=>{if(!$('pP'))return;if(!f){$('pP').innerHTML=gpsErrText(e);return}$('pP').innerHTML=fLat(f.lat)+'<br>'+fLon(f.lon);$('pA').textContent='±'+Math.round(f.acc)+' m · '+f.lat.toFixed(5)+', '+f.lon.toFixed(5);
  $('pS').textContent=f.spd!=null&&f.spd>=0?(f.spd*1.94384).toFixed(1):'–';$('pC').textContent=f.hd!=null&&f.spd>0.5?Math.round(f.hd):'–'};
 const un=GPS.on(up);const iv=setInterval(()=>{if($('pH'))$('pH').textContent=COMP.hd!=null?Math.round(COMP.hd):'–'},500);CLEAN.push(un,()=>clearInterval(iv))}
function logAdd(){const f=GPS.fix;if(!f){alert(L2('Δεν υπάρχει θέση GPS ακόμα.','No GPS fix yet.'));return}const note=prompt(L2('Σημείωση (προαιρετικά): καιρός, πανιά, μηχανή…','Note (optional): weather, sails, engine…'),'');if(note===null)return;
 const l=S.get('log',[]);l.push({t:Date.now(),lat:f.lat,lon:f.lon,sog:f.spd!=null&&f.spd>=0?+(f.spd*1.94384).toFixed(1):null,cog:f.hd!=null&&f.spd>0.5?Math.round(f.hd):null,note});S.set('log',l.slice(-1000));pPos()}
function shareTxt(t){if(navigator.share)navigator.share({title:'Skipper’s Habit',text:t}).catch(()=>{});else{try{navigator.clipboard.writeText(t);alert(L2('Αντιγράφηκε.','Copied.'))}catch(e){prompt('',t)}}}

/* ---------- 📖 Οδηγοί ---------- */
function pGuide(id){const g=GUIDES[id];if(!g){T(L2('📖 Οδηγοί','📖 Guides'));M.innerHTML=Object.keys(GUIDES).map(k=>`<button class="row" onclick="go('guide/${k}')"><span class="e">${GUIDES[k].e}</span><b>${Lx(GUIDES[k].n)}</b></button>`).join('')+`<button class="row" onclick="go('check/med')"><span class="e">🅿️</span><b>${L2('Πρυμνοδέσιμο (Med mooring)','Stern-to (Med mooring)')}</b></button>`;return}
 T(g.e+' '+Lx(g.n));let h='';for(let i=0;i<g.h.length;i+=2)h+=`<h3>${Lx(g.h[i])}</h3><div>${Lx(g.h[i+1])}</div>`;M.innerHTML=h}

/* ---------- ℹ️ Σχετικά & όροι ---------- */
const LEGAL=[L2('Το Skipper’s Habit δίνει γενικές πληροφορίες και βοηθητικά εργαλεία για σκάφη αναψυχής. ΔΕΝ είναι πιστοποιημένο σύστημα ναυσιπλοΐας και ΔΕΝ αντικαθιστά τους επίσημους ναυτικούς χάρτες, τον εξοπλισμό του σκάφους, την εκπαίδευση, τα επίσημα δελτία καιρού, το Λιμενικό ή το 112.','Skipper’s Habit gives general information and helper tools for leisure boats. It is NOT a certified navigation system and does NOT replace official nautical charts, the boat’s equipment, training, official weather forecasts, the Coast Guard or 112.'),
 L2('Ο συναγερμός άγκυρας, το GPS και το MOB εξαρτώνται από το κινητό (σήμα GPS, μπαταρία, ρυθμίσεις, ήχος, ειδοποιήσεις) και μπορεί να μη λειτουργήσουν. Κράτα πάντα ανθρώπινη βάρδια.','The anchor alarm, GPS and MOB depend on the phone (GPS signal, battery, settings, volume, notifications) and may fail. Always keep a human watch.'),
 L2('Ο κυβερνήτης είναι πάντα υπεύθυνος για την ασφάλεια του σκάφους και των ανθρώπων του. Χρησιμοποιείς την εφαρμογή με δική σου ευθύνη.','The skipper is always responsible for the safety of the vessel and the people on board. You use this app at your own risk.')];
function legalGate(){if(S.get('terms',0)>=1)return;const d=$('legal');d.style.display='block';
 d.innerHTML=`<div style="max-width:640px;margin:0 auto"><div style="font-size:3em;text-align:center">⚓</div><h2 style="text-align:center">Skipper’s Habit</h2><div class="muted" style="text-align:center;margin-bottom:12px">${L2('από τον Καπετάν Γιώργο Μπαρμπαρή, Master Mariner','by Capt. George Barbaris, Master Mariner')}</div>${LEGAL.map(x=>`<p>${x}</p>`).join('')}<button class="big org" onclick="S.set('terms',1);$('legal').style.display='none'">✅ ${L2('Κατάλαβα – συμφωνώ','I understand – I agree')}</button><div style="text-align:center"><button class="btn s" onclick="setLang(LANG==='en'?'el':'en')">${LANG==='en'?'Ελληνικά':'English'}</button></div></div>`}
function pAbout(){T(L2('ℹ️ Σχετικά','ℹ️ About'));M.innerHTML=`<div class="box" style="text-align:center"><div style="font-size:3em">⚓</div><b>Skipper’s Habit</b> ${VER}<div class="muted">${L2('Δημιουργήθηκε από τον Καπετάν Γιώργο Μπαρμπαρή (Capt. George Barbaris), Master Mariner Class A’ – 15 χρόνια στη θάλασσα.','Created by Capt. George Barbaris, Master Mariner Class A’ – 15 years at sea.')}</div></div>
 <h3>${L2('Όροι χρήσης','Terms of use')}</h3>${LEGAL.map(x=>`<p>${x}</p>`).join('')}
 <h3>${L2('Απόρρητο','Privacy')}</h3><p>${L2('Δεν υπάρχει λογαριασμός, διαφημίσεις ή παρακολούθηση. Ό,τι γράφεις μένει μόνο σε αυτό το κινητό. Η θέση σου στέλνεται στρογγυλεμένη (~1 km) στο Open-Meteo μόνο όταν ζητάς πρόγνωση καιρού.','No account, no ads, no tracking. Everything you enter stays only on this phone. Your position is sent rounded (~1 km) to Open-Meteo only when you request a weather forecast.')}</p>
 <p class="muted">${L2('Δεδομένα καιρού','Weather data')}: Open-Meteo.com (CC BY 4.0) · ${L2('Κανονισμοί','Regulations')}: COLREG 1972, IALA.</p>
 <footer>© 2026 ${L2('Γεώργιος Μπαρμπαρής','Georgios Barmparis')} · Skipper’s Habit</footer>`}

/* ======================================================================
   🏠 ΑΡΧΙΚΗ & ΠΛΟΗΓΗΣΗ
   ====================================================================== */
function pHome(){T('Skipper’s Habit');const a=ANC.a;
 M.innerHTML=`<button class="big red" onclick="go('mob')">🆘 MOB<small>${MOB?L2('ΕΝΕΡΓΟ – πάτα για κατεύθυνση','ACTIVE – tap for direction'):L2('Άνθρωπος στη θάλασσα – ένα πάτημα','Man overboard – one tap')}</small></button>
 <button class="big org" onclick="go('radio/mayday')">📻 MAYDAY · PAN-PAN<small>${L2('έτοιμο κείμενο με τη θέση σου','ready script with your position')}</small></button>
 <button class="big ${a.on?'grn':'blu'}" onclick="go('anchor')">⚓ ${L2('Συναγερμός άγκυρας','Anchor alarm')}<small>${a.on?L2('ΣΕ ΛΕΙΤΟΥΡΓΙΑ από τις ','WATCHING since ')+hhmm(a.t)+' · '+a.r+' m':L2('ξυπνάει όλο το σκάφος αν σέρνεσαι','wakes the boat if you drag')}</small></button>
 <div class="grid">${[['plot','📡','Plotter',L2('χάρτης, ίχνος, waypoints','chart, track, waypoints')],['compass','🧭',L2('Πυξίδα','Compass'),L2('πορεία, διόπτευση','course, bearings')],['wx','🌬️',L2('Καιρός','Weather'),L2('πρόγνωση, βαρόμετρο, Μποφόρ','forecast, barometer, Beaufort')],['colreg','🚦',L2('Φώτα & κανόνες','Lights & rules'),'COLREG + quiz'],['buoys','🛟',L2('Σημαντήρες','Buoyage'),'IALA A'],['check','✅','Checklists',L2('αναχώρηση, charter, νύχτα','departure, charter, night')],
  ['calc','🧮',L2('Υπολογιστές','Calculators'),L2('μάκρος, καύσιμα, ETA','scope, fuel, ETA')],['knots','🪢',L2('Κόμποι','Knots'),L2('με σχέδια','illustrated')],['aid','⛑️',L2('Πρώτες βοήθειες','First aid'),L2('δράκαινα, τσούχτρα, κρύο νερό','weever, jellyfish, cold water')],['pos','📍',L2('Θέση & ημερολόγιο','Position & log'),'SOG · COG · logbook'],
  ['guide','📖',L2('Οδηγοί','Guides'),L2('αγκυροβολία, μελτέμι, VHF','anchoring, meltemi, VHF')],['boat','⛵',L2('Το σκάφος μου','My boat'),'MMSI, '+L2('τηλέφωνα','phones')]].map(t=>`<button class="tile" onclick="go('${t[0]}')"><span class="e">${t[1]}</span>${t[2]}<small>${t[3]}</small></button>`).join('')}</div>
 <button class="row" style="margin-top:12px" onclick="go('about')"><span class="e">ℹ️</span><span><b>${L2('Σχετικά & όροι','About & terms')}</b><small>${L2('από Master Mariner, για όσους αγαπάνε τη θάλασσα','by a Master Mariner, for people who love the sea')}</small></span></button>
 <footer>Skipper’s Habit ${VER} · © 2026 ${L2('Γεώργιος Μπαρμπαρής','Georgios Barmparis')}<br>Created by Capt. George Barbaris · Master Mariner</footer>`}
let CLEAN=[];
const NAV=[['',`🏠`,L2('Αρχική','Home')],['plot','📡','Plotter'],['compass','🧭',L2('Πυξίδα','Compass')],['anchor','⚓',L2('Άγκυρα','Anchor')],['mob','🆘','MOB','mob'],['radio','📻','VHF']];
function go(p){location.hash='#/'+p}
function back(){if(history.length>1&&location.hash.length>2)history.back();else go('')}
function render(){CLEAN.forEach(f=>{try{f()}catch(e){}});CLEAN=[];try{speechSynthesis.cancel()}catch(e){}
 const parts=(location.hash.replace(/^#\/?/,'')||'').split('/');const p=parts[0];window.scrollTo(0,0);$('bk').style.visibility=p?'visible':'hidden';
 $('nav').innerHTML=NAV.map(n=>`<button class="${(n[0]===p)?'on':''} ${n[3]||''}" onclick="go('${n[0]}')"><span>${n[1]}</span>${n[2]}</button>`).join('');
 ({'':pHome,anchor:pAnchor,mob:pMob,radio:()=>pRadio(parts[1],parts[2]),wx:pWx,colreg:()=>pColreg(parts[1]),buoys:pBuoys,check:()=>pChecks(parts[1]),calc:()=>pCalc(parts[1]),knots:pKnots,aid:()=>pAid(parts[1]),boat:pBoat,pos:pPos,plot:pPlot,compass:pCompass,guide:()=>pGuide(parts[1]),about:pAbout}[p]||pHome)()}
window.addEventListener('hashchange',render);const boot=()=>{render();legalGate();bar()};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
if(!window.NATIVE_APP&&'serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
