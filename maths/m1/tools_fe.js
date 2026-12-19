/* M1 Chapter 1 (Forces and equilibrium) interactive tools. Uses window.MP (tex) from chapter.js.
   window.MPF exposes the pure functions so the tests can compare them with independent numerics
   (component sums, net-force residuals, brute-force scans). Angles are in degrees at the boundary. g = 10. */
(function(){
const $=id=>document.getElementById(id);
const MP=window.MP||{tex:()=>{}};
function ready(fn){if(document.readyState!=='loading')fn();else window.addEventListener('DOMContentLoaded',fn);}
const RAD=Math.PI/180,sinD=d=>Math.sin(d*RAD),cosD=d=>Math.cos(d*RAD),tanD=d=>Math.tan(d*RAD);
const g3=v=>{if(!isFinite(v))return '\u221e';const s=String(+Number(v).toPrecision(3));return s==='-0'?'0':s;};
const f1=v=>(Math.round(v*10)/10).toFixed(1);
const rnd=n=>Math.floor(Math.random()*n);
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function set(id,html){const e=$(id);if(!e)return;e.innerHTML=html;MP.tex(e);}
function lab(id,v){const e=$(id);if(e)e.textContent=v;}
const S={};window.MPF=S;

/* ================= pure functions ================= */
S.resolve=(F,th)=>({along:F*cosD(th),across:F*sinD(th)});
S.resultant=fs=>{let X=0,Y=0;fs.forEach(([f,a])=>{X+=f*cosD(a);Y+=f*sinD(a);});let d=Math.atan2(Y,X)/RAD;if(d<0)d+=360;return {X,Y,R:Math.hypot(X,Y),dir:d};};
S.equilibrant=fs=>{const r=S.resultant(fs);return {X:-r.X,Y:-r.Y,F:r.R,dir:(r.dir+180)%360};};
S.twoStrings=(W,al,be)=>({T1:W*cosD(be)/sinD(al+be),T2:W*cosD(al)/sinD(al+be)});   // al: string on the left, be: string on the right, both to the horizontal
S.normalLevel=(W,P,al,mode)=>mode==='push'?W+P*sinD(al):W-P*sinD(al);
S.levelSlip=(W,mu,al,mode)=>{const den=mode==='push'?cosD(al)-mu*sinD(al):cosD(al)+mu*sinD(al);return den<=1e-12?Infinity:mu*W/den;};
S.liftOff=(W,al)=>al<=0?Infinity:W/sinD(al);
S.friction=(W,mu,P)=>{const avail=mu*W;return {R:W,need:P,avail,F:Math.min(P,avail),slips:P>avail+1e-12};};
S.incline=(W,th,mu)=>{const need=W*sinD(th),R=W*cosD(th),avail=mu*R;return {need,R,avail,F:Math.min(need,avail),slips:need>avail+1e-12};};
S.repose=mu=>Math.atan(mu)/RAD;
S.minPull=(W,mu)=>({P:mu*W/Math.sqrt(1+mu*mu),alpha:Math.atan(mu)/RAD});
S.pullAt=(W,mu,al)=>mu*W/(cosD(al)+mu*sinD(al));
// slope with a pull of P at phi above the line of greatest slope (directed up the slope). tend=+1: about to slide up, -1: about to slide down.
S.slopeP=(W,th,mu,phi,tend)=>{const den=cosD(phi)+tend*mu*sinD(phi);if(den<=1e-12)return null;return W*(sinD(th)+tend*mu*cosD(th))/den;};
S.slopeHold=(W,th,mu,phi)=>{
  let top=S.slopeP(W,th,mu,phi,1);const lift=phi>0?W*cosD(th)/sinD(phi):Infinity;let liftLimited=false;
  if(top===null||top>lift){top=lift;liftLimited=true;}
  let lo;const k=sinD(th)-mu*cosD(th);
  if(k<=1e-12)lo=0;else{const den=cosD(phi)-mu*sinD(phi);lo=den<=1e-12?Infinity:W*k/den;}
  return {min:lo,max:top,lift,liftLimited,ok:lo<=top+1e-9};};
S.slopeState=(W,th,mu,phi,P)=>{const R=W*cosD(th)-P*sinD(phi);const net=P*cosD(phi)-W*sinD(th);
  if(R<0)return {R,net,state:'lift',F:0};
  const need=-net;                       // friction needed, positive = acts up the slope
  if(Math.abs(need)<=mu*R+1e-9)return {R,net,state:'hold',F:need,lim:mu*R};
  return {R,net,state:net>0?'up':'down',F:need>0?mu*R:-mu*R,lim:mu*R};};
S.parseNum=s=>{s=String(s).trim().replace(',','.');if(!/^[-+]?\d*\.?\d+(e[-+]?\d+)?$/i.test(s))return null;return parseFloat(s);};
S.makeUnknown=rng=>{rng=rng||Math.random;for(;;){
  const m1=3+Math.floor(rng()*13),m2=3+Math.floor(rng()*13),a1=5*Math.floor(rng()*72),a2=5*Math.floor(rng()*72);
  const dd=((a2-a1)%180+180)%180;if(dd===0)continue;
  const eq=S.equilibrant([[m1,a1],[m2,a2]]);if(eq.F<2)continue;return {fs:[[m1,a1],[m2,a2]],ans:eq};}};
S.unknownCheck=(c,mag,dir)=>{if(mag===null||dir===null)return {mag:false,dir:false};
  const dm=Math.abs(mag-c.ans.F)<=Math.max(0.011,0.006*c.ans.F);let dd=Math.abs((((dir-c.ans.dir)%360)+540)%360-180);
  return {mag:dm,dir:dd<=0.35};};

/* ================= svg helpers ================= */
const C={ac:'var(--ac)',ac2:'var(--ac2)',fg:'var(--fg)',mut:'var(--mut)',bad:'var(--bad,#c0392b)',ok:'var(--ok,#2e8b57)',warn:'var(--warn,#c47a00)'};
function arrow(x1,y1,x2,y2,col,w,dash){const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy);if(L<2)return '';const ux=dx/L,uy=dy/L,h=Math.min(10,L*.45),bx=x2-ux*h,by=y2-uy*h;
  return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${col}" stroke-width="${w||2.4}"${dash?' stroke-dasharray="5 4"':''}/><polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${(bx-uy*h*.45).toFixed(1)},${(by+ux*h*.45).toFixed(1)} ${(bx+uy*h*.45).toFixed(1)},${(by-ux*h*.45).toFixed(1)}" fill="${col}"/>`;}
const text=(x,y,s,col,anc,sz)=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="${col||C.mut}" text-anchor="${anc||'start'}"${sz?` font-size="${sz}"`:''}>${s}</text>`;
const line=(x1,y1,x2,y2,col,w,dash)=>`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col||C.mut}" stroke-width="${w||1.5}"${dash?' stroke-dasharray="4 4"':''}/>`;
const dot=(x,y,r,col)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${col||C.fg}"/>`;
function arc(cx,cy,r,a0,a1,col){ // angles in degrees, anticlockwise from +x on screen (y up)
  const p=a=>[cx+r*cosD(a),cy-r*sinD(a)];const [x0,y0]=p(a0),[x1,y1]=p(a1);const large=Math.abs(a1-a0)>180?1:0,sweep=a1>a0?0:1;
  return `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${large} ${sweep} ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${col||C.mut}" stroke-width="1.4"/>`;}
const svgSet=(id,inner)=>{const e=$(id);if(e)e.innerHTML=inner;};
const T=(x)=>`\\(${x}\\)`;

/* ---------- tool 1: angle-referent resolver ---------- */
function resolver(){if(!$('rs-f'))return;
  const F=+$('rs-f').value,th=+$('rs-t').value,ref=$('rs-ref').value,hide=$('rs-hide').checked;lab('rs-fo',F+' N');lab('rs-to',th+'\u00b0');
  const k=Math.min(4,170/F),ox=70,oy=215;
  // reference axis horizontal: force at th above the axis. reference vertical: force at th to the right of the vertical.
  const fx=ref==='h'?F*cosD(th):F*sinD(th),fy=ref==='h'?F*sinD(th):F*cosD(th);
  const ex=ox+fx*k,ey=oy-fy*k;
  let s=line(ox,oy,ox+250,oy,C.mut,1)+line(ox,oy,ox,oy-190,C.mut,1)
   +line(ox,oy,ref==='h'?ox+230:ox,ref==='h'?oy:oy-180,C.fg,2.2,true)
   +line(ox,oy,ex,oy,C.ac2,1.6,true)+line(ex,oy,ex,ey,C.ac2,1.6,true)
   +arrow(ox,oy,ex,ey,C.ac,3)
   +(th>0&&th<90?(ref==='h'?arc(ox,oy,38,0,th,C.fg):arc(ox,oy,38,90-th,90,C.fg)):'')
   +text(ox+(ref==='h'?50:8),oy-(ref==='h'?th>20?12:-14:46),'\u03b8',C.fg,'start',13)
   +text(ex+6,ey-6,'F = '+F+' N',C.ac)
   +text(ox+(ex-ox)/2,oy+16,hide?'?':f1(fx)+' N',C.ac2,'middle')
   +text(ex+8,oy-(oy-ey)/2,hide?'?':f1(fy)+' N',C.ac2)
   +text(ox+235,oy+16,'horizontal',C.mut,'end')+text(ox-6,oy-186,'vertical',C.mut,'end');
  svgSet('rs-svg',s);
  const hs=ref==='h'?'F\\cos\\theta':'F\\sin\\theta',vs=ref==='h'?'F\\sin\\theta':'F\\cos\\theta';
  const lineName=ref==='h'?'horizontal':'vertical';
  if(hide){set('rs-out','<p>Predict first. The angle \\(\\theta\\) is measured from the <b>'+lineName+'</b> line. Which component gets \\(\\cos\\theta\\)? Untick the box to check.</p>');return;}
  let probe='';if(th===0)probe='<p>At \\(\\theta=0^\\circ\\) the force lies along the '+lineName+' line, so all of it is a '+lineName+' component. \\(\\cos0^\\circ=1\\) confirms it.</p>';
  if(th===90)probe='<p>At \\(\\theta=90^\\circ\\) the force is at right angles to the '+lineName+' line, so it has no '+lineName+' component. \\(\\cos90^\\circ=0\\) confirms it.</p>';
  set('rs-out','<p>The angle is measured from the <b>'+lineName+'</b>, so the '+lineName+' component is the one that <b>touches</b> the angle: \\('+(ref==='h'?hs:vs).replace(/^/,'')+'\\) gives <b>'+g3(ref==='h'?fx:fy)+' N</b> '+'(this uses cosine).</p>'
   +'<p>Horizontal: \\('+hs+'='+g3(fx)+'\\) N. Vertical: \\('+vs+'='+g3(fy)+'\\) N. Check: \\(\\sqrt{'+g3(fx)+'^2+'+g3(fy)+'^2}='+g3(Math.hypot(fx,fy))+'\\) N \\(=F\\).</p>'+probe);}

/* ---------- tool 2: resultant by components ---------- */
function resultantTool(){if(!$('rt-f1'))return;
  const fs=[],cols=[C.ac,C.ac2,C.warn];
  for(let i=1;i<=3;i++){const on=i===1||$('rt-on'+i).checked;lab('rt-f'+i+'o',$('rt-f'+i).value+' N');lab('rt-a'+i+'o',$('rt-a'+i).value+'\u00b0');if(on)fs.push([+$('rt-f'+i).value,+$('rt-a'+i).value,i]);}
  const res=S.resultant(fs.map(f=>[f[0],f[1]]));
  // head to tail polygon, auto-fit
  let pts=[[0,0]];fs.forEach(f=>{const p=pts[pts.length-1];pts.push([p[0]+f[0]*cosD(f[1]),p[1]+f[0]*sinD(f[1])]);});
  const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const sc=Math.min(360/Math.max(x1-x0,1),190/Math.max(y1-y0,1),9),ox=40-x0*sc+(360-(x1-x0)*sc)/2,oy=225+y0*sc-(190-(y1-y0)*sc)/2;
  const P=p=>[ox+p[0]*sc,oy-p[1]*sc];let s='';
  fs.forEach((f,i)=>{const a=P(pts[i]),b=P(pts[i+1]);s+=arrow(a[0],a[1],b[0],b[1],cols[f[2]-1],2.8)+text((a[0]+b[0])/2+6,(a[1]+b[1])/2-6,'F'+f[2],cols[f[2]-1]);});
  const a=P(pts[0]),b=P(pts[pts.length-1]);if(res.R>0.05)s+=arrow(a[0],a[1],b[0],b[1],C.fg,2.2,true)+text(b[0]+6,b[1]+14,'resultant',C.fg);
  s+=dot(a[0],a[1],3.5);svgSet('rt-svg',s);
  const quad=res.dir<90?'first':res.dir<180?'second':res.dir<270?'third':'fourth';
  let ang=Math.atan(Math.abs(res.Y)/Math.max(Math.abs(res.X),1e-12))/RAD;
  set('rt-out','<p>\\(\\Sigma X='+fs.map(f=>f[0]+'\\cos'+f[1]+'^\\circ').join('+')+'='+g3(res.X)+'\\) N, \\(\\Sigma Y='+fs.map(f=>f[0]+'\\sin'+f[1]+'^\\circ').join('+')+'='+g3(res.Y)+'\\) N.</p>'
   +'<p>Magnitude \\(R=\\sqrt{('+g3(res.X)+')^2+('+g3(res.Y)+')^2}='+g3(res.R)+'\\) N.'+(res.R>0.05?' Direction: \\(\\tan^{-1}\\!\\left(\\dfrac{|Y|}{|X|}\\right)='+f1(ang)+'^\\circ\\) with the '+(Math.abs(res.X)<1e-9?'vertical':'x-axis')+', in the <b>'+quad+' quadrant</b> (X '+(res.X>=0?'positive':'negative')+', Y '+(res.Y>=0?'positive':'negative')+'), so <b>\\('+f1(res.dir)+'^\\circ\\)</b> anticlockwise from \\(Ox\\).':' The resultant is zero: the forces are in equilibrium.')+'</p>');}

/* ---------- tool 3: two strings ---------- */
function strings(){if(!$('tw-w'))return;
  const W=+$('tw-w').value,al=+$('tw-a').value,be=+$('tw-b').value;lab('tw-wo',W+' N');lab('tw-ao',al+'\u00b0');lab('tw-bo',be+'\u00b0');
  const r=S.twoStrings(W,al,be),mx=Math.max(r.T1,r.T2,W),k=95/mx,px=220,py=150;
  const L=115;let s='';
  const e1=[px-L*cosD(al),py-L*sinD(al)],e2=[px+L*cosD(be),py-L*sinD(be)];
  s+=line(e1[0],e1[1],px,py,C.fg,2)+line(e2[0],e2[1],px,py,C.fg,2)+dot(e1[0],e1[1],4)+dot(e2[0],e2[1],4)
   +line(e1[0],py-0,px,py-0,C.mut,1,true)+line(px,py,px+70,py,C.mut,1,true)
   +arc(px,py,45,180-al,180,C.fg)+arc(px,py,45,0,be,C.fg)
   +text(px-70,py-6,'\u03b1',C.fg,'end',13)+text(px+62,py-6,'\u03b2',C.fg,'start',13)
   +arrow(px,py,px-r.T1*k*cosD(al),py-r.T1*k*sinD(al),C.ac,3)+arrow(px,py,px+r.T2*k*cosD(be),py-r.T2*k*sinD(be),C.ac2,3)
   +arrow(px,py,px,py+W*k,C.warn,3)+dot(px,py,5)
   +text(px-r.T1*k*cosD(al)-4,py-r.T1*k*sinD(al)+16,'T\u2081',C.ac,'end')+text(px+r.T2*k*cosD(be)+4,py-r.T2*k*sinD(be)+16,'T\u2082',C.ac2)+text(px+8,py+W*k,'W',C.warn);
  svgSet('tw-svg',s);
  const sx=-r.T1*cosD(al)+r.T2*cosD(be),sy=r.T1*sinD(al)+r.T2*sinD(be)-W;
  set('tw-out','<p>Horizontally: \\(T_1\\cos'+al+'^\\circ=T_2\\cos'+be+'^\\circ\\). Vertically: \\(T_1\\sin'+al+'^\\circ+T_2\\sin'+be+'^\\circ='+W+'\\).</p>'
   +'<p>Solving: \\(T_1='+g3(r.T1)+'\\) N and \\(T_2='+g3(r.T2)+'\\) N. Check: horizontal sum \\('+(Math.abs(sx)<1e-9?'0':g3(sx))+'\\), vertical sum minus weight \\('+(Math.abs(sy)<1e-9?'0':g3(sy))+'\\).</p>'
   +'<p>'+(r.T1>W||r.T2>W?'A tension is <b>bigger than the weight</b>: shallow strings must pull hard because only their vertical components hold the weight up.':'Both tensions are smaller than the weight.')+(al===be?' The strings are symmetric, so \\(T=\\dfrac{W}{2\\sin\\alpha}='+g3(W/(2*sinD(al)))+'\\) N each.':'')+'</p>');}

/* ---------- tool 4: unknown force and angle, predict then reveal ---------- */
let uc=null,uScore={ok:0,n:0};
function unNew(){uc=S.makeUnknown();set('un-q','<p>Two forces act on a particle: <b>'+uc.fs[0][0]+' N</b> at <b>'+uc.fs[0][1]+'\u00b0</b> and <b>'+uc.fs[1][0]+' N</b> at <b>'+uc.fs[1][1]+'\u00b0</b>, each measured anticlockwise from the positive \\(x\\)-axis. A third force \\(Q\\) keeps the particle in equilibrium. Find its magnitude and its direction (anticlockwise from \\(Ox\\), between \\(0^\\circ\\) and \\(360^\\circ\\)).</p>');
  $('un-m').value='';$('un-d').value='';set('un-out','');
  let s=line(40,130,400,130,C.mut,1)+line(220,20,220,240,C.mut,1);const k=95/Math.max(uc.fs[0][0],uc.fs[1][0]);
  uc.fs.forEach((f,i)=>{s+=arrow(220,130,220+f[0]*k*cosD(f[1]),130-f[0]*k*sinD(f[1]),i?C.ac2:C.ac,2.8)+text(220+f[0]*k*cosD(f[1])+5,130-f[0]*k*sinD(f[1])-5,f[0]+' N',i?C.ac2:C.ac);});
  s+=dot(220,130,4)+text(398,124,'x',C.mut,'end')+text(228,30,'y',C.mut);svgSet('un-svg',s);}
function unCheck(){if(!uc)return;const m=S.parseNum($('un-m').value),d=S.parseNum($('un-d').value),r=S.unknownCheck(uc,m,d);
  if(m===null||d===null){set('un-out','<p>Enter both numbers first (decimals only).</p>');return;}
  uScore.n++;if(r.mag&&r.dir)uScore.ok++;lab('un-score',uScore.ok+' of '+uScore.n+' fully right');
  const a=uc.ans;let h='<p>'+(r.mag&&r.dir?'<b>Both correct.</b>':'<b>Not quite.</b> '+(r.mag?'Magnitude is right. ':'Magnitude is off. ')+(r.dir?'Direction is right.':'Check the direction: the answer is in a different quadrant if the signs of the sums are wrong.'))+'</p>';
  const X=S.resultant(uc.fs);
  h+='<p>Working: the known forces sum to \\(X='+g3(X.X)+'\\), \\(Y='+g3(X.Y)+'\\). So \\(Q\\) has components \\('+g3(a.X)+'\\) and \\('+g3(a.Y)+'\\), giving \\(Q='+g3(a.F)+'\\) N at \\('+f1(a.dir)+'^\\circ\\).</p>';set('un-out',h);}

/* ---------- tool 5: normal reaction explorer (level surface) ---------- */
function normal(){if(!$('nr-m'))return;
  const m=+$('nr-m').value,P=+$('nr-p').value,al=+$('nr-a').value,mode=$('nr-mode').value,W=10*m;lab('nr-mo',m+' kg');lab('nr-po',P+' N');lab('nr-ao',al+'\u00b0');
  const R=S.normalLevel(W,P,al,mode),lifted=R<0,mx=Math.max(W,Math.abs(R),P,1),k=85/mx,bx=200,by=170,w=70,h=44;
  let s=line(40,by+h/2,400,by+h/2,C.fg,2)+`<rect x="${bx-w/2}" y="${by-h/2}" width="${w}" height="${h}" fill="none" stroke="${C.fg}" stroke-width="2"/>`;
  const sy=mode==='pull'?-1:1,sx=1;
  s+=arrow(bx,by,bx,by+W*k,C.warn,3)+text(bx+8,by+W*k+4,'W = '+W+' N',C.warn);
  if(!lifted)s+=arrow(bx,by,bx,by-R*k,C.ok,3)+text(bx-8,by-R*k-4,'R = '+g3(R)+' N',C.ok,'end');
  if(mode==='pull')s+=arrow(bx+w/2,by,bx+w/2+P*k*cosD(al),by-P*k*sinD(al),C.ac,3)+text(bx+w/2+P*k*cosD(al)+4,by-P*k*sinD(al)-4,'P',C.ac);
  else s+=arrow(bx-w/2-P*k*cosD(al),by-P*k*sinD(al),bx-w/2,by,C.ac,3)+text(bx-w/2-P*k*cosD(al)-4,by-P*k*sinD(al)-4,'P',C.ac,'end');
  svgSet('nr-svg',s);
  const fmt=mode==='pull'?'R+P\\sin\\alpha=W':'R=W+P\\sin\\alpha';
  set('nr-out','<p>Resolving vertically: \\('+fmt+'\\), so \\(R='+(mode==='pull'?W+'-'+g3(P*sinD(al)):W+'+'+g3(P*sinD(al)))+'='+g3(R)+'\\) N.</p>'
   +(lifted?'<p class="bad"><b>The upward part of the pull is bigger than the weight, so the block would leave the surface.</b> The model \\(R\\ge0\\) breaks down: it is no longer on the surface.</p>':'<p>The normal reaction is '+(Math.abs(R-W)<1e-9?'equal to the weight only because the vertical component of \\(P\\) is zero.':(R<W?'<b>less</b> than the weight: the pull takes some of the weight.':'<b>more</b> than the weight: the push adds to it.'))+' It is not always \\(mg\\).</p>'));}

/* ---------- tool 6: friction responder ---------- */
function friction(){if(!$('fr-m'))return;
  const m=+$('fr-m').value,mu=+$('fr-mu').value,P=+$('fr-p').value,W=10*m;lab('fr-mo',m+' kg');lab('fr-muo',mu.toFixed(2));lab('fr-po',P+' N');
  const r=S.friction(W,mu,P),mx=Math.max(r.avail,P,1)*1.15,sc=300/mx;let s='';
  s+=text(20,40,'push needed to hold (friction required)',C.mut)+`<rect x="20" y="48" width="${(P*sc).toFixed(1)}" height="22" fill="${C.ac}"/>`+text(24+P*sc,64,g3(P)+' N',C.fg);
  s+=text(20,110,'most friction available, \u03bcR',C.mut)+`<rect x="20" y="118" width="${(r.avail*sc).toFixed(1)}" height="22" fill="${C.ac2}"/>`+text(24+r.avail*sc,134,g3(r.avail)+' N',C.fg);
  s+=text(20,180,'friction force actually acting, F',C.mut)+`<rect x="20" y="188" width="${(r.F*sc).toFixed(1)}" height="22" fill="${r.slips?C.bad:C.ok}"/>`+text(24+r.F*sc,204,g3(r.F)+' N',C.fg);
  svgSet('fr-svg',s);
  set('fr-out','<p>Normal reaction \\(R=W='+W+'\\) N, so the most friction available is \\(\\mu R='+mu.toFixed(2)+'\\times'+W+'='+g3(r.avail)+'\\) N.</p>'
   +(r.slips?'<p><b>The push is bigger than the most friction can supply: the block moves.</b> Friction is then at its limiting value \\(F=\\mu R='+g3(r.avail)+'\\) N, and the block is no longer in equilibrium.</p>'
   :'<p><b>The block stays at rest.</b> Friction is just enough to balance the push: \\(F='+g3(P)+'\\) N, which is \\(\\le\\mu R\\). '+(P===0?'With no push there is no friction at all, even though \\(\\mu R\\) is not zero. ':(Math.abs(P-r.avail)<1e-9?'This is <b>limiting equilibrium</b>: about to slip. ':'Friction is <b>not</b> \\(\\mu R\\) here.'))+'</p>'));}

/* ---------- tool 7: tilting plank ---------- */
function plank(){if(!$('pl-t'))return;
  const th=+$('pl-t').value,mu=+$('pl-mu').value,m=+$('pl-m').value,W=10*m;lab('pl-to',th+'\u00b0');lab('pl-muo',mu.toFixed(2));lab('pl-mo',m+' kg');
  const r=S.incline(W,th,mu),L=240,ox=50,oy=225,ex=ox+L*cosD(th),ey=oy-L*sinD(th),d=0.5*L;
  const bx=ox+d*cosD(th),by=oy-d*sinD(th),up=[cosD(th),-sinD(th)],nrm=[-sinD(th),-cosD(th)];
  const k=75/Math.max(W,1);let s=line(ox,oy,ex,ey,C.fg,3)+line(ox,oy,ox+L*0.9,oy,C.mut,1,true)+arc(ox,oy,54,0,Math.max(th,0.5),C.fg)+text(ox+60,oy-4,'\u03b8',C.fg,'start',13);
  s+=`<g transform="translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${-th})"><rect x="-22" y="-30" width="44" height="30" fill="none" stroke="${C.fg}" stroke-width="2"/></g>`;
  const cx=bx+nrm[0]*15,cy=by+nrm[1]*15;
  s+=arrow(cx,cy,cx,cy+W*k,C.warn,2.8)+arrow(cx,cy,cx+nrm[0]*r.R*k,cy+nrm[1]*r.R*k,C.ok,2.8)+(r.F>0.05?arrow(cx,cy,cx+up[0]*r.F*k,cy+up[1]*r.F*k,C.ac,2.8):'')+text(cx+6,cy+W*k+4,'W',C.warn)+text(cx+nrm[0]*r.R*k-8,cy+nrm[1]*r.R*k-4,'R',C.ok,'end')+(r.F>0.05?text(cx+up[0]*r.F*k+6,cy+up[1]*r.F*k-6,'F',C.ac):'');
  svgSet('pl-svg',s);
  set('pl-out','<p>Down the slope: \\(W\\sin\\theta='+W+'\\sin'+th+'^\\circ='+g3(r.need)+'\\) N. Most friction available: \\(\\mu W\\cos\\theta='+g3(r.avail)+'\\) N.</p>'
   +(r.slips?'<p><b>The block slides.</b> \\(\\tan'+th+'^\\circ='+g3(tanD(th))+'\\) is bigger than \\(\\mu='+mu.toFixed(2)+'\\).</p>':'<p><b>The block stays at rest</b> with \\(F=W\\sin\\theta='+g3(r.need)+'\\) N, which is \\(\\le\\mu R\\).</p>')
   +'<p>The mass cancels: the block slips when \\(\\tan\\theta>\\mu\\), so the angle at which it is about to slip is \\(\\tan^{-1}\\mu='+f1(S.repose(mu))+'^\\circ\\) for any mass. Try changing the mass.</p>');}

/* ---------- tool 8: least pulling force ---------- */
function minpull(){if(!$('mp-mu'))return;
  const mu=+$('mp-mu').value,m=+$('mp-m').value,al=+$('mp-a').value,W=10*m;lab('mp-muo',mu.toFixed(2));lab('mp-mo',m+' kg');lab('mp-ao',al+'\u00b0');
  const mn=S.minPull(W,mu),ymax=mu*W*1.12,X=a=>50+a*(340/80),Y=p=>215-p*(185/ymax);let pts='';for(let a=0;a<=80;a+=1)pts+=X(a).toFixed(1)+','+Y(S.pullAt(W,mu,a)).toFixed(1)+' ';
  let s=line(50,215,400,215,C.mut,1)+line(50,215,50,25,C.mut,1)+`<polyline points="${pts}" fill="none" stroke="${C.ac}" stroke-width="2.6"/>`
   +dot(X(mn.alpha),Y(mn.P),6,C.ok)+line(X(mn.alpha),Y(mn.P),X(mn.alpha),215,C.ok,1.2,true)
   +dot(X(al),Y(S.pullAt(W,mu,al)),5,C.warn)
   +text(400,247,'angle of pull above horizontal (degrees)',C.mut,'end')+text(46,30,'P (N)',C.mut,'end')
   +text(X(mn.alpha),232,f1(mn.alpha)+'\u00b0',C.ok,'middle')+text(52,Y(mu*W)-6,'horizontal pull: '+g3(mu*W)+' N',C.mut);
  svgSet('mp-svg',s);
  set('mp-out','<p>Pull at \\('+al+'^\\circ\\): \\(P=\\dfrac{\\mu W}{\\cos\\alpha+\\mu\\sin\\alpha}='+g3(S.pullAt(W,mu,al))+'\\) N. A horizontal pull needs \\(\\mu W='+g3(mu*W)+'\\) N.</p>'
   +'<p>The least pull is at \\(\\tan\\alpha=\\mu\\), that is \\(\\alpha='+f1(mn.alpha)+'^\\circ\\): \\(P_{\\min}=\\dfrac{\\mu W}{\\sqrt{1+\\mu^2}}='+g3(mn.P)+'\\) N. Pulling a little upward is easier than pulling flat, because it reduces the normal reaction and so the friction.</p>');}

/* ---------- tool 9: rough slope with a slanted pull ---------- */
function slope(){if(!$('sl-t'))return;
  const th=+$('sl-t').value,mu=+$('sl-mu').value,m=+$('sl-m').value,ph=+$('sl-f').value,P=+$('sl-p').value,W=10*m;
  lab('sl-to',th+'\u00b0');lab('sl-muo',mu.toFixed(2));lab('sl-mo',m+' kg');lab('sl-fo',ph+'\u00b0');lab('sl-po',P+' N');
  const h=S.slopeHold(W,th,mu,ph),st=S.slopeState(W,th,mu,ph,P);
  const L=250,ox=40,oy=190,ex=ox+L*cosD(th),ey=oy-L*sinD(th),d=0.55*L,bx=ox+d*cosD(th),by=oy-d*sinD(th),up=[cosD(th),-sinD(th)],nr=[-sinD(th),-cosD(th)];
  const mx=Math.max(W,P,Math.abs(st.R),Math.abs(st.F),1),k=70/mx;
  const cx=bx+nr[0]*15,cy=by+nr[1]*15;
  let s=line(ox,oy,ex,ey,C.fg,3)+line(ox,oy,ox+L*.85,oy,C.mut,1,true)+arc(ox,oy,50,0,Math.max(th,.5),C.fg)
   +`<g transform="translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${-th})"><rect x="-20" y="-28" width="40" height="28" fill="none" stroke="${C.fg}" stroke-width="2"/></g>`;
  s+=arrow(cx,cy,cx,cy+W*k,C.warn,2.8)+text(cx+6,cy+W*k+4,'W',C.warn);
  if(st.state!=='lift')s+=arrow(cx,cy,cx+nr[0]*st.R*k,cy+nr[1]*st.R*k,C.ok,2.8)+text(cx+nr[0]*st.R*k-6,cy+nr[1]*st.R*k-4,'R',C.ok,'end');
  const pa=th+ph;if(P>0)s+=arrow(cx,cy,cx+P*k*cosD(pa),cy-P*k*sinD(pa),C.ac,2.8)+text(cx+P*k*cosD(pa)+6,cy-P*k*sinD(pa)-4,'P',C.ac);
  if(st.state!=='lift'&&Math.abs(st.F)>0.05){const fv=st.F;s+=arrow(cx,cy,cx+up[0]*fv*k,cy+up[1]*fv*k,C.bad,2.8)+text(cx+up[0]*fv*k+(fv>0?6:-6),cy+up[1]*fv*k+(fv>0?-6:14),'F',C.bad,fv>0?'start':'end');}
  // hold-range bar
  const bw=330,bx0=50,byy=240,top=Math.max(h.ok&&isFinite(h.max)?h.max:0,P,1)*1.15,X=v=>bx0+Math.min(v,top)/top*bw;
  s+=line(bx0,byy,bx0+bw,byy,C.mut,1)+text(bx0,byy+14,'0',C.mut)+text(bx0+bw,byy+14,g3(top)+' N',C.mut,'end');
  if(h.ok)s+=`<rect x="${X(h.min).toFixed(1)}" y="${byy-9}" width="${Math.max(2,X(h.max)-X(h.min)).toFixed(1)}" height="9" fill="${C.ok}"/>`;
  s+=dot(X(P),byy-4.5,5,C.warn);svgSet('sl-svg',s);
  let msg='';
  if(st.state==='lift')msg='<p><b>The pull is so large that its perpendicular component lifts the block off the plane</b> (\\(R<0\\)).</p>';
  else if(st.state==='hold')msg='<p><b>In equilibrium.</b> Friction needed: \\(F='+g3(Math.abs(st.F))+'\\) N <b>'+(Math.abs(st.F)<0.005?'(none)':st.F>0?'up':'down')+'</b> the slope. The most available is \\(\\mu R='+g3(st.lim)+'\\) N.'+(Math.abs(Math.abs(st.F)-st.lim)<0.01?' This is <b>limiting equilibrium</b>.':'')+'</p>';
  else msg='<p><b>The block slides '+(st.state==='up'?'up':'down')+' the slope.</b> The friction needed to hold it, '+g3(Math.abs(st.F))+' N, is more than \\(\\mu R='+g3(st.lim)+'\\) N, so friction is limiting and the forces do not balance.</p>';
  set('sl-out',msg+'<p>Perpendicular: \\(R='+W+'\\cos'+th+'^\\circ-P\\sin'+ph+'^\\circ='+g3(st.R)+'\\) N. Parallel (up positive): \\(P\\cos'+ph+'^\\circ-W\\sin'+th+'^\\circ='+g3(st.net)+'\\) N before friction.</p>'
   +'<p>Values of \\(P\\) that keep it at rest: '+(h.ok?'from <b>'+g3(h.min)+'</b> N (about to slide <b>down</b>, friction up the slope) to <b>'+g3(h.max)+'</b> N ('+(h.liftLimited?'the block lifts off first':'about to slide <b>up</b>, friction down the slope')+').':'none: no value of \\(P\\) holds the block at this angle.')+'</p>');}

/* ---------- tool 10: force diagram checker ---------- */
S.FBD=[
 {q:'A block is pushed across a rough horizontal table by a hand pushing horizontally. The block is moving to the right. Which forces act <b>on the block</b>?',
  c:[['Weight, downwards',1],['Normal reaction from the table, upwards',1],['Friction from the table, to the left',1],['The push from the hand, to the right',1],['A "force of motion" to the right',0],['The block\u2019s pull on the table',0]],
  why:'Only four forces act on the block. There is no force "of motion": a moving object needs no force in its direction of travel to keep a force diagram valid, and the block\u2019s pull on the table acts on the <b>table</b>.'},
 {q:'A particle hangs in equilibrium from two strings attached to a ceiling at different angles. Which forces act <b>on the particle</b>?',
  c:[['Weight, downwards',1],['Tension in string 1, along string 1',1],['Tension in string 2, along string 2',1],['The resultant of the two tensions, upwards',0],['A normal reaction',0]],
  why:'Three forces act. The resultant of the tensions is not an extra force: it is what the two tensions add up to, and it balances the weight.'},
 {q:'A block rests on a rough plane inclined at \\(30^\\circ\\). Nothing else touches it. Which forces act <b>on the block</b>?',
  c:[['Weight, vertically downwards',1],['Normal reaction, perpendicular to the plane',1],['Friction, up the plane',1],['A force \\(W\\sin30^\\circ\\) down the plane',0],['A force \\(W\\cos30^\\circ\\) into the plane',0]],
  why:'Three forces: weight, normal reaction and friction. \\(W\\sin30^\\circ\\) and \\(W\\cos30^\\circ\\) are the <b>components</b> of the weight. Draw the weight, <b>or</b> its components, never both.'},
 {q:'A ball has been thrown vertically upwards and is at its highest point. Ignoring air resistance, which forces act <b>on the ball</b>?',
  c:[['Weight, downwards',1],['The force of the throw, upwards',0],['A normal reaction',0]],
  why:'Only the weight. The throw ended when the ball left the hand, and a force describes a push or pull happening <b>now</b>. At the top the ball is momentarily at rest but not in equilibrium.'},
 {q:'A lamp hangs from the end \\(B\\) of a light horizontal rod \\(AB\\) hinged to a wall at \\(A\\). A string from \\(B\\) goes up to a point \\(C\\) on the wall above \\(A\\). Which forces act <b>on the lamp together with the end \\(B\\)</b> (treated as one particle)?',
  c:[['Weight, downwards',1],['Tension in the string \\(BC\\), towards \\(C\\)',1],['Thrust of the rod, pushing \\(B\\) away from \\(A\\)',1],['Tension in the rod, pulling \\(B\\) towards \\(A\\)',0]],
  why:'The string can only pull (a tension) and here the rod pushes (a thrust). The rod is in compression because the string pulls \\(B\\) towards the wall. The horizontal part of the string tension is what the thrust balances.'}];
let fdI=0,fdSel={};
function fbdTool(){if(!$('fd-case'))return;const c=S.FBD[fdI];fdSel={};set('fd-case','<p><b>Scenario '+(fdI+1)+' of '+S.FBD.length+'.</b> '+c.q+'</p>');
  $('fd-opts').innerHTML=c.c.map((o,i)=>`<label class="chk"><input type="checkbox" data-i="${i}"> <span>${o[0]}</span></label>`).join('');MP.tex($('fd-opts'));set('fd-out','');}
function fbdCheck(){const c=S.FBD[fdI];let bad=[],missed=[];c.c.forEach((o,i)=>{const on=$('fd-opts').querySelector('[data-i="'+i+'"]').checked;if(on&&!o[1])bad.push(o[0]);if(!on&&o[1])missed.push(o[0]);});
  set('fd-out','<p>'+(!bad.length&&!missed.length?'<b>Correct.</b>':'<b>Not quite.</b>'+(bad.length?' Not acting on the particle: '+bad.join('; ')+'.':'')+(missed.length?' Missing: '+missed.join('; ')+'.':''))+'</p><p>'+c.why+'</p>');}

/* ---------- tool 11: Newton's third law pairs ---------- */
S.PAIRS=[
 {q:'A book rests on a table. The table pushes the book upwards with a normal reaction \\(R\\). What is the third-law partner of \\(R\\)?',o:['The book pushes the table downwards','The weight of the book','The weight of the table','The Earth pulls the book downwards'],a:0,why:'Same type of force (contact), equal and opposite, on the other body. The weight of the book also acts on the book, so it cannot be the partner of \\(R\\): the two only <b>balance</b> because the book is in equilibrium.'},
 {q:'A string holds a particle at rest. The string pulls the particle upwards with tension \\(T\\). What is the third-law partner of \\(T\\)?',o:['The particle pulls the string downwards','The weight of the particle','The Earth pulls the particle','The ceiling pulls the string upwards'],a:0,why:'The partner of "string pulls particle" is "particle pulls string". The weight is the partner of the particle pulling the Earth.'},
 {q:'A rope pulls a block along a rough floor and the floor exerts a friction force on the block, backwards. What is the third-law partner of that friction?',o:['The block exerts a friction force on the floor, forwards','The pull of the rope on the block','The weight of the block','The normal reaction on the block'],a:0,why:'The floor acts on the block, so the partner is the block acting on the floor: same type (friction), equal in size, opposite in direction.'},
 {q:'The Earth pulls the Moon with a gravitational force. What is the third-law partner of that force?',o:['The Moon pulls the Earth with an equal force','The Earth\u2019s weight','The force that keeps the Moon moving in a circle','The Moon\u2019s weight on the Earth\u2019s surface'],a:0,why:'Gravity acts between two bodies. The partner force acts on the Earth, has equal magnitude and the opposite direction, even though the Moon is so much lighter.'}];
let prI=0,prDone=0,prOk=0;
function pairsTool(){if(!$('pr-case'))return;const c=S.PAIRS[prI];prDone=0;set('pr-case','<p><b>Case '+(prI+1)+' of '+S.PAIRS.length+'.</b> '+c.q+'</p>');
  const idx=shuffle(c.o.map((_,i)=>i));$('pr-opts').innerHTML=idx.map(i=>`<button type="button" class="btn g" data-i="${i}">${c.o[i]}</button>`).join('');MP.tex($('pr-opts'));set('pr-out','');}

/* ---------- tool 12: spot the mistake ---------- */
S.DET=[
 {w:'A block of weight 30 N is held on a smooth slope at \\(40^\\circ\\) to the horizontal by a force \\(P\\) up the slope. Working: "Resolving along the slope, \\(P=30\\cos40^\\circ=23.0\\) N."',
  o:['Used \\(\\cos\\) where \\(\\sin\\) is needed: the angle is with the horizontal, so the component of weight along the slope is \\(W\\sin\\theta\\)','Forgot the normal reaction','Used the wrong value of \\(g\\)','Rounded too early'],a:0,fix:'\\(P=30\\sin40^\\circ=19.3\\) N. Check the limit: on a flat plane (\\(\\theta=0\\)) no force is needed along it, and \\(\\sin0^\\circ=0\\) agrees.'},
 {w:'A block of weight 50 N is pulled along a rough floor by a rope at \\(30^\\circ\\) above the horizontal with tension 20 N, \\(\\mu=0.3\\). Working: "\\(R=50\\), so \\(F=0.3\\times50=15\\) N."',
  o:['Left the vertical component of the tension out of the equation for \\(R\\)','Used \\(F=\\mu R\\) when the block was not limiting','Used the wrong angle','Added instead of multiplying'],a:0,fix:'Resolving vertically: \\(R+20\\sin30^\\circ=50\\), so \\(R=40\\) N and \\(\\mu R=12\\) N. Always write the perpendicular equation in full before using \\(R\\).'},
 {w:'A block of weight 40 N rests on a rough horizontal floor, \\(\\mu=0.5\\). A horizontal push of 8 N is applied and the block does not move. Working: "\\(F=\\mu R=0.5\\times40=20\\) N."',
  o:['Used \\(F=\\mu R\\) although the block is not about to slip','Forgot the weight','Used the wrong normal reaction','Wrong sign for friction'],a:0,fix:'The block is in equilibrium, so friction balances the push: \\(F=8\\) N. The value \\(\\mu R=20\\) N is only the greatest friction available.'},
 {w:'W = 30 N on a rough slope at \\(30^\\circ\\), \\(\\mu=0.3\\). A force \\(P\\) up the slope is just large enough to stop it sliding down. Working: "\\(P=30\\sin30^\\circ+0.3\\times30\\cos30^\\circ=22.8\\) N."',
  o:['Drew friction down the slope: the block is about to slide <b>down</b>, so friction acts <b>up</b>','Used the wrong normal reaction','Forgot to resolve the weight','Used degrees instead of radians'],a:0,fix:'Friction opposes the sliding that would happen: it acts up the slope. \\(P+0.3\\times30\\cos30^\\circ=30\\sin30^\\circ\\), so \\(P=15-7.79=7.21\\) N.'},
 {w:'Forces on a particle sum to \\(X=-4\\) N and \\(Y=3\\) N. Working: "\\(R=5\\) N and \\(\\tan^{-1}(3/(-4))=-36.9^\\circ\\), so the direction is \\(36.9^\\circ\\) below the positive \\(x\\)-axis."',
  o:['Ignored the signs: with \\(X<0\\) and \\(Y>0\\) the resultant is in the second quadrant','Used the wrong formula for \\(R\\)','Mixed up the two components','Rounded too early'],a:0,fix:'The resultant points up and to the left: \\(180^\\circ-36.9^\\circ=143.1^\\circ\\) anticlockwise from \\(Ox\\). Sketch the components before trusting the calculator angle.'},
 {w:'A particle of weight 50 N hangs from strings at \\(30^\\circ\\) and \\(50^\\circ\\) to the horizontal. Working: "\\(T_1=\\dfrac{50\\times0.64}{0.98}=32.7\\) N" using \\(\\cos50^\\circ\\approx0.64\\) and \\(\\sin80^\\circ\\approx0.98\\).',
  o:['Rounded intermediate values too early','Used the wrong angle between strings','Left out the weight','Used \\(\\sin\\) instead of \\(\\cos\\)'],a:0,fix:'Keep full calculator values until the end: \\(T_1=\\dfrac{50\\cos50^\\circ}{\\sin80^\\circ}=32.6\\) N. Rounding \\(\\cos50^\\circ\\) and \\(\\sin80^\\circ\\) to two figures changed the third figure of the answer.'}];
let dtI=0,dtOk=0,dtN=0,dtAns=false;
function detTool(){if(!$('dt-case'))return;const c=S.DET[dtI];dtAns=false;set('dt-case','<p><b>Case '+(dtI+1)+' of '+S.DET.length+'.</b> '+c.w+'</p>');
  $('dt-opts').innerHTML=c.o.map((o,i)=>`<button type="button" class="btn g" data-i="${i}">${o}</button>`).join('');MP.tex($('dt-opts'));set('dt-out','');}

ready(()=>{
  ['rs-f','rs-t','rs-ref','rs-hide'].forEach(i=>{const e=$(i);if(e){e.addEventListener('input',resolver);e.addEventListener('change',resolver);}});resolver();
  ['rt-f1','rt-a1','rt-f2','rt-a2','rt-f3','rt-a3','rt-on2','rt-on3'].forEach(i=>{const e=$(i);if(e){e.addEventListener('input',resultantTool);e.addEventListener('change',resultantTool);}});resultantTool();
  ['tw-w','tw-a','tw-b'].forEach(i=>{const e=$(i);if(e)e.addEventListener('input',strings);});strings();
  if($('un-q')){unNew();$('un-go').addEventListener('click',unCheck);$('un-next').addEventListener('click',unNew);}
  ['nr-m','nr-p','nr-a','nr-mode'].forEach(i=>{const e=$(i);if(e){e.addEventListener('input',normal);e.addEventListener('change',normal);}});normal();
  ['fr-m','fr-mu','fr-p'].forEach(i=>{const e=$(i);if(e)e.addEventListener('input',friction);});friction();
  ['pl-t','pl-mu','pl-m'].forEach(i=>{const e=$(i);if(e)e.addEventListener('input',plank);});plank();
  ['mp-mu','mp-m','mp-a'].forEach(i=>{const e=$(i);if(e)e.addEventListener('input',minpull);});minpull();
  ['sl-t','sl-mu','sl-m','sl-f','sl-p'].forEach(i=>{const e=$(i);if(e)e.addEventListener('input',slope);});slope();
  if($('fd-case')){fbdTool();$('fd-go').addEventListener('click',fbdCheck);$('fd-next').addEventListener('click',()=>{fdI=(fdI+1)%S.FBD.length;fbdTool();});}
  if($('pr-case')){pairsTool();$('pr-opts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||prDone)return;prDone=1;const c=S.PAIRS[prI];const ok=+b.dataset.i===c.a;prOk+=ok?1:0;
      $('pr-opts').querySelectorAll('button').forEach(x=>{x.disabled=true;if(+x.dataset.i===c.a)x.classList.add('right');else if(x===b)x.classList.add('wrong');});
      lab('pr-score',prOk+' correct so far');set('pr-out','<p><b>'+(ok?'Correct.':'Not quite.')+'</b> '+c.why+'</p>');});
    $('pr-next').addEventListener('click',()=>{prI=(prI+1)%S.PAIRS.length;pairsTool();});}
  if($('dt-case')){detTool();$('dt-opts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||dtAns)return;dtAns=true;const c=S.DET[dtI],ok=+b.dataset.i===c.a;dtN++;dtOk+=ok?1:0;
      $('dt-opts').querySelectorAll('button').forEach(x=>{x.disabled=true;if(+x.dataset.i===c.a)x.classList.add('right');else if(x===b)x.classList.add('wrong');});
      lab('dt-score',dtOk+' of '+dtN+' right');set('dt-out','<p><b>'+(ok?'Correct.':'Not quite.')+'</b> The slip: '+c.o[c.a]+'.</p><p>'+c.fix+'</p>');});
    $('dt-next').addEventListener('click',()=>{dtI=(dtI+1)%S.DET.length;detTool();});}
});
})();
