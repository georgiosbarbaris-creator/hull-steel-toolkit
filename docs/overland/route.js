/* ===== Overland’s Habit · 🧭 Διαδρομή Α→Β πάνω στον χάρτη (Created by George Barbaris) =====
   Δύο σημεία, ο δρόμος ανάμεσά τους, αποθήκευση για offline. Θέλει internet μόνο για τον υπολογισμό.
   Υπηρεσία: Valhalla του FOSSGIS e.V. (δεδομένα OpenStreetMap), χωρίς κλειδί. Όροι χρήσης: έως 1 αίτημα το δευτερόλεπτο,
   φαίνεται η αναφορά και ο σύνδεσμος «διόρθωσε τον χάρτη». Φεύγουν μόνο οι συντεταγμένες Α και Β, και μόνο όταν ζητηθεί.
   Αν δεν βρεθεί δρόμος, το λέμε. Ποτέ δεν τραβάμε ευθεία στη θέση του. */
const RP_URL='https://valhalla1.openstreetmap.de/route',RP_GAP=1100,RP_WAIT=600,RP_TMO=20000,RP_MAXP=50000,RP_FAR=1000;
const RP={on:false,A:null,B:null,sel:'A',mode:'dirt',obj:'fast',res:null,err:'',busy:false,seq:0,last:0,tm:null,ac:null,L:null,fit:false};

/* Encoded polyline (ακρίβεια 6) → [[lat,lon]…]. Σπασμένα δεδομένα = null */
function rpDecode(s){if(typeof s!=='string'||!s)return null;const P=[];let i=0,la=0,lo=0;
 const next=()=>{let r=0,m=1,b;do{if(i>=s.length||m>2**35)throw 0;b=s.charCodeAt(i++)-63;if(b<0||b>63)throw 0;r+=(b&31)*m;m*=32}while(b>=32);return r%2?-(r+1)/2:r/2};
 try{while(i<s.length){la+=next();lo+=next();const a=la/1e6,o=lo/1e6;if(Math.abs(a)>90||Math.abs(o)>180||P.length>=RP_MAXP)return null;P.push([a,o])}}catch(e){return null}
 return P.length>1?P:null}

/* ---------- Άνοιγμα / κλείσιμο ---------- */
function rpOpen(B,A){if(!MP.map)return;mAddOff();MP.card=null;MP.hiL.clearLayers();MP.follow=false;const fb=$('#mfol');if(fb)fb.style.background='';
 const o=LS.g('rpo',null)||{};RP.mode=o.mode==='paved'?'paved':'dirt';RP.obj=o.obj==='short'?'short':'fast';
 RP.on=true;MP.plan=true;RP.A=A||null;RP.B=B||null;RP.res=null;RP.err='';RP.fit=true;RP.sel=!RP.A?'A':'B';RP.more=false;if(!MP.full){mFull(1);MP.fauto=true}   // ο χάρτης πιάνει όλη την οθόνη όσο διαλέγεις Α και Β
 
 RP.L=L.layerGroup().addTo(MP.map);MP.rtL.remove();mRouteBar();rpDraw();rpUI();rpAsk()}
function rpStop(){clearTimeout(RP.tm);if(RP.ac)RP.ac.abort();RP.ac=null;RP.seq++;RP.busy=false;RP.on=false;MP.plan=false;RP.L=null}
function rpClose(){const l=RP.L;rpStop();if(MP.fauto)mFull(0);if(l)l.remove();if(MP.map){MP.rtL.addTo(MP.map);mBarHome();mRouteBar()}}
/* από την κάρτα στίγματος: από τη θέση μου ως εκεί */
function rpTo(lat,lon){rpOpen({lat,lon},pos?{lat:pos.lat,lon:pos.lon}:null)}

/* ---------- Σημεία ---------- */
function rpSet(lat,lon,k){k=k||RP.sel;RP[k]={lat:+(+lat).toFixed(6),lon:+(+lon).toFixed(6)};RP.sel=k==='A'?'B':(RP.A?'B':'A');RP.res=null;RP.err='';rpDraw();rpUI();rpAsk()}
function rpMe(){if(!pos){RP.err=L2('Περιμένω GPS…','Waiting for GPS…');return rpUI()}rpSet(pos.lat,pos.lon,'A');MP.map.panTo([pos.lat,pos.lon])}
function rpSwap(){[RP.A,RP.B]=[RP.B,RP.A];RP.res=null;rpDraw();rpUI();rpAsk()}
function rpOpt(k,v){RP[k]=v;LS.s('rpo',{mode:RP.mode,obj:RP.obj});RP.res=null;rpDraw();rpUI();rpAsk()}
const rpPin=(k,c)=>L.divIcon({className:'',html:`<div style="width:34px;height:34px;border-radius:50%;background:${c};border:3px solid #fff;color:#fff;font-weight:900;font-size:17px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px #000a">${k}</div>`,iconSize:[34,34],iconAnchor:[17,17]});
function rpDraw(){if(!RP.L||!MP.map)return;RP.L.clearLayers();
 if(RP.res){L.polyline(RP.res.pts,{color:'#141312',weight:9,opacity:.6,interactive:false}).addTo(RP.L);L.polyline(RP.res.pts,{color:'#d97757',weight:5,interactive:false}).addTo(RP.L)}
 [['A','#3f8f5f'],['B','#d9534f']].forEach(([k,c])=>{const p=RP[k];if(!p)return;L.marker([p.lat,p.lon],{icon:rpPin(k,c),draggable:true,zIndexOffset:1200}).on('dragend',e=>{const q=e.target.getLatLng();rpSet(q.lat,q.lng,k)}).on('click',ev=>{L.DomEvent.stop(ev);RP.sel=k;rpUI()}).addTo(RP.L)})}

/* ---------- Αίτημα ---------- */
function rpAsk(){clearTimeout(RP.tm);if(RP.ac)RP.ac.abort();RP.ac=null;const id=++RP.seq;RP.busy=false;if(!RP.on||!RP.A||!RP.B)return;
 if(dist(RP.A,RP.B)<10){RP.err=L2('Τα δύο σημεία είναι σχεδόν στο ίδιο μέρος.','The two points are almost in the same place.');return rpUI()}
 if(navigator.onLine===false){RP.err=L2('Χωρίς internet δεν γίνεται υπολογισμός. Οι αποθηκευμένες διαδρομές δουλεύουν κανονικά.','No internet, so no calculation. Saved routes work as usual.');return rpUI()}
 RP.busy=true;RP.err='';rpUI();RP.tm=setTimeout(()=>rpGet(id),Math.max(RP_WAIT,RP.last+RP_GAP-Date.now()))}
function rpQuery(A,B){const loc=p=>({lat:p.lat,lon:p.lon,search_cutoff:RP_FAR}),au=RP.mode==='paved'?{exclude_unpaved:true}:{use_tracks:1};if(RP.obj==='short')au.shortest=true;
 return{locations:[loc(A),loc(B)],costing:'auto',costing_options:{auto:au},directions_type:'maneuvers',units:'kilometers'}}
/* ένα αίτημα στην υπηρεσία → {res} ή {err}. Οι στροφές κρατιούνται ως [μέτρα από την αρχή, τύπος, δρόμος, έξοδος κόμβου] */
async function rpCall(A,B,signal){const r=await fetch(RP_URL+'?json='+encodeURIComponent(JSON.stringify(rpQuery(A,B))),{signal,credentials:'omit'});const j=await r.json().catch(()=>null);
 if(!r.ok)return{err:rpErr(r.status,j&&j.error_code)};const t=j&&j.trip,l=t&&t.legs&&t.legs.length===1&&t.legs[0],g=l&&rpDecode(l.shape),s=t&&t.summary;
 if(!g||!s||!(s.length>0)||!(s.time>0))return{err:rpErr(0)};const e=(p,q)=>dist(p,{lat:q[0],lon:q[1]}),sa=e(A,g[0]),sb=e(B,g[g.length-1]);if(sa>RP_FAR*1.5||sb>RP_FAR*1.5)return{err:rpErr(400,171)};
 let d=0;const man=[];for(const m of Array.isArray(l.maneuvers)?l.maneuvers:[]){man.push([Math.round(d),+m.type||0,Array.isArray(m.street_names)&&m.street_names.length?String(m.street_names[0]).slice(0,60):'',+m.roundabout_exit_count||0]);d+=(+m.length||0)*1000}
 return{res:{pts:g,km:s.length,sec:s.time,sa,sb,man,ferry:!!s.has_ferry,toll:!!s.has_toll}}}
async function rpGet(id){if(id!==RP.seq)return;const ac=RP.ac=new AbortController();let late=false;const to=setTimeout(()=>{late=true;ac.abort()},RP_TMO);RP.last=Date.now();let err='',res=null;
 try{const x=await rpCall(RP.A,RP.B,ac.signal);err=x.err||'';res=x.res||null}
 catch(e){if(id!==RP.seq)return;err=late?L2('Η υπηρεσία άργησε να απαντήσει. Δοκίμασε ξανά.','The service took too long. Try again.'):L2('Δεν έφτασα στην υπηρεσία διαδρομών. Έλεγξε το σήμα.','Could not reach the routing service. Check your signal.')}
 finally{clearTimeout(to)}
 if(id!==RP.seq||!RP.on)return;RP.ac=null;RP.busy=false;RP.err=err;RP.res=res;rpDraw();rpUI();
 if(res&&RP.fit&&MP.map){RP.fit=false;MP.map.fitBounds(L.latLngBounds(res.pts),{paddingTopLeft:[30,70],paddingBottomRight:[60,($('#mbar').offsetHeight||200)+20]})}}
function rpErr(st,c){if(st===429||st===503)return L2('Η υπηρεσία είναι φορτωμένη τώρα. Περίμενε ένα λεπτό και δοκίμασε ξανά.','The service is busy right now. Wait a minute and try again.');
 if(c===171)return L2('Κάποιο σημείο είναι πάνω από 1 km μακριά από δρόμο που ξέρει ο χάρτης. Μετακίνησέ το.','A point is more than 1 km from any road the map knows. Move it.');
 if(c===442||c===170)return RP.mode==='paved'?L2('Δεν βρέθηκε διαδρομή μόνο με άσφαλτο. Δοκίμασε «Άσφαλτος + χώμα».','No paved-only route found. Try «Paved + dirt».'):L2('Δεν βρέθηκε δρόμος ανάμεσα στα δύο σημεία.','No road found between the two points.');
 if(c===154)return L2('Πολύ μεγάλη απόσταση για την υπηρεσία. Σπάσε τη διαδρομή σε κομμάτια.','Too far for the service. Split the route into parts.');
 return L2('Δεν βγήκε διαδρομή. Δοκίμασε ξανά ή μετακίνησε ένα σημείο.','No route came back. Try again or move a point.')}

/* ---------- Πίνακας κάτω από τον χάρτη ---------- */
const rpTime=s=>{const m=Math.round(s/60),h=Math.floor(m/60);return h?`${h} ${L2('ώ','h')} ${m%60} ${L2('λ','min')}`:`${m} ${L2('λεπτά','min')}`};
function rpUI(){const b=$('#mbar');if(!b||!RP.on)return;const r=RP.res,
 pt=(k,c,t)=>`<button id="rp${k}" style="${RP.sel===k?'border:2px solid var(--org)':''}" onclick="RP.sel='${k}';rpUI()"><b style="color:${c}">${k}</b> ${RP[k]?RP[k].lat.toFixed(4)+', '+RP[k].lon.toFixed(4):t}</button>`,
 op=(k,v,t)=>`<button class="${RP[k]===v?'o':''}" onclick="rpOpt('${k}','${v}')">${t}</button>`;
 let m='';if(RP.busy)m='⏳ '+L2('Ψάχνω δρόμο…','Looking for a road…');else if(RP.err)m='⚠️ '+RP.err;
 else if(r)m=`<b style="font-size:1.25em">${f1(r.km)} km</b> · ≈ ${rpTime(r.sec)}${r.ferry?' · ⛴️ '+L2('έχει πλοίο','includes a ferry'):''}${r.toll?' · 💶 '+L2('έχει διόδια','has tolls'):''}${r.sa>30||r.sb>30?`<div class="muted" style="font-size:.85em">${r.sa>30?`A: ${fmD(r.sa)} `:''}${r.sb>30?`B: ${fmD(r.sb)} `:''}${L2('από τον πιο κοντινό δρόμο','from the nearest road')}</div>`:''}`;
 else m='👆 '+(RP.sel==='A'?L2('Πάτα στον χάρτη την αρχή (A)','Tap the start on the map (A)'):L2('Πάτα στον χάρτη τον προορισμό (B)','Tap the destination on the map (B)'));
 const sv=r?`<button id="rpsv" onclick="rpSave()">💾 ${L2('Αποθήκευση','Save')}</button>`:RP.err&&RP.A&&RP.B?`<button class="o" onclick="rpAsk()">↻ ${L2('Ξανά','Retry')}</button>`:`<button onclick="rpMe()">📍 A = ${L2('εδώ','here')}</button>`;
 b.innerHTML=`<div class="msh" id="rpbox" style="padding:8px 10px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div id="rpm" style="flex:1;min-width:0;font-size:.95em">${m}</div><button class="hb" onclick="rpClose()" aria-label="${L2('Κλείσιμο','Close')}">✖</button></div>
 <div class="mg" style="grid-template-columns:1fr 1fr;margin-top:6px">${pt('A','#6fc48f',L2('αρχή','start'))}${pt('B','#ff8a7a',L2('προορισμός','destination'))}</div>
 ${r?`<div class="mg" style="grid-template-columns:1fr"><button id="rpgo" onclick="nvPrime();rpSave(1)" style="background:#3f8f5f;border-color:#3f8f5f;color:#fff;font-size:1.05em;padding:12px">▶ ${L2('Έναρξη','Start')}</button></div>`:''}
 <div class="mg" style="grid-template-columns:1fr 1fr">${sv}<button id="rpmo" onclick="RP.more=!RP.more;rpUI()">⚙️ ${RP.more?L2('Λιγότερα','Less'):L2('Επιλογές','Options')}</button></div>
 ${RP.more?`<div class="mg" style="grid-template-columns:1fr 1fr">${op('mode','dirt',L2('Άσφαλτος + χώμα','Paved + dirt'))}${op('mode','paved',L2('Μόνο άσφαλτος','Paved only'))}${op('obj','fast',L2('Πιο γρήγορη','Fastest'))}${op('obj','short',L2('Πιο κοντινή','Shortest'))}<button onclick="rpMe()">📍 A = ${L2('εδώ','here')}</button><button onclick="rpSwap()">⇅ ${L2('Ανάποδα','Reverse')}</button></div>`:''}
 <div class="muted" style="font-size:.7em;margin-top:5px">${r||RP.more?L2('Ο δρόμος μπορεί να είναι κλειστός, ιδιωτικός ή αδιάβατος. Χωρίς ζωντανή κίνηση.','The road may be closed, private or impassable. No live traffic.')+'<br>':''}© OpenStreetMap contributors · Valhalla / FOSSGIS · <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener" style="color:var(--yel)">${L2('διόρθωσε τον χάρτη','fix the map')}</a></div></div>`}

/* ---------- Αποθήκευση: ίδια λίστα με τα GPX, δουλεύει offline με «πόσο μένει» και «εκτός διαδρομής» ---------- */
async function rpSave(run){const r=RP.res;if(!r)return;const d=new Date().toLocaleDateString(LOC,{day:'2-digit',month:'2-digit'}),n0=L2('Διαδρομή','Route')+' '+d+' · '+f0(r.km)+' km',n=run?n0:prompt(L2('Όνομα διαδρομής:','Route name:'),n0);if(n===null)return;
 const o={id:'r'+Date.now(),n:n.trim()||L2('Διαδρομή','Route')+' '+d,pts:simplify(r.pts.map(p=>[p[0],p[1],null]),6000),wps:[],km:r.km,up:0,dn:0,man:r.man,plan:{src:'valhalla',sec:r.sec,mode:RP.mode,obj:RP.obj},t:Date.now()};
 try{await DB.put('routes',o)}catch(e){return alert(L2('Δεν αποθηκεύτηκε. Έλεγξε τον χώρο στο κινητό.','Not saved. Check the free space on your phone.'))}
 LS.s('ract',o.id);if(run)return nvStart(o.id);if(!MP.map)return;rpClose();await mDrawRoute();mRouteBar();mToast('✅ '+L2('Αποθηκεύτηκε στις διαδρομές σου. Τη βλέπεις και χωρίς σήμα.','Saved to your routes. You can see it without signal too.'))}
