(function(){
 const $=id=>document.getElementById(id);
 const topics=window.parkCurriculum;
 const categories=['動物','鳥','昆虫','宇宙','野菜','スイーツ','料理','海の生き物','花','恐竜','宝石','乗り物','楽器','果物','森の生き物','幻獣','文房具','工事車両','伝説の生き物','パン'];
 const rarities=['ノーマル','レア','レジェンド'];
 let topicChoice=-1,levelChoice=1,activeLength=10,activeTopic=-1,activeLevel=1;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const catalog=window.parkStampCatalog.catalog;
 const read=()=>{try{
  let raw=localStorage.getItem('park-collection-v3');
  if(raw){let s=JSON.parse(raw);return {coins:Math.max(0,Number(s.coins)||0),owned:s.owned||{},draws:Number(s.draws)||0}}
  let old=JSON.parse(localStorage.getItem('park-collection-v2')||'{}');
  let s={coins:Math.max(0,Number(old.coins)||0),owned:{},draws:0};
  localStorage.setItem('park-collection-v3',JSON.stringify(s));return s;
 }catch{return {coins:0,owned:{},draws:0}}};
 const save=s=>{try{localStorage.setItem('park-collection-v3',JSON.stringify(s))}catch{}};
 let collectionPage=0;
 function art(u,id){let x=id%10,y=Math.floor(id/10);return '<span class="collect-art" style="--sheet:url(assets/stamps-v3/u'+(u+1)+'.webp);--x:'+(-x*60)+'px;--y:'+(-y*60)+'px" aria-hidden="true"><i></i></span>'}
 function collection(){
  const s=read(),u=Number($('collectionUnit')?.value||0),owned=s.owned[u]||[];
  $('collectionCoins').textContent=s.coins;
  $('collectionGrid').innerHTML=Array.from({length:20},(_,j)=>collectionPage*20+j).map(id=>{
   let has=owned.includes(id),item=catalog[u][id];return '<div class="collect-card '+(has?'owned':'locked')+'">'+art(u,id)+'<strong>'+(has?esc(item.name):'？？？')+'</strong><small>'+rarities[item.rarity]+'</small></div>'
  }).join('');
  $('collectionProgress').textContent=owned.length+' / 100';
  $('drawStamp').disabled=s.coins<1||owned.length>=100;
  $('drawStamp').textContent=owned.length>=100?'この図鑑は収集済み':'ガチャを1回まわす';
  $('stampPage').textContent=(collectionPage+1)+' / 5';
  $('stampPrev').disabled=collectionPage===0;$('stampNext').disabled=collectionPage===4;
 }
 function openCollection(u=0){$('legacyGrid').innerHTML='';$('legacyPanel').open=false;$('collectionUnit').value=String(u);collectionPage=0;$('drawResult').innerHTML='';collection();show('collectionScreen')}
 function drawStamp(){
  let s=read(),u=Number($('collectionUnit').value),owned=s.owned[u]||[];
  let left=catalog[u].filter(item=>!owned.includes(item.id));if(!s.coins||!left.length)return;
  let weights=left.map(item=>[6,3,1][item.rarity]),pick=Math.random()*weights.reduce((a,b)=>a+b,0),idx=0;
  while(idx<weights.length-1&&pick>=weights[idx]){pick-=weights[idx];idx++}
  let item=left[idx];s.coins--;s.draws++;s.owned[u]=[...owned,item.id];save(s);
  collectionPage=Math.floor(item.id/20);collection();
  $('drawResult').innerHTML=art(u,item.id)+'<strong>'+esc(item.name)+'　'+rarities[item.rarity]+' を発見！</strong>';tone(true)
 }
 function chooseTopic(i){topicChoice=i;document.querySelectorAll('[data-topic]').forEach(b=>b.classList.toggle('chosen',Number(b.dataset.topic)===i));$('topicChosen').textContent=i<0?'単元のまとめ':topics[currentUnit][i][0]}
 function unitScreen(i){currentUnit=i;topicChoice=-1;levelChoice=1;$('unitSymbol').innerHTML=icon(units[i][1]);$('unitRegion').textContent=units[i][1];$('unitTitle').textContent=(i+1)+'. '+units[i][0];$('unitDesc').textContent='学びたい内容とむずかしさをえらぼう。';$('skillList').innerHTML=topics[i].map(([name],j)=>'<button class="topic-btn" data-topic="'+j+'">'+esc(name)+'</button>').join('')+'<button class="topic-btn chosen" data-topic="-1">単元のまとめ</button>';document.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>chooseTopic(Number(b.dataset.topic)));show('unit')}
 window.openUnit=unitScreen;
 // Replace the old mode buttons with the topic and difficulty controls.
 document.querySelector('#unit .mode-grid').outerHTML='<div class="level-panel"><h2>むずかしさをえらぼう</h2><div class="level-buttons">'+['やさしい','ふつう','むずかしい'].map((s,i)=>'<button class="quiet '+(i===1?'chosen':'')+'" data-level="'+i+'">'+s+'</button>').join('')+'</div><p>えらんだ内容　<strong id="topicChosen">単元のまとめ</strong></p><button class="primary" id="topicStart">問題にチャレンジ</button><button class="quiet" id="unitGacha">この単元のスタンプ帳</button></div>';
 const oldOpen=window.openUnit;
 window.openUnit=function(i){oldOpen(i);$('topicChosen').textContent='単元のまとめ';document.querySelectorAll('[data-level]').forEach(b=>b.classList.toggle('chosen',Number(b.dataset.level)===1))};
 document.querySelectorAll('[data-level]').forEach(b=>b.onclick=()=>{levelChoice=Number(b.dataset.level);document.querySelectorAll('[data-level]').forEach(x=>x.classList.toggle('chosen',x===b))});
 const bitKey=u=>'park-bank-seen-v1-u'+(u+1);
 function readBits(u){try{const raw=localStorage.getItem(bitKey(u));return raw?Uint8Array.from(atob(raw),c=>c.charCodeAt(0)):new Uint8Array(625)}catch{return new Uint8Array(625)}}
 function usedBit(bits,i){return !!(bits[i>>3]&(1<<(i&7)))}
 function markBank(q){if(q.bankIndex===undefined)return;const bits=readBits(q.bankUnit);bits[q.bankIndex>>3]|=1<<(q.bankIndex&7);try{localStorage.setItem(bitKey(q.bankUnit),btoa(String.fromCharCode(...bits)))}catch{}}
 function pickBank(pool,count){
  let byUnit=new Map(),fresh=[],old=[];
  for(const q of pool){if(!byUnit.has(q.bankUnit))byUnit.set(q.bankUnit,readBits(q.bankUnit));(usedBit(byUnit.get(q.bankUnit),q.bankIndex)?old:fresh).push(q)}
  if(!fresh.length && old.length){
   for(const q of old){const bits=byUnit.get(q.bankUnit);bits[q.bankIndex>>3]&=~(1<<(q.bankIndex&7))}
   for(const [u,bits] of byUnit)try{localStorage.setItem(bitKey(u),btoa(String.fromCharCode(...bits)))}catch{}
   return shuffle(old).slice(0,count);
  }
  return [...shuffle(fresh),...shuffle(old)].slice(0,count);
 }
 function decorate(q,u){
  const index=Number(q.id.split('gb')[1]),item={...q,bankUnit:u,bankIndex:index};
  // Some application tasks use choices; the rest retain direct entry.
  if(q.level!==2 || index%2!==0)return item;
  let correct=String(q.answer),wrong=[];
  const frac=/^F(\d+):(\d+)$/.exec(correct);
  if(frac){
   const n=+frac[1],d=+frac[2],g=(a,b)=>b?g(b,a%b):a;
   const canonical=(a,b)=>{let k=g(a,b);return a/k+':'+b/k};
   const seen=new Set([canonical(n,d)]);
   for(const [a,b] of [[n+1,d],[n-1,d],[n,d+1],[n+1,d+1],[n+2,d],[n,d+2],[n+3,d]]){
    if(a<0||b<1||seen.has(canonical(a,b)))continue;
    seen.add(canonical(a,b));wrong.push('〔F'+a+':'+b+'〕');if(wrong.length===3)break;
   }
   correct='〔'+correct+'〕';
  }else if(/^\d+(?:\.\d+)?$/.test(correct)){
   const n=Number(correct),step=correct.includes('.')?0.1:1;
   wrong=[n+step,n-step,n+2*step,n+10*step,n+3*step].filter(v=>v>=0).map(v=>String(Math.round(v*100)/100));
   wrong=[...new Set(wrong)].filter(v=>v!==correct).slice(0,3);
   if(q.unit) {correct+=q.unit;wrong=wrong.map(v=>v+q.unit)}
  }else return item;
  if(wrong.length<3)return item;
  const vals=shuffle([correct,...wrong]),choices=vals.map((v,i)=>[String.fromCharCode(65+i),v]);
  return {...item,choices,answer:choices.find(x=>x[1]===correct)[0],unit:''};
 }
 function launch(){
  activeTopic=topicChoice;activeLevel=levelChoice;mode='topic';
  const list=topics[currentUnit],bank=largeBank.generateUnit(currentUnit).map(q=>decorate(q,currentUnit));
  if(activeTopic>=0){
   questions=pickBank(bank.filter(q=>q.topic===activeTopic&&q.level===activeLevel),10);
  }else{
   activeLength=Math.max(8,list.length+2);
   const picked=[];
   for(let i=0;i<list.length;i++)picked.push(...pickBank(bank.filter(q=>q.topic===i&&q.level===activeLevel),1));
   const ids=new Set(picked.map(q=>q.id));
   picked.push(...pickBank(bank.filter(q=>q.level===activeLevel&&!ids.has(q.id)),activeLength-picked.length));
   questions=shuffle(picked);
  }
  activeLength=questions.length;qIndex=0;results=[];show('quiz');renderQuestion();
 }
 function mixedBank(pool,count=10){
  const counts=[Math.round(count*.5),Math.round(count*.2),count-Math.round(count*.5)-Math.round(count*.2)];
  return shuffle(counts.flatMap((n,l)=>pickBank(pool.filter(q=>q.level===l),n)));
 }
 function globalLaunch(){
  mode='global';activeTopic=-2;activeLevel=1;
  const pool=[];for(let u=0;u<20;u++)for(const q of largeBank.generateUnit(u))pool.push(decorate(q,u));
  questions=mixedBank(pool,10);activeLength=questions.length;qIndex=0;results=[];show('quiz');renderQuestion();
 }
 $('globalChallenge').onclick=globalLaunch;
 // Home recommendations and the older map shortcuts use the same new bank.
 window.startQuiz=function(selectedMode='regular'){
  if(selectedMode==='global'){globalLaunch();return}
  const u=currentUnit,pool=largeBank.generateUnit(u).map(q=>decorate(q,u)),records=readLearningRecord();
  const ranked=shuffle(pool).sort((a,b)=>{
   if(selectedMode==='cbt')return (b.level===2)-(a.level===2);
   if(selectedMode==='weak'||selectedMode==='recommended'){
    const score=q=>{let r=records[q.id];return r&&r.attempts>r.correct?2:!r?1:0};
    return score(b)-score(a);
   }
   return 0;
  });
  if(selectedMode==='cbt'){questions=pickBank(pool.filter(q=>q.level===2),10)}
  else if(selectedMode==='weak'||selectedMode==='recommended'){
   questions=ranked.slice(0,10);
  }else questions=mixedBank(pool,10);
  mode='bank';activeTopic=-3;activeLevel=1;activeLength=questions.length;qIndex=0;results=[];show('quiz');renderQuestion();
 };

 $('topicStart').onclick=launch;$('unitGacha').onclick=()=>openCollection(currentUnit);
 // Existing quiz renderer, with the chosen set length.
 const originalRender=renderQuestion;
 window.renderQuestion=function(){if(mode==='global')currentUnit=questions[qIndex].bankUnit;originalRender();if(mode==='topic'||mode==='global'||mode==='bank'){const q=questions[qIndex];markBank(q);$('quizUnit').textContent=mode==='global'?'全単元ランダム':mode==='bank'?units[currentUnit][0]:(activeTopic<0?'単元のまとめ':q.skill)+' ・ '+['やさしい','ふつう','むずかしい'][activeLevel];$('questionCount').textContent=(qIndex+1)+' / '+activeLength;$('progressBar').style.width=(qIndex+1)/activeLength*100+'%';$('qType').textContent=mode==='bank'?q.skill:mode==='global'?units[q.bankUnit][0]:activeTopic<0?'単元のまとめ':q.skill;}};
 window.nextQuestion=function(){if(qIndex<questions.length-1){qIndex++;renderQuestion()}else showResults()};
 $('nextBtn').onclick=()=>nextQuestion();
 const oldResults=showResults;
 window.showResults=function(){
  if(!['topic','global','bank'].includes(mode)){oldResults();return}
  let score=results.filter(r=>r.correct).length;
  let key='park-u'+(currentUnit+1)+'-runs';localStorage.setItem(key,String(Number(localStorage.getItem(key)||0)+1));
  $('scoreText').textContent=score+'/'+questions.length;$('correctTypes').textContent=new Set(results.filter(r=>r.correct).map(r=>r.skill)).size;
  document.querySelector('#results h1').textContent=questions.length+'問、おつかれさま！';
  document.querySelector('#results .summary-grid .stat:last-child strong').textContent=questions.length;
  $('typeBreakdown').innerHTML='';$('resultDetails').innerHTML=[...new Set(results.map(r=>r.skill))].map(k=>{let r=results.filter(x=>x.skill===k);return '<div class="status-item"><span>'+esc(k)+'</span><span>'+r.filter(x=>x.correct).length+'/'+r.length+'問正解</span></div>'}).join('');
  let s=read();s.coins++;save(s);$('challengeReward').innerHTML='<strong>ガチャコインを1枚もらったよ！</strong><button class="primary" id="resultGacha">スタンプガチャへ</button>';$('challengeReward').classList.add('show');$('resultGacha').onclick=()=>openCollection(currentUnit);show('results')
 };
 $('retryBtn').onclick=()=>mode==='topic'?launch():mode==='global'?globalLaunch():mode==='bank'?window.startQuiz('regular'):window.startQuiz(mode);
 const oldDrawMap=drawMap;
 window.drawMap=function(){oldDrawMap();let s=read(),total=Object.values(s.owned).reduce((n,a)=>n+(Array.isArray(a)?a.length:0),0);$('stampCount').textContent='新スタンプ '+total+' / 2000';$('stampBookSummary').textContent='以前のスタンプ帳（48種類）';$('homeCollectionLabel').textContent='スタンプ '+total+'/2000 →'};
 $('collectionUnit').innerHTML=units.map((u,i)=>'<option value="'+i+'">'+(i+1)+'. '+esc(u[0])+' ・ '+categories[i]+'</option>').join('');
 $('collectionUnit').onchange=collection;$('drawStamp').onclick=drawStamp;$('collectionBack').onclick=()=>{drawMap();show('map')};
 $('openCollection').onclick=()=>openCollection();$('homeCollection').onclick=()=>openCollection();
 $('stampBook').querySelector('summary').textContent='以前のスタンプ帳をひらく';
 $('legacyStamps').onclick=()=>{
  let old;try{old=JSON.parse(localStorage.getItem('park-collection-v2')||'{}')}catch{old={}}
  let u=Number($('collectionUnit').value),ids=[...new Set((old.owned?.[u]||[]).map(i=>i%10))];
  $('legacyGrid').innerHTML=ids.length?ids.map(i=>'<div class="collect-card"><span class="collect-art" style="--sheet:url(assets/stamps-u'+(u+1)+'.webp);--x:'+(-i*60)+'px;--y:0px"><i style="background-size:600px 60px"></i></span><strong>'+esc(parkStampNames[u][i])+'</strong></div>').join(''):'この単元の以前のスタンプはまだありません。';
  $('legacyPanel').open=true;
 };
 $('stampBook').insertAdjacentHTML('beforebegin','<button class="secondary" id="newCollection">3Dスタンプ図鑑・ガチャへ</button>');
 $('newCollection').onclick=()=>openCollection();
 $('collectionUnit').onchange=()=>{collectionPage=0;$('drawResult').innerHTML='';collection()};
 $('stampPrev').onclick=()=>{collectionPage=Math.max(0,collectionPage-1);collection()};
 $('stampNext').onclick=()=>{collectionPage=Math.min(4,collectionPage+1);collection()};
 drawMap();
})();
