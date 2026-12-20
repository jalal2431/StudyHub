/* M1 Chapter 2 (Kinematics of motion in a straight line) interactive tools. Uses window.MP (tex) from chapter.js.
   window.MPK exposes the pure functions so the tests can compare them with independent numerics (substitution into all five
   suvat equations, Simpson integration, brute-force time grids). Sign convention shown on every graph; g = 10. */
(function(){
const $=id=>document.getElementById(id);
const MP=window.MP||{tex:()=>{}};
function ready(fn){if(document.readyState!=='loading')fn();else window.addEventListener('DOMContentLoaded',fn);}
const g3=v=>{if(!isFinite(v))return '\u221e';const s=String(+Number(v).toPrecision(3));return s==='-0'?'0':s;};
const fx=(v,d)=>{const s=Number(v).toFixed(d==null?1:d);return s==='-0.0'?'0.0':s;};
const set=(id,html)=>{const e=$(id);if(!e)return;e.innerHTML=html;MP.tex(e);};
const lab=(id,v)=>{const e=$(id);if(e)e.textContent=v;};
const rnd=n=>Math.floor(Math.random()*n);
const K={};window.MPK=K;
const EPS=1e-9;

/* ================= pure functions ================= */
K.motion=(u,a,t,s0)=>({s:(s0||0)+u*t+0.5*a*t*t,v:u+a*t});
K.signs=(v,a)=>Math.abs(v)<EPS?(Math.abs(a)<EPS?'still':'rest'):Math.abs(a)<EPS?'const':(v*a>0?'up':'down');
// piecewise-linear v-t: P=[[t,v],...]; splits segments at zero crossings
K.vtSegments=P=>{const acc=[],areas=[],spans=[],zeros=[];
  for(let i=0;i<P.length-1;i++){const [t0,v0]=P[i],[t1,v1]=P[i+1];acc.push((v1-v0)/(t1-t0));
    if(v0*v1<0){const tc=t0+(t1-t0)*v0/(v0-v1);zeros.push(tc);areas.push(0.5*v0*(tc-t0),0.5*v1*(t1-tc));spans.push([t0,tc],[tc,t1]);}
    else{areas.push(0.5*(v0+v1)*(t1-t0));spans.push([t0,t1]);}}
  for(const [t,v] of P)if(Math.abs(v)<EPS&&!zeros.some(z=>Math.abs(z-t)<EPS))zeros.push(t);
  zeros.sort((a,b)=>a-b);
  return {acc,areas,spans,zeros,disp:areas.reduce((x,y)=>x+y,0),dist:areas.reduce((x,y)=>x+Math.abs(y),0)};};
// suvat: kn = {s,u,v,a,t} with exactly three finite numbers; returns all physical solutions (t >= 0)
K.suvat=kn=>{const V=['s','u','v','a','t'],have=V.filter(k=>kn[k]!==undefined&&kn[k]!==null&&isFinite(kn[k]));if(have.length!==3)return [];
  const k=x=>have.includes(x),{s,u,v,a,t}=kn,out=[],push=o=>{if(o.t===undefined||o.t>=-1e-12){o.t=Math.max(o.t,0);out.push(o);}};
  const key=have.slice().sort().join('');
  if(key==='stu'){if(t<=0)return [];const A=2*(s-u*t)/(t*t);push({s,u,t,a:A,v:u+A*t});}
  else if(key==='stv'){if(t<=0)return [];const U=2*s/t-v;push({s,v,t,u:U,a:(v-U)/t});}
  else if(key==='ast'){if(t<=0)return [];const U=s/t-a*t/2;push({s,a,t,u:U,v:U+a*t});}
  else if(key==='tuv'){if(t<=0)return [];push({u,v,t,a:(v-u)/t,s:(u+v)*t/2});}
  else if(key==='atu'){push({u,a,t,v:u+a*t,s:u*t+0.5*a*t*t});}
  else if(key==='atv'){push({v,a,t,u:v-a*t,s:v*t-0.5*a*t*t});}
  else if(key==='suv'){if(Math.abs(s)<EPS)return [];const A=(v*v-u*u)/(2*s);if(Math.abs(u+v)<EPS)return [];push({s,u,v,a:A,t:2*s/(u+v)});}
  else if(key==='asu'){const d=u*u+2*a*s;if(d<-EPS)return [];const r=Math.sqrt(Math.max(d,0));
    if(Math.abs(a)<EPS){if(Math.abs(u)>EPS)push({s,u,a,t:s/u,v:u});}
    else{const ts=[(-u+r)/a,(-u-r)/a];const seen=[];ts.forEach(tt=>{if(tt>=-1e-12&&!seen.some(x=>Math.abs(x-tt)<1e-9)){seen.push(tt);push({s,u,a,t:tt,v:u+a*tt});}});}}
  else if(key==='asv'){const d=v*v-2*a*s;if(d<-EPS)return [];const r=Math.sqrt(Math.max(d,0));
    if(Math.abs(a)<EPS){if(Math.abs(v)>EPS)push({s,v,a,t:s/v,u:v});}
    else{const us=[r,-r],seen=[];us.forEach(U=>{if(!seen.some(x=>Math.abs(x-U)<1e-9)){seen.push(U);const tt=(v-U)/a;if(tt>=-1e-12)push({s,v,a,u:U,t:tt});}});}}
  else if(key==='auv'){if(Math.abs(a)<EPS)return [];const tt=(v-u)/a;if(tt>=-1e-12)push({u,v,a,t:tt,s:(v*v-u*u)/(2*a)});}
  return out;};
K.suvatEq={s:'v = u + at',a:'s = \u00bd(u + v)t',v:'s = ut + \u00bdat\u00b2',u:'s = vt \u2212 \u00bdat\u00b2',t:'v\u00b2 = u\u00b2 + 2as'};
// polynomials: arrays of coefficients c[i] t^i
K.pev=(p,x)=>{let r=0;for(let i=p.length-1;i>=0;i--)r=r*x+p[i];return r;};
K.pder=p=>p.length<=1?[0]:p.slice(1).map((c,i)=>c*(i+1));
K.pint=(p,c0)=>[c0||0].concat(p.map((c,i)=>c/(i+1)));
K.roots=(p,a,b,N)=>{N=N||4000;const out=[];let x0=a,f0=K.pev(p,a);if(Math.abs(f0)<1e-12)out.push(a);
  for(let i=1;i<=N;i++){const x1=a+(b-a)*i/N,f1=K.pev(p,x1);
    if(Math.abs(f1)<1e-12){if(!out.some(r=>Math.abs(r-x1)<1e-7))out.push(x1);}
    else if(f0*f1<0&&Math.abs(f0)>1e-12){let lo=x0,hi=x1,fl=f0;for(let k=0;k<100;k++){const m=(lo+hi)/2,fm=K.pev(p,m);if(fl*fm<=0)hi=m;else{lo=m;fl=fm;}}out.push((lo+hi)/2);}
    x0=x1;f0=f1;}
  return out;};
K.calcInfo=(vc,T,s0)=>{const sc=K.pint(vc,s0||0),ac=K.pder(vc),rest=K.roots(vc,0,T).filter(r=>r>1e-9&&r<T-1e-9);
  const pts=[0].concat(rest,[T]);let disp=0,dist=0;const legs=[];for(let i=0;i<pts.length-1;i++){const d=K.pev(sc,pts[i+1])-K.pev(sc,pts[i]);disp+=d;dist+=Math.abs(d);legs.push(d);}
  return {sc,ac,rest,pts,legs,disp,dist};};
K.polyStr=(p,x,d)=>{const parts=[];for(let i=p.length-1;i>=0;i--){const c=p[i];if(Math.abs(c)<1e-12)continue;const mag=Math.abs(c),ms=Math.abs(mag-Math.round(mag))<1e-9?String(Math.round(mag)):g3(mag);
    const body=i===0?ms:(mag===1?'':ms)+x+(i>1?'^{'+i+'}':'');parts.push((c<0?'-':(parts.length?'+':''))+body);}return parts.length?parts.join(''):'0';};
K.ball=(h0,u,g)=>{g=g||10;const tUp=u>0?u/g:0,hMax=h0+(u>0?u*u/(2*g):0),tLand=(u+Math.sqrt(u*u+2*g*h0))/g;return {tUp,hMax,tLand,vLand:u-g*tLand,h:t=>h0+u*t-0.5*g*t*t,v:t=>u-g*t};};
K.meet=(a,vB,d)=>{const disc=vB*vB+2*a*d;if(a<=0||disc<0)return null;const t=(vB+Math.sqrt(disc))/a;return {t,dist:vB*t+d,vA:a*t,tMax:vB/a};};
K.stopping=(v,a,tr)=>({think:v*tr,brake:v*v/(2*a),total:v*tr+v*v/(2*a),tBrake:v/a});
K.trapezium=(V,t1,t3,D)=>{const T=(D-0.5*V*(t1+t3))/V;return T<0?null:{T,total:T+t1+t3};};
K.varying=(u,a0,k,t)=>{const v=u+a0*t+0.5*k*t*t,s=u*t+0.5*a0*t*t+k*t*t*t/6;return {v,s,naive:t>0?0.5*(u+v)*t:0,aAvg:t>0?(v-u)/t:0};};
K.parseNum=s=>{s=String(s).trim().replace(',','.');if(!/^[-+]?\d*\.?\d+$/.test(s))return null;return parseFloat(s);};

/* ================= svg helpers ================= */
const C={ac:'var(--ac)',ac2:'var(--ac2)',fg:'var(--fg)',mut:'var(--mut)',bad:'var(--bad,#c0392b)',ok:'var(--ok,#2e8b57)',warn:'var(--warn,#c47a00)'};
const T=(x,y,s,col,anc,sz)=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="${col||C.mut}" text-anchor="${anc||'start'}"${sz?` font-size="${sz}"`:''}>${s}</text>`;
const L=(x1,y1,x2,y2,col,w,dash)=>`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col||C.mut}" stroke-width="${w||1.2}"${dash?' stroke-dasharray="4 4"':''}/>`;
const D=(x,y,r,col)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${col||C.fg}"/>`;
function arrow(x1,y1,x2,y2,col,w){const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy);if(l<2)return '';const ux=dx/l,uy=dy/l,h=Math.min(9,l*.45),bx=x2-ux*h,by=y2-uy*h;return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${col}" stroke-width="${w||2.4}"/><polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${(bx-uy*h*.45).toFixed(1)},${(by+ux*h*.45).toFixed(1)} ${(bx+uy*h*.45).toFixed(1)},${(by-ux*h*.45).toFixed(1)}" fill="${col}"/>`;}
// a small graph panel: box {x,y,w,h}, data ranges, returns mapper and axes svg
function panel(box,xr,yr,xl,yl){const mx=t=>box.x+(t-xr[0])/(xr[1]-xr[0])*box.w,my=v=>box.y+box.h-(v-yr[0])/(yr[1]-yr[0])*box.h;
  let s=`<rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" fill="none" stroke="${C.mut}" stroke-opacity=".35"/>`;
  if(yr[0]<0&&yr[1]>0)s+=L(box.x,my(0),box.x+box.w,my(0),C.mut,1);
  s+=T(box.x+box.w,box.y+box.h+12,xl,C.mut,'end',10)+T(box.x+3,box.y-4,yl,C.mut,'start',10);
  return {mx,my,s};}
const poly=(pts,col,w)=>`<polyline points="${pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" fill="none" stroke="${col}" stroke-width="${w||2.4}"/>`;
const niceRange=(lo,hi)=>{if(hi-lo<1e-9){lo-=1;hi+=1;}const pad=(hi-lo)*0.12;return [lo-pad,hi+pad];};

/* ---------- tool 1: moving car with linked s-t, v-t, a-t graphs ---------- */
function motion(){if(!$('mv-u'))return;
  const u=+$('mv-u').value,a=+$('mv-a').value,t=+$('mv-t').value;lab('mv-uo',u+' m/s');lab('mv-ao',a+' m/s\u00b2');lab('mv-to',t.toFixed(1)+' s');
  const N=60,ts=[];for(let i=0;i<=N;i++)ts.push(i*10/N);const sv=ts.map(x=>K.motion(u,a,x).s),vv=ts.map(x=>K.motion(u,a,x).v);
  const sr=niceRange(Math.min(...sv,0),Math.max(...sv,0)),vr=niceRange(Math.min(...vv,0),Math.max(...vv,0)),ar=niceRange(Math.min(a,0),Math.max(a,0));
  const W=420,hh=64;let s='';
  // number line with the car
  const nl=niceRange(Math.min(...sv,0),Math.max(...sv,0));const nx=x=>30+(x-nl[0])/(nl[1]-nl[0])*(W-30);
  s+=L(30,24,W,24,C.fg,1.5)+T(30,12,'position s (m), positive to the right',C.mut,'start',10);
  const cur=K.motion(u,a,t);s+=`<rect x="${(nx(cur.s)-9).toFixed(1)}" y="14" width="18" height="10" rx="2" fill="${C.ac}"/>`+T(nx(cur.s),44,fx(cur.s)+' m',C.fg,'middle',10)+D(nx(0),24,2.5,C.mut)+T(nx(0),36,'O',C.mut,'middle',9);
  const defs=[['s','s (m)',sr,sv,C.ac,62],['v','v (m/s)',vr,vv,C.ac2,148],['a','a (m/s\u00b2)',ar,null,C.warn,234]];
  defs.forEach(([k,yl,yr,vals,col,y0])=>{const P=panel({x:40,y:y0,w:W-50,h:hh},[0,10],yr,'t (s)',yl);s+=P.s;
    if(vals)s+=poly(ts.map((x,i)=>[P.mx(x),P.my(vals[i])]),col);else s+=poly([[P.mx(0),P.my(a)],[P.mx(10),P.my(a)]],col);
    const cv=k==='s'?cur.s:k==='v'?cur.v:a;s+=L(P.mx(t),y0,P.mx(t),y0+hh,C.mut,1,true)+D(P.mx(t),P.my(cv),4.5,col);});
  svgSet('mv-svg',s);
  const st=K.signs(cur.v,a),msg={up:'speeding up (velocity and acceleration have the same sign)',down:'slowing down (velocity and acceleration have opposite signs)',rest:'instantaneously at rest (velocity zero, acceleration not zero)',const:'moving at constant velocity',still:'at rest with no acceleration'}[st];
  const tr=(Math.abs(a)>EPS&&u*a<0)?(-u/a):null;
  set('mv-out','<p>At \\(t='+t.toFixed(1)+'\\) s: \\(s='+fx(cur.s)+'\\) m, \\(v='+fx(cur.v)+'\\) m s\\(^{-1}\\), \\(a='+a+'\\) m s\\(^{-2}\\). The particle is <b>'+msg+'</b>.</p>'
   +(tr!==null&&tr<=10?'<p>The velocity changes sign at \\(t='+g3(tr)+'\\) s, where \\(s='+fx(K.motion(u,a,tr).s)+'\\) m. Before then the car moves one way and after it the other, so the distance travelled is more than \\(|s|\\).</p>':'')
   +'<p>The three graphs show one motion: the gradient of the top graph is the middle graph, and the gradient of the middle graph is the bottom one. They do not share one shape.</p>');}
function svgSet(id,html){const e=$(id);if(e)e.innerHTML=html;}

/* ---------- tool 2: sign convention ---------- */
function signs(){if(!$('sn-v'))return;
  const v=+$('sn-v').value,a=+$('sn-a').value,hide=$('sn-hide').checked;lab('sn-vo',v+' m/s');lab('sn-ao',a+' m/s\u00b2');
  const cx=220,sc=14;let s=L(30,120,410,120,C.fg,1.5)+T(36,108,'\u2212',C.mut,'start',14)+T(404,108,'+ positive direction',C.mut,'end',11)+D(cx,120,4.5,C.fg)
   +(v?arrow(cx,92,cx+v*sc,92,C.ac2,3)+T(cx+v*sc/2,82,'v = '+v,C.ac2,'middle',11):'')+(a?arrow(cx,150,cx+a*sc*1.5,150,C.warn,3)+T(cx+a*sc*.75,172,'a = '+a,C.warn,'middle',11):'');
  svgSet('sn-svg',s);
  if(hide){set('sn-out','<p>Predict first: is the particle speeding up, slowing down, or at rest for an instant? Untick the box to check.</p>');return;}
  const st=K.signs(v,a);const m={up:'<b>Speeding up.</b> \\(v\\) and \\(a\\) have the same sign, so the acceleration adds to the motion.',down:'<b>Slowing down</b> (decelerating). \\(v\\) and \\(a\\) have opposite signs, so the acceleration opposes the motion.',rest:'<b>Instantaneously at rest.</b> \\(v=0\\) but \\(a\\ne0\\): the velocity is about to change sign.',const:'<b>Constant velocity</b> (acceleration zero).',still:'<b>At rest</b> and staying there.'}[st];
  set('sn-out','<p>'+m+'</p><p>Speed is \\(|v|='+Math.abs(v)+'\\) m s\\(^{-1}\\). A <b>negative acceleration is not the same as slowing down</b>: it depends on the sign of the velocity too. After 1 s the velocity is \\('+(v+a)+'\\) m s\\(^{-1}\\).</p>');}

/* ---------- tool 3: build a velocity-time graph ---------- */
function vtgraph(){if(!$('vb-v0'))return;
  const v=[0,1,2,3].map(i=>+$('vb-v'+i).value),d=[1,2,3].map(i=>+$('vb-d'+i).value);[0,1,2,3].forEach(i=>lab('vb-v'+i+'o',v[i]+' m/s'));[1,2,3].forEach(i=>lab('vb-d'+i+'o',d[i-1]+' s'));
  const P=[[0,v[0]]];let tt=0;d.forEach((x,i)=>{tt+=x;P.push([tt,v[i+1]]);});const r=K.vtSegments(P);
  const vr=niceRange(Math.min(...v,0),Math.max(...v,0)),pn=panel({x:44,y:16,w:380,h:200},[0,tt],vr,'t (s)','v (m/s)');let s=pn.s;
  r.spans.forEach((sp,i)=>{const [t0,t1]=sp;const va=K.vtSegments.length?0:0;
    const seg=P.findIndex((p,k)=>k<P.length-1&&t0>=p[0]-EPS&&t1<=P[k+1][0]+EPS),A=P[seg],B=P[seg+1];const val=t=>A[1]+(B[1]-A[1])*(t-A[0])/(B[0]-A[0]);
    s+=`<polygon points="${pn.mx(t0).toFixed(1)},${pn.my(0).toFixed(1)} ${pn.mx(t0).toFixed(1)},${pn.my(val(t0)).toFixed(1)} ${pn.mx(t1).toFixed(1)},${pn.my(val(t1)).toFixed(1)} ${pn.mx(t1).toFixed(1)},${pn.my(0).toFixed(1)}" fill="${r.areas[i]>=0?C.ac:C.warn}" fill-opacity=".28"/>`;});
  s+=poly(P.map(p=>[pn.mx(p[0]),pn.my(p[1])]),C.fg,2.6);P.forEach(p=>{s+=D(pn.mx(p[0]),pn.my(p[1]),3.5,C.fg);});
  r.zeros.filter(z=>z>EPS&&z<tt-EPS).forEach(z=>{s+=D(pn.mx(z),pn.my(0),4.5,C.bad)+T(pn.mx(z)-7,pn.my(0)+16,'v = 0',C.bad,'end',10);});
  svgSet('vb-svg',s);
  const rows=r.acc.map((a,i)=>'segment '+(i+1)+': \\(a='+g3(a)+'\\) m s\\(^{-2}\\)').join('; ');
  set('vb-out','<p>'+rows+'.</p><p>Signed areas: '+r.areas.map(x=>'\\('+g3(x)+'\\)').join(', ')+' m. <b>Displacement \\(='+g3(r.disp)+'\\) m</b> (sum with signs). <b>Distance \\(='+g3(r.dist)+'\\) m</b> (sum of magnitudes).'+(r.zeros.filter(z=>z>EPS&&z<tt-EPS).length?' The velocity is zero at \\(t='+r.zeros.filter(z=>z>EPS&&z<tt-EPS).map(g3).join('\\) s and \\(t=')+'\\) s, so the area splits there.':'')+'</p>'
   +(Math.abs(r.disp-r.dist)<1e-9?'<p>The velocity never goes negative, so distance equals displacement.</p>':'<p>Area below the axis counts <b>negative</b> for displacement but <b>positive</b> for distance. They differ here.</p>'));}

/* ---------- tool 4: which graph? ---------- */
const sampleF=(f,n)=>{const o=[];for(let i=0;i<=(n||24);i++){const x=i/(n||24);o.push([x,f(x)]);}return o;};
K.GQ=[
 {q:'A car starts at rest, speeds up uniformly, then moves at constant speed, then brakes uniformly to rest. Which is its <b>velocity-time</b> graph?',type:'v',a:0,
  o:[[[0,0],[.3,1],[.7,1],[1,0]],[[0,0],[.5,1],[1,0]],[[0,1],[1,1]],[[0,0],[1,1]]]},
 {q:'A particle moves at a constant positive velocity. Which is its <b>displacement-time</b> graph, starting from the origin?',type:'s',a:2,
  o:[[[0,.5],[1,.5]],[[0,1],[1,0]],[[0,0],[1,1]],sampleF(x=>x*x)]},
 {q:'A ball is thrown vertically upwards, returns and is caught (up is positive). Which is its <b>velocity-time</b> graph?',type:'v',a:1,
  o:[sampleF(x=>4*x*(1-x)),[[0,1],[1,-1]],[[0,-1],[1,1]],[[0,1],[.5,0],[1,1]]]},
 {q:'A particle starts at rest and has constant positive acceleration. Which is its <b>displacement-time</b> graph?',type:'s',a:3,
  o:[[[0,0],[1,1]],sampleF(x=>Math.sqrt(x)),[[0,.5],[1,.5]],sampleF(x=>x*x)]},
 {q:'A particle moves away from the start at constant speed, stays still for a while, then returns to the start at the same speed. Which is its <b>displacement-time</b> graph?',type:'s',a:1,
  o:[[[0,0],[.3,1],[.7,1],[1,2*0+1]],[[0,0],[.3,1],[.7,1],[1,0]],[[0,0],[.5,1],[1,0]],[[0,0],[.3,.5],[.7,.5],[1,1]]]}];
let gqI=0,gqOk=0,gqN=0,gqDone=false;
function gqTool(){if(!$('gq-case'))return;const c=K.GQ[gqI];gqDone=false;set('gq-case','<p><b>Graph '+(gqI+1)+' of '+K.GQ.length+'.</b> '+c.q+'</p>');
  $('gq-opts').innerHTML=c.o.map((pts,i)=>{const yr=pts.reduce((m,p)=>[Math.min(m[0],p[1]),Math.max(m[1],p[1])],[0,1]);const sy=y=>56-(y-yr[0])/(yr[1]-yr[0])*48,sx=x=>6+x*88;
    const zero=yr[0]<0?L(6,sy(0),94,sy(0),C.mut,1):'';return `<button type="button" class="btn g gqb" data-i="${i}" aria-label="Graph option ${i+1}"><svg viewBox="0 0 100 64" style="width:100%;max-height:150px">${L(6,58,94,58,C.mut,.7)}${L(6,58,6,4,C.mut,.7)}${zero.replace("stroke-width=\"1\"","stroke-width=\".5\"")}${poly(pts.map(p=>[sx(p[0]),sy(p[1])]),C.ac,1.4)}</svg></button>`;}).join('');set('gq-out','');}

/* ---------- tool 5: suvat selector ---------- */
const SV=['s','u','v','a','t'];
function suvatTool(){if(!$('su-s'))return;
  const kn={};let blanks=[];SV.forEach(k=>{const val=K.parseNum($('su-'+k).value);if($('su-'+k).value.trim()==='')blanks.push(k);else if(val!==null)kn[k]=val;else blanks.push('?'+k);});
  if(blanks.some(b=>b[0]==='?')){set('su-out','<p>Enter numbers only (decimals allowed). Leave exactly two boxes empty.</p>');return;}
  if(blanks.length!==2){set('su-out','<p>Fill in exactly <b>three</b> quantities and leave the other <b>two</b> blank (you have '+(5-blanks.length)+' filled). Take signs from your sketch: choose a positive direction first.</p>');return;}
  const sols=K.suvat(kn);const [p,q]=blanks;
  let h='<p>Unknowns: <b>'+p+'</b> and <b>'+q+'</b>. The equation with no <b>'+q+'</b> is \\('+K.suvatEq[q].replace(/\u00bd/g,'\\tfrac12 ').replace(/\u00b2/g,'^2').replace(/\u2212/g,'-')+'\\), which finds <b>'+p+'</b> first. The equation with no <b>'+p+'</b> is \\('+K.suvatEq[p].replace(/\u00bd/g,'\\tfrac12 ').replace(/\u00b2/g,'^2').replace(/\u2212/g,'-')+'\\).</p>';
  if(!sols.length)h+='<p><b>No physical solution</b> (for example a negative time, a negative number under a square root, or a division by zero). Check the signs.</p>';
  else h+=sols.map((o,i)=>'<p>'+(sols.length>1?'<b>Solution '+(i+1)+':</b> ':'')+SV.map(k=>'\\('+k+'='+g3(o[k])+'\\)').join(', ')+'</p>').join('')+(sols.length>1?'<p>Two valid times: the particle is at this displacement twice, once on the way out and once on the way back.</p>':'');
  set('su-out',h);}

/* ---------- tool 6: ball thrown up ---------- */
function ballTool(){if(!$('bl-u'))return;
  const h0=+$('bl-h').value,u=+$('bl-u').value,b=K.ball(h0,u),t=Math.min(+$('bl-t').value,b.tLand);lab('bl-ho',h0+' m');lab('bl-uo',u+' m/s');lab('bl-to',t.toFixed(2)+' s');
  const hmax=Math.max(b.hMax,1)*1.1;const ts=[],N=50;for(let i=0;i<=N;i++)ts.push(b.tLand*i/N);
  let s=`<rect x="10" y="${(230-h0/hmax*190).toFixed(1)}" width="60" height="${(h0/hmax*190+8).toFixed(1)}" fill="none" stroke="${C.mut}" stroke-opacity=".5"/>`+L(10,230,70,230,C.fg,2)+T(14,246,'ground',C.mut,'start',10);
  const hy=h=>230-h/hmax*190;s+=D(90,hy(b.h(t)),8,C.ac)+L(90,230,90,hy(b.hMax),C.mut,1,true)+T(80,hy(b.hMax)+3,'top '+g3(b.hMax)+' m',C.mut,'end',10);
  const v1=Math.min(u,-b.vLand>0?u:u),vr=niceRange(Math.min(b.vLand,0),Math.max(u,0));
  const P1=panel({x:140,y:20,w:130,h:200},[0,b.tLand],niceRange(0,hmax),'t (s)','h (m)');s+=P1.s+poly(ts.map(x=>[P1.mx(x),P1.my(b.h(x))]),C.ac)+D(P1.mx(t),P1.my(b.h(t)),4.5,C.ac);
  const P2=panel({x:300,y:20,w:130,h:200},[0,b.tLand],vr,'t (s)','v (m/s)');s+=P2.s+poly(ts.map(x=>[P2.mx(x),P2.my(b.v(x))]),C.ac2)+D(P2.mx(t),P2.my(b.v(t)),4.5,C.ac2);
  svgSet('bl-svg',s);
  set('bl-out','<p>Up is positive, so \\(a=-10\\) m s\\(^{-2}\\) for the <b>whole</b> flight, including the instant at the top. At \\(t='+t.toFixed(2)+'\\) s: \\(h='+g3(b.h(t))+'\\) m, \\(v='+g3(b.v(t))+'\\) m s\\(^{-1}\\).</p>'
   +'<p>Time to the top \\('+g3(b.tUp)+'\\) s; greatest height \\('+g3(b.hMax)+'\\) m; time to reach the ground \\('+g3(b.tLand)+'\\) s (not just the time to the top); landing velocity \\('+g3(b.vLand)+'\\) m s\\(^{-1}\\), speed \\('+g3(Math.abs(b.vLand))+'\\) m s\\(^{-1}\\).</p>'
   +(h0===0?'<p>From ground level, the landing speed equals the launch speed and the rise takes as long as the fall.</p>':''));}

/* ---------- tool 7: calculus explorer ---------- */
function calcTool(){if(!$('cl-c0'))return;
  const c=[0,1,2,3].map(i=>+$('cl-c'+i).value),Tm=+$('cl-T').value,s0=+$('cl-s0').value;[0,1,2,3].forEach(i=>lab('cl-c'+i+'o',c[i]));lab('cl-To',Tm+' s');lab('cl-s0o',s0+' m');
  const I=K.calcInfo(c,Tm,s0),N=120,ts=[];for(let i=0;i<=N;i++)ts.push(Tm*i/N);const vs=ts.map(x=>K.pev(c,x));
  const vr=niceRange(Math.min(...vs,0),Math.max(...vs,0)),P=panel({x:44,y:14,w:380,h:190},[0,Tm],vr,'t (s)','v (m/s)');let s=P.s;
  for(let k=0;k<I.pts.length-1;k++){const a0=I.pts[k],a1=I.pts[k+1],seg=ts.filter(x=>x>=a0-EPS&&x<=a1+EPS);const pts=[[P.mx(a0),P.my(0)]].concat(seg.map(x=>[P.mx(x),P.my(K.pev(c,x))]),[[P.mx(a1),P.my(0)]]);
    const mid=K.pev(c,(a0+a1)/2);s+=`<polygon points="${pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" fill="${mid>=0?C.ac:C.warn}" fill-opacity=".28"/>`;}
  s+=poly(ts.map((x,i)=>[P.mx(x),P.my(vs[i])]),C.fg,2.6);I.rest.forEach(r=>{s+=D(P.mx(r),P.my(0),4.5,C.bad)+T(P.mx(r)-7,P.my(0)+16,'t = '+g3(r),C.bad,'end',10);});
  svgSet('cl-svg',s);
  set('cl-out','<p>\\(v='+K.polyStr(c,'t')+'\\), so \\(a=\\dfrac{dv}{dt}='+K.polyStr(I.ac,'t')+'\\) and \\(s=\\displaystyle\\int v\\,dt='+K.polyStr(I.sc,'t')+'\\) (using \\(s(0)='+s0+'\\)).</p>'
   +'<p>'+(I.rest.length?'Instantaneous rest (\\(v=0\\)) at \\(t='+I.rest.map(g3).join('\\) s and \\(t=')+'\\) s.':'The velocity does not change sign on \\(0&lt;t&lt;'+Tm+'\\).')+' Displacement over \\(0\\) to \\('+Tm+'\\) s: \\(\\int_0^{'+Tm+'}v\\,dt='+g3(I.disp)+'\\) m. Distance: '+(I.rest.length?I.legs.map(x=>'\\(|'+g3(x)+'|\\)').join('+')+'\\(='+g3(I.dist)+'\\) m':'\\('+g3(I.dist)+'\\) m')+'.</p>'
   +'<p>Position at \\(t='+Tm+'\\): \\(s='+g3(K.pev(I.sc,Tm))+'\\) m.'+(Math.abs(I.disp-I.dist)>1e-9?' Displacement and distance differ because the particle turns round.':'')+'</p>');}

/* ---------- tool 8: two-particle meeting ---------- */
function meetTool(){if(!$('me-a'))return;
  const a=+$('me-a').value,vB=+$('me-v').value,d=+$('me-d').value;lab('me-ao',a+' m/s\u00b2');lab('me-vo',vB+' m/s');lab('me-do',d+' m');
  const r=K.meet(a,vB,d),Tm=r?r.t*1.25:10,ts=[],N=60;for(let i=0;i<=N;i++)ts.push(Tm*i/N);const sA=x=>0.5*a*x*x,sB=x=>d+vB*x;
  const ymax=Math.max(sA(Tm),sB(Tm))*1.05,P=panel({x:44,y:14,w:380,h:200},[0,Tm],[0,ymax],'t (s)','s from O (m)');
  let s=P.s+poly(ts.map(x=>[P.mx(x),P.my(sA(x))]),C.ac)+poly(ts.map(x=>[P.mx(x),P.my(sB(x))]),C.warn)+T(P.mx(Tm)-4,P.my(sA(Tm))+14,'A',C.ac,'end')+T(P.mx(Tm)-4,P.my(sB(Tm))-6,'B',C.warn,'end');
  if(r)s+=D(P.mx(r.t),P.my(sA(r.t)),5,C.bad)+L(P.mx(r.t),P.my(0),P.mx(r.t),P.my(sA(r.t)),C.bad,1,true)+T(P.mx(r.t),P.my(0)-6,'t = '+g3(r.t),C.bad,'middle',10);
  svgSet('me-svg',s);
  set('me-out','<p>\\(s_A=\\tfrac12\\times'+a+'t^2\\), \\(s_B='+d+'+'+vB+'t\\). A catches B when \\(s_A=s_B\\): \\('+(a===2?'':g3(a/2))+'t^2-'+vB+'t-'+d+'=0\\).</p>'
   +(r?'<p>The positive root is <b>\\(t='+g3(r.t)+'\\) s</b>; the negative root is rejected. They meet \\('+g3(r.dist)+'\\) m from \\(O\\), when \\(A\\) is moving at \\('+g3(r.vA)+'\\) m s\\(^{-1}\\) (faster than \\(B\\)). The gap was largest at \\(t='+g3(r.tMax)+'\\) s, when the speeds were equal.</p>':'<p>No catch-up is possible with these values.</p>'));}

/* ---------- tool 9: stopping distance ---------- */
function stopTool(){if(!$('st-v'))return;
  const v=+$('st-v').value,a=+$('st-a').value,tr=+$('st-r').value;lab('st-vo',v+' m/s');lab('st-ao',a+' m/s\u00b2');lab('st-ro',tr.toFixed(1)+' s');
  const r=K.stopping(v,a,tr),r2=K.stopping(2*v,a,tr),mx=Math.max(r2.total,1),sc=380/mx;
  let s=T(20,22,'at '+v+' m/s',C.mut,'start',11)+`<rect x="20" y="30" width="${(r.think*sc).toFixed(1)}" height="26" fill="${C.warn}"/><rect x="${(20+r.think*sc).toFixed(1)}" y="30" width="${(r.brake*sc).toFixed(1)}" height="26" fill="${C.ac}"/>`+T(20,74,'thinking '+g3(r.think)+' m + braking '+g3(r.brake)+' m = '+g3(r.total)+' m',C.fg,'start',11);
  s+=T(20,112,'at '+2*v+' m/s (double the speed)',C.mut,'start',11)+`<rect x="20" y="120" width="${(r2.think*sc).toFixed(1)}" height="26" fill="${C.warn}"/><rect x="${(20+r2.think*sc).toFixed(1)}" y="120" width="${(r2.brake*sc).toFixed(1)}" height="26" fill="${C.ac}"/>`+T(20,164,'thinking '+g3(r2.think)+' m + braking '+g3(r2.brake)+' m = '+g3(r2.total)+' m',C.fg,'start',11);
  svgSet('st-svg',s);
  set('st-out','<p>During the reaction time the car does not slow: \\('+v+'\\times'+tr.toFixed(1)+'='+g3(r.think)+'\\) m. Braking from \\('+v+'\\) to rest with \\(a=-'+a+'\\): \\(0=v^2-2as\\) gives \\(s=\\dfrac{'+v+'^2}{2\\times'+a+'}='+g3(r.brake)+'\\) m, taking \\('+g3(r.tBrake)+'\\) s.</p><p>Doubling the speed doubles the thinking distance but <b>quadruples</b> the braking distance (\\('+g3(r.brake)+'\\to'+g3(r2.brake)+'\\) m), because \\(s\\propto v^2\\).</p>');}

/* ---------- tool 10: trapezium with given distance ---------- */
function trapTool(){if(!$('tz-v'))return;
  const V=+$('tz-v').value,t1=+$('tz-a').value,t3=+$('tz-b').value,Dd=+$('tz-d').value;lab('tz-vo',V+' m/s');lab('tz-ao',t1+' s');lab('tz-bo',t3+' s');lab('tz-do',Dd+' m');
  const r=K.trapezium(V,t1,t3,Dd);
  if(!r){svgSet('tz-svg','');set('tz-out','<p><b>Impossible:</b> the speeding-up and slowing-down stages alone cover \\('+g3(0.5*V*(t1+t3))+'\\) m, which is already more than \\('+Dd+'\\) m. No cruising time can fix that.</p>');return;}
  const tt=r.total,P=panel({x:44,y:16,w:380,h:190},[0,tt],[0,V*1.15],'t (s)','v (m/s)');let s=P.s;
  const pts=[[0,0],[t1,V],[t1+r.T,V],[tt,0]];s+=`<polygon points="${pts.map(p=>P.mx(p[0]).toFixed(1)+','+P.my(p[1]).toFixed(1)).join(' ')}" fill="${C.ac}" fill-opacity=".25"/>`+poly(pts.map(p=>[P.mx(p[0]),P.my(p[1])]),C.fg,2.6)+T((P.mx(0)+P.mx(t1))/2,P.my(V/3),'A\u2081',C.fg,'middle',12)+T((P.mx(t1)+P.mx(t1+r.T))/2,P.my(V/2),'A\u2082',C.fg,'middle',12)+T((P.mx(t1+r.T)+P.mx(tt))/2,P.my(V/3),'A\u2083',C.fg,'middle',12);
  svgSet('tz-svg',s);
  set('tz-out','<p>Areas: \\(\\tfrac12\\times'+V+'\\times'+t1+'='+g3(0.5*V*t1)+'\\), \\('+V+'T\\), \\(\\tfrac12\\times'+V+'\\times'+t3+'='+g3(0.5*V*t3)+'\\). Their sum is \\('+Dd+'\\): \\('+V+'T='+Dd+'-'+g3(0.5*V*(t1+t3))+'\\), so <b>\\(T='+g3(r.T)+'\\) s</b> and the whole journey takes \\('+g3(r.total)+'\\) s.</p>');}

/* ---------- tool 11: when suvat fails ---------- */
function varTool(){if(!$('vr-u'))return;
  const u=+$('vr-u').value,a0=+$('vr-a').value,k=+$('vr-k').value,t=+$('vr-t').value;lab('vr-uo',u+' m/s');lab('vr-ao',a0+' m/s\u00b2');lab('vr-ko',k+' m/s\u00b3');lab('vr-to',t.toFixed(1)+' s');
  const r=K.varying(u,a0,k,t),Tm=Math.max(t,1),ts=[],N=50;for(let i=0;i<=N;i++)ts.push(Tm*i/N);const tru=x=>K.varying(u,a0,k,x).s,nv=x=>K.varying(u,a0,k,x).naive;
  const arr=ts.map(tru).concat(ts.map(nv)),P=panel({x:44,y:14,w:380,h:200},[0,Tm],niceRange(Math.min(...arr,0),Math.max(...arr,0)),'t (s)','s (m)');
  svgSet('vr-svg',P.s+poly(ts.map(x=>[P.mx(x),P.my(tru(x))]),C.ac,2.6)+poly(ts.map(x=>[P.mx(x),P.my(nv(x))]),C.warn,2.2)+T(P.mx(Tm)-4,P.my(tru(Tm))-6,'true s',C.ac,'end',11)+T(P.mx(Tm)-4,P.my(nv(Tm))+14,'suvat, wrongly',C.warn,'end',11));
  set('vr-out','<p>The acceleration is \\(a='+a0+(k>=0?'+':'')+k+'t\\), which <b>changes</b> with time. Integrating gives \\(v='+g3(u)+'+'+a0+'t+'+g3(k/2)+'t^2\\) and \\(s='+g3(u)+'t+'+g3(a0/2)+'t^2+'+g3(k/6)+'t^3\\). At \\(t='+t.toFixed(1)+'\\): \\(v='+g3(r.v)+'\\), true \\(s='+g3(r.s)+'\\) m.</p>'
   +'<p>If you wrongly use constant-acceleration formulae with the average acceleration \\(\\dfrac{v-u}{t}='+g3(r.aAvg)+'\\), you get \\(s='+g3(r.naive)+'\\) m. '+(Math.abs(r.naive-r.s)<1e-9?'Here the two agree, because with \\(k=0\\) the acceleration is constant.':'The error is \\('+g3(r.naive-r.s)+'\\) m. Check that \\(a\\) is constant before using \\(s=ut+\\tfrac12at^2\\).')+'</p>');}

/* ---------- tool 12: spot the mistake ---------- */
K.DET=[
 {w:'A particle starts from rest with \\(v=t^2\\) m s\\(^{-1}\\). Working: "\\(a=\\dfrac{dv}{dt}=2t\\), at \\(t=3\\) \\(a=6\\), so \\(s=\\tfrac12at^2=\\tfrac12\\times6\\times9=27\\) m."',
  o:['Used a constant-acceleration formula although \\(a\\) is not constant','Differentiated \\(v\\) wrongly','Forgot the units','Used the wrong value of \\(t\\)'],a:0,fix:'Integrate: \\(s=\\int_0^3t^2\\,dt=\\left[\\dfrac{t^3}{3}\\right]_0^3=9\\) m. The acceleration changes with time, so \\(s=ut+\\tfrac12at^2\\) does not apply.'},
 {w:'A particle has \\(v=3t^2-12t+9\\) for \\(0\\le t\\le4\\). Working: "Distance \\(=\\int_0^4v\\,dt=[t^3-6t^2+9t]_0^4=4\\) m."',
  o:['Found the displacement, not the distance: \\(v\\) changes sign at \\(t=1\\) and \\(t=3\\)','Integrated wrongly','Used the wrong limits','Forgot the constant of integration'],a:0,fix:'\\(v=3(t-1)(t-3)\\). Split at \\(t=1\\) and \\(t=3\\): the displacements are \\(4\\), \\(-4\\) and \\(4\\), so the distance is \\(4+4+4=12\\) m.'},
 {w:'A ball is thrown up at \\(20\\) m s\\(^{-1}\\). Working (up positive): "\\(v=u+at\\), so at the top \\(0=20+10t\\), giving \\(t=-2\\) s."',
  o:['Used \\(a=+10\\) although up is positive and gravity points down','Used the wrong equation','Used the wrong initial velocity','Should have used \\(v^2=u^2+2as\\)'],a:0,fix:'With up positive, \\(a=-10\\): \\(0=20-10t\\), so \\(t=2\\) s. A negative time is a clue that a sign is wrong.'},
 {w:'A particle has \\(a=6t-12\\) and \\(v=9\\) when \\(t=0\\). Working: "\\(v=\\int a\\,dt=3t^2-12t\\)", and then the speed at \\(t=4\\) is given as \\(0\\).',
  o:['Left out the constant of integration \\(+9\\) from \\(v(0)=9\\)','Differentiated instead of integrating','Used the wrong value of \\(t\\)','Gave a speed instead of a velocity'],a:0,fix:'\\(v=3t^2-12t+c\\) and \\(v(0)=9\\) gives \\(c=9\\), so \\(v=3t^2-12t+9\\). At \\(t=4\\): \\(v=48-48+9=9\\) m s\\(^{-1}\\).'},
 {w:'A ball is thrown up at \\(15\\) m s\\(^{-1}\\) from the ground. Question: "How long until it hits the ground?" Working: "\\(0=15-10t\\), so \\(t=1.5\\) s."',
  o:['Found only the time to the highest point, not the time to return','Used the wrong sign for \\(g\\)','Used the wrong equation for the top','Should have used \\(v^2=u^2+2as\\)'],a:0,fix:'The ball takes \\(1.5\\) s to rise and \\(1.5\\) s to fall: \\(3\\) s. Or solve \\(0=15t-5t^2\\), \\(t=0\\) or \\(t=3\\).'},
 {w:'A particle accelerates uniformly from rest to \\(12\\) m s\\(^{-1}\\) in 5 s, then travels at \\(12\\) m s\\(^{-1}\\) for 4 s. Working: "Distance \\(=12\\times5+12\\times4=108\\) m."',
  o:['Used \\(\\text{speed}\\times\\text{time}\\) for the accelerating stage instead of the triangle \\(\\tfrac12\\times5\\times12\\)','Added the two stages wrongly','Used the wrong final speed','Forgot the units'],a:0,fix:'The first stage is a triangle: \\(\\tfrac12\\times5\\times12=30\\) m. Total \\(30+48=78\\) m.'}];
let dkI=0,dkOk=0,dkN=0,dkAns=false;
function detTool(){if(!$('dk-case'))return;const c=K.DET[dkI];dkAns=false;set('dk-case','<p><b>Case '+(dkI+1)+' of '+K.DET.length+'.</b> '+c.w+'</p>');
  $('dk-opts').innerHTML=c.o.map((o,i)=>`<button type="button" class="btn g" data-i="${i}">${o}</button>`).join('');MP.tex($('dk-opts'));set('dk-out','');}

ready(()=>{
  const bind=(ids,fn)=>{ids.forEach(i=>{const e=$(i);if(e){e.addEventListener('input',fn);e.addEventListener('change',fn);}});fn();};
  bind(['mv-u','mv-a','mv-t'],motion);
  bind(['sn-v','sn-a','sn-hide'],signs);
  bind(['vb-v0','vb-v1','vb-v2','vb-v3','vb-d1','vb-d2','vb-d3'],vtgraph);
  if($('gq-case')){gqTool();$('gq-opts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||gqDone)return;gqDone=true;const c=K.GQ[gqI],ok=+b.dataset.i===c.a;gqN++;gqOk+=ok?1:0;
      $('gq-opts').querySelectorAll('button').forEach(x=>{x.disabled=true;if(+x.dataset.i===c.a)x.classList.add('right');else if(x===b)x.classList.add('wrong');});lab('gq-score',gqOk+' of '+gqN+' right');
      set('gq-out','<p><b>'+(ok?'Correct.':'Not quite.')+'</b> '+({0:'A velocity-time graph for speed-up, cruise, brake is a trapezium: gradient positive, zero, then negative.',1:'Look at the gradient, not the picture of the path.',2:'The gradient of the velocity-time graph is the acceleration, and it is constant here.',3:'Check the gradient at each stage.'}[0]&&c.type==='v'?(gqI===0?'A velocity-time graph for speed-up, cruise, brake is a trapezium: gradient positive, zero, then negative.':'Up is positive and \\(a=-10\\) throughout, so \\(v\\) falls in a <b>straight line</b> from positive to negative. The parabola is the <i>height</i>-time graph, a different graph of the same motion.'):(gqI===1?'Constant velocity means a constant gradient on a displacement-time graph: a straight line sloping up.':gqI===3?'Starting at rest means the gradient starts at zero; a constant positive acceleration makes the gradient grow steadily, so the curve bends upwards (\\(s\\propto t^2\\)).':'Out at constant gradient, flat while at rest (gradient zero), back with a negative gradient to the start.'))+'</p>');});
    $('gq-next').addEventListener('click',()=>{gqI=(gqI+1)%K.GQ.length;gqTool();});}
  bind(['su-s','su-u','su-v','su-a','su-t'],suvatTool);
  bind(['bl-h','bl-u','bl-t'],ballTool);
  bind(['cl-c0','cl-c1','cl-c2','cl-c3','cl-T','cl-s0'],calcTool);
  bind(['me-a','me-v','me-d'],meetTool);
  bind(['st-v','st-a','st-r'],stopTool);
  bind(['tz-v','tz-a','tz-b','tz-d'],trapTool);
  bind(['vr-u','vr-a','vr-k','vr-t'],varTool);
  if($('dk-case')){detTool();$('dk-opts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||dkAns)return;dkAns=true;const c=K.DET[dkI],ok=+b.dataset.i===c.a;dkN++;dkOk+=ok?1:0;
      $('dk-opts').querySelectorAll('button').forEach(x=>{x.disabled=true;if(+x.dataset.i===c.a)x.classList.add('right');else if(x===b)x.classList.add('wrong');});lab('dk-score',dkOk+' of '+dkN+' right');
      set('dk-out','<p><b>'+(ok?'Correct.':'Not quite.')+'</b> The slip: '+c.o[c.a]+'.</p><p>'+c.fix+'</p>');});
    $('dk-next').addEventListener('click',()=>{dkI=(dkI+1)%K.DET.length;detTool();});}
});
})();
