/* ===== Overland’s Habit · 🚙 «Περνάει το δικό μου;» (Created by George Barbaris) =====
   Βάφει μια διαδρομή πράσινη / κίτρινη / κόκκινη για το όχημα του χρήστη και λέει το γιατί.
   Στοιχεία: είδος δρόμου (OpenStreetMap), ανάγλυφο (Terrain Tiles, και offline), όχημα από «Το όχημά μου», πρόγνωση (MET Norway) για το πιο ψηλό σημείο.
   Το όριο ανηφόρας είναι το μικρότερο από δύο: τι βγάζει το όχημα και τι κρατάνε οι ρόδες στο έδαφος (συντελεστές από το Off-Road Gradeability).
   Ο χάρτης δεν βλέπει σκαλιά, νεροφαγώματα, ποτάμια, μπάρες. Ποτέ δεν γράφουμε «ασφαλές». */
const FC=['#3f9e63','#f0c419','#d92b2b'],FT={c:null,open:false,sel:-1,busy:0,seq:0,msg:'',gen:null,w:new Map(),raw:new WeakMap()};
/* [πρόσφυση μ, αντίσταση κύλισης] ανά είδος δρόμου (0 άσφαλτος, 1 χαλίκι, 2 χώμα, 3 πολύ κακός) και κατάσταση */
const FMU={dry:[[.85,.01],[.55,.03],[.65,.04],[.6,.06]],wet:[[.55,.015],[.45,.04],[.4,.08],[.35,.09]],snow:[[.25,.03],[.25,.03],[.25,.04],[.2,.06]]};
const fitCond=()=>[['dry','☀️ '+L2('Στεγνά','Dry')],['wet','🌧️ '+L2('Βρεγμένα','Wet')],['snow','❄️ '+L2('Χιόνι','Snow')]];
/* όχημα: το κύριο, αλλιώς τυπικό 4x4 ή SUV αν το διαλέξει */
function fitVeh(){const v=veh();if(v)return{id:v.id,n:v.name||v.model||L2('Το όχημά μου','My vehicle'),clr:+v.clr||(v.awd?170:200),grd:+v.grd||(v.awd?18:28),low:!v.awd,lock:!!v.lock&&!/^\s*(όχι|οχι|no|κανένα|none|-)\s*$/i.test(v.lock),a:!v.clr||!v.grd||vEst(v,'clr')||vEst(v,'grd'),v};
 return FT.gen==='A'?{id:'gA',n:L2('Τυπικό SUV, χωρίς αργά','Typical SUV, no low range'),clr:170,grd:18,low:false,a:true}:FT.gen==='W'?{id:'gW',n:L2('Τυπικό 4x4 με αργά','Typical 4x4 with low range'),clr:200,grd:30,low:true,a:true}:null}
/* μέγιστη κλίση % που βγαίνει σε κάθε είδος δρόμου */
function fitLim(V,k,c){const[m,f]=FMU[c][k],q=k===3?(V.lock?.85:.65):V.lock?.88:V.low?.75:.7;return Math.max(4,Math.min(Math.tan(V.grd*Math.PI/180),m*q-f)*100)}

/* ---------- Μετρήσεις πάνω στη γραμμή ---------- */
async function fitRaw(r,ok){if(FT.raw.has(r))return FT.raw.get(r);const P=r.pts,C=[0];for(let i=1;i<P.length;i++)C.push(C[i-1]+dist({lat:P[i-1][0],lon:P[i-1][1]},{lat:P[i][0],lon:P[i][1]}));const T=C[C.length-1];if(T<200)return null;
 const n=Math.max(4,Math.min(1200,Math.round(T/60))),st=T/n,z=T>200000?10:T>90000?11:OM_DZ,w=Math.max(1,Math.round(180/st)),E=[],Q=[],X=[],R=[];let j=1;
 for(let i=0;i<=n;i++){const d=st*i;while(j<C.length-1&&C[j]<d)j++;const a=P[j-1],b=P[j],u=C[j]>C[j-1]?(d-C[j-1])/(C[j]-C[j-1]):0,la=a[0]+(b[0]-a[0])*u,lo=a[1]+(b[1]-a[1])*u;Q.push([la,lo]);E.push(await omEle(la,lo,z));if(i%40===0){FT.busy=Math.round(i/n*60)+1;fitUI();if(!ok())return null}}
 /* πόσο απότομη είναι η πλαγιά δίπλα στον δρόμο: ύψος 50 m δεξιά και αριστερά */
 for(let i=0;i<=n;i++){const a=Q[Math.max(0,i-1)],b=Q[Math.min(n,i+1)],kx=Math.cos(Q[i][0]*Math.PI/180),dy=b[0]-a[0],dx=(b[1]-a[1])*kx,l=Math.hypot(dx,dy)||1,s=50/111320,py=dx/l*s,px=-dy/l*s/kx;X.push(z===OM_DZ?Math.abs(await omEle(Q[i][0]+py,Q[i][1]+px,z)-await omEle(Q[i][0]-py,Q[i][1]-px,z)):0);if(i%40===0){FT.busy=60+Math.round(i/n*35);fitUI();if(!ok())return null}}
 const S=r.surf&&r.surf.length?r.surf:null,sc=S&&r.km>0?r.km*1000/T:1;let q=0;
 /* κλίση σε ~180 m. Σε πλαγιά, λίγα μέτρα λάθος στη θέση του δρόμου δίνουν ψεύτικη κλίση: το αφαιρούμε */
 for(let i=0;i<n;i++){const a=Math.max(0,Math.min(n-w,i-(w>>1))),m=Math.min(w,n),g=(E[a+m]-E[a])/(m*st)*100,er=X[i]*10/(m*st),d=(i+.5)*st*sc;while(S&&S[q+1]&&d>=S[q+1][0])q++;
  R.push([Math.sign(g)*Math.max(0,Math.abs(g)-er),S?S[q][1]:2,X[i]])}
 let hi=0;E.forEach((e,i)=>{if(e>E[hi])hi=i});const o={st,n,Q,R,T,un:!S,top:{lat:Q[hi][0],lon:Q[hi][1],alt:Math.round(E[hi])},rough:z!==OM_DZ};FT.raw.set(r,o);return o}

/* ---------- Κρίση ανά κομμάτι: 0 πράσινο · 1 κίτρινο · 2 κόκκινο, με λόγους ---------- */
function fitCalc(o,V,c){const L=[0,1,2,3].map(k=>fitLim(V,k,c)),J=[];
 for(const[g,k,x]of o.R){const W=[],a=Math.abs(g);let l=0;const up=(n,w)=>{if(n>l)l=n;W.push(w)};
  if(k===0){/* άσφαλτος: πάνω από 30% είναι σχεδόν πάντα σήραγγα ή γέφυρα στο ανάγλυφο */if(a<=30&&a>L[0]*.5)up(c==='snow'&&a>L[0]*.8?2:1,g>0?'up':'dn')}
  else if(a>L[k]*.5)up(a>L[k]*.8?2:1,g>0?'up':'dn');
  if(!V.low&&g<-14&&k>0)up(1,'brk');
  if(k===3)up(V.clr<190?2:1,V.clr<190?'clr':'bad');else if(k===2&&V.clr<170)up(1,'clr');
  if(c==='wet'&&k>=2)up(1,'mud');if(c==='snow')up(1,'snow');
  if(k>0&&x>=60)up(1,'drop');J.push([l,W])}
 /* μεμονωμένο κομμάτι κάτω των ~120 m: κρατάμε το χειρότερο των γειτόνων, να μη βγαίνει ψηφιδωτό */
 const G=[];for(let i=0;i<J.length;i++){const p=G[G.length-1];if(p&&p.l===J[i][0]){p.b=i+1;J[i][1].forEach(w=>p.w.add(w))}else G.push({l:J[i][0],a:i,b:i+1,w:new Set(J[i][1])})}
 for(let i=1;i<G.length-1;i++){const s=G[i];if((s.b-s.a)*o.st<120&&s.l<Math.min(G[i-1].l,G[i+1].l)){s.l=Math.min(G[i-1].l,G[i+1].l)}}
 const M=[];for(const s of G){const p=M[M.length-1];if(p&&p.l===s.l){p.b=s.b;s.w.forEach(w=>p.w.add(w))}else M.push(s)}
 for(const s of M){let g=0,h=0,k=0;for(let i=s.a;i<s.b;i++){const r=o.R[i];if(r[1]===0&&Math.abs(r[0])>30)continue;if(r[0]>g)g=r[0];if(r[0]<h)h=r[0];if(r[1]>k)k=r[1]}s.g=Math.round(g);s.h=Math.round(-h);s.k=k;s.d=s.a*o.st;s.m=(s.b-s.a)*o.st}
 const K=[0,0,0];M.forEach(s=>K[s.l]+=s.m/1000);return{M,K,L}}
const fitWhy=(s,V)=>{const W=s.w,A=[];
 if(W.has('up'))A.push('⛰️ '+L2(`ανηφόρα ≈ ${s.g}%`,`climb ≈ ${s.g}%`)+(V.low&&s.k>0&&s.g>12?L2(', με αργά',', in low range'):''));
 if(W.has('dn'))A.push('⤵️ '+L2(`κατηφόρα ≈ ${s.h}%`,`descent ≈ ${s.h}%`)+(V.low&&s.k>0&&s.h>12?L2(', με αργά και μικρή σχέση',', low range and a low gear'):''));
 if(W.has('brk'))A.push('🛑 '+L2('χωρίς αργά, τα φρένα ζεσταίνονται','no low range, brakes will heat up'));
 if(W.has('clr'))A.push('📏 '+L2(`χαμηλό για τέτοιο δρόμο (${V.clr} mm)`,`low for this kind of road (${V.clr} mm)`));
 if(W.has('bad'))A.push('🪨 '+L2('πολύ κακός δρόμος ή μονοπάτι','very rough road or path'));
 if(W.has('mud'))A.push('💧 '+L2('βρεγμένο χώμα, γλιστράει','wet dirt, slippery'));
 if(W.has('snow'))A.push('❄️ '+L2('χιόνι ή πάγος','snow or ice'));
 if(W.has('drop'))A.push('🧗 '+L2('απότομη πλαγιά δίπλα, ίσως στενός με γκρεμό','steep hillside, may be narrow with a drop'));
 return A.join(' · ')};

/* ---------- Πρόγνωση για το πιο ψηλό σημείο, μόνο όταν ζητηθεί ο έλεγχος ---------- */
async function fitWx(p){if(navigator.onLine===false)return null;const k=p.lat.toFixed(2)+','+p.lon.toFixed(2),h=FT.w.get(k);if(h&&Date.now()-h.t<2*3600000)return h;const ac=new AbortController(),to=setTimeout(()=>ac.abort(),12000);
 try{const r=await fetch(`${WF_URL}?lat=${p.lat.toFixed(2)}&lon=${p.lon.toFixed(2)}&altitude=${Math.max(-400,Math.min(8000,p.alt))}`,{signal:ac.signal,credentials:'omit'});if(!r.ok)return null;const S=wfParse(await r.json());if(!S)return null;const end=Date.now()+24*3600000;let mm=0,sn=false,q=0;for(const x of S){if(x[0]<q||x[0]>end)continue;q=x[0]+(x[8]||1)*3600000;mm+=x[6]||0;if(x[6]>0&&(/snow|sleet/.test(x[7])||x[1]<=0))sn=true}
  const o={t:Date.now(),mm:Math.round(mm*10)/10,sn};FT.w.set(k,o);return o}catch(e){return null}finally{clearTimeout(to)}}

/* ---------- Έλεγχος ----------
   FT.c = {r διαδρομή, id αποθηκευμένης ή null, V όχημα, c κατάσταση, o μετρήσεις, F αποτέλεσμα} */
async function fitGo(r,id,c){if(!r)return;const V=fitVeh(),s=++FT.seq,me=()=>s===FT.seq&&(id?location.hash==='#map/r/'+id:RP.on&&RP.res===r);FT.msg='';FT.open=false;FT.sel=-1;FT.c={r,id,V,c:c||null,F:null};if(!V)return fitUI();
 FT.busy=1;fitUI();let o=null;try{o=await fitRaw(r,me)}catch(e){FT.msg='📡 '+L2('Το ανάγλυφο θέλει internet ή κατεβασμένη περιοχή.','The terrain needs internet or a downloaded area.')}
 if(!me())return;if(!o){FT.busy=0;if(!FT.msg)FT.msg=L2('Πολύ μικρή διαδρομή για έλεγχο.','The route is too short to check.');return fitUI()}
 FT.busy=97;fitUI();const w=await fitWx(o.top);if(!me())return;FT.busy=0;
 Object.assign(FT.c,{o,w,c:c||(w&&w.mm>=3?w.sn?'snow':'wet':'dry'),auto:!c});fitSet()}
function fitSet(c){const f=FT.c;if(!f||!f.o)return;const first=!f.F;if(c){f.c=c;f.auto=false}FT.sel=-1;f.F=fitCalc(f.o,f.V,f.c);fitUI();if(!f.id&&RP.on){rpDraw();if(first)MP.map.fitBounds(L.latLngBounds(f.r.pts),{paddingTopLeft:[30,80],paddingBottomRight:[64,($('#mbar').offsetHeight||200)+20]})}}
function fitOff(){FT.seq++;FT.busy=0;FT.c=null;FT.msg='';if(RP.on){rpDraw();rpUI()}else{const b=$('#rfit');if(b)b.innerHTML=''}}
function fitGen(k){FT.gen=k;const f=FT.c;if(f)fitGo(f.r,f.id,f.c)}
const fitOn=r=>FT.c&&FT.c.r===r?FT.c:null;
/* η γραμμή με τα χρώματα του ελέγχου· με άσπρη τελεία τα κόκκινα, για όσους δεν ξεχωρίζουν τα χρώματα */
function fitLine(G,f){const Q=f.o.Q;f.F.M.forEach(s=>L.polyline(Q.slice(s.a,s.b+1),{color:FC[s.l],weight:s.l===2?7:5,dashArray:s.l===1?'10 5':null,lineCap:'butt',interactive:false}).addTo(G));
 f.F.M.forEach((s,i)=>{if(s.l<2)return;const m=Q[(s.a+s.b)>>1];L.marker(m,{icon:mapIcon('⚠️','#8e2a22',28),zIndexOffset:900}).on('click',e=>{L.DomEvent.stop(e);fitAt(i)}).addTo(G)})}
function fitAt(i){const f=FT.c,s=f&&f.F&&f.F.M[i];if(!s)return;const q=f.o.Q[(s.a+s.b)>>1];if(MP.map&&!f.id){FT.sel=i;FT.open=false;fitUI();const z=Math.max(14,MP.map.getZoom()),h=($('#mbar').offsetHeight||200)/2;MP.map.setView(MP.map.unproject(MP.map.project(q,z).add([0,h-40]),z),z)}else if(MP.map){MP.map.setView(q,Math.max(14,MP.map.getZoom()));mToast('⚠️ '+f1(s.d/1000)+' km: '+fitWhy(s,f.V))}else{LS.s('mfitat',{id:f.id,c:f.c,p:q});LS.s('ract',f.id);go('map')}}

/* ---------- Πίνακας ---------- */
const fitBtn=js=>`<button class="big" id="fitb" style="font-size:1em;background:#2f6f8f;color:#fff;margin:7px 0 0" onclick="${js}">🚙 ${L2('Περνάει το δικό μου;','Will mine make it?')}<small>${L2('χρώματα στη διαδρομή για το όχημά σου','the route in colours for your vehicle')}</small></button>`;
function fitH(f,small){const x=`<button class="hb" onclick="fitOff()" aria-label="${L2('Κλείσιμο','Close')}">✖</button>`,hd=t=>`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="min-width:0">🚙 ${t}</b>${x}</div>`;
 if(!f.V)return hd(L2('Περνάει το δικό μου;','Will mine make it?'))+`<div style="margin:6px 0">${L2('Δεν έχεις βάλει όχημα στο «Το όχημά μου». Δες το τώρα με ένα τυπικό:','You have not added a vehicle in “My vehicle”. Check now with a typical one:')}</div><div class="mg" style="grid-template-columns:1fr 1fr"><button onclick="fitGen('W')">${L2('4x4 με αργά','4x4, low range')}</button><button onclick="fitGen('A')">${L2('SUV χωρίς αργά','SUV, no low range')}</button></div>`;
 const nm=`<span class="notr" data-nt>${esc(f.V.n)}</span>`;if(FT.busy)return hd(nm)+`<div class="muted" style="margin-top:6px">⏳ ${L2('Κοιτάω δρόμο, κλίσεις και καιρό…','Checking road, slopes and weather…')} ${FT.busy}%</div>`;if(FT.msg||!f.F)return hd(nm)+`<div style="margin-top:6px">${FT.msg}</div>`;
 const{M,K}=f.F,R=M.map((s,i)=>[s,i]).filter(z=>z[0].l),N=l=>M.filter(s=>s.l===l).length,red=N(2),top=R.sort((a,b)=>b[0].l-a[0].l||Math.max(b[0].g,b[0].h)-Math.max(a[0].g,a[0].h)).slice(0,red>8?12:8).sort((a,b)=>a[0].d-b[0].d),n1=N(1);
 const row=(s,i)=>`<button class="row" style="margin:5px 0;padding:7px 10px;border-left:5px solid ${FC[s.l]}" onclick="fitAt(${i})"><span style="min-width:0"><b>${s.l===2?'🔴':'🟡'} ${L2('στα','at')} ${f1(s.d/1000)} km · ${s.m<950?f0(Math.max(100,Math.round(s.m/50)*50))+' m':f1(s.m/1000)+' km'}</b><small>${fitWhy(s,f.V)}</small></span></button>`,all=!small||FT.open;
 const v=red?['🔴',L2(red===1?'1 σημείο ίσως δεν βγαίνει με το δικό σου':red+' σημεία ίσως δεν βγαίνουν με το δικό σου',red===1?'1 spot may be too much for yours':red+' spots may be too much for yours')]:n1?['🟡',L2(n1===1?'Θέλει προσοχή σε 1 κομμάτι':'Θέλει προσοχή σε '+n1+' κομμάτια',n1===1?'1 section needs care':n1+' sections need care')]:['🟢',L2('Ο χάρτης δεν δείχνει δύσκολο σημείο','The map shows no difficult spot')];
 const u=f.V.v,dk=f.r.surf?rsKm(f.r.surf,f.r.km).slice(1).reduce((a,b)=>a+b,0):null,lt=u&&+u.cr&&dk!=null?((f.r.km-dk)*u.cr+dk*(+u.co||u.cr*1.4))/100:0;
 return hd(nm)+`<div style="font-size:1.1em;font-weight:800;margin:6px 0">${v[0]} ${v[1]}</div>${small&&M[FT.sel]?row(M[FT.sel],FT.sel):''}
 <div style="display:flex;height:9px;border-radius:5px;overflow:hidden">${K.map((k,i)=>k>0?`<i style="flex:${k.toFixed(3)};background:${FC[i]}"></i>`:'').join('')}</div><div style="font-size:.8em;display:flex;flex-wrap:wrap;gap:2px 10px;margin-top:3px">${K.map((k,i)=>k>=.05?`<span>${['🟢','🟡','🔴'][i]} ${f1(k)} km</span>`:'').join('')}</div>
 <div class="mg" style="grid-template-columns:repeat(3,1fr)">${fitCond().map(([c,t])=>`<button class="${f.c===c?'o':''}" onclick="fitSet('${c}')">${t}</button>`).join('')}</div>
 <div class="muted" style="font-size:.78em;margin-top:4px">${!all&&f.w?'':f.w?L2(`Πρόγνωση 24 ωρών στα ${f0(f.o.top.alt)} m: ${f.w.mm?f1(f.w.mm)+' mm '+(f.w.sn?'χιόνι ή χιονόνερο':'βροχή'):'χωρίς βροχή'}.`,`24-hour forecast at ${f0(f.o.top.alt)} m: ${f.w.mm?f1(f.w.mm)+' mm '+(f.w.sn?'snow or sleet':'rain'):'no rain'}.`)+' ':''}${!all?L2('Έβρεξε χθες; Πάτα «Βρεγμένα».','Rained yesterday? Tap “Wet”.')+(f.w&&f.w.mm?' '+L2(`Πρόγνωση: ${f1(f.w.mm)} mm ως αύριο.`,`Forecast: ${f1(f.w.mm)} mm by tomorrow.`):''):L2('Αν έβρεξε χθες, πάτα «Βρεγμένα»: η πρόγνωση δεν δείχνει το χθες.','If it rained yesterday, tap “Wet”: the forecast does not show the past.')}</div>
 ${small&&top.length?`<button class="btn" id="fitl" style="width:100%;margin-top:6px" onclick="FT.open=!FT.open;fitUI()">📋 ${FT.open?L2('Κρύψε τη λίστα','Hide the list'):L2('Πού και γιατί','Where and why')} ${FT.open?'▾':'▸'}</button>`:''}
 ${all&&top.length?`<div style="${small?'max-height:30vh;overflow:auto;':''}margin-top:6px">${top.map(([s,i])=>row(s,i)).join('')}${R.length>top.length?`<div class="muted" style="font-size:.8em;margin-top:4px">${L2(`και ${R.length-top.length} ακόμη στον χάρτη`,`and ${R.length-top.length} more on the map`)}</div>`:''}</div>`:''}
 ${lt?`<div style="margin-top:6px">⛽ ≈ ${f0(lt)} L${+u.tank?` ${L2('από τα','of the')} ${f0(u.tank)} L${lt>u.tank*.8?' · <b>⚠️ '+L2('βάλε καύσιμο πριν','fill up first')+'</b>':''}`:''}</div>`:''}
 <div class="muted" style="font-size:.75em;margin-top:6px">⚠️ ${!all?L2('Ο χάρτης δεν βλέπει σκαλιά, νεροφαγώματα, ποτάμια. Πράσινο δεν σημαίνει ασφαλές.','The map cannot see steps, washouts or rivers. Green does not mean safe.'):L2('Ο χάρτης δεν βλέπει σκαλιά, νεροφαγώματα, ποτάμια, μπάρες ή κοντές ράμπες. Το πράσινο δεν σημαίνει ασφαλές. Κατέβα και δες.','The map cannot see steps, washouts, rivers, gates or short ramps. Green does not mean safe. Get out and look.')}${f.o.un?' '+L2('Το είδος του δρόμου δεν είναι γνωστό, το μετράω σαν χώμα.','The road surface is unknown, so it counts as dirt.'):''}${f.o.rough?' '+L2('Μεγάλη διαδρομή: για πιο σωστό έλεγχο σπάσε τη σε κομμάτια.','Long route: split it into parts for a better check.'):''}${f.V.a?' '+L2('≈ Κάποια όρια του οχήματος είναι εκτίμηση.','≈ Some vehicle limits are estimates.'):''}</div>`}
function fitUI(){const f=FT.c;if(!f)return;if(f.id){mCss();const b=$('#rfit');if(b)b.innerHTML=`<div class="box">${fitH(f)}</div>${f.F?`<button class="btn" style="width:100%;margin-bottom:8px" onclick="LS.s('mfitat',{id:'${f.id}',c:'${f.c}'});LS.s('ract','${f.id}');LS.s('mfit',1);go('map')">🗺️ ${L2('Δείξε τα χρώματα στον χάρτη','Show the colours on the map')}</button>`:''}`}else if(RP.on)rpUI()}
/* αποθηκευμένη διαδρομή */
async function fitSaved(id){const r=await DB.get('routes',id).catch(()=>null);if(r)fitGo(r,id)}
