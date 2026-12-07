"use strict";
/* ============ PAGES ============ */
const NEEDS=[
 {ic:"🌫️",n:{el:"Δεν ξέρω τι θέλω",en:"I don't know what I want"},go:["wheel","values","future"]},
 {ic:"🎯",n:{el:"Έχω στόχο, θέλω σχέδιο",en:"I have a goal, I need a plan"},go:["grow","woop","oskar"]},
 {ic:"🧱",n:{el:"Έχω κολλήσει",en:"I'm stuck"},go:["hill","ittc","miracle"]},
 {ic:"⚖️",n:{el:"Πρέπει να αποφασίσω",en:"I have to decide"},go:["turnback","premortem","grow"]},
 {ic:"🏛️",n:{el:"Ηγεσία & ομάδα",en:"Leadership & team"},go:["lead360","deleg","sbi","stake"]},
 {ic:"🗣️",n:{el:"Δύσκολη συζήτηση",en:"A hard conversation"},go:["sbi","boundary","negot"]},
 {ic:"⏱️",n:{el:"Δεν προλαβαίνω",en:"No time"},go:["eisen","deleg","energy"]},
 {ic:"🧗",n:{el:"Καριέρα / αλλαγή δουλειάς",en:"Career / job change"},go:["career","strengths","star"]},
 {ic:"🔋",n:{el:"Χαμηλή ενέργεια, κακές συνήθειες",en:"Low energy, bad habits"},go:["energy","habit","woop"]},
 {ic:"🚙",n:{el:"Ετοιμάζω ταξίδι / μόλις γύρισα",en:"Planning a trip / just back"},go:["trail","aar","campfire"]}];

function homePage(){stopRun();setNav("home");window.scrollTo(0,0);
 const c=LS.get("oc_contract",null);const A=LS.get("oc_actions",[]);const open=A.filter(a=>!a.done);const due=open.filter(a=>a.due&&a.due<=today());
 const J=LS.get("oc_journal",[]);const lastW=J.find(e=>e.id==="weekly");const needWeekly=J.length>1&&(!lastW||Date.now()-lastW.d>7*864e5);
 const hr=new Date().getHours();const hi=hr<12?t("Καλημέρα","Good morning"):hr<18?t("Καλησπέρα","Good afternoon"):t("Καλό βράδυ","Good evening");
 app.innerHTML=`<div class="card coach">${HILL_SVG}<h2>${hi} ⛰️</h2><p class="muted" style="margin-top:-4px">${t("Ο λόφος είσαι εσύ. Πάμε να τον ανέβουμε, ένα βήμα τη φορά.","The hill is you. Let's climb it, one step at a time.")}</p>
 ${c?`<div class="tip" style="text-align:left">🤝 <b>${t("Ο προορισμός σου","Your destination")}:</b> ${esc(c.want)}<br><span class="muted">📏 ${esc(c.know||"")}</span></div>`:`<button class="big acc" id="ct">🤝 ${t("Ξεκίνα από τη Συμφωνία μας (6′)","Start with Our Agreement (6′)")}</button>`}
 ${due.length?`<div class="warn" style="text-align:left">⏰ <b>${t("Δράσεις για σήμερα ή εκπρόθεσμες","Actions due today or overdue")}:</b>${due.slice(0,4).map(a=>`<div class="act" style="border:0;padding:6px 0"><input type="checkbox" data-done="${a.id}"><div>${esc(a.txt)}<br><small class="muted">📅 ${esc(a.due)}</small></div></div>`).join("")}</div>`:""}
 ${needWeekly?`<button class="big ghost" id="wk">🗺️ ${t("Ώρα για Εβδομαδιαία Ανασκόπηση","Time for your Weekly Review")}</button>`:""}
 </div>
 <div class="card"><h2>🧭 ${t("Πού βρίσκεσαι σήμερα;","Where are you today?")}</h2><div class="chips">${NEEDS.map((n,i)=>`<button class="chip" data-need="${i}">${n.ic} ${esc(tx(n.n))}</button>`).join("")}</div><div id="needOut"></div></div>
 <div class="card"><h2>⚡ ${t("Γρήγορα","Quick")}</h2><div class="tiles">
  <button class="tile" data-p="checkin"><span>☕</span>${t("Check-in 3′","Check-in 3′")}</button><button class="tile" data-p="hill"><span>⛰️</span>${t("Ο Λόφος Είσαι Εσύ","The HILL is You")}</button>
  <button class="tile" data-p="grow"><span>🧭</span>GROW</button><button class="tile" data-g="ai"><span>🗣️</span>${t("Μίλα με τον coach","Talk to the coach")}</button></div></div>
 <div class="card"><h2>⚙️ ${t("Ρυθμίσεις","Settings")}</h2>
 <div class="row"><button class="${EN()?"ghost":""}" id="sEl">🇬🇷 Ελληνικά</button><button class="${EN()?"":"ghost"}" id="sEn">🇬🇧 English</button></div>
 <div class="row" style="margin-top:8px"><button class="ghost" id="vo">${SET.voice?"🔊":"🔇"} ${t("Φωνή","Voice")} ${SET.voice?"ON":"OFF"}</button><button class="ghost" id="so">${SET.sound?"🔔":"🔕"} ${t("Ήχοι","Sounds")} ${SET.sound?"ON":"OFF"}</button></div>
 <label>${t("Ταχύτητα φωνής","Voice speed")}: <b id="rv">${SET.rate}</b></label><input type="range" id="rate" min="0.7" max="1.2" step="0.02" value="${SET.rate}" style="width:100%">
 ${"speechSynthesis"in window&&!VOICES[SET.lang]?`<p class="muted">${t("Για καλύτερη ελληνική φωνή: iPhone → Ρυθμίσεις → Προσβασιμότητα → Εκφώνηση περιεχομένου → Φωνές → Ελληνικά (Melina, Βελτιωμένη).","For a better voice: iPhone → Settings → Accessibility → Spoken Content → Voices → English (Enhanced).")}</p>`:""}
 <details style="margin-top:8px"><summary>🗣️ ${t("AI coach (προαιρετικό)","AI coach (optional)")}</summary>
 <p class="muted">${t("Κλειστός από προεπιλογή. Με δικό σου κλειδί Anthropic και χωριστή συναίνεση, ό,τι γράφεις στη σελίδα 🗣️ Coach και στο «✨ Ματιά του coach» πηγαίνει στην Anthropic για να απαντήσει ο coach. Μη γράφεις ονόματα, στοιχεία ταυτότητας ή εμπιστευτικά της εταιρείας σου. Όλα τα άλλα μένουν στη συσκευή.","Off by default. With your own Anthropic key and separate consent, what you write on the 🗣️ Coach page and in '✨ Coach's reflection' goes to Anthropic so the coach can reply. Don't enter names, identifying details or your company's confidential data. Everything else stays on your device.")}</p>
 <input type="password" id="aiKey" placeholder="sk-ant-…" value="${KEY()?"••••••••":""}"><label class="chk"><input type="checkbox" id="aiOk"${SET.aiOk?" checked":""}><span>${t("Συμφωνώ να αποστέλλεται αυτό το κείμενο στην Anthropic.","I agree that this text is sent to Anthropic.")}</span></label>
 <div class="row"><button id="aiSv">💾 ${t("Αποθήκευση","Save")}</button>${SET.ai?`<button class="ghost" id="aiOff">⏻ ${t("Απενεργοποίηση","Turn off")}</button>`:""}</div><p class="muted" id="aiMsg">${aiReady()?"✅ "+t("Ενεργός","Active"):""}</p></details>
 <button class="big ghost" id="learn">🎓 ${t("Τα πρότυπα & η επιστήμη πίσω από την εφαρμογή","The standards & science behind the app")}</button></div>
 <div class="card"><h2>⚠️ ${t("Coaching, όχι θεραπεία","Coaching, not therapy")}</h2><p style="font-size:14.5px">${t("Εργαλείο αυτο-coaching και εκπαίδευσης. <b>Δεν αντικαθιστά</b> γιατρό, ψυχολόγο ή ψυχοθεραπευτή. Αν η διάθεση, ο ύπνος ή το άγχος σε δυσκολεύουν για εβδομάδες, μίλα με επαγγελματία υγείας.","A self-coaching and educational tool. It <b>does not replace</b> a doctor, psychologist or therapist. If mood, sleep or anxiety have troubled you for weeks, talk to a health professional.")}</p>${EN()?CRISIS.en:CRISIS.el}
 <button class="big ghost" id="lg">⚖️ ${t("Όροι, Αποποίηση & Απόρρητο","Terms, Disclaimer & Privacy")}</button></div>`;
 const ct=$("#ct");if(ct)ct.onclick=()=>startProg("contract");const wk=$("#wk");if(wk)wk.onclick=()=>startProg("weekly");
 document.querySelectorAll("[data-done]").forEach(x=>x.onchange=()=>{markDone(x.dataset.done);homePage()});
 document.querySelectorAll("[data-need]").forEach(b=>b.onclick=()=>{const n=NEEDS[+b.dataset.need];
  $("#needOut").innerHTML=`<h3>${n.ic} ${esc(tx(n.n))}</h3><div class="tlist">${n.go.map((k,i)=>`<div class="t" data-p="${k}"><div class="ic">${PROG[k].ic}</div><div><b>${esc(tx(PROG[k].n))}${i===0?`<span class="tag">${t("προτείνεται","suggested")}</span>`:""}</b><small>${esc(PROG[k].by)} · ~${PROG[k].min}′</small></div></div>`).join("")}</div>`;
  bindP();$("#needOut").scrollIntoView({behavior:"smooth",block:"nearest"})});
 bindP();document.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>show(b.dataset.g));
 $("#sEl").onclick=()=>{SET.lang="el";saveSet();chrome();homePage()};$("#sEn").onclick=()=>{SET.lang="en";saveSet();chrome();homePage()};
 $("#vo").onclick=()=>{SET.voice=!SET.voice;saveSet();homePage()};$("#so").onclick=()=>{SET.sound=!SET.sound;saveSet();homePage()};
 $("#rate").oninput=e=>{SET.rate=+e.target.value;$("#rv").textContent=SET.rate;saveSet()};$("#rate").onchange=()=>say(t("Γεια σου. Είμαι ο coach σου.","Hello. I'm your coach."),null,true);
 $("#aiSv").onclick=()=>{const k=$("#aiKey").value.trim();if(k&&!k.startsWith("•"))try{localStorage.setItem("risq_api_key",k)}catch(e){}SET.aiOk=$("#aiOk").checked;SET.ai=SET.aiOk&&!!KEY();saveSet();$("#aiMsg").textContent=SET.ai?"✅ "+t("Ενεργός","Active"):t("Χρειάζεται κλειδί και συναίνεση.","Needs a key and consent.")};
 const ao=$("#aiOff");if(ao)ao.onclick=()=>{SET.ai=false;SET.aiOk=false;saveSet();homePage()};
 $("#learn").onclick=learnPage;$("#lg").onclick=legalPage}
function bindP(){document.querySelectorAll("[data-p]").forEach(e=>e.onclick=()=>startProg(e.dataset.p))}
function markDone(id){const A=LS.get("oc_actions",[]);const a=A.find(x=>x.id===id);if(a){a.done=a.done?0:1;a.doneAt=a.done?Date.now():0;LS.set("oc_actions",A);if(a.done){chime();toast("🏁 "+t("Μπράβο! Ένα βήμα πιο ψηλά.","Well done! One step higher."))}}}

function sesPage(){stopRun();setNav("ses");window.scrollTo(0,0);
 app.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t("Κάθε διαδρομή ακολουθεί ένα αναγνωρισμένο μοντέλο coaching και τελειώνει με μια συγκεκριμένη δέσμευση. Διάλεξε όποια σου ταιριάζει σήμερα.","Every route follows a recognised coaching model and ends with a specific commitment. Choose whichever fits today.")}</p></div>`+
 CATS.map(([c,l])=>{const Ls=Object.entries(PROG).filter(([k,x])=>x.cat===c&&k!=="breathe"||c==="start"&&k==="breathe");return`<div class="card"><h2>${tx(l)}</h2><div class="tlist">${Ls.map(([k,x])=>`<div class="t" data-p="${k}"><div class="ic">${x.ic}</div><div><b>${esc(tx(x.n))}<span class="tag">~${x.min}′</span></b><small>${esc(x.by)}</small></div></div>`).join("")}</div></div>`}).join("");
 bindP()}

/* ---------- AI coach chat ---------- */
let CHAT=LS.get("oc_chat",[]);
const DOMAINS=()=>[["life",t("🌄 Ζωή","🌄 Life")],["exec",t("🏛️ Ηγεσία","🏛️ Leadership")],["career",t("🧗 Καριέρα","🧗 Career")],["well",t("🌿 Υγεία & σχέσεις","🌿 Health & relationships")],["over",t("🚙 Overland","🚙 Overland")]];
let DOM=LS.get("oc_dom","life");
function aiPage(){stopRun();setNav("ai");window.scrollTo(0,0);
 if(!aiReady()){app.innerHTML=`<div class="card coach">${HILL_SVG}<h2>🗣️ ${t("Ο coach σου, σε συζήτηση","Your coach, in conversation")}</h2>
  <p style="text-align:left">${t("Ένας AI coach που δουλεύει με τα πρότυπα ICF και EMCC: ακούει, σου επιστρέφει τα λόγια σου, κάνει μία δυνατή ερώτηση τη φορά, δεν σου λέει τι να κάνεις, και σε φέρνει σε μια δέσμευση. Χρειάζεται δικό σου κλειδί Anthropic (Ρυθμίσεις στην 🏕️).","An AI coach working to ICF and EMCC standards: it listens, reflects your words back, asks one powerful question at a time, doesn't tell you what to do, and brings you to a commitment. It needs your own Anthropic key (Settings on 🏕️).")}</p>
  <div class="tip" style="text-align:left">${t("Χωρίς κλειδί, όλες οι 🧭 Διαδρομές λειτουργούν πλήρως offline.","Without a key, all 🧭 Routes work fully offline.")}</div>
  <button class="big acc" id="gs">⚙️ ${t("Ρύθμιση","Set up")}</button><button class="big ghost" id="gr">🧭 ${ui("nSes")}</button></div>`;$("#gs").onclick=()=>{homePage();setTimeout(()=>{const d=document.querySelector("details");if(d){d.open=true;d.scrollIntoView()}},50)};$("#gr").onclick=()=>show("ses");return}
 const c=LS.get("oc_contract",null);
 app.innerHTML=`<div class="card"><div class="chips">${DOMAINS().map(([k,l])=>`<button class="chip${DOM===k?" on":""}" data-d="${k}">${l}</button>`).join("")}</div>
 <div id="chat" style="margin-top:10px">${CHAT.length?"":`<div class="bubble co">${esc(t("Καλώς ήρθες. Για τι θέλεις να μιλήσουμε σήμερα, και τι θα ήθελες να έχεις στο τέλος της κουβέντας μας;","Welcome. What would you like to talk about today, and what would you like to have by the end of our conversation?"))}</div>`}${CHAT.map(m=>`<div class="bubble ${m.role==="user"?"me":"co"}">${esc(m.content)}</div>`).join("")}</div>
 <textarea id="msg" placeholder="${t("Γράψε ή πάτα 🎤…","Type or tap 🎤…")}" style="min-height:70px"></textarea>
 <div class="row" style="margin-top:6px"><button class="ghost" id="mic" style="flex:0 0 auto">🎤</button><button class="ghost" id="spk" style="flex:0 0 auto">🔊</button><button class="acc" id="snd">${t("Αποστολή","Send")} ▶</button></div>
 <div class="row" style="margin-top:8px"><button class="ghost sm" id="sum">🏁 ${t("Κλείσιμο & δέσμευση","Close & commit")}</button><button class="ghost sm" id="nw">🆕 ${t("Νέα συζήτηση","New conversation")}</button></div>
 ${c?`<p class="muted">🤝 ${t("Ο coach ξέρει τη συμφωνία σας:","The coach knows your agreement:")} ${esc(Q(c.want))}</p>`:""}</div>`;
 const box=$("#chat");box.lastElementChild&&box.lastElementChild.scrollIntoView({block:"end"});
 document.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{DOM=b.dataset.d;LS.set("oc_dom",DOM);aiPage()});
 $("#mic").onclick=e=>dictate($("#msg"),e.currentTarget);
 $("#spk").onclick=()=>{const l=[...CHAT].reverse().find(m=>m.role==="assistant");if(l)say(l.content,null,true)};
 $("#snd").onclick=sendChat;$("#nw").onclick=()=>{if(CHAT.length){const J=LS.get("oc_journal",[]);J.unshift({d:Date.now(),id:"ai",title:t("Συζήτηση με τον coach","Coach conversation"),ic:"🗣️",min:0,notes:CHAT.map(m=>[m.role==="user"?t("Εγώ","Me"):"Coach",m.content])});LS.set("oc_journal",J)}CHAT=[];LS.set("oc_chat",CHAT);aiPage()};
 $("#sum").onclick=closeChat}
function aiSystem(){const c=LS.get("oc_contract",null);const v=LS.get("oc_values",null);const A=LS.get("oc_actions",[]).filter(a=>!a.done).slice(0,5);const dn={life:"life coaching",exec:"executive & leadership coaching (AC executive competencies: organisational context, leadership issues, stakeholders)",career:"career coaching",well:"wellbeing and relationship coaching (non-clinical)",over:"overland / expedition and adventure coaching (educational & developmental tier, not adventure therapy); use trail metaphors: reading terrain, line choice, low range, spotter, turnaround point"}[DOM];
 return COACH_CORE()+`\nDomain: ${dn}.\nCoaching style the client asked for: ${SET.style==="direct"?"direct and challenging (still respectful)":SET.style==="mix"?"supportive but willing to challenge":"warm and supportive"}.`+
 (c?`\nCoaching agreement: wants "${c.want}"; success measure "${c.know||""}"; why "${c.why||""}"; possible blocker "${c.block||""}". Re-check the session agreement when useful (ICF 3.12).`:"")+
 (v?`\nClient's top values: ${(v.vals||[]).join(", ")}.`:"")+(A.length?`\nOpen actions the client committed to: ${A.map(a=>`"${a.txt}" (due ${a.due})`).join("; ")}. You may ask about progress when relevant (accountability).`:"")}
async function sendChat(){const m=$("#msg");const s=m.value.trim();if(!s)return;
 if(isCrisis(s)){crisisCard(()=>aiPage());return}
 CHAT.push({role:"user",content:s});LS.set("oc_chat",CHAT);m.value="";
 const box=$("#chat");box.insertAdjacentHTML("beforeend",`<div class="bubble me">${esc(s)}</div><div class="bubble co" id="typ"><span class="spin"></span></div>`);$("#typ").scrollIntoView({block:"end"});$("#snd").disabled=true;
 try{const r=await aiText(aiSystem(),CHAT.slice(-24),400);
  if(r.startsWith("[CRISIS]")){CHAT.push({role:"assistant",content:r.replace("[CRISIS]","").trim()});LS.set("oc_chat",CHAT);crisisCard(()=>aiPage());return}
  CHAT.push({role:"assistant",content:r});LS.set("oc_chat",CHAT);$("#typ").outerHTML=`<div class="bubble co">${esc(r)}</div>`;say(r);box.lastElementChild.scrollIntoView({block:"end"})}
 catch(e){$("#typ").outerHTML=`<div class="warn">${esc(e.message)}</div>`;CHAT.pop();LS.set("oc_chat",CHAT);m.value=s}
 const b=$("#snd");if(b)b.disabled=false}
async function closeChat(){if(CHAT.length<2){toast(t("Πρώτα λίγη κουβέντα 🙂","Talk a little first 🙂"));return}const box=$("#chat");box.insertAdjacentHTML("beforeend",`<div class="bubble co" id="typ"><span class="spin"></span></div>`);
 try{const r=await aiText(aiSystem()+`\nTask now: close the session (ICF 8.06, 8.09). Output ONLY JSON: {"summary":"3-4 sentences in the client's words: what they explored and realised","action":"the concrete action THEY committed to, or the most likely one in their words","learn":"one line: what they learned about themselves"}`,CHAT.slice(-30).concat({role:"user",content:"[close the session]"}),600);
  const j=JSON.parse((r.match(/\{[\s\S]*\}/)||["{}"])[0]);$("#typ").remove();
  app.insertAdjacentHTML("beforeend",`<div class="card" id="cls"><h2>🏁 ${t("Κλείσιμο συνεδρίας","Session close")}</h2><p>${esc(j.summary||"")}</p>${j.learn?`<div class="tip">✦ ${esc(j.learn)}</div>`:""}
   <label>🎯 ${t("Η δράση σου (διόρθωσέ τη αν θες)","Your action (edit if you like)")}</label><textarea id="ca">${esc(j.action||"")}</textarea><label>📅 ${t("Μέχρι","By")}</label><input type="date" id="cd" value="${addDays(7)}">
   <button class="big acc" id="cok">✔ ${t("Δεσμεύομαι & αποθήκευση","I commit & save")}</button></div>`);$("#cls").scrollIntoView();
  $("#cok").onclick=()=>{const a=$("#ca").value.trim();const J=LS.get("oc_journal",[]);J.unshift({d:Date.now(),id:"ai",title:t("Συζήτηση με τον coach","Coach conversation"),ic:"🗣️",min:0,notes:[[t("Σύνοψη","Summary"),j.summary||""],[t("Μάθημα","Learning"),j.learn||""]].concat(CHAT.map(m=>[m.role==="user"?t("Εγώ","Me"):"Coach",m.content]))});LS.set("oc_journal",J);
   if(a){const A=LS.get("oc_actions",[]);A.unshift({id:uid(),txt:a,due:$("#cd").value,prog:"ai",d:Date.now(),done:0});LS.set("oc_actions",A)}CHAT=[];LS.set("oc_chat",CHAT);chime();toast("✅ "+t("Αποθηκεύτηκε","Saved"));show("acts")}}
 catch(e){$("#typ").outerHTML=`<div class="warn">${esc(e.message)}</div>`}}

/* ---------- Actions (accountability) ---------- */
function actsPage(){stopRun();setNav("acts");window.scrollTo(0,0);
 const A=LS.get("oc_actions",[]);const open=A.filter(a=>!a.done).sort((a,b)=>(a.due||"9").localeCompare(b.due||"9"));const done=A.filter(a=>a.done);
 const rate_=A.length?Math.round(done.length/A.length*100):0;
 app.innerHTML=`<div class="card"><h2>🎯 ${t("Οι δεσμεύσεις μου","My commitments")}</h2>
 <p class="muted">${t("Το coaching χωρίς λογοδοσία είναι απλώς μια ωραία κουβέντα. Τσέκαρε ό,τι έκανες· ό,τι δεν έκανες, φέρ' το στην Εβδομαδιαία Ανασκόπηση χωρίς ενοχές: είναι δεδομένα.","Coaching without accountability is just a nice chat. Tick what you did; what you didn't, bring to the Weekly Review without guilt: it's data.")}</p>
 <div class="row" style="justify-content:space-around;text-align:center"><div><div class="big-num">${open.length}</div><small class="muted">${t("ανοιχτές","open")}</small></div><div><div class="big-num" style="color:var(--ok)">${done.length}</div><small class="muted">${t("ολοκληρωμένες","done")}</small></div><div><div class="big-num" style="color:var(--rust)">${rate_}%</div><small class="muted">${t("τήρηση","follow-through")}</small></div></div>
 ${open.map(a=>`<div class="act"><input type="checkbox" data-done="${a.id}"><div style="flex:1"><b>${esc(a.txt)}</b><br><small class="muted">📅 ${esc(a.due||"")}${a.due&&a.due<today()?" ⚠️":""}${a.sup?" · 🧭 "+esc(a.sup):""}${a.conf!=null?" · 💪 "+a.conf+"/10":""}${PROG[a.prog]?" · "+PROG[a.prog].ic:""}</small></div><button class="ghost sm" data-ics="${a.id}">🔔</button><button class="ghost sm" data-del="${a.id}">✕</button></div>`).join("")||`<p class="muted">${t("Καμία ανοιχτή δράση. Διάλεξε μια διαδρομή στο 🧭.","No open actions. Pick a route in 🧭.")}</p>`}
 <details><summary>➕ ${t("Πρόσθεσε δράση","Add an action")}</summary><input type="text" id="na" placeholder="${t("Τι θα κάνω…","What I'll do…")}"><input type="date" id="nd" value="${addDays(7)}" style="margin-top:6px"><button class="big" id="nadd">${t("Προσθήκη","Add")}</button></details></div>
 ${done.length?`<div class="card"><h2>🏁 ${t("Κορυφές που ανέβηκα","Summits I've reached")}</h2>${done.slice(0,40).map(a=>`<div class="act done"><input type="checkbox" checked data-done="${a.id}"><div><b>${esc(a.txt)}</b><br><small class="muted">${a.doneAt?fmtD(a.doneAt):""}</small></div></div>`).join("")}</div>`:""}`;
 document.querySelectorAll("[data-done]").forEach(x=>x.onchange=()=>{markDone(x.dataset.done);actsPage()});
 document.querySelectorAll("[data-ics]").forEach(b=>b.onclick=()=>icsAction(A.find(a=>a.id===b.dataset.ics)));
 document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{if(b.dataset.c!=="1"){b.dataset.c="1";b.textContent="?";return}LS.set("oc_actions",A.filter(a=>a.id!==b.dataset.del));actsPage()});
 $("#nadd").onclick=()=>{const v=$("#na").value.trim();if(!v)return;if(isCrisis(v)){crisisCard(()=>actsPage());return}A.unshift({id:uid(),txt:v,due:$("#nd").value,prog:"",d:Date.now(),done:0});LS.set("oc_actions",A);actsPage()}}

/* ---------- Logbook & progress ---------- */
const STOP=new Set(("και,να,το,τη,την,της,του,των,τον,τα,οι,ο,η,με,σε,για,από,που,πως,πώς,ότι,δεν,θα,είναι,ειναι,έχω,εχω,μου,μια,ένα,ενα,αλλά,αλλα,στο,στη,στην,στον,στα,όταν,οταν,πιο,πολύ,πολυ,κάτι,κατι,αυτό,αυτο,αυτή,θέλω,θελω,είμαι,ειμαι,νιώθω,κάνω,κανω,γιατί,ήταν,εγώ,εγω,the,and,that,with,have,this,what,want,from,they,will,would,about,there,when,more,just,been,feel,into,like,your,their,some,than,them,then,very").split(","));
function themes(J){const cnt={};J.slice(0,30).forEach(e=>(e.notes||[]).forEach(n=>String(n[1]).toLowerCase().split(/[^a-zα-ωάέήίόύώϊϋΐΰ0-9]+/i).forEach(w=>{if(w.length>=5&&!STOP.has(w)&&!/^\d+$/.test(w))cnt[w]=(cnt[w]||0)+1})));
 return Object.entries(cnt).filter(x=>x[1]>=3).sort((a,b)=>b[1]-a[1]).slice(0,8)}
function journalPage(){stopRun();setNav("journal");window.scrollTo(0,0);
 const J=LS.get("oc_journal",[]);const W=LS.get("oc_wheels",[]);const C=LS.get("oc_checkins",[]);const th=themes(J);const V=LS.get("oc_values",null);
 const days=new Set(J.map(e=>new Date(e.d).toDateString()));let streak=0;const d=new Date();while(days.has(d.toDateString())){streak++;d.setDate(d.getDate()-1)}
 app.innerHTML=`<div class="card"><h2>📓 ${t("Ημερολόγιο Διαδρομής","Logbook")}</h2>
 <div class="row" style="justify-content:space-around;text-align:center"><div><div class="big-num">${J.length}</div><small class="muted">${t("συνεδρίες","sessions")}</small></div><div><div class="big-num">${streak}</div><small class="muted">${t("μέρες στη σειρά","day streak")}</small></div><div><div class="big-num">${J.reduce((s,e)=>s+(e.min||0),0)}′</div><small class="muted">${t("χρόνος για σένα","time for you")}</small></div></div></div>
 ${W.length?`<div class="card"><h2>🛞 ${t("Ο Τροχός σου","Your Wheel")}</h2>${radar(AREAS_LIFE().map(([k,l])=>[l,W[0].w[k]??0]),W[1]?AREAS_LIFE().map(([k,l])=>[l,W[1].w[k]??0]):null,240)}<p class="muted center">${fmtD(W[0].d)}${W[1]?` · ${t("διακεκομμένη","dashed")}: ${fmtD(W[1].d)}`:""}</p></div>`:""}
 ${C.length>1?`<div class="card"><h2>☕ ${t("Πώς είσαι (check-ins)","How you've been (check-ins)")}</h2>${spark(C.slice(0,30).reverse().map(x=>x.n))}</div>`:""}
 ${V?`<div class="card"><h2>🧿 ${t("Οι αξίες σου","Your values")}</h2><p>${esc((V.vals||[]).join(" · "))}</p></div>`:""}
 ${th.length?`<div class="card"><h2>🔁 ${t("Θέματα που επανέρχονται","Recurring themes")}</h2><p class="muted">${t("Λέξεις που γράφεις ξανά και ξανά. Ένας coach θα σε ρωτούσε: τι σου λέει αυτό;","Words you keep writing. A coach would ask: what does that tell you?")}</p><div class="chips">${th.map(([w,n])=>`<span class="chip">${esc(w)} ×${n}</span>`).join("")}</div></div>`:""}
 <div class="card"><h2>🗒️ ${t("Συνεδρίες","Sessions")}</h2>${J.slice(0,60).map((e,i)=>`<div class="jr"><details><summary>${e.ic||"•"} ${esc(e.title||"")} <small class="muted">· ${new Date(e.d).toLocaleString(EN()?"en-GB":"el-GR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}</small></summary>${(e.notes||[]).map(n=>`<div style="margin:6px 0"><small class="muted">${esc(n[0])}</small><br>${esc(n[1])}</div>`).join("")}</details></div>`).join("")||`<p class="muted">${t("Ακόμα άδειο. Η πρώτη διαδρομή σε περιμένει.","Still empty. Your first route awaits.")}</p>`}</div>
 <div class="card"><h2>💾 ${t("Τα δεδομένα σου","Your data")}</h2><p class="muted">${t("Όλα μένουν μόνο σε αυτή τη συσκευή. Κράτα αντίγραφο ασφαλείας.","Everything stays on this device only. Keep a backup.")}</p>
 <div class="row"><button class="ghost" id="bo">⬇️ ${t("Αντίγραφο","Backup")}</button><button class="ghost" id="bi">⬆️ ${t("Επαναφορά","Restore")}</button><button class="ghost" id="pr">🖨️ PDF</button></div><button class="big ghost" id="del" style="color:var(--bad)">🗑️ ${t("Διαγραφή όλων","Delete everything")}</button></div>`;
 $("#bo").onclick=backupOut;$("#bi").onclick=backupIn;$("#pr").onclick=()=>{document.querySelectorAll("details").forEach(x=>x.open=true);setTimeout(()=>window.print(),200)};
 $("#del").onclick=e=>{const b=e.currentTarget;if(b.dataset.c!=="1"){b.dataset.c="1";b.textContent=t("Σίγουρα; Πάτα ξανά, δεν αναιρείται","Sure? Tap again, can't be undone");return}["oc_journal","oc_actions","oc_wheels","oc_checkins","oc_contract","oc_values","oc_lead","oc_chat"].forEach(k=>{try{localStorage.removeItem(k)}catch(x){}});CHAT=[];toast(t("Διαγράφηκαν","Deleted"));journalPage()}}
function spark(a){const w=300,h=70,n=a.length;const pts=a.map((v,i)=>`${(i/(n-1))*w},${h-6-(v/10)*(h-12)}`).join(" ");return`<svg viewBox="0 0 ${w} ${h}" style="width:100%"><polyline points="${pts}" fill="none" stroke="var(--rust)" stroke-width="2.5"/>${a.map((v,i)=>`<circle cx="${(i/(n-1))*w}" cy="${h-6-(v/10)*(h-12)}" r="3" fill="var(--pri2)"/>`).join("")}</svg><p class="muted center">${t("τελευταία","latest")}: ${a[n-1]}/10</p>`}
function backupOut(){const o={app:"overlander-coach",v:1,d:Date.now()};["oc_journal","oc_actions","oc_wheels","oc_checkins","oc_contract","oc_values","oc_lead"].forEach(k=>o[k]=LS.get(k,null));
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:"application/json"}));a.download="overlander-coach-"+today()+".json";document.body.appendChild(a);a.click();a.remove()}
function backupIn(){const i=document.createElement("input");i.type="file";i.accept=".json,application/json";i.onchange=()=>{const f=i.files[0];if(!f)return;f.text().then(x=>{try{const o=JSON.parse(x);if(o.app!=="overlander-coach")throw 0;
 const merge=(k,key)=>{const cur=LS.get(k,[]);const seen=new Set(cur.map(e=>e[key]));LS.set(k,cur.concat((o[k]||[]).filter(e=>!seen.has(e[key]))).sort((a,b)=>b.d-a.d))};
 merge("oc_journal","d");merge("oc_actions","id");merge("oc_wheels","d");merge("oc_checkins","d");merge("oc_lead","d");["oc_contract","oc_values"].forEach(k=>{if(o[k]&&!LS.get(k,null))LS.set(k,o[k])});toast("✅ "+t("Επαναφέρθηκε","Restored"));journalPage()}catch(e){toast(t("Μη έγκυρο αρχείο","Invalid file"))}})};i.click()}
