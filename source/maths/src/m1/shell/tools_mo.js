/* M1 Chapter 3 (Momentum) interactive tools. Uses window.MP (tex) from chapter.js.
   window.MPM exposes the pure functions so the tests can compare them with independent numerics (exact momentum balance,
   brute-force random cases, the kinetic-energy-loss identity). Right is positive on every diagram; g = 10. */
(function(){
const $=id=>document.getElementById(id);
const MP=window.MP||{tex:()=>{}};
function ready(fn){if(document.readyState!=='loading')fn();else window.addEventListener('DOMContentLoaded',fn);}
const g3=v=>{if(!isFinite(v))return '\u221e';const s=String(+Number(v).toPrecision(3));return s==='-0'?'0':s;};
const set=(id,html)=>{const e=$(id);if(!e)return;e.innerHTML=html;MP.tex(e);};
const lab=(id,v)=>{const e=$(id);if(e)e.textContent=v;};
const svgSet=(id,h)=>{const e=$(id);if(e)e.innerHTML=h;};
const M={};window.MPM=M;
const EPS=1e-9;
/* ================= pure functions ================= */
M.p=(m,v)=>m*v;
M.total=(ms,vs)=>ms.reduce((s,m,i)=>s+m*vs[i],0);
M.coalesce=(m1,u1,m2,u2)=>(m1*u1+m2*u2)/(m1+m2);
M.sep=(m1,u1,m2,u2,v1)=>(m1*u1+m2*u2-m1*v1)/m2;
M.ke=(ms,vs)=>ms.reduce((s,m,i)=>s+0.5*m*vs[i]*vs[i],0);
M.keLossCoalesce=(m1,u1,m2,u2)=>0.5*m1*m2/(m1+m2)*(u1-u2)*(u1-u2);
// A starts to the left of B. They collide only if A is closing on B (u1>u2). After a separating collision B must not be behind A.
M.collides=(u1,u2)=>u1-u2>EPS;
M.validSep=(u1,u2,v1,v2)=>M.collides(u1,u2)&&v2-v1>=-1e-9;
// solver: mode 'v2' (find B after), 'm2' (find mass of B), 'u1' (find A before). k holds the knowns.
M.solve=(mode,k)=>{const {m1,u1,m2,u2,v1,v2}=k;
  if(mode==='v2')return m2===0?null:(m1*u1+m2*u2-m1*v1)/m2;
  if(mode==='m2'){const d=v2-u2;return Math.abs(d)<EPS?null:m1*(u1-v1)/d;}
  if(mode==='u1')return m1===0?null:(m1*v1+m2*v2-m2*u2)/m1;
  return null;};
M.recoil=(Mg,m,v)=>-m*v/Mg;
M.slide=(v,a)=>({s:v*v/(2*a),t:Math.abs(v)/a});
M.chain=(m1,u1,m2,m3)=>{const v1=m1*u1/(m1+m2),v2=(m1+m2)*v1/(m1+m2+m3);return {v1,v2,direct:m1*u1/(m1+m2+m3)};};
M.dirOf=(P)=>Math.abs(P)<EPS?'rest':P>0?'right':'left';
/* ================= svg helpers ================= */
const C={ac:'var(--ac)',ac2:'var(--ac2)',fg:'var(--fg)',mut:'var(--mut)',bad:'var(--bad,#c0392b)',ok:'var(--ok,#2e8b57)',warn:'var(--warn,#c47a00)'};
const T=(x,y,s,col,anc,sz)=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="${col||C.mut}" text-anchor="${anc||'start'}"${sz?` font-size="${sz}"`:''}>${s}</text>`;
const L=(x1,y1,x2,y2,col,w,dash)=>`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col||C.mut}" stroke-width="${w||1.2}"${dash?' stroke-dasharray="4 4"':''}/>`;
const R=(x,y,w,h,col,op)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(w,0).toFixed(1)}" height="${h}" fill="${col}"${op?` fill-opacity="${op}"`:''}/>`;
function arrow(x1,y1,x2,y2,col,w){const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy);if(l<2)return '';const ux=dx/l,uy=dy/l,h=Math.min(9,l*.45),bx=x2-ux*h,by=y2-uy*h;return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${col}" stroke-width="${w||2.4}"/><polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${(bx-uy*h*.45).toFixed(1)},${(by+ux*h*.45).toFixed(1)} ${(bx+uy*h*.45).toFixed(1)},${(by-ux*h*.45).toFixed(1)}" fill="${col}"/>`;}
// momentum bars: rows [{label,val,col}] drawn about a zero line; scale by max abs
function bars(rows,x0,y0,w,rowH,maxAbs){const mid=x0+w/2,sc=(w/2-6)/Math.max(maxAbs,1e-9);let s=L(mid,y0-4,mid,y0+rows.length*rowH,C.mut,1);
  rows.forEach((r,i)=>{const y=y0+i*rowH,len=r.val*sc;s+=T(x0-4,y+rowH*0.62,r.label,C.mut,'end',10)+R(Math.min(mid,mid+len),y+3,Math.abs(len),rowH-8,r.col)+T(len>=0?mid+len+4:mid+len-4,y+rowH*0.62,g3(r.val),C.fg,len>=0?'start':'end',10);});return s;}
// body: a block with an arrow for its velocity
function body(x,y,m,v,col,name,lbl){const w=14+Math.sqrt(Math.max(m,0.1))*9,a=Math.max(-12,Math.min(12,v));let s=R(x-w/2,y-w,w,w,col,.85)+T(x,y-w/2+4,name,'#fff','middle',12);if(Math.abs(v)>EPS)s+=arrow(x,y-w-8,x+a*7,y-w-8,col,2.6)+T(x+a*3.5,y-w-16,(lbl||g3(v))+' m/s',C.fg,'middle',10);return s;}
const ground=(y,w)=>L(10,y,w-10,y,C.fg,1.5);
const sgn=v=>(v<0?'\u2212':'')+g3(Math.abs(v));

/* ---------- tool 1: sign trainer ---------- */
function psign(){if(!$('ps-m'))return;
  const m=+$('ps-m').value,v=+$('ps-v').value,flip=$('ps-flip').checked;lab('ps-mo',m+' kg');lab('ps-vo',v+' m/s (to the right)');
  const sg=flip?-1:1,p=sg*m*v;
  let s=ground(150,440)+T(430,142,flip?'+ is to the LEFT':'+ is to the right',C.ac,'end',12)+(flip?arrow(420,126,380,126,C.ac,2):arrow(380,126,420,126,C.ac,2));
  s+=body(220,150,m,v,C.ac2,'m');svgSet('ps-svg',s);
  set('ps-out','<p>The particle really moves '+(v>0?'to the right':v<0?'to the left':'not at all')+'. With the positive direction chosen '+(flip?'to the <b>left</b>':'to the <b>right</b>')+', its velocity is \\('+sgn(sg*v)+'\\) m s\\(^{-1}\\) and its momentum is \\(p='+m+'\\times('+sgn(sg*v)+')='+sgn(p)+'\\) kg m s\\(^{-1}\\).</p><p>Flipping the convention changes every sign but not the physics: speed is \\('+g3(Math.abs(v))+'\\) m s\\(^{-1}\\) and the magnitude of momentum is \\('+g3(Math.abs(m*v))+'\\) kg m s\\(^{-1}\\) either way. <b>State your positive direction</b> and the signs will look after themselves.</p>');}

/* ---------- tool 2: separating collision ---------- */
function collide(){if(!$('co-m1'))return;
  const m1=+$('co-m1').value,u1=+$('co-u1').value,m2=+$('co-m2').value,u2=+$('co-u2').value,v1=+$('co-v1').value;
  lab('co-m1o',m1+' kg');lab('co-u1o',u1+' m/s');lab('co-m2o',m2+' kg');lab('co-u2o',u2+' m/s');lab('co-v1o',v1+' m/s');
  const P=M.total([m1,m2],[u1,u2]),v2=M.sep(m1,u1,m2,u2,v1),ok=M.validSep(u1,u2,v1,v2),Pa=M.total([m1,m2],[v1,v2]);
  const mx=Math.max(Math.abs(m1*u1),Math.abs(m2*u2),Math.abs(m1*v1),Math.abs(m2*v2),Math.abs(P),1);
  let s=T(10,14,'before',C.mut,'start',11)+body(110,70,m1,u1,C.ac,'A')+body(250,70,m2,u2,C.warn,'B')+ground(72,440)
   +T(10,104,'after',C.mut,'start',11)+body(110,160,m1,v1,C.ac,'A')+body(250,160,m2,v2,C.warn,'B')+ground(162,440);
  svgSet('co-svg',s);
  svgSet('co-bars',bars([{label:'A before',val:m1*u1,col:C.ac},{label:'B before',val:m2*u2,col:C.warn},{label:'total before',val:P,col:C.fg},{label:'A after',val:m1*v1,col:C.ac},{label:'B after',val:m2*v2,col:C.warn},{label:'total after',val:Pa,col:C.fg}],80,6,340,26,mx));
  set('co-out','<p>Take right as positive. Total momentum before: \\('+m1+'('+sgn(u1)+')+'+m2+'('+sgn(u2)+')='+sgn(P)+'\\). After: \\('+m1+'('+sgn(v1)+')+'+m2+'v='+sgn(P)+'\\), so \\(v_B='+g3(v2)+'\\) m s\\(^{-1}\\).</p>'
   +'<p>Total after \\('+sgn(Pa)+'\\): the same as before, whichever \\(v_A\\) you choose.</p>'
   +(!M.collides(u1,u2)?'<p><b>No collision happens:</b> A is not moving faster than B, so it never catches up. Increase \\(u_A\\) or reduce \\(u_B\\).</p>':ok?'':'<p><b>Not physically possible:</b> B would be moving slower than A and still be in front of it, so A would have to pass through B. A real collision needs \\(v_B\\ge v_A\\). Momentum alone cannot rule this out: the question must give you enough to decide.</p>'));}

/* ---------- tool 3: coalescing ---------- */
function coalesceTool(){if(!$('cs-m1'))return;
  const m1=+$('cs-m1').value,u1=+$('cs-u1').value,m2=+$('cs-m2').value,u2=+$('cs-u2').value;lab('cs-m1o',m1+' kg');lab('cs-u1o',u1+' m/s');lab('cs-m2o',m2+' kg');lab('cs-u2o',u2+' m/s');
  const P=M.total([m1,m2],[u1,u2]),v=M.coalesce(m1,u1,m2,u2),mx=Math.max(Math.abs(m1*u1),Math.abs(m2*u2),Math.abs(P),1);
  let s=T(10,14,'before',C.mut,'start',11)+body(110,70,m1,u1,C.ac,'A')+body(250,70,m2,u2,C.warn,'B')+ground(72,440)+T(10,104,'after',C.mut,'start',11)+body(180,160,m1+m2,v,C.ok,'A+B')+ground(162,440);
  svgSet('cs-svg',s);svgSet('cs-bars',bars([{label:'A before',val:m1*u1,col:C.ac},{label:'B before',val:m2*u2,col:C.warn},{label:'total before',val:P,col:C.fg},{label:'A+B after',val:(m1+m2)*v,col:C.ok}],80,6,340,26,mx));
  set('cs-out','<p>\\('+m1+'('+sgn(u1)+')+'+m2+'('+sgn(u2)+')=('+m1+'+'+m2+')v\\), so \\(v=\\dfrac{'+sgn(P)+'}{'+(m1+m2)+'}='+sgn(v)+'\\) m s\\(^{-1}\\).</p><p>'+(Math.abs(v)<EPS?'The combined particle is <b>at rest</b>: the two momenta cancelled exactly.':'The combined particle moves <b>'+(v>0?'to the right':'to the left')+'</b> at speed \\('+g3(Math.abs(v))+'\\) m s\\(^{-1}\\): the particle with the larger <b>momentum</b> (not necessarily the larger speed or mass) decides the direction.')+'</p>');}

/* ---------- tool 4: recoil ---------- */
function recoilTool(){if(!$('rc-M'))return;
  const Mg=+$('rc-M').value,m=+$('rc-m').value,v=+$('rc-v').value;lab('rc-Mo',Mg+' kg');lab('rc-mo',m+' kg');lab('rc-vo',v+' m/s');
  const V=M.recoil(Mg,m,v);let s=ground(120,440)+body(150,120,Math.min(Mg,30),V,C.ac,'M')+body(310,120,Math.min(Math.max(m*60,0.6),6),12,C.warn,'m',g3(v));svgSet('rc-svg',s);
  set('rc-out','<p>Total momentum before \\(=0\\) (both at rest). Take the bullet\'s direction as positive: \\('+Mg+'V+'+m+'('+v+')=0\\), so \\(V='+g3(V)+'\\) m s\\(^{-1}\\).</p><p>The gun moves <b>backwards</b> at \\('+g3(Math.abs(V))+'\\) m s\\(^{-1}\\). The two momenta are equal and opposite (\\('+g3(m*v)+'\\) each way), so the more massive body moves more slowly. Kinetic energy after: \\('+g3(0.5*Mg*V*V+0.5*m*v*v)+'\\) J, from nothing before: it comes from stored (chemical) energy, so kinetic energy is <b>not</b> conserved in an explosion.</p>');}

/* ---------- tool 5: centre of mass line ---------- */
function cmTool(){if(!$('cm-m1'))return;
  const m1=+$('cm-m1').value,u1=+$('cm-u1').value,m2=+$('cm-m2').value,u2=+$('cm-u2').value,d=+$('cm-d').value;lab('cm-m1o',m1+' kg');lab('cm-u1o',u1+' m/s');lab('cm-m2o',m2+' kg');lab('cm-u2o',u2+' m/s');lab('cm-do',d+' m');
  if(!M.collides(u1,u2)){svgSet('cm-svg','');set('cm-out','<p>A never catches B (\\(u_A\\le u_B\\)), so there is no collision. Increase \\(u_A\\) or reduce \\(u_B\\).</p>');return;}
  const tc=d/(u1-u2),v=M.coalesce(m1,u1,m2,u2),Tm=tc*2,xA=t=>t<=tc?u1*t:u1*tc+v*(t-tc),xB=t=>t<=tc?d+u2*t:u1*tc+v*(t-tc),xc=t=>(m1*xA(t)+m2*xB(t))/(m1+m2);
  const N=60,ts=[];for(let i=0;i<=N;i++)ts.push(Tm*i/N);const all=ts.flatMap(t=>[xA(t),xB(t)]),lo=Math.min(...all,0),hi=Math.max(...all,d);
  const bx={x:44,y:14,w:380,h:200},mx=t=>bx.x+t/Tm*bx.w,my=x=>bx.y+bx.h-(x-lo)/(hi-lo||1)*bx.h;
  const pl=(f,c,w)=>`<polyline points="${ts.map(t=>mx(t).toFixed(1)+','+my(f(t)).toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="${w||2.4}"/>`;
  svgSet('cm-svg',`<rect x="${bx.x}" y="${bx.y}" width="${bx.w}" height="${bx.h}" fill="none" stroke="${C.mut}" stroke-opacity=".35"/>`+pl(xA,C.ac)+pl(xB,C.warn)+pl(xc,C.fg,1.6).replace('/>',' stroke-dasharray="5 4"/>')+L(mx(tc),bx.y,mx(tc),bx.y+bx.h,C.bad,1,true)+T(mx(tc)+4,bx.y+12,'collision t = '+g3(tc)+' s',C.bad,'start',10)+T(bx.x+bx.w,bx.y+bx.h+12,'t (s)',C.mut,'end',10)+T(bx.x+3,bx.y-4,'position x (m)',C.mut,'start',10)+T(mx(Tm)-4,my(xA(Tm))-6,'A',C.ac,'end',11)+T(mx(Tm)-4,my(xB(Tm))+14,'B',C.warn,'end',11));
  const vcm=(m1*u1+m2*u2)/(m1+m2);
  set('cm-out','<p>The dashed line is the centre of mass of the pair. It is straight all the way through the collision, with constant velocity \\(\\dfrac{m_1u_1+m_2u_2}{m_1+m_2}='+g3(vcm)+'\\) m s\\(^{-1}\\), which is exactly the common velocity \\(v='+g3(v)+'\\) m s\\(^{-1}\\) after they coalesce. That is conservation of momentum seen on a graph: the pair\'s total momentum is \\((m_1+m_2)\\) times this velocity, and nothing changes it.</p>');}

/* ---------- tool 6: solve for the unknown ---------- */
function solverTool(){if(!$('sv-mode'))return;
  const mode=$('sv-mode').value,k={m1:+$('sv-m1').value,u1:+$('sv-u1').value,m2:+$('sv-m2').value,u2:+$('sv-u2').value,v1:+$('sv-v1').value,v2:+$('sv-v2').value};
  ['m1','u1','m2','u2','v1','v2'].forEach(x=>{const e=$('sv-'+x);if(e)e.disabled=false;});
  const unk={v2:'v2',m2:'m2',u1:'u1'}[mode];$('sv-'+unk).disabled=true;
  const val=M.solve(mode,k);['m1','u1','m2','u2','v1','v2'].forEach(x=>lab('sv-'+x+'o',x==='m1'||x==='m2'?k[x]+' kg':k[x]+' m/s'));
  const fm={v2:'v_B',m2:'m_B',u1:'u_A'}[mode];lab('sv-'+unk+'o','unknown');
  const eq='\\(m_Au_A+m_Bu_B=m_Av_A+m_Bv_B\\)';
  if(val===null||!isFinite(val)){set('sv-out','<p>'+eq+'. These numbers cannot determine the unknown (a division by zero). Change a value.</p>');return;}
  const t=(m,v,sym)=>sym?`${m}${sym}`:`${m}(${sgn(v)})`;
  const num='\\('+t(k.m1,k.u1,mode==='u1'?'u_A':null)+'+'+(mode==='m2'?'m_B('+sgn(k.u2)+')':t(k.m2,k.u2))+'='+t(k.m1,k.v1)+'+'+(mode==='m2'?'m_B('+sgn(k.v2)+')':t(k.m2,k.v2,mode==='v2'?'v_B':null))+'\\)';
  let note='';if(mode==='m2'&&val<0)note='<p><b>Negative mass:</b> impossible, so these velocities cannot occur together. Check the signs.</p>';
  if(mode==='v2'&&!M.validSep(k.u1,k.u2,k.v1,val))note='<p><b>Check:</b> either A never reaches B, or B would end up behind A, so this collision cannot happen as described.</p>';
  set('sv-out','<p>'+eq+', with the unknown \\('+fm+'\\) kept as a letter:</p><p>'+num+'</p><p><b>\\('+fm+'='+g3(val)+'\\)'+(mode==='m2'?' kg':' m s\\(^{-1}\\)')+'.</b> Check by substituting back: total before \\('+g3(M.total([k.m1,mode==='m2'?val:k.m2],[mode==='u1'?val:k.u1,k.u2]))+'\\), total after \\('+g3(M.total([k.m1,mode==='m2'?val:k.m2],[k.v1,mode==='v2'?val:k.v2]))+'\\).</p>'+note);}

/* ---------- tool 7: collide then slide ---------- */
function slideTool(){if(!$('sl-m1'))return;
  const m1=+$('sl-m1').value,u1=+$('sl-u1').value,m2=+$('sl-m2').value,a=+$('sl-a').value;lab('sl-m1o',m1+' kg');lab('sl-u1o',u1+' m/s');lab('sl-m2o',m2+' kg');lab('sl-ao',a+' m/s\u00b2');
  const v=M.coalesce(m1,u1,m2,0),sl=M.slide(v,a),Tm=sl.t*1.15||1,bx={x:44,y:14,w:380,h:170},mx=t=>bx.x+t/Tm*bx.w,my=y=>bx.y+bx.h-y/(v*1.15)*bx.h;
  svgSet('sl-svg',`<rect x="${bx.x}" y="${bx.y}" width="${bx.w}" height="${bx.h}" fill="none" stroke="${C.mut}" stroke-opacity=".35"/>`+`<polygon points="${mx(0).toFixed(1)},${my(0).toFixed(1)} ${mx(0).toFixed(1)},${my(v).toFixed(1)} ${mx(sl.t).toFixed(1)},${my(0).toFixed(1)}" fill="${C.ac}" fill-opacity=".25"/>`+L(mx(0),my(v),mx(sl.t),my(0),C.fg,2.6)+T(bx.x+bx.w,bx.y+bx.h+12,'t (s) after the collision',C.mut,'end',10)+T(bx.x+3,bx.y-4,'speed (m/s)',C.mut,'start',10)+T(mx(sl.t/2),my(v/2)-8,'area = distance '+g3(sl.s)+' m',C.fg,'start',11));
  set('sl-out','<p><b>Stage 1 (collision, momentum):</b> \\('+m1+'('+u1+')=('+m1+'+'+m2+')v\\), so \\(v='+g3(v)+'\\) m s\\(^{-1}\\).</p><p><b>Stage 2 (sliding, constant deceleration \\('+a+'\\)):</b> \\(0=v^2-2as\\) gives \\(s='+g3(sl.s)+'\\) m, and \\(0=v-at\\) gives \\(t='+g3(sl.t)+'\\) s. Momentum is <b>not</b> conserved in stage 2: friction is an external force. Use momentum for the impact only, then constant-acceleration equations for the slide.</p>');}

/* ---------- tool 8: kinetic energy ---------- */
function keTool(){if(!$('ke-m1'))return;
  const m1=+$('ke-m1').value,u1=+$('ke-u1').value,m2=+$('ke-m2').value,u2=+$('ke-u2').value;lab('ke-m1o',m1+' kg');lab('ke-u1o',u1+' m/s');lab('ke-m2o',m2+' kg');lab('ke-u2o',u2+' m/s');
  const v=M.coalesce(m1,u1,m2,u2),k0=M.ke([m1,m2],[u1,u2]),k1=M.ke([m1+m2],[v]),loss=k0-k1,P0=M.total([m1,m2],[u1,u2]),P1=(m1+m2)*v,mx=Math.max(k0,1);
  const row=(y,l,val,col)=>T(88,y+16,l,C.mut,'end',11)+R(96,y,val/mx*300,22,col)+T(100+val/mx*300,y+16,g3(val)+' J',C.fg,'start',11);
  svgSet('ke-svg',row(6,'KE before',k0,C.ac)+row(36,'KE after',k1,C.ok)+row(66,'KE lost',loss,C.bad)+T(6,118,'momentum before: '+g3(P0)+' kg m/s',C.mut,'start',11)+T(6,138,'momentum after: '+g3(P1)+' kg m/s',C.mut,'start',11));
  set('ke-out','<p>The pair coalesce at \\(v='+g3(v)+'\\) m s\\(^{-1}\\). Kinetic energy before \\('+g3(k0)+'\\) J, after \\('+g3(k1)+'\\) J, so <b>\\('+g3(loss)+'\\) J is lost</b>. Check: \\(\\dfrac{m_1m_2}{2(m_1+m_2)}(u_1-u_2)^2='+g3(M.keLossCoalesce(m1,u1,m2,u2))+'\\) J.</p><p>Momentum is the same before and after (\\('+g3(P0)+'\\)) but kinetic energy is lost, converted to heat, sound and deformation. The loss is zero only when \\(u_1=u_2\\) (nothing collides). <b>Never</b> use "kinetic energy before = kinetic energy after" to find an unknown speed in a coalescing collision; momentum is the equation to use.</p>');}

/* ---------- tool 9: spot the mistake ---------- */
M.DET=[
 {w:'A \\(3\\) kg particle at \\(4\\) m s\\(^{-1}\\) hits a \\(2\\) kg particle moving towards it at \\(3\\) m s\\(^{-1}\\), and they coalesce. Working: "\\(3(4)+2(3)=5v\\), so \\(v=3.6\\) m s\\(^{-1}\\)."',
  o:['Gave the second particle a positive velocity although it is moving the opposite way','Added the masses wrongly','Used the wrong total mass','Forgot the unit'],a:0,fix:'With right positive the second particle has velocity \\(-3\\): \\(3(4)+2(-3)=5v\\), so \\(v=\\dfrac65=1.2\\) m s\\(^{-1}\\) to the right.'},
 {w:'A \\(2\\) kg particle at \\(6\\) m s\\(^{-1}\\) hits a stationary \\(4\\) kg particle and rebounds at \\(2\\) m s\\(^{-1}\\). Working: "\\(2(6)=2(2)+4v\\), so \\(v=2\\) m s\\(^{-1}\\)."',
  o:['Used \\(+2\\) for the rebounding particle, which is moving in the opposite direction','Used the wrong mass for the stationary particle','Forgot that the stationary particle has no momentum','Solved the equation wrongly'],a:0,fix:'The rebound velocity is \\(-2\\): \\(2(6)=2(-2)+4v\\), so \\(v=4\\) m s\\(^{-1}\\).'},
 {w:'A \\(3\\) kg particle at \\(5\\) m s\\(^{-1}\\) hits a stationary \\(2\\) kg particle and they coalesce. Working: "Kinetic energy is conserved, so \\(\\tfrac12(3)(25)=\\tfrac12(5)v^2\\), giving \\(v=3.87\\) m s\\(^{-1}\\)."',
  o:['Used conservation of kinetic energy instead of conservation of momentum','Used the wrong mass in the kinetic energy','Forgot to square the speed','Used the wrong initial speed'],a:0,fix:'Momentum is conserved, not kinetic energy: \\(3(5)=5v\\), so \\(v=3\\) m s\\(^{-1}\\). The kinetic energy lost is \\(37.5-22.5=15\\) J.'},
 {w:'After a collision, the velocity of a particle works out as \\(-2\\) m s\\(^{-1}\\). The question asks for its speed. Working: "Speed \\(=-2\\) m s\\(^{-1}\\)."',
  o:['Gave a signed velocity where a speed was asked','Used the wrong equation','Made an arithmetic error','Used the wrong units'],a:0,fix:'Speed is the magnitude: \\(2\\) m s\\(^{-1}\\), and say the direction (to the left) in words.'},
 {w:'A \\(0.2\\) kg ball at \\(5\\) m s\\(^{-1}\\) hits a stationary \\(300\\) g ball and they coalesce. Working: "\\(0.2(5)=(0.2+300)v\\), so \\(v=0.0033\\) m s\\(^{-1}\\)."',
  o:['Did not convert grams to kilograms before adding the masses','Forgot the momentum of the stationary ball','Used the wrong speed','Added the masses instead of subtracting'],a:0,fix:'\\(300\\) g \\(=0.3\\) kg: \\(0.2(5)=0.5v\\), so \\(v=2\\) m s\\(^{-1}\\).'},
 {w:'A \\(2\\) kg particle at \\(6\\) m s\\(^{-1}\\) coalesces with a \\(1\\) kg particle at rest, and the \\(3\\) kg body then slides to rest on a rough surface, decelerating at \\(2\\) m s\\(^{-2}\\). Working: "Momentum is conserved while sliding, so \\(3v=2(6)\\) and it never stops."',
  o:['Applied conservation of momentum to the sliding stage, where friction acts','Used the wrong mass','Forgot the collision stage','Used the wrong deceleration'],a:0,fix:'Momentum is only conserved <b>across the collision</b>. After it, friction is an external force: \\(v=4\\) from the collision, then \\(0=16-2(2)s\\) gives \\(s=4\\) m.'}];
let dkI=0,dkOk=0,dkN=0,dkAns=false;
function detTool(){if(!$('dk-case'))return;const c=M.DET[dkI];dkAns=false;set('dk-case','<p><b>Case '+(dkI+1)+' of '+M.DET.length+'.</b> '+c.w+'</p>');
  $('dk-opts').innerHTML=c.o.map((o,i)=>`<button type="button" class="btn g" data-i="${i}">${o}</button>`).join('');MP.tex($('dk-opts'));set('dk-out','');}

/* ---------- tool 10: before/after table ---------- */
M.TB=[{m1:2,u1:5,m2:3,u2:1,v1:1,txt:'A (2 kg, 5 m/s) catches B (3 kg, 1 m/s); afterwards A moves at 1 m/s.'},
 {m1:4,u1:6,m2:2,u2:-3,v1:2,txt:'A (4 kg, 6 m/s right) meets B (2 kg, 3 m/s left); afterwards A moves at 2 m/s to the right.'},
 {m1:2,u1:6,m2:4,u2:0,v1:-2,txt:'A (2 kg, 6 m/s) hits stationary B (4 kg) and rebounds at 2 m/s.'},
 {m1:3,u1:4,m2:5,u2:-2,v1:null,txt:'A (3 kg, 4 m/s right) and B (5 kg, 2 m/s left) coalesce.'}];
M.tbAnswer=c=>{if(c.v1===null){const v=M.coalesce(c.m1,c.u1,c.m2,c.u2);return {pa0:c.m1*c.u1,pb0:c.m2*c.u2,pa1:c.m1*v,pb1:c.m2*v};}
  const v2=M.sep(c.m1,c.u1,c.m2,c.u2,c.v1);return {pa0:c.m1*c.u1,pb0:c.m2*c.u2,pa1:c.m1*c.v1,pb1:c.m2*v2};};
let tbI=0;
function tbTool(){if(!$('tb-case'))return;const c=M.TB[tbI];set('tb-case','<p><b>Scenario '+(tbI+1)+' of '+M.TB.length+'.</b> '+c.txt+' Right is positive. Fill in the four momenta (kg m s\\(^{-1}\\)).</p>');['pa0','pb0','pa1','pb1'].forEach(k=>{$('tb-'+k).value='';});set('tb-out','');}
function tbCheck(){const c=M.TB[tbI],a=M.tbAnswer(c),got={};let bad=[];
  ['pa0','pb0','pa1','pb1'].forEach(k=>{const raw=$('tb-'+k).value.trim().replace(',','.');got[k]=raw===''||isNaN(+raw)?null:+raw;if(got[k]===null||Math.abs(got[k]-a[k])>0.011)bad.push(k);});
  const names={pa0:'A before',pb0:'B before',pa1:'A after',pb1:'B after'};
  if(Object.values(got).some(x=>x===null)){set('tb-out','<p>Fill in all four boxes with numbers.</p>');return;}
  const tb=got.pa0+got.pb0,ta=got.pa1+got.pb1;
  set('tb-out','<p>Your totals: before \\('+sgn(tb)+'\\), after \\('+sgn(ta)+'\\). '+(Math.abs(tb-ta)<0.011?'<b>Balanced.</b>':'<b>Not balanced</b> (difference \\('+g3(tb-ta)+'\\)): momentum must be the same before and after, so one entry has the wrong value or sign.')+'</p>'
   +(bad.length?'<p>Check: '+bad.map(k=>names[k]).join(', ')+'. The correct row is \\('+sgn(a.pa0)+',\\ '+sgn(a.pb0)+'\\) before and \\('+sgn(a.pa1)+',\\ '+sgn(a.pb1)+'\\) after.</p>':'<p><b>All four correct.</b></p>'));}

/* ---------- tool 11: predict the direction ---------- */
M.PD=[[3,5,2,-1],[1,4,5,-2],[4,-3,2,6],[2,6,3,-4],[5,2,2,-5],[3,-4,6,2],[2,5,2,-5]];
let pdI=0,pdOk=0,pdN=0,pdDone=false;
function pdTool(){if(!$('pd-case'))return;const [m1,u1,m2,u2]=M.PD[pdI];pdDone=false;
  set('pd-case','<p><b>Case '+(pdI+1)+' of '+M.PD.length+'.</b> A \\('+m1+'\\) kg particle with velocity \\('+sgn(u1)+'\\) m s\\(^{-1}\\) coalesces with a \\('+m2+'\\) kg particle with velocity \\('+sgn(u2)+'\\) m s\\(^{-1}\\) (right positive). Which way does the combined particle move?</p>');
  set('pd-out','');$('pd-opts').querySelectorAll('button').forEach(b=>{b.disabled=false;b.classList.remove('right','wrong');});}

/* ---------- tool 12: two-stage chain ---------- */
function chainTool(){if(!$('cn-m1'))return;
  const m1=+$('cn-m1').value,u1=+$('cn-u1').value,m2=+$('cn-m2').value,m3=+$('cn-m3').value;lab('cn-m1o',m1+' kg');lab('cn-u1o',u1+' m/s');lab('cn-m2o',m2+' kg');lab('cn-m3o',m3+' kg');
  const r=M.chain(m1,u1,m2,m3);let s=T(10,14,'start',C.mut,'start',11)+body(80,66,m1,u1,C.ac,'A')+body(200,66,m2,0,C.warn,'B')+body(320,66,m3,0,C.ac2,'C')+ground(68,440)
    +T(10,104,'after A hits B',C.mut,'start',11)+body(140,150,m1+m2,r.v1,C.ok,'AB')+body(320,150,m3,0,C.ac2,'C')+ground(152,440);
  svgSet('cn-svg',s);
  set('cn-out','<p><b>Stage 1:</b> \\('+m1+'('+u1+')=('+m1+'+'+m2+')v_1\\), so \\(v_1='+g3(r.v1)+'\\) m s\\(^{-1}\\).</p><p><b>Stage 2:</b> \\('+(m1+m2)+'('+g3(r.v1)+')=('+(m1+m2+m3)+')v_2\\), so \\(v_2='+g3(r.v2)+'\\) m s\\(^{-1}\\).</p><p><b>One step:</b> the whole system had total momentum \\('+g3(m1*u1)+'\\) and finishes with total mass \\('+(m1+m2+m3)+'\\) kg, so \\(v=\\dfrac{'+g3(m1*u1)+'}{'+(m1+m2+m3)+'}='+g3(r.direct)+'\\) m s\\(^{-1}\\), the same. Do the stages in order only when a question asks for the speed after the first one.</p>');}

ready(()=>{
  const bind=(ids,fn)=>{ids.forEach(i=>{const e=$(i);if(e){e.addEventListener('input',fn);e.addEventListener('change',fn);}});fn();};
  bind(['ps-m','ps-v','ps-flip'],psign);
  bind(['co-m1','co-u1','co-m2','co-u2','co-v1'],collide);
  bind(['cs-m1','cs-u1','cs-m2','cs-u2'],coalesceTool);
  bind(['rc-M','rc-m','rc-v'],recoilTool);
  bind(['cm-m1','cm-u1','cm-m2','cm-u2','cm-d'],cmTool);
  bind(['sv-mode','sv-m1','sv-u1','sv-m2','sv-u2','sv-v1','sv-v2'],solverTool);
  bind(['sl-m1','sl-u1','sl-m2','sl-a'],slideTool);
  bind(['ke-m1','ke-u1','ke-m2','ke-u2'],keTool);
  bind(['cn-m1','cn-u1','cn-m2','cn-m3'],chainTool);
  if($('dk-case')){detTool();$('dk-opts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||dkAns)return;dkAns=true;const c=M.DET[dkI],ok=+b.dataset.i===c.a;dkN++;dkOk+=ok?1:0;
      $('dk-opts').querySelectorAll('button').forEach(x=>{x.disabled=true;if(+x.dataset.i===c.a)x.classList.add('right');else if(x===b)x.classList.add('wrong');});lab('dk-score',dkOk+' of '+dkN+' right');
      set('dk-out','<p><b>'+(ok?'Correct.':'Not quite.')+'</b> The slip: '+c.o[c.a]+'.</p><p>'+c.fix+'</p>');});
    $('dk-next').addEventListener('click',()=>{dkI=(dkI+1)%M.DET.length;detTool();});}
  if($('tb-case')){tbTool();$('tb-check').addEventListener('click',tbCheck);$('tb-next').addEventListener('click',()=>{tbI=(tbI+1)%M.TB.length;tbTool();});}
  if($('pd-case')){pdTool();$('pd-opts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||pdDone)return;pdDone=true;const [m1,u1,m2,u2]=M.PD[pdI],P=m1*u1+m2*u2,right=M.dirOf(P),ok=b.dataset.d===right;pdN++;pdOk+=ok?1:0;
      $('pd-opts').querySelectorAll('button').forEach(x=>{x.disabled=true;if(x.dataset.d===right)x.classList.add('right');else if(x===b)x.classList.add('wrong');});lab('pd-score',pdOk+' of '+pdN+' right');
      set('pd-out','<p><b>'+(ok?'Correct.':'Not quite.')+'</b> Total momentum \\('+m1+'('+sgn(u1)+')+'+m2+'('+sgn(u2)+')='+sgn(P)+'\\), so the pair move '+(right==='rest'?'<b>nowhere: they stop</b>':'to the <b>'+right+'</b>')+(right==='rest'?'.':' at \\('+g3(Math.abs(P)/(m1+m2))+'\\) m s\\(^{-1}\\).')+' The direction is the sign of the total momentum, not of the faster or the heavier particle alone.</p>');});
    $('pd-next').addEventListener('click',()=>{pdI=(pdI+1)%M.PD.length;pdTool();});}
});
})();
