const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const source = fs.readFileSync('past-papers/catalogue.js', 'utf8');
const window = {};
const document = { addEventListener() {} };
vm.runInNewContext(source, { window, document });
const html = fs.readFileSync('past-papers/index.html', 'utf8');
const htmlScriptHasCacheBust = () => /catalogue\.js\?v=/.test(html);
const papers = window.StudyHubPaperCatalogue;
const subjects = window.StudyHubPaperSubjects;
assert.ok(Array.isArray(papers), 'catalogue is exposed for the finder');
assert.ok(papers.length > 100, 'expanded multi-year subject catalogue is indexed');
const keys = new Set();
for (const paper of papers) {
  assert.ok(['maths', 'physics', 'cs'].includes(paper.subject), 'known subject');
  assert.ok(['9709','9702','9618','9608'].includes(paper.code), 'correct syllabus code');
  if (paper.subject === 'cs' && Number(paper.year) < 21) assert.equal(paper.code, '9608', 'pre-2021 Computer Science uses legacy code');
  if (paper.subject === 'cs' && Number(paper.year) >= 21) assert.equal(paper.code, '9618', '2021 onward Computer Science uses current code');
  assert.match(paper.year, /^\d{2}$/, 'two-digit year');
  assert.ok(['16','17','18','19','20','21','22','23','24','25','26'].includes(paper.year), 'indexed years are in the expanded multi-year set');
  assert.ok(['s','w','m'].includes(paper.session), 'indexed session is a listed exam series');
  assert.match(paper.component, /^\d{2}$/, 'two-digit component');
  const dynamicLegacyPaper = paper.code === '9608' && paper.year === '20' && paper.session === 'w' && ['11','12','13','21','22','23'].includes(paper.component);
  const dynamicPhysicsMS21 = paper.code === '9702' && paper.year === '26' && paper.session === 's' && paper.component === '21';
  const dynamicPaper = dynamicLegacyPaper || dynamicPhysicsMS21;
  const askzCurrentPaper = paper.code === '9618' && paper.year === '22' && paper.session === 's' && ['11','12','13','21','22','23'].includes(paper.component);
  assert.equal(paper.source, dynamicPaper ? 'Dynamic Papers' : askzCurrentPaper ? 'AskZ' : 'PapaCambridge', 'source label matches the verified direct-file provider');
  const key = [paper.subject, paper.year, paper.session, paper.component].join(':');
  assert.ok(!keys.has(key), 'no duplicate subject/session/component record');
  keys.add(key);
  for (const resource of ['qp', 'ms', 'insert', 'prerelease']) {
    if (paper[resource]) {
      const url = new URL(paper[resource]);
      assert.equal(url.protocol, 'https:');
      if (paper.source === 'Dynamic Papers') {
        assert.equal(url.hostname, 'dynamicpapers.com', 'verified Dynamic Papers override uses its direct PDF host');
        if (dynamicLegacyPaper) assert.ok(url.pathname.startsWith('/wp-content/uploads/2015/09/'));
        if (dynamicPhysicsMS21) assert.match(decodeURIComponent(url.pathname), /^\/wp-content\/uploads\/2026\/11\/9702 Physics June 2026 (?:Question Paper|Mark Scheme)\s+21\.pdf$/);
      } else if (paper.source === 'AskZ') {
        assert.equal(url.hostname, 'files.askzbot.com', '2022 current-syllabus direct PDF uses verified AskZ file host');
        assert.ok(url.pathname.startsWith('/papers/cie/9618/2022-jun/'));
      } else {
        assert.equal(url.hostname, 'pastpapers.papacambridge.com', 'primary catalogue uses PapaCambridge');
        assert.ok(url.pathname.includes('/directories/CAIE/CAIE-pastpapers/upload/'));
      }
      assert.match(url.pathname, /\.pdf$/i, 'resource is a direct PDF URL');
    }
  }
  assert.ok(paper.qp && paper.ms, 'each listed component has QP and MS links');
}
assert.ok(papers.some(p => p.subject === 'cs' && p.year === '16' && p.code === '9608' && p.component === '21' && p.qp.endsWith('/9608_s16_qp_21.pdf')), 'legacy 9608 2016 question paper is indexed');
assert.ok(papers.some(p => p.subject === 'cs' && p.year === '20' && p.code === '9608' && p.session === 'w' && p.component === '43'), 'legacy 9608 2020 session is indexed');
for (const component of ['11','12','13']) {
for (const component of ['21','22','23']) {
  const paper = papers.find(p => p.subject === 'cs' && p.code === '9608' && p.year === '20' && p.session === 'w' && p.component === component);
  assert.ok(paper && paper.source === 'Dynamic Papers', '9608/20 Paper 2 component '+component+' uses the verified direct source');
  assert.ok(paper.qp.endsWith('/9608_w20_qp_'+component+'.pdf') && paper.ms.endsWith('/9608_w20_ms_'+component+'.pdf'), '9608/20 Paper 2 component '+component+' has matching direct QP/MS files');
  assert.ok(paper.prerelease && paper.prerelease.includes('/9608_w20_pm_'+component+'.pdf'), '9608/20 Paper 2 component '+component+' exposes its pre-release material');
}
  const paper = papers.find(p => p.subject === 'cs' && p.code === '9608' && p.year === '20' && p.session === 'w' && p.component === component);
  assert.ok(paper && paper.source === 'Dynamic Papers', '9608/20 Paper 1 component '+component+' uses the verified direct source');
  assert.ok(paper.qp.endsWith('/9608_w20_qp_'+component+'.pdf') && paper.ms.endsWith('/9608_w20_ms_'+component+'.pdf'), '9608/20 Paper 1 component '+component+' has matching direct QP/MS files');
}
assert.ok(papers.some(p => p.subject === 'maths' && p.year === '16' && p.component === '73'), 'legacy Mathematics component 73 is selectable');
assert.ok(papers.some(p => p.subject === 'physics' && p.year === '16' && p.session === 's' && p.component === '35'), 'Physics 2016 practical component is indexed');
assert.ok(papers.some(p => p.subject === 'cs' && p.component === '21' && p.insert?.endsWith('/9618_s24_in_21.pdf')), 'Computer Science 2024 Paper 2 insert is indexed');
assert.ok(papers.some(p => p.subject === 'cs' && p.component === '21' && p.insert?.endsWith('/9618_s25_in_21.pdf')), 'Computer Science 2025 Paper 2 insert is indexed');
assert.ok(papers.some(p => p.subject === 'maths' && p.year === '23' && p.session === 's' && p.component === '63'), 'Maths 2023 May/June component is indexed');
assert.ok(papers.some(p => p.subject === 'maths' && p.year === '22' && p.session === 's' && p.component === '63'), 'Maths 2022 May/June component is indexed');
assert.ok(papers.some(p => p.subject === 'physics' && p.year === '24' && p.session === 'w' && p.component === '36'), 'Physics 2024 Oct/Nov variant 36 is indexed');
assert.ok(papers.some(p => p.subject === 'physics' && p.year === '23' && p.session === 'w' && p.component === '36'), 'Physics 2023 Oct/Nov variant 36 is indexed');
const physicsMJ23=papers.filter(p=>p.subject==="physics"&&p.code==="9702"&&p.year==="23"&&p.session==="s");
assert.equal(physicsMJ23.map(p=>p.component).sort().join(","),"11,12,13,21,22,23,31,32,33,34,35,41,42,43,51,52,53","all 17 verified 2023 M/J Physics components are indexed");
assert.ok(physicsMJ23.every(p=>p.source==="PapaCambridge"&&p.qp.endsWith("/9702_s23_qp_"+p.component+".pdf")&&p.ms.endsWith("/9702_s23_ms_"+p.component+".pdf")),"2023 M/J Physics components use matching direct QP/MS PDFs");

const physicsMJ22=papers.filter(p=>p.subject==="physics"&&p.code==="9702"&&p.year==="22"&&p.session==="s");
assert.equal(physicsMJ22.length,17,"all 17 available 9702 May/June 2022 components are indexed");
assert.equal(physicsMJ22.map(p=>p.component).sort().join(","),"11,12,13,21,22,23,31,32,33,34,35,41,42,43,51,52,53","M/J 2022 Physics catalogue includes all available components");
assert.ok(physicsMJ22.every(p=>p.source==="PapaCambridge"&&p.qp.endsWith("/9702_s22_qp_"+p.component+".pdf")&&p.ms.endsWith("/9702_s22_ms_"+p.component+".pdf")),"all M/J 2022 Physics components use matching direct QP/MS PDFs");

const physicsON22=papers.filter(p=>p.subject==="physics"&&p.code==="9702"&&p.year==="22"&&p.session==="w");
assert.equal(physicsON22.length,17,"all 17 available 9702 October/November 2022 components are indexed");
assert.equal(physicsON22.map(p=>p.component).sort().join(","),"11,12,13,21,22,23,31,33,34,35,36,41,42,43,51,52,53","O/N 2022 Physics catalogue includes all available components");
assert.ok(physicsON22.every(p=>p.source==="PapaCambridge"&&p.qp.endsWith("/9702_w22_qp_"+p.component+".pdf")&&p.ms.endsWith("/9702_w22_ms_"+p.component+".pdf")),"all O/N 2022 Physics components use matching direct QP/MS PDFs");


assert.ok(papers.some(p => p.subject === 'maths' && p.year === '25' && p.session === 'w' && p.component === '65'), 'Maths 2025 October/November variant 65 is indexed');
assert.ok(papers.some(p => p.subject === 'maths' && p.year === '21' && p.session === 's' && p.component === '63'), 'Maths 2021 May/June component is indexed');
assert.ok(papers.some(p => p.subject === 'maths' && p.year === '22' && p.session === 'w' && p.component === '63'), 'Maths 2022 October/November component is indexed');
assert.ok(papers.some(p => p.subject === 'physics' && p.year === '21' && p.session === 'w' && p.component === '36'), 'Physics 2021 October/November practical variant is indexed');
assert.ok(papers.some(p => p.subject === 'physics' && p.year === '25' && p.session === 'w' && p.component === '38'), 'Physics 2025 October/November practical variant is indexed');
assert.ok(papers.some(p => p.subject === 'maths' && p.year === '25' && p.component === '65'), 'Maths 2025 May/June variant 65 is indexed');
assert.ok(papers.some(p => p.subject === 'physics' && p.year === '25' && p.component === '38'), 'Physics 2025 May/June variant 38 is indexed');
assert.ok(papers.some(p => p.subject === 'maths' && p.year === '25' && p.component === '15'), 'Maths 2025 May/June variant 15 is indexed');
assert.ok(papers.some(p => p.subject === 'physics' && p.year === '25' && p.component === '14'), 'Physics 2025 May/June variant 14 is indexed');
assert.equal(subjects.maths.components.find(([code]) => code === '42')[1], 'Mechanics 1', '42 is Mechanics 1, variant 2');
assert.ok(subjects.cs.components.some(([code]) => code === '22'), 'Computer Science Paper 2 variant 2 is selectable');
assert.ok(papers.some(p => p.subject === 'physics' && p.component === '31' && p.ms), 'Physics practical mark scheme is indexed');
assert.ok(papers.some(p => p.subject === 'physics' && p.component === '35'), 'Physics variant 35 is selectable');
assert.ok(papers.some(p => p.subject === 'cs' && p.component === '22' && p.insert?.endsWith('/9618_s24_in_22.pdf')), 'Computer Science insert uses direct PDF filename');
assert.ok(papers.some(p => p.subject === 'cs' && p.year === '21' && p.session === 's' && p.component === '43'), 'Computer Science 9618 first examination year is indexed');
assert.ok(papers.some(p => p.subject === 'cs' && p.year === '22' && p.session === 'w' && p.insert?.endsWith('/9618_w22_in_23.pdf')), 'Computer Science 2022 October/November insert is indexed');
const mj22CS = papers.filter(p => p.subject === 'cs' && p.code === '9618' && p.year === '22' && p.session === 's');
assert.equal(mj22CS.length, 6, 'all six 9618 May/June 2022 AS components are indexed');
assert.ok(mj22CS.every(p => p.source === 'AskZ' && p.qp && p.ms), 'all six 9618 May/June 2022 components have verified direct QP and MS PDFs');
assert.ok(mj22CS.filter(p => ['21','22','23'].includes(p.component)).every(p => p.insert && p.insert.includes('/2022-jun/in-')), 'all three 9618 May/June 2022 Paper 2 variants include their matching insert');
assert.ok(mj22CS.every(p => p.qp.includes('/2022-jun/qp-') && p.ms.includes('/2022-jun/ms-')), 'May/June 2022 links use the matching session and component-specific direct files');
assert.ok(papers.some(p => p.subject === 'cs' && p.year === '23' && p.session === 'w' && p.component === '33'), 'Computer Science 2023 October/November is indexed');
assert.ok(papers.some(p => p.subject === 'cs' && p.year === '24' && p.session === 'w' && p.component === '43'), 'Computer Science 2024 October/November is indexed');
assert.ok(papers.some(p => p.subject === 'cs' && p.year === '25' && p.session === 'w' && p.component === '43'), 'Computer Science 2025 October/November is indexed');
const csMJ26 = papers.filter(p => p.subject === 'cs' && p.code === '9618' && p.year === '26' && p.session === 's');
assert.equal(csMJ26.length, 12, 'all twelve 9618 May/June 2026 components are indexed');
assert.equal(csMJ26.map(p => p.component).sort().join(','), '11,12,13,21,22,23,31,32,33,41,42,43', '2026 Computer Science catalogue includes all four papers and all three variants');
assert.ok(csMJ26.every(p => p.source === 'PapaCambridge' && p.qp.endsWith('/9618_s26_qp_'+p.component+'.pdf') && p.ms.endsWith('/9618_s26_ms_'+p.component+'.pdf')), 'all 2026 CS components use matching direct QP/MS PDFs');
for (const component of ['21','22','23']) {
 const paper = csMJ26.find(p => p.component === component);
 assert.ok(paper && paper.insert && paper.insert.endsWith('/9618_s26_in_'+component+'.pdf'), '2026 CS Paper 2 component '+component+' has its matching insert PDF');
}

const physicsMJ26 = papers.filter(p => p.subject === 'physics' && p.code === '9702' && p.year === '26' && p.session === 's');
assert.equal(physicsMJ26.length, 23, 'all 23 released 9702 May/June 2026 components are indexed');
assert.equal(physicsMJ26.map(p => p.component).sort().join(','), '11,12,13,14,21,22,23,24,31,32,33,34,35,37,38,41,42,43,44,51,52,53,54', '2026 Physics catalogue includes all published components');
assert.ok(physicsMJ26.every(p => p.qp && p.ms), 'all 2026 Physics components have direct QP and MS links');
const physics21 = physicsMJ26.find(p => p.component === '21');
assert.equal(physics21.source, 'Dynamic Papers', '9702/21 M/J/26 uses the verified Dynamic Papers QP/MS overrides');
assert.ok(physics21.qp.includes('Question%20Paper%20%2021.pdf') && physics21.ms.includes('Mark%20Scheme%20%2021.pdf'), '9702/21 M/J/26 has matching Dynamic Papers direct QP and MS PDFs');
assert.ok(physicsMJ26.filter(p => p.component !== '21').every(p => p.source === 'PapaCambridge' && p.qp.endsWith('/9702_s26_qp_'+p.component+'.pdf') && p.ms.endsWith('/9702_s26_ms_'+p.component+'.pdf')), 'other 2026 Physics components use matching PapaCambridge QP/MS PDFs');
const mathsMJ26 = papers.filter(p => p.subject === 'maths' && p.code === '9709' && p.year === '26' && p.session === 's');
assert.equal(mathsMJ26.length, 24, 'all 24 released 9709 May/June 2026 components are indexed');
assert.equal(mathsMJ26.map(p => p.component).sort().join(','), '11,12,13,15,21,22,23,25,31,32,33,35,41,42,43,45,51,52,53,55,61,62,63,65', '2026 Maths catalogue includes all published components');
assert.ok(mathsMJ26.every(p => p.source === 'PapaCambridge' && p.qp.endsWith('/9709_s26_qp_'+p.component+'.pdf') && p.ms.endsWith('/9709_s26_ms_'+p.component+'.pdf')), 'all 2026 Maths components use matching direct QP/MS PDFs');

assert.ok(papers.some(p => p.subject === 'cs' && p.year === '21' && p.session === 'w' && p.component === '42'), 'Computer Science 2021 October/November is indexed');
assert.ok(papers.some(p => p.subject === 'maths' && p.year === '20' && p.session === 'w' && p.component === '63'), 'Maths 2020 October/November is indexed');
assert.ok(papers.some(p => p.subject === 'physics' && p.year === '20' && p.session === 'w' && p.component === '36'), 'Physics 2020 October/November practical variant is indexed');
assert.ok(papers.some(p => p.subject === 'maths' && p.year === '18' && p.session === 's' && p.component === '63'), 'Maths 2018 May/June is indexed');
assert.ok(papers.some(p => p.subject === 'physics' && p.year === '18' && p.session === 'w' && p.component === '36'), 'Physics 2018 October/November practical variant is indexed');
assert.ok(papers.some(p => p.subject === 'maths' && p.year === '25' && p.session === 'm' && p.component === '62'), 'Maths 2025 February/March is indexed');
assert.ok(papers.some(p => p.subject === 'physics' && p.year === '25' && p.session === 'm' && p.component === '33'), 'Physics 2025 February/March practical is indexed');
assert.ok(papers.some(p => p.subject === 'maths' && p.year === '21' && p.session === 'm' && p.component === '12'), 'Maths 2021 February/March is indexed');
assert.ok(papers.some(p => p.subject === 'physics' && p.year === '22' && p.session === 'm' && p.component === '52'), 'Physics 2022 February/March is indexed');
assert.ok(!source.includes('www.cambridgeinternational.org'), 'Cambridge-hosted URLs are removed');
assert.ok(!source.includes('externalArchiveCard'), 'archive landing-page links are not rendered as paper results');
assert.ok(!source.includes('getExternalArchiveLinks'), 'archive-page routing is removed');
assert.ok(!source.includes('data-open-both') && !source.includes('window.open('), 'no multi-tab open-both action remains');
assert.ok(source.includes('Open question paper') && source.includes('Open marking scheme') && source.includes('Open insert') && source.includes('Open pre-release material'), 'each paper card offers separate direct document links including pre-release material');
assert.ok(source.includes('href="\'+p[key]+\'"'), 'each resource link routes to that resource field, not always the question paper');
assert.ok(source.includes('data-resource="\'+key+\'"'), 'resource links identify QP, MS and insert independently');
assert.ok(!source.includes('resourceKey=resource') && !source.includes('resource==='), 'search does not reference a removed resource selector');
assert.ok(htmlScriptHasCacheBust(), 'page cache-busts the updated catalogue script');
assert.ok(!papers.some(p => p.year === '27'), 'unlisted future year 2027 is not fabricated');
assert.ok(!fs.readFileSync('past-papers/index.html', 'utf8').includes('data-resource='), 'global resource type selector is removed');
assert.ok(source.includes('These Computer Science papers use the retired Cambridge 9608 syllabus'), 'legacy syllabus disclaimer is rendered after old-code searches');
const providerCounts=papers.reduce((counts,paper)=>{const provider=paper.source||"Unknown";counts[provider]=(counts[provider]||0)+1;return counts;},{});
assert.equal(Object.values(providerCounts).reduce((sum,count)=>sum+count,0),papers.length,"provider breakdown accounts for every catalogue component");


// 2018 independent AS inventory: Cambridge grade-threshold component sets for 9709 P1/P4 and 9702 P1/P2/P3.
const expected2018ASInventory = {
  maths: {
    m: ['12','42'],
    s: ['11','12','13','41','42','43'],
    w: ['11','12','13','41','42','43']
  },
  physics: {
    m: ['12','22','33'],
    s: ['11','12','13','21','22','23','31','32','33','34','35'],
    w: ['11','12','13','21','22','23','31','33','34','35','36']
  }
};
let expected2018ASCount = 0;
for (const [subject, sessions] of Object.entries(expected2018ASInventory)) {
  for (const [session, components] of Object.entries(sessions)) {
    const actual = papers.filter(p => p.subject === subject && p.year === '18' && p.session === session && components.includes(p.component)).map(p => p.component).sort();
    assert.equal(actual.join(','), components.slice().sort().join(','), '2018 '+subject+' '+session+' catalogue keys match the independently verified AS inventory');
    expected2018ASCount += components.length;
    for (const component of components) {
      const paper = papers.find(p => p.subject === subject && p.year === '18' && p.session === session && p.component === component);
      const prefix = subject === 'maths' ? '9709' : '9702';
      assert.ok(paper && paper.code === prefix && paper.source === 'PapaCambridge', '2018 '+prefix+'/'+component+'/'+session.toUpperCase()+'/18 uses the primary catalogue record');
      assert.ok(paper.qp.endsWith('/'+prefix+'_'+session+'18_qp_'+component+'.pdf') && paper.ms.endsWith('/'+prefix+'_'+session+'18_ms_'+component+'.pdf'), '2018 '+prefix+'/'+component+'/'+session.toUpperCase()+'/18 has matching direct QP/MS filenames');
    }
  }
}
assert.equal(expected2018ASCount,39,'2018 agreed AS inventory contains 14 Maths and 25 Physics components');

// 2017 independent AS inventory: Cambridge 9709 P1/P4 and 9702 P1/P2/P3 component tables by session.
const expected2017ASInventory = {
  maths: {
    m: ['12','42'],
    s: ['11','12','13','41','42','43'],
    w: ['11','12','13','41','42','43']
  },
  physics: {
    m: ['12','22','33'],
    s: ['11','12','13','21','22','23','31','32','33','34','35'],
    w: ['11','12','13','21','22','23','31','33','34','35','36']
  }
};
let expected2017ASCount = 0;
for (const [subject, sessions] of Object.entries(expected2017ASInventory)) {
  for (const [session, components] of Object.entries(sessions)) {
    const inScopePrefixes = subject === 'maths' ? ['1','4'] : ['1','2','3'];
    const actual = papers.filter(p => p.subject === subject && p.year === '17' && p.session === session && inScopePrefixes.some(prefix => p.component.startsWith(prefix))).map(p => p.component).sort();
    assert.equal(actual.join(','), components.slice().sort().join(','), '2017 '+subject+' '+session+' catalogue keys match the independently verified AS inventory');
    expected2017ASCount += components.length;
    for (const component of components) {
      const paper = papers.find(p => p.subject === subject && p.year === '17' && p.session === session && p.component === component);
      const prefix = subject === 'maths' ? '9709' : '9702';
      assert.ok(paper && paper.code === prefix && paper.source === 'PapaCambridge', '2017 '+prefix+'/'+component+'/'+session.toUpperCase()+'/17 uses the primary catalogue record');
      assert.ok(paper.qp.endsWith('/'+prefix+'_'+session+'17_qp_'+component+'.pdf') && paper.ms.endsWith('/'+prefix+'_'+session+'17_ms_'+component+'.pdf'), '2017 '+prefix+'/'+component+'/'+session.toUpperCase()+'/17 has matching direct QP/MS filenames');
    }
  }
}
assert.equal(expected2017ASCount,39,'2017 agreed AS inventory contains 14 Maths and 25 Physics components');

console.log("Past-paper catalogue tests passed: "+papers.length+" direct PDF component records checked ("+Object.entries(providerCounts).map(([provider,count])=>count+" "+provider).join(", ")+").");

assert.ok(papers.some(paper=>paper.subject==="physics"&&paper.year==="21"&&paper.session==="w"&&paper.component==="36"&&paper.title==="Advanced Practical Skills"),"2021 O/N Physics /36 is labelled as Paper 3 Advanced Practical Skills");
