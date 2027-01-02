// Checks calculators against published worked examples. node tools/bulk_check.js
const fs=require("fs"),p=__dirname+"/../bulk/";const {M,CA,CH}=new Function(["ch1","ch2","calc"].map(f=>fs.readFileSync(p+f+".js","utf8")).join("\n")+";return{M,CA,CH}")();
let bad=0;const eq=(n,a,b,t)=>{const o=Math.abs(a-b)<=t;if(!o)bad++;console.log(o?"ok  ":"FAIL",n,a,"expected",b)};
const r=M.survey({fp:5.06,fs:5.04,mp:6.08,ms:5.68,ap:6.96,as:6.92,rho:1.013,rt:1.025,lbp:183,df:-.35,dm:0,da:5.03,disp:19987,tpc:36.10,lcf:-4.161,mc1:409.48,mc2:396.41,tpcp:36.17,tpcs:35.99});
eq("survey mean",r.mm,5.915,.001);eq("survey c1",r.c1,-159.90,.1);eq("survey c2",r.c2,13.55,.05);eq("survey c3",r.c3,.43,.01);eq("survey final",r.fin,19608.79,.3);
const q=M.pours({mean:13.46,req:13.72,tpc:68,trimReq:10,dF:47.5,dA:-27});eq("pour fwd",q.x,775,1);eq("pour aft",q.y,993,1);
const hy=[[10,35000,38,486.33,1.645,-3.495,9.497],[10.476,37164,38,486.33,1.645,-3.495,9.497]];const s=M.stab([{w:36082,l:-3.10299,v:7.97982,f:10126}],hy,183);
eq("trim",s.trim,.291,.002);eq("GM fluid",s.gmf,1.236,.003);eq("draft F-A",s.a-s.f,.291,.002);eq("dF",s.f-s.d,-.148,.002);
const KG=8.26,gz={10:.23,12:.28,20:.52,30:.78,40:.95,50:.98,60:.84,70:.55,80:.18},kn=Object.keys(gz).map(a=>[+a,gz[a]+KG*Math.sin(a/57.29578)]);const g=M.gz({kn,kg:KG,disp:36082,hm:11100*.8});
eq("area30",g.a30,.197,.012);eq("area40",g.a40,.353,.012);eq("l0",g.l0,.246,.001);eq("heel",g.heel,10,1);eq("residual",g.res,.219,.012);
eq("squat handy 10kn",M.squat({cb:.8,b:23,t:10.2,h:11.2,v:10}).sq,.8,.35);
eq("list 32.2m 1deg",32.2/2*Math.sin(1/57.3),.28,.005);
const b=CA.bunk.run({nm:32*24*13,v:13,c:31,p:0,q:0,r:3,w:0,o:327,u:35});eq("bunkers",+b.r[0][1].replace(/\D/g,""),793,1);
eq("dew 27/24.5",M.dew(27,24.5).dp,23.6,.3);eq("dew=dry when saturated",M.dew(20,20).dp,20,.01);
const c=M.cii({y:2027,dwt:57000,nm:58000,hfo:0,lfo:5200,mgo:450});eq("cii ref",c.ref,4745*Math.exp(-.622*Math.log(57000)),.001);console.log("cii",c.at,c.req,c.g);
const w=M.wedge({s:.08,lt:28,b:14,t:1.5,lbp:190});eq("wedge",w.v,.0064*190*14/3,.001);
const e=M.wedge({s:.190*28/190+1e-9,lt:28,b:14,t:.190,lbp:190}),e2=M.wedge({s:.190*28/190-1e-9,lt:28,b:14,t:.190,lbp:190});eq("wedge continuous",e.v,e2.v,.001);
// steel coil dunnage, inch examples in mm: 30x8x2 in, 6500 psi, point 2.10 t; 75 mm 4.72 t; distributed 9.44 t
{const o={w:20,D:1000,B:1600,t:1,k:1,L:762,n:4,b:203.2,d:50.8,F:44.816,s:1,E:8618};const p=M.coil(o);eq("coil 50 soft, point equiv",p.P/p.q,2.10,.01);eq("coil 75 soft",M.coil({...o,d:76.2}).P/p.q,4.72,.01);const u=M.coil({...o,D:2700,d:76.2,w:9.434*4});eq("coil uniform",u.P,9.44,.01);eq("coil uniform deflection",u.def,8.25,.05);eq("min thickness gives 100%",M.coil({...o,d:p.dmin}).u,1,1e-9)}
// coil stowage by hand: 23/1.6=14 wide, 2 tiers 27; 26-0.3 m -> 15 rows -> 405
{const o={L:26,B:23,H:12,g:.15,T:2,p:99,mx:0,s:750,b:200,d:75,l:4,F:45},a=["A","",20,1600,1500],f=(x,l=[a])=>M.stow({...o,...x},l);
eq("stow fill",f({})[0].put,405,0);eq("stow tonnage cap",f({mx:1010})[0].put,50,0);eq("stow too high",f({H:1.5})[0].put,0,0);eq("stow 2 tiers need 2.986 m",f({H:2.9})[0].k,1,0);eq("stow height ok",f({H:3})[0].k,2,0);
const r=f({},[["A",120,20,1600,1500],["B","",12,1300,1250]]);eq("lot A 5 rows",r[0].used,5,0);eq("lot B 33 x 12 rows",r[1].put,396,0);
const g=f({p:24})[0].g;eq("shadow 40/(1.6*1.65)",g[0].v,15.15,.01);eq("shadow limit",g[0].lim,20.4,1e-9);eq("3p limit",g[1].lim,72,0);
// published P&I examples at 18 t/m2: limit 54 t, 25 t two high, 15 t three high (3p rule)
const k=(w,t)=>f({p:18,T:3},[["x","",w,1800,2000]])[0];eq("3p limit 54",k(25).g[1].lim,54,0);eq("25 t not 3 high at 18",k(25).k<3?1:0,1,0);eq("15 t 3 high at 18",k(15).k,3,0);
// unknown tanktop: 10 t 3 high, 15 t 2 high, above 15 t single
for(const[w,t]of[[10,3],[10.5,2],[15,2],[16,1],[30,1],[31,0]])eq("30 t rule "+w+" t",f({p:0,T:3},[["x","",w,1400,1500]])[0].k,t,0);
eq("manual governs",f({p:5},[["A","",20,1600,1500,21,3]])[0].k,2,0);eq("manual refuses",f({},[["A","",20,1600,1500,19,3]])[0].put,0,0);eq("manual lines",f({},[["A","",20,1600,1500,21,3]])[0].N,3,0);
const w=f({})[0];eq("20 t x2 on 75 mm wants 6, capped 4",w.need*10+w.N,64,0);eq("min thickness at 4 lines",w.dmin,90.4,.5);eq("plank pieces 15*4*6",w.pcs,360,0);eq("no plank pieces when refused",f({p:3})[0].pcs,0,0)}
// every calculator runs with its defaults on the demo ship
const D=M.demo();for(const k in CA){const C=CA[k],v={};for(const f of C.f){if(f==="-")continue;const x=f[3]===""&&f[4]?f[4](D):f[3];v[f[0]]=x===""?NaN:+x}
 const o=C.run(v,D,C.tbl?C.tbl.d(D).map(r=>r.map((x,i)=>i?(x===""?NaN:+x):x)):null);const t=JSON.stringify(o.r.map(x=>x[1]));if(/–/.test(t)||!o.r.length){bad++;console.log("FAIL defaults",k,t)}else console.log("run ",k,o.r.map(x=>x[1]).slice(0,3).join(" | "),o.n.filter(n=>n.k=="bad").length?"[bad notes]":"")}
for(const c of CH)for(const k of c.calc||[])if(!CA[k]){bad++;console.log("FAIL missing calc",k)}
console.log(bad?bad+" FAILED":"ALL OK");process.exit(bad?1:0);
