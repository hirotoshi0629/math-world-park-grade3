// Grade 3 length practice. All measurements describe a concrete object or route.
(function(root){
 const originalBank=root.parkBank.generateUnit, originalReason=root.atlasReasoning?.generate||(()=>[]);
 const names=root.parkCurriculum[7].map(x=>x[0]);
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const svg=(h,body,label)=>'<svg viewBox="0 0 400 '+h+'" role="img" aria-label="'+esc(label)+'">'+body+'</svg>';
 const txt=(x,y,s,size=15)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="#294e6c">'+esc(s)+'</text>';
 const path=(d,color='#527b98',w=2)=>'<path d="'+d+'" stroke="'+color+'" stroke-width="'+w+'" fill="none"/>';
 const oldDiagram=root.atlasDiagram;
 // Enlarge the actual vector drawing for close reading, including on touch screens.
 if(typeof document!=='undefined'){
  document.addEventListener('click',function(event){
   const button=event.target.closest?.('.length-zoom');
   if(!button)return;
   const drawing=button.previousElementSibling;
   if(!drawing?.matches('svg.length-measure-diagram'))return;
   let dialog=document.getElementById('length-zoom-dialog');
   if(!dialog){
    dialog=document.createElement('dialog');
    dialog.id='length-zoom-dialog';
    dialog.style.cssText='width:min(94vw,1000px);max-width:94vw;border:2px solid #b7d5e5;border-radius:18px;padding:18px;background:#f2f8fc;color:#294e6c';
    dialog.innerHTML='<div style="display:flex;justify-content:flex-end;margin-bottom:12px"><button type="button" class="quiet">閉じる</button></div><div class="length-zoom-content"></div>';
    dialog.querySelector('button').addEventListener('click',()=>dialog.close());
    document.body.appendChild(dialog);
   }
   const copy=drawing.cloneNode(true);
   copy.style.cssText='display:block;width:100%;height:auto;max-height:70vh';
   dialog.querySelector('.length-zoom-content').replaceChildren(copy);
   if(typeof dialog.showModal==='function')dialog.showModal();
  });
 }
 root.atlasDiagram=function(d){
  if(!d)return '';
  if(d.type==='lengthString'){
   const max=50, X=v=>30+540*v/max;
   let s='<rect x="30" y="100" width="540" height="65" rx="4" fill="#fff0b9" stroke="#b89542"/>';
   for(let i=0;i<=max;i++){
    const x=X(i),major=i%10===0,mid=i%5===0;
    s+=path('M'+x+' 100v'+(major?33:mid?25:15),'#82652d',major?2:mid?1.6:1.1);
    if(mid)s+=txt(x,156,i,20);
   }
   if(d.second!=null){
    s+=txt(150,22,'赤いひも',19)+path('M'+X(0)+' 39H'+X(d.length),'#bf604c',7);
    s+=txt(150,65,'青いひも',19)+path('M'+X(0)+' 82H'+X(d.second),'#378bad',7);
   }else{
    s+=txt(150,45,'ひも',20)+path('M'+X(0)+' 76H'+X(d.length),'#bf604c',7);
   }
   s+='<path d="M30 35V100" stroke="#347794" stroke-width="2" stroke-dasharray="4 4"/>';
   s+=txt(570,190,'cm',18);
   return '<svg class="length-measure-diagram" viewBox="0 0 600 198" role="img" aria-label="ひもの左はしを巻き尺の0cmに合わせた図。右はしの目盛りを読みます。">'+s+'</svg><button type="button" class="length-zoom">図を大きく見る</button>';
  }
  if(d.type==='lengthTape'){
   const {start,end,mark}=d,span=end-start,x=v=>25+350*(v-start)/span;
   let s='<rect x="25" y="42" width="350" height="45" rx="3" fill="#fff0b9" stroke="#b89542"/>';
   for(let v=start;v<=end;v+=10){
    let X=x(v),major=v%100===0;
    s+=path('M'+X+' 42v'+(major?24:13),'#82652d',major?2:1);
    if(major)s+=txt(X,80,(v/100)+'m',13);
   }
   if(mark!=null)s+='<path d="M'+x(mark)+' 35v-15" stroke="#d95449" stroke-width="3"/><circle cx="'+x(mark)+'" cy="15" r="5" fill="#d95449"/>';
   return svg(103,s,'まきじゃくの目盛り。赤い印の位置を読みます。');
  }
  if(d.type==='lengthRoute'){
   let s=path('M55 150H215V30','#bedee7',10)+path('M55 150H215V30','#52849a',2);
   s+=path('M55 150L215 30','#dc6656',2)+path('M202 150V137H215','#52849a',1.5);
   [[55,150,'家'],[215,150,'公園'],[215,30,'学校']].forEach(([x,y,n])=>{s+='<circle cx="'+x+'" cy="'+y+'" r="5" fill="#347794"/>'+txt(x,y===30?17:y+19,n,13)});
   s+=txt(135,140,d.a+'m',13)+txt(266,91,d.b+'m',13)+txt(104,71,'直線 '+d.direct+'m',13);
   return svg(175,s,'家から公園を通って学校へ行く道と直線');
  }
  if(d.type==='lengthObject'){
   const {name,start,end}=d, x=v=>30+340*v/200;
   let s=txt(200,20,name,15)+'<rect x="'+x(start)+'" y="32" width="'+(x(end)-x(start))+'" height="18" rx="4" fill="#79bdcc"/>';
   s+='<rect x="30" y="55" width="340" height="35" fill="#fff0b9" stroke="#b89542"/>';
   for(let i=0;i<=200;i+=10){s+=path('M'+x(i)+' 55v'+(i%50===0?16:8),'#82652d',1);if(i%50===0)s+=txt(x(i),85,i,12)}
   s+=txt(370,108,'cm',12);
   return svg(118,s,name+'とまきじゃく。単位はcm');
  }
  return oldDiagram(d);
 };
 let cache;
 function build(){
  if(cache)return cache;
  const out=[];
  function add(t,l,f,p,a,e,h,unit='',diagram=null,opts=null,reasoning=false){
   let answer=String(a),choices;
   if(opts){
    let options=[...new Set([answer,...opts].map(String))];
    if(options.length!==4)throw Error('Length choices must be distinct: '+p);
    let shift=(out.length*7+t+l)%4;options=options.slice(shift).concat(options.slice(0,shift));
    choices=options.map((v,i)=>['ABCD'[i],v]);answer=choices.find(c=>c[1]===answer)[0];
   }
   out.push({id:'length-v1-'+out.length,topic:t,level:l,skill:names[t],tags:reasoning?[t+':0',t+':1',t+':2']:[t+':'+l],family:'length-'+t+'-'+f+'-'+l,kind:reasoning?'cbt':['basic','applied','cbt'][l],reasoning,prompt:p,answer,explain:e,hint:h,unit,diagram,...(choices?{choices}:{})});
  }
  for(let i=0;i<16;i++){
   let m=2+i%8,cm=10*(1+Math.floor(i/2)),v=m*100+cm;
   for(let l=0;l<3;l++){
    if(l===0){
     add(0,l,'tool'+i%3,['教室の横の長さ','木の幹のまわりの長さ','体育館の壁の長さ'][i%3]+'を一度に' +(i%3===1?'曲がりに沿って':'')+'はかるとき、使いやすい道具はどれですか。','まきじゃく','長いところや曲がったところには、まきじゃくが便利です。','30cmや1mのものさしより長いところも、まきじゃくなら続けてはかれます。','',null,['30cmものさし','1mものさし','三角じょうぎ']);
     let n=10+(i*3)%37;
     add(0,l,'zero',i%2?'ひもの左はしをまきじゃくの0に合わせました。ひもの長さは何cmですか。':'まきじゃくでひもの長さをはかりました。図のひもは何cmですか。',n,'0からひもの右はしまでの目盛りを読みます。','右はしがどの目盛りに合っているか見よう。','cm',{type:'lengthString',length:n});
    }else if(l===1){
     add(0,l,'read', 'まきじゃくの赤い印は何m何cmですか。',m+'m'+cm+'cm','赤い印は'+m+'m'+cm+'cmの位置です。','1mの間は10cmずつに分かれています。','',{type:'lengthTape',start:(m-1)*100,end:(m+2)*100,mark:v});
     let n=15+(i*5)%33;
     add(0,l,'zero',i%2?'ひもの左はしをまきじゃくの0に合わせました。ひもの長さは何cmですか。':'ひものはしをまきじゃくの0に合わせてはかりました。図のひもは何cmですか。',n,'0からひもの右はしまでを読みます。','1cmずつの目盛りを数えよう。','cm',{type:'lengthString',length:n});
    }else{
     let n=30+(i*3)%19,second=10+(i*5)%19;
     if(i%8===0){
      let start=10+10*(i%5),end=start+60+10*(i%4);
      add(0,l,'offset','図のひもの長さは何cmですか。',end-start,end+'－'+start+'＝'+(end-start)+'です。','右はしの目盛りから左はしの目盛りをひこう。','cm',{type:'lengthObject',name:'ひも',start,end});
     }else{
      add(0,l,'zero','赤いひもは青いひもより何cm長いですか。',Math.abs(n-second),Math.max(n,second)+'－'+Math.min(n,second)+'＝'+Math.abs(n-second)+'です。','どちらが長いか、右はしの目盛りをくらべよう。','cm',{type:'lengthString',length:Math.max(n,second),second:Math.min(n,second)});
     }
    }
    let km=1+i%5,rest=100*(1+i%9),total=km*1000+rest;
    if(l===0)add(1,l,'km',''+km+'kmは何mですか。',km*1000,'1km＝1000mです。','1000mがいくつ分か考えよう。','m');
    if(l===1)add(1,l,'convert',km+'km'+rest+'mは何mですか。',total,'kmをmに直してから足します。','まず'+km+'kmをmに直そう。','m');
    if(l===2)add(1,l,'reverse',total+'mをkmとmで表しましょう。',km+'km'+rest+'m','1000mを1kmにまとめます。','1000mのまとまりと、残りのmに分けよう。');
    let a=120+10*i,b=80+10*(i%7);
    if(l===0)add(2,l,'sum','赤いテープは'+a+'cm、青いテープは'+b+'cmです。2本をつなぐと何cmですか。',a+b,a+'＋'+b+'＝'+(a+b)+'です。','2本の長さを足そう。','cm');
    if(l===1)add(2,l,'diff','学校から公園まで'+(a*3)+'m、学校から図書館まで'+b+'mです。道のりは公園のほうが何m長いですか。',a*3-b,(a*3)+'－'+b+'＝'+(a*3-b)+'です。','長い道のりから短い道のりをひこう。','m');
    if(l===2)add(2,l,'mixed','リボンが'+(1+i%3)+'m'+(i%8+1)*10+'cmあります。'+(i%5+1)*10+'cm使いました。残りは何cmですか。',(1+i%3)*100+(i%8+1)*10-(i%5+1)*10,'mをcmに直して、使った長さをひきます。','1m＝100cmに直してからひこう。','cm');
    let k=1+i%8,r=400*k,t=300*k,direct=500*k;
    if(l===0)add(3,l,'route','家から公園までの道のりは'+r+'m、公園から学校までは'+t+'mです。公園を通ると、家から学校まで何mですか。',r+t,r+'＋'+t+'＝'+(r+t)+'です。','通る道を順に足そう。','m');
    if(l===1)add(3,l,'round','家から公園まで'+r+'m、公園から学校まで'+t+'mです。公園を通って学校へ行き、同じ道を帰ると何mですか。',2*(r+t),'片道を求めて2倍します。','行きの道のりを先に足そう。','m');
    if(l===2)add(3,l,'compare','図の道を通るとき、道のりは直線のきょりより何m長いですか。',r+t-direct,r+'＋'+t+'－'+direct+'＝'+(r+t-direct)+'です。','道に沿う長さを足してから、直線のきょりをひこう。','m',{type:'lengthRoute',a:r,b:t,direct});
   }
  }
  const reasonRows=[
   [0,'木の幹のまわりをはかります。','まきじゃくを幹に沿わせる','曲がったまわりに沿ってはかれるから','短いものさしを木に当てるだけにする'],
   [0,'まきじゃくの先の金具と0の目盛りの位置がちがいます。','0の目盛りをはかり始めに合わせる','長さは0の目盛りから読むから','金具の先をいつでも0と考える'],
   [1,'2kmをmで表します。','2000m','1kmが1000mで、2つ分だから','200m'],
   [1,'3400mをkmとmで表します。','3km400m','1000mが3こ分と400mだから','34km'],
   [2,'3mのひもから80cm切ります。残りを求めます。','300－80','3mを300cmにそろえてひくから','3－80'],
   [2,'2mのリボンと50cmのリボンをつなぎます。','200＋50','単位をcmにそろえて足すから','2＋50'],
   [3,'家から公園まで600m、公園から学校まで400mです。公園を通って学校へ行きます。','600＋400','通る道の長さを合わせるから','600－400'],
   [3,'道に沿って900m、地図上の直線では700mです。','道のりは900m、きょりは700m','道に沿う長さとまっすぐな長さを区別するから','道のりは700m、きょりは900m']
  ];
  reasonRows.forEach(([t,p,a,why,wrong],i)=>{
   add(t,2,'reason'+i,p+' 正しい考えはどれですか。',a,why+'。','何をはかるか、どの単位を使うか考えよう。','',null,[wrong,'この情報だけでは何も分からない','単位をそろえずに数字だけを足す'],true);
   add(t,2,'reasonwhy'+i,p+' 「'+a+'」と考えるわけはどれですか。',why,why+'。','使った単位や道の形を確かめよう。','',null,['数字が大きいほうをそのまま答えるから','いつでも同じ数をひけばよいから','はかる道具はどれでも同じだから'],true);
  });
  cache=out;return out;
 }
 root.parkBank.generateUnit=function(u){return u===7?build():originalBank(u)};
 if(root.atlasReasoning)root.atlasReasoning.generate=function(u){return u===7?[]:originalReason(u)};
})(window);
