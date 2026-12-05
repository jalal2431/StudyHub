"use strict";
const assert=require("node:assert/strict");
const data=require("./data.json");
const Engine=require("./engine.js");
const results=[];
function test(name,fn){try{fn();results.push({name:name,pass:true});}catch(error){results.push({name:name,pass:false,error:error.message});}}
function subject(key){return data.subjects[key];}
function route(key,id){return subject(key).series["2026-06"].routes.find(function(r){return r.id===id;});}
test("Official data contains two published series and all three subjects",function(){assert.deepEqual(Object.keys(data.subjects).sort(),["cs","maths","physics"]);assert.equal(data.series[0].label,"June 2026");assert.equal(data.series[1].label,"November 2025");});
test("November 2025 Mathematics AS P1 plus Mechanics 1 uses its own threshold",function(){var s=subject("maths"),rt=s.series["2025-11"].routes.find(function(x){return x.id==="as-12-42";});var r=Engine.evaluate(s,rt,{"12":60,"42":35});assert.equal(r.total,95);assert.equal(r.grade,"A");});
test("November 2025 Physics includes practical variant 36 at 0.75 weighting",function(){var s=subject("physics"),rt=s.series["2025-11"].routes.find(function(x){return x.id==="as-13-23-36";});assert.equal(s.components["36"].weight,.75);var r=Engine.evaluate(s,rt,{"13":40,"23":50,"36":8});assert.equal(r.total,96);assert.equal(r.grade,"A");});
test("November 2025 Computer Science AS uses its own component thresholds",function(){var s=subject("cs"),rt=s.series["2025-11"].routes.find(function(x){return x.id==="as-11-21";});var r=Engine.evaluate(s,rt,{"11":50,"21":45});assert.equal(r.total,95);assert.equal(r.grade,"A");});
test("Mathematics AS P1 plus Mechanics 1 applies the exact official route",function(){var r=Engine.evaluate(subject("maths"),route("maths","as-12-42"),{"12":60,"42":35});assert.equal(r.ok,true);assert.equal(r.complete,true);assert.equal(r.total,95);assert.equal(r.grade,"B");});
test("Physics AS practical 33 is weighted at 0.75",function(){var s=subject("physics"),rt=route("physics","as-12-22-33");assert.equal(s.components["33"].weight,.75);var r=Engine.evaluate(s,rt,{"12":30,"22":40,"33":40});assert.equal(r.total,100);assert.equal(r.grade,"A");});
test("Physics practical variant 34 uses its own exact threshold",function(){var r=Engine.evaluate(subject("physics"),route("physics","as-12-22-34"),{"12":30,"22":40,"34":40});assert.equal(r.total,100);assert.equal(r.grade,"A");assert.equal(route("physics","as-12-22-34").thresholds.A,94);});
test("Computer Science AS route maps an overall weighted total to a grade",function(){var r=Engine.evaluate(subject("cs"),route("cs","as-12-22"),{"12":48,"22":50});assert.equal(r.total,98);assert.equal(r.grade,"B");});
test("Full A Level routes include their A* threshold",function(){var r=Engine.evaluate(subject("cs"),route("cs","al-12-22-32-42"),{"12":60,"22":60,"32":60,"42":60});assert.equal(r.grade,"A*");assert.equal(route("cs","al-12-22-32-42").thresholds["A*"],240);});
test("A syllabus total ending in .5 is rounded up",function(){assert.equal(Engine.roundSyllabusTotal(94.5),95);assert.equal(Engine.roundSyllabusTotal(94.25),94.25);});
test("Fractional and out-of-range raw component marks are rejected",function(){assert.equal(Engine.evaluate(subject("maths"),route("maths","as-12-42"),{"12":20.5,"42":20}).ok,false);assert.equal(Engine.evaluate(subject("maths"),route("maths","as-12-42"),{"12":76,"42":20}).ok,false);});
test("Partial mark entry never invents a grade",function(){var r=Engine.evaluate(subject("physics"),route("physics","as-12-22-33"),{"12":30,"22":40,"33":""});assert.equal(r.ok,true);assert.equal(r.complete,false);assert.equal(r.grade,null);assert.equal(r.missing.length,1);});
test("Target planner calculates a practical mark suggestion using its weighting",function(){var r=Engine.planTarget(subject("physics"),route("physics","as-12-22-33"),{"12":30,"22":40},"A");assert.equal(r.ok,true);assert.equal(r.reachable,true);assert.equal(r.required,95);assert.equal(r.remaining[0].suggestedRaw,34);assert.equal(r.suggestedGrade,"A");});
test("Target planner uses unrounded partial totals when another component remains",function(){var r=Engine.planTarget(subject("physics"),route("physics","as-12-22-33"),{"12":40,"22":50},"A");assert.equal(r.reachable,true);assert.equal(r.currentTotal,90);assert.equal(r.needed,5);});
test("Thresholds and component references exist for every route",function(){Object.keys(data.subjects).forEach(function(key){var s=subject(key);Object.keys(s.series).forEach(function(seriesId){s.series[seriesId].routes.forEach(function(r){r.components.forEach(function(id){assert.ok(s.components[id],"missing "+key+" component "+id);});var grades=Object.values(r.thresholds);for(var i=1;i<grades.length;i++)assert.ok(grades[i-1]>grades[i],"threshold order is not descending: "+seriesId+" "+r.id);});});});});
var failures=results.filter(function(r){return !r.pass;});
console.log("Grade calculator: "+(results.length-failures.length)+"/"+results.length+" tests passed");
results.forEach(function(r){console.log((r.pass?"PASS ":"FAIL ")+r.name+(r.error?" — "+r.error:""));});
if(failures.length)process.exitCode=1;