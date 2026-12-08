(function(){
"use strict";
var W=window.StudyHubWorkloadData,C=window.StudyHubPaperCatalogue,M=window.StudyHubTopicalQuestionMap;
if(!W||!Array.isArray(C)||!M)throw new Error("Topical Navigator data did not load.");
var $=function(id){return document.getElementById(id);};
var componentRoutes={
 maths:{p1:["11","12","13","15"],p4:["41","42","43","45"]},
 physics:{p1:["11","12","13","14"],p2:["21","22","23","24"],p3:["31","32","33","34","35","36","37","38"]},
 cs:{p1:["11","12","13"],p2:["21","22","23"],p3:["31","32","33"],p4:["41","42","43"]}
};
var sessionNames={s:"May / June",w:"October / November",m:"February / March"};
var selected={subject:"maths",paper:"p1",chapter:"all",topic:"all",year:"all",session:"all",search:""};
var topicsById=Object.create(null),chaptersById=Object.create(null);
Object.keys(W.subjects).forEach(function(sk){var sets=W.subjects[sk].papers.concat(W.subjects[sk].legacyPapers||[]);sets.forEach(function(p){p.chapters.forEach(function(ch){chaptersById[ch.id]=ch;ch.topics.forEach(function(t){topicsById[t.id]={subjectKey:sk,paper:p,chapter:ch,topic:t};});});});});
function esc(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function sessionCode(v){return {s:"M/J",w:"O/N",m:"F/M"}[v]||v;}
function dataPaperId(){return selected.subject==="physics"&&(selected.paper==="p1"||selected.paper==="p2")?"p1-p2":selected.paper;}
function availablePapers(){var s=W.subjects[selected.subject];return selected.subject==="cs"&&selected.year!=="all"&&Number(selected.year)<21&&s.legacyPapers?s.legacyPapers:s.papers;}
function paperLabel(){if(selected.subject==="physics"){return selected.paper==="p1"?"Paper 1 · Multiple Choice (MCQ)":selected.paper==="p2"?"Paper 2 · AS Structured Questions":"Paper 3 · Advanced Practical Skills";}var p=availablePapers().find(function(x){return x.id===selected.paper;});return p?p.label:selected.paper;}
function components(){return componentRoutes[selected.subject][selected.paper]||[];}
function subjectTopics(){var p=availablePapers().find(function(x){return x.id===dataPaperId();});return p?p.chapters:[];}
function setSelect(id,items,value){$(id).innerHTML=items.map(function(x){return '<option value="'+esc(x.value)+'">'+esc(x.label)+'</option>';}).join("");$(id).value=value;}
function fillPapers(){
 var papers=selected.subject==="physics"?[
  {id:"p1",label:"Paper 1 · Multiple Choice (MCQ)"},
  {id:"p2",label:"Paper 2 · AS Structured Questions"},
  {id:"p3",label:"Paper 3 · Advanced Practical Skills"}
 ]:availablePapers();
 if(!papers.some(function(p){return p.id===selected.paper;}))selected.paper=papers[0].id;
 setSelect("tn-paper",papers.map(function(p){return {value:p.id,label:p.label};}),selected.paper);
}
// Cambridge 9709 P1 and P4 expose their actual syllabus areas directly; do not expose an umbrella label as a chapter.
function isMathsFlatTopicPaper(){return selected.subject==="maths"&&(selected.paper==="p1"||selected.paper==="p4");}
function fillChapters(){
 var chapters=subjectTopics();
 var chapterOptions=isMathsFlatTopicPaper()?chapters[0].topics.map(function(t){return {id:t.id,value:t.id,code:t.code,title:t.title};}):chapters;
 if(selected.chapter!=="all"&&!chapterOptions.some(function(c){return c.id===selected.chapter;}))selected.chapter="all";
 var chapterLabel=isMathsFlatTopicPaper()?"All syllabus topics":"All chapters";
 var list=[{value:"all",label:chapterLabel}].concat(chapterOptions.map(function(c){return {value:c.id,label:c.code+" · "+c.title};}));
 $("tn-chapter").previousElementSibling.textContent=isMathsFlatTopicPaper()?"Syllabus topic":"Chapter";
 setSelect("tn-chapter",list,selected.chapter);
 fillTopics();
}
function fillTopics(){
 var topicField=$("tn-topic").closest(".tn-field");
 topicField.hidden=isMathsFlatTopicPaper();
 if(isMathsFlatTopicPaper()){selected.topic="all";setSelect("tn-topic",[{value:"all",label:"No finer subtopics in the syllabus"}],"all");return;}
 var chapters=subjectTopics().filter(function(c){return selected.chapter==="all"||c.id===selected.chapter;});
 var topics=[];chapters.forEach(function(c){c.topics.forEach(function(t){topics.push({value:t.id,label:t.code+" · "+t.title});});});
 if(selected.topic!=="all"&&!topics.some(function(t){return t.value===selected.topic;}))selected.topic="all";
 setSelect("tn-topic",[{value:"all",label:"All topics in this chapter"}].concat(topics),selected.topic);
}
function fillYears(){
 var years=Array.from(new Set(C.filter(function(p){return p.subject===selected.subject;}).map(function(p){return p.year;}))).sort(function(a,b){return Number(b)-Number(a);});
 if(selected.year!=="all"&&!years.includes(selected.year))selected.year="all";
 setSelect("tn-year",[{value:"all",label:"All available years"}].concat(years.map(function(y){return {value:y,label:"20"+y};})),selected.year);
}
function fillSessions(){setSelect("tn-session",[{value:"all",label:"All sessions"},{value:"s",label:"May / June"},{value:"w",label:"October / November"},{value:"m",label:"February / March"}],selected.session);}
function topicMatchesRecord(r){
 if(r.mappingLevel==="legacy")return selected.topic==="all"&&selected.chapter==="all";
 if(selected.topic!=="all"){
  var x=topicsById[selected.topic];
  if(!x)return false;
  return (r.topicIds||[]).includes(selected.topic)||(r.chapterIds||[]).includes(x.chapter.id);
 }
 if(selected.chapter!=="all"){
  if(isMathsFlatTopicPaper())return (r.topicIds||[]).includes(selected.chapter);
  return (r.chapterIds||[]).includes(selected.chapter)||(r.topicIds||[]).some(function(id){return topicsById[id]&&topicsById[id].chapter.id===selected.chapter;});
 }
 return true;
}
function mapMatches(){
 return M.records.filter(function(r){
  if(selected.subject==="cs"){var legacyCS=selected.year!=="all"&&Number(selected.year)<21;if(legacyCS?r.code!=="9608":r.code!=="9618")return false;}
  return r.subject===selected.subject&&r.paperId===dataPaperId()&&components().includes(r.component)&&
   (selected.year==="all"||r.year===selected.year)&&(selected.session==="all"||r.session===selected.session)&&topicMatchesRecord(r);
 }).filter(function(r){
  if(!selected.search)return true;
  var x=topicsById[selected.topic],ch=(r.chapterIds||[]).map(function(id){return chaptersById[id]&&chaptersById[id].title;}).join(" "),mapped=(r.topicIds||[]).map(function(id){return topicsById[id]&&topicsById[id].topic.title;}).join(" ");
  return (r.question+" "+r.component+" "+ch+" "+mapped+" "+(x?x.topic.title:"")).toLowerCase().includes(selected.search.toLowerCase());
 });
}
function archiveMatches(){
 return C.filter(function(p){
  if(p.subject!==selected.subject)return false;
  var legacyCS=selected.subject==="cs"&&selected.year!=="all"&&Number(selected.year)<21;
  if(selected.subject==="cs"){
   if(legacyCS&&p.code!=="9608")return false;
   if(!legacyCS&&selected.year!=="all"&&p.code!=="9618")return false;
   if(selected.year==="all"&&!["9608","9618"].includes(p.code))return false;
  }else if(p.code!==W.subjects[selected.subject].code)return false;
  return components().includes(p.component)&&(selected.year==="all"||p.year===selected.year)&&(selected.session==="all"||p.session===selected.session)&&Boolean(p.qp)&&Boolean(p.ms);
 }).sort(function(a,b){return Number(b.year)-Number(a.year)||a.session.localeCompare(b.session)||a.component.localeCompare(b.component);});
}
function workloadLink(topicId,questionRef){
 var x=topicsById[topicId];if(!x)return "../workload-manager/index.html";
 var u=new URL("../workload-manager/index.html",location.href);
 u.searchParams.set("subject",x.subjectKey);u.searchParams.set("paper",x.paper.id);u.searchParams.set("topic",topicId);
 if(questionRef){u.searchParams.set("questionRef",questionRef);u.searchParams.set("addMistake","1");}
 return u.pathname+u.search;
}
function renderQuestionCard(r){
 var paper=C.find(function(p){return p.subject===r.subject&&p.code===r.code&&p.year===r.year&&p.session===r.session&&p.component===r.component;});
 if(!paper)return "";
 var chapters=(r.chapterIds||[]).map(function(id){var c=chaptersById[id];return c?'<span class="tn-chip">'+esc(c.code+" "+c.title)+'</span>':"";}).join("");
 var topicChips=(r.topicIds||[]).map(function(id){var x=topicsById[id];return x?'<span class="tn-chip">'+esc(x.topic.code+" "+x.topic.title)+'</span>':"";}).join("");
 var questionRef=r.code+"/"+r.component+"/"+({s:"M/J",w:"O/N",m:"F/M"}[r.session]||r.session)+"/"+r.year+" Q"+r.question;
 var topicId=selected.topic!=="all"?selected.topic:(r.topicIds||[])[0]||((r.chapterIds||[])[0]&&chaptersById[r.chapterIds[0]]&&chaptersById[r.chapterIds[0]].topics[0].id);
 return '<article class="tn-result tn-verified"><div class="tn-result-head"><div><span class="tn-kicker">VERIFIED QUESTION REFERENCE</span><h3>'+esc(questionRef)+'</h3><p>'+esc(paper.title)+' · '+esc(sessionNames[r.session])+' 20'+esc(r.year)+'</p></div><span class="tn-tag">'+(r.mappingLevel==="topic"?"Topic-level":r.mappingLevel==="legacy"?"Legacy / off-syllabus":"Chapter-level")+'</span></div><div class="tn-chip-row">'+chapters+topicChips+'</div><p class="tn-map-note">'+(r.mappingLevel==="topic"?"Mapped to the selected syllabus topic.":r.mappingLevel==="legacy"?esc(r.legacyReason||"Historical question outside the current syllabus taxonomy."):"Mapped to syllabus chapter(s); the exact subtopic within the question has not been separately classified.")+' Mapping reference: <a href="'+esc(r.source)+'" target="_blank" rel="noopener noreferrer">classification source ↗</a></p><div class="tn-actions"><a class="tn-link primary" href="'+esc(paper.qp)+'" target="_blank" rel="noopener noreferrer">Open question paper ↗</a><a class="tn-link" href="'+esc(paper.ms)+'" target="_blank" rel="noopener noreferrer">Open marking scheme ↗</a>'+(paper.insert?'<a class="tn-link" href="'+esc(paper.insert)+'" target="_blank" rel="noopener noreferrer">Open insert ↗</a>':"")+(topicId&&r.code!=="9608"?'<a class="tn-link secondary" href="'+esc(workloadLink(topicId,questionRef))+'">Log a mistake ↗</a>':"")+'</div></article>';
}
function renderArchiveCard(p){
 var legacy=p.code==="9608";
 var ref=p.code+"/"+p.component+"/"+({s:"M/J",w:"O/N",m:"F/M"}[p.session]||p.session)+"/"+p.year;
 return '<article class="tn-archive-card"><div class="tn-archive-head"><div><b>'+esc(ref)+'</b><span>'+esc(p.title)+'</span></div><span class="tn-tag">'+(legacy?"Legacy 9608":"Full paper")+'</span></div><div class="tn-actions"><a class="tn-link primary" href="'+esc(p.qp)+'" target="_blank" rel="noopener noreferrer">Open question paper ↗</a><a class="tn-link" href="'+esc(p.ms)+'" target="_blank" rel="noopener noreferrer">Open marking scheme ↗</a>'+(p.insert?'<a class="tn-link" href="'+esc(p.insert)+'" target="_blank" rel="noopener noreferrer">Open insert ↗</a>':"")+'</div></article>';
}
function renderArchiveRange(){
 var years=C.map(function(p){return String(p.year);}).filter(function(y){return /^\d{2}$/.test(y);}).map(Number);
 if(!years.length){
  $("tn-archive-years").textContent="Archive range unavailable";
  $("tn-archive-filter-years").textContent="Archive range unavailable";
  return;
 }
 var range="20"+Math.min.apply(null,years)+"–20"+Math.max.apply(null,years);
 $("tn-archive-years").textContent=range+" paper archive";
 $("tn-archive-filter-years").textContent="Archive: "+range+" · available indexed sessions";
}
function render(){
 var matches=mapMatches(),archive=archiveMatches(),s=W.subjects[selected.subject],p=s.papers.find(function(x){return x.id===selected.paper;}),syllabusChapters=subjectTopics(),syllabusTopicCount=syllabusChapters.reduce(function(total,ch){return total+ch.topics.length;},0);
 $("tn-syllabus-count").textContent=isMathsFlatTopicPaper()?s.name+" · "+syllabusTopicCount+" syllabus topics available as chapter selections":s.name+" · "+syllabusChapters.length+" syllabus chapters · "+syllabusTopicCount+" individual topics in this paper";
 $("tn-subject-label").textContent=s.name+" · "+paperLabel();
 $("tn-question-count").textContent=matches.length+" verified question reference"+(matches.length===1?"":"s");
 $("tn-archive-count").textContent=archive.length+" full paper"+(archive.length===1?"":"s")+" with direct QP/MS PDFs";
 $("tn-question-results").innerHTML=matches.length?matches.map(renderQuestionCard).join(""):'<div class="tn-empty"><b>No verified question-level matches for this selection yet.</b><p>StudyHub will not guess question numbers. You can still open the full-paper archive below for this subject, paper, year and session.</p></div>';
 $("tn-archive-results").innerHTML=archive.length?archive.map(renderArchiveCard).join(""):'<div class="tn-empty"><b>No direct paper files are catalogued for this filter.</b><p>Try another year, session or paper. Only catalogue entries with both a direct question paper and mark scheme are shown.</p></div>';
 var legacy=selected.subject==="cs"&&selected.year!=="all"&&Number(selected.year)<21;
 $("tn-legacy-note").hidden=!legacy;
 $("tn-map-note").textContent=matches.length?"Question references are currently mapped at chapter level unless explicitly labelled topic-level.":"The indexed paper archive is available by component; exact topic-to-question classification is being added in verified batches.";
}
$("tn-subject").addEventListener("change",function(){selected.subject=this.value;selected.paper=W.subjects[selected.subject].papers[0].id;selected.chapter="all";selected.topic="all";selected.year="all";fillPapers();fillChapters();fillYears();render();});
$("tn-paper").addEventListener("change",function(){selected.paper=this.value;selected.chapter="all";selected.topic="all";fillChapters();render();});
$("tn-chapter").addEventListener("change",function(){selected.chapter=this.value;selected.topic="all";fillTopics();render();});
$("tn-topic").addEventListener("change",function(){selected.topic=this.value;if(selected.topic!=="all"){selected.chapter=topicsById[selected.topic].chapter.id;$("tn-chapter").value=selected.chapter;}render();});
$("tn-year").addEventListener("change",function(){selected.year=this.value;fillPapers();fillChapters();render();});
$("tn-session").addEventListener("change",function(){selected.session=this.value;render();});
$("tn-search").addEventListener("input",function(){selected.search=this.value.trim();render();});
$("tn-reset").addEventListener("click",function(){selected={subject:"maths",paper:"p1",chapter:"all",topic:"all",year:"all",session:"all",search:""};$("tn-subject").value=selected.subject;fillPapers();fillChapters();fillYears();fillSessions();$("tn-search").value="";render();});
$("tn-subject").innerHTML=Object.keys(W.subjects).map(function(k){return '<option value="'+k+'">'+esc(W.subjects[k].name)+'</option>';}).join("");
renderArchiveRange();
$("tn-subject").value=selected.subject;fillPapers();fillChapters();fillYears();fillSessions();render();
})();
