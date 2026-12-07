"use strict";
/* ============ TOOLS: MIRROR (META-MODEL) ============ */
const foldU=s=>String(s).split("").map(ch=>{let c=ch.normalize("NFD")[0].toLowerCase();if(c==="ς")c="σ";return c.length===1?c:ch}).join("");
const MM=[
 {id:"id",c:"#c0392b",n:{el:"Ετικέτα ταυτότητας",en:"Identity label"},rx:"ειμαι (?:ενασ |μια |ενα |τοσο |πολυ )?(?:αποτυχημεν|ηλιθι|αχρηστ|τεμπελ|ανικαν|χαζ|βλακ|δειλ|ασχημ|χαμεν|ανοητ|αδυναμ|σκουπιδ|τιποτα)|i'?m (?:a |an |so |such a )?(?:failure|stupid|useless|lazy|idiot|loser|worthless|weak|ugly|hopeless|nothing)",
  q:{el:"Είναι αυτό ΠΟΙΟΣ είσαι, ή κάτι που ΕΚΑΝΕΣ σε μια συγκεκριμένη στιγμή; Τι θα έλεγες σε έναν φίλο που μιλά έτσι για τον εαυτό του;",en:"Is this WHO you are, or something you DID at a specific moment? What would you say to a friend who talked about themselves like this?"}},
 {id:"univ",c:"#8e44ad",n:{el:"Γενίκευση",en:"Universal quantifier"},rx:"παντα|ποτε|ολοι|ολεσ|ολα|κανεισ|κανενασ|καμια|τιποτα|συνεχεια|παντου|πουθενα|καθε φορα|always|never|everyone|everybody|nobody|no one|nothing|every time|all the time|everything",
  q:{el:"Πάντα; Ποτέ; Όλοι; Υπήρξε έστω και μία φορά που δεν ίσχυε;",en:"Always? Never? Everyone? Has there been even one time when it wasn't so?"}},
 {id:"nec",c:"#d35400",n:{el:"«Πρέπει»",en:"'Must / should'"},rx:"πρεπει|οφειλω|αναγκαζομαι|ειμαι υποχρεωμεν|χρειαζεται να|must|should|have to|has to|need to|ought",
  q:{el:"Τι θα συμβεί αν δεν το κάνεις; Ποιος το αποφάσισε; Πώς ακούγεται αν το «πρέπει» γίνει «επιλέγω»;",en:"What would happen if you didn't? Who decided? How does it sound if 'must' becomes 'I choose to'?"}},
 {id:"imp",c:"#e67e22",n:{el:"«Δεν μπορώ»",en:"'I can't'"},rx:"δεν μπορω|δεν μπορει|αδυνατ|δεν γινεται|δεν ειμαι ικαν|δεν τα καταφερν|δεν τα βγαζω|can'?t|cannot|impossible|unable|no way",
  q:{el:"Τι σε σταματά; Τι θα γινόταν αν μπορούσες; Τι θα χρειαζόταν για να μπορείς;",en:"What stops you? What would happen if you could? What would it take?"}},
 {id:"ce",c:"#2980b9",n:{el:"Αιτία → Αποτέλεσμα",en:"Cause → Effect"},rx:"με κανει|με κανουν|με αγχων|με θυμων|με εκνευριζ|με στεναχωρ|με ριχνει|με τρελαιν|φταιει|φταιν|εξαιτιασ|makes me|made me|make me|causes me|drives me",
  q:{el:"Πώς ακριβώς σε «κάνει» να νιώθεις έτσι; Υπήρξε φορά που έγινε το ίδιο και ένιωσες αλλιώς; Ποια επιλογή έχεις εσύ;",en:"How exactly does it 'make' you feel that way? Was there a time the same thing happened and you felt differently? What choice do you have?"}},
 {id:"mind",c:"#16a085",n:{el:"Ανάγνωση σκέψης",en:"Mind reading"},rx:"σκεφτεται οτι|σκεφτονται οτι|πιστευει οτι|πιστευουν οτι|νομιζει οτι|νομιζουν οτι|με μισει|με μισουν|δεν με (?:αγαπα|θελει|θελουν|εκτιμα|σεβεται|καταλαβαιν|συμπαθ|υπολογιζ)|θα με κρινουν|με κοροιδευ|ξερω τι σκεφτ|thinks? (?:that|i)|doesn'?t (?:like|love|respect|care about) me|don'?t (?:like|love|respect) me|hates? me|they'?ll judge|will judge me",
  q:{el:"Πώς ακριβώς το ξέρεις; Τι είδες ή άκουσες; Ποια άλλη εξήγηση θα μπορούσε να υπάρχει;",en:"How exactly do you know? What did you see or hear? What other explanation could there be?"}},
 {id:"cx",c:"#27ae60",n:{el:"«Σημαίνει ότι»",en:"Complex equivalence"},rx:"σημαινει οτι|σημαινει πωσ|αρα ειμαι|αρα δεν|αυτο δειχνει|αποδεικνυει|means (?:that|i)|so i'?m|proves",
  q:{el:"Πώς ακριβώς το ένα σημαίνει το άλλο; Θα μπορούσε να σημαίνει κάτι διαφορετικό; Έχει συμβεί χωρίς να ισχύει αυτό;",en:"How exactly does one mean the other? Could it mean something else? Has it happened without that being true?"}},
 {id:"lp",c:"#7f8c8d",n:{el:"Κρίση χωρίς κριτή",en:"Lost performative"},rx:"ειναι λαθοσ|ειναι σωστο|ειναι κακο|ειναι ντροπη|δεν ειναι σωστο|δεν κανει να|it'?s wrong|it'?s bad|it'?s right|is wrong|shameful|not okay to",
  q:{el:"Ποιος το λέει; Σύμφωνα με ποιον; Ισχύει πάντα και για όλους;",en:"Who says so? According to whom? Is it true always and for everyone?"}},
 {id:"cmp",c:"#b8952e",n:{el:"Σύγκριση χωρίς μέτρο",en:"Unspecified comparison"},rx:"καλυτερ|χειροτερ|better|worse|best|worst",
  q:{el:"Σε σύγκριση με τι ή με ποιον; Με ποιο μέτρο;",en:"Compared with what or whom? By what measure?"}},
 {id:"ref",c:"#95a5a6",n:{el:"Αόριστο «ποιοι»",en:"Unspecified who"},rx:"ο κοσμοσ|οι αλλοι|ολοι αυτοι|people|everybody else|they always|they never",
  q:{el:"Ποιοι ακριβώς; Με ονόματα;",en:"Who exactly? Names?"}},
 {id:"uv",c:"#c0399b",n:{el:"Ασαφές ρήμα",en:"Unspecified verb"},rx:"με πληγωσ|με προσβαλ|με αγνο|με απορριπτ|με απερριψ|με εκμεταλλευ|με χρησιμοποι|hurt me|ignores? me|ignored me|rejected me|uses? me|disrespect",
  q:{el:"Πώς ακριβώς; Τι έκανε ή είπε συγκεκριμένα;",en:"How exactly? What specifically did they do or say?"}},
 {id:"nom",c:"#34495e",n:{el:"«Πάγωμα» σε ουσιαστικό",en:"Nominalisation"},rx:"σχεση|επικοινωνια|αποτυχια|αποφαση|ευτυχια|σεβασμ|εμπιστοσυνη|πιεση|ελευθερια|στρεσ|relationship|communication|failure|decision|happiness|respect|trust|pressure|freedom|stress",
  q:{el:"Ξαναπές το σαν ρήμα, σαν κάτι που γίνεται: ποιος κάνει τι σε ποιον, πώς; (π.χ. «η σχέση μας» → «πώς σχετιζόμαστε;»)",en:"Say it again as a verb, as something happening: who does what to whom, how? (e.g. 'our relationship' → 'how are we relating?')"}}
];
const VAK={V:"βλεπ|φαιν|ξεκαθαρ|εικον|θολ|λαμπρ|οραμα|κοιτ|προοπτικ|φωτειν|σκοτειν|δειχν|see|look|clear|picture|bright|view|vision|show|imagine",
 A:"ακου|ηχ|λεω|λεει|φωνη|συντονισ|θορυβ|φωναζ|σιωπ|μιλα|hear|sound|tell|say|voice|listen|tune|loud|quiet|ring",
 K:"νιωθ|αισθαν|βαρ|ζεστ|κρυ|πιαν|αγγιζ|σφιξ|χαλαρ|πιεσ|σκληρ|μαλακ|feel|touch|grasp|heavy|warm|cold|tight|solid|smooth|rough|hold",
 D:"σκεφτ|καταλαβ|λογικ|νοημα|αποφασιζ|γνωριζ|think|understand|logic|know|decide|consider"};
const W="[a-zα-ω0-9']";
function mmScan(txt){const f=foldU(txt);const hits=[];
 MM.forEach(p=>{const rx=new RegExp(`(^|[^a-zα-ω0-9'])((?:${p.rx})${W}*)`,"g");let m;while((m=rx.exec(f))){const s=m.index+m[1].length,e=s+m[2].length;if(!hits.some(h=>s<h.e&&e>h.s))hits.push({s,e,p});if(m[0].length===0)rx.lastIndex++}});
 hits.sort((a,b)=>a.s-b.s);
 const vak={};Object.entries(VAK).forEach(([k,r])=>{const m=f.match(new RegExp(`(^|[^a-zα-ω0-9'])(${r})`,"g"));vak[k]=m?m.length:0});
 return{hits,vak}}
function mirrorPage(pre){stopRun();setNav("tools");window.scrollTo(0,0);
 app.innerHTML=`<div class="card"><h2>🪞 ${t("Καθρέφτης Λέξεων (Μετα-Μοντέλο)","Word Mirror (Meta-Model)")}</h2>
 <p class="muted">${t("Γράψε ελεύθερα τι σε απασχολεί, όπως θα το έλεγες σε φίλο. Ο καθρέφτης βρίσκει τις «παγίδες» της γλώσσας (γενικεύσεις, «πρέπει», «δεν μπορώ», ανάγνωση σκέψης…) και σου δίνει την ερώτηση που τις ξεκλειδώνει. Δουλεύει offline.","Write freely what's on your mind, as you'd tell a friend. The mirror spots language traps (generalisations, 'must', 'can't', mind reading…) and gives you the question that unlocks each. Works offline.")}</p>
 <textarea id="mt" style="min-height:120px" placeholder="${t("π.χ. Πάντα τα κάνω θάλασσα στις συσκέψεις. Ο διευθυντής σίγουρα πιστεύει ότι είμαι άχρηστος και αυτό με αγχώνει.","e.g. I always mess up in meetings. My boss surely thinks I'm useless and it makes me anxious.")}">${esc(pre||"")}</textarea>
 <button class="big acc" id="mgo">🪞 ${t("Κοίτα στον καθρέφτη","Look in the mirror")}</button><div id="mout"></div></div>`;
 $("#mgo").onclick=()=>{const txt=$("#mt").value;if(!txt.trim())return;if(isCrisis(txt)){crisisCard(()=>mirrorPage(txt));return}
  const{hits,vak}=mmScan(txt);let html="",last=0;hits.forEach((h,i)=>{html+=esc(txt.slice(last,h.s))+`<span class="hl" data-h="${i}" style="background:${h.p.c}33;border-bottom:2px solid ${h.p.c}">${esc(txt.slice(h.s,h.e))}</span>`;last=h.e});html+=esc(txt.slice(last));
  const tot=vak.V+vak.A+vak.K+vak.D;
  $("#mout").innerHTML=`<h3>${hits.length?t(`Βρέθηκαν ${hits.length} μοτίβα`,`Found ${hits.length} patterns`):t("Δεν βρέθηκαν εμφανή μοτίβα","No obvious patterns found")}</h3>
  <div class="tip" style="white-space:pre-wrap;font-size:16px">${html}</div>
  ${hits.map((h,i)=>`<div class="mm" id="mm${i}" style="border-left-color:${h.p.c}"><b>${esc(tx(h.p.n))}: <q>${esc(txt.slice(h.s,h.e))}</q></b>❓ ${esc(tx(h.p.q))}<input type="text" data-a="${i}" placeholder="${t("Η απάντησή σου…","Your answer…")}" style="margin-top:6px"></div>`).join("")}
  ${tot?`<h3>${t("Πώς «σκέφτεσαι» σε αυτό το κείμενο","How you're 'thinking' in this text")}</h3><div class="bars">${[["V","👁️ "+t("Εικόνες","Visual")],["A","👂 "+t("Ήχοι","Auditory")],["K","✋ "+t("Αισθήσεις","Kinaesthetic")],["D","🧮 "+t("Λογική","Logic")]].map(([k,l])=>`<div class="b"><span>${l}</span><div><i style="width:${vak[k]/tot*100}%"></i></div><small>${vak[k]}</small></div>`).join("")}</div><p class="muted">${t("Για επικοινωνία: χρησιμοποίησε λέξεις από το ίδιο «κανάλι» με τον άλλον (π.χ. «βλέπω τι λες», «ακούγεται καλό», «νιώθω ότι…»).","For rapport: use words from the same 'channel' as the other person (e.g. 'I see what you mean', 'sounds good', 'I feel that…').")}</p>`:""}
  ${hits.length?`<button class="big" id="mre">✍️ ${t("Ξαναγράψ' το με τις απαντήσεις μου","Rewrite it with my answers")}</button><div id="mrw"></div>`:""}
  ${aiReady()?`<button class="big ghost" id="mai">✨ ${t("Βαθύτερη ματιά (AI)","Deeper look (AI)")}</button><div id="maiOut"></div>`:""}
  <div class="row" style="margin-top:8px"><button class="ghost" id="toRf">🔄 ${t("Στον Αναπλαισιωτή","To the Reframer")}</button><button class="ghost" id="svM">💾 ${t("Αποθήκευση","Save")}</button></div>`;
  document.querySelectorAll(".hl").forEach(s=>s.onclick=()=>{const el=$("#mm"+s.dataset.h);el.scrollIntoView({behavior:"smooth",block:"center"});el.classList.add("flash");setTimeout(()=>el.classList.remove("flash"),600)});
  const re=$("#mre");if(re)re.onclick=()=>{const ans=[...document.querySelectorAll("[data-a]")].map(i=>i.value.trim()).filter(Boolean);
   $("#mrw").innerHTML=`<label>${t("Η νέα, πιο ακριβής εκδοχή σου:","Your new, more accurate version:")}</label><textarea id="mnew">${esc(ans.join(". "))}</textarea><p class="muted">${t("Διάβασέ τη δυνατά. Πρόσεξε πώς αλλάζει το συναίσθημα.","Read it out loud. Notice how the feeling changes.")}</p>`};
  $("#toRf").onclick=()=>reframerPage("",txt);
  $("#svM").onclick=()=>{const J=LS.get("nlp_journal",[]);J.unshift({d:Date.now(),id:"mirror",topic:txt.slice(0,120),v:{text:txt,answers:[...document.querySelectorAll("[data-a]")].map(i=>i.value.trim()).filter(Boolean).join(" | "),newv:($("#mnew")||{}).value||""}});LS.set("nlp_journal",J);toast("✅ "+t("Αποθηκεύτηκε","Saved"))};
  const ma=$("#mai");if(ma)ma.onclick=()=>aiMirror($("#maiOut"),txt)};
}

/* ============ REFRAMER (SLEIGHT OF MOUTH, Dilts) ============ */
const SOM=[
 {n:{el:"Θετική πρόθεση",en:"Intention"},f:(x,y)=>[`Ποια καλή πρόθεση μπορεί να κρύβει η σκέψη «${y}»; Ίσως θέλει να σε προστατέψει ή να σε κάνει καλύτερο. Πώς αλλιώς θα μπορούσες να υπηρετήσεις την ίδια πρόθεση;`,`What good intention might the thought "${y}" hold? Maybe it wants to protect you or make you better. How else could you serve that same intention?`]},
 {n:{el:"Άλλη λέξη",en:"Redefine"},f:(x,y)=>[`Μήπως το «${x}» δεν σημαίνει «${y}», αλλά απλώς ότι «κάτι δεν δούλεψε, ακόμα»;`,`What if "${x}" doesn't mean "${y}", but simply that "something didn't work, yet"?`]},
 {n:{el:"Συνέπεια",en:"Consequence"},f:(x,y)=>[`Αν συνεχίσεις να πιστεύεις ότι «${y}», πού θα σε έχει φέρει σε πέντε χρόνια; Σε εξυπηρετεί αυτή η κατεύθυνση;`,`If you keep believing "${y}", where will it have taken you in five years? Does that direction serve you?`]},
 {n:{el:"Ψιλό κομμάτι",en:"Chunk down"},f:(x,y)=>[`Ποιο ακριβώς κομμάτι του «${x}» σημαίνει «${y}»; Όλο, ή μόνο μια μικρή στιγμή του;`,`Which exact part of "${x}" means "${y}"? All of it, or only one small moment?`]},
 {n:{el:"Μεγάλη εικόνα",en:"Chunk up"},f:(x,y)=>[`Αν αυτό ίσχυε, τότε κάθε άνθρωπος που έζησε κάτι σαν το «${x}» θα ήταν «${y}». Ισχύει αυτό για όλους;`,`If that were true, everyone who ever experienced something like "${x}" would be "${y}". Is that true for everyone?`]},
 {n:{el:"Αντιπαράδειγμα",en:"Counter-example"},f:(x,y)=>[`Θυμήσου μια φορά που συνέβη κάτι σαν το «${x}», και ΔΕΝ σήμαινε «${y}». Ή μια φορά που ίσχυε το αντίθετο.`,`Recall a time something like "${x}" happened and it did NOT mean "${y}". Or a time the opposite was true.`]},
 {n:{el:"Άλλος στόχος",en:"Another outcome"},f:(x,y)=>[`Μήπως η ερώτηση δεν είναι αν «${y}», αλλά «τι θέλω να γίνει από εδώ και πέρα, και ποιο είναι το επόμενο βήμα;»`,`Maybe the question isn't whether "${y}", but "what do I want from here on, and what's the next step?"`]},
 {n:{el:"Μεταφορά",en:"Metaphor"},f:(x,y)=>[`Ένα μωρό που μαθαίνει να περπατά πέφτει εκατοντάδες φορές. Κανείς δεν λέει ότι «δεν είναι για περπάτημα». Τι θα σου έλεγε αυτό το μωρό;`,`A baby learning to walk falls hundreds of times. No one says it's 'not made for walking'. What would that baby tell you?`]},
 {n:{el:"Ο χάρτης του άλλου",en:"Model of the world"},f:(x,y)=>[`Πώς θα έβλεπε το «${x}» κάποιος που θαυμάζεις; Θα έβγαζε το ίδιο συμπέρασμα, «${y}»;`,`How would someone you admire see "${x}"? Would they reach the same conclusion, "${y}"?`]},
 {n:{el:"Πώς το ξέρεις;",en:"Reality strategy"},f:(x,y)=>[`Πώς ακριβώς ξέρεις ότι «${y}»; Τι είδες ή άκουσες; Πότε το αποφάσισες, και με ποια στοιχεία;`,`How exactly do you know "${y}"? What did you see or hear? When did you decide it, and on what evidence?`]},
 {n:{el:"Τι μετράει πιο πολύ",en:"Hierarchy of criteria"},f:(x,y)=>[`Τι είναι πιο σημαντικό από το αν «${y}»; Ίσως το ότι μαθαίνεις, ότι προσπαθείς, η ακεραιότητά σου, οι άνθρωποι που αγαπάς;`,`What matters more than whether "${y}"? Perhaps that you learn, that you try, your integrity, the people you love?`]},
 {n:{el:"Εφαρμογή στον εαυτό της",en:"Apply to self"},f:(x,y)=>[`Η σκέψη «${y}» βγήκε κι αυτή βιαστικά από ένα μόνο γεγονός. Μήπως λοιπόν η σκέψη σου απλώς χρειάζεται κι άλλα στοιχεία, όπως κι εσύ χρειάζεσαι εξάσκηση;`,`The thought "${y}" was itself drawn hastily from a single event. So maybe your thinking just needs more evidence, the way you need practice?`]},
 {n:{el:"Μετα-πλαίσιο",en:"Meta-frame"},f:(x,y)=>[`Μήπως πιστεύεις ότι «${y}» επειδή είσαι ακόμα στη μέση της ιστορίας και δεν βλέπεις όλη την εικόνα;`,`Maybe you believe "${y}" because you're still in the middle of the story and can't see the whole picture yet?`]},
 {n:{el:"Αλλαγή χρόνου",en:"Change frame size"},f:(x,y)=>[`Σε δέκα χρόνια, πόσο θα μετράει το «${x}»; Τι ιστορία θα λες τότε γι' αυτό, και τι θα έχεις μάθει;`,`In ten years, how much will "${x}" matter? What story will you tell about it then, and what will you have learned?`]}
];
function reframerPage(x,y){stopRun();setNav("tools");window.scrollTo(0,0);
 app.innerHTML=`<div class="card"><h2>🔄 ${t("Αναπλαισιωτής","Reframer")}</h2>
 <p class="muted">${t("Μια περιοριστική πεποίθηση έχει συνήθως τη μορφή «Χ σημαίνει Υ». Οι 14 «Ταχυδακτυλουργίες του Λόγου» (Sleight of Mouth) του Robert Dilts την ταρακουνούν από 14 διαφορετικές γωνίες. Διάβασέ τες αργά, μία-μία.","A limiting belief usually takes the form 'X means Y'. Robert Dilts' 14 Sleight of Mouth patterns shake it from 14 different angles. Read them slowly, one at a time.")}</p>
 <label>${t("Χ · Τι έγινε / τι κάνεις;","X · What happened / what do you do?")}</label><input type="text" id="rx" value="${esc(x||"")}" placeholder="${t("π.χ. Απέτυχα στη συνέντευξη","e.g. I failed the interview")}">
 <label>${t("Υ · Τι σημαίνει αυτό για σένα;","Y · What does that mean to you?")}</label><input type="text" id="ry" value="${esc(y||"")}" placeholder="${t("π.χ. Δεν είμαι αρκετά καλός","e.g. I'm not good enough")}">
 <label>${t("Πόσο το πιστεύεις τώρα;","How much do you believe it now?")}</label>${sudPicker("rb",null)}
 <button class="big acc" id="rgo">🔄 ${t("Δείξε μου 14 οπτικές","Show me 14 angles")}</button><div id="rout"></div></div>`;
 let b=null;bindSud("rb",n=>b=n);
 $("#rgo").onclick=()=>{const X=$("#rx").value.trim(),Y=$("#ry").value.trim();if(!X||!Y){toast(t("Συμπλήρωσε Χ και Υ","Fill in X and Y"));return}if(isCrisis(X+" "+Y)){crisisCard(()=>reframerPage(X,Y));return}
  const star=new Set();
  $("#rout").innerHTML=SOM.map((p,i)=>{const s=p.f(X,Y);return`<div class="mm"><b>${i+1}. ${esc(tx(p.n))}</b>${esc(EN()?s[1]:s[0])}<div class="row" style="margin-top:6px"><button class="ghost" data-st="${i}" style="flex:0 0 auto">☆ ${t("Με αγγίζει","Resonates")}</button><button class="ghost" data-sp="${i}" style="flex:0 0 auto">🔈</button></div></div>`}).join("")+
  (aiReady()?`<button class="big ghost" id="rai">✨ ${t("Προσωπικές αναπλαισιώσεις (AI)","Personal reframes (AI)")}</button><div id="raiOut"></div>`:"")+
  `<label>${t("Τώρα, πόσο πιστεύεις ότι «","Now, how much do you believe '")}${esc(Y)}»;</label>${sudPicker("ra",null)}<label>${t("Η νέα σου οπτική, με δικά σου λόγια:","Your new view, in your own words:")}</label><textarea id="rn"></textarea><button class="big" id="rsv">💾 ${t("Αποθήκευση στο Ημερολόγιο","Save to Journal")}</button>`;
  let a=null;bindSud("ra",n=>a=n);
  document.querySelectorAll("[data-st]").forEach(bt=>bt.onclick=()=>{const i=+bt.dataset.st;if(star.has(i)){star.delete(i);bt.textContent="☆ "+t("Με αγγίζει","Resonates")}else{star.add(i);bt.textContent="⭐ "+t("Με αγγίζει","Resonates")}});
  document.querySelectorAll("[data-sp]").forEach(bt=>bt.onclick=()=>{const s=SOM[+bt.dataset.sp].f(X,Y);say(EN()?s[1]:s[0])});
  $("#rsv").onclick=()=>{const J=LS.get("nlp_journal",[]);J.unshift({d:Date.now(),id:"reframer",topic:`${X} → ${Y}`,b,a,v:{stars:[...star].map(i=>tx(SOM[i].n)).join(", "),newv:$("#rn").value}});LS.set("nlp_journal",J);toast("✅ "+t("Αποθηκεύτηκε","Saved"))};
  const ra=$("#rai");if(ra)ra.onclick=()=>aiReframe($("#raiOut"),X,Y)}}

/* ============ VAK SELF-TEST ============ */
const VAKQ=[
 [{el:"Όταν μαθαίνω κάτι καινούργιο, βοηθάει πιο πολύ:",en:"When I learn something new, it helps most to:"},[{el:"να δω διάγραμμα ή επίδειξη",en:"see a diagram or demo"},{el:"να μου το εξηγήσει κάποιος",en:"have someone explain it"},{el:"να το δοκιμάσω με τα χέρια",en:"try it hands-on"},{el:"να διαβάσω πώς και γιατί δουλεύει",en:"read how and why it works"}]],
 [{el:"Θυμάμαι έναν άνθρωπο κυρίως από:",en:"I remember a person mostly by:"},[{el:"το πρόσωπο",en:"their face"},{el:"τη φωνή",en:"their voice"},{el:"πώς ένιωσα μαζί του",en:"how I felt with them"},{el:"τι δουλειά κάνει / τα στοιχεία του",en:"their job / facts about them"}]],
 [{el:"Όταν είμαι αγχωμένος:",en:"When I'm stressed:"},[{el:"βλέπω εικόνες με ό,τι μπορεί να πάει στραβά",en:"I see pictures of what could go wrong"},{el:"ακούω μια φωνή να μου μιλά",en:"I hear a voice talking to me"},{el:"νιώθω σφίξιμο στο σώμα",en:"I feel tension in my body"},{el:"αναλύω ξανά και ξανά",en:"I analyse over and over"}]],
 [{el:"Σε διακοπές, το πιο δυνατό είναι:",en:"On holiday, the strongest part is:"},[{el:"η θέα και τα χρώματα",en:"the views and colours"},{el:"οι ήχοι, η μουσική, η γλώσσα",en:"the sounds, music, language"},{el:"ο ήλιος, το νερό, το φαγητό",en:"the sun, water, food"},{el:"η οργάνωση και τι έμαθα",en:"the planning and what I learned"}]],
 [{el:"Για να αποφασίσω, πρέπει:",en:"To decide, I need to:"},[{el:"να το «δω» καθαρά",en:"'see' it clearly"},{el:"να μου «ακούγεται» σωστό",en:"have it 'sound' right"},{el:"να το «νιώσω» σωστό",en:"'feel' it's right"},{el:"να «βγάζει νόημα»",en:"have it 'make sense'"}]],
 [{el:"Σε μια συζήτηση προσέχω πιο πολύ:",en:"In a conversation I notice most:"},[{el:"εκφράσεις και κινήσεις",en:"expressions and gestures"},{el:"τόνο και λέξεις",en:"tone and words"},{el:"την ατμόσφαιρα",en:"the atmosphere"},{el:"τη λογική των επιχειρημάτων",en:"the logic of the arguments"}]],
 [{el:"Ο ιδανικός χώρος για μένα είναι:",en:"My ideal space is:"},[{el:"όμορφος και τακτοποιημένος",en:"beautiful and tidy"},{el:"ήσυχος ή με καλή μουσική",en:"quiet or with good music"},{el:"άνετος, ζεστός",en:"comfortable and cosy"},{el:"πρακτικός και λειτουργικός",en:"practical and functional"}]],
 [{el:"Όταν θυμάμαι ένα παλιό καλοκαίρι, πρώτα έρχεται:",en:"When I recall an old summer, first comes:"},[{el:"μια εικόνα",en:"a picture"},{el:"ένας ήχος ή τραγούδι",en:"a sound or song"},{el:"μια αίσθηση ή μυρωδιά",en:"a sensation or smell"},{el:"μια ιστορία με λόγια",en:"a story in words"}]],
 [{el:"Με πείθει περισσότερο:",en:"I'm most convinced by:"},[{el:"κάτι που βλέπω με τα μάτια μου",en:"something I see with my own eyes"},{el:"κάτι που ακούω από αξιόπιστο άνθρωπο",en:"something I hear from someone trustworthy"},{el:"η διαίσθησή μου",en:"my gut feeling"},{el:"αριθμοί και στοιχεία",en:"numbers and data"}]],
 [{el:"Όταν βαριέμαι:",en:"When I'm bored:"},[{el:"κοιτάζω γύρω / ζωγραφίζω",en:"look around / doodle"},{el:"σιγοτραγουδώ ή μιλάω",en:"hum or chat"},{el:"κουνιέμαι, σηκώνομαι",en:"fidget, get up"},{el:"κάνω σχέδια στο μυαλό",en:"make plans in my head"}]]
];
const VAKK=["V","A","K","D"];
function vakPage(){stopRun();setNav("tools");window.scrollTo(0,0);const ans={};
 app.innerHTML=`<div class="card"><h2>👁️👂✋ ${t("Πώς σκέφτεσαι; (V-A-K-D)","How do you think? (V-A-K-D)")}</h2>
 <p class="muted">${t("Δέκα γρήγορες ερωτήσεις για το ποιο αισθητηριακό «κανάλι» χρησιμοποιείς πιο συχνά. Είναι παιχνίδι αυτογνωσίας, όχι επιστημονικό τεστ: η έρευνα δεν επιβεβαίωσε ότι έχουμε σταθερό «τύπο» ή ότι μαθαίνουμε καλύτερα μόνο με ένα κανάλι. Όλοι χρησιμοποιούμε όλα τα κανάλια.","Ten quick questions about which sensory 'channel' you use most. It's a self-reflection game, not a scientific test: research hasn't confirmed that we have a fixed 'type' or learn best through one channel only. Everyone uses all channels.")}</p>
 ${VAKQ.map((q,i)=>`<h3>${i+1}. ${esc(tx(q[0]))}</h3><div class="chips" data-q="${i}">${q[1].map((o,j)=>`<button class="chip" data-j="${j}">${esc(tx(o))}</button>`).join("")}</div>`).join("")}
 <button class="big acc" id="vgo" disabled>${t("Αποτέλεσμα","Result")}</button><div id="vout"></div></div>`;
 document.querySelectorAll("[data-q]").forEach(g=>g.querySelectorAll(".chip").forEach(b=>b.onclick=()=>{g.querySelectorAll(".chip").forEach(x=>x.classList.remove("on"));b.classList.add("on");ans[g.dataset.q]=+b.dataset.j;$("#vgo").disabled=Object.keys(ans).length<VAKQ.length}));
 $("#vgo").onclick=()=>{const c={V:0,A:0,K:0,D:0};Object.values(ans).forEach(j=>c[VAKK[j]]++);const top=Object.entries(c).sort((a,b)=>b[1]-a[1])[0][0];LS.set("nlp_vak",{c,top,d:Date.now()});
  const TIPS={V:t("Μάθε με σχέδια, χρώματα, mind maps. Στις τεχνικές, οι εικόνες (Swish, Μίκρυνε την Ανάμνηση) θα σου είναι εύκολες. Με άλλους: «βλέπω τι λες», «ας το ξεκαθαρίσουμε».","Learn with drawings, colours, mind maps. In the techniques, images (Swish, Shrink the Memory) will come easily. With others: 'I see what you mean', 'let's get clear'."),
   A:t("Μάθε ακούγοντας, λέγοντας δυνατά, με ηχογραφήσεις. Ο Εσωτερικός Κριτής και οι φράσεις με φωνή θα σου ταιριάζουν. Με άλλους: «ακούγεται καλό», «συντονιζόμαστε».","Learn by listening, saying things aloud, recordings. The Inner Critic and voice phrases will suit you. With others: 'sounds good', 'we're in tune'."),
   K:t("Μάθε κάνοντας, με κίνηση, με διαλείμματα. Οι Άγκυρες και ο Κύκλος Αριστείας θα σου δουλέψουν γρήγορα. Με άλλους: «νιώθω ότι…», «ας το πιάσουμε από την αρχή».","Learn by doing, with movement and breaks. Anchors and the Circle of Excellence will work fast for you. With others: 'I feel that…', 'let's get a grip on it'."),
   D:t("Μάθε με λίστες, σειρά, λογική. Ο Καλοδιατυπωμένος Στόχος, η Disney και ο Καθρέφτης Λέξεων θα σου ταιριάζουν. Στις τεχνικές με εικόνες, δώσε λίγο χρόνο: η αίσθηση έρχεται με εξάσκηση.","Learn with lists, sequence, logic. Well-Formed Outcome, Disney and the Word Mirror will suit you. With image techniques, give it time: it comes with practice.")};
  const L={V:"👁️ "+t("Οπτικός","Visual"),A:"👂 "+t("Ακουστικός","Auditory"),K:"✋ "+t("Κιναισθητικός","Kinaesthetic"),D:"🧮 "+t("Λογικός/Εσωτερικός διάλογος","Logical / self-talk")};
  $("#vout").innerHTML=`<h3>${t("Το κυρίαρχο κανάλι σου:","Your leading channel:")} ${L[top]}</h3><div class="bars">${VAKK.map(k=>`<div class="b"><span>${L[k]}</span><div><i style="width:${c[k]*10}%"></i></div><small>${c[k]}</small></div>`).join("")}</div><div class="tip">${TIPS[top]}</div>`;$("#vout").scrollIntoView({behavior:"smooth"})}}

/* ============ LEARN ============ */
const PRESUP=[
 [{el:"Ο χάρτης δεν είναι η περιοχή.",en:"The map is not the territory."},{el:"Ζούμε με τη δική μας εικόνα του κόσμου, όχι με τον ίδιο τον κόσμο. Αλλάζεις τον χάρτη, αλλάζουν οι επιλογές.",en:"We live by our picture of the world, not the world itself. Change the map, change your options."}],
 [{el:"Δεν υπάρχει αποτυχία, μόνο ανατροφοδότηση.",en:"There is no failure, only feedback."},{el:"Κάθε αποτέλεσμα σου δείχνει τι να αλλάξεις στην επόμενη προσπάθεια.",en:"Every result shows you what to adjust next time."}],
 [{el:"Κάθε συμπεριφορά έχει θετική πρόθεση.",en:"Every behaviour has a positive intention."},{el:"Ακόμα και μια κακή συνήθεια προσπαθεί να σου δώσει κάτι: ηρεμία, ασφάλεια, ανακούφιση. Κρατάς την πρόθεση, αλλάζεις τον τρόπο.",en:"Even a bad habit tries to give you something: calm, safety, relief. Keep the intention, change the method."}],
 [{el:"Το νόημα της επικοινωνίας είναι η απάντηση που παίρνεις.",en:"The meaning of communication is the response you get."},{el:"Αν δεν σε κατάλαβαν, άλλαξε τρόπο, αντί να κατηγορήσεις τον άλλον.",en:"If you weren't understood, change your approach rather than blame the other person."}],
 [{el:"Ο πιο ευέλικτος έχει τον μεγαλύτερο έλεγχο.",en:"The most flexible person has the most influence."},{el:"Όσο περισσότερες επιλογές έχεις, τόσο πιο εύκολα βρίσκεις αυτή που δουλεύει.",en:"The more choices you have, the easier it is to find one that works."}],
 [{el:"Αν μπορεί ένας, μπορεί να το μάθει κι άλλος.",en:"If one person can, others can learn it."},{el:"Η ικανότητα έχει δομή· τη βρίσκεις και τη μαθαίνεις (μοντελοποίηση).",en:"Skill has a structure; find it and learn it (modelling)."}],
 [{el:"Οι άνθρωποι έχουν ήδη πολλούς από τους πόρους που χρειάζονται.",en:"People already have many of the resources they need."},{el:"Συχνά δεν λείπει η δύναμη, αλλά η πρόσβαση σε αυτήν τη σωστή στιγμή (άγκυρες).",en:"Often it's not strength that's missing, but access to it at the right moment (anchors)."}],
 [{el:"Νους και σώμα είναι ένα σύστημα.",en:"Mind and body are one system."},{el:"Αλλάζεις στάση και ανάσα, αλλάζει η διάθεση· αλλάζεις σκέψη, αλλάζει το σώμα.",en:"Change posture and breath, mood changes; change thought, the body changes."}],
 [{el:"Μια επιλογή είναι καλύτερη από καμία.",en:"Having a choice is better than having none."},{el:"Το NLP δεν αφαιρεί επιλογές, προσθέτει.",en:"NLP doesn't remove choices, it adds them."}],
 [{el:"Σεβάσου τον χάρτη του άλλου.",en:"Respect the other person's map."},{el:"Πρώτα κατανοείς πώς βλέπει τα πράγματα ο άλλος (ράπορτ), μετά προτείνεις.",en:"First understand how the other person sees things (rapport), then suggest."}]
];
function learnPage(){stopRun();setNav("tools");window.scrollTo(0,0);
 app.innerHTML=`<div class="card"><h2>🎓 ${t("Μάθε το NLP","Learn NLP")}</h2>
 <p>${t("Ο <b>Νευρογλωσσικός Προγραμματισμός (NLP)</b> δημιουργήθηκε τη δεκαετία του 1970 από τον Richard Bandler και τον John Grinder, που μελέτησαν πώς δούλευαν εξαιρετικοί θεραπευτές (Milton Erickson, Virginia Satir, Fritz Perls). <b>Νευρο</b>: πώς βιώνουμε τον κόσμο με τις αισθήσεις. <b>Γλωσσικός</b>: πώς οι λέξεις διαμορφώνουν την εμπειρία. <b>Προγραμματισμός</b>: τα μοτίβα (συνήθειες σκέψης) που τρέχουμε, και πώς αλλάζουν.","<b>Neuro-Linguistic Programming (NLP)</b> was created in the 1970s by Richard Bandler and John Grinder, who studied how outstanding therapists (Milton Erickson, Virginia Satir, Fritz Perls) worked. <b>Neuro</b>: how we experience the world through our senses. <b>Linguistic</b>: how words shape experience. <b>Programming</b>: the patterns (habits of thinking) we run, and how they change.")}</p></div>
 <div class="card"><h2>🧭 ${t("Οι 10 βασικές παραδοχές","The 10 core presuppositions")}</h2>${PRESUP.map(p=>`<details><summary>${esc(tx(p[0]))}</summary><p style="font-size:14.5px">${esc(tx(p[1]))}</p></details>`).join("")}</div>
 <div class="card"><h2>🔬 ${t("Τι λέει η επιστήμη, με ειλικρίνεια","What science says, honestly")}</h2>${SCIENCE()}</div>
 <div class="card"><h2>🤝 ${t("Ράπορτ (συντονισμός) σε 5 βήματα","Rapport in 5 steps")}</h2><ol class="steps">
 <li>${t("<b>Ταίριαξε</b> διακριτικά στάση, ρυθμό ομιλίας και ένταση φωνής του άλλου. Όχι μίμηση· συντονισμός.","<b>Match</b> the other person's posture, speaking pace and volume, subtly. Not mimicry; attunement.")}</li>
 <li>${t("<b>Άκου τις λέξεις του</b>: αν λέει «δεν το βλέπω», απάντα με εικόνες· αν λέει «δεν μου κάθεται καλά», με αισθήσεις.","<b>Listen to their words</b>: if they say 'I don't see it', answer in pictures; if 'it doesn't sit right', in feelings.")}</li>
 <li>${t("<b>Επανάλαβε τις λέξεις-κλειδιά του</b> όπως τις είπε, όχι με δικά σου συνώνυμα.","<b>Repeat their key words</b> as they said them, not your synonyms.")}</li>
 <li>${t("<b>Ακολούθησε, μετά οδήγησε</b> (pacing & leading): πρώτα αναγνωρίζεις πού είναι, μετά προτείνεις πού να πάτε.","<b>Pace, then lead</b>: first acknowledge where they are, then suggest where to go.")}</li>
 <li>${t("<b>Βαθμονόμησε</b> (calibration): πρόσεξε την ανάσα, το χρώμα, τους ώμους του. Το σώμα λέει «ναι» ή «όχι» πριν από τα λόγια.","<b>Calibrate</b>: notice their breathing, colour, shoulders. The body says 'yes' or 'no' before words do.")}</li></ol></div>
 <div class="card"><h2>📖 ${t("Λεξικό","Glossary")}</h2><ul class="steps">${GLOSS.map(g=>`<li><b>${esc(tx(g[0]))}</b>: ${esc(tx(g[1]))}</li>`).join("")}</ul></div>
 <button class="big ghost" id="bk">← ${ui("nTools")}</button>`;$("#bk").onclick=()=>show("tools")}
const GLOSS=[
 [{el:"Κατάσταση (state)",en:"State"},{el:"το σύνολο σκέψης, συναισθήματος και σώματος σε μια στιγμή",en:"your combined thinking, feeling and body at a moment"}],
 [{el:"Άγκυρα (anchor)",en:"Anchor"},{el:"ερέθισμα που ξυπνά αυτόματα μια κατάσταση",en:"a trigger that automatically brings back a state"}],
 [{el:"Υποτροπικότητες (submodalities)",en:"Submodalities"},{el:"οι «ρυθμίσεις» μιας εσωτερικής εικόνας ή ήχου: μέγεθος, απόσταση, φως, ένταση",en:"the 'settings' of an inner picture or sound: size, distance, brightness, volume"}],
 [{el:"Συνταύτιση / Αποσύνδεση",en:"Associated / Dissociated"},{el:"βλέπεις με τα δικά σου μάτια / βλέπεις τον εαυτό σου απ' έξω",en:"seeing through your own eyes / seeing yourself from outside"}],
 [{el:"Αναπλαισίωση (reframing)",en:"Reframing"},{el:"αλλαγή του νοήματος ή του πλαισίου ενός γεγονότος",en:"changing the meaning or context of an event"}],
 [{el:"Μετα-Μοντέλο",en:"Meta-Model"},{el:"ερωτήσεις που ξεκλειδώνουν γενικεύσεις, παραλείψεις και διαστρεβλώσεις της γλώσσας",en:"questions that unpack generalisations, deletions and distortions in language"}],
 [{el:"Μοντέλο Milton",en:"Milton Model"},{el:"ήπια, γενική, υπνωτική γλώσσα, εμπνευσμένη από τον Milton Erickson",en:"gentle, general, hypnotic language inspired by Milton Erickson"}],
 [{el:"Ράπορτ",en:"Rapport"},{el:"σχέση εμπιστοσύνης και συντονισμού",en:"a relationship of trust and attunement"}],
 [{el:"Οικολογία",en:"Ecology"},{el:"έλεγχος ότι μια αλλαγή είναι καλή για όλη σου τη ζωή και τους γύρω σου",en:"checking a change is good for your whole life and those around you"}],
 [{el:"Γέφυρα στο μέλλον (future pacing)",en:"Future pacing"},{el:"νοερή πρόβα της αλλαγής σε μελλοντική κατάσταση",en:"mentally rehearsing the change in a future situation"}],
 [{el:"Χρονογραμμή (timeline)",en:"Timeline"},{el:"ο τρόπος που «τοποθετείς» το παρελθόν και το μέλλον στον χώρο",en:"the way you 'place' past and future in space"}],
 [{el:"Λογικά επίπεδα",en:"Logical levels"},{el:"περιβάλλον, συμπεριφορά, ικανότητες, πεποιθήσεις, ταυτότητα, σκοπός (Dilts)",en:"environment, behaviour, capabilities, beliefs, identity, purpose (Dilts)"}]
];
function SCIENCE(){return t(`<p>Η επιστημονική έρευνα για το NLP <b>ως σύνολο</b> είναι περιορισμένη και τα αποτελέσματα ανάμεικτα. Κάποιες από τις αρχικές του θεωρίες (π.χ. ότι οι κινήσεις των ματιών δείχνουν αν κάποιος λέει ψέματα, ή ότι πρέπει να μιλάς στο «κυρίαρχο κανάλι» του άλλου) <b>δεν</b> επιβεβαιώθηκαν σε ελεγχόμενες μελέτες.</p>
<p>Πολλές τεχνικές του όμως μοιάζουν πολύ με μεθόδους που έχουν καλύτερη τεκμηρίωση:</p><ul class="steps">
<li><b>Κινηματογράφος / Rewind</b> ↔ μια παρόμοια μέθοδος («Rewind technique») έχει δοκιμαστεί σε κλινικές μελέτες για μετατραυματικό στρες, με επαγγελματία.</li>
<li><b>Καλοδιατυπωμένος Στόχος</b> ↔ ο νοητικός αντιπαραβολισμός (WOOP, G. Oettingen) και οι «προθέσεις υλοποίησης» «Όταν… τότε…» (P. Gollwitzer).</li>
<li><b>Αναπλαισίωση, Καθρέφτης Λέξεων</b> ↔ η γνωστική αναδόμηση της Γνωσιακής-Συμπεριφορικής Θεραπείας.</li>
<li><b>Εσωτερικός Κριτής (αστεία φωνή)</b> ↔ η «γνωστική αποστασιοποίηση» της Θεραπείας Αποδοχής & Δέσμευσης (ACT).</li>
<li><b>Γεννήτρια Νέας Συμπεριφοράς, Κύκλος Αριστείας</b> ↔ η νοητική πρόβα στον αθλητισμό.</li>
<li><b>Αλλαγή Κατάστασης</b> ↔ η αργή αναπνοή με μεγάλη εκπνοή και η στάση σώματος.</li></ul>
<p>Γι' αυτό η εφαρμογή χρησιμοποιεί τις τεχνικές ως <b>πρακτικά εργαλεία αυτοβοήθειας</b>, με μέτρηση πριν και μετά, ώστε να βλέπεις μόνος/η σου τι δουλεύει για σένα. Δεν υπόσχεται θεραπεία.</p>`,
`<p>Scientific research on NLP <b>as a whole</b> is limited and results are mixed. Some of its original theories (e.g. that eye movements reveal lying, or that you must speak to someone's 'preferred channel') were <b>not</b> confirmed in controlled studies.</p>
<p>Many of its techniques, however, closely resemble better-supported methods:</p><ul class="steps">
<li><b>Cinema / Rewind</b> ↔ a similar method (the 'Rewind technique') has been tested in clinical trials for PTSD, delivered by professionals.</li>
<li><b>Well-Formed Outcome</b> ↔ mental contrasting (WOOP, G. Oettingen) and 'When… then…' implementation intentions (P. Gollwitzer).</li>
<li><b>Reframing, Word Mirror</b> ↔ cognitive restructuring in Cognitive Behavioural Therapy.</li>
<li><b>Inner Critic (silly voice)</b> ↔ cognitive defusion in Acceptance & Commitment Therapy (ACT).</li>
<li><b>New Behaviour Generator, Circle of Excellence</b> ↔ mental rehearsal in sport.</li>
<li><b>State Change</b> ↔ slow breathing with a long exhale, and posture.</li></ul>
<p>That's why this app uses the techniques as <b>practical self-help tools</b>, with before-and-after ratings, so you can see for yourself what works for you. It does not promise treatment.</p>`)}

/* ============ OPTIONAL AI ============ */
const KEY=()=>{try{return localStorage.getItem("risq_api_key")||""}catch(e){return ""}};
const aiReady=()=>SET.ai&&SET.aiOk&&!!KEY();
async function ai(system,user){const key=KEY();if(!key)throw new Error(t("Δεν υπάρχει κλειδί API.","No API key."));
 const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":key,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify({model:"claude-haiku-5-5",max_tokens:900,system,messages:[{role:"user",content:user}]})});
 if(!r.ok){throw new Error(r.status===401?t("Λάθος κλειδί API.","Invalid API key."):r.status===429?t("Πολλά αιτήματα, δοκίμασε σε λίγο.","Too many requests, try shortly."):"HTTP "+r.status)}
 const j=await r.json();const s=(j.content||[]).map(c=>c.text||"").join("");const m=s.match(/\{[\s\S]*\}/);return m?JSON.parse(m[0]):{}}
const AI_SYS=()=>`You are a warm, skilled NLP (Neuro-Linguistic Programming) coach helping a person with self-help. Respond in ${EN()?"English":"Modern Greek"}. Never diagnose or give medical advice; keep the person's own words; be brief and kind. Output ONLY a JSON object. If the text suggests risk of suicide, self-harm, harm to others, ongoing abuse or a medical emergency, output {"crisis":true}.`;
async function aiMirror(box,txt){box.innerHTML=`<span class="spin"></span> ${t("Σκέφτομαι…","Thinking…")}`;
 try{const r=await ai(AI_SYS()+` Analyse the text with the Meta-Model. Return {"crisis":false,"items":[{"quote":"exact words","pattern":"pattern name","question":"one gentle Meta-Model question"}] (max 5),"reframe":"one short empowering reframe in the person's words"}`,txt);
  if(r.crisis){crisisCard(()=>mirrorPage(txt));return}
  box.innerHTML=(r.items||[]).map(i=>`<div class="mm"><b>${esc(i.pattern)}: <q>${esc(i.quote)}</q></b>❓ ${esc(i.question)}</div>`).join("")+(r.reframe?`<div class="tip">🔄 ${esc(r.reframe)}</div>`:"")}catch(e){box.innerHTML=`<div class="warn">${esc(e.message)}</div>`}}
async function aiReframe(box,X,Y){box.innerHTML=`<span class="spin"></span> ${t("Σκέφτομαι…","Thinking…")}`;
 try{const r=await ai(AI_SYS()+` The person's limiting belief is "X means Y". Return {"crisis":false,"reframes":[5 short, specific, believable reframes using Dilts' Sleight of Mouth, each tailored to their situation]}`,`X: ${X}\nY: ${Y}`);
  if(r.crisis){crisisCard(()=>reframerPage(X,Y));return}
  box.innerHTML=(r.reframes||[]).map(s=>`<div class="mm">✨ ${esc(s)}</div>`).join("")}catch(e){box.innerHTML=`<div class="warn">${esc(e.message)}</div>`}}

/* ============ PAGES ============ */
const CATS=[["quick",{el:"⚡ Γρήγορα",en:"⚡ Quick"}],["state",{el:"⚓ Καταστάσεις κατά παραγγελία",en:"⚓ States on demand"}],["memory",{el:"🕰️ Αναμνήσεις, φόβοι, άγχος",en:"🕰️ Memories, fears, anxiety"}],["habit",{el:"🔁 Συνήθειες",en:"🔁 Habits"}],["self",{el:"🪞 Εαυτός & πεποιθήσεις",en:"🪞 Self & beliefs"}],["people",{el:"🤝 Σχέσεις",en:"🤝 Relationships"}],["goals",{el:"🎯 Στόχοι & μάθηση",en:"🎯 Goals & learning"}],["daily",{el:"📅 Καθημερινά",en:"📅 Daily"}]];
function techPage(){stopRun();setNav("tech");window.scrollTo(0,0);
 app.innerHTML=CATS.map(([c,l])=>{const L=Object.values(TECH).filter(x=>x.cat===c);if(!L.length)return"";return`<div class="card"><h2>${tx(l)}</h2><div class="tlist">${L.map(x=>`<div class="t" data-id="${x.id}"><div class="ic">${x.ic}</div><div><b>${esc(tx(x.n))}<span class="tag">~${x.min}′</span></b><small>${x.when?esc(tx(x.when)):esc(tx(x.intro).replace(/<[^>]+>/g,""))}</small></div></div>`).join("")}</div></div>`}).join("");
 document.querySelectorAll("[data-id]").forEach(e=>e.onclick=()=>startTech(e.dataset.id))}
function toolsPage(){stopRun();setNav("tools");window.scrollTo(0,0);
 const T=[["mirror","🪞",t("Καθρέφτης Λέξεων","Word Mirror"),t("Βρίσκει τις παγίδες της γλώσσας σου και σου δίνει την ερώτηση-κλειδί (Μετα-Μοντέλο).","Spots the traps in your language and gives you the key question (Meta-Model).")],
  ["reframer","🔄",t("Αναπλαισιωτής","Reframer"),t("14 νέες οπτικές για μια περιοριστική πεποίθηση (Sleight of Mouth).","14 fresh angles on a limiting belief (Sleight of Mouth).")],
  ["vak","👁️",t("Πώς σκέφτεσαι; (V-A-K-D)","How do you think? (V-A-K-D)"),t("Ποιο αισθητηριακό κανάλι χρησιμοποιείς πιο πολύ, και πώς να το αξιοποιήσεις.","Which sensory channel you use most, and how to use it.")],
  ["learn","🎓",t("Μάθε το NLP","Learn NLP"),t("Παραδοχές, ράπορτ, λεξικό, και τι λέει η επιστήμη.","Presuppositions, rapport, glossary, and what science says.")]];
 app.innerHTML=`<div class="card"><h2>🛠️ ${ui("nTools")}</h2><div class="tlist">${T.map(x=>`<div class="t" data-g="${x[0]}"><div class="ic">${x[1]}</div><div><b>${x[2]}</b><small>${x[3]}</small></div></div>`).join("")}</div></div>`;
 document.querySelectorAll("[data-g]").forEach(e=>e.onclick=()=>go(e.dataset.g))}
function go(k,pre){if(TECH[k])return startTech(k,pre);if(k==="mirror")return mirrorPage();if(k==="reframer")return reframerPage();if(k==="vak")return vakPage();if(k==="learn")return learnPage();show(k)}
function anchorsPage(){stopRun();setNav("anchors");window.scrollTo(0,0);const A=LS.get("nlp_anchors",[]);
 app.innerHTML=`<div class="card"><h2>⚓ ${t("Οι άγκυρές μου","My anchors")}</h2>
 ${A.length?A.map(a=>`<div class="jr"><b>${esc(a.name)}</b> <span class="tag">${a.str??"?"}/10</span><br><small class="muted">✋ ${esc(a.trig)} · ${t("χρήσεις","uses")}: ${a.uses||0}</small>
  <div class="row" style="margin-top:6px"><button class="acc" data-f="${a.id}">🔥 ${t("Ενεργοποίηση","Fire")}</button><button class="ghost" data-s="${a.id}">💪 ${t("Ενίσχυση","Strengthen")}</button><button class="ghost" data-x="${a.id}" style="flex:0 0 auto">🗑️</button></div></div>`).join(""):`<p class="muted">${t("Δεν έχεις ακόμα άγκυρες. Φτιάξε την πρώτη σου σε 8 λεπτά: έτσι θα έχεις αυτοπεποίθηση ή ηρεμία με ένα άγγιγμα.","No anchors yet. Make your first in 8 minutes: confidence or calm with a single touch.")}</p>`}
 <button class="big acc" id="na">➕ ${t("Νέα άγκυρα","New anchor")}</button><button class="big ghost" id="nc">⭕ ${t("Κύκλος Αριστείας","Circle of Excellence")}</button><button class="big ghost" id="nk">💥 ${t("Κατάρρευση Αγκυρών","Collapsing Anchors")}</button>
 <div class="tip">${t("Μια άγκυρα δυναμώνει με χρήση: ενεργοποίησέ τη λίγο πριν τη χρειαστείς και ενίσχυσέ τη τις πρώτες μέρες.","An anchor strengthens with use: fire it just before you need it and reinforce it in the first days.")}</div></div>`;
 $("#na").onclick=()=>startTech("anchor");$("#nc").onclick=()=>startTech("circle");$("#nk").onclick=()=>startTech("collapse");
 document.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>fireAnchor(b.dataset.f));
 document.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{const a=A.find(x=>x.id===b.dataset.s);startTech("anchor",{res:a.name})});
 document.querySelectorAll("[data-x]").forEach(b=>b.onclick=()=>{if(b.dataset.c!=="1"){b.dataset.c="1";b.textContent="❓";return}LS.set("nlp_anchors",A.filter(x=>x.id!==b.dataset.x));anchorsPage()})}
function fireAnchor(id){const A=LS.get("nlp_anchors",[]);const a=A.find(x=>x.id===id);if(!a)return;a.uses=(a.uses||0)+1;a.last=Date.now();LS.set("nlp_anchors",A);
 S={id:"fire",T:{id:"fire",ic:"🔥",n:{el:"Ενεργοποίηση άγκυρας",en:"Fire anchor"},higher:true,steps:[
  {kind:"breath",secs:20,s:()=>t("Δύο αργές ανάσες.","Two slow breaths.")},
  {s:()=>t(`Κάνε τώρα το άγγιγμα: ${a.trig}. Άφησε το «${a.name}» να ανέβει και να γεμίσει το σώμα σου. Θυμήσου το «${a.mem||""}».`,`Make the touch now: ${a.trig}. Let "${a.name}" rise and fill your body. Remember "${a.mem||""}".`),secs:15},
  {rate:"a",s:()=>t(`Πόσο έντονο είναι τώρα το «${a.name}»;`,`How strong is "${a.name}" now?`)}]},v:{res:a.name},i:0,hist:[],loops:{},t0:Date.now()};setNav("anchors");step()}
function journalPage(tab){stopRun();setNav("journal");window.scrollTo(0,0);tab=tab||"s";const J=LS.get("nlp_journal",[]),G=LS.get("nlp_goals",[]);const loc=EN()?"en-GB":"el-GR";
 const nm=id=>TECH[id]?TECH[id].ic+" "+tx(TECH[id].n):id==="mirror"?"🪞 "+t("Καθρέφτης","Mirror"):id==="reframer"?"🔄 "+t("Αναπλαισιωτής","Reframer"):id==="fire"?"🔥 "+t("Άγκυρα","Anchor"):id;
 app.innerHTML=`<div class="card"><div class="row"><button class="${tab==="s"?"":"ghost"}" id="ts">📓 ${t("Συνεδρίες","Sessions")} (${J.length})</button><button class="${tab==="g"?"":"ghost"}" id="tg">🎯 ${t("Στόχοι","Goals")} (${G.length})</button></div>
 ${tab==="s"?(J.length?J.map((j,i)=>`<details class="jr"><summary>${nm(j.id)}${j.b!=null&&j.a!=null?` <span class="tag">${j.b}→${j.a}</span>`:j.a!=null?` <span class="tag">${j.a}/10</span>`:""}<br><small class="muted">${new Date(j.d).toLocaleString(loc)} · ${esc((j.topic||"").slice(0,70))}</small></summary>${Object.entries(j.v||{}).filter(([k,x])=>typeof x==="string"&&x&&!["topic","trig","style","ready","agree","fit"].includes(k)).map(([k,x])=>`<div style="font-size:14px;margin:4px 0">• ${esc(x)}</div>`).join("")}<button class="ghost" data-del="${i}" style="margin-top:6px">🗑️</button></details>`).join(""):`<p class="muted">${t("Δεν υπάρχουν ακόμα συνεδρίες.","No sessions yet.")}</p>`)
 :(G.length?G.map(g=>`<div class="jr"><b>${g.done?"✅ ":""}🎯 ${esc(g.goal)}</b><br><small>➡️ ${esc(g.first)}</small><br><small class="muted">🧱 ${esc(g.obst||"")}</small><div class="row" style="margin-top:6px"><button class="ghost" data-gd="${g.id}">${g.done?"↩️":"✅ "+t("Πέτυχε","Achieved")}</button><button class="ghost" data-gx="${g.id}" style="flex:0 0 auto">🗑️</button></div></div>`).join(""):`<p class="muted">${t("Φτιάξε στόχο με τον «Καλοδιατυπωμένο Στόχο».","Create one with 'Well-Formed Outcome'.")}</p><button class="big acc" id="ng">🎯 ${t("Νέος στόχος","New goal")}</button>`)}
 <div class="row" style="margin-top:10px"><button class="ghost" id="exp">📋 ${t("Αντιγραφή όλων","Copy all")}</button><button class="ghost" id="clr">🗑️ ${t("Διαγραφή όλων","Delete all")}</button></div><div class="row" style="margin-top:8px"><button class="ghost" id="bko">💾 ${t("Backup σε αρχείο","Backup to file")}</button><button class="ghost" id="bki">📥 ${t("Επαναφορά","Restore")}</button></div><textarea id="expBox" class="hidden" style="margin-top:8px"></textarea></div>`;
 $("#ts").onclick=()=>journalPage("s");$("#bko").onclick=backupOut;$("#bki").onclick=backupIn;$("#tg").onclick=()=>journalPage("g");const ng=$("#ng");if(ng)ng.onclick=()=>startTech("outcome");
 document.querySelectorAll("[data-del]").forEach(b=>b.onclick=e=>{e.preventDefault();if(b.dataset.c!=="1"){b.dataset.c="1";b.textContent=t("Σίγουρα;","Sure?");return}J.splice(+b.dataset.del,1);LS.set("nlp_journal",J);journalPage("s")});
 document.querySelectorAll("[data-gd]").forEach(b=>b.onclick=()=>{const g=G.find(x=>x.id===b.dataset.gd);g.done=g.done?0:Date.now();LS.set("nlp_goals",G);if(g.done)chime();journalPage("g")});
 document.querySelectorAll("[data-gx]").forEach(b=>b.onclick=()=>{if(b.dataset.c!=="1"){b.dataset.c="1";b.textContent="❓";return}LS.set("nlp_goals",G.filter(x=>x.id!==b.dataset.gx));journalPage("g")});
 $("#exp").onclick=()=>{const txt=J.map(j=>`${new Date(j.d).toLocaleString(loc)} | ${nm(j.id)} | ${j.topic||""} | ${j.b??""}→${j.a??""}\n  ${Object.values(j.v||{}).filter(x=>typeof x==="string"&&x).join(" / ")}`).join("\n")+"\n\n"+t("ΣΤΟΧΟΙ:","GOALS:")+"\n"+G.map(g=>`${g.done?"✓":"•"} ${g.goal} → ${g.first}`).join("\n");const box=$("#expBox");box.classList.remove("hidden");box.value=txt;box.select();try{navigator.clipboard.writeText(txt).then(()=>toast("✅ "+t("Αντιγράφηκε","Copied")),()=>{})}catch(e){}};
 $("#clr").onclick=e=>{const b=e.target;if(b.dataset.c!=="1"){b.dataset.c="1";b.textContent=t("⚠️ Πάτα ξανά","⚠️ Tap again");return}LS.set("nlp_journal",[]);LS.set("nlp_goals",[]);journalPage(tab)}}

function streak(){const J=LS.get("nlp_journal",[]);const days=new Set(J.map(j=>new Date(j.d).toDateString()));let n=0;const d=new Date();if(!days.has(d.toDateString()))d.setDate(d.getDate()-1);let miss=0;while(true){if(days.has(d.toDateString())){n++;miss=0}else{miss++;if(miss>1)break}d.setDate(d.getDate()-1)}return n}
function homePage(){stopRun();setNav("home");window.scrollTo(0,0);const J=LS.get("nlp_journal",[]),A=LS.get("nlp_anchors",[]);const hr=new Date().getHours();const st=streak();
 app.innerHTML=`<div class="card"><h2>${hr<12?t("Καλημέρα ☀️","Good morning ☀️"):hr<18?t("Καλησπέρα 🌤️","Good afternoon 🌤️"):t("Καλησπέρα 🌙","Good evening 🌙")}</h2>
 <p style="margin-top:0">${t("<b>Τι θέλεις να αλλάξεις σήμερα;</b> Διάλεξε, και ο οδηγός σε πάει στη σωστή τεχνική.","<b>What would you like to change today?</b> Pick one, and the guide takes you to the right technique.")}</p>
 <div class="tiles">${NEEDS.map((n,i)=>`<button class="tile" data-need="${i}"><span>${n.ic}</span>${esc(tx(n.n))}</button>`).join("")}</div><div id="needOut"></div></div>
 <div class="card"><div class="row"><button class="ghost" id="mo">🌅 ${t("Πρωινό 4′","Morning 4′")}</button><button class="ghost" id="ev">🌙 ${t("Βραδινό 4′","Evening 4′")}</button></div>
 <button class="ghost" id="ics" style="width:100%;margin-top:8px;font-size:14px">⏰ ${t("Καθημερινή υπενθύμιση στο ημερολόγιο του κινητού","Daily reminder in your phone calendar")}</button>
 <div class="row" style="margin-top:10px"><div class="center" style="flex:1"><div class="big-num">${st}</div><small class="muted">${t("μέρες στη σειρά","day streak")}</small></div><div class="center" style="flex:1"><div class="big-num">${J.length}</div><small class="muted">${t("συνεδρίες","sessions")}</small></div><div class="center" style="flex:1"><div class="big-num">${A.length}</div><small class="muted">${t("άγκυρες","anchors")}</small></div></div></div>
 <div class="card"><h2>⚙️ ${t("Ρυθμίσεις","Settings")}</h2>
 <div class="row"><button class="${EN()?"ghost":""}" id="sEl">🇬🇷 Ελληνικά</button><button class="${EN()?"":"ghost"}" id="sEn">🇬🇧 English</button></div>
 <div class="row" style="margin-top:8px"><button class="${SET.voice?"":"ghost"}" id="vo">🔈 ${t("Φωνή","Voice")} ${SET.voice?"ON":"OFF"}</button><button class="${SET.sound?"":"ghost"}" id="so">🔔 ${t("Ήχοι","Sounds")} ${SET.sound?"ON":"OFF"}</button></div>
 <label>${t("Ταχύτητα φωνής","Voice speed")}: <b id="rv">${SET.rate}</b></label><input type="range" id="rate" min="0.7" max="1.2" step="0.02" value="${SET.rate}" style="width:100%"><button class="ghost" id="tst" style="margin-top:6px">▶ ${t("Δοκιμή φωνής","Test voice")}</button>
 ${"speechSynthesis"in window&&!VOICES[SET.lang]?`<p class="muted">${t("Για καλύτερη ελληνική φωνή: iPhone → Ρυθμίσεις → Προσβασιμότητα → Εκφώνηση περιεχομένου → Φωνές → Ελληνικά (π.χ. Melina, Βελτιωμένη).","For a better voice: iPhone → Settings → Accessibility → Spoken Content → Voices → English (Enhanced).")}</p>`:""}
 <details style="margin-top:8px"><summary>✨ ${t("Βοηθός AI (προαιρετικό)","AI helper (optional)")}</summary>
 <p class="muted">${t("Απενεργοποιημένος από προεπιλογή. Αν τον ενεργοποιήσεις με δικό σου κλειδί Anthropic, το κείμενο που στέλνεις με το ✨ (Καθρέφτης, Αναπλαισιωτής) πηγαίνει στην Anthropic για να δημιουργηθούν προτάσεις. Μη γράφεις ονόματα ή στοιχεία ταυτότητας. Τίποτα άλλο δεν φεύγει από τη συσκευή.","Off by default. If you turn it on with your own Anthropic key, the text you send with ✨ (Mirror, Reframer) goes to Anthropic to generate suggestions. Don't enter names or identifying details. Nothing else leaves your device.")}</p>
 <input type="password" id="aiKey" placeholder="sk-ant-…" value="${KEY()?"••••••••":""}"><label class="chk"><input type="checkbox" id="aiOk"${SET.aiOk?" checked":""}><span>${t("Συμφωνώ να αποστέλλεται το κείμενο του ✨ στην Anthropic.","I agree that ✨ text is sent to Anthropic.")}</span></label>
 <div class="row"><button id="aiSv">💾 ${t("Αποθήκευση","Save")}</button><button class="ghost" id="aiOff">${SET.ai?"⏻ "+t("Απενεργοποίηση","Turn off"):""}</button></div><p class="muted" id="aiMsg">${aiReady()?"✅ "+t("Ενεργός","Active"):""}</p></details></div>
 <div class="card"><h2>⚠️ ${t("Σημαντικό","Important")}</h2><p style="font-size:14.5px">${t("Εργαλείο αυτοβοήθειας και εκπαίδευσης. <b>Δεν αντικαθιστά</b> γιατρό, ψυχίατρο ή ψυχοθεραπευτή. Αν κάτι γίνει πολύ έντονο, σταμάτα, ανάπνευσε και ζήτα στήριξη.","A self-help and educational tool. It <b>does not replace</b> a doctor, psychiatrist or therapist. If anything becomes too intense, stop, breathe and reach out for support.")}</p>${EN()?CRISIS.en:CRISIS.el}
 <button class="big ghost" id="lg">⚖️ ${t("Όροι, Αποποίηση & Απόρρητο","Terms, Disclaimer & Privacy")}</button></div>`;
 document.querySelectorAll("[data-need]").forEach(b=>b.onclick=()=>{const n=NEEDS[+b.dataset.need];const lab=k=>TECH[k]?[TECH[k].ic,tx(TECH[k].n),"~"+TECH[k].min+"′ · "+(TECH[k].when?tx(TECH[k].when):"")]:k==="mirror"?["🪞",t("Καθρέφτης Λέξεων","Word Mirror"),t("Γράψε τι σε απασχολεί","Write what's on your mind")]:["🔄",t("Αναπλαισιωτής","Reframer"),t("14 οπτικές για μια πεποίθηση","14 angles on a belief")];
  $("#needOut").innerHTML=`<h3>${n.ic} ${esc(tx(n.n))}</h3><div class="tlist">${n.go.map((k,i)=>{const l=lab(k);return`<div class="t" data-go="${k}"><div class="ic">${l[0]}</div><div><b>${esc(l[1])}${i===0?`<span class="tag">${t("προτείνεται","suggested")}</span>`:""}</b><small>${esc(l[2])}</small></div></div>`}).join("")}</div>`;
  document.querySelectorAll("[data-go]").forEach(e=>e.onclick=()=>go(e.dataset.go));$("#needOut").scrollIntoView({behavior:"smooth",block:"nearest"})});
 $("#mo").onclick=()=>startTech("morning");$("#ics").onclick=icsReminder;$("#ev").onclick=()=>startTech("evening");
 $("#sEl").onclick=()=>{SET.lang="el";saveSet();chrome();homePage()};$("#sEn").onclick=()=>{SET.lang="en";saveSet();chrome();homePage()};
 $("#vo").onclick=()=>{SET.voice=!SET.voice;saveSet();homePage()};$("#so").onclick=()=>{SET.sound=!SET.sound;saveSet();homePage()};
 $("#rate").oninput=e=>{SET.rate=+e.target.value;$("#rv").textContent=SET.rate;saveSet()};$("#tst").onclick=()=>{const v=SET.voice;SET.voice=true;say(t("Γεια σου. Είμαι ο οδηγός σου. Πάρε μια βαθιά ανάσα.","Hello. I'm your guide. Take a deep breath."));SET.voice=v};
 $("#aiSv").onclick=()=>{const k=$("#aiKey").value.trim();if(k&&!k.startsWith("•"))try{localStorage.setItem("risq_api_key",k)}catch(e){}SET.aiOk=$("#aiOk").checked;SET.ai=SET.aiOk&&!!KEY();saveSet();$("#aiMsg").textContent=SET.ai?"✅ "+t("Ενεργός","Active"):t("Χρειάζεται κλειδί και συναίνεση.","Needs a key and consent.")};
 $("#aiOff").onclick=()=>{SET.ai=false;SET.aiOk=false;saveSet();homePage()};
 $("#lg").onclick=legalPage}

function icsReminder(){const d=new Date();d.setDate(d.getDate()+1);const p=n=>String(n).padStart(2,"0");const ds=`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}`;
 const url=location.href.split("#")[0];
 const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//George Barbaris//NLP//EN","BEGIN:VEVENT","UID:nlp-"+Date.now()+"@barbaris","DTSTAMP:"+new Date().toISOString().replace(/[-:]/g,"").slice(0,15)+"Z","DTSTART:"+ds+"T080000","DTEND:"+ds+"T080500","RRULE:FREQ=DAILY",
  "SUMMARY:"+t("🧠 NLP · 4 λεπτά για μένα","🧠 NLP · 4 minutes for me"),"DESCRIPTION:"+t("Πρωινό NLP: ","Morning NLP: ")+url,"URL:"+url,"BEGIN:VALARM","TRIGGER:PT0M","ACTION:DISPLAY","DESCRIPTION:NLP","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"}));a.download="nlp-reminder.ics";document.body.appendChild(a);a.click();a.remove();
 toast(t("Άνοιξε το αρχείο και πάτα «Προσθήκη». Μπορείς να αλλάξεις την ώρα στο Ημερολόγιο.","Open the file and tap 'Add'. You can change the time in Calendar."))}
function backupOut(){const o={app:"nlp",v:1,d:Date.now(),journal:LS.get("nlp_journal",[]),goals:LS.get("nlp_goals",[]),anchors:LS.get("nlp_anchors",[]),vak:LS.get("nlp_vak",null)};
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:"application/json"}));a.download="nlp-backup-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(a);a.click();a.remove()}
function backupIn(){const i=document.createElement("input");i.type="file";i.accept=".json,application/json";i.onchange=()=>{const f=i.files[0];if(!f)return;f.text().then(x=>{try{const o=JSON.parse(x);if(o.app!=="nlp")throw 0;
 const merge=(k,arr,key)=>{const cur=LS.get(k,[]);const seen=new Set(cur.map(e=>e[key]));LS.set(k,cur.concat((arr||[]).filter(e=>!seen.has(e[key]))).sort((a,b)=>b.d-a.d))};
 merge("nlp_journal",o.journal,"d");merge("nlp_goals",o.goals,"id");merge("nlp_anchors",o.anchors,"id");toast("✅ "+t("Επαναφέρθηκε","Restored"));journalPage()}catch(e){toast(t("Μη έγκυρο αρχείο","Invalid file"))}})};i.click()}

/* ============ LEGAL & CONSENT ============ */
function legalHTML(){
 if(EN())return`<div class="legal">
 <h3>1. What this app is</h3><p>"NLP · Change Now" is a free self-help and educational tool created by George Barbaris. It presents, in the author's own words, classic Neuro-Linguistic Programming (NLP) techniques as publicly described by their developers (including Richard Bandler, John Grinder, Robert Dilts, Judith DeLozier and Tad James), and guides you through them step by step.</p>
 <h3>2. Not medical advice, not a medical device</h3><p>The app does <b>not</b> provide medical, psychological or psychiatric diagnosis, treatment or advice, and it is <b>not</b> a medical device. It does not replace a doctor, psychiatrist, psychologist or any licensed health professional, and no therapist–client relationship is created. Scientific evidence for NLP as a whole is limited; results vary from person to person and are not guaranteed.</p>
 <h3>3. When NOT to use it alone</h3><ul class="steps"><li>If you are in crisis, or thinking about harming yourself or others, contact emergency services now (see below).</li><li>For trauma, PTSD, abuse, severe depression, psychosis, dissociation, bipolar disorder, eating disorders or addictions, work with a qualified professional.</li><li>Do not stop or change any prescribed treatment or medication because of this app.</li><li>If any exercise becomes overwhelming, stop, open your eyes, feel your feet on the floor and breathe slowly.</li><li>Do not use the guided exercises while driving or operating machinery.</li></ul>
 <h3>4. Age</h3><p>Intended for adults (18+). Minors may use it only with a parent or legal guardian present.</p>
 <h3>5. Consent and your responsibility</h3><p>Before first use, each user must actively accept these terms. Acceptance and its date are stored only on that device; if the terms change, acceptance is requested again. You use the app voluntarily and at your own risk and remain responsible for your own decisions. A coach or practitioner using it with a client is responsible for that client's informed consent.</p>
 <h3>6. Limitation of liability</h3><p>The app is provided "as is", without warranties of any kind. To the maximum extent permitted by law, the author is not liable for any direct or indirect loss arising from the use of, or inability to use, the app. Nothing here limits liability that cannot be limited by law.</p>
 <h3>7. Privacy</h3><p>No accounts, ads, analytics or trackers. Everything you enter (answers, ratings, journal, goals, anchors, settings, consent record) is stored <b>only on your device</b> and never sent to the author. Protect your device with a passcode; you can delete everything at any time (Journal → Delete all, or clear the site's data). Voice guidance uses your device's built-in speech engine. <b>Optional AI helper:</b> off by default; if you enable it with your own Anthropic API key and give separate consent, only the text you send with ✨ goes to Anthropic, under Anthropic's terms.</p>
 <h3>8. Trademarks & independence</h3><p>This app is <b>independent</b> and not endorsed by any NLP developer, training body or the Society of NLP. Names are used only to credit the origin of techniques. All descriptions are original wording.</p>
 <h3>9. Copyright</h3><p>© 2026 George Barbaris. App design, text and illustrations. All rights reserved.</p>
 <h3>10. Governing law</h3><p>Greek law, without prejudice to mandatory consumer-protection rules of your country. Terms may be updated; you will be asked to accept the new version.</p>
 <h3>11. Crisis resources</h3>${CRISIS.en}<p class="muted">Version ${LEGAL_VER} · December 2026</p></div>`;
 return`<div class="legal">
 <h3>1. Τι είναι η εφαρμογή</h3><p>Το «NLP · Αλλάζω Τώρα» είναι δωρεάν εργαλείο αυτοβοήθειας και εκπαίδευσης, δημιουργία του Γεωργίου Μπαρμπαρή. Παρουσιάζει, με δικά του λόγια, κλασικές τεχνικές Νευρογλωσσικού Προγραμματισμού (NLP) όπως τις έχουν περιγράψει δημόσια οι δημιουργοί τους (μεταξύ άλλων Richard Bandler, John Grinder, Robert Dilts, Judith DeLozier, Tad James) και σε καθοδηγεί βήμα-βήμα.</p>
 <h3>2. Δεν είναι ιατρική συμβουλή, δεν είναι ιατροτεχνολογικό προϊόν</h3><p>Η εφαρμογή <b>δεν</b> παρέχει ιατρική, ψυχολογική ή ψυχιατρική διάγνωση, θεραπεία ή συμβουλή και <b>δεν</b> είναι ιατροτεχνολογικό προϊόν. Δεν αντικαθιστά γιατρό, ψυχίατρο, ψυχολόγο ή άλλο αδειούχο επαγγελματία και δεν δημιουργεί σχέση θεραπευτή–θεραπευόμενου. Η επιστημονική τεκμηρίωση για το NLP ως σύνολο είναι περιορισμένη· τα αποτελέσματα διαφέρουν από άνθρωπο σε άνθρωπο και δεν είναι εγγυημένα.</p>
 <h3>3. Πότε ΝΑ ΜΗΝ τη χρησιμοποιείς μόνος/η</h3><ul class="steps"><li>Αν βρίσκεσαι σε κρίση ή σκέφτεσαι να βλάψεις τον εαυτό σου ή άλλους, επικοινώνησε τώρα με υπηρεσίες έκτακτης ανάγκης (βλ. παρακάτω).</li><li>Για τραύμα, μετατραυματικό στρες, κακοποίηση, βαριά κατάθλιψη, ψύχωση, αποσύνδεση, διπολική διαταραχή, διατροφικές διαταραχές ή εξαρτήσεις, δούλεψε με εξειδικευμένο επαγγελματία.</li><li>Μη σταματάς και μην αλλάζεις θεραπεία ή φάρμακα εξαιτίας της εφαρμογής.</li><li>Αν μια άσκηση γίνει υπερβολικά έντονη, σταμάτα, άνοιξε τα μάτια, νιώσε τα πόδια στο πάτωμα και ανάπνευσε αργά.</li><li>Μην κάνεις τις καθοδηγούμενες ασκήσεις ενώ οδηγείς ή χειρίζεσαι μηχανήματα.</li></ul>
 <h3>4. Ηλικία</h3><p>Για ενήλικες (18+). Ανήλικοι μόνο παρουσία γονέα ή νόμιμου κηδεμόνα.</p>
 <h3>5. Συγκατάθεση και δική σου ευθύνη</h3><p>Πριν από την πρώτη χρήση, κάθε χρήστης αποδέχεται ενεργά τους όρους. Η αποδοχή και η ημερομηνία της αποθηκεύονται μόνο στη συσκευή· αν οι όροι αλλάξουν, ζητείται ξανά. Χρησιμοποιείς την εφαρμογή εθελοντικά και με δική σου ευθύνη. Ο coach ή επαγγελματίας που τη χρησιμοποιεί με πελάτη είναι υπεύθυνος για την ενημερωμένη συναίνεσή του.</p>
 <h3>6. Περιορισμός ευθύνης</h3><p>Η εφαρμογή παρέχεται «ως έχει», χωρίς εγγυήσεις. Στο μέγιστο βαθμό που επιτρέπει ο νόμος, ο δημιουργός δεν ευθύνεται για άμεση ή έμμεση ζημία από τη χρήση ή την αδυναμία χρήσης της. Τίποτα δεν περιορίζει ευθύνη που δεν επιτρέπεται να περιοριστεί.</p>
 <h3>7. Απόρρητο</h3><p>Χωρίς λογαριασμούς, διαφημίσεις, analytics ή ιχνηλάτες. Ό,τι γράφεις (απαντήσεις, βαθμολογίες, ημερολόγιο, στόχοι, άγκυρες, ρυθμίσεις, συγκατάθεση) αποθηκεύεται <b>μόνο στη συσκευή σου</b> και δεν στέλνεται ποτέ στον δημιουργό. Προστάτευσε τη συσκευή με κωδικό· μπορείς να διαγράψεις τα πάντα όποτε θέλεις (Ημερολόγιο → Διαγραφή όλων, ή διαγραφή δεδομένων ιστότοπου). Η φωνή χρησιμοποιεί τη μηχανή ομιλίας της συσκευής. <b>Προαιρετικός βοηθός AI:</b> κλειστός από προεπιλογή· αν τον ενεργοποιήσεις με δικό σου κλειδί Anthropic και δώσεις χωριστή συναίνεση, μόνο το κείμενο που στέλνεις με το ✨ πηγαίνει στην Anthropic, υπό τους όρους της.</p>
 <h3>8. Εμπορικά σήματα & ανεξαρτησία</h3><p>Η εφαρμογή είναι <b>ανεξάρτητη</b> και δεν έχει εγκριθεί από κανέναν δημιουργό NLP, φορέα εκπαίδευσης ή τη Society of NLP. Τα ονόματα αναφέρονται μόνο για να αναγνωριστεί η προέλευση των τεχνικών. Όλα τα κείμενα είναι πρωτότυπη διατύπωση.</p>
 <h3>9. Πνευματικά δικαιώματα</h3><p>© 2026 Γεώργιος Μπαρμπαρής (George Barbaris). Σχεδιασμός, κείμενα και εικονογράφηση. Με την επιφύλαξη παντός δικαιώματος.</p>
 <h3>10. Εφαρμοστέο δίκαιο</h3><p>Ελληνικό δίκαιο, με την επιφύλαξη των υποχρεωτικών κανόνων προστασίας καταναλωτή της χώρας σου. Οι όροι μπορεί να ενημερωθούν· θα σου ζητηθεί νέα αποδοχή.</p>
 <h3>11. Γραμμές βοήθειας σε κρίση</h3>${CRISIS.el}<p class="muted">Έκδοση ${LEGAL_VER} · Δεκέμβριος 2026</p></div>`}
function legalPage(){stopRun();setNav("");window.scrollTo(0,0);const ag=SET.agreedAt?new Date(SET.agreedAt).toLocaleString(EN()?"en-GB":"el-GR"):"";
 app.innerHTML=`<div class="card"><h2>⚖️ ${t("Όροι Χρήσης, Αποποίηση & Απόρρητο","Terms of Use, Disclaimer & Privacy")}</h2>${legalHTML()}${ag?`<p class="muted">✔ ${t("Αποδεχτήκατε σε αυτή τη συσκευή:","Accepted on this device:")} ${ag}</p>`:""}
 <button class="big ghost" id="bk">← ${ui("nHome")}</button>${SET.agreed?`<button class="big ghost" id="wd">${t("Ανάκληση συγκατάθεσης","Withdraw consent")}</button>`:""}</div>`;
 $("#bk").onclick=()=>show(SET.agreed===LEGAL_VER?"home":"gate");const wd=$("#wd");if(wd)wd.onclick=()=>{if(wd.dataset.c!=="1"){wd.dataset.c="1";wd.textContent=t("Πάτα ξανά, η εφαρμογή θα κλειδώσει","Tap again, the app will lock");return}SET.agreed=0;SET.agreedAt=0;saveSet();gate()}}
function gate(){stopRun();setNav("");
 app.innerHTML=`<div class="card"><h2>🧠 ${t("Καλώς ήρθες","Welcome")}</h2>
 <div class="row"><button class="${EN()?"ghost":""}" id="gEl">🇬🇷 Ελληνικά</button><button class="${EN()?"":"ghost"}" id="gEn">🇬🇧 English</button></div>
 <p>${t("Εδώ θα βρεις τις κλασικές τεχνικές του NLP, με έναν οδηγό που σου μιλάει, σε περιμένει και μετρά μαζί σου την αλλαγή, πριν και μετά.","Here you'll find the classic NLP techniques, with a guide who talks to you, waits for you, and measures the change with you, before and after.")}</p>
 <div class="warn">${t("<b>Πριν ξεκινήσεις:</b> Είναι εργαλείο αυτοβοήθειας και εκπαίδευσης. <b>Δεν</b> είναι ιατρική ή ψυχολογική συμβουλή, διάγνωση ή θεραπεία. Σε κρίση κάλεσε <b>112</b> (Ελλάδα: γραμμή για την αυτοκτονία <b>1018</b>).","<b>Before you start:</b> This is a self-help and educational tool. It is <b>not</b> medical or psychological advice, diagnosis or treatment. In a crisis call your local emergency number (EU <b>112</b>, US <b>988</b>).")}</div>
 <details><summary>📄 ${t("Διάβασε τους πλήρεις όρους","Read the full terms")}</summary>${legalHTML()}</details>
 <label class="chk"><input type="checkbox" id="c1"><span>${t("Έχω διαβάσει και αποδέχομαι τους Όρους Χρήσης, την Αποποίηση Ευθύνης και την Πολιτική Απορρήτου, και κατανοώ ότι η εφαρμογή δεν αντικαθιστά επαγγελματία υγείας.","I have read and accept the Terms of Use, Disclaimer and Privacy Policy, and I understand the app does not replace a health professional.")}</span></label>
 <label class="chk"><input type="checkbox" id="c2"><span>${t("Είμαι 18 ετών ή άνω, ή τη χρησιμοποιώ με γονέα/κηδεμόνα.","I am 18 or older, or I'm using it with a parent/guardian.")}</span></label>
 <button class="big acc" id="gGo" disabled>${t("Αποδέχομαι, Συνέχεια","I accept, Continue")}</button></div>`;
 $("#gEl").onclick=()=>{SET.lang="el";saveSet();chrome();gate()};$("#gEn").onclick=()=>{SET.lang="en";saveSet();chrome();gate()};
 const upd=()=>$("#gGo").disabled=!($("#c1").checked&&$("#c2").checked);$("#c1").onchange=upd;$("#c2").onchange=upd;
 $("#gGo").onclick=()=>{SET.agreed=LEGAL_VER;SET.agreedAt=Date.now();saveSet();show("home")}}

/* ============ ROUTER & INIT ============ */
function show(v){if(SET.agreed!==LEGAL_VER&&v!=="legal"){gate();return}
 ({home:homePage,tech:techPage,tools:toolsPage,anchors:anchorsPage,journal:()=>journalPage(),legal:legalPage,gate})[v||"home"]()}
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>show(b.dataset.v));
$("#lng").onclick=()=>{SET.lang=EN()?"el":"en";saveSet();chrome();if(S)step();else show(document.querySelector("nav button.on")?.dataset.v||"home")};
$("#legalBtn").onclick=legalPage;
chrome();show("home");
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
