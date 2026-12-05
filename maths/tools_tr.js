/* Chapter 5 (Trigonometry) interactive tools and games.
   Uses window.MP (tex) from chapter.js. All angles are in degrees unless a tool says radians.
   The equation solver below is analytic; the browser test checks it against a brute-force scan of the original equation. */
(function(){
const $=id=>document.getElementById(id);
const MP=window.MP||{tex:()=>{}};const tex=MP.tex;
function ready(fn){if(document.readyState!=='loading')fn();else window.addEventListener('DOMContentLoaded',fn);}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function R(n,d){if(d===undefined)d=1;if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;return {n:n/g,d:d/g};}
function rpi(q){if(q.n===0)return '0';if(q.d===1)return (q.n===1?'':q.n)+'\\pi';return '\\dfrac{'+(q.n===1?'':q.n)+'\\pi}{'+q.d+'}';}
const rnd=n=>Math.floor(Math.random()*n);
const pick=a=>a[rnd(a.length)];
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
const rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI;
const sg3=v=>String(Number(v.toPrecision(3)));
const f1=v=>v.toFixed(1);
const d1=v=>(Math.round(v*10)/10).toFixed(1).replace(/\.0$/,'.0');
const FN={sin:x=>Math.sin(rad(x)),cos:x=>Math.cos(rad(x)),tan:x=>Math.tan(rad(x))};
const S={};window.MPT=S;
function outs(pairs){pairs.forEach(([id,v])=>{const e=$(id);if(e)e.textContent=v;});}

/* ---------- analytic solver: F(b x + c) = k for x in [lo, hi] (degrees) ---------- */
function solve(fn,b,c,k,lo,hi){
  const ulo=b*lo+c,uhi=b*hi+c;let fam;
  if(fn!=='tan'&&Math.abs(k)>1+1e-12)return [];
  if(fn==='sin'){const a=deg(Math.asin(Math.max(-1,Math.min(1,k))));fam=[[a,360],[180-a,360]];}
  else if(fn==='cos'){const a=deg(Math.acos(Math.max(-1,Math.min(1,k))));fam=[[a,360],[-a,360]];}
  else{const a=deg(Math.atan(k));fam=[[a,180]];}
  const us=[];
  fam.forEach(([base,per])=>{let n=Math.floor((ulo-base)/per)-1;while(base+per*n<=uhi+1e-9){const u=base+per*n;if(u>=ulo-1e-9)us.push(u);n++;}});
  const xs=[...new Set(us.map(u=>Math.round(((u-c)/b)*1e9)/1e9))].sort((p,q)=>p-q);return xs;
}
const dp=v=>{let r=Math.round(v*10)/10;if(Object.is(r,-0))r=0;return Number.isInteger(r)?String(r):r.toFixed(1);};

/* ---------- graph helper ---------- */
const GL=44,GR=468,GT=14,GB=226;
function graph(o){
  const GL=o.L===undefined?44:o.L,GR=o.R===undefined?468:o.R;
  const X=x=>GL+(x-o.x0)/(o.x1-o.x0)*(GR-GL),Y=y=>GB-(y-o.y0)/(o.y1-o.y0)*(GB-GT);
  let s='';
  const ys=o.ys||1;for(let v=Math.ceil(o.y0/ys)*ys;v<=o.y1+1e-9;v+=ys){const y=Y(v);s+=`<line x1="${GL}" y1="${f1(y)}" x2="${GR}" y2="${f1(y)}" stroke="var(--line)" stroke-width="${v===0?1.6:.7}"/><text x="${GL-6}" y="${f1(y+3)}" text-anchor="end" style="font-size:9px" fill="var(--mut)">${Math.abs(v)<1e-9?0:v}</text>`;}
  for(let v=Math.ceil(o.x0/o.xt)*o.xt;v<=o.x1+1e-9;v+=o.xt){const x=X(v);s+=`<line x1="${f1(x)}" y1="${GT}" x2="${f1(x)}" y2="${GB}" stroke="var(--line)" stroke-width="${v===0?1.6:.7}"/><text x="${f1(x)}" y="${GB+12}" text-anchor="middle" style="font-size:9px" fill="var(--mut)">${v}°</text>`;}
  (o.curves||[]).forEach(c=>{
    let d='',pen=false,prev=null;const N=720;
    for(let i=0;i<=N;i++){const x=o.x0+(o.x1-o.x0)*i/N;let y=c.f(x);
      if(!isFinite(y)||Math.abs(y)>60){pen=false;prev=null;continue;}
      if(prev!==null&&Math.abs(y-prev)>2.5*(o.y1-o.y0)){pen=false;}
      prev=y;const cy=Math.max(o.y0-.02,Math.min(o.y1+.02,y));
      d+=(pen?'L':'M')+f1(X(x))+' '+f1(Y(cy));pen=true;}
    s+=`<path d="${d}" fill="none" stroke="${c.color||'var(--ac)'}" stroke-width="${c.w||2.5}"${c.dash?` stroke-dasharray="${c.dash}"`:''} stroke-linejoin="round"/>`;});
  s+=o.extra?o.extra(X,Y):'';
  return s;
}

/* ================= 1. unit-circle tracer ================= */
const CCX=100,CCY=120,CR=80,TX0=215,TX1=465;
function tracer(){
  const fn=$('tr-fn').value,dg=+$('tr-deg').value;outs([['tr-dego',dg]]);
  const th=rad(dg),c=Math.cos(th),sn=Math.sin(th);const cosz=Math.abs(c)<1e-9;const tn=cosz?null:sn/c;
  const px=CCX+CR*c,py=CCY-CR*sn;
  let s=`<circle cx="${CCX}" cy="${CCY}" r="${CR}" fill="none" stroke="var(--line)" stroke-width="1.5"/><line x1="${CCX-CR-12}" y1="${CCY}" x2="${CCX+CR+12}" y2="${CCY}" stroke="var(--line)"/><line x1="${CCX}" y1="${CCY-CR-12}" x2="${CCX}" y2="${CCY+CR+12}" stroke="var(--line)"/>`;
  if(dg>0)s+=`<path d="M${CCX+22} ${CCY}A22 22 0 ${dg>180?1:0} 0 ${f1(CCX+22*c)} ${f1(CCY-22*sn)}" fill="none" stroke="var(--ac2)" stroke-width="2"/>`;
  s+=`<line x1="${CCX}" y1="${CCY}" x2="${f1(px)}" y2="${f1(py)}" stroke="var(--fg)" stroke-width="2"/>`;
  if(fn==='sin')s+=`<line x1="${f1(px)}" y1="${f1(py)}" x2="${f1(px)}" y2="${CCY}" stroke="var(--ac)" stroke-width="3"/><line x1="${f1(px)}" y1="${f1(py)}" x2="${TX0}" y2="${f1(py)}" stroke="var(--ac)" stroke-width="1" stroke-dasharray="3 3"/>`;
  else if(fn==='cos')s+=`<line x1="${f1(px)}" y1="${f1(py)}" x2="${CCX}" y2="${f1(py)}" stroke="var(--ac)" stroke-width="1" stroke-dasharray="3 3"/><line x1="${CCX}" y1="${CCY}" x2="${f1(px)}" y2="${CCY}" stroke="var(--ac)" stroke-width="3"/>`;
  else{s+=`<line x1="${CCX+CR}" y1="${CCY-110}" x2="${CCX+CR}" y2="${CCY+110}" stroke="var(--ac2)" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    if(tn!==null&&Math.abs(tn)<=1.35){const ty=CCY-CR*tn;s+=`<line x1="${CCX}" y1="${CCY}" x2="${CCX+CR}" y2="${f1(ty)}" stroke="var(--fg)" stroke-width="1" stroke-dasharray="5 3"/><line x1="${CCX+CR}" y1="${CCY}" x2="${CCX+CR}" y2="${f1(ty)}" stroke="var(--ac)" stroke-width="3"/>`;}}
  s+=`<circle cx="${f1(px)}" cy="${f1(py)}" r="5" fill="var(--ac)"/>`;
  // graph (right)
  const yr=fn==='tan'?3:1.3;
  s+=graph({L:TX0,R:TX1,x0:0,x1:360,y0:-yr,y1:yr,xt:90,ys:fn==='tan'?1:.5,curves:[{f:FN[fn],color:'var(--ac)'}],
    extra:(X,Y)=>{const v=FN[fn](dg);return (isFinite(v)&&Math.abs(v)<=yr&&!(fn==='tan'&&cosz))?`<line x1="${f1(X(dg))}" y1="${GB}" x2="${f1(X(dg))}" y2="${f1(Y(v))}" stroke="var(--ac)" stroke-width="1" stroke-dasharray="3 3"/><circle cx="${f1(X(dg))}" cy="${f1(Y(v))}" r="5" fill="var(--ac)"/>`:'';}});
  $('tr-svg').innerHTML=s;
  const a=dg%360;const ref=a<=90?a:a<=180?180-a:a<=270?a-180:360-a;
  const quad=dg%90===0?0:Math.floor(a/90)+1;
  S.tr={deg:dg,cos:c,sin:sn,tan:tn,quad,ref,fn};
  const qn=quad===0?'on an axis':'quadrant '+quad;
  const sign=v=>Math.abs(v)<1e-12?'0':v>0?'positive':'negative';
  const o=$('tr-out');
  o.innerHTML=`<p>\\(\\theta=${dg}^\\circ\\) (${qn}, reference angle \\(${ref}^\\circ\\)).</p>`+
   `<p>\\(\\cos\\theta=${sg3(c)}\\) (x-coordinate, ${sign(c)}), \\(\\sin\\theta=${sg3(sn)}\\) (y-coordinate, ${sign(sn)}), \\(\\tan\\theta=${tn===null?'\\text{undefined}':sg3(tn)}\\)${tn===null?' (the line is vertical)':' (gradient of the radius, '+sign(tn)+')'}.</p>`+
   `<p class="sub">Check: \\(\\sin^2\\theta+\\cos^2\\theta=${sg3(sn*sn+c*c)}\\). The point is always on the circle of radius 1.</p>`;tex(o);}

/* ================= 2. the other angle (game) ================= */
const CA={score:0,total:0};S.ca=CA;
const REFS=[20,25,30,35,40,45,50,60,65,70];
const nrm=a=>((a%360)+360)%360;
function caGen(){
  CA.answered=false;
  const fn=pick(['sin','cos','tan']),al=pick(REFS),quad=1+rnd(4);
  const B=[al,180-al,180+al,360-al][quad-1];
  const partner=fn==='sin'?nrm(180-B):fn==='cos'?nrm(360-B):nrm(B+180);
  const val=FN[fn](B);
  const cands=[nrm(B+180),nrm(180-B),nrm(360-B),nrm(B+90),nrm(B-90),180+al,360-al,al,180-al];
  const good=[...new Set(cands)].filter(x=>x>0&&x<360&&x!==B&&x!==partner&&Math.abs(FN[fn](x)-val)>1e-9);
  const wrong=shuffle(good).slice(0,3);if(wrong.length<3)return caGen();
  const opts=shuffle([{v:partner,ok:true}].concat(wrong.map(v=>({v}))));
  CA.q={fn,B,al,quad,partner,opts,ans:opts.findIndex(o=>o.ok)};}
function caSvg(show){
  const q=CA.q,cx=120,cy=120,r=90;let s=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--line)" stroke-width="1.5"/><line x1="10" y1="${cy}" x2="230" y2="${cy}" stroke="var(--line)"/><line x1="${cx}" y1="10" x2="${cx}" y2="230" stroke="var(--line)"/>`;
  const P=a=>[cx+r*Math.cos(rad(a)),cy-r*Math.sin(rad(a))];
  const [bx,by]=P(q.B);s+=`<line x1="${cx}" y1="${cy}" x2="${f1(bx)}" y2="${f1(by)}" stroke="var(--fg)" stroke-width="2"/><circle cx="${f1(bx)}" cy="${f1(by)}" r="5" fill="var(--ac)"/>`;
  if(show){const [qx,qy]=P(q.partner);
    s+=`<line x1="${f1(bx)}" y1="${f1(by)}" x2="${f1(qx)}" y2="${f1(qy)}" stroke="var(--ac2)" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    s+=`<line x1="${cx}" y1="${cy}" x2="${f1(qx)}" y2="${f1(qy)}" stroke="var(--ac2)" stroke-width="2"/><circle cx="${f1(qx)}" cy="${f1(qy)}" r="5" fill="var(--ac2)"/>`;}
  $('ca-svg').innerHTML=s;}
function caRender(){const q=CA.q;
  $('ca-q').innerHTML=`<p><b>The angle \\(${q.B}^\\circ\\) has \\(\\${q.fn}${q.B}^\\circ=${sg3(FN[q.fn](q.B))}\\). Which other angle between \\(0^\\circ\\) and \\(360^\\circ\\) has the same ${q.fn}?</b></p>`;
  $('ca-opts').innerHTML=q.opts.map((o,i)=>`<button type="button" class="btn g" data-i="${i}">\\(${o.v}^\\circ\\)</button>`).join('');$('ca-fb').innerHTML='';
  $('ca-opts').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>caPick(+b.dataset.i)));caSvg(false);tex($('ca-q'));tex($('ca-opts'));caScore();}
function caScore(){$('ca-score').textContent=`Score: ${CA.score} / ${CA.total}`;}
function caPick(i){if(CA.answered)return;const q=CA.q,btns=$('ca-opts').querySelectorAll('button'),f=$('ca-fb');
  if(i===q.ans){CA.answered=true;CA.score++;CA.total++;btns[i].classList.add('right');caSvg(true);
    const why=q.fn==='sin'?'Sine is the height, so the partner is the mirror image in the <b>vertical</b> axis: \\(180^\\circ-B\\).':q.fn==='cos'?'Cosine is the sideways position, so the partner is the mirror image in the <b>horizontal</b> axis: \\(360^\\circ-B\\).':'Tangent is the gradient of the line through the origin, so the partner is the opposite end of the same line: \\(B\\pm180^\\circ\\).';
    f.innerHTML=`<p><b>Correct.</b> ${why} Here that is \\(${q.partner}^\\circ\\). The reference angle is the same for both: \\(${q.al}^\\circ\\).</p><div class="row"><button type="button" class="btn" id="ca-next">Next</button></div>`;
    caScore();tex(f);$('ca-next').addEventListener('click',()=>{caGen();caRender();});}
  else{CA.total++;btns[i].classList.add('wrong');btns[i].disabled=true;f.innerHTML='<p><b>Not quite.</b> Sketch the circle: which reflection of the point keeps the height (sin), the sideways position (cos), or the gradient (tan)?</p>';caScore();tex(f);}}

/* ================= 3. exact value (game) ================= */
const EX={score:0,total:0};S.ex=EX;
const MAG={half:{v:.5,t:'\\dfrac12'},r2:{v:Math.SQRT2/2,t:'\\dfrac{\\sqrt2}{2}'},r3:{v:Math.sqrt(3)/2,t:'\\dfrac{\\sqrt3}{2}'},one:{v:1,t:'1'},inv3:{v:1/Math.sqrt(3),t:'\\dfrac{1}{\\sqrt3}'},s3:{v:Math.sqrt(3),t:'\\sqrt3'}};
const TABLE={sin:{30:'half',45:'r2',60:'r3'},cos:{30:'r3',45:'r2',60:'half'},tan:{30:'inv3',45:'one',60:'s3'}};
const EANG=[30,45,60,120,135,150,210,225,240,300,315,330];
function refOf(a){return a<=90?a:a<=180?180-a:a<=270?a-180:360-a;}
function signOf(fn,a){const s=Math.sin(rad(a))>0,c=Math.cos(rad(a))>0;return fn==='sin'?s:fn==='cos'?c:(s===c);}
function exGen(){
  EX.answered=false;const fn=pick(['sin','cos','tan']),a=pick(EANG),rad_=Math.random()<.5;
  const mag=TABLE[fn][refOf(a)],pos=signOf(fn,a);const val=(pos?1:-1)*MAG[mag].v;
  const mk=(m,p)=>({tx:(p?'':'-')+MAG[m].t,v:(p?1:-1)*MAG[m].v});
  const fam=fn==='tan'?['inv3','one','s3']:['half','r2','r3'];
  const correct=Object.assign(mk(mag,pos),{ok:true});
  const others=[];
  others.push(mk(mag,!pos));
  shuffle(fam.filter(m=>m!==mag)).forEach(m=>{others.push(mk(m,pos));others.push(mk(m,!pos));});
  const wrong=[others[0]].concat(shuffle(others.slice(1)).slice(0,2));
  const opts=shuffle([correct].concat(wrong));
  EX.q={fn,a,rad:rad_,val,opts,ans:opts.findIndex(o=>o.ok)};}
function exRender(){const q=EX.q;const q1=R(q.a,180);
  $('ex-q').innerHTML=`<p><b>Find the exact value of \\(\\${q.fn}${q.rad?'\\left('+rpi(q1)+'\\right)':q.a+'^\\circ'}\\).</b></p>`;
  $('ex-opts').innerHTML=q.opts.map((o,i)=>`<button type="button" class="btn g" data-i="${i}">\\(${o.tx}\\)</button>`).join('');$('ex-fb').innerHTML='';
  $('ex-opts').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>exPick(+b.dataset.i)));tex($('ex-q'));tex($('ex-opts'));exScore();}
function exScore(){$('ex-score').textContent=`Score: ${EX.score} / ${EX.total}`;}
function exPick(i){if(EX.answered)return;const q=EX.q,btns=$('ex-opts').querySelectorAll('button'),f=$('ex-fb');
  if(i===q.ans){EX.answered=true;EX.score++;EX.total++;btns[i].classList.add('right');
    f.innerHTML=`<p><b>Correct.</b> Reference angle \\(${refOf(q.a)}^\\circ\\); in this quadrant ${q.fn} is ${signOf(q.fn,q.a)?'positive':'negative'}. Value \\(\\approx${sg3(q.val)}\\).</p><div class="row"><button type="button" class="btn" id="ex-next">Next</button></div>`;
    exScore();tex(f);$('ex-next').addEventListener('click',()=>{exGen();exRender();});}
  else{EX.total++;btns[i].classList.add('wrong');btns[i].disabled=true;f.innerHTML='<p><b>Not quite.</b> Two checks: the reference angle (which acute angle?) and the sign (which quadrant?).</p>';exScore();tex(f);}}

/* ================= 4. graph transformer ================= */
function tfName(fn,a,b,c,d){
  const co=a===1?'':a===-1?'-':sg3(a),bb=b===1?'':sg3(b);
  const body=c===0?`\\${fn}\\,${bb}x`:b===1?`\\${fn}\\left(x${c>0?'-':'+'}${Math.abs(c)}^\\circ\\right)`:`\\${fn}\\left(${bb}\\left(x${c>0?'-':'+'}${Math.abs(c)}^\\circ\\right)\\right)`;
  return `y=${co}${body}${d===0?'':(d>0?'+':'-')+Math.abs(d)}`;}
function transform(){
  const fn=$('tf-fn').value,a=+$('tf-a').value,b=+$('tf-b').value,c=+$('tf-c').value,d=+$('tf-d').value;
  outs([['tf-ao',a],['tf-bo',b],['tf-co',c],['tf-do',d]]);
  const f=x=>a*FN[fn](b*(x-c))+d;
  const yr=5.5;
  $('tf-svg').innerHTML=graph({x0:0,x1:360,y0:-yr,y1:yr,xt:90,ys:1,curves:[{f:FN[fn],color:'var(--mut)',dash:'5 4',w:1.8},{f,color:'var(--ac)'}]});
  const amp=Math.abs(a),period=(fn==='tan'?180:360)/Math.abs(b),p=-b*c;
  const lo=fn==='tan'?null:d-amp,hi=fn==='tan'?null:d+amp;
  S.tf={fn,a,b,c,d,amp,period,lo,hi,p,mid:d,shift:c,f};
  const o=$('tf-out');
  o.innerHTML=`<p>\\(${tfName(fn,a,b,c,d)}\\)</p>`+
   `<p>${fn==='tan'?'No amplitude (the graph is unbounded).':`Amplitude \\(|a|=${sg3(amp)}\\). Range \\(${sg3(lo)}\\le y\\le${sg3(hi)}\\).`} Period \\(${sg3(period)}^\\circ\\). Midline \\(y=${sg3(d)}\\).</p>`+
   `<p>Horizontal shift: \\(${Math.abs(c)}^\\circ\\) to the ${c>=0?'right':'left'}${c===0?' (none)':''}. ${a<0?'The negative \\(a\\) also reflects the graph in the midline. ':''}</p>`+
   `<p class="sub">The same curve written as \\(\\${fn}(bx+p)\\): \\(p=-bc=${sg3(p)}^\\circ\\), and the shift to the right is \\(-\\dfrac pb=${sg3(-p/b)}^\\circ\\) (a negative number means left). Only after factorising out \\(b\\) is the shift the number in the bracket.</p>`;tex(o);}

/* ================= 5. match the graph (game) ================= */
const MA={score:0,total:0};S.ma=MA;
const mfn=(p)=>x=>p.a*FN[p.fn](p.b*x)+p.d;
function mtx(p){return `y=${p.a===1?'':p.a}\\${p.fn}${p.b===1?'\\,':' '+p.b}x${p.d===0?'':(p.d>0?'+':'-')+Math.abs(p.d)}`;}
function same(p,q){return p.a===q.a&&p.b===q.b&&p.d===q.d&&p.fn===q.fn;}
function maDiff(p,q){let m=0;for(let x=0;x<=360;x+=2)m=Math.max(m,Math.abs(mfn(p)(x)-mfn(q)(x)));return m;}
function maGen(){
  MA.answered=false;
  const p={fn:pick(['sin','cos']),a:pick([1,2,3]),b:pick([1,2,3]),d:pick([-1,0,1])};
  const vary=[()=>({...p,a:pick([1,2,3].filter(v=>v!==p.a))}),()=>({...p,b:pick([1,2,3].filter(v=>v!==p.b))}),()=>({...p,d:pick([-1,0,1].filter(v=>v!==p.d))}),()=>({...p,fn:p.fn==='sin'?'cos':'sin'})];
  const wrong=[];shuffle(vary.slice()).forEach(g=>{const w=g();if(wrong.length<3&&!wrong.some(x=>same(x,w))&&maDiff(p,w)>0.2)wrong.push(w);});
  const opts=shuffle([{p,ok:true}].concat(wrong.map(w=>({p:w}))));
  MA.q={p,opts,ans:opts.findIndex(o=>o.ok)};
  MA.pts=[];for(let x=0;x<=360;x+=2)MA.pts.push([x,mfn(p)(x)]);}
function maRender(){const q=MA.q;
  $('ma-svg').innerHTML=graph({x0:0,x1:360,y0:-4.5,y1:4.5,xt:90,ys:1,curves:[{f:mfn(q.p),color:'var(--ac)'}]});
  $('ma-opts').innerHTML=q.opts.map((o,i)=>`<button type="button" class="btn g" data-i="${i}">\\(${mtx(o.p)}\\)</button>`).join('');$('ma-fb').innerHTML='';
  $('ma-opts').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>maPick(+b.dataset.i)));tex($('ma-opts'));maScore();}
function maScore(){$('ma-score').textContent=`Score: ${MA.score} / ${MA.total}`;}
function maPick(i){if(MA.answered)return;const q=MA.q,btns=$('ma-opts').querySelectorAll('button'),f=$('ma-fb'),p=q.p;
  if(i===q.ans){MA.answered=true;MA.score++;MA.total++;btns[i].classList.add('right');
    f.innerHTML=`<p><b>Correct.</b> Amplitude ${p.a}, period \\(${sg3(360/p.b)}^\\circ\\), midline \\(y=${p.d}\\), and it starts at ${p.fn==='sin'?'the midline going up':'its maximum'} at \\(x=0\\).</p><div class="row"><button type="button" class="btn" id="ma-next">Next</button></div>`;
    maScore();tex(f);$('ma-next').addEventListener('click',()=>{maGen();maRender();});}
  else{MA.total++;btns[i].classList.add('wrong');btns[i].disabled=true;f.innerHTML='<p><b>Not quite.</b> Check the height of a peak above the midline (amplitude), the length of one full wave (period), and the value at \\(x=0\\).</p>';maScore();tex(f);}}

/* ================= 6. identity checker ================= */
const sn_=FN.sin,cs_=FN.cos,tn_=FN.tan;
const IDS=[
 {l:'\\tan x',r:'\\dfrac{\\sin x}{\\cos x}',txt:'tan x = sin x / cos x',u:true,L:x=>tn_(x),R:x=>sn_(x)/cs_(x),id:true},
 {l:'\\sin^2x+\\cos^2x',r:'1',txt:'sin²x + cos²x = 1',L:x=>sn_(x)**2+cs_(x)**2,R:()=>1,id:true},
 {l:'1-\\cos^2x',r:'\\sin^2x',txt:'1 − cos²x = sin²x',L:x=>1-cs_(x)**2,R:x=>sn_(x)**2,id:true},
 {l:'\\tan x\\cos x',r:'\\sin x',txt:'tan x cos x = sin x',u:true,L:x=>tn_(x)*cs_(x),R:x=>sn_(x),id:true},
 {l:'\\sin x',r:'\\cos x',txt:'sin x = cos x',L:x=>sn_(x),R:x=>cs_(x),id:false},
 {l:'\\sin^2x',r:'1-\\cos x',txt:'sin²x = 1 − cos x',L:x=>sn_(x)**2,R:x=>1-cs_(x),id:false},
 {l:'\\sin2x',r:'2\\sin x',txt:'sin 2x = 2 sin x',L:x=>sn_(2*x),R:x=>2*sn_(x),id:false},
 {l:'(\\sin x+\\cos x)^2',r:'1',txt:'(sin x + cos x)² = 1',L:x=>(sn_(x)+cs_(x))**2,R:()=>1,id:false}];
const undefAt=x=>Math.abs(cs_(x))<1e-9;
function idEval(it,x){return (it.u&&undefAt(x))?null:[it.L(x),it.R(x)];}
function ident(){
  const it=IDS[+$('id-sel').value],x=+$('id-x').value;outs([['id-xo',x]]);
  const v=idEval(it,x);const o=$('id-out');
  let h=`<p>\\(${it.l}\\ \\overset{?}{\\equiv}\\ ${it.r}\\)</p>`;
  if(!v)h+=`<p>At \\(x=${x}^\\circ\\) one side is undefined (\\(\\cos x=0\\)), so this angle is skipped.</p>`;
  else{const eq=Math.abs(v[0]-v[1])<1e-9;h+=`<p>At \\(x=${x}^\\circ\\): left \\(=${sg3(v[0])}\\), right \\(=${sg3(v[1])}\\). ${eq?'<b>Equal here.</b>':'<b>Different here.</b>'}</p>`;}
  const old=S.id&&S.id.scan&&S.id.idx===+$('id-sel').value?S.id.scan:null;
  S.id=Object.assign(S.id||{},{idx:+$('id-sel').value,x,truth:it.id});
  if(old)h+=idScanText(old);
  o.innerHTML=h;tex(o);}
function idScanText(sc){
  if(sc.isId)return `<p><b>Scan result:</b> they agree at all ${sc.tested} angles where both sides are defined. That is consistent with an identity, but only algebra proves it.</p>`;
  return `<p><b>Scan result: not an identity.</b> They agree at only ${sc.agree.length} of ${sc.tested} angles (lucky ones: \\(${sc.agree.map(a=>a+'^\\circ').join(',\\ ')||'\\text{none}'}\\)) and differ at ${sc.tested-sc.agree.length}. A few agreeing angles prove nothing.</p>`;}
function idScan(){
  const i=+$('id-sel').value,it=IDS[i];const agree=[];let tested=0;
  for(let x=0;x<=360;x+=5){const v=idEval(it,x);if(!v)continue;tested++;if(Math.abs(v[0]-v[1])<1e-9)agree.push(x);}
  const sc={agree,tested,isId:agree.length===tested};S.id=Object.assign(S.id||{},{idx:i,scan:sc,truth:it.id});
  const o=$('id-out');o.innerHTML=`<p>\\(${it.l}\\ \\overset{?}{\\equiv}\\ ${it.r}\\)</p>`+idScanText(sc);tex(o);}

/* ================= 7. line cuts curve ================= */
function cuts(){
  const fn=$('cu-fn').value,b=+$('cu-b').value,k=Math.round($('cu-k').value*10)/10;const [lo,hi]=$('cu-int').value.split(',').map(Number);outs([['cu-ko',k]]);
  const sols=solve(fn,b,0,k,lo,hi);const yr=fn==='tan'?3:1.6;
  const f=x=>FN[fn](b*x);
  $('cu-svg').innerHTML=graph({x0:lo,x1:hi,y0:-yr,y1:yr,xt:90,ys:fn==='tan'?1:.5,curves:[{f}],extra:(X,Y)=>{
    let s=`<line x1="${GL}" y1="${f1(Y(k))}" x2="${GR}" y2="${f1(Y(k))}" stroke="var(--ac2)" stroke-width="2"/>`;
    sols.forEach(x=>{s+=`<line x1="${f1(X(x))}" y1="${f1(Y(k))}" x2="${f1(X(x))}" y2="${GB}" stroke="var(--ac2)" stroke-width="1" stroke-dasharray="3 3"/><circle cx="${f1(X(x))}" cy="${f1(Y(k))}" r="5" fill="var(--ac2)"/>`;});return s;}});
  S.cu={fn,b,k,lo,hi,sols,count:sols.length};
  const g=$('cu-guess').value;const o=$('cu-out');
  const name=`\\${fn}${b===1?'\\,x':' '+b+'x'}`;
  let h=`<p>\\(${name}=${k}\\) for \\(${lo}^\\circ\\le x\\le${hi}^\\circ\\): <b>${sols.length} solution${sols.length===1?'':'s'}</b>${sols.length?': \\(x='+sols.map(v=>dp(v)+'^\\circ').join(',\\ ')+'\\)':''}.</p>`;
  if(fn!=='tan'&&Math.abs(k)>1)h+='<p>The line is outside the range \\(-1\\) to \\(1\\), so it never meets the curve.</p>';
  else if(fn!=='tan'&&Math.abs(k)===1)h+='<p>The line just touches the curve at each peak or trough: one solution per touch, not two.</p>';
  if(g!=='')h+=`<p>${+g===sols.length?'<b>Your prediction was right.</b>':`Your prediction was ${g}: not quite, the count is ${sols.length}.`}</p>`;
  o.innerHTML=h;tex(o);}

/* ================= 8. multiple-angle walkthrough ================= */
function multi(){
  const fn=$('mu-fn').value,b=+$('mu-b').value,c=+$('mu-c').value,hi=+$('mu-hi').value,k=Math.round($('mu-k').value*10)/10;outs([['mu-ko',k]]);
  const lo=0,ulo=b*lo+c,uhi=b*hi+c;
  const us=solve(fn,1,0,k,ulo,uhi);const xs=us.map(u=>Math.round((u-c)/b*1e9)/1e9);
  const naive=solve(fn,1,0,k,lo,hi).map(u=>Math.round((u-c)/b*1e9)/1e9).filter(x=>x>=lo-1e-9&&x<=hi+1e-9);
  const missed=xs.filter(x=>!naive.some(n=>Math.abs(n-x)<1e-6));
  S.mu={fn,b,c,k,lo,hi,ulo,uhi,u:us,x:xs,naive,missed,direct:solve(fn,b,c,k,lo,hi)};
  const bx=(b===1?'':sg3(b))+'x',inner=c===0?bx:bx+(c>0?'+':'-')+Math.abs(c)+'^\\circ';
  const L=v=>v.map(t=>dp(t)+'^\\circ').join(',\\ ');
  let h=`<p><b>Equation:</b> \\(\\${fn}(${inner})=${k}\\) for \\(${lo}^\\circ\\le x\\le${hi}^\\circ\\).</p>`+
   `<p><b>Step 1.</b> Let \\(u=${inner}\\).</p><p><b>Step 2.</b> New interval: \\(${dp(ulo)}^\\circ\\le u\\le${dp(uhi)}^\\circ\\) (end points times \\(${sg3(b)}\\), plus \\(${c}\\)).</p>`;
  if(fn!=='tan'&&Math.abs(k)>1)h+='<p><b>Step 3.</b> \\(|k|\\gt1\\): no solutions.</p>';
  else{const a=fn==='sin'?deg(Math.asin(k)):fn==='cos'?deg(Math.acos(k)):deg(Math.atan(k));
    h+=`<p><b>Step 3.</b> Principal value \\(\\${fn}^{-1}(${k})=${dp(a)}^\\circ\\). All \\(u\\) in the interval: \\(${us.length?L(us):'\\text{none}'}\\).</p>`+
       `<p><b>Step 4.</b> \\(x=\\dfrac{u-(${c})}{${sg3(b)}}\\): \\(${xs.length?L(xs):'\\text{none}'}\\). That is <b>${xs.length}</b> solution${xs.length===1?'':'s'}.</p>`;
    h+=`<p class="sub">If you forgot to change the interval and solved for \\(u\\) in \\(0^\\circ\\) to \\(${hi}^\\circ\\), you would find only ${naive.length} (\\(${naive.length?L(naive):'\\text{none}'}\\)) and miss ${missed.length}${missed.length?': \\('+L(missed)+'\\)':''}.</p>`;}
  const o=$('mu-out');o.innerHTML=h;tex(o);}

/* ================= 9. quadratic step builder ================= */
const fr=(n,d)=>{const q=R(n,d);return q.d===1?String(q.n):'\\dfrac{'+q.n+'}{'+q.d+'}';};
const QP=[
 {eq:'2\\sin^2x+\\sin x-1=0',fn:'sin',a:2,b:1,c:-1,fac:'(2s-1)(s+1)=0',g:x=>2*sn_(x)**2+sn_(x)-1},
 {eq:'3\\cos^2x+5\\cos x-2=0',fn:'cos',a:3,b:5,c:-2,fac:'(3s-1)(s+2)=0',g:x=>3*cs_(x)**2+5*cs_(x)-2},
 {eq:'2\\sin^2x=3\\cos x',fn:'cos',a:2,b:3,c:-2,pre:'2(1-\\cos^2x)=3\\cos x\\ \\Rightarrow\\ 2\\cos^2x+3\\cos x-2=0',fac:'(2s-1)(s+2)=0',g:x=>2*sn_(x)**2-3*cs_(x)},
 {eq:'\\tan^2x-\\tan x-2=0',fn:'tan',a:1,b:-1,c:-2,fac:'(s-2)(s+1)=0',g:x=>tn_(x)**2-tn_(x)-2},
 {eq:'4\\sin^2x=1',fn:'sin',a:4,b:0,c:-1,pre:'4\\sin^2x-1=0',fac:'(2s-1)(2s+1)=0',g:x=>4*sn_(x)**2-1},
 {eq:'2\\cos^2x-\\cos x-1=0',fn:'cos',a:2,b:-1,c:-1,fac:'(2s+1)(s-1)=0',g:x=>2*cs_(x)**2-cs_(x)-1},
 {eq:'6\\sin^2x+\\sin x-1=0',fn:'sin',a:6,b:1,c:-1,fac:'(3s-1)(2s+1)=0',g:x=>6*sn_(x)**2+sn_(x)-1},
 {eq:'6\\cos^2x+\\sin x-4=0',fn:'sin',a:6,b:-1,c:-2,pre:'6(1-\\sin^2x)+\\sin x-4=0\\ \\Rightarrow\\ 6\\sin^2x-\\sin x-2=0',fac:'(3s-2)(2s+1)=0',g:x=>6*cs_(x)**2+sn_(x)-4}];
QP.forEach((p,i)=>{p.txt=(i+1)+'. '+p.eq.replace(/\\Rightarrow/g,'=>').replace(/\\(sin|cos|tan)/g,'$1').replace(/\\/g,'').replace(/\^2/g,'²').replace(/[{}]/g,'');
  const D=p.b*p.b-4*p.a*p.c,sD=Math.round(Math.sqrt(D));if(sD*sD!==D)throw new Error('discriminant not a square');
  p.rt=[...new Set([-p.b+sD,-p.b-sD])].map(n=>({v:n/(2*p.a),tx:fr(n,2*p.a)})).sort((x,y)=>x.v-y.v);p.roots=p.rt.map(r=>r.v);});
const QD={idx:0,step:0,sol:null};S.qd=QD;
function qdSteps(p){const f=p.fn,st=[];const sName=`\\${f}x`;
  if(p.pre)st.push(`<b>One function only.</b> \\(${p.eq}\\) becomes \\(${p.pre}\\).`);
  st.push(`<b>Substitute</b> \\(s=${sName}\\): \\(${p.a===1?'':p.a}s^2${p.b===0?'':(p.b>0?'+':'-')+(Math.abs(p.b)===1?'':Math.abs(p.b))+'s'}${p.c>0?'+':'-'}${Math.abs(p.c)}=0\\).`);
  st.push(`<b>Factorise</b> (show this line): \\(${p.fac}\\).`);
  st.push(`<b>Roots:</b> \\(s=${p.rt.map(r=>r.tx).join('\\ \\text{ or }\\ s=')}\\), so \\(${sName}=${p.rt.map(r=>r.tx).join('\\ \\text{ or }\\ '+sName+'=')}\\).`);
  const ok=p.roots.filter(r=>f==='tan'||Math.abs(r)<=1+1e-12),bad=p.roots.filter(r=>!(f==='tan'||Math.abs(r)<=1+1e-12));
  st.push(f==='tan'?`<b>Check:</b> tangent takes every value, so both roots give solutions.`:`<b>Check each root:</b> ${bad.length?`\\(${sName}=${p.rt[p.roots.indexOf(bad[0])].tx}\\) is outside \\(-1\\le${sName}\\le1\\): <b>no solutions</b>. `:''}${ok.length===p.roots.length?'Both roots lie between \\(-1\\) and \\(1\\).':'The other root is valid.'}`);
  ok.forEach(r=>{const t=p.rt[p.roots.indexOf(r)].tx,sols=solve(f,1,0,r,0,360);st.push(`<b>Angles for \\(${sName}=${t}\\)</b> (\\(0^\\circ\\le x\\le360^\\circ\\)): principal value ${dp(deg(f==='sin'?Math.asin(r):f==='cos'?Math.acos(r):Math.atan(r)))}\\(^\\circ\\), then symmetry and periods give \\(x=${sols.map(v=>dp(v)+'^\\circ').join(',\\ ')}\\).`);});
  const all=[...new Set(ok.flatMap(r=>solve(f,1,0,r,0,360)).map(v=>Math.round(v*1e9)/1e9))].sort((x,y)=>x-y);
  st.push(`<b>Answer:</b> \\(x=${all.map(v=>dp(v)+'^\\circ').join(',\\ ')}\\) (${all.length} solutions).`);
  return {st,all};}
function qdShow(){const p=QP[QD.idx];const {st,all}=qdSteps(p);QD.total=st.length;
  let h=`<p><b>Solve</b> \\(${p.eq}\\) for \\(0^\\circ\\le x\\le360^\\circ\\).</p>`;
  for(let i=0;i<QD.step;i++)h+=`<p>${i+1}. ${st[i]}</p>`;
  if(QD.step>=st.length){QD.sol=all;h+='<p class="sub">Done. Choose another equation, or start again and try each step on paper first.</p>';$('qd-next').disabled=true;}
  else{QD.sol=null;$('qd-next').disabled=false;}
  const o=$('qd-out');o.innerHTML=h;tex(o);}
function qdReset(){QD.idx=+$('qd-sel').value;QD.step=0;qdShow();}
function qdNext(){QD.step++;qdShow();}

/* ================= 10. mistake detective ================= */
const MD_ITEMS=[
 {t:'Solve \\(\\sin x=0.5\\) for \\(0^\\circ\\le x\\le360^\\circ\\).',l:['\\(x=\\sin^{-1}0.5=30^\\circ\\)','The other solution is \\(180^\\circ+30^\\circ=210^\\circ\\)','So \\(x=30^\\circ\\) or \\(210^\\circ\\)'],bad:1,why:'For sine the second angle is \\(180^\\circ-30^\\circ=150^\\circ\\). \\(210^\\circ\\) has sine \\(-0.5\\). So \\(x=30^\\circ\\) or \\(150^\\circ\\).'},
 {t:'Solve \\(\\sin x=2\\sin x\\cos x\\) for \\(0^\\circ\\le x\\le360^\\circ\\).',l:['Divide both sides by \\(\\sin x\\): \\(1=2\\cos x\\)','So \\(\\cos x=\\tfrac12\\)','\\(x=60^\\circ\\) or \\(300^\\circ\\)'],bad:0,why:'Dividing by \\(\\sin x\\) loses the solutions where \\(\\sin x=0\\). Factorise: \\(\\sin x(1-2\\cos x)=0\\). The full answer is \\(0^\\circ,60^\\circ,180^\\circ,300^\\circ,360^\\circ\\).'},
 {t:'Solve \\(\\sin2x=0.5\\) for \\(0^\\circ\\le x\\le360^\\circ\\).',l:['Let \\(u=2x\\), so \\(0^\\circ\\le u\\le360^\\circ\\)','\\(u=30^\\circ\\) or \\(150^\\circ\\)','So \\(x=15^\\circ\\) or \\(75^\\circ\\)'],bad:0,why:'If \\(x\\) goes up to \\(360^\\circ\\), then \\(u=2x\\) goes up to \\(720^\\circ\\). The interval for \\(u\\) must be \\(0^\\circ\\le u\\le720^\\circ\\). That gives four solutions: \\(15^\\circ,75^\\circ,195^\\circ,255^\\circ\\).'},
 {t:'Solve \\(3\\cos^2x+5\\cos x-2=0\\) for \\(0^\\circ\\le x\\le360^\\circ\\).',l:['\\((3\\cos x-1)(\\cos x+2)=0\\), so \\(\\cos x=\\tfrac13\\) or \\(\\cos x=-2\\)','Both roots give solutions, so solve each one','\\(\\cos x=\\tfrac13\\): \\(x=70.5^\\circ,289.5^\\circ\\)'],bad:1,why:'\\(\\cos x=-2\\) is impossible because cosine is never below \\(-1\\). Say so and reject it. Only \\(\\cos x=\\tfrac13\\) gives solutions.'},
 {t:'Solve \\(2\\sin^2x=3\\cos x\\).',l:['\\(2\\sin^2x=3\\cos x\\)','Use \\(\\sin^2x=1+\\cos^2x\\): \\(2+2\\cos^2x=3\\cos x\\)','\\(2\\cos^2x-3\\cos x+2=0\\)'],bad:1,why:'The identity is \\(\\sin^2x=1-\\cos^2x\\). The correct quadratic is \\(2\\cos^2x+3\\cos x-2=0\\).'},
 {t:'State the period of \\(y=\\tan2x\\).',l:['\\(y=\\tan2x\\)','\\(\\tan\\) has period \\(360^\\circ\\), so the period is \\(\\dfrac{360^\\circ}{2}=180^\\circ\\)','The period is \\(180^\\circ\\)'],bad:1,why:'The tangent graph repeats every \\(180^\\circ\\), not \\(360^\\circ\\). The period of \\(\\tan2x\\) is \\(\\dfrac{180^\\circ}{2}=90^\\circ\\).'},
 {t:'Describe the transformation from \\(y=\\sin2x\\) to \\(y=\\sin(2x+60^\\circ)\\).',l:['\\(\\sin(2x+60^\\circ)=\\sin\\bigl(2(x+30^\\circ)\\bigr)\\)','So the graph of \\(y=\\sin2x\\) moves \\(60^\\circ\\) to the left','Translation of \\(60^\\circ\\) to the left'],bad:1,why:'After factorising, the bracket is \\(x+30^\\circ\\), so the shift is \\(30^\\circ\\) to the left. Using the \\(60^\\circ\\) from the unfactorised bracket is the classic error.'},
 {t:'Solve \\(\\sin x=0.5\\) for \\(0\\le x\\le2\\pi\\) (radians).',l:['\\(x=\\sin^{-1}0.5=0.5236\\) (radian mode)','The second solution is \\(180^\\circ-0.5236\\)','So \\(x=0.524\\) or \\(179.5\\)'],bad:1,why:'In radians the second solution is \\(\\pi-0.5236=2.618\\). Do not mix \\(180^\\circ\\) with radians. So \\(x=0.524\\) or \\(2.62\\).'},
 {t:'Simplify \\((\\sin x+\\cos x)^2\\).',l:['\\((\\sin x+\\cos x)^2=\\sin^2x+\\cos^2x\\)','\\(=1\\)','So \\((\\sin x+\\cos x)^2=1\\) for all \\(x\\)'],bad:0,why:'Squaring a bracket needs the cross term: \\((\\sin x+\\cos x)^2=\\sin^2x+2\\sin x\\cos x+\\cos^2x=1+2\\sin x\\cos x\\). It equals 1 only at lucky angles.'},
 {t:'Prove that \\(\\tan x+\\dfrac1{\\tan x}\\equiv\\dfrac1{\\sin x\\cos x}\\).',l:['Try \\(x=45^\\circ\\): left side \\(=1+1=2\\)','Right side \\(=\\dfrac{1}{\\frac12}=2\\)','The two sides are equal, so the identity is proved'],bad:2,why:'Checking one angle proves nothing: many false statements are true at \\(45^\\circ\\). A proof needs algebra: write \\(\\tan x\\) as \\(\\dfrac{\\sin x}{\\cos x}\\), combine fractions, and use \\(\\sin^2x+\\cos^2x=1\\).'}];
const MD={score:0,total:0,order:[],i:-1};S.md=MD;
function mdNext(){if(!MD.order.length||MD.i>=MD.order.length-1){MD.order=shuffle(MD_ITEMS.map((_,i)=>i));MD.i=-1;}MD.i++;MD.cur=MD_ITEMS[MD.order[MD.i]];MD.answered=false;mdRender();}
function mdRender(){const it=MD.cur;$('md-q').innerHTML=`<p><b>${it.t}</b></p>`;
  $('md-lines').innerHTML=it.l.map((l,i)=>`<button type="button" class="btn g" data-i="${i}">${i+1}. ${l}</button>`).join('');$('md-fb').innerHTML='';
  $('md-lines').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>mdPick(+b.dataset.i)));tex($('md-q'));tex($('md-lines'));$('md-score').textContent='Found: '+MD.score+' / '+MD.total;}
function mdPick(i){if(MD.answered)return;const it=MD.cur,btns=$('md-lines').querySelectorAll('button');
  if(i===it.bad){MD.answered=true;MD.score++;MD.total++;btns[i].classList.add('right');$('md-fb').innerHTML=`<p><b>Found it.</b> ${it.why}</p>`;}
  else{btns[i].classList.add('wrong');btns[i].disabled=true;MD.total++;$('md-fb').innerHTML='<p><b>That line is fine.</b> Check the others, then look at which rule each line uses.</p>';}
  $('md-score').textContent='Found: '+MD.score+' / '+MD.total;tex($('md-fb'));}

/* ================= init ================= */
ready(function(){
  if($('tr-svg')){$('tr-deg').addEventListener('input',tracer);$('tr-fn').addEventListener('change',tracer);tracer();}
  if($('ca-q')){caGen();caRender();}
  if($('ex-q')){exGen();exRender();}
  if($('tf-svg')){['tf-a','tf-b','tf-c','tf-d'].forEach(i=>$(i).addEventListener('input',transform));$('tf-fn').addEventListener('change',transform);transform();}
  if($('ma-svg')){maGen();maRender();}
  if($('id-sel')){$('id-sel').innerHTML=IDS.map((it,i)=>`<option value="${i}">${i+1}. ${it.txt}</option>`).join('');
    $('id-sel').addEventListener('change',()=>{S.id=Object.assign(S.id||{},{scan:null});ident();});$('id-x').addEventListener('input',ident);$('id-scan').addEventListener('click',idScan);ident();}
  if($('cu-svg')){['cu-fn','cu-b','cu-int','cu-guess'].forEach(i=>$(i).addEventListener('change',cuts));$('cu-k').addEventListener('input',cuts);cuts();}
  if($('mu-out')){['mu-fn','mu-b','mu-c','mu-hi'].forEach(i=>$(i).addEventListener('change',multi));$('mu-k').addEventListener('input',multi);multi();}
  if($('qd-sel')){$('qd-sel').innerHTML=QP.map((p,i)=>`<option value="${i}">${p.txt}</option>`).join('');
    $('qd-sel').addEventListener('change',qdReset);$('qd-next').addEventListener('click',qdNext);$('qd-reset').addEventListener('click',qdReset);qdReset();}
  if($('md-q')){mdNext();$('md-next').addEventListener('click',mdNext);}
});
S.help={solve,FN,IDS,QP,MD_ITEMS,TABLE,MAG,EANG,R,rpi};
})();
