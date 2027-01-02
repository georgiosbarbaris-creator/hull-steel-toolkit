/* ===== Overland’s Habit · το κύριο όχημα και όλη η βάση μέσα στους υπολογιστές Pro =====
   · Το ενεργό όχημα από «Το όχημά μου» (ov_vehs, ov_vact) μπαίνει μόνο του σε κάθε υπολογιστή όταν αλλάξει.
   · Ό,τι αλλάζει ο χρήστης μέσα στον υπολογιστή μένει εκεί (δεν γράφουμε ποτέ στο κύριο όχημα).
   · Όλα τα οχήματα των vehicles3.js / vehicles4.js μπαίνουν στη λίστα. Ό,τι λείπει συμπληρώνεται από τυπικές τιμές και λέγεται καθαρά «≈».
   Θέλει πριν: crawl/data.js ή grade/data.js (VEH), προαιρετικά crawl/vehicles2.js (VEH2), vehicles3.js, vehicles4.js. */
const OH=(()=>{
 const g=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
 /* τυπικές τιμές ανά κατηγορία: απόβαρο, μετατρόχιο, ύψος, μεταξόνιο, λάστιχο, ροπή, στροφές, 1η, διαφορικό, αργά, όριο οροφής εν κινήσει, πίεση ετικέτας psi */
 const TYP={S:[1150,1.38,1.68,2350,'215/75R15',150,3500,3.65,4.6,1.9,30,26],C:[1700,1.42,1.9,2500,'235/75R15',240,2500,4,4.1,2.3,75,30],W:[2100,1.55,1.85,2750,'265/70R16',330,2000,4.1,3.9,2.5,75,33],
  P:[1950,1.54,1.8,3100,'265/70R16',380,2000,4.2,3.9,2.6,75,33],F:[2500,1.7,1.95,3400,'275/65R18',520,3500,4.2,3.73,2.7,75,36],X:[2150,1.62,1.78,2850,'255/60R18',450,2500,4.2,3.6,2.6,75,35],
  R:[2300,1.65,1.9,2950,'285/70R17',500,3000,4.4,4.1,2.8,75,35],H:[3500,1.75,2.4,3000,'335/80R20',500,1500,6,5.5,1.8,100,45],V:[2600,1.6,2.3,3200,'225/75R16',350,1800,4.8,4.3,1.6,100,50],
  A:[1700,1.59,1.66,2700,'235/60R18',300,2000,4.2,3.9,1,75,35],B:[1350,1.52,1.58,2550,'215/60R17',210,2500,4,4.2,1,50,34],E:[1650,1.56,1.45,2750,'225/50R17',350,2000,4.2,3.4,1,75,36],
  G:[1700,1.56,1.52,2780,'225/55R18',350,2000,4.2,3.5,1,75,36],Z:[2200,1.63,1.65,2850,'235/55R19',550,3000,1,10,1,75,40],L:[1850,1.62,1.78,3100,'245/60R18',370,2500,4.3,3.6,1,75,35],N:[2100,1.63,1.95,3100,'215/65R16',370,1800,4.2,3.9,1,100,42]};
 const rows=typeof VEH3!=='undefined'?VEH3:[],CL=typeof VEHCLS!=='undefined'?VEHCLS:{};
 const idOf=r=>'x'+(r[0]+r[1]+r[2]).toLowerCase().replace(/[^a-z0-9]+/g,'-'),nameOf=r=>r[0]+' '+r[1]+(r[2]?' ('+r[2].replace(/-$/,'–')+')':'');
 const mmOf=s=>{const m=String(s||'').match(/(\d{3})\s*\/\s*(\d{2,3})\s*Z?R?F?\s*(\d{2}(?:\.\d)?)/i);if(m)return +m[3]*25.4+2*m[1]*m[2]/100;const i=String(s||'').match(/^\s*(\d{2}(?:\.\d+)?)\s*[x×]/i);return i?i[1]*25.4:0};
 const STD='185/75R16 195/80R15 205/70R15 215/75R15 215/70R16 225/70R16 235/75R15 235/70R16 245/70R16 255/70R16 265/70R16 265/65R17 265/70R17 265/60R18 275/65R18 285/70R17 285/75R16 235/85R16 255/85R16 315/70R17 335/80R20'.split(' '),near=mm=>STD.reduce((b,s)=>Math.abs(mmOf(s)-mm)<Math.abs(mmOf(b)-mm)?s:b);
 const R3=x=>Math.round(x*1000)/1000;

 /* σχέσεις και ροπή: ψάχνουμε το ίδιο όχημα στη λίστα με πηγή του Crawl / Gradeability */
 const SRC=[...(typeof VEH2!=='undefined'?VEH2:[]).map(v=>({id:v.id,pk:v.pk,n:v.name,tq:v.tq,rpm:v.rpm,g1:v.g1,lo:v.lo,fd:v.fd,tyre:v.tyre,kg:v.kg})),...(typeof VEH!=='undefined'?VEH:[]).map(v=>({id:v.id,n:v.name,tq:v.tq,rpm:v.rpm,g1:v.ig,lo:v.ia,fd:v.iv,r:v.r,kg:v.gvw}))]
  .filter(v=>v.tq&&v.g1&&v.fd&&v.lo).map(v=>({...v,k:tok(v.n),y:yrs(v.n)}));
 function tok(s){return s.toLowerCase().replace(/\((1st|2nd|3rd|\dth)[^)]*\)/g,' ').replace(/(19|20)\d\d/g,' ').split(/[^a-z0-9.]+/).filter(x=>x&&x.length>1||/^\d$/.test(x)===false&&x.length>1)}
 function yrs(s){const m=s.match(/(19|20)\d\d/g);if(!m)return null;const open=/(19|20)\d\d\s*[-–]\s*(\)|$)/.test(s);return[+m[0],open?2100:m[1]?+m[1]:+m[0]]}
 const code=t=>/^(\d{2,3}|[a-z]{1,2}\d{1,3}|[a-z]{2})$/.test(t)&&!/^(td|di|hp|wd|kw|at|mt|cr)$/.test(t);
 /* ίδιο όνομα αλλά άλλος κινητήρας ή κιβώτιο: καλύτερα τυπικές τιμές με ≈ παρά λάθος στοιχεία */
 const NO=/^(Ford Ranger \(USA|Ford F-150 4x4|Jeep Cherokee Trailhawk \(2027|Jeep Wrangler 4xe|Land Rover Defender OCTA|Land Rover Discovery 1 3\.9|Mitsubishi Pajero (Mini|Evolution)|Suzuki Vitara AllGrip|Toyota 4Runner|Toyota Hilux 3\.0 D-4D|Toyota Land Cruiser (76 wagon 2|79 double|80 4\.2 D|80 4\.5|Prado 70|60 \(FJ|70\/71)|Mazda BT-50 \(2nd|Daihatsu Terios 4WD \(1st)/,JB43=/^Suzuki Jimny JB43/;
 const lit=t=>/^\d\.\d$/.test(t);
 const memo={};
 function match(r){const id=idOf(r);if(id in memo)return memo[id];const nm=nameOf(r);if(NO.test(nm))return memo[id]=null;
  if(JB43.test(nm)){const j=SRC.find(c=>/JIMNY 1999/i.test(c.n));if(j)return memo[id]=j}
  const mk=tok(r[0]),mt=tok(r[1]),y=yrs(r[2]||''),low=!(CL[r[5]]||{}).awd,main=mt.find(t=>/^[a-z]/.test(t)&&t.length>2)||mt[0],codes=mt.filter(code),me=mt.filter(lit);let best=null,bs=0;
  SRC.forEach(c=>{if((c.lo>1.05)!==low||!main||!c.k.includes(main)||!mk.some(t=>c.k.includes(t)))return;
   if(y&&c.y&&(Math.min(y[1],c.y[1])-Math.max(y[0],c.y[0])<0))return;
   /* άλλος κυβισμός = άλλος κινητήρας: δεν δανειζόμαστε ροπή και σχέσεις */
   const ce=c.k.filter(lit);if(me.length&&ce.length&&!me.some(t=>ce.includes(t)))return;
   const cc=c.k.filter(code);if(codes.length&&!codes.some(t=>c.k.includes(t))&&(cc.length||!(y&&c.y)))return;
   let s=0;mt.forEach(t=>{if(c.k.includes(t))s+=code(t)||/\d/.test(t)?3:2});if(y&&c.y)s+=Math.min(y[1],c.y[1],2027)-Math.max(y[0],c.y[0])>=1?1:0;
   if(s>bs){bs=s;best=c}});
  return memo[id]=best}

 /* ένα όχημα της βάσης ή του χρήστη → όλα όσα χρειάζονται οι υπολογιστές, με λίστα est για ό,τι είναι εκτίμηση */
 function full(r,u){const c=r?r[5]:u&&u.awd?'A':'W',T=TYP[c]||TYP.W,K=CL[c]||{},q=r?r[3]:[],e=r&&r[6]||[],est=[];
  const uv=k=>u&&+u[k]>0?+u[k]:0,ue=k=>u&&u.est&&u.est.includes(k);
  const pick=(k,qi,ei,t)=>{const v=uv(k);if(v){if(ue(k))est.push(k);return v}if(+q[qi])return +q[qi];est.push(k);return ei!=null&&+e[ei]||t};
  const curb=pick('curb',1,0,uv('gvw')||+q[2]?Math.round((uv('gvw')||+q[2])*.78):T[0]),gvw=pick('gvw',2,null,Math.round(curb*(/[PLNVFH]/.test(c)?1.35:1.25)/10)*10);
  const o={cls:c,awd:K.awd?1:0,ev:K.ev?1:0,curb,gvw,track:pick('track',8,2,T[1]),h:pick('h',9,3,T[2]),wb:pick('wb',10,4,T[3]),clr:pick('clr',3,1,K.clr||200),app:pick('app',4,null,K.app||25),brk:pick('brk',5,null,K.brk||18),dep:pick('dep',6,null,K.dep||22),wade:pick('wade',7,null,K.wade||400),side:pick('side',11,null,K.side||25)};
  const m=r?match(r):null,sc=T[0]?curb/T[0]:1;
  o.from=m?m.n:'';o.srcId=m?m.id:'';o.pk=m?m.pk:'';o.tq=m?m.tq:Math.round(T[5]*sc/10)*10;o.rpm=m?m.rpm:String(T[6]);o.g1=m?m.g1:T[7];o.fd=m?m.fd:T[8];o.lo=uv('low')||(m?m.lo:+q[0]||T[9]);
  const mt=m&&(m.tyre||'');o.tyre=u&&u.tyre?u.tyre:mt||'';o.D=mmOf(o.tyre)||(m&&m.r?m.r*2000:0);if(!o.D){const y0=r?parseInt(r[2]):0;o.tyre=o.tyre||y0&&y0<2009&&{A:'215/65R16',B:'195/65R15',E:'205/55R16',G:'215/60R16'}[c]||T[4];o.D=mmOf(o.tyre)||mmOf(T[4]);est.push('tyre')}else if(!mmOf(o.tyre)){o.tyreD=1;o.tyre=near(o.D);est.push('tyre')}
  o.roof=uv('roof')||T[10];if(!uv('roof'))est.push('roof');o.pl=T[11];o.pf=uv('pf')*14.5038;o.pr=(uv('pr')||uv('pf'))*14.5038;o.winch=uv('winch');o.src=r&&r[4]||'';
  if(!m)est.push('gears');o.est=est;return o}
 const ALL=rows.map(r=>{let f;return{id:'o:'+idOf(r),mk:r[0],yr:r[2]||'',name:nameOf(r),awd:(CL[r[5]]||{}).awd?1:0,get f(){return f||(f=full(r))}}});

 function main(){const L=g('ov_vehs',[]);if(!Array.isArray(L)||!L.length)return null;const id=g('ov_vact',null),v=L.find(x=>x&&x.id===id)||L[0];if(!v)return null;
  const r=rows.find(x=>v.db&&idOf(x)===v.db)||rows.find(x=>nameOf(x)===v.model);const nm=v.name&&v.model&&v.name!==v.model?v.name+' · '+v.model:v.name||v.model||'';
  return{id:'main',main:1,name:nm,awd:v.awd?1:0,f:full(r,v),sig:JSON.stringify([v.id,v.model,v.curb,v.gvw,v.track,v.h,v.wb,v.roof,v.tyre,v.pf,v.pr,v.low,v.side,v.clr,v.app,v.dep,v.brk,v.wade,v.winch])}}
 const MAIN=main();
 /* true μόνο την πρώτη φορά μετά από αλλαγή του κύριου οχήματος, ώστε η τοπική αλλαγή να μένει */
 function changed(key){if(!MAIN||g(key+'_main',null)===MAIN.sig)return false;put(key+'_main',MAIN.sig);return true}

 const el=()=>document.documentElement.lang!=='en',esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const LBL={curb:['απόβαρο','kerb weight'],gvw:['μικτό βάρος','gross weight'],track:['μετατρόχιο','track width'],h:['ύψος','height'],wb:['μεταξόνιο','wheelbase'],tyre:['λάστιχο','tyre size'],roof:['όριο οροφής','roof limit'],gears:['ροπή και σχέσεις','torque and gear ratios'],side:['όριο πλαϊνής κλίσης','side-slope limit']};
 /* σημείωση για όσα από τα πεδία keys είναι εκτίμηση */
 function note(v,keys,en){if(!v||!v.f)return'';const L=(a,b)=>en?b:a,x=keys.filter(k=>v.f.est.includes(k));let t='';
  if(x.length)t+=`⚠️ ≈ ${L('Εκτίμηση, όχι στοιχείο κατασκευαστή','Estimate, not a manufacturer figure')}: <b>${x.map(k=>LBL[k][en?1:0]).join(', ')}</b>. ${L('Γράψε τα δικά σου από την άδεια ή το εγχειρίδιο.','Enter your own from the registration papers or the manual.')}`;
  if(keys.includes('gears')&&v.f.from)t+=(t?'<br>':'')+`⚙️ ${L('Ροπή και σχέσεις από','Torque and ratios from')}: <b>${esc(v.f.from)}</b>. ${L('Αν έχεις άλλον κινητήρα ή κιβώτιο, διάλεξέ το από τη λίστα.','If you have another engine or gearbox, pick it from the list.')}`;
  if(keys.includes('gears')&&v.f.ev)t+=(t?'<br>':'')+`🔌 ${L('Ηλεκτρικό: μία σχέση, χωρίς ρελαντί.','Electric: single ratio, no idle speed.')}`;
  return t}
 /* μπάρα πάνω από την επιλογή: ποιο είναι το κύριο και πώς το ξαναφέρνεις */
 function bar(cur,en){const L=(a,b)=>en?b:a,st='style="border:1px solid var(--line,#3d3935);border-radius:10px;padding:8px 10px;margin-bottom:10px;font-size:.86em;line-height:1.45"';
  if(!MAIN)return`<div ${st}>🚙 ${L('Διάλεξε όχημα στο «Το όχημά μου» της εφαρμογής και θα μπαίνει μόνο του σε όλους τους υπολογιστές.','Choose a vehicle in “My vehicle” in the app and it will go into every calculator by itself.')}</div>`;
  return`<div ${st}>🚙 ${L('Κύριο όχημα','Main vehicle')}: <b>${esc(MAIN.name)}</b><br>${cur==='main'?L('Ό,τι αλλάξεις εδώ μένει μόνο σε αυτόν τον υπολογιστή.','Anything you change here stays in this calculator only.'):`<button type="button" class="btn" style="margin-top:6px" onclick="ohUse()">↩️ ${L('Βάλε το κύριο όχημα','Use the main vehicle')}</button>`}</div>`}
 /* επιλογές λίστας: κύριο όχημα πάνω, όλη η βάση κάτω */
 const opt=(v,cur)=>`<option value="${v.id}"${v.id===cur?' selected':''}>${esc(v.name)}</option>`;
 const mainOpt=(cur,en)=>MAIN?`<optgroup label="🚙 ${en?'Main vehicle':'Κύριο όχημα'}">${opt(MAIN,cur)}</optgroup>`:'';
 function allOpt(cur,en){return[0,1].map(a=>{const L=ALL.filter(v=>v.awd===a);return L.length?`<optgroup label="${a?(en?'All vehicles, no low range':'Όλα τα οχήματα, χωρίς αργά'):(en?'All vehicles, with low range':'Όλα τα οχήματα, με αργά')} (${L.length})">${L.slice().sort((x,y)=>x.name.localeCompare(y.name)).map(v=>opt(v,cur)).join('')}</optgroup>`:''}).join('')}
 /* αναζήτηση: ξαναχτίζει τη λίστα (το iPhone δεν κρύβει <option>) · λέξεις και έτος */
 function search(inp,sel){if(!inp||!sel)return;const G=[...sel.children].map(n=>n.tagName==='OPTGROUP'?{l:n.label,o:[...n.children].map(x=>[x.value,x.textContent])}:{o:[[n.value,n.textContent]]}),cur=()=>sel.dataset.cur||sel.value;sel.dataset.cur=sel.value;
  inp.addEventListener('input',()=>{const w=inp.value.toLowerCase().split(/\s+/).filter(Boolean),hit=t=>{const s=t.toLowerCase(),y=yrs(t);return w.every(x=>s.includes(x)||(/^(19|20)\d\d$/.test(x)&&y&&+x>=y[0]&&+x<=y[1]))};let n=0;
   const h=G.map(q=>{const o=q.o.filter(x=>!w.length||hit(x[1]));if(w.length)n+=o.length;return o.length?(q.l?`<optgroup label="${esc(q.l)}">`:'')+o.map(x=>`<option value="${esc(x[0])}"${!w.length&&x[0]===cur()?' selected':''}>${esc(x[1])}</option>`).join('')+(q.l?'</optgroup>':''):''}).join('');
   sel.innerHTML=(w.length?`<option value="" disabled selected>${n?n+' '+(el()?'αποτελέσματα, διάλεξε…':'results, choose…'):(el()?'Δεν βρέθηκε':'Not found')}</option>`:'')+h})}
 const box=(en,id='q')=>`<input id="${id}" type="search" autocomplete="off" placeholder="🔎 ${en?'Search, e.g. Forester 2005':'Ψάξε, π.χ. Forester 2005'}" style="margin-bottom:8px">`;
 const find=id=>id==='main'?MAIN:ALL.find(v=>v.id===id);
 return{MAIN,ALL,find,changed,note,bar,mainOpt,allOpt,search,box,R3}})();
