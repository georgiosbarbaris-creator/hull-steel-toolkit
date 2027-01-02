/* ===== Overland’s Habit · 📡 Plotter κάτω από την πυξίδα (Created by George Barbaris) =====
   Ίδιος κώδικας με την Επιβίωση 72+ (v29–v32): N-UP / H-UP / C-UP, RM / TM, κλίμακες km και NM, κύκλοι, MARK, πορείες από στίγμα σε στίγμα, επιστροφή, υψομετρικό προφίλ, GPX, τσέπη.
   Εδώ από κάτω έχει ζωντανό χάρτη μονοπατιών (MapLibre, omap.js), που δουλεύει και χωρίς internet όπου έχει κατέβει η περιοχή. */
const tnow=t=>new Date(t).toLocaleTimeString(LOC,{hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const PLRM=[50,100,200,500,1000,2000,5000,10000,20000,50000],PLRN=[0.125,0.25,0.5,1,2,4,6,8,10,12,16,24,48].map(v=>v*1852);let PLR=PLRM;/* v31: και σε NM */
let PL=Object.assign({o:'N',m:'RM',r:'A',map:1,c:null,u:'km'},LS.g('plot',{}));const plS=()=>LS.s('plot',PL);PLR=PL.u==='nm'?PLRN:PLRM;if(PL.r!=='A'&&!(PL.r>=0&&PL.r<PLR.length))PL.r='A';
let plLast=0,plAvg=null;
const MR=6378137,mX=lon=>MR*lon*Math.PI/180,mY=lat=>MR*Math.log(Math.tan(Math.PI/4+lat*Math.PI/360));
function plCog(){if(pos&&pos.hd!=null&&!isNaN(pos.hd)&&(pos.spd||0)>0.6)return pos.hd;const n=trk.length;if(n>=2){for(let i=n-2;i>=0&&i>n-15;i--){if(dist(trk[i],trk[n-1])>30)return brg(trk[i],trk[n-1])}}return null}
function plSog(){if(pos&&pos.spd!=null&&!isNaN(pos.spd))return pos.spd;const n=trk.length;if(n>=2&&trk[n-1].t&&trk[n-2].t){const dt=(trk[n-1].t-trk[n-2].t)/1000;if(dt>0&&dt<120)return dist(trk[n-2],trk[n-1])/dt}return null}
let plRej=0;
trkAdd=function(p){if(p.acc>60||(p.acc>35&&trk.length))return;const t=p.t||Date.now();
 /* φίλτρο Kalman (σαν τα GPS χειρός): ζυγίζει κάθε μέτρηση με την ακρίβειά της, σβήνει το «τρέμουλο» */
 if(!plAvg||t-plAvg.t>120000){plAvg={lat:p.lat,lon:p.lon,P:p.acc*p.acc,t,v:0,n:1};if(trk.length)return}else{const dt=Math.max(.2,(t-plAvg.t)/1000),j=dist(plAvg,p);
  if(j>50&&j/dt>Math.max(70,plAvg.v*1.5+20)){plRej=(plRej||0)+1;if(plRej<3)return;plRej=0;plAvg={lat:p.lat,lon:p.lon,P:p.acc*p.acc,t,v:j/dt,n:3}}else{plRej=0;const sp=p.spd!=null&&!isNaN(p.spd)?p.spd:plAvg.v;plAvg.P+=(1.5+sp*sp)*dt;const K=plAvg.P/(plAvg.P+p.acc*p.acc);
  const ol={lat:plAvg.lat,lon:plAvg.lon};plAvg.lat+=K*(p.lat-plAvg.lat);plAvg.lon+=K*(p.lon-plAvg.lon);plAvg.P*=(1-K);plAvg.v=plAvg.v*.7+.3*dist(ol,plAvg)/dt;plAvg.t=t;plAvg.n++}}
 const l=trk[trk.length-1],sp=Math.max(6,Math.min(20,p.acc*1.1));if(!l&&plAvg.n<3)return;if(l&&dist(l,plAvg)<sp)return;
 trk.push({lat:+plAvg.lat.toFixed(6),lon:+plAvg.lon.toFixed(6),t,a:Math.round(Math.sqrt(plAvg.P)),e:altNow(t)});if(trk.length>6000)trk.shift();LS.s('trk',trk)};
draw=function(){const cv=$('#cv');if(!cv)return;const x=cv.getContext('2d'),W=cv.width,H=cv.height,CX=W/2,CY=H/2,RAD=W/2-40;plLast=Date.now();
 const w=LS.g('wps',[]),T=tgt!=null?w[tgt]:null,me=pos||trk[trk.length-1]||w[0];
 x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.fillStyle='#07111c';if(PL.map&&plM.ok&&me){x.beginPath();x.rect(0,0,W,H);x.moveTo(CX+RAD,CY);x.arc(CX,CY,RAD,0,2*Math.PI,true);x.closePath();x.fill()}else x.fillRect(0,0,W,H);
 if(!me){x.fillStyle='#a9b8c8';x.font='28px sans-serif';x.textAlign='center';x.fillText(L2('Περιμένω GPS…','Waiting for GPS…'),CX,CY);return}
 /* κέντρο: RM = εσύ στο κέντρο, TM = σταθερό κέντρο (ξανακεντράρει στο 70%) */
 let c=me;if(PL.m==='TM'){if(!PL.c)PL.c={lat:me.lat,lon:me.lon};c=PL.c}
 /* κλίμακα */
 let rng;if(PL.r==='A'){let mx=80;[...trk.slice(-400),...(T?[T]:[]),...(trk[0]?[trk[0]]:[])].forEach(p=>mx=Math.max(mx,dist(c,p)));rng=PLR.find(r=>r>=mx*1.12)||PLR[PLR.length-1]}else rng=PLR[PL.r];
 if(PL.m==='TM'&&pos&&dist(c,pos)>rng*.7){PL.c={lat:pos.lat,lon:pos.lon};c=PL.c;plS()}
 const ppm=RAD/rng,cs=Math.cos(rad(c.lat)),cx0=mX(c.lon),cy0=mY(c.lat);
 const cog=plCog(),up=PL.o==='H'?(hdg!=null?hdg:cog||0):PL.o==='C'?(cog!=null?cog:(hdg||0)):0,ro=-rad(up);
 const L0=p=>[(mX(p.lon)-cx0)*cs*ppm,-(mY(p.lat)-cy0)*cs*ppm],P=p=>{const [a,b]=L0(p);return[CX+a*Math.cos(ro)-b*Math.sin(ro),CY+a*Math.sin(ro)+b*Math.cos(ro)]};
 x.save();x.beginPath();x.arc(CX,CY,RAD,0,7);x.clip();
 plGL(PL.map&&!plM.err,c,ppm,cs,up);
 /* κύκλοι απόστασης */
 x.strokeStyle=PL.map&&plM.ok?'#0d3b52':'#2a6a8a';x.lineWidth=PL.map?2:1.5;x.setLineDash([6,8]);{const RI=plRing(rng);for(let i=1;i*RI<rng-1e-6&&i<40;i++){x.beginPath();x.arc(CX,CY,RAD*i*RI/rng,0,7);x.stroke()}}/* v31: κύκλοι σαν ραντάρ */x.setLineDash([]);
 x.strokeStyle='#2a6a8a';x.beginPath();x.moveTo(CX-RAD,CY);x.lineTo(CX+RAD,CY);x.moveTo(CX,CY-RAD);x.lineTo(CX,CY+RAD);x.globalAlpha=.35;x.stroke();x.globalAlpha=1;
 /* ίχνος */
 if(trk.length>1){if(PL.map){x.strokeStyle='#1f1e1d';x.lineWidth=9;x.lineJoin='round';x.beginPath();trk.forEach((p,i)=>{const q=P(p);i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])});x.stroke()}x.strokeStyle='#fcbf49';x.lineWidth=5;x.lineJoin='round';x.beginPath();{let pv=null,pp=null;trk.forEach(p=>{const s=P(p);if(!pv)x.moveTo(s[0],s[1]);else if(p.t&&pv.t&&p.t-pv.t>90000&&dist(pv,p)>40){x.stroke();x.save();x.setLineDash([6,12]);x.lineWidth=3;x.beginPath();x.moveTo(pp[0],pp[1]);x.lineTo(s[0],s[1]);x.stroke();x.restore();x.beginPath();x.moveTo(s[0],s[1])}else x.lineTo(s[0],s[1]);pv=p;pp=s})}x.stroke();/* v32: κενά (σβηστή οθόνη) διακεκομμένα */
  const s=trk[0],[a,b]=P(s);x.font='34px sans-serif';x.textAlign='center';x.fillText('🏁',a+8,b+2)}
 /* γραμμή προς στόχο */
 if(T&&pos){const [a,b]=P(pos),[c2,d2]=P(T);x.strokeStyle='#fcbf49';x.lineWidth=2.5;x.setLineDash([10,8]);x.beginPath();x.moveTo(a,b);x.lineTo(c2,d2);x.stroke();x.setLineDash([])}
 /* πορείες από στίγμα σε στίγμα */plDrawLegs(x,P);
 /* σημεία */
 w.forEach((p,i)=>{const [a,b]=P(p);x.textAlign='center';x.font='32px sans-serif';x.fillText(tgt===i?'🎯':'⭐',a,b+11);x.font='bold 26px sans-serif';x.lineWidth=6;x.strokeStyle='#07111c';x.strokeText(p.n,a,b-22);x.fillStyle=tgt===i?'#fcbf49':'#fff';x.fillText(p.n,a,b-22)});
 /* εσύ: ακρίβεια, διάνυσμα πορείας (COG, 2′), γραμμή κεφαλής */
 if(pos){const [a,b]=P(pos);x.fillStyle='rgba(58,134,255,.2)';x.beginPath();x.arc(a,b,Math.max(8,pos.acc*ppm),0,7);x.fill();
  const sog=plSog();if(cog!=null&&sog>0.4){const L2m=sog*120,ang=rad(cog-up);x.strokeStyle='#2ecc71';x.lineWidth=4;x.beginPath();x.moveTo(a,b);x.lineTo(a+Math.sin(ang)*L2m*ppm,b-Math.cos(ang)*L2m*ppm);x.stroke()}
  const hh=hdg!=null?hdg:cog;if(hh!=null){const ang=rad(hh-up);x.strokeStyle=PL.map&&plM.ok?'#1f1e1d':'#ffffff';x.lineWidth=2;x.beginPath();x.moveTo(a,b);x.lineTo(a+Math.sin(ang)*RAD*2,b-Math.cos(ang)*RAD*2);x.globalAlpha=.6;x.stroke();x.globalAlpha=1;
   x.save();x.translate(a,b);x.rotate(ang);x.fillStyle='#3a86ff';x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.moveTo(0,-20);x.lineTo(13,14);x.lineTo(0,7);x.lineTo(-13,14);x.closePath();x.fill();x.stroke();x.restore()}
  else{x.fillStyle='#3a86ff';x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.arc(a,b,12,0,7);x.fill();x.stroke()}}
 x.restore();
 /* κλίμακα μοιρών γύρω-γύρω (σαν ραντάρ) */
 x.strokeStyle='#5c7d9a';x.lineWidth=2;x.beginPath();x.arc(CX,CY,RAD,0,7);x.stroke();x.fillStyle='#a9b8c8';x.textAlign='center';x.textBaseline='middle';
 for(let d=0;d<360;d+=5){const a=rad(d-up),r1=RAD,r2=RAD+(d%30?7:14);x.strokeStyle=d%30?'#3d5873':'#a9b8c8';x.lineWidth=d%30?1.5:2.5;x.beginPath();x.moveTo(CX+Math.sin(a)*r1,CY-Math.cos(a)*r1);x.lineTo(CX+Math.sin(a)*r2,CY-Math.cos(a)*r2);x.stroke();
  if(d%30===0){x.font=d===0?'bold 30px sans-serif':'21px sans-serif';x.fillStyle=d===0?'#ff4d4d':'#a9b8c8';x.fillText(d===0?L2('Β','N'):String(d).padStart(3,'0'),CX+Math.sin(a)*(RAD+27),CY-Math.cos(a)*(RAD+27))}}
 x.textBaseline='alphabetic';
 /* ετικέτες γωνιών */
 x.font='bold 30px sans-serif';x.textAlign='left';x.fillStyle='#e8f1ff';x.fillText(PL.o==='N'?'N-UP':PL.o==='H'?'H-UP':'C-UP',8,32);x.fillText(PL.m,8,66);
 x.textAlign='right';x.fillText(plFmR(rng)+(PL.r==='A'?' A':''),W-8,32);x.font='22px sans-serif';x.fillStyle='#a9b8c8';x.fillText(L2('κύκλοι ','rings ')+plFmR(plRing(rng)),W-8,62);
 if(PL.o!=='N'){x.textAlign='left';x.fillStyle='#fcbf49';x.font='bold 28px sans-serif';x.fillText((PL.o==='H'?'HDG ':'COG ')+String(Math.round(up)).padStart(3,'0')+'°',8,H-12)}
 plInfo(cog)};
function plInfo(cog){const e=$('#plinfo');if(!e)return;const w=LS.g('wps',[]),T=tgt!=null?w[tgt]:null,sog=plSog();let tl=0;for(let i=1;i<trk.length;i++)tl+=dist(trk[i-1],trk[i]);
 const F=(l,v,c)=>`<div style="background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:6px 4px;text-align:center"><div class="muted" style="font-size:.7em">${l}</div><div class="mono" style="font-weight:800;font-size:1.05em;${c?'color:'+c:''}">${v}</div></div>`;
 const t0=trk[0]&&trk[0].t,el=t0?Math.round((Date.now()-t0)/60000):null;
 let h=F('COG',cog!=null?String(Math.round(cog)).padStart(3,'0')+'°':'—')+F('SOG',plFmV(sog))+F('HDG',hdg!=null?String(Math.round(hdg)).padStart(3,'0')+'°':'—')+F(L2('Ακρίβεια','Accuracy'),pos?'±'+Math.round(pos.acc)+' m':'—',pos&&pos.acc>20?'#f77f00':'#2ecc71');
 if(T&&pos){const d=dist(pos,T),b=brg(pos,T);h+=F('BRG → '+esc(T.n).slice(0,10),String(Math.round(b)).padStart(3,'0')+'°','#fcbf49')+F('RNG',plFmD(d),'#fcbf49')+F('ETA',sog>0.4?Math.round(d/sog/60)+'′':'—')+F(L2('Στρίψε','Turn'),hdg!=null||cog!=null?(()=>{const dd=((b-(hdg!=null?hdg:cog))%360+540)%360-180;return Math.abs(dd)<10?'⬆':(dd>0?'➡ ':'⬅ ')+Math.abs(Math.round(dd))+'°'})():'—')}
 h+=F(L2('Διαδρομή','Track'),plFmD(tl))+F(L2('Σημεία','Points'),trk.length)+F(L2('Χρόνος','Time'),el!=null?(el>=60?Math.floor(el/60)+'h'+String(el%60).padStart(2,'0'):el+'′'):'—')+F('REC',rec?'⏺ ON':'OFF',rec?'#ff4d4d':'');
 e.innerHTML=`<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px">${h}</div>`}
function plSet(k,v){if(k==='o')PL.o=v;if(k==='m'){PL.m=v;PL.c=pos?{lat:pos.lat,lon:pos.lon}:null}if(k==='r')PL.r=v;if(k==='z'){const i=PL.r==='A'?3:PL.r;PL.r=Math.max(0,Math.min(PLR.length-1,i+v))}if(k==='map'){PL.map=PL.map?0:1;if(PL.map)plMap();else plMapOff()}
 plS();if(PL.o==='H'&&!orientOn)startOrient();plBar();draw()}
function plBar(){const e=$('#plbar');if(!e)return;const B=(on,t,f)=>`<button class="btn ${on?'p':''}" style="padding:7px 9px" onclick="${f}">${t}</button>`;
 e.innerHTML=`<div class="tools" style="margin:4px 0;gap:5px">${B(PL.o==='N','N-UP',"plSet('o','N')")}${B(PL.o==='H','H-UP',"plSet('o','H')")}${B(PL.o==='C','C-UP',"plSet('o','C')")}<span style="width:6px"></span>${B(PL.m==='RM','RM',"plSet('m','RM')")}${B(PL.m==='TM','TM',"plSet('m','TM')")}</div>
 <div class="tools" style="margin:4px 0;gap:5px">${B(0,'➖',"plSet('z',1)")}${B(PL.r==='A','AUTO',"plSet('r','A')")}${B(0,'➕',"plSet('z',-1)")}<span style="width:6px"></span>${B(PL.map,'🗺️ '+L2('Χάρτης','Map'),"plSet('map')")}${B(0,'⬇️ '+L2('Χάρτης offline','Offline map'),"go('map')")}</div>
 <div class="tools" style="margin:4px 0;gap:5px">${B(0,'🚩 MARK','plMark()')}${B(0,'🏁 '+L2('Πίσω στην αφετηρία','Back to start'),'plHome()')}${B(0,'↩️ '+L2('Ίδιο δρόμο πίσω','Same way back'),"go('t/back')")}${B(0,'📖 '+L2('Οδηγίες','Guide'),'plGuide()')}</div>`}
function plMark(){if(!pos){alert(L2('Περίμενε το GPS.','Wait for GPS.'));return}const w=LS.g('wps',[]),n='🚩'+(plMarks().length+1)+' · '+tnow(Date.now());w.push({n,lat:pos.lat,lon:pos.lon,t:Date.now()});LS.s('wps',w);vib([80,40,80]);refWps();draw()}
function plHome(){if(!trk.length){alert(L2('Δεν υπάρχει καταγραφή. Πάτα «Κατέγραφε» στην αρχή της διαδρομής.','No track yet. Press “Record” at the start of your route.'));return}const s=trk[0],w=LS.g('wps',[]);let i=w.findIndex(p=>p.n.startsWith('🏁')&&Math.abs(p.lat-s.lat)<1e-6&&Math.abs(p.lon-s.lon)<1e-6);if(i<0){w.push({n:'🏁 '+L2('Αφετηρία','Start'),lat:s.lat,lon:s.lon,t:s.t||Date.now()});i=w.length-1;LS.s('wps',w)}setTgt(i);if(!orientOn)startOrient()}
/* Όταν ο χάρτης είναι εκτός οθόνης δεν ζωγραφίζεται, για να μην κόβει την πυξίδα από πάνω. Ζωγραφίζεται μόλις φανεί. */
let plOff=0;{const _d=draw,out=()=>{const a=$('#cv'),b=$('#plinfo')||a;return !!a&&(a.getBoundingClientRect().top>innerHeight||b.getBoundingClientRect().bottom<0)};
 draw=function(){if(plLast&&out()){plOff=1;return}plOff=0;_d()};window.addEventListener('scroll',()=>{if(plOff&&!out())draw()},{passive:true})}
{const _o=onOr;onOr=function(e){_o(e);if(PL.o==='H'&&Date.now()-plLast>120)draw()}}
const ETH=4,altNow=t=>ALT.v==null||Math.abs((t||Date.now())-ALT.t)>180000?undefined:Math.round(ALT.v*10)/10;
/* ανάβαση/κατάβαση με υστέρηση: μετράει μόνο όταν η αλλαγή ξεπεράσει τα 4 m */
function eleUD(arr,ref){let up=0,dn=0;for(const e of arr){if(e==null)continue;if(ref==null){ref=e;continue}const d=e-ref;if(d>=ETH){up+=d;ref=e}else if(d<=-ETH){dn-=d;ref=e}}return {up,dn}}
function eleSt(){const E=[];let d=0,mn=Infinity,mx=-Infinity;for(let i=0;i<trk.length;i++){if(i)d+=dist(trk[i-1],trk[i]);const e=trk[i].e;if(e!=null){E.push([d,e]);mn=Math.min(mn,e);mx=Math.max(mx,e)}}
 const u=eleUD(E.map(q=>q[1]));return {E,g:u.up,l:u.dn,mn,mx,d}}
function eleGrade(E){const n=trk.length;if(E.length<2||!n||!trk[n-1].t||Date.now()-trk[n-1].t>120000)return null;const [d1,e1]=E[E.length-1];
 for(let i=E.length-2;i>=0;i--){const [d0,e0]=E[i];if(d1-d0>=60)return d1-d0<500?(e1-e0)/(d1-d0)*100:null}return null}
const eleM=v=>v==null||!isFinite(v)?'—':Math.round(v)+' m';
function niceStep(v){const p=10**Math.floor(Math.log10(v||1)),n=v/p;return (n<=1?1:n<=2?2:n<=5?5:10)*p}
/* ---- το κουτί κάτω από το Plotter ---- */
let eleLast=0;
function eleUpd(force){const box=$('#plele');if(!box)return;const now=Date.now();if(!force&&now-eleLast<1200)return;eleLast=now;
 const S=eleSt(),o=altOff(),cur=ALT.v!=null?ALT.v:(pos&&pos.alt!=null?pos.alt:null),gr=eleGrade(S.E),t0=S.E.length?S.E[0][1]:null,ok=S.E.length>1;
 const F=(l,v,c)=>`<div style="background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:6px 4px;text-align:center"><div class="muted" style="font-size:.7em">${l}</div><div class="mono" style="font-weight:800;font-size:1em;white-space:nowrap;${c?'color:'+c:''}">${v}</div></div>`;
 $('#eleg').innerHTML=F('⛰️ '+L2('Υψόμετρο','Altitude'),cur!=null?eleM(cur+o):'—')+F('↗ '+L2('Ανάβαση','Ascent'),ok?'+'+Math.round(S.g)+' m':'—','#2ecc71')+F('↘ '+L2('Κατάβαση','Descent'),ok?'−'+Math.round(S.l)+' m':'—','#ff8a65')+F(L2('Κλίση','Grade'),gr!=null?(gr>0?'+':'')+Math.round(gr)+'%':'—',gr!=null&&Math.abs(gr)>=20?'#f77f00':'');
 let h='';
 if(cur==null)h=L2('⛰️ Περιμένω υψόμετρο από το GPS… (1–2 λεπτά σε ανοιχτό ουρανό)','⛰️ Waiting for GPS altitude… (1–2 minutes under open sky)');
 else if(t0!=null){const df=cur-t0;h=`🏁 ${L2('Αφετηρία','Start')} <b>${eleM(t0+o)}</b> · ${Math.abs(df)<ETH?L2('είσαι στο ίδιο ύψος','you are at the same height'):L2(`είσαι <b>${Math.round(Math.abs(df))} m πιο ${df>0?'ψηλά':'χαμηλά'}</b>`,`you are <b>${Math.round(Math.abs(df))} m ${df>0?'higher':'lower'}</b>`)}`;
  if(ok)h+=`<br>↩️ ${L2('Για να γυρίσεις από τον ίδιο δρόμο','To go back the same way')}: ↗ <b>+${Math.round(S.l)} m</b> · ↘ <b>−${Math.round(S.g)} m</b><br>${L2('Ψηλότερο','Highest')} ${eleM(S.mx+o)} · ${L2('Χαμηλότερο','Lowest')} ${eleM(S.mn+o)}${o?` · <span style="color:#fcbf49">${L2('διόρθωση','correction')} ${o>0?'+':''}${Math.round(o)} m</span>`:''}`}
 else h=L2('Πάτα «⏺ Κατέγραφε τη διαδρομή μου» για ανάβαση, κατάβαση και προφίλ.','Press “⏺ Record my route” for ascent, descent and profile.');
 $('#elei').innerHTML=h;eleProf($('#plprof'),S,o)}
/* ---- υψομετρικό προφίλ ---- */
function eleProf(cv,S,o){if(!cv)return;const r=cv.getBoundingClientRect();if(!r.width)return;const u=Math.min(3,window.devicePixelRatio||1),W=Math.round(r.width*u),H=Math.round(140*u);
 if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const x=cv.getContext('2d'),E=S.E;x.setTransform(1,0,0,1,0,0);x.fillStyle='#07111c';x.fillRect(0,0,W,H);
 const pm=$('#plprofm');if(E.length<2){if(pm){pm.style.display='flex';pm.textContent=rec?L2('⛰️ Το προφίλ φτιάχνεται καθώς προχωράς…','⛰️ The profile builds as you move…'):L2('⛰️ Υψομετρικό προφίλ: πάτα «⏺ Κατέγραφε τη διαδρομή μου»','⛰️ Elevation profile: press “⏺ Record my route”')}return}if(pm)pm.style.display='none';/* v39: το μήνυμα είναι πλέον HTML πάνω στον καμβά (στο iPhone το κείμενο του καμβά έβγαινε κομμένο δεξιά) */
 const L=40*u,R=10*u,T=12*u,B=18*u,D=Math.max(E[E.length-1][0],1);let lo=S.mn,hi=S.mx;if(hi-lo<20){const m=(hi+lo)/2;lo=m-10;hi=m+10}const pd=(hi-lo)*.12;lo-=pd;hi+=pd;
 const X=d=>L+(W-L-R)*d/D,Y=e=>T+(H-T-B)*(1-(e-lo)/(hi-lo));
 x.strokeStyle='#1f3550';x.lineWidth=u;x.fillStyle='#8fb3d9';x.font=`${Math.round(10*u)}px sans-serif`;x.textAlign='right';x.textBaseline='middle';
 const st=niceStep((hi-lo)/3);for(let v=Math.ceil(lo/st)*st;v<=hi;v+=st){const y=Y(v);x.beginPath();x.moveTo(L,y);x.lineTo(W-R,y);x.stroke();x.fillText(Math.round(v+o)+' m',L-4*u,y)}
 const e0=E[0][1];x.setLineDash([4*u,4*u]);x.strokeStyle='#2ecc71';x.beginPath();x.moveTo(L,Y(e0));x.lineTo(W-R,Y(e0));x.stroke();x.setLineDash([]);
 const gd=x.createLinearGradient(0,T,0,H-B);gd.addColorStop(0,'rgba(252,191,73,.55)');gd.addColorStop(1,'rgba(252,191,73,.04)');
 x.beginPath();x.moveTo(X(0),H-B);E.forEach(([d,e])=>x.lineTo(X(d),Y(e)));x.lineTo(X(E[E.length-1][0]),H-B);x.closePath();x.fillStyle=gd;x.fill();
 x.beginPath();E.forEach(([d,e],i)=>i?x.lineTo(X(d),Y(e)):x.moveTo(X(d),Y(e)));x.strokeStyle='#fcbf49';x.lineWidth=2*u;x.lineJoin='round';x.stroke();
 /* ψηλότερο σημείο */
 let mi=0;E.forEach((q,i)=>{if(q[1]>E[mi][1])mi=i});if(S.mx-S.mn>=ETH){const [dm,em]=E[mi];x.fillStyle='#fff';x.font=`bold ${Math.round(10*u)}px sans-serif`;x.textAlign=X(dm)>W*.75?'right':'left';x.textBaseline='bottom';x.fillText('▲ '+Math.round(em+o)+' m',X(dm),Y(em)-3*u)}
 x.font=`${Math.round(14*u)}px sans-serif`;x.textAlign='left';x.textBaseline='bottom';x.fillStyle='#fff';x.fillText('🏁',X(0)+2*u,Y(e0)-2*u);
 const [dl,el]=E[E.length-1];x.fillStyle='#3a86ff';x.strokeStyle='#fff';x.lineWidth=2*u;x.beginPath();x.arc(X(dl),Y(el),5*u,0,7);x.fill();x.stroke();
 x.fillStyle='#8fb3d9';x.font=`${Math.round(10*u)}px sans-serif`;x.textBaseline='bottom';x.textAlign='left';x.fillText('0',L,H-2*u);x.textAlign='right';x.fillText(plFmD(D),W-R,H-2*u);x.textAlign='center';x.fillText(L2('απόσταση →','distance →'),(L+W-R)/2,H-2*u)}
function eleCal(){const cur=ALT.v!=null?ALT.v:(pos&&pos.alt!=null?pos.alt:null);if(cur==null){alert(L2('Περίμενε να δώσει υψόμετρο το GPS (1–2 λεπτά σε ανοιχτό ουρανό).','Wait for the GPS altitude (1–2 minutes under open sky).'));return}
 const v=prompt(L2('Γράψε το σωστό υψόμετρο εκεί που είσαι τώρα, σε μέτρα (από πινακίδα, χάρτη, κορυφή ή 0 δίπλα στη θάλασσα). Άδειο = χωρίς διόρθωση.','Type the correct altitude where you are now, in metres (from a sign, a map, a summit or 0 at the seashore). Empty = no correction.'),Math.round(cur+altOff()));
 if(v===null)return;const n=parseFloat(String(v).replace(',','.'));LS.s('altOff',String(v).trim()===''||isNaN(n)?0:Math.round((n-cur)*10)/10);eleUpd(1)}
/* ---- σύνδεση με τον Plotter (σελίδα Πυξίδα & GPS) ---- */
{const _p=plInfo;plInfo=function(c){_p(c);eleUpd()}}
const PLRG={50:10,100:25,200:50,500:100,1000:250,2000:500,5000:1000,10000:2000,20000:5000,50000:10000},PLRGN={0.125:.025,0.25:.05,0.5:.1,1:.25,2:.5,4:1,6:1,8:2,10:2,12:2,16:4,24:4,48:8};
function plRing(r){if(PL.u==='nm'){const g=PLRGN[+(r/1852).toFixed(3)];return g?g*1852:r/4}return PLRG[r]||r/4}
function plFmR(m){if(PL.u!=='nm')return fmD(m);const v=m/1852;return String(+v.toFixed(v<1?3:2))+' NM'}
function plFmD(m){if(m==null||isNaN(m))return '—';return PL.u==='nm'?(m/1852).toFixed(m<18520?2:1)+' NM':fmD(m)}
const plFmV=v=>v==null||isNaN(v)?'—':PL.u==='nm'?(v*1.943844).toFixed(1)+' kn':(v*3.6).toFixed(1)+' km/h';
const plB3=b=>String(Math.round(((b%360)+360)%360)%360).padStart(3,'0')+'°';
function plUnit(u){if(PL.u===u)return;const old=PL.r==='A'?null:PLR[PL.r];PL.u=u;PLR=u==='nm'?PLRN:PLRM;
 if(old!=null){let bi=0;PLR.forEach((r,i)=>{if(Math.abs(Math.log(r/old))<Math.abs(Math.log(PLR[bi]/old)))bi=i});PL.r=bi}plS();plBar();draw();try{eleUpd(1)}catch(e){}if($('#pllog')&&$('#pllog').innerHTML)plLog(1)}
/* στίγματα της τρέχουσας διαδρομής = τα 🚩 MARK από την ώρα της αφετηρίας και μετά */
function plMarks(){const t0=trk[0]&&trk[0].t||0;return LS.g('wps',[]).filter(p=>/^🚩/.test(p.n)&&(p.t||0)>=t0-60000).sort((a,b)=>(a.t||0)-(b.t||0))}
function plLegs(){const L=[];if(trk.length)L.push(trk[0]);L.push(...plMarks());if(pos&&L.length)L.push(pos);return L}
function plDrawLegs(x,P){const LG=plLegs();for(let i=1;i<LG.length;i++){const [a1,b1]=P(LG[i-1]),[a2,b2]=P(LG[i]),now=LG[i]===pos;
  x.strokeStyle='#4cc9f0';x.lineWidth=now?2:3;x.setLineDash(now?[4,8]:[16,9]);x.beginPath();x.moveTo(a1,b1);x.lineTo(a2,b2);x.stroke();x.setLineDash([]);
  const lt=plB3(brg(LG[i-1],LG[i]))+' · '+plFmD(dist(LG[i-1],LG[i]));x.font='bold 22px sans-serif';const tw=x.measureText(lt).width;
  if(Math.hypot(a2-a1,b2-b1)>tw+60){const mx=(a1+a2)/2,my=(b1+b2)/2;x.fillStyle='rgba(7,17,28,.85)';x.fillRect(mx-tw/2-7,my-16,tw+14,32);x.fillStyle='#4cc9f0';x.textAlign='center';x.textBaseline='middle';x.fillText(lt,mx,my);x.textBaseline='alphabetic'}}}
/* 📋 ημερολόγιο στιγμάτων (σαν ημερολόγιο γέφυρας) */
function plLog(keep){const e=$('#pllog');if(!e)return;if(e.innerHTML&&!keep){e.innerHTML='';return}
 const R=[];if(trk[0])R.push({n:'🏁 '+L2('Αφετηρία','Start'),p:trk[0],t:trk[0].t});plMarks().forEach((m,i)=>R.push({n:'🚩 '+(i+1),p:m,t:m.t}));if(pos&&R.length)R.push({n:'🔵 '+L2('Τώρα','Now'),p:pos,t:Date.now()});
 let tl=0;for(let i=1;i<trk.length;i++)tl+=dist(trk[i-1],trk[i]);
 const rows=R.map((r,i)=>{const pv=i?R[i-1]:null,d=pv?dist(pv.p,r.p):0,dt=pv&&r.t&&pv.t?(r.t-pv.t)/1000:0;
  return `<tr><td><b>${r.n}</b><br>${r.t?tnow(r.t):''}</td><td class="mono">${ddm(r.p.lat,'N','S')}<br>${ddm(r.p.lon,'E','W')}</td><td>${pv?`${plB3(brg(pv.p,r.p))}<br>${plFmD(d)}${dt>30?`<br><small>${plFmV(d/dt)}</small>`:''}`:'—'}</td></tr>`}).join('');
 e.innerHTML=`<div class="box" style="margin:6px 0"><b>📋 ${L2('Στίγματα & πορείες','Fixes & courses')}</b><div class="muted">${L2('Διαδρομή','Track')} <b>${plFmD(tl)}</b>${trk[0]&&trk[0].t?` · ${L2('από','since')} ${tnow(trk[0].t)}`:''}</div>
 ${R.length?`<table class="sunt"><tr><th>#</th><th>${L2('Θέση','Position')}</th><th>${L2('Πορεία · απόσταση · ταχύτητα από το προηγούμενο','Course · distance · speed from the previous')}</th></tr>${rows}</table>`:`<div class="muted">${L2('Πάτα «⏺ Κατέγραφε» στην αφετηρία και «🚩 MARK» σε κάθε στροφή, διασταύρωση ή σημάδι.','Press “⏺ Record” at the start and “🚩 MARK” at every turn, junction or landmark.')}</div>`}
 <div class="tools" style="margin:6px 0 0"><button class="btn" onclick="plGPX()">💾 GPX</button><button class="btn" onclick="$('#pllog').innerHTML=''">✖ ${L2('Κλείσε','Close')}</button></div></div>`}
/* 💾 GPX – συσκευές GPS, Google Earth, OpenCPN, Navionics */
function plGPX(){const w=LS.g('wps',[]),o=typeof altOff==='function'?altOff():0,iso=t=>new Date(t).toISOString(),xe=s=>String(s).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]));
 if(!trk.length&&!w.length){alert(L2('Δεν υπάρχει ακόμα διαδρομή ή σημείο για αποθήκευση. Ό,τι έγραψες από τον Χάρτη είναι στο Χάρτης → Διαδρομές.','There is no track or waypoint to save yet. Tracks recorded on the Map are in Map → Routes.'));return}
 const d=new Date(),p2=n=>String(n).padStart(2,'0'),ds=`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}_${p2(d.getHours())}${p2(d.getMinutes())}`;
 let g='<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Overland’s Habit" xmlns="http://www.topografix.com/GPX/1/1">\n';
 w.forEach(p=>g+=`<wpt lat="${(+p.lat).toFixed(6)}" lon="${(+p.lon).toFixed(6)}">${p.t?`<time>${iso(p.t)}</time>`:''}<name>${xe(p.n)}</name></wpt>\n`);
 if(trk.length)g+=`<trk><name>Track ${ds}</name><trkseg>\n`+trk.map(p=>`<trkpt lat="${p.lat}" lon="${p.lon}">${p.e!=null?`<ele>${(p.e+o).toFixed(1)}</ele>`:''}${p.t?`<time>${iso(p.t)}</time>`:''}</trkpt>`).join('\n')+'\n</trkseg></trk>\n';
 g+='</gpx>\n';const name=`track_${ds}.gpx`,bl=new Blob([g],{type:'application/gpx+xml'});
 try{const f=new File([bl],name,{type:'application/gpx+xml'});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:name}).catch(()=>{});return}}catch(e){}
 const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000)}
/* κουμπιά: NM / km · 📋 · 💾 */
{const _b=plBar;plBar=function(){_b();const e=$('#plbar');if(!e)return;const B=(on,t,f)=>`<button class="btn ${on?'p':''}" style="padding:7px 9px" onclick="${f}">${t}</button>`;
 e.insertAdjacentHTML('beforeend',`<div class="tools" style="margin:4px 0;gap:5px">${B(PL.u==='nm','⚓ NM',"plUnit('nm')")}${B(PL.u!=='nm','km',"plUnit('km')")}<span style="width:6px"></span>${B(0,'📋 '+L2('Στίγματα','Fixes'),'plLog()')}${B(0,'💾 GPX','plGPX()')}</div>`)}}
const WLok=()=>'wakeLock' in navigator;
function plScr(){if(!WLok()){alert(L2('Αυτό το κινητό/browser δεν επιτρέπει σε εφαρμογή να κρατάει την οθόνη ανοιχτή.\n\nΚάν’ το από τις ρυθμίσεις:\n• Android: Ρυθμίσεις → Οθόνη → Λήξη χρονικού ορίου οθόνης → 30 λεπτά\n• iPhone: Ρυθμίσεις → Οθόνη & φωτεινότητα → Αυτόματο κλείδωμα → Ποτέ\n\nΚαι μην πατάς το κουμπί κλειδώματος όσο καταγράφεις.','This phone/browser does not let an app keep the screen on.\n\nDo it in the settings:\n• Android: Settings → Display → Screen timeout → 30 minutes\n• iPhone: Settings → Display & Brightness → Auto-Lock → Never\n\nAnd do not press the lock button while recording.'));return}
 keepOn=!keepOn;LS.s('keepon',keepOn);if(keepOn)wake(1);else if(!rec)wake(0);plBar();
 plTip(keepOn?L2('💡 Η οθόνη δεν θα σβήνει όσο η εφαρμογή είναι ανοιχτή.','💡 The screen will not turn off while the app is open.'):rec?L2('Η οθόνη μένει ανοιχτή όσο καταγράφεις – σβήνει όταν σταματήσεις.','The screen stays on while recording – it sleeps when you stop.'):L2('⏾ Η οθόνη σβήνει κανονικά.','⏾ The screen sleeps normally.'))}
function plTip(t,warn){let e=$('#pltip');if(!e){e=document.createElement('div');e.id='pltip';document.body.appendChild(e)}
 e.setAttribute('style',`position:fixed;left:10px;right:10px;top:calc(env(safe-area-inset-top) + 64px);z-index:96;background:${warn?'#7a1f12':'#1d3557'};color:#fff;border:1px solid ${warn?'#f77f00':'#3a86ff'};border-radius:14px;padding:12px 14px;font-weight:700;box-shadow:0 6px 20px #0008`);
 e.innerHTML=`${t}<div style="text-align:right;margin-top:6px"><button class="btn" onclick="this.closest('#pltip').remove()">OK</button></div>`;clearTimeout(plTip.tm);plTip.tm=setTimeout(()=>{const x=$('#pltip');if(x)x.remove()},warn?15000:4000)}
/* 🔋 Τσέπη */
const PKT={iv:null};
function plPocket(){wake(1);plPocketOff(1);const o=document.createElement('div');o.id='pkt';
 o.setAttribute('style','position:fixed;inset:0;z-index:97;background:#000;display:flex;align-items:center;justify-content:center;text-align:center;user-select:none;-webkit-user-select:none;touch-action:none');
 o.innerHTML=`<div id="pkti" style="font:600 19px/1.6 system-ui,sans-serif;color:#5f5f5f;transition:transform 1.5s"></div>
 <div style="position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom) + 26px);font:14px system-ui,sans-serif;color:#3d3d3d">🔋 ${L2('Τσέπη – κράτα πατημένο 2″ για έξοδο','Pocket – hold 2″ to exit')}</div>
 <div id="pktr" style="position:absolute;left:0;bottom:0;height:6px;width:0;background:#2a9d8f"></div>`;document.body.appendChild(o);
 let t0=0,raf=0;const up=()=>{cancelAnimationFrame(raf);raf=0;const r=$('#pktr');if(r)r.style.width='0'};
 o.addEventListener('pointerdown',e=>{e.preventDefault();t0=Date.now();const step=()=>{const f=Math.min(1,(Date.now()-t0)/2000),r=$('#pktr');if(r)r.style.width=f*100+'%';if(f>=1){vib(60);plPocketOff();return}raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)});
 ['pointerup','pointercancel','pointerleave'].forEach(ev=>o.addEventListener(ev,up));o.addEventListener('contextmenu',e=>e.preventDefault());
 PKT.iv=setInterval(pkUpd,2000);pkUpd()}
function plPocketOff(quiet){if(PKT.iv){clearInterval(PKT.iv);PKT.iv=null}const o=$('#pkt');if(o)o.remove();if(!quiet&&!keepOn&&!rec)wake(0)}
function pkUpd(){const e=$('#pkti');if(!e)return;let tl=0;for(let i=1;i<trk.length;i++)tl+=dist(trk[i-1],trk[i]);const t0=trk[0]&&trk[0].t,now=Date.now();
 const dur=ms=>{const s=Math.floor(ms/1000);return Math.floor(s/3600)+':'+String(Math.floor(s/60)%60).padStart(2,'0')};
 const age=pos&&pos.t?Math.round((now-pos.t)/1000):null;
 e.innerHTML=`${rec?`<span style="color:#7a2a2a">⏺</span> ${L2('ΚΑΤΑΓΡΑΦΗ','REC')}${t0?' '+dur(now-t0):''}`:'⏸ '+L2('χωρίς καταγραφή','not recording')}<br>
 ${L2('Διαδρομή','Track')} ${plFmD(tl)}${pos&&trk[0]?`<br>🏁 ${plFmD(dist(pos,trk[0]))} · ${plB3(brg(pos,trk[0]))}`:''}<br>
 <span style="font-size:.8em">GPS ${pos?'±'+Math.round(pos.acc)+' m':'—'}${age!=null&&age>20?` · ⚠️ ${age}″`:''} · ${WL?'💡':'⚠️ '+L2('η οθόνη μπορεί να σβήσει','screen may sleep')}</span>`;
 e.style.transform=`translate(${Math.round(Math.random()*40-20)}px,${Math.round(Math.random()*80-40)}px)`}/* μικρή μετακίνηση: να μη «καίγεται» η οθόνη */
/* προειδοποίηση όταν η οθόνη έκλεισε κατά την καταγραφή */
let plHid=0;document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){plHid=Date.now();return}
 const h=plHid?Date.now()-plHid:0;plHid=0;if(rec&&h>30000){const m=Math.round(h/60000);vib([200,100,200]);
  plTip(L2(`⚠️ Η οθόνη ήταν κλειστή ${m<1?'λιγότερο από 1':m}′ και το κινητό ΔΕΝ έγραφε θέση. Το κενό φαίνεται με διακεκομμένη γραμμή.<br><small style="font-weight:400">Για να μη γίνει ξανά: «💡 Οθόνη» ή «🔋 Τσέπη» στον Plotter – και μην πατάς το κουμπί κλειδώματος.</small>`,`⚠️ The screen was off for ${m<1?'less than 1':m} min and the phone did NOT record position. The gap is shown as a dashed line.<br><small style="font-weight:400">To avoid it: “💡 Screen” or “🔋 Pocket” in the Plotter – and do not press the lock button.</small>`),1)}});
/* κουμπιά στον Plotter */
{const _b=plBar;plBar=function(){_b();const e=$('#plbar');if(!e)return;const on=keepOn||rec,B=(a,t,f)=>`<button class="btn ${a?'p':''}" style="padding:7px 9px" onclick="${f}">${t}</button>`;
 e.insertAdjacentHTML('beforeend',`<div class="tools" style="margin:4px 0;gap:5px">${B(on,(on?'💡 ':'⏾ ')+(keepOn?L2('Οθόνη: πάντα ανοιχτή','Screen: always on'):rec?L2('Οθόνη: ανοιχτή όσο καταγράφει','Screen: on while recording'):L2('Οθόνη: σβήνει','Screen: sleeps'))+(WLok()?'':' ⚠️'),'plScr()')}${B(0,'🔋 '+L2('Τσέπη','Pocket'),'plPocket()')}</div>`)}}
{const _t=togRec;togRec=function(){_t();try{plBar()}catch(e){}}}
{const _s=stopAll;stopAll=function(){_s();plPocketOff(1)}}
const PLG=[
['tip','Το plotter δουλεύει σαν το ραντάρ του βαποριού ή σαν μια συσκευή GPS πεζοπορίας: εσύ, η διαδρομή σου, τα σημεία και ο στόχος σε κύκλους απόστασης. Δουλεύει χωρίς internet. Ο χάρτης από κάτω θέλει να έχεις κατεβάσει την περιοχή πριν.','The plotter works like a ship’s radar or a hiking GPS unit: you, your track, your points and the target inside range rings. It works without internet (the background map only if you download it first).'],
['h','Πριν φύγεις – 1 λεπτό','Before you leave – 1 minute'],
['step','Βγες σε ανοιχτό χώρο. Περίμενε μέχρι η «Ακρίβεια» να γράψει ±10 m ή καλύτερα (πράσινο).','Go to an open spot. Wait until “Accuracy” shows ±10 m or better (green).'],
['step','Πάτα «⏺ Κατέγραφε τη διαδρομή μου». Το πρώτο σημείο γίνεται 🏁 Αφετηρία.','Press “⏺ Record my route”. The first point becomes 🏁 Start.'],
['step','Πάτα «💡 Οθόνη» και κράτα την εφαρμογή ανοιχτή – με κλειδωμένο κινητό το GPS σταματάει.','Turn on “💡 Screen” and keep the app open – with the phone locked GPS stops.'],
['step','Για χάρτη χωρίς internet: «⬇️ Χάρτης offline» ανοίγει τον Χάρτη. Εκεί πάτα ⬇️ και κατέβασε την περιοχή.','For a map without internet: “⬇️ Offline map” opens the Map. Tap ⬇️ there and download the area.'],
['h','Τα κουμπιά – σαν ραντάρ','The buttons – like a radar'],
['li','N-UP (North up): ο Βορράς πάντα πάνω, σαν χάρτης. Το καλύτερο για να καταλάβεις πού είσαι.','N-UP (North up): North always up, like a map. Best to understand where you are.'],
['li','H-UP (Head up): πάνω είναι προς τα πού κοιτάς (πυξίδα κινητού). Στρίβεις εσύ, γυρίζει η εικόνα. Το πιο εύκολο όταν στέκεσαι και ψάχνεις κατεύθυνση.','H-UP (Head up): up is where you face (phone compass). You turn, the picture turns. Easiest when standing and looking for a direction.'],
['li','C-UP (Course up): πάνω είναι προς τα πού ΠΡΑΓΜΑΤΙΚΑ προχωράς (από το GPS). Δεν το επηρεάζουν μέταλλα και μαγνήτες – το καλύτερο όταν περπατάς ή οδηγείς.','C-UP (Course up): up is where you REALLY move (from GPS). Metal and magnets do not affect it – best when walking or driving.'],
['li','RM (Relative Motion): εσύ μένεις πάντα στο κέντρο, «κινείται» ο κόσμος γύρω σου.','RM (Relative Motion): you always stay in the centre, the world “moves” around you.'],
['li','TM (True Motion): η εικόνα μένει ακίνητη και κινείσαι εσύ πάνω της. Όταν φτάσεις κοντά στην άκρη, ξανακεντράρει μόνο του.','TM (True Motion): the picture stays still and you move across it. Near the edge it recentres by itself.'],
['li','➖ ➕ AUTO: κλίμακα 50 m – 50 km ή 0.125 – 48 NM. Το AUTO χωράει μόνο του τη διαδρομή και τον στόχο. Οι διακεκομμένοι κύκλοι είναι σαν του ραντάρ (π.χ. 4 NM → ανά 1 NM, 1 km → ανά 250 m).','➖ ➕ AUTO: range 50 m – 50 km or 0.125 – 48 NM. AUTO fits your track and target by itself. Dashed rings are like a radar’s (e.g. 4 NM → every 1 NM, 1 km → every 250 m).'],
['li','Πράσινη γραμμή = πού θα είσαι σε 2 λεπτά (COG/SOG). Λευκή γραμμή = προς τα πού κοιτάς. Κίτρινη διακεκομμένη = ευθεία προς τον στόχο.','Green line = where you will be in 2 minutes (COG/SOG). White line = where you face. Yellow dashed = straight line to the target.'],
['li','🚩 MARK: σημάδι εδώ με ένα πάτημα (διασταύρωση, πηγή, αυτοκίνητο). Βάζε σε κάθε στροφή.','🚩 MARK: one-tap mark here (junction, spring, car). Put one at every turn.'],
['h','Γύρισμα πίσω (π.χ. από 1 km)','Getting back (e.g. from 1 km)'],
['step','🏁 «Πίσω στην αφετηρία»: στόχος γίνεται η αφετηρία. Ακολούθα το κίτρινο βέλος – τα BRG/RNG δείχνουν πορεία και απόσταση.','🏁 “Back to start”: the start becomes the target. Follow the yellow arrow – BRG/RNG show bearing and distance.'],
['step','Σε βουνό, δάσος, καπνό, σκοτάδι: «↩️ Ίδιο δρόμο πίσω» – σε πηγαίνει σημείο-σημείο από τη διαδρομή που ήρθες (ασφαλέστερο από την ευθεία, που μπορεί να έχει γκρεμό ή ρέμα).','Mountain, forest, smoke, dark: “↩️ Same way back” – leads you point by point along the way you came (safer than the straight line, which may cross a cliff or stream).'],
['step','Τα τελευταία 10–20 m κοίτα γύρω σου: το GPS του κινητού έχει λάθος ±5–10 m (μια συσκευή GPS πεζοπορίας ±3–5 m).','For the last 10–20 m look around: phone GPS has ±5–10 m error (a hiking GPS unit ±3–5 m).'],
['h','Πόσο ακριβές είναι','How accurate it is'],
['li','Η εφαρμογή κρατάει μέσο όρο από πολλές μετρήσεις, πετάει τα «άλματα» και δεν γράφει τίποτα όταν στέκεσαι – έτσι η γραμμή δεν «τρέμει».','The app averages many readings, throws away “jumps” and records nothing while you stand still – so the line does not “shake”.'],
['li','Χειρότερο GPS: ανάμεσα σε ψηλά κτίρια, σε φαράγγι, μέσα σε πυκνό δάσος, μέσα σε αυτοκίνητο. Κράτα το κινητό ψηλά, στο πάνω μέρος του σακιδίου ή στο χέρι.','Worst GPS: between tall buildings, in a gorge, in dense forest, inside a car. Keep the phone high, on top of the backpack or in your hand.'],
['li','Η πυξίδα (H-UP) θέλει «οκτάρια» για ρύθμιση και μακριά από μέταλλα. Αν διαφωνεί με το C-UP όταν περπατάς ευθεία, εμπιστέψου το C-UP (GPS).','The compass (H-UP) needs “figure-8” calibration and distance from metal. If it disagrees with C-UP while walking straight, trust C-UP (GPS).'],
['li','Μπαταρία: GPS + οθόνη ≈ 10–15% την ώρα. Πάρε powerbank. Χαμηλή φωτεινότητα.','Battery: GPS + screen ≈ 10–15% per hour. Take a power bank. Low brightness.'],
['warn','Το κινητό είναι βοήθημα. Στο βουνό να έχεις και χάρτη χαρτί, πυξίδα και να λες σε κάποιον πού πας και πότε γυρνάς.','The phone is an aid. In the mountains also carry a paper map and compass, and tell someone where you go and when you return.'],
['li','⚓ NM / km: με «NM» οι κλίμακες γίνονται σε ναυτικά μίλια σαν ραντάρ (0.125 … 4 · 6 · 8 · 10 · 12 · 16 · 24 · 48 NM) και η ταχύτητα σε κόμβους (kn). Με «km» σε μέτρα/χιλιόμετρα.','⚓ NM / km: with “NM” ranges are in nautical miles like a radar (0.125 … 4 · 6 · 8 · 10 · 12 · 16 · 24 · 48 NM) and speed in knots (kn). With “km” in metres/kilometres.'],
['li','Πορείες από στίγμα σε στίγμα: η γαλάζια γραμμή ενώνει 🏁 → 🚩1 → 🚩2 → … → εσύ και γράφει πορεία ° και απόσταση – σαν το plotting στον χάρτη της γέφυρας. «📋 Στίγματα» = ημερολόγιο με ώρα, θέση, πορεία, απόσταση και ταχύτητα.','Courses from fix to fix: the light-blue line joins 🏁 → 🚩1 → 🚩2 → … → you and shows course ° and distance – like plotting on the chart on the bridge. “📋 Fixes” = a log with time, position, course, distance and speed.'],
['li','💾 GPX: αποθηκεύει διαδρομή (με υψόμετρο) και σημεία σε αρχείο που ανοίγει σε συσκευές GPS, Google Earth, OpenCPN και εφαρμογές χαρτών.','💾 GPX: saves your track (with altitude) and waypoints to a file that opens in GPS units, Google Earth, OpenCPN and map apps.'],
['li','💡 Οθόνη / 🔋 Τσέπη: με σβηστή οθόνη το κινητό ΔΕΝ γράφει θέση. «💡 Οθόνη» = δεν σβήνει μόνη της. «🔋 Τσέπη» = μαύρη οθόνη με λίγα αμυδρά στοιχεία – σε οθόνη OLED καίει ελάχιστη μπαταρία· έξοδος με παρατεταμένο πάτημα 2″, για να μη βγαίνει κατά λάθος στην τσέπη. Μην πατάς το κουμπί κλειδώματος.','💡 Screen / 🔋 Pocket: with the screen off the phone does NOT record position. “💡 Screen” = it never turns off by itself. “🔋 Pocket” = a black screen with a few dim details – on an OLED screen it uses very little battery; exit with a 2″ long press so it does not exit by accident in your pocket. Do not press the lock button.'],
['li','Αν η οθόνη κλείσει κατά την καταγραφή, η εφαρμογή σε ειδοποιεί όταν την ξανανοίξεις και το κομμάτι που λείπει φαίνεται με λεπτή διακεκομμένη γραμμή (ευθεία – όχι ο πραγματικός δρόμος).','If the screen turns off while recording, the app warns you when you reopen it and the missing part is shown as a thin dashed line (straight – not the real way).'],
['h','⛰️ Υψομετρική – πόσα μέτρα ανεβαίνεις και κατεβαίνεις','⛰️ Elevation – how many metres you climb and descend'],
['li','↗ Ανάβαση / ↘ Κατάβαση: όλα τα μέτρα που ανέβηκες και κατέβηκες από την αφετηρία (σαν το «Total ascent / descent» των συσκευών GPS). Αυξομειώσεις κάτω από 4 m δεν μετράνε, για να μη «φουσκώνει» από τον θόρυβο του GPS.','↗ Ascent / ↘ Descent: all the metres you climbed and descended since the start (like the “Total ascent / descent” of GPS units). Ups and downs under 4 m are ignored so GPS noise does not inflate them.'],
['li','Κλίση %: πόσο ανηφορικό (+) ή κατηφορικό (−) είναι το κομμάτι που περπατάς τώρα. Πάνω από 20% είναι απότομο.','Grade %: how steep uphill (+) or downhill (−) the stretch you are on is. Over 20% is steep.'],
['li','Προφίλ: το ανάγλυφο της διαδρομής – αριστερά η αφετηρία 🏁, δεξιά εσύ 🔵, ▲ το ψηλότερο σημείο. Η πράσινη διακεκομμένη γραμμή = το ύψος της αφετηρίας.','Profile: the shape of your route – start 🏁 on the left, you 🔵 on the right, ▲ the highest point. The green dashed line = the height of the start.'],
['li','«Για να γυρίσεις από τον ίδιο δρόμο»: πόσο θα ανέβεις και θα κατέβεις στην επιστροφή. Αν κατέβηκες 300 m σε φαράγγι, θα τα ξανανέβεις – υπολόγισε χρόνο, νερό και δυνάμεις (≈ 1 ώρα για κάθε 300–400 m ανάβασης με σακίδιο).','“To go back the same way”: how much you will climb and descend on the way back. If you went 300 m down into a gorge you will climb it again – plan time, water and strength (≈ 1 hour per 300–400 m of climb with a backpack).'],
['li','Το υψόμετρο του GPS έχει λάθος ±10–20 m· η ανάβαση/κατάβαση βγαίνει πιο σωστή γιατί μετράει διαφορές. Σε μερικά Android στην Ελλάδα δείχνει ~35–40 m πιο ψηλά. Πάτα «📏 Διόρθωση υψομέτρου» σε γνωστό σημείο (πινακίδα, κορυφή, 0 m στη θάλασσα).','GPS altitude has a ±10–20 m error; ascent/descent is more reliable because it measures differences. On some Android phones in Greece it reads ~35–40 m too high. Use “📏 Calibrate altitude” at a known point (a sign, a summit, 0 m at the sea).']];

/* ---------- χάρτης κάτω από τον καμβά ---------- */
const plM={m:null,ok:0,err:0,seq:0};
function plMapOff(){plM.seq++;plM.ok=0;if(plM.m){try{plM.m.remove()}catch(e){}plM.m=null}}
async function plMap(){if(plM.m||!$('#plm'))return;const s=++plM.seq;plM.err=0;
 try{await omLoad();if(s!==plM.seq||!$('#plm'))return;const p=pos||trk[trk.length-1]||LS.g('lastfix',null)||{lat:38.6,lon:22.6};
  const m=plM.m=new maplibregl.Map({container:'plm',style:omStyle(),center:[p.lon,p.lat],zoom:13,maxZoom:19,minZoom:1,interactive:false,fadeDuration:0,attributionControl:false,localIdeographFontFamily:false});
  m.on('styleimagemissing',e=>omImg(m,e.id));m.on('error',e=>{omErr=String(e.error&&e.error.message||e)});m.on('load',()=>{if(plM.m===m){plM.ok=1;draw()}})}
 catch(e){if(s===plM.seq){plM.err=1;draw()}}}
/* ίδιο κέντρο, κλίμακα και πορεία με τον καμβά (700 px πλάτος καμβά = πλάτος στην οθόνη) */
function plGL(on,c,ppm,cs,up){const m=plM.m,e=$('#plm');if(e)e.style.visibility=on?'':'hidden';if(!on||!m||!e)return;const k=e.clientWidth/700;if(!k)return;
 m.jumpTo({center:[c.lon,c.lat],zoom:Math.log2(2*Math.PI*MR*cs*ppm*k/512),bearing:up})}
function plGuide(){const e=$('#plguide');if(!e)return;if(e.innerHTML){e.innerHTML='';return}const G=PLG.filter(x=>x[0]!=='warn').concat(PLG.filter(x=>x[0]==='warn'));let n=0;
 e.innerHTML=`<div class="box" style="margin:6px 0"><b>📖 ${L2('Πώς γυρίζεις πίσω με ακρίβεια','How to get back precisely')}</b>${G.map(([t,x,y])=>{const v=esc(L2(x,y));if(t==='h'){n=0;return `<h3>${v}</h3>`}return t==='step'?`<div class="li"><b>${++n}.</b> ${v}</div>`:t==='li'?`<div class="li">${v}</div>`:`<div class="${t==='warn'?'warn':'note'}">${v}</div>`}).join('')}<button class="btn" onclick="plGuide()">✖ ${L2('Κλείσε','Close')}</button></div>`}
/* το κουτί ανεβαίνει ακριβώς κάτω από την πυξίδα */
{const _c=compass;compass=function(){_c();const cv=$('#cv'),nv=$('#nav');if(!cv||!nv)return;const bx=cv.closest('.box'),b=bx.querySelector('b'),m=cv.nextElementSibling;nv.insertAdjacentElement('afterend',bx);
 if(b)b.textContent='📡 Plotter · '+L2('χάρτης, πορεία και επιστροφή','map, track and return');
 const w=document.createElement('div');w.id='plw';w.setAttribute('style','position:relative;width:100%;aspect-ratio:1;border-radius:12px;overflow:hidden;background:#07111c;margin-top:6px');bx.insertBefore(w,bx.querySelector('.tools'));
 w.innerHTML='<div id="plm" style="position:absolute;inset:0;clip-path:circle(44.5%)"></div>';w.appendChild(cv);cv.setAttribute('style','position:absolute;inset:0;width:100%;height:100%;margin:0;background:none;border:0;touch-action:manipulation');
 w.insertAdjacentHTML('afterend','<div id="plinfo" style="margin-top:6px"></div><div id="plbar"></div><div id="pllog"></div><div id="plguide"></div>');
 if(m&&m.classList.contains('muted'))m.innerHTML=L2('🔵 εσύ (βέλος = πού κοιτάς) · πράσινο = πού πας (2′) · κίτρινο = η διαδρομή σου · 🏁 αφετηρία · ⭐ σημεία · 🎯 στόχος.','🔵 you (arrow = facing) · green = where you go (2 min) · yellow = your track · 🏁 start · ⭐ points · 🎯 target.')+'<br><small>© OpenStreetMap contributors · OpenFreeMap · OpenMapTiles · Terrain Tiles</small>';
 const r=$('#recb');if(r)r.closest('.tools').insertAdjacentHTML('afterend',`<div id="plele" style="margin-top:8px"><b>⛰️ ${L2('Υψομετρική','Elevation')}</b><div id="eleg" style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-top:5px"></div><div id="elei" class="muted" style="margin:6px 2px"></div>
 <div style="position:relative"><canvas id="plprof" style="height:140px;width:100%;touch-action:manipulation;display:block"></canvas><div id="plprofm" style="position:absolute;inset:0;display:none;align-items:center;justify-content:center;text-align:center;padding:10px 14px;color:#a9b8c8;font-size:.85em;line-height:1.35;pointer-events:none"></div></div><div class="tools" style="margin:4px 0"><button class="btn" onclick="eleCal()">📏 ${L2('Διόρθωση υψομέτρου','Calibrate altitude')}</button></div></div>`);
 plM.err=0;if(PL.map)plMap();TS.push(plMapOff);const iv=setInterval(()=>{if(!document.hidden)draw()},2000);TS.push(()=>clearInterval(iv));plBar();draw();eleUpd(1)}}
