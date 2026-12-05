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
{id:"9709-15-55",label:"Pure 1 (15) + Statistics 1 (55)",components:["15","55"],thresholds:{a:105,b:92,c:70,d:48,e:27}},
{id:"9709-50",label:"Component 50 · standalone AS option",components:["50"],maxWeightedMark:75,thresholds:{a:63,b:54,c:43,d:33,e:23}},
{id:"9709-58",label:"Component 58 · standalone AS option",components:["58"],maxWeightedMark:75,thresholds:{a:63,b:54,c:43,d:33,e:23}},
{id:"9709-59",label:"Component 59 · standalone AS option",components:["59"],maxWeightedMark:75,thresholds:{a:63,b:54,c:43,d:33,e:23}}]},
physics:{maxWeightedMark:130,routes:[
{id:"9702-11-21-31",label:"MCQ 11 + Structured 21 + Practical 31",components:["11","21","31"],thresholds:{a:97,b:86,c:75,d:64,e:53}},
{id:"9702-11-21-32",label:"MCQ 11 + Structured 21 + Practical 32",components:["11","21","32"],thresholds:{a:96,b:86,c:75,d:64,e:53}},
{id:"9702-12-22-33",label:"MCQ 12 + Structured 22 + Practical 33",components:["12","22","33"],thresholds:{a:95,b:83,c:71,d:59,e:47}},
{id:"9702-12-22-34",label:"MCQ 12 + Structured 22 + Practical 34",components:["12","22","34"],thresholds:{a:94,b:82,c:70,d:58,e:47}},
{id:"9702-13-23-35",label:"MCQ 13 + Structured 23 + Practical 35",components:["13","23","35"],thresholds:{a:94,b:82,c:70,d:59,e:48}},
{id:"9702-14-24-37",label:"MCQ 14 + Structured 24 + Practical 37",components:["14","24","37"],thresholds:{a:104,b:93,c:80,d:67,e:55}},
{id:"9702-14-24-38",label:"MCQ 14 + Structured 24 + Practical 38",components:["14","24","38"],thresholds:{a:103,b:92,c:79,d:67,e:55}},
{id:"9702-50",label:"Component 50 · standalone AS option",components:["50"],maxWeightedMark:75,thresholds:{a:59,b:54,c:45,d:36,e:27}}]},
cs:{maxWeightedMark:150,routes:[
{id:"9618-11-21",label:"Paper 1 (11) + Paper 2 (21)",components:["11","21"],thresholds:{a:99,b:85,c:70,d:56,e:42}},
{id:"9618-12-22",label:"Paper 1 (12) + Paper 2 (22)",components:["12","22"],thresholds:{a:99,b:85,c:70,d:56,e:42}},
{id:"9618-13-23",label:"Paper 1 (13) + Paper 2 (23)",components:["13","23"],thresholds:{a:109,b:95,c:81,d:68,e:55}},
{id:"9618-50",label:"Component 50 · standalone AS option",components:["50"],maxWeightedMark:75,thresholds:{a:61,b:54,c:45,d:36,e:27}}]}}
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

/* June 2026 full A Level option combinations. Thresholds are from Cambridge's published A Level tables. */
(function(){
var june=data.series.find(function(s){return s.id==="2026-june";});
var fullGrades=["A*","A","B","C","D","E"];
function add(subject,code,name,rawMax,factor){
 data.subjects[subject].components[code]={name:name,rawMax:rawMax,factor:factor==null?1:factor};
}
function route(id,label,components,thresholds,assessment){
 return {id:id,label:label,components:components,thresholds:thresholds,grades:fullGrades.slice(),level:"a",assessment:assessment};
}
[
["maths","50","Component 50",75,1],["maths","58","Component 58",75,1],
["maths","31","Pure Mathematics 3 · component 31",75,1],["maths","32","Pure Mathematics 3 · component 32",75,1],
["maths","33","Pure Mathematics 3 · component 33",75,1],["maths","35","Pure Mathematics 3 · component 35",75,1],
["maths","59","Component 59",75,1],["maths","60","Component 60",75,1],["maths","61","Statistics option · component 61",50,1],
["maths","62","Statistics option · component 62",50,1],["maths","63","Statistics option · component 63",50,1],["maths","65","Statistics option · component 65",50,1],
["maths","69","Further option · component 69",75,1],
["maths","68","Further option · component 68",75,1],["maths","80","Further option · component 80",100,.75],["maths","81","Further option · component 81",100,.75],
["maths","75","Further option · component 75",125,1],["maths","78","Further option · component 78",125,1],
["maths","82","Further option · component 82",125,1],["maths","83","Further option · component 83",125,1],
["maths","84","Further option · component 84",125,1],["maths","85","Further option · component 85",125,1],
["maths","86","Further option · component 86",125,1],["maths","87","Further option · component 87",125,1],
["maths","88","Further option · component 88",125,1],["maths","89","Further option · component 89",125,1],
["maths","92","Further option · component 92",125,1],["maths","93","Further option · component 93",125,1],
["maths","94","Further option · component 94",125,1],["maths","95","Further option · component 95",125,1],
["maths","96","Further option · component 96",125,1],["maths","97","Further option · component 97",125,1],
["maths","98","Further option · component 98",125,1],["maths","99","Further option · component 99",125,1]
].forEach(function(x){add.apply(null,x);});
[
route("a-9709-ax","Linear · option AX · 11 + 31 + 41 + 51",["11","31","41","51"],{"A*":223,A:197,B:163,C:128,D:94,E:60},"linear"),
route("a-9709-cx","Linear · option CX · 11 + 31 + 51 + 61",["11","31","51","61"],{"A*":222,A:194,B:163,C:129,D:95,E:62},"linear"),
route("a-9709-ay","Linear · option AY · 12 + 32 + 42 + 52",["12","32","42","52"],{"A*":222,A:194,B:161,C:124,D:88,E:52},"linear"),
route("a-9709-cy","Linear · option CY · 12 + 32 + 52 + 62",["12","32","52","62"],{"A*":223,A:196,B:166,C:131,D:96,E:61},"linear"),
route("a-9709-az","Linear · option AZ · 13 + 33 + 43 + 53",["13","33","43","53"],{"A*":231,A:212,B:186,C:149,D:113,E:77},"linear"),
route("a-9709-cz","Linear · option CZ · 13 + 33 + 53 + 63",["13","33","53","63"],{"A*":234,A:218,B:194,C:155,D:116,E:77},"linear"),
route("a-9709-ac","Linear · option AC · 15 + 35 + 45 + 55",["15","35","45","55"],{"A*":226,A:202,B:175,C:136,D:98,E:60},"linear"),
route("a-9709-cc","Linear · option CC · 15 + 35 + 55 + 65",["15","35","55","65"],{"A*":227,A:204,B:178,C:138,D:98,E:58},"linear"),
route("a-9709-59-60","Linear · components 59 + 60",["59","60"],{"A*":136,A:126,B:108,C:87,D:66,E:46},"linear"),
route("a-9709-59-69","Linear · components 59 + 69",["59","69"],{"A*":136,A:126,B:108,C:87,D:66,E:46},"linear"),
route("a-9709-stg-31-41-87","Staged · 31 + 41 + 87",["31","41","87"],{"A*":224,A:199,B:169,C:133,D:97,E:61},"staged"),
route("a-9709-stg-31-41-97","Staged · 31 + 41 + 97",["31","41","97"],{"A*":225,A:200,B:172,C:135,D:99,E:63},"staged"),
route("a-9709-stg-31-51-84","Staged · 31 + 51 + 84",["31","51","84"],{"A*":223,A:197,B:166,C:129,D:93,E:57},"staged"),
route("a-9709-stg-31-51-94","Staged · 31 + 51 + 94",["31","51","94"],{"A*":221,A:193,B:162,C:127,D:92,E:58},"staged"),
route("a-9709-stg-31-61-87","Staged · 31 + 61 + 87",["31","61","87"],{"A*":223,A:196,B:169,C:133,D:98,E:63},"staged"),
route("a-9709-stg-31-61-97","Staged · 31 + 61 + 97",["31","61","97"],{"A*":222,A:197,B:172,C:136,D:100,E:65},"staged"),
route("a-9709-stg-32-42-88","Staged · 32 + 42 + 88",["32","42","88"],{"A*":221,A:192,B:160,C:125,D:90,E:56},"staged"),
route("a-9709-stg-32-42-98","Staged · 32 + 42 + 98",["32","42","98"],{"A*":220,A:190,B:159,C:124,D:89,E:55},"staged"),
route("a-9709-stg-32-52-85","Staged · 32 + 52 + 85",["32","52","85"],{"A*":224,A:199,B:172,C:140,D:108,E:77},"staged"),
route("a-9709-stg-32-52-95","Staged · 32 + 52 + 95",["32","52","95"],{"A*":219,A:190,B:161,C:127,D:93,E:59},"staged"),
route("a-9709-stg-32-62-88","Staged · 32 + 62 + 88",["32","62","88"],{"A*":222,A:194,B:165,C:131,D:98,E:65},"staged"),
route("a-9709-stg-32-62-98","Staged · 32 + 62 + 98",["32","62","98"],{"A*":220,A:192,B:164,C:130,D:97,E:64},"staged"),
route("a-9709-stg-33-43-89","Staged · 33 + 43 + 89",["33","43","89"],{"A*":229,A:209,B:182,C:147,D:112,E:77},"staged"),
route("a-9709-stg-33-43-99","Staged · 33 + 43 + 99",["33","43","99"],{"A*":230,A:211,B:186,C:152,D:118,E:84},"staged"),
route("a-9709-stg-33-53-86","Staged · 33 + 53 + 86",["33","53","86"],{"A*":232,A:215,B:189,C:150,D:111,E:73},"staged"),
route("a-9709-stg-33-53-96","Staged · 33 + 53 + 96",["33","53","96"],{"A*":229,A:209,B:183,C:148,D:113,E:79},"staged"),
route("a-9709-stg-33-63-89","Staged · 33 + 63 + 89",["33","63","89"],{"A*":232,A:215,B:190,C:152,D:114,E:77},"staged"),
route("a-9709-stg-33-63-99","Staged · 33 + 63 + 99",["33","63","99"],{"A*":233,A:217,B:194,C:157,D:120,E:84},"staged"),
route("a-9709-stg-35-45-83","Staged · 35 + 45 + 83",["35","45","83"],{"A*":226,A:202,B:174,C:137,D:100,E:63},"staged"),
route("a-9709-stg-35-45-93","Staged · 35 + 45 + 93",["35","45","93"],{"A*":226,A:203,B:177,C:141,D:105,E:70},"staged"),
route("a-9709-stg-35-55-82","Staged · 35 + 55 + 82",["35","55","82"],{"A*":227,A:205,B:178,C:137,D:96,E:56},"staged"),
route("a-9709-stg-35-55-92","Staged · 35 + 55 + 92",["35","55","92"],{"A*":225,A:201,B:175,C:136,D:97,E:58},"staged"),
route("a-9709-stg-35-65-83","Staged · 35 + 65 + 83",["35","65","83"],{"A*":227,A:204,B:177,C:138,D:99,E:61},"staged"),
route("a-9709-stg-35-65-93","Staged · 35 + 65 + 93",["35","65","93"],{"A*":227,A:205,B:180,C:142,D:105,E:68},"staged"),
route("a-9709-stg-60-81","Staged · components 60 + 81",["60","81"],{"A*":136,A:123,B:107,C:89,D:71,E:53},"staged"),
route("a-9709-stg-68-80","Staged · components 68 + 80",["68","80"],{"A*":136,A:123,B:107,C:89,D:71,E:53},"staged"),
route("a-9709-stg-69-81","Staged · components 69 + 81",["69","81"],{"A*":136,A:123,B:107,C:89,D:71,E:53},"staged")
].forEach(function(r){r.maxWeightedMark=r.components.reduce(function(n,c){var x=data.subjects.maths.components[c];return n+x.rawMax*x.factor;},0);june.subjects.maths.routes.push(r);});
[
["physics","41","Advanced structured · component 41",100,1],["physics","42","Advanced structured · component 42",100,1],
["physics","43","Advanced structured · component 43",100,1],["physics","44","Advanced structured · component 44",100,1],
["physics","50","Component 50",75,1],["physics","51","Advanced practical · component 51",30,1],
["physics","52","Advanced practical · component 52",30,1],["physics","53","Advanced practical · component 53",30,1],
["physics","54","Advanced practical · component 54",30,1],["physics","60","Component 60",75,1],
["physics","62","Advanced component 62",130,1],["physics","63","Advanced component 63",130,1],["physics","72","Advanced component 72",130,1],["physics","73","Advanced component 73",130,1],
["physics","75","Advanced component 75",130,1],["physics","80","Advanced component 80",100,.75],
["physics","84","Advanced component 84",130,1],["physics","85","Advanced component 85",130,1],
["physics","86","Advanced component 86",130,1],["physics","87","Advanced component 87",130,1],
["physics","88","Advanced component 88",130,1],["physics","94","Advanced component 94",130,1],
["physics","95","Advanced component 95",130,1],["physics","96","Advanced component 96",130,1],
["physics","98","Advanced component 98",130,1],["physics","99","Advanced component 99",130,1]
].forEach(function(x){add.apply(null,x);});
[
route("a-9702-lin-11","Linear · 11 + 21 + 31 + 41 + 51",["11","21","31","41","51"],{"A*":198,A:177,B:156,C:132,D:108,E:84},"linear"),
route("a-9702-lin-11b","Linear · 11 + 21 + 32 + 41 + 51",["11","21","32","41","51"],{"A*":196,A:176,B:156,C:132,D:108,E:84},"linear"),
route("a-9702-lin-12","Linear · 12 + 22 + 33 + 42 + 52",["12","22","33","42","52"],{"A*":203,A:177,B:151,C:126,D:101,E:76},"linear"),
route("a-9702-lin-12b","Linear · 12 + 22 + 34 + 42 + 52",["12","22","34","42","52"],{"A*":202,A:176,B:150,C:125,D:100,E:76},"linear"),
route("a-9702-lin-13","Linear · 13 + 23 + 35 + 43 + 53",["13","23","35","43","53"],{"A*":196,A:174,B:152,C:127,D:103,E:79},"linear"),
route("a-9702-lin-14","Linear · 14 + 24 + 37 + 44 + 54",["14","24","37","44","54"],{"A*":210,A:186,B:162,C:136,D:110,E:84},"linear"),
route("a-9702-lin-14b","Linear · 14 + 24 + 38 + 44 + 54",["14","24","38","44","54"],{"A*":209,A:185,B:161,C:135,D:109,E:84},"linear"),
route("a-9702-lin-50","Linear · components 50 + 60",["50","60"],{"A*":124,A:114,B:104,C:84,D:64,E:45},"linear"),
route("a-9702-stg-41-84","Staged · 41 + 51 + 84",["41","51","84"],{"A*":193,A:174,B:155,C:130,D:106,E:82},"staged"),
route("a-9702-stg-41-87","Staged · 41 + 51 + 87",["41","51","87"],{"A*":195,A:174,B:153,C:129,D:105,E:81},"staged"),
route("a-9702-stg-41-94","Staged · 41 + 51 + 94",["41","51","94"],{"A*":199,A:177,B:155,C:130,D:105,E:80},"staged"),
route("a-9702-stg-41-95","Staged · 41 + 51 + 95",["41","51","95"],{"A*":200,A:178,B:156,C:130,D:104,E:78},"staged"),
route("a-9702-stg-41-98","Staged · 41 + 51 + 98",["41","51","98"],{"A*":200,A:178,B:156,C:130,D:105,E:80},"staged"),
route("a-9702-stg-42-85","Staged · 42 + 52 + 85",["42","52","85"],{"A*":205,A:179,B:153,C:127,D:101,E:75},"staged"),
route("a-9702-stg-42-88","Staged · 42 + 52 + 88",["42","52","88"],{"A*":205,A:178,B:151,C:125,D:99,E:74},"staged"),
route("a-9702-stg-42-95","Staged · 42 + 52 + 95",["42","52","95"],{"A*":206,A:180,B:154,C:128,D:102,E:76},"staged"),
route("a-9702-stg-42-96","Staged · 42 + 52 + 96",["42","52","96"],{"A*":205,A:178,B:151,C:126,D:101,E:76},"staged"),
route("a-9702-stg-42-98","Staged · 42 + 52 + 98",["42","52","98"],{"A*":206,A:180,B:154,C:128,D:103,E:78},"staged"),
route("a-9702-stg-42-99","Staged · 42 + 52 + 99",["42","52","99"],{"A*":205,A:178,B:151,C:126,D:101,E:76},"staged"),
route("a-9702-stg-43-86","Staged · 43 + 53 + 86",["43","53","86"],{"A*":197,A:175,B:153,C:127,D:102,E:77},"staged"),
route("a-9702-stg-43-94","Staged · 43 + 53 + 94",["43","53","94"],{"A*":199,A:177,B:155,C:130,D:105,E:80},"staged"),
route("a-9702-stg-43-96","Staged · 43 + 53 + 96",["43","53","96"],{"A*":199,A:176,B:153,C:128,D:103,E:78},"staged"),
route("a-9702-stg-43-99","Staged · 43 + 53 + 99",["43","53","99"],{"A*":199,A:176,B:153,C:128,D:103,E:78},"staged"),
route("a-9702-stg-44-62","Staged · 44 + 54 + 62",["44","54","62"],{"A*":200,A:174,B:148,C:123,D:98,E:73},"staged"),
route("a-9702-stg-44-63","Staged · 44 + 54 + 63",["44","54","63"],{"A*":200,A:173,B:146,C:121,D:96,E:72},"staged"),
route("a-9702-stg-44-72","Staged · 44 + 54 + 72",["44","54","72"],{"A*":208,A:182,B:156,C:130,D:104,E:79},"staged"),
route("a-9702-stg-44-73","Staged · 44 + 54 + 73",["44","54","73"],{"A*":208,A:182,B:156,C:130,D:104,E:79},"staged"),
route("a-9702-stg-60-80","Staged · components 60 + 80",["60","80"],{"A*":127,A:115,B:103,C:84,D:66,E:48},"staged")
].forEach(function(r){r.maxWeightedMark=r.components.reduce(function(n,c){var x=data.subjects.physics.components[c];return n+x.rawMax*x.factor;},0);june.subjects.physics.routes.push(r);});
[
["cs","31","Advanced paper · component 31",75,1],["cs","32","Advanced paper · component 32",75,1],["cs","33","Advanced paper · component 33",75,1],
["cs","41","Advanced paper · component 41",75,1],["cs","42","Advanced paper · component 42",75,1],["cs","43","Advanced paper · component 43",75,1],
["cs","50","Component 50",75,1],["cs","60","Component 60",75,1],["cs","80","Component 80",100,.75],
["cs","87","Advanced option · component 87",150,1],["cs","88","Advanced option · component 88",150,1],
["cs","89","Advanced option · component 89",150,1],["cs","95","Advanced option · component 95",150,1],
["cs","97","Advanced option · component 97",150,1],["cs","98","Advanced option · component 98",150,1],["cs","99","Advanced option · component 99",150,1]
].forEach(function(x){add.apply(null,x);});
[
route("a-9618-lin-11","Linear · 11 + 21 + 31 + 41",["11","21","31","41"],{"A*":240,A:206,B:172,C:142,D:112,E:83},"linear"),
route("a-9618-lin-12","Linear · 12 + 22 + 32 + 42",["12","22","32","42"],{"A*":240,A:206,B:172,C:142,D:112,E:83},"linear"),
route("a-9618-lin-13","Linear · 13 + 23 + 33 + 43",["13","23","33","43"],{"A*":250,A:216,B:182,C:153,D:124,E:96},"linear"),
route("a-9618-stg-31-87","Staged · 31 + 41 + 87",["31","41","87"],{"A*":239,A:206,B:173,C:142,D:112,E:82},"staged"),
route("a-9618-stg-31-97","Staged · 31 + 41 + 97",["31","41","97"],{"A*":239,A:202,B:165,C:134,D:103,E:73},"staged"),
route("a-9618-stg-31-99","Staged · 31 + 41 + 99",["31","41","99"],{"A*":239,A:202,B:165,C:136,D:107,E:78},"staged"),
route("a-9618-stg-32-88","Staged · 32 + 42 + 88",["32","42","88"],{"A*":239,A:207,B:175,C:144,D:113,E:82},"staged"),
route("a-9618-stg-32-97","Staged · 32 + 42 + 97",["32","42","97"],{"A*":239,A:202,B:165,C:134,D:103,E:73},"staged"),
route("a-9618-stg-32-98","Staged · 32 + 42 + 98",["32","42","98"],{"A*":239,A:202,B:165,C:136,D:107,E:78},"staged"),
route("a-9618-stg-33-89","Staged · 33 + 43 + 89",["33","43","89"],{"A*":251,A:222,B:193,C:162,D:131,E:101},"staged"),
route("a-9618-stg-33-95","Staged · 33 + 43 + 95",["33","43","95"],{"A*":239,A:202,B:165,C:135,D:105,E:75},"staged"),
route("a-9618-stg-33-98","Staged · 33 + 43 + 98",["33","43","98"],{"A*":239,A:202,B:165,C:136,D:107,E:78},"staged"),
route("a-9618-stg-33-99","Staged · 33 + 43 + 99",["33","43","99"],{"A*":239,A:202,B:165,C:136,D:107,E:78},"staged"),
route("a-9618-lin-50-60","Linear · components 50 + 60",["50","60"],{"A*":131,A:120,B:106,C:88,D:71,E:54},"linear"),
route("a-9618-stg-60-80","Staged · components 60 + 80",["60","80"],{"A*":132,A:119,B:105,C:89,D:73,E:57},"staged")
].forEach(function(r){r.maxWeightedMark=r.components.reduce(function(n,c){var x=data.subjects.cs.components[c];return n+x.rawMax*x.factor;},0);june.subjects.cs.routes.push(r);});

// Historical full A Level routes are registered only after checking the official series
// threshold tables and component-weighting factors.
function registerAlevelRoutes(series,subject,routes){
 routes.forEach(function(r){
  r.maxWeightedMark=r.components.reduce(function(n,code){
   var component=data.subjects[subject].components[code];
   if(!component)throw new Error("Missing "+subject+" component metadata for "+code+" in "+series.id);
   return n+component.rawMax*component.factor;
  },0);
  series.subjects[subject].routes.push(r);
 });
}
var march=data.series.filter(function(s){return s.id==="2026-march";})[0];
var november=data.series.filter(function(s){return s.id==="2025-november";})[0];
registerAlevelRoutes(march,"maths",[
route("a-9709-march-lin-12-32-42-52","Linear · components 12 + 32 + 42 + 52",["12","32","42","52"],{"A*":228,A:206,B:181,C:148,D:115,E:83},"linear"),
route("a-9709-march-lin-12-32-52-62","Linear · components 12 + 32 + 52 + 62",["12","32","52","62"],{"A*":227,A:204,B:179,C:146,D:113,E:80},"linear"),
route("a-9709-march-stg-32-42-78","Staged · components 32 + 42 + 78",["32","42","78"],{"A*":224,A:199,B:173,C:143,D:113,E:84},"staged"),
route("a-9709-march-stg-32-42-88","Staged · components 32 + 42 + 88",["32","42","88"],{"A*":222,A:195,B:165,C:130,D:96,E:62},"staged"),
route("a-9709-march-stg-32-42-98","Staged · components 32 + 42 + 98",["32","42","98"],{"A*":221,A:193,B:164,C:129,D:95,E:61},"staged"),
route("a-9709-march-stg-32-52-75","Staged · components 32 + 52 + 75",["32","52","75"],{"A*":225,A:200,B:174,C:143,D:112,E:81},"staged"),
route("a-9709-march-stg-32-52-85","Staged · components 32 + 52 + 85",["32","52","85"],{"A*":224,A:199,B:172,C:141,D:110,E:79},"staged"),
route("a-9709-march-stg-32-52-95","Staged · components 32 + 52 + 95",["32","52","95"],{"A*":219,A:190,B:161,C:127,D:94,E:61},"staged"),
route("a-9709-march-stg-32-62-78","Staged · components 32 + 62 + 78",["32","62","78"],{"A*":223,A:197,B:171,C:141,D:111,E:81},"staged"),
route("a-9709-march-stg-32-62-88","Staged · components 32 + 62 + 88",["32","62","88"],{"A*":221,A:193,B:163,C:128,D:93,E:59},"staged"),
route("a-9709-march-stg-32-62-98","Staged · components 32 + 62 + 98",["32","62","98"],{"A*":220,A:191,B:162,C:127,D:92,E:58},"staged")
]);
registerAlevelRoutes(march,"physics",[
route("a-9702-march-lin-12-22-33-42-52","Linear · components 12 + 22 + 33 + 42 + 52",["12","22","33","42","52"],{"A*":210,A:189,B:168,C:142,D:116,E:90},"linear"),
route("a-9702-march-stg-42-52-75","Staged · components 42 + 52 + 75",["42","52","75"],{"A*":206,A:186,B:166,C:140,D:114,E:89},"staged"),
route("a-9702-march-stg-42-52-84","Staged · components 42 + 52 + 84",["42","52","84"],{"A*":201,A:181,B:161,C:136,D:111,E:86},"staged"),
route("a-9702-march-stg-42-52-85","Staged · components 42 + 52 + 85",["42","52","85"],{"A*":207,A:184,B:161,C:134,D:107,E:81},"staged"),
route("a-9702-march-stg-42-52-87","Staged · components 42 + 52 + 87",["42","52","87"],{"A*":203,A:181,B:159,C:134,D:109,E:85},"staged"),
route("a-9702-march-stg-42-52-88","Staged · components 42 + 52 + 88",["42","52","88"],{"A*":207,A:183,B:159,C:132,D:106,E:80},"staged"),
route("a-9702-march-stg-42-52-95","Staged · components 42 + 52 + 95",["42","52","95"],{"A*":208,A:185,B:162,C:135,D:108,E:82},"staged"),
route("a-9702-march-stg-42-52-98","Staged · components 42 + 52 + 98",["42","52","98"],{"A*":208,A:185,B:162,C:136,D:110,E:84},"staged")
]);
registerAlevelRoutes(november,"maths",[
route("a-9709-nov-lin-15-35-45-55","Linear · AC · 15 + 35 + 45 + 55",["15","35","45","55"],{"A*":227,A:204,B:176,C:140,D:104,E:69},"linear"),
route("a-9709-nov-lin-11-31-41-51","Linear · AX · 11 + 31 + 41 + 51",["11","31","41","51"],{"A*":223,A:197,B:169,C:134,D:99,E:64},"linear"),
route("a-9709-nov-lin-12-32-42-52","Linear · AY · 12 + 32 + 42 + 52",["12","32","42","52"],{"A*":205,A:178,B:151,C:118,D:86,E:54},"linear"),
route("a-9709-nov-lin-13-33-43-53","Linear · AZ · 13 + 33 + 43 + 53",["13","33","43","53"],{"A*":225,A:200,B:171,C:137,D:103,E:70},"linear"),
route("a-9709-nov-lin-15-35-55-65","Linear · CC · 15 + 35 + 55 + 65",["15","35","55","65"],{"A*":230,A:210,B:184,C:148,D:112,E:77},"linear"),
route("a-9709-nov-lin-11-31-51-61","Linear · CX · 11 + 31 + 51 + 61",["11","31","51","61"],{"A*":227,A:205,B:179,C:143,D:107,E:71},"linear"),
route("a-9709-nov-lin-12-32-52-62","Linear · CY · 12 + 32 + 52 + 62",["12","32","52","62"],{"A*":204,A:179,B:154,C:122,D:90,E:59},"linear"),
route("a-9709-nov-lin-13-33-53-63","Linear · CZ · 13 + 33 + 53 + 63",["13","33","53","63"],{"A*":230,A:210,B:185,C:149,D:113,E:77},"linear"),
route("a-9709-nov-stg-35-55-82","Staged · DC · 35 + 55 + 82",["35","55","82"],{"A*":229,A:208,B:179,C:141,D:104,E:67},"staged"),
route("a-9709-nov-stg-31-51-84","Staged · DX · 31 + 51 + 84",["31","51","84"],{"A*":225,A:201,B:173,C:136,D:99,E:63},"staged"),
route("a-9709-nov-stg-32-52-85","Staged · DY · 32 + 52 + 85",["32","52","85"],{"A*":212,A:187,B:162,C:132,D:102,E:72},"staged"),
route("a-9709-nov-stg-33-53-86","Staged · DZ · 33 + 53 + 86",["33","53","86"],{"A*":228,A:206,B:177,C:139,D:101,E:64},"staged"),
route("a-9709-nov-stg-35-45-83","Staged · EC · 35 + 45 + 83",["35","45","83"],{"A*":226,A:203,B:173,C:136,D:99,E:62},"staged"),
route("a-9709-nov-stg-31-41-87","Staged · EX · 31 + 41 + 87",["31","41","87"],{"A*":223,A:196,B:166,C:131,D:96,E:62},"staged"),
route("a-9709-nov-stg-32-42-88","Staged · EY · 32 + 42 + 88",["32","42","88"],{"A*":208,A:180,B:152,C:119,D:87,E:55},"staged"),
route("a-9709-nov-stg-33-43-89","Staged · EZ · 33 + 43 + 89",["33","43","89"],{"A*":224,A:198,B:167,C:132,D:97,E:63},"staged"),
route("a-9709-nov-stg-35-65-83","Staged · GC · 35 + 65 + 83",["35","65","83"],{"A*":229,A:209,B:181,C:144,D:107,E:70},"staged"),
route("a-9709-nov-stg-31-61-87","Staged · GX · 31 + 61 + 87",["31","61","87"],{"A*":227,A:204,B:176,C:140,D:104,E:69},"staged"),
route("a-9709-nov-stg-32-62-88","Staged · GY · 32 + 62 + 88",["32","62","88"],{"A*":207,A:181,B:155,C:123,D:91,E:60},"staged"),
route("a-9709-nov-stg-33-63-89","Staged · GZ · 33 + 63 + 89",["33","63","89"],{"A*":229,A:208,B:181,C:144,D:107,E:70},"staged"),
route("a-9709-nov-stg-35-55-96","Staged · HN · 35 + 55 + 96",["35","55","96"],{"A*":224,A:199,B:171,C:137,D:103,E:69},"staged"),
route("a-9709-nov-stg-31-51-94","Staged · HX · 31 + 51 + 94",["31","51","94"],{"A*":214,A:189,B:164,C:130,D:96,E:63},"staged"),
route("a-9709-nov-stg-32-52-95","Staged · HY · 32 + 52 + 95",["32","52","95"],{"A*":194,A:168,B:142,C:111,D:81,E:51},"staged"),
route("a-9709-nov-stg-33-53-96","Staged · HZ · 33 + 53 + 96",["33","53","96"],{"A*":224,A:199,B:170,C:136,D:102,E:68},"staged"),
route("a-9709-nov-stg-35-45-99","Staged · IN · 35 + 45 + 99",["35","45","99"],{"A*":221,A:193,B:163,C:130,D:97,E:65},"staged"),
route("a-9709-nov-stg-31-41-97","Staged · IX · 31 + 41 + 97",["31","41","97"],{"A*":215,A:188,B:161,C:128,D:95,E:63},"staged"),
route("a-9709-nov-stg-32-42-98","Staged · IY · 32 + 42 + 98",["32","42","98"],{"A*":197,A:172,B:147,C:117,D:87,E:58},"staged"),
route("a-9709-nov-stg-33-43-99","Staged · IZ · 33 + 43 + 99",["33","43","99"],{"A*":219,A:189,B:158,C:127,D:97,E:67},"staged"),
route("a-9709-nov-stg-35-65-99","Staged · KN · 35 + 65 + 99",["35","65","99"],{"A*":224,A:199,B:171,C:138,D:105,E:73},"staged"),
route("a-9709-nov-stg-31-61-97","Staged · KX · 31 + 61 + 97",["31","61","97"],{"A*":221,A:196,B:171,C:137,D:103,E:70},"staged"),
route("a-9709-nov-stg-32-62-98","Staged · KY · 32 + 62 + 98",["32","62","98"],{"A*":196,A:173,B:150,C:121,D:92,E:63},"staged"),
route("a-9709-nov-stg-33-63-99","Staged · KZ · 33 + 63 + 99",["33","63","99"],{"A*":224,A:199,B:172,C:139,D:106,E:74},"staged"),
route("a-9709-nov-stg-32-52-75","Staged · OV · 32 + 52 + 75",["32","52","75"],{"A*":212,A:188,B:164,C:134,D:104,E:74},"staged"),
route("a-9709-nov-stg-32-42-78","Staged · PV · 32 + 42 + 78",["32","42","78"],{"A*":208,A:184,B:160,C:132,D:104,E:77},"staged"),
route("a-9709-nov-stg-32-62-78","Staged · RV · 32 + 62 + 78",["32","62","78"],{"A*":207,A:185,B:163,C:136,D:109,E:82},"staged")
]);

registerAlevelRoutes(november,"physics",[
route("a-9702-nov-lin-14-24-37-44-54","Linear · AC · 14 + 24 + 37 + 44 + 54",["14","24","37","44","54"],{"A*":214,A:190,B:166,C:138,D:110,E:83},"linear"),
route("a-9702-nov-lin-11-21-31-41-51","Linear · AX · 11 + 21 + 31 + 41 + 51",["11","21","31","41","51"],{"A*":207,A:185,B:163,C:136,D:110,E:84},"linear"),
route("a-9702-nov-lin-12-22-33-42-52","Linear · AY · 12 + 22 + 33 + 42 + 52",["12","22","33","42","52"],{"A*":201,A:177,B:153,C:127,D:101,E:75},"linear"),
route("a-9702-nov-lin-13-23-35-43-53","Linear · AZ · 13 + 23 + 35 + 43 + 53",["13","23","35","43","53"],{"A*":207,A:184,B:161,C:134,D:108,E:82},"linear"),
route("a-9702-nov-stg-44-54-62","Staged · BC1 · 44 + 54 + 62",["44","54","62"],{"A*":206,A:182,B:158,C:131,D:104,E:77},"staged"),
route("a-9702-nov-stg-44-54-63","Staged · BC2 · 44 + 54 + 63",["44","54","63"],{"A*":206,A:181,B:156,C:129,D:102,E:76},"staged"),
route("a-9702-nov-stg-42-52-84","Staged · BT1 · 42 + 52 + 84",["42","52","84"],{"A*":194,A:173,B:152,C:127,D:103,E:79},"staged"),
route("a-9702-nov-stg-42-52-87","Staged · BT2 · 42 + 52 + 87",["42","52","87"],{"A*":196,A:173,B:150,C:126,D:102,E:78},"staged"),
route("a-9702-nov-stg-43-53-85","Staged · BU1 · 43 + 53 + 85",["43","53","85"],{"A*":207,A:185,B:163,C:135,D:108,E:81},"staged"),
route("a-9702-nov-stg-43-53-88","Staged · BU2 · 43 + 53 + 88",["43","53","88"],{"A*":207,A:184,B:161,C:134,D:107,E:80},"staged"),
route("a-9702-nov-stg-41-51-84","Staged · BX1 · 41 + 51 + 84",["41","51","84"],{"A*":201,A:182,B:163,C:137,D:111,E:86},"staged"),
route("a-9702-nov-stg-41-51-87","Staged · BX2 · 41 + 51 + 87",["41","51","87"],{"A*":203,A:182,B:161,C:135,D:110,E:85},"staged"),
route("a-9702-nov-stg-42-52-85","Staged · BY1 · 42 + 52 + 85",["42","52","85"],{"A*":200,A:176,B:152,C:126,D:100,E:74},"staged"),
route("a-9702-nov-stg-42-52-88","Staged · BY2 · 42 + 52 + 88",["42","52","88"],{"A*":200,A:175,B:150,C:124,D:98,E:73},"staged"),
route("a-9702-nov-stg-43-53-86","Staged · BZ1 · 43 + 53 + 86",["43","53","86"],{"A*":205,A:183,B:161,C:134,D:107,E:81},"staged"),
route("a-9702-nov-stg-44-54-96","Staged · CN1 · 44 + 54 + 96",["44","54","96"],{"A*":214,A:189,B:164,C:136,D:108,E:80},"staged"),
route("a-9702-nov-stg-44-54-99","Staged · CN2 · 44 + 54 + 99",["44","54","99"],{"A*":214,A:189,B:164,C:136,D:109,E:82},"staged"),
route("a-9702-nov-stg-41-51-94","Staged · CX1 · 41 + 51 + 94",["41","51","94"],{"A*":209,A:185,B:161,C:135,D:110,E:85},"staged"),
route("a-9702-nov-stg-42-52-95","Staged · CY1 · 42 + 52 + 95",["42","52","95"],{"A*":202,A:176,B:150,C:125,D:100,E:76},"staged"),
route("a-9702-nov-stg-42-52-98","Staged · CY2 · 42 + 52 + 98",["42","52","98"],{"A*":201,A:176,B:151,C:126,D:102,E:78},"staged"),
route("a-9702-nov-stg-43-53-96","Staged · CZ1 · 43 + 53 + 96",["43","53","96"],{"A*":211,A:187,B:163,C:136,D:109,E:82},"staged"),
route("a-9702-nov-stg-43-53-99","Staged · CZ2 · 43 + 53 + 99",["43","53","99"],{"A*":211,A:187,B:163,C:136,D:110,E:84},"staged"),
route("a-9702-nov-stg-42-52-75","Staged · EV · 42 + 52 + 75",["42","52","75"],{"A*":199,A:178,B:157,C:132,D:107,E:82},"staged"),
route("a-9702-nov-stg-14-24-38-44-54","Staged · HC · 14 + 24 + 38 + 44 + 54",["14","24","38","44","54"],{"A*":214,A:190,B:166,C:138,D:110,E:83},"staged"),
route("a-9702-nov-stg-12-22-34-42-52","Staged · HY · 12 + 22 + 34 + 42 + 52",["12","22","34","42","52"],{"A*":201,A:177,B:153,C:127,D:102,E:77},"staged"),
route("a-9702-nov-stg-13-23-36-43-53","Staged · HZ · 13 + 23 + 36 + 43 + 53",["13","23","36","43","53"],{"A*":207,A:184,B:161,C:134,D:108,E:82},"staged")
]);
registerAlevelRoutes(november,"cs",[
route("a-9618-nov-lin-11-22-32-42","Linear · 2W · 11 + 22 + 32 + 42",["11","22","32","42"],{"A*":233,A:198,B:163,C:132,D:101,E:70},"linear"),
route("a-9618-nov-lin-11-21-31-41","Linear · AX · 11 + 21 + 31 + 41",["11","21","31","41"],{"A*":235,A:200,B:165,C:133,D:102,E:71},"linear"),
route("a-9618-nov-lin-12-22-32-42","Linear · AY · 12 + 22 + 32 + 42",["12","22","32","42"],{"A*":233,A:198,B:163,C:133,D:103,E:73},"linear"),
route("a-9618-nov-lin-13-23-33-43","Linear · AZ · 13 + 23 + 33 + 43",["13","23","33","43"],{"A*":233,A:198,B:163,C:133,D:103,E:73},"linear"),
route("a-9618-nov-stg-31-41-88","Staged · BQ · 31 + 41 + 88",["31","41","88"],{"A*":235,A:205,B:175,C:143,D:111,E:80},"staged"),
route("a-9618-nov-stg-32-42-89","Staged · BR · 32 + 42 + 89",["32","42","89"],{"A*":245,A:218,B:191,C:159,D:127,E:96},"staged"),
route("a-9618-nov-stg-31-41-87","Staged · BX · 31 + 41 + 87",["31","41","87"],{"A*":235,A:204,B:173,C:142,D:111,E:80},"staged"),
route("a-9618-nov-stg-32-42-88","Staged · BY · 32 + 42 + 88",["32","42","88"],{"A*":233,A:203,B:173,C:141,D:109,E:77},"staged"),
route("a-9618-nov-stg-33-43-89","Staged · BZ · 33 + 43 + 89",["33","43","89"],{"A*":245,A:218,B:191,C:159,D:127,E:96},"staged"),
route("a-9618-nov-stg-31-41-97","Staged · CX · 31 + 41 + 97",["31","41","97"],{"A*":230,A:197,B:164,C:132,D:101,E:70},"staged"),
route("a-9618-nov-stg-32-42-98","Staged · CY · 32 + 42 + 98",["32","42","98"],{"A*":222,A:189,B:156,C:125,D:94,E:64},"staged"),
route("a-9618-nov-stg-33-43-99","Staged · CZ · 33 + 43 + 99",["33","43","99"],{"A*":230,A:196,B:162,C:131,D:101,E:71},"staged"),
route("a-9618-nov-stg-32-42-95","Staged · WC · 32 + 42 + 95",["32","42","95"],{"A*":226,A:192,B:158,C:126,D:95,E:64},"staged")
]);
november.subjects.cs.routes.push({id:"9618-11-22",label:"Paper 1 (11) + Paper 2 (22)",components:["11","22"],maxWeightedMark:150,thresholds:{a:95,b:78,c:63,d:48,e:34}});

})();

root.STUDYHUB_GRADE_DATA=data;
if(typeof module!=="undefined"&&module.exports)module.exports=data;
})(typeof globalThis!=="undefined"?globalThis:this);
