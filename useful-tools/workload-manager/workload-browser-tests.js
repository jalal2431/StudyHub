"use strict";
const assert=require("node:assert/strict");
const http=require("node:http");
const fs=require("node:fs");
const path=require("node:path");
const {chromium}=require("playwright");
const ROOT=path.resolve(__dirname,"../..");
const PORT=8765;
const MIME={".html":"text/html",".js":"application/javascript",".css":"text/css",".json":"application/json",".svg":"image/svg+xml"};
const server=http.createServer((req,res)=>{
 const pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
 const file=path.resolve(ROOT,"."+pathname);
 if(!file.startsWith(ROOT)){res.writeHead(403);return res.end("Forbidden");}
 fs.readFile(file,(err,buf)=>{if(err){res.writeHead(404);return res.end("Not found");}res.writeHead(200,{"Content-Type":MIME[path.extname(file)]||"application/octet-stream"});res.end(buf);});
});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function until(fn,ms=7000){const start=Date.now();while(Date.now()-start<ms){if(await fn())return true;await sleep(80);}return false;}
(async()=>{
 await new Promise(resolve=>server.listen(PORT,"127.0.0.1",resolve));
 const browser=await chromium.launch({headless:true});
 let passed=0;
 const check=(condition,label)=>{assert.ok(condition,label);passed++;console.log("PASS",label);};
 try{
  const context=await browser.newContext({viewport:{width:1280,height:900},acceptDownloads:true});
  await context.addInitScript(()=>{
   const mock={session:null,listeners:[],rows:Object.create(null),counter:0};
   function emit(event){mock.listeners.forEach(fn=>{try{fn(event,mock.session)}catch(e){}});}
   function from(table){
    let op="select",payload=null,filters={},selected="*";
    const q={
     select(cols){selected=cols||"*";return q;},
     eq(k,v){filters[k]=v;return q;},
     insert(v){op="insert";payload=v;return q;},
     update(v){op="update";payload=v;return q;},
     maybeSingle(){
      if(table!=="workload_snapshots")return Promise.resolve({data:null,error:{message:"unexpected table"}});
      const uid=filters.user_id;
      if(op==="select")return Promise.resolve({data:mock.rows[uid]?JSON.parse(JSON.stringify(mock.rows[uid])):null,error:null});
      if(op==="insert"){
       if(mock.rows[payload.user_id])return Promise.resolve({data:null,error:{code:"23505",message:"duplicate"}});
       const row={...payload,updated_at:new Date(Date.now()+ ++mock.counter).toISOString()};
       mock.rows[payload.user_id]=row;return Promise.resolve({data:{updated_at:row.updated_at},error:null});
      }
      if(op==="update"){
       const row=mock.rows[uid];
       if(!row||row.updated_at!==filters.updated_at)return Promise.resolve({data:null,error:null});
       Object.assign(row,payload);row.updated_at=new Date(Date.now()+ ++mock.counter).toISOString();
       return Promise.resolve({data:{updated_at:row.updated_at},error:null});
      }
      return Promise.resolve({data:null,error:null});
     }
    };
    return q;
   }
   window.__workloadMock=mock;
   window.supabase={createClient:()=>({
    auth:{
     onAuthStateChange(fn){mock.listeners.push(fn);return {data:{subscription:{unsubscribe(){}}}};},
     async getSession(){return {data:{session:mock.session},error:null};},
     async signInWithPassword({email,password}){
      if(password!=="correct-horse-9")return {data:{},error:{message:"Invalid login credentials"}};
      mock.session={user:{id:"uid-"+email,email}};
      emit("SIGNED_IN");return {data:{session:mock.session},error:null};
     },
     async signUp({email,password}){
      mock.session={user:{id:"uid-"+email,email}};emit("SIGNED_IN");return {data:{session:mock.session},error:null};
     },
     async signOut(){mock.session=null;emit("SIGNED_OUT");return {error:null};}
    },
    from
   })};
  });
  await context.route("**/supabase-js@*/**",route=>route.fulfill({contentType:"application/javascript",body:"window.supabase=window.supabase||{};"}));
  await context.route(/fonts\.(googleapis|gstatic)/,route=>route.abort());
  const page=await context.newPage();
  const errors=[];page.on("pageerror",e=>errors.push(e.message));page.on("dialog",d=>d.accept());
  await page.goto("http://127.0.0.1:"+PORT+"/useful-tools/workload-manager/index.html");
  check(await page.title().then(x=>x.includes("Workload Manager")),"page loads with correct title");
  check(await until(()=>page.locator("#wl-cloud-status").textContent().then(x=>x.includes("Guest mode"))),"guest cloud status initializes");
  check(await page.locator("[data-subject-card]").count()===3,"all three subject dashboards render");
  check(await page.locator("[data-topic-row]").count()===13,"Maths P1 topic list renders");
  check(await page.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem("studyhub-workload-v1")).progress).length===0),"rendering topics does not create fake incomplete progress records");

  const topic="9709-p1-1.1";
  await page.locator('[data-topic="'+topic+'"][data-stage="coverage"]').check();
  check(await page.evaluate(id=>JSON.parse(localStorage.getItem("studyhub-workload-v1")).progress[id].coverage,topic),"topic checkbox saves locally");
  check(await page.evaluate(id=>JSON.parse(localStorage.getItem("studyhub-workload-v1")).progress[id]._updatedAt.coverage>0,topic),"topic change records a merge timestamp");

  await page.selectOption("#wl-subject","physics");
  await page.selectOption("#wl-paper","p1-p2");
  check(await page.locator("[data-topic-row]").count()===34,"Physics theory syllabus shows all 34 topics, including resistance/resistivity and clearly labelled 2019–2021 legacy electric-field topics");
  await page.selectOption("#wl-paper","p3");
  check(await page.locator("[data-topic-row]").count()===11,"subject and paper filters show Physics practical topics");

  await page.selectOption("#wl-subject","maths");
  await page.selectOption("#wl-paper","all");
  await page.locator('[data-add-mistake="'+topic+'"]').click();
  await page.locator("#wl-mistake-category").selectOption("real");
  await page.locator("#wl-mistake-ref").fill("9709/12/O/N/25 Q4");
  await page.locator("#wl-mistake-issue").fill("Used an incorrect method.");
  await page.locator("#wl-mistake-correction").fill("Set up the equation first and check the domain.");
  await page.locator("#wl-mistake-entry button[type=submit]").click();
  check(await page.locator(".wl-mistake-card").count()===1,"mistake record is created");
  await page.locator('[data-mistake-status][data-next="reviewed"]').click();
  check(await page.locator(".wl-status.reviewed").count()===1,"mistake can be marked reviewed");
  await page.locator('[data-mistake-status][data-next="retested"]').click();
  check(await page.locator(".wl-status.retested").count()===1,"mistake can be marked successfully retested");
  await page.locator("[data-delete-mistake]").click();
  check(await page.locator(".wl-mistake-card").count()===0,"mistake can be deleted");
  check(await page.evaluate(()=>JSON.parse(localStorage.getItem("studyhub-workload-v1")).deletedMistakes.length)===1,"mistake deletion leaves a sync tombstone");

  const [download]=await Promise.all([page.waitForEvent("download"),page.click("#wl-export")]);
  check(download.suggestedFilename()==="studyhub-workload-backup.json","progress backup export starts with expected filename");
  await page.evaluate(()=>{window.print=()=>{window.__printCalled=true;};});
  await page.click("#wl-print");
  check(await page.evaluate(()=>window.__printCalled===true),"print checklist action invokes print");

  await page.evaluate(()=>{
   window.__workloadMock.rows["uid-first@example.com"]={
    user_id:"uid-first@example.com",
    payload:{version:1,progress:{"9709-p1-1.2":{coverage:true,revision:false,topical1:false,topical2:false,_updatedAt:{coverage:500,revision:0,topical1:0,topical2:0}}},mistakes:[],deletedMistakes:[]},
    updated_at:new Date().toISOString()
   };
  });
  await page.locator("#wl-auth-email").fill("first@example.com");
  await page.locator("#wl-auth-password").fill("correct-horse-9");
  await page.locator("#wl-auth-login").click();
  check(await until(()=>page.locator("#wl-cloud-status").textContent().then(x=>x.includes("saved to your account"))),"sign-in imports guest data and confirms cloud save");
  check(await page.evaluate(()=>localStorage.getItem("studyhub-workload-owner"))==="uid-first@example.com","local snapshot is associated with the signed-in account");
  check(await page.evaluate(()=>{const p=window.__workloadMock.rows["uid-first@example.com"].payload;return !!p.progress["9709-p1-1.1"]&&!!p.progress["9709-p1-1.2"]&&p.deletedMistakes.length===1;}),"guest progress merges with pre-existing cloud progress without losing either");

  await page.locator("#wl-auth-signout").click();
  check(await until(()=>page.locator("#wl-cloud-status").textContent().then(x=>x.includes("Signed out"))),"sign-out returns to guest mode");

  await page.evaluate(()=>{
   window.__workloadMock.rows["uid-second@example.com"]={
    user_id:"uid-second@example.com",
    payload:{version:1,progress:{"9709-p1-1.2":{coverage:true,revision:true,topical1:false,topical2:false,_updatedAt:{coverage:500,revision:500,topical1:0,topical2:0}}},mistakes:[],deletedMistakes:[]},
    updated_at:new Date().toISOString()
   };
  });
  await page.locator("#wl-auth-email").fill("second@example.com");
  await page.locator("#wl-auth-password").fill("correct-horse-9");
  await page.locator("#wl-auth-login").click();
  const ownerChanged=await until(async()=>await page.evaluate(()=>localStorage.getItem("studyhub-workload-owner"))==="uid-second@example.com");
  check(ownerChanged,"switching accounts changes the local owner marker; status="+await page.locator("#wl-cloud-status").textContent()+" owner="+await page.evaluate(()=>localStorage.getItem("studyhub-workload-owner")));
  const secondState=await page.evaluate(()=>JSON.parse(localStorage.getItem("studyhub-workload-v1")));
  check(Object.keys(secondState.progress).length===1&&secondState.progress["9709-p1-1.2"].revision===true,"switching accounts replaces the previous user's local data with the new account snapshot: "+JSON.stringify(secondState));

  check(errors.length===0,"no browser runtime errors: "+errors.join("; "));
  console.log("Workload Manager browser tests: "+passed+" checks passed.");
 }finally{
  await browser.close();await new Promise(resolve=>server.close(resolve));
 }
})().catch(e=>{console.error(e);process.exitCode=1;});
