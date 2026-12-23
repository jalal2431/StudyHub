/* M1 Chapter 4 (Newton's laws of motion) interactive tools. Uses window.MP (tex) from chapter.js.
   window.MPN exposes the pure functions so the tests can compare them with independent numerics (a time-stepped
   simulation that applies the force laws directly, and a second algebraic route). g = 10, light inextensible strings,
   smooth pulleys, one coefficient of friction. */
(function(){
const $=id=>document.getElementById(id);
const MP=window.MP||{tex:()=>{}};
function ready(fn){if(document.readyState!=='loading')fn();else window.addEventListener('DOMContentLoaded',fn);}
const g3=v=>{if(!isFinite(v))return '\u221e';const s=String(+Number(v).toPrecision(3));return s==='-0'?'0':s;};
const set=(id,html)=>{const e=$(id);if(!e)return;e.innerHTML=html;MP.tex(e);};
const lab=(id,v)=>{const e=$(id);if(e)e.textContent=v;};
const svgSet=(id,h)=>{const e=$(id);if(e)e.innerHTML=h;};
const N={};window.MPN=N;
const G=10,EPS=1e-9,rad=d=>d*Math.PI/180;
/* ================= pure functions ================= */
N.fma=(m,F,Rs,t)=>{const a=(F-Rs)/m;return {a,v:a*t,s:0.5*a*t*t,net:F-Rs};};
N.lift=(m,a)=>m*(G+a);
// pull P at angle th above (positive) or below (negative) the horizontal on rough ground
N.pull=(m,P,th,mu)=>{const R=m*G-P*Math.sin(rad(th)),drive=P*Math.cos(rad(th));
  if(R<=0)return {R:0,Fmax:0,drive,a:drive/m,regime:'lift',lift:true};
  const Fmax=mu*R;if(drive<=Fmax+EPS)return {R,Fmax,drive,a:0,regime:Math.abs(drive-Fmax)<=EPS&&drive>0?'limiting':'rest',friction:drive};
  return {R,Fmax,drive,a:(drive-Fmax)/m,regime:'sliding',friction:Fmax};};
// block on a slope: applied force P along the slope (up positive). Returns regime, friction in use (up-slope positive), a (up positive)
N.slope=(m,th,mu,P)=>{const W=m*G*Math.sin(rad(th)),R=m*G*Math.cos(rad(th)),Fmax=mu*R,tend=P-W;
  if(Math.abs(tend)<=Fmax+EPS)return {W,R,Fmax,regime:Math.abs(Math.abs(tend)-Fmax)<=EPS?'limiting':'equilibrium',fr:-tend,a:0};
  return tend>0?{W,R,Fmax,regime:'up',fr:-Fmax,a:(tend-Fmax)/m}:{W,R,Fmax,regime:'down',fr:Fmax,a:(tend+Fmax)/m};};
// launched up a rough slope at speed u (no applied force)
N.launch=(u,th,mu)=>{const s=Math.sin(rad(th)),c=Math.cos(rad(th)),decUp=G*(s+mu*c),tStop=u/decUp,dist=u*u/(2*decUp),slides=Math.tan(rad(th))>mu+1e-12,aDown=G*(s-mu*c);
  const o={decUp,tStop,dist,slides,aDown};if(slides){o.vBack=Math.sqrt(2*aDown*dist);o.tDown=o.vBack/aDown;}return o;};
N.launchV=(u,th,mu,t)=>{const o=N.launch(u,th,mu);if(t<=o.tStop)return u-o.decUp*t;return o.slides?-o.aDown*(t-o.tStop):0;};
N.trailer=(Mc,Mt,D,rc,rt)=>{const a=(D-rc-rt)/(Mc+Mt);return {a,T:Mt*a+rt,Tcar:D-rc-Mc*a};};
// M on a rough table (mu), m hanging
N.pulley=(M,m,mu)=>{const drive=m*G,Fmax=mu*M*G;if(drive<=Fmax+EPS)return {a:0,T:m*G,regime:'rest',Fmax,drive};const a=(drive-Fmax)/(M+m);return {a,T:m*(G-a),regime:'moving',Fmax,drive};};
N.atwood=(m1,m2)=>({a:Math.abs(m1-m2)*G/(m1+m2),T:2*m1*m2*G/(m1+m2)});
// two smooth slopes: particle 1 (m1, th1) and particle 2 (m2, th2) joined over a pulley at the top. a>0: particle 2 goes down.
N.twoSlopes=(m1,th1,m2,th2)=>{const a=(m2*G*Math.sin(rad(th2))-m1*G*Math.sin(rad(th1)))/(m1+m2);return {a,T:m1*(a+G*Math.sin(rad(th1)))};};
N.slack=(M,m,mu,h)=>{const p=N.pulley(M,m,mu);if(p.regime==='rest')return {a1:0,rest:true};const a1=p.a,v=Math.sqrt(2*a1*h),t1=v/a1,dec=mu*G;
  const o={a1,T:p.T,v,t1,dec};if(dec>EPS){o.stop=v*v/(2*dec);o.t2=v/dec;}return o;};
N.slackV=(M,m,mu,h,t)=>{const o=N.slack(M,m,mu,h);if(o.rest)return 0;if(t<=o.t1)return o.a1*t;const u=t-o.t1;return o.dec>EPS?Math.max(o.v-o.dec*u,0):o.v;};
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
/* ---------- tool 1: F = ma ---------- */
function fmaTool(){if(!$('fm-m'))return;
  const m=+$('fm-m').value,F=+$('fm-F').value,Rs=+$('fm-R').value,t=+$('fm-t').value;lab('fm-mo',m+' kg');lab('fm-Fo',F+' N');lab('fm-Ro',Rs+' N');lab('fm-to',t+' s');
  const r=N.fma(m,F,Rs,t);
  let s=L(10,92,430,92,C.fg,1.5)+`<rect x="180" y="52" width="70" height="40" rx="3" fill="${C.ac}" fill-opacity=".85"/>`+T(215,77,m+' kg','#fff','middle',12)
   +arrow(250,72,250+F*2.2,72,C.ok,3)+T(250+F*1.1,62,'drive '+F+' N',C.ok,'middle',10)+(Rs>0?arrow(180,72,180-Rs*2.2,72,C.bad,3)+T(180-Rs*1.1,62,'resistance '+Rs+' N',C.bad,'middle',10):'')
   +T(215,118,'net force = '+sgn(r.net)+' N  \u2192  a = '+sgn(r.a)+' m/s\u00b2',C.fg,'middle',12);
  const P=panel({x:40,y:140,w:380,h:90},[0,10],niceRange(Math.min(0,r.a*10),Math.max(0,r.a*10)),'t (s)','v (m/s)');
  s+=P.s+poly([[P.mx(0),P.my(0)],[P.mx(10),P.my(r.a*10)]],C.ac2)+D(P.mx(t),P.my(r.v),4.5,C.ac2);svgSet('fm-svg',s);
  set('fm-out','<p>Net force \\(='+F+'-'+Rs+'='+sgn(r.net)+'\\) N, so \\(a=\\dfrac{F_{net}}{m}=\\dfrac{'+sgn(r.net)+'}{'+m+'}='+sgn(r.a)+'\\) m s\\(^{-2}\\). After \\('+t+'\\) s from rest: \\(v='+sgn(r.v)+'\\) m s\\(^{-1}\\), \\(s='+sgn(r.s)+'\\) m. '+(Math.abs(r.net)<EPS?'<b>Zero net force means zero acceleration</b>, not zero velocity: with the forces balanced the body keeps its velocity.':r.net<0?'The resistance is larger than the drive: the acceleration is negative, so (from rest) the model breaks down: a resistance cannot start a body moving backwards.':'')+'</p>');}

/* ---------- tool 2: lift ---------- */
function liftTool(){if(!$('lf-m'))return;
  const m=+$('lf-m').value,a=+$('lf-a').value,hide=$('lf-hide').checked;lab('lf-mo',m+' kg');lab('lf-ao',a+' m/s\u00b2 (upwards positive)');
  const R=N.lift(m,a),W=m*G;let s=`<rect x="140" y="20" width="160" height="150" rx="4" fill="none" stroke="${C.mut}"/>`+D(220,140,10,C.ac)+L(220,150,220,165,C.ac,3)
   +arrow(220,128,220,128-R*0.18,C.ok,3)+T(232,128-R*0.09,hide?'R = ?':'R = '+g3(R)+' N',C.ok,'start',11)+arrow(222,150,222,150+W*0.18,C.bad,3)+T(234,150+W*0.12,'W = '+g3(W)+' N',C.bad,'start',11)
   +(a?arrow(330,100,330,100-a*8,C.warn,3)+T(338,100-a*4,'a = '+a,C.warn,'start',11):T(338,100,'a = 0',C.warn,'start',11));
  svgSet('lf-svg',s);
  if(hide){set('lf-out','<p>Predict first: is the force from the floor <b>more than</b>, <b>equal to</b> or <b>less than</b> the weight? Untick the box to check.</p>');return;}
  set('lf-out','<p>Up positive, forces on the passenger: \\(R-'+g3(W)+'='+m+'('+sgn(a)+')\\), so <b>\\(R='+g3(R)+'\\) N</b>'+(R>W+EPS?' (more than the weight: you feel heavier).':R<W-EPS?(R<=0?' (zero: free fall, weightless).':' (less than the weight: you feel lighter).'):' (equal to the weight).')+'</p><p>The sign of \\(a\\) is what matters, not the direction of motion: a lift moving <b>up</b> while <b>slowing down</b> has \\(a<0\\) and the floor pushes with less than your weight. The mass of the lift itself does not appear in this equation.</p>');}

/* ---------- tool 3: pull at an angle ---------- */
function angTool(){if(!$('an-m'))return;
  const m=+$('an-m').value,P=+$('an-P').value,th=+$('an-th').value,mu=+$('an-mu').value;lab('an-mo',m+' kg');lab('an-Po',P+' N');lab('an-tho',th+'\u00b0 above horizontal');lab('an-muo',mu.toFixed(2));
  const r=N.pull(m,P,th,mu);let s=L(10,130,430,130,C.fg,1.5)+`<rect x="170" y="90" width="80" height="40" rx="3" fill="${C.ac}" fill-opacity=".85"/>`+T(210,115,m+' kg','#fff','middle',12);
  const px=P*2.2,a=rad(th);s+=arrow(250,110,250+px*Math.cos(a),110-px*Math.sin(a),C.ok,3)+T(250+px*Math.cos(a)+4,110-px*Math.sin(a),'P = '+P+' N',C.ok,'start',11)
   +arrow(210,130,210,130+m*G*0.5,C.bad,3)+T(216,130+m*G*0.5,'W = '+g3(m*G),C.bad,'start',10)+(r.R>0?arrow(210,90,210,90-r.R*0.5,C.ac2,3)+T(216,86-r.R*0.5+10,'R = '+g3(r.R),C.ac2,'start',10)+(r.friction?arrow(170,110,170-r.friction*2.5,110,C.warn,3)+T(166-r.friction*2.5,106,'F = '+g3(r.friction),C.warn,'end',10):''):'');
  svgSet('an-svg',s);
  const lines='<p>Vertically: \\(R+'+P+'\\sin'+th+'^\\circ='+g3(m*G)+'\\), so \\(R='+g3(r.R)+'\\) N. <b>It is not \\(mg\\)</b>: the upward part of the pull takes weight off the ground.</p>';
  if(r.lift){set('an-out',lines+'<p>The upward component of the pull exceeds the weight: the crate would leave the ground. This model no longer applies.</p>');return;}
  set('an-out',lines+'<p>Greatest friction \\(F_{max}=\\mu R='+g3(r.Fmax)+'\\) N. Horizontal pull \\('+P+'\\cos'+th+'^\\circ='+g3(r.drive)+'\\) N. '+(r.regime==='sliding'?'The pull is greater, so it <b>slides</b>: \\('+g3(r.drive)+'-'+g3(r.Fmax)+'='+m+'a\\), \\(a='+g3(r.a)+'\\) m s\\(^{-2}\\). Friction is at its maximum because the crate is moving.':'The pull does not exceed the greatest friction, so the crate <b>stays at rest</b> and friction is only \\('+g3(r.friction)+'\\) N, not \\(\\mu R\\).')+'</p>');}

/* ---------- tool 4: slope regime ---------- */
function regTool(){if(!$('rg-m'))return;
  const m=+$('rg-m').value,th=+$('rg-th').value,mu=+$('rg-mu').value,P=+$('rg-P').value;lab('rg-mo',m+' kg');lab('rg-tho',th+'\u00b0');lab('rg-muo',mu.toFixed(2));lab('rg-Po',P+' N up the slope');
  const r=N.slope(m,th,mu,P),W=m*G*Math.sin(rad(th));
  const bw=360,sc=bw/Math.max(r.Fmax*1.3,Math.abs(r.fr)*1.3,W,1);
  let s=T(10,20,'greatest friction available \u03bcR = '+g3(r.Fmax)+' N',C.mut,'start',11)+`<rect x="10" y="28" width="${(r.Fmax*sc).toFixed(1)}" height="20" fill="${C.mut}" fill-opacity=".35"/>`
   +T(10,76,'friction actually needed / used = '+g3(Math.abs(r.fr))+' N '+(r.fr>0?'(up the slope)':r.fr<0?'(down the slope)':''),C.mut,'start',11)+`<rect x="10" y="84" width="${(Math.min(Math.abs(r.fr),r.Fmax*1.3)*sc).toFixed(1)}" height="20" fill="${r.regime==='equilibrium'?C.ok:C.warn}" fill-opacity=".85"/>`+L(10+r.Fmax*sc,24,10+r.Fmax*sc,108,C.bad,1.5,true)
   +T(10,134,'component of weight down the slope mg sin\u03b8 = '+g3(W)+' N',C.mut,'start',11)+`<rect x="10" y="142" width="${(W*sc).toFixed(1)}" height="20" fill="${C.ac}" fill-opacity=".6"/>`;
  svgSet('rg-svg',s);
  const txt={equilibrium:'<b>Equilibrium</b>: friction is only as large as it needs to be, \\('+g3(Math.abs(r.fr))+'\\) N, less than the maximum \\('+g3(r.Fmax)+'\\) N. <b>Do not use \\(F=\\mu R\\) here.</b>',limiting:'<b>Limiting equilibrium</b>: friction is exactly at its maximum \\(\\mu R='+g3(r.Fmax)+'\\) N, about to slip.',up:'<b>Moving up the slope</b>: friction is at its maximum, \\(\\mu R='+g3(r.Fmax)+'\\) N, acting down the slope. \\(a='+g3(r.a)+'\\) m s\\(^{-2}\\) up.',down:'<b>Sliding down the slope</b>: friction is at its maximum, \\(\\mu R='+g3(r.Fmax)+'\\) N, acting up the slope. \\(a='+g3(-r.a)+'\\) m s\\(^{-2}\\) down.'}[r.regime];
  set('rg-out','<p>\\(R=mg\\cos\\theta='+g3(r.R)+'\\) N, \\(mg\\sin\\theta='+g3(W)+'\\) N, applied force \\('+P+'\\) N up the slope. '+txt+'</p><p>Quick test with no applied force: the block slides if \\(\\tan\\theta>\\mu\\). Here \\(\\tan\\theta='+g3(Math.tan(rad(th)))+'\\) and \\(\\mu='+mu.toFixed(2)+'\\).</p>');}

/* ---------- tool 5: launched up a slope ---------- */
function launchTool(){if(!$('sl-u'))return;
  const u=+$('sl-u').value,th=+$('sl-th').value,mu=+$('sl-mu').value;lab('sl-uo',u+' m/s');lab('sl-tho',th+'\u00b0');lab('sl-muo',mu.toFixed(2));
  const o=N.launch(u,th,mu),Tm=o.slides?o.tStop+o.tDown:o.tStop*1.3,ts=[],N0=80;for(let i=0;i<=N0;i++)ts.push(Tm*i/N0);const vs=ts.map(t=>N.launchV(u,th,mu,t));
  const P=panel({x:44,y:16,w:380,h:190},[0,Tm],niceRange(Math.min(...vs,0),Math.max(...vs,0)),'t (s)','v (m/s), up the slope positive');
  let s=P.s+poly(ts.map((t,i)=>[P.mx(t),P.my(vs[i])]),C.ac,2.6)+L(P.mx(o.tStop),16,P.mx(o.tStop),206,C.bad,1,true)+T(P.mx(o.tStop)+4,30,'stops at t = '+g3(o.tStop)+' s',C.bad,'start',10);
  svgSet('sl-svg',s);
  set('sl-out','<p><b>Going up:</b> friction acts <b>down</b> the slope, so \\(a=-g(\\sin\\theta+\\mu\\cos\\theta)=-'+g3(o.decUp)+'\\) m s\\(^{-2}\\). Distance up \\(=\\dfrac{u^2}{2\\times'+g3(o.decUp)+'}='+g3(o.dist)+'\\) m, taking \\('+g3(o.tStop)+'\\) s.</p>'
   +(o.slides?'<p><b>Coming down:</b> \\(\\tan\\theta='+g3(Math.tan(rad(th)))+'>\\mu\\), so it slides back. Friction now acts <b>up</b> the slope, so \\(a='+g3(o.aDown)+'\\) m s\\(^{-2}\\) down (a <b>different</b> acceleration). It returns with speed \\(\\sqrt{2\\times'+g3(o.aDown)+'\\times'+g3(o.dist)+'}='+g3(o.vBack)+'\\) m s\\(^{-1}\\), after a further \\('+g3(o.tDown)+'\\) s.</p>':'<p><b>At the top:</b> \\(\\tan\\theta='+g3(Math.tan(rad(th)))+'\\le\\mu='+mu.toFixed(2)+'\\), so it <b>stays at rest</b>: friction can hold it. The speed on the graph stays zero.</p>')+'<p>One suvat run with a single acceleration cannot describe the whole motion: the acceleration changes at the top.</p>');}

/* ---------- tool 6: car and trailer ---------- */
function trailerTool(){if(!$('tr-Mc'))return;
  const Mc=+$('tr-Mc').value,Mt=+$('tr-Mt').value,Dd=+$('tr-D').value,rc=+$('tr-rc').value,rt=+$('tr-rt').value;lab('tr-Mco',Mc+' kg');lab('tr-Mto',Mt+' kg');lab('tr-Do',Dd+' N');lab('tr-rco',rc+' N');lab('tr-rto',rt+' N');
  const r=N.trailer(Mc,Mt,Dd,rc,rt);
  let s=L(10,110,430,110,C.fg,1.5)+`<rect x="60" y="70" width="110" height="40" rx="3" fill="${C.ac2}" fill-opacity=".85"/>`+T(115,95,'car '+Mc+' kg','#fff','middle',11)+`<rect x="230" y="78" width="80" height="32" rx="3" fill="${C.warn}" fill-opacity=".85"/>`+T(270,98,'trailer '+Mt+' kg','#fff','middle',11)+L(170,92,230,92,C.fg,2.5)+T(200,86,'tow-bar',C.mut,'middle',10)
   +arrow(170,60,170+Dd*0.04,60,C.ok,3)+T(170,52,'drive '+Dd+' N',C.ok,'start',10)+arrow(60,100,60-rc*0.1,100,C.bad,2.5)+T(60-rc*0.05,134,rc+' N',C.bad,'middle',10)+arrow(310,100,310+rt*0.1,100,C.bad,2.5)+T(330,134,rt+' N',C.bad,'start',10);
  svgSet('tr-svg',s);
  if(Dd<=rc+rt){set('tr-out','<p>The drive does not exceed the total resistance \\('+(rc+rt)+'\\) N, so there is no forward acceleration in this model.</p>');return;}
  set('tr-out','<p><b>Whole system</b> (the tow-bar force is internal): \\('+Dd+'-'+rc+'-'+rt+'='+(Mc+Mt)+'a\\), so \\(a='+g3(r.a)+'\\) m s\\(^{-2}\\).</p><p><b>Trailer alone:</b> \\(T-'+rt+'='+Mt+'a\\), so \\(T='+g3(r.T)+'\\) N. <b>Car alone</b> (check): \\('+Dd+'-'+rc+'-T='+Mc+'a\\) gives \\(T='+g3(r.Tcar)+'\\) N, the same.</p><p>Put the tow-bar force in the equations of the <b>separate</b> bodies, never in the whole-system equation.</p>');}

/* ---------- tool 7: table + hanging ---------- */
function pulleyTool(){if(!$('pu-M'))return;
  const M=+$('pu-M').value,m=+$('pu-m').value,mu=+$('pu-mu').value;lab('pu-Mo',M+' kg');lab('pu-mo',m+' kg');lab('pu-muo',mu.toFixed(2));
  const r=N.pulley(M,m,mu);
  let s=L(40,90,300,90,C.fg,1.5)+L(300,90,300,170,C.mut,1,true)+`<rect x="150" y="50" width="70" height="40" rx="3" fill="${C.ac}" fill-opacity=".85"/>`+T(185,75,M+' kg','#fff','middle',12)+D(300,90,6,C.fg)+L(220,70,300,70,C.fg,1.5)+L(300,70,300,130,C.fg,1.5)
   +`<rect x="278" y="130" width="44" height="34" rx="3" fill="${C.warn}" fill-opacity=".85"/>`+T(300,152,m+' kg','#fff','middle',12);
  s+=T(10,20,r.regime==='rest'?'nothing moves: hanging weight '+g3(r.drive)+' N \u2264 greatest friction '+g3(r.Fmax)+' N':'a = '+g3(r.a)+' m/s\u00b2, T = '+g3(r.T)+' N',C.fg,'start',12)+T(310,112,'T',C.mut,'start',11);
  svgSet('pu-svg',s);
  if(r.regime==='rest'){set('pu-out','<p>The weight of the hanging particle (\\('+g3(r.drive)+'\\) N) is not more than the greatest friction (\\('+g3(r.Fmax)+'\\) N), so nothing moves. The tension is then just \\('+g3(m*G)+'\\) N, equal to the weight, because \\(a=0\\).</p>');return;}
  set('pu-out','<p>Table: \\(T-'+g3(r.Fmax)+'='+M+'a\\). Hanging: \\('+g3(m*G)+'-T='+m+'a\\). Adding: \\('+g3(r.drive-r.Fmax)+'='+(M+m)+'a\\), so \\(a='+g3(r.a)+'\\) m s\\(^{-2}\\) and \\(T='+g3(r.T)+'\\) N.</p><p><b>\\(T\\ne mg\\):</b> the hanging particle is accelerating, so the tension (\\('+g3(r.T)+'\\) N) is less than its weight (\\('+g3(m*G)+'\\) N). The same string tension acts on both particles because the pulley is smooth and the string is light.</p>');}

/* ---------- tool 8: two slopes ---------- */
function twoTool(){if(!$('ts-m1'))return;
  const m1=+$('ts-m1').value,t1=+$('ts-t1').value,m2=+$('ts-m2').value,t2=+$('ts-t2').value;lab('ts-m1o',m1+' kg');lab('ts-t1o',t1+'\u00b0');lab('ts-m2o',m2+' kg');lab('ts-t2o',t2+'\u00b0');
  const r=N.twoSlopes(m1,t1,m2,t2),W1=m1*G*Math.sin(rad(t1)),W2=m2*G*Math.sin(rad(t2));
  let s=`<polygon points="60,160 220,40 380,160" fill="${C.mut}" fill-opacity=".12" stroke="${C.mut}" stroke-opacity=".5"/>`+D(220,40,6,C.fg)+T(120,100,m1+' kg',C.ac,'middle',12)+T(320,100,m2+' kg',C.warn,'middle',12)+T(100,150,t1+'\u00b0',C.mut,'middle',10)+T(340,150,t2+'\u00b0',C.mut,'middle',10);
  svgSet('ts-svg',s);
  set('ts-out','<p>Weight components along the slopes: \\('+m1+'g\\sin'+t1+'^\\circ='+g3(W1)+'\\) N and \\('+m2+'g\\sin'+t2+'^\\circ='+g3(W2)+'\\) N. (The slopes in this drawing are not to scale: the geometry does not matter, only the angles.)</p><p>Smooth planes: the heavier pull wins. '+(Math.abs(r.a)<EPS?'The pulls balance: <b>equilibrium</b>.':r.a>0?'The \\('+m2+'\\) kg particle moves down its slope: \\('+g3(W2)+'-T='+m2+'a\\) and \\(T-'+g3(W1)+'='+m1+'a\\), so \\(a='+g3(r.a)+'\\) m s\\(^{-2}\\) and \\(T='+g3(r.T)+'\\) N.':'The \\('+m1+'\\) kg particle moves down its slope: \\(a='+g3(-r.a)+'\\) m s\\(^{-2}\\), \\(T='+g3(r.T)+'\\) N.')+'</p>');}

/* ---------- tool 9: string slackens ---------- */
function slackTool(){if(!$('sk-M'))return;
  const M=+$('sk-M').value,m=+$('sk-m').value,mu=+$('sk-mu').value,h=+$('sk-h').value;lab('sk-Mo',M+' kg');lab('sk-mo',m+' kg');lab('sk-muo',mu.toFixed(2));lab('sk-ho',h+' m');
  const o=N.slack(M,m,mu,h);if(o.rest){svgSet('sk-svg','');set('sk-out','<p>The hanging weight cannot overcome friction, so nothing moves.</p>');return;}
  const Tm=(o.t1+(o.t2||o.t1*1.5))*1.1,ts=[],N0=100;for(let i=0;i<=N0;i++)ts.push(Tm*i/N0);const vs=ts.map(t=>N.slackV(M,m,mu,h,t));
  const P=panel({x:44,y:16,w:380,h:190},[0,Tm],niceRange(0,Math.max(...vs)),'t (s)','speed of the table particle (m/s)');
  svgSet('sk-svg',P.s+poly(ts.map((t,i)=>[P.mx(t),P.my(vs[i])]),C.ac,2.6)+L(P.mx(o.t1),16,P.mx(o.t1),206,C.bad,1,true)+T(P.mx(o.t1)+4,30,'hanging particle lands, t = '+g3(o.t1)+' s',C.bad,'start',10));
  set('sk-out','<p><b>Stage 1</b> (string taut): \\(a_1=\\dfrac{'+g3(m*G)+'-'+g3(mu*M*G)+'}{'+(M+m)+'}='+g3(o.a1)+'\\) m s\\(^{-2}\\), \\(T='+g3(o.T)+'\\) N. Speed when the hanging particle lands: \\(v=\\sqrt{2\\times'+g3(o.a1)+'\\times'+h+'}='+g3(o.v)+'\\) m s\\(^{-1}\\).</p><p><b>Stage 2</b> (string slack, tension \\(0\\)): only friction acts on the table particle. '+(o.dec>EPS?'\\(a=-\\mu g=-'+g3(o.dec)+'\\) m s\\(^{-2}\\), so it travels a further \\(\\dfrac{v^2}{2\\mu g}='+g3(o.stop)+'\\) m and stops after \\('+g3(o.t2)+'\\) s.':'there is no friction, so it continues at the constant speed \\('+g3(o.v)+'\\) m s\\(^{-1}\\) for ever.')+'</p><p>The acceleration of the table particle <b>changes</b> when the other lands. Reusing \\(a_1\\) in stage 2 is the standard slip.</p>');}

/* ---------- tool 10: tension predict ---------- */
function tnTool(){if(!$('tn-m1'))return;
  const m1=+$('tn-m1').value,m2=+$('tn-m2').value,hide=$('tn-hide').checked;lab('tn-m1o',m1+' kg');lab('tn-m2o',m2+' kg');
  const r=N.atwood(m1,m2);let s=L(130,30,310,30,C.fg,2)+D(220,30,12,C.mut)+L(130,30,130,30+90,C.fg,1.5)+L(310,30,310,30+90,C.fg,1.5)
   +`<rect x="112" y="120" width="36" height="30" rx="3" fill="${C.ac}" fill-opacity=".85"/>`+T(130,140,m1,'#fff','middle',12)+`<rect x="292" y="120" width="36" height="30" rx="3" fill="${C.warn}" fill-opacity=".85"/>`+T(310,140,m2,'#fff','middle',12);svgSet('tn-svg',s);
  if(hide){set('tn-out','<p>Predict: is the tension in the string <b>greater than</b> both weights, <b>between</b> the two weights, or <b>less than</b> both? Untick the box to check.</p>');return;}
  const hv=Math.max(m1,m2),lt=Math.min(m1,m2);
  set('tn-out','<p>Heavier (\\('+g3(hv)+'\\) kg): \\('+g3(hv*G)+'-T='+g3(hv)+'a\\). Lighter (\\('+g3(lt)+'\\) kg): \\(T-'+g3(lt*G)+'='+g3(lt)+'a\\). Adding, \\(a='+g3(r.a)+'\\) m s\\(^{-2}\\), and <b>\\(T='+g3(r.T)+'\\) N</b>.</p><p>'+(Math.abs(m1-m2)<EPS?'The masses are equal: \\(a=0\\) and \\(T=mg\\).':'The tension lies <b>between</b> the two weights (\\('+g3(lt*G)+'\\) N and \\('+g3(hv*G)+'\\) N). It is not the weight of the heavy particle (that would be a particle not accelerating) and not the sum of the weights.')+'</p>');}

/* ---------- tool 11: spot the mistake ---------- */
N.DET=[
 {w:'A \\(5\\) kg crate is pulled by a rope at \\(30^\\circ\\) above the horizontal with a force of \\(20\\) N on rough ground (\\(\\mu=0.3\\)). Working: "\\(R=5g=50\\), \\(F=0.3\\times50=15\\)."',
  o:['Took \\(R=mg\\) although the upward part of the pull reduces the normal reaction','Used the wrong value of \\(\\mu\\)','Forgot to multiply by \\(g\\)','Used the wrong angle'],a:0,fix:'\\(R+20\\sin30^\\circ=50\\), so \\(R=40\\) and \\(F=12\\) N. Always resolve <b>vertically</b> to find \\(R\\) when a force is inclined.'},
 {w:'A \\(0.5\\) kg particle is projected <b>up</b> a rough slope. Working: "Friction acts up the slope to oppose the weight: \\(0.5g\\sin\\alpha-F=0.5a\\)."',
  o:['Put friction in the wrong direction: it opposes the <b>motion</b>, so it acts down the slope while moving up','Used the wrong component of the weight','Forgot the normal reaction','Used the wrong mass'],a:0,fix:'Friction opposes the direction of <b>sliding</b>. Moving up the slope, it acts down the slope: \\(0.5g\\sin\\alpha+F=0.5a_{\\text{decel}}\\).'},
 {w:'Particles of \\(3\\) kg (on a smooth table) and \\(2\\) kg (hanging) are joined over a smooth pulley. Working: "The tension equals the weight of the hanging particle, so \\(T=20\\) N and \\(a=20\\div3\\)."',
  o:['Used \\(T=mg\\), but the hanging particle is accelerating so \\(T<mg\\)','Used the wrong mass for the table particle','Forgot the friction','Used the wrong direction for the acceleration'],a:0,fix:'Hanging: \\(20-T=2a\\); table: \\(T=3a\\). Adding: \\(20=5a\\), \\(a=4\\) and \\(T=12\\) N.'},
 {w:'A car (\\(1200\\) kg) tows a trailer (\\(400\\) kg). Working: "Whole system: \\(3200-500-T=1600a\\)."',
  o:['Put the tow-bar force in the whole-system equation, where it is internal and cancels','Used the wrong total mass','Added the resistances wrongly','Forgot the weights'],a:0,fix:'Treating the car and trailer as one body, the tow-bar force is internal: \\(3200-500=1600a\\), so \\(a=1.6875\\). Then use the trailer alone to find \\(T\\).'},
 {w:'A \\(3\\) kg particle on a rough table is pulled by a string with a hanging \\(2\\) kg particle (\\(\\mu=0.2\\), \\(h=0.8\\) m). Working: "After the hanging particle lands the table particle continues with \\(a=2.8\\) m s\\(^{-2}\\)."',
  o:['Reused the acceleration of stage 1 after the string went slack','Used the wrong value of \\(\\mu\\)','Forgot the pulley','Used the wrong height'],a:0,fix:'After landing, only friction acts: \\(a=-\\mu g=-2\\) m s\\(^{-2}\\). The table particle stops after \\(v^2/(2\\mu g)=1.12\\) m.'},
 {w:'A \\(4\\) kg block rests on a \\(30^\\circ\\) slope with \\(\\mu=0.7\\) and does not slip. Working: "Friction \\(=\\mu R=0.7\\times4g\\cos30^\\circ=24.2\\) N."',
  o:['Used the maximum friction \\(\\mu R\\) although the block is in equilibrium and needs only \\(mg\\sin30^\\circ=20\\) N','Used the wrong angle','Forgot the mass','Used the wrong coefficient'],a:0,fix:'In equilibrium friction balances the weight component: \\(F=4g\\sin30^\\circ=20\\) N, which is less than \\(\\mu R=24.2\\) N.'},
 {w:'A \\(60\\) kg passenger is in a lift that is moving upwards but slowing down at \\(2\\) m s\\(^{-2}\\). Working: "\\(R-600=60\\times2\\), so \\(R=720\\) N."',
  o:['Gave the acceleration the wrong sign: the lift is decelerating, so \\(a=-2\\)','Used the wrong weight','Forgot to include the lift mass','Used the wrong equation'],a:0,fix:'Up positive, the acceleration is \\(-2\\): \\(R-600=60(-2)\\), so \\(R=480\\) N.'}];
let dkI=0,dkOk=0,dkN=0,dkAns=false;
function detTool(){if(!$('dk-case'))return;const c=N.DET[dkI];dkAns=false;set('dk-case','<p><b>Case '+(dkI+1)+' of '+N.DET.length+'.</b> '+c.w+'</p>');
  $('dk-opts').innerHTML=c.o.map((o,i)=>`<button type="button" class="btn g" data-i="${i}">${o}</button>`).join('');MP.tex($('dk-opts'));set('dk-out','');}

/* ---------- tool 12: choose the equation ---------- */
N.EQ=[
 {q:'A \\(3\\) kg particle on a smooth table is joined by a light string over a smooth pulley to a hanging \\(2\\) kg particle. Which pair of equations describes the motion (\\(a\\) positive when the hanging particle moves down)?',
  o:['\\(T=3a\\) and \\(20-T=2a\\)','\\(T=3a\\) and \\(T-20=2a\\)','\\(30-T=3a\\) and \\(20-T=2a\\)','\\(T=20\\) and \\(T=3a\\)'],a:0,why:'Table: only the tension acts horizontally, \\(T=3a\\). Hanging: weight down, tension up, \\(20-T=2a\\).'},
 {q:'A \\(4\\) kg particle is pulled <b>up</b> a rough slope (\\(\\theta=30^\\circ\\), \\(\\mu=0.25\\)) by a force \\(P\\) along the slope, and moves up with acceleration \\(a\\). Which equation along the slope is correct?',
  o:['\\(P-40\\sin30^\\circ-0.25(40\\cos30^\\circ)=4a\\)','\\(P-40\\sin30^\\circ+0.25(40\\cos30^\\circ)=4a\\)','\\(P-40\\cos30^\\circ-0.25(40\\sin30^\\circ)=4a\\)','\\(P-40\\sin30^\\circ-0.25(40)=4a\\)'],a:0,why:'Weight component down the slope \\(40\\sin30^\\circ\\); friction opposes the upward motion so it acts down the slope with \\(\\mu R=0.25\\times40\\cos30^\\circ\\); \\(R=40\\cos30^\\circ\\), not \\(40\\).'},
 {q:'A car (\\(1000\\) kg, resistance \\(400\\) N) pulls a trailer (\\(500\\) kg, resistance \\(200\\) N) with tow-bar force \\(T\\) and driving force \\(D\\). Which equation for the <b>trailer alone</b> is correct, with acceleration \\(a\\) forwards?',
  o:['\\(T-200=500a\\)','\\(D-200=500a\\)','\\(T+200=500a\\)','\\(D-600-T=500a\\)'],a:0,why:'On the trailer the only forward force is the tow-bar force \\(T\\); the resistance \\(200\\) opposes. \\(D\\) acts on the car.'},
 {q:'A \\(60\\) kg passenger stands on the floor of a lift that accelerates <b>downwards</b> at \\(1.5\\) m s\\(^{-2}\\). With \\(R\\) the force from the floor, which equation is correct?',
  o:['\\(600-R=60(1.5)\\)','\\(R-600=60(1.5)\\)','\\(R=600\\)','\\(R-600=-60(10)\\)'],a:0,why:'Taking down as positive: weight \\(600\\) acts down, \\(R\\) acts up, so \\(600-R=60(1.5)\\) and \\(R=510\\) N.'}];
let eqI=0,eqOk=0,eqN=0,eqDone=false;
function eqTool(){if(!$('eq-case'))return;const c=N.EQ[eqI];eqDone=false;set('eq-case','<p><b>Question '+(eqI+1)+' of '+N.EQ.length+'.</b> '+c.q+'</p>');
  $('eq-opts').innerHTML=c.o.map((o,i)=>`<button type="button" class="btn g" data-i="${i}">${o}</button>`).join('');MP.tex($('eq-opts'));set('eq-out','');}

ready(()=>{
  const bind=(ids,fn)=>{ids.forEach(i=>{const e=$(i);if(e){e.addEventListener('input',fn);e.addEventListener('change',fn);}});fn();};
  bind(['fm-m','fm-F','fm-R','fm-t'],fmaTool);
  bind(['lf-m','lf-a','lf-hide'],liftTool);
  bind(['an-m','an-P','an-th','an-mu'],angTool);
  bind(['rg-m','rg-th','rg-mu','rg-P'],regTool);
  bind(['sl-u','sl-th','sl-mu'],launchTool);
  bind(['tr-Mc','tr-Mt','tr-D','tr-rc','tr-rt'],trailerTool);
  bind(['pu-M','pu-m','pu-mu'],pulleyTool);
  bind(['ts-m1','ts-t1','ts-m2','ts-t2'],twoTool);
  bind(['sk-M','sk-m','sk-mu','sk-h'],slackTool);
  bind(['tn-m1','tn-m2','tn-hide'],tnTool);
  if($('dk-case')){detTool();$('dk-opts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||dkAns)return;dkAns=true;const c=N.DET[dkI],ok=+b.dataset.i===c.a;dkN++;dkOk+=ok?1:0;
      $('dk-opts').querySelectorAll('button').forEach(x=>{x.disabled=true;if(+x.dataset.i===c.a)x.classList.add('right');else if(x===b)x.classList.add('wrong');});lab('dk-score',dkOk+' of '+dkN+' right');
      set('dk-out','<p><b>'+(ok?'Correct.':'Not quite.')+'</b> The slip: '+c.o[c.a]+'.</p><p>'+c.fix+'</p>');});
    $('dk-next').addEventListener('click',()=>{dkI=(dkI+1)%N.DET.length;detTool();});}
  if($('eq-case')){eqTool();$('eq-opts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||eqDone)return;eqDone=true;const c=N.EQ[eqI],ok=+b.dataset.i===c.a;eqN++;eqOk+=ok?1:0;
      $('eq-opts').querySelectorAll('button').forEach(x=>{x.disabled=true;if(+x.dataset.i===c.a)x.classList.add('right');else if(x===b)x.classList.add('wrong');});lab('eq-score',eqOk+' of '+eqN+' right');
      set('eq-out','<p><b>'+(ok?'Correct.':'Not quite.')+'</b> '+c.why+'</p>');});
    $('eq-next').addEventListener('click',()=>{eqI=(eqI+1)%N.EQ.length;eqTool();});}
});
})();
