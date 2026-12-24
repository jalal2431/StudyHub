/* M1 Chapter 5 (Energy, work and power) interactive tools. Uses window.MP (tex) from chapter.js.
   window.MPW exposes the pure functions so the tests can compare them with independent numerics (Newton's second law plus
   suvat, and time-stepped simulation). g = 10, smooth pulleys, light strings, one coefficient of friction. */
(function(){
const $=id=>document.getElementById(id);
const MP=window.MP||{tex:()=>{}};
function ready(fn){if(document.readyState!=='loading')fn();else window.addEventListener('DOMContentLoaded',fn);}
const g3=v=>{if(!isFinite(v))return '\u221e';const s=String(+Number(v).toPrecision(3));return s==='-0'?'0':s;};
const set=(id,html)=>{const e=$(id);if(!e)return;e.innerHTML=html;MP.tex(e);};
const lab=(id,v)=>{const e=$(id);if(e)e.textContent=v;};
const svgSet=(id,h)=>{const e=$(id);if(e)e.innerHTML=h;};
const N={};window.MPW=N;
const G=10,EPS=1e-9,rad=d=>d*Math.PI/180;

/* ================= pure functions ================= */
N.work=(F,d,th)=>F*d*Math.cos(rad(th));
// rope force F up a slope (angle th), friction f opposing motion up the slope, distance d from rest
N.ledger=(m,th,d,F,f)=>{const Wr=F*d,Wg=-m*G*Math.sin(rad(th))*d,Wf=-f*d,net=Wr+Wg+Wf;return {Wr,Wg,Wf,Wn:0,net,v:net>0?Math.sqrt(2*net/m):0,h:d*Math.sin(rad(th))};};
// released from rest, slides L down a slope with friction f
N.slide=(m,L,th,f)=>{const pe=m*G*L*Math.sin(rad(th)),wf=f*L,moves=m*G*Math.sin(rad(th))>f+EPS,ke=moves?pe-wf:0;return {pe,wf,ke,moves,v:Math.sqrt(2*ke/m)};};
// projected up a slope at speed u (friction f while moving)
N.ramp=(m,u,th,f)=>{const s=m*G*Math.sin(rad(th)),d=0.5*m*u*u/(s+f),slides=s>f+EPS,back=slides?Math.sqrt(2*(s-f)*d/m):0;return {d,slides,back,s};};
N.drop=(u,h)=>Math.sqrt(u*u+2*G*h);
// table particle M (mu), hanging particle m falls h from rest
N.pulleyE=(M,m,mu,h)=>{const drive=m*G,Fmax=mu*M*G;if(drive<=Fmax+EPS)return {rest:true,drive,Fmax};const gain=drive*h-Fmax*h,v=Math.sqrt(2*gain/(M+m)),a=(drive-Fmax)/(M+m);return {rest:false,gain,v,a,T:m*(G-a),drive,Fmax};};
N.pwr=(F,v)=>F*v;
N.car=(m,P,R,s,v)=>{const Fd=P/v,W=m*G*s,a=(Fd-R-W)/m,vmax=P/(R+W);return {Fd,W,a,vmax};};
N.cruise=(m,v,R,s,t)=>{const P0=R*v,Wt=P0*t,Fh=R+m*G*s,Ph=Fh*v,coast=0.5*m*v*v/Fh;return {P0,Wt,Fh,Ph,coast};};

N.CH=[
 {q:'A particle slides from rest down a smooth curved slide of known height. You need its speed at the bottom.',a:0,why:'The reaction does no work, the path is curved, and there is no time or constant acceleration. The work-energy equation uses only the height: \\(\\tfrac12v^2=gh\\). Suvat cannot be used because the acceleration changes along the curve.'},
 {q:'A \\(2\\) kg particle on a smooth horizontal table is pulled by a constant \\(10\\) N force from rest. You need the <b>time</b> to reach \\(6\\) m s\\(^{-1}\\).',a:1,why:'Time is asked for, and the force is constant, so \\(a=F/m=5\\) and \\(v=at\\) gives \\(t=1.2\\) s. Energy has no time in it.'},
 {q:'A car\u2019s engine works at a constant power. You need the acceleration at the instant its speed is \\(20\\) m s\\(^{-1}\\).',a:2,why:'Find the driving force \\(F=P/v\\), then use \\(F-R=ma\\). The acceleration is not constant, so suvat is out, and energy gives no instantaneous acceleration.'},
 {q:'A \\(2\\) kg block is released from rest on a rough slope and slides \\(6\\) m. Its speed after \\(6\\) m is needed.',a:0,why:'A distance and a speed are involved and the time is not asked for. Work-energy: KE gained \\(=\\) PE lost \\(-\\) work against friction. Newton and suvat would also work for constant forces, but the energy route needs fewer steps.'},
 {q:'A car coasts up a hill with its engine switched off. You need the distance it travels before it stops.',a:0,why:'Distance and speeds are involved: KE lost \\(=\\) (resistance \\(+\\) weight component) \\(\\times\\) distance. A single energy equation does it.'}];
N.CHO=['The work-energy equation','Newton\u2019s second law, then suvat','\\(P=Fv\\), then Newton\u2019s second law'];
N.DET=[
 {w:'A \\(2\\) kg ball moves at \\(5\\) m s\\(^{-1}\\). Working: "\\(\\text{KE}=\\tfrac12\\times2\\times5=5\\) J."',o:['Forgot to square the speed','Used the wrong mass','Forgot the half','Used the wrong units'],a:0,fix:'\\(\\text{KE}=\\tfrac12mv^2=\\tfrac12\\times2\\times25=25\\) J.'},
 {w:'A \\(3\\) kg block slides \\(5\\) m down a smooth slope at \\(30^\\circ\\) from rest. Working: "PE lost \\(=3\\times10\\times5=150\\) J."',o:['Used the distance along the slope as the height','Forgot the mass','Used the wrong value of \\(g\\)','Forgot the friction'],a:0,fix:'The vertical drop is \\(5\\sin30^\\circ=2.5\\) m, so PE lost \\(=3\\times10\\times2.5=75\\) J.'},
 {w:'A \\(2\\) kg particle slides \\(6\\) m down a \\(30^\\circ\\) slope from rest, friction \\(4\\) N. Working: "\\(\\tfrac12(2)v^2=60+24=84\\)."',o:['Added the work against friction instead of subtracting it','Used the wrong PE','Forgot to square \\(v\\)','Used the wrong mass'],a:0,fix:'Friction removes energy: \\(\\tfrac12(2)v^2=60-24=36\\), so \\(v=6\\) m s\\(^{-1}\\).'},
 {w:'A car with engine power \\(24\\) kW has a driving force of \\(1200\\) N. Working: "\\(v=\\dfrac{P}{F}=\\dfrac{24}{1200}=0.02\\) m s\\(^{-1}\\)."',o:['Did not convert kilowatts to watts','Used the wrong formula','Divided the wrong way round','Forgot the resistance'],a:0,fix:'\\(P=24\\,000\\) W, so \\(v=\\dfrac{24\\,000}{1200}=20\\) m s\\(^{-1}\\).'},
 {w:'A car works at constant power. At \\(10\\) m s\\(^{-1}\\) its acceleration is \\(1.2\\) m s\\(^{-2}\\). Working: "After \\(5\\) s the speed is \\(10+1.2\\times5=16\\) m s\\(^{-1}\\)."',o:['Used a constant-acceleration equation although the acceleration falls as the speed rises','Used the wrong initial speed','Forgot to convert the units','Used the wrong time'],a:0,fix:'At constant power \\(F=P/v\\) falls as \\(v\\) rises, so the acceleration is not constant. The speed after \\(5\\) s is less than \\(16\\).'},
 {w:'A car climbs a hill at a steady \\(20\\) m s\\(^{-1}\\). Working: "The speed is constant so the net force is zero, so the driving force is zero, so \\(P=0\\)."',o:['Confused net force with driving force: the driving force balances resistance plus the weight component','Used the wrong speed','Forgot the units of power','Used the wrong formula'],a:0,fix:'The <b>net</b> force is zero, not the driving force. For resistance \\(400\\) N and weight component \\(800\\) N, \\(F=1200\\) N and \\(P=1200\\times20=24\\,000\\) W.'}];
N.PR=[
 {q:'A stone of any mass is dropped from rest through \\(5\\) m with no air resistance. Predict its speed.',o:['5','7.07','10','25'],a:2,why:'\\(v=\\sqrt{2gh}=\\sqrt{100}=10\\) m s\\(^{-1}\\), for any mass.'},
 {q:'A \\(1\\) kg block slides from rest \\(10\\) m down a \\(30^\\circ\\) slope against a constant friction of \\(2\\) N. Predict its speed.',o:['10','7.75','5','4.47'],a:1,why:'PE lost \\(=1\\times10\\times5=50\\) J; friction work \\(=2\\times10=20\\) J; \\(\\tfrac12v^2=30\\), so \\(v=\\sqrt{60}=7.75\\).'},
 {q:'A ball is thrown from the top of a \\(15\\) m cliff at \\(10\\) m s\\(^{-1}\\) in an <b>unknown direction</b>. Predict its speed on reaching the ground.',o:['It depends on the angle','15','20','25'],a:2,why:'Energy depends only on the height change and the starting speed: \\(v^2=100+2(10)(15)=400\\), so \\(v=20\\) m s\\(^{-1}\\) whatever the direction.'},
 {q:'A \\(5\\) kg particle on a rough table (\\(\\mu=0.2\\)) is joined over a smooth pulley to a hanging \\(3\\) kg particle, which falls \\(2\\) m from rest. Predict the speed.',o:['2','3.16','4.47','6.32'],a:1,why:'\\(60-0.2\\times50\\times2=\\tfrac12(8)v^2\\), so \\(v^2=10\\) and \\(v=3.16\\) m s\\(^{-1}\\).'}];

/* ================= svg helpers ================= */
const C={ac:'var(--ac)',ac2:'var(--ac2)',fg:'var(--fg)',mut:'var(--mut)',bad:'var(--bad,#c0392b)',ok:'var(--ok,#2e8b57)',warn:'var(--warn,#c47a00)'};
const T=(x,y,s,col,anc,sz)=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="${col||C.mut}" text-anchor="${anc||'start'}"${sz?` font-size="${sz}"`:''}>${s}</text>`;
const L=(x1,y1,x2,y2,col,w,dash)=>`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col||C.mut}" stroke-width="${w||1.2}"${dash?' stroke-dasharray="4 4"':''}/>`;
const D=(x,y,r,col)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${col||C.fg}"/>`;
function arrow(x1,y1,x2,y2,col,w){const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy);if(l<2)return '';const ux=dx/l,uy=dy/l,h=Math.min(9,l*.45),bx=x2-ux*h,by=y2-uy*h;return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${col}" stroke-width="${w||2.4}"/><polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${(bx-uy*h*.45).toFixed(1)},${(by+ux*h*.45).toFixed(1)} ${(bx+uy*h*.45).toFixed(1)},${(by-ux*h*.45).toFixed(1)}" fill="${col}"/>`;}
function panel(box,xr,yr,xl,yl){const mx=t=>box.x+(t-xr[0])/(xr[1]-xr[0])*box.w,my=v=>box.y+box.h-(v-yr[0])/(yr[1]-yr[0])*box.h;
  let s=`<rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" fill="none" stroke="${C.mut}" stroke-opacity=".35"/>`;
  if(yr[0]<0&&yr[1]>0)s+=L(box.x,my(0),box.x+box.w,my(0),C.mut,1);
  s+=T(box.x+box.w,box.y+box.h+12,xl,C.mut,'end',10)+T(box.x+3,box.y-4,yl,C.mut,'start',10);return {mx,my,s};}
const poly=(pts,col,w)=>`<polyline points="${pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" fill="none" stroke="${col}" stroke-width="${w||2.4}"/>`;
const niceRange=(lo,hi)=>{if(hi-lo<1e-9){lo-=1;hi+=1;}const pad=(hi-lo)*0.12;return [lo-pad,hi+pad];};
const sgn=v=>(v<0?'\u2212':'')+g3(Math.abs(v));
/* ---------- tool 1: work at an angle ---------- */
function workTool(){if(!$('wk-F'))return;
  const F=+$('wk-F').value,d=+$('wk-d').value,th=+$('wk-th').value;lab('wk-Fo',F+' N');lab('wk-do',d+' m');lab('wk-tho',th+'\u00b0');
  const W=N.work(F,d,th),c=Math.cos(rad(th)),par=F*c,perp=F*Math.sin(rad(th));
  const x0=70,y0=120,len=Math.min(300,d*30),ang=rad(th),fl=Math.max(20,F*1.6);
  let s=L(30,y0+14,420,y0+14,C.fg,1.5)+`<rect x="${x0}" y="${y0-26}" width="56" height="40" rx="3" fill="${C.ac}" fill-opacity=".85"/>`
   +arrow(x0+56,y0,x0+56+len,y0,C.mut,2)+T(x0+56+len/2,y0+34,'displacement '+d+' m',C.mut,'middle',10)
   +arrow(x0+28,y0-6,x0+28+fl*Math.cos(ang),y0-6-fl*Math.sin(ang),C.ok,3)+T(x0+28+fl*Math.cos(ang)+8,y0-6-fl*Math.sin(ang)+4,'F = '+F+' N',C.ok,'start',11)
   +(th>0&&th<90?L(x0+28+fl*Math.cos(ang),y0-6-fl*Math.sin(ang),x0+28+fl*Math.cos(ang),y0-6,C.mut,1,true)+T(x0+56+len,y0-10,'component along motion '+g3(par)+' N',C.ok,'end',10):'')
   +T(215,16,'W = F d cos\u03b8 = '+g3(W)+' J',C.fg,'middle',14);
  svgSet('wk-svg',s);
  set('wk-out','<p>Only the part of the force <b>along</b> the displacement does work: \\(F\\cos\\theta='+g3(par)+'\\) N. \\(W='+F+'\\times'+d+'\\times\\cos'+th+'^\\circ='+sgn(W)+'\\) J. The perpendicular part (\\('+g3(perp)+'\\) N) does no work.</p>'+(th===90?'<p><b>At \\(90^\\circ\\) the work done is zero</b>: a force at right angles to the motion (like the normal reaction on a sliding block) does no work.</p>':th>90?'<p>The angle is above \\(90^\\circ\\): the force opposes the motion and does <b>negative</b> work (like friction).</p>':''));}
/* ---------- tool 2: work ledger on a slope ---------- */
function ledgerTool(){if(!$('lg-m'))return;
  const m=+$('lg-m').value,th=+$('lg-th').value,d=+$('lg-d').value,F=+$('lg-F').value,f=+$('lg-f').value;lab('lg-mo',m+' kg');lab('lg-tho',th+'\u00b0');lab('lg-do',d+' m');lab('lg-Fo',F+' N');lab('lg-fo',f+' N');
  const r=N.ledger(m,th,d,F,f),items=[['rope',r.Wr,C.ok],['weight',r.Wg,C.bad],['friction',r.Wf,C.warn],['reaction',0,C.mut],['NET',r.net,C.ac2]];
  const mx=Math.max(10,...items.map(i=>Math.abs(i[1]))),x0=215,sc=170/mx;let s=L(x0,20,x0,200,C.mut,1);
  items.forEach((it,i)=>{const y=30+i*34,w=it[1]*sc;s+=`<rect x="${(w>=0?x0:x0+w).toFixed(1)}" y="${y}" width="${Math.abs(w).toFixed(1)}" height="22" fill="${it[2]}" fill-opacity="${it[0]==='NET'?1:.75}"/>`+T(10,y+16,it[0]==='NET'?'net work':'work by '+it[0],C.fg,'start',11)+T(w>=0?x0+w+6:x0+6,y+16,sgn(it[1])+' J',C.fg,'start',11);});
  svgSet('lg-svg',s);
  set('lg-out','<p>Work by the rope \\('+F+'\\times'+d+'='+sgn(r.Wr)+'\\) J. Weight: \\(-'+m+'\\times10\\times'+d+'\\sin'+th+'^\\circ='+sgn(r.Wg)+'\\) J (it acts against the upward motion; the height gained is \\('+g3(r.h)+'\\) m). Friction: \\(-'+f+'\\times'+d+'='+sgn(r.Wf)+'\\) J. The normal reaction does \\(0\\).</p><p><b>Net work \\(='+sgn(r.net)+'\\) J \\(=\\) change in kinetic energy</b>'+(r.net>0?', so \\(\\tfrac12('+m+')v^2='+g3(r.net)+'\\) and \\(v='+g3(r.v)+'\\) m s\\(^{-1}\\) (from rest).':', which is not positive: the box would not move from rest with these forces.')+'</p>');}
/* ---------- tool 3: slide energy bars ---------- */
function slideTool(){if(!$('sd-m'))return;
  const m=+$('sd-m').value,Ls=+$('sd-L').value,th=+$('sd-th').value,f=+$('sd-f').value;lab('sd-mo',m+' kg');lab('sd-Lo',Ls+' m');lab('sd-tho',th+'\u00b0');lab('sd-fo',f+' N');
  const r=N.slide(m,Ls,th,f),mx=Math.max(1,r.pe),sc=130/mx;
  let s=`<polygon points="30,170 220,170 30,${170-150*Math.sin(rad(th))}" fill="${C.mut}" fill-opacity=".15" stroke="${C.mut}"/>`+T(40,160,th+'\u00b0',C.mut,'start',11);
  const bars=[['PE lost',r.pe,C.bad],['work against friction',r.wf,C.warn],['KE gained',r.ke,C.ok]];
  bars.forEach((b,i)=>{const x=250+i*60,h=Math.max(0,b[1])*sc;s+=`<rect x="${x}" y="${(170-h).toFixed(1)}" width="40" height="${h.toFixed(1)}" fill="${b[2]}" fill-opacity=".8"/>`+T(x+20,184,g3(b[1])+' J',C.fg,'middle',10);});
  s+=T(270,20,'PE lost',C.bad,'middle',10)+T(330,20,'friction',C.warn,'middle',10)+T(390,20,'KE',C.ok,'middle',10);svgSet('sd-svg',s);
  if(!r.moves){set('sd-out','<p>The weight component along the slope (\\('+g3(m*G*Math.sin(rad(th)))+'\\) N) is not greater than the friction (\\('+f+'\\) N), so the block does not slide from rest.</p>');return;}
  set('sd-out','<p>Vertical drop \\(h='+Ls+'\\sin'+th+'^\\circ='+g3(Ls*Math.sin(rad(th)))+'\\) m, so PE lost \\(='+g3(r.pe)+'\\) J. Work against friction \\(='+f+'\\times'+Ls+'='+g3(r.wf)+'\\) J. The rest becomes kinetic energy: \\(\\tfrac12('+m+')v^2='+g3(r.pe)+'-'+g3(r.wf)+'='+g3(r.ke)+'\\), so \\(v='+g3(r.v)+'\\) m s\\(^{-1}\\).</p><p>Energy is not lost: the friction work is transferred to heat in the surfaces. Use the <b>vertical</b> height, not the distance along the slope.</p>');}
/* ---------- tool 4: up the ramp and back ---------- */
function rampTool(){if(!$('rp-m'))return;
  const m=+$('rp-m').value,u=+$('rp-u').value,th=+$('rp-th').value,f=+$('rp-f').value;lab('rp-mo',m+' kg');lab('rp-uo',u+' m/s');lab('rp-tho',th+'\u00b0');lab('rp-fo',f+' N');
  const r=N.ramp(m,u,th,f),h=r.d*Math.sin(rad(th));
  let s=`<polygon points="30,170 330,170 30,${170-Math.min(150,300*Math.tan(rad(th)))}" fill="${C.mut}" fill-opacity=".15" stroke="${C.mut}"/>`
   +D(30+Math.min(280,r.d*30)*Math.cos(rad(th)),170-Math.min(280,r.d*30)*Math.sin(rad(th)),6,C.ac)+T(360,40,'KE start '+g3(0.5*m*u*u)+' J',C.fg,'middle',11)+T(360,60,'stops after '+g3(r.d)+' m',C.fg,'middle',11)+T(360,80,'rise '+g3(h)+' m',C.fg,'middle',11);
  svgSet('rp-svg',s);
  set('rp-out','<p><b>Going up</b> (friction acts down the slope): \\(\\tfrac12('+m+')('+u+')^2=('+m+'\\times10\\sin'+th+'^\\circ+'+f+')d\\), so \\(d='+g3(r.d)+'\\) m.</p>'+(r.slides?'<p><b>Coming back</b> (friction acts up): \\(\\tfrac12('+m+')v^2=('+g3(r.s)+'-'+f+')\\times'+g3(r.d)+'\\), so \\(v='+g3(r.back)+'\\) m s\\(^{-1}\\) at the starting point. It is less than \\('+u+'\\): friction removed energy both ways.</p>':'<p>The weight component (\\('+g3(r.s)+'\\) N) does not exceed the friction (\\('+f+'\\) N), so in this model it stays at the top. (Friction at rest can be smaller than the moving value: check with \\(\\tan\\theta\\) and \\(\\mu\\) in a real question.)</p>'));}
/* ---------- tool 5: drop and throw ---------- */
function dropTool(){if(!$('dr-u'))return;
  const u=+$('dr-u').value,h=+$('dr-h').value,an=+$('dr-th').value;lab('dr-uo',u+' m/s');lab('dr-ho',h+' m');lab('dr-tho',(an>0?an+'\u00b0 above':an<0?(-an)+'\u00b0 below':'horizontal'));
  const v=N.drop(u,h),px=(x)=>x;let s=L(40,190,420,190,C.fg,1.5)+L(60,190,60,190-h*5.2,C.mut,1,true)+D(60,190-h*5.2,6,C.ac);
  const pts=[];const vx=u*Math.cos(rad(an)),vy=u*Math.sin(rad(an));let tEnd=(vy+Math.sqrt(vy*vy+2*G*h))/G;for(let i=0;i<=40;i++){const t=tEnd*i/40;pts.push([60+vx*t*6,190-(h+vy*t-0.5*G*t*t)*5.2]);}
  s+=poly(pts,C.ac2,2.2)+T(230,24,'speed on landing = '+g3(v)+' m/s',C.fg,'middle',14);svgSet('dr-svg',s);
  set('dr-out','<p>Energy: \\(\\tfrac12mv^2=\\tfrac12mu^2+mgh\\), so \\(v^2='+u+'^2+2\\times10\\times'+h+'='+g3(v*v)+'\\) and <b>\\(v='+g3(v)+'\\) m s\\(^{-1}\\)</b>. Change the angle: the path changes but the landing speed does not. The mass cancels, and so does the direction, because gravity\u2019s work depends only on the height change.</p>');}
/* ---------- tool 6: method chooser ---------- */
let czI=0,czOk=0,czN=0,czDone=false;
function czTool(){if(!$('cz-case'))return;const c=N.CH[czI];czDone=false;set('cz-case','<p><b>Situation '+(czI+1)+' of '+N.CH.length+'.</b> '+c.q+'</p>');
  $('cz-opts').innerHTML=N.CHO.map((o,i)=>`<button type="button" class="btn g" data-i="${i}">${o}</button>`).join('');MP.tex($('cz-opts'));set('cz-out','');}
/* ---------- tool 7: pulley by energy ---------- */
function pulTool(){if(!$('pe-M'))return;
  const M=+$('pe-M').value,m=+$('pe-m').value,mu=+$('pe-mu').value,h=+$('pe-h').value;lab('pe-Mo',M+' kg');lab('pe-mo',m+' kg');lab('pe-muo',mu.toFixed(2));lab('pe-ho',h+' m');
  const r=N.pulleyE(M,m,mu,h);
  let s=L(40,100,260,100,C.fg,1.5)+`<rect x="150" y="62" width="70" height="38" rx="3" fill="${C.ac}" fill-opacity=".85"/>`+T(185,86,M+' kg','#fff','middle',11)+L(220,81,262,81,C.mut,1.5)+D(262,81,6,C.fg)+L(262,81,262,140,C.mut,1.5)
   +`<rect x="238" y="140" width="48" height="30" rx="3" fill="${C.warn}" fill-opacity=".85"/>`+T(262,160,m+' kg','#fff','middle',11)+T(300,125,'falls '+h+' m',C.mut,'start',11);svgSet('pe-svg',s);
  if(r.rest){set('pe-out','<p>The weight of the hanging particle (\\('+g3(r.drive)+'\\) N) does not exceed the greatest friction (\\('+g3(r.Fmax)+'\\) N): nothing moves.</p>');return;}
  set('pe-out','<p><b>Energy for the whole system</b> (both speeds equal, the tension does no net work): \\('+m+'\\times10\\times'+h+'-'+g3(r.Fmax)+'\\times'+h+'=\\tfrac12('+(M+m)+')v^2\\), so \\(v^2='+g3(r.v*r.v)+'\\), \\(v='+g3(r.v)+'\\) m s\\(^{-1}\\).</p><p><b>Check by Newton:</b> \\(a=\\dfrac{'+g3(r.drive-r.Fmax)+'}{'+(M+m)+'}='+g3(r.a)+'\\), \\(v^2=2ah='+g3(2*r.a*h)+'\\). The same answer. Energy cannot give the tension; Newton\u2019s second law gives \\(T='+g3(r.T)+'\\) N.</p>');}
/* ---------- tool 8: P = Fv ---------- */
function pwrTool(){if(!$('pw-F'))return;
  const F=+$('pw-F').value,v=+$('pw-v').value,t=+$('pw-t').value;lab('pw-Fo',F+' N');lab('pw-vo',v+' m/s');lab('pw-to',t+' s');
  const P=N.pwr(F,v),Wt=P*t,mx=Math.max(F*v,1);
  let s=`<rect x="40" y="60" width="${Math.min(340,340*P/200000+6)}" height="30" fill="${C.ac2}" fill-opacity=".8"/>`+T(40,50,'power',C.mut,'start',11)+T(44,80,g3(P)+' W = '+g3(P/1000)+' kW','#fff','start',12)
   +`<rect x="40" y="130" width="${Math.min(340,340*Wt/12000000+6)}" height="30" fill="${C.ok}" fill-opacity=".8"/>`+T(40,120,'energy transferred in '+t+' s',C.mut,'start',11)+T(44,150,g3(Wt)+' J = '+g3(Wt/1000)+' kJ','#fff','start',12);svgSet('pw-svg',s);
  set('pw-out','<p>\\(P=Fv='+F+'\\times'+v+'='+g3(P)+'\\) W \\(='+g3(P/1000)+'\\) kW. Work done in \\('+t+'\\) s: \\(Pt='+g3(Wt)+'\\) J. Here \\(F\\) is the <b>driving force</b> of the engine, not the net force. At a steady speed it equals the total resistance (and the weight component on a hill).</p>');}
/* ---------- tool 9: car on a hill ---------- */
function carTool(){if(!$('cr-m'))return;
  const m=+$('cr-m').value,P=+$('cr-P').value*1000,R=+$('cr-R').value,sn=+$('cr-s').value,v=+$('cr-v').value;lab('cr-mo',m+' kg');lab('cr-Po',(P/1000)+' kW');lab('cr-Ro',R+' N');lab('cr-so',sn.toFixed(2));lab('cr-vo',v+' m/s');
  const r=N.car(m,P,R,sn,v),res=R+r.W,vm=Math.min(P/Math.max(res,1)*1.5,100),xm=Math.max(20,Math.min(100,vm));
  const box={x:40,y:30,w:380,h:170},Fmax=Math.min(P/3,10000)*1,pn=panel(box,[0,xm],[0,Math.max(res*2,P/xm*1.2,500)],'v (m/s)','force (N)');
  const ymax=Math.max(res*2,P/xm*1.2,500),cl=y=>Math.min(y,ymax),pts=[];for(let i=1;i<=120;i++){const x=xm*i/120;if(P/x<=ymax)pts.push([pn.mx(x),pn.my(P/x)]);}
  let s=pn.s+poly(pts,C.ac2,2.6)+L(pn.mx(0),pn.my(res),pn.mx(xm),pn.my(res),C.bad,2,true)
   +D(pn.mx(v),pn.my(cl(P/v)),5,C.ac)+(r.vmax<xm?L(pn.mx(r.vmax),pn.my(0),pn.mx(r.vmax),pn.my(res),C.ok,1.5,true)+T(pn.mx(r.vmax)+4,pn.my(0)-6,'v max '+g3(r.vmax),C.ok,'start',10):'')
   +T(box.x+8,box.y+box.h-24,'solid: driving force P/v',C.ac2,'start',10)+T(box.x+8,box.y+box.h-10,'dashed: resistance + weight component '+g3(res)+' N',C.bad,'start',10);
  svgSet('cr-svg',s);
  set('cr-out','<p>Driving force at \\('+v+'\\) m s\\(^{-1}\\): \\(F=\\dfrac{P}{v}=\\dfrac{'+g3(P)+'}{'+v+'}='+g3(r.Fd)+'\\) N. Weight component \\(='+m+'\\times10\\times'+sn.toFixed(2)+'='+g3(r.W)+'\\) N. <b>Net force \\(='+g3(r.Fd)+'-'+R+'-'+g3(r.W)+'='+sgn(r.Fd-R-r.W)+'\\) N</b>, so \\(a='+sgn(r.a)+'\\) m s\\(^{-2}\\).</p><p>Greatest steady speed: \\(v_{max}=\\dfrac{P}{R+mg\\sin\\theta}=\\dfrac{'+g3(P)+'}{'+g3(res)+'}='+g3(r.vmax)+'\\) m s\\(^{-1}\\). '+(Math.abs(r.a)<1e-9?'At this speed \\(a=0\\): the <b>net</b> force is zero, not the driving force.':r.a<0?'This speed is above \\(v_{max}\\), so the car decelerates.':'')+'</p>');}
/* ---------- tool 10: steady speed, power and coasting ---------- */
function cruiseTool(){if(!$('ms-m'))return;
  const m=+$('ms-m').value,v=+$('ms-v').value,R=+$('ms-R').value,sn=+$('ms-s').value,t=+$('ms-t').value;lab('ms-mo',m+' kg');lab('ms-vo',v+' m/s');lab('ms-Ro',R+' N');lab('ms-so',sn.toFixed(2));lab('ms-to',t+' s');
  const r=N.cruise(m,v,R,sn,t);
  const items=[['level, steady',r.P0],['hill, steady',r.Ph]],mx=Math.max(...items.map(i=>i[1]),1);
  let s='';items.forEach((it,i)=>{const y=30+i*50;s+=T(10,y-6,'power needed: '+it[0],C.mut,'start',11)+`<rect x="10" y="${y}" width="${(300*it[1]/mx).toFixed(1)}" height="26" fill="${i?C.warn:C.ac2}" fill-opacity=".85"/>`+T(318,y+18,g3(it[1]/1000)+' kW',C.fg,'start',12);});
  s+=T(10,150,'engine off at the foot of the hill: coasts '+g3(r.coast)+' m up',C.fg,'start',12)+T(10,172,'work by the engine in '+t+' s on the level: '+g3(r.Wt/1000)+' kJ',C.fg,'start',12);svgSet('ms-svg',s);
  set('ms-out','<p><b>Stage 1</b> (level, steady speed): driving force \\(=R='+R+'\\) N, so \\(P='+R+'\\times'+v+'='+g3(r.P0)+'\\) W, and the engine does \\(Pt='+g3(r.Wt)+'\\) J in \\('+t+'\\) s.</p><p><b>Stage 2</b> (steady speed up the hill): \\(F='+R+'+'+m+'\\times10\\times'+sn.toFixed(2)+'='+g3(r.Fh)+'\\) N, so \\(P='+g3(r.Ph)+'\\) W.</p><p><b>Stage 3</b> (engine off): \\(\\tfrac12('+m+')('+v+')^2=('+g3(r.Fh)+')d\\), so \\(d='+g3(r.coast)+'\\) m.</p><p>Steady-speed power is always a force balance. The motion of a car <b>accelerating</b> at constant power is fixed by the engine and resistance, so exam questions give you data that are consistent with it; never use suvat there.</p>');}
/* ---------- init ---------- */
let dkI=0,dkOk=0,dkN=0,dkAns=false;
function detTool(){if(!$('dk-case'))return;const c=N.DET[dkI];dkAns=false;set('dk-case','<p><b>Case '+(dkI+1)+' of '+N.DET.length+'.</b> '+c.w+'</p>');
  $('dk-opts').innerHTML=c.o.map((o,i)=>`<button type="button" class="btn g" data-i="${i}">${o}</button>`).join('');MP.tex($('dk-opts'));set('dk-out','');}
let prI=0,prOk=0,prN=0,prDone=false;
function prTool(){if(!$('pr-case'))return;const c=N.PR[prI];prDone=false;set('pr-case','<p><b>Prediction '+(prI+1)+' of '+N.PR.length+'.</b> '+c.q+'</p>');
  $('pr-opts').innerHTML=c.o.map((o,i)=>`<button type="button" class="btn g" data-i="${i}">${/^\d|^It/.test(o)?o+(/^\d/.test(o)?' m s<sup>\u22121</sup>':''):o}</button>`).join('');set('pr-out','');}
ready(()=>{
  const bind=(ids,fn)=>{ids.forEach(i=>{const e=$(i);if(e){e.addEventListener('input',fn);e.addEventListener('change',fn);}});fn();};
  bind(['wk-F','wk-d','wk-th'],workTool);
  bind(['lg-m','lg-th','lg-d','lg-F','lg-f'],ledgerTool);
  bind(['sd-m','sd-L','sd-th','sd-f'],slideTool);
  bind(['rp-m','rp-u','rp-th','rp-f'],rampTool);
  bind(['dr-u','dr-h','dr-th'],dropTool);
  bind(['pe-M','pe-m','pe-mu','pe-h'],pulTool);
  bind(['pw-F','pw-v','pw-t'],pwrTool);
  bind(['cr-m','cr-P','cr-R','cr-s','cr-v'],carTool);
  bind(['ms-m','ms-v','ms-R','ms-s','ms-t'],cruiseTool);
  const qz=[['cz',N.CH,czTool,()=>czI,v=>czI=v],['dk',N.DET,detTool,()=>dkI,v=>dkI=v],['pr',N.PR,prTool,()=>prI,v=>prI=v]];
  qz.forEach(([p,arr,render,get,setI])=>{if(!$(p+'-case'))return;render();const st={ok:0,n:0,done:false};const opts=$(p+'-opts');
    opts.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||st.done)return;st.done=true;const c=arr[get()],ok=+b.dataset.i===c.a;st.n++;st.ok+=ok?1:0;
      opts.querySelectorAll('button').forEach(x=>{x.disabled=true;if(+x.dataset.i===c.a)x.classList.add('right');else if(x===b)x.classList.add('wrong');});lab(p+'-score',st.ok+' of '+st.n+' right');
      set(p+'-out','<p><b>'+(ok?'Correct.':'Not quite.')+'</b> '+(c.fix?'The slip: '+c.o[c.a]+'.</p><p>'+c.fix:c.why)+'</p>');});
    $(p+'-next').addEventListener('click',()=>{setI((get()+1)%arr.length);st.done=false;render();});});
});
})();
