(function(root){
"use strict";
/*
 * Chapter-level question references sourced from verified public question
 * indexes and question-by-question inspection of printed Cambridge papers.
 * StudyHub stores question numbers and syllabus chapter metadata only; no
 * question wording or paper content. QP/MS links resolve from the catalogue.
 */
var chapterIds={
 1:"physics-as-1",2:"physics-as-2",3:"physics-as-3",4:"physics-as-4",
 5:"physics-as-5",6:"physics-as-6",7:"physics-as-7",8:"physics-as-8",
 9:"physics-as-9",10:"physics-as-10",11:"physics-as-11"
};
var records=[];
function add(year,session,component,slug,questions,sourceOverride){
 var source=sourceOverride||"https://pastopic.com/cambridge/physics-9702/papers/"+year+"/"+slug+"/"+component;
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
add("2025","w","24","oct-nov",[[2,3],[4],[5,6],[7,8],[1,9],[11]],"https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_24.pdf");
add("2025","s","22","may-june",[[1,2,5],[4],[7,8],[3,5],[6],[9,10],[11]],"https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_22.pdf");
add("2025","s","23","may-june",[[2,5],[4,6],[5],[3,5],[7],[8],[9,10],[11]],"https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_23.pdf");
add("2025","w","21","oct-nov",[[2,5],[1,3,4],[6,9],[7,8],[10],[11]],"https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_21.pdf");
// February/March 2025 Physics Paper 1, component 12 (40 questions).
// Exact QP/MS covers checked; chapter assignments follow the printed question topics.
addChapterTopics("25","m","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m25_qp_12.pdf",[
 [5],[1],[2,3],[2],[2],[3],[3],[3],[4],[4],
 [4],[1],[4],[5],[5],[5],[5],[2,5],[6],[6],
 [6],[7],[7],[7],[7],[7],[8],[8],[8],[9],
 [9],[10],[9],[10],[10],[10],[11],[3,11],[11],[11]
]);

// 2023 Physics Paper 2 — all seven available catalogue components.
// Chapter assignments are based on the printed question topics; only metadata and question numbers are stored.
addChapterTopics("23","m","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m23_qp_22.pdf",[
 [1,2],[2,3,5,6],[4],[3,5],[7,8],[9,10],[11]
]);
addChapterTopics("23","s","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_21.pdf",[
 [1],[2,4,5,6],[3],[4],[7,8],[9],[10],[3,11]
]);
addChapterTopics("23","s","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_22.pdf",[
 [1],[2,4,5],[3,5],[6],[7,8],[9],[10],[11]
]);
addChapterTopics("23","s","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_23.pdf",[
 [1,2],[3,4],[3,5],[7,8],[9,10],[6],[11]
]);
addChapterTopics("23","w","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_21.pdf",[
 [1],[4,6],[2,3],[7,8],[7],[9,10],[11]
]);
addChapterTopics("23","w","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_22.pdf",[
 [1,2],[3,4],[5,6],[3],[7,8],[9,10],[11]
]);
addChapterTopics("23","w","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_23.pdf",[
 [1,4],[2],[3,4,5],[6],[7,8],[7],[9,10],[11]
]);
// 2024
// 2024 Physics Paper 2 variants: exact direct question-paper URLs, matching the existing chapter assignments.
addChapterTopics("24","s","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s24_qp_21.pdf",[[1,3,4],[2],[2,3],[6],[7,8],[9,10],[11]]);
addChapterTopics("24","s","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s24_qp_22.pdf",[[1,5,7],[2,3],[5,6,9],[4,5,6],[9,10],[7,8],[11]]);
addChapterTopics("24","s","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s24_qp_23.pdf",[[1,3,4],[2,5],[5,6],[7,8],[9,10],[11]]);
addChapterTopics("24","w","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_21.pdf",[[1,4],[2,3,5],[5,9],[6],[11],[7,8],[9,10]]);
addChapterTopics("24","w","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_22.pdf",[[1,3,4],[2,3,5],[4,6],[7,8],[9,10],[3,5,11]]);
addChapterTopics("24","w","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_23.pdf",[[2],[3,5],[4],[6],[7,8],[9,10],[11]]);
// 2023
// 2022
// 2021
add("2021","s","21","may-june",[[1,4],[2,3,5],[3,4,5],[7,8],[9,10],[11]]);
add("2021","s","22","may-june",[[1,4,6],[2,3],[2,5],[7,8],[9,10],[11]]);
add("2021","w","21","oct-nov",[[1,4],[3,5],[6],[7],[9,10],[11]],"https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w21_qp_21.pdf");
add("2021","w","22","oct-nov",[[1,9],null,[5],[7],[8],[9,10],[3,11]],"https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w21_qp_22.pdf");
add("2021","w","23","oct-nov",[[4],[1,5],[1,4],[2,9],[7,8],[9,10]],"https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w21_qp_23.pdf");

add("2025","s","12","may-june",[[1],[1],[1,4],[1],[7],[2],[2,3],[2],[3],[3,5],[3],[3],[3,5],[4],[4],[4],[4],[5],[5],[5],[6],[6],[6],[7,8],[7],[7],[7],[7],[8],[8],[8],[9],[9],[9],[10],[10],[10],[11],[11],[11]],"https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_12.pdf");
add("2025","w","12","oct-nov",[[4],[1],[1],[1],[2],[2],[2],[4],[3],[3],[3],[3],[4],[4],[4],[4],[5],[5],[5],[5],[6],[6],[6],[7],[7],[7],[7],[8],[8],[8],[8],[9],[9],[10],[10],[10],[10],[11],[11],[11]],"https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_12.pdf");
add("2024","s","12","may-june",[[1],[1],[3],[2],[2],[2],[3],[3],[3],[3,5],[4],[4],[4],[5],[5],[5],[5],[6],[6],[6],[7],[8],[8],[7],[7],[8],[8],[8],[9],[10],[9],[9],[9],[10],[10],[10],[11],[11],[11],[11]],"https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s24_qp_12.pdf");


add("2024","m","22","feb-march",[[1,5,7],[2,3,4],[6],[3,11],[7],[8],[9,10],[11]],"https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m24_qp_22.pdf");
function addChapterTopics(year,session,component,source,questions){
 questions.forEach(function(chapters,index){
  if(!chapters)return;
  records.push({
   subject:"physics",paperId:"p1-p2",code:"9702",year:year,
   session:session,component:String(component),question:String(index+1),
   chapterIds:chapters.map(function(n){return chapterIds[n];}).filter(Boolean),
   topicIds:[],mappingLevel:"chapter",source:source
  });
 });
}

// 2019 February/March AS Physics Paper 1, component 12 — all 40 MCQs.
addChapterTopics("19","m","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m19_qp_12.pdf",[
 [7],[1],[2],[1],[1],[2],[2],[3],[3],[3],
 [3,4],[4],[4],[4],[5],[5,10],[5],[5],[6],[6],
 [6],[7],[7],[8],[7],[7],[8],[8],[8],[9],
 [9],[9],[10],[10],[10],[10],[10],[10],[11],[11]
]);


// 2019 February/March AS Physics Paper 2, component 22 — all seven structured questions.
addChapterTopics("19","m","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m19_qp_22.pdf",[
 [1],[2,3,4,5],[3,5],[4,9],[7,8],[9,10],[11]
]);


// 2019 May/June AS Physics Paper 1, component 11 — all 40 MCQs.
addChapterTopics("19","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_11.pdf",[
 [1],[1],[2],[7],[2],[2],[2],[9],[3],[3],
 [3],[4],[4],[4],[4],[4],[5],[2,3,5],[5],[5,6],
 [6],[7],[7],[8],[7],[7],[8],[8],[8],[8],
 [9],[9],[9],[10],[10],[10],[10],[10],[11],[11]
]);


// 2019 May/June AS Physics Paper 1, component 12 — all 40 MCQs.
addChapterTopics("19","s","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_12.pdf",[
 [9],[1],[1],[4],[1,4],[1],[1],[3],[3],[3],
 [3],[3,4],[9],[4],[4],[3,5],[5],[5,6],[5],[5,6],
 [1,4],[6],[7],[7],[8],[7],[7],[7],[8],[8],
 [8],[9],[9],[10],[10],[10],[10],[11],[11],[11]
]);


// 2019 May/June AS Physics Paper 1, component 13 — all 40 MCQs.
addChapterTopics("19","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_13.pdf",[
 [1],[1,4],[4],[5],[1,10],[1],[2],[2,3],[3],[3,9],
 [4],[4],[4],[4],[5],[5],[3,5],[5],[6],[5,6],
 [7],[7],[7],[7],[7],[8],[8],[8],[8],[8],
 [9],[9],[10],[10],[10],[10],[10],[10],[11],[11]
]);


// 2019 May/June AS Physics Paper 2, component 21 — all seven structured questions.
addChapterTopics("19","s","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_21.pdf",[
 [1],[3],[5,6],[4,9],[7,8],[9,10],[11]
]);


// 2019 May/June AS Physics Paper 2, component 22 — all six structured questions.
addChapterTopics("19","s","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_22.pdf",[
 [1,4],[3,6,7],[4,5],[7,8],[9,10],[9,11]
]);

// 2019 May/June AS Physics Paper 2, component 23 — all seven structured questions.
addChapterTopics("19","s","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_23.pdf",[
 [1,9],[2,5],[3,4,5],[2,3,9],[7,8],[9,10],[11]
]);

// 2019 October/November AS Physics Paper 2, component 21 — all seven structured questions.
addChapterTopics("19","w","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_21.pdf",[
 [1,6,7],[2,3,9],[3,4,7],[5,6],[7,8],[9,10],[11]
]);

// 2019 October/November AS Physics Paper 2, component 22 — all seven structured questions.
addChapterTopics("19","w","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_22.pdf",[
 [1,9],[2,3,4],[3,5],[3,4],[7,8],[9,10],[11]
]);

// 2019 October/November AS Physics Paper 2, component 23 — all seven structured questions.
addChapterTopics("19","w","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_23.pdf",[
 [1,4],[2,3,5],[2,3,9],[3,5,6],[7,8],[9,10],[9,11]
]);


// 2019 October/November AS Physics Paper 1, component 11 — all 40 MCQs.
addChapterTopics("19","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_11.pdf",[
 [1,7],[1,7],[2],[1],[1,10],[2,3],[3],[3],[2,3],[3],
 [4],[4],[4],[4],[5,10],[5],[5],[5],[6],[5,6],
 [7],[7],[8],[7],[7],[8],[8],[8],[8],[9],
 [9],[9],[10],[10],[10],[10],[10],[10],[11],[11]
]);


// 2019 October/November AS Physics Paper 1, component 12 — all 40 MCQs.
addChapterTopics("19","w","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_12.pdf",[
 [1],[1],[1],[1],[1],[2],[3],[2,3],[3],[3,9],
 [4],[4],[4],[5],[5],[4,5],[5],[6],[5,6],[7],
 [7],[7],[7],[7],[8],[7],[8],[8],[9],[3,9],
 [9],[10],[10],[10],[10],[10],[10],[11],[11],[11]
]);

// 2019 October/November AS Physics Paper 1, component 13 — all 40 MCQs.
addChapterTopics("19","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_13.pdf",[
 [1],[1],[1],[1],[1,10],[2],[3],[3],[3,5],[4],
 [4],[4],[4],[5],[5],[5],[3,5],[5],[6],[5,6],
 [7],[7],[7],[7],[7],[8],[7],[8],[8],[8],
 [9],[9],[9],[10],[10],[10],[10],[10],[11],[11]
]);

// 2018 February/March AS Physics Paper 1, component 12 — all 40 MCQs.
addChapterTopics("18","m","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m18_qp_12.pdf",[
 [1],[1],[1],[4],[1],[7],[3],[2],[2],[3],
 [4],[9],[3],[4,5],[5],[5],[5],[5],[6],[6],
 [7],[7],[7],[7],[7],[8],[8],[8],[8],[9],
 [9],[10],[9],[9],[9],[10],[10],[10],[11],[11]
]);

// 2018 February/March AS Physics Paper 2, component 22 — six structured questions.
addChapterTopics("18","m","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m18_qp_22.pdf",[
 [1,2,3],[3,5],[1,6],[7,8],[9,10],[11]
]);

// 2018 February/March AS Physics Paper 3, component 33 — two practical tasks.
addTopics("physics","p3","9702","18","m","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m18_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2018 May/June AS Physics Paper 1, component 11 — all 40 MCQs.
addChapterTopics("18","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_11.pdf",[
 [1,6],[1],[1,3],[9,10],[1],[2],[3],[3,5],[3],[4],
 [4],[4],[4],[4,5],[5],[5],[9],[6],[6],[7],
 [7],[7],[7],[7],[8],[8],[8],[9],[9],[9],
 [9],[9],[10],[10],[10],[10],[10],[11],[11],[11]
]);

// 2018 May/June AS Physics Paper 1, component 12 — all 40 MCQs.
addChapterTopics("18","s","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_12.pdf",[
 [11],[1,3,4],[1,9],[1,9],[2],[2,3],[3],[3],[3,5],[4],
 [3],[4],[4],[4],[1,3],[5,9],[4],[2,5],[5],[6],
 [6],[7],[7],[8],[7],[8],[7],[8],[8],[9],
 [9],[9,10],[10],[10],[10],[10],[10],[10],[11],[11]
]);

// 2018 May/June AS Physics Paper 1, component 13 — all 40 MCQs.
addChapterTopics("18","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_13.pdf",[
 [1],[1],[1,3],[1],[1,6],[2,3],[3,4],[2,3],[3],[4],
 [4],[4],[4],[5],[5],[5],[5],[6],[6],[7],
 [7],[7],[7],[8],[8],[8],[9],[9],[9],[9],
 [10],[10],[9],[10],[10],[10],[10],[10],[11],[11]
]);

// 2018 May/June AS Physics Paper 2, component 21 — seven structured questions.
addChapterTopics("18","s","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_21.pdf",[
 [1],[2,3,5,6],[3],[7,8],[8],[9,10],[9,11]
]);

// 2018 May/June AS Physics Paper 2, component 22 — seven structured questions.
addChapterTopics("18","s","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_22.pdf",[
 [1],[1,3,5],[2,3,4,7],[7,8],[4,5],[9,10],[11]
]);

// 2018 May/June AS Physics Paper 2, component 23 — seven structured questions.
addChapterTopics("18","s","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_23.pdf",[
 [1,9],[3,4,5,7],[2,3,5],[5,6],[7,8],[9,10],[11]
]);

// 2018 May/June AS Physics Paper 3, component 31 — two practical tasks.
addTopics("physics","p3","9702","18","s","31","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_31.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2018 May/June AS Physics Paper 3, component 32 — two practical tasks.
addTopics("physics","p3","9702","18","s","32","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_32.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2018 May/June AS Physics Paper 3, component 33 — two practical tasks.
addTopics("physics","p3","9702","18","s","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2018 May/June AS Physics Paper 3, component 34 — two practical tasks.
addTopics("physics","p3","9702","18","s","34","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_34.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2018 May/June AS Physics Paper 3, component 35 — two practical tasks.
addTopics("physics","p3","9702","18","s","35","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_35.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2018 October/November AS Physics Paper 1, component 12 — all 40 MCQs.
addChapterTopics("18","w","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_12.pdf",[
 [1],[1],[1],[1],[1],[2],[3],[3],[3],[3],
 [9],[4],[4],[4],[6],[5],[5],[5],[5],[6],
 [6],[7],[7],[8],[7],[7],[8],[8],[8],[8],
 [9],[9],[9],[10],[9],[10],[10],[10],[11],[11]
]);

// 2018 October/November AS Physics Paper 1, component 11 — all 40 MCQs.
addChapterTopics("18","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_11.pdf",[
 [1],[1],[1],[1],[1],[3],[3],[3],[3],[9],
 [4],[4],[4],[5],[5],[5],[5],[6],[6],[6],
 [7],[7],[8],[8],[8],[8],[8],[8],[8],[9],
 [9],[9],[9],[9],[10],[10],[10],[10],[11],[11]
]);

// 2018 October/November AS Physics Paper 1, component 13 — all 40 MCQs.
addChapterTopics("18","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_13.pdf",[
 [1],[1],[1],[1],[1],[2],[3],[3],[3],[3],
 [3],[4],[4],[1],[5],[5],[5],[5],[6],[6],
 [7],[7],[8],[8],[8],[8],[8],[8],[8],[9],
 [9],[9],[10],[10],[9],[10],[10],[11],[11],[11]
]);

// 2018 October/November AS Physics Paper 2, component 21 — six structured questions.
addChapterTopics("18","w","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_21.pdf",[
 [2,5],[3],[4,5],[7,8],[9,11],[9,10]
]);

// 2018 October/November AS Physics Paper 2, component 22 — eight structured questions.
addChapterTopics("18","w","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_22.pdf",[
 [2,5],[1,4],[3],[7,8],[8],[9,10],[10],[11]
]);

// 2018 October/November AS Physics Paper 2, component 23 — seven structured questions.
addChapterTopics("18","w","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_23.pdf",[
 [1,4,6],[4,5],[3,4],[7,8],[9,11],[10],[10]
]);


// 2024 May/June Paper 1 variants 11 and 13 — 40 MCQs each; QP/MS covers verified.
addChapterTopics("24","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s24_qp_11.pdf",[
 [1],[1],[1],[2],[1],[1],[2],[2],[3],[3],
 [4],[3],[3],[4],[4],[4],[5],[5],[7],[5],
 [6],[6],[6],[7],[7],[8],[7],[7],[7],[8],
 [9],[9],[10],[10],[10],[10],[11],[11],[11],[11]
]);
addChapterTopics("24","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s24_qp_13.pdf",[
 [1],[1],[1,6],[5],[2],[3],[3],[3],[3],[4],
 [4],[4],[4],[4],[5],[5],[5],[5],[6],[6],
 [6],[7],[7],[7],[7],[7],[7],[8],[8],[9],
 [9],[10],[9],[10],[10],[10],[10],[11],[11],[11]
]);
function addTopics(subject,paperId,code,year,session,component,source,questions){
 questions.forEach(function(q){
  records.push({subject:subject,paperId:paperId,code:code,year:year,session:session,component:component,question:String(q.question),chapterIds:[],topicIds:q.topicIds,mappingLevel:q.mappingLevel||"topic",legacyReason:q.legacyReason||null,source:source});
 });
}
// 2024 February/March Physics Paper 1 variant 12 — 40 MCQs; exact QP/MS covers verified.
addChapterTopics("24","m","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m24_qp_12.pdf",[
 [1],[3],[1],[3],[2],[2],[2],[3],[2],[4],
 [4],[4],[4],[4],[3],[5],[4],[5],[5],[3,5],
 [6],[6],[6],[7],[7],[7],[7],[7],[8],[8],
 [8],[9],[10],[9],[9,10],[9],[9],[11],[11],[11]
]);
// 2024 October/November Physics Paper 1 variants 11, 12 and 13 — 40 MCQs each.
addChapterTopics("24","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_11.pdf",[
 [1],[1],[1],[1],[2],[2],[3,5],[4],[3],[3],
 [3],[3],[2],[2],[4],[4],[4],[5],[6],[6],
 [6],[6],[6],[7],[7],[7],[8],[8],[7],[8],
 [10],[10],[9],[10],[10],[10],[10],[11],[11],[11]
]);
addChapterTopics("24","w","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_12.pdf",[
 [1],[5],[1],[2],[2],[2],[3,5],[3],[3],[3,5],
 [4],[4],[4],[4],[5],[5],[5],[5],[6],[6],
 [6],[6],[7],[7],[7],[7],[7],[8],[8],[8],
 [8],[9],[10],[9],[10],[10],[10],[11],[11],[11]
]);
addChapterTopics("24","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_13.pdf",[
 [1],[1],[1],[2],[4],[4],[2,3],[3],[3],[3],
 [3,5],[3],[4],[4],[4],[4],[5],[5],[5],[2,3,5],
 [6],[6],[6],[7],[7],[7],[7],[8],[8],[8],
 [9],[9],[10],[10],[10],[10],[10],[11],[11],[11]
]);
addTopics("physics","p3","9702","24","m","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m24_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","24","s","31","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s24_qp_31.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","24","s","32","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s24_qp_32.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","24","s","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s24_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","24","s","34","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s24_qp_34.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","24","s","35","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s24_qp_35.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","24","w","31","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_31.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","24","w","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","24","w","34","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_34.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","24","w","35","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_35.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","24","w","36","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_36.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("maths","p1","9709","25","s","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s25_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.2"]},
 {question:2,topicIds:["9709-p1-1.1","9709-p1-1.3"]},
 {question:3,topicIds:["9709-p1-1.6"]},
 {question:4,topicIds:["9709-p1-1.7"]},
 {question:5,topicIds:["9709-p1-1.5"]},
 {question:6,topicIds:["9709-p1-1.8"]},
 {question:7,topicIds:["9709-p1-1.5"]},
 {question:8,topicIds:["9709-p1-1.3","9709-p1-1.4"]},
 {question:9,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:10,topicIds:["9709-p1-1.6"]},
 {question:11,topicIds:["9709-p1-1.1","9709-p1-1.2"]}
]);
addTopics("maths","p1","9709","25","m","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m25_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.1"]},
 {question:2,topicIds:["9709-p1-1.7"]},
 {question:3,topicIds:["9709-p1-1.6"]},
 {question:4,topicIds:["9709-p1-1.4"]},
 {question:5,topicIds:["9709-p1-1.6"]},
 {question:6,topicIds:["9709-p1-1.3"]},
 {question:7,topicIds:["9709-p1-1.5"]},
 {question:8,topicIds:["9709-p1-1.6"]},
 {question:9,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:10,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:11,topicIds:["9709-p1-1.2"]}
]);

addTopics("maths","p1","9709","25","w","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w25_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.1"]},
 {question:2,topicIds:["9709-p1-1.6"]},
 {question:3,topicIds:["9709-p1-1.2"]},
 {question:4,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:5,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:6,topicIds:["9709-p1-1.5"]},
 {question:7,topicIds:["9709-p1-1.3"]},
 {question:8,topicIds:["9709-p1-1.6"]},
 {question:9,topicIds:["9709-p1-1.7","9709-p1-1.2"]},
 {question:10,topicIds:["9709-p1-1.3","9709-p1-1.4"]}
]);
addTopics("maths","p1","9709","24","s","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s24_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.2"]},
 {question:3,topicIds:["9709-p1-1.5"]},
 {question:4,topicIds:["9709-p1-1.2"]},
 {question:5,topicIds:["9709-p1-1.6"]},
 {question:6,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:7,topicIds:["9709-p1-1.3"]},
 {question:8,topicIds:["9709-p1-1.4","9709-p1-1.5"]},
 {question:9,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:10,topicIds:["9709-p1-1.3","9709-p1-1.7"]}
]);
addTopics("maths","p1","9709","24","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s24_qp_11.pdf",[
 {question:1,topicIds:["9709-p1-1.1"]},
 {question:2,topicIds:["9709-p1-1.2","9709-p1-1.5"]},
 {question:3,topicIds:["9709-p1-1.6"]},
 {question:4,topicIds:["9709-p1-1.7"]},
 {question:5,topicIds:["9709-p1-1.5"]},
 {question:6,topicIds:["9709-p1-1.2"]},
 {question:7,topicIds:["9709-p1-1.4"]},
 {question:8,topicIds:["9709-p1-1.6"]},
 {question:9,topicIds:["9709-p1-1.8"]},
 {question:10,topicIds:["9709-p1-1.3"]},
 {question:11,topicIds:["9709-p1-1.7","9709-p1-1.8"]}
]);
addTopics("maths","p1","9709","24","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s24_qp_13.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.5","9709-p1-1.2"]},
 {question:3,topicIds:["9709-p1-1.4"]},
 {question:4,topicIds:["9709-p1-1.5"]},
 {question:5,topicIds:["9709-p1-1.7"]},
 {question:6,topicIds:["9709-p1-1.8"]},
 {question:7,topicIds:["9709-p1-1.6"]},
 {question:8,topicIds:["9709-p1-1.3"]},
 {question:9,topicIds:["9709-p1-1.7"]},
 {question:10,topicIds:["9709-p1-1.6"]},
 {question:11,topicIds:["9709-p1-1.1"]}
]);

addTopics("maths","p1","9709","24","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w24_qp_11.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.7"]},
 {question:3,topicIds:["9709-p1-1.4"]},
 {question:4,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:5,topicIds:["9709-p1-1.7"]},
 {question:6,topicIds:["9709-p1-1.3"]},
 {question:7,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:8,topicIds:["9709-p1-1.5"]},
 {question:9,topicIds:["9709-p1-1.7"]},
 {question:10,topicIds:["9709-p1-1.6"]},
 {question:11,topicIds:["9709-p1-1.1","9709-p1-1.2"]}
]);
addTopics("maths","p1","9709","24","w","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w24_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.5"]},
 {question:2,topicIds:["9709-p1-1.6"]},
 {question:3,topicIds:["9709-p1-1.7"]},
 {question:4,topicIds:["9709-p1-1.6"]},
 {question:5,topicIds:["9709-p1-1.2"]},
 {question:6,topicIds:["9709-p1-1.4"]},
 {question:7,topicIds:["9709-p1-1.1","9709-p1-1.8"]},
 {question:8,topicIds:["9709-p1-1.3"]},
 {question:9,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:10,topicIds:["9709-p1-1.7","9709-p1-1.8"]}
]);
addTopics("maths","p1","9709","24","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w24_qp_13.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.5"]},
 {question:3,topicIds:["9709-p1-1.6"]},
 {question:4,topicIds:["9709-p1-1.5"]},
 {question:5,topicIds:["9709-p1-1.2"]},
 {question:6,topicIds:["9709-p1-1.6"]},
 {question:7,topicIds:["9709-p1-1.4"]},
 {question:8,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:9,topicIds:["9709-p1-1.1","9709-p1-1.2","9709-p1-1.8"]},
 {question:10,topicIds:["9709-p1-1.3"]},
 {question:11,topicIds:["9709-p1-1.7"]}
]);
addTopics("maths","p1","9709","24","m","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m24_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.7"]},
 {question:2,topicIds:["9709-p1-1.2","9709-p1-1.5"]},
 {question:3,topicIds:["9709-p1-1.8"]},
 {question:4,topicIds:["9709-p1-1.5"]},
 {question:5,topicIds:["9709-p1-1.7"]},
 {question:6,topicIds:["9709-p1-1.6"]},
 {question:7,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:8,topicIds:["9709-p1-1.6"]},
 {question:9,topicIds:["9709-p1-1.2"]},
 {question:10,topicIds:["9709-p1-1.3","9709-p1-1.4"]},
 {question:11,topicIds:["9709-p1-1.7","9709-p1-1.8"]}
]);
addTopics("maths","p1","9709","23","s","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.8"]},
 {question:2,topicIds:["9709-p1-1.6"]},
 {question:3,topicIds:["9709-p1-1.1"]},
 {question:4,topicIds:["9709-p1-1.1"]},
 {question:5,topicIds:["9709-p1-1.8"]},
 {question:6,topicIds:["9709-p1-1.4"]},
 {question:7,topicIds:["9709-p1-1.5"]},
 {question:8,topicIds:["9709-p1-1.2"]},
 {question:9,topicIds:["9709-p1-1.6"]},
 {question:10,topicIds:["9709-p1-1.3"]},
 {question:11,topicIds:["9709-p1-1.7"]}
]);
addTopics("cs","p1","9618","25","s","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s25_qp_12.pdf",[
 {question:1,topicIds:["9618-p1-4.1"]},
 {question:2,topicIds:["9618-p1-1.1"]},
 {question:3,topicIds:["9618-p1-7.1"]},
 {question:4,topicIds:["9618-p1-3.2"]},
 {question:5,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:6,topicIds:["9618-p1-2.1"]},
 {question:7,topicIds:["9618-p1-4.2","9618-p1-4.3"]}
]);
addTopics("cs","p1","9618","24","s","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_qp_12.pdf",[
 {question:1,topicIds:["9618-p1-3.2"]},
 {question:2,topicIds:["9618-p1-3.1","9618-p1-1.2a","9618-p1-1.2b","9618-p1-1.3"]},
 {question:3,topicIds:["9618-p1-6.1","9618-p1-2.1"]},
 {question:4,topicIds:["9618-p1-8.1","9618-p1-8.3"]},
 {question:5,topicIds:["9618-p1-4.1","9618-p1-4.2","9618-p1-4.3"]},
 {question:6,topicIds:["9618-p1-5.1"]},
 {question:7,topicIds:["9618-p1-1.1"]},
 {question:8,topicIds:["9618-p1-5.2","9618-p1-5.1"]}
]);
addTopics("cs","p1","9618","23","s","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_qp_12.pdf",[
 {question:1,topicIds:["9618-p1-2.1"]},
 {question:2,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-6.2","9618-p1-8.3"]},
 {question:3,topicIds:["9618-p1-4.2","9618-p1-4.3"]},
 {question:4,topicIds:["9618-p1-1.1"]},
 {question:5,topicIds:["9618-p1-3.1","9618-p1-4.1","9618-p1-5.1"]},
 {question:6,topicIds:["9618-p1-3.2"]},
 {question:7,topicIds:["9618-p1-5.1","9618-p1-5.2","9618-p1-7.1"]}
]);
addTopics("cs","p2","9618","24","s","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_qp_22.pdf",[
 {question:1,topicIds:["9618-p2-9.2","9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-12.3"]},
 {question:2,topicIds:["9618-p2-9.2","9618-p2-11.2","9618-p2-11.3"]},
 {question:3,topicIds:["9618-p2-10.1","9618-p2-10.2"]},
 {question:4,topicIds:["9618-p2-9.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:5,topicIds:["9618-p2-11.1","9618-p2-11.2","9618-p2-12.3"]},
 {question:6,topicIds:["9618-p2-10.1","9618-p2-10.3","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:7,topicIds:["9618-p2-9.1","9618-p2-11.3","9618-p2-12.2"]},
 {question:8,topicIds:["9618-p2-9.2","9618-p2-10.1","9618-p2-10.3","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]}
]);
addTopics("cs","p2","9618","25","s","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s25_qp_21.pdf",[
 {question:1,topicIds:["9618-p2-10.1","9618-p2-9.2","9618-p2-9.1"]},
 {question:2,topicIds:["9618-p2-12.3","9618-p2-11.1"]},
 {question:3,topicIds:["9618-p2-11.1"]},
 {question:4,topicIds:["9618-p2-11.2","9618-p2-12.3"]},
 {question:5,topicIds:["9618-p2-10.4"]},
 {question:6,topicIds:["9618-p2-12.3","9618-p2-10.2"]},
 {question:7,topicIds:["9618-p2-11.3","9618-p2-10.3","9618-p2-12.3"]}
]);
addTopics("maths","p4","9709","24","s","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s24_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.5"]},
 {question:2,topicIds:["9709-p4-4.2"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.1","9709-p4-4.5"]},
 {question:5,topicIds:["9709-p4-4.1"]},
 {question:6,topicIds:["9709-p4-4.2","9709-p4-4.3","9709-p4-4.5"]},
 {question:7,topicIds:["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"]}
]);

addTopics("maths","p4","9709","24","m","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m24_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.2"]},
 {question:2,topicIds:["9709-p4-4.2"]},
 {question:3,topicIds:["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"]},
 {question:4,topicIds:["9709-p4-4.1"]},
 {question:5,topicIds:["9709-p4-4.2"]},
 {question:6,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:7,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.3","9709-p4-4.4"]}
]);
addTopics("maths","p4","9709","24","s","41","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s24_qp_41.pdf",[
 {question:1,topicIds:["9709-p4-4.2"]},
 {question:2,topicIds:["9709-p4-4.1"]},
 {question:3,topicIds:["9709-p4-4.5"]},
 {question:4,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:5,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]},
 {question:6,topicIds:["9709-p4-4.2"]},
 {question:7,topicIds:["9709-p4-4.2","9709-p4-4.3"]}
]);
addTopics("maths","p4","9709","24","s","43","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s24_qp_43.pdf",[
 {question:1,topicIds:["9709-p4-4.3"]},
 {question:2,topicIds:["9709-p4-4.1"]},
 {question:3,topicIds:["9709-p4-4.2"]},
 {question:4,topicIds:["9709-p4-4.2"]},
 {question:5,topicIds:["9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]},
 {question:6,topicIds:["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"]},
 {question:7,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]}
]);
addTopics("maths","p4","9709","24","w","41","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w24_qp_41.pdf",[
 {question:1,topicIds:["9709-p4-4.4"]},
 {question:2,topicIds:["9709-p4-4.1","9709-p4-4.5"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.2"]},
 {question:5,topicIds:["9709-p4-4.2","9709-p4-4.3"]},
 {question:6,topicIds:["9709-p4-4.1"]},
 {question:7,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:8,topicIds:["9709-p4-4.2"]}
]);
addTopics("maths","p4","9709","24","w","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w24_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.2"]},
 {question:2,topicIds:["9709-p4-4.1","9709-p4-4.5"]},
 {question:3,topicIds:["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"]},
 {question:4,topicIds:["9709-p4-4.1"]},
 {question:5,topicIds:["9709-p4-4.2","9709-p4-4.3"]},
 {question:6,topicIds:["9709-p4-4.2"]},
 {question:7,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"]}
]);
addTopics("maths","p4","9709","24","w","43","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w24_qp_43.pdf",[
 {question:1,topicIds:["9709-p4-4.5"]},
 {question:2,topicIds:["9709-p4-4.1"]},
 {question:3,topicIds:["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"]},
 {question:4,topicIds:["9709-p4-4.3","9709-p4-4.5"]},
 {question:5,topicIds:["9709-p4-4.1","9709-p4-4.4"]},
 {question:6,topicIds:["9709-p4-4.2"]},
 {question:7,topicIds:["9709-p4-4.2","9709-p4-4.4"]}
]);
addTopics("maths","p4","9709","25","s","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s25_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.2","9709-p4-4.5"]},
 {question:2,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.2"]},
 {question:5,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.3"]},
 {question:6,topicIds:["9709-p4-4.2"]},
 {question:7,topicIds:["9709-p4-4.5"]}
]);

/*
 * Independently classified from the printed 9709/11/M/J/25 question paper.
 * QP and MS endpoints were opened and the paper identity was confirmed.
 * This is topic-level mapping; multi-topic questions retain all applicable syllabus topics.
 */
addTopics("maths","p1","9709","25","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s25_qp_11.pdf",[
 {question:1,topicIds:["9709-p1-1.5"]},
 {question:2,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:3,topicIds:["9709-p1-1.6"]},
 {question:4,topicIds:["9709-p1-1.8"]},
 {question:5,topicIds:["9709-p1-1.6"]},
 {question:6,topicIds:["9709-p1-1.1","9709-p1-1.3"]},
 {question:7,topicIds:["9709-p1-1.7"]},
 {question:8,topicIds:["9709-p1-1.3"]},
 {question:9,topicIds:["9709-p1-1.4"]},
 {question:10,topicIds:["9709-p1-1.2"]}
]);


/*
 * Independently classified from the printed 9709/13/M/J/25 question paper.
 * The exact matching QP and MS were opened; all eleven printed questions are mapped.
 */
addTopics("maths","p1","9709","25","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s25_qp_13.pdf",[
 {question:1,topicIds:["9709-p1-1.7"]},
 {question:2,topicIds:["9709-p1-1.5","9709-p1-1.6"]},
 {question:3,topicIds:["9709-p1-1.8"]},
 {question:4,topicIds:["9709-p1-1.6"]},
 {question:5,topicIds:["9709-p1-1.5"]},
 {question:6,topicIds:["9709-p1-1.6"]},
 {question:7,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:8,topicIds:["9709-p1-1.4"]},
 {question:9,topicIds:["9709-p1-1.3"]},
 {question:10,topicIds:["9709-p1-1.2","9709-p1-1.7"]},
 {question:11,topicIds:["9709-p1-1.1","9709-p1-1.2"]}
]);


/*
 * Independently classified from the printed 9709/15/M/J/25 question paper.
 * The exact matching QP and MS were opened; all ten printed questions are mapped.
 */
addTopics("maths","p1","9709","25","s","15","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s25_qp_15.pdf",[
 {question:1,topicIds:["9709-p1-1.8"]},
 {question:2,topicIds:["9709-p1-1.6"]},
 {question:3,topicIds:["9709-p1-1.1","9709-p1-1.5"]},
 {question:4,topicIds:["9709-p1-1.8"]},
 {question:5,topicIds:["9709-p1-1.4"]},
 {question:6,topicIds:["9709-p1-1.6"]},
 {question:7,topicIds:["9709-p1-1.3"]},
 {question:8,topicIds:["9709-p1-1.7"]},
 {question:9,topicIds:["9709-p1-1.2"]},
 {question:10,topicIds:["9709-p1-1.1","9709-p1-1.3"]}
]);


/*
 * Independently classified from the printed 9709/11/O/N/25 question paper.
 * Matching QP/MS covers identify the same October/November 2025 component;
 * all eleven printed questions are mapped at syllabus-topic level.
 */
addTopics("maths","p1","9709","25","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w25_qp_11.pdf",[
 {question:1,topicIds:["9709-p1-1.1"]},
 {question:2,topicIds:["9709-p1-1.5","9709-p1-1.6"]},
 {question:3,topicIds:["9709-p1-1.6"]},
 {question:4,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:5,topicIds:["9709-p1-1.5"]},
 {question:6,topicIds:["9709-p1-1.2"]},
 {question:7,topicIds:["9709-p1-1.4","9709-p1-1.7"]},
 {question:8,topicIds:["9709-p1-1.8"]},
 {question:9,topicIds:["9709-p1-1.6"]},
 {question:10,topicIds:["9709-p1-1.3"]},
 {question:11,topicIds:["9709-p1-1.7","9709-p1-1.8"]}
]);


/*
 * Independently classified from the printed 9709/13/O/N/25 question paper.
 * Matching QP/MS covers confirm the same October/November 2025 component;
 * all eleven printed questions are mapped at syllabus-topic level.
 */
addTopics("maths","p1","9709","25","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w25_qp_13.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.5"]},
 {question:3,topicIds:["9709-p1-1.7"]},
 {question:4,topicIds:["9709-p1-1.6"]},
 {question:5,topicIds:["9709-p1-1.4"]},
 {question:6,topicIds:["9709-p1-1.2"]},
 {question:7,topicIds:["9709-p1-1.2"]},
 {question:8,topicIds:["9709-p1-1.3","9709-p1-1.7"]},
 {question:9,topicIds:["9709-p1-1.8"]},
 {question:10,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:11,topicIds:["9709-p1-1.7"]}
]);


/*
 * Independently classified from the printed 9709/15/O/N/25 question paper.
 * Matching QP/MS covers confirm the same October/November 2025 component;
 * all eleven printed questions are mapped at syllabus-topic level.
 */
addTopics("maths","p1","9709","25","w","15","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w25_qp_15.pdf",[
 {question:1,topicIds:["9709-p1-1.3"]},
 {question:2,topicIds:["9709-p1-1.6"]},
 {question:3,topicIds:["9709-p1-1.1"]},
 {question:4,topicIds:["9709-p1-1.4"]},
 {question:5,topicIds:["9709-p1-1.1"]},
 {question:6,topicIds:["9709-p1-1.5"]},
 {question:7,topicIds:["9709-p1-1.7"]},
 {question:8,topicIds:["9709-p1-1.8"]},
 {question:9,topicIds:["9709-p1-1.6"]},
 {question:10,topicIds:["9709-p1-1.2"]},
 {question:11,topicIds:["9709-p1-1.7","9709-p1-1.8"]}
]);


/*
 * Independently classified from the printed 9709/42/F/M/25 question paper.
 * Matching QP/MS covers confirm the February/March 2025 Mechanics component;
 * all seven printed questions are mapped at syllabus-topic level.
 */
addTopics("maths","p4","9709","25","m","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m25_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.1"]},
 {question:2,topicIds:["9709-p4-4.2"]},
 {question:3,topicIds:["9709-p4-4.5"]},
 {question:4,topicIds:["9709-p4-4.2","9709-p4-4.3"]},
 {question:5,topicIds:["9709-p4-4.2","9709-p4-4.4"]},
 {question:6,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.3"]},
 {question:7,topicIds:["9709-p4-4.2"]}
]);


/*
 * Independently classified from the printed 9709/41/M/J/25 question paper.
 * Matching QP/MS covers confirm the May/June 2025 Mechanics component;
 * all seven printed questions are mapped at syllabus-topic level.
 */
addTopics("maths","p4","9709","25","s","41","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s25_qp_41.pdf",[
 {question:1,topicIds:["9709-p4-4.1","9709-p4-4.3"]},
 {question:2,topicIds:["9709-p4-4.1"]},
 {question:3,topicIds:["9709-p4-4.2"]},
 {question:4,topicIds:["9709-p4-4.3","9709-p4-4.5"]},
 {question:5,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:6,topicIds:["9709-p4-4.1","9709-p4-4.3","9709-p4-4.5"]},
 {question:7,topicIds:["9709-p4-4.2"]}
]);

/*
 * Independently classified from the printed 9709/43/M/J/25 question paper.
 * Matching QP/MS covers confirm the May/June 2025 Mechanics component;
 * all seven printed questions are mapped at syllabus-topic level.
 */
addTopics("maths","p4","9709","25","s","43","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s25_qp_43.pdf",[
 {question:1,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:2,topicIds:["9709-p4-4.3"]},
 {question:3,topicIds:["9709-p4-4.2"]},
 {question:4,topicIds:["9709-p4-4.1"]},
 {question:5,topicIds:["9709-p4-4.3","9709-p4-4.5"]},
 {question:6,topicIds:["9709-p4-4.1","9709-p4-4.5"]},
 {question:7,topicIds:["9709-p4-4.2"]}
]);

/*
 * Independently classified from the printed 9709/45/M/J/25 question paper.
 * Matching QP/MS covers confirm the May/June 2025 Mechanics component;
 * all seven printed questions are mapped at syllabus-topic level.
 */
addTopics("maths","p4","9709","25","s","45","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s25_qp_45.pdf",[
 {question:1,topicIds:["9709-p4-4.5"]},
 {question:2,topicIds:["9709-p4-4.3","9709-p4-4.5"]},
 {question:3,topicIds:["9709-p4-4.2"]},
 {question:4,topicIds:["9709-p4-4.1"]},
 {question:5,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:6,topicIds:["9709-p4-4.2"]},
 {question:7,topicIds:["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"]}
]);


/*
 * Independently classified from the printed 9709/41/O/N/25 question paper.
 * Matching QP/MS covers confirm the October/November 2025 Mechanics component;
 * all eight printed questions are mapped at syllabus-topic level.
 */
addTopics("maths","p4","9709","25","w","41","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w25_qp_41.pdf",[
 {question:1,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:2,topicIds:["9709-p4-4.3","9709-p4-4.5"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.5"]},
 {question:5,topicIds:["9709-p4-4.1"]},
 {question:6,topicIds:["9709-p4-4.2","9709-p4-4.3"]},
 {question:7,topicIds:["9709-p4-4.2"]},
 {question:8,topicIds:["9709-p4-4.1","9709-p4-4.4"]}
]);

/*
 * Independently classified from the printed 9709/42/O/N/25 question paper.
 * Matching QP/MS covers confirm the October/November 2025 Mechanics component;
 * all seven printed questions are mapped at syllabus-topic level.
 */
addTopics("maths","p4","9709","25","w","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w25_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.2"]},
 {question:2,topicIds:["9709-p4-4.4"]},
 {question:3,topicIds:["9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]},
 {question:4,topicIds:["9709-p4-4.2","9709-p4-4.3"]},
 {question:5,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]},
 {question:6,topicIds:["9709-p4-4.2"]},
 {question:7,topicIds:["9709-p4-4.1","9709-p4-4.4"]}
]);

/*
 * Independently classified from the printed 9709/43/O/N/25 question paper.
 * Matching QP/MS covers confirm the October/November 2025 Mechanics component;
 * all seven printed questions are mapped at syllabus-topic level.
 */
addTopics("maths","p4","9709","25","w","43","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w25_qp_43.pdf",[
 {question:1,topicIds:["9709-p4-4.2"]},
 {question:2,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:3,topicIds:["9709-p4-4.1","9709-p4-4.5"]},
 {question:4,topicIds:["9709-p4-4.2"]},
 {question:5,topicIds:["9709-p4-4.2","9709-p4-4.4"]},
 {question:6,topicIds:["9709-p4-4.3"]},
 {question:7,topicIds:["9709-p4-4.1"]}
]);

/*
 * Independently classified from the printed 9709/45/O/N/25 question paper.
 * Matching QP/MS covers confirm the October/November 2025 Mechanics component;
 * all six printed questions are mapped at syllabus-topic level.
 */
addTopics("maths","p4","9709","25","w","45","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w25_qp_45.pdf",[
 {question:1,topicIds:["9709-p4-4.1"]},
 {question:2,topicIds:["9709-p4-4.2"]},
 {question:3,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:4,topicIds:["9709-p4-4.2"]},
 {question:5,topicIds:["9709-p4-4.1","9709-p4-4.4"]},
 {question:6,topicIds:["9709-p4-4.3","9709-p4-4.5"]}
]);


/* May/June 2025 Physics Paper 1 variant 11 — 40 MCQs; exact QP/MS covers checked. */
addChapterTopics("25","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_11.pdf",[
 [1],[1],[1],[1],[2],[2],[2],[2],[3],[3],
 [3],[5],[4],[4],[4],[4],[5],[5],[3,5],[5],
 [6],[6],[6],[7],[7],[7],[7],[7],[8],[8],
 [8],[9],[9],[10],[10],[10],[10],[11],[11],[11]
]);


/* May/June 2025 Physics Paper 1 variant 13 — 40 MCQs; exact QP/MS covers checked. */
addChapterTopics("25","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_13.pdf",[
 [1],[9],[1],[1],[2],[2],[2],[3],[3],[3],
 [3,11],[4],[4],[4],[4],[5],[5],[5],[5],[6],
 [6],[6],[6],[7],[7],[7],[7],[8],[8],[8],
 [8],[9],[9],[9],[10],[10],[10],[11],[11],[11]
]);


/* May/June 2025 Physics Paper 1 variant 14 — 40 MCQs; exact QP/MS covers checked. */
addChapterTopics("25","s","14","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_14.pdf",[
 [1],[1],[1],[3],[2],[2],[3,4,5],[3],[3],[4],
 [4],[4],[4],[5],[5],[5],[6],[6],[8],[7],
 [7],[7],[7],[8],[8],[8],[8],[8],[9],[9],
 [9],[9],[10],[10],[10],[10],[11],[11],[11],[11]
]);


/* October/November 2025 Physics Paper 1 variant 11 — 40 MCQs; exact QP/MS covers checked. */
addChapterTopics("25","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_11.pdf",[
 [1],[1],[1],[4],[2],[2],[2],[3],[3],[3],
 [3],[3],[4],[4],[4],[4],[5],[5],[5],[6],
 [6],[6],[6],[7],[7],[7],[7],[8],[8],[8],
 [9],[11],[9],[10],[10],[9],[10],[11],[11],[11]
]);


/* October/November 2025 Physics Paper 1 variant 13 — 40 MCQs; exact QP/MS covers checked. */
addChapterTopics("25","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_13.pdf",[
 [1],[1],[1],[4],[2],[2],[2],[3],[3],[3],
 [3],[3],[4],[4],[4],[4],[5],[5],[5],[6],
 [6],[6],[6],[7],[7],[7],[7],[8],[8],[8],
 [9],[11],[9],[10],[10],[9],[10],[11],[11],[11]
]);

/* October/November 2025 Physics Paper 1 variant 14 — 40 MCQs; exact QP/MS covers checked. */
addChapterTopics("25","w","14","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_14.pdf",[
 [1],[1],[1],[3],[2],[2],[2],[4],[4],[3,5],
 [3,5],[4],[4],[4],[4],[5],[5],[5],[5],[6],
 [6],[6],[6],[7],[7],[8],[7],[7],[8],[8],
 [8],[9],[10],[9],[9],[10],[10],[11],[11],[11]
]);


/* February/March 2025 Physics Paper 2 variant 22 — seven structured questions; exact QP/MS covers checked. */
addChapterTopics("25","m","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m25_qp_22.pdf",[
 [1,4],[4],[2,3,5],[7,8],[7],[9],[3,11]
]);


/* May/June 2025 Physics Paper 2 variant 21 — seven structured questions; exact QP/MS covers checked. */
addChapterTopics("25","s","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_21.pdf",[
 [2,5],[4,6],[5,10],[8],[7],[9,10],[11]
]);


/* May/June 2025 Physics Paper 2 variant 24 — seven structured questions; exact QP/MS covers checked. */
addChapterTopics("25","s","24","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_24.pdf",[
 [4],[2,3],[3,5,6],[7,8],[9,10],[9,10],[11]
]);


/* October/November 2025 Physics Paper 2 variant 22 — six structured questions; exact QP/MS covers checked. */
addChapterTopics("25","w","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_22.pdf",[
 [1,3,4],[3,4],[4,6],[8],[10],[11]
]);


/* October/November 2025 Physics Paper 2 variant 23 — six structured questions; exact QP/MS covers checked. */
addChapterTopics("25","w","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_23.pdf",[
 [2,5],[1,3,4],[6,9],[7,8],[10],[11]
]);


/* February/March 2025 Physics Paper 3 variant 33 — two questions mapped to the existing practical-skills syllabus topics. */
addTopics("physics","p3","9702","25","m","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m25_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);


/* May/June 2025 Physics Paper 3 variant 31 — two practical questions mapped to P3 topics. */
addTopics("physics","p3","9702","25","s","31","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_31.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);


/* May/June 2025 Physics Paper 3 variant 32 — two practical questions mapped to P3 topics. */
addTopics("physics","p3","9702","25","s","32","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_32.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);


/* May/June 2025 Physics Paper 3 variant 33 — two practical questions mapped to P3 topics. */
addTopics("physics","p3","9702","25","s","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);


/* May/June 2025 Physics Paper 3 variant 34 — two practical questions mapped to P3 topics. */
addTopics("physics","p3","9702","25","s","34","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_34.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);


/* May/June 2025 Physics Paper 3 variant 35 — two practical questions mapped to P3 topics. */
addTopics("physics","p3","9702","25","s","35","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_35.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);


/* May/June 2025 Physics Paper 3 variant 37 — two practical questions mapped to P3 topics. */
addTopics("physics","p3","9702","25","s","37","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_37.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);


/* May/June 2025 Physics Paper 3 variant 38 — two practical questions mapped to P3 topics. */
addTopics("physics","p3","9702","25","s","38","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_38.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);


/* October/November 2025 Physics Paper 3 variant 31 — two practical questions mapped to P3 topics. */
addTopics("physics","p3","9702","25","w","31","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_31.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);


/* October/November 2025 Physics Paper 3 variant 33 — two practical questions mapped to P3 topics. */
addTopics("physics","p3","9702","25","w","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);


/* October/November 2025 Physics Paper 3 variant 34 — two practical questions mapped to P3 topics. */
addTopics("physics","p3","9702","25","w","34","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_34.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);



/* October/November 2025 Physics Paper 3 variant 35 — Q1 rod equilibrium and Q2 rolling bottle, mapped to the practical-skills syllabus. */
addTopics("physics","p3","9702","25","w","35","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_35.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

/* October/November 2025 Physics Paper 3 variant 37 — Q1 rod equilibrium and Q2 rolling bottle, mapped to the practical-skills syllabus. */
addTopics("physics","p3","9702","25","w","37","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_37.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

/* October/November 2025 Physics Paper 3 variant 36 — Q1 coupled oscillations and Q2 string tension, mapped to the practical-skills syllabus. */
addTopics("physics","p3","9702","25","w","36","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_36.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

/* October/November 2025 Physics Paper 3 variant 38 — Q1 coupled oscillations and Q2 string tension, mapped to the practical-skills syllabus. */
addTopics("physics","p3","9702","25","w","38","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_38.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

addTopics("cs","p1","9618","25","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s25_qp_11.pdf",[
 {question:1,topicIds:["9618-p1-3.2"]},
 {question:2,topicIds:["9618-p1-1.3","9618-p1-2.1"]},
 {question:3,topicIds:["9618-p1-1.1","9618-p1-1.2a"]},
 {question:4,topicIds:["9618-p1-3.1"]},
 {question:5,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:6,topicIds:["9618-p1-3.1","9618-p1-4.1","9618-p1-5.1"]},
 {question:7,topicIds:["9618-p1-6.1","9618-p1-6.2"]},
 {question:8,topicIds:["9618-p1-4.2","9618-p1-4.3"]}
]);

addTopics("cs","p1","9618","25","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_qp_11.pdf",[
 {question:1,topicIds:["9618-p1-1.1"]},
 {question:2,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:3,topicIds:["9618-p1-3.2"]},
 {question:4,topicIds:["9618-p1-4.3"]},
 {question:5,topicIds:["9618-p1-5.1","9618-p1-5.2"]},
 {question:6,topicIds:["9618-p1-3.1","9618-p1-4.1"]},
 {question:7,topicIds:["9618-p1-2.1"]},
 {question:8,topicIds:["9618-p1-6.1","9618-p1-7.1"]},
 {question:9,topicIds:["9618-p1-3.1"]},
 {question:10,topicIds:["9618-p1-3.1"]}
]);


addTopics("cs","p1","9618","25","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s25_qp_13.pdf",[
 {question:1,topicIds:["9618-p1-1.1","9618-p1-1.2a","9618-p1-1.2b"]},
 {question:2,topicIds:["9618-p1-3.1","9618-p1-4.1"]},
 {question:3,topicIds:["9618-p1-2.1","9618-p1-5.2","9618-p1-6.1","9618-p1-7.1"]},
 {question:4,topicIds:["9618-p1-3.2"]},
 {question:5,topicIds:["9618-p1-4.2","9618-p1-4.3"]},
 {question:6,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:7,topicIds:["9618-p1-1.1"]}
]);



addTopics("cs","p1","9618","25","w","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_qp_12.pdf",[
 {question:1,topicIds:["9618-p1-6.2"]},
 {question:2,topicIds:["9618-p1-7.1"]},
 {question:3,topicIds:["9618-p1-4.1","9618-p1-4.2"]},
 {question:4,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:5,topicIds:["9618-p1-2.1","9618-p1-6.1"]},
 {question:6,topicIds:["9618-p1-1.1","9618-p1-1.2a","9618-p1-1.2b","9618-p1-1.3","9618-p1-6.2"]},
 {question:7,topicIds:["9618-p1-1.1"]},
 {question:8,topicIds:["9618-p1-2.1","9618-p1-3.1","9618-p1-5.1"]},
 {question:9,topicIds:["9618-p1-3.2"]},
 {question:10,topicIds:["9618-p1-5.2","9618-p1-6.1","9618-p1-7.1"]},
 {question:11,topicIds:["9618-p1-3.1"]}
]);


addTopics("cs","p1","9618","25","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_qp_13.pdf",[
 {question:1,topicIds:["9618-p1-1.1","9618-p1-1.2b"]},
 {question:2,topicIds:["9618-p1-1.1","9618-p1-1.2a","9618-p1-1.2b"]},
 {question:3,topicIds:["9618-p1-3.2"]},
 {question:4,topicIds:["9618-p1-2.1","9618-p1-3.1"]},
 {question:5,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3","9618-p1-6.1"]},
 {question:6,topicIds:["9618-p1-4.1","9618-p1-4.2","9618-p1-4.3"]},
 {question:7,topicIds:["9618-p1-1.1","9618-p1-1.2a","9618-p1-6.1","9618-p1-6.2","9618-p1-7.1"]},
 {question:8,topicIds:["9618-p1-5.1","9618-p1-5.2","9618-p1-7.1"]}
]);


addTopics("cs","p2","9618","25","s","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s25_qp_22.pdf",[
 {question:1,topicIds:["9618-p2-12.1","9618-p2-12.3","9618-p2-10.1","9618-p2-10.2"]},
 {question:2,topicIds:["9618-p2-9.1","9618-p2-12.2","9618-p2-12.3"]},
 {question:3,topicIds:["9618-p2-9.2","9618-p2-11.2"]},
 {question:4,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.2"]},
 {question:5,topicIds:["9618-p2-9.2","9618-p2-10.3","9618-p2-11.2","9618-p2-11.3"]},
 {question:6,topicIds:["9618-p2-10.2","9618-p2-10.4","9618-p2-11.1"]},
 {question:7,topicIds:["9618-p2-9.2","9618-p2-10.1","9618-p2-10.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]}
]);


addTopics("cs","p2","9618","25","s","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s25_qp_23.pdf",[
 {question:1,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.3"]},
 {question:2,topicIds:["9618-p2-10.2","9618-p2-10.4"]},
 {question:3,topicIds:["9618-p2-9.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:4,topicIds:["9618-p2-9.2","9618-p2-10.3","9618-p2-11.2","9618-p2-12.3"]},
 {question:5,topicIds:["9618-p2-9.2","9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:6,topicIds:["9618-p2-9.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]},
 {question:7,topicIds:["9618-p2-9.2","9618-p2-10.1","9618-p2-10.3","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]}
]);


addTopics("cs","p2","9618","25","w","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_qp_21.pdf",[
 {question:1,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-12.3"]},
 {question:2,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.2"]},
 {question:3,topicIds:["9618-p2-10.1","9618-p2-10.2"]},
 {question:4,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-10.3","9618-p2-11.2"]},
 {question:5,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.2"]},
 {question:6,topicIds:["9618-p2-9.2","9618-p2-10.1","9618-p2-11.1","9618-p2-11.2"]},
 {question:7,topicIds:["9618-p2-9.1","9618-p2-9.2","9618-p2-11.3","9618-p2-12.2"]},
 {question:8,topicIds:["9618-p2-10.1","9618-p2-10.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]}
]);


addTopics("cs","p2","9618","25","w","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_qp_22.pdf",[
 {question:1,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:2,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.2"]},
 {question:3,topicIds:["9618-p2-9.2","9618-p2-10.1","9618-p2-10.3","9618-p2-11.2"]},
 {question:4,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.2"]},
 {question:5,topicIds:["9618-p2-12.1","9618-p2-12.3"]},
 {question:6,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:7,topicIds:["9618-p2-9.1","9618-p2-11.3","9618-p2-12.2"]},
 {question:8,topicIds:["9618-p2-10.1","9618-p2-10.2","9618-p2-10.3","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]}
]);


addTopics("cs","p2","9618","25","w","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_qp_23.pdf",[
 {question:1,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.3"]},
 {question:2,topicIds:["9618-p2-9.1","9618-p2-10.2","9618-p2-10.3","9618-p2-11.2"]},
 {question:3,topicIds:["9618-p2-10.2","9618-p2-10.4","9618-p2-11.1","9618-p2-11.3"]},
 {question:4,topicIds:["9618-p2-9.2","9618-p2-10.1","9618-p2-10.2","9618-p2-11.2"]},
 {question:5,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.2"]},
 {question:6,topicIds:["9618-p2-9.2","9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-12.3"]},
 {question:7,topicIds:["9618-p2-9.1","9618-p2-9.2","9618-p2-11.3","9618-p2-12.2"]},
 {question:8,topicIds:["9618-p2-10.1","9618-p2-10.2","9618-p2-10.3","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]}
]);


addTopics("cs","p1","9618","24","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_qp_11.pdf",[
 {question:1,topicIds:["9618-p1-3.2"]},
 {question:2,topicIds:["9618-p1-3.1","9618-p1-1.2b","9618-p1-2.1"]},
 {question:3,topicIds:["9618-p1-5.2"]},
 {question:4,topicIds:["9618-p1-4.1","9618-p1-4.2","9618-p1-4.3"]},
 {question:5,topicIds:["9618-p1-2.1","9618-p1-6.1","9618-p1-6.2","9618-p1-7.1"]},
 {question:6,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:7,topicIds:["9618-p1-1.1"]},
 {question:8,topicIds:["9618-p1-2.1"]}
]);
addTopics("cs","p1","9618","24","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_qp_13.pdf",[
 {question:1,topicIds:["9618-p1-1.1"]},
 {question:2,topicIds:["9618-p1-1.2a","9618-p1-1.3"]},
 {question:3,topicIds:["9618-p1-4.1","9618-p1-4.2","9618-p1-4.3"]},
 {question:4,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:5,topicIds:["9618-p1-2.1"]},
 {question:6,topicIds:["9618-p1-3.2"]},
 {question:7,topicIds:["9618-p1-3.1","9618-p1-5.1","9618-p1-6.1","9618-p1-6.2","9618-p1-7.1"]}
]);


addTopics("cs","p2","9618","24","s","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_qp_21.pdf",[
 {question:1,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.3"]},
 {question:2,topicIds:["9618-p2-9.2","9618-p2-10.1","9618-p2-11.2"]},
 {question:3,topicIds:["9618-p2-10.2","9618-p2-10.4"]},
 {question:4,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.1","9618-p2-11.2"]},
 {question:5,topicIds:["9618-p2-9.2","9618-p2-10.1","9618-p2-10.2","9618-p2-11.2","9618-p2-11.3"]},
 {question:6,topicIds:["9618-p2-9.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.3"]},
 {question:7,topicIds:["9618-p2-9.1","9618-p2-11.3","9618-p2-12.2"]},
 {question:8,topicIds:["9618-p2-10.3","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]}
]);
addTopics("cs","p2","9618","24","s","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_qp_23.pdf",[
 {question:1,topicIds:["9618-p2-11.1","9618-p2-11.3","9618-p2-12.2"]},
 {question:2,topicIds:["9618-p2-10.2","9618-p2-10.3","9618-p2-11.2"]},
 {question:3,topicIds:["9618-p2-9.2","9618-p2-10.1","9618-p2-10.2","9618-p2-11.2","9618-p2-11.3"]},
 {question:4,topicIds:["9618-p2-9.2","9618-p2-10.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:5,topicIds:["9618-p2-10.2","9618-p2-11.2","9618-p2-11.3"]},
 {question:6,topicIds:["9618-p2-10.3","9618-p2-11.1","9618-p2-11.3","9618-p2-12.2"]},
 {question:7,topicIds:["9618-p2-9.1","9618-p2-11.1","9618-p2-11.3","9618-p2-12.2"]},
 {question:8,topicIds:["9618-p2-10.2","9618-p2-10.3","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]}
]);


addTopics("cs","p1","9618","24","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_qp_11.pdf",[
 {question:1,topicIds:["9618-p1-1.1"]},
 {question:2,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:3,topicIds:["9618-p1-3.1","9618-p1-4.1"]},
 {question:4,topicIds:["9618-p1-1.3","9618-p1-5.1","9618-p1-5.2"]},
 {question:5,topicIds:["9618-p1-3.1","9618-p1-3.2"]},
 {question:6,topicIds:["9618-p1-7.1"]},
 {question:7,topicIds:["9618-p1-7.1"]},
 {question:8,topicIds:["9618-p1-4.1"]}
]);
addTopics("cs","p1","9618","24","w","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_qp_12.pdf",[
 {question:1,topicIds:["9618-p1-3.2"]},
 {question:2,topicIds:["9618-p1-3.1"]},
 {question:3,topicIds:["9618-p1-3.1","9618-p1-4.1","9618-p1-5.1"]},
 {question:4,topicIds:["9618-p1-5.1","9618-p1-5.2","9618-p1-6.1"]},
 {question:5,topicIds:["9618-p1-7.1"]},
 {question:6,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:7,topicIds:["9618-p1-1.2a","9618-p1-1.3"]},
 {question:8,topicIds:["9618-p1-4.1","9618-p1-4.2","9618-p1-4.3"]},
 {question:9,topicIds:["9618-p1-3.1","9618-p1-3.2"]}
]);
addTopics("cs","p1","9618","24","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_qp_13.pdf",[
 {question:1,topicIds:["9618-p1-3.2"]},
 {question:2,topicIds:["9618-p1-3.1"]},
 {question:3,topicIds:["9618-p1-3.1","9618-p1-3.2"]},
 {question:4,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3","9618-p1-6.2"]},
 {question:5,topicIds:["9618-p1-7.1"]},
 {question:6,topicIds:["9618-p1-1.1","9618-p1-1.2a","9618-p1-1.2b","9618-p1-1.3"]},
 {question:7,topicIds:["9618-p1-4.1","9618-p1-4.2","9618-p1-4.3"]},
 {question:8,topicIds:["9618-p1-1.1"]},
 {question:9,topicIds:["9618-p1-2.1"]}
]);


addTopics("cs","p2","9618","24","w","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_qp_21.pdf",[
 {question:1,topicIds:["9618-p2-11.1","9618-p2-11.2"]},
 {question:2,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:3,topicIds:["9618-p2-10.3","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:4,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:5,topicIds:["9618-p2-12.1","9618-p2-12.3"]},
 {question:6,topicIds:["9618-p2-9.2","9618-p2-10.1","9618-p2-10.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:7,topicIds:["9618-p2-9.1","9618-p2-11.3","9618-p2-12.2"]},
 {question:8,topicIds:["9618-p2-10.2","9618-p2-10.3","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]}
]);
addTopics("cs","p2","9618","24","w","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_qp_22.pdf",[
 {question:1,topicIds:["9618-p2-11.1","9618-p2-11.3","9618-p2-12.1","9618-p2-12.3"]},
 {question:2,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:3,topicIds:["9618-p2-10.2","9618-p2-10.4","9618-p2-11.3"]},
 {question:4,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:5,topicIds:["9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.3"]},
 {question:6,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.2","9618-p2-11.3"]},
 {question:7,topicIds:["9618-p2-9.1","9618-p2-10.1","9618-p2-11.3","9618-p2-12.1","9618-p2-12.2"]},
 {question:8,topicIds:["9618-p2-10.1","9618-p2-10.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]}
]);
addTopics("cs","p2","9618","24","w","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_qp_23.pdf",[
 {question:1,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.2"]},
 {question:2,topicIds:["9618-p2-9.2","9618-p2-11.1","9618-p2-11.2"]},
 {question:3,topicIds:["9618-p2-10.2","9618-p2-10.4"]},
 {question:4,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.2"]},
 {question:5,topicIds:["9618-p2-12.1","9618-p2-12.3","9618-p2-11.3"]},
 {question:6,topicIds:["9618-p2-9.2","9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:7,topicIds:["9618-p2-9.1","9618-p2-12.1","9618-p2-12.2"]},
 {question:8,topicIds:["9618-p2-10.1","9618-p2-10.2","9618-p2-10.3","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]}
]);


addTopics("cs","p1","9618","23","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_qp_11.pdf",[
 {question:1,topicIds:["9618-p1-1.2a","9618-p1-1.3"]},
 {question:2,topicIds:["9618-p1-6.2","9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:3,topicIds:["9618-p1-1.1","9618-p1-1.3","9618-p1-5.1"]},
 {question:4,topicIds:["9618-p1-2.1","9618-p1-3.1","9618-p1-7.1"]},
 {question:5,topicIds:["9618-p1-3.2"]},
 {question:6,topicIds:["9618-p1-4.1","9618-p1-5.1"]}
]);
addTopics("cs","p1","9618","23","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_qp_13.pdf",[
 {question:1,topicIds:["9618-p1-3.2"]},
 {question:2,topicIds:["9618-p1-2.1"]},
 {question:3,topicIds:["9618-p1-1.2b","9618-p1-3.1","9618-p1-7.1"]},
 {question:4,topicIds:["9618-p1-6.2","9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:5,topicIds:["9618-p1-5.2","9618-p1-7.1"]},
 {question:6,topicIds:["9618-p1-6.1","9618-p1-6.2"]},
 {question:7,topicIds:["9618-p1-1.1","9618-p1-4.1"]}
]);


addTopics("cs","p1","9618","23","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_qp_11.pdf",[
 {question:1,topicIds:["9618-p1-1.2a","9618-p1-1.3"]},
 {question:2,topicIds:["9618-p1-2.1"]},
 {question:3,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:4,topicIds:["9618-p1-3.2"]},
 {question:5,topicIds:["9618-p1-4.1"]},
 {question:6,topicIds:["9618-p1-5.1","9618-p1-5.2"]},
 {question:7,topicIds:["9618-p1-3.1"]},
 {question:8,topicIds:["9618-p1-4.1","9618-p1-4.2","9618-p1-4.3"]},
 // Q9 covers feedback in control systems and embedded systems.
 {question:9,topicIds:["9618-p1-3.1"]}
]);
addTopics("cs","p1","9618","23","w","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_qp_12.pdf",[
 {question:1,topicIds:["9618-p1-3.1","9618-p1-3.2"]},
 {question:2,topicIds:["9618-p1-6.1","9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:3,topicIds:["9618-p1-1.1"]},
 {question:4,topicIds:["9618-p1-3.2"]},
 {question:5,topicIds:["9618-p1-6.1","9618-p1-6.2"]},
 {question:6,topicIds:["9618-p1-1.2a","9618-p1-1.2b","9618-p1-1.3"]},
 {question:7,topicIds:["9618-p1-2.1"]},
 {question:8,topicIds:["9618-p1-3.1","9618-p1-5.1"]},
 {question:9,topicIds:["9618-p1-4.1","9618-p1-4.2","9618-p1-4.3"]}
]);
addTopics("cs","p1","9618","23","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_qp_13.pdf",[
 {question:1,topicIds:["9618-p1-1.2b"]},
 {question:2,topicIds:["9618-p1-1.2a"]},
 {question:3,topicIds:["9618-p1-2.1","9618-p1-6.1","9618-p1-6.2","9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:4,topicIds:["9618-p1-3.2"]},
 {question:5,topicIds:["9618-p1-1.3","9618-p1-5.1","9618-p1-5.2"]},
 {question:6,topicIds:["9618-p1-7.1"]},
 {question:7,topicIds:["9618-p1-3.1"]},
 {question:8,topicIds:["9618-p1-6.1","9618-p1-6.2"]},
 {question:9,topicIds:["9618-p1-4.1","9618-p1-5.1"]}
]);


addTopics("cs","p2","9618","23","w","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_qp_21.pdf",[
 {question:1,topicIds:["9618-p2-9.2","9618-p2-10.1","9618-p2-11.2"]},
 {question:2,topicIds:["9618-p2-9.1","9618-p2-9.2","9618-p2-11.2","9618-p2-12.2"]},
 {question:3,topicIds:["9618-p2-10.2","9618-p2-10.4"]},
 {question:4,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:5,topicIds:["9618-p2-9.2","9618-p2-10.1","9618-p2-11.2","9618-p2-12.3"]},
 {question:6,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:7,topicIds:["9618-p2-9.2","9618-p2-12.2"]},
 {question:8,topicIds:["9618-p2-10.3","9618-p2-11.1","9618-p2-11.3","9618-p2-12.2"]}
]);


addTopics("cs","p2","9618","23","w","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_qp_22.pdf",[
 {question:1,topicIds:["9618-p2-10.1","9618-p2-10.2","9618-p2-11.1"]},
 {question:2,topicIds:["9618-p2-9.2","9618-p2-11.2","9618-p2-12.2"]},
 {question:3,topicIds:["9618-p2-10.2","9618-p2-10.4"]},
 {question:4,topicIds:["9618-p2-9.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:5,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-12.3"]},
 {question:6,topicIds:["9618-p2-10.3","9618-p2-11.1","9618-p2-11.2"]},
 {question:7,topicIds:["9618-p2-11.1","9618-p2-12.1","9618-p2-12.2"]},
 {question:8,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]}
]);
addTopics("cs","p2","9618","23","w","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_qp_23.pdf",[
 {question:1,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-12.1"]},
 {question:2,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.2","9618-p2-12.2"]},
 {question:3,topicIds:["9618-p2-10.2","9618-p2-10.4"]},
 {question:4,topicIds:["9618-p2-9.2","9618-p2-11.1","9618-p2-11.2","9618-p2-12.3"]},
 {question:5,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.2"]},
 {question:6,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:7,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-12.2"]},
 {question:8,topicIds:["9618-p2-10.1","9618-p2-10.3","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]}
]);


addTopics("cs","p2","9618","23","s","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_qp_21.pdf",[
 {question:1,topicIds:["9618-p2-11.1","9618-p2-11.2","9618-p2-12.3"]},
 {question:2,topicIds:["9618-p2-9.2","9618-p2-10.1","9618-p2-11.2"]},
 {question:3,topicIds:["9618-p2-10.1","9618-p2-10.2","9618-p2-9.2","9618-p2-11.2"]},
 {question:4,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.3"]},
 {question:5,topicIds:["9618-p2-12.1","9618-p2-12.3"]},
 {question:6,topicIds:["9618-p2-10.2","9618-p2-11.2","9618-p2-11.3"]},
 {question:7,topicIds:["9618-p2-10.3","9618-p2-11.1","9618-p2-11.3","9618-p2-12.2"]},
 {question:8,topicIds:["9618-p2-10.1","9618-p2-10.3","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.3"]}
]);
addTopics("cs","p2","9618","23","s","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_qp_22.pdf",[
 {question:1,topicIds:["9618-p2-10.1","9618-p2-11.1"]},
 {question:2,topicIds:["9618-p2-9.2","9618-p2-10.1","9618-p2-10.2","9618-p2-11.2"]},
 {question:3,topicIds:["9618-p2-10.2","9618-p2-10.3","9618-p2-10.4","9618-p2-11.2","9618-p2-11.3"]},
 {question:4,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:5,topicIds:["9618-p2-11.1","9618-p2-12.3"]},
 {question:6,topicIds:["9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:7,topicIds:["9618-p2-9.1","9618-p2-11.2","9618-p2-12.2"]},
 {question:8,topicIds:["9618-p2-10.1","9618-p2-10.3","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]}
]);
addTopics("cs","p2","9618","23","s","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_qp_23.pdf",[
 {question:1,topicIds:["9618-p2-10.2","9618-p2-10.3","9618-p2-11.1"]},
 {question:2,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-12.3"]},
 {question:3,topicIds:["9618-p2-10.3","9618-p2-10.4","9618-p2-11.1","9618-p2-11.2"]},
 {question:4,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:5,topicIds:["9618-p2-12.1","9618-p2-12.3"]},
 {question:6,topicIds:["9618-p2-9.2","9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]},
 {question:7,topicIds:["9618-p2-9.1","9618-p2-11.1","9618-p2-11.3","9618-p2-12.2"]},
 {question:8,topicIds:["9618-p2-10.1","9618-p2-10.3","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]}
]);


addTopics("cs","p1","9618","22","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_qp_11.pdf",[
 {question:1,topicIds:["9618-p1-1.1","9618-p1-1.2b"]},
 {question:2,topicIds:["9618-p1-6.1"]},
 {question:3,topicIds:["9618-p1-3.2"]},
 {question:4,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:5,topicIds:["9618-p1-4.1"]},
 {question:6,topicIds:["9618-p1-4.2","9618-p1-4.3","9618-p1-5.2"]},
 {question:7,topicIds:["9618-p1-1.3","9618-p1-3.1","9618-p1-4.1","9618-p1-5.1"]},
 {question:8,topicIds:["9618-p1-2.1"]},
 {question:9,topicIds:["9618-p1-3.1","9618-p1-5.1"]}
]);
addTopics("cs","p1","9618","22","w","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_qp_12.pdf",[
 {question:1,topicIds:["9618-p1-5.1","9618-p1-5.2"]},
 {question:2,topicIds:["9618-p1-1.1"]},
 {question:3,topicIds:["9618-p1-3.1","9618-p1-3.2"]},
 {question:4,topicIds:["9618-p1-6.2"]},
 {question:5,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:6,topicIds:["9618-p1-1.2b","9618-p1-6.1"]},
 {question:7,topicIds:["9618-p1-4.1","9618-p1-4.2","9618-p1-4.3"]},
 {question:8,topicIds:["9618-p1-1.2a","9618-p1-1.3"]},
 {question:9,topicIds:["9618-p1-6.1","9618-p1-7.1"]},
 {question:10,topicIds:["9618-p1-2.1"]}
]);
addTopics("cs","p1","9618","22","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_qp_13.pdf",[
 {question:1,topicIds:["9618-p1-1.2b","9618-p1-3.1"]},
 {question:2,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:3,topicIds:["9618-p1-5.1"]},
 {question:4,topicIds:["9618-p1-4.1"]},
 {question:5,topicIds:["9618-p1-3.2"]},
 {question:6,topicIds:["9618-p1-4.2","9618-p1-4.3"]},
 {question:7,topicIds:["9618-p1-2.1"]},
 {question:8,topicIds:["9618-p1-7.1"]},
 {question:9,topicIds:["9618-p1-1.1"]},
 {question:10,topicIds:["9618-p1-3.1"]}
]);


addTopics("cs","p2","9618","22","w","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_qp_21.pdf",[
 {question:1,topicIds:["9618-p2-10.2","9618-p2-11.1","9618-p2-11.2","9618-p2-12.2"]},
 {question:2,topicIds:["9618-p2-9.1","9618-p2-10.1","9618-p2-12.2"]},
 {question:3,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.2"]},
 {question:4,topicIds:["9618-p2-10.4"]},
 {question:5,topicIds:["9618-p2-10.2","9618-p2-11.2","9618-p2-11.3"]},
 {question:6,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.3"]},
 {question:7,topicIds:["9618-p2-9.2","9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:8,topicIds:["9618-p2-10.3","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.3"]}
]);
addTopics("cs","p2","9618","22","w","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_qp_22.pdf",[
 {question:1,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.3","9618-p2-12.3"]},
 {question:2,topicIds:["9618-p2-10.3","9618-p2-11.2","9618-p2-12.2"]},
 {question:3,topicIds:["9618-p2-10.2","9618-p2-10.4"]},
 {question:4,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.2","9618-p2-11.3"]},
 {question:5,topicIds:["9618-p2-9.2","9618-p2-11.2"]},
 {question:6,topicIds:["9618-p2-9.2","9618-p2-11.1","9618-p2-11.2","9618-p2-12.3"]},
 {question:7,topicIds:["9618-p2-10.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:8,topicIds:["9618-p2-10.1","9618-p2-10.2","9618-p2-11.1"]}
]);
addTopics("cs","p2","9618","22","w","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_qp_23.pdf",[
 {question:1,topicIds:["9618-p2-10.1","9618-p2-12.1","9618-p2-12.3"]},
 {question:2,topicIds:["9618-p2-9.1","9618-p2-11.1","9618-p2-12.2"]},
 {question:3,topicIds:["9618-p2-9.2","9618-p2-11.2","9618-p2-11.3"]},
 {question:4,topicIds:["9618-p2-10.2","9618-p2-10.4"]},
 {question:5,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.3","9618-p2-12.2"]},
 {question:6,topicIds:["9618-p2-11.1","9618-p2-11.2","9618-p2-12.3"]},
 {question:7,topicIds:["9618-p2-10.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]}
]);


// 2022 May/June — current 9618 AS session. QP/MS and Paper 2 inserts verified.
addTopics("cs","p1","9618","22","s","11","https://files.askzbot.com/papers/cie/9618/2022-jun/qp-11.pdf",[
 {question:1,topicIds:["9618-p1-1.1"]},
 {question:2,topicIds:["9618-p1-3.1","9618-p1-3.2"]},
 {question:3,topicIds:["9618-p1-6.1"]},
 {question:4,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:5,topicIds:["9618-p1-5.2","9618-p1-7.1"]},
 {question:6,topicIds:["9618-p1-4.1","9618-p1-4.2","9618-p1-4.3"]}
]);
addTopics("cs","p1","9618","22","s","12","https://files.askzbot.com/papers/cie/9618/2022-jun/qp-12.pdf",[
 {question:1,topicIds:["9618-p1-1.2a","9618-p1-1.3"]},
 {question:2,topicIds:["9618-p1-3.1"]},
 {question:3,topicIds:["9618-p1-1.1","9618-p1-4.3"]},
 {question:4,topicIds:["9618-p1-6.1"]},
 {question:5,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:6,topicIds:["9618-p1-5.2"]},
 {question:7,topicIds:["9618-p1-3.2"]},
 {question:8,topicIds:["9618-p1-3.1"]},
 {question:9,topicIds:["9618-p1-2.1"]}
]);
addTopics("cs","p1","9618","22","s","13","https://files.askzbot.com/papers/cie/9618/2022-jun/qp-13.pdf",[
 {question:1,topicIds:["9618-p1-1.1","9618-p1-1.3"]},
 {question:2,topicIds:["9618-p1-4.1"]},
 {question:3,topicIds:["9618-p1-4.1","9618-p1-4.2","9618-p1-4.3"]},
 {question:4,topicIds:["9618-p1-5.1"]},
 {question:5,topicIds:["9618-p1-6.1","9618-p1-6.2"]},
 {question:6,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:7,topicIds:["9618-p1-3.2"]},
 {question:8,topicIds:["9618-p1-2.1"]}
]);
addTopics("cs","p2","9618","22","s","21","https://files.askzbot.com/papers/cie/9618/2022-jun/qp-21.pdf",[
 {question:1,topicIds:["9618-p2-9.1","9618-p2-9.2","9618-p2-10.1","9618-p2-11.1","9618-p2-11.2"]},
 {question:2,topicIds:["9618-p2-9.2","9618-p2-12.2"]},
 {question:3,topicIds:["9618-p2-12.2"]},
 {question:4,topicIds:["9618-p2-10.4"]},
 {question:5,topicIds:["9618-p2-10.3","9618-p2-9.2"]},
 {question:6,topicIds:["9618-p2-11.2"]},
 {question:7,topicIds:["9618-p2-11.1","9618-p2-11.2"]},
 {question:8,topicIds:["9618-p2-10.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]}
]);
addTopics("cs","p2","9618","22","s","22","https://files.askzbot.com/papers/cie/9618/2022-jun/qp-22.pdf",[
 {question:1,topicIds:["9618-p2-11.1","9618-p2-11.2","9618-p2-12.1","9618-p2-12.3"]},
 {question:2,topicIds:["9618-p2-9.2"]},
 {question:3,topicIds:["9618-p2-12.2"]},
 {question:4,topicIds:["9618-p2-10.3","9618-p2-11.1"]},
 {question:5,topicIds:["9618-p2-11.2"]},
 {question:6,topicIds:["9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:7,topicIds:["9618-p2-11.1","9618-p2-11.2","9618-p2-12.3"]},
 {question:8,topicIds:["9618-p2-10.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]}
]);
addTopics("cs","p2","9618","22","s","23","https://files.askzbot.com/papers/cie/9618/2022-jun/qp-23.pdf",[
 {question:1,topicIds:["9618-p2-11.1","9618-p2-11.2"]},
 {question:2,topicIds:["9618-p2-12.3"]},
 {question:3,topicIds:["9618-p2-12.2"]},
 {question:4,topicIds:["9618-p2-12.3"]},
 {question:5,topicIds:["9618-p2-10.1","9618-p2-10.2","9618-p2-11.1"]},
 {question:6,topicIds:["9618-p2-11.2"]},
 {question:7,topicIds:["9618-p2-10.2","9618-p2-10.3","9618-p2-11.2"]},
 {question:8,topicIds:["9618-p2-12.1"]},
 {question:9,topicIds:["9618-p2-10.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]}
]);

addTopics("cs","p1","9618","21","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_qp_11.pdf",[
 {question:1,topicIds:["9618-p1-1.1","9618-p1-1.2a","9618-p1-1.3","9618-p1-7.1"]},
 {question:2,topicIds:["9618-p1-5.1"]},
 {question:3,topicIds:["9618-p1-4.1","9618-p1-4.2","9618-p1-4.3"]},
 {question:4,topicIds:["9618-p1-2.1"]},
 {question:5,topicIds:["9618-p1-3.1","9618-p1-4.2"]},
 {question:6,topicIds:["9618-p1-6.2"]},
 {question:7,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:8,topicIds:["9618-p1-3.2"]}
]);
addTopics("cs","p1","9618","21","s","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_qp_12.pdf",[
 {question:1,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:2,topicIds:["9618-p1-7.1"]},
 {question:3,topicIds:["9618-p1-3.2"]},
 {question:4,topicIds:["9618-p1-4.1","9618-p1-4.2","9618-p1-4.3"]},
 {question:5,topicIds:["9618-p1-2.1","9618-p1-4.1"]},
 {question:6,topicIds:["9618-p1-1.1"]},
 {question:7,topicIds:["9618-p1-5.1","9618-p1-5.2"]},
 {question:8,topicIds:["9618-p1-6.1","9618-p1-6.2"]}
]);
addTopics("cs","p1","9618","21","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_qp_13.pdf",[
 {question:1,topicIds:["9618-p1-1.1","9618-p1-1.2a","9618-p1-1.3","9618-p1-7.1"]},
 {question:2,topicIds:["9618-p1-5.1"]},
 {question:3,topicIds:["9618-p1-4.1","9618-p1-4.2","9618-p1-4.3"]},
 {question:4,topicIds:["9618-p1-2.1"]},
 {question:5,topicIds:["9618-p1-3.1","9618-p1-4.2"]},
 {question:6,topicIds:["9618-p1-6.2"]},
 {question:7,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:8,topicIds:["9618-p1-3.2"]}
]);


addTopics("cs","p1","9618","21","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_qp_11.pdf",[
 {question:1,topicIds:["9618-p1-1.1"]},
 {question:2,topicIds:["9618-p1-6.1","9618-p1-6.2"]},
 {question:3,topicIds:["9618-p1-3.2"]},
 {question:4,topicIds:["9618-p1-7.1","9618-p1-5.1","9618-p1-5.2"]},
 {question:5,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:6,topicIds:["9618-p1-4.1","9618-p1-4.2","9618-p1-4.3"]},
 {question:7,topicIds:["9618-p1-1.2b","9618-p1-1.3"]},
 {question:8,topicIds:["9618-p1-2.1"]}
]);
addTopics("cs","p1","9618","21","w","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_qp_12.pdf",[
 {question:1,topicIds:["9618-p1-6.1","9618-p1-6.2"]},
 {question:2,topicIds:["9618-p1-3.2"]},
 {question:3,topicIds:["9618-p1-1.2b","9618-p1-2.1"]},
 {question:4,topicIds:["9618-p1-1.1"]},
 {question:5,topicIds:["9618-p1-1.2a","9618-p1-1.3"]},
 {question:6,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:7,topicIds:["9618-p1-5.1"]},
 {question:8,topicIds:["9618-p1-4.1","9618-p1-4.2","9618-p1-4.3"]}
]);
addTopics("cs","p1","9618","21","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_qp_13.pdf",[
 {question:1,topicIds:["9618-p1-1.1"]},
 {question:2,topicIds:["9618-p1-6.1","9618-p1-6.2"]},
 {question:3,topicIds:["9618-p1-3.2"]},
 {question:4,topicIds:["9618-p1-7.1","9618-p1-5.1","9618-p1-5.2"]},
 {question:5,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:6,topicIds:["9618-p1-4.1","9618-p1-4.2","9618-p1-4.3"]},
 {question:7,topicIds:["9618-p1-1.2b","9618-p1-1.3"]},
 {question:8,topicIds:["9618-p1-2.1"]}
]);


addTopics("cs","p2","9618","21","s","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_qp_21.pdf",[
 {question:1,topicIds:["9618-p2-10.1","9618-p2-10.2","9618-p2-11.1","9618-p2-11.2"]},
 {question:2,topicIds:["9618-p2-9.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]},
 {question:3,topicIds:["9618-p2-10.3","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:4,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:5,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.2","9618-p2-11.3"]},
 {question:6,topicIds:["9618-p2-10.4"]},
 {question:7,topicIds:["9618-p2-10.1","9618-p2-10.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]}
]);
addTopics("cs","p2","9618","21","s","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_qp_22.pdf",[
 {question:1,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.2"]},
 {question:2,topicIds:["9618-p2-9.1","9618-p2-10.1","9618-p2-10.3","9618-p2-11.2","9618-p2-12.2"]},
 {question:3,topicIds:["9618-p2-10.4"]},
 {question:4,topicIds:["9618-p2-9.2","9618-p2-11.2","9618-p2-11.3"]},
 {question:5,topicIds:["9618-p2-10.1","9618-p2-10.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:6,topicIds:["9618-p2-10.1","9618-p2-10.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:7,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-12.3"]},
 {question:8,topicIds:["9618-p2-10.1","9618-p2-10.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]}
]);
addTopics("cs","p2","9618","21","s","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_qp_23.pdf",[
 {question:1,topicIds:["9618-p2-10.1","9618-p2-10.2","9618-p2-11.1","9618-p2-11.2"]},
 {question:2,topicIds:["9618-p2-9.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]},
 {question:3,topicIds:["9618-p2-10.3","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:4,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:5,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.2","9618-p2-11.3"]},
 {question:6,topicIds:["9618-p2-10.4"]},
 {question:7,topicIds:["9618-p2-10.1","9618-p2-10.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]}
]);


addTopics("cs","p2","9618","21","w","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_qp_21.pdf",[
 {question:1,topicIds:["9618-p2-9.1","9618-p2-10.1","9618-p2-11.1","9618-p2-12.2"]},
 {question:2,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.2","9618-p2-11.3"]},
 {question:3,topicIds:["9618-p2-10.2","9618-p2-10.4","9618-p2-11.2"]},
 {question:4,topicIds:["9618-p2-10.1","9618-p2-11.2","9618-p2-12.2","9618-p2-12.3"]},
 {question:5,topicIds:["9618-p2-10.1","9618-p2-10.3","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]},
 {question:6,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]}
]);
addTopics("cs","p2","9618","21","w","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_qp_22.pdf",[
 {question:1,topicIds:["9618-p2-9.1","9618-p2-10.2","9618-p2-11.1","9618-p2-11.2"]},
 {question:2,topicIds:["9618-p2-9.2","9618-p2-11.2","9618-p2-11.3","9618-p2-12.1","9618-p2-12.2"]},
 {question:3,topicIds:["9618-p2-10.1","9618-p2-10.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]},
 {question:4,topicIds:["9618-p2-10.1","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:5,topicIds:["9618-p2-10.1","9618-p2-10.3","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:6,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]}
]);
addTopics("cs","p2","9618","21","w","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_qp_23.pdf",[
 {question:1,topicIds:["9618-p2-9.1","9618-p2-10.1","9618-p2-11.1","9618-p2-12.2"]},
 {question:2,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.2","9618-p2-11.3"]},
 {question:3,topicIds:["9618-p2-10.2","9618-p2-10.4","9618-p2-11.2"]},
 {question:4,topicIds:["9618-p2-10.1","9618-p2-11.2","9618-p2-12.2","9618-p2-12.3"]},
 {question:5,topicIds:["9618-p2-10.1","9618-p2-10.3","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]},
 {question:6,topicIds:["9618-p2-9.2","9618-p2-10.2","9618-p2-11.1","9618-p2-11.2","9618-p2-11.3","9618-p2-12.2"]}
]);


addTopics("cs","p1","9608","20","w","11","https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_11.pdf",[
 {question:1,topicIds:["9608-p1-1.5.4"]},
 {question:2,topicIds:["9608-p1-1.6.1","9608-p1-1.6.2","9608-p1-1.8.1","9608-p1-1.8.2","9608-p1-1.8.3"]},
 {question:3,topicIds:["9608-p1-1.7.1","9608-p1-1.7.2"]},
 {question:4,topicIds:["9608-p1-1.4.3","9608-p1-1.4.4"]},
 {question:5,topicIds:["9608-p1-1.1.2","9608-p1-1.1.4","9608-p1-1.2.1"]},
 {question:6,topicIds:["9608-p1-1.1.1"]},
 {question:7,topicIds:["9608-p1-1.1.3"]},
 {question:8,topicIds:["9608-p1-1.2.1","9608-p1-1.2.2"]}
]);
addTopics("cs","p1","9608","20","w","12","https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_12.pdf",[
 {question:1,topicIds:["9608-p1-1.1.1"]},
 {question:2,topicIds:["9608-p1-1.1.5"]},
 {question:3,topicIds:["9608-p1-1.4.1","9608-p1-1.4.2","9608-p1-1.4.3","9608-p1-1.4.4"]},
 {question:4,topicIds:["9608-p1-1.3.3"]},
 {question:5,topicIds:["9608-p1-1.6.1","9608-p1-1.6.2","9608-p1-1.8.1","9608-p1-1.8.2","9608-p1-1.8.3"]},
 {question:6,topicIds:["9608-p1-1.7.1"]},
 {question:7,topicIds:["9608-p1-1.2.1","9608-p1-1.2.2"]}
]);
addTopics("cs","p1","9608","20","w","13","https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_13.pdf",[
 {question:1,topicIds:["9608-p1-1.5.2"]},
 {question:2,topicIds:["9608-p1-1.1.2","9608-p1-1.1.4"]},
 {question:3,topicIds:["9608-p1-1.5.4"]},
 {question:4,topicIds:["9608-p1-1.2.1","9608-p1-1.2.2","9608-p1-1.6.2"]},
 {question:5,topicIds:["9608-p1-1.1.1","9608-p1-1.4.1","9608-p1-1.4.2","9608-p1-1.4.3","9608-p1-1.4.4"]},
 {question:6,topicIds:["9608-p1-1.7.1","9608-p1-1.7.2"]},
 {question:7,topicIds:["9608-p1-1.1.2","9608-p1-1.1.5"]}
]);


addTopics("cs","p2","9608","20","w","21","https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_21.pdf",[
 {question:1,topicIds:["9608-p2-2.1.3","9608-p2-2.1.4","9608-p2-2.3.1","9608-p2-2.3.2","9608-p2-2.3.5"]},
 {question:2,topicIds:["9608-p2-2.3.1","9608-p2-2.3.3","9608-p2-2.3.4","9608-p2-2.3.5","9608-p2-2.3.6"]},
 {question:3,topicIds:["9608-p2-2.2.3","9608-p2-2.3.6","9608-p2-2.4.1","9608-p2-2.4.2","9608-p2-2.4.3"]},
 {question:4,topicIds:["9608-p2-2.3.1","9608-p2-2.3.5","9608-p2-2.4.2","9608-p2-2.4.3"]},
 {question:5,topicIds:["9608-p2-2.2.2","9608-p2-2.3.1","9608-p2-2.3.3","9608-p2-2.3.4","9608-p2-2.3.5","9608-p2-2.3.6","9608-p2-2.4.1"]}
]);
addTopics("cs","p2","9608","20","w","22","https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_22.pdf",[
 {question:1,topicIds:["9608-p2-2.1.1","9608-p2-2.2.1","9608-p2-2.2.2","9608-p2-2.2.3","9608-p2-2.3.1","9608-p2-2.3.5","9608-p2-2.4.2"]},
 {question:2,topicIds:["9608-p2-2.1.1","9608-p2-2.3.1","9608-p2-2.3.5","9608-p2-2.3.6","9608-p2-2.4.1","9608-p2-2.4.2"]},
 {question:3,topicIds:["9608-p2-2.1.1","9608-p2-2.3.3","9608-p2-2.3.4"]},
 {question:4,topicIds:["9608-p2-2.3.1","9608-p2-2.3.5","9608-p2-2.4.2","9608-p2-2.4.3"]},
 {question:5,topicIds:["9608-p2-2.2.2","9608-p2-2.2.3","9608-p2-2.3.1","9608-p2-2.3.3","9608-p2-2.3.4","9608-p2-2.3.6","9608-p2-2.4.1"]}
]);
addTopics("cs","p2","9608","20","w","23","https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_23.pdf",[
 {question:1,topicIds:["9608-p2-2.1.1","9608-p2-2.2.1","9608-p2-2.3.2","9608-p2-2.4.2","9608-p2-2.4.3"]},
 {question:2,topicIds:["9608-p2-2.1.1","9608-p2-2.2.2","9608-p2-2.3.3","9608-p2-2.3.4","9608-p2-2.4.1"]},
 {question:3,topicIds:["9608-p2-2.1.1","9608-p2-2.1.3","9608-p2-2.1.4","9608-p2-2.2.2","9608-p2-2.3.6","9608-p2-2.4.1"]},
 {question:4,topicIds:["9608-p2-2.3.1","9608-p2-2.3.6"]},
 {question:5,topicIds:["9608-p2-2.2.2","9608-p2-2.3.1","9608-p2-2.3.3","9608-p2-2.3.4","9608-p2-2.3.5","9608-p2-2.3.6","9608-p2-2.4.1"]}
]);

// 2023 October/November Physics Paper 1 variant 11 — 40 MCQs.
// Topic assignments checked question-by-question against the printed QP and syllabus.
addChapterTopics("23","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_11.pdf",[
 [1],[1],[1],[1],[2],[2],[3],[3],[3],[3],
 [4],[4],[4],[4],[5],[5],[5],[6],[6],[7],
 [7],[7],[7],[7],[8],[8],[8],[8],[8],[9],
 [10],[9],[9],[10],[10],[10],[10],[11],[11],[11]
]);

// 2023 October/November Physics Paper 1 variant 13 — 40 MCQs.
// Independently classified question-by-question from the printed /13 QP;
// do not reuse the /11 sequence because the variant has a different order.
addChapterTopics("23","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_13.pdf",[
 [1],[1],[1],[1],[2],[2],[3],[3],[3],[3],
 [4],[4],[4],[4],[5],[5],[5],[6],[6],[7],
 [7],[7],[7],[7],[8],[8],[8],[8],[8],[9],
 [9],[9],[9],[10],[10],[10],[10],[11],[11],[11]
]);

// 2023 May/June Physics Paper 1 — all three variants, mapped independently.
// Chapter classifications cross-check the printed QPs against the per-question
// topic inventories; only chapter IDs and question references are stored.
addChapterTopics("23","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_11.pdf",[
 [1],[1],[1],[1],[2],[2],[3],[3],[3],[3],
 [4],[4],[4],[4],[4],[5],[5],[6],[6],[7],
 [7],[7],[7],[7],[8],[8],[8],[8],[8],[9],
 [9],[9],[9],[10],[10],[10],[10],[11],[11],[11]
]);
addChapterTopics("23","s","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_12.pdf",[
 [4],[1],[1],[1],[2],[2],[3],[3],[3],[3],
 [4],[4],[4],[4],[5],[5],[5],[6],[6],[7],
 [7],[7],[7],[7],[8],[8],[8],[8],[8],[9],
 [9],[9],[9],[9],[10],[10],[10],[11],[11],[11]
]);
addChapterTopics("23","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_13.pdf",[
 [1],[1],[1],[1],[2],[2],[3],[3],[3],[3],
 [4],[4],[4],[4],[5],[5],[5],[6],[6],[7],
 [7],[7],[7],[7],[8],[8],[8],[8],[8],[9],
 [9],[9],[9],[10],[10],[10],[10],[11],[11],[11]
]);

// 2023 Physics Paper 3 practical papers — all available components in the catalogue.
// Each QP's two practical tasks are tagged against the practical-skill syllabus,
// using the printed experiment and analysis structure rather than chapter IDs.
addTopics("physics","p3","9702","23","m","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m23_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","23","s","31","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_31.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","23","s","32","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_32.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","23","s","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","23","s","34","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_34.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","23","s","35","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_35.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","23","w","31","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_31.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","23","w","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","23","w","34","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_34.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","23","w","35","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_35.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","23","w","36","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_36.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2022 Physics Paper 1 — May/June and October/November, all three variants.
// Each sequence was independently classified from its printed QP; Paperstreak
// question-topic inventories were used as a secondary cross-check only.
addChapterTopics("22","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s22_qp_11.pdf",[
 [1],[1],[1],[1],[2],[2],[3],[3],[3],[3],[4],[4],[4],[4],[4],[5],[5],[5],[6],[6],[7],[7],[8],[7],[7],[8],[8],[8],[8],[8],[9],[9],[9],[9],[10],[10],[10],[11],[11],[11]
]);
addChapterTopics("22","s","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s22_qp_12.pdf",[
 [1],[1],[1],[2],[2],[2],[3],[3],[3],[3],[4],[4],[4],[4],[4],[5],[5],[5],[6],[6],[7],[7],[7],[7],[7],[7],[8],[8],[8],[8],[9],[9],[9],[9],[10],[10],[10],[11],[11],[11]
]);
addChapterTopics("22","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s22_qp_13.pdf",[
 [1],[1],[1],[1],[1],[2],[2],[3],[3],[2],[3],[4],[4],[4],[4],[5],[5],[5],[5],[6],[6],[7],[7],[7],[7],[7],[8],[8],[8],[8],[8],[9],[9],[9],[9],[10],[10],[10],[11],[11]
]);
addChapterTopics("22","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w22_qp_11.pdf",[
 [1],[1],[1],[1],[2],[2],[3],[3],[3],[3],[4],[4],[4],[4],[4],[5],[5],[5],[6],[6],[7],[7],[7],[7],[7],[8],[8],[8],[8],[8],[9],[9],[9],[9],[10],[10],[10],[11],[11],[11]
]);
addChapterTopics("22","w","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w22_qp_12.pdf",[
 [1],[1],[1],[1],[2],[2],[2],[3],[3],[3],[3],[4],[4],[4],[4],[4],[5],[5],[5],[6],[6],[7],[7],[7],[7],[8],[8],[8],[8],[8],[9],[10],[9],[9],[10],[10],[10],[11],[11],[11]
]);
addChapterTopics("22","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w22_qp_13.pdf",[
 [1],[1],[1],[1],[2],[2],[3],[3],[3],[3],[4],[4],[4],[4],[4],[5],[5],[5],[6],[6],[7],[7],[7],[7],[8],[8],[8],[8],[8],[9],[10],[9],[9],[10],[10],[10],[10],[11],[11],[11]
]);

// 2022 Physics Paper 3 practical papers — all available components in the catalogue.
// Each paper's two tasks are tagged against the practical-skill syllabus,
// based on the printed experimental/analysis structure, not theory chapters.
addTopics("physics","p3","9702","22","m","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m22_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","22","s","31","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s22_qp_31.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","22","s","32","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s22_qp_32.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","22","s","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s22_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","22","s","34","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s22_qp_34.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","22","s","35","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s22_qp_35.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","22","w","31","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w22_qp_31.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","22","w","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w22_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","22","w","34","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w22_qp_34.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","22","w","35","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w22_qp_35.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","22","w","36","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w22_qp_36.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2022 Physics Paper 2 — all seven catalogue components.
// Chapter sets were assigned from the printed QPs; Paperstreak question-topic
// inventories served as a secondary cross-check, not the sole source.
addChapterTopics("22","m","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m22_qp_22.pdf",[
 [1,3,4],[2],[3,4],[5,6],[7,8],[9,10],[11]
]);
addChapterTopics("22","s","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s22_qp_21.pdf",[
 [2,3],[4],[4,5],[6],[7,8],[9,10],[11]
]);
addChapterTopics("22","s","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s22_qp_22.pdf",[
 [1],[4],[2],[3],[8],[9,10],[11]
]);
addChapterTopics("22","s","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s22_qp_23.pdf",[
 [1],[2,5],[2,3],[5,9],[7],[9,10],[11]
]);
addChapterTopics("22","w","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w22_qp_21.pdf",[
 [1],[2,5,6],[4,5],[7],[9,10],[11]
]);
addChapterTopics("22","w","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w22_qp_22.pdf",[
 [1],[2,3,4],[4],[5,6],[8],[9,10],[11]
]);
addChapterTopics("22","w","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w22_qp_23.pdf",[
 [1],[2,3],[4],[7],[9,10],[11]
]);

// 2022 Mathematics AS Pure 1 and Mechanics 1 — all available catalogue components.
// Per-question topic IDs are assigned from printed papers, cross-checked against
// the question-topic inventories; only references and syllabus metadata are stored.
addTopics("maths","p1","9709","22","m","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m22_qp_12.pdf",[
  {question:1,topicIds:["9709-p1-1.8"]},
 {question:2,topicIds:["9709-p1-1.1"]},
 {question:3,topicIds:["9709-p1-1.6"]},
 {question:4,topicIds:["9709-p1-1.6"]},
 {question:5,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:6,topicIds:["9709-p1-1.3"]},
 {question:7,topicIds:["9709-p1-1.5"]},
 {question:8,topicIds:["9709-p1-1.3","9709-p1-1.8"]},
 {question:9,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:10,topicIds:["9709-p1-1.4"]},
 {question:11,topicIds:["9709-p1-1.7"]}
]);
addTopics("maths","p1","9709","22","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s22_qp_11.pdf",[
  {question:1,topicIds:["9709-p1-1.1"]},
 {question:2,topicIds:["9709-p1-1.6"]},
 {question:3,topicIds:["9709-p1-1.6","9709-p1-1.1"]},
 {question:4,topicIds:["9709-p1-1.5"]},
 {question:5,topicIds:["9709-p1-1.4"]},
 {question:6,topicIds:["9709-p1-1.2"]},
 {question:7,topicIds:["9709-p1-1.3","9709-p1-1.8"]},
 {question:8,topicIds:["9709-p1-1.2","9709-p1-1.5"]},
 {question:9,topicIds:["9709-p1-1.3"]},
 {question:10,topicIds:["9709-p1-1.7","9709-p1-1.8"]}
]);
addTopics("maths","p1","9709","22","s","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s22_qp_12.pdf",[
  {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.6"]},
 {question:3,topicIds:["9709-p1-1.8"]},
 {question:4,topicIds:["9709-p1-1.6"]},
 {question:5,topicIds:["9709-p1-1.1","9709-p1-1.3"]},
 {question:6,topicIds:["9709-p1-1.8"]},
 {question:7,topicIds:["9709-p1-1.4"]},
 {question:8,topicIds:["9709-p1-1.3"]},
 {question:9,topicIds:["9709-p1-1.7"]},
 {question:10,topicIds:["9709-p1-1.2","9709-p1-1.7"]},
 {question:11,topicIds:["9709-p1-1.1","9709-p1-1.5"]}
]);
addTopics("maths","p1","9709","22","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s22_qp_13.pdf",[
  {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.5"]},
 {question:3,topicIds:["9709-p1-1.6"]},
 {question:4,topicIds:["9709-p1-1.2"]},
 {question:5,topicIds:["9709-p1-1.1","9709-p1-1.5"]},
 {question:6,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:7,topicIds:["9709-p1-1.3"]},
 {question:8,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:9,topicIds:["9709-p1-1.4"]},
 {question:10,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:11,topicIds:["9709-p1-1.7"]}
]);
addTopics("maths","p1","9709","22","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w22_qp_11.pdf",[
  {question:1,topicIds:["9709-p1-1.1"]},
 {question:2,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:3,topicIds:["9709-p1-1.7"]},
 {question:4,topicIds:["9709-p1-1.6"]},
 {question:5,topicIds:["9709-p1-1.4"]},
 {question:6,topicIds:["9709-p1-1.5"]},
 {question:7,topicIds:["9709-p1-1.6"]},
 {question:8,topicIds:["9709-p1-1.7","9709-p1-1.2"]},
 {question:9,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:10,topicIds:["9709-p1-1.8","9709-p1-1.7"]},
 {question:11,topicIds:["9709-p1-1.3"]}
]);
addTopics("maths","p1","9709","22","w","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w22_qp_12.pdf",[
  {question:1,topicIds:["9709-p1-1.3"]},
 {question:2,topicIds:["9709-p1-1.6"]},
 {question:3,topicIds:["9709-p1-1.1","9709-p1-1.5"]},
 {question:4,topicIds:["9709-p1-1.6"]},
 {question:5,topicIds:["9709-p1-1.2"]},
 {question:6,topicIds:["9709-p1-1.1"]},
 {question:7,topicIds:["9709-p1-1.5"]},
 {question:8,topicIds:["9709-p1-1.8","9709-p1-1.7"]},
 {question:9,topicIds:["9709-p1-1.2"]},
 {question:10,topicIds:["9709-p1-1.4"]},
 {question:11,topicIds:["9709-p1-1.1","9709-p1-1.8","9709-p1-1.7"]}
]);
addTopics("maths","p1","9709","22","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w22_qp_13.pdf",[
  {question:1,topicIds:["9709-p1-1.5"]},
 {question:2,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:3,topicIds:["9709-p1-1.6"]},
 {question:4,topicIds:["9709-p1-1.7"]},
 {question:5,topicIds:["9709-p1-1.2"]},
 {question:6,topicIds:["9709-p1-1.5"]},
 {question:7,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:8,topicIds:["9709-p1-1.4"]},
 {question:9,topicIds:["9709-p1-1.6"]},
 {question:10,topicIds:["9709-p1-1.3","9709-p1-1.8","9709-p1-1.4"]},
 {question:11,topicIds:["9709-p1-1.3"]}
]);
addTopics("maths","p4","9709","22","m","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m22_qp_42.pdf",[
  {question:1,topicIds:["9709-p4-4.5"]},
 {question:2,topicIds:["9709-p4-4.2"]},
 {question:3,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:4,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:5,topicIds:["9709-p4-4.1"]},
 {question:6,topicIds:["9709-p4-4.2"]},
 {question:7,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.3","9709-p4-4.4","9709-p4-4.5"]}
]);
addTopics("maths","p4","9709","22","s","41","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s22_qp_41.pdf",[
  {question:1,topicIds:["9709-p4-4.2"]},
 {question:2,topicIds:["9709-p4-4.4"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.1"]},
 {question:5,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:6,topicIds:["9709-p4-4.2"]},
 {question:7,topicIds:["9709-p4-4.2","9709-p4-4.3","9709-p4-4.4"]}
]);
addTopics("maths","p4","9709","22","s","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s22_qp_42.pdf",[
  {question:1,topicIds:["9709-p4-4.3","9709-p4-4.5"]},
 {question:2,topicIds:["9709-p4-4.1"]},
 {question:3,topicIds:["9709-p4-4.2","9709-p4-4.4"]},
 {question:4,topicIds:["9709-p4-4.2"]},
 {question:5,topicIds:["9709-p4-4.1"]},
 {question:6,topicIds:["9709-p4-4.5"]},
 {question:7,topicIds:["9709-p4-4.2"]}
]);
addTopics("maths","p4","9709","22","s","43","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s22_qp_43.pdf",[
  {question:1,topicIds:["9709-p4-4.3"]},
 {question:2,topicIds:["9709-p4-4.2"]},
 {question:3,topicIds:["9709-p4-4.2"]},
 {question:4,topicIds:["9709-p4-4.1"]},
 {question:5,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:6,topicIds:["9709-p4-4.1","9709-p4-4.4"]},
 {question:7,topicIds:["9709-p4-4.2"]}
]);
addTopics("maths","p4","9709","22","w","41","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w22_qp_41.pdf",[
  {question:1,topicIds:["9709-p4-4.1"]},
 {question:2,topicIds:["9709-p4-4.3","9709-p4-4.5"]},
 {question:3,topicIds:["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"]},
 {question:4,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"]},
 {question:5,topicIds:["9709-p4-4.2"]},
 {question:6,topicIds:["9709-p4-4.1","9709-p4-4.5"]}
]);
addTopics("maths","p4","9709","22","w","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w22_qp_42.pdf",[
  {question:1,topicIds:["9709-p4-4.5"]},
 {question:2,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:5,topicIds:["9709-p4-4.2","9709-p4-4.4"]},
 {question:6,topicIds:["9709-p4-4.2","9709-p4-4.3"]},
 {question:7,topicIds:["9709-p4-4.2"]}
]);
addTopics("maths","p4","9709","22","w","43","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w22_qp_43.pdf",[
  {question:1,topicIds:["9709-p4-4.2"]},
 {question:2,topicIds:["9709-p4-4.5"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.2"]},
 {question:5,topicIds:["9709-p4-4.2"]},
 {question:6,topicIds:["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"]},
 {question:7,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.3","9709-p4-4.4","9709-p4-4.5"]}
]);

// 2026 May/June 9618 AS components — mapped independently from the printed QPs.
// Question-level syllabus tags are based on each paper's actual numbered questions.
addTopics("cs","p1","9618","26","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s26_qp_11.pdf",[
 {question:1,topicIds:["9618-p1-1.1"]},
 {question:2,topicIds:["9618-p1-5.2"]},
 {question:3,topicIds:["9618-p1-4.2"]},
 {question:4,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:5,topicIds:["9618-p1-1.2a"]},
 {question:6,topicIds:["9618-p1-3.2"]},
 {question:7,topicIds:["9618-p1-2.1"]}
]);
addTopics("cs","p1","9618","26","s","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s26_qp_12.pdf",[
 {question:1,topicIds:["9618-p1-1.2a"]},
 {question:2,topicIds:["9618-p1-6.2"]},
 {question:3,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:4,topicIds:["9618-p1-1.2b"]},
 {question:5,topicIds:["9618-p1-1.1"]},
 {question:6,topicIds:["9618-p1-3.1","9618-p1-2.1"]},
 {question:7,topicIds:["9618-p1-5.1","9618-p1-5.2"]},
 {question:8,topicIds:["9618-p1-3.2"]}
]);
addTopics("cs","p1","9618","26","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s26_qp_13.pdf",[
 {question:1,topicIds:["9618-p1-6.2"]},
 {question:2,topicIds:["9618-p1-3.2"]},
 {question:3,topicIds:["9618-p1-1.2a","9618-p1-1.2b"]},
 {question:4,topicIds:["9618-p1-8.1","9618-p1-8.2","9618-p1-8.3"]},
 {question:5,topicIds:["9618-p1-5.1"]},
 {question:6,topicIds:["9618-p1-1.1"]},
 {question:7,topicIds:["9618-p1-4.2"]},
 {question:8,topicIds:["9618-p1-3.1"]}
]);
addTopics("cs","p2","9618","26","s","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s26_qp_21.pdf",[
 {question:1,topicIds:["9618-p2-11.2"]},
 {question:2,topicIds:["9618-p2-10.1"]},
 {question:3,topicIds:["9618-p2-12.1"]},
 {question:4,topicIds:["9618-p2-9.2"]},
 {question:5,topicIds:["9618-p2-11.3"]},
 {question:6,topicIds:["9618-p2-10.3"]},
 {question:7,topicIds:["9618-p2-10.4"]},
 {question:8,topicIds:["9618-p2-9.2"]},
 {question:9,topicIds:["9618-p2-10.1"]}
]);
addTopics("cs","p2","9618","26","s","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s26_qp_22.pdf",[
 {question:1,topicIds:["9618-p2-11.1","9618-p2-11.2","9618-p2-11.3"]},
 {question:2,topicIds:["9618-p2-9.1"]},
 {question:3,topicIds:["9618-p2-10.3","9618-p2-9.2"]},
 {question:4,topicIds:["9618-p2-10.4"]},
 {question:5,topicIds:["9618-p2-9.2","9618-p2-10.2"]},
 {question:6,topicIds:["9618-p2-10.2"]}
]);
addTopics("cs","p2","9618","26","s","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s26_qp_23.pdf",[
 {question:1,topicIds:["9618-p2-11.2"]},
 {question:2,topicIds:["9618-p2-10.1"]},
 {question:3,topicIds:["9618-p2-12.1"]},
 {question:4,topicIds:["9618-p2-9.2"]},
 {question:5,topicIds:["9618-p2-10.3"]},
 {question:6,topicIds:["9618-p2-10.4"]},
 {question:7,topicIds:["9618-p2-9.2"]},
 {question:8,topicIds:["9618-p2-10.1"]}
]);

// 2026 May/June 9709 AS Pure Mathematics 1 and Mechanics 1 — per-question topic tags.
// Question-topic assignments are based on the printed paper summaries and cross-checked with topical inventories.
addTopics("maths","p1","9709","26","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s26_qp_11.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.6"]},
 {question:3,topicIds:["9709-p1-1.2"]},
 {question:4,topicIds:["9709-p1-1.5"]},
 {question:5,topicIds:["9709-p1-1.7"]},
 {question:6,topicIds:["9709-p1-1.6"]},
 {question:7,topicIds:["9709-p1-1.4"]},
 {question:8,topicIds:["9709-p1-1.8"]},
 {question:9,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:10,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:11,topicIds:["9709-p1-1.3"]}
]);
addTopics("maths","p1","9709","26","s","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s26_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.1"]},
 {question:2,topicIds:["9709-p1-1.2"]},
 {question:3,topicIds:["9709-p1-1.3"]},
 {question:4,topicIds:["9709-p1-1.6"]},
 {question:5,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:6,topicIds:["9709-p1-1.5"]},
 {question:7,topicIds:["9709-p1-1.6"]},
 {question:8,topicIds:["9709-p1-1.3"]},
 {question:9,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:10,topicIds:["9709-p1-1.1","9709-p1-1.2"]}
]);
addTopics("maths","p1","9709","26","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s26_qp_13.pdf",[
 {question:1,topicIds:["9709-p1-1.1"]},
 {question:2,topicIds:["9709-p1-1.1"]},
 {question:3,topicIds:["9709-p1-1.5"]},
 {question:4,topicIds:["9709-p1-1.7"]},
 {question:5,topicIds:["9709-p1-1.6"]},
 {question:6,topicIds:["9709-p1-1.2","9709-p1-1.7"]},
 {question:7,topicIds:["9709-p1-1.4"]},
 {question:8,topicIds:["9709-p1-1.8"]},
 {question:9,topicIds:["9709-p1-1.7"]},
 {question:10,topicIds:["9709-p1-1.6"]},
 {question:11,topicIds:["9709-p1-1.3"]}
]);
addTopics("maths","p1","9709","26","s","15","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s26_qp_15.pdf",[
 {question:1,topicIds:["9709-p1-1.1"]},
 {question:2,topicIds:["9709-p1-1.7"]},
 {question:3,topicIds:["9709-p1-1.6"]},
 {question:4,topicIds:["9709-p1-1.2","9709-p1-1.7"]},
 {question:5,topicIds:["9709-p1-1.1"]},
 {question:6,topicIds:["9709-p1-1.3"]},
 {question:7,topicIds:["9709-p1-1.5"]},
 {question:8,topicIds:["9709-p1-1.4","9709-p1-1.5"]},
 {question:9,topicIds:["9709-p1-1.2","9709-p1-1.7"]},
 {question:10,topicIds:["9709-p1-1.8"]},
 {question:11,topicIds:["9709-p1-1.3","9709-p1-1.4"]},
 {question:12,topicIds:["9709-p1-1.6"]}
]);
addTopics("maths","p4","9709","26","s","41","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s26_qp_41.pdf",[
 {question:1,topicIds:["9709-p4-4.1"]},
 {question:2,topicIds:["9709-p4-4.5"]},
 {question:3,topicIds:["9709-p4-4.2"]},
 {question:4,topicIds:["9709-p4-4.4"]},
 {question:5,topicIds:["9709-p4-4.1","9709-p4-4.4"]},
 {question:6,topicIds:["9709-p4-4.3"]}
]);
addTopics("maths","p4","9709","26","s","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s26_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.5"]},
 {question:2,topicIds:["9709-p4-4.3"]},
 {question:3,topicIds:["9709-p4-4.4"]},
 {question:4,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:5,topicIds:["9709-p4-4.2"]},
 {question:6,topicIds:["9709-p4-4.4"]},
 {question:7,topicIds:["9709-p4-4.2"]}
]);
addTopics("maths","p4","9709","26","s","43","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s26_qp_43.pdf",[
 {question:1,topicIds:["9709-p4-4.2"]},
 {question:2,topicIds:["9709-p4-4.2"]},
 {question:3,topicIds:["9709-p4-4.4"]},
 {question:4,topicIds:["9709-p4-4.2"]},
 {question:5,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:6,topicIds:["9709-p4-4.1"]},
 {question:7,topicIds:["9709-p4-4.3","9709-p4-4.4"]}
]);
addTopics("maths","p4","9709","26","s","45","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s26_qp_45.pdf",[
 {question:1,topicIds:["9709-p4-4.2"]},
 {question:2,topicIds:["9709-p4-4.4"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.5"]},
 {question:5,topicIds:["9709-p4-4.2"]},
 // Q6 spans equilibrium/friction, kinematics, momentum, Newton's laws and energy methods.
 {question:6,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.3","9709-p4-4.4","9709-p4-4.5"]},
 // Q7: constant-acceleration motion in a straight line.
 {question:7,topicIds:["9709-p4-4.2"]}
]);

// 2026 May/June Physics Paper 1 — all 160 MCQs across four variants.
// Chapter tags follow the question-by-question topic classifications; multi-chapter questions retain both chapters.
addChapterTopics("26","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_11.pdf",[
 [1],[1],[1],[1],[2],[2],[2],[2],[3],[1,3],[3],[3],[4],[4],[4],[1],[5],[2,5],[5],[6],[6],[6],[7],[7],[7],[7],[8],[8],[8],[8],[9],[9],[9,10],[9],[10],[10],[9,10],[9,11],[11],[11]
]);
addChapterTopics("26","s","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_12.pdf",[
 [1],[1],[4],[1],[2],[2],[2],[2],[3],[3],[3],[3],[4],[4],[4],[4],[5],[5],[6],[6],[6],[7],[7],[7],[7],[8],[8],[8],[8],[9],[9],[9],[9],[10],[10],[10],[10],[11],[11],[11]
]);
addChapterTopics("26","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_13.pdf",[
 [1],[1],[1],[1],[3],[2],[2],[3],[3],[3],[3],[4],[4],[4],[4],[5],[5],[5],[5],[6],[6],[6],[7],[7],[7],[7],[8],[8],[8],[8],[9],[9],[9],[9],[10],[10],[10],[11],[11],[11]
]);
addChapterTopics("26","s","14","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_14.pdf",[
 [1],[1],[1],[1],[2],[2],[2],[3],[3],[3],[1,3],[4],[4],[4],[4],[5],[2,5],[5],[6],[6],[6],[6],[7],[7],[7],[7],[7,8],[8],[8],[8],[8],[9],[9],[9,10],[10],[10],[9,10],[11],[11],[11]
]);

// 2026 May/June Physics Paper 2 — four released AS structured variants.
// Per-question chapter tags follow printed papers and cross-checked topic breakdowns.
addChapterTopics("26","s","21","https://dynamicpapers.com/wp-content/uploads/2026/11/9702%20Physics%20June%202026%20Question%20Paper%20%2021.pdf?dl=1",[
 [2,3],[6],[7],[9],[11]
]);
addChapterTopics("26","s","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_22.pdf",[
 [1,2],[3,4,6],[7,8],[5,9],[9,10],[1,3,11]
]);
addChapterTopics("26","s","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_23.pdf",[
 [2,3],[6],[7,8],[9,10],[11]
]);
addChapterTopics("26","s","24","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_24.pdf",[
 [1,2,3,5],[1,4,6],[7,8],[3,4],[9,10],[9],[11]
]);

// 2026 May/June Physics Paper 3 — all seven released practical components.
addTopics("physics","p3","9702","26","s","31","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_31.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","26","s","32","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_32.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","26","s","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","26","s","34","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_34.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","26","s","35","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_35.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","26","s","37","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_37.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","26","s","38","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_38.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);


 
// 2023 May/June Mathematics — Pure Mathematics 1 variants /11 and /13.
// Question classifications cross-checked against the printed-paper topic inventories.
addTopics("maths","p1","9709","23","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_qp_11.pdf",[
 {question:1,topicIds:["9709-p1-1.5"]},
 {question:2,topicIds:["9709-p1-1.6"]},
 {question:3,topicIds:["9709-p1-1.2"]},
 {question:4,topicIds:["9709-p1-1.4"]},
 {question:5,topicIds:["9709-p1-1.7"]},
 {question:6,topicIds:["9709-p1-1.6"]},
 {question:7,topicIds:["9709-p1-1.5"]},
 {question:8,topicIds:["9709-p1-1.2"]},
 {question:9,topicIds:["9709-p1-1.7"]},
 {question:10,topicIds:["9709-p1-1.7"]},
 {question:11,topicIds:["9709-p1-1.7"]},
 {question:12,topicIds:["9709-p1-1.3"]}
]);
addTopics("maths","p1","9709","23","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_qp_13.pdf",[
 {question:1,topicIds:["9709-p1-1.2"]},
 {question:2,topicIds:["9709-p1-1.2"]},
 {question:3,topicIds:["9709-p1-1.6"]},
 {question:4,topicIds:["9709-p1-1.5"]},
 {question:5,topicIds:["9709-p1-1.3"]},
 {question:6,topicIds:["9709-p1-1.4"]},
 {question:7,topicIds:["9709-p1-1.2"]},
 {question:8,topicIds:["9709-p1-1.6"]},
 {question:9,topicIds:["9709-p1-1.7"]},
 {question:10,topicIds:["9709-p1-1.7"]}
]);

// 2023 May/June Mathematics — Mechanics (Paper 4) variants /41–/43.
addTopics("maths","p4","9709","23","s","41","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_qp_41.pdf",[
 {question:1,topicIds:["9709-p4-4.3"]},
 {question:2,topicIds:["9709-p4-4.2","9709-p4-4.5"]},
 {question:3,topicIds:["9709-p4-4.2"]},
 {question:4,topicIds:["9709-p4-4.2"]},
 {question:5,topicIds:["9709-p4-4.1"]},
 {question:6,topicIds:["9709-p4-4.1","9709-p4-4.4"]},
 {question:7,topicIds:["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"]}
]);
addTopics("maths","p4","9709","23","s","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.5"]},
 {question:2,topicIds:["9709-p4-4.3","9709-p4-4.5"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.1","9709-p4-4.5"]},
 {question:5,topicIds:["9709-p4-4.1"]},
 {question:6,topicIds:["9709-p4-4.2"]},
 {question:7,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"]}
]);
addTopics("maths","p4","9709","23","s","43","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_qp_43.pdf",[
 {question:1,topicIds:["9709-p4-4.3"]},
 {question:2,topicIds:["9709-p4-4.4"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"]},
 {question:5,topicIds:["9709-p4-4.2"]},
 {question:6,topicIds:["9709-p4-4.2","9709-p4-4.4"]},
 {question:7,topicIds:["9709-p4-4.1","9709-p4-4.5"]}
]);


 
// 2020 February/March Mathematics 9709 Paper 1 /12 — 12 questions, 75 marks.
addTopics("maths","p1","9709","20","m","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m20_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.7"]},
 {question:2,topicIds:["9709-p1-1.2"]},
 {question:3,topicIds:["9709-p1-1.8"]},
 {question:4,topicIds:["9709-p1-1.7"]},
 {question:5,topicIds:["9709-p1-1.5"]},
 {question:6,topicIds:["9709-p1-1.6"]},
 {question:7,topicIds:["9709-p1-1.4"]},
 {question:8,topicIds:["9709-p1-1.6"]},
 {question:9,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:10,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:11,topicIds:["9709-p1-1.1","9709-p1-1.5"]},
 {question:12,topicIds:["9709-p1-1.1","9709-p1-1.3"]}
]);

// 2020 February/March Physics 9702 Paper 1 /12 — 40 MCQs.
// Historical topic labels are mapped to the current AS Workload Manager chapter IDs.
// Question-level crosswalk checked against the printed 9702/12/F/M/20 paper.
// Multiple chapter tags are retained where a question assesses more than one AS area.
addChapterTopics("20","m","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m20_qp_12.pdf",[
 [1],[1],[1],[1],[1],[3],[2],[3],[2,3],[3],
 [9],[4],[4],[5],[5],[5],[5],[5],[6],[6],
 [7],[7],[7],[7],[7],[8],[8],[8],[8],[9],
 [9],[9],[9,10],[9],[9,10],[9,10],[10],[11],[11],[11]
]);

// 2020 February/March Physics 9702 Paper 2 /22 — 7 structured questions.
// Question-to-chapter assignments follow the verified paper question inventory.
// Question-level crosswalk checked against the printed 9702/22/F/M/20 paper.
// Q2, Q3, Q4, Q5 and Q6 intentionally retain every syllabus area assessed across their parts.
addChapterTopics("20","m","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m20_qp_22.pdf",[
 [1],[2,3,5,7],[4,5,6],[7,8],[9,10],[9,11],[11]
]);




// 2020 October/November Mathematics 9709 Paper 1 — all three variants.
addTopics("maths","p1","9709","20","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w20_qp_11.pdf",[
 {question:1,topicIds:["9709-p1-1.1"]},
 {question:2,topicIds:["9709-p1-1.8"]},
 {question:3,topicIds:["9709-p1-1.7"]},
 {question:4,topicIds:["9709-p1-1.5","9709-p1-1.2"]},
 {question:5,topicIds:["9709-p1-1.6"]},
 {question:6,topicIds:["9709-p1-1.7"]},
 {question:7,topicIds:["9709-p1-1.5"]},
 {question:8,topicIds:["9709-p1-1.6"]},
 {question:9,topicIds:["9709-p1-1.1","9709-p1-1.3"]},
 {question:10,topicIds:["9709-p1-1.5","9709-p1-1.4"]},
 {question:11,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:12,topicIds:["9709-p1-1.1","9709-p1-1.7","9709-p1-1.8"]}
]);
addTopics("maths","p1","9709","20","w","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w20_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.6"]},
 {question:3,topicIds:["9709-p1-1.3","9709-p1-1.1"]},
 {question:4,topicIds:["9709-p1-1.6"]},
 {question:5,topicIds:["9709-p1-1.2"]},
 {question:6,topicIds:["9709-p1-1.5"]},
 {question:7,topicIds:["9709-p1-1.8","9709-p1-1.7"]},
 {question:8,topicIds:["9709-p1-1.4"]},
 {question:9,topicIds:["9709-p1-1.3"]},
 {question:10,topicIds:["9709-p1-1.8","9709-p1-1.7"]},
 {question:11,topicIds:["9709-p1-1.2","9709-p1-1.5"]}
]);
addTopics("maths","p1","9709","20","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w20_qp_13.pdf",[
 {question:1,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:2,topicIds:["9709-p1-1.8"]},
 {question:3,topicIds:["9709-p1-1.1","9709-p1-1.5"]},
 {question:4,topicIds:["9709-p1-1.3","9709-p1-1.1"]},
 {question:5,topicIds:["9709-p1-1.6"]},
 {question:6,topicIds:["9709-p1-1.2"]},
 {question:7,topicIds:["9709-p1-1.6","9709-p1-1.5"]},
 {question:8,topicIds:["9709-p1-1.7"]},
 {question:9,topicIds:["9709-p1-1.4","9709-p1-1.5"]},
 {question:10,topicIds:["9709-p1-1.7","9709-p1-1.1","9709-p1-1.8"]},
 {question:11,topicIds:["9709-p1-1.3"]}
]);

// 2020 October/November Mathematics 9709 Paper 4 — Mechanics, all three variants.
addTopics("maths","p4","9709","20","w","41","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w20_qp_41.pdf",[
 {question:1,topicIds:["9709-p4-4.3","9709-p4-4.5"]},
 {question:2,topicIds:["9709-p4-4.5","9709-p4-4.4"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.2"]},
 {question:5,topicIds:["9709-p4-4.4","9709-p4-4.2"]},
 {question:6,topicIds:["9709-p4-4.5","9709-p4-4.4"]},
 {question:7,topicIds:["9709-p4-4.5","9709-p4-4.1"]}
]);
addTopics("maths","p4","9709","20","w","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w20_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.3"]},
 {question:2,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.2"]},
 {question:5,topicIds:["9709-p4-4.2"]},
 {question:6,topicIds:["9709-p4-4.1"]},
 {question:7,topicIds:["9709-p4-4.2"]},
 {question:8,topicIds:["9709-p4-4.4","9709-p4-4.5"]}
]);
addTopics("maths","p4","9709","20","w","43","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w20_qp_43.pdf",[
 {question:1,topicIds:["9709-p4-4.2"]},
 {question:2,topicIds:["9709-p4-4.5"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.5","9709-p4-4.3"]},
 {question:5,topicIds:["9709-p4-4.2"]},
 {question:6,topicIds:["9709-p4-4.5","9709-p4-4.4"]},
 {question:7,topicIds:["9709-p4-4.2","9709-p4-4.4","9709-p4-4.1"]}
]);



// 2020 October/November Physics 9702 Paper 1 — all three MCQ variants.
// Historical syllabus topic tags are mapped to the current AS chapter taxonomy.
addChapterTopics("20","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w20_qp_11.pdf",[
 [1],[1],[1],[1,7],[1],[2],[2],[3,5],[3],[3,5],
 [9],[4],[4],[4],[5],[5],[5],[3,5],[6],[6],
 [7],[7],[7,8],[7],[7],[8],[8],[8],[8],[9],
 [9],[9],[9],[9],[10],[10],[10],[11],[11],[11]
]);
addChapterTopics("20","w","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w20_qp_12.pdf",[
 [1],[1],[1],[1],[1],[2],[2],[3],[2,3],[3,5],
 [3],[4],[4],[4],[4],[5],[5],[5],[5],[6],
 [6],[7],[7],[7,8],[7],[7],[8],[8],[8],[8],
 [9],[9],[9],[9,10],[9,10],[9],[10],[10],[11],[11]
]);
addChapterTopics("20","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w20_qp_13.pdf",[
 [1],[1],[1],[1],[1],[2],[2],[3],[3],[3],
 [4],[4],[4],[4],[4],[5],[5],[5],[5],[6],
 [6],[8],[7],[7],[7],[7],[8],[8],[8],[8],
 [9],[9],[9],[9],[9],[9],[10],[10],[11],[11]
]);

// 2020 October/November Physics 9702 Paper 2 — all three AS structured variants.
addChapterTopics("20","w","21","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w20_qp_21.pdf",[
 [1,4],[2,5],[3,5],[1,6],[7],[8],[9,10],[9,11]
]);
addChapterTopics("20","w","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w20_qp_22.pdf",[
 [1,2],[2,3,4],[3,5,6],[4],[8],[9,10],[9,11]
]);
addChapterTopics("20","w","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w20_qp_23.pdf",[
 [1,7],[4],[2,3],[5,6],[7,8],[9,10],[9,11]
]);



// 2020 October/November Physics 9702 Paper 3 — all five practical variants, two tasks each.
addTopics("physics","p3","9702","20","w","31","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w20_qp_31.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","20","w","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w20_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","20","w","34","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w20_qp_34.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","20","w","35","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w20_qp_35.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);
addTopics("physics","p3","9702","20","w","36","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w20_qp_36.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);


/* 2020 February/March AS completion batch: previously missing catalogue components. */
// 9709/42 Mechanics: all seven questions, topic labels cross-checked against the paper and question-level index.
addTopics("maths","p4","9709","20","m","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m20_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.5"]},
 {question:2,topicIds:["9709-p4-4.2","9709-p4-4.1"]},
 {question:3,topicIds:["9709-p4-4.5"]},
 {question:4,topicIds:["9709-p4-4.2"]},
 {question:5,topicIds:["9709-p4-4.1"]},
 {question:6,topicIds:["9709-p4-4.4","9709-p4-4.2","9709-p4-4.3"]},
 {question:7,topicIds:["9709-p4-4.2"]}
]);
// 9702/33 Advanced Practical Skills: two tasks, classified with the established P3 practical-skill taxonomy.
addTopics("physics","p3","9702","20","m","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m20_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2018 October/November Physics P3 variant 31 — two practical tasks; practical-skill arrays follow the audited P3 taxonomy.
addTopics("physics","p3","9702","18","w","31","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_31.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2018 October/November Physics P3 variant 33 — two practical tasks; practical-skill arrays follow the audited P3 taxonomy.
addTopics("physics","p3","9702","18","w","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2018 October/November Physics P3 variant 34 — two practical tasks; practical-skill arrays follow the audited P3 taxonomy.
addTopics("physics","p3","9702","18","w","34","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_34.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2018 October/November Physics P3 variant 35 — two practical tasks using the established P3 skills taxonomy.
addTopics("physics","p3","9702","18","w","35","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_35.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2018 October/November Physics P3 variant 36 — two practical tasks using the established P3 skills taxonomy.
addTopics("physics","p3","9702","18","w","36","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_36.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2019 February/March Physics P3 variant 33 — two practical tasks using the established P3 skills taxonomy.
addTopics("physics","p3","9702","19","m","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m19_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2019 May/June Physics P3 variant 31 — two practical tasks using the established P3 skills taxonomy.
addTopics("physics","p3","9702","19","s","31","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_31.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2019 May/June Physics P3 variant 32 — two practical tasks using the established P3 skills taxonomy.
addTopics("physics","p3","9702","19","s","32","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_32.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2019 May/June Physics P3 variant 33 — two practical tasks using the established P3 skills taxonomy.
addTopics("physics","p3","9702","19","s","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2019 May/June Physics P3 variant 34 — two practical tasks using the established P3 skills taxonomy.
addTopics("physics","p3","9702","19","s","34","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_34.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2019 May/June Physics P3 variant 35 — two practical tasks using the established P3 skills taxonomy.
addTopics("physics","p3","9702","19","s","35","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_35.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2019 October/November Physics P3 variant 31 — two practical tasks using the established P3 skills taxonomy.
addTopics("physics","p3","9702","19","w","31","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_31.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2019 October/November Physics P3 variant 33 — two practical tasks using the established P3 skills taxonomy.
addTopics("physics","p3","9702","19","w","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2019 October/November Physics P3 variant 34 — two practical tasks using the established P3 skills taxonomy.
addTopics("physics","p3","9702","19","w","34","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_34.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2019 October/November Physics P3 variant 35 — two practical tasks using the established P3 skills taxonomy.
addTopics("physics","p3","9702","19","w","35","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_35.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);

// 2019 October/November Physics P3 variant 36 — two practical tasks using the established P3 skills taxonomy.
addTopics("physics","p3","9702","19","w","36","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_36.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);


/* 2021 February/March Pakistan-first AS batch: all five catalogue-listed variants. */
addTopics("maths","p1","9709","21","m","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m21_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},{question:2,topicIds:["9709-p1-1.1"]},{question:3,topicIds:["9709-p1-1.5"]},
 {question:4,topicIds:["9709-p1-1.1"]},{question:5,topicIds:["9709-p1-1.2"]},{question:6,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:7,topicIds:["9709-p1-1.2"]},{question:8,topicIds:["9709-p1-1.3"]},{question:9,topicIds:["9709-p1-1.6"]},
 {question:10,topicIds:["9709-p1-1.4"]},{question:11,topicIds:["9709-p1-1.7","9709-p1-1.8"]}
]);
addTopics("maths","p4","9709","21","m","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m21_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.3"]},{question:2,topicIds:["9709-p4-4.4","9709-p4-4.5"]},{question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.2","9709-p4-4.4"]},{question:5,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"]},{question:6,topicIds:["9709-p4-4.2"]},
 {question:7,topicIds:["9709-p4-4.4","9709-p4-4.5"]}
]);

addTopics("physics","p1-p2","9702","21","m","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m21_qp_12.pdf",[
 {question:1,topicIds:["9702-as-1.1"]},{question:2,topicIds:["9702-as-1.2"]},{question:3,topicIds:["9702-as-1.4"]},{question:4,topicIds:["9702-as-1.5"]},
 {question:5,topicIds:["9702-as-1.3"]},{question:6,topicIds:["9702-as-2.1"]},{question:7,topicIds:["9702-as-2.1"]},{question:8,topicIds:["9702-as-3.1"]},
 {question:9,topicIds:["9702-as-3.2"]},{question:10,topicIds:["9702-as-3.3"]},{question:11,topicIds:["9702-as-9.4","9702-as-9.5"]},{question:12,topicIds:["9702-as-4.1"]},
 {question:13,topicIds:["9702-as-4.2"]},{question:14,topicIds:["9702-as-4.3"]},{question:15,topicIds:["9702-as-5.1"]},{question:16,topicIds:["9702-as-5.3"]},
 {question:17,topicIds:["9702-as-5.2"]},{question:18,topicIds:["9702-as-5.4"]},{question:19,topicIds:["9702-as-6.1"]},{question:20,topicIds:["9702-as-6.2"]},
 {question:21,topicIds:["9702-as-7.1"]},{question:22,topicIds:["9702-as-7.2"]},{question:23,topicIds:["9702-as-8.1"]},{question:24,topicIds:["9702-as-7.3"]},
 {question:25,topicIds:["9702-as-7.4"]},{question:26,topicIds:["9702-as-8.3"]},{question:27,topicIds:["9702-as-8.2"]},{question:28,topicIds:["9702-as-8.3"]},
 {question:29,topicIds:["9702-as-8.4"]},{question:30,topicIds:["9702-as-9.4"]},{question:31,topicIds:["9702-as-9.5"]},{question:32,topicIds:["9702-as-9.1"]},
 {question:33,topicIds:["9702-as-9.2"]},{question:34,topicIds:["9702-as-9.3"]},{question:35,topicIds:["9702-as-9.3"]},{question:36,topicIds:["9702-as-10.1"]},
 {question:37,topicIds:["9702-as-10.2"]},{question:38,topicIds:["9702-as-10.3"]},{question:39,topicIds:["9702-as-11.1"]},{question:40,topicIds:["9702-as-11.2"]}
]);
addTopics("physics","p1-p2","9702","21","m","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m21_qp_22.pdf",[
 {question:1,topicIds:["9702-as-1.4","9702-as-2.1","9702-as-3.1"]},
 {question:2,topicIds:["9702-as-2.1","9702-as-3.1","9702-as-3.2","9702-as-4.4","9702-as-5.1","9702-as-5.2"]},
 {question:3,topicIds:["9702-as-4.2","9702-as-4.3","9702-as-6.2"]},
 {question:4,topicIds:["9702-as-7.1","9702-as-7.4","9702-as-8.1","9702-as-8.3"]},
 {question:5,topicIds:["9702-as-7.3"]},
 {question:6,topicIds:["9702-as-9.1","9702-as-9.2","9702-as-9.3","9702-as-10.1","9702-as-10.2"]},
 {question:7,topicIds:["9702-as-11.1","9702-as-11.2"]}
]);
addTopics("physics","p3","9702","21","m","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m21_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3"]}
]);


/* 2021 May/June Maths AS: all three P1 and all three Mechanics variants. */
addTopics("maths","p1","9709","21","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s21_qp_11.pdf",[
 {question:1,topicIds:["9709-p1-1.8"]},{question:2,topicIds:["9709-p1-1.6"]},{question:3,topicIds:["9709-p1-1.6"]},
 {question:4,topicIds:["9709-p1-1.5"]},{question:5,topicIds:["9709-p1-1.6"]},{question:6,topicIds:["9709-p1-1.1"]},
 {question:7,topicIds:["9709-p1-1.5"]},{question:8,topicIds:["9709-p1-1.4"]},{question:9,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:10,topicIds:["9709-p1-1.3"]},{question:11,topicIds:["9709-p1-1.7","9709-p1-1.8"]}
]);
addTopics("maths","p1","9709","21","s","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s21_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.1"]},{question:2,topicIds:["9709-p1-1.2"]},{question:3,topicIds:["9709-p1-1.3","9709-p1-1.7"]},
 {question:4,topicIds:["9709-p1-1.6"]},{question:5,topicIds:["9709-p1-1.2"]},{question:6,topicIds:["9709-p1-1.3"]},
 {question:7,topicIds:["9709-p1-1.3"]},{question:8,topicIds:["9709-p1-1.6"]},{question:9,topicIds:["9709-p1-1.8"]},
 {question:10,topicIds:["9709-p1-1.5"]},{question:11,topicIds:["9709-p1-1.7","9709-p1-1.8"]},{question:12,topicIds:["9709-p1-1.4","9709-p1-1.5"]}
]);
addTopics("maths","p1","9709","21","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s21_qp_13.pdf",[
 {question:1,topicIds:["9709-p1-1.8"]},{question:2,topicIds:["9709-p1-1.7"]},{question:3,topicIds:["9709-p1-1.1","9709-p1-1.3"]},
 {question:4,topicIds:["9709-p1-1.5"]},{question:5,topicIds:["9709-p1-1.4"]},{question:6,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:7,topicIds:["9709-p1-1.1","9709-p1-1.6"]},{question:8,topicIds:["9709-p1-1.2"]},{question:9,topicIds:["9709-p1-1.6"]},
 {question:10,topicIds:["9709-p1-1.3"]},{question:11,topicIds:["9709-p1-1.3","9709-p1-1.7","9709-p1-1.8"]}
]);
addTopics("maths","p4","9709","21","s","41","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s21_qp_41.pdf",[
 {question:1,topicIds:["9709-p4-4.1","9709-p4-4.5"]},{question:2,topicIds:["9709-p4-4.2","9709-p4-4.4"]},{question:3,topicIds:["9709-p4-4.3"]},
 {question:4,topicIds:["9709-p4-4.2"]},{question:5,topicIds:["9709-p4-4.2"]},{question:6,topicIds:["9709-p4-4.1"]},{question:7,topicIds:["9709-p4-4.1","9709-p4-4.5"]}
]);
addTopics("maths","p4","9709","21","s","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s21_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.5"]},{question:2,topicIds:["9709-p4-4.1"]},{question:3,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"]},
 {question:4,topicIds:["9709-p4-4.1"]},{question:5,topicIds:["9709-p4-4.4","9709-p4-4.5"]},{question:6,topicIds:["9709-p4-4.2","9709-p4-4.3"]},{question:7,topicIds:["9709-p4-4.2"]}
]);
addTopics("maths","p4","9709","21","s","43","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s21_qp_43.pdf",[
 {question:1,topicIds:["9709-p4-4.3"]},{question:2,topicIds:["9709-p4-4.4","9709-p4-4.5"]},{question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.2"]},{question:5,topicIds:["9709-p4-4.4","9709-p4-4.5"]},{question:6,topicIds:["9709-p4-4.2"]},{question:7,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"]}
]);


/* 2021 May/June Physics AS: all 3 P1, all 3 P2 and all 5 practical variants. */
addTopics("physics","p1-p2","9702","21","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s21_qp_11.pdf",[
 {question:1,topicIds:["9702-as-1.1"]},{question:2,topicIds:["9702-as-1.2"]},{question:3,topicIds:["9702-as-1.4"]},{question:4,topicIds:["9702-as-1.5"]},{question:5,topicIds:["9702-as-1.3"]},
 {question:6,topicIds:["9702-as-2.1"]},{question:7,topicIds:["9702-as-2.1"]},{question:8,topicIds:["9702-as-3.1"]},{question:9,topicIds:["9702-as-3.1"]},{question:10,topicIds:["9702-as-3.3"]},
 {question:11,topicIds:["9702-as-4.4","9702-as-9.4","9702-as-9.5"]},{question:12,topicIds:["9702-as-4.1"]},{question:13,topicIds:["9702-as-4.1"]},{question:14,topicIds:["9702-as-4.3"]},{question:15,topicIds:["9702-as-5.1"]},
 {question:16,topicIds:["9702-as-5.3"]},{question:17,topicIds:["9702-as-5.1"]},{question:18,topicIds:["9702-as-5.4"]},{question:19,topicIds:["9702-as-6.2"]},{question:20,topicIds:["9702-as-6.2"]},
 {question:21,topicIds:["9702-as-7.1"]},{question:22,topicIds:["9702-as-7.2"]},{question:23,topicIds:["9702-as-8.1"]},{question:24,topicIds:["9702-as-7.3"]},{question:25,topicIds:["9702-as-7.4"]},
 {question:26,topicIds:["9702-as-8.1"]},{question:27,topicIds:["9702-as-8.2"]},{question:28,topicIds:["9702-as-8.3"]},{question:29,topicIds:["9702-as-8.4"]},{question:30,topicIds:["9702-as-3.1","9702-as-9.4"]},
 {question:31,topicIds:["9702-as-4.4","9702-as-9.4","9702-as-9.5"]},{question:32,topicIds:["9702-as-9.1"]},{question:33,topicIds:["9702-as-9.1","9702-as-9.2"]},{question:34,topicIds:["9702-as-9.3"]},{question:35,topicIds:["9702-as-10.1"]},
 {question:36,topicIds:["9702-as-10.2"]},{question:37,topicIds:["9702-as-10.2"]},{question:38,topicIds:["9702-as-10.3"]},{question:39,topicIds:["9702-as-11.1"]},{question:40,topicIds:["9702-as-11.2"]}
]);
addTopics("physics","p1-p2","9702","21","s","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s21_qp_12.pdf",[
 {question:1,topicIds:["9702-as-1.1"]},{question:2,topicIds:["9702-as-1.2"]},{question:3,topicIds:["9702-as-1.4"]},{question:4,topicIds:["9702-as-1.5"]},{question:5,topicIds:["9702-as-1.3"]},
 {question:6,topicIds:["9702-as-2.1"]},{question:7,topicIds:["9702-as-2.1"]},{question:8,topicIds:["9702-as-3.1"]},{question:9,topicIds:["9702-as-3.2"]},{question:10,topicIds:["9702-as-3.3"]},
 {question:11,topicIds:["9702-as-9.4","9702-as-9.5"]},{question:12,topicIds:["9702-as-4.1"]},{question:13,topicIds:["9702-as-4.2"]},{question:14,topicIds:["9702-as-4.3"]},{question:15,topicIds:["9702-as-5.1"]},
 {question:16,topicIds:["9702-as-5.3"]},{question:17,topicIds:["9702-as-5.3"]},{question:18,topicIds:["9702-as-5.4"]},{question:19,topicIds:["9702-as-6.1"]},{question:20,topicIds:["9702-as-6.2"]},
 {question:21,topicIds:["9702-as-7.1"]},{question:22,topicIds:["9702-as-7.2"]},{question:23,topicIds:["9702-as-7.1"]},{question:24,topicIds:["9702-as-7.3"]},{question:25,topicIds:["9702-as-7.4"]},
 {question:26,topicIds:["9702-as-8.1"]},{question:27,topicIds:["9702-as-8.2"]},{question:28,topicIds:["9702-as-8.3"]},{question:29,topicIds:["9702-as-8.4"]},{question:30,topicIds:["9702-as-9.5"]},
 {question:31,topicIds:["9702-as-9.5"]},{question:32,topicIds:["9702-as-9.1"]},{question:33,topicIds:["9702-as-9.2"]},{question:34,topicIds:["9702-as-9.3"]},{question:35,topicIds:["9702-as-9.3"]},
 {question:36,topicIds:["9702-as-10.1"]},{question:37,topicIds:["9702-as-10.2"]},{question:38,topicIds:["9702-as-10.3"]},{question:39,topicIds:["9702-as-11.1"]},{question:40,topicIds:["9702-as-11.2"]}
]);
addTopics("physics","p1-p2","9702","21","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s21_qp_13.pdf",[
 {question:1,topicIds:["9702-as-1.1"]},{question:2,topicIds:["9702-as-1.2"]},{question:3,topicIds:["9702-as-1.4"]},{question:4,topicIds:["9702-as-1.5"]},{question:5,topicIds:["9702-as-1.3"]},
 {question:6,topicIds:["9702-as-2.1"]},{question:7,topicIds:["9702-as-2.1"]},{question:8,topicIds:["9702-as-3.1"]},{question:9,topicIds:["9702-as-3.2"]},{question:10,topicIds:["9702-as-3.3"]},
 {question:11,topicIds:["9702-as-4.4"]},{question:12,topicIds:["9702-as-4.1"]},{question:13,topicIds:["9702-as-4.1"]},{question:14,topicIds:["9702-as-4.1"]},{question:15,topicIds:["9702-as-4.3"]},
 {question:16,topicIds:["9702-as-6.2"]},{question:17,topicIds:["9702-as-5.3"]},{question:18,topicIds:["9702-as-5.1"]},{question:19,topicIds:["9702-as-5.4"]},{question:20,topicIds:["9702-as-6.1"]},
 {question:21,topicIds:["9702-as-6.2"]},{question:22,topicIds:["9702-as-7.1"]},{question:23,topicIds:["9702-as-7.1"]},{question:24,topicIds:["9702-as-7.1"]},{question:25,topicIds:["9702-as-7.3"]},
 {question:26,topicIds:["9702-as-7.4"]},{question:27,topicIds:["9702-as-8.1"]},{question:28,topicIds:["9702-as-8.2"]},{question:29,topicIds:["9702-as-8.3"]},{question:30,topicIds:["9702-as-8.4"]},
 {question:31,topicIds:["9702-as-9.4","9702-as-9.5"]},{question:32,topicIds:["9702-as-9.5"]},{question:33,topicIds:["9702-as-9.1"]},{question:34,topicIds:["9702-as-10.1"]},{question:35,topicIds:["9702-as-10.2"]},
 {question:36,topicIds:["9702-as-10.1"]},{question:37,topicIds:["9702-as-10.2"]},{question:38,topicIds:["9702-as-10.3"]},{question:39,topicIds:["9702-as-3.3","9702-as-11.1"]},{question:40,topicIds:["9702-as-11.2"]}
]);

const physicsP2MJ21TopicSets={
 "21":[["9702-as-1.3","9702-as-4.3"],["9702-as-2.1","9702-as-3.1","9702-as-3.2","9702-as-4.4","9702-as-5.3","9702-as-5.4"],["9702-as-3.3","9702-as-4.1","9702-as-4.2","9702-as-5.1","9702-as-5.2"],["9702-as-7.1","9702-as-7.4","9702-as-8.2","9702-as-8.4"],["9702-as-9.1","9702-as-9.2","9702-as-9.3","9702-as-10.1","9702-as-10.2","9702-as-10.3"],["9702-as-9.4","9702-as-9.5","9702-as-11.1","9702-as-11.2"]],
 "22":[["9702-as-1.4","9702-as-4.1","9702-as-4.2","9702-as-4.3"],["9702-as-2.1","9702-as-3.1","9702-as-3.2","9702-as-3.3","9702-as-4.4"],["9702-as-2.1","9702-as-4.4","9702-as-5.1","9702-as-5.2","9702-as-5.3"],["9702-as-7.1","9702-as-7.4","9702-as-8.3"],["9702-as-9.1","9702-as-9.2","9702-as-9.3","9702-as-10.1"],["9702-as-9.1","9702-as-9.4","9702-as-9.5","9702-as-11.1","9702-as-11.2"]]
};
for(const record of records){
 if(record.subject==="physics"&&record.paperId==="p1-p2"&&record.year==="21"&&record.session==="s"&&physicsP2MJ21TopicSets[record.component]){
  record.topicIds=physicsP2MJ21TopicSets[record.component][Number(record.question)-1];
  record.chapterIds=[];
  record.mappingLevel="topic";
  record.source="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s21_qp_"+record.component+".pdf";
 }
}
addTopics("physics","p1-p2","9702","21","s","23","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s21_qp_23.pdf",[
 {question:1,topicIds:["9702-as-1.4","9702-as-1.1"]},
 {question:2,topicIds:["9702-as-2.1","9702-as-3.1","9702-as-3.2","9702-as-4.4"]},
 {question:3,topicIds:["9702-as-4.1","9702-as-4.2","9702-as-6.2"]},
 {question:4,topicIds:["9702-as-7.1","9702-as-7.4","9702-as-8.3"]},
 {question:5,topicIds:["9702-as-9.1","9702-as-9.2","9702-as-9.3","9702-as-10.1"]},
 {question:6,topicIds:["9702-as-9.4","9702-as-9.5","9702-as-11.1","9702-as-11.2"]}
]);
const p3skills1=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"];
const p3skills2=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"];
addTopics("physics","p3","9702","21","s","31","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s21_qp_31.pdf",[{question:1,topicIds:p3skills1},{question:2,topicIds:p3skills2}]);
addTopics("physics","p3","9702","21","s","32","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s21_qp_32.pdf",[{question:1,topicIds:p3skills1},{question:2,topicIds:p3skills2}]);
addTopics("physics","p3","9702","21","s","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s21_qp_33.pdf",[{question:1,topicIds:p3skills1},{question:2,topicIds:p3skills2}]);
addTopics("physics","p3","9702","21","s","34","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s21_qp_34.pdf",[{question:1,topicIds:p3skills1},{question:2,topicIds:p3skills2}]);
addTopics("physics","p3","9702","21","s","35","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s21_qp_35.pdf",[{question:1,topicIds:p3skills1},{question:2,topicIds:p3skills2}]);


/* 2021 October/November AS completion batch — every catalogue-listed Pakistan-relevant variant. */
// Maths 9709 Paper 1: 10 + 12 + 10 questions across /11, /12 and /13.
addTopics("maths","p1","9709","21","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w21_qp_11.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},{question:2,topicIds:["9709-p1-1.1"]},{question:3,topicIds:["9709-p1-1.1"]},{question:4,topicIds:["9709-p1-1.6"]},{question:5,topicIds:["9709-p1-1.5"]},
 {question:6,topicIds:["9709-p1-1.4"]},{question:7,topicIds:["9709-p1-1.3"]},{question:8,topicIds:["9709-p1-1.2"]},{question:9,topicIds:["9709-p1-1.7","9709-p1-1.8"]},{question:10,topicIds:["9709-p1-1.8"]}
]);
addTopics("maths","p1","9709","21","w","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w21_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.5"]},{question:2,topicIds:["9709-p1-1.2"]},{question:3,topicIds:["9709-p1-1.2"]},{question:4,topicIds:["9709-p1-1.3"]},{question:5,topicIds:["9709-p1-1.6"]},{question:6,topicIds:["9709-p1-1.6"]},
 {question:7,topicIds:["9709-p1-1.4"]},{question:8,topicIds:["9709-p1-1.6"]},{question:9,topicIds:["9709-p1-1.7"]},{question:10,topicIds:["9709-p1-1.7"]},{question:11,topicIds:["9709-p1-1.7"]},{question:12,topicIds:["9709-p1-1.3"]}
]);
addTopics("maths","p1","9709","21","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w21_qp_13.pdf",[
 {question:1,topicIds:["9709-p1-1.2"]},{question:2,topicIds:["9709-p1-1.6"]},{question:3,topicIds:["9709-p1-1.7"]},{question:4,topicIds:["9709-p1-1.6"]},{question:5,topicIds:["9709-p1-1.3"]},
 {question:6,topicIds:["9709-p1-1.2"]},{question:7,topicIds:["9709-p1-1.5"]},{question:8,topicIds:["9709-p1-1.7","9709-p1-1.8"]},{question:9,topicIds:["9709-p1-1.3"]},{question:10,topicIds:["9709-p1-1.7"]}
]);
// Maths 9709 Paper 4 Mechanics: all three variants and all 20 questions.
addTopics("maths","p4","9709","21","w","41","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w21_qp_41.pdf",[
 {question:1,topicIds:["9709-p4-4.2"]},{question:2,topicIds:["9709-p4-4.3","9709-p4-4.5"]},{question:3,topicIds:["9709-p4-4.1"]},{question:4,topicIds:["9709-p4-4.1","9709-p4-4.4"]},
 {question:5,topicIds:["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"]},{question:6,topicIds:["9709-p4-4.2"]},{question:7,topicIds:["9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]}
]);
addTopics("maths","p4","9709","21","w","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w21_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.2"]},{question:2,topicIds:["9709-p4-4.4"]},{question:3,topicIds:["9709-p4-4.5"]},{question:4,topicIds:["9709-p4-4.2"]},
 {question:5,topicIds:["9709-p4-4.1","9709-p4-4.5"]},{question:6,topicIds:["9709-p4-4.1"]},{question:7,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.3","9709-p4-4.4"]}
]);
addTopics("maths","p4","9709","21","w","43","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w21_qp_43.pdf",[
 {question:1,topicIds:["9709-p4-4.2","9709-p4-4.3","9709-p4-4.4","9709-p4-4.5"]},{question:2,topicIds:["9709-p4-4.1"]},{question:3,topicIds:["9709-p4-4.2","9709-p4-4.5"]},
 {question:4,topicIds:["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"]},{question:5,topicIds:["9709-p4-4.2"]},{question:6,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"]}
]);
// Physics 9702 Paper 1: all 120 MCQs, classified against the question-level topic inventory.
addChapterTopics("21","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w21_qp_11.pdf",[
 [1],[1],[1],[7],[1],[2],[2],[3],[3],[3],
 [4],[4],[4],[4],[5],[4],[5],[5],[6],[6],
 [7],[7],[8],[7],[7],[8],[8],[8],[8],[9],
 [9],[9],[10],[9],[9],[10],[10],[10],[11],[11]
]);
addChapterTopics("21","w","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w21_qp_12.pdf",[
 [1],[1],[2],[7],[1],[2],[2],[3],[3],[3],
 [4],[4],[4],[4],[4],[5],[5],[5],[5],[5],
 [6],[6],[7],[8],[7],[7],[8],[8],[8],[8],
 [9],[9],[9],[10],[9],[10],[10],[10],[11],[11]
]);
addChapterTopics("21","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w21_qp_13.pdf",[
 [1],[1],[1],[7],[1],[2],[2],[3],[3],[3],
 [4],[4],[4],[4],[4],[4],[5],[5],[5],[6],
 [6],[7],[7],[8],[7],[7],[8],[8],[8],[8],
 [9],[9],[9],[10],[9],[10],[10],[11],[11],[11]
]);
// Paper 2 /22 already had Q1 and Q3–Q7; the paper and mark scheme confirm Q2 is the electric-field question.
addTopics("physics","p1-p2","9702","21","w","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w21_qp_22.pdf",[
 {question:2,topicIds:["9702-as-9.4","9702-as-9.5"]}
]);
// Paper 3: October/November 2021 had /31, /33, /34, /35 and /36. All five variants have two practical tasks.
addTopics("physics","p3","9702","21","w","31","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w21_qp_31.pdf",[{question:1,topicIds:p3skills1},{question:2,topicIds:p3skills2}]);
addTopics("physics","p3","9702","21","w","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w21_qp_33.pdf",[{question:1,topicIds:p3skills1},{question:2,topicIds:p3skills2}]);
addTopics("physics","p3","9702","21","w","34","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w21_qp_34.pdf",[{question:1,topicIds:p3skills1},{question:2,topicIds:p3skills2}]);
addTopics("physics","p3","9702","21","w","35","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w21_qp_35.pdf",[{question:1,topicIds:p3skills1},{question:2,topicIds:p3skills2}]);
addTopics("physics","p3","9702","21","w","36","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w21_qp_36.pdf",[{question:1,topicIds:p3skills1},{question:2,topicIds:p3skills2}]);


/* 2022 February/March AS completion: only catalogue-listed Pakistan variant /12 was published for Physics Paper 1. */
// 9702/12 has 40 MCQs; chapter assignments are checked against the per-question inventory.
addChapterTopics("22","m","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m22_qp_12.pdf",[
 [1],[1],[1],[1],[2],[2],[3],[3],[3],[3],
 [4],[4],[4],[4],[5],[5],[5],[6],[6],[7],
 [7],[7],[7],[8],[8],[8],[8],[8],[9],[9],
 [9],[9],[10],[10],[10],[10],[10],[11],[11],[11]
]);


/* 2023 October/November AS completion: all three regional variants of Maths P1 and Mechanics, plus the Pakistan Physics P1 variant. */
// 9709 Paper 1 Pure Mathematics 1: 11 questions per variant; question-level tags cross-checked against independent topic inventories.
addTopics("maths","p1","9709","23","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_qp_11.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},{question:2,topicIds:["9709-p1-1.1"]},{question:3,topicIds:["9709-p1-1.7"]},
 {question:4,topicIds:["9709-p1-1.2"]},{question:5,topicIds:["9709-p1-1.5"]},{question:6,topicIds:["9709-p1-1.4"]},
 {question:7,topicIds:["9709-p1-1.6"]},{question:8,topicIds:["9709-p1-1.4"]},{question:9,topicIds:["9709-p1-1.2"]},
 {question:10,topicIds:["9709-p1-1.7"]},{question:11,topicIds:["9709-p1-1.3"]}
]);
addTopics("maths","p1","9709","23","w","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},{question:2,topicIds:["9709-p1-1.5"]},{question:3,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:4,topicIds:["9709-p1-1.4"]},{question:5,topicIds:["9709-p1-1.6"]},{question:6,topicIds:["9709-p1-1.7"]},
 {question:7,topicIds:["9709-p1-1.5"]},{question:8,topicIds:["9709-p1-1.2"]},{question:9,topicIds:["9709-p1-1.4"]},
 {question:10,topicIds:["9709-p1-1.7"]},{question:11,topicIds:["9709-p1-1.3"]}
]);
addTopics("maths","p1","9709","23","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_qp_13.pdf",[
 {question:1,topicIds:["9709-p1-1.8"]},{question:2,topicIds:["9709-p1-1.3"]},{question:3,topicIds:["9709-p1-1.5"]},
 {question:4,topicIds:["9709-p1-1.6"]},{question:5,topicIds:["9709-p1-1.6"]},{question:6,topicIds:["9709-p1-1.7"]},
 {question:7,topicIds:["9709-p1-1.2"]},{question:8,topicIds:["9709-p1-1.7"]},{question:9,topicIds:["9709-p1-1.7"]},
 {question:10,topicIds:["9709-p1-1.4"]},{question:11,topicIds:["9709-p1-1.8"]}
]);
// 9709 Paper 4 Mechanics: all seven questions in each variant.
addTopics("maths","p4","9709","23","w","41","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_qp_41.pdf",[
 {question:1,topicIds:["9709-p4-4.5"]},{question:2,topicIds:["9709-p4-4.1"]},{question:3,topicIds:["9709-p4-4.2"]},
 {question:4,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.3","9709-p4-4.4","9709-p4-4.5"]},{question:5,topicIds:["9709-p4-4.1"]},
 {question:6,topicIds:["9709-p4-4.4","9709-p4-4.5"]},{question:7,topicIds:["9709-p4-4.2"]}
]);
addTopics("maths","p4","9709","23","w","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.5"]},{question:2,topicIds:["9709-p4-4.1"]},{question:3,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]},
 {question:4,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"]},{question:5,topicIds:["9709-p4-4.2","9709-p4-4.3","9709-p4-4.5"]},
 {question:6,topicIds:["9709-p4-4.4","9709-p4-4.5"]},{question:7,topicIds:["9709-p4-4.2"]}
]);
addTopics("maths","p4","9709","23","w","43","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_qp_43.pdf",[
 {question:1,topicIds:["9709-p4-4.2"]},{question:2,topicIds:["9709-p4-4.2","9709-p4-4.3","9709-p4-4.4","9709-p4-4.5"]},{question:3,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"]},
 {question:4,topicIds:["9709-p4-4.5"]},{question:5,topicIds:["9709-p4-4.1"]},
 {question:6,topicIds:["9709-p4-4.2"]},{question:7,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]}
]);
// 9702 Paper 1 Pakistan variant: 40 MCQs. Chapter tags follow the question content and legacy AS syllabus structure.
addChapterTopics("23","w","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_12.pdf",[
 [1],[1],[1],[4],[2],[2],[3],[3],[3],[3],
 [4],[4],[4],[4],[5],[5],[5],[6],[6],[7],
 [7],[7],[7],[7],[8],[8],[8],[8],[8],[9],
 [9],[9],[10],[10],[10],[10],[10],[11],[11],[11]
]);


/* 2023 February/March AS gap closure: the Pakistan-region variants for Maths P1, Mechanics and Physics P1. */
// 9709/12 Pure Mathematics 1: all 11 questions, tagged to the existing P1 topic taxonomy.
addTopics("maths","p1","9709","23","m","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m23_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.1"]},{question:2,topicIds:["9709-p1-1.1"]},{question:3,topicIds:["9709-p1-1.7"]},
 {question:4,topicIds:["9709-p1-1.6"]},{question:5,topicIds:["9709-p1-1.3"]},{question:6,topicIds:["9709-p1-1.6"]},
 {question:7,topicIds:["9709-p1-1.5"]},{question:8,topicIds:["9709-p1-1.4"]},{question:9,topicIds:["9709-p1-1.2"]},
 {question:10,topicIds:["9709-p1-1.7"]},{question:11,topicIds:["9709-p1-1.3"]}
]);
// 9709/42 Mechanics: all seven questions, including genuinely mixed mechanics topics.
addTopics("maths","p4","9709","23","m","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m23_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]},
 {question:2,topicIds:["9709-p4-4.2"]},
 {question:3,topicIds:["9709-p4-4.2"]},
 {question:4,topicIds:["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"]},
 {question:5,topicIds:["9709-p4-4.1"]},
 {question:6,topicIds:["9709-p4-4.1","9709-p4-4.4"]},
 {question:7,topicIds:["9709-p4-4.2","9709-p4-4.3","9709-p4-4.5"]}
]);
// 9702/12 Physics P1: all 40 MCQs, mapped to the current AS chapter tree.
addChapterTopics("23","m","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m23_qp_12.pdf",[
 [1],[1],[1],[3],[2],[2],[3],[3],[3],[3],
 [4],[4],[4],[4],[4],[5],[5],[6],[6],[7],
 [7],[7],[7],[7],[8],[8],[8],[8],[8],[9],
 [9],[9],[9],[10],[10],[10],[10],[11],[11],[11]
]);

/*
 * February/March 2026 AS gap closure — released Pakistan-region components.
 * Exact QP/MS covers and final numbered questions were checked before mapping.
 */

// 9709/12 Pure Mathematics 1 — eleven questions.
addTopics("maths","p1","9709","26","m","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m26_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.7"]},
 {question:2,topicIds:["9709-p1-1.4"]},
 {question:3,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:4,topicIds:["9709-p1-1.2"]},
 {question:5,topicIds:["9709-p1-1.5"]},
 {question:6,topicIds:["9709-p1-1.3"]},
 {question:7,topicIds:["9709-p1-1.2","9709-p1-1.8"]},
 {question:8,topicIds:["9709-p1-1.6"]},
 {question:9,topicIds:["9709-p1-1.1"]},
 {question:10,topicIds:["9709-p1-1.6"]},
 {question:11,topicIds:["9709-p1-1.3","9709-p1-1.7","9709-p1-1.8"]}
]);

// 9709/42 Mechanics — seven questions.
addTopics("maths","p4","9709","26","m","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m26_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.1","9709-p4-4.5"]},
 {question:2,topicIds:["9709-p4-4.2"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.5"]},
 {question:5,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"]},
 {question:6,topicIds:["9709-p4-4.2","9709-p4-4.3","9709-p4-4.5"]},
 {question:7,topicIds:["9709-p4-4.2"]}
]);

// 9702/12 Physics P1 — forty MCQs, classified against the existing AS theory chapters.
addChapterTopics("26","m","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m26_qp_12.pdf",[
 [1],[1],[1],[2],[2,7],[2,3],[2],[3],[3],[3],
 [3],[3],[3],[4],[4],[4],[4],[5],[5],[5],
 [5],[6],[6],[7],[7,8],[7],[8],[7],[8],[8],
 [8],[9],[9],[9],[10],[10],[10],[11],[11],[11]
]);

// 9702/22 Physics P2 — seven structured questions.
addChapterTopics("26","m","22","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m26_qp_22.pdf",[
 [1,3],[3,4,5],[5],[2,4,6],[7,8],[9,10],[11]
]);

// 9702/33 Physics P3 — two practical investigations using the existing practical-skills taxonomy.
addTopics("physics","p3","9702","26","m","33","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m26_qp_33.pdf",[
 {question:1,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]},
 {question:2,topicIds:["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]}
]);


// 2019 AS topical expansion — first verified component.
// Cambridge 9709/11 May/June 2019 QP and matching MS inspected.
// Question numbers only are stored; no paper wording is reproduced.
addTopics("maths","p1","9709","19","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_qp_11.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.3","9709-p1-1.7"]},
 {question:3,topicIds:["9709-p1-1.4"]},
 {question:4,topicIds:["9709-p1-1.3"]},
 {question:5,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:6,topicIds:["9709-p1-1.5"]},
 {question:7,topicIds:[],legacyReason:"Three-dimensional vector methods are not part of the current 9709 AS P1 topic taxonomy.",mappingLevel:"legacy"},
 {question:8,topicIds:["9709-p1-1.6"]},
 {question:9,topicIds:["9709-p1-1.2","9709-p1-1.5"]},
 {question:10,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:11,topicIds:["9709-p1-1.7","9709-p1-1.8"]}
]);


// 9709/12/M/J/19 — all eleven numbered questions reviewed against the QP and matching MS.
addTopics("maths","p1","9709","19","s","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.3"]},
 {question:3,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:4,topicIds:["9709-p1-1.5"]},
 {question:5,topicIds:["9709-p1-1.4"]},
 {question:6,topicIds:["9709-p1-1.5"]},
 {question:7,topicIds:["9709-p1-1.2"]},
 {question:8,topicIds:[],legacyReason:"Vector methods are explicitly outside the current 9709 AS P1 topic scope.",mappingLevel:"legacy"},
 {question:9,topicIds:["9709-p1-1.3","9709-p1-1.7"]},
 {question:10,topicIds:["9709-p1-1.6"]},
 {question:11,topicIds:["9709-p1-1.7","9709-p1-1.8"]}
]);

 
// 9709/12/F/M/19 — ten numbered questions, reviewed against the exact QP and published matching MS.
addTopics("maths","p1","9709","19","m","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m19_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.8"]},
 {question:3,topicIds:["9709-p1-1.4"]},
 {question:4,topicIds:["9709-p1-1.7"]},
 {question:5,topicIds:[],legacyReason:"Three-dimensional vector methods are not part of the current 9709 AS P1 topic taxonomy.",mappingLevel:"legacy"},
 {question:6,topicIds:["9709-p1-1.6"]},
 {question:7,topicIds:["9709-p1-1.5"]},
 {question:8,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:9,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:10,topicIds:["9709-p1-1.3","9709-p1-1.7"]}
]);

 
// 9709/13/M/J/19 — ten numbered questions, checked against the exact QP and published matching MS.
addTopics("maths","p1","9709","19","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_qp_13.pdf",[
 {question:1,topicIds:["9709-p1-1.1"]},
 {question:2,topicIds:["9709-p1-1.6"]},
 {question:3,topicIds:["9709-p1-1.4"]},
 {question:4,topicIds:["9709-p1-1.2"]},
 {question:5,topicIds:["9709-p1-1.6"]},
 {question:6,topicIds:[],legacyReason:"Three-dimensional vector methods are not part of the current 9709 AS P1 topic taxonomy.",mappingLevel:"legacy"},
 {question:7,topicIds:["9709-p1-1.3"]},
 {question:8,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:9,topicIds:["9709-p1-1.5"]},
 {question:10,topicIds:["9709-p1-1.7","9709-p1-1.8"]}
]);

 
// 9709/11/O/N/19 — eleven numbered questions, reviewed against the exact QP and matching published MS.
addTopics("maths","p1","9709","19","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w19_qp_11.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.7"]},
 {question:3,topicIds:["9709-p1-1.3","9709-p1-1.7"]},
 {question:4,topicIds:["9709-p1-1.6"]},
 {question:5,topicIds:["9709-p1-1.5"]},
 {question:6,topicIds:["9709-p1-1.3","9709-p1-1.7"]},
 {question:7,topicIds:["9709-p1-1.2"]},
 {question:8,topicIds:["9709-p1-1.4"]},
 {question:9,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:10,topicIds:[],legacyReason:"Three-dimensional vector methods are not part of the current 9709 AS P1 topic taxonomy.",mappingLevel:"legacy"},
 {question:11,topicIds:["9709-p1-1.1","9709-p1-1.8"]}
]);

 
// 9709/12/O/N/19 — ten numbered questions, reviewed against the exact QP and matching published MS.
addTopics("maths","p1","9709","19","w","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w19_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.3"]},
 {question:3,topicIds:["9709-p1-1.8"]},
 {question:4,topicIds:["9709-p1-1.4"]},
 {question:5,topicIds:["9709-p1-1.7"]},
 {question:6,topicIds:["9709-p1-1.5"]},
 {question:7,topicIds:[],legacyReason:"Three-dimensional vector methods are not part of the current 9709 AS P1 topic taxonomy.",mappingLevel:"legacy"},
 {question:8,topicIds:["9709-p1-1.6"]},
 {question:9,topicIds:["9709-p1-1.1","9709-p1-1.2","9709-p1-1.7"]},
 {question:10,topicIds:["9709-p1-1.7","9709-p1-1.8"]}
]);

 
// 9709/13/O/N/19 — eleven numbered questions, reviewed against the exact QP and matching published MS.
addTopics("maths","p1","9709","19","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w19_qp_13.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:3,topicIds:["9709-p1-1.7"]},
 {question:4,topicIds:["9709-p1-1.4"]},
 {question:5,topicIds:["9709-p1-1.7"]},
 {question:6,topicIds:["9709-p1-1.1","9709-p1-1.3"]},
 {question:7,topicIds:["9709-p1-1.5"]},
 {question:8,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:9,topicIds:["9709-p1-1.6"]},
 {question:10,topicIds:[],legacyReason:"Three-dimensional vector methods are not part of the current 9709 AS P1 topic taxonomy.",mappingLevel:"legacy"},
 {question:11,topicIds:["9709-p1-1.7","9709-p1-1.8"]}
]);

 
// 9709/42/F/M/19 — seven numbered questions, reviewed against the exact QP and matching published MS.
addTopics("maths","p4","9709","19","m","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m19_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.1"]},
 {question:2,topicIds:["9709-p4-4.2"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:5,topicIds:["9709-p4-4.2"]},
 {question:6,topicIds:["9709-p4-4.2"]},
 {question:7,topicIds:["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"]}
]);

 
// 9709/41/M/J/19 — six numbered questions, reviewed against the exact QP and matching published MS.
addTopics("maths","p4","9709","19","s","41","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_qp_41.pdf",[
 {question:1,topicIds:["9709-p4-4.1"]},
 {question:2,topicIds:["9709-p4-4.2"]},
 {question:3,topicIds:["9709-p4-4.1","9709-p4-4.5"]},
 {question:4,topicIds:["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"]},
 {question:5,topicIds:["9709-p4-4.2"]},
 {question:6,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]}
]);

 
// 9709/42/M/J/19 — seven numbered questions, reviewed against the exact QP and matching published MS.
addTopics("maths","p4","9709","19","s","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.1"]},
 {question:2,topicIds:["9709-p4-4.2"]},
 {question:3,topicIds:["9709-p4-4.1","9709-p4-4.5"]},
 {question:4,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:5,topicIds:["9709-p4-4.2","9709-p4-4.4"]},
 {question:6,topicIds:["9709-p4-4.1","9709-p4-4.5"]},
 {question:7,topicIds:["9709-p4-4.2"]}
]);

 
// 9709/43/M/J/19 — six numbered questions, reviewed against the exact QP and matching published MS.
addTopics("maths","p4","9709","19","s","43","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_qp_43.pdf",[
 {question:1,topicIds:["9709-p4-4.2"]},
 {question:2,topicIds:["9709-p4-4.1"]},
 {question:3,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:4,topicIds:["9709-p4-4.2","9709-p4-4.4"]},
 {question:5,topicIds:["9709-p4-4.1","9709-p4-4.5"]},
 {question:6,topicIds:["9709-p4-4.2"]}
]);

 
// 9709/41/O/N/19 — seven numbered questions, reviewed against the exact QP and matching published MS.
addTopics("maths","p4","9709","19","w","41","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w19_qp_41.pdf",[
 {question:1,topicIds:["9709-p4-4.5"]},
 {question:2,topicIds:["9709-p4-4.5"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.2","9709-p4-4.4"]},
 {question:5,topicIds:["9709-p4-4.1","9709-p4-4.4"]},
 {question:6,topicIds:["9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]},
 {question:7,topicIds:["9709-p4-4.2"]}
]);

 
// 9709/42/O/N/19 — seven numbered questions, reviewed against the exact QP and matching published MS.
addTopics("maths","p4","9709","19","w","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w19_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.2"]},
 {question:2,topicIds:["9709-p4-4.2"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.5"]},
 {question:5,topicIds:["9709-p4-4.2"]},
 {question:6,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"]},
 {question:7,topicIds:["9709-p4-4.2","9709-p4-4.4"]}
]);

 
// 9709/43/O/N/19 — seven numbered questions, reviewed against the exact QP and matching published MS.
addTopics("maths","p4","9709","19","w","43","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w19_qp_43.pdf",[
 {question:1,topicIds:["9709-p4-4.1"]},
 {question:2,topicIds:["9709-p4-4.5"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.2"]},
 {question:5,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:6,topicIds:["9709-p4-4.2"]},
 {question:7,topicIds:["9709-p4-4.2","9709-p4-4.4"]}
]);



// 9709/12/F/M/18 — 11 questions, 75 marks; Q7 uses legacy vector methods absent from the current 2026–2027 P1 taxonomy.
addTopics("maths","p1","9709","18","m","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m18_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.8"]},
 {question:2,topicIds:["9709-p1-1.6"]},
 {question:3,topicIds:["9709-p1-1.6"]},
 {question:4,topicIds:["9709-p1-1.3","9709-p1-1.5"]},
 {question:5,topicIds:["9709-p1-1.5"]},
 {question:6,topicIds:["9709-p1-1.4"]},
 {question:7,topicIds:[],mappingLevel:"legacy",legacyReason:"Three-dimensional vector methods are present in the 2018 paper but are not a topic in the current 2026–2027 9709 P1 taxonomy."},
 {question:8,topicIds:["9709-p1-1.7"]},
 {question:9,topicIds:["9709-p1-1.2","9709-p1-1.7"]},
 {question:10,topicIds:["9709-p1-1.2","9709-p1-1.7"]},
 {question:11,topicIds:["9709-p1-1.7","9709-p1-1.8"]}
]);



// 9709/12/F/M/17 — ten questions, 75 marks; Q6 three-dimensional vectors retained as legacy/off-syllabus.
addTopics("maths","p1","9709","17","m","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m17_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.1"]},
 {question:2,topicIds:["9709-p1-1.6"]},
 {question:3,topicIds:["9709-p1-1.7"]},
 {question:4,topicIds:["9709-p1-1.4"]},
 {question:5,topicIds:["9709-p1-1.5"]},
 {question:6,topicIds:[],mappingLevel:"legacy",legacyReason:"Three-dimensional vector methods are present in the 2017 paper but are not a topic in the current 2026–2027 9709 P1 taxonomy."},
 {question:7,topicIds:["9709-p1-1.6","9709-p1-1.7"]},
 {question:8,topicIds:["9709-p1-1.2"]},
 {question:9,topicIds:["9709-p1-1.2","9709-p1-1.7"]},
 {question:10,topicIds:["9709-p1-1.7","9709-p1-1.8"]}
]);

// 9709/11/M/J/17 — ten questions, 75 marks; Q2 three-dimensional vectors retained as legacy/off-syllabus.
addTopics("maths","p1","9709","17","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_11.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:[],mappingLevel:"legacy",legacyReason:"Three-dimensional vector methods are present in the 2017 paper but are not a topic in the current 2026–2027 9709 P1 taxonomy."},
 {question:3,topicIds:["9709-p1-1.5"]},
 {question:4,topicIds:["9709-p1-1.6"]},
 {question:5,topicIds:["9709-p1-1.3","9709-p1-1.5"]},
 {question:6,topicIds:["9709-p1-1.7"]},
 {question:7,topicIds:["9709-p1-1.1","9709-p1-1.8"]},
 {question:8,topicIds:["9709-p1-1.4"]},
 {question:9,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:10,topicIds:["9709-p1-1.7","9709-p1-1.8"]}
]);

// 9709/12/M/J/17 — ten questions, 75 marks; Q8 three-dimensional vectors retained as legacy/off-syllabus.
addTopics("maths","p1","9709","17","s","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.3"]},
 {question:3,topicIds:["9709-p1-1.5"]},
 {question:4,topicIds:["9709-p1-1.4"]},
 {question:5,topicIds:["9709-p1-1.7"]},
 {question:6,topicIds:["9709-p1-1.8"]},
 {question:7,topicIds:["9709-p1-1.6"]},
 {question:8,topicIds:[],mappingLevel:"legacy",legacyReason:"Three-dimensional vector methods are present in the 2017 paper but are not a topic in the current 2026–2027 9709 P1 taxonomy."},
 {question:9,topicIds:["9709-p1-1.1","9709-p1-1.7"]},
 {question:10,topicIds:["9709-p1-1.2","9709-p1-1.5"]}
]);

// 9709/13/M/J/17 — eleven questions, 75 marks; Q4 three-dimensional vectors retained as legacy/off-syllabus.
addTopics("maths","p1","9709","17","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_13.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.6"]},
 {question:3,topicIds:["9709-p1-1.1"]},
 {question:4,topicIds:[],mappingLevel:"legacy",legacyReason:"Three-dimensional vector methods are present in the 2017 paper but are not a topic in the current 2026–2027 9709 P1 taxonomy."},
 {question:5,topicIds:["9709-p1-1.5"]},
 {question:6,topicIds:["9709-p1-1.7"]},
 {question:7,topicIds:["9709-p1-1.4"]},
 {question:8,topicIds:["9709-p1-1.3"]},
 {question:9,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:10,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:11,topicIds:["9709-p1-1.6","9709-p1-1.7","9709-p1-1.8"]}
]);

// 9709/41/M/J/17 — seven questions, 50 marks; exact QP and matching published MS inspected.
addTopics("maths","p4","9709","17","s","41","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_41.pdf",[
 {question:1,topicIds:["9709-p4-4.5"]},
 {question:2,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.5"]},
 {question:5,topicIds:["9709-p4-4.2"]},
 {question:6,topicIds:["9709-p4-4.2"]},
 {question:7,topicIds:["9709-p4-4.1","9709-p4-4.4"]}
]);

// 9709/42/M/J/17 — six questions, 50 marks; exact QP and matching published MS inspected.
addTopics("maths","p4","9709","17","s","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.5"]},
 {question:2,topicIds:["9709-p4-4.2","9709-p4-4.5"]},
 {question:3,topicIds:["9709-p4-4.2"]},
 {question:4,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:5,topicIds:["9709-p4-4.1"]},
 {question:6,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]}
]);

// 9709/11/O/N/17 — ten questions, 75 marks; Q8 vectors retained as legacy/off-syllabus.
addTopics("maths","p1","9709","17","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_qp_11.pdf",[
 {question:1,topicIds:["9709-p1-1.7"]},
 {question:2,topicIds:["9709-p1-1.7"]},
 {question:3,topicIds:["9709-p1-1.6"]},
 {question:4,topicIds:["9709-p1-1.7"]},
 {question:5,topicIds:["9709-p1-1.4"]},
 {question:6,topicIds:["9709-p1-1.1","9709-p1-1.3"]},
 {question:7,topicIds:["9709-p1-1.5"]},
 {question:8,topicIds:[],mappingLevel:"legacy",legacyReason:"Three-dimensional vector methods are present in the 2017 paper but are not a topic in the current 2026–2027 9709 P1 taxonomy."},
 {question:9,topicIds:["9709-p1-1.2"]},
 {question:10,topicIds:["9709-p1-1.8"]}
]);

// 9709/12/O/N/17 — ten questions, 75 marks; Q9 vectors retained as legacy/off-syllabus.
addTopics("maths","p1","9709","17","w","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.2"]},
 {question:3,topicIds:["9709-p1-1.6"]},
 {question:4,topicIds:["9709-p1-1.4"]},
 {question:5,topicIds:["9709-p1-1.5"]},
 {question:6,topicIds:["9709-p1-1.2","9709-p1-1.5"]},
 {question:7,topicIds:["9709-p1-1.1","9709-p1-1.3"]},
 {question:8,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:9,topicIds:[],mappingLevel:"legacy",legacyReason:"Vector methods are present in the 2017 paper but are not a topic in the current 2026–2027 9709 P1 taxonomy."},
 {question:10,topicIds:["9709-p1-1.7","9709-p1-1.8"]}
]);

// 9709/13/O/N/17 — eleven questions, 75 marks; Q9 vectors retained as legacy/off-syllabus.
addTopics("maths","p1","9709","17","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_qp_13.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.1","9709-p1-1.3"]},
 {question:3,topicIds:["9709-p1-1.6"]},
 {question:4,topicIds:["9709-p1-1.7"]},
 {question:5,topicIds:["9709-p1-1.5"]},
 {question:6,topicIds:["9709-p1-1.2"]},
 {question:7,topicIds:["9709-p1-1.4"]},
 {question:8,topicIds:["9709-p1-1.1","9709-p1-1.3","9709-p1-1.8"]},
 {question:9,topicIds:[],mappingLevel:"legacy",legacyReason:"Three-dimensional vector methods are present in the 2017 paper but are not a topic in the current 2026–2027 9709 P1 taxonomy."},
 {question:10,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:11,topicIds:["9709-p1-1.3","9709-p1-1.7"]}
]);

// 9709/41/O/N/17 — seven questions, 50 marks; exact QP and matching published MS inspected.
addTopics("maths","p4","9709","17","w","41","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_qp_41.pdf",[
 {question:1,topicIds:["9709-p4-4.2","9709-p4-4.4"]},
 {question:2,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:3,topicIds:["9709-p4-4.5"]},
 {question:4,topicIds:["9709-p4-4.2"]},
 {question:5,topicIds:["9709-p4-4.2"]},
 {question:6,topicIds:["9709-p4-4.1"]},
 {question:7,topicIds:["9709-p4-4.1","9709-p4-4.4"]}
]);

// 9709/43/M/J/17 — seven questions, 50 marks; exact QP and matching published MS inspected.
addTopics("maths","p4","9709","17","s","43","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_43.pdf",[
 {question:1,topicIds:["9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]},
 {question:2,topicIds:["9709-p4-4.1"]},
 {question:3,topicIds:["9709-p4-4.2"]},
 {question:4,topicIds:["9709-p4-4.2"]},
 {question:5,topicIds:["9709-p4-4.2"]},
 {question:6,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:7,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]}
]);

// 9709/42/F/M/17 — six questions, 50 marks; exact QP and matching published MS inspected.
addTopics("maths","p4","9709","17","m","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m17_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.5"]},
 {question:2,topicIds:["9709-p4-4.1"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]},
 {question:5,topicIds:["9709-p4-4.2"]},
 {question:6,topicIds:["9709-p4-4.2","9709-p4-4.4"]}
]);

// 9709/42/F/M/18 — seven questions, 50 marks; exact QP and matching published MS inspected.
addTopics("maths","p4","9709","18","m","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m18_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.4"]},
 {question:2,topicIds:["9709-p4-4.1"]},
 {question:3,topicIds:["9709-p4-4.5"]},
 {question:4,topicIds:["9709-p4-4.1"]},
 {question:5,topicIds:["9709-p4-4.2"]},
 {question:6,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:7,topicIds:["9709-p4-4.2"]}
]);

// 9709/41/M/J/18 — seven questions, 50 marks; exact QP and matching published MS inspected.
addTopics("maths","p4","9709","18","s","41","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_41.pdf",[
 {question:1,topicIds:["9709-p4-4.2"]},
 {question:2,topicIds:["9709-p4-4.1"]},
 {question:3,topicIds:["9709-p4-4.1","9709-p4-4.4"]},
 {question:4,topicIds:["9709-p4-4.2"]},
 {question:5,topicIds:["9709-p4-4.2"]},
 {question:6,topicIds:["9709-p4-4.5"]},
 {question:7,topicIds:["9709-p4-4.1","9709-p4-4.4"]}
]);

// 9709/42/M/J/18 — seven questions, 50 marks; exact QP and matching published MS inspected.
addTopics("maths","p4","9709","18","s","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.5"]},
 {question:2,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.2"]},
 {question:5,topicIds:["9709-p4-4.1"]},
 {question:6,topicIds:["9709-p4-4.2"]},
 {question:7,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]}
]);

// 9709/43/M/J/18 — seven questions, 50 marks; exact QP and matching published MS inspected.
addTopics("maths","p4","9709","18","s","43","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_43.pdf",[
 {question:1,topicIds:["9709-p4-4.2"]},
 {question:2,topicIds:["9709-p4-4.2"]},
 {question:3,topicIds:["9709-p4-4.1"]},
 {question:4,topicIds:["9709-p4-4.5"]},
 {question:5,topicIds:["9709-p4-4.1"]},
 {question:6,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:7,topicIds:["9709-p4-4.2"]}
]);

// 9709/41/O/N/18 — seven questions, 50 marks; exact QP and matching published MS inspected.
addTopics("maths","p4","9709","18","w","41","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_41.pdf",[
 {question:1,topicIds:["9709-p4-4.2","9709-p4-4.4"]},
 {question:2,topicIds:["9709-p4-4.4","9709-p4-4.5"]},
 {question:3,topicIds:["9709-p4-4.5"]},
 {question:4,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"]},
 {question:5,topicIds:["9709-p4-4.1"]},
 {question:6,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"]},
 {question:7,topicIds:["9709-p4-4.2"]}
]);

// 9709/42/O/N/18 — seven questions, 50 marks; exact QP and matching published MS inspected.
addTopics("maths","p4","9709","18","w","42","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_42.pdf",[
 {question:1,topicIds:["9709-p4-4.1"]},
 {question:2,topicIds:["9709-p4-4.1"]},
 {question:3,topicIds:["9709-p4-4.2"]},
 {question:4,topicIds:["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"]},
 {question:5,topicIds:["9709-p4-4.2"]},
 {question:6,topicIds:["9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]},
 {question:7,topicIds:["9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]}
]);

// 9709/43/O/N/18 — seven questions, 50 marks; exact QP and matching published MS inspected.
addTopics("maths","p4","9709","18","w","43","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_43.pdf",[
 {question:1,topicIds:["9709-p4-4.1"]},
 {question:2,topicIds:["9709-p4-4.1"]},
 {question:3,topicIds:["9709-p4-4.5"]},
 {question:4,topicIds:["9709-p4-4.2"]},
 {question:5,topicIds:["9709-p4-4.2","9709-p4-4.4"]},
 {question:6,topicIds:["9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]},
 {question:7,topicIds:["9709-p4-4.2"]}
]);






// 9709/11/M/J/18 — ten questions, 75 marks; Q7 uses legacy three-dimensional vector methods.
addTopics("maths","p1","9709","18","s","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_11.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.7"]},
 {question:3,topicIds:["9709-p1-1.8"]},
 {question:4,topicIds:["9709-p1-1.5"]},
 {question:5,topicIds:["9709-p1-1.3"]},
 {question:6,topicIds:["9709-p1-1.4"]},
 {question:7,topicIds:[],mappingLevel:"legacy",legacyReason:"Three-dimensional vector methods are present in the 2018 paper but are not a topic in the current 2026–2027 9709 P1 taxonomy."},
 {question:8,topicIds:["9709-p1-1.6"]},
 {question:9,topicIds:["9709-p1-1.2"]},
 {question:10,topicIds:["9709-p1-1.7","9709-p1-1.8"]}
]);

// 9709/12/M/J/18 — 11 questions, 75 marks; Q5's 3D vector geometry is legacy/off-syllabus.
addTopics("maths","p1","9709","18","s","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.1","9709-p1-1.3"]},
 {question:3,topicIds:["9709-p1-1.6"]},
 {question:4,topicIds:["9709-p1-1.2","9709-p1-1.5"]},
 {question:5,topicIds:[],mappingLevel:"legacy",legacyReason:"Three-dimensional vector methods are present in the 2018 paper but are not a topic in the current 2026–2027 9709 P1 taxonomy."},
 {question:6,topicIds:["9709-p1-1.4"]},
 {question:7,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:8,topicIds:["9709-p1-1.3"]},
 {question:9,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:10,topicIds:["9709-p1-1.5"]},
 {question:11,topicIds:["9709-p1-1.7","9709-p1-1.8"]}
]);

// 9709/13/M/J/18 — 11 questions, 75 marks; Q9's 3D vector geometry is legacy/off-syllabus.
addTopics("maths","p1","9709","18","s","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_13.pdf",[
 {question:1,topicIds:["9709-p1-1.1"]},
 {question:2,topicIds:["9709-p1-1.6"]},
 {question:3,topicIds:["9709-p1-1.6"]},
 {question:4,topicIds:["9709-p1-1.8"]},
 {question:5,topicIds:["9709-p1-1.4"]},
 {question:6,topicIds:["9709-p1-1.3"]},
 {question:7,topicIds:["9709-p1-1.5"]},
 {question:8,topicIds:["9709-p1-1.7"]},
 {question:9,topicIds:[],mappingLevel:"legacy",legacyReason:"Three-dimensional vector methods are present in the 2018 paper but are not a topic in the current 2026–2027 9709 P1 taxonomy."},
 {question:10,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:11,topicIds:["9709-p1-1.7","9709-p1-1.8"]}
]);

// 9709/11/O/N/18 — 11 questions, 75 marks; Q8's 3D vector geometry is legacy/off-syllabus.
addTopics("maths","p1","9709","18","w","11","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_11.pdf",[
 {question:1,topicIds:["9709-p1-1.1"]},
 {question:2,topicIds:["9709-p1-1.1","9709-p1-1.3"]},
 {question:3,topicIds:["9709-p1-1.3"]},
 {question:4,topicIds:["9709-p1-1.6"]},
 {question:5,topicIds:["9709-p1-1.5"]},
 {question:6,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:7,topicIds:["9709-p1-1.3","9709-p1-1.8"]},
 {question:8,topicIds:[],mappingLevel:"legacy",legacyReason:"Three-dimensional vector methods are present in the 2018 paper but are not a topic in the current 2026–2027 9709 P1 taxonomy."},
 {question:9,topicIds:["9709-p1-1.4"]},
 {question:10,topicIds:["9709-p1-1.7"]},
 {question:11,topicIds:["9709-p1-1.2"]}
]);

// 9709/12/O/N/18 — 11 questions, 75 marks; Q7's 3D vector geometry is legacy/off-syllabus.
addTopics("maths","p1","9709","18","w","12","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_12.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.8"]},
 {question:3,topicIds:["9709-p1-1.3","9709-p1-1.7"]},
 {question:4,topicIds:["9709-p1-1.5"]},
 {question:5,topicIds:["9709-p1-1.6"]},
 {question:6,topicIds:["9709-p1-1.5"]},
 {question:7,topicIds:[],mappingLevel:"legacy",legacyReason:"Three-dimensional vector methods are present in the 2018 paper but are not a topic in the current 2026–2027 9709 P1 taxonomy."},
 {question:8,topicIds:["9709-p1-1.4"]},
 {question:9,topicIds:["9709-p1-1.1","9709-p1-1.2"]},
 {question:10,topicIds:["9709-p1-1.3"]},
 {question:11,topicIds:["9709-p1-1.7","9709-p1-1.8"]}
]);

// 9709/13/O/N/18 — 11 questions, 75 marks; Q6's 3D vector geometry is legacy/off-syllabus.
addTopics("maths","p1","9709","18","w","13","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_13.pdf",[
 {question:1,topicIds:["9709-p1-1.6"]},
 {question:2,topicIds:["9709-p1-1.7"]},
 {question:3,topicIds:["9709-p1-1.4"]},
 {question:4,topicIds:["9709-p1-1.3"]},
 {question:5,topicIds:["9709-p1-1.6"]},
 {question:6,topicIds:[],mappingLevel:"legacy",legacyReason:"Three-dimensional vector methods are present in the 2018 paper but are not a topic in the current 2026–2027 9709 P1 taxonomy."},
 {question:7,topicIds:["9709-p1-1.5"]},
 {question:8,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:9,topicIds:["9709-p1-1.1","9709-p1-1.3"]},
 {question:10,topicIds:["9709-p1-1.7","9709-p1-1.8"]},
 {question:11,topicIds:["9709-p1-1.1","9709-p1-1.2"]}
]);


var api={version:1,records:records};
root.StudyHubTopicalQuestionMap=api;
if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
