// ===== 🕯 Αριθμός Προηγούμενων Ζωών · συμβολικό ταξίδι από τους αριθμούς του ονόματος και της ημερομηνίας =====
(function(){
const PLACES=[["ΚΝΩΣΟΣ",-1700,-1400],["ΜΙΛΗΤΟΣ",-620,-450],["ΣΑΜΟΣ",-600,-300],["ΔΕΛΦΟΙ",-600,-250],["ΑΘΗΝΑ",-500,-300],["ΣΥΡΑΚΟΥΣΕΣ",-480,-220],["ΑΛΕΞΑΝΔΡΕΙΑ",-300,640],["ΡΟΔΟΣ",-300,300],["ΠΕΤΡΑ",-200,300],["ΕΦΕΣΟΣ",-200,400],["ΚΩΝΣΤΑΝΤΙΝΟΥΠΟΛΗ",450,1450],["ΘΕΣΣΑΛΟΝΙΚΗ",500,1400],["ΒΑΓΔΑΤΗ",800,1250],["ΚΙΟΤΟ",800,1850],["ΤΟΛΕΔΟ",950,1490],["ΒΕΝΕΤΙΑ",1100,1790],["ΠΑΛΕΡΜΟ",1100,1700],["ΣΑΜΑΡΚΑΝΔΗ",1300,1700],["ΤΙΜΠΟΥΚΤΟΥ",1320,1590],["ΦΛΩΡΕΝΤΙΑ",1350,1650],["ΧΑΝΔΑΚΑΣ ΚΡΗΤΗΣ",1400,1669],["ΚΟΥΣΚΟ",1430,1600],["ΑΜΣΤΕΡΝΤΑΜ",1580,1800],["ΠΡΑΓΑ",1600,1945],["ΣΜΥΡΝΗ",1650,1922],["ΛΙΣΑΒΟΝΑ",1700,1950],["ΠΑΡΙΣΙ",1700,1950],["ΚΑΛΚΟΥΤΑ",1750,1945],["ΟΔΗΣΣΟΣ",1800,1941],["ΒΙΕΝΝΗ",1780,1940],["ΚΑΪΡΟ",1800,1950],["ΜΠΟΥΕΝΟΣ ΑΪΡΕΣ",1870,1955],["ΣΑΝ ΦΡΑΝΣΙΣΚΟ",1850,1955],["ΧΑΝΙΑ",1850,1950],["ΑΪΒΑΛΙ",1780,1922],["ΤΕΡΓΕΣΤΗ",1750,1940]];
// ρόλοι ανά αριθμό: [αρσενικό, θηλυκό, από έτος, έως έτος]
const ROLES={
1:[["ΘΑΛΑΣΣΟΠΟΡΟΣ","ΘΑΛΑΣΣΟΠΟΡΟΣ"],["ΑΡΧΗΓΟΣ ΚΑΡΑΒΑΝΙΟΥ","ΑΡΧΗΓΟΣ ΚΑΡΑΒΑΝΙΟΥ"],["ΕΞΕΡΕΥΝΗΤΗΣ","ΕΞΕΡΕΥΝΗΤΡΙΑ"],["ΙΔΡΥΤΗΣ ΜΙΑΣ ΑΠΟΙΚΙΑΣ","ΙΔΡΥΤΡΙΑ ΜΙΑΣ ΑΠΟΙΚΙΑΣ"],["ΠΡΩΤΟΠΟΡΟΣ ΑΕΡΟΠΟΡΟΣ","ΠΡΩΤΟΠΟΡΟΣ ΑΕΡΟΠΟΡΟΣ",1905]],
2:[["ΔΙΕΡΜΗΝΕΑΣ","ΔΙΕΡΜΗΝΕΑΣ"],["ΝΟΣΟΚΟΜΟΣ","ΝΟΣΟΚΟΜΑ"],["ΜΕΣΟΛΑΒΗΤΗΣ ΕΙΡΗΝΗΣ","ΜΕΣΟΛΑΒΗΤΡΙΑ ΕΙΡΗΝΗΣ"],["ΜΟΥΣΙΚΟΣ ΤΗΣ ΑΥΛΗΣ","ΜΟΥΣΙΚΟΣ ΤΗΣ ΑΥΛΗΣ"]],
3:[["ΖΩΓΡΑΦΟΣ","ΖΩΓΡΑΦΟΣ"],["ΗΘΟΠΟΙΟΣ ΠΕΡΙΟΔΕΥΟΝΤΟΣ ΘΙΑΣΟΥ","ΗΘΟΠΟΙΟΣ ΠΕΡΙΟΔΕΥΟΝΤΟΣ ΘΙΑΣΟΥ"],["ΠΟΙΗΤΗΣ","ΠΟΙΗΤΡΙΑ"],["ΧΟΡΕΥΤΗΣ","ΧΟΡΕΥΤΡΙΑ"],["ΠΙΑΝΙΣΤΑΣ","ΠΙΑΝΙΣΤΡΙΑ",1780]],
4:[["ΑΡΧΙΤΕΚΤΟΝΑΣ","ΑΡΧΙΤΕΚΤΟΝΑΣ"],["ΝΑΥΠΗΓΟΣ","ΝΑΥΠΗΓΟΣ"],["ΧΑΡΤΟΓΡΑΦΟΣ","ΧΑΡΤΟΓΡΑΦΟΣ"],["ΥΦΑΝΤΗΣ","ΥΦΑΝΤΡΑ"],["ΩΡΟΛΟΓΟΠΟΙΟΣ","ΩΡΟΛΟΓΟΠΟΙΟΣ",1400]],
5:[["ΝΑΥΤΙΚΟΣ","ΝΑΥΤΙΚΟΣ"],["ΕΜΠΟΡΟΣ ΜΠΑΧΑΡΙΚΩΝ","ΕΜΠΟΡΟΣ ΜΠΑΧΑΡΙΚΩΝ"],["ΑΓΓΕΛΙΟΦΟΡΟΣ","ΑΓΓΕΛΙΟΦΟΡΟΣ"],["ΑΚΡΟΒΑΤΗΣ ΣΕ ΤΣΙΡΚΟ","ΑΚΡΟΒΑΤΙΣΣΑ ΣΕ ΤΣΙΡΚΟ",1770],["ΦΩΤΟΓΡΑΦΟΣ ΤΑΞΙΔΙΩΝ","ΦΩΤΟΓΡΑΦΟΣ ΤΑΞΙΔΙΩΝ",1850]],
6:[["ΓΙΑΤΡΟΣ","ΓΙΑΤΡΟΣ"],["ΒΟΤΑΝΟΛΟΓΟΣ","ΒΟΤΑΝΟΛΟΓΟΣ"],["ΔΑΣΚΑΛΟΣ","ΔΑΣΚΑΛΑ"],["ΘΕΡΑΠΕΥΤΗΣ ΜΕ ΒΟΤΑΝΑ","ΜΑΜΗ ΤΟΥ ΧΩΡΙΟΥ"],["ΑΡΤΟΠΟΙΟΣ ΤΗΣ ΓΕΙΤΟΝΙΑΣ","ΑΡΤΟΠΟΙΟΣ ΤΗΣ ΓΕΙΤΟΝΙΑΣ"]],
7:[["ΑΣΤΡΟΝΟΜΟΣ","ΑΣΤΡΟΝΟΜΟΣ"],["ΦΙΛΟΣΟΦΟΣ","ΦΙΛΟΣΟΦΟΣ"],["ΒΙΒΛΙΟΘΗΚΑΡΙΟΣ","ΒΙΒΛΙΟΘΗΚΑΡΙΑ"],["ΑΛΧΗΜΙΣΤΗΣ","ΑΛΧΗΜΙΣΤΡΙΑ",700,1700],["ΦΑΡΟΦΥΛΑΚΑΣ","ΦΑΡΟΦΥΛΑΚΑΣ"],["ΜΟΝΑΧΟΣ ΑΝΤΙΓΡΑΦΕΑΣ","ΜΟΝΑΧΗ ΑΝΤΙΓΡΑΦΕΑΣ",400,1500]],
8:[["ΕΜΠΟΡΟΣ ΜΕΤΑΞΙΟΥ","ΕΜΠΟΡΟΣ ΜΕΤΑΞΙΟΥ"],["ΤΡΑΠΕΖΙΤΗΣ","ΤΡΑΠΕΖΙΤΙΣΣΑ",1300],["ΕΦΟΠΛΙΣΤΗΣ","ΕΦΟΠΛΙΣΤΡΙΑ",1600],["ΑΡΧΟΝΤΑΣ ΤΗΣ ΠΟΛΗΣ","ΑΡΧΟΝΤΙΣΣΑ ΤΗΣ ΠΟΛΗΣ"],["ΔΙΚΑΣΤΗΣ","ΔΙΚΑΣΤΡΙΑ"]],
9:[["ΓΙΑΤΡΟΣ ΤΩΝ ΦΤΩΧΩΝ","ΓΙΑΤΡΟΣ ΤΩΝ ΦΤΩΧΩΝ"],["ΠΡΟΣΚΥΝΗΤΗΣ","ΠΡΟΣΚΥΝΗΤΡΙΑ"],["ΠΑΡΑΜΥΘΑΣ","ΠΑΡΑΜΥΘΟΥ"],["ΙΕΡΕΑΣ ΕΝΟΣ ΝΑΟΥ","ΙΕΡΕΙΑ ΕΝΟΣ ΝΑΟΥ"],["ΝΟΣΟΚΟΜΟΣ ΣΕ ΝΥΧΤΕΡΙΝΟ ΤΡΕΝΟ","ΝΟΣΟΚΟΜΑ ΣΕ ΝΥΧΤΕΡΙΝΟ ΤΡΕΝΟ",1860]]};
// πολεμιστές: [τόπος, από, έως, αρσενικό, θηλυκό]
const WAR=[["ΜΥΚΗΝΕΣ",-1400,-1150,"ΑΡΜΑΤΗΛΑΤΗΣ",null],["ΣΠΑΡΤΗ",-700,-300,"ΣΠΑΡΤΙΑΤΗΣ ΟΠΛΙΤΗΣ",null],["ΣΤΕΠΕΣ ΤΗΣ ΣΚΥΘΙΑΣ",-700,-200,"ΣΚΥΘΗΣ ΤΟΞΟΤΗΣ","ΣΚΥΘΙΣΣΑ ΤΟΞΟΤΡΙΑ"],["ΜΑΚΕΔΟΝΙΑ",-360,-320,"ΣΑΡΙΣΟΦΟΡΟΣ ΤΟΥ ΑΛΕΞΑΝΔΡΟΥ",null],["ΡΩΜΗ",-200,400,"ΜΟΝΟΜΑΧΟΣ ΤΗΣ ΑΡΕΝΑΣ","ΜΟΝΟΜΑΧΟΣ ΤΗΣ ΑΡΕΝΑΣ"],["ΚΑΠΠΑΔΟΚΙΑ",850,1050,"ΑΚΡΙΤΑΣ ΤΟΥ ΒΥΖΑΝΤΙΟΥ",null],["ΚΩΝΣΤΑΝΤΙΝΟΥΠΟΛΗ",990,1200,"ΒΑΡΑΓΓΟΣ ΦΡΟΥΡΟΣ ΤΟΥ ΑΥΤΟΚΡΑΤΟΡΑ",null],["ΝΟΡΒΗΓΙΑ",790,1066,"ΠΟΛΕΜΙΣΤΗΣ ΒΙΚΙΝΓΚ","ΑΣΠΙΔΟΦΟΡΑ ΤΩΝ ΒΙΚΙΝΓΚ"],["ΚΙΟΤΟ",1185,1868,"ΣΑΜΟΥΡΑΪ","ΟΝΝΑ-ΜΟΥΣΑ, ΓΥΝΑΙΚΑ ΣΑΜΟΥΡΑΪ"],["ΣΤΕΠΕΣ ΤΗΣ ΜΟΓΓΟΛΙΑΣ",1206,1400,"ΙΠΠΟΤΟΞΟΤΗΣ ΤΟΥ ΤΖΕΝΓΚΙΣ ΧΑΝ","ΙΠΠΟΤΟΞΟΤΡΙΑ ΤΗΣ ΣΤΕΠΑΣ"],["ΚΑΪΡΟ",1250,1517,"ΜΑΜΕΛΟΥΚΟΣ ΙΠΠΕΑΣ",null],["ΡΟΔΟΣ",1310,1522,"ΙΠΠΟΤΗΣ ΤΟΥ ΤΑΓΜΑΤΟΣ",null],["ΣΚΩΤΙΑ",1290,1330,"ΠΟΛΕΜΙΣΤΗΣ ΤΩΝ ΟΡΕΩΝ",null],["ΣΟΥΛΙ",1780,1803,"ΣΟΥΛΙΩΤΗΣ ΠΟΛΕΜΙΣΤΗΣ","ΣΟΥΛΙΩΤΙΣΣΑ ΠΟΛΕΜΙΣΤΡΙΑ"],["ΜΟΡΙΑΣ",1800,1830,"ΚΛΕΦΤΗΣ ΤΟΥ 1821","ΚΑΠΕΤΑΝΙΣΣΑ ΤΟΥ 1821"],["ΣΠΕΤΣΕΣ",1815,1828,"ΜΠΟΥΡΛΟΤΙΕΡΗΣ ΤΟΥ 1821","ΚΑΠΕΤΑΝΙΣΣΑ ΤΟΥ 1821"],["ΚΡΗΤΗ",1860,1900,"ΑΓΩΝΙΣΤΗΣ ΤΗΣ ΚΡΗΤΙΚΗΣ ΕΠΑΝΑΣΤΑΣΗΣ","ΑΓΩΝΙΣΤΡΙΑ ΤΗΣ ΚΡΗΤΙΚΗΣ ΕΠΑΝΑΣΤΑΣΗΣ"],["ΠΙΝΔΟΣ",1940,1941,"ΣΤΡΑΤΙΩΤΗΣ ΣΤΗΝ ΠΙΝΔΟ","ΓΥΝΑΙΚΑ ΤΗΣ ΠΙΝΔΟΥ ΜΕ ΤΑ ΠΟΛΕΜΟΦΟΔΙΑ"]];
// οι ζωές όπου γεννήθηκε το καρμικό χρέος
const DEBT={13:{m:"ΚΛΗΡΟΝΟΜΟΣ ΠΟΥ ΑΦΗΣΕ ΤΑ ΚΤΗΜΑΤΑ ΝΑ ΡΗΜΑΞΟΥΝ",f:"ΚΛΗΡΟΝΟΜΟΣ ΠΟΥ ΑΦΗΣΕ ΤΑ ΚΤΗΜΑΤΑ ΝΑ ΡΗΜΑΞΟΥΝ",why:"Εκεί, λέει η αριθμολογία, γεννήθηκε το καρμικό χρέος 13: απέφυγες τη δουλειά και τα βάρη σου τα σήκωσαν άλλοι. Γι' αυτό σήμερα τίποτα δεν σου χαρίζεται χωρίς κόπο."},
14:{m:"ΠΕΙΡΑΤΗΣ ΤΟΥ ΑΙΓΑΙΟΥ",f:"ΠΕΙΡΑΤΙΝΑ ΤΟΥ ΑΙΓΑΙΟΥ",why:"Εκεί γεννήθηκε το καρμικό χρέος 14: κατάχρηση της ελευθερίας, υπερβολές χωρίς μέτρο. Σήμερα η ζωή σού ζητά να βρεις την ελευθερία μέσα από την πειθαρχία."},
16:{m:"ΕΥΓΕΝΗΣ ΜΕ ΜΙΑ ΑΠΑΓΟΡΕΥΜΕΝΗ ΑΓΑΠΗ",f:"ΕΥΓΕΝΗΣ ΜΕ ΜΙΑ ΑΠΑΓΟΡΕΥΜΕΝΗ ΑΓΑΠΗ",why:"Εκεί γεννήθηκε το καρμικό χρέος 16: ο εγωισμός και μια αγάπη που πλήγωσε άλλους. Σήμερα το «εγώ» σου γκρεμίζεται για να ξαναχτιστεί πιο ταπεινό και πιο αληθινό."},
19:{m:"ΚΑΤΑΚΤΗΤΗΣ ΠΟΥ ΚΥΒΕΡΝΗΣΕ ΜΕ ΣΚΛΗΡΟ ΧΕΡΙ",f:"ΒΑΣΙΛΙΣΣΑ ΠΟΥ ΚΥΒΕΡΝΗΣΕ ΜΕ ΣΚΛΗΡΟ ΧΕΡΙ",why:"Εκεί γεννήθηκε το καρμικό χρέος 19: κατάχρηση εξουσίας, άνθρωποι που υπέφεραν από τη δύναμή σου. Σήμερα μαθαίνεις να ζητάς βοήθεια και να χρησιμοποιείς τη δύναμη για τους άλλους."}};
const LESSON={1:"να στέκεσαι στα πόδια σου και να ξεκινάς πρώτος",2:"να ακούς και να ενώνεις ανθρώπους",3:"να λες αυτό που νιώθεις, με χαρά",4:"την υπομονή του χτισίματος, πέτρα πέτρα",5:"ότι η ελευθερία θέλει και ρίζες",6:"να φροντίζεις χωρίς να χάνεσαι",7:"να εμπιστεύεσαι τη σιωπή και την εσωτερική φωνή",8:"ότι η δύναμη είναι ευθύνη",9:"να αφήνεις και να συγχωρείς"};
const WLESSON={1:"το θάρρος να μπαίνεις πρώτος εκεί που οι άλλοι διστάζουν",8:"να κρατάς τη γραμμή όταν όλα γύρω σου καταρρέουν",9:"να πολεμάς για κάτι μεγαλύτερο από σένα"};
const TRACE={1:"μια ανυπομονησία να είσαι εσύ αυτός που ανοίγει τον δρόμο",2:"μια ευαισθησία στη διάθεση των γύρω σου",3:"ένα ταλέντο με τις λέξεις, τα χρώματα ή τη μουσική",4:"την ανάγκη για τάξη και κάτι που να διαρκεί",5:"την ανησυχία όταν μένεις πολύ καιρό στο ίδιο μέρος",6:"το ένστικτο να προστατεύεις το σπίτι και τους δικούς σου",7:"την έλξη για τα μυστήρια και τα βιβλία",8:"ένα ένστικτο για το πώς δουλεύουν τα χρήματα και η εξουσία",9:"μια συμπόνια που δεν εξηγείται εύκολα"};
const WTRACE="μια ψυχραιμία στον κίνδυνο και ένα ένστικτο να υπερασπίζεσαι τους αδύναμους";
const PLACE_FEEL=["Θυμάσαι ακόμη τη μυρωδιά εκείνου του τόπου.","Ήταν μια ζωή γεμάτη δρόμους και πρόσωπα.","Ήταν μια σύντομη αλλά φωτεινή ζωή.","Έζησες πολλά χρόνια και είδες τον κόσμο να αλλάζει.","Εκεί αγάπησες βαθιά για πρώτη φορά.","Ήταν μια ζωή ήσυχη, με πολλή δουλειά των χεριών."];
const THREAD={1:"η ανάγκη να γίνεις ο εαυτός σου, χωρίς άδεια από κανέναν",2:"η αναζήτηση της αληθινής συντροφικότητας",3:"η χαρά της έκφρασης",4:"η επιθυμία να χτίσεις κάτι γερό",5:"η δίψα για ελευθερία και εμπειρία",6:"η αγάπη και η φροντίδα",7:"η αναζήτηση της αλήθειας",8:"η μάχη με τη δύναμη και την ευθύνη",9:"η ολοκλήρωση και η προσφορά στους άλλους",11:"η έμπνευση που φωτίζει άλλους",22:"το όνειρο να χτίσεις κάτι για πολλούς",33:"η αγάπη που γιατρεύει"};
const ZOD={1:"στον Κριό, που κυβερνά ο Άρης",8:"στον Αιγόκερω, που κυβερνά ο Κρόνος",9:"στον Σκορπιό, που παραδοσιακά κυβερνά ο Άρης"};

function hash(s){let h=2166136261;for(const c of s){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){let a=seed||1;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const fmtY=y=>y<0?`${-y} π.Χ.`:String(y);

function livesFor(fn,ln,bd,g){
 g=g==="f"?"f":"m";const gi=g==="f"?1:0;
 const L=letters(fn+ln);const [Y,M,D]=bd.split("-").map(Number);
 const count=single(L.reduce((a,b)=>a+b.v,0)+single(D)+single(M));
 const r=compute(fn,"",ln,bd,today());
 const R=rng(hash(clean(fn+ln)+bd+g));
 const miss=new Set(r.missing);
 // πηγές των ζωών, κατά σειρά: η πιο πρόσφατη = ημέρα γέννησης (το «αποτύπωμα»), μετά Κρυφό Πάθος, Πορεία, Ψυχή, Πεπρωμένο...
 const src=[];const add=(n,why)=>{n=single(n);if(n>=1&&n<=9&&!miss.has(n))src.push({n,why})};
 add(D,`την ημέρα γέννησής σου (${D}${D>9?" → "+single(D):""}), το αποτύπωμα της πιο πρόσφατης ζωής`);
 r.hp.forEach(h=>add(h,`το Κρυφό Πάθος σου (${h}): ο αριθμός που εμφανίζεται πιο συχνά στο όνομά σου, η ικανότητα που έχεις δουλέψει ξανά και ξανά`));
 add(r.lp,`την Πορεία Ζωής σου (${r.lp})`);add(r.su.n,`τον αριθμό της Ψυχής σου (${r.su.n})`);add(r.ex.n,`το Πεπρωμένο σου (${r.ex.n})`);add(r.pe.n,`την Προσωπικότητά σου (${r.pe.n})`);add(r.ma,`την Ολοκλήρωσή σου (${r.ma})`);
 // ζωές καρμικού χρέους (οι παλαιότερες)
 const debts=[...new Set(r.debts)].filter(d=>DEBT[d]);
 // συμπλήρωση με τα πιο συχνά γράμματα του ονόματος
 const cnt={};L.forEach(x=>cnt[x.v]=(cnt[x.v]||0)+1);Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]).forEach(k=>add(+k,`τα γράμματα του ονόματός σου (το ${k} εμφανίζεται ${cnt[k]} φορές)`));
 const plan=[];const nd=Math.min(debts.length,Math.max(0,count-1));
 for(let i=0;plan.length<count-nd;i++){const s=src[i%Math.max(src.length,1)]||{n:1+Math.floor(R()*9),why:"το σύνολο του ονόματός σου"};plan.push(Object.assign({},s))}
 debts.slice(0,nd).forEach(d=>plan.push({debt:d,n:single(d),why:`το καρμικό χρέος ${d} στο προφίλ σου`}));
 // πολεμιστής: όταν ο αριθμός είναι 1 ή 9 (Άρης) ή 8, με πιθανότητα· σίγουρα μία φορά αν η Πορεία/Κρυφό Πάθος/ημέρα είναι 1 ή 9
 const mars=[single(r.lp),single(D),...r.hp].some(n=>n===1||n===9);let warDone=false;
 const used=new Set();let ceil=Y;const out=[];const S=(Y+1700)/plan.length;
 plan.forEach((pl,i)=>{
  const top=i===0?Y-35:ceil-(70+Math.floor(R()*60));const tgt=Y-(i+.5)*S;
  const win=(a,b,k)=>{const strict=k<45;const hi=Math.min(b,top,strict?tgt+.6*S:1e9),lo=Math.max(a,strict?tgt-.6*S:-1e9);return hi<lo?null:[lo,hi]};
  let life=null;
  const wantWar=!pl.debt&&[1,8,9].includes(pl.n)&&((mars&&!warDone&&(pl.n!==8))||R()<.35);
  for(let k=0;k<90&&!life;k++){
   if(wantWar&&k<30){const w=WAR[Math.floor(R()*WAR.length)];const t=w[3+gi];if(!t||used.has(w[0]))continue;const ww=win(w[1],w[2],k*2);if(!ww)continue;
    life={place:w[0],year:Math.round(ww[1]-R()*(ww[1]-ww[0])),role:t,n:pl.n,war:true};continue}
   const p=PLACES[Math.floor(R()*PLACES.length)];if(used.has(p[0]))continue;
   const pw=win(p[1],p[2],k);if(!pw)continue;
   const y=Math.round(pw[1]-R()*(pw[1]-pw[0]));
   let role;if(pl.debt)role=DEBT[pl.debt][g];else{const rs=ROLES[pl.n].filter(x=>(!x[2]||x[2]<=y)&&(!x[3]||y<=x[3]));if(!rs.length)continue;role=rs[Math.floor(R()*rs.length)][gi]}
   life={place:p[0],year:y,role,n:pl.n};
  }
  if(!life){const y=Math.round(Math.min(top,tgt));life={place:"ΕΝΑ ΝΗΣΙ ΤΟΥ ΑΙΓΑΙΟΥ",year:y,role:pl.debt?DEBT[pl.debt][g]:ROLES[pl.n][0][gi],n:pl.n}}
  if(life.war)warDone=true;
  life.debt=pl.debt;life.why=pl.why;life.feel=PLACE_FEEL[Math.floor(R()*PLACE_FEEL.length)];
  used.add(life.place);ceil=life.year;out.push(life);
 });
 return{count,lives:out,r,g};
}
function soulAge(res){const r=res.r;const master=[r.lp,r.ex.n,r.su.n].some(n=>n>9);const c=res.count;
 const a=c<=3?["Νέα ψυχή","Λίγες περάσεις από τη Γη: όλα μοιάζουν ακόμη καινούργια, γι' αυτό μαθαίνεις γρήγορα και με ενθουσιασμό."]:c<=6?["Ώριμη ψυχή","Αρκετές ζωές πίσω σου: ξέρεις τι σημαίνει αγάπη, απώλεια και δουλειά, και τώρα ψάχνεις νόημα."]:["Παλιά ψυχή","Πολλές ζωές πίσω σου: νιώθεις συχνά πιο μεγάλος από την ηλικία σου και οι άλλοι έρχονται σε σένα για συμβουλή."];
 if(master)a[1]+=` Ο κύριος αριθμός ${[r.lp,r.ex.n,r.su.n].find(n=>n>9)} στο προφίλ σου δείχνει ψυχή που επέστρεψε για να διδάξει.`;return a}
function lifeText(l){
 if(l.debt)return `${DEBT[l.debt].why}`;
 const les=l.war&&WLESSON[l.n]?WLESSON[l.n]:LESSON[l.n],tr=l.war?WTRACE:TRACE[l.n];
 return `${l.feel} Εκεί έμαθες ${les}. Σου άφησε ${tr}.`;
}
function whyText(l){return `🔎 Γιατί αυτή η ζωή: βγαίνει από ${l.why}${l.war&&ZOD[l.n]?`· το ${l.n} αντιστοιχεί ${ZOD[l.n]}: γι' αυτό εδώ ήσουν πολεμιστής`:""}.`}

// ----- UI -----
const sec=document.createElement("section");sec.className="view";sec.id="v-lives";
sec.innerHTML=`<div class="card lv-form"><div class="lv-k">ΠΡΟΣΩΠΟ</div><select id="lvPick" class="lv-sel"></select><div class="lv-k">ΟΝΟΜΑ</div><input id="lvFn" autocomplete="off" placeholder="π.χ. Άννα"><div class="lv-k">ΕΠΩΝΥΜΟ</div><input id="lvLn" autocomplete="off" placeholder="π.χ. Παπαδοπούλου"><div class="lv-k">ΗΜΕΡΟΜΗΝΙΑ ΓΕΝΝΗΣΗΣ</div><input id="lvBd" type="date"><div class="lv-k">ΦΥΛΟ</div><div class="lv-g"><button data-g="m" class="on">Άνδρας</button><button data-g="f">Γυναίκα</button></div><div style="text-align:center;margin-top:14px"><button class="lv-play" id="lvGo" aria-label="Ξεκίνα">▶</button></div><div class="lv-err" id="lvErr"></div></div><div id="lvOut"></div>`;
document.querySelector("main").appendChild(sec);
const css=document.createElement("style");css.textContent=`
.lv-form{background:#f1ebdd;color:#2a2418;border:0;padding:22px 22px 16px}.lv-form input{background:transparent;border:0;border-bottom:1px solid #b9ad94;border-radius:0;color:#2a2418;font-size:20px;padding:8px 2px;width:100%}.lv-k{font-size:11px;letter-spacing:3px;color:#7d715a;margin-top:12px}
.lv-play{width:58px;height:58px;border-radius:50%;background:#1a1714;color:#fff;font-size:22px;padding:0}.lv-err{color:#b3261e;font-size:13px;text-align:center;min-height:16px;margin-top:6px}
.lv-stage{background:#121212;color:#fff;border-radius:18px;padding:26px 18px 20px;text-align:center;margin-bottom:12px}.lv-t{font-size:12px;letter-spacing:4px;opacity:.85}.lv-n{font-size:120px;font-weight:800;line-height:1.05;margin:14px 0 6px;font-variant-numeric:tabular-nums}.lv-hr{width:110px;height:1px;background:#555;margin:0 auto 16px}
.lv-life{font-size:14px;letter-spacing:.6px;margin:12px 0;opacity:0;transform:translateY(8px);transition:all .7s;cursor:pointer}.lv-life.on{opacity:1;transform:none}.lv-life small{display:block;font-size:13px;letter-spacing:0;opacity:.75;margin-top:4px;line-height:1.45;display:none}.lv-life.open small{display:block}
.lv-sum{opacity:0;transition:opacity 1s}.lv-sum.on{opacity:1}.lv-note{font-size:12px;color:var(--muted);text-align:center;padding:0 10px}
.lv-sel{width:100%;background:transparent;border:0;border-bottom:1px solid #b9ad94;border-radius:0;color:#2a2418;font-size:17px;padding:8px 2px}.lv-g{display:flex;gap:8px;margin-top:8px}.lv-g button{flex:1;background:transparent;color:#2a2418;border:1px solid #b9ad94;border-radius:20px;padding:8px}.lv-g button.on{background:#1a1714;color:#fff;border-color:#1a1714}.lv-why{display:block;font-size:12px;opacity:.6;margin-top:6px}
.lv-hero{display:block;width:100%;background:#121212;color:#fff;border-radius:14px;padding:14px;font-size:16px;margin-bottom:12px;text-align:center}`;
document.head.appendChild(css);
// κουμπί στο Προφίλ και στα Εργαλεία
document.querySelector("#v-calc").insertAdjacentHTML("afterbegin",`<button class="lv-hero" id="lvHero">🕯 Πόσες ζωές έχεις ζήσει πριν από αυτή;</button>`);
$("lvHero").onclick=()=>openLives();
$("toolTabs").insertAdjacentHTML("afterbegin",`<button class="ghost" data-lives="1">🕯 Προηγούμενες ζωές</button>`);
$("toolTabs").addEventListener("click",e=>{if(e.target.closest("[data-lives]")){e.stopPropagation();openLives()}},true);

let lvG=store.get("ar_lv_g",{});
function fillPick(sel){const opts=people.map((p,i)=>`<option value="${i}">${esc([p.fn,p.ln].join(" "))}</option>`).join("");$("lvPick").innerHTML=opts+`<option value="x">— άλλο όνομα —</option>`;$("lvPick").value=sel}
function setG(g){document.querySelectorAll(".lv-g button").forEach(b=>b.classList.toggle("on",b.dataset.g===g))}
function curG(){const b=document.querySelector(".lv-g button.on");return b?b.dataset.g:"m"}
function loadPerson(p){$("lvFn").value=p?p.fn||"":"";$("lvLn").value=p?p.ln||"":"";$("lvBd").value=p?p.bd||"":"";setG(p&&lvG[p.fn+"|"+p.ln+"|"+p.bd]||"m")}
function openLives(){
 // πάντα παίρνει το πρόσωπο που είναι τώρα στο Προφίλ· αλλιώς το ⭐ «εγώ»
 const fn=$("fn").value.trim(),ln=$("ln").value.trim(),bd=$("bd").value;
 let idx=people.findIndex(p=>p.fn===fn&&p.ln===ln&&p.bd===bd);
 if(fn&&bd){fillPick(idx>=0?String(idx):"x");loadPerson({fn,ln,bd})}
 else{const me=Math.min(store.get("ar_me",0),people.length-1);fillPick(people.length?String(me):"x");loadPerson(people[me]||null)}
 $("lvOut").innerHTML="";show("lives");
}
$("lvPick").onchange=()=>{const v=$("lvPick").value;loadPerson(v==="x"?null:people[+v]);$("lvOut").innerHTML=""};
document.querySelector(".lv-g").onclick=e=>{const b=e.target.closest("[data-g]");if(b){setG(b.dataset.g);$("lvOut").innerHTML=""}};
["lvFn","lvLn","lvBd"].forEach(i=>$(i).addEventListener("input",()=>{$("lvOut").innerHTML=""}));
let timers=[];const later=(f,ms)=>timers.push(setTimeout(f,ms));
function tick(f){try{const a=window._lvA||(window._lvA=new (window.AudioContext||window.webkitAudioContext)());const o=a.createOscillator(),g=a.createGain();o.frequency.value=f;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.08,a.currentTime);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+.25);o.start();o.stop(a.currentTime+.26)}catch(e){}}
let last=null;
$("lvGo").onclick=()=>{
 const fn=$("lvFn").value.trim(),ln=$("lvLn").value.trim(),bd=$("lvBd").value;
 if(!fn||!bd){$("lvErr").textContent="Γράψε όνομα και ημερομηνία γέννησης";return}
 if(!letters(fn+ln).length){$("lvErr").textContent="Γράψε το όνομα με ελληνικά ή λατινικά γράμματα";return}
 $("lvErr").textContent="";timers.forEach(clearTimeout);timers=[];
 const g=curG();lvG[fn+"|"+ln+"|"+bd]=g;store.set("ar_lv_g",lvG);const res=livesFor(fn,ln,bd,g);last={fn,ln,bd,...res};
 $("lvOut").innerHTML=`<div class="lv-stage"><div class="lv-t">ΑΡΙΘΜΟΣ ΠΡΟΗΓΟΥΜΕΝΩΝ ΖΩΩΝ</div><div style="font-size:12px;opacity:.6;margin-top:4px">οι μετενσαρκώσεις της ψυχής σου πριν από αυτή τη ζωή</div><div class="lv-n" id="lvN">0</div><div class="lv-hr"></div><div id="lvList"></div></div><div id="lvSum" class="lv-sum"></div>`;
 $("lvOut").scrollIntoView({behavior:"smooth"});
 let i=0;const step=()=>{i++;$("lvN").textContent=i;tick(300+i*40);if(i<res.count)later(step,420+i*60);else later(showLives,900)};later(step,500);
 function showLives(){res.lives.forEach((l,k)=>later(()=>{$("lvList").insertAdjacentHTML("beforeend",`<div class="lv-life" data-k="${k}">${l.war||l.debt===19?"⚔ ":""}${esc(l.place)}, ${fmtY(l.year)}: ${esc(l.role)}<small>${esc(lifeText(l))}<span class="lv-why">${esc(whyText(l))}</span></small></div>`);requestAnimationFrame(()=>$("lvList").lastElementChild.classList.add("on"));tick(520)},k*1100));
  later(summary,res.lives.length*1100+600)}
 function summary(){const r=res.r;const th=THREAD[r.su.n]||THREAD[single(r.su.n)];
  const sa=soulAge(res);$("lvSum").innerHTML=`<div class="card"><h2>🔄 ${res.count} ${res.count===1?"μετενσάρκωση":"μετενσαρκώσεις"} · ${sa[0]}</h2><p style="margin:4px 0 8px">Η ψυχή σου έχει περάσει <b>${res.count} ${res.count===1?"φορά":"φορές"}</b> από τη Γη πριν από αυτή τη ζωή· αυτή είναι η ${res.count+1}η. ${sa[1]}</p><p class="muted" style="margin:4px 0 8px">Πώς βγαίνει: τα γράμματα του ονόματος + ημέρα + μήνας γέννησης, αναγμένα σε ένα ψηφίο (${res.count}).</p></div><div class="card"><h2>🧵 Το νήμα που ενώνει τις ζωές σου</h2><p style="margin:4px 0 8px">Η Ψυχή σου (<b>${r.su.n}</b>) δείχνει τι γυρίζει να ξαναβρεί κάθε φορά: <b>${th}</b>.</p>
  ${r.debts.length?`<p style="margin:4px 0 8px">⚖️ Ο αριθμός <b>${r.debts.join(", ")}</b> στο προφίλ σου είναι <b>καρμικό χρέος</b>: κάτι που έμεινε μισό από πριν και αυτή η ζωή σού δίνει την ευκαιρία να το κλείσεις.</p>`:""}
  ${r.missing.length?`<p style="margin:4px 0 8px">📘 Τα ψηφία που λείπουν από το όνομά σου (<b>${r.missing.join(", ")}</b>) δείχνουν ενέργειες που <b>δεν έζησες</b> στις προηγούμενες ζωές σου. Γι' αυτό δεν εμφανίζονται παραπάνω: είναι τα καινούργια μαθήματα αυτής της ζωής.</p>`:""}
  <p class="muted" style="margin:4px 0 8px">Πάτα πάνω σε κάθε ζωή για να δεις τι έμαθες εκεί και από ποιον αριθμό σου βγαίνει.</p>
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
 x.fillStyle="#aaa";x.font="500 34px -apple-system,Helvetica,Arial";x.fillText(`${last.count} μετενσαρκώσεις · ${soulAge(last)[0]}`,540,720);x.fillStyle="#555";x.fillRect(420,760,240,2);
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
