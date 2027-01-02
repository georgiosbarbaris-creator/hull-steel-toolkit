/* ===== Overland’s Habit · 🛖 Ορεινά καταφύγια σε όλο τον κόσμο (Created by George Barbaris) =====
   Δεδομένα: huts-world.txt από το OpenStreetMap (ODbL), μέσα στην εφαρμογή, δουλεύουν χωρίς internet. Ανανέωση: tools/huts_fetch.py + huts_build.js.
   Γραμμή: lat,lon,είδος(0 ορεινό καταφύγιο, συνήθως με φύλακα · 1 αφύλακτο · 2 απλό στέγαστρο),σημαίες,υψόμετρο,όνομα
   Σημαίες: 1 χρέωση · 2 δωρεάν · 4 πόσιμο νερό · 8 WC · 16 τζάκι ή σόμπα · 32 θέσεις ύπνου · 64 χειμερινό δωμάτιο · 128 κλειδωμένο ή με κράτηση */
const HWF=[[2,'🆓',L2('δωρεάν','free')],[1,'💶',L2('με χρέωση','fee')],[4,'🚰',L2('νερό','water')],[8,'🚻','WC'],[16,'🔥',L2('τζάκι ή σόμπα','fireplace or stove')],[32,'🛏️',L2('θέσεις ύπνου','sleeping places')],[64,'❄️',L2('χειμερινό δωμάτιο','winter room')],[128,'🔒',L2('κλειδί, άδεια ή κράτηση','key, permit or booking')]];
const HWK=[['🏠',L2('Ορεινό καταφύγιο','Mountain hut'),'#a0563a'],['🛖',L2('Αφύλακτο καταφύγιο','Unstaffed hut'),'#8a6d3b'],['🏚️',L2('Απλό στέγαστρο','Simple shelter'),'#6f6a62']];
let HW=null,HWT='',HWP=null,HWX={cc:'',k:'',lim:100};
let hwDN=null;try{hwDN=new Intl.DisplayNames([LOC],{type:'region'})}catch(e){}
const hwCN=c=>c==='ZZ'?L2('Κασμίρ και άλλες περιοχές','Kashmir and other areas'):c==='XK'?L2('Κόσοβο','Kosovo'):typeof CTD!=='undefined'&&CTD[c]&&CTD[c].el?L2(CTD[c].el,CTD[c].en):(()=>{try{return hwDN?hwDN.of(c):c}catch(e){return c}})();
const hwFlag=c=>c==='ZZ'?'🏔️':csFlag(c);
function hwLoad(){return HWP||(HWP=(async()=>{const r=await fetch('huts-world.txt');if(!r.ok)throw new Error('huts');const A=[];let c='';
 for(const l of (await r.text()).split('\n')){if(!l)continue;if(l[0]==='#'){if(l[1]==='@')HWT=l.slice(2);else c=l.slice(1);continue}const p=l.split(',');A.push({id:A.length,c,lat:+p[0],lon:+p[1],k:+p[2],f:+p[3],el:p[4]===''?null:+p[4],n:p.slice(5).join(',')})}
 return HW=A})().catch(e=>{HWP=null;throw e}))}
const hwName=x=>x.n||HWK[x.k][1]+' '+L2('(χωρίς όνομα)','(no name)');
const hwIc=x=>HWF.filter(f=>x.f&f[0]).map(f=>f[1]).join(' ');
const hwSub=x=>HWK[x.k][1]+(x.el!=null?' · ⛰️ '+f0(x.el)+' m':'')+(x.f?' · '+hwIc(x):'');
async function hwPage(cc){T('🛖 '+L2('Καταφύγια του κόσμου','Mountain huts worldwide'));startGeo();HWX.lim=100;HWX.k=LS.g('hwk','');
 M.innerHTML='<div class="muted">⏳</div>';try{await hwLoad()}catch(e){if(location.hash.startsWith('#huts'))M.innerHTML=`<div class="warn">${L2('Δεν άνοιξε η λίστα. Δοκίμασε ξανά.','The list did not open. Try again.')}</div>`;return}
 if(!location.hash.startsWith('#huts'))return;
 const N={};HW.forEach(x=>N[x.c]=(N[x.c]||0)+1);cc=(cc||LS.g('hwcc','')||'').toUpperCase();HWX.cc=N[cc]?cc:'';
 const C=Object.keys(N).sort((a,b)=>(a==='ZZ')-(b==='ZZ')||hwCN(a).localeCompare(hwCN(b),LOC));
 M.innerHTML=`<div class="muted">${f0(HW.length)} ${L2('καταφύγια σε','huts in')} ${C.filter(c=>c!=='ZZ').length} ${L2('χώρες και περιοχές, μέσα στο κινητό. Δουλεύουν χωρίς σήμα.','countries and territories, stored on the phone. They work without signal.')}</div>
 <select id="hwcc" onchange="LS.s('hwcc',this.value);HWX.cc=this.value;HWX.lim=100;hwDraw()"><option value="">🌍 ${L2('Όλες, τα πιο κοντινά πρώτα','All, nearest first')}</option>${C.map(c=>`<option value="${c}" ${c===HWX.cc?'selected':''}>${hwFlag(c)} ${esc(hwCN(c))} (${f0(N[c])})</option>`).join('')}</select>
 <div class="seg">${[['','🌍 '+L2('Όλα','All')],['0','🏠 '+L2('Ορεινά','Huts')],['1','🛖 '+L2('Αφύλακτα','Unstaffed')],['2','🏚️ '+L2('Στέγαστρα','Shelters')]].map(([v,l])=>`<button class="${HWX.k===v?'on':''}" onclick="LS.s('hwk','${v}');HWX.k='${v}';[...this.parentNode.children].forEach(b=>b.classList.toggle('on',b===this));HWX.lim=100;hwDraw()">${l}</button>`).join('')}</div>
 <input id="hwq" type="search" autocomplete="off" placeholder="🔎 ${L2('Όνομα','Name')}" oninput="HWX.lim=100;hwDraw()">
 <div id="hws" class="muted"></div><div id="hwl"></div>
 <div class="muted">${HWF.map(f=>f[1]+' '+f[2]).join(' · ')}</div>
 <div class="note"><b>${L2('Μη στηρίζεσαι μόνο σε αυτό.','Do not rely on this alone.')}</b> ${L2('Τα 🏠 συνήθως έχουν φύλακα και φαγητό, αλλά όχι παντού. ','🏠 huts usually have a warden and food, but not everywhere. ')}${L2('Πολλά καταφύγια κλείνουν εκτός εποχής, κλειδώνουν ή θέλουν κράτηση, και κάποια έχουν γκρεμιστεί. Πάρε τηλέφωνο ή ρώτα τοπικά, και έχε πάντα δικό σου τρόπο να περάσεις τη νύχτα.','Many huts close out of season, are locked or need booking, and some have collapsed. Call ahead or ask locally, and always carry your own way to get through the night.')}<br>${L2('Πηγή: OpenStreetMap, ό,τι έχουν καταγράψει εθελοντές','Source: OpenStreetMap, whatever volunteers have mapped')} (${new Date(HWT).toLocaleDateString(LOC)}). ${L2('Η χώρα κοντά σε σύνορα είναι κατά προσέγγιση.','The country is approximate near borders.')} <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" style="color:var(--yel)">© OpenStreetMap, ODbL</a></div>`;
 hwDraw()}
function hwDraw(){const e=$('#hwl');if(!e||!HW)return;const q=norm2($('#hwq').value).trim(),r=csRef(),k=HWX.k;
 const R=HW.filter(x=>(!HWX.cc||x.c===HWX.cc)&&(k===''||x.k===+k)&&(!q||norm2(x.n).includes(q)));
 if(r)R.forEach(x=>x.d=dist(r,x));R.sort(r?(a,b)=>a.d-b.d:(a,b)=>(!a.n)-(!b.n)||(a.n<b.n?-1:a.n>b.n?1:0));
 $('#hws').innerHTML=`<b>${f0(R.length)}</b> ${L2('καταφύγια','huts')}${r?' · '+L2('απόσταση σε ευθεία, τα πιο κοντινά πρώτα','straight-line distance, nearest first'):''}`;
 e.innerHTML=R.slice(0,HWX.lim).map(x=>`<button class="row" onclick="hwMap(${x.id})"><span class="e">${HWK[x.k][0]}</span><span style="flex:1;min-width:0"><b class="notr">${esc(hwName(x))}</b><small>${HWX.cc?'':hwFlag(x.c)+' '}${hwSub(x)}</small></span>${r?`<b class="mono" style="font-size:.85em">${fmD(x.d)}</b>`:''}</button>`).join('')+
 (R.length>HWX.lim?`<button class="btn" style="width:100%" onclick="HWX.lim+=200;hwDraw()">${L2('Δείξε κι άλλα','Show more')} (${f0(R.length-HWX.lim)})</button>`:'')||`<div class="muted">${L2('Τίποτα με αυτά τα φίλτρα.','Nothing with these filters.')}</div>`}
function hwMap(id){const x=HW&&HW[id];if(!x)return;LS.s('hwon',1);LS.s('mfocus',{k:'b',id,lat:x.lat,lon:x.lon});go('map')}
const hwRow=(c,sub)=>`<button class="row" onclick="${c?`LS.s('hwcc','${c}');`:''}go('huts${c?'/'+c:''}')"><span class="e">🛖</span><span><b>${c?L2('Ορεινά καταφύγια εδώ','Mountain huts here'):L2('Καταφύγια σε όλο τον κόσμο','Mountain huts worldwide')}</b><small>${sub||L2('ανά χώρα ή τα πιο κοντινά σου, χωρίς internet','by country or nearest to you, offline')}</small></span></button>`;

/* ---------- Πάνω στον χάρτη ---------- */
function hwInit(){if(!MP.map)return;MP.hwL=L.layerGroup().addTo(MP.map);MP.map.on('moveend',hwOn);hwBtn();hwOn()}
function hwBtn(){const b=$('#mhwb');if(b)b.style.background=LS.g('hwon',0)?'var(--org)':''}
function hwTog(){const v=LS.g('hwon',0)?0:1;LS.s('hwon',v);hwBtn();hwOn();if(v&&MP.map.getZoom()<8)mToast('🛖 '+L2('Ζούμαρε για να δεις τα καταφύγια.','Zoom in to see the huts.'))}
let hwSeq=0;
async function hwOn(){const m=MP.map;if(!m||!MP.hwL)return;const s=++hwSeq;if(!LS.g('hwon',0)||m.getZoom()<8){MP.hwL.clearLayers();return}
 try{await hwLoad()}catch(e){return}if(s!==hwSeq||MP.map!==m||!MP.hwL)return;
 const b=m.getBounds(),n=b.getNorth(),so=b.getSouth(),w=b.getWest(),e=b.getEast(),c=m.getCenter(),big=m.getZoom()>=11;
 const A=HW.filter(x=>x.lat<n&&x.lat>so&&x.lon<e&&x.lon>w);A.sort((x,y)=>Math.hypot(x.lat-c.lat,x.lon-c.lng)-Math.hypot(y.lat-c.lat,y.lon-c.lng));MP.hwL.clearLayers();
 A.slice(0,220).forEach(x=>(big?L.marker([x.lat,x.lon],{icon:mapIcon(HWK[x.k][0],HWK[x.k][2],30)}):L.circleMarker([x.lat,x.lon],{radius:7,color:'#fff',weight:1.5,fillColor:HWK[x.k][2],fillOpacity:1})).on('click',ev=>{L.DomEvent.stop(ev);mTap('b',x.id)}).addTo(MP.hwL))}
{const _i=mItem;mItem=function(k,id){if(k!=='b')return _i(k,id);const x=HW&&HW[id];if(!x)return null;return{lat:x.lat,lon:x.lon,e:HWK[x.k][0],n:hwName(x),ele:x.el,sub:HWK[x.k][1]+' · '+hwCN(x.c)+(x.f?' · '+hwIc(x):'')}}}
{const _c=mCard;mCard=function(k,id){if(k==='b'&&!HW){hwLoad().then(()=>{if(MP.map)_c(k,id)}).catch(()=>{});return}return _c(k,id)}}
{const _i=csInit;csInit=function(){_i();hwInit()}}
