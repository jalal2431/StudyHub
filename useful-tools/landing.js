(function(){
"use strict";
var target=document.getElementById("topical-reference-count");
if(!target)return;
var map=window.StudyHubTopicalQuestionMap;
if(!map||!Array.isArray(map.records)){
 target.textContent="Reference count unavailable";
 target.dataset.countStatus="error";
 console.error("Useful Tools could not read the topical question map.");
 return;
}
var count=map.records.length;
target.textContent=count.toLocaleString("en-US")+" mapped question references";
target.dataset.countStatus="ready";
target.dataset.referenceCount=String(count);
var paperTarget=document.getElementById("topical-paper-count");
if(paperTarget){
 var catalogue=window.StudyHubPaperCatalogue;
 if(Array.isArray(catalogue)){
  paperTarget.textContent=catalogue.length.toLocaleString("en-US")+" indexed paper components";
  paperTarget.dataset.countStatus="ready";
  paperTarget.dataset.componentCount=String(catalogue.length);
 }else{
  paperTarget.textContent="Paper count unavailable";
  paperTarget.dataset.countStatus="error";
  console.error("Useful Tools could not read the paper catalogue.");
 }
}
})();
