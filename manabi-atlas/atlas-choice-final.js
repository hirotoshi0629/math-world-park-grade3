// Apply the review after all curriculum overrides have loaded.
(function(root){
 const generate=root.parkBank.generateUnit,cache=new Map();
 root.parkBank={generateUnit(u){
  if(!cache.has(u))cache.set(u,generate(u).map(root.atlasChoiceReview.review));
  return cache.get(u);
 }};
})(window);
