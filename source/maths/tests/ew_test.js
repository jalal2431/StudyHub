// M1 Chapter 5 (Energy, work and power) browser test. Run with the repo root served on 8765:
//   NODE_PATH=$(npm root -g) node source/maths/tests/ew_test.js [baseUrl]
const {chromium}=require('playwright');
const base=process.argv[2]||'http://localhost:8765/';
let fails=0,passes=0;const ok=(c,m)=>{if(c)passes++;else{fails++;console.log('FAIL:',m);}};
(async()=>{
const br=await chromium.launch();
async function open(path,vp){const ctx=await br.newContext({viewport:vp||{width:1100,height:900}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto(base+path);await p.waitForLoadState('load');await p.waitForTimeout(600);p._errs=errs;return p;}
const setv=(p,id,v)=>p.evaluate(([id,v])=>{const e=document.getElementById(id);if(e.type==='checkbox')e.checked=!!v;else e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));},[id,v]);
const txt=(p,id)=>p.evaluate(id=>{const c=document.getElementById(id).cloneNode(true);c.querySelectorAll('.katex-mathml,annotation').forEach(n=>n.remove());return c.textContent.replace(/\u2212/g,'-').replace(/[\u200b\s]+/g,' ').trim();},id);
let p=await open('maths/m1/energy.html');
ok(p._errs.length===0,'no js errors on load: '+p._errs);
ok(await p.locator('#secnav a').count()===14,'section nav has 13 sections + checklist: '+await p.locator('#secnav a').count());
ok(await p.locator('[data-tool]').count()===12,'12 interactive tools');
ok(await p.locator('.katex-error').count()===0,'no KaTeX errors');
ok(!/\\\(|\\\[/.test(await p.evaluate(()=>document.querySelector('main').innerText)),'no raw LaTeX delimiters');
ok(await p.locator('#mcq .rw').count()===16,'16 MCQs');ok(await p.locator('#sqs article').count()===5,'5 structured questions');
ok(await p.locator('.ex').count()===16,'15 numbered examples plus the worked chain: '+await p.locator('.ex').count());
ok(await p.locator('#maplist > *').count()===4,'objective checklist has 4 objectives');
// ---------- pure functions vs independent numerics ----------
const R=await p.evaluate(()=>{const S=window.MPW,out=[],G=10;const near=(a,b,t=1e-9)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b));const rad=d=>d*Math.PI/180;
  const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  // 1-D simulation under a net force function
  const sim=(m,F,v0,sEnd,dt=2e-5)=>{let v=v0,s=0,t=0;while(s<sEnd&&t<100){v+=F(v)/m*dt;s+=v*dt;t+=dt;if(v<=0&&v0>0)break;}return {v,s,t};};
  for(let k=0;k<400;k++){
    const m=rnd(1,10)/2,th=5*rnd(2,12),f=rnd(0,8),L=rnd(1,8),u=rnd(1,12);
    // slide: energy vs force-and-motion simulation
    const sl=S.slide(m,L,th,f),net=m*G*Math.sin(rad(th))-f;
    if((net>1e-9)!==sl.moves)out.push('slide moves '+[m,L,th,f]);
    if(sl.moves){const r=sim(m,()=>net,0,L);if(Math.abs(r.v-sl.v)>3e-3*Math.max(1,sl.v))out.push('slide v '+[m,L,th,f,r.v,sl.v]);}
    // ramp: distance up by simulation, return by simulation
    const rp=S.ramp(m,u,th,f);const up=sim(m,()=>-(m*G*Math.sin(rad(th))+f),u,1e9);if(Math.abs(up.s-rp.d)>3e-3*Math.max(1,rp.d))out.push('ramp d '+[m,u,th,f,up.s,rp.d]);
    if(rp.slides){const bk=sim(m,()=>m*G*Math.sin(rad(th))-f,0,rp.d);if(Math.abs(bk.v-rp.back)>3e-3*Math.max(1,rp.back))out.push('ramp back '+[m,u,th,f]);if(!(rp.back<=u+1e-9&&(f===0||rp.back<u)))out.push('return speed must be smaller');}
    // work: component along motion, sign
    const F=rnd(1,60),d=rnd(1,15),an=rnd(0,36)*5;const w=S.work(F,d,an);if(!near(w,F*d*Math.cos(rad(an))))out.push('work');if(an===90&&Math.abs(w)>1e-9)out.push('work at 90');if(an>90&&w>=0)out.push('work sign');
    // ledger: net work = KE change = 1/2 m v^2 by Newton and suvat
    const Fr=rnd(0,80),dd=rnd(1,10),lg=S.ledger(m,th,dd,Fr,f),a=(Fr-m*G*Math.sin(rad(th))-f)/m;
    if(lg.net>0&&!near(lg.v*lg.v,2*a*dd,1e-9))out.push('ledger v^2 '+[m,th,dd,Fr,f]);
    if(!near(lg.Wr+lg.Wg+lg.Wf,lg.net))out.push('ledger sum');
    // drop: projectile simulation, any direction
    const du=rnd(0,15),dh=rnd(1,25),da=10*rnd(-6,6);let vx=du*Math.cos(rad(da)),vy=du*Math.sin(rad(da)),y=dh;const dt=2e-5;while(y>0){vy-=G*dt;y+=vy*dt;}
    if(Math.abs(Math.hypot(vx,vy)-S.drop(du,dh))>3e-3*Math.max(1,S.drop(du,dh)))out.push('drop '+[du,dh,da]);
    // pulley: Newton gives the same v, and both equations hold
    const M=rnd(1,10),mh=rnd(1,10),mu=rnd(0,16)/20,h=rnd(1,5),pe=S.pulleyE(M,mh,mu,h);
    if(!pe.rest){const aN=(mh*G-mu*M*G)/(M+mh);if(!near(pe.v,Math.sqrt(2*aN*h),1e-9)||!near(pe.T-mu*M*G,M*aN,1e-9)||!near(mh*G-pe.T,mh*aN,1e-9))out.push('pulleyE '+[M,mh,mu,h]);}
    else if(mh*G>mu*M*G+1e-9)out.push('pulleyE rest');
    // car: net force, vmax is where a = 0 (bisection on a(v))
    const cm=rnd(5,20)*100,P=rnd(10,100)*1000,Rr=rnd(2,30)*100,sn=rnd(-10,10)/100,cv=rnd(5,50),c=S.car(cm,P,Rr,sn,cv);
    if(!near(c.a,(P/cv-Rr-cm*G*sn)/cm,1e-9))out.push('car a');if(c.vmax>0&&Math.abs(S.car(cm,P,Rr,sn,c.vmax).a)>1e-9)out.push('car vmax a!=0 '+[cm,P,Rr,sn]);
    // cruise: engine-off distance by simulation
    const cr=S.cruise(cm,cv,Rr,Math.abs(sn),rnd(5,60));if((Rr+cm*G*Math.abs(sn))/cm>=0.6){const co=sim(cm,()=>-(Rr+cm*G*Math.abs(sn)),cv,1e9);if(Math.abs(co.s-cr.coast)>3e-3*Math.max(1,cr.coast))out.push('coast '+[cm,cv,Rr,sn]);}
    if(!near(cr.Ph,(Rr+cm*G*Math.abs(sn))*cv))out.push('hill power');
    if(out.length>3)break;}
  // at constant power the speed approaches v_max from either side (explicit integration of m dv/dt = P/v - R - mg sin)
  for(const [P,R,m,s,v0] of [[63000,1500,1200,0,20],[63000,1500,1200,0.05,20],[24000,400,800,0.1,10],[63000,1500,1200,-0.05,20]]){let v=v0;for(let i=0;i<300000;i++)v+=(P/v-R-m*G*s)/m*0.01;if(Math.abs(v-S.car(m,P,R,s,10).vmax)>1e-2)out.push('settle '+[P,R,m,s,v]);}
  // worked values
  if(!(near(S.work(50,8,60),200)&&near(S.work(40,10,30),346.4101615,1e-8)&&Math.abs(S.work(7,3,90))<1e-9&&near(S.work(12,5,180),-60)))out.push('E1');
  const l=S.ledger(5,30,4,40,6);if(!(near(l.Wr,160)&&near(l.Wg,-100)&&near(l.Wf,-24)&&near(l.net,36)&&Math.abs(l.v-3.7947)<1e-3))out.push('E7');
  const sl=S.slide(2,5,30,4);if(!(near(sl.pe,50)&&near(sl.wf,20)&&near(sl.ke,30)&&Math.abs(sl.v-5.4772)<1e-3))out.push('slide default');
  const s6=S.slide(2,6,30,4);if(!near(s6.v,6))out.push('E6');
  const rp=S.ramp(2,8,30,3);if(!(Math.abs(rp.d-4.9231)<1e-3&&Math.abs(rp.back-5.8704)<1e-3))out.push('E9');
  if(!(near(S.drop(0,20),20)&&near(S.drop(10,15),20)&&Math.abs(S.drop(6,7)-13.2665)<1e-3&&near(S.drop(0,5),10)))out.push('E4');
  const pu=S.pulleyE(5,3,0.2,2);if(!(near(pu.v*pu.v,10)&&near(pu.a,2.5)&&near(pu.T,22.5)))out.push('E10');
  if(!(near(S.pwr(2500,24),60000)&&near(45000/15,3000)))out.push('E11');
  const c1=S.car(1200,63000,1500,0.05,20),c0=S.car(1200,63000,1500,0,20),cd=S.car(1200,63000,1500,-0.05,20);
  if(!(near(c1.vmax,30)&&near(c0.vmax,42)&&near(cd.vmax,70)&&near(c0.a,1.375)&&near(c1.a,0.875)&&near(c1.Fd,3150)))out.push('E13');
  if(!near(S.car(800,24000,400,0.1,10).vmax,20)||!near(S.car(800,24000,400,0.1,10).a,1.5))out.push('E14');
  const cu=S.cruise(1000,20,800,0.1,30);if(!(near(cu.P0,16000)&&near(cu.Wt,480000)&&near(cu.Fh,1800)&&near(cu.Ph,36000)&&Math.abs(cu.coast-111.111)<1e-2))out.push('E15');
  if(S.CH.length!==5||S.DET.length!==6||S.PR.length!==4)out.push('quiz data sizes');
  return out;});
ok(R.length===0,'pure functions: '+R.join(' | '));
// ---------- tools in the page ----------
const T=async id=>(await txt(p,id)).replace(/\s/g,'');
let t=await T('wk-out');ok(/W=200/.test(t)||/=200J/.test(t),'work default 200 J: '+t.slice(0,200));
await setv(p,'wk-th',90);ok(/zero/i.test(await txt(p,'wk-out')),'work at 90 is zero');await setv(p,'wk-th',150);ok(/negative/i.test(await txt(p,'wk-out')),'work negative past 90');await setv(p,'wk-th',60);
t=await T('dr-out');ok(/v=20/.test(t)&&/400/.test(t),'drop default: '+t.slice(0,200));
const s1=await T('dr-out');await setv(p,'dr-th',-40);ok(await T('dr-out')===s1.replace(/\s/g,''),'drop speed independent of direction');await setv(p,'dr-th',30);
t=await T('lg-out');ok(/160/.test(t)&&/100/.test(t)&&/24/.test(t)&&/36/.test(t)&&/3\.79/.test(t),'ledger default: '+t.slice(0,300));
t=await T('sd-out');ok(/50/.test(t)&&/20/.test(t)&&/v=5\.48/.test(t),'slide default: '+t.slice(0,300));
await setv(p,'sd-f',15);ok(/doesnotslide/.test(await T('sd-out')),'slide stays at rest');await setv(p,'sd-f',4);
t=await T('rp-out');ok(/d=4\.92/.test(t)&&/v=5\.87/.test(t),'ramp default: '+t.slice(0,300));
t=await T('pe-out');ok(/v=3\.16/.test(t)&&/T=22\.5/.test(t),'pulley energy default: '+t.slice(0,300));
await setv(p,'pe-m',0.5);ok(/nothingmoves/.test(await T('pe-out')),'pulley rests');await setv(p,'pe-m',3);
t=await T('pw-out');ok(/60000W/.test(t)&&/60kW/.test(t)&&/Pt=600000J/.test(t),'power default: '+t.slice(0,300));
t=await T('cr-out');ok(/F=.*3150/.test(t)&&/a=0\.875/.test(t)&&/=30m/.test(t),'car default: '+t.slice(0,400));
await setv(p,'cr-s',0);ok(/a=1\.38|a=1\.375/.test(await T('cr-out'))&&/=42m/.test(await T('cr-out')),'car level');await setv(p,'cr-s',0.05);
t=await T('ms-out');ok(/16000/.test(t)&&/480000/.test(t)&&/36000/.test(t)&&/d=111/.test(t),'cruise default: '+t.slice(0,400));
for(const id of ['wk','lg','sd','rp','dr','pe','pw','cr','ms'])ok(await p.locator('#'+id+'-svg *').count()>0,id+' svg drawn');
// quizzes
for(const [pre,arr,cnt] of [['cz','CH',5],['dk','DET',6],['pr','PR',4]]){
  for(let i=0;i<cnt;i++){const a=await p.evaluate(([arr,pre])=>{const c=document.getElementById(pre+'-case').textContent.match(/(\d+) of/)[1]-1;return window.MPW[arr][c].a;},[arr,pre]);
    await p.locator('#'+pre+'-opts button').nth(a).click();ok(await p.locator('#'+pre+'-opts button.right').count()===1,pre+' case '+(i+1)+' marks right');await p.click('#'+pre+'-next');}
  ok(new RegExp(cnt+' of '+cnt).test(await txt(p,pre+'-score')),pre+' score '+cnt+' of '+cnt);}
await p.locator('#dk-opts button').nth(await p.evaluate(()=>window.MPW.DET[0].a)===0?1:0).click();ok(await p.locator('#dk-opts button.wrong').count()===1,'wrong pick shows wrong');
ok(p._errs.length===0,'no js errors after using the tools: '+p._errs);
await p.locator('#mcq .rw').first().locator('button').first().click();
ok(await p.locator('#mcq .rw').first().evaluate(e=>/Not quite|Correct|Right|Wrong|\u2713|\u2717/i.test(e.innerText)),'MCQ shows feedback');
const mk=await p.evaluate(()=>[...document.querySelectorAll('#sqs article')].map(a=>[...a.querySelectorAll('.tag')].length));
ok(mk.every(n=>n>0),'every structured question shows mark labels: '+mk);
await p.close();
p=await open('maths/m1/index.html');ok(p._errs.length===0,'hub loads: '+p._errs);
ok(await p.locator('a[href="energy.html"]').count()>=1,'hub links to the energy chapter');
ok(/Energy/.test(await p.evaluate(()=>document.body.innerText)),'hub lists the chapter');
await p.close();
p=await open('maths/m1/energy.html',{width:390,height:800});
ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'390px: no horizontal scroll: '+await p.evaluate(()=>document.documentElement.scrollWidth));
ok(await p.evaluate(()=>[...document.querySelectorAll('[data-tool] svg')].every(s=>s.getBoundingClientRect().width<=window.innerWidth)),'390px: tool graphics fit');
await p.close();
await br.close();
console.log(passes+' passed, '+fails+' failed');process.exit(fails?1:0);
})();
