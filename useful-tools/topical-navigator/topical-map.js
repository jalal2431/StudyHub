(function(root){
"use strict";
/*
 * First audited question-map slice.
 * Question-to-chapter classifications are based on the public Pastopic index
 * for 9702/22 May/June 2025. StudyHub stores metadata only, never question text.
 * The linked QP/MS PDFs come from the existing StudyHub paper catalogue.
 */
var source="https://pastopic.com/cambridge/physics-9702/papers/2025/may-june/22";
var records=[
 {subject:"physics",paperId:"p1-p2",code:"9702",year:"25",session:"s",component:"22",question:"1",chapterIds:["physics-as-1","physics-as-2","physics-as-5"],topicIds:[],mappingLevel:"chapter",source:source},
 {subject:"physics",paperId:"p1-p2",code:"9702",year:"25",session:"s",component:"22",question:"2",chapterIds:["physics-as-4"],topicIds:[],mappingLevel:"chapter",source:source},
 {subject:"physics",paperId:"p1-p2",code:"9702",year:"25",session:"s",component:"22",question:"3",chapterIds:["physics-as-7","physics-as-8"],topicIds:[],mappingLevel:"chapter",source:source},
 {subject:"physics",paperId:"p1-p2",code:"9702",year:"25",session:"s",component:"22",question:"4",chapterIds:["physics-as-3"],topicIds:[],mappingLevel:"chapter",source:source},
 {subject:"physics",paperId:"p1-p2",code:"9702",year:"25",session:"s",component:"22",question:"5",chapterIds:["physics-as-6"],topicIds:[],mappingLevel:"chapter",source:source},
 {subject:"physics",paperId:"p1-p2",code:"9702",year:"25",session:"s",component:"22",question:"6",chapterIds:["physics-as-9","physics-as-10"],topicIds:[],mappingLevel:"chapter",source:source},
 {subject:"physics",paperId:"p1-p2",code:"9702",year:"25",session:"s",component:"22",question:"7",chapterIds:["physics-as-11"],topicIds:[],mappingLevel:"chapter",source:source}
];
var api={version:1,records:records};
root.StudyHubTopicalQuestionMap=api;
if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
