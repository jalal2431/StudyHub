(function(){
"use strict";
var CFG=window.ASP_CONFIG||{},KEY="studyhub-workload-v1",OWNER="studyhub-workload-owner";
var client=null,user=null,busy=false,queued=false,timer=null,suppress=false,pendingUser=null;
var $=function(id){return document.getElementById(id);};
var status=function(message,kind){var el=$("wl-cloud-status");if(el){el.textContent=message;el.className="wl-cloud-status "+(kind||"");}};
var localState=function(){return window.StudyHubWorkload?window.StudyHubWorkload.getState():{version:1,progress:{},mistakes:[],deletedMistakes:[]};};
var Core=window.StudyHubWorkloadCore;
if(!Core)throw new Error("Workload sync merge engine did not load.");
var clean=Core.clean,empty=Core.empty,merge=Core.merge;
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
 if($("wl-auth-signout"))$("wl-auth-signout").disabled=busy;
 if($("wl-cloud-retry"))$("wl-cloud-retry").disabled=busy;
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
async function reconcile(uid,initial){
 var candidate=clean(initial),merged;
 for(var i=0;i<5;i++){
  merged=await writeMerged(uid,candidate);
  var latest=localState(),combined=merge(merged,latest);
  if(JSON.stringify(combined)===JSON.stringify(merged))return merged;
  candidate=combined;
 }
 return await writeMerged(uid,candidate);
}
async function syncAccount(u){
 if(!u)return;
 if(busy){pendingUser=u;return;}
 busy=true;user=u;paintAccount();status("Checking your saved progress…","pending");
 try{
  var owner=localStorage.getItem(OWNER),local=localState(),allowLocal=!owner||owner===u.id;
  if(!allowLocal)local={version:1,progress:{},mistakes:[],deletedMistakes:[]};
  var merged=await reconcile(u.id,allowLocal?local:{version:1,progress:{},mistakes:[],deletedMistakes:[]});
  suppress=true;
  try{window.StudyHubWorkload.replaceState(merged);localStorage.setItem(OWNER,u.id);}
  finally{suppress=false;}
  status("Synced. Your progress and Mistake Bank are saved to your account.","good");
 }catch(e){status("Cloud sync failed: "+friendly(e)+" Your browser copy is still safe.","error");}
 finally{busy=false;paintAccount();if(pendingUser){var next=pendingUser;pendingUser=null;syncAccount(next);}else if(queued){queued=false;schedule();}}
}
async function persist(){
 if(!user||busy||suppress)return;
 busy=true;status("Syncing latest changes…","pending");
 try{
  var merged=await reconcile(user.id,localState());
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
  var r=await client.auth.signUp({email:email,password:password,options:{emailRedirectTo:new URL("../../index.html",location.href).href}});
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
