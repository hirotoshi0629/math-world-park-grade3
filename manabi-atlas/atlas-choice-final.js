// Apply the review after all curriculum overrides have loaded.
(function(root){
 const generate=root.parkBank.generateUnit,cache=new Map();
 root.parkBank={generateUnit(u){
  if(!cache.has(u))cache.set(u,generate(u).map(root.atlasChoiceReview.review).map(q=>{
   // Clock times followed by elapsed minutes are not fractions.
   const clockWording=s=>typeof s==='string'?s.replace(/([0-9０-９]+時[0-9０-９]+分)の(?=[0-9０-９]+分(?:後|前))/g,'$1から'):s;
   return {...q,prompt:clockWording(q.prompt)};
  }));
  return cache.get(u);
 }};
})(window);
