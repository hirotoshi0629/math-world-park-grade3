/* Canvas perspective rendering. No external graphics libraries or network requests. */
window.atlasGachaScene = (() => {
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), sin=Math.sin, cos=Math.cos, PI=Math.PI;
 function mount(canvas){
  const ctx=canvas.getContext('2d');
  let frame=0, start=0, reduced=false, active=false, width=0, height=0, scale=1;
  const colors=[[244,121,91],[246,191,72],[83,183,214],[139,117,222],[77,185,143],[235,132,174]];
  const balls=Array.from({length:18},(_,i)=>({phase:i*2.39996, r:.14+(i%3)*.012, color:colors[i%6]}));
  function resize(){
   const r=canvas.getBoundingClientRect(), d=Math.min(window.devicePixelRatio||1,2.5);
   if(!r.width||!r.height)return;
   width=r.width;height=r.height;scale=d;
   if(canvas.width!==Math.round(width*d)||canvas.height!==Math.round(height*d)){
    canvas.width=Math.round(width*d);canvas.height=Math.round(height*d);
   }
  }
  function project(p){
   const [x,y,z]=p, k=4.6/(4.6-z);
   return [160+x*82*k,119-y*82*k,k];
  }
  function poly(points,fill,stroke){
   ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));
   ctx.closePath();ctx.fillStyle=fill;ctx.fill();
   if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=.8;ctx.stroke()}
  }
  function box(x,y,z,w,h,d,top,front,side){
   const a=[[-w/2,-h/2,-d/2],[w/2,-h/2,-d/2],[w/2,h/2,-d/2],[-w/2,h/2,-d/2],
    [-w/2,-h/2,d/2],[w/2,-h/2,d/2],[w/2,h/2,d/2],[-w/2,h/2,d/2]].map(([a,b,c])=>project([x+a,y+b,z+c]));
   poly([a[1],a[2],a[6],a[5]],side);
   poly([a[4],a[5],a[6],a[7]],front);
   poly([a[3],a[2],a[6],a[7]],top);
  }
  function sphere(p,r,col){
   const [x,y,k]=project(p), rad=r*82*k;
   const g=ctx.createRadialGradient(x-rad*.38,y-rad*.43,rad*.04,x+rad*.22,y+rad*.34,rad*1.15);
   const rgb=(m,add=0)=>'rgb('+col.map(c=>Math.round(clamp(c*m+add,0,255))).join(',')+')';
   g.addColorStop(0,rgb(.38,158));g.addColorStop(.22,rgb(.94,32));g.addColorStop(.58,rgb(1));g.addColorStop(1,rgb(.48));
   ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,rad,0,2*PI);ctx.fill();
   ctx.save();ctx.translate(x,y);ctx.rotate(-.3);
   ctx.strokeStyle='rgba(255,255,255,.53)';ctx.lineWidth=Math.max(.7,rad*.065);
   ctx.beginPath();ctx.arc(0,0,rad*.96,.05,PI-.05);ctx.stroke();
   ctx.fillStyle='rgba(255,255,255,.72)';ctx.beginPath();ctx.ellipse(-rad*.3,-rad*.47,rad*.24,rad*.105,-.45,0,2*PI);ctx.fill();ctx.restore();
  }
  function draw(t){
   if(!width)return;
   ctx.setTransform(scale,0,0,scale,0,0);ctx.clearRect(0,0,width,height);
   const s=Math.min(width/320,height/278);ctx.translate((width-320*s)/2,(height-278*s)/2);ctx.scale(s,s);
   const elapsed=reduced?0:(t-start)/1000;
   const progress=clamp(elapsed/2.5,0,1);
   const energy=Math.sin(PI*progress)*1.2+.15;
   const yaw=.24*Math.sin(elapsed*2.2)*energy+.19;
   const rotate=([x,y,z])=>[x*cos(yaw)+z*sin(yaw),y,z*cos(yaw)-x*sin(yaw)];
   const shadow=ctx.createRadialGradient(158,248,3,158,248,103);
   shadow.addColorStop(0,'rgba(32,64,102,.24)');shadow.addColorStop(1,'rgba(32,64,102,0)');
   ctx.save();ctx.translate(0,148);ctx.scale(1,.4);ctx.fillStyle=shadow;ctx.fillRect(43,119,230,130);ctx.restore();
   // Layered book covers and page edges.
   box(0,-1.37,0,2.32,.12,1.05,'#67b1cc','#246388','#184e72');
   box(0,-1.23,0,2.19,.19,.96,'#fff8dc','#f0dfb7','#c5ae7e');
   for(let i=0;i<3;i++){
    const a=project([-1.08,-1.29+i*.047,.49]),b=project([1.08,-1.29+i*.047,.49]);
    ctx.strokeStyle='#c7b389';ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();
   }
   box(0,-1.09,0,2.34,.09,1.06,'#65bfda','#287ca4','#1d5b80');
   box(0,-.98,0,1.1,.15,.72,'#f6c96c','#b78031','#9c6429');
   // Glass sphere, rear illumination.
   const center=project([0,.03,0]), R=82*1.02;
   const glass=ctx.createRadialGradient(center[0]-25,center[1]-34,5,center[0],center[1],R);
   glass.addColorStop(0,'rgba(255,255,255,.95)');glass.addColorStop(.65,'rgba(168,225,244,.45)');glass.addColorStop(1,'rgba(54,143,192,.46)');
   ctx.fillStyle=glass;ctx.beginPath();ctx.arc(center[0],center[1],R,0,2*PI);ctx.fill();
   const positions=balls.map((b,i)=>{
    // Different orbital planes, phases and bounce frequencies avoid synchronized rotation.
    const a=b.phase+elapsed*(1.4+(i%5)*.31)*energy*(i%2?-1:1);
    const ring=.43+(i%4)*.13;
    const p=rotate([ring*cos(a),-.13+ring*sin(a)*(.67+(i%3)*.12)+.11*Math.sin(elapsed*4+i)*energy,ring*sin(a)*.75]);
    return {p,b};
   }).sort((a,b)=>a.p[2]-b.p[2]);
   ctx.save();ctx.beginPath();ctx.arc(center[0],center[1],R-2,0,2*PI);ctx.clip();
   positions.forEach(({p,b})=>sphere(p,b.r,b.color));
   ctx.restore();
   const rim=ctx.createLinearGradient(80,35,240,200);
   rim.addColorStop(0,'#e7fbff');rim.addColorStop(.45,'#73b9d7');rim.addColorStop(1,'#367da5');
   ctx.strokeStyle=rim;ctx.lineWidth=4;ctx.beginPath();ctx.arc(center[0],center[1],R,0,2*PI);ctx.stroke();
   ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineCap='round';ctx.lineWidth=5;
   ctx.beginPath();ctx.arc(center[0]-2,center[1]-2,R-7,3.55,4.45);ctx.stroke();
   ctx.lineWidth=2;ctx.beginPath();ctx.arc(center[0],center[1],R-7,4.55,4.88);ctx.stroke();
   // The capsule travels from the globe to the front of the book, then opens.
   if(!reduced && elapsed>2.45){
    const drop=clamp((elapsed-2.45)/.52,0,1), opening=clamp((elapsed-3.12)/.52,0,1);
    const x=160+Math.sin(drop*PI)*20, y=152+drop*70-Math.sin(drop*PI)*19;
    ctx.save();ctx.translate(x,y);ctx.rotate(-.3+drop*.35);
    const r=14+drop*5;
    const shine=ctx.createRadialGradient(-5,-7,1,0,0,r*1.15);
    shine.addColorStop(0,'#fff8cf');shine.addColorStop(.4,'#ffd56f');shine.addColorStop(1,'#bb7532');
    ctx.fillStyle=shine;ctx.beginPath();ctx.arc(0,0,r,0,PI);ctx.fill();
    ctx.save();ctx.translate(-opening*9,-opening*22);ctx.rotate(-opening*.7);
    const lid=ctx.createRadialGradient(-6,-8,1,0,0,r*1.2);
    lid.addColorStop(0,'#fff2e2');lid.addColorStop(.4,'#f48c75');lid.addColorStop(1,'#a94d60');
    ctx.fillStyle=lid;ctx.beginPath();ctx.arc(0,0,r,PI,2*PI);ctx.fill();ctx.restore();
    ctx.restore();
    if(opening>0){
     const glow=ctx.createRadialGradient(x,y-8,1,x,y-8,45*opening+1);
     glow.addColorStop(0,'rgba(255,249,192,.95)');glow.addColorStop(1,'rgba(255,209,89,0)');
     ctx.fillStyle=glow;ctx.beginPath();ctx.arc(x,y-8,45*opening+1,0,2*PI);ctx.fill();
    }
   }
   // Small illuminated points around the globe.
   for(let i=0;i<8;i++){
    const a=i*PI/4+elapsed*.35, x=160+Math.cos(a)*100,y=117+Math.sin(a)*96;
    const alpha=.25+.45*(.5+.5*sin(elapsed*3+i));
    ctx.fillStyle='rgba(242,174,58,'+alpha+')';ctx.beginPath();ctx.arc(x,y,1.5+(i%2),0,2*PI);ctx.fill();
   }
  }
  function loop(t){if(!active)return;resize();draw(t);if(!reduced)frame=requestAnimationFrame(loop)}
  function stop(){active=false;cancelAnimationFrame(frame)}
  function begin(noMotion){stop();reduced=!!noMotion;active=true;start=performance.now();frame=requestAnimationFrame(loop)}
  return {start:begin,stop};
 }
 return {mount};
})();
