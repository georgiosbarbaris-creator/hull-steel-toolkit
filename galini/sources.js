/* Sosiego: sources layer – published research and official health guidance behind each technique.
   Loaded last. Every technique in TECH must have an entry in WHY (checked by tools/sosiego_sources_check.js).
   Links open outside the app (Safari); nothing is fetched by the app itself. */
"use strict";
(function(){
const L=(el,en)=>t(el,en);

/* a = authors/organisation, y = year, ti = title, j = journal/site, u = link, s = what it says */
const SRC={
 tap:{a:"Gilomen S.A., Lee C.W.",y:"2015",ti:"The efficacy of acupoint stimulation in the treatment of psychological distress: A meta-analysis",j:"Journal of Behavior Therapy and Experimental Psychiatry, 48, 140–148",u:"https://doi.org/10.1016/j.jbtep.2015.03.012",
  s:{el:"18 τυχαιοποιημένες μελέτες με 921 άτομα: κατά μέσο όρο μέτρια μείωση της ψυχικής δυσφορίας με το tapping. Οι συγγραφείς τονίζουν ότι οι μελέτες έχουν αδυναμίες και ότι δεν είναι σαφές αν βοηθούν τα ίδια τα σημεία ή τα υπόλοιπα στοιχεία της πρακτικής.",
     en:"18 randomised trials with 921 people: on average a moderate reduction in psychological distress with tapping. The authors stress that the studies have weaknesses and that it is unclear whether the points themselves help, or the other parts of the practice."}},
 press:{a:"Au D.W.H., Tsang H.W.H., Ling P.P.M., et al.",y:"2015",ti:"Effects of acupressure on anxiety: a systematic review and meta-analysis",j:"Acupuncture in Medicine, 33(5), 353–359",u:"https://pubmed.ncbi.nlm.nih.gov/26002571/",
  s:{el:"Η πίεση σε σημεία του σώματος φάνηκε να ανακουφίζει άμεσα το άγχος πριν από ιατρικές πράξεις, σε σύγκριση με εικονική πίεση. Τα ευρήματα στις σωματικές μετρήσεις ήταν αντικρουόμενα.",
     en:"Pressure on body points appeared to give immediate relief of anxiety before medical procedures, compared with sham pressure. Findings on physical measurements were conflicting."}},
 rate:{a:"Tanner",y:"2012",ti:"Validity of Global Physical and Emotional SUDS",j:"Applied Psychophysiology and Biofeedback, 37(1), 31–34",u:"https://link.springer.com/article/10.1007/s10484-011-9174-x",
  s:{el:"Σε 182 άτομα μιας ψυχολογικής κλινικής, η απλή αριθμητική βαθμολόγηση της δυσφορίας συμφωνούσε με άλλες μετρήσεις. Σε αυτή την ιδέα στηρίζεται η μέτρηση 0–10.",
     en:"In 182 people at a psychology clinic, a simple number rating of distress agreed with other measures. The 0–10 rating rests on this idea."}},
 kind:{a:"Han A., Kim T.H.",y:"2023",ti:"Effects of Self-Compassion Interventions on Reducing Depressive Symptoms, Anxiety, and Stress: A Meta-Analysis",j:"Mindfulness, 14, 1553–1581",u:"https://link.springer.com/article/10.1007/s12671-023-02148-x",
  s:{el:"56 τυχαιοποιημένες μελέτες: οι ασκήσεις καλοσύνης προς τον εαυτό είχαν μικρή έως μέτρια επίδραση στο άγχος, στο στρες και στα καταθλιπτικά συμπτώματα. Πολλές μελέτες είχαν υψηλό κίνδυνο μεροληψίας.",
     en:"56 randomised trials: self-compassion exercises had small to medium effects on anxiety, stress and depressive symptoms. Many of the trials had a high risk of bias."}},
 breath:{a:"Fincham G.W., Strauss C., Montero-Marin J., Cavanagh K.",y:"2023",ti:"Effect of breathwork on stress and mental health: A meta-analysis of randomised-controlled trials",j:"Scientific Reports, 13, 432",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC9828383/",
  s:{el:"12 τυχαιοποιημένες μελέτες με 785 ενήλικες: οι ασκήσεις αναπνοής συνδέθηκαν με μικρή έως μέτρια μείωση του στρες. Οι συγγραφείς συνιστούν προσοχή, γιατί χρειάζονται πιο αυστηρές μελέτες.",
     en:"12 randomised trials with 785 adults: breathing exercises were linked to a small-to-medium reduction in stress. The authors urge caution, as more rigorous studies are needed."}},
 ground:{a:"NHS inform (Scotland)",y:"2025",ti:"Grounding exercises",j:"nhsinform.scot",u:"https://www.nhsinform.scot/healthy-living/mental-wellbeing/breathing-and-relaxation-exercises/grounding-exercises",
  s:{el:"Επίσημη οδηγία για την άσκηση 5-4-3-2-1 (βλέπω, αγγίζω, ακούω, μυρίζω, γεύομαι), όταν το άγχος ή το στρες γίνεται υπερβολικό.",
     en:"Official guidance on the 5-4-3-2-1 exercise (see, feel, hear, smell, taste) for when anxiety or stress feels overwhelming."}},
 concrete:{a:"Watkins E.R., Moberly N.J.",y:"2009",ti:"Concreteness training reduces dysphoria: A pilot proof-of-principle study",j:"Behaviour Research and Therapy, 47(1), 48–53",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC2807031",
  s:{el:"Μικρή πιλοτική μελέτη: επτά μέρες καθημερινής εξάσκησης στο να σκέφτεσαι συγκεκριμένα, μαζί με χαλάρωση, μείωσαν τα καταθλιπτικά συμπτώματα περισσότερο από τη χαλάρωση μόνη της.",
     en:"Small pilot study: seven days of daily practice in thinking concretely, together with relaxation, reduced depressive symptoms more than relaxation alone."}},
 specific:{a:"Erten M.N., Brown A.D.",y:"2018",ti:"Memory Specificity Training for Depression and Posttraumatic Stress Disorder: A Promising Therapeutic Intervention",j:"Frontiers in Psychology, 9, 419",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC5892288/",
  s:{el:"Ανασκόπηση για την εξάσκηση στην ανάκληση συγκεκριμένων στιγμών αντί για γενικές αναμνήσεις. Τα πρώτα ευρήματα είναι ενθαρρυντικά, αλλά οι συγγραφείς τα χαρακτηρίζουν πολύ προκαταρκτικά.",
     en:"Review of training people to recall specific moments instead of general memories. Early findings are encouraging, but the authors call them very preliminary."}},
 words:{a:"Kircanski K., Lieberman M.D., Craske M.G.",y:"2012",ti:"Feelings Into Words: Contributions of Language to Exposure Therapy",j:"Psychological Science, 23(10), 1086–1091",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4721564/",
  s:{el:"88 άτομα με φόβο για τις αράχνες: όσοι έβαζαν σε λέξεις αυτό που ένιωθαν είχαν μικρότερη σωματική αντίδραση φόβου μία εβδομάδα μετά. Ο φόβος που δήλωναν οι ίδιοι δεν διέφερε.",
     en:"88 people afraid of spiders: those who put their feelings into words had a smaller bodily fear response one week later. The fear they reported themselves did not differ."}},
 expo:{a:"American Psychological Association",y:"2025",ti:"Prolonged Exposure (PE)",j:"Clinical Practice Guideline for the Treatment of PTSD, apa.org",u:"https://www.apa.org/ptsd-guideline/treatments/prolonged-exposure.html",
  s:{el:"Περιγράφει θεραπεία όπου ο άνθρωπος διηγείται το γεγονός με λεπτομέρειες, ηχογραφείται και ακούει την ηχογράφηση ανάμεσα στις συνεδρίες. Γίνεται με εκπαιδευμένο θεραπευτή. Το Sosiego δεν είναι αυτή η θεραπεία: για τραυματικά γεγονότα δούλεψε με επαγγελματία.",
     en:"Describes a therapy in which a person tells the event in detail, is recorded, and listens to the recording between sessions. It is done with a trained therapist. Sosiego is not this therapy: for traumatic events, work with a professional."}},
 distance:{a:"Ayduk Ö., Kross E.",y:"2010",ti:"From a distance: Implications of spontaneous self-distancing for adaptive self-reflection",j:"Journal of Personality and Social Psychology, 98(5), 809–829",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC2881638/",
  s:{el:"Όσοι θυμούνταν μια αρνητική εμπειρία σαν παρατηρητές, από απόσταση, είχαν μικρότερη συναισθηματική αντίδραση. Η μελέτη δείχνει συσχέτιση, όχι αιτία.",
     en:"People who looked back on a negative experience as observers, from a distance, had a smaller emotional reaction. The study shows an association, not a cause."}},
 ptsd:{a:"NHS 111 Wales",y:"",ti:"Post-traumatic stress disorder (PTSD)",j:"111.wales.nhs.uk",u:"https://111.wales.nhs.uk/encyclopaedia/p/article/posttraumaticstressdisorder(ptsd)/",
  s:{el:"Πότε να μιλήσεις με γιατρό μετά από τραυματικό γεγονός και ποιες θεραπείες συνιστώνται.",
     en:"When to see a doctor after a traumatic event, and which treatments are recommended."}},
 pain:{a:"Hilton L., Hempel S., Ewing B.A., et al.",y:"2016",ti:"Mindfulness Meditation for Chronic Pain: Systematic Review and Meta-analysis",j:"Annals of Behavioral Medicine",u:"https://www.rand.org/pubs/external_publications/EP66661.html",
  s:{el:"38 τυχαιοποιημένες μελέτες: ο διαλογισμός ενσυνειδητότητας (ήρεμη παρατήρηση της στιγμής) συνδέθηκε με μικρή μείωση του χρόνιου πόνου. Η ποιότητα των στοιχείων ήταν χαμηλή.",
     en:"38 randomised trials: mindfulness meditation (calmly observing the moment) was linked to a small decrease in chronic pain. The quality of the evidence was low."}},
 chest:{a:"NHS (UK)",y:"",ti:"Chest pain",j:"nhs.uk",u:"https://www.nhs.uk/symptoms/chest-pain/",
  s:{el:"Πότε ο πόνος στο στήθος, η δύσπνοια ή η ζάλη θέλουν άμεσα ασθενοφόρο.",
     en:"When chest pain, breathlessness or light-headedness needs an ambulance immediately."}},
 sleep:{a:"NHS (UK), Every Mind Matters",y:"",ti:"Fall asleep faster and sleep better",j:"nhs.uk",u:"https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/how-to-fall-asleep-faster-and-sleep-better/",
  s:{el:"Επίσημες συμβουλές: ήρεμη ρουτίνα πριν τον ύπνο, ασκήσεις αναπνοής, γράψιμο όσων σε απασχολούν.",
     en:"Official advice: a calm bedtime routine, breathing exercises, writing down your worries."}},
 urge:{a:"Bowen S., Marlatt A.",y:"2009",ti:"Surfing the urge: brief mindfulness-based intervention for college student smokers",j:"Psychology of Addictive Behaviors, 23(4), 666–671",u:"https://pubmed.ncbi.nlm.nih.gov/20025372/",
  s:{el:"123 φοιτητές που κάπνιζαν: όσοι έμαθαν να βλέπουν τη λαχτάρα σαν κύμα κάπνισαν λιγότερο την επόμενη εβδομάδα. Η ίδια η λαχτάρα δεν διέφερε ανάμεσα στις ομάδες.",
     en:"123 students who smoked: those taught to watch a craving like a wave smoked less over the next week. The craving itself did not differ between the groups."}},
 goal:{a:"Wang G., Wang Y., Gai X.",y:"2021",ti:"A Meta-Analysis of the Effects of Mental Contrasting With Implementation Intentions on Goal Attainment",j:"Frontiers in Psychology, 12, 565202",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8149892/",
  s:{el:"24 μελέτες: όταν σκέφτεσαι τον στόχο σου μαζί με το εμπόδιο και φτιάχνεις ένα σχέδιο, βοηθιέσαι λίγο έως μέτρια να τον πετύχεις. Η πραγματική επίδραση μπορεί να είναι μικρότερη.",
     en:"24 studies: thinking of your goal together with the obstacle, and making a plan, gives small-to-medium help in reaching it. The true effect may be smaller."}},
 kids:{a:"Newcastle Hospitals NHS Foundation Trust",y:"",ti:"Managing anxiety in your child",j:"newcastle-hospitals.nhs.uk",u:"https://www.newcastle-hospitals.nhs.uk/services/great-north-childrens-hospital/childrens-health-psychology/resources/managing-anxiety-in-your-child/",
  s:{el:"Οδηγίες για γονείς: άκουσε τις ανησυχίες του παιδιού, κάντε μαζί ασκήσεις χαλάρωσης και αναπνοής, και μίλησε με τον γιατρό όταν το άγχος επιμένει.",
     en:"Guidance for parents: listen to your child's worries, do relaxation and breathing exercises together, and talk to a doctor when anxiety persists."}}
};

/* technique id → what the sources support + which sources */
const WHY={
 recipe:[["Το tapping σε σημεία, η μέτρηση της έντασης, η φράση καλοσύνης και η ανάσα.","Tapping on points, rating intensity, the kindness phrase and the breath."],["tap","press","rate","kind","breath"]],
 scripts:[["Το tapping με οδηγό, η φράση καλοσύνης, και ειδικά για τον ύπνο και τη λαχτάρα.","Guided tapping, the kindness phrase, and sleep and cravings in particular."],["tap","kind","sleep","urge"]],
 studio:[["Η διήγηση με φωνή και το άκουσμα της ηχογράφησης.","Telling the story aloud and listening to the recording."],["expo","words","tap"]],
 sos:[["Η άσκηση 5-4-3-2-1 και η αργή αναπνοή.","The 5-4-3-2-1 exercise and slow breathing."],["ground","breath"]],
 tables:[["Το πέρασμα από το γενικό θέμα σε συγκεκριμένες στιγμές.","Moving from a general issue to specific moments."],["specific","concrete","tap"]],
 short:[["Το tapping σε σημεία και η μέτρηση της έντασης.","Tapping on points and rating intensity."],["tap","press","rate"]],
 specific:[["Το να σκέφτεσαι συγκεκριμένα αντί για γενικά.","Thinking in specifics rather than generalities."],["concrete","specific"]],
 aspects:[["Το να ξεχωρίζεις και να ονομάζεις αυτό που νιώθεις.","Telling apart and naming what you feel."],["words","specific"]],
 movie:[["Το αργό ξαναπέρασμα μιας δύσκολης στιγμής.","Going back over a hard moment slowly."],["expo","tap","ptsd"]],
 story:[["Η διήγηση με φωνή και το να βάζεις σε λέξεις αυτό που νιώθεις.","Telling it aloud and putting feelings into words."],["expo","words","tap"]],
 tearless:[["Το να βλέπεις μια δύσκολη στιγμή από απόσταση, και πότε χρειάζεται επαγγελματίας.","Looking at a hard moment from a distance, and when a professional is needed."],["distance","tap","ptsd"]],
 sneak:[["Το να πλησιάζεις ένα δύσκολο θέμα από απόσταση.","Approaching a hard issue from a distance."],["distance","tap","ptsd"]],
 pain:[["Η ήρεμη παρατήρηση της σωματικής αίσθησης. Ο πόνος θέλει πρώτα ιατρική εξέταση.","Calmly observing a body sensation. Pain needs a medical check first."],["pain","tap","chest"]],
 detective:[["Οι ερωτήσεις που οδηγούν σε συγκεκριμένες στιγμές.","Questions that lead to specific moments."],["specific","concrete"]],
 ppp:[["Η σύντομη καθημερινή εξάσκηση πάνω σε συγκεκριμένες στιγμές.","Short daily practice on specific moments."],["concrete","tap"]],
 pr:[["Το να γίνεσαι πιο συγκεκριμένος, η καλοσύνη προς τον εαυτό, και πότε να μιλήσεις με γιατρό.","Getting more specific, kindness to yourself, and when to talk to a doctor."],["concrete","kind","ptsd"]],
 breath:[["Οι ασκήσεις αναπνοής, και πότε η δύσπνοια είναι επείγουσα.","Breathing exercises, and when breathlessness is an emergency."],["breath","chest"]],
 borrow:[["Το tapping μαζί με οδηγό.","Tapping along with a guide."],["tap","rate"]],
 tail:[["Το να κοιτάς τον στόχο σου μαζί με το εμπόδιο.","Looking at your goal together with the obstacle."],["goal","tap"]],
 test:[["Το ξαναπέρασμα της στιγμής και η νέα μέτρηση. Για τραυματικά γεγονότα, μόνο με επαγγελματία.","Going back over the moment and re-rating. For traumatic events, only with a professional."],["expo","rate","ptsd"]],
 kids:[["Η βοήθεια από τον γονιό και πότε χρειάζεται γιατρός.","Help from a parent and when a doctor is needed."],["kids"]]
};

const css=`
.srcbox{border:1px solid var(--line);border-left:4px solid var(--pri);border-radius:10px;padding:10px 12px;margin:14px 0}
.srcbox h3{margin:0 0 4px}
.src{padding:10px 0;border-top:1px solid var(--line);font-size:14.5px;overflow-wrap:anywhere}
.src a{font-weight:600}.src p{margin:4px 0 0}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

const NOTE=()=>`<div class="warn">${L("Το Sosiego είναι εργαλείο αυτοβοήθειας. <b>Δεν αντικαθιστά γιατρό ή ψυχολόγο.</b> Μίλησε με επαγγελματία υγείας πριν πάρεις απόφαση για την υγεία σου.","Sosiego is a self-help tool. It <b>does not replace a doctor or psychologist.</b> Talk to a health professional before making any decision about your health.")}</div>`;
const srcHTML=k=>{const x=SRC[k];return `<div class="src" data-src="${k}"><a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.ti)} ↗</a><br><small class="muted">${esc(x.a)}${x.y?" ("+x.y+")":""}. ${esc(x.j)}</small><p>${tx(x.s)}</p></div>`};
const allBtn=id=>`<button class="big ghost" id="${id}">📚 ${L("Όλες οι πηγές","All sources")}</button>`;

let BACK=null; // where "back" returns to
function sourcesPage(back){
 BACK=typeof back==="function"?back:null;
 stopRun();setNav("");CUR="sources";window.scrollTo(0,0);
 app.innerHTML=`<div class="card"><button class="ghost" id="srcBk">← ${L("Πίσω","Back")}</button>
 <h2 style="margin-top:10px">📚 ${L("Πηγές & έρευνα","Sources & research")}</h2>
 <p>${L("Δημοσιευμένες έρευνες και επίσημες οδηγίες υγείας πάνω στις ιδέες που χρησιμοποιούν οι τεχνικές. Πάτα έναν τίτλο για να ανοίξει η πηγή στον browser (θέλει internet).","Published research and official health guidance on the ideas the techniques use. Tap a title to open the source in your browser (needs internet).")}</p>
 <p>${L("Οι έρευνες αφορούν τις γενικές ιδέες. Δεν δοκίμασαν το ίδιο το Sosiego, και τα στοιχεία για το tapping είναι ακόμα περιορισμένα.","The research is about the general ideas. It did not test Sosiego itself, and the evidence on tapping is still limited.")}</p>
 ${NOTE()}${Object.keys(SRC).map(srcHTML).join("")}</div>
 <div class="card"><h2>🧰 ${L("Ανά τεχνική","By technique")}</h2><div class="tlist">${TECH.map(x=>`<div class="t" data-id="${x.id}"><div class="ic">${x.ic}</div><div><b>${esc(tx(x.n))}</b><small>${esc(L(WHY[x.id][0][0],WHY[x.id][0][1]))}</small></div></div>`).join("")}</div></div>`;
 $("#srcBk").onclick=()=>BACK?BACK():show("home");
 document.querySelectorAll(".tlist .t").forEach(e=>e.onclick=()=>techPage(e.dataset.id));
}
window.GAL_sources=sourcesPage;window.GAL_SRC=SRC;window.GAL_WHY=WHY;

/* 1. every technique page: its own sources, with links */
const _techPage=techPage;
techPage=function(id){
 _techPage(id);const w=WHY[id],card=app.querySelector(".card");if(!w||!card)return;
 card.insertAdjacentHTML("beforeend",`<div class="srcbox" id="techSrc"><h3>📚 ${L("Πηγές για αυτή την τεχνική","Sources for this technique")}</h3><p class="muted" style="margin:0 0 8px">${esc(L(w[0][0],w[0][1]))}</p>${w[1].map(srcHTML).join("")}</div>${NOTE()}${allBtn("srcAll")}`);
 $("#srcAll").onclick=()=>sourcesPage(()=>techPage(id));
};
/* 2. top of the technique list, points page and voice sessions */
const topBtn=(id,back)=>{const c=app.querySelector(".card");if(!c)return;c.insertAdjacentHTML("beforeend",allBtn(id));$("#"+id).onclick=()=>sourcesPage(back)};
const _techList=techList;
techList=function(){_techList();const l=app.querySelector(".tlist");if(!l)return;
 l.insertAdjacentHTML("beforebegin",`<button class="big ghost" id="srcList">📚 ${L("Πηγές & έρευνα για τις τεχνικές","Sources & research for the techniques")}</button>`);$("#srcList").onclick=()=>sourcesPage(()=>show("tech"))};
const _points=pointsPage;
pointsPage=function(sel){_points(sel);topBtn("srcPts",()=>show("points"))};
/* 3. home */
const _home=homePage;
homePage=function(){_home();const m=app.querySelector(".homeMain")||app.querySelector(".card");if(!m)return;
 m.insertAdjacentHTML("beforeend",allBtn("srcHome").replace(L("Όλες οι πηγές","All sources"),L("Πηγές & έρευνα","Sources & research")));$("#srcHome").onclick=()=>sourcesPage()};
/* 4. header button, on every screen (also before the terms are accepted) */
const hb=document.createElement("button");hb.className="hbtn";hb.id="srcBtn";hb.textContent="📚";$("#legalBtn").after(hb);
hb.onclick=()=>sourcesPage();
const _chrome=chrome;chrome=function(){_chrome();hb.setAttribute("aria-label",L("Πηγές & έρευνα","Sources & research"))};
/* language switch while on this page */
const _show=show;
show=function(v){if(v==="sources"){sourcesPage(BACK);return}_show(v)};
chrome();show(CUR);
})();
