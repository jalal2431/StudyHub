(() => {
'use strict';
const CATALOGUE = [];

const SUBJECTS = {
 maths:{label:'Mathematics',code:'9709',components:[['11','Pure Mathematics 1'],['12','Pure Mathematics 1'],['13','Pure Mathematics 1'],['15','Pure Mathematics 1'],['21','Pure Mathematics 2'],['22','Pure Mathematics 2'],['23','Pure Mathematics 2'],['25','Pure Mathematics 2'],['31','Pure Mathematics 3'],['32','Pure Mathematics 3'],['33','Pure Mathematics 3'],['35','Pure Mathematics 3'],['41','Mechanics 1'],['42','Mechanics 1'],['43','Mechanics 1'],['45','Mechanics 1'],['51','Probability & Statistics 1'],['52','Probability & Statistics 1'],['53','Probability & Statistics 1'],['55','Probability & Statistics 1'],['61','Probability & Statistics 2'],['62','Probability & Statistics 2'],['63','Probability & Statistics 2'],['65','Probability & Statistics 2'],['71','Probability & Statistics 3 (legacy)'],['72','Probability & Statistics 3 (legacy)'],['73','Probability & Statistics 3 (legacy)']]},
 physics:{label:'Physics',code:'9702',components:[['11','Multiple Choice'],['12','Multiple Choice'],['13','Multiple Choice'],['14','Multiple Choice'],['21','AS Structured Questions'],['22','AS Structured Questions'],['23','AS Structured Questions'],['24','AS Structured Questions'],['31','Advanced Practical Skills'],['32','Advanced Practical Skills'],['33','Advanced Practical Skills'],['34','Advanced Practical Skills'],['35','Advanced Practical Skills'],['36','Advanced Practical Skills'],['37','Advanced Practical Skills'],['38','Advanced Practical Skills'],['41','A Level Structured Questions'],['42','A Level Structured Questions'],['43','A Level Structured Questions'],['44','A Level Structured Questions'],['51','Planning, Analysis and Evaluation'],['52','Planning, Analysis and Evaluation'],['53','Planning, Analysis and Evaluation'],['54','Planning, Analysis and Evaluation']]},
 cs:{label:'Computer Science',code:'9618',components:[['11','Paper 1 · Theory Fundamentals'],['12','Paper 1 · Theory Fundamentals'],['13','Paper 1 · Theory Fundamentals'],['21','Paper 2 · Problem-solving and Programming'],['22','Paper 2 · Problem-solving and Programming'],['23','Paper 2 · Problem-solving and Programming'],['31','Paper 3 · Advanced Theory'],['32','Paper 3 · Advanced Theory'],['33','Paper 3 · Advanced Theory'],['41','Paper 4 · Practical'],['42','Paper 4 · Practical'],['43','Paper 4 · Practical']]}
};
if (typeof window !== 'undefined') window.StudyHubPaperSubjects = SUBJECTS;
// PapaCambridge is the primary catalogue source. The six 2020 legacy 9608 Paper 1 files
// below use separately verified Dynamic Papers direct PDFs because those legacy files are unavailable at the primary URL.
const PAPACAMBRIDGE_BASE='https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/';
const DIRECT_FILE_OVERRIDES={"9702_s26_qp_21.pdf":"https://dynamicpapers.com/wp-content/uploads/2026/11/9702%20Physics%20June%202026%20Question%20Paper%20%2021.pdf?dl=1","9702_s26_ms_21.pdf":"https://dynamicpapers.com/wp-content/uploads/2026/11/9702%20Physics%20June%202026%20Mark%20Scheme%20%2021.pdf?dl=1","9608_w20_qp_11.pdf":"https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_11.pdf","9608_w20_ms_11.pdf":"https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_ms_11.pdf","9608_w20_qp_12.pdf":"https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_12.pdf","9608_w20_ms_12.pdf":"https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_ms_12.pdf","9608_w20_qp_13.pdf":"https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_13.pdf","9608_w20_ms_13.pdf":"https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_ms_13.pdf","9608_w20_qp_21.pdf":"https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_21.pdf","9608_w20_ms_21.pdf":"https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_ms_21.pdf","9608_w20_pm_21.pdf":"https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_pm_21.pdf","9608_w20_qp_22.pdf":"https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_22.pdf","9608_w20_ms_22.pdf":"https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_ms_22.pdf","9608_w20_pm_22.pdf":"https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_pm_22.pdf?dl=1","9608_w20_qp_23.pdf":"https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_23.pdf","9608_w20_ms_23.pdf":"https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_ms_23.pdf","9608_w20_pm_23.pdf":"https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_pm_23.pdf"};
const ASKZ_FILE_OVERRIDES={
 "9618_s22_qp_11.pdf":"https://files.askzbot.com/papers/cie/9618/2022-jun/qp-11.pdf",
 "9618_s22_ms_11.pdf":"https://files.askzbot.com/papers/cie/9618/2022-jun/ms-11.pdf",
 "9618_s22_qp_12.pdf":"https://files.askzbot.com/papers/cie/9618/2022-jun/qp-12.pdf",
 "9618_s22_ms_12.pdf":"https://files.askzbot.com/papers/cie/9618/2022-jun/ms-12.pdf",
 "9618_s22_qp_13.pdf":"https://files.askzbot.com/papers/cie/9618/2022-jun/qp-13.pdf",
 "9618_s22_ms_13.pdf":"https://files.askzbot.com/papers/cie/9618/2022-jun/ms-13.pdf",
 "9618_s22_qp_21.pdf":"https://files.askzbot.com/papers/cie/9618/2022-jun/qp-21.pdf",
 "9618_s22_ms_21.pdf":"https://files.askzbot.com/papers/cie/9618/2022-jun/ms-21.pdf",
 "9618_s22_in_21.pdf":"https://files.askzbot.com/papers/cie/9618/2022-jun/in-21.pdf",
 "9618_s22_qp_22.pdf":"https://files.askzbot.com/papers/cie/9618/2022-jun/qp-22.pdf",
 "9618_s22_ms_22.pdf":"https://files.askzbot.com/papers/cie/9618/2022-jun/ms-22.pdf",
 "9618_s22_in_22.pdf":"https://files.askzbot.com/papers/cie/9618/2022-jun/in-22.pdf",
 "9618_s22_qp_23.pdf":"https://files.askzbot.com/papers/cie/9618/2022-jun/qp-23.pdf",
 "9618_s22_ms_23.pdf":"https://files.askzbot.com/papers/cie/9618/2022-jun/ms-23.pdf",
 "9618_s22_in_23.pdf":"https://files.askzbot.com/papers/cie/9618/2022-jun/in-23.pdf"
};
const MANIFESTS=[
 {subject:'maths',code:'9709',year:'24',session:'s',components:['11','12','13','21','22','23','31','32','33','41','42','43','51','52','53','61','62','63'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'23',session:'s',components:['11','12','13','21','22','23','31','32','33','41','42','43','51','52','53','61','62','63'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'25',session:'s',components:['11','12','13','15','21','22','23','25','31','32','33','35','41','42','43','45','51','52','53','55','61','62','63','65'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'24',session:'s',components:['11','12','13','21','22','23','31','32','33','34','35','41','42','43','51','52','53'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'25',session:'s',components:['11','12','13','14','21','22','23','24','31','32','33','34','35','37','38','41','42','43','44','51','52','53','54'],resources:['qp','ms']},
 {subject:'cs',code:'9618',year:'24',session:'s',components:['11','12','13','21','22','23','31','32','33','41','42','43'],resources:['qp','ms'],inserts:['21','22','23']},
 {subject:'cs',code:'9618',year:'25',session:'s',components:['11','12','13','21','22','23','31','32','33','41','42','43'],resources:['qp','ms'],inserts:['21','22','23']},
 {subject:'maths',code:'9709',year:'24',session:'w',components:['11','12','13','21','22','23','31','32','33','41','42','43','51','52','53','61','62','63'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'23',session:'w',components:['11','12','13','21','22','23','31','32','33','41','42','43','51','52','53','61','62','63'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'22',session:'s',components:['11','12','13','21','22','23','31','32','33','41','42','43','51','52','53','61','62','63'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'24',session:'w',components:['11','12','13','21','22','23','31','33','34','35','36','41','42','43','51','52','53'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'23',session:'w',components:['11','12','13','21','22','23','31','33','34','35','36','41','42','43','51','52','53'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'23',session:'s',components:['11','12','13','21','22','23','31','32','33','34','35','41','42','43','51','52','53'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'22',session:'s',components:['11','12','13','21','22','23','31','32','33','34','35','41','42','43','51','52','53'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'22',session:'w',components:['11','12','13','21','22','23','31','33','34','35','36','41','42','43','51','52','53'],resources:['qp','ms']},

 {subject:'maths',code:'9709',year:'25',session:'w',components:['11','12','13','15','21','22','23','25','31','32','33','35','41','42','43','45','51','52','53','55','61','62','63','65'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'22',session:'w',components:['11','12','13','21','22','23','31','32','33','41','42','43','51','52','53','61','62','63'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'21',session:'s',components:['11','12','13','21','22','23','31','32','33','41','42','43','51','52','53','61','62','63'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'21',session:'w',components:['11','12','13','21','22','23','31','32','33','41','42','43','51','52','53','61','62','63'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'25',session:'w',components:['11','12','13','14','21','22','23','24','31','33','34','35','36','37','38','41','42','43','44','51','52','53','54'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'21',session:'s',components:['11','12','13','21','22','23','31','32','33','34','35','41','42','43','51','52','53'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'21',session:'w',components:['11','12','13','21','22','23','31','33','34','35','36','41','42','43','51','52','53'],resources:['qp','ms']},
 {subject:'cs',code:'9618',year:'21',session:'s',components:['11','12','13','21','22','23','31','32','33','41','42','43'],resources:['qp','ms'],inserts:['21','22','23']},
 {subject:'cs',code:'9618',year:'22',session:'w',components:['11','12','13','21','22','23','31','32','33','41','42','43'],resources:['qp','ms'],inserts:['21','22','23']},
 {subject:'cs',code:'9618',year:'22',session:'s',components:['11','12','13','21','22','23'],resources:['qp','ms'],inserts:['21','22','23']},
 {subject:'cs',code:'9618',year:'23',session:'s',components:['11','12','13','21','22','23','31','32','33','41','42','43'],resources:['qp','ms'],inserts:['21','22','23']},
 {subject:'cs',code:'9618',year:'23',session:'w',components:['11','12','13','21','22','23','31','32','33','41','42','43'],resources:['qp','ms'],inserts:['21','22','23']},
 {subject:'cs',code:'9618',year:'24',session:'w',components:['11','12','13','21','22','23','31','32','33','41','42','43'],resources:['qp','ms'],inserts:['21','22','23']},
 {subject:'cs',code:'9618',year:'25',session:'w',components:['11','12','13','21','22','23','31','32','33','41','42','43'],resources:['qp','ms'],inserts:['21','22','23']},
 {subject:'cs',code:'9618',year:'26',session:'s',components:['11','12','13','21','22','23','31','32','33','41','42','43'],resources:['qp','ms'],inserts:['21','22','23']},
 {subject:'physics',code:'9702',year:'26',session:'s',components:['11','12','13','14','21','22','23','24','31','32','33','34','35','37','38','41','42','43','44','51','52','53','54'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'26',session:'s',components:['11','12','13','15','21','22','23','25','31','32','33','35','41','42','43','45','51','52','53','55','61','62','63','65'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'20',session:'w',components:['11','12','13','21','22','23','31','32','33','41','42','43','51','52','53','61','62','63'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'19',session:'s',components:['11','12','13','21','22','23','31','32','33','41','42','43','51','52','53','61','62','63'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'19',session:'w',components:['11','12','13','21','22','23','31','32','33','41','42','43','51','52','53','61','62','63'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'18',session:'s',components:['11','12','13','21','22','23','31','32','33','41','42','43','51','52','53','61','62','63'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'18',session:'w',components:['11','12','13','21','22','23','31','32','33','41','42','43','51','52','53','61','62','63'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'20',session:'w',components:['11','12','13','21','22','23','31','33','34','35','36','41','42','43','51','52','53'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'19',session:'s',components:['11','12','13','21','22','23','31','32','33','34','35','41','42','43','51','52','53'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'19',session:'w',components:['11','12','13','21','22','23','31','33','34','35','36','41','42','43','51','52','53'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'18',session:'s',components:['11','12','13','21','22','23','31','32','33','34','35','41','42','43','51','52','53'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'18',session:'w',components:['11','12','13','21','22','23','31','33','34','35','36','41','42','43','51','52','53'],resources:['qp','ms']},
 {subject:'cs',code:'9618',year:'21',session:'w',components:['11','12','13','21','22','23','31','32','41','42'],resources:['qp','ms'],inserts:['21','22','23']}

 ,
 {subject:'maths',code:'9709',year:'26',session:'m',components:['12','42'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'26',session:'m',components:['12','22','33'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'25',session:'m',components:['12','22','32','42','52','62'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'24',session:'m',components:['12','22','32','42','52','62'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'23',session:'m',components:['12','22','32','42','52','62'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'22',session:'m',components:['12','22','32','42','52','62'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'21',session:'m',components:['12','22','32','42','52','62'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'25',session:'m',components:['12','22','33','42','52'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'24',session:'m',components:['12','22','33','42','52'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'23',session:'m',components:['12','22','33','42','52'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'22',session:'m',components:['12','22','33','42','52'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'21',session:'m',components:['12','22','33','42','52'],resources:['qp','ms']},

 // Earlier years complete the ten-year archive. Components are limited to those listed
 // for the corresponding PapaCambridge session pages; June 2020 is omitted (cancelled).
 {subject:'maths',code:'9709',year:'17',session:'s',components:['11','12','13','21','22','23','31','32','33','41','42','43','51','52','53','61','62','63'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'17',session:'w',components:['11','12','13','21','22','23','31','32','33','41','42','43','51','52','53','61','62','63'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'16',session:'s',components:['11','12','13','21','22','23','31','32','33','41','42','43','51','52','53','61','62','63','71','72','73'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'16',session:'w',components:['11','12','13','21','22','23','31','32','33','41','42','43','51','52','53','61','62','63'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'17',session:'m',components:['12','22','32','42','52','62'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'16',session:'m',components:['12','22','32','42','52','62'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'20',session:'m',components:['12','22','32','42','52','62'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'19',session:'m',components:['12','22','32','42','52','62'],resources:['qp','ms']},
 {subject:'maths',code:'9709',year:'18',session:'m',components:['12','22','32','42','52','62'],resources:['qp','ms']},

 {subject:'physics',code:'9702',year:'17',session:'s',components:['11','12','13','21','22','23','31','32','33','34','35','41','42','43','51','52','53'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'17',session:'w',components:['11','12','13','21','22','23','31','33','34','35','36','41','42','43','51','52','53'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'16',session:'s',components:['11','12','13','21','22','23','31','32','33','34','35','41','42','43','51','52','53'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'16',session:'w',components:['11','12','13','21','22','23','31','33','34','35','36','41','42','43','51','52','53'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'17',session:'m',components:['12','22','33','42','52'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'16',session:'m',components:['12','22','33','42','52'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'20',session:'m',components:['12','22','33','42','52'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'19',session:'m',components:['12','22','33','42','52'],resources:['qp','ms']},
 {subject:'physics',code:'9702',year:'18',session:'m',components:['12','22','33','42','52'],resources:['qp','ms']},

 // Legacy Computer Science 9608, before the 9618 syllabus began in 2021.
 {subject:'cs',code:'9608',year:'20',session:'w',components:['11','12','13','21','22','23','31','32','33','41','42','43'],resources:['qp','ms']},
 {subject:'cs',code:'9608',year:'19',session:'s',components:['11','12','13','21','22','23','31','32','33','41','42','43'],resources:['qp','ms']},
 {subject:'cs',code:'9608',year:'19',session:'w',components:['11','12','13','21','22','23','31','32','33','41','42','43'],resources:['qp','ms']},
 {subject:'cs',code:'9608',year:'18',session:'s',components:['11','12','13','21','22','23','31','32','33','41','42','43'],resources:['qp','ms']},
 {subject:'cs',code:'9608',year:'18',session:'w',components:['11','12','13','21','22','23','31','32','33','41','42','43'],resources:['qp','ms']},
 {subject:'cs',code:'9608',year:'17',session:'s',components:['11','12','13','21','22','23','31','32','33','41','42','43'],resources:['qp','ms']},
 {subject:'cs',code:'9608',year:'17',session:'w',components:['11','12','13','21','22','23','31','32','33','41','42','43'],resources:['qp','ms']},
 {subject:'cs',code:'9608',year:'16',session:'s',components:['11','12','13','21','22','23','31','32','33','41','42','43'],resources:['qp','ms']},
 {subject:'cs',code:'9608',year:'16',session:'w',components:['11','12','13','21','22','23','31','32','33','41','42','43'],resources:['qp','ms']}

];
for(const manifest of MANIFESTS){
 for(const component of manifest.components){
  const title=SUBJECTS[manifest.subject].components.find(([code])=>code===component)?.[1]||'Examination paper';
  const record={subject:manifest.subject,code:manifest.code,year:manifest.year,session:manifest.session,component,title,source:'PapaCambridge'};
  for(const kind of manifest.resources){
   const filename=manifest.code+'_'+manifest.session+manifest.year+'_'+kind+'_'+component+'.pdf';
   record[kind]=ASKZ_FILE_OVERRIDES[filename]||DIRECT_FILE_OVERRIDES[filename]||PAPACAMBRIDGE_BASE+filename;
   if(ASKZ_FILE_OVERRIDES[filename])record.source='AskZ';
   else if(DIRECT_FILE_OVERRIDES[filename])record.source='Dynamic Papers';
  }
  if(manifest.inserts?.includes(component)){
   const insertFilename=manifest.code+'_'+manifest.session+manifest.year+'_in_'+component+'.pdf';
   record.insert=ASKZ_FILE_OVERRIDES[insertFilename]||PAPACAMBRIDGE_BASE+insertFilename;
   if(ASKZ_FILE_OVERRIDES[insertFilename])record.source='AskZ';
  }
  const prereleaseFilename=manifest.code+'_'+manifest.session+manifest.year+'_pm_'+component+'.pdf';
  if(DIRECT_FILE_OVERRIDES[prereleaseFilename]){record.prerelease=DIRECT_FILE_OVERRIDES[prereleaseFilename];record.source='Dynamic Papers';}
  CATALOGUE.push(record);
 }
}
if (typeof window !== 'undefined') window.StudyHubPaperCatalogue = CATALOGUE;

const $=id=>document.getElementById(id);
function updateComponents(){const subject=$('subject').value,year=$('year').value.trim(),session=$('session').value,select=$('component');document.body.dataset.subject=subject;const available=[...new Set(CATALOGUE.filter(p=>p.subject===subject&&(!/^\d{2}$/.test(year)||p.year===year)&&p.session===session).map(p=>p.component))];const options=SUBJECTS[subject].components.filter(([code])=>available.includes(code));select.innerHTML='<option value="all">All available papers</option>'+options.map(([code,label])=>'<option value="'+code+'">'+code+' · '+label+'</option>').join('');select.disabled=options.length===0;}
function resourceLinks(p){const docs=[['qp','Open question paper'],['ms','Open marking scheme'],['insert','Open insert'],['prerelease','Open pre-release material']];return docs.filter(([key])=>Boolean(p[key])).map(([key,label])=>'<a class="pp-doc '+(key==='qp'?'primary':'')+'" data-resource="'+key+'" href="'+p[key]+'" target="_blank" rel="noopener noreferrer" aria-label="Open '+label.toLowerCase()+' PDF">'+label+' ↗</a>').join('');}
function search(e){if(e)e.preventDefault();const subject=$('subject').value,year=$('year').value.trim(),session=$('session').value,component=$('component').value;const s=SUBJECTS[subject];if(!/^\d{2}$/.test(year)){$('year').setAttribute('aria-invalid','true');$('result-summary').textContent='Enter the last two digits of the year, for example 24.';$('results').innerHTML='<div class="pp-empty"><h3>Check the year</h3><p>Please enter exactly two digits, such as 24 for 2024.</p></div>';$('year').focus();return;}$('year').removeAttribute('aria-invalid');
 const selectedCode=subject==='cs'&&Number(year)<21?'9608':s.code;
 const matches=CATALOGUE.filter(p=>p.subject===subject&&p.code===selectedCode&&p.year===year&&p.session===session&&(component==='all'||p.component===component)&&Boolean(p.qp));
 const sessionLabel={s:'May / June',w:'October / November',m:'February / March',spec:'Specimen'}[session];
 $('result-summary').textContent=s.label+' · '+selectedCode+' · 20'+year+' · '+sessionLabel+' · '+(component==='all'?'All components':'Component '+component);
 const sessionCode={s:'M/J',w:'O/N',m:'F/M',spec:'Specimen'}[session];
 const officialCards=matches.map(p=>'<article class="pp-result" data-subject="'+p.subject+'"><div class="pp-result-top"><div><div class="pp-code">'+p.code+' / '+p.component+'</div><h3>'+p.title+'</h3></div><span class="pp-pill">'+sessionCode+' 20'+p.year+'</span></div><p>'+(p.source==='Dynamic Papers'?'Dynamic Papers · verified direct PDF files':p.source==='AskZ'?'AskZ · verified direct PDF files':'PapaCambridge · direct PDF files')+'</p><div class="pp-docs">'+resourceLinks(p)+'</div></article>').join('');
 const noDirect=matches.length?'':'<div class="pp-empty"><h3>No verified direct PDF for this selection yet</h3><p>StudyHub only lists a paper when it has a verified direct PDF URL. We will not send you to an archive page, folder, search result, sign-in screen or unverified redirect instead. Try another component or session, or check with your teacher for school-access resources.</p></div>';
 $('results').innerHTML=officialCards+noDirect+(subject==='cs'&&Number(year)<21?'<div class="pp-notice pp-legacy-note"><strong>Older syllabus notice:</strong> These Computer Science papers use the retired Cambridge 9608 syllabus (before 2021). They are provided for historical practice and may not match the current 9618 syllabus.</div>':'');
 $('result-summary').textContent+=' · '+matches.length+' component'+(matches.length===1?'':'s')+' with verified direct PDFs';
}
document.addEventListener('DOMContentLoaded',()=>{if(!$('finder'))return;const requestedSubject=window.location&&new URLSearchParams(window.location.search).get('subject');if(SUBJECTS[requestedSubject])$('subject').value=requestedSubject;updateComponents();$('subject').addEventListener('change',updateComponents);$('year').addEventListener('input',updateComponents);$('session').addEventListener('change',updateComponents);$('finder').addEventListener('submit',search);search();});
})();