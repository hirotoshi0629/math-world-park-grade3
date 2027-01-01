// 三角形　教科書 p.57–65 の学習内容に合わせた練習
(function(root){
 const names=['辺の長さで三角形を分ける','コンパスで三角形をかく','円を使って三角形を調べる','二等辺三角形・正三角形の角','角の大きさをくらべる','三角形をしきつめる'];
 root.parkCurriculum[16].splice(0,6,...names.map((n,i)=>[n,['triangle','isosceles','equilateral','angle','angle','tile'][i]]));
 root.atlasPages[16]=['下',[[57,58],[59,59],[60,61],[62,63],[64,64],[65,65]]];
 const old=root.parkBank.generateUnit, cache=new Map();
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const P=(x,y)=>[x,y], line=(a,b,col='#41698b',w=2)=>'<path d="M'+a.join(' ')+'L'+b.join(' ')+'" stroke="'+col+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>';
 const txt=(p,s)=>'<text x="'+p[0]+'" y="'+p[1]+'" text-anchor="middle" font-size="16" fill="#284b6a">'+esc(s)+'</text>';
 const dot=(p)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="4" fill="#d95148"/>';
 const poly=(ps,col='#d7edf4')=>'<polygon points="'+ps.map(p=>p.join(',')).join(' ')+'" fill="'+col+'" stroke="#41698b" stroke-width="2"/>';
 const circle=(p,r)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" stroke="#6087a1" stroke-width="2" fill="none"/>';
 const svg=(h,s)=>'<svg viewBox="0 0 400 '+h+'" role="img" aria-label="三角形の学習の図" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
 const mid=(a,b,dx=0,dy=0)=>[(a[0]+b[0])/2+dx,(a[1]+b[1])/2+dy];
 function tri(sides,angle=false,turn=0){
  const [a,b,c]=sides, x=(a*a+c*c-b*b)/(2*c), y=Math.sqrt(Math.max(0,a*a-x*x));
  const scale=Math.min(230/c,125/y), raw=[[0,0],[c,0],[x,-y]],cx=c/2,cy=-y/2;
  const pts=raw.map(([X,Y])=>{let dx=(X-cx)*scale,dy=(Y-cy)*scale,t=turn*Math.PI/2;return [200+dx*Math.cos(t)-dy*Math.sin(t),100+dx*Math.sin(t)+dy*Math.cos(t)]});
  let s=poly(pts); if(!angle){[[0,2,a],[1,2,b],[0,1,c]].forEach(([i,j,v])=>{let p=mid(pts[i],pts[j]);let dx=p[0]-200,dy=p[1]-100,L=Math.hypot(dx,dy)||1;s+=txt([p[0]+19*dx/L,p[1]+19*dy/L+5],v+'cm')})}
  else pts.forEach((p,i)=>{let dx=200-p[0],dy=100-p[1],L=Math.hypot(dx,dy)||1;s+=txt([p[0]+19*dx/L,p[1]+19*dy/L+5],['あ','い','う'][i])});
  return svg(205,s);
 }
 function circles(r){let R=64, a=P(168,105),b=P(232,105),v=P(200,105-Math.sqrt(R*R-32*32));return svg(205,circle(a,R)+circle(b,R)+poly([a,b,v])+dot(a)+dot(b)+txt([a[0]-12,a[1]+18],'ア')+txt([b[0]+12,b[1]+18],'イ')+txt([v[0],v[1]-9],'ウ')+txt([200,190],'2つの円の半径は '+r+'cm'))}
 function compass(base,side){let scale=Math.min(22,210/(2*side+base),72/side,120/Math.sqrt(side*side-base*base/4)),a=P(200-base*scale/2,155),b=P(200+base*scale/2,155),v=P(200,155-Math.sqrt(side*side-base*base/4)*scale);return svg(240,line(a,b)+circle(a,side*scale)+circle(b,side*scale)+dot(a)+dot(b)+dot(v)+txt([a[0]-12,174],'イ')+txt([b[0]+12,174],'ウ')+txt([v[0],v[1]-8],'ア'))}
 function angles(a,b,len1,len2){let ray=(x,y,deg,len)=>[x+len*Math.cos(deg*Math.PI/180),y-len*Math.sin(deg*Math.PI/180)];let s='';[a,b].forEach((v,i)=>{let x=35+i*190,y=130,len=i?len2:len1,p=P(x,y);s+=line(p,P(x+len,y))+line(p,ray(x,y,v,len))+txt([x+8,y+21],i?'い':'あ')});return svg(165,s)}
 function tiles(n){let s='',w=48,h=w*Math.sqrt(3)/2;for(let row=0;row<n;row++)for(let j=0;j<=row;j++){let x=200-row*w/2+j*w,y=12+row*h;s+=poly([[x,y],[x-w/2,y+h],[x+w/2,y+h]],'#f8d67d');if(j<row)s+=poly([[x,y],[x+w,y],[x+w/2,y+h]],'#89c7df')}return svg(24+n*h,s)}
 function make(t,l,i,f,opts={}){
  const n=3+i%6, m=n+1+(Math.floor(i/6)%2), k=1+Math.floor(i/6)%3, turn=i%4;
  let p,a,e,h,d='',choices=null,unit='';
  const choice=(prompt,answer,wrong,explain,hint,diagram='')=>{p=prompt;a=answer;choices=[answer,...wrong];e=explain;h=hint;d=diagram};
  const num=(prompt,answer,explain,hint,diagram='',u='')=>{p=prompt;a=String(answer);e=explain;h=hint;d=diagram;unit=u};
  const names=['二等辺三角形','正三角形','どの辺もちがう三角形'];
  if(t===0){
   let type=i%3,sides=type===0?[n,n,n-1]:type===1?[n,n,n]:[n,n+1,n+2],name=names[type];
   if(l===0)choice('図の三角形を辺の長さで分けると、どのなかまですか。',name,[...names.filter(x=>x!==name),'四角形'],'同じ長さの辺を見くらべます。','辺の数字を見よう。',tri(sides,false,turn));
   else if(l===1)choice('色ぼうで三角形を作りました。'+sides.join('cm、')+'cmの三角形の説明はどれですか。', ['2つの辺だけが同じ長さ','3つの辺が同じ長さ','3つの辺がすべてちがう'][type],['2つの辺だけが同じ長さ','3つの辺が同じ長さ','3つの辺がすべてちがう','4つの辺が同じ長さ'].filter(x=>x!==['2つの辺だけが同じ長さ','3つの辺が同じ長さ','3つの辺がすべてちがう'][type]).slice(0,3),'同じ長さの辺の数に注目します。','3本の長さをくらべよう。');
   else num('二等辺三角形の同じ長さの辺は'+m+'cm、底辺は'+n+'cmです。まわりは何cmですか。',2*m+n,m+'＋'+m+'＋'+n+'＝'+(2*m+n)+'です。','同じ辺を2本数えよう。','','cm');
  }else if(t===1){
   let base=n,side=n+2;
   if(l===0)choice('底辺が'+base+'cm、ほかの2辺が'+side+'cmの二等辺三角形をかきます。頂点を決めるのに使う道具はどれですか。','コンパス',['分度器','三角じょうぎ','ものさし'],'同じ長さの辺をコンパスではかり取れます。','両はしから同じ長さのところを探そう。');
   else if(l===1)choice(base+'cmの底辺と、'+side+'cmずつの2辺をかきます。図のアを決める正しい方法はどれですか。','イとウを中心に、半径'+side+'cmの円をかく',['イとウを中心に、半径'+base+'cmの円をかく','アを中心に円を1つかく','イを中心に半径'+side+'cmの円だけをかく'],'2つの円の交わる点はイ、ウから同じ長さです。','コンパスの開きを変えずに使おう。',compass(base,side));
   else choice('正三角形の1辺を'+n+'cmにします。底辺をかいたあと、頂点を決める方法はどれですか。',n+'cmの開きで両はしを中心に円をかく',[ (n+1)+'cmの開きで両はしを中心に円をかく','底辺の真ん中だけを中心に円をかく','片方のはしからだけ線を引く'],'3辺がすべて同じ長さになるようにします。','底辺と同じ長さをコンパスにとろう。');
  }else if(t===2){
   if(l===0)choice('半径'+n+'cmの円で、中心から円のまわりまで線を何本か引きました。長さはどうですか。','どれも同じ',['向きでちがう','半分ずつちがう','中心からの向きで2倍になる'],'どれも同じ円の半径です。','半径に注目しよう。');
   else if(l===1)choice('図の三角形は何三角形ですか。','正三角形',['二等辺三角形だけ','どの辺もちがう三角形','四角形'],'アとイを中心とする円の半径が等しく、中心どうしの長さも半径と同じです。','3辺がそれぞれどの円の半径か考えよう。',circles(n));
   else num('同じ半径の2つの円で、どちらの円も相手の中心を通ります。半径が'+n+'cmのとき、両方の中心と交わる点を結んだ三角形のまわりは何cmですか。',3*n,'3辺とも半径と同じ'+n+'cmです。','3つの辺を足そう。',circles(n),'cm');
  }else if(t===3){
   if(l===0)choice('図の二等辺三角形で、同じ大きさの角はどれですか。','あ と い',['あ と う','い と う','3つとも同じ'],'同じ長さの辺の向かいにある角が等しいです。','同じ長さの2辺を探そう。',tri([n,n,n-1],true,0));
   else if(l===1)choice('正三角形の角を重ねてくらべると、どうなりますか。','3つとも同じ大きさ',['2つだけ同じ大きさ','3つとも大きさがちがう','1つだけ直角になる'],'正三角形の3つの角は等しいです。','紙を折って角を重ねることを考えよう。',tri([n,n,n],true,turn));
   else choice('二等辺三角形の底の2つの角が同じ大きさになるわけはどれですか。','向かい合う辺が同じ長さだから',['3つの辺が全部ちがうから','底辺だけが長いから','辺を長くかいたから'],'同じ長さの辺の向かいにある角は等しくなります。','辺とその向かいの角を対応させよう。',tri([n,n,n-1],true,0));
  }else if(t===4){
   let A=[30,45,60,90,110][i%5],B=l===0?(i%2?A: [60,30,90,45,110][i%5]):[60,30,90,45,110][i%5],same=A===B,answer=same?'同じ大きさ':A>B?'あのほうが大きい':'いのほうが大きい';
   if(l<2)choice('図の角の大きさをくらべましょう。',answer,['あのほうが大きい','いのほうが大きい','同じ大きさ','辺の長さがちがうのでくらべられない'].filter(x=>x!==answer),'角の大きさは辺の開きぐあいで決まります。','辺の長さではなく、開きぐあいを見よう。',angles(A,B,l?105:80,55));
   else choice('図の2つの角について、正しい説明はどれですか。',answer,['あのほうが大きい','いのほうが大きい','同じ大きさ','辺の長さがちがうのでくらべられない'].filter(x=>x!==answer),'角の大きさは辺の長さに関係なく、開きぐあいでくらべます。','頂点を重ねるつもりで見よう。',angles(A,B,105,55));
  }else{
   if(l===0)num('図の正三角形のもようには、小さい正三角形が何こありますか。',k*k,'1段ずつ数えると合わせて'+k*k+'こです。','上下を向いた三角形を両方数えよう。',tiles(k),'こ');
   else if(l===1)choice('図の中の大きな正三角形の1辺は、小さい正三角形の1辺の何こ分ですか。',k+'こ分',[ (k+1)+'こ分',(k+2)+'こ分','1こ分'].filter((v,j,ar)=>v!==k+'こ分'&&ar.indexOf(v)===j).concat(['4こ分','5こ分']).filter((v,j,ar)=>ar.indexOf(v)===j).slice(0,3),'外側の1辺に並ぶ小さい辺を数えます。','大きな三角形の下の辺を見よう。',tiles(k));
   else num('図と同じもようを'+(k+1)+'つ作ります。小さい正三角形は全部で何こいりますか。',k*k*(k+1),'1つのもように'+k*k+'こ使うので、'+k*k+'×'+(k+1)+'です。','1つ分を数えてからかけよう。',tiles(k),'こ');
  }
  let q={id:'triangle-book-'+t+'-'+l+'-'+i,topic:t,level:l,skill:names[t],tags:[t+':'+l],family:'triangle-book-'+t+'-'+l,kind:['basic','applied','application'][l],prompt:p,answer:String(a),explain:e,hint:h,unit,visual:d,diagram:null};
  if(choices){if(new Set(choices).size!==4)throw Error('duplicate triangle options '+p);let shift=i%4,opts=choices.slice(shift).concat(choices.slice(0,shift));q.choices=opts.map((v,j)=>['ABCD'[j],v]);q.answer=q.choices.find(c=>c[1]===a)[0]}
  return q;
 }

 // Main lesson tasks (□), fill-in tasks and vocabulary alongside practice (△).
 function lesson(t,l,i){
  const n=4+i%5, base=n+1, side=n+2, v=i%4, kind=i%5;
  let prompt,answer,explain,hint,visual='',options=null,format;
  const set=(p,a,e,h,fig='',type='穴埋め')=>{prompt=p;answer=String(a);explain=e;hint=h;visual=fig;format=type};
  const select=(p,a,others,e,h,fig='',type='□ 学習')=>{
   set(p,a,e,h,fig,type); options=[a,...others];
  };
  const vocab=(p,a,others,e,h)=>select(p,a,others,e,h,'','算数用語');
  if(t===0){
   if(kind===0) set('2つの辺の長さが等しい三角形を（　）三角形といいます。','二等辺','同じ長さの辺が2つある三角形です。','「二」から始まる名前です。');
   if(kind===1) set('3つの辺の長さがみんな等しい三角形を（　）三角形といいます。','正','3辺が等しい三角形は正三角形です。','「正」から始まる名前です。');
   if(kind===2) select('色ぼうで作った図の三角形は、どのなかまですか。','二等辺三角形',['正三角形','どの辺もちがう三角形','四角形'],'同じ長さの辺が2本あります。','辺の数字をくらべよう。',tri([n,n,base],false,v));
   if(kind===3) select('図の三角形を辺の長さで分けます。正しい説明はどれですか。','3つの辺がすべて等しい',['2つだけ等しい','3つとも違う','2つの角が直角'],'3辺が等しい正三角形です。','3本の辺をくらべよう。',tri([n,n,n],false,v));
   if(kind===4) vocab('三角形の辺と辺が交わる点を何といいますか。','ちょう点',['底辺','半径','直径'],'辺が交わる点をちょう点といいます。','角の先にある点です。');
  }else if(t===1){
   if(kind===0) set('底辺が'+base+'cm、同じ長さの2辺が'+side+'cmの二等辺三角形をかきます。コンパスの開きは何cmですか。',side,'同じ長さにする2辺の長さをとります。','底辺以外の2辺を見よう。','','□ 学習');
   if(kind===1) select('図のアを決めるには、どうしますか。','イとウを中心に同じ半径の円をかく',['イだけを中心に円をかく','イとウを中心に違う半径の円をかく','底辺のまん中をアにする'],'イとウからアまでを同じ長さにします。','コンパスの開きを変えずに使おう。',compass(base,side));
   if(kind===2) set('正三角形の1辺を'+n+'cmにします。底辺をかいたあと、両はしからコンパスで（　）cmをとります。',n,'3辺を同じ長さにします。','底辺と同じ長さです。','','□ 学習');
   if(kind===3) vocab('決まった長さをとって円や三角形をかく道具は何ですか。','コンパス',['分度器','三角じょうぎ','まきじゃく'],'コンパスで同じ長さをうつしとれます。','円をかく道具です。');
   if(kind===4) select('色紙を半分に折り、折り目から切って二等辺三角形を作りました。開いたとき、重なっていた2辺はどうなりますか。','同じ長さになる',['片方が長くなる','必ず底辺と同じ長さになる','両方ともなくなる'],'折って重なる辺は同じ長さです。','折ったまま重ねて考えよう。');
  }else if(t===2){
   if(kind===0) set('1つの円では、中心から円のまわりまでの長さはどこでも（　）です。','同じ','どの半径も等しい長さです。','半径を何本か引いて考えよう。');
   if(kind===1) vocab('円の中心から円のまわりまでの直線を何といいますか。','半径',['直径','底辺','角'],'中心から円周までの線を半径といいます。','円の中心に注目しよう。');
   if(kind===2) select('図では2つの円の半径は同じで、どちらも相手の中心を通ります。できた三角形は何三角形ですか。','正三角形',['二等辺三角形だけ','どの辺もちがう三角形','四角形'],'中心どうしの長さも半径なので、3辺が等しくなります。','中心から交わる点までの長さも見よう。',circles(n));
   if(kind===3) set('図の2つの円の半径は'+n+'cmです。アとウを結んだ辺は（　）cmです。',n,'アからウまでは円の半径です。','半径の長さを見よう。',circles(n),'□ 学習');
   if(kind===4) select('同じ長さの半径をもつ2つの円で、図のように三角形をかきました。正しい説明はどれですか。','3つの辺が半径と同じ長さ',['中心どうしの辺だけ半径の2倍','2つの半径は向きで長さが変わる','交わる点からの2辺は長さが違う'],'それぞれの辺が円の半径になっています。','3辺を円の半径と対応させよう。',circles(n));
  }else if(t===3){
   const eq=tri([n,n,base],true,0);
   if(kind===0) set('二等辺三角形では、底辺の両はしにある2つの角の大きさは（　）です。','同じ','底の2つの角は等しい大きさです。','折って重ねるとどうなるかな。');
   if(kind===1) set('正三角形の3つの角の大きさは、みんな（　）です。','同じ','正三角形では3つの角が等しくなります。','3つの角を重ねて考えよう。');
   if(kind===2) select('図の二等辺三角形で、大きさが等しい角はどれですか。','あ と い',['あ と う','い と う','3つとも同じ'],'あ、いは同じ長さの辺の向かいの角です。','等しい辺の向かいの角を見よう。',eq);
   if(kind===3) vocab('三角形の1つの辺を底辺とするとき、その両はしの角について正しいものはどれですか。','二等辺三角形では底の角が等しい',['二等辺三角形では必ず直角','正三角形では底の角だけが違う','辺が長いほど角も大きい'],'二等辺三角形の底の角は等しいです。','折って重なる角を考えよう。');
   if(kind===4) select('正三角形の紙を折って角を重ねます。どの角どうしが重なりますか。','どの2つの角も重なる',['底の2つだけ重なる','頂点の角だけ重ならない','辺の長さで変わる'],'3つの角はみんな等しいです。','正三角形の3辺を見よう。');
  }else if(t===4){
   const A=[30,45,60,90,110][i%5],B=kind%2?A:[60,90,30,110,45][i%5];
   const ans=A===B?'同じ大きさ':A>B?'あのほうが大きい':'いのほうが大きい';
   if(kind===0) set('1つのちょう点から出ている2つの辺がつくる形を（　）といいます。','角','2つの辺がつくる形が角です。','「かく」と読む言葉です。');
   if(kind===1) vocab('角の大きさは何で決まりますか。','辺の開きぐあい',['辺の長さ','線の太さ','図の向き'],'角の大きさは辺の開きぐあいで決まります。','辺をのばしても開きは変わりません。');
   if(kind===2) select('図の2つの角をくらべましょう。',ans,['あのほうが大きい','いのほうが大きい','同じ大きさ','辺の長さが違うのでくらべられない'].filter(x=>x!==ans),'辺の長さに関係なく開きぐあいをくらべます。','ちょう点を重ねるつもりで見よう。',angles(A,B,100,55));
   if(kind===3) select('角の辺を長くかき直しました。角の開きはそのままです。角の大きさはどうなりますか。','変わらない',['大きくなる','小さくなる','2倍になる'],'辺の長さを変えても開きは同じです。','開きぐあいに注目しよう。');
   if(kind===4) set('角をつくる2つの辺が交わる点を（　）といいます。','ちょう点','角の先の点をちょう点といいます。','三角形の角の先にもあります。');
  }else{
   const k=2+i%3;
   if(kind===0) set('図の大きな正三角形の1辺は、小さい正三角形の1辺の（　）こ分です。',k,'外側の1辺に小さい辺が'+k+'こ並びます。','下の辺を数えよう。',tiles(k),'□ 学習');
   if(kind===1) set('図のしきつめで、小さい三角形は全部で（　）こあります。',k*k,'段ごとに数えると全部で'+k*k+'こです。','上下を向いた三角形を両方数えよう。',tiles(k),'□ 学習');
   if(kind===2) select('正三角形をすき間なくしきつめた図です。正しい説明はどれですか。','向きが違っても同じ形の三角形がある',['上向きだけが正三角形','下向きはすべて二等辺三角形だけ','向きを変えると辺の長さが変わる'],'向きを変えても形や辺の長さは変わりません。','上下の三角形をくらべよう。',tiles(k));
   if(kind===3) set('図の正三角形のもようには、1辺が同じ長さの小さい辺を使っています。大きな正三角形の1辺を小さい辺の'+k+'こ分とすると、小さい三角形は全部で（　）こです。',k*k,'段ごとに数えると'+k*k+'こです。','図を見ながら段ごとに数えよう。',tiles(k),'□ 学習');
   if(kind===4) vocab('同じ形をすき間なく重ならないように並べることを何といいますか。','しきつめ',['折り目','半径','底辺'],'すき間なく並べることをしきつめといいます。','教科書の三角形のもようを思い出そう。');
  }
  let q={id:'triangle-book-lesson-'+t+'-'+l+'-'+i,topic:t,level:l,skill:names[t],tags:[t+':'+l],family:'triangle-lesson-'+t+'-'+kind,format,kind:['basic','applied','application'][l],prompt,answer,explain,hint,unit:'',visual,diagram:null};
  if(options){let shift=i%4,ordered=options.slice(shift).concat(options.slice(0,shift));q.choices=ordered.map((x,j)=>['ABCD'[j],x]);q.answer=q.choices.find(c=>c[1]===answer)[0]}
  return q;
 }

 // Additional tasks use measurements, construction steps and diagrams, so
 // vocabulary recognition need only appear once in a session.
 function supplement(t,l,i){
  const n=3+i%8, b=n+1, a=n+2, turn=Math.floor(i/8)%4;
  let p,answer,visual='',explain,hint,unit='';
  const numeric=(q,v,why,fig='',u='')=>{p=q;answer=String(v);explain=why;visual=fig;unit=u;hint='図や条件を一つずつ確かめよう。'};
  if(t===0){
   const type=Math.floor(i/8)%3, sides=type===0?[a,a,b]:type===1?[n,n,n]:[n,n+1,n+2];
   if(i%4===0)numeric('図の二等辺三角形で、底辺は'+b+'cmです。ほかの2辺を合わせると何cmですか。',2*a,'同じ長さの辺を2本足します。',tri([a,a,b],false,turn),'cm');
   else if(i%4===1)numeric('同じ長さの辺が2本あり、1本は'+a+'cmです。もう1本は何cmですか。',a,'同じ長さなので'+a+'cmです。','','cm');
   else if(i%4===2)numeric('正三角形の1辺は'+n+'cmです。3辺の長さを合わせると何cmですか。',3*n,'同じ長さの辺を3本足します。','','cm');
   else numeric('二等辺三角形の同じ長さの2辺は'+a+'cmずつ、底辺は'+b+'cmです。まわりは何cmですか。',2*a+b,'3つの辺を足します。','','cm');
  }else if(t===1){
   if(i%4===0)numeric('底辺が'+b+'cm、同じ長さの2辺が'+a+'cmの二等辺三角形をかきます。コンパスは何cm開きますか。',a,'同じ長さにする辺をとります。','','cm');
   else if(i%4===1)numeric('1辺が'+n+'cmの正三角形をかきます。底辺をかいたあと、コンパスは何cm開きますか。',n,'底辺と同じ長さをとります。','','cm');
   else if(i%4===2)numeric('底辺が'+b+'cm、ほかの2辺が'+a+'cmの三角形をかきました。底辺以外の2辺を合わせると何cmですか。',2*a,'同じ長さの辺が2本あります。',compass(b,a),'cm');
   else numeric('1辺が'+n+'cmの正三角形を2つかきます。辺の長さを全部合わせると何cmですか。',6*n,'3辺が2組あります。','','cm');
  }else if(t===2){
   if(i%4===0)numeric('図の2つの円の半径は'+n+'cmです。アからイまで何cmですか。',n,'中心どうしの長さも半径です。',circles(n),'cm');
   else if(i%4===1)numeric('図の2つの円の半径は'+n+'cmです。イからウまで何cmですか。',n,'イからウまでは半径です。',circles(n),'cm');
   else if(i%4===2)numeric('図の2つの円の半径は'+n+'cmです。三角形のまわりは何cmですか。',3*n,'3辺とも半径と同じです。',circles(n),'cm');
   else numeric('半径'+n+'cmの円で、中心からまわりまでの線を2本かきます。2本の長さを合わせると何cmですか。',2*n,'半径が2本分です。','','cm');
  }else if(t===3){
   if(i%4===0)numeric('図の二等辺三角形で、あ と い の角の大きさは同じです。同じ大きさの角は何こありますか。',2,'底の2つの角が等しいです。',tri([a,a,b],true,0),'こ');
   else if(i%4===1)numeric('正三角形の角のうち、同じ大きさの角は何こありますか。',3,'3つの角がすべて等しいです。','','こ');
   else if(i%4===2)numeric('図の二等辺三角形で、同じ長さの辺は'+a+'cmです。その2辺を合わせると何cmですか。',2*a,'等しい辺を2本足します。',tri([a,a,b],false,turn),'cm');
   else numeric('1辺が'+n+'cmの正三角形で、どの辺も同じ長さです。2辺を合わせると何cmですか。',2*n,'同じ長さの辺を2本足します。',tri([n,n,n],false,turn),'cm');
  }else if(t===4){
   // Compare actual openings even when the ray lengths differ.
   const A=[30,45,60,90,110][i%5],B=[45,60,90,110,30][Math.floor(i/5)%5];
   const ans=A===B?'同じ大きさ':A>B?'あのほうが大きい':'いのほうが大きい';
   p='図の角あ と い をくらべましょう。';answer=ans;visual=angles(A,B,65+turn*12,100);explain='辺の長さではなく、開きぐあいをくらべます。';hint='ちょう点を重ねるつもりで見よう。';
  }else{
   const k=2+i%4, copies=2+Math.floor(i/4)%5;
   if(i%3===0)numeric('図のもようを'+copies+'つ作ります。小さい正三角形は全部で何こいりますか。',k*k*copies,'1つのもようの小さい三角形は'+k*k+'こです。',tiles(k),'こ');
   else if(i%3===1)numeric('図の大きな正三角形の1辺は、小さい三角形の1辺の何こ分ですか。',k,'外側の1辺を数えます。',tiles(k),'こ分');
   else numeric('小さい正三角形の1辺は'+n+'cmです。図の大きな正三角形の1辺は何cmですか。',k*n,'小さい辺が'+k+'こ分です。',tiles(k),'cm');
  }
  return {id:'triangle-extra-'+t+'-'+l+'-'+i,topic:t,level:l,skill:names[t],tags:[t+':'+l],family:'triangle-extra-'+t+'-'+i%4,kind:['basic','applied','application'][l],prompt:p,answer,visual,unit,explain,hint};
 }
 function bank(){
  if(!cache.has(16)){let out=[];for(let t=0;t<6;t++)for(let l=0;l<3;l++)for(let i=0;i<18;i++){out.push(make(t,l,i));out.push(lesson(t,l,i));out.push(supplement(t,l,i))}cache.set(16,out)}
  return cache.get(16);
 }
 root.parkBank.generateUnit=u=>u===16?bank():old(u);
 root.atlasTriangleApplications={generate:u=>u===16?bank().filter(q=>q.level===2).map(q=>({...q,id:q.id+'-apply',application:true})):[]};
})(window);
