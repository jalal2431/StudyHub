/* Chapter 8 (Integration) interactive tools. Uses window.MP (tex) from chapter.js.
   Expressions are sums of c*x^p with exact rational c and p; window.MPI exposes pure functions so the tests
   can compare them with independent numerical integration and differentiation. */
(function(){
const $=id=>document.getElementById(id);
const MP=window.MP||{tex:()=>{}};
function ready(fn){if(document.readyState!=='loading')fn();else window.addEventListener('DOMContentLoaded',fn);}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function Q(n,d){if(d===undefined)d=1;if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;return {n:n/g,d:d/g};}
const qadd=(x,y)=>Q(x.n*y.d+y.n*x.d,x.d*y.d),qsub=(x,y)=>Q(x.n*y.d-y.n*x.d,x.d*y.d),qmul=(x,y)=>Q(x.n*y.n,x.d*y.d),qdiv=(x,y)=>Q(x.n*y.d,x.d*y.n);
const qv=q=>q.n/q.d,qeq=(a,b)=>a.n===b.n&&a.d===b.d;
const qabs=q=>Q(Math.abs(q.n),q.d);
function qtex(q){if(q.d===1)return String(q.n);return (q.n<0?'-':'')+'\\dfrac{'+Math.abs(q.n)+'}{'+q.d+'}';}
const rnd=n=>Math.floor(Math.random()*n);
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function set(id,html){const e=$(id);if(!e)return;e.innerHTML=html;MP.tex(e);}
function lab(id,v){const e=$(id);if(e)e.textContent=v;}
const sg3=v=>String(Number(v.toPrecision(3)));
const S={};window.MPI=S;
S.Q=Q;S.qv=qv;S.qtex=qtex;

/* ---------- exact term engine ---------- */
const T=(...ts)=>ts.map(([c,p])=>[typeof c==='number'?Q(c):c,typeof p==='number'?Q(p):p]);
S.T=T;
S.integ=e=>{e.forEach(([c,p])=>{if(p.n===-p.d)throw new Error('n=-1');});return e.map(([c,p])=>{const np=qadd(p,Q(1));return [qdiv(c,np),np];});};
S.d=e=>e.filter(t=>t[1].n!==0).map(([c,p])=>[qmul(c,p),qsub(p,Q(1))]);
S.evn=(e,x)=>e.reduce((s,[c,p])=>s+qv(c)*Math.pow(x,qv(p)),0);
function iroot(n,k){if(n<0)return null;const r=Math.round(Math.pow(n,1/k));for(const c of [r-1,r,r+1])if(c>=0&&Math.pow(c,k)===n)return c;return null;}
function qpow(x,p){ // exact x**p for rational x>=0 when the result is rational
  if(x.n===0)return p.n>0?Q(0):null;
  let a=x;if(p.d>1){const rn=iroot(x.n,p.d),rd=iroot(x.d,p.d);if(rn===null||rd===null)return null;a=Q(rn,rd);}
  let n=p.n,r=Q(1);const base=n<0?Q(a.d,a.n):a;for(let i=0;i<Math.abs(n);i++)r=qmul(r,base);return r;}
S.qpow=qpow;
S.evq=(e,x)=>{let s=Q(0);for(const [c,p] of e){const v=qpow(x,p);if(v===null)return null;s=qadd(s,qmul(c,v));}return s;};
S.defint=(e,a,b)=>{const A=S.integ(e),hi=S.evq(A,b),lo=S.evq(A,a);return hi&&lo?qsub(hi,lo):null;};
S.defintN=(e,a,b)=>{const A=S.integ(e);return S.evn(A,b)-S.evn(A,a);};
S.sq=e=>{const o=[];e.forEach(([c1,p1])=>e.forEach(([c2,p2])=>o.push([qmul(c1,c2),qadd(p1,p2)])));return o;};
S.sub=(a,b)=>a.concat(b.map(([c,p])=>[Q(-c.n,c.d),p]));
S.comb=e=>{const m=new Map();e.forEach(([c,p])=>{const k=p.n+'/'+p.d;if(m.has(k))m.get(k)[0]=qadd(m.get(k)[0],c);else m.set(k,[c,p]);});return [...m.values()].filter(t=>t[0].n!==0).sort((a,b)=>qv(a[1])-qv(b[1]));};
function xp(p){if(p.n===0)return '';if(p.n===1&&p.d===1)return 'x';return 'x^{'+(p.d===1?p.n:(p.n<0?'-':'')+'\\frac{'+Math.abs(p.n)+'}{'+p.d+'}')+'}';}
function ttex(e){let s='';e.forEach(([c,p],i)=>{const neg=c.n<0,ac=qabs(c),pw=xp(p);let body;
  if(p.n===0)body=qtex(ac);else if(ac.n===1&&ac.d===1)body=pw;else body=qtex(ac)+pw;
  s+=(i===0?(neg?'-':''):(neg?'-':'+'))+body;});return s||'0';}
S.ttex=ttex;
const ttexD=e=>ttex(S.comb(e).reverse());   // descending powers for display
S.parseFrac=str=>{str=String(str).trim().replace(/\s+/g,'');if(!str)return null;let m=str.match(/^(-?\d+)$/);if(m)return Q(+m[1]);m=str.match(/^(-?\d+)\/(-?\d+)$/);if(m&&+m[2]!==0)return Q(+m[1],+m[2]);return null;};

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
  g+=`<text x="4" y="${Tt+8}" style="font-size:10px" fill="var(--mut)">${Number(y1.toPrecision(3))}</text><text x="4" y="${H-B}" style="font-size:10px" fill="var(--mut)">${Number(y0.toPrecision(3))}</text>`;
  g+='<g clip-path="url(#cp-'+id+')">';
  if(o.under)g+=o.under(sx,sy);
  curves.forEach(c=>{let pts=[],seg=[];const N=300;for(let i=0;i<=N;i++){const x=x0+(x1-x0)*i/N;const y=c.fn(x);
    if(Number.isFinite(y)&&Math.abs(y)<1e4)seg.push(sx(x).toFixed(1)+','+sy(y).toFixed(1));else{if(seg.length)pts.push(seg);seg=[];}}
    if(seg.length)pts.push(seg);
    pts.forEach(s=>{g+=`<polyline fill="none" stroke="${c.color||'var(--ac)'}" stroke-width="${c.w||2}" ${c.dash?'stroke-dasharray="'+c.dash+'"':''} ${c.op?'opacity="'+c.op+'"':''} points="${s.join(' ')}"/>`;});});
  g+='</g>';if(extra)g+=extra(sx,sy);
  $(id).innerHTML=g;return {sx,sy};}
function autoY(fns,x0,x1,pad){let lo=0,hi=0;fns.forEach(f=>{for(let i=0;i<=120;i++){const y=f(x0+(x1-x0)*i/120);if(Number.isFinite(y)&&Math.abs(y)<1e3){lo=Math.min(lo,y);hi=Math.max(hi,y);}}});
  if(hi-lo<1e-6){lo-=1;hi+=1;}const p=(hi-lo)*(pad||.1);return [lo-p,hi+p];}
const fillPoly=(sx,sy,fn1,fn2,a,b,col,N)=>{N=N||80;let up=[],dn=[];for(let i=0;i<=N;i++){const x=a+(b-a)*i/N;up.push(sx(x).toFixed(1)+','+sy(fn1(x)).toFixed(1));dn.unshift(sx(x).toFixed(1)+','+sy(fn2(x)).toFixed(1));}
  return `<polygon points="${up.join(' ')} ${dn.join(' ')}" fill="${col}" opacity=".35"/>`;};

/* ---------- strips ---------- */
const ST={sq:{e:T([1,2]),a:0,b:3},cu:{e:T([1,3]),a:0,b:2},sr:{e:T([1,Q(1,2)]),a:0,b:4},iv:{e:T([1,-2]),a:1,b:3}};
S.ST=ST;
S.strips=(id,n,rule)=>{const c=ST[id],w=(c.b-c.a)/n;let s=0;const off=rule==='L'?0:rule==='R'?1:.5;for(let i=0;i<n;i++)s+=S.evn(c.e,c.a+(i+off)*w)*w;
  const ex=S.defint(c.e,c.a,c.b);return {est:s,exact:ex,exactN:S.defintN(c.e,c.a,c.b),err:s-S.defintN(c.e,c.a,c.b),w};};
/* ---------- rewrite-then-integrate bank ---------- */
S.RW=[
{tex:'\\dfrac{3}{x^{2}}',e:T([3,-2])},{tex:'\\dfrac{1}{\\sqrt{x}}',e:T([1,Q(-1,2)])},{tex:'\\sqrt{x}',e:T([1,Q(1,2)])},
{tex:'\\dfrac{4}{x^{3}}',e:T([4,-3])},{tex:'\\sqrt[3]{x}',e:T([1,Q(1,3)])},{tex:'x\\sqrt{x}',e:T([1,Q(3,2)])},
{tex:'\\dfrac{6}{\\sqrt{x}}',e:T([6,Q(-1,2)])},{tex:'\\dfrac{2}{3x^{2}}',e:T([Q(2,3),-2])},{tex:'\\dfrac{8}{x^{5}}',e:T([8,-5])},{tex:'5x^{2}',e:T([5,2])}];
S.rwAnswer=it=>S.integ(it.e)[0];
S.rwCheck=(it,k,p)=>{const a=S.rwAnswer(it);return !!(k&&p&&qeq(k,a[0])&&qeq(p,a[1]));};
/* ---------- linear bracket ---------- */
S.LN=[{k:1,a:3,b:1,n:Q(5)},{k:1,a:2,b:-3,n:Q(-2)},{k:6,a:4,b:1,n:Q(-1,2)},{k:1,a:-2,b:5,n:Q(3)},{k:1,a:2,b:5,n:Q(4)},{k:10,a:5,b:2,n:Q(2)},{k:1,a:2,b:1,n:Q(3)},{k:12,a:3,b:-1,n:Q(-3)}];
S.lnOpts=it=>{const np=qadd(it.n,Q(1)),K=Q(it.k),A=Q(it.a);
  const o=[{c:qdiv(K,qmul(A,np)),m:np,ok:true,tag:'correct'},{c:qdiv(K,np),m:np,tag:'forgot to divide by the inner derivative'},
   {c:qdiv(qmul(K,A),np),m:np,tag:'multiplied by the inner derivative instead of dividing'},{c:qdiv(K,qmul(A,np)),m:it.n,tag:'did not raise the power'}];
  return o;};
S.lnVal=(c,m,a,b,x)=>qv(c)*Math.pow(a*x+b,qv(m));
function brk(a,b){const ax=a===1?'x':a===-1?'-x':a+'x';return '('+ax+(b===0?'':(b>0?'+':'-')+Math.abs(b))+')';}
function pw(m){return m.d===1&&m.n===1?'':'^{'+(m.d===1?m.n:(m.n<0?'-':'')+'\\frac{'+Math.abs(m.n)+'}{'+m.d+'}')+'}';}
S.brk=brk;
/* ---------- family ---------- */
S.FM={a:{F:T([1,2],[1,1]),tex:'2x+1'},b:{F:T([1,3],[-3,2]),tex:'3x^2-6x'},c:{F:T([3,2],[-2,1]),tex:'6x-2'}};
S.constFor=(id,x0,y0)=>qsub(Q(y0),S.evq(S.FM[id].F,Q(x0)));
/* ---------- signed area ---------- */
S.SA={a:{e:T([1,2],[-3,1]),roots:[0,3]},b:{e:T([1,3],[-4,1]),roots:[-2,0,2]},c:{e:T([1,2],[-4,0]),roots:[-2,2]}};
S.signed=(id,a,b)=>{const c=S.SA[id];if(a>=b)return null;const br=[a,...c.roots.filter(r=>r>a&&r<b),b];let net=Q(0),tot=Q(0);const pieces=[];
  for(let i=0;i<br.length-1;i++){const v=S.defint(c.e,Q(br[i]),Q(br[i+1]));pieces.push({a:br[i],b:br[i+1],v});net=qadd(net,v);tot=qadd(tot,qabs(v));}
  return {net,total:tot,pieces,roots:c.roots.filter(r=>r>a&&r<b)};};
/* ---------- between ---------- */
S.AB={a:{top:T([2,1]),bot:T([1,2]),a:0,b:2,tt:'2x',bt:'x^2'},b:{top:T([3,0]),bot:T([1,2],[-4,1],[6,0]),a:1,b:3,tt:'3',bt:'x^2-4x+6'},
 c:{top:T([1,Q(1,2)]),bot:T([1,2]),a:0,b:1,tt:'\\sqrt{x}',bt:'x^2'},d:{top:T([8,0],[-1,2]),bot:T([4,0]),a:-2,b:2,tt:'8-x^2',bt:'4'}};
S.between=(id,wrong)=>{const c=S.AB[id];const f=wrong?S.sub(c.bot,c.top):S.sub(c.top,c.bot);const e=S.comb(f);return {e,area:S.defint(e,Q(c.a),Q(c.b)),areaN:S.defintN(e,c.a,c.b)};};
/* ---------- disc volumes ---------- */
S.volEx=(id,l)=>{
  if(id==='a')return {e:S.comb(S.sq(T([1,2]))),a:0,b:l};
  if(id==='b')return {e:S.comb(S.sq(T([1,Q(1,2)]))),a:0,b:l};
  if(id==='c'){const c=Math.min(l,2);return {e:S.comb(S.sub(S.sq(T([8,0],[-1,2])),S.sq(T([4,0])))),a:-c,b:c};}
  return {e:T([1,1]),a:0,b:l};};
S.vol=(id,l)=>{const v=S.volEx(id,l);const vpi=S.defint(v.e,Q(v.a),Q(v.b));
  // independent stack of thin discs / washers
  const N=20000,w=(v.b-v.a)/N;let s=0;
  for(let i=0;i<N;i++){const x=v.a+(i+.5)*w;let r2;
    if(id==='a')r2=Math.pow(x*x,2);else if(id==='b')r2=x;else if(id==='c')r2=Math.pow(8-x*x,2)-16;else r2=x;s+=r2*w;}
  return {vpi,vpiN:qv(vpi),stack:s,limits:[v.a,v.b],e:v.e};};
/* ---------- detective ---------- */
S.DT=[
{q:'\\displaystyle\\int(4x^3-6x)\\,dx',w:'\\(=x^4-3x^2\\)',opts:['Forgot \\(+c\\)','Did not raise the power','Divided by the old power','Differentiated instead'],ok:0,fix:'\\(x^4-3x^2+c\\). An indefinite integral always needs \\(+c\\).'},
{q:'\\displaystyle\\int\\dfrac1{x^3}\\,dx',w:'\\(=\\dfrac{x^{-2}}{2}+c\\)',opts:['Divided by \\(+2\\) instead of \\(-2\\)','Forgot to rewrite as a power','Forgot \\(+c\\)','Raised the power the wrong way'],ok:0,fix:'\\(x^{-3}\\to\\dfrac{x^{-2}}{-2}=-\\dfrac1{2x^2}\\). The new power is \\(-2\\), so divide by \\(-2\\).'},
{q:'\\displaystyle\\int(2x+5)^4\\,dx',w:'\\(=\\dfrac{(2x+5)^5}{5}+c\\)',opts:['Forgot to divide by the inner derivative 2','Did not raise the power','Multiplied by the old power','Forgot \\(+c\\)'],ok:0,fix:'\\(\\dfrac{(2x+5)^5}{5\\times2}+c=\\dfrac{(2x+5)^5}{10}+c\\).'},
{q:'\\displaystyle\\int_1^3 4x\\,dx',w:'\\(=\\bigl[2x^2\\bigr]=2(3)^2=18\\)',opts:['Did not subtract the lower limit','Integrated wrongly','Used the wrong upper limit','Forgot \\(+c\\)'],ok:0,fix:'\\(\\bigl[2x^2\\bigr]_1^3=18-2=16\\). Substitute both limits and subtract.'},
{q:'The area between \\(y=x^2-3x\\) and the \\(x\\)-axis from \\(x=0\\) to \\(x=3\\)',w:'\\(\\displaystyle\\int_0^3(x^2-3x)\\,dx=-\\dfrac92\\), so the area is \\(-\\dfrac92\\)',opts:['An area cannot be negative: give \\(\\dfrac92\\)','Integrated wrongly','Wrong limits','Forgot to double the answer'],ok:0,fix:'The curve is below the axis, so the integral is negative. The area is \\(\\dfrac92\\).'},
{q:'The area between \\(y=x\\) and \\(y=x^2\\)',w:'\\(\\displaystyle\\int_0^1(x^2-x)\\,dx=-\\dfrac16\\)',opts:['Subtracted bottom minus top','Wrong limits','Forgot \\(+c\\)','Did not square'],ok:0,fix:'On \\(0<x<1\\) the line is above the curve, so use \\(x-x^2\\): the area is \\(\\dfrac16\\).'},
{q:'The volume when the region under \\(y=\\sqrt x\\), \\(0\\le x\\le4\\), is rotated about the \\(x\\)-axis',w:'\\(V=\\pi\\displaystyle\\int_0^4\\sqrt x\\,dx=\\dfrac{16\\pi}3\\)',opts:['Did not square \\(y\\)','Forgot \\(\\pi\\)','Used the wrong limits','Rotated about the \\(y\\)-axis'],ok:0,fix:'\\(V=\\pi\\displaystyle\\int_0^4x\\,dx=8\\pi\\), since \\(y^2=x\\).'},
{q:'The volume when the region under \\(y=x^2\\), \\(0\\le x\\le2\\), is rotated about the \\(x\\)-axis',w:'\\(V=\\pi\\left(\\displaystyle\\int_0^2x^2\\,dx\\right)^2=\\dfrac{64\\pi}9\\)',opts:['Squared the integral instead of integrating \\(y^2\\)','Forgot \\(\\pi\\)','Used \\(y\\)-limits','Subtracted the wrong way'],ok:0,fix:'Square the function first: \\(\\pi\\displaystyle\\int_0^2x^4\\,dx=\\dfrac{32\\pi}5\\).'}];

ready(()=>{
/* ---- strips ---- */
if($('st-c')){function strips(){const id=$('st-c').value,rule=$('st-r').value,n=+$('st-n').value;lab('st-no',n);const c=ST[id],r=S.strips(id,n,rule);
  const ys=autoY([x=>S.evn(c.e,x)],c.a,c.b,.1);const pad=(c.b-c.a)*.08;
  plot('st-svg',440,260,c.a-pad<0&&c.a===0?-pad:c.a-pad,c.b+pad,Math.min(ys[0],-0.05*ys[1]),ys[1],[{fn:x=>S.evn(c.e,x),color:'var(--ac)'}],null,{under:(sx,sy)=>{let g='';const off=rule==='L'?0:rule==='R'?1:.5;const w=(c.b-c.a)/n;
    for(let i=0;i<Math.min(n,200);i++){const h=S.evn(c.e,c.a+(i+off)*w);g+=`<rect x="${sx(c.a+i*w)}" y="${Math.min(sy(h),sy(0))}" width="${Math.max(.5,sx(c.a+(i+1)*w)-sx(c.a+i*w))}" height="${Math.abs(sy(0)-sy(h))}" fill="var(--ac2)" opacity=".35" stroke="var(--ac2)" stroke-width=".4"/>`;}return g;}});
  set('st-out',`<p>With \\(${n}\\) strip${n>1?'s':''} of width \\(${sg3(r.w)}\\): estimate \\(=${sg3(r.est)}\\). Exact area \\(=${r.exact?qtex(r.exact):sg3(r.exactN)}\\) (\\(${sg3(r.exactN)}\\)). Error \\(=${r.err>=0?'+':''}${sg3(r.err)}\\).</p>`);}
  ['st-c','st-r','st-n'].forEach(i=>{$(i).addEventListener('input',strips);$(i).addEventListener('change',strips);});strips();}
/* ---- rewrite ---- */
if($('rw-q')){const st={i:0,n:0,ok:0,done:false,order:shuffle(S.RW.map((_,i)=>i))};
  function show(){const it=S.RW[st.order[st.i%S.RW.length]];set('rw-q','Integrate \\(\\displaystyle\\int '+it.tex+'\\,dx\\)');$('rw-k').value='';$('rw-p').value='';$('rw-out').innerHTML='';st.done=false;}
  $('rw-go').addEventListener('click',()=>{if(st.done)return;const it=S.RW[st.order[st.i%S.RW.length]];const k=S.parseFrac($('rw-k').value),p=S.parseFrac($('rw-p').value);
    if(!k||!p){$('rw-out').innerHTML='<p>Enter whole numbers or fractions such as 2/3 in both boxes.</p>';return;}
    st.n++;const a=S.rwAnswer(it);const ok=S.rwCheck(it,k,p);if(ok)st.ok++;st.done=true;
    set('rw-out',`<p>${ok?'Correct.':'Not quite.'} \\(\\displaystyle\\int ${it.tex}\\,dx=\\displaystyle\\int ${ttex(it.e)}\\,dx=${ttex([a])}+c\\).</p>`);lab('rw-score',st.ok+' / '+st.n);});
  $('rw-next').addEventListener('click',()=>{st.i++;show();});show();}
/* ---- linear ---- */
if($('ln2-q')){const st={i:0,n:0,ok:0,done:false,order:shuffle(S.LN.map((_,i)=>i))};
  function show(){const it=S.LN[st.order[st.i%S.LN.length]];const o=shuffle(S.lnOpts(it).map(x=>x));st.o=o;st.done=false;
    set('ln2-q','Integrate \\(\\displaystyle\\int '+(it.k===1?'':it.k)+brk(it.a,it.b)+pw(it.n)+'\\,dx\\)');
    $('ln2-opts').innerHTML=o.map((x,i)=>`<button class="btn g" data-k="${i}" type="button">\\(${x.c.n===1&&x.c.d===1?'':qtex(x.c)}${brk(it.a,it.b)}${pw(x.m)}+c\\)</button>`).join('');MP.tex($('ln2-opts'));$('ln2-out').innerHTML='';
    $('ln2-opts').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{if(st.done)return;st.done=true;st.n++;const x=st.o[+b.dataset.k];if(x.ok)st.ok++;
      set('ln2-out',x.ok?'<p>Correct: divide by the new power and by the inner derivative.</p>':'<p>Not quite: that answer '+x.tag+'. The correct one is \\('+qtex(st.o.find(y=>y.ok).c)+brk(it.a,it.b)+pw(st.o.find(y=>y.ok).m)+'+c\\).</p>');lab('ln2-score',st.ok+' / '+st.n);}));}
  $('ln2-next').addEventListener('click',()=>{st.i++;show();});show();}
/* ---- family ---- */
if($('fm-c')){function fam(){const id=$('fm-c').value,x0=+$('fm-x').value,y0=+$('fm-y').value;lab('fm-xo',x0);lab('fm-yo',y0);const c=S.constFor(id,x0,y0),cv=qv(c),F=S.FM[id].F;
  const f=x=>S.evn(F,x);const cs=[-4,-2,0,2,4].map(k=>({fn:x=>f(x)+k,color:'var(--mut)',w:1,op:.5}));
  plot('fm-svg',440,260,-3,4,-8,12,cs.concat([{fn:x=>f(x)+cv,color:'var(--ac)',w:2.4}]),(sx,sy)=>`<circle cx="${sx(x0)}" cy="${sy(y0)}" r="5" fill="var(--ac2)"/>`);
  set('fm-out',`<p>\\(\\dfrac{dy}{dx}=${S.FM[id].tex}\\) gives \\(y=${ttexD(F)}+c\\). Through \\((${x0},${y0})\\): \\(c=${qtex(c)}\\), so \\(y=${ttexD(F.concat([[c,Q(0)]]))}\\).</p>`);}
  ['fm-c','fm-x','fm-y'].forEach(i=>{$(i).addEventListener('input',fam);$(i).addEventListener('change',fam);});fam();}
/* ---- signed ---- */
if($('sa-c')){function sa(){const id=$('sa-c').value,a=+$('sa-a').value,b=+$('sa-b').value;lab('sa-ao',a);lab('sa-bo',b);const c=S.SA[id],f=x=>S.evn(c.e,x);
  const r=S.signed(id,a,b);if(!r){set('sa-out','<p>Choose a lower limit that is smaller than the upper limit.</p>');$('sa-svg').innerHTML='';return;}
  const ys=autoY([f],-3.2,4.2,.1);
  plot('sa-svg',440,260,-3.2,4.2,ys[0],ys[1],[{fn:f,color:'var(--ac)'}],null,{under:(sx,sy)=>{let g='';r.pieces.forEach(p=>{g+=fillPoly(sx,sy,f,()=>0,p.a,p.b,qv(p.v)>=0?'var(--ac2)':'#d9534f');});return g;}});
  set('sa-out',`<p>Net integral \\(=${qtex(r.net)}\\). Total area \\(=${qtex(r.total)}\\). ${r.roots.length?'Roots inside the range: \\(x='+r.roots.join(',\\ ')+'\\).':'No roots inside the range, so net and total agree in size.'} ${r.pieces.map(p=>'\\(['+p.a+','+p.b+']:'+qtex(p.v)+'\\)').join(', ')}.</p>`);}
  ['sa-c','sa-a','sa-b'].forEach(i=>{$(i).addEventListener('input',sa);$(i).addEventListener('change',sa);});sa();}
/* ---- between ---- */
if($('ab-c')){function ab(){const id=$('ab-c').value,w=$('ab-w').checked,c=S.AB[id],r=S.between(id,w);const ft=x=>S.evn(c.top,x),fb=x=>S.evn(c.bot,x);
  const pad=(c.b-c.a)*.35,x0=c.a-pad,x1=c.b+pad;const ys=autoY([ft,fb],x0,x1,.12);
  plot('ab-svg',440,260,x0,x1,ys[0],ys[1],[{fn:ft,color:'var(--ac)'},{fn:fb,color:'var(--ac2)'}],null,{under:(sx,sy)=>fillPoly(sx,sy,ft,fb,c.a,c.b,'var(--ac)')});
  set('ab-out',`<p>The curves meet at \\(x=${c.a}\\) and \\(x=${c.b}\\). ${w?'Subtracting bottom minus top:':'Top minus bottom:'} \\(\\displaystyle\\int_{${c.a}}^{${c.b}}(${w?c.bt+'-('+c.tt+')':c.tt+'-('+c.bt+')'})\\,dx=\\displaystyle\\int_{${c.a}}^{${c.b}}(${ttexD(r.e)})\\,dx=${r.area?qtex(r.area):sg3(r.areaN)}\\).${w?' A negative answer means you subtracted the wrong way round: an area is positive.':''}</p>`);}
  ['ab-c','ab-w'].forEach(i=>{$(i).addEventListener('input',ab);$(i).addEventListener('change',ab);});ab();}
/* ---- disc volume ---- */
if($('dv-c')){function dv(){const id=$('dv-c').value,l=+$('dv-l').value;lab('dv-lo',l);const r=S.vol(id,l);
  let curves,x0,x1,y0,y1,rot;
  if(id==='a'){curves=[x=>x*x];x0=-0.2;x1=l+.4;rot='x';}else if(id==='b'){curves=[x=>Math.sqrt(x)];x0=-0.2;x1=l+.4;rot='x';}
  else if(id==='c'){curves=[x=>8-x*x,x=>4];x0=-3;x1=3;rot='x';}else{curves=[x=>x*x];x0=-0.2;x1=Math.sqrt(l)+.4;rot='y';}
  let ys;if(rot==='x'){ys=autoY(curves.concat(curves.map(f=>x=>-f(x))),x0,x1,.1);}else{ys=[-0.2,l+.4];}
  const lim=r.limits;
  if(rot==='x'){plot('dv-svg',440,260,x0,x1,ys[0],ys[1],curves.map((f,i)=>({fn:f,color:i?'var(--ac2)':'var(--ac)'})).concat(curves.map(f=>({fn:x=>-f(x),color:'var(--mut)',dash:'4 3',w:1.2}))),null,{under:(sx,sy)=>{const f=curves[0],g=curves[1]||(()=>0);return fillPoly(sx,sy,f,g,lim[0],lim[1],'var(--ac)')+fillPoly(sx,sy,x=>-g(x),x=>-f(x),lim[0],lim[1],'var(--ac2)').replace('opacity=".35"','opacity=".18"');}});}
  else{const h=l,xm=Math.sqrt(l);const sx0=-xm-.4,sx1=xm+.4;
    plot('dv-svg',440,260,sx0,sx1,ys[0],ys[1],[{fn:x=>x*x,color:'var(--ac)'},{fn:x=>x*x,color:'var(--mut)',dash:'4 3',w:1.2}],null,{under:(sx,sy)=>{let g='';for(let i=0;i<=80;i++){}
      const up=[],dn=[];for(let i=0;i<=80;i++){const x=xm*i/80;up.push(sx(x).toFixed(1)+','+sy(x*x).toFixed(1));}const mir=up.map(p=>{const [px,py]=p.split(',');return (2*sx(0)-(+px)).toFixed(1)+','+py;});
      g+=`<polygon points="${sx(0)},${sy(h)} ${up.join(' ')} " fill="var(--ac)" opacity=".35"/><polygon points="${sx(0)},${sy(h)} ${mir.join(' ')}" fill="var(--ac2)" opacity=".2"/>`;return g;}});}
  const desc={a:'y=x^2',b:'y=\\sqrt{x}',c:'y=8-x^2\\text{ and }y=4',d:'y=x^2'}[id];
  const form=rot==='x'?(id==='c'?`\\pi\\int_{${lim[0]}}^{${lim[1]}}\\bigl[(8-x^2)^2-4^2\\bigr]dx`:`\\pi\\int_{${lim[0]}}^{${lim[1]}}y^2\\,dx`):`\\pi\\int_{0}^{${l}}x^2\\,dy=\\pi\\int_0^{${l}}y\\,dy`;
  set('dv-out',`<p>Region: \\(${desc}\\)${id==='c'?', \\(-'+lim[1]+'\\le x\\le '+lim[1]+'\\) (limit capped at 2, where the curves meet)':''}, rotated about the \\(${rot}\\)-axis. \\(V=${form}=${r.vpi?qtex(r.vpi):sg3(r.vpiN)}\\pi\\approx${sg3(r.vpiN*Math.PI)}\\). Check with 20 000 thin discs: \\(${sg3(r.stack)}\\pi\\).</p>`);}
  ['dv-c','dv-l'].forEach(i=>{$(i).addEventListener('input',dv);$(i).addEventListener('change',dv);});dv();}
/* ---- detective ---- */
if($('dt-case')){const st={i:0,n:0,ok:0,done:false,order:shuffle(S.DT.map((_,i)=>i))};
  function show(){const c=S.DT[st.order[st.i%S.DT.length]];st.done=false;const idx=shuffle(c.opts.map((_,i)=>i));st.idx=idx;
    set('dt-case','<p>'+(c.q.startsWith('\\')?'Integrate \\('+c.q+'\\)':c.q)+'</p><p>Working: '+c.w+'</p>');
    $('dt-opts').innerHTML=idx.map(k=>`<button class="btn g" data-k="${k}" type="button">${c.opts[k]}</button>`).join('');MP.tex($('dt-opts'));$('dt-out').innerHTML='';
    $('dt-opts').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{if(st.done)return;st.done=true;st.n++;const ok=+b.dataset.k===c.ok;if(ok)st.ok++;
      set('dt-out','<p>'+(ok?'Yes, that is the slip.':'Not that one: the slip was "'+c.opts[c.ok]+'".')+' Corrected: '+c.fix+'</p>');lab('dt-score',st.ok+' / '+st.n);}));}
  $('dt-next').addEventListener('click',()=>{st.i++;show();});show();}
});
})();
