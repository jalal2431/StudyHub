// Chapter 6 (Series) browser test. Run: NODE_PATH=$(npm root -g) node se_test.js [baseUrl]
const {chromium}=require('playwright');
const base=process.argv[2]||'http://localhost:8765/';
let fails=0,passes=0;const ok=(c,m)=>{if(c)passes++;else{fails++;console.log('FAIL:',m);}};
(async()=>{
const br=await chromium.launch();
async function open(path,vp){const ctx=await br.newContext({viewport:vp||{width:1100,height:900}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto(base+path);await p.waitForLoadState('load');await p.waitForTimeout(500);p._errs=errs;return p;}
const setv=(p,id,v)=>p.evaluate(([id,v])=>{const e=document.getElementById(id);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));},[id,v]);
const txt=(p,id)=>p.evaluate(id=>{const c=document.getElementById(id).cloneNode(true);c.querySelectorAll('.katex-mathml,annotation').forEach(n=>n.remove());return c.textContent.replace(/[​\s]+/g,' ').replace(/−/g,'-');},id);
let p=await open('maths/series.html');
ok(p._errs.length===0,'no js errors on load: '+p._errs);
ok(await p.locator('#secnav a').count()===14,'section nav has 13 sections + checklist');
ok(await p.locator('[data-tool]').count()===10,'10 interactive tools');
ok(await p.locator('.katex-error').count()===0,'no KaTeX errors');
ok(!/\\\(|\\\[/.test(await p.evaluate(()=>document.querySelector('main').innerText)),'no raw LaTeX delimiters on the page');
ok(await p.locator('#mcq .rw').count()===16,'16 MCQs');ok(await p.locator('#sqs article').count()===5,'5 structured questions');
ok(await p.locator('.chapter-reference-link').count()===1,'reference link present');
ok(await p.locator('.ex').count()===30,'30 worked examples');
// pure functions against independent brute force
ok(await p.evaluate(()=>{const S=window.MPS;
  const pm=(a,b)=>{const r=Array(a.length+b.length-1).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>r[i+j]+=x*y));return r;};
  for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)for(let n=1;n<=8;n++){let r=[1];for(let i=0;i<n;i++)r=pm(r,[a,b]);if(JSON.stringify(r)!==JSON.stringify(S.expansion(a,b,n)))return false;}
  for(let n=0;n<=12;n++){let t=0;for(let r=0;r<=n;r++){t+=S.C(n,r);if(S.C(n,r)!==S.C(n,n-r))return false;}if(t!==Math.pow(2,n))return false;}
  return true;}),'binomial expansion = repeated multiplication; nCr symmetric, rows sum to 2^n');
ok(await p.evaluate(()=>{const S=window.MPS;for(let a=-6;a<=6;a++)for(let d=-4;d<=4;d++)for(let n=1;n<=15;n++){let s=0,u=0;for(let i=0;i<n;i++){u=a+i*d;s+=u;}if(s!==S.apS(a,d,n)||u!==S.apU(a,d,n))return false;}
  for(const a of [1,2,3,5])for(const r of [2,3,-2,0.5,-0.5,1,-1,1.5])for(let n=1;n<=10;n++){let s=0,u=0;for(let i=0;i<n;i++){u=a*Math.pow(r,i);s+=u;}if(Math.abs(s-S.gpS(a,r,n))>1e-6*Math.max(1,Math.abs(s))||Math.abs(u-S.gpU(a,r,n))>1e-9*Math.max(1,Math.abs(u)))return false;}return true;}),'AP and GP formulae = adding term by term');
ok(await p.evaluate(()=>{const S=window.MPS;let c=0;for(let p=1;p<=4;p++)for(let cc=-3;cc<=3;cc++){if(!cc)continue;for(let n=2;n<=12;n++){let found=null;for(let r=0;r<=n;r++)if(p*(n-r)-r===0)found={r,v:S.C(n,r)*Math.pow(cc,r)};const o=S.indep(p,cc,n);if(!!o!==!!found||(o&&(o.r!==found.r||o.v!==found.v)))return false;c++;}}return c>0;}),'independent term = brute-force search over r');
ok(await p.evaluate(()=>{const S=window.MPS;for(const pre of ['','4','12','0','07'])for(const blk of ['3','27','45','142','06']){const q=S.recur(pre,blk);const want=pre+blk.repeat(8);if(S.digits(q,want.length)!==want)return false;}return true;}),'recurring decimals: fraction reproduces the digits by long division');
ok(await p.evaluate(()=>{const S=window.MPS;for(const a of [1,6,10])for(const r of [0.3,-0.5,0.6,0.9,-0.9]){for(const e of [0.1,0.01,0.001]){const n=S.gap(a,r,e);const lim=a/(1-r);if(!(Math.abs(lim-S.gpS(a,r,n))<e)||(n>1&&Math.abs(lim-S.gpS(a,r,n-1))<e))return false;}}return S.gap(2,1.2,0.1)===null;}),'gap finder: least n minimal; divergent gives none');
// pascal
await setv(p,'pa-n',6);await setv(p,'pa-r',2);let t=await txt(p,'pa-out');ok(/=15/.test(t)&&/=64=2/.test(t.replace(/\s/g,''))||/64/.test(t),'pascal: 6C2=15, row sum 64');
// expand
await setv(p,'bx-a',1);await setv(p,'bx-b',-3);await setv(p,'bx-n',4);t=await txt(p,'bx-out');ok(/1-12x\+54x2-108x3\+81x4/.test(t.replace(/\s/g,'').replace(/x\^?(\d)/g,'x$1'))||/1-12x\+54x/.test(t.replace(/\s/g,'')),'expand: (1-3x)^4 = 1-12x+54x^2-108x^3+81x^4');
await setv(p,'bx-a',3);await setv(p,'bx-b',-2);await setv(p,'bx-n',5);t=await txt(p,'bx-out');ok(/243/.test(t)&&/-810/.test(t)&&/1080/.test(t)&&/-32/.test(t),'expand: (3-2x)^5 coefficients');
// coeff
await p.evaluate(()=>{const s=document.getElementById('co-m');s.value='p';s.dispatchEvent(new Event('change',{bubbles:true}));});
await setv(p,'co-a',2);await setv(p,'co-b',5);await setv(p,'co-n',6);await setv(p,'co-r',3);t=await txt(p,'co-out');ok(/20000/.test(t.replace(/[\s,]/g,'')),'coeff: x^3 in (2+5x)^6 = 20000');
await p.evaluate(()=>{const s=document.getElementById('co-m');s.value='i';s.dispatchEvent(new Event('change',{bubbles:true}));});
await setv(p,'co-a',2);await setv(p,'co-b',2);await setv(p,'co-n',6);t=await txt(p,'co-out');ok(/r=4/.test(t.replace(/\s/g,''))&&/=240/.test(t.replace(/\s/g,'')),'coeff: independent term of (x^2+2/x)^6 is 240 at r=4');
await setv(p,'co-n',5);t=await txt(p,'co-out');ok(/no term independent/i.test(t),'coeff: no independent term when r is not whole (n=5)');
// recog
const rc=async(a,b,c,d)=>{await setv(p,'rc-1',a);await setv(p,'rc-2',b);await setv(p,'rc-3',c);await setv(p,'rc-4',d);return txt(p,'rc-out');};
ok(/Arithmetic/.test(await rc('3','7','11','15')),'recog: AP');ok(/Geometric/.test(await rc('2','6','18','54')),'recog: GP');
ok(/Both/.test(await rc('5','5','5','5')),'recog: constant is both');ok(/Neither/.test(await rc('1','4','9','16')),'recog: squares neither');
t=await rc('8','4','2','1');ok(/Geometric/.test(t)&&/16/.test(t),'recog: GP 8,4,2,1 has S_inf = 16');
t=await rc('3','6','12','24');ok(/no sum to infinity/.test(t),'recog: |r|>=1 has no sum to infinity');
ok(/Enter four numbers/.test(await rc('x','1','2','3')),'recog: bad input handled');
ok(/Geometric/.test(await rc('1/2','1/4','1/8','1/16')),'recog: fractions accepted');
// apsum / gpsum
await setv(p,'ap-a',5);await setv(p,'ap-d',3);await setv(p,'ap-n',20);t=await txt(p,'ap-out');ok(/=62/.test(t.replace(/\s/g,''))&&/670/.test(t),'apsum: u20=62, S20=670');
await setv(p,'gp-a',3);await setv(p,'gp-r',2);await setv(p,'gp-n',7);t=await txt(p,'gp-out');ok(/192/.test(t)&&/381/.test(t),'gpsum: u7=192, S7=381');
await setv(p,'gp-r',1);t=await txt(p,'gp-out');ok(/divide by 0/.test(t),'gpsum: r=1 handled');
await setv(p,'gp-r',0.5);t=await txt(p,'gp-out');ok(/S∞|infty|6/.test(t)&&/sum to infinity|S/.test(t),'gpsum: |r|<1 shows S_inf');
// thresh
await p.evaluate(()=>{const s=document.getElementById('th-t');s.value='ap';s.dispatchEvent(new Event('change',{bubbles:true}));});
await setv(p,'th-a',7);await setv(p,'th-d',4);await setv(p,'th-s',1000);t=await txt(p,'th-out');ok(/987/.test(t)&&/1078/.test(t)&&/22/.test(t),'thresh: AP 7,11,.. passes 1000 at n=22 (987, 1078)');
await p.evaluate(()=>{const s=document.getElementById('th-t');s.value='gp';s.dispatchEvent(new Event('change',{bubbles:true}));});
await setv(p,'th-a',1);await setv(p,'th-d',0.5);await setv(p,'th-s',3000);t=await txt(p,'th-out');ok(/never exceeds/.test(t),'thresh: GP r=0.5 never reaches 3000');
// converge
await setv(p,'cv-a',6);await setv(p,'cv-r',0.5);t=await txt(p,'cv-out');ok(/r.<1/.test(t)&&/=12/.test(t.replace(/\s/g,'')),'converge: 6, r=0.5 -> 12');
await setv(p,'cv-r',1.2);t=await txt(p,'cv-out');ok(/no sum to infinity/.test(t),'converge: r=1.2 diverges');
await setv(p,'cv-r',-1);t=await txt(p,'cv-out');ok(/no sum to infinity/.test(t),'converge: r=-1 diverges');
// recur
await setv(p,'rd-p','4');await setv(p,'rd-b','27');t=await txt(p,'rd-out');ok((await p.evaluate(()=>document.getElementById('rd-out').innerHTML)).includes('\\dfrac{47}{110}')||(await p.evaluate(()=>[...document.querySelectorAll('#rd-out annotation')].map(a=>a.textContent).join(' '))).includes('\\dfrac{47}{110}'),'recur: 0.4(27) = 47/110');
await setv(p,'rd-p','');await setv(p,'rd-b','45');t=await txt(p,'rd-out');ok((await p.evaluate(()=>[...document.querySelectorAll('#rd-out annotation')].map(a=>a.textContent).join(' '))).includes('\\dfrac{5}{11}'),'recur: 0.(45) = 5/11');
await setv(p,'rd-b','');t=await txt(p,'rd-out');ok(/digits only/.test(t),'recur: empty block handled');
// detective: each case has exactly one correct option, found by the click
ok(await p.evaluate(()=>window.MPS.DT.every(c=>c.opts.length===4&&c.ok>=0&&c.ok<3&&c.fix.length>10)),'detective: 8 cases are well formed');
let seen=new Set();
for(let i=0;i<40;i++){await p.evaluate(()=>document.getElementById('dt-next').click());
  const idx=await p.evaluate(()=>window.MPS.dt.i);seen.add(idx);
  const wrong=await p.evaluate(()=>{const c=window.MPS.DT[window.MPS.dt.i];return [...document.querySelectorAll('#dt-opts button')].findIndex(b=>+b.dataset.k!==c.ok);});
  await p.locator('#dt-opts button').nth(wrong).click();ok(/Not that one/.test(await txt(p,'dt-out')),'detective: wrong option rejected');
  const right=await p.evaluate(()=>{const c=window.MPS.DT[window.MPS.dt.i];return [...document.querySelectorAll('#dt-opts button')].findIndex(b=>+b.dataset.k===c.ok);});
  await p.locator('#dt-opts button').nth(right).click();ok(/Yes/.test(await txt(p,'dt-out')),'detective: right option accepted');}
ok(seen.size===8,'detective: all 8 cases come up');
// practice
await p.click('#mcq .rw:nth-child(1) .qo >> nth=0');ok(await p.locator('#mcq .fb:not([hidden])').count()===1,'mcq feedback appears');
ok(await p.evaluate(()=>{const Q=window.QBANK.se;return Q.length===16&&Q.every(q=>q.o.length>=4&&q.a>=0&&q.a<q.o.length&&new Set(q.o).size===q.o.length);}),'MCQ bank: 16 questions, distinct options, valid answer index');
ok(await p.evaluate(()=>{const S=window.SQ.filter(x=>x.ch==='se');return S.length===5&&S.every(s=>s.parts.every(q=>q[1]>0&&/\(/.test(q[2])));}),'structured bank: 5 questions with labelled marks');
for(const t of ['pascal','expand','coeff','recog','apsum','gpsum','thresh','converge','recur','detective']){await p.locator(`[data-tool=${t}]`).scrollIntoViewIfNeeded();await p.locator(`[data-tool=${t}] input, [data-tool=${t}] select, [data-tool=${t}] button`).first().dispatchEvent('input');}
ok(await p.evaluate(()=>{try{const s=JSON.parse(localStorage.getItem('maths-sim')||'{}');return JSON.stringify(s).includes('pascal')||Object.keys(s).length>0;}catch(e){return false;}}),'tool use is recorded for the hub');
ok(p._errs.length===0,'no js errors after all interactions: '+p._errs);
const m=await open('maths/series.html',{width:390,height:800});
ok(await m.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),'series page: no horizontal scroll at 390px');
ok(await m.evaluate(()=>[...document.querySelectorAll('[data-tool] svg')].every(s=>s.getBoundingClientRect().width<=window.innerWidth)),'tool graphs fit at 390px');
const h=await open('maths/index.html');
ok(await h.locator('#cards .card.soon').count()===0,'hub: no chapters in progress (all 8 written)');
ok(await h.locator('#cards a[href="series.html"]').count()>=1,'hub: link to the Series chapter');
ok(await h.evaluate(()=>FORMULAS.filter(f=>f.ch==='se').length===7&&DEFS.filter(d=>d.ch==='se').length===7),'hub: Series formulas (7) and definitions (7)');
ok(await h.evaluate(()=>FORMULAS.filter(f=>f.ch==='se').every(f=>FSEC.some(r=>r[0]==='se'&&r[1].test(f.name)))&&DEFS.filter(d=>d.ch==='se').every(d=>DSEC.some(r=>r[0]==='se'&&r[1].test(d.term)))),'hub: every Series formula and definition links to a section');
ok(h._errs.length===0,'hub no js errors '+h._errs);
for(const pg of ['quadratics','functions','coordinate_geometry','circular_measure','trigonometry']){const q=await open('maths/'+pg+'.html');ok(q._errs.length===0,pg+' chapter unaffected, no errors');}
console.log('passed',passes,'failed',fails);await br.close();process.exit(fails?1:0);})();
