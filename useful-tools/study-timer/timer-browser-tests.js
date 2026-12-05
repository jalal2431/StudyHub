"use strict";
const assert=require("node:assert/strict");
const http=require("node:http");
const fs=require("node:fs");
const path=require("node:path");
const {chromium}=require("playwright");
const ROOT=path.resolve(__dirname,"../..");
const PORT=8767;
const MIME={".html":"text/html",".js":"application/javascript",".css":"text/css",".json":"application/json",".svg":"image/svg+xml"};
const server=http.createServer((req,res)=>{
 const pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
 const file=path.resolve(ROOT,"."+pathname);
 if(!file.startsWith(ROOT)){res.writeHead(403);return res.end("Forbidden");}
 fs.readFile(file,(err,buf)=>{if(err){res.writeHead(404);return res.end("Not found");}res.writeHead(200,{"Content-Type":MIME[path.extname(file)]||"application/octet-stream"});res.end(buf);});
});
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
(async()=>{
 await new Promise(resolve=>server.listen(PORT,"127.0.0.1",resolve));
 const browser=await chromium.launch({headless:true});
 let passed=0;
 const check=(condition,label)=>{assert.ok(condition,label);passed++;console.log("PASS",label);};
 try{
  const context=await browser.newContext({viewport:{width:1280,height:900}});
  await context.addInitScript(()=>{
   let now=Number(sessionStorage.getItem("__studyHubFakeNow"))||1700000000000;
   Date.now=()=>now;
   window.__advanceStudyClock=ms=>{now+=ms;sessionStorage.setItem("__studyHubFakeNow",String(now));};
   window.__notifications=[];
   class FakeNotification{
    static permission="default";
    static requestPermission(){this.permission="granted";return Promise.resolve("granted");}
    constructor(title,options){window.__notifications.push({title,options});}
   }
   Object.defineProperty(window,"Notification",{value:FakeNotification,configurable:true});
  });
  await context.route(/fonts\.(googleapis|gstatic)/,route=>route.abort());
  const page=await context.newPage(),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.goto("http://127.0.0.1:"+PORT+"/useful-tools/study-timer/index.html");
  check((await page.title()).includes("Study Timer"),"timer page loads");
  check(await page.locator("#tm-time").textContent()==="25:00","default focus timer is 25 minutes");
  check(await page.locator("#tm-stat-sessions").textContent()==="0","daily session count starts at zero");

  await page.locator('[data-minutes="50"]').click();
  check(await page.locator("#tm-time").textContent()==="50:00","50-minute preset updates countdown");
  await page.locator("#tm-custom-hours").fill("1");
  await page.locator("#tm-custom-minutes").fill("5");
  await page.click("#tm-custom-apply");
  check(await page.locator("#tm-time").textContent()==="01:05:00","custom hour and minute duration applies");
  await page.click("#tm-start");
  check(await page.locator("#tm-start").textContent()==="Pause","countdown starts");
  await page.evaluate(()=>window.__advanceStudyClock(15000));
  await wait(300);
  check(await page.locator("#tm-time").textContent()==="01:04:45","countdown follows elapsed wall-clock time");
  await page.click("#tm-start");
  const paused=await page.locator("#tm-time").textContent();
  await page.evaluate(()=>window.__advanceStudyClock(20000));
  await wait(300);
  check(await page.locator("#tm-time").textContent()===paused,"paused countdown does not continue");
  await page.click("#tm-start");
  await page.evaluate(()=>window.__advanceStudyClock(45000));
  await wait(300);
  check(await page.locator("#tm-time").textContent()==="01:04:00","resumed countdown continues from its remaining time");
  await page.reload();
  check(await page.locator("#tm-time").textContent()==="01:04:00","running timer survives a page refresh");
  await page.click("#tm-reset");
  check(await page.locator("#tm-time").textContent()==="01:05:00","reset restores the selected duration");

  await page.locator("#tm-custom-hours").fill("0");
  await page.locator("#tm-custom-minutes").fill("1");
  await page.click("#tm-custom-apply");
  await page.locator("#tm-notify").check();
  await page.waitForFunction(()=>document.querySelector("#tm-notify-note").textContent.includes("notification will appear"));
  await page.click("#tm-start");
  await page.evaluate(()=>window.__advanceStudyClock(60000));
  await wait(350);
  check(await page.locator("#tm-status").textContent()==="Completed","countdown completion is detected");
  check(await page.evaluate(()=>window.__notifications.length)===1,"optional browser notification fires on completion");
  check(await page.locator("#tm-stat-focus").textContent()==="1m","completed focus time is added to daily stats");
  check(await page.locator("#tm-stat-sessions").textContent()==="1","completed focus session increments daily count");
  check((await page.locator("#tm-history").textContent()).includes("Custom focus session"),"completed session appears in history");

  await page.locator('[data-mode="paper"]').click();
  check(await page.locator("#tm-time").textContent()==="01:50:00","Maths Paper 1 uses its official 1h 50m duration");
  check((await page.locator("#tm-paper-duration").textContent()).includes("1h 50m"),"official Maths duration is displayed");
  check((await page.locator("#tm-paper-source").getAttribute("href")).includes("697427-2026-2027-syllabus.pdf"),"Maths preset links to the official syllabus");
  await page.selectOption("#tm-paper-choice","p4");
  check(await page.locator("#tm-time").textContent()==="01:15:00","Maths Mechanics uses its official 1h 15m duration");
  await page.selectOption("#tm-paper-subject","physics");
  check(await page.locator("#tm-time").textContent()==="01:15:00","Physics Paper 1 duration is 1h 15m");
  await page.selectOption("#tm-paper-choice","p3");
  check(await page.locator("#tm-time").textContent()==="02:00:00","Physics practical duration is 2 hours");
  check((await page.locator("#tm-paper-source").getAttribute("href")).includes("664565-2025-2027-syllabus.pdf"),"Physics preset links to the official syllabus");
  await page.selectOption("#tm-paper-subject","cs");
  check(await page.locator("#tm-time").textContent()==="01:30:00","Computer Science Paper 1 duration is 1h 30m");
  await page.selectOption("#tm-paper-choice","p2");
  check(await page.locator("#tm-time").textContent()==="02:00:00","Computer Science Paper 2 duration is 2 hours");
  check((await page.locator("#tm-paper-source").getAttribute("href")).includes("721397-2027-2029-syllabus.pdf"),"Computer Science preset links to the official syllabus");

  await page.locator('[data-mode="stopwatch"]').click();
  check(await page.locator("#tm-time").textContent()==="00:00","stopwatch starts at zero");
  await page.click("#tm-start");
  await page.evaluate(()=>window.__advanceStudyClock(65000));
  await wait(300);
  check(await page.locator("#tm-time").textContent()==="01:05","stopwatch counts up");
  await page.click("#tm-start");
  const stopwatchPaused=await page.locator("#tm-time").textContent();
  await page.evaluate(()=>window.__advanceStudyClock(30000));
  await wait(300);
  check(await page.locator("#tm-time").textContent()===stopwatchPaused,"paused stopwatch remains still");
  await page.click("#tm-reset");
  check(await page.locator("#tm-time").textContent()==="00:00","stopwatch reset returns to zero");

  await page.click("#tm-theme-cool");
  check(await page.locator("body").getAttribute("data-theme")==="cool","cool theme applies");
  await page.click("#tm-theme-cozy");
  check(await page.locator("body").getAttribute("data-theme")==="cozy","cozy theme applies");
  await page.reload();
  check(await page.locator("body").getAttribute("data-theme")==="cozy","theme preference persists after refresh");
  page.once("dialog",dialog=>dialog.accept());
  await page.click("#tm-history-clear");
  check(await page.locator("#tm-history").textContent().then(t=>t.includes("Completed focus and paper sessions")),"history can be cleared");
  check(errors.length===0,"no timer runtime errors: "+errors.join("; "));
  console.log("Study Timer browser tests: "+passed+" checks passed.");
 }finally{
  await browser.close();await new Promise(resolve=>server.close(resolve));
 }
})().catch(e=>{console.error(e);process.exitCode=1;});
