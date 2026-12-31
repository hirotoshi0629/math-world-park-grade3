(function(){
 const $=id=>document.getElementById(id), topics=window.parkCurriculum;
 const categories=['動物','鳥','昆虫','宇宙','野菜','スイーツ','料理','海の生き物','花','恐竜','宝石','乗り物','楽器','果物','森の生き物','幻獣','文房具','工事車両','伝説の生き物','パン'];
 const rarity=['ノーマル','レア','レジェンド'], esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const read=()=>{try{let s=JSON.parse(localStorage.getItem('park-collection-v3')||'null');if(s)return s;
  const old=JSON.parse(localStorage.getItem('park-collection-v2')||'{}');s={coins:Math.max(0,+old.coins||0),owned:{},draws:0};localStorage.setItem('park-collection-v3',JSON.stringify(s));return s
 }catch{return {coins:0,owned:{},draws:0}}};
 const save=s=>{try{localStorage.setItem('park-collection-v3',JSON.stringify(s))}catch{}};
 // Keep original IDs so existing collections remain intact. Select 50 distinct
 // illustrations per unit, retaining all legendary designs and a spread of rarities.
 const catalog=window.parkStampCatalog.catalog.map(items=>{
  const selected=[];
  for(let rarity=0;rarity<3;rarity++){
   const pool=items.filter(x=>x.rarity===rarity),count=Math.min(pool.length,[25,15,10][rarity]);
   for(let i=0;i<count;i++)selected.push(pool[Math.floor(i*pool.length/count)]);
  }
  return selected;
 });
 let page=0,filter=0,topic=null,level=1,collectionUnit=0,globalRun=false;
 // Keep each rarity together in the catalogue, independent of image position.
 const sorted=u=>[...catalog[u]].sort((a,b)=>a.rarity-b.rarity||a.id-b.id);
 function stampImage(u,id){
  const index=[...catalog[u]].sort((a,b)=>a.id-b.id).findIndex(x=>x.id===id);
  const group=Math.floor(index/9),cell=index%9,x=cell%3,y=Math.floor(cell/3);
  return {url:'assets/stamps-hd/u'+(u+1)+'g'+group+'.webp?v=hd-1',x:x*50,y:y*50};
 }
 function art(u,id){
  const a=stampImage(u,id);
  return '<span class="collect-art" aria-hidden="true"><i style="--sheet:url('+a.url+');--x:'+a.x+'%;--y:'+a.y+'%"></i></span>';
 }
 function mystery(){return '<span class="collect-art mystery" aria-hidden="true">?</span>'}
 function collection(){
  const s=read(),u=collectionUnit,owned=(s.owned[u]||[]).filter(id=>catalog[u].some(x=>x.id===id)),items=sorted(u).filter(x=>filter===0||x.rarity===filter-1);
  const pages=Math.ceil(items.length/20);page=Math.max(0,Math.min(page,pages-1));
  $('collectionCoins').textContent=s.coins;$('collectionProgress').textContent=owned.length+' / 50';
  $('collectionGrid').innerHTML=items.slice(page*20,page*20+20).map(item=>{
   let has=owned.includes(item.id),tag=has?'button':'div';return '<'+tag+(has?' type="button" data-stamp="'+item.id+'" aria-label="'+esc(item.name)+'を大きく見る"':'')+' class="collect-card '+(has?'owned':'locked')+'">'+(has?art(u,item.id):mystery())+'<strong>'+(has?esc(item.name):'未発見')+'</strong><small>'+rarity[item.rarity]+'</small>'+(has?'<span class="stamp-zoom-label">大きく見る</span>':'')+'</'+tag+'>'
  }).join('');
  $('collectionGrid').querySelectorAll('button[data-stamp]').forEach(b=>{b.onclick=()=>showStamp(Number(b.dataset.stamp),b)});
  $('stampPage').textContent=(page+1)+' / '+pages;$('stampPrev').disabled=page===0;$('stampNext').disabled=page>=pages-1;
  $('drawStamp').disabled=+s.coins<1||owned.length>=catalog[u].length;
  $('drawStamp').textContent=owned.length>=catalog[u].length?'この図鑑は収集済み':'ガチャを1回まわす';
  document.querySelectorAll('[data-rarity]').forEach(b=>b.classList.toggle('chosen',+b.dataset.rarity===filter));
 }
 // A regular overlay works with mouse, touch and keyboard without relying
 // on HTMLDialogElement.showModal support.
 const detail=document.createElement('div');
 detail.className='stamp-overlay';detail.hidden=true;
 detail.innerHTML='<div class="stamp-overlay-panel" role="dialog" aria-modal="true" aria-labelledby="stampDetailName" tabindex="-1"><button type="button" class="quiet stamp-close">閉じる</button><div class="stamp-detail-art" role="img"></div><h2 id="stampDetailName"></h2><p class="stamp-detail-rarity"></p></div>';
 document.body.appendChild(detail);
 const detailAssets=new URL('assets/stamps-redrawn/',document.baseURI);
 const closeButton=detail.querySelector('.stamp-close');
 let returnFocus=null,previousOverflow='';
 function showStamp(id,trigger){
  const item=catalog[collectionUnit].find(x=>x.id===id);
  if(!item||!(read().owned[collectionUnit]||[]).includes(id))return;
  const a=stampImage(collectionUnit,id),artwork=detail.querySelector('.stamp-detail-art');
  artwork.style.backgroundImage='url('+new URL(a.url,document.baseURI).href+')';
  artwork.style.backgroundSize='300% 300%';
  artwork.style.backgroundPosition=a.x+'% '+a.y+'%';
  artwork.setAttribute('aria-label',item.name);
  detail.querySelector('h2').textContent=item.name;
  detail.querySelector('p').textContent=categories[collectionUnit]+' ・ '+rarity[item.rarity];
  returnFocus=trigger;previousOverflow=document.body.style.overflow;
  detail.hidden=false;document.body.style.overflow='hidden';closeButton.focus();
 }
 function closeStamp(){
  detail.hidden=true;document.body.style.overflow=previousOverflow;
  if(returnFocus&&returnFocus.isConnected)returnFocus.focus();
  returnFocus=null;
 }
 closeButton.onclick=closeStamp;
 detail.addEventListener('click',e=>{if(e.target===detail)closeStamp()});
 document.addEventListener('keydown',e=>{
  if(detail.hidden)return;
  if(e.key==='Escape'){e.preventDefault();closeStamp()}
  if(e.key==='Tab'){e.preventDefault();closeButton.focus()}
 });
 function openCollection(u=0){collectionUnit=u;page=0;filter=0;$('collectionUnit').value=String(u);$('drawResult').innerHTML='';collection();show('collectionScreen')}
 function drawStamp(){
  const s=read(),u=collectionUnit,owned=s.owned[u]||[],left=catalog[u].filter(x=>!owned.includes(x.id));
  if(!s.coins||!left.length)return;
  let weights=left.map(x=>[6,3,1][x.rarity]),p=Math.random()*weights.reduce((a,b)=>a+b,0),i=0;
  while(i<weights.length-1&&p>=weights[i]){p-=weights[i];i++}
  let item=left[i];s.coins--;s.draws++;s.owned[u]=[...owned,item.id];save(s);filter=0;page=Math.floor(sorted(u).findIndex(x=>x.id===item.id)/20);collection();
  $('drawResult').innerHTML=art(u,item.id)+'<strong>'+esc(item.name)+'　'+rarity[item.rarity]+' を発見！</strong>';tone(true)
 }
 $('legacyPanel')?.remove();$('stampBook').hidden=true;
 $('collectionUnit').innerHTML=units.map((u,i)=>'<option value="'+i+'">'+(i+1)+'. '+esc(u[0])+' ・ '+categories[i]+'</option>').join('');
 $('collectionUnit').onchange=()=>{collectionUnit=+$('collectionUnit').value;page=0;filter=0;$('drawResult').innerHTML='';collection()};
 $('collectionGrid').insertAdjacentHTML('beforebegin','<div class="level-buttons rarity-filters">'+['すべて','ノーマル','レア','レジェンド'].map((x,i)=>'<button class="quiet" data-rarity="'+i+'">'+x+'</button>').join('')+'</div>');
 document.querySelectorAll('[data-rarity]').forEach(b=>b.onclick=()=>{filter=+b.dataset.rarity;page=0;collection()});
 $('stampPrev').onclick=()=>{page--;collection()};$('stampNext').onclick=()=>{page++;collection()};
 $('drawStamp').onclick=drawStamp;$('collectionBack').onclick=()=>{drawMap();show('map')};
 $('homeCollection').onclick=()=>openCollection();$('openCollection').onclick=()=>openCollection();
 const oldOpen=window.openUnit;
 document.querySelector('#unit .mode-grid').outerHTML='<div class="level-panel"><h2>むずかしさをえらぼう</h2><div class="level-buttons">'+['やさしい','ふつう','むずかしい'].map((x,i)=>'<button class="quiet" data-level="'+i+'">'+x+'</button>').join('')+'</div><p>えらんだ内容　<strong id="topicChosen">まだえらんでいません</strong></p><button class="primary" id="topicStart" disabled>問題にチャレンジ</button><button class="quiet" id="unitGacha">この単元のスタンプ帳</button></div>';
 function chooseTopic(i){topic=i;document.querySelectorAll('[data-topic]').forEach(b=>b.classList.toggle('chosen',+b.dataset.topic===i));$('topicChosen').textContent=i<0?'単元のまとめ（20問）':topics[currentUnit][i][0];$('topicStart').disabled=false}
 window.openUnit=function(u){
  currentUnit=u;topic=null;level=1;$('unitSymbol').innerHTML=icon(units[u][1]);$('unitRegion').textContent='';$('unitTitle').textContent=(u+1)+'. '+units[u][0];$('unitDesc').textContent='学びたい内容とむずかしさをえらぼう。';
  $('skillList').innerHTML=topics[u].map(([name],i)=>'<button class="topic-btn" data-topic="'+i+'">'+esc(name)+'<span class="topic-page">'+esc(atlasPageLabel(u,i))+'</span></button>').join('')+'<button class="topic-btn" data-topic="-1">単元のまとめ（20問）</button>';
  document.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>chooseTopic(+b.dataset.topic));$('topicChosen').textContent='まだえらんでいません';$('topicStart').disabled=true;
  document.querySelectorAll('[data-level]').forEach(b=>b.classList.toggle('chosen',+b.dataset.level===1));show('unit')
 };
 document.querySelectorAll('[data-level]').forEach(b=>b.onclick=()=>{level=+b.dataset.level;document.querySelectorAll('[data-level]').forEach(x=>x.classList.toggle('chosen',x===b))});
 $('unitGacha').onclick=()=>openCollection(currentUnit);
 const tag=(q,t,l)=>q.tags.includes(t+':'+l);
 function pick(pool,count){
  let seen;try{seen=new Set(JSON.parse(localStorage.getItem('park-seen-p4')||'[]'))}catch{seen=new Set()}
  const groups=new Map();
  for(const q of shuffle(pool)){
   const key=q.family||q.skill;
   if(!groups.has(key))groups.set(key,[]);
   groups.get(key).push(q);
  }
  for(const [key,items] of groups)groups.set(key,[...items.filter(q=>!seen.has(q.id)),...items.filter(q=>seen.has(q.id))]);
  const result=[];
  // Cover different ways of thinking before repeating a task family.
  while(result.length<count&&groups.size){
   const keys=shuffle([...groups.keys()]).sort((a,b)=>{
    const priority=k=>(seen.has(groups.get(k)[0].id)?0:2)+(k.startsWith('var-')?1:0);
    return priority(b)-priority(a);
   });
   for(const key of keys){
    if(result.length>=count)break;
    const items=groups.get(key);result.push(items.shift());
    if(!items.length)groups.delete(key);
   }
  }
  return result;
 }
 function launch(){
  mode='park4';globalRun=false;const bank=parkBank.generateUnit(currentUnit);
  if(topic===null)return;
  if(currentUnit===15&&topic===4){
   const pool=bank.filter(q=>tag(q,topic,level));
   const equal=pool.filter(q=>q.choices?.find(c=>c[0]===q.answer)?.[1]==='＝');
   const chosen=pick(equal,Math.min(2,equal.length)),ids=new Set(chosen.map(q=>q.id));
   questions=shuffle([...chosen,...pick(pool.filter(q=>!ids.has(q.id)&&!equal.includes(q)),10-chosen.length)]);
  }
  else if(topic>=0)questions=pick(bank.filter(q=>tag(q,topic,level)),10);
  else{
   const selected=[],used=new Set(),n=topics[currentUnit].length;
   for(let t=0;t<n;t++){let q=pick(bank.filter(q=>tag(q,t,level)&&!used.has(q.id)),1)[0];if(q){selected.push(q);used.add(q.id)}}
   selected.push(...pick(bank.filter(q=>q.tags.some(t=>t.endsWith(':'+level))&&!used.has(q.id)),20-selected.length));questions=shuffle(selected);
  }
  qIndex=0;results=[];show('quiz');renderQuestion()
 }
 $('topicStart').onclick=launch;
 function diagram(d){
  if(d.type==='line'){
   let x=i=>28+344*i/d.den,marks=Array.from({length:d.den+1},(_,i)=>'<path d="M'+x(i)+' 56v14" stroke="#41698b" stroke-width="2"/>').join('');
   return '<svg viewBox="0 0 400 108" role="img" aria-label="0から1までの数直線。赤い点の位置を見よう"><path d="M28 63H372" stroke="#41698b" stroke-width="3"/>'+marks+'<circle cx="'+x(d.mark)+'" cy="49" r="7" fill="#e45d50"/><g font-size="16" fill="#315779" text-anchor="middle"><text x="28" y="91">0</text><text x="372" y="91">1</text></g></svg>';
  }
  if(d.type==='bar'){
   let max=Math.max(...d.values),ticks=max/d.step,top=18,base=178,scale=160/ticks;
   let grid=Array.from({length:ticks+1},(_,i)=>{let y=base-i*scale;return '<path d="M48 '+y+'H375" stroke="#b7cddd"/><text x="39" y="'+(y+5)+'" text-anchor="end" font-size="12" fill="#315779">'+i*d.step+'</text>'}).join('');
   let bars=d.values.map((v,i)=>{let h=v/d.step*scale,x=74+i*105;return '<rect x="'+x+'" y="'+(base-h)+'" width="50" height="'+h+'" rx="3" fill="#66b7c8" stroke="#3b859d"/><text x="'+(x+25)+'" y="200" text-anchor="middle" fill="#315779" font-size="15">'+esc(d.labels[i])+'</text>'}).join('');
   return '<svg viewBox="0 0 400 220" role="img" aria-label="曜日ごとの人数を表すぼうグラフ"><text x="10" y="15" fill="#315779" font-size="13">人</text>'+grid+bars+'</svg>';
  }return '';
 }
 const oldRender=renderQuestion;
 window.renderQuestion=function(){
  const q=questions[qIndex];if(!q)return;if(globalRun)currentUnit=q.bankUnit;oldRender();
  if(q.diagram){$('qVisual').hidden=false;$('qVisual').innerHTML=window.atlasDiagram(q.diagram)}
  $('quizUnit').textContent=units[currentUnit][0]+' ・ '+(topic<0?'単元のまとめ':q.skill)+' ・ '+['やさしい','ふつう','むずかしい'][level];
  $('qType').textContent=topic<0?'単元のまとめ': ['基本','標準','応用'][level];
  $('questionCount').textContent=(qIndex+1)+' / '+questions.length;$('progressBar').style.width=(qIndex+1)/questions.length*100+'%';
  try{let seen=new Set(JSON.parse(localStorage.getItem('park-seen-p4')||'[]'));seen.add(q.id);localStorage.setItem('park-seen-p4',JSON.stringify([...seen]))}catch{}
 };
 window.nextQuestion=function(){if(qIndex+1<questions.length){qIndex++;renderQuestion()}else showResults()};
 $('nextBtn').onclick=()=>nextQuestion();
 window.showResults=function(){
  const score=results.filter(r=>r.correct).length;$('scoreText').textContent=score+'/'+questions.length;
  $('correctTypes').textContent=new Set(results.filter(r=>r.correct).map(r=>r.skill)).size;
  $('typeBreakdown').innerHTML='';$('resultDetails').innerHTML=[...new Set(results.map(r=>r.skill))].map(k=>{let r=results.filter(x=>x.skill===k);return '<div class="status-item"><span>'+esc(k)+'</span><span>'+r.filter(x=>x.correct).length+'/'+r.length+'問正解</span></div>'}).join('');
  document.querySelector('#results h1').textContent=questions.length+'問、おつかれさま！';document.querySelector('#results .summary-grid .stat:last-child strong').textContent=questions.length;
  if(results.length===questions.length){let s=read();s.coins++;save(s);$('challengeReward').innerHTML='<strong>ガチャコインを1枚もらったよ！</strong><button class="primary" id="resultGacha">スタンプガチャへ</button>';$('resultGacha').onclick=()=>openCollection(currentUnit)}
  $('challengeReward').classList.add('show');show('results')
 };
 $('retryBtn').onclick=()=>globalRun?launchGlobal():launch();
 // Display a single, clear list of areas and their units.
 window.drawMap=function(){
  const s=read(),total=Object.values(s.owned).reduce((n,a)=>n+(Array.isArray(a)?a.length:0),0);
  $('stampCount').textContent='スタンプ '+Object.entries(s.owned).reduce((n,[u,ids])=>n+(catalog[u]?ids.filter(id=>catalog[u].some(x=>x.id===id)).length:0),0)+' / 1000';$('homeCollectionLabel').textContent='スタンプ帳をひらく →';
  $('regions').innerHTML='';$('regions').hidden=true;
  $('areaHeading').textContent='単元をえらぼう';$('showAllUnits').hidden=true;
  $('units').classList.add('atlas-unit-list');
  $('units').innerHTML=units.map((u,i)=>'<button class="unit-card" data-unit="'+i+'"><span class="unit-num">単元 '+(i+1)+'</span><strong>'+esc(u[0])+'</strong><span class="unit-tag">'+atlasPageLabel(i,0).split(' p.')[0]+'巻</span></button>').join('');
  document.querySelectorAll('[data-unit]').forEach(b=>b.onclick=()=>openUnit(+b.dataset.unit));
 };
 $('showAllUnits').onclick=()=>{selectedRegion=null;drawMap()};
 $('goMap').onclick=()=>{selectedRegion=null;drawMap();show('map')};$('backMap').onclick=()=>{drawMap();show('map')};$('resultMap').onclick=()=>{drawMap();show('map')};
 // Mixed practice draws from distinct units and records each answer in its own unit.
 function launchGlobal(){
  mode='parkGlobal';globalRun=true;topic=-1;level=1;
  questions=shuffle(Array.from({length:20},(_,i)=>i)).slice(0,10).map(u=>{
   let bank=parkBank.generateUnit(u),l=Math.floor(Math.random()*3);
   return {...pick(bank.filter(q=>q.tags.some(t=>t.endsWith(':'+l))),1)[0],bankUnit:u};
  });
  qIndex=0;results=[];show('quiz');renderQuestion()
 }
 window.startQuiz=function(m='regular'){
  if(m==='global'||m==='parkGlobal'){launchGlobal();return}
  topic=-1;level=m==='cbt'?2:1;launch()
 };
 $('globalChallenge').onclick=launchGlobal;
 // Count current and earlier answers without discarding saved history.
 window.drawHomeRecommendation=function(){
  let stats=units.map((_,i)=>{let rows=Object.values(window.progressStore.readUnit(i+1));return {i,a:rows.reduce((n,r)=>n+r.attempts,0),c:rows.reduce((n,r)=>n+r.correct,0)}});
  let weak=stats.filter(x=>x.a&&x.c<x.a).sort((a,b)=>a.c/a.a-b.c/b.a);
  recommendedUnit=(weak[0]||stats.slice().sort((a,b)=>a.a-b.a)[0]).i;
  $('homeRecommendationText').textContent=weak.length?'まちがえたことのある単元をもう一度練習しよう。':'自分のペースで単元を選んで練習しよう。';
  $('homeRecommendationLabel').textContent=units[recommendedUnit][0]+'に挑戦 →';
 };
 drawHomeRecommendation();
 $('homeRecommended').onclick=()=>openUnit(recommendedUnit);
 drawMap();
})();
