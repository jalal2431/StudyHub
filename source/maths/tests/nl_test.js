// M1 Chapter 4 (Newton's laws) browser test. Run with the repo root served on 8765:
//   NODE_PATH=$(npm root -g) node source/maths/tests/nl_test.js [baseUrl]
const {chromium}=require('playwright');
const base=process.argv[2]||'http://localhost:8765/';
let fails=0,passes=0;const ok=(c,m)=>{if(c)passes++;else{fails++;console.log('FAIL:',m);}};
(async()=>{
const br=await chromium.launch();
async function open(path,vp){const ctx=await br.newContext({viewport:vp||{width:1100,height:900}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto(base+path);await p.waitForLoadState('load');await p.waitForTimeout(600);p._errs=errs;return p;}
const setv=(p,id,v)=>p.evaluate(([id,v])=>{const e=document.getElementById(id);if(e.type==='checkbox')e.checked=!!v;else e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));},[id,v]);
const txt=(p,id)=>p.evaluate(id=>{const c=document.getElementById(id).cloneNode(true);c.querySelectorAll('.katex-mathml,annotation').forEach(n=>n.remove());return c.textContent.replace(/\u2212/g,'-').replace(/[\u200b\s]+/g,' ').trim();},id);
let p=await open('maths/m1/newtons_laws.html');
ok(p._errs.length===0,'no js errors on load: '+p._errs);
ok(await p.locator('#secnav a').count()===12,'section nav has 11 sections + checklist: '+await p.locator('#secnav a').count());
ok(await p.locator('[data-tool]').count()===12,'12 interactive tools');
ok(await p.locator('.katex-error').count()===0,'no KaTeX errors');
ok(!/\\\(|\\\[/.test(await p.evaluate(()=>document.querySelector('main').innerText)),'no raw LaTeX delimiters');
ok(await p.locator('#mcq .rw').count()===16,'16 MCQs');ok(await p.locator('#sqs article').count()===5,'5 structured questions');
ok(await p.locator('.ex').count()===13,'12 numbered examples plus the worked chain: '+await p.locator('.ex').count());
ok(await p.locator('#maplist > *').count()===4,'objective checklist has 4 objectives');
// ---------- pure functions vs independent numerics ----------
const R=await p.evaluate(()=>{const S=window.MPN,out=[],G=10;const near=(a,b,t=1e-9)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b));
  const rad=d=>d*Math.PI/180;
  for(let k=0;k<1500;k++){
    const m=1+Math.floor(Math.random()*10),th=5+Math.floor(Math.random()*11)*5,mu=Math.floor(Math.random()*16)/20,u=1+Math.floor(Math.random()*12);
    // time-stepped simulation of a launch up a rough slope
    const o=S.launch(u,th,mu);let v=u,x=0,t=0;const dt=1e-5;let tTop=null,xTop=0;
    while(v>0&&t<20){const a=-G*(Math.sin(rad(th))+mu*Math.cos(rad(th)));v+=a*dt;x+=v*dt;t+=dt;}
    if(Math.abs(x-o.dist)>1e-3||Math.abs(t-o.tStop)>1e-3)out.push('launch sim '+[u,th,mu,x,o.dist,t,o.tStop]);
    // slope: with no applied force it slides iff tan>mu
    const sl=S.slope(m,th,mu,0);if((sl.a!==0)!==(Math.tan(rad(th))>mu+1e-12))out.push('slide criterion '+[th,mu]);
    // friction never exceeds the limit
    if(Math.abs(sl.fr)>sl.Fmax+1e-9)out.push('friction over limit');
    // Atwood = two-body linear solve
    const m2=1+Math.floor(Math.random()*10),A=S.atwood(m,m2);const det=m+m2;const a=(Math.max(m,m2)-Math.min(m,m2))*G/det;if(!near(A.a,a)||!near(A.T,Math.min(m,m2)*(G+a)))out.push('atwood');
    // pulley: table + hanging, check both equations when moving
    const M=1+Math.floor(Math.random()*10),pu=S.pulley(M,m,mu);if(pu.regime==='moving'){if(!near(pu.T-mu*M*G,M*pu.a)||!near(m*G-pu.T,m*pu.a))out.push('pulley eqs '+[M,m,mu]);}
    // trailer: car and trailer separately
    const Mc=500+100*Math.floor(Math.random()*15),Mt=100+100*Math.floor(Math.random()*9),D=3000+Math.floor(Math.random()*2000),rc=Math.floor(Math.random()*500),rt=Math.floor(Math.random()*300);
    const tr=S.trailer(Mc,Mt,D,rc,rt);if(!near(tr.T,tr.Tcar))out.push('tow bar both ways');
    // two slopes: both equations
    const t1=10+5*Math.floor(Math.random()*15),t2=10+5*Math.floor(Math.random()*15),m1=1+Math.floor(Math.random()*8),ts=S.twoSlopes(m1,t1,m2,t2);
    if(!near(ts.T-m1*G*Math.sin(rad(t1)),m1*ts.a,1e-8)||!near(m2*G*Math.sin(rad(t2))-ts.T,m2*ts.a,1e-8))out.push('two slopes eqs');
    // pull at an angle: R and a from first principles
    const P=Math.floor(Math.random()*40),ang=5*Math.floor(Math.random()*12),pl=S.pull(m,P,ang,mu);if(!pl.lift){const R2=m*G-P*Math.sin(rad(ang));if(!near(pl.R,R2))out.push('pull R');}
    // lift
    const aa=Math.floor(Math.random()*21)-10;if(!near(S.lift(m,aa),m*(G+aa)))out.push('lift');
    if(out.length>3)break;}
  // worked values
  const f=S.fma(2.5,12,4,3);if(!(near(f.a,3.2)&&near(f.v,9.6)&&near(f.s,14.4)))out.push('E1');
  if(!(near(S.lift(60,2),720)&&near(S.lift(60,-2),480)&&near(S.lift(60,0),600)&&near(S.lift(60,-10),0)))out.push('E2');
  const pl=S.pull(5,20,30,0.3);if(!(near(pl.R,40)&&near(pl.Fmax,12)&&Math.abs(pl.a-1.0641)<1e-3))out.push('E3');
  const l=S.launch(6,30,0.4);if(!(Math.abs(l.decUp-8.4641)<1e-3&&Math.abs(l.dist-2.1266)<1e-3&&Math.abs(l.aDown-1.5359)<1e-3))out.push('E5');
  if(Math.abs(S.launchV(6,30,0.4,1)+0.4474)>1e-3)out.push('launch v(1s)');
  const s6=S.slope(4,30,0.7,0);if(!(s6.a===0&&near(s6.fr,20)&&Math.abs(s6.Fmax-24.2487)<1e-3))out.push('E6 '+JSON.stringify(s6));
  const p8=S.pulley(3,2,0.2);if(!(near(p8.a,2.8)&&near(p8.T,14.4)))out.push('E8');
  const a9=S.atwood(5,3);if(!(near(a9.a,2.5)&&near(a9.T,37.5)))out.push('E9');
  const w=S.twoSlopes(6,30,4,60);if(!(Math.abs(w.a-0.4641)<1e-3&&Math.abs(w.T-32.785)<1e-3))out.push('E10');
  const c=S.trailer(1200,400,3200,300,200);if(!(near(c.a,1.6875)&&near(c.T,875)))out.push('E11');
  const sk=S.slack(3,2,0,0.8);if(!(near(sk.a1,4)&&near(sk.T,12)&&Math.abs(sk.v-2.5298)<1e-3))out.push('E12 smooth');
  const sk2=S.slack(3,2,0.2,0.8);if(!(near(sk2.a1,2.8)&&Math.abs(sk2.v-2.1166)<1e-3&&near(sk2.stop,1.12)))out.push('E12 rough');
  const w2=S.pulley(4,2,0.25),h=1.2;if(!(near(w2.a,5/3)&&near(w2.T,50/3)))out.push('worked a,T');
  const sk3=S.slack(4,2,0.25,1.2);if(!(near(sk3.v,2)&&near(sk3.stop,0.8)&&near(sk3.t1+sk3.t2,2)))out.push('worked chain '+JSON.stringify(sk3));
  return out;});
ok(R.length===0,'pure functions: '+R.join(' | '));
// ---------- tools in the page ----------
const T=async id=>(await txt(p,id)).replace(/\s/g,'');
let t=await T('fm-out');ok(/a=.*3\.2/.test(t)&&/v=9\.6/.test(t)&&/s=14\.4/.test(t),'fma default: '+t.slice(0,220));
await setv(p,'fm-F',4);t=await T('fm-out');ok(/Zeronetforce/.test(t),'fma balanced message');await setv(p,'fm-F',12);
t=await T('lf-out');ok(/R=720/.test(t),'lift default R=720: '+t.slice(0,200));
await setv(p,'lf-a',-10);t=await T('lf-out');ok(/R=0/.test(t)&&/weightless/.test(t),'lift free fall');await setv(p,'lf-a',-2);ok(/R=480/.test(await T('lf-out')),'lift down 480');
await setv(p,'lf-hide',true);ok(/Predictfirst/.test(await T('lf-out')),'lift hides answer');await setv(p,'lf-hide',false);await setv(p,'lf-a',2);
t=await T('an-out');ok(/R=40/.test(t)&&/a=1\.06/.test(t),'angled default: '+t.slice(0,300));
await setv(p,'an-P',60);await setv(p,'an-th',60);t=await T('an-out');ok(/leavetheground|nolonger/.test(t),'angled lifts off');await setv(p,'an-P',20);await setv(p,'an-th',30);
t=await T('rg-out');ok(/20/.test(t)&&/24\.2/.test(t)&&/equilibrium|rest|stay/i.test(await txt(p,'rg-out')),'regime default: '+t.slice(0,300));
t=await T('sl-out');ok(/8\.46/.test(t)&&/2\.13/.test(t)&&/1\.54/.test(t),'launch default: '+t.slice(0,300));
await setv(p,'sl-mu',0.7);ok(/stays|rest|does not slide|not slide/i.test(await txt(p,'sl-out')),'launch stays at rest when mu>tan');await setv(p,'sl-mu',0.4);
t=await T('tr-out');ok(/a=1\.69/.test(t)&&/T=875/.test(t),'trailer default: '+t.slice(0,250));
t=await T('pu-out');ok(/a=2\.8/.test(t)&&/T=14\.4/.test(t),'pulley default: '+t.slice(0,250));
await setv(p,'pu-m',0.5);ok(/nothingmoves/.test(await T('pu-out')),'pulley rest');await setv(p,'pu-m',2);
t=await T('ts-out');ok(/a=0\.464/.test(t)&&/T=32\.8/.test(t),'two slopes default: '+t.slice(0,300));
t=await T('sk-out');ok(/2\.8/.test(t)&&/2\.12/.test(t)&&/1\.12/.test(t),'slack default: '+t.slice(0,350));
ok(/Predict/.test(await T('tn-out')),'tension hidden by default');await setv(p,'tn-hide',false);t=await T('tn-out');ok(/T=37\.5/.test(t)&&/between/.test(t),'tension answer: '+t.slice(0,250));
for(const id of ['fm','lf','an','rg','sl','tr','pu','ts','sk','tn'])ok(await p.locator('#'+id+'-svg *').count()>0,id+' svg drawn');
// detective + equation picker
for(let i=0;i<6;i++){const a=await p.evaluate(()=>window.MPN.DET[+document.getElementById('dk-case').textContent.match(/Case (\d)/)[1]-1].a);await p.locator('#dk-opts button').nth(a).click();ok(await p.locator('#dk-opts button.right').count()===1,'detective case '+(i+1));await p.click('#dk-next');}
ok(/6 of 6/.test(await txt(p,'dk-score')),'detective 6 of 6');
await p.locator('#dk-opts button').nth(await p.evaluate(()=>window.MPN.DET[0].a)===0?1:0).click();ok(await p.locator('#dk-opts button.wrong').count()===1,'detective wrong pick shows wrong');
for(let i=0;i<4;i++){const a=await p.evaluate(()=>window.MPN.EQ[+document.getElementById('eq-case').textContent.match(/Question (\d)/)[1]-1].a);await p.locator('#eq-opts button').nth(a).click();ok(await p.locator('#eq-opts button.right').count()===1,'eqpick '+(i+1));await p.click('#eq-next');}
ok(/4 of 4/.test(await txt(p,'eq-score')),'eqpick 4 of 4');
ok(p._errs.length===0,'no js errors after using the tools: '+p._errs);
await p.locator('#mcq .rw').first().locator('button').first().click();
ok(await p.locator('#mcq .rw').first().evaluate(e=>/Not quite|Correct|Right|Wrong|\u2713|\u2717/i.test(e.innerText)),'MCQ shows feedback');
const mk=await p.evaluate(()=>[...document.querySelectorAll('#sqs article')].map(a=>[...a.querySelectorAll('.tag')].length));
ok(mk.every(n=>n>0),'every structured question shows mark labels: '+mk);
await p.close();
p=await open('maths/m1/index.html');ok(p._errs.length===0,'hub loads: '+p._errs);
ok(await p.locator('a[href="newtons_laws.html"]').count()>=1,'hub links to the Newton chapter');
ok(/Newton/.test(await p.evaluate(()=>document.body.innerText)),'hub lists the chapter');
await p.close();
p=await open('maths/m1/newtons_laws.html',{width:390,height:800});
ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'390px: no horizontal scroll: '+await p.evaluate(()=>document.documentElement.scrollWidth));
ok(await p.evaluate(()=>[...document.querySelectorAll('[data-tool] svg')].every(s=>s.getBoundingClientRect().width<=window.innerWidth)),'390px: tool graphics fit');
await p.close();
await br.close();
console.log(passes+' passed, '+fails+' failed');process.exit(fails?1:0);
})();
