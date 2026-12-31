(function(root){
 const oldVisual=root.atlasVisualize, oldDiagram=root.atlasDiagram;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const text=(x,y,s,size=15,anchor='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+size+'" fill="#284b6a">'+esc(s)+'</text>';
 const line=(x,y,X,Y,c='#527b98',w=2)=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"/>';
 const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" fill="'+c+'" stroke="#527b98"/>';
 const svg=(h,s)=>'<svg viewBox="0 0 400 '+h+'" role="img" aria-label="問題の図" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
 const F=(n,d)=>'F'+n+':'+d, fm=(n,d)=>'〔F'+n+':'+d+'〕';
 root.atlasVisualize=function(k,l,s,q){
  if(['fractionpart','fractionone','fractionadd','fractionsub','fractioncompare'].includes(k)){
   const d=3+s%6, n=1+Math.floor(s/6)%(d-1), m=1+Math.floor(s/42)%(d-n), other=n===d-1?n-1:n+1;
   const make=(prompt,answer,why,rows,hint,unit='L')=>({...q,prompt,answer:String(answer),unit,diagram:{type:'liquid',den:d,rows},hint,explain:why+'。答えは'+(String(answer).startsWith('F')?'〔'+answer+'〕':answer)+unit+'です。'});
   const row=(v,label,color)=>({v,label,color});
   if(k==='fractionpart')return make('図の入れ物には、何Lの水が入っていますか。分数で答えましょう。',F(n,d),'1Lを'+d+'等分したうちの'+n+'こ分です',[row(n,'水','#71bddb')],'1Lを'+d+'等分しています。色のついた部分を下から数えよう。1目盛りは'+fm(1,d)+'Lです。');
   if(k==='fractionone')return make('図のように、1Lを同じかさに分けています。1目盛りは何Lですか。',F(1,d),'1Lを'+d+'等分した1こ分です',[row(1,'水','#71bddb')],'1Lまでの目盛りの間を数えよう。'+d+'等分した1つ分が何Lか考えよう。');
   if(k==='fractioncompare'){
    let high=Math.max(n,other),low=Math.min(n,other);
    return l===2?make('ジュースと水のかさのちがいは何Lですか。',F(high-low,d),'多いほうから少ないほうをひきます',[row(n,'水','#71bddb'),row(other,'ジュース','#f5ae54')],'1目盛りは'+fm(1,d)+'Lです。水とジュースの色のついた目盛りを数え、その差を考えよう。'):
     make('水とジュースでは、多いほうは何Lですか。分数で答えましょう。',F(high,d),'同じ1目盛りの大きさなので、目盛りの多いほうが'+fm(high,d)+'Lです',[row(n,'水','#71bddb'),row(other,'ジュース','#f5ae54')],'1目盛りは'+fm(1,d)+'Lです。2つの入れ物の色のついた目盛りをくらべよう。');
   }
   if(k==='fractionadd')return make('水とジュースのかさを合わせると何Lですか。分数で答えましょう。',F(n+m,d),fm(1,d)+'Lが'+n+'こ分と'+m+'こ分です',[row(n,'水','#71bddb'),row(m,'ジュース','#f5ae54')],'どちらも1目盛りは'+fm(1,d)+'Lです。水は'+n+'目盛り、ジュースは'+m+'目盛りです。合わせた目盛りの数を考えよう。');
   return make('図の水から'+fm(n,d)+'L使いました。残りは何Lですか。分数で答えましょう。',F(d-n,d),'1Lは'+fm(d,d)+'Lです。'+n+'こ分をひきます',[row(d,'水','#71bddb')],'1Lは'+fm(d,d)+'Lです。1目盛りは'+fm(1,d)+'Lなので、'+n+'目盛り分をひいた残りを考えよう。');
  }
  if(['factor','multiplyfactor','basefactor','chain'].includes(k)&&l!==2){
   let v=5*(2+s%7),n=2+Math.floor(s/7)%5,mode=k;
   if(k==='chain'){
    let m=2+Math.floor(s/35)%3,ans=v*n*m;
    return {...q,prompt:'赤は'+v+'cm、青は赤の'+n+'倍、黄は青の'+m+'倍です。黄は何cmですか。',answer:String(ans),unit:'cm',diagram:{type:'relationChain',base:v,n,m},hint:'赤1つ分は'+v+'cmです。青はその'+n+'こ分です。黄は青の'+m+'こ分なので、まず'+v+'×'+n+'を考えよう。',explain:v+'×'+n+'＝'+v*n+'。'+v*n+'×'+m+'＝'+ans+'なので、'+ans+'cmです。'}
   }
   if(mode==='factor')return {...q,prompt:'赤いテープは'+v+'cm、青いテープは'+(v*n)+'cmです。青は赤の何倍ですか。',answer:String(n),unit:'倍',diagram:{type:'relation',n,base:v,mode},hint:'赤いテープ1本分が、青いテープにいくつ入るか数えよう。'+(v*n)+'÷'+v+'を考えよう。',explain:(v*n)+'÷'+v+'＝'+n+'なので、'+n+'倍です。'};
   if(mode==='multiplyfactor')return {...q,prompt:'赤いテープは'+v+'cmです。青は赤の'+n+'倍です。青は何cmですか。',answer:String(v*n),unit:'cm',diagram:{type:'relation',n,base:v,mode},hint:'赤いテープ1本分は'+v+'cmです。青には同じ長さが'+n+'こ分あります。'+v+'×'+n+'を考えよう。',explain:v+'×'+n+'＝'+v*n+'なので、'+v*n+'cmです。'};
   return {...q,prompt:'青いテープは赤の'+n+'倍で、'+v*n+'cmです。赤は何cmですか。',answer:String(v),unit:'cm',diagram:{type:'relation',n,base:v,mode:'basefactor'},hint:'青の'+v*n+'cmを、赤と同じ長さの'+n+'こ分に分けます。'+v*n+'÷'+n+'を考えよう。',explain:v*n+'÷'+n+'＝'+v+'なので、'+v+'cmです。'};
  }
  return oldVisual(k,l,s,q);
 };
 root.atlasDiagram=function(d){
  if(d?.type==='liquid'){
   let s='',number=d.rows.length;
   d.rows.forEach((r,j)=>{
    let cx=number===1?190:105+j*195,top=30,bottom=180,h=150,w=70,left=cx-w/2,right=cx+w/2;
    s+=text(cx,18,r.label,15);
    s+='<path d="M'+left+' '+top+' V'+bottom+' H'+right+' V'+top+'" fill="#f3f8fa" stroke="#527b98" stroke-width="2.5"/>';
    let fill=h*r.v/d.den;
    s+='<path d="M'+(left+1)+' '+(bottom-fill)+' H'+(right-1)+' V'+(bottom-1)+' H'+(left+1)+' Z" fill="'+r.color+'" opacity=".85"/>';
    for(let i=0;i<=d.den;i++){
     let y=bottom-h*i/d.den;s+=line(right-13,y,right+5,y,'#35546c',1.5);
     if(i===0||i===d.den)s+=text(right+10,y+5,i===0?'0':'1L',13,'start');
    }
    s+=line(left,bottom-fill,right,bottom-fill,'#287b9b',2);
   });return svg(202,s)
  }
  if(d?.type==='relationChain'){
   let w=320/(d.n*d.m),s='',x=55;
   [['赤',1,'#eea096',d.base+'cm'],['青',d.n,'#83c6dc','赤の'+d.n+'倍'],['黄',d.n*d.m,'#f5ce68','？cm']].forEach(([name,n,c,label],j)=>{
    let y=12+j*47;s+=text(25,y+17,name);for(let i=0;i<n;i++)s+=rect(x+i*w,y,w,22,c);
    s+=text(x+Math.max(w,n*w)/2,y+38,label,12)
   });return svg(155,s)
  }
  if(d?.type==='relation'){
   let w=Math.min(45,270/d.n),x=65,s='';
   s+=text(28,42,'赤',15)+rect(x,22,w,28,'#eea096')+text(x+w/2,68,d.mode==='basefactor'?'？cm':d.base+'cm',13);
   s+=text(28,110,'青',15);
   for(let i=0;i<d.n;i++)s+=rect(x+i*w,90,w,28,'#83c6dc');
   s+=text(x+d.n*w/2,142,d.mode==='factor'?'？倍':d.mode==='basefactor'?d.base*d.n+'cm':'？cm',14);
   return svg(155,s)
  }
  return oldDiagram(d)
 };
})(typeof window==='undefined'?globalThis:window);
