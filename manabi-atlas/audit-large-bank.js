global.window=global;
require('./curriculum.js');
require('./large-bank.js');
const assert=require('node:assert/strict');
const bank=largeBank.all();
assert.equal(bank.length,100000);
assert.equal(new Set(bank.map(q=>q.id)).size,100000);
assert.equal(new Set(bank.map(q=>q.prompt)).size,100000);
for(let u=0;u<20;u++){
 const rows=largeBank.generateUnit(u);
 assert.equal(rows.length,5000);
 for(let t=0;t<parkCurriculum[u].length;t++)for(let l=0;l<3;l++)
  assert(rows.some(q=>q.topic===t&&q.level===l));
 assert(rows.every(q=>q.prompt&&q.answer&&q.explain));
}
console.log('OK: 100000 unique prompts and IDs; 20 units; all topics and levels covered.');
