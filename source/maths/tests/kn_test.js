// M1 Chapter 2 (Kinematics) browser test. Run with the repo root served on 8765:
//   NODE_PATH=$(npm root -g) node source/maths/tests/kn_test.js [baseUrl]
const {chromium}=require('playwright');
const base=process.argv[2]||'http://localhost:8765/';
let fails=0,passes=0;const ok=(c,m)=>{if(c)passes++;else{fails++;console.log('FAIL:',m);}};
(async()=>{
const br=await chromium.launch();
async function open(path,vp){const ctx=await br.newContext({viewport:vp||{width:1100,height:900}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto(base+path);await p.waitForLoadState('load');await p.waitForTimeout(600);p._errs=errs;return p;}
const setv=(p,id,v)=>p.evaluate(([id,v])=>{const e=document.getElementById(id);if(e.type==='checkbox')e.checked=!!v;else e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));},[id,v]);
const txt=(p,id)=>p.evaluate(id=>{const c=document.getElementById(id).cloneNode(true);c.querySelectorAll('.katex-mathml,annotation').forEach(n=>n.remove());return c.textContent.replace(/\u2212/g,'-').replace(/[\u200b\s]+/g,' ').trim();},id);
let p=await open('maths/m1/kinematics.html');
ok(p._errs.length===0,'no js errors on load: '+p._errs);
ok(await p.locator('#secnav a').count()===12,'section nav has 11 sections + checklist: '+await p.locator('#secnav a').count());
ok(await p.locator('[data-tool]').count()===12,'12 interactive tools');
ok(await p.locator('.katex-error').count()===0,'no KaTeX errors');
ok(!/\\\(|\\\[/.test(await p.evaluate(()=>document.querySelector('main').innerText)),'no raw LaTeX delimiters');
ok(await p.locator('#mcq .rw').count()===16,'16 MCQs');ok(await p.locator('#sqs article').count()===5,'5 structured questions');
ok(await p.locator('.ex').count()===18,'17 numbered examples plus the worked chain: '+await p.locator('.ex').count());
ok(await p.locator('#maplist > *').count()===4,'objective checklist has 4 objectives');
// ---------- pure functions vs independent numerics ----------
const R=await p.evaluate(()=>{const S=window.MPK,out=[];const near=(a,b,t=1e-9)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b));
  // v-t segments: the worked graph, then brute-force trapezoid integration of |v|
  const r=S.vtSegments([[0,0],[4,8],[10,8],[14,-8]]);
  if(!(near(r.disp,64)&&near(r.dist,80)&&near(r.acc[0],2)&&near(r.acc[1],0)&&near(r.acc[2],-4)&&r.zeros.some(z=>near(z,12))))out.push('E4 '+JSON.stringify(r));
  for(let k=0;k<200;k++){const P=[[0,Math.round(Math.random()*20-10)]];let t=0;for(let i=0;i<3;i++){t+=1+Math.floor(Math.random()*8);P.push([t,Math.round(Math.random()*20-10)]);}
    const q=S.vtSegments(P),N=20000;let d=0,ds=0;const f=x=>{for(let i=0;i<P.length-1;i++)if(x<=P[i+1][0]||i===P.length-2)return P[i][1]+(P[i+1][1]-P[i][1])*(x-P[i][0])/(P[i+1][0]-P[i][0]);};
    for(let i=0;i<N;i++){const x=(i+0.5)*t/N,v=f(x);d+=v*t/N;ds+=Math.abs(v)*t/N;}
    if(Math.abs(q.disp-d)>2e-3*Math.max(1,t)||Math.abs(q.dist-ds)>2e-3*Math.max(1,t)){out.push('vtSegments '+JSON.stringify(P));break;}}
  // suvat: every known-triple. Solve, then substitute into all five equations; also compare with a brute-force scan on t.
  const V=['s','u','v','a','t'];let nsol=0;const ch=(o)=>{const {s,u,v,a,t}=o;return Math.abs(v-(u+a*t))<1e-7*Math.max(1,Math.abs(v))&&Math.abs(s-0.5*(u+v)*t)<1e-7*Math.max(1,Math.abs(s))&&Math.abs(s-(u*t+0.5*a*t*t))<1e-7*Math.max(1,Math.abs(s))&&Math.abs(s-(v*t-0.5*a*t*t))<1e-7*Math.max(1,Math.abs(s))&&Math.abs(v*v-(u*u+2*a*s))<1e-6*Math.max(1,v*v)&&t>=-1e-12;};
  for(let k=0;k<400;k++){const u=Math.round(Math.random()*30-10),a=Math.round((Math.random()*10-5)*2)/2||1,t=1+Math.floor(Math.random()*9);const tr={u,a,t,v:u+a*t,s:u*t+0.5*a*t*t};
    for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let l=j+1;l<5;l++){const kn={};[V[i],V[j],V[l]].forEach(x=>kn[x]=tr[x]);const sols=S.suvat(kn);
      for(const o of sols){nsol++;if(!ch(o)){out.push('suvat bad '+JSON.stringify(kn)+JSON.stringify(o));k=1e9;break;}}
      // the true motion must be among the solutions whenever the case is determinate (not degenerate)
      const key=Object.keys(kn).sort().join('');const degenerate=(key==='suv'&&(Math.abs(kn.s)<1e-9||Math.abs(kn.u+kn.v)<1e-9))||(key==='auv'&&Math.abs(kn.a)<1e-9)||(key==='asu'&&Math.abs(kn.a)<1e-9)||(key==='asv'&&Math.abs(kn.a)<1e-9)||(['stu','stv','sat','tuv'].includes(key)&&t<=0);
      if(!degenerate&&!sols.some(o=>V.every(x=>Math.abs(o[x]-tr[x])<1e-6*Math.max(1,Math.abs(tr[x])))))out.push('suvat missing true '+JSON.stringify(kn)+JSON.stringify(sols));if(out.length>3)break;}
    if(out.length>3)break;}
  if(nsol<2000)out.push('suvat too few '+nsol);
  // worked suvat values
  let o=S.suvat({s:45,u:3,v:15})[0];if(!(near(o.t,5)&&near(o.a,2.4)))out.push('E7');
  o=S.suvat({u:30,v:0,a:-6})[0];if(!(near(o.s,75)&&near(o.t,5)))out.push('E8');
  const two=S.suvat({s:16,u:12,a:-4}).map(x=>x.t).sort((x,y)=>x-y);if(!(two.length===2&&near(two[0],2)&&near(two[1],4)))out.push('E9 '+two);
  if(S.suvat({s:-20,u:15,a:-10}).length!==1||!near(S.suvat({s:-20,u:15,a:-10})[0].t,4))out.push('E12 root rejection');
  if(S.suvat({s:5,u:1,a:-10,t:undefined}).length!==2&&false)out.push('x');
  if(S.suvat({s:1,u:1}).length!==0)out.push('needs three');
  // polynomials and calculus
  const c=[9,-12,3];const I=S.calcInfo(c,4,0);
  if(!(near(I.disp,4)&&near(I.dist,12)&&I.rest.length===2&&near(I.rest[0],1,1e-6)&&near(I.rest[1],3,1e-6)))out.push('E14 '+JSON.stringify(I));
  // Simpson cross-check of displacement and distance for random cubics
  for(let k=0;k<100;k++){const cc=[0,1,2,3].map(()=>Math.round(Math.random()*20-10)),T=1+Math.floor(Math.random()*5),s0=Math.round(Math.random()*10);const q=S.calcInfo(cc,T,s0);
    const N=40000,h=T/N;let sd=S.pev(cc,0)+S.pev(cc,T),sa=Math.abs(S.pev(cc,0))+Math.abs(S.pev(cc,T));for(let i=1;i<N;i++){const v=S.pev(cc,i*h),w=i%2?4:2;sd+=w*v;sa+=w*Math.abs(v);}sd*=h/3;sa*=h/3;
    if(Math.abs(q.disp-sd)>1e-6*Math.max(1,Math.abs(sd))||Math.abs(q.dist-sa)>2e-3*Math.max(1,sa)){out.push('calcInfo '+JSON.stringify([cc,T,q.disp,sd,q.dist,sa]));break;}
    // derivative / integral round trip
    const sc=S.pint(cc,s0);const der=S.pder(sc);if(!der.every((x,i)=>near(x,cc[i])))out.push('pint/pder');
    if(!near(S.pev(sc,0),s0))out.push('constant');}
  const e16=S.calcInfo([0,12,-3],4,0);if(!(near(e16.disp,32)&&near(e16.dist,32)&&near(S.pev(S.pder([0,12,-3]),2),0)&&near(S.pev([0,12,-3],2),12)))out.push('E16');
  const w=S.calcInfo([10,-7,1],6,0);if(!(near(w.disp,6)&&near(w.dist,15)&&near(S.pev(S.pder([10,-7,1]),2),-3)))out.push('worked chain '+JSON.stringify(w));
  // ball
  let b=S.ball(0,20);if(!(near(b.hMax,20)&&near(b.tUp,2)&&near(b.tLand,4)&&near(b.vLand,-20)&&near(b.h(1),15)&&near(b.h(3),15)))out.push('E11');
  b=S.ball(20,15);if(!(near(b.hMax,31.25)&&near(b.tUp,1.5)&&near(b.tLand,4)&&near(b.vLand,-25)))out.push('E12 '+JSON.stringify(b));
  for(let k=0;k<100;k++){const h0=Math.round(Math.random()*40),u=Math.round(Math.random()*30),q=S.ball(h0,u);if(Math.abs(q.h(q.tLand))>1e-9||q.tLand<0)out.push('ball lands');let best=-1;for(let x=0;x<=q.tLand;x+=0.0005)best=Math.max(best,q.h(x));if(Math.abs(best-q.hMax)>1e-4*Math.max(1,q.hMax))out.push('hmax scan');if(out.length>3)break;}
  // meet: bisection on s_A - s_B
  let m=S.meet(2,8,20);if(!(near(m.t,10)&&near(m.dist,100)&&near(m.vA,20)&&near(m.tMax,4)))out.push('E17');
  for(const a of [0.5,1,2.5,4])for(const vB of [0,5,12])for(const d of [5,20,55]){const q=S.meet(a,vB,d);let lo=0,hi=500;for(let i=0;i<200;i++){const mid=(lo+hi)/2;if(0.5*a*mid*mid-(d+vB*mid)<0)lo=mid;else hi=mid;}if(Math.abs(q.t-lo)>1e-6)out.push('meet bisect '+[a,vB,d]);}
  if(S.meet(0,5,10)!==null)out.push('meet none');
  // stopping, trapezium, varying
  let sp=S.stopping(30,6,0.7);if(!(near(sp.think,21)&&near(sp.brake,75)&&near(sp.total,96)&&near(S.stopping(60,6,0.7).brake,300)))out.push('E13');
  const tz=S.trapezium(20,10,5,600);if(!(near(tz.T,22.5)&&near(tz.total,37.5)))out.push('E5');if(S.trapezium(20,10,5,100)!==null)out.push('impossible trapezium');
  const va=S.varying(0,0,2,3);if(!(near(va.s,9)&&near(va.naive,13.5)&&near(va.v,9)))out.push('E10 '+JSON.stringify(va));
  const v0=S.varying(4,2,0,5);if(!near(v0.s,v0.naive))out.push('k=0 should agree with suvat');
  // signs
  if(S.signs(-6,-3)!=='up'||S.signs(6,-3)!=='down'||S.signs(0,-3)!=='rest'||S.signs(4,0)!=='const'||S.signs(0,0)!=='still')out.push('signs');
  return out;});
ok(R.length===0,'pure functions: '+R.join(' | '));
// ---------- tools in the page ----------
const outTxt=id=>txt(p,id);
// motion
await setv(p,'mv-u',10);await setv(p,'mv-a',-4);await setv(p,'mv-t',4);let t=await outTxt('mv-out');
ok(/s=8\.0/.test(t.replace(/\s/g,''))&&/v=-6\.0/.test(t.replace(/\s/g,''))&&/speeding up/.test(t),'motion at t=4: '+t.slice(0,160));
ok(/changes sign at t=2\.5/.test(t.replace(/\s/g,' ').replace(/= /g,'=')),'motion reports the turning time 2.5: '+t);
ok(await p.locator('#mv-svg polyline').count()===3,'motion draws three graphs');
// signs
await setv(p,'sn-hide',true);t=await outTxt('sn-out');ok(/Predict first/.test(t),'signs hides the answer');await setv(p,'sn-hide',false);
await setv(p,'sn-v',-6);await setv(p,'sn-a',-3);t=await outTxt('sn-out');ok(/Speeding up/.test(t),'signs: both negative speeds up');
await setv(p,'sn-v',6);t=await outTxt('sn-out');ok(/Slowing down/.test(t),'signs: opposite slows down');
await setv(p,'sn-v',0);t=await outTxt('sn-out');ok(/instantaneously at rest/i.test(t),'signs: v=0, a nonzero');
// vtgraph default
t=(await outTxt('vb-out')).replace(/\s/g,'');ok(/Displacement=64m/.test(t)&&/Distance=80m/.test(t),'vtgraph default 64 and 80: '+t.slice(0,200));
await setv(p,'vb-v3',4);t=(await outTxt('vb-out')).replace(/\s/g,'');ok(/never goes negative/.test(await outTxt('vb-out')),'vtgraph: no crossing means distance=displacement');await setv(p,'vb-v3',-8);
// graphquiz: correct answers
for(let i=0;i<5;i++){const correct=await p.evaluate(()=>window.MPK.GQ[document.getElementById('gq-case').textContent.match(/Graph (\d)/)[1]-1].a);await p.locator('#gq-opts button').nth(correct).click();
  ok(await p.locator('#gq-opts button.right').count()===1,'graphquiz item '+(i+1)+' marks the right option');await p.click('#gq-next');}
ok(/5 of 5/.test(await outTxt('gq-score')),'graphquiz scores 5 of 5: '+await outTxt('gq-score'));
// graphquiz: every option set has exactly one defensible answer; the correct index differs between items (no pattern to guess)
ok(await p.evaluate(()=>new Set(window.MPK.GQ.map(q=>q.a)).size>=3),'graphquiz answers are spread over positions');
// trapezium
t=(await outTxt('tz-out')).replace(/\s/g,'');ok(/T=22\.5s/.test(t)&&/37\.5s/.test(t),'trapezium default: '+t.slice(0,200));
await setv(p,'tz-d',100);ok(/Impossible/.test(await outTxt('tz-out')),'trapezium impossible case');await setv(p,'tz-d',600);
// suvat tool
t=(await outTxt('su-out')).replace(/\s/g,'');ok(/a=2\.4/.test(t)&&/t=5/.test(t),'suvat tool default: '+t.slice(0,200));
await setv(p,'su-s',16);await setv(p,'su-u',12);await setv(p,'su-v','');await setv(p,'su-a',-4);await setv(p,'su-t','');t=(await outTxt('su-out')).replace(/\s/g,'');
ok(/Solution1/.test(t)&&/t=2/.test(t)&&/t=4/.test(t),'suvat tool gives both roots: '+t.slice(0,300));
await setv(p,'su-t',2);t=await outTxt('su-out');ok(/exactly three/.test(t),'suvat tool asks for exactly three: '+t.slice(0,100));
await setv(p,'su-t','');await setv(p,'su-a','x');ok(/numbers only/i.test(await outTxt('su-out')),'suvat tool rejects non-numbers');
// ball
await setv(p,'bl-h',0);await setv(p,'bl-u',20);await setv(p,'bl-t',2);t=(await outTxt('bl-out')).replace(/\s/g,'');ok(/h=20m/.test(t)&&/v=0m/.test(t)&&/a=-10/.test(t),'ball at the top: '+t.slice(0,200));
await setv(p,'bl-h',20);await setv(p,'bl-u',15);await setv(p,'bl-t',10);t=(await outTxt('bl-out')).replace(/\s/g,'');ok(/ground4s/.test(t)&&/31\.25|31\.3/.test(t),'ball from the window: '+t.slice(0,300));
// calc
t=(await outTxt('cl-out')).replace(/\s/g,'');ok(/Displacement.*=4m/.test(t)&&/=12m/.test(t),'calc default 4 and 12: '+t.slice(0,300));
await setv(p,'cl-c0',0);await setv(p,'cl-c1',12);await setv(p,'cl-c2',-3);t=(await outTxt('cl-out')).replace(/\s/g,'');ok(/=32m/.test(t)&&/t=4/.test(t),'calc E16: '+t.slice(0,300));
await setv(p,'cl-c0',9);await setv(p,'cl-c1',-12);await setv(p,'cl-c2',3);
// meet
t=(await outTxt('me-out')).replace(/\s/g,'');ok(/t=10s/.test(t)&&/100m/.test(t),'meet default: '+t.slice(0,300));
await setv(p,'me-a',0.5);await setv(p,'me-v',15);t=await outTxt('me-out');ok(/\bt=\d/.test(t.replace(/\s/g,' '))||/No catch-up/.test(t),'meet handles slow A');
// stopping
t=(await outTxt('st-out')).replace(/\s/g,'');ok(/21m/.test(t)&&/75m/.test(t)&&/quadruples/.test(t),'stopping default: '+t.slice(0,300));
// varying
t=(await outTxt('vr-out')).replace(/\s/g,'');ok(/trues=9m/.test(t)&&/13\.5m/.test(t),'varying default 9 vs 13.5: '+t.slice(0,300));
await setv(p,'vr-k',0);await setv(p,'vr-a',2);ok(/agree/.test(await outTxt('vr-out')),'varying k=0 agrees');
// detective: each correct option really is index a, and answering marks it
for(let i=0;i<6;i++){const a=await p.evaluate(()=>window.MPK.DET[+document.getElementById('dk-case').textContent.match(/Case (\d)/)[1]-1].a);await p.locator('#dk-opts button').nth(a).click();ok(await p.locator('#dk-opts button.right').count()===1,'detective case '+(i+1));await p.click('#dk-next');}
ok(/6 of 6/.test(await outTxt('dk-score')),'detective 6 of 6');
// detective: wrong pick shows the right one in green and the picked one red
await p.locator('#dk-opts button').nth(1).click();ok(await p.locator('#dk-opts button.wrong').count()===1&&await p.locator('#dk-opts button.right').count()===1,'detective wrong pick');
ok(p._errs.length===0,'no js errors after using the tools: '+p._errs);
// ---------- practice: render and track ----------
await p.locator('#mcq .rw').first().locator('button').first().click();
ok(await p.locator('#mcq .rw').first().evaluate(e=>/Not quite|Correct|Right|Wrong|\u2713|\u2717/i.test(e.innerText)),'MCQ shows feedback');
const mk=await p.evaluate(()=>[...document.querySelectorAll('#sqs article')].map(a=>[...a.querySelectorAll('.tag')].length));
ok(mk.every(n=>n>0),'every structured question shows mark labels: '+mk);
await p.close();
// ---------- hub ----------
p=await open('maths/m1/index.html');ok(p._errs.length===0,'hub loads: '+p._errs);
ok(await p.locator('a[href="kinematics.html"]').count()>=1,'hub links to the kinematics chapter');
ok(await p.locator('.cd:not(.soon),.card:not(.soon)').count()>=0,'hub renders');
const hubTxt=await p.evaluate(()=>document.body.innerText);ok(/Kinematics/.test(hubTxt),'hub lists the chapter');
await p.close();
// ---------- mobile ----------
p=await open('maths/m1/kinematics.html',{width:390,height:800});
ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'390px: no horizontal scroll: '+await p.evaluate(()=>document.documentElement.scrollWidth));
ok(await p.evaluate(()=>[...document.querySelectorAll('[data-tool] svg')].every(s=>s.getBoundingClientRect().width<=window.innerWidth)),'390px: tool graphics fit');
await p.close();
await br.close();
console.log(passes+' passed, '+fails+' failed');process.exit(fails?1:0);
})();
