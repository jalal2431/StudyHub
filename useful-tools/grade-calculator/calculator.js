(function(root){
"use strict";
var Engine=root.StudyHubGradeEngine;
if(!Engine&&typeof require==="function")Engine=require("./engine.js");
if(!Engine)throw new Error("The StudyHub grade calculation engine must load before calculator.js.");
function prepareRoute(subject,route){
 if(!subject||!route||!Array.isArray(route.components)||!route.thresholds)throw new TypeError("A valid Cambridge component route is required.");
 var engineSubject={components:{}},componentData={};
 route.components.forEach(function(code){
  var component=subject.components[code];
  if(!component)throw new TypeError("Component "+code+" is missing from the verified subject data.");
  engineSubject.components[code]={max:component.rawMax,weight:component.factor};
  componentData[code]=component;
 });
 var grades=Array.isArray(route.grades)&&route.grades.length?route.grades.slice():Object.keys(route.thresholds);
 var engineRoute={id:route.id,components:route.components.slice(),thresholds:route.thresholds};
 return {id:route.id,label:route.label,components:route.components.slice(),thresholds:route.thresholds,grades:grades,level:route.level||(grades[0]==="A*"?"a":"as"),assessment:route.assessment||null,componentData:componentData,engineSubject:engineSubject,engineRoute:engineRoute};
}
function mapRows(route,components){
 return components.map(function(row){
  var component=route.componentData[row.id];
  return {code:row.id,name:component.name,rawMark:row.raw,rawMaximum:row.maxRaw,factor:row.weight,weightedMark:row.weighted,weightedMaximum:row.maxWeighted,complete:row.raw!==null};
 });
}
function calculateGrade(route,marks){
 var result=Engine.evaluate(route.engineSubject,route.engineRoute,marks||{});
 if(!result.ok)throw new Error(result.error);
 if(!result.complete)throw new Error("Enter a mark for every selected component before calculating your grade.");
 var rows=mapRows(route,result.components);
 var rawSum=result.components.reduce(function(n,row){return n+(row.raw===null?0:row.raw);},0);
 var rawMaximum=result.components.reduce(function(n,row){return n+row.maxRaw;},0);
 return {rows:rows,rawSum:rawSum,rawMaximum:rawMaximum,weightedSum:result.unroundedTotal,weightedMaximum:result.maxWeighted,syllabusTotal:result.total,grade:result.grade==="U"?"u":result.grade,thresholds:route.thresholds,grades:route.grades.slice(),level:route.level,assessment:route.assessment};
}
function planTarget(route,marks,targetGrade){
 var result=Engine.planTarget(route.engineSubject,route.engineRoute,marks||{},targetGrade);
 if(!result.ok)throw new Error(result.error);
 if(result.alreadyComplete)throw new Error("All selected components already have marks. Use Calculate my grade to see the final result.");
 if(result.reachable===false)throw new Error("This target cannot be reached with the remaining components.");
 var remaining=result.remaining||[];
 var projectedRows=remaining.map(function(row){
  var component=route.componentData[row.id],raw=row.suggestedRaw||0,weighted=row.suggestedWeighted==null?raw*row.weight:row.suggestedWeighted;
  return {code:row.id,name:component.name,rawMark:raw,rawMaximum:row.maxRaw,factor:row.weight,weightedMark:weighted,weightedMaximum:row.maxRaw*row.weight};
 });
 var projectedWeighted=projectedRows.reduce(function(n,row){return n+row.weightedMark;},0);
 var projectedRaw=projectedRows.reduce(function(n,row){return n+row.rawMark;},0);
 var currentRaw=route.components.reduce(function(n,code){var value=marks&&marks[code];return n+(value===null||value===undefined||String(value).trim()===""?0:Number(value));},0);
 var currentWeighted=result.currentTotal==null?0:result.currentTotal;
 var projectedTotal=result.suggestedTotal==null?Engine.roundSyllabusTotal(currentWeighted+projectedWeighted):result.suggestedTotal;
 return {targetGrade:targetGrade,targetThreshold:result.required,currentWeighted:currentWeighted,currentRoundedTotal:Engine.roundSyllabusTotal(currentWeighted),currentRaw:currentRaw,remainingWeightedMaximum:result.available==null?0:result.available,missing:remaining.map(function(row){return row.id;}),alreadyReached:!!result.alreadyMet,estimatedPercentage:result.requiredPercentage||0,projectedRows:projectedRows,projectedWeighted:projectedWeighted,projectedRaw:projectedRaw,projectedTotal:projectedTotal};
}
var api={prepareRoute:prepareRoute,calculateGrade:calculateGrade,planTarget:planTarget,roundSyllabusTotal:Engine.roundSyllabusTotal,gradeForTotal:Engine.gradeForTotal};
root.StudyHubGradeCalculator=api;
if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
