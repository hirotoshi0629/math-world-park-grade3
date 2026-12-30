const assert=require('node:assert/strict');
const fs=require('node:fs');
global.window=global;
require('./curriculum.js');require('./park-bank-v2.js');
const catalog=require('./stamp-catalog.js').catalog;
let total=0;
for(let u=0;u<20;u++){
 const bank=parkBank.generateUnit(u),ids=new Set(),prompts=new Set();total+=bank.length;
 for(const q of bank){assert(!ids.has(q.id));ids.add(q.id);let sig=q.prompt.normalize('NFKC').replace(/\s/g,'')+JSON.stringify(q.diagram||null);assert(!prompts.has(sig));prompts.add(sig);assert(!/NaN|undefined|Infinity|〔F\d+:0〕/.test(JSON.stringify(q))); }
 for(let l=0;l<3;l++){
  const used=new Set();
  for(let t=0;t<parkCurriculum[u].length;t++){
   let q=bank.find(q=>q.tags.includes(t+':'+l)&&!used.has(q.id));if(q)used.add(q.id);
   assert(bank.some(q=>q.tags.includes(t+':'+l)));
  }
  assert(bank.filter(q=>q.tags.some(t=>t.endsWith(':'+l))).length>=20);
 }
 assert.equal(catalog[u].length,100);assert(fs.existsSync(__dirname+'/assets/stamps-v5/u'+(u+1)+'.webp'));
}
console.log('20 units checked; '+total+' distinct generated questions within units.');
