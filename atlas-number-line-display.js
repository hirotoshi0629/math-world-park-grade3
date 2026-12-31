// Number lines are drawn directly below the question using exact tick positions.
(function(root){
 const previous=root.atlasDiagram;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const text=(x,y,s,size=16)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="#284b6a">'+esc(s)+'</text>';
 const line=(x,y,X,Y,color='#456d8b',w=2)=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+color+'" stroke-width="'+w+'" fill="none"/>';
 root.atlasDiagram=function(d){
  if(d?.type!=='fractionStudyLine')return previous(d);
  const {den,end,mark,from,to,move,unknown}=d;
  const x=i=>30+340*i/end, y=78;
  let s=line(30,y,370,y);
  for(let i=0;i<=end;i++){
   let major=i%den===0;
   s+=line(x(i),y-(major?12:7),x(i),y+(major?12:7));
   if(major)s+=text(x(i),111,i/den);
  }
  if(move){
   const a=from,b=to??mark,ax=x(a),bx=x(b);
   s+='<path d="M'+ax+' 58 Q'+((ax+bx)/2)+' 19 '+bx+' 58" stroke="#397c9d" stroke-width="2.5" fill="none"/>';
   s+=line(bx,58,bx-9,54,'#397c9d')+line(bx,58,bx-2,48,'#397c9d');
   s+=text((ax+bx)/2,20,move+'目盛り',15);
  }
  s+='<circle cx="'+x(mark)+'" cy="'+y+'" r="6.5" fill="#d94e43" stroke="#fff" stroke-width="1.5"/>';
  if(unknown)s+=text(x(mark),143,'□',18);
  return '<svg viewBox="0 0 400 '+(unknown?155:125)+'" role="img" aria-label="等間隔の目盛りと赤い点を示した数直線" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
 };
})(window);
