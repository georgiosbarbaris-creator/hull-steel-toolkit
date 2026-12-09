/* ===== Skipper’s Habit – 📡 PLOTTER & 🧭 ΠΥΞΙΔΑ. Created by Capt. George Barbaris, Master Mariner Class A’ =====
   Plotter σαν ραντάρ/chartplotter: N-UP / H-UP / C-UP, RM / TM, κλίμακες σε NM, κύκλοι απόστασης,
   ίχνος (REC), waypoints & GOTO (BRG/RNG/ETA/XTE), MOB & κύκλος άγκυρας πάνω στην οθόνη,
   χάρτης OpenTopoMap + σημαντήρες OpenSeaMap, κατέβασμα για χρήση χωρίς internet (IndexedDB).
   ⚠️ Βοηθητικό εργαλείο – ΔΕΝ αντικαθιστά τους επίσημους ναυτικούς χάρτες. */

/* ---------- ρυθμίσεις ---------- */
const PLR=[0.0625,0.125,0.25,0.5,0.75,1,1.5,2,3,4,6,8,12,16,24,48].map(v=>v*1852);
let PL=Object.assign({o:'N',m:'RM',r:'A',map:1,sea:1,vec:6,c:null,pan:0},S.get('plot',{}));if(PL.r!=='A'&&!(PL.r>=0&&PL.r<PLR.length))PL.r='A';
const plS=()=>S.set('plot',PL);
const dd=(a,b)=>dist(a.lat,a.lon,b.lat,b.lon),bb=(a,b)=>brg(a.lat,a.lon,b.lat,b.lon);
const b3=b=>String(Math.round(((b%360)+360)%360)%360).padStart(3,'0')+'°';
const fNM=m=>m==null||isNaN(m)?'—':m<185.2?Math.round(m)+' m':(m/1852).toFixed(m<18520?2:1)+' NM';
const fR=m=>{const v=m/1852;return v<0.1?Math.round(m)+' m':String(+v.toFixed(v<1?3:2))+' NM'};
const fKn=v=>v==null||isNaN(v)||v<0?'—':(v*1.943844).toFixed(1)+' kn';
const plRing=r=>{const v=r/1852;return (v<=0.125?v/2:v<=0.75?v/3:v<=1.5?v/3:v<=3?v/3:v<=8?v/4:v/4)*1852};

/* ---------- ίχνος (REC) με φίλτρο Kalman – σβήνει το «τρέμουλο» όταν είσαι αγκυροβολημένος ---------- */
let TRK=S.get('trk',[]),REC=S.get('rec',0),plAvg=null,plRej=0,recUn=null;
function trkAdd(p){if(!p||p.acc>60)return;const t=p.t||Date.now();
 if(!plAvg||t-plAvg.t>120000){plAvg={lat:p.lat,lon:p.lon,P:p.acc*p.acc,t,v:0,n:1};if(TRK.length)return}
 else{const dt=Math.max(.2,(t-plAvg.t)/1000),j=dd(plAvg,p);
  if(j>60&&j/dt>Math.max(25,plAvg.v*1.5+10)){plRej++;if(plRej<3)return;plRej=0;plAvg={lat:p.lat,lon:p.lon,P:p.acc*p.acc,t,v:j/dt,n:3}}
  else{plRej=0;const sp=p.spd!=null&&!isNaN(p.spd)&&p.spd>=0?p.spd:plAvg.v;plAvg.P+=(1.5+sp*sp)*dt;const K=plAvg.P/(plAvg.P+p.acc*p.acc),ol={lat:plAvg.lat,lon:plAvg.lon};
   plAvg.lat+=K*(p.lat-plAvg.lat);plAvg.lon+=K*(p.lon-plAvg.lon);plAvg.P*=(1-K);plAvg.v=plAvg.v*.7+.3*dd(ol,plAvg)/dt;plAvg.t=t;plAvg.n++}}
 const l=TRK[TRK.length-1],sp=Math.max(8,Math.min(25,p.acc*1.1));if(!l&&plAvg.n<3)return;if(l&&dd(l,plAvg)<sp&&t-l.t<300000)return;
 TRK.push({lat:+plAvg.lat.toFixed(6),lon:+plAvg.lon.toFixed(6),t});if(TRK.length>20000)TRK.shift();if(TRK.length%5===0||!l)S.set('trk',TRK)}
function recSet(on){REC=on?1:0;S.set('rec',REC);if(on&&!recUn)recUn=GPS.on(p=>{CG.feed(p);trkAdd(p)});if(!on&&recUn){recUn();recUn=null;S.set('trk',TRK)}}
if(REC)recSet(1);
document.addEventListener('visibilitychange',()=>{if(document.hidden)S.set('trk',TRK)});

/* ---------- COG / SOG ---------- */
/* ---------- ΣΤΑΘΕΡΟ COG / SOG ----------
   Το GPS του κινητού δίνει «πορεία» που πηδάει όταν το σκάφος πάει αργά. Εδώ:
   • πορεία από το GPS μόνο με ταχύτητα ≥ ~1,2 kn,
   • αλλιώς από δύο θέσεις με 15–75″ διαφορά και απόσταση πάνω από το σφάλμα του GPS,
   • εξομάλυνση (κυκλικός μέσος όρος) και κράτημα της τελευταίας καλής τιμής για 2′ – όχι εναλλαγές. */
const CG={buf:[],cog:null,sog:null,t:0,ts:0,last:null,
 feed(f){if(!f||f===this.last||!(f.acc<=50))return;this.last=f;const now=f.t||Date.now();
  this.buf.push({lat:f.lat,lon:f.lon,t:now,acc:f.acc});while(this.buf.length&&now-this.buf[0].t>90000)this.buf.shift();
  let sp=f.spd!=null&&!isNaN(f.spd)&&f.spd>=0?f.spd:null,raw=null,w=0;
  if(sp!=null&&sp>=0.6&&f.hd!=null&&!isNaN(f.hd)&&f.hd>=0){raw=f.hd;w=Math.min(1,sp/3)}
  else for(const p of this.buf){if(now-p.t<15000)break;if(now-p.t>75000)continue;const d=dd(p,f);if(d>Math.max(25,2.5*Math.max(f.acc,p.acc))){raw=bb(p,f);w=.4;if(sp==null)sp=d/((now-p.t)/1000);break}}
  if(sp!=null){this.sog=this.sog==null?sp:this.sog*.7+sp*.3;this.ts=now}
  if(raw!=null){if(this.cog==null||now-this.t>120000)this.cog=raw;else{const dl=((raw-this.cog)%360+540)%360-180;this.cog=(this.cog+dl*(.08+.17*w)+360)%360}this.t=now}},
 get(){return this.cog!=null&&Date.now()-this.t<120000?this.cog:null},
 age(){return this.t?Date.now()-this.t:1e9},
 spd(){return this.sog!=null&&Date.now()-this.ts<30000?this.sog:null}};
const cgFeed=f=>CG.feed(f);
function plCog(){return CG.get()}
function plSog(){return CG.spd()}

/* ---------- πλακίδια χάρτη: IndexedDB (δουλεύει και μέσα στην εφαρμογή iPhone) ---------- */
const TDB={db:null,open(){return this.db?Promise.resolve(this.db):new Promise((ok,no)=>{try{const r=indexedDB.open('sk_tiles',1);r.onupgradeneeded=()=>r.result.createObjectStore('t');r.onsuccess=()=>{this.db=r.result;ok(this.db)};r.onerror=()=>no(r.error)}catch(e){no(e)}})},
 get(k){return this.open().then(d=>new Promise(ok=>{const q=d.transaction('t').objectStore('t').get(k);q.onsuccess=()=>ok(q.result);q.onerror=()=>ok(null)})).catch(()=>null)},
 put(k,v){return this.open().then(d=>new Promise(ok=>{const t=d.transaction('t','readwrite');t.objectStore('t').put(v,k);t.oncomplete=()=>ok(1);t.onerror=()=>ok(0)})).catch(()=>0)},
 count(){return this.open().then(d=>new Promise(ok=>{const q=d.transaction('t').objectStore('t').count();q.onsuccess=()=>ok(q.result);q.onerror=()=>ok(0)})).catch(()=>0)},
 clear(){return this.open().then(d=>new Promise(ok=>{const t=d.transaction('t','readwrite');t.objectStore('t').clear();t.oncomplete=()=>ok(1)})).catch(()=>0)}};
const tUrl=(L,z,x,y)=>L==='s'?`https://tiles.openseamap.org/seamark/${z}/${x}/${y}.png`:`https://${'abc'[Math.abs(x+y)%3]}.tile.opentopomap.org/${z}/${x}/${y}.png`;
const plTI=new Map();let SEANC=0;
function plTile(L,z,x,y){const k=L+'/'+z+'/'+x+'/'+y;let t=plTI.get(k);if(t&&t.fail&&Date.now()>t.fail){plTI.delete(k);t=null}if(t)return t.ok?t.img:null;t={ok:0,img:new Image()};plTI.set(k,t);if(plTI.size>500)plTI.delete(plTI.keys().next().value);
 const show=b=>{if(!b||!b.size){t.empty=1;return}t.img.onload=()=>{t.ok=1;plDirty()};t.img.src=URL.createObjectURL(b)};
 TDB.get(k).then(b=>{if(b!==undefined&&b!==null)return show(b.size!==undefined?b:null);if(!navigator.onLine)return plTI.delete(k);
  if(L==='s'&&SEANC){t.img.onload=()=>{t.ok=1;plDirty()};t.img.src=tUrl(L,z,x,y);return}
  return fetch(tUrl(L,z,x,y),{mode:'cors'}).then(r=>{if(r.status===404){TDB.put(k,new Blob([]));return show(null)}if(!r.ok)throw 0;return r.blob().then(b=>{TDB.put(k,b);show(b)})})
   .catch(()=>{if(L==='s'){SEANC=1;t.img.onload=()=>{t.ok=1;plDirty()};t.img.src=tUrl(L,z,x,y)}else t.fail=Date.now()+30000})});return null}
let plDT=null;function plDirty(){if(plDT)return;plDT=setTimeout(()=>{plDT=null;plDraw()},120)}
const t2x=(lon,z)=>Math.floor((lon+180)/360*2**z),t2y=(lat,z)=>{const r=lat*D2R;return Math.floor((1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*2**z)};
function plTileList(nm,lat,lon){const dLa=nm*1852/111320,dLo=dLa/Math.cos(lat*D2R),b={n:lat+dLa,s:lat-dLa,w:lon-dLo,e:lon+dLo},zmax=nm<=3?16:15,U=[];
 for(let z=9;z<=zmax;z++)for(let x=t2x(b.w,z);x<=t2x(b.e,z);x++)for(let y=t2y(b.n,z);y<=t2y(b.s,z);y++){U.push(['o',z,x,y]);if(PL.sea)U.push(['s',z,x,y])}return U}
let DLRUN=0;
async function plDownload(nm){const f=GPS.fix,c=f||PL.c;if(!c){alert(L2('Περίμενε να βρεθεί η θέση σου (GPS).','Wait for your GPS position.'));return}
 if(!navigator.onLine){alert(L2('Θέλει internet για να κατέβει ο χάρτης.','Internet is needed to download the map.'));return}
 const U=plTileList(nm,c.lat,c.lon),n0=U.filter(u=>u[0]==='o').length;
 if(!confirm(L2(`Θα κατέβουν ${U.length} κομμάτια χάρτη (~${Math.round(n0*20/1024)} MB) για ${nm} NM γύρω από ${f?'τη θέση σου':'το κέντρο της οθόνης'}. Θέλει Wi-Fi και λίγα λεπτά. Συνέχεια;`,`${U.length} map tiles (~${Math.round(n0*20/1024)} MB) will be downloaded for ${nm} NM around ${f?'your position':'the screen centre'}. Use Wi-Fi; it takes a few minutes. Continue?`)))return;
 DLRUN=1;wake(true);let n=0,bad=0,i=0;const st=()=>$('pldl');
 const work=async()=>{while(i<U.length&&DLRUN){const [L,z,x,y]=U[i++],k=L+'/'+z+'/'+x+'/'+y;try{if((await TDB.get(k))==null){if(L==='s'&&SEANC){n++;continue}const r=await fetch(tUrl(L,z,x,y),{mode:'cors'});
   if(r.ok)await TDB.put(k,await r.blob());else if(r.status===404)await TDB.put(k,new Blob([]));else bad++}}catch(e){if(L==='s')SEANC=1;else bad++}n++;if(st())st().textContent=`📥 ${n}/${U.length}${bad?' · ⚠️'+bad:''}`}};
 await Promise.all([work(),work(),work(),work()]);DLRUN=0;
 if(st())st().textContent=L2(`✅ Έτοιμο: ${n-bad} κομμάτια – ο χάρτης δουλεύει πια χωρίς internet σε αυτή την περιοχή.`,`✅ Done: ${n-bad} tiles – the map now works offline in this area.`)+(SEANC&&PL.sea?L2(' (οι σημαντήρες OpenSeaMap φαίνονται μόνο με internet)',' (OpenSeaMap seamarks show only online)'):'');PL.map=1;plS();plDraw()}
function plDlAsk(){const k=prompt(L2('Πόσα ναυτικά μίλια γύρω; (1–10)\nΠ.χ. 3 για ένα λιμάνι/όρμο, 10 για μια περιοχή.','How many nautical miles around? (1–10)\nE.g. 3 for a harbour/bay, 10 for an area.'),'3');if(k==null)return;const n=Math.max(1,Math.min(10,n0(k,0)));if(n)plDownload(n)}
async function plDlClear(){const c=await TDB.count();if(!c){alert(L2('Δεν υπάρχουν αποθηκευμένοι χάρτες.','No saved maps.'));return}if(confirm(L2(`Σβήσιμο ${c} αποθηκευμένων κομματιών χάρτη;`,`Delete ${c} saved map tiles?`))){await TDB.clear();plTI.clear();plDraw();plDlInfo()}}
function plDlInfo(){TDB.count().then(c=>{const e=$('pldi');if(e)e.textContent=L2('Αποθηκευμένα κομμάτια χάρτη: ','Saved map tiles: ')+c})}

/* ---------- σημεία (waypoints) ---------- */
const WP=()=>S.get('wps',[]),WPs=w=>S.set('wps',w);let TGT=S.get('tgt',null);
const plTarget=()=>{if(MOB&&MOB.lat!=null)return{n:'MOB',lat:MOB.lat,lon:MOB.lon,mob:1};const w=WP();return TGT!=null&&w[TGT]?w[TGT]:null};
function wpGo(i){TGT=TGT===i?null:i;S.set('tgt',TGT);if(TGT!=null)S.set('tgtFrom',GPS.fix?{lat:GPS.fix.lat,lon:GPS.fix.lon}:null);plDraw();plList()}
function wpDel(i){const w=WP();if(!confirm(L2('Σβήσιμο του σημείου «','Delete waypoint “')+w[i].n+L2('»;','”?')))return;w.splice(i,1);WPs(w);if(TGT===i)TGT=null;else if(TGT>i)TGT--;S.set('tgt',TGT);plDraw();plList()}
function wpAdd(lat,lon,nm){const w=WP();const n=prompt(L2('Όνομα σημείου:','Waypoint name:'),nm||('WP'+String(w.length+1).padStart(2,'0')));if(n==null)return;w.push({n:(n.trim()||'WP').slice(0,24),lat:+lat.toFixed(6),lon:+lon.toFixed(6),t:Date.now()});WPs(w);plDraw();plList()}
function plMark(){const f=GPS.fix;if(!f){alert(L2('Περίμενε το GPS.','Wait for GPS.'));return}try{navigator.vibrate&&navigator.vibrate([80,40,80])}catch(e){}wpAdd(f.lat,f.lon,'MARK '+hhmm(Date.now()))}
/* συντεταγμένες: «37 45.12 N 023 30.5 E», «37°45.12'N 23°30.5'E», «37.752, 23.508» */
function parsePos(s){s=String(s).toUpperCase().replace(/[°'’′″"]/g,' ').replace(/,/g,s.includes('.')?' ':'.').trim();
 const m=s.match(/^(-?\d+(?:\.\d+)?)\s*(?:(\d+(?:\.\d+)?)\s*)?([NSΒΝ])?\s+(-?\d+(?:\.\d+)?)\s*(?:(\d+(?:\.\d+)?)\s*)?([EWΑΔ])?$/);if(!m)return null;
 let la=Math.abs(+m[1])+(m[2]?+m[2]/60:0),lo=Math.abs(+m[4])+(m[5]?+m[5]/60:0);if(+m[1]<0||/[SΝ]/.test(m[3]||''))la=-la;if(+m[4]<0||/[WΔ]/.test(m[6]||''))lo=-lo;
 return Math.abs(la)<=90&&Math.abs(lo)<=180?{lat:la,lon:lo}:null}
function wpManual(){const s=prompt(L2('Θέση του σημείου (από χάρτη/πιλότο):\nπ.χ. 37 45.12 N 023 30.50 E\nή 37.752, 23.508','Waypoint position (from chart/pilot book):\ne.g. 37 45.12 N 023 30.50 E\nor 37.752, 23.508'),'');if(!s)return;const p=parsePos(s);if(!p){alert(L2('Δεν κατάλαβα τη θέση. Γράψε π.χ. 37 45.12 N 023 30.50 E','Could not read the position. Write e.g. 37 45.12 N 023 30.50 E'));return}wpAdd(p.lat,p.lon)}
function plList(){const e=$('plwp');if(!e)return;const w=WP(),f=GPS.fix;
 e.innerHTML=w.length?w.map((p,i)=>`<div class="box" style="display:flex;align-items:center;gap:8px;padding:9px;${TGT===i?'border-color:var(--yel)':''}"><div style="flex:1;min-width:0"><b>${TGT===i?'🎯 ':'⭐ '}${esc(p.n)}</b><div class="muted" style="font-size:.78em">${fLat(p.lat)} ${fLon(p.lon)}${f?' · '+b3(brg(f.lat,f.lon,p.lat,p.lon))+' · '+fNM(dist(f.lat,f.lon,p.lat,p.lon)):''}</div></div>
  <button class="btn ${TGT===i?'':'s'}" style="padding:8px 10px" onclick="wpGo(${i})">${TGT===i?'⏹':'GOTO'}</button><button class="btn s" style="padding:8px 10px" onclick="wpDel(${i})">🗑</button></div>`).join('')
  :`<div class="muted">${L2('Δεν έχεις σημεία ακόμα. «🚩 MARK» = εδώ που είσαι · πάτα πάνω στον plotter = σημείο εκεί · «✏️ Συντεταγμένες» = από χάρτη.','No waypoints yet. “🚩 MARK” = where you are · tap on the plotter = waypoint there · “✏️ Coordinates” = from a chart.')}</div>`}

/* ---------- σχέδιο ---------- */
const MR=6378137,mX=lon=>MR*lon*D2R,mY=lat=>MR*Math.log(Math.tan(Math.PI/4+lat*D2R/2));
let PLV=null;/* τελευταίος μετασχηματισμός – για πάτημα/σύρσιμο */
function plDraw(){const cv=$('plcv');if(!cv)return;const x=cv.getContext('2d'),W=cv.width,H=cv.height,CX=W/2,CY=H/2,RAD=W/2-44*(W/720);const k=W/720;
 const f=GPS.fix,me=f||TRK[TRK.length-1]||(ANC.a.on?ANC.a:null)||WP()[0],T=plTarget();
 x.fillStyle='#071423';x.fillRect(0,0,W,H);
 if(!me){x.fillStyle='#9fb2c6';x.font=28*k+'px sans-serif';x.textAlign='center';x.fillText(L2('Περιμένω GPS…','Waiting for GPS…'),CX,CY);PLV=null;return}
 let c=me;if(PL.m==='TM'||PL.pan){if(!PL.c)PL.c={lat:me.lat,lon:me.lon};c=PL.c}
 let rng;if(PL.r==='A'){let mx=150;[...TRK.slice(-300),...(T?[T]:[]),...(ANC.a.on?[ANC.a]:[])].forEach(p=>{if(Date.now()-(p.t||Date.now())<6*3600e3||p===T||p===ANC.a)mx=Math.max(mx,dd(c,p)+(p===ANC.a?ANC.a.r:0))});rng=PLR.find(r=>r>=mx*1.12)||PLR[PLR.length-1]}else rng=PLR[PL.r];
 if(PL.m==='TM'&&!PL.pan&&f&&dd(c,f)>rng*.7){PL.c={lat:f.lat,lon:f.lon};c=PL.c;plS()}
 const ppm=RAD/rng,cs=Math.cos(c.lat*D2R),cx0=mX(c.lon),cy0=mY(c.lat),cog=plCog(),hd=COMP.hd;
 const up=PL.o==='H'?(hd!=null?hd:cog||0):PL.o==='C'?(cog!=null?cog:(hd||0)):0,ro=-up*D2R;
 const P=p=>{const a=(mX(p.lon)-cx0)*cs*ppm,b=-(mY(p.lat)-cy0)*cs*ppm;return[CX+a*Math.cos(ro)-b*Math.sin(ro),CY+a*Math.sin(ro)+b*Math.cos(ro)]};
 PLV={CX,CY,ro,cs,ppm,cx0,cy0,W,rect:cv.getBoundingClientRect()};
 x.save();x.beginPath();x.arc(CX,CY,RAD,0,7);x.clip();
 /* χάρτης + σημαντήρες */
 if(PL.map){const res=1/ppm/cs,z=Math.max(3,Math.min(17,Math.round(Math.log2(2*Math.PI*MR/256/res)))),tr=2*Math.PI*MR/256/2**z,tpx=256*tr*cs*ppm,N=2**z,
   wx=cx0+Math.PI*MR,wy=Math.PI*MR-cy0,tx0=Math.floor(wx/(256*tr)),ty0=Math.floor(wy/(256*tr)),kk=Math.ceil(RAD*1.42/tpx)+1;
  x.save();x.translate(CX,CY);x.rotate(ro);
  ['o',...(PL.sea&&z>=9?['s']:[])].forEach(L=>{x.globalAlpha=L==='o'?.8:1;for(let i=-kk;i<=kk;i++)for(let j=-kk;j<=kk;j++){const tx=tx0+i,ty=ty0+j;if(ty<0||ty>=N)continue;const img=plTile(L,z,((tx%N)+N)%N,ty);if(!img)continue;
   x.drawImage(img,((tx*256*tr)-wx)*cs*ppm,((ty*256*tr)-wy)*cs*ppm,tpx+.6,tpx+.6)}});
  x.restore();x.globalAlpha=1;x.fillStyle='rgba(7,20,35,.22)';x.fillRect(0,0,W,H)}
 /* κύκλοι απόστασης (σαν ραντάρ) */
 x.strokeStyle='#2a6a8a';x.lineWidth=1.5*k;x.setLineDash([6*k,8*k]);{const RI=plRing(rng);for(let i=1;i*RI<rng-1e-6&&i<20;i++){x.beginPath();x.arc(CX,CY,RAD*i*RI/rng,0,7);x.stroke()}}x.setLineDash([]);
 x.globalAlpha=.35;x.beginPath();x.moveTo(CX-RAD,CY);x.lineTo(CX+RAD,CY);x.moveTo(CX,CY-RAD);x.lineTo(CX,CY+RAD);x.stroke();x.globalAlpha=1;
 /* άγκυρα: κύκλος + ίχνος περιστροφής */
 if(ANC.a.on){const [a,b]=P(ANC.a);x.strokeStyle=ANC.alarm?'#e0483e':'#3fae74';x.lineWidth=3*k;x.setLineDash([10*k,6*k]);x.beginPath();x.arc(a,b,Math.max(4,ANC.a.r*ppm),0,7);x.stroke();x.setLineDash([]);
  if(ANC.track.length>1){x.strokeStyle='rgba(242,193,78,.7)';x.lineWidth=2*k;x.beginPath();ANC.track.forEach((q,i)=>{const s=P({lat:q[0],lon:q[1]});i?x.lineTo(s[0],s[1]):x.moveTo(s[0],s[1])});x.stroke()}
  x.font=34*k+'px sans-serif';x.textAlign='center';x.fillText('⚓',a,b+12*k)}
 /* ίχνος */
 if(TRK.length>1){x.strokeStyle='#f2c14e';x.lineWidth=4*k;x.lineJoin='round';x.beginPath();let pv=null;TRK.forEach(p=>{const s=P(p);if(!pv||(p.t-pv.t>600000&&dd(pv,p)>200))x.moveTo(s[0],s[1]);else x.lineTo(s[0],s[1]);pv=p});x.stroke()}
 /* γραμμή προς στόχο + γραμμή πορείας από την αρχή του GOTO (για XTE) */
 const fr=S.get('tgtFrom',null);
 if(T&&!T.mob&&fr){const [a,b]=P(fr),[c2,d2]=P(T);x.strokeStyle='rgba(242,193,78,.45)';x.lineWidth=2*k;x.beginPath();x.moveTo(a,b);x.lineTo(c2,d2);x.stroke()}
 if(T&&f){const [a,b]=P(f),[c2,d2]=P(T);x.strokeStyle=T.mob?'#ff5a4f':'#f2c14e';x.lineWidth=3*k;x.setLineDash([12*k,8*k]);x.beginPath();x.moveTo(a,b);x.lineTo(c2,d2);x.stroke();x.setLineDash([])}
 /* σημεία */
 WP().forEach((p,i)=>{const [a,b]=P(p);x.textAlign='center';x.font=30*k+'px sans-serif';x.fillText(TGT===i&&!(T&&T.mob)?'🎯':'⭐',a,b+10*k);x.font='bold '+24*k+'px sans-serif';x.lineWidth=6*k;x.strokeStyle='#071423';x.strokeText(p.n,a,b-22*k);x.fillStyle=TGT===i?'#f2c14e':'#fff';x.fillText(p.n,a,b-22*k)});
 if(MOB&&MOB.lat!=null){const [a,b]=P(MOB);x.fillStyle='rgba(224,72,62,.35)';x.beginPath();x.arc(a,b,26*k,0,7);x.fill();x.font=40*k+'px sans-serif';x.textAlign='center';x.fillText('🆘',a,b+14*k)}
 /* εσύ: ακρίβεια, διάνυσμα COG/SOG, γραμμή πλώρης */
 if(f){const [a,b]=P(f);x.fillStyle='rgba(79,155,217,.2)';x.beginPath();x.arc(a,b,Math.max(8*k,f.acc*ppm),0,7);x.fill();
  const sog=plSog();if(cog!=null&&sog>0.3){const Lm=sog*PL.vec*60,ang=(cog-up)*D2R,ex=a+Math.sin(ang)*Lm*ppm,ey=b-Math.cos(ang)*Lm*ppm;x.strokeStyle='#3fae74';x.lineWidth=4*k;x.beginPath();x.moveTo(a,b);x.lineTo(ex,ey);x.stroke();x.fillStyle='#3fae74';x.beginPath();x.arc(ex,ey,5*k,0,7);x.fill()}
  const hh=hd!=null?hd:cog;if(hh!=null){const ang=(hh-up)*D2R;x.strokeStyle='#fff';x.lineWidth=1.5*k;x.globalAlpha=.55;x.beginPath();x.moveTo(a,b);x.lineTo(a+Math.sin(ang)*RAD*2,b-Math.cos(ang)*RAD*2);x.stroke();x.globalAlpha=1;
   x.save();x.translate(a,b);x.rotate(ang);x.fillStyle='#4f9bd9';x.strokeStyle='#fff';x.lineWidth=3*k;x.beginPath();x.moveTo(0,-24*k);x.lineTo(12*k,16*k);x.lineTo(0,9*k);x.lineTo(-12*k,16*k);x.closePath();x.fill();x.stroke();x.restore()}
  else{x.fillStyle='#4f9bd9';x.strokeStyle='#fff';x.lineWidth=4*k;x.beginPath();x.arc(a,b,12*k,0,7);x.fill();x.stroke()}}
 x.restore();
 /* κλίμακα μοιρών γύρω-γύρω */
 x.strokeStyle='#5c7d9a';x.lineWidth=2*k;x.beginPath();x.arc(CX,CY,RAD,0,7);x.stroke();x.textAlign='center';x.textBaseline='middle';
 for(let d=0;d<360;d+=5){const a=(d-up)*D2R,r2=RAD+(d%30?7:14)*k;x.strokeStyle=d%30?'#3d5873':'#9fb2c6';x.lineWidth=(d%30?1.5:2.5)*k;x.beginPath();x.moveTo(CX+Math.sin(a)*RAD,CY-Math.cos(a)*RAD);x.lineTo(CX+Math.sin(a)*r2,CY-Math.cos(a)*r2);x.stroke();
  if(d%30===0){x.font=(d===0?'bold 28px':'20px').replace(/\d+/,v=>v*k)+' sans-serif';x.fillStyle=d===0?'#ff5a4f':'#9fb2c6';x.fillText(d===0?'N':String(d).padStart(3,'0'),CX+Math.sin(a)*(RAD+28*k),CY-Math.cos(a)*(RAD+28*k))}}
 x.textBaseline='alphabetic';
 x.font='bold '+26*k+'px sans-serif';x.textAlign='left';x.fillStyle='#eef3f8';x.fillText(PL.o==='N'?'N-UP':PL.o==='H'?'H-UP':'C-UP',8*k,30*k);x.fillText(PL.pan?'TM ✋':PL.m,8*k,62*k);
 x.textAlign='right';x.fillText(fR(rng)+(PL.r==='A'?' A':''),W-8*k,30*k);x.font=20*k+'px sans-serif';x.fillStyle='#9fb2c6';x.fillText(L2('κύκλοι ','rings ')+fR(plRing(rng)),W-8*k,58*k);
 if(PL.o!=='N'){x.textAlign='left';x.fillStyle='#f2c14e';x.font='bold '+26*k+'px sans-serif';x.fillText((PL.o==='H'?'HDG ':'COG ')+b3(up),8*k,H-12*k)}
 if(PL.map){x.textAlign='right';x.fillStyle='#9fb2c6';x.font=13*k+'px sans-serif';x.fillText('© OpenStreetMap · OpenTopoMap'+(PL.sea?' · OpenSeaMap':''),W-6*k,H-8*k)}
 plInfo(cog)}
function plInfo(cog){const e=$('plinfo');if(!e)return;const f=GPS.fix,T=plTarget(),sog=plSog(),hd=COMP.hd;
 const F=(l,v,c)=>`<div style="background:#0a1420;border:1px solid var(--line);border-radius:10px;padding:5px 3px;text-align:center"><div class="muted" style="font-size:.66em">${l}</div><div style="font-weight:800;font-size:1em;font-variant-numeric:tabular-nums;${c?'color:'+c:''}">${v}</div></div>`;
 let h=F('COG',cog!=null?b3(cog):'—')+F('SOG',fKn(sog))+F('HDG',hd!=null?b3(hd)+'M':'—')+F(L2('Ακρίβεια','Accuracy'),f?'±'+Math.round(f.acc)+' m':'—',f&&f.acc>20?'#e98a3c':'#3fae74');
 if(T&&f){const d=dist(f.lat,f.lon,T.lat,T.lon),b=brg(f.lat,f.lon,T.lat,T.lon),C=T.mob?'#ff5a4f':'#f2c14e',fr=S.get('tgtFrom',null);
  let vmg=null;if(sog!=null&&cog!=null)vmg=sog*Math.cos((b-cog)*D2R);
  let xte='—';if(!T.mob&&fr){const d13=dist(fr.lat,fr.lon,f.lat,f.lon),t13=brg(fr.lat,fr.lon,f.lat,f.lon)*D2R,t12=brg(fr.lat,fr.lon,T.lat,T.lon)*D2R,xt=Math.asin(Math.sin(d13/6371000)*Math.sin(t13-t12))*6371000;xte=fNM(Math.abs(xt))+(Math.abs(xt)<5?'':xt>0?' R':' L')}
  const ref=hd!=null?hd:cog,dl=ref!=null?((b-ref)%360+540)%360-180:null;
  h+=F('BRG → '+esc(T.n).slice(0,9),b3(b),C)+F('RNG',fNM(d),C)+F('ETA',vmg>0.3?(()=>{const s=d/vmg,m=Math.round(s/60);return m>=60?Math.floor(m/60)+'h'+String(m%60).padStart(2,'0'):m+'′'})():'—',C)+F(T.mob?L2('Στρίψε','Turn'):'XTE',T.mob?(dl==null?'—':Math.abs(dl)<10?'⬆':(dl>0?'➡ ':'⬅ ')+Math.abs(Math.round(dl))+'°'):xte,C)}
 let tl=0,t0=null;const day=Date.now()-24*3600e3;for(let i=1;i<TRK.length;i++)if(TRK[i].t>day){if(!t0)t0=TRK[i-1].t;tl+=dd(TRK[i-1],TRK[i])}
 h+=F(L2('Ίχνος 24ω','Track 24h'),fNM(tl))+F(L2('Σημεία','Points'),TRK.length)+F(L2('Διάνυσμα','Vector'),PL.vec+'′')+F('REC',REC?'⏺ ON':'OFF',REC?'#ff5a4f':'');
 e.innerHTML=`<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px">${h}</div>`}

/* ---------- κουμπιά ---------- */
function plSet(k,v){if(k==='o'){PL.o=v;if(v==='H')COMP.ask()}if(k==='m'){PL.m=v;PL.pan=0;PL.c=GPS.fix?{lat:GPS.fix.lat,lon:GPS.fix.lon}:null}if(k==='r')PL.r=v;
 if(k==='z'){let i=PL.r;if(i==='A'){const cur=plLastRng();i=Math.max(0,PLR.findIndex(r=>r>=cur))}PL.r=Math.max(0,Math.min(PLR.length-1,i+v))}
 if(k==='map')PL.map=PL.map?0:1;if(k==='sea')PL.sea=PL.sea?0:1;if(k==='vec'){const L=[1,3,6,12,30,60];PL.vec=L[(L.indexOf(PL.vec)+1)%L.length]}
 if(k==='ctr'){PL.pan=0;PL.c=null}plS();plBar();plDraw()}
function plLastRng(){const cv=$('plcv');if(!PLV||!cv)return PLR[6];return (PLV.W/2-44*(PLV.W/720))/PLV.ppm}
function plBar(){const e=$('plbar');if(!e)return;const B=(on,t,f,c)=>`<button class="btn ${on?'':'s'} ${c||''}" style="padding:8px 9px;margin:2px" onclick="${f}">${t}</button>`;
 e.innerHTML=`<div style="text-align:center">${B(PL.o==='N','N-UP',"plSet('o','N')")}${B(PL.o==='H','H-UP',"plSet('o','H')")}${B(PL.o==='C','C-UP',"plSet('o','C')")} ${B(PL.m==='RM'&&!PL.pan,'RM',"plSet('m','RM')")}${B(PL.m==='TM'||PL.pan,'TM',"plSet('m','TM')")}</div>
 <div style="text-align:center">${B(0,'➖',"plSet('z',1)")}${B(PL.r==='A','AUTO',"plSet('r','A')")}${B(0,'➕',"plSet('z',-1)")} ${PL.pan?B(1,'⊙ '+L2('Κέντρο','Centre'),"plSet('ctr')"):''}${B(PL.map,'🗺️',"plSet('map')")}${B(PL.sea,'🛟',"plSet('sea')")}${B(0,'➡ '+PL.vec+'′',"plSet('vec')")}</div>`}

/* ---------- σελίδα Plotter ---------- */
function pPlot(){T('📡 Plotter');COMP.ask();
 M.innerHTML=`<div id="plbar"></div><canvas id="plcv" style="width:100%;aspect-ratio:1;display:block;border-radius:14px;touch-action:none;margin:4px 0"></canvas><div id="plinfo"></div>
 <div class="g3" style="margin-top:8px"><button class="btn ${REC?'':'s'}" style="margin:0;${REC?'background:var(--red)':''}" onclick="recSet(!REC);pPlot()">${REC?'⏹ '+L2('Στοπ ίχνος','Stop track'):'⏺ '+L2('Ίχνος REC','Record track')}</button><button class="btn" style="margin:0" onclick="plMark()">🚩 MARK</button><button class="btn" style="margin:0;background:var(--red)" onclick="mobPress();go('mob')">🆘 MOB</button></div>
 <div class="muted" style="font-size:.8em;margin:8px 0">${L2('🔵 εσύ (βέλος = πλώρη) · πράσινο = πού θα είσαι σε ','🔵 you (arrow = bow) · green = where you will be in ')+PL.vec+L2('′ (COG/SOG) · κίτρινο = ίχνος · ⭐ σημεία · 🆘 MOB · ⚓ κύκλος άγκυρας. Πάτα πάνω στον plotter για σημείο εκεί · σύρε με το δάχτυλο για να δεις αλλού.','′ (COG/SOG) · yellow = track · ⭐ waypoints · 🆘 MOB · ⚓ anchor circle. Tap the plotter for a waypoint there · drag to look elsewhere.')}</div>
 ${MOB?`<button class="big red" onclick="go('mob')">🆘 MOB ${L2('ΕΝΕΡΓΟ – κατεύθυνση','ACTIVE – direction')}</button>`:''}
 <h3>⭐ ${L2('Σημεία (waypoints)','Waypoints')}</h3><div id="plwp"></div>
 <div><button class="btn" onclick="wpManual()">✏️ ${L2('Συντεταγμένες','Coordinates')}</button><button class="btn s" onclick="plGPX()">📤 GPX</button><button class="btn s" onclick="if(confirm(L2('Σβήσιμο του ίχνους;','Clear the track?'))){TRK=[];plAvg=null;S.set('trk',TRK);plDraw()}">🧹 ${L2('Σβήσε ίχνος','Clear track')}</button></div>
 <h3>🗺️ ${L2('Χάρτης χωρίς internet','Offline map')}</h3>
 <div class="muted" style="font-size:.85em">${L2('Στη μαρίνα, με Wi-Fi: κατέβασε την περιοχή που θα πας. Στη θάλασσα ο χάρτης φαίνεται χωρίς internet. Οι σημαντήρες (🛟 OpenSeaMap) είναι από εθελοντές – μπορεί να λείπουν.','In the marina, on Wi-Fi: download the area you will sail. At sea the map shows without internet. Seamarks (🛟 OpenSeaMap) are volunteer data – some may be missing.')}</div>
 <div><button class="btn" onclick="plDlAsk()">📥 ${L2('Κατέβασε περιοχή','Download area')}</button><button class="btn s" onclick="DLRUN=0;plDlClear()">🗑 ${L2('Σβήσε χάρτες','Delete maps')}</button></div><div id="pldl" class="muted" style="text-align:center"></div><div id="pldi" class="muted" style="font-size:.8em"></div>
 <div class="warn" style="font-size:.85em">${L2('⚠️ Βοηθητικό εργαλείο. ΔΕΝ αντικαθιστά τους επίσημους ναυτικούς χάρτες, το plotter του σκάφους και την επιτήρηση (lookout). Ο χάρτης δεν έχει βάθη ούτε κινδύνους.','⚠️ An aid only. It does NOT replace official nautical charts, the boat’s chartplotter and a proper lookout. The map has no depths or hazards.')}</div>`;
 const cv=$('plcv');const fit=()=>{const w=Math.round(cv.clientWidth*Math.min(2,window.devicePixelRatio||1));if(w&&cv.width!==w){cv.width=w;cv.height=w}plDraw()};
 /* πάτημα = σημείο · σύρσιμο = μετακίνηση */
 let st=null;cv.onpointerdown=e=>{st={x:e.clientX,y:e.clientY,moved:0,c:null};cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(!st||!PLV)return;const dx=e.clientX-st.x,dy=e.clientY-st.y;if(!st.moved&&Math.hypot(dx,dy)<10)return;
  if(!st.moved){st.moved=1;const g=plXY(PLV.CX,PLV.CY);st.c=g;PL.pan=1}const s=PLV.W/PLV.rect.width,g=plXY(PLV.CX-dx*s,PLV.CY-dy*s,st.c);if(g){PL.c=g;plBar();plDraw()}};
 cv.onpointerup=e=>{if(st&&!st.moved&&PLV){const s=PLV.W/PLV.rect.width,g=plXY((e.clientX-PLV.rect.left)*s,(e.clientY-PLV.rect.top)*s);if(g)plTap(g)}if(st&&st.moved)plS();st=null};
 plBar();plList();plDlInfo();setTimeout(fit,0);window.addEventListener('resize',fit);
 const un=GPS.on(f=>{CG.feed(f);if(Date.now()-(plDraw.t||0)>900){plDraw.t=Date.now();plDraw()}});const iv=setInterval(()=>{plDraw();if(Math.random()<.2)plList()},2000);
 CLEAN.push(un,()=>clearInterval(iv),()=>window.removeEventListener('resize',fit),()=>{PL.pan=0;plS()})}
/* οθόνη → θέση (αντίστροφα από το σχέδιο). c = προαιρετικό κέντρο αναφοράς για το σύρσιμο */
function plXY(sx,sy,c){if(!PLV)return null;const V=PLV;let cx0=V.cx0,cy0=V.cy0;if(c){cx0=mX(c.lon);cy0=mY(c.lat)}
 const dx=sx-V.CX,dy=sy-V.CY,a=dx*Math.cos(-V.ro)-dy*Math.sin(-V.ro),b=dx*Math.sin(-V.ro)+dy*Math.cos(-V.ro),mx=a/(V.cs*V.ppm)+cx0,my=-b/(V.cs*V.ppm)+cy0;
 return{lat:(2*Math.atan(Math.exp(my/MR))-Math.PI/2)*R2D,lon:mx/MR*R2D}}
function plTap(g){const f=GPS.fix;const info=f?'\n'+b3(brg(f.lat,f.lon,g.lat,g.lon))+' · '+fNM(dist(f.lat,f.lon,g.lat,g.lon)):'';
 if(confirm(fLat(g.lat)+'  '+fLon(g.lon)+info+'\n\n'+L2('Νέο σημείο (waypoint) εδώ;','New waypoint here?')))wpAdd(g.lat,g.lon)}
function plGPX(){const w=WP(),iso=t=>new Date(t).toISOString(),xe=s=>String(s).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]));
 if(!TRK.length&&!w.length){alert(L2('Δεν υπάρχει ακόμα ίχνος ή σημείο.','There is no track or waypoint yet.'));return}
 let g='<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Skipper’s Habit – Capt. George Barbaris" xmlns="http://www.topografix.com/GPX/1/1">\n';
 w.forEach(p=>g+=`<wpt lat="${(+p.lat).toFixed(6)}" lon="${(+p.lon).toFixed(6)}">${p.t?`<time>${iso(p.t)}</time>`:''}<name>${xe(p.n)}</name></wpt>\n`);
 if(TRK.length)g+='<trk><name>Skipper track</name><trkseg>\n'+TRK.map(p=>`<trkpt lat="${p.lat}" lon="${p.lon}"><time>${iso(p.t)}</time></trkpt>`).join('\n')+'\n</trkseg></trk>\n';g+='</gpx>\n';
 const d=new Date(),nm='Skipper_'+d.toISOString().slice(0,10)+'.gpx';
 try{const file=new File([g],nm,{type:'application/gpx+xml'});if(navigator.canShare&&navigator.canShare({files:[file]})){navigator.share({files:[file],title:nm}).catch(()=>{});return}}catch(e){}
 try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([g],{type:'application/gpx+xml'}));a.download=nm;document.body.appendChild(a);a.click();a.remove();return}catch(e){}shareTxt(g)}

/* ======================================================================
   🧭 ΠΥΞΙΔΑ – μεγάλη ροζέτα, πορεία, κράτημα πορείας με προειδοποίηση, διόπτευση
   ====================================================================== */
let CHOLD=S.get('chold',null),CVAR=S.get('cvar',0),CMODE=S.get('cmode','C');
function roseSVG(){let s='<svg id="cRose" viewBox="-110 -110 220 220" style="width:100%;max-width:330px;display:block;margin:0 auto;transition:transform .25s linear">';
 s+='<circle r="104" fill="#0a1420" stroke="#5c7d9a" stroke-width="2"/>';
 for(let d=0;d<360;d+=5){const a=d*D2R,r1=d%30?94:86,x1=Math.sin(a)*r1,y1=-Math.cos(a)*r1,x2=Math.sin(a)*102,y2=-Math.cos(a)*102;s+=`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${d%30?'#3d5873':'#9fb2c6'}" stroke-width="${d%30?1:2}"/>`}
 ['N','NE','E','SE','S','SW','W','NW'].forEach((t,i)=>{const a=i*45*D2R,r=i%2?62:72;s+=`<text x="${(Math.sin(a)*r).toFixed(1)}" y="${(-Math.cos(a)*r+ (i%2?4:7)).toFixed(1)}" text-anchor="middle" font-size="${i%2?11:20}" font-weight="800" fill="${t==='N'?'#ff5a4f':'#eef3f8'}" transform="rotate(${i*45} ${(Math.sin(a)*r).toFixed(1)} ${(-Math.cos(a)*r).toFixed(1)})">${t}</text>`});
 for(let d=30;d<360;d+=30)if(d%90){const a=d*D2R;s+=`<text x="${(Math.sin(a)*78).toFixed(1)}" y="${(-Math.cos(a)*78+4).toFixed(1)}" text-anchor="middle" font-size="10" fill="#9fb2c6" transform="rotate(${d} ${(Math.sin(a)*78).toFixed(1)} ${(-Math.cos(a)*78).toFixed(1)})">${String(d).padStart(3,'0')}</text>`}
 s+='<polygon points="0,-46 7,0 -7,0" fill="#ff5a4f"/><polygon points="0,46 7,0 -7,0" fill="#9fb2c6"/><circle r="5" fill="#eef3f8"/><g id="cTg"></g></svg>';return s}
function pCompass(){T(L2('🧭 Πυξίδα','🧭 Compass'));COMP.ask();
 M.innerHTML=`<div class="seg"><button class="${CMODE==='C'?'on':''}" onclick="CMODE='C';S.set('cmode','C');pCompass()">🧭 ${L2('Πυξίδα κινητού','Phone compass')}</button><button class="${CMODE==='G'?'on':''}" onclick="CMODE='G';S.set('cmode','G');pCompass()">🛰️ COG (GPS)</button></div>
 <div class="box" style="text-align:center;position:relative;overflow:hidden">
  <svg viewBox="0 0 20 16" style="width:26px;display:block;margin:0 auto 2px"><polygon points="10,16 0,0 20,0" fill="#f2c14e"/></svg>
  <div style="position:relative">${roseSVG()}<div style="position:absolute;left:50%;top:0;bottom:0;width:2px;background:rgba(242,193,78,.5);transform:translateX(-1px)"></div></div>
  <div class="num" id="cH" style="margin-top:8px">–</div><div id="cC" style="font-size:1.2em;font-weight:800"></div><div class="muted" id="cS"></div></div>
 <div id="cHold"></div>
 <div class="g3"><div class="box" style="text-align:center"><div class="muted">COG</div><b id="cCog" style="font-size:1.4em">–</b></div><div class="box" style="text-align:center"><div class="muted">SOG</div><b id="cSog" style="font-size:1.4em">–</b></div><div class="box" style="text-align:center"><div class="muted">${L2('Απόκλιση var.','Variation')}</div><b style="font-size:1.4em">${CVAR>0?CVAR+'°E':CVAR<0?(-CVAR)+'°W':'0°'}</b></div></div>
 <button class="big blu" onclick="cHoldSet()">🎯 ${CHOLD!=null?L2('Άλλαξε πορεία ','Change course ')+b3(CHOLD.c):L2('Κράτα πορεία – με προειδοποίηση','Hold a course – with warning')}<small>${L2('πορεία + όριο απόκλισης → μπιπ αν φύγεις','course + limit → beep if you wander off')}</small></button>
 <button class="big gry" onclick="cBearing()">👁️ ${L2('Διόπτευση – σημάδεψε και κράτα','Take a bearing – aim and hold')}<small>${L2('φάρος, κάβος, άλλο σκάφος (κίνδυνος σύγκρουσης)','lighthouse, cape, another vessel (collision risk)')}</small></button>
 <div id="cBrg"></div>
 <h3>${L2('Χρήσιμα','Good to know')}</h3>
 <div class="tip" style="font-size:.9em">${L2('Η πυξίδα του κινητού δείχνει <b>μαγνητικό</b> βορρά (°M). Ο χάρτης και το COG του GPS είναι <b>αληθής</b> (°T). Αληθής = Μαγνητικός + απόκλιση (E +, W −). Στο Αιγαίο η απόκλιση είναι περίπου 4–5° E.','The phone compass shows <b>magnetic</b> north (°M). Charts and GPS COG are <b>true</b> (°T). True = Magnetic + variation (E +, W −). In the Aegean the variation is about 4–5° E.')}</div>
 <div class="note" style="font-size:.9em">${L2('Κράτα το κινητό οριζόντιο, μακριά από ηχεία, μηχανή, σίδερα και την πυξίδα του σκάφους. Αν δείχνει περίεργα, κάνε «8» στον αέρα με το κινητό. Όταν το σκάφος κινείται, το COG του GPS είναι πιο σίγουρο.','Hold the phone flat, away from speakers, engine, steel and the boat’s compass. If it reads oddly, move the phone in a figure “8”. Under way, GPS COG is more reliable.')}</div>
 <button class="btn s" onclick="const v=prompt(L2('Απόκλιση (variation) σε μοίρες: θετικό = E, αρνητικό = W','Variation in degrees: positive = E, negative = W'),CVAR);if(v!=null){CVAR=Math.max(-30,Math.min(30,Math.round(n0(v,0)*10)/10));S.set('cvar',CVAR);pCompass()}">✏️ ${L2('Απόκλιση','Variation')}</button>`;
 let sm=null,rot=null,lastBeep=0;
 const up=()=>{const f=GPS.fix,cog=plCog(),sog=plSog();let h=null,lab='';
  if(CMODE==='C'){if(COMP.hd!=null){h=COMP.hd;lab='°M'}}else if(cog!=null){h=cog;lab='°T'}
  if(h!=null){if(sm==null)sm=h;else{const dl=((h-sm)%360+540)%360-180;sm=(sm+dl*(CMODE==='C'?.35:.5)+360)%360}}else if(CMODE==='G'&&cog==null)sm=null;
  const r=$('cRose');if(!r)return;if(sm!=null){const tg=-sm;rot=rot==null?tg:rot+(((tg-rot)%360+540)%360-180);r.style.transform=`rotate(${rot}deg)`}
  $('cH').innerHTML=sm==null?'–':String(Math.round(sm)%360).padStart(3,'0')+'<span class="unit">'+lab+'</span>';if(sm==null){if(!$('cAsk'))$('cC').innerHTML=CMODE==='C'?`<button id="cAsk" class="btn" onclick="COMP.ask()">🧭 ${L2('Ενεργοποίηση πυξίδας','Turn on compass')}</button>`:L2('Θέλει κίνηση για COG (πάνω από ~1 kn)','COG needs movement (above ~1 kn)')}else $('cC').textContent=card(sm)+(lab==='°M'&&CVAR?' · '+b3(sm+CVAR)+'T':'');
  $('cS').textContent=CMODE==='C'?L2('Πυξίδα κινητού (μαγνητική)','Phone compass (magnetic)'):L2('Πορεία πάνω από τον βυθό – GPS (αληθής)','Course over ground – GPS (true)')+(cog!=null&&(sog==null||sog<0.3||CG.age()>10000)?L2(' · κρατημένη τιμή – το σκάφος σχεδόν ακίνητο',' · held value – boat almost stopped'):'');
  $('cCog').textContent=cog!=null?b3(cog):'–';$('cSog').textContent=fKn(sog);
  /* στόχοι πάνω στη ροζέτα: κράτημα πορείας, waypoint/MOB */
  let tg='';const T=plTarget();
  if(CHOLD!=null)tg+=`<g transform="rotate(${CHOLD.c})"><polygon points="0,-104 -7,-90 7,-90" fill="#3fae74"/><line x1="0" y1="-88" x2="0" y2="-50" stroke="#3fae74" stroke-width="3"/></g>`;
  if(T&&f){const b=brg(f.lat,f.lon,T.lat,T.lon)-(lab==='°M'?CVAR:0);tg+=`<g transform="rotate(${b})"><circle cx="0" cy="-96" r="7" fill="${T.mob?'#ff5a4f':'#f2c14e'}"/></g>`}
  $('cTg').innerHTML=tg;
  const ho=$('cHold');if(CHOLD!=null&&ho){const ref=sm,dl=ref==null?null:((CHOLD.c-ref)%360+540)%360-180,bad=dl!=null&&Math.abs(dl)>CHOLD.l;
   ho.innerHTML=`<div class="box" style="text-align:center;border-color:${bad?'var(--red)':'var(--grn)'};${bad?'background:#4a1a18':''}"><div class="muted">${L2('Πορεία','Course')} ${b3(CHOLD.c)} · ${L2('όριο','limit')} ±${CHOLD.l}°</div><div style="font-size:2em;font-weight:900">${dl==null?'–':Math.abs(dl)<2?'⬆ '+L2('ΣΩΣΤΑ','ON COURSE'):(dl>0?L2('ΔΕΞΙΑ ➡ ','STARBOARD ➡ '):L2('⬅ ΑΡΙΣΤΕΡΑ ','⬅ PORT '))+Math.abs(Math.round(dl))+'°'}</div><button class="btn s" onclick="CHOLD=null;S.set('chold',null);pCompass()">✖ ${L2('Τέλος','Stop')}</button></div>`;
   if(bad&&Date.now()-lastBeep>4000){lastBeep=Date.now();SND.beep(dl>0?1300:800,180)}}
  if(ANCB&&$('cBrg')){const b=ANCB.map(x=>x.b);$('cBrg').innerHTML=`<div class="box"><b>👁️ ${L2('Διοπτεύσεις','Bearings')}</b>${ANCB.map(x=>`<div class="muted">${hhmm(x.t)} · ${b3(x.b)}${x.m?'M':'T'}</div>`).join('')}${b.length>=2?(()=>{const dl=((b[b.length-1]-b[0])%360+540)%360-180;return `<div class="${Math.abs(dl)<2?'warn':'tip'}" style="margin-top:6px">${Math.abs(dl)<2?L2('⚠️ Η διόπτευση ΔΕΝ αλλάζει → κίνδυνος σύγκρουσης (COLREG κανόνας 7). Ενέργησε νωρίς και καθαρά.','⚠️ The bearing is NOT changing → risk of collision (COLREG Rule 7). Act early and clearly.'):L2('Η διόπτευση αλλάζει ','The bearing is changing ')+Math.abs(dl).toFixed(0)+'° '+L2('– αλλά με μεγάλο σκάφος ή κοντά, πρόσεχε ακόμα.','– but with a large vessel or at close range, stay careful.')}</div>`})():`<div class="muted">${L2('Πάρε 2η διόπτευση σε 2–3 λεπτά.','Take a 2nd bearing in 2–3 minutes.')}</div>`}<button class="btn s" onclick="ANCB=null;$('cBrg').innerHTML=''">🧹</button></div>`}};
 const un=GPS.on(cgFeed);const iv=setInterval(up,200);CLEAN.push(un,()=>clearInterval(iv));up()}
let ANCB=null;
function cHoldSet(){const cur=COMP.hd!=null&&CMODE==='C'?COMP.hd:plCog();const v=prompt(L2('Πορεία προς κράτημα (μοίρες):','Course to hold (degrees):'),cur!=null?Math.round(cur):'');if(v==null||v==='')return;const c=((Math.round(n0(v,0))%360)+360)%360;
 const l=prompt(L2('Όριο απόκλισης πριν το μπιπ (μοίρες):','Off-course limit before the beep (degrees):'),CHOLD?CHOLD.l:10);if(l==null)return;SND.unlock();CHOLD={c,l:Math.max(3,Math.min(45,Math.round(n0(l,10))))};S.set('chold',CHOLD);pCompass()}
function cBearing(){const m=CMODE==='C'&&COMP.hd!=null;const b=m?COMP.hd:plCog();if(b==null){alert(L2('Δεν υπάρχει ένδειξη πυξίδας ακόμα. Δώσε άδεια πυξίδας ή κινήσου για COG.','No compass reading yet. Allow compass access or get moving for COG.'));return}
 alert(L2('Σημάδεψε με την πάνω άκρη του κινητού τον στόχο και πάτα OK.','Aim the top edge of the phone at the object and press OK.'));const bb2=m?COMP.hd:plCog();(ANCB=ANCB||[]).push({t:Date.now(),b:bb2!=null?bb2:b,m});SND.beep(1200,80)}
