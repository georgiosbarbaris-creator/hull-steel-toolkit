/* ===== Overland’s Habit · 🚐 Camper stops & κάμπινγκ Ευρώπης + ⛺ «Κάνει εδώ για σκηνή;» (Created by George Barbaris) =====
   Δεδομένα: camper/<χώρα>.txt από το OpenStreetMap (ODbL), μέσα στην εφαρμογή, δουλεύουν χωρίς internet. Ανανέωση: tools/camper_fetch.py + camper_build.js.
   Γραμμή: lat,lon,είδος(0 camper stop · 1 κάμπινγκ · 2 λιτός χώρος σκηνής),σημαίες,όνομα
   Σημαίες: 1 χρέωση · 2 δωρεάν · 4 σκηνές · 8 πόσιμο νερό · 16 WC · 32 ντους · 64 ρεύμα · 128 άδειασμα λυμάτων */
const CSF=[[2,'🆓',L2('δωρεάν','free')],[1,'💶',L2('με χρέωση','fee')],[4,'⛺',L2('σκηνές','tents')],[8,'🚰',L2('νερό','water')],[16,'🚻','WC'],[32,'🚿',L2('ντους','shower')],[64,'🔌',L2('ρεύμα','power')],[128,'🛢️',L2('άδειασμα','dump')]];
const CSK=[['🚐','Camper stop','#3f7d5c'],['⛺',L2('Κάμπινγκ','Campsite'),'#5f9e7a'],['🏕️',L2('Λιτός χώρος για σκηνή','Basic tent site'),'#8a6d3b']];
const CSM={};let CSX={cc:'',k:'',q:'',lim:100};
const csCN=c=>{const x=(typeof CTD!=='undefined'?CTD:{})[c];return x&&x.el?L2(x.el,x.en):c};
const csFlag=c=>c==='XK'?'🇽🇰':String.fromCodePoint(...[...c].map(x=>127397+x.charCodeAt(0)));
async function csLoad(c){if(CSM[c])return CSM[c];const r=await fetch('camper/'+c+'.txt');if(!r.ok)throw new Error('camper '+c);const t=await r.text();
 return CSM[c]=t.split('\n').filter(Boolean).map((l,i)=>{const p=l.split(',');return{id:c+i,c,lat:+p[0],lon:+p[1],k:+p[2],f:+p[3],n:p.slice(4).join(',')}})}
const csName=x=>x.n||CSK[x.k][1]+' '+L2('(χωρίς όνομα)','(no name)');
const csG=x=>`https://www.google.com/maps/search/?api=1&query=${x.lat},${x.lon}`;
const csIc=x=>CSF.filter(f=>x.f&f[0]).map(f=>f[1]).join(' ');
const csRef=()=>pos||LS.g('lastfix',null);
function csNear(){const r=csRef();if(!r)return'';let b='',bd=1e12;for(const c in CSI){const x=CSI[c].b;if(r.lat>=x[0]&&r.lat<=x[2]&&r.lon>=x[1]&&r.lon<=x[3]){const d=(x[2]-x[0])*(x[3]-x[1]);if(d<bd){bd=d;b=c}}}return b}
async function csPage(cc){T('🚐 '+L2('Camper stops Ευρώπης','Camper stops of Europe'));startGeo();CSX.cc=(cc||LS.g('cscc','')||csNear()||'GR').toUpperCase();if(!CSI[CSX.cc])CSX.cc='GR';CSX.lim=100;CSX.k=LS.g('csk','0');
 const N=Object.values(CSI).reduce((s,x)=>s+x.n,0),L=Object.keys(CSI).sort((a,b)=>csCN(a).localeCompare(csCN(b),LOC));
 M.innerHTML=`<div class="muted">${f0(N)} ${L2('σημεία σε','places in')} ${L.length} ${L2('χώρες, μέσα στο κινητό. Πάτα ένα σημείο και ανοίγει στο Google Maps.','countries, stored on the phone. Tap a place to open it in Google Maps.')}</div>
 <select id="cscc" onchange="LS.s('cscc',this.value);csPage(this.value)">${L.map(c=>`<option value="${c}" ${c===CSX.cc?'selected':''}>${csFlag(c)} ${esc(csCN(c))} (${f0(CSI[c].n)})</option>`).join('')}</select>
 <div class="seg" id="cskk">${[['0','🚐 Camper stops'],['t','⛺ '+L2('Για σκηνή','For tents')],['','🌍 '+L2('Όλα','All')]].map(([v,l])=>`<button class="${CSX.k===v?'on':''}" onclick="LS.s('csk','${v}');CSX.k='${v}';[...this.parentNode.children].forEach(b=>b.classList.toggle('on',b===this));CSX.lim=100;csDraw()">${l}</button>`).join('')}</div>
 <input id="csq" type="search" autocomplete="off" placeholder="🔎 ${L2('Όνομα','Name')}" oninput="CSX.lim=100;csDraw()">
 <div id="css" class="muted">⏳</div><div id="csl"></div>
 <div class="muted">${CSF.map(f=>f[1]+' '+f[2]).join(' · ')}</div>
 <div class="note">${L2('Πηγή: OpenStreetMap, ό,τι έχουν καταγράψει εθελοντές','Source: OpenStreetMap, whatever volunteers have mapped')} (${new Date(CSD_T).toLocaleDateString(LOC)}). ${L2('Κάποια σημεία μπορεί να λείπουν, να έχουν κλείσει ή να θέλουν κράτηση. Κοίτα πάντα τις πινακίδες στο σημείο.','Some places may be missing, closed or need booking. Always follow the signs on site.')} <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" style="color:var(--yel)">© OpenStreetMap, ODbL</a></div>`;
 const c=CSX.cc;try{await csLoad(c)}catch(e){const s=$('#css');if(s)s.textContent='⚠️ '+L2('Δεν άνοιξε η λίστα.','The list did not open.');return}if(CSX.cc===c)csDraw()}
function csDraw(){const e=$('#csl');if(!e)return;const A=CSM[CSX.cc]||[],q=norm2($('#csq').value).trim(),r=csRef(),k=CSX.k;
 let R=A.filter(x=>(k===''||(k==='0'?x.k===0:x.k===2||x.f&4||x.k===1))&&(!q||norm2(x.n).includes(q)));if(r)R.forEach(x=>x.d=dist(r,x));R.sort(r?(a,b)=>a.d-b.d:(a,b)=>(!a.n)-(!b.n)||a.n.localeCompare(b.n));
 $('#css').innerHTML=`<b>${f0(R.length)}</b> ${L2('σημεία','places')}${r?' · '+L2('τα πιο κοντινά πρώτα','nearest first'):''}`;
 e.innerHTML=R.slice(0,CSX.lim).map(x=>`<div style="display:flex;gap:6px;align-items:stretch"><a class="row" style="flex:1;min-width:0" href="${csG(x)}" target="_blank" rel="noopener"><span class="e">${CSK[x.k][0]}</span><span style="flex:1;min-width:0"><b class="notr">${esc(csName(x))}</b><small>${CSK[x.k][1]}${x.f?' · '+csIc(x):''}</small></span>${r?`<b class="mono" style="font-size:.85em">${fmD(x.d)}</b>`:''}</a><button class="btn" style="margin:0 0 8px" onclick="csMap('${x.id}')" aria-label="${L2('Στον χάρτη της εφαρμογής','On the app map')}">🗺️</button></div>`).join('')+
 (R.length>CSX.lim?`<button class="btn" style="width:100%" onclick="CSX.lim+=200;csDraw()">${L2('Δείξε κι άλλα','Show more')} (${f0(R.length-CSX.lim)})</button>`:'')||`<div class="muted">${L2('Τίποτα με αυτά τα φίλτρα.','Nothing with these filters.')}</div>`}
const csGet=id=>(CSM[id.slice(0,2)]||[])[+id.slice(2)];
function csMap(id){const x=csGet(id);if(!x)return;LS.s('cson',1);LS.s('mfocus',{k:'c',id,lat:x.lat,lon:x.lon});go('map')}

/* ---------- Πάνω στον χάρτη ---------- */
function csInit(){if(!MP.map)return;MP.csL=L.layerGroup().addTo(MP.map);MP.map.on('moveend',csOn);csBtn();csOn()}
function csBtn(){const b=$('#mcab');if(b)b.style.background=LS.g('cson',0)?'var(--org)':''}
function csTog(){const v=LS.g('cson',0)?0:1;LS.s('cson',v);csBtn();csOn();if(v&&MP.map.getZoom()<8)mToast('🚐 '+L2('Ζούμαρε για να δεις camper stops και κάμπινγκ.','Zoom in to see camper stops and campsites.'))}
let csSeq=0;
async function csOn(){const m=MP.map;if(!m||!MP.csL)return;const s=++csSeq;if(!LS.g('cson',0)||m.getZoom()<8){MP.csL.clearLayers();return}
 const b=m.getBounds(),n=b.getNorth(),so=b.getSouth(),w=b.getWest(),e=b.getEast(),C=Object.keys(CSI).filter(c=>{const x=CSI[c].b;return x[0]<=n&&x[2]>=so&&x[1]<=e&&x[3]>=w});
 let A=[];for(const c of C){try{await csLoad(c)}catch(x){}if(s!==csSeq||MP.map!==m)return;A=A.concat((CSM[c]||[]).filter(x=>x.lat<n&&x.lat>so&&x.lon<e&&x.lon>w))}
 const c=m.getCenter(),big=m.getZoom()>=11;A.sort((x,y)=>x.k-y.k||Math.hypot(x.lat-c.lat,x.lon-c.lng)-Math.hypot(y.lat-c.lat,y.lon-c.lng));MP.csL.clearLayers();
 A.slice(0,220).forEach(x=>(big?L.marker([x.lat,x.lon],{icon:mapIcon(CSK[x.k][0],CSK[x.k][2],30)}):L.circleMarker([x.lat,x.lon],{radius:7,color:'#fff',weight:1.5,fillColor:CSK[x.k][2],fillOpacity:1})).on('click',ev=>{L.DomEvent.stop(ev);mTap('c',x.id)}).addTo(MP.csL))}
{const _i=mItem;mItem=function(k,id){if(k!=='c')return _i(k,id);const x=csGet(id);if(!x)return null;return{lat:x.lat,lon:x.lon,e:CSK[x.k][0],n:csName(x),sub:CSK[x.k][1]+' · '+csCN(x.c)+(x.f?' · '+csIc(x):'')}}}
{const _c=mCard;mCard=function(k,id){if(k==='c'&&!csGet(id)){csLoad(id.slice(0,2)).then(()=>{if(MP.map)_c(k,id)}).catch(()=>{});return}return _c(k,id)}}

/* ===================== ⛺ «Κάνει εδώ για σκηνή;» =====================
   Κλίση και σχήμα εδάφους από το ανάγλυφο (~25–30 m), ρέματα, δρόμοι και προστατευόμενες περιοχές από τον χάρτη μονοπατιών, καιρός από το αποθηκευμένο δελτίο.
   60 m από νερό: Leave No Trace (200 feet). */
const tcD=(a,b,la)=>[(b[0]-a.lon)*111320*Math.cos(la*Math.PI/180),(b[1]-a.lat)*110540];
function tcSeg(p,G){let m=1e9;const S=G.type==='LineString'?[G.coordinates]:G.type==='MultiLineString'||G.type==='Polygon'?G.coordinates:G.type==='MultiPolygon'?G.coordinates.flat():G.type==='Point'?[[G.coordinates]]:[];
 for(const l of S)for(let i=0;i<l.length;i++){const a=tcD(p,l[i],p.lat);if(i===0){m=Math.min(m,Math.hypot(a[0],a[1]));continue}const o=tcD(p,l[i-1],p.lat),dx=a[0]-o[0],dy=a[1]-o[1],q=dx*dx+dy*dy,t=q?Math.max(0,Math.min(1,-(o[0]*dx+o[1]*dy)/q)):0;m=Math.min(m,Math.hypot(o[0]+t*dx,o[1]+t*dy))}return m}
const tcIn=(p,G)=>{const P=G.type==='Polygon'?[G.coordinates]:G.type==='MultiPolygon'?G.coordinates:[];return P.some(r=>{let c=false;for(const l of r)for(let i=0,j=l.length-1;i<l.length;j=i++){const a=l[i],b=l[j];if((a[1]>p.lat)!==(b[1]>p.lat)&&p.lon<(b[0]-a[0])*(p.lat-a[1])/(b[1]-a[1])+a[0])c=!c}return c})};
async function tentChk(lat,lon){const p={lat,lon},b=$('#mbar');if(!b||!MP.map)return;const m=MP.map,wait=t=>{const e=$('#mbar');if(e)e.innerHTML=`<div class="msh">⏳ ${t}</div>`};MP.card={k:'t'};mHi(lat,lon);
 wait(L2('Ελέγχω το σημείο…','Checking the spot…'));const R=[],add=(l,t)=>R.push([l,t]);let seen=0;
 try{const dy=30/110540,dx=30/(111320*Math.cos(lat*Math.PI/180)),e=(i,j)=>omEle(lat+j*dy,lon+i*dx);
  const[c,n,s,w,ea]=await Promise.all([e(0,0),e(0,1),e(0,-1),e(-1,0),e(1,0)]),sl=Math.atan(Math.hypot(ea-w,n-s)/60)*180/Math.PI,ring=await Promise.all([[7,0],[5,5],[0,7],[-5,5],[-7,0],[-5,-5],[0,-7],[5,-5]].map(q=>e(q[0],q[1]))),av=ring.reduce((x,y)=>x+y,0)/8,hi=ring.filter(x=>x>c+4).length,lo=ring.filter(x=>x<c-4).length;seen++;
  add(sl<3?0:sl<7?1:2,L2('Κλίση γύρω από το σημείο','Slope around the spot')+`: <b>≈ ${f0(sl)}°</b> `+(sl<3?L2('σχεδόν επίπεδο','almost flat'):sl<7?L2('θέλει ψάξιμο για ίσιο κομμάτι','look for a level patch'):L2('πολύ γερμένο','too steep')));
  if(hi>=6&&av>c+5)add(1,L2('Χαμηλό σημείο: μαζεύει κρύο αέρα, υγρασία και νερό της βροχής.','Low spot: collects cold air, damp and rain water.'));
  else if(lo>=6&&av<c-6)add(1,L2('Ράχη ή κορυφή: εκτεθειμένο σε άνεμο και κεραυνό.','Ridge or top: exposed to wind and lightning.'));
  else add(0,L2('Ούτε χαμηλό σημείο ούτε κορυφή.','Neither a low spot nor a ridge.'));
 }catch(e){add(3,L2('Κλίση: δεν υπάρχει ανάγλυφο εδώ χωρίς internet. Κατέβασε την περιοχή.','Slope: no terrain data here without internet. Download the area.'))}
 try{await omSet('trail');if(MP.map!==m)return;if(!MP.gl)throw 0;if(m.getZoom()<14||!m.getBounds().contains([lat,lon]))m.setView([lat,lon],15,{animate:false});const gl=MP.gl.getMaplibreMap();
  await new Promise(ok=>{const t=setTimeout(ok,12000),f=()=>{clearTimeout(t);ok()};setTimeout(()=>{if(gl.loaded()&&gl.areTilesLoaded())f();else gl.once('idle',f)},400)});if(MP.map!==m)return;
  const q=(l)=>gl.querySourceFeatures('o',{sourceLayer:l});if(!q('transportation').length&&!q('landcover').length&&!q('waterway').length)throw 0;seen++;
  let wd=1e9,inW=false;q('waterway').forEach(f=>wd=Math.min(wd,tcSeg(p,f.geometry)));q('water').forEach(f=>{if(tcIn(p,f.geometry))inW=true;wd=Math.min(wd,tcSeg(p,f.geometry))});
  if(inW)add(2,L2('Είσαι πάνω σε νερό.','This is on water.'));else add(wd<30?2:wd<60?1:0,wd<30?L2(`Ρέμα ή νερό στα ${f0(wd)} m, ακόμα και στεγνό: κίνδυνος ξαφνικής πλημμύρας. Όχι εδώ.`,`Stream or water ${f0(wd)} m away, even if dry: flash flood risk. Not here.`):wd<60?L2(`Νερό στα ${f0(wd)} m. Πήγαινε τουλάχιστον 60 m μακριά.`,`Water ${f0(wd)} m away. Move at least 60 m from it.`):L2('Κανένα χαρτογραφημένο ρέμα στα 60 m.','No mapped stream within 60 m.'));
  let rd=1e9;q('transportation').forEach(f=>{if(/^(motorway|trunk|primary|secondary|tertiary|minor|service|track|rail)$/.test(f.properties.class))rd=Math.min(rd,tcSeg(p,f.geometry))});
  if(rd<25)add(1,L2(`Δρόμος ή χωματόδρομος στα ${f0(rd)} m: στήσε εκεί που δεν περνάει όχημα.`,`Road or track ${f0(rd)} m away: pitch where no vehicle passes.`));
  const pk=q('park').find(f=>tcIn(p,f.geometry));if(pk)add(1,L2('Μέσα σε προστατευόμενη περιοχή','Inside a protected area')+(pk.properties.name?' («<span class="notr">'+esc(pk.properties.name)+'</span>»)':'')+'. '+L2('Συνήθως ισχύουν απαγορεύσεις.','Restrictions usually apply.'));
 }catch(e){add(3,L2('Ρέματα και δρόμοι: δεν φορτώθηκε ο χάρτης εδώ. Κοίτα εσύ για ρέμα, ακόμα και στεγνό.','Streams and roads: the map did not load here. Look for a stream yourself, even a dry one.'))}
 const F=wfAll().find(x=>dist(x,p)<20000&&Date.now()-x.t<36*3600000),now=Date.now();
 if(F){const S=F.S.filter(x=>x[0]>now-3600000&&x[0]<now+12*3600000);if(S.length){const mx=Math.max(...S.map(x=>x[4]||0)),rn=S.reduce((a,x)=>a+(x[6]||0),0),mn=Math.min(...S.map(x=>x[1])),bf=wfBf(mx);add(bf>=7?2:bf>=5||rn>=10?1:0,L2('Επόμενες 12 ώρες','Next 12 hours')+`: <b>${bf} Bf</b>, ${rn?f1(rn)+' mm '+L2('βροχή','rain'):L2('χωρίς βροχή','no rain')}, ${L2('ως','down to')} <b>${f0(mn)}°C</b>`)}}
 else add(3,`${L2('Καιρός: δεν έχεις δελτίο για εδώ.','Weather: no bulletin for this spot.')} <button class="btn" style="padding:4px 8px" onclick="wfFor(${lat},${lon})">🌦️ ${L2('Κατέβασέ το','Get it')}</button>`);
 if(MP.map!==m)return;const wst=Math.max(0,...R.map(r=>r[0]<3?r[0]:0)),V=wst===2?['bad','❌ '+L2('Όχι εδώ','Not here')]:!seen?['mid','❔ '+L2('Δεν φτάνουν τα στοιχεία','Not enough data')]:wst===1||seen<2?['mid','🟡 '+L2('Με προσοχή','With care')]:['ok','✅ '+L2('Φαίνεται καλό','Looks good')];
 $('#mbar').innerHTML=`<div class="msh" id="tcr" style="max-height:52vh;overflow:auto"><div style="display:flex;justify-content:space-between;align-items:center"><b class="${V[0]}" style="font-size:1.15em">⛺ ${V[1]}</b><button class="hb" onclick="mBarHome()">✖</button></div>
 ${R.map(r=>`<div style="font-size:.86em;margin-top:5px">${['✅','🟡','❌','❔'][r[0]]} ${r[1]}</div>`).join('')}
 <div class="note" style="font-size:.84em;margin-top:8px"><b>${L2('Αυτά τα βλέπεις μόνο εσύ, επί τόπου','Only you can check these, on the spot')}</b>${[L2('Πάνω: νεκρά κλαδιά, βράχια που πέφτουν.','Above: dead branches, loose rocks.'),L2('Κάτω: πέτρες, ρίζες, μυρμηγκοφωλιές, ίχνη ζώων, σημάδια νερού.','Below: stones, roots, ant nests, animal tracks, water marks.'),L2('Έξοδος: να μπορείς να φύγεις νύχτα και με λάσπη.','Way out: you can leave at night and in mud.'),L2('Άδεια: σε πολλές χώρες, και στην Ελλάδα, η ελεύθερη κατασκήνωση απαγορεύεται ή έχει όρους. Ρώτα τον δήμο ή τον ιδιοκτήτη.','Permission: in many countries, Greece included, wild camping is banned or restricted. Ask the municipality or the owner.')].map(x=>`<div class="li">${x}</div>`).join('')}</div>
 <div class="mg"><button class="o" onclick="mQuick(${lat},${lon})">⭐ ${L2('Κράτα το','Save it')}</button><button onclick="csTentNear(${lat},${lon})">⛺ ${L2('Κοντινά κάμπινγκ','Nearby campsites')}</button><button onclick="go('learn/c1011_campsite')">🎓 ${L2('Μάθημα','Lesson')}</button></div>
 <div class="muted" style="font-size:.74em;margin-top:4px">${L2('Το ανάγλυφο έχει ακρίβεια περίπου 30 m: δεν βλέπει μικρά σκαλιά και λακκούβες.','Terrain data is about 30 m: it cannot see small steps and dips.')}</div></div>`}
function csTentNear(){LS.s('cson',1);LS.s('csk','t');csBtn();if(MP.map){MP.map.setZoom(Math.min(11,MP.map.getZoom()));mBarHome();csOn()}}
