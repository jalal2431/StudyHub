(function(root){
"use strict";
function clean(v){
 v=v&&typeof v==="object"?v:{};
 var p={},m=Array.isArray(v.mistakes)?v.mistakes:[],d=Array.isArray(v.deletedMistakes)?v.deletedMistakes:[];
 Object.keys(v.progress||{}).forEach(function(id){
  if(!/^[a-z0-9.-]{3,80}$/i.test(id))return;
  var x=v.progress[id]||{},u=x._updatedAt||{};
  p[id]={coverage:!!x.coverage,revision:!!x.revision,topical1:!!x.topical1,topical2:!!x.topical2,_updatedAt:{
   coverage:Number(u.coverage)||0,revision:Number(u.revision)||0,topical1:Number(u.topical1)||0,topical2:Number(u.topical2)||0
  }};
 });
 var seen=new Set();
 m=m.filter(function(x){return x&&typeof x.id==="string"&&x.id.length<=100&&typeof x.topicId==="string"&&["silly","real"].includes(x.category)&&["new","reviewed","retested"].includes(x.status);}).map(function(x){
  return {id:x.id,topicId:x.topicId,category:x.category,questionRef:String(x.questionRef||"").slice(0,200),issue:String(x.issue||"").slice(0,3000),correction:String(x.correction||"").slice(0,5000),status:x.status,createdAt:Number(x.createdAt)||0,updatedAt:Number(x.updatedAt)||0};
 }).filter(function(x){if(seen.has(x.id))return false;seen.add(x.id);return true;});
 var ds=new Map();
 d.filter(function(x){return x&&typeof x.id==="string"&&Number(x.deletedAt)>0;}).forEach(function(x){ds.set(x.id,Math.max(ds.get(x.id)||0,Number(x.deletedAt)));});
 return {version:1,progress:p,mistakes:m,deletedMistakes:Array.from(ds,function(x){return {id:x[0],deletedAt:x[1]};})};
}
function empty(v){var s=clean(v);return !Object.keys(s.progress).length&&!s.mistakes.length&&!s.deletedMistakes.length;}
function merge(a,b){
 a=clean(a);b=clean(b);
 var out={version:1,progress:{},mistakes:[],deletedMistakes:[]};
 var ids=new Set(Object.keys(a.progress).concat(Object.keys(b.progress)));
 ids.forEach(function(id){
  var x=a.progress[id]||{},y=b.progress[id]||{},z={_updatedAt:{}};
  ["coverage","revision","topical1","topical2"].forEach(function(k){
   var tx=Number(x._updatedAt&&x._updatedAt[k])||0,ty=Number(y._updatedAt&&y._updatedAt[k])||0;
   if(tx>ty){z[k]=!!x[k];z._updatedAt[k]=tx;}
   else if(ty>tx){z[k]=!!y[k];z._updatedAt[k]=ty;}
   else{z[k]=!!(x[k]||y[k]);z._updatedAt[k]=tx;}
  });
  out.progress[id]=z;
 });
 var mistakes=new Map();
 a.mistakes.concat(b.mistakes).forEach(function(m){
  var old=mistakes.get(m.id);
  if(!old||m.updatedAt>old.updatedAt)mistakes.set(m.id,m);
  else if(m.updatedAt===old.updatedAt&&m.status==="retested"&&old.status!=="retested")mistakes.set(m.id,m);
 });
 var tomb=new Map();
 a.deletedMistakes.concat(b.deletedMistakes).forEach(function(x){tomb.set(x.id,Math.max(tomb.get(x.id)||0,x.deletedAt));});
 out.deletedMistakes=Array.from(tomb,function(x){return {id:x[0],deletedAt:x[1]};});
 mistakes.forEach(function(m,id){if(!tomb.has(id)||tomb.get(id)<m.updatedAt)out.mistakes.push(m);});
 return clean(out);
}
var api={clean:clean,empty:empty,merge:merge};
root.StudyHubWorkloadCore=api;
if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
