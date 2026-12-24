/* ===== Overland’s Habit · 🌦️ Δελτίο καιρού για offline + ένδειξη αλλαγής από το βαρόμετρο (Created by George Barbaris) =====
   Πηγή: MET Norway, Locationforecast 2.0 (CC BY 4.0, επιτρέπει και πωλούμενες εφαρμογές, χωρίς κλειδί).
   Όροι: έως 4 δεκαδικά στις συντεταγμένες (στέλνουμε 3, ~100 m), όχι νέο αίτημα πριν λήξει το προηγούμενο, απλό GET χωρίς δικές μας κεφαλίδες,
   φαίνεται η πηγή. Δεν ζητάμε τίποτα στο παρασκήνιο: μόνο όταν είναι ανοιχτή η σελίδα του καιρού.
   LS: ov_wfs [{id,n,lat,lon,t,exp,upd,S:[[ώρα,°C,υγρασία,hPa,m/s,μοίρες,βροχή mm,σύμβολο,ώρες]]}] έως 6 μέρη, ov_wfa = ενεργό. */
const WF_URL='https://api.met.no/weatherapi/locationforecast/2.0/compact',WF_MAX=6;let wfBusy=false,wfMsg='',wfDay=0;
const wfAll=()=>LS.g('wfs',[]),wfAct=()=>{const L=wfAll();return L.find(x=>x.id===LS.g('wfa',null))||L[0]||null};
const BFT=[.3,1.6,3.4,5.5,8,10.8,13.9,17.2,20.8,24.5,28.5,32.7],wfBf=v=>{let i=0;while(i<12&&v>=BFT[i])i++;return i};
const wfDir=d=>(LANG==='en'?['N','NE','E','SE','S','SW','W','NW']:['Β','ΒΑ','Α','ΝΑ','Ν','ΝΔ','Δ','ΒΔ'])[Math.round(d/45)%8];
function wfIco(s){s=s||'';const n=/_night/.test(s);if(/thunder/.test(s))return'⛈️';if(/snow/.test(s))return'🌨️';if(/sleet/.test(s))return'🌨️';if(/heavyrain/.test(s))return'🌧️';if(/rainshowers/.test(s))return'🌦️';if(/rain/.test(s))return'🌧️';if(/fog/.test(s))return'🌫️';if(/partlycloudy/.test(s))return n?'☁️':'⛅';if(/cloudy/.test(s))return'☁️';if(/fair/.test(s))return n?'🌙':'🌤️';if(/clearsky/.test(s))return n?'🌙':'☀️';return'·'}

function wfParse(j){const T=j&&j.properties&&j.properties.timeseries;if(!Array.isArray(T)||!T.length)return null;const S=[],r1=x=>x==null||!isFinite(x)?null:Math.round(x*10)/10;
 for(const x of T){const t=Date.parse(x.time),d=x.data&&x.data.instant&&x.data.instant.details;if(!t||!d||d.air_temperature==null)continue;const h=x.data.next_1_hours?1:x.data.next_6_hours?6:0,q=h===1?x.data.next_1_hours:h===6?x.data.next_6_hours:null;
  S.push([t,r1(d.air_temperature),r1(d.relative_humidity),r1(d.air_pressure_at_sea_level),r1(d.wind_speed),r1(d.wind_from_direction),q&&q.details?r1(q.details.precipitation_amount):null,q&&q.summary?q.summary.symbol_code:'',h])}
 return S.length?S:null}
async function wfGet(o,force){if(wfBusy)return;const old=wfAll().find(x=>x.id===o.id);if(old&&old.exp>Date.now()){wfMsg='✅ '+L2('Έχεις ήδη το πιο πρόσφατο δελτίο. Νέο βγαίνει στις ','You already have the latest bulletin. The next one is out at ')+wfHM(old.exp)+'.';return wfUI()}
 if(navigator.onLine===false){wfMsg=force?'📴 '+L2('Χωρίς internet. Βλέπεις το αποθηκευμένο δελτίο.','No internet. You are seeing the saved bulletin.'):'';return wfUI()}
 wfBusy=true;wfMsg='⏳ '+L2('Κατεβάζω το δελτίο…','Downloading the bulletin…');wfUI();const ac=new AbortController(),to=setTimeout(()=>ac.abort(),20000),c=x=>(Math.round(x*1000)/1000).toFixed(3);
 try{const alt=o.alt!=null&&isFinite(o.alt)&&o.alt>-400&&o.alt<8000?'&altitude='+Math.round(o.alt):'';const r=await fetch(`${WF_URL}?lat=${c(o.lat)}&lon=${c(o.lon)}${alt}`,{signal:ac.signal,credentials:'omit'});
  if(!r.ok)throw r.status;const j=await r.json(),S=wfParse(j);if(!S)throw 0;const ex=Date.parse(r.headers.get('expires')||'')||0,now=Date.now();
  const e={id:o.id,n:o.n,lat:o.lat,lon:o.lon,alt:o.alt,t:now,exp:Math.min(Math.max(ex,now+30*60000),now+3*3600000),upd:Date.parse(j.properties.meta&&j.properties.meta.updated_at)||now,S};
  const L=[e,...wfAll().filter(x=>x.id!==o.id)].slice(0,WF_MAX);LS.s('wfs',L);if(!wfAll().some(x=>x.id===o.id&&x.t===now))throw 'full';LS.s('wfa',o.id);wfDay=0;wfMsg='✅ '+L2('Σώθηκε. Το βλέπεις και χωρίς σήμα.','Saved. You can see it without signal too.')}
 catch(x){wfMsg='⚠️ '+(x===429||x===503?L2('Η υπηρεσία καιρού είναι φορτωμένη. Δοκίμασε σε λίγο.','The weather service is busy. Try again shortly.'):x==='full'?L2('Δεν χώρεσε στη μνήμη. Σβήσε ένα παλιό μέρος.','Not enough storage. Delete an old place.'):L2('Δεν κατέβηκε το δελτίο. Έλεγξε το σήμα και ξαναπάτα.','The bulletin did not download. Check your signal and tap again.'))}
 clearTimeout(to);wfBusy=false;wfUI()}
function wfHere(){if(!pos){startGeo();wfMsg='📡 '+L2('Περιμένω GPS… ξαναπάτα σε λίγο.','Waiting for GPS… tap again shortly.');return wfUI()}
 const near=wfAll().find(x=>dist(x,pos)<3000);wfGet(near?Object.assign({},near):{id:'w'+Date.now(),n:L2('Θέση μου','My location')+' '+pos.lat.toFixed(2)+', '+pos.lon.toFixed(2),lat:pos.lat,lon:pos.lon,alt:pos.alt},1)}
/* από κάρτα στον χάρτη */
function wfFor(lat,lon,n){const o=wfAll().find(x=>dist(x,{lat,lon})<500);LS.s('wfq',o?{id:o.id,n:o.n,lat:o.lat,lon:o.lon,alt:o.alt}:{id:'w'+Date.now(),n:n||L2('Σημείο','Point')+' '+lat.toFixed(2)+', '+lon.toFixed(2),lat,lon});go('t/wx')}
function wfSel(id){LS.s('wfa',id);wfDay=0;wfMsg='';wfUI()}
function wfRen(){const L=wfAll(),a=wfAct(),x=L.find(z=>a&&z.id===a.id);if(!x)return;const n=prompt(L2('Όνομα μέρους:','Place name:'),x.n);if(!n||!n.trim())return;x.n=n.trim();LS.s('wfs',L);wfUI()}
function wfDel(){const a=wfAct();if(!a||!confirm(L2('Να σβηστεί το δελτίο «','Delete the bulletin «')+a.n+'»;'))return;LS.s('wfs',wfAll().filter(x=>x.id!==a.id));LS.s('wfa',null);wfMsg='';wfUI()}
const wfHM=t=>new Date(t).toLocaleTimeString(LOC,{hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const wfDK=t=>{const d=new Date(t);return d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate()};
function wfUI(){const b=$('#wfbox');if(!b)return;const L=wfAll(),a=wfAct(),now=Date.now();let h=`<b>🌦️ ${L2('Δελτίο καιρού','Weather bulletin')}</b><div class="muted">${L2('Άνεμος, υγρασία, θερμοκρασία, βροχή, πίεση. Κατεβαίνει με internet και μένει στο κινητό για όταν δεν έχεις σήμα.','Wind, humidity, temperature, rain, pressure. Downloads with internet and stays on the phone for when you have no signal.')}</div>
 <div class="tools" style="margin-top:8px"><button class="btn p" ${wfBusy?'disabled':''} onclick="wfHere()">📍 ${L2('Δελτίο για εδώ','Bulletin for here')}</button>${a?`<button class="btn" ${wfBusy?'disabled':''} onclick="wfGet(Object.assign({},wfAct()),1)">↻ ${L2('Ανανέωση','Refresh')}</button>`:''}<button class="btn" onclick="go('map')">🗺️ ${L2('Άλλο μέρος: από τον χάρτη','Another place: from the map')}</button></div>`;
 if(wfMsg)h+=`<div class="note" id="wfm">${wfMsg}</div>`;
 if(!a){b.innerHTML=h+wfSrc();return}
 if(L.length>1)h+=`<select id="wfsel" onchange="wfSel(this.value)">${L.map(x=>`<option value="${x.id}" ${x.id===a.id?'selected':''}>${esc(x.n)}</option>`).join('')}</select>`;
 const age=(now-a.t)/3600000,F=a.S.filter(x=>x[0]>now-3600000*(x[8]||1));
 h+=`<div style="display:flex;gap:6px;align-items:center"><div style="flex:1"><b class="notr">${esc(a.n)}</b><div class="muted">${L2('κατέβηκε','downloaded')} ${tdt(a.t)}</div></div><button class="btn" onclick="wfRen()" aria-label="${L2('Όνομα','Name')}">✏️</button><button class="btn r" onclick="wfDel()" aria-label="${L2('Σβήσε','Delete')}">🗑</button></div>`;
 if(!F.length){b.innerHTML=h+`<div class="warn">${L2('Το δελτίο έληξε. Κατέβασε νέο όταν βρεις σήμα και στηρίξου στο βαρόμετρο.','This bulletin has expired. Download a new one when you find signal, and rely on the barometer.')}</div>`+wfSrc();return}
 if(age>=12)h+=`<div class="${age>=36?'warn':'note'}">⚠️ ${L2(`Δελτίο ${Math.round(age)} ωρών. Όσο παλιώνει, τόσο λιγότερο ισχύει.`,`Bulletin is ${Math.round(age)} hours old. The older it is, the less it holds.`)}</div>`;
 const w24=F.filter(x=>x[0]<now+24*3600000),mx=w24.reduce((m,x)=>x[4]>m[4]?x:m,w24[0]||F[0]),mn=w24.reduce((m,x)=>x[1]<m[1]?x:m,w24[0]||F[0]);
 h+=`<div class="kv" style="margin-top:6px"><span>${L2('Τώρα','Now')}</span><b>${wfIco(F[0][7])} ${f0(F[0][1])}°C · ${F[0][2]!=null?f0(F[0][2])+'%':'—'}</b><span>${L2('Δυνατότερος άνεμος, 24 ώρες','Strongest wind, 24 hours')}</span><b>${wfBf(mx[4])} Bf ${mx[5]!=null?wfDir(mx[5]):''} · ${wfHM(mx[0])}</b><span>${L2('Χαμηλότερη θερμοκρασία, 24 ώρες','Lowest temperature, 24 hours')}</span><b>${f0(mn[1])}°C · ${wfHM(mn[0])}</b></div>`;
 if(wfBf(mx[4])>=6)h+=`<div class="warn">💨 ${L2('Έρχονται 6 Bf και πάνω. Οι ριπές είναι πιο δυνατές από τον μέσο άνεμο. Μάζεψε τέντα, δέσε αντηρίδες, κλείσε σκηνή οροφής αν χρειαστεί.','6 Bf or more is coming. Gusts are stronger than the mean wind. Take in the awning, tie the guylines, close the rooftop tent if needed.')}</div>`;
 const D=[...new Set(F.map(x=>wfDK(x[0])))].map(k=>F.filter(x=>wfDK(x[0])===k));if(wfDay>=D.length)wfDay=0;
 h+=`<div class="seg" style="margin-top:8px;flex-wrap:nowrap;overflow-x:auto">${D.map((d,i)=>`<button style="flex:0 0 auto" class="${i===wfDay?'on':''}" onclick="wfDay=${i};wfUI()">${new Date(d[0][0]).toLocaleDateString(LOC,{weekday:'short',day:'numeric'})}</button>`).join('')}</div>
 <div style="overflow-x:auto"><table class="t" id="wft"><tr><th>${L2('Ώρα','Time')}</th><th></th><th>°C</th><th>${L2('Υγρ.','Hum.')}</th><th>Bf</th><th>mm</th><th>hPa</th></tr>${D[wfDay].filter((x,i)=>x[8]!==1||D[wfDay].length<10||new Date(x[0]).getHours()%2===0||i===0).map(x=>{const bf=wfBf(x[4]);return`<tr><td>${wfHM(x[0])}</td><td>${wfIco(x[7])}</td><td><b>${f0(x[1])}</b></td><td>${x[2]!=null?f0(x[2])+'%':'—'}</td><td class="${bf>=7?'bad':bf>=5?'mid':''}"><b>${bf}</b> ${x[5]!=null?wfDir(x[5]):''}</td><td>${x[6]?f1(x[6]):'—'}</td><td>${x[3]!=null?Math.round(x[3]):'—'}</td></tr>`}).join('')}</table></div>
 <div class="muted">${L2('Ο άνεμος είναι μέσος όρος στα 10 m, με την κατεύθυνση από όπου φυσάει. mm = βροχή ως την επόμενη ώρα (ή το επόμενο 6ωρο στις πιο μακρινές μέρες). Σε φαράγγι και κορυφή αλλάζει πολύ.','Wind is the 10 m mean, with the direction it blows from. mm = rain for the next hour (or next 6 hours on later days). In gorges and on ridges it differs a lot.')}</div>`;
 b.innerHTML=h+wfSrc()}
const wfSrc=()=>`<div class="muted" style="font-size:.75em;margin-top:6px">${L2('Δεδομένα','Data')}: <a href="https://www.met.no/en" target="_blank" rel="noopener" style="color:var(--yel)">MET Norway</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener" style="color:var(--yel)">CC BY 4.0</a> · ${L2('στρογγυλεμένα. Δεν αντικαθιστά τις επίσημες προειδοποιήσεις (ΕΜΥ, 112).','rounded. Does not replace official warnings (national weather service, 112).')}</div>`;

/* ---------- Βαρόμετρο: «αλλάζει ο καιρός;» ----------
   Συγκρίνει την πίεση με 3 ώρες πριν (ή όσο έχει, από 50 λεπτά και πάνω). Ίδια όρια με τους κανόνες της σελίδας: 1 · 3,5 · 6 hPa.
   Αν μετακινηθείς, η πίεση αλλάζει από το υψόμετρο και όχι από τον καιρό, οπότε δεν βγάζουμε συμπέρασμα. */
function wfVerdict(){const L=LS.g('baro',[]),last=L[L.length-1],now=Date.now();if(!last)return{k:'no'};if(now-last.t>2*3600000)return{k:'old',last};
 let ref=null,mv=false;for(let i=L.length-2;i>=0;i--){const x=L[i],dt=last.t-x.t;if(dt>4*3600000)break;
  if((x.h!==last.h)||(x.la!=null&&last.la!=null&&dist({lat:x.la,lon:x.lo},{lat:last.la,lon:last.lo})>1000)||(x.ga!=null&&last.ga!=null&&Math.abs(x.ga-last.ga)>60)){mv=true;break}
  if(dt>=50*60000){ref=x;if(dt>=3*3600000)break}}
 if(!ref)return{k:mv?'mv':'wait',last};const hrs=(last.t-ref.t)/3600000,d=last.q-ref.q,r=hrs<2.5?d/hrs*3:d;return{k:'ok',last,d,hrs,r}}
function wfVerdictHtml(){const v=wfVerdict();if(v.k==='no')return'';const box=(c,e,t,s)=>`<div class="res" id="wfv" data-k="${c}" style="border-color:var(--${c==='ok'?'grn':c==='mid'?'yel':c==='bad'?'red':'line'})"><div class="muted">${L2('Αλλάζει ο καιρός;','Is the weather changing?')}</div><div class="v ${c}" style="font-size:1.6em">${e} ${t}</div><div>${s}</div></div>`;
 if(v.k==='old')return box('','🕒',L2('Χρειάζεται μέτρηση','Needs a reading'),L2('Η τελευταία ένδειξη είναι πάνω από 2 ωρών.','The last reading is more than 2 hours old.'));
 if(v.k==='mv')return box('','🚙',L2('Μετακινήθηκες','You moved'),L2('Η πίεση άλλαξε από το υψόμετρο. Μείνε στο ίδιο μέρος 1 ώρα για σωστή ένδειξη.','Pressure changed because of altitude. Stay in one place for 1 hour for a valid reading.'));
 if(v.k==='wait')return box('','⏳',L2('Μαζεύω μετρήσεις','Collecting readings'),L2('Θέλω 1 ώρα στο ίδιο μέρος. Η πιο σίγουρη ένδειξη βγαίνει στις 3 ώρες.','I need 1 hour in the same place. The most reliable answer comes after 3 hours.'));
 const r=v.r,n=`${v.d>0?'+':''}${v.d.toFixed(1)} hPa ${L2('σε','in')} ${v.hrs<1.5?Math.round(v.hrs*60)+' '+L2('λεπτά','min'):f1(v.hrs)+' '+L2('ώρες','hours')}`+(v.hrs<2.5?' · '+L2('πρώτη εκτίμηση','early estimate'):'');
 if(r<=-6)return box('bad','⛈️',L2('ΝΑΙ, πολύ γρήγορα','YES, very fast'),n+'<br>'+L2('Έρχεται θύελλα. Βρες καταφύγιο τώρα.','A storm is coming. Find shelter now.'));
 if(r<=-3.5)return box('bad','🌬️',L2('ΝΑΙ, χαλάει γρήγορα','YES, worsening fast'),n+'<br>'+L2('Δυνατός άνεμος και μπόρες σε λίγες ώρες. Ασφάλισε το στρατόπεδο.','Strong wind and showers within hours. Secure the camp.'));
 if(r<=-1)return box('mid','🌦️',L2('ΝΑΙ, μάλλον χαλάει','YES, probably worsening'),n+'<br>'+L2('Αργή πτώση: πιθανή βροχή σε 12–24 ώρες.','Slow fall: rain is possible in 12–24 hours.'));
 if(r<1)return box('ok','✅',L2('ΟΧΙ, σταθερός','NO, steady'),n);
 if(r<3.5)return box('ok','🌤️',L2('ΝΑΙ, φτιάχνει','YES, improving'),n+'<br>'+L2('Αργή άνοδος: πιο σταθερός καιρός.','Slow rise: more settled weather.'));
 return box('mid','💨',L2('ΝΑΙ, φτιάχνει απότομα','YES, clearing quickly'),n+'<br>'+L2('Γρήγορη άνοδος: καθαρίζει, αλλά με δυνατό και ριπαίο άνεμο.','Fast rise: clearing, but with strong gusty wind.'))}
/* γραφική παράσταση των τελευταίων 24 ωρών από το ιστορικό */
function wfGraph(){const now=Date.now(),L=LS.g('baro',[]).filter(x=>x.t>now-24*3600000);if(L.length<2)return'';const W=300,H=90,q=L.map(x=>x.q),lo=Math.floor(Math.min(...q)-1),hi=Math.ceil(Math.max(...q)+1),X=t=>(4+(t-(now-24*3600000))/86400000*(W-8)).toFixed(1),Y=v=>(H-14-(v-lo)/(hi-lo)*(H-28)).toFixed(1);
 let d='';L.forEach((x,i)=>d+=(i&&x.t-L[i-1].t<3*3600000?'L':'M')+X(x.t)+' '+Y(x.q));
 return`<div style="margin-top:10px"><b>${L2('Καταγραφή 24 ωρών','24-hour record')}</b> <span class="muted">${L.length} ${L2('μετρήσεις','readings')}</span><svg id="wfg" viewBox="0 0 ${W} ${H}" style="width:100%;background:#141312;border-radius:10px;margin-top:4px"><path d="${d}" fill="none" stroke="#d97757" stroke-width="2.2"/>${L.map(x=>`<circle cx="${X(x.t)}" cy="${Y(x.q)}" r="1.6" fill="#e8b86d"/>`).join('')}<text x="4" y="11" font-size="9" fill="#a8a29e">${hi} hPa</text><text x="4" y="${H-3}" font-size="9" fill="#a8a29e">${lo} hPa · −24${L2('ω','h')}</text><text x="${W-4}" y="${H-3}" font-size="9" fill="#a8a29e" text-anchor="end">${L2('τώρα','now')}</text></svg></div>`}
function wfVUI(){const e=$('#wfvb');if(!e)return;const h=wfVerdictHtml()+wfGraph();if(e._h!==h){e._h=h;e.innerHTML=h}}

/* θέση δίπλα σε κάθε μέτρηση, για να ξέρουμε αν μετακινήθηκες */
function wfTag(){const L=LS.g('baro',[]),l=L[L.length-1];if(!l||l.la!=null||!pos||Date.now()-l.t>60000||Date.now()-(pos.t||0)>300000)return;l.la=+pos.lat.toFixed(4);l.lo=+pos.lon.toFixed(4);if(pos.alt!=null&&(pos.altAcc==null||pos.altAcc<25))l.ga=Math.round(pos.alt);LS.s('baro',L)}
{const _w=wxList;wxList=function(){wfTag();_w();wfVUI()}}
{const _a=brAuto;brAuto=function(v){_a(v);wfTag();wfVUI()}}
{const _wx=wx;wx=function(){_wx();const b=document.createElement('div');b.className='box';b.id='wfbox';M.insertBefore(b,M.firstChild);
 const r=$('#wxr');if(r){const e=document.createElement('div');e.id='wfvb';r.parentNode.insertBefore(e,r)}
 wfMsg='';wfDay=0;wfUI();wfVUI();const q=LS.g('wfq',null);if(q){LS.s('wfq',null);LS.s('wfa',q.id);wfGet(q,1)}else{const a=wfAct();if(a&&a.exp<Date.now())wfGet(Object.assign({},a))}
 const iv=setInterval(wfVUI,60000);TS.push(()=>clearInterval(iv))}}
