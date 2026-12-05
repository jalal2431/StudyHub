(function(root){
"use strict";
var data={
 version:1,
 subjects:{
  maths:{
   code:"9709",name:"Mathematics",syllabus:"2026–2027",
   source:"https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf",
   papers:[
    {id:"p1",label:"Paper 1 · Pure Mathematics 1",minutes:110},
    {id:"p4",label:"Paper 4 · Mechanics",minutes:75}
   ]
  },
  physics:{
   code:"9702",name:"Physics",syllabus:"2025–2027",
   source:"https://www.cambridgeinternational.org/Images/664565-2025-2027-syllabus.pdf",
   papers:[
    {id:"p1",label:"Paper 1 · Multiple Choice",minutes:75},
    {id:"p2",label:"Paper 2 · AS Structured Questions",minutes:75},
    {id:"p3",label:"Paper 3 · Advanced Practical Skills",minutes:120}
   ]
  },
  cs:{
   code:"9618",name:"Computer Science",syllabus:"2027–2029",
   source:"https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf",
   papers:[
    {id:"p1",label:"Paper 1 · Theory Fundamentals",minutes:90},
    {id:"p2",label:"Paper 2 · Fundamental Problem-solving and Programming Skills",minutes:120}
   ]
  }
 }
};
root.StudyHubTimerPresets=data;
if(typeof module!=="undefined"&&module.exports)module.exports=data;
})(typeof globalThis!=="undefined"?globalThis:this);
