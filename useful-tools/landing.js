(function(){
"use strict";
var referenceTarget=document.getElementById("topical-reference-count");
var map=window.StudyHubTopicalQuestionMap;
if(referenceTarget){
 if(map&&Array.isArray(map.records)){
  var referenceCount=map.records.length;
  referenceTarget.textContent=referenceCount.toLocaleString("en-US")+" mapped question references";
  referenceTarget.dataset.countStatus="ready";
  referenceTarget.dataset.referenceCount=String(referenceCount);
 }else{
  referenceTarget.textContent="Reference count unavailable";
  referenceTarget.dataset.countStatus="error";
  console.error("Useful Tools could not read the topical question map.");
 }
}
var paperTarget=document.getElementById("topical-paper-count");
var catalogue=window.StudyHubPaperCatalogue;
if(paperTarget){
 if(Array.isArray(catalogue)){
  var paperCount=catalogue.length;
  paperTarget.textContent=paperCount.toLocaleString("en-US")+" indexed paper components";
  paperTarget.dataset.countStatus="ready";
  paperTarget.dataset.componentCount=String(paperCount);
 }else{
  paperTarget.textContent="Paper count unavailable";
  paperTarget.dataset.countStatus="error";
  console.error("Useful Tools could not read the paper catalogue.");
 }
}
var workloadTarget=document.getElementById("workload-topic-count");
var workload=window.StudyHubWorkloadData;
if(workloadTarget){
 if(workload&&workload.subjects){
  var topicIds=new Set();
  Object.keys(workload.subjects).forEach(function(subjectKey){
   (workload.subjects[subjectKey].papers||[]).forEach(function(paper){
    (paper.chapters||[]).forEach(function(chapter){
     (chapter.topics||[]).forEach(function(topic){if(topic.id)topicIds.add(topic.id);});
    });
   });
  });
  workloadTarget.textContent=topicIds.size.toLocaleString("en-US")+" syllabus topics";
  workloadTarget.dataset.countStatus="ready";
  workloadTarget.dataset.topicCount=String(topicIds.size);
 }else{
  workloadTarget.textContent="Syllabus topic count unavailable";
  workloadTarget.dataset.countStatus="error";
  console.error("Useful Tools could not read the Workload Manager syllabus data.");
 }
}
var archiveTarget=document.getElementById("topical-archive-range");
if(archiveTarget){
 if(Array.isArray(catalogue)&&catalogue.length){
  var archiveYears=catalogue.map(function(p){return String(p.year);}).filter(function(y){return /^\\d{2}$/.test(y);}).map(Number);
  if(archiveYears.length){
   var archiveRange="20"+Math.min.apply(null,archiveYears)+"–20"+Math.max.apply(null,archiveYears);
   archiveTarget.textContent=archiveRange+" paper archive";
   archiveTarget.dataset.rangeStatus="ready";
  }else{
   archiveTarget.textContent="Archive range unavailable";
   archiveTarget.dataset.rangeStatus="error";
  }
 }else{
  archiveTarget.textContent="Archive range unavailable";
  archiveTarget.dataset.rangeStatus="error";
 }
}
})();
