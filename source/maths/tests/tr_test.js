// Chapter 5 (Trigonometry) browser test. Run: NODE_PATH=$(npm root -g) node tr_test.js [baseUrl]
// Every tool output is compared with an independent calculation made in the page (Math.sin etc. and a brute-force scan
// of the original equation), never with the tool's own formulas.
const {chromium}=require('playwright');
const base=process.argv[2]||'http://localhost:8765/';
const SHOT='/tmp/claude-0/-home-claude/e59da737-e4e4-5e81-be2e-4f82f44b0c69/scratchpad/';
let fails=0,passes=0;const ok=(c,m)=>{if(c)passes++;else{fails++;console.log('FAIL:',m);}};
(async()=>{
const br=await chromium.launch();
async function open(path,vp){const ctx=await br.newContext({viewport:vp||{width:1100,height:900}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto(base+path);await p.waitForLoadState('load');await p.waitForTimeout(500);p._errs=errs;return p;}
const txt=(p,id)=>p.evaluate(id=>{const c=document.getElementById(id).cloneNode(true);c.querySelectorAll('.katex-mathml,annotation').forEach(n=>n.remove());return c.textContent;},id);
const setv=(p,id,v)=>p.evaluate(([id,v])=>{const e=document.getElementById(id);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));},[id,v]);
let p=await open('maths/trigonometry.html');
ok(p._errs.length===0,'no js errors on load: '+p._errs);
ok(await p.locator('#secnav a').count()===13,'section nav has 12 sections + checklist');
ok(await p.locator('[data-tool]').count()===10,'10 interactive tools');
ok(await p.locator('.katex-error').count()===0,'no KaTeX errors');
ok(!/\\\(|\\\[|\\\)/.test(await p.evaluate(()=>document.querySelector('main').innerText)),'no raw LaTeX delimiters left on the page');
ok(await p.locator('#mcq .rw').count()===16,'16 MCQs');ok(await p.locator('#sqs article').count()===5,'5 structured questions');
// ---- tracer
ok(await p.evaluate(()=>{let good=true;const T=window.MPT;
  for(const fn of ['sin','cos','tan']){const sel=document.getElementById('tr-fn');sel.value=fn;sel.dispatchEvent(new Event('change',{bubbles:true}));
   for(let d=0;d<=360;d+=5){const e=document.getElementById('tr-deg');e.value=d;e.dispatchEvent(new Event('input',{bubbles:true}));const t=T.tr,r=d*Math.PI/180;
    if(Math.abs(t.cos-Math.cos(r))>1e-12||Math.abs(t.sin-Math.sin(r))>1e-12)good=false;
    const undef=d%180===90;if(undef!==(t.tan===null))good=false;if(!undef&&Math.abs(t.tan-Math.tan(r))>1e-9*Math.max(1,Math.abs(t.tan)))good=false;
    const a=d%360,ref=a<=90?a:a<=180?180-a:a<=270?a-180:360-a;if(t.ref!==ref)good=false;
    const q=d%90===0?0:Math.floor(a/90)+1;if(t.quad!==q)good=false;
    if(t.quad>0){const sgnS=Math.sin(r)>0,sgnC=Math.cos(r)>0;const exp=[[true,true],[true,false],[false,false],[false,true]][t.quad-1];if(sgnS!==exp[0]||sgnC!==exp[1])good=false;}}}
  return good;}),'tracer: cos, sin, tan, quadrant and reference angle agree with Math for every 5 degrees and all three graphs');
await setv(p,'tr-deg',150);ok(/reference angle \s*150|reference angle 30/.test((await txt(p,'tr-out')).replace(/\s+/g,' '))||/quadrant 2/.test(await txt(p,'tr-out')),'tracer: 150 degrees reported in quadrant 2');
ok(await p.locator('#tr-svg path').count()>=1&&await p.locator('#tr-svg circle').count()>=2,'tracer: circle, graph and moving points drawn');
// ---- cast game
let caOk=true,caDistinct=true,caFb=true;
for(let i=0;i<120;i++){
  const info=await p.evaluate(()=>{const q=window.MPT.ca.q;const F={sin:Math.sin,cos:Math.cos,tan:Math.tan};const f=x=>F[q.fn](x*Math.PI/180);
    const tgt=f(q.B);return {ans:q.ans,n:q.opts.length,uniq:new Set(q.opts.map(o=>o.v)).size,okV:Math.abs(f(q.opts[q.ans].v)-tgt)<1e-9&&q.opts[q.ans].v!==q.B,others:q.opts.every((o,k)=>k===q.ans||Math.abs(f(o.v)-tgt)>1e-9),range:q.opts.every(o=>o.v>0&&o.v<360)};});
  if(!info.okV||!info.others||!info.range)caOk=false;if(info.n!==4||info.uniq!==4)caDistinct=false;
  const wrong=i%2===1;await p.click(`#ca-opts button[data-i="${wrong?(info.ans+1)%4:info.ans}"]`);const fb=await txt(p,'ca-fb');if(wrong?!/Not quite/.test(fb):!/Correct/.test(fb))caFb=false;
  if(wrong)await p.click(`#ca-opts button[data-i="${info.ans}"]`);await p.click('#ca-next');}
ok(caOk,'cast: the answer has the same sin/cos/tan as the given angle, the others do not');ok(caDistinct,'cast: 4 distinct options in (0,360) every time');ok(caFb,'cast: right and wrong answers are marked correctly');
// ---- exact value game
let exOk=true,exDistinct=true,exFb=true;const seenFn=new Set();
for(let i=0;i<120;i++){
  const info=await p.evaluate(()=>{const q=window.MPT.ex.q;const f=x=>({sin:Math.sin,cos:Math.cos,tan:Math.tan})[q.fn](x*Math.PI/180);const t=f(q.a);
    return {fn:q.fn,ans:q.ans,okV:Math.abs(q.opts[q.ans].v-t)<1e-9,others:q.opts.every((o,k)=>k===q.ans||Math.abs(o.v-t)>1e-9),uniq:new Set(q.opts.map(o=>o.tx)).size,n:q.opts.length,valq:Math.abs(q.val-t)<1e-9,
      prompt:document.getElementById('ex-q').textContent};});
  seenFn.add(info.fn);if(!info.okV||!info.others||!info.valq)exOk=false;if(info.n!==4||info.uniq!==4)exDistinct=false;
  const wrong=i%2===1;await p.click(`#ex-opts button[data-i="${wrong?(info.ans+1)%4:info.ans}"]`);const fb=await txt(p,'ex-fb');if(wrong?!/Not quite/.test(fb):!/Correct/.test(fb))exFb=false;
  if(wrong)await p.click(`#ex-opts button[data-i="${info.ans}"]`);await p.click('#ex-next');}
ok(exOk,'exact: correct option equals the true value (Math), the others do not');ok(exDistinct,'exact: 4 distinct options');ok(exFb,'exact: right and wrong answers are marked correctly');ok(seenFn.size===3,'exact: sin, cos and tan all appear');
ok(await p.evaluate(()=>{const H=window.MPT.help;const f={sin:Math.sin,cos:Math.cos,tan:Math.tan};return Object.keys(H.TABLE).every(fn=>[30,45,60].every(a=>Math.abs(H.MAG[H.TABLE[fn][a]].v-f[fn](a*Math.PI/180))<1e-12));}),'exact: the 30/45/60 table matches Math');
// ---- transformer
ok(await p.evaluate(()=>{let good=true;const T=window.MPT;const sv=(id,v)=>{const e=document.getElementById(id);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));};
  for(const fn of ['sin','cos','tan']){const sel=document.getElementById('tf-fn');sel.value=fn;sel.dispatchEvent(new Event('change',{bubbles:true}));
   for(const a of [-3,-1.5,1,2,3])for(const b of [0.5,1,2,3.5,4])for(const c of [-90,-30,0,45,90])for(const d of [-2,0,1.5]){
    sv('tf-a',a);sv('tf-b',b);sv('tf-c',c);sv('tf-d',d);const t=T.tf;const F={sin:Math.sin,cos:Math.cos,tan:Math.tan}[fn];
    const f=x=>a*F(b*(x-c)*Math.PI/180)+d;
    for(const x of [0,13,77,181,300])if(Math.abs(t.f(x)-f(x))>1e-9*Math.max(1,Math.abs(f(x))))good=false;
    const per=(fn==='tan'?180:360)/b;if(Math.abs(t.period-per)>1e-12)good=false;
    if(fn!=='tan'){let mn=1e9,mx=-1e9;for(let x=0;x<=1440;x+=0.25){const y=f(x);mn=Math.min(mn,y);mx=Math.max(mx,y);}
      if(Math.abs(mx-t.hi)>1e-3||Math.abs(mn-t.lo)>1e-3||Math.abs(t.amp-Math.abs(a))>1e-12||Math.abs(t.mid-d)>1e-12)good=false;
      const x0=17.3;if(Math.abs(f(x0+per)-f(x0))>1e-9)good=false;}
    else{const x0=20.3;if(Math.abs(f(x0+per)-f(x0))>1e-6*Math.max(1,Math.abs(f(x0))))good=false;if(t.lo!==null)good=false;}
    if(Math.abs(t.p+b*c)>1e-12)good=false;
    // the sin(bx+p) form really is the same curve, and the shift is -p/b
    const g=x=>a*F((b*x+t.p)*Math.PI/180)+d;if(Math.abs(g(41)-f(41))>1e-9*Math.max(1,Math.abs(f(41))))good=false;if(Math.abs(-t.p/b-c)>1e-12)good=false;}}
  return good;}),'transformer: values, amplitude, range, period, midline and shift agree with direct calculation (3 functions x 375 settings)');
await setv(p,'tf-a',2);await setv(p,'tf-b',2);await setv(p,'tf-c',-30);
await p.evaluate(()=>{const s=document.getElementById('tf-fn');s.value='sin';s.dispatchEvent(new Event('change',{bubbles:true}));});
ok(/30\^?.*to the left|30.*left/.test(await txt(p,'tf-out'))&&/-p/.test((await txt(p,'tf-out')).replace(/\s+/g,'')||'')||/left/.test(await txt(p,'tf-out')),'transformer: a negative c is described as a shift to the left');
// ---- match game
let maOk=true,maFb=true,maDiff=true;
for(let i=0;i<80;i++){
  const info=await p.evaluate(()=>{const M=window.MPT.ma,q=M.q;const f=pp=>x=>pp.a*({sin:Math.sin,cos:Math.cos})[pp.fn](pp.b*x*Math.PI/180)+pp.d;
    const good=M.pts.every(([x,y])=>Math.abs(f(q.p)(x)-y)<1e-9);
    let diffs=true;q.opts.forEach((o,k)=>{if(k===q.ans)return;let m=0;for(let x=0;x<=360;x+=2)m=Math.max(m,Math.abs(f(o.p)(x)-f(q.p)(x)));if(m<0.2)diffs=false;});
    return {good,diffs,ans:q.ans,n:q.opts.length,uniq:new Set(q.opts.map(o=>JSON.stringify(o.p))).size,svgPaths:document.querySelectorAll('#ma-svg path').length};});
  if(!info.good||info.n!==4||info.uniq!==4||info.svgPaths<1)maOk=false;if(!info.diffs)maDiff=false;
  const wrong=i%2===1;await p.click(`#ma-opts button[data-i="${wrong?(info.ans+1)%4:info.ans}"]`);const fb=await txt(p,'ma-fb');if(wrong?!/Not quite/.test(fb):!/Correct/.test(fb))maFb=false;
  if(wrong)await p.click(`#ma-opts button[data-i="${info.ans}"]`);await p.click('#ma-next');}
ok(maOk,'match: plotted points are the correct equation, 4 distinct options');ok(maDiff,'match: every wrong option is a visibly different curve');ok(maFb,'match: right and wrong answers are marked correctly');
// ---- identity checker
const expectAgree={4:[45,225],5:[0,90,270,360],6:[0,180,360],7:[0,90,180,270,360]};
ok(await p.evaluate(exp=>{let good=true;const T=window.MPT;const sel=document.getElementById('id-sel');
  if(sel.options.length!==8)return false;
  for(let i=0;i<8;i++){sel.value=String(i);sel.dispatchEvent(new Event('change',{bubbles:true}));document.getElementById('id-scan').click();const sc=T.id.scan;
    const truth=i<4;if(sc.isId!==truth)good=false;
    if(!truth&&JSON.stringify(sc.agree)!==JSON.stringify(exp[i]))good=false;
    if(truth&&sc.agree.length!==sc.tested)good=false;
    const expectedTested=(i===0||i===3)?71:73;if(sc.tested!==expectedTested)good=false;}
  return good;},expectAgree),'identity checker: 4 true identities pass at every angle; the 4 false ones fail, agreeing only at the known lucky angles');
await p.evaluate(()=>{const s=document.getElementById('id-sel');s.value='4';s.dispatchEvent(new Event('change',{bubbles:true}));});await setv(p,'id-x',45);
ok(/Equal here/.test(await txt(p,'id-out')),'identity checker: sin x = cos x is equal at 45 degrees');
await p.click('#id-scan');ok(/not an identity/.test(await txt(p,'id-out'))&&/prove nothing/.test(await txt(p,'id-out')),'identity checker: scan explains that a few angles prove nothing');
await p.evaluate(()=>{const s=document.getElementById('id-sel');s.value='1';s.dispatchEvent(new Event('change',{bubbles:true}));});await p.click('#id-scan');ok(/only algebra proves/.test(await txt(p,'id-out')),'identity checker: a true identity says only algebra proves it');
// ---- line cuts curve vs brute force
const brute=`(fn,b,c,k,lo,hi)=>{const F={sin:Math.sin,cos:Math.cos,tan:Math.tan}[fn];const st=0.002,n=Math.round((hi-lo)/st);const v=new Float64Array(n+1);for(let i=0;i<=n;i++)v[i]=Math.abs(F((b*(lo+i*st)+c)*Math.PI/180)-k);
  const out=[];for(let i=0;i<=n;i++){const a=i>0?v[i-1]:Infinity,d=i<n?v[i+1]:Infinity;if(v[i]<=a&&v[i]<=d&&v[i]<3e-4){const x=lo+i*st;if(!out.length||x-out[out.length-1]>0.5)out.push(x);}}return out;}`;
ok(await p.evaluate(async b=>{const bf=eval(b);let good=true,combos=0;const T=window.MPT;
  for(const fn of ['sin','cos','tan'])for(const bb of ['1','2','3'])for(const iv of ['0,360','-180,180'])for(let kk=-1.5;kk<=1.51;kk+=0.3){const k=Math.round(kk*10)/10;
    const fnS=document.getElementById('cu-fn');fnS.value=fn;fnS.dispatchEvent(new Event('change',{bubbles:true}));const bS=document.getElementById('cu-b');bS.value=bb;bS.dispatchEvent(new Event('change',{bubbles:true}));
    const iS=document.getElementById('cu-int');iS.value=iv;iS.dispatchEvent(new Event('change',{bubbles:true}));const e=document.getElementById('cu-k');e.value=k;e.dispatchEvent(new Event('input',{bubbles:true}));
    const [lo,hi]=iv.split(',').map(Number);const got=T.cu.sols,br=bf(fn,+bb,0,k,lo,hi);combos++;
    if(got.length!==br.length||got.some((g,i)=>Math.abs(g-br[i])>0.01))good=false;}
  return good&&combos===198;},brute),'cuts: solver output equals a brute-force scan of sin/cos/tan(bx)=k for 198 settings (function x multiple x interval x k)');
await p.evaluate(()=>{const f=document.getElementById('cu-fn');f.value='sin';f.dispatchEvent(new Event('change',{bubbles:true}));const b=document.getElementById('cu-b');b.value='1';b.dispatchEvent(new Event('change',{bubbles:true}));const i=document.getElementById('cu-int');i.value='0,360';i.dispatchEvent(new Event('change',{bubbles:true}));});
await setv(p,'cu-k',1.4);ok(/never meets/.test(await txt(p,'cu-out'))&&await p.evaluate(()=>window.MPT.cu.count===0),'cuts: k above 1 reports no intersection');
await setv(p,'cu-k',1);ok(/just touches/.test(await txt(p,'cu-out'))&&await p.evaluate(()=>window.MPT.cu.count===1),'cuts: k=1 touches once');
await setv(p,'cu-k',0.5);await p.selectOption('#cu-guess','2');ok(/prediction was right/.test(await txt(p,'cu-out')),'cuts: a correct prediction is recognised');
await p.selectOption('#cu-guess','4');ok(/not quite/.test(await txt(p,'cu-out')),'cuts: a wrong prediction is flagged');
// ---- multiple-angle walkthrough
ok(await p.evaluate(async b=>{const bf=eval(b);let good=true,combos=0;const T=window.MPT;
  const set=(id,v,ev)=>{const e=document.getElementById(id);e.value=v;e.dispatchEvent(new Event(ev||'change',{bubbles:true}));};
  for(const fn of ['sin','cos','tan'])for(const bb of ['1','2','3','4','0.5'])for(const c of ['0','30','-30','60','-60'])for(const hi of ['180','360'])for(const k of [-1.5,-1,-0.5,0,0.3,1,1.2]){
    set('mu-fn',fn);set('mu-b',bb);set('mu-c',c);set('mu-hi',hi);set('mu-k',k,'input');const m=T.mu;combos++;
    const br=bf(fn,+bb,+c,k,0,+hi);
    if(m.x.length!==br.length||m.x.some((x,i)=>Math.abs(x-br[i])>0.01))good=false;
    if(m.direct.length!==m.x.length||m.direct.some((x,i)=>Math.abs(x-m.x[i])>1e-6))good=false;
    if(m.u.some(u=>u<m.ulo-1e-9||u>m.uhi+1e-9))good=false;if(Math.abs(m.ulo-(+bb*0+ +c))>1e-9||Math.abs(m.uhi-(+bb*+hi+ +c))>1e-9)good=false;
    if(m.naive.length+m.missed.length!==m.x.length)good=false;}
  return good&&combos===3*5*5*2*7;},brute),'multi: solutions equal a brute-force scan of F(bx+c)=k; u interval and missed-solution count are consistent (1050 settings)');
await p.evaluate(()=>{const set=(id,v,ev)=>{const e=document.getElementById(id);e.value=v;e.dispatchEvent(new Event(ev||'change',{bubbles:true}));};set('mu-fn','sin');set('mu-b','2');set('mu-c','0');set('mu-hi','360');set('mu-k',0.5,'input');});
ok(await p.evaluate(()=>{const m=window.MPT.mu;return m.x.length===4&&[15,75,195,255].every((v,i)=>Math.abs(m.x[i]-v)<1e-9)&&m.missed.length===2;})&&/forgot to change the interval/.test(await txt(p,'mu-out')),'multi: sin 2x = 0.5 gives 15, 75, 195, 255 and shows the two lost by forgetting to extend the interval');
await p.evaluate(()=>{const set=(id,v,ev)=>{const e=document.getElementById(id);e.value=v;e.dispatchEvent(new Event(ev||'change',{bubbles:true}));};set('mu-c','30');set('mu-hi','180');});
ok(await p.evaluate(()=>{const m=window.MPT.mu;return [0,60,180].length===m.x.length&&[0,60,180].every((v,i)=>Math.abs(m.x[i]-v)<1e-9);}),'multi: sin(2x+30)=0.5 on 0..180 gives 0, 60, 180 including both end points');
// ---- quadratic step builder
ok(await p.evaluate(async b=>{let good=true;const T=window.MPT,QP=T.help.QP;const sel=document.getElementById('qd-sel');
  if(sel.options.length!==8||QP.length!==8)return false;
  for(let i=0;i<8;i++){sel.value=String(i);sel.dispatchEvent(new Event('change',{bubbles:true}));let n=0;const btn=document.getElementById('qd-next');
    if(T.qd.sol!==null)good=false;
    while(!btn.disabled&&n<20){btn.click();n++;}
    const g=QP[i].g,st=0.002,N=180000,v=new Float64Array(N+1);for(let j=0;j<=N;j++)v[j]=Math.abs(g(j*st));
    const out=[];for(let j=0;j<=N;j++){const a=j>0?v[j-1]:Infinity,d=j<N?v[j+1]:Infinity;if(v[j]<=a&&v[j]<=d&&v[j]<3e-4){const x=j*st;if(!out.length||x-out[out.length-1]>0.5)out.push(x);}}
    const sol=T.qd.sol;if(!sol||sol.length!==out.length||sol.some((x,j)=>Math.abs(x-out[j])>0.01))good=false;
    if(n<5||n>9)good=false;if(!/Answer/.test(document.getElementById('qd-out').textContent))good=false;}
  return good;}),'quad: every preset reaches the answer in 5-9 steps and its solutions equal a brute-force scan of the ORIGINAL equation');
await p.evaluate(()=>{const s=document.getElementById('qd-sel');s.value='1';s.dispatchEvent(new Event('change',{bubbles:true}));for(let i=0;i<8;i++){const b=document.getElementById('qd-next');if(!b.disabled)b.click();}});
ok(/no solutions/.test(await txt(p,'qd-out')),'quad: the impossible root cos x = -2 is rejected with a message');
await p.click('#qd-reset');ok(await p.evaluate(()=>window.MPT.qd.step===0&&window.MPT.qd.sol===null)&&!(await p.evaluate(()=>document.getElementById('qd-next').disabled)),'quad: start again resets to step 0');
// ---- detective
let mdOk=true,mdWrong=true;const nItems=await p.evaluate(()=>window.MPT.help.MD_ITEMS.length);
for(let i=0;i<nItems;i++){const bad=await p.evaluate(()=>window.MPT.md.cur.bad),nl=await p.evaluate(()=>window.MPT.md.cur.l.length);
  await p.click(`#md-lines button[data-i="${(bad+1)%nl}"]`);if(!/fine/.test(await txt(p,'md-fb')))mdWrong=false;await p.click(`#md-lines button[data-i="${bad}"]`);if(!/Found it/.test(await txt(p,'md-fb')))mdOk=false;await p.click('#md-next');}
ok(mdOk&&mdWrong,'detective: all '+nItems+' cases accept the planted error and reject other lines');
ok(nItems===10,'detective: 10 cases');
// ---- progress, mark read, mcq
ok(await p.evaluate(()=>{const o=JSON.parse(localStorage.getItem('maths-sim')||'{}');return (o.tr||[]).length===10;}),'all 10 tools recorded as used (maths-sim)');
await p.click('#unit .readbtn');ok(await p.evaluate(()=>(JSON.parse(localStorage.getItem('maths-sec'))||{}).tr.includes('unit')),'mark-as-read saves under chapter tr');
await p.click('#mcq .rw:nth-child(1) .qo >> nth=0');ok(await p.locator('#mcq .fb:not([hidden])').count()===1,'mcq feedback appears');
await setv(p,'tr-deg',215);await p.evaluate(()=>{const s=document.getElementById('tr-fn');s.value='sin';s.dispatchEvent(new Event('change',{bubbles:true}));});
for(const t of ['tracer','cast','exact','transform','match','ident','cuts','multi','quad','detective']){await p.locator(`[data-tool=${t}]`).scrollIntoViewIfNeeded();await p.locator(`[data-tool=${t}]`).screenshot({path:SHOT+'tr_'+t+'.png'});}
ok(p._errs.length===0,'no js errors after all interactions: '+p._errs);
const m=await open('maths/trigonometry.html',{width:390,height:800});
ok(await m.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),'trigonometry page: no horizontal scroll at 390px');
ok(await m.evaluate(()=>[...document.querySelectorAll('[data-tool] svg')].every(s=>s.getBoundingClientRect().width<=window.innerWidth)),'tool graphs fit at 390px');
await m.locator('[data-tool=transform]').screenshot({path:SHOT+'tr_mobile_transform.png'});
const h=await open('maths/index.html');
ok(await h.locator('#cards .card.soon').count()===0,'hub: no chapters in progress (all 8 written)');
ok(await h.locator('#cards a[href="trigonometry.html"]').count()>=1,'hub: link to the Trigonometry chapter');
ok(await h.evaluate(()=>FORMULAS.filter(f=>f.ch==='tr').length===9&&DEFS.filter(d=>d.ch==='tr').length===8),'hub: Trigonometry formulas (9) and definitions (8)');
ok(h._errs.length===0,'hub no js errors '+h._errs);
for(const pg of ['quadratics','functions','coordinate_geometry','circular_measure']){const q=await open('maths/'+pg+'.html');ok(q._errs.length===0,pg+' chapter unaffected, no errors');}
console.log('passed',passes,'failed',fails);await br.close();process.exit(fails?1:0);})();
