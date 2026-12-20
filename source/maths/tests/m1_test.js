// M1 (Mechanics) foundation test: hub UI, hero tool, tracker, persistence, cross-hub safety, cloud sync with the strict mock.
// Run with the repo root served on port 8765:  NODE_PATH=$(npm root -g) node source/maths/tests/m1_test.js
const {chromium}=require('playwright');const {createBackend,BROWSER_STUB}=require('./mock_supabase.js');
const BASE='http://localhost:8765/maths/';let pass=0,fail=0;
const ok=(c,m)=>{if(c){pass++}else{fail++;console.log('  FAIL',m)}};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function until(f,ms=6000){const t=Date.now();while(Date.now()-t<ms){try{if(await f())return true}catch(e){}await sleep(80)}return false}
(async()=>{
const br=await chromium.launch();const errs=[];
const B=createBackend();
async function device(name,mock,vp){const c=await br.newContext({viewport:vp||{width:1100,height:900}});
  if(mock){await c.exposeFunction('__sb',B.handle);
    await c.route('**/supabase-js@*/**',r=>r.fulfill({contentType:'application/javascript',body:BROWSER_STUB}));
    await c.route('**/config.js',r=>r.fulfill({contentType:'application/javascript',body:'window.ASP_CONFIG={SUPABASE_URL:"https://mock.supabase.co",SUPABASE_ANON_KEY:"anon"};'}));}
  await c.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
  if(!mock)await c.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
  const p=await c.newPage();p.on('pageerror',e=>errs.push(name+': '+e.message));return {c,p};}
const lo=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('maths-lo')||'{}'));
// ---------- 1. M1 hub, local only ----------
let {c:c1,p}=await device('hub');
await p.goto(BASE+'m1/index.html');await p.waitForTimeout(500);
ok(errs.length===0,'M1 hub loads without script errors: '+errs);
ok((await p.title()).includes('M1'),'title names M1');
ok(await p.locator('#cards .card').count()===5,'five chapter cards');
ok(await p.locator('#cards .card.soon').count()===3,'three cards still flagged "Notes in progress" (Chapters 1 and 2 are built)');
ok((await p.textContent('#stats')).includes('0 / 20')&&(await p.textContent('#stats')).includes('0 / 5'),'stats show 20 objectives and 5 chapters');
ok(await p.evaluate(()=>CHAPTERS.map(c=>c.code).join()==='fe,kn,mo,nl,ew'&&CHAPTERS.reduce((s,c)=>s+c.los.length,0)===20&&CHAPTERS.every(c=>c.los.every((l,i)=>l.startsWith('4.'+c.n+'.'+(i+1)+' ')))),'chapter codes and objective numbers 4.n.m');
ok(await p.evaluate(()=>CHAPTERS.map(c=>c.los.length).join()==='6,4,2,4,4'),'objectives per chapter 6,4,2,4,4');
// hero tool: independent trigonometry
for(const th of [0,30,45,60,90]){
  await p.evaluate(t=>{const e=document.getElementById('pc');e.value=t;e.dispatchEvent(new Event('input',{bubbles:true}));},th);
  const txt=await p.textContent('#pr');const nums=[...txt.matchAll(/= ([0-9.]+) N/g)].map(m=>+m[1]);
  const x=10*Math.cos(th*Math.PI/180),y=10*Math.sin(th*Math.PI/180);
  ok(nums.length===3&&Math.abs(nums[0]-x)<0.006&&Math.abs(nums[1]-y)<0.006&&Math.abs(nums[2]-10)<0.006,'hero components at '+th+' degrees: '+txt);}
ok((await p.textContent('#pcu')).includes('90'),'angle readout updates');
// all views open without errors; empty content shown sensibly
for(const v of ['syllabus','formulas','definitions','practice','worksheets','papers','revise','progress','help','account','home']){await p.goto(BASE+'m1/index.html#'+v);await p.waitForTimeout(150);ok(await p.locator('#v-'+v+'.on').count()===1,'view opens: '+v);}
ok(errs.length===0,'no script errors across views: '+errs);
// tracker: 20 objectives, set one, persists through reload
await p.goto(BASE+'m1/index.html#syllabus');await p.waitForTimeout(200);
await p.evaluate(()=>document.querySelectorAll('#sylbox details').forEach(d=>d.open=true));
ok(await p.locator('#sylbox select[data-c]').count()===20,'tracker lists 20 objectives');
await p.selectOption('select[data-c="fe"][data-i="1"]','done');
ok((await lo(p)).fe&&(await lo(p)).fe[1]==='done','status stored under chapter fe');
await p.reload();await p.waitForTimeout(300);await p.goto(BASE+'m1/index.html#home');await p.waitForTimeout(300);
ok((await p.textContent('#stats')).includes('1 / 20'),'progress persists after reload (1 / 20)');
// paper chooser: portal -> chooser -> either paper; no cross-links inside the hubs
await p.goto(BASE+'index.html');await p.waitForTimeout(300);
ok(await p.locator('nav.tabs a[href="m1/index.html"]').count()===0,'P1 hub menu has no M1 link');
await p.goto(BASE+'m1/index.html');await p.waitForTimeout(300);
ok(await p.locator('nav.tabs a[href="../index.html"]').count()===0,'M1 hub menu has no P1 link');
await p.goto(BASE+'../index.html');await p.waitForTimeout(300);
const mc=p.locator('a.sc.m');ok(await mc.getAttribute('href')==='maths/papers.html','portal Mathematics card opens the chooser');
await mc.click();await p.waitForURL(/maths\/papers\.html$/);await p.waitForTimeout(300);
ok(await p.locator('.sc').count()===2,'chooser shows two paper cards');
ok(/Pure Mathematics 1/.test(await p.textContent('.sc >> nth=0'))&&/Mechanics/.test(await p.textContent('.sc >> nth=1')),'chooser cards are P1 and Mechanics');
ok(await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),'chooser has no horizontal scroll');
ok(await p.evaluate(()=>getComputedStyle(document.body).backgroundColor==='rgb(9, 11, 20)'),'chooser uses the portal theme');
ok(await p.locator('#plt-bar a[aria-current="page"]').count()===1&&(await p.getAttribute('#plt-bar a[href$="maths/papers.html"]','href')).endsWith('maths/papers.html'),'subject bar Mathematics link goes to the chooser');
await p.locator('.sc >> nth=1').click();await p.waitForURL(/maths\/m1\/index\.html$/);ok(true,'Mechanics card opens the M1 hub');
await p.goBack();await p.waitForURL(/papers\.html$/);await p.locator('.sc >> nth=0').click();await p.waitForURL(/maths\/index\.html$/);ok(true,'Pure Mathematics 1 card opens the P1 hub');
await p.setViewportSize({width:390,height:800});await p.goto(BASE+'papers.html');await p.waitForTimeout(300);
ok(await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1)&&await p.evaluate(()=>{const r=[...document.querySelectorAll('.sc')].map(e=>e.getBoundingClientRect());return r[1].top>r[0].bottom;}),'chooser stacks to one column at 390px');
await p.setViewportSize({width:1100,height:900});await p.goto(BASE+'index.html');
await p.waitForTimeout(400);
ok(await p.evaluate(()=>CHAPTERS.length===8&&CHAPTERS.filter(c=>c.built).length===8),'P1 hub unchanged: 8 built chapters');
ok((await p.textContent('#stats')).includes('/ 34'),'P1 hub still shows its own 34 objectives');
ok((await lo(p)).fe&&(await lo(p)).fe[1]==='done','visiting P1 hub does not erase M1 progress');
ok(errs.length===0,'no script errors in either hub: '+errs);
ok((await (await c1.request.get(BASE+'sync.js')).text()).includes('"4.5.4"'),'shared sync.js knows M1 objective codes');
ok((await (await c1.request.get(BASE+'sync.js')).text()).includes('"1.8.4"'),'shared sync.js still knows P1 codes');
await c1.close();
// ---------- 2. phone width ----------
{const d=await device('mobile',false,{width:390,height:800});await d.p.goto(BASE+'m1/index.html');await d.p.waitForTimeout(400);
 ok(await d.p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),'no horizontal scroll at 390px');
 await d.p.goto(BASE+'m1/index.html#syllabus');await d.p.waitForTimeout(200);
 ok(await d.p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),'tracker: no horizontal scroll at 390px');await d.c.close();}
// ---------- 3. cloud sync with the strict mock: M1 and P1 progress travel together ----------
{const A=await device('A',true,{width:400,height:900}),pa=A.p;
 await pa.goto(BASE+'m1/index.html#syllabus');await pa.waitForTimeout(400);
 await pa.evaluate(()=>document.querySelectorAll('#sylbox details').forEach(d=>d.open=true));
 await pa.selectOption('select[data-c="fe"][data-i="2"]','practised');           // guest M1 progress
 await pa.selectOption('select[data-c="nl"][data-i="3"]','done');
 await pa.goto(BASE+'m1/index.html#account');await pa.waitForTimeout(300);
 await pa.click('[data-tab="up"]');await pa.fill('#su0','Mo');await pa.fill('#su1','mo@example.com');await pa.fill('#su2','correct-horse-9');
 await pa.click('form[data-f=up] button[type=submit]');
 ok(await until(()=>pa.locator('[data-a=imp-yes]').isVisible()),'M1 guest progress triggers the import prompt');
 await pa.click('[data-a=imp-yes]');
 ok(await until(async()=>B.rowsOf('mo@example.com','maths_objective_progress').length===2),'both M1 objectives reached the database');
 const rows=B.rowsOf('mo@example.com','maths_objective_progress');
 ok(rows.some(r=>r.chapter==='fe'&&r.objective_code==='4.1.3'&&r.status==='practised')&&rows.some(r=>r.chapter==='nl'&&r.objective_code==='4.4.4'&&r.status==='done'),'rows have the right chapter, objective code and status');
 // P1 progress added from the P1 hub on the same device goes up too, without disturbing M1 rows
 await pa.goto(BASE+'index.html#syllabus');await pa.waitForTimeout(500);
 await pa.evaluate(()=>document.querySelectorAll('#sylbox details').forEach(d=>d.open=true));
 await pa.selectOption('select[data-c="q"][data-i="0"]','done');
 ok(await until(async()=>B.rowsOf('mo@example.com','maths_objective_progress').length===3),'P1 objective saved alongside M1 rows');
 // second device, opens the M1 hub, sees the M1 progress
 const Bd=await device('B',true,{width:400,height:900}),pb=Bd.p;
 await pb.goto(BASE+'m1/index.html#account');await pb.waitForTimeout(400);
 await pb.click('[data-tab="in"]').catch(()=>{});
 const f=pb.locator('form[data-f=in]');await f.locator('input[type=email]').fill('mo@example.com');await f.locator('input[type=password]').fill('correct-horse-9');await f.locator('button[type=submit]').click();
 ok(await until(async()=>{const l=await lo(pb);return l.fe&&l.fe[2]==='practised'&&l.nl&&l.nl[3]==='done'&&l.q&&l.q[0]==='done';}),'second device receives M1 and P1 progress');
 await pb.goto(BASE+'m1/index.html#home');await pb.waitForTimeout(500);
 ok((await pb.textContent('#stats')).includes('1 / 20'),'M1 dashboard on device B counts only M1 completions (1 / 20)');
 // M1 change on B must reach A without erasing P1
 await pb.goto(BASE+'m1/index.html#syllabus');await pb.waitForTimeout(300);
 await pb.evaluate(()=>document.querySelectorAll('#sylbox details').forEach(d=>d.open=true));
 await pb.selectOption('select[data-c="ew"][data-i="0"]','learning');
 ok(await until(async()=>B.rowsOf('mo@example.com','maths_objective_progress').length===4),'device B M1 change saved');
 ok(B.rowsOf('mo@example.com','maths_objective_progress').some(r=>r.chapter==='q'&&r.status==='done'),'P1 row still present after M1 edits');
 ok(errs.length===0,'no script errors during cloud flow: '+errs);
 await A.c.close();await Bd.c.close();}
await br.close();
console.log(`m1_test: ${pass} passed, ${fail} failed`);process.exit(fail?1:0);
})();
