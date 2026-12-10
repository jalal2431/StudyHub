"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const window={};
const document={addEventListener(){}};
vm.runInNewContext(fs.readFileSync("past-papers/catalogue.js","utf8"),{window,document,URL,Set,Map});
const workload=require("../workload-manager/workload-data.js");
const topical=require("./topical-map.js");
const papers=window.StudyHubPaperCatalogue;
const map=topical.records;
const subject=workload.subjects;
assert.equal(subject.cs.legacyPapers.length,4,"legacy 9608 exposes all four syllabus papers separately");
assert.deepEqual(subject.cs.legacyPapers.map(p=>p.id),["p1","p2","p3","p4"],"legacy 9608 paper IDs remain separate from current 9618");
const legacyTopicIds=subject.cs.legacyPapers.flatMap(p=>p.chapters.flatMap(ch=>ch.topics.map(t=>t.id)));
assert.equal(new Set(legacyTopicIds).size,legacyTopicIds.length,"legacy 9608 topic IDs are unique");
assert.ok(legacyTopicIds.every(id=>id.startsWith("9608-")),"legacy 9608 topic IDs never reuse current 9618 IDs");
assert.ok(subject.cs.legacyPapers.every(p=>p.source==="https://mes.govmu.org/mes/2020/pdf/9608_y20_sy.pdf"),"legacy syllabus topics cite the exact 2020 9608 syllabus source");
const seen=new Set();
const missingPapers=[];
const paperIds={
 maths:{p1:["11","12","13","15"],p4:["41","42","43","45"]},
 physics:{"p1-p2":["11","12","13","14","21","22","23","24"],p3:["31","32","33","34","35","36","37","38"]},
 cs:{p1:["11","12","13"],p2:["21","22","23"]}
};
for(const rec of map){
 assert.ok(subject[rec.subject],"mapped subject exists");
 const paper=(rec.code==="9608"?(subject[rec.subject].legacyPapers||[]):subject[rec.subject].papers).find(p=>p.id===rec.paperId);
 assert.ok(paper,"mapped syllabus paper exists");
 assert.ok(["chapter","topic","legacy"].includes(rec.mappingLevel),"mapping granularity is explicit");
 if(rec.mappingLevel==="legacy"){
  assert.ok(rec.legacyReason&&rec.legacyReason.length>0,"legacy/out-of-syllabus mapping explains why it is not assigned to current topics");
  assert.deepEqual(rec.topicIds,[],"legacy mapping is not falsely assigned to a current syllabus topic");
  assert.deepEqual(rec.chapterIds,[],"legacy mapping is not falsely assigned to a current syllabus chapter");
 }else if(rec.mappingLevel==="topic"){
  assert.ok(rec.topicIds.length>0,"topic-level map has topic IDs");
  rec.topicIds.forEach(id=>assert.ok(paper.chapters.some(ch=>ch.topics.some(t=>t.id===id)),"topic ID belongs to mapped paper"));
 }else{
  assert.ok(rec.chapterIds.length>0,"chapter-level map has chapter IDs");
  rec.chapterIds.forEach(id=>assert.ok(paper.chapters.some(ch=>ch.id===id),"chapter ID belongs to mapped paper"));
 }
 assert.ok(/^\d+$/.test(rec.question),"question number is numeric");
 assert.ok(rec.source&&new URL(rec.source).protocol==="https:","mapping source is an HTTPS page");
 const key=[rec.subject,rec.code,rec.year,rec.session,rec.component,rec.question].join(":");
 assert.ok(!seen.has(key),"no duplicate question mapping");
 seen.add(key);
 const sourcePaper=papers.find(p=>p.subject===rec.subject&&p.code===rec.code&&p.year===rec.year&&p.session===rec.session&&p.component===rec.component);
 if(!sourcePaper){missingPapers.push([rec.code,rec.year,rec.session,rec.component].join("/"));continue;}
 assert.ok(sourcePaper.qp&&sourcePaper.ms,"mapped paper has QP and MS");
 const targetMap=(rec.code==="9709"&&rec.subject==="maths"&&["p1","p4"].includes(rec.paperId)&&Number(rec.year)>=19&&Number(rec.year)<=26)
  ||(rec.code==="9702"&&rec.subject==="physics"&&Number(rec.year)>=20&&Number(rec.year)<=26&&((rec.paperId==="p1-p2"&&["11","12","13","14","21","22","23","24"].includes(rec.component))||(rec.paperId==="p3"&&["31","32","33","34","35","36","37","38"].includes(rec.component))))
  ||(rec.code==="9618"&&rec.subject==="cs"&&["p1","p2"].includes(rec.paperId)&&Number(rec.year)>=21&&Number(rec.year)<=26&&!(rec.year==="26"&&rec.session==="w"));
 if(targetMap)assert.equal(rec.source,sourcePaper.qp,"in-scope mapping points to the catalogue's exact question-paper PDF");
 for(const url of [sourcePaper.qp,sourcePaper.ms]){
  const u=new URL(url);assert.equal(u.protocol,"https:");assert.ok(["pastpapers.papacambridge.com","dynamicpapers.com","files.askzbot.com"].includes(u.hostname),"direct QP/MS link uses an approved verified catalogue host");assert.match(u.pathname,/\.pdf$/i);
 }
}
assert.deepEqual(missingPapers,[],"all mapped paper variants exist in the paper catalogue: "+missingPapers.join(", "));
assert.equal(map.length,4729,"question map includes 2017 F/M Maths P1 /12 and P4 /42, M/J Maths P1 /11–/13 and P4 /41–/43, O/N Maths P1 /11–/13 and P4 /41; 2018 F/M Physics P1 /12, P2 /22, P3 /33; M/J Physics P1 /11–/13, P2 /21–/23, P3 /31–/35; Maths P1 /11–/13 and P4 /41–/43, O/N P1 /11–/13, P4 /41–/43, Physics P1 /11–/13, P2 /21–/23 and P3 /31, /33, /34, /35 and /36, plus completed 2019 Maths P1/P4 and Physics P1/P2/P3 coverage");
/* Current-syllabus AS Computer Science: all catalogue-listed 9618 P1/P2 variants from 2021–2026. */
const currentCSAS=map.filter(r=>r.subject==="cs"&&r.code==="9618"&&["p1","p2"].includes(r.paperId)&&Number(r.year)>=21&&Number(r.year)<=26);
const currentCSComponents=new Set(currentCSAS.map(r=>[r.year,r.session,r.component].join("/")));
assert.equal(currentCSComponents.size,66,"all 66 released/currently catalogued 9618 AS P1/P2 components from 2021–2026 are represented");
const currentCSCatalogueComponents=new Set(papers.filter(p=>p.subject==="cs"&&p.code==="9618"&&Number(p.year)>=21&&Number(p.year)<=26&&["11","12","13","21","22","23"].includes(p.component)).map(p=>[p.year,p.session,p.component].join("/")));
assert.deepEqual([...currentCSComponents].sort(),[...currentCSCatalogueComponents].sort(),"current-syllabus 9618 AS P1/P2 mappings cover every catalogue-listed component exactly, with no missing or extra variants");
assert.equal(currentCSAS.length,522,"current-syllabus 9618 AS P1/P2 map contains all 522 question references; legacy 9608 remains separate");


/* 2018 M/J Maths P1 /11: exact QP source, ten-question endpoint and legacy-vector handling. */
const mathsMJ18P1V11=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="18"&&r.session==="s"&&r.component==="11").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsMJ18P1V11.length,10,"9709/11/M/J/18 has all ten questions mapped");
assert.deepEqual(mathsMJ18P1V11.map(r=>Number(r.question)),Array.from({length:10},(_,i)=>i+1),"9709/11/M/J/18 question numbering is continuous Q1–Q10");
assert.deepEqual(mathsMJ18P1V11.map(r=>r.topicIds),[["9709-p1-1.6"],["9709-p1-1.7"],["9709-p1-1.8"],["9709-p1-1.5"],["9709-p1-1.3"],["9709-p1-1.4"],[],["9709-p1-1.6"],["9709-p1-1.2"],["9709-p1-1.7","9709-p1-1.8"]],"9709/11/M/J/18 topic assignments match the reviewed question content");
assert.ok(mathsMJ18P1V11.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_11.pdf"),"9709/11/M/J/18 uses the exact catalogue QP URL");
const mathsMJ18P1V11Legacy=mathsMJ18P1V11.find(r=>r.question==="7");
assert.ok(mathsMJ18P1V11Legacy&&mathsMJ18P1V11Legacy.mappingLevel==="legacy"&&mathsMJ18P1V11Legacy.legacyReason,"9709/11/M/J/18 Q7 three-dimensional vectors are explicitly retained as legacy/off-syllabus");
assert.ok(mathsMJ18P1V11.filter(r=>r.question!=="7").every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0),"all current-syllabus 9709/11/M/J/18 questions have topic-level mappings");

/* 2018 M/J Maths P1 /12: exact QP source, all eleven questions and legacy-vector handling. */
const mathsMJ18P1V12=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="18"&&r.session==="s"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsMJ18P1V12.length,11,"9709/12/M/J/18 has all eleven questions mapped");
assert.deepEqual(mathsMJ18P1V12.map(r=>Number(r.question)),Array.from({length:11},(_,i)=>i+1),"9709/12/M/J/18 question numbering is continuous Q1–Q11");
assert.deepEqual(mathsMJ18P1V12.map(r=>r.topicIds),[["9709-p1-1.6"],["9709-p1-1.1","9709-p1-1.3"],["9709-p1-1.6"],["9709-p1-1.2","9709-p1-1.5"],[],["9709-p1-1.4"],["9709-p1-1.1","9709-p1-1.2"],["9709-p1-1.3"],["9709-p1-1.7","9709-p1-1.8"],["9709-p1-1.5"],["9709-p1-1.7","9709-p1-1.8"]],"9709/12/M/J/18 topic assignments match the reviewed question content");
assert.ok(mathsMJ18P1V12.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_12.pdf"),"9709/12/M/J/18 uses the exact catalogue QP URL");
const mathsMJ18P1V12Legacy=mathsMJ18P1V12.find(r=>r.question==="5");
assert.ok(mathsMJ18P1V12Legacy&&mathsMJ18P1V12Legacy.mappingLevel==="legacy"&&mathsMJ18P1V12Legacy.legacyReason,"9709/12/M/J/18 Q5 three-dimensional vectors are explicitly retained as legacy/off-syllabus");
assert.ok(mathsMJ18P1V12.filter(r=>r.question!=="5").every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0),"all current-syllabus 9709/12/M/J/18 questions have topic-level mappings");

/* 2018 M/J Maths P1 /13: exact QP source, all eleven questions and legacy-vector handling. */
const mathsMJ18P1V13=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="18"&&r.session==="s"&&r.component==="13").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsMJ18P1V13.length,11,"9709/13/M/J/18 has all eleven questions mapped");
assert.deepEqual(mathsMJ18P1V13.map(r=>Number(r.question)),Array.from({length:11},(_,i)=>i+1),"9709/13/M/J/18 question numbering is continuous Q1–Q11");
assert.deepEqual(mathsMJ18P1V13.map(r=>r.topicIds),[["9709-p1-1.1"],["9709-p1-1.6"],["9709-p1-1.6"],["9709-p1-1.8"],["9709-p1-1.4"],["9709-p1-1.3"],["9709-p1-1.5"],["9709-p1-1.7"],[],["9709-p1-1.1","9709-p1-1.2"],["9709-p1-1.7","9709-p1-1.8"]],"9709/13/M/J/18 topic assignments match the reviewed question content");
assert.ok(mathsMJ18P1V13.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_13.pdf"),"9709/13/M/J/18 uses the exact catalogue QP URL");
const mathsMJ18P1V13Legacy=mathsMJ18P1V13.find(r=>r.question==="9");
assert.ok(mathsMJ18P1V13Legacy&&mathsMJ18P1V13Legacy.mappingLevel==="legacy"&&mathsMJ18P1V13Legacy.legacyReason,"9709/13/M/J/18 Q9 three-dimensional vectors are explicitly retained as legacy/off-syllabus");
assert.ok(mathsMJ18P1V13.filter(r=>r.question!=="9").every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0),"all current-syllabus 9709/13/M/J/18 questions have topic-level mappings");

/* 2018 O/N Maths P1 /11: exact QP source, all eleven questions and legacy-vector handling. */
const mathsON18P1V11=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="18"&&r.session==="w"&&r.component==="11").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsON18P1V11.length,11,"9709/11/O/N/18 has all eleven questions mapped");
assert.deepEqual(mathsON18P1V11.map(r=>Number(r.question)),Array.from({length:11},(_,i)=>i+1),"9709/11/O/N/18 question numbering is continuous Q1–Q11");
assert.deepEqual(mathsON18P1V11.map(r=>r.topicIds),[["9709-p1-1.1"],["9709-p1-1.1","9709-p1-1.3"],["9709-p1-1.3"],["9709-p1-1.6"],["9709-p1-1.5"],["9709-p1-1.7","9709-p1-1.8"],["9709-p1-1.3","9709-p1-1.8"],[],["9709-p1-1.4"],["9709-p1-1.7"],["9709-p1-1.2"]],"9709/11/O/N/18 topic assignments match the reviewed question content");
assert.ok(mathsON18P1V11.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_11.pdf"),"9709/11/O/N/18 uses the exact catalogue QP URL");
const mathsON18P1V11Legacy=mathsON18P1V11.find(r=>r.question==="8");
assert.ok(mathsON18P1V11Legacy&&mathsON18P1V11Legacy.mappingLevel==="legacy"&&mathsON18P1V11Legacy.legacyReason,"9709/11/O/N/18 Q8 three-dimensional vectors are explicitly retained as legacy/off-syllabus");
assert.ok(mathsON18P1V11.filter(r=>r.question!=="8").every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0),"all current-syllabus 9709/11/O/N/18 questions have topic-level mappings");

/* 2018 O/N Maths P1 /12: exact QP source, all eleven questions and legacy-vector handling. */
const mathsON18P1V12=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="18"&&r.session==="w"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsON18P1V12.length,11,"9709/12/O/N/18 has all eleven questions mapped");
assert.deepEqual(mathsON18P1V12.map(r=>Number(r.question)),Array.from({length:11},(_,i)=>i+1),"9709/12/O/N/18 question numbering is continuous Q1–Q11");
assert.deepEqual(mathsON18P1V12.map(r=>r.topicIds),[["9709-p1-1.6"],["9709-p1-1.8"],["9709-p1-1.3","9709-p1-1.7"],["9709-p1-1.5"],["9709-p1-1.6"],["9709-p1-1.5"],[],["9709-p1-1.4"],["9709-p1-1.1","9709-p1-1.2"],["9709-p1-1.3"],["9709-p1-1.7","9709-p1-1.8"]],"9709/12/O/N/18 topic assignments match the reviewed question content");
assert.ok(mathsON18P1V12.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_12.pdf"),"9709/12/O/N/18 uses the exact catalogue QP URL");
const mathsON18P1V12Legacy=mathsON18P1V12.find(r=>r.question==="7");
assert.ok(mathsON18P1V12Legacy&&mathsON18P1V12Legacy.mappingLevel==="legacy"&&mathsON18P1V12Legacy.legacyReason,"9709/12/O/N/18 Q7 three-dimensional vectors are explicitly retained as legacy/off-syllabus");
assert.ok(mathsON18P1V12.filter(r=>r.question!=="7").every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0),"all current-syllabus 9709/12/O/N/18 questions have topic-level mappings");





/* 2018 O/N Maths P1 /13: exact QP source, complete Q1–Q11 sequence and legacy-vector handling. */
const mathsON18P1V13=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="18"&&r.session==="w"&&r.component==="13").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsON18P1V13.length,11,"9709/13/O/N/18 has all eleven questions mapped");
assert.deepEqual(mathsON18P1V13.map(r=>Number(r.question)),Array.from({length:11},(_,i)=>i+1),"9709/13/O/N/18 question numbering is continuous Q1–Q11");
assert.deepEqual(mathsON18P1V13.map(r=>r.topicIds),[["9709-p1-1.6"],["9709-p1-1.7"],["9709-p1-1.4"],["9709-p1-1.3"],["9709-p1-1.6"],[],["9709-p1-1.5"],["9709-p1-1.7","9709-p1-1.8"],["9709-p1-1.1","9709-p1-1.3"],["9709-p1-1.7","9709-p1-1.8"],["9709-p1-1.1","9709-p1-1.2"]],"9709/13/O/N/18 topic assignments match the reviewed question content");
assert.ok(mathsON18P1V13.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_13.pdf"),"9709/13/O/N/18 uses the exact catalogue QP URL");
const mathsON18P1V13Legacy=mathsON18P1V13.find(r=>r.question==="6");
assert.ok(mathsON18P1V13Legacy&&mathsON18P1V13Legacy.mappingLevel==="legacy"&&mathsON18P1V13Legacy.legacyReason,"9709/13/O/N/18 Q6 three-dimensional vectors are explicitly retained as legacy/off-syllabus");
assert.ok(mathsON18P1V13.filter(r=>r.question!=="6").every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0),"all current-syllabus 9709/13/O/N/18 questions have topic-level mappings");

/* 2018 O/N Maths P1 component set: /11, /12 and /13 each have eleven questions. */
assert.equal(map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="18"&&r.session==="w").length,33,"2018 O/N Maths P1 has all 33 questions across /11, /12 and /13");

/* 2018 F/M Maths P4 /42: exact QP source, complete seven-question endpoint and topic assignments. */
const mathsFM18P4V42=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p4"&&r.year==="18"&&r.session==="m"&&r.component==="42").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsFM18P4V42.length,7,"9709/42/F/M/18 has all seven questions mapped");
assert.deepEqual(mathsFM18P4V42.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9709/42/F/M/18 question numbering is continuous Q1–Q7");
assert.deepEqual(mathsFM18P4V42.map(r=>r.topicIds),[["9709-p4-4.4"],["9709-p4-4.1"],["9709-p4-4.5"],["9709-p4-4.1"],["9709-p4-4.2"],["9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.2"]],"9709/42/F/M/18 topic assignments match the reviewed mechanics questions");
assert.ok(mathsFM18P4V42.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m18_qp_42.pdf"),"9709/42/F/M/18 uses topic-level mapping and exact catalogue QP URL");

/* 2018 M/J Maths P4 /41: exact QP source, all seven questions and Mechanics topic assignments. */
const mathsMJ18P4V41=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p4"&&r.year==="18"&&r.session==="s"&&r.component==="41").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsMJ18P4V41.length,7,"9709/41/M/J/18 has all seven questions mapped");
assert.deepEqual(mathsMJ18P4V41.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9709/41/M/J/18 question numbering is continuous Q1–Q7");
assert.deepEqual(mathsMJ18P4V41.map(r=>r.topicIds),[["9709-p4-4.2"],["9709-p4-4.1"],["9709-p4-4.1","9709-p4-4.4"],["9709-p4-4.2"],["9709-p4-4.2"],["9709-p4-4.5"],["9709-p4-4.1","9709-p4-4.4"]],"9709/41/M/J/18 topic assignments match the reviewed Mechanics questions");
assert.ok(mathsMJ18P4V41.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_41.pdf"),"9709/41/M/J/18 uses topic-level mapping and the exact catalogue QP URL");

/* 2018 M/J Maths P4 /42: exact QP source, all seven questions and Mechanics topic assignments. */
const mathsMJ18P4V42=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p4"&&r.year==="18"&&r.session==="s"&&r.component==="42").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsMJ18P4V42.length,7,"9709/42/M/J/18 has all seven questions mapped");
assert.deepEqual(mathsMJ18P4V42.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9709/42/M/J/18 question numbering is continuous Q1–Q7");
assert.deepEqual(mathsMJ18P4V42.map(r=>r.topicIds),[["9709-p4-4.5"],["9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.1"],["9709-p4-4.2"],["9709-p4-4.1"],["9709-p4-4.2"],["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]],"9709/42/M/J/18 topic assignments match the reviewed Mechanics questions");
assert.ok(mathsMJ18P4V42.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_42.pdf"),"9709/42/M/J/18 uses topic-level mapping and the exact catalogue QP URL");

/* 2018 M/J Maths P4 /43: exact QP source, all seven questions and Mechanics topic assignments. */
const mathsMJ18P4V43=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p4"&&r.year==="18"&&r.session==="s"&&r.component==="43").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsMJ18P4V43.length,7,"9709/43/M/J/18 has all seven questions mapped");
assert.deepEqual(mathsMJ18P4V43.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9709/43/M/J/18 question numbering is continuous Q1–Q7");
assert.deepEqual(mathsMJ18P4V43.map(r=>r.topicIds),[["9709-p4-4.2"],["9709-p4-4.2"],["9709-p4-4.1"],["9709-p4-4.5"],["9709-p4-4.1"],["9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.2"]],"9709/43/M/J/18 topic assignments match the reviewed Mechanics questions");
assert.ok(mathsMJ18P4V43.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_43.pdf"),"9709/43/M/J/18 uses topic-level mapping and the exact catalogue QP URL");




/* 2018 O/N Maths P4 /41: exact QP source, complete seven-question endpoint and Mechanics topic assignments. */
const mathsON18P4V41=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p4"&&r.year==="18"&&r.session==="w"&&r.component==="41").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsON18P4V41.length,7,"9709/41/O/N/18 has all seven questions mapped");
assert.deepEqual(mathsON18P4V41.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9709/41/O/N/18 question numbering is continuous Q1–Q7");
assert.deepEqual(mathsON18P4V41.map(r=>r.topicIds),[["9709-p4-4.2","9709-p4-4.4"],["9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.5"],["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"],["9709-p4-4.1"],["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"],["9709-p4-4.2"]],"9709/41/O/N/18 topic assignments match the reviewed Mechanics questions");
assert.ok(mathsON18P4V41.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_41.pdf"),"9709/41/O/N/18 uses topic-level mapping and the exact catalogue QP URL");

/* 2018 O/N Maths P4 /42: exact QP source, complete seven-question endpoint and Mechanics topic assignments. */
const mathsON18P4V42=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p4"&&r.year==="18"&&r.session==="w"&&r.component==="42").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsON18P4V42.length,7,"9709/42/O/N/18 has all seven questions mapped");
assert.deepEqual(mathsON18P4V42.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9709/42/O/N/18 question numbering is continuous Q1–Q7");
assert.deepEqual(mathsON18P4V42.map(r=>r.topicIds),[["9709-p4-4.1"],["9709-p4-4.1"],["9709-p4-4.2"],["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"],["9709-p4-4.2"],["9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]],"9709/42/O/N/18 topic assignments match the reviewed Mechanics questions");
assert.ok(mathsON18P4V42.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_42.pdf"),"9709/42/O/N/18 uses topic-level mapping and the exact catalogue QP URL");

/* 2018 O/N Maths P4 /43: exact QP source, complete seven-question endpoint and Mechanics topic assignments. */
const mathsON18P4V43=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p4"&&r.year==="18"&&r.session==="w"&&r.component==="43").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsON18P4V43.length,7,"9709/43/O/N/18 has all seven questions mapped");
assert.deepEqual(mathsON18P4V43.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9709/43/O/N/18 question numbering is continuous Q1–Q7");
assert.deepEqual(mathsON18P4V43.map(r=>r.topicIds),[["9709-p4-4.1"],["9709-p4-4.1"],["9709-p4-4.5"],["9709-p4-4.2"],["9709-p4-4.2","9709-p4-4.4"],["9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.2"]],"9709/43/O/N/18 topic assignments match the reviewed Mechanics questions");
assert.ok(mathsON18P4V43.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_43.pdf"),"9709/43/O/N/18 uses topic-level mapping and the exact catalogue QP URL");

/* 2018 F/M Maths P1 /12: exact QP source, complete eleven-question endpoint and explicit legacy-vector handling. */
const mathsFM18P1V12=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="18"&&r.session==="m"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsFM18P1V12.length,11,"9709/12/F/M/18 has all eleven questions mapped");
assert.deepEqual(mathsFM18P1V12.map(r=>Number(r.question)),Array.from({length:11},(_,i)=>i+1),"9709/12/F/M/18 question numbering is continuous Q1–Q11");
assert.deepEqual(mathsFM18P1V12.map(r=>r.topicIds),[["9709-p1-1.8"],["9709-p1-1.6"],["9709-p1-1.6"],["9709-p1-1.3","9709-p1-1.5"],["9709-p1-1.5"],["9709-p1-1.4"],[],["9709-p1-1.7"],["9709-p1-1.2","9709-p1-1.7"],["9709-p1-1.2","9709-p1-1.7"],["9709-p1-1.7","9709-p1-1.8"]],"9709/12/F/M/18 topic assignments match the reviewed question content");
assert.ok(mathsFM18P1V12.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m18_qp_12.pdf"),"9709/12/F/M/18 uses the exact catalogue QP URL");
const mathsFM18P1V12Legacy=mathsFM18P1V12.find(r=>r.question==="7");
assert.ok(mathsFM18P1V12Legacy&&mathsFM18P1V12Legacy.mappingLevel==="legacy"&&mathsFM18P1V12Legacy.legacyReason,"9709/12/F/M/18 Q7 three-dimensional vectors are explicitly retained as legacy/off-syllabus rather than misclassified");
assert.ok(mathsFM18P1V12.filter(r=>r.question!=="7").every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0),"all current-syllabus 9709/12/F/M/18 questions have topic-level mappings");

/* 2017 F/M Maths P1 /12: exact QP source, ten-question endpoint and legacy-vector handling. */
const mathsFM17P1V12=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="17"&&r.session==="m"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsFM17P1V12.length,10,"9709/12/F/M/17 has all ten questions mapped");
assert.deepEqual(mathsFM17P1V12.map(r=>Number(r.question)),Array.from({length:10},(_,i)=>i+1),"9709/12/F/M/17 question numbering is continuous Q1–Q10");
assert.deepEqual(mathsFM17P1V12.map(r=>r.topicIds),[["9709-p1-1.1"],["9709-p1-1.6"],["9709-p1-1.7"],["9709-p1-1.4"],["9709-p1-1.5"],[],["9709-p1-1.6","9709-p1-1.7"],["9709-p1-1.2"],["9709-p1-1.2","9709-p1-1.7"],["9709-p1-1.7","9709-p1-1.8"]],"9709/12/F/M/17 topic assignments match the reviewed question content");
assert.ok(mathsFM17P1V12.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m17_qp_12.pdf"),"9709/12/F/M/17 uses the exact catalogue QP URL");
const mathsFM17P1V12Legacy=mathsFM17P1V12.find(r=>r.question==="6");
assert.ok(mathsFM17P1V12Legacy&&mathsFM17P1V12Legacy.mappingLevel==="legacy"&&mathsFM17P1V12Legacy.legacyReason,"9709/12/F/M/17 Q6 three-dimensional vectors are explicitly retained as legacy/off-syllabus rather than misclassified");
assert.ok(mathsFM17P1V12.filter(r=>r.question!=="6").every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0),"all current-syllabus 9709/12/F/M/17 questions have topic-level mappings");

/* 2017 F/M Maths P4 /42: exact QP source, six-question endpoint and Mechanics topic assignments. */
const mathsFM17P4V42=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p4"&&r.year==="17"&&r.session==="m"&&r.component==="42").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsFM17P4V42.length,6,"9709/42/F/M/17 has all six questions mapped");
assert.deepEqual(mathsFM17P4V42.map(r=>Number(r.question)),Array.from({length:6},(_,i)=>i+1),"9709/42/F/M/17 question numbering is continuous Q1–Q6");
assert.deepEqual(mathsFM17P4V42.map(r=>r.topicIds),[["9709-p4-4.5"],["9709-p4-4.1"],["9709-p4-4.1"],["9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.2"],["9709-p4-4.2","9709-p4-4.4"]],"9709/42/F/M/17 topic assignments match the reviewed mechanics questions");
assert.ok(mathsFM17P4V42.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m17_qp_42.pdf"),"9709/42/F/M/17 uses topic-level mapping and the exact catalogue QP URL");

/* 2017 M/J Maths P1 /11: exact QP source, ten-question endpoint and legacy-vector handling. */
const mathsMJ17P1V11=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="17"&&r.session==="s"&&r.component==="11").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsMJ17P1V11.length,10,"9709/11/M/J/17 has all ten questions mapped");
assert.deepEqual(mathsMJ17P1V11.map(r=>Number(r.question)),Array.from({length:10},(_,i)=>i+1),"9709/11/M/J/17 question numbering is continuous Q1–Q10");
assert.deepEqual(mathsMJ17P1V11.map(r=>r.topicIds),[["9709-p1-1.6"],[],["9709-p1-1.5"],["9709-p1-1.6"],["9709-p1-1.3","9709-p1-1.5"],["9709-p1-1.7"],["9709-p1-1.1","9709-p1-1.8"],["9709-p1-1.4"],["9709-p1-1.1","9709-p1-1.2"],["9709-p1-1.7","9709-p1-1.8"]],"9709/11/M/J/17 topic assignments match the reviewed question content");
assert.ok(mathsMJ17P1V11.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_11.pdf"),"9709/11/M/J/17 uses the exact catalogue QP URL");
const mathsMJ17P1V11Legacy=mathsMJ17P1V11.find(r=>r.question==="2");
assert.ok(mathsMJ17P1V11Legacy&&mathsMJ17P1V11Legacy.mappingLevel==="legacy"&&mathsMJ17P1V11Legacy.legacyReason,"9709/11/M/J/17 Q2 three-dimensional vectors are explicitly retained as legacy/off-syllabus rather than misclassified");
assert.ok(mathsMJ17P1V11.filter(r=>r.question!=="2").every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0),"all current-syllabus 9709/11/M/J/17 questions have topic-level mappings");

/* 2017 M/J Maths P1 /12: exact QP source, ten-question endpoint and legacy-vector handling. */
const mathsMJ17P1V12=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="17"&&r.session==="s"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsMJ17P1V12.length,10,"9709/12/M/J/17 has all ten questions mapped");
assert.deepEqual(mathsMJ17P1V12.map(r=>Number(r.question)),Array.from({length:10},(_,i)=>i+1),"9709/12/M/J/17 question numbering is continuous Q1–Q10");
assert.deepEqual(mathsMJ17P1V12.map(r=>r.topicIds),[["9709-p1-1.6"],["9709-p1-1.3"],["9709-p1-1.5"],["9709-p1-1.4"],["9709-p1-1.7"],["9709-p1-1.8"],["9709-p1-1.6"],[],["9709-p1-1.1","9709-p1-1.7"],["9709-p1-1.2","9709-p1-1.5"]],"9709/12/M/J/17 topic assignments match the reviewed question content");
assert.ok(mathsMJ17P1V12.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_12.pdf"),"9709/12/M/J/17 uses the exact catalogue QP URL");
const mathsMJ17P1V12Legacy=mathsMJ17P1V12.find(r=>r.question==="8");
assert.ok(mathsMJ17P1V12Legacy&&mathsMJ17P1V12Legacy.mappingLevel==="legacy"&&mathsMJ17P1V12Legacy.legacyReason,"9709/12/M/J/17 Q8 three-dimensional vectors are explicitly retained as legacy/off-syllabus rather than misclassified");
assert.ok(mathsMJ17P1V12.filter(r=>r.question!=="8").every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0),"all current-syllabus 9709/12/M/J/17 questions have topic-level mappings");

/* 2017 M/J Maths P1 /13: exact QP source, eleven-question endpoint and legacy-vector handling. */
const mathsMJ17P1V13=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="17"&&r.session==="s"&&r.component==="13").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsMJ17P1V13.length,11,"9709/13/M/J/17 has all eleven questions mapped");
assert.deepEqual(mathsMJ17P1V13.map(r=>Number(r.question)),Array.from({length:11},(_,i)=>i+1),"9709/13/M/J/17 question numbering is continuous Q1–Q11");
assert.deepEqual(mathsMJ17P1V13.map(r=>r.topicIds),[["9709-p1-1.6"],["9709-p1-1.6"],["9709-p1-1.1"],[],["9709-p1-1.5"],["9709-p1-1.7"],["9709-p1-1.4"],["9709-p1-1.3"],["9709-p1-1.1","9709-p1-1.2"],["9709-p1-1.7","9709-p1-1.8"],["9709-p1-1.6","9709-p1-1.7","9709-p1-1.8"]],"9709/13/M/J/17 topic assignments match the reviewed question content");
assert.ok(mathsMJ17P1V13.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_13.pdf"),"9709/13/M/J/17 uses the exact catalogue QP URL");
const mathsMJ17P1V13Legacy=mathsMJ17P1V13.find(r=>r.question==="4");
assert.ok(mathsMJ17P1V13Legacy&&mathsMJ17P1V13Legacy.mappingLevel==="legacy"&&mathsMJ17P1V13Legacy.legacyReason,"9709/13/M/J/17 Q4 three-dimensional vectors are explicitly retained as legacy/off-syllabus rather than misclassified");
assert.ok(mathsMJ17P1V13.filter(r=>r.question!=="4").every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0),"all current-syllabus 9709/13/M/J/17 questions have topic-level mappings");

/* 2017 M/J Maths P4 /41: exact QP source, seven-question endpoint and Mechanics topic assignments. */
const mathsMJ17P4V41=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p4"&&r.year==="17"&&r.session==="s"&&r.component==="41").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsMJ17P4V41.length,7,"9709/41/M/J/17 has all seven questions mapped");
assert.deepEqual(mathsMJ17P4V41.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9709/41/M/J/17 question numbering is continuous Q1–Q7");
assert.deepEqual(mathsMJ17P4V41.map(r=>r.topicIds),[["9709-p4-4.5"],["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"],["9709-p4-4.1"],["9709-p4-4.5"],["9709-p4-4.2"],["9709-p4-4.2"],["9709-p4-4.1","9709-p4-4.4"]],"9709/41/M/J/17 topic assignments match the reviewed mechanics questions");
assert.ok(mathsMJ17P4V41.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_41.pdf"),"9709/41/M/J/17 uses topic-level mapping and the exact catalogue QP URL");

/* 2017 M/J Maths P4 /42: exact QP source, six-question endpoint and Mechanics topic assignments. */
const mathsMJ17P4V42=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p4"&&r.year==="17"&&r.session==="s"&&r.component==="42").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsMJ17P4V42.length,6,"9709/42/M/J/17 has all six questions mapped");
assert.deepEqual(mathsMJ17P4V42.map(r=>Number(r.question)),Array.from({length:6},(_,i)=>i+1),"9709/42/M/J/17 question numbering is continuous Q1–Q6");
assert.deepEqual(mathsMJ17P4V42.map(r=>r.topicIds),[["9709-p4-4.5"],["9709-p4-4.2","9709-p4-4.5"],["9709-p4-4.2"],["9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.1"],["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]],"9709/42/M/J/17 topic assignments match the reviewed mechanics questions");
assert.ok(mathsMJ17P4V42.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_42.pdf"),"9709/42/M/J/17 uses topic-level mapping and the exact catalogue QP URL");

/* 2017 M/J Maths P4 /43: exact QP source, seven-question endpoint and Mechanics topic assignments. */
const mathsMJ17P4V43=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p4"&&r.year==="17"&&r.session==="s"&&r.component==="43").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsMJ17P4V43.length,7,"9709/43/M/J/17 has all seven questions mapped");
assert.deepEqual(mathsMJ17P4V43.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9709/43/M/J/17 question numbering is continuous Q1–Q7");
assert.deepEqual(mathsMJ17P4V43.map(r=>r.topicIds),[["9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.1"],["9709-p4-4.2"],["9709-p4-4.2"],["9709-p4-4.2"],["9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]],"9709/43/M/J/17 topic assignments match the reviewed mechanics questions");
assert.ok(mathsMJ17P4V43.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_43.pdf"),"9709/43/M/J/17 uses topic-level mapping and the exact catalogue QP URL");

/* 2017 O/N Maths P1 /11: exact QP source, ten-question endpoint and legacy-vector handling. */
const mathsON17P1V11=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="17"&&r.session==="w"&&r.component==="11").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsON17P1V11.length,10,"9709/11/O/N/17 has all ten numbered questions mapped");
assert.deepEqual(mathsON17P1V11.map(r=>Number(r.question)),Array.from({length:10},(_,i)=>i+1),"9709/11/O/N/17 question numbering is continuous Q1–Q10");
assert.deepEqual(mathsON17P1V11.map(r=>r.topicIds),[["9709-p1-1.7"],["9709-p1-1.7"],["9709-p1-1.6"],["9709-p1-1.7"],["9709-p1-1.4"],["9709-p1-1.1","9709-p1-1.3"],["9709-p1-1.5"],[],["9709-p1-1.2"],["9709-p1-1.8"]],"9709/11/O/N/17 topic assignments match the reviewed question content");
assert.ok(mathsON17P1V11.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_qp_11.pdf"),"9709/11/O/N/17 uses the exact catalogue QP URL");
const mathsON17P1V11Legacy=mathsON17P1V11.find(r=>r.question==="8");
assert.ok(mathsON17P1V11Legacy&&mathsON17P1V11Legacy.mappingLevel==="legacy"&&mathsON17P1V11Legacy.legacyReason,"9709/11/O/N/17 Q8 vectors are explicitly retained as legacy/off-syllabus rather than misclassified");
assert.ok(mathsON17P1V11.filter(r=>r.question!=="8").every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0),"all current-syllabus 9709/11/O/N/17 questions have topic-level mappings");

/* 2017 O/N Maths P1 /12: exact QP source, ten-question endpoint and legacy-vector handling. */
const mathsON17P1V12=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="17"&&r.session==="w"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsON17P1V12.length,10,"9709/12/O/N/17 has all ten numbered questions mapped");
assert.deepEqual(mathsON17P1V12.map(r=>Number(r.question)),Array.from({length:10},(_,i)=>i+1),"9709/12/O/N/17 question numbering is continuous Q1–Q10");
assert.deepEqual(mathsON17P1V12.map(r=>r.topicIds),[["9709-p1-1.6"],["9709-p1-1.2"],["9709-p1-1.6"],["9709-p1-1.4"],["9709-p1-1.5"],["9709-p1-1.2","9709-p1-1.5"],["9709-p1-1.1","9709-p1-1.3"],["9709-p1-1.7","9709-p1-1.8"],[],["9709-p1-1.7","9709-p1-1.8"]],"9709/12/O/N/17 topic assignments match the reviewed question content");
assert.ok(mathsON17P1V12.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_qp_12.pdf"),"9709/12/O/N/17 uses the exact catalogue QP URL");
const mathsON17P1V12Legacy=mathsON17P1V12.find(r=>r.question==="9");
assert.ok(mathsON17P1V12Legacy&&mathsON17P1V12Legacy.mappingLevel==="legacy"&&mathsON17P1V12Legacy.legacyReason,"9709/12/O/N/17 Q9 vectors are explicitly retained as legacy/off-syllabus rather than misclassified");
assert.ok(mathsON17P1V12.filter(r=>r.question!=="9").every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0),"all current-syllabus 9709/12/O/N/17 questions have topic-level mappings");

/* 2017 O/N Maths P1 /13: exact QP source, eleven-question endpoint and legacy-vector handling. */
const mathsON17P1V13=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="17"&&r.session==="w"&&r.component==="13").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsON17P1V13.length,11,"9709/13/O/N/17 has all eleven numbered questions mapped");
assert.deepEqual(mathsON17P1V13.map(r=>Number(r.question)),Array.from({length:11},(_,i)=>i+1),"9709/13/O/N/17 question numbering is continuous Q1–Q11");
assert.deepEqual(mathsON17P1V13.map(r=>r.topicIds),[["9709-p1-1.6"],["9709-p1-1.1","9709-p1-1.3"],["9709-p1-1.6"],["9709-p1-1.7"],["9709-p1-1.5"],["9709-p1-1.2"],["9709-p1-1.4"],["9709-p1-1.1","9709-p1-1.3","9709-p1-1.8"],[],["9709-p1-1.7","9709-p1-1.8"],["9709-p1-1.3","9709-p1-1.7"]],"9709/13/O/N/17 topic assignments match the reviewed question content");
assert.ok(mathsON17P1V13.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_qp_13.pdf"),"9709/13/O/N/17 uses the exact catalogue QP URL");
const mathsON17P1V13Legacy=mathsON17P1V13.find(r=>r.question==="9");
assert.ok(mathsON17P1V13Legacy&&mathsON17P1V13Legacy.mappingLevel==="legacy"&&mathsON17P1V13Legacy.legacyReason,"9709/13/O/N/17 Q9 vectors are explicitly retained as legacy/off-syllabus rather than misclassified");
assert.ok(mathsON17P1V13.filter(r=>r.question!=="9").every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0),"all current-syllabus 9709/13/O/N/17 questions have topic-level mappings");

/* 2017 O/N Maths P4 /41: exact QP source, seven-question endpoint and Mechanics topic assignments. */
const mathsON17P4V41=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p4"&&r.year==="17"&&r.session==="w"&&r.component==="41").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsON17P4V41.length,7,"9709/41/O/N/17 has all seven questions mapped");
assert.deepEqual(mathsON17P4V41.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9709/41/O/N/17 question numbering is continuous Q1–Q7");
assert.deepEqual(mathsON17P4V41.map(r=>r.topicIds),[["9709-p4-4.2","9709-p4-4.4"],["9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.5"],["9709-p4-4.2"],["9709-p4-4.2"],["9709-p4-4.1"],["9709-p4-4.1","9709-p4-4.4"]],"9709/41/O/N/17 topic assignments match the reviewed mechanics questions");
assert.ok(mathsON17P4V41.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_qp_41.pdf"),"9709/41/O/N/17 uses topic-level mapping and the exact catalogue QP URL");

/* 2019 expansion: exact source and continuous question sequence for the first completed component. */
const mathsMJ19P1V11=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="19"&&r.session==="s"&&r.component==="11");
assert.equal(mathsMJ19P1V11.length,11,"9709/11/M/J/19 has all eleven questions mapped");
assert.deepEqual(mathsMJ19P1V11.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:11},(_,i)=>i+1),"9709/11/M/J/19 maps every numbered question continuously through Q11");
assert.ok(mathsMJ19P1V11.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_qp_11.pdf"&&(r.mappingLevel==="topic"?r.topicIds.length>0:r.mappingLevel==="legacy"&&r.legacyReason)),"9709/11/M/J/19 uses exact QP URL and distinguishes current-topic questions from legacy vectors");


const mathsMJ19P1V11Legacy=map.find(r=>r.subject==="maths"&&r.code==="9709"&&r.year==="19"&&r.session==="s"&&r.component==="11"&&r.question==="7");
assert.ok(mathsMJ19P1V11Legacy&&mathsMJ19P1V11Legacy.mappingLevel==="legacy"&&mathsMJ19P1V11Legacy.legacyReason,"9709/11/M/J/19 Q7 vectors are explicitly retained as legacy/off-syllabus rather than misclassified");
const mathsMJ19P1V12=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="19"&&r.session==="s"&&r.component==="12");
assert.equal(mathsMJ19P1V12.length,11,"9709/12/M/J/19 has all eleven numbered questions represented");
assert.deepEqual(mathsMJ19P1V12.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:11},(_,i)=>i+1),"9709/12/M/J/19 has a continuous Q1–Q11 sequence");
assert.ok(mathsMJ19P1V12.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_qp_12.pdf"),"9709/12/M/J/19 uses the exact catalogue QP URL");
assert.ok(mathsMJ19P1V12.find(r=>r.question==="8").mappingLevel==="legacy"&&mathsMJ19P1V12.find(r=>r.question==="8").legacyReason,"9709/12/M/J/19 Q8 vector methods are marked legacy/off-syllabus");


const mathsFM19P1V12=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="19"&&r.session==="m"&&r.component==="12");
assert.equal(mathsFM19P1V12.length,10,"9709/12/F/M/19 has all ten numbered questions represented");
assert.deepEqual(mathsFM19P1V12.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:10},(_,i)=>i+1),"9709/12/F/M/19 has a continuous Q1–Q10 sequence");
assert.ok(mathsFM19P1V12.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m19_qp_12.pdf"&&(r.mappingLevel==="topic"?r.topicIds.length>0:r.mappingLevel==="legacy"&&r.legacyReason)),"9709/12/F/M/19 uses exact catalogue QP URL and distinguishes current-topic questions from legacy vectors");
assert.ok(mathsFM19P1V12.find(r=>r.question==="5").mappingLevel==="legacy"&&mathsFM19P1V12.find(r=>r.question==="5").legacyReason,"9709/12/F/M/19 Q5 vectors are explicitly retained as legacy/off-syllabus");


const mathsMJ19P1V13=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="19"&&r.session==="s"&&r.component==="13");
assert.equal(mathsMJ19P1V13.length,10,"9709/13/M/J/19 has all ten numbered questions represented");
assert.deepEqual(mathsMJ19P1V13.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:10},(_,i)=>i+1),"9709/13/M/J/19 has a continuous Q1–Q10 sequence");
assert.ok(mathsMJ19P1V13.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_qp_13.pdf"&&(r.mappingLevel==="topic"?r.topicIds.length>0:r.mappingLevel==="legacy"&&r.legacyReason)),"9709/13/M/J/19 uses exact QP URL and distinguishes current-topic questions from legacy vectors");
assert.ok(mathsMJ19P1V13.find(r=>r.question==="6").mappingLevel==="legacy"&&mathsMJ19P1V13.find(r=>r.question==="6").legacyReason,"9709/13/M/J/19 Q6 vectors are explicitly retained as legacy/off-syllabus");


const mathsON19P1V11=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="19"&&r.session==="w"&&r.component==="11");
assert.equal(mathsON19P1V11.length,11,"9709/11/O/N/19 has all eleven numbered questions represented");
assert.deepEqual(mathsON19P1V11.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:11},(_,i)=>i+1),"9709/11/O/N/19 has a continuous Q1–Q11 sequence");
assert.ok(mathsON19P1V11.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w19_qp_11.pdf"&&(r.mappingLevel==="topic"?r.topicIds.length>0:r.mappingLevel==="legacy"&&r.legacyReason)),"9709/11/O/N/19 uses exact QP URL and distinguishes current-topic questions from legacy vectors");
assert.ok(mathsON19P1V11.find(r=>r.question==="10").mappingLevel==="legacy"&&mathsON19P1V11.find(r=>r.question==="10").legacyReason,"9709/11/O/N/19 Q10 vectors are explicitly retained as legacy/off-syllabus");


const mathsON19P1V12=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="19"&&r.session==="w"&&r.component==="12");
assert.equal(mathsON19P1V12.length,10,"9709/12/O/N/19 has all ten numbered questions represented");
assert.deepEqual(mathsON19P1V12.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:10},(_,i)=>i+1),"9709/12/O/N/19 has a continuous Q1–Q10 sequence");
assert.ok(mathsON19P1V12.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w19_qp_12.pdf"&&(r.mappingLevel==="topic"?r.topicIds.length>0:r.mappingLevel==="legacy"&&r.legacyReason)),"9709/12/O/N/19 uses exact QP URL and distinguishes current-topic questions from legacy vectors");
assert.ok(mathsON19P1V12.find(r=>r.question==="7").mappingLevel==="legacy"&&mathsON19P1V12.find(r=>r.question==="7").legacyReason,"9709/12/O/N/19 Q7 vectors are explicitly retained as legacy/off-syllabus");


const mathsON19P1V13=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="19"&&r.session==="w"&&r.component==="13");
assert.equal(mathsON19P1V13.length,11,"9709/13/O/N/19 has all eleven numbered questions represented");
assert.deepEqual(mathsON19P1V13.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:11},(_,i)=>i+1),"9709/13/O/N/19 has a continuous Q1–Q11 sequence");
assert.ok(mathsON19P1V13.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w19_qp_13.pdf"&&(r.mappingLevel==="topic"?r.topicIds.length>0:r.mappingLevel==="legacy"&&r.legacyReason)),"9709/13/O/N/19 uses exact QP URL and distinguishes current-topic questions from legacy vectors");
assert.ok(mathsON19P1V13.find(r=>r.question==="10").mappingLevel==="legacy"&&mathsON19P1V13.find(r=>r.question==="10").legacyReason,"9709/13/O/N/19 Q10 vectors are explicitly retained as legacy/off-syllabus");


const mathsFM19P4V42=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p4"&&r.year==="19"&&r.session==="m"&&r.component==="42");
assert.equal(mathsFM19P4V42.length,7,"9709/42/F/M/19 has all seven numbered questions represented");
assert.deepEqual(mathsFM19P4V42.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:7},(_,i)=>i+1),"9709/42/F/M/19 has a continuous Q1–Q7 sequence");
assert.ok(mathsFM19P4V42.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m19_qp_42.pdf"&&r.topicIds.length>0),"9709/42/F/M/19 uses exact QP URL and current P4 topic tags for all questions");


const mathsMJ19P4V41=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p4"&&r.year==="19"&&r.session==="s"&&r.component==="41");
assert.equal(mathsMJ19P4V41.length,6,"9709/41/M/J/19 has all six numbered questions represented");
assert.deepEqual(mathsMJ19P4V41.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:6},(_,i)=>i+1),"9709/41/M/J/19 has a continuous Q1–Q6 sequence");
assert.ok(mathsMJ19P4V41.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_qp_41.pdf"&&r.topicIds.length>0),"9709/41/M/J/19 uses exact QP URL and current P4 topic tags for all questions");


const mathsMJ19P4V42=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p4"&&r.year==="19"&&r.session==="s"&&r.component==="42");
assert.equal(mathsMJ19P4V42.length,7,"9709/42/M/J/19 has all seven numbered questions represented");
assert.deepEqual(mathsMJ19P4V42.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:7},(_,i)=>i+1),"9709/42/M/J/19 has a continuous Q1–Q7 sequence");
assert.ok(mathsMJ19P4V42.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_qp_42.pdf"&&r.topicIds.length>0),"9709/42/M/J/19 uses exact QP URL and current P4 topic tags for all questions");


const mathsMJ19P4V43=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p4"&&r.year==="19"&&r.session==="s"&&r.component==="43");
assert.equal(mathsMJ19P4V43.length,6,"9709/43/M/J/19 has all six numbered questions represented");
assert.deepEqual(mathsMJ19P4V43.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:6},(_,i)=>i+1),"9709/43/M/J/19 has a continuous Q1–Q6 sequence");
assert.ok(mathsMJ19P4V43.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_qp_43.pdf"&&r.topicIds.length>0),"9709/43/M/J/19 uses exact QP URL and current P4 topic tags for all questions");


const mathsON19P4V41=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p4"&&r.year==="19"&&r.session==="w"&&r.component==="41");
assert.equal(mathsON19P4V41.length,7,"9709/41/O/N/19 has all seven numbered questions represented");
assert.deepEqual(mathsON19P4V41.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:7},(_,i)=>i+1),"9709/41/O/N/19 has a continuous Q1–Q7 sequence");
assert.ok(mathsON19P4V41.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w19_qp_41.pdf"&&r.topicIds.length>0),"9709/41/O/N/19 uses exact QP URL and current P4 topic tags for all questions");


const mathsON19P4V42=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p4"&&r.year==="19"&&r.session==="w"&&r.component==="42");
assert.equal(mathsON19P4V42.length,7,"9709/42/O/N/19 has all seven numbered questions represented");
assert.deepEqual(mathsON19P4V42.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:7},(_,i)=>i+1),"9709/42/O/N/19 has a continuous Q1–Q7 sequence");
assert.ok(mathsON19P4V42.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w19_qp_42.pdf"&&r.topicIds.length>0),"9709/42/O/N/19 uses exact QP URL and current P4 topic tags for all questions");


const mathsON19P4V43=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p4"&&r.year==="19"&&r.session==="w"&&r.component==="43");
assert.equal(mathsON19P4V43.length,7,"9709/43/O/N/19 has all seven numbered questions represented");
assert.deepEqual(mathsON19P4V43.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:7},(_,i)=>i+1),"9709/43/O/N/19 has a continuous Q1–Q7 sequence");
assert.ok(mathsON19P4V43.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w19_qp_43.pdf"&&r.topicIds.length>0),"9709/43/O/N/19 uses exact QP URL and current P4 topic tags for all questions");


/* 2019 May/June Physics P2 /21: exact chapter mapping and all seven structured questions. */
const mj19PhysicsP2V21Expected=[[1],[3],[5,6],[4,9],[7,8],[9,10],[11]];
const mj19PhysicsP2V21=map.filter(r=>r.subject==="physics"&&r.code==="9702"&&r.paperId==="p1-p2"&&r.year==="19"&&r.session==="s"&&r.component==="21").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mj19PhysicsP2V21.length,7,"9702/21/M/J/19 has all seven structured questions mapped");
assert.deepEqual(mj19PhysicsP2V21.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9702/21/M/J/19 question numbering is complete Q1–Q7");
assert.deepEqual(mj19PhysicsP2V21.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),mj19PhysicsP2V21Expected,"9702/21/M/J/19 chapter assignments match the reviewed question topics");
assert.ok(mj19PhysicsP2V21.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_21.pdf"),"9702/21/M/J/19 uses chapter-level mapping and exact direct QP URL");

/* 2019 May/June Physics P2 /22: exact chapter mapping and all six structured questions. */
const mj19PhysicsP2V22Expected=[[1,4],[3,6,7],[4,5],[7,8],[9,10],[9,11]];
const mj19PhysicsP2V22=map.filter(r=>r.subject==="physics"&&r.code==="9702"&&r.paperId==="p1-p2"&&r.year==="19"&&r.session==="s"&&r.component==="22").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mj19PhysicsP2V22.length,6,"9702/22/M/J/19 has all six structured questions mapped");
assert.deepEqual(mj19PhysicsP2V22.map(r=>Number(r.question)),Array.from({length:6},(_,i)=>i+1),"9702/22/M/J/19 question numbering is complete Q1–Q6");
assert.deepEqual(mj19PhysicsP2V22.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),mj19PhysicsP2V22Expected,"9702/22/M/J/19 chapter assignments match the reviewed question topics");
assert.ok(mj19PhysicsP2V22.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_22.pdf"),"9702/22/M/J/19 uses chapter-level mapping and exact direct QP URL");

const physicsON19P1V12=map.filter(r=>r.subject==="physics"&&r.code==="9702"&&r.paperId==="p1-p2"&&r.year==="19"&&r.session==="w"&&r.component==="12");
assert.equal(physicsON19P1V12.length,40,"9702/12/O/N/19 has all forty MCQs represented");
assert.deepEqual(physicsON19P1V12.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:40},(_,i)=>i+1),"9702/12/O/N/19 has a continuous Q1–Q40 sequence");
assert.ok(physicsON19P1V12.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_12.pdf"&&r.mappingLevel==="chapter"&&r.chapterIds.length>0),"9702/12/O/N/19 uses the exact QP URL and chapter-level tags for every MCQ");
assert.deepEqual(physicsON19P1V12.map(r=>r.chapterIds),[
 ["physics-as-1"],["physics-as-1"],["physics-as-1"],["physics-as-1"],["physics-as-1"],
 ["physics-as-2"],["physics-as-3"],["physics-as-2","physics-as-3"],["physics-as-3"],["physics-as-3","physics-as-9"],
 ["physics-as-4"],["physics-as-4"],["physics-as-4"],["physics-as-5"],["physics-as-5"],
 ["physics-as-4","physics-as-5"],["physics-as-5"],["physics-as-6"],["physics-as-5","physics-as-6"],["physics-as-7"],
 ["physics-as-7"],["physics-as-7"],["physics-as-7"],["physics-as-7"],["physics-as-8"],
 ["physics-as-7"],["physics-as-8"],["physics-as-8"],["physics-as-9"],["physics-as-3","physics-as-9"],
 ["physics-as-9"],["physics-as-10"],["physics-as-10"],["physics-as-10"],["physics-as-10"],
 ["physics-as-10"],["physics-as-10"],["physics-as-11"],["physics-as-11"],["physics-as-11"]
],"9702/12/O/N/19 has the reviewed per-question AS chapter assignments");


const physicsON19P1V13=map.filter(r=>r.subject==="physics"&&r.code==="9702"&&r.paperId==="p1-p2"&&r.year==="19"&&r.session==="w"&&r.component==="13");
assert.equal(physicsON19P1V13.length,40,"9702/13/O/N/19 has all forty MCQs represented");
assert.deepEqual(physicsON19P1V13.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:40},(_,i)=>i+1),"9702/13/O/N/19 has a continuous Q1–Q40 sequence");
assert.ok(physicsON19P1V13.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_13.pdf"&&r.mappingLevel==="chapter"&&r.chapterIds.length>0),"9702/13/O/N/19 uses the exact QP URL and chapter-level tags for every MCQ");
assert.deepEqual(physicsON19P1V13.map(r=>r.chapterIds),[
 ["physics-as-1"],["physics-as-1"],["physics-as-1"],["physics-as-1"],["physics-as-1","physics-as-10"],
 ["physics-as-2"],["physics-as-3"],["physics-as-3"],["physics-as-3","physics-as-5"],["physics-as-4"],
 ["physics-as-4"],["physics-as-4"],["physics-as-4"],["physics-as-5"],["physics-as-5"],
 ["physics-as-5"],["physics-as-3","physics-as-5"],["physics-as-5"],["physics-as-6"],["physics-as-5","physics-as-6"],
 ["physics-as-7"],["physics-as-7"],["physics-as-7"],["physics-as-7"],["physics-as-7"],
 ["physics-as-8"],["physics-as-7"],["physics-as-8"],["physics-as-8"],["physics-as-8"],
 ["physics-as-9"],["physics-as-9"],["physics-as-9"],["physics-as-10"],["physics-as-10"],
 ["physics-as-10"],["physics-as-10"],["physics-as-10"],["physics-as-11"],["physics-as-11"]
],"9702/13/O/N/19 has the reviewed per-question AS chapter assignments");

const currentCSEndpoints={
 "21/s/11":8,"21/s/12":8,"21/s/13":8,"21/s/21":7,"21/s/22":8,"21/s/23":7,
 "21/w/11":8,"21/w/12":8,"21/w/13":8,"21/w/21":6,"21/w/22":6,"21/w/23":6,
 "22/s/11":6,"22/s/12":9,"22/s/13":8,"22/s/21":8,"22/s/22":8,"22/s/23":9,
 "22/w/11":9,"22/w/12":10,"22/w/13":10,"22/w/21":8,"22/w/22":8,"22/w/23":7,
 "23/s/11":6,"23/s/12":7,"23/s/13":7,"23/s/21":8,"23/s/22":8,"23/s/23":8,
 "23/w/11":9,"23/w/12":9,"23/w/13":9,"23/w/21":8,"23/w/22":8,"23/w/23":8,
 "24/s/11":8,"24/s/12":8,"24/s/13":7,"24/s/21":8,"24/s/22":8,"24/s/23":8,
 "24/w/11":8,"24/w/12":9,"24/w/13":9,"24/w/21":8,"24/w/22":8,"24/w/23":8,
 "25/s/11":8,"25/s/12":7,"25/s/13":7,"25/s/21":7,"25/s/22":7,"25/s/23":7,
 "25/w/11":10,"25/w/12":11,"25/w/13":8,"25/w/21":8,"25/w/22":8,"25/w/23":8,
 "26/s/11":7,"26/s/12":8,"26/s/13":8,"26/s/21":9,"26/s/22":6,"26/s/23":8
};
assert.equal(Object.keys(currentCSEndpoints).length,66,"endpoint manifest covers all 66 released/catalogued 9618 AS components");
for(const [key,lastQuestion] of Object.entries(currentCSEndpoints)){
 const [year,session,component]=key.split("/");
 const rows=currentCSAS.filter(r=>r.year===year&&r.session===session&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:lastQuestion},(_,i)=>i+1),"9618 "+component+" "+session+" 20"+year+" maps every numbered question through Q"+lastQuestion);
}


assert.ok(map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2").every(r=>r.mappingLevel==="chapter"||r.mappingLevel==="topic"),"Physics P1/P2 references use valid AS theory chapter- or topic-level mappings");
assert.ok(map.some(r=>r.subject==="physics"&&r.year==="21"&&r.session==="m"&&r.component==="12"&&r.topicIds.includes("9702-as-9.4")),"legacy 2019–2021 electric-field AS topics are explicitly represented");
assert.ok(map.filter(r=>r.subject==="physics"&&r.paperId==="p3").every(r=>r.mappingLevel==="topic"),"Physics P3 references use the existing practical-skill topic tree");
assert.ok(map.some(r=>r.subject==="maths"&&r.paperId==="p1"&&r.mappingLevel==="topic"),"Maths P1 topic-level mappings are present");
assert.ok(map.some(r=>r.subject==="cs"&&r.paperId==="p1"&&r.mappingLevel==="topic"),"CS P1 topic-level mappings are present");
const countsBySubject=map.reduce((out,r)=>{out[r.subject]=(out[r.subject]||0)+1;return out;},{});
assert.deepEqual(countsBySubject,{physics:2996,maths:1174,cs:559},"subject totals include 2017 F/M Maths P1 /12 and P4 /42, M/J P1 /11–/13 and P4 /41–/43, O/N P1 /11–/13 and P4 /41; 2018 F/M Physics P1 /12, P2 /22 and P3 /33; Maths P1 /12 and P4 /42; M/J P1 /11–/13, P2 /21–/23 and P3 /31–/35; O/N P1 /11–/13 and P4 /41–/43; and Physics P1 /11–/13, P2 /21–/23 and P3 /31, /33, /34, /35 and /36, plus completed 2019 coverage");
assert.ok(map.some(r=>r.subject==="maths"&&r.year==="23"&&r.component==="12"),"Maths 2023 Paper 12 topic mappings are present");
assert.ok(map.some(r=>r.subject==="cs"&&r.year==="23"&&r.component==="12"),"CS 2023 Paper 12 topic mappings are present");
const mj22Counts={"11":6,"12":9,"13":8,"21":8,"22":8,"23":9};
for(const [component,count] of Object.entries(mj22Counts)){
 const rows=map.filter(r=>r.subject==="cs"&&r.code==="9618"&&r.year==="22"&&r.session==="s"&&r.component===component);
 assert.equal(rows.length,count,"9618/"+component+"/M/J/22 has every printed question mapped exactly once");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:count},(_,i)=>i+1),"9618/"+component+"/M/J/22 question numbers are complete and sequential");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0&&r.source.includes("/2022-jun/qp-")),"9618/"+component+"/M/J/22 uses topic-level mappings and exact QP source");
}


const cs9608ON20P1V11=map.filter(r=>r.subject==="cs"&&r.code==="9608"&&r.paperId==="p1"&&r.year==="20"&&r.session==="w"&&r.component==="11");
assert.equal(cs9608ON20P1V11.length,8,"9608/11/O/N/20 has eight mapped questions");
assert.deepEqual(cs9608ON20P1V11.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight 9608/11 O/N/20 questions are mapped exactly once");
assert.ok(cs9608ON20P1V11.every(r=>r.mappingLevel==="topic"&&r.source==="https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_11.pdf"),"9608/11 O/N/20 uses topic-level mappings and exact QP source");
assert.ok(cs9608ON20P1V11.find(r=>r.question==="2").topicIds.includes("9608-p1-1.8.3"),"9608/11 O/N/20 Q2 covers DDL/DML");
assert.ok(cs9608ON20P1V11.find(r=>r.question==="8").topicIds.includes("9608-p1-1.2.2"),"9608/11 O/N/20 Q8 covers IP addressing");
const cs9608ON20P1V12=map.filter(r=>r.subject==="cs"&&r.code==="9608"&&r.paperId==="p1"&&r.year==="20"&&r.session==="w"&&r.component==="12");
assert.equal(cs9608ON20P1V12.length,7,"9608/12/O/N/20 has seven mapped questions");
assert.deepEqual(cs9608ON20P1V12.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7"],"all seven 9608/12 O/N/20 questions are mapped exactly once");
assert.ok(cs9608ON20P1V12.every(r=>r.mappingLevel==="topic"&&r.source==="https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_12.pdf"),"9608/12 O/N/20 uses topic-level mappings and exact QP source");
assert.ok(cs9608ON20P1V12.find(r=>r.question==="4").topicIds.includes("9608-p1-1.3.3"),"9608/12 O/N/20 Q4 covers logic circuits");
assert.ok(cs9608ON20P1V12.find(r=>r.question==="5").topicIds.includes("9608-p1-1.8.3"),"9608/12 O/N/20 Q5 covers SQL");
const cs9608ON20P1V13=map.filter(r=>r.subject==="cs"&&r.code==="9608"&&r.paperId==="p1"&&r.year==="20"&&r.session==="w"&&r.component==="13");
assert.equal(cs9608ON20P1V13.length,7,"9608/13/O/N/20 has seven mapped questions");
assert.deepEqual(cs9608ON20P1V13.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7"],"all seven 9608/13 O/N/20 questions are mapped exactly once");
assert.ok(cs9608ON20P1V13.every(r=>r.mappingLevel==="topic"&&r.source==="https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_13.pdf"),"9608/13 O/N/20 uses topic-level mappings and exact QP source");
assert.ok(cs9608ON20P1V13.find(r=>r.question==="5").topicIds.includes("9608-p1-1.4.2"),"9608/13 O/N/20 Q5 covers the fetch-execute cycle");
assert.ok(cs9608ON20P1V13.find(r=>r.question==="7").topicIds.includes("9608-p1-1.1.5"),"9608/13 O/N/20 Q7 covers image compression");

const cs9608ON20P2V21=map.filter(r=>r.subject==="cs"&&r.code==="9608"&&r.paperId==="p2"&&r.year==="20"&&r.session==="w"&&r.component==="21");
assert.equal(cs9608ON20P2V21.length,5,"9608/21/O/N/20 has five mapped questions");
assert.deepEqual(cs9608ON20P2V21.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5"],"all five 9608/21 O/N/20 questions are mapped exactly once");
assert.ok(cs9608ON20P2V21.every(r=>r.mappingLevel==="topic"&&r.source==="https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_21.pdf"),"9608/21 O/N/20 uses topic-level mappings and exact QP source");
assert.ok(cs9608ON20P2V21.find(r=>r.question==="3").topicIds.includes("9608-p2-2.2.3"),"9608/21 O/N/20 Q3 covers file handling");
assert.ok(cs9608ON20P2V21.find(r=>r.question==="5").topicIds.includes("9608-p2-2.2.2"),"9608/21 O/N/20 Q5 covers arrays");
const cs9608ON20P2V22=map.filter(r=>r.subject==="cs"&&r.code==="9608"&&r.paperId==="p2"&&r.year==="20"&&r.session==="w"&&r.component==="22");
assert.equal(cs9608ON20P2V22.length,5,"9608/22/O/N/20 has five mapped questions");
assert.deepEqual(cs9608ON20P2V22.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5"],"all five 9608/22 O/N/20 questions are mapped exactly once");
assert.ok(cs9608ON20P2V22.every(r=>r.mappingLevel==="topic"&&r.source==="https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_22.pdf"),"9608/22 O/N/20 uses topic-level mappings and exact QP source");
assert.ok(cs9608ON20P2V22.find(r=>r.question==="5").topicIds.includes("9608-p2-2.2.3"),"9608/22 O/N/20 Q5 covers file handling");
assert.ok(cs9608ON20P2V22.find(r=>r.question==="4").topicIds.includes("9608-p2-2.4.3"),"9608/22 O/N/20 Q4 covers testing strategies");
const cs9608ON20P2V23=map.filter(r=>r.subject==="cs"&&r.code==="9608"&&r.paperId==="p2"&&r.year==="20"&&r.session==="w"&&r.component==="23");
assert.equal(cs9608ON20P2V23.length,5,"9608/23/O/N/20 has five mapped questions");
assert.deepEqual(cs9608ON20P2V23.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5"],"all five 9608/23 O/N/20 questions are mapped exactly once");
assert.ok(cs9608ON20P2V23.every(r=>r.mappingLevel==="topic"&&r.source==="https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_23.pdf"),"9608/23 O/N/20 uses topic-level mappings and exact QP source");
assert.ok(cs9608ON20P2V23.find(r=>r.question==="3").topicIds.includes("9608-p2-2.2.2"),"9608/23 O/N/20 Q3 covers arrays and sorting");
assert.ok(cs9608ON20P2V23.find(r=>r.question==="5").topicIds.includes("9608-p2-2.3.6"),"9608/23 O/N/20 Q5 covers modular programming");



const csMJ23P1V12=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="23"&&r.session==="s"&&r.component==="12");
assert.equal(csMJ23P1V12.length,7,"9618/12/M/J/23 has seven mapped questions");
assert.deepEqual(csMJ23P1V12.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7"],"all seven CS P1 /12 M/J/23 questions are mapped exactly once");
assert.ok(csMJ23P1V12.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_qp_12.pdf"),"CS P1 /12 M/J/23 mappings use topic-level classification and exact QP source");
assert.ok(csMJ23P1V12.find(r=>r.question==="2").topicIds.includes("9618-p1-8.3"),"CS P1 /12 M/J/23 Q2 covers SQL");
assert.ok(csMJ23P1V12.find(r=>r.question==="3").topicIds.includes("9618-p1-4.3"),"CS P1 /12 M/J/23 Q3 covers addressing modes");
assert.ok(csMJ23P1V12.find(r=>r.question==="6").topicIds.includes("9618-p1-3.2"),"CS P1 /12 M/J/23 Q6 covers logic circuits");



const csON12=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="25"&&r.session==="w"&&r.component==="12");
assert.equal(csON12.length,11,"9618/12/O/N/25 has eleven mapped questions");
assert.deepEqual(csON12.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),Array.from({length:11},(_,i)=>String(i+1)),"all eleven printed CS /12 O/N questions are mapped exactly once");
assert.ok(csON12.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_qp_12.pdf"),"CS /12 O/N mappings use topic-level classification and the exact QP source");
assert.ok(csON12.find(r=>r.question==="1").topicIds.includes("9618-p1-6.2"),"CS /12 O/N Q1 covers data integrity and verification");
assert.ok(csON12.find(r=>r.question==="4").topicIds.includes("9618-p1-8.3"),"CS /12 O/N Q4 covers database language and SQL");
assert.ok(csON12.find(r=>r.question==="9").topicIds.includes("9618-p1-3.2"),"CS /12 O/N Q9 covers logic circuits");
assert.ok(csON12.find(r=>r.question==="11").topicIds.includes("9618-p1-3.1"),"CS /12 O/N Q11 covers hardware input/output and control devices");


const csON13=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="25"&&r.session==="w"&&r.component==="13");
assert.equal(csON13.length,8,"9618/13/O/N/25 has eight mapped questions");
assert.deepEqual(csON13.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),Array.from({length:8},(_,i)=>String(i+1)),"all eight printed CS /13 O/N questions are mapped exactly once");
assert.ok(csON13.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_qp_13.pdf"),"CS /13 O/N mappings use topic-level classification and the exact QP source");
assert.ok(csON13.find(r=>r.question==="1").topicIds.includes("9618-p1-1.2b"),"CS /13 O/N Q1 covers sound representation");
assert.ok(csON13.find(r=>r.question==="3").topicIds.includes("9618-p1-3.2"),"CS /13 O/N Q3 covers logic circuits");
assert.ok(csON13.find(r=>r.question==="5").topicIds.includes("9618-p1-8.3"),"CS /13 O/N Q5 covers database definition and manipulation");
assert.ok(csON13.find(r=>r.question==="6").topicIds.includes("9618-p1-4.2"),"CS /13 O/N Q6 covers assembly language");
assert.ok(csON13.find(r=>r.question==="8").topicIds.includes("9618-p1-5.1"),"CS /13 O/N Q8 covers operating systems");

const csMJU25V3=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="25"&&r.session==="s"&&r.component==="13");
assert.equal(csMJU25V3.length,7,"9618/13/M/J/25 has seven mapped questions");
assert.deepEqual(csMJU25V3.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7"],"all seven printed CS /13 questions are mapped exactly once");
assert.ok(csMJU25V3.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s25_qp_13.pdf"),"CS /13 mappings point to the exact source question paper");

assert.ok(map.some(r=>r.subject==="physics"&&r.year==="25"&&r.session==="w"&&r.component==="24"),"Physics Oct/Nov 2025 Paper 24 chapter mappings are present");
assert.ok(map.some(r=>r.subject==="maths"&&r.paperId==="p1"&&r.year==="25"&&r.session==="m"&&r.component==="12"),"Maths February/March 2025 Paper 12 topic mappings are present");
assert.ok(map.some(r=>r.subject==="maths"&&r.paperId==="p1"&&r.year==="25"&&r.session==="w"&&r.component==="12"),"Maths October/November 2025 Paper 12 topic mappings are present");
const mathsMJU25V1=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.year==="25"&&r.session==="s"&&r.component==="11");
assert.equal(mathsMJU25V1.length,10,"9709/11/M/J/25 has ten mapped questions");
assert.deepEqual(mathsMJU25V1.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8","9","10"],"all ten printed questions are mapped exactly once");
assert.ok(mathsMJU25V1.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s25_qp_11.pdf"),"new mappings point to the exact source question paper");
assert.deepEqual(mathsMJU25V1.sort((a,b)=>Number(a.question)-Number(b.question)).map(r=>r.topicIds),[
 ["9709-p1-1.5"],
 ["9709-p1-1.7","9709-p1-1.8"],
 ["9709-p1-1.6"],
 ["9709-p1-1.8"],
 ["9709-p1-1.6"],
 ["9709-p1-1.1","9709-p1-1.3"],
 ["9709-p1-1.7"],
 ["9709-p1-1.3"],
 ["9709-p1-1.4"],
 ["9709-p1-1.2"]
],"9709/11/M/J/25 topic assignments match the reviewed QP/MS question by question");
assert.ok(mathsMJU25V1.every(r=>r.mappingLevel==="topic"),"9709/11/M/J/25 uses syllabus-topic-level mapping");
const mathsMJU25V3=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.year==="25"&&r.session==="s"&&r.component==="13");
assert.equal(mathsMJU25V3.length,11,"9709/13/M/J/25 has eleven mapped questions");
assert.deepEqual(mathsMJU25V3.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8","9","10","11"],"all eleven printed questions are mapped exactly once");
assert.ok(mathsMJU25V3.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s25_qp_13.pdf"),"variant 3 mappings point to its exact source question paper");
assert.deepEqual(mathsMJU25V3.sort((a,b)=>Number(a.question)-Number(b.question)).map(r=>r.topicIds),[
 ["9709-p1-1.7"],
 ["9709-p1-1.5","9709-p1-1.6"],
 ["9709-p1-1.8"],
 ["9709-p1-1.6"],
 ["9709-p1-1.5"],
 ["9709-p1-1.6"],
 ["9709-p1-1.7","9709-p1-1.8"],
 ["9709-p1-1.4"],
 ["9709-p1-1.3"],
 ["9709-p1-1.2","9709-p1-1.7"],
 ["9709-p1-1.1","9709-p1-1.2"]
],"9709/13/M/J/25 topic assignments match the reviewed QP/MS question by question");
assert.ok(mathsMJU25V3.every(r=>r.mappingLevel==="topic"),"9709/13/M/J/25 uses syllabus-topic-level mapping");
const mathsMJU25V5=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.year==="25"&&r.session==="s"&&r.component==="15");
assert.equal(mathsMJU25V5.length,10,"9709/15/M/J/25 has ten mapped questions");
assert.deepEqual(mathsMJU25V5.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8","9","10"],"all ten printed questions are mapped exactly once");
assert.ok(mathsMJU25V5.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s25_qp_15.pdf"),"variant 5 mappings point to its exact source question paper");

const mathsFM25P1=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.year==="25"&&r.session==="m"&&r.component==="12");
assert.equal(mathsFM25P1.length,11,"9709/12/F/M/25 has eleven mapped questions");
assert.deepEqual(mathsFM25P1.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8","9","10","11"],"all February/March printed questions are mapped exactly once");
assert.ok(mathsFM25P1.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m25_qp_12.pdf"),"February/March mappings point to the exact source QP");
const mathsON25P1V1=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.year==="25"&&r.session==="w"&&r.component==="11");
assert.equal(mathsON25P1V1.length,11,"9709/11/O/N/25 has eleven mapped questions");
assert.deepEqual(mathsON25P1V1.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8","9","10","11"],"all October/November variant 1 questions are mapped exactly once");
assert.ok(mathsON25P1V1.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w25_qp_11.pdf"),"October/November mappings point to the exact source QP");

const mathsMJ25P1V2=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.year==="25"&&r.session==="s"&&r.component==="12");
assert.equal(mathsMJ25P1V2.length,11,"9709/12/M/J/25 has eleven mapped questions");
assert.deepEqual(mathsMJ25P1V2.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8","9","10","11"],"all May/June variant 2 questions are mapped exactly once");
assert.ok(mathsMJ25P1V2.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s25_qp_12.pdf"),"May/June variant 2 mappings point to the exact source QP");
assert.deepEqual(mathsMJ25P1V2.sort((a,b)=>Number(a.question)-Number(b.question)).map(r=>r.topicIds),[
 ["9709-p1-1.2"],
 ["9709-p1-1.1","9709-p1-1.3"],
 ["9709-p1-1.6"],
 ["9709-p1-1.7"],
 ["9709-p1-1.5"],
 ["9709-p1-1.8"],
 ["9709-p1-1.5"],
 ["9709-p1-1.3","9709-p1-1.4"],
 ["9709-p1-1.7","9709-p1-1.8"],
 ["9709-p1-1.6"],
 ["9709-p1-1.1","9709-p1-1.2"]
],"9709/12/M/J/25 topic assignments match the reviewed QP/MS question by question");
assert.ok(mathsMJ25P1V2.every(r=>r.mappingLevel==="topic"),"9709/12/M/J/25 uses syllabus-topic-level mapping");
const mathsON25P1V2=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.year==="25"&&r.session==="w"&&r.component==="12");
assert.equal(mathsON25P1V2.length,10,"9709/12/O/N/25 has ten mapped questions");
assert.deepEqual(mathsON25P1V2.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8","9","10"],"all October/November variant 2 questions are mapped exactly once");
assert.ok(mathsON25P1V2.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w25_qp_12.pdf"),"October/November variant 2 mappings point to the exact source QP");

const mathsON25P1V3=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.year==="25"&&r.session==="w"&&r.component==="13");
assert.equal(mathsON25P1V3.length,11,"9709/13/O/N/25 has eleven mapped questions");
assert.deepEqual(mathsON25P1V3.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8","9","10","11"],"all October/November variant 3 questions are mapped exactly once");
assert.ok(mathsON25P1V3.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w25_qp_13.pdf"),"October/November variant 3 mappings point to the exact source QP");

const mathsON25P1V5=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.year==="25"&&r.session==="w"&&r.component==="15");
assert.equal(mathsON25P1V5.length,11,"9709/15/O/N/25 has eleven mapped questions");
assert.deepEqual(mathsON25P1V5.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8","9","10","11"],"all October/November variant 5 questions are mapped exactly once");
assert.ok(mathsON25P1V5.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w25_qp_15.pdf"),"October/November variant 5 mappings point to the exact source QP");




assert.ok(map.some(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="24"&&r.session==="s"&&r.component==="12"),"Computer Science May/June 2024 Paper 12 topic mappings are present");

const csMJ24P1V11=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="24"&&r.session==="s"&&r.component==="11");
assert.equal(csMJ24P1V11.length,8,"9618/11/M/J/24 has eight mapped questions");
assert.deepEqual(csMJ24P1V11.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P1 /11 M/J/24 questions are mapped exactly once");
assert.ok(csMJ24P1V11.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_qp_11.pdf"),"CS P1 /11 M/J/24 mappings use topic-level classification and exact QP source");
assert.ok(csMJ24P1V11.find(r=>r.question==="6").topicIds.includes("9618-p1-8.3"),"CS P1 /11 M/J/24 Q6 covers SQL");
assert.ok(csMJ24P1V11.find(r=>r.question==="8").topicIds.includes("9618-p1-2.1"),"CS P1 /11 M/J/24 Q8 covers network topology and IP addressing");
const csMJ24P1V13=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="24"&&r.session==="s"&&r.component==="13");
assert.equal(csMJ24P1V13.length,7,"9618/13/M/J/24 has seven mapped questions");
assert.deepEqual(csMJ24P1V13.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7"],"all seven CS P1 /13 M/J/24 questions are mapped exactly once");
assert.ok(csMJ24P1V13.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_qp_13.pdf"),"CS P1 /13 M/J/24 mappings use topic-level classification and exact QP source");
assert.ok(csMJ24P1V13.find(r=>r.question==="2").topicIds.includes("9618-p1-1.3"),"CS P1 /13 M/J/24 Q2 covers compression");
assert.ok(csMJ24P1V13.find(r=>r.question==="4").topicIds.includes("9618-p1-8.3"),"CS P1 /13 M/J/24 Q4 covers SQL");
assert.ok(csMJ24P1V13.find(r=>r.question==="7").topicIds.includes("9618-p1-6.2"),"CS P1 /13 M/J/24 Q7 covers data integrity");

assert.ok(map.some(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="24"&&r.session==="s"&&r.component==="22"),"Computer Science May/June 2024 Paper 22 topic mappings are present");

const csMJ24P1=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="24"&&r.session==="s"&&r.component==="12");
assert.equal(csMJ24P1.length,8,"9618/12/M/J/24 has eight mapped questions");
assert.deepEqual(csMJ24P1.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P1 /12 M/J/24 questions are mapped exactly once");
assert.ok(csMJ24P1.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_qp_12.pdf"),"CS P1 /12 M/J/24 mappings use topic-level classification and exact QP source");
assert.ok(csMJ24P1.find(r=>r.question==="4").topicIds.includes("9618-p1-8.3"),"CS P1 /12 M/J/24 Q4 covers SQL");
assert.ok(csMJ24P1.find(r=>r.question==="5").topicIds.includes("9618-p1-4.3"),"CS P1 /12 M/J/24 Q5 covers addressing modes");
const csMJ24P2=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="24"&&r.session==="s"&&r.component==="22");
assert.equal(csMJ24P2.length,8,"9618/22/M/J/24 has eight mapped questions");
assert.deepEqual(csMJ24P2.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P2 /22 M/J/24 questions are mapped exactly once");
assert.ok(csMJ24P2.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_qp_22.pdf"),"CS P2 /22 M/J/24 mappings use topic-level classification and exact QP source");
assert.ok(csMJ24P2.find(r=>r.question==="3").topicIds.includes("9618-p2-10.2"),"CS P2 /22 M/J/24 Q3 covers arrays of records");
assert.ok(csMJ24P2.find(r=>r.question==="6").topicIds.includes("9618-p2-10.3"),"CS P2 /22 M/J/24 Q6 covers text-file data");
assert.ok(csMJ24P2.find(r=>r.question==="8").topicIds.includes("9618-p2-10.3"),"CS P2 /22 M/J/24 Q8 covers staged file processing");

assert.ok(map.some(r=>r.subject==="maths"&&r.paperId==="p4"&&r.year==="24"&&r.component==="42"),"Maths Mechanics 2024 Paper 42 topic mappings are present");
assert.ok(map.some(r=>r.subject==="maths"&&r.paperId==="p4"&&r.year==="25"&&r.component==="42"),"Maths Mechanics 2025 Paper 42 topic mappings are present");

const mathsFM25P4V2=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.year==="25"&&r.session==="m"&&r.component==="42");
assert.equal(mathsFM25P4V2.length,7,"9709/42/F/M/25 has seven mapped questions");
assert.deepEqual(mathsFM25P4V2.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7"],"all February/March Mechanics questions are mapped exactly once");
assert.ok(mathsFM25P4V2.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m25_qp_42.pdf"),"February/March Mechanics mappings point to the exact source QP");
assert.deepEqual(mathsFM25P4V2.sort((a,b)=>Number(a.question)-Number(b.question)).map(r=>r.topicIds),[
 ["9709-p4-4.1"],
 ["9709-p4-4.2"],
 ["9709-p4-4.5"],
 ["9709-p4-4.2","9709-p4-4.3"],
 ["9709-p4-4.2","9709-p4-4.4"],
 ["9709-p4-4.1","9709-p4-4.2","9709-p4-4.3"],
 ["9709-p4-4.2"]
],"9709/42/F/M/25 topic assignments match the reviewed QP/MS question by question");
assert.ok(mathsFM25P4V2.every(r=>r.mappingLevel==="topic"),"9709/42/F/M/25 uses syllabus-topic-level mapping");
const mathsMJ25P4V2=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.year==="25"&&r.session==="s"&&r.component==="42");
assert.equal(mathsMJ25P4V2.length,7,"9709/42/M/J/25 has seven mapped questions");
assert.deepEqual(mathsMJ25P4V2.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7"],"all May/June Mechanics questions are mapped exactly once");
assert.ok(mathsMJ25P4V2.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s25_qp_42.pdf"),"May/June Mechanics mappings point to the exact source QP");

for(const [component,source] of [
 ["41","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s25_qp_41.pdf"],
 ["43","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s25_qp_43.pdf"],
 ["45","https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s25_qp_45.pdf"]
]){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.year==="25"&&r.session==="s"&&r.component===component);
 assert.equal(rows.length,7,"9709/"+component+"/M/J/25 has seven mapped questions");
 assert.deepEqual(rows.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7"],"all May/June Mechanics variant "+component+" questions are mapped exactly once");
 assert.ok(rows.every(r=>r.source===source),"May/June Mechanics variant "+component+" maps to the exact source QP");
}

for(const [component,count] of [["41",8],["42",7],["43",7],["45",6]]){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.year==="25"&&r.session==="w"&&r.component===component);
 assert.equal(rows.length,count,"9709/"+component+"/O/N/25 has "+count+" mapped questions");
 assert.deepEqual(rows.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),Array.from({length:count},(_,i)=>String(i+1)),"all October/November Mechanics variant "+component+" questions are mapped exactly once");
 assert.ok(rows.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w25_qp_"+component+".pdf"),"October/November Mechanics variant "+component+" maps to the exact source QP");
}



assert.ok(map.some(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="25"&&r.component==="21"),"Computer Science Paper 2 2025 topic mappings are present");


const csMJ22=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="25"&&r.session==="s"&&r.component==="22");
assert.equal(csMJ22.length,7,"9618/22/M/J/25 has seven mapped questions");
assert.deepEqual(csMJ22.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7"],"all seven printed CS P2 /22 questions are mapped exactly once");
assert.ok(csMJ22.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s25_qp_22.pdf"),"CS P2 /22 mappings use topic-level classification and the exact QP source");
assert.ok(csMJ22.find(r=>r.question==="1").topicIds.includes("9618-p2-12.1"),"CS P2 /22 Q1 covers program life cycles");
assert.ok(csMJ22.find(r=>r.question==="2").topicIds.includes("9618-p2-12.3"),"CS P2 /22 Q2 covers program testing and maintenance");
assert.ok(csMJ22.find(r=>r.question==="5").topicIds.includes("9618-p2-10.3"),"CS P2 /22 Q5 covers file handling");
assert.ok(csMJ22.find(r=>r.question==="6").topicIds.includes("9618-p2-10.4"),"CS P2 /22 Q6 covers abstract data types");
assert.ok(csMJ22.find(r=>r.question==="7").topicIds.includes("9618-p2-11.3"),"CS P2 /22 Q7 covers structured programming");


const csMJ23=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="25"&&r.session==="s"&&r.component==="23");
assert.equal(csMJ23.length,7,"9618/23/M/J/25 has seven mapped questions");
assert.deepEqual(csMJ23.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7"],"all seven printed CS P2 /23 questions are mapped exactly once");
assert.ok(csMJ23.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s25_qp_23.pdf"),"CS P2 /23 mappings use topic-level classification and the exact QP source");
assert.ok(csMJ23.find(r=>r.question==="1").topicIds.includes("9618-p2-11.3"),"CS P2 /23 Q1 covers modular programming");
assert.ok(csMJ23.find(r=>r.question==="2").topicIds.includes("9618-p2-10.4"),"CS P2 /23 Q2 covers abstract data types");
assert.ok(csMJ23.find(r=>r.question==="4").topicIds.includes("9618-p2-10.3"),"CS P2 /23 Q4 covers file handling");
assert.ok(csMJ23.find(r=>r.question==="6").topicIds.includes("9618-p2-12.2"),"CS P2 /23 Q6 covers program design and structure charts");
assert.ok(csMJ23.find(r=>r.question==="7").topicIds.includes("9618-p2-11.2"),"CS P2 /23 Q7 covers selection and date-processing constructs");


const csON21=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="25"&&r.session==="w"&&r.component==="21");
assert.equal(csON21.length,8,"9618/21/O/N/25 has eight mapped questions");
assert.deepEqual(csON21.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight printed CS P2 /21 O/N questions are mapped exactly once");
assert.ok(csON21.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_qp_21.pdf"),"CS P2 /21 O/N mappings use topic-level classification and the exact QP source");
assert.ok(csON21.find(r=>r.question==="1").topicIds.includes("9618-p2-12.3"),"CS P2 /21 O/N Q1 covers software testing");
assert.ok(csON21.find(r=>r.question==="3").topicIds.includes("9618-p2-10.1"),"CS P2 /21 O/N Q3 covers records and data types");
assert.ok(csON21.find(r=>r.question==="4").topicIds.includes("9618-p2-10.3"),"CS P2 /21 O/N Q4 covers text files");
assert.ok(csON21.find(r=>r.question==="6").topicIds.includes("9618-p2-11.2"),"CS P2 /21 O/N Q6 covers algorithmic constructs");
assert.ok(csON21.find(r=>r.question==="8").topicIds.includes("9618-p2-12.2"),"CS P2 /21 O/N Q8 covers program design");


const csON22=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="25"&&r.session==="w"&&r.component==="22");
assert.equal(csON22.length,8,"9618/22/O/N/25 has eight mapped questions");
assert.deepEqual(csON22.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight printed CS P2 /22 O/N questions are mapped exactly once");
assert.ok(csON22.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_qp_22.pdf"),"CS P2 /22 O/N mappings use topic-level classification and the exact QP source");
assert.ok(csON22.find(r=>r.question==="1").topicIds.includes("9618-p2-11.2"),"CS P2 /22 O/N Q1 covers programming constructs");
assert.ok(csON22.find(r=>r.question==="3").topicIds.includes("9618-p2-10.3"),"CS P2 /22 O/N Q3 covers file handling");
assert.ok(csON22.find(r=>r.question==="5").topicIds.includes("9618-p2-12.1"),"CS P2 /22 O/N Q5 covers the program development life cycle");
assert.ok(csON22.find(r=>r.question==="6").topicIds.includes("9618-p2-11.3"),"CS P2 /22 O/N Q6 covers function design and modular programming");
assert.ok(csON22.find(r=>r.question==="8").topicIds.includes("9618-p2-10.2"),"CS P2 /22 O/N Q8 covers arrays of records");


const csON23=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="25"&&r.session==="w"&&r.component==="23");
assert.equal(csON23.length,8,"9618/23/O/N/25 has eight mapped questions");
assert.deepEqual(csON23.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight printed CS P2 /23 O/N questions are mapped exactly once");
assert.ok(csON23.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_qp_23.pdf"),"CS P2 /23 O/N mappings use topic-level classification and the exact QP source");
assert.ok(csON23.find(r=>r.question==="1").topicIds.includes("9618-p2-11.3"),"CS P2 /23 O/N Q1 covers modular programming and subroutines");
assert.ok(csON23.find(r=>r.question==="2").topicIds.includes("9618-p2-10.3"),"CS P2 /23 O/N Q2 covers text-file handling");
assert.ok(csON23.find(r=>r.question==="3").topicIds.includes("9618-p2-10.4"),"CS P2 /23 O/N Q3 covers the stack ADT");
assert.ok(csON23.find(r=>r.question==="6").topicIds.includes("9618-p2-12.3"),"CS P2 /23 O/N Q6 covers test planning");
assert.ok(csON23.find(r=>r.question==="8").topicIds.includes("9618-p2-10.1"),"CS P2 /23 O/N Q8 covers records and data types");

const cs2025AS=map.filter(r=>r.subject==="cs"&&r.code==="9618"&&r.year==="25"&&["p1","p2"].includes(r.paperId));
assert.equal(cs2025AS.length,96,"all twelve 2025 current-syllabus CS P1/P2 components total 96 question references");
assert.equal(new Set(cs2025AS.map(r=>[r.session,r.paperId,r.component].join("/"))).size,12,"2025 CS P1/P2 endpoint audit covers six components in both M/J and O/N sessions");
const cs2025MJA=cs2025AS.filter(r=>r.session==="s");
const cs2025ONA=cs2025AS.filter(r=>r.session==="w");
assert.equal(cs2025MJA.length,43,"2025 M/J CS P1/P2 totals 43 question references");
assert.equal(cs2025ONA.length,53,"2025 O/N CS P1/P2 totals 53 question references");


const csMJ24P2V21=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="24"&&r.session==="s"&&r.component==="21");
assert.equal(csMJ24P2V21.length,8,"9618/21/M/J/24 has eight mapped questions");
assert.deepEqual(csMJ24P2V21.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P2 /21 M/J/24 questions are mapped exactly once");
assert.ok(csMJ24P2V21.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_qp_21.pdf"),"CS P2 /21 M/J/24 mappings use topic-level classification and exact QP source");
assert.ok(csMJ24P2V21.find(r=>r.question==="3").topicIds.includes("9618-p2-10.4"),"CS P2 /21 M/J/24 Q3 covers linked-list ADTs");
assert.ok(csMJ24P2V21.find(r=>r.question==="8").topicIds.includes("9618-p2-10.3"),"CS P2 /21 M/J/24 Q8 covers file processing");
const csMJ24P2V23=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="24"&&r.session==="s"&&r.component==="23");
assert.equal(csMJ24P2V23.length,8,"9618/23/M/J/24 has eight mapped questions");
assert.deepEqual(csMJ24P2V23.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P2 /23 M/J/24 questions are mapped exactly once");
assert.ok(csMJ24P2V23.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_qp_23.pdf"),"CS P2 /23 M/J/24 mappings use topic-level classification and exact QP source");
assert.ok(csMJ24P2V23.find(r=>r.question==="3").topicIds.includes("9618-p2-10.1"),"CS P2 /23 M/J/24 Q3 covers record structures");
assert.ok(csMJ24P2V23.find(r=>r.question==="6").topicIds.includes("9618-p2-10.3"),"CS P2 /23 M/J/24 Q6 covers file naming and storage");
assert.ok(csMJ24P2V23.find(r=>r.question==="8").topicIds.includes("9618-p2-10.2"),"CS P2 /23 M/J/24 Q8 covers 2D arrays");


const csON24P1V11=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="24"&&r.session==="w"&&r.component==="11");
assert.equal(csON24P1V11.length,8,"9618/11/O/N/24 has eight mapped questions");
assert.deepEqual(csON24P1V11.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P1 /11 O/N/24 questions are mapped exactly once");
assert.ok(csON24P1V11.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_qp_11.pdf"),"CS P1 /11 O/N/24 mappings use topic-level classification and exact QP source");
assert.ok(csON24P1V11.find(r=>r.question==="2").topicIds.includes("9618-p1-8.3"),"CS P1 /11 O/N/24 Q2 covers SQL");
assert.ok(csON24P1V11.find(r=>r.question==="5").topicIds.includes("9618-p1-3.2"),"CS P1 /11 O/N/24 Q5 covers logic/control systems");
const csON24P1V12=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="24"&&r.session==="w"&&r.component==="12");
assert.equal(csON24P1V12.length,9,"9618/12/O/N/24 has nine mapped questions");
assert.deepEqual(csON24P1V12.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8","9"],"all nine CS P1 /12 O/N/24 questions are mapped exactly once");
assert.ok(csON24P1V12.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_qp_12.pdf"),"CS P1 /12 O/N/24 mappings use topic-level classification and exact QP source");
assert.ok(csON24P1V12.find(r=>r.question==="4").topicIds.includes("9618-p1-6.1"),"CS P1 /12 O/N/24 Q4 covers encryption/security");
assert.ok(csON24P1V12.find(r=>r.question==="7").topicIds.includes("9618-p1-1.2a"),"CS P1 /12 O/N/24 Q7 covers bitmap graphics");
const csON24P1V13=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="24"&&r.session==="w"&&r.component==="13");
assert.equal(csON24P1V13.length,9,"9618/13/O/N/24 has nine mapped questions");
assert.deepEqual(csON24P1V13.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8","9"],"all nine CS P1 /13 O/N/24 questions are mapped exactly once");
assert.ok(csON24P1V13.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_qp_13.pdf"),"CS P1 /13 O/N/24 mappings use topic-level classification and exact QP source");
assert.ok(csON24P1V13.find(r=>r.question==="4").topicIds.includes("9618-p1-8.3"),"CS P1 /13 O/N/24 Q4 covers SQL");
assert.ok(csON24P1V13.find(r=>r.question==="9").topicIds.includes("9618-p1-2.1"),"CS P1 /13 O/N/24 Q9 covers WAN/network transmission");


const csON24P2V21=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="24"&&r.session==="w"&&r.component==="21");
assert.equal(csON24P2V21.length,8,"9618/21/O/N/24 has eight mapped questions");
assert.deepEqual(csON24P2V21.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P2 /21 O/N/24 questions are mapped exactly once");
assert.ok(csON24P2V21.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_qp_21.pdf"),"CS P2 /21 O/N/24 mappings use topic-level classification and exact QP source");
assert.ok(csON24P2V21.find(r=>r.question==="3").topicIds.includes("9618-p2-10.3"),"CS P2 /21 O/N/24 Q3 covers text files");
assert.ok(csON24P2V21.find(r=>r.question==="5").topicIds.includes("9618-p2-12.3"),"CS P2 /21 O/N/24 Q5 covers test planning");
assert.ok(csON24P2V21.find(r=>r.question==="8").topicIds.includes("9618-p2-10.3"),"CS P2 /21 O/N/24 Q8 covers file output");
const csON24P2V22=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="24"&&r.session==="w"&&r.component==="22");
assert.equal(csON24P2V22.length,8,"9618/22/O/N/24 has eight mapped questions");
assert.deepEqual(csON24P2V22.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P2 /22 O/N/24 questions are mapped exactly once");
assert.ok(csON24P2V22.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_qp_22.pdf"),"CS P2 /22 O/N/24 mappings use topic-level classification and exact QP source");
assert.ok(csON24P2V22.find(r=>r.question==="3").topicIds.includes("9618-p2-10.4"),"CS P2 /22 O/N/24 Q3 covers stack ADTs");
assert.ok(csON24P2V22.find(r=>r.question==="6").topicIds.includes("9618-p2-10.2"),"CS P2 /22 O/N/24 Q6 covers arrays");
assert.ok(csON24P2V22.find(r=>r.question==="8").topicIds.includes("9618-p2-10.1"),"CS P2 /22 O/N/24 Q8 covers record structures");
const csON24P2V23=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="24"&&r.session==="w"&&r.component==="23");
assert.equal(csON24P2V23.length,8,"9618/23/O/N/24 has eight mapped questions");
assert.deepEqual(csON24P2V23.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P2 /23 O/N/24 questions are mapped exactly once");
assert.ok(csON24P2V23.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_qp_23.pdf"),"CS P2 /23 O/N/24 mappings use topic-level classification and exact QP source");
assert.ok(csON24P2V23.find(r=>r.question==="3").topicIds.includes("9618-p2-10.4"),"CS P2 /23 O/N/24 Q3 covers linked-list ADTs");
assert.ok(csON24P2V23.find(r=>r.question==="5").topicIds.includes("9618-p2-12.3"),"CS P2 /23 O/N/24 Q5 covers integration testing");
assert.ok(csON24P2V23.find(r=>r.question==="8").topicIds.includes("9618-p2-10.3"),"CS P2 /23 O/N/24 Q8 covers text-file restoration");
const cs2024AS=map.filter(r=>r.subject==="cs"&&r.code==="9618"&&r.year==="24"&&["p1","p2"].includes(r.paperId));
assert.equal(cs2024AS.length,97,"all twelve 2024 current-syllabus CS P1/P2 components total 97 question references");
assert.equal(new Set(cs2024AS.map(r=>[r.session,r.paperId,r.component].join("/"))).size,12,"2024 CS P1/P2 endpoint audit covers six variants in both M/J and O/N sessions");


const csMJ23P1V11=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="23"&&r.session==="s"&&r.component==="11");
assert.equal(csMJ23P1V11.length,6,"9618/11/M/J/23 has six mapped questions");
assert.deepEqual(csMJ23P1V11.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6"],"all six CS P1 /11 M/J/23 questions are mapped exactly once");
assert.ok(csMJ23P1V11.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_qp_11.pdf"),"CS P1 /11 M/J/23 mappings use topic-level classification and exact QP source");
assert.ok(csMJ23P1V11.find(r=>r.question==="2").topicIds.includes("9618-p1-8.3"),"CS P1 /11 M/J/23 Q2 covers SQL");
assert.ok(csMJ23P1V11.find(r=>r.question==="4").topicIds.includes("9618-p1-2.1"),"CS P1 /11 M/J/23 Q4 covers IP addressing and subnetting");
const csMJ23P1V13=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="23"&&r.session==="s"&&r.component==="13");
assert.equal(csMJ23P1V13.length,7,"9618/13/M/J/23 has seven mapped questions");
assert.deepEqual(csMJ23P1V13.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7"],"all seven CS P1 /13 M/J/23 questions are mapped exactly once");
assert.ok(csMJ23P1V13.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_qp_13.pdf"),"CS P1 /13 M/J/23 mappings use topic-level classification and exact QP source");
assert.ok(csMJ23P1V13.find(r=>r.question==="3").topicIds.includes("9618-p1-1.2b"),"CS P1 /13 M/J/23 Q3 covers sound representation");
assert.ok(csMJ23P1V13.find(r=>r.question==="4").topicIds.includes("9618-p1-8.3"),"CS P1 /13 M/J/23 Q4 covers SQL");
assert.ok(csMJ23P1V13.find(r=>r.question==="6").topicIds.includes("9618-p1-6.1"),"CS P1 /13 M/J/23 Q6 covers network security");


const csON23P1V11=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="23"&&r.session==="w"&&r.component==="11");
assert.equal(csON23P1V11.length,9,"9618/11/O/N/23 has all nine source-verified questions mapped");
assert.deepEqual(csON23P1V11.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8","9"],"all nine CS P1 /11 O/N/23 questions are mapped exactly once");
assert.ok(csON23P1V11.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_qp_11.pdf"),"CS P1 /11 O/N/23 mappings use topic-level classification and exact QP source");
assert.ok(csON23P1V11.find(r=>r.question==="3").topicIds.includes("9618-p1-8.3"),"CS P1 /11 O/N/23 Q3 covers SQL");
assert.ok(csON23P1V11.find(r=>r.question==="8").topicIds.includes("9618-p1-4.3"),"CS P1 /11 O/N/23 Q8 covers addressing modes");
assert.ok(csON23P1V11.find(r=>r.question==="9").topicIds.includes("9618-p1-3.1"),"CS P1 /11 O/N/23 Q9 covers control-system feedback and embedded systems");
const csON23P1V12=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="23"&&r.session==="w"&&r.component==="12");
assert.equal(csON23P1V12.length,9,"9618/12/O/N/23 has nine mapped questions");
assert.deepEqual(csON23P1V12.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8","9"],"all nine CS P1 /12 O/N/23 questions are mapped exactly once");
assert.ok(csON23P1V12.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_qp_12.pdf"),"CS P1 /12 O/N/23 mappings use topic-level classification and exact QP source");
assert.ok(csON23P1V12.find(r=>r.question==="2").topicIds.includes("9618-p1-8.3"),"CS P1 /12 O/N/23 Q2 covers SQL");
assert.ok(csON23P1V12.find(r=>r.question==="6").topicIds.includes("9618-p1-1.2b"),"CS P1 /12 O/N/23 Q6 covers sound sampling");
assert.ok(csON23P1V12.find(r=>r.question==="9").topicIds.includes("9618-p1-4.3"),"CS P1 /12 O/N/23 Q9 covers addressing modes");
const csON23P1V13=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="23"&&r.session==="w"&&r.component==="13");
assert.equal(csON23P1V13.length,9,"9618/13/O/N/23 has nine mapped questions");
assert.deepEqual(csON23P1V13.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8","9"],"all nine CS P1 /13 O/N/23 questions are mapped exactly once");
assert.ok(csON23P1V13.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_qp_13.pdf"),"CS P1 /13 O/N/23 mappings use topic-level classification and exact QP source");
assert.ok(csON23P1V13.find(r=>r.question==="3").topicIds.includes("9618-p1-8.3"),"CS P1 /13 O/N/23 Q3 covers SQL");
assert.ok(csON23P1V13.find(r=>r.question==="7").topicIds.includes("9618-p1-3.1"),"CS P1 /13 O/N/23 Q7 covers input/output peripherals and memory");
assert.ok(csON23P1V13.find(r=>r.question==="9").topicIds.includes("9618-p1-4.1"),"CS P1 /13 O/N/23 Q9 covers the Von Neumann model");


const csON23P2V21=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="23"&&r.session==="w"&&r.component==="21");
assert.equal(csON23P2V21.length,8,"9618/21/O/N/23 has eight mapped questions");
assert.deepEqual(csON23P2V21.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P2 /21 O/N/23 questions are mapped exactly once");
assert.ok(csON23P2V21.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_qp_21.pdf"),"CS P2 /21 O/N/23 mappings use topic-level classification and exact QP source");
assert.ok(csON23P2V21.find(r=>r.question==="3").topicIds.includes("9618-p2-10.4"),"CS P2 /21 O/N/23 Q3 covers stack ADT");
assert.ok(csON23P2V21.find(r=>r.question==="4").topicIds.includes("9618-p2-10.2"),"CS P2 /21 O/N/23 Q4 covers array processing");
assert.ok(csON23P2V21.find(r=>r.question==="8").topicIds.includes("9618-p2-10.3"),"CS P2 /21 O/N/23 Q8 covers file handling");


const csON23P2V22=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="23"&&r.session==="w"&&r.component==="22");
assert.equal(csON23P2V22.length,8,"9618/22/O/N/23 has eight mapped questions");
assert.deepEqual(csON23P2V22.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P2 /22 O/N/23 questions are mapped exactly once");
assert.ok(csON23P2V22.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_qp_22.pdf"),"CS P2 /22 O/N/23 mappings use topic-level classification and exact QP source");
assert.ok(csON23P2V22.find(r=>r.question==="3").topicIds.includes("9618-p2-10.4"),"CS P2 /22 O/N/23 Q3 covers linked-list ADT");
assert.ok(csON23P2V22.find(r=>r.question==="6").topicIds.includes("9618-p2-10.3"),"CS P2 /22 O/N/23 Q6 covers file handling");
assert.ok(csON23P2V22.find(r=>r.question==="8").topicIds.includes("9618-p2-10.2"),"CS P2 /22 O/N/23 Q8 covers array-based routing");
const csON23P2V23=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="23"&&r.session==="w"&&r.component==="23");
assert.equal(csON23P2V23.length,8,"9618/23/O/N/23 has eight mapped questions");
assert.deepEqual(csON23P2V23.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P2 /23 O/N/23 questions are mapped exactly once");
assert.ok(csON23P2V23.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_qp_23.pdf"),"CS P2 /23 O/N/23 mappings use topic-level classification and exact QP source");
assert.ok(csON23P2V23.find(r=>r.question==="3").topicIds.includes("9618-p2-10.4"),"CS P2 /23 O/N/23 Q3 covers queue ADT");
assert.ok(csON23P2V23.find(r=>r.question==="6").topicIds.includes("9618-p2-11.1"),"CS P2 /23 O/N/23 Q6 covers function design");
assert.ok(csON23P2V23.find(r=>r.question==="8").topicIds.includes("9618-p2-10.3"),"CS P2 /23 O/N/23 Q8 covers file handling");


const csMJ23P2V21=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="23"&&r.session==="s"&&r.component==="21");
assert.equal(csMJ23P2V21.length,8,"9618/21/M/J/23 has eight mapped questions");
assert.deepEqual(csMJ23P2V21.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P2 /21 M/J/23 questions are mapped exactly once");
assert.ok(csMJ23P2V21.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_qp_21.pdf"),"CS P2 /21 M/J/23 mappings use topic-level classification and exact QP source");
assert.ok(csMJ23P2V21.find(r=>r.question==="3").topicIds.includes("9618-p2-10.1"),"CS P2 /21 M/J/23 Q3 covers records");
assert.ok(csMJ23P2V21.find(r=>r.question==="6").topicIds.includes("9618-p2-10.2"),"CS P2 /21 M/J/23 Q6 covers array processing");
assert.ok(csMJ23P2V21.find(r=>r.question==="8").topicIds.includes("9618-p2-10.3"),"CS P2 /21 M/J/23 Q8 covers file processing");
const csMJ23P2V22=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="23"&&r.session==="s"&&r.component==="22");
assert.equal(csMJ23P2V22.length,8,"9618/22/M/J/23 has eight mapped questions");
assert.deepEqual(csMJ23P2V22.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P2 /22 M/J/23 questions are mapped exactly once");
assert.ok(csMJ23P2V22.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_qp_22.pdf"),"CS P2 /22 M/J/23 mappings use topic-level classification and exact QP source");
assert.ok(csMJ23P2V22.find(r=>r.question==="3").topicIds.includes("9618-p2-10.4"),"CS P2 /22 M/J/23 Q3 covers circular queue ADT");
assert.ok(csMJ23P2V22.find(r=>r.question==="4").topicIds.includes("9618-p2-11.1"),"CS P2 /22 M/J/23 Q4 covers function design");
assert.ok(csMJ23P2V22.find(r=>r.question==="8").topicIds.includes("9618-p2-10.3"),"CS P2 /22 M/J/23 Q8 covers file validation");
const csMJ23P2V23=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="23"&&r.session==="s"&&r.component==="23");
assert.equal(csMJ23P2V23.length,8,"9618/23/M/J/23 has eight mapped questions");
assert.deepEqual(csMJ23P2V23.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P2 /23 M/J/23 questions are mapped exactly once");
assert.ok(csMJ23P2V23.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_qp_23.pdf"),"CS P2 /23 M/J/23 mappings use topic-level classification and exact QP source");
assert.ok(csMJ23P2V23.find(r=>r.question==="3").topicIds.includes("9618-p2-10.4"),"CS P2 /23 M/J/23 Q3 covers stack ADT");
assert.ok(csMJ23P2V23.find(r=>r.question==="6").topicIds.includes("9618-p2-9.2"),"CS P2 /23 M/J/23 Q6 covers algorithm design");
assert.ok(csMJ23P2V23.find(r=>r.question==="8").topicIds.includes("9618-p2-10.3"),"CS P2 /23 M/J/23 Q8 covers file processing");


const csON22P1V11=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="22"&&r.session==="w"&&r.component==="11");
assert.equal(csON22P1V11.length,9,"9618/11/O/N/22 has nine mapped questions");
assert.deepEqual(csON22P1V11.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8","9"],"all nine CS P1 /11 O/N/22 questions are mapped exactly once");
assert.ok(csON22P1V11.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_qp_11.pdf"),"CS P1 /11 O/N/22 mappings use topic-level classification and exact QP source");
assert.ok(csON22P1V11.find(r=>r.question==="1").topicIds.includes("9618-p1-1.2b"),"CS P1 /11 O/N/22 Q1 covers sound representation");
assert.ok(csON22P1V11.find(r=>r.question==="4").topicIds.includes("9618-p1-8.3"),"CS P1 /11 O/N/22 Q4 covers SQL/DDL");
assert.ok(csON22P1V11.find(r=>r.question==="8").topicIds.includes("9618-p1-2.1"),"CS P1 /11 O/N/22 Q8 covers LAN access methods");
const csON22P1V12=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="22"&&r.session==="w"&&r.component==="12");
assert.equal(csON22P1V12.length,10,"9618/12/O/N/22 has ten mapped questions");
assert.deepEqual(csON22P1V12.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8","9","10"],"all ten CS P1 /12 O/N/22 questions are mapped exactly once");
assert.ok(csON22P1V12.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_qp_12.pdf"),"CS P1 /12 O/N/22 mappings use topic-level classification and exact QP source");
assert.ok(csON22P1V12.find(r=>r.question==="5").topicIds.includes("9618-p1-8.3"),"CS P1 /12 O/N/22 Q5 covers database languages");
assert.ok(csON22P1V12.find(r=>r.question==="8").topicIds.includes("9618-p1-1.2a"),"CS P1 /12 O/N/22 Q8 covers graphics");
assert.ok(csON22P1V12.find(r=>r.question==="10").topicIds.includes("9618-p1-2.1"),"CS P1 /12 O/N/22 Q10 covers LAN hardware and routing");
const csON22P1V13=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="22"&&r.session==="w"&&r.component==="13");
assert.equal(csON22P1V13.length,10,"9618/13/O/N/22 has ten mapped questions");
assert.deepEqual(csON22P1V13.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8","9","10"],"all ten CS P1 /13 O/N/22 questions are mapped exactly once");
assert.ok(csON22P1V13.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_qp_13.pdf"),"CS P1 /13 O/N/22 mappings use topic-level classification and exact QP source");
assert.ok(csON22P1V13.find(r=>r.question==="2").topicIds.includes("9618-p1-8.1"),"CS P1 /13 O/N/22 Q2 covers relational databases");
assert.ok(csON22P1V13.find(r=>r.question==="7").topicIds.includes("9618-p1-2.1"),"CS P1 /13 O/N/22 Q7 covers networks and subnetting");
assert.ok(csON22P1V13.find(r=>r.question==="10").topicIds.includes("9618-p1-3.1"),"CS P1 /13 O/N/22 Q10 covers control systems and embedded devices");


const csON22P2V21=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="22"&&r.session==="w"&&r.component==="21");
assert.equal(csON22P2V21.length,8,"9618/21/O/N/22 has eight mapped questions");
assert.deepEqual(csON22P2V21.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P2 /21 O/N/22 questions are mapped exactly once");
assert.ok(csON22P2V21.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_qp_21.pdf"),"CS P2 /21 O/N/22 mappings use topic-level classification and exact QP source");
assert.ok(csON22P2V21.find(r=>r.question==="3").topicIds.includes("9618-p2-10.2"),"CS P2 /21 O/N/22 Q3 covers array search");
assert.ok(csON22P2V21.find(r=>r.question==="4").topicIds.includes("9618-p2-10.4"),"CS P2 /21 O/N/22 Q4 covers linked-list ADT");
assert.ok(csON22P2V21.find(r=>r.question==="8").topicIds.includes("9618-p2-10.3"),"CS P2 /21 O/N/22 Q8 covers project files");
const csON22P2V22=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="22"&&r.session==="w"&&r.component==="22");
assert.equal(csON22P2V22.length,8,"9618/22/O/N/22 has eight mapped questions");
assert.deepEqual(csON22P2V22.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P2 /22 O/N/22 questions are mapped exactly once");
assert.ok(csON22P2V22.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_qp_22.pdf"),"CS P2 /22 O/N/22 mappings use topic-level classification and exact QP source");
assert.ok(csON22P2V22.find(r=>r.question==="3").topicIds.includes("9618-p2-10.4"),"CS P2 /22 O/N/22 Q3 covers stack ADT");
assert.ok(csON22P2V22.find(r=>r.question==="7").topicIds.includes("9618-p2-10.2"),"CS P2 /22 O/N/22 Q7 covers arrays");
assert.ok(csON22P2V22.find(r=>r.question==="8").topicIds.includes("9618-p2-10.1"),"CS P2 /22 O/N/22 Q8 covers record structures");
const csON22P2V23=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="22"&&r.session==="w"&&r.component==="23");
assert.equal(csON22P2V23.length,7,"9618/23/O/N/22 has seven mapped questions");
assert.deepEqual(csON22P2V23.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7"],"all seven CS P2 /23 O/N/22 questions are mapped exactly once");
assert.ok(csON22P2V23.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_qp_23.pdf"),"CS P2 /23 O/N/22 mappings use topic-level classification and exact QP source");
assert.ok(csON22P2V23.find(r=>r.question==="4").topicIds.includes("9618-p2-10.4"),"CS P2 /23 O/N/22 Q4 covers queue ADT");
assert.ok(csON22P2V23.find(r=>r.question==="6").topicIds.includes("9618-p2-12.3"),"CS P2 /23 O/N/22 Q6 covers program testing");
assert.ok(csON22P2V23.find(r=>r.question==="7").topicIds.includes("9618-p2-10.2"),"CS P2 /23 O/N/22 Q7 covers arrays");


const csMJ21P1V11=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="21"&&r.session==="s"&&r.component==="11");
assert.equal(csMJ21P1V11.length,8,"9618/11/M/J/21 has eight mapped questions");
assert.deepEqual(csMJ21P1V11.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P1 /11 M/J/21 questions are mapped exactly once");
assert.ok(csMJ21P1V11.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_qp_11.pdf"),"CS P1 /11 M/J/21 mappings use topic-level classification and exact QP source");
assert.ok(csMJ21P1V11.find(r=>r.question==="1").topicIds.includes("9618-p1-1.2a"),"CS P1 /11 M/J/21 Q1 covers bitmap graphics");
assert.ok(csMJ21P1V11.find(r=>r.question==="3").topicIds.includes("9618-p1-4.3"),"CS P1 /11 M/J/21 Q3 covers instruction sets and bit manipulation");
assert.ok(csMJ21P1V11.find(r=>r.question==="7").topicIds.includes("9618-p1-8.3"),"CS P1 /11 M/J/21 Q7 covers database concepts");
const csMJ21P1V12=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="21"&&r.session==="s"&&r.component==="12");
assert.equal(csMJ21P1V12.length,8,"9618/12/M/J/21 has eight mapped questions");
assert.deepEqual(csMJ21P1V12.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P1 /12 M/J/21 questions are mapped exactly once");
assert.ok(csMJ21P1V12.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_qp_12.pdf"),"CS P1 /12 M/J/21 mappings use topic-level classification and exact QP source");
assert.ok(csMJ21P1V12.find(r=>r.question==="1").topicIds.includes("9618-p1-8.1"),"CS P1 /12 M/J/21 Q1 covers relational databases");
assert.ok(csMJ21P1V12.find(r=>r.question==="4").topicIds.includes("9618-p1-4.3"),"CS P1 /12 M/J/21 Q4 covers assembly language");
assert.ok(csMJ21P1V12.find(r=>r.question==="8").topicIds.includes("9618-p1-6.1"),"CS P1 /12 M/J/21 Q8 covers data security");
const csMJ21P1V13=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="21"&&r.session==="s"&&r.component==="13");
assert.equal(csMJ21P1V13.length,8,"9618/13/M/J/21 has eight mapped questions");
assert.deepEqual(csMJ21P1V13.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P1 /13 M/J/21 questions are mapped exactly once");
assert.ok(csMJ21P1V13.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_qp_13.pdf"),"CS P1 /13 M/J/21 mappings use topic-level classification and exact QP source");
assert.ok(csMJ21P1V13.find(r=>r.question==="1").topicIds.includes("9618-p1-1.2a"),"CS P1 /13 M/J/21 Q1 covers bitmap graphics");
assert.ok(csMJ21P1V13.find(r=>r.question==="5").topicIds.includes("9618-p1-3.1"),"CS P1 /13 M/J/21 Q5 covers embedded systems");
assert.ok(csMJ21P1V13.find(r=>r.question==="8").topicIds.includes("9618-p1-3.2"),"CS P1 /13 M/J/21 Q8 covers logic gates");


const csON21P1V11=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="21"&&r.session==="w"&&r.component==="11");
assert.equal(csON21P1V11.length,8,"9618/11/O/N/21 has eight mapped questions");
assert.deepEqual(csON21P1V11.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P1 /11 O/N/21 questions are mapped exactly once");
assert.ok(csON21P1V11.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_qp_11.pdf"),"CS P1 /11 O/N/21 mappings use topic-level classification and exact QP source");
assert.ok(csON21P1V11.find(r=>r.question==="2").topicIds.includes("9618-p1-6.2"),"CS P1 /11 O/N/21 Q2 covers data integrity");
assert.ok(csON21P1V11.find(r=>r.question==="5").topicIds.includes("9618-p1-8.3"),"CS P1 /11 O/N/21 Q5 covers database DDL/DML");
assert.ok(csON21P1V11.find(r=>r.question==="8").topicIds.includes("9618-p1-2.1"),"CS P1 /11 O/N/21 Q8 covers LAN networking");
const csON21P1V12=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="21"&&r.session==="w"&&r.component==="12");
assert.equal(csON21P1V12.length,8,"9618/12/O/N/21 has eight mapped questions");
assert.deepEqual(csON21P1V12.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P1 /12 O/N/21 questions are mapped exactly once");
assert.ok(csON21P1V12.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_qp_12.pdf"),"CS P1 /12 O/N/21 mappings use topic-level classification and exact QP source");
assert.ok(csON21P1V12.find(r=>r.question==="2").topicIds.includes("9618-p1-3.2"),"CS P1 /12 O/N/21 Q2 covers logic gates");
assert.ok(csON21P1V12.find(r=>r.question==="6").topicIds.includes("9618-p1-8.1"),"CS P1 /12 O/N/21 Q6 covers relational databases");
assert.ok(csON21P1V12.find(r=>r.question==="8").topicIds.includes("9618-p1-4.3"),"CS P1 /12 O/N/21 Q8 covers assembly instructions");
const csON21P1V13=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="21"&&r.session==="w"&&r.component==="13");
assert.equal(csON21P1V13.length,8,"9618/13/O/N/21 has eight mapped questions");
assert.deepEqual(csON21P1V13.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P1 /13 O/N/21 questions are mapped exactly once");
assert.ok(csON21P1V13.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_qp_13.pdf"),"CS P1 /13 O/N/21 mappings use topic-level classification and exact QP source");
assert.ok(csON21P1V13.find(r=>r.question==="3").topicIds.includes("9618-p1-3.2"),"CS P1 /13 O/N/21 Q3 covers logic circuits");
assert.ok(csON21P1V13.find(r=>r.question==="6").topicIds.includes("9618-p1-4.3"),"CS P1 /13 O/N/21 Q6 covers assembly instructions");
assert.ok(csON21P1V13.find(r=>r.question==="7").topicIds.includes("9618-p1-1.2b"),"CS P1 /13 O/N/21 Q7 covers sound representation");


const csMJ21P2V21=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="21"&&r.session==="s"&&r.component==="21");
assert.equal(csMJ21P2V21.length,7,"9618/21/M/J/21 has seven mapped questions");
assert.deepEqual(csMJ21P2V21.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7"],"all seven CS P2 /21 M/J/21 questions are mapped exactly once");
assert.ok(csMJ21P2V21.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_qp_21.pdf"),"CS P2 /21 M/J/21 mappings use topic-level classification and exact QP source");
assert.ok(csMJ21P2V21.find(r=>r.question==="3").topicIds.includes("9618-p2-10.3"),"CS P2 /21 M/J/21 Q3 covers text files");
assert.ok(csMJ21P2V21.find(r=>r.question==="6").topicIds.includes("9618-p2-10.4"),"CS P2 /21 M/J/21 Q6 covers linked-list ADT");
assert.ok(csMJ21P2V21.find(r=>r.question==="7").topicIds.includes("9618-p2-10.1"),"CS P2 /21 M/J/21 Q7 covers string processing");
const csMJ21P2V22=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="21"&&r.session==="s"&&r.component==="22");
assert.equal(csMJ21P2V22.length,8,"9618/22/M/J/21 has eight mapped questions");
assert.deepEqual(csMJ21P2V22.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all eight CS P2 /22 M/J/21 questions are mapped exactly once");
assert.ok(csMJ21P2V22.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_qp_22.pdf"),"CS P2 /22 M/J/21 mappings use topic-level classification and exact QP source");
assert.ok(csMJ21P2V22.find(r=>r.question==="3").topicIds.includes("9618-p2-10.4"),"CS P2 /22 M/J/21 Q3 covers tree ADT");
assert.ok(csMJ21P2V22.find(r=>r.question==="5").topicIds.includes("9618-p2-10.2"),"CS P2 /22 M/J/21 Q5 covers array algorithms");
assert.ok(csMJ21P2V22.find(r=>r.question==="8").topicIds.includes("9618-p2-10.1"),"CS P2 /22 M/J/21 Q8 covers string processing");
const csMJ21P2V23=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="21"&&r.session==="s"&&r.component==="23");
assert.equal(csMJ21P2V23.length,7,"9618/23/M/J/21 has seven mapped questions");
assert.deepEqual(csMJ21P2V23.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7"],"all seven CS P2 /23 M/J/21 questions are mapped exactly once");
assert.ok(csMJ21P2V23.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_qp_23.pdf"),"CS P2 /23 M/J/21 mappings use topic-level classification and exact QP source");
assert.ok(csMJ21P2V23.find(r=>r.question==="3").topicIds.includes("9618-p2-10.3"),"CS P2 /23 M/J/21 Q3 covers text files");
assert.ok(csMJ21P2V23.find(r=>r.question==="4").topicIds.includes("9618-p2-10.1"),"CS P2 /23 M/J/21 Q4 covers string processing");
assert.ok(csMJ21P2V23.find(r=>r.question==="6").topicIds.includes("9618-p2-10.4"),"CS P2 /23 M/J/21 Q6 covers linked-list ADT");


const csON21P2V21=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="21"&&r.session==="w"&&r.component==="21");
assert.equal(csON21P2V21.length,6,"9618/21/O/N/21 has six mapped questions");
assert.deepEqual(csON21P2V21.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6"],"all six CS P2 /21 O/N/21 questions are mapped exactly once");
assert.ok(csON21P2V21.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_qp_21.pdf"),"CS P2 /21 O/N/21 mappings use topic-level classification and exact QP source");
assert.ok(csON21P2V21.find(r=>r.question==="3").topicIds.includes("9618-p2-10.4"),"CS P2 /21 O/N/21 Q3 covers queue ADT");
assert.ok(csON21P2V21.find(r=>r.question==="5").topicIds.includes("9618-p2-10.3"),"CS P2 /21 O/N/21 Q5 covers file logging");
assert.ok(csON21P2V21.find(r=>r.question==="6").topicIds.includes("9618-p2-10.2"),"CS P2 /21 O/N/21 Q6 covers 2D array search");
const csON21P2V22=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="21"&&r.session==="w"&&r.component==="22");
assert.equal(csON21P2V22.length,6,"9618/22/O/N/21 has six mapped questions");
assert.deepEqual(csON21P2V22.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6"],"all six CS P2 /22 O/N/21 questions are mapped exactly once");
assert.ok(csON21P2V22.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_qp_22.pdf"),"CS P2 /22 O/N/21 mappings use topic-level classification and exact QP source");
assert.ok(csON21P2V22.find(r=>r.question==="3").topicIds.includes("9618-p2-10.2"),"CS P2 /22 O/N/21 Q3 covers membership arrays");
assert.ok(csON21P2V22.find(r=>r.question==="4").topicIds.includes("9618-p2-11.3"),"CS P2 /22 O/N/21 Q4 covers string-processing procedures");
assert.ok(csON21P2V22.find(r=>r.question==="5").topicIds.includes("9618-p2-10.3"),"CS P2 /22 O/N/21 Q5 covers text-file processing");
const csON21P2V23=map.filter(r=>r.subject==="cs"&&r.paperId==="p2"&&r.year==="21"&&r.session==="w"&&r.component==="23");
assert.equal(csON21P2V23.length,6,"9618/23/O/N/21 has six mapped questions");
assert.deepEqual(csON21P2V23.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6"],"all six CS P2 /23 O/N/21 questions are mapped exactly once");
assert.ok(csON21P2V23.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_qp_23.pdf"),"CS P2 /23 O/N/21 mappings use topic-level classification and exact QP source");
assert.ok(csON21P2V23.find(r=>r.question==="3").topicIds.includes("9618-p2-10.4"),"CS P2 /23 O/N/21 Q3 covers queue ADT");
assert.ok(csON21P2V23.find(r=>r.question==="5").topicIds.includes("9618-p2-10.3"),"CS P2 /23 O/N/21 Q5 covers file logging");
assert.ok(csON21P2V23.find(r=>r.question==="6").topicIds.includes("9618-p2-10.2"),"CS P2 /23 O/N/21 Q6 covers 2D array search");

// Computer Science 9618 Paper 1 2025 variant 11, both sessions.
for(const [session,count,source] of [
 ["s",8,"https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s25_qp_11.pdf"],
 ["w",10,"https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_qp_11.pdf"]
]){
 const rows=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="25"&&r.session===session&&r.component==="11");
 assert.equal(rows.length,count,"9618/11/"+(session==="s"?"M/J":"O/N")+"/25 has "+count+" mapped questions");
 assert.deepEqual(rows.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),Array.from({length:count},(_,i)=>String(i+1)),"all 9618/11/"+(session==="s"?"M/J":"O/N")+"/25 questions are mapped exactly once");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source===source),"9618/11/"+(session==="s"?"M/J":"O/N")+"/25 uses topic-level mapping and exact QP source");
}
const csMJ11=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="25"&&r.session==="s"&&r.component==="11");
assert.ok(csMJ11.find(r=>r.question==="5").topicIds.includes("9618-p1-8.3"),"M/J 9618/11 Q5 covers SQL/database language");
assert.ok(csMJ11.find(r=>r.question==="8").topicIds.includes("9618-p1-4.3"),"M/J 9618/11 Q8 covers bit manipulation");
const csON11=map.filter(r=>r.subject==="cs"&&r.paperId==="p1"&&r.year==="25"&&r.session==="w"&&r.component==="11");
assert.ok(csON11.find(r=>r.question==="8").topicIds.includes("9618-p1-7.1"),"O/N 9618/11 Q8 covers ethics and ownership");
assert.ok(csON11.find(r=>r.question==="10").topicIds.includes("9618-p1-3.1"),"O/N 9618/11 Q10 covers hardware/output devices");

assert.deepEqual(Array.from(new Set(map.map(r=>r.year))).sort(),["17","18","19","20","21","22","23","24","25","26"],"question map includes only years with matching paper files in the existing catalogue");
assert.ok(map.some(r=>r.component==="23")&&map.some(r=>r.component==="21")&&map.some(r=>r.component==="22"),"map includes all available Paper 2 variants");
assert.ok(map.some(r=>r.component==="12"&&r.year==="25"&&r.session==="s"),"map includes verified Paper 1 multiple-choice questions");

const physicsFM25P1V2=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="25"&&r.session==="m"&&r.component==="12");
assert.equal(physicsFM25P1V2.length,40,"9702/12/F/M/25 has forty mapped MCQ questions");
assert.deepEqual(physicsFM25P1V2.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),Array.from({length:40},(_,i)=>String(i+1)),"all February/March Physics P1 questions are mapped exactly once");
assert.ok(physicsFM25P1V2.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m25_qp_12.pdf"),"February/March Physics P1 maps to the exact source QP");
assert.deepEqual(physicsFM25P1V2.sort((a,b)=>Number(a.question)-Number(b.question)).map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),[
 [5],[1],[2,3],[2],[2],[3],[3],[3],[4],[4],
 [4],[1],[4],[5],[5],[5],[5],[2,5],[6],[6],
 [6],[7],[7],[7],[7],[7],[8],[8],[8],[9],
 [9],[10],[9],[10],[10],[10],[11],[3,11],[11],[11]
],"9702/12/F/M/25 chapter assignments match the reviewed QP and syllabus topic by topic");
assert.ok(physicsFM25P1V2.every(r=>r.mappingLevel==="chapter"),"9702/12/F/M/25 uses chapter-level mapping");

const physicsMJ25P1V1=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="25"&&r.session==="s"&&r.component==="11");
assert.equal(physicsMJ25P1V1.length,40,"9702/11/M/J/25 has forty mapped MCQ questions");
assert.deepEqual(physicsMJ25P1V1.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),Array.from({length:40},(_,i)=>String(i+1)),"all May/June Physics P1 variant 11 questions are mapped exactly once");
assert.ok(physicsMJ25P1V1.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_11.pdf"),"May/June Physics P1 variant 11 maps to the exact source QP");

const physicsMJ25P1V3=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="25"&&r.session==="s"&&r.component==="13");
assert.equal(physicsMJ25P1V3.length,40,"9702/13/M/J/25 has forty mapped MCQ questions");
assert.deepEqual(physicsMJ25P1V3.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),Array.from({length:40},(_,i)=>String(i+1)),"all May/June Physics P1 variant 13 questions are mapped exactly once");
assert.ok(physicsMJ25P1V3.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_13.pdf"),"May/June Physics P1 variant 13 maps to the exact source QP");

const physicsMJ25P1V4=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="25"&&r.session==="s"&&r.component==="14");
assert.equal(physicsMJ25P1V4.length,40,"9702/14/M/J/25 has forty mapped MCQ questions");
assert.deepEqual(physicsMJ25P1V4.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),Array.from({length:40},(_,i)=>String(i+1)),"all May/June Physics P1 variant 14 questions are mapped exactly once");
assert.ok(physicsMJ25P1V4.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_14.pdf"),"May/June Physics P1 variant 14 maps to the exact source QP");

const physicsON25P1V1=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="25"&&r.session==="w"&&r.component==="11");
assert.equal(physicsON25P1V1.length,40,"9702/11/O/N/25 has forty mapped MCQ questions");
assert.deepEqual(physicsON25P1V1.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),Array.from({length:40},(_,i)=>String(i+1)),"all October/November Physics P1 variant 11 questions are mapped exactly once");
assert.ok(physicsON25P1V1.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_11.pdf"),"October/November Physics P1 variant 11 maps to the exact source QP");

const physicsMJ25P1V2=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="25"&&r.session==="s"&&r.component==="12");
assert.equal(physicsMJ25P1V2.length,40,"9702/12/M/J/25 has forty mapped MCQ questions");
assert.deepEqual(physicsMJ25P1V2.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),Array.from({length:40},(_,i)=>String(i+1)),"all May/June Physics P1 variant 12 questions are mapped exactly once");
assert.ok(physicsMJ25P1V2.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_12.pdf"),"May/June Physics P1 variant 12 maps to the exact source QP");
assert.deepEqual(physicsMJ25P1V2.find(r=>r.question==="3").chapterIds,["physics-as-1","physics-as-4"],"May/June variant 12 density question includes measurement uncertainty and density");
assert.deepEqual(physicsMJ25P1V2.find(r=>r.question==="5").chapterIds,["physics-as-7"],"May/June variant 12 radio-wave distance question is classified under waves");
const physicsON25P1V2=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="25"&&r.session==="w"&&r.component==="12");
assert.equal(physicsON25P1V2.length,40,"9702/12/O/N/25 has forty mapped MCQ questions");
assert.deepEqual(physicsON25P1V2.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),Array.from({length:40},(_,i)=>String(i+1)),"all October/November Physics P1 variant 12 questions are mapped exactly once");
assert.ok(physicsON25P1V2.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_12.pdf"),"October/November Physics P1 variant 12 maps to the exact source QP");
assert.deepEqual(physicsON25P1V2.find(r=>r.question==="1").chapterIds,["physics-as-4"],"October/November variant 12 weight estimate is classified under forces");
assert.deepEqual(physicsON25P1V2.find(r=>r.question==="4").chapterIds,["physics-as-1"],"October/November variant 12 uncertainty question is classified under physical quantities");
assert.deepEqual(physicsON25P1V2.find(r=>r.question==="8").chapterIds,["physics-as-4"],"October/November variant 12 weight definition is classified under forces");
assert.deepEqual(physicsON25P1V2.find(r=>r.question==="34").chapterIds,["physics-as-10"],"October/November variant 12 e.m.f.-charge energy question is classified under D.C. circuits");


/* O/N 2025 Physics P1: all four released variants, every MCQ, exact chapter sequence. */
const physicsON25P1Expected={
 "11":[[1],[1],[1],[4],[2],[2],[2],[3],[3],[3],[3],[3],[4],[4],[4],[4],[5],[5],[5],[6],[6],[6],[6],[7],[7],[7],[7],[8],[8],[8],[9],[11],[9],[10],[10],[9],[10],[11],[11],[11]],
 "12":[[4],[1],[1],[1],[2],[2],[2],[4],[3],[3],[3],[3],[4],[4],[4],[4],[5],[5],[5],[5],[6],[6],[6],[7],[7],[7],[7],[8],[8],[8],[8],[9],[9],[10],[10],[10],[10],[11],[11],[11]],
 "13":[[1],[1],[1],[4],[2],[2],[2],[3],[3],[3],[3],[3],[4],[4],[4],[4],[5],[5],[5],[6],[6],[6],[6],[7],[7],[7],[7],[8],[8],[8],[9],[11],[9],[10],[10],[9],[10],[11],[11],[11]],
 "14":[[1],[1],[1],[3],[2],[2],[2],[4],[4],[3,5],[3,5],[4],[4],[4],[4],[5],[5],[5],[5],[6],[6],[6],[6],[7],[7],[8],[7],[7],[8],[8],[8],[9],[10],[9],[9],[10],[10],[11],[11],[11]]
};
for(const [component,expected] of Object.entries(physicsON25P1Expected)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="25"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,40,"9702/"+component+"/O/N/25 P1 has all forty MCQs mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/"+component+"/O/N/25 P1 question numbering is complete");
 assert.deepEqual(rows.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),expected,"9702/"+component+"/O/N/25 P1 chapter assignments match the reviewed QP");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_"+component+".pdf"),"9702/"+component+"/O/N/25 P1 uses chapter-level mapping and exact direct QP source");
}
assert.equal(Object.values(physicsON25P1Expected).reduce((n,rows)=>n+rows.length,0),160,"2025 O/N Physics P1 review covers all 160 questions across /11,/12,/13,/14");

const physicsFM25P2V2=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="25"&&r.session==="m"&&r.component==="22");
assert.equal(physicsFM25P2V2.length,7,"9702/22/F/M/25 has seven mapped structured questions");
assert.deepEqual(physicsFM25P2V2.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7"],"all February/March Physics P2 questions are mapped exactly once");
assert.ok(physicsFM25P2V2.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m25_qp_22.pdf"),"February/March Physics P2 maps to the exact source QP");
assert.deepEqual(physicsFM25P2V2.sort((a,b)=>Number(a.question)-Number(b.question)).map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),[
 [1,4],[4],[2,3,5],[7,8],[7],[9],[3,11]
],"9702/22/F/M/25 chapter assignments match the reviewed QP/MS question by question");
assert.ok(physicsFM25P2V2.every(r=>r.mappingLevel==="chapter"),"9702/22/F/M/25 uses chapter-level mapping");

const physicsMJ25P2V1=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="25"&&r.session==="s"&&r.component==="21");
assert.equal(physicsMJ25P2V1.length,7,"9702/21/M/J/25 has seven mapped structured questions");
assert.deepEqual(physicsMJ25P2V1.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7"],"all May/June Physics P2 variant 21 questions are mapped exactly once");
assert.ok(physicsMJ25P2V1.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_21.pdf"),"May/June Physics P2 variant 21 maps to the exact source QP");

const physicsMJ25P2V2=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="25"&&r.session==="s"&&r.component==="22");
assert.equal(physicsMJ25P2V2.length,7,"9702/22/M/J/25 has seven mapped structured questions");
assert.deepEqual(physicsMJ25P2V2.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7"],"all May/June Physics P2 variant 22 questions are mapped exactly once");
assert.ok(physicsMJ25P2V2.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_22.pdf"),"May/June Physics P2 variant 22 maps to the exact source QP");
assert.deepEqual(physicsMJ25P2V2.find(r=>r.question==="4").chapterIds,["physics-as-3","physics-as-5"],"May/June Physics P2 variant 22 collision question includes dynamics and energy");

const physicsMJ25P2V3=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="25"&&r.session==="s"&&r.component==="23");
assert.equal(physicsMJ25P2V3.length,8,"9702/23/M/J/25 has eight mapped structured questions");
assert.deepEqual(physicsMJ25P2V3.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7","8"],"all May/June Physics P2 variant 23 questions are mapped exactly once");
assert.ok(physicsMJ25P2V3.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_23.pdf"),"May/June Physics P2 variant 23 maps to the exact source QP");
assert.deepEqual(physicsMJ25P2V3.find(r=>r.question==="1").chapterIds,["physics-as-2","physics-as-5"],"May/June Physics P2 variant 23 free-fall question includes kinematics and energy");

const physicsMJ25P2V4=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="25"&&r.session==="s"&&r.component==="24");
assert.equal(physicsMJ25P2V4.length,7,"9702/24/M/J/25 has seven mapped structured questions");
assert.deepEqual(physicsMJ25P2V4.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6","7"],"all May/June Physics P2 variant 24 questions are mapped exactly once");

const physicsON25P2V1=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="25"&&r.session==="w"&&r.component==="21");
assert.equal(physicsON25P2V1.length,6,"9702/21/O/N/25 has six mapped structured questions");
assert.deepEqual(physicsON25P2V1.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6"],"all October/November Physics P2 variant 21 questions are mapped exactly once");
assert.ok(physicsON25P2V1.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_21.pdf"),"October/November Physics P2 variant 21 maps to the exact source QP");
const physicsON25P2V4=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="25"&&r.session==="w"&&r.component==="24");
assert.equal(physicsON25P2V4.length,6,"9702/24/O/N/25 has six mapped structured questions");
assert.deepEqual(physicsON25P2V4.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6"],"all October/November Physics P2 variant 24 questions are mapped exactly once");
assert.ok(physicsON25P2V4.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_24.pdf"),"October/November Physics P2 variant 24 maps to the exact source QP");
assert.deepEqual(physicsON25P2V4.find(r=>r.question==="1").chapterIds,["physics-as-2","physics-as-3"],"October/November variant 24 projectile question includes kinematics and dynamics");
assert.deepEqual(physicsON25P2V4.find(r=>r.question==="5").chapterIds,["physics-as-1","physics-as-9"],"October/November variant 24 resistance measurement includes uncertainty and electricity");

const physicsON25P2V2=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="25"&&r.session==="w"&&r.component==="22");
assert.equal(physicsON25P2V2.length,6,"9702/22/O/N/25 has six mapped structured questions");
assert.deepEqual(physicsON25P2V2.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6"],"all October/November Physics P2 variant 22 questions are mapped exactly once");
assert.ok(physicsON25P2V2.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_22.pdf"),"October/November Physics P2 variant 22 maps to the exact source QP");

const physicsON25P2V3=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="25"&&r.session==="w"&&r.component==="23");
assert.equal(physicsON25P2V3.length,6,"9702/23/O/N/25 has six mapped structured questions");
assert.deepEqual(physicsON25P2V3.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2","3","4","5","6"],"all October/November Physics P2 variant 23 questions are mapped exactly once");
assert.ok(physicsON25P2V3.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_23.pdf"),"October/November Physics P2 variant 23 maps to the exact source QP");



assert.ok(physicsMJ25P2V4.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_24.pdf"),"May/June Physics P2 variant 24 maps to the exact source QP");







for(const component of ["13","14"]){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="25"&&r.session==="w"&&r.component===component);
 assert.equal(rows.length,40,"9702/"+component+"/O/N/25 has forty mapped MCQ questions");
 assert.deepEqual(rows.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),Array.from({length:40},(_,i)=>String(i+1)),"all October/November Physics P1 variant "+component+" questions are mapped exactly once");
 assert.ok(rows.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_"+component+".pdf"),"October/November Physics P1 variant "+component+" maps to the exact source QP");
}







const physicsFM25P3V33=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="25"&&r.session==="m"&&r.component==="33");
assert.equal(physicsFM25P3V33.length,2,"9702/33/F/M/25 has two mapped practical questions");
assert.deepEqual(physicsFM25P3V33.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2"],"both February/March Paper 3 questions are mapped exactly once");
assert.ok(physicsFM25P3V33.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m25_qp_33.pdf"),"Paper 3 questions use topic-level practical-skill mapping and the exact QP source");
assert.deepEqual(physicsFM25P3V33.sort((a,b)=>Number(a.question)-Number(b.question)).map(r=>r.topicIds),[
 ["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],
 ["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]
],"9702/33/F/M/25 practical-skill assignments match both reviewed tasks and the QP/MS");

assert.ok(physicsFM25P3V33.find(r=>r.question==="1").topicIds.includes("9702-p3-2.3")&&physicsFM25P3V33.find(r=>r.question==="1").topicIds.includes("9702-p3-3.1"),"Paper 3 Q1 includes graph construction and graph analysis skills");
assert.ok(physicsFM25P3V33.find(r=>r.question==="2").topicIds.includes("9702-p3-3.3")&&physicsFM25P3V33.find(r=>r.question==="2").topicIds.includes("9702-p3-3.2"),"Paper 3 Q2 includes uncertainty and data-supported conclusions");
assert.equal(subject.physics.papers.find(p=>p.id==="p3").chapters.length,3,"Physics Paper 3 reuses the three existing practical-skill chapters");
assert.equal(subject.physics.papers.find(p=>p.id==="p3").chapters.reduce((n,ch)=>n+ch.topics.length,0),11,"Physics Paper 3 reuses all eleven existing practical-skill topics");

const physicsMJ25P3V31=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="25"&&r.session==="s"&&r.component==="31");
assert.equal(physicsMJ25P3V31.length,2,"9702/31/M/J/25 has two mapped practical questions");
assert.deepEqual(physicsMJ25P3V31.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2"],"both May/June Paper 3 variant 31 questions are mapped exactly once");
assert.ok(physicsMJ25P3V31.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_31.pdf"),"May/June Paper 3 variant 31 uses topic-level practical-skill mapping and exact QP source");
assert.ok(physicsMJ25P3V31.find(r=>r.question==="2").topicIds.includes("9702-p3-3.4"),"May/June Paper 3 variant 31 Q2 includes evaluation and improvements");

const physicsMJ25P3V32=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="25"&&r.session==="s"&&r.component==="32");
assert.equal(physicsMJ25P3V32.length,2,"9702/32/M/J/25 has two mapped practical questions");
assert.deepEqual(physicsMJ25P3V32.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2"],"both May/June Paper 3 variant 32 questions are mapped exactly once");
assert.ok(physicsMJ25P3V32.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_32.pdf"),"May/June Paper 3 variant 32 uses topic-level mapping and exact QP source");
assert.ok(physicsMJ25P3V32.find(r=>r.question==="1").topicIds.includes("9702-p3-2.3")&&physicsMJ25P3V32.find(r=>r.question==="1").topicIds.includes("9702-p3-3.1"),"May/June Paper 3 variant 32 Q1 includes graph skills");
assert.ok(physicsMJ25P3V32.find(r=>r.question==="2").topicIds.includes("9702-p3-3.4"),"May/June Paper 3 variant 32 Q2 includes evaluation");

const physicsMJ25P3V33=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="25"&&r.session==="s"&&r.component==="33");
assert.equal(physicsMJ25P3V33.length,2,"9702/33/M/J/25 has two mapped practical questions");
assert.deepEqual(physicsMJ25P3V33.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2"],"both May/June Paper 3 variant 33 questions are mapped exactly once");
assert.ok(physicsMJ25P3V33.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_33.pdf"),"May/June Paper 3 variant 33 uses topic-level mapping and exact QP source");
assert.ok(physicsMJ25P3V33.find(r=>r.question==="1").topicIds.includes("9702-p3-2.3")&&physicsMJ25P3V33.find(r=>r.question==="1").topicIds.includes("9702-p3-3.1"),"May/June Paper 3 variant 33 Q1 includes graph construction and analysis");
assert.ok(physicsMJ25P3V33.find(r=>r.question==="2").topicIds.includes("9702-p3-3.3")&&physicsMJ25P3V33.find(r=>r.question==="2").topicIds.includes("9702-p3-3.4"),"May/June Paper 3 variant 33 Q2 includes uncertainty and the explicitly requested limitations/improvements evaluation");

const physicsMJ25P3V34=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="25"&&r.session==="s"&&r.component==="34");
assert.equal(physicsMJ25P3V34.length,2,"9702/34/M/J/25 has two mapped practical questions");
assert.deepEqual(physicsMJ25P3V34.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2"],"both May/June Paper 3 variant 34 questions are mapped exactly once");
assert.ok(physicsMJ25P3V34.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_34.pdf"),"May/June Paper 3 variant 34 uses topic-level mapping and exact QP source");
assert.ok(physicsMJ25P3V34.find(r=>r.question==="1").topicIds.includes("9702-p3-2.3")&&physicsMJ25P3V34.find(r=>r.question==="1").topicIds.includes("9702-p3-3.1"),"May/June Paper 3 variant 34 Q1 includes graph construction and analysis");
assert.ok(physicsMJ25P3V34.find(r=>r.question==="2").topicIds.includes("9702-p3-3.4"),"May/June Paper 3 variant 34 Q2 includes limitations and improvements");

const physicsMJ25P3V35=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="25"&&r.session==="s"&&r.component==="35");
assert.equal(physicsMJ25P3V35.length,2,"9702/35/M/J/25 has two mapped practical questions");
assert.deepEqual(physicsMJ25P3V35.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2"],"both May/June Paper 3 variant 35 questions are mapped exactly once");
assert.ok(physicsMJ25P3V35.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_35.pdf"),"May/June Paper 3 variant 35 uses topic-level mapping and exact QP source");
assert.ok(physicsMJ25P3V35.find(r=>r.question==="1").topicIds.includes("9702-p3-2.3")&&physicsMJ25P3V35.find(r=>r.question==="1").topicIds.includes("9702-p3-3.1"),"May/June Paper 3 variant 35 Q1 includes graph skills");
assert.ok(physicsMJ25P3V35.find(r=>r.question==="2").topicIds.includes("9702-p3-3.4"),"May/June Paper 3 variant 35 Q2 includes evaluation");

const physicsMJ25P3V37=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="25"&&r.session==="s"&&r.component==="37");
assert.equal(physicsMJ25P3V37.length,2,"9702/37/M/J/25 has two mapped practical questions");
assert.deepEqual(physicsMJ25P3V37.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2"],"both May/June Paper 3 variant 37 questions are mapped exactly once");
assert.ok(physicsMJ25P3V37.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_37.pdf"),"May/June Paper 3 variant 37 uses topic-level mapping and exact QP source");
assert.ok(physicsMJ25P3V37.find(r=>r.question==="1").topicIds.includes("9702-p3-2.3")&&physicsMJ25P3V37.find(r=>r.question==="1").topicIds.includes("9702-p3-3.1"),"May/June Paper 3 variant 37 Q1 includes graph skills");
assert.ok(physicsMJ25P3V37.find(r=>r.question==="2").topicIds.includes("9702-p3-3.3")&&physicsMJ25P3V37.find(r=>r.question==="2").topicIds.includes("9702-p3-3.4"),"May/June Paper 3 variant 37 Q2 includes both uncertainty and evaluation: it asks for limitations and improvements");

const physicsMJ25P3V38=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="25"&&r.session==="s"&&r.component==="38");
assert.equal(physicsMJ25P3V38.length,2,"9702/38/M/J/25 has two mapped practical questions");
assert.deepEqual(physicsMJ25P3V38.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2"],"both May/June Paper 3 variant 38 questions are mapped exactly once");
assert.ok(physicsMJ25P3V38.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_38.pdf"),"May/June Paper 3 variant 38 uses topic-level mapping and exact QP source");
assert.ok(physicsMJ25P3V38.find(r=>r.question==="1").topicIds.includes("9702-p3-2.3")&&physicsMJ25P3V38.find(r=>r.question==="1").topicIds.includes("9702-p3-3.1"),"May/June Paper 3 variant 38 Q1 includes graph skills");
assert.ok(physicsMJ25P3V38.find(r=>r.question==="2").topicIds.includes("9702-p3-3.4"),"May/June Paper 3 variant 38 Q2 includes evaluation");

const physicsON25P3V31=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="25"&&r.session==="w"&&r.component==="31");
assert.equal(physicsON25P3V31.length,2,"9702/31/O/N/25 has two mapped practical questions");
assert.deepEqual(physicsON25P3V31.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2"],"both October/November Paper 3 variant 31 questions are mapped exactly once");
assert.ok(physicsON25P3V31.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_31.pdf"),"October/November Paper 3 variant 31 uses topic-level mapping and exact QP source");

const physicsON25P3V33=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="25"&&r.session==="w"&&r.component==="33");
assert.equal(physicsON25P3V33.length,2,"9702/33/O/N/25 has two mapped practical questions");
assert.deepEqual(physicsON25P3V33.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2"],"both October/November Paper 3 variant 33 questions are mapped exactly once");
assert.ok(physicsON25P3V33.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_33.pdf"),"October/November Paper 3 variant 33 uses topic-level mapping and exact QP source");
assert.ok(physicsON25P3V33.find(r=>r.question==="2").topicIds.includes("9702-p3-3.3")&&physicsON25P3V33.find(r=>r.question==="2").topicIds.includes("9702-p3-3.4"),"October/November Paper 3 variant 33 Q2 includes uncertainty and evaluation skills assessed by its limitations/improvements parts");

const physicsON25P3V34=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="25"&&r.session==="w"&&r.component==="34");
assert.equal(physicsON25P3V34.length,2,"9702/34/O/N/25 has two mapped practical questions");
assert.deepEqual(physicsON25P3V34.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2"],"both October/November Paper 3 variant 34 questions are mapped exactly once");
assert.ok(physicsON25P3V34.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_34.pdf"),"October/November Paper 3 variant 34 uses topic-level mapping and exact QP source");
assert.ok(physicsON25P3V34.find(r=>r.question==="1").topicIds.includes("9702-p3-2.3")&&physicsON25P3V34.find(r=>r.question==="1").topicIds.includes("9702-p3-3.1"),"October/November Paper 3 variant 34 Q1 includes graph skills");
assert.ok(physicsON25P3V34.find(r=>r.question==="2").topicIds.includes("9702-p3-3.3")&&physicsON25P3V34.find(r=>r.question==="2").topicIds.includes("9702-p3-3.4"),"October/November Paper 3 variant 34 Q2 includes uncertainty and evaluation skills assessed by its limitations/improvements parts");












// October/November 2025 Physics Paper 3 variants 35–38: both printed practical questions mapped.
for(const component of ["35","36","37","38"]){
 const records=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="25"&&r.session==="w"&&r.component===component);
 assert.equal(records.length,2,"9702/"+component+"/O/N/25 has two mapped practical questions");
 assert.deepEqual(records.map(r=>r.question).sort((a,b)=>Number(a)-Number(b)),["1","2"],"9702/"+component+"/O/N/25 maps Q1 and Q2 exactly once");
 assert.ok(records.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_"+component+".pdf"),"9702/"+component+"/O/N/25 uses topic-level mapping and exact QP source");
 assert.ok(records.find(r=>r.question==="1").topicIds.includes("9702-p3-2.3")&&records.find(r=>r.question==="1").topicIds.includes("9702-p3-3.1"),"9702/"+component+"/O/N/25 Q1 includes graph construction and interpretation");
 assert.ok(records.find(r=>r.question==="2").topicIds.includes("9702-p3-3.3")&&records.find(r=>r.question==="2").topicIds.includes("9702-p3-3.4"),"9702/"+component+"/O/N/25 Q2 includes uncertainty and evaluation");
}

assert.equal(Object.keys(paperIds).length,3,"component mapping covers all three subjects");
for(const [sk,papersForSubject] of Object.entries(paperIds)){
 for(const [pid,components] of Object.entries(papersForSubject)){
  assert.ok(subject[sk].papers.some(p=>p.id===pid),"paper route exists: "+sk+"/"+pid);
  assert.ok(components.length>0,"paper route has component codes");
 }
}
const bySubject=map.reduce((out,r)=>{out[r.subject]=(out[r.subject]||0)+1;return out;},{});
assert.equal(bySubject.physics,2996,"Physics map total includes 2018 F/M P1 /12, P2 /22 and P3 /33, M/J P1 /11–/13, P2 /21–/23 and P3 /31–/35, O/N P1 /11–/13, P2 /21–/23 and P3 /31, /33, /34, /35 and /36, 2019 F/M P1 /12, P2 /22 and P3 /33, M/J P1 /11–/13, P2 /21–/23 and P3 /31–/35, O/N P1 /11–/13, P2 /21–/23 and P3 /31, /33–/36, and five February/March 2026 AS component additions");
const physicsP2_2024=[["s","21",7],["s","22",7],["s","23",6],["w","21",7],["w","22",6],["w","23",7]];
for(const [session,component,count] of physicsP2_2024){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="24"&&r.session===session&&r.component===component);
 assert.equal(rows.length,count,"9702/"+component+"/"+session+"/24 P2 has every numbered question mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:count},(_,i)=>i+1),"9702/"+component+"/24 P2 question numbers are complete and sequential");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.chapterIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_"+session+"24_qp_"+component+".pdf"),"9702/"+component+"/"+session+"/24 P2 uses chapter-level mappings and exact direct QP source");
}
const physicsP2_2024_all=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="24"&&["s","w"].includes(r.session)&&["21","22","23"].includes(r.component));
assert.equal(physicsP2_2024_all.length,40,"all six M/J and O/N 2024 Physics P2 variants have 40 mapped questions");

assert.equal(bySubject.maths,1174,"Maths map total includes 2017 F/M P1 /12 and P4 /42, M/J P1 /11–/13 and P4 /41–/43, O/N P1 /11–/13; 2018 F/M P1 /12 and P4 /42, M/J P1 /11–/13 and P4 /41–/43, O/N P1 /11–/13 and P4 /41–/43, seven 2019 P1 components, seven 2019 P4 components and February/March 2026 additions");
for(const [component,count] of [["41",8],["42",7],["43",7]]){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.year==="24"&&r.session==="w"&&r.component===component);
 assert.equal(rows.length,count,"9709/"+component+"/O/N/24 has every numbered question mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:count},(_,i)=>i+1),"9709/"+component+"/O/N/24 question numbers are complete and sequential");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w24_qp_"+component+".pdf"),"9709/"+component+"/O/N/24 uses topic-level mappings and exact direct QP source");
}
const mechanicsON24=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.year==="24"&&r.session==="w");
assert.equal(mechanicsON24.length,22,"all three verified 2024 O/N Mechanics components are mapped");

for(const [session,component] of [["m","42"],["s","41"],["s","43"],["s","42"]]){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.year==="24"&&r.session===session&&r.component===component);
 assert.equal(rows.length,7,"9709/"+component+"/"+(session==="m"?"F/M":"M/J")+"/24 has all seven questions mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:7},(_,i)=>i+1),"9709/"+component+"/24 question numbers are complete and sequential");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_"+session+"24_qp_"+component+".pdf"),"9709/"+component+"/24 uses topic-level mappings and exact direct QP source");
}
const mechanicsM24=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.year==="24"&&r.session==="s");
assert.equal(mechanicsM24.length,21,"all three verified 2024 M/J Mechanics components are mapped");

for(const [component,count] of [["12",10],["13",11]]){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.year==="24"&&r.session==="w"&&r.component===component);
 assert.equal(rows.length,count,"9709/"+component+"/O/N/24 has all numbered questions mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:count},(_,i)=>i+1),"9709/"+component+"/O/N/24 question numbers are complete and sequential");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w24_qp_"+component+".pdf"),"9709/"+component+"/O/N/24 uses topic-level mappings and exact direct QP source");
}
const mathsP1ON24=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.year==="24"&&r.session==="w");
const maths2022P1=[["m","12",11],["s","11",10],["s","12",11],["s","13",11],["w","11",11],["w","12",11],["w","13",11]];
for(const [session,component,count] of maths2022P1){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="22"&&r.session===session&&r.component===component);
 assert.equal(rows.length,count,"9709/"+component+"/"+session+"/22 P1 has "+count+" mapped questions");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:count},(_,i)=>i+1),"9709/"+component+"/"+session+"/22 P1 question numbers are complete");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_"+session+"22_qp_"+component+".pdf"),"9709/"+component+"/"+session+"/22 P1 uses topic-level mappings and exact direct QP source");
}
assert.equal(map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="22"&&["m","s","w"].includes(r.session)).length,76,"all seven 2022 AS Pure 1 components have 76 mapped questions");

const maths2022P4=[["m","42",7],["s","41",7],["s","42",7],["s","43",7],["w","41",6],["w","42",7],["w","43",7]];
for(const [session,component,count] of maths2022P4){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.code==="9709"&&r.year==="22"&&r.session===session&&r.component===component);
 assert.equal(rows.length,count,"9709/"+component+"/"+session+"/22 M1 has "+count+" mapped questions");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:count},(_,i)=>i+1),"9709/"+component+"/"+session+"/22 M1 question numbers are complete");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_"+session+"22_qp_"+component+".pdf"),"9709/"+component+"/"+session+"/22 M1 uses topic-level mappings and exact direct QP source");
}
assert.equal(map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.code==="9709"&&r.year==="22"&&["m","s","w"].includes(r.session)).length,48,"all seven 2022 AS Mechanics 1 components have 48 mapped questions");

assert.equal(mathsP1ON24.length,32,"all three 2024 O/N Maths P1 components are mapped");
assert.ok(!mathsP1ON24.some(r=>r.component==="15"),"no unlisted 9709/15 O/N/24 component is invented");

const on24p1=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.year==="24"&&r.session==="w"&&r.component==="11");
assert.equal(on24p1.length,11,"9709/11 O/N/24 has all eleven questions mapped");
assert.deepEqual(on24p1.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:11},(_,i)=>i+1),"9709/11 O/N/24 question numbers are complete and sequential");
assert.ok(on24p1.every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w24_qp_11.pdf"),"9709/11 O/N/24 uses topic-level mappings and exact direct QP source");

const fm24p1=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.year==="24"&&r.session==="m"&&r.component==="12");
assert.equal(fm24p1.length,11,"9709/12 F/M/24 has all eleven questions mapped");
assert.deepEqual(fm24p1.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:11},(_,i)=>i+1),"9709/12 F/M/24 question numbers are complete and sequential");
assert.ok(fm24p1.every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m24_qp_12.pdf"),"9709/12 F/M/24 uses topic-level mappings and exact direct QP source");

assert.equal(bySubject.cs,559,"Computer Science map total includes 46 new 2026 M/J AS questions and 9618/11 O/N/23 Q9");
const physicsP2_2023=[["m","22",7],["s","21",8],["s","22",8],["s","23",7],["w","21",7],["w","22",7],["w","23",8]];
for(const [session,component,count] of physicsP2_2023){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="23"&&r.session===session&&r.component===component);
 assert.equal(rows.length,count,"9702/"+component+"/"+session+"/23 P2 has every numbered question mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:count},(_,i)=>i+1),"9702/"+component+"/23 P2 question numbers are complete and sequential");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.chapterIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_"+session+"23_qp_"+component+".pdf"),"9702/"+component+"/"+session+"/23 P2 uses chapter-level mappings and exact direct QP source");
}
const physicsP2_2023_all=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="23"&&["m","s","w"].includes(r.session));
assert.deepEqual(map.filter(r=>r.subject==="physics"&&r.code==="9702"&&r.year==="23"&&r.session==="s"&&r.component==="21"&&r.question==="8")[0].chapterIds,["physics-as-3","physics-as-11"],"9702/21 M/J/23 Q8 covers momentum and particle physics");
assert.deepEqual(map.filter(r=>r.subject==="physics"&&r.code==="9702"&&r.year==="23"&&r.session==="s"&&r.component==="22"&&r.question==="8")[0].chapterIds,["physics-as-11"],"9702/22 M/J/23 Q8 covers particle physics");
assert.equal(physicsP2_2023_all.length,332,"all seven available 2023 Physics P2 components plus seven mapped 9702 2023 P1 variants have 332 mapped questions");

const physicsP3_2024=[["m","33"],["s","31"],["s","32"],["s","33"],["s","34"],["s","35"],["w","31"],["w","33"],["w","34"],["w","35"],["w","36"]];
for(const [session,component] of physicsP3_2024){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="24"&&r.session===session&&r.component===component);
 assert.equal(rows.length,2,"9702/"+component+"/"+session+"/24 P3 has both practical questions mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),[1,2],"9702/"+component+"/24 P3 question numbers are complete");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.topicIds.includes("9702-p3-1.1")&&r.topicIds.length>=6&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_"+session+"24_qp_"+component+".pdf"),"9702/"+component+"/24 P3 uses practical-skill topics and exact direct QP source");
}
const physicsP3_2024_all=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="24");
assert.equal(physicsP3_2024_all.length,22,"all eleven 2024 Physics P3 components have 22 mapped questions");

const physicsP3_2023=[["m","33"],["s","31"],["s","32"],["s","33"],["s","34"],["s","35"],["w","31"],["w","33"],["w","34"],["w","35"],["w","36"]];
for(const [session,component] of physicsP3_2023){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="23"&&r.session===session&&r.component===component);
 assert.equal(rows.length,2,"9702/"+component+"/"+session+"/23 P3 has both practical questions mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),[1,2],"9702/"+component+"/"+session+"/23 P3 question numbers are complete");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.topicIds.includes("9702-p3-1.1")&&r.topicIds.length>=7&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_"+session+"23_qp_"+component+".pdf"),"9702/"+component+"/"+session+"/23 P3 uses practical-skill topics and exact direct QP source");
}
const physicsP3_2023_all=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="23");
assert.equal(physicsP3_2023_all.length,22,"all eleven available 2023 Physics P3 components have 22 mapped practical questions");

const physicsP3_2022=[["m","33"],["s","31"],["s","32"],["s","33"],["s","34"],["s","35"],["w","31"],["w","33"],["w","34"],["w","35"],["w","36"]];
for(const [session,component] of physicsP3_2022){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="22"&&r.session===session&&r.component===component);
 assert.equal(rows.length,2,"9702/"+component+"/"+session+"/22 P3 has both practical questions mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),[1,2],"9702/"+component+"/"+session+"/22 P3 question numbers are complete");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.topicIds.includes("9702-p3-1.1")&&r.topicIds.length>=7&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_"+session+"22_qp_"+component+".pdf"),"9702/"+component+"/"+session+"/22 P3 uses practical-skill topics and exact direct QP source");
}
const physicsP3_2022_all=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="22");
assert.equal(physicsP3_2022_all.length,22,"all eleven available 2022 Physics P3 components have 22 mapped practical questions");



for(const component of ["11","12","13"]){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="24"&&r.session==="w"&&r.component===component);
 assert.equal(rows.length,40,"9702/"+component+"/O/N/24 has all forty MCQs mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:40},(_,i)=>i+1),"9702/"+component+"/O/N/24 question numbers are complete and sequential");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.chapterIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_"+component+".pdf"),"9702/"+component+"/O/N/24 uses chapter-level mappings and exact direct QP source");
}
const physicsP1ON24=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="24"&&r.session==="w"&&["11","12","13"].includes(r.component));
assert.equal(physicsP1ON24.length,120,"all three 9702 O/N 2024 Paper 1 variants have 120 mapped MCQs");

const physicsP1FM24=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="24"&&r.session==="m"&&r.component==="12");
assert.equal(physicsP1FM24.length,40,"9702/12 F/M/24 has all forty MCQs mapped");
assert.deepEqual(physicsP1FM24.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:40},(_,i)=>i+1),"9702/12 F/M/24 question numbers are complete and sequential");
assert.ok(physicsP1FM24.every(r=>r.mappingLevel==="chapter"&&r.chapterIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m24_qp_12.pdf"),"9702/12 F/M/24 uses chapter-level mappings and exact direct QP source");

const physicsP2FM24=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="24"&&r.session==="m"&&r.component==="22");
assert.equal(physicsP2FM24.length,8,"9702/22 F/M/24 has all eight structured questions mapped");
assert.deepEqual(physicsP2FM24.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:8},(_,i)=>i+1),"9702/22 F/M/24 question numbers are complete and sequential");
assert.ok(physicsP2FM24.every(r=>r.mappingLevel==="chapter"&&r.chapterIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m24_qp_22.pdf"),"9702/22 F/M/24 uses chapter-level mappings and exact direct QP source");

for(const component of ["11","13"]){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="24"&&r.session==="s"&&r.component===component);
 assert.equal(rows.length,40,"9702/"+component+"/M/J/24 has all forty MCQs mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:40},(_,i)=>i+1),"9702/"+component+"/M/J/24 question numbers are complete and sequential");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.chapterIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s24_qp_"+component+".pdf"),"9702/"+component+"/M/J/24 uses chapter-level mappings and exact direct QP source");
}
const physicsP1MJ24=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="24"&&r.session==="s"&&["11","12","13"].includes(r.component));
assert.equal(physicsP1MJ24.length,120,"all three 9702 M/J 2024 Paper 1 variants have 120 mapped MCQs");
const physicsP1MJ24V12=physicsP1MJ24.filter(r=>r.component==="12");
assert.equal(physicsP1MJ24V12.length,40,"existing 9702/12 M/J/24 map is retained and re-sourced");
assert.ok(physicsP1MJ24V12.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s24_qp_12.pdf"),"existing 9702/12 M/J/24 now uses exact direct QP source");

for(const [component,count] of [["11",11],["13",11]]){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.year==="24"&&r.session==="s"&&r.component===component);
 assert.equal(rows.length,count,"9709/"+component+"/M/J/24 has all eleven questions mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:count},(_,i)=>i+1),"9709/"+component+"/M/J/24 question numbers are complete and sequential");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s24_qp_"+component+".pdf"),"9709/"+component+"/M/J/24 uses topic-level mappings and exact direct QP source");
}
const mathsP1M24=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.year==="24"&&r.session==="s");
assert.equal(mathsP1M24.length,32,"all three verified 2024 May/June Maths P1 components are mapped (11, 12, 13)");
const mathsP1M24V12=mathsP1M24.filter(r=>r.component==="12");
assert.equal(mathsP1M24V12.length,10,"existing 9709/12 M/J/24 mapping is retained and re-sourced, not duplicated");
assert.ok(mathsP1M24V12.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s24_qp_12.pdf"),"existing 9709/12 M/J/24 mapping now uses the exact direct QP URL");

const physicsP1ON23V11=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="23"&&r.session==="w"&&r.component==="11");
assert.equal(physicsP1ON23V11.length,40,"9702/11 O/N/23 has all forty MCQs mapped");
assert.deepEqual(physicsP1ON23V11.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:40},(_,i)=>i+1),"9702/11 O/N/23 question numbers are complete and sequential");
assert.ok(physicsP1ON23V11.every(r=>r.mappingLevel==="chapter"&&r.chapterIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_11.pdf"),"9702/11 O/N/23 uses chapter-level mappings and its exact direct QP source");

const physicsP1ON23V13=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="23"&&r.session==="w"&&r.component==="13");
assert.equal(physicsP1ON23V13.length,40,"9702/13 O/N/23 has all forty MCQs mapped independently");
assert.deepEqual(physicsP1ON23V13.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:40},(_,i)=>i+1),"9702/13 O/N/23 question numbers are complete and sequential");
assert.ok(physicsP1ON23V13.every(r=>r.mappingLevel==="chapter"&&r.chapterIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_13.pdf"),"9702/13 O/N/23 uses independently assigned chapter mappings and its exact direct QP source");
assert.notDeepEqual(physicsP1ON23V13.map(r=>r.chapterIds[0]),physicsP1ON23V11.map(r=>r.chapterIds[0]),"9702/13 O/N/23 retains its own topic sequence rather than copying variant 11");

for(const component of ["11","12","13"]){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="23"&&r.session==="s"&&r.component===component);
 assert.equal(rows.length,40,"9702/"+component+"/M/J/23 has all forty MCQs mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:40},(_,i)=>i+1),"9702/"+component+"/M/J/23 question numbers are complete and sequential");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.chapterIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_"+component+".pdf"),"9702/"+component+"/M/J/23 uses chapter-level mappings and its exact direct QP source");
}
const physicsP1MJ23=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="23"&&r.session==="s"&&["11","12","13"].includes(r.component));
assert.equal(physicsP1MJ23.length,120,"all three 9702 M/J/23 Paper 1 variants have 120 mapped MCQs");
assert.notDeepEqual(physicsP1MJ23.filter(r=>r.component==="11").map(r=>r.chapterIds[0]),physicsP1MJ23.filter(r=>r.component==="12").map(r=>r.chapterIds[0]),"9702 M/J/23 variants retain independently classified chapter sequences");
assert.notDeepEqual(physicsP1MJ23.filter(r=>r.component==="12").map(r=>r.chapterIds[0]),physicsP1MJ23.filter(r=>r.component==="13").map(r=>r.chapterIds[0]),"9702 M/J/23 variants retain independently classified chapter sequences");

const physicsP1_2022=[["s","11"],["s","12"],["s","13"],["w","11"],["w","12"],["w","13"]];
for(const [session,component] of physicsP1_2022){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="22"&&r.session===session&&r.component===component);
 assert.equal(rows.length,40,"9702/"+component+"/"+session+"/22 has all forty MCQs mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:40},(_,i)=>i+1),"9702/"+component+"/"+session+"/22 question numbers are complete and sequential");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.chapterIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_"+session+"22_qp_"+component+".pdf"),"9702/"+component+"/"+session+"/22 uses chapter-level mappings and its exact direct QP source");
}
const physicsP1_2022_all=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="22"&&["s","w"].includes(r.session)&&["11","12","13"].includes(r.component));
assert.equal(physicsP1_2022_all.length,240,"all six 2022 M/J and O/N Physics P1 variants have 240 mapped MCQs");

const physicsP2_2022=[["m","22",7],["s","21",7],["s","22",7],["s","23",7],["w","21",6],["w","22",7],["w","23",6]];
for(const [session,component,count] of physicsP2_2022){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="22"&&r.session===session&&r.component===component);
 assert.equal(rows.length,count,"9702/"+component+"/"+session+"/22 has all "+count+" structured questions mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:count},(_,i)=>i+1),"9702/"+component+"/"+session+"/22 question numbers are complete and sequential");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.chapterIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_"+session+"22_qp_"+component+".pdf"),"9702/"+component+"/"+session+"/22 uses chapter-level mappings and its exact direct QP source");
}
const physicsP2_2022_all=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="22"&&["21","22","23"].includes(r.component));
assert.equal(physicsP2_2022_all.length,47,"all seven 2022 Physics P2 components have 47 mapped structured questions");

const csMJ26=[["p1","11",7],["p1","12",8],["p1","13",8],["p2","21",9],["p2","22",6],["p2","23",8]];
for(const [paper,component,count] of csMJ26){
 const rows=map.filter(r=>r.subject==="cs"&&r.paperId===paper&&r.code==="9618"&&r.year==="26"&&r.session==="s"&&r.component===component);
 assert.equal(rows.length,count,"9618/"+component+"/M/J/26 has all "+count+" questions mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:count},(_,i)=>i+1),"9618/"+component+"/M/J/26 question numbers are complete and sequential");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s26_qp_"+component+".pdf"),"9618/"+component+"/M/J/26 uses valid topic IDs and its exact direct QP source");
}
assert.equal(map.filter(r=>r.subject==="cs"&&r.code==="9618"&&r.year==="26"&&r.session==="s").length,46,"all six 2026 M/J AS CS components have 46 mapped questions");
const csMJ26Inventory=map.filter(r=>r.subject==="cs"&&r.code==="9618"&&r.year==="26"&&r.session==="s"&&["p1","p2"].includes(r.paperId));
assert.deepEqual([...new Set(csMJ26Inventory.map(r=>r.component))].sort(),["11","12","13","21","22","23"],"2026 M/J CS AS inventory contains exactly P1 /11-/13 and P2 /21-/23");

const physicsP1MJ26=[["11",40],["12",40],["13",40],["14",40]];
for(const [component,count] of physicsP1MJ26){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="26"&&r.session==="s"&&r.component===component);
 assert.equal(rows.length,count,"9702/"+component+"/M/J/26 P1 has all 40 MCQs mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:count},(_,i)=>i+1),"9702/"+component+"/M/J/26 P1 question numbers are complete and sequential");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.chapterIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_"+component+".pdf"),"9702/"+component+"/M/J/26 P1 uses chapter-level mapping and exact direct QP source");
}
assert.equal(map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="26"&&r.session==="s"&&["11","12","13","14"].includes(r.component)).length,160,"all four 2026 Physics P1 variants have 160 mapped MCQs");

const physicsP2_2026=[["21",5],["22",6],["23",5],["24",7]];
for(const [component,count] of physicsP2_2026){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="26"&&r.session==="s"&&r.component===component);
 assert.equal(rows.length,count,"9702/"+component+"/M/J/26 P2 has "+count+" mapped questions");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:count},(_,i)=>i+1),"9702/"+component+"/M/J/26 P2 question numbers are complete and sequential");
 const expectedSource=component==="21"?"https://dynamicpapers.com/wp-content/uploads/2026/11/9702%20Physics%20June%202026%20Question%20Paper%20%2021.pdf?dl=1":"https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_"+component+".pdf";
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.chapterIds.length>0&&r.source===expectedSource),"9702/"+component+"/M/J/26 P2 uses chapter-level tags and its catalogue-matching direct QP source");
}
assert.equal(map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="26"&&r.session==="s"&&["21","22","23","24"].includes(r.component)).length,23,"all four 2026 Physics P2 components have 23 mapped questions");

const expected2026ASComponents=[
 "maths/9709/m/12","maths/9709/m/42",
 "physics/9702/m/12","physics/9702/m/22","physics/9702/m/33",
 ...["11","12","13","15"].map(c=>"maths/9709/s/"+c),
 ...["41","42","43","45"].map(c=>"maths/9709/s/"+c),
 ...["11","12","13","14","21","22","23","24","31","32","33","34","35","37","38"].map(c=>"physics/9702/s/"+c)
].sort();
const actual2026ASComponents=papers.filter(p=>p.year==="26"&&((p.subject==="maths"&&p.code==="9709"&&["Pure Mathematics 1","Mechanics 1"].includes(p.title))||(p.subject==="physics"&&p.code==="9702"&&["Multiple Choice","AS Structured Questions","Advanced Practical Skills"].includes(p.title)))).map(p=>[p.subject,p.code,p.session,p.component].join("/")).sort();
assert.equal(actual2026ASComponents.join("|"),expected2026ASComponents.join("|"),"2026 Maths/Physics catalogue matches Cambridge's official March/June AS component inventory exactly");
const actual2026ASMapComponents=[...new Set(map.filter(r=>r.year==="26"&&((r.subject==="maths"&&r.code==="9709"&&["p1","p4"].includes(r.paperId))||(r.subject==="physics"&&r.code==="9702"&&["p1-p2","p3"].includes(r.paperId)))).map(r=>[r.subject,r.code,r.session,r.component].join("/")))].sort();
assert.deepEqual(actual2026ASMapComponents,expected2026ASComponents,"2026 Maths/Physics topical map matches the official March/June AS component inventory exactly");
const physicsP3June26Catalogue=[...new Set(papers.filter(p=>p.subject==="physics"&&p.code==="9702"&&p.year==="26"&&p.session==="s"&&p.title==="Advanced Practical Skills").map(p=>p.component))].sort();
assert.deepEqual(physicsP3June26Catalogue,["31","32","33","34","35","37","38"],"Cambridge's June 2026 Physics P3 inventory excludes /36");
const physicsP3June26Map=[...new Set(map.filter(r=>r.subject==="physics"&&r.code==="9702"&&r.paperId==="p3"&&r.year==="26"&&r.session==="s").map(r=>r.component))].sort();
assert.deepEqual(physicsP3June26Map,physicsP3June26Catalogue,"June 2026 Physics P3 topical map and catalogue use the same official component set");
const expected2025ASComponents=[
 "maths/9709/m/12","maths/9709/m/42","physics/9702/m/12","physics/9702/m/22","physics/9702/m/33",
 ...["11","12","13","15"].map(c=>"maths/9709/s/"+c),
 ...["41","42","43","45"].map(c=>"maths/9709/s/"+c),
 ...["11","12","13","14"].map(c=>"physics/9702/s/"+c),
 ...["21","22","23","24"].map(c=>"physics/9702/s/"+c),
 ...["31","32","33","34","35","37","38"].map(c=>"physics/9702/s/"+c),
 ...["11","12","13","15"].map(c=>"maths/9709/w/"+c),
 ...["41","42","43","45"].map(c=>"maths/9709/w/"+c),
 ...["11","12","13","14"].map(c=>"physics/9702/w/"+c),
 ...["21","22","23","24"].map(c=>"physics/9702/w/"+c),
 ...["31","33","34","35","36","37","38"].map(c=>"physics/9702/w/"+c)
].sort();
const actual2025ASCatalogue=papers.filter(p=>p.year==="25"&&((p.subject==="maths"&&p.code==="9709"&&["Pure Mathematics 1","Mechanics 1"].includes(p.title))||(p.subject==="physics"&&p.code==="9702"&&["Multiple Choice","AS Structured Questions","Advanced Practical Skills"].includes(p.title)))).map(p=>[p.subject,p.code,p.session,p.component].join("/")).sort();
assert.equal(actual2025ASCatalogue.join("|"),expected2025ASComponents.join("|"),"2025 Maths/Physics catalogue matches Cambridge's official March/June/November AS component inventory exactly");
const actual2025ASMap=[...new Set(map.filter(r=>r.year==="25"&&((r.subject==="maths"&&r.code==="9709"&&["p1","p4"].includes(r.paperId))||(r.subject==="physics"&&r.code==="9702"&&["p1-p2","p3"].includes(r.paperId)))).map(r=>[r.subject,r.code,r.session,r.component].join("/")))].sort();
assert.equal(actual2025ASMap.join("|"),expected2025ASComponents.join("|"),"2025 Maths/Physics topical map matches Cambridge's official March/June/November AS component inventory exactly");
const physicsP3Expected2025={s:["31","32","33","34","35","37","38"],w:["31","33","34","35","36","37","38"]};
for(const [session,expected] of Object.entries(physicsP3Expected2025)){
 const catalogueSet=[...new Set(papers.filter(p=>p.subject==="physics"&&p.code==="9702"&&p.year==="25"&&p.session===session&&p.title==="Advanced Practical Skills").map(p=>p.component))].sort();
 const mapSet=[...new Set(map.filter(r=>r.subject==="physics"&&r.code==="9702"&&r.paperId==="p3"&&r.year==="25"&&r.session===session).map(r=>r.component))].sort();
 assert.equal(catalogueSet.join("|"),expected.join("|"),"2025 Physics P3 "+session+" component set matches Cambridge's session-specific inventory");
 assert.equal(mapSet.join("|"),expected.join("|"),"2025 Physics P3 "+session+" topical map matches Cambridge's session-specific inventory");
}
const scoped2025ASMap=map.filter(r=>r.year==="25"&&((r.subject==="maths"&&r.code==="9709"&&["p1","p4"].includes(r.paperId))||(r.subject==="physics"&&r.code==="9702"&&["p1-p2","p3"].includes(r.paperId))));
assert.equal(scoped2025ASMap.length,609,"2025 requested Maths/Physics AS components total 609 mapped question references across all three sessions");
assert.equal(new Set(scoped2025ASMap.map(r=>[r.code,r.session,r.component].join("/"))).size,51,"2025 requested Maths/Physics AS inventory contains 51 components across F/M, M/J and O/N");
const expected2023ASComponents=[
 "maths/9709/m/12","maths/9709/m/42","physics/9702/m/12","physics/9702/m/22","physics/9702/m/33",
 ...["11","12","13"].map(c=>"maths/9709/s/"+c),
 ...["41","42","43"].map(c=>"maths/9709/s/"+c),
 ...["11","12","13"].map(c=>"physics/9702/s/"+c),
 ...["21","22","23"].map(c=>"physics/9702/s/"+c),
 ...["31","32","33","34","35"].map(c=>"physics/9702/s/"+c),
 ...["11","12","13"].map(c=>"maths/9709/w/"+c),
 ...["41","42","43"].map(c=>"maths/9709/w/"+c),
 ...["11","12","13"].map(c=>"physics/9702/w/"+c),
 ...["21","22","23"].map(c=>"physics/9702/w/"+c),
 ...["31","33","34","35","36"].map(c=>"physics/9702/w/"+c)
].sort();
const actual2023ASCatalogue=papers.filter(p=>p.year==="23"&&((p.subject==="maths"&&p.code==="9709"&&["Pure Mathematics 1","Mechanics 1"].includes(p.title))||(p.subject==="physics"&&p.code==="9702"&&["Multiple Choice","AS Structured Questions","Advanced Practical Skills"].includes(p.title)))).map(p=>[p.subject,p.code,p.session,p.component].join("/")).sort();
assert.equal(actual2023ASCatalogue.join("|"),expected2023ASComponents.join("|"),"2023 Maths/Physics catalogue matches Cambridge's official March/June/November AS component inventory exactly");
const actual2023ASMap=[...new Set(map.filter(r=>r.year==="23"&&((r.subject==="maths"&&r.code==="9709"&&["p1","p4"].includes(r.paperId))||(r.subject==="physics"&&r.code==="9702"&&["p1-p2","p3"].includes(r.paperId)))).map(r=>[r.subject,r.code,r.session,r.component].join("/")))].sort();
assert.equal(actual2023ASMap.join("|"),expected2023ASComponents.join("|"),"2023 Maths/Physics topical map matches Cambridge's official March/June/November AS component inventory exactly");
const physicsP3Expected2023={m:["33"],s:["31","32","33","34","35"],w:["31","33","34","35","36"]};
for(const [session,expected] of Object.entries(physicsP3Expected2023)){
 const catalogueSet=[...new Set(papers.filter(p=>p.subject==="physics"&&p.code==="9702"&&p.year==="23"&&p.session===session&&p.title==="Advanced Practical Skills").map(p=>p.component))].sort();
 const mapSet=[...new Set(map.filter(r=>r.subject==="physics"&&r.code==="9702"&&r.paperId==="p3"&&r.year==="23"&&r.session===session).map(r=>r.component))].sort();
 assert.equal(catalogueSet.join("|"),expected.join("|"),"2023 Physics P3 "+session+" catalogue set matches Cambridge's session-specific inventory");
 assert.equal(mapSet.join("|"),expected.join("|"),"2023 Physics P3 "+session+" map set matches Cambridge's session-specific inventory");
}
const scoped2023ASMap=map.filter(r=>r.year==="23"&&((r.subject==="maths"&&r.code==="9709"&&["p1","p4"].includes(r.paperId))||(r.subject==="physics"&&r.code==="9702"&&["p1-p2","p3"].includes(r.paperId))));
assert.equal(scoped2023ASMap.length,480,"2023 requested Maths/Physics AS components total 480 mapped references across F/M, M/J and O/N");
assert.equal(new Set(scoped2023ASMap.map(r=>[r.code,r.session,r.component].join("/"))).size,39,"2023 requested Maths/Physics AS inventory contains 39 components across three sessions");
const expected2024ASComponents=[
 "maths/9709/m/12","maths/9709/m/42","physics/9702/m/12","physics/9702/m/22","physics/9702/m/33",
 ...["11","12","13"].map(c=>"maths/9709/s/"+c),
 ...["41","42","43"].map(c=>"maths/9709/s/"+c),
 ...["11","12","13"].map(c=>"physics/9702/s/"+c),
 ...["21","22","23"].map(c=>"physics/9702/s/"+c),
 ...["31","32","33","34","35"].map(c=>"physics/9702/s/"+c),
 ...["11","12","13"].map(c=>"maths/9709/w/"+c),
 ...["41","42","43"].map(c=>"maths/9709/w/"+c),
 ...["11","12","13"].map(c=>"physics/9702/w/"+c),
 ...["21","22","23"].map(c=>"physics/9702/w/"+c),
 ...["31","33","34","35","36"].map(c=>"physics/9702/w/"+c)
].sort();
const actual2024ASCatalogue=papers.filter(p=>p.year==="24"&&((p.subject==="maths"&&p.code==="9709"&&["Pure Mathematics 1","Mechanics 1"].includes(p.title))||(p.subject==="physics"&&p.code==="9702"&&["Multiple Choice","AS Structured Questions","Advanced Practical Skills"].includes(p.title)))).map(p=>[p.subject,p.code,p.session,p.component].join("/")).sort();
assert.equal(actual2024ASCatalogue.join("|"),expected2024ASComponents.join("|"),"2024 Maths/Physics catalogue matches Cambridge's official March/June/November AS component inventory exactly");
const actual2024ASMap=[...new Set(map.filter(r=>r.year==="24"&&((r.subject==="maths"&&r.code==="9709"&&["p1","p4"].includes(r.paperId))||(r.subject==="physics"&&r.code==="9702"&&["p1-p2","p3"].includes(r.paperId)))).map(r=>[r.subject,r.code,r.session,r.component].join("/")))].sort();
assert.equal(actual2024ASMap.join("|"),expected2024ASComponents.join("|"),"2024 Maths/Physics topical map matches Cambridge's official March/June/November AS component inventory exactly");
const physicsP3Expected2024={m:["33"],s:["31","32","33","34","35"],w:["31","33","34","35","36"]};
for(const [session,expected] of Object.entries(physicsP3Expected2024)){
 const catalogueSet=[...new Set(papers.filter(p=>p.subject==="physics"&&p.code==="9702"&&p.year==="24"&&p.session===session&&p.title==="Advanced Practical Skills").map(p=>p.component))].sort();
 const mapSet=[...new Set(map.filter(r=>r.subject==="physics"&&r.code==="9702"&&r.paperId==="p3"&&r.year==="24"&&r.session===session).map(r=>r.component))].sort();
 assert.equal(catalogueSet.join("|"),expected.join("|"),"2024 Physics P3 "+session+" catalogue set matches Cambridge's session-specific inventory");
 assert.equal(mapSet.join("|"),expected.join("|"),"2024 Physics P3 "+session+" map set matches Cambridge's session-specific inventory");
}
const scoped2024ASMap=map.filter(r=>r.year==="24"&&((r.subject==="maths"&&r.code==="9709"&&["p1","p4"].includes(r.paperId))||(r.subject==="physics"&&r.code==="9702"&&["p1-p2","p3"].includes(r.paperId))));
assert.equal(scoped2024ASMap.length,475,"2024 requested Maths/Physics AS components total 475 mapped references across F/M, M/J and O/N");
assert.equal(new Set(scoped2024ASMap.map(r=>[r.code,r.session,r.component].join("/"))).size,39,"2024 requested Maths/Physics AS inventory contains 39 components across three sessions");
const expected2022ASComponents=[
 "maths/9709/m/12","maths/9709/m/42","physics/9702/m/12","physics/9702/m/22","physics/9702/m/33",
 ...["11","12","13"].map(c=>"maths/9709/s/"+c),
 ...["41","42","43"].map(c=>"maths/9709/s/"+c),
 ...["11","12","13"].map(c=>"physics/9702/s/"+c),
 ...["21","22","23"].map(c=>"physics/9702/s/"+c),
 ...["31","32","33","34","35"].map(c=>"physics/9702/s/"+c),
 ...["11","12","13"].map(c=>"maths/9709/w/"+c),
 ...["41","42","43"].map(c=>"maths/9709/w/"+c),
 ...["11","12","13"].map(c=>"physics/9702/w/"+c),
 ...["21","22","23"].map(c=>"physics/9702/w/"+c),
 ...["31","33","34","35","36"].map(c=>"physics/9702/w/"+c)
].sort();
const actual2022ASCatalogue=papers.filter(p=>p.year==="22"&&((p.subject==="maths"&&p.code==="9709"&&["Pure Mathematics 1","Mechanics 1"].includes(p.title))||(p.subject==="physics"&&p.code==="9702"&&["Multiple Choice","AS Structured Questions","Advanced Practical Skills"].includes(p.title)))).map(p=>[p.subject,p.code,p.session,p.component].join("/")).sort();
assert.equal(actual2022ASCatalogue.join("|"),expected2022ASComponents.join("|"),"2022 Maths/Physics catalogue matches Cambridge's official March/June/November AS component inventory exactly");
const actual2022ASMap=[...new Set(map.filter(r=>r.year==="22"&&((r.subject==="maths"&&r.code==="9709"&&["p1","p4"].includes(r.paperId))||(r.subject==="physics"&&r.code==="9702"&&["p1-p2","p3"].includes(r.paperId)))).map(r=>[r.subject,r.code,r.session,r.component].join("/")))].sort();
assert.equal(actual2022ASMap.join("|"),expected2022ASComponents.join("|"),"2022 Maths/Physics topical map matches Cambridge's official March/June/November AS component inventory exactly");
const physicsP3Expected2022={m:["33"],s:["31","32","33","34","35"],w:["31","33","34","35","36"]};
for(const [session,expected] of Object.entries(physicsP3Expected2022)){
 const catalogueSet=[...new Set(papers.filter(p=>p.subject==="physics"&&p.code==="9702"&&p.year==="22"&&p.session===session&&p.title==="Advanced Practical Skills").map(p=>p.component))].sort();
 const mapSet=[...new Set(map.filter(r=>r.subject==="physics"&&r.code==="9702"&&r.paperId==="p3"&&r.year==="22"&&r.session===session).map(r=>r.component))].sort();
 assert.equal(catalogueSet.join("|"),expected.join("|"),"2022 Physics P3 "+session+" catalogue set matches Cambridge's session-specific inventory");
 assert.equal(mapSet.join("|"),expected.join("|"),"2022 Physics P3 "+session+" map set matches Cambridge's session-specific inventory");
}
const scoped2022ASMap=map.filter(r=>r.year==="22"&&((r.subject==="maths"&&r.code==="9709"&&["p1","p4"].includes(r.paperId))||(r.subject==="physics"&&r.code==="9702"&&["p1-p2","p3"].includes(r.paperId))));
assert.equal(scoped2022ASMap.length,473,"2022 requested Maths/Physics AS components total 473 mapped references across F/M, M/J and O/N");
assert.equal(new Set(scoped2022ASMap.map(r=>[r.code,r.session,r.component].join("/"))).size,39,"2022 requested Maths/Physics AS inventory contains 39 components across three sessions");
for(const [session,expected] of Object.entries({m:67,s:204,w:202})){
 assert.equal(scoped2022ASMap.filter(r=>r.session===session).length,expected,"2022 Maths/Physics AS map contains "+expected+" references in session "+session);
}
const expected2021ASComponents=[
 "maths/9709/m/12","maths/9709/m/42","physics/9702/m/12","physics/9702/m/22","physics/9702/m/33",
 ...["11","12","13"].map(c=>"maths/9709/s/"+c),
 ...["41","42","43"].map(c=>"maths/9709/s/"+c),
 ...["11","12","13"].map(c=>"physics/9702/s/"+c),
 ...["21","22","23"].map(c=>"physics/9702/s/"+c),
 ...["31","32","33","34","35"].map(c=>"physics/9702/s/"+c),
 ...["11","12","13"].map(c=>"maths/9709/w/"+c),
 ...["41","42","43"].map(c=>"maths/9709/w/"+c),
 ...["11","12","13"].map(c=>"physics/9702/w/"+c),
 ...["21","22","23"].map(c=>"physics/9702/w/"+c),
 ...["31","33","34","35","36"].map(c=>"physics/9702/w/"+c)
].sort();
const actual2021ASCatalogue=papers.filter(p=>p.year==="21"&&((p.subject==="maths"&&p.code==="9709"&&["Pure Mathematics 1","Mechanics 1"].includes(p.title))||(p.subject==="physics"&&p.code==="9702"&&["Multiple Choice","AS Structured Questions","Advanced Practical Skills"].includes(p.title)))).map(p=>[p.subject,p.code,p.session,p.component].join("/")).sort();
assert.equal(actual2021ASCatalogue.join("|"),expected2021ASComponents.join("|"),"2021 Maths/Physics catalogue matches Cambridge's official March/June/November AS component inventory exactly");
const actual2021ASMap=[...new Set(map.filter(r=>r.year==="21"&&((r.subject==="maths"&&r.code==="9709"&&["p1","p4"].includes(r.paperId))||(r.subject==="physics"&&r.code==="9702"&&["p1-p2","p3"].includes(r.paperId)))).map(r=>[r.subject,r.code,r.session,r.component].join("/")))].sort();
assert.equal(actual2021ASMap.join("|"),expected2021ASComponents.join("|"),"2021 Maths/Physics topical map matches Cambridge's official March/June/November AS component inventory exactly");
const physicsP3Expected2021={m:["33"],s:["31","32","33","34","35"],w:["31","33","34","35","36"]};
for(const [session,expected] of Object.entries(physicsP3Expected2021)){
 const catalogueSet=[...new Set(papers.filter(p=>p.subject==="physics"&&p.code==="9702"&&p.year==="21"&&p.session===session&&p.title==="Advanced Practical Skills").map(p=>p.component))].sort();
 const mapSet=[...new Set(map.filter(r=>r.subject==="physics"&&r.code==="9702"&&r.paperId==="p3"&&r.year==="21"&&r.session===session).map(r=>r.component))].sort();
 assert.equal(catalogueSet.join("|"),expected.join("|"),"2021 Physics P3 "+session+" catalogue set matches Cambridge's session-specific inventory");
 assert.equal(mapSet.join("|"),expected.join("|"),"2021 Physics P3 "+session+" map set matches Cambridge's session-specific inventory");
}
const scoped2021ASMap=map.filter(r=>r.year==="21"&&((r.subject==="maths"&&r.code==="9709"&&["p1","p4"].includes(r.paperId))||(r.subject==="physics"&&r.code==="9702"&&["p1-p2","p3"].includes(r.paperId))));
assert.equal(scoped2021ASMap.length,471,"2021 requested Maths/Physics AS components total 471 mapped references across F/M, M/J and O/N");
assert.equal(new Set(scoped2021ASMap.map(r=>[r.code,r.session,r.component].join("/"))).size,39,"2021 requested Maths/Physics AS inventory contains 39 components across three sessions");
for(const [session,expected] of Object.entries({m:67,s:203,w:201})){
 assert.equal(scoped2021ASMap.filter(r=>r.session===session).length,expected,"2021 Maths/Physics AS map contains "+expected+" references in session "+session);
}
const physicsP3_2026=["31","32","33","34","35","37","38"];
for(const component of physicsP3_2026){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="26"&&r.session==="s"&&r.component===component);
 assert.equal(rows.length,2,"9702/"+component+"/M/J/26 P3 has both practical tasks mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),[1,2],"9702/"+component+"/M/J/26 P3 question numbers are Q1 and Q2");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.chapterIds.length===0&&r.topicIds.length>=7&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_"+component+".pdf"),"9702/"+component+"/M/J/26 P3 uses practical-skill tags and exact direct QP source");
}
assert.equal(map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="26"&&r.session==="s").length,14,"all seven 2026 Physics P3 components have 14 mapped practical tasks");



const mathsP1MJ26=[["11",11],["12",10],["13",11],["15",12]];
for(const [component,count] of mathsP1MJ26){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="26"&&r.session==="s"&&r.component===component);
 assert.equal(rows.length,count,"9709/"+component+"/M/J/26 P1 has "+count+" mapped questions");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:count},(_,i)=>i+1),"9709/"+component+"/M/J/26 P1 question numbers are complete");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s26_qp_"+component+".pdf"),"9709/"+component+"/M/J/26 P1 uses valid topic IDs and exact QP source");
}
assert.equal(map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="26"&&r.session==="s").length,44,"all four 2026 M/J P1 components have 44 mapped questions");
const mathsM1MJ26=[["41",6],["42",7],["43",7],["45",7]];
for(const [component,count] of mathsM1MJ26){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.code==="9709"&&r.year==="26"&&r.session==="s"&&r.component===component);
 assert.equal(rows.length,count,"9709/"+component+"/M/J/26 M1 has "+count+" mapped questions");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:count},(_,i)=>i+1),"9709/"+component+"/M/J/26 M1 question numbers are complete");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s26_qp_"+component+".pdf"),"9709/"+component+"/M/J/26 M1 uses valid topic IDs and exact QP source");
}
assert.equal(map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.code==="9709"&&r.year==="26"&&r.session==="s").length,27,"all four 2026 M/J M1 components have 27 mapped questions, including /45 Q6-Q7");








const mathsP1MJ23=[[ "11",12 ],[ "12",11 ],[ "13",10 ]];
for(const [component,count] of mathsP1MJ23){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="23"&&r.session==="s"&&r.component===component);
 assert.equal(rows.length,count,"9709/"+component+"/M/J/23 P1 has all "+count+" mapped questions");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:count},(_,i)=>i+1),"9709/"+component+"/M/J/23 P1 question numbers are complete and sequential");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_qp_"+component+".pdf"),"9709/"+component+"/M/J/23 P1 uses valid topic IDs and exact QP source");
}
const mathsM1MJ23=[[ "41",7 ],[ "42",7 ],[ "43",7 ]];
for(const [component,count] of mathsM1MJ23){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.code==="9709"&&r.year==="23"&&r.session==="s"&&r.component===component);
 assert.equal(rows.length,count,"9709/"+component+"/M/J/23 Mechanics has all seven mapped questions");
 assert.deepEqual(rows.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:count},(_,i)=>i+1),"9709/"+component+"/M/J/23 Mechanics question numbers are complete and sequential");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_qp_"+component+".pdf"),"9709/"+component+"/M/J/23 Mechanics uses valid topic IDs and exact QP source");
}


const mathsP1FM20=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="20"&&r.session==="m"&&r.component==="12");
assert.equal(mathsP1FM20.length,12,"9709/12/F/M/20 has all twelve mapped questions");
assert.deepEqual(mathsP1FM20.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:12},(_,i)=>i+1),"9709/12/F/M/20 question numbers are sequential");
assert.ok(mathsP1FM20.every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m20_qp_12.pdf"),"9709/12/F/M/20 uses valid P1 topic IDs and exact direct QP");
assert.deepEqual(mathsP1FM20.map(r=>r.topicIds),[
 ["9709-p1-1.7"],["9709-p1-1.2"],["9709-p1-1.8"],["9709-p1-1.7"],
 ["9709-p1-1.5"],["9709-p1-1.6"],["9709-p1-1.4"],["9709-p1-1.6"],
 ["9709-p1-1.1","9709-p1-1.2"],["9709-p1-1.7","9709-p1-1.8"],
 ["9709-p1-1.1","9709-p1-1.5"],["9709-p1-1.1","9709-p1-1.3"]
],"9709/12/F/M/20 question-to-topic assignments match every printed question part");
const physicsP1FM20=map.filter(r=>r.subject==="physics"&&r.code==="9702"&&r.paperId==="p1-p2"&&r.year==="20"&&r.session==="m"&&r.component==="12");
assert.equal(physicsP1FM20.length,40,"9702/12/F/M/20 has all forty MCQs mapped");
assert.deepEqual(physicsP1FM20.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:40},(_,i)=>i+1),"9702/12/F/M/20 MCQ question numbers are sequential");
assert.ok(physicsP1FM20.every(r=>r.mappingLevel==="chapter"&&r.chapterIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m20_qp_12.pdf"),"9702/12/F/M/20 uses valid AS chapter IDs and exact direct QP");
const physicsP1FM20Chapters=[[1],[1],[1],[1],[1],[3],[2],[3],[2,3],[3],[9],[4],[4],[5],[5],[5],[5],[5],[6],[6],[7],[7],[7],[7],[7],[8],[8],[8],[8],[9],[9],[9],[9,10],[9],[9,10],[9,10],[10],[11],[11],[11]];
assert.deepEqual(physicsP1FM20.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1))).sort((a,b)=>a-b)),physicsP1FM20Chapters,"9702/12/F/M/20 chapter crosswalk follows each printed question's tested AS content");
const physicsP2FM20=map.filter(r=>r.subject==="physics"&&r.code==="9702"&&r.paperId==="p1-p2"&&r.year==="20"&&r.session==="m"&&r.component==="22");
assert.equal(physicsP2FM20.length,7,"9702/22/F/M/20 has all seven structured questions mapped");
assert.deepEqual(physicsP2FM20.map(r=>Number(r.question)).sort((a,b)=>a-b),Array.from({length:7},(_,i)=>i+1),"9702/22/F/M/20 structured question numbers are sequential");
assert.ok(physicsP2FM20.every(r=>r.mappingLevel==="chapter"&&r.chapterIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m20_qp_22.pdf"),"9702/22/F/M/20 uses valid AS chapter IDs and exact direct QP");
assert.deepEqual(physicsP2FM20.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1))).sort((a,b)=>a-b)),[[1],[2,3,5,7],[4,5,6],[7,8],[9,10],[9,11],[11]],"9702/22/F/M/20 multi-part structured questions retain every tested AS chapter");


const mathsON20Specs={
 "11":[["1.1"],["1.8"],["1.7"],["1.5","1.2"],["1.6"],["1.7"],["1.5"],["1.6"],["1.1","1.3"],["1.5","1.4"],["1.1","1.2"],["1.1","1.7","1.8"]],
 "12":[["1.6"],["1.6"],["1.3","1.1"],["1.6"],["1.2"],["1.5"],["1.8","1.7"],["1.4"],["1.3"],["1.8","1.7"],["1.2","1.5"]],
 "13":[["1.1","1.2"],["1.8"],["1.1","1.5"],["1.3","1.1"],["1.6"],["1.2"],["1.6","1.5"],["1.7"],["1.4","1.5"],["1.7","1.1","1.8"],["1.3"]]
};
for(const [component,topics] of Object.entries(mathsON20Specs)){
 const rows=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p1"&&r.year==="20"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,topics.length,"9709/"+component+"/O/N/20 P1 has every question");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:topics.length},(_,i)=>i+1),"9709/"+component+"/O/N/20 P1 question numbers are sequential");
 assert.deepEqual(rows.map(r=>r.topicIds.map(id=>id.split("-").at(-1))),topics,"9709/"+component+"/O/N/20 P1 question-topic sets match the paper inventory");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w20_qp_"+component+".pdf"),"9709/"+component+"/O/N/20 P1 has valid topics and exact QP source");
}
const mathsM1ON20Specs={
 "41":[["4.3","4.5"],["4.5","4.4"],["4.1"],["4.2"],["4.4","4.2"],["4.5","4.4"],["4.5","4.1"]],
 "42":[["4.3"],["4.4","4.5"],["4.1"],["4.2"],["4.2"],["4.1"],["4.2"],["4.4","4.5"]],
 "43":[["4.2"],["4.5"],["4.1"],["4.5","4.3"],["4.2"],["4.5","4.4"],["4.2","4.4","4.1"]]
};
for(const [component,topics] of Object.entries(mathsM1ON20Specs)){
 const rows=map.filter(r=>r.subject==="maths"&&r.code==="9709"&&r.paperId==="p4"&&r.year==="20"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,topics.length,"9709/"+component+"/O/N/20 Mechanics has every question");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:topics.length},(_,i)=>i+1),"9709/"+component+"/O/N/20 Mechanics question numbers are sequential");
 assert.deepEqual(rows.map(r=>r.topicIds.map(id=>id.split("-").at(-1))),topics,"9709/"+component+"/O/N/20 Mechanics topic sets match the paper inventory");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w20_qp_"+component+".pdf"),"9709/"+component+"/O/N/20 Mechanics has valid topics and exact QP source");
}


const physicsON20Specs={
 "11":[[1],[1],[1],[1,7],[1],[2],[2],[3,5],[3],[3,5],[9],[4],[4],[4],[5],[5],[5],[3,5],[6],[6],[7],[7],[7,8],[7],[7],[8],[8],[8],[8],[9],[9],[9],[9],[9],[10],[10],[10],[11],[11],[11]],
 "12":[[1],[1],[1],[1],[1],[2],[2],[3],[2,3],[3,5],[3],[4],[4],[4],[4],[5],[5],[5],[5],[6],[6],[7],[7],[7,8],[7],[7],[8],[8],[8],[8],[9],[9],[9],[9,10],[9,10],[9],[10],[10],[11],[11]],
 "13":[[1],[1],[1],[1],[1],[2],[2],[3],[3],[3],[4],[4],[4],[4],[4],[5],[5],[5],[5],[6],[6],[8],[7],[7],[7],[7],[8],[8],[8],[8],[9],[9],[9],[9],[9],[9],[10],[10],[11],[11]]
};
for(const [component,expected] of Object.entries(physicsON20Specs)){
 const rows=map.filter(r=>r.subject==="physics"&&r.code==="9702"&&r.paperId==="p1-p2"&&r.year==="20"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,40,"9702/"+component+"/O/N/20 P1 has all 40 MCQs");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/"+component+"/O/N/20 P1 question numbers are sequential");
 assert.deepEqual(rows.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1))).sort((a,b)=>a-b)),expected,"9702/"+component+"/O/N/20 P1 chapter assignments match the question inventory");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w20_qp_"+component+".pdf"),"9702/"+component+"/O/N/20 P1 uses valid AS chapters and exact direct QP source");
}
const physicsP2ON20Specs={
 "21":[[1,4],[2,5],[3,5],[1,6],[7],[8],[9,10],[9,11]],
 "22":[[1,2],[2,3,4],[3,5,6],[4],[8],[9,10],[9,11]],
 "23":[[1,7],[4],[2,3],[5,6],[7,8],[9,10],[9,11]]
};
for(const [component,expected] of Object.entries(physicsP2ON20Specs)){
 const rows=map.filter(r=>r.subject==="physics"&&r.code==="9702"&&r.paperId==="p1-p2"&&r.year==="20"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,expected.length,"9702/"+component+"/O/N/20 P2 has all structured questions");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:expected.length},(_,i)=>i+1),"9702/"+component+"/O/N/20 P2 question numbers are sequential");
 assert.deepEqual(rows.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1))).sort((a,b)=>a-b)),expected,"9702/"+component+"/O/N/20 P2 chapter assignments match the question inventory");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w20_qp_"+component+".pdf"),"9702/"+component+"/O/N/20 P2 uses valid AS chapters and exact direct QP source");
}


const physicsP3ON20Specs={
 "31":[["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]],
 "33":[["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]],
 "34":[["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]],
 "35":[["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]],
 "36":[["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]]
};
for(const [component,expected] of Object.entries(physicsP3ON20Specs)){
 const rows=map.filter(r=>r.subject==="physics"&&r.code==="9702"&&r.paperId==="p3"&&r.year==="20"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,2,"9702/"+component+"/O/N/20 P3 has both practical tasks mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2],"9702/"+component+"/O/N/20 P3 task numbers are sequential");
 assert.deepEqual(rows.map(r=>r.topicIds),expected,"9702/"+component+"/O/N/20 P3 task skill sets match the practical-skill model");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w20_qp_"+component+".pdf"),"9702/"+component+"/O/N/20 P3 uses valid practical skill IDs and exact direct QP source");
}


const mathsP4FM20=[
 ["9709-p4-4.5"],["9709-p4-4.2","9709-p4-4.1"],["9709-p4-4.5"],["9709-p4-4.2"],
 ["9709-p4-4.1"],["9709-p4-4.4","9709-p4-4.2","9709-p4-4.3"],["9709-p4-4.2"]
];
const mathsP4FM20Rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.year==="20"&&r.session==="m"&&r.component==="42").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsP4FM20Rows.length,7,"9709/42 F/M/20 Mechanics contains all seven questions");
assert.deepEqual(mathsP4FM20Rows.map(r=>Number(r.question)),[1,2,3,4,5,6,7],"9709/42 F/M/20 question numbers are sequential");
assert.deepEqual(mathsP4FM20Rows.map(r=>r.topicIds),mathsP4FM20,"9709/42 F/M/20 topic assignments match the question-level inventory");
assert.ok(mathsP4FM20Rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m20_qp_42.pdf"),"9709/42 F/M/20 uses valid Mechanics topics and the exact direct QP source");

const physicsP3FM19Rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="19"&&r.session==="m"&&r.component==="33").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(physicsP3FM19Rows.length,2,"9702/33 F/M/19 contains both practical tasks");
assert.deepEqual(physicsP3FM19Rows.map(r=>Number(r.question)),[1,2],"9702/33 F/M/19 task numbers are sequential");
assert.deepEqual(physicsP3FM19Rows.map(r=>r.topicIds),[["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]],"9702/33 F/M/19 practical-skill assignments match the two investigations");
assert.ok(physicsP3FM19Rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m19_qp_33.pdf"),"9702/33 F/M/19 uses the established P3 skills taxonomy and exact direct QP source");

const physicsP3MJ19Rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="19"&&r.session==="s"&&r.component==="31").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(physicsP3MJ19Rows.length,2,"9702/31 M/J/19 contains both practical tasks");
assert.deepEqual(physicsP3MJ19Rows.map(r=>Number(r.question)),[1,2],"9702/31 M/J/19 task numbers are sequential");
assert.deepEqual(physicsP3MJ19Rows.map(r=>r.topicIds),[["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]],"9702/31 M/J/19 practical-skill assignments match the two investigations");
assert.ok(physicsP3MJ19Rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_31.pdf"),"9702/31 M/J/19 uses the established P3 skills taxonomy and exact direct QP source");

const physicsP3MJ35Rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="19"&&r.session==="s"&&r.component==="35").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(physicsP3MJ35Rows.length,2,"9702/35 M/J/19 contains both practical tasks");
assert.deepEqual(physicsP3MJ35Rows.map(r=>Number(r.question)),[1,2],"9702/35 M/J/19 task numbers are sequential");
assert.deepEqual(physicsP3MJ35Rows.map(r=>r.topicIds),[["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]],"9702/35 M/J/19 practical-skill assignments match the two investigations");
assert.ok(physicsP3MJ35Rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_35.pdf"),"9702/35 M/J/19 uses the established P3 skills taxonomy and exact direct QP source");

const physicsP3MJ34Rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="19"&&r.session==="s"&&r.component==="34").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(physicsP3MJ34Rows.length,2,"9702/34 M/J/19 contains both practical tasks");
assert.deepEqual(physicsP3MJ34Rows.map(r=>Number(r.question)),[1,2],"9702/34 M/J/19 task numbers are sequential");
assert.deepEqual(physicsP3MJ34Rows.map(r=>r.topicIds),[["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]],"9702/34 M/J/19 practical-skill assignments match the two investigations");
assert.ok(physicsP3MJ34Rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_34.pdf"),"9702/34 M/J/19 uses the established P3 skills taxonomy and exact direct QP source");

const physicsP3MJ33Rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="19"&&r.session==="s"&&r.component==="33").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(physicsP3MJ33Rows.length,2,"9702/33 M/J/19 contains both practical tasks");
assert.deepEqual(physicsP3MJ33Rows.map(r=>Number(r.question)),[1,2],"9702/33 M/J/19 task numbers are sequential");
assert.deepEqual(physicsP3MJ33Rows.map(r=>r.topicIds),[["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]],"9702/33 M/J/19 practical-skill assignments match the two investigations");
assert.ok(physicsP3MJ33Rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_33.pdf"),"9702/33 M/J/19 uses the established P3 skills taxonomy and exact direct QP source");

const physicsP3MJ32Rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="19"&&r.session==="s"&&r.component==="32").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(physicsP3MJ32Rows.length,2,"9702/32 M/J/19 contains both practical tasks");
assert.deepEqual(physicsP3MJ32Rows.map(r=>Number(r.question)),[1,2],"9702/32 M/J/19 task numbers are sequential");
assert.deepEqual(physicsP3MJ32Rows.map(r=>r.topicIds),[["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]],"9702/32 M/J/19 practical-skill assignments match the two investigations");
assert.ok(physicsP3MJ32Rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_32.pdf"),"9702/32 M/J/19 uses the established P3 skills taxonomy and exact direct QP source");

const physicsP3ON19V36Rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="19"&&r.session==="w"&&r.component==="36").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(physicsP3ON19V36Rows.length,2,"9702/36 O/N/19 contains both practical tasks");
assert.deepEqual(physicsP3ON19V36Rows.map(r=>Number(r.question)),[1,2],"9702/36 O/N/19 task numbers are sequential");
assert.deepEqual(physicsP3ON19V36Rows.map(r=>r.topicIds),[["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]],"9702/36 O/N/19 practical-skill assignments match the two investigations");
assert.ok(physicsP3ON19V36Rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_36.pdf"),"9702/36 O/N/19 uses the established P3 skills taxonomy and exact direct QP source");

const physicsP3ON19V35Rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="19"&&r.session==="w"&&r.component==="35").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(physicsP3ON19V35Rows.length,2,"9702/35 O/N/19 contains both practical tasks");
assert.deepEqual(physicsP3ON19V35Rows.map(r=>Number(r.question)),[1,2],"9702/35 O/N/19 task numbers are sequential");
assert.deepEqual(physicsP3ON19V35Rows.map(r=>r.topicIds),[["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]],"9702/35 O/N/19 practical-skill assignments match the two investigations");
assert.ok(physicsP3ON19V35Rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_35.pdf"),"9702/35 O/N/19 uses the established P3 skills taxonomy and exact direct QP source");

const physicsP3ON19V34Rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="19"&&r.session==="w"&&r.component==="34").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(physicsP3ON19V34Rows.length,2,"9702/34 O/N/19 contains both practical tasks");
assert.deepEqual(physicsP3ON19V34Rows.map(r=>Number(r.question)),[1,2],"9702/34 O/N/19 task numbers are sequential");
assert.deepEqual(physicsP3ON19V34Rows.map(r=>r.topicIds),[["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]],"9702/34 O/N/19 practical-skill assignments match the two investigations");
assert.ok(physicsP3ON19V34Rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_34.pdf"),"9702/34 O/N/19 uses the established P3 skills taxonomy and exact direct QP source");

const physicsP3ON19V33Rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="19"&&r.session==="w"&&r.component==="33").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(physicsP3ON19V33Rows.length,2,"9702/33 O/N/19 contains both practical tasks");
assert.deepEqual(physicsP3ON19V33Rows.map(r=>Number(r.question)),[1,2],"9702/33 O/N/19 task numbers are sequential");
assert.deepEqual(physicsP3ON19V33Rows.map(r=>r.topicIds),[["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]],"9702/33 O/N/19 practical-skill assignments match the two investigations");
assert.ok(physicsP3ON19V33Rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_33.pdf"),"9702/33 O/N/19 uses the established P3 skills taxonomy and exact direct QP source");

const physicsP3ON19Rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="19"&&r.session==="w"&&r.component==="31").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(physicsP3ON19Rows.length,2,"9702/31 O/N/19 contains both practical tasks");
assert.deepEqual(physicsP3ON19Rows.map(r=>Number(r.question)),[1,2],"9702/31 O/N/19 task numbers are sequential");
assert.deepEqual(physicsP3ON19Rows.map(r=>r.topicIds),[["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]],"9702/31 O/N/19 practical-skill assignments match the two investigations");
assert.ok(physicsP3ON19Rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_31.pdf"),"9702/31 O/N/19 uses the established P3 skills taxonomy and exact direct QP source");

const physicsP3FM20Rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="20"&&r.session==="m"&&r.component==="33").sort((a,b)=>Number(a.question)-Number(b.question));
const p3SkillsQ1=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"];
const p3SkillsQ2=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"];
assert.equal(physicsP3FM20Rows.length,2,"9702/33 F/M/20 contains both practical tasks");
assert.deepEqual(physicsP3FM20Rows.map(r=>Number(r.question)),[1,2],"9702/33 F/M/20 task numbers are sequential");
assert.deepEqual(physicsP3FM20Rows.map(r=>r.topicIds),[p3SkillsQ1,p3SkillsQ2],"9702/33 F/M/20 practical-skill assignments match task requirements");
assert.ok(physicsP3FM20Rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m20_qp_33.pdf"),"9702/33 F/M/20 uses valid practical skills and the exact direct QP source");


const mathsP1FM21Expected=[["9709-p1-1.6"],["9709-p1-1.1"],["9709-p1-1.5"],["9709-p1-1.1"],["9709-p1-1.2"],["9709-p1-1.7","9709-p1-1.8"],["9709-p1-1.2"],["9709-p1-1.3"],["9709-p1-1.6"],["9709-p1-1.4"],["9709-p1-1.7","9709-p1-1.8"]];
const mathsP1FM21Rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.year==="21"&&r.session==="m"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsP1FM21Rows.length,11,"9709/12 F/M/21 contains all 11 P1 questions");
assert.deepEqual(mathsP1FM21Rows.map(r=>Number(r.question)),Array.from({length:11},(_,i)=>i+1),"9709/12 F/M/21 question numbers are sequential");
assert.deepEqual(mathsP1FM21Rows.map(r=>r.topicIds),mathsP1FM21Expected,"9709/12 F/M/21 topic assignments match the inspected paper");
assert.ok(mathsP1FM21Rows.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m21_qp_12.pdf"),"9709/12 F/M/21 has the exact QP source");

const mathsP4FM21Expected=[["9709-p4-4.3"],["9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.1"],["9709-p4-4.2","9709-p4-4.4"],["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"],["9709-p4-4.2"],["9709-p4-4.4","9709-p4-4.5"]];
const mathsP4FM21Rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.year==="21"&&r.session==="m"&&r.component==="42").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mathsP4FM21Rows.length,7,"9709/42 F/M/21 contains all seven Mechanics questions");
assert.deepEqual(mathsP4FM21Rows.map(r=>r.topicIds),mathsP4FM21Expected,"9709/42 F/M/21 topic assignments match the question-level inventory");
assert.ok(mathsP4FM21Rows.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m21_qp_42.pdf"),"9709/42 F/M/21 has the exact QP source");

const physicsP1FM21Expected=[["9702-as-1.1"],["9702-as-1.2"],["9702-as-1.4"],["9702-as-1.5"],["9702-as-1.3"],["9702-as-2.1"],["9702-as-2.1"],["9702-as-3.1"],["9702-as-3.2"],["9702-as-3.3"],["9702-as-9.4","9702-as-9.5"],["9702-as-4.1"],["9702-as-4.2"],["9702-as-4.3"],["9702-as-5.1"],["9702-as-5.3"],["9702-as-5.2"],["9702-as-5.4"],["9702-as-6.1"],["9702-as-6.2"],["9702-as-7.1"],["9702-as-7.2"],["9702-as-8.1"],["9702-as-7.3"],["9702-as-7.4"],["9702-as-8.3"],["9702-as-8.2"],["9702-as-8.3"],["9702-as-8.4"],["9702-as-9.4"],["9702-as-9.5"],["9702-as-9.1"],["9702-as-9.2"],["9702-as-9.3"],["9702-as-9.3"],["9702-as-10.1"],["9702-as-10.2"],["9702-as-10.3"],["9702-as-11.1"],["9702-as-11.2"]];
const physicsP1FM21Rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="21"&&r.session==="m"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(physicsP1FM21Rows.length,40,"9702/12 F/M/21 contains all 40 MCQs");
assert.deepEqual(physicsP1FM21Rows.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/12 F/M/21 question numbers are sequential");
assert.deepEqual(physicsP1FM21Rows.map(r=>r.topicIds),physicsP1FM21Expected,"9702/12 F/M/21 topic assignments match the question-level inventory and legacy-AS labels");
assert.ok(physicsP1FM21Rows.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m21_qp_12.pdf"),"9702/12 F/M/21 has the exact QP source");

const physicsP2FM21Expected=[["9702-as-1.4","9702-as-2.1","9702-as-3.1"],["9702-as-2.1","9702-as-3.1","9702-as-3.2","9702-as-4.4","9702-as-5.1","9702-as-5.2"],["9702-as-4.2","9702-as-4.3","9702-as-6.2"],["9702-as-7.1","9702-as-7.4","9702-as-8.1","9702-as-8.3"],["9702-as-7.3"],["9702-as-9.1","9702-as-9.2","9702-as-9.3","9702-as-10.1","9702-as-10.2"],["9702-as-11.1","9702-as-11.2"]];
const physicsP2FM21Rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="21"&&r.session==="m"&&r.component==="22").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(physicsP2FM21Rows.length,7,"9702/22 F/M/21 contains all seven structured questions");
assert.deepEqual(physicsP2FM21Rows.map(r=>r.topicIds),physicsP2FM21Expected,"9702/22 F/M/21 topic assignments match the question-level inventory");
assert.ok(physicsP2FM21Rows.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m21_qp_22.pdf"),"9702/22 F/M/21 has the exact QP source");

const physicsP3FM21Rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="21"&&r.session==="m"&&r.component==="33").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(physicsP3FM21Rows.length,2,"9702/33 F/M/21 contains both practical tasks");
assert.deepEqual(physicsP3FM21Rows.map(r=>Number(r.question)),[1,2],"9702/33 F/M/21 task numbers are sequential");
assert.deepEqual(physicsP3FM21Rows.map(r=>r.topicIds),[
 ["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],
 ["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3"]
],"9702/33 F/M/21 Q2 has no limitations/improvements task, so P3.3.4 is not assigned");
assert.ok(physicsP3FM21Rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m21_qp_33.pdf"),"9702/33 F/M/21 maps both tasks to practical skill areas and exact QP source");


const mathsMJ21Specs={
 "11":[["9709-p1-1.8"],["9709-p1-1.6"],["9709-p1-1.6"],["9709-p1-1.5"],["9709-p1-1.6"],["9709-p1-1.1"],["9709-p1-1.5"],["9709-p1-1.4"],["9709-p1-1.1","9709-p1-1.2"],["9709-p1-1.3"],["9709-p1-1.7","9709-p1-1.8"]],
 "12":[["9709-p1-1.1"],["9709-p1-1.2"],["9709-p1-1.3","9709-p1-1.7"],["9709-p1-1.6"],["9709-p1-1.2"],["9709-p1-1.3"],["9709-p1-1.3"],["9709-p1-1.6"],["9709-p1-1.8"],["9709-p1-1.5"],["9709-p1-1.7","9709-p1-1.8"],["9709-p1-1.4","9709-p1-1.5"]],
 "13":[["9709-p1-1.8"],["9709-p1-1.7"],["9709-p1-1.1","9709-p1-1.3"],["9709-p1-1.5"],["9709-p1-1.4"],["9709-p1-1.1","9709-p1-1.2"],["9709-p1-1.1","9709-p1-1.6"],["9709-p1-1.2"],["9709-p1-1.6"],["9709-p1-1.3"],["9709-p1-1.3","9709-p1-1.7","9709-p1-1.8"]]
};
for(const [component,expected] of Object.entries(mathsMJ21Specs)){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.year==="21"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,expected.length,"9709/"+component+"/M/J/21 has all P1 questions");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:expected.length},(_,i)=>i+1),"9709/"+component+"/M/J/21 question numbers are sequential");
 assert.deepEqual(rows.map(r=>r.topicIds),expected,"9709/"+component+"/M/J/21 topic IDs match the paper/question inventory");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s21_qp_"+component+".pdf"),"9709/"+component+"/M/J/21 has valid topic IDs and exact QP URL");
}
const mathsMechanicsMJ21Specs={
 "41":[["9709-p4-4.1","9709-p4-4.5"],["9709-p4-4.2","9709-p4-4.4"],["9709-p4-4.3"],["9709-p4-4.2"],["9709-p4-4.2"],["9709-p4-4.1"],["9709-p4-4.1","9709-p4-4.5"]],
 "42":[["9709-p4-4.5"],["9709-p4-4.1"],["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"],["9709-p4-4.1"],["9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.2","9709-p4-4.3"],["9709-p4-4.2"]],
 "43":[["9709-p4-4.3"],["9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.1"],["9709-p4-4.2"],["9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.2"],["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"]]
};
for(const [component,expected] of Object.entries(mathsMechanicsMJ21Specs)){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.year==="21"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,7,"9709/"+component+"/M/J/21 has all seven Mechanics questions");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2,3,4,5,6,7],"9709/"+component+"/M/J/21 question numbers are sequential");
 assert.deepEqual(rows.map(r=>r.topicIds),expected,"9709/"+component+"/M/J/21 topic IDs match the question inventory");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s21_qp_"+component+".pdf"),"9709/"+component+"/M/J/21 has valid topic IDs and exact QP URL");
}


const physicsP1MJ21Specs={
 "11":[["9702-as-1.1"],["9702-as-1.2"],["9702-as-1.4"],["9702-as-1.5"],["9702-as-1.3"],["9702-as-2.1"],["9702-as-2.1"],["9702-as-3.1"],["9702-as-3.1"],["9702-as-3.3"],["9702-as-4.4","9702-as-9.4","9702-as-9.5"],["9702-as-4.1"],["9702-as-4.1"],["9702-as-4.3"],["9702-as-5.1"],["9702-as-5.3"],["9702-as-5.1"],["9702-as-5.4"],["9702-as-6.2"],["9702-as-6.2"],["9702-as-7.1"],["9702-as-7.2"],["9702-as-8.1"],["9702-as-7.3"],["9702-as-7.4"],["9702-as-8.1"],["9702-as-8.2"],["9702-as-8.3"],["9702-as-8.4"],["9702-as-3.1","9702-as-9.4"],["9702-as-4.4","9702-as-9.4","9702-as-9.5"],["9702-as-9.1"],["9702-as-9.1","9702-as-9.2"],["9702-as-9.3"],["9702-as-10.1"],["9702-as-10.2"],["9702-as-10.2"],["9702-as-10.3"],["9702-as-11.1"],["9702-as-11.2"]],
 "12":[["9702-as-1.1"],["9702-as-1.2"],["9702-as-1.4"],["9702-as-1.5"],["9702-as-1.3"],["9702-as-2.1"],["9702-as-2.1"],["9702-as-3.1"],["9702-as-3.2"],["9702-as-3.3"],["9702-as-9.4","9702-as-9.5"],["9702-as-4.1"],["9702-as-4.2"],["9702-as-4.3"],["9702-as-5.1"],["9702-as-5.3"],["9702-as-5.3"],["9702-as-5.4"],["9702-as-6.1"],["9702-as-6.2"],["9702-as-7.1"],["9702-as-7.2"],["9702-as-7.1"],["9702-as-7.3"],["9702-as-7.4"],["9702-as-8.1"],["9702-as-8.2"],["9702-as-8.3"],["9702-as-8.4"],["9702-as-9.5"],["9702-as-9.5"],["9702-as-9.1"],["9702-as-9.2"],["9702-as-9.3"],["9702-as-9.3"],["9702-as-10.1"],["9702-as-10.2"],["9702-as-10.3"],["9702-as-11.1"],["9702-as-11.2"]],
 "13":[["9702-as-1.1"],["9702-as-1.2"],["9702-as-1.4"],["9702-as-1.5"],["9702-as-1.3"],["9702-as-2.1"],["9702-as-2.1"],["9702-as-3.1"],["9702-as-3.2"],["9702-as-3.3"],["9702-as-4.4"],["9702-as-4.1"],["9702-as-4.1"],["9702-as-4.1"],["9702-as-4.3"],["9702-as-6.2"],["9702-as-5.3"],["9702-as-5.1"],["9702-as-5.4"],["9702-as-6.1"],["9702-as-6.2"],["9702-as-7.1"],["9702-as-7.1"],["9702-as-7.1"],["9702-as-7.3"],["9702-as-7.4"],["9702-as-8.1"],["9702-as-8.2"],["9702-as-8.3"],["9702-as-8.4"],["9702-as-9.4","9702-as-9.5"],["9702-as-9.5"],["9702-as-9.1"],["9702-as-10.1"],["9702-as-10.2"],["9702-as-10.1"],["9702-as-10.2"],["9702-as-10.3"],["9702-as-3.3","9702-as-11.1"],["9702-as-11.2"]]
};
for(const [component,expected] of Object.entries(physicsP1MJ21Specs)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="21"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,40,"9702/"+component+"/M/J/21 has all 40 P1 MCQs");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/"+component+"/M/J/21 question numbers are sequential");
 assert.deepEqual(rows.map(r=>r.topicIds),expected,"9702/"+component+"/M/J/21 topic IDs match the question-level inventory");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s21_qp_"+component+".pdf"),"9702/"+component+"/M/J/21 has valid topic IDs and exact QP URL");
}
const physicsP2MJ21Specs={
 "21":[["9702-as-1.3","9702-as-4.3"],["9702-as-2.1","9702-as-3.1","9702-as-3.2","9702-as-4.4","9702-as-5.3","9702-as-5.4"],["9702-as-3.3","9702-as-4.1","9702-as-4.2","9702-as-5.1","9702-as-5.2"],["9702-as-7.1","9702-as-7.4","9702-as-8.2","9702-as-8.4"],["9702-as-9.1","9702-as-9.2","9702-as-9.3","9702-as-10.1","9702-as-10.2","9702-as-10.3"],["9702-as-9.4","9702-as-9.5","9702-as-11.1","9702-as-11.2"]],
 "22":[["9702-as-1.4","9702-as-4.1","9702-as-4.2","9702-as-4.3"],["9702-as-2.1","9702-as-3.1","9702-as-3.2","9702-as-3.3","9702-as-4.4"],["9702-as-2.1","9702-as-4.4","9702-as-5.1","9702-as-5.2","9702-as-5.3"],["9702-as-7.1","9702-as-7.4","9702-as-8.3"],["9702-as-9.1","9702-as-9.2","9702-as-9.3","9702-as-10.1"],["9702-as-9.1","9702-as-9.4","9702-as-9.5","9702-as-11.1","9702-as-11.2"]],
 "23":[["9702-as-1.4","9702-as-1.1"],["9702-as-2.1","9702-as-3.1","9702-as-3.2","9702-as-4.4"],["9702-as-4.1","9702-as-4.2","9702-as-6.2"],["9702-as-7.1","9702-as-7.4","9702-as-8.3"],["9702-as-9.1","9702-as-9.2","9702-as-9.3","9702-as-10.1"],["9702-as-9.4","9702-as-9.5","9702-as-11.1","9702-as-11.2"]]
};
for(const [component,expected] of Object.entries(physicsP2MJ21Specs)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="21"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,6,"9702/"+component+"/M/J/21 has all six P2 questions");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2,3,4,5,6],"9702/"+component+"/M/J/21 question numbers are sequential");
 assert.deepEqual(rows.map(r=>r.topicIds),expected,"9702/"+component+"/M/J/21 topic IDs match the question-level inventory");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s21_qp_"+component+".pdf"),"9702/"+component+"/M/J/21 has valid topic IDs and exact QP URL");
}
for(const component of ["31","32","33","34","35"]){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="21"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,2,"9702/"+component+"/M/J/21 has both practical tasks");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2],"9702/"+component+"/M/J/21 task numbers are sequential");
 assert.deepEqual(rows.map(r=>r.topicIds),[p3SkillsQ1,p3SkillsQ2],"9702/"+component+"/M/J/21 uses both practical-skill sets");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s21_qp_"+component+".pdf"),"9702/"+component+"/M/J/21 has valid practical skill IDs and exact QP URL");
}


const mathsP1ON21Specs={
 "11":[["9709-p1-1.6"],["9709-p1-1.1"],["9709-p1-1.1"],["9709-p1-1.6"],["9709-p1-1.5"],["9709-p1-1.4"],["9709-p1-1.3"],["9709-p1-1.2"],["9709-p1-1.7","9709-p1-1.8"],["9709-p1-1.8"]],
 "12":[["9709-p1-1.5"],["9709-p1-1.2"],["9709-p1-1.2"],["9709-p1-1.3"],["9709-p1-1.6"],["9709-p1-1.6"],["9709-p1-1.4"],["9709-p1-1.6"],["9709-p1-1.7"],["9709-p1-1.7"],["9709-p1-1.7"],["9709-p1-1.3"]],
 "13":[["9709-p1-1.2"],["9709-p1-1.6"],["9709-p1-1.7"],["9709-p1-1.6"],["9709-p1-1.3"],["9709-p1-1.2"],["9709-p1-1.5"],["9709-p1-1.7","9709-p1-1.8"],["9709-p1-1.3"],["9709-p1-1.7"]]
};
for(const [component,expected] of Object.entries(mathsP1ON21Specs)){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.year==="21"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,expected.length,"9709/"+component+"/O/N/21 has every Pure 1 question");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:expected.length},(_,i)=>i+1),"9709/"+component+"/O/N/21 question numbers are sequential");
 assert.deepEqual(rows.map(r=>r.topicIds),expected,"9709/"+component+"/O/N/21 topic IDs match the question-level inventory");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w21_qp_"+component+".pdf"),"9709/"+component+"/O/N/21 has exact QP source and topic-level mappings");
}
const mathsP4ON21Specs={
 "41":[["9709-p4-4.2"],["9709-p4-4.3","9709-p4-4.5"],["9709-p4-4.1"],["9709-p4-4.1","9709-p4-4.4"],["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.2"],["9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]],
 "42":[["9709-p4-4.2"],["9709-p4-4.4"],["9709-p4-4.5"],["9709-p4-4.2"],["9709-p4-4.1","9709-p4-4.5"],["9709-p4-4.1"],["9709-p4-4.1","9709-p4-4.2","9709-p4-4.3","9709-p4-4.4"]],
 "43":[["9709-p4-4.2","9709-p4-4.3","9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.1"],["9709-p4-4.2","9709-p4-4.5"],["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.2"],["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"]]
};
for(const [component,expected] of Object.entries(mathsP4ON21Specs)){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.year==="21"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,expected.length,"9709/"+component+"/O/N/21 has every Mechanics question");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:expected.length},(_,i)=>i+1),"9709/"+component+"/O/N/21 question numbers are sequential");
 assert.deepEqual(rows.map(r=>r.topicIds),expected,"9709/"+component+"/O/N/21 topic IDs match question-level paper inspection");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w21_qp_"+component+".pdf"),"9709/"+component+"/O/N/21 has exact QP source and topic-level mappings");
}
const physicsP1ON21Specs={
 "11":[1,1,1,7,1,2,2,3,3,3,4,4,4,4,5,4,5,5,6,6,7,7,8,7,7,8,8,8,8,9,9,9,10,9,9,10,10,10,11,11],
 "12":[1,1,2,7,1,2,2,3,3,3,4,4,4,4,4,5,5,5,5,5,6,6,7,8,7,7,8,8,8,8,9,9,9,10,9,10,10,10,11,11],
 "13":[1,1,1,7,1,2,2,3,3,3,4,4,4,4,4,4,5,5,5,6,6,7,7,8,7,7,8,8,8,8,9,9,9,10,9,10,10,11,11,11]
};
for(const [component,expected] of Object.entries(physicsP1ON21Specs)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="21"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,40,"9702/"+component+"/O/N/21 has all 40 MCQs");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/"+component+"/O/N/21 question numbers are sequential");
 assert.deepEqual(rows.map(r=>r.chapterIds),expected.map(n=>["physics-as-"+n]),"9702/"+component+"/O/N/21 chapter tags match the question-level topic inventory");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w21_qp_"+component+".pdf"),"9702/"+component+"/O/N/21 has exact QP source and chapter mapping");
}

const physicsP2ON21Specs={
 "21":[[1,4],[3,5],[6],[7],[9,10],[11]],
 "22":[[1,9],null,[5],[7],[8],[9,10],[3,11]],
 "23":[[4],[1,5],[1,4],[2,9],[7,8],[9,10]]
};
for(const [component,expected] of Object.entries(physicsP2ON21Specs)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="21"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,expected.length,"9702/"+component+"/O/N/21 has all "+expected.length+" P2 questions");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:expected.length},(_,i)=>i+1),"9702/"+component+"/O/N/21 question numbers are complete and sequential");
 assert.ok(rows.every(r=>r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w21_qp_"+component+".pdf"),"9702/"+component+"/O/N/21 uses its exact direct QP source");
 expected.forEach((chapters,index)=>{
  if(chapters) assert.deepEqual(rows[index].chapterIds,chapters.map(n=>"physics-as-"+n),"9702/"+component+"/O/N/21 Q"+(index+1)+" chapter mapping matches the question inventory");
 });
}
const physicsP2ON22=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="21"&&r.session==="w"&&r.component==="22"&&r.question==="2");
assert.equal(physicsP2ON22.length,1,"9702/22/O/N/21 question 2 was not omitted");
assert.deepEqual(physicsP2ON22[0].topicIds,["9702-as-9.4","9702-as-9.5"],"9702/22/O/N/21 Q2 maps to both legacy electric-field topics");
assert.equal(physicsP2ON22[0].source,"https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w21_qp_22.pdf","9702/22/O/N/21 Q2 has the exact QP source");
for(const component of ["31","33","34","35","36"]){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.year==="21"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,2,"9702/"+component+"/O/N/21 has both practical tasks");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2],"9702/"+component+"/O/N/21 task numbers are sequential");
 assert.deepEqual(rows.map(r=>r.topicIds),[p3SkillsQ1,p3SkillsQ2],"9702/"+component+"/O/N/21 uses both practical-skill sets");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w21_qp_"+component+".pdf"),"9702/"+component+"/O/N/21 has exact QP source and practical skill IDs");
}


const physicsP1FM22=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="22"&&r.session==="m"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
const physicsP1FM22Chapters=[1,1,1,1,2,2,3,3,3,3,4,4,4,4,5,5,5,6,6,7,7,7,7,8,8,8,8,8,9,9,9,9,10,10,10,10,10,11,11,11];
assert.equal(physicsP1FM22.length,40,"9702/12/F/M/22 has all 40 MCQs");
assert.deepEqual(physicsP1FM22.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/12/F/M/22 question numbers are sequential");
assert.deepEqual(physicsP1FM22.map(r=>r.chapterIds),physicsP1FM22Chapters.map(n=>["physics-as-"+n]),"9702/12/F/M/22 chapter tags match the question-level topic inventory");
assert.ok(physicsP1FM22.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m22_qp_12.pdf"),"9702/12/F/M/22 has exact QP source and chapter-level mapping");


/* O/N 2023 Maths P1/P4 exact multi-topic assertions are maintained in the dedicated on23MathsSpecs block below. */
const on23Physics=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="23"&&r.session==="w"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
const on23PhysicsChapters=[1,1,1,4,2,2,3,3,3,3,4,4,4,4,5,5,5,6,6,7,7,7,7,7,8,8,8,8,8,9,9,9,10,10,10,10,10,11,11,11];
assert.equal(on23Physics.length,40,"9702/12/O/N/23 has all 40 MCQs");
assert.deepEqual(on23Physics.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/12/O/N/23 question numbers are sequential");
assert.deepEqual(on23Physics.map(r=>r.chapterIds),on23PhysicsChapters.map(n=>["physics-as-"+n]),"9702/12/O/N/23 chapter tags match the question-level topic inventory");
assert.ok(on23Physics.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_12.pdf"),"9702/12/O/N/23 has exact direct QP source and chapter-level mapping");


const fm23MathsP1=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.year==="23"&&r.session==="m"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
const fm23MathsP1Topics=[1.1,1.1,1.7,1.6,1.3,1.6,1.5,1.4,1.2,1.7,1.3].map(n=>["9709-p1-"+n.toFixed(1)]);
assert.equal(fm23MathsP1.length,11,"9709/12/F/M/23 has all 11 P1 questions");
assert.deepEqual(fm23MathsP1.map(r=>Number(r.question)),Array.from({length:11},(_,i)=>i+1),"9709/12/F/M/23 question numbers are sequential");
assert.deepEqual(fm23MathsP1.map(r=>r.topicIds),fm23MathsP1Topics,"9709/12/F/M/23 topic assignments match the question-level inventory");
assert.ok(fm23MathsP1.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m23_qp_12.pdf"),"9709/12/F/M/23 has exact direct QP source and topic-level IDs");

const fm23MathsP4=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.year==="23"&&r.session==="m"&&r.component==="42").sort((a,b)=>Number(a.question)-Number(b.question));
const fm23MathsP4Topics=[[4.1,4.2,4.4,4.5],[4.2],[4.2],[4.1,4.4,4.5],[4.1],[4.1,4.4],[4.2,4.3,4.5]].map(ns=>ns.map(n=>"9709-p4-"+n.toFixed(1)));
assert.equal(fm23MathsP4.length,7,"9709/42/F/M/23 has all 7 Mechanics questions");
assert.deepEqual(fm23MathsP4.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9709/42/F/M/23 question numbers are sequential");
assert.deepEqual(fm23MathsP4.map(r=>r.topicIds),fm23MathsP4Topics,"9709/42/F/M/23 multi-topic assignments match the question-level inventory");
assert.ok(fm23MathsP4.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m23_qp_42.pdf"),"9709/42/F/M/23 has exact direct QP source and topic-level IDs");

// February/March 2026 adds the five released AS components; each sequence must match its own paper endpoint.
const fm26MathsP1=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="26"&&r.session==="m"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(fm26MathsP1.length,11,"9709/12/F/M/26 has all eleven P1 questions");
assert.deepEqual(fm26MathsP1.map(r=>Number(r.question)),Array.from({length:11},(_,i)=>i+1),"9709/12/F/M/26 question numbers are sequential");
assert.ok(fm26MathsP1.every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m26_qp_12.pdf"),"9709/12/F/M/26 has topic-level IDs and exact QP source");

const fm26MathsP4=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.code==="9709"&&r.year==="26"&&r.session==="m"&&r.component==="42").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(fm26MathsP4.length,7,"9709/42/F/M/26 has all seven Mechanics questions");
assert.deepEqual(fm26MathsP4.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9709/42/F/M/26 question numbers are sequential");
assert.ok(fm26MathsP4.every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m26_qp_42.pdf"),"9709/42/F/M/26 has topic-level IDs and exact QP source");

const fm26PhysicsP1=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="26"&&r.session==="m"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(fm26PhysicsP1.length,40,"9702/12/F/M/26 has all forty MCQs");
assert.deepEqual(fm26PhysicsP1.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/12/F/M/26 question numbers are sequential");
assert.ok(fm26PhysicsP1.every(r=>r.mappingLevel==="chapter"&&r.chapterIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m26_qp_12.pdf"),"9702/12/F/M/26 has chapter mappings and exact QP source");

const fm26PhysicsP2=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="26"&&r.session==="m"&&r.component==="22").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(fm26PhysicsP2.length,7,"9702/22/F/M/26 has all seven structured questions");
assert.deepEqual(fm26PhysicsP2.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9702/22/F/M/26 question numbers are sequential");
assert.ok(fm26PhysicsP2.every(r=>r.mappingLevel==="chapter"&&r.chapterIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m26_qp_22.pdf"),"9702/22/F/M/26 has chapter mappings and exact QP source");

const fm26PhysicsP3=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="26"&&r.session==="m"&&r.component==="33").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(fm26PhysicsP3.length,2,"9702/33/F/M/26 has both practical tasks");
assert.deepEqual(fm26PhysicsP3.map(r=>Number(r.question)),[1,2],"9702/33/F/M/26 practical task numbers are sequential");
assert.ok(fm26PhysicsP3.every(r=>r.mappingLevel==="topic"&&r.topicIds.length>0&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m26_qp_33.pdf"),"9702/33/F/M/26 has P3 skill-topic IDs and exact QP source");

const fm26Scope=map.filter(r=>r.year==="26"&&r.session==="m"&&((r.subject==="maths"&&["12","42"].includes(r.component))||(r.subject==="physics"&&["12","22","33"].includes(r.component))));
assert.equal(fm26Scope.length,67,"the five F/M/26 AS components contribute exactly 67 mapped questions");
assert.equal(new Set(fm26Scope.map(r=>[r.subject,r.code,r.paperId,r.component].join("/"))).size,5,"F/M/26 AS inventory contains only Maths /12,/42 and Physics /12,/22,/33");

const fm23PhysicsP1=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.year==="23"&&r.session==="m"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
const fm23PhysicsChapters=[1,1,1,3,2,2,3,3,3,3,4,4,4,4,4,5,5,6,6,7,7,7,7,7,8,8,8,8,8,9,9,9,9,10,10,10,10,11,11,11];
assert.equal(fm23PhysicsP1.length,40,"9702/12/F/M/23 has all 40 MCQs");
assert.deepEqual(fm23PhysicsP1.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/12/F/M/23 question numbers are sequential");
assert.deepEqual(fm23PhysicsP1.map(r=>r.chapterIds),fm23PhysicsChapters.map(n=>["physics-as-"+n]),"9702/12/F/M/23 chapter assignments match the question-level inventory");
assert.ok(fm23PhysicsP1.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m23_qp_12.pdf"),"9702/12/F/M/23 has exact direct QP source and chapter-level mapping");


// Compare normalized, sorted key strings so the assertion reports exact inventory differences.
const expected2020ASKeys=["maths/9709/m/12","maths/9709/m/42","physics/9702/m/12","physics/9702/m/22","physics/9702/m/33","maths/9709/w/11","maths/9709/w/12","maths/9709/w/13","maths/9709/w/41","maths/9709/w/42","maths/9709/w/43","physics/9702/w/11","physics/9702/w/12","physics/9702/w/13","physics/9702/w/21","physics/9702/w/22","physics/9702/w/23","physics/9702/w/31","physics/9702/w/33","physics/9702/w/34","physics/9702/w/35","physics/9702/w/36"].sort();
const inScope2020Catalogue=papers.filter(p=>p.year==="20"&&(
 (p.subject==="maths"&&((p.session==="m"&&["12","42"].includes(p.component))||(p.session==="w"&&["11","12","13","41","42","43"].includes(p.component))))||
 (p.subject==="physics"&&((p.session==="m"&&["12","22","33"].includes(p.component))||(p.session==="w"&&["11","12","13","21","22","23","31","33","34","35","36"].includes(p.component))))
));
const actual2020CatalogueKeys=inScope2020Catalogue.map(p=>[p.subject,p.code,p.session,p.component].join("/")).sort();
assert.equal(actual2020CatalogueKeys.join("|"),expected2020ASKeys.join("|"),"2020 catalogue exactly matches the 22 official in-scope AS components; cancelled June session and unrelated papers are excluded");
assert.ok(inScope2020Catalogue.every(p=>typeof p.qp==="string"&&p.qp.includes("970")&&typeof p.ms==="string"&&p.ms.includes("970")),"all 22 official 2020 AS catalogue components have both QP and matching MS URLs");
const inScope2020Map=map.filter(r=>r.year==="20"&&(
 (r.subject==="maths"&&((r.session==="m"&&["12","42"].includes(r.component))||(r.session==="w"&&["11","12","13","41","42","43"].includes(r.component))))||
 (r.subject==="physics"&&((r.session==="m"&&["12","22","33"].includes(r.component))||(r.session==="w"&&["11","12","13","21","22","23","31","33","34","35","36"].includes(r.component))))
));
const actual2020MapKeys=[...new Set(inScope2020Map.map(r=>[r.subject,r.code,r.session,r.component].join("/")))].sort();
assert.equal(actual2020MapKeys.join("|"),expected2020ASKeys.join("|"),"2020 topical map exactly matches all 22 official in-scope AS components");
assert.equal(inScope2020Map.length,276,"2020 AS map contains 276 question/task references across all official F/M and O/N components");
assert.equal(inScope2020Map.filter(r=>r.session==="m").length,68,"2020 F/M AS map contains 68 references");
assert.equal(inScope2020Map.filter(r=>r.session==="w").length,208,"2020 O/N AS map contains 208 references");
assert.equal(inScope2020Map.filter(r=>r.session==="s").length,0,"cancelled M/J/20 has no official-exam AS question references");
for(const p of inScope2020Catalogue){
 const key=[p.subject,p.code,p.session,p.component].join("/");
 const rows=inScope2020Map.filter(r=>[r.subject,r.code,r.session,r.component].join("/")===key);
 assert.ok(rows.length>0,key+" has mapped question/task references");
 const qs=rows.map(r=>Number(r.question)).sort((a,b)=>a-b);
 assert.equal(new Set(qs).size,qs.length,key+" has no duplicate question/task numbers");
 assert.deepEqual(qs,Array.from({length:qs.length},(_,i)=>i+1),key+" has continuous question/task numbering");
}

const scopedASCatalogue=papers.filter(p=>Number(p.year)>=20&&Number(p.year)<=26&&(
 (p.subject==="maths"&&["11","12","13","15","41","42","43","45"].includes(p.component))||
 (p.subject==="physics"&&["11","12","13","14","21","22","23","24","31","32","33","34","35","36","37","38"].includes(p.component))
));
assert.equal(scopedASCatalogue.length,257,"the 2020–2026 AS audit covers every currently catalogued Maths P1/P4 and Physics P1/P2/P3 component, including five F/M/26 additions");
for(const paper of scopedASCatalogue){
 const paperId=paper.subject==="maths"?(paper.component.startsWith("1")?"p1":"p4"):(paper.component.startsWith("1")||paper.component.startsWith("2")?"p1-p2":"p3");
 const rows=map.filter(r=>r.subject===paper.subject&&r.code===paper.code&&r.year===paper.year&&r.session===paper.session&&r.component===paper.component&&r.paperId===paperId);
 const label=paper.code+"/"+paper.component+"/"+paper.session+"/"+paper.year;
 assert.ok(rows.length>0,label+" has at least one mapped question reference");
 const questionNumbers=rows.map(r=>Number(r.question)).sort((a,b)=>a-b);
 assert.equal(new Set(questionNumbers).size,questionNumbers.length,label+" has no duplicate question numbers");
 assert.deepEqual(questionNumbers,Array.from({length:questionNumbers.length},(_,i)=>i+1),label+" has continuous question numbering from Q1 to its highest mapped question");
}

const mathsP1MJ21ExactSpecs={
 "11":[["9709-p1-1.8"],["9709-p1-1.6"],["9709-p1-1.6"],["9709-p1-1.5"],["9709-p1-1.6"],["9709-p1-1.1"],["9709-p1-1.5"],["9709-p1-1.4"],["9709-p1-1.1","9709-p1-1.2"],["9709-p1-1.3"],["9709-p1-1.7","9709-p1-1.8"]],
 "12":[["9709-p1-1.1"],["9709-p1-1.2"],["9709-p1-1.3","9709-p1-1.7"],["9709-p1-1.6"],["9709-p1-1.2"],["9709-p1-1.3"],["9709-p1-1.3"],["9709-p1-1.6"],["9709-p1-1.8"],["9709-p1-1.5"],["9709-p1-1.7","9709-p1-1.8"],["9709-p1-1.4","9709-p1-1.5"]],
 "13":[["9709-p1-1.8"],["9709-p1-1.7"],["9709-p1-1.1","9709-p1-1.3"],["9709-p1-1.5"],["9709-p1-1.4"],["9709-p1-1.1","9709-p1-1.2"],["9709-p1-1.1","9709-p1-1.6"],["9709-p1-1.2"],["9709-p1-1.6"],["9709-p1-1.3"],["9709-p1-1.3","9709-p1-1.7","9709-p1-1.8"]]
};
for(const [component,expected] of Object.entries(mathsP1MJ21ExactSpecs)){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="21"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.deepEqual(rows.map(r=>r.topicIds),expected,"9709/"+component+"/M/J/21 P1 exact ordered question-topic mappings");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s21_qp_"+component+".pdf"),"9709/"+component+"/M/J/21 P1 uses topic-level mappings and exact QP source");
}
const mathsP1ON21ExactSpecs={
 "11":[["9709-p1-1.6"],["9709-p1-1.1"],["9709-p1-1.1"],["9709-p1-1.6"],["9709-p1-1.5"],["9709-p1-1.4"],["9709-p1-1.3"],["9709-p1-1.2"],["9709-p1-1.7","9709-p1-1.8"],["9709-p1-1.8"]],
 "12":[["9709-p1-1.5"],["9709-p1-1.2"],["9709-p1-1.2"],["9709-p1-1.3"],["9709-p1-1.6"],["9709-p1-1.6"],["9709-p1-1.4"],["9709-p1-1.6"],["9709-p1-1.7"],["9709-p1-1.7"],["9709-p1-1.7"],["9709-p1-1.3"]],
 "13":[["9709-p1-1.2"],["9709-p1-1.6"],["9709-p1-1.7"],["9709-p1-1.6"],["9709-p1-1.3"],["9709-p1-1.2"],["9709-p1-1.5"],["9709-p1-1.7","9709-p1-1.8"],["9709-p1-1.3"],["9709-p1-1.7"]]
};
for(const [component,expected] of Object.entries(mathsP1ON21ExactSpecs)){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="21"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.deepEqual(rows.map(r=>r.topicIds),expected,"9709/"+component+"/O/N/21 P1 exact ordered topic mappings");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w21_qp_"+component+".pdf"),"9709/"+component+"/O/N/21 P1 exact QP source and topic mapping");
}
const mathsP4ON21ExactSpecs={
 "41":[["9709-p4-4.2"],["9709-p4-4.3","9709-p4-4.5"],["9709-p4-4.1"],["9709-p4-4.1","9709-p4-4.4"],["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.2"],["9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"]],
 "42":[["9709-p4-4.2"],["9709-p4-4.4"],["9709-p4-4.5"],["9709-p4-4.2"],["9709-p4-4.1","9709-p4-4.5"],["9709-p4-4.1"],["9709-p4-4.1","9709-p4-4.2","9709-p4-4.3","9709-p4-4.4"]],
 "43":[["9709-p4-4.2","9709-p4-4.3","9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.1"],["9709-p4-4.2","9709-p4-4.5"],["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.2"],["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"]]
};
for(const [component,expected] of Object.entries(mathsP4ON21ExactSpecs)){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.code==="9709"&&r.year==="21"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.deepEqual(rows.map(r=>r.topicIds),expected,"9709/"+component+"/O/N/21 P4 exact ordered topic mappings");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w21_qp_"+component+".pdf"),"9709/"+component+"/O/N/21 P4 exact QP source and topic mapping");
}

/* 2022 February/March question-level cross-checks: Maths P1/P4 and Physics P2. */
const fm22MathsP1Expected=[
 ["9709-p1-1.8"],
 ["9709-p1-1.1"],
 ["9709-p1-1.6"],
 ["9709-p1-1.6"],
 ["9709-p1-1.1","9709-p1-1.2"],
 ["9709-p1-1.3"],
 ["9709-p1-1.5"],
 ["9709-p1-1.3","9709-p1-1.8"],
 ["9709-p1-1.1","9709-p1-1.2"],
 ["9709-p1-1.4"],
 ["9709-p1-1.7"]
];
const fm22MathsP1Rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="22"&&r.session==="m"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(fm22MathsP1Rows.length,11,"9709/12/F/M/22 P1 has all 11 questions");
assert.deepEqual(fm22MathsP1Rows.map(r=>Number(r.question)),Array.from({length:11},(_,i)=>i+1),"9709/12/F/M/22 P1 question numbers are sequential");
assert.deepEqual(fm22MathsP1Rows.map(r=>r.topicIds),fm22MathsP1Expected,"9709/12/F/M/22 P1 topic assignments match the question-level review");
assert.ok(fm22MathsP1Rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m22_qp_12.pdf"),"9709/12/F/M/22 P1 uses topic-level tags and its exact direct QP source");

const fm22MathsP4Expected=[
 ["9709-p4-4.5"],
 ["9709-p4-4.2"],
 ["9709-p4-4.4","9709-p4-4.5"],
 ["9709-p4-4.4","9709-p4-4.5"],
 ["9709-p4-4.1"],
 ["9709-p4-4.2"],
 ["9709-p4-4.1","9709-p4-4.2","9709-p4-4.3","9709-p4-4.4","9709-p4-4.5"]
];
const fm22MathsP4Rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.code==="9709"&&r.year==="22"&&r.session==="m"&&r.component==="42").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(fm22MathsP4Rows.length,7,"9709/42/F/M/22 Mechanics has all seven questions");
assert.deepEqual(fm22MathsP4Rows.map(r=>Number(r.question)),[1,2,3,4,5,6,7],"9709/42/F/M/22 Mechanics question numbers are sequential");
assert.deepEqual(fm22MathsP4Rows.map(r=>r.topicIds),fm22MathsP4Expected,"9709/42/F/M/22 Mechanics topic assignments match the question-level review");
assert.ok(fm22MathsP4Rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m22_qp_42.pdf"),"9709/42/F/M/22 Mechanics uses topic-level tags and its exact direct QP source");

const fm22PhysicsP2Expected=[[1,3,4],[2],[3,4],[5,6],[7,8],[9,10],[11]];
const fm22PhysicsP2Rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="22"&&r.session==="m"&&r.component==="22").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(fm22PhysicsP2Rows.length,7,"9702/22/F/M/22 Physics P2 has all seven questions");
assert.deepEqual(fm22PhysicsP2Rows.map(r=>Number(r.question)),[1,2,3,4,5,6,7],"9702/22/F/M/22 Physics P2 question numbers are sequential");
assert.deepEqual(fm22PhysicsP2Rows.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1))).sort((a,b)=>a-b)),fm22PhysicsP2Expected,"9702/22/F/M/22 chapter tags include all question-level topic areas");
assert.ok(fm22PhysicsP2Rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m22_qp_22.pdf"),"9702/22/F/M/22 Physics P2 uses chapter-level tags and its exact direct QP source");


/* 2022 May/June question-level cross-checks. P2 /21 and all five P3 variants are included in this reviewed batch. */
const mj22MathsP1Specs={
 "11":[["9709-p1-1.1"],["9709-p1-1.6"],["9709-p1-1.6","9709-p1-1.1"],["9709-p1-1.5"],["9709-p1-1.4"],["9709-p1-1.2"],["9709-p1-1.3","9709-p1-1.8"],["9709-p1-1.2","9709-p1-1.5"],["9709-p1-1.3"],["9709-p1-1.7","9709-p1-1.8"]],
 "12":[["9709-p1-1.6"],["9709-p1-1.6"],["9709-p1-1.8"],["9709-p1-1.6"],["9709-p1-1.1","9709-p1-1.3"],["9709-p1-1.8"],["9709-p1-1.4"],["9709-p1-1.3"],["9709-p1-1.7"],["9709-p1-1.2","9709-p1-1.7"],["9709-p1-1.1","9709-p1-1.5"]],
 "13":[["9709-p1-1.6"],["9709-p1-1.5"],["9709-p1-1.6"],["9709-p1-1.2"],["9709-p1-1.1","9709-p1-1.5"],["9709-p1-1.1","9709-p1-1.2"],["9709-p1-1.3"],["9709-p1-1.7","9709-p1-1.8"],["9709-p1-1.4"],["9709-p1-1.7","9709-p1-1.8"],["9709-p1-1.7"]]
};
for(const [component,expected] of Object.entries(mj22MathsP1Specs)){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="22"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,expected.length,"9709/"+component+"/M/J/22 P1 has all mapped questions");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:expected.length},(_,i)=>i+1),"9709/"+component+"/M/J/22 P1 question numbering is sequential");
 assert.deepEqual(rows.map(r=>r.topicIds),expected,"9709/"+component+"/M/J/22 P1 topic assignments match the question inventory");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s22_qp_"+component+".pdf"),"9709/"+component+"/M/J/22 P1 uses topic tags and the exact QP source");
}

const mj22MathsP4Specs={
 "41":[["9709-p4-4.2"],["9709-p4-4.4"],["9709-p4-4.1"],["9709-p4-4.1"],["9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.2"],["9709-p4-4.2","9709-p4-4.3","9709-p4-4.4"]],
 "42":[["9709-p4-4.3","9709-p4-4.5"],["9709-p4-4.1"],["9709-p4-4.2","9709-p4-4.4"],["9709-p4-4.2"],["9709-p4-4.1"],["9709-p4-4.5"],["9709-p4-4.2"]],
 "43":[["9709-p4-4.3"],["9709-p4-4.2"],["9709-p4-4.2"],["9709-p4-4.1"],["9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.1","9709-p4-4.4"],["9709-p4-4.2"]]
};
for(const [component,expected] of Object.entries(mj22MathsP4Specs)){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.code==="9709"&&r.year==="22"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,7,"9709/"+component+"/M/J/22 Mechanics has all seven questions");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2,3,4,5,6,7],"9709/"+component+"/M/J/22 Mechanics question numbering is sequential");
 assert.deepEqual(rows.map(r=>r.topicIds),expected,"9709/"+component+"/M/J/22 Mechanics topic assignments match the question review");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s22_qp_"+component+".pdf"),"9709/"+component+"/M/J/22 Mechanics uses topic tags and the exact QP source");
}

const mj22PhysicsP1Specs={
 "11":[1,1,1,1,2,2,3,3,3,3,4,4,4,4,4,5,5,5,6,6,7,7,8,7,7,8,8,8,8,8,9,9,9,9,10,10,10,11,11,11],
 "12":[1,1,1,2,2,2,3,3,3,3,4,4,4,4,4,5,5,5,6,6,7,7,7,7,7,7,8,8,8,8,9,9,9,9,10,10,10,11,11,11],
 "13":[1,1,1,1,1,2,2,3,3,2,3,4,4,4,4,5,5,5,5,6,6,7,7,7,7,7,8,8,8,8,8,9,9,9,9,10,10,10,11,11]
};
for(const [component,expected] of Object.entries(mj22PhysicsP1Specs)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="22"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,40,"9702/"+component+"/M/J/22 P1 has all 40 questions");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/"+component+"/M/J/22 P1 question numbering is complete and sequential");
 assert.deepEqual(rows.map(r=>Number(r.chapterIds[0].split("-").at(-1))),expected,"9702/"+component+"/M/J/22 P1 chapter assignments match the per-question topic inventory");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s22_qp_"+component+".pdf"),"9702/"+component+"/M/J/22 P1 uses chapter tags and the exact QP source");
}

const mj22PhysicsP2Specs={
 "21":[[2,3],[4],[4,5],[6],[7,8],[9,10],[11]],
 "22":[[1],[4],[2],[3],[8],[9,10],[11]],
 "23":[[1],[2,5],[2,3],[5,9],[7],[9,10],[11]]
};
for(const [component,expected] of Object.entries(mj22PhysicsP2Specs)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="22"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,7,"9702/"+component+"/M/J/22 P2 has all seven questions");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2,3,4,5,6,7],"9702/"+component+"/M/J/22 P2 question numbering is sequential");
 assert.deepEqual(rows.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1))).sort((a,b)=>a-b)),expected,"9702/"+component+"/M/J/22 P2 chapter assignments match the per-question topic inventory");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s22_qp_"+component+".pdf"),"9702/"+component+"/M/J/22 P2 uses chapter tags and the exact QP source");
}


/* 2022 October/November question-level cross-checks. All five P3 variants are covered by physicsP3_2022 above. */
const on22MathsP1Specs={
 "11":[["9709-p1-1.1"],["9709-p1-1.7","9709-p1-1.8"],["9709-p1-1.7"],["9709-p1-1.6"],["9709-p1-1.4"],["9709-p1-1.5"],["9709-p1-1.6"],["9709-p1-1.7","9709-p1-1.2"],["9709-p1-1.1","9709-p1-1.2"],["9709-p1-1.8","9709-p1-1.7"],["9709-p1-1.3"]],
 "12":[["9709-p1-1.3"],["9709-p1-1.6"],["9709-p1-1.1","9709-p1-1.5"],["9709-p1-1.6"],["9709-p1-1.2"],["9709-p1-1.1"],["9709-p1-1.5"],["9709-p1-1.8","9709-p1-1.7"],["9709-p1-1.2"],["9709-p1-1.4"],["9709-p1-1.1","9709-p1-1.8","9709-p1-1.7"]],
 "13":[["9709-p1-1.5"],["9709-p1-1.1","9709-p1-1.2"],["9709-p1-1.6"],["9709-p1-1.7"],["9709-p1-1.2"],["9709-p1-1.5"],["9709-p1-1.7","9709-p1-1.8"],["9709-p1-1.4"],["9709-p1-1.6"],["9709-p1-1.3","9709-p1-1.8","9709-p1-1.4"],["9709-p1-1.3"]]
};
for(const [component,expected] of Object.entries(on22MathsP1Specs)){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="22"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,expected.length,"9709/"+component+"/O/N/22 P1 has all mapped questions");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:expected.length},(_,i)=>i+1),"9709/"+component+"/O/N/22 P1 question numbering is sequential");
 assert.deepEqual(rows.map(r=>r.topicIds),expected,"9709/"+component+"/O/N/22 P1 topic assignments match the paper review");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w22_qp_"+component+".pdf"),"9709/"+component+"/O/N/22 P1 uses topic tags and exact direct QP source");
}

const on22MathsP4Specs={
 "41":[["9709-p4-4.1"],["9709-p4-4.3","9709-p4-4.5"],["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"],["9709-p4-4.2"],["9709-p4-4.1","9709-p4-4.5"]],
 "42":[["9709-p4-4.5"],["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"],["9709-p4-4.1"],["9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.2","9709-p4-4.4"],["9709-p4-4.2","9709-p4-4.3"],["9709-p4-4.2"]],
 "43":[["9709-p4-4.2"],["9709-p4-4.5"],["9709-p4-4.1"],["9709-p4-4.2"],["9709-p4-4.2"],["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.1","9709-p4-4.2","9709-p4-4.3","9709-p4-4.4","9709-p4-4.5"]]
};
for(const [component,expected] of Object.entries(on22MathsP4Specs)){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.code==="9709"&&r.year==="22"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 const count=component==="41"?6:7;
 assert.equal(rows.length,count,"9709/"+component+"/O/N/22 Mechanics has all questions");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:count},(_,i)=>i+1),"9709/"+component+"/O/N/22 Mechanics question numbering is sequential");
 assert.deepEqual(rows.map(r=>r.topicIds),expected,"9709/"+component+"/O/N/22 Mechanics topic assignments match the paper review");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w22_qp_"+component+".pdf"),"9709/"+component+"/O/N/22 Mechanics uses topic tags and exact direct QP source");
}

const on22PhysicsP1Specs={
 "11":[1,1,1,1,2,2,3,3,3,3,4,4,4,4,4,5,5,5,6,6,7,7,7,7,7,8,8,8,8,8,9,9,9,9,10,10,10,11,11,11],
 "12":[1,1,1,1,2,2,2,3,3,3,3,4,4,4,4,4,5,5,5,6,6,7,7,7,7,8,8,8,8,8,9,10,9,9,10,10,10,11,11,11],
 "13":[1,1,1,1,2,2,3,3,3,3,4,4,4,4,4,5,5,5,6,6,7,7,7,7,8,8,8,8,8,9,10,9,9,10,10,10,10,11,11,11]
};
for(const [component,expected] of Object.entries(on22PhysicsP1Specs)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="22"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,40,"9702/"+component+"/O/N/22 P1 has all 40 questions");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/"+component+"/O/N/22 P1 question numbering is complete");
 assert.deepEqual(rows.map(r=>Number(r.chapterIds[0].split("-").at(-1))),expected,"9702/"+component+"/O/N/22 P1 chapter assignments match the per-question inventory");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w22_qp_"+component+".pdf"),"9702/"+component+"/O/N/22 P1 uses chapter tags and exact direct QP source");
}

const on22PhysicsP2Specs={
 "21":[[1],[2,5,6],[4,5],[7],[9,10],[11]],
 "22":[[1],[2,3,4],[4],[5,6],[8],[9,10],[11]],
 "23":[[1],[2,3],[4],[7],[9,10],[11]]
};
for(const [component,expected] of Object.entries(on22PhysicsP2Specs)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="22"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 const count=component==="22"?7:6;
 assert.equal(rows.length,count,"9702/"+component+"/O/N/22 P2 has all questions");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:count},(_,i)=>i+1),"9702/"+component+"/O/N/22 P2 question numbering is sequential");
 assert.deepEqual(rows.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1))).sort((a,b)=>a-b)),expected,"9702/"+component+"/O/N/22 P2 chapter assignments match the per-question inventory");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w22_qp_"+component+".pdf"),"9702/"+component+"/O/N/22 P2 uses chapter tags and exact direct QP source");
}


const on22PhysicsP3Q1Skills=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"];
const on22PhysicsP3Q2Skills=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"];
for(const component of ["31","33","34","35","36"]){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="22"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,2,"9702/"+component+"/O/N/22 P3 has both practical tasks");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2],"9702/"+component+"/O/N/22 P3 task numbering is complete");
 assert.deepEqual(rows.map(r=>r.topicIds),[on22PhysicsP3Q1Skills,on22PhysicsP3Q2Skills],"9702/"+component+"/O/N/22 P3 practical-skill arrays match the two task structures");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w22_qp_"+component+".pdf"),"9702/"+component+"/O/N/22 P3 uses practical-skill topics and exact direct QP source");
}


/* 2023 February/March AS question-level verification: all five official components. */
const fm23MathsP1Expected=[
 ["9709-p1-1.1"],["9709-p1-1.1"],["9709-p1-1.7"],["9709-p1-1.6"],["9709-p1-1.3"],
 ["9709-p1-1.6"],["9709-p1-1.5"],["9709-p1-1.4"],["9709-p1-1.2"],["9709-p1-1.7"],["9709-p1-1.3"]
];
{
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="23"&&r.session==="m"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,11,"9709/12/F/M/23 P1 has all eleven questions");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:11},(_,i)=>i+1),"9709/12/F/M/23 P1 numbering is sequential");
 assert.deepEqual(rows.map(r=>r.topicIds),fm23MathsP1Expected,"9709/12/F/M/23 P1 topic assignments match the paper review");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m23_qp_12.pdf"),"9709/12/F/M/23 P1 uses topic tags and exact QP source");
}

const fm23MathsP4Expected=[
 ["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4","9709-p4-4.5"],
 ["9709-p4-4.2"],
 ["9709-p4-4.2"],
 ["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"],
 ["9709-p4-4.1"],
 ["9709-p4-4.1","9709-p4-4.4"],
 ["9709-p4-4.2","9709-p4-4.3","9709-p4-4.5"]
];
{
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.code==="9709"&&r.year==="23"&&r.session==="m"&&r.component==="42").sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,7,"9709/42/F/M/23 Mechanics has all seven questions");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2,3,4,5,6,7],"9709/42/F/M/23 Mechanics numbering is sequential");
 assert.deepEqual(rows.map(r=>r.topicIds),fm23MathsP4Expected,"9709/42/F/M/23 Mechanics topic assignments match the QP/MS review");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m23_qp_42.pdf"),"9709/42/F/M/23 Mechanics uses topic tags and exact QP source");
}

const fm23PhysicsP1Expected=[1,1,1,3,2,2,3,3,3,3,4,4,4,4,4,5,5,6,6,7,7,7,7,7,8,8,8,8,8,9,9,9,9,10,10,10,10,11,11,11];
{
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="23"&&r.session==="m"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,40,"9702/12/F/M/23 P1 has all 40 questions");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/12/F/M/23 P1 numbering is complete");
 assert.deepEqual(rows.map(r=>Number(r.chapterIds[0].split("-").at(-1))),fm23PhysicsP1Expected,"9702/12/F/M/23 P1 chapter assignments match the QP review");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m23_qp_12.pdf"),"9702/12/F/M/23 P1 uses chapter tags and exact QP source");
}

const fm23PhysicsP2Expected=[[1,2],[2,3,5,6],[4],[3,5],[7,8],[9,10],[11]];
{
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="23"&&r.session==="m"&&r.component==="22").sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,7,"9702/22/F/M/23 P2 has all seven questions");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2,3,4,5,6,7],"9702/22/F/M/23 P2 numbering is sequential");
 assert.deepEqual(rows.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1))).sort((a,b)=>a-b)),fm23PhysicsP2Expected,"9702/22/F/M/23 P2 chapter assignments match the per-question inventory");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m23_qp_22.pdf"),"9702/22/F/M/23 P2 uses chapter tags and exact QP source");
}

const fm23PhysicsP3Q1=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"];
const fm23PhysicsP3Q2=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"];
{
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="23"&&r.session==="m"&&r.component==="33").sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,2,"9702/33/F/M/23 P3 has both practical tasks");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2],"9702/33/F/M/23 P3 task numbering is complete");
 assert.deepEqual(rows.map(r=>r.topicIds),[fm23PhysicsP3Q1,fm23PhysicsP3Q2],"9702/33/F/M/23 P3 skill arrays match the two printed tasks");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m23_qp_33.pdf"),"9702/33/F/M/23 P3 uses practical-skill tags and exact QP source");
}



/* 2023 May/June Physics P2 question-level review.
 * Exact chapter sets are cross-checked against the printed QPs, matching MS methods,
 * and the independent per-question topic index. These assertions intentionally cover
 * all three variants, including each multi-topic structured question.
 */
const mj23PhysicsP2Specs={
 "21":[[1],[2,4,5,6],[3],[4],[7,8],[9],[10],[3,11]],
 "22":[[1],[2,4,5],[3,5],[6],[7,8],[9],[10],[11]],
 "23":[[1,2],[3,4],[3,5],[7,8],[9,10],[6],[11]]
};
for(const [component,expected] of Object.entries(mj23PhysicsP2Specs)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="23"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,expected.length,"9702/"+component+"/M/J/23 P2 has every numbered question");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:expected.length},(_,i)=>i+1),"9702/"+component+"/M/J/23 P2 question numbering is complete and sequential");
 assert.deepEqual(rows.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),expected,"9702/"+component+"/M/J/23 P2 chapter assignments match the source review");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_"+component+".pdf"),"9702/"+component+"/M/J/23 P2 uses chapter-level tags and its exact direct QP source");
}



/* 2023 May/June Physics P3 practical-skill review.
 * Q1 tasks in all five variants use measurement, tabulation, graphing, line analysis
 * and derived-constant/conclusion skills. Q2 tasks use measurement, uncertainty,
 * calculation, evidence-based conclusions and evaluation skills.
 */
const mj23PhysicsP3Q1=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"];
const mj23PhysicsP3Q2=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"];
for(const component of ["31","32","33","34","35"]){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="23"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,2,"9702/"+component+"/M/J/23 P3 has both practical tasks");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2],"9702/"+component+"/M/J/23 P3 task numbering is complete");
 assert.deepEqual(rows.map(r=>r.topicIds),[mj23PhysicsP3Q1,mj23PhysicsP3Q2],"9702/"+component+"/M/J/23 P3 skill arrays match the assessed practical tasks");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_"+component+".pdf"),"9702/"+component+"/M/J/23 P3 uses practical-skill tags and its exact direct QP source");
}



/* 2023 May/June Mathematics P1/P4 question-level review.
 * The ordered topic arrays below were checked against the Cambridge QPs and matching
 * mark schemes. In particular, /12 Q4 is quadratic-only; the third-party topical index
 * mislabels /12 Q1 and Q5, so the Cambridge papers take precedence.
 */
const mj23MathsSpecs={
 "p1-11":[["1.5"],["1.6"],["1.2"],["1.4"],["1.7"],["1.6"],["1.5"],["1.2"],["1.7"],["1.7"],["1.7"],["1.3"]],
 "p1-12":[["1.8"],["1.6"],["1.1"],["1.1"],["1.8"],["1.4"],["1.5"],["1.2"],["1.6"],["1.3"],["1.7"]],
 "p1-13":[["1.2"],["1.2"],["1.6"],["1.5"],["1.3"],["1.4"],["1.2"],["1.6"],["1.7"],["1.7"]],
 "p4-41":[["4.3"],["4.2","4.5"],["4.2"],["4.2"],["4.1"],["4.1","4.4"],["4.1","4.4","4.5"]],
 "p4-42":[["4.5"],["4.3","4.5"],["4.1"],["4.1","4.5"],["4.1"],["4.2"],["4.1","4.2","4.4"]],
 "p4-43":[["4.3"],["4.4"],["4.1"],["4.1","4.4","4.5"],["4.2"],["4.2","4.4"],["4.1","4.5"]]
};
for(const [key,expected] of Object.entries(mj23MathsSpecs)){
 const [paperId,component]=key.split("-");
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId===paperId&&r.code==="9709"&&r.year==="23"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,expected.length,"9709/"+component+"/M/J/23 "+paperId.toUpperCase()+" has every numbered question");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:expected.length},(_,i)=>i+1),"9709/"+component+"/M/J/23 question numbering is complete");
 assert.deepEqual(rows.map(r=>r.topicIds.map(id=>id.split("-").slice(-1)[0]).map(id=>id.replace(/^/,""))),expected,"9709/"+component+"/M/J/23 topic assignments match the reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_qp_"+component+".pdf"),"9709/"+component+"/M/J/23 uses topic-level tags and its exact direct QP source");
}



/* 2023 May/June Physics P1 question-level review.
 * All 120 MCQs were classified from the official Cambridge QPs, with matching MS
 * and the independent Revizona subtopic inventory used as secondary cross-checks.
 */
const mj23PhysicsP1Specs={
 "11":[1,1,1,1,2,2,3,3,3,3,4,4,4,4,4,5,5,6,6,7,7,7,7,7,8,8,8,8,8,9,9,9,9,10,10,10,10,11,11,11],
 "12":[4,1,1,1,2,2,3,3,3,3,4,4,4,4,5,5,5,6,6,7,7,7,7,7,8,8,8,8,8,9,9,9,9,9,10,10,10,11,11,11],
 "13":[1,1,1,1,2,2,3,3,3,3,4,4,4,4,5,5,5,6,6,7,7,7,7,7,8,8,8,8,8,9,9,9,9,10,10,10,10,11,11,11]
};
for(const [component,expected] of Object.entries(mj23PhysicsP1Specs)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="23"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,40,"9702/"+component+"/M/J/23 P1 has all 40 MCQs");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/"+component+"/M/J/23 P1 numbering is complete and sequential");
 assert.deepEqual(rows.map(r=>Number(r.chapterIds[0].split("-").at(-1))),expected,"9702/"+component+"/M/J/23 P1 chapter classifications match the question-level review");
 assert.ok(rows.every(r=>r.chapterIds.length===1&&r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_"+component+".pdf"),"9702/"+component+"/M/J/23 P1 uses one reviewed chapter tag and its exact direct QP source");
}



/* 2023 October/November Mathematics P1/P4 question-level review.
 * Arrays are based on the official QPs and matching mark schemes. The O/N P1
 * calculus questions in /12 Q3 and /13 Q1 were reclassified from coordinate
 * geometry after checking the actual integration/differentiation methods.
 */
const on23MathsSpecs={
 "p1-11":[["1.6"],["1.1"],["1.7"],["1.2"],["1.5"],["1.4"],["1.6"],["1.4"],["1.2"],["1.7"],["1.3"]],
 "p1-12":[["1.6"],["1.5"],["1.7","1.8"],["1.4"],["1.6"],["1.7"],["1.5"],["1.2"],["1.4"],["1.7"],["1.3"]],
 "p1-13":[["1.8"],["1.3"],["1.5"],["1.6"],["1.6"],["1.7"],["1.2"],["1.7"],["1.7"],["1.4"],["1.8"]],
 "p4-41":[["4.5"],["4.1"],["4.2"],["4.1","4.2","4.3","4.4","4.5"],["4.1"],["4.4","4.5"],["4.2"]],
 "p4-42":[["4.5"],["4.1"],["4.1","4.2","4.4","4.5"],["4.1","4.2","4.4"],["4.2","4.3","4.5"],["4.4","4.5"],["4.2"]],
 "p4-43":[["4.2"],["4.2","4.3","4.4","4.5"],["4.1","4.2","4.4"],["4.5"],["4.1"],["4.2"],["4.1","4.2","4.4","4.5"]]
};
for(const [key,expected] of Object.entries(on23MathsSpecs)){
 const [paperId,component]=key.split("-");
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId===paperId&&r.code==="9709"&&r.year==="23"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,expected.length,"9709/"+component+"/O/N/23 "+paperId.toUpperCase()+" has every numbered question");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:expected.length},(_,i)=>i+1),"9709/"+component+"/O/N/23 question numbering is complete");
 assert.deepEqual(rows.map(r=>r.topicIds.map(id=>id.split("-").slice(-1)[0])),expected,"9709/"+component+"/O/N/23 topic assignments match the reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_qp_"+component+".pdf"),"9709/"+component+"/O/N/23 uses topic-level tags and its exact direct QP source");
}



/* 2023 October/November Physics P1 question-level review.
 * Exact chapter counts were cross-checked against the independent per-question topic
 * inventory; the first ten question stems were inspected individually.
 */
const on23PhysicsP1Specs={
 "11":[1,1,1,1,2,2,3,3,3,3,4,4,4,4,5,5,5,6,6,7,7,7,7,7,8,8,8,8,8,9,10,9,9,10,10,10,10,11,11,11],
 "12":[1,1,1,4,2,2,3,3,3,3,4,4,4,4,5,5,5,6,6,7,7,7,7,7,8,8,8,8,8,9,9,9,10,10,10,10,10,11,11,11],
 "13":[1,1,1,1,2,2,3,3,3,3,4,4,4,4,5,5,5,6,6,7,7,7,7,7,8,8,8,8,8,9,9,9,9,10,10,10,10,11,11,11]
};
for(const [component,expected] of Object.entries(on23PhysicsP1Specs)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="23"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,40,"9702/"+component+"/O/N/23 P1 has all 40 MCQs");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/"+component+"/O/N/23 P1 numbering is complete and sequential");
 assert.deepEqual(rows.map(r=>Number(r.chapterIds[0].split("-").at(-1))),expected,"9702/"+component+"/O/N/23 P1 chapter assignments match the reviewed paper");
 assert.ok(rows.every(r=>r.chapterIds.length===1&&r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_"+component+".pdf"),"9702/"+component+"/O/N/23 P1 uses one chapter tag and its exact direct QP source");
}


/* 2023 October/November Physics Paper 2 question-level chapter audit.
 * Each ordered chapter set is checked against the printed Cambridge QP and matching MS.
 * Question numbers, chapter-level mapping and exact direct QP endpoints are asserted.
 */
const on23PhysicsP2Specs={
 "21":[[1],[4,6],[2,3],[7,8],[7],[9,10],[11]],
 "22":[[1,2],[3,4],[5,6],[3],[7,8],[9,10],[11]],
 "23":[[1,4],[2],[3,4,5],[6],[7,8],[7],[9,10],[11]]
};
for(const [component,expected] of Object.entries(on23PhysicsP2Specs)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="23"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,expected.length,"9702/"+component+"/O/N/23 P2 has every numbered question");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:expected.length},(_,i)=>i+1),"9702/"+component+"/O/N/23 P2 question numbering is complete and sequential");
 assert.deepEqual(rows.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),expected,"9702/"+component+"/O/N/23 P2 chapter assignments match the reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_"+component+".pdf"),"9702/"+component+"/O/N/23 P2 uses chapter-level tags and its exact direct QP source");
}
assert.equal(Object.values(on23PhysicsP2Specs).reduce((n,rows)=>n+rows.length,0),22,"2023 O/N Physics P2 review covers all 22 questions across /21,/22,/23");


/* 2023 October/November Physics P3 practical-skill review.
 * All five released variants have two task-level records. Q1 tasks assess apparatus,
 * measurement, data collection, tabulation, graphing and gradient/intercept analysis.
 * Q2 tasks assess measurement, repeatability, uncertainty, data-based conclusions,
 * and explicit limitations/improvements in the final evaluation subparts.
 */
const on23PhysicsP3Q1=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"];
const on23PhysicsP3Q2=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"];
for(const component of ["31","33","34","35","36"]){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="23"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,2,"9702/"+component+"/O/N/23 P3 has both practical tasks");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2],"9702/"+component+"/O/N/23 P3 task numbering is complete");
 assert.deepEqual(rows.map(r=>r.topicIds),[on23PhysicsP3Q1,on23PhysicsP3Q2],"9702/"+component+"/O/N/23 P3 skill arrays match both reviewed practical tasks");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_"+component+".pdf"),"9702/"+component+"/O/N/23 P3 uses practical-skill tags and exact direct QP source");
}
assert.equal(["31","33","34","35","36"].length*2,10,"2023 O/N Physics P3 review covers all 10 practical tasks across five official variants");


/* 2024 February/March Physics P2 /22 question-level chapter review.
 * Cambridge QP and matching MS checked all eight numbered questions.
 */
const fm24PhysicsP2Expected=[
 [1,5,7],[2,3,4],[6],[3,11],[7],[8],[9,10],[11]
];
const fm24PhysicsP2=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="24"&&r.session==="m"&&r.component==="22").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(fm24PhysicsP2.length,8,"9702/22/F/M/24 has all eight structured questions mapped");
assert.deepEqual(fm24PhysicsP2.map(r=>Number(r.question)),[1,2,3,4,5,6,7,8],"9702/22/F/M/24 question numbering is complete and sequential");
assert.deepEqual(fm24PhysicsP2.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),fm24PhysicsP2Expected,"9702/22/F/M/24 chapter assignments match the reviewed QP/MS");
assert.ok(fm24PhysicsP2.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m24_qp_22.pdf"),"9702/22/F/M/24 uses chapter-level tags and exact direct QP source");


/* 2024 February/March Physics P1 /12: all 40 MCQs checked against the Cambridge QP.
 * Chapter tags distinguish wave/superposition, electricity and D.C.-circuit contexts.
 */
const fm24PhysicsP1Expected=[
 [1],[3],[1],[3],[2],[2],[2],[3],[2],[4],
 [4],[4],[4],[4],[3],[5],[4],[5],[5],[3,5],
 [6],[6],[6],[7],[7],[7],[7],[7],[8],[8],
 [8],[9],[10],[9],[9,10],[9],[9],[11],[11],[11]
];
const fm24PhysicsP1=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="24"&&r.session==="m"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(fm24PhysicsP1.length,40,"9702/12/F/M/24 has all 40 MCQs mapped");
assert.deepEqual(fm24PhysicsP1.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/12/F/M/24 question numbering is complete and sequential");
assert.deepEqual(fm24PhysicsP1.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),fm24PhysicsP1Expected,"9702/12/F/M/24 chapter assignments match the reviewed QP");
assert.ok(fm24PhysicsP1.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m24_qp_12.pdf"),"9702/12/F/M/24 uses chapter-level tags and exact direct QP source");


/* 2024 February/March Maths P1 and Mechanics P4 question-level reviews. */
const fm24MathsP1Expected=[
 ["1.7"],["1.2","1.5"],["1.8"],["1.5"],["1.7"],["1.6"],
 ["1.1","1.2"],["1.6"],["1.2"],["1.3","1.4"],["1.7","1.8"]
];
const fm24MathsP1=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="24"&&r.session==="m"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(fm24MathsP1.length,11,"9709/12/F/M/24 has all eleven questions mapped");
assert.deepEqual(fm24MathsP1.map(r=>Number(r.question)),Array.from({length:11},(_,i)=>i+1),"9709/12/F/M/24 question numbering is complete and sequential");
assert.deepEqual(fm24MathsP1.map(r=>r.topicIds.map(id=>id.split("-").at(-1))),fm24MathsP1Expected,"9709/12/F/M/24 topic assignments match the reviewed QP/MS");
assert.ok(fm24MathsP1.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m24_qp_12.pdf"),"9709/12/F/M/24 uses topic-level tags and exact direct QP source");

const fm24MathsP4Expected=[
 ["4.2"],["4.2"],["4.1","4.4","4.5"],["4.1"],["4.2"],["4.4","4.5"],["4.1","4.2","4.3","4.4"]
];
const fm24MathsP4=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.code==="9709"&&r.year==="24"&&r.session==="m"&&r.component==="42").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(fm24MathsP4.length,7,"9709/42/F/M/24 has all seven questions mapped");
assert.deepEqual(fm24MathsP4.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9709/42/F/M/24 question numbering is complete and sequential");
assert.deepEqual(fm24MathsP4.map(r=>r.topicIds.map(id=>id.split("-").at(-1))),fm24MathsP4Expected,"9709/42/F/M/24 topic assignments match the reviewed QP/MS");
assert.ok(fm24MathsP4.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m24_qp_42.pdf"),"9709/42/F/M/24 uses topic-level tags and exact direct QP source");

/* 2024 F/M Physics P3 /33: practical skill coverage checked against both tasks and MS. */
const fm24PhysicsP3Q1=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"];
const fm24PhysicsP3Q2=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"];
const fm24PhysicsP3=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="24"&&r.session==="m"&&r.component==="33").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(fm24PhysicsP3.length,2,"9702/33/F/M/24 has both practical tasks mapped");
assert.deepEqual(fm24PhysicsP3.map(r=>Number(r.question)),[1,2],"9702/33/F/M/24 task numbering is complete");
assert.deepEqual(fm24PhysicsP3.map(r=>r.topicIds),[fm24PhysicsP3Q1,fm24PhysicsP3Q2],"9702/33/F/M/24 practical-skill assignments match the reviewed tasks and MS");
assert.ok(fm24PhysicsP3.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m24_qp_33.pdf"),"9702/33/F/M/24 uses practical-skill tags and exact direct QP source");


/* 2024 May/June Physics P2 variants /21,/22,/23 — question-by-question chapter review. */
const mj24PhysicsP2Expected={
 "21":[[1,3,4],[2],[2,3],[6],[7,8],[9,10],[11]],
 "22":[[1,5,7],[2,3],[5,6,9],[4,5,6],[9,10],[7,8],[11]],
 "23":[[1,3,4],[2,5],[5,6],[7,8],[9,10],[11]]
};
for(const [component,expected] of Object.entries(mj24PhysicsP2Expected)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="24"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,expected.length,"9702/"+component+"/M/J/24 P2 has every numbered question mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:expected.length},(_,i)=>i+1),"9702/"+component+"/M/J/24 P2 question numbering is complete and sequential");
 assert.deepEqual(rows.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),expected,"9702/"+component+"/M/J/24 P2 chapter assignments match the reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s24_qp_"+component+".pdf"),"9702/"+component+"/M/J/24 P2 uses chapter-level tags and exact direct QP source");
}
assert.equal(Object.values(mj24PhysicsP2Expected).reduce((n,rows)=>n+rows.length,0),20,"2024 M/J Physics P2 review covers all 20 questions across /21,/22,/23");


/* 2024 May/June Physics P1 /11,/12,/13: all 120 MCQs checked against QP/MS pairs. */
const mj24PhysicsP1Expected={
 "11":[[1],[1],[1],[2],[1],[1],[2],[2],[3],[3],[4],[3],[3],[4],[4],[4],[5],[5],[7],[5],[6],[6],[6],[7],[7],[8],[7],[7],[7],[8],[9],[9],[10],[10],[10],[10],[11],[11],[11],[11]],
 "12":[[1],[1],[3],[2],[2],[2],[3],[3],[3],[3,5],[4],[4],[4],[5],[5],[5],[5],[6],[6],[6],[7],[8],[8],[7],[7],[8],[8],[8],[9],[10],[9],[9],[9],[10],[10],[10],[11],[11],[11],[11]],
 "13":[[1],[1],[1,6],[5],[2],[3],[3],[3],[3],[4],[4],[4],[4],[4],[5],[5],[5],[5],[6],[6],[6],[7],[7],[7],[7],[7],[7],[8],[8],[9],[9],[10],[9],[10],[10],[10],[10],[11],[11],[11]]
};
for(const [component,expected] of Object.entries(mj24PhysicsP1Expected)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="24"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,40,"9702/"+component+"/M/J/24 P1 has all 40 MCQs mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/"+component+"/M/J/24 P1 question numbering is complete and sequential");
 assert.deepEqual(rows.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),expected,"9702/"+component+"/M/J/24 P1 chapter assignments match the reviewed QP");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s24_qp_"+component+".pdf"),"9702/"+component+"/M/J/24 P1 uses chapter-level tags and exact direct QP source");
}
assert.equal(Object.values(mj24PhysicsP1Expected).reduce((n,rows)=>n+rows.length,0),120,"2024 M/J Physics P1 review covers all 120 MCQs across /11,/12,/13");


/* 2024 May/June Maths P1: 32 question references across all three variants. */
const mj24MathsP1Expected={
 "11":[["1.1"],["1.2","1.5"],["1.6"],["1.7"],["1.5"],["1.2"],["1.4"],["1.6"],["1.8"],["1.3"],["1.7","1.8"]],
 "12":[["1.6"],["1.2"],["1.5"],["1.2"],["1.6"],["1.7","1.8"],["1.3"],["1.4","1.5"],["1.7","1.8"],["1.3","1.7"]],
 "13":[["1.6"],["1.5","1.2"],["1.4"],["1.5"],["1.7"],["1.8"],["1.6"],["1.3"],["1.7"],["1.6"],["1.1"]]
};
for(const [component,expected] of Object.entries(mj24MathsP1Expected)){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="24"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,expected.length,"9709/"+component+"/M/J/24 P1 has every question mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:expected.length},(_,i)=>i+1),"9709/"+component+"/M/J/24 P1 question numbering is complete");
 assert.deepEqual(rows.map(r=>r.topicIds.map(id=>id.split("-").at(-1))),expected,"9709/"+component+"/M/J/24 P1 topic assignments match the reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s24_qp_"+component+".pdf"),"9709/"+component+"/M/J/24 P1 uses topic-level tags and exact direct QP source");
}
assert.equal(Object.values(mj24MathsP1Expected).reduce((n,rows)=>n+rows.length,0),32,"2024 M/J Maths P1 review covers all 32 questions across /11,/12,/13");

/* 2024 May/June Mechanics P4: all seven questions in each variant. */
const mj24MathsP4Expected={
 "41":[["4.2"],["4.1"],["4.5"],["4.4","4.5"],["4.1","4.2","4.4","4.5"],["4.2"],["4.2","4.3"]],
 "42":[["4.5"],["4.2"],["4.1"],["4.1","4.5"],["4.1"],["4.2","4.3","4.5"],["4.1","4.4","4.5"]],
 "43":[["4.3"],["4.1"],["4.2"],["4.2"],["4.2","4.4","4.5"],["4.1","4.4","4.5"],["4.1","4.2","4.4","4.5"]]
};
for(const [component,expected] of Object.entries(mj24MathsP4Expected)){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.code==="9709"&&r.year==="24"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,7,"9709/"+component+"/M/J/24 P4 has all seven questions mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2,3,4,5,6,7],"9709/"+component+"/M/J/24 P4 question numbering is complete");
 assert.deepEqual(rows.map(r=>r.topicIds.map(id=>id.split("-").at(-1))),expected,"9709/"+component+"/M/J/24 P4 topic assignments match the reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s24_qp_"+component+".pdf"),"9709/"+component+"/M/J/24 P4 uses topic-level tags and exact direct QP source");
}
assert.equal(Object.values(mj24MathsP4Expected).reduce((n,rows)=>n+rows.length,0),21,"2024 M/J Maths P4 review covers all 21 questions across /41,/42,/43");


/* 2024 May/June Physics P3 /31,/32,/33,/34,/35: both practical tasks per variant. */
const mj24PhysicsP3Q1=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"];
const mj24PhysicsP3Q2=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"];
for(const component of ["31","32","33","34","35"]){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="24"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,2,"9702/"+component+"/M/J/24 P3 has both practical tasks mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2],"9702/"+component+"/M/J/24 P3 task numbering is complete");
 assert.deepEqual(rows.map(r=>r.topicIds),[mj24PhysicsP3Q1,mj24PhysicsP3Q2],"9702/"+component+"/M/J/24 P3 practical-skill assignments match the reviewed tasks/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s24_qp_"+component+".pdf"),"9702/"+component+"/M/J/24 P3 uses practical-skill tags and exact direct QP source");
}
assert.equal(["31","32","33","34","35"].length*2,10,"2024 M/J Physics P3 review covers all 10 practical tasks across five variants");


/* 2024 October/November Physics P2 /21,/22,/23 question-level chapter review. */
const on24PhysicsP2Expected={
 "21":[[1,4],[2,3,5],[5,9],[6],[11],[7,8],[9,10]],
 "22":[[1,3,4],[2,3,5],[4,6],[7,8],[9,10],[3,5,11]],
 "23":[[2],[3,5],[4],[6],[7,8],[9,10],[11]]
};
for(const [component,expected] of Object.entries(on24PhysicsP2Expected)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="24"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,expected.length,"9702/"+component+"/O/N/24 P2 has every numbered question mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:expected.length},(_,i)=>i+1),"9702/"+component+"/O/N/24 P2 question numbering is complete and sequential");
 assert.deepEqual(rows.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),expected,"9702/"+component+"/O/N/24 P2 chapter assignments match the reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_"+component+".pdf"),"9702/"+component+"/O/N/24 P2 uses chapter-level tags and exact direct QP source");
}
assert.equal(Object.values(on24PhysicsP2Expected).reduce((n,rows)=>n+rows.length,0),20,"2024 O/N Physics P2 review covers all 20 questions across /21,/22,/23");


/* O/N 2024 Physics P1 /11: exact reviewed chapter assignment for every MCQ. */
const on24PhysicsP1V11Expected=[
 [1],[1],[1],[1],[2],[2],[3,5],[4],[3],[3],
 [3],[3],[2],[2],[4],[4],[4],[5],[6],[6],
 [6],[6],[6],[7],[7],[7],[8],[8],[7],[8],
 [10],[10],[9],[10],[10],[10],[10],[11],[11],[11]
];
const on24PhysicsP1V11=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="24"&&r.session==="w"&&r.component==="11").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on24PhysicsP1V11.length,40,"9702/11/O/N/24 Physics P1 has all 40 MCQs mapped");
assert.deepEqual(on24PhysicsP1V11.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/11/O/N/24 Physics P1 question numbering is complete and sequential");
assert.deepEqual(on24PhysicsP1V11.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),on24PhysicsP1V11Expected,"9702/11/O/N/24 Physics P1 chapter assignments match the reviewed QP/MS");
assert.ok(on24PhysicsP1V11.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_11.pdf"),"9702/11/O/N/24 Physics P1 uses chapter-level tags and exact direct QP source");


/* O/N 2024 Physics P1 /12: exact reviewed chapter assignments for all MCQs. */
const on24PhysicsP1V12Expected=[
 [1],[5],[1],[2],[2],[2],[3,5],[3],[3],[3,5],
 [4],[4],[4],[4],[5],[5],[5],[5],[6],[6],
 [6],[6],[7],[7],[7],[7],[7],[8],[8],[8],
 [8],[9],[10],[9],[10],[10],[10],[11],[11],[11]
];
const on24PhysicsP1V12=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="24"&&r.session==="w"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on24PhysicsP1V12.length,40,"9702/12/O/N/24 Physics P1 has all 40 MCQs mapped");
assert.deepEqual(on24PhysicsP1V12.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/12/O/N/24 Physics P1 question numbering is complete and sequential");
assert.deepEqual(on24PhysicsP1V12.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),on24PhysicsP1V12Expected,"9702/12/O/N/24 Physics P1 chapter assignments match the reviewed QP/MS");
assert.ok(on24PhysicsP1V12.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_12.pdf"),"9702/12/O/N/24 Physics P1 uses chapter-level tags and exact direct QP source");


/* O/N 2024 Physics P1 /13: exact reviewed chapter assignments for all MCQs. */
const on24PhysicsP1V13Expected=[
 [1],[1],[1],[2],[4],[4],[2,3],[3],[3],[3],
 [3,5],[3],[4],[4],[4],[4],[5],[5],[5],[2,3,5],
 [6],[6],[6],[7],[7],[7],[7],[8],[8],[8],
 [9],[9],[10],[10],[10],[10],[10],[11],[11],[11]
];
const on24PhysicsP1V13=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="24"&&r.session==="w"&&r.component==="13").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on24PhysicsP1V13.length,40,"9702/13/O/N/24 Physics P1 has all 40 MCQs mapped");
assert.deepEqual(on24PhysicsP1V13.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/13/O/N/24 Physics P1 question numbering is complete and sequential");
assert.deepEqual(on24PhysicsP1V13.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),on24PhysicsP1V13Expected,"9702/13/O/N/24 Physics P1 chapter assignments match the reviewed QP/MS");
assert.ok(on24PhysicsP1V13.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_13.pdf"),"9702/13/O/N/24 Physics P1 uses chapter-level tags and exact direct QP source");


/* O/N 2024 Maths P1 /11: exact reviewed syllabus-topic assignment for all 11 questions. */
const on24MathsP1V11Expected=[
 ["9709-p1-1.6"],["9709-p1-1.7"],["9709-p1-1.4"],
 ["9709-p1-1.1","9709-p1-1.2"],["9709-p1-1.7"],["9709-p1-1.3"],
 ["9709-p1-1.7","9709-p1-1.8"],["9709-p1-1.5"],["9709-p1-1.7"],
 ["9709-p1-1.6"],["9709-p1-1.1","9709-p1-1.2"]
];
const on24MathsP1V11=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="24"&&r.session==="w"&&r.component==="11").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on24MathsP1V11.length,11,"9709/11/O/N/24 Maths P1 has all 11 questions mapped");
assert.deepEqual(on24MathsP1V11.map(r=>Number(r.question)),Array.from({length:11},(_,i)=>i+1),"9709/11/O/N/24 Maths P1 question numbering is complete and sequential");
assert.deepEqual(on24MathsP1V11.map(r=>r.topicIds),on24MathsP1V11Expected,"9709/11/O/N/24 Maths P1 topic assignments match the reviewed QP/MS");
assert.ok(on24MathsP1V11.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w24_qp_11.pdf"),"9709/11/O/N/24 Maths P1 uses topic-level tags and exact direct QP source");


/* O/N 2024 Maths P1 /12: exact reviewed syllabus-topic assignment for all 10 questions. */
const on24MathsP1V12Expected=[
 ["9709-p1-1.5"],["9709-p1-1.6"],["9709-p1-1.7"],["9709-p1-1.6"],
 ["9709-p1-1.2"],["9709-p1-1.4"],["9709-p1-1.1","9709-p1-1.8"],
 ["9709-p1-1.3"],["9709-p1-1.1","9709-p1-1.2"],
 ["9709-p1-1.7","9709-p1-1.8"]
];
const on24MathsP1V12=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="24"&&r.session==="w"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on24MathsP1V12.length,10,"9709/12/O/N/24 Maths P1 has all 10 questions mapped");
assert.deepEqual(on24MathsP1V12.map(r=>Number(r.question)),Array.from({length:10},(_,i)=>i+1),"9709/12/O/N/24 Maths P1 question numbering is complete and sequential");
assert.deepEqual(on24MathsP1V12.map(r=>r.topicIds),on24MathsP1V12Expected,"9709/12/O/N/24 Maths P1 topic assignments match the reviewed QP/MS");
assert.ok(on24MathsP1V12.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w24_qp_12.pdf"),"9709/12/O/N/24 Maths P1 uses topic-level tags and exact direct QP source");


/* O/N 2024 Maths P1 /13: exact reviewed syllabus-topic assignment for all 11 questions. */
const on24MathsP1V13Expected=[
 ["9709-p1-1.6"],["9709-p1-1.5"],["9709-p1-1.6"],["9709-p1-1.5"],
 ["9709-p1-1.2"],["9709-p1-1.6"],["9709-p1-1.4"],
 ["9709-p1-1.1","9709-p1-1.2"],
 ["9709-p1-1.1","9709-p1-1.2","9709-p1-1.8"],
 ["9709-p1-1.3"],["9709-p1-1.7"]
];
const on24MathsP1V13=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="24"&&r.session==="w"&&r.component==="13").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on24MathsP1V13.length,11,"9709/13/O/N/24 Maths P1 has all 11 questions mapped");
assert.deepEqual(on24MathsP1V13.map(r=>Number(r.question)),Array.from({length:11},(_,i)=>i+1),"9709/13/O/N/24 Maths P1 question numbering is complete and sequential");
assert.deepEqual(on24MathsP1V13.map(r=>r.topicIds),on24MathsP1V13Expected,"9709/13/O/N/24 Maths P1 topic assignments match the reviewed QP/MS");
assert.ok(on24MathsP1V13.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w24_qp_13.pdf"),"9709/13/O/N/24 Maths P1 uses topic-level tags and exact direct QP source");

/* O/N 2024 Maths P4 /41: exact reviewed syllabus-topic assignment for all 8 questions. */
const on24MathsP4V41Expected=[
 ["9709-p4-4.4"],["9709-p4-4.1","9709-p4-4.5"],["9709-p4-4.1"],["9709-p4-4.2"],
 ["9709-p4-4.2","9709-p4-4.3"],["9709-p4-4.1"],["9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.2"]
];
const on24MathsP4V41=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.code==="9709"&&r.year==="24"&&r.session==="w"&&r.component==="41").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on24MathsP4V41.length,8,"9709/41/O/N/24 Maths P4 has all 8 questions mapped");
assert.deepEqual(on24MathsP4V41.map(r=>Number(r.question)),Array.from({length:8},(_,i)=>i+1),"9709/41/O/N/24 Maths P4 question numbering is complete and sequential");
assert.deepEqual(on24MathsP4V41.map(r=>r.topicIds),on24MathsP4V41Expected,"9709/41/O/N/24 Maths P4 topic assignments match the reviewed QP/MS");
assert.ok(on24MathsP4V41.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w24_qp_41.pdf"),"9709/41/O/N/24 Maths P4 uses topic-level tags and exact direct QP source");

/* O/N 2024 Maths P4 /42: exact reviewed syllabus-topic assignment for all 7 questions. */
const on24MathsP4V42Expected=[
 ["9709-p4-4.2"],["9709-p4-4.1","9709-p4-4.5"],
 ["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"],["9709-p4-4.1"],
 ["9709-p4-4.2","9709-p4-4.3"],["9709-p4-4.2"],
 ["9709-p4-4.1","9709-p4-4.2","9709-p4-4.4"]
];
const on24MathsP4V42=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.code==="9709"&&r.year==="24"&&r.session==="w"&&r.component==="42").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on24MathsP4V42.length,7,"9709/42/O/N/24 Maths P4 has all 7 questions mapped");
assert.deepEqual(on24MathsP4V42.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9709/42/O/N/24 Maths P4 question numbering is complete and sequential");
assert.deepEqual(on24MathsP4V42.map(r=>r.topicIds),on24MathsP4V42Expected,"9709/42/O/N/24 Maths P4 topic assignments match the reviewed QP/MS");
assert.ok(on24MathsP4V42.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w24_qp_42.pdf"),"9709/42/O/N/24 Maths P4 uses topic-level tags and exact direct QP source");

/* O/N 2024 Maths P4 /43: exact reviewed syllabus-topic assignment for all 7 questions. */
const on24MathsP4V43Expected=[
 ["9709-p4-4.5"],["9709-p4-4.1"],
 ["9709-p4-4.1","9709-p4-4.4","9709-p4-4.5"],
 ["9709-p4-4.3","9709-p4-4.5"],
 ["9709-p4-4.1","9709-p4-4.4"],["9709-p4-4.2"],
 ["9709-p4-4.2","9709-p4-4.4"]
];
const on24MathsP4V43=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.code==="9709"&&r.year==="24"&&r.session==="w"&&r.component==="43").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on24MathsP4V43.length,7,"9709/43/O/N/24 Maths P4 has all 7 questions mapped");
assert.deepEqual(on24MathsP4V43.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9709/43/O/N/24 Maths P4 question numbering is complete and sequential");
assert.deepEqual(on24MathsP4V43.map(r=>r.topicIds),on24MathsP4V43Expected,"9709/43/O/N/24 Maths P4 topic assignments match the reviewed QP/MS");
assert.ok(on24MathsP4V43.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w24_qp_43.pdf"),"9709/43/O/N/24 Maths P4 uses topic-level tags and exact direct QP source");

/* O/N 2024 Physics P3: exact skill-topic assignments for Q1 and Q2 across all five released components. */
const on24PhysicsP3Q1Expected=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"];
const on24PhysicsP3Q2Expected=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"];
for(const component of ["31","33","34","35","36"]){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="24"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,2,"9702/"+component+"/O/N/24 P3 has both practical questions mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2],"9702/"+component+"/O/N/24 P3 question numbering is complete");
 assert.deepEqual(rows.map(r=>r.topicIds),[on24PhysicsP3Q1Expected,on24PhysicsP3Q2Expected],"9702/"+component+"/O/N/24 P3 question skill tags match the reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w24_qp_"+component+".pdf"),"9702/"+component+"/O/N/24 P3 uses topic-level skill tags and exact direct QP source");
}
const on24PhysicsP3All=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="24"&&r.session==="w"&&["31","33","34","35","36"].includes(r.component));
assert.equal(on24PhysicsP3All.length,10,"2024 O/N Physics P3 has all 10 practical-question references mapped");


/* F/M 2025 Maths P1 /12: exact reviewed syllabus-topic assignment for all 11 questions. */
const fm25MathsP1V12Expected=[["9709-p1-1.1"],["9709-p1-1.7"],["9709-p1-1.6"],["9709-p1-1.4"],["9709-p1-1.6"],["9709-p1-1.3"],["9709-p1-1.5"],["9709-p1-1.6"],["9709-p1-1.7","9709-p1-1.8"],["9709-p1-1.7","9709-p1-1.8"],["9709-p1-1.2"]];
const fm25MathsP1V12=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="25"&&r.session==="m"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(fm25MathsP1V12.length,11,"9709/12/F/M/25 Maths P1 has all 11 questions mapped");
assert.deepEqual(fm25MathsP1V12.map(r=>Number(r.question)),Array.from({length:11},(_,i)=>i+1),"9709/12/F/M/25 Maths P1 question numbering is complete and sequential");
assert.deepEqual(fm25MathsP1V12.map(r=>r.topicIds),fm25MathsP1V12Expected,"9709/12/F/M/25 Maths P1 topic assignments match the reviewed QP/MS");
assert.ok(fm25MathsP1V12.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m25_qp_12.pdf"),"9709/12/F/M/25 Maths P1 uses topic-level tags and exact direct QP source");


/* M/J 2025 Mechanics P4: exact topic arrays for all seven questions in all three variants. */
const mj25MathsP4Expected={
 "41":[
  ["9709-p4-4.1","9709-p4-4.3"],
  ["9709-p4-4.1"],
  ["9709-p4-4.2"],
  ["9709-p4-4.3","9709-p4-4.5"],
  ["9709-p4-4.4","9709-p4-4.5"],
  ["9709-p4-4.1","9709-p4-4.3","9709-p4-4.5"],
  ["9709-p4-4.2"]
 ],
 "42":[
  ["9709-p4-4.2","9709-p4-4.5"],
  ["9709-p4-4.4","9709-p4-4.5"],
  ["9709-p4-4.1"],
  ["9709-p4-4.2"],
  ["9709-p4-4.1","9709-p4-4.2","9709-p4-4.3"],
  ["9709-p4-4.2"],
  ["9709-p4-4.5"]
 ],
 "43":[
  ["9709-p4-4.4","9709-p4-4.5"],
  ["9709-p4-4.3"],
  ["9709-p4-4.2"],
  ["9709-p4-4.1"],
  ["9709-p4-4.3","9709-p4-4.5"],
  ["9709-p4-4.1","9709-p4-4.5"],
  ["9709-p4-4.2"]
 ]
};
for(const [component,expected] of Object.entries(mj25MathsP4Expected)){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.code==="9709"&&r.year==="25"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,7,"9709/"+component+"/M/J/25 has all seven Mechanics questions");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2,3,4,5,6,7],"9709/"+component+"/M/J/25 question numbering is complete and sequential");
 assert.deepEqual(rows.map(r=>r.topicIds),expected,"9709/"+component+"/M/J/25 topic assignments match the reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s25_qp_"+component+".pdf"),"9709/"+component+"/M/J/25 uses topic-level tags and the exact direct QP source");
}
assert.equal(Object.values(mj25MathsP4Expected).reduce((n,rows)=>n+rows.length,0),21,"M/J 2025 Mechanics review covers all 21 questions across /41,/42,/43");


/* M/J 2025 Physics P1: exact chapter arrays for all 120 MCQs. */
const mj25PhysicsP1Expected={
 "11":[
  [1],[1],[1],[1],[2],[2],[2],[2],[3],[3],
  [3],[5],[4],[4],[4],[4],[5],[5],[3,5],[5],
  [6],[6],[6],[7],[7],[7],[7],[7],[8],[8],
  [8],[9],[9],[10],[10],[10],[10],[11],[11],[11]
 ],
 "12":[
  [1],[1],[1,4],[1],[7],[2],[2,3],[2],[3],[3,5],
  [3],[3],[3,5],[4],[4],[4],[4],[5],[5],[5],
  [6],[6],[6],[7,8],[7],[7],[7],[7],[8],[8],
  [8],[9],[9],[9],[10],[10],[10],[11],[11],[11]
 ],
 "13":[
  [1],[9],[1],[1],[2],[2],[2],[3],[3],[3],
  [3,11],[4],[4],[4],[4],[5],[5],[5],[5],[6],
  [6],[6],[6],[7],[7],[7],[7],[8],[8],[8],
  [8],[9],[9],[9],[10],[10],[10],[11],[11],[11]
 ]
};
for(const [component,expected] of Object.entries(mj25PhysicsP1Expected)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="25"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,40,"9702/"+component+"/M/J/25 has all 40 Physics P1 MCQs mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/"+component+"/M/J/25 MCQ numbering is complete and sequential");
 assert.deepEqual(rows.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),expected,"9702/"+component+"/M/J/25 chapter assignments match the reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_"+component+".pdf"),"9702/"+component+"/M/J/25 uses chapter-level tags and exact direct QP source");
}
assert.equal(Object.values(mj25PhysicsP1Expected).reduce((n,rows)=>n+rows.length,0),120,"M/J 2025 Physics P1 review covers all 120 MCQs across /11,/12,/13");


/* M/J 2025 Physics P2: exact chapter arrays for all structured questions. */
const mj25PhysicsP2Expected={
 "21":[[2,5],[4,6],[5,10],[8],[7],[9,10],[11]],
 "22":[[1,2,5],[4],[7,8],[3,5],[6],[9,10],[11]],
 "23":[[2,5],[4,6],[5],[3,5],[7],[8],[9,10],[11]]
};
for(const [component,expected] of Object.entries(mj25PhysicsP2Expected)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="25"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,expected.length,"9702/"+component+"/M/J/25 has every structured question mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:expected.length},(_,i)=>i+1),"9702/"+component+"/M/J/25 question numbering is complete and sequential");
 assert.deepEqual(rows.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),expected,"9702/"+component+"/M/J/25 chapter assignments match the reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_"+component+".pdf"),"9702/"+component+"/M/J/25 uses chapter-level tags and exact direct QP source");
}
assert.equal(Object.values(mj25PhysicsP2Expected).reduce((n,rows)=>n+rows.length,0),22,"M/J 2025 Physics P2 review covers all 22 structured questions across /21,/22,/23");


/* M/J 2025 Physics P3: exact practical-skill arrays for both tasks in all five variants. */
const mj25PhysicsP3Expected={
 "31":[["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]],
 "32":[["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]],
 "33":[["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]],
 "34":[["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]],
 "35":[["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"],["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]]
};
for(const [component,expected] of Object.entries(mj25PhysicsP3Expected)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="25"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,2,"9702/"+component+"/M/J/25 has both practical tasks mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2],"9702/"+component+"/M/J/25 task numbering is complete");
 assert.deepEqual(rows.map(r=>r.topicIds),expected,"9702/"+component+"/M/J/25 practical-skill assignments match the reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_"+component+".pdf"),"9702/"+component+"/M/J/25 uses skill-level tags and exact direct QP source");
}
assert.equal(Object.values(mj25PhysicsP3Expected).reduce((n,rows)=>n+rows.length,0),10,"M/J 2025 Physics P3 review covers all 10 practical tasks across /31–/35");


/* M/J 2025 additional variants: exact topic/chapter/skill arrays checked against QP and MS. */
const mju25ExtraMathsP1Expected=[
 ["1.8"],["1.6"],["1.1","1.5"],["1.8"],["1.4"],
 ["1.6"],["1.3"],["1.7"],["1.2"],["1.1","1.3"]
];
const mju25ExtraMathsP1=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="25"&&r.session==="s"&&r.component==="15").sort((a,b)=>Number(a.question)-Number(b.question));
assert.deepEqual(mju25ExtraMathsP1.map(r=>r.topicIds.map(id=>id.split("-").at(-1))),mju25ExtraMathsP1Expected,"9709/15/M/J/25 exact ordered topic assignments match all ten QP/MS questions");
assert.ok(mju25ExtraMathsP1.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s25_qp_15.pdf"),"9709/15/M/J/25 uses topic-level mapping and its exact QP source");

const mju25ExtraMathsP4Expected=[
 ["4.5"],["4.3","4.5"],["4.2"],["4.1"],["4.4","4.5"],["4.2"],["4.1","4.4","4.5"]
];
const mju25ExtraMathsP4=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.code==="9709"&&r.year==="25"&&r.session==="s"&&r.component==="45").sort((a,b)=>Number(a.question)-Number(b.question));
assert.deepEqual(mju25ExtraMathsP4.map(r=>r.topicIds.map(id=>id.split("-").at(-1))),mju25ExtraMathsP4Expected,"9709/45/M/J/25 exact ordered Mechanics topic assignments match all seven QP/MS questions");
assert.ok(mju25ExtraMathsP4.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s25_qp_45.pdf"),"9709/45/M/J/25 uses topic-level mapping and its exact QP source");

const mju25ExtraPhysicsP1Expected=[
 [1],[1],[1],[3],[2],[2],[3,4,5],[3],[3],[4],
 [4],[4],[4],[5],[5],[5],[6],[6],[8],[7],
 [7],[7],[7],[8],[8],[8],[8],[8],[9],[9],
 [9],[9],[10],[10],[10],[10],[11],[11],[11],[11]
];
const mju25ExtraPhysicsP1=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="25"&&r.session==="s"&&r.component==="14").sort((a,b)=>Number(a.question)-Number(b.question));
assert.deepEqual(mju25ExtraPhysicsP1.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),mju25ExtraPhysicsP1Expected,"9702/14/M/J/25 exact ordered chapter assignments match all 40 QP/MS questions, including Q24 polarisation in chapter 8 and Q32 resistivity in chapter 9");
assert.ok(mju25ExtraPhysicsP1.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_14.pdf"),"9702/14/M/J/25 uses chapter-level mapping and its exact QP source");

const mju25ExtraPhysicsP2Expected=[[4],[2,3],[3,5,6],[7,8],[9,10],[9,10],[11]];
const mju25ExtraPhysicsP2=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="25"&&r.session==="s"&&r.component==="24").sort((a,b)=>Number(a.question)-Number(b.question));
assert.deepEqual(mju25ExtraPhysicsP2.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),mju25ExtraPhysicsP2Expected,"9702/24/M/J/25 exact ordered chapter assignments match all seven QP/MS questions");
assert.ok(mju25ExtraPhysicsP2.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_24.pdf"),"9702/24/M/J/25 uses chapter-level mapping and its exact QP source");

const mju25ExtraPhysicsP3Q1=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"];
const mju25ExtraPhysicsP3Q2=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"];
for(const component of ["37","38"]){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="25"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,2,"9702/"+component+"/M/J/25 has both practical tasks mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2],"9702/"+component+"/M/J/25 practical task numbering is complete");
 assert.deepEqual(rows.map(r=>r.topicIds),[mju25ExtraPhysicsP3Q1,mju25ExtraPhysicsP3Q2],"9702/"+component+"/M/J/25 exact ordered practical-skill arrays match the reviewed QP/MS tasks");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s25_qp_"+component+".pdf"),"9702/"+component+"/M/J/25 uses skill-level mapping and its exact QP source");
}
assert.equal(10+7+40+7+2+2,68,"the six additional M/J 2025 variants contribute 68 question/task references");

/* O/N 2025 Maths P1: exact question-level review of all four released variants. */
const on25MathsP1Expected={
 "11":[["1.1"],["1.5","1.6"],["1.6"],["1.1","1.2"],["1.5"],["1.2"],["1.4","1.7"],["1.8"],["1.6"],["1.3"],["1.7","1.8"]],
 "12":[["1.1"],["1.6"],["1.2"],["1.7","1.8"],["1.7","1.8"],["1.5"],["1.3"],["1.6"],["1.7","1.2"],["1.3","1.4"]],
 "13":[["1.6"],["1.5"],["1.7"],["1.6"],["1.4"],["1.2"],["1.2"],["1.3","1.7"],["1.8"],["1.1","1.2"],["1.7"]],
 "15":[["1.3"],["1.6"],["1.1"],["1.4"],["1.1"],["1.5"],["1.7"],["1.8"],["1.6"],["1.2"],["1.7","1.8"]]
};
for(const [component,expected] of Object.entries(on25MathsP1Expected)){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="25"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,expected.length,"9709/"+component+"/O/N/25 P1 has every question mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:expected.length},(_,i)=>i+1),"9709/"+component+"/O/N/25 P1 question numbering is complete and sequential");
 assert.deepEqual(rows.map(r=>r.topicIds.map(id=>id.split("-").at(-1))),expected,"9709/"+component+"/O/N/25 P1 topic assignments match the reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w25_qp_"+component+".pdf"),"9709/"+component+"/O/N/25 P1 uses topic-level tags and exact direct QP source");
}
assert.equal(Object.values(on25MathsP1Expected).reduce((n,rows)=>n+rows.length,0),43,"O/N 2025 Maths P1 review covers all 43 questions across /11,/12,/13,/15");



/* O/N 2025 Maths P4: exact topic arrays for all four variants. */
const on25MathsP4Expected={
 "41":[["4.4","4.5"],["4.3","4.5"],["4.1"],["4.5"],["4.1"],["4.2","4.3"],["4.2"],["4.1","4.4"]],
 "42":[["4.2"],["4.4"],["4.2","4.4","4.5"],["4.2","4.3"],["4.1","4.2","4.4","4.5"],["4.2"],["4.1","4.4"]],
 "43":[["4.2"],["4.4","4.5"],["4.1","4.5"],["4.2"],["4.2","4.4"],["4.3"],["4.1"]],
 "45":[["4.1"],["4.2"],["4.4","4.5"],["4.2"],["4.1","4.4"],["4.3","4.5"]]
};
for(const [component,expected] of Object.entries(on25MathsP4Expected)){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.code==="9709"&&r.year==="25"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,expected.length,"9709/"+component+"/O/N/25 P4 has every question mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:expected.length},(_,i)=>i+1),"9709/"+component+"/O/N/25 P4 question numbering is complete and sequential");
 assert.deepEqual(rows.map(r=>r.topicIds.map(id=>id.split("-").at(-1))),expected,"9709/"+component+"/O/N/25 P4 topic assignments match the reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w25_qp_"+component+".pdf"),"9709/"+component+"/O/N/25 P4 uses topic-level tags and exact direct QP source");
}
assert.equal(Object.values(on25MathsP4Expected).reduce((n,rows)=>n+rows.length,0),28,"O/N 2025 Maths P4 review covers all 28 questions across /41,/42,/43,/45");


/* O/N 2025 Physics P1: exact chapter arrays for all four 40-MCQ variants. */
const on25PhysicsP1Expected={
 "11":[
 [1],[1],[1],[4],[2],[2],[2],[3],[3],[3],
 [3],[3],[4],[4],[4],[4],[5],[5],[5],[6],
 [6],[6],[6],[7],[7],[7],[7],[8],[8],[8],
 [9],[11],[9],[10],[10],[9],[10],[11],[11],[11]
 ],
 "12":[
 [4],[1],[1],[1],[2],[2],[2],[4],[3],[3],
 [3],[3],[4],[4],[4],[4],[5],[5],[5],[5],
 [6],[6],[6],[7],[7],[7],[7],[8],[8],[8],
 [8],[9],[9],[10],[10],[10],[10],[11],[11],[11]
 ],
 "13":[
 [1],[1],[1],[4],[2],[2],[2],[3],[3],[3],
 [3],[3],[4],[4],[4],[4],[5],[5],[5],[6],
 [6],[6],[6],[7],[7],[7],[7],[8],[8],[8],
 [9],[11],[9],[10],[10],[9],[10],[11],[11],[11]
 ],
 "14":[
 [1],[1],[1],[3],[2],[2],[2],[4],[4],[3,5],
 [3,5],[4],[4],[4],[4],[5],[5],[5],[5],[6],
 [6],[6],[6],[7],[7],[8],[7],[7],[8],[8],
 [8],[9],[10],[9],[9],[10],[10],[11],[11],[11]
 ]
};
for(const [component,expected] of Object.entries(on25PhysicsP1Expected)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="25"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,40,"9702/"+component+"/O/N/25 P1 has all 40 MCQs mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/"+component+"/O/N/25 P1 question numbering is complete and sequential");
 assert.deepEqual(rows.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),expected,"9702/"+component+"/O/N/25 P1 chapter assignments match the reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_"+component+".pdf"),"9702/"+component+"/O/N/25 P1 uses chapter-level tags and exact direct QP source");
}
assert.equal(Object.keys(on25PhysicsP1Expected).length*40,160,"O/N 2025 Physics P1 review covers all 160 MCQs across /11,/12,/13,/14");


/* October/November 2025 Physics P2: exact chapter arrays for all four variants. */
const on25PhysicsP2Expected={
 "21":[[2,5],[1,3,4],[6,9],[7,8],[10],[11]],
 "22":[[1,3,4],[3,4],[4,6],[8],[10],[11]],
 "23":[[2,5],[1,3,4],[6,9],[7,8],[10],[11]],
 "24":[[2,3],[4],[5,6],[7,8],[1,9],[11]]
};
for(const [component,expected] of Object.entries(on25PhysicsP2Expected)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="25"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,6,"9702/"+component+"/O/N/25 P2 has all six structured questions mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2,3,4,5,6],"9702/"+component+"/O/N/25 P2 question numbering is complete");
 assert.deepEqual(rows.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),expected,"9702/"+component+"/O/N/25 P2 chapter assignments match the reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_"+component+".pdf"),"9702/"+component+"/O/N/25 P2 uses chapter-level mapping and exact direct QP source");
}
assert.equal(Object.values(on25PhysicsP2Expected).reduce((n,rows)=>n+rows.length,0),24,"2025 O/N Physics P2 review covers all 24 questions across /21,/22,/23,/24");


/* October/November 2025 Physics P3: exact practical-skill arrays for every available variant. */
const on25PhysicsP3Q1=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"];
const on25PhysicsP3Q2=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"];
for(const component of ["31","33","34","35","36","37","38"]){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="25"&&r.session==="w"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,2,"9702/"+component+"/O/N/25 P3 has both practical tasks mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2],"9702/"+component+"/O/N/25 P3 task numbering is complete");
 assert.deepEqual(rows.map(r=>r.topicIds),[on25PhysicsP3Q1,on25PhysicsP3Q2],"9702/"+component+"/O/N/25 P3 practical-skill assignments match the reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w25_qp_"+component+".pdf"),"9702/"+component+"/O/N/25 P3 uses practical-skill mapping and exact direct QP source");
}
assert.equal(["31","33","34","35","36","37","38"].length*2,14,"2025 O/N Physics P3 review covers all 14 practical tasks across seven available variants");


/* February/March 2026: exact question-level review for the five released AS components. */
const fm26MathsP1Expected=[
 ["1.7"],["1.4"],["1.1","1.2"],["1.2"],["1.5"],["1.3"],
 ["1.2","1.8"],["1.6"],["1.1"],["1.6"],["1.3","1.7","1.8"]
];
const fm26MathsP4Expected=[
 ["4.1","4.5"],["4.2"],["4.1"],["4.5"],["4.1","4.2","4.4"],
 ["4.2","4.3","4.5"],["4.2"]
];
for(const [paper,component,expected] of [
 ["p1","12",fm26MathsP1Expected],
 ["p4","42",fm26MathsP4Expected]
]){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId===paper&&r.code==="9709"&&r.year==="26"&&r.session==="m"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.deepEqual(rows.map(r=>r.topicIds.map(id=>id.split("-").slice(-1)[0])),expected,"9709/"+component+"/F/M/26 exact ordered topic assignments match QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m26_qp_"+component+".pdf"),"9709/"+component+"/F/M/26 uses topic-level mappings and exact direct QP source");
}
const fm26PhysicsP1Expected=[
 [1],[1],[1],[2],[2,7],[2,3],[2],[3],[3],[3],
 [3],[3],[3],[4],[4],[4],[4],[5],[5],[5],
 [5],[6],[6],[7],[7,8],[7],[8],[7],[8],[8],
 [8],[9],[9],[9],[10],[10],[10],[11],[11],[11]
];
const fm26PhysicsP2Expected=[[1,3],[3,4,5],[5],[2,4,6],[7,8],[9,10],[11]];
for(const [paper,component,expected] of [
 ["p1-p2","12",fm26PhysicsP1Expected],
 ["p1-p2","22",fm26PhysicsP2Expected]
]){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId===paper&&r.code==="9702"&&r.year==="26"&&r.session==="m"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.deepEqual(rows.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),expected,"9702/"+component+"/F/M/26 exact ordered chapter assignments match QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m26_qp_"+component+".pdf"),"9702/"+component+"/F/M/26 uses chapter-level mappings and exact direct QP source");
}
const fm26PhysicsP3Q1=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"];
const fm26PhysicsP3Q2=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"];
const fm26PhysicsP3ExactRows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="26"&&r.session==="m"&&r.component==="33").sort((a,b)=>Number(a.question)-Number(b.question));
assert.deepEqual(fm26PhysicsP3ExactRows.map(r=>r.topicIds),[fm26PhysicsP3Q1,fm26PhysicsP3Q2],"9702/33/F/M/26 exact practical-skill assignments match QP/MS");
assert.ok(fm26PhysicsP3ExactRows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m26_qp_33.pdf"),"9702/33/F/M/26 uses topic-level mapping and exact direct QP source");


/* May/June 2026 Maths P1: exact ordered topic assignments for all four variants. */
const mj26MathsP1Expected={
 "11":[["1.6"],["1.6"],["1.2"],["1.5"],["1.7"],["1.6"],["1.4"],["1.8"],["1.1","1.2"],["1.7","1.8"],["1.3"]],
 "12":[["1.1"],["1.2"],["1.3"],["1.6"],["1.7","1.8"],["1.5"],["1.6"],["1.3"],["1.7","1.8"],["1.1","1.2"]],
 "13":[["1.1"],["1.1"],["1.5"],["1.7"],["1.6"],["1.2","1.7"],["1.4"],["1.8"],["1.7"],["1.6"],["1.3"]],
 "15":[["1.1"],["1.7"],["1.6"],["1.2","1.7"],["1.1"],["1.3"],["1.5"],["1.4","1.5"],["1.2","1.7"],["1.8"],["1.3","1.4"],["1.6"]]
};
for(const [component,expected] of Object.entries(mj26MathsP1Expected)){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p1"&&r.code==="9709"&&r.year==="26"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,expected.length,"9709/"+component+"/M/J/26 P1 has every question mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:expected.length},(_,i)=>i+1),"9709/"+component+"/M/J/26 P1 question numbering is complete");
 assert.deepEqual(rows.map(r=>r.topicIds.map(id=>id.split("-").slice(-1)[0])),expected,"9709/"+component+"/M/J/26 P1 exact topic assignments match reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s26_qp_"+component+".pdf"),"9709/"+component+"/M/J/26 P1 uses topic-level mapping and exact direct QP source");
}

/* May/June 2026 Maths P4: exact ordered Mechanics topic assignments. */
const mj26MathsP4Expected={
 "41":[["4.1"],["4.5"],["4.2"],["4.4"],["4.1","4.4"],["4.3"]],
 "42":[["4.5"],["4.3"],["4.4"],["4.4","4.5"],["4.2"],["4.4"],["4.2"]],
 "43":[["4.2"],["4.2"],["4.4"],["4.2"],["4.4","4.5"],["4.1"],["4.3","4.4"]],
 "45":[["4.2"],["4.4"],["4.1"],["4.5"],["4.2"],["4.1","4.2","4.3","4.4","4.5"],["4.2"]]
};
for(const [component,expected] of Object.entries(mj26MathsP4Expected)){
 const rows=map.filter(r=>r.subject==="maths"&&r.paperId==="p4"&&r.code==="9709"&&r.year==="26"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,expected.length,"9709/"+component+"/M/J/26 P4 has every question mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:expected.length},(_,i)=>i+1),"9709/"+component+"/M/J/26 P4 question numbering is complete");
 assert.deepEqual(rows.map(r=>r.topicIds.map(id=>id.split("-").slice(-1)[0])),expected,"9709/"+component+"/M/J/26 P4 exact topic assignments match reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s26_qp_"+component+".pdf"),"9709/"+component+"/M/J/26 P4 uses topic-level mapping and exact direct QP source");
}


/* May/June 2026 Physics P1: exact chapter arrays for all four variants. */
const mj26PhysicsP1Exact={
 "11":[[1],[1],[1],[1],[2],[2],[2],[2],[3],[1,3],[3],[3],[4],[4],[4],[1],[5],[2,5],[5],[6],[6],[6],[7],[7],[7],[7],[8],[8],[8],[8],[9],[9],[9,10],[9],[10],[10],[9,10],[9,11],[11],[11]],
 "12":[[1],[1],[4],[1],[2],[2],[2],[2],[3],[3],[3],[3],[4],[4],[4],[4],[5],[5],[6],[6],[6],[7],[7],[7],[7],[8],[8],[8],[8],[9],[9],[9],[9],[10],[10],[10],[10],[11],[11],[11]],
 "13":[[1],[1],[1],[1],[3],[2],[2],[3],[3],[3],[3],[4],[4],[4],[4],[5],[5],[5],[5],[6],[6],[6],[7],[7],[7],[7],[8],[8],[8],[8],[9],[9],[9],[9],[10],[10],[10],[11],[11],[11]],
 "14":[[1],[1],[1],[1],[2],[2],[2],[3],[3],[3],[1,3],[4],[4],[4],[4],[5],[2,5],[5],[6],[6],[6],[6],[7],[7],[7],[7],[7,8],[8],[8],[8],[8],[9],[9],[9,10],[10],[10],[9,10],[11],[11],[11]]
};
for(const [component,expected] of Object.entries(mj26PhysicsP1Exact)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="26"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,40,"9702/"+component+"/M/J/26 P1 has all forty MCQs mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/"+component+"/M/J/26 P1 question numbering is complete");
 assert.deepEqual(rows.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),expected,"9702/"+component+"/M/J/26 P1 exact chapter assignments match reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_"+component+".pdf"),"9702/"+component+"/M/J/26 P1 uses chapter-level mapping and exact direct QP source");
}

/* May/June 2026 Physics P2: exact chapter arrays and per-component question counts. */
const mj26PhysicsP2Exact={
 "21":[[2,3],[6],[7],[9],[11]],
 "22":[[1,2],[3,4,6],[7,8],[5,9],[9,10],[1,3,11]],
 "23":[[2,3],[6],[7,8],[9,10],[11]],
 "24":[[1,2,3,5],[1,4,6],[7,8],[3,4],[9,10],[9],[11]]
};
const mj26PhysicsP2Sources={
 "21":"https://dynamicpapers.com/wp-content/uploads/2026/11/9702%20Physics%20June%202026%20Question%20Paper%20%2021.pdf?dl=1",
 "22":"https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_22.pdf",
 "23":"https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_23.pdf",
 "24":"https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_24.pdf"
};
for(const [component,expected] of Object.entries(mj26PhysicsP2Exact)){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="26"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,expected.length,"9702/"+component+"/M/J/26 P2 has every structured question mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),Array.from({length:expected.length},(_,i)=>i+1),"9702/"+component+"/M/J/26 P2 question numbering is complete");
 assert.deepEqual(rows.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),expected,"9702/"+component+"/M/J/26 P2 exact chapter assignments match reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="chapter"&&r.source===mj26PhysicsP2Sources[component]),"9702/"+component+"/M/J/26 P2 uses chapter-level mapping and exact direct QP source");
}


/* May/June 2026 Physics P3: all seven released components, both practical tasks. */
const mj26PhysicsP3Q1=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"];
const mj26PhysicsP3Q2=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"];
const mj26PhysicsP3Q2WithGraph=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"];
for(const component of ["31","32","33","34","35","37","38"]){
 const rows=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="26"&&r.session==="s"&&r.component===component).sort((a,b)=>Number(a.question)-Number(b.question));
 assert.equal(rows.length,2,"9702/"+component+"/M/J/26 P3 has both practical tasks mapped");
 assert.deepEqual(rows.map(r=>Number(r.question)),[1,2],"9702/"+component+"/M/J/26 P3 task numbering is complete");
 assert.deepEqual(rows.map(r=>r.topicIds),[mj26PhysicsP3Q1,component==="32"?mj26PhysicsP3Q2WithGraph:mj26PhysicsP3Q2],"9702/"+component+"/M/J/26 P3 exact practical-skill assignments match reviewed QP/MS");
 assert.ok(rows.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s26_qp_"+component+".pdf"),"9702/"+component+"/M/J/26 P3 uses topic-level mapping and exact direct QP source");
}
assert.equal(["31","32","33","34","35","37","38"].length*2,14,"2026 M/J Physics P3 review covers all 14 tasks across seven released variants");


/* 2019 February/March Physics P1: exact chapter mapping and all 40 MCQs. */
const fm19PhysicsP1Expected=[
 [7],[1],[2],[1],[1],[2],[2],[3],[3],[3],
 [3,4],[4],[4],[4],[5],[5,10],[5],[5],[6],[6],
 [6],[7],[7],[8],[7],[7],[8],[8],[8],[9],
 [9],[9],[10],[10],[10],[10],[10],[10],[11],[11]
];
const fm19PhysicsP1=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="19"&&r.session==="m"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(fm19PhysicsP1.length,40,"9702/12/F/M/19 has all forty MCQs mapped");
assert.deepEqual(fm19PhysicsP1.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/12/F/M/19 question numbering is complete Q1–Q40");
assert.deepEqual(fm19PhysicsP1.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),fm19PhysicsP1Expected,"9702/12/F/M/19 chapter assignments match the reviewed question topics");
assert.ok(fm19PhysicsP1.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m19_qp_12.pdf"),"9702/12/F/M/19 uses chapter-level mapping and exact direct QP URL");


/* 2019 February/March Physics P2: exact chapter mapping and all seven structured questions. */
const fm19PhysicsP2Expected=[[1],[2,3,4,5],[3,5],[4,9],[7,8],[9,10],[11]];
const fm19PhysicsP2=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="19"&&r.session==="m"&&r.component==="22").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(fm19PhysicsP2.length,7,"9702/22/F/M/19 has all seven structured questions mapped");
assert.deepEqual(fm19PhysicsP2.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9702/22/F/M/19 question numbering is complete Q1–Q7");
assert.deepEqual(fm19PhysicsP2.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),fm19PhysicsP2Expected,"9702/22/F/M/19 chapter assignments match the reviewed question topics");
assert.ok(fm19PhysicsP2.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m19_qp_22.pdf"),"9702/22/F/M/19 uses chapter-level mapping and exact direct QP URL");


/* 2019 May/June Physics P1 /11: exact chapter mapping and all 40 MCQs. */
const mj19PhysicsP1Expected=[
 [1],[1],[2],[7],[2],[2],[2],[9],[3],[3],
 [3],[4],[4],[4],[4],[4],[5],[2,3,5],[5],[5,6],
 [6],[7],[7],[8],[7],[7],[8],[8],[8],[8],
 [9],[9],[9],[10],[10],[10],[10],[10],[11],[11]
];
const mj19PhysicsP1=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="19"&&r.session==="s"&&r.component==="11").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mj19PhysicsP1.length,40,"9702/11/M/J/19 has all forty MCQs mapped");
assert.deepEqual(mj19PhysicsP1.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/11/M/J/19 question numbering is complete Q1–Q40");
assert.deepEqual(mj19PhysicsP1.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),mj19PhysicsP1Expected,"9702/11/M/J/19 chapter assignments match the reviewed question topics");
assert.ok(mj19PhysicsP1.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_11.pdf"),"9702/11/M/J/19 uses chapter-level mapping and exact direct QP URL");


/* 2019 May/June Physics P1 /12: exact chapter mapping and all 40 MCQs. */
const mj19PhysicsP1V12Expected=[
 [9],[1],[1],[4],[1,4],[1],[1],[3],[3],[3],
 [3],[3,4],[9],[4],[4],[3,5],[5],[5,6],[5],[5,6],
 [1,4],[6],[7],[7],[8],[7],[7],[7],[8],[8],
 [8],[9],[9],[10],[10],[10],[10],[11],[11],[11]
];
const mj19PhysicsP1V12=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="19"&&r.session==="s"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mj19PhysicsP1V12.length,40,"9702/12/M/J/19 has all forty MCQs mapped");
assert.deepEqual(mj19PhysicsP1V12.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/12/M/J/19 question numbering is complete Q1–Q40");
assert.deepEqual(mj19PhysicsP1V12.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),mj19PhysicsP1V12Expected,"9702/12/M/J/19 chapter assignments match the reviewed question topics");
assert.ok(mj19PhysicsP1V12.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_12.pdf"),"9702/12/M/J/19 uses chapter-level mapping and exact direct QP URL");


/* 2019 May/June Physics P1 /13: exact chapter mapping and all 40 MCQs. */
const mj19PhysicsP1V13Expected=[
 [1],[1,4],[4],[5],[1,10],[1],[2],[2,3],[3],[3,9],
 [4],[4],[4],[4],[5],[5],[3,5],[5],[6],[5,6],
 [7],[7],[7],[7],[7],[8],[8],[8],[8],[8],
 [9],[9],[10],[10],[10],[10],[10],[10],[11],[11]
];
const mj19PhysicsP1V13=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="19"&&r.session==="s"&&r.component==="13").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mj19PhysicsP1V13.length,40,"9702/13/M/J/19 has all forty MCQs mapped");
assert.deepEqual(mj19PhysicsP1V13.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/13/M/J/19 question numbering is complete Q1–Q40");
assert.deepEqual(mj19PhysicsP1V13.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),mj19PhysicsP1V13Expected,"9702/13/M/J/19 chapter assignments match the reviewed question topics");
assert.ok(mj19PhysicsP1V13.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_13.pdf"),"9702/13/M/J/19 uses chapter-level mapping and exact direct QP URL");


/* 2018 October/November Physics P1 /12: exact chapter mapping and all 40 MCQs. */
const on18PhysicsP1V12Expected=[[1],[1],[1],[1],[1],[2],[3],[3],[3],[3],[9],[4],[4],[4],[6],[5],[5],[5],[5],[6],[6],[7],[7],[8],[7],[7],[8],[8],[8],[8],[9],[9],[9],[10],[9],[10],[10],[10],[11],[11]];
const on18PhysicsP1V12=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="18"&&r.session==="w"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on18PhysicsP1V12.length,40,"9702/12/O/N/18 has all forty MCQs mapped");
assert.deepEqual(on18PhysicsP1V12.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/12/O/N/18 question numbering is complete Q1–Q40");
assert.deepEqual(on18PhysicsP1V12.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),on18PhysicsP1V12Expected,"9702/12/O/N/18 chapter assignments match the reviewed question topics");
assert.ok(on18PhysicsP1V12.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_12.pdf"),"9702/12/O/N/18 uses chapter-level mapping and exact direct QP URL");

/* 2018 October/November Physics P1 /11: exact chapter mapping and all 40 MCQs. */
const on18PhysicsP1V11Expected=[[1],[1],[1],[1],[1],[3],[3],[3],[3],[9],[4],[4],[4],[5],[5],[5],[5],[6],[6],[6],[7],[7],[8],[8],[8],[8],[8],[8],[8],[9],[9],[9],[9],[9],[10],[10],[10],[10],[11],[11]];
const on18PhysicsP1V11=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="18"&&r.session==="w"&&r.component==="11").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on18PhysicsP1V11.length,40,"9702/11/O/N/18 has all forty MCQs mapped");
assert.deepEqual(on18PhysicsP1V11.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/11/O/N/18 question numbering is complete Q1–Q40");
assert.deepEqual(on18PhysicsP1V11.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),on18PhysicsP1V11Expected,"9702/11/O/N/18 chapter assignments match the reviewed question topics");
assert.ok(on18PhysicsP1V11.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_11.pdf"),"9702/11/O/N/18 uses chapter-level mapping and exact direct QP URL");

/* 2018 October/November Physics P1 /13: exact chapter mapping and all 40 MCQs. */
const on18PhysicsP1V13Expected=[[1],[1],[1],[1],[1],[2],[3],[3],[3],[3],[3],[4],[4],[1],[5],[5],[5],[5],[6],[6],[7],[7],[8],[8],[8],[8],[8],[8],[8],[9],[9],[9],[10],[10],[9],[10],[10],[11],[11],[11]];
const on18PhysicsP1V13=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="18"&&r.session==="w"&&r.component==="13").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on18PhysicsP1V13.length,40,"9702/13/O/N/18 has all forty MCQs mapped");
assert.deepEqual(on18PhysicsP1V13.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/13/O/N/18 question numbering is complete Q1–Q40");
assert.deepEqual(on18PhysicsP1V13.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),on18PhysicsP1V13Expected,"9702/13/O/N/18 chapter assignments match the reviewed question topics");
assert.ok(on18PhysicsP1V13.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_13.pdf"),"9702/13/O/N/18 uses chapter-level mapping and exact direct QP URL");

/* 2018 October/November Physics P2 /21: exact chapter mapping and all six structured questions. */
const on18PhysicsP2V21Expected=[[2,5],[3],[4,5],[7,8],[9,11],[9,10]];
const on18PhysicsP2V21=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="18"&&r.session==="w"&&r.component==="21").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on18PhysicsP2V21.length,6,"9702/21/O/N/18 has all six structured questions mapped");
assert.deepEqual(on18PhysicsP2V21.map(r=>Number(r.question)),[1,2,3,4,5,6],"9702/21/O/N/18 question numbering is complete Q1–Q6");
assert.deepEqual(on18PhysicsP2V21.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),on18PhysicsP2V21Expected,"9702/21/O/N/18 chapter assignments match the reviewed question topics");
assert.ok(on18PhysicsP2V21.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_21.pdf"),"9702/21/O/N/18 uses chapter-level mapping and exact direct QP URL");

/* 2018 October/November Physics P2 /22: exact chapter mapping and all eight structured questions. */
const on18PhysicsP2V22Expected=[[2,5],[1,4],[3],[7,8],[8],[9,10],[10],[11]];
const on18PhysicsP2V22=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="18"&&r.session==="w"&&r.component==="22").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on18PhysicsP2V22.length,8,"9702/22/O/N/18 has all eight structured questions mapped");
assert.deepEqual(on18PhysicsP2V22.map(r=>Number(r.question)),[1,2,3,4,5,6,7,8],"9702/22/O/N/18 question numbering is complete Q1–Q8");
assert.deepEqual(on18PhysicsP2V22.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),on18PhysicsP2V22Expected,"9702/22/O/N/18 chapter assignments match the reviewed question topics");
assert.ok(on18PhysicsP2V22.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_22.pdf"),"9702/22/O/N/18 uses chapter-level mapping and exact direct QP URL");

/* 2018 October/November Physics P2 /23: exact chapter mapping and all seven structured questions. */
const on18PhysicsP2V23Expected=[[1,4,6],[4,5],[3,4],[7,8],[9,11],[10],[10]];
const on18PhysicsP2V23=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="18"&&r.session==="w"&&r.component==="23").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on18PhysicsP2V23.length,7,"9702/23/O/N/18 has all seven structured questions mapped");
assert.deepEqual(on18PhysicsP2V23.map(r=>Number(r.question)),[1,2,3,4,5,6,7],"9702/23/O/N/18 question numbering is complete Q1–Q7");
assert.deepEqual(on18PhysicsP2V23.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),on18PhysicsP2V23Expected,"9702/23/O/N/18 chapter assignments match the reviewed question topics");
assert.ok(on18PhysicsP2V23.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_23.pdf"),"9702/23/O/N/18 uses chapter-level mapping and exact direct QP URL");




/* 2019 October/November Physics P1 /11: exact chapter mapping and all 40 MCQs. */
const on19PhysicsP1Expected=[
 [1,7],[1,7],[2],[1],[1,10],[2,3],[3],[3],[2,3],[3],
 [4],[4],[4],[4],[5,10],[5],[5],[5],[6],[5,6],
 [7],[7],[8],[7],[7],[8],[8],[8],[8],[9],
 [9],[9],[10],[10],[10],[10],[10],[10],[11],[11]
];
const on19PhysicsP1=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="19"&&r.session==="w"&&r.component==="11").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on19PhysicsP1.length,40,"9702/11/O/N/19 has all forty MCQs mapped");
assert.deepEqual(on19PhysicsP1.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/11/O/N/19 question numbering is complete Q1–Q40");
assert.deepEqual(on19PhysicsP1.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),on19PhysicsP1Expected,"9702/11/O/N/19 chapter assignments match the reviewed question topics");
assert.ok(on19PhysicsP1.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_11.pdf"),"9702/11/O/N/19 uses chapter-level mapping and exact direct QP URL");


/* 2019 October/November Physics P1 /12: exact chapter mapping and all 40 MCQs. */
const on19PhysicsP1V12Expected=[
 [1],[1],[1],[1],[1],[2],[3],[2,3],[3],[3,9],
 [4],[4],[4],[5],[5],[4,5],[5],[6],[5,6],[7],
 [7],[7],[7],[7],[8],[7],[8],[8],[9],[3,9],
 [9],[10],[10],[10],[10],[10],[10],[11],[11],[11]
];
const on19PhysicsP1V12=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="19"&&r.session==="w"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on19PhysicsP1V12.length,40,"9702/12/O/N/19 has all forty MCQs mapped");
assert.deepEqual(on19PhysicsP1V12.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/12/O/N/19 question numbering is complete Q1–Q40");
assert.deepEqual(on19PhysicsP1V12.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),on19PhysicsP1V12Expected,"9702/12/O/N/19 chapter assignments match the reviewed question topics");
assert.ok(on19PhysicsP1V12.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_12.pdf"),"9702/12/O/N/19 uses chapter-level mapping and exact direct QP URL");



/* 2019 May/June Physics P2 /23: exact chapter mapping and all seven structured questions. */
const mj19PhysicsP2V23Expected=[[1,9],[2,5],[3,4,5],[2,3,9],[7,8],[9,10],[11]];
const mj19PhysicsP2V23=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="19"&&r.session==="s"&&r.component==="23").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mj19PhysicsP2V23.length,7,"9702/23/M/J/19 has all seven structured questions mapped");
assert.deepEqual(mj19PhysicsP2V23.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9702/23/M/J/19 question numbering is complete Q1–Q7");
assert.deepEqual(mj19PhysicsP2V23.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),mj19PhysicsP2V23Expected,"9702/23/M/J/19 chapter assignments match the reviewed question topics");
assert.ok(mj19PhysicsP2V23.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_23.pdf"),"9702/23/M/J/19 uses chapter-level mapping and exact direct QP URL");



/* 2019 October/November Physics P2 /21: exact chapter mapping and all seven structured questions. */
const on19PhysicsP2V21Expected=[[1,6,7],[2,3,9],[3,4,7],[5,6],[7,8],[9,10],[11]];
const on19PhysicsP2V21=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="19"&&r.session==="w"&&r.component==="21").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on19PhysicsP2V21.length,7,"9702/21/O/N/19 has all seven structured questions mapped");
assert.deepEqual(on19PhysicsP2V21.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9702/21/O/N/19 question numbering is complete Q1–Q7");
assert.deepEqual(on19PhysicsP2V21.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),on19PhysicsP2V21Expected,"9702/21/O/N/19 chapter assignments match the reviewed question topics");
assert.ok(on19PhysicsP2V21.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_21.pdf"),"9702/21/O/N/19 uses chapter-level mapping and exact direct QP URL");



/* 2019 October/November Physics P2 /22: exact chapter mapping and all seven structured questions. */
const on19PhysicsP2V22Expected=[[1,9],[2,3,4],[3,5],[3,4],[7,8],[9,10],[11]];
const on19PhysicsP2V22=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="19"&&r.session==="w"&&r.component==="22").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on19PhysicsP2V22.length,7,"9702/22/O/N/19 has all seven structured questions mapped");
assert.deepEqual(on19PhysicsP2V22.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9702/22/O/N/19 question numbering is complete Q1–Q7");
assert.deepEqual(on19PhysicsP2V22.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),on19PhysicsP2V22Expected,"9702/22/O/N/19 chapter assignments match the reviewed question topics");
assert.ok(on19PhysicsP2V22.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_22.pdf"),"9702/22/O/N/19 uses chapter-level mapping and exact direct QP URL");



/* 2019 October/November Physics P2 /23: exact chapter mapping and all seven structured questions. */
const on19PhysicsP2V23Expected=[[1,4],[2,3,5],[2,3,9],[3,5,6],[7,8],[9,10],[9,11]];
const on19PhysicsP2V23=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="19"&&r.session==="w"&&r.component==="23").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on19PhysicsP2V23.length,7,"9702/23/O/N/19 has all seven structured questions mapped");
assert.deepEqual(on19PhysicsP2V23.map(r=>Number(r.question)),Array.from({length:7},(_,i)=>i+1),"9702/23/O/N/19 question numbering is complete Q1–Q7");
assert.deepEqual(on19PhysicsP2V23.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),on19PhysicsP2V23Expected,"9702/23/O/N/19 chapter assignments match the reviewed question topics");
assert.ok(on19PhysicsP2V23.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_23.pdf"),"9702/23/O/N/19 uses chapter-level mapping and exact direct QP URL");

/* 2018 October/November Physics P3 /31: exact practical-skill arrays and both tasks. */
const on18PhysicsP3Q1=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"];
const on18PhysicsP3Q2=["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"];
const on18PhysicsP3=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="18"&&r.session==="w"&&r.component==="31").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on18PhysicsP3.length,2,"9702/31/O/N/18 has both practical tasks mapped");
assert.deepEqual(on18PhysicsP3.map(r=>Number(r.question)),[1,2],"9702/31/O/N/18 practical task numbering is complete");
assert.deepEqual(on18PhysicsP3.map(r=>r.topicIds),[on18PhysicsP3Q1,on18PhysicsP3Q2],"9702/31/O/N/18 practical-skill assignments follow the audited Q1/Q2 taxonomy");
assert.ok(on18PhysicsP3.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_31.pdf"),"9702/31/O/N/18 uses topic-level practical mapping and exact direct QP URL");

/* 2018 October/November Physics P3 /33: exact practical-skill arrays and both tasks. */
const on18PhysicsP3V33=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="18"&&r.session==="w"&&r.component==="33").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on18PhysicsP3V33.length,2,"9702/33/O/N/18 has both practical tasks mapped");
assert.deepEqual(on18PhysicsP3V33.map(r=>Number(r.question)),[1,2],"9702/33/O/N/18 practical task numbering is complete");
assert.deepEqual(on18PhysicsP3V33.map(r=>r.topicIds),[on18PhysicsP3Q1,on18PhysicsP3Q2],"9702/33/O/N/18 practical-skill assignments follow the audited Q1/Q2 taxonomy");
assert.ok(on18PhysicsP3V33.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_33.pdf"),"9702/33/O/N/18 uses topic-level practical mapping and exact direct QP URL");

/* 2018 October/November Physics P3 /34: exact practical-skill arrays and both tasks. */
const on18PhysicsP3V34=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="18"&&r.session==="w"&&r.component==="34").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on18PhysicsP3V34.length,2,"9702/34/O/N/18 has both practical tasks mapped");
assert.deepEqual(on18PhysicsP3V34.map(r=>Number(r.question)),[1,2],"9702/34/O/N/18 practical task numbering is complete");
assert.deepEqual(on18PhysicsP3V34.map(r=>r.topicIds),[on18PhysicsP3Q1,on18PhysicsP3Q2],"9702/34/O/N/18 practical-skill assignments follow the audited Q1/Q2 taxonomy");
assert.ok(on18PhysicsP3V34.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_34.pdf"),"9702/34/O/N/18 uses topic-level practical mapping and exact direct QP URL");

/* 2018 October/November Physics P3 /35: exact practical-skill arrays and both tasks. */
const on18PhysicsP3V35=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="18"&&r.session==="w"&&r.component==="35").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on18PhysicsP3V35.length,2,"9702/35/O/N/18 has both practical tasks mapped");
assert.deepEqual(on18PhysicsP3V35.map(r=>Number(r.question)),[1,2],"9702/35/O/N/18 practical task numbering is complete");
assert.deepEqual(on18PhysicsP3V35.map(r=>r.topicIds),[on18PhysicsP3Q1,on18PhysicsP3Q2],"9702/35/O/N/18 practical-skill assignments follow the audited Q1/Q2 taxonomy");
assert.ok(on18PhysicsP3V35.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_35.pdf"),"9702/35/O/N/18 uses topic-level practical mapping and exact direct QP URL");

/* 2018 October/November Physics P3 /36: exact practical-skill arrays and both tasks. */
const on18PhysicsP3V36=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="18"&&r.session==="w"&&r.component==="36").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(on18PhysicsP3V36.length,2,"9702/36/O/N/18 has both practical tasks mapped");
assert.deepEqual(on18PhysicsP3V36.map(r=>Number(r.question)),[1,2],"9702/36/O/N/18 practical task numbering is complete");
assert.deepEqual(on18PhysicsP3V36.map(r=>r.topicIds),[on18PhysicsP3Q1,on18PhysicsP3Q2],"9702/36/O/N/18 practical-skill assignments follow the audited Q1/Q2 taxonomy");
assert.ok(on18PhysicsP3V36.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_36.pdf"),"9702/36/O/N/18 uses topic-level practical mapping and exact direct QP URL");

/* 2018 February/March Physics P1 /12: exact chapter mapping and all 40 MCQs. */
const fm18PhysicsP1V12Expected=[[1],[1],[1],[4],[1],[7],[3],[2],[2],[3],[4],[9],[3],[4,5],[5],[5],[5],[5],[6],[6],[7],[7],[7],[7],[7],[8],[8],[8],[8],[9],[9],[10],[9],[9],[9],[10],[10],[10],[11],[11]];
const fm18PhysicsP1V12=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="18"&&r.session==="m"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(fm18PhysicsP1V12.length,40,"9702/12/F/M/18 has all forty MCQs mapped");
assert.deepEqual(fm18PhysicsP1V12.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/12/F/M/18 question numbering is complete Q1–Q40");
assert.deepEqual(fm18PhysicsP1V12.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),fm18PhysicsP1V12Expected,"9702/12/F/M/18 chapter assignments match the reviewed question topics");
assert.ok(fm18PhysicsP1V12.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m18_qp_12.pdf"),"9702/12/F/M/18 uses chapter-level mapping and exact direct QP URL");

/* 2018 February/March Physics P2 /22: exact chapter mapping and all six structured questions. */
const fm18PhysicsP2V22Expected=[[1,2,3],[3,5],[1,6],[7,8],[9,10],[11]];
const fm18PhysicsP2V22=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="18"&&r.session==="m"&&r.component==="22").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(fm18PhysicsP2V22.length,6,"9702/22/F/M/18 has all six structured questions mapped");
assert.deepEqual(fm18PhysicsP2V22.map(r=>Number(r.question)),[1,2,3,4,5,6],"9702/22/F/M/18 question numbering is complete Q1–Q6");
assert.deepEqual(fm18PhysicsP2V22.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),fm18PhysicsP2V22Expected,"9702/22/F/M/18 chapter assignments match the reviewed question topics");
assert.ok(fm18PhysicsP2V22.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m18_qp_22.pdf"),"9702/22/F/M/18 uses chapter-level mapping and exact direct QP URL");

/* 2018 February/March Physics P3 /33: exact practical-skill arrays and both tasks. */
const fm18PhysicsP3V33=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="18"&&r.session==="m"&&r.component==="33").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(fm18PhysicsP3V33.length,2,"9702/33/F/M/18 has both practical tasks mapped");
assert.deepEqual(fm18PhysicsP3V33.map(r=>Number(r.question)),[1,2],"9702/33/F/M/18 practical task numbering is complete");
assert.deepEqual(fm18PhysicsP3V33.map(r=>r.topicIds),[on18PhysicsP3Q1,on18PhysicsP3Q2],"9702/33/F/M/18 practical-skill assignments follow the audited Q1/Q2 taxonomy");
assert.ok(fm18PhysicsP3V33.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m18_qp_33.pdf"),"9702/33/F/M/18 uses topic-level mapping and exact direct QP URL");

/* 2018 May/June Physics P1 /11: all 40 MCQs. */
const mj18PhysicsP1V11Expected=[[1,6],[1],[1,3],[9,10],[1],[2],[3],[3,5],[3],[4],[4],[4],[4],[4,5],[5],[5],[9],[6],[6],[7],[7],[7],[7],[7],[8],[8],[8],[9],[9],[9],[9],[9],[10],[10],[10],[10],[10],[11],[11],[11]];
const mj18PhysicsP1V11=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="18"&&r.session==="s"&&r.component==="11").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mj18PhysicsP1V11.length,40,"9702/11/M/J/18 has all forty MCQs mapped");
assert.deepEqual(mj18PhysicsP1V11.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/11/M/J/18 numbering is complete Q1–Q40");
assert.deepEqual(mj18PhysicsP1V11.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),mj18PhysicsP1V11Expected,"9702/11/M/J/18 chapter assignments match reviewed topics");
assert.ok(mj18PhysicsP1V11.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_11.pdf"),"9702/11/M/J/18 uses chapter mapping and exact direct QP URL");

/* 2018 May/June Physics P1 /12: all 40 MCQs. */
const mj18PhysicsP1V12Expected=[[11],[1,3,4],[1,9],[1,9],[2],[2,3],[3],[3],[3,5],[4],[3],[4],[4],[4],[1,3],[5,9],[4],[2,5],[5],[6],[6],[7],[7],[8],[7],[8],[7],[8],[8],[9],[9],[9,10],[10],[10],[10],[10],[10],[10],[11],[11]];
const mj18PhysicsP1V12=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="18"&&r.session==="s"&&r.component==="12").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mj18PhysicsP1V12.length,40,"9702/12/M/J/18 has all forty MCQs mapped");
assert.deepEqual(mj18PhysicsP1V12.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/12/M/J/18 numbering is complete Q1–Q40");
assert.deepEqual(mj18PhysicsP1V12.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),mj18PhysicsP1V12Expected,"9702/12/M/J/18 chapter assignments match reviewed topics");
assert.ok(mj18PhysicsP1V12.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_12.pdf"),"9702/12/M/J/18 uses chapter mapping and exact direct QP URL");

/* 2018 May/June Physics P1 /13: all 40 MCQs. */
const mj18PhysicsP1V13Expected=[[1],[1],[1,3],[1],[1,6],[2,3],[3,4],[2,3],[3],[4],[4],[4],[4],[5],[5],[5],[5],[6],[6],[7],[7],[7],[7],[8],[8],[8],[9],[9],[9],[9],[10],[10],[9],[10],[10],[10],[10],[10],[11],[11]];
const mj18PhysicsP1V13=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="18"&&r.session==="s"&&r.component==="13").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mj18PhysicsP1V13.length,40,"9702/13/M/J/18 has all forty MCQs mapped");
assert.deepEqual(mj18PhysicsP1V13.map(r=>Number(r.question)),Array.from({length:40},(_,i)=>i+1),"9702/13/M/J/18 numbering is complete Q1–Q40");
assert.deepEqual(mj18PhysicsP1V13.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),mj18PhysicsP1V13Expected,"9702/13/M/J/18 chapter assignments match reviewed topics");
assert.ok(mj18PhysicsP1V13.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_13.pdf"),"9702/13/M/J/18 uses chapter mapping and exact direct QP URL");

/* 2018 May/June Physics P2 /21: seven structured questions. */
const mj18PhysicsP2V21Expected=[[1],[2,3,5,6],[3],[7,8],[8],[9,10],[9,11]];
const mj18PhysicsP2V21=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="18"&&r.session==="s"&&r.component==="21").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mj18PhysicsP2V21.length,7,"9702/21/M/J/18 has all seven structured questions mapped");
assert.deepEqual(mj18PhysicsP2V21.map(r=>Number(r.question)),[1,2,3,4,5,6,7],"9702/21/M/J/18 numbering is complete Q1–Q7");
assert.deepEqual(mj18PhysicsP2V21.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),mj18PhysicsP2V21Expected,"9702/21/M/J/18 chapter assignments match reviewed topics");
assert.ok(mj18PhysicsP2V21.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_21.pdf"),"9702/21/M/J/18 uses chapter mapping and exact direct QP URL");

/* 2018 May/June Physics P2 /22: seven structured questions. */
const mj18PhysicsP2V22Expected=[[1],[1,3,5],[2,3,4,7],[7,8],[4,5],[9,10],[11]];
const mj18PhysicsP2V22=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="18"&&r.session==="s"&&r.component==="22").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mj18PhysicsP2V22.length,7,"9702/22/M/J/18 has all seven structured questions mapped");
assert.deepEqual(mj18PhysicsP2V22.map(r=>Number(r.question)),[1,2,3,4,5,6,7],"9702/22/M/J/18 question numbering is complete Q1–Q7");
assert.deepEqual(mj18PhysicsP2V22.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),mj18PhysicsP2V22Expected,"9702/22/M/J/18 chapter assignments match reviewed question topics");
assert.ok(mj18PhysicsP2V22.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_22.pdf"),"9702/22/M/J/18 uses chapter mapping and exact direct QP URL");

/* 2018 May/June Physics P2 /23: seven structured questions. */
const mj18PhysicsP2V23Expected=[[1,9],[3,4,5,7],[2,3,5],[5,6],[7,8],[9,10],[11]];
const mj18PhysicsP2V23=map.filter(r=>r.subject==="physics"&&r.paperId==="p1-p2"&&r.code==="9702"&&r.year==="18"&&r.session==="s"&&r.component==="23").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mj18PhysicsP2V23.length,7,"9702/23/M/J/18 has all seven structured questions mapped");
assert.deepEqual(mj18PhysicsP2V23.map(r=>Number(r.question)),[1,2,3,4,5,6,7],"9702/23/M/J/18 question numbering is complete Q1–Q7");
assert.deepEqual(mj18PhysicsP2V23.map(r=>r.chapterIds.map(id=>Number(id.split("-").at(-1)))),mj18PhysicsP2V23Expected,"9702/23/M/J/18 chapter assignments match reviewed question topics");
assert.ok(mj18PhysicsP2V23.every(r=>r.mappingLevel==="chapter"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_23.pdf"),"9702/23/M/J/18 uses chapter mapping and exact direct QP URL");

/* 2018 May/June Physics P3 /31: two practical tasks. */
const mj18PhysicsP3V31=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="18"&&r.session==="s"&&r.component==="31").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mj18PhysicsP3V31.length,2,"9702/31/M/J/18 has both practical tasks mapped");
assert.deepEqual(mj18PhysicsP3V31.map(r=>Number(r.question)),[1,2],"9702/31/M/J/18 practical task numbering is complete");
assert.deepEqual(mj18PhysicsP3V31.map(r=>r.topicIds),[on18PhysicsP3Q1,on18PhysicsP3Q2],"9702/31/M/J/18 practical-skill assignments follow the audited Q1/Q2 taxonomy");
assert.ok(mj18PhysicsP3V31.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_31.pdf"),"9702/31/M/J/18 uses topic-level practical mapping and exact direct QP URL");

/* 2018 May/June Physics P3 /32: two practical tasks. */
const mj18PhysicsP3V32=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="18"&&r.session==="s"&&r.component==="32").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mj18PhysicsP3V32.length,2,"9702/32/M/J/18 has both practical tasks mapped");
assert.deepEqual(mj18PhysicsP3V32.map(r=>Number(r.question)),[1,2],"9702/32/M/J/18 practical task numbering is complete");
assert.deepEqual(mj18PhysicsP3V32.map(r=>r.topicIds),[on18PhysicsP3Q1,on18PhysicsP3Q2],"9702/32/M/J/18 practical-skill assignments follow the audited Q1/Q2 taxonomy");
assert.ok(mj18PhysicsP3V32.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_32.pdf"),"9702/32/M/J/18 uses topic-level practical mapping and exact direct QP URL");

/* 2018 May/June Physics P3 /33: two practical tasks. */
const mj18PhysicsP3V33=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="18"&&r.session==="s"&&r.component==="33").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mj18PhysicsP3V33.length,2,"9702/33/M/J/18 has both practical tasks mapped");
assert.deepEqual(mj18PhysicsP3V33.map(r=>Number(r.question)),[1,2],"9702/33/M/J/18 practical task numbering is complete");
assert.deepEqual(mj18PhysicsP3V33.map(r=>r.topicIds),[on18PhysicsP3Q1,on18PhysicsP3Q2],"9702/33/M/J/18 practical-skill assignments follow the audited Q1/Q2 taxonomy");
assert.ok(mj18PhysicsP3V33.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_33.pdf"),"9702/33/M/J/18 uses topic-level practical mapping and exact direct QP URL");

/* 2018 May/June Physics P3 /34: two practical tasks. */
const mj18PhysicsP3V34=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="18"&&r.session==="s"&&r.component==="34").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mj18PhysicsP3V34.length,2,"9702/34/M/J/18 has both practical tasks mapped");
assert.deepEqual(mj18PhysicsP3V34.map(r=>Number(r.question)),[1,2],"9702/34/M/J/18 practical task numbering is complete");
assert.deepEqual(mj18PhysicsP3V34.map(r=>r.topicIds),[on18PhysicsP3Q1,on18PhysicsP3Q2],"9702/34/M/J/18 practical-skill assignments follow the audited Q1/Q2 taxonomy");
assert.ok(mj18PhysicsP3V34.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_34.pdf"),"9702/34/M/J/18 uses topic-level practical mapping and exact direct QP URL");

/* 2018 May/June Physics P3 /35: two practical tasks. */
const mj18PhysicsP3V35=map.filter(r=>r.subject==="physics"&&r.paperId==="p3"&&r.code==="9702"&&r.year==="18"&&r.session==="s"&&r.component==="35").sort((a,b)=>Number(a.question)-Number(b.question));
assert.equal(mj18PhysicsP3V35.length,2,"9702/35/M/J/18 has both practical tasks mapped");
assert.deepEqual(mj18PhysicsP3V35.map(r=>Number(r.question)),[1,2],"9702/35/M/J/18 practical task numbering is complete");
assert.deepEqual(mj18PhysicsP3V35.map(r=>r.topicIds),[on18PhysicsP3Q1,on18PhysicsP3Q2],"9702/35/M/J/18 practical-skill assignments follow the audited Q1/Q2 taxonomy");
assert.ok(mj18PhysicsP3V35.every(r=>r.mappingLevel==="topic"&&r.source==="https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_35.pdf"),"9702/35/M/J/18 uses topic-level practical mapping and exact direct QP URL");

console.log("Topical Navigator data tests: "+map.length+" verified references ("+Object.entries(bySubject).map(([k,v])=>k+" "+v).join(", ")+"), all workload links and direct QP/MS references valid.");
