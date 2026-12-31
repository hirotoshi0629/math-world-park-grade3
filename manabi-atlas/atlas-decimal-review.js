(function(root){
 const F=(n,d)=>'〔F'+n+':'+d+'〕';
 const dec=n=>(n/10).toFixed(1);
 const D=(type,data)=>({type,...data});
 const Q=(topic,prompt,answer,explain,hint,diagram=null,unit='')=>({topic,prompt,answer:String(answer),explain,hint,diagram,unit});
 // All quantities in tenths are integers until displayed.
 function decimalBank(){
  const out=[];
  for(let l=0;l<3;l++)for(let s=0;s<36;s++){
   let a=1+s%9,b=1+Math.floor(s/9),w=1+s%4,n=10*w+a,m=1+(a+b)%9;
   let tasks=[];
   const vessel=(...values)=>D('reviewVessel',{values});
   const ruler=(mm)=>D('reviewRuler',{mm});
   const place=(v)=>D('reviewPlace',{v});
   const line=(start,mark)=>D('reviewLine',{start,mark});
   const add=(t,p,ans,why,hint,diagram,unit='')=>tasks.push(Q(t,p,ans,why,hint,diagram,unit));
   add(0,'図の水は何Lですか。小数で答えましょう。',dec(n),'1Lが'+w+'こ、0.1Lが'+a+'こで'+dec(n)+'Lです。','いっぱいの入れ物は1Lです。残りの水は0.1Lの目盛りで何こ分かな。',vessel(n),'L');
   add(0,F(a,10)+'Lは何Lですか。小数で答えましょう。',dec(a),F(1,10)+'Lが'+a+'こ分なので'+dec(a)+'Lです。','1Lを10等分した1つ分は0.1Lです。',vessel(a),'L');
   add(0,'水が'+w+'Lと'+F(a,10)+'Lあります。合わせて何Lですか。小数で答えましょう。',dec(n),F(a,10)+'Lは'+dec(a)+'Lです。合わせて'+dec(n)+'Lです。','分数の部分を0.1Lが何こ分か考えよう。',vessel(n),'L');
   add(1,dec(n)+'の小数点の右にある数字を答えましょう。',a,'小数点の右の数字は'+a+'です。','小数点のすぐ右にある数字を見よう。',place(n));
   add(1,'0.1が'+n+'こ分の数を、小数で答えましょう。',dec(n),'0.1が'+n+'こ分で'+dec(n)+'です。','0.1が10こで1です。10こずつまとめよう。');
   add(1,dec(n)+'は、0.1が何こ分の数ですか。こ数を答えましょう。',n,dec(n)+'は0.1が'+n+'こ分です。','1を0.1が10こ分と考えよう。',place(n),'こ');
   add(2,dec(n)+'と'+dec(10*(w+1))+'では、どちらが大きいですか。大きいほうの数を答えましょう。',dec(10*(w+1)),w+'と'+(w+1)+'をくらべると、'+(w+1)+'のほうが大きいです。','先に1の位をくらべよう。');
   let small=10*w+Math.min(a,m),large=10*w+Math.max(a,m);
   if(small===large)large++;
   add(2,'図のあ と い のうち、大きい小数を答えましょう。',dec(large),'1のまとまりは同じです。0.1のこ数をくらべます。','1のまとまりが同じなら、0.1のこ数をくらべよう。',D('reviewPair',{values:s%2?[large,small]:[small,large]}));
   add(3,'数直線の赤い点が表す小数を答えましょう。',dec(n),'左はしの'+w+'から0.1ずつ'+a+'目盛り進んだ数です。','左はしの数を読み、赤い点まで0.1ずつ数えよう。',line(w,a));
   add(4,'テープの長さは'+w+'cm'+a+'mmです。何cmですか。小数で答えましょう。',dec(n),'1mmは0.1cmなので、'+a+'mmは'+dec(a)+'cmです。','1cmは10mmです。mmを0.1cmに直そう。',ruler(n),'cm');
   add(4,dec(n)+'cmは何mmですか。',n,'1cmは10mmなので、'+dec(n)+'cmは'+n+'mmです。','1cmの中に1mmが10こあります。',null,'mm');
   add(4,dec(n)+'Lを、LとdLで表しましょう。Lの数とdLの数を順に入力します。',w+'L'+a+'dL','1Lは10dLなので、'+dec(n)+'Lは'+w+'L'+a+'dLです。','小数点の右の数字は0.1Lのこ数です。0.1Lは1dLです。');
   add(4,w+'L'+a+'dLは何Lですか。小数で答えましょう。',dec(n),'1dLは0.1Lです。'+w+'Lと'+dec(a)+'Lで'+dec(n)+'Lです。','dLの数を0.1Lのこ数に直そう。',vessel(n),'L');
   let x=10*w+a,y=m;
   add(5,dec(x)+'＋'+dec(y)+'を計算しましょう。',dec(x+y),'0.1が'+x+'こ分と'+y+'こ分で'+dec(x+y)+'です。','小数点をそろえて、0.1の位から足そう。');
   add(6,dec(x)+'－'+dec(y)+'を計算しましょう。',dec(x-y),'0.1が'+x+'こ分から'+y+'こ分をひきます。','小数点をそろえて、0.1の位からひこう。');
   add(5,'水が'+dec(x)+'L、ジュースが'+dec(y)+'Lあります。合わせて何Lですか。',dec(x+y),'合わせるので'+dec(x)+'＋'+dec(y)+'＝'+dec(x+y)+'です。','同じLの量です。小数点をそろえて足そう。',null,'L');
   add(6,'ひもが'+dec(x)+'mあります。'+dec(y)+'m使うと、残りは何mですか。',dec(x-y),'残りは'+dec(x)+'－'+dec(y)+'＝'+dec(x-y)+'mです。','はじめの長さから使った長さをひこう。',null,'m');
   if(l>0){
    add(0,'1Lと'+F(a,10)+'Lを合わせたかさを小数で答えましょう。',dec(10+a),F(a,10)+'Lは'+dec(a)+'Lなので'+dec(10+a)+'Lです。','1Lを10こ分の0.1Lと考えよう。',vessel(10+a),'L');
    add(4,'えんぴつの長さは図のとおりです。何cmですか。小数で答えましょう。',dec(n),'1mmは0.1cmです。'+w+'cm'+a+'mmは'+dec(n)+'cmです。','定規の0から先まで、cmとmmを読もう。',ruler(n),'cm');
   }
   if(l===2){
    add(5,'ある子は '+dec(x)+'＋'+dec(y)+'＝'+dec(x+y+1)+' としました。正しい答えを入力しましょう。',dec(x+y),'0.1のこ数を足すと'+dec(x+y)+'です。','0.1が何こ分かに直して足し、もう一度小数に戻そう。');
    add(6,'図の水から'+dec(y)+'L使いました。残りは何Lですか。',dec(x-y),'はじめの'+dec(x)+'Lから'+dec(y)+'Lをひくと'+dec(x-y)+'Lです。','図の水のかさを読み、使った分をひこう。',vessel(x),'L');
   }
   tasks.forEach((q,f)=>{
    // Start with reading and unit conversion, then use comparisons and reasoning.
    const levels=[[0,1],[0],[0,1],[0],[0,1],[1,2],[0,1],[1,2],[0,1,2],[0,1],[0,1],[1,2],[0,1],[0,1],[0,1],[1,2],[1,2],[1,2],[1,2],[2],[2]];
    if(f<levels.length&&!levels[f].includes(l))return;
    // Avoid identical prompts from different numerical seeds.
    let sig=q.topic+'|'+q.prompt+'|'+JSON.stringify(q.diagram);
    if(out.some(z=>z.signature===sig&&z.level===l))return;
    out.push({...q,signature:sig,id:'decimalReview-'+l+'-'+s+'-'+f,level:l,skill:root.parkCurriculum[17][q.topic][0],tags:[q.topic+':'+l],family:'decimal-'+f,kind:['basic','applied','cbt'][l]});
   });
  }
  return out;
 }
 const oldBank=root.parkBank.generateUnit,cache=new Map();
 root.parkBank.generateUnit=function(u){
  if(cache.has(u))return cache.get(u);
  let bank=u===17?decimalBank():oldBank(u).map(q=>{
   if(q.diagram?.type==='triangle'&&Array.isArray(q.diagram.sides)){
    const sides=q.diagram.sides;
    q={...q,diagram:{...q.diagram,type:'triExact',labels:true}};
   }
   if(q.answer==='はい'&&/同じ|重な|同じ大きさ/.test(q.prompt)){
    let diagram=q.diagram;
    if(diagram?.type==='triExact'||diagram?.type==='triangle'||q.skill==='角の大きさをくらべる'){
     diagram={type:'triExact',sides:[5,5,8],labels:true,angles:true};
     return {...q,diagram,prompt:'図の三角形は二等辺三角形です。「あ」と「い」の角の大きさは同じですか。「はい・いいえ」または「同じ・ちがう」で答えましょう。',answer:'はい',explain:'同じ長さの辺に向かい合う「あ」と「い」の角は同じ大きさです。'};
    }
   }
   if(!q.choices&&['はい','いいえ'].includes(q.answer)&&/ですか|ますか|重な/.test(q.prompt))return {...q,prompt:q.prompt+'「はい・いいえ」などで答えましょう。'};
   if(!q.choices&&/どれですか|どちらですか|どちらが|どこを/.test(q.prompt)){
    if(/g、kg、tのどれですか/.test(q.prompt))return {...q,prompt:q.prompt+' g・kg・tのどれかを入力しましょう。'};
    if(/あ.*い.*どちらですか/.test(q.prompt))return {...q,prompt:q.prompt+' 「あ」か「い」を入力しましょう。'};
   }
   return q;
  });
  cache.set(u,bank);return bank;
 };
 const oldDiagram=root.atlasDiagram;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const txt=(x,y,t,size=15)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="#284b6a">'+esc(t)+'</text>';
 const line=(x,y,X,Y)=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="#527b98" stroke-width="1.7" fill="none"/>';
 const box=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" stroke="#527b98"/>';
 const svg=(h,s)=>'<svg viewBox="0 0 400 '+h+'" role="img" aria-label="問題の図">'+s+'</svg>';
 root.atlasDiagram=function(d){
  if(!d||!d.type.startsWith('review'))return oldDiagram(d);
  let s='';
  if(d.type==='reviewVessel'){
   let v=d.values[0],count=Math.ceil(v/10),w=Math.min(76,320/count);
   for(let j=0;j<count;j++){let x=200-count*w/2+j*w+4,ww=w-10,top=28,bottom=158,h=130,n=Math.min(10,v-10*j);
    s+='<rect x="'+x+'" y="'+(bottom-h*n/10)+'" width="'+ww+'" height="'+(h*n/10)+'" fill="#9bd5ed"/>';
    s+='<path d="M'+x+' '+top+'V'+bottom+'H'+(x+ww)+'V'+top+'" fill="none" stroke="#527b98" stroke-width="2"/>';
    for(let i=0;i<=10;i++){let y=bottom-13*i;s+=line(x,y,x+(i===5||i===10?13:7),y)}
    s+=txt(x+ww/2,20,'1L',14);
   }return svg(175,s);
  }
  if(d.type==='reviewRuler'){
   let x=32,y=70,max=Math.max(10,Math.ceil(d.mm/10)*10),dx=Math.min(8,330/max);
   s+=box(x,y,dx*max,47,'#f9df96')+box(x,32,dx*d.mm,30,'#8acba8');
   for(let i=0;i<=max;i++){let xx=x+i*dx;s+=line(xx,y,xx,y+(i%10===0?24:i%5===0?17:10));if(i%10===0)s+=txt(xx,110,i/10,13)}
   return svg(130,s+txt(x+dx*max+16,110,'cm',12));
  }
  if(d.type==='reviewPlace'){
   s+=box(100,12,100,38,'#e1f1f4')+box(200,12,100,38,'#fff2d0')+txt(150,37,'1の位')+txt(250,37,'0.1の位');
   s+=box(100,50,100,38,'#fff')+box(200,50,100,38,'#fff')+txt(150,77,Math.floor(d.v/10),22)+txt(200,77,'.',22)+txt(250,77,d.v%10,22);return svg(100,s);
  }
  if(d.type==='reviewLine'){
   s+=line(30,60,370,60);for(let i=0;i<=10;i++){let x=30+34*i;s+=line(x,52,x,69);if(i===0||i===10)s+=txt(x,91,d.start+i/10)}
   s+='<circle cx="'+(30+34*d.mark)+'" cy="45" r="6" fill="#df6057"/>';return svg(108,s);
  }
  if(d.type==='reviewPair'){
   d.values.forEach((v,j)=>{let y=12+j*68;s+=txt(22,y+28,j?'い':'あ');for(let i=0;i<Math.ceil(v/10)*10;i++){let k=i%10,whole=Math.floor(i/10),x=44+whole*69+(k%5)*13,yy=y+Math.floor(k/5)*18;s+=box(x,yy,13,18,i<v?'#8bcbe2':'#fff')}});
   return svg(150,s+txt(200,147,'小さい1わくは0.1',12));
  }
  return oldDiagram(d);
 };
})(typeof window==='undefined'?globalThis:window);
