/* In-app live camera, same as the web Job Order: keep tapping 📸 for photo after photo,
   🔦 torch, 1×2×3×5× zoom and pinch. Photos only (JPEG in IndexedDB). Plus a small sheet
   for album photos (many at once) or a video that is turned into photos. */
const CX={
  en:{done:"✔ Done",tip:"📸 Keep tapping – take as many as you want. Then ✔ Done.",noTorch:"The torch cannot be switched on from here on this phone – turn it on from Control Center and continue.",allow:"Allow the camera (Settings → Superintendent's Habit → Camera)",wait:"Wait for the picture",added:"photos added",alb:"🖼 Photos from album (many)",vid:"🎬 Video → photos",cam:"📸 Live camera (torch, zoom, many photos)",cancel:"Cancel"},
  el:{done:"✔ Τέλος",tip:"📸 Πάτα συνέχεια – όσες φωτογραφίες θέλεις. Μετά ✔ Τέλος.",noTorch:"Ο φακός δεν ανάβει από εδώ σε αυτό το κινητό – άναψέ τον από το Control Center και συνέχισε.",allow:"Δώσε άδεια κάμερας (Ρυθμίσεις → Superintendent's Habit → Κάμερα)",wait:"Περίμενε την εικόνα",added:"φωτογραφίες προστέθηκαν",alb:"🖼 Φωτογραφίες από album (πολλές)",vid:"🎬 Βίντεο → φωτογραφίες",cam:"📸 Κάμερα (φακός, zoom, πολλές φωτογραφίες)",cancel:"Άκυρο"},
  fil:{done:"✔ Tapos",tip:"📸 Pindutin nang paulit-ulit – kahit ilang larawan. Pagkatapos ✔ Tapos.",noTorch:"Hindi mabuksan ang flashlight mula rito – buksan sa Control Center at magpatuloy.",allow:"Payagan ang camera (Settings → Superintendent's Habit → Camera)",wait:"Hintayin ang larawan",added:"larawan ang naidagdag",alb:"🖼 Mga larawan mula sa album (marami)",vid:"🎬 Video → mga larawan",cam:"📸 Camera (flashlight, zoom, maraming larawan)",cancel:"Kanselahin"},
  ru:{done:"✔ Готово",tip:"📸 Нажимайте снова и снова – сколько угодно фото. Затем ✔ Готово.",noTorch:"Фонарик нельзя включить отсюда на этом телефоне – включите его в Пункте управления и продолжайте.",allow:"Разрешите камеру (Настройки → Superintendent's Habit → Камера)",wait:"Подождите изображение",added:"фото добавлено",alb:"🖼 Фото из альбома (несколько)",vid:"🎬 Видео → фото",cam:"📸 Камера (фонарик, зум, много фото)",cancel:"Отмена"},
  uk:{done:"✔ Готово",tip:"📸 Натискайте знову і знову – скільки завгодно фото. Потім ✔ Готово.",noTorch:"Ліхтарик не вмикається звідси на цьому телефоні – увімкніть його в Пункті керування і продовжуйте.",allow:"Дозвольте камеру (Параметри → Superintendent's Habit → Камера)",wait:"Зачекайте на зображення",added:"фото додано",alb:"🖼 Фото з альбому (кілька)",vid:"🎬 Відео → фото",cam:"📸 Камера (ліхтарик, зум, багато фото)",cancel:"Скасувати"}};
const cxT=k=>((CX[typeof LG==="function"?LG():"en"]||CX.en)[k]||CX.en[k]);
let CAM=null;
function camUi(){if(document.getElementById("cxTc"))return;
  const st=document.createElement("style");st.textContent=`.cxtc{position:fixed;inset:0;background:#000;z-index:9000;display:flex;flex-direction:column;touch-action:none;overscroll-behavior:none;overflow:hidden}
.cxtc video{flex:1;width:100%;min-height:0;object-fit:cover;transform-origin:center center}
.cxtc .bar{display:flex;gap:10px;align-items:center;justify-content:space-around;padding:14px 12px calc(18px + env(safe-area-inset-bottom));position:relative;z-index:3;background:#000}
.cxtc button{border:0;border-radius:14px;padding:14px 16px;font:800 16px system-ui;background:rgba(255,255,255,.18);color:#fff}
.cxtc .shut{width:76px;height:76px;border-radius:50%;background:#fff;color:#000;font-size:28px;padding:0;box-shadow:0 0 0 5px rgba(255,255,255,.35)}
.cxtc .lt.on{background:#ffd84d;color:#3a2f00}
.cxtc .tn{position:absolute;z-index:2;top:calc(12px + env(safe-area-inset-top));left:12px;right:12px;background:rgba(0,0,0,.6);color:#fff;border-radius:10px;padding:8px 10px;font-size:14px;text-align:center}
.cxtc .zm{position:absolute;z-index:2;bottom:calc(200px + env(safe-area-inset-bottom));left:0;right:0;display:flex;justify-content:center;gap:10px}
.cxtc .zm button{padding:8px 12px;border-radius:20px;font-size:15px;background:rgba(0,0,0,.45)}.cxtc .zm button.on{background:#ffd84d;color:#3a2f00}
.cxtc .lst{position:absolute;z-index:2;bottom:calc(120px + env(safe-area-inset-bottom));left:14px;width:64px;height:64px;object-fit:cover;border-radius:10px;border:2px solid #fff}
.cxtc .cnt{position:absolute;z-index:2;bottom:calc(120px + env(safe-area-inset-bottom));right:14px;background:#c8102e;color:#fff;border-radius:12px;padding:4px 10px;font-weight:800}
.cxtc.hide,.cxtc .hide,.cxsh.hide{display:none}
.cxsh{position:fixed;inset:0;z-index:8999;background:rgba(0,0,0,.45);display:flex;align-items:flex-end}
.cxsh .in{background:var(--card,#fff);color:inherit;width:100%;border-radius:18px 18px 0 0;padding:14px 14px calc(18px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:10px}
.cxsh button{padding:16px;border-radius:14px;border:1px solid #c9d3dd;font:700 17px system-ui;background:#f3f6f9;color:#0f2d4a;text-align:left}
.cxsh button.p{background:#0f2d4a;color:#fff;border-color:#0f2d4a}`;document.head.appendChild(st);
  const d=document.createElement("div");d.id="cxTc";d.className="cxtc hide";
  d.innerHTML=`<video id="cxV" playsinline muted autoplay></video><div class="tn hide" id="cxN"></div><div class="cnt hide" id="cxC"></div><img class="lst hide" id="cxI" alt="">
  <div class="zm" id="cxZ"><button data-z="1">1×</button><button data-z="2">2×</button><button data-z="3">3×</button><button data-z="5">5×</button></div>
  <div class="bar"><button id="cxX"></button><button class="shut" id="cxS">📸</button><button class="lt" id="cxL">🔦 OFF</button></div>`;
  document.body.appendChild(d);
  document.getElementById("cxX").onclick=camClose;document.getElementById("cxS").onclick=camShot;
  document.getElementById("cxL").onclick=()=>camTorch(!(CAM&&CAM.on)).then(ok=>{if(CAM&&!CAM.on&&!ok){const n=document.getElementById("cxN");n.textContent=cxT("noTorch");n.classList.remove("hide")}});
  d.querySelectorAll("#cxZ button").forEach(b=>b.onclick=e=>{e.stopPropagation();camZoom(+b.dataset.z)});
  let d0=0,z0=1;const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
  d.addEventListener("touchstart",e=>{if(e.touches.length===2){d0=dist(e.touches);z0=CAM?CAM.z:1;e.preventDefault()}},{passive:false});
  d.addEventListener("touchmove",e=>{if(e.touches.length>=2){e.preventDefault();if(d0&&CAM){CAM.z=Math.max(1,Math.min(5,z0*dist(e.touches)/d0));if(!CAM.hw)document.getElementById("cxV").style.transform=CAM.z>1?`scale(${CAM.z})`:""}}},{passive:false});
  d.addEventListener("touchend",e=>{if(d0&&e.touches.length<2){d0=0;if(CAM)camZoom(CAM.z)}});
  ["gesturestart","gesturechange","gestureend"].forEach(n=>document.addEventListener(n,e=>{if(CAM)e.preventDefault()},{passive:false}));
  document.addEventListener("visibilitychange",()=>{if(document.hidden&&CAM)camClose()});}
function camZoomUi(){const z=CAM?CAM.z:1;document.querySelectorAll("#cxZ button").forEach(b=>b.classList.toggle("on",Math.abs(+b.dataset.z-z)<.05))}
async function camZoom(z){if(!CAM)return;z=Math.max(1,Math.min(5,z));CAM.z=z;let cap={};try{cap=CAM.tr.getCapabilities?CAM.tr.getCapabilities():{}}catch(e){}
  const v=document.getElementById("cxV");
  if(cap.zoom&&cap.zoom.max>1){try{await CAM.tr.applyConstraints({advanced:[{zoom:Math.min(cap.zoom.max,Math.max(cap.zoom.min||1,z))}]});CAM.hw=true;v.style.transform="";camZoomUi();return}catch(e){}}
  CAM.hw=false;v.style.transform=z>1?`scale(${z})`:"";camZoomUi()}
async function camTorch(on){if(!CAM)return false;try{await CAM.tr.applyConstraints({advanced:[{torch:on}]});const st=CAM.tr.getSettings?CAM.tr.getSettings():{};const ok=st.torch===undefined?true:!!st.torch===on;CAM.on=on&&ok}catch(e){CAM.on=false}
  const l=document.getElementById("cxL");l.classList.toggle("on",CAM.on);l.textContent=CAM.on?"🔦 ON":"🔦 OFF";return CAM.on}
async function camOpen(onKeys,fallback){camUi();
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){if(fallback)fallback();return}
  let st;try{st=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1080}},audio:false})}
  catch(e){if(typeof toast==="function")toast(cxT("allow"));if(fallback)fallback();return}
  const tr=st.getVideoTracks()[0];CAM={st,tr,keys:[],p:[],on:false,z:1,hw:false,cb:onKeys};
  const v=document.getElementById("cxV");v.style.transform="";v.srcObject=st;document.getElementById("cxX").textContent=cxT("done");
  document.getElementById("cxTc").classList.remove("hide");["cxC","cxI"].forEach(i=>document.getElementById(i).classList.add("hide"));camZoomUi();
  document.getElementById("cxL").textContent="🔦 OFF";document.getElementById("cxL").classList.remove("on");
  try{await v.play()}catch(e){}
  const n=document.getElementById("cxN");n.textContent=cxT("tip");n.classList.remove("hide");setTimeout(()=>n.classList.add("hide"),2500)}
function camShot(){if(!CAM)return;const v=document.getElementById("cxV"),W=v.videoWidth,H=v.videoHeight;if(!W){if(typeof toast==="function")toast(cxT("wait"));return}
  const dz=CAM.hw?1:CAM.z,sw=W/dz,sh=H/dz,k=Math.min(1,1280/Math.max(sw,sh)),c=document.createElement("canvas");c.width=Math.round(sw*k);c.height=Math.round(sh*k);
  c.getContext("2d").drawImage(v,(W-sw)/2,(H-sh)/2,sw,sh,0,0,c.width,c.height);
  const key="ph_"+uid(),du=c.toDataURL("image/jpeg",.72);CAM.keys.push(key);CAM.p.push(IDB.put(key,du).catch(()=>{}));
  const li=document.getElementById("cxI");li.src=du;li.classList.remove("hide");const cc=document.getElementById("cxC");cc.textContent="📸 "+CAM.keys.length;cc.classList.remove("hide");
  v.style.opacity=.3;setTimeout(()=>v.style.opacity=1,120);if(navigator.vibrate)navigator.vibrate(30)}
async function camClose(){if(!CAM)return;const c=CAM;CAM=null;try{c.tr.applyConstraints({advanced:[{torch:false}]}).catch(()=>{})}catch(e){}
  c.st.getTracks().forEach(t=>t.stop());document.getElementById("cxV").srcObject=null;document.getElementById("cxTc").classList.add("hide");
  await Promise.all(c.p).catch(()=>{});if(c.keys.length){if(typeof toast==="function")toast(`📸 ${c.keys.length} ${cxT("added")}`);c.cb&&c.cb(c.keys)}}
/* choice sheet: live camera / album (many) / video → photos */
function photoSheet(onKeys,openLib){camUi();let s=document.getElementById("cxSh");if(s)s.remove();s=document.createElement("div");s.id="cxSh";s.className="cxsh";
  s.innerHTML=`<div class="in"><button class="p" data-x="cam">${cxT("cam")}</button><button data-x="alb">${cxT("alb")}</button><button data-x="vid">${cxT("vid")}</button><button data-x="no" style="text-align:center">${cxT("cancel")}</button></div>`;
  s.onclick=e=>{const b=e.target.closest("button");if(!b&&e.target!==s)return;s.remove();const x=b&&b.dataset.x;
    if(x==="cam")camOpen(onKeys,openLib);else if(x==="alb")openLib();else if(x==="vid")videoPick(onKeys)};
  document.body.appendChild(s)}
