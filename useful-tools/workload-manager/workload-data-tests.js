"use strict";
// Covers the current 85-topic AS syllabus catalogue.
const assert=require("node:assert/strict");
const data=require("./workload-data.js");
const expected={maths:13,physics:42,cs:30};
const seen=new Set();
let total=0;
for(const [key,count] of Object.entries(expected)){
  const subject=data.subjects[key];
  assert.ok(subject,"missing subject "+key);
  assert.ok(/^https:\/\//.test(subject.source),"missing official syllabus source for "+key);
  assert.ok(Array.isArray(subject.papers)&&subject.papers.length>0,"missing papers for "+key);
  const paperIds=new Set();
  let subjectCount=0;
  subject.papers.forEach(paper=>{
    assert.ok(!paperIds.has(paper.id),"duplicate paper id "+key+"/"+paper.id);
    paperIds.add(paper.id);
    assert.ok(Array.isArray(paper.chapters)&&paper.chapters.length>0,"paper without chapters "+paper.id);
    paper.chapters.forEach(chapter=>{
      assert.ok(Array.isArray(chapter.topics)&&chapter.topics.length>0,"chapter without topics "+chapter.id);
      chapter.topics.forEach(topic=>{
        assert.ok(topic.id&&topic.code&&topic.title,"incomplete topic in "+chapter.id);
        assert.ok(!seen.has(topic.id),"duplicate topic id "+topic.id);
        seen.add(topic.id);
        subjectCount++;total++;
      });
    });
  });
  assert.equal(subjectCount,count,"unexpected topic count for "+key);
}
assert.equal(total,85,"unexpected total topic count");
assert.deepEqual(
  data.subjects.maths.papers.map(p=>p.id),
  ["p1","p4"],
  "Maths AS route should include P1 and Mechanics"
);
assert.equal(data.subjects.physics.papers[0].id,"p1-p2","Physics theory topics must be shared across P1 and P2");
assert.equal(data.subjects.physics.papers[1].id,"p3","Physics AS practical paper is missing");
assert.deepEqual(data.subjects.cs.papers.map(p=>p.id),["p1","p2"],"Computer Science AS must cover Papers 1 and 2");
assert.equal(data.subjects.cs.papers[0].chapters.length,8,"CS Paper 1 must cover sections 1–8");
assert.equal(data.subjects.cs.papers[1].chapters.length,4,"CS Paper 2 must cover sections 9–12");
console.log("Workload syllabus data: 85 topics across Mathematics, Physics and Computer Science — all structural checks passed.");
