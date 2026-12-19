/* Superintendent's Habit 1.0 — © 2026 Barbaris Maritime · Created by Capt. George Barbaris
   Offline. All data stays on this device (localStorage + IndexedDB for photos). */
"use strict";
const VER="1.0";
const BM_SVG=`<svg viewBox="0 0 64 64" width="30" height="30" aria-label="Barbaris Maritime"><circle cx="32" cy="32" r="30" fill="#0f2d4a" stroke="#fff" stroke-width="3"/><circle cx="32" cy="32" r="24" fill="none" stroke="#d62828" stroke-width="1.5"/><text x="32" y="41" text-anchor="middle" font-family="Georgia,serif" font-size="24" font-weight="700"><tspan fill="#e63030">B</tspan><tspan fill="#fff">M</tspan></text></svg>`;
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const n=v=>{const x=parseFloat(String(v??"").replace(",","."));return isFinite(x)?x:0};
const f=(v,d=2)=>Number(v).toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const fd=d=>d?String(d).split("-").reverse().join("."):"–";
const days=d=>d?Math.round((new Date(d+"T00:00:00")-new Date(today()+"T00:00:00"))/864e5):null;

/* ---------- i18n ---------- */
const L={en:{
tHome:"Vessel",tInsp:"Inspect",tJobs:"Jobs",tSteel:"Steel",tCerts:"Certs",
welcome:"Welcome",welcomeTx:"Your pocket office for ship inspections, job orders, hull steel and certificates. Works offline, data stays on this phone.",
addVessel:"Add vessel",editVessel:"Edit vessel",vessel:"Vessel",name:"Name",imo:"IMO",type:"Type",flag:"Flag",cls:"Class",built:"Built (year)",dwt:"DWT",
bulk:"Bulk carrier",tanker:"Tanker",general:"General cargo",save:"Save",cancel:"Cancel",del:"Delete",close:"Close",confirmDel:"Delete? This cannot be undone.",
openJobs:"Open jobs",overdue:"Overdue",certsDue:"Certs ≤90 d",renew:"UT renew",quick:"Quick actions",newTp:"Third-party pre-inspection",newJob:"New job order",newUt:"New UT reading",
settings:"Settings",company:"Company name on reports",me:"Your name / rank on reports",lang:"Language",backup:"Backup (with photos)",restore:"Restore",about:"About",
aboutTx:"Superintendent's Habit by Barbaris Maritime. Created by Capt. George Barbaris, Master Mariner. A working tool for superintendents, Masters and officers. It does not replace class, flag or company requirements: always verify with the applicable rules.",
tpNote:"The third-party checklist is our own guidance on what an independent vetting inspector typically looks for. It is not affiliated with or endorsed by any vetting company.",
inspections:"Inspections",newInsp:"New inspection",itype:"Inspection type",tp:"Third-party (vetting) pre-inspection",psc:"PSC readiness",own:"Superintendent inspection",
date:"Date",port:"Port",inspector:"Inspector",geared:"Geared (cranes on board)",grain:"Grain trade (grain & fumigation)",start:"Start",
ok:"OK",finding:"Finding",na:"N/A",checks:"What to check",note:"Note",photo:"Photo",camera:"📷 Camera",library:"🖼️ Library",
mkJob:"➕ Job order",openJob:"Job",allJobs:"Create job orders for all findings",findings:"Findings",done:"done",
pdfRep:"📄 PDF report",shareTx:"📤 Share text",keyItem:"key item",addFinding:"➕ Add finding",noInsp:"No inspections yet.",
jobs:"Job orders",filterOpen:"Open",filterOver:"Overdue",filterDone:"Done",filterAll:"All",search:"Search",noJobs:"No job orders.",
title:"Job (short)",desc:"Description / yard spec",area:"Area",prio:"Priority",resp:"Responsible",src:"Source",ref:"Reference",given:"Given",due:"Due",status:"Status",closed:"Closed",spares:"Spares / PO",
before:"Before",after:"After",pdfJobs:"📄 Job Order List",csv:"📊 CSV",txt:"📤 Text",
High:"High",Normal:"Normal",Low:"Low",Open:"Open","In progress":"In progress",Done:"Done",Verified:"Verified",
ut:"UT gauging",calc:"Steel calc",loc:"Location",pos:"Frame / position",mem:"Member",cat:"Category",t0:"Original t (mm)",rd:"Readings (mm, space separated)",
allow:"Allowable % (override)",tren:"Renewal t (CSR, mm)",LxW:"Extent L × W (m)",addReading:"Add reading",update:"Update",steelJob:"➕ Steel job",limits:"Allowable diminution % per category",useMin:"Judge on minimum reading (not mean)",
utHelp:"Diminution % = (t₀ − t) / t₀. OK below 75% of allowable; Substantial from 75% to 100%; Renew above allowable. With CSR renewal t: Renew if t ≤ t_ren, Substantial if t ≤ t_ren + 0.5 mm. Defaults are indicative: enter the class limits of each ship. The class surveyor decides.",
pdfUt:"📄 UT report",items:"Items",addItem:"Add item",price:"Owners' price / t",yprice:"Yard price / t",cur:"Currency",dens:"Density t/m³",allowance:"Allowance %",qty:"Qty",yard:"Yard billed (kg)",
certs:"Certificates",loadTpl:"Load certificate list",addCert:"Add certificate",issued:"Issued",expires:"Expires",annual:"Next annual / window",expired:"Expired",noDate:"No date",shareDue:"📤 Share due list",pdfCerts:"📄 PDF",
saved:"Saved",restored:"Restored",photosLowRes:"Photos are saved in low resolution to keep reports small.",ofItems:"items",resultOk:"Within limits — no action.",resultS:"Substantial corrosion — keep, monitor at next surveys, add readings around.",resultR:"Exceeds allowable — crop & renew. Mark the extent and enter L × W.",
mean:"mean",min:"min",margin:"margin",kg:"kg",total:"Total",perVessel:"Per vessel",page:"Page",selectVessel:"Select vessel",noVessel:"Add a vessel first.",
jobFromInsp:"Created from inspection",empty:"Nothing here yet.",areaOther:"Other",
quickLbl:"Quick label (action · item · location)",voice:"Voice notes",record:"Record",stop:"Stop",noMic:"Microphone not available — allow it in Settings",vidPhotos:"Video → photos",every:"One photo every",phase:"When",remind:"📅 Reminder",zip:"🗜️ Photos ZIP",shareJobs:"📤 Send job list",importJobs:"📥 Import job list",
phl:"Photo labels in reports",phlNum:"Number only",phlBa:"BEFORE / AFTER",phlNone:"None",walkTx:"Walk round area by area. Tap ➕ to write a finding there; it becomes a job order.",addHere:"➕ Finding here",soon:"In 7 days",high:"High",phaseAll:"All phases",
"Yard / DD":"Yard / DD","After yard":"After yard","At sea":"At sea","Next port":"Next port","Next DD":"Next DD"
},el:{
tHome:"Πλοίο",tInsp:"Επιθεώρηση",tJobs:"Εργασίες",tSteel:"Λαμαρίνες",tCerts:"Πιστοπ.",
welcome:"Καλώς ήρθες",welcomeTx:"Το γραφείο τσέπης για επιθεωρήσεις, job orders, hull steel και certificates. Δουλεύει offline, τα δεδομένα μένουν στο κινητό.",
addVessel:"Νέο πλοίο",editVessel:"Στοιχεία πλοίου",vessel:"Πλοίο",name:"Όνομα",imo:"IMO",type:"Τύπος",flag:"Σημαία",cls:"Κλάση",built:"Έτος ναυπήγησης",dwt:"DWT",
bulk:"Bulk carrier",tanker:"Tanker",general:"General cargo",save:"Αποθήκευση",cancel:"Άκυρο",del:"Διαγραφή",close:"Κλείσιμο",confirmDel:"Διαγραφή; Δεν αναιρείται.",
openJobs:"Ανοιχτά jobs",overdue:"Εκπρόθεσμα",certsDue:"Certs ≤90 ημ.",renew:"UT renew",quick:"Γρήγορα",newTp:"Third-party pre-inspection",newJob:"Νέο job order",newUt:"Νέα μέτρηση UT",
settings:"Ρυθμίσεις",company:"Εταιρεία στις αναφορές",me:"Όνομα / βαθμός στις αναφορές",lang:"Γλώσσα",backup:"Backup (με φωτογραφίες)",restore:"Επαναφορά",about:"Σχετικά",
aboutTx:"Superintendent's Habit από τη Barbaris Maritime. Δημιουργία: Καπ. Γιώργος Μπαρμπαρής, Master Mariner. Εργαλείο για superintendents, Πλοιάρχους και αξιωματικούς. Δεν αντικαθιστά τις απαιτήσεις κλάσης, σημαίας ή εταιρείας: έλεγξε πάντα τους κανονισμούς.",
tpNote:"Το third-party checklist είναι δική μας καθοδήγηση για το τι κοιτάζει συνήθως ένας ανεξάρτητος vetting inspector. Δεν συνδέεται ούτε εγκρίνεται από καμία εταιρεία vetting.",
inspections:"Επιθεωρήσεις",newInsp:"Νέα επιθεώρηση",itype:"Τύπος επιθεώρησης",tp:"Third-party (vetting) pre-inspection",psc:"PSC readiness",own:"Επιθεώρηση superintendent",
date:"Ημερομηνία",port:"Λιμάνι",inspector:"Επιθεωρητής",geared:"Geared (γερανοί)",grain:"Grain (grain & fumigation)",start:"Έναρξη",
ok:"OK",finding:"Finding",na:"N/A",checks:"Τι ελέγχεις",note:"Σημείωση",photo:"Φωτο",camera:"📷 Κάμερα",library:"🖼️ Άλμπουμ",
mkJob:"➕ Job order",openJob:"Job",allJobs:"Job orders για όλα τα findings",findings:"Findings",done:"έγιναν",
pdfRep:"📄 PDF αναφορά",shareTx:"📤 Κείμενο",keyItem:"κρίσιμο",addFinding:"➕ Νέο finding",noInsp:"Καμία επιθεώρηση ακόμα.",
jobs:"Job orders",filterOpen:"Ανοιχτά",filterOver:"Εκπρόθεσμα",filterDone:"Έγιναν",filterAll:"Όλα",search:"Αναζήτηση",noJobs:"Κανένα job order.",
title:"Εργασία (σύντομα)",desc:"Περιγραφή / yard spec",area:"Χώρος",prio:"Προτεραιότητα",resp:"Υπεύθυνος",src:"Πηγή",ref:"Αναφορά",given:"Δόθηκε",due:"Προθεσμία",status:"Κατάσταση",closed:"Έκλεισε",spares:"Ανταλλακτικά / PO",
before:"Πριν",after:"Μετά",pdfJobs:"📄 Job Order List",csv:"📊 CSV",txt:"📤 Κείμενο",
High:"Υψηλή",Normal:"Κανονική",Low:"Χαμηλή",Open:"Ανοιχτό","In progress":"Σε εξέλιξη",Done:"Έγινε",Verified:"Επαληθεύτηκε",
ut:"UT gauging",calc:"Steel calc",loc:"Θέση",pos:"Frame / σημείο",mem:"Μέλος",cat:"Κατηγορία",t0:"Αρχικό t (mm)",rd:"Readings (mm, με κενό)",
allow:"Allowable % (αλλαγή)",tren:"Renewal t (CSR, mm)",LxW:"Έκταση Μ × Π (m)",addReading:"Προσθήκη",update:"Ενημέρωση",steelJob:"➕ Steel job",limits:"Allowable diminution % ανά κατηγορία",useMin:"Κρίση με το ελάχιστο reading (όχι μέσο όρο)",
utHelp:"Diminution % = (t₀ − t) / t₀. OK κάτω από 75% του allowable· Substantial 75%–100%· Renew πάνω από το allowable. Με CSR renewal t: Renew αν t ≤ t_ren, Substantial αν t ≤ t_ren + 0.5 mm. Τα default είναι ενδεικτικά: βάλε τα όρια της κλάσης του πλοίου. Αποφασίζει ο class surveyor.",
pdfUt:"📄 UT αναφορά",items:"Τεμάχια",addItem:"Προσθήκη",price:"Τιμή owners / t",yprice:"Τιμή yard / t",cur:"Νόμισμα",dens:"Πυκνότητα t/m³",allowance:"Απώλειες %",qty:"Τεμ.",yard:"Χρέωση yard (kg)",
certs:"Πιστοποιητικά",loadTpl:"Φόρτωσε λίστα πιστοποιητικών",addCert:"Νέο πιστοποιητικό",issued:"Έκδοση",expires:"Λήξη",annual:"Επόμενο annual / παράθυρο",expired:"Έληξε",noDate:"Χωρίς ημ/νία",shareDue:"📤 Λίστα λήξεων",pdfCerts:"📄 PDF",
saved:"Αποθηκεύτηκε",restored:"Επαναφέρθηκε",photosLowRes:"Οι φωτογραφίες αποθηκεύονται σε χαμηλή ανάλυση για μικρές αναφορές.",ofItems:"θέματα",resultOk:"Εντός ορίων — καμία ενέργεια.",resultS:"Substantial corrosion — δεν κόβεται, παρακολούθηση στα επόμενα surveys, πύκνωσε τα readings.",resultR:"Πάνω από το allowable — crop & renew. Οριοθέτησε και βάλε Μ × Π.",
mean:"μέσος",min:"ελάχ.",margin:"περιθώριο",kg:"kg",total:"Σύνολο",perVessel:"Ανά πλοίο",page:"Σελίδα",selectVessel:"Επιλογή πλοίου",noVessel:"Πρόσθεσε πρώτα πλοίο.",
jobFromInsp:"Από επιθεώρηση",empty:"Τίποτα ακόμα.",areaOther:"Άλλο",
quickLbl:"Γρήγορη ετικέτα (ενέργεια · αντικείμενο · θέση)",voice:"Φωνητικές σημειώσεις",record:"Ηχογράφηση",stop:"Τέλος",noMic:"Δεν υπάρχει μικρόφωνο — επίτρεψέ το στις Ρυθμίσεις",vidPhotos:"Βίντεο → φωτογραφίες",every:"Μία φωτο κάθε",phase:"Πότε",remind:"📅 Υπενθύμιση",zip:"🗜️ ZIP φωτο",shareJobs:"📤 Αποστολή λίστας",importJobs:"📥 Εισαγωγή λίστας",
phl:"Ετικέτες φωτο στις αναφορές",phlNum:"Μόνο αριθμός",phlBa:"BEFORE / AFTER",phlNone:"Καμία",walkTx:"Γύρισε το πλοίο χώρο-χώρο. Πάτα ➕ για finding εκεί· γίνεται job order.",addHere:"➕ Finding εδώ",soon:"Σε 7 ημέρες",high:"Υψηλή",phaseAll:"Όλες οι φάσεις",
"Yard / DD":"Ναυπηγείο / DD","After yard":"Μετά το ναυπηγείο","At sea":"Στη θάλασσα","Next port":"Επόμενο λιμάνι","Next DD":"Επόμενο DD"
}};
Object.assign(L,typeof LX!=="undefined"?LX:{});
let S;
const LG=()=>(S&&S.set.lang)||"en";
const TRL=()=>(window.TRX||{})[LG()]||{};
const qT=q=>LG()==="en"?q[2]:LG()==="el"?q[3]:(TRL()[q[0]]||q[2]);
const aT=a=>LG()==="en"?a.en:LG()==="el"?a.el:(TRL()["@"+a.a]||a.en);
const t=k=>{const d=L[(S&&S.set.lang)||"en"];return d[k]??L.en[k]??k};
const EL=()=>S.set.lang==="el";

/* ---------- storage ---------- */
const KEY="superhabit-v1";
function load(){try{S=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){S=null}
  if(!S){const nl=(navigator.language||"en").toLowerCase(),dl=nl.startsWith("fil")||nl.startsWith("tl")?"fil":({el:"el",ru:"ru",uk:"uk"}[nl.slice(0,2)]||"en");S={set:{lang:dl,company:"",me:""},vessels:[],cur:null}}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast("Storage full")}}
const IDB={db:null,open(){return this.db?Promise.resolve(this.db):new Promise((res,rej)=>{const r=indexedDB.open("superhabit",1);r.onupgradeneeded=()=>r.result.createObjectStore("ph");r.onsuccess=()=>{this.db=r.result;res(this.db)};r.onerror=()=>rej(r.error)})},
 tx(m,fn){return this.open().then(db=>new Promise((res,rej)=>{const x=db.transaction("ph",m),s=x.objectStore("ph"),r=fn(s);x.oncomplete=()=>res(r&&r.result);x.onerror=()=>rej(x.error)}))},
 put(k,v){return this.tx("readwrite",s=>s.put(v,k))},get(k){return this.tx("readonly",s=>s.get(k))},del(k){return this.tx("readwrite",s=>s.delete(k))},
 keys(){return this.tx("readonly",s=>s.getAllKeys())}};
const phCache={};
async function phGet(k){if(phCache[k])return phCache[k];const d=await IDB.get(k).catch(()=>null);if(d)phCache[k]=d;return d}

/* ---------- helpers ---------- */
function toast(m){const e=$("#toast");e.textContent=m;e.classList.add("on");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("on"),1800)}
const V=()=>S.vessels.find(v=>v.id===S.cur)||null;
function newVessel(o){return Object.assign({id:uid(),name:"",imo:"",type:"bulk",flag:"",cls:"",built:"",dwt:"",jobs:[],jn:0,insps:[],ut:[],useMin:false,limits:Object.fromEntries(CATS.map(c=>[c[0],c[2]])),steel:{items:[],price:"",yprice:"",cur:"USD",dens:7.85,allow:5},certs:[]},o)}
const AREAS=[["BRG","🧭","Bridge","Γέφυρα",["ECDIS/Radar/GMDSS working, alarms, BNWAS","Charts & publications updated, permits","Navigation lights, signal lamp, whistle","Emergency steering comms, VDR, SSAS"]],
 ["ACC","🛏️","Accommodation & galley","Ενδιαίτηση & μαγειρείο",["Fire doors close, self-closing","Galley: hood/filters clean, fire blanket, deep fryer","Hospital, provisions temps, hygiene","Escape routes clear, emergency lights"]],
 ["LSA","🛟","LSA / FFE","LSA / FFE",["Lifeboats/rescue boat: engine, falls, hooks, release gear","Liferafts + HRU dates, embarkation ladders","Lifebuoys/lights/smoke, EEBDs, BA sets & air","Fire hoses/nozzles, extinguishers dates, fire dampers"]],
 ["FWD","⚓","Forecastle & mooring fwd","Πρόσταλο & πρόσδεση πλώρη",["Windlass/brakes, chain stoppers, anchor marks","Mooring winches, ropes/tails condition","Fairleads/rollers free, pedestal bollards","Bosun store, paint locker fire protection, sounding pipes"]],
 ["DECK","🚢","Main deck P/S","Κύριο κατάστρωμα",["Air vents/flaps, sounding pipe caps, closing devices","Deck corrosion, handrails, walkways, pilot ladder","Fire line/hydrants, valves, deck lighting","Oil spill kit, scuppers plugged, save-alls"]],
 ["HOLD","📦","Holds & hatch covers","Αμπάρια & hatch covers",["Hatch cover rubbers/compression bars, cleats, drains","Hold ladders, frames, bilge wells, sounding","Hatch cover hydraulics, leaks","Coating / steel damage, ventilators"]],
 ["CRN","🏗️","Cranes","Γερανοί",["Wires & sheaves, limit switches, brakes","Hydraulic leaks, cabin, emergency stop","SWL marks, test certificates, grab"]],
 ["AFT","⚓","Poop deck & mooring aft","Πρύμνη & πρόσδεση πρύμα",["Mooring winches/brakes, ropes","Emergency towing arrangement","Provision crane, garbage store & segregation","Rescue boat area, liferaft aft"]],
 ["ER","⚙️","Engine room","Μηχανοστάσιο",["Main engine/generators leaks, insulation, hot surfaces","OWS/15ppm, sludge/bilge, oil record","Fire: quick-closing valves, fixed system, ER fire pump","Purifier room, workshop, fuel leaks"]],
 ["STG","🔧","Steering gear & emergency","Πηδάλιο & έκτακτα",["Steering gear: oil, alarms, emergency instructions & comms","Emergency generator: start/test, fuel, auto start","Emergency fire pump, CO2 room, foam"]],
 ["HULL","🌊","Hull & tanks","Γάστρα & δεξαμενές",["Hull/draught marks, load line, rudder/propeller (DD)","Ballast tanks, BWTS operation & records","Manholes, tank vents, coatings"]],
 ["STEEL","📏","Steel renewal","Ανανέωση λαμαρίνας",[]],
 ["DOC","📁","Documents & certificates","Έγγραφα & πιστοποιητικά",["Certificates validity & surveys due","Class conditions / memoranda, PSC deficiencies","Crew certificates, drills, PMS overdue"]],
 ["OTH","📌","Other","Άλλο",[]]];
const AN=a=>{const x=AREAS.find(r=>r[0]===a)||AREAS[AREAS.length-1];const lx=L[LG()]&&L[LG()].area;return x[1]+" "+(LG()==="el"?x[3]:(lx&&lx[x[0]])||x[2])};
const AREA_MAP={OT:"DECK",CH:"DECK",CT:"HOLD",LP:"DECK",LN:"DECK",PX:"ACC",OS:"DECK",GC:"HOLD",P6:"DOC",P7:"ACC",P8:"ER",P9:"HULL",P10:"DOC",P11:"DECK",PT:"DECK",DOC:"DOC",BRG:"BRG",RAD:"BRG",ISM:"DOC",LSA:"LSA",FFE:"LSA",ACS:"DECK",DECK:"FWD",HULL:"HULL",HOLD:"HOLD",CRN:"CRN",CGO:"HOLD",GRN:"HOLD",ER:"ER",STG:"STG",POL:"ER",ACC:"ACC",P1:"DOC",P2:"LSA",P3:"BRG",P4:"ER",P5:"DECK"};
const PHASES=["Yard / DD","After yard","At sea","Next port","Next DD"];
const PRIOS=["High","Normal","Low"],STATS=["Open","In progress","Done","Verified"];
const RESPS=["Ship's crew","Yard","Maker / service","Office","Contractor"];
const SRCS=["Own inspection","Third-party inspection","PSC","Class","Flag","Internal audit","External audit","Master","UT gauging"];
const isDone=j=>j.st==="Done"||j.st==="Verified";
const jStat=j=>isDone(j)?"done":(j.due&&days(j.due)<0?"ov":"op");
const CATS=[["deck","Strength deck plating",20],["bottom","Bottom / bilge plating",20],["side","Side shell plating",20],["inner","Inner bottom plating",20],["hopper","Hopper / topside sloping plating",20],["lbhd","Longitudinal bulkhead plating",20],["tbhd","Transverse bulkhead plating",25],["hatch","Hatch coaming / cover plating",20],["web","Webs: frames, floors, girders",25],["stw","Stiffener / longitudinal web",25],["stf","Stiffener flange / face plate",20],["frame","Hold frames",25],["other","Other / local",30]];
const CATN=Object.fromEntries(CATS.map(c=>[c[0],c[1]]));

/* ---------- photos ---------- */
function shrink(file,max=1280,q=.7){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();im.decoding="async";
  im.onload=async()=>{try{if(im.decode)await im.decode().catch(()=>{})}catch(e){}const s=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
   c.toBlob(b=>{if(!b){res(c.toDataURL("image/jpeg",q));return}const r=new FileReader();r.onload=()=>{c.width=c.height=0;res(r.result)};r.onerror=()=>rej(new Error("img"));r.readAsDataURL(b)},"image/jpeg",q)};
  im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error("img"))};im.src=u})}
let phTarget=null;
function pickPhoto(cam,target){phTarget=target;const lib=()=>{phTarget=target;const i=$("#fileLib");i.value="";i.click()};
  if(cam)camOpen(target,()=>{phTarget=target;const i=$("#fileCam");i.value="";i.click()});else photoSheet(target,lib)}
async function onFiles(files){if(!phTarget||!files.length)return;const keys=[];let n=0;for(const fl of files){n++;if(files.length>1)toast(`⏳ ${n}/${files.length}`);await new Promise(r=>setTimeout(r,0));try{const d=await shrink(fl),k="p"+uid();await IDB.put(k,d);phCache[k]=d;keys.push(k)}catch(e){toast("Photo error")}}const tg=phTarget;phTarget=null;tg(keys)}
$("#fileCam").onchange=e=>onFiles([...e.target.files]);$("#fileLib").onchange=e=>onFiles([...e.target.files]);
function thumbs(keys,owner,field,label){return `<div class="ph">${(keys||[]).map((k,i)=>`<div class="th"><img data-k="${k}" alt=""><span class="lb">${label?label+" ":""}${i+1}</span><button class="x" data-act="phDel" data-owner="${owner}" data-field="${field}" data-k="${k}">✕</button></div>`).join("")}</div>`}
async function hydrate(root=document){for(const im of root.querySelectorAll("img[data-k]")){if(im.src)continue;const d=await phGet(im.dataset.k);if(d)im.src=d}}

/* ---------- sharing ---------- */
async function shareFile(blob,name){const file=new File([blob],name,{type:blob.type});
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:name});return}catch(e){if(e.name==="AbortError")return}}
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}
async function shareText(txt,title){if(navigator.share){try{await navigator.share({title,text:txt});return}catch(e){if(e.name==="AbortError")return}}
  try{await navigator.clipboard.writeText(txt);toast("Copied")}catch(e){shareFile(new Blob([txt],{type:"text/plain"}),title.replace(/\s+/g,"_")+".txt")}}
const fname=s=>String(s).replace(/[^\w\-.]+/g,"_");
function csvBlob(rows){const csv="\ufeff"+rows.map(r=>r.map(x=>{x=String(x??"");return/[",\n;]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x}).join(",")).join("\r\n");return new Blob([csv],{type:"text/csv"})}

/* ---------- PDF (canvas pages → JPEG → PDF, no libraries) ---------- */
function makePdf(pages){const enc=new TextEncoder(),ch=[],off=[];let len=0;const w=x=>{const b=typeof x==="string"?enc.encode(x):x;ch.push(b);len+=b.length};
  const obj=(i,fn)=>{off[i]=len;w(`${i} 0 obj\n`);fn();w("\nendobj\n")};const N=pages.length;w("%PDF-1.4\n");obj(1,()=>w("<< /Type /Catalog /Pages 2 0 R >>"));
  obj(2,()=>w(`<< /Type /Pages /Count ${N} /Kids [${pages.map((p,i)=>`${3+i*3} 0 R`).join(" ")}] >>`));
  pages.forEach((p,i)=>{const pg=3+i*3,cs="q 595 0 0 842 0 0 cm /Im0 Do Q";obj(pg,()=>w(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 ${pg+2} 0 R >> >> /Contents ${pg+1} 0 R >>`));
    obj(pg+1,()=>w(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`));obj(pg+2,()=>{w(`<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.length} >>\nstream\n`);w(p);w("\nendstream")})});
  const x=len,tt=3+N*3;w(`xref\n0 ${tt}\n0000000000 65535 f \n`);for(let i=1;i<tt;i++)w(String(off[i]).padStart(10,"0")+" 00000 n \n");w(`trailer\n<< /Size ${tt} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF`);
  const o=new Uint8Array(len);let q=0;ch.forEach(c=>{o.set(c,q);q+=c.length});return o}
const loadImg=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src});
class Rep{constructor(title,sub){this.W=1240;this.H=1754;this.M=70;this.title=title;this.sub=sub;this.pages=[];this.pn=0;this.Fn="-apple-system,system-ui,'Segoe UI',Roboto,sans-serif";this.np()}
  np(){if(this.c)this.flush();const c=document.createElement("canvas");c.width=this.W;c.height=this.H;const g=c.getContext("2d");this.c=c;this.g=g;this.pn++;
    g.fillStyle="#fff";g.fillRect(0,0,this.W,this.H);g.fillStyle="#0f2d4a";g.fillRect(0,0,this.W,110);
    const cx=this.W-this.M-36,cy=55;g.beginPath();g.arc(cx,cy,38,0,7);g.strokeStyle="#fff";g.lineWidth=4;g.stroke();g.beginPath();g.arc(cx,cy,31,0,7);g.strokeStyle="#e63030";g.lineWidth=2;g.stroke();g.font=`bold 30px Georgia,serif`;const wb=g.measureText("B").width,wm=g.measureText("M").width,x0=cx-(wb+wm)/2;g.fillStyle="#e63030";g.fillText("B",x0,cy+11);g.fillStyle="#fff";g.fillText("M",x0+wb,cy+11);
    g.fillStyle="#fff";g.font=`bold 34px ${this.Fn}`;g.fillText(this.fit(this.title,this.W-2*this.M-100),this.M,52);
    g.font=`20px ${this.Fn}`;g.fillText(this.fit(this.sub,this.W-2*this.M-100),this.M,88);g.fillStyle="#8795a1";g.font=`16px ${this.Fn}`;
    g.fillText(`Superintendent's Habit · Barbaris Maritime`,this.M,this.H-32);g.font=`12px ${this.Fn}`;g.fillText(this.fit(LGL().short,this.W-2*this.M),this.M,this.H-12);g.font=`16px ${this.Fn}`;const pt=`${t("page")} ${this.pn}`;g.fillText(pt,this.W-this.M-g.measureText(pt).width,this.H-32);this.y=160}
  flush(){const d=this.c.toDataURL("image/jpeg",.72),b=atob(d.split(",")[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);this.pages.push(u);this.c=null}
  fit(s,mw){const g=this.g;s=String(s??"");if(g.measureText(s).width<=mw)return s;while(s&&g.measureText(s+"…").width>mw)s=s.slice(0,-1);return s+"…"}
  need(h){if(this.y+h>this.H-80)this.np()}
  wrap(s,mw){const g=this.g,out=[];String(s??"").split("\n").forEach(par=>{let line="";par.split(/\s+/).forEach(w=>{const tt=line?line+" "+w:w;if(g.measureText(tt).width>mw&&line){out.push(line);line=w}else line=tt});out.push(line)});return out}
  text(s,{size=19,bold=false,color="#13202b",ind=0,gap=6}={}){const g=this.g;g.font=`${bold?"bold ":""}${size}px ${this.Fn}`;const lh=Math.round(size*1.32);
    for(const ln of this.wrap(s,this.W-2*this.M-ind)){this.need(lh);g.font=`${bold?"bold ":""}${size}px ${this.Fn}`;g.fillStyle=color;g.fillText(ln,this.M+ind,this.y);this.y+=lh}this.y+=gap}
  h(s){this.need(70);this.y+=8;this.g.fillStyle="#e4edf2";this.g.fillRect(this.M,this.y-30,this.W-2*this.M,42);this.text(s,{size:22,bold:true,color:"#0f2d4a",ind:10,gap:14})}
  table(cols,rows,colorFn){const g=this.g,M=this.M;const head=()=>{this.need(46);g.fillStyle="#0f2d4a";g.fillRect(M,this.y-28,this.W-2*M,38);g.fillStyle="#fff";g.font=`bold 16px ${this.Fn}`;let x=M+6;cols.forEach(c=>{g.fillText(c[0],x,this.y);x+=c[1]});this.y+=38};
    head();rows.forEach((r,k)=>{if(this.y+34>this.H-80){this.np();head()}if(k%2){g.fillStyle="#f3f7f9";g.fillRect(M,this.y-24,this.W-2*M,34)}g.font=`16px ${this.Fn}`;let x=M+6;
      r.forEach((v,ci)=>{g.fillStyle=(colorFn&&colorFn(r,ci))||"#13202b";g.fillText(this.fit(v,cols[ci][1]-10),x,this.y);x+=cols[ci][1]});this.y+=34});this.y+=14}
  async photos(list){const per=3,gap=16,cw=(this.W-2*this.M-gap*(per-1))/per,chh=cw*0.75+28;
    for(let i=0;i<list.length;i+=per){this.need(chh+10);for(let j=0;j<per&&i+j<list.length;j++){const [k,lab]=list[i+j],x=this.M+j*(cw+gap),g=this.g;g.strokeStyle="#d5dee5";g.strokeRect(x,this.y,cw,cw*.75);
        const d=await phGet(k);if(d){try{const im=await loadImg(d),s=Math.min((cw-6)/im.width,(cw*.75-6)/im.height),iw=im.width*s,ih=im.height*s;g.drawImage(im,x+(cw-iw)/2,this.y+(cw*.75-ih)/2,iw,ih)}catch(e){}}
        g.fillStyle="#5d6b78";g.font=`15px ${this.Fn}`;g.fillText(this.fit(lab,cw),x,this.y+cw*.75+20)}this.y+=chh+34}}
  out(){this.flush();return new Blob([makePdf(this.pages)],{type:"application/pdf"})}}
const repSub=v=>[S.set.company,v.name+(v.imo?" · IMO "+v.imo:""),fd(today()),S.set.me].filter(Boolean).join("  ·  ");
async function busy(btn,fn){const tx=btn.textContent;btn.disabled=true;btn.textContent="⏳";try{await fn()}catch(e){console.error(e);toast("Error")}btn.disabled=false;btn.textContent=tx}

/* ---------- UI state ---------- */
const U={tab:"home",insp:null,area:null,jf:"op",jph:"",jq:"",sTab:"ut",editUt:null,open:{}};
function go(tab){if(tab==="jobs"){joOpen(V());return}U.tab=tab;U.insp=null;U.area=null;U.editUt=null;render();scrollTo(0,0)}
function render(){document.documentElement.lang=S.set.lang==="fil"?"tl":S.set.lang;const ls=$("#langSel");if(ls)ls.value=S.set.lang;
  document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
  document.querySelectorAll("#nav button").forEach(b=>b.classList.toggle("on",b.dataset.tab===U.tab));
  const v=V();$("#hLogo").innerHTML=BM_SVG;$("#hTitle").innerHTML=`${v?esc(v.name):"Superintendent's Habit"}<small>${v?esc([v.imo&&"IMO "+v.imo,vtName(v.type),v.flag].filter(Boolean).join(" · ")):"Barbaris Maritime"}</small>`;
  const view=$("#view");
  if(!v&&U.tab!=="home"){view.innerHTML=`<div class="card">${t("noVessel")}</div>`;return}
  view.innerHTML=({home:vHome,insp:vInsp,jobs:vJobs,steel:vSteel,certs:vCerts}[U.tab])(v);hydrate(view);bindLive()}

/* ---------- HOME ---------- */
function vHome(v){let h="";
  if(!S.vessels.length)h+=`<div class="card"><h2>⚓ ${t("welcome")}</h2><p>${t("welcomeTx")}</p><button class="btn p" data-act="vesselNew">➕ ${t("addVessel")}</button><button class="btn" style="margin-top:8px;width:100%" data-act="help">${HLP().btn}</button></div>`;
  else{h+=`<div class="card"><div class="row"><select id="vSel">${S.vessels.map(x=>`<option value="${x.id}"${x.id===S.cur?" selected":""}>${esc(x.name)}</option>`).join("")}</select>
    <button class="btn sm" style="flex:0" data-act="vesselEdit">✏️</button><button class="btn sm" style="flex:0" data-act="vesselNew">➕</button></div>`;
    if(v){const op=joItems(v).filter(j=>!isDone(j)),ov=op.filter(j=>jStat(j)==="ov"),cd=v.certs.filter(c=>c.exp&&days(c.exp)<=90),rn=v.ut.filter(r=>utEval(v,r)?.status==="R");
      h+=`<div class="kpis" style="margin-top:10px"><div class="kpi"><b>${op.length}</b>${t("openJobs")}</div><div class="kpi r"><b>${ov.length}</b>${t("overdue")}</div><div class="kpi s"><b>${cd.length}</b>${t("certsDue")}</div><div class="kpi r"><b>${rn.length}</b>${t("renew")}</div></div>`}
    h+=`</div><div class="card"><h2>${t("quick")}</h2><div class="row"><button class="btn p" data-act="inspNew" data-type="tp">🔍 ${t("newTp")}</button></div>
     <div class="row" style="margin-top:8px"><button class="btn" data-act="jobNew">🛠️ ${t("newJob")}</button><button class="btn" data-act="goUt">📏 ${t("newUt")}</button></div>${joBtn()}<div class="row" style="margin-top:8px"><button class="btn" data-act="help">${HLP().btn}</button></div></div>`+navCard()}
  h+=`<div class="card"><h2>⚙️ ${t("settings")}</h2><label>${t("company")}<input id="setCo" value="${esc(S.set.company)}" placeholder="—"></label>
   <label>${t("me")}<input id="setMe" value="${esc(S.set.me)}" placeholder="Capt. …"></label>
   <label>${t("phl")}<select id="setPhl">${[["num","phlNum"],["ba","phlBa"],["none","phlNone"]].map(([k,l])=>`<option value="${k}"${(S.set.phl||"num")===k?" selected":""}>${t(l)}</option>`).join("")}</select></label>
   <div class="row" style="margin-top:10px"><button class="btn" data-act="backup">💾 ${t("backup")}</button><button class="btn" data-act="restore">📂 ${t("restore")}</button></div>
   <p class="note">${t("photosLowRes")}</p></div>
   <div class="card"><div class="row" style="align-items:center;flex-wrap:nowrap"><div style="flex:0">${BM_SVG.replace(/width="30" height="30"/,'width="56" height="56"')}</div><h2 style="margin:0">${t("about")} · Barbaris Maritime</h2></div><p style="margin:0 0 6px">${t("aboutTx")}</p><p class="note" style="margin:0">${t("tpNote")}</p><p class="motto">«${esc(MOTTO[S.set.lang]||MOTTO.en)}»</p><button class="btn" style="width:100%" data-act="legal">${LGL().btn}</button><p class="note" style="margin:8px 0 0">${esc(LGL().short)}</p></div>
   <div class="foot">Superintendent's Habit ${VER} · © 2026 Barbaris Maritime · Created by Capt. George Barbaris</div>`;return h}
function vesselForm(v){const isNew=!v;v=v||newVessel({});
  modal(isNew?t("addVessel"):t("editVessel"),`<label>${t("name")}<input id="vName" value="${esc(v.name)}"></label>
   <div class="grid2"><label>${t("imo")}<input id="vImo" inputmode="numeric" value="${esc(v.imo)}"></label><label>${t("type")}<select id="vType">${VTYPES.map(r=>r[0]).map(x=>`<option value="${x}"${v.type===x?" selected":""}>${esc(vtName(x))}</option>`).join("")}</select></label>
   <label>${t("flag")}<input id="vFlag" value="${esc(v.flag)}"></label><label>${t("cls")}<input id="vCls" value="${esc(v.cls)}"></label>
   <label>${t("built")}<input id="vBuilt" inputmode="numeric" value="${esc(v.built)}"></label><label>${t("dwt")}<input id="vDwt" inputmode="numeric" value="${esc(v.dwt)}"></label></div>
   <div class="row" style="margin-top:12px"><button class="btn p" id="vSave">${t("save")}</button>${isNew?"":`<button class="btn d" id="vDel" style="flex:0">${t("del")}</button>`}</div>`);
  $("#vSave").onclick=()=>{const name=$("#vName").value.trim();if(!name){$("#vName").focus();return}
    Object.assign(v,{name,imo:$("#vImo").value.trim(),type:$("#vType").value,flag:$("#vFlag").value.trim(),cls:$("#vCls").value.trim(),built:$("#vBuilt").value.trim(),dwt:$("#vDwt").value.trim()});
    if(isNew){S.vessels.push(v);S.cur=v.id}save();closeModal();render();toast(t("saved"))};
  if(!isNew)$("#vDel").onclick=()=>{if(!confirm(t("confirmDel")))return;S.vessels=S.vessels.filter(x=>x!==v);S.cur=S.vessels[0]?.id||null;save();closeModal();render()}}

/* ---------- modal ---------- */
function modal(title,html){closeModal();const m=document.createElement("div");m.className="modal";m.id="modal";m.innerHTML=`<div class="sheet"><div class="hd"><h2>${esc(title)}</h2><button class="btn sm" data-act="closeModal">✕</button></div>${html}</div>`;
  m.addEventListener("click",e=>{if(e.target===m)closeModal()});document.body.appendChild(m);hydrate(m)}
function closeModal(){const m=$("#modal");if(m)m.remove();if(!S.set.legalOk){setTimeout(()=>{if(!$("#modal")&&!S.set.legalOk)legalShow(true)},0)}const j=U.curJob;if(typeof MR!=="undefined"&&MR)try{MR.stop()}catch(e){}if(j&&U.curJobNew&&!j.title&&!j.desc&&!j.photos.length&&!j.after.length&&!(j.voice||[]).length){const v=V();v.jobs=v.jobs.filter(x=>x!==j);if(v.jn===j.no)v.jn--;save();render()}U.curJob=null;U.curJobNew=false}

/* ---------- INSPECTIONS ---------- */
const insVt=ins=>ins.vt||(V()||{}).type||"bulk";
const tplOf=ins=>{const vt=insVt(ins);if(ins.type==="psc"){const px=PSX[vt==="tanker"?"tanker":vt]||[];return [...PSC,...PSC2,...(px.length?[Object.assign({},PSX_AREA,{i:px})]:[])]}
  if(ins.type==="tp"){const sk=TP_BASE_SKIP[vt]||[];const si=TP_ITEM_SKIP[vt]||[];return TPI.filter(a=>!sk.includes(a.a)&&(a.a!=="GRN"||ins.grain)&&(a.a!=="CRN"||ins.geared)).map(a=>si.length?Object.assign({},a,{i:a.i.filter(q=>!si.includes(q[0]))}):a).concat(TPX[vt]||[])}return[]};
function inspStats(ins){let tot=0,dn=0,fi=0;tplOf(ins).forEach(a=>a.i.forEach(q=>{tot++;const r=ins.res[q[0]];if(r&&r.s){dn++;if(r.s==="f")fi++}}));
  if(ins.type==="own"){fi=V().jobs.filter(j=>j.insp===ins.id).length}return{tot,dn,fi}}
function vInsp(v){if(U.insp){const ins=v.insps.find(i=>i.id===U.insp);if(ins)return U.area?vArea(v,ins):vInspOne(v,ins);U.insp=null}
  let h=`<div class="card"><div class="row"><h2 style="margin:0">${t("inspections")}</h2><button class="btn p" style="flex:0" data-act="inspNew">➕ ${t("newInsp")}</button></div></div>`;
  if(!v.insps.length)h+=`<div class="card note">${t("noInsp")}<br><br>${t("tpNote")}</div>`;
  else h+=`<div class="card list">${[...v.insps].sort((a,b)=>b.date.localeCompare(a.date)).map(i=>{const s=inspStats(i);return `<div class="it" data-act="inspOpen" data-id="${i.id}"><div style="flex:1"><div class="t">${esc(t(i.type))}</div><div class="m">${fd(i.date)}${i.port?" · "+esc(i.port):""}${i.by?" · "+esc(i.by):""}</div>${s.tot?`<div class="bar"><i style="width:${Math.round(s.dn/s.tot*100)}%"></i></div>`:""}</div><div><span class="badge ${s.fi?"b-r":"b-ok"}">${s.fi} ${t("findings")}</span></div></div>`}).join("")}</div>`;return h}
function inspForm(type){const v=V();modal(t("newInsp"),`<label>${t("itype")}<select id="iType">${["tp","psc","own"].map(x=>`<option value="${x}"${x===(type||"tp")?" selected":""}>${t(x)}</option>`).join("")}</select></label>
  <div class="grid2"><label>${t("date")}<input id="iDate" type="date" value="${today()}"></label><label>${t("port")}<input id="iPort"></label></div>
  <label>${t("inspector")}<input id="iBy" value="${esc(S.set.me)}"></label>
  <div id="iOpts"><label style="display:flex;gap:8px;align-items:center;font-size:14px;color:var(--ink);margin-top:10px"><input type="checkbox" id="iGeared" style="width:auto" checked> ${t("geared")}</label>
  <label style="display:flex;gap:8px;align-items:center;font-size:14px;color:var(--ink)"><input type="checkbox" id="iGrain" style="width:auto"${v.type==="bulk"?" checked":""}> ${t("grain")}</label></div>
  <p class="note">${t("tpNote")}</p><button class="btn p" id="iGo" style="width:100%;margin-top:6px">${t("start")}</button>`);
  const sync=()=>$("#iOpts").classList.toggle("hidden",$("#iType").value!=="tp");$("#iType").onchange=sync;sync();
  $("#iGo").onclick=()=>{const ins={id:uid(),vt:(V()||{}).type||"bulk",type:$("#iType").value,date:$("#iDate").value||today(),port:$("#iPort").value.trim(),by:$("#iBy").value.trim(),geared:$("#iGeared").checked,grain:$("#iGrain").checked,res:{},fix:NAV.stamp()};if(ins.fix.lat==null)NAV.auto(st=>{if(st&&st.lat!=null){ins.fix=st;save()}});
    v.insps.push(ins);save();closeModal();U.tab="insp";U.insp=ins.id;U.area=null;render();scrollTo(0,0)}}
function vInspOne(v,ins){const s=inspStats(ins);
  let h=`<div class="card"><button class="btn sm" data-act="inspBack">← ${t("inspections")}</button><h2 style="margin-top:8px">${esc(t(ins.type))}</h2>
   <div class="m note">${fd(ins.date)}${ins.port?" · "+esc(ins.port):""}${ins.by?" · "+esc(ins.by):""}</div>
   ${s.tot?`<div class="bar" style="margin-top:8px"><i style="width:${Math.round(s.dn/s.tot*100)}%"></i></div><div class="note">${s.dn}/${s.tot} ${t("done")} · <b style="color:var(--r)">${s.fi} ${t("findings")}</b></div>`:""}
   <div class="row" style="margin-top:10px"><button class="btn" data-act="inspPdf">${t("pdfRep")}</button><button class="btn" data-act="inspTxt">${t("shareTx")}</button></div>
   ${ins.type!=="own"?`<button class="btn" style="width:100%;margin-top:8px" data-act="inspAllJobs">${t("allJobs")}</button>`:""}</div>`;
  if(ins.type==="own"){const js=v.jobs.filter(j=>j.insp===ins.id);h+=`<div class="card note">${t("walkTx")}</div>`;
    h+=AREAS.filter(a=>a[0]!=="STEEL").map(a=>{const aj=js.filter(j=>j.area===a[0]);return `<div class="card"><div class="row"><h2 style="margin:0">${AN(a[0])}</h2><button class="btn sm p" style="flex:0;white-space:nowrap" data-act="ownFinding" data-id="${a[0]}">${t("addHere")}</button></div>
     ${a[4].length?`<ul class="checks">${a[4].map(c=>`<li>${esc(c)}</li>`).join("")}</ul>`:""}${aj.length?`<div class="list" style="margin-top:6px">${aj.map(jobRow).join("")}</div>`:""}</div>`}).join("")}
  else h+=`<div class="card list">${tplOf(ins).map(a=>{let dn=0,fi=0;a.i.forEach(q=>{const r=ins.res[q[0]];if(r&&r.s){dn++;if(r.s==="f")fi++}});
    return `<div class="it" data-act="areaOpen" data-id="${a.a}"><div style="font-size:22px">${a.ic}</div><div style="flex:1"><div class="t">${esc(aT(a))}</div><div class="bar"><i style="width:${Math.round(dn/a.i.length*100)}%"></i></div><div class="m">${dn}/${a.i.length}</div></div>${fi?`<span class="badge b-r">${fi}</span>`:""}</div>`}).join("")}</div>`;
  h+=`<div class="card"><button class="btn d sm" data-act="inspDel">${t("del")}</button></div>`;return h}
function vArea(v,ins){const a=tplOf(ins).find(x=>x.a===U.area);if(!a){U.area=null;return vInspOne(v,ins)}
  let h=`<div class="card"><button class="btn sm" data-act="areaBack">← ${esc(t(ins.type))}</button><h2 style="margin-top:8px">${a.ic} ${esc(aT(a))}</h2>`;
  h+=a.i.map(q=>{const r=ins.res[q[0]]||{},op=U.open[q[0]];const job=r.job&&v.jobs.find(j=>j.id===r.job);
    return `<div class="q" id="q-${q[0]}"><div class="code">${q[0]}${q[1]?` · <span class="key">● ${t("keyItem")}</span>`:""}</div>
    <div data-act="qToggle" data-id="${q[0]}" style="cursor:pointer">${esc(qT(q))} <span class="note">${op?"▲":"▼ "+t("checks")}</span></div>
    ${op?`<ul class="checks">${q[4].map(c=>`<li>${esc(c)}</li>`).join("")}</ul>${LG()!=="en"?`<div class="note" style="margin-top:4px">EN: ${esc(q[2])}</div>`:""}`:""}
    <div class="seg"><button class="ok${r.s==="ok"?" on":""}" data-act="qSet" data-id="${q[0]}" data-v="ok">✓ ${t("ok")}</button><button class="f${r.s==="f"?" on":""}" data-act="qSet" data-id="${q[0]}" data-v="f">✗ ${t("finding")}</button><button class="na${r.s==="na"?" on":""}" data-act="qSet" data-id="${q[0]}" data-v="na">${t("na")}</button></div>
    ${r.s==="f"?`<textarea class="live" data-live="qNote" data-id="${q[0]}" placeholder="${t("note")}">${esc(r.n||"")}</textarea>
      ${thumbs(r.ph,"q:"+q[0],"ph")}<div class="row" style="margin-top:6px"><button class="btn sm" data-act="qPh" data-id="${q[0]}" data-cam="1">${t("camera")}</button><button class="btn sm" data-act="qPh" data-id="${q[0]}">${t("library")}</button>
      ${job?`<button class="btn sm" data-act="jobEdit" data-id="${job.id}">🛠️ #${job.no} · ${esc(t(job.st))}</button>`:`<button class="btn sm p" data-act="qJob" data-id="${q[0]}">${t("mkJob")}</button>`}</div>`:""}</div>`}).join("");
  const all=tplOf(ins),ix=all.findIndex(x=>x.a===a.a),nx=all[ix+1];
  h+=`${nx?`<button class="btn p" style="width:100%;margin-top:10px" data-act="areaOpen" data-id="${nx.a}">${nx.ic} ${esc(aT(nx))} →</button>`:""}</div>`;return h}
const curIns=()=>V().insps.find(i=>i.id===U.insp);
const qOf=(ins,code)=>{for(const a of tplOf(ins))for(const q of a.i)if(q[0]===code)return [q,a];return [null,null]};
function jobFromFinding(v,ins,code){const [q,a]=qOf(ins,code),r=ins.res[code];if(!q||!r)return null;if(r.job&&v.jobs.find(j=>j.id===r.job))return null;
  const first=(r.n||"").split("\n")[0].trim();
  const j=newJob(v,{title:first||q[2].replace(/\.$/,""),desc:r.n||"",area:AREA_MAP[a.a]||"OTH",src:ins.type==="psc"?"PSC":"Third-party inspection",ref:code,prio:q[1]?"High":"Normal",photos:[...(r.ph||[])],insp:ins.id});
  r.job=j.id;return j}
function inspText(v,ins){let s=`${t(ins.type).toUpperCase()} — ${v.name}\n${fd(ins.date)}${ins.port?" · "+ins.port:""}${ins.by?" · "+ins.by:""}\n`;
  if(ins.type==="own"){v.jobs.filter(j=>j.insp===ins.id).forEach(j=>s+=`\n#${j.no} ${j.title}${j.desc?"\n   "+j.desc:""}`);return s}
  const st=inspStats(ins);s+=`${st.dn}/${st.tot} checked · ${st.fi} findings\n`;
  tplOf(ins).forEach(a=>{const fs=a.i.filter(q=>ins.res[q[0]]?.s==="f");if(!fs.length)return;s+=`\n${a.en.toUpperCase()}\n`;fs.forEach(q=>{const r=ins.res[q[0]];s+=`• ${q[0]} ${q[2]}${r.n?"\n   → "+r.n.replace(/\n/g,"\n     "):""}\n`})});return s}
async function inspPdf(v,ins){const R=new Rep(`${t(ins.type).toUpperCase()} — ${v.name}`,repSub(v));
  R.text(`${t("date")}: ${fd(ins.date)}   ${t("port")}: ${ins.port||"–"}   ${t("inspector")}: ${ins.by||"–"}`,{size:18,color:"#5d6b78"});navPdf(R,ins.fix);
  if(ins.type==="own"){const js=v.jobs.filter(j=>j.insp===ins.id);R.h(`${t("findings")} (${js.length})`);for(const j of js){R.text(`#${j.no}  ${j.title}`,{bold:true});if(j.desc)R.text(j.desc,{size:17,ind:20});if(j.photos.length)await R.photos(j.photos.map((k,i)=>[k,`#${j.no} · ${i+1}`]))}
    return shareFile(R.out(),fname(`${v.name}_${ins.type}_${ins.date}.pdf`))}
  const st=inspStats(ins);R.text(`${st.dn}/${st.tot} checked · ${st.fi} findings`,{bold:true});
  if(ins.type==="tp")R.text(t("tpNote"),{size:15,color:"#5d6b78"});
  R.h(t("findings"));let any=false;
  for(const a of tplOf(ins)){const fs=a.i.filter(q=>ins.res[q[0]]?.s==="f");if(!fs.length)continue;any=true;R.text(`${a.en}`,{size:20,bold:true,color:"#1f6f8b"});
    for(const q of fs){const r=ins.res[q[0]],j=r.job&&v.jobs.find(x=>x.id===r.job);R.text(`${q[0]}  ${q[2]}`,{bold:true,size:18});if(r.n)R.text(r.n,{size:17,ind:20});if(j)R.text(`Job order #${j.no} · ${j.st}${j.due?" · due "+fd(j.due):""}`,{size:15,ind:20,color:"#5d6b78"});
      if(r.ph?.length)await R.photos(r.ph.map((k,i)=>[k,`${q[0]} · ${i+1}`]))}}
  if(!any)R.text("No findings recorded.");
  R.h("Summary by area");R.table([["Area",560],["Checked",180],["OK",120],["Findings",120],["N/A",100]],tplOf(ins).map(a=>{const c={ok:0,f:0,na:0};a.i.forEach(q=>{const s=ins.res[q[0]]?.s;if(s)c[s]++});return [a.en,`${c.ok+c.f+c.na}/${a.i.length}`,c.ok,c.f,c.na]}),(r,ci)=>ci===3&&r[3]>0?"#c0392b":null);
  return shareFile(R.out(),fname(`${v.name}_${ins.type}_${ins.date}.pdf`))}

/* ---------- JOBS ---------- */
function newJob(v,o){v.jn=(v.jn||0)+1;const j=Object.assign({id:uid(),no:v.jn,title:"",desc:"",area:"OTH",prio:"Normal",resp:"Ship's crew",src:"Own inspection",ref:"",given:today(),due:"",st:"Open",closed:"",spares:"",photos:[],after:[],voice:[],phase:"At sea",insp:null,kg:"",fix:NAV.stamp()},o);if(j.fix&&j.fix.lat==null)NAV.auto(st=>{if(st&&st.lat!=null){j.fix=st;save()}});v.jobs.push(j);return j}
const prioB=p=>p==="High"?"b-r":p==="Low"?"b-n":"b-p";
function jobRow(j){const s=jStat(j);return `<div class="it" data-act="jobEdit" data-id="${j.id}"><div style="min-width:34px;font-weight:700;color:var(--mut)">#${j.no}</div><div style="flex:1"><div class="t">${esc(j.title||"—")}</div>
  <div class="m">${AN(j.area)} · ${esc(t(j.phase||"At sea"))} · ${esc(j.resp)}${(j.voice||[]).length?" · 🎙 "+j.voice.length:""}${j.due?` · ${t("due")} ${fd(j.due)}`:""}${j.photos.length||j.after.length?` · 📷 ${j.photos.length}${j.after.length?"/"+j.after.length:""}`:""}</div></div>
  <div style="text-align:right">${j.prio!=="Normal"?`<span class="badge ${prioB(j.prio)}">${esc(t(j.prio))}</span><br>`:""}<span class="badge ${s==="done"?"b-ok":s==="ov"?"b-r":j.st==="In progress"?"b-s":"b-n"}">${esc(t(j.st))}</span></div></div>`}
function vJobs(v){const q=U.jq.toLowerCase();let L=v.jobs.filter(j=>U.jf==="all"||(U.jf==="op"&&!isDone(j))||(U.jf==="ov"&&jStat(j)==="ov")||(U.jf==="soon"&&!isDone(j)&&j.due&&days(j.due)>=0&&days(j.due)<=7)||(U.jf==="hi"&&!isDone(j)&&j.prio==="High")||(U.jf==="done"&&isDone(j)));
  if(U.jph)L=L.filter(j=>(j.phase||"At sea")===U.jph);
  if(q)L=L.filter(j=>(j.title+" "+j.desc+" "+j.ref+" #"+j.no).toLowerCase().includes(q));
  L.sort((a,b)=>(PRIOS.indexOf(a.prio)-PRIOS.indexOf(b.prio))||((a.due||"9")<(b.due||"9")?-1:1)||a.no-b.no);
  return `<div class="card"><div class="row"><h2 style="margin:0">${t("jobs")}</h2><button class="btn p" style="flex:0" data-act="jobNew">➕</button></div>${joBtn()}
   <div class="chips" style="margin-top:10px">${[["op","filterOpen"],["ov","filterOver"],["soon","soon"],["hi","high"],["done","filterDone"],["all","filterAll"]].map(([k,l])=>`<button class="${U.jf===k?"on":""}" data-act="jf" data-id="${k}">${t(l)}</button>`).join("")}</div>
   <div class="row"><select id="jphSel"><option value="">${t("phaseAll")}</option>${PHASES.map(p=>`<option value="${p}"${U.jph===p?" selected":""}>${esc(t(p))}</option>`).join("")}</select><input id="jq" placeholder="🔎 ${t("search")}" value="${esc(U.jq)}"></div>
   <div class="row" style="margin-top:8px"><button class="btn sm" data-act="jobsPdf">${t("pdfJobs")}</button><button class="btn sm" data-act="jobsCsv">${t("csv")}</button><button class="btn sm" data-act="jobsTxt">${t("txt")}</button><button class="btn sm" data-act="jobsZip">${t("zip")}</button></div>
   <div class="row" style="margin-top:6px"><button class="btn sm" data-act="jobsShare">${t("shareJobs")}</button><button class="btn sm" data-act="jobsImport">${t("importJobs")}</button></div></div>
   <div class="card list">${L.map(jobRow).join("")||`<p class="note">${t("noJobs")}</p>`}</div>`}
function jobForm(j,isNew){const v=V();const opt=(arr,cur,tr)=>arr.map(x=>`<option value="${esc(x)}"${x===cur?" selected":""}>${esc(tr?t(x):x)}</option>`).join("");
  modal(`${isNew?t("newJob"):"Job #"+j.no}`,`<label>${t("title")}<input id="jT" value="${esc(j.title)}"></label><div id="jQC">${chipsHtml(j.area)}</div><label>${t("desc")}<textarea id="jD">${esc(j.desc)}</textarea></label>
   <div class="grid2"><label>${t("area")}<select id="jA">${AREAS.map(a=>`<option value="${a[0]}"${a[0]===j.area?" selected":""}>${AN(a[0])}</option>`).join("")}</select></label><label>${t("prio")}<select id="jP">${opt(PRIOS,j.prio,1)}</select></label>
   <label>${t("resp")}<select id="jR">${opt(RESPS,j.resp)}</select></label><label>${t("src")}<select id="jS">${opt(SRCS,j.src)}</select></label>
   <label>${t("given")}<input id="jG" type="date" value="${esc(j.given)}"></label><label>${t("due")}<input id="jDu" type="date" value="${esc(j.due)}"></label>
   <label>${t("status")}<select id="jSt">${opt(STATS,j.st,1)}</select></label><label>${t("phase")}<select id="jPh">${opt(PHASES,j.phase||"At sea",1)}</select></label></div>
   <div class="qc" style="margin-top:4px">${QD.map(([l,d])=>`<button type="button" data-qdue="${d}">${t("due")} ${l}</button>`).join("")}</div>
   <label>${t("ref")}<input id="jRef" value="${esc(j.ref)}"></label>
   <label>${t("spares")}<input id="jSp" value="${esc(j.spares)}"></label>${j.kg?`<p class="note">Steel ≈ ${esc(j.kg)} kg</p>`:""}
   <h3>📷 ${t("before")}</h3><div id="jPhB">${thumbs(j.photos,"j:"+j.id,"photos","")}</div><div class="row"><button class="btn sm" data-act="jPh" data-f="photos" data-cam="1">${t("camera")}</button><button class="btn sm" data-act="jPh" data-f="photos">${t("library")}</button></div>
   <h3>✅ ${t("after")}</h3><div id="jPhA">${thumbs(j.after,"j:"+j.id,"after","A")}</div><div class="row"><button class="btn sm" data-act="jPh" data-f="after" data-cam="1">${t("camera")}</button><button class="btn sm" data-act="jPh" data-f="after">${t("library")}</button></div>
   ${voiceHtml(j)}<div class="row" style="margin-top:8px"><button class="btn sm" data-act="jIcs">${t("remind")}</button></div>
   <div class="row" style="margin-top:14px"><button class="btn p" id="jSave">${t("save")}</button><button class="btn d" id="jDel" style="flex:0">${t("del")}</button></div>`);
  const grab=()=>{Object.assign(j,{title:$("#jT").value.trim(),desc:$("#jD").value.trim(),area:$("#jA").value,phase:$("#jPh").value,prio:$("#jP").value,resp:$("#jR").value,src:$("#jS").value,given:$("#jG").value,due:$("#jDu").value,ref:$("#jRef").value.trim(),spares:$("#jSp").value.trim()});
    j.descEdited=true;const st=$("#jSt").value;if(isDone({st})&&!isDone(j))j.closed=today();if(!isDone({st}))j.closed="";j.st=st};
  U.jobDraft=()=>{grab();save()};U.curJob=j;U.curJobNew=isNew;chipsBind();voiceBind(j);
  $("#jA").onchange=()=>{$("#jQC").innerHTML=chipsHtml($("#jA").value);chipsBind()};
  $("#jSave").onclick=()=>{grab();if(!j.title&&!j.desc){$("#jT").focus();return}U.curJobNew=false;save();closeModal();U.jobDraft=null;render();toast(t("saved"))};
  $("#jDel").onclick=()=>{if(!confirm(t("confirmDel")))return;v.jobs=v.jobs.filter(x=>x!==j);v.insps.forEach(i=>Object.values(i.res).forEach(r=>{if(r.job===j.id)r.job=null}));U.curJobNew=false;save();closeModal();U.jobDraft=null;render()}}
async function jobsPdf(v){const all=[...v.jobs].sort((a,b)=>a.no-b.no),op=all.filter(j=>!isDone(j)),dn=all.filter(isDone);
  const R=new Rep(`JOB ORDER LIST — ${v.name}`,repSub(v));R.text(`Open ${op.length} · Overdue ${op.filter(j=>jStat(j)==="ov").length} · Done ${dn.length}`,{bold:true});navPdf(R,NAV.stamp());
  const cols=[["#",60],["Job",440],["Area",180],["Resp.",130],["Due",110],["Status",130]];
  const row=j=>[j.no,(j.prio==="High"?"[High] ":"")+j.title,AN(j.area).replace(/^\S+\s/,""),j.resp,fd(j.due),j.st];
  for(const ph of PHASES){const L2=op.filter(j=>(j.phase||"At sea")===ph);if(!L2.length)continue;R.h(`${ph.toUpperCase()} (${L2.length})`);R.table(cols,L2.map(row),(r,ci)=>{const j=L2.find(x=>x.no===r[0]);return ci===4&&jStat(j)==="ov"?"#c0392b":null})}
  if(dn.length){R.h(`DONE (${dn.length})`);R.table(cols,dn.map(row),(r,ci)=>ci===5?"#1d7a46":null)}
  const withPh=all.filter(j=>j.photos.length||j.after.length||j.desc);if(withPh.length)R.h("Details & photos");
  for(const j of withPh){R.need(80);R.text(`#${j.no}  ${j.title}`,{bold:true,size:20});R.text(`${AN(j.area).replace(/^\S+\s/,"")} · ${j.src}${j.ref?" "+j.ref:""} · ${j.prio} · ${t("given")} ${fd(j.given)} · ${t("due")} ${fd(j.due)} · ${j.st}${j.closed?" "+fd(j.closed):""}`,{size:15,color:"#5d6b78"});if(j.fix&&j.fix.lat!=null)R.text(`📍 ${fixTx(j.fix)}${wxTx(j.fix)?" · "+wxTx(j.fix):""}`,{size:14,color:"#0f2d4a"});
    if(j.desc)R.text(j.desc,{size:17,ind:20});const pl=S.set.phl||"num",ph=[...j.photos.map((k,i)=>[k,pl==="none"?"":pl==="ba"?`#${j.no} BEFORE ${i+1}`:`#${j.no} · ${i+1}`]),...j.after.map((k,i)=>[k,pl==="none"?"":`#${j.no} AFTER ${i+1}`])];if(ph.length)await R.photos(ph);R.y+=6}
  return shareFile(R.out(),fname(`${v.name}_Job_Order_List_${today()}.pdf`))}

/* ---------- STEEL: UT gauging + steel calc ---------- */
function utEval(v,r){const t0=n(r.t0),vals=String(r.rd||"").split(/[\s;,/]+/).map(n).filter(x=>x>0);if(!t0||!vals.length)return null;
  const mean=vals.reduce((a,b)=>a+b,0)/vals.length,min=Math.min(...vals),tb=v.useMin?min:mean,dim=(t0-tb)/t0*100;let tR,tS,allow=null,status;
  if(n(r.tren)>0){tR=n(r.tren);tS=tR+0.5;status=tb<=tR?"R":tb<=tS?"S":"OK"}
  else{allow=n(r.allow)||n(v.limits[r.cat])||25;tR=t0*(1-allow/100);tS=t0*(1-0.75*allow/100);status=dim>allow?"R":dim>=0.75*allow?"S":"OK"}
  return{vals,mean,min,tb,dim,tR,tS,allow,status,margin:tb-tR,localR:status!=="R"&&min<tR}}
const SB={OK:"b-ok",S:"b-s",R:"b-r"},SN={OK:"OK",S:"SUBSTANTIAL",R:"RENEW"};
function vSteel(v){let h=`<div class="chips">${[["ut","ut"],["calc","calc"]].map(([k,l])=>`<button class="${U.sTab===k?"on":""}" data-act="sTab" data-id="${k}">${t(l)}</button>`).join("")}</div>`;
  return h+(U.sTab==="ut"?vUt(v):vCalc(v))}
function vUt(v){const r=U.editUt?v.ut.find(x=>x.id===U.editUt)||{}:{cat:"side"};const c={OK:0,S:0,R:0};let rkg=0;
  v.ut.forEach(x=>{const a=utEval(v,x);if(a){c[a.status]++;if(a.status==="R")rkg+=n(x.L)*n(x.W)*n(x.t0)*n(v.steel.dens||7.85)}});
  let h=`<div class="card"><div class="kpis"><div class="kpi"><b>${v.ut.length}</b>${t("ut")}</div><div class="kpi ok"><b>${c.OK}</b>OK</div><div class="kpi s"><b>${c.S}</b>Substantial</div><div class="kpi r"><b>${c.R}</b>Renew${rkg?`<br>≈ ${f(rkg/1000,2)} t`:""}</div></div></div>
  <div class="card"><h2>${U.editUt?t("update"):t("newUt")}</h2>
   <div class="grid2"><label>${t("loc")}<input id="uLoc" value="${esc(r.loc||U.lastLoc||"")}" placeholder="No.3 hold P"></label><label>${t("pos")}<input id="uPos" value="${esc(r.pos||"")}" placeholder="Fr 112"></label></div>
   <label>${t("mem")}<input id="uMem" value="${esc(r.mem||"")}" placeholder="Side shell plate"></label>
   <label>${t("cat")}<select id="uCat">${CATS.map(x=>`<option value="${x[0]}"${x[0]===r.cat?" selected":""}>${x[1]} (${v.limits[x[0]]}%)</option>`).join("")}</select></label>
   <div class="grid2"><label>${t("t0")}<input id="uT0" inputmode="decimal" value="${esc(r.t0||"")}"></label><label>${t("rd")}<input id="uRd" inputmode="decimal" value="${esc(r.rd||"")}" placeholder="12.1 11.8 11.9"></label>
   <label>${t("allow")}<input id="uAl" inputmode="decimal" value="${esc(r.allow||"")}"></label><label>${t("tren")}<input id="uTr" inputmode="decimal" value="${esc(r.tren||"")}"></label>
   <label>L (m)<input id="uL" inputmode="decimal" value="${esc(r.L||"")}"></label><label>W (m)<input id="uW" inputmode="decimal" value="${esc(r.W||"")}"></label></div>
   <label>${t("note")}<input id="uNote" value="${esc(r.note||"")}"></label><div id="uRes"></div>
   <div class="row" style="margin-top:10px"><button class="btn p" data-act="utSave">${U.editUt?t("update"):t("addReading")}</button>${U.editUt?`<button class="btn" style="flex:0" data-act="utCancel">${t("cancel")}</button><button class="btn d" style="flex:0" data-act="utDel">${t("del")}</button>`:""}</div></div>
  <div class="card"><div class="row"><button class="btn sm" data-act="utPdf">${t("pdfUt")}</button><button class="btn sm" data-act="utCsv">${t("csv")}</button></div><div class="list" style="margin-top:6px">`;
  h+=[...v.ut].reverse().map(x=>{const a=utEval(v,x);const j=x.job&&v.jobs.find(y=>y.id===x.job);return `<div class="it"><div style="flex:1" data-act="utEdit" data-id="${x.id}"><div class="t">${esc(x.loc)} ${esc(x.pos)} · ${esc(x.mem)}</div>
    ${a?`<div class="m">t₀ ${f(n(x.t0),1)} · ${t("mean")} ${f(a.mean)} · ${t("min")} ${f(a.min)} · dim ${f(a.dim,1)}%${a.allow!=null?" / "+a.allow+"%":" (CSR)"}${a.localR?" · ⚠ local":""}${a.status==="R"&&n(x.L)&&n(x.W)?` · ${x.L}×${x.W} m ≈ ${f(n(x.L)*n(x.W)*n(x.t0)*n(v.steel.dens||7.85),0)} kg`:""}</div>`:""}</div>
    <div style="text-align:right">${a?`<span class="badge ${SB[a.status]}">${SN[a.status]}</span>`:""}${a&&a.status==="R"?`<br>${j?`<button class="btn sm" style="margin-top:4px" data-act="jobEdit" data-id="${j.id}">#${j.no}</button>`:`<button class="btn sm p" style="margin-top:4px" data-act="utJob" data-id="${x.id}">${t("steelJob")}</button>`}`:""}</div></div>`}).join("")||`<p class="note">${t("empty")}</p>`;
  h+=`</div></div><div class="card"><h2>${t("limits")}</h2><label style="display:flex;gap:8px;align-items:center;font-size:14px;color:var(--ink)"><input type="checkbox" id="uMin" style="width:auto"${v.useMin?" checked":""}> ${t("useMin")}</label>
   <div class="grid2">${CATS.map(x=>`<label>${x[1]}<input class="live" data-live="lim" data-id="${x[0]}" inputmode="decimal" value="${esc(v.limits[x[0]])}"></label>`).join("")}</div><p class="note">${t("utHelp")}</p></div>`;return h}
function utForm(){return{loc:$("#uLoc").value.trim(),pos:$("#uPos").value.trim(),mem:$("#uMem").value.trim(),cat:$("#uCat").value,t0:$("#uT0").value,rd:$("#uRd").value.trim(),allow:$("#uAl").value,tren:$("#uTr").value,L:$("#uL").value,W:$("#uW").value,note:$("#uNote").value.trim()}}
function utLive(){const v=V(),a=utEval(v,utForm()),el=$("#uRes");if(!el)return;if(!a){el.innerHTML="";return}
  el.innerHTML=`<div class="res ${a.status}"><span class="badge ${SB[a.status]}">${SN[a.status]}</span> ${t({OK:"resultOk",S:"resultS",R:"resultR"}[a.status])}<br>${a.vals.length} rd · ${t("mean")} ${f(a.mean)} · ${t("min")} ${f(a.min)} mm · dim ${f(a.dim,1)}%${a.allow!=null?" / "+a.allow+"%":""} · S ≤ ${f(a.tS)} · R ${a.allow!=null?"<":"≤"} ${f(a.tR)} mm · ${t("margin")} ${a.margin>=0?"+":""}${f(a.margin)} mm${a.localR?"<br>⚠ local min below renewal":""}</div>`}
const STYPES={plate:["Plate",[["L","L (m)"],["W","W (m)"],["t","t (mm)"]]],angle:["Angle",[["A","Leg A (mm)"],["B","Leg B (mm)"],["t","t (mm)"],["L","L (m)"]]],flat:["Flat bar",[["W","W (mm)"],["t","t (mm)"],["L","L (m)"]]],other:["Other",[["kgm","kg/m"],["L","L (m)"]]]};
function unitKg(it,dens){const d=n(dens)||7.85;if(it.type==="plate")return n(it.L)*n(it.W)*n(it.t)*d;if(it.type==="angle")return (n(it.A)+n(it.B)-n(it.t))*n(it.t)/1e6*n(it.L)*d*1000;if(it.type==="flat")return n(it.W)*n(it.t)/1e6*n(it.L)*d*1000;return n(it.kgm)*n(it.L)}
function steelTot(v){const st=v.steel;let net=0,yard=0,hasY=false;st.items.forEach(it=>{const k=unitKg(it,st.dens)*(n(it.qty)||1);net+=k;if(it.yard!==""&&it.yard!=null){yard+=n(it.yard);hasY=true}});const gross=net*(1+n(st.allow)/100);return{net,gross,yard:hasY?yard:null}}
function vCalc(v){const st=v.steel,T=steelTot(v);
  let h=`<div class="card"><div class="grid3"><label>${t("price")}<input class="live" data-live="st" data-id="price" inputmode="decimal" value="${esc(st.price)}"></label><label>${t("yprice")}<input class="live" data-live="st" data-id="yprice" inputmode="decimal" value="${esc(st.yprice)}"></label><label>${t("cur")}<input class="live" data-live="st" data-id="cur" value="${esc(st.cur)}"></label>
   <label>${t("dens")}<input class="live" data-live="st" data-id="dens" inputmode="decimal" value="${esc(st.dens)}"></label><label>${t("allowance")}<input class="live" data-live="st" data-id="allow" inputmode="decimal" value="${esc(st.allow)}"></label></div>
   <div id="stTot" class="res OK">${steelTotHtml(v,T)}</div>
   <div class="row" style="margin-top:8px">${Object.entries(STYPES).map(([k,x])=>`<button class="btn sm" data-act="stAdd" data-id="${k}">+ ${x[0]}</button>`).join("")}</div>
   <div class="row" style="margin-top:8px"><button class="btn sm" data-act="stCsv">${t("csv")}</button><button class="btn sm" data-act="stTxt">${t("txt")}</button></div></div>`;
  h+=st.items.map((it,i)=>`<div class="card"><div class="row"><b>${i+1}. ${STYPES[it.type][0]}</b><button class="btn sm d" style="flex:0" data-act="stDel" data-id="${it.id}">✕</button></div>
   <input class="live" data-live="sti" data-id="${it.id}" data-k="desc" value="${esc(it.desc||"")}" placeholder="Description / location">
   <div class="grid3">${STYPES[it.type][1].map(([k,l])=>`<label>${l}<input class="live" data-live="sti" data-id="${it.id}" data-k="${k}" inputmode="decimal" value="${esc(it[k]||"")}"></label>`).join("")}<label>${t("qty")}<input class="live" data-live="sti" data-id="${it.id}" data-k="qty" inputmode="numeric" value="${esc(it.qty||1)}"></label><label>${t("yard")}<input class="live" data-live="sti" data-id="${it.id}" data-k="yard" inputmode="decimal" value="${esc(it.yard??"")}"></label></div>
   <div class="note" id="sti-${it.id}">≈ ${f(unitKg(it,st.dens)*(n(it.qty)||1),1)} kg</div></div>`).join("");return h}
function steelTotHtml(v,T){const st=v.steel,p=n(st.price),yp=n(st.yprice);
  return `<b>${t("total")}:</b> net ${f(T.net,0)} kg · +${n(st.allow)}% = <b>${f(T.gross,0)} kg</b> (${f(T.gross/1000,3)} t)${p?`<br>Owners: ${f(T.gross/1000*p,0)} ${esc(st.cur)}`:""}${T.yard!=null?`<br>Yard billed: ${f(T.yard,0)} kg${yp?` = ${f(T.yard/1000*yp,0)} ${esc(st.cur)}`:""} · diff ${T.yard-T.gross>=0?"+":""}${f(T.yard-T.gross,0)} kg (${T.gross?f((T.yard-T.gross)/T.gross*100,1):"–"}%)`:""}`}

/* ---------- CERTS ---------- */
const CERT_TPL={common:["Certificate of Registry","Class Certificate (Hull & Machinery)","International Tonnage Certificate","International Load Line Certificate","Safety Construction Certificate","Safety Equipment Certificate + Form E","Safety Radio Certificate + Form R","Document of Compliance (copy)","Safety Management Certificate","International Ship Security Certificate","Maritime Labour Certificate + DMLC I/II","Minimum Safe Manning Document","Continuous Synopsis Record","International Oil Pollution Prevention Certificate","International Sewage Pollution Prevention Certificate","International Air Pollution Prevention Certificate","Engine IAPP / EIAPP (each engine)","International Energy Efficiency Certificate","Ballast Water Management Certificate","Anti-Fouling System Certificate","Inventory of Hazardous Materials – Statement of Compliance","Bunker Civil Liability (CLC Bunker) Certificate","Wreck Removal Insurance Certificate","P&I Certificate of Entry","Seafarer financial security – repatriation","Seafarer financial security – death / disability","Ship Sanitation Control (Exemption) Certificate","Medical chest inspection","Register of Lifting Appliances / cargo gear","Liferafts & HRU service","Lifeboat / rescue boat annual service","Lifeboat / davit 5-yearly service","Fixed fire-fighting system annual service","Portable extinguishers annual service","EPIRB annual test / shore maintenance","VDR annual performance test","AIS annual test","GMDSS shore-based maintenance agreement","Magnetic compass deviation card","Gas detectors calibration","Immersion suits / lifejackets inspection","Pilot ladder certificate"],
 bulk:["Document of Authorisation (grain)","Loading instrument approval / test","Hatch cover tightness test","Crane thorough examination / load test"],
 tanker:["International Oil Pollution (CLC) Certificate","Certificate of Fitness (chemicals / gas) if applicable","ODME type approval / calibration","Inert gas system survey","Crude oil washing manual approval","Cargo hose test certificates","SOPEP / SMPEP approval"],
 general:["Dangerous goods Document of Compliance","Cargo Securing Manual approval","Crane thorough examination / load test"]};
const cStat=c=>{const d=days(c.exp);return d==null?"n":d<0?"x":d<=30?"r":d<=90?"s":"ok"};
const cBadge=c=>{const s=cStat(c),d=days(c.exp);return s==="n"?`<span class="badge b-n">${t("noDate")}</span>`:s==="x"?`<span class="badge b-r">${t("expired")}</span>`:`<span class="badge ${s==="ok"?"b-ok":s==="s"?"b-s":"b-r"}">${d} d</span>`};
function vCerts(v){const L=[...v.certs].sort((a,b)=>(a.exp||"9999")<(b.exp||"9999")?-1:1);
  return `<div class="card"><div class="row"><h2 style="margin:0">${t("certs")}</h2><button class="btn p" style="flex:0" data-act="certNew">➕</button></div>
   ${!v.certs.length?`<button class="btn" style="width:100%;margin-top:10px" data-act="certTpl">📋 ${t("loadTpl")} (${vtName(v.type)})</button>`:""}
   <div class="row" style="margin-top:8px"><button class="btn sm" data-act="certShare">${t("shareDue")}</button><button class="btn sm" data-act="certPdf">${t("pdfCerts")}</button><button class="btn sm" data-act="certCsv">${t("csv")}</button></div></div>
   <div class="card list">${L.map(c=>`<div class="it" data-act="certEdit" data-id="${c.id}"><div style="flex:1"><div class="t">${esc(c.name)}</div><div class="m">${t("expires")} ${fd(c.exp)}${c.ann?` · ${t("annual")} ${fd(c.ann)}`:""}${c.note?" · "+esc(c.note):""}</div></div>${cBadge(c)}</div>`).join("")||`<p class="note">${t("empty")}</p>`}</div>`}
function certForm(c,isNew){const v=V();modal(isNew?t("addCert"):c.name,`<label>${t("name")}<input id="cN" value="${esc(c.name)}"></label><div class="grid2"><label>${t("issued")}<input id="cI" type="date" value="${esc(c.iss||"")}"></label><label>${t("expires")}<input id="cE" type="date" value="${esc(c.exp||"")}"></label></div>
  <label>${t("annual")}<input id="cA" type="date" value="${esc(c.ann||"")}"></label><label>${t("note")}<input id="cNo" value="${esc(c.note||"")}"></label>
  <div class="row" style="margin-top:12px"><button class="btn p" id="cSave">${t("save")}</button>${isNew?"":`<button class="btn d" id="cDel" style="flex:0">${t("del")}</button>`}</div>`);
  $("#cSave").onclick=()=>{const name=$("#cN").value.trim();if(!name)return;Object.assign(c,{name,iss:$("#cI").value,exp:$("#cE").value,ann:$("#cA").value,note:$("#cNo").value.trim()});if(isNew)v.certs.push(c);save();closeModal();render()};
  if(!isNew)$("#cDel").onclick=()=>{if(!confirm(t("confirmDel")))return;v.certs=v.certs.filter(x=>x!==c);save();closeModal();render()}}

/* ---------- backup ---------- */
async function backup(){const photos={};const keys=new Set();S.vessels.forEach(v=>{v.jobs.forEach(j=>[...j.photos,...j.after].forEach(k=>keys.add(k)));v.insps.forEach(i=>Object.values(i.res).forEach(r=>(r.ph||[]).forEach(k=>keys.add(k))))});
  for(const k of keys){const d=await phGet(k);if(d)photos[k]=d}
  const voice={};for(const v of S.vessels)for(const j of v.jobs)for(const k of (j.voice||[])){const o=await IDB.get(k).catch(()=>null);if(o){const u=new Uint8Array(o.b);let bs="";for(let i=0;i<u.length;i+=8192)bs+=String.fromCharCode.apply(null,u.subarray(i,i+8192));voice[k]={t:o.t,d:o.d,b:btoa(bs)}}}
  await shareFile(new Blob([JSON.stringify({app:"superintendents-habit",v:1,date:today(),S,photos,voice})],{type:"application/json"}),`Superintendents_Habit_backup_${today()}.json`)}
$("#fileJson").onchange=async e=>{const fl=e.target.files[0];if(!fl)return;try{const o=JSON.parse(await fl.text());if(o.app!=="superintendents-habit"||!o.S)throw 0;if(!confirm(t("restore")+"?"))return;
  for(const [k,d] of Object.entries(o.photos||{})){await IDB.put(k,d);phCache[k]=d}
  for(const [k,x] of Object.entries(o.voice||{})){const bs=atob(x.b),u=new Uint8Array(bs.length);for(let i=0;i<bs.length;i++)u[i]=bs.charCodeAt(i);await IDB.put(k,{t:x.t,d:x.d,b:u.buffer})}const lang=S.set.lang;S=o.S;S.set.lang=S.set.lang||lang;save();render();toast(t("restored"))}catch(x){toast("Invalid file")}};

/* ---------- events ---------- */
document.addEventListener("click",async e=>{const b=e.target.closest("[data-act]");if(!b)return;const act=b.dataset.act,id=b.dataset.id,v=V();
  switch(act){
  case"closeModal":closeModal();U.jobDraft=null;break;
  case"vesselNew":vesselForm(null);break;case"vesselEdit":vesselForm(v);break;
  case"legal":legalShow(false);break;case"legalAccept":S.set.legalOk="1.0";save();closeModal();render();if(!S.set.helpSeen){S.set.helpSeen=1;save();helpShow()}break;case"backup":busy(b,backup);break;case"restore":$("#fileJson").value="";$("#fileJson").click();break;
  case"goUt":U.tab="steel";U.sTab="ut";U.editUt=null;render();break;
  case"inspNew":inspForm(b.dataset.type);break;
  case"inspOpen":U.insp=id;U.area=null;render();scrollTo(0,0);break;
  case"inspBack":U.insp=null;U.area=null;render();break;
  case"areaOpen":U.area=id;render();scrollTo(0,0);break;
  case"areaBack":U.area=null;render();scrollTo(0,0);break;
  case"inspDel":{if(!confirm(t("confirmDel")))return;v.insps=v.insps.filter(i=>i.id!==U.insp);U.insp=null;save();render();break}
  case"qToggle":U.open[id]=!U.open[id];render();break;
  case"qSet":{const ins=curIns();const r=ins.res[id]||(ins.res[id]={});r.s=r.s===b.dataset.v?null:b.dataset.v;save();const y=b.getBoundingClientRect().top;render();const el=document.getElementById("q-"+id);if(el)scrollBy(0,el.getBoundingClientRect().top-y+60);break}
  case"qPh":{const ins=curIns();pickPhoto(!!b.dataset.cam,keys=>{const r=ins.res[id]||(ins.res[id]={});r.ph=[...(r.ph||[]),...keys];const j=r.job&&v.jobs.find(x=>x.id===r.job);if(j)j.photos=[...j.photos,...keys];save();render();document.getElementById("q-"+id)?.scrollIntoView({block:"center"})});break}
  case"qJob":{const ins=curIns();let j=jobFromFinding(v,ins,id);if(!j){const r=ins.res[id];j=r&&r.job&&v.jobs.find(x=>x.id===r.job)}save();if(j)joOpen(v,"open=sh_"+j.id);break}
  case"inspAllJobs":{const ins=curIns();let c=0;tplOf(ins).forEach(a=>a.i.forEach(q=>{if(ins.res[q[0]]?.s==="f"&&jobFromFinding(v,ins,q[0]))c++}));save();render();toast(`+${c} job orders`);break}
  case"inspTxt":{const ins=curIns();shareText(inspText(v,ins),`${t(ins.type)} ${v.name}`);break}
  case"inspPdf":busy(b,()=>inspPdf(v,curIns()));break;
  case"ownFinding":{const ins=curIns();const j=newJob(v,{src:"Own inspection",insp:ins.id,given:ins.date,area:id||"OTH"});save();joOpen(v,"open=sh_"+j.id);break}
  case"joOpen":{joOpen(v);break}
  case"jobNew":{if(!v)return;joOpen(v,"new=1");break}
  case"jobEdit":{const j=v.jobs.find(x=>x.id===id);if(j)joOpen(v,"open=sh_"+j.id);break}
  case"jPh":{const j=U.curJob;if(!j)return;const fld=b.dataset.f;U.jobDraft&&U.jobDraft();
    pickPhoto(!!b.dataset.cam,keys=>{j[fld]=[...j[fld],...keys];save();const box=fld==="photos"?$("#jPhB"):$("#jPhA");if(box){box.innerHTML=thumbs(j[fld],"j:"+j.id,fld,fld==="after"?"A":"");hydrate(box)}});break}
  case"phDel":{const [kind,oid]=b.dataset.owner.split(":"),k=b.dataset.k,fld=b.dataset.field;if(!confirm(t("del")+"?"))return;
    if(kind==="j"){const j=v.jobs.find(x=>x.id===oid);j[fld]=j[fld].filter(x=>x!==k);b.closest(".th").remove()}
    else{const r=curIns().res[oid];r.ph=(r.ph||[]).filter(x=>x!==k);render()}
    save();if(!stillUsed(k))IDB.del(k).catch(()=>{});break}
  case"jf":U.jf=id;render();break;
  case"jobsZip":busy(b,()=>jobsZip(v));break;
  case"jobsShare":busy(b,()=>jobsShare(v));break;
  case"jobsImport":jobsImport();break;
  case"jIcs":{const j=U.curJob;if(!j)return;U.jobDraft&&U.jobDraft();jobIcs(v,j);break}
  case"jVid":{const j=U.curJob;if(!j)return;const fld=b.dataset.f;U.jobDraft&&U.jobDraft();videoPick(keys=>{j[fld]=[...j[fld],...keys];save();const box=fld==="photos"?$("#jPhB"):$("#jPhA");if(box){box.innerHTML=thumbs(j[fld],"j:"+j.id,fld,fld==="after"?"A":"");hydrate(box)}});break}
  case"jobsPdf":busy(b,()=>jobsPdf(v));break;
  case"jobsCsv":{const rows=[["No","Job","Description","Area","Priority","Responsible","Source","Ref","Given","Due","Status","Closed","Spares/PO","Photos before","Photos after"]];[...v.jobs].sort((a,b)=>a.no-b.no).forEach(j=>rows.push([j.no,j.title,j.desc,AN(j.area).replace(/^\S+\s/,""),j.prio,j.resp,j.src,j.ref,j.given,j.due,j.st,j.closed,j.spares,j.photos.length,j.after.length]));shareFile(csvBlob(rows),fname(`${v.name}_Job_Orders.csv`));break}
  case"jobsTxt":{const op=v.jobs.filter(j=>!isDone(j)).sort((a,b)=>a.no-b.no);let s=`JOB ORDER LIST — ${v.name} — ${fd(today())}\nOpen: ${op.length}\n`;op.forEach(j=>s+=`\n#${j.no} ${j.prio==="High"?"[HIGH] ":""}${j.title}\n   ${AN(j.area).replace(/^\S+\s/,"")} · ${j.resp}${j.due?" · due "+fd(j.due):""}${jStat(j)==="ov"?" ⚠ OVERDUE":""}${j.desc?"\n   "+j.desc:""}`);shareText(s,`Job Orders ${v.name}`);break}
  case"sTab":U.sTab=id;render();break;
  case"utSave":{const o=utForm();if(!n(o.t0)||!o.rd){toast(t("t0")+" / "+t("rd"));return}U.lastLoc=o.loc;
    if(U.editUt){Object.assign(v.ut.find(x=>x.id===U.editUt),o);U.editUt=null}else v.ut.push(Object.assign({id:uid()},o));save();render();toast(t("saved"));break}
  case"utEdit":U.editUt=id;render();scrollTo(0,0);utLive();break;
  case"utCancel":U.editUt=null;render();break;
  case"utDel":{if(!confirm(t("confirmDel")))return;v.ut=v.ut.filter(x=>x.id!==U.editUt);U.editUt=null;save();render();break}
  case"utJob":{const r=v.ut.find(x=>x.id===id),a=utEval(v,r);const kg=n(r.L)*n(r.W)*n(r.t0)*n(v.steel.dens||7.85);
    const j=newJob(v,{title:`Crop & renew ${r.mem||"plating"} ${r.loc} ${r.pos}`.trim(),desc:`UT: t₀ ${r.t0} mm, mean ${f(a.mean)} / min ${f(a.min)} mm, diminution ${f(a.dim,1)}%${a.allow!=null?" (allowable "+a.allow+"%)":""}.${n(r.L)&&n(r.W)?` Extent ${r.L} × ${r.W} m, new plate ${r.t0} mm ≈ ${f(kg,0)} kg.`:""} ${r.note||""}`.trim(),area:"STEEL",src:"UT gauging",ref:[r.loc,r.pos].filter(Boolean).join(" "),prio:"High",resp:"Yard",kg:kg?f(kg,0):""});
    r.job=j.id;if(n(r.L)&&n(r.W))v.steel.items.push({id:uid(),type:"plate",desc:`${r.loc} ${r.pos} ${r.mem}`.trim(),L:r.L,W:r.W,t:r.t0,qty:1,yard:""});save();render();toast(`Job #${j.no}`);break}
  case"utPdf":busy(b,async()=>{const R=new Rep(`UT GAUGING — ${v.name}`,repSub(v));navPdf(R,NAV.stamp());const c={OK:0,S:0,R:0};const rows=v.ut.map(x=>{const a=utEval(v,x);if(a)c[a.status]++;return [x.loc,x.pos,x.mem,f(n(x.t0),1),a?f(a.mean):"",a?f(a.min):"",a?f(a.dim,1)+"%":"",a?(a.allow!=null?a.allow+"%":"CSR"):"",a?SN[a.status]:""]});
    R.text(`Readings ${v.ut.length} · OK ${c.OK} · Substantial ${c.S} · Renew ${c.R}`,{bold:true});R.text(t("utHelp"),{size:14,color:"#5d6b78"});
    R.table([["Location",190],["Pos.",120],["Member",250],["t₀",70],["Mean",80],["Min",80],["Dim",90],["Allow",80],["Status",140]],rows,(r,ci)=>ci===8?(r[8]==="RENEW"?"#c0392b":r[8]==="SUBSTANTIAL"?"#c98a00":"#1d7a46"):null);
    const T=steelTot(v);if(v.steel.items.length){R.h("Steel renewal estimate");R.text(`Net ${f(T.net,0)} kg · with ${n(v.steel.allow)}% = ${f(T.gross,0)} kg${T.yard!=null?` · Yard billed ${f(T.yard,0)} kg`:""}`)}
    await shareFile(R.out(),fname(`${v.name}_UT_gauging_${today()}.pdf`))});break;
  case"utCsv":{const rows=[["Location","Position","Member","Category","t0","Readings","Mean","Min","Diminution %","Allowable %","t renew","Status","L","W","Note"]];v.ut.forEach(x=>{const a=utEval(v,x);rows.push([x.loc,x.pos,x.mem,CATN[x.cat],x.t0,x.rd,a?f(a.mean):"",a?f(a.min):"",a?f(a.dim,1):"",a?.allow??"CSR",a?f(a.tR):"",a?SN[a.status]:"",x.L,x.W,x.note])});shareFile(csvBlob(rows),fname(`${v.name}_UT.csv`));break}
  case"stAdd":v.steel.items.push({id:uid(),type:id,qty:1,yard:""});save();render();break;
  case"stDel":v.steel.items=v.steel.items.filter(x=>x.id!==id);save();render();break;
  case"stCsv":{const rows=[["#","Type","Description","Dimensions","Qty","kg","Yard kg"]];v.steel.items.forEach((it,i)=>rows.push([i+1,STYPES[it.type][0],it.desc||"",STYPES[it.type][1].map(([k])=>k+"="+(it[k]||"")).join(" "),it.qty||1,f(unitKg(it,v.steel.dens)*(n(it.qty)||1),1),it.yard??""]));shareFile(csvBlob(rows),fname(`${v.name}_steel.csv`));break}
  case"stTxt":{const T=steelTot(v);let s=`STEEL RENEWAL — ${v.name}\nDensity ${v.steel.dens} t/m³ · allowance ${v.steel.allow}%\n`;v.steel.items.forEach((it,i)=>s+=`${i+1}. ${STYPES[it.type][0]} ${it.desc||""} × ${it.qty||1} = ${f(unitKg(it,v.steel.dens)*(n(it.qty)||1),1)} kg${it.yard?` (yard ${it.yard} kg)`:""}\n`);s+=`\n${$("#stTot").innerText}`;shareText(s,"Steel "+v.name);break}
  case"certTpl":{const names=[...new Set([...CERT_TPL.common,...(CERT_TPL[v.type==="chem"?"tanker":v.type]||[]),...(CERT_X[v.type]||[])])];names.forEach(nm=>v.certs.push({id:uid(),name:nm,iss:"",exp:"",ann:"",note:""}));save();render();break}
  case"certNew":certForm({id:uid(),name:"",iss:"",exp:"",ann:"",note:""},true);break;
  case"certEdit":{const c=v.certs.find(x=>x.id===id);if(c)certForm(c,false);break}
  case"certShare":{const L=v.certs.filter(c=>c.exp&&days(c.exp)<=90).sort((a,b)=>a.exp<b.exp?-1:1);let s=`CERTIFICATES DUE ≤90 DAYS — ${v.name} — ${fd(today())}\n`;L.forEach(c=>s+=`\n• ${c.name}: ${fd(c.exp)} (${days(c.exp)<0?"EXPIRED":days(c.exp)+" d"})`);if(!L.length)s+="\nNone.";shareText(s,"Certificates "+v.name);break}
  case"certPdf":busy(b,async()=>{const R=new Rep(`CERTIFICATES — ${v.name}`,repSub(v));const L=[...v.certs].sort((a,b)=>(a.exp||"9999")<(b.exp||"9999")?-1:1);
    R.table([["Certificate",560],["Issued",130],["Expires",130],["Annual",130],["Days",110]],L.map(c=>[c.name,fd(c.iss),fd(c.exp),fd(c.ann),c.exp?String(days(c.exp)):"–"]),(r,ci)=>{if(ci!==4||r[4]==="–")return null;const d=+r[4];return d<0||d<=30?"#c0392b":d<=90?"#c98a00":"#1d7a46"});
    await shareFile(R.out(),fname(`${v.name}_certificates_${today()}.pdf`))});break;
  case"certCsv":{const rows=[["Certificate","Issued","Expires","Annual","Days left","Note"]];v.certs.forEach(c=>rows.push([c.name,c.iss,c.exp,c.ann,c.exp?days(c.exp):"",c.note]));shareFile(csvBlob(rows),fname(`${v.name}_certificates.csv`));break}
  }});
function stillUsed(k){return S.vessels.some(v=>v.jobs.some(j=>j.photos.includes(k)||j.after.includes(k))||v.insps.some(i=>Object.values(i.res).some(r=>(r.ph||[]).includes(k))))}
document.addEventListener("input",e=>{const el=e.target,v=V();
  if(el.id==="setCo"){S.set.company=el.value;save();return}if(el.id==="setMe"){S.set.me=el.value;save();return}
  if(el.id==="jq"){U.jq=el.value;const p=el.selectionStart;render();const q=$("#jq");q.focus();q.setSelectionRange(p,p);return}
  if(["uLoc","uPos","uMem","uCat","uT0","uRd","uAl","uTr","uL","uW"].includes(el.id)){utLive();return}
  const lv=el.dataset.live;if(!lv)return;
  if(lv==="qNote"){const r=curIns().res[el.dataset.id];r.n=el.value;const j=r.job&&v.jobs.find(x=>x.id===r.job);if(j&&!j.descEdited)j.desc=el.value;save()}
  else if(lv==="lim"){v.limits[el.dataset.id]=el.value;save()}
  else if(lv==="st"){v.steel[el.dataset.id]=el.value;save();$("#stTot").innerHTML=steelTotHtml(v,steelTot(v));v.steel.items.forEach(it=>{const x=document.getElementById("sti-"+it.id);if(x)x.textContent=`≈ ${f(unitKg(it,v.steel.dens)*(n(it.qty)||1),1)} kg`})}
  else if(lv==="sti"){const it=v.steel.items.find(x=>x.id===el.dataset.id);it[el.dataset.k]=el.value;save();const x=document.getElementById("sti-"+it.id);if(x)x.textContent=`≈ ${f(unitKg(it,v.steel.dens)*(n(it.qty)||1),1)} kg`;$("#stTot").innerHTML=steelTotHtml(v,steelTot(v))}});
document.addEventListener("change",e=>{const el=e.target;if(el.id==="vSel"){S.cur=el.value;U.insp=null;U.area=null;save();render()}if(el.id==="uMin"){V().useMin=el.checked;save();render()}if(el.id==="setPhl"){S.set.phl=el.value;save()}if(el.id==="jphSel"){U.jph=el.value;render()}});
function bindLive(){if($("#uRes"))utLive()}
$("#langSel").innerHTML=LANGS.map(([k,l])=>`<option value="${k}">${l}</option>`).join("");$("#langSel").onchange=e=>{S.set.lang=e.target.value;save();render();if(!S.set.legalOk)legalShow(true)};
document.querySelectorAll("#nav button").forEach(b=>b.onclick=()=>go(b.dataset.tab));
document.addEventListener("visibilitychange",()=>{if(document.hidden&&U.jobDraft)U.jobDraft()});

/* ---------- start ---------- */
load();if(!S.cur&&S.vessels[0])S.cur=S.vessels[0].id;NAV.fix=S.set.fix||null;NAV.wx=S.set.wx||null;NAV.baro();render();if(!S.set.legalOk)legalShow(true);
joPull().then(c=>{if(c)render()}).catch(()=>{});window.addEventListener("pageshow",e=>{if(e.persisted)joPull().then(c=>{if(c)render()}).catch(()=>{})});
if("serviceWorker" in navigator&&location.protocol!=="file:")navigator.serviceWorker.register("sw.js").catch(()=>{});
