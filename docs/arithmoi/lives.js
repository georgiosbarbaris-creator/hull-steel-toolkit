// ===== 🕯 Αριθμός Προηγούμενων Ζωών · συμβολικό ταξίδι από τους αριθμούς του ονόματος και της ημερομηνίας =====
(function(){
const PLACES=[["ΚΝΩΣΟΣ",-1700,-1400],["ΜΥΚΗΝΕΣ",-1400,-1150],["ΜΙΛΗΤΟΣ",-620,-450],["ΣΑΜΟΣ",-600,-300],["ΔΕΛΦΟΙ",-600,-250],["ΑΘΗΝΑ",-500,-300],["ΣΥΡΑΚΟΥΣΕΣ",-480,-220],["ΑΛΕΞΑΝΔΡΕΙΑ",-300,640],["ΡΟΔΟΣ",-300,300],["ΠΕΤΡΑ",-200,300],["ΕΦΕΣΟΣ",-200,400],["ΚΩΝΣΤΑΝΤΙΝΟΥΠΟΛΗ",450,1450],["ΘΕΣΣΑΛΟΝΙΚΗ",500,1400],["ΒΑΓΔΑΤΗ",800,1250],["ΚΙΟΤΟ",800,1850],["ΤΟΛΕΔΟ",950,1490],["ΒΕΝΕΤΙΑ",1100,1790],["ΠΑΛΕΡΜΟ",1100,1700],["ΣΑΜΑΡΚΑΝΔΗ",1300,1700],["ΤΙΜΠΟΥΚΤΟΥ",1320,1590],["ΦΛΩΡΕΝΤΙΑ",1350,1650],["ΧΑΝΔΑΚΑΣ ΚΡΗΤΗΣ",1400,1669],["ΚΟΥΣΚΟ",1430,1600],["ΑΜΣΤΕΡΝΤΑΜ",1580,1800],["ΠΡΑΓΑ",1600,1945],["ΣΜΥΡΝΗ",1650,1922],["ΛΙΣΑΒΟΝΑ",1700,1950],["ΠΑΡΙΣΙ",1700,1950],["ΚΑΛΚΟΥΤΑ",1750,1945],["ΟΔΗΣΣΟΣ",1800,1941],["ΒΙΕΝΝΗ",1780,1940],["ΚΑΪΡΟ",1800,1950],["ΜΠΟΥΕΝΟΣ ΑΪΡΕΣ",1870,1955],["ΣΑΝ ΦΡΑΝΣΙΣΚΟ",1850,1955],["ΧΑΝΙΑ",1850,1950],["ΑΪΒΑΛΙ",1780,1922],["ΤΕΡΓΕΣΤΗ",1750,1940]];
// ρόλοι ανά αριθμό (κοινού γένους)· [τίτλος, από έτος]
const ROLES={
1:[["ΘΑΛΑΣΣΟΠΟΡΟΣ"],["ΑΡΧΗΓΟΣ ΚΑΡΑΒΑΝΙΟΥ"],["ΣΤΡΑΤΗΓΟΣ ΜΙΑΣ ΧΑΜΕΝΗΣ ΜΑΧΗΣ"],["ΠΡΩΤΟΠΟΡΟΣ ΑΕΡΟΠΟΡΟΣ",1905]],
2:[["ΔΙΕΡΜΗΝΕΑΣ"],["ΝΟΣΟΚΟΜΟΣ"],["ΜΟΥΣΙΚΟΣ ΤΗΣ ΑΥΛΗΣ"],["ΓΡΑΜΜΑΤΕΑΣ ΕΝΟΣ ΠΡΕΣΒΗ"]],
3:[["ΖΩΓΡΑΦΟΣ"],["ΗΘΟΠΟΙΟΣ ΠΕΡΙΟΔΕΥΟΝΤΟΣ ΘΙΑΣΟΥ"],["ΚΑΛΛΙΓΡΑΦΟΣ"],["ΑΟΙΔΟΣ"],["ΜΟΥΣΙΚΟΣ ΣΤΟ ΠΙΑΝΟ ΕΝΟΣ ΚΑΦΕ",1820]],
4:[["ΑΡΧΙΤΕΚΤΟΝΑΣ"],["ΝΑΥΠΗΓΟΣ"],["ΧΑΡΤΟΓΡΑΦΟΣ"],["ΛΙΘΟΞΟΟΣ"],["ΩΡΟΛΟΓΟΠΟΙΟΣ",1400]],
5:[["ΝΑΥΤΙΚΟΣ"],["ΕΜΠΟΡΟΣ ΜΠΑΧΑΡΙΚΩΝ"],["ΑΓΓΕΛΙΟΦΟΡΟΣ"],["ΜΕΛΟΣ ΤΣΙΡΚΟΥ",1770],["ΦΩΤΟΓΡΑΦΟΣ ΤΑΞΙΔΙΩΝ",1850]],
6:[["ΓΙΑΤΡΟΣ"],["ΒΟΤΑΝΟΛΟΓΟΣ"],["ΠΑΙΔΑΓΩΓΟΣ"],["ΑΡΤΟΠΟΙΟΣ ΤΗΣ ΓΕΙΤΟΝΙΑΣ"],["ΚΗΠΟΥΡΟΣ ΕΝΟΣ ΜΟΝΑΣΤΗΡΙΟΥ"]],
7:[["ΑΣΤΡΟΝΟΜΟΣ"],["ΦΙΛΟΣΟΦΟΣ"],["ΒΙΒΛΙΟΘΗΚΑΡΙΟΣ"],["ΑΝΤΙΓΡΑΦΕΑΣ ΧΕΙΡΟΓΡΑΦΩΝ"],["ΦΑΡΟΦΥΛΑΚΑΣ"]],
8:[["ΕΜΠΟΡΟΣ ΜΕΤΑΞΙΟΥ"],["ΝΟΜΙΣΜΑΤΟΚΟΠΟΣ"],["ΣΥΜΒΟΛΑΙΟΓΡΑΦΟΣ"],["ΤΑΜΙΑΣ ΤΟΥ ΛΙΜΑΝΙΟΥ"],["ΑΡΧΗΓΟΣ ΣΥΝΤΕΧΝΙΑΣ"]],
9:[["ΓΙΑΤΡΟΣ ΤΩΝ ΦΤΩΧΩΝ"],["ΟΔΟΙΠΟΡΟΣ ΠΡΟΣΚΥΝΗΜΑΤΩΝ"],["ΠΑΡΑΜΥΘΑΣ"],["ΦΥΛΑΚΑΣ ΕΝΟΣ ΙΕΡΟΥ"],["ΝΟΣΟΚΟΜΟΣ ΣΕ ΝΥΧΤΕΡΙΝΟ ΤΡΕΝΟ",1860]]};
const LESSON={1:"να στέκεσαι στα πόδια σου και να ξεκινάς πρώτος",2:"να ακούς και να ενώνεις ανθρώπους",3:"να λες αυτό που νιώθεις, με χαρά",4:"την υπομονή του χτισίματος, πέτρα πέτρα",5:"ότι η ελευθερία θέλει και ρίζες",6:"να φροντίζεις χωρίς να χάνεσαι",7:"να εμπιστεύεσαι τη σιωπή και την εσωτερική φωνή",8:"ότι η δύναμη είναι ευθύνη",9:"να αφήνεις και να συγχωρείς"};
const TRACE={1:"μια ανυπομονησία να είσαι εσύ αυτός που ανοίγει τον δρόμο",2:"μια ευαισθησία στη διάθεση των γύρω σου",3:"ένα ταλέντο με τις λέξεις, τα χρώματα ή τη μουσική",4:"την ανάγκη για τάξη και κάτι που να διαρκεί",5:"την ανησυχία όταν μένεις πολύ καιρό στο ίδιο μέρος",6:"το ένστικτο να προστατεύεις το σπίτι και τους δικούς σου",7:"την έλξη για τα μυστήρια και τα βιβλία",8:"ένα ένστικτο για το πώς δουλεύουν τα χρήματα και η εξουσία",9:"μια συμπόνια που δεν εξηγείται εύκολα"};
const PLACE_FEEL=["Θυμάσαι ακόμη τη μυρωδιά της θάλασσας εκεί.","Ήταν μια ζωή γεμάτη δρόμους και πρόσωπα.","Ήταν μια σύντομη αλλά φωτεινή ζωή.","Έζησες πολλά χρόνια και είδες τον κόσμο να αλλάζει.","Εκεί αγάπησες βαθιά για πρώτη φορά.","Ήταν μια ζωή ήσυχη, με πολλή δουλειά των χεριών."];
const THREAD={1:"η ανάγκη να γίνεις ο εαυτός σου, χωρίς άδεια από κανέναν",2:"η αναζήτηση της αληθινής συντροφικότητας",3:"η χαρά της έκφρασης",4:"η επιθυμία να χτίσεις κάτι γερό",5:"η δίψα για ελευθερία και εμπειρία",6:"η αγάπη και η φροντίδα",7:"η αναζήτηση της αλήθειας",8:"η μάχη με τη δύναμη και την ευθύνη",9:"η ολοκλήρωση και η προσφορά στους άλλους",11:"η έμπνευση που φωτίζει άλλους",22:"το όνειρο να χτίσεις κάτι για πολλούς",33:"η αγάπη που γιατρεύει"};

function hash(s){let h=2166136261;for(const c of s){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){let a=seed||1;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const fmtY=y=>y<0?`${-y} π.Χ.`:String(y);

function livesFor(fn,ln,bd){
 const L=letters(fn+ln);const [Y,M,D]=bd.split("-").map(Number);
 const count=single(L.reduce((a,b)=>a+b.v,0)+single(D)+single(M));
 const r=compute(fn,"",ln,bd,today());
 const R=rng(hash(clean(fn+ln)+bd));
 // αριθμοί των ζωών: πρώτα τα καρμικά μαθήματα, μετά καρμικά χρέη, Ψυχή, Πεπρωμένο, Πορεία
 const pool=[...r.missing,...r.debts.map(single),single(r.su.n),single(r.ex.n),single(r.lp),single(r.pe.n),single(r.ma)];
 const nums=[];for(let i=0;i<count;i++)nums.push(pool[i]||(1+Math.floor(R()*9)));
 // ταξινόμηση από την πιο πρόσφατη προς την παλαιότερη
 const used=new Set();let ceil=Math.min(Y-8,1950);const out=[];
 for(let i=0;i<count;i++){
  const span=(ceil+1800)/(count-i);
  let best=null;
  for(let k=0;k<40&&!best;k++){
   const p=PLACES[Math.floor(R()*PLACES.length)];if(used.has(p[0]))continue;
   const hi=Math.min(p[2],ceil-15),lo=Math.max(p[1],ceil-span*1.8);if(hi<lo)continue;
   const y=Math.round(hi-R()*(hi-lo));
   const rs=ROLES[nums[i]].filter(x=>!x[1]||x[1]<=y);if(!rs.length)continue;
   best={place:p[0],year:y,role:rs[Math.floor(R()*rs.length)][0],n:nums[i],feel:PLACE_FEEL[Math.floor(R()*PLACE_FEEL.length)]};
  }
  if(!best){const y=Math.round(ceil-40-R()*200);best={place:"ΕΝΑ ΝΗΣΙ ΤΟΥ ΑΙΓΑΙΟΥ",year:y,role:ROLES[nums[i]][0][0],n:nums[i],feel:PLACE_FEEL[0]}}
  used.add(best.place);ceil=best.year;out.push(best);
 }
 return{count,lives:out,r};
}

// ----- UI -----
const sec=document.createElement("section");sec.className="view";sec.id="v-lives";
sec.innerHTML=`<div class="card lv-form"><div class="lv-k">ΟΝΟΜΑ</div><input id="lvFn" autocomplete="off" placeholder="π.χ. Άννα"><div class="lv-k">ΕΠΩΝΥΜΟ</div><input id="lvLn" autocomplete="off" placeholder="π.χ. Παπαδοπούλου"><div class="lv-k">ΗΜΕΡΟΜΗΝΙΑ ΓΕΝΝΗΣΗΣ</div><input id="lvBd" type="date"><div style="text-align:center;margin-top:14px"><button class="lv-play" id="lvGo" aria-label="Ξεκίνα">▶</button></div><div class="lv-err" id="lvErr"></div></div><div id="lvOut"></div>`;
document.querySelector("main").appendChild(sec);
const css=document.createElement("style");css.textContent=`
.lv-form{background:#f1ebdd;color:#2a2418;border:0;padding:22px 22px 16px}.lv-form input{background:transparent;border:0;border-bottom:1px solid #b9ad94;border-radius:0;color:#2a2418;font-size:20px;padding:8px 2px;width:100%}.lv-k{font-size:11px;letter-spacing:3px;color:#7d715a;margin-top:12px}
.lv-play{width:58px;height:58px;border-radius:50%;background:#1a1714;color:#fff;font-size:22px;padding:0}.lv-err{color:#b3261e;font-size:13px;text-align:center;min-height:16px;margin-top:6px}
.lv-stage{background:#121212;color:#fff;border-radius:18px;padding:26px 18px 20px;text-align:center;margin-bottom:12px}.lv-t{font-size:12px;letter-spacing:4px;opacity:.85}.lv-n{font-size:120px;font-weight:800;line-height:1.05;margin:14px 0 6px;font-variant-numeric:tabular-nums}.lv-hr{width:110px;height:1px;background:#555;margin:0 auto 16px}
.lv-life{font-size:14px;letter-spacing:.6px;margin:12px 0;opacity:0;transform:translateY(8px);transition:all .7s;cursor:pointer}.lv-life.on{opacity:1;transform:none}.lv-life small{display:block;font-size:13px;letter-spacing:0;opacity:.75;margin-top:4px;line-height:1.45;display:none}.lv-life.open small{display:block}
.lv-sum{opacity:0;transition:opacity 1s}.lv-sum.on{opacity:1}.lv-note{font-size:12px;color:var(--muted);text-align:center;padding:0 10px}
.lv-hero{display:block;width:100%;background:#121212;color:#fff;border-radius:14px;padding:14px;font-size:16px;margin-bottom:12px;text-align:center}`;
document.head.appendChild(css);
// κουμπί στο Προφίλ και στα Εργαλεία
document.querySelector("#v-calc").insertAdjacentHTML("afterbegin",`<button class="lv-hero" id="lvHero">🕯 Πόσες ζωές έχεις ζήσει πριν από αυτή;</button>`);
$("lvHero").onclick=()=>openLives();
$("toolTabs").insertAdjacentHTML("afterbegin",`<button class="ghost" data-lives="1">🕯 Προηγούμενες ζωές</button>`);
$("toolTabs").addEventListener("click",e=>{if(e.target.closest("[data-lives]")){e.stopPropagation();openLives()}},true);

function openLives(){
 const p=(typeof meP==="function"&&meP())||null;
 if(!$("lvFn").value){$("lvFn").value=($("fn").value||p&&p.fn||"");$("lvLn").value=($("ln").value||p&&p.ln||"");$("lvBd").value=($("bd").value||p&&p.bd||"")}
 show("lives");
}
let timers=[];const later=(f,ms)=>timers.push(setTimeout(f,ms));
function tick(f){try{const a=window._lvA||(window._lvA=new (window.AudioContext||window.webkitAudioContext)());const o=a.createOscillator(),g=a.createGain();o.frequency.value=f;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.08,a.currentTime);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+.25);o.start();o.stop(a.currentTime+.26)}catch(e){}}
let last=null;
$("lvGo").onclick=()=>{
 const fn=$("lvFn").value.trim(),ln=$("lvLn").value.trim(),bd=$("lvBd").value;
 if(!fn||!bd){$("lvErr").textContent="Γράψε όνομα και ημερομηνία γέννησης";return}
 if(!letters(fn+ln).length){$("lvErr").textContent="Γράψε το όνομα με ελληνικά ή λατινικά γράμματα";return}
 $("lvErr").textContent="";timers.forEach(clearTimeout);timers=[];
 const res=livesFor(fn,ln,bd);last={fn,ln,bd,...res};
 $("lvOut").innerHTML=`<div class="lv-stage"><div class="lv-t">ΑΡΙΘΜΟΣ ΠΡΟΗΓΟΥΜΕΝΩΝ ΖΩΩΝ</div><div class="lv-n" id="lvN">0</div><div class="lv-hr"></div><div id="lvList"></div></div><div id="lvSum" class="lv-sum"></div>`;
 $("lvOut").scrollIntoView({behavior:"smooth"});
 let i=0;const step=()=>{i++;$("lvN").textContent=i;tick(300+i*40);if(i<res.count)later(step,420+i*60);else later(showLives,900)};later(step,500);
 function showLives(){res.lives.forEach((l,k)=>later(()=>{$("lvList").insertAdjacentHTML("beforeend",`<div class="lv-life" data-k="${k}">${esc(l.place)}, ${fmtY(l.year)}: ${esc(l.role)}<small>${esc(l.feel)} Εκεί έμαθες ${LESSON[l.n]}. Σου άφησε ${TRACE[l.n]}.</small></div>`);requestAnimationFrame(()=>$("lvList").lastElementChild.classList.add("on"));tick(520)},k*1100));
  later(summary,res.lives.length*1100+600)}
 function summary(){const r=res.r;const th=THREAD[r.su.n]||THREAD[single(r.su.n)];
  $("lvSum").innerHTML=`<div class="card"><h2>🧵 Το νήμα που ενώνει τις ζωές σου</h2><p style="margin:4px 0 8px">Η Ψυχή σου (<b>${r.su.n}</b>) δείχνει τι γυρίζει να ξαναβρεί κάθε φορά: <b>${th}</b>.</p>
  ${r.debts.length?`<p style="margin:4px 0 8px">⚖️ Ο αριθμός <b>${r.debts.join(", ")}</b> στο προφίλ σου είναι <b>καρμικό χρέος</b>: κάτι που έμεινε μισό από πριν και αυτή η ζωή σού δίνει την ευκαιρία να το κλείσεις.</p>`:""}
  ${r.missing.length?`<p style="margin:4px 0 8px">📘 Τα ψηφία που λείπουν από το όνομά σου (<b>${r.missing.join(", ")}</b>) είναι τα μαθήματα που ήρθες να μάθεις τώρα.</p>`:""}
  <p class="muted" style="margin:4px 0 8px">Πάτα πάνω σε κάθε ζωή για να τη δεις πιο κοντά.</p>
  <div class="row"><button class="acc" id="lvShare">📲 Μοιράσου τις ζωές σου</button><button class="ghost" id="lvProf">🔢 Το πλήρες προφίλ σου</button></div></div>
  <p class="lv-note">Ένα συμβολικό ταξίδι, φτιαγμένο από τους αριθμούς του ονόματος και της ημερομηνίας σου. Δεν είναι ιστορικό γεγονός· είναι ένας καθρέφτης για στοχασμό.</p>`;
  $("lvSum").classList.add("on");
  $("lvShare").onclick=shareCard;
  $("lvProf").onclick=()=>{$("fn").value=fn;$("ln").value=ln;$("bd").value=bd;show("calc");run()};
 }
};
$("lvOut").addEventListener("click",e=>{const l=e.target.closest(".lv-life");if(l)l.classList.toggle("open")});

// ----- κάρτα για Instagram Story (1080×1920) -----
function wrapLines(ctx,t,max){const w=t.split(" ");const out=[];let cur="";w.forEach(x=>{const s=cur?cur+" "+x:x;if(ctx.measureText(s).width>max&&cur){out.push(cur);cur=x}else cur=s});if(cur)out.push(cur);return out}
async function shareCard(){
 if(!last)return;const c=document.createElement("canvas");c.width=1080;c.height=1920;const x=c.getContext("2d");
 x.fillStyle="#121212";x.fillRect(0,0,1080,1920);
 x.fillStyle="#fff";x.textAlign="center";
 x.font="500 34px -apple-system,Helvetica,Arial";x.fillText("Α Ρ Ι Θ Μ Ο Σ   Π Ρ Ο Η Γ Ο Υ Μ Ε Ν Ω Ν   Ζ Ω Ω Ν",540,300);
 x.font="800 330px -apple-system,Helvetica,Arial";x.fillText(String(last.count),540,660);
 x.fillStyle="#555";x.fillRect(420,730,240,2);
 x.fillStyle="#fff";x.font="500 40px -apple-system,Helvetica,Arial";
 let y=840;const show_=last.lives.slice(0,6);
 show_.forEach(l=>{wrapLines(x,`${l.place}, ${fmtY(l.year)}: ${l.role}`,940).forEach(s=>{x.fillText(s,540,y);y+=54});y+=26});
 if(last.lives.length>6){x.fillStyle="#aaa";x.font="500 34px -apple-system,Helvetica,Arial";x.fillText(`+ ${last.lives.length-6} ακόμα`,540,y)}
 x.fillStyle="#d9c9a3";x.font="500 38px -apple-system,Helvetica,Arial";x.fillText(`${last.fn.toUpperCase()}`,540,1700);
 x.fillStyle="#888";x.font="400 30px -apple-system,Helvetica,Arial";x.fillText("Βρες τις δικές σου · Αριθμολογία Πυθαγόρα",540,1790);x.fillText("Created by George Barbaris",540,1840);
 const blob=await new Promise(r=>c.toBlob(r,"image/png"));const file=new File([blob],"proigoumenes-zoes.png",{type:"image/png"});
 try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:"Οι προηγούμενες ζωές μου"});return}}catch(e){if(e&&e.name==="AbortError")return}
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=file.name;document.body.appendChild(a);a.click();a.remove();
}
window.livesFor=livesFor;window.openLives=openLives;
})();
