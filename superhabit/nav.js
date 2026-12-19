/* Superintendent's Habit — Precision GPS fix, compass, barometer and weather; stamped on inspections, job orders and reports.
   © 2026 Barbaris Maritime · Created by Capt. George Barbaris.
   Offline first: position from the phone's GNSS receiver, barometer trend and the user's own observations.
   Online (only when the user taps Forecast): wind, gusts, waves and pressure from Open-Meteo, position rounded to ~1 km. */
const NX={
en:{card:"Position & weather",fix:"Take precision fix",fixing:"Taking fix… stay outside, open sky",noFix:"No fix yet",acc:"accuracy",smp:"samples",comp:"Phone compass",hdg:"Ship's heading (gyro)",baro:"Barometer",trend:"3-h trend",noBaro:"Barometer is read inside the iPhone app. You can type the ship's barometer.",shipBaro:"Ship's barometer (hPa)",obs:"Own observation",wdir:"Wind from",bft:"Beaufort",sea:"Sea state (Douglas)",swell:"Swell (m)",vis:"Visibility",fc:"Forecast (online)",fcNote:"Only when you tap: position rounded to ~1 km is sent to Open-Meteo.",fcOff:"No internet – using barometer and own observation.",now:"Now",in6:"+6 h",in12:"+12 h",in24:"+24 h",wind:"Wind",gust:"gusts",wave:"Waves",temp:"Air",stamp:"Stamped on new inspections and job orders",denied:"Location permission not granted: Settings → Superintendent → Location → While Using.",
 tr:["Rapid fall – gale or storm likely within 6–12 h","Falling fast – strong wind likely","Falling – weather deteriorating","Steady – no big change","Rising – improving","Rising fast – strong wind possible after a low","Not enough readings yet (needs 3 h)"],
 visO:["Good (> 5 nm)","Moderate (2–5 nm)","Poor (0.5–2 nm)","Fog (< 0.5 nm)"],repPos:"Position",repWx:"Weather"},
el:{card:"Στίγμα & καιρός",fix:"Λήψη στίγματος ακριβείας",fixing:"Λήψη στίγματος… μείνε έξω, με ανοιχτό ουρανό",noFix:"Δεν υπάρχει στίγμα ακόμα",acc:"ακρίβεια",smp:"δείγματα",comp:"Πυξίδα κινητού",hdg:"Πορεία πλοίου (gyro)",baro:"Βαρόμετρο",trend:"Τάση 3 ωρών",noBaro:"Το βαρόμετρο διαβάζεται μέσα στην εφαρμογή iPhone. Μπορείς να γράψεις το βαρόμετρο του πλοίου.",shipBaro:"Βαρόμετρο πλοίου (hPa)",obs:"Δική μου παρατήρηση",wdir:"Άνεμος από",bft:"Μποφόρ",sea:"Κατάσταση θάλασσας (Douglas)",swell:"Αποθαλασσία (m)",vis:"Ορατότητα",fc:"Πρόγνωση (online)",fcNote:"Μόνο όταν πατήσεις: η θέση, στρογγυλεμένη ~1 km, στέλνεται στο Open-Meteo.",fcOff:"Χωρίς internet – καιρός από βαρόμετρο και δική σου παρατήρηση.",now:"Τώρα",in6:"+6 ώρες",in12:"+12 ώρες",in24:"+24 ώρες",wind:"Άνεμος",gust:"ριπές",wave:"Κύμα",temp:"Αέρας",stamp:"Μπαίνει αυτόματα σε νέες επιθεωρήσεις και job orders",denied:"Δεν δόθηκε άδεια θέσης: Ρυθμίσεις → Superintendent → Τοποθεσία → Κατά τη χρήση.",
 tr:["Ραγδαία πτώση – θυελλώδεις άνεμοι πιθανοί σε 6–12 ώρες","Γρήγορη πτώση – πιθανός δυνατός άνεμος","Πτώση – ο καιρός χαλάει","Σταθερό – καμία μεγάλη αλλαγή","Άνοδος – βελτίωση","Γρήγορη άνοδος – πιθανός δυνατός άνεμος μετά το χαμηλό","Λίγες μετρήσεις ακόμα (χρειάζεται 3 ώρες)"],
 visO:["Καλή (> 5 nm)","Μέτρια (2–5 nm)","Κακή (0,5–2 nm)","Ομίχλη (< 0,5 nm)"],repPos:"Στίγμα",repWx:"Καιρός"},
fil:{card:"Posisyon at panahon",fix:"Kumuha ng tumpak na posisyon",fixing:"Kumukuha ng posisyon… manatili sa labas, bukas ang langit",noFix:"Wala pang posisyon",acc:"katumpakan",smp:"sample",comp:"Compass ng telepono",hdg:"Heading ng barko (gyro)",baro:"Barometer",trend:"Trend sa 3 oras",noBaro:"Nababasa ang barometer sa iPhone app. Maaari mong i-type ang barometer ng barko.",shipBaro:"Barometer ng barko (hPa)",obs:"Sariling obserbasyon",wdir:"Hangin mula sa",bft:"Beaufort",sea:"Kalagayan ng dagat (Douglas)",swell:"Swell (m)",vis:"Visibility",fc:"Forecast (online)",fcNote:"Kapag pinindot mo lang: ipinapadala sa Open-Meteo ang posisyon (bilugan sa ~1 km).",fcOff:"Walang internet – barometer at sariling obserbasyon ang gamit.",now:"Ngayon",in6:"+6 oras",in12:"+12 oras",in24:"+24 oras",wind:"Hangin",gust:"bugso",wave:"Alon",temp:"Hangin °C",stamp:"Awtomatikong nakatala sa bagong inspeksyon at job order",denied:"Walang pahintulot sa lokasyon: Settings → Superintendent → Location → While Using.",
 tr:["Mabilis na pagbaba – posibleng gale o bagyo sa 6–12 oras","Mabilis na bumababa – malakas na hangin","Bumababa – lumalala ang panahon","Matatag – walang malaking pagbabago","Tumataas – gumaganda","Mabilis na tumataas – posibleng malakas na hangin","Kulang pa ang readings (kailangan ng 3 oras)"],
 visO:["Maganda (> 5 nm)","Katamtaman (2–5 nm)","Mahina (0.5–2 nm)","Hamog (< 0.5 nm)"],repPos:"Posisyon",repWx:"Panahon"},
ru:{card:"Координаты и погода",fix:"Точное определение места",fixing:"Определение места… будьте снаружи, открытое небо",noFix:"Координат пока нет",acc:"точность",smp:"замеров",comp:"Компас телефона",hdg:"Курс судна (гиро)",baro:"Барометр",trend:"Тенденция 3 ч",noBaro:"Барометр читается в приложении iPhone. Можно ввести судовой барометр.",shipBaro:"Судовой барометр (гПа)",obs:"Собственное наблюдение",wdir:"Ветер с",bft:"Бофорт",sea:"Волнение (Дуглас)",swell:"Зыбь (м)",vis:"Видимость",fc:"Прогноз (онлайн)",fcNote:"Только по нажатию: координаты, округлённые до ~1 км, отправляются в Open-Meteo.",fcOff:"Нет интернета – по барометру и собственному наблюдению.",now:"Сейчас",in6:"+6 ч",in12:"+12 ч",in24:"+24 ч",wind:"Ветер",gust:"порывы",wave:"Волна",temp:"Воздух",stamp:"Добавляется в новые инспекции и заказы работ",denied:"Нет доступа к геопозиции: Настройки → Superintendent → Геопозиция → При использовании.",
 tr:["Резкое падение – шторм вероятен через 6–12 ч","Быстрое падение – вероятен сильный ветер","Падение – погода ухудшается","Стабильно – без больших изменений","Рост – улучшение","Быстрый рост – возможен сильный ветер после циклона","Мало данных (нужно 3 ч)"],
 visO:["Хорошая (> 5 миль)","Умеренная (2–5 миль)","Плохая (0,5–2 мили)","Туман (< 0,5 мили)"],repPos:"Место",repWx:"Погода"},
uk:{card:"Координати та погода",fix:"Точне визначення місця",fixing:"Визначення місця… будьте надворі, відкрите небо",noFix:"Координат ще немає",acc:"точність",smp:"замірів",comp:"Компас телефона",hdg:"Курс судна (гіро)",baro:"Барометр",trend:"Тенденція 3 год",noBaro:"Барометр читається в застосунку iPhone. Можна ввести судновий барометр.",shipBaro:"Судновий барометр (гПа)",obs:"Власне спостереження",wdir:"Вітер з",bft:"Бофорт",sea:"Хвилювання (Дуглас)",swell:"Брижі (м)",vis:"Видимість",fc:"Прогноз (онлайн)",fcNote:"Лише після натискання: координати, округлені до ~1 км, надсилаються до Open-Meteo.",fcOff:"Немає інтернету – за барометром і власним спостереженням.",now:"Зараз",in6:"+6 год",in12:"+12 год",in24:"+24 год",wind:"Вітер",gust:"пориви",wave:"Хвиля",temp:"Повітря",stamp:"Додається до нових інспекцій і замовлень робіт",denied:"Немає доступу до геопозиції: Параметри → Superintendent → Геопозиція → Під час використання.",
 tr:["Різке падіння – шторм імовірний за 6–12 год","Швидке падіння – імовірний сильний вітер","Падіння – погода погіршується","Стабільно – без великих змін","Зростання – покращення","Швидке зростання – можливий сильний вітер після циклону","Замало даних (потрібно 3 год)"],
 visO:["Добра (> 5 миль)","Помірна (2–5 миль)","Погана (0,5–2 милі)","Туман (< 0,5 милі)"],repPos:"Місце",repWx:"Погода"}};
function NT(k){const d=NX[S.set.lang]||NX.en;return d[k]!=null?d[k]:NX.en[k]}
const PTS=["N","NE","E","SE","S","SW","W","NW"];
function ddm(v,lat){const h=lat?(v>=0?"N":"S"):(v>=0?"E":"W");v=Math.abs(v);const d=Math.floor(v),m=(v-d)*60;return `${lat?String(d).padStart(2,"0"):String(d).padStart(3,"0")}°${m.toFixed(3).padStart(6,"0")}'${h}`}
function pt8(deg){return PTS[Math.round(((deg%360)+360)%360/45)%8]}
function bftOf(kn){const L=[1,4,7,11,17,22,28,34,41,48,56,64];let b=0;while(b<12&&kn>=L[b])b++;return b}

const NAV={fix:null,hd:null,hPa:null,busy:false,wx:null,
 /* --- precision fix: several GNSS samples, weighted by 1/accuracy² --- */
 take(done,sec){if(this.busy||!navigator.geolocation){done&&done(this.fix);return}this.busy=true;const smp=[];let id=null,tm=null;const t0=Date.now();
  const end=()=>{if(!this.busy)return;if(id!=null)navigator.geolocation.clearWatch(id);clearTimeout(tm);clearTimeout(this.idle);this.busy=false;
   if(smp.length){const best=Math.min(...smp.map(s=>s.acc)),use=smp.filter(s=>s.acc<=Math.max(best*1.5,best+3));let w=0,la=0,lo=0;use.forEach(s=>{const k=1/Math.max(s.acc,1)**2;w+=k;la+=s.lat*k;lo+=s.lon*k});
    this.fix={lat:la/w,lon:lo/w,acc:Math.max(1,Math.round(best/Math.sqrt(use.length)*10)/10),n:use.length,t:Date.now(),spd:use[use.length-1].spd,cog:use[use.length-1].cog};S.set.fix=this.fix;save()}
   done&&done(this.fix);if(typeof render==="function"&&!document.getElementById("modal"))navRefresh()};
  id=navigator.geolocation.watchPosition(p=>{const c=p.coords;if(!(c.accuracy>=0))return;smp.push({lat:c.latitude,lon:c.longitude,acc:c.accuracy,spd:c.speed,cog:c.heading});
    clearTimeout(this.idle);this.idle=setTimeout(end,8000);const good=smp.filter(s=>s.acc<=10).length;navRefresh(smp.length);if((good>=8&&Date.now()-t0>6000)||smp.length>=40)end()},
   e=>{this.err=e&&e.code===1?"denied":"na";end()},{enableHighAccuracy:true,maximumAge:0,timeout:30000});
  tm=setTimeout(end,(sec||25)*1000)},
 /* --- compass --- */
 compass(){if(this.cOn)return;const go=()=>{this.cOn=true;window.addEventListener("deviceorientation",e=>{let h=null;if(e.webkitCompassHeading!=null)h=e.webkitCompassHeading;else if(e.absolute&&e.alpha!=null)h=(360-e.alpha)%360;if(h!=null){this.hd=h;const el=document.getElementById("navHd");if(el)el.textContent=`${Math.round(h).toString().padStart(3,"0")}° ${pt8(h)}`}},true)};
  try{if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission)DeviceOrientationEvent.requestPermission().then(go).catch(()=>{});else go()}catch(e){go()}},
 /* --- barometer (native) + log for trend --- */
 baro(){if(this.bOn||!window.nativeBaro)return;this.bOn=true;document.addEventListener("nativebaro",e=>{const d=e.detail||{};if(d.err){this.bErr=d.err;return}if(!d.hPa)return;this.hPa=d.hPa;baroLog(d.hPa,0);const el=document.getElementById("navP");if(el)el.textContent=d.hPa.toFixed(1)+" hPa"});nativeBaro.start()},
 /* --- what goes on a report --- */
 stamp(){const f=(this.fix&&Date.now()-this.fix.t<30*60e3)?this.fix:null,o=S.set.obs||{},b=baroNow(),tr=baroTrend();
  const s={t:Date.now()};if(f){s.lat=f.lat;s.lon=f.lon;s.acc=f.acc}if(o.hdg!==""&&o.hdg!=null)s.hdg=o.hdg;if(b)s.hPa=b;if(tr!=null)s.tr=tr;
  if(o.t&&Date.now()-o.t<6*3600e3){["wd","bft","sea","sw","vis"].forEach(k=>{if(o[k]!==""&&o[k]!=null)s[k]=o[k]})}
  const w=this.wx||S.set.wx;if(w&&Math.abs(Date.now()-w.t)<3*3600e3&&w.now)s.fc=w.now;return s},
 auto(cb){if(this.fix&&Date.now()-this.fix.t<10*60e3){cb&&cb(this.stamp());return}if(!navigator.geolocation)return;this.take(()=>cb&&cb(this.stamp()),15)},
 /* --- online forecast (only on tap) --- */
 async forecast(){const f=this.fix||S.set.fix;if(!f)throw new Error("nofix");const la=f.lat.toFixed(2),lo=f.lon.toFixed(2);
  const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),9000);
  try{const u1=`https://api.open-meteo.com/v1/forecast?latitude=${la}&longitude=${lo}&hourly=wind_speed_10m,wind_gusts_10m,wind_direction_10m,pressure_msl,temperature_2m,visibility&wind_speed_unit=kn&forecast_days=2&timezone=auto`,
    u2=`https://marine-api.open-meteo.com/v1/marine?latitude=${la}&longitude=${lo}&hourly=wave_height,wave_direction,wave_period,swell_wave_height&forecast_days=2&timezone=auto`;
   const [a,b]=await Promise.all([fetch(u1,{signal:ctl.signal}).then(r=>r.json()),fetch(u2,{signal:ctl.signal}).then(r=>r.json()).catch(()=>null)]);
   const H=a.hourly,now=Date.now(),i0=Math.max(0,H.time.findIndex(x=>new Date(x).getTime()>=now-30*60e3));
   const pick=k=>{const i=Math.min(i0+k,H.time.length-1);const o={h:k,ws:Math.round(H.wind_speed_10m[i]),wg:Math.round(H.wind_gusts_10m[i]),wd:Math.round(H.wind_direction_10m[i]),p:Math.round(H.pressure_msl[i]),ta:Math.round(H.temperature_2m[i]),vis:H.visibility?H.visibility[i]:null};
    if(b&&b.hourly){const j=Math.min(i0+k,b.hourly.time.length-1);o.hs=b.hourly.wave_height[j];o.dir=b.hourly.wave_direction[j];o.tp=b.hourly.wave_period[j];o.sw=b.hourly.swell_wave_height[j]}return o};
   this.wx={t:now,now:pick(0),f:[pick(6),pick(12),pick(24)]};S.set.wx=this.wx;save();return this.wx}finally{clearTimeout(tm)}}
};
function baroLog(p,man){const l=S.set.baro||(S.set.baro=[]),la=l[l.length-1];if(!man&&la&&Date.now()-la.t<10*60e3)return;l.push({t:Date.now(),p:Math.round(p*10)/10,m:man?1:0});S.set.baro=l.filter(x=>Date.now()-x.t<3*86400e3).slice(-400);save()}
function baroNow(){if(NAV.hPa)return Math.round(NAV.hPa*10)/10;const l=S.set.baro||[],la=l[l.length-1];return la&&Date.now()-la.t<3*3600e3?la.p:null}
function baroTrend(){const l=S.set.baro||[];if(l.length<2)return null;const la=l[l.length-1],old=l.filter(x=>la.t-x.t>=2.5*3600e3&&la.t-x.t<=3.5*3600e3);if(!old.length)return null;return Math.round((la.p-old[old.length-1].p)*10)/10}
function trendTx(d){const T=NT("tr");if(d==null)return T[6];if(d<=-6)return T[0];if(d<=-3.5)return T[1];if(d<=-1.5)return T[2];if(d<1.5)return T[3];if(d<3.5)return T[4];return T[5]}
function fixTx(s){if(!s||s.lat==null)return "";return `${ddm(s.lat,1)} ${ddm(s.lon,0)} ±${s.acc} m`}
function wxTx(s){if(!s)return "";const p=[];
 if(s.hdg!=null)p.push(`Hdg ${String(Math.round(s.hdg)).padStart(3,"0")}°`);
 if(s.wd||s.bft!=null&&s.bft!=="")p.push(`${NT("wind")} ${s.wd||""} ${s.bft!=null&&s.bft!==""?s.bft+" Bft":""}`.replace(/\s+/g," ").trim());
 if(s.sea!=null&&s.sea!=="")p.push(`Douglas ${s.sea}`);if(s.sw)p.push(`Swell ${s.sw} m`);if(s.vis!=null&&s.vis!=="")p.push(`Vis ${NT("visO")[s.vis]}`);
 if(s.hPa)p.push(`${s.hPa} hPa${s.tr!=null?` (${s.tr>0?"+":""}${s.tr}/3h)`:""}`);
 if(s.fc){const f=s.fc;p.push(`Fcst ${pt8(f.wd)} ${f.ws} kn (${bftOf(f.ws)} Bft) ${NT("gust")} ${f.wg}`+(f.hs!=null?` · ${NT("wave")} ${f.hs} m`:"")+` · ${f.ta}°C`)}
 return p.join(" · ")}
function navPdf(R,s){if(!s)return;const a=fixTx(s),b=wxTx(s),tm=new Date(s.t);const ts=`${fd(tm.toISOString().slice(0,10))} ${tm.toTimeString().slice(0,5)} LT`;
 if(a)R.text(`📍 ${NT("repPos")}: ${a} · ${ts}`,{size:16,color:"#0f2d4a"});else R.text(`🕒 ${ts}`,{size:16,color:"#0f2d4a"});
 if(b)R.text(`🌬 ${NT("repWx")}: ${b}`,{size:16,color:"#0f2d4a"})}
function navCard(){const f=NAV.fix||S.set.fix,o=S.set.obs||{},b=baroNow(),tr=baroTrend(),w=NAV.wx||S.set.wx;const sel=(id,arr,cur)=>`<select id="${id}"><option value="">–</option>${arr.map((x,i)=>`<option value="${typeof x==="string"&&id==="oWd"?x:i}"${String(cur)===String(typeof x==="string"&&id==="oWd"?x:i)?" selected":""}>${x}</option>`).join("")}</select>`;
 let h=`<div class="card" id="navCard"><h2>📍 ${NT("card")}</h2>
 <div class="navfix">${f?`<b>${ddm(f.lat,1)}<br>${ddm(f.lon,0)}</b><small>${NT("acc")} ±${f.acc} m · ${f.n||1} ${NT("smp")} · ${new Date(f.t).toTimeString().slice(0,5)}</small>`:`<small>${NT("noFix")}</small>`}<small id="navSt"></small></div>
 <button class="btn p" style="width:100%" data-act="navFix">🎯 ${NT("fix")}</button>
 <div class="grid2" style="margin-top:10px"><div class="kpi"><small>🧭 ${NT("comp")}</small><b id="navHd">${NAV.hd!=null?Math.round(NAV.hd)+"°":"–"}</b></div><div class="kpi"><small>🌡 ${NT("baro")}</small><b id="navP">${b?b.toFixed?b.toFixed(1)+" hPa":b+" hPa":"–"}</b></div></div>
 <p class="note" style="margin:6px 0">${NT("trend")}: <b>${tr!=null?(tr>0?"+":"")+tr+" hPa":"–"}</b> · ${esc(trendTx(tr))}</p>
 ${window.nativeBaro?"":`<p class="note" style="margin:0 0 6px">${NT("noBaro")}</p>`}
 <div class="grid2"><label>${NT("shipBaro")}<input id="oP" inputmode="decimal" placeholder="1013.2"></label><label>${NT("hdg")}<input id="oHdg" inputmode="numeric" value="${o.hdg!=null?esc(o.hdg):""}" placeholder="°"></label></div>
 <details${o.t?" open":""}><summary>👁 ${NT("obs")}</summary><div class="grid2"><label>${NT("wdir")}${sel("oWd",PTS,o.wd)}</label><label>${NT("bft")}${sel("oBft",[...Array(13).keys()].map(String),o.bft)}</label>
 <label>${NT("sea")}${sel("oSea",[...Array(10).keys()].map(String),o.sea)}</label><label>${NT("swell")}<input id="oSw" inputmode="decimal" value="${o.sw!=null?esc(o.sw):""}"></label></div><label>${NT("vis")}${sel("oVis",NT("visO"),o.vis)}</label></details>
 <button class="btn" style="width:100%;margin-top:8px" data-act="navFc">🌦 ${NT("fc")}</button><p class="note" style="margin:4px 0 0">${NT("fcNote")}</p>`;
 if(w&&w.now){const row=(x,l)=>`<tr><td>${l}</td><td>${pt8(x.wd)} ${x.ws} kn · ${bftOf(x.ws)} Bft</td><td>${x.wg} kn</td><td>${x.hs!=null?x.hs+" m":"–"}</td><td>${x.p}</td></tr>`;
  h+=`<table class="wx"><tr><th></th><th>${NT("wind")}</th><th>${NT("gust")}</th><th>${NT("wave")}</th><th>hPa</th></tr>${row(w.now,NT("now"))}${row(w.f[0],NT("in6"))}${row(w.f[1],NT("in12"))}${row(w.f[2],NT("in24"))}</table><p class="note" style="margin:2px 0 0">Open-Meteo · ${new Date(w.t).toTimeString().slice(0,5)}</p>`}
 h+=`<p class="note" style="margin:8px 0 0">✓ ${NT("stamp")}</p></div>`;return h}
function navRefresh(n){const st=document.getElementById("navSt");if(st&&NAV.busy){st.textContent=`⏳ ${NT("fixing")}${n?` (${n})`:""}`;return}
 const c=document.getElementById("navCard");if(c&&c.parentNode){const d=document.createElement("div");d.innerHTML=navCard();try{c.parentNode.replaceChild(d.firstElementChild,c)}catch(e){}}}
function navObsSave(){const g=id=>{const e=document.getElementById(id);return e?e.value:""};const o=S.set.obs||{};
 Object.assign(o,{wd:g("oWd"),bft:g("oBft"),sea:g("oSea"),sw:g("oSw"),vis:g("oVis"),hdg:g("oHdg"),t:Date.now()});S.set.obs=o;save()}
document.addEventListener("change",e=>{const id=e.target&&e.target.id;if(["oWd","oBft","oSea","oSw","oVis","oHdg"].includes(id))navObsSave();
 if(id==="oP"){const v=parseFloat(String(e.target.value).replace(",","."));if(v>900&&v<1100){baroLog(v,1);setTimeout(navRefresh,0)}}});
document.addEventListener("click",async e=>{const b=e.target.closest&&e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
 if(a==="navFix"){NAV.compass();NAV.baro();NAV.err=null;NAV.take(()=>{if(NAV.err==="denied")toast(NT("denied"))},25);navRefresh()}
 if(a==="navFc"){b.disabled=true;try{if(!(NAV.fix||S.set.fix))await new Promise(r=>NAV.take(r,15));await NAV.forecast();navRefresh()}catch(x){toast(x&&x.message==="nofix"?NT("noFix"):NT("fcOff"))}finally{b.disabled=false}}});
