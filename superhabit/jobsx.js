/* Superintendent's Habit — Job Orders extras: quick labels, voice notes, video → photos,
   ZIP export, calendar reminders, share / import job lists. © 2026 Barbaris Maritime */
"use strict";
const QA=["Check","Clean","Paint","Touch-up paint","Chip & paint","Fix","Repair","Renew","Replace","Maintenance","Overhaul","Service","Test","Grease","Lubricate","Tighten","Adjust","Calibrate","Free up","De-rust","Weld","Secure","Mark / stencil","Label","Order spares","Remove","Install","Inspect"];
const QO={BRG:["Radar","ECDIS","GMDSS","BNWAS","VDR","Gyro","Magnetic compass","Echo sounder","AIS","Nav lights","Signal lamp","Whistle","Charts / pubs","Wheel"],
 ACC:["Fire door","Self-closer","Galley hood","Hood filter","Deep fryer","Fire blanket","Emergency light","Escape route","Hospital","Provision room","Laundry","Cabin","Ventilation"],
 LSA:["Lifeboat","Rescue boat","Davit","Falls / wire","Hook / release gear","Winch brake","Liferaft","HRU","Embarkation ladder","Lifebuoy","Lifebuoy light","Lifejacket","Immersion suit","EEBD","BA set","Fire hose","Nozzle","Hydrant","Extinguisher","Fire damper","Fireman outfit","Signage / IMO symbols"],
 FWD:["Windlass","Brake lining","Chain stopper","Anchor","Anchor marks","Mooring winch","Mooring rope","Fairlead","Roller","Bollard","Bosun store","Paint locker","Sounding pipe","Air vent"],
 DECK:["Air vent","Vent flap","Sounding pipe cap","Handrail","Walkway","Pilot ladder","Fire line","Deck light","Oil spill locker","Scupper plug","Deck plating","Accommodation ladder","Gangway"],
 HOLD:["Hatch cover","Rubber packing","Compression bar","Cleat","Hatch drain","Hold ladder","Bilge well","Frames","Coating","Hydraulic line","Hatch cylinder","Ventilator"],
 CRN:["Crane","Wire","Sheave","Limit switch","Brake","Hydraulic leak","Crane cabin","Emergency stop","SWL marking","Grab"],
 AFT:["Mooring winch","Mooring rope","Emergency towing","Provision crane","Garbage store","Garbage bins","Rescue boat area","Liferaft"],
 ER:["Main engine","Generator","Boiler","Purifier","OWS","Incinerator","Bilge","Save-all","Fuel leak","Oil leak","Insulation","Hot surface","Quick-closing valve","ER fire pump","Workshop","Pipe","Valve","Gauge"],
 STG:["Steering gear","Steering oil","Emergency instructions","Emergency generator","Emergency gen tank","Emergency fire pump","CO2 room","Foam","Battery"],
 HULL:["Hull","Draught marks","Load line","Rudder","Propeller","Ballast tank","BWTS","Manhole","Tank vent","Coating","Anodes"],
 STEEL:["Plating","Frame","Longitudinal","Bracket","Web","Stiffener","Hopper","Coaming","Bulkhead"],
 DOC:["Certificate","Class memo","PSC deficiency","Crew certificate","Drill record","PMS","Logbook","Checklist","Procedure"],OTH:[]};
const QL=["Port","Stbd","Fwd","Aft","Midship","No.1","No.2","No.3","No.4","No.5","No.6","No.7","Upper","Lower","Inside","Outside"];
const QD=[["Today",0],["+3",3],["+7",7],["+14",14],["+30",30],["+90",90]];
const addDays=d=>{const x=new Date(today()+"T12:00:00");x.setDate(x.getDate()+d);return x.toISOString().slice(0,10)};
function chipsHtml(area){const c=(arr,k)=>`<div class="qc">${arr.map(x=>`<button type="button" data-qc="${k}">${esc(x)}</button>`).join("")}</div>`;
  return `<details class="qd"><summary>⚡ ${t("quickLbl")}</summary>${c(QA,"a")}${c(QO[area]||[],"o")}${c(QL,"l")}</details>`}
function chipsBind(){const m=$("#modal");if(!m)return;m.querySelectorAll("[data-qc]").forEach(b=>b.onclick=()=>{const i=$("#jT");let v=i.value.trim();const w=b.textContent;
  if(b.dataset.qc==="a"){v=w+(v?" "+v.replace(/^(\S+)\s?/,QA.some(a=>v.startsWith(a))?"":"$1 "):"")}else v=(v?v+" ":"")+(b.dataset.qc==="l"?"– ":"")+w;i.value=v.replace(/\s+/g," ").trim()});
  m.querySelectorAll("[data-qdue]").forEach(b=>b.onclick=()=>{$("#jDu").value=addDays(+b.dataset.qdue)})}

/* ---------- voice notes ---------- */
let MR=null,MRt=0,MRi=0;
const fmtT=s=>`${Math.floor(s/60)}:${String(Math.round(s%60)).padStart(2,"0")}`;
const aExt=tp=>tp.includes("mp4")||tp.includes("aac")?"m4a":tp.includes("ogg")?"ogg":"webm";
function voiceHtml(j){return `<h3>🎙 ${t("voice")}</h3><div id="vnL"></div><button class="btn sm" id="vnRec" type="button">🎙 ${t("record")}</button>`}
async function voiceRender(j){const box=$("#vnL");if(!box)return;box.innerHTML="";for(const [n,k] of (j.voice||[]).entries()){const o=await IDB.get(k).catch(()=>null);if(!o)continue;
  const el=document.createElement("div");el.className="row";el.style.margin="4px 0";const au=document.createElement("audio");au.controls=true;au.src=URL.createObjectURL(new Blob([o.b],{type:o.t}));au.style.flex="1";
  const sh=document.createElement("button");sh.className="btn sm";sh.textContent="📤";sh.style.flex="0";sh.onclick=()=>shareFile(new Blob([o.b],{type:o.t}),fname(`${V().name}_#${j.no}_voice_${n+1}.${aExt(o.t)}`));
  const x=document.createElement("button");x.className="btn sm d";x.textContent="✕";x.style.flex="0";x.onclick=()=>{if(!confirm(t("del")+"?"))return;j.voice=j.voice.filter(y=>y!==k);IDB.del(k).catch(()=>{});save();voiceRender(j)};
  el.append(au,sh,x);box.appendChild(el)}}
function recUI(){const b=$("#vnRec");if(b)b.textContent=MR?`⏹ ${t("stop")} ${fmtT((Date.now()-MRt)/1000)}`:`🎙 ${t("record")}`}
async function recStart(j){if(MR)return;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder){toast(t("noMic"));return}
  let st;try{st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(e){toast(t("noMic"));return}
  const mt=["audio/mp4","audio/webm;codecs=opus","audio/webm","audio/ogg"].find(x=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(x));
  let mr;try{mr=new MediaRecorder(st,mt?{mimeType:mt,audioBitsPerSecond:48000}:undefined)}catch(e){mr=new MediaRecorder(st)}
  const ch=[];mr.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};
  mr.onstop=async()=>{st.getTracks().forEach(x=>x.stop());clearInterval(MRi);const dur=(Date.now()-MRt)/1000,type=(mr.mimeType||mt||"audio/mp4").split(";")[0];MR=null;recUI();
    if(!ch.length||dur<0.8){toast("Too short");return}const b=await new Blob(ch,{type}).arrayBuffer(),k="a"+uid();await IDB.put(k,{t:type,b,d:dur});j.voice=[...(j.voice||[]),k];save();voiceRender(j)};
  MR=mr;MRt=Date.now();mr.start(1000);MRi=setInterval(recUI,500);recUI()}
function voiceBind(j){const b=$("#vnRec");if(!b)return;b.onclick=()=>MR?MR.stop():recStart(j);voiceRender(j)}

/* ---------- video → photos ---------- */
const vfSharp=c=>{const w=96,h=Math.max(3,Math.round(96*c.height/c.width)),tc=document.createElement("canvas");tc.width=w;tc.height=h;const g=tc.getContext("2d");g.drawImage(c,0,0,w,h);const d=g.getImageData(0,0,w,h).data;let s=0,n=0;
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=(y*w+x)*4,l=v=>d[v]*.3+d[v+1]*.59+d[v+2]*.11;const L=4*l(i)-l(i-4)-l(i+4)-l(i-w*4)-l(i+w*4);s+=L*L;n++}return s/n};
function videoPick(onKeys){const inp=document.createElement("input");inp.type="file";inp.accept="video/*";inp.onchange=()=>{const f=inp.files[0];if(f)videoFrames(f,onKeys)};inp.click()}
async function videoFrames(file,onKeys){const url=URL.createObjectURL(file),ov=document.createElement("div");ov.className="modal";ov.style.zIndex=30;
  ov.innerHTML=`<div class="sheet"><div class="hd"><h2>🎬 ${t("vidPhotos")}</h2><button class="btn sm" id="vfX">✕</button></div>
   <div class="row"><label style="flex:1">${t("every")}<select id="vfI"><option value="0.5">0.5 s</option><option value="1" selected>1 s</option><option value="2">2 s</option><option value="3">3 s</option></select></label></div>
   <p class="note" id="vfN">…</p><div id="vfG" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px"></div>
   <div class="row" style="margin-top:10px"><button class="btn p" id="vfAdd">➕</button></div><video id="vfV" playsinline muted preload="auto" style="position:fixed;left:0;top:0;width:2px;height:2px;opacity:0;pointer-events:none"></video></div>`;
  document.body.appendChild(ov);const v=ov.querySelector("#vfV");v.src=url;try{v.load()}catch(e){}let fr=[],job=0,primed=false;
  const close=()=>{job++;try{v.removeAttribute("src");v.load()}catch(e){}URL.revokeObjectURL(url);ov.remove()};ov.querySelector("#vfX").onclick=close;
  const draw=()=>{ov.querySelector("#vfG").innerHTML=fr.map((f,k)=>`<div data-k="${k}" style="position:relative;border-radius:8px;overflow:hidden;border:3px solid ${f.on?"var(--sea)":"transparent"};opacity:${f.on?1:.45}"><img src="${f.th}" style="width:100%;aspect-ratio:4/3;object-fit:cover;display:block"><span style="position:absolute;top:2px;left:4px;color:#fff;font-weight:700;font-size:11px;text-shadow:0 0 3px #000">${f.on?"☑":"☐"} ${f.t.toFixed(1)}s${f.blur?" · blur":""}</span></div>`).join("");
    ov.querySelectorAll("[data-k]").forEach(e=>e.onclick=()=>{fr[+e.dataset.k].on=!fr[+e.dataset.k].on;draw()});ov.querySelector("#vfAdd").textContent=`➕ ${fr.filter(f=>f.on).length}`};
  const run=async()=>{const my=++job,step=+ov.querySelector("#vfI").value;fr=[];draw();
    if(!isFinite(v.duration)||!v.duration)await new Promise(r=>{v.onloadedmetadata=r;setTimeout(r,4000)});const D=v.duration||0;if(!D){ov.querySelector("#vfN").textContent="⚠ Video?";return}
    if(!primed){primed=true;if(v.readyState<2)await new Promise(r=>{v.addEventListener("loadeddata",r,{once:true});setTimeout(r,3000)});try{await v.play();v.pause()}catch(e){}}
    const MAXF=30,st=Math.max(step,D/MAXF),times=[];for(let x=Math.min(.2,D/2);x<D&&times.length<MAXF;x+=st)times.push(x);
    const big=document.createElement("canvas"),sm=document.createElement("canvas");
    for(const [k,x] of times.entries()){if(my!==job)return;ov.querySelector("#vfN").textContent=`⏳ ${k+1} / ${times.length}`;
      await new Promise(r=>{let ok=false;const done=()=>{if(ok)return;ok=true;v.removeEventListener("seeked",done);r()};v.addEventListener("seeked",done);v.currentTime=x;setTimeout(done,1500)});
      const W=v.videoWidth,H=v.videoHeight;if(!W)continue;const sc=Math.min(1,1280/Math.max(W,H));big.width=Math.round(W*sc);big.height=Math.round(H*sc);big.getContext("2d").drawImage(v,0,0,big.width,big.height);
      const ts=240/Math.max(big.width,big.height);sm.width=Math.round(big.width*ts);sm.height=Math.round(big.height*ts);sm.getContext("2d").drawImage(big,0,0,sm.width,sm.height);
      const blob=await new Promise(r=>big.toBlob(r,"image/jpeg",.7));
      fr.push({t:x,blob,th:sm.toDataURL("image/jpeg",.6),sh:vfSharp(sm),on:true});if(k%3===2)draw();await new Promise(r=>setTimeout(r,0))}
    const sh=fr.map(f=>f.sh).sort((a,b)=>a-b),med=sh[Math.floor(sh.length/2)]||0;fr.forEach(f=>{f.blur=f.sh<med*.45;f.on=!f.blur});
    ov.querySelector("#vfN").textContent=`${fr.length} · ${fr.filter(f=>f.blur).length} blur`;draw()};
  ov.querySelector("#vfI").onchange=run;
  ov.querySelector("#vfAdd").onclick=async()=>{const b=ov.querySelector("#vfAdd");b.disabled=true;const keys=[];for(const f of fr.filter(f=>f.on)){const du=await new Promise(r=>{const fr2=new FileReader();fr2.onload=()=>r(fr2.result);fr2.readAsDataURL(f.blob)});const k="p"+uid();await IDB.put(k,du);phCache[k]=du;keys.push(k)}close();onKeys(keys)};
  run()}

/* ---------- ZIP (store) ---------- */
const CRC=(()=>{const tb=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;tb[n]=c>>>0}return tb})();
const crc32=u=>{let c=0xFFFFFFFF;for(let i=0;i<u.length;i++)c=CRC[(c^u[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0};
function makeZip(files){const te=new TextEncoder(),parts=[],cen=[];let off=0;const d=new Date(),tm=(d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1),dt=((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate();
  for(const f of files){const nm=te.encode(f.name),c=crc32(f.data),n=f.data.length,h=new DataView(new ArrayBuffer(30));
    h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(10,tm,true);h.setUint16(12,dt,true);h.setUint32(14,c,true);h.setUint32(18,n,true);h.setUint32(22,n,true);h.setUint16(26,nm.length,true);parts.push(h,nm,f.data);
    const e=new DataView(new ArrayBuffer(46));e.setUint32(0,0x02014b50,true);e.setUint16(4,20,true);e.setUint16(6,20,true);e.setUint16(8,0x0800,true);e.setUint16(12,tm,true);e.setUint16(14,dt,true);e.setUint32(16,c,true);e.setUint32(20,n,true);e.setUint32(24,n,true);e.setUint16(28,nm.length,true);e.setUint32(42,off,true);cen.push(e,nm);
    off+=30+nm.length+n}
  const cs=cen.reduce((a,b)=>a+b.byteLength,0),end=new DataView(new ArrayBuffer(22));end.setUint32(0,0x06054b50,true);end.setUint16(8,files.length,true);end.setUint16(10,files.length,true);end.setUint32(12,cs,true);end.setUint32(16,off,true);
  return new Blob([...parts,...cen,end],{type:"application/zip"})}
const durl2u8=d=>{const b=atob(d.split(",")[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
async function jobsZip(v){const files=[],lab=S.set.phl||"num";for(const j of [...v.jobs].sort((a,b)=>a.no-b.no)){
  for(const [n,k] of j.photos.entries()){const d=await phGet(k);if(d)files.push({name:`#${j.no}_${lab==="ba"?"BEFORE_":""}${n+1}.jpg`,data:durl2u8(d)})}
  for(const [n,k] of j.after.entries()){const d=await phGet(k);if(d)files.push({name:`#${j.no}_AFTER_${n+1}.jpg`,data:durl2u8(d)})}
  for(const [n,k] of (j.voice||[]).entries()){const o=await IDB.get(k).catch(()=>null);if(o)files.push({name:`#${j.no}_voice_${n+1}.${aExt(o.t)}`,data:new Uint8Array(o.b)})}}
  if(!files.length){toast(t("empty"));return}await shareFile(makeZip(files),fname(`${v.name}_Job_Orders_photos_${today()}.zip`))}

/* ---------- calendar reminder (.ics) ---------- */
function jobIcs(v,j){if(!j.due){toast(t("due")+"?");return}const d=j.due.replace(/-/g,""),esc2=s=>String(s||"").replace(/[\\,;]/g,m=>"\\"+m).replace(/\n/g,"\\n");
  const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Barbaris Maritime//Superintendent's Habit//EN","BEGIN:VEVENT",`UID:${j.id}@superhabit`,`DTSTAMP:${new Date().toISOString().replace(/[-:]/g,"").slice(0,15)}Z`,`DTSTART;VALUE=DATE:${d}`,
    `SUMMARY:${esc2(`${v.name} #${j.no} ${j.title}`)}`,`DESCRIPTION:${esc2(j.desc)}`,"BEGIN:VALARM","TRIGGER:-PT9H","ACTION:DISPLAY","DESCRIPTION:Job order due","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
  shareFile(new Blob([ics],{type:"text/calendar"}),fname(`${v.name}_job_${j.no}.ics`))}

/* ---------- share / import a job list between devices ---------- */
async function jobsShare(v){const ph={};for(const j of v.jobs)for(const k of [...j.photos,...j.after]){const d=await phGet(k);if(d)ph[k]=d}
  await shareFile(new Blob([JSON.stringify({app:"superintendents-habit-jobs",v:1,vessel:{name:v.name,imo:v.imo},jobs:v.jobs.map(j=>Object.assign({},j,{voice:[]})),photos:ph})],{type:"application/json"}),fname(`${v.name}_jobs_${today()}.json`))}
function jobsImport(){const inp=document.createElement("input");inp.type="file";inp.accept=".json,application/json";inp.onchange=async()=>{const f=inp.files[0];if(!f)return;
  try{const o=JSON.parse(await f.text());if(o.app!=="superintendents-habit-jobs")throw 0;let v=S.vessels.find(x=>(o.vessel.imo&&x.imo===o.vessel.imo)||x.name===o.vessel.name);
    if(!v){v=newVessel({name:o.vessel.name,imo:o.vessel.imo||""});S.vessels.push(v)}S.cur=v.id;
    for(const [k,d] of Object.entries(o.photos||{})){await IDB.put(k,d);phCache[k]=d}let add=0,upd=0;
    for(const j of o.jobs){const ex=v.jobs.find(x=>x.id===j.id);if(ex){Object.assign(ex,j,{voice:ex.voice||[]});upd++}else{v.jobs.push(Object.assign({voice:[]},j));add++}v.jn=Math.max(v.jn||0,j.no)}
    save();render();toast(`+${add} · ↻${upd}`)}catch(e){toast("Invalid file")}};inp.click()}
