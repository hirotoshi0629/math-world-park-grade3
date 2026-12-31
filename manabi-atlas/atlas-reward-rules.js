// Keep existing coins and collected stamps. Each stamp belongs to one difficulty.
(function(root){
 const names=['やさしい','ふつう','むずかしい'];
 const coinNames=['やさしいコイン','ふつうコイン','むずかしいコイン'];
 function eligible(correct,total){return Number.isInteger(correct)&&Number.isInteger(total)&&total>0&&correct>=0&&correct<=total&&correct*10>=total*7}
 function reward(correct,total,summary){return eligible(correct,total)?(summary?2:1):0}
 function balances(s){
  const extra=Array.isArray(s.levelCoins)?s.levelCoins:[];
  return [Math.max(0,Number(s.coins)||0),...([1,2].map(i=>Math.max(0,Number(extra[i])||0)))];
 }
 function credit(s,l,n){
  if(![0,1,2].includes(l)||!Number.isInteger(n)||n<0)return false;
  const b=balances(s);b[l]+=n;s.coins=b[0];s.levelCoins=b;return true;
 }
 function spend(s,l){
  if(![0,1,2].includes(l))return false;
  const b=balances(s);if(b[l]<1)return false;
  b[l]--;s.coins=b[0];s.levelCoins=b;return true;
 }
 // Divide each rarity into 50% / 30% / 20%. Existing owned IDs remain valid.
 function stampLevels(items){
  const result={};
  for(let rarity=0;rarity<3;rarity++){
   const pool=items.filter(x=>x.rarity===rarity).sort((a,b)=>a.id-b.id);
   const easy=Math.round(pool.length*.5),normal=Math.round(pool.length*.3);
   pool.forEach((x,i)=>{result[x.id]=i<easy?0:i<easy+normal?1:2});
  }
  return result;
 }
 const api={names,coinNames,eligible,reward,balances,credit,spend,stampLevels};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.atlasRewardRules=api;
})(typeof window==='undefined'?globalThis:window);
