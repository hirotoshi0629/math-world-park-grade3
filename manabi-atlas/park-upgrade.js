(function(){
 const $=id=>document.getElementById(id), topics=window.parkCurriculum;
 const categories=['動物','鳥','昆虫','宇宙','野菜','スイーツ','料理','海の生き物','花','恐竜','宝石','乗り物','楽器','果物','森の生き物','幻獣','文房具','工事車両','伝説の生き物','パン'];
 const rarity=['ノーマル','レア','レジェンド'], esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const read=()=>{try{let s=JSON.parse(localStorage.getItem('park-collection-v3')||'null');if(s)return s;
  const old=JSON.parse(localStorage.getItem('park-collection-v2')||'{}');s={coins:Math.max(0,+old.coins||0),owned:{},draws:0};localStorage.setItem('park-collection-v3',JSON.stringify(s));return s
 }catch{return {coins:0,owned:{},draws:0}}};
 const save=s=>{try{localStorage.setItem('park-collection-v3',JSON.stringify(s))}catch{}};
 // Keep all original IDs and the rarity assigned to each illustration.
 const catalog=window.parkStampCatalog.catalog;
 const rewards=window.atlasRewardRules, stampLevels=catalog.map(rewards.stampLevels);
 let gachaLevel=0,sessionReward=null;
 let page=0,filter=0,topic=null,level=0,collectionUnit=0,globalRun=false;
 const progressKey='atlas-difficulty-v1';
 const levelNames=['やさしい','ふつう','むずかしい'];
 function readLevels(){
  try {const v=JSON.parse(localStorage.getItem(progressKey)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}} catch{return {}}
 }
 function levelKey(u,t){return u+':'+t}
 function levelRecord(u,t){
  const raw=readLevels()[levelKey(u,t)]||{};
  return {unlocked:2,scores:Array.isArray(raw.scores)?raw.scores:[null,null,null]};
 }
 function saveLevelResult(u,t,l,correct,total){
  if(!Number.isInteger(u)||!Number.isInteger(t)||l<0||l>2||!total)return false;
  const all=readLevels(),r=levelRecord(u,t);
  r.scores[l]=[correct,total];
  r.unlocked=2;
  all[levelKey(u,t)]=r;
  try{localStorage.setItem(progressKey,JSON.stringify(all))}catch{}
  return false;
 }
 function updateLevelButtons(){
  const r=topic===null?{unlocked:0,scores:[]}:levelRecord(currentUnit,topic);
  document.querySelectorAll('[data-level]').forEach(b=>{
   const l=+b.dataset.level;
   b.disabled=topic===null;
   b.classList.toggle('chosen',l===level);
   b.setAttribute('aria-pressed',String(l===level));
   b.title=b.disabled?'先に学びたい内容を選んでください':'';
  });
  const status=$('levelProgress');
  if(status)status.textContent=topic===null?'学びたい内容を選んでください。':levelNames.map((name,l)=>{
   const score=r.scores[l],pct=Array.isArray(score)&&score[1]?Math.round(score[0]/score[1]*100)+'％':'未挑戦';
   return name+'：'+pct;
  }).join('　・　');
 }
 // Keep each rarity together in the catalogue, independent of image position.
 const sorted=u=>[...catalog[u]].sort((a,b)=>a.rarity-b.rarity||a.id-b.id);
 // The previous edition used HD sheets for a subset of the original IDs.
 // Retain those exact mappings and use the full 100-cell sheet for the rest.
 const previousIds=catalog.map(items=>{
  const selected=[];
  for(let r=0;r<3;r++){
   const pool=items.filter(x=>x.rarity===r),count=Math.min(pool.length,[25,15,10][r]);
   for(let i=0;i<count;i++)selected.push(pool[Math.floor(i*pool.length/count)].id);
  }
  return selected.sort((a,b)=>a-b);
 });
 function stampImage(u,id){
  const oldIndex=previousIds[u].indexOf(id);
  if(oldIndex>=0){
   const group=Math.floor(oldIndex/9),cell=oldIndex%9;
   return {url:'assets/stamps-hd/u'+(u+1)+'g'+group+'.webp?v=hd-1',x:(cell%3)*50,y:Math.floor(cell/3)*50,size:300};
  }
  const remaining=Array.from({length:100},(_,i)=>i).filter(i=>!previousIds[u].includes(i));
  const index=remaining.indexOf(id),group=Math.floor(index/25),cell=index%25;
  return {url:'assets/stamps-sharp/u'+(u+1)+'h'+group+'.webp?v=sharp-2',x:(cell%5)*25,y:Math.floor(cell/5)*25,size:500};
 }
 function art(u,id){
  const a=stampImage(u,id);
  const columns=a.size===300?3:5;
  const x=Math.round(a.x*(columns-1)/100),y=Math.round(a.y*(columns-1)/100);
  const src=new URL(a.url,document.baseURI).href;
  return '<span class="collect-art stamp-crop" aria-hidden="true"><img src="'+esc(src)+'" alt="" decoding="async" style="width:'+(columns*100)+'%;height:'+(columns*100)+'%;left:'+(-100*x)+'%;top:'+(-100*y)+'%"></span>';
 }
 function mystery(){return '<span class="collect-art mystery" aria-hidden="true">?</span>'}
 function collection(){
  const s=read(),u=collectionUnit,owned=(s.owned[u]||[]).filter(id=>catalog[u].some(x=>x.id===id)),items=sorted(u).filter(x=>filter===0||x.rarity===filter-1);
  const pages=Math.ceil(items.length/20);page=Math.max(0,Math.min(page,pages-1));
  const balances=rewards.balances(s);
  $('coinBalances').innerHTML=rewards.coinNames.map((n,i)=>esc(n)+' <strong>'+balances[i]+'</strong>').join('　・　')+'　・　集めた数 <strong>'+owned.length+' / 100</strong>';
  const available=catalog[u].filter(x=>stampLevels[u][x.id]===gachaLevel&&!owned.includes(x.id)).length;
  $('gachaPoolInfo').textContent=rewards.names[gachaLevel]+'のスタンプ　残り '+available+'種類';
  $('collectionGrid').innerHTML=items.slice(page*20,page*20+20).map(item=>{
   let has=owned.includes(item.id),tag=has?'button':'div';return '<'+tag+(has?' type="button" data-stamp="'+item.id+'" aria-label="'+esc(item.name)+'を大きく見る"':'')+' class="collect-card '+(has?'owned':'locked')+'">'+(has?art(u,item.id):mystery())+'<strong>'+(has?esc(item.name):'未発見')+'</strong><small>'+rarity[item.rarity]+' ・ '+rewards.names[stampLevels[u][item.id]]+'</small>'+(has?'<span class="stamp-zoom-label">大きく見る</span>':'')+'</'+tag+'>'
  }).join('');
  $('collectionGrid').querySelectorAll('button[data-stamp]').forEach(b=>{b.onclick=()=>showStamp(Number(b.dataset.stamp),b)});
  $('stampPage').textContent=(page+1)+' / '+pages;$('stampPrev').disabled=page===0;$('stampNext').disabled=page>=pages-1;
  $('drawStamp').disabled=balances[gachaLevel]<1||available===0;
  $('drawStamp').textContent=available===0?'この難しさのスタンプは収集済み':balances[gachaLevel]<1?'コインが足りません':'ガチャを1回まわす';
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
  const artwork=detail.querySelector('.stamp-detail-art');
  artwork.innerHTML=art(collectionUnit,id);
  artwork.setAttribute('aria-label',item.name);
  detail.querySelector('h2').textContent=item.name;
  detail.querySelector('p').textContent=categories[collectionUnit]+' ・ '+rarity[item.rarity]+' ・ '+rewards.names[stampLevels[collectionUnit][id]];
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
 function openCollection(u=0){collectionUnit=u;page=0;filter=0;gachaLevel=0;$('gachaLevel').value='0';$('collectionUnit').value=String(u);$('drawResult').innerHTML='';collection();show('collectionScreen')}
 // The draw is saved before the animation starts so refreshing cannot spend a coin twice.
 const gachaStage=document.createElement('div');
 gachaStage.className='gacha-stage';gachaStage.hidden=true;
 gachaStage.innerHTML=`<div class="gacha-panel" role="dialog" aria-modal="true" aria-labelledby="gachaTitle" tabindex="-1">
  <h2 id="gachaTitle">ガチャをまわすよ！</h2>
  <p class="gacha-status" role="status" aria-live="polite">ガラガラ…</p>
  <svg class="gacha-machine" viewBox="0 0 320 250" role="img" aria-label="ハンドルが回るカプセルガチャ">
   <defs>
    <linearGradient id="gachaBody" x2="0" y2="1"><stop stop-color="#79c9de"/><stop offset="1" stop-color="#317cab"/></linearGradient>
    <linearGradient id="gachaGlass" x2="1" y2="1"><stop stop-color="#ffffff" stop-opacity=".8"/><stop offset="1" stop-color="#9dddf3" stop-opacity=".35"/></linearGradient>
   </defs>
   <ellipse cx="156" cy="237" rx="113" ry="8" fill="#b7cee1"/>
   <path d="M61 139 Q61 130 75 130 H212 Q225 130 225 145 L233 218 Q233 231 220 231 H65 Q50 231 52 218Z" fill="url(#gachaBody)" stroke="#326b90" stroke-width="3"/>
   <path d="M75 151 H211 L219 181 H66Z" fill="#f5c75f" stroke="#ad8039" stroke-width="2"/>
   <rect x="104" y="187" width="76" height="32" rx="9" fill="#204d6d" stroke="#a5def1" stroke-width="3"/>
   <g>
    <path d="M98 27 L184 27 216 63 216 115 184 151 98 151 67 115 67 63Z" fill="#d4eff7" stroke="#4387a6" stroke-width="4"/>
    <g class="gacha-drum" stroke="#457791" stroke-width="2">
     <g transform="translate(108 55) rotate(-24)"><circle r="17" fill="#ff9b81"/><path d="M-16 0H16" stroke="#ab5e53"/></g>
     <g transform="translate(156 51) rotate(32)"><circle r="16" fill="#ffe080"/><path d="M-15 0H15"/></g>
     <g transform="translate(187 83) rotate(-20)"><circle r="17" fill="#8ad1ab"/><path d="M-16 0H16"/></g>
     <g transform="translate(139 85) rotate(22)"><circle r="19" fill="#b9a2e8"/><path d="M-18 0H18"/></g>
     <g transform="translate(90 94) rotate(-38)"><circle r="15" fill="#79bdf0"/><path d="M-14 0H14"/></g>
     <g transform="translate(115 123) rotate(20)"><circle r="17" fill="#ffb46e"/><path d="M-16 0H16"/></g>
     <g transform="translate(161 121) rotate(-22)"><circle r="17" fill="#ef91ad"/><path d="M-16 0H16"/></g>
     <g transform="translate(193 119) rotate(32)"><circle r="13" fill="#ffe080"/><path d="M-12 0H12"/></g>
    </g>
   </g>
   <path d="M98 27 L184 27 216 63 216 115 184 151 98 151 67 115 67 63Z" fill="url(#gachaGlass)" stroke="#4387a6" stroke-width="3"/>
   <path d="M82 66 L102 39 H130 M77 76 V94" stroke="white" stroke-width="5" stroke-linecap="round" opacity=".85" fill="none"/>
   <circle cx="247" cy="113" r="14" fill="#dfebf1" stroke="#507b94" stroke-width="3"/>
   <g class="gacha-crank"><path d="M247 113 L276 93" stroke="#52768d" stroke-width="9" stroke-linecap="round"/><circle cx="278" cy="91" r="12" fill="#f3b653" stroke="#a77532" stroke-width="3"/></g>
   <g class="gacha-capsule"><g transform="translate(142 201) rotate(-18)">
    <path class="gacha-shell-bottom" d="M-15 0 A15 15 0 0 0 15 0Z" fill="#ffe085" stroke="#9d7838" stroke-width="2"/>
    <path class="gacha-shell-top" d="M-15 0 A15 15 0 0 1 15 0Z" fill="#f39b79" stroke="#9d7838" stroke-width="2"/>
    <path class="gacha-shell-top" d="M-9 -6 Q-5 -12 1 -12" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/>
   </g></g>
  </svg>
  <div class="gacha-result" hidden></div>
  <div class="gacha-actions"><button type="button" class="quiet gacha-skip">演出をとばす</button><button type="button" class="primary gacha-close" hidden>スタンプ帳にもどる</button></div>
 </div>`;
 // Each capsule tumbles independently inside the glass.
 const drum=gachaStage.querySelector('.gacha-drum');
 const ns='http://www.w3.org/2000/svg';
 const machine=gachaStage.querySelector('.gacha-machine');
 const shine=document.createElementNS(ns,'radialGradient');
 shine.id='gachaBallShine';shine.setAttribute('cx','32%');shine.setAttribute('cy','24%');shine.setAttribute('r','70%');
 shine.innerHTML='<stop stop-color="white" stop-opacity=".85"/><stop offset=".45" stop-color="white" stop-opacity=".08"/><stop offset="1" stop-color="#17446a" stop-opacity=".22"/>';
 machine.querySelector('defs').appendChild(shine);
 const clip=document.createElementNS(ns,'clipPath');
 clip.id='gachaGlassClip';
 const clipShape=document.createElementNS(ns,'path');
 clipShape.setAttribute('d','M98 27 L184 27 216 63 216 115 184 151 98 151 67 115 67 63Z');
 clip.appendChild(clipShape);machine.querySelector('defs').appendChild(clip);
 drum.setAttribute('clip-path','url(#gachaGlassClip)');
 Array.from(drum.children).forEach((capsule,i)=>{
  const mover=document.createElementNS(ns,'g');
  mover.setAttribute('class','gacha-ball');
  const dx=[19,-23,13,-17,21,-12,16,-20][i],dy=[18,14,-16,20,-12,-20,-17,-13][i];
  mover.style.setProperty('--dx',dx+'px');mover.style.setProperty('--dy',dy+'px');
  mover.style.setProperty('--turn',(i%2?-1:1)*(100+i*23)+'deg');
  mover.style.setProperty('--speed',(.48+i*.071)+'s');
  mover.style.setProperty('--delay',(-i*.093)+'s');
  const pos=capsule.getAttribute('transform').match(/translate\(([^)]+)\)/)[1].split(' ');
  mover.style.setProperty('--cx',pos[0]+'px');mover.style.setProperty('--cy',pos[1]+'px');
  const gloss=document.createElementNS(ns,'circle');
  gloss.setAttribute('r',capsule.querySelector('circle').getAttribute('r'));gloss.setAttribute('fill','url(#gachaBallShine)');gloss.setAttribute('stroke','none');
  capsule.appendChild(gloss);
  drum.insertBefore(mover,capsule);mover.appendChild(capsule);
 });
 const sparks=document.createElement('div');sparks.className='gacha-sparks';sparks.setAttribute('aria-hidden','true');
 for(let i=0;i<22;i++){
  const spark=document.createElement('i');spark.style.setProperty('--angle',(i*360/22)+'deg');
  spark.style.setProperty('--distance',(85+(i%4)*22)+'px');spark.style.setProperty('--delay',(i%5*35)+'ms');
  sparks.appendChild(spark);
 }
 gachaStage.querySelector('.gacha-panel').appendChild(sparks);
 document.body.appendChild(gachaStage);
 const gachaPanel=gachaStage.querySelector('.gacha-panel'),gachaSkip=gachaStage.querySelector('.gacha-skip'),gachaClose=gachaStage.querySelector('.gacha-close');
 let gachaRun=null;
 function revealGacha(){
  if(!gachaRun||gachaRun.revealed)return;
  const run=gachaRun;run.revealed=true;clearTimeout(run.drop);clearTimeout(run.open);clearTimeout(run.reveal);
  gachaStage.className='gacha-stage revealed';gachaStage.dataset.rarity=String(run.item.rarity);
  gachaStage.querySelector('#gachaTitle').textContent='スタンプを発見！';
  gachaStage.querySelector('.gacha-status').textContent=rarity[run.item.rarity]+' のスタンプが出たよ。';
  const result=gachaStage.querySelector('.gacha-result');
  result.innerHTML=art(run.u,run.item.id)+'<strong>'+esc(run.item.name)+'</strong><span class="gacha-rarity">'+rarity[run.item.rarity]+'</span>';
  result.hidden=false;gachaSkip.hidden=true;gachaClose.hidden=false;
  $('drawResult').innerHTML=art(run.u,run.item.id)+'<strong>'+esc(run.item.name)+'　'+rarity[run.item.rarity]+' を発見！</strong>';
  tone(true);gachaClose.focus();
 }
 function closeGacha(){
  if(!gachaRun)return;
  if(!gachaRun.revealed){revealGacha();return}
  gachaStage.hidden=true;document.body.style.overflow=gachaRun.overflow;
  gachaRun=null;($('drawStamp').disabled?$('collectionUnit'):$('drawStamp')).focus();
 }
 gachaSkip.onclick=revealGacha;gachaClose.onclick=closeGacha;
 document.addEventListener('keydown',e=>{
  if(gachaStage.hidden)return;
  if(e.key==='Escape'){e.preventDefault();closeGacha()}
  if(e.key==='Tab'){e.preventDefault();(gachaRun?.revealed?gachaClose:gachaSkip).focus()}
 });
 function drawStamp(){
  if(gachaRun)return;
  const s=read(),u=collectionUnit,owned=s.owned[u]||[],left=catalog[u].filter(x=>!owned.includes(x.id)&&stampLevels[u][x.id]===gachaLevel);
  if(!left.length||!rewards.spend(s,gachaLevel))return;
  let weights=left.map(x=>[6,3,1][x.rarity]),p=Math.random()*weights.reduce((a,b)=>a+b,0),i=0;
  while(i<weights.length-1&&p>=weights[i]){p-=weights[i];i++}
  let item=left[i];s.draws=(Number(s.draws)||0)+1;s.owned[u]=[...owned,item.id];save(s);filter=0;page=Math.floor(sorted(u).findIndex(x=>x.id===item.id)/20);collection();
  $('drawResult').innerHTML='';
  gachaStage.className='gacha-stage spinning';delete gachaStage.dataset.rarity;
  gachaStage.querySelector('#gachaTitle').textContent='ガチャをまわすよ！';
  gachaStage.querySelector('.gacha-status').textContent='ガラガラ…';
  gachaStage.querySelector('.gacha-result').hidden=true;
  gachaSkip.hidden=false;gachaClose.hidden=true;
  const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  gachaRun={u,item,revealed:false,overflow:document.body.style.overflow};
  gachaStage.hidden=false;document.body.style.overflow='hidden';gachaSkip.focus();
  gachaRun.drop=setTimeout(()=>{
   if(!gachaRun||gachaRun.revealed)return;
   gachaStage.className='gacha-stage dropped';
   gachaStage.querySelector('.gacha-status').textContent='カプセルが出てきたよ！';
  },reduced?100:2500);
  gachaRun.open=setTimeout(()=>{
   if(!gachaRun||gachaRun.revealed)return;
   gachaStage.className='gacha-stage dropped opening';
   gachaStage.querySelector('.gacha-status').textContent='カプセルを開くよ…';
  },reduced?150:3150);
  gachaRun.reveal=setTimeout(revealGacha,reduced?200:3700);
 }
 $('legacyPanel')?.remove();$('stampBook').hidden=true;
 $('collectionUnit').innerHTML=units.map((u,i)=>'<option value="'+i+'">'+(i+1)+'. '+esc(u[0])+' ・ '+categories[i]+'</option>').join('');
 $('collectionUnit').onchange=()=>{collectionUnit=+$('collectionUnit').value;page=0;filter=0;$('drawResult').innerHTML='';collection()};
 $('collectionGrid').insertAdjacentHTML('beforebegin','<div class="level-buttons rarity-filters">'+['すべて','ノーマル','レア','レジェンド'].map((x,i)=>'<button class="quiet" data-rarity="'+i+'">'+x+'</button>').join('')+'</div>');
 document.querySelectorAll('[data-rarity]').forEach(b=>b.onclick=()=>{filter=+b.dataset.rarity;page=0;collection()});
 $('stampPrev').onclick=()=>{page--;collection()};$('stampNext').onclick=()=>{page++;collection()};
 $('gachaLevel').onchange=()=>{gachaLevel=Number($('gachaLevel').value);collection()};
 $('drawStamp').onclick=drawStamp;$('collectionBack').onclick=()=>{drawMap();show('map')};
 $('homeCollection').onclick=()=>openCollection();$('openCollection').onclick=()=>openCollection();
 const oldOpen=window.openUnit;
 document.querySelector('#unit .mode-grid').outerHTML='<div class="level-panel"><h2>むずかしさをえらぼう</h2><div class="level-buttons">'+['やさしい','ふつう','むずかしい'].map((x,i)=>'<button class="quiet" data-level="'+i+'">'+x+'</button>').join('')+'</div><p id="levelProgress" role="status"></p><p>えらんだ内容　<strong id="topicChosen">まだえらんでいません</strong></p><button class="primary" id="topicStart" disabled>問題にチャレンジ</button><button class="quiet" id="unitGacha">この単元のスタンプ帳</button></div>';
 function chooseTopic(i){topic=i;document.querySelectorAll('[data-topic]').forEach(b=>b.classList.toggle('chosen',+b.dataset.topic===i));$('topicChosen').textContent=i<0?'単元のまとめ（20問）':topics[currentUnit][i][0];$('topicStart').disabled=false;level=0;updateLevelButtons()}
 window.openUnit=function(u){
  currentUnit=u;topic=null;level=0;$('unitSymbol').innerHTML=icon(units[u][1]);$('unitRegion').textContent='';$('unitTitle').textContent=(u+1)+'. '+units[u][0];$('unitDesc').textContent='学びたい内容とむずかしさをえらぼう。';
  $('skillList').innerHTML=topics[u].map(([name],i)=>'<button class="topic-btn" data-topic="'+i+'">'+esc(name)+'<span class="topic-page">'+esc(atlasPageLabel(u,i))+'</span></button>').join('')+'<button class="topic-btn" data-topic="-1">単元のまとめ（20問）</button>';
  document.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>chooseTopic(+b.dataset.topic));$('topicChosen').textContent='まだえらんでいません';$('topicStart').disabled=true;
  updateLevelButtons();show('unit')
 };
 document.querySelectorAll('[data-level]').forEach(b=>b.onclick=()=>{const l=+b.dataset.level;if(topic===null)return;level=l;updateLevelButtons()});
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
  mode='park4';globalRun=false;
  if(topic===null)return;
  const bank=[...parkBank.generateUnit(currentUnit),...atlasReasoning.generate(currentUnit)];
  const pool=bank.filter(q=>topic<0?q.tags.some(t=>t.endsWith(':'+level)):tag(q,topic,level));
  const selected=[],used=new Set();
  const take=q=>{if(q&&!used.has(q.id)){selected.push(q);used.add(q.id)}};
  const reasoning=pool.filter(q=>q.reasoning);
  const required=topic<0?5:level===2?3:0;
  // In a summary, spread reasoning questions across different topics first.
  if(topic<0){
   const order=shuffle([...new Set(reasoning.map(q=>q.topic))]);
   for(const t of order){if(selected.length>=required)break;take(pick(reasoning.filter(q=>q.topic===t),1)[0])}
  }else{
   for(const q of pick(reasoning,required))take(q);
  }
  if(selected.length<required)for(const q of pick(reasoning.filter(q=>!used.has(q.id)),required-selected.length))take(q);
  const ordinary=pool.filter(q=>!q.reasoning);
  // Preserve the fraction comparison equality practice in topic sessions.
  if(currentUnit===15&&topic===4){
   const equal=ordinary.filter(q=>q.choices?.find(c=>c[0]===q.answer)?.[1]==='＝');
   for(const q of pick(equal,Math.min(2,equal.length)))take(q);
  }
  if(topic<0){
   for(let t=0;t<topics[currentUnit].length;t++){
    if(selected.some(q=>tag(q,t,level)))continue;
    take(pick(ordinary.filter(q=>tag(q,t,level)&&!used.has(q.id)),1)[0]);
   }
  }
  const count=topic<0?20:10;
  for(const q of pick(ordinary.filter(q=>!used.has(q.id)),count-selected.length))take(q);
  questions=shuffle(selected);
  qIndex=0;results=[];sessionReward=null;show('quiz');renderQuestion()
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
  const score=results.filter(r=>r.correct).length;const newlyUnlocked=!globalRun&&results.length===questions.length&&saveLevelResult(currentUnit,topic,level,score,questions.length);$('scoreText').textContent=score+'/'+questions.length;
  $('correctTypes').textContent=new Set(results.filter(r=>r.correct).map(r=>r.skill)).size;
  $('typeBreakdown').innerHTML='';$('resultDetails').innerHTML=[...new Set(results.map(r=>r.skill))].map(k=>{let r=results.filter(x=>x.skill===k);return '<div class="status-item"><span>'+esc(k)+'</span><span>'+r.filter(x=>x.correct).length+'/'+r.length+'問正解</span></div>'}).join('');
  document.querySelector('#results h1').textContent=questions.length+'問、おつかれさま！';document.querySelector('#results .summary-grid .stat:last-child strong').textContent=questions.length;
  if(results.length===questions.length){
   if(sessionReward===null){
    sessionReward=rewards.reward(score,questions.length,topic<0&&!globalRun);
    if(sessionReward){const s=read();rewards.credit(s,level,sessionReward);save(s)}
   }
   const amount=sessionReward;
   $('challengeReward').innerHTML=amount
    ?'<strong>'+rewards.coinNames[level]+'を'+amount+'枚もらったよ！</strong><button class="primary" id="resultGacha">スタンプガチャへ</button>'
    :'<strong>今回はコインはありません。</strong><p>正答率70％以上でコインがもらえるよ。解説を見て、もう一度挑戦しよう。</p>';
   if(amount)$('resultGacha').onclick=()=>{openCollection(currentUnit);gachaLevel=level;$('gachaLevel').value=String(level);collection()};
  }
  $('challengeReward').classList.add('show');show('results')
 };
 $('retryBtn').onclick=()=>globalRun?launchGlobal():launch();
 // Display a single, clear list of areas and their units.
 window.drawMap=function(){
  const s=read(),total=Object.values(s.owned).reduce((n,a)=>n+(Array.isArray(a)?a.length:0),0);
  $('stampCount').textContent='スタンプ '+Object.entries(s.owned).reduce((n,[u,ids])=>n+(catalog[u]?ids.filter(id=>catalog[u].some(x=>x.id===id)).length:0),0)+' / '+catalog.reduce((n,c)=>n+c.length,0);$('homeCollectionLabel').textContent='スタンプ帳をひらく →';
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
  mode='parkGlobal';globalRun=true;topic=-1;level=0;
  questions=shuffle(Array.from({length:20},(_,i)=>i)).slice(0,10).map(u=>{
   let bank=parkBank.generateUnit(u),l=0;
   return {...pick(bank.filter(q=>q.tags.some(t=>t.endsWith(':'+l))),1)[0],bankUnit:u};
  });
  qIndex=0;results=[];sessionReward=null;show('quiz');renderQuestion()
 }
 window.startQuiz=function(m='regular'){
  if(m==='global'||m==='parkGlobal'){launchGlobal();return}
  topic=-1;level=0;launch()
 };
 $('globalChallenge').onclick=launchGlobal;
 $('homeChallenge').onclick=launchGlobal;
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
