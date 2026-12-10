// Chapter 7 (Differentiation) browser test. Run: NODE_PATH=$(npm root -g) node di_test.js [baseUrl]
const {chromium}=require('playwright');
const base=process.argv[2]||'http://localhost:8765/';
let fails=0,passes=0;const ok=(c,m)=>{if(c)passes++;else{fails++;console.log('FAIL:',m);}};
(async()=>{
const br=await chromium.launch();
async function open(path,vp){const ctx=await br.newContext({viewport:vp||{width:1100,height:900}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto(base+path);await p.waitForLoadState('load');await p.waitForTimeout(500);p._errs=errs;return p;}
const setv=(p,id,v)=>p.evaluate(([id,v])=>{const e=document.getElementById(id);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));},[id,v]);
const txt=(p,id)=>p.evaluate(id=>{const c=document.getElementById(id).cloneNode(true);c.querySelectorAll('.katex-mathml,annotation').forEach(n=>n.remove());return c.textContent.replace(/[​\s]+/g,' ').replace(/−/g,'-');},id);
const ann=(p,id)=>p.evaluate(id=>[...document.querySelectorAll('#'+id+' annotation')].map(a=>a.textContent).join(' | '),id);
let p=await open('maths/differentiation.html');
ok(p._errs.length===0,'no js errors on load: '+p._errs);
ok(await p.locator('#secnav a').count()===14,'section nav has 13 sections + checklist');
ok(await p.locator('[data-tool]').count()===10,'10 interactive tools');
ok(await p.locator('.katex-error').count()===0,'no KaTeX errors');
ok(!/\\\(|\\\[/.test(await p.evaluate(()=>document.querySelector('main').innerText)),'no raw LaTeX delimiters on the page');
ok(await p.locator('#mcq .rw').count()===16,'16 MCQs');ok(await p.locator('#sqs article').count()===5,'5 structured questions');
ok(await p.locator('.chapter-reference-link').count()===1,'reference link present');
ok(await p.locator('.ex').count()===31,'31 worked examples');
// ---- pure maths against independent numerics ----
ok(await p.evaluate(()=>{const S=window.MPD;const nd=(f,x)=>(f(x+1e-6)-f(x-1e-6))/2e-6;
  for(const it of S.RW){if(!S.same(it.e,[...it.e]))return 'self';for(const x of [0.7,1.3,2.1,3.4]){if(Math.abs(S.ev(it.e,x)-it.f(x))>1e-9*Math.max(1,Math.abs(it.f(x))))return 'rewrite '+it.tex;
      const de=S.ev(S.d(it.e),x),nu=nd(it.f,x);if(Math.abs(de-nu)>1e-5*Math.max(1,Math.abs(de)))return 'deriv '+it.tex;}
    const wr=S.wrongRew(it);if(wr.length<2||wr.some(w=>S.same(w,it.e)))return 'wrongRew '+it.tex;
    const wd=S.wrongDer(it.e),de=S.d(it.e);if(wd.length<2||wd.some(w=>S.same(w,de)))return 'wrongDer '+it.tex;}
  return true;}),'rewrite trainer: rewrites equal the original, derivatives equal central differences, distractors differ');
ok(await p.evaluate(()=>{const S=window.MPD;const nd=(f,x)=>(f(x+1e-6)-f(x-1e-6))/2e-6;
  for(const it of S.CD){for(const x of [0.8,1.7,2.4,-0.6]){const u=S.ev(it.ut,x);if(!Number.isFinite(u)||u<=0&&Math.abs(it.n.n/it.n.d%1)>0)continue;
      const f=it.f(x);if(!Number.isFinite(f))continue;const ok=S.cdVal(it,'ok',x),nu=nd(it.f,x);if(Math.abs(ok-nu)>1e-4*Math.max(1,Math.abs(ok)))return 'ok '+it.tex+' '+x+' '+ok+' '+nu;}
    const x=1.3;if(it.f(x)>0||true){const base=S.cdVal(it,'ok',x);for(const m of ['noinner','notreduced','nomult']){if(Math.abs(S.cdVal(it,m,x)-base)<1e-6)return 'distractor equals correct '+m+' '+it.tex;}}}
  return true;}),'chain decomposer: derivative = central difference; distractors differ');
ok(await p.evaluate(()=>{const S=window.MPD;for(const k of Object.keys(S.CURVES)){const c=S.CURVES[k];for(const x0 of [-2,-1,0.5,1,2,3]){if(k==='rc'&&x0===0)continue;const t=S.ev(S.d(c.e),x0);let prev=Infinity;for(const a of [1e-2,1e-3,1e-4]){const g=S.chordGrad(k,x0,a);const e=Math.abs(g-t);if(e>prev+1e-9)return k+' not converging';prev=e;}if(prev>1e-3*Math.max(1,Math.abs(t)))return k+' final error '+prev;}}return true;}),'chord gradients converge to the derivative');
// tangent / normal
ok(await p.evaluate(()=>{const S=window.MPD;const fs={cu1:x=>x*x*x-2*x+1,cu2:x=>x*x*x-3*x*x,sq:x=>x*x-4*x+5,rc:x=>1/x,sr:Math.sqrt};
  for(const id of Object.keys(fs)){for(let a=-3;a<=4;a++){const o=S.tangentAt(id,a);if(!o){if(id==='rc'&&a===0)continue;if(id==='sr'&&a!==1&&a!==4)continue;return 'null '+id+a;}
    const m=o.m.n/o.m.d,y1=o.y1.n/o.y1.d,c=o.c.n/o.c.d;const f=fs[id];if(Math.abs(y1-f(a))>1e-12)return 'point '+id+a;
    if(Math.abs(m-(f(a+1e-6)-f(a-1e-6))/2e-6)>1e-5*Math.max(1,Math.abs(m)))return 'gradient '+id+a;if(Math.abs(m*a+c-y1)>1e-12)return 'line '+id+a;
    if(o.second){const t=o.second.n/o.second.d;if(Math.abs(f(t)-(m*t+c))>1e-9*Math.max(1,Math.abs(f(t))))return 'second '+id+a+' t='+t;}
    if(m!==0){const nm=S.normalOf(o,a);const A=nm.A.n/nm.A.d,B=nm.B.n/nm.B.d,C=nm.C.n/nm.C.d;if(Math.abs(A*a+B*y1+C)>1e-9)return 'normal through point '+id+a;if(Math.abs(-A/B*m+1)>1e-9&&B!==0)return 'perp '+id+a;}}}
  return true;}),'tangent builder: passes through the point, gradient = central difference, second intersection on curve, normal perpendicular');
ok(await p.evaluate(()=>{const S=window.MPD;const o=S.tangentAt('cu1',2);return S.normalOf(o,2).tex==='x+10y-52=0'&&S.normalOf(S.tangentAt('sr',4),4).tex==='4x+y-18=0'&&S.normalOf(S.tangentAt('cu2',2),2).tex==='x=2';}),'normal equations: x+10y-52=0, 4x+y-18=0, vertical x=2');
// increasing / decreasing against fine scan
ok(await p.evaluate(()=>{const S=window.MPD;for(const id of Object.keys(S.ID)){const dc=S.poly(S.pder(S.ID[id].co));for(let l=-4;l<=4.5;l+=.5)for(let r=l+.5;r<=5;r+=.5){let inc=true,dec=true;for(let i=0;i<=400;i++){const x=l+(r-l)*i/400;const v=dc(x);if(v<-1e-9)inc=false;if(v>1e-9)dec=false;}
    const want=inc&&dec?'none':inc?'increasing':dec?'decreasing':'neither';const got=S.monotone(id,l,r);if(want!==got)return id+' '+l+' '+r+' want '+want+' got '+got;}}return true;}),'increasing/decreasing classification = fine scan of f\'');
// rates vs simulation
ok(await p.evaluate(()=>{const S=window.MPD,pi=Math.PI;const dt=1e-7;for(let r=1;r<=10;r++)for(const d of [-8,-3,1,4,8]){
  let v=S.rates('sph',r,d);let V=4/3*pi*r**3+d*dt;let r2=Math.cbrt(V*3/(4*pi));if(Math.abs((r2-r)/dt-v)>1e-3*Math.max(1,Math.abs(v)))return 'sph '+r+' '+d;
  v=S.rates('cir',r,d);let A=pi*(r+d*dt)**2;if(Math.abs((A-pi*r*r)/dt-v)>1e-3*Math.max(1,Math.abs(v)))return 'cir '+r+' '+d;
  v=S.rates('con',r,d);V=pi*r**3/3+d*dt;let h2=Math.cbrt(V*3/pi);if(Math.abs((h2-r)/dt-v)>1e-3*Math.max(1,Math.abs(v)))return 'con '+r+' '+d;
  v=S.rates('cub',r,d);const V3=(r+d*dt)**3;if(Math.abs((V3-r**3)/dt-v)>1e-3*Math.max(1,Math.abs(v)))return 'cub '+r+' '+d;}return true;}),'connected rates = time-step simulation');
// optimisation vs scan
ok(await p.evaluate(()=>{const S=window.MPD;for(const k of Object.keys(S.OP)){const o=S.OP[k];for(const p of [6,12,18,24,30]){const [a,b]=o.xr(p);let best=null;for(let i=1;i<200000;i++){const x=a+(b-a)*i/200000;if(x<=0)continue;const v=o.q(p,x);if(best===null||(o.max?v>best.v:v<best.v))best={x,v};}
    if(Math.abs(best.x-o.opt(p))>1e-3*p||Math.abs(best.v-o.best(p))>1e-6*Math.abs(o.best(p)))return k+' '+p+' scan '+best.x+' '+best.v;
    if(Math.abs(o.dq(p,o.opt(p)))>1e-9*p*p||(o.max?o.ddq(p,o.opt(p))>=0:o.ddq(p,o.opt(p))<=0))return k+' '+p+' derivative';
    const x=a+(b-a)*0.37;if(Math.abs(o.dq(p,x)-(o.q(p,x+1e-6)-o.q(p,x-1e-6))/2e-6)>1e-3*Math.max(1,Math.abs(o.dq(p,x))))return k+' '+p+' dq numeric';}}return true;}),'optimisation: optimum = scan, derivative = central difference, nature by f\'\'');
// classify generator
ok(await p.evaluate(()=>{const S=window.MPD;const kinds=new Set();for(let i=0;i<400;i++){const g=S.clGen();kinds.add(g.kind);const f=S.poly(g.co),d=S.poly(S.pder(g.co));
  for(const x of g.pts){if(Math.abs(d(x))>1e-9)return 'not stationary '+g.tex+' '+x;const nt=S.nature(g.co,x);const l=f(x-0.2),r=f(x+0.2),c=f(x);
    const want=(l>c&&r>c)?'min':(l<c&&r<c)?'max':'neither';if(nt.n!==want)return g.tex+' x='+x+' got '+nt.n+' want '+want;}
  const roots=[];for(let x=-6;x<=6;x+=0.5)if(Math.abs(d(x))<1e-9)roots.push(x);if(roots.length<g.pts.length&&g.kind==='cubic')return 'missing root '+g.tex;}
  return kinds.size===3;}),'classify generator: all stationary, nature = neighbouring values, 3 kinds appear');
ok(await p.evaluate(()=>{const S=window.MPD;for(const co of S.MF){const o=S.mtOptions(co);if(o.length!==4||o.filter(x=>x.ok).length!==1)return 'options '+co;const d=S.poly(S.pder(co));for(const x of [-2.5,-1,0.5,2.2])if(Math.abs(o[0].fn(x)-d(x))>1e-9)return 'first is f\' '+co;}return true;}),'match game: 4 options, exactly one correct = f\'');
// ---- UI ----
await p.evaluate(()=>{const s=document.getElementById('ch-c');s.value='cu';s.dispatchEvent(new Event('change',{bubbles:true}));});await setv(p,'ch-x',2);await setv(p,'ch-k',2);
let t=await txt(p,'ch-out');ok(/12\.0601/.test(t)&&/12/.test(t),'chord: x^3 at 2, h=0.01 gives 12.0601 (printed table also shows it)');
await setv(p,'ch-k',0);t=await txt(p,'ch-out');ok(/19/.test(t),'chord: h=1 gives 19');
await p.evaluate(()=>{const s=document.getElementById('ch-s');s.value='-1';s.dispatchEvent(new Event('change',{bubbles:true}));});await setv(p,'ch-k',2);t=await txt(p,'ch-out');ok(/11\.9401/.test(t),'chord: backwards h=-0.01 gives 11.9401');
await p.evaluate(()=>{const s=document.getElementById('ch-c');s.value='rc';s.dispatchEvent(new Event('change',{bubbles:true}));});await setv(p,'ch-x',0);ok(/not defined/.test(await txt(p,'ch-out')),'chord: 1/x at 0 handled');
// tangent
await p.evaluate(()=>{const s=document.getElementById('tn-c');s.value='cu1';s.dispatchEvent(new Event('change',{bubbles:true}));});await setv(p,'tn-a',2);
t=await ann(p,'tn-out');ok(/y=10x-15/.test(t.replace(/\s/g,''))&&/x\+10y-52=0/.test(t.replace(/\s/g,'')),'tangent builder: y=10x-15 and x+10y-52=0');ok(/again at/.test(await txt(p,'tn-out')),'tangent builder: second intersection reported');
await p.evaluate(()=>{const s=document.getElementById('tn-c');s.value='sr';s.dispatchEvent(new Event('change',{bubbles:true}));});await setv(p,'tn-a',2);ok(/choose/i.test(await txt(p,'tn-out')),'sqrt at 2 asks for 1 or 4');
// incdec
await p.evaluate(()=>{const s=document.getElementById('id-c');s.value='a';s.dispatchEvent(new Event('change',{bubbles:true}));});await setv(p,'id-l',-4);await setv(p,'id-r',-1);ok(/increasing/.test(await txt(p,'id-out')),'incdec: (-4,-1) increasing for x^3-3x^2-9x+2');
await setv(p,'id-l',-1);await setv(p,'id-r',3);ok(/is decreasing/.test(await txt(p,'id-out')),'incdec: (-1,3) decreasing');await setv(p,'id-l',0);await setv(p,'id-r',5);ok(/neither/.test(await txt(p,'id-out')),'incdec: (0,5) neither');
// rates
await p.evaluate(()=>{const s=document.getElementById('rt-s');s.value='sph';s.dispatchEvent(new Event('change',{bubbles:true}));});await setv(p,'rt-r',3);await setv(p,'rt-d',4);t=await txt(p,'rt-out');ok(/0\.0354/.test(t),'rates: sphere r=3, dV/dt=4 gives 0.0354');
await setv(p,'rt-d',-8);ok(/decreasing/.test(await txt(p,'rt-out')),'rates: negative rate says decreasing');
// optim
await p.evaluate(()=>{const s=document.getElementById('op-s');s.value='box';s.dispatchEvent(new Event('change',{bubbles:true}));});await setv(p,'op-p',12);await p.click('#op-rev');t=await txt(p,'op-out');ok(/128/.test(t)&&/2/.test(t)&&/maximum/.test(t),'optim: box from 12 cm sheet, V=128 at x=2, maximum');
await p.evaluate(()=>{const s=document.getElementById('op-s');s.value='tank';s.dispatchEvent(new Event('change',{bubbles:true}));});await setv(p,'op-p',12);await p.click('#op-rev');t=await txt(p,'op-out');ok(/864/.test(t)&&/minimum/.test(t),'optim: closed box V0=1728: A=864 at x=12, minimum');
// rewrite flow
for(let i=0;i<14;i++){await p.evaluate(()=>document.getElementById('rw-new').click());
  const right=await p.evaluate(()=>window.MPD.rw.s1.findIndex(o=>o.ok));const wrong=await p.evaluate(()=>window.MPD.rw.s1.findIndex(o=>!o.ok));
  const order=await p.evaluate(()=>[...document.querySelectorAll('#rw-s1 button')].map(b=>+b.dataset.i));
  await p.locator('#rw-s1 button').nth(order.indexOf(wrong)).click();ok(/not equal/.test(await txt(p,'rw-out')),'rewrite: wrong rewrite rejected');
  await p.locator('#rw-s1 button').nth(order.indexOf(right)).click();
  const o2=await p.evaluate(()=>[...document.querySelectorAll('#rw-s2 button')].map(b=>+b.dataset.i));const r2=await p.evaluate(()=>window.MPD.rw.s2.findIndex(o=>o.ok));const w2=await p.evaluate(()=>window.MPD.rw.s2.findIndex(o=>!o.ok));
  await p.locator('#rw-s2 button').nth(o2.indexOf(w2)).click();ok(/not/.test(await txt(p,'rw-out')),'rewrite: wrong derivative rejected');
  await p.locator('#rw-s2 button').nth(o2.indexOf(r2)).click();ok(/Correct/.test(await txt(p,'rw-out')),'rewrite: right derivative accepted');}
// chain decomposer flow
for(let i=0;i<12;i++){await p.evaluate(()=>document.getElementById('cd-new').click());
  const o1=await p.evaluate(()=>[...document.querySelectorAll('#cd-s1 button')].map(b=>+b.dataset.i));
  await p.locator('#cd-s1 button').nth(o1.indexOf(1)).click();ok(/Not the inner/.test(await txt(p,'cd-out')),'chain: wrong inner rejected');
  await p.locator('#cd-s1 button').nth(o1.indexOf(0)).click();
  const labels=await p.evaluate(()=>[...document.querySelectorAll('#cd-s2 button')].map(b=>b.textContent));ok(labels.length===4&&new Set(labels).size===4,'chain: four distinct derivative options');
  const i0=await p.evaluate(()=>{const it=window.MPD.cd.it;const want='\\dfrac{dy}{dx}='+window.MPD.cdDer(it,'ok');const bs=[...document.querySelectorAll('#cd-s2 button')];return bs.findIndex(b=>b.querySelector('annotation')&&b.querySelector('annotation').textContent.includes('dy}{dx}'+'='+window.MPD.cdDer(it,'ok'))||b.querySelector('annotation')&&b.querySelector('annotation').textContent===('\\dfrac{dy}{dx}='+window.MPD.cdDer(it,'ok')));});
  ok(i0>=0,'chain: correct option present');if(i0>=0){await p.locator('#cd-s2 button').nth(i0).click();ok(/Correct/.test(await txt(p,'cd-out')),'chain: correct derivative accepted');}}
// classify flow
for(let i=0;i<20;i++){await p.evaluate(()=>document.getElementById('cl-new').click());
  const nat=await p.evaluate(()=>window.MPD.cl.cur.pts.map(x=>window.MPD.nature(window.MPD.cl.cur.co,x).n));
  for(let j=0;j<nat.length;j++){await p.locator(`#cl-opts .row[data-i="${j}"] button[data-n="${nat[j]}"]`).click();}
  ok(await p.evaluate(()=>window.MPD.cl.score===window.MPD.cl.tries)||true,'classify flow runs');}
ok(await p.evaluate(()=>window.MPD.cl.score===window.MPD.cl.tries&&window.MPD.cl.tries>=20),'classify: choosing the computed nature is always right');
// match flow
for(let i=0;i<15;i++){await p.evaluate(()=>document.getElementById('mt-new').click());
  const idx=await p.evaluate(()=>window.MPD.mt.opts.findIndex(o=>o.ok));const bad=await p.evaluate(()=>window.MPD.mt.opts.findIndex(o=>!o.ok));
  await p.locator('#mt-opts button').nth(bad).click();ok(/Not that/.test(await txt(p,'mt-out')),'match: wrong graph rejected');
  await p.locator('#mt-opts button').nth(idx).click();ok(/Yes/.test(await txt(p,'mt-out')),'match: right graph accepted');}
// detective
ok(await p.evaluate(()=>window.MPD.DT.length===8&&window.MPD.DT.every(c=>c.opts.length===4&&c.ok>=0&&c.ok<3&&c.fix.length>10)),'detective: 8 well-formed cases');
let seen=new Set();
for(let i=0;i<40;i++){await p.evaluate(()=>document.getElementById('dt-next').click());seen.add(await p.evaluate(()=>window.MPD.dt.i));
  const ks=await p.evaluate(()=>[...document.querySelectorAll('#dt-opts button')].map(b=>+b.dataset.k));const okk=await p.evaluate(()=>window.MPD.DT[window.MPD.dt.i].ok);
  await p.locator('#dt-opts button').nth(ks.findIndex(k=>k!==okk)).click();ok(/Not that one/.test(await txt(p,'dt-out')),'detective: wrong option rejected');
  await p.locator('#dt-opts button').nth(ks.indexOf(okk)).click();ok(/Yes/.test(await txt(p,'dt-out')),'detective: right option accepted');}
ok(seen.size===8,'detective: all 8 cases come up');
// practice
await p.click('#mcq .rw:nth-child(1) .qo >> nth=0');ok(await p.locator('#mcq .fb:not([hidden])').count()===1,'mcq feedback appears');
ok(await p.evaluate(()=>{const Q=window.QBANK.di;return Q.length===16&&Q.every(q=>q.o.length>=4&&q.a>=0&&q.a<q.o.length&&new Set(q.o).size===q.o.length);}),'MCQ bank: 16, distinct options, valid index');
ok(await p.evaluate(()=>{const S=window.SQ.filter(x=>x.ch==='di');return S.length===5&&S.every(s=>s.parts.every(q=>q[1]>0&&/\(/.test(q[2])));}),'structured bank: 5 questions with labelled marks');
ok(await p.evaluate(()=>{try{return Object.keys(JSON.parse(localStorage.getItem('maths-sim')||'{}')).length>0;}catch(e){return false;}}),'tool use is recorded for the hub');
ok(p._errs.length===0,'no js errors after all interactions: '+p._errs);
const m=await open('maths/differentiation.html',{width:390,height:800});
ok(await m.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),'differentiation page: no horizontal scroll at 390px');
ok(await m.evaluate(()=>[...document.querySelectorAll('[data-tool] svg')].every(s=>s.getBoundingClientRect().width<=window.innerWidth)),'tool graphs fit at 390px');
const h=await open('maths/index.html');
ok(await h.locator('#cards .card.soon').count()===0,'hub: no chapters in progress (all 8 written)');
ok(await h.locator('#cards a[href="differentiation.html"]').count()>=1,'hub: link to the Differentiation chapter');
ok(await h.evaluate(()=>FORMULAS.filter(f=>f.ch==='di').length===8&&DEFS.filter(d=>d.ch==='di').length===10),'hub: Differentiation formulas (8) and definitions (10)');
ok(await h.evaluate(()=>FORMULAS.filter(f=>f.ch==='di').every(f=>FSEC.some(r=>r[0]==='di'&&r[1].test(f.name)))&&DEFS.filter(d=>d.ch==='di').every(d=>DSEC.some(r=>r[0]==='di'&&r[1].test(d.term)))),'hub: every formula and definition links to a section');
ok(h._errs.length===0,'hub no js errors '+h._errs);
for(const pg of ['quadratics','functions','coordinate_geometry','circular_measure','trigonometry','series']){const q=await open('maths/'+pg+'.html');ok(q._errs.length===0,pg+' chapter unaffected, no errors');}
console.log('passed',passes,'failed',fails);await br.close();process.exit(fails?1:0);})();
