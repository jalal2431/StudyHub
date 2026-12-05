(function(root){
"use strict";
/*
 * Chapter-level question references sourced from Pastopic's public question
 * indexes for Cambridge 9702 Paper 2. StudyHub stores question numbers and
 * syllabus chapter metadata only; no question wording or paper content.
 * The actual QP/MS links are resolved from StudyHubPaperCatalogue.
 */
var chapterIds={
 1:"physics-as-1",2:"physics-as-2",3:"physics-as-3",4:"physics-as-4",
 5:"physics-as-5",6:"physics-as-6",7:"physics-as-7",8:"physics-as-8",
 9:"physics-as-9",10:"physics-as-10",11:"physics-as-11"
};
var records=[];
function add(year,session,component,slug,questions){
 var source="https://pastopic.com/cambridge/physics-9702/papers/"+year+"/"+slug+"/"+component;
 questions.forEach(function(chapters,index){
  if(!chapters)return;
  records.push({
   subject:"physics",paperId:"p1-p2",code:"9702",year:String(year).slice(-2),
   session:session,component:String(component),question:String(index+1),
   chapterIds:chapters.map(function(n){return chapterIds[n];}).filter(Boolean),
   topicIds:[],mappingLevel:"chapter",source:source
  });
 });
}
// 2025
add("2025","s","22","may-june",[[1,2,5],[4],[7,8],[3],[6],[9,10],[11]]);
add("2025","s","23","may-june",[[2],[4,6],[5],[3,5],[7],[8],[9,10],[11]]);
add("2025","w","21","oct-nov",[[2,5],[1,3,4],[6,9],[7,8],[10],[11]]);
// 2024
add("2024","s","21","may-june",[[1,3],[2],[3],[6],[7,8],[9,10],[11]]);
add("2024","s","22","may-june",[[1,5,7],[2,3],[9],[5,6],[9,10],[7,8],[11]]);
add("2024","s","23","may-june",[[1,3,4],[2,5],[6],[7,8],[10],[11]]);
add("2024","w","21","oct-nov",[[1,4],[2,3,5],[5],[6],[11],[8],[10]]);
add("2024","w","22","oct-nov",[[1,3,4],[2,3],[4,6],[7,8],[9,10],[3,11]]);
add("2024","w","23","oct-nov",[[2],[3,5],[4],[6],[7,8],[9,10],[11]]);
// 2023
add("2023","s","21","may-june",[[1],[4],[2,3],[4],[7,8],[9],[10]]);
add("2023","s","22","may-june",[[1],[4],[2,3,5],[6],[7,8],[9],[10],[11]]);
add("2023","s","23","may-june",[[1,2],[3,4],[3,5],[7],[9,10],[6],[11]]);
// 2022
add("2022","s","22","may-june",[[1],[4],[2],[3],[8],[9,10],[11]]);
add("2022","s","23","may-june",[[1],[2,5],[2,3],[5,9],[7],[9,10],[11]]);
add("2022","w","21","oct-nov",[[1],[2,3,5,6],[4,5],[7],[9,10],[11]]);
add("2022","w","22","oct-nov",[[1],[3,4],[4],[5,6],[8],[9,10],[11]]);
add("2022","w","23","oct-nov",[[1],[2,3],[4],[7],[9,10],[11]]);
// 2021
add("2021","s","21","may-june",[[1,4],[2,3,5],[3,4,5],[7,8],[9,10],[11]]);
add("2021","s","22","may-june",[[1,4,6],[2,3],[2,5],[7,8],[9,10],[11]]);
add("2021","s","23","may-june",[[1],[2,3],[4,6],[8],[9,10],[11]]);
add("2021","w","21","oct-nov",[[1,4],[3,5],[6],[7],[9,10],[11]]);
add("2021","w","22","oct-nov",[[1,9],null,[5],[7],[8],[9,10],[3,11]]);
add("2021","w","23","oct-nov",[[4],[1,5],[1,4],[2],[7,8],[9,10]]);

add("2025","s","12","may-june",[[1],[1],[1],[1],[2],[2],[3],[2],[3],[3],[3],[3],[3],[4],[4],[4],[4],[5],[5],[5],[6],[6],[6],[8],[7],[7],[7],[7],[8],[8],[8],[9],[9],[9],[10],[10],[10],[11],[11],[11]]);
add("2025","w","12","oct-nov",[[1],[1],[1],[2],[2],[2],[2],[3],[3],[3],[3],[3],[4],[4],[4],[4],[5],[5],[5],[5],[6],[6],[6],[7],[7],[7],[7],[8],[8],[8],[8],[9],[9],[10],[10],[10],[10],[11],[11],[11]]);
add("2024","s","12","may-june",[[1],[1],[3],[2],[2],[2],[3],[3],[3],[3],[4],[4],[4],[5],[5],[5],[5],[6],[6],[6],[7],[8],[8],[7],[7],[8],[8],[8],[9],[10],[9],[9],[9],[10],[10],[10],[11],[11],[11],[11]]);

var api={version:1,records:records};
root.StudyHubTopicalQuestionMap=api;
if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
