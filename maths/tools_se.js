/* Chapter 6 (Series) interactive tools. Uses window.MP (tex) from chapter.js.
   Exact arithmetic with small rationals; window.MPS exposes the pure functions so tests can compare them
   with independent calculations. */
(function(){
const $=id=>document.getElementById(id);
const MP=window.MP||{tex:()=>{}};
function ready(fn){if(document.readyState!=='loading')fn();else window.addEventListener('DOMContentLoaded',fn);}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function Q(n,d){if(d===undefined)d=1;if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;return {n:n/g,d:d/g};}
const add=(x,y)=>Q(x.n*y.d+y.n*x.d,x.d*y.d),sub=(x,y)=>Q(x.n*y.d-y.n*x.d,x.d*y.d),mul=(x,y)=>Q(x.n*y.n,x.d*y.d),div=(x,y)=>Q(x.n*y.d,x.d*y.n);
const val=q=>q.n/q.d;
const qpow=(q,k)=>{let r=Q(1);for(let i=0;i<k;i++)r=mul(r,q);return r;};
const eq=(x,y)=>x.n===y.n&&x.d===y.d;
function tf(q){return q.d===1?String(q.n):(q.n<0?'-':'')+'\\dfrac{'+Math.abs(q.n)+'}{'+q.d+'}';}
function parseQ(s){s=String(s).trim().replace(/−/g,'-');let m=s.match(/^(-?\d+)\s*\/\s*(-?\d+)$/);if(m&&+m[2]!==0)return Q(+m[1],+m[2]);
  m=s.match(/^(-?)(\d*)\.?(\d*)$/);if(m&&(m[2]||m[3])){const f=m[3]||'';const num=parseInt((m[2]||'0')+f,10)*(m[1]?-1:1);return Q(num,Math.pow(10,f.length));}return null;}
const sg3=v=>String(Number(v.toPrecision(3)));
const rnd=n=>Math.floor(Math.random()*n);
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function set(id,html){const e=$(id);if(!e)return;e.innerHTML=html;MP.tex(e);}
function lab(id,id2,v){const e=$(id2);if(e)e.textContent=v;}
const S={};window.MPS=S;
/* ---------- pure maths ---------- */
function C(n,r){if(r<0||r>n)return 0;r=Math.min(r,n-r);let x=1;for(let i=1;i<=r;i++)x=x*(n-r+i)/i;return Math.round(x);}
S.C=C;
S.term=(a,b,n,r)=>C(n,r)*Math.pow(a,n-r)*Math.pow(b,r);
S.expansion=(a,b,n)=>Array.from({length:n+1},(_,r)=>S.term(a,b,n,r));
S.indep=(p,c,n)=>{ // (x^p + c/x)^n : power of x is p(n-r)-r ; zero when r=pn/(p+1)
  const num=p*n;if(num%(p+1)!==0)return null;const r=num/(p+1);return {r,v:C(n,r)*Math.pow(c,r)};};
S.apU=(a,d,n)=>a+(n-1)*d;S.apS=(a,d,n)=>n*(2*a+(n-1)*d)/2;
S.gpU=(a,r,n)=>a*Math.pow(r,n-1);S.gpS=(a,r,n)=>r===1?a*n:a*(1-Math.pow(r,n))/(1-r);
S.leastN=(f,T,cap)=>{for(let n=1;n<=(cap||5000);n++)if(f(n)>T)return n;return null;};
S.gap=(a,r,e)=>{if(Math.abs(r)>=1)return null;const lim=a/(1-r);for(let n=1;n<5000;n++)if(Math.abs(lim-S.gpS(a,r,n))<e)return n;return null;};
S.recur=(pre,blk)=>{ // 0.pre(blk)... exactly
  const P=pre.length,K=blk.length;const Np=pre?parseInt(pre,10):0,Nall=parseInt(pre+blk,10);return Q(Nall-Np,Math.pow(10,P)*(Math.pow(10,K)-1));};
S.digits=(q,k)=>{let n=q.n%q.d,out='';for(let i=0;i<k;i++){n*=10;out+=Math.floor(n/q.d);n%=q.d;}return out;};
S.kind=ts=>{const q=ts.map(x=>typeof x==='object'?x:Q(x));const ds=[],rs=[];for(let i=0;i<q.length-1;i++){ds.push(sub(q[i+1],q[i]));if(q[i].n!==0)rs.push(div(q[i+1],q[i]));else rs.push(null);}
  const ap=ds.every(x=>eq(x,ds[0]));const gp=rs.every(x=>x&&eq(x,rs[0]))&&rs.length>0;return {ap,gp,ds,rs};};

/* ---------- drawing ---------- */
function bars(svgId,vals,opts){const W=440,H=opts.h||170,pad=26;const mx=Math.max(1,...vals.map(Math.abs));const n=vals.length;const bw=Math.min(28,(W-2*pad)/n-4);
  const zero=vals.some(v=>v<0)?H/2:H-24;const sc=(zero-14)/mx;let s=`<line x1="${pad-6}" y1="${zero}" x2="${W-8}" y2="${zero}" stroke="var(--line)"/>`;
  vals.forEach((v,i)=>{const x=pad+i*((W-2*pad)/n)+2;const h=Math.abs(v)*sc;const y=v>=0?zero-h:zero;
    s+=`<rect x="${x}" y="${y}" width="${bw}" height="${Math.max(h,1)}" fill="${opts.fill||'var(--ac)'}" opacity=".85" rx="2"/>`;
    if(n<=14)s+=`<text x="${x+bw/2}" y="${v>=0?y-3:y+h+10}" text-anchor="middle" style="font-size:9px" fill="var(--mut)">${Number(v.toPrecision(3))}</text>`;});
  $(svgId).innerHTML=s;}
function runTotal(svgId,a,r,N,lim){const W=440,H=190,L=34,R=10,T=14,B=22;const ps=[];let s=0;for(let n=1;n<=N;n++){s+=a*Math.pow(r,n-1);ps.push(s);}
  let lo=Math.min(0,...ps),hi=Math.max(0,...ps);if(lim!==null){lo=Math.min(lo,lim);hi=Math.max(hi,lim);}
  if(hi-lo<1e-9)hi=lo+1;const sx=i=>L+i*(W-L-R)/(N-1),sy=v=>T+(hi-v)*(H-T-B)/(hi-lo);
  const cl=v=>Math.max(-1e6,Math.min(1e6,v));
  let g=`<line x1="${L}" y1="${sy(0)}" x2="${W-R}" y2="${sy(0)}" stroke="var(--line)"/>`;
  if(lim!==null)g+=`<line x1="${L}" y1="${sy(lim)}" x2="${W-R}" y2="${sy(lim)}" stroke="var(--ok,#2a9d6a)" stroke-dasharray="5 4"/><text x="${W-R}" y="${sy(lim)-4}" text-anchor="end" style="font-size:10px" fill="var(--mut)">S∞ = ${Number(lim.toPrecision(4))}</text>`;
  g+=`<polyline fill="none" stroke="var(--ac)" stroke-width="2" points="${ps.map((v,i)=>sx(i).toFixed(1)+','+sy(cl(v)).toFixed(1)).join(' ')}"/>`;
  ps.forEach((v,i)=>{g+=`<circle cx="${sx(i).toFixed(1)}" cy="${sy(cl(v)).toFixed(1)}" r="2.3" fill="var(--ac)"/>`;});
  g+=`<text x="${L}" y="${H-6}" style="font-size:10px" fill="var(--mut)">n = 1</text><text x="${W-R}" y="${H-6}" text-anchor="end" style="font-size:10px" fill="var(--mut)">n = ${N}</text>`;
  $(svgId).innerHTML=g;return ps;}

ready(()=>{
/* ---- pascal ---- */
function pascal(){const n=+$('pa-n').value;const rs=$('pa-r');rs.max=n;if(+rs.value>n)rs.value=n;const r=+rs.value;lab('pa-n','pa-no',n);lab('pa-r','pa-ro',r);
  const row=Array.from({length:n+1},(_,i)=>C(n,i));const W=440,cw=Math.min(40,(W-10)/(n+1));let g='';
  row.forEach((v,i)=>{const x=W/2+(i-n/2)*cw;g+=`<rect x="${x-cw/2+2}" y="40" width="${cw-4}" height="34" rx="6" fill="${i===r?'var(--ac)':'none'}" stroke="var(--line)"/><text x="${x}" y="62" text-anchor="middle" style="font-size:${n>8?11:13}px" fill="${i===r?'var(--bg)':'var(--fg)'}">${v}</text><text x="${x}" y="92" text-anchor="middle" style="font-size:10px" fill="var(--mut)">r=${i}</text>`;});
  $('pa-svg').innerHTML=g;
  const f=k=>{let p=1;for(let i=2;i<=k;i++)p*=i;return p;};
  set('pa-out',`<p>\\(\\dbinom{${n}}{${r}}=\\dfrac{${n}!}{${r}!\\,${n-r}!}=${C(n,r)}\\). Symmetry: \\(\\dbinom{${n}}{${n-r}}=${C(n,n-r)}\\). Row sum \\(=${row.reduce((x,y)=>x+y,0)}=2^{${n}}\\).</p><p>Pascal check: ${n>=1&&r>=1&&r<n?`\\(${C(n-1,r-1)}+${C(n-1,r)}=${C(n,r)}\\)`:'an end entry is always 1'}.</p>`);}
['pa-n','pa-r'].forEach(i=>$(i).addEventListener('input',pascal));pascal();

/* ---- expand ---- */
function expand(){const a=+$('bx-a').value,b=+$('bx-b').value,n=+$('bx-n').value;lab('bx-a','bx-ao',a);lab('bx-b','bx-bo',b);lab('bx-n','bx-no',n);
  const co=S.expansion(a,b,n);
  const t=(c,r)=>{if(c===0)return '';const ab=Math.abs(c);const xs=r===0?'':(r===1?'x':'x^{'+r+'}');const num=(ab===1&&r>0)?'':String(ab);return (c<0?'-':'+')+num+xs;};
  let ex=co.map((c,r)=>t(c,r)).join('');if(ex[0]==='+')ex=ex.slice(1);
  const bt=Math.abs(b)===1?(b<0?'-x':'x'):b+'x';const rows=co.map((c,r)=>`\\dbinom{${n}}{${r}}\\,(${a})^{${n-r}}(${bt})^{${r}}=${(c===1&&r>0)?'':(c===-1&&r>0)?'-':c}${r?'x'+(r>1?'^{'+r+'}':''):''}`);
  set('bx-out',`<p>\\((${a}${b<0?'-':'+'}${Math.abs(b)===1?'':Math.abs(b)}x)^{${n}}=${ex||'0'}\\)</p><p class="sub">Term by term:</p><div style="overflow-x:auto">\\[\\begin{aligned}${rows.map(r=>r.replace('=','&=')).join('\\\\')}\\end{aligned}\\]</div>`);}
['bx-a','bx-b','bx-n'].forEach(i=>$(i).addEventListener('input',expand));expand();

/* ---- coeff ---- */
function coeff(){const m=$('co-m').value;const A=+$('co-a').value,B=+$('co-b').value,n=+$('co-n').value;const rs=$('co-r');rs.max=n;if(+rs.value>n)rs.value=n;const r=+rs.value;
  lab('co-a','co-ao',A);lab('co-b','co-bo',B);lab('co-n','co-no',n);lab('co-r','co-ro',r);
  if(m==='p'){const v=S.term(A,B,n,r);set('co-out',`<p>\\((${A}${B<0?'':'+'}${B}x)^{${n}}\\): the term in \\(x^{${r}}\\) is \\(\\dbinom{${n}}{${r}}(${A})^{${n-r}}(${B}x)^{${r}}\\).</p><p>Coefficient \\(=${C(n,r)}\\times${Math.pow(A,n-r)}\\times${Math.pow(B,r)}=${v}\\).</p>`);}
  else{if(B===0){set('co-out','<p>Choose c not equal to 0.</p>');return;}const o=S.indep(A,B,n);
    if(!o)set('co-out',`<p>General term: \\(\\dbinom{${n}}{r}\\,x^{${A}(${n}-r)-r}\\). The power of \\(x\\) is zero when \\(r=\\dfrac{${A*n}}{${A+1}}\\), which is not a whole number. There is no term independent of \\(x\\).</p>`);
    else set('co-out',`<p>General term: \\(\\dbinom{${n}}{r}(x^{${A}})^{${n}-r}\\left(\\dfrac{${B}}{x}\\right)^r\\), with power of \\(x\\) equal to \\(${A*n}-${A+1}r\\). That is zero when \\(r=${o.r}\\).</p><p>Term \\(=\\dbinom{${n}}{${o.r}}(${B})^{${o.r}}=${C(n,o.r)}\\times${Math.pow(B,o.r)}=${o.v}\\).</p>`);}}
['co-m','co-a','co-b','co-n','co-r'].forEach(i=>$(i).addEventListener('input',coeff));$('co-m').addEventListener('change',coeff);coeff();

/* ---- recog ---- */
function recog(){const q=[1,2,3,4].map(i=>parseQ($('rc-'+i).value));if(q.some(x=>!x)){set('rc-out','<p>Enter four numbers (whole, decimal or like 1/2).</p>');return;}
  const k=S.kind(q);const fm=x=>x?'\\('+tf(x)+'\\)':'undefined';
  const nonzero=q.every(x=>x.n!==0);
  set('rc-out',`<p>Differences: ${k.ds.map(fm).join(', ')}. Ratios: ${k.rs.map(fm).join(', ')}.</p><p><b>${k.ap&&k.gp?'Both an AP and a GP (constant sequence).':k.ap?'Arithmetic progression, \\(d='+tf(k.ds[0])+'\\).':k.gp?'Geometric progression, \\(r='+tf(k.rs[0])+'\\).':'Neither an AP nor a GP.'}</b></p>${k.gp&&!k.ap?`<p>${Math.abs(val(k.rs[0]))<1?'\\(|r|&lt;1\\): the series has a sum to infinity \\(\\dfrac{a}{1-r}='+tf(div(q[0],sub(Q(1),k.rs[0])))+'\\).':'\\(|r|\\ge1\\): no sum to infinity.'}</p>`:''}${nonzero?'':'<p>A zero term makes a ratio undefined, so it cannot be a GP unless every term is zero.</p>'}`);}
[1,2,3,4].forEach(i=>$('rc-'+i).addEventListener('input',recog));recog();

/* ---- apsum ---- */
function apsum(){const a=+$('ap-a').value,d=+$('ap-d').value,n=+$('ap-n').value;lab('ap-a','ap-ao',a);lab('ap-d','ap-do',d);lab('ap-n','ap-no',n);
  const ts=Array.from({length:n},(_,i)=>a+i*d);bars('ap-svg',ts,{});
  const l=ts[n-1],s1=n/2*(2*a+(n-1)*d),s2=n/2*(a+l),s3=ts.reduce((x,y)=>x+y,0);
  set('ap-out',`<p>\\(u_{${n}}=${a}+${n-1}\\times${d<0?'('+d+')':d}=${l}\\)</p><p>\\(S_{${n}}=\\dfrac{${n}}{2}\\bigl(2\\times${a}+${n-1}\\times${d<0?'('+d+')':d}\\bigr)=${s1}\\) and \\(\\dfrac{${n}}{2}(${a}+${l})=${s2}\\). Adding term by term: \\(${s3}\\).</p><p class="sub">Pairs: first + last \\(=${a+l}\\); every pair (second + second-last, ...) is the same.</p>`);}
['ap-a','ap-d','ap-n'].forEach(i=>$(i).addEventListener('input',apsum));apsum();

/* ---- gpsum ---- */
function gpsum(){const a=+$('gp-a').value,r=+$('gp-r').value,n=+$('gp-n').value;lab('gp-a','gp-ao',a);lab('gp-r','gp-ro',r);lab('gp-n','gp-no',n);
  const ts=Array.from({length:n},(_,i)=>a*Math.pow(r,i));const sum=ts.reduce((x,y)=>x+y,0);const u=S.gpU(a,r,n);const f=S.gpS(a,r,n);
  const rt=r<0?'('+r+')':r;
  let h=`<p>\\(u_{${n}}=${a}\\times${rt}^{${n-1}}=${Number(u.toPrecision(6))}\\)</p>`;
  if(r===1)h+=`<p>\\(r=1\\): every term is ${a}, so \\(S_{${n}}=${a}\\times${n}=${a*n}\\). The formula \\(\\dfrac{a(1-r^n)}{1-r}\\) would divide by 0.</p>`;
  else h+=`<p>\\(S_{${n}}=\\dfrac{${a}(1-${rt}^{${n}})}{1-${rt}}=${Number(f.toPrecision(8))}\\). Adding term by term: \\(${Number(sum.toPrecision(8))}\\).</p>`;
  h+=Math.abs(r)<1?`<p>\\(|r|&lt;1\\): \\(S_\\infty=\\dfrac{${a}}{1-${rt}}=${Number((a/(1-r)).toPrecision(6))}\\); the gap \\(S_\\infty-S_{${n}}=${Number((a/(1-r)-f).toPrecision(3))}\\).</p>`:`<p>\\(|r|\\ge1\\): no sum to infinity.</p>`;
  set('gp-out',h);}
['gp-a','gp-r','gp-n'].forEach(i=>$(i).addEventListener('input',gpsum));gpsum();

/* ---- thresh ---- */
function thresh(){const t=$('th-t').value,a=+$('th-a').value;const dv=$('th-d');const d=+dv.value;const T=+$('th-s').value;lab('th-a','th-ao',a);lab('th-d','th-do',d);lab('th-s','th-so',T);
  const f=t==='ap'?(n=>S.apS(a,d,n)):(n=>S.gpS(a,d,n));const nn=S.leastN(f,T,3000);
  if(t==='gp'&&Math.abs(d-1)<1e-9&&false){}
  if(nn===null){set('th-out',`<p>\\(S_n\\) never exceeds ${T} for these values${t==='gp'&&d<1?' (the sum to infinity is '+sg3(a/(1-d))+', which is at most the target)':''}.</p>`);return;}
  const fm=v=>Number(v.toPrecision(7));
  set('th-out',`<p>\\(S_{${nn-1}}=${nn>1?fm(f(nn-1)):0}\\) is not above ${T}, and \\(S_{${nn}}=${fm(f(nn))}\\) is. So the least \\(n\\) is <b>${nn}</b>.</p>`);}
['th-t','th-a','th-d','th-s'].forEach(i=>{$(i).addEventListener('input',thresh);$(i).addEventListener('change',thresh);});thresh();

/* ---- converge ---- */
function converge(){const a=+$('cv-a').value,r=+$('cv-r').value;const e=+$('cv-e').value;lab('cv-a','cv-ao',a);lab('cv-r','cv-ro',Number(r.toFixed(2)));
  const conv=Math.abs(r)<1-1e-9;const lim=conv?a/(1-r):null;runTotal('cv-svg',a,r,30,lim);
  if(conv){const n=S.gap(a,r,e);set('cv-out',`<p>\\(|r|&lt;1\\), so \\(S_\\infty=\\dfrac{${a}}{1-${r<0?'('+Number(r.toFixed(2))+')':Number(r.toFixed(2))}}=${Number(lim.toPrecision(6))}\\).</p><p>The running total is within ${e} of \\(S_\\infty\\) from \\(n=${n}\\) onward (gap \\(=\\dfrac{ar^n}{1-r}\\)).</p>`);}
  else set('cv-out',`<p>\\(|r|\\ge1\\): the running total does not settle, so there is no sum to infinity.${Math.abs(r)<1e-9?'':''}</p>`);}
['cv-a','cv-r','cv-e'].forEach(i=>{$(i).addEventListener('input',converge);$(i).addEventListener('change',converge);});converge();

/* ---- recur ---- */
function recur(){const pre=$('rd-p').value.trim(),blk=$('rd-b').value.trim();
  if(!/^\d{0,4}$/.test(pre)||!/^\d{1,4}$/.test(blk)||/^0*$/.test(blk)&&false){set('rd-out','<p>Use digits only. The repeating part cannot be empty.</p>');return;}
  const q=S.recur(pre,blk);const P=pre.length,K=blk.length;const dg=S.digits(q,P+3*K);
  const gpA=Q(parseInt(blk,10),Math.pow(10,P+K));const ratio=Q(1,Math.pow(10,K));
  set('rd-out',`<p>\\(0.${pre}\\overline{${blk}}\\): repeating part is a GP with \\(a=\\dfrac{${parseInt(blk,10)}}{${Math.pow(10,P+K)}}\\) and \\(r=\\dfrac1{${Math.pow(10,K)}}\\).</p><p>Sum \\(=\\dfrac{a}{1-r}=${tf(div(gpA,sub(Q(1),ratio)))}\\)${P?`, plus the start \\(0.${pre}=${tf(Q(parseInt(pre,10),Math.pow(10,P)))}\\)`:''}.</p><p><b>Fraction: \\(${tf(q)}\\)</b>. Check by long division: \\(${dg.slice(0,P)}${P?'\\,':''}${dg.slice(P)}\\ldots\\) matches \\(0.${pre}${blk}${blk}${blk}\\ldots\\).</p>`);}
['rd-p','rd-b'].forEach(i=>$(i).addEventListener('input',recur));recur();

/* ---- detective ---- */
const DT=[
 {q:'Coefficient of \\(x^2\\) in \\((2+3x)^3\\). Solution: \\(\\dbinom32\\times2\\times3=18\\).',opts:['Left out the power of 3','Used the wrong binomial coefficient','Powers of 2 and 3 swapped','No mistake'],ok:0,fix:'The whole term \\(3x\\) is squared: \\(\\dbinom32\\times2^1\\times3^2=3\\times2\\times9=54\\).'},
 {q:'Coefficient of \\(x^3\\) in \\((1-2x)^4\\). Solution: \\(\\dbinom43\\times2^3=32\\).',opts:['Wrong binomial coefficient','Lost the minus sign of \\(-2\\)','Used 3 terms instead of 4','No mistake'],ok:1,fix:'\\(\\dbinom43(-2)^3=4\\times(-8)=-32\\). An odd power of a negative is negative.'},
 {q:'The 20th term of \\(5,8,11,\\dots\\). Solution: \\(5+20\\times3=65\\).',opts:['Used \\(n\\) instead of \\(n-1\\)','Wrong first term','Wrong common difference','No mistake'],ok:0,fix:'\\(u_{20}=5+19\\times3=62\\).'},
 {q:'Sum of the first 50 terms of \\(3,5,7,\\dots\\). Solution: \\(S_{50}=25(2\\times3+50\\times2)=2650\\).',opts:['Used \\(n\\) instead of \\(n-1\\) inside the bracket','Forgot to halve','Wrong common difference','No mistake'],ok:0,fix:'\\(S_{50}=25(2\\times3+49\\times2)=2600\\).'},
 {q:'First 8 terms of \\(2,6,18,\\dots\\). Solution: \\(S_8=\\dfrac{2(3^8-1)}{3}=4373.3\\).',opts:['Divided by \\(r\\) instead of \\(r-1\\)','Used the wrong ratio','Used 9 terms','No mistake'],ok:0,fix:'The denominator is \\(r-1=2\\): \\(S_8=\\dfrac{2(6561-1)}{2}=6560\\).'},
 {q:'Sum to infinity of \\(3+6+12+\\cdots\\). Solution: \\(\\dfrac{3}{1-2}=-3\\).',opts:['Arithmetic slip in \\(1-r\\)','Forgot to check \\(|r|&lt;1\\)','Wrong first term','No mistake'],ok:1,fix:'\\(r=2\\), and \\(|r|\\ge1\\): the series diverges, there is no sum to infinity.'},
 {q:'Write \\(0.454545\\ldots\\) as a fraction. Solution: \\(\\dfrac{45}{100}=\\dfrac9{20}\\).',opts:['Treated it as a terminating decimal','Cancelled wrongly','Wrong repeating block','No mistake'],ok:0,fix:'It is a GP: \\(\\dfrac{0.45}{1-0.01}=\\dfrac{45}{99}=\\dfrac5{11}\\).'},
 {q:'An AP has \\(u_3=5\\), \\(u_7=21\\). Solution: \\(4d=16\\), so \\(d=4\\), and \\(a=5-2\\times4=-3\\). Then \\(u_{10}=-3+10\\times4=37\\).',opts:['Used \\(n\\) instead of \\(n-1\\) for \\(u_{10}\\)','Wrong \\(d\\)','Wrong \\(a\\)','No mistake'],ok:0,fix:'\\(u_{10}=-3+9\\times4=33\\).'}
];
S.DT=DT;
const dt={i:-1,done:false,score:0,tries:0,order:[]};S.dt=dt;
function dtNew(){if(!dt.order.length)dt.order=shuffle(DT.map((_,i)=>i));dt.i=dt.order.pop();dt.done=false;const c=DT[dt.i];
  const idx=shuffle([0,1,2,3]);dt.idx=idx;
  set('dt-case',`<p>${c.q}</p>`);
  $('dt-opts').innerHTML=idx.map((k,j)=>`<button class="btn g" data-k="${k}" type="button">${c.opts[k]}</button>`).join('');MP.tex($('dt-opts'));
  $('dt-out').innerHTML='';
  $('dt-opts').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{if(dt.done)return;const k=+b.dataset.k;dt.tries++;
    if(k===c.ok){dt.done=true;dt.score++;set('dt-out',`<p><b>Yes.</b> ${c.fix}</p>`);}else set('dt-out','<p>Not that one. Look again, or try another option.</p>');
    lab('dt-score','dt-score',dt.score+' right out of '+dt.tries+' tries');}));}
$('dt-next').addEventListener('click',dtNew);dtNew();
});
})();
