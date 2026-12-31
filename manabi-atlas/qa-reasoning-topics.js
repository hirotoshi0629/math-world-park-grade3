const assert=require('node:assert/strict');
global.window=global;
for(const f of ['curriculum','atlas-pages','atlas-visuals','atlas-study-visuals','atlas-fraction-relations','atlas-study-hints','atlas-variety','park-bank-v2','atlas-decimal-review','atlas-ratio-studies','atlas-level-review','atlas-large-numbers-final','atlas-number-line-display','atlas-reasoning-extra','atlas-reasoning'])require('./'+f+'.js');
const catalog=require('./stamp-catalog.js').catalog;
for(let u=0;u<20;u++){
 const b=parkBank.generateUnit(u),r=atlasReasoning.generate(u);
 assert.deepEqual([0,1,2].map(n=>catalog[u].filter(x=>x.rarity===n).length),[60,30,10]);
 for(const q of r){assert(q.choices.some(c=>c[0]===q.answer));assert.equal(new Set(q.choices.map(c=>c[1])).size,q.choices.length)}
 for(let t=0;t<parkCurriculum[u].length;t++)for(let l=0;l<3;l++){
  assert(b.some(q=>q.tags.includes(t+':'+l)),u+':'+t+':'+l);
  assert(r.filter(q=>q.tags.includes(t+':'+l)).length>=3);
 }
 if(u===15)for(let l=0;l<3;l++){
  let a=b.filter(q=>q.tags.includes('0:'+l));
  assert(a.every(q=>!q.prompt.includes('ひく')&&!q.prompt.includes('残り')&&!q.prompt.includes('使いました')));
  assert(a.every(q=>q.diagram?.type==='fractionVessel'));
 }
}
console.log('20 units: topic coverage, reasoning choices, fraction classification and stamp rarity verified');
