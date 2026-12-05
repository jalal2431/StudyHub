(function(){
"use strict";
var data=null,subjectKey="maths",seriesId="2026-06",level="AS",routeId="as-12-42",mode="calculate";
var $=function(id){return document.getElementById(id);};
var subjectSelect=$("gc-subject"),seriesSelect=$("gc-series"),levelSelect=$("gc-level"),routeSelect=$("gc-route"),componentBox=$("gc-components"),resultBox=$("gc-result"),thresholdBox=$("gc-thresholds"),targetSelect=$("gc-target-grade"),dataStatus=$("gc-data-status");
var calcTab=$("gc-mode-calculate"),targetTab=$("gc-mode-target"),targetControl=$("gc-target-control"),modeHelp=$("gc-mode-help");
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function fmt(n){return n==null?"—":String(Math.round(n*100)/100);}
function selectedSeries(){return data.series.find(function(s){return s.id===seriesId;});}
function subject(){var base=data.subjects[subjectKey],series=base.series[seriesId];return {name:base.name,code:base.code,components:base.components,routes:series.routes,source:series.source};}
function route(){return subject().routes.find(function(r){return r.id===routeId;});}
function componentName(id){
 var group=id.charAt(0);
 if(subjectKey==="maths")return ({"1":"Pure Mathematics 1","2":"Pure Mathematics 2","3":"Pure Mathematics 3","4":"Mechanics 1","5":"Statistics 1","6":"Statistics 2"})[group]||"Mathematics component";
 if(subjectKey==="physics")return ({"1":"Multiple Choice","2":"Structured Questions","3":"Practical","4":"A Level Structured Questions","5":"Planning, Analysis & Evaluation"})[group]||"Physics component";
 return ({"1":"Paper 1","2":"Paper 2","3":"Paper 3","4":"Paper 4"})[group]||"Computer Science component";
}
function maxTotal(r){return r.components.reduce(function(sum,id){var c=subject().components[id];return sum+c.max*c.weight;},0);}
function renderLevels(preferred){
 var available=[];subject().routes.forEach(function(r){if(available.indexOf(r.level)<0)available.push(r.level);});
 level=available.indexOf(preferred)>=0?preferred:available[0];
 levelSelect.innerHTML=available.map(function(x){return '<option value="'+esc(x)+'">'+(x==="AS"?"AS Level":"Full A Level (linear)")+'</option>';}).join("");
 levelSelect.value=level;renderRoutes();
}
function renderRoutes(preferred){
 var routes=subject().routes.filter(function(r){return r.level===level;});
 routeId=routes.some(function(r){return r.id===preferred;})?preferred:routes[0].id;
 routeSelect.innerHTML=routes.map(function(r){return '<option value="'+esc(r.id)+'">'+esc(r.title)+'</option>';}).join("");
 routeSelect.value=routeId;renderComponents();
}
function renderComponents(){
 var s=subject(),r=route();
 componentBox.innerHTML=r.components.map(function(id){
  var c=s.components[id];
  return '<label class="gc-component" for="gc-mark-'+id+'"><span class="gc-component-name"><b>Component '+id+'</b><small>'+esc(componentName(id))+'</small></span><span class="gc-component-meta"><span>Maximum <b>'+c.max+'</b></span><span>Weight × <b>'+fmt(c.weight)+'</b></span><span>Weighted max <b>'+fmt(c.max*c.weight)+'</b></span></span><span class="gc-input-wrap"><input id="gc-mark-'+id+'" class="gc-mark-input" data-component="'+id+'" type="number" min="0" max="'+c.max+'" step="1" inputmode="numeric" placeholder="Enter raw mark" aria-label="Raw mark for component '+id+'"><span>/ '+c.max+'</span></span></label>';
 }).join("");
 componentBox.querySelectorAll(".gc-mark-input").forEach(function(input){input.addEventListener("input",renderResult);});
 var grades=Object.keys(r.thresholds).sort(function(a,b){return r.thresholds[b]-r.thresholds[a];});
 targetSelect.innerHTML=grades.map(function(g){return '<option value="'+esc(g)+'">'+esc(g)+'</option>';}).join("");
 renderThresholds();renderResult();
}
function marks(){
 var v={};componentBox.querySelectorAll(".gc-mark-input").forEach(function(input){v[input.dataset.component]=input.value;});return v;
}
function renderThresholds(){
 var r=route(),max=maxTotal(r),grades=Object.keys(r.thresholds).sort(function(a,b){return r.thresholds[b]-r.thresholds[a];});
 thresholdBox.innerHTML=grades.map(function(g){var n=r.thresholds[g],pct=n/max*100;return '<div class="gc-threshold-row"><span class="gc-threshold-grade">'+esc(g)+'</span><span class="gc-threshold-track"><i style="width:'+Math.min(100,pct)+'%"></i></span><b>'+fmt(n)+'</b></div>';}).join("");
 $("gc-threshold-caption").textContent="Weighted marks · out of "+fmt(max);
}
function breakdown(result){
 return '<div class="gc-breakdown">'+result.components.map(function(c){return '<div class="gc-breakdown-row"><span>Component '+c.id+'</span><span>'+(c.raw===null?"Not entered":fmt(c.raw)+" / "+c.maxRaw)+'</span><b>'+(c.weighted===null?"—":fmt(c.weighted))+'</b></div>';}).join("")+'</div>';
}
function resultCard(grade,total,max,kind){
 var cls=kind||((grade==="A*"||grade==="A")?"high":(grade==="B"||grade==="C")?"mid":grade==="U"?"low":"pending");
 return '<div class="gc-grade-result '+cls+'"><span class="gc-result-kicker">'+(grade?"CALCULATED GRADE":"WEIGHTED MARKS SO FAR")+'</span><strong>'+(grade||fmt(total))+'</strong><span class="gc-result-total">'+fmt(total)+' / '+fmt(max)+' weighted marks'+(grade?" · grade "+grade:"")+'</span></div>';
}
function renderCalculate(result,r){
 if(!result.complete){
  resultBox.innerHTML='<div class="gc-result-heading"><span class="gc-result-kicker">YOUR CURRENT MARKS</span><h2>Keep adding your results.</h2><p>A grade is calculated only after every component in this combination has a valid mark. Component grades are not averaged.</p></div>'+resultCard(null,result.total,maxTotal(r),"pending")+'<div class="gc-progress-note">'+result.enteredCount+' of '+r.components.length+' components entered · '+result.missing.length+' remaining</div>'+breakdown(result);
  return;
 }
 resultBox.innerHTML='<div class="gc-result-heading"><span class="gc-result-kicker">YOUR CALCULATED RESULT</span><h2>Here is where your marks land.</h2><p>Compared with the official '+selectedSeries().label+' threshold for this exact component combination.</p></div>'+resultCard(result.grade,result.total,result.maxWeighted)+'<div class="gc-grade-message">'+(result.grade==="U"?"Your total is below the published E threshold for this route.":"Your weighted total meets the published "+esc(result.grade)+" threshold for this route.")+'</div>'+breakdown(result)+'<div class="gc-source-foot">This is a threshold-based calculation from the marks entered. It is not an official result or a prediction of future exam thresholds.</div>';
}
function renderTarget(r){
 var target=targetSelect.value||Object.keys(r.thresholds)[0],plan=window.StudyHubGradeEngine.planTarget(subject(),r,marks(),target);
 if(!plan.ok){resultBox.innerHTML='<div class="gc-alert">'+esc(plan.error)+'</div>';return;}
 var html='<div class="gc-result-heading"><span class="gc-result-kicker">TARGET GRADE PLANNER</span><h2>Plan for grade '+esc(target)+'.</h2><p>Enter marks already achieved and leave unattempted components blank.</p></div>';
 html+=resultCard(null,plan.currentTotal==null?(plan.total||0):plan.currentTotal,maxTotal(r),"pending");
 if(plan.alreadyComplete){
  html+='<div class="gc-target-message '+(plan.achieved?"success":"warn")+'">'+(plan.achieved?"Your completed total meets the "+esc(target)+" threshold.":"Your completed total is below the "+esc(target)+" threshold.")+' Actual grade: '+esc(plan.actualGrade)+'.</div>'+breakdown({components:plan.components});
 }else if(plan.alreadyMet){
  html+='<div class="gc-target-message success">Your entered marks already meet the '+esc(target)+' threshold of '+plan.required+' weighted marks. Any marks on remaining components will add to your total.</div>';
  html+='<p class="gc-target-subtitle">Remaining components</p>'+plan.remaining.map(function(c){return '<div class="gc-suggestion"><b>Component '+c.id+'</b><span>Target already reached · max '+c.maxRaw+'</span></div>';}).join("");
 }else if(!plan.reachable){
  html+='<div class="gc-target-message warn">This target is unreachable with the current marks. You need '+fmt(plan.needed)+' more weighted marks, but only '+fmt(plan.available)+' remain available.</div>';
 }else{
  html+='<div class="gc-target-stat"><span>More weighted marks needed</span><b>'+fmt(plan.needed)+' / '+fmt(plan.available)+'</b></div><div class="gc-target-bar"><i style="width:'+Math.min(100,plan.requiredPercentage)+'%"></i></div><div class="gc-target-message">'+fmt(plan.requiredPercentage)+'% of the remaining weighted marks is needed on average.</div><p class="gc-target-subtitle">One evenly spread planning example</p>'+plan.remaining.map(function(c){return '<div class="gc-suggestion"><b>Component '+c.id+'</b><span>'+c.suggestedRaw+' / '+c.maxRaw+' raw marks</span></div>';}).join("")+'<div class="gc-source-foot">This is an evenly spread example, not a unique required mark for each paper. Different combinations of marks can reach the same syllabus threshold.</div>';
 }
 resultBox.innerHTML=html;
}
function renderResult(){
 if(!data||!route())return;
 dataStatus.textContent="Published threshold data · "+selectedSeries().label;
 $("gc-series-source").href=subject().source;$("gc-series-source").textContent="Official "+selectedSeries().label+" "+subject().code+" threshold PDF ↗";
 var r=route();
 if(mode==="target"){renderTarget(r);return;}
 var result=window.StudyHubGradeEngine.evaluate(subject(),r,marks());
 if(!result.ok){resultBox.innerHTML='<div class="gc-alert">'+esc(result.error)+'</div>';return;}
 renderCalculate(result,r);
}
function setMode(next){
 mode=next;calcTab.classList.toggle("active",mode==="calculate");calcTab.setAttribute("aria-pressed",String(mode==="calculate"));
 targetTab.classList.toggle("active",mode==="target");targetTab.setAttribute("aria-pressed",String(mode==="target"));
 targetControl.hidden=mode!=="target";
 modeHelp.textContent=mode==="calculate"?"Enter every component mark to calculate the syllabus grade.":"Enter marks already achieved; leave remaining components blank to plan a target grade.";
 renderResult();
}
function start(){
 subjectSelect.value=subjectKey;
 seriesSelect.innerHTML=data.series.map(function(s){return '<option value="'+esc(s.id)+'">'+esc(s.label)+' · published</option>';}).join("");
 seriesSelect.value=seriesId;
 seriesSelect.addEventListener("change",function(){seriesId=seriesSelect.value;renderLevels("AS");});
 subjectSelect.addEventListener("change",function(){subjectKey=subjectSelect.value;renderLevels("AS");});
 levelSelect.addEventListener("change",function(){level=levelSelect.value;renderRoutes();});
 routeSelect.addEventListener("change",function(){routeId=routeSelect.value;renderComponents();});
 targetSelect.addEventListener("change",renderResult);
 calcTab.addEventListener("click",function(){setMode("calculate");});
 targetTab.addEventListener("click",function(){setMode("target");});
 $("gc-clear").addEventListener("click",function(){componentBox.querySelectorAll(".gc-mark-input").forEach(function(input){input.value="";});renderResult();});
 renderLevels("AS");setMode("calculate");
}
fetch("data.json").then(function(r){if(!r.ok)throw new Error("The June 2026 official grade data could not be loaded.");return r.json();}).then(function(json){data=json;start();}).catch(function(error){dataStatus.textContent="Grade data unavailable";resultBox.innerHTML='<div class="gc-alert">'+esc(error.message)+'</div>';});
})();