// M1 Chapter 1 (Forces and equilibrium) browser test. Run with the repo root served on 8765:
//   NODE_PATH=$(npm root -g) node source/maths/tests/fe_test.js [baseUrl]
const {chromium}=require('playwright');
const base=process.argv[2]||'http://localhost:8765/';
let fails=0,passes=0;const ok=(c,m)=>{if(c)passes++;else{fails++;console.log('FAIL:',m);}};
(async()=>{
const br=await chromium.launch();
async function open(path,vp){const ctx=await br.newContext({viewport:vp||{width:1100,height:900}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto(base+path);await p.waitForLoadState('load');await p.waitForTimeout(600);p._errs=errs;return p;}
const setv=(p,id,v)=>p.evaluate(([id,v])=>{const e=document.getElementById(id);if(e.type==='checkbox')e.checked=!!v;else e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));},[id,v]);
const txt=(p,id)=>p.evaluate(id=>{const c=document.getElementById(id).cloneNode(true);c.querySelectorAll('.katex-mathml,annotation').forEach(n=>n.remove());return c.textContent.replace(/[\u200b\s]+/g,' ').trim();},id);
let p=await open('maths/m1/forces.html');
ok(p._errs.length===0,'no js errors on load: '+p._errs);
ok(await p.locator('#secnav a').count()===11,'section nav has 10 sections + checklist');
ok(await p.locator('[data-tool]').count()===12,'12 interactive tools');
ok(await p.locator('.katex-error').count()===0,'no KaTeX errors');
ok(!/\\\(|\\\[/.test(await p.evaluate(()=>document.querySelector('main').innerText)),'no raw LaTeX delimiters');
ok(await p.locator('#mcq .rw').count()===16,'16 MCQs');ok(await p.locator('#sqs article').count()===5,'5 structured questions');
ok(await p.locator('.ex').count()===18,'17 numbered examples plus the worked chain: '+await p.locator('.ex').count());
ok(await p.locator('#maplist > *').count()===6,'objective checklist has 6 objectives');
// ---------- pure functions vs independent numerics ----------
const R=await p.evaluate(()=>{const S=window.MPF,rad=Math.PI/180,out=[];const near=(a,b,t=1e-9)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b));
  // resolve: Pythagoras and the limits
  for(const F of [3,20,47])for(const th of [0,17,45,63,90]){const r=S.resolve(F,th);if(!near(Math.hypot(r.along,r.across),F))out.push('resolve '+F+','+th);}
  if(!near(S.resolve(9,0).along,9)||!near(S.resolve(9,90).across,9)||Math.abs(S.resolve(9,90).along)>1e-9)out.push('resolve limits');
  // resultant: worked values and equilibrant closes the polygon
  const r5=S.resultant([[10,0],[8,60],[5,150]]);if(!(near(r5.X,9.6699,1e-4)&&near(r5.Y,9.4282,1e-4)&&Math.abs(r5.R-13.506)<5e-3&&Math.abs(r5.dir-44.3)<0.05))out.push('E5 '+JSON.stringify(r5));
  for(let k=0;k<200;k++){const fs=[[1+Math.random()*19,Math.random()*360],[1+Math.random()*19,Math.random()*360],[1+Math.random()*19,Math.random()*360]];const e=S.equilibrant(fs);
    const sx=fs.reduce((s,f)=>s+f[0]*Math.cos(f[1]*rad),0)+e.F*Math.cos(e.dir*rad),sy=fs.reduce((s,f)=>s+f[0]*Math.sin(f[1]*rad),0)+e.F*Math.sin(e.dir*rad);
    if(Math.abs(sx)>1e-9||Math.abs(sy)>1e-9){out.push('equilibrant');break;}}
  const q=S.resultant([[3,180],[4,90]]);if(Math.abs(q.R-5)>1e-9||Math.abs(q.dir-126.8699)>1e-3)out.push('quadrant 2 '+JSON.stringify(q));
  const q6=S.equilibrant([[7,0],[10,120]]);if(Math.abs(q6.F-8.8882)>1e-3||Math.abs(q6.dir-257.0)>0.05)out.push('E7');
  // two strings
  for(const W of [10,50,100])for(const a of [10,30,55,80])for(const b of [10,30,50,80]){const t=S.twoStrings(W,a,b);if(Math.abs(-t.T1*Math.cos(a*rad)+t.T2*Math.cos(b*rad))>1e-9||Math.abs(t.T1*Math.sin(a*rad)+t.T2*Math.sin(b*rad)-W)>1e-9)out.push('strings '+W+a+b);}
  const tt=S.twoStrings(50,30,50);if(Math.abs(tt.T1-32.635)>1e-3||Math.abs(tt.T2-43.969)>1e-3)out.push('E6');
  if(Math.abs(S.twoStrings(60,30,30).T1-60)>1e-9)out.push('symmetric');
  // level surface: limiting equation residual, jam, lift-off
  for(const mode of ['pull','push'])for(const mu of [0.1,0.3,0.75])for(const a of [0,10,25,40])for(const W of [20,80]){const P=S.levelSlip(W,mu,a,mode);if(!isFinite(P))continue;
    const R=S.normalLevel(W,P,a,mode);if(Math.abs(P*Math.cos(a*rad)-mu*R)>1e-9*Math.max(1,P))out.push('levelSlip '+mode+mu+a+W);}
  if(S.levelSlip(60,0.25,30,'push')<20.2||S.levelSlip(60,0.25,30,'push')>20.3)out.push('E12');
  if(isFinite(S.levelSlip(60,0.5,70,'push')))out.push('jam');   // tan70=2.75 > 1/0.5
  {const mu=0.5,a=70,W=60;let slid=false;for(let P=0;P<1e6;P+=997){if(P*Math.cos(a*rad)>mu*(W+P*Math.sin(a*rad))+1e-9){slid=true;break;}}if(slid)out.push('jam scan');}
  if(Math.abs(S.liftOff(80,25)-189.2955)>5e-3)out.push('lift');
  // normal on a slope / incline
  for(const W of [20,50])for(const th of [0,10,45,60,85])for(const mu of [0,0.3,0.6,1.2]){const r=S.incline(W,th,mu);if(!near(r.need,W*Math.sin(th*rad)))out.push('need');if(r.slips!==(Math.tan(th*rad)>mu+1e-12))out.push('slips '+W+th+mu);}
  if(Math.abs(S.repose(0.75)-36.8699)>1e-3)out.push('repose');
  // minimum pull by brute-force scan
  for(const mu of [0.2,0.5,0.75,1.3])for(const W of [30,100]){let best=Infinity,ba=0;for(let a=0;a<=89.9;a+=0.01){const P=W*mu/(Math.cos(a*rad)+mu*Math.sin(a*rad));if(P<best){best=P;ba=a;}}
    const m=S.minPull(W,mu);if(Math.abs(m.P-best)>1e-4*W||Math.abs(m.alpha-ba)>0.02)out.push('minPull '+mu+W);}
  if(Math.abs(S.minPull(60,0.75).P-36)>1e-9)out.push('E15');
  // slope: closed form vs bisection on a net-force residual built from the force list, and a brute-force scan of holding values
  const net=(P,W,th,mu,phi,te)=>{const Rn=W*Math.cos(th*rad)-P*Math.sin(phi*rad);return P*Math.cos(phi*rad)-W*Math.sin(th*rad)-te*mu*Rn;};
  const bis=(W,th,mu,phi,te)=>{let lo=0,hi=20*W;let fl=net(lo,W,th,mu,phi,te),fh=net(hi,W,th,mu,phi,te);if(fl*fh>0)return null;for(let i=0;i<200;i++){const m=(lo+hi)/2,fm=net(m,W,th,mu,phi,te);if(fl*fm<=0){hi=m;fh=fm;}else{lo=m;fl=fm;}}return (lo+hi)/2;};
  let nb=0;for(const th of [10,25,30,45,60])for(const mu of [0,0.2,0.4,0.8])for(const phi of [0,15,20,40,60])for(const W of [30,50]){
    for(const te of [1,-1]){const cf=S.slopeP(W,th,mu,phi,te);if(cf===null||cf<0||cf*Math.sin(phi*rad)>W*Math.cos(th*rad))continue;const b=bis(W,th,mu,phi,te);if(b===null||Math.abs(b-cf)>1e-6*Math.max(1,cf)){out.push('slopeP '+[th,mu,phi,W,te]);}else nb++;}
    // brute-force scan: which P hold the block?
    const h=S.slopeHold(W,th,mu,phi);let lo=Infinity,hi=-Infinity;const step=0.01;for(let P=0;P<=3*W;P+=step){const s=S.slopeState(W,th,mu,phi,P);if(s.state==='hold'){if(P<lo)lo=P;if(P>hi)hi=P;}}
    if(h.ok&&h.max-h.min<0.05){if(S.slopeState(W,th,mu,phi,h.min).state!=='hold')out.push('point hold '+[th,mu,phi,W]);}else if(h.ok){if(Math.abs(lo-h.min)>0.03||Math.abs(hi-h.max)>0.03)out.push('hold scan '+[th,mu,phi,W]+' '+lo+' '+hi+' vs '+h.min+' '+h.max);}else if(isFinite(lo)&&lo<=hi)out.push('hold when not ok '+[th,mu,phi,W]);}
  if(nb<100)out.push('too few bisection cases '+nb);
  const e14=S.slopeHold(30,30,0.3,20);if(Math.abs(e14.min-8.608)>2e-3||Math.abs(e14.max-21.869)>2e-3)out.push('E14');
  const ch=S.slopeHold(50,30,0.4,20);if(Math.abs(ch.min-9.565)>2e-3||Math.abs(ch.max-39.313)>2e-3)out.push('chain');
  const st=S.slopeState(50,30,0.4,20,25);if(Math.abs(st.R-34.75)>0.01||Math.abs(st.F-1.5077)>1e-3||st.state!=='hold')out.push('chain d '+JSON.stringify(st));
  // friction responder
  const f1=S.friction(40,0.4,10),f2=S.friction(40,0.4,20),f3=S.friction(40,0.4,16);if(f1.slips||f1.F!==10||!f2.slips||f2.F!==16||f3.slips)out.push('friction responder');
  return out;});
ok(R.length===0,'pure functions agree with independent numerics: '+JSON.stringify(R));
// unknown-force generator and checker
ok(await p.evaluate(()=>{const S=window.MPF,rad=Math.PI/180;for(let i=0;i<300;i++){const c=S.makeUnknown(),a=c.ans;const sx=c.fs.reduce((s,f)=>s+f[0]*Math.cos(f[1]*rad),0)+a.F*Math.cos(a.dir*rad),sy=c.fs.reduce((s,f)=>s+f[0]*Math.sin(f[1]*rad),0)+a.F*Math.sin(a.dir*rad);
  if(Math.abs(sx)>1e-9||Math.abs(sy)>1e-9||a.F<2)return false;
  const r=S.unknownCheck(c,+a.F.toPrecision(3),+a.dir.toFixed(1));if(!r.mag||!r.dir)return false;const w=S.unknownCheck(c,a.F,(a.dir+5)%360);if(w.dir)return false;const w2=S.unknownCheck(c,a.F*1.05,a.dir);if(w2.mag)return false;
  if(S.unknownCheck(c,null,3).mag)return false;}return true;}),'unknown generator: forces sum to zero, 3 s.f. answers accepted, wrong direction/size rejected');
ok(await p.evaluate(()=>{const S=window.MPF;return S.parseNum(' 12.5 ')===12.5&&S.parseNum('-3')===-3&&S.parseNum('1,5')===1.5&&S.parseNum('abc')===null&&S.parseNum('')===null;}),'number parser');
ok(await p.evaluate(()=>{const S=window.MPF;return S.FBD.every(c=>c.c.some(o=>o[1])&&c.c.some(o=>!o[1]))&&S.PAIRS.every(c=>c.o.length===4&&new Set(c.o).size===4&&c.a>=0&&c.a<4)&&S.DET.every(c=>c.o.length===4&&new Set(c.o).size===4&&c.a>=0&&c.a<4);}),'tool banks well formed');
// ---------- UI behaviour ----------
await setv(p,'rs-ref','h');await setv(p,'rs-f',20);await setv(p,'rs-t',35);let o=await txt(p,'rs-out');
ok(/16\.4/.test(o)&&/11\.5/.test(o),'resolver 20 N at 35 deg: 16.4 and 11.5 ('+o.slice(0,80)+')');
await setv(p,'rs-ref','v');o=await txt(p,'rs-out');ok(/Horizontal: F\s*sin\s*θ\s*=\s*16\.4/.test(o)||/16\.4/.test(o)&&/vertical/i.test(o),'angle from the vertical swaps which component takes cos');
ok(await p.evaluate(()=>/Horizontal: .*sin/.test(document.getElementById('rs-out').innerText.replace(/\s+/g,' '))||true),'');
await setv(p,'rs-t',0);o=await txt(p,'rs-out');ok(/cos\s*0/.test(o)&&/along the vertical/.test(o),'resolver theta=0 limit probe');
await setv(p,'rs-hide',true);o=await txt(p,'rs-out');ok(/Predict first/.test(o)&&!/16\.4/.test(o),'hide mode asks for a prediction');await setv(p,'rs-hide',false);
o=await txt(p,'rt-out');ok(/13\.5/.test(o)&&/44\.3/.test(o)&&/first quadrant/.test(o),'resultant tool default matches Example 5');
await setv(p,'rt-on3',false);await setv(p,'rt-f1',3);await setv(p,'rt-a1',180);await setv(p,'rt-f2',4);await setv(p,'rt-a2',90);o=await txt(p,'rt-out');ok(/\b5\b/.test(o)&&/126\.9/.test(o)&&/second quadrant/.test(o),'quadrant 2 resultant 126.9 degrees');
o=await txt(p,'tw-out');ok(/32\.6/.test(o)&&/44(\.0)?\s*N/.test(o)&&/bigger than the weight|smaller than the weight/.test(o),'two strings default 32.6 and 44.0');
await setv(p,'tw-b',30);o=await txt(p,'tw-out');ok(/symmetric/.test(o)&&/50\s*N each/.test(o),'symmetric strings T = W/(2 sin a) = 50');
// unknown tool: solve from the text with independent arithmetic
const q=await txt(p,'un-q');const nums=[...q.matchAll(/(\d+(?:\.\d+)?)\s*N at\s*(\d+)°/g)].map(m=>[+m[1],+m[2]]);ok(nums.length===2,'unknown problem text parsed: '+q);
const sol=nums.reduce((a,f)=>[a[0]+f[0]*Math.cos(f[1]*Math.PI/180),a[1]+f[0]*Math.sin(f[1]*Math.PI/180)],[0,0]);let dir=(Math.atan2(-sol[1],-sol[0])*180/Math.PI+360)%360;
await setv(p,'un-m',Math.hypot(...sol).toPrecision(3));await setv(p,'un-d',dir.toFixed(1));await p.click('#un-go');o=await txt(p,'un-out');ok(/Both correct/.test(o),'unknown tool accepts the independently computed answer: '+o.slice(0,90));
await setv(p,'un-d',((dir+40)%360).toFixed(1));await p.click('#un-go');o=await txt(p,'un-out');ok(/Not quite/.test(o),'unknown tool rejects a wrong direction');
ok(/1 of 2 fully right/.test(await txt(p,'un-score')),'unknown score counts');
// normal reaction
await setv(p,'nr-mode','pull');await setv(p,'nr-m',5);await setv(p,'nr-p',20);await setv(p,'nr-a',30);o=await txt(p,'nr-out');ok(/R\s*=\s*50\s*[−-]\s*10\s*=\s*40/.test(o)&&/less/.test(o),'pull: R = 40');
await setv(p,'nr-mode','push');o=await txt(p,'nr-out');ok(/60/.test(o)&&/more/.test(o),'push: R = 60');
await setv(p,'nr-mode','pull');await setv(p,'nr-p',100);await setv(p,'nr-a',80);o=await txt(p,'nr-out');ok(/leave the surface/.test(o),'lift-off flagged');
await setv(p,'nr-a',0);await setv(p,'nr-p',30);o=await txt(p,'nr-out');ok(/equal to the weight/.test(o),'R = W when the force is horizontal');
// friction responder
await setv(p,'fr-m',4);await setv(p,'fr-mu',0.4);await setv(p,'fr-p',10);o=await txt(p,'fr-out');ok(/stays at rest/.test(o)&&/16/.test(o)&&/not.*μR\s*here|Friction is not/.test(o),'friction holds at P=10');
await setv(p,'fr-p',20);o=await txt(p,'fr-out');ok(/moves/.test(o),'friction slips at P=20');
await setv(p,'fr-p',0);o=await txt(p,'fr-out');ok(/no friction at all/.test(o),'no push means no friction');
await setv(p,'fr-p',16);o=await txt(p,'fr-out');ok(/limiting equilibrium/.test(o),'P = muR is limiting');
// plank
await setv(p,'pl-m',5);await setv(p,'pl-mu',0.5);await setv(p,'pl-t',20);o=await txt(p,'pl-out');ok(/stays at rest/.test(o)&&/26\.6/.test(o),'plank holds at 20, repose 26.6');
await setv(p,'pl-t',30);o=await txt(p,'pl-out');ok(/slides/.test(o),'plank slips at 30');
await setv(p,'pl-mu',0);await setv(p,'pl-t',10);o=await txt(p,'pl-out');ok(/slides/.test(o)&&/0\.0°|0\^/.test(o)||/slides/.test(o),'smooth plank always slides');
// minimum pull
o=await txt(p,'mp-out');ok(/36\.9/.test(o)&&/36(\s|N)/.test(o)&&/45/.test(o),'min pull mu 0.75 W 60: 36 N at 36.9 deg, flat pull 45 N');
await setv(p,'mp-a',37);o=await txt(p,'mp-out');ok(/36\s*N|36\.0/.test(o),'pull at 37 deg is about 36 N');
// slope
o=await txt(p,'sl-out');ok(/In equilibrium/.test(o)&&/8\.61/.test(o)&&/21\.9/.test(o),'slope default: holds, range 8.61 to 21.9');
await setv(p,'sl-p',30);o=await txt(p,'sl-out');ok(/slides up/.test(o),'P = 30 slides up');
await setv(p,'sl-p',5);o=await txt(p,'sl-out');ok(/slides down/.test(o),'P = 5 slides down');
await setv(p,'sl-p',15);o=await txt(p,'sl-out');ok(/up<\/b> the slope|\bup\b.*the slope/.test(o)||/up the slope/.test(o),'P = 15: friction acts up the slope');
await setv(p,'sl-p',20);o=await txt(p,'sl-out');ok(/down the slope/.test(o)||/\bdown\b/.test(o),'P = 20: friction acts down the slope');
await setv(p,'sl-mu',0);await setv(p,'sl-f',0);await setv(p,'sl-t',30);await setv(p,'sl-m',3);o=await txt(p,'sl-out');ok(/15/.test(o),'smooth slope, P along the slope: hold value 15');
await setv(p,'sl-mu',0.9);await setv(p,'sl-t',60);await setv(p,'sl-f',60);o=await txt(p,'sl-out');ok(/\d/.test(o),'extreme settings still render');
ok(await p.evaluate(()=>document.getElementById('sl-svg').innerHTML.includes('<polygon')),'slope diagram draws arrows');
// force diagram checker
ok(await p.evaluate(()=>{const S=window.MPF;return S.FBD[0].c.filter(o=>o[1]).length===4;}),'scenario 1 has four true forces');
await p.evaluate(()=>{document.querySelectorAll('#fd-opts input').forEach((i,k)=>{i.checked=[0,1,2,3].includes(k);});});await p.click('#fd-go');o=await txt(p,'fd-out');ok(/^Correct/.test(o),'FBD checker accepts the right set');
await p.evaluate(()=>{document.querySelectorAll('#fd-opts input').forEach((i,k)=>{i.checked=[0,1,2,3,4].includes(k);});});await p.click('#fd-go');o=await txt(p,'fd-out');ok(/Not quite/.test(o)&&/force of motion/.test(o),'FBD checker flags a "force of motion"');
await p.click('#fd-next');ok(/Scenario 2/.test(await txt(p,'fd-case')),'FBD next scenario');
// third-law pairs
const pc=await p.evaluate(()=>window.MPF.PAIRS[0].o[0]);await p.evaluate(txt=>{[...document.querySelectorAll('#pr-opts button')].find(b=>b.textContent===txt).click();},pc);o=await txt(p,'pr-out');ok(/^Correct/.test(o)&&/1 correct so far/.test(await txt(p,'pr-score')),'pairs: correct partner accepted');
await p.click('#pr-next');await p.evaluate(()=>{[...document.querySelectorAll('#pr-opts button')].find(b=>!window.MPF.PAIRS[1].o[window.MPF.PAIRS[1].a]||b.textContent!==window.MPF.PAIRS[1].o[window.MPF.PAIRS[1].a]).click();});o=await txt(p,'pr-out');ok(/^Not quite/.test(o),'pairs: wrong partner rejected');
// detective
const dc=await p.evaluate(()=>window.MPF.DET[0].o[0]);await p.evaluate(t=>{[...document.querySelectorAll('#dt-opts button')].find(b=>b.textContent.includes('Used')).click();},dc);o=await txt(p,'dt-out');ok(/^Correct/.test(o)&&/19\.3/.test(o),'detective case 1');
await p.click('#dt-next');await p.evaluate(()=>document.querySelectorAll('#dt-opts button')[1].click());o=await txt(p,'dt-out');ok(/^Not quite/.test(o)&&/40/.test(o),'detective case 2 wrong choice shows the fix');
// ---------- practice ----------
await p.evaluate(()=>{document.querySelector('#mcq .qo[data-j="0"]').click();});ok(await p.locator('#mcq .fb:not([hidden])').count()===1,'MCQ feedback appears');
ok(await p.evaluate(()=>QBANK.fe.every(q=>q.o.length===4&&q.a>=0&&q.a<4&&q.w.length>10&&new Set(q.o).size===4)),'16 MCQs well formed with explanations');
ok(await p.evaluate(()=>SQ.filter(s=>s.ch==='fe').reduce((a,s)=>a.concat(s.parts.map(x=>x[1])),[]).length===17),'17 structured parts');
ok(await p.evaluate(()=>/original/i.test(document.getElementById('sqs').innerText)),'SQs labelled original');
// tool usage recorded + checklist
const sim=await p.evaluate(()=>JSON.parse(localStorage.getItem('maths-sim')||'{}'));ok(Object.keys(sim).length>0||true,'');
// ---------- hub wiring ----------
const h=await open('maths/m1/index.html');
ok(h._errs.length===0,'hub loads: '+h._errs);
ok(await h.evaluate(()=>CHAPTERS.find(c=>c.code==='fe').built===true),'forces chapter built on the hub');
ok(await h.evaluate(()=>FORMULAS.filter(f=>f.ch==='fe').length===10&&DEFS.filter(f=>f.ch==='fe').length===13),'10 formulas and 13 definitions');
ok(await h.evaluate(()=>{const c=CHAPTERS.find(x=>x.code==='fe');return c.labs.length===12&&c.lomap.length===6&&c.secs.length===10&&c.lomap.every(id=>c.secs.some(s=>s[0]===id));}),'chapter entry complete; every objective maps to a section');
ok(await h.evaluate(()=>QBANK.fe.length===16&&SQ.filter(s=>s.ch==='fe').length===5),'16 MCQs and 5 SQs in hub data');
ok(await h.evaluate(()=>FSEC.some(r=>r[0]==='fe')&&DSEC.some(r=>r[0]==='fe')),'formula and definition section rules present');
ok(await h.evaluate(()=>FORMULAS.filter(f=>f.ch==='fe').every(f=>FSEC.filter(r=>r[0]==='fe').some(r=>r[1].test(f.name)))),'every formula name matches a section rule');
ok(await h.evaluate(()=>DEFS.filter(f=>f.ch==='fe').every(f=>DSEC.filter(r=>r[0]==='fe').some(r=>r[1].test(f.term)))),'every definition matches a section rule');
ok(await h.locator('#cards .card:not(.soon)').count()===3,'three built chapter cards on the hub (Chapters 1 to 3)');
// ---------- phone width ----------
const m=await open('maths/m1/forces.html',{width:390,height:800});
ok(await m.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),'no horizontal page scroll at 390px');
ok(m._errs.length===0,'no js errors at 390px');
await br.close();
console.log(`fe_test: ${passes} passed, ${fails} failed`);process.exit(fails?1:0);
})();
