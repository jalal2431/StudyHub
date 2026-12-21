// M1 Chapter 3 (Momentum) browser test. Run with the repo root served on 8765:
//   NODE_PATH=$(npm root -g) node source/maths/tests/mo_test.js [baseUrl]
const {chromium}=require('playwright');
const base=process.argv[2]||'http://localhost:8765/';
let fails=0,passes=0;const ok=(c,m)=>{if(c)passes++;else{fails++;console.log('FAIL:',m);}};
(async()=>{
const br=await chromium.launch();
async function open(path,vp){const ctx=await br.newContext({viewport:vp||{width:1100,height:900}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto(base+path);await p.waitForLoadState('load');await p.waitForTimeout(600);p._errs=errs;return p;}
const setv=(p,id,v)=>p.evaluate(([id,v])=>{const e=document.getElementById(id);if(e.type==='checkbox')e.checked=!!v;else e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));},[id,v]);
const txt=(p,id)=>p.evaluate(id=>{const c=document.getElementById(id).cloneNode(true);c.querySelectorAll('.katex-mathml,annotation').forEach(n=>n.remove());return c.textContent.replace(/\u2212/g,'-').replace(/[\u200b\s]+/g,' ').trim();},id);
let p=await open('maths/m1/momentum.html');
ok(p._errs.length===0,'no js errors on load: '+p._errs);
ok(await p.locator('#secnav a').count()===12,'section nav has 11 sections + checklist: '+await p.locator('#secnav a').count());
ok(await p.locator('[data-tool]').count()===12,'12 interactive tools');
ok(await p.locator('.katex-error').count()===0,'no KaTeX errors');
ok(!/\\\(|\\\[/.test(await p.evaluate(()=>document.querySelector('main').innerText)),'no raw LaTeX delimiters');
ok(await p.locator('#mcq .rw').count()===16,'16 MCQs');ok(await p.locator('#sqs article').count()===5,'5 structured questions');
ok(await p.locator('.ex').count()===12,'11 numbered examples plus the worked chain: '+await p.locator('.ex').count());
ok(await p.locator('#maplist > *').count()===2,'objective checklist has 2 objectives');
// ---------- pure functions vs independent numerics ----------
const R=await p.evaluate(()=>{const S=window.MPM,out=[];const near=(a,b,t=1e-9)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b));
  for(let k=0;k<2000;k++){const m1=1+Math.floor(Math.random()*10),m2=1+Math.floor(Math.random()*10),u1=Math.floor(Math.random()*21)-10,u2=Math.floor(Math.random()*21)-10;
    const v=S.coalesce(m1,u1,m2,u2);if(!near(S.total([m1,m2],[u1,u2]),(m1+m2)*v))out.push('coalesce balance '+[m1,u1,m2,u2]);
    // KE loss identity and non-negativity
    const loss=S.ke([m1,m2],[u1,u2])-S.ke([m1+m2],[v]);if(!near(loss,S.keLossCoalesce(m1,u1,m2,u2),1e-9)||loss<-1e-9)out.push('ke loss '+[m1,u1,m2,u2,loss]);
    // sep: pick v1, get v2, momentum balances
    const v1=Math.floor(Math.random()*21)-10,v2=S.sep(m1,u1,m2,u2,v1);if(!near(S.total([m1,m2],[u1,u2]),S.total([m1,m2],[v1,v2])))out.push('sep balance');
    // solver round trip: hide each quantity and recover it
    const k2={m1,u1,m2,u2,v1,v2};if(!near(S.solve('v2',k2),v2))out.push('solve v2');if(!near(S.solve('u1',k2),u1))out.push('solve u1');
    if(Math.abs(v2-u2)>1e-6&&!near(S.solve('m2',k2),m2,1e-7))out.push('solve m2 '+JSON.stringify(k2));
    // recoil: momentum zero
    const V=S.recoil(m1,m2/10,u1);if(!near(m1*V+m2/10*u1,0))out.push('recoil');
    // chain equals one step
    const c=S.chain(m1,Math.abs(u1)+1,m2,m1);if(!near(c.v2,c.direct))out.push('chain');
    if(out.length>3)break;}
  // slide against all constant-acceleration equations
  const sl=S.slide(3,2.5);if(!(near(sl.s,1.8)&&near(sl.t,1.2)&&near(0,3-2.5*sl.t)&&near(sl.s,3*sl.t-0.5*2.5*sl.t*sl.t)))out.push('slide');
  // worked values
  if(!near(S.sep(2,5,3,1,1),11/3))out.push('E2');if(!near(S.sep(4,6,2,-3,2),5))out.push('E3');if(!near(S.solve('m2',{m1:3,u1:4,u2:0,v1:1,v2:3}),3))out.push('E4');
  if(!near(S.sep(2,6,4,0,-2),4))out.push('E5');if(!near(S.coalesce(3,4,5,-2),0.25))out.push('E6');if(S.coalesce(5,2,2,-5)!==0)out.push('E7');
  if(!near(S.recoil(4,0.05,300),-3.75))out.push('E8');
  if(!near(S.ke([3,5],[4,-2])-S.ke([8],[0.25]),33.75))out.push('E9');
  if(!near(S.coalesce(3,5,2,0),3))out.push('E10');const ch=S.chain(2,6,1,3);if(!(near(ch.v1,4)&&near(ch.v2,2)&&near(ch.direct,2)))out.push('E11');
  // validity: collision needs A faster than B; B must not be behind A
  if(S.collides(1,5)||!S.collides(5,1))out.push('collides');if(S.validSep(5,1,3,2))out.push('B behind A should be invalid');if(!S.validSep(5,1,1,11/3))out.push('E2 valid');
  if(S.dirOf(0)!=='rest'||S.dirOf(3)!=='right'||S.dirOf(-0.1)!=='left')out.push('dirOf');
  return out;});
ok(R.length===0,'pure functions: '+R.join(' | '));
// ---------- tools in the page ----------
const outTxt=id=>txt(p,id);
let t=(await outTxt('ps-out')).replace(/\s/g,'');ok(/p=3×\(4\)=12/.test(t)||/p=12|=12kg/.test(t),'psign default p=12: '+t.slice(0,160));
await setv(p,'ps-flip',true);t=(await outTxt('ps-out')).replace(/\s/g,'');ok(/-12/.test(t)&&/LEFT|left/i.test(t),'psign flips sign with convention: '+t.slice(0,200));await setv(p,'ps-flip',false);
await setv(p,'ps-v',-5);await setv(p,'ps-m',2);t=(await outTxt('ps-out')).replace(/\s/g,'');ok(/-10/.test(t),'psign left-mover -10');await setv(p,'ps-v',4);await setv(p,'ps-m',3);
// collide
t=(await outTxt('co-out')).replace(/\s/g,'');ok(/vB=3\.67/.test(t),'collide default vB 3.67: '+t.slice(0,250));
await setv(p,'co-v1',4);t=await outTxt('co-out');ok(/Not physically possible/.test(t),'collide flags B behind A');await setv(p,'co-v1',1);
await setv(p,'co-u1',0);t=await outTxt('co-out');ok(/No collision happens/.test(t),'collide flags no collision');await setv(p,'co-u1',5);
ok(await p.locator('#co-bars rect').count()>=6,'collide draws momentum bars');
// coalesce
t=(await outTxt('cs-out')).replace(/\s/g,'');ok(/v=.*0\.25/.test(t)&&/right/.test(t),'coalesce default 0.25 right: '+t.slice(0,200));
await setv(p,'cs-m1',5);await setv(p,'cs-u1',2);await setv(p,'cs-m2',2);await setv(p,'cs-u2',-5);ok(/at rest/.test(await outTxt('cs-out')),'coalesce stops');
await setv(p,'cs-m1',3);await setv(p,'cs-u1',4);await setv(p,'cs-m2',5);await setv(p,'cs-u2',-2);
// cmline
t=(await outTxt('cm-out')).replace(/\s/g,'');ok(/0\.25/.test(t)&&/centreofmass/.test(t),'cmline v_cm 0.25: '+t.slice(0,160));
await setv(p,'cm-u1',-5);ok(/never catches/.test(await outTxt('cm-out')),'cmline no collision');await setv(p,'cm-u1',4);
// recoil
t=(await outTxt('rc-out')).replace(/\s/g,'');ok(/V=-3\.75/.test(t),'recoil -3.75: '+t.slice(0,150));
// solver modes
t=(await outTxt('sv-out')).replace(/\s/g,'');ok(/vB=3\.67/.test(t),'solver v2 default: '+t.slice(0,300));
await setv(p,'sv-mode','m2');await setv(p,'sv-m1',3);await setv(p,'sv-u1',4);await setv(p,'sv-u2',0);await setv(p,'sv-v1',1);await setv(p,'sv-v2',3);t=(await outTxt('sv-out')).replace(/\s/g,'');ok(/mB=3/.test(t),'solver m2: '+t.slice(0,300));
ok(await p.evaluate(()=>document.getElementById('sv-m2').disabled),'solver disables the unknown slider');
await setv(p,'sv-mode','u1');await setv(p,'sv-m1',2);await setv(p,'sv-m2',3);await setv(p,'sv-u2',1);await setv(p,'sv-v1',1);await setv(p,'sv-v2',3.5);t=(await outTxt('sv-out')).replace(/\s/g,'');ok(/uA=4\.75/.test(t),'solver u1: '+t.slice(0,300));
await setv(p,'sv-mode','v2');
// slide
t=(await outTxt('sl-out')).replace(/\s/g,'');ok(/v=3/.test(t)&&/s=1\.8/.test(t)&&/t=1\.2/.test(t),'slide default: '+t.slice(0,300));
// ke
t=(await outTxt('ke-out')).replace(/\s/g,'');ok(/33\.8|33\.75/.test(t)&&/Check/.test(t),'ke default loss: '+t.slice(0,200));
// chain
t=(await outTxt('cn-out')).replace(/\s/g,'');ok(/v1=4/.test(t)&&/v2=2/.test(t),'chain default: '+t.slice(0,300));
// table
await p.fill('#tb-pa0','10');await p.fill('#tb-pb0','3');await p.fill('#tb-pa1','2');await p.fill('#tb-pb1','11');await p.click('#tb-check');t=await outTxt('tb-out');ok(/Balanced/.test(t)&&/All four correct/.test(t),'table scenario 1 correct: '+t);
await p.fill('#tb-pb1','-11');await p.click('#tb-check');t=await outTxt('tb-out');ok(/Not balanced/.test(t)&&/B after/.test(t),'table flags a wrong sign: '+t.slice(0,150));
await p.click('#tb-next');await p.fill('#tb-pa0','24');await p.fill('#tb-pb0','-6');await p.fill('#tb-pa1','8');await p.fill('#tb-pb1','10');await p.click('#tb-check');ok(/All four correct/.test(await outTxt('tb-out')),'table scenario 2');
await p.click('#tb-next');await p.fill('#tb-pa0','12');await p.fill('#tb-pb0','0');await p.fill('#tb-pa1','-4');await p.fill('#tb-pb1','16');await p.click('#tb-check');ok(/All four correct/.test(await outTxt('tb-out')),'table scenario 3 (rebound)');
await p.click('#tb-next');await p.fill('#tb-pa0','12');await p.fill('#tb-pb0','-10');await p.fill('#tb-pa1','0.75');await p.fill('#tb-pb1','1.25');await p.click('#tb-check');ok(/All four correct/.test(await outTxt('tb-out')),'table scenario 4 (coalesce)');
// predict: choose correct each time
for(let i=0;i<7;i++){const d=await p.evaluate(()=>{const n=+document.getElementById('pd-case').textContent.match(/Case (\d)/)[1];const [m1,u1,m2,u2]=window.MPM.PD[n-1];return window.MPM.dirOf(m1*u1+m2*u2);});
  await p.locator('#pd-opts button[data-d="'+d+'"]').click();ok(await p.locator('#pd-opts button.right').count()===1,'predict case '+(i+1));await p.click('#pd-next');}
ok(/7 of 7/.test(await outTxt('pd-score')),'predict 7 of 7');
// detective
for(let i=0;i<6;i++){const a=await p.evaluate(()=>window.MPM.DET[+document.getElementById('dk-case').textContent.match(/Case (\d)/)[1]-1].a);await p.locator('#dk-opts button').nth(a).click();ok(await p.locator('#dk-opts button.right').count()===1,'detective case '+(i+1));await p.click('#dk-next');}
ok(/6 of 6/.test(await outTxt('dk-score')),'detective 6 of 6');
await p.locator('#dk-opts button').nth(1).click();ok(await p.locator('#dk-opts button.wrong').count()===1&&await p.locator('#dk-opts button.right').count()===1,'detective wrong pick');
ok(p._errs.length===0,'no js errors after using the tools: '+p._errs);
await p.locator('#mcq .rw').first().locator('button').first().click();
ok(await p.locator('#mcq .rw').first().evaluate(e=>/Not quite|Correct|Right|Wrong|\u2713|\u2717/i.test(e.innerText)),'MCQ shows feedback');
const mk=await p.evaluate(()=>[...document.querySelectorAll('#sqs article')].map(a=>[...a.querySelectorAll('.tag')].length));
ok(mk.every(n=>n>0),'every structured question shows mark labels: '+mk);
await p.close();
p=await open('maths/m1/index.html');ok(p._errs.length===0,'hub loads: '+p._errs);
ok(await p.locator('a[href="momentum.html"]').count()>=1,'hub links to the momentum chapter');
ok(/Momentum/.test(await p.evaluate(()=>document.body.innerText)),'hub lists the chapter');
await p.close();
p=await open('maths/m1/momentum.html',{width:390,height:800});
ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'390px: no horizontal scroll: '+await p.evaluate(()=>document.documentElement.scrollWidth));
ok(await p.evaluate(()=>[...document.querySelectorAll('[data-tool] svg')].every(s=>s.getBoundingClientRect().width<=window.innerWidth)),'390px: tool graphics fit');
await p.close();
await br.close();
console.log(passes+' passed, '+fails+' failed');process.exit(fails?1:0);
})();
