(function(){
"use strict";
var data=window.STUDYHUB_GRADE_DATA,calc=window.StudyHubGradeCalculator,$=function(id){return document.getElementById(id);};
var state={subject:"maths",routeId:"9709-12-42",mode:"calculate"};
var subjectSelect=$("gc-subject"),seriesSelect=$("gc-series"),routeSelect=$("gc-route"),components=$("gc-components"),result=$("gc-result"),run=$("gc-run"),targetWrap=$("gc-target-wrap"),targetSelect=$("gc-target");
function esc(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function subject(){return data.subjects[state.subject];}
function routeData(){var s=subject();return s.routes.find(function(r){return r.id===state.routeId;})||s.routes[0];}
function route(){return calc.prepareRoute(subject(),routeData());}
function markValues(){var out={};components.querySelectorAll("[data-component-mark]").forEach(function(input){out[input.dataset.componentMark]=input.value.trim()===""?null:Number(input.value);});return out;}
function fmt(v){return Number(v).toLocaleString("en-US",{maximumFractionDigits:2});}
function gradeClass(g){return g==="u"?"gc-grade-u":"gc-grade-"+g;}
function mode(mode){
 state.mode=mode;$("gc-mode-calculate").setAttribute("aria-pressed",String(mode==="calculate"));$("gc-mode-target").setAttribute("aria-pressed",String(mode==="target"));targetWrap.hidden=mode!=="target";
 run.textContent=mode==="calculate"?"Calculate my grade":"Plan my target grade";
 result.innerHTML='<div class="gc-empty"><span class="gc-empty-icon">✦</span><b>'+(mode==="calculate"?"Your result will appear here":"Your target plan will appear here")+'</b><p>'+(mode==="calculate"?"Enter a mark for every component to calculate your Cambridge AS grade.":"Enter marks for completed papers and leave future papers blank.")+'</p></div>';
}
function renderRoutes(){
 var s=subject();routeSelect.innerHTML=s.routes.map(function(r){return '<option value="'+esc(r.id)+'">'+esc(r.label)+'</option>';}).join("");
 if(!s.routes.some(function(r){return r.id===state.routeId;})){
  var preferred={maths:"9709-12-42",physics:"9702-12-22-33",cs:"9618-12-22"}[state.subject];
  state.routeId=s.routes.some(function(r){return r.id===preferred;})?preferred:s.routes[0].id;
 }
 routeSelect.value=state.routeId;renderComponents();
}
function renderComponents(){
 var s=subject(),r=routeData();
 components.innerHTML=r.components.map(function(code,i){
  var c=s.components[code];
  return '<label class="gc-component" for="gc-mark-'+code+'"><span class="gc-component-number">0'+(i+1)+'</span><span class="gc-component-copy"><b>'+esc(c.name)+'</b><small>Maximum '+c.rawMax+' raw marks · weighting factor '+c.factor+'</small></span><span class="gc-input-wrap"><input id="gc-mark-'+code+'" type="number" min="0" max="'+c.rawMax+'" step="1" inputmode="numeric" placeholder="—" data-component-mark="'+code+'" aria-label="Mark for '+esc(c.name)+'"><small>/ '+c.rawMax+'</small></span></label>';
 }).join("");
 result.innerHTML='<div class="gc-empty"><span class="gc-empty-icon">✦</span><b>Ready when you are</b><p>This route has a maximum weighted total of '+s.maxWeightedMark+'.</p></div>';
}
function renderGrade(out){
 var g=out.grade,display=g==="u"?"Ungraded":g.toUpperCase(),threshold=g==="u"?"Below the e threshold":"Grade "+display+" threshold: "+out.thresholds[g],pct=100*out.weightedSum/out.weightedMaximum;
 var rows=out.rows.map(function(row){return '<tr><td><b>'+esc(row.code)+'</b><small>'+esc(row.name)+'</small></td><td>'+fmt(row.rawMark)+' / '+row.rawMaximum+'</td><td>'+row.factor+'</td><td>'+fmt(row.weightedMark)+'</td></tr>';}).join("");
 result.innerHTML='<div class="gc-result-head"><div><span class="gc-result-kicker">YOUR CAMBRIDGE AS RESULT</span><div class="gc-grade '+gradeClass(g)+'">'+display+'</div><p class="gc-result-caption">'+threshold+'</p></div><div class="gc-total"><small>Weighted syllabus total</small><strong>'+fmt(out.syllabusTotal)+' <i>/ '+out.weightedMaximum+'</i></strong><span>'+pct.toFixed(1)+'% of weighted maximum · not PUM</span></div></div><div class="gc-meter"><span style="width:'+Math.min(100,Math.max(0,pct))+'%"></span></div><div class="gc-stat-row"><div><small>Raw marks earned</small><b>'+fmt(out.rawSum)+' / '+out.rawMaximum+'</b></div><div><small>Weighted total before rounding</small><b>'+fmt(out.weightedSum)+'</b></div></div><div class="gc-table-wrap"><table class="gc-breakdown"><thead><tr><th>Component</th><th>Raw mark</th><th>Factor</th><th>Final mark</th></tr></thead><tbody>'+rows+'</tbody></table></div><p class="gc-result-note">Cambridge compares the rounded weighted syllabus total with the threshold for this exact component combination. Component grades are not averaged.</p>';
}
function renderTarget(out){
 var title=out.alreadyReached?"You have already reached this target.":"Estimated score needed across remaining papers";
 var pct=out.alreadyReached?"0%":out.estimatedPercentage.toFixed(1)+"%";
 var rows=out.projectedRows.map(function(row){return '<tr><td><b>'+esc(row.code)+'</b><small>'+esc(row.name)+'</small></td><td>'+row.rawMark+' / '+row.rawMaximum+'</td><td>'+fmt(row.weightedMark)+' / '+fmt(row.weightedMaximum)+'</td></tr>';}).join("");
 result.innerHTML='<div class="gc-target-result"><span class="gc-result-kicker">TARGET GRADE · '+esc(out.targetGrade.toUpperCase())+'</span><div class="gc-target-number">'+pct+'</div><h3>'+title+'</h3><p>This uses a similar percentage score on each remaining component as a planning assumption. It is not a prediction of a future grade boundary.</p><div class="gc-target-stats"><div><small>Completed weighted subtotal</small><b>'+fmt(out.currentWeighted)+'</b></div><div><small>Target threshold</small><b>'+out.targetThreshold+'</b></div><div><small>Weighted marks still available</small><b>'+fmt(out.remainingWeightedMaximum)+'</b></div></div><div class="gc-table-wrap"><table class="gc-breakdown"><thead><tr><th>Remaining paper</th><th>Estimated raw mark</th><th>Estimated weighted mark</th></tr></thead><tbody>'+rows+'</tbody></table></div><p class="gc-result-note">Suggested raw marks are rounded to whole marks and then multiplied by the official component factor. Your actual marks may vary by paper.</p></div>';
}
subjectSelect.addEventListener("change",function(){state.subject=subjectSelect.value;state.routeId=null;renderRoutes();mode(state.mode);});
seriesSelect.addEventListener("change",function(){/* Additional series are added only when their tables are verified. */});
routeSelect.addEventListener("change",function(){state.routeId=routeSelect.value;renderComponents();});
$("gc-mode-calculate").addEventListener("click",function(){mode("calculate");});
$("gc-mode-target").addEventListener("click",function(){mode("target");});
$("gc-clear").addEventListener("click",function(){components.querySelectorAll("[data-component-mark]").forEach(function(input){input.value="";});mode(state.mode);});
run.addEventListener("click",function(){
 try{var r=route(),m=markValues();if(state.mode==="calculate")renderGrade(calc.calculateGrade(r,m));else renderTarget(calc.planTarget(r,m,targetSelect.value));}
 catch(error){result.innerHTML='<div class="gc-error" role="alert"><b>Check your entries</b><p>'+esc(error.message)+'</p></div>';}
});
$("gc-source-toggle").addEventListener("click",function(){var panel=$("gc-sources");panel.hidden=!panel.hidden;$("gc-source-toggle").setAttribute("aria-expanded",String(!panel.hidden));});
$("gc-series-label").textContent=data.seriesLabel;subjectSelect.value=state.subject;seriesSelect.value=data.seriesId;renderRoutes();mode("calculate");
})();