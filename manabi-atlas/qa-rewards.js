const assert=require('node:assert/strict');
const r=require('./atlas-reward-rules.js');
const {catalog}=require('./stamp-catalog.js');
for(const [correct,total,expected] of [[0,10,0],[6,10,0],[7,10,1],[10,10,1],[13,20,0],[14,20,1],[0,0,0],[11,10,0]]){
 assert.equal(r.reward(correct,total,false),expected);
 assert.equal(r.reward(correct,total,true),expected*2);
}
const saved={coins:4,owned:{0:[3]}};
assert.deepEqual(r.balances(saved),[4,0,0]);
r.credit(saved,1,2);r.credit(saved,2,1);
assert.deepEqual(r.balances(saved),[4,2,1]);
assert.equal(r.spend(saved,2),true);assert.equal(r.spend(saved,2),false);
assert.deepEqual(r.balances(saved),[4,2,0]);assert.deepEqual(saved.owned,{0:[3]});
for(const items of catalog){
 const levels=r.stampLevels(items);
 assert.equal(Object.keys(levels).length,100);
 assert.deepEqual([0,1,2].map(l=>items.filter(x=>levels[x.id]===l).length),[50,30,20]);
 assert.deepEqual([0,1,2].map(l=>items.filter(x=>x.rarity===l).length),[60,30,10]);
}
console.log('Reward thresholds, separate balances, spending and all 20 stamp catalogs passed.');
