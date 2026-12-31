// Number lines are drawn directly below the question using exact tick positions.
(function(root){
 const previous=root.atlasDiagram;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const text=(x,y,s,size=16)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="#284b6a">'+esc(s)+'</text>';
 const line=(x,y,X,Y,color='#456d8b',w=2)=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+color+'" stroke-width="'+w+'" fill="none"/>';
 root.atlasDiagram=function(d){
  if(d?.type==='fractionVessel'){
   const {den,parts}=d,top=20,bottom=145,x=142,w=116,h=bottom-top;
   let s='<path d="M'+x+' '+top+'V'+bottom+'H'+(x+w)+'V'+top+'" fill="#f8fcff" stroke="#456d8b" stroke-width="2"/>';
   s+='<rect x="'+(x+1)+'" y="'+(bottom-h*parts/den)+'" width="'+(w-2)+'" height="'+(h*parts/den)+'" fill="#86cbea"/>';
   s+='<path d="M'+x+' '+top+'V'+bottom+'H'+(x+w)+'V'+top+'" fill="none" stroke="#456d8b" stroke-width="2"/>';
   for(let i=1;i<=den;i++){let y=bottom-h*i/den;s+=line(x,y,x+(i===den?24:12),y)}
   s+=text(x+w+24,top+5,'1L',16);
   return '<svg viewBox="0 0 400 165" role="img" aria-label="1Lの入れ物を等分した目盛りと水のかさ" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
  }
  if(d?.type==='bigline'){
   const x=i=>35+330*i/d.count, y=66;
   let s=line(35,y,365,y);
   for(let i=0;i<=d.count;i++)s+=line(x(i),57,x(i),75);
   const left=d.leftLabel??String(d.start),right=d.rightLabel??String(d.start+d.step*d.count);
   s+=text(35,99,left,13)+text(365,99,right,13);
   if(d.markers){
    for(const [label,i] of d.markers){
     s+=text(x(i),25,label,16)+line(x(i),30,x(i),48,'#d94e43',2.5);
     s+='<path d="M'+(x(i)-5)+' 44 L'+x(i)+' 53 L'+(x(i)+5)+' 44 Z" fill="#d94e43"/>';
    }
   }else if(!d.hideDot)s+='<circle cx="'+x(d.mark)+'" cy="48" r="6" fill="#e45d50"/>';
   return '<svg viewBox="0 0 400 115" role="img" aria-label="両端に数を示した数直線" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
  }
  if(d?.type!=='fractionStudyLine')return previous(d);
  const {den,end,mark}=d;
  const x=i=>30+340*i/end, y=62;
  let s=line(30,y,370,y);
  for(let i=0;i<=end;i++){
   let major=i%den===0;
   s+=line(x(i),y-(major?12:7),x(i),y+(major?12:7));
   if(major)s+=text(x(i),96,i/den);
  }
  s+='<circle cx="'+x(mark)+'" cy="'+y+'" r="6.5" fill="#d94e43" stroke="#fff" stroke-width="1.5"/>';
  return '<svg viewBox="0 0 400 110" role="img" aria-label="等間隔の目盛りと赤い点を示した数直線" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
 };
})(window);
