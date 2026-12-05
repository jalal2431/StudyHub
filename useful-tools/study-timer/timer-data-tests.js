"use strict";
const assert=require("node:assert/strict");
const presets=require("./timer-presets.js");
const workload=require("../workload-manager/workload-data.js");
const expected={maths:{p1:110,p4:75},physics:{p1:75,p2:75,p3:120},cs:{p1:90,p2:120}};
let total=0;
for(const [subject,entries] of Object.entries(expected)){
 const group=presets.subjects[subject];
 assert.ok(group,"missing subject "+subject);
 assert.ok(group.source.startsWith("https://www.cambridgeinternational.org/Images/"),"official syllabus source required for "+subject);
 const syllabus=workload.subjects[subject];
 for(const [paperId,minutes] of Object.entries(entries)){
  const paper=group.papers.find(p=>p.id===paperId);
  assert.ok(paper,"missing timer paper "+subject+"/"+paperId);
  assert.equal(paper.minutes,minutes,"duration mismatch for "+subject+"/"+paperId);
  assert.ok(Number.isInteger(paper.minutes)&&paper.minutes>0&&paper.minutes<=240,"duration is in a sensible exam range");
  const route=subject==="physics"?(paperId==="p3"?"p3":"p1-p2"):paperId;
  assert.ok(syllabus.papers.some(p=>p.id===route),"timer paper maps to the Workload Manager syllabus route");
  total++;
 }
}
assert.equal(total,7,"seven official AS exam-duration presets");
console.log("Study Timer data tests: "+total+" official Cambridge AS paper durations validated.");
