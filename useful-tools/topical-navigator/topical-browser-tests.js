"use strict";
const assert=require("node:assert/strict");
const http=require("node:http");
const fs=require("node:fs");
const path=require("node:path");
const {chromium}=require("playwright");
const ROOT=path.resolve(__dirname,"../..");
const PORT=8766;
const MIME={".html":"text/html",".js":"application/javascript",".css":"text/css",".json":"application/json",".svg":"image/svg+xml"};
const server=http.createServer((req,res)=>{
 const pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
 const file=path.resolve(ROOT,"."+pathname);
 if(!file.startsWith(ROOT)){res.writeHead(403);return res.end("Forbidden");}
 fs.readFile(file,(err,buf)=>{if(err){res.writeHead(404);return res.end("Not found");}res.writeHead(200,{"Content-Type":MIME[path.extname(file)]||"application/octet-stream"});res.end(buf);});
});
(async()=>{
 await new Promise(resolve=>server.listen(PORT,"127.0.0.1",resolve));
 const browser=await chromium.launch({headless:true});
 let passed=0;
 const check=(condition,label)=>{assert.ok(condition,label);passed++;console.log("PASS",label);};
 try{
  const context=await browser.newContext({viewport:{width:1280,height:900}});
  await context.route("**/supabase-js@*/**",route=>route.abort());
  await context.route(/fonts\.(googleapis|gstatic)/,route=>route.abort());
  const page=await context.newPage(),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.goto("http://127.0.0.1:"+PORT+"/index.html");
  check(await page.locator(".links a").filter({hasText:"Past Papers"}).count()===0,"Past Papers is removed from the home-page primary navigation");
  check(await page.locator(".past-paper-launch").count()===0,"large past-paper promotion is removed from below the subject cards");
  await page.goto("http://127.0.0.1:"+PORT+"/useful-tools/index.html");
  const liveReferenceCount=await page.evaluate(()=>window.StudyHubTopicalQuestionMap.records.length);
  check(liveReferenceCount>0,"topical map exposes a non-empty reference set");
  check(await page.locator("#topical-reference-count").textContent()===(liveReferenceCount.toLocaleString("en-US")+" mapped question references"),"Useful Tools card displays the exact live topical map reference count");
  const livePaperCount=await page.evaluate(()=>window.StudyHubPaperCatalogue.length);
  check(livePaperCount>0,"paper catalogue exposes indexed component records");
  check(await page.locator("#topical-paper-count").textContent()===(livePaperCount.toLocaleString("en-US")+" indexed paper components"),"Useful Tools card displays the exact live paper catalogue count");
  const liveWorkloadTopicCount=await page.evaluate(()=>{
   const ids=new Set();
   Object.values(window.StudyHubWorkloadData.subjects).forEach(subject=>(subject.papers||[]).forEach(paper=>paper.chapters.forEach(chapter=>chapter.topics.forEach(topic=>ids.add(topic.id)))));
   return ids.size;
  });
  check(liveWorkloadTopicCount>0,"Workload Manager exposes a non-empty syllabus topic tree");
  check(await page.locator("#workload-topic-count").textContent()===(liveWorkloadTopicCount.toLocaleString("en-US")+" syllabus topics"),"Useful Tools card displays the exact live Workload Manager topic count");
  const liveArchiveRange=await page.evaluate(()=>{
   const years=window.StudyHubPaperCatalogue.map(p=>Number(p.year)).filter(Number.isFinite);
   return "20"+Math.min(...years)+"–20"+Math.max(...years);
  });
  check(await page.locator("#topical-archive-range").textContent()===(liveArchiveRange+" paper archive"),"Useful Tools card displays the archive range derived from the live catalogue");

  check(await page.locator(".wtcard[data-kind=\"past-papers\"]").count()===1&&await page.locator(".wtcard[data-kind=\"past-papers\"]").getAttribute("href")==="../past-papers/index.html","Past Paper Finder appears as a single Useful Tools card");
  check(await page.locator(".wtlinks a").filter({hasText:"Past Papers"}).count()===0,"Past Papers is removed from the Useful Tools top navigation");
  await page.goto("http://127.0.0.1:"+PORT+"/useful-tools/topical-navigator/index.html");
  check((await page.title()).includes("Topical Past Paper Navigator"),"navigator page loads");
  check(await page.locator(".tn-bank-card").count()===3,"three independently sourced external topical banks are listed");
  const externalBankText=(await page.locator(".tn-bank-panel").innerText()).toLowerCase();
  check(!/\b\d[\d,]*\s+(questions|papers|chapters)\b/.test(externalBankText),"external bank catalogue quantities are not presented as permanent verified counts");
  check(externalBankText.includes("independent external collections"),"external banks are clearly distinguished from StudyHub-verified mappings");
  check(await page.locator("#tn-archive-years").textContent()===(liveArchiveRange+" paper archive"),"Topical Navigator hero displays the archive range derived from the live catalogue");
  check(await page.locator("#tn-archive-filter-years").textContent()===("Archive: "+liveArchiveRange+" · available indexed sessions"),"Topical Navigator filter note displays the same live archive range");
  check(await page.locator("#tn-subject option").count()===3,"all three subjects are available");
  check(await page.locator("#tn-component").count()===0,"component filter is removed");
  check(await page.locator("#tn-paper option").count()===2,"Maths P1 and Mechanics routes are available");
  check(await page.locator("#tn-chapter option").count()===9&&await page.locator("#tn-topic").isHidden()&&await page.locator("#tn-chapter").locator("option").nth(1).textContent().then(t=>t.includes("Quadratics")),"Maths P1 exposes its eight syllabus areas directly as chapter choices without a duplicate topic selector");
  await page.selectOption("#tn-paper","p4");
  check(await page.locator("#tn-chapter option").count()===6&&await page.locator("#tn-topic").isHidden()&&await page.locator("#tn-chapter").locator("option").nth(1).textContent().then(t=>t.includes("Forces and equilibrium"))&&await page.locator("#tn-chapter").locator("option").nth(5).textContent().then(t=>t.includes("Energy, work and power")),"Maths Mechanics exposes its five syllabus areas directly as chapter choices without a duplicate topic selector");
  await page.selectOption("#tn-chapter","9709-p4-4.2");
  check(await page.locator(".tn-result").count()>0&&(await page.locator("#tn-question-results").textContent()).includes("Kinematics of motion in a straight line"),"Maths Mechanics chapter filtering returns the mapped kinematics questions");
  await page.selectOption("#tn-paper","p1");
  check((await page.locator("#tn-syllabus-count").textContent()).includes("8 syllabus topics"),"selected syllabus coverage count is visible");
  check(await page.locator(".tn-archive-card").count()>0,"indexed paper catalogue populates full-paper archive");
  check(await page.locator(".tn-result").count()===724,"default Maths P1 includes all mapped questions across the audited 2017–2026 variants, including 2017 F/M /12, M/J /11–/13 and O/N /11–/13 plus all audited 2018–2026 variants");
  await page.selectOption("#tn-year","24");
  await page.selectOption("#tn-session","w");
  const onMathsP1Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===32&&["9709/11/O/N/24 Q1","9709/12/O/N/24 Q1","9709/13/O/N/24 Q1"].every(code=>onMathsP1Text.includes(code))&&!onMathsP1Text.includes("9709/15/O/N/24"),"Maths P1 October/November 2024 exposes all 32 questions across the three verified variants");
  const onMathsP1V11=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/11/O/N/24 Q1",exact:true})});
  check(await onMathsP1V11.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w24_qp_11.pdf","Maths P1 O/N 2024 /11 opens its matching direct QP");
  const onMathsP1V12=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/12/O/N/24 Q1",exact:true})});
  check(await onMathsP1V12.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w24_qp_12.pdf","Maths P1 O/N 2024 /12 opens its matching direct QP");
  const onMathsP1V13=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/13/O/N/24 Q1",exact:true})});
  check(await onMathsP1V13.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w24_qp_13.pdf","Maths P1 O/N 2024 /13 opens its matching direct QP");
  await page.selectOption("#tn-session","m");
  const fmMathsP1Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===11&&fmMathsP1Text.includes("9709/12/F/M/24 Q1"),"Maths P1 February/March 2024 exposes all eleven mapped questions for variant 12");
  const fmMathsP1Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/12/F/M/24 Q1",exact:true})});
  check(await fmMathsP1Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m24_qp_12.pdf","Maths P1 February/March 2024 opens its matching direct question paper");
  await page.selectOption("#tn-session","s");
  const mathsP1M24Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===32&&["9709/11/M/J/24 Q1","9709/12/M/J/24 Q1","9709/13/M/J/24 Q1"].every(code=>mathsP1M24Text.includes(code))&&!mathsP1M24Text.includes("9709/15/M/J/24"),"Maths P1 May/June 2024 shows the three verified variants and all 32 mapped questions");
  const mathsP1V11=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/11/M/J/24 Q1",exact:true})});
  check(await mathsP1V11.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s24_qp_11.pdf","Maths P1 /11 M/J 2024 opens its matching direct question paper");
  const mathsP1V12=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/12/M/J/24 Q1",exact:true})});
  check(await mathsP1V12.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s24_qp_12.pdf","existing Maths P1 /12 M/J 2024 mapping opens the exact QP rather than its former PaperStreak page");
  const mathsP1V13=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/13/M/J/24 Q1",exact:true})});
  check(await mathsP1V13.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s24_qp_13.pdf","Maths P1 /13 M/J 2024 opens its matching direct question paper");

  await page.selectOption("#tn-subject","physics");
  check(await page.locator("#tn-paper option").count()===3,"Physics offers Paper 1, Paper 2 and Paper 3 directly in the Paper selector");
  check(await page.locator("#tn-paper option").nth(0).textContent().then(t=>t.includes("Paper 1")&&t.includes("MCQ")),"Physics Paper 1 is labelled as MCQ");
  check(await page.locator("#tn-paper option").nth(1).textContent().then(t=>t.includes("Paper 2")&&t.includes("Structured")),"Physics Paper 2 is labelled as structured questions");
  check(await page.locator("#tn-paper option").nth(2).textContent().then(t=>t.includes("Paper 3")&&t.includes("Practical")),"Physics Paper 3 is labelled as practical");
  check(await page.locator("#tn-question-type").count()===0,"no separate Question Type control is rendered");
  check(await page.locator("#tn-chapter option").count()===12,"Physics Paper 1 exposes all eleven AS theory chapters");
  check(await page.locator("#tn-topic option").count()===39,"Physics Paper 1 exposes all 38 individual AS theory topics, including the labelled legacy entries");
  check((await page.locator("#tn-syllabus-count").textContent()).includes("38 individual topics"),"Physics Paper 1 syllabus coverage count is visible");
  await page.selectOption("#tn-chapter","physics-as-1");
  await page.selectOption("#tn-topic","9702-as-1.1");
  await page.selectOption("#tn-year","25");
  await page.selectOption("#tn-session","s");
  const mjPhysicsP1Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===14&&["9702/11/M/J/25 Q1","9702/12/M/J/25 Q1","9702/13/M/J/25 Q1","9702/14/M/J/25 Q1","9702/12/M/J/25 Q3"].every(code=>mjPhysicsP1Text.includes(code)),"Physics Paper 1 chapter-1 results include all four May/June variants and retain the /12 Q3 cross-chapter 1+4 reference; chapter-level mappings do not claim exact subtopic classification");
  await page.selectOption("#tn-session","m");
  const fmPhysicsP1Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===2&&fmPhysicsP1Text.includes("9702/12/F/M/25 Q2Multiple Choice")&&fmPhysicsP1Text.includes("9702/12/F/M/25 Q12Multiple Choice")&&!fmPhysicsP1Text.includes("9702/12/F/M/25 Q1Multiple Choice"),"Physics Paper 1 February/March 2025 maps only Q2 and Q12 to measurement chapter 1; Q1 is work as a scalar and belongs to chapter 5");
  await page.selectOption("#tn-session","s");
  check((await page.locator("#tn-question-results").textContent()).includes("/12/")&&!((await page.locator("#tn-question-results").textContent()).includes("/22/")),"Paper 1 results contain Paper 1 references only");
  check((await page.locator("#tn-subject-label").textContent()).includes("Paper 1 · Multiple Choice"),"results heading identifies Physics Paper 1 accurately");
  check((await page.locator("#tn-archive-results").textContent()).includes("9702/12")&&!((await page.locator("#tn-archive-results").textContent()).includes("9702/22")),"Paper 1 archive contains MCQ papers only");
  await page.selectOption("#tn-session","w");
  const onPhysicsP1Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===12&&["9702/11/O/N/25 Q1","9702/12/O/N/25 Q2","9702/12/O/N/25 Q3","9702/12/O/N/25 Q4","9702/13/O/N/25 Q1","9702/14/O/N/25 Q1"].every(code=>onPhysicsP1Text.includes(code))&&!onPhysicsP1Text.includes("9702/12/O/N/25 Q1"),"Physics Paper 1 October/November chapter-1 matches include all four variants with corrected variant-12 classification");
  await page.selectOption("#tn-session","s");
  check((await page.locator("#tn-question-results").textContent()).includes("9702/11/M/J/25 Q1")&&(await page.locator("#tn-question-results").textContent()).includes("9702/12/M/J/25 Q1")&&(await page.locator("#tn-question-results").textContent()).includes("9702/13/M/J/25 Q1")&&(await page.locator("#tn-question-results").textContent()).includes("9702/14/M/J/25 Q1"),"Paper 1 question numbering and all mapped May/June variants are correct");
  await page.selectOption("#tn-chapter","all");
   await page.selectOption("#tn-topic","all");
   await page.selectOption("#tn-year","24");
   await page.selectOption("#tn-session","s");
   const physicsP1MJ24Text=await page.locator("#tn-question-results").textContent();
   check(await page.locator(".tn-result").count()===120&&["9702/11/M/J/24 Q1","9702/12/M/J/24 Q1","9702/13/M/J/24 Q1"].every(code=>physicsP1MJ24Text.includes(code)),"Physics Paper 1 M/J 2024 exposes all 120 MCQs across variants 11, 12 and 13");
   const physicsP1MJ24V11=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/11/M/J/24 Q1",exact:true})});
   check(await physicsP1MJ24V11.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s24_qp_11.pdf","Physics P1 M/J 2024 /11 opens its matching direct QP");
   const physicsP1MJ24V13=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/13/M/J/24 Q1",exact:true})});
   check(await physicsP1MJ24V13.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s24_qp_13.pdf","Physics P1 M/J 2024 /13 opens its matching direct QP");
   await page.selectOption("#tn-session","m");
   const physicsP1FM24Text=await page.locator("#tn-question-results").textContent();
   check(await page.locator(".tn-result").count()===40&&physicsP1FM24Text.includes("9702/12/F/M/24 Q1")&&physicsP1FM24Text.includes("9702/12/F/M/24 Q40"),"Physics Paper 1 F/M 2024 exposes all 40 MCQs for variant 12");
   const physicsP1FM24Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/12/F/M/24 Q1",exact:true})});
   check(await physicsP1FM24Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m24_qp_12.pdf","Physics P1 F/M 2024 opens its matching direct QP");
   await page.selectOption("#tn-year","24");
   await page.selectOption("#tn-session","w");
   const physicsP1ON24Text=await page.locator("#tn-question-results").textContent();
   check(await page.locator(".tn-result").count()===120&&["9702/11/O/N/24 Q1","9702/12/O/N/24 Q1","9702/13/O/N/24 Q1"].every(code=>physicsP1ON24Text.includes(code)),"Physics Paper 1 O/N 2024 exposes all 120 MCQs across variants 11, 12 and 13");
   const physicsP1ON24V11=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/11/O/N/24 Q1",exact:true})});
   check(await physicsP1ON24V11.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_11.pdf","Physics P1 O/N 2024 /11 opens its matching direct QP");
   const physicsP1ON24V12=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/12/O/N/24 Q1",exact:true})});
   check(await physicsP1ON24V12.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_12.pdf","Physics P1 O/N 2024 /12 opens its matching direct QP");
   const physicsP1ON24V13=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/13/O/N/24 Q1",exact:true})});
   check(await physicsP1ON24V13.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_13.pdf","Physics P1 O/N 2024 /13 opens its matching direct QP");
   await page.selectOption("#tn-year","25");
   await page.selectOption("#tn-session","s");
   await page.selectOption("#tn-chapter","physics-as-1");
   await page.selectOption("#tn-topic","9702-as-1.1");
   const p1Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/12/M/J/25 Q1",exact:true})});
  check(await p1Card.count()===1,"Paper 1 question card is uniquely identified");
  const p1qp=await p1Card.locator('a:has-text("Open question paper")').getAttribute("href");
  check(p1qp==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_12.pdf","Paper 1 opens its own matching question paper PDF");
  await page.selectOption("#tn-paper","p2");
  check((await page.locator("#tn-subject-label").textContent()).includes("Paper 2 · AS Structured"),"results heading identifies Physics Paper 2 accurately");
  check(await page.locator("#tn-chapter option").count()===12,"Physics Paper 2 shares the correct AS theory syllabus chapters");
  await page.selectOption("#tn-chapter","all");
  await page.selectOption("#tn-topic","all");
  await page.selectOption("#tn-year","24");
  await page.selectOption("#tn-session","m");
  const fmPhysicsP2Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===8&&["9702/22/F/M/24 Q1","9702/22/F/M/24 Q8"].every(code=>fmPhysicsP2Text.includes(code)),"Physics Paper 2 F/M 2024 exposes all eight mapped structured questions");
  const fmPhysicsP2Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/22/F/M/24 Q1",exact:true})});
  check(await fmPhysicsP2Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m24_qp_22.pdf","Physics P2 F/M 2024 opens its matching direct QP");
  await page.selectOption("#tn-session","s");
  const mjPhysicsP2Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===20&&["9702/21/M/J/24 Q1","9702/22/M/J/24 Q1","9702/23/M/J/24 Q1"].every(code=>mjPhysicsP2Text.includes(code)),"Physics Paper 2 M/J 2024 exposes all 20 mapped questions across variants 21, 22 and 23");
  for(const component of ["21","22","23"]){
   const card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/"+component+"/M/J/24 Q1",exact:true})});
   check(await card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s24_qp_"+component+".pdf","Physics P2 M/J 2024 /"+component+" opens its matching direct QP");
  }
  await page.selectOption("#tn-session","w");
  const onPhysicsP2Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===20&&["9702/21/O/N/24 Q1","9702/22/O/N/24 Q1","9702/23/O/N/24 Q1"].every(code=>onPhysicsP2Text.includes(code)),"Physics Paper 2 O/N 2024 exposes all 20 mapped questions across variants 21, 22 and 23");
  for(const component of ["21","22","23"]){
   const card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/"+component+"/O/N/24 Q1",exact:true})});
   check(await card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_"+component+".pdf","Physics P2 O/N 2024 /"+component+" opens its matching direct QP");
  }


  await page.selectOption("#tn-year","23");
  await page.selectOption("#tn-session","m");
  const fmPhysicsP2_23=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===7&&fmPhysicsP2_23.includes("9702/22/F/M/23 Q1")&&fmPhysicsP2_23.includes("9702/22/F/M/23 Q7"),"Physics P2 F/M 2023 exposes all seven mapped questions");
  const fmPhysicsP2_23Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/22/F/M/23 Q1",exact:true})});
  check(await fmPhysicsP2_23Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m23_qp_22.pdf","Physics P2 F/M 2023 opens its matching direct QP");
  await page.selectOption("#tn-session","s");
  const mjPhysicsP2_23=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===23&&["9702/21/M/J/23 Q1","9702/22/M/J/23 Q1","9702/23/M/J/23 Q1"].every(code=>mjPhysicsP2_23.includes(code)),"Physics P2 M/J 2023 exposes all 23 mapped questions across variants 21, 22 and 23");
  for(const component of ["21","22","23"]){
   const card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/"+component+"/M/J/23 Q1",exact:true})});
   check(await card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_"+component+".pdf","Physics P2 M/J 2023 /"+component+" opens its matching direct QP");
  }
  await page.selectOption("#tn-session","w");
  const onPhysicsP2_23=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===22&&["9702/21/O/N/23 Q1","9702/22/O/N/23 Q1","9702/23/O/N/23 Q1"].every(code=>onPhysicsP2_23.includes(code)),"Physics P2 O/N 2023 exposes all 22 mapped questions across variants 21, 22 and 23");
  for(const component of ["21","22","23"]){
   const card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/"+component+"/O/N/23 Q1",exact:true})});
   check(await card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_"+component+".pdf","Physics P2 O/N 2023 /"+component+" opens its matching direct QP");
  }
  await page.selectOption("#tn-year","25");
  await page.selectOption("#tn-session","s");
  await page.selectOption("#tn-chapter","physics-as-1");
  await page.selectOption("#tn-topic","9702-as-1.1");
  check(await page.locator(".tn-result").count()===1&&(await page.locator("#tn-question-results").textContent()).includes("/22/")&&!((await page.locator("#tn-question-results").textContent()).includes("/12/")),"Physics Paper 2 selection returns structured questions only");
  check((await page.locator("#tn-archive-results").textContent()).includes("9702/22")&&!((await page.locator("#tn-archive-results").textContent()).includes("9702/12")),"Paper 2 archive contains structured papers only");
  const p2Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/22/M/J/25 Q1",exact:true})});
  check(await p2Card.count()===1,"Paper 2 question card is uniquely identified");
  await page.selectOption("#tn-session","m");
  check(await page.locator(".tn-result").count()===1&&(await page.locator("#tn-question-results").textContent()).includes("9702/22/F/M/25 Q1"),"Physics Paper 2 February/March 2025 variant 22 is mapped to the correct chapter");
  await page.selectOption("#tn-session","s");
  await page.selectOption("#tn-chapter","physics-as-2");
  await page.selectOption("#tn-topic","9702-as-2.1");
  check((await page.locator("#tn-question-results").textContent()).includes("9702/21/M/J/25 Q1"),"Physics Paper 2 May/June 2025 variant 21 is mapped under kinematics");
  await page.selectOption("#tn-chapter","physics-as-1");
  await page.selectOption("#tn-topic","9702-as-1.1");
  await page.selectOption("#tn-session","w");
  await page.selectOption("#tn-chapter","physics-as-2");
  await page.selectOption("#tn-topic","9702-as-2.1");
  const onP2Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===3&&["9702/21/O/N/25 Q1","9702/23/O/N/25 Q1","9702/24/O/N/25 Q1"].every(code=>onP2Text.includes(code)),"Physics Paper 2 October/November variants 21, 23 and 24 return their mapped kinematics questions");
  await page.selectOption("#tn-session","s");
  await page.selectOption("#tn-chapter","physics-as-1");
  await page.selectOption("#tn-topic","9702-as-1.1");
  const p2qp=await p2Card.locator('a:has-text("Open question paper")').getAttribute("href");
  check(p2qp==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_22.pdf","Paper 2 opens its own matching question paper PDF");
  await page.selectOption("#tn-subject","cs");
  await page.selectOption("#tn-year","20");
  await page.selectOption("#tn-session","w");
  await page.selectOption("#tn-paper","p2");
  const cs9608P2Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===15&&["9608/21/O/N/20 Q5","9608/22/O/N/20 Q5","9608/23/O/N/20 Q5"].every(code=>cs9608P2Text.includes(code)),"legacy 9608 Paper 2 shows all 15 audited questions across /21, /22 and /23");
  await page.selectOption("#tn-topic","9608-p2-2.2.3");
  const cs9608FilesText=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===3&&["9608/21/O/N/20 Q3","9608/22/O/N/20 Q1","9608/22/O/N/20 Q5"].every(code=>cs9608FilesText.includes(code)),"legacy 9608 file-handling filter finds all three mapped file-processing questions");
  await page.selectOption("#tn-topic","all");
  await page.selectOption("#tn-year","22");
  await page.selectOption("#tn-session","s");
  await page.selectOption("#tn-paper","p1");
  const mj22CS1Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===23&&["9618/11/M/J/22 Q1","9618/12/M/J/22 Q1","9618/13/M/J/22 Q1"].every(code=>mj22CS1Text.includes(code)),"9618 May/June 2022 Paper 1 exposes all 23 mapped questions across variants 11, 12 and 13");
  const mj22CS1Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9618/11/M/J/22 Q1",exact:true})});
  check(await mj22CS1Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://files.askzbot.com/papers/cie/9618/2022-jun/qp-11.pdf","9618 May/June 2022 Paper 1 question card opens its matching direct QP");
  await page.selectOption("#tn-paper","p2");
  const mj22CS2Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===25&&["9618/21/M/J/22 Q1","9618/22/M/J/22 Q1","9618/23/M/J/22 Q1"].every(code=>mj22CS2Text.includes(code)),"9618 May/June 2022 Paper 2 exposes all 25 mapped questions across variants 21, 22 and 23");
  const mj22CS2Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9618/21/M/J/22 Q1",exact:true})});
  check(await mj22CS2Card.locator('a:has-text("Open insert")').getAttribute("href")==="https://files.askzbot.com/papers/cie/9618/2022-jun/in-21.pdf","9618 May/June 2022 Paper 2 exposes the matching insert separately");
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p3");
  check((await page.locator("#tn-subject-label").textContent()).includes("Paper 3 · Advanced Practical"),"results heading identifies Physics Paper 3 accurately");
  check(await page.locator("#tn-chapter option").count()===4,"Physics Paper 3 exposes its practical syllabus chapters");
  check((await page.locator("#tn-archive-results").textContent()).includes("9702/33")&&!((await page.locator("#tn-archive-results").textContent()).includes("9702/22")),"Paper 3 archive contains practical papers only");
  const initialP3Matches=await page.locator(".tn-result").allTextContents();
  check(initialP3Matches.length>0&&initialP3Matches.every(text=>text.includes("9702/3")&&/\/(?:18|19|20|21|22|23|24|25|26) Q[12]/.test(text)),"Paper 3 initial matches contain only verified 2019–2026 practical question references");
  await page.selectOption("#tn-paper","p2");
  await page.selectOption("#tn-chapter","physics-as-1");
  await page.selectOption("#tn-topic","9702-as-1.1");
  await page.selectOption("#tn-year","25");
  await page.selectOption("#tn-session","s");
  check((await page.locator("#tn-question-results").textContent()).includes("9702/22/M/J/25 Q1"),"Paper 2 question reference remains correctly mapped");
  const mistakeHref=await page.locator('.tn-result a:has-text("Log a mistake")').first().getAttribute("href");
  check(mistakeHref.includes("subject=physics")&&mistakeHref.includes("paper=p1-p2")&&mistakeHref.includes("topic=9702-as-1.1")&&mistakeHref.includes("addMistake=1"),"mistake link resolves to combined AS theory workload syllabus");
  check(mistakeHref.includes("questionRef="),"mistake link carries the exact question reference");

  await page.selectOption("#tn-chapter","physics-as-4");
  await page.selectOption("#tn-topic","9702-as-4.1");
  check((await page.locator("#tn-question-results").textContent()).includes("Q2"),"changing topic updates the matching question");
  await page.selectOption("#tn-year","18");
  const year18FilteredResults=await page.locator(".tn-result").allTextContents();
  check(year18FilteredResults.length>0&&year18FilteredResults.every(text=>text.includes("/M/J/18")),"year filter switches results to matching 2018 M/J questions only");

  await page.selectOption("#tn-subject","maths");
  check(await page.locator("#tn-question-type").count()===0,"no separate question-type filter exists for Maths");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","25");
  await page.selectOption("#tn-session","s");
  check((await page.locator("#tn-archive-results").textContent()).includes("9709/12"),"Maths full-paper archive is available");
  const mj2025Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===42&&["9709/11/M/J/25","9709/12/M/J/25","9709/13/M/J/25","9709/15/M/J/25"].every(code=>mj2025Text.includes(code)),"Maths M/J 2025 shows all 42 mapped P1 questions across components 11, 12, 13 and 15");
  await page.selectOption("#tn-session","w");
  const on2025Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===43&&on2025Text.includes("9709/11/O/N/25 Q1")&&on2025Text.includes("9709/12/O/N/25 Q1")&&on2025Text.includes("9709/13/O/N/25 Q1")&&on2025Text.includes("9709/15/O/N/25 Q1"),"Maths October/November 2025 shows all 43 mapped questions across variants 11, 12, 13 and 15");
  await page.selectOption("#tn-session","s");
  check((await page.locator("#tn-question-results").textContent()).includes("9709/12/M/J/25 Q1"),"Maths question reference uses the correct paper code");
  check(await page.locator(".tn-result").count()===42,"Maths M/J 2025 retains all 42 mapped P1 references after session reselection");
  await page.selectOption("#tn-paper","p4");
  await page.selectOption("#tn-year","24");
  const mechanicsMJ24Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===21&&["9709/41/M/J/24 Q1","9709/42/M/J/24 Q1","9709/43/M/J/24 Q1"].every(code=>mechanicsMJ24Text.includes(code)),"Maths Mechanics M/J 2024 shows all 21 mapped questions across variants 41, 42 and 43");
  const mechanicsMJ24V41=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/41/M/J/24 Q1",exact:true})});
  check(await mechanicsMJ24V41.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s24_qp_41.pdf","Maths Mechanics M/J 2024 /41 opens its matching direct QP");
  const mechanicsMJ24V42=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/42/M/J/24 Q1",exact:true})});
  check(await mechanicsMJ24V42.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s24_qp_42.pdf","existing Mechanics M/J 2024 /42 now opens the exact direct QP");
  const mechanicsMJ24V43=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/43/M/J/24 Q1",exact:true})});
  check(await mechanicsMJ24V43.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s24_qp_43.pdf","Maths Mechanics M/J 2024 /43 opens its matching direct QP");
  await page.selectOption("#tn-session","m");
  check(await page.locator(".tn-result").count()===7&&(await page.locator("#tn-question-results").textContent()).includes("9709/42/F/M/24 Q1"),"Maths Mechanics F/M 2024 has seven mapped questions");
  const mechanicsFM24=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/42/F/M/24 Q1",exact:true})});
  check(await mechanicsFM24.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m24_qp_42.pdf","Maths Mechanics F/M 2024 opens its matching direct QP");
  await page.selectOption("#tn-session","w");
  const mechanicsON24Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===22&&["9709/41/O/N/24 Q1","9709/42/O/N/24 Q1","9709/43/O/N/24 Q1"].every(code=>mechanicsON24Text.includes(code)),"Maths Mechanics O/N 2024 shows all 22 questions across variants 41, 42 and 43");
  const mechanicsON24V41=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/41/O/N/24 Q1",exact:true})});
  check(await mechanicsON24V41.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w24_qp_41.pdf","Maths Mechanics O/N 2024 /41 opens its matching direct QP");
  const mechanicsON24V42=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/42/O/N/24 Q1",exact:true})});
  check(await mechanicsON24V42.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w24_qp_42.pdf","Maths Mechanics O/N 2024 /42 opens its matching direct QP");
  const mechanicsON24V43=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/43/O/N/24 Q1",exact:true})});
  check(await mechanicsON24V43.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w24_qp_43.pdf","Maths Mechanics O/N 2024 /43 opens its matching direct QP");
  await page.selectOption("#tn-session","s");
  await page.selectOption("#tn-year","25");
  const mjMechanicsText=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===28&&["9709/41/M/J/25 Q1","9709/42/M/J/25 Q1","9709/43/M/J/25 Q1","9709/45/M/J/25 Q1"].every(code=>mjMechanicsText.includes(code)),"Maths Mechanics May/June 2025 shows all 28 mapped questions across variants 41, 42, 43 and 45");
  await page.selectOption("#tn-session","m");
  check(await page.locator(".tn-result").count()===7&&(await page.locator("#tn-question-results").textContent()).includes("9709/42/F/M/25 Q1"),"Maths Mechanics February/March 2025 has seven mapped questions");
  await page.selectOption("#tn-session","w");
  const onMechanicsText=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===28&&["9709/41/O/N/25 Q1","9709/42/O/N/25 Q1","9709/43/O/N/25 Q1","9709/45/O/N/25 Q1"].every(code=>onMechanicsText.includes(code)),"Maths Mechanics October/November 2025 shows all 28 mapped questions across variants 41, 42, 43 and 45");
  await page.selectOption("#tn-session","s");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","25");
  await page.selectOption("#tn-session","m");
  check(await page.locator(".tn-result").count()===11&&(await page.locator("#tn-question-results").textContent()).includes("9709/12/F/M/25 Q1"),"Maths February/March 2025 Paper 12 shows all eleven mapped questions");
  await page.selectOption("#tn-session","s");
  await page.selectOption("#tn-chapter","9709-p1-1.3");
  check(await page.locator(".tn-result").count()>=1&&(await page.locator("#tn-question-results").textContent()).includes("9709/12/M/J/25 Q8"),"Maths coordinate geometry topic includes its audited question across the expanded variant set");

  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p3");
  check(await page.locator("#tn-chapter option").count()===4,"Physics Paper 3 exposes its three practical-skill areas");
  await page.selectOption("#tn-chapter","physics-p3-1");
  check(await page.locator("#tn-topic option").count()===5,"Physics Paper 3 exposes the four measurement and manipulation skills");
  await page.selectOption("#tn-topic","9702-p3-1.3");
  await page.selectOption("#tn-year","25");
  await page.selectOption("#tn-session","m");
  const fmP3Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===2&&fmP3Text.includes("9702/33/F/M/25 Q1")&&fmP3Text.includes("9702/33/F/M/25 Q2"),"Physics Paper 3 February/March variant 33 maps both questions to measurement skills");
  await page.selectOption("#tn-session","s");
  await page.selectOption("#tn-chapter","physics-p3-2");
  await page.selectOption("#tn-topic","9702-p3-2.3");
  const mjP3GraphText=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===7&&["9702/31/M/J/25 Q1","9702/32/M/J/25 Q1","9702/33/M/J/25 Q1","9702/34/M/J/25 Q1","9702/35/M/J/25 Q1","9702/37/M/J/25 Q1","9702/38/M/J/25 Q1"].every(code=>mjP3GraphText.includes(code)),"Physics Paper 3 May/June variants 31–35, 37 and 38 map Q1 to graph construction");
  await page.selectOption("#tn-session","w");
  const onP3GraphText=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===7&&["9702/31/O/N/25 Q1","9702/33/O/N/25 Q1","9702/34/O/N/25 Q1","9702/35/O/N/25 Q1","9702/36/O/N/25 Q1","9702/37/O/N/25 Q1","9702/38/O/N/25 Q1"].every(code=>onP3GraphText.includes(code)),"Physics Paper 3 October/November variants 31 and 33–38 map Q1 to graph construction");

  
   await page.selectOption("#tn-year","24");
   await page.selectOption("#tn-session","m");
   await page.selectOption("#tn-chapter","physics-p3-1");
   await page.selectOption("#tn-topic","9702-p3-1.3");
   const fmP3_24=await page.locator("#tn-question-results").textContent();
   check(await page.locator(".tn-result").count()===2&&["9702/33/F/M/24 Q1","9702/33/F/M/24 Q2"].every(code=>fmP3_24.includes(code)),"Physics P3 F/M 2024 /33 exposes both practical questions");
   const fmP3_24Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/33/F/M/24 Q1",exact:true})});
   check(await fmP3_24Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m24_qp_33.pdf","Physics P3 F/M 2024 opens its direct QP");
   await page.selectOption("#tn-session","s");
   await page.selectOption("#tn-chapter","physics-p3-2");
   await page.selectOption("#tn-topic","9702-p3-2.3");
   const mjP3_24=await page.locator("#tn-question-results").textContent();
   check(await page.locator(".tn-result").count()===5&&["9702/31/M/J/24 Q1","9702/32/M/J/24 Q1","9702/33/M/J/24 Q1","9702/34/M/J/24 Q1","9702/35/M/J/24 Q1"].every(code=>mjP3_24.includes(code)),"Physics P3 M/J 2024 exposes all five verified practical variants");
   const mjP3_24Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/31/M/J/24 Q1",exact:true})});
   check(await mjP3_24Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s24_qp_31.pdf","Physics P3 M/J 2024 /31 opens its direct QP");
   await page.selectOption("#tn-session","w");
   const onP3_24=await page.locator("#tn-question-results").textContent();
   check(await page.locator(".tn-result").count()===5&&["9702/31/O/N/24 Q1","9702/33/O/N/24 Q1","9702/34/O/N/24 Q1","9702/35/O/N/24 Q1","9702/36/O/N/24 Q1"].every(code=>onP3_24.includes(code)),"Physics P3 O/N 2024 exposes all five verified practical variants");
   const onP3_24Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/36/O/N/24 Q1",exact:true})});
   check(await onP3_24Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_36.pdf","Physics P3 O/N 2024 /36 opens its direct QP");
await page.selectOption("#tn-subject","cs");
  await page.selectOption("#tn-paper","p1");
  check(await page.locator("#tn-chapter option").count()===9,"Computer Science Paper 1 exposes all eight syllabus chapters");
  check(await page.locator("#tn-topic option").count()===19,"Computer Science Paper 1 exposes all 18 individual syllabus topics");
  await page.selectOption("#tn-year","24");
  await page.selectOption("#tn-session","s");
  const csP1MJ24Text=await page.locator("#tn-question-results").textContent();
   check(await page.locator(".tn-result").count()===23&&["9618/11/M/J/24 Q8","9618/12/M/J/24 Q8","9618/13/M/J/24 Q7"].every(code=>csP1MJ24Text.includes(code)),"CS Paper 1 May/June 2024 shows all 23 audited questions across /11, /12 and /13");
  await page.selectOption("#tn-year","23");
  await page.selectOption("#tn-session","s");
  const csP1MJ23Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===20&&["9618/11/M/J/23 Q6","9618/12/M/J/23 Q7","9618/13/M/J/23 Q7"].every(code=>csP1MJ23Text.includes(code)),"CS Paper 1 May/June 2023 shows all 20 audited questions across /11, /12 and /13");
  await page.selectOption("#tn-session","w");
  const csP1ON23Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===27&&["9618/11/O/N/23 Q9","9618/12/O/N/23 Q9","9618/13/O/N/23 Q9"].every(code=>csP1ON23Text.includes(code)),"CS Paper 1 October/November 2023 shows all 27 source-verified questions across /11, /12 and /13");


  await page.selectOption("#tn-year","22");
  await page.selectOption("#tn-session","w");
  const csP1ON22Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===29&&["9618/11/O/N/22 Q9","9618/12/O/N/22 Q10","9618/13/O/N/22 Q10"].every(code=>csP1ON22Text.includes(code)),"CS Paper 1 October/November 2022 shows all 29 audited questions across /11, /12 and /13");
  await page.selectOption("#tn-topic","9618-p1-1.1");
  const csP1ON22Data=await page.locator("#tn-question-results").textContent();
  check(["9618/11/O/N/22 Q1","9618/12/O/N/22 Q2","9618/13/O/N/22 Q9"].every(code=>csP1ON22Data.includes(code)),"CS Paper 1 O/N 2022 data-representation filter finds all three audited variants");
  await page.selectOption("#tn-topic","all");
  await page.selectOption("#tn-chapter","all");
  await page.selectOption("#tn-year","21");
  await page.selectOption("#tn-session","s");
  const csP1MJ21Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===24&&["9618/11/M/J/21 Q8","9618/12/M/J/21 Q8","9618/13/M/J/21 Q8"].every(code=>csP1MJ21Text.includes(code)),"CS Paper 1 May/June 2021 shows all 24 questions across /11, /12 and /13");
  await page.selectOption("#tn-topic","9618-p1-4.3");
  const csP1MJ21Cpu=await page.locator("#tn-question-results").textContent();
  check(["9618/11/M/J/21 Q3","9618/12/M/J/21 Q4","9618/13/M/J/21 Q3"].every(code=>csP1MJ21Cpu.includes(code)),"CS Paper 1 M/J 2021 instruction-set filter finds all three variants");
  await page.selectOption("#tn-topic","all");
  await page.selectOption("#tn-chapter","all");
  await page.selectOption("#tn-year","21");
  await page.selectOption("#tn-session","w");
  const csP1ON21Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===24&&["9618/11/O/N/21 Q8","9618/12/O/N/21 Q8","9618/13/O/N/21 Q8"].every(code=>csP1ON21Text.includes(code)),"CS Paper 1 October/November 2021 shows all 24 questions across /11, /12 and /13");
  await page.selectOption("#tn-topic","9618-p1-4.3");
  const csP1ON21Cpu=await page.locator("#tn-question-results").textContent();
  check(["9618/11/O/N/21 Q6","9618/12/O/N/21 Q8","9618/13/O/N/21 Q6"].every(code=>csP1ON21Cpu.includes(code)),"CS Paper 1 O/N 2021 instruction-set filter finds all three variants");
  await page.selectOption("#tn-topic","all");
  await page.selectOption("#tn-chapter","all");
  await page.selectOption("#tn-year","24");
  await page.selectOption("#tn-session","w");
  await page.selectOption("#tn-paper","p2");
  await page.selectOption("#tn-topic","all");
  await page.selectOption("#tn-chapter","all");
  await page.selectOption("#tn-year","21");
  await page.selectOption("#tn-session","s");
  const csP2MJ21Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===22&&["9618/21/M/J/21 Q7","9618/22/M/J/21 Q8","9618/23/M/J/21 Q7"].every(code=>csP2MJ21Text.includes(code)),"CS Paper 2 May/June 2021 shows all 22 questions across /21, /22 and /23");
  await page.selectOption("#tn-topic","9618-p2-10.4");
  const csP2MJ21Adt=await page.locator("#tn-question-results").textContent();
  check(["9618/21/M/J/21 Q6","9618/22/M/J/21 Q3","9618/23/M/J/21 Q6"].every(code=>csP2MJ21Adt.includes(code)),"CS Paper 2 M/J 2021 ADT filter finds linked-list and tree implementations");
  await page.selectOption("#tn-topic","all");
  await page.selectOption("#tn-chapter","all");
  await page.selectOption("#tn-year","24");
  await page.selectOption("#tn-session","w");
  const csP2ON24Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===24&&["9618/21/O/N/24 Q8","9618/22/O/N/24 Q8","9618/23/O/N/24 Q8"].every(code=>csP2ON24Text.includes(code)),"CS Paper 2 October/November 2024 shows all 24 questions across /21, /22 and /23");
  await page.selectOption("#tn-year","23");
  const csP2ON23Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===24&&["9618/21/O/N/23 Q8","9618/22/O/N/23 Q8","9618/23/O/N/23 Q8"].every(code=>csP2ON23Text.includes(code)),"CS Paper 2 October/November 2023 shows all 24 questions across /21, /22 and /23");
  await page.selectOption("#tn-topic","9618-p2-10.4");
  const csP2ON23Adt=await page.locator("#tn-question-results").textContent();
  check(["9618/21/O/N/23 Q3","9618/22/O/N/23 Q3","9618/23/O/N/23 Q3"].every(code=>csP2ON23Adt.includes(code)),"CS Paper 2 O/N 2023 ADT filter finds stack, linked-list and queue implementations");
  await page.selectOption("#tn-topic","all");
  await page.selectOption("#tn-chapter","all");
  await page.selectOption("#tn-year","22");
  const csP2ON22Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===23&&["9618/21/O/N/22 Q8","9618/22/O/N/22 Q8","9618/23/O/N/22 Q7"].every(code=>csP2ON22Text.includes(code)),"CS Paper 2 October/November 2022 shows all 23 audited questions across /21, /22 and /23");
  await page.selectOption("#tn-topic","9618-p2-10.4");
  const csP2ON22Adt=await page.locator("#tn-question-results").textContent();
  check(["9618/21/O/N/22 Q4","9618/22/O/N/22 Q3","9618/23/O/N/22 Q4"].every(code=>csP2ON22Adt.includes(code)),"CS Paper 2 O/N 2022 ADT filter finds linked-list, stack and queue variants");
  await page.selectOption("#tn-topic","all");
  await page.selectOption("#tn-chapter","all");
  await page.selectOption("#tn-year","21");
  await page.selectOption("#tn-session","w");
  const csP2ON21Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===18&&["9618/21/O/N/21 Q6","9618/22/O/N/21 Q6","9618/23/O/N/21 Q6"].every(code=>csP2ON21Text.includes(code)),"CS Paper 2 October/November 2021 shows all 18 audited questions across /21, /22 and /23");
  await page.selectOption("#tn-topic","9618-p2-10.2");
  const csP2ON21Arrays=await page.locator("#tn-question-results").textContent();
  check(["9618/21/O/N/21 Q6","9618/22/O/N/21 Q6","9618/23/O/N/21 Q6"].every(code=>csP2ON21Arrays.includes(code)),"CS Paper 2 O/N 2021 2D-array filter finds all three touchscreen variants");
  await page.selectOption("#tn-year","24");
  await page.selectOption("#tn-topic","all");
  await page.selectOption("#tn-chapter","all");
  await page.selectOption("#tn-session","s");
  await page.selectOption("#tn-year","23");
  const csP2MJ23Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===24&&["9618/21/M/J/23 Q8","9618/22/M/J/23 Q8","9618/23/M/J/23 Q8"].every(code=>csP2MJ23Text.includes(code)),"CS Paper 2 May/June 2023 shows all 24 questions across /21, /22 and /23");
  await page.selectOption("#tn-topic","9618-p2-10.4");
  const csP2MJ23Adt=await page.locator("#tn-question-results").textContent();
  check(["9618/22/M/J/23 Q3","9618/23/M/J/23 Q3"].every(code=>csP2MJ23Adt.includes(code)),"CS Paper 2 M/J 2023 ADT filter finds queue and stack implementations");
  await page.selectOption("#tn-year","24");
  await page.selectOption("#tn-session","w");
  await page.selectOption("#tn-topic","all");
  await page.selectOption("#tn-chapter","all");

  await page.selectOption("#tn-topic","9618-p2-10.4");
  const csP2ON24Adt=await page.locator("#tn-question-results").textContent();
  check(["9618/22/O/N/24 Q3","9618/23/O/N/24 Q3"].every(code=>csP2ON24Adt.includes(code)),"CS Paper 2 O/N 2024 ADT filter finds both stack and linked-list implementations");


  await page.selectOption("#tn-paper","p2");
  check(await page.locator("#tn-chapter option").count()===5&&await page.locator("#tn-topic option").count()===13,"Computer Science Paper 2 exposes all four chapters and twelve individual topics");
  await page.selectOption("#tn-year","25");
  await page.selectOption("#tn-session","s");
  check(await page.locator(".tn-result").count()===21,"Computer Science Paper 2 2025 has 21 mapped questions across variants 21, 22 and 23");
  await page.selectOption("#tn-topic","9618-p2-10.4");
  const csP2adtText=await page.locator("#tn-question-results").textContent();
   check(["9618/21/M/J/25 Q5","9618/22/M/J/25 Q6","9618/23/M/J/25 Q2"].every(code=>csP2adtText.includes(code)),"Computer Science Paper 2 ADT topic filter finds all three mapped 2025 variants");
  await page.selectOption("#tn-topic","all");
  await page.selectOption("#tn-chapter","all");
  await page.selectOption("#tn-year","24");
  const csP2MJ24Text=await page.locator("#tn-question-results").textContent();
   check(await page.locator(".tn-result").count()===24&&["9618/21/M/J/24 Q8","9618/22/M/J/24 Q8","9618/23/M/J/24 Q8"].every(code=>csP2MJ24Text.includes(code)),"Computer Science Paper 2 May/June 2024 shows all 24 questions across /21, /22 and /23");
  await page.selectOption("#tn-topic","9618-p2-10.2");
  check(["9618/21/M/J/24 Q3","9618/22/M/J/24 Q3","9618/23/M/J/24 Q3"].every(code=>csP2MJ24Text.includes(code)),"Computer Science Paper 2 array topic finds all three 2024 M/J variants");
  await page.selectOption("#tn-topic","all");
  await page.selectOption("#tn-chapter","all");
  await page.selectOption("#tn-year","25");
  await page.selectOption("#tn-session","s");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","25");
  await page.selectOption("#tn-session","s");
  await page.selectOption("#tn-topic","9618-p1-1.2a");
  check(await page.locator(".tn-result").count()===2&&(await page.locator("#tn-question-results").textContent()).includes("9618/11/M/J/25 Q3")&&(await page.locator("#tn-question-results").textContent()).includes("9618/13/M/J/25 Q1"),"CS graphics topic finds the /11 bitmap and /13 image-representation questions");
  await page.selectOption("#tn-topic","all");
  await page.selectOption("#tn-chapter","all");
  check(await page.locator(".tn-result").count()===22&&(await page.locator("#tn-question-results").textContent()).includes("9618/13/M/J/25 Q7"),"CS Paper 1 M/J 2025 shows all 22 mapped questions across /11, /12 and /13");
  check((await page.locator("#tn-question-results").textContent()).includes("9618/12/M/J/25 Q1"),"CS question reference uses the correct paper code");
  await page.locator("#tn-search").fill("CPU");
  check(await page.locator(".tn-result").count()===3&&(await page.locator("#tn-question-results").textContent()).includes("9618/13/M/J/25 Q2"),"CPU search finds all three audited 2025 Paper 1 CPU questions");
  await page.locator("#tn-search").fill("");
  await page.selectOption("#tn-topic","9618-p1-4.1");
  check((await page.locator("#tn-question-results").textContent()).includes("9618/11/M/J/25 Q6")&&(await page.locator("#tn-question-results").textContent()).includes("9618/12/M/J/25 Q1")&&(await page.locator("#tn-question-results").textContent()).includes("9618/13/M/J/25 Q2"),"CS CPU topic filter finds all three mapped CPU questions");
  const csqp=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(csqp.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s25_qp_11.pdf"),"CS question paper links include the audited M/J /11 direct PDF");

  await page.selectOption("#tn-topic","all");
  await page.selectOption("#tn-chapter","all");
  await page.selectOption("#tn-year","25");
  await page.selectOption("#tn-session","s");
  check(await page.locator(".tn-result").count()===22&&(await page.locator("#tn-question-results").textContent()).includes("9618/13/M/J/25 Q7"),"CS Paper 1 M/J 2025 shows eight /11, seven /12 and seven /13 questions");
  await page.selectOption("#tn-session","w");
  const onCsP1Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===29&&["9618/11/O/N/25 Q10","9618/12/O/N/25 Q11","9618/13/O/N/25 Q8"].every(code=>onCsP1Text.includes(code)),"CS Paper 1 O/N 2025 shows all 29 audited questions across /11, /12 and /13");
  await page.selectOption("#tn-paper","p2");
  await page.selectOption("#tn-topic","all");
  const onCsP2Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===24&&["9618/21/O/N/25 Q8","9618/22/O/N/25 Q8","9618/23/O/N/25 Q8"].every(code=>onCsP2Text.includes(code)),"CS Paper 2 O/N 2025 shows all 24 audited questions across /21, /22 and /23");
  await page.selectOption("#tn-topic","9618-p2-10.4");
  const csP2onAdtText=await page.locator("#tn-question-results").textContent();
  check(csP2onAdtText.includes("9618/23/O/N/25 Q3"),"CS Paper 2 O/N ADT filter finds the stack implementation question");



  await page.selectOption("#tn-year","18");
  await page.selectOption("#tn-session","s");
  check(await page.locator("#tn-legacy-note").isVisible(),"legacy Computer Science syllabus warning is visible");
  check((await page.locator("#tn-archive-results").textContent()).includes("Legacy 9608"),"pre-2021 CS papers are labelled as legacy");
  await page.selectOption("#tn-year","20");
  await page.selectOption("#tn-session","w");
  check(await page.locator("#tn-paper option").count()===4,"legacy 9608 exposes its four distinct papers in the Paper selector");
  await page.selectOption("#tn-paper","p1");
  check(await page.locator("#tn-chapter option").count()===9&&await page.locator("#tn-topic option").count()===27&&await page.locator("#tn-topic option").nth(1).textContent().then(t=>t.includes("1.1.1")&&t.includes("Number representation")),"legacy 9608 Paper 1 displays its own eight chapters and 26 syllabus topics");
  const cs9608P1Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===22&&["9608/11/O/N/20 Q8","9608/12/O/N/20 Q7","9608/13/O/N/20 Q7"].every(code=>cs9608P1Text.includes(code)),"legacy 9608 Paper 1 shows all 22 audited questions across /11, /12 and /13");
  await page.selectOption("#tn-topic","9608-p1-1.1.1");
  const cs9608NumberText=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===3&&["9608/11/O/N/20 Q6","9608/12/O/N/20 Q1","9608/13/O/N/20 Q5"].every(code=>cs9608NumberText.includes(code)),"legacy 9608 number-representation filter finds the three audited papers");
  await page.selectOption("#tn-topic","9608-p1-1.1.5");
  const cs9608CompressionText=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===2&&["9608/12/O/N/20 Q2","9608/13/O/N/20 Q7"].every(code=>cs9608CompressionText.includes(code)),"legacy 9608 compression filter finds the RLE and image-compression questions");
  await page.selectOption("#tn-paper","p2");
  check(await page.locator("#tn-chapter option").count()===5&&await page.locator("#tn-topic option").count()===17&&await page.locator("#tn-topic option").nth(1).textContent().then(t=>t.includes("2.1.1")&&t.includes("Algorithms")),"legacy 9608 Paper 2 displays its own four chapters and 16 syllabus topics");
  await page.selectOption("#tn-paper","p3");
  check(await page.locator("#tn-topic option").count()===22,"legacy 9608 Paper 3 displays its 21 Advanced Theory topics");
  await page.selectOption("#tn-paper","p4");
  check(await page.locator("#tn-topic option").count()===15,"legacy 9608 Paper 4 displays its 14 Further Problem-solving topics");


  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-year","21");
  await page.selectOption("#tn-session","w");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","23");
  await page.selectOption("#tn-session","w");
  const physics23OnText=await page.locator("#tn-question-results").textContent();
  check(physics23OnText.includes("9702/11/O/N/23 Q1")&&physics23OnText.includes("9702/11/O/N/23 Q40"),"Physics 2023 O/N Paper 1 variant 11 exposes the complete Q1–Q40 mapped range");
  const physics23OnLinks=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(physics23OnLinks.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_11.pdf"),"Physics 9702/11 O/N/23 opens its exact direct question paper");
  check(physics23OnText.includes("9702/13/O/N/23 Q1")&&physics23OnText.includes("9702/13/O/N/23 Q40"),"Physics 2023 O/N Paper 1 variant 13 exposes its independently mapped Q1–Q40 range");
  check(physics23OnLinks.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_13.pdf"),"Physics 9702/13 O/N/23 opens its exact direct question paper");

  await page.selectOption("#tn-session","s");
  const physics23MjText=await page.locator("#tn-question-results").textContent();
  const physics23MjLinks=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===120&&["11","12","13"].every(component=>physics23MjText.includes("9702/"+component+"/M/J/23 Q1")&&physics23MjText.includes("9702/"+component+"/M/J/23 Q40")),"Physics 2023 M/J Paper 1 exposes all 120 questions across variants 11, 12 and 13");
  check(["11","12","13"].every(component=>physics23MjLinks.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_"+component+".pdf")),"all three Physics 9702 M/J/23 P1 variants open their matching direct question papers");

  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p3");
  await page.selectOption("#tn-year","23");
  await page.selectOption("#tn-session","all");
  const physicsP3_2023Text=await page.locator("#tn-question-results").textContent();
  const physicsP3_2023Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const physicsP3_2023Components=[["m","33"],["s","31"],["s","32"],["s","33"],["s","34"],["s","35"],["w","31"],["w","33"],["w","34"],["w","35"],["w","36"]];
  check(await page.locator(".tn-result").count()===22&&physicsP3_2023Components.every(([session,component])=>physicsP3_2023Text.includes("9702/"+component+"/"+(session==="m"?"F/M":session==="s"?"M/J":"O/N")+"/23 Q1")&&physicsP3_2023Text.includes("9702/"+component+"/"+(session==="m"?"F/M":session==="s"?"M/J":"O/N")+"/23 Q2")),"Physics 2023 Paper 3 exposes both practical questions across all eleven catalogue components");
  check(physicsP3_2023Components.every(([session,component])=>physicsP3_2023Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_"+session+"23_qp_"+component+".pdf")),"all eleven Physics 9702 2023 P3 components open their exact direct question papers");

  await page.selectOption("#tn-paper","p3");
  await page.selectOption("#tn-year","22");
  await page.selectOption("#tn-session","all");
  const physicsP3_2022Text=await page.locator("#tn-question-results").textContent();
  const physicsP3_2022Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const physicsP3_2022Components=[["m","33"],["s","31"],["s","32"],["s","33"],["s","34"],["s","35"],["w","31"],["w","33"],["w","34"],["w","35"],["w","36"]];
  check(await page.locator(".tn-result").count()===22&&physicsP3_2022Components.every(([session,component])=>physicsP3_2022Text.includes("9702/"+component+"/"+(session==="m"?"F/M":session==="s"?"M/J":"O/N")+"/22 Q1")&&physicsP3_2022Text.includes("9702/"+component+"/"+(session==="m"?"F/M":session==="s"?"M/J":"O/N")+"/22 Q2")),"Physics 2022 Paper 3 exposes both practical questions across all eleven catalogue components");
  check(physicsP3_2022Components.every(([session,component])=>physicsP3_2022Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_"+session+"22_qp_"+component+".pdf")),"all eleven Physics 9702 2022 P3 components open their exact direct question papers");

  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","22");
  await page.selectOption("#tn-session","all");
  const physicsP1_2022Text=await page.locator("#tn-question-results").textContent();
  const physicsP1_2022Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const physicsP1_2022Components=[["m","12"],["s","11"],["s","12"],["s","13"],["w","11"],["w","12"],["w","13"]];
  check(await page.locator(".tn-result").count()===280&&physicsP1_2022Components.every(([session,component])=>physicsP1_2022Text.includes("9702/"+component+"/"+(session==="m"?"F/M":session==="s"?"M/J":"O/N")+"/22 Q1")&&physicsP1_2022Text.includes("9702/"+component+"/"+(session==="m"?"F/M":session==="s"?"M/J":"O/N")+"/22 Q40")),"Physics 2022 P1 exposes all 280 questions across F/M, M/J and O/N variants");
  check(physicsP1_2022Components.every(([session,component])=>physicsP1_2022Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_"+session+"22_qp_"+component+".pdf")),"all seven Physics 9702 2022 P1 variants open their exact direct question papers");

  await page.selectOption("#tn-paper","p2");
  await page.selectOption("#tn-year","22");
  await page.selectOption("#tn-session","all");
  const physicsP2_2022Text=await page.locator("#tn-question-results").textContent();
  const physicsP2_2022Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const physicsP2_2022Components=[["m","22",7],["s","21",7],["s","22",7],["s","23",7],["w","21",6],["w","22",7],["w","23",6]];
  check(await page.locator(".tn-result").count()===47&&physicsP2_2022Components.every(([session,component,count])=>physicsP2_2022Text.includes("9702/"+component+"/"+(session==="m"?"F/M":session==="s"?"M/J":"O/N")+"/22 Q1")&&physicsP2_2022Text.includes("9702/"+component+"/"+(session==="m"?"F/M":session==="s"?"M/J":"O/N")+"/22 Q"+count)),"Physics 2022 P2 exposes all 47 structured questions across seven catalogue components");
  check(physicsP2_2022Components.every(([session,component])=>physicsP2_2022Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_"+session+"22_qp_"+component+".pdf")),"all seven Physics 9702 2022 P2 components open their exact direct question papers");

  await page.selectOption("#tn-subject","maths");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","22");
  await page.selectOption("#tn-session","all");
  const mathsP1_2022Text=await page.locator("#tn-question-results").textContent();
  const mathsP1_2022Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const mathsP1_2022Components=[["m","12",11],["s","11",10],["s","12",11],["s","13",11],["w","11",11],["w","12",11],["w","13",11]];
  check(await page.locator(".tn-result").count()===76&&mathsP1_2022Components.every(([session,component,count])=>mathsP1_2022Text.includes("9709/"+component+"/"+(session==="m"?"F/M":session==="s"?"M/J":"O/N")+"/22 Q1")&&mathsP1_2022Text.includes("9709/"+component+"/"+(session==="m"?"F/M":session==="s"?"M/J":"O/N")+"/22 Q"+count)),"Maths 2022 P1 exposes all 76 questions across seven catalogue components");
  check(mathsP1_2022Components.every(([session,component])=>mathsP1_2022Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_"+session+"22_qp_"+component+".pdf")),"all seven Maths 9709 2022 P1 variants open their exact direct question papers");

  await page.selectOption("#tn-paper","p4");
  const mathsP4_2022Text=await page.locator("#tn-question-results").textContent();
  const mathsP4_2022Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const mathsP4_2022Components=[["m","42",7],["s","41",7],["s","42",7],["s","43",7],["w","41",6],["w","42",7],["w","43",7]];
  check(await page.locator(".tn-result").count()===48&&mathsP4_2022Components.every(([session,component,count])=>mathsP4_2022Text.includes("9709/"+component+"/"+(session==="m"?"F/M":session==="s"?"M/J":"O/N")+"/22 Q1")&&mathsP4_2022Text.includes("9709/"+component+"/"+(session==="m"?"F/M":session==="s"?"M/J":"O/N")+"/22 Q"+count)),"Maths 2022 M1 exposes all 48 questions across seven catalogue components");
  check(mathsP4_2022Components.every(([session,component])=>mathsP4_2022Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_"+session+"22_qp_"+component+".pdf")),"all seven Maths 9709 2022 M1 variants open their exact direct question papers");

  await page.selectOption("#tn-subject","cs");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","26");
  await page.selectOption("#tn-session","s");
  const csP1_2026Text=await page.locator("#tn-question-results").textContent();
  const csP1_2026Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const csP1_2026Components=[["11",7],["12",8],["13",8]];
  check(await page.locator(".tn-result").count()===23&&csP1_2026Components.every(([component,count])=>csP1_2026Text.includes("9618/"+component+"/M/J/26 Q1")&&csP1_2026Text.includes("9618/"+component+"/M/J/26 Q"+count)),"CS 2026 M/J Paper 1 exposes all 23 questions across variants 11, 12 and 13");
  check(csP1_2026Components.every(([component])=>csP1_2026Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s26_qp_"+component+".pdf")),"all three CS 2026 Paper 1 variants open their exact direct question papers");

  await page.selectOption("#tn-paper","p2");
  const csP2_2026Text=await page.locator("#tn-question-results").textContent();
  const csP2_2026Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const csP2_2026Components=[["21",9],["22",6],["23",8]];
  check(await page.locator(".tn-result").count()===23&&csP2_2026Components.every(([component,count])=>csP2_2026Text.includes("9618/"+component+"/M/J/26 Q1")&&csP2_2026Text.includes("9618/"+component+"/M/J/26 Q"+count)),"CS 2026 M/J Paper 2 exposes all 23 questions across variants 21, 22 and 23");
  check(csP2_2026Components.every(([component])=>csP2_2026Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s26_qp_"+component+".pdf")),"all three CS 2026 Paper 2 variants open their exact direct question papers");

  await page.selectOption("#tn-subject","maths");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","26");
  await page.selectOption("#tn-session","s");
  const mathsP1_2026Text=await page.locator("#tn-question-results").textContent();
  const mathsP1_2026Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const mathsP1_2026Components=[["11",11],["12",10],["13",11],["15",12]];
  check(await page.locator(".tn-result").count()===44&&mathsP1_2026Components.every(([component,count])=>mathsP1_2026Text.includes("9709/"+component+"/M/J/26 Q1")&&mathsP1_2026Text.includes("9709/"+component+"/M/J/26 Q"+count)),"Maths 2026 M/J P1 exposes all 44 questions across four variants");
  check(mathsP1_2026Components.every(([component])=>mathsP1_2026Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s26_qp_"+component+".pdf")),"all four Maths 2026 P1 variants open their exact direct question papers");

  await page.selectOption("#tn-paper","p4");
  const mathsM1_2026Text=await page.locator("#tn-question-results").textContent();
  const mathsM1_2026Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const mathsM1_2026Components=[["41",6],["42",7],["43",7],["45",5]];
  check(await page.locator(".tn-result").count()===27&&mathsM1_2026Components.every(([component,count])=>mathsM1_2026Text.includes("9709/"+component+"/M/J/26 Q1")&&mathsM1_2026Text.includes("9709/"+component+"/M/J/26 Q"+count)),"Maths 2026 M/J M1 exposes all 27 questions across four variants");
  check(mathsM1_2026Components.every(([component])=>mathsM1_2026Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s26_qp_"+component+".pdf")),"all four Maths 2026 M1 variants open their exact direct question papers");

  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","26");
  await page.selectOption("#tn-session","s");
  const physicsP1_2026Text=await page.locator("#tn-question-results").textContent();
  const physicsP1_2026Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const physicsP1_2026Components=["11","12","13","14"];
  check(await page.locator(".tn-result").count()===160&&physicsP1_2026Components.every(component=>physicsP1_2026Text.includes("9702/"+component+"/M/J/26 Q1")&&physicsP1_2026Text.includes("9702/"+component+"/M/J/26 Q40")),"Physics 2026 M/J P1 exposes all 160 MCQs across variants 11–14");
  check(physicsP1_2026Components.every(component=>physicsP1_2026Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_"+component+".pdf")),"all four Physics 2026 P1 variants open their exact direct question papers");

  await page.selectOption("#tn-paper","p2");
  await page.selectOption("#tn-year","26");
  await page.selectOption("#tn-session","s");
  const physicsP2_2026Text=await page.locator("#tn-question-results").textContent();
  const physicsP2_2026Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const physicsP2_2026Components=[["21",5],["22",6],["23",5],["24",7]];
  check(await page.locator(".tn-result").count()===23&&physicsP2_2026Components.every(([component,count])=>physicsP2_2026Text.includes("9702/"+component+"/M/J/26 Q1")&&physicsP2_2026Text.includes("9702/"+component+"/M/J/26 Q"+count)),"Physics 2026 M/J P2 exposes all 23 questions across variants 21–24");
  check(physicsP2_2026Links.includes("https://dynamicpapers.com/wp-content/uploads/2026/11/9702%20Physics%20June%202026%20Question%20Paper%20%2021.pdf?dl=1")&&physicsP2_2026Components.filter(([component])=>component!=="21").every(([component])=>physicsP2_2026Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_"+component+".pdf")),"all four Physics 2026 P2 variants open their catalogue-verified direct question papers");

  await page.selectOption("#tn-paper","p3");
  const physicsP3_2026Text=await page.locator("#tn-question-results").textContent();
  const physicsP3_2026Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const physicsP3_2026Components=["31","32","33","34","35","37","38"];
  check(await page.locator(".tn-result").count()===14&&physicsP3_2026Components.every(component=>physicsP3_2026Text.includes("9702/"+component+"/M/J/26 Q1")&&physicsP3_2026Text.includes("9702/"+component+"/M/J/26 Q2")),"Physics 2026 M/J P3 exposes both practical tasks across all seven variants");
  check(physicsP3_2026Components.every(component=>physicsP3_2026Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_"+component+".pdf")),"all seven Physics 2026 P3 variants open their exact direct question papers");


  await page.selectOption("#tn-subject","maths");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","23");
  await page.selectOption("#tn-session","s");
  const mathsP1_2023Text=await page.locator("#tn-question-results").textContent();
  const mathsP1_2023Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const mathsP1_2023Components=[["11",12],["12",11],["13",10]];
  check(await page.locator(".tn-result").count()===33&&mathsP1_2023Components.every(([component,count])=>mathsP1_2023Text.includes("9709/"+component+"/M/J/23 Q1")&&mathsP1_2023Text.includes("9709/"+component+"/M/J/23 Q"+count)),"Maths 2023 M/J P1 exposes all 33 questions across variants 11–13");
  check(mathsP1_2023Components.every(([component])=>mathsP1_2023Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_qp_"+component+".pdf")),"all three Maths 2023 M/J P1 variants open their exact direct question papers");

  await page.selectOption("#tn-paper","p4");
  const mathsM1_2023Text=await page.locator("#tn-question-results").textContent();
  const mathsM1_2023Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const mathsM1_2023Components=["41","42","43"];
  check(await page.locator(".tn-result").count()===21&&mathsM1_2023Components.every(component=>mathsM1_2023Text.includes("9709/"+component+"/M/J/23 Q1")&&mathsM1_2023Text.includes("9709/"+component+"/M/J/23 Q7")),"Maths 2023 M/J Mechanics exposes all 21 questions across variants 41–43");
  check(mathsM1_2023Components.every(component=>mathsM1_2023Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_qp_"+component+".pdf")),"all three Maths 2023 M/J Mechanics variants open their exact direct question papers");


  // 2020 F/M AS coverage: verify every question and exact paper route for the first audited Maths/Physics batch.
  await page.selectOption("#tn-subject","maths");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","20");
  await page.selectOption("#tn-session","m");
  const mathsP1FM20Text=await page.locator("#tn-question-results").textContent();
  const mathsP1FM20Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/12/F/M/20 Q1",exact:true})});
  check(await page.locator(".tn-result").count()===12&&mathsP1FM20Text.includes("9709/12/F/M/20 Q12"),"Maths P1 F/M 2020 exposes all 12 questions for variant /12");
  check(await mathsP1FM20Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m20_qp_12.pdf","Maths P1 F/M 2020 /12 opens its exact direct question paper");

  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","20");
  await page.selectOption("#tn-session","m");
  const physicsP1FM20Text=await page.locator("#tn-question-results").textContent();
  const physicsP1FM20Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/12/F/M/20 Q1",exact:true})});
  check(await page.locator(".tn-result").count()===40&&physicsP1FM20Text.includes("9702/12/F/M/20 Q40"),"Physics P1 F/M 2020 exposes all 40 MCQs for variant /12");
  check(await physicsP1FM20Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m20_qp_12.pdf","Physics P1 F/M 2020 /12 opens its exact direct question paper");

  await page.selectOption("#tn-paper","p2");
  const physicsP2FM20Text=await page.locator("#tn-question-results").textContent();
  const physicsP2FM20Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/22/F/M/20 Q1",exact:true})});
  check(await page.locator(".tn-result").count()===7&&physicsP2FM20Text.includes("9702/22/F/M/20 Q7"),"Physics P2 F/M 2020 exposes all seven structured questions for variant /22");
  check(await physicsP2FM20Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m20_qp_22.pdf","Physics P2 F/M 2020 /22 opens its exact direct question paper");


  // 2020 O/N Maths must expose every variant, not a representative subset.
  await page.selectOption("#tn-subject","maths");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","20");
  await page.selectOption("#tn-session","w");
  const mathsP1ON20Text=await page.locator("#tn-question-results").textContent();
  const mathsP1ON20Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const mathsP1ON20Components=[["11",12],["12",11],["13",11]];
  check(await page.locator(".tn-result").count()===34&&mathsP1ON20Components.every(([component,count])=>mathsP1ON20Text.includes("9709/"+component+"/O/N/20 Q1")&&mathsP1ON20Text.includes("9709/"+component+"/O/N/20 Q"+count)),"Maths P1 O/N 2020 exposes all 34 questions across variants /11, /12 and /13");
  check(mathsP1ON20Components.every(([component])=>mathsP1ON20Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w20_qp_"+component+".pdf")),"all three Maths P1 O/N 2020 variants open their exact direct question papers");

  await page.selectOption("#tn-paper","p4");
  const mathsP4ON20Text=await page.locator("#tn-question-results").textContent();
  const mathsP4ON20Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const mathsP4ON20Components=[["41",7],["42",8],["43",7]];
  check(await page.locator(".tn-result").count()===22&&mathsP4ON20Components.every(([component,count])=>mathsP4ON20Text.includes("9709/"+component+"/O/N/20 Q1")&&mathsP4ON20Text.includes("9709/"+component+"/O/N/20 Q"+count)),"Maths Mechanics O/N 2020 exposes all 22 questions across variants /41, /42 and /43");
  check(mathsP4ON20Components.every(([component])=>mathsP4ON20Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w20_qp_"+component+".pdf")),"all three Maths Mechanics O/N 2020 variants open their exact direct question papers");


  // 2020 O/N Physics P1: all 3 MCQ variants and all 120 questions.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","20");
  await page.selectOption("#tn-session","w");
  const physicsP1ON20Text=await page.locator("#tn-question-results").textContent();
  const physicsP1ON20Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const physicsP1ON20Components=["11","12","13"];
  check(await page.locator(".tn-result").count()===120&&physicsP1ON20Components.every(component=>physicsP1ON20Text.includes("9702/"+component+"/O/N/20 Q1")&&physicsP1ON20Text.includes("9702/"+component+"/O/N/20 Q40")),"Physics P1 O/N 2020 exposes all 120 MCQs across variants /11, /12 and /13");
  check(physicsP1ON20Components.every(component=>physicsP1ON20Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w20_qp_"+component+".pdf")),"all three Physics P1 O/N 2020 variants open their exact direct question papers");

  // 2020 O/N Physics P2: all 3 structured variants and all 22 questions.
  await page.selectOption("#tn-paper","p2");
  const physicsP2ON20Text=await page.locator("#tn-question-results").textContent();
  const physicsP2ON20Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const physicsP2ON20Components=[["21",8],["22",7],["23",7]];
  check(await page.locator(".tn-result").count()===22&&physicsP2ON20Components.every(([component,count])=>physicsP2ON20Text.includes("9702/"+component+"/O/N/20 Q1")&&physicsP2ON20Text.includes("9702/"+component+"/O/N/20 Q"+count)),"Physics P2 O/N 2020 exposes all 22 questions across variants /21, /22 and /23");
  check(physicsP2ON20Components.every(([component])=>physicsP2ON20Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w20_qp_"+component+".pdf")),"all three Physics P2 O/N 2020 variants open their exact direct question papers");


  // 2020 O/N Physics P3: all five practical variants and both tasks per variant.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p3");
  await page.selectOption("#tn-year","20");
  await page.selectOption("#tn-session","w");
  const physicsP3ON20Text=await page.locator("#tn-question-results").textContent();
  const physicsP3ON20Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const physicsP3ON20Components=["31","33","34","35","36"];
  check(await page.locator(".tn-result").count()===10&&physicsP3ON20Components.every(component=>physicsP3ON20Text.includes("9702/"+component+"/O/N/20 Q1")&&physicsP3ON20Text.includes("9702/"+component+"/O/N/20 Q2")),"Physics P3 O/N 2020 exposes both practical tasks across all five variants /31, /33, /34, /35 and /36");
  check(physicsP3ON20Components.every(component=>physicsP3ON20Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w20_qp_"+component+".pdf")),"all five Physics P3 O/N 2020 variants open their exact direct question papers");



  // 2019 F/M Maths Mechanics: all seven questions of the /42 component.
  await page.selectOption("#tn-subject","maths");
  await page.selectOption("#tn-paper","p4");
  await page.selectOption("#tn-year","19");
  await page.selectOption("#tn-session","m");
  const mathsP4FM19Text=await page.locator("#tn-question-results").textContent();
  const mathsP4FM19Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===7&&mathsP4FM19Text.includes("9709/42/F/M/19 Q1")&&mathsP4FM19Text.includes("9709/42/F/M/19 Q7"),"Maths Mechanics F/M 2019 exposes all seven questions of variant /42");
  check(mathsP4FM19Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m19_qp_42.pdf"),"Maths Mechanics F/M 2019 /42 opens its exact direct question paper");




  // 2019 O/N Maths Mechanics: all seven questions of the /41 component.
  await page.selectOption("#tn-subject","maths");
  await page.selectOption("#tn-paper","p4");
  await page.selectOption("#tn-year","19");
  await page.selectOption("#tn-session","w");
  const mathsP4ON19Text=await page.locator("#tn-question-results").textContent();
  const mathsP4ON19Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===21&&mathsP4ON19Text.includes("9709/41/O/N/19 Q1")&&mathsP4ON19Text.includes("9709/41/O/N/19 Q7")&&mathsP4ON19Text.includes("9709/42/O/N/19 Q1")&&mathsP4ON19Text.includes("9709/42/O/N/19 Q7")&&mathsP4ON19Text.includes("9709/43/O/N/19 Q1")&&mathsP4ON19Text.includes("9709/43/O/N/19 Q7"),"Maths Mechanics O/N 2019 exposes all 21 questions across variants /41, /42 and /43");
  check(mathsP4ON19Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w19_qp_41.pdf"),"Maths Mechanics O/N 2019 /41 opens its exact direct question paper");
  check(mathsP4ON19Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w19_qp_42.pdf"),"Maths Mechanics O/N 2019 /42 opens its exact direct question paper");
  check(mathsP4ON19Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w19_qp_43.pdf"),"Maths Mechanics O/N 2019 /43 opens its exact direct question paper");

  // 2019 M/J Maths Mechanics: all seven questions of the /42 component.
  await page.selectOption("#tn-subject","maths");
  await page.selectOption("#tn-paper","p4");
  await page.selectOption("#tn-year","19");
  await page.selectOption("#tn-session","s");
  const mathsP4MJ19V42Text=await page.locator("#tn-question-results").textContent();
  const mathsP4MJ19V42Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===19&&mathsP4MJ19V42Text.includes("9709/41/M/J/19 Q1")&&mathsP4MJ19V42Text.includes("9709/42/M/J/19 Q1")&&mathsP4MJ19V42Text.includes("9709/42/M/J/19 Q7")&&mathsP4MJ19V42Text.includes("9709/43/M/J/19 Q1")&&mathsP4MJ19V42Text.includes("9709/43/M/J/19 Q6"),"Maths Mechanics M/J 2019 exposes all 19 questions across variants /41, /42 and /43");
  check(mathsP4MJ19V42Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_qp_42.pdf"),"Maths Mechanics M/J 2019 /42 opens its exact direct question paper");
  check(mathsP4MJ19V42Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_qp_43.pdf"),"Maths Mechanics M/J 2019 /43 opens its exact direct question paper");

  // The combined M/J 2019 session check above covers /41–/43; assert the remaining /41 direct QP link here.
  check(mathsP4MJ19V42Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_qp_41.pdf"),"Maths Mechanics M/J 2019 /41 opens its exact direct question paper");

  // 2020 F/M Maths Mechanics: all seven questions of the /42 component.
  await page.selectOption("#tn-subject","maths");
  await page.selectOption("#tn-paper","p4");
  await page.selectOption("#tn-year","20");
  await page.selectOption("#tn-session","m");
  const mathsP4FM20Text=await page.locator("#tn-question-results").textContent();
  const mathsP4FM20Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===7&&mathsP4FM20Text.includes("9709/42/F/M/20 Q1")&&mathsP4FM20Text.includes("9709/42/F/M/20 Q7"),"Maths Mechanics F/M 2020 exposes all seven questions of variant /42");
  check(mathsP4FM20Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m20_qp_42.pdf"),"Maths Mechanics F/M 2020 /42 opens its exact direct question paper");

  // 2020 F/M Physics P3: both practical tasks for component /33.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p3");
  await page.selectOption("#tn-year","20");
  await page.selectOption("#tn-session","m");
  const physicsP3FM20Text=await page.locator("#tn-question-results").textContent();
  const physicsP3FM20Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===2&&physicsP3FM20Text.includes("9702/33/F/M/20 Q1")&&physicsP3FM20Text.includes("9702/33/F/M/20 Q2"),"Physics P3 F/M 2020 exposes both practical tasks of variant /33");
  check(physicsP3FM20Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m20_qp_33.pdf"),"Physics P3 F/M 2020 /33 opens its exact direct question paper");
  
  // 2019 F/M Physics P3: both practical tasks for component /33.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p3");
  await page.selectOption("#tn-year","19");
  await page.selectOption("#tn-session","m");
  const physicsP3FM19Text=await page.locator("#tn-question-results").textContent();
  const physicsP3FM19Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===2&&physicsP3FM19Text.includes("9702/33/F/M/19 Q1")&&physicsP3FM19Text.includes("9702/33/F/M/19 Q2"),"Physics P3 F/M 2019 exposes both practical tasks of variant /33");
  check(physicsP3FM19Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m19_qp_33.pdf"),"Physics P3 F/M 2019 /33 opens its exact direct question paper");

  // 2019 M/J Physics P3: both practical tasks for component /31.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p3");
  await page.selectOption("#tn-year","19");
  await page.selectOption("#tn-session","s");
  const physicsP3MJ19Text=await page.locator("#tn-question-results").textContent();
  const physicsP3MJ19Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===10&&physicsP3MJ19Text.includes("9702/31/M/J/19 Q1")&&physicsP3MJ19Text.includes("9702/31/M/J/19 Q2"),"Physics P3 M/J 2019 exposes both /31 tasks alongside the mapped /32, /33, /34 and /35 tasks");
  check(physicsP3MJ19Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_31.pdf"),"Physics P3 M/J 2019 /31 opens its exact direct question paper");

  // 2019 M/J Physics P3: both practical tasks for component /32.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p3");
  await page.selectOption("#tn-year","19");
  await page.selectOption("#tn-session","s");
  const physicsP3MJ32Text=await page.locator("#tn-question-results").textContent();
  const physicsP3MJ32Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===10&&["9702/31/M/J/19 Q1","9702/31/M/J/19 Q2","9702/32/M/J/19 Q1","9702/32/M/J/19 Q2","9702/33/M/J/19 Q1","9702/33/M/J/19 Q2","9702/34/M/J/19 Q1","9702/34/M/J/19 Q2","9702/35/M/J/19 Q1","9702/35/M/J/19 Q2"].every(code=>physicsP3MJ32Text.includes(code)),"Physics P3 M/J 2019 exposes all ten practical tasks across /31–/35");
  check(physicsP3MJ32Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_32.pdf"),"Physics P3 M/J 2019 /32 opens its exact direct question paper");
  check(physicsP3MJ32Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_33.pdf"),"Physics P3 M/J 2019 /33 opens its exact direct question paper");
  check(physicsP3MJ32Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_34.pdf"),"Physics P3 M/J 2019 /34 opens its exact direct question paper");
  check(physicsP3MJ32Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_35.pdf"),"Physics P3 M/J 2019 /35 opens its exact direct question paper");

  // 2019 O/N Physics P3 /31: both practical tasks.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p3");
  await page.selectOption("#tn-year","19");
  await page.selectOption("#tn-session","w");
  const physicsP3ON19Text=await page.locator("#tn-question-results").textContent();
  const physicsP3ON19Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===10&&["9702/31/O/N/19 Q1","9702/31/O/N/19 Q2","9702/33/O/N/19 Q1","9702/33/O/N/19 Q2","9702/34/O/N/19 Q1","9702/34/O/N/19 Q2","9702/35/O/N/19 Q1","9702/35/O/N/19 Q2","9702/36/O/N/19 Q1","9702/36/O/N/19 Q2"].every(code=>physicsP3ON19Text.includes(code)),"Physics P3 O/N 2019 exposes all ten practical tasks across variants /31 and /33–/36");
  check(physicsP3ON19Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_31.pdf"),"Physics P3 O/N 2019 /31 opens its exact direct question paper");
  check(physicsP3ON19Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_33.pdf"),"Physics P3 O/N 2019 /33 opens its exact direct question paper");
  check(physicsP3ON19Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_34.pdf"),"Physics P3 O/N 2019 /34 opens its exact direct question paper");
  check(physicsP3ON19Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_35.pdf"),"Physics P3 O/N 2019 /35 opens its exact direct question paper");
  check(physicsP3ON19Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_36.pdf"),"Physics P3 O/N 2019 /36 opens its exact direct question paper");






  // 2021 F/M Maths P1 and Mechanics P4: all catalogue-listed variants.
  await page.selectOption("#tn-subject","maths");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","21");
  await page.selectOption("#tn-session","m");
  const mathsP1FM21Text=await page.locator("#tn-question-results").textContent();
  const mathsP1FM21Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===11&&mathsP1FM21Text.includes("9709/12/F/M/21 Q1")&&mathsP1FM21Text.includes("9709/12/F/M/21 Q11"),"Maths P1 F/M 2021 exposes all 11 questions of /12");
  check(mathsP1FM21Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m21_qp_12.pdf"),"Maths P1 F/M 2021 opens exact /12 QP");
  await page.selectOption("#tn-paper","p4");
  const mathsP4FM21Text=await page.locator("#tn-question-results").textContent();
  const mathsP4FM21Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===7&&mathsP4FM21Text.includes("9709/42/F/M/21 Q1")&&mathsP4FM21Text.includes("9709/42/F/M/21 Q7"),"Maths Mechanics F/M 2021 exposes all seven questions of /42");
  check(mathsP4FM21Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m21_qp_42.pdf"),"Maths Mechanics F/M 2021 opens exact /42 QP");

  // 2021 F/M Physics P1, P2 and P3: all catalogue-listed variants.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","21");
  await page.selectOption("#tn-session","m");
  const physicsP1FM21Text=await page.locator("#tn-question-results").textContent();
  const physicsP1FM21Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===40&&physicsP1FM21Text.includes("9702/12/F/M/21 Q1")&&physicsP1FM21Text.includes("9702/12/F/M/21 Q40"),"Physics P1 F/M 2021 exposes all 40 MCQs of /12");
  check(physicsP1FM21Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m21_qp_12.pdf"),"Physics P1 F/M 2021 opens exact /12 QP");
  await page.selectOption("#tn-paper","p2");
  const physicsP2FM21Text=await page.locator("#tn-question-results").textContent();
  const physicsP2FM21Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===7&&physicsP2FM21Text.includes("9702/22/F/M/21 Q1")&&physicsP2FM21Text.includes("9702/22/F/M/21 Q7"),"Physics P2 F/M 2021 exposes all seven structured questions of /22");
  check(physicsP2FM21Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m21_qp_22.pdf"),"Physics P2 F/M 2021 opens exact /22 QP");
  await page.selectOption("#tn-paper","p3");
  const physicsP3FM21Text=await page.locator("#tn-question-results").textContent();
  const physicsP3FM21Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===2&&physicsP3FM21Text.includes("9702/33/F/M/21 Q1")&&physicsP3FM21Text.includes("9702/33/F/M/21 Q2"),"Physics P3 F/M 2021 exposes both practical tasks of /33");
  check(physicsP3FM21Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m21_qp_33.pdf"),"Physics P3 F/M 2021 opens exact /33 QP");


  // 2021 M/J Maths P1: all three variants /11, /12, /13 (34 questions total).
  await page.selectOption("#tn-subject","maths");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","21");
  await page.selectOption("#tn-session","s");
  const mathsP1MJ21Text=await page.locator("#tn-question-results").textContent();
  const mathsP1MJ21Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===34&&["11","12","13"].every(component=>mathsP1MJ21Text.includes("9709/"+component+"/M/J/21 Q1"))&&mathsP1MJ21Text.includes("9709/12/M/J/21 Q12"),"Maths P1 M/J 2021 exposes all 34 questions across /11, /12 and /13");
  check(["11","12","13"].every(component=>mathsP1MJ21Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s21_qp_"+component+".pdf")),"all three Maths P1 M/J 2021 variants open their exact direct QPs");

  // 2021 M/J Maths Mechanics: all three variants /41, /42, /43 (21 questions total).
  await page.selectOption("#tn-paper","p4");
  const mathsMechanicsMJ21Text=await page.locator("#tn-question-results").textContent();
  const mathsMechanicsMJ21Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===21&&["41","42","43"].every(component=>mathsMechanicsMJ21Text.includes("9709/"+component+"/M/J/21 Q1"))&&mathsMechanicsMJ21Text.includes("9709/41/M/J/21 Q7"),"Maths Mechanics M/J 2021 exposes all 21 questions across /41, /42 and /43");
  check(["41","42","43"].every(component=>mathsMechanicsMJ21Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s21_qp_"+component+".pdf")),"all three Maths Mechanics M/J 2021 variants open their exact direct QPs");


  // 2021 M/J Physics P1: all 3 variants and all 120 MCQs.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","21");
  await page.selectOption("#tn-session","s");
  const physicsP1MJ21Text=await page.locator("#tn-question-results").textContent();
  const physicsP1MJ21Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===120&&["11","12","13"].every(component=>physicsP1MJ21Text.includes("9702/"+component+"/M/J/21 Q1")&&physicsP1MJ21Text.includes("9702/"+component+"/M/J/21 Q40")),"Physics P1 M/J 2021 exposes all 120 MCQs across /11, /12 and /13");
  check(["11","12","13"].every(component=>physicsP1MJ21Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s21_qp_"+component+".pdf")),"all three Physics P1 M/J 2021 variants open their exact direct QPs");

  // 2021 M/J Physics P2: all 3 variants and all 18 structured questions.
  await page.selectOption("#tn-paper","p2");
  const physicsP2MJ21Text=await page.locator("#tn-question-results").textContent();
  const physicsP2MJ21Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===18&&["21","22","23"].every(component=>physicsP2MJ21Text.includes("9702/"+component+"/M/J/21 Q1")&&physicsP2MJ21Text.includes("9702/"+component+"/M/J/21 Q6")),"Physics P2 M/J 2021 exposes all 18 questions across /21, /22 and /23");
  check(["21","22","23"].every(component=>physicsP2MJ21Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s21_qp_"+component+".pdf")),"all three Physics P2 M/J 2021 variants open their exact direct QPs");

  // 2021 M/J Physics P3: all five practical variants and all ten tasks.
  await page.selectOption("#tn-paper","p3");
  const physicsP3MJ21Text=await page.locator("#tn-question-results").textContent();
  const physicsP3MJ21Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const physicsP3MJ21Components=["31","32","33","34","35"];
  check(await page.locator(".tn-result").count()===10&&physicsP3MJ21Components.every(component=>physicsP3MJ21Text.includes("9702/"+component+"/M/J/21 Q1")&&physicsP3MJ21Text.includes("9702/"+component+"/M/J/21 Q2")),"Physics P3 M/J 2021 exposes both practical tasks for all five variants /31–/35");
  check(physicsP3MJ21Components.every(component=>physicsP3MJ21Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s21_qp_"+component+".pdf")),"all five Physics P3 M/J 2021 variants open their exact direct QPs");


  // 2021 O/N Maths AS: all three Pure 1 and all three Mechanics variants.
  await page.selectOption("#tn-subject","maths");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","21");
  await page.selectOption("#tn-session","w");
  await page.selectOption("#tn-chapter","all");
  const mathsP1ON21Text=await page.locator("#tn-question-results").textContent();
  const mathsP1ON21Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===32&&["11","12","13"].every(component=>mathsP1ON21Text.includes("9709/"+component+"/O/N/21 Q1")),"Maths P1 O/N 2021 exposes all 32 questions across /11, /12 and /13");
  check(["11","12","13"].every(component=>mathsP1ON21Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w21_qp_"+component+".pdf")),"all three Maths P1 O/N 2021 variants open exact direct QPs");
  await page.selectOption("#tn-paper","p4");
  const mathsP4ON21Text=await page.locator("#tn-question-results").textContent();
  const mathsP4ON21Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===20&&["41","42","43"].every(component=>mathsP4ON21Text.includes("9709/"+component+"/O/N/21 Q1")),"Maths Mechanics O/N 2021 exposes all 20 questions across /41, /42 and /43");
  check(["41","42","43"].every(component=>mathsP4ON21Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w21_qp_"+component+".pdf")),"all three Maths Mechanics O/N 2021 variants open exact direct QPs");

  // 2021 O/N Physics AS: 120 MCQs, the omitted /22 Q2, and all five P3 practical variants.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-year","21");
  await page.selectOption("#tn-session","w");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-chapter","all");
  await page.selectOption("#tn-topic","all");
  const physicsP1ON21Text=await page.locator("#tn-question-results").textContent();
  const physicsP1ON21Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const physicsP1ON21Count=await page.locator(".tn-result").count();
  const physicsP1ON21Filters=await Promise.all(["#tn-subject","#tn-paper","#tn-year","#tn-session","#tn-chapter","#tn-topic"].map(selector=>page.locator(selector).inputValue()));
  check(physicsP1ON21Count===120,"Physics P1 O/N 2021 exposes 120 MCQ references; actual="+physicsP1ON21Count+" filters="+physicsP1ON21Filters.join("|")+" sample="+physicsP1ON21Text.slice(0,180));
  check(["11","12","13"].every(component=>physicsP1ON21Text.includes("9702/"+component+"/O/N/21 Q40")),"Physics P1 O/N 2021 exposes Q40 for each of /11, /12 and /13");
  check(["11","12","13"].every(component=>physicsP1ON21Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w21_qp_"+component+".pdf")),"all three Physics P1 O/N 2021 variants open exact direct QPs");
  await page.selectOption("#tn-paper","p2");
  await page.selectOption("#tn-chapter","all");
  await page.selectOption("#tn-topic","all");
  const physicsP2ON21Text=await page.locator("#tn-question-results").textContent();
  const physicsP2ON21Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===19&&["21","22","23"].every(component=>physicsP2ON21Text.includes("9702/"+component+"/O/N/21 Q1"))&&physicsP2ON21Text.includes("9702/22/O/N/21 Q7"),"Physics P2 O/N 2021 exposes all 19 structured questions across /21, /22 and /23");
  check(["21","22","23"].every(component=>physicsP2ON21Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w21_qp_"+component+".pdf")),"all three Physics P2 O/N 2021 variants open exact direct QPs");
  check(physicsP2ON21Text.includes("9702/22/O/N/21 Q2"),"Physics P2 /22 O/N 2021 includes the previously omitted electric-field Q2");
  await page.selectOption("#tn-paper","p3");
  await page.selectOption("#tn-chapter","all");
  await page.selectOption("#tn-topic","all");
  const physicsP3ON21Text=await page.locator("#tn-question-results").textContent();
  const physicsP3ON21Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  const physicsP3ON21Components=["31","33","34","35","36"];
  check(await page.locator(".tn-result").count()===10&&physicsP3ON21Components.every(component=>physicsP3ON21Text.includes("9702/"+component+"/O/N/21 Q1")&&physicsP3ON21Text.includes("9702/"+component+"/O/N/21 Q2")),"Physics P3 O/N 2021 exposes both practical tasks for all five variants, including /36");
  check(physicsP3ON21Components.every(component=>physicsP3ON21Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w21_qp_"+component+".pdf")),"all five Physics P3 O/N 2021 variants open exact direct QPs");


  // 2022 February/March Physics AS: Paper 1 /12 is the only published P1 variant in this session.
  await page.selectOption("#tn-year","22");
  await page.selectOption("#tn-session","m");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-chapter","all");
  await page.selectOption("#tn-topic","all");
  const physicsP1FM22Text=await page.locator("#tn-question-results").textContent();
  const physicsP1FM22Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===40&&physicsP1FM22Text.includes("9702/12/F/M/22 Q1")&&physicsP1FM22Text.includes("9702/12/F/M/22 Q40"),"Physics P1 F/M 2022 exposes all 40 MCQs for variant /12");
  check(physicsP1FM22Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m22_qp_12.pdf"),"Physics P1 F/M 2022 /12 opens its exact direct question paper");



  // 2023 O/N all Maths P1 and P4 variants; navigator intentionally aggregates the regional variants under one session filter.
  await page.selectOption("#tn-subject","maths");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","23");
  await page.selectOption("#tn-session","w");
  await page.selectOption("#tn-chapter","all");
  const mathsP1ON23Text=await page.locator("#tn-question-results").textContent();
  const mathsP1ON23Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(els=>els.map(el=>el.getAttribute("href")));
  check(await page.locator(".tn-result").count()===33&&["11","12","13"].every(component=>mathsP1ON23Text.includes("9709/"+component+"/O/N/23 Q11")),"Maths P1 O/N 2023 exposes all 33 questions across variants /11, /12 and /13");
  check(["11","12","13"].every(component=>mathsP1ON23Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_qp_"+component+".pdf")),"all Maths P1 O/N 2023 variants open their exact direct QPs");

  await page.selectOption("#tn-paper","p4");
  await page.selectOption("#tn-chapter","all");
  const mathsP4ON23Text=await page.locator("#tn-question-results").textContent();
  const mathsP4ON23Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(els=>els.map(el=>el.getAttribute("href")));
  check(await page.locator(".tn-result").count()===21&&["41","42","43"].every(component=>mathsP4ON23Text.includes("9709/"+component+"/O/N/23 Q7")),"Maths Mechanics O/N 2023 exposes all 21 questions across variants /41, /42 and /43");
  check(["41","42","43"].every(component=>mathsP4ON23Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_qp_"+component+".pdf")),"all Maths Mechanics O/N 2023 variants open their exact direct QPs");

  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","23");
  await page.selectOption("#tn-session","w");
  await page.selectOption("#tn-chapter","all");
  const physicsP1ON23Text=await page.locator("#tn-question-results").textContent();
  const physicsP1ON23Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(els=>els.map(el=>el.getAttribute("href")));
  const physicsP1ON23Count=await page.locator(".tn-result").count();
  const physicsP1ON23Filters=await Promise.all(["#tn-subject","#tn-paper","#tn-year","#tn-session","#tn-chapter"].map(selector=>page.locator(selector).inputValue()));
  check(physicsP1ON23Count===120&&["11","12","13"].every(component=>physicsP1ON23Text.includes("9702/"+component+"/O/N/23 Q1")&&physicsP1ON23Text.includes("9702/"+component+"/O/N/23 Q40")),"Physics P1 O/N 2023 exposes all 120 MCQs across /11, /12 and /13; actual="+physicsP1ON23Count+" filters="+physicsP1ON23Filters.join("|"));
  check(["11","12","13"].every(component=>physicsP1ON23Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_"+component+".pdf")),"all three Physics P1 O/N 2023 variants open their exact direct QPs");


  // 2023 February/March Pakistan variants: Maths P1 /12, Mechanics /42 and Physics P1 /12.
  await page.selectOption("#tn-subject","maths");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","23");
  await page.selectOption("#tn-session","m");
  await page.selectOption("#tn-chapter","all");
  const fm23MathsP1Text=await page.locator("#tn-question-results").textContent();
  const fm23MathsP1Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(els=>els.map(el=>el.getAttribute("href")));
  check(await page.locator(".tn-result").count()===11&&fm23MathsP1Text.includes("9709/12/F/M/23 Q1")&&fm23MathsP1Text.includes("9709/12/F/M/23 Q11"),"Maths P1 F/M 2023 /12 exposes all 11 questions");
  check(fm23MathsP1Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m23_qp_12.pdf"),"Maths P1 F/M 2023 /12 opens its exact direct QP");

  await page.selectOption("#tn-paper","p4");
  await page.selectOption("#tn-chapter","all");
  const fm23MathsP4Text=await page.locator("#tn-question-results").textContent();
  const fm23MathsP4Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(els=>els.map(el=>el.getAttribute("href")));
  check(await page.locator(".tn-result").count()===7&&fm23MathsP4Text.includes("9709/42/F/M/23 Q1")&&fm23MathsP4Text.includes("9709/42/F/M/23 Q7"),"Maths Mechanics F/M 2023 /42 exposes all 7 questions");
  check(fm23MathsP4Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m23_qp_42.pdf"),"Maths Mechanics F/M 2023 /42 opens its exact direct QP");

  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","23");
  await page.selectOption("#tn-session","m");
  await page.selectOption("#tn-chapter","all");
  const fm23PhysicsP1Text=await page.locator("#tn-question-results").textContent();
  const fm23PhysicsP1Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(els=>els.map(el=>el.getAttribute("href")));
  check(await page.locator(".tn-result").count()===40&&fm23PhysicsP1Text.includes("9702/12/F/M/23 Q1")&&fm23PhysicsP1Text.includes("9702/12/F/M/23 Q40"),"Physics P1 F/M 2023 /12 exposes all 40 MCQs");
  check(fm23PhysicsP1Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m23_qp_12.pdf"),"Physics P1 F/M 2023 /12 opens its exact direct QP");


  // 2019 F/M Physics P1 /12: all forty MCQs.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","19");
  await page.selectOption("#tn-session","m");
  await page.selectOption("#tn-chapter","all");
  const fm19PhysicsP1Text=await page.locator("#tn-question-results").textContent();
  const fm19PhysicsP1Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===40&&fm19PhysicsP1Text.includes("9702/12/F/M/19 Q1")&&fm19PhysicsP1Text.includes("9702/12/F/M/19 Q40"),"Physics P1 F/M 2019 /12 exposes all forty MCQs");
  check(fm19PhysicsP1Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m19_qp_12.pdf"),"Physics P1 F/M 2019 /12 opens its exact direct question paper");


  // 2019 F/M Physics P2 /22: all seven structured questions.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p2");
  await page.selectOption("#tn-year","19");
  await page.selectOption("#tn-session","m");
  await page.selectOption("#tn-chapter","all");
  const fm19PhysicsP2Text=await page.locator("#tn-question-results").textContent();
  const fm19PhysicsP2Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===7&&fm19PhysicsP2Text.includes("9702/22/F/M/19 Q1")&&fm19PhysicsP2Text.includes("9702/22/F/M/19 Q7"),"Physics P2 F/M 2019 /22 exposes all seven structured questions");
  check(fm19PhysicsP2Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m19_qp_22.pdf"),"Physics P2 F/M 2019 /22 opens its exact direct question paper");


  // 2019 M/J Physics P1 /11: all forty MCQs.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","19");
  await page.selectOption("#tn-session","s");
  await page.selectOption("#tn-chapter","all");
  const mj19PhysicsP1Text=await page.locator("#tn-question-results").textContent();
  const mj19PhysicsP1Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===120&&mj19PhysicsP1Text.includes("9702/11/M/J/19 Q1")&&mj19PhysicsP1Text.includes("9702/11/M/J/19 Q40")&&mj19PhysicsP1Text.includes("9702/12/M/J/19 Q1")&&mj19PhysicsP1Text.includes("9702/12/M/J/19 Q40")&&mj19PhysicsP1Text.includes("9702/13/M/J/19 Q1")&&mj19PhysicsP1Text.includes("9702/13/M/J/19 Q40"),"Physics P1 M/J 2019 exposes all 120 MCQs across variants /11, /12 and /13");
  check(mj19PhysicsP1Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_11.pdf"),"Physics P1 M/J 2019 /11 opens its exact direct question paper");
  check(mj19PhysicsP1Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_12.pdf"),"Physics P1 M/J 2019 /12 opens its exact direct question paper");
  check(mj19PhysicsP1Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_13.pdf"),"Physics P1 M/J 2019 /13 opens its exact direct question paper");


  // 2019 M/J Physics P2 /21, /22 and /23: all twenty structured questions.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p2");
  await page.selectOption("#tn-year","19");
  await page.selectOption("#tn-session","s");
  await page.selectOption("#tn-chapter","all");
  const mj19PhysicsP2Text=await page.locator("#tn-question-results").textContent();
  const mj19PhysicsP2Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===20&&["9702/21/M/J/19 Q1","9702/21/M/J/19 Q7","9702/22/M/J/19 Q1","9702/22/M/J/19 Q6","9702/23/M/J/19 Q1","9702/23/M/J/19 Q7"].every(code=>mj19PhysicsP2Text.includes(code)),"Physics P2 M/J 2019 exposes all twenty structured questions across /21, /22 and /23");
  check(["9702_s19_qp_21.pdf","9702_s19_qp_22.pdf","9702_s19_qp_23.pdf"].every(file=>mj19PhysicsP2Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/"+file)),"Physics P2 M/J 2019 /21, /22 and /23 open their exact direct question papers");

  // 2019 O/N Physics P1 /11: all forty MCQs.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","19");
  await page.selectOption("#tn-session","w");
  await page.selectOption("#tn-chapter","all");
  const on19PhysicsP1Text=await page.locator("#tn-question-results").textContent();
  const on19PhysicsP1Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===120&&["9702/11/O/N/19 Q1","9702/11/O/N/19 Q40","9702/12/O/N/19 Q1","9702/12/O/N/19 Q40","9702/13/O/N/19 Q1","9702/13/O/N/19 Q40"].every(code=>on19PhysicsP1Text.includes(code)),"Physics P1 O/N 2019 exposes all 120 MCQs across variants /11, /12 and /13");
  check(["9702_w19_qp_11.pdf","9702_w19_qp_12.pdf","9702_w19_qp_13.pdf"].every(file=>on19PhysicsP1Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/"+file)),"Physics P1 O/N 2019 /11, /12 and /13 open their exact direct question papers");

  // 2018 F/M Physics P1 /12: all forty MCQs and the exact direct question paper.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","18");
  await page.selectOption("#tn-session","m");
  await page.selectOption("#tn-chapter","all");
  const fm18PhysicsP1Text=await page.locator("#tn-question-results").textContent();
  const fm18PhysicsP1Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===40&&["9702/12/F/M/18 Q1","9702/12/F/M/18 Q20","9702/12/F/M/18 Q40"].every(code=>fm18PhysicsP1Text.includes(code)),"Physics P1 F/M 2018 /12 exposes all forty MCQs");
  check(fm18PhysicsP1Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m18_qp_12.pdf"),"Physics P1 F/M 2018 /12 opens its exact direct QP");

  // 2018 F/M Physics P2 /22: all six structured questions and the exact direct question paper.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p2");
  await page.selectOption("#tn-year","18");
  await page.selectOption("#tn-session","m");
  await page.selectOption("#tn-chapter","all");
  const fm18PhysicsP2Text=await page.locator("#tn-question-results").textContent();
  const fm18PhysicsP2Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===6&&["9702/22/F/M/18 Q1","9702/22/F/M/18 Q3","9702/22/F/M/18 Q6"].every(code=>fm18PhysicsP2Text.includes(code)),"Physics P2 F/M 2018 /22 exposes all six structured questions");
  check(fm18PhysicsP2Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m18_qp_22.pdf"),"Physics P2 F/M 2018 /22 opens its exact direct QP");

  // 2018 F/M Physics P3 /33: both practical tasks and the exact direct question paper.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p3");
  await page.selectOption("#tn-year","18");
  await page.selectOption("#tn-session","m");
  await page.selectOption("#tn-chapter","all");
  const fm18PhysicsP3Text=await page.locator("#tn-question-results").textContent();
  const fm18PhysicsP3Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===2&&["9702/33/F/M/18 Q1","9702/33/F/M/18 Q2"].every(code=>fm18PhysicsP3Text.includes(code)),"Physics P3 F/M 2018 /33 exposes both practical tasks");
  check(fm18PhysicsP3Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m18_qp_33.pdf"),"Physics P3 F/M 2018 /33 opens its exact direct QP");

  // 2018 M/J Physics P1 /11, /12 and /13: all 120 MCQs and exact direct question papers.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","18");
  await page.selectOption("#tn-session","s");
  await page.selectOption("#tn-chapter","all");
  await page.selectOption("#tn-topic","all");
  const mj18PhysicsP1Text=await page.locator("#tn-question-results").textContent();
  const mj18PhysicsP1Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===120&&["9702/11/M/J/18 Q1","9702/11/M/J/18 Q40","9702/12/M/J/18 Q1","9702/12/M/J/18 Q40","9702/13/M/J/18 Q1","9702/13/M/J/18 Q20","9702/13/M/J/18 Q40"].every(code=>mj18PhysicsP1Text.includes(code)),"Physics P1 M/J 2018 exposes all 120 MCQs across /11, /12 and /13");
  check(["9702_s18_qp_11.pdf","9702_s18_qp_12.pdf","9702_s18_qp_13.pdf"].every(file=>mj18PhysicsP1Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/"+file)),"Physics P1 M/J 2018 /11, /12 and /13 open their exact direct QPs");

  // 2018 M/J Physics P2 /21, /22 and /23: all twenty-one structured questions and exact direct QPs.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p2");
  await page.selectOption("#tn-year","18");
  await page.selectOption("#tn-session","s");
  await page.selectOption("#tn-chapter","all");
  await page.selectOption("#tn-topic","all");
  const mj18PhysicsP2Text=await page.locator("#tn-question-results").textContent();
  const mj18PhysicsP2Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===21&&["9702/21/M/J/18 Q1","9702/21/M/J/18 Q7","9702/22/M/J/18 Q1","9702/22/M/J/18 Q7","9702/23/M/J/18 Q1","9702/23/M/J/18 Q7"].every(code=>mj18PhysicsP2Text.includes(code)),"Physics P2 M/J 2018 exposes all twenty-one questions across /21, /22 and /23");
  check(["9702_s18_qp_21.pdf","9702_s18_qp_22.pdf","9702_s18_qp_23.pdf"].every(file=>mj18PhysicsP2Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/"+file)),"Physics P2 M/J 2018 /21, /22 and /23 open their exact direct QPs");

  // 2018 O/N Physics P1 /12: all forty MCQs and the exact direct question paper.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","18");
  await page.selectOption("#tn-session","w");
  await page.selectOption("#tn-chapter","all");
  await page.selectOption("#tn-topic","all");
  const on18PhysicsP1Text=await page.locator("#tn-question-results").textContent();
  const on18PhysicsP1Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===120&&["9702/11/O/N/18 Q1","9702/11/O/N/18 Q40","9702/12/O/N/18 Q1","9702/12/O/N/18 Q40","9702/13/O/N/18 Q1","9702/13/O/N/18 Q20","9702/13/O/N/18 Q40"].every(code=>on18PhysicsP1Text.includes(code)),"Physics P1 O/N 2018 exposes all 120 MCQs across /11, /12 and /13");
  check(["9702_w18_qp_11.pdf","9702_w18_qp_12.pdf","9702_w18_qp_13.pdf"].every(file=>on18PhysicsP1Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/"+file)),"Physics P1 O/N 2018 /11, /12 and /13 open their exact direct QPs");

  // 2018 O/N Physics P2 /21, /22 and /23: all twenty-one structured questions and all exact direct QPs.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p2");
  await page.selectOption("#tn-year","18");
  await page.selectOption("#tn-session","w");
  await page.selectOption("#tn-chapter","all");
  const on18PhysicsP2Text=await page.locator("#tn-question-results").textContent();
  const on18PhysicsP2Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===21&&["9702/21/O/N/18 Q1","9702/21/O/N/18 Q6","9702/22/O/N/18 Q1","9702/22/O/N/18 Q8","9702/23/O/N/18 Q1","9702/23/O/N/18 Q7"].every(code=>on18PhysicsP2Text.includes(code)),"Physics P2 O/N 2018 exposes all twenty-one structured questions across /21, /22 and /23");
  check(["https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_21.pdf","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_22.pdf","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_23.pdf"].every(url=>on18PhysicsP2Links.includes(url)),"Physics P2 O/N 2018 /21, /22 and /23 open their exact direct QPs");


  // 2019 O/N Physics P2 /21, /22 and /23: all twenty-one structured questions.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p2");
  await page.selectOption("#tn-year","19");
  await page.selectOption("#tn-session","w");
  await page.selectOption("#tn-chapter","all");
  const on19PhysicsP2Text=await page.locator("#tn-question-results").textContent();
  const on19PhysicsP2Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===21&&["9702/21/O/N/19 Q1","9702/21/O/N/19 Q7","9702/22/O/N/19 Q1","9702/22/O/N/19 Q7","9702/23/O/N/19 Q1","9702/23/O/N/19 Q7"].every(code=>on19PhysicsP2Text.includes(code)),"Physics P2 O/N 2019 exposes all twenty-one structured questions across /21, /22 and /23");
  check(["9702_w19_qp_21.pdf","9702_w19_qp_22.pdf","9702_w19_qp_23.pdf"].every(file=>on19PhysicsP2Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/"+file)),"Physics P2 O/N 2019 /21, /22 and /23 open their exact direct question papers");

  // February/March 2026 AS gap closure: all five released P1/P2/P3 components.
  await page.selectOption("#tn-subject","maths");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","26");
  await page.selectOption("#tn-session","m");
  await page.selectOption("#tn-chapter","all");
  const fm26MathsP1Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===11&&["9709/12/F/M/26 Q1","9709/12/F/M/26 Q11"].every(code=>fm26MathsP1Text.includes(code)),"Maths P1 F/M 2026 /12 exposes all eleven questions");
  const fm26MathsP1Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/12/F/M/26 Q1",exact:true})});
  check(await fm26MathsP1Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m26_qp_12.pdf","Maths P1 F/M 2026 /12 opens its exact QP");
  await page.selectOption("#tn-paper","p4");
  await page.selectOption("#tn-chapter","all");
  const fm26MathsP4Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===7&&["9709/42/F/M/26 Q1","9709/42/F/M/26 Q7"].every(code=>fm26MathsP4Text.includes(code)),"Maths Mechanics F/M 2026 /42 exposes all seven questions");
  const fm26MathsP4Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/42/F/M/26 Q1",exact:true})});
  check(await fm26MathsP4Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m26_qp_42.pdf","Maths Mechanics F/M 2026 /42 opens its exact QP");

  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","26");
  await page.selectOption("#tn-session","m");
  await page.selectOption("#tn-chapter","all");
  await page.selectOption("#tn-topic","all");
  const fm26PhysicsP1Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===40&&["9702/12/F/M/26 Q1","9702/12/F/M/26 Q40"].every(code=>fm26PhysicsP1Text.includes(code)),"Physics P1 F/M 2026 /12 exposes all forty MCQs");
  const fm26PhysicsP1Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/12/F/M/26 Q1",exact:true})});
  check(await fm26PhysicsP1Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m26_qp_12.pdf","Physics P1 F/M 2026 /12 opens its exact QP");

  await page.selectOption("#tn-paper","p2");
  await page.selectOption("#tn-chapter","all");
  const fm26PhysicsP2Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===7&&["9702/22/F/M/26 Q1","9702/22/F/M/26 Q7"].every(code=>fm26PhysicsP2Text.includes(code)),"Physics P2 F/M 2026 /22 exposes all seven structured questions");
  const fm26PhysicsP2Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/22/F/M/26 Q1",exact:true})});
  check(await fm26PhysicsP2Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m26_qp_22.pdf","Physics P2 F/M 2026 /22 opens its exact QP");

  await page.selectOption("#tn-paper","p3");
  await page.selectOption("#tn-chapter","physics-p3-1");
  await page.selectOption("#tn-topic","all");
  const fm26PhysicsP3Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===2&&["9702/33/F/M/26 Q1","9702/33/F/M/26 Q2"].every(code=>fm26PhysicsP3Text.includes(code)),"Physics P3 F/M 2026 /33 exposes both practical tasks");
  const fm26PhysicsP3Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9702/33/F/M/26 Q1",exact:true})});
  check(await fm26PhysicsP3Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m26_qp_33.pdf","Physics P3 F/M 2026 /33 opens its exact QP");


  await page.selectOption("#tn-subject","maths");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","18");
  await page.selectOption("#tn-session","m");
  await page.selectOption("#tn-chapter","all");
  const fm18MathsP1Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===11&&["9709/12/F/M/18 Q1","9709/12/F/M/18 Q11","9709/12/F/M/18 Q7"].every(code=>fm18MathsP1Text.includes(code)),"Maths P1 F/M 2018 /12 exposes all eleven questions including the legacy-vector item");
  const fm18MathsP1Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/12/F/M/18 Q1",exact:true})});
  check(await fm18MathsP1Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m18_qp_12.pdf","Maths P1 F/M 2018 /12 opens its exact direct QP");


  await page.selectOption("#tn-year","17");
  await page.selectOption("#tn-session","m");
  await page.selectOption("#tn-chapter","all");
  const fm17MathsP1Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===10&&["9709/12/F/M/17 Q1","9709/12/F/M/17 Q10","9709/12/F/M/17 Q6"].every(code=>fm17MathsP1Text.includes(code)),"Maths P1 F/M 2017 /12 exposes all ten questions including the legacy-vector item");
  const fm17MathsP1Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/12/F/M/17 Q1",exact:true})});
  check(await fm17MathsP1Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m17_qp_12.pdf","Maths P1 F/M 2017 /12 opens its exact direct QP");

  await page.selectOption("#tn-year","17");
  await page.selectOption("#tn-session","s");
  await page.selectOption("#tn-chapter","all");
  const mj17MathsP1Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===31&&["9709/11/M/J/17 Q1","9709/11/M/J/17 Q10","9709/11/M/J/17 Q2","9709/12/M/J/17 Q1","9709/12/M/J/17 Q10","9709/12/M/J/17 Q8","9709/13/M/J/17 Q1","9709/13/M/J/17 Q11","9709/13/M/J/17 Q4"].every(code=>mj17MathsP1Text.includes(code)),"Maths P1 M/J 2017 exposes /11, /12 and /13 with all 31 questions and all legacy-vector items");
  const mj17MathsP1V11Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/11/M/J/17 Q1",exact:true})});
  const mj17MathsP1V12Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/12/M/J/17 Q1",exact:true})});
  const mj17MathsP1V13Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/13/M/J/17 Q1",exact:true})});
  check(await mj17MathsP1V11Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_11.pdf"&&await mj17MathsP1V12Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_12.pdf"&&await mj17MathsP1V13Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_13.pdf","Maths P1 M/J 2017 /11, /12 and /13 open their exact direct QPs");

  await page.selectOption("#tn-subject","maths");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","17");
  await page.selectOption("#tn-session","w");
  await page.selectOption("#tn-chapter","all");
  // O/N 2017 P1 year/session filter includes each mapped variant; keep the full-series total asserted below.
  const on17MathsP1Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===31&&["9709/11/O/N/17 Q1","9709/11/O/N/17 Q10","9709/11/O/N/17 Q8","9709/12/O/N/17 Q1","9709/12/O/N/17 Q10","9709/12/O/N/17 Q9","9709/13/O/N/17 Q1","9709/13/O/N/17 Q11","9709/13/O/N/17 Q9"].every(code=>on17MathsP1Text.includes(code)),"Maths P1 O/N 2017 exposes all 31 questions across /11, /12 and /13, including all legacy-vector questions");
  const on17MathsP1V11Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/11/O/N/17 Q1",exact:true})});
  const on17MathsP1V12Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/12/O/N/17 Q1",exact:true})});
  const on17MathsP1V13Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/13/O/N/17 Q1",exact:true})});
  check(await on17MathsP1V11Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_qp_11.pdf"&&await on17MathsP1V12Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_qp_12.pdf"&&await on17MathsP1V13Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_qp_13.pdf","Maths P1 O/N 2017 /11, /12 and /13 open their exact direct QPs");

  await page.selectOption("#tn-session","m");
  await page.selectOption("#tn-paper","p4");
  await page.selectOption("#tn-year","17");
  await page.selectOption("#tn-session","m");
  await page.selectOption("#tn-chapter","all");
  const fm17MathsP4Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===6&&["9709/42/F/M/17 Q1","9709/42/F/M/17 Q6"].every(code=>fm17MathsP4Text.includes(code)),"Maths Mechanics F/M 2017 /42 exposes all six questions");
  const fm17MathsP4Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/42/F/M/17 Q1",exact:true})});
  check(await fm17MathsP4Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m17_qp_42.pdf","Maths Mechanics F/M 2017 /42 opens its exact direct QP");

  await page.selectOption("#tn-paper","p4");
  await page.selectOption("#tn-year","17");
  await page.selectOption("#tn-session","s");
  await page.selectOption("#tn-chapter","all");
  const mj17MathsP4V41Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===20&&["9709/41/M/J/17 Q1","9709/41/M/J/17 Q7","9709/42/M/J/17 Q1","9709/42/M/J/17 Q6","9709/43/M/J/17 Q1","9709/43/M/J/17 Q7"].every(code=>mj17MathsP4V41Text.includes(code)),"Maths Mechanics M/J 2017 exposes all 20 questions across /41, /42 and /43");
  const mj17MathsP4V41Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/41/M/J/17 Q1",exact:true})});
  check(await mj17MathsP4V41Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_41.pdf","Maths Mechanics M/J 2017 /41 opens its exact direct QP");

  const mj17MathsP4AllText=await page.locator("#tn-question-results").textContent();
  const mj17MathsP4V42Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/42/M/J/17 Q1",exact:true})});
  check(await page.locator(".tn-result").count()===20&&["9709/41/M/J/17 Q1","9709/41/M/J/17 Q7","9709/42/M/J/17 Q1","9709/42/M/J/17 Q6","9709/43/M/J/17 Q1","9709/43/M/J/17 Q7"].every(code=>mj17MathsP4AllText.includes(code)),"Maths Mechanics M/J 2017 exposes all 20 questions across /41, /42 and /43");
  check(await mj17MathsP4V42Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_42.pdf","Maths Mechanics M/J 2017 /42 opens its exact direct QP");

  const mj17MathsP4V43Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/43/M/J/17 Q1",exact:true})});
  check(await mj17MathsP4V43Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_43.pdf","Maths Mechanics M/J 2017 /43 opens its exact direct QP");

  await page.selectOption("#tn-subject","maths");
  await page.selectOption("#tn-paper","p4");
  await page.selectOption("#tn-year","17");
  await page.selectOption("#tn-session","w");
  await page.selectOption("#tn-chapter","all");
  const on17MathsP4Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===7&&["9709/41/O/N/17 Q1","9709/41/O/N/17 Q7"].every(code=>on17MathsP4Text.includes(code)),"Maths Mechanics O/N 2017 /41 exposes all seven questions");
  const on17MathsP4V41Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/41/O/N/17 Q1",exact:true})});
  check(await on17MathsP4V41Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_qp_41.pdf","Maths Mechanics O/N 2017 /41 opens its exact direct QP");

  await page.selectOption("#tn-year","18");
  await page.selectOption("#tn-session","m");
  await page.selectOption("#tn-chapter","all");
  const fm18MathsP4Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===7&&["9709/42/F/M/18 Q1","9709/42/F/M/18 Q7"].every(code=>fm18MathsP4Text.includes(code)),"Maths Mechanics F/M 2018 /42 exposes all seven questions");
  const fm18MathsP4Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/42/F/M/18 Q1",exact:true})});
  check(await fm18MathsP4Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m18_qp_42.pdf","Maths Mechanics F/M 2018 /42 opens its exact direct QP");
   await page.selectOption("#tn-subject","maths");
   await page.selectOption("#tn-paper","p4");
   await page.selectOption("#tn-year","18");
   await page.selectOption("#tn-session","s");
   await page.selectOption("#tn-chapter","all");
   const mj18MathsP4Text=await page.locator("#tn-question-results").textContent();
   check(await page.locator(".tn-result").count()===21&&["9709/41/M/J/18 Q1","9709/41/M/J/18 Q7","9709/42/M/J/18 Q1","9709/42/M/J/18 Q7","9709/43/M/J/18 Q1","9709/43/M/J/18 Q7"].every(code=>mj18MathsP4Text.includes(code)),"Maths Mechanics M/J 2018 exposes all 21 questions across /41, /42 and /43");
   const mj18MathsP4Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/41/M/J/18 Q1",exact:true})});
   check(await mj18MathsP4Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_41.pdf","Maths Mechanics M/J 2018 /41 opens its exact direct QP");
    const mj18MathsP4V42Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/42/M/J/18 Q1",exact:true})});
    check(await mj18MathsP4V42Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_42.pdf","Maths Mechanics M/J 2018 /42 opens its exact direct QP");
     const mj18MathsP4V43Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/43/M/J/18 Q1",exact:true})});
     check(await mj18MathsP4V43Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_43.pdf","Maths Mechanics M/J 2018 /43 opens its exact direct QP");

   // 2018 O/N Maths Mechanics: variant /41 is the first mapped O/N P4 component.
   await page.selectOption("#tn-subject","maths");
   await page.selectOption("#tn-paper","p4");
   await page.selectOption("#tn-year","18");
   await page.selectOption("#tn-session","w");
   await page.selectOption("#tn-chapter","all");
   const on18MathsP4Text=await page.locator("#tn-question-results").textContent();
   const on18MathsP4Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
   check(await page.locator(".tn-result").count()===21&&["9709/41/O/N/18 Q1","9709/41/O/N/18 Q7","9709/42/O/N/18 Q1","9709/42/O/N/18 Q7","9709/43/O/N/18 Q1","9709/43/O/N/18 Q7"].every(code=>on18MathsP4Text.includes(code)),"Maths Mechanics O/N 2018 exposes all 21 questions across /41, /42 and /43");
   check(on18MathsP4Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_41.pdf"),"Maths Mechanics O/N 2018 /41 opens its exact direct QP");
   check(on18MathsP4Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_42.pdf"),"Maths Mechanics O/N 2018 /42 opens its exact direct QP");
   check(on18MathsP4Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_43.pdf"),"Maths Mechanics O/N 2018 /43 opens its exact direct QP");




  await page.selectOption("#tn-subject","maths");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-year","18");
  await page.selectOption("#tn-session","s");
  await page.selectOption("#tn-chapter","all");
  const mj18MathsP1Text=await page.locator("#tn-question-results").textContent();
  check(await page.locator(".tn-result").count()===32&&["9709/11/M/J/18 Q1","9709/11/M/J/18 Q10","9709/11/M/J/18 Q7","9709/12/M/J/18 Q1","9709/12/M/J/18 Q11","9709/12/M/J/18 Q5","9709/13/M/J/18 Q1","9709/13/M/J/18 Q11","9709/13/M/J/18 Q9"].every(code=>mj18MathsP1Text.includes(code)),"Maths P1 M/J 2018 exposes all 32 questions across /11, /12 and /13, including all legacy-vector items");
  const mj18MathsP1Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/11/M/J/18 Q1",exact:true})});
  check(await mj18MathsP1Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_11.pdf","Maths P1 M/J 2018 /11 opens its exact direct QP");
   const mj18MathsP1V12Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/12/M/J/18 Q1",exact:true})});
   check(await mj18MathsP1V12Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_12.pdf","Maths P1 M/J 2018 /12 opens its exact direct QP");
   const mj18MathsP1V13Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/13/M/J/18 Q1",exact:true})});
   check(await mj18MathsP1V13Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_13.pdf","Maths P1 M/J 2018 /13 opens its exact direct QP");
   await page.selectOption("#tn-subject","maths");
   await page.selectOption("#tn-paper","p1");
   await page.selectOption("#tn-year","18");
   await page.selectOption("#tn-session","w");
   await page.selectOption("#tn-chapter","all");
   const on18MathsP1Text=await page.locator("#tn-question-results").textContent();
   check(await page.locator(".tn-result").count()===33&&["9709/11/O/N/18 Q1","9709/11/O/N/18 Q8","9709/11/O/N/18 Q11","9709/12/O/N/18 Q1","9709/12/O/N/18 Q7","9709/12/O/N/18 Q11","9709/13/O/N/18 Q1","9709/13/O/N/18 Q6","9709/13/O/N/18 Q11"].every(code=>on18MathsP1Text.includes(code)),"Maths P1 O/N 2018 exposes all 33 questions across /11, /12 and /13, including all three legacy-vector items");
   const on18MathsP1Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/11/O/N/18 Q1",exact:true})});
   check(await on18MathsP1Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_11.pdf","Maths P1 O/N 2018 /11 opens its exact direct QP");
    const on18MathsP1V13Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/13/O/N/18 Q1",exact:true})});
    check(await on18MathsP1V13Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_13.pdf","Maths P1 O/N 2018 /13 opens its exact direct QP");

    const on18MathsP1V12Card=page.locator(".tn-result").filter({has:page.getByRole("heading",{name:"9709/12/O/N/18 Q1",exact:true})});
    check(await on18MathsP1V12Card.locator('a:has-text("Open question paper")').getAttribute("href")==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_12.pdf","Maths P1 O/N 2018 /12 opens its exact direct QP");


  // 2018 M/J Physics P3 /31–/35: all ten practical tasks and exact direct QPs.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p3");
  await page.selectOption("#tn-year","18");
  await page.selectOption("#tn-session","s");
  await page.selectOption("#tn-chapter","all");
  const mj18PhysicsP3Text=await page.locator("#tn-question-results").textContent();
  const mj18PhysicsP3Links=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===10&&["9702/31/M/J/18 Q1","9702/31/M/J/18 Q2","9702/32/M/J/18 Q1","9702/32/M/J/18 Q2","9702/33/M/J/18 Q1","9702/33/M/J/18 Q2","9702/34/M/J/18 Q1","9702/34/M/J/18 Q2","9702/35/M/J/18 Q1","9702/35/M/J/18 Q2"].every(code=>mj18PhysicsP3Text.includes(code)),"Physics P3 M/J 2018 exposes both tasks for /31–/35");
  check(["9702_s18_qp_31.pdf","9702_s18_qp_32.pdf","9702_s18_qp_33.pdf","9702_s18_qp_34.pdf","9702_s18_qp_35.pdf"].every(file=>mj18PhysicsP3Links.includes("https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/"+file)),"Physics P3 M/J 2018 /31–/35 open their exact direct QPs");

  // 2018 O/N Physics P3 /31, /33, /34, /35 and /36: all ten practical tasks and exact direct QPs.
  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p3");
  await page.selectOption("#tn-year","18");
  await page.selectOption("#tn-session","w");
  await page.selectOption("#tn-chapter","all");
  const on18PhysicsP3AllText=await page.locator("#tn-question-results").textContent();
  const on18PhysicsP3AllLinks=await page.locator('.tn-result a:has-text("Open question paper")').evaluateAll(links=>links.map(link=>link.getAttribute("href")));
  check(await page.locator(".tn-result").count()===10&&["9702/31/O/N/18 Q1","9702/31/O/N/18 Q2","9702/33/O/N/18 Q1","9702/33/O/N/18 Q2","9702/34/O/N/18 Q1","9702/34/O/N/18 Q2","9702/35/O/N/18 Q1","9702/35/O/N/18 Q2","9702/36/O/N/18 Q1","9702/36/O/N/18 Q2"].every(code=>on18PhysicsP3AllText.includes(code)),"Physics P3 O/N 2018 exposes both tasks for /31, /33, /34, /35 and /36");
  check(["https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_31.pdf","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_33.pdf","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_34.pdf","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_35.pdf","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_36.pdf"].every(url=>on18PhysicsP3AllLinks.includes(url)),"Physics P3 O/N 2018 /31, /33, /34, /35 and /36 open their exact direct QPs");

  await page.click("#tn-reset");
  check(await page.locator("#tn-subject").inputValue()==="maths"&&await page.locator("#tn-paper").inputValue()==="p1"&&await page.locator("#tn-component").count()===0&&await page.locator("#tn-question-type").count()===0,"reset restores defaults and no redundant filters are rendered");
  check(errors.length===0,"no navigator runtime errors: "+errors.join("; "));

  await page.goto("http://127.0.0.1:"+PORT+"/useful-tools/workload-manager/index.html"+mistakeHref.slice(mistakeHref.indexOf("?")));
  check(await page.locator("#wl-subject").inputValue()==="physics","deep link opens the matching Workload Manager subject");
  check(await page.locator("#wl-paper").inputValue()==="p1-p2","deep link opens the matching paper");
  check(await page.locator("#wl-mistake-form").isVisible(),"deep link opens the Mistake Bank entry form");
  check(await page.locator("#wl-mistake-topic").inputValue()==="9702-as-1.1","deep link preselects the exact topic");
  check(await page.locator("#wl-mistake-ref").inputValue()==="9702/22/M/J/25 Q1","deep link pre-fills the question reference");
  console.log("Topical Navigator browser tests: "+passed+" checks passed.");
 }finally{
  await browser.close();await new Promise(resolve=>server.close(resolve));
 }
})().catch(e=>{console.error(e);process.exitCode=1;});
