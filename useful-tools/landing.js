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
})();
