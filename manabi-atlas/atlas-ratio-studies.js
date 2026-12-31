(function(root){
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function diagram(d){
  const count=d.names.length, xs=count===3?[66,220,374]:[99,341], w=count===3?112:138;
  const t=(x,y,s,size=16)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="#284b6a">'+esc(s)+'</text>';
  const arrow=(x,y,X,Y)=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="#426b89" stroke-width="2" fill="none"/><path d="M'+(X-7)+' '+(Y-5)+'L'+X+' '+Y+'L'+(X-7)+' '+(Y+5)+'" fill="none" stroke="#426b89" stroke-width="2"/>';
  let s='';
  xs.forEach((x,i)=>{
   s+='<rect x="'+(x-w/2)+'" y="52" width="'+w+'" height="40" rx="3" fill="'+['#fff0cd','#dceef9','#e3f2dd'][i]+'" stroke="#426b89" stroke-width="2"/>';
   s+=t(x,78,d.names[i],count===3?14:17)+t(x,115,d.values[i],16);
   if(i<count-1){let start=x+w/2+3,end=xs[i+1]-w/2-3;s+=arrow(start,72,end,72)+t((start+end)/2,58,d.mult[i]+'倍',14)}
  });
  if(count===3&&d.total){s+='<path d="M66 125 Q220 180 374 125" fill="none" stroke="#426b89" stroke-width="2"/><path d="M365 127 L374 125 L370 133" fill="none" stroke="#426b89" stroke-width="2"/>'+t(220,169,d.total+'倍',15)}
  return '<svg viewBox="0 0 440 '+(count===3&&d.total?185:132)+'" role="img" aria-label="量の名前と何倍かを矢印で結んだ関係図" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
 }
 const oldDiagram=root.atlasDiagram;
 root.atlasDiagram=d=>d?.type==='ratioBoxes'?diagram(d):oldDiagram(d);
 const oldBank=root.parkBank.generateUnit, cache=new Map();
 function bank(){
  let out=[];
  const contexts=[
   [['赤いテープ','青いテープ','黄色いテープ'],['赤','青','黄'],'cm','長さ'],
   [['小さい箱','中の箱','大きい箱'],['小','中','大'],'こ','ケーキの数'],
   [['ボトル','バケツ','水そう'],['ボトル','バケツ','水そう'],'L','入る水のかさ'],
   [['赤の車','青の車','黄色の車'],['赤','青','黄'],'m','走った長さ'],
   [['ふくろ','かん','箱'],['ふくろ','かん','箱'],'こ','入っているあめの数']
  ];
  for(let l=0;l<3;l++)for(let k=0;k<5;k++)for(let a=2;a<=12;a++)for(let n=2;n<=5;n++)for(let m=2;m<=4;m++){
   if(l===0&&(n>3||m>2)||l===1&&(n>4||m>3))continue;
   const [full,names,unit,what]=contexts[k], [A,B,C]=full, v=k===2?a:a*2, b=v*n,c=b*m;
   const val=x=>x+unit;
   const label=x=>k===1?x+'に入るケーキの数':k===2?x+'に入る水のかさ':k===4?x+'に入っているあめの数':x+'の'+what;
   const LA=label(A),LB=label(B),LC=label(C);
   const add=(topic,f,p,ans,values,mult,why,hint,total='',choices=null)=>{
    let id=['ratio',l,k,a,n,m,f].join('-');
    out.push({id,level:l,skill:root.parkCurriculum[11][topic][0],tags:[topic+':'+l],family:'var-ratio-'+f,kind:['basic','applied','cbt'][l],prompt:p,answer:String(ans),unit:choices?'':(topic===0||f==='chainTimes'?'倍':unit),explain:why,hint,diagram:{type:'ratioBoxes',names:names.slice(0,values.length),values,mult,total},...(choices?{choices}: {})});
   };
   // Seeds used for a task do not depend on unused numbers.
   if(m===2){
    add(0,'factor',LA+'は'+val(v)+'、'+LB+'は'+val(b)+'です。'+LB+'は、'+LA+'の何倍ですか。',n,[val(v),val(b)],['□'],b+'÷'+v+'＝'+n+'なので、'+n+'倍です。',LA+'をもとにします。'+b+'の中に'+v+'がいくつあるか考えよう。');
    add(1,'multiply',LA+'は'+val(v)+'です。'+LB+'は、'+LA+'の'+n+'倍です。'+LB+'はいくつですか。',b,[val(v),'□'+unit],[n],v+'×'+n+'＝'+b+'です。',LA+'の'+val(v)+'が'+n+'こ分です。'+v+'×'+n+'を考えよう。');
    add(2,'base',LB+'は'+val(b)+'で、'+LA+'の'+n+'倍です。'+LA+'はいくつですか。',v,['□'+unit,val(b)],[n],b+'÷'+n+'＝'+v+'です。',val(b)+'はもとの'+n+'こ分です。'+b+'を'+n+'でわろう。');
   }
   add(3,'chainValue',LA+'は'+val(v)+'です。'+LB+'は'+LA+'の'+n+'倍、'+LC+'は'+LB+'の'+m+'倍です。'+LC+'はいくつですか。',c,[val(v),'□'+unit,'□'+unit],[n,m],v+'×'+n+'＝'+b+'、'+b+'×'+m+'＝'+c+'です。', 'まず'+LB+'を'+v+'×'+n+'で求めよう。そのあと'+m+'倍します。');
   add(3,'chainTimes',LB+'は'+LA+'の'+n+'倍、'+LC+'は'+LB+'の'+m+'倍です。'+LC+'は'+LA+'の何倍ですか。',n*m,['','',''],[n,m],n+'×'+m+'＝'+n*m+'なので、'+n*m+'倍です。',LB+'が'+LA+'の'+n+'こ分で、それが'+m+'こ分あります。'+n+'×'+m+'を考えよう。','□');
   if(l===2&&m===2){
    // Compare two plausible methods, with one mathematically correct choice.
    const right=v+'×'+n+'＝'+b+'、'+b+'×'+m+'＝'+c;
    const wrong=[v+'＋'+n+'＝'+(v+n)+'、'+(v+n)+'×'+m+'＝'+((v+n)*m),v+'×'+(n+m)+'＝'+(v*(n+m)),v+'×'+n+'＝'+b+'、'+b+'＋'+m+'＝'+(b+m)];
    const opts=[right,...wrong],shift=(a+n+k)%4,ordered=opts.slice(shift).concat(opts.slice(0,shift)), choices=ordered.map((x,i)=>[String.fromCharCode(65+i),x]);
    add(3,'method',LA+'は'+val(v)+'です。'+LB+'は'+LA+'の'+n+'倍、'+LC+'は'+LB+'の'+m+'倍です。'+LC+'を求める式の組み合わせを選びましょう。',choices.find(x=>x[1]===right)[0],[val(v),'□'+unit,'□'+unit],[n,m],right+'です。', 'はじめに'+LB+'を求めます。その答えを使って'+LC+'を求めよう。','',choices);
   }
  }
  // Remove identical questions caused by unused seed parameters.
  const seen=new Set();return out.filter(q=>{let key=q.level+'|'+q.prompt;if(seen.has(key))return false;seen.add(key);return true});
 }
 root.parkBank.generateUnit=function(u){if(u!==11)return oldBank(u);if(!cache.has(u))cache.set(u,bank());return cache.get(u)};
})(typeof window==='undefined'?globalThis:window);
