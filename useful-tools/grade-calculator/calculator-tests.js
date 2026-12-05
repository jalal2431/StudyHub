"use strict";
const assert=require("node:assert/strict"),data=require("./grade-data.js"),calc=require("./calculator.js");
let count=0;function test(name,fn){count++;try{fn();console.log("PASS "+name);}catch(e){console.error("FAIL "+name+": "+e.message);process.exitCode=1;}}
function series(id){const s=data.series.find(x=>x.id===id);assert.ok(s,"series "+id);return s;}
function route(seriesId,subjectKey,id){const s=series(seriesId).subjects[subjectKey],r=s&&s.routes.find(x=>x.id===id);assert.ok(r,"route "+id);return calc.prepareRoute(data.subjects[subjectKey],r);}
test("all advertised routes have route-specific maxima and descending grade thresholds",()=>{
 data.series.forEach(series=>Object.keys(series.subjects).forEach(key=>series.subjects[key].routes.forEach(r=>{
  const comps=data.subjects[key].components,max=r.components.reduce((n,c)=>n+comps[c].rawMax*comps[c].factor,0);
  assert.equal(max,r.maxWeightedMark||series.subjects[key].maxWeightedMark,series.id+" "+r.id);
  const grades=Array.isArray(r.grades)&&r.grades.length?r.grades:["a","b","c","d","e"];
  const ts=grades.map(g=>r.thresholds[g]);
  ts.forEach((v,i)=>{assert.ok(Number.isInteger(v),series.id+" "+r.id+" missing threshold "+grades[i]);if(i)assert.ok(ts[i-1]>=v,series.id+" "+r.id+" threshold order");});
 })));
});
test("June 2026 Mathematics P1 12 + Mechanics 1 42 calculates",()=>{
 const o=calc.calculateGrade(route("2026-june","maths","9709-12-42"),{"12":60,"42":39});
 assert.equal(o.weightedMaximum,125);assert.equal(o.syllabusTotal,99);assert.equal(o.grade,"a");
});
test("June 2026 Physics practical 33 weighting is 0.75",()=>{
 const o=calc.calculateGrade(route("2026-june","physics","9702-12-22-33"),{"12":40,"22":60,"33":40});
 assert.equal(o.rows[2].factor,.75);assert.equal(o.weightedMaximum,130);assert.equal(o.weightedSum,130);
});
test("June 2026 Computer Science 12 + 22 calculates",()=>{
 const o=calc.calculateGrade(route("2026-june","cs","9618-12-22"),{"12":50,"22":49});assert.equal(o.syllabusTotal,99);assert.equal(o.grade,"a");
});
test("November 2025 Mathematics 12 + 42 uses its published a threshold",()=>{
 const r=route("2025-november","maths","9709-12-42");assert.equal(r.thresholds.a,95);
 assert.equal(calc.calculateGrade(r,{"12":45,"42":50}).grade,"a");
});
test("November 2025 Physics 12 + 22 + 34 uses its specific row and weight",()=>{
 const r=route("2025-november","physics","9702-12-22-34");
 assert.equal(r.thresholds.a,98);assert.equal(r.componentData["34"].factor,.75);
 const o=calc.calculateGrade(r,{"12":40,"22":60,"34":40});assert.equal(o.weightedMaximum,130);assert.equal(o.weightedSum,130);
});
test("November 2025 Computer Science 12 + 22 thresholds are series-specific",()=>{
 const r=route("2025-november","cs","9618-12-22");assert.equal(r.thresholds.a,95);assert.equal(r.thresholds.c,64);
});
test("March 2026 Mathematics exposes its three published AS routes",()=>{
 const s=series("2026-march");assert.equal(s.subjects.maths.routes.length,3);
 assert.equal(s.subjects.maths.routes.find(r=>r.id==="9709-12-42").thresholds.a,111);
});
test("March 2026 Physics exposes its published 12 + 22 + 33 route",()=>{
 const s=series("2026-march");assert.equal(s.subjects.physics.routes.length,1);
 assert.equal(s.subjects.physics.routes[0].thresholds.a,102);assert.equal(s.subjects.cs,undefined);
});
test("June 2026 Mathematics A Level linear route calculates A* with a 250-mark maximum",()=>{
 const r=route("2026-june","maths","a-9709-ax");
 const o=calc.calculateGrade(r,{"11":75,"31":75,"41":50,"51":50});
 assert.equal(o.weightedMaximum,250);assert.equal(o.grade,"A*");assert.equal(o.thresholds["A*"],223);
});
test("June 2026 Mathematics A Level component 69 route has verified metadata",()=>{
 const r=route("2026-june","maths","a-9709-59-69");
 const o=calc.calculateGrade(r,{"59":75,"69":75});
 assert.equal(r.componentData["69"].rawMax,75);assert.equal(o.weightedMaximum,150);assert.equal(o.grade,"A*");
});
test("June 2026 Physics A Level route calculates A* with a 260-mark maximum",()=>{
 const r=route("2026-june","physics","a-9702-lin-11");
 const o=calc.calculateGrade(r,{"11":40,"21":60,"31":40,"41":100,"51":30});
 assert.equal(o.weightedMaximum,260);assert.equal(o.grade,"A*");assert.equal(o.thresholds["A*"],198);
});
test("June 2026 Computer Science A Level route calculates A* with a 300-mark maximum",()=>{
 const r=route("2026-june","cs","a-9618-lin-11");
 const o=calc.calculateGrade(r,{"11":75,"21":75,"31":75,"41":75});
 assert.equal(o.weightedMaximum,300);assert.equal(o.grade,"A*");assert.equal(o.thresholds["A*"],240);
});
test("A Level target planner accepts A* and uses its official threshold",()=>{
 const r=route("2026-june","maths","a-9709-ax");
 const o=calc.planTarget(r,{"11":75,"31":70,"41":null,"51":null},"A*");
 assert.equal(o.targetGrade,"A*");assert.equal(o.targetThreshold,223);assert.ok(o.projectedTotal>=223);
});
test("AS target planner still rejects an A Level grade",()=>{
 const r=route("2026-june","maths","9709-12-42");
 assert.throws(()=>calc.planTarget(r,{"12":60,"42":null},"A*"),/target grade/);
});
test("syllabus total rounds .5 up",()=>{
 assert.equal(calc.roundSyllabusTotal(94.49),94);assert.equal(calc.roundSyllabusTotal(94.5),95);assert.equal(calc.roundSyllabusTotal(94.75),95);
});
test("marks are whole numbers within component limits",()=>{
 const r=route("2026-june","maths","9709-12-42");
 assert.throws(()=>calc.calculateGrade(r,{"12":75.5,"42":40}),/whole-number/);
 assert.throws(()=>calc.calculateGrade(r,{"12":76,"42":40}),/between 0 and 75/);
 assert.throws(()=>calc.calculateGrade(r,{"12":-1,"42":40}),/between 0 and 75/);
});
test("grade calculation requires every selected component",()=>{
 assert.throws(()=>calc.calculateGrade(route("2026-june","cs","9618-12-22"),{"12":70}),/every component/);
});
test("target planner estimates a common score across remaining components",()=>{
 const o=calc.planTarget(route("2026-june","physics","9702-12-22-33"),{"12":25,"22":40,"33":null},"a");
 assert.equal(o.missing.length,1);assert.ok(o.estimatedPercentage>0&&o.estimatedPercentage<=100);assert.equal(o.projectedRows.length,1);assert.ok(o.projectedTotal>=o.targetThreshold);
});
test("target planner detects a secured threshold",()=>{
 const o=calc.planTarget(route("2026-june","cs","9618-12-22"),{"12":75,"22":null},"c");assert.equal(o.alreadyReached,true);
});
test("target planner rejects invalid states and grades",()=>{
 const r=route("2026-june","maths","9709-12-42");
 assert.throws(()=>calc.planTarget(r,{"12":75,"42":50},"a"),/Leave the marks/);
 assert.throws(()=>calc.planTarget(r,{"12":75,"42":null},"A"),/target grade/);
});
console.log("Grade calculator tests: "+count+" suites completed.");if(process.exitCode)process.exit(process.exitCode);
