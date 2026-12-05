"use strict";
const assert=require("node:assert/strict"),data=require("./grade-data.js"),calc=require("./calculator.js");
let count=0;function test(name,fn){count++;try{fn();console.log("PASS "+name);}catch(e){console.error("FAIL "+name+": "+e.message);process.exitCode=1;}}
function route(subjectKey,id){const s=data.subjects[subjectKey],r=s.routes.find(x=>x.id===id);assert.ok(r,"route "+id+" exists");return calc.prepareRoute(s,r);}
test("all published routes have valid maxima and descending thresholds",()=>{
 Object.keys(data.subjects).forEach(k=>data.subjects[k].routes.forEach(r=>{
  const s=data.subjects[k],max=r.components.reduce((n,c)=>n+s.components[c].rawMax*s.components[c].factor,0);
  assert.equal(max,s.maxWeightedMark,r.id);
  const ts=["a","b","c","d","e"].map(g=>r.thresholds[g]);ts.forEach((v,i)=>{assert.ok(Number.isInteger(v));if(i)assert.ok(ts[i-1]>=v);});
 }));
});
test("Maths P1 12 + M1 42 full marks gives grade a",()=>{
 const r=route("maths","9709-12-42"),o=calc.calculateGrade(r,{"12":75,"42":50});
 assert.equal(o.weightedMaximum,125);assert.equal(o.syllabusTotal,125);assert.equal(o.grade,"a");
});
test("Maths P1 12 + M1 42 uses its exact published thresholds",()=>{
 const r=route("maths","9709-12-42");
 assert.equal(calc.calculateGrade(r,{"12":58,"42":40}).grade,"b");
 assert.equal(calc.calculateGrade(r,{"12":60,"42":39}).syllabusTotal,99);
 assert.equal(calc.calculateGrade(r,{"12":60,"42":39}).grade,"a");
});
test("Physics practical component 33 is weighted at 0.75",()=>{
 const r=route("physics","9702-12-22-33"),o=calc.calculateGrade(r,{"12":40,"22":60,"33":40});
 assert.equal(r.componentData["33"].factor,.75);assert.equal(o.weightedMaximum,130);assert.equal(o.weightedSum,130);assert.equal(o.grade,"a");
});
test("Physics practical variant 34 has its own threshold row",()=>{
 assert.equal(route("physics","9702-12-22-33").thresholds.a,95);assert.equal(route("physics","9702-12-22-34").thresholds.a,94);
});
test("Computer Science 9618 12 + 22 calculates the published AS grade",()=>{
 const o=calc.calculateGrade(route("cs","9618-12-22"),{"12":50,"22":49});
 assert.equal(o.syllabusTotal,99);assert.equal(o.grade,"a");assert.equal(o.weightedMaximum,150);
});
test("syllabus total rounds .5 up",()=>{
 assert.equal(calc.roundSyllabusTotal(94.49),94);assert.equal(calc.roundSyllabusTotal(94.5),95);assert.equal(calc.roundSyllabusTotal(94.75),95);
});
test("grade calculation requires all selected components",()=>{
 assert.throws(()=>calc.calculateGrade(route("cs","9618-12-22"),{"12":70}),/every component/);
});
test("component marks must be whole numbers in range",()=>{
 const r=route("maths","9709-12-42");
 assert.throws(()=>calc.calculateGrade(r,{"12":75.5,"42":40}),/whole-number/);
 assert.throws(()=>calc.calculateGrade(r,{"12":76,"42":40}),/between 0 and 75/);
 assert.throws(()=>calc.calculateGrade(r,{"12":-1,"42":40}),/between 0 and 75/);
});
test("target planner estimates a similar percentage across remaining papers",()=>{
 const o=calc.planTarget(route("physics","9702-12-22-33"),{"12":25,"22":40,"33":null},"a");
 assert.equal(o.missing.length,1);assert.ok(o.estimatedPercentage>0&&o.estimatedPercentage<=100);assert.equal(o.projectedRows.length,1);assert.ok(o.projectedTotal>=o.targetThreshold);
});
test("target planner recognises a target already reached",()=>{
 const o=calc.planTarget(route("cs","9618-12-22"),{"12":75,"22":null},"c");assert.equal(o.alreadyReached,true);assert.equal(o.estimatedPercentage,0);
});
test("target planner rejects invalid states and invalid grades",()=>{
 const r=route("maths","9709-12-42");
 assert.throws(()=>calc.planTarget(r,{"12":75,"42":50},"a"),/Leave the marks/);
 assert.throws(()=>calc.planTarget(r,{"12":75,"42":null},"A"),/target grade/);
});
console.log("Grade calculator tests: "+count+" suites completed.");if(process.exitCode)process.exit(process.exitCode);
