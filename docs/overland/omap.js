/* ===== Overland’s Habit · 🥾 Χάρτης μονοπατιών που κατεβαίνει για offline (Created by George Barbaris) =====
   Χάρτης: OpenFreeMap (© OpenMapTiles, δεδομένα © OpenStreetMap). Όροι: openfreemap.org/tos – κάθε offline κατέβασμα που ξεκινά ο χρήστης έως 3.000 πλακίδια και 50 MB, έως 4 παράλληλα.
   Ανάγλυφο και υψομετρικές καμπύλες: Terrain Tiles στο AWS (Mapzen/Tilezen, ανοιχτά δεδομένα EU-DEM, SRTM κ.ά.).
   Σχεδιάζεται με MapLibre GL μέσα στον ίδιο χάρτη Leaflet, άρα στίγματα και διαδρομές μένουν όπως είναι.
   Τα πλακίδια αποθηκεύονται σε IndexedDB «ov_tiles» (στο iPhone δεν υπάρχει service worker). */
const OM_MAXT=3000,OM_MAXB=50*1048576,OM_Z=14,OM_DZ=12,OM_TJ='https://tiles.openfreemap.org/planet',OM_DEM='https://s3.amazonaws.com/elevation-tiles-prod/terrarium/';
const OMDB={db:null,open(){return this.db?Promise.resolve(this.db):new Promise((ok,no)=>{const r=indexedDB.open('ov_tiles',1);r.onupgradeneeded=()=>{r.result.createObjectStore('t')};r.onsuccess=()=>{this.db=r.result;ok(this.db)};r.onerror=()=>no(r.error)})},
 get(k){return this.open().then(d=>new Promise(ok=>{const q=d.transaction('t').objectStore('t').get(k);q.onsuccess=()=>ok(q.result);q.onerror=()=>ok(null)})).catch(()=>null)},
 put(k,v){return this.open().then(d=>new Promise((ok,no)=>{const t=d.transaction('t','readwrite');t.objectStore('t').put(v,k);t.oncomplete=()=>ok();t.onerror=()=>no(t.error);t.onabort=()=>no(t.error)}))},
 del(ks){return this.open().then(d=>new Promise((ok,no)=>{const t=d.transaction('t','readwrite'),s=t.objectStore('t');ks.forEach(k=>s.delete(k));t.oncomplete=()=>ok();t.onerror=()=>no(t.error)}))}};

/* ---------- Φόρτωση βιβλιοθηκών μόνο όταν χρειαστούν ---------- */
let omLib=null,omTJ=null,omDem=null,omErr='';
const omScript=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error(u));document.head.appendChild(s)});
function omLoad(){return omLib||(omLib=(async()=>{const c=document.createElement('link');c.rel='stylesheet';c.href='lib/maplibre-gl.css';document.head.appendChild(c);
 await omScript('lib/maplibre-gl.js');await omScript('lib/leaflet-maplibre-gl.js');await omScript('lib/maplibre-contour.js');
 maplibregl.addProtocol('ovt',async(p,ac)=>{const k=p.url.slice(6),b=await OMDB.get(k);if(b)return{data:b};const r=await fetch(await omUrl(k),{signal:ac.signal});if(r.status===404||r.status===204)return{data:new ArrayBuffer(0)};if(!r.ok)throw new Error('HTTP '+r.status);return{data:await r.arrayBuffer()}});
 maplibregl.addProtocol('ovg',async p=>{const[f,r]=p.url.slice(6).split('/');try{const x=await fetch('lib/glyphs/'+(/Bold/i.test(f)?'bold':'regular')+'-'+r);if(x.ok)return{data:await x.arrayBuffer()}}catch(e){}return{data:new ArrayBuffer(0)}});
 omDem=new mlcontour.DemSource({url:'{z}/{x}/{y}',encoding:'terrarium',maxzoom:OM_DZ,worker:false,cacheSize:60,id:'ovdem'});
 const g=async(u,ac)=>{const b=await OMDB.get('d/'+u);if(b)return{data:new Blob([b],{type:'image/png'})};const r=await fetch(OM_DEM+u+'.png',{signal:ac.signal});if(!r.ok)throw new Error('DEM '+r.status);return{data:await r.blob()}};
 omDem.manager.getTile=g;omDem.setupMaplibre(maplibregl)})().catch(e=>{omLib=null;throw e}))}
/* Η διεύθυνση των πλακιδίων αλλάζει κάθε εβδομάδα: τη διαβάζουμε από το TileJSON και κρατάμε την τελευταία */
async function omTiles(){if(omTJ&&Date.now()-omTJ.t<6*3600000)return omTJ.u;try{const r=await fetch(OM_TJ);const j=await r.json();if(j.tiles&&/^https:\/\/tiles\.openfreemap\.org\//.test(j.tiles[0])){omTJ={u:j.tiles[0],t:Date.now()};LS.s('omtj',omTJ);return omTJ.u}}catch(e){}const o=LS.g('omtj',null);if(o)return o.u;throw new Error('offline')}
async function omUrl(k){const[t,z,x,y]=k.split('/');return t==='d'?`${OM_DEM}${z}/${x}/${y}.png`:(await omTiles()).replace('{z}',z).replace('{x}',x).replace('{y}',y)}

/* ---------- Ύφος χάρτη: μονοπάτια και χωματόδρομοι πρώτα ---------- */
const OMPOI={drinking_water:'🚰',water:'🚰',spring:'💧',fuel:'⛽',charging_station:'🔌',campsite:'⛺',camp_site:'⛺',caravan_site:'🚐',alpine_hut:'🛖',shelter:'🏚️',hospital:'🏥',clinic:'🏥',doctors:'🏥',pharmacy:'💊',police:'🚓',car_repair:'🔧',car:'🔧',grocery:'🛒',supermarket:'🛒',shop_grocery:'🛒',toilets:'🚻',viewpoint:'🏞️',ferry_terminal:'⛴️',picnic_site:'🧺',cave_entrance:'🕳️',dump_station:'🛢️',sanitary_dump_station:'🛢️',shower:'🚿',laundry:'🧺',veterinary:'🐾'};
/* Ινδία και γύρω: δεν ζωγραφίζουμε γραμμές συνόρων, γιατί οι χάρτες των γειτόνων διαφωνούν και η Ινδία αποσύρει εφαρμογές γι’ αυτό */
const OM_NOB={type:'Polygon',coordinates:[[[60,4],[100,4],[100,40],[60,40],[60,4]]]};
function omStyle(){const nm=LANG==='en'?['coalesce',['get','name:en'],['get','name:latin'],['get','name']]:['coalesce',['get','name:el'],['get','name']],w=(...a)=>['interpolate',['exponential',1.4],['zoom'],...a],R=['Noto Sans Regular'],B=['Noto Sans Bold'],
  road=(id,cls,col,cas,wd)=>[{id:id+'c',type:'line',source:'o','source-layer':'transportation',filter:['all',['in',['get','class'],['literal',cls]],['!=',['get','brunnel'],'tunnel']],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':cas,'line-width':wd(1.6)}},{id,type:'line',source:'o','source-layer':'transportation',filter:['in',['get','class'],['literal',cls]],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':col,'line-width':wd(0)}}];
 const pm=(k,d)=>['match',['get',k],...Object.entries(OMPOI).flatMap(([a,b])=>[a,b]),d],poi=pm('subclass',pm('class',''));
 return{version:8,glyphs:'ovg://{fontstack}/{range}.pbf',sources:{o:{type:'vector',tiles:['ovt://o/{z}/{x}/{y}'],minzoom:0,maxzoom:OM_Z,attribution:'<a href="https://openfreemap.org" target="_blank">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/" target="_blank">OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright" target="_blank">© OpenStreetMap</a>'},
  h:{type:'raster-dem',tiles:[omDem.sharedDemProtocolUrl],encoding:'terrarium',tileSize:256,minzoom:0,maxzoom:OM_DZ,attribution:'<a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank">Terrain Tiles</a>'},
  c:{type:'vector',tiles:[omDem.contourProtocolUrl({thresholds:{11:[100,500],12:[50,200],13:[50,200],14:[20,100]},elevationKey:'e',levelKey:'l',contourLayer:'c'})],minzoom:11,maxzoom:15}},
 layers:[{id:'bg',type:'background',paint:{'background-color':'#f3efe3'}},
  {id:'lc',type:'fill',source:'o','source-layer':'landcover',paint:{'fill-color':['match',['get','class'],'wood','#bcd6a4','grass','#dbe7bd','farmland','#eee8cd','sand','#f3e3b0','rock','#dcd8d0','ice','#eaf4fa','wetland','#c9e0d6','#e6e8d0'],'fill-opacity':.8}},
  {id:'lu',type:'fill',source:'o','source-layer':'landuse',filter:['in',['get','class'],['literal',['residential','suburb','neighbourhood','industrial','commercial']]],paint:{'fill-color':'#e4dcd2','fill-opacity':.7}},
  {id:'hs',type:'hillshade',source:'h',paint:{'hillshade-exaggeration':.42,'hillshade-shadow-color':'#5b4d3c','hillshade-accent-color':'#7a6a55'}},
  {id:'pk',type:'line',source:'o','source-layer':'park',minzoom:8,paint:{'line-color':'#4c8a4a','line-width':1.6,'line-dasharray':[4,2],'line-opacity':.7}},
  {id:'wa',type:'fill',source:'o','source-layer':'water',paint:{'fill-color':'#9cc7e4'}},
  {id:'ww',type:'line',source:'o','source-layer':'waterway',paint:{'line-color':'#5b9fcc','line-width':w(8,.6,14,2,18,6)}},
  {id:'ct',type:'line',source:'c','source-layer':'c',paint:{'line-color':'#a9713c','line-opacity':['match',['get','l'],1,.75,.4],'line-width':['match',['get','l'],1,1.2,.6]}},
  {id:'bd',type:'fill',source:'o','source-layer':'building',minzoom:14,paint:{'fill-color':'#c9bcae','fill-outline-color':'#a99b8c'}},
  {id:'rw',type:'line',source:'o','source-layer':'transportation',minzoom:9,filter:['in',['get','class'],['literal',['rail','transit']]],paint:{'line-color':'#777','line-width':1.4,'line-dasharray':[5,2]}},
  ...road('rm',['minor','service','busway','raceway'],'#fff','#a59a8b',d=>w(11,.5+d*.4,14,2.2+d,18,11+d)),
  ...road('rt',['tertiary'],'#fff6c8','#a8936a',d=>w(8,.6+d*.4,14,3.4+d,18,14+d)),
  ...road('rs',['secondary'],'#fbe28a','#a8853f',d=>w(7,.7+d*.5,14,4.2+d,18,16+d)),
  ...road('rp',['primary','trunk'],'#f6bd6a','#a9702f',d=>w(6,.8+d*.5,14,5+d,18,18+d)),
  ...road('rh',['motorway'],'#ec8a64','#9c4a2c',d=>w(5,1+d*.5,14,6+d,18,20+d)),
  {id:'tk0',type:'line',source:'o','source-layer':'transportation',minzoom:11,filter:['==',['get','class'],'track'],paint:{'line-color':'#fff','line-width':w(11,1.6,14,4,18,9),'line-opacity':.75}},
  {id:'tk',type:'line',source:'o','source-layer':'transportation',minzoom:11,filter:['==',['get','class'],'track'],paint:{'line-color':'#7a4a1e','line-width':w(11,.9,14,2.2,18,5),'line-dasharray':[4,1.2]}},
  {id:'pt0',type:'line',source:'o','source-layer':'transportation',minzoom:12,filter:['==',['get','class'],'path'],paint:{'line-color':'#fff','line-width':w(12,1.6,14,3.4,18,7),'line-opacity':.75}},
  {id:'pt',type:'line',source:'o','source-layer':'transportation',minzoom:12,filter:['==',['get','class'],'path'],paint:{'line-color':'#c22f2f','line-width':w(12,.9,14,1.9,18,4),'line-dasharray':[2,1.4]}},
  {id:'bo',type:'line',source:'o','source-layer':'boundary',filter:['all',['<=',['get','admin_level'],2],['!=',['get','maritime'],1],['!',['within',OM_NOB]]],paint:{'line-color':'#8a4f8a','line-width':w(4,.8,12,2.4),'line-dasharray':[5,2,1,2]}},
  {id:'ctl',type:'symbol',source:'c','source-layer':'c',filter:['>',['get','l'],0],minzoom:12,layout:{'symbol-placement':'line','text-field':['to-string',['get','e']],'text-font':R,'text-size':10},paint:{'text-color':'#8a5526','text-halo-color':'#f3efe3','text-halo-width':1.2}},
  {id:'wn',type:'symbol',source:'o','source-layer':'waterway',minzoom:12,layout:{'symbol-placement':'line','text-field':nm,'text-font':R,'text-size':11},paint:{'text-color':'#2c6a96','text-halo-color':'#fff','text-halo-width':1}},
  {id:'wl',type:'symbol',source:'o','source-layer':'water_name',filter:['==',['geometry-type'],'Point'],layout:{'text-field':nm,'text-font':R,'text-size':12,'text-max-width':7},paint:{'text-color':'#2c6a96','text-halo-color':'#d8ebf6','text-halo-width':1}},
  {id:'rn',type:'symbol',source:'o','source-layer':'transportation_name',minzoom:12,layout:{'symbol-placement':'line','text-field':['coalesce',nm,['get','ref']],'text-font':R,'text-size':11},paint:{'text-color':'#4a3b2a','text-halo-color':'#fff','text-halo-width':1.4}},
  {id:'mp',type:'symbol',source:'o','source-layer':'mountain_peak',minzoom:10,layout:{'text-field':['concat','▲ ',['coalesce',nm,''],['case',['has','ele'],['concat','\n',['to-string',['round',['get','ele']]],' m'],'']],'text-font':B,'text-size':11,'text-max-width':8},paint:{'text-color':'#5b3a1a','text-halo-color':'#fff','text-halo-width':1.3}},
  {id:'po',type:'symbol',source:'o','source-layer':'poi',minzoom:13,filter:['!=',poi,''],layout:{'icon-image':['concat','e:',poi],'icon-size':['interpolate',['linear'],['zoom'],13,.38,16,.6],'text-field':['step',['zoom'],'',15,['coalesce',nm,'']],'text-font':R,'text-size':11,'text-offset':[0,1.1],'text-anchor':'top','text-optional':true,'text-max-width':8},paint:{'text-color':'#3a3128','text-halo-color':'#fff','text-halo-width':1.3}},
  {id:'pl',type:'symbol',source:'o','source-layer':'place',filter:['!',['in',['get','class'],['literal',['continent','country','state','province']]]],layout:{'text-field':nm,'text-font':B,'text-size':['interpolate',['linear'],['zoom'],6,['match',['get','class'],'city',12,'town',10,9],10,['match',['get','class'],'city',17,'town',13,10],15,['match',['get','class'],'city',20,'town',17,14]],'text-max-width':8,'symbol-sort-key':['coalesce',['get','rank'],20]},paint:{'text-color':'#2a241d','text-halo-color':'#fff','text-halo-width':1.6}},
  {id:'pc',type:'symbol',source:'o','source-layer':'place',maxzoom:8,filter:['==',['get','class'],'country'],layout:{'text-field':nm,'text-font':B,'text-size':14,'text-max-width':7},paint:{'text-color':'#6b3f6b','text-halo-color':'#fff','text-halo-width':1.6}}]}}
function omImg(gl,id){if(!id.startsWith('e:')||gl.hasImage(id))return;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.beginPath();x.arc(32,32,29,0,7);x.fillStyle='#fffdf6';x.fill();x.lineWidth=3;x.strokeStyle='#8a7a66';x.stroke();x.font='36px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(id.slice(2),32,35);gl.addImage(id,x.getImageData(0,0,64,64),{pixelRatio:1})}

/* ---------- Στρώμα στον χάρτη ---------- */
const omA=()=>LS.g('oma',[]);
const omIn=(b,la,lo)=>la<=b.n&&la>=b.s&&lo>=b.w&&lo<=b.e;
/* Χωρίς internet, πάνω σε περιοχή που έχει κατέβει, ανοίγει μόνος του ο offline χάρτης */
function omLayK(){const k=LS.g('mlayer','topo');if(k==='topo'&&navigator.onLine===false&&omA().length)return'trail';return k}
async function omSet(k,save){if(save)LS.s('mlayer',k);if(!MP.map)return;const b=$('#mlayb');
 if(k!=='trail'){if(MP.gl){MP.map.removeLayer(MP.gl);MP.gl=null}if(MP.tl&&!MP.map.hasLayer(MP.tl))MP.tl.addTo(MP.map);if(b)b.textContent='🥾';return}
 if(MP.gl)return;const m=MP.map;try{await omLoad();if(MP.map!==m||MP.gl)return;const g=L.maplibreGL({style:omStyle(),maxZoom:19,fadeDuration:0,localIdeographFontFamily:false});g.addTo(m);MP.gl=g;const gl=g.getMaplibreMap();MP.map.setMaxZoom(18);
  gl.on('styleimagemissing',e=>omImg(gl,e.id));gl.on('error',e=>{omErr=String(e.error&&e.error.message||e);if(navigator.onLine===false&&!omHint){omHint=1;const c=m.getCenter();if(!omA().some(a=>omIn(a.b,c.lat,c.lng)))mToast('📴 '+L2('Χωρίς internet εδώ. Αυτή η περιοχή δεν έχει κατέβει.','No internet here. This area has not been downloaded.'))}});
  if(MP.tl)m.removeLayer(MP.tl);const e=$('#mld');if(e)e.style.display='none';if(b)b.textContent='⛰️'}
 catch(e){omErr=String(e&&e.message||e);if(MP.gl){try{m.removeLayer(MP.gl)}catch(x){}MP.gl=null}if(MP.tl&&MP.map===m&&!m.hasLayer(MP.tl))MP.tl.addTo(m);mToast('⚠️ '+L2('Ο χάρτης μονοπατιών δεν άνοιξε σε αυτό το κινητό.','The trail map did not open on this phone.'))}}
let omHint=0;
function omTog(){omHint=0;const t=MP.gl?'topo':'trail';omSet(t,1).then(()=>{if(MP.gl)mToast('🥾 '+L2('Χάρτης μονοπατιών: κόκκινο = μονοπάτι, καφέ διακεκομμένο = χωματόδρομος, λεπτές καφέ γραμμές = υψομετρικές καμπύλες.','Trail map: red = footpath, brown dashed = dirt track, thin brown lines = contours.'))})}

/* ---------- Κατέβασμα περιοχής ---------- */
function omKeys(b,z1=OM_Z){const K=[];const add=(t,z0,zz)=>{for(let z=z0;z<=zz;z++){const x0=t2x(b.w,z),x1=t2x(b.e,z),y0=t2y(b.n,z),y1=t2y(b.s,z);for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)K.push(`${t}/${z}/${x}/${y}`)}};add('o',0,z1);
 /* το ανάγλυφο θέλει και τα γειτονικά πλακίδια για συνεχείς καμπύλες */
 const D=[];for(let z=5;z<=OM_DZ;z++){const m=z>=9?1:0,N=2**z-1,x0=Math.max(0,t2x(b.w,z)-m),x1=Math.min(N,t2x(b.e,z)+m),y0=Math.max(0,t2y(b.n,z)-m),y1=Math.min(N,t2y(b.s,z)+m);for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)D.push(`d/${z}/${x}/${y}`)}
 return K.concat(D)}
const omKm=b=>[dist({lat:(b.n+b.s)/2,lon:b.w},{lat:(b.n+b.s)/2,lon:b.e})/1000,dist({lat:b.n,lon:b.w},{lat:b.s,lon:b.w})/1000];
function omBox(){const b=offView();return b}
let OMR=null;
/* μέσο μέγεθος πλακιδίου ανά επίπεδο (KB), μετρημένο στην Ελλάδα· οι πόλεις βγαίνουν μεγαλύτερες */
const OM_KB=[80,220,1560,1190,775,370,250,270,180,150,96,48,25,14,10],omKB=K=>K.reduce((a,k)=>a+(k[0]==='d'?130:OM_KB[+k.split('/')[1]]||10),0);
function omPanel(){if(!MP.map)return;MP.card=null;const b=omBox(),[w,h]=omKm(b),big=w*h>40000,K=big?[]:omKeys(b),ov=K.filter(k=>k[0]==='o').length,ok=!big&&K.length<=OM_MAXT,A=omA();
 $('#mbar').innerHTML=`<div class="msh"><div style="display:flex;justify-content:space-between;align-items:center"><b>⬇️ ${L2('Offline χάρτης με μονοπάτια','Offline map with trails')}</b><button class="hb" onclick="mBarHome()">✖</button></div>
 <div class="muted" style="font-size:.8em">${L2('Κατεβαίνει ό,τι βλέπεις τώρα στην οθόνη: δρόμοι, χωματόδρομοι, μονοπάτια, υψομετρικές καμπύλες, νερό, καύσιμα. Προτίμησε WiFi.','Downloads what you see on screen now: roads, dirt tracks, footpaths, contours, water, fuel. WiFi is best.')}</div>
 <div class="mg" style="grid-template-columns:1fr"><button class="o" ${ok&&!OMR?'':'disabled style="opacity:.45"'} onclick="omGet()">⬇️ ${L2('Κατέβασε αυτή την περιοχή','Download this area')} · ${f0(w)}×${f0(h)} km${ok?`<br><small>~${f0(Math.max(1,omKB(K)/1024))} MB</small>`:''}</button></div>
 ${ok?'':`<div class="note" style="margin-top:6px;font-size:.85em">${L2('Πολύ μεγάλη περιοχή για ένα κατέβασμα. Ζούμαρε πιο κοντά και κατέβασέ τη σε κομμάτια.','Too large for one download. Zoom in and download it in parts.')}</div>`}
 <div id="omp" style="font-size:.85em;margin-top:6px"></div>
 ${A.length?`<div style="margin-top:6px;max-height:26vh;overflow:auto">${A.map((a,i)=>`<div class="wp" style="margin:4px 0"><b style="flex:1;font-size:.85em">🟩 <span class="notr">${esc(a.n)}</span><br><small class="muted">${f0(a.mb)} MB · ${new Date(a.t).toLocaleDateString(LOC)}</small></b><button class="btn" onclick="omGo(${i})" aria-label="${L2('Δείξε','Show')}">🗺️</button><button class="btn r" onclick="omDel(${i})" aria-label="${L2('Σβήσε','Delete')}">🗑</button></div>`).join('')}</div>`:''}
 ${window.NATIVE_APP?'':`<button class="btn" style="width:100%;margin-top:6px" onclick="offPanel()">⛰️ ${L2('Ορεινός χάρτης offline','Mountain map offline')}</button>`}</div>`;if(OMR)omProg()}
function omProg(){const p=$('#omp');if(p&&OMR)p.innerHTML=`⏳ ${f0(OMR.d/OMR.n*100)}% · ${f1(OMR.b/1048576)} MB <button class="btn" style="padding:4px 10px" onclick="OMR&&(OMR.stop=1)">✖ ${L2('Σταμάτα','Stop')}</button><div class="muted">${L2('Άφησε την οθόνη ανοιχτή σε αυτή τη σελίδα.','Keep the screen on and stay on this page.')}</div>`}
async function omGet(){if(OMR||!MP.map)return;if(navigator.onLine===false){const p=$('#omp');if(p)p.textContent='📴 '+L2('Θέλει internet.','Needs internet.');return}
 const b=omBox(),K=omKeys(b);if(K.length>OM_MAXT)return;const c=MP.map.getCenter(),m=MP.map;
 const nm=prompt(L2('Όνομα περιοχής:','Area name:'),L2('Περιοχή','Area')+' '+(omA().length+1)+' ('+c.lat.toFixed(2)+', '+c.lng.toFixed(2)+')');if(nm===null)return;
 try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
 OMR={d:0,n:K.length,b:0,nb:0,bad:0,stop:0,full:0};wake(1);omProg();let i=0,fail=0;
 const one=async k=>{if(await OMDB.get(k))return;for(let t=0;t<3;t++){try{const r=await fetch(await omUrl(k));if(r.status===404||r.status===204||r.status===403&&k[0]==='d'){await OMDB.put(k,new ArrayBuffer(0));return}if(!r.ok)throw r.status;const a=await r.arrayBuffer();OMR.b+=a.byteLength;OMR.nb+=k[0]==='o'?a.byteLength:0;try{await OMDB.put(k,a)}catch(e){OMR.full=1;OMR.stop=1}return}catch(e){await new Promise(x=>setTimeout(x,700*(t+1)))}}OMR.bad++;if(++fail>25)OMR.stop=1};
 const work=async()=>{while(i<K.length&&!OMR.stop){if(OMR.nb>OM_MAXB){OMR.stop=2;break}await one(K[i++]);OMR.d++;if(OMR.d%10===0)omProg()}};
 await Promise.all([work(),work(),work(),work()]);const R=OMR;OMR=null;wake(0);
 const done=!R.stop&&R.bad<=K.length*.02;if(done){const A=omA();A.push({n:nm.trim()||L2('Περιοχή','Area'),b,mb:Math.max(1,Math.round(R.b/1048576)),t:Date.now(),c:K.length});LS.s('oma',A)}else await omFree(b);
 if(MP.map!==m)return;omDraw();omPanel();const p=$('#omp');if(p)p.innerHTML=done?'✅ '+L2('Έτοιμο. Ανοίγει μόνο του όταν δεν έχεις internet.','Ready. It opens by itself when you have no internet.'):R.full?'⚠️ '+L2('Δεν χωράει άλλο στο κινητό. Σβήσε μια παλιά περιοχή.','No more room on the phone. Delete an old area.'):R.stop===1&&fail<=25?'⏹ '+L2('Σταμάτησε. Δεν κρατήθηκε τίποτα.','Stopped. Nothing was kept.'):R.stop===2?'⚠️ '+L2('Πάνω από 50 MB. Ζούμαρε πιο κοντά και ξαναπάτα.','Over 50 MB. Zoom in and try again.'):'⚠️ '+L2('Χάθηκε το σήμα. Δοκίμασε ξανά.','Signal was lost. Try again.');
 if(done&&!MP.gl)omSet('trail',1)}
/* σβήνει τα πλακίδια μιας περιοχής που δεν τα χρειάζεται άλλη */
async function omFree(b){const keep=new Set();omA().forEach(a=>omKeys(a.b).forEach(k=>keep.add(k)));await OMDB.del(omKeys(b).filter(k=>!keep.has(k))).catch(()=>{})}
async function omDel(i){const A=omA(),a=A[i];if(!a||!confirm(L2('Να σβηστεί η offline περιοχή «','Delete offline area «')+a.n+'»;'))return;A.splice(i,1);LS.s('oma',A);await omFree(a.b);if(MP.map){omDraw();omPanel()}}
function omGo(i){const a=omA()[i];if(!a||!MP.map)return;MP.map.fitBounds([[a.b.s,a.b.w],[a.b.n,a.b.e]]);omSet('trail',1)}
function omDraw(){if(!MP.map)return;if(MP.omL)MP.omL.clearLayers();else MP.omL=L.layerGroup().addTo(MP.map);omA().forEach(a=>L.rectangle([[a.b.s,a.b.w],[a.b.n,a.b.e]],{color:'#5f9e7a',weight:2,dashArray:'6 6',fill:false,interactive:false}).addTo(MP.omL))}

/* ---------- Υψόμετρο από το ανάγλυφο (offline αν έχει κατέβει) ---------- */
const OMH=new Map();
async function omHgt(z,x,y){const k=`d/${z}/${x}/${y}`;if(OMH.has(k))return OMH.get(k);let b=await OMDB.get(k);if(!b){const r=await fetch(await omUrl(k));if(!r.ok)throw new Error('DEM '+r.status);b=await r.arrayBuffer()}if(!b.byteLength)throw new Error('DEM');
 const u=URL.createObjectURL(new Blob([b],{type:'image/png'}));try{const im=new Image();await new Promise((ok,no)=>{im.onload=ok;im.onerror=no;im.src=u});const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d',{willReadFrequently:true,colorSpace:'srgb'});g.drawImage(im,0,0);const d=g.getImageData(0,0,256,256).data,H=new Float32Array(65536);for(let i=0;i<65536;i++)H[i]=d[i*4]*256+d[i*4+1]+d[i*4+2]/256-32768;if(OMH.size>12)OMH.clear();OMH.set(k,H);return H}finally{URL.revokeObjectURL(u)}}
async function omEle(lat,lon,z=OM_DZ){const N=2**z*256,s=Math.sin(lat*Math.PI/180),px=(lon+180)/360*N-.5,py=(.5-Math.log((1+s)/(1-s))/(4*Math.PI))*N-.5,x0=Math.floor(px),y0=Math.floor(py),fx=px-x0,fy=py-y0,at=async(x,y)=>(await omHgt(z,x>>8,y>>8))[(y&255)*256+(x&255)];
 const[a,b,c,d]=await Promise.all([at(x0,y0),at(x0+1,y0),at(x0,y0+1),at(x0+1,y0+1)]);return a*(1-fx)*(1-fy)+b*fx*(1-fy)+c*(1-fx)*fy+d*fx*fy}
