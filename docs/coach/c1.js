"use strict";
/* ============ OVERLANDER COACH · SESSION ENGINE ============
 A program = {id, ic, cat, n:{el,en}, by, min, intro:{el,en}, steps:[...], next:[ids], track?:"wheel"}
 Step fields:
  s: v=>string        what the coach says / asks (one question at a time)
  st: "G · Goal"      stage chip (model stage)
  id: label           target for "again"
  inp: key, ph:()=>str, opt (optional), short (single line)
  rate: key, lo/hi:()=>str    0-10 scale
  pick: key, opts:v=>[[val,label],...], multi:n (choose up to n)
  kind: "wheel"(key,areas:v=>[[k,label]]) | "list"(key,n,ph) | "commit" | "eis" | "secs" | "breath" | "zone"(key)
  secs: n             silent reflection timer
  when: v=>bool       skip if false
  again: {if:v=>bool, to:"label", max:n, s:v=>string}
*/
let S=null,TIMER=null;
function stopRun(){hush();clearInterval(TIMER);TIMER=null;if(window.BREATH){clearInterval(window.BREATH);window.BREATH=null}if(REC){try{REC.stop()}catch(e){}}}
const Q=s=>{s=String(s||"").trim();if(s.length>140)s=s.slice(0,137)+"…";return "«"+s+"»"};
const first=(a)=>Array.isArray(a)?(a.filter(Boolean)[0]||""):(a||"");
function startProg(id,preset){stopRun();const P=PROG[id];if(!P)return;S={id,P,v:Object.assign({},preset||{}),i:0,hist:[],loops:{},t0:Date.now()};setNav("ses");introPage()}
function introPage(){const P=S.P;window.scrollTo(0,0);
 app.innerHTML=`<div class="card"><h2>${P.ic} ${esc(tx(P.n))}</h2><p class="muted">${esc(P.by||"")} · ~${P.min}′</p>
 <p>${tx(P.intro)}</p>${P.caution?`<div class="warn">${tx(P.caution)}</div>`:""}
 <div class="tip">${t("Ο coach κάνει <b>μία ερώτηση τη φορά</b> και περιμένει. Δεν υπάρχουν σωστές απαντήσεις· γράψε ή πες (🎤) ό,τι έρχεται. Με 🔁 ξανακούς την ερώτηση, με 🔊 ακούς τα δικά σου λόγια.","The coach asks <b>one question at a time</b> and waits. There are no right answers; write or say (🎤) whatever comes. 🔁 repeats the question, 🔊 reads your own words back to you.")}</div>
 ${contractLine()}
 <button class="big acc" id="go">▶ ${t("Ξεκίνα","Begin")}</button><button class="big ghost" id="bk">← ${t("Πίσω","Back")}</button></div>`;
 $("#go").onclick=()=>{S.i=0;step()};$("#bk").onclick=()=>show("ses")}
function contractLine(){const c=LS.get("oc_contract",null);if(!c||S.P.id==="contract")return"";return`<p class="muted">🤝 ${t("Η συμφωνία σου:","Your agreement:")} ${esc(Q(c.want))}</p>`}
const curSteps=()=>S.P.steps;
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
 if(st.inp){const val=S.v[st.inp]||"";const ph=st.ph?st.ph(S.v):"";body=st.short?`<input type="text" id="in" value="${esc(val)}" placeholder="${esc(ph)}">`:`<textarea id="in" placeholder="${esc(ph)}">${esc(val)}</textarea>`;
  body+=`<div class="tools"><button id="mic">🎤</button><button id="rb">🔊</button></div><div id="chkMsg"></div>`}
 if(st.rate)body=sudPicker("rt",S.v[st.rate]??null)+`<div class="row muted" style="justify-content:space-between;margin-top:4px"><span>0 = ${st.lo?st.lo():t("καθόλου","not at all")}</span><span>10 = ${st.hi?st.hi():t("απόλυτα","completely")}</span></div>`;
 if(st.pick){const cur=S.v[st.pick];const isOn=k=>st.multi?(cur||[]).includes(k):cur===k;body=`<div class="chips" id="pk">${st.opts(S.v).map(([k,l])=>`<button class="chip${isOn(k)?" on":""}" data-k="${esc(k)}">${esc(l)}</button>`).join("")}</div>${st.multi?`<p class="muted" id="pkc"></p>`:""}`}
 if(st.secs&&!st.kind)body=`<div class="cd" id="cd">${st.secs}</div><div class="muted">⏳ ${t("Σιωπή. Άφησε την απάντηση να έρθει μόνη της.","Silence. Let the answer come by itself.")}</div><div class="prog"><i id="cdb" style="width:0"></i></div>`;
 if(st.kind)body=`<div id="special"></div>`;
 app.innerHTML=`<div class="card coach">
 <div class="row" style="justify-content:space-between"><b style="font-size:14px">${S.P.ic} ${esc(tx(S.P.n))}</b><button class="ghost" id="x" style="padding:6px 10px;flex:0">✕</button></div>
 <div class="prog"><i style="width:${pct}%"></i></div>
 ${HILL_SVG}
 ${st.st?`<div><span class="tag" style="font-size:12px">${esc(typeof st.st==="string"?st.st:tx(st.st))}</span></div>`:""}
 ${S.againMsg?`<div class="tip">${esc(S.againMsg)}</div>`:""}
 <div class="say">${esc(say_)}</div>${body}
 <div class="row" style="margin-top:12px"><button class="ghost" id="bk" style="flex:0 0 auto">◀</button><button class="ghost" id="rp" style="flex:0 0 auto">🔁</button><button class="acc" id="nx">${t("Συνέχεια ▶","Continue ▶")}</button></div>
 <button class="ghost" id="nok" style="margin-top:14px;font-size:13.5px;padding:7px 12px">🛑 ${t("Σταμάτα, δεν είμαι καλά","Stop, I'm not OK")}</button></div>`;
 $("#x").onclick=()=>{if($("#x").dataset.c!=="1"){$("#x").dataset.c="1";$("#x").textContent=t("Έξοδος;","Exit?");return}stopRun();S=null;show("ses")};
 $("#bk").onclick=back;$("#nok").onclick=groundPage;
 const speak=cb=>say((S.againMsg?S.againMsg+". ":"")+say_,cb);
 $("#rp").onclick=()=>speak();
 const nx=$("#nx");
 if(st.inp){const inp=$("#in");const upd=()=>{if(!st.opt)nx.disabled=!inp.value.trim()};upd();inp.oninput=()=>{upd();$("#chkMsg").innerHTML=""};
  $("#mic").onclick=e=>dictate(inp,e.currentTarget);$("#rb").onclick=()=>{if(inp.value.trim())say(inp.value.trim(),null,true)};
  nx.onclick=()=>{const val=inp.value.trim();if(isCrisis(val)){crisisCard(()=>step());return}
   if(st.chk&&!inp.dataset.warned){const w=st.chk(val,S.v);if(w){inp.dataset.warned="1";$("#chkMsg").innerHTML=`<div class="tip">💡 ${esc(w)}</div>`;say(w);return}}
   S.v[st.inp]=val;next()}}
 else if(st.rate){nx.disabled=S.v[st.rate]==null;bindSud("rt",n=>{S.v[st.rate]=n;nx.disabled=false});nx.onclick=next}
 else if(st.pick){const multi=st.multi;const upd=()=>{if(multi){const n=(S.v[st.pick]||[]).length;nx.disabled=n<(st.min||1);$("#pkc").textContent=`${n}/${multi}`}else nx.disabled=S.v[st.pick]==null};
  document.querySelectorAll("#pk .chip").forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(multi){let a=S.v[st.pick]||[];if(a.includes(k))a=a.filter(x=>x!==k);else if(a.length<multi)a=a.concat(k);else{toast(t(`Έως ${multi}`,`Up to ${multi}`));return}S.v[st.pick]=a;b.classList.toggle("on",a.includes(k))}else{document.querySelectorAll("#pk .chip").forEach(x=>x.classList.remove("on"));b.classList.add("on");S.v[st.pick]=k}upd()});
  upd();nx.onclick=next}
 else nx.onclick=next;
 if(st.kind){SPECIAL[st.kind](st,nx,speak);return}
 if(st.secs){let left=st.secs,started=false;const go=()=>{if(started)return;started=true;TIMER=setInterval(()=>{left--;const c=$("#cd"),b=$("#cdb");if(!c){clearInterval(TIMER);return}c.textContent=Math.max(left,0);b.style.width=((st.secs-left)/st.secs*100)+"%";if(left<=0){clearInterval(TIMER);chime();setTimeout(()=>{if($("#cd"))next()},900)}},1000)};
  if(SET.voice&&"speechSynthesis"in window){speak(go);setTimeout(()=>{if(!started&&!speechSynthesis.speaking)go()},2500+say_.length*85)}else go();return}
 speak();
 if(st.inp)setTimeout(()=>{const i=$("#in");if(i&&!("ontouchstart"in window))i.focus()},50);
}
function groundPage(){stopRun();window.scrollTo(0,0);const resume=S;
 app.innerHTML=`<div class="card coach">${HILL_SVG}<h2>🌿 ${t("Σταματάμε εδώ. Όλα καλά.","We stop here. It's OK.")}</h2>
 <div class="say">${esc(t("Πάτα και τα δύο πόδια στο έδαφος. Κοίτα γύρω σου και βρες:\n👀 5 πράγματα που βλέπεις\n✋ 4 που αγγίζεις\n👂 3 που ακούς\n👃 2 που μυρίζεις\n👅 1 που γεύεσαι\nΑνάπνευσε αργά: εισπνοή 4, εκπνοή 6.","Press both feet into the ground. Look around and find:\n👀 5 things you see\n✋ 4 you can touch\n👂 3 you hear\n👃 2 you smell\n👅 1 you taste\nBreathe slowly: in for 4, out for 6."))}</div>
 <div class="tip">${t("Το coaching δουλεύει με το «από εδώ και πέρα». Αν κάτι βαρύ από το παρελθόν ή η διάθεσή σου σε δυσκολεύει για μέρες, ένας ψυχολόγος ή γιατρός είναι ο σωστός σύντροφος διαδρομής, και αυτό είναι δύναμη, όχι αδυναμία.","Coaching works with 'from here on'. If something heavy from the past, or your mood, has been weighing on you for days, a psychologist or doctor is the right travel companion, and that is strength, not weakness.")}</div>
 ${EN()?CRISIS.en:CRISIS.el}<button class="big acc" id="gb">🌬️ ${t("Ανάσες 1 λεπτό","1-minute breathing")}</button>${resume?`<button class="big ghost" id="gr">↩ ${t("Συνέχισε τη συνεδρία","Resume the session")}</button>`:""}<button class="big ghost" id="gh">🏕️ ${ui("nHome")}</button></div>`;
 say(t("Σταματάμε εδώ. Όλα καλά. Πάτα τα πόδια στο έδαφος και βρες πέντε πράγματα που βλέπεις.","We stop here. It's OK. Press your feet into the ground and find five things you can see."));
 $("#gb").onclick=()=>startProg("breathe");$("#gh").onclick=()=>{S=null;show("home")};const gr=$("#gr");if(gr)gr.onclick=()=>{S=resume;step()}}

/* ============ SPECIAL STEPS ============ */
const SPECIAL={};
SPECIAL.breath=(st,nx,speak)=>{const box=$("#special");let left=st.secs||60;
 box.innerHTML=`<div class="cd" id="bl">…</div><div class="muted" id="bc">${left}″</div><div style="width:110px;height:110px;margin:8px auto;border-radius:50%;background:radial-gradient(circle,#e6b85a,#5b6b3a);transition:transform 4s ease-in-out;transform:scale(.7)" id="borb"></div>`;const o=$("#borb");
 let tt=0;const tickB=()=>{const L=$("#bl");if(!L){clearInterval(window.BREATH);return}
  if(tt%10===0){L.textContent=t("Εισπνοή…","Breathe in…");o.style.transition="transform 4s ease-in-out";o.style.transform="scale(1)";tone(392,.5,.05)}
  if(tt%10===4){L.textContent=t("Εκπνοή…","Breathe out…");o.style.transition="transform 6s ease-in-out";o.style.transform="scale(.6)";tone(294,.5,.05)}
  tt++;left--;$("#bc").textContent=Math.max(left,0)+"″";if(left<=0){clearInterval(window.BREATH);window.BREATH=null;chime();setTimeout(()=>{if($("#bl"))next()},900)}};
 nx.onclick=next;let begun=false;const begin=()=>{if(begun)return;begun=true;tickB();window.BREATH=setInterval(tickB,1000)};speak(begin);if(!SET.voice)begin();else setTimeout(begin,6000)};

/* wheel: several 0-10 sliders */
SPECIAL.wheel=(st,nx,speak)=>{const box=$("#special");const A=st.areas(S.v);const key=st.key||"wheel";const W=S.v[key]=S.v[key]||{};A.forEach(([k])=>{if(W[k]==null)W[k]=5});
 box.innerHTML=`<div id="wsvg"></div>`+A.map(([k,l])=>`<div class="slid"><span>${esc(l)}</span><input type="range" min="0" max="10" value="${W[k]}" data-k="${esc(k)}"><b id="wv_${k.replace(/\W/g,"_")}">${W[k]}</b></div>`).join("");
 const draw=()=>{$("#wsvg").innerHTML=radar(A.map(([k,l])=>[l,W[k]]),null,220)};
 box.querySelectorAll("input[type=range]").forEach(r=>r.oninput=()=>{W[r.dataset.k]=+r.value;$("#wv_"+r.dataset.k.replace(/\W/g,"_")).textContent=r.value;draw()});
 draw();nx.onclick=next;speak()};

/* radar chart svg: items [[label,val]], prev optional [[label,val]] */
function radar(items,prev,size){size=size||240;const n=items.length,c=size/2,R=c-34;const pt=(i,v)=>{const a=-Math.PI/2+i*2*Math.PI/n;return[c+Math.cos(a)*R*v/10,c+Math.sin(a)*R*v/10]};
 let g="";for(let r=2;r<=10;r+=2)g+=`<polygon points="${items.map((_,i)=>pt(i,r).join(",")).join(" ")}" fill="none" stroke="var(--line)" stroke-width="1"/>`;
 items.forEach((_,i)=>{const[x,y]=pt(i,10);g+=`<line x1="${c}" y1="${c}" x2="${x}" y2="${y}" stroke="var(--line)"/>`});
 if(prev)g+=`<polygon points="${prev.map((p,i)=>pt(i,p[1]).join(",")).join(" ")}" fill="none" stroke="var(--muted)" stroke-dasharray="4 3" stroke-width="1.5"/>`;
 g+=`<polygon points="${items.map((p,i)=>pt(i,p[1]).join(",")).join(" ")}" fill="rgba(181,83,42,.25)" stroke="var(--rust)" stroke-width="2"/>`;
 items.forEach((p,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;const x=c+Math.cos(a)*(R+16),y=c+Math.sin(a)*(R+16);const lab=String(p[0]).length>12?String(p[0]).slice(0,11)+"…":p[0];g+=`<text x="${x}" y="${y}" font-size="10" text-anchor="${Math.abs(Math.cos(a))<.2?"middle":Math.cos(a)>0?"start":"end"}" dominant-baseline="middle" fill="var(--muted)">${esc(lab)} ${p[1]}</text>`});
 return`<svg viewBox="-62 -4 ${size+124} ${size+8}" style="width:100%;max-width:340px;display:block;margin:0 auto">${g}</svg>`}

/* list of short items */
SPECIAL.list=(st,nx,speak)=>{const box=$("#special");const key=st.key;const n=st.n||3;const L=S.v[key]=S.v[key]||[];while(L.length<n)L.push("");
 box.innerHTML=L.map((x,i)=>`<input type="text" class="li" data-i="${i}" value="${esc(x)}" placeholder="${esc((st.ph?st.ph(S.v):"")+" "+(i+1))}" style="margin:4px 0">`).join("")+`<div class="tools"><button id="mic">🎤</button></div>`;
 let last=box.querySelector(".li");const upd=()=>{nx.disabled=L.filter(x=>x.trim()).length<(st.min||1)};
 box.querySelectorAll(".li").forEach(e=>{e.onfocus=()=>last=e;e.oninput=()=>{L[+e.dataset.i]=e.value;upd()}});
 $("#mic").onclick=ev=>dictate(last,ev.currentTarget);
 upd();nx.onclick=()=>{if(L.some(isCrisis)){crisisCard(()=>step());return}S.v[key]=L.map(x=>x.trim());next()};speak()};

/* Eisenhower: classify tasks */
SPECIAL.eis=(st,nx,speak)=>{const box=$("#special");const tasks=(S.v[st.from]||[]).filter(Boolean);const M=S.v.eis=S.v.eis||{};
 const Qd=[["do",t("🔥 Κάνε το","🔥 Do"),"#b5532a"],["plan",t("📅 Προγραμμάτισε","📅 Schedule"),"#5b6b3a"],["del",t("🤝 Ανάθεσε","🤝 Delegate"),"#d9a441"],["drop",t("🗑️ Άφησέ το","🗑️ Drop"),"#888"]];
 const draw=()=>{box.innerHTML=tasks.map((x,i)=>`<div style="text-align:left;margin:8px 0"><b>${esc(x)}</b><div class="chips">${Qd.map(q=>`<button class="chip${M[i]===q[0]?" on":""}" data-i="${i}" data-q="${q[0]}">${q[1]}</button>`).join("")}</div></div>`).join("")+
  `<div class="eis" style="margin-top:10px">${Qd.map(q=>`<div style="background:${q[2]}22;border:1px solid ${q[2]}"><b>${q[1]}</b><br>${tasks.filter((_,i)=>M[i]===q[0]).map(esc).join("<br>")}</div>`).join("")}</div>`;
  box.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{M[b.dataset.i]=b.dataset.q;draw()});nx.disabled=Object.keys(M).length<tasks.length};
 draw();nx.onclick=next;speak()};

/* comfort / stretch / panic zone */
SPECIAL.zone=(st,nx,speak)=>{const box=$("#special");const key=st.key||"zone";
 const Z=[["comfort",t("Άνεση","Comfort"),"#5b6b3a"],["stretch",t("Τέντωμα · μάθηση","Stretch · learning"),"#d9a441"],["panic",t("Πανικός","Panic"),"#b5532a"]];
 const draw=()=>{box.innerHTML=`<div class="zone">${Z.map(z=>`<div style="flex:1;background:${z[2]};${S.v[key]===z[0]?"outline:3px solid var(--ink);outline-offset:-3px":"opacity:.7"}" data-z="${z[0]}">${z[1]}</div>`).join("")}</div><p class="muted">${t("Η ανάπτυξη γίνεται στη μέση ζώνη: αρκετά δύσκολο για να μάθεις, όχι τόσο που να «κλειδώσεις».","Growth happens in the middle zone: hard enough to learn, not so hard that you freeze.")}</p>`;
  box.querySelectorAll("[data-z]").forEach(b=>b.onclick=()=>{S.v[key]=b.dataset.z;draw()});nx.disabled=!S.v[key]};
 draw();nx.onclick=next;speak()};

/* commitment: the action, a date, support, confidence */
SPECIAL.commit=(st,nx,speak)=>{const box=$("#special");const pre=S.v.act||(st.from?first(S.v[st.from]):"");
 box.innerHTML=`<label>🎯 ${t("Η δράση μου (τι, συγκεκριμένα)","My action (what, specifically)")}</label><textarea id="ca" style="min-height:64px">${esc(pre)}</textarea>
 <div class="tools"><button id="mic">🎤</button></div>
 <label>📅 ${t("Μέχρι πότε","By when")}</label><input type="date" id="cdue" value="${S.v.due||addDays(st.days||7)}">
 <label>🧭 ${t("Ποιος/τι θα με στηρίξει (προαιρετικό)","Who/what will support me (optional)")}</label><input type="text" id="csup" value="${esc(S.v.sup||"")}">
 <label>💪 ${t("Πόσο σίγουρος/η είμαι ότι θα το κάνω;","How sure am I that I'll do it?")}</label>${sudPicker("cf",S.v.conf??null)}<div id="cfm"></div>`;
 const upd=()=>{nx.disabled=!$("#ca").value.trim()||S.v.conf==null};
 $("#ca").oninput=upd;$("#mic").onclick=e=>dictate($("#ca"),e.currentTarget);
 bindSud("cf",n=>{S.v.conf=n;$("#cfm").innerHTML=n<7?`<div class="tip">💡 ${t("Κάτω από 7 συνήθως δεν γίνεται. Τι θα το έκανε 8; Κάν' το μικρότερο, πιο κοντινό ή πιο εύκολο, και ξαναβαθμολόγησε.","Below 7 it usually doesn't happen. What would make it an 8? Make it smaller, sooner or easier, then rate again.")}</div>`:"";upd()});
 upd();nx.textContent=t("Δεσμεύομαι ✔","I commit ✔");
 nx.onclick=()=>{const a=$("#ca").value.trim();if(isCrisis(a)){crisisCard(()=>step());return}S.v.act=a;S.v.due=$("#cdue").value;S.v.sup=$("#csup").value.trim();
  S.v.acts=(S.v.acts||[]).filter(x=>x.src!==S.i).concat({id:uid(),src:S.i,txt:a,due:S.v.due,sup:S.v.sup,conf:S.v.conf,prog:S.P.id,d:Date.now(),done:0});chime();next()};
 speak()};

/* ============ FINISH ============ */
function finish(){stopRun();const P=S.P,v=S.v;const dur=Math.max(1,Math.round((Date.now()-S.t0)/60000));
 const notes=[];P.steps.forEach(st=>{if(st.when&&!st.when(v))return;const k=st.inp||st.rate||st.pick||(st.kind==="list"?st.key:null);if(!k||v[k]==null||v[k]==="")return;let a=v[k];if(Array.isArray(a))a=a.filter(Boolean).join(" · ");if(st.pick&&!st.multi){const o=st.opts(v).find(x=>x[0]===a);if(o)a=o[1]}if(st.pick&&st.multi){a=(v[k]||[]).map(x=>{const o=st.opts(v).find(y=>y[0]===x);return o?o[1]:x}).join(" · ")}
  let q="";try{q=st.s(v).split("\n")[0]}catch(e){}notes.push([q,String(a)])});
 if(v.wheel)notes.push([t("Τροχός","Wheel"),Object.entries(v.wheel).map(([k,x])=>areaName(k)+" "+x).join(" · ")]);
 const e={d:Date.now(),id:P.id,title:tx(P.n),ic:P.ic,min:dur,notes,v:Object.assign({},v)};
 const J=LS.get("oc_journal",[]);J.unshift(e);LS.set("oc_journal",J.slice(0,500));
 if(v.acts&&v.acts.length){const A=LS.get("oc_actions",[]);LS.set("oc_actions",v.acts.map(x=>{const y=Object.assign({},x);delete y.src;return y}).concat(A))}
 if(P.track==="wheel"&&v.wheel){const H=LS.get("oc_wheels",[]);H.unshift({d:Date.now(),w:v.wheel});LS.set("oc_wheels",H.slice(0,100))}
 if(P.id==="contract")LS.set("oc_contract",{d:Date.now(),want:v.want,know:v.know,why:v.why,style:v.style,block:v.block});
 if(P.id==="checkin"&&v.now!=null){const C=LS.get("oc_checkins",[]);C.unshift({d:Date.now(),n:v.now});LS.set("oc_checkins",C.slice(0,400))}
 let extra="";try{extra=P.onEnd?P.onEnd(v)||"":""}catch(err){}
 const nexts=(P.next||[]).filter(k=>PROG[k]).map(k=>`<button class="ghost big" data-n="${k}">${PROG[k].ic} ${esc(tx(PROG[k].n))}</button>`).join("");
 app.innerHTML=`<div class="card coach">${HILL_SVG}<h2>🏁 ${t("Φτάσαμε στην κορυφή αυτής της διαδρομής","You've topped this route")}</h2>${extra}
 ${v.acts&&v.acts.length?`<div class="tip" style="text-align:left">🎯 <b>${esc(v.acts[v.acts.length-1].txt)}</b><br><span class="muted">📅 ${esc(v.acts[v.acts.length-1].due)}</span> <button class="sm ghost" id="ics">🔔 ${t("Υπενθύμιση","Reminder")}</button></div>`:""}
 <details style="text-align:left"><summary>📝 ${t("Οι σημειώσεις της συνεδρίας","Session notes")}</summary>${notes.map(n=>`<div class="jr"><small class="muted">${esc(n[0])}</small><br>${esc(n[1])}</div>`).join("")}</details>
 <div class="row" style="margin-top:8px"><button class="ghost" id="cp">📋 ${t("Αντιγραφή","Copy")}</button>${aiReady()?`<button class="ghost" id="air">✨ ${t("Ματιά του coach","Coach's reflection")}</button>`:""}</div><div id="aiOut"></div>
 <p class="muted">${t("Αποθηκεύτηκε στο Ημερολόγιο Διαδρομής.","Saved to your Logbook.")}</p>
 ${nexts?`<h3>${t("Επόμενη διαδρομή που ταιριάζει","A good next route")}</h3>${nexts}`:""}
 <button class="big acc" id="hm">🏕️ ${ui("nHome")}</button></div>`;
 chime();say(t("Φτάσαμε. Μπράβο σου. Η δέσμευσή σου είναι αποθηκευμένη.","We made it. Well done. Your commitment is saved."));
 const notesTxt=`${P.ic} ${tx(P.n)} · ${new Date().toLocaleString(EN()?"en-GB":"el-GR")}\n\n`+notes.map(n=>`• ${n[0]}\n  ${n[1]}`).join("\n")+(v.act?`\n\n🎯 ${v.act} (${v.due})`:"");
 $("#cp").onclick=()=>{try{navigator.clipboard.writeText(notesTxt);toast("✅ "+t("Αντιγράφηκε","Copied"))}catch(e){}};
 const ic=$("#ics");if(ic)ic.onclick=()=>{const a=v.acts[v.acts.length-1];icsAction(a)};
 const ar=$("#air");if(ar)ar.onclick=()=>aiReflect($("#aiOut"),notesTxt);
 $("#hm").onclick=()=>show("home");document.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>startProg(b.dataset.n));S=null}

/* ============ AI (optional, user's own key) ============ */
const KEY=()=>{try{return localStorage.getItem("risq_api_key")||""}catch(e){return ""}};
const aiReady=()=>SET.ai&&SET.aiOk&&!!KEY();
async function aiText(system,messages,maxTok){const key=KEY();if(!key)throw new Error(t("Δεν υπάρχει κλειδί API.","No API key."));
 const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":key,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify({model:"claude-haiku-5-5",max_tokens:maxTok||700,system,messages})});
 if(!r.ok){throw new Error(r.status===401?t("Λάθος κλειδί API.","Invalid API key."):r.status===429?t("Πολλά αιτήματα, δοκίμασε σε λίγο.","Too many requests, try shortly."):r.status===400?t("Το αίτημα απορρίφθηκε (έλεγξε τα credits στο console.anthropic.com).","Request rejected (check your credits at console.anthropic.com)."):"HTTP "+r.status)}
 const j=await r.json();return (j.content||[]).map(c=>c.text||"").join("").trim()}
const COACH_CORE=()=>`You are OVERLANDER COACH, a professional coach working to the standards of the International Coaching Federation (ICF Core Competencies, 2025 update), EMCC Global and the Association for Coaching, and the Global Code of Ethics. Write in ${EN()?"English":"Modern Greek (natural, warm, modern; use the informal 'εσύ')"}.
Principles: the client is whole, resourceful and the expert on their own life. You partner, you don't fix. Ask ONE open, short, powerful question at a time (what/how, rarely why). Use the client's own words back to them. Notice and gently name what you hear (energy shifts, values, beliefs, contradictions), then hand it back as a question. Do not give advice, opinions or solutions unless the client explicitly asks; if they ask, offer briefly, label it as an offer, and return the choice to them. Keep replies short (max 70 words). Move toward awareness, then toward a concrete next step with ownership (what, by when, how they'll know, confidence 0-10). Honour the coaching agreement. Signature metaphor (use lightly, not every time): "The HILL is You" — the obstacle is often inside; read the terrain, choose a line, low gear, a spotter, momentum.
Boundaries: you are an AI self-coaching tool, not a therapist or doctor; never diagnose; no medical, legal or financial advice. If the client mentions suicide, self-harm, harm to others, abuse, a medical emergency, or describes signs of a mental-health condition (persistent hopelessness, not sleeping/eating for weeks, panic attacks, trauma flashbacks, substance dependence), stop coaching, respond with care and recommend a qualified professional; for risk to life begin your reply with [CRISIS].`;
async function aiReflect(box,notes){box.innerHTML=`<span class="spin"></span> ${t("Ο coach διαβάζει…","The coach is reading…")}`;
 try{const s=await aiText(COACH_CORE()+`\nTask: The client just finished a structured self-coaching session; their notes follow. In max 120 words: 1) reflect back in their words what seems most important (acknowledge strengths and effort, ICF 'celebrate progress'), 2) name one pattern or value you notice, 3) ask ONE powerful question for them to carry this week. No advice.`,[{role:"user",content:notes}],500);
  if(s.startsWith("[CRISIS]")){crisisCard(()=>show("journal"));return}box.innerHTML=`<div class="bubble co">${esc(s)}</div>`}catch(e){box.innerHTML=`<div class="warn">${esc(e.message)}</div>`}}

/* ============ calendar reminder for an action ============ */
function icsAction(a){if(!a)return;const ds=(a.due||addDays(7)).replace(/-/g,"");const url=location.href.split("#")[0];
 const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//George Barbaris//Overlander Coach//EN","BEGIN:VEVENT","UID:oc-"+(a.id||uid())+"@barbaris","DTSTAMP:"+new Date().toISOString().replace(/[-:]/g,"").slice(0,15)+"Z","DTSTART:"+ds+"T090000","DTEND:"+ds+"T091500",
  "SUMMARY:⛰️ "+String(a.txt).replace(/[\r\n,;]/g," ").slice(0,120),"DESCRIPTION:Overlander Coach · "+url,"URL:"+url,"BEGIN:VALARM","TRIGGER:-PT0M","ACTION:DISPLAY","DESCRIPTION:Overlander Coach","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
 const el=document.createElement("a");el.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"}));el.download="coach-action.ics";document.body.appendChild(el);el.click();el.remove();
 toast(t("Άνοιξε το αρχείο και πάτα «Προσθήκη» στο Ημερολόγιο.","Open the file and tap 'Add' in Calendar."))}
