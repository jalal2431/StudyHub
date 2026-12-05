(function(){
"use strict";
var DATA=window.StudyHubWorkloadData;
if(!DATA)throw new Error("Workload syllabus data did not load.");
var KEY="studyhub-workload-v1";
var $=function(id){return document.getElementById(id);};
var esc=function(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});};
var allTopics=function(){var out=[];Object.keys(DATA.subjects).forEach(function(sk){var s=DATA.subjects[sk];s.papers.forEach(function(p){p.chapters.forEach(function(ch){ch.topics.forEach(function(t){out.push({subjectKey:sk,subject:s,paper:p,chapter:ch,topic:t});});});});});return out;};
var TOPICS=allTopics(),TOPIC_BY_ID=Object.create(null);
TOPICS.forEach(function(x){TOPIC_BY_ID[x.topic.id]=x;});
var state=loadState();
var selectedSubject="maths",selectedPaper="all",formTopicId="";
function fresh(){return {version:1,progress:{},mistakes:[],deletedMistakes:[]};}
function loadState(source){
 try{var v=source?(typeof source==="string"?JSON.parse(source):source):JSON.parse(localStorage.getItem(KEY)||"null");if(!v||v.version!==1||!v.progress||!Array.isArray(v.mistakes))return fresh();
  var clean=fresh();
  Object.keys(v.progress).forEach(function(id){if(!TOPIC_BY_ID[id])return;var p=v.progress[id]||{};clean.progress[id]={coverage:!!p.coverage,revision:!!p.revision,topical1:!!p.topical1,topical2:!!p.topical2,_updatedAt:{coverage:Number(p._updatedAt&&p._updatedAt.coverage)||0,revision:Number(p._updatedAt&&p._updatedAt.revision)||0,topical1:Number(p._updatedAt&&p._updatedAt.topical1)||0,topical2:Number(p._updatedAt&&p._updatedAt.topical2)||0}};});
  clean.mistakes=v.mistakes.filter(function(m){return m&&typeof m.id==="string"&&TOPIC_BY_ID[m.topicId]&&["silly","real"].includes(m.category)&&["new","reviewed","retested"].includes(m.status);}).map(function(m){return {id:m.id,topicId:m.topicId,category:m.category,questionRef:String(m.questionRef||"").slice(0,200),issue:String(m.issue||"").slice(0,3000),correction:String(m.correction||"").slice(0,5000),status:m.status,createdAt:Number(m.createdAt)||Date.now(),updatedAt:Number(m.updatedAt)||Date.now()};});
  clean.deletedMistakes=Array.isArray(v.deletedMistakes)?v.deletedMistakes.filter(function(x){return x&&typeof x.id==="string"&&Number(x.deletedAt)>0;}).map(function(x){return {id:x.id,deletedAt:Number(x.deletedAt)};}):[];
  var tombstones=Object.create(null);clean.deletedMistakes.forEach(function(x){tombstones[x.id]=Math.max(tombstones[x.id]||0,x.deletedAt);});
  clean.mistakes=clean.mistakes.filter(function(m){return !tombstones[m.id]||tombstones[m.id]<m.updatedAt;});
  return clean;
 }catch(e){return fresh();}
}
function save(){
 try{localStorage.setItem(KEY,JSON.stringify(state));$("wl-save-status").textContent="Saved on this device";$("wl-save-status").className="wl-save good";window.dispatchEvent(new CustomEvent("studyhub-workload-local-change"));}
 catch(e){$("wl-save-status").textContent="Storage unavailable — export a backup";$("wl-save-status").className="wl-save warn";}
}
function progressFor(id){return state.progress[id]||(state.progress[id]={coverage:false,revision:false,topical1:false,topical2:false,_updatedAt:{coverage:0,revision:0,topical1:0,topical2:0}});}
function getItems(subjectKey,paperId){
 var s=DATA.subjects[subjectKey],out=[];
 s.papers.filter(function(p){return paperId==="all"||p.id===paperId;}).forEach(function(p){p.chapters.forEach(function(ch){ch.topics.forEach(function(t){out.push({subjectKey:subjectKey,subject:s,paper:p,chapter:ch,topic:t});});});});
 return out;
}
function counts(items){
 var c={coverage:0,revision:0,topical1:0,topical2:0,total:items.length};
 items.forEach(function(x){var p=state.progress[x.topic.id]||{coverage:false,revision:false,topical1:false,topical2:false};Object.keys(c).filter(function(k){return k!=="total";}).forEach(function(k){if(p[k])c[k]++;});});
 c.overall=c.total?Math.round(((c.coverage+c.revision+c.topical1+c.topical2)/(c.total*4))*100):0;
 return c;
}
function pct(n,d){return d?Math.round(n/d*100):0;}
function renderDashboard(){
 var items=TOPICS;
 var c=counts(items),cards=[
  ["Syllabus coverage","coverage","#7dbdff"],
  ["Revision","revision","#bca5ff"],
  ["Topicals · first attempt","topical1","#f3c477"],
  ["Topicals · second attempt","topical2","#65d8c3"]
 ];
 $("wl-dashboard").innerHTML='<div class="wl-overall"><div><span class="wl-eyebrow">OVERALL PREPARATION</span><strong>'+c.overall+'%</strong><small>'+((c.coverage+c.revision+c.topical1+c.topical2))+' of '+(c.total*4)+' topic-stage checks complete</small></div><div class="wl-ring" style="--progress:'+c.overall+'%"><span>'+c.overall+'%</span></div></div><div class="wl-metrics">'+cards.map(function(card){var n=c[card[1]],p=pct(n,c.total);return '<div class="wl-metric"><small>'+card[0]+'</small><b style="color:'+card[2]+'">'+p+'%</b><span>'+n+' / '+c.total+' topics</span><div class="wl-track"><i style="width:'+p+'%;background:'+card[2]+'"></i></div></div>';}).join("")+'</div><p class="wl-method">Each numbered syllabus topic counts once in each of the four stages. Overall preparation is the average of those four completion percentages. Empty topics are not counted as completed.</p>';
 var subjectCards=Object.keys(DATA.subjects).map(function(k){var s=DATA.subjects[k],list=getItems(k,"all"),v=counts(list);return '<button type="button" class="wl-subject-card '+(selectedSubject===k?"active":"")+'" data-subject-card="'+k+'"><span>'+esc(s.name)+'</span><b>'+v.overall+'%</b><small>'+list.length+' syllabus topics · '+esc(s.syllabus)+'</small></button>';}).join("");
 $("wl-subject-progress").innerHTML=subjectCards;
}
function mistakeFlags(topicId){return state.mistakes.filter(function(m){return m.topicId===topicId&&m.category==="real"&&m.status!=="retested";}).length;}
function renderTracker(){
 var s=DATA.subjects[selectedSubject],items=getItems(selectedSubject,selectedPaper),byPaper={};
 items.forEach(function(x){(byPaper[x.paper.id]||(byPaper[x.paper.id]=[])).push(x);});
 var html="";
 s.papers.filter(function(p){return selectedPaper==="all"||p.id===selectedPaper;}).forEach(function(p){
  var chapters=p.chapters.filter(function(ch){return ch.topics.some(function(t){return !!TOPIC_BY_ID[t.id]&&items.some(function(x){return x.topic.id===t.id;});});});
  var pItems=items.filter(function(x){return x.paper.id===p.id;}),pc=counts(pItems);
  html+='<section class="wl-paper"><div class="wl-paper-head"><div><span class="wl-eyebrow">'+esc(p.label)+'</span><h3>'+pItems.length+' syllabus topics</h3></div><strong>'+pc.overall+'%</strong></div>';
  chapters.forEach(function(ch){
   var chItems=pItems.filter(function(x){return x.chapter.id===ch.id;}),cc=counts(chItems);
   html+='<details class="wl-chapter" open><summary><span class="wl-chapter-title"><b>'+esc(ch.code)+' · '+esc(ch.title)+'</b><small>'+chItems.length+' topics · '+cc.overall+'% overall</small></span><span class="wl-chapter-progress">'+cc.overall+'%</span></summary><div class="wl-topic-list">';
   chItems.forEach(function(x){
    var t=x.topic,v=state.progress[t.id]||{coverage:false,revision:false,topical1:false,topical2:false},flags=mistakeFlags(t.id),mistakes=state.mistakes.filter(function(m){return m.topicId===t.id;}).length;
    html+='<article id="wl-topic-'+esc(t.id)+'" class="wl-topic '+(flags>=2?"flagged":"")+'" data-topic-row="'+esc(t.id)+'"><div class="wl-topic-main"><div class="wl-topic-name"><span>'+esc(t.code)+'</span><b>'+esc(t.title)+'</b></div><div class="wl-topic-actions">'+(flags>=2?'<span class="wl-flag">Repeated conceptual mistake · revise</span>':"")+'<span class="wl-mistake-count">'+mistakes+' mistakes</span><button type="button" data-add-mistake="'+esc(t.id)+'">＋ Add mistake</button></div></div><div class="wl-checks">'+[
     ["coverage","Learned"],["revision","Revised"],["topical1","Topicals 1"],["topical2","Topicals 2"]
    ].map(function(pair){return '<label><input type="checkbox" data-topic="'+esc(t.id)+'" data-stage="'+pair[0]+'" '+(v[pair[0]]?"checked":"")+'><span>'+pair[1]+'</span></label>';}).join("")+'</div></article>';
   });
   html+='</div></details>';
  });
  html+='</section>';
 });
 $("wl-tracker").innerHTML=html||'<p class="wl-empty">No syllabus topics are available for this selection.</p>';
}
function topicLabel(id){var x=TOPIC_BY_ID[id];return x?x.subject.name+" · "+x.paper.label+" · "+x.topic.code+" "+x.topic.title:"Unknown topic";}
function renderTopicSelect(){
 $("wl-mistake-topic").innerHTML=TOPICS.map(function(x){return '<option value="'+esc(x.topic.id)+'">'+esc(x.subject.name)+' · '+esc(x.paper.label)+' · '+esc(x.topic.code)+' '+esc(x.topic.title)+'</option>';}).join("");
 if(formTopicId&&TOPIC_BY_ID[formTopicId])$("wl-mistake-topic").value=formTopicId;
}
function renderMistakes(){
 var filter=$("wl-mistake-filter").value,rows=state.mistakes.filter(function(m){return filter==="all"||m.status===filter;}).sort(function(a,b){return b.updatedAt-a.updatedAt;});
 $("wl-mistake-count-total").textContent=state.mistakes.length+" recorded";
 $("wl-mistakes").innerHTML=rows.length?rows.map(function(m){
  var x=TOPIC_BY_ID[m.topicId],label=m.category==="silly"?"Silly mistake":"Real mistake",status=m.status==="new"?"New":m.status==="reviewed"?"Reviewed":"Successfully retested";
  return '<article class="wl-mistake-card"><div class="wl-mistake-top"><span class="wl-category '+m.category+'">'+label+'</span><span class="wl-status '+m.status+'">'+status+'</span></div><b>'+esc(topicLabel(m.topicId))+'</b>'+(m.questionRef?'<small>Question reference: '+esc(m.questionRef)+'</small>':"")+'<p><strong>What went wrong:</strong> '+esc(m.issue)+'</p><p><strong>Correct approach:</strong> '+esc(m.correction)+'</p><div class="wl-mistake-actions">'+(m.status==="new"?'<button type="button" data-mistake-status="'+m.id+'" data-next="reviewed">Mark reviewed</button>':"")+(m.status==="reviewed"?'<button type="button" data-mistake-status="'+m.id+'" data-next="retested">Mark successfully retested</button>':"")+'<button type="button" class="quiet" data-delete-mistake="'+m.id+'">Delete</button></div></article>';
 }).join(""):'<p class="wl-empty">No mistakes match this filter yet. Add one from the topic it belongs to.</p>';
}
function openMistake(topicId){
 formTopicId=topicId||"";
 renderTopicSelect();
 $("wl-mistake-form").hidden=false;
 $("wl-mistake-form").scrollIntoView({behavior:"smooth",block:"center"});
 $("wl-mistake-issue").focus();
}
function closeMistake(){ $("wl-mistake-form").hidden=true;$("wl-mistake-entry").reset();formTopicId="";}
function newId(){try{return crypto.randomUUID();}catch(e){return "mistake-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,9);}}
function updateAll(){renderDashboard();renderTracker();renderMistakes();}
$("wl-subject").addEventListener("change",function(){selectedSubject=this.value;selectedPaper="all";renderPaperOptions();updateAll();});
function renderPaperOptions(){
 var s=DATA.subjects[selectedSubject];
 $("wl-paper").innerHTML='<option value="all">All papers</option>'+s.papers.map(function(p){return '<option value="'+esc(p.id)+'">'+esc(p.label)+'</option>';}).join("");
 $("wl-paper").value=selectedPaper;
}
$("wl-paper").addEventListener("change",function(){selectedPaper=this.value;updateAll();});
$("wl-subject-progress").addEventListener("click",function(e){var b=e.target.closest("[data-subject-card]");if(!b)return;selectedSubject=b.dataset.subjectCard;$("wl-subject").value=selectedSubject;selectedPaper="all";renderPaperOptions();updateAll();});
$("wl-tracker").addEventListener("change",function(e){
 var input=e.target.closest("[data-topic][data-stage]");if(!input)return;
 var p=progressFor(input.dataset.topic);p[input.dataset.stage]=input.checked;p._updatedAt=p._updatedAt||{};p._updatedAt[input.dataset.stage]=Date.now();save();renderDashboard();
});
$("wl-tracker").addEventListener("click",function(e){var b=e.target.closest("[data-add-mistake]");if(b)openMistake(b.dataset.addMistake);});
$("wl-mistake-cancel").addEventListener("click",closeMistake);
$("wl-mistake-entry").addEventListener("submit",function(e){
 e.preventDefault();
 var topicId=$("wl-mistake-topic").value,issue=$("wl-mistake-issue").value.trim(),correction=$("wl-mistake-correction").value.trim();
 if(!TOPIC_BY_ID[topicId]||!issue||!correction)return;
 var now=Date.now();
 state.mistakes.push({id:newId(),topicId:topicId,category:$("wl-mistake-category").value,questionRef:$("wl-mistake-ref").value.trim(),issue:issue,correction:correction,status:"new",createdAt:now,updatedAt:now});
 save();closeMistake();updateAll();
});
$("wl-mistake-filter").addEventListener("change",renderMistakes);
$("wl-mistakes").addEventListener("click",function(e){
 var status=e.target.closest("[data-mistake-status]");
 if(status){var m=state.mistakes.find(function(x){return x.id===status.dataset.mistakeStatus;});if(m){m.status=status.dataset.next;m.updatedAt=Date.now();save();updateAll();}return;}
 var del=e.target.closest("[data-delete-mistake]");
 if(del&&confirm("Delete this mistake record?")){var deletedId=del.dataset.deleteMistake;state.mistakes=state.mistakes.filter(function(x){return x.id!==deletedId;});state.deletedMistakes=state.deletedMistakes||[];state.deletedMistakes=state.deletedMistakes.filter(function(x){return x.id!==deletedId;});state.deletedMistakes.push({id:deletedId,deletedAt:Date.now()});save();updateAll();}
});
$("wl-print").addEventListener("click",function(){
 var nodes=Array.from(document.querySelectorAll(".wl-chapter")),old=nodes.map(function(n){return n.open;});
 nodes.forEach(function(n){n.open=true;});
 window.print();
 setTimeout(function(){nodes.forEach(function(n,i){n.open=old[i];});},800);
});
$("wl-export").addEventListener("click",function(){
 var blob=new Blob([JSON.stringify({exportedAt:new Date().toISOString(),data:state},null,2)],{type:"application/json"});
 var url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="studyhub-workload-backup.json";a.click();URL.revokeObjectURL(url);
});
$("wl-mistake-topic").addEventListener("change",function(){formTopicId=this.value;});
var launchParams=new URLSearchParams(window.location.search),launchTopic=launchParams.get("topic"),launchQuestionRef=launchParams.get("questionRef")||"";
var launchSubject=launchParams.get("subject"),launchPaper=launchParams.get("paper");
if(launchTopic&&TOPIC_BY_ID[launchTopic]){selectedSubject=TOPIC_BY_ID[launchTopic].subjectKey;selectedPaper=TOPIC_BY_ID[launchTopic].paper.id;}
else if(launchSubject&&DATA.subjects[launchSubject]){selectedSubject=launchSubject;selectedPaper="all";}
$("wl-subject").innerHTML=Object.keys(DATA.subjects).map(function(k){return '<option value="'+k+'">'+esc(DATA.subjects[k].name)+'</option>';}).join("");
$("wl-subject").value=selectedSubject;renderPaperOptions();
if(launchPaper&&DATA.subjects[selectedSubject].papers.some(function(p){return p.id===launchPaper;}))selectedPaper=launchPaper;
if(launchTopic&&TOPIC_BY_ID[launchTopic]&&TOPIC_BY_ID[launchTopic].subjectKey===selectedSubject)selectedPaper=TOPIC_BY_ID[launchTopic].paper.id;
$("wl-paper").value=selectedPaper;renderTopicSelect();updateAll();save();
if(launchTopic&&TOPIC_BY_ID[launchTopic]){
 var launchRow=document.getElementById("wl-topic-"+launchTopic);
 if(launchRow){var launchDetails=launchRow.closest("details");if(launchDetails)launchDetails.open=true;launchRow.scrollIntoView({behavior:"smooth",block:"center"});}
 if(launchParams.get("addMistake")==="1"){openMistake(launchTopic);$("wl-mistake-ref").value=launchQuestionRef;}
}
window.StudyHubWorkload={getState:function(){return JSON.parse(JSON.stringify(state));},replaceState:function(next){state=loadState(next);save();updateAll();},hasLocalData:function(){return Object.keys(state.progress).length>0||state.mistakes.length>0||(state.deletedMistakes||[]).length>0;},refresh:updateAll};
})();
