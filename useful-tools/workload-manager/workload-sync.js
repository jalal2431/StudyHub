(function(){
"use strict";
var CFG=window.ASP_CONFIG||{},KEY="studyhub-workload-v1",OWNER="studyhub-workload-owner";
var client=null,user=null,busy=false,queued=false,timer=null,suppress=false;
var $=function(id){return document.getElementById(id);};
var status=function(message,kind){var el=$("wl-cloud-status");if(el){el.textContent=message;el.className="wl-cloud-status "+(kind||"");}};
var localState=function(){return window.StudyHubWorkload?window.StudyHubWorkload.getState():{version:1,progress:{},mistakes:[],deletedMistakes:[]};};
var clean=function(v){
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
};
var empty=function(s){return !Object.keys(s.progress).length&&!s.mistakes.length&&!s.deletedMistakes.length;};
function merge(a,b){
 a=clean(a);b=clean(b);
 var out=clean({version:1,progress:{},mistakes:[],deletedMistakes:[]});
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
 return out;
}
async function readRemote(uid){
 var r=await client.from("workload_snapshots").select("payload,updated_at").eq("user_id",uid).maybeSingle();
 if(r.error)throw r.error;return r.data||null;
}
async function writeMerged(uid,local){
 for(var attempt=0;attempt<6;attempt++){
  var remote=await readRemote(uid);
  var merged=merge(remote&&remote.payload||{},local);
  if(empty(merged)&&!remote)return merged;
  var stamp=new Date(Date.now()+attempt+1).toISOString();
  if(!remote){
   var ins=await client.from("workload_snapshots").insert({user_id:uid,payload:merged,updated_at:stamp}).select("updated_at").maybeSingle();
   if(!ins.error)return merged;
   if(ins.error.code==="23505")continue;
   throw ins.error;
  }
  var upd=await client.from("workload_snapshots").update({payload:merged,updated_at:stamp}).eq("user_id",uid).eq("updated_at",remote.updated_at).select("updated_at").maybeSingle();
  if(upd.error)throw upd.error;
  if(upd.data)return merged;
 }
 throw new Error("Another device is updating this account. Please retry sync in a moment.");
}
function localHasData(s){return !empty(clean(s));}
function paintAccount(){
 var logged=!!user;
 $("wl-account-guest").hidden=logged;
 $("wl-account-user").hidden=!logged;
 if(logged){$("wl-account-email").textContent=user.email||"Signed in";status("Connected to your StudyHub account.","good");}
}
function friendly(e){
 var m=String(e&&e.message||e||"");
 if(/invalid login/i.test(m))return "That email and password do not match an account.";
 if(/email not confirmed/i.test(m))return "Please confirm your email from your inbox before logging in.";
 if(/already registered/i.test(m))return "An account with this email already exists. Try logging in.";
 if(/password.*(length|characters|short)/i.test(m))return "Choose a longer password (at least 8 characters).";
 if(/failed to fetch|network/i.test(m))return "Can't reach Supabase. Check your internet connection.";
 return m||"Something went wrong. Please try again.";
}
async function syncAccount(u){
 if(!u||busy)return;
 busy=true;user=u;paintAccount();status("Checking your saved progress…","pending");
 try{
  var owner=localStorage.getItem(OWNER),local=localState(),allowLocal=!owner||owner===u.id;
  if(!allowLocal)local={version:1,progress:{},mistakes:[],deletedMistakes:[]};
  var merged=await writeMerged(u.id,allowLocal?local:{version:1,progress:{},mistakes:[],deletedMistakes:[]});
  suppress=true;
  try{window.StudyHubWorkload.replaceState(merged);localStorage.setItem(OWNER,u.id);}
  finally{suppress=false;}
  status("Synced. Your progress and Mistake Bank are saved to your account.","good");
 }catch(e){status("Cloud sync failed: "+friendly(e)+" Your browser copy is still safe.","error");}
 finally{busy=false;paintAccount();}
}
async function persist(){
 if(!user||busy||suppress)return;
 busy=true;status("Syncing latest changes…","pending");
 try{
  var merged=await writeMerged(user.id,localState());
  suppress=true;
  try{window.StudyHubWorkload.replaceState(merged);localStorage.setItem(OWNER,user.id);}
  finally{suppress=false;}
  status("All changes saved to your account.","good");
 }catch(e){status("Couldn't sync: "+friendly(e)+" Your local changes are safe.","error");}
 finally{busy=false;if(queued){queued=false;schedule();}}
}
function schedule(){if(!user||suppress)return;queued=true;clearTimeout(timer);timer=setTimeout(function(){if(busy)return;queued=false;persist();},1200);}
window.addEventListener("studyhub-workload-local-change",function(){if(user&&!suppress)schedule();});
window.addEventListener("storage",function(e){if(e.key===KEY&&user&&!suppress)schedule();});
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible"&&user)schedule();});
window.addEventListener("online",function(){if(user)schedule();});
async function init(){
 if(!CFG.SUPABASE_URL||!CFG.SUPABASE_ANON_KEY||!window.supabase||!window.supabase.createClient){
  status("Cloud saving unavailable on this copy. Progress is saved on this browser.","warn");return;
 }
 try{
  client=window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY,{auth:{flowType:"pkce",persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  client.auth.onAuthStateChange(function(event,session){
   setTimeout(function(){
    if(event==="SIGNED_OUT"){user=null;paintAccount();status("Signed out. Progress remains saved on this browser.","");return;}
    if(session&&session.user)syncAccount(session.user);
   },0);
  });
  var r=await client.auth.getSession();
  if(r.error)throw r.error;
  if(r.data&&r.data.session&&r.data.session.user)await syncAccount(r.data.session.user);
  else{paintAccount();status("Guest mode. Sign in to sync progress across devices.","");}
 }catch(e){status("Cloud setup error: "+friendly(e),"error");}
}
$("wl-auth-signin").addEventListener("submit",async function(e){
 e.preventDefault();if(!client)return;
 var email=$("wl-auth-email").value.trim(),password=$("wl-auth-password").value;
 var btn=$("wl-auth-login");btn.disabled=true;status("Signing in…","pending");
 try{var r=await client.auth.signInWithPassword({email:email,password:password});if(r.error)throw r.error;}
 catch(err){status(friendly(err),"error");}
 finally{btn.disabled=false;}
});
$("wl-auth-signup").addEventListener("click",async function(){
 if(!client)return;
 var email=$("wl-auth-email").value.trim(),password=$("wl-auth-password").value;
 if(!email||password.length<8){status("Enter your email and a password of at least 8 characters.","warn");return;}
 var btn=$("wl-auth-signup");btn.disabled=true;status("Creating account…","pending");
 try{
  var r=await client.auth.signUp({email:email,password:password,options:{emailRedirectTo:location.origin+location.pathname}});
  if(r.error)throw r.error;
  if(r.data.session&&r.data.session.user)await syncAccount(r.data.session.user);
  else status("Account created. Check your email to confirm it, then return here and log in.","good");
 }catch(err){status(friendly(err),"error");}
 finally{btn.disabled=false;}
});
$("wl-auth-signout").addEventListener("click",async function(){
 if(!client)return;var b=$("wl-auth-signout");b.disabled=true;
 try{if(user)await persist();var r=await client.auth.signOut();if(r.error)throw r.error;user=null;paintAccount();status("Signed out. This browser still has its local copy.","");}
 catch(e){status(friendly(e),"error");}
 finally{b.disabled=false;}
});
$("wl-cloud-retry").addEventListener("click",function(){if(user)syncAccount(user);else init();});
paintAccount();init();
})();
