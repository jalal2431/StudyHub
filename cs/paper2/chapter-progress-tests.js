'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const outcomes=require('./section-outcomes.js');
const sections=[['p2s9',11,'section-9.html'],['p2s10',9,'section-10.html'],['p2s11',11,'section-11.html'],['p2s12',10,'section-12.html']];
let checks=0;
function check(name,fn){fn();checks++;console.log('PASS '+name);}
check('shared Paper 2 registry contains 41 unique learning outcomes',()=>{
 const all=Object.values(outcomes).flat();
 assert.equal(all.length,41);
 assert.equal(new Set(all).size,41);
});
check('each section has its expected outcome count',()=>{
 sections.forEach(([id,count])=>assert.equal(outcomes[id].length,count,id));
});
const app=fs.readFileSync(path.join(__dirname,'app.js'),'utf8');
check('dashboard consumes the shared registry for all four sections',()=>{
 sections.forEach(([id])=>assert.ok(app.includes('outcomes:P2_OUTCOMES.'+id)));
});
const sync=fs.readFileSync(path.join(__dirname,'../sync.js'),'utf8');
check('stable cloud objective IDs cover each section outcome in order',()=>{
 sections.forEach(([id,count])=>{
  const match=sync.match(new RegExp('"'+id+'":\\[([^\\]]+)\\]'));
  assert.ok(match,id);
  const ids=Array.from(match[1].matchAll(/"([^"]+)"/g),x=>x[1]);
  assert.equal(ids.length,count,id);
  ids.forEach((code,i)=>assert.equal(code,'P2-'+String(Number(id.slice(3))).padStart(2,'0')+'-'+String(i+1).padStart(2,'0')));
 });
});
const progress=fs.readFileSync(path.join(__dirname,'chapter-progress.js'),'utf8');
check('section checkboxes update the existing cs-lo progress state',()=>{
 assert.ok(progress.includes("localStorage.setItem('cs-lo'"));
 assert.ok(progress.includes("next[index]=input.checked?'done':'none'"));
 assert.ok(progress.includes("window.dispatchEvent(new Event('cs-status'))"));
});
sections.forEach(([, ,page])=>{
 const html=fs.readFileSync(path.join(__dirname,page),'utf8');
 check(page+' mounts the local checklist and loads its shared registry',()=>{
  assert.ok(html.includes('id="p2-section-outcomes"'));
  assert.ok(html.includes('src="section-outcomes.js"'));
  assert.ok(html.includes('src="chapter-progress.js"'));
 });
});
const dashboard=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
check('Paper 2 dashboard loads the shared registry before its app',()=>{
 assert.ok(dashboard.indexOf('src="section-outcomes.js"')<dashboard.indexOf('src="app.js"'));
});
console.log('PAPER 2 SECTION CHECKLIST: '+checks+' checks passed');
