/* EFT: phase 4: Optimal EFT in depth
   Based on Gary Craig's free material on Optimal EFT (The Unseen Therapist):
   Basic Formula (identify an issue, be quiet and loving, invite), getting quiet,
   specific events, aspects, testing, Personal Peace, Radiating Love,
   the Guard at the Gate, True Forgiveness, working for others / couples.
   Original wording by the author. Loaded after plus2.js. */
"use strict";
(function(){
const L=(el,en)=>t(el,en);
const guide=(a,b)=>window.EFT_guide&&window.EFT_guide(a,b);
const risky=s=>window.EFT_CRISIS_RE&&window.EFT_CRISIS_RE.test(s||"");
const sea=v=>window.EFT_sea?window.EFT_sea(v):"";
if(SET.oDur===undefined)SET.oDur=60;
if(SET.oPad===undefined)SET.oPad=true;
if(SET.oQuiet===undefined)SET.oQuiet="breath";
TECH_SESS.optimal={name:{el:"Optimal EFT",en:"Optimal EFT"},hint:{el:"",en:""}};

/* ---------- styles ---------- */
const css=`
.swirl{display:flex;justify-content:center;margin:4px 0 2px}
.swirl svg{width:230px;height:230px;max-width:70vw;max-height:70vw}
.swirl .r1{animation:osp 16s linear infinite}.swirl .r2{animation:osp 11s linear infinite reverse}.swirl .r3{animation:osp 23s linear infinite}
.swirl .r1,.swirl .r2,.swirl .r3,.swirl .core,.swirl .rg{transform-box:view-box;transform-origin:115px 115px}
.swirl .core{animation:obr 6s ease-in-out infinite}
@keyframes osp{to{transform:rotate(360deg)}}
@keyframes obr{0%,100%{transform:scale(.86);opacity:.75}50%{transform:scale(1.08);opacity:1}}
.swirl .rg{fill:none;stroke:#ffd27a;stroke-width:2;animation:org 5s ease-out infinite;opacity:0}
.swirl .rg.b{animation-delay:1.7s}.swirl .rg.c{animation-delay:3.4s}
@keyframes org{0%{transform:scale(.25);opacity:.9}100%{transform:scale(1.05);opacity:0}}
.swirl.breath .core{animation:obreath 10s ease-in-out infinite}
@keyframes obreath{0%{transform:scale(.55)}40%{transform:scale(1.08)}100%{transform:scale(.55)}}
.opaused *{animation-play-state:paused!important}
.ohead{font-size:22px;font-weight:800;color:var(--pri);margin:2px 0}
.otext{font-size:18px;font-weight:600;margin:8px 0;min-height:54px;line-height:1.45}
.olab{font-size:15px;color:var(--muted);min-height:22px}
.ohub .big{text-align:left}
.ohub .big small{display:block;font-weight:500;opacity:.8;font-size:13px}
.ostage{display:flex;gap:6px;justify-content:center;margin:8px 0}.ostage i{width:10px;height:10px;border-radius:50%;background:var(--line)}.ostage i.on{background:#e0a400}.ostage i.done{background:var(--ok)}
.ophrase{background:linear-gradient(135deg,#5b3f8c,#8a63b8);color:#fff;border-radius:12px;padding:13px;font-size:16.5px;font-weight:600;margin:8px 0}
.ostat{display:flex;gap:8px;text-align:center}.ostat div{flex:1;background:var(--soft);border-radius:10px;padding:8px 4px}.ostat b{display:block;font-size:22px;color:var(--acc)}
.otest{border:1px solid var(--line);border-radius:10px;padding:10px;margin:8px 0}
.otest.ok{border-color:var(--ok);background:rgba(42,140,85,.08)}
`;
const stl=document.createElement("style");stl.textContent=css;document.head.appendChild(stl);

/* ---------- soft ambient pad (optional) ---------- */
let PAD=null;
function padOn(){if(!SET.oPad||PAD)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state==="suspended")actx.resume();
 const g=actx.createGain();g.gain.value=0;g.connect(actx.destination);g.gain.linearRampToValueAtTime(.035,actx.currentTime+3);
 const os=[174.6,261.6,349.2].map((f,i)=>{const o=actx.createOscillator();o.type="sine";o.frequency.value=f;const og=actx.createGain();og.gain.value=i===1?.6:.35;o.connect(og).connect(g);o.start();return o});
 const lfo=actx.createOscillator(),lg=actx.createGain();lfo.frequency.value=.08;lg.gain.value=.015;lfo.connect(lg).connect(g.gain);lfo.start();
 PAD={g,os:os.concat([lfo])}}catch(e){PAD=null}}
function padOff(){if(!PAD)return;try{const p=PAD;p.g.gain.cancelScheduledValues(actx.currentTime);p.g.gain.setValueAtTime(p.g.gain.value,actx.currentTime);p.g.gain.linearRampToValueAtTime(0,actx.currentTime+1.2);setTimeout(()=>p.os.forEach(o=>{try{o.stop()}catch(e){}}),1400)}catch(e){}PAD=null}
const _stop=stopRun;
stopRun=function(){_stop();padOff()};

/* ---------- visuals ---------- */
function swirlSVG(mode){
 const rings=mode==="radiate"?`<circle class="rg" cx="115" cy="115" r="105"/><circle class="rg b" cx="115" cy="115" r="105"/><circle class="rg c" cx="115" cy="115" r="105"/>`:"";
 return `<div class="swirl ${mode==="breath"?"breath":""}" id="osw"><svg viewBox="0 0 230 230" xmlns="http://www.w3.org/2000/svg">
 <defs><radialGradient id="og1"><stop offset="0" stop-color="#fff6d8"/><stop offset=".45" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
 <linearGradient id="og2" x1="0" x2="1"><stop offset="0" stop-color="#b58df0" stop-opacity="0"/><stop offset="1" stop-color="#b58df0" stop-opacity=".85"/></linearGradient>
 <linearGradient id="og3" x1="0" x2="1"><stop offset="0" stop-color="#7cc6cf" stop-opacity="0"/><stop offset="1" stop-color="#7cc6cf" stop-opacity=".85"/></linearGradient></defs>
 ${rings}
 <g class="r1"><path d="M115 20 A95 95 0 0 1 210 115" stroke="url(#og2)" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M115 210 A95 95 0 0 1 20 115" stroke="url(#og2)" stroke-width="5" fill="none" stroke-linecap="round"/></g>
 <g class="r2"><path d="M115 40 A75 75 0 0 1 190 115" stroke="url(#og3)" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M115 190 A75 75 0 0 1 40 115" stroke="url(#og3)" stroke-width="4" fill="none" stroke-linecap="round"/></g>
 <g class="r3"><circle cx="115" cy="58" r="3" fill="#ffd27a"/><circle cx="172" cy="115" r="2.5" fill="#b58df0"/><circle cx="115" cy="172" r="3" fill="#7cc6cf"/><circle cx="58" cy="115" r="2.5" fill="#ffd27a"/></g>
 <circle class="core" cx="115" cy="115" r="58" fill="url(#og1)"/></svg></div>`;
}

/* ---------- guided invitation runner ---------- */
// phases: [{head,text,speak,dur,mode}] mode: breath | radiate | (default swirl)
function invite(title,phases,onDone,extra){
 stopRun();let i=0,t0=0,el=0,paused=false;RUN={};padOn();
 const draw=()=>{const p=phases[i];
  app.innerHTML=`<div class="card runner"><div class="muted">${esc(title)} · ${i+1}/${phases.length}</div>
  ${extra&&extra.stage!=null?`<div class="ostage">${extra.stages.map((s,k)=>`<i class="${k<extra.stage?"done":k===extra.stage?"on":""}"></i>`).join("")}</div>`:""}
  ${swirlSVG(p.mode)}
  <div class="ohead">${esc(p.head||"")}</div><div class="otext">${esc(p.text||"")}</div><div class="olab" id="olab"></div>
  <div class="bar"><i id="pbar"></i></div>
  <div class="bar" style="height:4px"><i style="width:${(i/phases.length*100).toFixed(1)}%;background:var(--pri)"></i></div>
  <div class="row" style="margin-top:10px"><button class="ghost" id="rPrev">⏮</button><button id="rPause">⏸ ${L("Παύση","Pause")}</button><button class="ghost" id="rMore">+30″</button><button class="ghost" id="rNext">⏭</button></div>
  <div class="row"><button class="ghost" id="rStop">⏹ ${L("Διακοπή","Stop")}</button><button class="ghost" id="rSos">🆘 ${L("Πολύ έντονο","Too intense")}</button></div></div>`;
  $("#rPrev").onclick=()=>{if(i>0){i--;start()}};$("#rNext").onclick=next;
  $("#rMore").onclick=()=>{phases[i].dur=(phases[i].dur||30)+30};
  $("#rPause").onclick=()=>{paused=!paused;$("#rPause").textContent=paused?L("▶ Συνέχεια","▶ Resume"):L("⏸ Παύση","⏸ Pause");$("#osw").classList.toggle("opaused",paused);if(paused){el+=Date.now()-t0;hush();padOff()}else{t0=Date.now();padOn()}};
  $("#rStop").onclick=()=>{stopRun();onDone&&onDone(false)};
  $("#rSos").onclick=()=>{stopRun();window.EFT_sos?window.EFT_sos():show("home")};
 };
 const start=()=>{el=0;t0=Date.now();paused=false;draw();const p=phases[i];say(p.speak!==undefined?p.speak:((p.head?p.head+". ":"")+(p.text||"")))};
 const next=()=>{i++;if(i>=phases.length){stopRun();onDone&&onDone(true)}else start()};
 RUN.iv=setInterval(()=>{if(paused||!phases[i])return;const p=phases[i];const d=(p.dur||30)*1000;const e=el+(Date.now()-t0);
  const b=$("#pbar");if(b)b.style.width=Math.min(100,e/d*100)+"%";
  if(p.mode==="breath"){const c=(e/1000)%10;const lb=$("#olab");if(lb)lb.textContent=c<4?L("⬆ Εισπνοή…","⬆ Breathe in…"):L("⬇ Εκπνοή…","⬇ Breathe out…")}
  else{const lb=$("#olab");const left=Math.max(0,Math.ceil((d-e)/1000));if(lb)lb.textContent=left>3?left+"″":""}
  if(e>=d)next()},200);
 start();
}

/* ---------- getting quiet ---------- */
const QUIET={
 breath:{ic:"🌬",n:["Ανάσα","Breath"],ph:()=>[{head:L("Ησύχασε με την ανάσα","Settle with the breath"),text:L("Ακολούθησε τον κύκλο: εισπνοή όσο μεγαλώνει, εκπνοή όσο μικραίνει. Η εκπνοή λίγο πιο μακριά.","Follow the circle: breathe in as it grows, out as it shrinks. Let the out-breath be a little longer."),dur:40,mode:"breath"}]},
 heart:{ic:"💓",n:["Καρδιά","Heartbeat"],ph:()=>[{head:L("Άκου την καρδιά","Listen to the heart"),text:L("Βάλε το χέρι στο στήθος. Νιώσε τον χτύπο. Δεν τον αλλάζεις, απλώς τον ακούς, σαν να ακούς τη θάλασσα από μακριά.","Put a hand on your chest. Feel the beat. You don't change it, you just listen, like listening to the sea from afar."),dur:40}]},
 count:{ic:"🔢",n:["Μέτρημα 10→1","Count 10→1"],ph:()=>[10,9,8,7,6,5,4,3,2,1].map(n=>({head:String(n),text:n===10?L("Με κάθε αριθμό, το σώμα βαραίνει και ησυχάζει λίγο ακόμα.","With every number, the body grows heavier and a little quieter."):n===5?L("Οι ώμοι πέφτουν. Το σαγόνι χαλαρώνει.","Shoulders drop. The jaw softens."):n===1?L("Ήσυχος, ήσυχη. Έτοιμος, έτοιμη.","Quiet. Ready."):"",speak:String(n)+(n===10?L(". Με κάθε αριθμό, το σώμα βαραίνει.",". With every number, the body grows heavier."):n===5?L(". Οι ώμοι πέφτουν.",". Shoulders drop."):n===1?L(". Ήσυχα.",". Quiet."):""),dur:4}))},
 tap:{ic:"👆",n:["Ένας γύρος χτύπημα","One tapping round"],ph:null},
 none:{ic:"⏩",n:["Είμαι ήδη ήσυχος/η","I'm already quiet"],ph:()=>[]}
};
function quietThen(key,next,onStop){
 const q=QUIET[key]||QUIET.breath;
 if(key==="tap"){runSteps(seqSteps(SEQ_SHORT(),L("Απλώς ανάπνεε και ησύχασε","Just breathe and settle")),"🌬 "+L("Ησύχασμα","Getting quiet"),ok=>ok?next():onStop());return}
 const ph=q.ph();if(!ph.length){next();return}
 invite("🌬 "+L("Ησύχασμα","Getting quiet"),ph,ok=>ok?next():onStop());
}
const quietChips=sel=>`<div class="chips" id="oq">${Object.entries(QUIET).map(([k,q])=>`<button class="chip ${k===sel?"on":""}" data-q="${k}">${q.ic} ${L(q.n[0],q.n[1])}</button>`).join("")}</div>`;
function bindQuiet(cb){document.querySelectorAll("#oq .chip").forEach(b=>b.onclick=()=>{document.querySelectorAll("#oq .chip").forEach(x=>x.classList.remove("on"));b.classList.add("on");cb(b.dataset.q)})}

/* ---------- storage ---------- */
const OJ=()=>LS.get("eft_journal",[]).filter(j=>j.tech==="optimal");
function saveJ(e){const J=LS.get("eft_journal",[]);J.unshift(Object.assign({d:Date.now(),tech:"optimal",last:"",rounds:1,aspects:0,complete:false},e));LS.set("eft_journal",J.slice(0,500))}
const BL=()=>LS.get("eft_oblocks",[]),saveBL=a=>LS.set("eft_oblocks",a);
const FU=()=>LS.get("eft_ofollow",[]),saveFU=a=>LS.set("eft_ofollow",a);
function addPPP(title,sud){const A=LS.get("eft_ppp",[]);A.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),t:title,sud:sud??null,added:Date.now()});LS.set("eft_ppp",A)}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);

/* ================= HUB ================= */
function hub(){
 stopRun();setNav("tech");CUR="tech";window.scrollTo(0,0);
 const J=OJ();const today=new Date().toDateString();const tN=J.filter(j=>new Date(j.d).toDateString()===today).length;
 const rated=J.filter(j=>j.sud0!=null&&j.sud!=null);const avg=rated.length?(rated.reduce((s,j)=>s+(j.sud0-j.sud),0)/rated.length).toFixed(1):"–";
 const fu=FU().filter(f=>f.after==null);const bl=BL().filter(b=>!b.done);
 const B=(id,ic,a,b)=>`<button class="big ghost" id="${id}">${ic} ${a}<small>${b}</small></button>`;
 app.innerHTML=`<div class="card ohub"><button class="ghost" id="bk">← ${ui("nTech")}</button>
 <h2 style="margin-top:10px">✨ Optimal EFT</h2>
 <p class="muted">${L("Η μεταγενέστερη μορφή του EFT από τον Gary Craig: χωρίς χτύπημα. Δύο βήματα: (1) διαλέγεις κάτι συγκεκριμένο, (2) ησυχάζεις, γίνεσαι τρυφερός/ή και προσκαλείς τον «Αθέατο Θεραπευτή» να το φροντίσει.","Gary Craig's later form of EFT: no tapping. Two steps: (1) pick something specific, (2) get quiet, be loving and invite the \"Unseen Therapist\" to take care of it.")}</p>
 <button class="big acc" id="oF">✨ ${L("Βασική Φόρμουλα","Basic Formula")}<small>${L("Σωματική ενόχληση, συγκεκριμένο γεγονός ή γενικό θέμα","A physical discomfort, a specific event or a global issue")}</small></button>
 ${B("oQ","🌬",L("Ησύχασε μόνο","Just get quiet"),L("Ανάσα, καρδιά, μέτρημα ή ένας γύρος χτύπημα","Breath, heartbeat, counting or one tapping round"))}
 ${B("oP","🌿",L("Προσωπική Γαλήνη με Optimal","Personal Peace with Optimal"),L("Η λίστα των γεγονότων σου, ένα-ένα","Your list of events, one by one"))}
 ${B("oT","🧪",L("Τεστάρισε τη δουλειά","Test your work"),L("Ψάξε ό,τι κρύβεται πριν πεις «τελείωσε»","Look for what's hiding before you say \"done\""))}
 ${B("oR","💛",L("Ακτινοβολία Αγάπης","Radiating Love"),L("Από σένα, προς όλους. Τα εμπόδια που φανερώνονται γίνονται δουλειά","From you, to everyone. The blocks that show up become your work"))}
 ${B("oG","🛡",L("Ο Φύλακας της Πύλης","The Guard at the Gate"),L("Μαλακώνεις την αντίσταση με κατανόηση, όχι με μάχη","Soften resistance with understanding, not a fight"))}
 ${B("oW","🕊",L("Αληθινή Συγχώρεση","True Forgiveness"),L("Σταματάς να κρατάς σκορ, για τη δική σου ελευθερία","Stop keeping score, for your own freedom"))}
 ${B("oS","🤝",L("Για άλλον ή για ζευγάρι","For someone else or a couple"),L("Με τη συγκατάθεσή τους, από κοντά ή από μακριά","With their consent, in person or at a distance"))}
 ${B("oI","📖",L("Οι ιδέες του Optimal EFT","The ideas of Optimal EFT"),L("Τι είναι, πώς σκέφτεται ο Craig, πότε ταιριάζει","What it is, how Craig thinks about it, when it fits"))}
 </div>
 <div class="card"><h2>📈 ${L("Η πορεία σου","Your progress")}</h2>
 <div class="ostat"><div><b>${tN}</b><small>${L("σήμερα","today")}</small></div><div><b>${J.length}</b><small>${L("συνεδρίες","sessions")}</small></div><div><b>${avg}</b><small>${L("μέση πτώση","avg drop")}</small></div></div>
 ${bl.length?`<h3>🧱 ${L("Εμπόδια προς δουλειά","Blocks to work on")} (${bl.length})</h3>${bl.slice(0,5).map(b=>`<div class="jitem"><b>${esc(b.t)}</b> <small class="muted">${esc(b.src||"")}</small><div class="row" style="margin-top:6px"><button data-bw="${b.id}">✨ ${L("Δούλεψέ το","Work on it")}</button><button class="ghost" data-bd="${b.id}">✓</button></div></div>`).join("")}`:""}
 ${fu.length?`<h3>🤝 ${L("Να ρωτήσω πώς είναι","Ask how they are")} (${fu.length})</h3>${fu.map(f=>`<div class="jitem"><b>${esc(f.who)}</b>: ${esc(f.topic)} <span class="tag">${L("πριν","before")} ${f.before??"?"}</span><div class="row" style="margin-top:6px"><button data-fu="${f.id}">📏 ${L("Ενημέρωσε","Update")}</button></div></div>`).join("")}`:""}
 ${J.length?`<h3>🕰 ${L("Τελευταίες","Latest")}</h3>${J.slice(0,5).map(j=>`<div class="jitem"><b>${esc(j.topic)}</b><br><small class="muted">${new Date(j.d).toLocaleDateString(EN()?"en-GB":"el-GR")}</small> <span class="delta ${j.sud<j.sud0?"good":""}">${j.sud0??"–"} → ${j.sud??"–"}</span> ${j.complete?"✅":""}</div>`).join("")}`:`<p class="muted">${L("Ξεκίνα με τη Βασική Φόρμουλα σε μια μικρή σωματική ενόχληση. Ο Craig το προτείνει ως πρώτο, εύκολο βήμα για να χτίσεις εμπιστοσύνη.","Start with the Basic Formula on a small physical discomfort. Craig suggests it as an easy first step to build confidence.")}</p>`}
 </div>
 <div class="card"><h2>⚙️ ${L("Ρυθμίσεις Optimal","Optimal settings")}</h2>
 <label>${L("Διάρκεια κύριας πρόσκλησης","Length of the main invitation")}</label>
 <div class="chips" id="odur">${[30,60,90,120,180].map(s=>`<button class="chip ${SET.oDur===s?"on":""}" data-s="${s}">${s<60?s+"″":(s/60)+"′"}</button>`).join("")}</div>
 <label>${L("Όταν πατάς «Συνεδρία»","When you press \"Session\"")}</label>
 <div class="chips" id="osm">${[["ask","🧭","Ρώτα με κάθε φορά","Ask me every time"],["tap","👆","Πάντα χτύπημα","Always tapping"],["opt","✨","Πάντα Optimal","Always Optimal"]].map(o=>`<button class="chip ${SET.sessMode===o[0]?"on":""}" data-m="${o[0]}">${o[1]} ${L(o[2],o[3])}</button>`).join("")}</div>
 <label>${L("Προεπιλεγμένο ησύχασμα","Default way to get quiet")}</label>${quietChips(SET.oQuiet)}
 <div class="row" style="margin-top:10px"><button class="${SET.oPad?"":"ghost"}" id="opad">🎵 ${L("Απαλός ήχος υποβάθρου","Soft background tone")} ${SET.oPad?"ON":"OFF"}</button></div></div>`;
 guide(L("Εδώ δεν χτυπάμε. Ησυχάζουμε, αγαπάμε και αφήνουμε τη θεραπεία να έρθει. Από πού θες να ξεκινήσουμε;","Here we don't tap. We get quiet, we love, and we let the healing come. Where would you like to start?"));
 $("#bk").onclick=techList;
 $("#oF").onclick=()=>formula();$("#oQ").onclick=()=>quietOnly();$("#oP").onclick=pppPage;$("#oT").onclick=()=>testPage(null);
 $("#oR").onclick=radiate;$("#oG").onclick=()=>guardPage();$("#oW").onclick=forgive;$("#oS").onclick=surrogate;$("#oI").onclick=ideas;
 document.querySelectorAll("#odur .chip").forEach(b=>b.onclick=()=>{SET.oDur=+b.dataset.s;saveSet();hub()});
 bindQuiet(k=>{SET.oQuiet=k;saveSet()});
 document.querySelectorAll("#osm .chip").forEach(b=>b.onclick=()=>{SET.sessMode=b.dataset.m;saveSet();hub()});
 $("#opad").onclick=()=>{SET.oPad=!SET.oPad;saveSet();hub()};
 document.querySelectorAll("[data-bw]").forEach(b=>b.onclick=()=>{const x=BL().find(y=>y.id===b.dataset.bw);formula({kind:"event",topic:x.t,blockId:x.id})});
 document.querySelectorAll("[data-bd]").forEach(b=>b.onclick=()=>{const A=BL();const x=A.find(y=>y.id===b.dataset.bd);x.done=Date.now();saveBL(A);hub()});
 document.querySelectorAll("[data-fu]").forEach(b=>b.onclick=()=>followUp(b.dataset.fu));
}
window.EFT_optimal=hub;

function quietOnly(){
 app.innerHTML=`<div class="card"><button class="ghost" id="bk">← Optimal EFT</button><h2 style="margin-top:10px">🌬 ${L("Ησύχασε","Get quiet")}</h2>
 <p>${L("Το ησύχασμα είναι η πόρτα του Optimal EFT. Ο Craig προτείνει απλούς τρόπους: να προσέχεις την ανάσα ή τον χτύπο της καρδιάς, να μετράς αντίστροφα από το 10, ή ακόμα κι έναν γύρο χτύπημα. Δεν ψάχνουμε τέλειο διαλογισμό, μόνο λίγη ησυχία.","Getting quiet is the doorway to Optimal EFT. Craig suggests simple ways: watch the breath or the heartbeat, count down from 10, or even one round of tapping. We're not after perfect meditation, just a little stillness.")}</p>
 ${quietChips(SET.oQuiet==="none"?"breath":SET.oQuiet)}<button class="big acc" id="go">▶ ${L("Ξεκίνα","Start")}</button></div>`;
 let k=SET.oQuiet==="none"?"breath":SET.oQuiet;bindQuiet(x=>k=x);$("#bk").onclick=hub;
 $("#go").onclick=()=>quietThen(k,()=>{app.innerHTML=`<div class="card center"><h2>🌿 ${L("Ησυχία","Stillness")}</h2>${swirlSVG()}<p>${L("Μείνε εδώ όσο θες. Όταν είσαι έτοιμος/η, μπορείς να προσκαλέσεις τον Αθέατο Θεραπευτή σε κάτι συγκεκριμένο.","Stay here as long as you like. When you're ready, you can invite the Unseen Therapist into something specific.")}</p><button class="big acc" id="f">✨ ${L("Βασική Φόρμουλα","Basic Formula")}</button><button class="big ghost" id="h">← Optimal EFT</button></div>`;$("#f").onclick=()=>formula({quiet:"none"});$("#h").onclick=hub},hub);
}

/* ================= BASIC FORMULA ================= */
const _goSessFn=(a,b,c)=>{const m=SET.sessMode;SET.sessMode="tap";goSession(a,b,c);SET.sessMode=m};
const KINDS={phys:["🩹","Σωματική ενόχληση","Physical discomfort"],event:["🎬","Συγκεκριμένο γεγονός","Specific event"],global:["🪑","Γενικό θέμα","Global issue"]};
function formula(pre){
 pre=pre||{};stopRun();setNav("tech");CUR="tech";window.scrollTo(0,0);
 const F={kind:pre.kind||"phys",topic:pre.topic||"",where:"",feel:"",emo:-1,ev:"",sud0:null,sud:null,hist:[],rounds:0,tries:0,aspects:[],pppId:pre.pppId||null,blockId:pre.blockId||null,who:pre.who||null,quiet:pre.quiet||SET.oQuiet,parent:pre.parent||null};
 if(pre.topic&&!pre.kind)F.kind="event";
 const draw=()=>{
  const k=F.kind;
  app.innerHTML=`<div class="card"><button class="ghost" id="bk">← Optimal EFT</button><h2 style="margin-top:10px">✨ ${L("Βασική Φόρμουλα","Basic Formula")}${F.who?` · 🤝 ${esc(F.who)}`:""}</h2>
  <div class="tip"><b>1.</b> ${L("Διάλεξε κάτι συγκεκριμένο.","Identify something specific.")} <b>2.</b> ${L("Ησύχασε, γίνε τρυφερός/ή και κάλεσε τον Αθέατο Θεραπευτή να το φροντίσει.","Get quiet, be loving and invite the Unseen Therapist to take care of it.")}</div>
  <button class="ghost" id="oTapSw" style="margin:4px 0">👆 ${L("Προτιμώ με χτύπημα","I'd rather tap")}</button>
  ${F.parent?`<p class="muted">↳ ${L("Νέα όψη του","New aspect of")}: <b>${esc(F.parent)}</b></p>`:""}
  <label>${L("Με τι θα δουλέψουμε;","What shall we work on?")}</label>
  <div class="chips" id="okind">${Object.entries(KINDS).map(([kk,v])=>`<button class="chip ${kk===k?"on":""}" data-k="${kk}">${v[0]} ${L(v[1],v[2])}</button>`).join("")}</div>
  <div id="ofields"></div>
  <label>${L("Πόσο έντονο είναι τώρα; (0-10)","How intense is it now? (0-10)")}</label>${sudPicker("os",F.sud0)}<div id="oseaB">${F.sud0!=null?sea(F.sud0):""}</div>
  <label>${L("Πώς θα ησυχάσεις;","How will you get quiet?")}</label>${quietChips(F.quiet)}
  <button class="big acc" id="go" disabled>▶ ${L("Ξεκίνα την πρόσκληση","Begin the invitation")}</button></div>`;
  const fl=$("#ofields");
  if(k==="phys"){fl.innerHTML=`<label>${L("Πού ακριβώς;","Where exactly?")}</label><input type="text" id="ow" value="${esc(F.where)}" placeholder="${L("π.χ. δεξιός ώμος, κρόταφοι, στομάχι","e.g. right shoulder, temples, stomach")}">
   <label>${L("Πώς είναι; (προαιρετικό)","What is it like? (optional)")}</label><input type="text" id="of" value="${esc(F.feel)}" placeholder="${L("π.χ. σφίξιμο, κάψιμο, βάρος, τσίμπημα","e.g. tightness, burning, heaviness, sting")}">
   <p class="muted">${L("Ο Craig ξεκινά τους αρχάριους από μια μικρή σωματική ενόχληση: είναι μετρήσιμη και η αλλαγή φαίνεται γρήγορα. Για ιατρικά θέματα, πάντα και γιατρός.","Craig starts beginners on a small physical discomfort: it's measurable and change shows quickly. For medical issues, always see a doctor as well.")}</p>`;
   $("#ow").oninput=e=>{F.where=e.target.value;chk()};$("#of").oninput=e=>F.feel=e.target.value}
  else if(k==="event"){fl.innerHTML=`<label>${L("Το συναίσθημα","The emotion")}</label><div class="chips qchips" id="oemo">${EMO.slice(0,11).map((e,i)=>`<button class="chip ${F.emo===i?"on":""}" data-i="${i}">${EN()?e[2]:e[0]}</button>`).join("")}</div>
   <label>${L("Το γεγονός, σαν σύντομη ταινία με μία κορύφωση","The event, as a short movie with one peak")}</label><input type="text" id="oev" value="${esc(F.ev||F.topic)}" placeholder="${L("π.χ. ο δάσκαλος με φώναξε μπροστά σε όλη την τάξη","e.g. the teacher shouted at me in front of the whole class")}">
   <div class="ophrase" id="oph"></div>
   <p class="muted">${L("Όχι «ο πατέρας μου με μάλωνε συχνά» (γενικό), αλλά «τότε στα όγδοα γενέθλιά μου που…» (συγκεκριμένο). Αν λυθεί ένα γεγονός και εμφανιστεί άλλο, το δουλεύουμε κι αυτό.","Not \"my father often scolded me\" (global) but \"that time at my eighth birthday when…\" (specific). If one event clears and another surfaces, we work on that too.")}</p>`;
   document.querySelectorAll("#oemo .chip").forEach(b=>b.onclick=()=>{F.emo=+b.dataset.i;document.querySelectorAll("#oemo .chip").forEach(x=>x.classList.toggle("on",x===b));ph();chk()});
   $("#oev").oninput=e=>{F.ev=e.target.value;ph();chk()};ph()}
  else{fl.innerHTML=`<label>${L("Το γενικό θέμα","The global issue")}</label><input type="text" id="og" value="${esc(F.topic)}" placeholder="${L("π.χ. δεν είμαι αρκετός, φοβάμαι τις συγκρούσεις","e.g. I'm not good enough, I fear conflict")}">
   <div class="tip">${L("Ο Craig συχνά προσκαλεί πρώτα τον Αθέατο Θεραπευτή στο γενικό θέμα. Μερικές φορές αρκεί. Αν όχι, ψάχνουμε τα «πόδια του τραπεζιού»: τα συγκεκριμένα γεγονότα που το στηρίζουν.","Craig often invites the Unseen Therapist into the global issue first. Sometimes that's enough. If not, we look for the \"table legs\": the specific events holding it up.")}</div>
   ${window.EFT_tables?`<button class="ghost big" id="otb">🪑 ${L("Βρες τα πόδια του τραπεζιού","Find the table legs")}</button>`:""}`;
   $("#og").oninput=e=>{F.topic=e.target.value;chk()};if($("#otb"))$("#otb").onclick=window.EFT_tables}
  document.querySelectorAll("#okind .chip").forEach(b=>b.onclick=()=>{F.kind=b.dataset.k;draw()});
  bindSud("os",n=>{F.sud0=n;$("#oseaB").innerHTML=sea(n);chk()});bindQuiet(q=>F.quiet=q);
  $("#bk").onclick=hub;$("#go").onclick=go;chk();
  $("#oTapSw").onclick=()=>{const tp=F.kind==="phys"?F.where:F.kind==="event"?(F.ev||F.topic):F.topic;if(F.pppId){const it=LS.get("eft_ppp",[]).find(x=>x.id===F.pppId);_goSessFn("ppp",it?it.t:tp,F.pppId)}else _goSessFn(F.kind==="phys"?"pain":"basic",(tp||"").trim())};
 };
 const phrase=()=>F.emo>=0||F.ev?L(`Τη φορά που ένιωσα τόσο ${F.emo>=0?EMO[F.emo][0]:"…"} όταν ${F.ev||"…"}`,`The time I felt so ${F.emo>=0?EMO[F.emo][2]:"…"} when ${F.ev||"…"}`):"";
 const ph=()=>{const e=$("#oph");if(e){const p=phrase();e.textContent=p||L("Τη φορά που ένιωσα τόσο … όταν …","The time I felt so … when …")}};
 const label=()=>F.kind==="phys"?(F.feel?F.feel+", ":"")+F.where:F.kind==="event"?phrase():F.topic;
 const chk=()=>{const ok=F.sud0!=null&&(F.kind==="phys"?F.where.trim():F.kind==="event"?F.ev.trim():F.topic.trim());const g=$("#go");if(g)g.disabled=!ok};
 const go=()=>{F.topic=label().trim();if(risky(F.topic)){window.EFT_crisis?window.EFT_crisis(()=>{F.cleared=true;go2()}):go2();return}go2()};
 const go2=()=>{F.sud=F.sud0;F.hist=[F.sud0];quietThen(F.quiet,round,()=>draw())};
 const round=()=>{F.rounds++;F.tries++;
  const who=F.who;const D=SET.oDur;
  const tgt=F.kind==="phys"?L(`το σημείο: ${F.where}`,`the area: ${F.where}`):L(`«${F.topic}»`,`"${F.topic}"`);
  const ph=[
   {head:L("Φέρε το απαλά στο μυαλό","Gently bring it to mind"),text:who?L(`Σκέψου τον/την ${who} και ${tgt}. Χωρίς ανάλυση.`,`Think of ${who} and ${tgt}. No analysing.`):L(`Φέρε στο μυαλό ${tgt}. Δεν χρειάζεται να το ξαναζήσεις, αρκεί να ξέρεις πού είναι.`,`Bring to mind ${tgt}. You don't need to relive it, just know where it is.`),dur:12},
   {head:L("Με αγάπη","With love"),text:L("Μην το πολεμάς. Κοίταξέ το με καλοσύνη, όπως κοιτάς ένα φοβισμένο παιδί.","Don't fight it. Look at it with kindness, the way you'd look at a frightened child."),dur:15},
   {head:L("Πρόσκληση","Invitation"),text:who?L(`Κάλεσε σιωπηλά τον Αθέατο Θεραπευτή: «Σε παρακαλώ, φρόντισε αυτό για τον/την ${who}».`,`Silently invite the Unseen Therapist: "Please take care of this for ${who}."`):L("Κάλεσε σιωπηλά τον Αθέατο Θεραπευτή: «Σε παρακαλώ, φρόντισε αυτό».","Silently invite the Unseen Therapist: \"Please take care of this.\""),dur:12},
   {head:L("Λουτρό αγάπης","Bathed in love"),text:F.kind==="phys"?L(`Φαντάσου θεραπευτική αγάπη, σαν ζεστό φως, να στροβιλίζεται γύρω και μέσα από ${F.where}. Εσύ απλώς παρατηρείς.`,`Imagine healing love, like warm light, swirling around and through ${F.where}. You simply watch.`):L("Φαντάσου θεραπευτική αγάπη να λούζει τη σκηνή και το συναίσθημα, σε έναν ήπιο στρόβιλο, μέχρι να γαληνέψει.","Imagine healing love bathing the scene and the feeling, in a gentle swirl, until it grows peaceful."),dur:D},
   {head:L("Άφησέ το","Let it go"),text:L("Δεν χρειάζεται να κάνεις τίποτα. Η δουλειά δεν είναι δική σου. Παρατήρησε τι αλλάζει: στο σώμα, στις σκέψεις, στις εικόνες.","You don't need to do anything. The work isn't yours. Notice what changes: in the body, the thoughts, the images."),dur:15}
  ];
  invite("✨ "+L("Γύρος","Round")+" "+F.rounds,ph,ok=>ok?rate():draw());
 };
 const rate=()=>{let v=null;
  app.innerHTML=`<div class="card"><h2>📏 ${L("Πώς είναι τώρα;","How is it now?")}</h2><p><b>${esc(F.topic)}</b></p>
  <p class="muted">${L("Πριν","Before")}: ${F.hist.join(" → ")}</p>
  ${F.kind==="event"?`<p class="muted">${L("Φέρε ξανά τη σκηνή στο μυαλό και μέτρησε ειλικρινά.","Bring the scene back to mind and rate honestly.")}</p>`:F.kind==="phys"?`<p class="muted">${L("Νιώσε ξανά το σημείο. Άλλαξε η ένταση, η θέση ή η αίσθηση;","Feel the area again. Did the intensity, location or sensation change?")}</p>`:""}
  ${sudPicker("oa",null)}<div id="oseaB"></div><div id="onext"></div></div>`;
  guide(L("Πώς νιώθεις τώρα; Μέτρησε ξανά από 0 έως 10.","How do you feel now? Rate it again from 0 to 10."));
  bindSud("oa",n=>{v=n;$("#oseaB").innerHTML=sea(n);decide(n)});
 };
 const decide=n=>{const prev=F.sud;const nx=$("#onext");
  let msg,btns="";
  if(n===0){msg=`<div class="tip">🌟 ${L("Μηδέν! Ο Craig όμως επιμένει: τεστάρισε πριν πεις «τελείωσε». Ο Φύλακας της Πύλης συχνά κρύβει λεπτομέρειες.","Zero! But Craig insists: test before you call it done. The Guard at the Gate often hides details.")}</div>`;
   btns=`<button class="big acc" id="oTest">🧪 ${L("Τεστάρισέ το τώρα","Test it now")}</button><button class="big ghost" id="oSave">💾 ${L("Αποθήκευση","Save")}</button>`}
  else if(n<prev){msg=`<div class="tip">📉 ${L(`Έπεσε από ${prev} σε ${n}. Συνέχισε με την ίδια πρόσκληση, ή δες αν άλλαξε η όψη: άλλο σημείο, άλλο συναίσθημα, άλλη εικόνα;`,`Down from ${prev} to ${n}. Keep going with the same invitation, or check whether the aspect shifted: another spot, emotion, image?`)}</div>`;
   btns=`<button class="big acc" id="oAgain">🔁 ${L("Άλλος ένας γύρος","One more round")}</button><button class="big ghost" id="oAsp">🔀 ${L("Εμφανίστηκε άλλη όψη","Another aspect showed up")}</button><button class="big ghost" id="oSave">💾 ${L("Φτάνει για τώρα, αποθήκευση","Enough for now, save")}</button>`}
  else{const tr=F.tries;
   msg=tr<3?`<div class="tip">${L(`Δεν άλλαξε ακόμα (προσπάθεια ${tr} από 3). Ο Craig λέει: επανάλαβε έως 3 φορές. Ησύχασε λίγο περισσότερο, μάκρυνε την πρόσκληση ή γίνε πιο συγκεκριμένος/η.`,`No change yet (attempt ${tr} of 3). Craig says: repeat up to 3 times. Get a little quieter, lengthen the invitation, or be more specific.`)}</div>`
    :`<div class="warn">${L("Μετά από 3 προσπάθειες, ο Craig προτείνει: πήγαινε σε άλλο θέμα ή άλλη ενόχληση, ή σπάσε το σε μικρότερα κομμάτια. Συνήθως μέσα σε 5 θέματα έρχεται η πρώτη αλλαγή. Μπορεί επίσης να αξίζει μια ματιά στον Φύλακα της Πύλης, ή ένας γύρος με χτύπημα (Gold Standard).","After 3 attempts, Craig suggests: move to another issue or discomfort, or break it into smaller pieces. The first change usually comes within 5 issues. It may also be worth a look at the Guard at the Gate, or a round with tapping (Gold Standard).")}</div>`;
   btns=(tr<3?`<button class="big acc" id="oAgain">🔁 ${L("Ξανά, πιο ήσυχα","Again, more quietly")}</button>`:"")+`<button class="big ${tr<3?"ghost":"acc"}" id="oAsp">🔍 ${L("Πιο συγκεκριμένο κομμάτι","A more specific piece")}</button><button class="big ghost" id="oGd">🛡 ${L("Ο Φύλακας της Πύλης","The Guard at the Gate")}</button><button class="big ghost" id="oTap">👆 ${L("Δοκίμασε με χτύπημα","Try with tapping")}</button><button class="big ghost" id="oSave">💾 ${L("Αποθήκευση","Save")}</button>`}
  F.sud=n;F.hist.push(n);if(n<prev)F.tries=0;
  nx.innerHTML=msg+btns;
  const on=(id,f)=>{const e=$("#"+id);if(e)e.onclick=f};
  on("oAgain",round);on("oSave",()=>save(true));
  on("oTest",()=>{save(false);testPage({topic:F.topic,kind:F.kind,who:F.who})});
  on("oAsp",()=>{const nm=prompt(L("Ποια όψη; (π.χ. ο τόνος της φωνής του, το κάψιμο πήγε στον λαιμό)","Which aspect? (e.g. the tone of his voice, the burning moved to the neck)"));if(!nm||!nm.trim())return;F.aspects.push(nm.trim());save(false);formula({kind:F.kind==="global"?"event":F.kind,topic:nm.trim(),parent:F.topic,who:F.who,quiet:"none"})});
  on("oGd",()=>{save(false);guardPage(F.topic)});
  on("oTap",()=>{save(false);goSession("basic",F.topic)});
 };
 let saved=false;
 const save=end=>{if(!saved){saved=true;saveJ({topic:(F.who?"🤝 "+F.who+": ":"✨ ")+F.topic,last:F.aspects[F.aspects.length-1]||"",sud0:F.sud0,sud:F.sud,rounds:F.rounds,aspects:F.aspects.length,complete:F.sud===0,hist:F.hist.slice()})}
  else{const J=LS.get("eft_journal",[]);const j=J.find(x=>x.tech==="optimal"&&x.sud0===F.sud0&&x.topic.endsWith(F.topic));if(j){j.sud=F.sud;j.rounds=F.rounds;j.complete=F.sud===0;j.hist=F.hist.slice();LS.set("eft_journal",J)}}
  if(F.pppId){const A=LS.get("eft_ppp",[]);const it=A.find(x=>x.id===F.pppId);if(it){it.sud=F.sud;if(F.sud===0)it.done=Date.now();LS.set("eft_ppp",A)}}
  if(F.blockId&&F.sud===0){const A=BL();const b=A.find(x=>x.id===F.blockId);if(b){b.done=Date.now();saveBL(A)}}
  if(end)doneCard(F)};
 draw();
}
function doneCard(F){
 app.innerHTML=`<div class="card center"><h2>🌿 ${L("Ολοκληρώθηκε","Complete")}</h2><p><b>${esc(F.topic)}</b></p><p class="big-num">${F.sud0} → ${F.sud}</p>${sea(F.sud)}
 <p class="muted">${L("Ο Craig λέει ότι στο Optimal EFT ωφελείται και αυτός που προσκαλεί. Πρόσεξε πώς νιώθεις εσύ τώρα.","Craig says that in Optimal EFT the one who invites benefits too. Notice how you feel now.")}</p>
 ${F.sud>0?`<button class="big ghost" id="oPpp">🌿 ${L("Βάλ' το στη Λίστα Γαλήνης για αύριο","Add to the Peace list for tomorrow")}</button>`:""}
 <button class="big acc" id="oN">✨ ${L("Επόμενο θέμα","Next issue")}</button><button class="big ghost" id="oH">← Optimal EFT</button></div>`;
 guide(F.sud<F.sud0?L("Ωραία δουλειά. Άφησε την αλλαγή να κατασταλάξει.","Lovely work. Let the change settle."):L("Κάθε προσπάθεια μετράει. Αύριο ξανά, με φρεσκάδα.","Every attempt counts. Again tomorrow, fresh."));
 if($("#oPpp"))$("#oPpp").onclick=()=>{if(!F.pppId)addPPP(F.topic,F.sud);$("#oPpp").disabled=true;$("#oPpp").textContent="✅ "+L("Προστέθηκε","Added")};
 $("#oN").onclick=()=>formula();$("#oH").onclick=hub;
}

/* ================= TESTING ================= */
const TESTS=[
 {id:"vivid",ic:"🎥",n:["Ζωντανή εικόνα","Vivid imagining"],d:["Φέρε τη σκηνή όσο πιο ζωντανά μπορείς: μεγάλωσε τα χρώματα, δυνάμωσε τους ήχους, κοντά τα πρόσωπα. Προσπάθησε πραγματικά να ταραχτείς. Ένα χλιαρό «το σκέφτηκα» δεν μετράει.","Bring the scene back as vividly as you can: brighten the colours, turn up the sounds, bring the faces close. Genuinely try to get upset. A lukewarm \"I thought about it\" doesn't count."],guided:true},
 {id:"story",ic:"🗣",n:["Πες την ιστορία","Tell the story"],d:["Διηγήσου το γεγονός φωναχτά, με λεπτομέρειες, από λίγο πριν αρχίσει. Σταμάτα σε κάθε σημείο που ανεβαίνει έστω και λίγο η ένταση: αυτό είναι νέα όψη.","Tell the event out loud, in detail, starting a little before it began. Stop at any point where intensity rises even slightly: that's a new aspect."],studio:true},
 {id:"say",ic:"💬",n:["Πες αυτό","Say this"],d:["Πες φωναχτά μια φράση που αγγίζει το καυτό σημείο και μέτρησε πόσο αληθινή νιώθεις ότι είναι, 0-10. Αν δυσκολεύεσαι να την πεις, ρώτα: τι λέω στον εαυτό μου γι' αυτό;","Say out loud a phrase that touches the hot spot and rate how true it feels, 0-10. If it's hard to say, ask: what do I tell myself about it?"],say:true},
 {id:"real",ic:"🌍",n:["Η πραγματική κατάσταση","The real situation"],d:["Το ιδανικό τεστ: όταν είναι ασφαλές, μπες στην πραγματική κατάσταση (το ύψος, η ομιλία, η κουβέντα με το πρόσωπο) και πρόσεξε τι νιώθεις.","The ideal test: when it is safe, step into the real situation (the height, the talk, the conversation with the person) and notice what you feel."]},
 {id:"props",ic:"🖼",n:["Αντικείμενα & φωτογραφίες","Props & photos"],d:["Κοίτα μια φωτογραφία, άκου ένα τραγούδι, πιάσε ένα αντικείμενο που συνδέεται με το θέμα. Παρατήρησε κάθε αντίδραση.","Look at a photo, listen to a song, hold an object linked to the issue. Notice any reaction."]},
 {id:"role",ic:"🎭",n:["Παιχνίδι ρόλων","Role play"],d:["Αναπαράστησε τη σκηνή: μιμήσου τη φωνή ή τη χειρονομία του άλλου, ή ζήτα από έναν φίλο να το κάνει. Γέλιο ή ηρεμία σημαίνει επιτυχία· σφίξιμο σημαίνει κι άλλη δουλειά.","Re-enact the scene: mimic the other person's voice or gesture, or ask a friend to. Laughter or calm means success; tightening means more work."]},
 {id:"humor",ic:"😄",n:["Λίγο χιούμορ","A little humour"],d:["Πες κάτι αστείο για το θέμα. Αν χαμογελάς άνετα, είναι καλό σημάδι. Αν πειράζεσαι, κάτι μένει ακόμα.","Say something funny about the issue. If you smile easily, it's a good sign. If it stings, something is still there."]}
];
function testPage(ctx){
 stopRun();setNav("tech");CUR="tech";window.scrollTo(0,0);
 const res=ctx&&ctx.res?ctx.res:{};ctx=ctx||{};ctx.res=res;
 app.innerHTML=`<div class="card"><button class="ghost" id="bk">← Optimal EFT</button><h2 style="margin-top:10px">🧪 ${L("Τεστάρισε τη δουλειά","Test your work")}</h2>
 ${ctx.topic?`<p><b>${esc(ctx.topic)}</b></p>`:`<label>${L("Τι θέλεις να τεστάρεις;","What do you want to test?")}</label><input type="text" id="tt" placeholder="${L("ένα θέμα που δούλεψες","an issue you worked on")}">`}
 <p class="muted">${L("Τεστάρουμε προς το τέλος, όταν η ένταση είναι ήδη χαμηλή. Αν κάποιο τεστ ξυπνήσει ένταση, δεν είναι αποτυχία: βρήκες την επόμενη όψη.","We test towards the end, when intensity is already low. If a test stirs something up, that's not failure: you've found the next aspect.")}</p>
 ${TESTS.map(x=>`<div class="otest ${res[x.id]==="ok"?"ok":""}"><b>${x.ic} ${L(x.n[0],x.n[1])}</b> ${res[x.id]==="ok"?"✅":res[x.id]==="hot"?"🔥":""}<p style="margin:6px 0">${L(x.d[0],x.d[1])}</p>
 ${x.say?`<input type="text" id="sy" placeholder="${L("π.χ. «Ακόμα με πειράζει που με πρόδωσε»","e.g. \"It still bothers me that he betrayed me\"")}"><label>${L("Πόσο αληθινό ακούγεται; (0-10)","How true does it feel? (0-10)")}</label>${sudPicker("syv",null)}`:""}
 <div class="row" style="margin-top:6px">${x.guided?`<button class="ghost" data-g="${x.id}">▶ ${L("Οδηγός 40″","Guide 40″")}</button>`:""}${x.studio&&window.EFT_studio?`<button class="ghost" data-st="1">🎙 ${L("Ηχογράφησε","Record")}</button>`:""}<button class="ok" data-ok="${x.id}">😌 ${L("Ήρεμο","Calm")}</button><button class="acc" data-hot="${x.id}">🔥 ${L("Κάτι ένιωσα","Felt something")}</button></div></div>`).join("")}
 </div>`;
 guide(L("Ας ψάξουμε μαζί αν κρύβεται κάτι ακόμα. Ψάχνουμε με περιέργεια, όχι με φόβο.","Let's look together for anything still hiding. We search with curiosity, not fear."));
 const topic=()=>ctx.topic||($("#tt")?$("#tt").value.trim():"");
 $("#bk").onclick=hub;
 let syv=null;if($("#syv"))bindSud("syv",n=>syv=n);
 document.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{const tp=topic();invite("🧪 "+L("Ζωντανή εικόνα","Vivid imagining"),[{head:L("Κάν' το ζωντανό","Make it vivid"),text:L(`Φέρε ${tp?"«"+tp+"»":"τη σκηνή"} μπροστά σου. Μεγάλωσε τα χρώματα, δυνάμωσε τους ήχους. Προσπάθησε να ταραχτείς.`,`Bring ${tp?"\""+tp+"\"":"the scene"} in front of you. Brighten the colours, turn up the sounds. Try to get upset.`),dur:40}],()=>testPage(ctx))});
 document.querySelectorAll("[data-st]").forEach(b=>b.onclick=()=>window.EFT_studio());
 document.querySelectorAll("[data-ok]").forEach(b=>b.onclick=()=>{res[b.dataset.ok]="ok";if(b.dataset.ok==="say"&&syv>0){res.say="hot";hot("say");return}ctx.topic=topic()||ctx.topic;testPage(ctx);
  const n=Object.values(res).filter(v=>v==="ok").length;if(n>=3&&ctx.topic){const J=LS.get("eft_journal",[]);const j=J.find(x=>x.tech==="optimal"&&x.topic.endsWith(ctx.topic));if(j&&!j.tested){j.tested=Date.now();LS.set("eft_journal",J)}}});
 const hot=id=>{const tp=topic();const said=$("#sy")?$("#sy").value.trim():"";
  const nm=prompt(L("Τι ακριβώς ξύπνησε; Αυτή είναι η επόμενη όψη.","What exactly stirred? That's the next aspect."),id==="say"&&said?said:"");res[id]="hot";
  if(nm&&nm.trim()){formula({kind:"event",topic:nm.trim(),parent:tp||null,who:ctx.who,quiet:"none"})}else{ctx.topic=tp||ctx.topic;testPage(ctx)}};
 document.querySelectorAll("[data-hot]").forEach(b=>b.onclick=()=>hot(b.dataset.hot));
}

/* ================= PERSONAL PEACE WITH OPTIMAL ================= */
function pppPage(){
 stopRun();window.scrollTo(0,0);
 const A=LS.get("eft_ppp",[]);const open=A.filter(x=>!x.done).sort((a,b)=>(b.sud??0)-(a.sud??0));const done=A.filter(x=>x.done);
 app.innerHTML=`<div class="card"><button class="ghost" id="bk">← Optimal EFT</button><h2 style="margin-top:10px">🌿 ${L("Προσωπική Γαλήνη με Optimal","Personal Peace with Optimal")}</h2>
 <p>${L("Ο Craig θεωρεί τη Διαδικασία Προσωπικής Γαλήνης τον πυρήνα και του Optimal EFT: γράφεις όλα τα ενοχλητικά συγκεκριμένα γεγονότα της ζωής σου και προσκαλείς τον Αθέατο Θεραπευτή σε ένα-δύο κάθε μέρα. Όσο πέφτουν τα πόδια, πέφτουν και τα τραπέζια.","Craig sees the Personal Peace Procedure as the core of Optimal EFT too: list every bothersome specific event of your life and invite the Unseen Therapist into one or two each day. As the legs fall, so do the tables.")}</p>
 <div class="row"><input type="text" id="pn" placeholder="${L("Τίτλος ταινίας, π.χ. «Το χαστούκι στην αυλή, 1988»","Movie title, e.g. The slap in the schoolyard, 1988")}" style="flex:3"><button id="pa" style="flex:1">＋</button></div>
 <div style="margin-top:10px">${open.map(x=>`<div class="jitem"><b>${esc(x.t)}</b> <span class="tag">SUD ${x.sud??"?"}</span><div class="row" style="margin-top:6px"><button data-o="${x.id}">✨ Optimal</button><button class="ghost" data-tp="${x.id}">👆 ${L("Χτύπημα","Tapping")}</button></div></div>`).join("")||`<p class="muted">${L("Η λίστα είναι άδεια. Ξεκίνα γράφοντας 5 γεγονότα που ακόμα σε πειράζουν.","The list is empty. Start by writing 5 events that still bother you.")}</p>`}</div>
 ${done.length?`<p class="muted">✅ ${done.length} ${L("γεγονότα στο μηδέν","events at zero")}</p>`:""}</div>`;
 guide(L("Ένα γεγονός την ημέρα, με αγάπη. Ποιο σε βαραίνει πιο πολύ σήμερα;","One event a day, with love. Which one weighs on you most today?"));
 $("#bk").onclick=hub;
 $("#pa").onclick=()=>{const tt=$("#pn").value.trim();if(!tt)return;addPPP(tt,null);pppPage()};
 document.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{const it=LS.get("eft_ppp",[]).find(x=>x.id===b.dataset.o);formula({kind:"event",topic:it.t,pppId:it.id})});
 document.querySelectorAll("[data-tp]").forEach(b=>b.onclick=()=>{const it=LS.get("eft_ppp",[]).find(x=>x.id===b.dataset.tp);goSession("ppp",it.t,it.id)});
}

/* ================= RADIATING LOVE ================= */
const RSTG=[
 {k:"self",ic:"🫀",n:["Εσύ","Yourself"],ask:null,txt:["Νιώσε μια μικρή ζεστασιά στο κέντρο του στήθους, σαν φλόγα κεριού. Άφησέ τη να μεγαλώσει και να γεμίσει όλο σου το σώμα. Είναι για σένα, ακριβώς όπως είσαι.","Feel a small warmth in the centre of your chest, like a candle flame. Let it grow and fill your whole body. It's for you, exactly as you are."]},
 {k:"loved",ic:"💞",n:["Κάποιος που αγαπάς","Someone you love"],ask:["Ποιον αγαπάς εύκολα;","Who do you love easily?"],txt:["Άφησε το φως να ξεχειλίσει από το στήθος σου και να φτάσει στον/στην {n}. Δες το να τον/την τυλίγει.","Let the light overflow from your chest and reach {n}. See it wrap around them."]},
 {k:"neutral",ic:"🙂",n:["Κάποιος ουδέτερος","Someone neutral"],ask:["Κάποιος που απλώς ξέρεις (ο περιπτεράς, ένας συνάδελφος);","Someone you just know (a shopkeeper, a colleague)?"],txt:["Τώρα το ίδιο φως προς τον/την {n}. Δεν χρειάζεται να τον/την ξέρεις καλά. Πίσω από το πρόσωπο, το ίδιο φως με το δικό σου.","Now the same light towards {n}. You don't need to know them well. Behind the face, the same light as yours."]},
 {k:"hard",ic:"🌩",n:["Κάποιος που δυσκολεύεσαι","Someone difficult"],ask:["Κάποιος που σε πειράζει (ξεκίνα από κάποιον «μικρό»);","Someone who bothers you (start with a \"small\" one)?"],txt:["Στείλε το φως προς τον/την {n}. Δεν εγκρίνεις ό,τι έκανε. Απλώς κοιτάς πίσω από τη συμπεριφορά. Πρόσεξε τι αντιστέκεται μέσα σου: αυτό είναι το εμπόδιο που ψάχνουμε.","Send the light towards {n}. You are not approving of what they did. You're simply looking behind the behaviour. Notice what resists inside you: that's the block we're looking for."]},
 {k:"all",ic:"🌍",n:["Όλοι","Everyone"],ask:null,txt:["Άφησε το φως να απλωθεί σε κύκλους: το σπίτι, η γειτονιά, η πόλη, η θάλασσα, όλος ο κόσμος. Κανείς απ' έξω.","Let the light spread in circles: the house, the neighbourhood, the city, the sea, the whole world. No one left out."]}
];
function radiate(){
 stopRun();setNav("tech");CUR="tech";window.scrollTo(0,0);
 const R={i:0,names:{},rates:{},blocks:[]};
 const intro=()=>{app.innerHTML=`<div class="card"><button class="ghost" id="bk">← Optimal EFT</button><h2 style="margin-top:10px">💛 ${L("Ακτινοβολία Αγάπης","Radiating Love")}</h2>
  <p>${L("Ο Craig χρησιμοποιεί την Ακτινοβολία Αγάπης για δύο λόγους: για να μεγαλώσει η αγάπη μέσα σου και, το πιο πρακτικό, για να φανερωθούν τα εμπόδια. Όπου η αγάπη «κολλάει», εκεί υπάρχει ένα θέμα ή γεγονός για δουλειά. Όσα περισσότερα εμπόδια φεύγουν, τόσο λιγότερα μένουν.","Craig uses Radiating Love for two reasons: to expand love within you and, more practically, to reveal blocks. Wherever love \"sticks\", there's an issue or event to work on. The more blocks you clear, the fewer remain.")}</p>
  <ol class="steps">${RSTG.map(s=>`<li>${s.ic} ${L(s.n[0],s.n[1])}</li>`).join("")}</ol>
  ${RSTG.filter(s=>s.ask).map(s=>`<label>${s.ic} ${L(s.ask[0],s.ask[1])}</label><input type="text" id="rn_${s.k}" placeholder="${L("όνομα ή περιγραφή","name or description")}">`).join("")}
  <p class="muted">${L("Κάθε στάδιο κρατά περίπου 1 λεπτό. Μετά από κάθε στάδιο μετράς πόσο εύκολα κύλησε η αγάπη.","Each stage lasts about 1 minute. After each one you rate how easily the love flowed.")}</p>
  <button class="big acc" id="go">▶ ${L("Ξεκίνα","Start")}</button></div>`;
  guide(L("Δεν χρειάζεται να νιώσεις κάτι τέλειο. Ό,τι κολλήσει, είναι δώρο: μας δείχνει πού να δουλέψουμε.","You don't need to feel anything perfect. Whatever sticks is a gift: it shows us where to work."));
  $("#bk").onclick=hub;$("#go").onclick=()=>{RSTG.forEach(s=>{if(s.ask){const v=$("#rn_"+s.k).value.trim();R.names[s.k]=v||L(s.n[0].toLowerCase(),s.n[1].toLowerCase())}});quietThen(SET.oQuiet,stage,intro)}};
 const stage=()=>{const s=RSTG[R.i];const nm=R.names[s.k]||"";
  invite("💛 "+L(s.n[0],s.n[1]),[{head:s.ic+" "+L(s.n[0],s.n[1]),text:L(s.txt[0],s.txt[1]).replace(/\{n\}/g,nm),dur:Math.max(45,SET.oDur),mode:"radiate"}],ok=>ok?rate():intro(),{stage:R.i,stages:RSTG})};
 const rate=()=>{const s=RSTG[R.i];let v=null;
  app.innerHTML=`<div class="card"><div class="ostage">${RSTG.map((x,k)=>`<i class="${k<R.i?"done":k===R.i?"on":""}"></i>`).join("")}</div><h2>${s.ic} ${L(s.n[0],s.n[1])}${R.names[s.k]?": "+esc(R.names[s.k]):""}</h2>
  <label>${L("Πόσο ελεύθερα κύλησε η αγάπη; (0 = καθόλου, 10 = ελεύθερα)","How freely did the love flow? (0 = not at all, 10 = freely)")}</label>${sudPicker("rr",null)}
  <div id="rbl" class="hidden"><label>${L("Τι αντιστάθηκε; Μια σκέψη, μια ανάμνηση, ένα συναίσθημα;","What resisted? A thought, a memory, a feeling?")}</label><input type="text" id="rbt" placeholder="${L("π.χ. θυμήθηκα που με ξεφτίλισε στη σύσκεψη","e.g. I remembered him humiliating me in the meeting")}"></div>
  <button class="big acc" id="nx" disabled>${R.i<RSTG.length-1?L("Επόμενο στάδιο →","Next stage →"):L("Τέλος","Finish")}</button></div>`;
  bindSud("rr",n=>{v=n;$("#nx").disabled=false;$("#rbl").classList.toggle("hidden",n>=8)});
  $("#nx").onclick=()=>{R.rates[s.k]=v;const bt=$("#rbt").value.trim();if(v<8&&bt){if(risky(bt)){window.EFT_crisis&&window.EFT_crisis(()=>{R.blocks.push({t:bt,src:L(s.n[0],s.n[1]),r:v});adv()});return}R.blocks.push({t:bt,src:L(s.n[0],s.n[1])+(R.names[s.k]?" ("+R.names[s.k]+")":""),r:v})}adv()}};
 const adv=()=>{R.i++;if(R.i<RSTG.length)stage();else end()};
 const end=()=>{const A=BL();R.blocks.forEach(b=>A.unshift({id:uid(),t:b.t,src:b.src,d:Date.now()}));saveBL(A);
  saveJ({topic:"💛 "+L("Ακτινοβολία Αγάπης","Radiating Love"),sud0:null,sud:null,rounds:RSTG.length,aspects:R.blocks.length,last:R.blocks.map(b=>b.t).join(" · ")});
  app.innerHTML=`<div class="card center"><h2>💛 ${L("Η αγάπη σου σήμερα","Your love today")}</h2>${swirlSVG("radiate")}
  <div style="text-align:left">${RSTG.map(s=>`<div class="jitem">${s.ic} <b>${L(s.n[0],s.n[1])}</b>${R.names[s.k]?" · "+esc(R.names[s.k]):""}<span style="float:right" class="delta ${R.rates[s.k]>=8?"good":""}">${R.rates[s.k]??"–"}/10</span></div>`).join("")}</div>
  ${R.blocks.length?`<h3 style="text-align:left">🧱 ${L("Εμπόδια που φανερώθηκαν","Blocks that showed up")}</h3>${R.blocks.map((b,k)=>`<div class="jitem" style="text-align:left"><b>${esc(b.t)}</b><br><small class="muted">${esc(b.src)}</small><div class="row" style="margin-top:6px"><button data-rw="${k}">✨ ${L("Δούλεψέ το τώρα","Work on it now")}</button><button class="ghost" data-rp="${k}">🌿 ${L("Στη Λίστα Γαλήνης","To Peace list")}</button></div></div>`).join("")}`
   :`<p>${L("Κανένα εμπόδιο σήμερα. Απόλαυσέ το.","No blocks today. Enjoy it.")}</p>`}
  <button class="big ghost" id="h">← Optimal EFT</button></div>`;
  guide(R.blocks.length?L("Αυτά είναι τα «πόδια» που κρύβουν την αγάπη. Ένα-ένα, με την ησυχία σου.","These are the \"legs\" hiding the love. One by one, at your own pace."):L("Τι ωραία. Κράτα αυτή τη ζεστασιά μαζί σου σήμερα.","How lovely. Carry this warmth with you today."));
  document.querySelectorAll("[data-rw]").forEach(b=>b.onclick=()=>{const bb=R.blocks[+b.dataset.rw];const x=BL().find(y=>y.t===bb.t);formula({kind:"event",topic:bb.t,blockId:x?x.id:null})});
  document.querySelectorAll("[data-rp]").forEach(b=>b.onclick=()=>{addPPP(R.blocks[+b.dataset.rp].t,null);b.disabled=true;b.textContent="✅"});
  $("#h").onclick=hub};
 intro();
}

/* ================= THE GUARD AT THE GATE ================= */
const GSTM=[
 ["Είναι ασφαλές για μένα να αφήσω αυτό να φύγει.","It is safe for me to let this go."],
 ["Μου αξίζει να είμαι ελεύθερος/η από αυτό.","I deserve to be free of this."],
 ["Θα είμαι ακόμα εγώ, χωρίς αυτό.","I will still be me without this."],
 ["Δεν χρειάζομαι πια αυτό για να με προστατεύει.","I no longer need this to protect me."],
 ["Είναι εντάξει να αλλάξει αυτό τώρα, όχι κάποτε.","It's OK for this to change now, not some day."],
 ["Είμαι πρόθυμος/η να δεχτώ τη θεραπεία.","I am willing to receive the healing."]
];
const GQ=[
 ["Τι φοβάσαι ότι θα συμβεί αν αυτό λυθεί;","What are you afraid will happen if this is resolved?"],
 ["Από τι με προστατεύεις κρατώντας το;","What are you protecting me from by holding on to it?"],
 ["Τι θα έπρεπε να αλλάξει στη ζωή μου αν φύγει;","What would have to change in my life if it left?"],
 ["Ποιος θα ήμουν χωρίς αυτό;","Who would I be without it?"]
];
function guardPage(topic){
 stopRun();setNav("tech");CUR="tech";window.scrollTo(0,0);
 const G={topic:topic||"",r:{},ans:{}};
 const draw=()=>{
  app.innerHTML=`<div class="card"><button class="ghost" id="bk">← Optimal EFT</button><h2 style="margin-top:10px">🛡 ${L("Ο Φύλακας της Πύλης","The Guard at the Gate")}</h2>
  <p>${L("Στην εικόνα του Craig, ο Φύλακας της Πύλης είναι το κομμάτι μας που φοβάται την αλλαγή και αποφασίζει πόση θεραπεία θα περάσει. Δεν είναι εχθρός ούτε δυνατός: μοιάζει περισσότερο με ένα φοβισμένο αγοράκι που δεν είναι σίγουρο ότι θα υπάρχει αν ανοίξει η πόρτα. Μάχη μαζί του δεν βγάζει πουθενά. Χρειάζεται κατανόηση και καλοσύνη για να χαλαρώσει και να ανοίξει λίγο περισσότερο.","In Craig's picture, the Guard at the Gate is the part of us that fears change and decides how much healing gets through. He is neither an enemy nor strong: more like a frightened little boy unsure he'll still exist if the gate opens. Fighting him gets nowhere. He needs understanding and kindness to relax and open a little wider.")}</p>
  <p class="muted">${L("Ο παρακάτω διάλογος είναι εργαλείο της εφαρμογής, εμπνευσμένο από αυτή την ιδέα και από τα τεστ «Πες αυτό» του Craig.","The dialogue below is this app's tool, inspired by that idea and by Craig's \"Say this\" tests.")}</p>
  <label>${L("Το θέμα που δεν υποχωρεί","The issue that won't budge")}</label><input type="text" id="gt" value="${esc(G.topic)}" placeholder="${L("π.χ. ο πόνος στη μέση, ο φόβος της οδήγησης","e.g. the back pain, the fear of driving")}">
  <h3>💬 ${L("Πες το φωναχτά. Πόσο αληθινό ακούγεται; (0-10)","Say it out loud. How true does it feel? (0-10)")}</h3>
  ${GSTM.map((s,i)=>`<div class="otest ${G.r[i]>=8?"ok":""}"><b>«${L(s[0],s[1])}»</b>${sudPicker("gs"+i,G.r[i]??null)}${G.r[i]!=null&&G.r[i]<8?`<input type="text" data-ga="${i}" value="${esc(G.ans[i]||"")}" placeholder="${L("Τι απαντά η φωνή μέσα σου; «Ναι, αλλά…»","What does the voice inside answer? \"Yes, but…\"")}" style="margin-top:6px">`:""}</div>`).join("")}
  <details class="more"><summary>❓ ${L("Ερωτήσεις προς τον Φύλακα","Questions for the Guard")}</summary>${GQ.map((q,i)=>`<label>${L(q[0],q[1])}</label><input type="text" data-gq="${i}" value="${esc(G.ans["q"+i]||"")}">`).join("")}</details>
  <button class="big acc" id="gGo">🕯 ${L("Καλοσύνη για τον Φύλακα (1 λεπτό)","Kindness for the Guard (1 minute)")}</button>
  <div id="gRes"></div></div>`;
  guide(L("Ο Φύλακας δεν είναι κακός. Φοβάται. Ας τον ακούσουμε πριν του ζητήσουμε να ανοίξει.","The Guard isn't bad. He's afraid. Let's listen to him before asking him to open."));
  $("#bk").onclick=hub;$("#gt").oninput=e=>G.topic=e.target.value;
  GSTM.forEach((s,i)=>bindSud("gs"+i,n=>{G.r[i]=n;keep();draw()}));
  document.querySelectorAll("[data-ga]").forEach(e=>e.oninput=()=>G.ans[e.dataset.ga]=e.value);
  document.querySelectorAll("[data-gq]").forEach(e=>e.oninput=()=>G.ans["q"+e.dataset.gq]=e.value);
  $("#gGo").onclick=()=>{keep();invite("🛡 "+L("Ο Φύλακας","The Guard"),[
   {head:L("Δες τον Φύλακα","See the Guard"),text:L("Φαντάσου τον Φύλακα στην πύλη σου. Μικρός, κουρασμένος, σε επιφυλακή χρόνια ολόκληρα. Δες πόσο προσπάθησε να σε προστατέψει.","Picture the Guard at your gate. Small, tired, on watch for years. See how hard he has tried to protect you."),dur:20},
   {head:L("Ευχαρίστησέ τον","Thank him"),text:L("Πες του σιωπηλά: «Σ' ευχαριστώ που με φύλαξες. Δεν σε διώχνω. Είσαι ασφαλής κι εσύ.»","Tell him silently: \"Thank you for guarding me. I'm not sending you away. You're safe too.\""),dur:20},
   {head:L("Τύλιξέ τον με αγάπη","Wrap him in love"),text:L("Άφησε τον Αθέατο Θεραπευτή να αγκαλιάσει τον Φύλακα με αγάπη, μέχρι να χαλαρώσει και να ανοίξει την πόρτα λίγο ακόμα. Όσο ανοίγει όσο θέλει.","Let the Unseen Therapist embrace the Guard with love, until he relaxes and opens the gate a little more. As much as he wants."),dur:Math.max(30,SET.oDur)}
  ],ok=>{if(!ok){draw();return}after()})};
 };
 const keep=()=>{const g=$("#gt");if(g)G.topic=g.value;document.querySelectorAll("[data-ga]").forEach(e=>G.ans[e.dataset.ga]=e.value);document.querySelectorAll("[data-gq]").forEach(e=>G.ans["q"+e.dataset.gq]=e.value)};
 const after=()=>{
  const low=Object.keys(G.r).filter(i=>G.r[i]<8).map(i=>({s:L(GSTM[i][0],GSTM[i][1]),a:G.ans[i]||"",v:G.r[i]}));
  const qa=GQ.map((q,i)=>G.ans["q"+i]).filter(Boolean);
  const items=low.filter(x=>x.a).map(x=>x.a).concat(qa);
  if(items.length){const A=BL();items.forEach(x=>A.unshift({id:uid(),t:x,src:"🛡 "+(G.topic||L("Φύλακας","Guard")),d:Date.now()}));saveBL(A)}
  saveJ({topic:"🛡 "+(G.topic||L("Ο Φύλακας της Πύλης","The Guard at the Gate")),sud0:null,sud:null,rounds:1,aspects:items.length,last:items.join(" · ")});
  app.innerHTML=`<div class="card"><h2>🛡 ${L("Τι είπε ο Φύλακας","What the Guard said")}</h2>
  ${low.length?low.map(x=>`<div class="jitem"><b>«${esc(x.s)}»</b> <span class="tag">${x.v}/10</span>${x.a?`<br>↳ ${esc(x.a)}`:""}</div>`).join(""):`<p>${L("Όλες οι φράσεις ακούγονται αληθινές. Η πύλη είναι ανοιχτή: ξαναδοκίμασε τη Βασική Φόρμουλα.","Every statement rings true. The gate is open: try the Basic Formula again.")}</p>`}
  ${items.length?`<p class="muted">${L("Κάθε «ναι, αλλά» είναι θέμα από μόνο του. Τα πρόσθεσα στα Εμπόδια προς δουλειά.","Every \"yes, but\" is an issue in its own right. I've added them to Blocks to work on.")}</p>${items.map((x,k)=>`<button class="big ghost" data-gw="${k}">✨ ${esc(x)}</button>`).join("")}`:""}
  ${G.topic?`<button class="big acc" id="gF">✨ ${L("Ξανά η Φόρμουλα στο θέμα","Formula again on the issue")}</button>`:""}<button class="big ghost" id="h">← Optimal EFT</button></div>`;
  document.querySelectorAll("[data-gw]").forEach(b=>b.onclick=()=>{const tt=items[+b.dataset.gw];const x=BL().find(y=>y.t===tt);formula({kind:"event",topic:tt,blockId:x?x.id:null})});
  if($("#gF"))$("#gF").onclick=()=>formula({kind:"event",topic:G.topic,quiet:"none"});$("#h").onclick=hub;
 };
 draw();
}

/* ================= TRUE FORGIVENESS ================= */
function forgive(){
 stopRun();setNav("tech");CUR="tech";window.scrollTo(0,0);
 const W={who:"",what:"",s0:null};
 app.innerHTML=`<div class="card"><button class="ghost" id="bk">← Optimal EFT</button><h2 style="margin-top:10px">🕊 ${L("Αληθινή Συγχώρεση","True Forgiveness")}</h2>
 <p>${L("Για τον Craig, η Αληθινή Συγχώρεση είναι η τελική λύση κάθε θέματος. Η συνηθισμένη συγχώρεση λέει «σε συγχωρώ» αλλά κρατά σκορ από κάτω. Η Αληθινή κοιτάζει πίσω από τη συμπεριφορά, με ένα εσωτερικό μάτι, και βλέπει το ίδιο φως σε όλους, χωρίς εξαιρέσεις. Δεν γίνεται σε μία μέρα· είναι δρόμος.","For Craig, True Forgiveness is the ultimate answer to every issue. Ordinary forgiveness says \"I forgive you\" but keeps score underneath. True forgiveness looks behind the behaviour, with an inner eye, and sees the same light in everyone, no exceptions. It doesn't happen in a day; it's a path.")}</p>
 <div class="warn">${L("Συγχώρεση <b>δεν</b> σημαίνει ότι δικαιολογείς ό,τι έγινε, ότι ξαναβρίσκεσαι με τον άνθρωπο ή ότι μένεις κάπου μη ασφαλής. Τα όριά σου μένουν. Συγχωρείς για τη δική σου ελευθερία. Αν κινδυνεύεις τώρα, πρώτα η ασφάλειά σου.","Forgiveness does <b>not</b> mean excusing what happened, reconnecting with the person, or staying somewhere unsafe. Your boundaries remain. You forgive for your own freedom. If you are in danger now, your safety comes first.")}</div>
 <label>${L("Ποιον; (μπορεί να είσαι κι εσύ)","Whom? (it can be you)")}</label><input type="text" id="ww" placeholder="${L("π.χ. ο αδερφός μου, ο εαυτός μου","e.g. my brother, myself")}">
 <label>${L("Για ποιο συγκεκριμένο γεγονός;","For which specific event?")}</label><input type="text" id="wt" placeholder="${L("π.χ. όταν πήρε τα χρήματα χωρίς να ρωτήσει","e.g. when he took the money without asking")}">
 <label>${L("Πόσο κρατάς ακόμα σκορ; (0 = καθόλου, 10 = πολύ)","How much are you still keeping score? (0 = not at all, 10 = a lot)")}</label>${sudPicker("ws",null)}
 <button class="big acc" id="go" disabled>▶ ${L("Ξεκίνα","Start")}</button></div>`;
 guide(L("Δεν βιαζόμαστε. Η συγχώρεση είναι δώρο που κάνεις πρώτα στον εαυτό σου.","No rush. Forgiveness is a gift you give yourself first."));
 $("#bk").onclick=hub;
 const chk=()=>{$("#go").disabled=!(W.s0!=null&&$("#ww").value.trim()&&$("#wt").value.trim())};
 $("#ww").oninput=chk;$("#wt").oninput=chk;bindSud("ws",n=>{W.s0=n;chk()});
 $("#go").onclick=()=>{W.who=$("#ww").value.trim();W.what=$("#wt").value.trim();if(risky(W.who+" "+W.what)){window.EFT_crisis&&window.EFT_crisis(run);return}run()};
 const run=()=>quietThen(SET.oQuiet,()=>invite("🕊 "+L("Συγχώρεση","Forgiveness"),[
  {head:L("Το σκορ","The score"),text:L(`Δες τον/την ${W.who} και το γεγονός. Πρόσεξε πού κρατάς λογαριασμό στο σώμα σου. Μην τον αλλάξεις ακόμα, απλώς δες τον.`,`See ${W.who} and the event. Notice where in your body you keep the account. Don't change it yet, just see it.`),dur:20},
  {head:L("Πίσω από τη μάσκα","Behind the mask"),text:L(`Με το εσωτερικό σου μάτι, κοίτα πίσω από τη συμπεριφορά του/της ${W.who}. Πίσω από τον φόβο, την άγνοια, τον πόνο του/της, υπάρχει ένα φως. Το ίδιο φως με το δικό σου.`,`With your inner eye, look behind ${W.who}'s behaviour. Behind their fear, ignorance, pain, there is a light. The same light as yours.`),dur:30},
  {head:L("Κι εσύ","You too"),text:L("Γύρνα το ίδιο βλέμμα σε σένα. Πίσω από τα δικά σου λάθη, το ίδιο φως. Κανείς δεν είναι εξαίρεση.","Turn the same gaze on yourself. Behind your own mistakes, the same light. No one is an exception."),dur:25},
  {head:L("Πρόσκληση","Invitation"),text:L("Κάλεσε τον Αθέατο Θεραπευτή: «Βοήθησέ με να το δω αλλιώς. Θέλω να είμαι ελεύθερος/η.» Και άφησε την αγάπη να λύσει τον κόμπο όσο μπορεί σήμερα.","Invite the Unseen Therapist: \"Help me see this differently. I want to be free.\" And let love loosen the knot as much as it can today."),dur:SET.oDur},
  {head:L("Σβήσε το σκορ","Clear the score"),text:L("Φαντάσου τον πίνακα με το σκορ. Άσε το χέρι της αγάπης να τον σβήσει, όσο σβήνεται σήμερα. Τα όριά σου μένουν, μόνο το βάρος φεύγει.","Picture the scoreboard. Let love's hand wipe it, as much as it will today. Your boundaries stay, only the weight leaves."),dur:20}
 ],ok=>{if(!ok){forgive();return}fRate()}),forgive);
 const fRate=()=>{let v=null;app.innerHTML=`<div class="card"><h2>🕊 ${esc(W.who)}</h2><p>${esc(W.what)}</p><label>${L("Πόσο κρατάς σκορ τώρα;","How much are you keeping score now?")}</label>${sudPicker("wa",null)}<div id="wn"></div></div>`;
  bindSud("wa",n=>{v=n;saveOnce(n);$("#wn").innerHTML=`<p class="big-num center">${W.s0} → ${n}</p>
  <p class="muted">${n>0?L("Ό,τι μένει, είναι πιθανότατα συγκεκριμένα γεγονότα ή όψεις. Δούλεψέ τα ένα-ένα με τη Φόρμουλα· η συγχώρεση ακολουθεί.","Whatever remains is probably specific events or aspects. Work on them one by one with the Formula; forgiveness follows."):L("Πρόσεξε τις επόμενες μέρες: αν γυρίσει η καχυποψία, υπάρχει κι άλλη όψη. Αυτό είναι φυσικό.","Watch over the next days: if wariness returns, there's another aspect. That's natural.")}</p>
  ${n>0?`<button class="big acc" id="wf">✨ ${L("Φόρμουλα στο γεγονός","Formula on the event")}</button>`:""}<button class="big ghost" id="h">← Optimal EFT</button>`;
  if($("#wf"))$("#wf").onclick=()=>formula({kind:"event",topic:W.what,quiet:"none"});$("#h").onclick=hub})};
 let jd=null;const saveOnce=n=>{const J=LS.get("eft_journal",[]);if(jd){const j=J.find(x=>x.d===jd);if(j){j.sud=n;j.complete=n===0;LS.set("eft_journal",J)}return}jd=Date.now();J.unshift({d:jd,tech:"optimal",topic:"🕊 "+W.who+": "+W.what,last:"",sud0:W.s0,sud:n,rounds:1,aspects:0,complete:n===0,hist:[W.s0,n]});LS.set("eft_journal",J.slice(0,500))};
}

/* ================= FOR SOMEONE ELSE / COUPLES ================= */
function surrogate(){
 stopRun();setNav("tech");CUR="tech";window.scrollTo(0,0);
 let mode="one",present=true,b0=null,me0=null;
 const draw=()=>{app.innerHTML=`<div class="card"><button class="ghost" id="bk">← Optimal EFT</button><h2 style="margin-top:10px">🤝 ${L("Για άλλον ή για ζευγάρι","For someone else or a couple")}</h2>
 <p>${L("Ο Craig εφαρμόζει το Optimal EFT και για άλλους: δίπλα τους, μέσα από μια απλή κουβέντα, ή από απόσταση. Το ίδιο και για δύο ανθρώπους μαζί σε ένα κοινό θέμα, ακόμα και χωρίς να ξέρει τις λεπτομέρειες. Λέει επίσης ότι, όταν γίνεται σωστά, ωφελούνται και οι δύο: και αυτός που προσκαλεί.","Craig applies Optimal EFT for others too: beside them, through a simple conversation, or at a distance. Likewise for two people together on a shared issue, even without knowing the details. He also says that, done properly, both benefit: the one inviting too.")}</p>
 <div class="chips" id="sm"><button class="chip ${mode==="one"?"on":""}" data-m="one">🧍 ${L("Ένας άνθρωπος","One person")}</button><button class="chip ${mode==="two"?"on":""}" data-m="two">👫 ${L("Ζευγάρι / δύο","Couple / two")}</button></div>
 <label>${mode==="two"?L("Ποιοι;","Who?"):L("Ποιος/ποια;","Who?")}</label><input type="text" id="sw" placeholder="${mode==="two"?L("π.χ. Μαρία και Νίκος","e.g. Maria and Nick"):L("όνομα","name")}">
 <label>${L("Το θέμα (όσο ξέρεις)","The issue (as much as you know)")}</label><input type="text" id="st2" placeholder="${mode==="two"?L("π.χ. οι συνεχείς καβγάδες","e.g. the constant fights"):L("π.χ. πονοκέφαλος, άγχος για τις εξετάσεις","e.g. headache, exam anxiety")}">
 <label class="chk"><input type="checkbox" id="sc"> ${L("Έχω τη συγκατάθεσή τους (ή είμαι γονιός/κηδεμόνας του παιδιού).","I have their consent (or I am the child's parent/guardian).")}</label>
 <label class="chk"><input type="checkbox" id="sp" ${present?"checked":""}> ${L("Είναι δίπλα μου και μπορούν να μετρήσουν τώρα.","They are with me and can rate it now.")}</label>
 <div id="sbB"><label>${L("Η ένταση για εκείνους (όπως τη λένε)","Their intensity (as they say it)")}</label>${sudPicker("sb",b0)}</div>
 <label>${L("Κι εσύ: πόσο σε φορτίζει αυτό; (0-10, προαιρετικό)","And you: how much does it charge you? (0-10, optional)")}</label>${sudPicker("sme",me0)}
 <button class="big acc" id="go" disabled>▶ ${L("Ξεκίνα","Start")}</button>
 <p class="muted">${L("Ποτέ στη θέση γιατρού ή ψυχολόγου. Για παιδιά και σοβαρά θέματα, πάντα μαζί με επαγγελματία.","Never instead of a doctor or psychologist. For children and serious matters, always alongside a professional.")}</p></div>`;
  guide(L("Όταν προσκαλείς για κάποιον άλλον, ησυχάζεις κι εσύ. Γι' αυτό ωφελείστε και οι δύο.","When you invite for someone else, you get quiet too. That's why you both benefit."));
  $("#bk").onclick=hub;
  document.querySelectorAll("#sm .chip").forEach(b=>b.onclick=()=>{mode=b.dataset.m;draw()});
  const chk=()=>{present=$("#sp").checked;$("#sbB").classList.toggle("hidden",!present);$("#go").disabled=!($("#sc").checked&&$("#sw").value.trim()&&$("#st2").value.trim()&&(!present||b0!=null))};
  ["sw","st2"].forEach(id=>$("#"+id).oninput=chk);$("#sc").onchange=chk;$("#sp").onchange=chk;bindSud("sb",n=>{b0=n;chk()});bindSud("sme",n=>me0=n);chk();
  $("#go").onclick=()=>{const who=$("#sw").value.trim(),topic=$("#st2").value.trim();if(risky(topic)){window.EFT_crisis&&window.EFT_crisis(()=>run(who,topic));return}run(who,topic)};
 };
 const run=(who,topic)=>quietThen(SET.oQuiet,()=>invite("🤝 "+who,[
  {head:L("Μαζί τους","With them"),text:mode==="two"?L(`Φέρε στο μυαλό τους ${who} μαζί, και το κοινό τους θέμα: «${topic}». Δεν χρειάζονται λεπτομέρειες.`,`Bring ${who} to mind together, and their shared issue: "${topic}". No details needed.`):L(`Φέρε στο μυαλό τον/την ${who} και «${topic}». Δεν χρειάζεται να ξέρεις τα πάντα.`,`Bring ${who} to mind and "${topic}". You don't need to know everything.`),dur:15},
  {head:L("Ένας κόσμος","One"),text:L("Θυμήσου ότι, στην εικόνα του Craig, δεν είστε τόσο χωριστοί όσο φαίνεστε. Το ίδιο φως σε σένα και σε εκείνους.","Remember that, in Craig's picture, you are not as separate as you seem. The same light in you and in them."),dur:15},
  {head:L("Πρόσκληση","Invitation"),text:L(`Κάλεσε σιωπηλά τον Αθέατο Θεραπευτή: «Σε παρακαλώ, φρόντισε αυτό για ${mode==="two"?"αυτούς τους δύο":"αυτόν τον άνθρωπο"}, όσο είναι έτοιμοι να δεχτούν.»`,`Silently invite the Unseen Therapist: "Please take care of this for ${mode==="two"?"these two":"this person"}, as much as they are ready to receive."`),dur:12},
  {head:L("Λουτρό αγάπης","Bathed in love"),text:mode==="two"?L("Φαντάσου ένα ζεστό φως να τυλίγει και τους δύο, και τον χώρο ανάμεσά τους, να μαλακώνει ό,τι σκληρό υπάρχει.","Imagine a warm light wrapping both of them, and the space between them, softening whatever is hard."):L("Φαντάσου θεραπευτική αγάπη να τον/την λούζει, στο θέμα και σε όλο του/της το είναι.","Imagine healing love bathing them, in the issue and in their whole being."),dur:SET.oDur},
  {head:L("Άφησέ το","Let it go"),text:L("Το αποτέλεσμα δεν είναι δικό σου να το ελέγξεις. Παρατήρησε κι εσύ τι αλλάζει μέσα σου.","The outcome isn't yours to control. Notice what changes inside you as well."),dur:15}
 ],ok=>{if(!ok){draw();return}after(who,topic)}),draw);
 const after=(who,topic)=>{let a=null,m=null;
  app.innerHTML=`<div class="card"><h2>📏 ${esc(who)}</h2><p>${esc(topic)}</p>
  ${present?`<label>${L("Ρώτα τους: πόσο είναι τώρα;","Ask them: how much is it now?")}</label>${sudPicker("sa",null)}`:`<p class="muted">${L("Θα το προσθέσω στη λίστα «Να ρωτήσω πώς είναι». Ρώτα σε λίγες ώρες ή μέρες, όπως έκανε η Kay Christopher με το ζευγάρι της.","I'll add it to the \"Ask how they are\" list. Ask in a few hours or days, as Kay Christopher did with her couple.")}</p>`}
  ${me0!=null?`<label>${L("Κι εσύ, πόσο σε φορτίζει τώρα;","And you, how much does it charge you now?")}</label>${sudPicker("sm2",null)}`:""}
  <button class="big acc" id="sv">💾 ${L("Αποθήκευση","Save")}</button><button class="big ghost" id="ag">🔁 ${L("Ξανά","Again")}</button></div>`;
  if(present)bindSud("sa",n=>a=n);if(me0!=null)bindSud("sm2",n=>m=n);
  $("#ag").onclick=()=>run(who,topic);
  $("#sv").onclick=()=>{
   if(present)saveJ({topic:"🤝 "+who+": "+topic,sud0:b0,sud:a??b0,complete:a===0,hist:[b0,a??b0]});
   else{const A=FU();A.unshift({id:uid(),who,topic,before:b0,after:null,d:Date.now()});saveFU(A)}
   if(me0!=null&&m!=null)saveJ({d:Date.now()+1,topic:"✨ "+L("Εγώ, για","Me, about")+" "+who+": "+topic,sud0:me0,sud:m,complete:m===0,hist:[me0,m]});
   app.innerHTML=`<div class="card center"><h2>🤝 ${L("Ευχαριστώ","Thank you")}</h2>${swirlSVG()}${present&&a!=null?`<p class="big-num">${b0} → ${a}</p>`:""}${me0!=null&&m!=null?`<p>${L("Εσύ","You")}: <b>${me0} → ${m}</b></p>`:""}<button class="big ghost" id="h">← Optimal EFT</button></div>`;$("#h").onclick=hub};
 };
 draw();
}
function followUp(id){
 const A=FU();const f=A.find(x=>x.id===id);if(!f){hub();return}let v=null;
 app.innerHTML=`<div class="card"><button class="ghost" id="bk">← Optimal EFT</button><h2 style="margin-top:10px">🤝 ${esc(f.who)}</h2><p>${esc(f.topic)}</p><p class="muted">${L("Πριν","Before")}: ${f.before??"?"} · ${new Date(f.d).toLocaleDateString(EN()?"en-GB":"el-GR")}</p>
 <label>${L("Τι λένε τώρα; (0-10)","What do they say now? (0-10)")}</label>${sudPicker("fa",null)}<button class="big acc" id="sv" disabled>💾 ${L("Αποθήκευση","Save")}</button></div>`;
 $("#bk").onclick=hub;bindSud("fa",n=>{v=n;$("#sv").disabled=false});
 $("#sv").onclick=()=>{f.after=v;saveFU(A);saveJ({topic:"🤝 "+f.who+": "+f.topic,sud0:f.before,sud:v,complete:v===0,hist:f.before!=null?[f.before,v]:null});hub()};
}

/* ================= IDEAS ================= */
function ideas(){
 stopRun();window.scrollTo(0,0);
 const S=[
  ["🌱",["Τι είναι το Optimal EFT","What Optimal EFT is"],["Ο Gary Craig, που δημιούργησε το EFT με το χτύπημα, το εξέλιξε σε μια μορφή χωρίς χτύπημα. Το ονόμασε Optimal EFT και το περιγράφει στο δωρεάν βιβλίο του «The Unseen Therapist». Τη μορφή με το χτύπημα την ονομάζει πλέον Gold Standard EFT. Για εκείνον είναι οι δύο επίσημες μορφές του EFT.","Gary Craig, who created EFT with tapping, developed it into a form without tapping. He named it Optimal EFT and describes it in his free book \"The Unseen Therapist\". He now calls the tapping form Gold Standard EFT. For him these are the two official forms of EFT."]],
  ["✨",["Η Βασική Φόρμουλα","The Basic Formula"],["Δύο βήματα: (1) διάλεξε ένα θέμα, όσο πιο συγκεκριμένο γίνεται, (2) ησύχασε, γίνε τρυφερός/ή και κάλεσε τον Αθέατο Θεραπευτή να το λύσει. Μέτρα πριν και μετά, 0-10. Αν δεν αλλάξει, επανάλαβε έως 3 φορές, μετά άλλαξε θέμα. Ο Craig ξεκινά από μια σωματική ενόχληση για να χτιστεί εμπιστοσύνη, μετά πάει σε συγκεκριμένα γεγονότα.","Two steps: (1) pick an issue, as specific as possible, (2) get quiet, be loving and invite the Unseen Therapist to resolve it. Rate before and after, 0-10. If nothing changes, repeat up to 3 times, then switch issue. Craig starts with a physical discomfort to build confidence, then moves to specific events."]],
  ["🕯",["Ο Αθέατος Θεραπευτής","The Unseen Therapist"],["Στη διατύπωση του Craig, είναι η θεραπευτική σοφία που ζει μέσα στον καθένα μας, χωρίς εξαιρέσεις. Ο ίδιος λέει ότι μπορείς να τη λες όπως ταιριάζει στην πίστη σου, από Θεό ή Αγάπη μέχρι εσωτερική σοφία ή Ειρήνη. Ο άνθρωπος δεν «θεραπεύει»· προσκαλεί και παρατηρεί.","In Craig's framing, it is the healing wisdom that lives within each of us, without exception. He says you can name it to fit your own belief, from God or Love to inner wisdom or Peace. The person doesn't \"heal\"; they invite and observe."]],
  ["🛡",["Ο Φύλακας της Πύλης","The Guard at the Gate"],["Το κομμάτι μας που φοβάται και περιορίζει πόση θεραπεία περνά. Ο Craig λέει ότι ο Αθέατος Θεραπευτής δεν μπορεί να πάει πέρα από την ετοιμότητα του Φύλακα, και ότι αυτός ο περιορισμός ισχύει σε κάθε θεραπεία. Γι' αυτό τεστάρουμε σχολαστικά: ο Φύλακας κρύβει λεπτομέρειες.","The part of us that is afraid and limits how much healing gets through. Craig says the Unseen Therapist can't go beyond the Guard's readiness, and that this limit applies to every therapy. That's why we test thoroughly: the Guard hides details."]],
  ["🪑",["Τραπέζι, πόδια και όψεις","Tabletop, legs and aspects"],["Το γενικό θέμα είναι το τραπέζι· τα συγκεκριμένα γεγονότα που το στηρίζουν είναι τα πόδια. Αν ένας γύρος στο γενικό δεν αρκεί, ρίχνουμε πόδια. Κάθε γεγονός έχει όψεις: λέξεις, τόνοι, εικόνες, ήχοι, συναισθήματα. Όταν αλλάζει η εστίαση σε άλλη όψη, είναι σημάδι ότι κάτι δούλεψε.","The global issue is the tabletop; the specific events holding it up are the legs. If a round on the global issue isn't enough, we knock out legs. Each event has aspects: words, tones, images, sounds, emotions. When the focus shifts to another aspect, it's a sign that something worked."]],
  ["🧪",["Τεστάρισμα","Testing"],["Ο Craig θέλει αποδείξεις, γι' αυτό φέρνει στο Optimal τα εργαλεία ελέγχου του Gold Standard: ζωντανή εικόνα, πες την ιστορία, «πες αυτό», η πραγματική κατάσταση, αντικείμενα, παιχνίδι ρόλων, χιούμορ. Αν δεν τεστάρεις σε βάθος, αφήνεις αποτελέσματα στο τραπέζι.","Craig wants proof, so he brings Gold Standard's testing tools into Optimal: vivid imagining, tell the story, \"say this\", the real situation, props, role play, humour. If you don't test in depth, you leave results on the table."]],
  ["🌍",["Ένα πρόβλημα, μία λύση","One problem, one solution"],["Στην πνευματική εικόνα του Craig, η ρίζα κάθε θέματος είναι η πεποίθηση ότι είμαστε χωριστοί. Λύση είναι η Αγάπη και η Αληθινή Συγχώρεση. Οι λεπτομέρειες διαφέρουν από άνθρωπο σε άνθρωπο, η ρίζα είναι μία. Αντλεί πολλά από το «A Course in Miracles».","In Craig's spiritual picture, the root of every issue is the belief that we are separate. The answer is Love and True Forgiveness. The details differ from person to person; the root is one. He draws a lot on \"A Course in Miracles\"."]],
  ["🤝",["Θεραπευτής και θεραπευόμενος","Practitioner and client"],["Ο θεραπευτής είναι οδηγός, όχι πηγή σοφίας, και δουλεύει πρώτα τον δικό του Φύλακα. Θεραπευτής και θεραπευόμενος καθρεφτίζονται: όταν γίνεται σωστά, ωφελούνται και οι δύο. Γίνεται δίπλα, μέσα από κουβέντα, από απόσταση, σε ζευγάρια και ομάδες.","The practitioner is a guide, not a source of wisdom, and works on their own Guard first. Practitioner and client mirror each other: done properly, both benefit. It can be done in person, through conversation, at a distance, with couples and groups."]],
  ["⚖️",["Optimal ή χτύπημα;","Optimal or tapping?"],["Ο Craig προτείνει το Gold Standard (χτύπημα) για όσους αντιστέκονται σε κάθε τι πνευματικό. Για τους άλλους, Optimal στο σύμπτωμα ή σε ένα-δύο γεγονότα, και όλα τα εργαλεία όταν ο Φύλακας κρύβει πολλά. Στην εφαρμογή μπορείς να περνάς από το ένα στο άλλο ανά πάσα στιγμή.","Craig recommends Gold Standard (tapping) for those who resist anything spiritual. For others, Optimal aimed at the symptom or one or two events, and all the tools when the Guard is hiding a lot. In this app you can switch between them at any time."]]
 ];
 app.innerHTML=`<div class="card"><button class="ghost" id="bk">← Optimal EFT</button><h2 style="margin-top:10px">📖 ${L("Οι ιδέες του Optimal EFT","The ideas of Optimal EFT")}</h2>
 ${S.map((s,i)=>`<details class="more" ${i===0?"open":""}><summary>${s[0]} ${L(s[1][0],s[1][1])}</summary><p>${L(s[2][0],s[2][1])}</p></details>`).join("")}
 <div class="warn">${L("Οι έννοιες αυτές (Αθέατος Θεραπευτής, χωρισμός, Φύλακας) είναι το πνευματικό πλαίσιο του Craig, όχι επιστημονικά τεκμηριωμένα ευρήματα. Η εφαρμογή τις παρουσιάζει όπως τις περιγράφει εκείνος, με δικά της λόγια. Δεν αντικαθιστά γιατρό ή ψυχοθεραπευτή· για κάθε ιατρικό θέμα, συμβουλέψου γιατρό.","These ideas (the Unseen Therapist, separation, the Guard) are Craig's spiritual framework, not scientifically established findings. This app presents them as he describes them, in its own words. It does not replace a doctor or psychotherapist; for any medical issue, consult a doctor.")}</div>
 <p class="muted">${L("Πηγή: το δωρεάν υλικό του Gary Craig στο emofree.com (βιβλίο «The Unseen Therapist», μαθήματα Optimal EFT). Η εφαρμογή είναι ανεξάρτητη και δεν έχει εγκριθεί από τον Gary Craig.","Source: Gary Craig's free material at emofree.com (the book \"The Unseen Therapist\", Optimal EFT lessons). This app is independent and not endorsed by Gary Craig.")}</p></div>`;
 $("#bk").onclick=hub;
}

/* ================= CHOOSE: TAPPING OR OPTIMAL ================= */
if(SET.sessMode===undefined)SET.sessMode="ask";
function chooser(topic){
 stopRun();setNav("session");CUR="session";window.scrollTo(0,0);
 app.innerHTML=`<div class="card"><h2>🧭 ${L("Πώς θέλεις να δουλέψεις σήμερα;","How would you like to work today?")}</h2>
 <p class="muted">${L("Δύο μορφές του EFT του Gary Craig, με διαφορετικό χαρακτήρα. Και στις δύο μετράς την ένταση 0-10 πριν και μετά.","Two forms of Gary Craig's EFT, with different characters. In both you rate intensity 0-10 before and after.")}</p>
 <button class="big acc" id="cTap">👆 ${L("Κλασικό EFT (κλινικό)","Classic EFT (clinical)")}<small style="display:block;font-weight:500;opacity:.9;font-size:13px">${L("Δομημένο πρωτόκολλο: συγκεκριμένο θέμα, φράση αποδοχής, χτύπημα σημείων, μέτρηση, τεστ. Η μορφή με ερευνητική τεκμηρίωση.","Structured protocol: specific issue, acceptance statement, tapping, rating, testing. The form with research evidence.")}</small></button>
 <button class="big" id="cOpt" style="background:linear-gradient(135deg,#5b3f8c,#8a63b8);color:#fff">✨ Optimal EFT (${L("πνευματικό","spiritual")})<small style="display:block;font-weight:500;opacity:.9;font-size:13px">${L("Η μεταγενέστερη, πνευματική μορφή του Craig, χωρίς χτύπημα: ησυχία, αγάπη και πρόσκληση στον «Αθέατο Θεραπευτή».","Craig's later, spiritual form, without tapping: stillness, love and an invitation to the \"Unseen Therapist\".")}</small></button>
 <details class="more"><summary>🤔 ${L("Ποιο να διαλέξω;","Which should I choose?")}</summary>
 <ul class="steps"><li>${L("<b>Κλασικό</b>: η προτεινόμενη πρώτη επιλογή. Για όσους ξεκινούν, για υψηλή ένταση, για συγκεκριμένα γεγονότα, φοβίες, άγχος, πόνο, και όταν θέλεις μια μέθοδο με κλινικές μελέτες πίσω της.","<b>Classic</b>: the recommended first choice. For beginners, high intensity, specific events, phobias, anxiety, pain, and whenever you want a method with clinical studies behind it.")}</li>
 <li>${L("<b>Optimal</b>: για όσους τους εκφράζει μια πνευματική προσέγγιση, όταν δεν μπορείς να χτυπάς, ή για να δουλέψεις για άλλους. Δεν έχει ελεγχόμενες κλινικές μελέτες.","<b>Optimal</b>: for those drawn to a spiritual approach, when you can't tap, or to work for others. It has no controlled clinical studies.")}</li>
 <li>${L("Αν το ένα κολλήσει, δοκίμασε το άλλο στο ίδιο θέμα. Μπορείς να αλλάξεις και στη μέση.","If one gets stuck, try the other on the same issue. You can switch midway too.")}</li></ul></details>
 <button class="ghost big" id="cEv">🔬 ${L("Τεκμηρίωση & κλινικό πλαίσιο","Evidence & clinical framework")}</button>
 <label class="chk"><input type="checkbox" id="cRem"> ${L("Θυμήσου την επιλογή μου (αλλάζει από τις Ρυθμίσεις Optimal)","Remember my choice (change it in Optimal settings)")}</label></div>`;
 guide(L("Διάλεξε τη μορφή που ταιριάζει στο σημερινό θέμα.","Pick the form that fits today's issue."));
 const rem=m=>{if($("#cRem").checked){SET.sessMode=m;saveSet()}};
 $("#cTap").onclick=()=>{rem("tap");_gs("basic",topic||"")};
 $("#cOpt").onclick=()=>{rem("opt");formula(topic?{kind:"event",topic}:{})};
 $("#cEv").onclick=()=>techPage("evidence");
}
const _gs=goSession;
goSession=function(tech,topic,pppId){
 if(tech==="basic"&&!topic&&!pppId&&SET.sessMode!=="tap"){if(SET.sessMode==="opt"){formula();setNav("session");return}chooser("");return}
 _gs(tech,topic,pppId)};
const _st=stTopic;
stTopic=function(){_st();if(!S||!["basic","movie","ppp"].includes(S.tech))return;const go=$("#go");if(!go)return;
 const b=document.createElement("button");b.className="big ghost";b.innerHTML="✨ "+L("Κάν' το με Optimal (χωρίς χτύπημα)","Do it with Optimal (no tapping)");
 b.onclick=()=>{const tv=($("#topic")||{}).value||S.topic||"";formula({kind:"event",topic:tv.trim(),pppId:S.pppId||null})};go.after(b)};
window.EFT_chooser=chooser;

/* ---------- wire into the app ---------- */
const ix=TECH.findIndex(x=>x.id==="optimal");
const OPT={id:"optimal",ic:"✨",n:{el:"Optimal EFT σε βάθος",en:"Optimal EFT in depth"},tag:{el:"χωρίς χτύπημα",en:"no tapping"},s:{el:"Αθέατος Θεραπευτής, Φόρμουλα, τεστ, Αγάπη, Φύλακας, Συγχώρεση",en:"Unseen Therapist, Formula, tests, Love, Guard, Forgiveness"},start:hub,
 b:{el:`<p>Η μεταγενέστερη, χωρίς χτύπημα, εξέλιξη του EFT από τον Gary Craig. Ησυχάζεις, φέρνεις κάτι συγκεκριμένο στο μυαλό με αγάπη και «προσκαλείς» τον Αθέατο Θεραπευτή να το φροντίσει, ενώ εσύ απλώς παρατηρείς.</p><ul class="steps"><li>✨ Βασική Φόρμουλα με επαναλήψεις και όψεις</li><li>🌬 Ησύχασμα (ανάσα, καρδιά, μέτρημα, χτύπημα)</li><li>🧪 7 τρόποι τεστ</li><li>🌿 Προσωπική Γαλήνη, 💛 Ακτινοβολία Αγάπης</li><li>🛡 Ο Φύλακας της Πύλης, 🕊 Αληθινή Συγχώρεση</li><li>🤝 Για άλλον ή ζευγάρι</li></ul>`,
  en:`<p>Gary Craig's later, non-tapping development of EFT. You get quiet, bring something specific to mind with love and "invite" the Unseen Therapist to take care of it while you simply observe.</p><ul class="steps"><li>✨ Basic Formula with repeats and aspects</li><li>🌬 Getting quiet (breath, heartbeat, counting, tapping)</li><li>🧪 7 ways to test</li><li>🌿 Personal Peace, 💛 Radiating Love</li><li>🛡 The Guard at the Gate, 🕊 True Forgiveness</li><li>🤝 For someone else or a couple</li></ul>`}};
if(ix>=0)TECH.splice(ix,1);
TECH.splice(1,0,OPT);
const EVID={id:"evidence",ic:"🔬",n:{el:"Τεκμηρίωση & κλινικό πλαίσιο",en:"Evidence & clinical framework"},tag:{el:"κλασικό EFT",en:"classic EFT"},s:{el:"Τι λέει η έρευνα, πώς δομείται μια συνεδρία, πότε σε ειδικό",en:"What research says, how a session is structured, when to refer"},
 b:{el:`<h3>Τι λέει η έρευνα</h3><p>Για το κλασικό EFT με χτύπημα υπάρχουν δεκάδες τυχαιοποιημένες κλινικές μελέτες και μετα-αναλύσεις, κυρίως για άγχος, κατάθλιψη, φοβίες και μετατραυματικό στρες (PTSD), καθώς και για πόνο και αϋπνία. Η τυποποιημένη μορφή του (Clinical EFT) έχει αξιολογηθεί με τα κριτήρια τεκμηριωμένων θεραπειών της Αμερικανικής Ψυχολογικής Εταιρείας (APA, Division 12).</p>
 <div class="tip"><b>Με κριτική ματιά:</b> πολλές μελέτες έγιναν από ερευνητές που υποστηρίζουν τη μέθοδο. Οι επικριτές θεωρούν ότι το όφελος οφείλεται κυρίως στην έκθεση και στα γνωσιακά στοιχεία. Ο αρχικός μηχανισμός («ενεργειακό σύστημα») δεν έχει αποδειχθεί.</div>
 <h3>Τα τρία ενεργά συστατικά</h3><ol class="steps"><li><b>Έκθεση</b>: φέρνεις το συγκεκριμένο γεγονός στο μυαλό με ελεγχόμενο τρόπο.</li><li><b>Γνωσιακή αναπλαισίωση</b>: η φράση «Παρόλο που…, αποδέχομαι τον εαυτό μου».</li><li><b>Πίεση σημείων</b>: το ρυθμικό χτύπημα, που συνδέεται με μείωση της σωματικής διέγερσης.</li></ol>
 <h3>Δομή επαγγελματικής συνεδρίας</h3><ol class="steps"><li>Στόχος: ένα <b>συγκεκριμένο</b> γεγονός (πόδι του τραπεζιού), όχι γενικό θέμα.</li><li>Αρχική μέτρηση έντασης 0-10 (SUD).</li><li>Φράση αποδοχής 3 φορές + γύροι χτυπήματος με φράση υπενθύμισης.</li><li>Επαναμέτρηση μετά από κάθε γύρο· παρακολούθηση των <b>όψεων</b> (λέξεις, εικόνες, ήχοι, σωματικές αισθήσεις).</li><li><b>Τεστάρισμα</b> στο τέλος: ζωντανή εικόνα, αφήγηση, πραγματική κατάσταση.</li><li>Καταγραφή στο ημερολόγιο και επανέλεγχος σε 1-2 μέρες.</li><li>Συστηματική δουλειά με τη Λίστα Προσωπικής Γαλήνης, σαν πλάνο θεραπείας.</li></ol>
 <h3>Πότε σε επαγγελματία υγείας</h3><ul class="steps"><li>Σοβαρό τραύμα, κακοποίηση, μετατραυματικό στρες.</li><li>Σοβαρή κατάθλιψη, σκέψεις αυτοτραυματισμού ή αυτοκτονίας.</li><li>Ψυχωσικά συμπτώματα, διασχιστικά επεισόδια.</li><li>Σωματικά συμπτώματα χωρίς διάγνωση ή που επιμένουν.</li><li>Όταν η ένταση μένει πάνω από 7 μετά από πολλούς γύρους.</li></ul>
 <p class="muted">Πηγές: Church, Stapleton κ.ά., «Clinical EFT as an evidence-based practice», Frontiers in Psychology 2022· μετα-αναλύσεις για PTSD (2023, 2025) και κατάθλιψη (2016, 2024)· Gary Craig, EFT Manual (emofree.com).</p>`,
 en:`<h3>What research says</h3><p>For classic EFT with tapping there are dozens of randomised clinical trials and meta-analyses, mainly on anxiety, depression, phobias and post-traumatic stress (PTSD), as well as pain and insomnia. Its manualised form (Clinical EFT) has been assessed against the American Psychological Association's criteria for evidence-based treatments (APA, Division 12).</p>
 <div class="tip"><b>With a critical eye:</b> many studies were done by researchers who support the method. Critics argue the benefit comes mainly from exposure and cognitive elements. The original mechanism (an "energy system") has not been proven.</div>
 <h3>The three active ingredients</h3><ol class="steps"><li><b>Exposure</b>: bringing the specific event to mind in a controlled way.</li><li><b>Cognitive reframing</b>: the statement "Even though…, I accept myself".</li><li><b>Acupoint stimulation</b>: the rhythmic tapping, associated with reduced physical arousal.</li></ol>
 <h3>Structure of a professional session</h3><ol class="steps"><li>Target: one <b>specific</b> event (a table leg), not a global issue.</li><li>Baseline intensity rating 0-10 (SUD).</li><li>Setup statement 3 times + tapping rounds with a reminder phrase.</li><li>Re-rate after each round; track <b>aspects</b> (words, images, sounds, body sensations).</li><li><b>Test</b> at the end: vivid imagining, telling the story, the real situation.</li><li>Log it in the journal and re-check in 1-2 days.</li><li>Work systematically through the Personal Peace list, like a treatment plan.</li></ol>
 <h3>When to see a health professional</h3><ul class="steps"><li>Serious trauma, abuse, post-traumatic stress.</li><li>Severe depression, thoughts of self-harm or suicide.</li><li>Psychotic symptoms, dissociative episodes.</li><li>Undiagnosed or persistent physical symptoms.</li><li>When intensity stays above 7 after many rounds.</li></ul>
 <p class="muted">Sources: Church, Stapleton et al., "Clinical EFT as an evidence-based practice", Frontiers in Psychology 2022; meta-analyses on PTSD (2023, 2025) and depression (2016, 2024); Gary Craig, EFT Manual (emofree.com).</p>`}};
TECH.splice(1,0,EVID);

const _tp=techPage;
techPage=function(id){if(id==="optimal"){hub();return}_tp(id)};
const _home=homePage;
homePage=function(){_home();const main=app.querySelector(".homeMain")||app.querySelector(".card");if(!main)return;
 const b=document.createElement("button");b.className="big ghost";b.id="hOpt";b.innerHTML="✨ "+L("Optimal EFT: χωρίς χτύπημα","Optimal EFT: no tapping");b.onclick=hub;
 const more=main.querySelector("details.more:last-of-type");if(more)more.before(b);else main.appendChild(b);
 const e=document.createElement("button");e.className="big ghost";e.id="hEv";e.innerHTML="🔬 "+L("Τεκμηρίωση & κλινικό πλαίσιο","Evidence & clinical framework");e.onclick=()=>techPage("evidence");b.after(e)};
show(CUR);
})();
