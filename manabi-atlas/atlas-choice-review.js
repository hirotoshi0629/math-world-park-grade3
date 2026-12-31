// Four-choice review for the question bank and reasoning tasks.
(function(root){
 const swaps=[['＋','－'],['×','÷'],['＋','×'],['－','÷'],['大きい','小さい'],['ふえる','へる'],['足す','ひく'],['かける','わる'],['同じ','ちがう'],['前','後'],['半径','直径'],['十','百'],['分子','分母'],['たて','横'],['くり上げ','くり下げ']];
 function variants(s){
  s=String(s);const out=[];
  for(const [a,b] of swaps)for(const [x,y] of [[a,b],[b,a]])if(s.includes(x))out.push(s.replace(x,y));
  const nums=[...s.matchAll(/\d+/g)];
  for(const m of nums.slice(0,3))for(const delta of [1,-1,2]){
   const n=Number(m[0])+delta;if(n>=0)out.push(s.slice(0,m.index)+n+s.slice(m.index+m[0].length));
  }
  return out;
 }
 function reasoningOptions(correct,wrong,reason,variant,alternatives=[]){
  const shape=['正三角形','二等辺三角形','どの辺もちがう三角形'];
  const shapeMatch=shape.includes(correct);
  let candidates;
  if(variant===1){
   // Change the relationship in the explanation, keeping the same quantities.
   candidates=[...variants(reason),...alternatives];
  }else if(shapeMatch){
   candidates=[...shape.filter(x=>x!==correct),...(correct==='二等辺三角形'?['3辺が同じ長さの三角形']:['3辺がすべてちがう三角形'])];
   // Use a statement about sides as the fourth option, avoiding synonymous names.
   candidates=[...shape.filter(x=>x!==correct),correct==='正三角形'?'4つの辺が同じ長さ':'3つの辺がすべて同じ長さ'];
  }else{
   candidates=[wrong,...variants(correct),...variants(wrong),...alternatives];
  }
  const result=[correct];
  for(const x of candidates)if(x&&!result.includes(x)&&result.length<4)result.push(x);
  // These alternatives change the relation or operation in the original task.
  for(const x of ['「'+wrong+'」を先に計算する','「'+wrong+'」の答えを2倍する','「'+wrong+'」の答えを半分にする'])
   if(!result.includes(x)&&result.length<4)result.push(x);
  return result;
 }
 function comparison(q){
  const m=/^(.*?)\s*□\s*(.*?)\s*の□に入る記号を選びましょう。/.exec(q.prompt);
  if(!m)return null;
  const left=m[1].trim(),right=m[2].trim(),sign=q.choices.find(c=>c[0]===q.answer)?.[1];
  if(!['＜','＞','＝'].includes(sign))return null;
  const rev={'＜':'＞','＞':'＜','＝':'＝'},correct=sign+'、'+rev[sign];
  const opts=[correct];
  for(const a of ['＜','＞','＝'])for(const b of ['＜','＞','＝'])if(a+'、'+b!==correct&&opts.length<4&&b!==rev[a])opts.push(a+'、'+b);
  const vals=opts.map(x=>{const [a,b]=x.split('、');return left+' '+a+' '+right+'、'+right+' '+b+' '+left});
  const shift=(q.id||'').length%4,ordered=vals.slice(shift).concat(vals.slice(0,shift));
  const choices=ordered.map((v,i)=>[String.fromCharCode(65+i),v]);
  return {...q,prompt:'2つの式の□に入る記号の組み合わせを選びましょう。\n'+left+' □ '+right+'\n'+right+' □ '+left,choices,answer:choices.find(c=>c[1]===vals[0])[0],correctValue:vals[0]};
 }
 function review(q){
  if(!q.choices)return q;
  if(q.choices.length===4&&q.prompt.includes('三角形')&&q.prompt.includes('名前')&&q.choices.some(c=>c[1]==='四角形')){
   const names={'正三角形':'3つの辺が同じ長さ','二等辺三角形':'2つの辺が同じ長さで、残りの辺はちがう長さ','どの辺もちがう三角形':'3つの辺がすべてちがう長さ'};
   const correct=q.choices.find(c=>c[0]===q.answer)?.[1];
   if(names[correct]){
    const sides=q.diagram?.sides||[...q.prompt.matchAll(/(\d+)cm/g)].map(m=>Number(m[1]));
    const sorted=[...sides].sort((a,b)=>a-b);
    const fourth=sorted.length===3&&sorted[2]===2*sorted[0]?'いちばん長い辺は、いちばん短い辺の3倍':'いちばん長い辺は、いちばん短い辺の2倍';
    const vals=[names['正三角形'],names['二等辺三角形'],names['どの辺もちがう三角形'],fourth];
    // The fourth statement compares the longest and shortest sides.
    const i=q.choices.findIndex(c=>c[0]===q.answer);
    const ordered=q.choices.map(c=>names[c[1]]||vals[3]);
    return {...q,prompt:q.prompt.replace('名前はどれですか。','辺の長さについて正しい説明はどれですか。').replace('名前を、辺の長さから答えましょう。','辺の長さについて正しい説明を選びましょう。'),choices:ordered.map((v,j)=>[String.fromCharCode(65+j),v]),correctValue:ordered[i]};
   }
  }
  if(q.choices.length===4)return q;
  if(q.choices.length!==3)return q;
  const cmp=comparison(q);if(cmp)return cmp;
  if(q.choices.map(c=>c[1]).includes('左はし')&&q.diagram?.markers){
   const d=q.diagram,choices=[...q.choices,['D','右はし']];
   return {...q,choices};
  }
  // Retain other existing three-choice items only if no safe review is available.
  return q;
 }
 root.atlasChoiceReview={reasoningOptions,review};
})(window);
