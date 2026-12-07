/* EFT: phase 2: interactive layer
   Guide avatar, recording studio, sea SUD visual, body map, mirror, SOS,
   progress & garden, guided scripts, optional AI helper.
   Loaded after the main script; extends/overrides its global functions. */
"use strict";
(function(){
const L=(el,en)=>t(el,en);

/* ---------- styles ---------- */
const css=`
.guide{display:flex;gap:10px;align-items:flex-end;margin:-2px 0 12px}
.guide .av{width:64px;height:64px;flex:none}
.bubble{position:relative;background:var(--soft);border:1px solid var(--line);border-radius:14px 14px 14px 4px;padding:10px 12px;font-size:15.5px;line-height:1.4;flex:1}
.av .bodyb{animation:breathe 5s ease-in-out infinite;transform-origin:40px 80px}
@keyframes breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.035)}}
.av .lids{animation:blink 5.5s infinite;transform-origin:center}
@keyframes blink{0%,95%,100%{transform:scaleY(0)}97%{transform:scaleY(1)}}
.av .mouthO{opacity:0}
body.talking .av .mouthO{opacity:1;animation:talk .28s infinite alternate}
body.talking .av .smile{opacity:0}
@keyframes talk{from{transform:scaleY(.35)}to{transform:scaleY(1)}}
.av .mouthO{transform-origin:40px 53px;transform-box:view-box}
.av .head{animation:nod 7s ease-in-out infinite;transform-origin:40px 60px}
@keyframes nod{0%,80%,100%{transform:rotate(0)}85%{transform:rotate(3deg) translateY(1px)}90%{transform:rotate(0)}}
.sea{border-radius:12px;overflow:hidden;margin:10px 0;line-height:0;border:1px solid var(--line)}
.sea svg{width:100%;height:auto;display:block}
.sea .w1{animation:wv 6s linear infinite}.sea .w2{animation:wv 4.2s linear infinite reverse}
@keyframes wv{from{transform:translateX(0)}to{transform:translateX(-200px)}}
.sea .rain{animation:rn .7s linear infinite}@keyframes rn{from{transform:translateY(-20px)}to{transform:translateY(20px)}}
.sea .sunr{animation:spin 30s linear infinite;transform-origin:center;transform-box:fill-box}@keyframes spin{to{transform:rotate(360deg)}}
.sealab{font-size:13px;color:var(--muted);text-align:center;margin-top:-4px}
.bmap{display:flex;gap:10px;align-items:flex-start}
.bmap svg{width:130px;flex:none;touch-action:manipulation;cursor:crosshair}
.bmap .sil{fill:var(--soft);stroke:var(--muted);stroke-width:1.2}
.bmap .mk{stroke:#fff;stroke-width:1.5;opacity:.85}
.bmap .trail{fill:none;stroke:var(--acc);stroke-width:1.5;stroke-dasharray:3 3}
.qchips .chip{font-size:13px;padding:5px 9px}
details.more{border:1px solid var(--line);border-radius:10px;padding:8px 10px;margin:10px 0}
details.more summary{cursor:pointer;font-weight:600}
.mirbox{position:relative;aspect-ratio:200/250;border-radius:14px;overflow:hidden;background:#000;max-width:300px;margin:0 auto}
.mirbox video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scaleX(-1)}
.mirbox svg{position:absolute;inset:0;width:100%;height:100%}
.mirbox .pt{fill:#fff;opacity:.35}
.mirrow{display:flex;gap:8px;align-items:center;max-width:340px;margin:0 auto}.mirrow .mirbox{flex:1.25;margin:0}.mirrow .mirhand{flex:1}.mirrow .mirhand svg{width:100%;height:auto}
body{padding-bottom:calc(130px + env(safe-area-inset-bottom))!important}
#sosBtn{position:fixed;right:12px;bottom:calc(74px + env(safe-area-inset-bottom));z-index:7;background:#c0392b;color:#fff;border-radius:999px;padding:10px 14px;font-size:14px;box-shadow:0 3px 10px #0004}
#sosBtn.hidden{display:none}
.rec-dot{display:inline-block;width:14px;height:14px;border-radius:50%;background:#e53935;margin-right:6px;animation:pulseR 1s infinite;vertical-align:middle}
@keyframes pulseR{50%{opacity:.25}}
.ptrack{position:relative;height:30px;background:var(--line);border-radius:8px;margin:12px 0;cursor:pointer;overflow:hidden}
.ptrack .fill{position:absolute;left:0;top:0;bottom:0;background:var(--pri);opacity:.35}
.ptrack .mkr{position:absolute;top:2px;bottom:2px;width:4px;margin-left:-2px;background:var(--acc);border-radius:2px}
.ptrack .mkr.done{background:var(--ok)}
.bigtap{font-size:22px!important;padding:20px!important}
.mrow{display:flex;gap:8px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)}
.mrow .tm{font-weight:800;color:var(--acc);min-width:52px}
.mrow input{flex:1;padding:8px}
.mrow button{padding:8px 10px}
.chart svg{width:100%;height:auto}
.garden{background:linear-gradient(#d8f3dc,#b7e4c7);border-radius:12px;padding:10px;display:flex;flex-wrap:wrap;gap:4px;min-height:60px}
@media (prefers-color-scheme:dark){.garden{background:linear-gradient(#1b4332,#2d6a4f)}}
.garden span{font-size:28px;cursor:pointer;line-height:1.1}
.bars{display:flex;align-items:flex-end;gap:3px;height:60px;margin-top:8px}
.bars i{flex:1;background:var(--acc);border-radius:3px 3px 0 0;min-height:2px;opacity:.85}
.stat3{display:flex;gap:8px}.stat3>div{flex:1;text-align:center;background:var(--soft);border-radius:10px;padding:8px}
.stat3 b{display:block;font-size:24px;color:var(--acc)}
.scard{border:1px solid var(--line);border-radius:12px;padding:12px;margin:8px 0;cursor:pointer}
.scard b{display:block}
.aiq{background:var(--soft);border-radius:10px;padding:10px;margin:8px 0}
.spin{display:inline-block;width:16px;height:16px;border:3px solid var(--line);border-top-color:var(--acc);border-radius:50%;animation:spin 1s linear infinite;vertical-align:middle}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

/* ---------- settings defaults ---------- */
if(SET.guide===undefined)SET.guide=true;
if(SET.ai===undefined)SET.ai=false;

/* ---------- speech with talking avatar ---------- */
say=function(s){if(!SET.voice||!("speechSynthesis"in window)||!s)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s);u.lang=EN()?"en-US":"el-GR";const vv=VOICES[SET.lang];if(vv)u.voice=vv;u.rate=.95;
 u.onstart=()=>document.body.classList.add("talking");u.onend=u.onerror=()=>document.body.classList.remove("talking");speechSynthesis.speak(u)}catch(e){}};
const _hush=hush;hush=function(){document.body.classList.remove("talking");_hush()};

/* ---------- 2. GUIDE AVATAR ---------- */
const AV=`<svg viewBox="0 0 80 80" class="av" xmlns="http://www.w3.org/2000/svg">
<circle cx="40" cy="40" r="39" fill="#cfe8e6"/>
<g class="bodyb"><path d="M10 80 Q12 62 40 60 Q68 62 70 80 Z" fill="#1b7080"/></g>
<g class="head"><rect x="34" y="52" width="12" height="10" rx="4" fill="#e9c4a4"/>
<ellipse cx="40" cy="38" rx="17" ry="19" fill="#f1d0b2"/>
<path d="M23 36 Q22 18 40 17 Q58 18 57 36 Q54 26 40 25 Q28 25 23 36Z" fill="#6b4f3a"/>
<path d="M31 37 Q34 35 37 37 M43 37 Q46 35 49 37" stroke="#4a3426" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<g class="lids"><rect x="30" y="34" width="8" height="5" fill="#f1d0b2"/><rect x="42" y="34" width="8" height="5" fill="#f1d0b2"/></g>
<path class="smile" d="M35 50 Q40 54 45 50" stroke="#a0523d" stroke-width="2" fill="none" stroke-linecap="round"/>
<ellipse class="mouthO" cx="40" cy="51.5" rx="3.6" ry="2.8" fill="#a0523d"/>
<circle cx="31" cy="45" r="2.4" fill="#f3a99b" opacity=".45"/><circle cx="49" cy="45" r="2.4" fill="#f3a99b" opacity=".45"/></g></svg>`;
function guide(line,speak){
 if(!SET.guide||!line)return;const card=app.querySelector(".card");if(!card)return;
 card.insertAdjacentHTML("afterbegin",`<div class="guide"><div class="av">${AV}</div><div class="bubble">${line}</div></div>`);
 if(speak!==false)say(line.replace(/<[^>]+>/g,""));
}
const GL={
 topic:{basic:["Καλώς ήρθες. Είμαι εδώ μαζί σου. Πες μου, τι σε βαραίνει σήμερα; Όσο πιο συγκεκριμένα, τόσο καλύτερα.","Welcome. I'm here with you. Tell me, what's weighing on you today? The more specific, the better."],
  movie:["Ας το δούμε σαν ταινία. Δώσε της έναν τίτλο, και αν θέλεις, ηχογράφησε την ιστορία με τη φωνή σου.","Let's look at it like a movie. Give it a title, and if you like, record the story in your own voice."],
  story:["Θα μου πεις την ιστορία. Μπορείς να την ηχογραφήσεις και μετά να την ακούσουμε μαζί.","You'll tell me the story. You can record it and then we'll listen to it together."],
  tearless:["Δεν χρειάζεται να το ξαναζήσεις. Απλώς δώσε του ένα όνομα. Θα πάμε πολύ απαλά.","You don't need to relive it. Just give it a name. We'll go very gently."],
  pain:["Ας εξερευνήσουμε τον πόνο. Δείξε μου πού ακριβώς είναι στο σώμα.","Let's explore the pain. Show me exactly where it is in your body."],
  sneak:["Δεν χρειάζεται καν να το κοιτάξεις. Θα πλησιάσουμε από μακριά.","You don't even have to look at it. We'll approach from a distance."],
  breath:["Ας ξεκινήσουμε με την αναπνοή σου. Πάρε τρεις βαθιές ανάσες, χωρίς ζόρισμα.","Let's start with your breathing. Take three deep breaths, without straining."],
  tail:["Πες δυνατά τον στόχο σου… και άκου ποια φωνή αντιλέγει.","Say your goal out loud… and listen for the voice that objects."],
  ppp:["Ένα ακόμα γεγονός από τη λίστα σου. Ένα-ένα, τα δέντρα πέφτουν.","Another event from your list. One by one, the trees fall."]},
 sud:["Από 0 έως 10, πόσο έντονο είναι αυτή τη στιγμή; Η πρώτη σου αίσθηση είναι η σωστή.","From 0 to 10, how intense is it right now? Your first sense is the right one."],
 sudTear:["Μην το φανταστείς. Μάντεψε μόνο: πόσο θα ήταν;","Don't imagine it. Just guess: how much would it be?"],
 setup:["Τώρα πες τη φράση τρεις φορές, με φωνή, χτυπώντας την πλευρά της παλάμης. Δεν χρειάζεται να την πιστεύεις.","Now say the statement three times, out loud, tapping the side of your hand. You don't have to believe it."],
 setup2:["Πάμε για ό,τι απέμεινε. Ίδιος ρυθμός, απαλά.","Let's go for what's left. Same rhythm, gently."]
};
function gTopic(){const a=GL.topic[S.tech]||GL.topic.basic;return L(a[0],a[1])}

/* ---------- crisis check ---------- */
const CRISIS_RE=/αυτοκτον|να πεθάνω|να σκοτωθ|να τελειώσω τη ζωή|δεν θέλω να ζω|να κόψω τις φλέβες|να βλάψω τον εαυτό|suicid|kill myself|end my life|want to die|self[- ]?harm|hurt myself/i;
function crisisCard(onContinue){
 stopRun();
 app.innerHTML=`<div class="card"><h2>💛 ${L("Σταματάμε για λίγο","Let's pause for a moment")}</h2>
 <p>${L("Αυτό που έγραψες ακούγεται πολύ βαρύ, και αξίζεις στήριξη από έναν άνθρωπο τώρα. Δεν είσαι μόνος/η. Μίλησε με κάποιον:","What you wrote sounds very heavy, and you deserve support from a person right now. You are not alone. Please reach out:")}</p>
 ${EN()?CRISIS.en:CRISIS.el}
 <button class="big acc" id="cSos">🆘 ${L("Γείωση τώρα (2 λεπτά)","Grounding now (2 minutes)")}</button>
 <button class="big ghost" id="cGo">${L("Είμαι ασφαλής, θέλω να συνεχίσω","I'm safe, I want to continue")}</button></div>`;
 guide(L("Είμαι εδώ. Ας πάρουμε πρώτα μια αργή ανάσα μαζί.","I'm here. Let's first take one slow breath together."));
 $("#cSos").onclick=sos;$("#cGo").onclick=()=>onContinue&&onContinue();
}
window.EFT_crisis=crisisCard;window.EFT_guide=guide;

/* ---------- 3. SEA VISUAL ---------- */
function seaSVG(sud,breath){
 let v=sud==null?5:sud; if(breath)v=10-v; v=Math.max(0,Math.min(10,v));
 const k=v/10, amp=2+k*16, sky1=mix("#8ecae6","#3d4a57",k), sky2=mix("#ffe5b4","#6c7a89",k), sea1=mix("#4cc9f0","#264653",k), sea2=mix("#1d7fa8","#12263a",k);
 const wave=(y,a,ph)=>{let d=`M0 ${y}`;for(let x=0;x<=400;x+=25)d+=` Q${x+12.5} ${y+(((x/25+ph)%2)?a:-a)} ${x+25} ${y}`;return d+` L400 120 L0 120 Z`};
 const clouds=k>0.15?`<g opacity="${(0.3+k*0.7).toFixed(2)}" fill="${mix("#ffffff","#5c6670",k)}"><ellipse cx="60" cy="22" rx="${20+k*20}" ry="${8+k*6}"/><ellipse cx="150" cy="16" rx="${18+k*26}" ry="${7+k*7}"/><ellipse cx="200" cy="28" rx="${12+k*18}" ry="${6+k*5}"/></g>`:"";
 const rain=k>0.6?`<g class="rain" stroke="#cfd8dc" stroke-width="1" opacity=".6">${[...Array(18)].map((_,i)=>`<line x1="${i*12+3}" y1="${10+(i%4)*8}" x2="${i*12}" y2="${20+(i%4)*8}"/>`).join("")}</g>`:"";
 const sun=k<0.5?`<g opacity="${(1-k*2).toFixed(2)}"><circle cx="175" cy="24" r="12" fill="#ffd166"/><g class="sunr" stroke="#ffd166" stroke-width="2">${[...Array(8)].map((_,i)=>{const a=i*Math.PI/4;return `<line x1="${175+Math.cos(a)*16}" y1="${24+Math.sin(a)*16}" x2="${175+Math.cos(a)*21}" y2="${24+Math.sin(a)*21}"/>`}).join("")}</g></g>`:"";
 const boat=`<g transform="translate(95 ${58-amp*0.3}) rotate(${(k*14*(v%2?1:-1)).toFixed(1)})"><path d="M-14 0 L14 0 L9 7 L-9 7 Z" fill="#7b4b2a"/><line x1="0" y1="0" x2="0" y2="-18" stroke="#5b3a1e" stroke-width="1.5"/><path d="M1 -17 L12 -3 L1 -3Z" fill="#fff"/></g>`;
 return `<div class="sea"><svg viewBox="0 0 200 100" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky1}"/><stop offset="1" stop-color="${sky2}"/></linearGradient></defs>
 <rect width="200" height="100" fill="url(#sk)"/>${sun}${clouds}${rain}${boat}
 <path class="w1" d="${wave(62,amp*0.6,0)}" fill="${sea1}" opacity=".85"/><path class="w2" d="${wave(70,amp*0.8,1)}" fill="${sea2}"/></svg></div>`;
}
function mix(a,b,k){const p=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));const A=p(a),B=p(b);return "#"+A.map((x,i)=>Math.round(x+(B[i]-x)*k).toString(16).padStart(2,"0")).join("")}
function seaLabel(v,breath){if(v==null)return "";const x=breath?10-v:v;return x>=8?L("Φουρτούνα","Storm"):x>=5?L("Κυματισμός","Choppy sea"):x>=2?L("Ήπια θάλασσα","Gentle sea"):x>0?L("Σχεδόν γαλήνη","Almost calm"):L("Λάδι, γαλήνη","Glassy calm")}

/* ---------- 4. BODY MAP ---------- */
const QUAL=[["burn","κάψιμο","burning","#e63946"],["tight","σφίξιμο","tightness","#7b2cbf"],["heavy","βάρος","heaviness","#495057"],["sharp","μαχαιριά","stabbing","#f77f00"],["numb","μούδιασμα","numbness","#4cc9f0"],["ache","πόνος","ache","#e76f51"]];
const SIL=`<circle cx="60" cy="22" r="16"/><path d="M52 38 L68 38 L70 46 Q92 50 96 62 L104 120 Q105 127 99 126 L92 72 L86 72 L86 132 L84 250 L67 250 L62 150 L58 150 L53 250 L36 250 L34 132 L34 72 L28 72 L21 126 Q15 127 16 120 L24 62 Q28 50 50 46 Z"/>`;
function bodyMapHTML(id){return `<div class="bmap"><svg id="${id}" viewBox="0 0 120 256" xmlns="http://www.w3.org/2000/svg"><g class="sil">${SIL}</g><g class="mks"></g></svg>
 <div style="flex:1"><div class="muted">${L("Άγγιξε τη σιλουέτα εκεί που το νιώθεις.","Touch the silhouette where you feel it.")}</div>
 <label style="margin-top:6px">${L("Πώς είναι;","What is it like?")}</label><div class="chips qchips" id="${id}q">${QUAL.map((q,i)=>`<button class="chip${i===0?" on":""}" data-q="${i}">${EN()?q[2]:q[1]}</button>`).join("")}</div>
 <label>${L("Μέγεθος","Size")}</label><input type="range" id="${id}s" min="1" max="3" value="2" style="width:100%">
 <button class="ghost" id="${id}u" style="margin-top:6px">↶ ${L("Αναίρεση","Undo")}</button></div></div>`}
function bindBodyMap(id){
 if(!S.bodyMap)S.bodyMap=[];let q=0;const svg=$("#"+id);if(!svg)return;
 const draw=()=>{const m=S.bodyMap;svg.querySelector(".mks").innerHTML=(m.length>1?`<polyline class="trail" points="${m.map(p=>p.x+","+p.y).join(" ")}"/>`:"")+m.map((p,i)=>`<circle class="mk" cx="${p.x}" cy="${p.y}" r="${3+p.s*3}" fill="${QUAL[p.q][3]}" opacity="${i===m.length-1?.95:.45}"/>`).join("")};
 document.querySelectorAll(`#${id}q .chip`).forEach(c=>c.onclick=()=>{q=+c.dataset.q;document.querySelectorAll(`#${id}q .chip`).forEach(x=>x.classList.toggle("on",x===c))});
 svg.addEventListener("click",e=>{const r=svg.getBoundingClientRect();const x=(e.clientX-r.left)/r.width*120,y=(e.clientY-r.top)/r.height*256;S.bodyMap.push({x:+x.toFixed(1),y:+y.toFixed(1),q,s:+$("#"+id+"s").value,r:S.round});
  if(!S.body){S.body=EN()?QUAL[q][2]:QUAL[q][1]}draw()});
 $("#"+id+"u").onclick=()=>{S.bodyMap.pop();draw()};draw();
}

/* ---------- 5. MIRROR ---------- */
const MIR={on:false,stream:null,vid:null};
async function mirrorOn(){
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){MIR.on=false;return false}
 try{const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user"},audio:false});
  const v=document.createElement("video");v.setAttribute("playsinline","");v.muted=true;v.autoplay=true;v.srcObject=s;MIR.stream=s;MIR.vid=v;MIR.on=true;try{await v.play()}catch(e){}return true}
 catch(e){MIR.on=false;return false}
}
function mirrorOff(){if(MIR.stream)MIR.stream.getTracks().forEach(x=>x.stop());MIR.on=false;MIR.stream=null;MIR.vid=null}
const _fig=figSVG;
figSVG=function(pt,o){
 const out=_fig(pt,o);
 if(!(MIR.on&&o&&o.bt&&P[pt]))return out;
 if(P[pt].f==="hand")return `<div class="mirrow"><div class="mirbox"></div><div class="mirhand">${out}</div></div>`;
 const i=out.indexOf('<g><circle class="pt');const tail=i>0?out.slice(i,out.lastIndexOf("</svg>")):"";
 return `<div class="mirbox"><svg viewBox="0 0 200 250" style="--bt:${(o.bt).toFixed(3)}s"><ellipse cx="100" cy="70" rx="47" ry="57" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="5 4" opacity=".75"/>${tail}</svg></div>`;
};
new MutationObserver(()=>{if(!MIR.on||!MIR.vid)return;const mb=document.querySelector(".mirbox");if(mb&&!mb.contains(MIR.vid)){mb.prepend(MIR.vid);MIR.vid.play().catch(()=>{})}}).observe(app,{childList:true,subtree:true});
function mirrorMsg(){return L("Δεν δόθηκε πρόσβαση στην κάμερα. Στο iPhone: Ρυθμίσεις → Safari → Κάμερα → «Να ερωτάται» ή «Να επιτρέπεται», μετά κλείσε και ξανάνοιξε την εφαρμογή. Η εικόνα δεν αποθηκεύεται ποτέ.","Camera access wasn't granted. On iPhone: Settings → Safari → Camera → \"Ask\" or \"Allow\", then close and reopen the app. The image is never stored.")}
const MIR_INFO=()=>L("<b>Τι κάνει ο καθρέφτης:</b> ανοίγει την μπροστινή κάμερα σαν καθρέφτη. Στους γύρους βλέπεις το πρόσωπό σου με το σημείο που χτυπάς να αναβοσβήνει πάνω του, ώστε να χτυπάς ακριβώς στο σωστό σημείο. Βοηθά και στη φράση αποδοχής: τη λες κοιτώντας τον εαυτό σου στα μάτια. Η εικόνα <b>δεν</b> καταγράφεται ούτε αποθηκεύεται.","<b>What the mirror does:</b> it opens the front camera like a mirror. During the rounds you see your face with the point you're tapping flashing on it, so you tap exactly the right spot. It also helps with the acceptance statement: you say it looking yourself in the eye. The image is <b>never</b> recorded or stored.");
function mirPreview(){const dots=Object.entries(P).filter(([k,v])=>v.f==="body"&&k!=="SS").map(([k,v])=>`<circle class="pt" cx="${v.x}" cy="${v.y}" r="6"/>`).join("");
 return `<div class="mirbox" style="max-width:230px;margin:8px auto"><svg viewBox="0 0 200 250"><ellipse cx="100" cy="70" rx="47" ry="57" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="5 4" opacity=".8"/>${dots}</svg></div>`}

/* ---------- 6. SOS ---------- */
const sb=document.createElement("button");sb.id="sosBtn";sb.textContent="🆘 "+L("Πολύ έντονο","Too intense");document.body.appendChild(sb);sb.onclick=()=>sos();
function sosVis(){sb.textContent="🆘 "+L("Πολύ έντονο","Too intense");sb.classList.toggle("hidden",!(SET.agreed>=LEGAL_VER))}
function sos(){
 stopRun();mirrorOff();setNav("");
 const steps=[
  {head:L("Είσαι ασφαλής","You are safe"),text:L("Σταματάμε τη συνεδρία. Άφησε τα πόδια σου να πατάνε στο πάτωμα.","We've stopped the session. Let your feet rest on the floor."),dur:7},
  ...[1,2,3].map(n=>({head:L("Εισπνοή… 4","Breathe in… 4"),text:L("Αργά από τη μύτη","Slowly through your nose"),speak:L("Εισπνοή","Breathe in"),dur:4})).flatMap(x=>[x,{head:L("Εκπνοή… 6","Breathe out… 6"),text:L("Αργά από το στόμα","Slowly through your mouth"),speak:L("Εκπνοή","Breathe out"),dur:6}]),
  {head:"5",text:L("Κοίτα γύρω σου: ονόμασε 5 πράγματα που βλέπεις.","Look around: name 5 things you can see."),dur:14},
  {head:"4",text:L("4 πράγματα που μπορείς να αγγίξεις.","4 things you can touch."),dur:11},
  {head:"3",text:L("3 ήχους που ακούς.","3 sounds you can hear."),dur:10},
  {head:"2",text:L("2 μυρωδιές.","2 things you can smell."),dur:8},
  {head:"1",text:L("1 γεύση, ή κάτι καλό για τον εαυτό σου.","1 taste, or one kind thing about yourself."),dur:8},
  ...["KC","CB","UA","TOH"].map(p=>({pt:p,text:L("Χωρίς λόγια. Μόνο απαλό χτύπημα και ανάσα.","No words. Just gentle tapping and breathing."),speak:"",dur:9}))
 ];
 runSteps(steps,L("🆘 Γείωση","🆘 Grounding"),()=>{
  app.innerHTML=`<div class="card"><h2>${L("Πώς είσαι τώρα;","How are you now?")}</h2>
  <button class="big ok" id="s1">🙂 ${L("Καλύτερα","Better")}</button>
  <button class="big" id="s2">🕊 ${L("Θέλω να συνεχίσω απαλά (Χωρίς Δάκρυα)","Continue gently (Tearless Trauma)")}</button>
  <button class="big ghost" id="s3">📞 ${L("Θέλω να μιλήσω με κάποιον","I want to talk to someone")}</button>
  <div id="s3b" class="hidden">${EN()?CRISIS.en:CRISIS.el}</div></div>`;
  guide(L("Μπράβο που σταμάτησες και φρόντισες τον εαυτό σου. Αυτό είναι δύναμη.","Well done for pausing and looking after yourself. That is strength."));
  $("#s1").onclick=()=>show("home");$("#s2").onclick=()=>goSession("tearless");$("#s3").onclick=()=>$("#s3b").classList.remove("hidden");
 });
}
window.EFT_sos=sos;

/* ---------- IndexedDB for recordings ---------- */
const DBP=()=>new Promise((res,rej)=>{const r=indexedDB.open("eft_db",1);r.onupgradeneeded=()=>r.result.createObjectStore("recs",{keyPath:"id"});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const tx_=async(mode,fn)=>{const db=await DBP();return new Promise((res,rej)=>{const x=db.transaction("recs",mode);const s=x.objectStore("recs");const r=fn(s);x.oncomplete=()=>res(r&&r.result);x.onerror=()=>rej(x.error)})};
const dbPut=o=>tx_("readwrite",s=>s.put(o)),dbGet=id=>tx_("readonly",s=>s.get(id)),dbAll=()=>tx_("readonly",s=>s.getAll()),dbDel=id=>tx_("readwrite",s=>s.delete(id));
const mmss=s=>{s=Math.max(0,Math.round(s||0));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};

/* ---------- 1. RECORDING STUDIO ---------- */
let REC=null; // {mr,stream,chunks,t0,iv}
let AUD=null;
function stopAudio(){if(AUD){try{AUD.pause()}catch(e){}AUD=null}if(REC){try{REC.mr.stop()}catch(e){}REC.stream&&REC.stream.getTracks().forEach(x=>x.stop());clearInterval(REC.iv);REC=null}}
async function studio(recId,title,kind){
 stopRun();stopAudio();mirrorOff();setNav("session");CUR="studio";
 let rec=recId?await dbGet(recId):null;
 if(!rec)rec={id:"r"+Date.now().toString(36),title:title||"",kind:kind||"movie",created:Date.now(),markers:[],tests:[]};
 render();
 function render(){
  if(!rec.blob)return renderRec();
  renderPlay();
 }
 function renderRec(){
  app.innerHTML=`<div class="card"><h2>🎙 ${L("Ηχογράφηση της ιστορίας","Record your story")}</h2>
  <label>${L("Τίτλος ταινίας","Movie title")}</label><input type="text" id="rt" value="${esc(rec.title)}" placeholder="${L("π.χ. Η μέρα στο λιμάνι","e.g. The day at the harbour")}">
  <ol class="steps"><li>${L("Ξεκίνα λίγο <b>πριν</b> συμβεί κάτι δυσάρεστο.","Start a little <b>before</b> anything unpleasant happened.")}</li><li>${L("Πες την ιστορία με λεπτομέρειες: τι είδες, τι άκουσες, τι είπαν, τι ένιωσες.","Tell it in detail: what you saw, heard, what was said, what you felt.")}</li><li>${L("Αν η ένταση ανέβει πολύ, σταμάτα, δεν χρειάζεται να την τελειώσεις σήμερα.","If intensity rises too much, stop, you don't have to finish today.")}</li></ol>
  <div class="center" id="rs" style="font-size:22px;font-weight:800;margin:10px 0">${L("Έτοιμο","Ready")}</div>
  <button class="big acc bigtap" id="rb">⏺ ${L("Έναρξη ηχογράφησης","Start recording")}</button>
  <p class="muted">${L("Η ηχογράφηση μένει μόνο σε αυτή τη συσκευή.","The recording stays only on this device.")}</p></div>`;
  guide(L("Πάρε τον χρόνο σου. Θα σε ακούσω, και μετά θα ακούσεις κι εσύ τον εαυτό σου, σαν να είσαι απέναντι.","Take your time. I'll listen, and then you'll hear yourself too, as if sitting across from yourself."));
  $("#rb").onclick=async()=>{
   if(REC){REC.mr.stop();return}
   rec.title=$("#rt").value.trim()||L("Η ιστορία μου","My story");
   try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});
    const mime=["audio/mp4","audio/webm;codecs=opus","audio/webm"].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(m))||"";
    const mr=new MediaRecorder(stream,mime?{mimeType:mime}:undefined);const chunks=[];
    REC={mr,stream,chunks,t0:Date.now()};hush();
    mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
    mr.onstop=async()=>{clearInterval(REC.iv);stream.getTracks().forEach(x=>x.stop());rec.dur=(Date.now()-REC.t0)/1000;rec.mime=mr.mimeType||mime||"audio/webm";rec.blob=new Blob(chunks,{type:rec.mime});REC=null;await dbPut(rec);render()};
    mr.start(500);$("#rb").innerHTML="⏹ "+L("Τέλος ηχογράφησης","Stop recording");
    REC.iv=setInterval(()=>{const e=$("#rs");if(e)e.innerHTML=`<span class="rec-dot"></span>${mmss((Date.now()-REC.t0)/1000)}`},300);
   }catch(e){$("#rs").innerHTML=`<span class="muted" style="font-size:14px">${L("Δεν δόθηκε πρόσβαση στο μικρόφωνο. Επίτρεψέ την στις ρυθμίσεις του browser.","Microphone access wasn't granted. Allow it in your browser settings.")}</span>`}
  };
 }
 function renderPlay(){
  const url=URL.createObjectURL(rec.blob);AUD=new Audio(url);let test=null;
  app.innerHTML=`<div class="card"><h2>🎧 ${esc(rec.title)}</h2>
  <p class="muted">${L("Άκου την ιστορία σαν να τη λέει κάποιος άλλος. Όπου νιώσεις έστω και λίγη ένταση, πάτα <b>⚡ Εδώ</b>.","Listen as if someone else were telling it. Wherever you feel even a little intensity, press <b>⚡ Here</b>.")}</p>
  <div class="ptrack" id="tr"><div class="fill" id="tf"></div>${rec.markers.map((m,i)=>`<div class="mkr${m.done?" done":""}" style="left:${(m.t/(rec.dur||1)*100).toFixed(2)}%"></div>`).join("")}</div>
  <div class="row"><b id="tc">0:00</b><span class="muted">/ ${mmss(rec.dur)}</span></div>
  <div class="row" style="margin-top:8px"><button id="pp">▶ ${L("Άκου","Play")}</button><button class="ghost" id="bk5">↺ 5″</button></div>
  <button class="big acc bigtap" id="zap">⚡ ${L("Εδώ, ένταση","Here, intensity")}</button>
  <div id="tmsg"></div>
  <h3>${L("Στιγμές με ένταση (όψεις)","Moments of intensity (aspects)")}, <span id="mh">${rec.markers.length}</span></h3>
  <div id="ml">${rec.markers.length?"":`<p class="muted">${L("Ακόμα καμία. Πάτα ▶ και άκου.","None yet. Press ▶ and listen.")}</p>`}</div>
  <button class="big ok" id="tst">🧪 ${L("Τεστ: άκου όλη την ιστορία ξανά","Test: listen to the whole story again")}</button>
  <details class="more"><summary>${L("Περισσότερα","More")}</summary>
   <button class="big ghost" id="ttl">👆 ${L("Χτύπα στον τίτλο της ταινίας","Tap on the movie title")}</button>
   <button class="big ghost" id="rer">🔁 ${L("Νέα ηχογράφηση","Record again")}</button>
   <button class="big ghost" id="del">🗑 ${L("Διαγραφή ηχογράφησης","Delete recording")}</button></details></div>`;
  guide(rec.tests&&rec.tests.length?L("Ας την ακούσουμε ξανά. Πρόσεξε τι αλλάζει μέσα σου.","Let's listen again. Notice what changes inside you."):L("Τώρα άκου τον εαυτό σου. Εγώ θα κρατάω σημειώσεις όπου πατάς ⚡.","Now listen to yourself. I'll take notes wherever you press ⚡."));
  const ml=()=>{const mh=$("#mh");if(mh)mh.textContent=rec.markers.length;$("#ml").innerHTML=rec.markers.map((m,i)=>`<div class="mrow"><span class="tm">${m.done?"✅":"⚡"} ${mmss(m.t)}</span><input type="text" data-i="${i}" value="${esc(m.label||"")}" placeholder="${L("Τι ακούστηκε εδώ;","What happened here?")}"><button class="ghost" data-pl="${i}">▶</button><button data-tp="${i}">👆</button></div>`).join("")||$("#ml").innerHTML;
   document.querySelectorAll("#ml input").forEach(inp=>inp.onchange=async()=>{rec.markers[+inp.dataset.i].label=inp.value.trim();await dbPut(rec)});
   document.querySelectorAll("[data-pl]").forEach(b=>b.onclick=()=>{AUD.currentTime=Math.max(0,rec.markers[+b.dataset.pl].t-4);AUD.play()});
   document.querySelectorAll("[data-tp]").forEach(b=>b.onclick=async()=>{const i=+b.dataset.tp;const m=rec.markers[i];const inp=document.querySelector(`#ml input[data-i="${i}"]`);m.label=(inp&&inp.value.trim())||m.label||"";await dbPut(rec);stopAudio();
    goSession(rec.kind==="story"?"story":"movie",`${rec.title}, ${m.label||L("η στιγμή στο ","the moment at ")+mmss(m.t)}`);S.recRef={id:rec.id,i}})};
  if(rec.markers.length)ml();
  const upd=()=>{if(!AUD)return;const d=rec.dur||AUD.duration||1;$("#tf").style.width=Math.min(100,AUD.currentTime/d*100)+"%";$("#tc").textContent=mmss(AUD.currentTime)};
  AUD.ontimeupdate=upd;
  AUD.onplay=()=>$("#pp").textContent="⏸ "+L("Παύση","Pause");AUD.onpause=()=>{const b=$("#pp");if(b)b.textContent="▶ "+L("Άκου","Play")};
  AUD.onended=async()=>{if(test){rec.tests=rec.tests||[];rec.tests.push({d:Date.now(),hits:test.hits});await dbPut(rec);
   $("#tmsg").innerHTML=test.hits?`<div class="warn">${L(`Βρέθηκαν ${test.hits} νέες στιγμές με ένταση. Χτύπα σε αυτές και ξανατέσταρε.`,`${test.hits} new moments of intensity found. Tap on them and test again.`)}</div>`:`<div class="tip">🎉 <b>${L("Καθαρό!","Clear!")}</b> ${L("Άκουσες όλη την ιστορία χωρίς ένταση. Αυτή η ταινία δεν σε φορτίζει πια. Ξανατέσταρε σε μερικές μέρες.","You heard the whole story without intensity. This movie no longer charges you. Re-test in a few days.")}</div>`;
   say(test.hits?L("Βρήκαμε κι άλλες στιγμές. Πάμε σε αυτές.","We found more moments. Let's work on them."):L("Καθαρό. Η ιστορία δεν σε φορτίζει πια. Μπράβο.","Clear. The story no longer charges you. Well done."));test=null}};
  $("#tr").onclick=e=>{const r=e.currentTarget.getBoundingClientRect();AUD.currentTime=(e.clientX-r.left)/r.width*(rec.dur||AUD.duration||0)};
  $("#pp").onclick=()=>{hush();AUD.paused?AUD.play():AUD.pause()};
  $("#bk5").onclick=()=>{AUD.currentTime=Math.max(0,AUD.currentTime-5)};
  $("#zap").onclick=async()=>{const tt=AUD.currentTime;rec.markers.push({t:tt,label:"",done:false});rec.markers.sort((a,b)=>a.t-b.t);if(test)test.hits++;if(navigator.vibrate)navigator.vibrate(30);await dbPut(rec);
   const tr=$("#tr");tr.insertAdjacentHTML("beforeend",`<div class="mkr" style="left:${(tt/(rec.dur||1)*100).toFixed(2)}%"></div>`);ml()};
  $("#tst").onclick=()=>{hush();test={hits:0};$("#tmsg").innerHTML=`<div class="tip">${L("Τεστ σε εξέλιξη: φέρε τα πάντα ζωντανά στο μυαλό. Πάτα ⚡ μόνο αν νιώσεις ένταση.","Test running: bring it all vividly to mind. Press ⚡ only if you feel intensity.")}</div>`;AUD.currentTime=0;AUD.play()};
  $("#ttl").onclick=()=>{stopAudio();goSession(rec.kind==="story"?"story":"movie",rec.title);S.recId=rec.id};
  $("#rer").onclick=async()=>{stopAudio();delete rec.blob;rec.markers=[];rec.tests=[];await dbPut(rec);render()};
  $("#del").onclick=async e=>{const b=e.target;if(b.dataset.c!=="1"){b.dataset.c="1";b.textContent=L("Πάτα ξανά για διαγραφή","Tap again to delete");return}stopAudio();await dbDel(rec.id);show("journal")};
 }
}
window.EFT_studio=studio;window.EFT_CRISIS_RE=CRISIS_RE;window.EFT_sea=seaSVG;

/* ---------- 7. PROGRESS CHART ---------- */
function chartSVG(vals,breath){
 if(!vals||vals.length<2)return "";const W=300,H=130,px=30,py=18;const n=vals.length;
 const X=i=>px+i*(W-2*px)/(n-1),Y=v=>H-py-v/10*(H-2*py);
 return `<div class="chart"><svg viewBox="0 0 ${W} ${H}"><line x1="${px}" y1="${Y(0)}" x2="${W-px}" y2="${Y(0)}" stroke="var(--line)"/><line x1="${px}" y1="${Y(10)}" x2="${W-px}" y2="${Y(10)}" stroke="var(--line)" stroke-dasharray="3 3"/>
 <polyline fill="none" stroke="var(--acc)" stroke-width="3" points="${vals.map((v,i)=>X(i)+","+Y(v)).join(" ")}"/>
 ${vals.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="5" fill="var(--acc)"/><text x="${X(i)}" y="${Y(v)-9}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${v}</text><text x="${X(i)}" y="${H-2}" text-anchor="middle" font-size="10" fill="var(--muted)">${i===0?L("αρχή","start"):i}</text>`).join("")}
 </svg><div class="muted center">${breath?L("Αναπνοή ανά γύρο (στόχος: 10)","Breath per round (goal: 10)"):L("Ένταση ανά γύρο","Intensity per round")}</div></div>`;
}

/* ---------- 8. GUIDED SCRIPTS ---------- */
const PTS8=["TOH","EB","SE","UE","UN","CH","CB","UA"];
const SCRIPTS=[
 {id:"anx",ic:"🌪",n:["Άγχος","Anxiety"],setup:["Παρόλο που νιώθω αυτό το άγχος μέσα μου","Even though I feel this anxiety inside me"],
  r1:[["Αυτό το άγχος","This anxiety"],["Όλο αυτό το άγχος στο σώμα μου","All this anxiety in my body"],["Το νιώθω στο στήθος","I feel it in my chest"],["Το μυαλό μου τρέχει","My mind keeps racing"],["Τόσα πράγματα να γίνουν","So many things to do"],["Δεν μπορώ να ηρεμήσω","I can't calm down"],["Αυτό το σφίξιμο","This tightness"],["Όλο αυτό το άγχος","All this anxiety"]],
  r2:[["Κι αν μπορούσα να χαλαρώσω λίγο;","What if I could relax a little?"],["Αφήνω το σώμα μου να ηρεμήσει","I let my body settle"],["Μία ανάσα τη φορά","One breath at a time"],["Δεν χρειάζεται να τα λύσω όλα τώρα","I don't have to solve it all now"],["Επιλέγω λίγη ηρεμία","I choose a little calm"],["Το άγχος μπορεί να φύγει","The anxiety can leave"],["Είμαι ασφαλής αυτή τη στιγμή","I'm safe in this moment"],["Ηρεμία, εδώ και τώρα","Calm, here and now"]]},
 {id:"fear",ic:"😨",n:["Φόβος","Fear"],setup:["Παρόλο που έχω αυτόν τον φόβο","Even though I have this fear"],
  r1:[["Αυτός ο φόβος","This fear"],["Φοβάμαι","I'm scared"],["Κι αν συμβεί το χειρότερο;","What if the worst happens?"],["Το σώμα μου είναι σε επιφυλακή","My body is on alert"],["Αυτός ο φόβος στην κοιλιά","This fear in my stomach"],["Δεν νιώθω ασφαλής","I don't feel safe"],["Όλος αυτός ο φόβος","All this fear"],["Ο φόβος μου","My fear"]],
  r2:[["Ο φόβος ήθελε να με προστατέψει","The fear was trying to protect me"],["Τον ευχαριστώ","I thank it"],["Μπορεί τώρα να χαλαρώσει","It can relax now"],["Είμαι πιο δυνατός/ή απ' όσο νομίζω","I'm stronger than I think"],["Έχω ξεπεράσει δύσκολα και πριν","I've come through hard things before"],["Επιλέγω θάρρος","I choose courage"],["Ένα βήμα τη φορά","One step at a time"],["Ασφάλεια, εδώ και τώρα","Safety, here and now"]]},
 {id:"sleep",ic:"🌙",n:["Ύπνος","Sleep"],setup:["Παρόλο που δεν μπορώ να κοιμηθώ και το μυαλό μου δεν σταματά","Even though I can't sleep and my mind won't stop"],
  r1:[["Το μυαλό μου δεν σταματά","My mind won't stop"],["Όλες αυτές οι σκέψεις","All these thoughts"],["Η μέρα που πέρασε","The day that's passed"],["Τα αυριανά","Tomorrow's things"],["Ξαπλώνω και ξυπνάω πιο πολύ","I lie down and get more awake"],["Αυτή η ανησυχία","This restlessness"],["Δεν μπορώ να κλείσω το μυαλό","I can't switch off"],["Όλες αυτές οι σκέψεις","All these thoughts"]],
  r2:[["Αφήνω τη μέρα να τελειώσει","I let the day end"],["Οι σκέψεις μπορούν να περιμένουν ως αύριο","The thoughts can wait until tomorrow"],["Το σώμα μου βαραίνει","My body grows heavy"],["Τα βλέφαρα βαραίνουν","My eyelids grow heavy"],["Είναι ώρα για ξεκούραση","It's time to rest"],["Δεν χρειάζεται να κάνω τίποτα τώρα","I don't need to do anything now"],["Αφήνομαι","I let go"],["Ήσυχα… ήσυχα","Quiet… quiet"]]},
 {id:"crave",ic:"🍫",n:["Λαχτάρα","Craving"],setup:["Παρόλο που λαχταράω αυτό τώρα","Even though I'm craving this right now"],
  r1:[["Αυτή η λαχτάρα","This craving"],["Το θέλω τώρα","I want it now"],["Δεν μπορώ να σταματήσω να το σκέφτομαι","I can't stop thinking about it"],["Αυτή η ανάγκη","This urge"],["Το νιώθω στο στόμα, στο σώμα","I feel it in my mouth, my body"],["Μόνο λίγο…","Just a little…"],["Όλη αυτή η λαχτάρα","All this craving"],["Η λαχτάρα μου","My craving"]],
  r2:[["Τι νιώθω πραγματικά από κάτω;","What do I really feel underneath?"],["Ίσως είναι κούραση ή άγχος","Maybe it's tiredness or stress"],["Η λαχτάρα είναι κύμα, περνάει","A craving is a wave, it passes"],["Τη βλέπω να ανεβαίνει και να πέφτει","I watch it rise and fall"],["Μπορώ να διαλέξω","I can choose"],["Επιλέγω αυτό που με φροντίζει","I choose what takes care of me"],["Η λαχτάρα μικραίνει","The craving is getting smaller"],["Ελευθερία","Freedom"]]},
 {id:"anger",ic:"🔥",n:["Θυμός","Anger"],setup:["Παρόλο που είμαι θυμωμένος/η","Even though I'm angry"],
  r1:[["Αυτός ο θυμός","This anger"],["Είμαι τόσο θυμωμένος/η","I'm so angry"],["Δεν είναι δίκαιο","It's not fair"],["Δεν έπρεπε να γίνει έτσι","It shouldn't have happened like that"],["Αυτή η φωτιά μέσα μου","This fire inside me"],["Σφίγγω τα δόντια","I'm clenching my jaw"],["Όλος αυτός ο θυμός","All this anger"],["Ο θυμός μου","My anger"]],
  r2:[["Ο θυμός μου έχει λόγο","My anger has a reason"],["Δεν χρειάζεται να τον κουβαλάω όλη μέρα","I don't need to carry it all day"],["Αφήνω λίγη από τη φωτιά να φύγει","I let some of the fire go"],["Μπορώ να μιλήσω ήρεμα για ό,τι με πείραξε","I can calmly say what bothered me"],["Κρατάω το μάθημα, αφήνω το βάρος","I keep the lesson, release the weight"],["Το σώμα μου χαλαρώνει","My body relaxes"],["Ηρεμώ","I'm calming down"],["Είμαι εντάξει","I'm okay"]]},
 {id:"sad",ic:"🌧",n:["Λύπη","Sadness"],setup:["Παρόλο που νιώθω αυτή τη λύπη","Even though I feel this sadness"],
  r1:[["Αυτή η λύπη","This sadness"],["Νιώθω βαριά","I feel heavy"],["Αυτό το βάρος στην καρδιά","This weight in my heart"],["Μου λείπει","I miss it"],["Αυτή η μοναξιά","This loneliness"],["Τα δάκρυα που κρατάω","The tears I'm holding"],["Όλη αυτή η λύπη","All this sadness"],["Η λύπη μου","My sadness"]],
  r2:[["Η λύπη δείχνει πόσο νοιάζομαι","My sadness shows how much I care"],["Της επιτρέπω να είναι εδώ","I allow it to be here"],["Και της επιτρέπω να ελαφρύνει","And I allow it to lighten"],["Δεν είμαι μόνος/η","I'm not alone"],["Μπορώ να ζητήσω στήριξη","I can ask for support"],["Λίγο φως μπαίνει","A little light comes in"],["Είμαι ευγενικός/ή με τον εαυτό μου","I'm kind to myself"],["Λίγο πιο ελαφρά","A little lighter"]]}
];
TECH_SESS.script={name:{el:"Έτοιμη συνεδρία",en:"Guided script"},hint:{el:"",en:""},sudQ:{el:"Πόσο έντονο είναι τώρα;",en:"How intense is it now?"}};
function scriptsPage(){
 stopRun();setNav("tech");CUR="scripts";
 app.innerHTML=`<div class="card"><h2>🎧 ${L("Έτοιμες συνεδρίες με φωνή","Guided voice sessions")}</h2>
 <p class="muted">${L("Διάλεξε θέμα και χτύπα μαζί με τον οδηγό. Δύο γύροι: πρώτα αναγνωρίζουμε το συναίσθημα, μετά ανοίγουμε χώρο για αλλαγή.","Pick a theme and tap along with the guide. Two rounds: first we acknowledge the feeling, then we open space for change.")}</p>
 ${SCRIPTS.map(s=>`<div class="scard" data-s="${s.id}"><b>${s.ic} ${L(s.n[0],s.n[1])}</b><small class="muted">${esc(L(s.setup[0],s.setup[1]))}…</small></div>`).join("")}
 <div class="tip">🤝 <b>${L("Δανεικά Οφέλη:","Borrowing Benefits:")}</b> ${L("Πριν ξεκινήσεις μπορείς να σημειώσεις κι ένα δικό σου συγκεκριμένο γεγονός. Στο τέλος θα το ξαναμετρήσεις, συχνά πέφτει κι αυτό.","Before starting you can also note a specific event of your own. You'll re-rate it at the end, it often drops too.")}</div></div>`;
 guide(L("Διάλεξε ό,τι ταιριάζει σήμερα. Εγώ θα λέω τις φράσεις, εσύ επανάλαβέ τες και χτύπα μαζί μου.","Pick what fits today. I'll say the phrases, you repeat them and tap along with me."));
 document.querySelectorAll(".scard").forEach(c=>c.onclick=()=>scriptStart(SCRIPTS.find(s=>s.id===c.dataset.s)));
}
function scriptStart(sc){
 let v=null,own=null;
 app.innerHTML=`<div class="card"><h2>${sc.ic} ${L(sc.n[0],sc.n[1])}</h2>
 <label>${L("Πόσο έντονο είναι τώρα;","How intense is it now?")}</label>${sudPicker("sv",null)}
 <div id="seaBox">${seaSVG(5)}</div>
 <details class="more"><summary>🤝 ${L("Δανεικά Οφέλη, ένα δικό μου γεγονός (προαιρετικό)","Borrowing Benefits, an event of my own (optional)")}</summary>
 <input type="text" id="own" placeholder="${L("π.χ. ο καβγάς με τον αδερφό μου","e.g. the fight with my brother")}"><label>${L("Ένταση","Intensity")}</label>${sudPicker("ov",null)}</details>
 <button class="big acc" id="go" disabled>▶ ${L("Ξεκίνα","Start")}</button></div>`;
 bindSud("sv",n=>{v=n;$("#go").disabled=false;$("#seaBox").innerHTML=seaSVG(n)});bindSud("ov",n=>own=n);
 $("#go").onclick=()=>{
  const ownT=$("#own").value.trim();const ph=L(sc.setup[0],sc.setup[1])+", "+acc()+".";
  newSession("script",L(sc.n[0],sc.n[1]));S.sud0=S.sud=v;
  const steps=setupSteps(ph,false).concat(PTS8.map((p,i)=>({pt:p,text:L(sc.r1[i][0],sc.r1[i][1])})),[{head:L("Ανάσα","Breathe"),text:L("Μια βαθιά ανάσα… και συνεχίζουμε.","A deep breath… and on we go."),dur:5}],PTS8.map((p,i)=>({pt:p,text:L(sc.r2[i][0],sc.r2[i][1])})),[{head:L("Ανάσα","Breathe"),text:L("Εισπνοή… εκπνοή.","Breathe in… and out."),dur:5}]);
  runSteps(steps,"🎧 "+L(sc.n[0],sc.n[1]),ok=>{
   if(!ok){show("home");return}
   let a=null,b=null;
   app.innerHTML=`<div class="card"><h2>📏 ${L("Πώς είναι τώρα;","How is it now?")}</h2>
   <label>${L(sc.n[0],sc.n[1])}</label>${sudPicker("a1",null)}
   ${ownT?`<label>🤝 ${esc(ownT)} (${L("πριν","before")}: ${own??"?"})</label>${sudPicker("a2",null)}`:""}
   <button class="big acc" id="ok2">${L("Αποθήκευση","Save")}</button>
   <button class="big ghost" id="again">🔁 ${L("Ξανά","Again")}</button></div>`;
   guide(L("Πώς νιώθεις τώρα; Μέτρησε ξανά.","How do you feel now? Rate it again."));
   bindSud("a1",n=>a=n);if(ownT)bindSud("a2",n=>b=n);
   $("#again").onclick=()=>scriptStart(sc);
   $("#ok2").onclick=()=>{const J=LS.get("eft_journal",[]);J.unshift({d:Date.now(),tech:"script",topic:"🎧 "+L(sc.n[0],sc.n[1]),last:"",sud0:v,sud:a??v,rounds:2,aspects:0,complete:a===0,hist:[v,a??v]});
    if(ownT)J.unshift({d:Date.now()+1,tech:"script",topic:"🤝 "+ownT,last:"",sud0:own,sud:b,rounds:0,aspects:0,complete:b===0,hist:own!=null&&b!=null?[own,b]:null});
    LS.set("eft_journal",J.slice(0,500));S=null;
    app.innerHTML=`<div class="card center"><h2>🌿 ${L("Μπράβο","Well done")}</h2><p class="big-num">${v} → ${a??"–"}</p>${ownT?`<p>🤝 ${esc(ownT)}: <b>${own??"?"} → ${b??"?"}</b></p>`:""}${seaSVG(a??v)}<button class="big" id="h">🏠 ${ui("nHome")}</button></div>`;
    $("#h").onclick=()=>show("home")};
  });
 };
}
window.EFT_scripts=scriptsPage;

/* ---------- 9. AI HELPER (optional, user's own key) ---------- */
const KEY=()=>{try{return localStorage.getItem("risq_api_key")||""}catch(e){return ""}};
async function ai(system,user){
 const key=KEY();if(!key)throw new Error(L("Δεν υπάρχει κλειδί API.","No API key."));
 const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":key,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},
  body:JSON.stringify({model:"claude-haiku-5-5",max_tokens:700,system,messages:[{role:"user",content:user}]})});
 if(!r.ok){const tx2=await r.text();throw new Error(r.status===401?L("Λάθος κλειδί API.","Invalid API key."):r.status===429?L("Πολλά αιτήματα, δοκίμασε σε λίγο.","Too many requests, try again shortly."):"HTTP "+r.status+" "+tx2.slice(0,120))}
 const j=await r.json();const s=(j.content||[]).map(c=>c.text||"").join("");const m=s.match(/\{[\s\S]*\}/);return m?JSON.parse(m[0]):{};
}
const AI_SYS=()=>`You help a person use EFT (Emotional Freedom Techniques, as taught by Gary Craig) as a self-help tool. Respond in ${EN()?"English":"Greek (Modern Greek)"}. You are not a therapist: never diagnose, never give medical advice, never interpret trauma. Keep the person's own words. Output ONLY a JSON object, no prose. If the text suggests risk of suicide, self-harm, harm to others, abuse happening now, or a medical emergency, output {"crisis":true} and nothing else.`;
function aiReady(){return SET.ai&&SET.aiOk&&KEY()}
async function aiSetups(box){
 box.innerHTML=`<span class="spin"></span> ${L("Σκέφτομαι…","Thinking…")}`;
 try{const r=await ai(AI_SYS()+` Return {"crisis":false,"setups":[3 short EFT setup statements in the form ${EN()?"'Even though …, I deeply and completely accept myself.'":"'Παρόλο που …, αποδέχομαι βαθιά και ολοκληρωτικά τον εαυτό μου.'"}, specific, sensory, in the person's words, ${S.round>0?"for a later round (remaining intensity)":"first round"}],"reminder":"a short reminder phrase (max 8 words)"}`,
  `Issue: ${S.topic}\nEmotion: ${emoW(S.emo)||"-"}\nBody: ${S.body||"-"}\nTechnique: ${S.tech}\nSUD: ${S.sud}`);
  if(r.crisis){crisisCard(()=>stSetup());return}
  box.innerHTML=(r.setups||[]).map((x,i)=>`<div class="aiq"><div>${esc(x)}</div><button class="ghost" data-ai="${i}" style="margin-top:6px">${L("Χρησιμοποίησέ τη","Use it")}</button></div>`).join("")+(r.reminder?`<div class="muted">${L("Υπενθύμιση","Reminder")}: <b>${esc(r.reminder)}</b></div>`:"");
  box.querySelectorAll("[data-ai]").forEach(b=>b.onclick=()=>{$("#ph").value=r.setups[+b.dataset.ai];if(r.reminder)$("#rm").value=r.reminder});
 }catch(e){box.innerHTML=`<div class="warn">${esc(e.message)}</div>`}
}
async function aiDetective(box,text){
 box.innerHTML=`<span class="spin"></span> ${L("Σκέφτομαι…","Thinking…")}`;
 try{const r=await ai(AI_SYS()+` Act like Gary Craig's "detective" questioning. Return {"crisis":false,"questions":[3 gentle, short questions that help the person find SPECIFIC past events (who, when, where) behind what they wrote]}`,text);
  if(r.crisis){crisisCard(()=>show("tech"));return}
  box.innerHTML=(r.questions||[]).map((q,i)=>`<div class="aiq"><b>${esc(q)}</b><input type="text" data-q="${i}" placeholder="${L("Η απάντησή σου, ένα συγκεκριμένο γεγονός","Your answer, a specific event")}" style="margin-top:6px"><div class="row" style="margin-top:6px"><button data-go="${i}">👆 ${L("Χτύπα σε αυτό","Tap on this")}</button><button class="ghost" data-add="${i}">🌿 ${L("Στη λίστα","To list")}</button></div></div>`).join("");
  const val=i=>(box.querySelector(`[data-q="${i}"]`).value||"").trim();
  box.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{const v=val(+b.dataset.go);if(v)goSession("movie",v)});
  box.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{const v=val(+b.dataset.add);if(!v)return;const Lp=LS.get("eft_ppp",[]);Lp.push({id:Date.now().toString(36),t:v,sud:null,added:Date.now()});LS.set("eft_ppp",Lp);b.textContent="✅"});
 }catch(e){box.innerHTML=`<div class="warn">${esc(e.message)}</div>`}
}

/* ================= OVERRIDES OF MAIN SCREENS ================= */
const _stTopic=stTopic;
stTopic=function(){
 _stTopic();guide(gTopic());
 const card=app.querySelector(".card");const go=$("#go");
 if(["movie","story"].includes(S.tech)){
  go.insertAdjacentHTML("beforebegin",`<button class="big" id="recB">🎙 ${L("Ηχογράφησε την ιστορία & άκουσέ την","Record the story & listen to it")}</button>`);
  $("#recB").onclick=()=>{const tp=$("#topic").value.trim();studio(S.recId||null,tp,S.tech)};
 }
 if(["basic","pain","movie","story","ppp","tearless"].includes(S.tech)){
  go.insertAdjacentHTML("beforebegin",`<details class="more"${S.tech==="pain"?" open":""}><summary>🫀 ${L("Δείξε το στο σώμα","Show it on the body")}</summary>${bodyMapHTML("bm1")}</details>`);
  bindBodyMap("bm1");
 }
 const orig=go.onclick;go.onclick=()=>{const v=($("#topic")||{}).value||"";if(CRISIS_RE.test(v)){crisisCard(()=>{S.topic=v.trim();stSud(true)});return}orig()};
};
const _stSud=stSud;
stSud=function(first){
 _stSud(first);const br=S.tech==="breath";
 const ln=S.tech==="tearless"?GL.sudTear:GL.sud;guide(br?L(TECH_SESS.breath.sudQ.el,TECH_SESS.breath.sudQ.en):L(ln[0],ln[1]),first);
 const sudEl=$("#sud0");sudEl.insertAdjacentHTML("afterend",`<div id="seaBox">${seaSVG(S.sud,br)}<div class="sealab">${seaLabel(S.sud,br)}</div></div>`);
 sudEl.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{const n=+b.dataset.n;$("#seaBox").innerHTML=seaSVG(n,br)+`<div class="sealab">${seaLabel(n,br)}</div>`}));
};
const _stSetup=stSetup;
stSetup=function(){
 _stSetup();guide(S.round?L(GL.setup2[0],GL.setup2[1]):L(GL.setup[0],GL.setup[1]));
 const go=$("#go");
 go.insertAdjacentHTML("beforebegin",`<button class="ghost big" id="mir">🪞 ${L("Καθρέφτης","Mirror")}: ${MIR.on?"ON":"OFF"}</button><div id="mirMsg"></div>`);
 $("#mir").onclick=async()=>{if(MIR.on){mirrorOff();$("#mir").textContent="🪞 "+L("Καθρέφτης","Mirror")+": OFF";return}
  const ok=await mirrorOn();$("#mir").textContent="🪞 "+L("Καθρέφτης","Mirror")+": "+(ok?"ON":"OFF");$("#mirMsg").innerHTML=ok?mirPreview()+`<p class="muted center">${L("Βάλε το πρόσωπό σου μέσα στο διακεκομμένο οβάλ. Θα σε συνοδεύει σε όλους τους γύρους.","Fit your face inside the dashed oval. It will stay with you through all the rounds.")}</p>`:`<div class="warn">${mirrorMsg()}</div>`};
 $("#mir").insertAdjacentHTML("afterend",`<details class="more"><summary>🪞 ${L("Τι κάνει ο καθρέφτης;","What does the mirror do?")}</summary><p>${MIR_INFO()}</p></details>`);
 if(MIR.on)$("#mirMsg").innerHTML=mirPreview();
 if(aiReady()){go.insertAdjacentHTML("beforebegin",`<button class="ghost big" id="aiB">✨ ${L("Πρότεινε μου φράσεις (AI)","Suggest statements (AI)")}</button><div id="aiBox"></div>`);$("#aiB").onclick=()=>aiSetups($("#aiBox"))}
};
const _afterRate=afterRate;
afterRate=function(v){
 _afterRate(v);
 const h=S.history[S.history.length-1];const br=S.tech==="breath";const b=h.before,a=h.after;
 const done=br?a>=10:a===0,better=br?a>b:a<b;
 const line=done?L("Μηδέν. Νιώσε το για λίγο… Τώρα ας το δοκιμάσουμε: προσπάθησε να το ξαναφέρεις.","Zero. Feel that for a moment… Now let's test it: try to bring it back.")
  :better?L(`Από ${b} σε ${a}. Ωραία. Πάμε για ό,τι απέμεινε.`,`From ${b} to ${a}. Good. Let's go for what's left.`)
  :a===b?L("Δεν κουνήθηκε ακόμα, συμβαίνει. Ας γίνουμε πιο συγκεκριμένοι: ποια στιγμή, ποια εικόνα σε πειράζει πιο πολύ;","It hasn't moved yet, that happens. Let's get more specific: which moment, which image bothers you most?")
  :L("Ανέβηκε. Συχνά αυτό σημαίνει ότι βγήκε στην επιφάνεια κάτι καινούργιο. Τι είναι αυτό που νιώθεις τώρα;","It went up. Often that means something new surfaced. What are you feeling now?");
 guide(line);
 const nums=app.querySelector(".card .center");
 if(nums)nums.insertAdjacentHTML("afterend",seaSVG(a,br)+`<div class="sealab">${seaLabel(a,br)}</div>`+chartSVG([S.sud0].concat(S.history.map(x=>x.after)),br));
 if(S.tech==="pain"&&!done){
  const card=app.querySelector(".card");card.insertAdjacentHTML("beforeend",`<details class="more" open><summary>🫀 ${L("Μετακινήθηκε ο πόνος; Δείξε πού είναι τώρα","Did the pain move? Show where it is now")}</summary>${bodyMapHTML("bm2")}<button class="ghost big" id="bmn">${L("Νέα θέση → νέος γύρος","New location → new round")}</button></details>`);
  bindBodyMap("bm2");$("#bmn").onclick=()=>{const m=S.bodyMap[S.bodyMap.length-1];if(m){S.topic=(EN()?QUAL[m.q][2]:QUAL[m.q][1])+", "+L("νέα θέση","new location");S.body="";S.keepPhrase=false}stSetup()};
 }
 if(done&&S.recId){const card=app.querySelector(".card");card.insertAdjacentHTML("beforeend",`<button class="big" id="rtest">🧪 ${L("Τεστ με την ηχογράφηση","Test with the recording")}</button>`);$("#rtest").onclick=()=>studio(S.recId)}
};
const _finish=finish;
finish=function(complete){
 const snap={hist:[S.sud0].concat(S.history.map(x=>x.after)),br:S.tech==="breath",recRef:S.recRef,recId:S.recId,bm:S.bodyMap||null};
 mirrorOff();_finish(complete);
 const J=LS.get("eft_journal",[]);if(J[0]){J[0].hist=snap.hist;if(snap.bm)J[0].bm=snap.bm;LS.set("eft_journal",J)}
 const card=app.querySelector(".card");const bn=card&&card.querySelector(".big-num");
 const last=snap.hist[snap.hist.length-1];
 if(bn)bn.insertAdjacentHTML("afterend",seaSVG(last,snap.br)+chartSVG(snap.hist,snap.br));
 guide(complete?L("Μπράβο σου. Αυτό που έκανες σήμερα μετράει. Θα είμαι εδώ όποτε με χρειαστείς.","Well done. What you did today matters. I'll be here whenever you need me."):L("Το κρατάμε εδώ για τώρα. Μπορείς να συνεχίσεις όποτε θέλεις.","We'll keep it here for now. You can continue whenever you like."));
 const rid=(snap.recRef&&snap.recRef.id)||snap.recId;
 if(rid){(async()=>{const rec=await dbGet(rid);if(!rec)return;if(snap.recRef&&last===0&&rec.markers[snap.recRef.i]){rec.markers[snap.recRef.i].done=true;await dbPut(rec)}
  const c=app.querySelector(".card");if(c){c.insertAdjacentHTML("beforeend",`<button class="big acc" id="backRec">🎧 ${L("Πίσω στην ηχογράφηση","Back to the recording")}</button>`);$("#backRec").onclick=()=>studio(rid)}})()}
};
const _techPage=techPage;
techPage=function(id){
 _techPage(id);const card=app.querySelector(".card");
 if(id==="movie"||id==="story"){card.insertAdjacentHTML("beforeend",`<button class="big" id="recT">🎙 ${L("Ηχογράφησε την ιστορία","Record the story")}</button>`);$("#recT").onclick=()=>studio(null,"",id)}
 if(id==="borrow"){card.insertAdjacentHTML("beforeend",`<button class="big acc" id="scT">🎧 ${L("Έτοιμες συνεδρίες για να χτυπήσεις μαζί","Ready sessions to tap along with")}</button>`);$("#scT").onclick=scriptsPage}
 if(id==="detective"){
  card.insertAdjacentHTML("beforeend",aiReady()?`<h3>✨ ${L("Ντετέκτιβ με AI","AI detective")}</h3><textarea id="dt" placeholder="${L("Γράψε τι σε απασχολεί, π.χ. «νιώθω ότι δεν είμαι αρκετός στη δουλειά»","Write what's on your mind, e.g. \"I feel I'm not good enough at work\"")}"></textarea><button class="big" id="dtB">✨ ${L("Κάνε μου ερωτήσεις","Ask me questions")}</button><div id="dtBox"></div>`
   :`<p class="muted">✨ ${L("Ενεργοποίησε τον προαιρετικό AI βοηθό από την Αρχή → Ρυθμίσεις για να σου κάνει ερωτήσεις ντετέκτιβ.","Turn on the optional AI helper in Home → Settings to get detective questions.")}</p>`);
  const b=$("#dtB");if(b)b.onclick=()=>{const v=$("#dt").value.trim();if(!v)return;if(CRISIS_RE.test(v)){crisisCard(()=>techPage("detective"));return}aiDetective($("#dtBox"),v)};
 }
 const map={recipe:L("Αυτή είναι η βάση. Αν τη μάθεις καλά, όλα τα άλλα χτίζονται πάνω της.","This is the foundation. Learn it well and everything else builds on it."),tearless:L("Αυτή είναι η πιο απαλή μας προσέγγιση. Δεν χρειάζεται να ξαναζήσεις τίποτα.","This is our gentlest approach. You don't have to relive anything."),ppp:L("Αν κάνεις μόνο ένα πράγμα, κάνε αυτό. Λίγο κάθε μέρα.","If you do just one thing, do this. A little every day.")};
 if(map[id])guide(map[id],false);
};
const _pointsPage=pointsPage;
pointsPage=function(sel){
 _pointsPage(sel);const vid=$("#vid");
 vid.insertAdjacentHTML("afterend",`<button class="big ghost" id="mirV" style="margin:0 0 10px">🪞 ${L("Καθρέφτης, χτύπα βλέποντας τον εαυτό σου","Mirror, tap while watching yourself")}</button><div id="mirMsg"></div>`);
 $("#mirV").onclick=async()=>{const ok=await mirrorOn();if(!ok){$("#mirMsg").innerHTML=`<div class="warn">${mirrorMsg()}</div>`;return}
  runSteps([{pt:"EB",head:L("Βάλε το πρόσωπο στο οβάλ","Fit your face in the oval"),text:L("Κοίτα τα δάχτυλα στην οθόνη και κάνε το ίδιο.","Watch the fingers on screen and do the same."),dur:6}].concat(SEQ_SHORT().map(k=>({pt:k,text:L("Χτύπα μαζί, ένα, δύο… επτά","Tap along, one, two… seven")}))),"🪞 "+L("Καθρέφτης","Mirror"),()=>{mirrorOff();setNav("points");pointsPage("EB")})};
};
const _journal=journalPage;
journalPage=function(){
 _journal();
 const J=LS.get("eft_journal",[]),Lp=LS.get("eft_ppp",[]);
 const days=new Set(J.map(j=>new Date(j.d).toDateString()));let streak=0;const d=new Date();if(!days.has(d.toDateString()))d.setDate(d.getDate()-1);while(days.has(d.toDateString())){streak++;d.setDate(d.getDate()-1)}
 const drop=J.reduce((s,j)=>s+(j.sud0!=null&&j.sud!=null&&j.tech!=="breath"?Math.max(0,j.sud0-j.sud):0),0);
 const bars=[...Array(14)].map((_,i)=>{const x=new Date();x.setDate(x.getDate()-13+i);return J.filter(j=>new Date(j.d).toDateString()===x.toDateString()).length});const mx=Math.max(1,...bars);
 const plant=it=>it.done?["🌳","🌸","🌻","🌷","🌲"][parseInt(it.id,36)%5]:(it.sud==null||it.sud>=7?"🌱":it.sud>=4?"🌿":"🪴");
 app.insertAdjacentHTML("afterbegin",`<div class="card"><h2>📈 ${L("Η πρόοδός σου","Your progress")}</h2>
 <div class="stat3"><div><b>${streak}</b><small>${L("μέρες στη σειρά","day streak")}</small></div><div><b>${J.length}</b><small>${L("συνεδρίες","sessions")}</small></div><div><b>${drop}</b><small>${L("μονάδες έντασης έπεσαν","intensity points dropped")}</small></div></div>
 <div class="bars">${bars.map(n=>`<i style="height:${(n/mx*100).toFixed(0)}%" title="${n}"></i>`).join("")}</div><div class="muted center">${L("Συνεδρίες, τελευταίες 14 μέρες","Sessions, last 14 days")}</div>
 <h3>🌳 ${L("Ο κήπος της γαλήνης","Your peace garden")}</h3>
 <div class="garden" id="gdn">${Lp.length?Lp.map(it=>`<span data-g="${it.id}" title="${esc(it.t)}">${plant(it)}</span>`).join(""):`<small class="muted">${L("Πρόσθεσε γεγονότα στη λίστα, κάθε ένα που φτάνει στο 0 ανθίζει.","Add events to your list, each one that reaches 0 blossoms.")}</small>`}</div><div class="muted" id="gdt"></div></div>`);
 document.querySelectorAll("[data-g]").forEach(s=>s.onclick=()=>{const it=Lp.find(x=>x.id===s.dataset.g);$("#gdt").textContent=it.t+(it.done?" ✅":` · SUD ${it.sud??"?"}`)});
 // per-session mini charts
 const items=app.querySelectorAll(".card:last-of-type .jitem");
 J.slice(0,60).forEach((j,i)=>{if(j.hist&&j.hist.length>2&&items[i])items[i].insertAdjacentHTML("beforeend",`<div style="max-width:220px">${chartSVG(j.hist,j.tech==="breath")}</div>`)});
 // recordings
 dbAll().then(recs=>{if(!recs||!recs.length)return;recs.sort((a,b)=>b.created-a.created);
  const host=app.querySelectorAll(".card")[1];if(!host)return;
  host.insertAdjacentHTML("beforebegin",`<div class="card"><h2>🎙 ${L("Ηχογραφήσεις","Recordings")}</h2>${recs.map(r=>`<div class="jitem"><b>${esc(r.title)}</b><br><small class="muted">${new Date(r.created).toLocaleDateString(EN()?"en-GB":"el-GR")} · ${mmss(r.dur)} · ⚡ ${r.markers.length} (${r.markers.filter(m=>m.done).length} ✅)${r.tests&&r.tests.length?" · 🧪 "+(r.tests[r.tests.length-1].hits?r.tests[r.tests.length-1].hits+" ⚡":L("καθαρό","clear")):""}</small><div class="row" style="margin-top:6px"><button data-ro="${r.id}">🎧 ${L("Άνοιγμα","Open")}</button></div></div>`).join("")}</div>`);
  document.querySelectorAll("[data-ro]").forEach(b=>b.onclick=()=>studio(b.dataset.ro));
 }).catch(()=>{});
};
const _home=homePage;
homePage=function(){
 _home();
 const h4=$("#h4");h4.insertAdjacentHTML("afterend",`<button class="big ghost" id="h5">🎧 ${L("Έτοιμες συνεδρίες με φωνή","Guided voice sessions")}</button><button class="big ghost" id="h6">🎙 ${L("Ηχογράφησε μια ιστορία","Record a story")}</button>`);
 $("#h5").onclick=scriptsPage;$("#h6").onclick=()=>studio(null,"","movie");
 const first=app.querySelector(".card");
 const hr=new Date().getHours();
 guide((hr<12?L("Καλημέρα. ","Good morning. "):hr<18?L("Γεια σου. ","Hello. "):L("Καλησπέρα. ","Good evening. "))+L("Τι θα ήθελες να δουλέψουμε σήμερα;","What would you like to work on today?"),false);
 // settings additions
 const setCard=[...app.querySelectorAll(".card")].find(c=>c.querySelector("#dur"));
 if(setCard){setCard.insertAdjacentHTML("beforeend",`<div class="row" style="margin-top:8px"><button class="${SET.guide?"":"ghost"}" id="gd">🧑‍⚕️ ${L("Οδηγός","Guide")} ${SET.guide?"ON":"OFF"}</button></div>
  <h3>✨ ${L("AI βοηθός (προαιρετικό)","AI helper (optional)")}</h3>
  <p class="muted">${L("Προτείνει φράσεις Setup και κάνει ερωτήσεις ντετέκτιβ. Χρειάζεται internet και δικό σου κλειδί Anthropic API. Ό,τι γράφεις στα σημεία που χρησιμοποιούν AI στέλνεται στην Anthropic για επεξεργασία. Όλα τα υπόλοιπα μένουν στη συσκευή.","Suggests Setup statements and asks detective questions. Needs internet and your own Anthropic API key. What you write where AI is used is sent to Anthropic for processing. Everything else stays on your device.")}</p>
  <label class="chk"><input type="checkbox" id="aiOk"${SET.aiOk?" checked":""}> <span>${L("Συμφωνώ να στέλνονται αυτά τα κείμενα στην Anthropic όταν πατάω ✨.","I agree that these texts are sent to Anthropic when I press ✨.")}</span></label>
  <input type="text" id="aiKey" placeholder="sk-ant-…" value="${KEY()?"••••••••"+KEY().slice(-4):""}">
  <div class="row" style="margin-top:6px"><button class="${SET.ai?"":"ghost"}" id="aiOn">✨ AI ${SET.ai?"ON":"OFF"}</button><button class="ghost" id="aiSave">💾 ${L("Αποθήκευση κλειδιού","Save key")}</button></div><div id="aiMsg" class="muted"></div>`);
  $("#gd").onclick=()=>{SET.guide=!SET.guide;saveSet();homePage()};
  $("#aiOk").onchange=e=>{SET.aiOk=e.target.checked;if(!SET.aiOk)SET.ai=false;saveSet()};
  $("#aiSave").onclick=()=>{const v=$("#aiKey").value.trim();if(!v||v.startsWith("•")){$("#aiMsg").textContent=L("Γράψε το κλειδί.","Enter the key.");return}try{localStorage.setItem("risq_api_key",v)}catch(e){}$("#aiMsg").textContent="✅ "+L("Αποθηκεύτηκε στη συσκευή.","Saved on this device.")};
  $("#aiOn").onclick=()=>{if(!SET.ai&&!SET.aiOk){$("#aiMsg").textContent=L("Τσέκαρε πρώτα τη συγκατάθεση.","Tick the consent box first.");return}if(!SET.ai&&!KEY()){$("#aiMsg").textContent=L("Αποθήκευσε πρώτα κλειδί.","Save a key first.");return}SET.ai=!SET.ai;saveSet();homePage()};
 }
};
/* new library entries */
TECH.splice(1,0,{id:"scripts",ic:"🎧",n:{el:"Έτοιμες συνεδρίες με φωνή",en:"Guided voice sessions"},tag:{el:"νέο",en:"new"},s:{el:"Άγχος, φόβος, ύπνος, λαχτάρα, θυμός, λύπη, χτύπα μαζί με τον οδηγό",en:"Anxiety, fear, sleep, craving, anger, sadness, tap along with the guide"},start:()=>scriptsPage(),
 b:{el:`<p>Έτοιμα σενάρια δύο γύρων: πρώτα αναγνωρίζουμε το συναίσθημα, μετά ανοίγουμε χώρο για αλλαγή. Ιδανικά και για Δανεικά Οφέλη.</p>`,en:`<p>Ready two-round scripts: first we acknowledge the feeling, then open space for change. Also ideal for Borrowing Benefits.</p>`}});
TECH.splice(2,0,{id:"studio",ic:"🎙",n:{el:"Ηχογράφηση & Άκουσμα Ιστορίας",en:"Record & Listen to Your Story"},tag:{el:"νέο",en:"new"},s:{el:"Η Ταινία με τη φωνή σου: σημαδεύεις ⚡ τις στιγμές έντασης",en:"The Movie in your own voice: mark ⚡ the moments of intensity"},start:()=>studio(null,"","movie"),
 b:{el:`<ol class="steps"><li>Ηχογράφησε την ιστορία, ξεκινώντας πριν από το δυσάρεστο.</li><li>Άκουσέ την σαν να τη λέει άλλος. Πάτα <b>⚡</b> όπου νιώθεις ένταση.</li><li>Κάθε ⚡ γίνεται όψη: πάτα 👆 και χτύπα μέχρι το 0.</li><li><b>Τεστ:</b> άκου ολόκληρη την ηχογράφηση ξανά. Αν δεν πατήσεις κανένα ⚡, η ιστορία είναι «καθαρή».</li></ol><div class="muted">Η ηχογράφηση μένει μόνο στη συσκευή σου.</div>`,
  en:`<ol class="steps"><li>Record the story, starting before the unpleasant part.</li><li>Listen as if someone else were telling it. Press <b>⚡</b> wherever you feel intensity.</li><li>Each ⚡ becomes an aspect: press 👆 and tap until 0.</li><li><b>Test:</b> listen to the whole recording again. If you press no ⚡, the story is "clear".</li></ol><div class="muted">The recording stays only on your device.</div>`}});
TECH.splice(3,0,{id:"sos",ic:"🆘",n:{el:"Γείωση: «Είναι πολύ έντονο»",en:"Grounding: \"It's too intense\""},tag:{el:"ασφάλεια",en:"safety"},s:{el:"Ανάσα, 5-4-3-2-1, απαλό χτύπημα χωρίς λόγια",en:"Breathing, 5-4-3-2-1, gentle tapping without words"},start:()=>sos(),
 b:{el:`<p>Αν κάποια στιγμή η ένταση σε κατακλύσει, πάτα το κόκκινο κουμπί 🆘 που υπάρχει σε κάθε οθόνη. Η συνεδρία σταματά και σε οδηγούμε σε αργή αναπνοή, στην άσκηση 5-4-3-2-1 και σε απαλό χτύπημα χωρίς λόγια.</p>${CRISIS.el}`,
  en:`<p>If intensity ever overwhelms you, press the red 🆘 button on every screen. The session stops and you're guided through slow breathing, the 5-4-3-2-1 exercise and gentle tapping without words.</p>${CRISIS.en}`}});

/* nav cleanup: stop mic/camera/audio when leaving */
const _show=show;
show=function(v){stopAudio();if(v!=="session")mirrorOff();_show(v);sosVis()};
const _gate=gate;gate=function(){_gate();sosVis()};
const _chrome=chrome;chrome=function(){_chrome();sosVis()};
show(CUR==="studio"||CUR==="scripts"?"home":CUR);
})();
