(function(root){
"use strict";
var data={
defaultSeriesId:"2026-june",
subjects:{
maths:{code:"9709",name:"Mathematics",components:{
"11":{name:"Pure Mathematics 1 · component 11",rawMax:75,factor:1},"12":{name:"Pure Mathematics 1 · component 12",rawMax:75,factor:1},"13":{name:"Pure Mathematics 1 · component 13",rawMax:75,factor:1},"15":{name:"Pure Mathematics 1 · component 15",rawMax:75,factor:1},
"21":{name:"Pure Mathematics 2 · component 21",rawMax:50,factor:1},"22":{name:"Pure Mathematics 2 · component 22",rawMax:50,factor:1},"23":{name:"Pure Mathematics 2 · component 23",rawMax:50,factor:1},"25":{name:"Pure Mathematics 2 · component 25",rawMax:50,factor:1},
"41":{name:"Mechanics 1 · component 41",rawMax:50,factor:1},"42":{name:"Mechanics 1 · component 42",rawMax:50,factor:1},"43":{name:"Mechanics 1 · component 43",rawMax:50,factor:1},"45":{name:"Mechanics 1 · component 45",rawMax:50,factor:1},
"51":{name:"Probability & Statistics 1 · component 51",rawMax:50,factor:1},"52":{name:"Probability & Statistics 1 · component 52",rawMax:50,factor:1},"53":{name:"Probability & Statistics 1 · component 53",rawMax:50,factor:1},"55":{name:"Probability & Statistics 1 · component 55",rawMax:50,factor:1}}},
physics:{code:"9702",name:"Physics",components:{
"11":{name:"Multiple Choice · component 11",rawMax:40,factor:1},"12":{name:"Multiple Choice · component 12",rawMax:40,factor:1},"13":{name:"Multiple Choice · component 13",rawMax:40,factor:1},"14":{name:"Multiple Choice · component 14",rawMax:40,factor:1},
"21":{name:"AS Structured · component 21",rawMax:60,factor:1},"22":{name:"AS Structured · component 22",rawMax:60,factor:1},"23":{name:"AS Structured · component 23",rawMax:60,factor:1},"24":{name:"AS Structured · component 24",rawMax:60,factor:1},
"31":{name:"Practical · component 31",rawMax:40,factor:.75},"32":{name:"Practical · component 32",rawMax:40,factor:.75},"33":{name:"Practical · component 33",rawMax:40,factor:.75},"34":{name:"Practical · component 34",rawMax:40,factor:.75},"35":{name:"Practical · component 35",rawMax:40,factor:.75},"36":{name:"Practical · component 36",rawMax:40,factor:.75},"37":{name:"Practical · component 37",rawMax:40,factor:.75},"38":{name:"Practical · component 38",rawMax:40,factor:.75}}},
cs:{code:"9618",name:"Computer Science",components:{
"11":{name:"Paper 1 · component 11",rawMax:75,factor:1},"12":{name:"Paper 1 · component 12",rawMax:75,factor:1},"13":{name:"Paper 1 · component 13",rawMax:75,factor:1},
"21":{name:"Paper 2 · component 21",rawMax:75,factor:1},"22":{name:"Paper 2 · component 22",rawMax:75,factor:1},"23":{name:"Paper 2 · component 23",rawMax:75,factor:1}}}
},
series:[
{id:"2026-june",label:"June 2026",sources:{
maths:"https://www.cambridgeinternational.org/Images/761530-mathematics-9709-june-2026-grade-threshold-table.pdf",
physics:"https://www.cambridgeinternational.org/Images/761526-physics-9702-june-2026-grade-threshold-table.pdf",
cs:"https://www.cambridgeinternational.org/Images/761508-computer-science-9618-june-2026-grade-threshold-table.pdf"},
subjects:{
maths:{maxWeightedMark:125,routes:[
{id:"9709-11-21",label:"Pure 1 (11) + Pure 2 (21)",components:["11","21"],thresholds:{a:99,b:83,c:65,d:47,e:30}},
{id:"9709-11-41",label:"Pure 1 (11) + Mechanics 1 (41)",components:["11","41"],thresholds:{a:102,b:84,c:66,d:48,e:30}},
{id:"9709-11-51",label:"Pure 1 (11) + Statistics 1 (51)",components:["11","51"],thresholds:{a:98,b:79,c:62,d:45,e:28}},
{id:"9709-12-22",label:"Pure 1 (12) + Pure 2 (22)",components:["12","22"],thresholds:{a:101,b:87,c:67,d:47,e:27}},
{id:"9709-12-42",label:"Pure 1 (12) + Mechanics 1 (42)",components:["12","42"],thresholds:{a:99,b:80,c:60,d:40,e:20}},
{id:"9709-12-52",label:"Pure 1 (12) + Statistics 1 (52)",components:["12","52"],thresholds:{a:102,b:86,c:65,d:44,e:23}},
{id:"9709-13-23",label:"Pure 1 (13) + Pure 2 (23)",components:["13","23"],thresholds:{a:101,b:88,c:68,d:49,e:30}},
{id:"9709-13-43",label:"Pure 1 (13) + Mechanics 1 (43)",components:["13","43"],thresholds:{a:100,b:85,c:66,d:47,e:29}},
{id:"9709-13-53",label:"Pure 1 (13) + Statistics 1 (53)",components:["13","53"],thresholds:{a:107,b:94,c:72,d:50,e:29}},
{id:"9709-15-25",label:"Pure 1 (15) + Pure 2 (25)",components:["15","25"],thresholds:{a:100,b:87,c:68,d:49,e:31}},
{id:"9709-15-45",label:"Pure 1 (15) + Mechanics 1 (45)",components:["15","45"],thresholds:{a:102,b:86,c:67,d:49,e:31}},
{id:"9709-15-55",label:"Pure 1 (15) + Statistics 1 (55)",components:["15","55"],thresholds:{a:105,b:92,c:70,d:48,e:27}}]},
physics:{maxWeightedMark:130,routes:[
{id:"9702-11-21-31",label:"MCQ 11 + Structured 21 + Practical 31",components:["11","21","31"],thresholds:{a:97,b:86,c:75,d:64,e:53}},
{id:"9702-11-21-32",label:"MCQ 11 + Structured 21 + Practical 32",components:["11","21","32"],thresholds:{a:96,b:86,c:75,d:64,e:53}},
{id:"9702-12-22-33",label:"MCQ 12 + Structured 22 + Practical 33",components:["12","22","33"],thresholds:{a:95,b:83,c:71,d:59,e:47}},
{id:"9702-12-22-34",label:"MCQ 12 + Structured 22 + Practical 34",components:["12","22","34"],thresholds:{a:94,b:82,c:70,d:58,e:47}},
{id:"9702-13-23-35",label:"MCQ 13 + Structured 23 + Practical 35",components:["13","23","35"],thresholds:{a:94,b:82,c:70,d:59,e:48}},
{id:"9702-14-24-37",label:"MCQ 14 + Structured 24 + Practical 37",components:["14","24","37"],thresholds:{a:104,b:93,c:80,d:67,e:55}},
{id:"9702-14-24-38",label:"MCQ 14 + Structured 24 + Practical 38",components:["14","24","38"],thresholds:{a:103,b:92,c:79,d:67,e:55}}]},
cs:{maxWeightedMark:150,routes:[
{id:"9618-11-21",label:"Paper 1 (11) + Paper 2 (21)",components:["11","21"],thresholds:{a:99,b:85,c:70,d:56,e:42}},
{id:"9618-12-22",label:"Paper 1 (12) + Paper 2 (22)",components:["12","22"],thresholds:{a:99,b:85,c:70,d:56,e:42}},
{id:"9618-13-23",label:"Paper 1 (13) + Paper 2 (23)",components:["13","23"],thresholds:{a:109,b:95,c:81,d:68,e:55}}]}}
},
{id:"2026-march",label:"March 2026",sources:{
maths:"https://www.cambridgeinternational.org/Images/758531-mathematics-9709-march-2026-grade-threshold-table.pdf",
physics:"https://www.cambridgeinternational.org/Images/758533-physics-9702-march-2026-grade-threshold-table.pdf"},
subjects:{
maths:{maxWeightedMark:125,routes:[
{id:"9709-12-22",label:"Pure 1 (12) + Pure 2 (22)",components:["12","22"],thresholds:{a:105,b:94,c:76,d:58,e:41}},
{id:"9709-12-42",label:"Pure 1 (12) + Mechanics 1 (42)",components:["12","42"],thresholds:{a:111,b:100,c:83,d:66,e:49}},
{id:"9709-12-52",label:"Pure 1 (12) + Statistics 1 (52)",components:["12","52"],thresholds:{a:111,b:101,c:83,d:65,e:48}}]},
physics:{maxWeightedMark:130,routes:[
{id:"9702-12-22-33",label:"MCQ 12 + Structured 22 + Practical 33",components:["12","22","33"],thresholds:{a:102,b:92,c:79,d:67,e:55}}]}}
},
{id:"2025-november",label:"November 2025",sources:{
maths:"https://www.cambridgeinternational.org/Images/749725-mathematics-9709-november-2025-grade-threshold-table.pdf",
physics:"https://www.cambridgeinternational.org/Images/749728-physics-9702-november-2025-grade-threshold-table.pdf",
cs:"https://www.cambridgeinternational.org/Images/749702-computer-science-9618-november-2025-grade-threshold-table.pdf"},
subjects:{
maths:{maxWeightedMark:125,routes:[
{id:"9709-11-21",label:"Pure 1 (11) + Pure 2 (21)",components:["11","21"],thresholds:{a:102,b:88,c:68,d:48,e:29}},
{id:"9709-11-41",label:"Pure 1 (11) + Mechanics 1 (41)",components:["11","41"],thresholds:{a:98,b:83,c:64,d:46,e:28}},
{id:"9709-11-51",label:"Pure 1 (11) + Statistics 1 (51)",components:["11","51"],thresholds:{a:101,b:88,c:69,d:50,e:31}},
{id:"9709-12-22",label:"Pure 1 (12) + Pure 2 (22)",components:["12","22"],thresholds:{a:102,b:88,c:68,d:48,e:29}},
{id:"9709-12-42",label:"Pure 1 (12) + Mechanics 1 (42)",components:["12","42"],thresholds:{a:95,b:80,c:62,d:44,e:27}},
{id:"9709-12-52",label:"Pure 1 (12) + Statistics 1 (52)",components:["12","52"],thresholds:{a:98,b:84,c:64,d:45,e:26}},
{id:"9709-13-23",label:"Pure 1 (13) + Pure 2 (23)",components:["13","23"],thresholds:{a:103,b:91,c:71,d:51,e:32}},
{id:"9709-13-43",label:"Pure 1 (13) + Mechanics 1 (43)",components:["13","43"],thresholds:{a:97,b:82,c:65,d:48,e:31}},
{id:"9709-13-53",label:"Pure 1 (13) + Statistics 1 (53)",components:["13","53"],thresholds:{a:106,b:94,c:74,d:55,e:36}},
{id:"9709-15-25",label:"Pure 1 (15) + Pure 2 (25)",components:["15","25"],thresholds:{a:105,b:92,c:71,d:51,e:31}},
{id:"9709-15-45",label:"Pure 1 (15) + Mechanics 1 (45)",components:["15","45"],thresholds:{a:101,b:86,c:67,d:48,e:29}},
{id:"9709-15-55",label:"Pure 1 (15) + Statistics 1 (55)",components:["15","55"],thresholds:{a:106,b:94,c:75,d:56,e:37}}]},
physics:{maxWeightedMark:130,routes:[
{id:"9702-11-21-31",label:"MCQ 11 + Structured 21 + Practical 31",components:["11","21","31"],thresholds:{a:97,b:85,c:73,d:61,e:49}},
{id:"9702-12-22-33",label:"MCQ 12 + Structured 22 + Practical 33",components:["12","22","33"],thresholds:{a:98,b:86,c:73,d:60,e:47}},
{id:"9702-12-22-34",label:"MCQ 12 + Structured 22 + Practical 34",components:["12","22","34"],thresholds:{a:98,b:86,c:73,d:61,e:49}},
{id:"9702-13-23-35",label:"MCQ 13 + Structured 23 + Practical 35",components:["13","23","35"],thresholds:{a:96,b:83,c:71,d:59,e:47}},
{id:"9702-13-23-36",label:"MCQ 13 + Structured 23 + Practical 36",components:["13","23","36"],thresholds:{a:96,b:83,c:71,d:59,e:47}},
{id:"9702-14-24-37",label:"MCQ 14 + Structured 24 + Practical 37",components:["14","24","37"],thresholds:{a:100,b:87,c:74,d:62,e:50}},
{id:"9702-14-24-38",label:"MCQ 14 + Structured 24 + Practical 38",components:["14","24","38"],thresholds:{a:100,b:87,c:74,d:62,e:50}}]},
cs:{maxWeightedMark:150,routes:[
{id:"9618-11-21",label:"Paper 1 (11) + Paper 2 (21)",components:["11","21"],thresholds:{a:95,b:78,c:62,d:47,e:32}},
{id:"9618-12-22",label:"Paper 1 (12) + Paper 2 (22)",components:["12","22"],thresholds:{a:95,b:78,c:64,d:50,e:37}},
{id:"9618-13-23",label:"Paper 1 (13) + Paper 2 (23)",components:["13","23"],thresholds:{a:95,b:78,c:64,d:50,e:37}}]}}
}
],
sources:{
weightings:"https://www.cambridgeinternational.org/images/206341-syllabus-component-weighting-factors.pdf",
conversionGuide:"https://www.cambridgeinternational.org/Images/206374-guide-to-converting-component-marks-into-syllabus-grades.pdf",
thresholdsIndex:"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-advanced/cambridge-international-as-and-a-levels/grade-threshold-tables/"
}
};
root.STUDYHUB_GRADE_DATA=data;
if(typeof module!=="undefined"&&module.exports)module.exports=data;
})(typeof globalThis!=="undefined"?globalThis:this);
