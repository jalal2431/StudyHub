(function(){
"use strict";
var DATA=window.StudyHubTimerPresets;
if(!DATA)throw new Error("Study Timer duration data did not load.");
var KEY="studyhub-study-timer-v1";
var $=function(id){return document.getElementById(id);};
var state=loadState();
var tickHandle=null;
function fresh(){return {version:1,mode:"focus",theme:"cozy",notifications:false,paperSubject:"maths",paperId:"p1",history:[],timer:{mode:"focus",status:"idle",label:"Focus session",durationMs:25*60000,remainingMs:25*60000,deadlineAt:null,elapsedMs:0,startedAt:null}};}
function validTimer(t){
 return t&&["focus","paper","stopwatch"].includes(t.mode)&&["idle","running","paused","complete"].includes(t.status)&&Number.isFinite(t.durationMs)&&t.durationMs>=0&&Number.isFinite(t.remainingMs)&&Number.isFinite(t.elapsedMs);
}
function loadState(){
 try{
  var saved=JSON.parse(localStorage.getItem(KEY)||"null");
  if(!saved||saved.version!==1||!validTimer(saved.timer))return fresh();
  var clean=fresh();
  clean.mode=["focus","paper","stopwatch"].includes(saved.mode)?saved.mode:"focus";
  clean.theme=saved.theme==="cool"?"cool":"cozy";
  clean.notifications=!!saved.notifications;
  clean.paperSubject=DATA.subjects[saved.paperSubject]?saved.paperSubject:"maths";
  clean.paperId=DATA.subjects[clean.paperSubject].papers.some(function(p){return p.id===saved.paperId;})?saved.paperId:DATA.subjects[clean.paperSubject].papers[0].id;
  clean.history=Array.isArray(saved.history)?saved.history.filter(function(x){return x&&Number.isFinite(x.completedAt)&&Number.isFinite(x.durationMs)&&typeof x.label==="string";}).slice(-20):[];
  clean.timer={
   mode:saved.timer.mode,status:saved.timer.status,label:String(saved.timer.label||"Study session").slice(0,120),
   durationMs:Math.min(Math.max(saved.timer.durationMs,0),12*60*60*1000),
   remainingMs:Math.min(Math.max(saved.timer.remainingMs,0),12*60*60*1000),
   deadlineAt:Number.isFinite(saved.timer.deadlineAt)?saved.timer.deadlineAt:null,
   elapsedMs:Math.min(Math.max(saved.timer.elapsedMs,0),24*60*60*1000),
   startedAt:Number.isFinite(saved.timer.startedAt)?saved.timer.startedAt:null
  };
  return clean;
 }catch(e){return fresh();}
}
function save(){
 try{localStorage.setItem(KEY,JSON.stringify(state));$("tm-save-status").textContent="Saved on this device";}
 catch(e){$("tm-save-status").textContent="Local storage unavailable";}
}
function pad(n){return String(n).padStart(2,"0");}
function formatTime(ms){
 var seconds=Math.max(0,Math.ceil(ms/1000)),h=Math.floor(seconds/3600),m=Math.floor((seconds%3600)/60),s=seconds%60;
 return h>0?pad(h)+":"+pad(m)+":"+pad(s):pad(m)+":"+pad(s);
}
function formatDuration(ms){
 var minutes=Math.round(ms/60000),h=Math.floor(minutes/60),m=minutes%60;
 return h>0?(m?h+"h "+m+"m":h+"h"):m+"m";
}
function dayKey(ts){
 var d=new Date(ts);return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
}
function historyStats(){
 var today=dayKey(Date.now()),items=state.history.filter(function(x){return dayKey(x.completedAt)===today&&x.mode!=="stopwatch";});
 return {minutes:Math.round(items.reduce(function(a,x){return a+x.durationMs;},0)/60000),sessions:items.length,longest:items.reduce(function(a,x){return Math.max(a,x.durationMs);},0)};
}
function renderStats(){
 var s=historyStats();
 $("tm-stat-focus").textContent=formatDuration(s.minutes*60000);
 $("tm-stat-sessions").textContent=String(s.sessions);
 $("tm-stat-longest").textContent=s.longest?formatDuration(s.longest):"—";
 $("tm-history-count").textContent=state.history.length+" completed";
 $("tm-history").innerHTML=state.history.length?state.history.slice().reverse().slice(0,6).map(function(x){
  var d=new Date(x.completedAt);
  return '<li><span><b>'+escapeHtml(x.label)+'</b><small>'+d.toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})+'</small></span><strong>'+formatDuration(x.durationMs)+'</strong></li>';
 }).join(""):'<li class="tm-empty-history">Completed focus and paper sessions will appear here.</li>';
}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function isActive(){return state.timer.status==="running"||state.timer.status==="paused";}
function canReplace(){
 if(!isActive())return true;
 return window.confirm("Reset the current timer before changing its mode or duration?");
}
function resetTimer(mode,label,durationMs){
 state.timer={mode:mode,status:"idle",label:label,durationMs:durationMs,remainingMs:durationMs,deadlineAt:null,elapsedMs:0,startedAt:null};
 save();render();
}
function switchMode(mode){
 if(!["focus","paper","stopwatch"].includes(mode)||mode===state.mode)return;
 if(!canReplace()){render();return;}
 state.mode=mode;
 if(mode==="focus"){
  resetTimer("focus","Focus session",25*60000);
 }else if(mode==="paper"){
  applyPaperPreset(true);
 }else{
  resetTimer("stopwatch","Stopwatch",0);
 }
 render();
}
function startOrPause(){
 var t=state.timer;
 if(t.mode==="stopwatch"){
  if(t.status==="running"){t.elapsedMs=Math.max(0,t.elapsedMs+Date.now()-t.startedAt);t.startedAt=null;t.status="paused";}
  else{t.startedAt=Date.now();t.status="running";}
  save();render();return;
 }
 if(t.status==="running"){
  t.remainingMs=Math.max(0,t.deadlineAt-Date.now());t.deadlineAt=null;t.status="paused";
 }else{
  if(t.status==="complete"){t.remainingMs=t.durationMs;t.status="idle";}
  if(t.remainingMs<=0){render();return;}
  t.deadlineAt=Date.now()+t.remainingMs;t.status="running";
 }
 save();render();
}
function reset(){
 var t=state.timer;
 t.status="idle";t.remainingMs=t.durationMs;t.deadlineAt=null;t.elapsedMs=0;t.startedAt=null;
 save();render();
}
function completeCountdown(){
 var t=state.timer;
 if(t.status!=="running"||t.mode==="stopwatch")return;
 t.status="complete";t.remainingMs=0;t.deadlineAt=null;
 state.history.push({mode:t.mode,label:t.label,durationMs:t.durationMs,completedAt:Date.now()});
 state.history=state.history.slice(-20);
 save();render();
 if(state.notifications&&"Notification" in window&&Notification.permission==="granted"){
  try{new Notification("Study session complete",{body:t.label+" · "+formatDuration(t.durationMs)+" completed."});}catch(e){}
 }
}
function tick(){
 var t=state.timer;
 if(t.status==="running"){
  if(t.mode==="stopwatch"){t.elapsedMs=Math.max(0,t.elapsedMs+0);var elapsed=t.elapsedMs+(Date.now()-t.startedAt);$("tm-time").textContent=formatTime(elapsed);$("tm-dial").style.setProperty("--progress",((elapsed%3600000)/3600000*100)+"%");$("tm-status").textContent="Stopwatch running";}
  else{t.remainingMs=Math.max(0,t.deadlineAt-Date.now());if(t.remainingMs<=0){completeCountdown();return;}updateCountdownDisplay();}
 }
}
function updateCountdownDisplay(){
 var t=state.timer,progress=t.durationMs?((t.durationMs-t.remainingMs)/t.durationMs)*100:0;
 $("tm-time").textContent=formatTime(t.remainingMs);
 $("tm-dial").style.setProperty("--progress",Math.max(0,Math.min(100,progress))+"%");
 $("tm-status").textContent=t.status==="running"?"In progress":t.status==="paused"?"Paused":t.status==="complete"?"Completed":"Ready when you are";
}
function render(){
 var t=state.timer;
 document.body.dataset.theme=state.theme;
 document.querySelectorAll("[data-mode]").forEach(function(b){b.classList.toggle("active",b.dataset.mode===state.mode);b.setAttribute("aria-pressed",b.dataset.mode===state.mode?"true":"false");});
 $("tm-focus-panel").hidden=state.mode!=="focus";
 $("tm-paper-panel").hidden=state.mode!=="paper";
 $("tm-stopwatch-panel").hidden=state.mode!=="stopwatch";
 $("tm-phase").textContent=t.mode==="paper"?"FULL PAPER PRACTICE":t.mode==="stopwatch"?"STOPWATCH":"FOCUS SESSION";
 $("tm-session-label").textContent=t.label;
 if(t.mode==="stopwatch"){
  var elapsed=t.elapsedMs+(t.status==="running"&&t.startedAt?Date.now()-t.startedAt:0);
  $("tm-time").textContent=formatTime(elapsed);
  $("tm-status").textContent=t.status==="running"?"Stopwatch running":t.status==="paused"?"Paused":"Ready when you are";
  $("tm-dial").style.setProperty("--progress",((elapsed%3600000)/3600000*100)+"%");
 }else{
  if(t.status==="running")t.remainingMs=Math.max(0,t.deadlineAt-Date.now());
  updateCountdownDisplay();
 }
 $("tm-start").textContent=t.status==="running"?"Pause":t.status==="paused"?"Resume":t.status==="complete"?"Start again":"Start";
 $("tm-reset").disabled=t.status==="idle"&&(t.mode==="stopwatch"?t.elapsedMs===0:t.remainingMs===t.durationMs);
 $("tm-notify").checked=state.notifications;
 $("tm-theme-cozy").classList.toggle("active",state.theme==="cozy");
 $("tm-theme-cool").classList.toggle("active",state.theme==="cool");
 renderStats();
}
function setFocusDuration(minutes,label){
 if(!canReplace())return;
 var ms=minutes*60000;
 if(!Number.isInteger(minutes)||minutes<1||minutes>720){$("tm-custom-error").textContent="Choose a duration from 1 to 720 minutes.";return;}
 $("tm-custom-error").textContent="";
 $("tm-custom-hours").value=String(Math.floor(minutes/60));
 $("tm-custom-minutes").value=String(minutes%60);
 resetTimer("focus",label||"Focus session",ms);
}
function fillPaperOptions(){
 var subject=$("tm-paper-subject").value,group=DATA.subjects[subject];
 $("tm-paper-choice").innerHTML=group.papers.map(function(p){return '<option value="'+escapeHtml(p.id)+'">'+escapeHtml(p.label)+'</option>';}).join("");
}
function selectedPaper(){
 var group=DATA.subjects[$("tm-paper-subject").value];
 return group.papers.find(function(p){return p.id===$("tm-paper-choice").value;})||group.papers[0];
}
function updatePaperInfo(){
 var subject=$("tm-paper-subject").value,group=DATA.subjects[subject],paper=selectedPaper();
 $("tm-paper-duration").textContent="Official duration · "+formatDuration(paper.minutes*60000);
 $("tm-paper-source").href=group.source;
 $("tm-paper-source").textContent="Cambridge "+group.code+" syllabus ("+group.syllabus+") ↗";
}
function applyPaperPreset(skipConfirm){
 if(!skipConfirm&&!canReplace())return;
 var subject=$("tm-paper-subject").value,group=DATA.subjects[subject],paper=selectedPaper();
 state.paperSubject=subject;state.paperId=paper.id;updatePaperInfo();
 resetTimer("paper",group.code+" · "+paper.label,paper.minutes*60000);
}
function toggleNotification(){
 if(!$("tm-notify").checked){state.notifications=false;save();render();return;}
 if(!("Notification" in window)){state.notifications=false;$("tm-notify-note").textContent="Browser notifications are not supported here.";render();return;}
 Notification.requestPermission().then(function(permission){
  state.notifications=permission==="granted";
  $("tm-notify-note").textContent=state.notifications?"A notification will appear when a countdown finishes.":"Notification permission was not granted.";
  save();render();
 }).catch(function(){state.notifications=false;$("tm-notify-note").textContent="Could not enable notifications.";render();});
}
function setTheme(theme){state.theme=theme==="cool"?"cool":"cozy";save();render();}
document.querySelectorAll("[data-mode]").forEach(function(b){b.addEventListener("click",function(){switchMode(b.dataset.mode);});});
document.querySelectorAll("[data-minutes]").forEach(function(b){b.addEventListener("click",function(){setFocusDuration(Number(b.dataset.minutes),b.dataset.label||"Focus session");});});
$("tm-custom-apply").addEventListener("click",function(){
 var h=Number($("tm-custom-hours").value)||0,m=Number($("tm-custom-minutes").value)||0;
 if(!Number.isInteger(h)||!Number.isInteger(m)||h<0||m<0||m>59||h>12||(h===0&&m===0)){ $("tm-custom-error").textContent="Enter a valid duration from 1 minute to 12 hours.";return;}
 setFocusDuration(h*60+m,"Custom focus session");
});
$("tm-start").addEventListener("click",startOrPause);
$("tm-reset").addEventListener("click",reset);
$("tm-paper-subject").addEventListener("change",function(){if(!canReplace()){ $("tm-paper-subject").value=state.paperSubject;return;}state.paperSubject=this.value;state.paperId=DATA.subjects[state.paperSubject].papers[0].id;fillPaperOptions();applyPaperPreset(true);});
$("tm-paper-choice").addEventListener("change",function(){if(!canReplace()){ $("tm-paper-choice").value=state.paperId;return;}state.paperId=this.value;applyPaperPreset(true);});
$("tm-notify").addEventListener("change",toggleNotification);
$("tm-theme-cozy").addEventListener("click",function(){setTheme("cozy");});
$("tm-theme-cool").addEventListener("click",function(){setTheme("cool");});
$("tm-history-clear").addEventListener("click",function(){if(!state.history.length)return;if(!window.confirm("Clear completed session history on this device?"))return;state.history=[];save();renderStats();});
$("tm-custom-hours").value=String(Math.floor((state.timer.durationMs/60000)/60));$("tm-custom-minutes").value=String(Math.floor(state.timer.durationMs/60000)%60);
$("tm-paper-subject").innerHTML=Object.keys(DATA.subjects).map(function(k){return '<option value="'+k+'">'+escapeHtml(DATA.subjects[k].name)+'</option>';}).join("");
$("tm-paper-subject").value=state.paperSubject;fillPaperOptions();$("tm-paper-choice").value=state.paperId;updatePaperInfo();
if(state.timer.status==="running"&&state.timer.mode!=="stopwatch"&&state.timer.deadlineAt<=Date.now())completeCountdown();
else render();
tickHandle=window.setInterval(tick,250);
document.addEventListener("visibilitychange",tick);
window.addEventListener("beforeunload",save);
})();
