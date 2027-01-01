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
 function bank(){
  if(!cache.has(16)){let out=[];for(let t=0;t<6;t++)for(let l=0;l<3;l++)for(let i=0;i<18;i++)out.push(make(t,l,i));cache.set(16,out)}
  return cache.get(16);
 }
 root.parkBank.generateUnit=u=>u===16?bank():old(u);
 root.atlasTriangleApplications={generate:u=>u===16?bank().filter(q=>q.level===2).map(q=>({...q,id:q.id+'-apply',application:true})):[]};
})(window);
