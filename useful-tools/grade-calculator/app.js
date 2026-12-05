(function(){
"use strict";
var data=window.STUDYHUB_GRADE_DATA,calc=window.StudyHubGradeCalculator,$=function(id){return document.getElementById(id);};
var state={subject:"maths",series:data.defaultSeriesId,routeId:"9709-12-42",mode:"calculate"};
var subjectSelect=$("gc-subject"),seriesSelect=$("gc-series"),routeSelect=$("gc-route"),components=$("gc-components"),result=$("gc-result"),run=$("gc-run"),targetWrap=$("gc-target-wrap"),targetSelect=$("gc-target");
function esc(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function currentSeries(){return data.series.find(function(x){return x.id===state.series;});}
function currentSubject(){return data.subjects[state.subject];}
function seriesSubject(){return currentSeries().subjects[state.subject];}
function currentRouteData(){var s=seriesSubject();return s.routes.find(function(r){return r.id===state.routeId;})||s.routes[0];}
function preparedRoute(){return calc.prepareRoute(currentSubject(),currentRouteData());}
function marks(){var out={};components.querySelectorAll("[data-component-mark]").forEach(function(input){out[input.dataset.componentMark]=input.value.trim()===""?null:Number(input.value);});return out;}
function format(value){return Number(value).toLocaleString("en-US",{maximumFractionDigits:2});}
function gradeClass(grade){if(grade==="u")return "gc-grade-u";if(grade==="A*")return "gc-grade-astar";return "gc-grade-"+String(grade).toLowerCase();}
function routeGrades(route){return Array.isArray(route.grades)&&route.grades.length?route.grades:["a","b","c","d","e"];}
function renderTargetGrades(){
 var grades=routeGrades(currentRouteData()),isAlevel=grades[0]==="A*";
 targetSelect.innerHTML=grades.map(function(g,index){var label=g+(index===0?(isAlevel?" · Highest A Level grade":" · Highest AS grade"):"");return '<option value="'+esc(g)+'">'+esc(label)+'</option>';}).join("");
 if(grades.indexOf(targetSelect.value)===-1)targetSelect.value=grades[0];
}
function eligibleSeries(){return data.series.filter(function(s){return !!s.subjects[state.subject];});}
function renderSeriesOptions(){
 var available=eligibleSeries();
 if(!available.some(function(s){return s.id===state.series;}))state.series=data.defaultSeriesId;
 if(!available.some(function(s){return s.id===state.series;}))state.series=available[0].id;
 seriesSelect.innerHTML=available.map(function(s){return '<option value="'+esc(s.id)+'">'+esc(s.label)+' · Published</option>';}).join("");
 seriesSelect.value=state.series;
 $("gc-series-label").textContent=currentSeries().label;
}
function setMode(mode){
 state.mode=mode;
 $("gc-mode-calculate").setAttribute("aria-pressed",String(mode==="calculate"));
 $("gc-mode-target").setAttribute("aria-pressed",String(mode==="target"));
 targetWrap.hidden=mode!=="target";
 run.textContent=mode==="calculate"?"Calculate my grade":"Plan my target grade";
 var level=routeGrades(currentRouteData())[0]==="A*"?"A Level":"AS Level";
 result.innerHTML='<div class="gc-empty"><span class="gc-empty-icon">✦</span><b>'+(mode==="calculate"?"Your result will appear here":"Your target plan will appear here")+'</b><p>'+(mode==="calculate"?"Enter a mark for every component and calculate your Cambridge "+level+" grade.":"Enter marks for completed papers and leave future papers blank.")+'</p></div>';
}
function renderRoutes(){
 var subjectSeries=seriesSubject();
 routeSelect.innerHTML=subjectSeries.routes.map(function(r){var level=routeGrades(r)[0]==="A*"?"A Level":"AS Level";return '<option value="'+esc(r.id)+'">'+level+' · '+esc(r.label)+'</option>';}).join("");
 if(!subjectSeries.routes.some(function(r){return r.id===state.routeId;})){
  var preferred={maths:"9709-12-42",physics:"9702-12-22-33",cs:"9618-12-22"}[state.subject];
  state.routeId=subjectSeries.routes.some(function(r){return r.id===preferred;})?preferred:subjectSeries.routes[0].id;
 }
 routeSelect.value=state.routeId;
 renderTargetGrades();
 renderComponents();
}
function renderComponents(){
 var subject=currentSubject(),r=currentRouteData();
 var routeMaximum=r.components.reduce(function(sum,code){var c=subject.components[code];return sum+c.rawMax*c.factor;},0);
 components.innerHTML=r.components.map(function(code,index){
  var c=subject.components[code];
  return '<label class="gc-component" for="gc-mark-'+code+'"><span class="gc-component-number">0'+(index+1)+'</span><span class="gc-component-copy"><b>'+esc(c.name)+'</b><small>Maximum '+c.rawMax+' raw marks · weighting factor '+c.factor+'</small></span><span class="gc-input-wrap"><input id="gc-mark-'+code+'" type="number" min="0" max="'+c.rawMax+'" step="1" inputmode="numeric" placeholder="—" data-component-mark="'+code+'" aria-label="Mark for '+esc(c.name)+'"><small>/ '+c.rawMax+'</small></span></label>';
 }).join("");
 result.innerHTML='<div class="gc-empty"><span class="gc-empty-icon">✦</span><b>Ready when you are</b><p>The selected route has a maximum weighted total of '+routeMaximum+'.</p></div>';
}
function renderGrade(out){
 var grade=out.grade,gradeLabel=grade==="u"?"Ungraded":String(grade).toUpperCase();
 var level=out.grades&&out.grades[0]==="A*"?"A Level":"AS Level";
 var threshold=grade==="u"?"Below the "+(level==="A Level"?"E":"e")+" threshold":("Grade "+gradeLabel+" threshold: "+out.thresholds[grade]);
 var levelChip=$("gc-level-chip");if(levelChip)levelChip.textContent="CAMBRIDGE "+level.toUpperCase();
 var pct=(out.weightedSum/out.weightedMaximum)*100;
 var rows=out.rows.map(function(row){return '<tr><td><b>'+esc(row.code)+'</b><small>'+esc(row.name)+'</small></td><td>'+format(row.rawMark)+' / '+row.rawMaximum+'</td><td>'+row.factor+'</td><td>'+format(row.weightedMark)+'</td></tr>';}).join("");
 result.innerHTML='<div class="gc-result-head"><div><span class="gc-result-kicker">YOUR CAMBRIDGE '+level.toUpperCase()+' RESULT</span><div class="gc-grade '+gradeClass(grade)+'">'+gradeLabel+'</div><p class="gc-result-caption">'+threshold+'</p></div><div class="gc-total"><small>Weighted syllabus total</small><strong>'+format(out.syllabusTotal)+' <i>/ '+out.weightedMaximum+'</i></strong><span>'+pct.toFixed(1)+'% of the weighted maximum · not a PUM</span></div></div><div class="gc-meter"><span style="width:'+Math.min(100,Math.max(0,pct))+'%"></span></div><div class="gc-stat-row"><div><small>Raw marks earned</small><b>'+format(out.rawSum)+' / '+out.rawMaximum+'</b></div><div><small>Weighted total before rounding</small><b>'+format(out.weightedSum)+'</b></div></div><div class="gc-table-wrap"><table class="gc-breakdown"><thead><tr><th>Component</th><th>Raw mark</th><th>Factor</th><th>Final mark</th></tr></thead><tbody>'+rows+'</tbody></table></div><p class="gc-result-note">Cambridge compares the rounded weighted syllabus total with the threshold for this exact component combination. Component grades are not averaged.</p>';
}
function renderTarget(out){
 var title=out.alreadyReached?"You have already reached this target.":"Estimated score needed across remaining papers";
 var pct=out.alreadyReached?"0%":out.estimatedPercentage.toFixed(1)+"%";
 var rows=out.projectedRows.map(function(row){return '<tr><td><b>'+esc(row.code)+'</b><small>'+esc(row.name)+'</small></td><td>'+row.rawMark+' / '+row.rawMaximum+'</td><td>'+format(row.weightedMark)+' / '+format(row.weightedMaximum)+'</td></tr>';}).join("");
 result.innerHTML='<div class="gc-target-result"><span class="gc-result-kicker">TARGET GRADE · '+esc(out.targetGrade.toUpperCase())+'</span><div class="gc-target-number">'+pct+'</div><h3>'+title+'</h3><p>This estimates a similar percentage score across each remaining component. It is a planning guide, not a prediction of a future grade boundary.</p><div class="gc-target-stats"><div><small>Current weighted subtotal</small><b>'+format(out.currentWeighted)+'</b></div><div><small>Target threshold</small><b>'+out.targetThreshold+'</b></div><div><small>Weighted marks still available</small><b>'+format(out.remainingWeightedMaximum)+'</b></div></div><div class="gc-table-wrap"><table class="gc-breakdown"><thead><tr><th>Remaining paper</th><th>Estimated raw mark</th><th>Estimated weighted mark</th></tr></thead><tbody>'+rows+'</tbody></table></div><p class="gc-result-note">The estimate rounds each suggested component mark to a whole mark and applies the official factor. Your actual mark distribution can differ between papers.</p></div>';
}
function renderSources(){
 var series=currentSeries(),url=series.sources[state.subject],html='';
 html+='<p>Thresholds are from the official Cambridge '+esc(series.label)+' table. Only subjects with a published table for this series can be selected.</p>';
 if(url)html+='<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(currentSubject().name)+' '+esc(currentSubject().code)+' · '+esc(series.label)+' grade thresholds ↗</a>';
 html+='<a href="'+esc(data.sources.weightings)+'" target="_blank" rel="noopener noreferrer">Cambridge · Syllabus component weighting factors ↗</a>';
 html+='<a href="'+esc(data.sources.conversionGuide)+'" target="_blank" rel="noopener noreferrer">Cambridge · Guide to converting component marks into syllabus grades ↗</a>';
 html+='<a href="'+esc(data.sources.thresholdsIndex)+'" target="_blank" rel="noopener noreferrer">Cambridge · Grade threshold tables ↗</a>';
 $("gc-source-links").innerHTML=html;
}
subjectSelect.addEventListener("change",function(){
 state.subject=subjectSelect.value;state.routeId=null;
 renderSeriesOptions();renderRoutes();renderSources();setMode(state.mode);
});
seriesSelect.addEventListener("change",function(){
 state.series=seriesSelect.value;state.routeId=null;
 $("gc-series-label").textContent=currentSeries().label;
 renderRoutes();renderSources();setMode(state.mode);
});
routeSelect.addEventListener("change",function(){state.routeId=routeSelect.value;renderTargetGrades();renderComponents();setMode(state.mode);});
$("gc-mode-calculate").addEventListener("click",function(){setMode("calculate");});
$("gc-mode-target").addEventListener("click",function(){setMode("target");});
$("gc-clear").addEventListener("click",function(){components.querySelectorAll("[data-component-mark]").forEach(function(input){input.value="";});setMode(state.mode);});
run.addEventListener("click",function(){
 try{var r=preparedRoute(),entered=marks();if(state.mode==="calculate")renderGrade(calc.calculateGrade(r,entered));else renderTarget(calc.planTarget(r,entered,targetSelect.value));}
 catch(error){result.innerHTML='<div class="gc-error" role="alert"><b>Check your entries</b><p>'+esc(error.message)+'</p></div>';}
});
$("gc-source-toggle").addEventListener("click",function(){var panel=$("gc-sources");panel.hidden=!panel.hidden;$("gc-source-toggle").setAttribute("aria-expanded",String(!panel.hidden));});
renderSeriesOptions();renderRoutes();renderSources();setMode("calculate");
})();