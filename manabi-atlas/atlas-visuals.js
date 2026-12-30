(function(root){
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const txt=(x,y,s,extra='')=>'<text x="'+x+'" y="'+y+'" '+extra+' fill="#284b6a" font-size="15">'+esc(s)+'</text>';
 const svg=(h,s)=>'<svg viewBox="0 0 400 '+h+'" role="img" aria-label="問題の図" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
 const line=(x,y,X,Y,col='#527b98',w=2)=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+col+'" stroke-width="'+w+'" fill="none"/>';
 const rect=(x,y,w,h,c='#81c5d5')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+c+'" stroke="#527b98"/>';
 const dot=(x,y,c='#e56351',r=6)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="#527b98"/>';
 const F=(n,d)=>'F'+n+':'+d;
 function diagram(d){
  if(d.type==='line'){
   let x=i=>28+344*i/d.den, s=line(28,62,372,62);
   for(let i=0;i<=d.den;i++)s+=line(x(i),54,x(i),70);
   return svg(105,s+dot(x(d.mark),46)+txt(23,91,'0')+txt(367,91,'1'));
  }
  if(d.type==='bar'||d.type==='table'){
   if(d.type==='table'){
    let s='';d.labels.forEach((v,i)=>{let y=12+i*44;s+=rect(35,y,150,42,'#e1f1f4')+rect(185,y,175,42,'#f8f1d9')+txt(55,y+27,v)+txt(210,y+27,d.values[i]+'人')});return svg(150,s)
   }
   let max=Math.max(...d.values),ticks=Math.ceil(max/d.step),s='';
   for(let i=0;i<=ticks;i++){let y=170-i*140/ticks;s+=line(45,y,375,y,'#c4d9e4',1)+txt(8,y+5,i*d.step)}
   d.values.forEach((v,i)=>{let x=70+i*105,h=v/d.step*140/ticks;s+=rect(x,170-h,48,h,'#75bdcb')+txt(x+4,196,d.labels[i])});
   return svg(210,txt(8,17,'人')+s)
  }
  if(d.type==='strip'){
   let s='';d.rows.forEach((row,j)=>{let y=18+j*58,w=340/row.d;
    for(let i=0;i<row.d;i++)s+=rect(30+i*w,y,w,36,i<row.n?'#f5be65':'#edf5f7');
   });return svg(28+d.rows.length*58,s)
  }
  if(d.type==='dots'){
   let s='';for(let j=0;j<d.rows;j++)for(let i=0;i<d.cols;i++)s+=dot(200-(d.cols-1)*15+i*30,30+j*26,'#80becb',8);
   return svg(45+d.rows*26,s)
  }
  if(d.type==='groups'){
   let s='',w=340/d.groups.length;
   d.groups.forEach((n,j)=>{let x=30+j*w;s+=rect(x+2,18,w-4,100,'#e1f1f4');for(let i=0;i<n;i++)s+=dot(x+w/2+(i%2?1:-1)*Math.min(10,w/5),38+Math.floor(i/2)*17,'#e8ae56',Math.min(6,w/6))});return svg(135,s)
  }
  if(d.type==='vertical'){
   let a=String(d.a),b=String(d.b),n=Math.max(a.length,b.length)+1,dx=30,right=270,left=right-n*dx,s='';
   const digits=(v,y)=>[...v].map((c,i)=>txt(right-((v.length-i)-.5)*dx,y,c,'text-anchor="middle"')).join('');
   s+=digits(a,34)+txt(left+2,65,d.op)+digits(b,65)+line(left,76,right,76,'#284b6a',2);
   return svg(92,s)
  }
  if(d.type==='clock'){
   let s='<circle cx="200" cy="104" r="88" fill="#fff9e8" stroke="#527b98" stroke-width="3"/>';
   for(let i=1;i<=12;i++){let a=i*Math.PI/6;s+=txt(200+72*Math.sin(a)-5,109-72*Math.cos(a),i)}
   const hand=(a,len,w)=>line(200,104,200+len*Math.sin(a),104-len*Math.cos(a),'#284b6a',w);
   s+=hand((d.h%12+d.m/60)*Math.PI/6,42,5)+hand(d.m*Math.PI/30,62,3)+dot(200,104,'#d66b52',4);return svg(204,s)
  }
  if(d.type==='circle'){
   let s='<circle cx="200" cy="104" r="75" fill="#e7f3f3" stroke="#527b98" stroke-width="2"/>';
   s+=line(125,104,275,104)+dot(200,104,'#dc705b',4)+txt(193,127,'あ')+txt(276,100,'い');
   if(d.length)s+=txt(217,93,d.length+'cm');
   return svg(198,s)
  }
  if(d.type==='triangle'){
   let s='<path d="M85 148L315 148L'+(d.equal?200:160)+' 28Z" fill="#e2f1f4" stroke="#527b98" stroke-width="2.5"/>';
   if(d.sides)s+=txt(98,79,d.sides[0]+'cm')+txt(244,79,d.sides[1]+'cm')+txt(180,170,d.sides[2]+'cm');
   else s+=txt(94,139,'あ')+txt(290,139,'い');
   return svg(185,s)
  }
  if(d.type==='ratio'){
   let s='';d.rows.forEach((r,j)=>{let y=15+j*48;s+=txt(8,y+23,r.label);for(let i=0;i<r.n;i++)s+=rect(65+i*Math.min(40,305/d.max),y,Math.min(40,305/d.max)-2,30,j?'#f5be65':'#81c5d5');if(r.value!=null)s+=txt(68+r.n*Math.min(40,305/d.max),y+22,r.value)});return svg(25+d.rows.length*48,s)
  }
  if(d.type==='ruler'){
   let s=line(30,65,370,65),w=340/d.max;
   for(let i=0;i<=d.max;i++){s+=line(30+i*w,55,30+i*w,72);if(i%2===0)s+=txt(26+i*w,92,i)}
   if(d.mark!=null)s+=dot(30+d.mark*w,47);
   else s+=rect(30,22,d.length*w,20,'#f5be65');
   return svg(110,s+txt(345,108,d.unit||'cm'))
  }
  if(d.type==='place'){
   let s='';d.digits.forEach((v,i)=>{let x=18+i*72;s+=rect(x,20,70,40,'#e0f0f4')+rect(x,60,70,45,'#fff4d8')+txt(x+9,45,d.labels[i])+txt(x+27,89,v)});return svg(120,s)
  }
  return ''
 }
 root.atlasDiagram=diagram;
 root.atlasVisualize=function(k,l,s,q){
  const make=(prompt,answer,why,diagram,unit='')=>({...q,prompt,answer:String(answer),explain:why+'。答えは'+(String(answer).startsWith('F')?'〔'+answer+'〕':answer)+unit+'です。',hint:'図と問題文を見くらべて考えよう。',unit,diagram});
  let a=2+s%7,b=2+Math.floor(s/7)%7,c=2+Math.floor(s/49)%5;
  if(['table','mulstep','times10','times0','mulbox'].includes(k)&&k==='table'){
   return make('図の点をたてと横のまとまりで数えます。全部で何こですか。',a*b,a+'×'+b+'＝'+a*b,{type:'dots',rows:b,cols:a},'こ')
  }
  if(k==='share'||k==='group'){
   if(k==='share'){let g=2+s%4,n=2+Math.floor(s/4)%7;return make('図の玉を'+g+'人で同じ数ずつ分けています。1人分は何こですか。',n,(g*n)+'÷'+g+'＝'+n,{type:'groups',groups:Array(g).fill(n)},'こ')}
   let g=2+s%4,n=2+Math.floor(s/4)%5;return make('玉を'+n+'こずつまとめました。図には何組ありますか。',g,'同じ数のまとまりを数えます',{type:'groups',groups:Array(g).fill(n)},'組')
  }
  if(['add','sub','largeadd','mul2','carry','mul3','zero','multwo','multhreetwo','partial'].includes(k)){
   let mul=['mul2','carry','mul3','zero','multwo','multhreetwo','partial'].includes(k),x=(k==='zero'?a*100+c: k==='mul3'||k==='multhreetwo'?100+10*a+b:20+10*a+b),y=mul?( ['multwo','multhreetwo','partial'].includes(k)?10+b:b):10+b;
   if(k==='largeadd'){x=1000+a*100+b*10;y=1000+b*100+c*10}
   if(k==='sub'){x+=30;y+=15}
   let op=mul?'×':k==='sub'?'－':'＋',answer=mul?x*y:k==='sub'?x-y:x+y;
   let prompt='筆算の答えを求めましょう。';
   if(k==='partial'){answer=x*Math.floor(y/10)*10;prompt='筆算で、かける数の十の位をかけた部分の数を求めましょう。'}
   return make(prompt,answer,k==='partial'?x+'×'+(Math.floor(y/10)*10)+'＝'+answer:x+op+y+'＝'+answer,{type:'vertical',a:x,b:y,op})
  }
  if(['timeafter','timebefore','duration'].includes(k)){
   let h=8+s%4,m=5*(Math.floor(s/4)%8+1),dt=5*(2+Math.floor(s/32)%5);
   let start=h*60+m,end=start+dt,t=k==='timebefore'?end:start,H=Math.floor(t/60),M=t%60;
   if(k==='duration')return make('時計の時こくから'+dt+'分たつと何時何分ですか。',Math.floor(end/60)+'時'+end%60+'分','時計の時こくに'+dt+'分を足します',{type:'clock',h:H,m:M});
   let target=k==='timebefore'?start:end;
   return make('時計の時こくの'+dt+'分'+(k==='timebefore'?'前':'後')+'は何時何分ですか。',Math.floor(target/60)+'時'+target%60+'分','時計の時こくから'+dt+'分を'+(k==='timebefore'?'もどします':'進めます'),{type:'clock',h:H,m:M})
  }
  if(['tabledata','cross','bar','scale','other','barcompare'].includes(k)){
   let step=2*(1+s%3),v=[a,b,c].map(x=>x*step);if(v[0]===v[1])v[1]+=step;
   let labels=['月よう日','火よう日','水よう日'];
   let type=['tabledata','cross','other'].includes(k)?'table':'bar',answer,ask,why;
   if(k==='scale'){answer=step;ask='ぼうグラフの1目盛りは何人ですか。';why='となりの目盛りの数字の差を見ます'}
   else if(k==='barcompare'){answer=Math.abs(v[0]-v[1]);ask='月よう日と火よう日では、人数は何人ちがいますか。';why='多いほうから少ないほうをひきます'}
   else if(k==='cross'||k==='other'||l>0){answer=v[0]+v[2];ask='月よう日と水よう日を合わせると何人ですか。';why=v[0]+'＋'+v[2]+'＝'+answer}
   else {answer=v[0];ask='月よう日は何人ですか。';why='月よう日の人数を読みます'}
   return make(ask,answer,why,{type,values:v,step,labels},'人')
  }
  if(['fractionpart','fractionone','fractioncompare','fractionadd','fractionsub'].includes(k)){
   let d=3+s%6,n=1+Math.floor(s/6)%(d-1),m=1+Math.floor(s/42)%(d-1);
   if(k==='fractionpart')return make('1mのテープの色のついた部分は何mですか。分数で答えましょう。',F(n,d),'1mを'+d+'等分したうちの'+n+'こ分です',{type:'strip',rows:[{n,d}]},'m');
   if(k==='fractionone')return make('色のついた1つ分の長さは、1mの何分のいくつですか。',F(1,d),'1mを'+d+'等分した1こ分です',{type:'strip',rows:[{n:1,d}]});
   if(k==='fractioncompare'){if(m===n)m=n===d-1?1:n+1;return make('2本のテープで、色のついた部分が長いほうは何mですか。',F(Math.max(n,m),d),'同じ分母なので分子をくらべます',{type:'strip',rows:[{n,d},{n:m,d}]},'m')}
   if(k==='fractionadd'){m=1+Math.floor(s/42)%(d-n);return make('1mのテープ2本の色のついた部分を合わせると何mですか。',F(n+m,d),F(1,d)+'mが'+n+'こ分と'+m+'こ分です',{type:'strip',rows:[{n,d},{n:m,d}]},'m')}
   n=2+Math.floor(s/6)%(d-2);m=1+Math.floor(s/42)%(n-1);return make('色のついた部分が長いテープは、短いテープより何m長いですか。',F(n-m,d),F(1,d)+'mが'+n+'こ分から'+m+'こ分をひきます',{type:'strip',rows:[{n,d},{n:m,d}]},'m')
  }
  if(['radius','diameter','center'].includes(k)){
   if(k==='center')return make('円の中心を表すのは、あ と い のどちらですか。','あ','円のまん中の点が中心です',{type:'circle'});
   let r=2+s%8;return make(k==='radius'?'直径が'+2*r+'cmの円の半径は何cmですか。':'半径が'+r+'cmの円の直径は何cmですか。',k==='radius'?r:2*r,k==='radius'?'直径を2でわります':'半径を2倍します',{type:'circle'},'cm')
  }
  if(['triangle','isosceles','equilateral'].includes(k)){
   let x=3+s%5,y=k==='equilateral'?x:x+1;
   return make('図の三角形の名前を答えましょう。',k==='equilateral'?'正三角形':'二等辺三角形','同じ長さの辺の数を見ます',{type:'triangle',equal:true,sides:[x,x,y]})
  }
  if(['factor','multiplyfactor','basefactor'].includes(k)){
   let n=2+s%4,v=5*(1+Math.floor(s/4)%8),rows=[{label:'赤',n:1,value:v+'cm'},{label:'青',n}];
   let ask=k==='factor'?'青のテープは赤の何倍ですか。':k==='basefactor'?'青が赤の'+n+'倍で'+v*n+'cmです。赤は何cmですか。':'青のテープは赤の'+n+'倍です。青は何cmですか。';
   if(k==='basefactor')return q;
   return make(ask,k==='factor'?n:v*n,'赤の1つ分が青に'+n+'こ分あります',{type:'ratio',rows,max:n},k==='factor'?'倍':'cm')
  }
  return q
 };
})(typeof window==='undefined'?globalThis:window);
