/* EFT — phase 3: "the Gary Craig review"
   Built around Craig's core principles: simplicity, be specific (tabletop & legs),
   Personal Peace Procedure every day, testing, persistence.
   Loaded after plus.js. */
"use strict";
(function(){
const L=(el,en)=>t(el,en);
const guide=(a,b)=>window.EFT_guide&&window.EFT_guide(a,b);
const css=`
body.big main{zoom:1.18}
.intro{text-align:center}
.intro .big-ic{font-size:64px;line-height:1.1;margin:8px 0}
.dots{display:flex;gap:6px;justify-content:center;margin:10px 0}.dots i{width:8px;height:8px;border-radius:50%;background:var(--line)}.dots i.on{background:var(--acc)}
.today .jitem b{font-size:15.5px}
.tbl svg{width:100%;max-width:340px;display:block;margin:0 auto}
.tbl .top{fill:#8d6e63;transition:transform .8s}
.tbl .leg{fill:#6d4c41;transition:transform .8s,opacity .8s;transform-box:fill-box;transform-origin:top center}
.tbl .leg.down{transform:rotate(80deg) translateY(10px);opacity:.35}
.leglist .jitem{display:flex;gap:8px;align-items:center}
.leglist .jitem b{flex:1}
.homeMain .big{font-size:18px}
details.sect{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin-bottom:12px}
details.sect>summary{cursor:pointer;font-weight:700;font-size:16px}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
if(SET.big)document.body.classList.add("big");

/* ---------- helpers ---------- */
const GLOBAL_RE=/αυτοεκτίμηση|αυτοπεποίθηση|δεν αξίζω|δεν είμαι αρκετ|αποτυχημέν|πάντα|ποτέ|όλοι|κανείς|γενικά|η ζωή μου|τα χρήματα|τα λεφτά|οι σχέσεις|η οικογένειά μου|η δουλειά μου|μοναξιά|κατάθλιψη|self[- ]?esteem|confidence|not good enough|worthless|failure|always|never|everyone|nobody|in general|my life|money|relationships|my family|my job/i;
const TIME_RE=/όταν|τότε|χθες|προχθές|την ημέρα|τη μέρα|το πρωί|το βράδυ|στο |στη |στην |στον |το (19|20)\d\d|\d{4}|σε ηλικία|χρονών|ετών|τάξη|δημοτικ|γυμνάσι|when|yesterday|that day|at age|years old|grade|in (19|20)\d\d|at the |in the /i;
function isGlobal(s){s=(s||"").trim();if(!s)return false;if(TIME_RE.test(s))return false;const w=s.split(/\s+/).length;return GLOBAL_RE.test(s)||w<=3}
const TB=()=>LS.get("eft_tables",[]),saveTB=a=>LS.set("eft_tables",a);
const dayKey=d=>new Date(d).toDateString();

/* ---------- 1. FIRST-RUN INTRO (simplicity) ---------- */
function intro(i){
 i=i||0;stopRun();setNav("");
 const P3=[
  ["🌊",L("Τι είναι το EFT","What EFT is"),L("Χτυπάς απαλά μερικά σημεία στο πρόσωπο και στο σώμα, ενώ σκέφτεσαι κάτι που σε ενοχλεί. Ο Gary Craig το σχεδίασε έτσι ώστε να μπορεί να το κάνει ο καθένας, μόνος του, σε λίγα λεπτά.","You gently tap a few points on your face and body while thinking about something that bothers you. Gary Craig designed it so anyone can do it, alone, in a few minutes.")],
  ["🎯",L("Το πιο σημαντικό: να είσαι συγκεκριμένος","The most important thing: be specific"),L("Όχι «έχω άγχος», αλλά «όταν ο προϊστάμενος μου φώναξε στη σύσκεψη την Τρίτη». Τα γενικά θέματα είναι η επιφάνεια ενός τραπεζιού. Τα συγκεκριμένα γεγονότα είναι τα πόδια του. Ρίξε τα πόδια και πέφτει το τραπέζι.","Not \"I'm anxious\", but \"when my boss shouted at me in Tuesday's meeting\". Global issues are a tabletop; specific events are its legs. Knock out the legs and the table falls.")],
  ["🌿",L("Λίγο, κάθε μέρα","A little, every day"),L("Η πραγματική αλλαγή έρχεται με τη Διαδικασία Προσωπικής Γαλήνης: ένα-δυο γεγονότα της ζωής σου κάθε μέρα, μέχρι να μη σε φορτίζουν πια. Η εφαρμογή θα σου θυμίζει ποια είναι τα σημερινά.","Real change comes from the Personal Peace Procedure: one or two events from your life every day, until they no longer charge you. The app will show you today's.")],
  ["👆",L("Ας το δοκιμάσουμε","Let's try it"),L("Σκέψου κάτι μικρό που σε ενόχλησε σήμερα. Σε 2 λεπτά θα δεις πώς δουλεύει.","Think of something small that bothered you today. In 2 minutes you'll see how it works.")]
 ];
 const p=P3[i];
 app.innerHTML=`<div class="card intro"><div class="big-ic">${p[0]}</div><h2>${p[1]}</h2><p>${p[2]}</p>
 <div class="dots">${P3.map((_,k)=>`<i class="${k===i?"on":""}"></i>`).join("")}</div>
 ${i<3?`<button class="big acc" id="iN">${L("Επόμενο →","Next →")}</button>`:`<button class="big acc" id="iT">⚡ ${L("Δοκίμασε τώρα (2 λεπτά)","Try it now (2 minutes)")}</button><button class="big ghost" id="iL">${L("Αργότερα","Later")}</button>`}
 ${i<3?`<button class="ghost big" id="iS">${L("Παράλειψη","Skip")}</button>`:""}</div>`;
 const done=()=>{SET.introDone=1;saveSet()};
 const n=$("#iN");if(n)n.onclick=()=>intro(i+1);
 const s=$("#iS");if(s)s.onclick=()=>{done();show("home")};
 const tt=$("#iT");if(tt)tt.onclick=()=>{done();show("home");$("#h2")&&$("#h2").click()};
 const l=$("#iL");if(l)l.onclick=()=>{done();show("home")};
}

/* ---------- 2. TABLETOP & LEGS ---------- */
function tableSVG(tb){
 const legs=tb.legs.slice(0,8);const n=Math.max(legs.length,2);const fallen=legs.filter(x=>x.done).length;
 const tilt=legs.length?Math.min(14,fallen/legs.length*18):0;
 const xs=[...Array(n)].map((_,i)=>30+i*(240/(n-1)));
 return `<div class="tbl"><svg viewBox="0 0 300 150"><g transform="rotate(${tilt.toFixed(1)} 150 40)"><rect class="top" x="15" y="30" width="270" height="18" rx="5"/>
 <text x="150" y="44" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">${esc((tb.top||"").slice(0,40))}</text></g>
 ${xs.map((x,i)=>{const lg=legs[i];return `<g><rect class="leg${lg&&lg.done?" down":""}" x="${x-6}" y="48" width="12" height="85" rx="3"/>${lg?`<text x="${x}" y="146" text-anchor="middle" font-size="9" fill="var(--muted)">${i+1}${lg.done?" ✓":""}</text>`:""}</g>`}).join("")}</svg></div>`;
}
function tablesPage(){
 stopRun();setNav("tech");CUR="tables";
 const A=TB();
 app.innerHTML=`<div class="card"><h2>🪑 ${L("Τραπέζι & Πόδια","Tabletop & Legs")}</h2>
 <p class="muted">${L("Γράψε ένα γενικό θέμα (το τραπέζι) και μετά τα συγκεκριμένα γεγονότα που το «κρατάνε» (τα πόδια). Χτύπα κάθε πόδι μέχρι το 0 και ξαναμέτρα το τραπέζι.","Write a global issue (the tabletop), then the specific events holding it up (the legs). Tap each leg to 0 and re-rate the table.")}</p>
 <label>${L("Νέο τραπέζι — γενικό θέμα","New table — global issue")}</label><div class="row"><input type="text" id="nt" placeholder="${L("π.χ. «Δεν είμαι αρκετά καλός»","e.g. \"I'm not good enough\"")}" style="flex:3"><button id="ntA" style="flex:1">＋</button></div>
 ${A.map(tb=>`<div class="scard" data-tb="${tb.id}"><b>🪑 ${esc(tb.top)}</b><small class="muted">${tb.legs.filter(l=>l.done).length}/${tb.legs.length} ${L("πόδια έπεσαν","legs down")} · SUD ${tb.sud0??"?"} → ${tb.sud??"?"}</small></div>`).join("")}</div>`;
 guide(L("Τα γενικά θέματα δεν φεύγουν με ένα χτύπημα. Πέφτουν όταν πέσουν αρκετά πόδια τους — συχνά φτάνουν 5 με 10 γεγονότα.","Global issues don't clear with one round. They fall when enough of their legs fall — often 5 to 10 events are enough."),false);
 $("#ntA").onclick=()=>{const v=$("#nt").value.trim();if(!v)return;const A2=TB();const tb={id:Date.now().toString(36),top:v,sud0:null,sud:null,legs:[],created:Date.now()};A2.unshift(tb);saveTB(A2);tablePage(tb.id)};
 document.querySelectorAll("[data-tb]").forEach(c=>c.onclick=()=>tablePage(c.dataset.tb));
}
function tablePage(id){
 stopRun();setNav("tech");CUR="tables";
 const A=TB();const tb=A.find(x=>x.id===id);if(!tb)return tablesPage();
 const fallen=tb.legs.filter(l=>l.done).length;
 app.innerHTML=`<div class="card"><button class="ghost" id="bk">← ${L("Τραπέζια","Tables")}</button>
 <h2 style="margin-top:10px">🪑 ${esc(tb.top)}</h2>${tableSVG(tb)}
 <label>${L("Πόσο αληθινό / έντονο σου φαίνεται το τραπέζι (0–10);","How true / intense does the tabletop feel (0–10)?")}</label>${sudPicker("ts",tb.sud)}
 ${tb.sud0!=null?`<p class="muted">${L("Αρχικά","At first")}: <b>${tb.sud0}</b> → ${L("τώρα","now")}: <b>${tb.sud??"?"}</b></p>`:""}
 ${fallen>=3&&tb.legs.length?`<div class="tip">🔎 ${L(`Έπεσαν ${fallen} πόδια. Ξαναμέτρησε το τραπέζι — συχνά έχει ήδη πέσει κι αυτό, χωρίς να το χτυπήσουμε ποτέ απευθείας (generalization effect).`,`${fallen} legs are down. Re-rate the tabletop — it has often dropped already, without ever tapping on it directly (generalization effect).`)}</div>`:""}
 <h3>${L("Τα πόδια — συγκεκριμένα γεγονότα","The legs — specific events")}</h3>
 <p class="muted">${L("Ρώτα: «Πότε ένιωσα έτσι; Ποιος; Πού; Πόσο χρονών ήμουν;»","Ask: \"When did I feel this way? Who? Where? How old was I?\"")}</p>
 <div class="row"><input type="text" id="nl" placeholder="${L("π.χ. «Όταν ο δάσκαλος με κορόιδεψε στην Γ΄ τάξη»","e.g. \"When the teacher mocked me in 3rd grade\"")}" style="flex:3"><button id="nlA" style="flex:1">＋</button></div>
 <div class="leglist">${tb.legs.map((l,i)=>`<div class="jitem"><span>${l.done?"✅":"🦵"}</span><b>${esc(l.t)}</b>${l.done?"":`<button data-lg="${i}">👆</button><button class="ghost" data-pp="${i}">🌿</button>`}</div>`).join("")||`<p class="muted">${L("Ακόμα κανένα πόδι.","No legs yet.")}</p>`}</div>
 <details class="more"><summary>${L("Περισσότερα","More")}</summary><button class="big ghost" id="tdel">🗑 ${L("Διαγραφή τραπεζιού","Delete table")}</button></details></div>`;
 guide(tb.legs.length?L("Διάλεξε ένα πόδι και ας το ρίξουμε.","Pick a leg and let's knock it out."):L("Τώρα βρες τα πόδια: ποια συγκεκριμένα γεγονότα σε έκαναν να το πιστέψεις αυτό;","Now find the legs: which specific events made you believe this?"),false);
 $("#bk").onclick=tablesPage;
 bindSud("ts",n=>{const A2=TB();const x=A2.find(y=>y.id===id);if(x.sud0==null)x.sud0=n;x.sud=n;x.hist=(x.hist||[]).concat([{d:Date.now(),v:n}]);saveTB(A2);tablePage(id)});
 $("#nlA").onclick=()=>{const v=$("#nl").value.trim();if(!v)return;const A2=TB();A2.find(y=>y.id===id).legs.push({t:v,done:false});saveTB(A2);tablePage(id)};
 document.querySelectorAll("[data-lg]").forEach(b=>b.onclick=()=>{const i=+b.dataset.lg;goSession("movie",tb.legs[i].t);S.legRef={id,i}});
 document.querySelectorAll("[data-pp]").forEach(b=>b.onclick=()=>{const l=tb.legs[+b.dataset.pp];const Lp=LS.get("eft_ppp",[]);if(!Lp.some(x=>x.t===l.t)){Lp.push({id:Date.now().toString(36),t:l.t,sud:null,added:Date.now()});LS.set("eft_ppp",Lp)}b.textContent="✅"});
 $("#tdel").onclick=e=>{const b=e.target;if(b.dataset.c!=="1"){b.dataset.c="1";b.textContent=L("Πάτα ξανά","Tap again");return}saveTB(TB().filter(y=>y.id!==id));tablesPage()};
}
window.EFT_tables=tablesPage;

/* ---------- 3. SPECIFICITY COACH ---------- */
function coach(topic,cont){
 app.innerHTML=`<div class="card"><h2>🎯 ${L("Ας το κάνουμε συγκεκριμένο","Let's make it specific")}</h2>
 <div class="phrase" style="font-size:15px">${esc(topic)}</div>
 <p>${L("Αυτό μοιάζει με <b>επιφάνεια τραπεζιού</b> — ένα γενικό θέμα. Το EFT δουλεύει πολύ καλύτερα σε <b>ένα συγκεκριμένο γεγονός</b>: μια στιγμή με πρόσωπα, μέρος και χρόνο.","This looks like a <b>tabletop</b> — a global issue. EFT works far better on <b>one specific event</b>: a moment with people, a place and a time.")}</p>
 <label>${L("Ποια στιγμή σου έρχεται πρώτη όταν το σκέφτεσαι;","Which moment comes to mind first when you think of it?")}</label>
 <textarea id="sp" placeholder="${L("π.χ. «Όταν στα 12 μου ο πατέρας μου είπε μπροστά σε όλους ότι δεν θα γίνω τίποτα»","e.g. \"When I was 12 and my father said in front of everyone I'd never amount to anything\"")}"></textarea>
 <button class="big acc" id="c1">👆 ${L("Δούλεψε αυτή τη στιγμή","Work on this moment")}</button>
 <button class="big" id="c2">🪑 ${L("Φτιάξε τραπέζι με όλα τα πόδια του","Build a table with all its legs")}</button>
 <button class="big ghost" id="c3">${L("Συνέχισε με το γενικό θέμα","Continue with the global issue")}</button></div>`;
 guide(L("Πότε ένιωσες έτσι; Ποιος ήταν εκεί; Πόσο χρονών ήσουν; Η πρώτη εικόνα που έρχεται είναι συνήθως η σωστή.","When did you feel this? Who was there? How old were you? The first image that comes is usually the right one."));
 $("#c1").onclick=()=>{const v=$("#sp").value.trim();if(!v){$("#sp").focus();return}
  const A=TB();let tb=A.find(x=>x.top===topic);if(!tb){tb={id:Date.now().toString(36),top:topic,sud0:null,sud:null,legs:[],created:Date.now()};A.unshift(tb)}tb.legs.push({t:v,done:false});saveTB(A);
  const tech=S.tech==="ppp"?"movie":S.tech;const emo=S.emo,body=S.body;goSession(tech==="basic"?"movie":tech,v);S.emo=emo;S.body=body;S.legRef={id:tb.id,i:tb.legs.length-1};S.coached=true;
  $("#topic").value=v;$("#go").click()};
 $("#c2").onclick=()=>{const A=TB();let tb=A.find(x=>x.top===topic);if(!tb){tb={id:Date.now().toString(36),top:topic,sud0:null,sud:null,legs:[],created:Date.now()};A.unshift(tb);saveTB(A)}tablePage(tb.id)};
 $("#c3").onclick=cont;
}
const _stTopic=stTopic;
stTopic=function(){
 _stTopic();
 if(!["basic","ppp","movie","story"].includes(S.tech))return;
 const go=$("#go");const orig=go.onclick;
 go.onclick=()=>{const v=($("#topic").value||"").trim();if(v&&!S.coached&&!CRISIS_TEST(v)&&isGlobal(v)&&!(S.tech==="movie"&&!GLOBAL_RE.test(v))){S.coached=true;S.topic=v;S.body=$("#body")?$("#body").value.trim():S.body;coach(v,()=>{stTopic();$("#topic").value=v;$("#go").click()});return}orig()};
};
const CRISIS_TEST=v=>/αυτοκτον|να πεθάνω|δεν θέλω να ζω|suicid|kill myself|want to die|end my life|self[- ]?harm/i.test(v);

/* ---------- 4. PERSISTENCE & BREAKS ---------- */
const _goSession=goSession;
goSession=function(tech,topic,pppId){_goSession(tech,topic,pppId);if(S)S.t0=Date.now()};
const _afterRate=afterRate;
afterRate=function(v){
 _afterRate(v);
 const H=S.history;const br=S.tech==="breath";const card=app.querySelector(".card");if(!card)return;
 const stuck=H.length>=3&&H.slice(-3).every(h=>br?h.after<=h.before:h.after>=h.before);
 if(stuck&&!(br?v>=10:v===0)){
  card.insertAdjacentHTML("beforeend",`<div class="warn" style="margin-top:12px">🧭 <b>${L("Τρεις γύροι χωρίς αλλαγή.","Three rounds without change.")}</b> ${L("Ο Craig έλεγε: όταν «δεν δουλεύει», συνήθως δεν είμαστε αρκετά συγκεκριμένοι ή υπάρχει μια άλλη όψη από κάτω.","Craig used to say: when it \"doesn't work\", we're usually not specific enough, or another aspect is underneath.")}</div>
  <button class="big" id="pTab">🪑 ${L("Μήπως είναι τραπέζι; Βρες τα πόδια","Is it a tabletop? Find the legs")}</button>
  <button class="big ghost" id="pDet">🕵️ ${L("Ερωτήσεις ντετέκτιβ","Detective questions")}</button>
  <button class="big ghost" id="pTear">🕊 ${L("Πιο απαλά: Χωρίς Δάκρυα","Gentler: Tearless Trauma")}</button>`);
  $("#pTab").onclick=()=>{if(S.legRef){const id=S.legRef.id;finish(false);tablePage(id);return}const top=S.topic;const A=TB();let tb=A.find(x=>x.top===top);if(!tb){tb={id:Date.now().toString(36),top,sud0:S.sud0,sud:v,legs:[],created:Date.now()};A.unshift(tb);saveTB(A)}finish(false);tablePage(tb.id)};
  $("#pDet").onclick=()=>{finish(false);techPage("detective")};
  $("#pTear").onclick=()=>{const tp=S.topic;finish(false);goSession("tearless",tp)};
 }
 const mins=(Date.now()-(S.t0||Date.now()))/60000;
 if((mins>25||H.length>=8)&&!S.breakShown){S.breakShown=true;card.insertAdjacentHTML("beforeend",`<div class="tip">☕ ${L("Δουλεύεις αρκετή ώρα. Ένα σύντομο διάλειμμα, λίγο νερό και λίγη κίνηση βοηθούν. Μπορείς να συνεχίσεις μετά — ή αύριο.","You've been working a while. A short break, some water and a little movement help. You can continue afterwards — or tomorrow.")}</div>`)}
};
const _finish=finish;
finish=function(complete){
 const leg=S&&S.legRef,last=S?S.sud:null,tp=S?S.topic:"";
 _finish(complete);
 if(leg){const A=TB();const tb=A.find(x=>x.id===leg.id);if(tb&&tb.legs[leg.i]){if(last===0)tb.legs[leg.i].done=true;tb.legs[leg.i].sud=last;saveTB(A)}
  const c=app.querySelector(".card");if(c&&tb){c.insertAdjacentHTML("beforeend",`<button class="big acc" id="backTb">🪑 ${L("Πίσω στο τραπέζι","Back to the table")}: ${esc(tb.top)}</button>`);$("#backTb").onclick=()=>tablePage(tb.id)}}
 // PPP re-test bookkeeping: add to PPP if specific & not done
 if(complete===false&&last>0&&tp&&!leg){const c=app.querySelector(".card");if(c){c.insertAdjacentHTML("beforeend",`<button class="big ghost" id="toPpp">🌿 ${L("Βάλε το στη λίστα Γαλήνης για αύριο","Add it to the Peace list for tomorrow")}</button>`);$("#toPpp").onclick=e=>{const Lp=LS.get("eft_ppp",[]);if(!Lp.some(x=>x.t===tp))Lp.push({id:Date.now().toString(36),t:tp,sud:last,added:Date.now()});LS.set("eft_ppp",Lp);e.target.textContent="✅"}}}
};

/* ---------- 5. HOME: simple first, today's peace, everything else folded ---------- */
function todayHTML(){
 const Lp=LS.get("eft_ppp",[]);const today=dayKey(Date.now());
 const doneToday=Lp.filter(x=>x.done&&dayKey(x.done)===today).length;
 const open=Lp.filter(x=>!x.done).sort((a,b)=>(b.sud??5)-(a.sud??5)).slice(0,3);
 const retest=Lp.filter(x=>x.done&&Date.now()-x.done>7*864e5&&(!x.retest||Date.now()-x.retest>30*864e5)).slice(0,2);
 return `<div class="card today"><h2>🌿 ${L("Η σημερινή σου Γαλήνη","Today's Personal Peace")}</h2>
 <p class="muted">${L(`Στόχος: 1–3 γεγονότα σήμερα. Ολοκληρώθηκαν: <b>${doneToday}</b>.`,`Goal: 1–3 events today. Completed: <b>${doneToday}</b>.`)}</p>
 ${open.length?open.map(x=>`<div class="jitem"><b>${esc(x.t)}</b> <span class="tag">SUD ${x.sud??"?"}</span><div class="row" style="margin-top:6px"><button data-td="${x.id}">👆 ${L("Χτύπα τώρα","Tap now")}</button></div></div>`).join("")
  :`<p>${L("Η λίστα σου είναι άδεια. Γράψε 3 γεγονότα που ακόμα σε ενοχλούν όταν τα θυμάσαι:","Your list is empty. Write 3 events that still bother you when you remember them:")}</p><div class="row"><input type="text" id="qa" placeholder="${L("π.χ. «Ο καβγάς στον γάμο της αδερφής μου»","e.g. \"The fight at my sister's wedding\"")}" style="flex:3"><button id="qaA" style="flex:1">＋</button></div>`}
 ${retest.length?`<h3>🧪 ${L("Ώρα για τεστ","Time to re-test")}</h3><p class="muted">${L("Αυτά έφτασαν στο 0 πριν από μία εβδομάδα και πάνω. Σε ενοχλούν ακόμα;","These reached 0 over a week ago. Do they still bother you?")}</p>${retest.map(x=>`<div class="jitem"><b>${esc(x.t)}</b><div class="row" style="margin-top:6px"><button class="ok" data-rok="${x.id}">✅ ${L("Τίποτα","Nothing")}</button><button class="ghost" data-rno="${x.id}">⚡ ${L("Κάτι υπάρχει","Something's there")}</button></div></div>`).join("")}`:""}</div>`;
}
function bindToday(){
 document.querySelectorAll("[data-td]").forEach(b=>b.onclick=()=>{const it=LS.get("eft_ppp",[]).find(x=>x.id===b.dataset.td);goSession("ppp",it.t,it.id)});
 const qa=$("#qaA");if(qa)qa.onclick=()=>{const v=$("#qa").value.trim();if(!v)return;const Lp=LS.get("eft_ppp",[]);Lp.push({id:Date.now().toString(36),t:v,sud:null,added:Date.now()});LS.set("eft_ppp",Lp);homePage()};
 document.querySelectorAll("[data-rok]").forEach(b=>b.onclick=()=>{const Lp=LS.get("eft_ppp",[]);const it=Lp.find(x=>x.id===b.dataset.rok);it.retest=Date.now();LS.set("eft_ppp",Lp);homePage()});
 document.querySelectorAll("[data-rno]").forEach(b=>b.onclick=()=>{const Lp=LS.get("eft_ppp",[]);const it=Lp.find(x=>x.id===b.dataset.rno);it.done=0;it.retest=Date.now();LS.set("eft_ppp",Lp);goSession("ppp",it.t,it.id)});
}
const _home=homePage;
homePage=function(){
 _home();
 const cards=[...app.querySelectorAll(":scope > .card")];
 const main=cards[0];if(!main)return;main.classList.add("homeMain");
 // re-order main buttons: 3 big actions first, the rest folded
 const h1=$("#h1"),h2=$("#h2"),h3=$("#h3"),h4=$("#h4"),h5=$("#h5"),h6=$("#h6");
 const intro=main.querySelector("p");
 if(intro){const d=document.createElement("details");d.className="more";d.innerHTML=`<summary>${L("Τι είναι το EFT;","What is EFT?")}</summary>`;intro.replaceWith(d);d.appendChild(intro)}
 if(h2){h2.className="big acc";h2.innerHTML="⚡ "+L("Γρήγορη ηρεμία — 2 λεπτά","Quick calm — 2 minutes")}
 if(h1){h1.className="big";h1.innerHTML="👆 "+L("Δούλεψε κάτι συγκεκριμένο","Work on something specific")}
 if(h2&&h1)h2.after(h1);
 const more=document.createElement("details");more.className="more";more.innerHTML=`<summary>🧰 ${L("Περισσότερα εργαλεία","More tools")}</summary>`;
 const tbB=document.createElement("button");tbB.className="big ghost";tbB.id="h7";tbB.innerHTML="🪑 "+L("Τραπέζι & Πόδια (γενικά θέματα)","Tabletop & Legs (global issues)");tbB.onclick=tablesPage;
 [h5,h6,h4,tbB,h3].forEach(b=>b&&more.appendChild(b));
 main.appendChild(more);
 main.insertAdjacentHTML("afterend",todayHTML());bindToday();
 // fold "how it works", settings and important into sections
 const rest=[...app.querySelectorAll(":scope > .card")].filter(c=>c!==main&&!c.classList.contains("today"));
 const names=[L("📘 Πώς δουλεύει","📘 How it works"),L("⚙️ Ρυθμίσεις","⚙️ Settings"),L("⚠️ Σημαντικό & Νομικά","⚠️ Important & Legal")];
 rest.forEach((c,i)=>{const d=document.createElement("details");d.className="sect";if(i===2)d.open=false;const h=c.querySelector("h2");if(h)h.remove();d.innerHTML=`<summary>${names[i]||""}</summary>`;c.replaceWith(d);c.style.border="0";c.style.padding="6px 0 0";c.style.margin="0";d.appendChild(c)});
 // settings additions: big text, reminder, backup
 const setC=[...app.querySelectorAll("details.sect .card")].find(c=>c.querySelector("#dur"));
 if(setC){setC.insertAdjacentHTML("beforeend",`<div class="row" style="margin-top:10px"><button class="${SET.big?"":"ghost"}" id="bigT">🔠 ${L("Μεγάλα γράμματα","Large text")} ${SET.big?"ON":"OFF"}</button></div>
  <h3>⏰ ${L("Καθημερινή υπενθύμιση","Daily reminder")}</h3><p class="muted">${L("Προσθέτει στο ημερολόγιο του κινητού μια καθημερινή υπενθύμιση για τη Γαλήνη σου.","Adds a daily reminder for your Personal Peace to your phone's calendar.")}</p>
  <div class="row"><input type="time" id="remT" value="${SET.remT||"21:00"}" style="flex:1;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);font:inherit"><button id="remB" style="flex:2">📅 ${L("Πρόσθεσε στο ημερολόγιο","Add to calendar")}</button></div>
  <h3>💾 ${L("Αντίγραφο ασφαλείας","Backup")}</h3><p class="muted">${L("Τα δεδομένα σου υπάρχουν μόνο σε αυτό το κινητό. Κράτα ένα αντίγραφο (χωρίς τις ηχογραφήσεις) για να μη χαθούν αν αλλάξεις συσκευή.","Your data exists only on this phone. Keep a copy (without recordings) so nothing is lost if you change device.")}</p>
  <div class="row"><button class="ghost" id="bkE">⬇️ ${L("Εξαγωγή","Export")}</button><label class="ghost" style="flex:1;margin:0;text-align:center;border:1px solid var(--line);border-radius:10px;padding:11px;color:var(--pri);cursor:pointer">⬆️ ${L("Επαναφορά","Restore")}<input type="file" id="bkI" accept=".json,application/json" hidden></label></div><div id="bkM" class="muted"></div>`);
  $("#bigT").onclick=()=>{SET.big=!SET.big;saveSet();document.body.classList.toggle("big",!!SET.big);homePage()};
  $("#remB").onclick=()=>{const tv=$("#remT").value||"21:00";SET.remT=tv;saveSet();const [hh,mm]=tv.split(":");const d=new Date();const pad=n=>String(n).padStart(2,"0");
   const dt=`${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}T${hh}${mm}00`;const url=location.href.split("#")[0];
   const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//George Barbaris//EFT//EL","BEGIN:VEVENT","UID:eft-daily-"+Date.now()+"@eft","DTSTAMP:"+dt,"DTSTART:"+dt,"DURATION:PT10M","RRULE:FREQ=DAILY","SUMMARY:"+L("🌿 EFT — η σημερινή Γαλήνη","🌿 EFT — today's Personal Peace"),"DESCRIPTION:"+L("1–3 γεγονότα από τη λίστα σου. ","1–3 events from your list. ")+url,"URL:"+url,"BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:EFT","TRIGGER:PT0M","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
   dl(new Blob([ics],{type:"text/calendar"}),"EFT-reminder.ics");$("#bkM").textContent="";};
  $("#bkE").onclick=()=>{const s2=Object.assign({},SET);const data={app:"eft",v:1,at:Date.now(),set:s2,journal:LS.get("eft_journal",[]),ppp:LS.get("eft_ppp",[]),tables:TB()};
   dl(new Blob([JSON.stringify(data)],{type:"application/json"}),"EFT-backup-"+new Date().toISOString().slice(0,10)+".json");$("#bkM").textContent="✅ "+L("Το αρχείο δημιουργήθηκε.","Backup file created.")};
  $("#bkI").onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(d.app!=="eft")throw 0;
   const mergeBy=(a,b,k)=>{const m=new Map(a.map(x=>[x[k],x]));b.forEach(x=>{if(!m.has(x[k]))m.set(x[k],x)});return [...m.values()]};
   LS.set("eft_journal",mergeBy(LS.get("eft_journal",[]),d.journal||[],"d").sort((a,b)=>b.d-a.d));LS.set("eft_ppp",mergeBy(LS.get("eft_ppp",[]),d.ppp||[],"id"));saveTB(mergeBy(TB(),d.tables||[],"id"));
   $("#bkM").textContent="✅ "+L("Η επαναφορά ολοκληρώθηκε.","Restore complete.")}catch(err){$("#bkM").textContent="⚠️ "+L("Μη έγκυρο αρχείο.","Invalid file.")}};r.readAsText(f)};
 }
};
function dl(blob,name){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}

/* ---------- library + nav ---------- */
TECH.splice(4,0,{id:"tables",ic:"🪑",n:{el:"Τραπέζι & Πόδια (εργαλείο)",en:"Tabletop & Legs (tool)"},tag:{el:"νέο",en:"new"},s:{el:"Για γενικά θέματα: βρες τα συγκεκριμένα γεγονότα και ρίξ' τα ένα-ένα",en:"For global issues: find the specific events and knock them out one by one"},start:()=>tablesPage(),
 b:{el:`<p>Η πιο βασική εικόνα του Craig. Το γενικό θέμα («δεν είμαι αρκετός») είναι το τραπέζι· τα συγκεκριμένα γεγονότα που το έγραψαν είναι τα πόδια. Δεν χτυπάμε το τραπέζι — ρίχνουμε τα πόδια. Όταν πέσουν αρκετά, το τραπέζι πέφτει μόνο του.</p>`,en:`<p>Craig's most fundamental image. The global issue ("I'm not enough") is the tabletop; the specific events that wrote it are the legs. We don't tap on the table — we knock out the legs. When enough fall, the table falls by itself.</p>`}});
const _show=show;
show=function(v){if(v==="home"&&SET.agreed>=LEGAL_VER&&!SET.introDone){intro(0);return}_show(v)};
const _journal=journalPage;
journalPage=function(){_journal();const A=TB();if(!A.length)return;const cards=app.querySelectorAll(":scope > .card");const host=cards[1]||cards[0];
 host.insertAdjacentHTML("beforebegin",`<div class="card"><h2>🪑 ${L("Τα τραπέζια σου","Your tables")}</h2>${A.map(tb=>`<div class="jitem" data-tbo="${tb.id}" style="cursor:pointer"><b>${esc(tb.top)}</b><br><small class="muted">${tb.legs.filter(l=>l.done).length}/${tb.legs.length} ${L("πόδια έπεσαν","legs down")} · SUD ${tb.sud0??"?"} → ${tb.sud??"?"}</small></div>`).join("")}</div>`);
 document.querySelectorAll("[data-tbo]").forEach(e=>e.onclick=()=>tablePage(e.dataset.tbo))};
show(CUR==="tables"?"home":CUR);
})();
