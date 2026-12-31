(function(root){
 const topics=[
 ['一万の位までの数を読んで書く','readnum'],
 ['数字が表す位と数のしくみ','place'],
 ['千万の位までの数を読んで書く','readlarge'],
 ['一億までの数のしくみ','bigstructure'],
 ['数字で大きな数をくらべる','compare'],
 ['数直線で大きな数を読む','numline'],
 ['大きな数のたし算・ひき算','largeadd'],
 ['10倍・100倍・1000倍','power'],
 ['10でわる','div10']
 ];
 root.parkCurriculum[4]=topics;
 root.atlasPages[4]=['上',[[57,58],[58,59],[60,60],[61,61],[62,62],[63,63],[64,64],[65,67],[68,68]]];
 const old=root.parkBank.generateUnit,oldDiagram=root.atlasDiagram,cache=[];
 function kanji(n){
  if(n===100000000)return '一億';
  function small(v){let s='';for(let k=3;k>=0;k--){let d=Math.floor(v/10**k)%10;if(d)s+=(d===1&&k>0?'':'一二三四五六七八九'[d-1])+['','十','百','千'][k]}return s}
  return n===0?'零':(n>=10000?small(Math.floor(n/10000))+'万':'')+small(n%10000);
 }
 const placeLabels=['一の位','十の位','百の位','千の位','一万の位','十万の位','百万の位','千万の位'];
 const Q=(prompt,answer,explain,hint,diagram=null,choices=null)=>({prompt,answer:String(answer),explain,hint,diagram,unit:'',...(choices?{choices}: {})});
 function table(n,len){return {type:'largePlaceFinal',digits:String(n).padStart(len,'0').split(''),labels:placeLabels.slice(0,len).reverse()}}
 function make(t,l,s){
  const small=10000+((s*7919+1234)%90000),big=10000000+((s*7919123+456789)%89999999);
  const n=l===0?small:big;
  if(t===0||t===2){
   let v=t===0?small:big;
   return s%2===0?Q(kanji(v)+'を数字で書きましょう。',v,'数字で書くと'+v+'です。','万のまとまりと、その右の4けたに分けて読もう。'):
    Q(v+'を漢字で書きましょう。',kanji(v),v+'は「'+kanji(v)+'」と読みます。','右から4けたずつ区切り、万のまとまりから読もう。');
  }
  if(t===1){
   let k=l===0?s%5:l===1?s%8:4+s%4,v=l===0?small:big;
   return Q(v+'の'+placeLabels[k]+'の数字はいくつですか。',Math.floor(v/10**k)%10,placeLabels[k]+'は右から'+(k+1)+'番目です。','右から一、十、百、千、一万、十万、百万、千万の順に数えよう。',table(v,l===0?5:8));
  }
  if(t===3){
   let k=l===0?4:l===1?5:6,amount=2+s%8,base=10**k,v=base*amount+10**(k-1)*(Math.floor(s/8)%9);
   return Q(base+'が'+amount+'こ、'+(10**(k-1))+'が'+(Math.floor(s/8)%9)+'こある数を数字で書きましょう。',v,'位をそろえて合わせると'+v+'です。',base+'の位と、その右の位に数字を入れよう。');
  }
  if(t===4){
   let a=n,b=s%9===0?n:n+(s%2?1:-1)*10**(l===0?2:l===1?4:5)*(1+s%3);
   let sign=a<b?'＜':a>b?'＞':'＝';
   return Q(a+' □ '+b+' の□に入る記号を選びましょう。',String('ABC'[['＜','＞','＝'].indexOf(sign)]),'同じ位を左から比べると '+a+' '+sign+' '+b+' です。','左から同じ位を比べ、最初にちがう数字がある位を見よう。',null,['＜','＞','＝'].map((v,i)=>['ABC'[i],v]));
  }
  if(t===5){
   // Use either ordinary numerals or Japanese man-unit notation on the endpoints.
   // Mixed notation is used only when both endpoints are multiples of 10000.
   let style=s%4, count=[10,6,8][l], step=style===0?[100,1000,10000][l]:[10000,100000,1000000][l];
   let start=style===0?Math.max(10000,(2+Math.floor(s/4)%7)*step*10):(1+Math.floor(s/4)%7)*step*10;
   let mark=1+Math.floor(s/28)%(count-1);
   let end=start+step*count;
   let leftLabel=style===1||style===2?String(start/10000)+'万':String(start);
   let rightLabel=style===1||style===3?String(end/10000)+'万':String(end);
   const diagram={type:'bigline',start,step,count,mark,labels:[0,count],leftLabel,rightLabel};
   if(s%3===1){
    let other=1+(mark+Math.floor(count/2)-1)%(count-1);
    let target=Math.floor(s/3)%2?'あ':'い',index=target==='あ'?mark:other;
    return Q('数直線の'+target+'にあたる数を数字で書きましょう。',start+step*index,'1目盛りは'+step+'です。'+target+'は左はしから'+index+'目盛り右です。','両はしの数の差を目盛りの間の数でわろう。',{...diagram,markers:[['あ',mark],['い',other]]});
   }
   if(s%3===2){
    let other=1+(mark+Math.floor(count/2)-1)%(count-1);
    let value=start+step*mark,shown=Math.floor(s/3)%2===0&&value%10000===0?value/10000+'万':String(value);
    let options=[['A','あ'],['B','い'],['C','左はし'],['D','右はし']],shift=Math.floor(s/12)%4;options=options.slice(shift).concat(options.slice(0,shift));options=options.map((v,i)=>['ABCD'[i],v[1]]);
    return Q(shown+'は数直線のどこですか。',options.find(v=>v[1]==='あ')[0],'1目盛りは'+step+'です。左はしから'+mark+'目盛りの位置です。','左はしから1目盛りずつ数えよう。',{...diagram,markers:[['あ',mark],['い',other]],hideDot:true},options);
   }
   return Q('数直線の赤い点が表す数を数字で書きましょう。',start+step*mark,'1目盛りは'+step+'で、赤い点は左はしから'+mark+'目盛り右です。','右はしの数から左はしの数をひき、目盛りの間の数でわろう。',{type:'bigline',start,step,count,mark,labels:[0,count],leftLabel,rightLabel});
  }
  if(t===6){
   let a=l===0?12000+(s%80)*1000:l===1?100000+small:big;
   let b=l===0?1000*(1+s%6):l===1?10000*(1+s%6):100000*(1+s%6);
   let op=s%2?'＋':'－',ans=op==='＋'?a+b:a-b;
   return Q(a+op+b+' を計算しましょう。',ans,a+op+b+'＝'+ans+'です。','一の位をそろえ、くり上がりやくり下がりに気をつけよう。');
  }
  let m=t===7?[10,100,1000][l]:10,v=t===7?10+10*(s%90):l===0?1000+s*10:l===1?small:big;
  return t===7?Q(v+'×'+m+' を計算しましょう。',v*m,v+'×'+m+'＝'+v*m+'です。','10倍するたびに数字は1つ上の位に移ります。何回10倍するか考えよう。'):
   Q(v+'0÷10 を計算しましょう。',v,v+'0÷10＝'+v+'です。','10でわると数字は1つ下の位に移ります。');
 }
 root.atlasDiagram=function(d){
  if(d?.type!=='largePlaceFinal')return oldDiagram(d);
  let w=380/d.digits.length,s='';
  d.digits.forEach((v,i)=>{let x=10+i*w;s+='<rect x="'+x+'" y="10" width="'+w+'" height="42" fill="#dceef4" stroke="#64829b"/><rect x="'+x+'" y="52" width="'+w+'" height="43" fill="#fff4d8" stroke="#64829b"/><text x="'+(x+w/2)+'" y="35" font-size="'+(w<55?10:13)+'" text-anchor="middle">'+d.labels[i].replace('の位','')+'</text><text x="'+(x+w/2)+'" y="80" font-size="19" text-anchor="middle">'+v+'</text>'});
  return '<svg viewBox="0 0 400 105" role="img" aria-label="位の表">'+s+'</svg>';
 };
 root.parkBank={generateUnit(u){
  if(u!==4)return old(u);
  if(cache.length)return cache;
  const seen=new Set();
  for(let t=0;t<9;t++)for(let l=0;l<3;l++)for(let s=0;s<180;s++){
   let q=make(t,l,s),sig=l+'|'+q.prompt+'|'+JSON.stringify(q.diagram);
   if(seen.has(sig))continue;seen.add(sig);
   cache.push({...q,id:'large-final-1-t'+t+'-l'+l+'-s'+s,topic:t,level:l,skill:root.parkCurriculum[4][t][0],tags:[t+':'+l],family:'large-final-'+t+'-'+l,kind:['basic','applied','cbt'][l]});
  }
  return cache;
 }};
})(window);
