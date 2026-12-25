/* ===== Overland’s Habit · ▶ Πλοήγηση πάνω στη διαδρομή + ⏺ εγγραφή διαδρομής (Created by George Barbaris) =====
   Οθόνη οδήγησης: χάρτης μονοπατιών σε κλίση, γυρίζει με την πορεία, επόμενη στροφή, φωνή, χιλιόμετρα και ώρα άφιξης.
   Δουλεύει χωρίς internet αν έχει κατέβει η περιοχή (omap.js). Τρέχει μόνο όσο η εφαρμογή είναι ανοιχτή: καμία χρήση θέσης στο παρασκήνιο. */

/* ---------- ⏺ Εγγραφή ---------- */
const REC={on:false,t0:0,pts:[],km:0,own:false,n:0};
const rgSave=()=>OMDB.put('rec',{t0:REC.t0,pts:REC.pts}).catch(()=>{});
function rgAdd(p){if(!REC.on||!(p.acc<40))return;const P=REC.pts,l=P[P.length-1],d=l?dist({lat:l[0],lon:l[1]},p):0;if(l&&d<Math.max(6,p.acc*.4))return;
 P.push([+p.lat.toFixed(6),+p.lon.toFixed(6),ALT.v!=null?+(ALT.v+altOff()).toFixed(1):null]);REC.km+=d/1000;if(++REC.n%8===0)rgSave()}
{const _t=trkAdd;trkAdd=function(p){_t(p);rgAdd(p)}}
{const _g=togRec;togRec=function(){if(REC.on)return rgStop();_g()}}
function rgStart(){if(REC.on)return;Object.assign(REC,{on:true,t0:Date.now(),pts:[],km:0,n:0,own:!rec});LS.s('rcg',{t0:REC.t0,own:REC.own});rec=true;LS.s('rec',true);startGeo();wake(1);rgSave();vib(60)}
/* μεταβολή ύψους με υστέρηση 5 m, για να μη μετράει ο θόρυβος του GPS */
function rgUp(P){let r=null,up=0,dn=0;for(const p of P){if(p[2]==null)continue;if(r==null){r=p[2];continue}const d=p[2]-r;if(d>=5){up+=d;r=p[2]}else if(d<=-5){dn-=d;r=p[2]}}return{up,dn}}
function rgOff(){REC.on=false;LS.s('rcg',null);if(REC.own){rec=false;LS.s('rec',false)}REC.pts=[];REC.km=0;OMDB.del(['rec']).catch(()=>{});if(!NV.on&&!keepOn&&!rec)wake(0)}
async function rgStop(){if(!REC.on)return;const P=REC.pts.slice();
 if(P.length<2){if(confirm(L2('Δεν γράφτηκε ακόμα διαδρομή. Να σταματήσει;','Nothing recorded yet. Stop?'))){rgOff();rgUI()}return}
 const d=new Date(REC.t0).toLocaleDateString(LOC,{day:'2-digit',month:'2-digit'}),n=prompt(L2('Όνομα διαδρομής:','Route name:'),L2('Εγγραφή','Track')+' '+d+' · '+f1(REC.km)+' km');
 if(n===null){if(confirm(L2('Να σβηστεί η εγγραφή χωρίς αποθήκευση; «Άκυρο» = συνεχίζει να γράφει.','Delete this track without saving? «Cancel» = keep recording.'))){rgOff();rgUI()}return}
 const u=rgUp(P),o={id:'r'+Date.now(),n:n.trim()||L2('Εγγραφή','Track')+' '+d,pts:simplify(P,6000),wps:[],km:REC.km,up:u.up,dn:u.dn,rec:{t0:REC.t0,t1:Date.now()},t:Date.now()};
 try{await DB.put('routes',o)}catch(e){return alert(L2('Δεν αποθηκεύτηκε. Έλεγξε τον χώρο στο κινητό. Η εγγραφή συνεχίζει.','Not saved. Check the free space on your phone. Recording continues.'))}
 rgOff();go('map/r/'+o.id)}
function rgTog(){if(REC.on)rgStop();else{rgStart();if(MP.map){mBarHome();mRouteBar();mToast('⏺ '+L2('Γράφω τη διαδρομή σου. Άφησε την οθόνη ανοιχτή· αν κλειδώσει το κινητό, σταματάει να γράφει.','Recording your route. Keep the screen on; if the phone locks, recording pauses.'))}}}
function rgUI(){if(MP.map){mBarHome();mRouteBar()}if(NV.on)nvUI();const b=$('#recb');if(b){b.className='btn '+(rec?'r':'');b.textContent=rec?L2('⏹ Σταμάτα καταγραφή','⏹ Stop recording'):L2('⏺ Κατέγραφε τη διαδρομή μου','⏺ Record my route')}}
{const _b=mRouteBar;mRouteBar=function(){_b();const b=$('#mrb');if(!b||!REC.on||MP.plan)return;b.innerHTML+=`<div style="display:inline-block;background:#1f1e1dee;border:1px solid var(--red);border-radius:12px;padding:5px 10px;font-size:.85em;margin-top:4px"><span style="color:#ff6b5e">⏺</span> <b>${f1(REC.km)} km</b></div>`}}
/* αν έκλεισε η εφαρμογή στη μέση, συνεχίζει από εκεί που ήταν */
{const o=LS.g('rcg',null);if(o){Object.assign(REC,{on:true,t0:o.t0,own:o.own});rec=true;OMDB.get('rec').then(x=>{if(x&&x.t0===o.t0){const N=REC.pts;REC.pts=x.pts.concat(N);REC.km=rStats(REC.pts).km}});startGeo();wake(1)}}

/* ---------- ▶ Οθόνη οδήγησης ---------- */
const NV={on:false,m:null,r:null,cum:null,i:0,done:0,off:0,offN:0,hd:null,fol:true,north:false,dz:0,said:{},iv:null,arr:false,busy:false,seq:0,t0:0};
const NVM={4:['🏁','φτάνεις στον προορισμό','you arrive'],9:['↗️','ελαφρά δεξιά','keep slightly right'],10:['➡️','στρίψε δεξιά','turn right'],11:['↘️','στρίψε κλειστά δεξιά','turn sharp right'],12:['↩️','κάνε αναστροφή','make a U-turn'],13:['↩️','κάνε αναστροφή','make a U-turn'],14:['↙️','στρίψε κλειστά αριστερά','turn sharp left'],15:['⬅️','στρίψε αριστερά','turn left'],16:['↖️','ελαφρά αριστερά','keep slightly left'],
 17:['⬆️','πήγαινε ευθεία στη ράμπα','go straight onto the ramp'],18:['↗️','ράμπα δεξιά','take the ramp on the right'],19:['↖️','ράμπα αριστερά','take the ramp on the left'],20:['↗️','έξοδος δεξιά','take the exit on the right'],21:['↖️','έξοδος αριστερά','take the exit on the left'],22:['⬆️','συνέχισε ευθεία','keep straight'],23:['↗️','κράτα δεξιά','keep right'],24:['↖️','κράτα αριστερά','keep left'],25:['⬆️','μπες στον δρόμο','merge'],26:['🔄','κυκλικός κόμβος','roundabout'],28:['⛴️','πλοίο','ferry'],37:['↗️','μπες στον δρόμο δεξιά','merge right'],38:['↖️','μπες στον δρόμο αριστερά','merge left']};
NVM[5]=NVM[6]=NVM[4];NVM[90]=['📍','περνάς από το σημείο','via point'];
const nvT=m=>{const x=NVM[m[1]];let t=L2(x[1],x[2]);if(m[1]===26&&m[3])t+=L2(`, ${m[3]}η έξοδος`,`, exit ${m[3]}`);if(m[1]===90)t+=' '+m[3];return t};
function nvSay(t){if(LS.g('nvq',0)||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=LANG==='en'?'en-GB':'el-GR';const v=speechSynthesis.getVoices().find(x=>x.lang.slice(0,2)===(LANG==='en'?'en':'el'));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
/* το iPhone θέλει την πρώτη φωνή μέσα στο ίδιο το πάτημα */
const nvPrime=()=>{try{if(!LS.g('nvq',0)){const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}}catch(e){}};
const nvDs=m=>m>=950?L2(`σε ${f1(m/1000)} χιλιόμετρα`,`in ${f1(m/1000)} kilometres`):L2(`σε ${Math.max(10,Math.round(m/(m<100?10:50))*(m<100?10:50))} μέτρα`,`in ${Math.max(10,Math.round(m/(m<100?10:50))*(m<100?10:50))} metres`);
/* ξεκινά από κουμπί: id διαδρομής ή null = χωρίς διαδρομή, μόνο χάρτης που γυρίζει */
function nvStart(id,rev){LS.s('nvr',id?{id,rev:rev?1:0}:null);if(id)LS.s('ract',id);nvSay(L2('Ξεκινάμε. Οδήγα με τα μάτια στον δρόμο.','Starting. Keep your eyes on the road.'));if(location.hash==='#map/go')nvPage();else go('map/go')}
function nvSet(r){const c=[0];for(let i=1;i<r.pts.length;i++)c.push(c[i-1]+dist({lat:r.pts[i-1][0],lon:r.pts[i-1][1]},{lat:r.pts[i][0],lon:r.pts[i][1]}));NV.r=r;NV.cum=c;NV.i=0;NV.done=0;NV.off=0;NV.offN=0;NV.said={};NV.arr=false;NV.lock=false;NV.nr=null;NV.s0=null;
 const T=c[c.length-1],k=r.man&&r.km>0?T/(r.km*1000):1;NV.man=(r.man||[]).filter(m=>NVM[m[1]]).map(m=>[m[0]*k,m[1],m[2],m[3]])}
async function nvPage(){T('▶ '+L2('Οδήγηση','Drive'));const s=++NV.seq,sel=LS.g('nvr',null);let r=null;if(sel){r=await DB.get('routes',sel.id).catch(()=>null);if(r&&sel.rev)r=Object.assign({},r,{pts:r.pts.slice().reverse(),man:null,plan:null})}
 if(s!==NV.seq||!/^#map\/go/.test(location.hash))return;mCss();
 M.innerHTML=`<style>#nvw{position:fixed;inset:0;z-index:40;background:#1f1e1d;--t:env(safe-area-inset-top);--b:env(safe-area-inset-bottom)}body.sa #nvw{--t:max(env(safe-area-inset-top),20px)}@media(orientation:portrait){body.sa #nvw{--t:max(env(safe-area-inset-top),54px)}}#nvm{position:absolute;inset:0}
 #nvt{position:absolute;left:calc(env(safe-area-inset-left) + 8px);right:calc(env(safe-area-inset-right) + 62px);top:calc(var(--t) + 8px);z-index:3;background:#1f5c43f5;color:#fff;border-radius:16px;padding:10px 12px;display:flex;gap:12px;align-items:center;box-shadow:0 4px 14px #000a}#nvt.off{background:#8e2a22f5}#nvt.pl{background:#1f1e1df2}#nvt .i{font-size:2.3em;line-height:1}#nvt b{font-size:1.55em;line-height:1.1;display:block}#nvt span{font-size:.95em;line-height:1.25}
 #nvc{position:absolute;right:calc(env(safe-area-inset-right) + 8px);top:calc(var(--t) + 8px);z-index:3;display:flex;flex-direction:column;gap:6px}
 #nvb{position:absolute;left:calc(env(safe-area-inset-left) + 8px);right:calc(env(safe-area-inset-right) + 8px);bottom:calc(var(--b) + 22px);z-index:3;background:#1f1e1df2;border:1px solid var(--line);border-radius:16px;padding:8px}
 .nvg{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;text-align:center}.nvg b{display:block;white-space:nowrap;font-size:1.35em;line-height:1.15;font-variant-numeric:tabular-nums}.nvg small{color:var(--mut);font-size:.68em}.nva{display:flex;gap:8px;margin-top:8px}.nva button{flex:1;border:0;border-radius:12px;padding:12px 4px;font-weight:800;font-size:.95em;background:var(--card);color:var(--tx)}
 #nvw .maplibregl-ctrl-bottom-right,#nvw .maplibregl-ctrl-bottom-left{bottom:var(--b)}#nvw .maplibregl-ctrl-attrib{font-size:9px}
 @media(orientation:landscape){#nvt{right:auto;width:44%}#nvb{right:auto;width:44%}}html.night body.mfull #nvw{filter:grayscale(1) sepia(1) saturate(12) hue-rotate(-50deg) brightness(.55)}</style>
 <div id="nvw"><div id="nvm"></div><div id="nvt" class="pl"></div><div id="nvc"><button class="hb" id="nvv" onclick="LS.s('nvq',LS.g('nvq',0)?0:1);if(LS.g('nvq',0))try{speechSynthesis.cancel()}catch(e){}nvUI()"></button><button class="hb" id="nvn" onclick="NV.north=!NV.north;NV.fol=true;nvCam();nvUI()"></button><button class="hb" onclick="nvZ(.7)" style="font-size:1.3em">+</button><button class="hb" onclick="nvZ(-.7)" style="font-size:1.3em">−</button><button class="hb" onclick="nvPin()" aria-label="${L2('Γρήγορο στίγμα','Quick pin')}">📌</button><button class="hb" id="nvx" onclick="nvBan()" style="display:none" aria-label="${L2('Κλειστός δρόμος','Road closed')}">⛔</button><button class="hb" id="nvf" onclick="NV.fol=true;nvCam();nvUI()" style="display:none;background:var(--org)" aria-label="${L2('Στη θέση μου','Back to my position')}">📍</button></div><div id="nvb"></div></div>`;
 document.body.classList.add('mfull');Object.assign(NV,{on:true,r:null,man:[],cum:null,fol:true,dz:0,hd:null,t0:Date.now(),d0:undefined,busy:false,msg:'',ask:'',arr:false,lock:false,nr:null,offN:0,done:0,tn:-1});if(r&&r.pts.length>1)nvSet(r);
 TS.push(()=>{NV.on=false;NV.seq++;clearInterval(NV.iv);NV.iv=null;document.body.classList.remove('mfull');if(NV.m){try{NV.m.remove()}catch(e){}NV.m=null}NV.mk=null;try{speechSynthesis.cancel()}catch(e){}});
 startGeo();wake(1);NV.iv=setInterval(nvTick,1000);nvUI();
 try{await omLoad();if(s!==NV.seq||!NV.on)return;const v=LS.g('mview',null),p0=pos?[pos.lon,pos.lat]:r?[r.pts[0][1],r.pts[0][0]]:v?[v.lon,v.lat]:[22.6,38.6];
  const m=NV.m=new maplibregl.Map({container:'nvm',style:omStyle(),center:p0,zoom:pos||r?15.5:8,pitch:50,maxPitch:60,maxZoom:18,fadeDuration:0,attributionControl:{compact:false},localIdeographFontFamily:false});
  m.on('styleimagemissing',e=>omImg(m,e.id));m.on('error',e=>{omErr=String(e.error&&e.error.message||e)});m.on('dragstart',()=>{NV.fol=false;nvUI()});
  m.on('load',()=>{if(NV.m!==m)return;m.addSource('rt',{type:'geojson',data:nvLine()});m.addSource('tk',{type:'geojson',data:nvTrk()});
   const ln=(id,src,c,w,o)=>m.addLayer({id,type:'line',source:src,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':c,'line-width':['interpolate',['linear'],['zoom'],10,w*.5,16,w],'line-opacity':o}});ln('rt0','rt','#141312',13,.65);ln('rt1','rt','#e0662f',8,1);ln('tk1','tk','#e8b86d',5,.95);
   if(r){const e=r.pts[r.pts.length-1],d=document.createElement('div');d.textContent='🏁';d.style.fontSize='30px';new maplibregl.Marker({element:d,anchor:'bottom'}).setLngLat([e[1],e[0]]).addTo(m);NV.fl=1}nvCam(1)})}
 catch(e){NV.msg='⚠️ '+L2('Ο χάρτης δεν άνοιξε σε αυτό το κινητό. Οι οδηγίες συνεχίζουν.','The map did not open on this phone. Guidance continues.');nvUI()}}
const nvGJ=P=>({type:'Feature',properties:{},geometry:{type:'LineString',coordinates:P.length>1?P:[[0,0],[0,0]]}});
const nvLine=()=>nvGJ(NV.r?NV.r.pts.map(p=>[p[1],p[0]]):[]),nvTrk=()=>nvGJ(REC.on?REC.pts.map(p=>[p[1],p[0]]):[]);
function nvZ(d){NV.dz=Math.max(-4,Math.min(2.5,NV.dz+d));if(NV.fol)nvCam();else if(NV.m)NV.m.zoomTo(NV.m.getZoom()+d)}
function nvCam(now){const m=NV.m;if(!m||!pos||!NV.fol)return;const v=(pos.spd||0)*3.6,z=(v<25?16.4:v<60?15.6:14.6)+NV.dz,h=m.getContainer().clientHeight,o={center:[pos.lon,pos.lat],bearing:NV.north?0:(NV.hd||0),pitch:NV.north?0:50,zoom:z,padding:{top:NV.north?0:Math.round(h*.34),bottom:0,left:innerWidth>innerHeight?Math.round(innerWidth*.4):0,right:0}};now?m.jumpTo(o):m.easeTo(Object.assign(o,{duration:950,easing:t=>t}))}
/* θέση πάνω στη γραμμή: πρώτα κοντά στο προηγούμενο σημείο, ώστε σε διαδρομή που γυρίζει από τα ίδια να μην πηδάει */
function nvNear(a,b){let bd=1e12,bi=1,bu=0;const P=NV.r.pts,ky=111320,kx=ky*Math.cos(pos.lat*Math.PI/180),px=pos.lon*kx,py=pos.lat*ky;for(let i=Math.max(1,a);i<Math.min(P.length,b);i++){const ax=P[i-1][1]*kx,ay=P[i-1][0]*ky,dx=P[i][1]*kx-ax,dy=P[i][0]*ky-ay,l=dx*dx+dy*dy,u=l?Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/l)):0,d=Math.hypot(px-ax-u*dx,py-ay-u*dy);if(d<bd){bd=d;bi=i;bu=u}}return{d:bd,i:bi,u:bu}}
function nvPos(){const lim=Math.max(50,(pos.acc||0)*1.5);let q=null;if(NV.lock){let j=NV.i;while(j<NV.cum.length-1&&NV.cum[j]<NV.done+600)j++;q=nvNear(NV.i-3,j+2);if(q.d>lim)q=null}
 /* πρώτο κλείδωμα κοντά στην αρχή: σε κυκλική διαδρομή αρχή και τέλος είναι το ίδιο σημείο */
 if(!q&&NV.s0==null&&dist({lat:NV.r.pts[0][0],lon:NV.r.pts[0][1]},pos)<=lim){let j=1;while(j<NV.cum.length-1&&NV.cum[j]<200)j++;q=nvNear(1,j+1);if(q.d>lim)q=null}
 if(!q)q=nvNear(1,1e9);NV.off=q.d;if(q.d<=lim){NV.lock=true;NV.i=q.i;NV.done=NV.cum[q.i-1]+q.u*(NV.cum[q.i]-NV.cum[q.i-1]);NV.offN=0;if(NV.s0==null)NV.s0=NV.done}else NV.offN++;NV.nr=q}
function nvTick(){if(!NV.on)return;const m=NV.m;if(pos){
  if(pos.hd!=null&&!isNaN(pos.hd)&&(pos.spd||0)>.8)NV.hd=pos.hd;
  if(NV.r&&!NV.arr){nvPos();if(NV.hd==null&&NV.lock){const a=NV.r.pts[NV.i-1],b=NV.r.pts[NV.i];NV.hd=brg({lat:a[0],lon:a[1]},{lat:b[0],lon:b[1]})}nvVoice()}
  if(m){if(!NV.mk){const d=document.createElement('div');d.innerHTML='<svg width="46" height="46" viewBox="0 0 46 46"><circle cx="23" cy="23" r="21" fill="#fff" fill-opacity=".9"/><path d="M23 5 L36 37 L23 30 L10 37 Z" fill="#2f7fb0" stroke="#174a69" stroke-width="1.5"/></svg>';NV.mk=new maplibregl.Marker({element:d,rotationAlignment:'map',pitchAlignment:'map'}).setLngLat([pos.lon,pos.lat]).addTo(m);nvCam(1)}
   NV.mk.setLngLat([pos.lon,pos.lat]).setRotation(NV.hd||0);nvCam();if(REC.on&&REC.pts.length!==NV.tn){NV.tn=REC.pts.length;const s=m.getSource('tk');if(s)s.setData(nvTrk())}}}
 nvUI()}
const nvNext=()=>NV.man.find(x=>x[0]>NV.done+8);
function nvVoice(){const T=NV.cum[NV.cum.length-1],left=T-NV.done,v=pos.spd||0;
 if(NV.lock&&left<35&&NV.done-NV.s0>Math.min(100,T*.3)){NV.arr=true;vib([80,60,80]);nvSay(L2('Έφτασες.','You have arrived.'));return}
 if(NV.offN===5){vib([200,80,200]);nvSay(NV.lock?L2('Είσαι εκτός διαδρομής.','You are off the route.'):L2('Πήγαινε προς τη γραμμή της διαδρομής.','Head towards the route line.'));return}
 if(NV.offN||!NV.lock)return;const n=nvNext();if(!n)return;const d=n[0]-NV.done,k=Math.round(n[0]),near=Math.max(35,v*5),far=Math.max(250,v*20);
 if(d<=near&&NV.said[k]!==2&&NVM[n[1]]!==NVM[4]){NV.said[k]=2;const t=nvT(n);nvSay(t[0].toUpperCase()+t.slice(1)+'.')}
 else if(d<=far&&d>near*1.6&&!NV.said[k]){NV.said[k]=1;nvSay(nvDs(d)+', '+nvT(n)+(n[2]&&LANG!=='en'&&/[Α-Ωα-ω]/.test(n[2])||n[2]&&LANG==='en'&&!/[Α-Ωα-ω]/.test(n[2])?L2(' προς ',' onto ')+n[2]:'')+'.')}}
function nvUI(){const t=$('#nvt'),b=$('#nvb');if(!t||!b)return;if(NV.r&&!NV.nr&&pos)nvPos();const old=!pos||Date.now()-(pos.t||0)>((pos.spd||0)>1?15000:300000),R=NV.r;let c='pl',h='';
 if(old)h=`<div class="i">📡</div><span>${L2('Περιμένω GPS… Βγες σε ανοιχτό χώρο.','Waiting for GPS… Get into the open.')}</span>`;
 else if(NV.arr)h=`<div class="i">🏁</div><span><b>${L2('Έφτασες','You have arrived')}</b></span>`;
 else if(!R)h=`<div class="i">🚙</div><span>${REC.on?L2('Ελεύθερη οδήγηση, γράφω τη διαδρομή.','Free driving, recording your route.'):L2('Ελεύθερη οδήγηση. Πάτα ⏺ για να γράψεις τη διαδρομή.','Free driving. Tap ⏺ to record your route.')}</span>`;
 else if(NV.offN>=5||!NV.lock){c='off';const q=NV.nr,P=R.pts,a=P[q.i-1],e=P[q.i],o={lat:a[0]+(e[0]-a[0])*q.u,lon:a[1]+(e[1]-a[1])*q.u},w=((brg(pos,o)-(NV.north?0:NV.hd||0))+360)%360;
  h=`<div class="i" style="transform:rotate(${Math.round(w)}deg)">⬆️</div><span style="flex:1"><b>${fmD(NV.off)}</b>${L2('ως τη γραμμή της διαδρομής','to the route line')}</span>${R.plan?`<button class="hb" onclick="nvRe()">${NV.busy?'⏳':'↻ '+L2('Νέα','Re-route')}</button>`:''}`}
 else{const n=nvNext();if(n){c='';h=`<div class="i">${NVM[n[1]][0]}</div><span><b>${fmD(Math.max(0,n[0]-NV.done))}</b>${nvT(n)}${n[2]?' · <span class="notr" data-nt>'+esc(n[2])+'</span>':''}</span>`}else{c='';h=`<div class="i">⬆️</div><span><b>${fmD(NV.cum[NV.cum.length-1]-NV.done)}</b>${L2('ακολούθησε τη γραμμή','follow the line')}</span>`}}
 if(NV.msg)h+=`<span style="font-size:.75em">${NV.msg}</span>`;t.className=c;if(t._h!==h)t.innerHTML=t._h=h;
 let l='—',eta='—';if(R){const T=NV.cum[NV.cum.length-1],x=NV.arr?0:T-NV.done;l=fmD(x).replace(/ (k?m)$/,'<small> $1</small>');const mv=(NV.done-(NV.d0??(NV.d0=NV.done))),el=(Date.now()-NV.t0)/1000,sec=R.plan&&R.plan.sec?R.plan.sec*x/T:mv>800&&el>120?x/(mv/el):null;if(sec!=null&&NV.lock)eta=new Date(Date.now()+sec*1000).toLocaleTimeString(LOC,{hour:'2-digit',minute:'2-digit',hourCycle:'h23'})}
 else if(REC.on){l=f1(REC.km)+' km'}
 b.innerHTML=`<div class="nvg"><div><b>${old||pos.spd==null?'—':Math.round(pos.spd*3.6)}</b><small>km/h</small></div><div><b>${l}</b><small>${R?L2('μένουν','left'):L2('γράφτηκαν','recorded')}</small></div><div><b>${R?eta:NV.hd==null?'—':card(NV.hd)}</b><small>${R?L2('άφιξη','arrival'):L2('πορεία','heading')}</small></div><div><b>${ALT.v==null?'—':f0(ALT.v+altOff())}</b><small>m ${L2('ύψος','altitude')}</small></div></div>
 ${NV.ask==='pin'?`<div class="nva">${['water','obst','wild','view','other'].map(c=>`<button style="font-size:1.4em;padding:9px 0" onclick="nvPin('${c}')" aria-label="${c}">${SPC.find(x=>x[0]===c)[1]}</button>`).join('')}</div>`:NV.ask==='ban'?`<div style="margin-top:8px;text-align:center;font-weight:700">${L2('Κλειστός δρόμος μπροστά;','Road closed ahead?')}</div><div class="nva"><button onclick="nvBan(1)" style="background:#8e2a22;color:#fff">⛔ ${L2('Ναι, βρες άλλον','Yes, find another')}</button><button onclick="nvBan()">${L2('Όχι','No')}</button></div>`:''}
 <div class="nva"><button onclick="rgTog();nvUI()" style="${REC.on?'background:#8e2a22;color:#fff':''}">${REC.on?'⏹ '+f1(REC.km)+' km':'⏺ '+L2('Γράψε διαδρομή','Record')}</button><button onclick="nvEnd()" style="background:var(--org);color:#1f1e1d">✖ ${L2('Τέλος οδήγησης','End')}</button></div>`;
 $('#nvv').textContent=LS.g('nvq',0)?'🔇':'🔊';$('#nvn').textContent=NV.north?'🔼':'🧭';$('#nvn').title=NV.north?L2('Βορράς πάνω','North up'):L2('Πορεία πάνω','Heading up');$('#nvx').style.display=R&&R.plan&&NV.lock&&!NV.arr?'':'none';$('#nvf').style.display=NV.fol?'none':''}
function nvEnd(){go('map')}
/* νέος δρόμος από εδώ ως τον ίδιο προορισμό, μόνο όταν το ζητήσει ο οδηγός */
/* ⛔ κλειστός δρόμος μπροστά: αποκλείει το κομμάτι 60 m μπροστά (ως την επόμενη διασταύρωση) και ζητά άλλη διαδρομή */
function nvBan(y){if(!y){NV.ask=NV.ask==='ban'?'':'ban';return nvUI()}NV.ask='';if(!NV.r||!NV.r.plan||!NV.lock)return nvUI();const d=NV.done+60;let i=1;while(i<NV.cum.length-1&&NV.cum[i]<d)i++;const a=NV.r.pts[i-1],b=NV.r.pts[i],u=Math.max(0,Math.min(1,(d-NV.cum[i-1])/((NV.cum[i]-NV.cum[i-1])||1)));nvRe([{lat:+(a[0]+(b[0]-a[0])*u).toFixed(6),lon:+(a[1]+(b[1]-a[1])*u).toFixed(6)}])}
/* 📌 γρήγορο στίγμα χωρίς να κλείσει η πλοήγηση: μπαίνει στα «Δικά μου» */
async function nvPin(c){if(!c){NV.ask=NV.ask==='pin'?'':'pin';return nvUI()}NV.ask='';if(!pos){NV.msg=L2('Περιμένω GPS…','Waiting for GPS…');return nvUI()}const t=Date.now(),k=SPC.find(x=>x[0]===c);
 try{await DB.put('spots',{id:'s'+t,lat:+pos.lat.toFixed(6),lon:+pos.lon.toFixed(6),n:'',cat:c,acc:'2wd',r:0,note:'',t});vib(40);NV.msg='✅ '+k[1]+' '+L2('Μπήκε στα «Δικά μου».','Saved to «My places».')}catch(e){NV.msg=L2('Δεν αποθηκεύτηκε.','Not saved.')}nvUI();const m=NV.msg;setTimeout(()=>{if(NV.msg===m){NV.msg='';nvUI()}},4000)}
async function nvRe(ban){const r=NV.r;if(NV.busy||!r||!r.plan||!pos)return;if(navigator.onLine===false){NV.msg=L2('Χωρίς internet δεν βγαίνει νέος δρόμος.','No internet, no new route.');return nvUI()}
 NV.busy=true;NV.msg='';nvUI();const s=NV.seq,e=r.pts[r.pts.length-1],A={lat:pos.lat,lon:pos.lon},B={lat:e[0],lon:e[1]};RP.mode=r.plan.mode;RP.obj=r.plan.obj;const w=RP.last+RP_GAP-Date.now();if(w>0)await new Promise(ok=>setTimeout(ok,w));RP.last=Date.now();
 /* τα ενδιάμεσα σημεία που δεν έχει περάσει ακόμα μένουν στη νέα διαδρομή */
 const k=NV.cum[NV.cum.length-1]/(r.km*1000||1),V=(r.plan.via||[]).filter(v=>v.d*k>NV.done+30),X=(r.plan.ban||[]).concat(ban||[]).slice(-20);
 const ac=new AbortController(),to=setTimeout(()=>ac.abort(),RP_TMO),x=await rpCall(A,B,ac.signal,V,X).catch(()=>({err:L2('Δεν έφτασα στην υπηρεσία διαδρομών.','Could not reach the routing service.')}));clearTimeout(to);if(s!==NV.seq)return;NV.busy=false;
 if(x.res){nvSet(Object.assign({},r,{pts:x.res.pts.map(p=>[p[0],p[1],null]),surf:null,km:x.res.km,man:x.res.man,plan:Object.assign({},r.plan,{sec:x.res.sec,via:x.res.via,ban:X})}));NV.d0=0;NV.t0=Date.now();const l=NV.m&&NV.m.getSource('rt');if(l)l.setData(nvLine());nvSay(L2('Νέος δρόμος.','New route.'))}else NV.msg=x.err;nvUI()}
