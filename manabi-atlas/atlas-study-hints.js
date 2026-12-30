(function(root){
 const targets=new Set(['table','mulstep','times10','times0','mulbox','timeafter','timebefore','duration','hour','second','readnum','place','compare','numline','power','div10','gram','weighscale','kg','weightguess','weightcalc','weightshape','ton','radius','diameter','center','circlerule','sphere','sliceball','fractionpart','fractionnames','fractionone','fractionline','fractioncompare','fractionadd','fractionsub','triangle','isosceles','equilateral','angle','triangleangle','tile','decimalpart','decimalplace','decimalcompare','decimalline','decimalfraction','decimaladd','decimalsub']);
 const F=(n,d)=>'〔F'+n+':'+d+'〕';
 root.atlasStudyHint=function(k,q,l){
  if(!targets.has(k))return q;
  let d=q.diagram||{},p=q.prompt,nums=(p.match(/\d+(?:\.\d+)?/g)||[]).map(Number),h=q.hint||'',hint='';
  if(d.type==='dots')hint='横の1だんにある点を数えよう。その数を、だんの数だけ足すと考えて、かけ算の式にしよう。';
  else if(d.type==='tenbags')hint='ふくろ1つには10こあります。ふくろの数だけ10を足してみよう。';
  else if(d.type==='emptyrows')hint='全部の数を、図のわくの数で同じ数ずつ分けます。わり算を考えよう。';
  else if(d.type==='clock'){
   let mins=d.m,dist=(p.match(/(\d+)分/)||[])[1];
   hint='長い針が12から数字1つ分進むと5分です。今は'+mins+'分です。'+(dist?'そこから'+dist+'分'+(k==='timebefore'?'もどして':'進めて')+'、60分で1時間になることに気をつけよう。':'短い針と長い針を順に読もう。');
  }else if(d.type==='twoClocks')hint='左の時計と右の時計の長い針を見よう。5分ずつ進めて、短い針が次の時に進むかも確かめよう。';
  else if(d.type==='bigline')hint='左はしと右はしの数字を見よう。間は'+d.count+'こに分かれています。数字の差を'+d.count+'でわると1目盛りの数です。左から赤い点まで目盛りを数えよう。';
  else if(d.type==='dial')hint='となり合う数字の差と、その間の小さな目盛りの数を見よう。小さい1目盛りは'+d.step+'gです。0から針まで'+d.mark+'目盛り数えて、'+d.step+'×'+d.mark+'を考えよう。';
  else if(d.type==='weightbars')hint='赤と青のねん土の重さを、それぞれ図の数字で読もう。合わせるときは、同じgどうしを足します。';
  else if(d.type==='circleMeasure')hint=d.kind==='diameter'?'直径は中心を通って円のはしから反対のはしまでです。半径はその半分なので、'+d.value+'÷2を考えよう。':'赤い線は中心から円のはしまでの半径です。直径は半径2つ分なので、'+d.value+'×2を考えよう。';
  else if(d.type==='triExact')hint=d.angles?'同じ長さの辺を探そう。その向かいにある角をくらべよう。正三角形なら3つの角は同じ大きさです。':'3つの辺の長さを1つずつ読もう。同じ長さの辺が3つなら正三角形、2つなら二等辺三角形です。';
  else if(d.type==='sphere')hint='球の中心から表面までが半径です。中心を通って反対の表面まで進むと半径2つ分で直径になります。切り口を聞かれたら、平らに切った面の形を考えよう。';
  else if(d.type==='decimalgrid')hint='大きなわく1つが1、小さいわく1つが0.1です。色のついた大きなわくと、残りの小さいわくを別々に数えよう。';
  else if(d.type==='decimalLine')hint='小さい1目盛りは0.1です。左はしの'+d.start+'から、赤い点まで'+d.mark+'目盛り進みます。0.1ずつ足してみよう。';
  else if(d.type==='strip'){
   let r=d.rows[0];hint='1mを'+r.d+'等分したテープの1こ分は'+F(1,r.d)+'mです。';
   if(d.rows.length===1)hint+='色のついた部分が何こ分か数えよう。';
   else hint+='それぞれ色のついた部分が何こ分か数えよう。'+(k==='fractionsub'?'多いほうのこ数から少ないほうをひきます。':k==='fractionadd'?'色のついたこ数を足します。':'色のついたこ数をくらべます。');
  }else if(d.type==='line')hint='0から1までが'+d.den+'等分されています。1目盛りは'+F(1,d.den)+'です。赤い点が0から何目盛り目か数えよう。';
  else if(d.type==='circle')hint='円のまん中の点から、円のはしまで線を引くことを考えよう。まん中の点と円のはしの点をくらべよう。';
  else if(k==='hour'||k==='second')hint=k==='hour'?'1時間は60分です。時間の数に60をかけよう。':'1分は60秒です。分の数に60をかけよう。';
  else if(k==='timeafter'||k==='timebefore'||k==='duration')hint='時こくを時間と分に分けよう。1時間は60分です。分が60になったら1時間に直して、前後の時こくを考えよう。';
  else if(k==='kg'||k==='ton')hint=k==='kg'?'1kgは1000gです。kgの分を先にgに直し、残りのgを合わせよう。':'1tは1000kgです。tの数に1000をかけよう。';
  else if(k==='gram')hint='1円玉1まいが1gです。1gが何こ分あるか考えよう。';
  else if(k==='weightcalc')hint='kgとgがあれば、先に1kg＝1000gを使ってgに直そう。合わせるなら足し、使った残りならひきます。';
  else if(k==='weightguess')hint='1円玉1まいは1gです。ランドセルは手で持つと、1円玉1まいよりずっと重いね。1000gが1kgであることを思い出そう。';
  else if(k==='weightshape')hint='ねん土を足したり取ったりしていないか見よう。形だけを変えたとき、重さはどうなるかな。';
  else if(['radius','diameter','circlerule','sphere','center','sliceball'].includes(k))hint='中心から円のはしや球の表面までが半径です。中心を通って反対側までが直径で、半径2つ分です。';
  else if(['triangle','isosceles','equilateral','angle','triangleangle','tile'].includes(k))hint='辺の長さと角の大きさを分けて考えよう。正三角形は3辺が同じ長さ、二等辺三角形は2辺が同じ長さです。';
  else if(k.startsWith('fraction')){
   if(k==='fractionnames')hint='分数の横線の下が分母、上が分子です。問題の分数の下の数字を見よう。';
   else if(k==='fractionone')hint='分母は1を同じ大きさに分けた数です。分子が1の分数を分母の数だけ集めると1になります。';
   else if(k==='fractionadd'||k==='fractionsub')hint='分母が同じか確かめよう。同じ分母なら、1こ分の大きさはそのままです。分子どうしを'+(k==='fractionadd'?'足して':'ひいて')+'考えよう。';
   else if(k==='fractioncompare')hint='分母が同じなら、1こ分の大きさも同じです。分子が何こ分を表すかくらべよう。';
   else hint='全体をいくつに同じ大きさに分けたかが分母です。そのうち何こ分かが分子です。問題の数字を分けて見よう。';
  }else if(k.startsWith('decimal')){
   hint=k==='decimaladd'||k==='decimalsub'?'小数点をたてにそろえよう。1の位どうし、0.1の位どうしを'+(k==='decimaladd'?'足します。':'ひきます。'):'1が10こに分かれた1こ分が0.1です。1の位と0.1の位を分けて数えよう。';
  }else if(['readnum','place','compare','power','div10'].includes(k))hint='右から一、十、百、千、万の位です。位をそろえて数字を置こう。'+(k==='power'||k==='div10'?'10倍すると各数字は1つ上の位に移ります。':'数字がどの位にあるか確かめよう。');
  else if(k==='times0')hint='同じ数を何回足すか考えよう。0回なら、足すものはありません。';
  else if(k==='times10')hint='1つ分の数を10回足すと考えよう。10のまとまりが何こあるかも見てみよう。';
  else if(k==='mulstep')hint='かける数が1ふえると、かけられる数のまとまりが1つふえます。まとまり1つの数を見よう。';
  else if(k==='mulbox')hint='□に入る数は、かけ算を逆にしてわり算で求められます。答えの数を、分かっているかける数でわろう。';
  return hint?{...q,hint}:q;
 };
})(typeof window==='undefined'?globalThis:window);
