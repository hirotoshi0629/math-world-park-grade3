(function(root){
 const oldVisual=root.atlasVisualize, oldDiagram=root.atlasDiagram;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const text=(x,y,s,size=15,anchor='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+size+'" fill="#284b6a">'+esc(s)+'</text>';
 const line=(x,y,X,Y,c='#527b98',w=2)=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"/>';
 const circle=(x,y,r,c='#e45d50')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const box=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+c+'" stroke="#527b98"/>';
 const svg=(h,s)=>'<svg viewBox="0 0 400 '+h+'" role="img" aria-label="問題の図" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
 const F=(n,d)=>'F'+n+':'+d, fm=(n,d)=>'〔F'+n+':'+d+'〕';
 const fmt=t=>Math.floor(t/60)+'時'+String(t%60).padStart(2,'0')+'分';
 function clock(h,m,cx=200,cy=100,r=78){
  let s='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="#fff8e6" stroke="#527b98" stroke-width="2.5"/>';
  for(let i=0;i<60;i++){let a=i*Math.PI/30,inner=r-(i%5===0?8:4);s+=line(cx+inner*Math.sin(a),cy-inner*Math.cos(a),cx+(r-1)*Math.sin(a),cy-(r-1)*Math.cos(a),'#527b98',i%5===0?2:1)}
  for(let i=1;i<=12;i++){let a=i*Math.PI/6;s+=text(cx+(r-20)*Math.sin(a),cy+5-(r-20)*Math.cos(a),i,13)}
  const hand=(a,len,w)=>line(cx,cy,cx+len*Math.sin(a),cy-len*Math.cos(a),'#284b6a',w);
  return s+hand((h%12+m/60)*Math.PI/6,r*.47,5)+hand(m*Math.PI/30,r*.7,3)+circle(cx,cy,4);
 }
 function triangle(d){
  let [a,b,c]=d.sides, x=(a*a+c*c-b*b)/(2*c),y=Math.sqrt(Math.max(0,a*a-x*x));
  let scale=Math.min(220/c,112/y),left=200-c*scale/2,base=150,topx=left+x*scale,topy=base-y*scale;
  let s='<path d="M'+left+' '+base+'L'+(left+c*scale)+' '+base+'L'+topx+' '+topy+'Z" fill="#dceff2" stroke="#527b98" stroke-width="2.5"/>';
  if(d.labels){s+=text((left+topx)/2-22,(base+topy)/2,a+'cm')+text((left+c*scale+topx)/2+24,(base+topy)/2,b+'cm')+text(200,174,c+'cm')}
  if(d.angles){s+=text(left+24,base-8,'あ')+text(left+c*scale-24,base-8,'い')+text(topx,topy+22,'う')}
  return svg(190,s)
 }
 root.atlasDiagram=function(d){
  if(!d)return '';
  if(d.type==='bigline'){
   let x=i=>35+330*i/d.count,s=line(35,66,365,66);
   for(let i=0;i<=d.count;i++){s+=line(x(i),57,x(i),75);if(d.labels.includes(i))s+=text(x(i),99,(d.start+i*d.step).toLocaleString('ja-JP'),12)}
   return svg(115,s+circle(x(d.mark),48,6))
  }
  if(d.type==='dial'){
   // A full circular dial. Zero and the maximum share the twelve o'clock tick.
   const cx=200,cy=111,r=92,point=(i,rad)=>{let a=2*Math.PI*i/d.count;return [cx+rad*Math.sin(a),cy-rad*Math.cos(a)]};
   let s='<circle cx="200" cy="111" r="98" fill="#a9d3df" stroke="#527b98" stroke-width="2"/><circle cx="200" cy="111" r="91" fill="#fffaf0" stroke="#527b98" stroke-width="1.5"/>';
   for(let i=0;i<d.count;i++){
    let major=i%5===0,outer=point(i,90),inner=point(i,major?77:83);
    s+=line(...inner,...outer,'#35546c',major?2:1.3);
    if(major&&i!==0){let [x,y]=point(i,62);s+=text(x,y+5,(i*d.step)+'g',13)}
   }
   s+=text(cx,43,'0',14)+text(cx,59,(d.count*d.step)+'g',13);
   let a=2*Math.PI*d.mark/d.count,tip=point(d.mark,79),left=[cx-5*Math.cos(a),cy-5*Math.sin(a)],right=[cx+5*Math.cos(a),cy+5*Math.sin(a)];
   s+='<path d="M'+left.join(' ')+' L'+tip.join(' ')+' L'+right.join(' ')+' Z" fill="#d94b40"/>'+circle(cx,cy,6,'#d94b40')+circle(cx,cy,2.5,'#fffaf0');
   return svg(222,s)
  }
  if(d.type==='weightbars'){
   let s='';d.rows.forEach((v,i)=>{let y=20+i*53;s+=box(55,y,Math.max(15,v/d.max*265),28,i?'#f5be65':'#81c5d5')+text(35,y+20,i?'青':'赤')+text(61+v/d.max*265,y+20,v+'g',13,'start')});return svg(35+d.rows.length*53,s)
  }
  if(d.type==='sphere'){
   let s='<defs><radialGradient id="atlasBall" cx="30%" cy="25%"><stop stop-color="#fff9d9"/><stop offset="1" stop-color="#69aac2"/></radialGradient></defs><circle cx="200" cy="99" r="77" fill="url(#atlasBall)" stroke="#527b98" stroke-width="2"/>';
   s+='<ellipse cx="200" cy="99" rx="77" ry="23" fill="none" stroke="#527b98" stroke-dasharray="5 4"/>'+line(123,99,277,99,'#dc5d50',2)+circle(200,99,4)+text(200,123,'中心',12);
   return svg(185,s)
  }
  if(d.type==='triExact')return triangle(d);
  if(d.type==='decimalgrid'){
   let s='',w=25,h=25;for(let j=0;j<d.wholes+(d.tenths?1:0);j++){let x=15+j*125,n=j<d.wholes?10:d.tenths;for(let i=0;i<10;i++)s+=box(x+(i%5)*w,15+Math.floor(i/5)*h,w,h,i<n?'#f5be65':'#eaf3f6')}
   return svg(85,s+text(200,79,'大きなわく1つが1',13))
  }
  if(d.type==='decimalLine'){
   let s=line(30,62,370,62);for(let i=0;i<=d.count;i++){let x=30+340*i/d.count;s+=line(x,53,x,72);if(i===0||i===d.count||i%5===0)s+=text(x,94,(d.start+i/10).toFixed(1),13)}
   return svg(110,s+circle(30+340*d.mark/d.count,45,6))
  }
  if(d.type==='arc')return svg(180,clock(d.h,d.m));
  if(d.type==='circleMeasure'){
   let s='<circle cx="200" cy="95" r="70" fill="#e1f1f4" stroke="#527b98" stroke-width="2"/>';
   s+=line(130,95,270,95,'#527b98',2)+line(d.kind==='diameter'?130:200,95,270,95,'#dc5d50',4)+circle(200,95,4)+text(200,117,'中心',13);
   if(d.value!=null)s+=text(d.kind==='diameter'?200:235,82,d.value+'cm',14);
   return svg(175,s)
  }
  return oldDiagram(d)
 };
 root.atlasVisualize=function(k,l,s,q){
  let z=oldVisual(k,l,s,q), a=2+s%7,b=2+Math.floor(s/7)%7;
  const make=(prompt,answer,why,diagram,hint,unit='')=>({...q,prompt,answer:String(answer),unit,explain:why+'。答えは'+(String(answer).startsWith('F')?'〔'+answer+'〕':answer)+unit+'です。',hint,diagram});
  if(k==='mulstep'&&l===2){
   let n=2+s%7,m=2+Math.floor(s/7)%5;
   return make('図の点に同じ数のだんを2だん足します。点は何こふえますか。',n*2,'1だんの'+n+'こを2回足します',{type:'dots',rows:m,cols:n},'横の1だんに何こあるか数えよう。その数が2だん分ふえます。','こ')
  }
  if(k==='times10'&&l===2){
   let n=2+s%7;return make('図の10こ入りのふくろを、1箱に'+n+'ふくろずつ入れます。3箱では何こですか。',10*n*3,'10×'+n+'×3＝'+(10*n*3),{type:'tenbags',bags:n},'図のふくろは1箱分です。1ふくろ10こが'+n+'ふくろあります。1箱分を求めてから3倍しよう。','こ')
  }
  if(k==='weightcalc'&&l===2){
   let x=2+s%6,y=100+100*(Math.floor(s/6)%8);
   return make('赤のねん土は図の重さです。青のねん土を'+y+'g使いました。合わせて何gですか。',x*1000+y,'kgをgに直して足します',{type:'weightUnit',n:x,g:y,unit:'kg'},'1kgは1000gです。赤の'+x+'kgをgに直して、青の'+y+'gを足そう。','g')
  }
  if(k==='times0'&&l!==2){
   let n=2+s%8;return make(n+'×0の答えを求めましょう。',0,'同じ数を0回足すので0です',{type:'zeroGroups',n},n+'こ入りのふくろを0ふくろ用意します。ふくろがないと玉は何こでしょう。','こ')
  }
  if(k==='hour'||k==='second'){
   let n=1+s%4,unit=k==='hour'?'時間':'分',out=k==='hour'?'分':'秒';
   return make(n+unit+'は何'+out+'ですか。',n*60,'1'+unit+'は60'+out+'です',{type:'timeUnit',n,unit},'図の1つのまとまりは60'+out+'です。'+n+'つ分なので、60×'+n+'を考えよう。',out)
  }
  if(k==='gram'){
   let n=2+s%8;return make('図の1円玉は全部で何gですか。',n,'1円玉1まいが1gです',{type:'coins',n},'1円玉1まいは1gです。図の1円玉を1まいずつ数えよう。','g')
  }
  if(k==='weightshape'){
   let n=100*(2+s%7);return make('ねん土の形だけを変えました。あとの重さは何gですか。',n,'ねん土を足したり取ったりしていません',{type:'shapeWeight',n},'ねん土を足したり取ったりしていないね。形を変えても重さは変わるかな。','g')
  }
  if(k==='fractionnames'){
   let d=3+s%6,n=1+Math.floor(s/6)%(d-1),den=s%2===0;
   return make(fm(n,d)+'の'+(den?'分母':'分子')+'を答えましょう。',den?d:n,'横線の'+(den?'下':'上')+'の数字です',{type:'fractionCard',n,d},'分数の横線を見よう。'+(den?'下にある数字が分母です。':'上にある数字が分子です。'))
  }
  if(k==='circlerule'){
   let r=2+s%5,t=r+1+Math.floor(s/5)%3;
   return make('2つの円の直径は何cmちがいますか。',2*(t-r),'それぞれの半径を2倍してくらべます',{type:'twoRadii',r,t},'直径は半径2つ分です。左は'+r+'×2、右は'+t+'×2を考えて、その差を求めよう。','cm')
  }
  if(k==='tile'){
   let n=2+s%4,side=3+Math.floor(s/4)%5;
   return make('正三角形を図のように並べました。それぞれの三角形の左のななめの辺を合わせると何cmですか。',n*side,'左のななめの辺は1つ'+side+'cmで'+n+'本あります',{type:'tiles',n,side},'左のななめの辺を1本ずつ数えよう。1本'+side+'cmとして、'+side+'×本数を考えよう。','cm')
  }
  if(['decimalcompare','decimaladd','decimalsub'].includes(k)){
   let x=10+1+s%8,y=1+Math.floor(s/8)%8;if(y>=x)y=1;
   if(k==='decimalcompare'){let z=10+1+Math.floor(s/8)%8;if(x===z)z=x===18?11:x+1;
    return make('図のあ と い では、どちらの小数が大きいですか。',x>z?'あ':'い','1の位が同じなら0.1の位をくらべます',{type:'decimalRows',values:[x,z]},'あ と い の1のまとまりを見よう。同じ数なら、0.1の小さなわくを数えてくらべよう。')
   }
   let ans=k==='decimaladd'?x+y:x-y;
   return make('あ と い の小数を'+(k==='decimaladd'?'合わせた数':'あ から い をひいた数')+'を答えましょう。',ans/10,'0.1のまとまりを'+(k==='decimaladd'?'足し':'ひき')+'ます',{type:'decimalRows',values:[x,y]},'大きなわく1つが1、小さなわく1つが0.1です。あ と い の小さなわくを数え、'+(k==='decimaladd'?'足して':'ひいて')+'みよう。')
  }
  if(k==='readnum'||k==='place'){
   let man=1+s%8,th=1+Math.floor(s/8)%9,hu=1+Math.floor(s/72)%9,v=man*10000+th*1000+hu*100;
   return make(k==='place'?'位の表を見て、千の位の数字を答えましょう。':'位の表が表す数を数字で答えましょう。',k==='place'?th:v,'万、千、百の位を順に読みます',{type:'place',digits:[man,th,hu,0,0],labels:['万','千','百','十','一']},'右はしから一、十、百、千、万です。'+(k==='place'?'右から4番目の数字を見よう。':'万の位から順に数字を読み、空いている位には0を入れよう。'))
  }
  if(k==='compare'){
   let x=20000+1000*(s%7)+100*(1+Math.floor(s/7)%8),y=x+(s%2?100:-100);
   return make('位の表のあ と い では、どちらの数が大きいですか。',x>y?'あ':'い','同じ位の数字を左からくらべます',{type:'placeRows',rows:[[...String(x)],[...String(y)]]},'万の位から同じ位どうしをくらべよう。初めて数字がちがう位で、大きい数字のほうが大きい数です。')
  }
  if(k==='kg'||k==='ton'){
   let n=1+s%8,g=10*(1+Math.floor(s/8)%9),ton=k==='ton',ans=n*1000+(ton?0:g);
   return make(ton?n+'tは何kgですか。':n+'kg'+g+'gは何gですか。',ans,ton?'1t＝1000kgです':'1kg＝1000gです',{type:'weightUnit',n,g:ton?0:g,unit:ton?'t':'kg'},ton?'1tは1000kgです。'+n+'×1000を考えよう。':'1kgは1000gです。'+n+'kgをgに直してから、'+g+'gを足そう。',ton?'kg':'g')
  }
  if(k==='table'){
   let rows=2+s%8,cols=2+Math.floor(s/8)%8;
   return make('図の点は全部で何こありますか。',rows*cols,cols+'×'+rows+'＝'+rows*cols,{type:'dots',rows,cols},'横に並ぶ点を数えよう。横に'+cols+'こずつが'+rows+'だんあります。'+cols+'×'+rows+'を考えよう。','こ')
  }
  if(['mulstep','times10','times0','mulbox'].includes(k)&&l!==2){
   if(k==='mulstep'){let n=2+s%7,m=2+Math.floor(s/7)%6;return make('図に点を横に1だん足すと、点は何こふえますか。',n,'1だんに'+n+'こあります',{type:'dots',rows:m,cols:n},'横の1だんだけを数えよう。その数だけ点がふえます。','こ')}
   if(k==='times10'){let n=2+s%8;return make('図では10こ入りのふくろが'+n+'ふくろあります。全部で何こですか。',10*n,'10×'+n+'＝'+10*n,{type:'tenbags',bags:n},'ふくろ1つに10こです。10のまとまりを'+n+'こ数えよう。','こ')}
   if(k==='mulbox'){let n=2+s%7,m=2+Math.floor(s/7)%7;return make('同じ数の点が'+m+'だんあります。全部で'+(n*m)+'こです。1だんに何こずつありますか。',n,(n*m)+'÷'+m+'＝'+n,{type:'emptyrows',rows:m,total:n*m},'全部で'+(n*m)+'こを'+m+'だんに同じ数ずつ分けます。'+(n*m)+'÷'+m+'を考えよう。','こ')}
  }
  if(['timeafter','timebefore','duration'].includes(k)&&z.diagram?.type==='clock'){
   let d=z.diagram,base=d.h*60+d.m;
   if(k==='duration'){
    let dt=10+5*(s%9),end=base+dt;
    return make('左の時計から右の時計まで、何分たちましたか。',dt,'時こくの間は'+dt+'分です',{type:'twoClocks',first:d,second:{h:Math.floor(end/60),m:end%60}},'左の長い針から右の長い針まで、5分ずつ数えよう。1時間は60分です。','分')
   }
   let dt=Number(z.prompt.match(/(\d+)分/)?.[1]||0);
   return {...z,hint:'長い針が12から数字1つ分進むと5分です。時計の時こくから'+dt+'分'+(k==='timebefore'?'もどして':'進めて')+'、60分で時こくが1時間変わることに気をつけよう。'}
  }
  if(k==='numline'){
   let step=[100,1000,10000][l],start=(2+s%7)*10000+Math.floor(s/7)%5*1000,count=6,mark=1+Math.floor(s/35)%5;
   let labels=[0,6];if(l===0)labels=[0,1,6];else if(l===1)labels=[0,3,6];
   let ans=start+step*mark;
   return make('数直線の赤い点が表す数を答えましょう。',ans,'1目盛りは'+step.toLocaleString()+'です。0番目の数字から'+mark+'目盛り進みます',{type:'bigline',start,step,count,mark,labels},'数字のある目盛りの間を数えよう。1目盛りは'+step.toLocaleString()+'です。左はしの'+start.toLocaleString()+'から赤い点まで'+mark+'目盛り進みます。')
  }
  if(k==='weighscale'){
   let step=[10,25,50][l],count=20,mark=1+s%19,ans=step*mark;
   return make('はかりの針は何gをさしていますか。',ans,'1目盛りは'+step+'gで、0から'+mark+'目盛りです',{type:'dial',step,count,mark},'となり合う数字の間を見よう。小さい1目盛りは'+step+'gです。0から針まで'+mark+'目盛り数えて、'+step+'×'+mark+'を考えよう。','g')
  }
  if(k==='weightcalc'&&l!==2){
   let x=100+50*(s%9),y=100+50*(Math.floor(s/9)%9);
   return make('赤と青のねん土を合わせると何gですか。',x+y,'赤の'+x+'gと青の'+y+'gを足します',{type:'weightbars',rows:[x,y],max:600},'赤の重さは'+x+'g、青は'+y+'gです。合わせるので'+x+'＋'+y+'を考えよう。','g')
  }
  if(['radius','diameter'].includes(k)){
   let r=2+s%8,diam=k==='radius';
   return make(diam?'円の直径は'+2*r+'cmです。半径は何cmですか。':'円の半径は'+r+'cmです。直径は何cmですか。',diam?r:2*r,diam?'直径を2でわります':'半径を2倍します',{type:'circleMeasure',kind:diam?'diameter':'radius',value:diam?2*r:r},diam?'中心を通って円のはしからはしまでが直径です。中心からはしまではその半分です。'+(2*r)+'÷2を考えよう。':'赤い線が半径です。中心を通って反対のはしまで、半径が2つ分あります。'+r+'×2を考えよう。','cm')
  }
  if(k==='center'&&l!==2)return make('円の中心を表す点は「あ」と「い」のどちらですか。','あ','円のまん中にある点が中心です',{type:'circle'},'円のまん中の点から円のはしまで、どの向きも同じ長さになる点を見つけよう。')
  if(k==='sphere'||k==='sliceball'){
   if(k==='sliceball'&&l!==2)return make('図の球を平らな面で切ると、切り口は何の形になりますか。','円','球の平らな切り口は円です',{type:'sphere'},'ボールを平らに切った面のふちを考えよう。丸い形になります。')
   if(k==='sphere'){let r=2+s%8;return make('球の半径は'+r+'cmです。直径は何cmですか。',r*2,'半径を2倍します',{type:'sphere'},'中心から表面までが半径です。中心を通って反対側の表面までが直径なので、'+r+'×2を考えよう。','cm')}
  }
  if(['triangle','isosceles','equilateral'].includes(k)){
   let n=3+s%6,eq=k==='equilateral'||(k==='triangle'&&l===0&&s%2===0),sides=[n,n,eq?n:n+1];
   return make('辺の長さを見て、この三角形の名前を答えましょう。',eq?'正三角形':'二等辺三角形',eq?'3つの辺が同じ長さです':'2つの辺が同じ長さです',{type:'triExact',sides,labels:true},'3つの辺の長さをくらべよう。同じ長さの辺が'+(eq?'3つ':'2つ')+'あります。')
  }
  if(k==='angle')return make('図の「あ」と「い」の角の大きさは同じですか。','はい','二等辺三角形の底の2つの角は同じ大きさです',{type:'triExact',sides:[5,5,6],angles:true},'同じ長さの2つの辺を見よう。その向かい側にある底の角をくらべよう。')
  if(k==='triangleangle')return make('図の正三角形で、同じ大きさの角はいくつありますか。',3,'正三角形の3つの角は同じ大きさです',{type:'triExact',sides:[5,5,5],angles:true},'正三角形の「あ」「い」「う」の角をくらべよう。3つとも同じ大きさです。','こ')
  if(['decimalpart','decimalplace','decimalfraction'].includes(k)&&l!==2){
   let wholes=1+s%2,t=1+Math.floor(s/2)%9,v=wholes*10+t,ans=k==='decimalfraction'?F(v,10):v/10;
   let prompt=k==='decimalfraction'?'色の部分を、分母が10の分数で表しましょう。':'色の部分の大きさを小数で答えましょう。';
   return make(prompt,ans,'1が'+wholes+'こ、0.1が'+t+'こ分です',{type:'decimalgrid',wholes,tenths:t},'大きなわく1つは1、小さな1こは0.1です。1が'+wholes+'こ、0.1が'+t+'こあるので、'+wholes+'と'+t+'を使って表そう。')
  }
  if(k==='decimalline'){
   let start=1+s%4,count=10,mark=1+Math.floor(s/4)%9,ans=start+mark/10;
   return make('数直線の赤い点が表す小数を答えましょう。',ans,'1目盛りは0.1です',{type:'decimalLine',start,count,mark},'1目盛りは0.1です。左はしの'+start+'から赤い点まで'+mark+'目盛り進みます。0.1ずつ数えよう。')
  }
  if(k==='fractionline'&&z.diagram?.type==='line'){
   let d=z.diagram;return {...z,hint:'0から1までを'+d.den+'等分しています。1目盛りは'+fm(1,d.den)+'です。0から赤い点まで'+d.mark+'目盛り数えよう。'}
  }
  return z
 };
 // Extra diagram types used by the study questions.
 const enhancedDiagram=root.atlasDiagram;
 root.atlasDiagram=function(d){
  if(d?.type==='zeroGroups')return svg(105,box(30,15,340,72,'#edf5f7')+text(200,43,d.n+'こ入りのふくろ',15)+text(200,69,'0ふくろ',15))
  if(d?.type==='timeUnit'){
   let s='';for(let i=0;i<d.n;i++){let x=15+i*96;s+=box(x,15,88,52,'#e1f1f4')+text(x+44,35,'1'+d.unit,14)+text(x+44,55,'60'+(d.unit==='時間'?'分':'秒'),13)}return svg(85,s)
  }
  if(d?.type==='coins'){
   let s='';for(let i=0;i<d.n;i++){let x=40+(i%5)*78,y=35+Math.floor(i/5)*65;s+='<circle cx="'+x+'" cy="'+y+'" r="23" fill="#e5e8e9" stroke="#788b98" stroke-width="2"/>'+text(x,y+6,'1円',14)}return svg(75+Math.floor((d.n-1)/5)*65,s)
  }
  if(d?.type==='shapeWeight'){
   return svg(145,'<rect x="35" y="35" width="105" height="63" rx="14" fill="#efba70" stroke="#527b98"/>'+circle(285,68,40,'#efba70')+text(87,120,d.n+'g')+text(285,120,'？g')+text(185,72,'→',23))
  }
  if(d?.type==='fractionCard')return svg(115,text(200,39,d.n,26)+line(179,52,221,52)+text(200,83,d.d,26))
  if(d?.type==='twoRadii'){
   let s='';[d.r,d.t].forEach((r,i)=>{let x=100+i*200,rad=r/d.t*58;s+='<circle cx="'+x+'" cy="75" r="'+rad+'" fill="#e1f1f4" stroke="#527b98"/>'+line(x,75,x+rad,75,'#dc5d50',3)+circle(x,75,4)+text(x,150,'半径 '+r+'cm',14)});return svg(165,s)
  }
  if(d?.type==='tiles'){
   let s='',w=Math.min(70,340/(d.n+1)),h=w*Math.sqrt(3)/2;
   for(let i=0;i<d.n;i++){let x=30+i*w;s+='<path d="M'+x+' '+(90+h/2)+'L'+(x+w/2)+' '+(90-h/2)+'L'+(x+w)+' '+(90+h/2)+'Z" fill="#e1f1f4" stroke="#527b98" stroke-width="2"/>'}
   return svg(160,s+text(200,148,'1辺 '+d.side+'cm',14))
  }
  if(d?.type==='decimalRows'){
   let s='';d.values.forEach((v,j)=>{let y=15+j*57;s+=text(17,y+28,j?'い':'あ');for(let k=0;k<v;k++){let whole=Math.floor(k/10),i=k%10,x=39+whole*110+(i%5)*20,yy=y+Math.floor(i/5)*18;s+=box(x,yy,19,18,j?'#f5be65':'#81c5d5')}});return svg(135,s+text(200,130,'小さいわく1こが0.1',12))
  }
  if(d?.type==='placeRows'){
   let s='';['万','千','百','十','一'].forEach((v,i)=>s+=box(55+i*63,10,61,32,'#e1f1f4')+text(85+i*63,32,v));
   d.rows.forEach((row,j)=>{let y=44+j*37;s+=text(25,y+24,j?'い':'あ');row.forEach((v,i)=>s+=box(55+i*63,y,61,35,'#fff4d8')+text(85+i*63,y+24,v))});return svg(125,s)
  }
  if(d?.type==='weightUnit'){
   let s='';for(let i=0;i<d.n;i++){let x=12+(i%4)*96,y=12+Math.floor(i/4)*50;s+=box(x,y,88,43,'#e1f1f4')+text(x+44,y+27,'1'+d.unit,15)}
   if(d.g)s+=text(200,22+Math.ceil(d.n/4)*50,'＋ '+d.g+'g',15);
   return svg(35+Math.ceil(d.n/4)*50,s)
  }
  if(d?.type==='twoClocks')return svg(190,clock(d.first.h,d.first.m,100,94,72)+clock(d.second.h,d.second.m,300,94,72)+text(100,182,'はじめ',13)+text(300,182,'おわり',13));
  if(d?.type==='tenbags'){let s='';for(let i=0;i<d.bags;i++){let x=12+(i%4)*97,y=12+Math.floor(i/4)*70;s+=box(x,y,89,62,'#e1f1f4');for(let j=0;j<10;j++)s+=circle(x+13+(j%5)*15,y+18+Math.floor(j/5)*22,4,'#e8ae56')}return svg(20+Math.ceil(d.bags/4)*70,s)}
  if(d?.type==='emptyrows'){let s='';for(let i=0;i<d.rows;i++)s+=box(45,12+i*24,310,20,'#e1f1f4');return svg(23+d.rows*24,s+text(200,22+d.rows*24,'同じ数ずつ',12))}
  return enhancedDiagram(d)
 };
})(typeof window==='undefined'?globalThis:window);
