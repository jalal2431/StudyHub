/* Chapter 7 (Differentiation) interactive tools. Uses window.MP (tex) from chapter.js.
   Expressions are sums of c*x^p with exact rational c and p; window.MPD exposes pure functions so the
   tests can compare them with independent calculations (central differences, brute-force scans). */
(function(){
const $=id=>document.getElementById(id);
const MP=window.MP||{tex:()=>{}};
function ready(fn){if(document.readyState!=='loading')fn();else window.addEventListener('DOMContentLoaded',fn);}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function Q(n,d){if(d===undefined)d=1;if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;return {n:n/g,d:d/g};}
const qadd=(x,y)=>Q(x.n*y.d+y.n*x.d,x.d*y.d),qsub=(x,y)=>Q(x.n*y.d-y.n*x.d,x.d*y.d),qmul=(x,y)=>Q(x.n*y.n,x.d*y.d),qdiv=(x,y)=>Q(x.n*y.d,x.d*y.n);
const qv=q=>q.n/q.d;
function qtex(q){if(q.d===1)return String(q.n);return (q.n<0?'-':'')+'\\tfrac{'+Math.abs(q.n)+'}{'+q.d+'}';}
function ptex(q){return q.d===1?String(q.n):(q.n<0?'-':'')+'\\tfrac{'+Math.abs(q.n)+'}{'+q.d+'}';}
const rnd=n=>Math.floor(Math.random()*n);
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function set(id,html){const e=$(id);if(!e)return;e.innerHTML=html;MP.tex(e);}
function lab(id,v){const e=$(id);if(e)e.textContent=v;}
const sg3=v=>String(Number(v.toPrecision(3)));
const S={};window.MPD=S;

/* ---------- term engine: [[c(Q), p(Q)], ...] ---------- */
const T=(...ts)=>ts.map(([c,p])=>[typeof c==='number'?Q(c):c,typeof p==='number'?Q(p):p]);
const Qf=(a,b)=>Q(a,b);
S.T=T;
S.d=e=>e.filter(t=>t[1].n!==0).map(([c,p])=>[qmul(c,p),qsub(p,Q(1))]);
S.ev=(e,x)=>e.reduce((s,[c,p])=>s+qv(c)*Math.pow(x,qv(p)),0);
S.same=(a,b,pts)=>(pts||[0.7,1.3,2.1,3.4]).every(x=>Math.abs(S.ev(a,x)-S.ev(b,x))<=1e-9*Math.max(1,Math.abs(S.ev(a,x))));
function xp(p){if(p.n===0)return '';if(p.n===1&&p.d===1)return 'x';return 'x^{'+(p.d===1?p.n:(p.n<0?'-':'')+Math.abs(p.n)+'/'+p.d)+'}';}
function ttex(e){let s='';e.forEach(([c,p],i)=>{const neg=c.n<0;const ac=Q(Math.abs(c.n),c.d);const pw=xp(p);
  let body;if(p.n===0)body=qtex(ac);else if(ac.n===1&&ac.d===1)body=pw;else body=qtex(ac)+pw;
  s+=(i===0?(neg?'-':''):(neg?'-':'+'))+body;});return s||'0';}
S.ttex=ttex;
S.numd=(f,x,h)=>{h=h||1e-6;return (f(x+h)-f(x-h))/(2*h);};

/* ---------- plotting ---------- */
function plot(id,W,H,x0,x1,y0,y1,curves,extra,o){o=o||{};const L=34,R=10,Tt=10,B=22;
  const sx=x=>L+(x-x0)*(W-L-R)/(x1-x0),sy=y=>Tt+(y1-y)*(H-Tt-B)/(y1-y0);
  let g=`<defs><clipPath id="cp-${id}"><rect x="${L}" y="${Tt}" width="${W-L-R}" height="${H-Tt-B}"/></clipPath></defs>`;
  const nice=r=>{const raw=r/6,m=Math.pow(10,Math.floor(Math.log10(raw))),f=raw/m;return (f<1.5?1:f<3.5?2:f<7.5?5:10)*m;};
  const xs=o.xs||nice(x1-x0),ys=o.ys||nice(y1-y0);
  for(let x=Math.ceil(x0/xs)*xs;x<=x1+1e-9;x+=xs)g+=`<line x1="${sx(x)}" y1="${Tt}" x2="${sx(x)}" y2="${H-B}" stroke="var(--line)" stroke-width=".5" opacity=".5"/>`;
  for(let y=Math.ceil(y0/ys)*ys;y<=y1+1e-9;y+=ys)g+=`<line x1="${L}" y1="${sy(y)}" x2="${W-R}" y2="${sy(y)}" stroke="var(--line)" stroke-width=".5" opacity=".5"/>`;
  if(y0<=0&&y1>=0)g+=`<line x1="${L}" y1="${sy(0)}" x2="${W-R}" y2="${sy(0)}" stroke="var(--mut)"/>`;
  if(x0<=0&&x1>=0)g+=`<line x1="${sx(0)}" y1="${Tt}" x2="${sx(0)}" y2="${H-B}" stroke="var(--mut)"/>`;
  g+=`<text x="${L}" y="${H-6}" style="font-size:10px" fill="var(--mut)">${x0}</text><text x="${W-R}" y="${H-6}" text-anchor="end" style="font-size:10px" fill="var(--mut)">${x1}</text>`;
  g+='<g clip-path="url(#cp-'+id+')">';
  curves.forEach(c=>{let pts=[],seg=[];const N=300;for(let i=0;i<=N;i++){const x=x0+(x1-x0)*i/N;const y=c.fn(x);
    if(Number.isFinite(y)&&Math.abs(y)<1e4)seg.push(sx(x).toFixed(1)+','+sy(y).toFixed(1));else{if(seg.length)pts.push(seg);seg=[];}}
    if(seg.length)pts.push(seg);
    pts.forEach(s=>{g+=`<polyline fill="none" stroke="${c.color||'var(--ac)'}" stroke-width="${c.w||2}" ${c.dash?'stroke-dasharray="'+c.dash+'"':''} points="${s.join(' ')}"/>`;});});
  g+='</g>';if(extra)g+=extra(sx,sy);
  $(id).innerHTML=g;return {sx,sy};}
function autoY(fns,x0,x1,pad){let lo=Infinity,hi=-Infinity;fns.forEach(f=>{for(let i=0;i<=120;i++){const y=f(x0+(x1-x0)*i/120);if(Number.isFinite(y)&&Math.abs(y)<1e3){lo=Math.min(lo,y);hi=Math.max(hi,y);}}});
  if(!Number.isFinite(lo)){lo=-1;hi=1;}if(hi-lo<1e-6){lo-=1;hi+=1;}const p=(hi-lo)*(pad||.12);return [lo-p,hi+p];}

/* ---------- curves used by several tools ---------- */
const poly=co=>x=>co.reduce((s,c,i)=>s+c*Math.pow(x,i),0);   // co low->high
const pder=co=>co.slice(1).map((c,i)=>c*(i+1));
S.poly=poly;S.pder=pder;
const CURVES={sq:{f:x=>x*x,tex:'x^2',d:T([1,2]),e:T([1,2])},cu:{f:x=>x*x*x,tex:'x^3',e:T([1,3])},q3:{f:x=>x*x-3*x,tex:'x^2-3x',e:T([1,2],[-3,1])},rc:{f:x=>1/x,tex:'\\dfrac1x',e:T([1,-1])}};
S.CURVES=CURVES;

ready(()=>{
/* ---- chord ---- */
function chord(){const c=CURVES[$('ch-c').value];const x0=+$('ch-x').value,k=+$('ch-k').value,sd=+$('ch-s').value;lab('ch-xo',x0);const h=sd*Math.pow(10,-k);lab('ch-ko',k.toFixed(1)+'  (h = '+Number(h.toPrecision(3))+')');
  const f=c.f;if($('ch-c').value==='rc'&&x0===0){set('ch-out','<p>\\(y=\\dfrac1x\\) is not defined at \\(x=0\\). Choose another point.</p>');$('ch-svg').innerHTML='';return;}
  const y0=f(x0),x2=x0+h,y2=f(x2);const m=(y2-y0)/h,t=S.ev(S.d(c.e),x0);
  const cx0=-4,cx1=4;let ylo=-4,yhi=8;if($('ch-c').value==='rc'){ylo=-4;yhi=4;}
  plot('ch-svg',440,260,cx0,cx1,ylo,yhi,[{fn:f,color:'var(--ac)'},{fn:x=>y0+t*(x-x0),color:'var(--ac2)',dash:'6 4',w:1.6},{fn:x=>y0+m*(x-x0),color:'var(--fg)',w:1.4}],(sx,sy)=>{
    const ok=Number.isFinite(y2)&&Math.abs(y2)<50;return `<circle cx="${sx(x0)}" cy="${sy(y0)}" r="4.5" fill="var(--fg)"/>`+(ok?`<circle cx="${sx(x2)}" cy="${sy(y2)}" r="4.5" fill="var(--ac)"/>`:'');});
  const rows=[1,.1,.01,.001].map(a=>{const hh=sd*a;const g=(f(x0+hh)-y0)/hh;return `<tr><td>\\(${sd<0?'-':''}${a}\\)</td><td>${Number.isFinite(g)?Number(g.toPrecision(7)):'undefined'}</td></tr>`;}).join('');
  set('ch-out',`<p>Chord from \\(x=${x0}\\) to \\(x=${Number(x2.toPrecision(6))}\\): gradient \\(=${Number.isFinite(m)?Number(m.toPrecision(7)):'undefined'}\\). Gradient of the curve at \\(x=${x0}\\) (tangent, dashed): \\(${Number(t.toPrecision(7))}\\).</p><div class="tablewrap"><table><thead><tr><th>step \\(h\\)</th><th>chord gradient</th></tr></thead><tbody>${rows}</tbody></table></div>`);}
['ch-c','ch-x','ch-k','ch-s'].forEach(i=>{$(i).addEventListener('input',chord);$(i).addEventListener('change',chord);});chord();
S.chordGrad=(id,x0,h)=>{const f=CURVES[id].f;return (f(x0+h)-f(x0))/h;};

/* ---- rewrite trainer ---- */
const RW=[
 {tex:'\\sqrt x+\\dfrac6{x^2}',f:x=>Math.sqrt(x)+6/(x*x),e:T([1,Qf(1,2)],[6,-2])},
 {tex:'\\dfrac{x^2+5}{x}',f:x=>(x*x+5)/x,e:T([1,1],[5,-1])},
 {tex:'\\dfrac{3}{2\\sqrt x}',f:x=>3/(2*Math.sqrt(x)),e:T([Qf(3,2),Qf(-1,2)])},
 {tex:'(2x-1)(x+3)',f:x=>(2*x-1)*(x+3),e:T([2,2],[5,1],[-3,0])},
 {tex:'\\dfrac{x^3-4x}{2x}',f:x=>(x*x*x-4*x)/(2*x),e:T([Qf(1,2),2],[-2,0])},
 {tex:'\\dfrac{4}{\\sqrt[3]{x}}',f:x=>4/Math.cbrt(x),e:T([4,Qf(-1,3)])},
 {tex:'x^2\\left(3-\\dfrac1x\\right)',f:x=>x*x*(3-1/x),e:T([3,2],[-1,1])}
];
S.RW=RW;
const neg=e=>e.map(([c,p])=>[c,p.n===0?p:Q(-p.n,p.d)]);
const up=e=>e.map(([c,p])=>[c,qadd(p,Q(1))]);
const dbl=e=>e.map(([c,p])=>[qmul(c,Q(2)),p]);
const half=e=>e.map(([c,p])=>[qmul(c,Q(1,2)),p]);
function wrongRew(it){const c=[neg(it.e),up(it.e),dbl(it.e),half(it.e)].filter(w=>!S.same(w,it.e));
  const out=[];c.forEach(w=>{if(!out.some(o=>S.same(o,w))&&out.length<3)out.push(w);});return out;}
function wrongDer(e){const de=S.d(e);const c=[
  e.filter(t=>t[1].n!==0).map(([cc,p])=>[qmul(cc,p),p]),                       // power not reduced
  e.filter(t=>t[1].n!==0).map(([cc,p])=>[cc,qsub(p,Q(1))]),                    // forgot to multiply by the power
  e.filter(t=>t[1].n!==0).map(([cc,p])=>[qmul(cc,p),qadd(p,Q(1))]),            // power raised
  e.map(([cc,p])=>[cc,qsub(p,Q(1))]) ].filter(w=>w.length&&!S.same(w,de));
  const out=[];c.forEach(w=>{if(!out.some(o=>S.same(o,w))&&out.length<3)out.push(w);});return out;}
S.wrongRew=wrongRew;S.wrongDer=wrongDer;
const rw={it:null,order:[],ok1:false,done:false,score:0,tries:0};S.rw=rw;
function opts(id,list,cb){ // list of {tex,ok}
  const idx=shuffle(list.map((_,i)=>i));$(id).innerHTML=idx.map(i=>`<button class="btn g" type="button" data-i="${i}">\\(${list[i].tex}\\)</button>`).join('');MP.tex($(id));
  $(id).querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>cb(list[+b.dataset.i],b)));}
function rwNew(){if(!rw.order.length)rw.order=shuffle(RW.map((_,i)=>i));rw.it=RW[rw.order.pop()];rw.ok1=false;rw.done=false;
  set('rw-q',`<p>Differentiate \\(y=${rw.it.tex}\\) with respect to \\(x\\).</p>`);
  const w=wrongRew(rw.it);rw.s1=[{tex:'y='+ttex(rw.it.e),ok:true},...w.map(x=>({tex:'y='+ttex(x),ok:false}))];
  opts('rw-s1',rw.s1,(o,b)=>{if(rw.done)return;rw.tries++;if(o.ok){rw.ok1=true;b.classList.add('on');
      const de=S.d(rw.it.e);rw.s2=[{tex:'\\dfrac{dy}{dx}='+ttex(de),ok:true},...wrongDer(rw.it.e).map(x=>({tex:'\\dfrac{dy}{dx}='+ttex(x),ok:false}))];
      opts('rw-s2',rw.s2,(o2,b2)=>{if(rw.done)return;rw.tries++;if(o2.ok){rw.done=true;rw.score++;set('rw-out','<p><b>Correct.</b> Rewrite as powers, multiply by each power, reduce each power by one.</p>');}else set('rw-out','<p>The rewrite was right, but the differentiation is not. Multiply by the power, then take one off the power.</p>');lab('rw-score',rw.score+' right out of '+rw.tries+' tries');});
      set('rw-out','<p>Good rewrite. Now differentiate.</p>');}
    else set('rw-out','<p>That is not equal to the original expression. Check each power: roots and reciprocals become fractional and negative powers.</p>');lab('rw-score',rw.score+' right out of '+rw.tries+' tries');});
  $('rw-s2').innerHTML='';$('rw-out').innerHTML='';}
$('rw-new').addEventListener('click',rwNew);rwNew();

/* ---- chain-rule decomposer ---- */
// y = k u^n, u = sum of integer powers (polynomial), du = c x^xp
const CD=[
 {tex:'(3x+1)^5',k:1,n:Q(5),u:'3x+1',ut:T([3,1],[1,0]),c:3,xp:0,f:x=>Math.pow(3*x+1,5),inner:['3x+1','(3x+1)^5','5(3x+1)','3x']},
 {tex:'(2x^2-3)^4',k:1,n:Q(4),u:'2x^2-3',ut:T([2,2],[-3,0]),c:4,xp:1,f:x=>Math.pow(2*x*x-3,4),inner:['2x^2-3','(2x^2-3)^4','2x^2','4(2x^2-3)']},
 {tex:'\\dfrac1{(2x-3)^2}',k:1,n:Q(-2),u:'2x-3',ut:T([2,1],[-3,0]),c:2,xp:0,f:x=>Math.pow(2*x-3,-2),inner:['2x-3','(2x-3)^2','\\dfrac1{2x-3}','2x']},
 {tex:'\\dfrac6{\\sqrt{4x+1}}',k:6,n:Q(-1,2),u:'4x+1',ut:T([4,1],[1,0]),c:4,xp:0,f:x=>6/Math.sqrt(4*x+1),inner:['4x+1','\\sqrt{4x+1}','6(4x+1)','4x']},
 {tex:'(5-2x)^3',k:1,n:Q(3),u:'5-2x',ut:T([-2,1],[5,0]),c:-2,xp:0,f:x=>Math.pow(5-2*x,3),inner:['5-2x','(5-2x)^3','3(5-2x)','-2x']},
 {tex:'4\\left(x^2+1\\right)^{-3}',k:4,n:Q(-3),u:'x^2+1',ut:T([1,2],[1,0]),c:2,xp:1,f:x=>4*Math.pow(x*x+1,-3),inner:['x^2+1','\\left(x^2+1\\right)^{-3}','4(x^2+1)','x^2']}
];
S.CD=CD;
function cdDer(it,mode){ // mode: ok | noinner | notreduced | nomult
  const n=it.n;let coef,pw;
  if(mode==='ok'){coef=qmul(Q(it.k),qmul(n,Q(it.c)));pw=qsub(n,Q(1));}
  else if(mode==='noinner'){coef=qmul(Q(it.k),n);pw=qsub(n,Q(1));}
  else if(mode==='notreduced'){coef=qmul(Q(it.k),qmul(n,Q(it.c)));pw=n;}
  else{coef=qmul(Q(it.k),Q(it.c));pw=qsub(n,Q(1));}
  const xs=(mode==='noinner'||it.xp===0)?'':(it.xp===1?'x':'');
  const c=coef.n===1&&coef.d===1?'':(coef.n===-1&&coef.d===1?'-':qtex(coef));
  return c+xs+'('+it.u+')^{'+ptex(pw)+'}';}
function cdVal(it,mode,x){const n=qv(it.n);const u=S.ev(it.ut,x);const du=it.c*Math.pow(x,it.xp);
  if(mode==='ok')return it.k*n*du*Math.pow(u,n-1);
  if(mode==='noinner')return it.k*n*Math.pow(u,n-1);
  if(mode==='notreduced')return it.k*n*du*Math.pow(u,n);
  return it.k*it.c*Math.pow(x,it.xp)*Math.pow(u,n-1);}
S.cdVal=cdVal;S.cdDer=cdDer;
const cd={it:null,order:[],done:false,score:0,tries:0};S.cd=cd;
function cdNew(){if(!cd.order.length)cd.order=shuffle(CD.map((_,i)=>i));cd.it=CD[cd.order.pop()];cd.done=false;
  set('cd-q',`<p>\\(y=${cd.it.tex}\\)</p>`);
  const l1=cd.it.inner.map((t,i)=>({tex:t,ok:i===0}));
  opts('cd-s1',l1,(o,b)=>{if(o.ok){b.classList.add('on');
      const l2=['ok','noinner','notreduced','nomult'].map(m=>({tex:'\\dfrac{dy}{dx}='+cdDer(cd.it,m),ok:m==='ok',m}));
      opts('cd-s2',l2,(o2)=>{if(cd.done)return;cd.tries++;if(o2.ok){cd.done=true;cd.score++;set('cd-out','<p><b>Correct.</b> Outside first, then multiply by the derivative of the inside.</p>');}
        else{const msg={noinner:'The derivative of the inner function is missing.',notreduced:'The power of the bracket must go down by one.',nomult:'Multiply by the power of the bracket (the outer derivative).'}[o2.m];set('cd-out','<p>Not quite. '+msg+'</p>');}
        lab('cd-score',cd.score+' right out of '+cd.tries+' tries');});
      set('cd-out',`<p>Yes: the inner function is \\(u=${cd.it.u}\\), so \\(\\dfrac{du}{dx}\\) is needed too.</p>`);}
    else set('cd-out','<p>Not the inner function. It is the expression inside the bracket (or under the root).</p>');});
  $('cd-s2').innerHTML='';$('cd-out').innerHTML='';}
$('cd-new').addEventListener('click',cdNew);cdNew();

/* ---- tangent and normal builder ---- */
const TN={
 cu1:{co:[1,-2,0,1],tex:'x^3-2x+1'},cu2:{co:[0,0,-3,1],tex:'x^3-3x^2'},sq:{co:[5,-4,1],tex:'x^2-4x+5'},
 rc:{tex:'\\dfrac1x'},sr:{tex:'\\sqrt x'}};
function qpoly(co,x){return co.reduce((s,c,i)=>{let p=Q(1);for(let j=0;j<i;j++)p=qmul(p,x);return qadd(s,qmul(Q(c),p));},Q(0));}
S.tangentAt=(id,a)=>{ // returns {y1,m,c,second} with exact rationals, or null if not exact
  const A=Q(a);if(id==='rc'){if(a===0)return null;const y1=qdiv(Q(1),A);const m=qdiv(Q(-1),qmul(A,A));return {y1,m,c:qsub(y1,qmul(m,A)),second:null};}
  if(id==='sr'){if(a!==1&&a!==4)return null;const r=a===1?1:2;const y1=Q(r);const m=Q(1,2*r);return {y1,m,c:qsub(y1,qmul(m,A)),second:null};}
  const co=TN[id].co;const dco=pder(co);const y1=qpoly(co,A);const m=qpoly(dco,A);const c=qsub(y1,qmul(m,A));
  let second=null;if(co.length===4){const t=qsub(Q(-co[2]/co[3]),qmul(Q(2),A));second=t;}// monic cubic: roots a,a,t sum to -b2
  return {y1,m,c,second};};
function lineTex(A,B,C){ // A x + B y + C = 0 with integer coefficients, A>0 style
  const l=(a=>{let L=1;a.forEach(q=>{L=L*q.d/gcd(L,q.d);});return L;})([A,B,C]);let a=A.n*l/A.d,b=B.n*l/B.d,c=C.n*l/C.d;const g=gcd(gcd(Math.abs(a),Math.abs(b)),Math.abs(c))||1;a/=g;b/=g;c/=g;
  if(a<0||(a===0&&b<0)){a=-a;b=-b;c=-c;}
  const term=(v,s,first)=>v===0?'':((v<0?'-':(first?'':'+'))+(Math.abs(v)===1&&s?'':Math.abs(v))+s);
  let t=term(a,'x',true);t+=term(b,'y',t==='');t+=c===0?'':(c<0?'-':'+')+Math.abs(c);return t+'=0';}
S.lineTex=lineTex;
function normalOf(info,a){const A=Q(a);if(info.m.n===0)return {tex:'x='+a};
  // x + m y - (a + m y1) = 0
  const C=qsub(Q(0),qadd(A,qmul(info.m,info.y1)));return {tex:lineTex(Q(1),info.m,C),A:Q(1),B:info.m,C};}
S.normalOf=normalOf;
function tangent(){const id=$('tn-c').value;const a=+$('tn-a').value;lab('tn-ao',a);
  const info=S.tangentAt(id,a);
  if(!info){$('tn-svg').innerHTML='';set('tn-out',id==='sr'?'<p>For exact values choose \\(x=1\\) or \\(x=4\\) on \\(y=\\sqrt x\\).</p>':'<p>\\(y=\\dfrac1x\\) is not defined at \\(x=0\\).</p>');return;}
  const f=id==='rc'?(x=>1/x):id==='sr'?Math.sqrt:poly(TN[id].co);
  const m=qv(info.m),y1=qv(info.y1);const x0=-5,x1=6;
  const yr=id==='rc'?[-6,6]:id==='sr'?[-3,6]:autoY([f],-3,4.5,.15);
  plot('tn-svg',440,260,-3,5,yr[0],yr[1],[{fn:f,color:'var(--ac)'},{fn:x=>y1+m*(x-a),color:'var(--ac2)',dash:'6 4'},{fn:x=>m===0?NaN:y1-(x-a)/m,color:'var(--fg)',w:1.4}],(sx,sy)=>`<circle cx="${sx(a)}" cy="${sy(y1)}" r="4.5" fill="var(--fg)"/>`+(info.second&&qv(info.second)!==a?`<circle cx="${sx(qv(info.second))}" cy="${sy(f(qv(info.second)))}" r="4.5" fill="var(--ac2)"/>`:''));
  const nm=normalOf(info,a);
  const ytex=`y=${ttexLine(info.m,info.c)}`;
  let h=`<p>Point \\((${a},${qtex(info.y1)})\\). Gradient \\(m=${qtex(info.m)}\\).</p><p>Tangent: \\(${ytex}\\). Normal: \\(${nm.tex}\\).</p>`;
  if(info.second!==null){const t=info.second;h+=(t.n===a&&t.d===1)?'<p>The tangent meets the curve only at this point (three equal roots).</p>':`<p>The tangent meets the curve again at \\(x=${qtex(t)}\\), \\(y=${qtex(qadd(qmul(info.m,t),info.c))}\\).</p>`;}
  set('tn-out',h);}
function ttexLine(m,c){return ttexLine2(m,c);}
function ttexLine2(m,c){let s='';if(m.n!==0){s+=(m.n===1&&m.d===1)?'x':(m.n===-1&&m.d===1)?'-x':qtex(m)+'x';}
  if(c.n!==0){s+=(c.n<0?'-':(s?'+':''))+qtex(Q(Math.abs(c.n),c.d));}return s||'0';}
['tn-c','tn-a'].forEach(i=>{$(i).addEventListener('input',tangent);$(i).addEventListener('change',tangent);});tangent();

/* ---- increasing / decreasing ---- */
const ID={
 a:{co:[2,-9,-3,1],crit:[-1,3],txt:'x^3-3x^2-9x+2',desc:'increasing for \\(x&lt;-1\\) and \\(x&gt;3\\); decreasing for \\(-1&lt;x&lt;3\\)'},
 b:{co:[1,3,0,1],crit:[],txt:'x^3+3x+1',desc:'increasing for all \\(x\\) (\\(f\'(x)=3x^2+3&gt;0\\))'},
 c:{co:[0,12,0,-1],crit:[-2,2],txt:'12x-x^3',desc:'decreasing for \\(x&lt;-2\\) and \\(x&gt;2\\); increasing for \\(-2&lt;x&lt;2\\)'},
 d:{co:[0,0,0,-4,1],crit:[0,3],txt:'x^4-4x^3',desc:'decreasing for \\(x&lt;3\\) (the gradient is 0 only at the single point \\(x=0\\)); increasing for \\(x&gt;3\\)'}};
S.ID=ID;
S.monotone=(id,l,r)=>{const o=ID[id];const dc=pder(o.co);const pts=[l,r,...o.crit.filter(c=>c>l&&c<r)].sort((a,b)=>a-b);const mids=[];for(let i=0;i<pts.length-1;i++)mids.push((pts[i]+pts[i+1])/2);
  const v=mids.map(x=>poly(dc)(x));if(!v.length)return 'none';const inc=v.every(x=>x>=0),dec=v.every(x=>x<=0);return inc&&dec?'none':inc?'increasing':dec?'decreasing':'neither';};
function incdec(){const id=$('id-c').value,o=ID[id];let l=+$('id-l').value,r=+$('id-r').value;lab('id-lo',l);lab('id-ro',r);const f=poly(o.co),dc=poly(pder(o.co));
  const yr=autoY([f],-4,5,.1);const W=440,H=240;
  const pl=plot('id-svg',W,H,-4,5,Math.max(yr[0],-60),Math.min(yr[1],60),[{fn:f,color:'var(--ac)'}],(sx,sy)=>{
    let s='';for(let i=0;i<180;i++){const x=-4+9*(i+.5)/180;const v=dc(x);s+=`<rect x="${sx(x)-1.3}" y="${H-12}" width="2.8" height="6" fill="${v>0?'#2a9d6a':v<0?'#d6455d':'var(--mut)'}"/>`;}
    if(r>l)s+=`<rect x="${sx(l)}" y="12" width="${sx(r)-sx(l)}" height="${H-30}" fill="var(--ac)" opacity=".10"/>`;return s;});
  const res=r<=l?'Choose a right end larger than the left end.':(()=>{const m=S.monotone(id,l,r);return m==='increasing'?'On the whole interval \\(f\\) is <b>increasing</b> (\\(f\'\\ge0\\) throughout).':m==='decreasing'?'On the whole interval \\(f\\) is <b>decreasing</b> (\\(f\'\\le0\\) throughout).':'On this interval \\(f\\) is <b>neither</b> always increasing nor always decreasing: \\(f\'\\) changes sign inside it.';})();
  set('id-out',`<p>\\(f(x)=${o.txt}\\). The whole function is ${o.desc}.</p><p>${res}</p>`);}
['id-c','id-l','id-r'].forEach(i=>{$(i).addEventListener('input',incdec);$(i).addEventListener('change',incdec);});incdec();

/* ---- connected rates ---- */
const pi=Math.PI;
S.rates=(s,r,d)=>{ // returns {val, ...}
  if(s==='sph')return d/(4*pi*r*r);if(s==='cir')return 2*pi*r*d;if(s==='con')return d/(pi*r*r);return 3*r*r*d;};
function rates(){const s=$('rt-s').value,r=+$('rt-r').value,d=+$('rt-d').value;lab('rt-ro',r);lab('rt-do',d);
  const dir=v=>v>1e-12?'increasing':v<-1e-12?'decreasing':'not changing';const v=S.rates(s,r,d);let h='';
  if(s==='sph')h=`<p><b>1.</b> \\(V\\) cm\\(^3\\) volume, \\(r\\) cm radius, given \\(\\dfrac{dV}{dt}=${d}\\), find \\(\\dfrac{dr}{dt}\\) when \\(r=${r}\\).</p><p><b>2.</b> \\(V=\\tfrac43\\pi r^3\\).</p><p><b>3.</b> \\(\\dfrac{dV}{dr}=4\\pi r^2=${4*r*r}\\pi\\).</p><p><b>4.</b> \\(\\dfrac{dr}{dt}=\\dfrac{dV}{dt}\\div\\dfrac{dV}{dr}=\\dfrac{${d}}{${4*r*r}\\pi}=${sg3(v)}\\).</p><p><b>5.</b> The radius is ${dir(v)} at ${sg3(Math.abs(v))} cm/s.</p>`;
  else if(s==='cir')h=`<p><b>1.</b> \\(A\\) cm\\(^2\\) area, \\(r\\) cm radius, given \\(\\dfrac{dr}{dt}=${d}\\), find \\(\\dfrac{dA}{dt}\\) when \\(r=${r}\\).</p><p><b>2.</b> \\(A=\\pi r^2\\).</p><p><b>3.</b> \\(\\dfrac{dA}{dr}=2\\pi r=${2*r}\\pi\\).</p><p><b>4.</b> \\(\\dfrac{dA}{dt}=\\dfrac{dA}{dr}\\times\\dfrac{dr}{dt}=${2*r}\\pi\\times${d}=${sg3(v)}\\).</p><p><b>5.</b> The area is ${dir(v)} at ${sg3(Math.abs(v))} cm\\(^2\\)/s.</p>`;
  else if(s==='con')h=`<p><b>1.</b> Cone of water with radius equal to depth \\(h\\) cm, given \\(\\dfrac{dV}{dt}=${d}\\), find \\(\\dfrac{dh}{dt}\\) when \\(h=${r}\\).</p><p><b>2.</b> \\(V=\\tfrac13\\pi h^2\\cdot h=\\tfrac13\\pi h^3\\).</p><p><b>3.</b> \\(\\dfrac{dV}{dh}=\\pi h^2=${r*r}\\pi\\).</p><p><b>4.</b> \\(\\dfrac{dh}{dt}=\\dfrac{${d}}{${r*r}\\pi}=${sg3(v)}\\).</p><p><b>5.</b> The depth is ${dir(v)} at ${sg3(Math.abs(v))} cm/s.</p>`;
  else h=`<p><b>1.</b> Cube of edge \\(x\\) cm, given \\(\\dfrac{dx}{dt}=${d}\\), find \\(\\dfrac{dV}{dt}\\) when \\(x=${r}\\).</p><p><b>2.</b> \\(V=x^3\\).</p><p><b>3.</b> \\(\\dfrac{dV}{dx}=3x^2=${3*r*r}\\).</p><p><b>4.</b> \\(\\dfrac{dV}{dt}=${3*r*r}\\times${d}=${3*r*r*d}\\).</p><p><b>5.</b> The volume is ${dir(v)} at ${Math.abs(3*r*r*d)} cm\\(^3\\)/s.</p>`;
  set('rt-out',h);}
['rt-s','rt-r','rt-d'].forEach(i=>{$(i).addEventListener('input',rates);$(i).addEventListener('change',rates);});rates();

/* ---- classify ---- */
S.cubicGen=(p,q,c)=>({co:[c,3*p*q,-3*(p+q)/2,1],pts:[p,q],kind:'cubic'});
S.nature=(co,x)=>{ // second derivative then sign test; returns {n:'max'|'min'|'neither',d2}
  const d1=poly(pder(co)),d2c=pder(pder(co)),d2=poly(d2c)(x);if(d2>1e-9)return {n:'min',d2};if(d2<-1e-9)return {n:'max',d2};
  const a=d1(x-0.01),b=d1(x+0.01);if(a<0&&b>0)return {n:'min',d2:0};if(a>0&&b<0)return {n:'max',d2:0};return {n:'neither',d2:0};};
function cltex(co){let s='';for(let i=co.length-1;i>=0;i--){const c=co[i];if(c===0)continue;const ac=Math.abs(c);const xs=i===0?'':(i===1?'x':'x^'+i);const b=i===0?String(ac):(ac===1?xs:ac+xs);s+=(s===''?(c<0?'-':''):(c<0?'-':'+'))+b;}return s;}
const cl={cur:null,score:0,tries:0};S.cl=cl;
S.clGen=()=>{const t=rnd(4);
  if(t<2){let p,q;do{p=rnd(9)-4;q=rnd(9)-4;}while(p>=q||(p+q)%2!==0);const c=rnd(11)-5;const g=S.cubicGen(p,q,c);g.tex=cltex(g.co);return g;}
  if(t===2){const p=rnd(7)-3;const c=rnd(9)-4;// (x-p)^4 + c expanded
    const co=[Math.pow(p,4)+c,-4*Math.pow(p,3),6*p*p,-4*p,1];return {co,pts:[p],kind:'quartic',tex:cltex(co)};}
  const p=rnd(7)-3,c=rnd(9)-4;const co=[-Math.pow(p,3)+c,3*p*p,-3*p,1];return {co,pts:[p],kind:'cube',tex:cltex(co)};};
function clNew(){cl.cur=S.clGen();cl.res={};const g=cl.cur;set('cl-f',`<p>\\(f(x)=${g.tex}\\), with \\(f'(x)=0\\) at \\(x=${g.pts.join('\\) and \\(x=')}\\).</p>`);
  $('cl-opts').innerHTML=g.pts.map((x,i)=>`<div class="row" data-i="${i}"><span class="tag">x = ${x}</span>`+['maximum','minimum','neither'].map(n=>`<button class="btn g" type="button" data-n="${n==='maximum'?'max':n==='minimum'?'min':'neither'}">${n}</button>`).join('')+'</div>').join('');
  $('cl-opts').querySelectorAll('.row').forEach(row=>row.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{const i=+row.dataset.i;if(cl.res[i])return;const x=g.pts[i];const nat=S.nature(g.co,x);cl.tries++;
    const ok=b.dataset.n===nat.n;if(ok)cl.score++;cl.res[i]=true;b.classList.add(ok?'on':'off');
    const how=nat.d2!==0?`\\(f''(${x})=${nat.d2}${nat.d2>0?'&gt;0':'&lt;0'}\\): ${nat.n==='min'?'minimum':'maximum'}.`:`\\(f''(${x})=0\\), so the test says nothing. Sign of \\(f'\\) either side: ${nat.n==='neither'?'the same sign on both sides, so no turning point':nat.n==='min'?'negative then positive, so a minimum':'positive then negative, so a maximum'}.`;
    const d=document.createElement('div');d.className='sub';d.innerHTML=(ok?'<b>Right.</b> ':'<b>Not quite.</b> ')+how;row.appendChild(d);MP.tex(d);lab('cl-score',cl.score+' right out of '+cl.tries);})));
  $('cl-out').innerHTML='';}
$('cl-new').addEventListener('click',clNew);clNew();

/* ---- optimisation ---- */
const OP={
 box:{q:(p,x)=>x*Math.pow(p-2*x,2),dq:(p,x)=>(p-2*x)*(p-6*x),ddq:(p,x)=>24*x-8*p,xr:p=>[0,p/2],opt:p=>p/6,best:p=>2*p*p*p/27,max:true,name:'V',dtex:'V\'=(L-2x)(L-6x)',unit:'cm³'},
 tank:{q:(p,x)=>2*x*x+4*p*p*p/x,dq:(p,x)=>4*x-4*p*p*p/(x*x),ddq:(p,x)=>4+8*p*p*p/(x*x*x),xr:p=>[0.4*p,2.6*p],opt:p=>p,best:p=>6*p*p,max:false,name:'A',dtex:'A\'=4x-4V_0/x^2',unit:'cm²'},
 fence:{q:(p,x)=>x*(4*p-2*x),dq:(p,x)=>4*p-4*x,ddq:()=>-4,xr:p=>[0,2*p],opt:p=>p,best:p=>2*p*p,max:true,name:'A',dtex:'A\'=F-4x',unit:'m²'}};
S.OP=OP;
function optimXY(){const s=$('op-s').value,p=+$('op-p').value,o=OP[s];const [a,b]=o.xr(p);const t=+$('op-x').value;return {s,p,o,x:a+(b-a)*t,a,b};}
function optim(){const {s,p,o,x,a,b}=optimXY();lab('op-po',p);lab('op-xo',Number(x.toPrecision(4)));
  const f=xx=>o.q(p,xx);const ya=[];for(let i=0;i<=100;i++){const xx=a+(b-a)*i/100;if(xx>0)ya.push(f(xx));}
  const lo=Math.min(...ya),hi=Math.max(...ya);const pad=(hi-lo)*.1;const y0=o.max?0:lo-pad*2,y1=hi+pad;
  const yy=Math.min(Math.max(f(x),y0),y1);
  plot('op-svg',440,240,a,b,y0,y1,[{fn:xx=>xx>0?f(xx):NaN,color:'var(--ac)'}],(sx,sy)=>`<circle cx="${sx(x)}" cy="${sy(yy)}" r="5" fill="var(--fg)"/>`,{xs:(b-a)/10,ys:(y1-y0)/5});
  const dv=o.dq(p,x);const dir=dv>1e-9?'increasing (derivative positive)':dv<-1e-9?'decreasing (derivative negative)':'stationary (derivative 0)';
  const what=s==='box'?`sheet \\(L=${p}\\): \\(V=x(${p}-2x)^2\\)`:s==='tank'?`volume \\(V_0=${p*p*p}\\): \\(A=2x^2+\\dfrac{4\\times${p*p*p}}{x}\\)`:`fence \\(F=${4*p}\\) m: \\(A=x(${4*p}-2x)\\)`;
  set('op-out',`<p>${what}. At \\(x=${Number(x.toPrecision(4))}\\) the quantity is \\(${Number(f(x).toPrecision(6))}\\) ${o.unit}, and it is ${dir}.</p>`);}
['op-s','op-p','op-x'].forEach(i=>{$(i).addEventListener('input',optim);$(i).addEventListener('change',optim);});optim();
$('op-rev').addEventListener('click',()=>{const {s,p,o}=optimXY();const xo=o.opt(p),v=o.best(p);const dd=o.ddq(p,xo);
  set('op-out',`<p>Setting the derivative to 0 gives \\(x=${Number(xo.toPrecision(6))}\\). The ${o.max?'maximum':'minimum'} value is \\(${Number(v.toPrecision(6))}\\) ${o.unit}. The second derivative there is \\(${Number(dd.toPrecision(6))}\\), which is ${dd<0?'negative: a maximum':'positive: a minimum'}.</p>`);});

/* ---- match f and f' ---- */
const MF=[[0,-3,0,1],[0,-1,0,1/3],[0,3,0,-1],[0,0,-1,0,0.25],[0,0,0,-1/3,0.25],[0,0,-3,1],[0,0,1,-1/3],[0,-2,1],[1,1,-0.5],[0,0,-2,0,0.25],[0,1,0,1/3],[0,1,-1,1/3]];
S.MF=MF;
const mt={co:null,opts:[],ok:-1,score:0,tries:0,done:false};S.mt=mt;
S.mtOptions=co=>{const f=poly(co),d1=poly(pder(co)),d2=poly(pder(pder(co)));const cands=[{fn:d1,ok:true},{fn:f,ok:false},{fn:x=>-d1(x),ok:false},{fn:d2,ok:false},{fn:x=>d1(x)+2,ok:false},{fn:x=>d1(-x),ok:false}];
  const pts=[-2.7,-1.9,-1.1,-.3,.4,1.2,2.1,2.8];const diff=(a,b)=>pts.filter(x=>Math.abs(a(x)-b(x))>1e-6).length>=3;
  const out=[cands[0]];for(let i=1;i<cands.length&&out.length<4;i++){if(out.every(o=>diff(o.fn,cands[i].fn)))out.push(cands[i]);}return out;};
function miniGraph(fn,id){const ys=autoY([fn],-3,3,.15);const W=200,H=120,L=8,R=8,Tt=8,B=8;const sx=x=>L+(x+3)*(W-L-R)/6,sy=y=>Tt+(ys[1]-y)*(H-Tt-B)/(ys[1]-ys[0]);
  let pts=[];for(let i=0;i<=120;i++){const x=-3+6*i/120;pts.push(sx(x).toFixed(1)+','+sy(fn(x)).toFixed(1));}
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:200px" role="img" aria-label="${id}"><line x1="${L}" y1="${ys[0]<=0&&ys[1]>=0?sy(0):H-B}" x2="${W-R}" y2="${ys[0]<=0&&ys[1]>=0?sy(0):H-B}" stroke="var(--mut)"/><line x1="${sx(0)}" y1="${Tt}" x2="${sx(0)}" y2="${H-B}" stroke="var(--mut)"/><polyline fill="none" stroke="var(--ac)" stroke-width="2" points="${pts.join(' ')}"/></svg>`;}
function mtNew(){mt.co=MF[rnd(MF.length)];mt.done=false;const f=poly(mt.co);
  set('mt-f',`<p class="sub">\\(f\\)</p>`+miniGraph(f,'graph of f'));
  mt.opts=shuffle(S.mtOptions(mt.co));
  $('mt-opts').innerHTML=mt.opts.map((o,i)=>`<button class="btn g" type="button" data-i="${i}" style="padding:.4rem"><span class="sub">graph ${'ABCD'[i]}</span>${miniGraph(o.fn,'graph '+'ABCD'[i])}</button>`).join('');
  $('mt-opts').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{if(mt.done)return;mt.tries++;const o=mt.opts[+b.dataset.i];
    if(o.ok){mt.done=true;mt.score++;b.classList.add('on');set('mt-out','<p><b>Yes.</b> Where \\(f\\) flattens, \\(f\'\\) crosses (or touches) the axis; where \\(f\\) rises, \\(f\'\\) is above it.</p>');}
    else{b.classList.add('off');set('mt-out','<p>Not that one. Mark where \\(f\\) has a turning point: \\(f\'\\) must be 0 at exactly those \\(x\\) values.</p>');}
    lab('mt-score',mt.score+' right out of '+mt.tries+' tries');}));$('mt-out').innerHTML='';}
$('mt-new').addEventListener('click',mtNew);mtNew();

/* ---- detective ---- */
const DT=[
 {q:'Differentiate \\(y=(3x+1)^5\\). Solution: \\(\\dfrac{dy}{dx}=5(3x+1)^4\\).',opts:['Forgot the derivative of the inner function','Wrong power of the bracket','Wrong coefficient 5','No mistake'],ok:0,fix:'Multiply by the inner derivative 3: \\(\\dfrac{dy}{dx}=15(3x+1)^4\\).'},
 {q:'Differentiate \\(y=\\sqrt x\\). Solution: \\(\\dfrac{dy}{dx}=\\tfrac12x^{1/2}\\).',opts:['Did not reduce the power','Forgot the \\(\\tfrac12\\)','Rewrote \\(\\sqrt x\\) wrongly','No mistake'],ok:0,fix:'The power must go down by one: \\(\\dfrac{dy}{dx}=\\tfrac12x^{-1/2}=\\dfrac1{2\\sqrt x}\\).'},
 {q:'The curve \\(y=x^2\\) has tangent gradient 2 at \\(x=1\\). Solution: the normal has gradient \\(-2\\).',opts:['Changed the sign but did not flip','Used the wrong point','Used the wrong tangent gradient','No mistake'],ok:0,fix:'The normal gradient is \\(-\\dfrac1m=-\\dfrac12\\): flip it and change the sign.'},
 {q:'Find the stationary points of \\(y=x^3-6x^2\\). Solution: \\(x^2(x-6)=0\\), so \\(x=0\\) and \\(x=6\\).',opts:['Set \\(y=0\\) instead of \\(\\dfrac{dy}{dx}=0\\)','Differentiated wrongly','Factorised wrongly','No mistake'],ok:0,fix:'\\(\\dfrac{dy}{dx}=3x^2-12x=3x(x-4)=0\\), so \\(x=0\\) and \\(x=4\\).'},
 {q:'Solve \\(\\dfrac{dy}{dx}=3x^2-12=0\\) for the stationary points of \\(y=x^3-12x\\). Solution: \\(x^2=4\\), so \\(x=2\\).',opts:['Lost the root \\(x=-2\\)','Wrong derivative','Arithmetic slip','No mistake'],ok:0,fix:'\\(x^2=4\\) gives \\(x=2\\) or \\(x=-2\\): two stationary points, \\((2,-16)\\) and \\((-2,16)\\).'},
 {q:'Find the coordinates of the stationary point of \\(y=x^2-3x\\). Solution: \\(2x-3=0\\), so the stationary point is at \\(x=\\tfrac32\\).',opts:['Stopped before finding \\(y\\)','Wrong derivative','Wrong value of \\(x\\)','No mistake'],ok:0,fix:'Substitute into the original equation: \\(y=\\tfrac94-\\tfrac92=-\\tfrac94\\). The point is \\(\\left(\\tfrac32,-\\tfrac94\\right)\\).'},
 {q:'For \\(f(x)=x^4\\), \\(f\'(0)=0\\) and \\(f\'\'(0)=0\\). Solution: so \\(x=0\\) is not a turning point.',opts:['Treated \\(f\'\'=0\\) as proof of no turning point','Wrong derivative','Wrong conclusion about the axis','No mistake'],ok:0,fix:'\\(f\'\\) is negative for \\(x&lt;0\\) and positive for \\(x&gt;0\\), so \\(x=0\\) is a minimum. When \\(f\'\'=0\\), use the sign of \\(f\'\\) either side.'},
 {q:'A sphere has \\(\\dfrac{dV}{dt}=32\\) when \\(r=2\\), with \\(V=\\tfrac43\\pi r^3\\). Solution: \\(\\dfrac{dV}{dr}=16\\pi\\), so \\(\\dfrac{dr}{dt}=16\\pi\\times32=512\\pi\\).',opts:['Multiplied instead of dividing','Wrong \\(\\dfrac{dV}{dr}\\)','Substituted \\(r\\) too early','No mistake'],ok:0,fix:'\\(\\dfrac{dr}{dt}=\\dfrac{dV}{dt}\\div\\dfrac{dV}{dr}=\\dfrac{32}{16\\pi}=\\dfrac2\\pi\\).'}
];
S.DT=DT;
const dt={i:-1,done:false,score:0,tries:0,order:[]};S.dt=dt;
function dtNew(){if(!dt.order.length)dt.order=shuffle(DT.map((_,i)=>i));dt.i=dt.order.pop();dt.done=false;const c=DT[dt.i];
  const idx=shuffle([0,1,2,3]);set('dt-case',`<p>${c.q}</p>`);
  $('dt-opts').innerHTML=idx.map(k=>`<button class="btn g" data-k="${k}" type="button">${c.opts[k]}</button>`).join('');MP.tex($('dt-opts'));$('dt-out').innerHTML='';
  $('dt-opts').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{if(dt.done)return;const k=+b.dataset.k;dt.tries++;
    if(k===c.ok){dt.done=true;dt.score++;set('dt-out',`<p><b>Yes.</b> ${c.fix}</p>`);}else set('dt-out','<p>Not that one. Look again, or try another option.</p>');
    lab('dt-score',dt.score+' right out of '+dt.tries+' tries');}));}
$('dt-next').addEventListener('click',dtNew);dtNew();
});
})();
