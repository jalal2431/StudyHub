"use strict";
const assert=require("node:assert/strict");
const Core=require("./workload-sync-core.js");
const topic="9709-p1-1.1";
const base={version:1,progress:{},mistakes:[],deletedMistakes:[]};
function progress(value,stamp){return {coverage:value,revision:false,topical1:false,topical2:false,_updatedAt:{coverage:stamp,revision:0,topical1:0,topical2:0}};}
function mistake(id,status,updatedAt){return {id,topicId:topic,category:"real",questionRef:"Q2",issue:"Wrong method",correction:"Use the correct method",status,createdAt:100,updatedAt};}
{
 const a={...base,progress:{[topic]:progress(true,100)}};
 const b={...base,progress:{[topic]:progress(false,200)}};
 assert.equal(Core.merge(a,b).progress[topic].coverage,false,"newer uncheck must override older checked state");
 assert.equal(Core.merge(b,a).progress[topic].coverage,false,"merge order must not change timestamp winner");
}
{
 const a={...base,progress:{[topic]:progress(true,0)}};
 const b={...base,progress:{[topic]:progress(false,0)}};
 assert.equal(Core.merge(a,b).progress[topic].coverage,true,"legacy equal-timestamp progress should preserve a completed check");
}
{
 const a={...base,mistakes:[mistake("mistake-001","new",100)]};
 const b={...base,mistakes:[mistake("mistake-001","reviewed",200)]};
 assert.equal(Core.merge(a,b).mistakes[0].status,"reviewed","newer mistake status should win");
}
{
 const a={...base,mistakes:[mistake("mistake-002","reviewed",100)]};
 const b={...base,deletedMistakes:[{id:"mistake-002",deletedAt:150}]};
 assert.equal(Core.merge(a,b).mistakes.length,0,"newer tombstone should prevent deleted mistake resurrection");
}
{
 const a={...base,mistakes:[mistake("mistake-003","new",200)]};
 const b={...base,deletedMistakes:[{id:"mistake-003",deletedAt:150}]};
 assert.equal(Core.merge(a,b).mistakes.length,1,"newer recreated/updated mistake should survive an older tombstone");
}
{
 const a={...base,mistakes:[mistake("mistake-004","new",100)]};
 const b={...base,mistakes:[mistake("mistake-005","new",100)]};
 const merged=Core.merge(a,b);
 assert.deepEqual(merged.mistakes.map(x=>x.id).sort(),["mistake-004","mistake-005"],"different device mistakes must both survive merge");
}
{
 const raw={version:1,progress:{[topic]:{coverage:true}},mistakes:[mistake("m","new",100),mistake("m","reviewed",200)]};
 const normalized=Core.clean(raw);
 assert.equal(normalized.mistakes.length,1,"duplicate mistake ids must be removed");
 assert.ok(normalized.progress[topic]._updatedAt,"progress timestamps must be normalized");
}
assert.equal(Core.empty(base),true,"empty snapshot detection");
console.log("Workload sync merge tests: 8 scenarios passed.");
