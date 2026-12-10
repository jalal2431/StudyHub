// Chapter 8 (Integration) browser test. Run: NODE_PATH=$(npm root -g) node in_test.js [baseUrl]
const {chromium}=require('playwright');
const base=process.argv[2]||'http://localhost:8765/';
let fails=0,passes=0;const ok=(c,m)=>{if(c)passes++;else{fails++;console.log('FAIL:',m);}};
(async()=>{
const br=await chromium.launch();
async function open(path,vp){const ctx=await br.newContext({viewport:vp||{width:1100,height:900}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto(base+path);await p.waitForLoadState('load');await p.waitForTimeout(500);p._errs=errs;return p;}
const setv=(p,id,v)=>p.evaluate(([id,v])=>{const e=document.getElementById(id);if(e.type==='checkbox')e.checked=!!v;else e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));},[id,v]);
const txt=(p,id)=>p.evaluate(id=>{const c=document.getElementById(id).cloneNode(true);c.querySelectorAll('.katex-mathml,annotation').forEach(n=>n.remove());return c.textContent.replace(/[​\s]+/g,' ');},id);
const ann=(p,id)=>p.evaluate(id=>[...document.querySelectorAll('#'+id+' annotation')].map(a=>a.textContent).join(' | '),id);
let p=await open('maths/integration.html');
ok(p._errs.length===0,'no js errors on load: '+p._errs);
ok(await p.locator('#secnav a').count()===14,'section nav has 13 sections + checklist');
ok(await p.locator('[data-tool]').count()===8,'8 interactive tools');
ok(await p.locator('.katex-error').count()===0,'no KaTeX errors');
ok(!/\\\(|\\\[/.test(await p.evaluate(()=>document.querySelector('main').innerText)),'no raw LaTeX delimiters');
ok(await p.locator('#mcq .rw').count()===16,'16 MCQs');ok(await p.locator('#sqs article').count()===5,'5 structured questions');
ok(await p.locator('.chapter-reference-link').count()===1,'reference link present');
ok(await p.locator('.ex').count()===24,'24 worked examples (23 numbered plus the worked chain)');
// ---- pure maths vs independent numerics ----
ok(await p.evaluate(()=>{const S=window.MPI;const nd=(f,x)=>(f(x+1e-6)-f(x-1e-6))/2e-6;
  for(const it of S.RW){const A=S.integ(it.e);for(const x of [0.7,1.9,3.1]){const d=nd(y=>S.evn(A,y),x),e=S.evn(it.e,x);if(Math.abs(d-e)>1e-5*Math.max(1,Math.abs(e)))return 'rw '+it.tex;}
    const a=S.rwAnswer(it);if(!S.rwCheck(it,a[0],a[1]))return 'check '+it.tex;if(S.rwCheck(it,a[0],S.Q(a[1].n+1,a[1].d)))return 'wrong accepted';}
  return true;}),'rewrite bank: antiderivative differentiates back to the integrand; checker accepts only the right answer');
ok(await p.evaluate(()=>{const S=window.MPI;const P=S.parseFrac;const a=P(' 2/3 '),b=P('-4'),c=P('x'),d=P('3/0');return a.n===2&&a.d===3&&b.n===-4&&c===null&&d===null;}),'fraction parser');
ok(await p.evaluate(()=>{const S=window.MPI;const nd=(f,x)=>(f(x+1e-6)-f(x-1e-6))/2e-6;
  for(const it of S.LN){const o=S.lnOpts(it);const cor=o.filter(x=>x.ok);if(cor.length!==1)return 'one correct';
    for(const x of [0.3,0.8,1.4]){if(it.a*x+it.b<=0&&it.n.d>1)continue;const g=nd(t=>S.lnVal(cor[0].c,cor[0].m,it.a,it.b,t),x),f=it.k*Math.pow(it.a*x+it.b,S.qv(it.n));if(Math.abs(g-f)>1e-4*Math.max(1,Math.abs(f)))return 'deriv '+JSON.stringify(it);}
    const key=x=>x.c.n+'/'+x.c.d+'^'+x.m.n+'/'+x.m.d;if(new Set(o.map(key)).size!==4)return 'distinct '+JSON.stringify(it);}
  return true;}),'linear bracket: correct option differentiates to the integrand; four distinct options');
ok(await p.evaluate(()=>{const S=window.MPI;
  for(const id of Object.keys(S.ST)){const c=S.ST[id];let prevL=Infinity;const ex=S.defintN(c.e,c.a,c.b);
    for(const n of [1,2,5,20,100,200]){const l=S.strips(id,n,'L'),r=S.strips(id,n,'R'),m=S.strips(id,n,'M');
      if(c.e[0][1].n>0&&!(l.est<=ex+1e-9&&r.est>=ex-1e-9))return 'bounds '+id+n;if(Math.abs(m.est-ex)>Math.abs(l.est-ex)+1e-9&&n>1&&id!=='sr')return 'midpoint '+id+n;}
    const r=S.strips(id,200,'R');if(Math.abs(r.err)>0.1*Math.max(1,Math.abs(ex)))return 'converge '+id;
    let h=0,N=4000,w=(c.b-c.a)/N;for(let i=0;i<N;i++){const x0=c.a+i*w;h+=w/6*(S.evn(c.e,x0)+4*S.evn(c.e,x0+w/2)+S.evn(c.e,x0+w));}
    if(Math.abs(h-ex)>2e-3)return 'simpson '+id+' '+h+' '+ex;}
  const q=S.strips('sq',3,'R');if(q.est!==14||S.strips('sq',3,'L').est!==5)return 'hand values';return true;}),'strips: bounds, convergence, Simpson agreement, hand values 14 and 5');
ok(await p.evaluate(()=>{const S=window.MPI;for(const id of ['a','b','c']){const F=S.FM[id].F;for(let x0=-2;x0<=3;x0++)for(let y0=-6;y0<=10;y0+=4){const c=S.constFor(id,x0,y0);if(Math.abs(S.evn(F,x0)+S.qv(c)-y0)>1e-9)return id+x0+y0;}}return true;}),'constant of integration: the curve passes through the point');
ok(await p.evaluate(()=>{const S=window.MPI;let n=0;
  for(const id of Object.keys(S.SA)){const c=S.SA[id];const f=x=>S.evn(c.e,x);for(let a=-3;a<4;a++)for(let b=a+1;b<=4;b++){const r=S.signed(id,a,b);let net=0,tot=0;const N=20000,w=(b-a)/N;for(let i=0;i<N;i++){const y=f(a+(i+.5)*w);net+=y*w;tot+=Math.abs(y)*w;}
    if(Math.abs(net-S.qv(r.net))>1e-4||Math.abs(tot-S.qv(r.total))>1e-3)return id+a+b+' '+net+' '+S.qv(r.net)+' '+tot+' '+S.qv(r.total);n++;}}
  const r=S.signed('a',0,4);return n>0&&r.net.n===-8&&r.net.d===3&&r.total.n===19&&r.total.d===3;}),'signed area: net and total agree with fine numerical sums; hand value -8/3 and 19/3');
ok(await p.evaluate(()=>{const S=window.MPI;for(const id of Object.keys(S.AB)){const c=S.AB[id];const r=S.between(id,false),w=S.between(id,true);
    const f=x=>S.evn(c.top,x)-S.evn(c.bot,x);if(f((c.a+c.b)/2)<=0)return 'order '+id;if(Math.abs(f(c.a))>1e-9||Math.abs(f(c.b))>1e-9)return 'meet '+id;
    let s=0,N=20000,h=(c.b-c.a)/N;for(let i=0;i<N;i++)s+=f(c.a+(i+.5)*h)*h;if(Math.abs(s-S.qv(r.area))>1e-4)return 'area '+id;if(Math.abs(S.qv(w.area)+S.qv(r.area))>1e-12)return 'sign '+id;}
  const q=S.between('a',false).area;return q.n===4&&q.d===3;}),'between curves: they meet at the limits, top is above, area matches numerics, wrong order flips the sign');
ok(await p.evaluate(()=>{const S=window.MPI;for(const id of ['a','b','c','d'])for(let l=1;l<=4;l++){const r=S.vol(id,l);if(Math.abs(S.qv(r.vpi)-r.stack)>1e-3*Math.max(1,r.stack))return id+l+' '+S.qv(r.vpi)+' '+r.stack;}
  const a=S.vol('a',2).vpi,b=S.vol('b',4).vpi,c=S.vol('c',2).vpi,d=S.vol('d',4).vpi;return a.n===32&&a.d===5&&b.n===8&&b.d===1&&c.n===1792&&c.d===15&&d.n===8&&d.d===1;}),'volumes: exact values equal a 20 000-disc sum; 32/5, 8, 1792/15, 8 (times pi)');
ok(await p.evaluate(()=>{const S=window.MPI;const E=(a,b)=>a&&a.n===b[0]&&a.d===b[1];
  return E(S.defint(S.T([2,1],[1,0]),S.Q(1),S.Q(3)),[10,1])&&E(S.defint(S.T([1,S.Q(1,2)],[1,-2]),S.Q(1),S.Q(4)),[65,12])&&E(S.defint(S.T([3,2],[-4,1],[1,0]),S.Q(0),S.Q(2)),[2,1]);}),'definite integral hand values 10, 65/12, 2');
ok(await p.evaluate(()=>{const S=window.MPI;let bad=false;try{S.integ(S.T([1,-1]));}catch(e){bad=true;}return bad;}),'x^-1 is rejected by the integrator');
// ---- tool interaction ----
await setv(p,'st-n',3);await setv(p,'st-r','R');await setv(p,'st-c','sq');
ok((await ann(p,'st-out')).includes('14')&&(await txt(p,'st-out')).includes('Exact'),'strips tool shows estimate 14 for 3 right strips');
await setv(p,'st-r','L');ok((await ann(p,'st-out')).includes('5'),'strips tool left sum 5');
await p.fill('#rw-k','-3');await p.fill('#rw-p','-1');
const q0=await ann(p,'rw-q');await p.click('#rw-go');ok((await txt(p,'rw-score')).includes('/ 1'),'rewrite tool counts an attempt');
await p.click('#rw-next');
await p.click('#ln2-opts button:first-child');ok((await txt(p,'ln2-score')).includes('/ 1'),'linear tool counts an attempt');
await setv(p,'fm-c','a');await setv(p,'fm-x',1);await setv(p,'fm-y',-2);ok((await ann(p,'fm-out')).includes('-4'),'family tool: c=-4 for (1,-2)');
await setv(p,'sa-c','a');await setv(p,'sa-a',0);await setv(p,'sa-b',4);ok((await ann(p,'sa-out')).includes('19')&&(await ann(p,'sa-out')).includes('-\\dfrac{8}{3}'),'signed tool: net -8/3, total 19/3');
await setv(p,'ab-c','a');await setv(p,'ab-w',false);ok((await ann(p,'ab-out')).includes('\\dfrac{4}{3}'),'between tool: 4/3');
await setv(p,'ab-w',true);ok((await ann(p,'ab-out')).includes('-\\dfrac{4}{3}')||(await txt(p,'ab-out')).includes('negative'),'between tool: wrong order flagged');
await setv(p,'dv-c','a');await setv(p,'dv-l',2);ok((await ann(p,'dv-out')).includes('\\dfrac{32}{5}'),'disc tool: 32/5');
await setv(p,'dv-c','c');await setv(p,'dv-l',4);ok((await ann(p,'dv-out')).includes('1792'),'washer tool caps the limit and gives 1792/15');
await setv(p,'dv-c','d');await setv(p,'dv-l',4);ok((await ann(p,'dv-out')).includes('8'),'y-axis tool: 8 pi');
await p.click('#dt-opts button:first-child');ok((await txt(p,'dt-score')).includes('/ 1'),'detective counts an attempt');
ok(p._errs.length===0,'no js errors after interacting: '+p._errs);
// ---- MCQ ----
await p.locator('#mcq .rw').first().locator('button, .opt, label').first().click().catch(()=>{});
// ---- hub ----
const h=await open('maths/index.html');
ok(h._errs.length===0,'hub loads without errors: '+h._errs);
ok(await h.evaluate(()=>CHAPTERS.filter(c=>c.built).length===8),'8 chapters built on the hub');
ok(await h.evaluate(()=>FORMULAS.filter(f=>f.ch==='in').length===6&&DEFS.filter(f=>f.ch==='in').length===6),'6 formulas and 6 definitions for integration');
ok(await h.evaluate(()=>{const c=CHAPTERS.find(x=>x.code==='in');return c.labs.length===8&&c.lomap.length===4&&c.secs.length===13&&c.secs.some(s=>s[0]==='volume');}),'chapter entry complete');
ok(await h.evaluate(()=>QBANK.in.length===16&&SQ.filter(s=>s.ch==='in').length===5),'16 MCQs and 5 SQs in the hub data');
ok(await h.evaluate(()=>FSEC.some(r=>r[0]==='in')&&DSEC.some(r=>r[0]==='in')),'formula and definition section rules present');
// ---- phone width ----
const m=await open('maths/integration.html',{width:390,height:800});
ok(await m.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),'no horizontal page scroll at 390px');
ok(m._errs.length===0,'no js errors at 390px');
await br.close();
console.log(`in_test: ${passes} passed, ${fails} failed`);process.exit(fails?1:0);
})();
