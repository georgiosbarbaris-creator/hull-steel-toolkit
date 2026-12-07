"use strict";
/* ============ COACH ENGINE ============
 A technique = {id, ic, n:{el,en}, by, min, when:{el,en}, caution?, steps:[...] , onEnd?(v)}
 Step fields:
  s: v=>string        what the guide says
  id: label           target for "again"
  secs: n             timed (eyes closed); starts after the voice finishes, then auto-continues
  inp: key, ph:()=>str, multi, opt (optional), chk:(val)=>warning|null
  rate: key           0-10
  pick: key, opts:()=>[[val,label],...]
  kind: "anchor"|"swish"|"studio"|"cinema"|"breath"|"pos"
  when: v=>bool       skip step if false
  again: {if:v=>bool, to:"label", max:n, s:v=>string}
*/
let S=null,TIMER=null,ANIM=null;
function stopRun(){hush();clearInterval(TIMER);TIMER=null;clearTimeout(ANIM);ANIM=null;if(window.BREATH){clearInterval(window.BREATH);window.BREATH=null}}
function fill(str){return str}
function startTech(id,preset){stopRun();const T=TECH[id];if(!T)return;S={id,T,v:Object.assign({},preset||{}),i:0,hist:[],loops:{},t0:Date.now()};setNav("tech");introPage()}
function introPage(){const T=S.T;window.scrollTo(0,0);
 app.innerHTML=`<div class="card"><h2>${T.ic} ${tx(T.n)}</h2><p class="muted">${esc(T.by)} · ~${T.min}′</p>
 <p>${tx(T.intro)}</p>${T.caution?`<div class="warn">${tx(T.caution)}</div>`:""}${evCard(T.id)}
 ${T.id==="phobia"?`<div class="card" style="background:var(--soft)"><b>🛡️ ${t("Έλεγχος ασφάλειας","Safety check")}</b>
 <label class="chk"><input type="checkbox" class="sc"><span>${t("Είναι ένας απλός φόβος (π.χ. ασανσέρ, σκύλοι, ύψη) και όταν τον φαντάζομαι είναι έως 6/10.","It's a simple fear (e.g. lifts, dogs, heights) and when I imagine it, it's 6/10 or less.")}</span></label>
 <label class="chk"><input type="checkbox" class="sc"><span>${t("Δεν συνδέεται με κακοποίηση, βία ή σοβαρό τραύμα.","It isn't linked to abuse, violence or serious trauma.")}</span></label>
 <label class="chk"><input type="checkbox" class="sc"><span>${t("Δεν έχω επεισόδια αποσύνδεσης (να νιώθω ότι «φεύγω» ή ότι τίποτα δεν είναι αληθινό).","I don't have dissociation episodes (feeling I 'drift off' or nothing is real).")}</span></label>
 <p class="muted">${t("Αν κάποιο δεν ισχύει, ο Κινηματογράφος είναι καλύτερα να γίνει με εκπαιδευμένο επαγγελματία. Δοκίμασε στο μεταξύ το «Μίκρυνε την Ανάμνηση» ή την «Αλλαγή Κατάστασης».","If any of these isn't true, the Cinema is better done with a trained professional. Meanwhile, try 'Shrink the Memory' or 'State Change'.")}</p></div>`:""}
 <div class="tip">${t("Βρες ένα ήσυχο σημείο. Ο οδηγός μιλάει (αν η φωνή είναι ON) και περιμένει εσένα. Στα βήματα με ⏳ κλείνεις τα μάτια, ακούς, και η εφαρμογή συνεχίζει μόνη της με ένα απαλό καμπανάκι.","Find a quiet place. The guide speaks (if voice is ON) and waits for you. On ⏳ steps you close your eyes and listen; the app continues by itself with a soft chime.")}</div>
 <button class="big acc" id="go">▶ ${t("Ξεκίνα","Begin")}</button><button class="big ghost" id="bk">← ${t("Πίσω","Back")}</button></div>`;
 $("#go").onclick=()=>{S.i=0;step()};$("#bk").onclick=()=>show("tech");
 const sc=[...document.querySelectorAll(".sc")];if(sc.length){const u=()=>$("#go").disabled=!sc.every(x=>x.checked);sc.forEach(x=>x.onchange=u);u()}}
function groundPage(){stopRun();const back=S;window.scrollTo(0,0);
 app.innerHTML=`<div class="card coach"><div class="orb"></div><h2>🌿 ${t("Σταματάμε εδώ. Είσαι ασφαλής.","We stop here. You are safe.")}</h2>
 <div class="say">${esc(t("Άνοιξε τα μάτια. Πάτα και τα δύο πόδια στο πάτωμα. Κοίτα γύρω σου και βρες:\n👀 5 πράγματα που βλέπεις\n✋ 4 που αγγίζεις\n👂 3 που ακούς\n👃 2 που μυρίζεις\n👅 1 που γεύεσαι\nΜετά ανάπνευσε αργά: εισπνοή 4, εκπνοή 6.","Open your eyes. Press both feet into the floor. Look around and find:\n👀 5 things you see\n✋ 4 you can touch\n👂 3 you hear\n👃 2 you smell\n👅 1 you taste\nThen breathe slowly: in for 4, out for 6."))}</div>
 <div class="tip">${t("Αν το συναίσθημα μένει έντονο, μίλησε με κάποιον που εμπιστεύεσαι. Αυτή η τεχνική ίσως θέλει επαγγελματία δίπλα σου, και αυτό είναι απολύτως εντάξει.","If the feeling stays strong, talk to someone you trust. This technique may need a professional beside you, and that's completely OK.")}</div>
 ${EN()?CRISIS.en:CRISIS.el}<button class="big acc" id="gb">🌬️ ${t("Ανάσες 1 λεπτό","1-minute breathing")}</button><button class="big ghost" id="gh">🏠 ${ui("nHome")}</button></div>`;
 say(t("Σταματάμε εδώ. Είσαι ασφαλής. Άνοιξε τα μάτια και πάτα τα πόδια στο πάτωμα. Βρες πέντε πράγματα που βλέπεις.","We stop here. You are safe. Open your eyes and press your feet into the floor. Find five things you can see."));
 $("#gb").onclick=()=>{S={id:"calm",T:{id:"calm",ic:"🌿",n:{el:"Ηρεμία",en:"Calm"},steps:[{kind:"breath",secs:60,s:()=>t("Ακολούθησε τον κύκλο. Εισπνοή 4, εκπνοή 6.","Follow the circle. In for 4, out for 6.")}]},v:{},i:0,hist:[],loops:{},t0:Date.now()};step()};
 $("#gh").onclick=()=>{S=null;show("home")}}
const curSteps=()=>S.T.steps;
function txt(st){try{return st.s?st.s(S.v):""}catch(e){return ""}}
function next(){const st=curSteps()[S.i];
 if(st&&st.again){const a=st.again,n=S.loops[a.to]||0;if(a.if(S.v)&&n<(a.max||1)){S.loops[a.to]=n+1;const j=curSteps().findIndex(x=>x.id===a.to);if(j>=0){S.hist.push(S.i);S.i=j;S.againMsg=a.s?a.s(S.v):"";step();return}}}
 S.hist.push(S.i);S.i++;S.againMsg="";step()}
function back(){if(!S.hist.length){introPage();return}S.i=S.hist.pop();S.againMsg="";step()}
function step(){stopRun();const steps=curSteps();
 while(S.i<steps.length&&steps[S.i].when&&!steps[S.i].when(S.v))S.i++;
 if(S.i>=steps.length){finish();return}
 const st=steps[S.i],say_=txt(st);window.scrollTo(0,0);
 const pct=Math.round(S.i/steps.length*100);
 let body="";
 if(st.inp){const val=S.v[st.inp]||"";const ph=st.ph?st.ph():"";body=st.multi?`<textarea id="in" placeholder="${esc(ph)}">${esc(val)}</textarea>`:`<input type="text" id="in" value="${esc(val)}" placeholder="${esc(ph)}">`;body+=`<div id="chkMsg"></div>`}
 if(st.rate)body=sudPicker("rt",S.v[st.rate]??null)+`<div class="row muted" style="justify-content:space-between;margin-top:4px"><span>0 = ${t("καθόλου","none")}</span><span>10 = ${t("μέγιστο","max")}</span></div>`;
 if(st.pick)body=`<div class="chips" id="pk">${st.opts().map(([k,l])=>`<button class="chip${S.v[st.pick]===k?" on":""}" data-k="${esc(k)}">${esc(l)}</button>`).join("")}</div>`;
 if(st.secs&&!st.kind)body=`<div class="cd" id="cd">${st.secs}</div><div class="eyes">⏳ ${t("Κλείσε τα μάτια αν θέλεις· θα ακούσεις καμπανάκι","Close your eyes if you like; you'll hear a chime")}</div><div class="prog"><i id="cdb" style="width:0"></i></div>`;
 if(st.kind)body=`<div id="special"></div>`;
 app.innerHTML=`<div class="card coach">
 <div class="row" style="justify-content:space-between"><b style="font-size:14px">${S.T.ic} ${tx(S.T.n)}</b><button class="ghost" id="x" style="padding:6px 10px;flex:0">✕</button></div>
 <div class="prog"><i style="width:${pct}%"></i></div>
 <div class="orb"${st.kind==="breath"?' id="borb"':""}></div>
 ${S.againMsg?`<div class="tip">${esc(S.againMsg)}</div>`:""}
 <div class="say">${esc(say_)}</div>${body}
 <div class="row" style="margin-top:12px"><button class="ghost" id="bk" style="flex:0 0 auto">◀</button><button class="ghost" id="rp" style="flex:0 0 auto">🔁</button><button class="acc" id="nx">${st.secs&&!st.kind?t("⏭ Συνέχεια","⏭ Continue"):t("Συνέχεια ▶","Continue ▶")}</button></div>
 <button class="ghost" id="nok" style="margin-top:14px;font-size:13.5px;padding:7px 12px">🛑 ${t("Σταμάτα, δεν είμαι καλά","Stop, I'm not OK")}</button></div>`;
 $("#x").onclick=()=>{if($("#x").dataset.c!=="1"){$("#x").dataset.c="1";$("#x").textContent=t("Έξοδος;","Exit?");return}stopRun();S=null;show("tech")};
 $("#bk").onclick=back;$("#nok").onclick=groundPage;
 const speak=(cb)=>{say((S.againMsg?S.againMsg+". ":"")+say_,cb)};
 $("#rp").onclick=()=>speak();
 const nx=$("#nx");
 if(st.inp){const inp=$("#in");if(!st.opt)nx.disabled=!inp.value.trim();inp.oninput=()=>{if(!st.opt)nx.disabled=!inp.value.trim();$("#chkMsg").innerHTML=""};
  nx.onclick=()=>{const val=inp.value.trim();if(isCrisis(val)){crisisCard(()=>step());return}
   if(st.chk&&!inp.dataset.warned){const w=st.chk(val);if(w){inp.dataset.warned="1";$("#chkMsg").innerHTML=`<div class="tip">💡 ${esc(w)}</div>`;say(w);return}}
   S.v[st.inp]=val||(st.opt?"":val);next()}}
 else if(st.rate){nx.disabled=S.v[st.rate]==null;bindSud("rt",n=>{S.v[st.rate]=n;nx.disabled=false});nx.onclick=next}
 else if(st.pick){nx.disabled=S.v[st.pick]==null;document.querySelectorAll("#pk .chip").forEach(b=>b.onclick=()=>{document.querySelectorAll("#pk .chip").forEach(x=>x.classList.remove("on"));b.classList.add("on");S.v[st.pick]=b.dataset.k;nx.disabled=false});nx.onclick=next}
 else nx.onclick=next;
 if(st.kind){SPECIAL[st.kind](st,nx,speak);return}
 if(st.secs){let left=st.secs,started=false;const go=()=>{if(started)return;started=true;TIMER=setInterval(()=>{left--;const c=$("#cd"),b=$("#cdb");if(!c){clearInterval(TIMER);return}c.textContent=Math.max(left,0);b.style.width=((st.secs-left)/st.secs*100)+"%";if(left<=0){clearInterval(TIMER);chime();setTimeout(()=>{if($("#cd"))next()},900)}},1000)};
  nx.onclick=next;if(SET.voice&&"speechSynthesis"in window){speak(go);setTimeout(()=>{if(!started&&!speechSynthesis.speaking)go()},2500+say_.length*85)}else go();return}
 speak();
 if(st.inp)setTimeout(()=>{const i=$("#in");if(i&&!("ontouchstart"in window))i.focus()},50);
}
function finish(){stopRun();const T=S.T,v=S.v;
 const dur=Math.round((Date.now()-S.t0)/60000);
 const e={d:Date.now(),id:T.id,topic:v.topic||v.res||v.goal||"",b:v.b??null,a:v.a??null,min:dur,v:Object.assign({},v)};delete e.v.photo;
 const J=LS.get("nlp_journal",[]);J.unshift(e);LS.set("nlp_journal",J.slice(0,400));
 let extra="";try{extra=T.onEnd?T.onEnd(v)||"":""}catch(err){}
 const delta=(v.b!=null&&v.a!=null)?`<div class="center"><span class="muted">${t("πριν","before")}</span> <span class="big-num" style="color:var(--muted)">${v.b}</span> → <span class="big-num">${v.a}</span></div>`:(v.a!=null?`<div class="center"><span class="big-num">${v.a}</span><span class="muted">/10</span></div>`:"");
 let msg="";if(v.b!=null&&v.a!=null){const up=T.higher;const better=up?v.a>v.b:v.a<v.b;msg=better?t("Ωραία αλλαγή. Ο εγκέφαλος μαθαίνει γρήγορα· επανάλαβε την τεχνική τις επόμενες μέρες για να «κλειδώσει».","Nice shift. The brain learns fast; repeat the technique over the next days to lock it in."):t("Δεν άλλαξε πολύ ακόμα, και αυτό είναι πληροφορία. Δοκίμασε την πρόταση παρακάτω ή μια άλλη τεχνική. Αν κάτι μένει βαρύ, μίλησε με έναν επαγγελματία.","Not much change yet, and that's information too. Try the suggestion below or another technique. If something stays heavy, talk to a professional.")}
 if(!T.higher&&v.b!=null&&v.a!=null&&(v.a>=v.b+3||v.a>=8))msg=t("Η ένταση ανέβηκε αντί να πέσει. Κάνε τώρα 1 λεπτό ανάσες ή τη «γείωση» (🛑), και μην επαναλάβεις μόνος/η σου αυτή την τεχνική για αυτό το θέμα. Μίλησέ το με έναν επαγγελματία.","Intensity went up instead of down. Do a minute of breathing or grounding (🛑) now, and don't repeat this technique alone for this issue. Talk it over with a professional.")+`<br><button class="big acc" id="grd">🌿 ${t("Γείωση τώρα","Ground now")}</button>`;
 const nexts=(T.next||[]).filter(k=>TECH[k]).map(k=>`<button class="ghost big" data-n="${k}">${TECH[k].ic} ${tx(TECH[k].n)}</button>`).join("");
 app.innerHTML=`<div class="card coach"><div class="orb"></div><h2>✨ ${t("Ολοκληρώθηκε","Complete")}</h2>${delta}<p>${msg}</p>${extra}
 <p class="muted">${t("Αποθηκεύτηκε στο Ημερολόγιο.","Saved to your Journal.")}</p>
 ${nexts?`<h3>${t("Επόμενο βήμα που ταιριάζει","A good next step")}</h3>${nexts}`:""}
 <button class="big acc" id="hm">🏠 ${ui("nHome")}</button></div>`;
 chime();say(t("Ολοκληρώθηκε. Μπράβο σου.","Complete. Well done."));
 $("#hm").onclick=()=>show("home");const gd=$("#grd");if(gd)gd.onclick=()=>{S={T:{}};groundPage()};document.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>startTech(b.dataset.n,{topic:v.topic}));S=null}

/* ============ SPECIAL STEPS ============ */
const SPECIAL={};
/* breath: 4 in, 6 out */
SPECIAL.breath=(st,nx,speak)=>{const box=$("#special");let left=st.secs||40;
 box.innerHTML=`<div class="cd" id="bl">…</div><div class="muted" id="bc">${left}″</div>`;const o=$("#borb");o.style.animation="none";o.style.transition="transform 4s ease-in-out";
 let ph=0,tt=0;const tickB=()=>{const L=$("#bl");if(!L){clearInterval(window.BREATH);return}
  if(tt%10===0){ph=0;L.textContent=t("Εισπνοή…","Breathe in…");o.style.transition="transform 4s ease-in-out";o.style.transform="scale(1.12)";tone(392,.5,.05)}
  if(tt%10===4){ph=1;L.textContent=t("Εκπνοή…","Breathe out…");o.style.transition="transform 6s ease-in-out";o.style.transform="scale(.8)";tone(294,.5,.05)}
  tt++;left--;$("#bc").textContent=Math.max(left,0)+"″";if(left<=0){clearInterval(window.BREATH);window.BREATH=null;chime();setTimeout(()=>{if($("#bl"))next()},900)}};
 nx.onclick=next;speak(()=>{tickB();window.BREATH=setInterval(tickB,1000)});if(!SET.voice){tickB();window.BREATH=setInterval(tickB,1000)}};

/* anchor: press & hold at the peak, several rounds */
SPECIAL.anchor=(st,nx,speak)=>{const box=$("#special");const key=st.key||"rounds";S.v[key]=S.v[key]||0;const need=st.min||3;
 const lbl=st.label?st.label(S.v):t("Κράτα","Hold");
 box.innerHTML=`<div class="hold" id="hb"><span style="font-size:30px">⚓</span><span>${esc(lbl)}</span></div>
 <div class="meter"><i id="mt"></i></div><p class="center" id="am"><b>${t("Γύροι","Rounds")}: <span id="rn">${S.v[key]}</span>/${need}</b></p><div id="brk"></div>`;
 nx.disabled=S.v[key]<need;nx.onclick=next;
 const hb=$("#hb");let tStart=0,raf=0;
 const loop=()=>{const s=(Date.now()-tStart)/1000;const lvl=Math.min(100,s<4?s/4*100:100-(s-4)*12);$("#mt").style.width=Math.max(lvl,5)+"%";raf=requestAnimationFrame(loop)};
 const down=e=>{e.preventDefault();if(tStart)return;hush();tStart=Date.now();hb.classList.add("on");tone(523,.25,.05);if(navigator.vibrate)navigator.vibrate(25);loop()};
 const up=e=>{e.preventDefault();if(!tStart)return;cancelAnimationFrame(raf);const s=(Date.now()-tStart)/1000;tStart=0;hb.classList.remove("on");$("#mt").style.width="0";
  if(s<1.5){$("#brk").innerHTML=`<div class="tip">${t("Λίγο σύντομο. Κράτα 3–10 δευτερόλεπτα, όσο το συναίσθημα ανεβαίνει, και άφησε λίγο πριν την κορυφή.","A bit short. Hold for 3–10 seconds while the feeling rises, release just before the peak.")}</div>`;return}
  if(s>15){$("#brk").innerHTML=`<div class="tip">${t("Λίγο μεγάλο. Άφησε μόλις το συναίσθημα αρχίσει να πέφτει, ώστε η άγκυρα να «δέσει» μόνο με την κορυφή.","A bit long. Release as soon as the feeling starts to fade, so the anchor links only to the peak.")}</div>`;return}
  S.v[key]++;$("#rn").textContent=S.v[key];chime();
  const brk=t("Σπάσε την κατάσταση: κοίτα γύρω σου και πες τον αριθμό του τηλεφώνου σου ανάποδα.","Break state: look around and say your phone number backwards.");
  const more=S.v[key]<need?t(" Μετά, ξαναμπές στην ανάμνηση, ή σε μια άλλη με το ίδιο συναίσθημα, και ξανά.", " Then step back into the memory, or another one with the same feeling, and again."):t(" Η άγκυρα σχηματίστηκε. Πάτα Συνέχεια, ή κάνε κι άλλο γύρο για ενίσχυση."," The anchor is set. Tap Continue, or do another round to strengthen it.");
  $("#brk").innerHTML=`<div class="tip">${esc(brk+more)}</div>`;say(brk+more);if(S.v[key]>=need)nx.disabled=false};
 hb.addEventListener("pointerdown",down);hb.addEventListener("pointerup",up);hb.addEventListener("pointerleave",up);hb.addEventListener("pointercancel",up);
 speak()};

/* swish */
SPECIAL.swish=(st,nx,speak)=>{const box=$("#special");S.v.reps=S.v.reps||0;const need=5;
 box.innerHTML=`<div class="stage" id="stg"><div class="pic" id="pA" style="width:92%;height:88%;background:linear-gradient(135deg,#c0392b,#e67e22);color:#fff;font-size:18px">${esc(S.v.cue||"")}</div>
 <div class="pic" id="pB" style="left:16%;top:82%;width:60px;height:40px;background:#223;color:#889;font-size:8px;overflow:hidden">${esc(S.v.self||"")}</div></div>
 <p class="center"><b>Swish: <span id="sr">${S.v.reps}</span>/${need}</b></p>
 <div class="row"><button class="acc" id="sw">⚡ Swish!</button><button class="ghost" id="sw5">×5 ${t("αυτόματα","auto")}</button></div>`;
 nx.disabled=S.v.reps<need;nx.onclick=next;
 const A=$("#pA"),B=$("#pB");
 const reset=()=>{A.style.cssText="width:92%;height:88%;background:linear-gradient(135deg,#c0392b,#e67e22);color:#fff;font-size:18px;opacity:1;filter:none;transition:none";B.style.cssText="left:16%;top:82%;width:60px;height:40px;background:#223;color:#889;font-size:8px;opacity:.8;transition:none"};
 let busy=false;
 const one=(cb,sp)=>{if(busy)return;busy=true;hush();reset();sp=sp||1;
  ANIM=setTimeout(()=>{whoosh();A.style.transition=`all ${.5*sp}s ease-in`;B.style.transition=`all ${.5*sp}s ease-out`;
   A.style.width="40px";A.style.height="26px";A.style.opacity=".15";A.style.filter="grayscale(1) brightness(.4)";A.style.left="84%";A.style.top="14%";
   B.style.left="50%";B.style.top="50%";B.style.width="92%";B.style.height="88%";B.style.background="linear-gradient(135deg,#f6d365,#4b3fa8)";B.style.color="#fff";B.style.fontSize="20px";B.style.opacity="1";
   ANIM=setTimeout(()=>{A.style.opacity="0";ANIM=setTimeout(()=>{B.style.transition="opacity .4s";B.style.opacity="0";ANIM=setTimeout(()=>{S.v.reps++;const r=$("#sr");if(r)r.textContent=S.v.reps;if(S.v.reps>=need)nx.disabled=false;reset();busy=false;if(cb)cb()},450*sp)},900*sp)},500*sp)},350)};
 $("#sw").onclick=()=>one();
 $("#sw5").onclick=()=>{let k=0;const run=()=>{if(!$("#stg")||k>=5)return;k++;one(()=>setTimeout(run,300),Math.max(.55,1-k*.09))};run()};
 speak()};

/* submodality studio */
SPECIAL.studio=(st,nx,speak)=>{const box=$("#special");
 const st0=S.v.studio||{size:100,dist:0,bright:100,sat:100,blur:0,frame:false,bw:false,move:false};S.v.studio=st0;
 box.innerHTML=`<div class="stage" id="stg" style="background:#0b0b14"><div class="pic" id="pp" style="background:linear-gradient(135deg,#d35400,#8e44ad);color:#fff">${esc(S.v.topic||"")}</div></div>
 <label>📏 ${t("Μέγεθος","Size")}</label><input type="range" id="r_size" min="10" max="100" value="${st0.size}" style="width:100%">
 <label>↔️ ${t("Απόσταση","Distance")}</label><input type="range" id="r_dist" min="0" max="100" value="${st0.dist}" style="width:100%">
 <label>💡 ${t("Φωτεινότητα","Brightness")}</label><input type="range" id="r_bright" min="20" max="140" value="${st0.bright}" style="width:100%">
 <label>🎨 ${t("Χρώμα","Colour")}</label><input type="range" id="r_sat" min="0" max="100" value="${st0.sat}" style="width:100%">
 <label>🌫️ ${t("Θόλωμα","Blur")}</label><input type="range" id="r_blur" min="0" max="10" value="${st0.blur}" style="width:100%">
 <div class="chips"><button class="chip${st0.frame?" on":""}" id="t_frame">🖼️ ${t("Κάδρο","Frame")}</button><button class="chip" id="t_circus">🎪 ${t("Μουσική τσίρκου","Circus music")}</button><button class="chip" id="t_far">🚀 ${t("Στείλ' τη μακριά","Send it far")}</button><button class="chip" id="t_reset">↺</button></div>`;
 const pp=$("#pp");
 const draw=()=>{const s=st0.size/100*(1-st0.dist/115);pp.style.width=Math.max(6,92*s)+"%";pp.style.height=Math.max(5,88*s)+"%";pp.style.fontSize=Math.max(6,18*s)+"px";
  pp.style.filter=`brightness(${st0.bright/100}) saturate(${st0.sat/100}) blur(${st0.blur}px)`;pp.style.border=st0.frame?"6px solid #b8952e":"0";pp.style.boxShadow=st0.frame?"0 0 0 3px #5a4410":"none"};
 ["size","dist","bright","sat","blur"].forEach(k=>{$("#r_"+k).oninput=e=>{st0[k]=+e.target.value;draw()}});
 $("#t_frame").onclick=e=>{st0.frame=!st0.frame;e.target.classList.toggle("on",st0.frame);draw()};
 $("#t_circus").onclick=()=>circus();
 $("#t_far").onclick=()=>{let k=0;const go=()=>{if(!$("#pp")||k>20)return;k++;st0.dist=Math.min(100,st0.dist+4);st0.size=Math.max(10,st0.size-3);st0.sat=Math.max(0,st0.sat-5);st0.bright=Math.max(40,st0.bright-3);["size","dist","sat","bright"].forEach(x=>$("#r_"+x).value=st0[x]);draw();ANIM=setTimeout(go,60)};go()};
 $("#t_reset").onclick=()=>{Object.assign(st0,{size:100,dist:0,bright:100,sat:100,blur:0,frame:false});["size","dist","bright","sat","blur"].forEach(x=>$("#r_"+x).value=st0[x]);draw()};
 draw();nx.onclick=next;speak()};
function circus(){const notes=[523,659,784,1047,784,659,523,587,698,880,698,587,523,659,784,1047];notes.forEach((f,i)=>setTimeout(()=>tone(f,.13,.06),i*95))}

/* cinema (fast phobia / VK dissociation) */
SPECIAL.cinema=(st,nx,speak)=>{const box=$("#special");const mode=st.mode;S.v.rew=S.v.rew||0;const need=st.min||0;
 box.innerHTML=`<div class="stage" id="stg" style="background:#0d0d10">
  <div style="position:absolute;left:8%;right:8%;top:8%;height:52%;background:#ddd;border-radius:4px;overflow:hidden" id="scr"><div id="film" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:700;color:#222;font-size:15px;padding:8px;text-align:center;filter:grayscale(1)">${esc(S.v.safe1||"")}</div><div id="fbar" style="position:absolute;left:0;bottom:0;height:5px;width:0;background:#e0a526"></div></div>
  <div style="position:absolute;left:0;right:0;top:66%;text-align:center;font-size:26px;letter-spacing:6px">💺💺🧍💺💺</div>
  <div style="position:absolute;right:6%;bottom:6%;font-size:12px;color:#aaa;border:1px solid #555;padding:3px 6px;border-radius:4px">🎥 ${t("θάλαμος προβολής","projection booth")} 👤</div></div>
 ${mode==="bw"?`<button class="acc big" id="pl">▶ ${t("Παίξε την ταινία (ασπρόμαυρη)","Play the movie (black & white)")}</button>`:""}
 ${mode==="rew"?`<p class="center"><b>⏪ <span id="rw">${S.v.rew}</span>/${need}</b></p><button class="acc big" id="pl">⏪ ${t("Ανάποδα, γρήγορα, με τσίρκο","Rewind fast, with circus music")}</button>`:""}`;
 nx.disabled=S.v.rew<need&&mode==="rew";nx.onclick=next;
 const film=$("#film"),fb=$("#fbar");
 if(mode==="bw"){$("#pl").onclick=()=>{hush();film.style.filter="grayscale(1)";film.textContent=S.v.safe1;fb.style.transition="none";fb.style.width="0";
   setTimeout(()=>{fb.style.transition="width 14s linear";fb.style.width="100%"},50);
   ANIM=setTimeout(()=>{if(film){film.textContent="…";ANIM=setTimeout(()=>{if(!$("#film"))return;film.textContent=S.v.safe2;film.style.background="#fff";chime()},6500)}},6000)}}
 if(mode==="rew"){$("#pl").onclick=()=>{hush();film.style.filter="none";film.style.background="linear-gradient(90deg,#ff6b6b,#feca57,#48dbfb,#ff9ff3)";film.textContent=S.v.safe2;fb.style.transition="none";fb.style.width="100%";
   setTimeout(()=>{fb.style.transition="width 1.6s linear";fb.style.width="0"},30);circus();
   ANIM=setTimeout(()=>{if(!$("#film"))return;film.textContent=S.v.safe1;film.style.background="#fff";film.style.filter="grayscale(1)";S.v.rew++;$("#rw").textContent=S.v.rew;tone(880,.3,.06);if(S.v.rew>=need)nx.disabled=false;
    $("#stg").classList.add("flash");setTimeout(()=>{const g=$("#stg");if(g)g.classList.remove("flash")},500)},1700)}}
 speak()};

/* perceptual positions picture */
SPECIAL.pos=(st,nx,speak)=>{const p=st.p;const box=$("#special");
 const L=[["🧑",t("1 · Εσύ","1 · You")],["👤",t("2 · Ο άλλος","2 · The other")],["🦉",t("3 · Παρατηρητής","3 · Observer")]];
 box.innerHTML=`<div class="row" style="justify-content:space-around;margin:4px 0 10px">${L.map((x,i)=>`<div class="center" style="opacity:${i+1===p?1:.35};${i+1===p?"transform:scale(1.15)":""}"><div style="font-size:34px">${x[0]}</div><small><b>${x[1]}</b></small></div>`).join("")}</div>
 ${st.inp2?`<textarea id="in2" placeholder="${esc(st.ph?st.ph():"")}">${esc(S.v[st.inp2]||"")}</textarea>`:""}`;
 if(st.inp2){const i=$("#in2");nx.disabled=!i.value.trim();i.oninput=()=>nx.disabled=!i.value.trim();nx.onclick=()=>{if(isCrisis(i.value)){crisisCard(()=>step());return}S.v[st.inp2]=i.value.trim();next()}}else nx.onclick=next;
 speak()};

/* generic reusable steps */
const BREAK=()=>({s:()=>t("Σπάσε την κατάσταση: σήκω, τίναξε τα χέρια, κοίτα γύρω και πες τι ώρα είναι.","Break state: stand up, shake your hands, look around and say what time it is."),secs:7});
const FUTURE=(what)=>({s:v=>t(`Γέφυρα στο μέλλον: σκέψου μια συγκεκριμένη στιγμή τις επόμενες μέρες που θα σου χρειαστεί ${what?what(v).el:"αυτό"}. Πήγαινε εκεί τώρα, και δες, άκου και νιώσε πώς τα πηγαίνεις με τον νέο τρόπο.`,`Future pace: think of a specific moment in the coming days when you'll need ${what?what(v).en:"this"}. Go there now, and see, hear and feel how you handle it the new way.`),secs:20});
