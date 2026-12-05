"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const data=require("./grade-data.js");
const Engine=require("./engine.js");
const calc=require("./calculator.js");
let count=0;
function test(name,fn){count++;try{fn();console.log("PASS "+name);}catch(e){console.error("FAIL "+name+": "+e.message);process.exitCode=1;}}
function series(id){const s=data.series.find(x=>x.id===id);assert.ok(s,"series "+id);return s;}
function route(seriesId,subjectKey,id){const s=series(seriesId).subjects[subjectKey],r=s&&s.routes.find(x=>x.id===id);assert.ok(r,"route "+id);return calc.prepareRoute(data.subjects[subjectKey],r);}
test("every advertised route has complete component metadata, route maximum and descending thresholds",()=>{
 data.series.forEach(s=>Object.keys(s.subjects).forEach(key=>s.subjects[key].routes.forEach(r=>{
  const prepared=calc.prepareRoute(data.subjects[key],r);
  const max=r.components.reduce((n,c)=>n+data.subjects[key].components[c].rawMax*data.subjects[key].components[c].factor,0);
  assert.equal(max,r.maxWeightedMark||s.subjects[key].maxWeightedMark,s.id+" "+r.id);
  const thresholds=prepared.grades.map(g=>r.thresholds[g]);
  thresholds.forEach((v,i)=>{assert.ok(Number.isInteger(v),s.id+" "+r.id+" missing "+prepared.grades[i]);if(i)assert.ok(thresholds[i-1]>=v,s.id+" "+r.id+" threshold order");});
 })));
});
test("June 2026 route catalogue contains every published AS and A Level combination",()=>{
 const june=series("2026-june");
 assert.equal(june.subjects.maths.routes.length,52);
 assert.equal(june.subjects.physics.routes.length,36);
 assert.equal(june.subjects.cs.routes.length,19);
 [["maths",37],["physics",28],["cs",15]].forEach(([key,count])=>{
  const routes=june.subjects[key].routes.filter(r=>r.level==="a");
  assert.equal(routes.length,count,key+" A Level routes");
  assert.equal(new Set(routes.map(r=>r.id)).size,count,key+" unique A Level route IDs");
 });
});
test("June 2026 A Level route maxima match the official weighted maxima",()=>{
 const june=series("2026-june");
 const expected={maths:{two:150,other:250},physics:{two:150,other:260},cs:{two:150,other:300}};
 Object.keys(expected).forEach(key=>june.subjects[key].routes.filter(r=>r.level==="a").forEach(r=>{
  const max=r.components.length===2?expected[key].two:expected[key].other;
  assert.equal(r.maxWeightedMark,max,key+" "+r.id);
 }));
});
test("June 2026 standalone AS components use their published thresholds",()=>{
 const cases=[["maths","9709-50",63],["maths","9709-58",63],["maths","9709-59",63],["physics","9702-50",59],["cs","9618-50",61]];
 cases.forEach(([subject,id,threshold])=>{
  const r=route("2026-june",subject,id);
  const o=calc.calculateGrade(r,{[r.components[0]]:r.componentData[r.components[0]].rawMax});
  assert.equal(o.weightedMaximum,75,subject+" "+id);
  assert.equal(o.thresholds.a,threshold,subject+" "+id);
 });
});
test("March 2026 includes every published Mathematics and Physics A Level route",()=>{
 const s=series("2026-march");
 assert.equal(s.subjects.maths.routes.length,14);
 assert.equal(s.subjects.physics.routes.length,9);
 assert.equal(s.subjects.cs,undefined);
 assert.equal(s.subjects.maths.routes.filter(r=>r.level==="a").length,11);
 assert.equal(s.subjects.physics.routes.filter(r=>r.level==="a").length,8);
});
test("November 2025 includes every published A Level route for all three subjects",()=>{
 const s=series("2025-november");
 assert.equal(s.subjects.maths.routes.length,47);
 assert.equal(s.subjects.physics.routes.length,33);
 assert.equal(s.subjects.cs.routes.length,17);
 assert.equal(s.subjects.maths.routes.filter(r=>r.level==="a").length,35);
 assert.equal(s.subjects.physics.routes.filter(r=>r.level==="a").length,26);
 assert.equal(s.subjects.cs.routes.filter(r=>r.level==="a").length,13);
});
test("historical A Level routes use their official weighted maxima",()=>{
 const checks=[["2026-march","maths",250],["2026-march","physics",260],["2025-november","maths",250],["2025-november","physics",260],["2025-november","cs",300]];
 checks.forEach(([seriesId,key,expected])=>{
  const s=series(seriesId).subjects[key];
  s.routes.filter(r=>r.level==="a").forEach(r=>assert.equal(r.maxWeightedMark,expected,seriesId+" "+key+" "+r.id));
 });
});
test("November 2025 Computer Science includes its standalone AS 11 + 22 route",()=>{
 const r=route("2025-november","cs","9618-11-22");
 assert.equal(r.thresholds.a,95);
 assert.equal(calc.calculateGrade(r,{"11":75,"22":75}).weightedMaximum,150);
});
test("March 2026 Mathematics linear A Level route calculates A* out of 250",()=>{
 const o=calc.calculateGrade(route("2026-march","maths","a-9709-march-lin-12-32-42-52"),{"12":75,"32":75,"42":50,"52":50});
 assert.equal(o.weightedMaximum,250);assert.equal(o.grade,"A*");assert.equal(o.thresholds["A*"],228);
});
test("March 2026 Physics linear A Level route calculates A* out of 260",()=>{
 const o=calc.calculateGrade(route("2026-march","physics","a-9702-march-lin-12-22-33-42-52"),{"12":40,"22":60,"33":40,"42":100,"52":30});
 assert.equal(o.weightedMaximum,260);assert.equal(o.grade,"A*");assert.equal(o.thresholds["A*"],210);
});
test("November 2025 Mathematics linear A Level route calculates A* out of 250",()=>{
 const o=calc.calculateGrade(route("2025-november","maths","a-9709-nov-lin-15-35-45-55"),{"15":75,"35":75,"45":50,"55":50});
 assert.equal(o.weightedMaximum,250);assert.equal(o.grade,"A*");assert.equal(o.thresholds["A*"],227);
});
test("November 2025 Physics linear A Level route calculates A* out of 260",()=>{
 const o=calc.calculateGrade(route("2025-november","physics","a-9702-nov-lin-14-24-37-44-54"),{"14":40,"24":60,"37":40,"44":100,"54":30});
 assert.equal(o.weightedMaximum,260);assert.equal(o.grade,"A*");assert.equal(o.thresholds["A*"],214);
});
test("November 2025 Computer Science linear A Level route calculates A* out of 300",()=>{
 const o=calc.calculateGrade(route("2025-november","cs","a-9618-nov-lin-11-22-32-42"),{"11":75,"22":75,"32":75,"42":75});
 assert.equal(o.weightedMaximum,300);assert.equal(o.grade,"A*");assert.equal(o.thresholds["A*"],233);
});
test("June 2026 Mathematics AS P1 plus Mechanics 1 calculates the published grade",()=>{
 const o=calc.calculateGrade(route("2026-june","maths","9709-12-42"),{"12":60,"42":39});
 assert.equal(o.weightedMaximum,125);assert.equal(o.syllabusTotal,99);assert.equal(o.grade,"a");
});
test("June 2026 Physics AS practical 33 uses the 0.75 weighting",()=>{
 const o=calc.calculateGrade(route("2026-june","physics","9702-12-22-33"),{"12":40,"22":60,"33":40});
 assert.equal(o.rows[2].factor,.75);assert.equal(o.weightedMaximum,130);assert.equal(o.weightedSum,130);
});
test("fractional weighted marks are preserved except totals ending in .5",()=>{
 const r=route("2026-june","physics","9702-12-22-33");
 const o=calc.calculateGrade(r,{"12":30,"22":40,"33":35});
 assert.equal(o.weightedSum,96.25);assert.equal(o.syllabusTotal,96.25);
 assert.equal(calc.roundSyllabusTotal(94.5),95);assert.equal(calc.roundSyllabusTotal(94.25),94.25);assert.equal(calc.roundSyllabusTotal(94.75),94.75);
});
test("June 2026 Computer Science AS uses its own thresholds",()=>{
 const o=calc.calculateGrade(route("2026-june","cs","9618-12-22"),{"12":50,"22":49});
 assert.equal(o.syllabusTotal,99);assert.equal(o.grade,"a");
});
test("November 2025 Mathematics AS uses its published route threshold",()=>{
 const r=route("2025-november","maths","9709-12-42");assert.equal(r.thresholds.a,95);
 assert.equal(calc.calculateGrade(r,{"12":45,"42":50}).grade,"a");
});
test("November 2025 Physics practical 34 uses its specific weighting and threshold",()=>{
 const r=route("2025-november","physics","9702-12-22-34");
 assert.equal(r.thresholds.a,98);assert.equal(r.componentData["34"].factor,.75);
 const o=calc.calculateGrade(r,{"12":40,"22":60,"34":40});assert.equal(o.weightedMaximum,130);assert.equal(o.weightedSum,130);
});
test("November 2025 Computer Science thresholds are series-specific",()=>{
 const r=route("2025-november","cs","9618-12-22");assert.equal(r.thresholds.a,95);assert.equal(r.thresholds.c,64);
});
test("March 2026 Mathematics AS routes remain available alongside A Level routes",()=>{
 const s=series("2026-march"),as=s.subjects.maths.routes.filter(r=>r.level!=="a");
 assert.equal(as.length,3);
 assert.equal(as.find(r=>r.id==="9709-12-42").thresholds.a,111);
});
test("March 2026 Physics AS route remains available alongside A Level routes",()=>{
 const s=series("2026-march"),as=s.subjects.physics.routes.filter(r=>r.level!=="a");
 assert.equal(as.length,1);
 assert.equal(as[0].thresholds.a,102);assert.equal(s.subjects.cs,undefined);
});
test("June 2026 Mathematics A Level linear route calculates A* out of 250",()=>{
 const o=calc.calculateGrade(route("2026-june","maths","a-9709-ax"),{"11":75,"31":75,"41":50,"51":50});
 assert.equal(o.weightedMaximum,250);assert.equal(o.grade,"A*");assert.equal(o.thresholds["A*"],223);
});
test("June 2026 Mathematics component 69 is present and the 59 + 69 route calculates",()=>{
 const r=route("2026-june","maths","a-9709-59-69");
 const o=calc.calculateGrade(r,{"59":75,"69":75});
 assert.equal(r.componentData["69"].rawMax,75);assert.equal(o.weightedMaximum,150);assert.equal(o.grade,"A*");
});
test("June 2026 Physics A Level route calculates A* out of 260",()=>{
 const o=calc.calculateGrade(route("2026-june","physics","a-9702-lin-11"),{"11":40,"21":60,"31":40,"41":100,"51":30});
 assert.equal(o.weightedMaximum,260);assert.equal(o.grade,"A*");assert.equal(o.thresholds["A*"],198);
});
test("June 2026 Computer Science A Level route calculates A* out of 300",()=>{
 const o=calc.calculateGrade(route("2026-june","cs","a-9618-lin-11"),{"11":75,"21":75,"31":75,"41":75});
 assert.equal(o.weightedMaximum,300);assert.equal(o.grade,"A*");assert.equal(o.thresholds["A*"],240);
});
test("A Level target planner accepts A* and returns component suggestions",()=>{
 const o=calc.planTarget(route("2026-june","maths","a-9709-ax"),{"11":75,"31":70,"41":null,"51":null},"A*");
 assert.equal(o.targetGrade,"A*");assert.equal(o.targetThreshold,223);assert.equal(o.currentRaw,145);assert.equal(o.currentWeighted,145);assert.ok(o.projectedTotal>=223);assert.equal(o.projectedRows.length,2);
});
test("AS target planner rejects an A Level grade",()=>{
 assert.throws(()=>calc.planTarget(route("2026-june","maths","9709-12-42"),{"12":60,"42":null},"A*"),/grade available/);
});
test("target planner identifies a secured threshold",()=>{
 const o=calc.planTarget(route("2026-june","cs","9618-12-22"),{"12":75,"22":null},"c");
 assert.equal(o.alreadyReached,true);assert.equal(o.estimatedPercentage,0);
});
test("marks must be whole numbers within component limits",()=>{
 const r=route("2026-june","maths","9709-12-42");
 assert.throws(()=>calc.calculateGrade(r,{"12":75.5,"42":40}),/whole number/);
 assert.throws(()=>calc.calculateGrade(r,{"12":76,"42":40}),/whole number/);
 assert.throws(()=>calc.calculateGrade(r,{"12":-1,"42":40}),/whole number/);
});
test("grade calculation requires every selected component",()=>{
 assert.throws(()=>calc.calculateGrade(route("2026-june","cs","9618-12-22"),{"12":70}),/every selected component/);
});
test("calculator page loads the engine and live data before the UI",()=>{
 const html=fs.readFileSync(path.join(__dirname,"index.html"),"utf8");
 const engine=html.indexOf('src="engine.js"'),data=html.indexOf('src="grade-data.js"'),adapter=html.indexOf('src="calculator.js"'),app=html.indexOf('src="app.js"');
 assert.ok(engine>=0&&data>engine&&adapter>data&&app>adapter);
});
console.log("Live grade calculator tests: "+count+" checks completed.");
if(process.exitCode)process.exit(process.exitCode);
