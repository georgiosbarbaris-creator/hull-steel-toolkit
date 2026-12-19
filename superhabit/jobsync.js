/* Superintendent's Habit → full Job Order app (jobs/index.html, same as the web Job Orders).
   Jobs made here (findings, UT, own inspection) are copied into the Job Order store "jobs_v1",
   with their photos (IndexedDB "jobs"/"b"). Data stays on the phone. */
const JO={
  db:null,
  open(){return this.db?Promise.resolve(this.db):new Promise((res,rej)=>{const r=indexedDB.open("jobs",1);r.onupgradeneeded=()=>r.result.createObjectStore("b");r.onsuccess=()=>{this.db=r.result;res(this.db)};r.onerror=()=>rej(r.error)})},
  async put(k,v){const d=await this.open();return new Promise((res,rej)=>{const t=d.transaction("b","readwrite");t.objectStore("b").put(v,k);t.oncomplete=()=>res();t.onerror=()=>rej(t.error)})},
  async has(k){const d=await this.open();return new Promise(res=>{const t=d.transaction("b","readonly"),r=t.objectStore("b").count(k);r.onsuccess=()=>res(r.result>0);r.onerror=()=>res(false)})}
};
const JO_RESP={"Ship's crew":"Crew","Yard":"Yard","Maker / service":"Maker / Service","Office":"Office","Contractor":"Yard"};
const JO_AREAS=["BRG","ACC","LSA","FWD","DECK","HOLD","CRN","AFT","ER","STG","HULL","DOC","OTH"];
async function joCopyPh(keys){const out=[];for(const k of keys||[]){try{if(!(await JO.has(k))){const d=await phGet(k);if(!d)continue;await JO.put(k,d)}out.push(k)}catch(e){}}return out}
async function joSync(v){
  if(!v)return 0;let S2;try{S2=JSON.parse(localStorage.getItem("jobs_v1")||"null")}catch(e){S2=null}
  if(!S2||!Array.isArray(S2.v))S2={v:[],it:[],l:[]};S2.it=S2.it||[];S2.l=S2.l||[];
  const nm=(v.name||"VESSEL").trim().toUpperCase();let ve=S2.v.find(x=>(x.name||"").toUpperCase()===nm);
  if(!ve){ve={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),name:nm};S2.v.push(ve)}
  let n=0;
  for(const j of v.jobs||[]){
    const id="sh_"+j.id;let it=S2.it.find(x=>x.id===id);const ph=await joCopyPh(j.photos),af=await joCopyPh(j.after);
    const st=j.st==="Verified"?"Done":j.st;
    if(!it){const no=S2.it.filter(x=>x.vid===ve.id).reduce((m,x)=>Math.max(m,x.no||0),0)+1;
      it={id,vid:ve.id,no,title:j.title||"",desc:j.desc||"",en:"",area:JO_AREAS.includes(j.area)?j.area:"OTH",phase:j.phase||"At sea",
        prio:j.prio==="High"?"High":"Normal",resp:JO_RESP[j.resp]||"Crew",src:j.src||"Own inspection",ref:j.ref||"",given:j.given||"",due:j.due||"",
        st,closed:j.closed||"",photos:ph,after:af,voice:[],spares:j.spares||"",log:[{t:j.given||"",x:"From Superintendent's Habit"}],lid:null};
      S2.it.push(it);n++}
    else{for(const k of ph)if(!it.photos.includes(k))it.photos.push(k);for(const k of af)if(!it.after.includes(k))it.after.push(k);
      if(st==="Done"&&it.st!=="Done"){it.st="Done";it.closed=j.closed||it.closed}}
  }
  try{localStorage.setItem("jobs_v1",JSON.stringify(S2))}catch(e){}
  return n
}
async function joOpen(v){try{await joSync(v)}catch(e){}location.href="jobs/index.html"+(v?"?v="+encodeURIComponent((v.name||"").trim()):"")}
const JO_T={en:"📋 Full Job Order app",el:"📋 Πλήρες Job Order",fil:"📋 Buong Job Order app",ru:"📋 Полный Job Order",uk:"📋 Повний Job Order"};
const JO_N={en:"Jobs, photos, walk-round, list PDF – same as the web Job Orders.",el:"Jobs, φωτογραφίες, walk-round, λίστα PDF – ίδιο με το web Job Orders.",fil:"Jobs, larawan, walk-round, listahan PDF – kapareho ng web Job Orders.",ru:"Работы, фото, обход, список PDF – как веб Job Orders.",uk:"Роботи, фото, обхід, список PDF – як веб Job Orders."};
const joBtn=()=>`<button class="btn p" data-act="joOpen" style="width:100%;margin-top:8px">${JO_T[LG()]||JO_T.en}</button><div class="note" style="margin-top:4px">${JO_N[LG()]||JO_N.en}</div>`;
