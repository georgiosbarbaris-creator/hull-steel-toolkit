/* ===== Overland’s Habit · 🧭 Διαδρομή Α→Β πάνω στον χάρτη (Created by George Barbaris) =====
   Δύο σημεία, ο δρόμος ανάμεσά τους, αποθήκευση για offline. Θέλει internet μόνο για τον υπολογισμό.
   Υπηρεσία: Valhalla του FOSSGIS e.V. (δεδομένα OpenStreetMap), χωρίς κλειδί. Όροι χρήσης: έως 1 αίτημα το δευτερόλεπτο,
   φαίνεται η αναφορά και ο σύνδεσμος «διόρθωσε τον χάρτη». Φεύγουν μόνο τα σημεία που διάλεξες και η γραμμή της διαδρομής (για το είδος του δρόμου), και μόνο όταν ζητηθεί.
   Ενδιάμεσα σημεία: «Πέρνα από», έως RP_VMAX. Κάθε κομμάτι είναι ξεχωριστό leg, άρα ξέρουμε ακριβώς πού περνάει από κάθε σημείο.
   Αν δεν βρεθεί δρόμος, το λέμε. Ποτέ δεν τραβάμε ευθεία στη θέση του. */
const RP_URL='https://valhalla1.openstreetmap.de/route',RP_GAP=1100,RP_WAIT=600,RP_TMO=20000,RP_MAXP=50000,RP_FAR=1000,RP_VFAR=3000,RP_VMAX=12;
const RP={on:false,A:null,B:null,V:[],H:[],vs:-1,vt:0,sel:'A',mode:'dirt',obj:'fast',res:null,err:'',busy:false,seq:0,last:0,tm:null,ac:null,L:null,fit:false};

/* Encoded polyline (ακρίβεια 6) → [[lat,lon]…]. Σπασμένα δεδομένα = null */
function rpDecode(s){if(typeof s!=='string'||!s)return null;const P=[];let i=0,la=0,lo=0;
 const next=()=>{let r=0,m=1,b;do{if(i>=s.length||m>2**35)throw 0;b=s.charCodeAt(i++)-63;if(b<0||b>63)throw 0;r+=(b&31)*m;m*=32}while(b>=32);return r%2?-(r+1)/2:r/2};
 try{while(i<s.length){la+=next();lo+=next();const a=la/1e6,o=lo/1e6;if(Math.abs(a)>90||Math.abs(o)>180||P.length>=RP_MAXP)return null;P.push([a,o])}}catch(e){return null}
 return P.length>1?P:null}

/* ---------- Άνοιγμα / κλείσιμο ---------- */
const RP_MODES=['dirt','max','paved','foot'];
function rpOpen(B,A,V,o0){if(!MP.map)return;mAddOff();MP.card=null;MP.hiL.clearLayers();MP.follow=false;const fb=$('#mfol');if(fb)fb.style.background='';
 const o=o0||LS.g('rpo',null)||{};RP.V=(V||[]).map(v=>({lat:v.lat,lon:v.lon,n:v.n||''}));RP.vs=-1;RP.H=[];RP.find=false;RF.q='';RF.L=[];RF.msg='';RF.as=null;RP.mode=RP_MODES.includes(o.mode)?o.mode:'dirt';RP.obj=o.obj==='short'?'short':'fast';
 RP.on=true;MP.plan=true;RP.A=A||null;RP.B=B||null;RP.res=null;RP.err='';RP.fit=true;RP.sel=!RP.A?'A':'B';RP.more=false;if(!MP.full){mFull(1);MP.fauto=true}   // ο χάρτης πιάνει όλη την οθόνη όσο διαλέγεις Α και Β
 
 RP.L=L.layerGroup().addTo(MP.map);MP.rtL.remove();mRouteBar();rpDraw();rpUI();rpAsk()}
function rpStop(){clearTimeout(RP.tm);if(RP.ac)RP.ac.abort();RP.ac=null;RP.seq++;RP.busy=false;RP.on=false;MP.plan=false;RP.L=null}
function rpClose(){const l=RP.L;rpStop();if(MP.fauto)mFull(0);if(l)l.remove();if(MP.map){MP.rtL.addTo(MP.map);mBarHome();mRouteBar()}}
/* από την κάρτα στίγματος: από τη θέση μου ως εκεί */
function rpTo(lat,lon){rpOpen({lat,lon},pos?{lat:pos.lat,lon:pos.lon}:null)}

/* ---------- Σημεία ---------- */
function rpSet(lat,lon,k,n){k=k==null?RP.sel:k;const p={lat:+(+lat).toFixed(6),lon:+(+lon).toFixed(6),n:n?String(n).slice(0,60):''};
 if(typeof k==='number'){rpSnap();RP.V[k]=p;return rpNew()}if(k==='V')return rpAdd(p);rpSnap();RP[k]=p;RP.vs=-1;RP.sel=k==='A'?'B':(RP.A?'B':'A');rpNew()}
/* αναίρεση: κρατάμε τα σημεία πριν από κάθε αλλαγή */
const rpSnap=()=>{RP.H.push([RP.A,RP.B,RP.V.slice()]);if(RP.H.length>40)RP.H.shift()};
function rpUndo(){const h=RP.H.pop();if(!h)return;[RP.A,RP.B,RP.V]=h;RP.vs=-1;RP.sel=!RP.A?'A':!RP.B?'B':RP.sel==='V'?'V':'B';rpNew()}
/* σβήσιμο Α ή Β: αν υπάρχουν ενδιάμεσα, το διπλανό παίρνει τη θέση του */
function rpX(k){if(!RP[k])return;rpSnap();RP[k]=(k==='A'?RP.V.shift():RP.V.pop())||null;RP.vs=-1;if(!RP[k])RP.sel=k;rpNew()}
function rpClear(){rpSnap();RP.A=RP.B=null;RP.V=[];RP.vs=-1;RP.sel='A';rpNew()}
const rpNew=()=>{RP.res=null;RP.err='';rpDraw();rpUI();rpAsk()};
/* νέο ενδιάμεσο σημείο: μπαίνει εκεί που μακραίνει λιγότερο τη γραμμή. Η σειρά αλλάζει με ◀ ▶ */
function rpAdd(p){if(!RP.A||!RP.B)return;const now=Date.now();if(now-RP.vt<900&&RP.V.some(v=>dist(v,p)<15))return;/* παρατεταμένο πάτημα + κλικ = ένα σημείο */
 if(RP.V.length>=RP_VMAX)return mToast(L2(`Έως ${RP_VMAX} ενδιάμεσα σημεία. Κάν’ το δύο διαδρομές.`,`Up to ${RP_VMAX} via points. Split it into two routes.`));
 const S=[RP.A,...RP.V,RP.B];let bi=1,bd=1e12;for(let i=1;i<S.length;i++){const d=dist(S[i-1],p)+dist(p,S[i])-dist(S[i-1],S[i]);if(d<=bd){bd=d;bi=i}}
 RP.vt=now;rpSnap();RP.V.splice(bi-1,0,p);RP.vs=bi-1;vib(20);rpNew()}
function rpVia(){RP.sel=RP.sel==='V'?'B':'V';RP.vs=-1;rpDraw();rpUI()}
function rpDel(i){rpSnap();RP.V.splice(i,1);RP.vs=-1;rpNew()}
function rpMove(i,d){const j=i+d;if(j<0||j>=RP.V.length)return;rpSnap();[RP.V[i],RP.V[j]]=[RP.V[j],RP.V[i]];RP.vs=j;rpNew()}
function rpLoop(){if(!RP.A)return;rpSnap();RP.B={lat:RP.A.lat,lon:RP.A.lon};rpNew()}
function rpMe(){if(!pos){RP.err=L2('Περιμένω GPS…','Waiting for GPS…');return rpUI()}rpSet(pos.lat,pos.lon,'A');MP.map.panTo([pos.lat,pos.lon])}
function rpSwap(){rpSnap();[RP.A,RP.B]=[RP.B,RP.A];RP.V.reverse();RP.vs=-1;RP.res=null;rpDraw();rpUI();rpAsk()}
function rpOpt(k,v){RP[k]=v;LS.s('rpo',{mode:RP.mode,obj:RP.obj});RP.res=null;rpDraw();rpUI();rpAsk()}
const rpPin=(k,c)=>L.divIcon({className:'',html:`<div style="width:34px;height:34px;border-radius:50%;background:${c};border:3px solid #fff;color:#fff;font-weight:900;font-size:17px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px #000a">${k}</div>`,iconSize:[34,34],iconAnchor:[17,17]});
function rpDraw(){if(!RP.L||!MP.map)return;RP.L.clearLayers();
 if(RP.res){L.polyline(RP.res.pts,{color:'#141312',weight:9,opacity:.6,interactive:false}).addTo(RP.L);const f=fitOn(RP.res);if(f&&f.F)fitLine(RP.L,f);else rtLine(RP.L,RP.res.pts,RP.res.surf)}
 RP.V.forEach((p,i)=>L.marker([p.lat,p.lon],{icon:rpPin(i+1,RP.vs===i?'#e0662f':'#2f7fb0'),draggable:true,zIndexOffset:1100}).on('dragend',e=>{const q=e.target.getLatLng();RP.vs=i;rpSet(q.lat,q.lng,i)}).on('click',ev=>{L.DomEvent.stop(ev);rpSel(i)}).addTo(RP.L));
 [['A','#3f8f5f'],['B','#d9534f']].forEach(([k,c])=>{const p=RP[k];if(!p)return;L.marker([p.lat,p.lon],{icon:rpPin(k,c),draggable:true,zIndexOffset:1200}).on('dragend',e=>{const q=e.target.getLatLng();rpSet(q.lat,q.lng,k)}).on('click',ev=>{L.DomEvent.stop(ev);RP.sel=k;rpUI()}).addTo(RP.L)})}

/* ---------- Αίτημα ---------- */
function rpAsk(){clearTimeout(RP.tm);if(RP.ac)RP.ac.abort();RP.ac=null;const id=++RP.seq;RP.busy=false;if(!RP.on||!RP.A||!RP.B)return;
 if(!RP.V.length&&dist(RP.A,RP.B)<10){RP.err=L2('Τα δύο σημεία είναι σχεδόν στο ίδιο μέρος.','The two points are almost in the same place.');return rpUI()}
 if(navigator.onLine===false){RP.err=L2('Χωρίς internet δεν γίνεται υπολογισμός. Οι αποθηκευμένες διαδρομές δουλεύουν κανονικά.','No internet, so no calculation. Saved routes work as usual.');return rpUI()}
 RP.busy=true;RP.err='';rpUI();RP.tm=setTimeout(()=>rpGet(id),Math.max(RP_WAIT,RP.last+RP_GAP-Date.now()))}
/* «Πιο πολύ χώμα»: με μέγιστη ταχύτητα 10 η άσφαλτος χάνει το πλεονέκτημά της, οπότε κερδίζει ο χωματόδρομος. Ο χρόνος της υπηρεσίας τότε δεν ισχύει, τον βγάζουμε από το είδος του δρόμου */
function rpQuery(A,B,V,ban){const loc=(p,c)=>({lat:p.lat,lon:p.lon,search_cutoff:c||RP_FAR}),foot=RP.mode==='foot',c=foot?'pedestrian':'auto',au=foot?{use_tracks:1,max_hiking_difficulty:3}:RP.mode==='paved'?{exclude_unpaved:true}:RP.mode==='max'?{use_tracks:1,use_highways:0,top_speed:10}:{use_tracks:1};if(RP.obj==='short'&&RP.mode!=='max')au.shortest=true;
 return{...(ban&&ban.length?{exclude_locations:ban}:{}),locations:[loc(A),...(V||[]).map(v=>loc(v,RP_VFAR)),loc(B)],costing:c,costing_options:{[c]:au},directions_type:'maneuvers',units:'kilometers'}}
/* ένα αίτημα στην υπηρεσία → {res} ή {err}. Οι στροφές κρατιούνται ως [μέτρα από την αρχή, τύπος, δρόμος, έξοδος κόμβου] */
async function rpCall(A,B,signal,V,ban){V=V||[];const r=await fetch(RP_URL+'?json='+encodeURIComponent(JSON.stringify(rpQuery(A,B,V,ban))),{signal,credentials:'omit'});const j=await r.json().catch(()=>null);
 if(!r.ok)return{err:rpErr(r.status,j&&j.error_code)};const t=j&&j.trip,G=t&&t.legs&&t.legs.length===V.length+1?t.legs:null,D=G&&G.map(l=>rpDecode(l.shape)),s=t&&t.summary,g=D&&D.every(Boolean)?D.reduce((a,x)=>a.concat(a.length?x.slice(1):x),[]):null;
 if(!g||!s||!(s.length>0)||!(s.time>0))return{err:rpErr(0)};const e=(p,q)=>dist(p,{lat:q[0],lon:q[1]}),sa=e(A,g[0]),sb=e(B,g[g.length-1]);if(sa>RP_FAR*1.5||sb>RP_FAR*1.5)return{err:rpErr(400,171)};
 let d=0;const man=[],via=[];for(let i=0;i<G.length;i++){const last=i===G.length-1;for(const m of Array.isArray(G[i].maneuvers)?G[i].maneuvers:[]){if(!last&&m.type>=4&&m.type<=6)continue;man.push([Math.round(d),+m.type||0,Array.isArray(m.street_names)&&m.street_names.length?String(m.street_names[0]).slice(0,60):'',+m.roundabout_exit_count||0]);d+=(+m.length||0)*1000}
  if(!last){const v=V[i],n=v.no||i+1,q=D[i][D[i].length-1];via.push({lat:v.lat,lon:v.lon,n:v.n||'',no:n,d:Math.round(d),s:e(v,q)});man.push([Math.round(d),90,v.n||'',n])}}
 return{res:{pts:g,km:s.length,sec:RP.mode==='max'?0:s.time,sa,sb,man,via,sh:G.map(l=>l.shape),ferry:!!s.has_ferry,toll:!!s.has_toll}}}
async function rpGet(id){if(id!==RP.seq)return;const ac=RP.ac=new AbortController();let late=false;const to=setTimeout(()=>{late=true;ac.abort()},RP_TMO);RP.last=Date.now();let err='',res=null;
 try{const x=await rpCall(RP.A,RP.B,ac.signal,RP.V);err=x.err||'';res=x.res||null}
 catch(e){if(id!==RP.seq)return;err=late?L2('Η υπηρεσία άργησε να απαντήσει. Δοκίμασε ξανά.','The service took too long. Try again.'):L2('Δεν έφτασα στην υπηρεσία διαδρομών. Έλεγξε το σήμα.','Could not reach the routing service. Check your signal.')}
 finally{clearTimeout(to)}
 if(id!==RP.seq||!RP.on)return;RP.ac=null;RP.busy=false;RP.err=err;RP.res=res;rpDraw();rpUI();
 if(res&&RP.fit&&MP.map){RP.fit=false;MP.map.fitBounds(L.latLngBounds(res.pts),{paddingTopLeft:[30,70],paddingBottomRight:[60,($('#mbar').offsetHeight||200)+20]})}
 if(res){res.wait=true;const x=await rpSurf(res,()=>id===RP.seq&&RP.on);if(id!==RP.seq||!RP.on||RP.res!==res)return;res.wait=false;if(x){res.surf=x;if(RP.mode==='max')res.sec=rpSec(x,res.km)}rpDraw();rpUI()}}

/* ---------- Είδος δρόμου: 0 άσφαλτος/τσιμέντο · 1 χαλίκι ή πατημένο χώμα · 2 χώμα · 3 πολύ κακός ή μονοπάτι ----------
   Από το ίδιο το OpenStreetMap (surface, tracktype). Κρατιέται ως [μέτρα από την αρχή, είδος]. Ένα αίτημα ανά κομμάτι. */
const RS_C={paved_smooth:0,paved:0,paved_rough:0,compacted:1,gravel:1,dirt:2,path:3,impassable:3},RS=[['#7fa9c9',L2('άσφαλτος','paved'),45],['#e8c45a',L2('χαλίκι','gravel'),22],['#e0662f',L2('χώμα','dirt'),12],['#d92b2b',L2('πολύ κακός','very rough'),6]];
async function rpSurf(res,ok){const S=[],c=RP.mode==='foot'?'pedestrian':'auto';let d=0;try{for(const sh of res.sh){const w=RP.last+RP_GAP-Date.now();if(w>0)await new Promise(r=>setTimeout(r,w));if(!ok())return null;RP.last=Date.now();
  const ac=new AbortController(),to=setTimeout(()=>ac.abort(),RP_TMO);let j;try{const r=await fetch(RP_URL.replace(/route$/,'trace_attributes'),{method:'POST',signal:ac.signal,credentials:'omit',body:JSON.stringify({encoded_polyline:sh,shape_match:'edge_walk',costing:c,costing_options:{[c]:{use_tracks:1,max_hiking_difficulty:3}},units:'kilometers',filters:{attributes:['edge.surface','edge.length'],action:'include'}})});if(!r.ok)return null;j=await r.json()}finally{clearTimeout(to)}
  if(!j||!Array.isArray(j.edges))return null;for(const e of j.edges){const k=RS_C[e.surface]??2;if(!S.length||S[S.length-1][1]!==k)S.push([Math.round(d),k]);d+=(+e.length||0)*1000}}}catch(e){return null}
 return Math.abs(d/1000-res.km)<Math.max(.5,res.km*.05)?S:null}
const rsKm=(S,km)=>{const K=[0,0,0,0];S.forEach((s,i)=>K[s[1]]+=((i+1<S.length?S[i+1][0]:km*1000)-s[0])/1000);return K};
const rpSec=(S,km)=>Math.round(rsKm(S,km).reduce((a,k,i)=>a+k/RS[i][2]*3600,0));
const rsBar=(S,km)=>{const K=rsKm(S,km);return`<div style="display:flex;height:7px;border-radius:4px;overflow:hidden;margin:6px 0 3px">${K.map((k,i)=>k>0?`<i style="flex:${k.toFixed(3)};background:${RS[i][0]}"></i>`:'').join('')}</div><div style="font-size:.8em;display:flex;flex-wrap:wrap;gap:2px 10px">${K.map((k,i)=>k>=.05?`<span><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${RS[i][0]}"></i> ${RS[i][1]} ${f1(k)} km</span>`:'').join('')}</div>`};
/* η γραμμή με χρώμα ανά είδος δρόμου. Χωρίς στοιχεία = ένα χρώμα */
function rtLine(G,P,S){const ln=(p,c)=>L.polyline(p,{color:c,weight:5,interactive:false}).addTo(G);if(!S||!S.length)return ln(P,'#d97757');
 const C=[0];for(let i=1;i<P.length;i++)C.push(C[i-1]+dist({lat:P[i-1][0],lon:P[i-1][1]},{lat:P[i][0],lon:P[i][1]}));let j=0,seg=[P[0]];for(let i=1;i<P.length;i++){seg.push(P[i]);const n=S[j+1];if(n&&C[i]>=n[0]){ln(seg,RS[S[j][1]][0]);while(S[j+1]&&C[i]>=S[j+1][0])j++;seg=[P[i]]}}if(seg.length>1)ln(seg,RS[S[j][1]][0])}
function rpErr(st,c){if(st===429||st===503)return L2('Η υπηρεσία είναι φορτωμένη τώρα. Περίμενε ένα λεπτό και δοκίμασε ξανά.','The service is busy right now. Wait a minute and try again.');
 if(c===171&&RP.V.length)return L2('Κάποιο σημείο είναι πολύ μακριά από δρόμο που ξέρει ο χάρτης (Α, Β: 1 km, ενδιάμεσα: 3 km). Μετακίνησέ το.','A point is too far from any road the map knows (A, B: 1 km, via points: 3 km). Move it.');
 if(c===171)return L2('Κάποιο σημείο είναι πάνω από 1 km μακριά από δρόμο που ξέρει ο χάρτης. Μετακίνησέ το.','A point is more than 1 km from any road the map knows. Move it.');
 if(c===442||c===170)return RP.mode==='paved'?L2('Δεν βρέθηκε διαδρομή μόνο με άσφαλτο. Δοκίμασε «Άσφαλτος + χώμα».','No paved-only route found. Try «Paved + dirt».'):L2('Δεν βρέθηκε δρόμος ανάμεσα στα δύο σημεία.','No road found between the two points.');
 if(c===154)return L2('Πολύ μεγάλη απόσταση για την υπηρεσία. Σπάσε τη διαδρομή σε κομμάτια.','Too far for the service. Split the route into parts.');
 return L2('Δεν βγήκε διαδρομή. Δοκίμασε ξανά ή μετακίνησε ένα σημείο.','No route came back. Try again or move a point.')}

/* ---------- Πίνακας κάτω από τον χάρτη ---------- */
const rpTime=s=>{const m=Math.round(s/60),h=Math.floor(m/60);return h?`${h} ${L2('ώ','h')} ${m%60} ${L2('λ','min')}`:`${m} ${L2('λεπτά','min')}`};
function rpUI(){const b=$('#mbar');if(!b||!RP.on)return;if(RP.find)return rpFindUI(b);const r=RP.res,ft=r&&fitOn(r);if(ft){b.innerHTML=`<div class="msh" style="padding:8px 10px">${fitH(ft,1)}</div>`;return}const all=RP.A&&RP.B,
 pt=(k,c,t)=>`<div style="display:flex;gap:4px;min-width:0"><button id="rp${k}" style="flex:1;min-width:0;${RP.sel===k?'border:2px solid var(--org)':''}" onclick="rpSel('${k}')"><b style="color:${c}">${k}</b> ${RP[k]?(esc(RP[k].n)||RP[k].lat.toFixed(4)+', '+RP[k].lon.toFixed(4)):t}</button>${RP[k]?rpXb(k):''}</div>`,
 pill=(k,l,c,on,sel)=>`<span style="flex:0 0 auto;display:flex;border-radius:20px;overflow:hidden;background:${c};border:2px solid ${on?'#fff':'transparent'}"><button id="rp${k}" style="border:0;background:none;color:#fff;font-weight:900;font-size:1em;min-width:34px;height:36px;padding:0 2px 0 8px" onclick="${sel}">${l}</button><button id="rpx${k}" style="border:0;background:#0003;color:#fff;min-width:32px;height:36px;padding:0" onclick="${typeof k==='number'?`rpDel(${k})`:`rpX('${k}')`}" aria-label="${L2('Σβήσε το','Delete')} ${l}">✖</button></span>`,
 op=(k,v,t)=>`<button class="${RP[k]===v?'o':''}" onclick="rpOpt('${k}','${v}')">${t}</button>`;
 let m='';if(RP.busy)m='⏳ '+L2('Ψάχνω δρόμο…','Looking for a road…');else if(RP.err)m='⚠️ '+RP.err;
 else if(r){const far=[['A',r.sa],...r.via.map(v=>[v.no,v.s]),['B',r.sb]].filter(x=>x[1]>100);
  m=`<b style="font-size:1.25em">${f1(r.km)} km</b> · ${r.sec?'≈ '+rpTime(r.sec):r.wait?'⏳':''}${r.ferry?' · ⛴️ '+L2('έχει πλοίο','includes a ferry'):''}${r.toll?' · 💶 '+L2('έχει διόδια','has tolls'):''}${r.surf?rsBar(r.surf,r.km):r.wait?`<div class="muted" style="font-size:.8em">⏳ ${L2('Κοιτάω πού είναι χώμα…','Checking which parts are dirt…')}</div>`:''}${RP.mode==='foot'?`<div style="margin:3px 0;color:var(--yel);font-size:.85em">🥾 ${L2('Μόνο για πεζούς. Όχι με όχημα.','On foot only. Not for vehicles.')}</div>`:''}${far.length?`<div class="muted" style="font-size:.8em">${far.map(x=>x[0]+': '+fmD(x[1])).join(' · ')} ${L2('από τον πιο κοντινό δρόμο','from the nearest road')}</div>`:''}`}
 else m='👆 '+(RP.sel==='A'?L2('Πάτα στον χάρτη την αρχή (A)','Tap the start on the map (A)'):RP.sel==='B'?L2('Πάτα στον χάρτη τον προορισμό (B)','Tap the destination on the map (B)'):L2('Πάτα στον χάρτη από πού να περάσει','Tap where the route should go through'));
 const v=RP.V[RP.vs],hint=all&&!RP.busy?RP.sel==='V'?'👆 '+L2('Πάτα στον χάρτη από πού να περάσει','Tap where the route should go through'):v?'':'👆 '+L2(`Πάτημα στον χάρτη αλλάζει το ${RP.sel}`,`A tap on the map moves ${RP.sel}`):'';
 b.innerHTML=`<div class="msh" id="rpbox" style="padding:8px 10px"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px"><div id="rpm" style="flex:1;min-width:0;font-size:.95em">${m}</div>${RP.H.length?`<button class="hb" id="rpun" onclick="rpUndo()" aria-label="${L2('Αναίρεση','Undo')}">↩</button>`:''}<button class="hb" onclick="rpClose()" aria-label="${L2('Κλείσιμο','Close')}">✖</button></div>
 ${all?`<div style="display:flex;gap:6px;overflow-x:auto;margin-top:7px;align-items:center">${pill('A','A','#3f8f5f',RP.sel==='A',"rpSel('A')")}${RP.V.map((x,i)=>pill(i,i+1,RP.vs===i?'#e0662f':'#2f7fb0',RP.vs===i,`rpSel(${i})`)).join('')}${pill('B','B','#d9534f',RP.sel==='B',"rpSel('B')")}</div>${v?`<div class="mg" style="grid-template-columns:2fr 1fr 1fr"><span style="align-self:center;font-size:.85em"><b>${RP.vs+1}</b> ${esc(v.n)||L2('αλλαγή σειράς','change order')}</span><button ${RP.vs?'':'disabled style="opacity:.35"'} onclick="rpMove(${RP.vs},-1)" aria-label="${L2('Νωρίτερα','Earlier')}">◀</button><button ${RP.vs<RP.V.length-1?'':'disabled style="opacity:.35"'} onclick="rpMove(${RP.vs},1)" aria-label="${L2('Αργότερα','Later')}">▶</button></div>`:''}${hint?`<div class="muted" style="font-size:.78em;margin-top:4px">${hint}</div>`:''}`
 :`<div class="mg" style="grid-template-columns:1fr 1fr">${pt('A','#6fc48f',L2('αρχή','start'))}${pt('B','#ff8a7a',L2('προορισμός','destination'))}</div>`}
 <div class="mg" style="grid-template-columns:${all?'1fr 1fr 46px':'1fr 1fr'}">${all?`<button id="rpvb" class="${RP.sel==='V'?'o':''}" onclick="rpVia()">➕ ${L2('Πέρνα από…','Go through…')}</button><button id="rpmx" class="${RP.mode==='max'?'o':''}" onclick="rpOpt('mode',RP.mode==='max'?'dirt':'max')">⛰️ ${L2('Πιο πολύ χώμα','More dirt')}</button>`:`<button onclick="rpMe()">📍 A = ${L2('εδώ','here')}</button>`}<button id="rpfb" onclick="RP.find=true;rpUI()" aria-label="${L2('Αναζήτηση','Search')}">🔍${all?'':' '+L2('Αναζήτηση','Search')}</button></div>
 <div class="mg" style="grid-template-columns:${r?'1.5fr 1fr 46px':RP.err&&all?'1fr 1fr':'1fr'}">${r?`<button id="rpgo" onclick="nvPrime();rpSave(1)" style="background:#3f8f5f;border-color:#3f8f5f;color:#fff;font-size:1em">▶ ${L2('Έναρξη','Start')}</button><button id="rpsv" onclick="rpSave()">💾 ${L2('Αποθήκευση','Save')}</button>`:RP.err&&all?`<button class="o" onclick="rpAsk()">↻ ${L2('Ξανά','Retry')}</button>`:''}<button id="rpmo" onclick="RP.more=!RP.more;rpUI()" aria-label="${L2('Επιλογές','Options')}">⚙️${r?'':' '+(RP.more?L2('Λιγότερα','Less'):L2('Επιλογές','Options'))}</button></div>
 ${r&&!r.wait&&RP.mode!=='foot'?fitBtn('fitGo(RP.res)'):''}
 ${RP.more?`<div class="mg" style="grid-template-columns:1fr 1fr">${op('mode','dirt',L2('Άσφαλτος + χώμα','Paved + dirt'))}${op('mode','max',L2('Πιο πολύ χώμα','More dirt'))}${op('mode','paved',L2('Μόνο άσφαλτος','Paved only'))}${op('mode','foot','🥾 '+L2('Μονοπάτι, πεζός','Trail, on foot'))}${RP.mode==='max'?'':op('obj','fast',L2('Πιο γρήγορη','Fastest'))+op('obj','short',L2('Πιο κοντινή','Shortest'))}<button onclick="rpMe()">📍 A = ${L2('εδώ','here')}</button><button onclick="rpSwap()">⇅ ${L2('Ανάποδα','Reverse')}</button>${RP.A?`<button onclick="rpLoop()">🔁 ${L2('Κύκλος, γυρνάω στο A','Loop, back to A')}</button>`:''}${RP.A||RP.B?`<button onclick="rpClear()">🗑 ${L2('Σβήσε όλα τα σημεία','Clear all points')}</button>`:''}</div>`:''}
 <div class="muted" style="font-size:.68em;margin-top:5px">${r||RP.more?L2('Ο δρόμος μπορεί να είναι κλειστός, ιδιωτικός ή αδιάβατος.','The road may be closed, private or impassable.')+' '+(RP.more?L2('Χωρίς ζωντανή κίνηση. Το είδος του δρόμου είναι όπως το έγραψαν στο OpenStreetMap.','No live traffic. Road type is as recorded in OpenStreetMap.')+' ':''):''}© OpenStreetMap contributors · Valhalla / FOSSGIS · <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener" style="color:var(--yel)">${L2('διόρθωσε τον χάρτη','fix the map')}</a></div></div>`}
const rpXb=k=>`<button id="rpx${k}" style="flex:0 0 40px;padding:0" onclick="rpX('${k}')" aria-label="${L2('Σβήσε το','Delete')} ${k}">✖</button>`;
function rpSel(k){if(typeof k==='number'){RP.vs=RP.vs===k?-1:k;if(RP.vs>=0&&RP.sel!=='V')RP.sel='B'}else{RP.sel=k;RP.vs=-1}rpDraw();rpUI()}

/* ---------- 🔍 Αναζήτηση ----------
   Πρώτα τα δικά μου σημεία, συντεταγμένες και locator (χωρίς internet), μετά Nominatim του OpenStreetMap.
   Κανόνες της υπηρεσίας: μόνο όταν πατηθεί το κουμπί (όχι σε κάθε γράμμα), έως 1 αίτημα το δευτερόλεπτο, ό,τι βρέθηκε μένει στη μνήμη. */
const RF={q:'',as:null,L:[],msg:'',busy:false,last:0,C:new Map()},RF_URL='https://nominatim.openstreetmap.org/search';
const rfNorm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ς/g,'σ');
function rpFindUI(b){const as=RF.as=!RP.A?'A':!RP.B?'B':RF.as||'V',bt=(k,t)=>`<button class="${as===k?'o':''}" onclick="RF.as='${k}';RF.q=$('#rfq').value;rpUI()">${t}</button>`;
 b.innerHTML=`<div class="msh" style="padding:8px 10px"><form onsubmit="event.preventDefault();rfGo()" style="display:flex;gap:6px"><input id="rfq" type="search" enterkeyhint="search" autocomplete="off" style="flex:1;min-width:0;margin:0" placeholder="${L2('χωριό, καταφύγιο ή συντεταγμένες','village, hut or coordinates')}" value="${esc(RF.q)}"><button class="hb" style="background:var(--org);color:#1f1e1d" aria-label="${L2('Ψάξε','Search')}">🔍</button><button type="button" class="hb" onclick="RP.find=false;rpUI()" aria-label="${L2('Πίσω','Back')}">✖</button></form>
 ${RP.A&&RP.B?`<div class="mg">${bt('A',L2('σαν A','as A'))}${bt('V','➕ '+L2('ενδιάμεσο','via point'))}${bt('B',L2('σαν B','as B'))}</div>`:`<div class="muted" style="font-size:.85em;margin-top:6px">${as==='A'?L2('Θα μπει σαν αρχή (A)','It will be the start (A)'):L2('Θα μπει σαν προορισμός (B)','It will be the destination (B)')}</div>`}
 <div style="max-height:34vh;overflow:auto">${RF.L.map((x,i)=>`<button class="row" style="margin:6px 0 0;padding:8px 10px" onclick="rfPick(${i})"><span class="e">${x.e}</span><span style="min-width:0"><b class="notr" data-nt>${esc(x.n)}</b><small class="notr" data-nt>${esc(x.s||'')}${x.d!=null?' · '+fmD(x.d):''}</small></span></button>`).join('')}</div>
 ${RF.busy?`<div class="muted" style="margin-top:6px">⏳ ${L2('Ψάχνω…','Searching…')}</div>`:RF.msg?`<div class="muted" style="margin-top:6px">${RF.msg}</div>`:''}<div class="muted" style="font-size:.68em;margin-top:5px">© OpenStreetMap contributors · Nominatim</div></div>`;if(!RF.L.length&&!RF.busy)$('#rfq').focus()}
async function rfGo(){const q=RF.q=$('#rfq').value.trim();if(q.length<2||RF.busy)return;$('#rfq').blur();const c=MP.map.getCenter(),at={lat:c.lat,lon:c.lng},k=rfNorm(q),dd=x=>Object.assign(x,{d:dist(at,x)});let O=[];
 const p=hmPt(q);if(p)O.push(dd({lat:p.lat,lon:p.lon,n:p.n,e:'📍',s:L2('συντεταγμένες','coordinates')}));
 O.push(...MP.S.map(s=>({lat:s.lat,lon:s.lon,n:s.n||'',e:(SPC.find(x=>x[0]===s.cat)||SPC[8])[1],s:L2('δικό μου','mine')})),...LS.g('wps',[]).map(w=>({lat:w.lat,lon:w.lon,n:w.n,e:'⭐',s:L2('δικό μου','mine')})));O=O.filter(x=>x.e==='📍'||rfNorm(x.n).includes(k)).map(dd).slice(0,6);
 RF.L=O;RF.msg='';if(p)return rpUI();if(navigator.onLine===false){RF.msg=L2('Χωρίς internet ψάχνω μόνο στα δικά σου σημεία.','Without internet only your own places are searched.');return rpUI()}
 const key=LANG+k;let N=RF.C.get(key);if(!N){RF.busy=true;rpUI();const w=RF.last+1100-Date.now();if(w>0)await new Promise(r=>setTimeout(r,w));RF.last=Date.now();const ac=new AbortController(),to=setTimeout(()=>ac.abort(),15000);
  try{const B=MP.map.getBounds().pad(1.5),cl=(v,m)=>Math.max(-m,Math.min(m,v)).toFixed(3),r=await fetch(RF_URL+'?'+new URLSearchParams({q,format:'jsonv2',limit:'8','accept-language':LANG==='en'?'en':'el,en',viewbox:[cl(B.getWest(),180),cl(B.getNorth(),85),cl(B.getEast(),180),cl(B.getSouth(),85)].join(',')}),{signal:ac.signal,credentials:'omit'});if(!r.ok)throw 0;const j=await r.json();if(!Array.isArray(j))throw 0;
   N=j.filter(x=>isFinite(+x.lat)&&isFinite(+x.lon)&&x.lat!==''&&Math.abs(+x.lat)<=90&&Math.abs(+x.lon)<=180).map(x=>{const a=String(x.display_name||'').split(', ');return{lat:+x.lat,lon:+x.lon,n:String(x.name||a[0]).slice(0,60),s:a.slice(1,4).join(', '),e:/hut|shelter/.test(x.type)?'🛖':x.type==='camp_site'?'⛺':x.category==='natural'?'⛰️':x.category==='place'||x.category==='boundary'?'🏘️':'📍'}});RF.C.set(key,N)}
  catch(e){RF.msg=L2('Η αναζήτηση δεν απάντησε. Δοκίμασε ξανά σε λίγο.','The search did not answer. Try again shortly.')}finally{clearTimeout(to);RF.busy=false}if(!RP.on)return}
 if(N){RF.L=O.concat(N.map(x=>dd(Object.assign({},x))));if(!RF.L.length)RF.msg=L2('Δεν βρέθηκε. Γράψε μόνο το όνομα, π.χ. «Αθανάσιος Διάκος».','Not found. Type just the name.')}if(RP.find)rpUI()}
function rfPick(i){const x=RF.L[i];if(!x)return;const k=RF.as;RP.find=false;RF.q='';RF.L=[];RF.msg='';RF.as=null;RP.fit=true;if(!(RP.A&&RP.B)||k!=='V')MP.map.setView([x.lat,x.lon],Math.max(12,MP.map.getZoom()));rpSet(x.lat,x.lon,k,x.n)}

/* ---------- Αποθήκευση: ίδια λίστα με τα GPX, δουλεύει offline με «πόσο μένει» και «εκτός διαδρομής» ---------- */
async function rpSave(run){const r=RP.res;if(!r)return;const d=new Date().toLocaleDateString(LOC,{day:'2-digit',month:'2-digit'}),n0=(RP.A&&RP.B&&RP.A.n&&RP.B.n?RP.A.n+' → '+RP.B.n:L2('Διαδρομή','Route')+' '+d)+' · '+f0(r.km)+' km',n=run?n0:prompt(L2('Όνομα διαδρομής:','Route name:'),n0);if(n===null)return;
 const o={id:'r'+Date.now(),n:n.trim()||L2('Διαδρομή','Route')+' '+d,pts:simplify(r.pts.map(p=>[p[0],p[1],null]),6000),wps:r.via.map(v=>({lat:v.lat,lon:v.lon,n:v.n||L2('Σημείο','Point')+' '+v.no})),surf:r.surf||null,km:r.km,up:0,dn:0,man:r.man,plan:{src:'valhalla',sec:r.sec,mode:RP.mode,obj:RP.obj,via:r.via.map(v=>({lat:v.lat,lon:v.lon,n:v.n,no:v.no,d:v.d})),A:RP.A,B:RP.B},t:Date.now()};
 try{await DB.put('routes',o)}catch(e){return alert(L2('Δεν αποθηκεύτηκε. Έλεγξε τον χώρο στο κινητό.','Not saved. Check the free space on your phone.'))}
 LS.s('ract',o.id);if(run)return nvStart(o.id);if(!MP.map)return;rpClose();await mDrawRoute();mRouteBar();mToast('✅ '+L2('Αποθηκεύτηκε στις διαδρομές σου. Τη βλέπεις και χωρίς σήμα.','Saved to your routes. You can see it without signal too.'))}

/* άνοιγμα αποθηκευμένης διαδρομής για αλλαγές. Η αποθήκευση γράφει νέα, η παλιά μένει */
async function rpEdit(id){const r=await DB.get('routes',id).catch(()=>null);if(!r||!r.plan||!MP.map)return;const e=k=>({lat:k[0],lon:k[1]});rpOpen(r.plan.B||e(r.pts[r.pts.length-1]),r.plan.A||e(r.pts[0]),r.plan.via,r.plan)}

/* ---------- ⛰️ Υψομετρικό από το ανάγλυφο: για διαδρομές που δεν έχουν δικό τους υψόμετρο ----------
   Ύψος του εδάφους ανά ~100 m, ανηφόρα πάνω από 300 m μήκος, για να μη μετράει ο θόρυβος του χάρτη. */
async function rtProf(r,ok){const P=r.pts,C=[0];for(let i=1;i<P.length;i++)C.push(C[i-1]+dist({lat:P[i-1][0],lon:P[i-1][1]},{lat:P[i][0],lon:P[i][1]}));const T=C[C.length-1];if(T<300)return null;
 const n=Math.max(12,Math.min(500,Math.round(T/100))),z=T>150000?10:T>50000?11:OM_DZ,E=[];let j=1;for(let i=0;i<=n;i++){const d=T*i/n;while(j<C.length-1&&C[j]<d)j++;const u=C[j]>C[j-1]?(d-C[j-1])/(C[j]-C[j-1]):0;E.push(await omEle(P[j-1][0]+(P[j][0]-P[j-1][0])*u,P[j-1][1]+(P[j][1]-P[j-1][1])*u,z));if(i%25===0&&!ok())return null}
 let up=0,dn=0,ref=E[0];for(const e of E){if(e-ref>8){up+=e-ref;ref=e}else if(ref-e>8){dn+=ref-e;ref=e}}
 const w=Math.max(1,Math.round(300/(T/n))),L=w*T/n;let g=0,gk=0,h=0,hk=0;for(let i=w;i<=n;i++){const s=(E[i]-E[i-w])/L*100;if(s>g){g=s;gk=T*(i-w)/n}if(s<h){h=s;hk=T*(i-w)/n}}
 return{e:E.map(Math.round),up:Math.round(up),dn:Math.round(dn),g:Math.round(g),gk:Math.round(gk),h:Math.round(-h),hk:Math.round(hk),km:T/1000}}
function rtProfH(p){const mn=Math.min(...p.e),mx=Math.max(...p.e),n=p.e.length-1;return`<div class="box"><b>⛰️ ${L2('Υψομετρικό','Elevation')}</b><div class="muted" style="font-size:.9em">↗ ${f0(p.up)} m · ↘ ${f0(p.dn)} m</div><svg viewBox="0 0 300 92" style="width:100%;background:#141312;border-radius:10px;margin-top:6px"><path d="M2,78 ${p.e.map((e,i)=>`L${(i/n*296+2).toFixed(1)},${(76-(e-mn)/Math.max(1,mx-mn)*62).toFixed(1)}`).join(' ')} L298,78 Z" fill="#6b5a3e" stroke="#e8b86d" stroke-width="1.2"/><text x="4" y="11" font-size="9" fill="#a8a29e">${L2('ψηλότερα','highest')} ${f0(mx)} m</text><text x="4" y="89" font-size="9" fill="#a8a29e">0 km · ${L2('χαμηλότερα','lowest')} ${f0(mn)} m</text><text x="296" y="89" font-size="9" fill="#a8a29e" text-anchor="end">${f1(p.km)} km</text></svg>
 <div class="kv" style="margin-top:6px">${p.g>=3?`<span>${L2('Πιο απότομη ανηφόρα','Steepest climb')}</span><b>≈ ${p.g}% · ${f1(p.gk/1000)} km</b>`:''}${p.h>=3?`<span>${L2('Πιο απότομη κατηφόρα','Steepest descent')}</span><b>≈ ${p.h}% · ${f1(p.hk/1000)} km</b>`:''}</div><div class="muted" style="font-size:.78em">${L2('Κατά προσέγγιση, από το ανάγλυφο του χάρτη. Κοντές απότομες ράμπες δεν φαίνονται.','Approximate, from the terrain map. Short steep ramps do not show.')}</div></div>`}
async function rtProfGo(id,r){const e=()=>location.hash==='#map/r/'+id&&$('#rtpf');if(!e())return;let p=r.prof;if(!p){e().innerHTML=`<div class="muted" style="margin-bottom:8px">⏳ ${L2('Υπολογίζω το υψομετρικό…','Working out the elevation…')}</div>`;p=await rtProf(r,()=>!!e()).catch(()=>0);if(p){const q=await DB.get('routes',id).catch(()=>null);if(q){q.prof=p;await DB.put('routes',q).catch(()=>{})}}}
 if(e())e().innerHTML=p?rtProfH(p):p===0?`<div class="muted" style="margin-bottom:8px">⛰️ ${L2('Το υψομετρικό θέλει internet ή κατεβασμένη περιοχή.','The elevation profile needs internet or a downloaded area.')}</div>`:''}
