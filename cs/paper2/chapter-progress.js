(function(){
'use strict';
const body=document.body,section=body.dataset.p2Section,total=Number(body.dataset.objectiveCount)||0,tools=Number(body.dataset.toolCount)||0;
if(!section)return;
const outcomes=(window.STUDYHUB_P2_OUTCOMES||{})[section]||[];
const read=()=>{try{return JSON.parse(localStorage.getItem('cs-sec')||'{}')}catch(e){return {}}};
const used=()=>{try{return JSON.parse(localStorage.getItem('cs-sim')||'{}')}catch(e){return {}}};
const lo=()=>{try{return JSON.parse(localStorage.getItem('cs-lo')||'{}')}catch(e){return {}}};
const bookmarks=()=>{try{const v=JSON.parse(localStorage.getItem('cs-bm')||'[]');return Array.isArray(v)?v:[]}catch(e){return []}};
const el=id=>document.getElementById(id);
function renderOutcomes(){
 const root=el('p2-section-outcomes');if(!root||!outcomes.length)return;
 const states=lo(),values=Array.isArray(states[section])?states[section]:[];
 root.textContent='';
 const panel=document.createElement('section');panel.className='panel p2-outcome-panel';panel.style.cssText='padding:1rem;margin:1rem 0';
 const heading=document.createElement('div');heading.className='row';heading.style.cssText='justify-content:space-between;align-items:center;gap:.75rem';
 const title=document.createElement('b');title.textContent='Section learning outcomes';heading.appendChild(title);
 const count=document.createElement('span');count.className='tag';count.id='p2-outcome-count';heading.appendChild(count);panel.appendChild(heading);
 const hint=document.createElement('p');hint.className='sub';hint.textContent='Tick an outcome when you can explain or apply it independently. These checkboxes update the same progress used by the Paper 2 dashboard.';panel.appendChild(hint);
 const list=document.createElement('div');list.className='p2-outcome-list';list.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:.5rem';
 outcomes.forEach((text,index)=>{
  const label=document.createElement('label');label.style.cssText='display:flex;align-items:flex-start;gap:.65rem;padding:.7rem .8rem;border:1px solid var(--line,#365);border-radius:10px;background:var(--panel2,rgba(255,255,255,.025));cursor:pointer;line-height:1.45';
  const input=document.createElement('input');input.type='checkbox';input.checked=values[index]==='done';input.setAttribute('aria-label','Completed: '+text);input.style.cssText='margin-top:.2rem;flex:0 0 auto;width:1rem;height:1rem;accent-color:var(--ac,#4ade80)';
  input.addEventListener('change',()=>{
   const current=lo(),next=Array.isArray(current[section])?current[section].slice():[];
   while(next.length<outcomes.length)next.push('none');
   next[index]=input.checked?'done':'none';current[section]=next;
   localStorage.setItem('cs-lo',JSON.stringify(current));
   window.dispatchEvent(new Event('cs-status'));paint();
  });
  const textNode=document.createElement('span');textNode.textContent=(index+1)+'. '+text;
  label.appendChild(input);label.appendChild(textNode);list.appendChild(label);
 });
 panel.appendChild(list);root.appendChild(panel);
 const completed=values.filter(x=>x==='done').length;
 count.textContent=completed+' / '+outcomes.length+' completed';
}
function paint(){
 const r=read(),u=used(),l=lo(),done=Array.isArray(l[section])?l[section].filter(x=>x==='done').length:0,opened=Array.isArray(r[section])&&r[section].includes('overview'),usedCount=Array.isArray(u[section])?u[section].length:0;
 const pct=total?Math.round(done/total*100):0;
 const bar=el('p2-chapter-bar');if(bar)bar.style.width=pct+'%';
 const summary=el('p2-chapter-summary');if(summary)summary.textContent=done+' / '+total+' learning outcomes completed · '+(opened?'Section opened and marked read':'Not yet marked as read')+' · '+usedCount+' / '+tools+' interactive tools used';
 const btn=el('p2-chapter-mark');if(btn){btn.textContent=opened?'✓ Section marked as read':'Mark this section as read';btn.setAttribute('aria-pressed',String(opened));}
 const bm=el('p2-chapter-bookmark');if(bm){const saved=bookmarks().some(x=>x&&x.id===section+'-overview');bm.textContent=saved?'★ Bookmarked':'☆ Bookmark this section';bm.setAttribute('aria-pressed',String(saved));}
 const count=el('p2-outcome-count');if(count){const doneCount=Array.isArray(l[section])?l[section].filter(x=>x==='done').length:0;count.textContent=doneCount+' / '+outcomes.length+' completed';}
}
const btn=el('p2-chapter-mark');
if(btn)btn.addEventListener('click',()=>{const o=read();o[section]=Array.isArray(o[section])?o[section]:[];if(!o[section].includes('overview'))o[section].push('overview');localStorage.setItem('cs-sec',JSON.stringify(o));paint();});
const bookmark=el('p2-chapter-bookmark');
if(bookmark)bookmark.addEventListener('click',()=>{let list=[];try{list=JSON.parse(localStorage.getItem('cs-bm')||'[]');}catch(e){}list=Array.isArray(list)?list:[];const id=section+'-overview',i=list.findIndex(x=>x&&x.id===id);if(i>=0)list.splice(i,1);else list.push({id,label:'Paper 2 · Section '+section.slice(-2)+' · '+(body.dataset.sectionTitle||''),at:Date.now()});localStorage.setItem('cs-bm',JSON.stringify(list));paint();window.dispatchEvent(new Event('p2-bookmark-change'));});
window.addEventListener('storage',()=>{paint();renderOutcomes();});
window.addEventListener('cs-status',()=>{paint();renderOutcomes();});
window.addEventListener('p2-tool-used',paint);
renderOutcomes();paint();
})();
