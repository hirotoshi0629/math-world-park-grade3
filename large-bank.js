(function(root){
 const F=(n,d)=>'〔F'+n+':'+d+'〕';
 const objects=['カード','シール','おり紙','えんぴつ','ビー玉','タイル','クッキー','あめ','花','本','ボール','木の実'];
 const places=['図書室','教室','公園','お店','体育館','花だん','工作室','校庭'];
 const cache=new Map(),globalPrompts=new Set();let nextUnit=0;
 const Q=(prompt,answer,explain,unit='')=>({prompt,answer:String(answer),explain:explain+'。答えは'+(String(answer).startsWith('F')?'〔'+answer+'〕':answer)+unit+'です。',hint:'求めるものと、使う数をたしかめよう。',unit});
 const calc=(expr,v,why='位をそろえて計算します',unit='')=>Q(expr+'＝？',v,why,unit);
 function make(u,key,L,a,b,c,ctx){
  const obj=objects[ctx%objects.length],place=places[Math.floor(ctx/objects.length)%places.length];
  const x=a+2,y=b+2,z=c+2,hard=L===2;
  switch(key){
   case 'table':case 'mulstep':{let m=2+a%8,n=2+b%7,d=hard?2:1;return Q(m+'×'+n+'＝'+m*n+'です。かける数を'+d+'ふやすと、答えはいくつですか。',m*(n+d),m*n+'に'+m+'を'+d+'回足します')}
   case 'times10':return calc((10+a%89)+'×10'+(hard?'×10':''),(10+a%89)*(hard?100:10),'10倍すると位が1つ左に移ります');
   case 'times0':return Q(place+'で、1箱に'+x+'この'+obj+'を入れます。箱が0箱なら何こですか。',0,x+'×0＝0です','こ');
   case 'mulbox':return Q('□×'+(2+b%8)+'＝'+(x*(2+b%8))+'です。□はいくつですか。',x,'かけ算を逆に考えます');
   case 'share':case 'group':case 'divcheck':case 'divten':case 'divmix':{let d=2+b%8,n=x*d;if(key==='share')return Q(n+'この'+obj+'を'+d+'人で同じ数ずつ分けます。1人分は何こですか。',x,n+'÷'+d+'＝'+x,'こ');if(key==='group')return Q(n+'この'+obj+'を'+d+'こずつ分けます。何組できますか。',x,n+'÷'+d+'＝'+x,'組');if(key==='divcheck')return Q(n+'÷'+d+'の答えを'+d+'×□でたしかめます。□は？',x,d+'×'+x+'＝'+n);if(key==='divten')return calc((n*10)+'÷'+d,x*10,'10のまとまりを分けます');return Q(n+'この'+obj+'を'+d+'人で分けます。1人がさらに'+z+'こもらうと何こですか。',x+z,n+'÷'+d+'＋'+z+'＝'+(x+z),'こ')}
   case 'add':case 'sub':case 'largeadd':case 'addtrick':case 'mentaladd':case 'mentalsub':case 'hundredsub':{let m=100+a*17,n=100+b*11;if(key==='largeadd')return hard?calc((1000+a*41)+'－'+(100+b*13),900+a*41-b*13):calc((1000+a*41)+'＋'+(1000+b*23),2000+a*41+b*23);if(key==='sub')return calc(Math.max(m,n)+'－'+Math.min(m,n),Math.abs(m-n));if(key==='mentalsub'||key==='hundredsub'){let v=key==='hundredsub'?100:100+a%80;return calc(v+'－'+(1+b%90),v-1-b%90)}if(key==='addtrick')return calc((1+a%99)+'＋'+(10+b)+'＋'+(99-a%99),110+b,'はじめと最後を合わせると100です');return calc(m+'＋'+n,m+n)}
   case 'timeafter':case 'duration':case 'timebefore':case 'hour':case 'second':{let start=7*60+a*2,delta=5+b*2,end=start+delta,tm=v=>Math.floor(v/60)+'時'+v%60+'分';if(key==='hour')return Q((1+a%5)+'時間'+b+'分は何分ですか。',(1+a%5)*60+b,'1時間は60分です','分');if(key==='second')return Q((1+a%5)+'分'+b+'秒は何秒ですか。',(1+a%5)*60+b,'1分は60秒です','秒');if(key==='duration')return Q('午前'+tm(start)+'から午前'+tm(end)+'までは何分ですか。',delta,'時こくの間の時間を求めます','分');return Q('午前'+tm(key==='timebefore'?end:start)+'の'+delta+'分'+(key==='timebefore'?'前':'後')+'は何時何分ですか。',tm(key==='timebefore'?start:end),'60分で1時間です')}
   case 'readnum':case 'place':case 'compare':case 'numline':case 'power':case 'div10':{let n=(a+10)*10000+(b+1)*100+z;if(key==='readnum')return Q((a+10)+'万'+(b+1)*100+'と'+z+'を合わせた数を数字で書きましょう。',n,'位ごとのまとまりを合わせます');if(key==='place')return Q(n+'の百の位の数字は何ですか。',b+1,'右から3番目の数字を読みます');if(key==='compare')return Q(n+'と'+(n+100)+'では大きい数はいくつですか。',n+100,'百の位を比べます');if(key==='numline')return Q('1目盛りが'+x+'の数直線で、'+n+'から右に'+y+'目盛り進んだ数は？',n+x*y,'1目盛りの大きさをかけて足します');if(key==='div10')return calc(n*10+'÷10',n,'10でわると位が1つ右に移ります');let m=[10,100,1000][c%3];return calc(n+'×'+m,n*m,'位のしくみを使います')}
   case 'tabledata':case 'bar':case 'scale':case 'other':case 'cross':case 'barcompare':{let r=10+a,g=10+b,v=5+c;if(key==='scale'||key==='bar'){let step=2+c%4,marks=1+a%20;return Q('ぼうグラフの1目盛りは'+step+'人です。'+marks+'目盛りは何人ですか。',step*marks,'1目盛りの人数に目盛りの数をかけます','人')}if(key==='other')return Q('全部で'+(r+g+v)+'人です。赤は'+r+'人、青は'+g+'人です。その他は何人ですか。',v,'全部から赤と青をひきます','人');if(key==='cross'||key==='barcompare')return Q('1組の赤は'+r+'人、青は'+g+'人です。2組の赤は'+v+'人です。1組の赤と青の合計は2組の赤より何人多いですか。',r+g-v,'1組の合計から2組の赤をひきます','人');return Q('表にまとめた人数は赤'+r+'人、青'+g+'人、白'+v+'人です。全部で何人ですか。',r+g+v,'3つの人数を足します','人')}
   case 'measure':return Q(place+'のまわりの長さが'+(100+x)+'mほどあります。続けてはかるのに便利な道具は何ですか。','まきじゃく','長いところをはかるときはまきじゃくが便利です');
   case 'km':return Q((1+a%9)+'km'+b*10+'mは何mですか。',(1+a%9)*1000+b*10,'1kmは1000mです','m');
   case 'lengthcalc':case 'route':{let m=100+a*20,n=100+b*15;return Q(key==='route'?'2つの道のりは'+m+'mと'+n+'mです。長さのちがいは何mですか。':m+'mと'+n+'mを合わせると何mですか。',key==='route'?Math.abs(m-n):m+n,'長さを同じ単位で計算します','m')}
   case 'remainder':case 'rembound':case 'remcheck':case 'roundrem':{let d=3+a%7,q=2+b,r=1+c%(d-1),n=d*q+r;if(key==='rembound')return Q(n+'を'+d+'でわったあまりは？',r,n+'＝'+d+'×'+q+'＋'+r);if(key==='remcheck')return Q('わる数は'+d+'、商は'+q+'、あまりは'+r+'です。もとの数は？',n,d+'×'+q+'＋'+r+'＝'+n);if(key==='roundrem')return Q(n+'人が、'+d+'人乗れる車で全員移動します。車は何台いりますか。',q+1,q+'台では'+r+'人乗れません','台');return Q(n+'÷'+d+'の商とあまりは？',q+'あまり'+r,n+'＝'+d+'×'+q+'＋'+r)}
   case 'gram':return Q('1円玉は1まい1gです。'+x+'まいでは何gですか。',x,'1gが'+x+'まい分です','g');
   case 'kg':return Q((1+a%9)+'kg'+b*10+'gは何gですか。',(1+a%9)*1000+b*10,'1kgは1000gです','g');
   case 'ton':return Q((1+a%9)+'tは何kgですか。',(1+a%9)*1000,'1tは1000kgです','kg');
   case 'weightguess':return Q('小さな'+obj+'が'+x+'こあります。合わせて'+(x*10)+'gでした。1こ分は何gですか。',10,'全体の重さを個数でわります','g');
   case 'weighscale':return Q('はかりの1目盛りは'+(5+x%10*5)+'gです。針が'+y+'目盛りを指すと何gですか。',(5+x%10*5)*y,'1目盛りの重さに目盛りの数をかけます','g');
   case 'weightshape':case 'weightcalc':{let m=100+a*15,n=100+b*11;return key==='weightshape'?Q(m+'gのねん土の形だけを変えました。重さは何gですか。',m,'形だけ変えても重さは変わりません','g'):Q(m+'gと'+n+'gを合わせると何gですか。',m+n,'重さを足します','g')}
   case 'radius':case 'diameter':case 'center':case 'circlerule':case 'sphere':case 'sliceball':{let r=x;if(key==='center')return Q('半径'+r+'cmの円で、中心から円周までの長さは何cmですか。',r,'中心から円周までが半径です','cm');if(key==='circlerule')return Q('直径'+2*r+'cmの円の半径は何cmですか。',r,'直径を2でわります','cm');if(key==='sliceball')return Q('直径'+2*r+'cmの球を中心を通って切りました。切り口の円の直径は何cmですか。',2*r,'中心を通る切り口の直径は球の直径と同じです','cm');return Q((key==='sphere'?'球':'円')+'の半径は'+r+'cmです。直径は何cmですか。',2*r,'直径は半径の2倍です','cm')}
   case 'factor':case 'multiplyfactor':case 'basefactor':case 'chain':{let m=x*10,k=2+b%8;if(key==='factor')return Q((m*k)+'cmは'+m+'cmの何倍ですか。',k,'大きいほうをもとの長さでわります','倍');if(key==='basefactor')return Q('青は'+m*k+'cmで赤の'+k+'倍です。赤は何cmですか。',m,'青の長さを'+k+'でわります','cm');if(key==='chain')return Q('赤は'+m+'cm、青は赤の'+k+'倍、白は青の'+z+'倍です。白は何cmですか。',m*k*z,'順にかけます','cm');return Q('赤は'+m+'cm、青は赤の'+k+'倍です。青は何cmですか。',m*k,'赤の長さを'+k+'倍します','cm')}
   case 'order':case 'associate':case 'assocuse':case 'distribute':case 'expand':case 'distword':{let m=2+a%9,n=2+b%9,k=10+c;if(['distribute','expand','distword'].includes(key))return calc(m+'×'+k+'＋'+n+'×'+k,(m+n)*k,'同じ数をかけるまとまりを合わせます');return calc(m+'×'+n+'×'+k,m*n*k,'かけ算のまとまりを考えます')}
   case 'roundmul':case 'mul2':case 'carry':case 'mul3':case 'zero':case 'mentalmul':case 'roundtwo':case 'multwo':case 'partial':case 'multhreetwo':{let m=key==='roundmul'?x*10:key==='mul3'||key==='multhreetwo'?100+a*10+b:key==='zero'?100+a*10:20+a,n=['roundtwo'].includes(key)?(2+b%8)*10:['multwo','partial','multhreetwo'].includes(key)?12+b%88:2+b%8;if(key==='partial')return Q(m+'×'+n+'の筆算で、十の位をかけた部分はいくつですか。',m*Math.floor(n/10)*10,'十の位の数をかけます');return calc(m+'×'+n,m*n,'位をそろえてかけます')}
   case 'fractionpart':case 'fractionnames':case 'fractionone':case 'fractionline':case 'fractioncompare':case 'fractionadd':case 'fractionsub':{let d=3+a%8,n=1+b%(d-1),m=1+c%(d-n);if(key==='fractionnames')return Q(F(n,d)+'の分母はいくつですか。',d,'下の数が分母です');if(key==='fractionone')return Q(F(d,d)+'は整数のいくつと同じですか。',1,'同じ大きさの'+d+'こ分で1です');if(key==='fractionline')return Q('0から1までを'+d+'等分した数直線で、0から'+n+'目盛り進んだ数は？','F'+n+':'+d,'1目盛りは'+F(1,d)+'です');if(key==='fractioncompare')return Q(F(n,d)+'と'+F(n+1,d)+'では、どちらが大きいですか。','F'+(n+1)+':'+d,'分母が同じなので分子を比べます');if(key==='fractionadd')return Q(F(n,d)+'＋'+F(m,d)+'＝？','F'+(n+m)+':'+d,F(1,d)+'が'+(n+m)+'こ分です');if(key==='fractionsub')return Q(F(n+m,d)+'－'+F(m,d)+'＝？','F'+n+':'+d,F(1,d)+'が'+n+'こ分です');return Q('1mを'+d+'等分したテープの'+n+'こ分は何mですか。','F'+n+':'+d,'1こ分は'+F(1,d)+'mです','m')}
   case 'triangle':case 'isosceles':case 'equilateral':case 'angle':case 'triangleangle':case 'tile':{let m=3+a%17,n=1+b%9;if(key==='tile')return Q('1辺が'+m+'cmの正三角形を'+n+'まい、辺を合わせて1列に並べます。上側に出る辺の長さの合計は何cmですか。',m*n,'1辺の長さにまい数をかけます','cm');if(key==='angle')return Q('二等辺三角形の同じ大きさの角の1つを赤でぬりました。同じ大きさの角はほかに何こありますか。',1,'二等辺三角形の底の角は同じ大きさです','こ');if(key==='triangleangle')return Q('正三角形の3つの角のうち、同じ大きさの角は全部で何こですか。',3,'正三角形の3つの角は同じ大きさです','こ');return Q('辺が'+m+'cm、'+m+'cm、'+(key==='equilateral'?m:m+1)+'cmの三角形の名前は何ですか。',key==='equilateral'?'正三角形':'二等辺三角形','同じ長さの辺を数えます')}
   case 'decimalpart':case 'decimalplace':case 'decimalcompare':case 'decimalline':case 'decimalfraction':case 'decimaladd':case 'decimalsub':{let m=(10+a)/10,n=(1+b%9)/10;let f=v=>v.toFixed(1);if(key==='decimalfraction')return Q(f(m)+'を分母10の分数で表しましょう。','F'+Math.round(m*10)+':10','0.1が'+Math.round(m*10)+'こ分です');if(key==='decimaladd')return calc(f(m)+'＋'+f(n),Number(f(m+n)),'小数点をそろえます');if(key==='decimalsub')return calc(f(m)+'－'+f(n),Number(f(m-n)),'小数点をそろえます');if(key==='decimalline')return Q(f(m)+'から0.1ずつ'+(1+b%9)+'目盛り進むと？',Number(f(m+(1+b%9)/10)),'0.1を目盛りの数だけ足します');if(key==='decimalcompare')return Q(f(m)+'と'+f(m+n)+'では大きい数はいくつですか。',Number(f(m+n)),'小数の位を比べます');return Q('0.1が'+(10+a)+'こ分の数は？',m,'0.1のまとまりを数えます')}
   case 'boxadd':case 'boxsub':case 'boxmul':case 'boxdiv':case 'boxdiagram':{let n=x*y;let exp=key==='boxsub'?'□－'+y+'＝'+x:key==='boxmul'?'□×'+y+'＝'+n:key==='boxdiv'?n+'÷□＝'+y:'□＋'+y+'＝'+(x+y);return Q(exp+'の□に入る数は？',key==='boxsub'?x+y:x,'□とほかの数の関係を逆に考えます')}
   case 'change':return Q('1000円で'+(100+a*5)+'円の'+obj+'と'+(100+b*5)+'円の本を買います。おつりは何円ですか。',800-a*5-b*5,'1000円から代金をひきます','円');
   default:throw Error('Unknown topic '+key);
  }
 }
 function buildUnit(u){
  const topics=root.parkCurriculum[u],out=[],seen=new Set();
  for(let ti=0;ti<topics.length;ti++)for(let level=0;level<3;level++){
   const [name,key]=topics[ti],slot=ti*3+level,slots=topics.length*3,quota=Math.floor(5000/slots)+(slot<5000%slots?1:0);
   let made=0,seed=0;
   while(made<quota&&seed<1000000){
    // A deterministic permutation gives each topic a wide range of quantities.
    let h=(seed++ +1)>>>0;h=Math.imul(h^h>>>16,0x45d9f3b);h=Math.imul(h^h>>>16,0x45d9f3b);h=(h^h>>>16)>>>0;
    let a=h%48,b=(h>>>8)%48,c=(h>>>16)%40,ctx=(h>>>22)%96;
    let q=make(u,key,level,a,b,c,ctx);
    if(['radius','diameter','center','circlerule','sphere','sliceball'].includes(key)){
     const r=2+h%18, count=1+(h>>>8)%12, scene=['紙にかいた','黒板にかいた','カードにかいた','工作で作った','図かんにのっている','箱に入った模型の','教室で見つけた','図に示した','画用紙にかいた','ノートにかいた','かべにはった図の','算数セットの','色紙で作った','板にかいた','図工で作った','写真にうつった','地図にかいた','プリントにかいた','模型で表した','展示した','先生が示した','説明に使った','発表に使った','表紙にかいた'][Math.floor((h>>>8)/12)%24];
     if(key==='radius')q=Q(scene+'円が'+count+'こあります。どれも半径は'+r+'cmです。半径を全部合わせると何cmですか。',r*count,'半径の長さに円の数をかけます','cm');
     else if(key==='center')q=Q(scene+'円が'+count+'こあります。どれも半径は'+r+'cmです。それぞれの円周のどの点からも同じ長さになる点を何といいますか。','中心','円周から同じ長さになる点が中心です');
     else if(key==='circlerule')q=Q(scene+'円の直径は'+2*r+'cmです。半径は何cmですか。',r,'直径を2でわります','cm');
     else if(key==='sliceball')q=Q(scene+'球の直径は'+2*r+'cmです。中心を通って切った切り口の直径は何cmですか。',2*r,'中心を通る切り口の直径は球の直径と同じです','cm');
     else q=Q(scene+(key==='sphere'?'球':'円')+'の半径は'+r+'cmです。直径は何cmですか。',2*r,'直径は半径の2倍です','cm');
    }
    if(['triangle','isosceles','equilateral','angle','triangleangle','tile'].includes(key)){
     const v=3+h%48,variant=(h>>>8)%120;
     if(['triangle','isosceles','equilateral'].includes(key)){
      const eq=key==='equilateral',sides=eq?[v,v,v]:[v,v,v+1],order=variant%3;
      const a=[...sides];if(order===1)a.unshift(a.pop());if(order===2)a.reverse();
      const patterns=[
       '辺が'+a[0]+'cm、'+a[1]+'cm、'+a[2]+'cmの三角形の名前は何ですか。',
       '3つの辺の長さが'+a[0]+'cm、'+a[1]+'cm、'+a[2]+'cmです。何という三角形ですか。',
       '三角形の辺をはかると'+a[0]+'cm、'+a[1]+'cm、'+a[2]+'cmでした。辺の長さによる名前を答えましょう。',
       '色紙の三角形は、'+a[0]+'cm、'+a[1]+'cm、'+a[2]+'cmの辺でできています。辺の長さから名前を答えましょう。'
      ];q=Q((variant>=12?['図かんの','工作で使う','カードにかいた','紙で作った','算数の時間に見つけた','おり紙の','かべにかざった','ノートにかいた','模型の'][Math.floor(variant/12)%9]+'三角形です。':'')+patterns[Math.floor(variant/3)%4],eq?'正三角形':'二等辺三角形','同じ長さの辺を数えます');
     }
     if(key==='angle')q=Q('底の2つの角が同じ二等辺三角形が'+(1+h%18)+'こあります。底の角は全部で何こですか。',2*(1+h%18),'1つの三角形に底の角は2こあります','こ');
     if(key==='triangleangle')q=Q('正三角形を'+(1+h%18)+'まい並べました。それぞれの角を数えると、全部で何こですか。',3*(1+h%18),'正三角形には角が3こあります','こ');
    }
    if(key==='lengthcalc'||key==='weightcalc'){
     const v=100+a*20,w=100+b*15,z=2+c,unit=key==='lengthcalc'?'m':'g';
     q=level===0?Q(v+unit+'と'+w+unit+'を合わせると何'+unit+'ですか。',v+w,'同じ単位の量を足します',unit):
      Q('はじめに'+(v+w+z)+unit+'ありました。'+v+unit+'使うと、残りは何'+unit+'ですか。',w+z,'はじめの量から使った量をひきます',unit);
    }
    if(key==='isosceles'){
     const v=3+h%18,k=2+(h>>>8)%(2*v-2);
     q=Q('同じ長さの辺が'+v+'cmずつ2本、残りの辺が'+k+'cmの二等辺三角形です。3辺の長さを合わせると何cmですか。',2*v+k,'同じ長さの2辺と残りの辺を足します','cm');
    }
    if(key==='tile'){
     const n=2+h%18;
     q=Q('正三角形を'+n+'まい、辺を合わせて横に交互にしきつめます。1まいに辺は3本あります。全部の三角形の辺を重なりも数えて数えると何本ですか。',3*n,'1まいの辺の数にまい数をかけます','本');
    }
    // Application tasks ask pupils to use the first result in a second step.
    // Keep the unit and the requested final quantity explicit.
    if(level===2 && /^\d+(?:\.\d+)?$/.test(q.answer) &&
       ['こ','組','人','箱','まい','本','さつ','台','円','g','kg','m','cm','分','秒'].includes(q.unit)){
     const first=Number(q.answer),extra=1+(c%9),u=q.unit;
     if(u!=='分' && u!=='秒' && u!=='倍'){
      q={...q,prompt:q.prompt+' さらに'+extra+u+'を足すと、合わせていくつになりますか。',
       answer:String(first+extra),explain:q.explain+' さらに'+extra+u+'を足して、'+first+'＋'+extra+'＝'+(first+extra)+u+'です。'};
     }
    }
    if(level===2 && /^F\d+:\d+$/.test(q.answer) && ['fractionadd','fractionsub','fractionpart'].includes(key)){
     const [n,d]=q.answer.slice(1).split(':').map(Number);
     if(n+1<=d){q={...q,prompt:q.prompt+' その量に'+F(1,d)+'を足した分数を答えましょう。',answer:'F'+(n+1)+':'+d,explain:q.explain+' '+F(1,d)+'を足すと、'+F(n+1,d)+'です。'}}
    }
    // Reuse the mathematical task with a new quantity to combine when a
    // small number of possible inputs would otherwise repeat.
    if(seen.has(q.prompt)||globalPrompts.has(q.prompt)){
     const extra=1+((h>>>4)%90);
     if(/^\d+(?:\.\d+)?$/.test(q.answer)){
      const value=Number(q.answer),unit=q.unit||'';
      if(unit&&['こ','組','人','箱','まい','本','さつ','台','円','g','kg','m','cm','分','秒','倍'].includes(unit)){
       q={...q,prompt:q.prompt+' その答えに'+extra+unit+'を足すと、いくつですか。',answer:String(value+extra),explain:q.explain.replace(/。答えは[^。]*です。$/,'')+'。さらに'+extra+unit+'を足して'+(value+extra)+unit+'です。'};
      }else if(!unit){
       q={...q,prompt:q.prompt+' 求めた数を'+extra+'倍すると、いくつですか。',answer:String(value*extra),explain:q.explain.replace(/。答えは[^。]*です。$/,'')+'。'+value+'×'+extra+'＝'+value*extra+'です。'};
      }
     }else if(/^F\d+:\d+$/.test(q.answer)){
      const [num,den]=q.answer.slice(1).split(':').map(Number);
      if(num+extra<=den*10){q={...q,prompt:q.prompt+' さらに'+F(extra,den)+'を足した数は？',answer:'F'+(num+extra)+':'+den,explain:q.explain+' 同じ分母の分数を足します。'};}
     }else{
      // Keep the original concept task and vary a measurable quantity.
      const v=10+extra;
      if(key==='measure')q={...q,prompt:'長さが'+(10+h%10000)+'mある道を続けてはかるのに、使いやすい道具は何ですか。'};
      else if(['center','radius','diameter','circlerule','sphere','sliceball'].includes(key)){
       continue;
      }else if(['triangle','isosceles','equilateral','angle','triangleangle','tile'].includes(key)){
       const v=3+h%18,eq=key==='equilateral';
       if(key==='angle'||key==='triangleangle'||key==='tile')continue;
       q=Q('辺が'+v+'cm、'+v+'cm、'+(eq?v:v+1)+'cmの三角形の名前は何ですか。',eq?'正三角形':'二等辺三角形','同じ長さの辺を数えます');
      }else if(key==='measure')q=Q('長さが'+v+'mある校庭のまわりを、続けてはかります。使いやすい道具は何ですか。','まきじゃく','長いところはまきじゃくではかれます');
      else if(key==='remainder')continue;
     }
    }
    if(seen.has(q.prompt)||globalPrompts.has(q.prompt))continue;
    seen.add(q.prompt);globalPrompts.add(q.prompt);out.push({...q,id:'u'+(u+1)+'gb'+out.length,topic:ti,level,skill:name,kind:['basic','applied','cbt'][level]});made++;
   }
   if(made!==quota)throw Error('Insufficient questions '+u+' '+key+' '+level+' '+made+'/'+quota);
  }
  cache.set(u,out);return out;
 }
 function generateUnit(u){if(!Number.isInteger(u)||u<0||u>=20)throw Error('Invalid unit');while(nextUnit<=u){buildUnit(nextUnit);nextUnit++}return cache.get(u)}
 function all(){generateUnit(19);return Array.from({length:20},(_,i)=>cache.get(i)).flat()}
 root.largeBank={generateUnit,all,total:100000};
})(window);
