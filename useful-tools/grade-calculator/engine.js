(function(root){
"use strict";
function roundSyllabusTotal(total){
  var value=Math.round(total*100)/100, fraction=value-Math.floor(value);
  return Math.abs(fraction-0.5)<1e-8?Math.ceil(value):value;
}
function gradeForTotal(route,total){
  var grades=Object.keys(route.thresholds).sort(function(a,b){return route.thresholds[b]-route.thresholds[a];});
  for(var i=0;i<grades.length;i++)if(total>=route.thresholds[grades[i]])return grades[i];
  return "U";
}
function evaluate(subject,route,values){
  if(!subject||!route||!Array.isArray(route.components))return {ok:false,error:"Choose a valid subject and component combination."};
  var components=[],missing=[],errors=[],total=0,entered=0,maxWeighted=0;
  route.components.forEach(function(id){
    var def=subject.components[id];
    if(!def){errors.push("Component "+id+" has no verified maximum mark or weighting factor.");return;}
    var raw=values&&Object.prototype.hasOwnProperty.call(values,id)?values[id]:"",weightedMax=def.max*def.weight;
    maxWeighted+=weightedMax;
    if(raw===null||raw===undefined||String(raw).trim()===""){
      missing.push(id);components.push({id:id,raw:null,maxRaw:def.max,weight:def.weight,weighted:null,maxWeighted:weightedMax});return;
    }
    var n=Number(raw);
    if(!Number.isFinite(n)||!Number.isInteger(n)||n<0||n>def.max){
      errors.push("Component "+id+" must be a whole number from 0 to "+def.max+".");
      components.push({id:id,raw:raw,maxRaw:def.max,weight:def.weight,weighted:null,maxWeighted:weightedMax});return;
    }
    var weighted=n*def.weight;total+=weighted;entered++;
    components.push({id:id,raw:n,maxRaw:def.max,weight:def.weight,weighted:weighted,maxWeighted:weightedMax});
  });
  if(errors.length)return {ok:false,error:errors.join(" "),components:components,missing:missing};
  var rounded=roundSyllabusTotal(total);
  return {ok:true,complete:missing.length===0,components:components,missing:missing,enteredCount:entered,total:rounded,unroundedTotal:Math.round(total*100)/100,maxWeighted:maxWeighted,remainingWeightedMax:Math.max(0,maxWeighted-total),grade:missing.length===0?gradeForTotal(route,rounded):null};
}
function planTarget(subject,route,values,targetGrade){
  var result=evaluate(subject,route,values);
  if(!result.ok)return result;
  if(!Object.prototype.hasOwnProperty.call(route.thresholds,targetGrade))return {ok:false,error:"Choose a grade available for this component combination."};
  var required=route.thresholds[targetGrade],currentRaw=result.unroundedTotal,roundedCurrent=roundSyllabusTotal(currentRaw);
  var remaining=result.components.filter(function(c){return c.raw===null;});
  var available=remaining.reduce(function(sum,c){return sum+c.maxWeighted;},0);
  if(!remaining.length)return {ok:true,complete:true,targetGrade:targetGrade,alreadyComplete:true,achieved:result.total>=required,total:result.total,required:required,actualGrade:result.grade,components:result.components};
  if(roundedCurrent>=required)return {ok:true,complete:false,targetGrade:targetGrade,alreadyMet:true,currentTotal:currentRaw,required:required,remaining:remaining.map(function(c){return {id:c.id,maxRaw:c.maxRaw,weight:c.weight,suggestedRaw:0};}),requiredPercentage:0,available:available};
  var needed=required-currentRaw;
  if(needed>available+1e-9)return {ok:true,complete:false,targetGrade:targetGrade,reachable:false,currentTotal:currentRaw,required:required,needed:needed,available:available,shortfall:needed-available};
  var fraction=needed/available;
  var suggestions=remaining.map(function(c){
    var raw=Math.min(c.maxRaw,Math.ceil(c.maxRaw*fraction-1e-10));
    return {id:c.id,maxRaw:c.maxRaw,weight:c.weight,suggestedRaw:raw,suggestedWeighted:raw*c.weight};
  });
  var suggestedWeighted=suggestions.reduce(function(sum,c){return sum+c.suggestedWeighted;},0);
  var suggestedTotal=roundSyllabusTotal(currentRaw+suggestedWeighted);
  return {ok:true,complete:false,targetGrade:targetGrade,reachable:true,currentTotal:currentRaw,required:required,needed:needed,available:available,requiredPercentage:fraction*100,remaining:suggestions,suggestedTotal:suggestedTotal,suggestedGrade:gradeForTotal(route,suggestedTotal)};
}
var api={roundSyllabusTotal:roundSyllabusTotal,gradeForTotal:gradeForTotal,evaluate:evaluate,planTarget:planTarget};
root.StudyHubGradeEngine=api;
if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);