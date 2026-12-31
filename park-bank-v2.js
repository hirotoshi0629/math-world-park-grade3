(function(root){
 const F=(n,d)=>'〔F'+n+':'+d+'〕';
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const Q=(prompt,answer,why,unit='')=>({prompt,answer:String(answer),explain:why+'。答えは'+(String(answer).startsWith('F')?'〔'+answer+'〕':answer)+unit+'です。',hint:'何を求めるかを読み、図や式に表して考えよう。',unit});
 const C=(expr,n)=>Q(expr+'を計算しましょう。',n,expr+'＝'+n);
 const nouns=['カード','シール','おり紙','ビー玉','クッキー','あめ'];
 function make(k,L,s){
  const a=2+s%7,b=2+Math.floor(s/7)%7,c=2+Math.floor(s/49)%5, obj=nouns[s%6];
  const easy=L===0,hard=L===2;
  const mul=a*b,rem=1+(s%(a-1)),d=a,quot=b+1;
  const m=100+10*a+b,n=100+10*b+c;
  const den=3+s%6,num=1+Math.floor(s/6)%(den-2);
  const frac=(v)=>'F'+v+':'+den;
  const time=(t)=>Math.floor(t/60)+'時'+t%60+'分';
  switch(k){
  case 'table': return Q(a+'×'+b+'の答えは、九九の表でどこを見ればわかりますか。','かけられる数が'+a+'で、かける数が'+b+'のところ','たてのかけられる数と横のかける数が交わるところを見ます');
  case 'mulstep': return hard?Q(a+'×'+b+'と'+a+'×'+(b+2)+'の答えのちがいは、いくつですか。',2*a,a+'を2回足すので、'+a+'×2＝'+2*a):Q(a+'のだんで、かける数が1ふえると、答えはいくつふえますか。',a,'かけられる数の'+a+'が1こ分ふえます');
  case 'times10':return hard?Q('1箱に'+a+'このカードが10まいずつ入ったふくろが10ふくろあります。カードは何まいですか。',a*100,'10のまとまりが'+a*10+'こあります','まい'):C(a+'×10',a*10);
  case 'times0':return hard?Q('1箱に'+a+'この'+obj+'を入れます。0箱に入れると全部で何こですか。',0,a+'×0＝0です','こ'):C(s%2?'0×'+a:a+'×0',0);
  case 'mulbox':return Q('□×'+b+'＝'+mul+'の□に入る数を答えましょう。',a,mul+'÷'+b+'＝'+a+'です');
  case 'share':return hard?Q((mul+a)+'この'+obj+'を'+a+'人で同じ数ずつ分けます。1人分から1こずつ使うと、1人分は何こですか。',b,(mul+a)+'÷'+a+'＝'+(b+1)+'、そこから1をひきます','こ'):Q(mul+'この'+obj+'を'+a+'人で同じ数ずつ分けます。1人分は何こですか。',b,mul+'÷'+a+'＝'+b,'こ');
  case 'group':return Q(mul+'この'+obj+'を'+a+'こずつ分けます。何組できますか。',b,mul+'÷'+a+'＝'+b,'組');
  case 'divcheck':return Q(mul+'÷'+a+'を、'+a+'×□でたしかめます。□はいくつですか。',b,a+'×'+b+'＝'+mul);
  case 'divten':return C((mul*10)+'÷'+a,b*10);
  case 'divmix':return hard?Q((mul+a)+'この'+obj+'を'+a+'人で分けます。1人が2こずつ使うと、1人分は何こですか。',b-1,(mul+a)+'÷'+a+'－2＝'+(b-1),'こ'):Q(mul+'この'+obj+'を'+a+'人で分け、そのあと1人が2こもらいました。1人分は何こですか。',b+2,mul+'÷'+a+'＋2＝'+(b+2),'こ');
  case 'add':case 'sub':case 'largeadd':case 'addtrick':case 'mentaladd':case 'mentalsub':case 'hundredsub':case 'change':{
   let x=easy?20+a*3:hard?1000+a*137:m+100,y=easy?10+b*2:hard?100+b*53:n;
   if(k==='largeadd'){x=1000+a*100;y=1000+b*100}
   if(k==='hundredsub'){x=100;y=10+a*2}
   if(k==='addtrick'){x=20+a;y=80-a;return hard?C(x+'＋'+(10+b)+'＋'+y,110+b):C(x+'＋'+y,100)}
   if(k==='change'){x=100+a*20;y=100+b*20;return Q('1000円で'+x+'円のノートと'+y+'円の本を買いました。おつりは何円ですか。',1000-x-y,'1000－('+x+'＋'+y+')＝'+(1000-x-y),'円');}
   if(['sub','mentalsub','hundredsub'].includes(k))return C(Math.max(x,y)+'－'+Math.min(x,y),Math.abs(x-y));
   return C(x+'＋'+y,x+y);
  }
  case 'timeafter':case 'timebefore':case 'duration':case 'hour':case 'second':{
   let start=8*60+a*5,end=start+b*5,dt=b*5;
   if(k==='hour'||k==='second'){let h=easy?1:a;return Q(h+(k==='hour'?'時間':'分')+'は何'+(k==='hour'?'分':'秒')+'ですか。',h*60,'1'+(k==='hour'?'時間は60分':'分は60秒')+'です',k==='hour'?'分':'秒')}
   if(k==='duration')return Q('午前'+time(start)+'から午前'+time(end)+'までの時間は何分ですか。',dt,'時こくの間を数えます','分');
   let t=k==='timebefore'?end:start;return Q('午前'+time(t)+'の'+dt+'分'+(k==='timebefore'?'前':'後')+'は何時何分ですか。',time(k==='timebefore'?start:end),'60分で1時間として時こくを考えます');
  }
  case 'readnum':case 'place':case 'compare':case 'numline':case 'power':case 'div10':{
   let v=10000*a+1000*b+100*c;
   if(k==='readnum')return Q(a+'万と'+b+'千と'+c+'百を合わせた数を数字で書きましょう。',v,'万、千、百の位に数字を入れます');
   if(k==='place')return Q(v+'の千の位の数字は何ですか。',b,'右から4番目が千の位です');
   if(k==='compare')return Q(v+'と'+(v+1000)+'では、大きい数はいくつですか。',v+1000,'千の位まで順にくらべます');
   if(k==='numline')return Q(v+'から1000ずつ'+c+'目盛り進んだ数はいくつですか。',v+1000*c,'1000を'+c+'回足します');
   if(k==='div10')return C((v*10)+'÷10',v);
   let t=easy?10:hard?1000:100;return C(v+'×'+t,v*t);
  }
  case 'tabledata':case 'bar':case 'scale':case 'other':case 'cross':case 'barcompare':{
   let x=a*2,y=b*2,z=c*2;
   if(k==='scale')return Q('ぼうグラフの1目盛りは2人です。ぼうが'+a+'目盛りのびています。何人ですか。',2*a,'2×'+a+'＝'+2*a,'人');
   if(k==='other')return Q('好きな動物を調べたら全部で'+(x+y+z)+'人でした。いぬは'+x+'人、ねこは'+y+'人です。うさぎは何人ですか。',z,(x+y+z)+'－'+x+'－'+y+'＝'+z,'人');
   if(k==='barcompare')return Q('1組の本は'+x+'さつ、2組は'+(x+y)+'さつです。2組のほうが何さつ多いですか。',y,'多いほうから少ないほうをひきます','さつ');
   return Q('図書室の本の貸し出しは、月曜'+x+'さつ、火曜'+y+'さつ、水曜'+z+'さつでした。3日間で何さつですか。',x+y+z,x+'＋'+y+'＋'+z+'＝'+(x+y+z),'さつ');
  }
  case 'measure':return Q('校庭のまわりのような長い道のりをはかるとき、使いやすい道具は何ですか。','まきじゃく','長い道のりはまきじゃくで続けてはかれます');
  case 'km':return Q(a+'km'+b*100+'mは何mですか。',a*1000+b*100,'1km＝1000mです','m');
  case 'lengthcalc':case 'route':return Q(hard?'家から公園まで'+a+'km、そこから学校まで'+b+'kmです。家から公園を通って学校まで行き、同じ道を家まで帰ります。全部で何kmですか。':'赤いテープは'+a+'m、青いテープは'+b+'mです。合わせて何mですか。',hard?2*(a+b):a+b,hard?'('+a+'＋'+b+')×2＝'+(2*(a+b)) :a+'＋'+b+'＝'+(a+b),hard?'km':'m');
  case 'remainder':case 'rembound':case 'remcheck':case 'roundrem':{
   let total=d*quot+rem;
   if(k==='roundrem')return Q(total+'人が、'+d+'人乗れる車で移動します。全員が乗るには何台いりますか。',quot+1,quot+'台では'+rem+'人乗れないので、もう1台必要です','台');
   if(k==='remcheck')return Q(d+'×'+quot+'＋'+rem+'＝'+total+'です。'+total+'÷'+d+'のあまりはいくつですか。',rem,'わる数より小さいあまりは'+rem+'です');
   if(k==='rembound')return Q(total+'÷'+d+'のあまりはいくつですか。',rem,total+'＝'+d+'×'+quot+'＋'+rem);
   return Q(total+'÷'+d+'の答えとあまりを、あまりをつけて書きましょう。',quot+'あまり'+rem,total+'＝'+d+'×'+quot+'＋'+rem);
  }
  case 'gram':return Q('1円玉1まいは1gです。'+a+'まいでは何gですか。',a,'1gが'+a+'まい分です','g');
  case 'weighscale':return Q('はかりの1目盛りは'+(a*5)+'gです。0から'+b+'目盛り進んだ重さは何gですか。',a*5*b,'1目盛りの重さに目盛りの数をかけます','g');
  case 'kg':return Q(a+'kg'+b*10+'gは何gですか。',a*1000+b*10,'1kg＝1000gです','g');
  case 'ton':return Q(a+'tは何kgですか。',a*1000,'1t＝1000kgです','kg');
  case 'weightguess':return Q('ランドセルの重さを表すのに合う単位は、g、kg、tのどれですか。','kg','ランドセルはふつう何kgかの重さです');
  case 'weightshape':return Q(a*100+'gのねん土の形だけを変えました。重さは何gですか。',a*100,'形だけを変えても重さは変わりません','g');
  case 'weightcalc':return Q(hard?''+a+'kgの米から'+b*100+'g使いました。残りは何gですか。':a*100+'gと'+b*100+'gを合わせると何gですか。',hard?a*1000-b*100:(a+b)*100,hard?'kgをgに直してからひきます':'同じ単位で足します','g');
  case 'radius':case 'diameter':case 'center':case 'circlerule':case 'sphere':case 'sliceball':{
   if(k==='center')return Q('円のまん中にあり、円のまわりまでの長さがどこも同じになる点を何といいますか。','中心','円の中心です');
   if(k==='radius'||k==='circlerule')return Q('円の直径は'+(2*a)+'cmです。半径は何cmですか。',a,'直径は半径の2倍なので、2でわります','cm');
   return Q((k==='diameter'?'円':'球')+'の半径は'+a+'cmです。直径は何cmですか。',2*a,'直径は半径の2倍です','cm');
  }
  case 'factor':case 'multiplyfactor':case 'basefactor':case 'chain':{
   let v=a*5;
   if(k==='factor')return Q(v*b+'cmは'+v+'cmの何倍ですか。',b,v*b+'÷'+v+'＝'+b,'倍');
   if(k==='basefactor')return Q('赤いテープは青いテープの'+b+'倍で、'+v*b+'cmです。青いテープは何cmですか。',v,v*b+'÷'+b+'＝'+v,'cm');
   if(k==='chain')return Q('赤は'+v+'cm、青は赤の'+b+'倍、黄は青の'+c+'倍です。黄は何cmですか。',v*b*c,v+'×'+b+'×'+c+'＝'+v*b*c,'cm');
   return Q('赤いテープは'+v+'cmです。青は赤の'+b+'倍です。青は何cmですか。',v*b,v+'×'+b+'＝'+v*b,'cm');
  }
  case 'order':case 'associate':case 'assocuse':return C(a+'×'+b+'×'+c,a*b*c);
  case 'roundmul':case 'mul2':case 'carry':case 'mul3':case 'zero':case 'mentalmul':{
   let x=k==='roundmul'?a*10:k==='mul3'?100+a*10+b:k==='zero'?100+a*10:10*a+b;
   return C(x+'×'+c,x*c);
  }
  case 'distribute':case 'expand':case 'distword':{
   if(hard)return Q(a+'円のえん筆と'+b+'円のキャップを、それぞれ'+c+'こずつ買います。代金は何円ですか。',(a+b)*c,'('+a+'＋'+b+')×'+c+'＝'+(a+b)*c,'円');
   return C('('+a+'＋'+b+')×'+c,(a+b)*c);
  }
  case 'fractionpart':return Q('1mのテープを同じ長さに'+den+'等分しました。その'+num+'こ分は何mですか。',frac(num),'1こ分は'+F(1,den)+'mで、それが'+num+'こ分です','m');
  case 'fractionnames':return Q(F(num,den)+'の分母はいくつですか。',den,'分数の下の数が分母です');
  case 'fractionone':return Q(F(1,den)+'をいくつ集めると1になりますか。',den,F(1,den)+'が'+den+'こ分で1です');
  case 'fractionline':return Q('0から1までを'+den+'等分した数直線で、0から'+num+'目盛り進んだ数を分数で答えましょう。',frac(num),'1目盛りは'+F(1,den)+'です');
  case 'fractioncompare':return Q(F(num,den)+'と'+F(num+1,den)+'では、大きいほうを分数で答えましょう。',frac(num+1),'分母が同じなので、分子をくらべます');
  case 'fractionadd':case 'fractionsub':{
   let v=1+s%(den-1),w=1+Math.floor(s/6)%(den-v);
   if(hard){let sub=k==='fractionsub';return Q(sub?'水が1Lあります。'+F(v,den)+'L飲むと、残りは何Lですか。':'ジュースが'+F(v,den)+'Lと'+F(w,den)+'Lあります。合わせて何Lですか。',frac(sub?den-v:v+w),sub?'1は'+F(den,den)+'なので、分子をひきます':'分母が同じなので分子を足します','L')}
   return k==='fractionadd'?Q(F(v,den)+'＋'+F(w,den)+'を計算しましょう。',frac(v+w),'分母はそのままで分子を足します'):Q(F(v+w,den)+'－'+F(w,den)+'を計算しましょう。',frac(v),'分母はそのままで分子をひきます');
  }
  case 'triangle':case 'isosceles':case 'equilateral':case 'angle':case 'triangleangle':case 'tile':{
   let v=a+2;
   if(k==='angle')return Q('二等辺三角形の2つの底の角は、同じ大きさですか。','はい','二等辺三角形の底の角は同じ大きさです');
   if(k==='triangleangle')return Q('正三角形の3つの角のうち、同じ大きさの角はいくつありますか。',3,'正三角形の3つの角はどれも同じ大きさです','こ');
   if(k==='tile')return Q('1辺'+v+'cmの正三角形を'+b+'まい、辺を合わせて横に並べます。上に出る辺の長さの合計は何cmですか。',v*b,v+'×'+b+'＝'+v*b,'cm');
   let eq=k==='equilateral';return Q('3辺が'+v+'cm、'+v+'cm、'+(eq?v:v+1)+'cmの三角形の名前を、辺の長さから答えましょう。',eq?'正三角形':'二等辺三角形',eq?'3辺が同じ長さです':'2辺が同じ長さです');
  }
  case 'decimalpart':case 'decimalplace':case 'decimalcompare':case 'decimalline':case 'decimalfraction':case 'decimaladd':case 'decimalsub':{
   let x=(10+a)/10,y=b/10,fmt=v=>v.toFixed(1),v=10+a;
   if(k==='decimalfraction')return Q(fmt(x)+'を分母が10の分数で表しましょう。','F'+v+':10','0.1が'+v+'こ分です');
   if(k==='decimaladd')return C(fmt(x)+'＋'+fmt(y),Number(fmt(x+y)));
   if(k==='decimalsub')return C(fmt(x)+'－'+fmt(y),Number(fmt(x-y)));
   if(k==='decimalcompare')return Q(fmt(x)+'と'+fmt(x+y)+'では、大きい数はいくつですか。',Number(fmt(x+y)),'小数の位をくらべます');
   if(k==='decimalline')return Q(fmt(x)+'から0.1ずつ'+b+'目盛り進んだ数はいくつですか。',Number(fmt(x+y)),'0.1を'+b+'回足します');
   return Q('0.1が'+v+'こ分の数はいくつですか。',x,'0.1が10こで1です');
  }
  case 'roundtwo':case 'multwo':case 'partial':case 'multhreetwo':{
   let x=k==='multhreetwo'?100+a*10+b:10*a+b,y=k==='roundtwo'?10*c:10*b+c;
   if(k==='partial')return Q(x+'×'+y+'の筆算で、十の位の数をかけた部分はいくつですか。',x*b*10,x+'×'+(10*b)+'＝'+x*b*10);
   return C(x+'×'+y,x*y);
  }
  case 'boxadd':case 'boxsub':case 'boxmul':case 'boxdiv':case 'boxdiagram':{
   let expr=k==='boxsub'? '□－'+b+'＝'+a:k==='boxmul'?'□×'+b+'＝'+mul:k==='boxdiv'?mul+'÷□＝'+b:'□＋'+b+'＝'+(a+b);
   return Q(expr+'の□に入る数を答えましょう。',k==='boxsub'?a+b:a,'式の数の関係を考えます');
  }
  default:throw Error('Unknown '+k);
  }
 }
 // Topic-specific tasks use the same quantities in the prompt and explanation.
 function focused(k,L,s){
  const a=2+s%7,b=2+Math.floor(s/7)%7,c=2+Math.floor(s/49)%5;
  const F=(n,d)=>'〔F'+n+':'+d+'〕',f=(n,d)=>'F'+n+':'+d;
  if(['radius','diameter','center','circlerule','sphere','sliceball'].includes(k)){
   if(k==='center')return Q(L===2?'円の中心から円周までが'+a+'cmです。中心を通って円のはしから反対のはしまで引いた線は何cmですか。':'円のまん中にあり、円周までの長さがどこも同じになる点を何といいますか。',L===2?a*2:'中心',L===2?'半径を2倍すると直径です':'円のまん中の点が中心です',L===2?'cm':'');
   if(k==='sliceball')return L===2?Q('球を中心を通るように切ったときと、中心を通らないように切ったときでは、どちらの切り口が大きいですか。','中心を通る切り口','中心を通る切り口がいちばん大きいです'):Q('球の切り口の形は何ですか。','円','球を平らに切ると切り口は円になります');
   if(k==='sphere')return L===2?Q('球の直径が'+(2*a)+'cmです。中心から表面まで何cmですか。',a,'中心から表面までの長さは直径の半分です','cm'):Q('球の半径は'+a+'cmです。直径は何cmですか。',2*a,'直径は半径の2倍です','cm');
   if(k==='circlerule')return Q('半径が'+a+'cmと'+(a+b)+'cmの円があります。直径のちがいは何cmですか。',2*b,'半径のちがい'+b+'cmを2倍します','cm');
   if(k==='radius')return Q('円の直径は'+(2*a)+'cmです。半径は何cmですか。',a,'直径を2でわると半径です','cm');
   return Q('円の半径は'+a+'cmです。直径は何cmですか。',2*a,'半径を2倍すると直径です','cm');
  }
  if(['tabledata','bar','scale','other','cross','barcompare'].includes(k)){
   let x=a*2,y=b*2,z=c*2;
   if(k==='scale')return Q('ぼうグラフの1目盛りは'+a+'人です。ぼうは'+b+'目盛り分です。何人ですか。',a*b,'1目盛りの'+a+'人を'+b+'倍します','人');
   if(k==='other')return Q('全部で'+(x+y+z)+'人です。いぬが'+x+'人、ねこが'+y+'人、残りはうさぎです。うさぎは何人ですか。',z,(x+y+z)+'－'+x+'－'+y+'＝'+z,'人');
   if(k==='barcompare')return Q('月曜は'+x+'人、火曜は'+(x+y)+'人です。火曜は月曜より何人多いですか。',y,(x+y)+'－'+x+'＝'+y,'人');
   if(k==='cross')return Q('月曜は'+x+'人、火曜は'+y+'人、水曜は'+z+'人です。月曜と水曜を合わせると火曜より何人多いですか。',x+z-y,'月曜と水曜を足して火曜をひきます','人');
   return Q('月曜は'+x+'人、火曜は'+y+'人、水曜は'+z+'人です。3日間で合わせて何人ですか。',x+y+z,x+'＋'+y+'＋'+z+'＝'+(x+y+z),'人');
  }
  if(['gram','weighscale','kg','weightguess','weightcalc','weightshape','ton'].includes(k)){
   if(k==='weightguess'){let opts=[['えん筆1本','g'],['ランドセル','kg'],['トラック','t']];let [o,u]=opts[s%3];return Q(o+'の重さを表すのに合う単位は、g、kg、tのどれですか。',u,'重さに合う単位は'+u+'です')}
   if(k==='weightshape')return Q(a*100+'gのねん土を丸めました。ねん土をへらしたり足したりしていません。重さは何gですか。',a*100,'形を変えてもねん土の重さは変わりません','g');
   if(k==='ton')return Q(a+'t'+b*100+'kgは何kgですか。',a*1000+b*100,'1t＝1000kgです','kg');
   if(k==='kg')return Q(a+'kg'+b*100+'gは何gですか。',a*1000+b*100,'1kg＝1000gです','g');
   if(k==='weighscale')return Q('はかりの1目盛りは'+a*5+'gです。0から'+b+'目盛り進んだところは何gですか。',a*5*b,'1目盛りの重さを目盛りの数だけ足します','g');
   if(k==='gram')return Q('1円玉は1まい1gです。'+a+'まいでは何gですか。',a,'1gが'+a+'こ分です','g');
   return Q('米が'+a+'kgあります。'+b*100+'g使いました。残りは何gですか。',a*1000-b*100,a+'kgをgに直してから'+b*100+'gをひきます','g');
  }
  if(['factor','multiplyfactor','basefactor','chain'].includes(k)){
   let v=a*5;
   if(k==='factor')return L===2?Q('赤は'+v+'cm、青は'+(v*b)+'cm、黄は'+(v*b*2)+'cmです。黄は赤の何倍ですか。',b*2,(v*b*2)+'÷'+v+'＝'+b*2,'倍'):Q('青いテープは'+v+'cm、赤いテープは'+(v*b)+'cmです。赤は青の何倍ですか。',b,(v*b)+'÷'+v+'＝'+b,'倍');
   if(k==='basefactor')return Q('赤は青の'+b+'倍で、赤は'+v*b+'cmです。青は何cmですか。',v,v*b+'÷'+b+'＝'+v,'cm');
   if(k==='chain')return Q('赤は'+v+'cm、青は赤の'+b+'倍、黄は青の'+c+'倍です。黄は何cmですか。',v*b*c,v+'×'+b+'×'+c+'＝'+v*b*c,'cm');
   return Q('赤は'+v+'cmです。青は赤の'+b+'倍です。青は何cmですか。',v*b,v+'×'+b+'＝'+v*b,'cm');
  }
  if(['remainder','rembound','remcheck','roundrem'].includes(k)){
   let rem=1+s%(a-1),total=a*b+rem;
   if(k==='rembound')return Q(total+'÷'+a+'のあまりはいくつですか。',rem,total+'＝'+a+'×'+b+'＋'+rem);
   if(k==='remcheck')return Q(a+'×'+b+'＋'+rem+'＝'+total+'です。'+total+'÷'+a+'の答えのあまりはいくつですか。',rem,'わる数より小さい'+rem+'があまりです');
   if(k==='roundrem')return Q(total+'人が'+a+'人乗りの車で移動します。全員が乗るには何台いりますか。',b+1,b+'台では'+rem+'人乗れないので、もう1台いります','台');
   return Q(total+'この玉を'+a+'こずつ分けます。何組できて、何こあまりますか。答えは「'+b+'あまり'+rem+'」の形で書きましょう。',b+'あまり'+rem,total+'＝'+a+'×'+b+'＋'+rem);
  }
  if(['add','sub','largeadd','mentaladd','mentalsub','hundredsub'].includes(k)){
   if(L!==2)return null;
   let x=1200+a*130,y=100+b*40,z=50+c*20;
   if(k==='sub'||k==='mentalsub'||k==='hundredsub')return Q(x+'まいのカードから'+y+'まい使い、'+z+'まい使いました。残りは何まいですか。',x-y-z,x+'－'+y+'－'+z+'＝'+(x-y-z),'まい');
   return Q('図書室に本が'+x+'さつあります。'+y+'さつ借りられ、そのあと'+z+'さつ返りました。今は何さつですか。',x-y+z,x+'－'+y+'＋'+z+'＝'+(x-y+z),'さつ');
  }
  if(['decimaladd','decimalsub','decimalcompare','decimalline','decimalfraction'].includes(k)&&L===2){
   let x=(20+a)/10,y=(b+2)/10,fmt=n=>n.toFixed(1);
   if(k==='decimaladd')return Q('赤いテープは'+fmt(x)+'m、青は'+fmt(y)+'mです。合わせて何mですか。',Number(fmt(x+y)),fmt(x)+'＋'+fmt(y)+'＝'+fmt(x+y),'m');
   if(k==='decimalsub')return Q('テープが'+fmt(x)+'mあります。'+fmt(y)+'m使いました。残りは何mですか。',Number(fmt(x-y)),fmt(x)+'－'+fmt(y)+'＝'+fmt(x-y),'m');
  }
  if(['angle','triangleangle'].includes(k)){
   if(k==='angle')return Q('二等辺三角形の2つの底の角を重ねると、ぴったり重なりますか。','はい','2つの底の角は同じ大きさです');
   return Q('正三角形の角のうち、同じ大きさの角は何こありますか。',3,'正三角形の3つの角は同じ大きさです','こ');
  }
  if(['decimalpart','decimalplace'].includes(k)){
   let v=a*10+b;
   return k==='decimalpart'?Q('0.1が'+v+'こ分の数を小数で書きましょう。',v/10,'0.1が10こで1です'):Q((v/10)+'の小数第1位の数字は何ですか。',b,'小数点のすぐ右が小数第1位です');
  }
  return null;
 }
 function curriculumTask(k,L,s){
  const a=2+s%7,b=2+Math.floor(s/7)%7,c=2+Math.floor(s/49)%5;
  const F=(n,d)=>'〔F'+n+':'+d+'〕',f=(n,d)=>'F'+n+':'+d;
  if(['table','mulstep'].includes(k)&&k==='table'){
   if(L===0)return Q(a+'×'+b+'を九九で答えましょう。',a*b,a+'のだんの'+b+'番目の答えです');
   if(L===1)return Q('九九の表で、'+a+'のだんの'+b+'番目の答えはいくつですか。',a*b,a+'×'+b+'＝'+a*b);
   return Q('九九の表で、'+a+'のだんの'+b+'番目と'+(b+2)+'番目の答えは、いくつちがいますか。',2*a,'かけられる数の'+a+'を2回足した分です');
  }
  if(['hour','second'].includes(k)){
   let n=L===0?1:L===1?a:a+1,extra=L===0?0:L===1?5*b:10*b;
   let h=k==='hour',unit=h?'分':'秒',big=h?'時間':'分';
   if(L===2&&extra>=60)extra=50;
   return Q(n+big+(extra?extra+unit:'')+'は何'+unit+'ですか。',60*n+extra,'1'+big+'は60'+unit+'なので、60×'+n+'＋'+extra+'を計算します',unit);
  }
  if(['timeafter','timebefore','duration'].includes(k)){
   let start=480+a*5,delta=L===0?10:L===1?b*5:35+b*5,end=start+delta,tm=t=>Math.floor(t/60)+'時'+t%60+'分';
   if(k==='duration')return Q('午前'+tm(start)+'から午前'+tm(end)+'まで、何分間ですか。',delta,'時こくの間の時間を数えます','分');
   if(k==='timebefore')return Q('午前'+tm(end)+'に着きました。歩いた時間は'+delta+'分です。出発した時こくは何時何分ですか。',tm(start),'着いた時こくから'+delta+'分もどります');
   return Q('午前'+tm(start)+'に出発し、'+delta+'分歩きました。着いた時こくは何時何分ですか。',tm(end),'出発した時こくに'+delta+'分を足します');
  }
  if(['measure','km','lengthcalc','route'].includes(k)){
   if(k==='measure')return L===0?Q('校庭のまわりをはかるのに使う道具は何ですか。','まきじゃく','長い道のりはまきじゃくではかれます'):Q('まきじゃくで'+a+'mずつ'+b+'回はかりました。全部で何mですか。',a*b,a+'×'+b+'＝'+a*b,'m');
   if(k==='km')return Q(a+'km'+(b*100)+'mは何mですか。',a*1000+b*100,'1km＝1000mです','m');
   if(k==='route')return Q(L===0?'家から公園まで'+a+'kmです。家から公園までを往復すると何kmですか。':'家から公園まで'+a+'km、公園から学校まで'+b+'kmです。家から学校までを往復すると何kmですか。',L===0?2*a:2*(a+b),'行きと帰りの道のりを合わせます','km');
   return Q(a+'km'+b*100+'mと'+c*100+'mを合わせると何mですか。',a*1000+b*100+c*100,'kmをmに直して足します','m');
  }
  if(['order','associate','assocuse'].includes(k)){
   if(k==='order')return Q(L===0?a+'×'+b+'×'+c+'を左から計算しましょう。':'1箱に'+a+'ふくろ、1ふくろに'+b+'こ入っています。'+c+'箱では何こですか。',a*b*c,'左から順にかけても求められます',L===0?'':'こ');
   if(k==='associate')return Q(a+'×'+b+'×5を、先に'+b+'×5を計算して求めましょう。',a*b*5,b+'×5＝'+b*5+'を先に計算します');
   return Q('1ふくろに'+a+'こずつ、2ふくろを1箱に入れます。'+b+'箱では何こですか。',a*2*b,'('+a+'×2)×'+b+'＝'+a*2*b,'こ');
  }
  if(['distribute','expand','distword'].includes(k)){
   if(k==='distribute')return Q('1本'+(a*10)+'円のえん筆と、1こ'+(b*10)+'円のキャップをそれぞれ'+c+'こ買います。代金は何円ですか。',(a+b)*10*c,'('+a*10+'＋'+b*10+')×'+c+'＝'+(a+b)*10*c,'円');
   if(k==='expand')return Q(L===0?'('+a+'＋'+b+')×'+c+'を計算しましょう。':'('+a+'＋'+b+')×'+c+'を分けて計算したときの答えはいくつですか。',(a+b)*c,a+'×'+c+'＋'+b+'×'+c+'＝'+(a+b)*c);
   return Q('1箱にあめが'+(a+c)+'こ入っています。'+b+'箱から、1箱につき'+c+'こずつ配ると、残りは何こですか。',a*b,'1箱の残りを求めて箱の数をかけます','こ');
  }
  if(['boxadd','boxsub','boxmul','boxdiv','boxdiagram'].includes(k)){
   let n=a*b;
   if(k==='boxdiagram')return Q('はじめにシールが□まいありました。'+a+'まい配ると、'+b+'まい残りました。はじめの数は何まいですか。',a+b,a+'＋'+b+'＝'+(a+b),'まい');
   if(k==='boxadd')return Q(L===0?'□＋'+a+'＝'+(a+b)+'の□はいくつですか。':'シールが□まいあります。'+a+'まいもらうと'+(a+b)+'まいになりました。はじめは何まいですか。',b,(a+b)+'－'+a+'＝'+b);
   if(k==='boxsub')return Q('□－'+a+'＝'+b+'の□はいくつですか。',a+b,b+'＋'+a+'＝'+(a+b));
   if(k==='boxmul')return Q('□×'+b+'＝'+n+'の□はいくつですか。',a,n+'÷'+b+'＝'+a);
   return Q(n+'÷□＝'+b+'の□はいくつですか。',a,n+'÷'+b+'＝'+a);
  }
  return null;
 }
 function fractionTask(k,L,s){
  const d=2+s%9,n=1+Math.floor(s/9)%(d-1),m=1+Math.floor(s/72)%(d-n);
  const F=(a,b)=>'〔F'+a+':'+b+'〕',f=(a,b)=>'F'+a+':'+b;
  if(k==='fractionpart'){
   if(L===0)return Q('1mのテープを同じ長さに'+d+'等分しました。1こ分は何mですか。',f(1,d),'1mを'+d+'等分した1こ分は'+F(1,d)+'mです','m');
   if(L===1)return Q('1mのテープを同じ長さに'+d+'等分しました。その'+n+'こ分は何mですか。',f(n,d),F(1,d)+'mが'+n+'こ分です','m');
   return Q('1mのテープを同じ長さに'+d+'等分しました。'+n+'こ分使いました。残りは何mですか。',f(d-n,d),'1mは'+F(d,d)+'mです。'+F(n,d)+'mをひきます','m');
  }
  if(k==='fractionnames'){
   if(L===0)return Q(F(n,d)+'の分母はいくつですか。',d,'分数の下の数が分母です');
   if(L===1)return Q(F(n,d)+'の分子はいくつですか。',n,'分数の上の数が分子です');
   return Q('1mを'+d+'等分した'+n+'こ分を分数で表します。分母はいくつですか。',d,'同じ大きさに分けた数の'+d+'が分母です');
  }
  if(k==='fractionone'){
   if(L===0)return Q(F(1,d)+'をいくつ集めると1になりますか。',d,F(1,d)+'が'+d+'こで1です');
   if(L===1)return Q('1Lの水を'+d+'等分しました。'+F(1,d)+'Lを何こ集めると1Lになりますか。',d,F(1,d)+'Lが'+d+'こで1Lです','こ');
   return Q('1mのテープを'+d+'等分した1こ分は'+F(1,d)+'mです。'+n+'こ集めると何mですか。',f(n,d),F(1,d)+'mが'+n+'こ分です','m');
  }
  if(k==='fractioncompare'){
   if(L===2)return Q('赤いテープは'+F(n,d)+'m、青いテープは'+F(n+1,d)+'mです。青は赤より何m長いですか。',f(1,d),'分母が同じなので、分子の'+(n+1)+'から'+n+'をひきます','m');
   return Q(F(n,d)+'と'+F(n+1,d)+'では、大きいほうを分数で答えましょう。',f(n+1,d),'分母が同じなので分子をくらべます');
  }
  if(k==='fractionadd'||k==='fractionsub'){
   let sub=k==='fractionsub';
   if(L===0){let x=sub?n+1:n,y=sub?1:m;return Q(F(x,d)+(sub?'－':'＋')+F(y,d)+'を計算しましょう。',f(sub?x-y:x+y,d),'分母はそのままで、分子を'+(sub?'ひきます':'足します'))}
   if(L===1)return Q(sub?'水が1Lあります。'+F(n,d)+'L飲むと、残りは何Lですか。':'赤いテープは'+F(n,d)+'m、青いテープは'+F(m,d)+'mです。合わせて何mですか。',f(sub?d-n:n+m,d),sub?'1Lは'+F(d,d)+'Lです。分子をひきます':'分母が同じなので分子を足します',sub?'L':'m');
   if(sub)return Q('1mのテープから赤い部分として'+F(n,d)+'mを切り取りました。残りからさらに青い部分を'+F(m,d)+'m切り取りました。残りは何mですか。',f(d-n-m,d),'1mは'+F(d,d)+'mです。'+n+'こ分と'+m+'こ分をひきます','m');
   return Q('水が入った入れ物が2つあります。1つ目は'+F(n,d)+'L、2つ目は'+F(m,d)+'Lです。合わせると何Lですか。',f(n+m,d),F(1,d)+'Lが合わせて'+(n+m)+'こ分です','L');
  }
  return null;
 }
 // Application questions require choosing a relationship or interpreting a situation.
 function application(k,s){
  const a=2+s%7,b=2+Math.floor(s/7)%7,c=2+Math.floor(s/49)%5;
  if(k==='mulstep')return Q('九九の表で、'+a+'のだんの答えが'+(a*b)+'から'+(a*(b+2))+'になりました。かける数はいくつふえましたか。',2,'答えのちがい'+(2*a)+'は、'+a+'が2つ分です');
  if(k==='times10')return Q('1ふくろに'+a+'こずつ玉が入っています。10ふくろ入った箱が'+b+'箱あります。玉は全部で何こですか。',a*10*b,a+'×10×'+b+'＝'+a*10*b,'こ');
  if(k==='times0')return Q('1箱に'+a+'この玉を入れます。箱が0箱のときと1箱のときでは、玉の数は何こちがいますか。',a,a+'×1－'+a+'×0＝'+a,'こ');
  if(k==='mulbox')return Q('同じ数ずつ玉が入った箱が'+b+'箱あります。全部で'+(a*b)+'こです。1箱に何こ入っていますか。',a,a*b+'÷'+b+'＝'+a,'こ');
  if(k==='divmix')return Q(a*(b+2)+'この玉を'+a+'人で同じ数ずつ分けます。1人が2こずつ使うと、1人分は何こ残りますか。',b,a*(b+2)+'÷'+a+'－2＝'+b,'こ');
  if(k==='share')return Q(a*b+'まいのカードを'+a+'人で同じ数ずつ分けます。1人がもらった数を2倍すると何まいですか。',b*2,a*b+'÷'+a+'×2＝'+b*2,'まい');
  if(k==='group')return Q(a*(b+1)+'このあめを'+a+'こずつふくろに入れます。1ふくろを配ると、何ふくろ残りますか。',b,a*(b+1)+'÷'+a+'－1＝'+b,'ふくろ');
  if(k==='divcheck')return Q(a*b+'÷'+a+'の答えを□とします。たしかめの式は□×'+a+'＝'+a*b+'です。□はいくつですか。',b,a*b+'÷'+a+'＝'+b);
  if(k==='divten')return Q(a*b*10+'この玉を'+a+'こずつ分けると、'+a*b+'この玉を同じように分けたときの何倍の組ができますか。',10,'わる数は同じで、玉の数が10倍です','倍');
  if(k==='timeafter'||k==='timebefore'||k==='duration'){
   let start=8*60+a*5,dt=30+b*5,tm=t=>Math.floor(t/60)+'時'+t%60+'分';
   if(k==='duration')return Q('午前'+tm(start)+'に出発し、午前'+tm(start+dt)+'に着きました。かかった時間は何分ですか。',dt,'出発から到着までを数えます','分');
   if(k==='timebefore')return Q('午前'+tm(start+dt)+'に着きました。歩いた時間は'+dt+'分です。出発した時こくは何時何分ですか。',tm(start),'着いた時こくから'+dt+'分もどります');
   return Q('午前'+tm(start)+'に出発しました。歩くのに'+dt+'分かかりました。着いた時こくは何時何分ですか。',tm(start+dt),'出発時こくに'+dt+'分を足します');
  }
  if(k==='factor')return Q('赤は'+(a*5)+'cm、青は'+(a*5*b)+'cmです。青を2本合わせると、赤の何倍ですか。',b*2,'青1本は赤の'+b+'倍なので、2本では'+b*2+'倍です','倍');
  return null;
 }
 function basic(k,s){return fractionTask(k,0,s)||curriculumTask(k,0,s)||focused(k,0,s)||make(k,0,s)}
 function standard(k,s){return fractionTask(k,1,s)||curriculumTask(k,1,s)||focused(k,1,s)||make(k,1,s)}
 function topicChallenge(k,s){
  const focusedTask=fractionTask(k,2,s)||application(k,s)||curriculumTask(k,2,s)||focused(k,2,s);if(focusedTask)return focusedTask;
  const a=2+s%7,b=2+Math.floor(s/7)%7,c=2+Math.floor(s/49)%5;
  const F=(n,d)=>'〔F'+n+':'+d+'〕',f=(n,d)=>'F'+n+':'+d;
  switch(k){
   case 'table':case 'mulstep':return Q(a+'×'+b+'と'+a+'×'+(b+2)+'の答えのちがいはいくつですか。',2*a,'かけられる数の'+a+'を2回足します');
   case 'times10':return Q('1ふくろに'+a+'この玉が入っています。10ふくろ入った箱が10箱あります。玉は全部で何こですか。',a*100,a+'×10×10＝'+a*100,'こ');
   case 'times0':return Q('1ふくろに'+a+'こ入る玉を0ふくろ用意しました。玉は何こですか。',0,a+'×0＝0','こ');
   case 'mulbox':return Q('□×'+b+'＝'+a*b+'です。□に入る数はいくつですか。',a,a*b+'÷'+b+'＝'+a);
   case 'share':return Q(a*b+'この玉を'+a+'人で分けます。1人が1こ使うと、1人分は何こですか。',b-1,a*b+'÷'+a+'－1＝'+(b-1),'こ');
   case 'group':return Q(a*b+'この玉を'+a+'こずつふくろに入れ、1ふくろをあげました。のこりは何ふくろですか。',b-1,a*b+'÷'+a+'－1＝'+(b-1),'ふくろ');
   case 'divcheck':return Q('□×'+a+'＝'+a*b+'です。□をわり算で求めると、いくつですか。',b,a*b+'÷'+a+'＝'+b);
   case 'divten':return Q(a*b*10+'÷'+a+'の答えは、'+a*b+'÷'+a+'の何倍ですか。',10,'わられる数が10倍で、わる数は同じです','倍');
   case 'divmix':return Q(a*b+'この玉を'+a+'人で分けます。1人が2こ使うと、1人分は何こですか。',b-2,a*b+'÷'+a+'－2＝'+(b-2),'こ');
   case 'add':case 'sub':case 'largeadd':case 'addtrick':case 'mentaladd':case 'mentalsub':case 'hundredsub':case 'change':{
    let x=300+a*31,y=50+b*13,z=20+c*7;
    if(k==='sub'||k==='mentalsub'||k==='hundredsub')return Q(x+'まいのカードから'+y+'まい使い、さらに'+z+'まい使いました。残りは何まいですか。',x-y-z,x+'－'+y+'－'+z+'＝'+(x-y-z),'まい');
    if(k==='change')return Q('1000円で'+(100+a*20)+'円のノートを2さつと、'+(100+b*20)+'円の本を買いました。おつりは何円ですか。',1000-2*(100+a*20)-(100+b*20),'代金を合わせて1000円からひきます','円');
    if(k==='addtrick')return Q((100+a)+'＋'+(200+b)+'＋'+(100-a)+'を、計算のくふうをして求めましょう。',400+b,'はじめと最後を足すと200です');
    return Q('図書室に本が'+x+'さつあります。'+y+'さつ借りられ、そのあと'+z+'さつ返りました。今は何さつですか。',x-y+z,x+'－'+y+'＋'+z+'＝'+(x-y+z),'さつ');}
   case 'timeafter':case 'timebefore':case 'duration':case 'hour':case 'second':{
    let start=480+a*5,d=b*5,e=c*5,tm=t=>Math.floor(t/60)+'時'+t%60+'分';
    if(k==='timebefore')return Q('午前'+tm(start+d+e)+'に家に着きました。帰りに'+d+'分、買い物に'+e+'分かかりました。家に向かい始めた時こくは何時何分ですか。',tm(start),'着いた時こくから'+(d+e)+'分もどります');
    if(k==='duration')return Q('午前'+tm(start)+'から午前'+tm(start+d+e)+'まで、歩いた時間が'+d+'分、休んだ時間が'+e+'分でした。全部で何分ですか。',d+e,d+'＋'+e+'＝'+(d+e),'分');
    if(k==='hour'||k==='second')return Q(k==='hour'?'1時間'+d+'分は何分ですか。':'1分'+d+'秒は何秒ですか。',60+d,'60と'+d+'を足します',k==='hour'?'分':'秒');
    return Q('午前'+tm(start)+'に出発し、'+d+'分歩いて、公園で'+e+'分遊びました。遊び終わった時こくは何時何分ですか。',tm(start+d+e),'出発時こくに歩いた時間と遊んだ時間を足します');}
   case 'readnum':case 'place':case 'compare':case 'numline':case 'power':case 'div10':case 'largeadd':{
    let x=a*10000+b*1000;
    if(k==='place')return Q(x+'を10倍した数の千の位の数字は何ですか。',0,'10倍すると千の位は0です');
    if(k==='power'||k==='div10')return C(k==='power'?x+'×100':x+'0÷10',k==='power'?x*100:x);
    return Q('1万を'+a+'こ、1000を'+b+'こ合わせた数と、その数より1000大きい数を合わせるといくつですか。',2*x+1000,x+'＋'+(x+1000)+'＝'+(2*x+1000));}
   case 'tabledata':case 'bar':case 'scale':case 'other':case 'cross':case 'barcompare':{
    let x=a*4,y=b*2,z=c*3;return Q('本を借りた人は月曜'+x+'人、火曜'+y+'人、水曜'+z+'人でした。月曜と水曜を合わせた人数は火曜より何人多いですか。',x+z-y,x+'＋'+z+'－'+y+'＝'+(x+z-y),'人');}
   case 'measure':return Q('校庭のまわりを'+a+'mずつ、同じ長さに分けてはかりました。'+b+'回はかると何mですか。',a*b,a+'×'+b+'＝'+a*b,'m');
   case 'km':case 'lengthcalc':case 'route':return Q('家から公園まで'+a+'km、公園から学校まで'+b+'kmです。家から公園を通って学校へ行き、同じ道を家まで帰ります。全部で何km歩きますか。',2*(a+b),'('+a+'＋'+b+')×2＝'+2*(a+b),'km');
   case 'remainder':case 'rembound':case 'remcheck':case 'roundrem':{
    let n=a*b+1;return Q(n+'人が'+a+'人乗りの車で移動します。全員が乗るには車は何台いりますか。',b+1,b+'台では1人乗れないので、もう1台いります','台');}
   case 'gram':case 'weighscale':case 'kg':case 'weightguess':case 'weightcalc':case 'weightshape':case 'ton':return Q('米が'+a+'kgあります。'+b*100+'g使いました。残りは何gですか。',a*1000-b*100,a+'kg＝'+a*1000+'g。'+a*1000+'－'+b*100+'＝'+(a*1000-b*100),'g');
   case 'radius':case 'diameter':case 'center':case 'circlerule':case 'sphere':case 'sliceball':{
    let x=a+2;return Q('直径が'+(x*2)+'cmの円と、半径が'+(x+1)+'cmの円では、半径はどちらが何cm長いですか。','後の円が1cm長い','最初の円の半径は'+x+'cm、後の円は'+(x+1)+'cmです');}
   case 'factor':case 'multiplyfactor':case 'basefactor':case 'chain':return Q('赤いテープは'+a*5+'cmです。青は赤の'+b+'倍、黄は青の2倍です。黄は何cmですか。',a*5*b*2,a*5+'×'+b+'×2＝'+a*5*b*2,'cm');
   case 'order':case 'associate':case 'assocuse':return Q(a+'×'+b+'×5を、先に'+b+'×5を計算して求めましょう。',a*b*5,b+'×5＝'+b*5+'、'+a+'×'+b*5+'＝'+a*b*5);
   case 'roundmul':return Q('1箱に'+a*10+'こずつ玉が入っています。'+b+'箱では何こですか。',a*10*b,a*10+'×'+b+'＝'+a*10*b,'こ');
   case 'mul2':case 'carry':case 'mul3':case 'zero':case 'mentalmul':{
    let n=k==='mul3'?100+a*10+b:k==='zero'?100+a*10:10*a+b;return Q('1箱に'+n+'こずつ玉が入っています。'+c+'箱では何こですか。',n*c,n+'×'+c+'＝'+n*c,'こ');}
   case 'distribute':case 'expand':case 'distword':return Q('1本'+a*10+'円のえん筆と、1こ'+b*10+'円のキャップを、それぞれ'+c+'こずつ買います。代金は何円ですか。',(a+b)*10*c,'('+a*10+'＋'+b*10+')×'+c+'＝'+(a+b)*10*c,'円');
   case 'fractionpart':{let d=3+a,n=1+b%(d-1);return Q('1mのテープを同じ長さに'+d+'等分しました。その'+n+'こ分は何mですか。',f(n,d),F(1,d)+'mが'+n+'こ分です','m')}
   case 'fractionnames':return Q(F(a,a+2)+'の分子と分母をくらべると、分母は分子よりいくつ大きいですか。',2,'分母から分子をひきます');
   case 'fractionone':return Q('1Lの水を'+(a+2)+'等分しました。'+F(1,a+2)+'Lを何こ集めると1Lになりますか。',a+2,F(1,a+2)+'Lが'+(a+2)+'こで1Lです','こ');
   case 'fractionline':{let d=a+2,n=1+b%(d-1);return Q('0から1を'+d+'等分した数直線で、0から'+n+'目盛り進んだところはどの分数ですか。',f(n,d),'1目盛りは'+F(1,d)+'です')}
   case 'fractioncompare':{let d=a+2,n=1+b%(d-1);return Q(F(n,d)+'mと'+F(n+1,d)+'mでは、長いほうは何mですか。',f(n+1,d),'分母が同じなので分子をくらべます','m')}
   case 'fractionadd':case 'fractionsub':{let d=a+3,n=1+b%(d-2),m=1+c%(d-n-1);
    if(k==='fractionsub')return Q('水が1Lあります。'+F(n,d)+'L飲むと、残りは何Lですか。',f(d-n,d),'1Lは'+F(d,d)+'Lです。分子をひきます','L');
    return Q('赤いテープは'+F(n,d)+'m、青いテープは'+F(m,d)+'mです。合わせて何mですか。',f(n+m,d),'分母はそのままで分子を足します','m');}
   case 'triangle':case 'isosceles':case 'equilateral':return Q('3辺が'+a+'cm、'+a+'cm、'+(k==='equilateral'?a:a+1)+'cmの三角形は何という三角形ですか。',k==='equilateral'?'正三角形':'二等辺三角形','同じ長さの辺を数えます');
   case 'angle':return Q('二等辺三角形の底の角の1つと、もう1つの底の角を重ねます。ぴったり重なりますか。','はい','二等辺三角形の2つの底の角は同じ大きさです');
   case 'triangleangle':return Q('正三角形と二等辺三角形で、3つの角が全部同じ大きさなのはどちらですか。','正三角形','正三角形は3つの角が同じ大きさです');
   case 'tile':return Q('1辺'+a+'cmの正三角形を'+b+'まい、辺を合わせて横に並べます。上に出る辺の長さの合計は何cmですか。',a*b,a+'×'+b+'＝'+a*b,'cm');
   case 'decimalpart':case 'decimalplace':case 'decimalcompare':case 'decimalline':case 'decimalfraction':case 'decimaladd':case 'decimalsub':{
    let x=2+a/10,y=b/10;
    if(k==='decimalfraction')return Q(x.toFixed(1)+'を分母10の分数で表しましょう。','F'+(20+a)+':10','0.1が'+(20+a)+'こ分です');
    if(k==='decimalcompare')return Q(x.toFixed(1)+'mと'+(x+y).toFixed(1)+'mでは、長いほうは何mですか。',Number((x+y).toFixed(1)),'小数の位をくらべます','m');
    if(k==='decimalline')return Q(x.toFixed(1)+'から0.1ずつ'+b+'目盛り進むと、いくつですか。',Number((x+y).toFixed(1)),'0.1を'+b+'回足します');
    if(k==='decimaladd')return C(x.toFixed(1)+'＋'+y.toFixed(1),Number((x+y).toFixed(1)));
    return Q('テープは'+x.toFixed(1)+'mです。'+y.toFixed(1)+'m使うと、残りは何mですか。',Number((x-y).toFixed(1)),'小数点をそろえてひきます','m');}
   case 'roundtwo':case 'multwo':case 'partial':case 'multhreetwo':{
    let x=k==='multhreetwo'?100+a*10+b:10*a+b,y=10*b+c;
    if(k==='partial')return Q(x+'×'+y+'の筆算で、十の位をかけた部分はいくつですか。',x*b*10,x+'×'+b*10+'＝'+x*b*10);
    return Q('1箱に'+x+'本ずつえん筆が入っています。'+y+'箱では何本ですか。',x*y,x+'×'+y+'＝'+x*y,'本');}
   case 'boxadd':case 'boxsub':case 'boxmul':case 'boxdiv':case 'boxdiagram':{
    let n=a*b;return Q(k==='boxsub'?'□－'+b+'＝'+a+'の□に入る数は？':k==='boxmul'?'□×'+b+'＝'+n+'の□に入る数は？':k==='boxdiv'?n+'÷□＝'+b+'の□に入る数は？':'□＋'+b+'＝'+(a+b)+'の□に入る数は？',k==='boxsub'?a+b:a,'式を逆に考えてたしかめます');}
  }
 }
 function illustrated(k,l,s,q){
  let a=2+s%7,b=2+Math.floor(s/7)%7,c=2+Math.floor(s/49)%5;
  if(k==='fractionline'){
   const d=3+s%6,n=1+Math.floor(s/6)%(d-1);
   let prompt=l===0?'数直線の赤い点は、どの分数の位置ですか。':
    l===1?'数直線で、赤い点は0から1目盛り分のいくつ分ですか。分数で答えましょう。':
    '数直線の赤い点から1までの長さは、どの分数ですか。';
   let v=l===2?d-n:n;
   return {...Q(prompt,'F'+v+':'+d,'0から1を'+d+'等分しているので、1目盛りは〔F1:'+d+'〕です。'+(l===2?'赤い点から1までは':'赤い点までは')+v+'目盛り分です'),diagram:{type:'line',den:d,mark:n}};
  }
  if(['bar','scale','barcompare','tabledata','other','cross'].includes(k)){
   let step=2*(1+s%3),v=[a,b,c].map(x=>x*step);if(v[0]+v[2]<=v[1])v[0]=v[1]+step; if(v[0]+v[1]<v[2])v[2]=v[0]+v[1];let labels=['月','火','水'];
   let prompt,answer,why;
   if(k==='scale'){prompt='ぼうグラフの1目盛りは何人ですか。';answer=step;why='目盛りの数字の間を見て考えます'}
   else if(k==='barcompare'){prompt='月よう日と火よう日では、人数の多い日は少ない日より何人多いですか。';answer=Math.abs(v[0]-v[1]);why='多い人数から少ない人数をひきます'}
   else if(k==='cross'||l===2){prompt='月よう日と水よう日を合わせると、火よう日より何人多いですか。';answer=v[0]+v[2]-v[1];why='月よう日と水よう日の人数を足して、火よう日の人数をひきます'}
   else if(k==='other'){prompt='月よう日と火よう日を合わせた人数は、水よう日より何人多いですか。';answer=v[0]+v[1]-v[2];why='月よう日と火よう日を足して、水よう日をひきます'}
   else {prompt=l===0?'ぼうグラフを見て、月よう日の人数は何人ですか。':'ぼうグラフを見て、3日間の人数は合わせて何人ですか。';answer=l===0?v[0]:v.reduce((x,y)=>x+y,0);why=l===0?'月よう日のぼうの高さを読みます':'3日間の人数を足します'}
   return {...Q(prompt,answer,why,'人'),diagram:{type:'bar',values:v,step,labels}};
  }
  return q;
 }
 const cache=new Map();
 function generateUnit(u){
  if(cache.has(u))return cache.get(u);
  const out=[],seen=new Map();
  root.parkCurriculum[u].forEach(([skill,k],topic)=>{
   for(let level=0;level<3;level++)for(let s=0;s<245;s++){
    const base=level===2?topicChallenge(k,s):level===1?standard(k,s):basic(k,s);
    const original=base&&illustrated(k,level,s,base);
    const visual=original&&root.atlasVisualize?root.atlasVisualize(k,level,s,original):original;
    const q=visual&&root.atlasStudyHint?root.atlasStudyHint(k,visual,level):visual;
    if(!q||!q.prompt||!q.answer)continue;
    const signature=q.prompt.normalize('NFKC').replace(/\s/g,'')+JSON.stringify(q.diagram||null);
    const tag=topic+':'+level;
    if(seen.has(signature)){const existing=seen.get(signature);if(!existing.tags.includes(tag))existing.tags.push(tag);continue}
    const item={...q,id:'p4u'+u+'t'+topic+'l'+level+'s'+s,topic,level,skill,tags:[tag],kind:['basic','applied','cbt'][level]};
    seen.set(signature,item);out.push(item);
   }
  });
  // Add task families that change the reasoning required, not just the numbers.
  for(const item of root.atlasVariety?.generate(u)||[]){
   const signature=item.prompt.normalize('NFKC').replace(/\s/g,'')+JSON.stringify(item.diagram||null);
   if(seen.has(signature)){
    const existing=seen.get(signature);
    for(const tag of item.tags)if(!existing.tags.includes(tag))existing.tags.push(tag);
    // Prefer the reviewed task and its matching answer format.
    Object.assign(existing,{...item,tags:existing.tags});
   }else{seen.set(signature,item);out.push(item)}
  }
  for(const q of out)if(!q.family){
   q.family='legacy:'+q.topic+':'+q.prompt.normalize('NFKC').replace(/[0-9]+(?:\.[0-9]+)?/g,'#').replace(/〔F#:#〕/g,'分数');
  }
  cache.set(u,out);return out;
 }
 root.parkBank={generateUnit};
})(typeof window==='undefined'?globalThis:window);
