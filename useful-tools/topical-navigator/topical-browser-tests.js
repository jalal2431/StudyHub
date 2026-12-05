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
  await page.goto("http://127.0.0.1:"+PORT+"/useful-tools/topical-navigator/index.html");
  check((await page.title()).includes("Topical Past Paper Navigator"),"navigator page loads");
  check(await page.locator("#tn-subject option").count()===3,"all three subjects are available");
  check(await page.locator("#tn-paper option").count()===2,"Maths P1 and Mechanics routes are available");
  check(await page.locator("#tn-chapter option").count()===2&&await page.locator("#tn-topic option").count()===9,"Maths P1 exposes its chapter and all eight individual topics");
  await page.selectOption("#tn-paper","p4");
  check(await page.locator("#tn-chapter option").count()===2&&await page.locator("#tn-topic option").count()===6,"Maths Mechanics exposes its chapter and all five individual topics");
  await page.selectOption("#tn-paper","p1");
  check((await page.locator("#tn-syllabus-count").textContent()).includes("8 individual topics"),"selected syllabus coverage count is visible");
  check(await page.locator(".tn-archive-card").count()>0,"ten-year paper catalogue populates full-paper archive");
  check(await page.locator(".tn-result").count()===43,"default Maths P1 shows mapped questions across the three audited sessions, including Feb/Mar");

  await page.selectOption("#tn-subject","physics");
  await page.selectOption("#tn-paper","p1-p2");
  check(await page.locator("#tn-chapter option").count()===12,"Physics AS theory exposes all eleven syllabus chapters");
  check(await page.locator("#tn-topic option").count()===32,"Physics AS theory exposes all 31 individual syllabus topics");
  check((await page.locator("#tn-syllabus-count").textContent()).includes("31 individual topics"),"Physics syllabus coverage count is visible");
  await page.selectOption("#tn-component","22");
  await page.selectOption("#tn-chapter","physics-as-1");
  await page.selectOption("#tn-topic","9702-as-1.1");
  await page.selectOption("#tn-year","25");
  await page.selectOption("#tn-session","s");
  check(await page.locator(".tn-result").count()===1,"Physics 2025 P2 Q1 appears for a mapped chapter");
  check((await page.locator(".tn-result").textContent()).includes("9702/22/M/J/25 Q1"),"exact paper and question reference is shown");
  check((await page.locator(".tn-result .tn-tag").textContent()).includes("Chapter-level"),"chapter-level mapping is clearly labelled");
  const qp=await page.locator('.tn-result a:has-text("Open question paper")').getAttribute("href");
  const ms=await page.locator('.tn-result a:has-text("Open marking scheme")').getAttribute("href");
  check(qp==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_22.pdf","question paper link is the matching direct PDF");
  check(ms==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_ms_22.pdf","marking scheme link is the matching direct PDF");
  check(await page.locator('.tn-result a:has-text("Open both")').count()===0,"question paper and mark scheme remain separate actions");
  const mistakeHref=await page.locator('.tn-result a:has-text("Log a mistake")').getAttribute("href");
  check(mistakeHref.includes("subject=physics")&&mistakeHref.includes("paper=p1-p2")&&mistakeHref.includes("topic=9702-as-1.1")&&mistakeHref.includes("addMistake=1"),"mistake link carries the selected syllabus topic");
  check(mistakeHref.includes("questionRef="),"mistake link carries the exact question reference");

  await page.selectOption("#tn-component","12");
  check(await page.locator(".tn-result").count()===4,"Paper 1 multiple-choice topic map returns all four matching questions");
  check((await page.locator("#tn-question-results").textContent()).includes("9702/12/M/J/25 Q1"),"Paper 1 question numbering and component are correct");
  const p1qp=await page.locator('.tn-result a:has-text("Open question paper")').first().getAttribute("href");
  check(p1qp==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_12.pdf","Paper 1 opens its own matching question paper PDF");

  await page.selectOption("#tn-component","22");
  await page.selectOption("#tn-chapter","physics-as-4");
  await page.selectOption("#tn-topic","9702-as-4.1");
  check((await page.locator("#tn-question-results").textContent()).includes("Q2"),"changing topic updates the matching question");
  await page.selectOption("#tn-year","18");
  check(await page.locator(".tn-result").count()===0,"year filter removes out-of-session mapped questions");

  await page.selectOption("#tn-subject","maths");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-component","12");
  await page.selectOption("#tn-year","25");
  await page.selectOption("#tn-session","s");
  check((await page.locator("#tn-archive-results").textContent()).includes("9709/12"),"Maths full-paper archive is available");
  check(await page.locator(".tn-result").count()===11,"Maths 9709/12 shows all eleven audited M/J 2025 question references");
  check((await page.locator("#tn-question-results").textContent()).includes("9709/12/M/J/25 Q1"),"Maths question reference uses the correct paper code");
  check(await page.locator(".tn-result").count()===11,"Maths 2025 Paper 12 includes all eleven question references");
  await page.selectOption("#tn-paper","p4");
  await page.selectOption("#tn-component","42");
  await page.selectOption("#tn-year","24");
  check(await page.locator(".tn-result").count()===7,"Maths Mechanics 2024 Paper 42 has seven topic-mapped questions");
  check((await page.locator("#tn-question-results").textContent()).includes("9709/42/M/J/24 Q1"),"Mechanics question references use the correct component");
  await page.selectOption("#tn-year","25");
  check(await page.locator(".tn-result").count()===7,"Maths Mechanics 2025 Paper 42 has seven topic-mapped questions");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-component","12");
  await page.selectOption("#tn-year","25");
  await page.selectOption("#tn-session","m");
  check(await page.locator(".tn-result").count()===11&&(await page.locator("#tn-question-results").textContent()).includes("9709/12/F/M/25 Q1"),"Maths February/March 2025 Paper 12 shows all eleven mapped questions");
  await page.selectOption("#tn-session","s");
  await page.selectOption("#tn-chapter","maths-p1-1");
  await page.selectOption("#tn-topic","9709-p1-1.3");
  check(await page.locator(".tn-result").count()===1&&(await page.locator("#tn-question-results").textContent()).includes("9709/12/M/J/25 Q8"),"Maths coordinate geometry topic maps to its audited question");

  await page.selectOption("#tn-subject","cs");
  await page.selectOption("#tn-paper","p1");
  check(await page.locator("#tn-chapter option").count()===9,"Computer Science Paper 1 exposes all eight syllabus chapters");
  check(await page.locator("#tn-topic option").count()===19,"Computer Science Paper 1 exposes all 18 individual syllabus topics");
  await page.selectOption("#tn-paper","p2");
  check(await page.locator("#tn-chapter option").count()===5&&await page.locator("#tn-topic option").count()===13,"Computer Science Paper 2 exposes all four chapters and twelve individual topics");
  await page.selectOption("#tn-component","21");
  await page.selectOption("#tn-year","25");
  await page.selectOption("#tn-session","s");
  check(await page.locator(".tn-result").count()===7,"Computer Science Paper 2 2025 has seven mapped questions");
  await page.selectOption("#tn-topic","9618-p2-10.4");
  check((await page.locator("#tn-question-results").textContent()).includes("9618/21/M/J/25 Q5"),"Computer Science Paper 2 topic filter finds the ADT question");
  await page.selectOption("#tn-paper","p1");
  await page.selectOption("#tn-component","12");
  await page.selectOption("#tn-year","25");
  await page.selectOption("#tn-session","s");
  await page.selectOption("#tn-topic","9618-p1-1.2a");
  check(await page.locator(".tn-result").count()===0,"an unmapped CS graphics topic is not given guessed question matches");
  await page.selectOption("#tn-topic","all");
  await page.selectOption("#tn-chapter","all");
  check(await page.locator(".tn-result").count()===7,"CS 9618/12 shows its seven audited question references");
  check((await page.locator("#tn-question-results").textContent()).includes("9618/12/M/J/25 Q1"),"CS question reference uses the correct paper code");
  await page.locator("#tn-search").fill("CPU");
  check(await page.locator(".tn-result").count()===1,"search matches mapped topic names");
  await page.locator("#tn-search").fill("");
  await page.selectOption("#tn-topic","9618-p1-4.1");
  check((await page.locator("#tn-question-results").textContent()).includes("9618/12/M/J/25 Q1"),"CS topic filter narrows to its mapped CPU question");
  const csqp=await page.locator('.tn-result a:has-text("Open question paper")').getAttribute("href");
  check(csqp==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s25_qp_12.pdf","CS question paper link is the matching direct PDF");

  await page.selectOption("#tn-year","18");
  await page.selectOption("#tn-session","s");
  check(await page.locator("#tn-legacy-note").isVisible(),"legacy Computer Science syllabus warning is visible");
  check((await page.locator("#tn-archive-results").textContent()).includes("Legacy 9608"),"pre-2021 CS papers are labelled as legacy");

  await page.click("#tn-reset");
  check(await page.locator("#tn-subject").inputValue()==="maths"&&await page.locator("#tn-paper").inputValue()==="p1"&&await page.locator("#tn-component").inputValue()==="all","reset restores the default filter state");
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
