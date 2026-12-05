(function(root){
"use strict";
var ORDER=["a","b","c","d","e"];
function gradeOrder(route){return route&&Array.isArray(route.grades)&&route.grades.length?route.grades:ORDER;}
function roundSyllabusTotal(value){
 if(!Number.isFinite(value)||value<0)throw new TypeError("Syllabus total must be a non-negative finite number.");
 return Math.floor(value+.5);
}
function validateRawMark(component,value){
 if(value===null||value===undefined||value==="")return null;
 var mark=typeof value==="number"?value:Number(String(value).trim());
 if(!Number.isFinite(mark)||!Number.isInteger(mark))throw new RangeError("Enter a whole-number mark for "+component.name+".");
 if(mark<0||mark>component.rawMax)throw new RangeError(component.name+" must be between 0 and "+component.rawMax+".");
 return mark;
}
function gradeForTotal(route,total){
 var grades=gradeOrder(route);
 for(var i=0;i<grades.length;i++){var g=grades[i];if(total>=route.thresholds[g])return g;}
 return "u";
}
function maxWeighted(component){return component.rawMax*component.factor;}
function prepareRoute(subject,route){
 var prepared={id:route.id,label:route.label,components:route.components.slice(),thresholds:route.thresholds,grades:gradeOrder(route).slice(),level:route.level||"as",assessment:route.assessment||null,maxWeightedMark:route.maxWeightedMark||null,componentData:{}};
 route.components.forEach(function(code){prepared.componentData[code]=subject.components[code];});
 return prepared;
}
function summarize(route,marks,allowMissing){
 if(!route||!Array.isArray(route.components)||!route.thresholds)throw new TypeError("A valid Cambridge component route is required.");
 var rows=[],rawSum=0,rawMaximum=0,weightedSum=0,weightedMaximum=0,missing=[];
 route.components.forEach(function(code){
  var c=route.componentData[code];if(!c)throw new TypeError("Component "+code+" is missing from the route data.");
  var mark=validateRawMark(c,marks?marks[code]:null);
  rawMaximum+=c.rawMax;weightedMaximum+=maxWeighted(c);
  if(mark===null){missing.push(code);rows.push({code:code,name:c.name,rawMark:null,rawMaximum:c.rawMax,factor:c.factor,weightedMark:null,weightedMaximum:maxWeighted(c),complete:false});}
  else{rawSum+=mark;var weighted=mark*c.factor;weightedSum+=weighted;rows.push({code:code,name:c.name,rawMark:mark,rawMaximum:c.rawMax,factor:c.factor,weightedMark:weighted,weightedMaximum:maxWeighted(c),complete:true});}
 });
 if(!allowMissing&&missing.length)throw new Error("Enter a mark for every component before calculating your grade.");
 return {rows:rows,rawSum:rawSum,rawMaximum:rawMaximum,weightedSum:weightedSum,weightedMaximum:weightedMaximum,missing:missing,complete:missing.length===0};
}
function calculateGrade(route,marks){
 var s=summarize(route,marks,false),total=roundSyllabusTotal(s.weightedSum);
 return {rows:s.rows,rawSum:s.rawSum,rawMaximum:s.rawMaximum,weightedSum:s.weightedSum,weightedMaximum:s.weightedMaximum,syllabusTotal:total,grade:gradeForTotal(route,total),thresholds:route.thresholds,grades:gradeOrder(route).slice(),level:route.level,assessment:route.assessment};
}
function planTarget(route,marks,targetGrade){
 var grades=gradeOrder(route);
 if(grades.indexOf(targetGrade)===-1)throw new RangeError("Choose a target grade from "+grades.join(", ")+".");
 var s=summarize(route,marks,true);
 if(!s.missing.length)throw new Error("Leave the marks for papers you have not taken blank to plan a target grade.");
 var threshold=route.thresholds[targetGrade];
 if(!Number.isFinite(threshold))throw new RangeError("The selected route does not contain a valid threshold for "+targetGrade+".");
 var already=roundSyllabusTotal(s.weightedSum)>=threshold;
 var ratio=0,projectedRows=[],projectedWeighted=0,projectedRaw=0;
 if(!already){
  var found=false;
  for(var step=0;step<=10000;step++){
   var trialRatio=step/10000,added=0,trialRows=[];
   s.rows.forEach(function(row){
    if(row.complete)return;
    var c=route.componentData[row.code],raw=Math.round(c.rawMax*trialRatio),weighted=raw*c.factor;
    added+=weighted;trialRows.push({code:row.code,name:c.name,rawMark:raw,rawMaximum:c.rawMax,factor:c.factor,weightedMark:weighted,weightedMaximum:maxWeighted(c)});
   });
   if(roundSyllabusTotal(s.weightedSum+added)>=threshold){
    ratio=trialRatio;projectedRows=trialRows;projectedWeighted=added;
    projectedRaw=trialRows.reduce(function(n,row){return n+row.rawMark;},0);found=true;break;
   }
  }
  if(!found)throw new Error("This target cannot be reached with the remaining components.");
 }else{
  s.rows.forEach(function(row){if(!row.complete){var c=route.componentData[row.code];projectedRows.push({code:row.code,name:c.name,rawMark:0,rawMaximum:c.rawMax,factor:c.factor,weightedMark:0,weightedMaximum:maxWeighted(c)});}});
 }
 return {targetGrade:targetGrade,targetThreshold:threshold,grades:grades.slice(),level:route.level,assessment:route.assessment,currentWeighted:s.weightedSum,currentRoundedTotal:roundSyllabusTotal(s.weightedSum),currentRaw:s.rawSum,remainingWeightedMaximum:s.rows.filter(function(row){return !row.complete;}).reduce(function(n,row){return n+row.weightedMaximum;},0),missing:s.missing,alreadyReached:already,estimatedPercentage:ratio*100,projectedRows:projectedRows,projectedWeighted:projectedWeighted,projectedRaw:projectedRaw,projectedTotal:roundSyllabusTotal(s.weightedSum+projectedWeighted)};
}
var api={roundSyllabusTotal:roundSyllabusTotal,gradeForTotal:gradeForTotal,prepareRoute:prepareRoute,calculateGrade:calculateGrade,planTarget:planTarget,validateRawMark:validateRawMark};
root.StudyHubGradeCalculator=api;
if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
