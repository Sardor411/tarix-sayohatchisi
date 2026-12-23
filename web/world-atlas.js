// Illustrated, north-up map of the playable terrain.
export function installAtlas(getState,actions) {
 const dialog=document.createElement("dialog");
 dialog.id="worldAtlas";
 dialog.innerHTML='<div class="atlas-head"><div><small>TARIX SAYOHATCHISI</small><h2 id="atlasTitle">Hudud xaritasi</h2></div><button id="atlasClose" aria-label="Xaritani yopish">✕</button></div><div class="atlas-stage"><canvas id="atlasCanvas" aria-label="Hududning tasviriy xaritasi"></canvas><div class="atlas-tools"><button id="atlasPlus" aria-label="Kattalashtirish">+</button><button id="atlasMinus" aria-label="Kichraytirish">−</button><button id="atlasCenter" aria-label="Qahramonga qaytish">◎</button></div></div><div class="atlas-foot"><div class="atlas-key">➤ Siz　◆ NPC　◉ Teleport</div><div id="atlasInfo" aria-live="polite">Belgini tanlang.</div><button id="atlasGo" hidden>Manzilga borish</button></div>';
 document.body.appendChild(dialog);
 const el=id=>dialog.querySelector("#"+id),canvas=el("atlasCanvas"),ctx=canvas.getContext("2d");
 let terrain=null,zoom=1,panX=0,panY=0,selected=null,scale=1,w=0,h=0,drag=null;
 const bounds={x:-58,z:-166,size:224};
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const hash=(x,y)=>{let n=Math.sin(x*127.1+y*311.7+17.3)*43758.5453;return n-Math.floor(n)};
 function noise(x,y){
  let a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b;
  u=u*u*(3-2*u);v=v*v*(3-2*v);
  return (hash(a,b)*(1-u)+hash(a+1,b)*u)*(1-v)+(hash(a,b+1)*(1-u)+hash(a+1,b+1)*u)*v;
 }
 const river=z=>54+Math.sin(z*.045)*5;
 function makeTerrain(){
  const c=document.createElement("canvas");c.width=c.height=640;
  const g=c.getContext("2d"),im=g.createImageData(640,640),heights=new Float32Array(640*640);
  for(let j=0;j<640;j++)for(let i=0;i<640;i++){
   let x=bounds.x+i/640*224,z=bounds.z+j/640*224;
   let edge=Math.max(Math.abs((x-54)/112),Math.abs((z+54)/112));
   let n=noise(x/37,z/37)*.49+noise(x/15,z/15)*.27+noise(x/6,z/6)*.15+noise(x/2.4,z/2.4)*.07+noise(x/.9,z/.9)*.02;
   heights[j*640+i]=n*(.65+Math.max(0,edge-.55)*2.8);
  }
  for(let j=0;j<640;j++)for(let i=0;i<640;i++){
   let x=bounds.x+i/640*224,z=bounds.z+j/640*224,k=j*640+i;
   let v=heights[k],shade=(heights[j*640+Math.max(0,i-2)]-heights[j*640+Math.min(639,i+2)]+heights[Math.max(0,j-2)*640+i]-heights[Math.min(639,j+2)*640+i])*310;
   let d=Math.abs(x-river(z)),grain=(hash(i,j)-.5)*9;
   let rgb=d<4.4?[68,125,150]:d<6?[164,164,112]:v>.87?[172,171,140]:v>.69?[127,148,98]:v<.34?[83,126,93]:[104,145,101];
   let contour=d>6&&Math.abs((v*28)%1-.5)<.035?-9:0;
   for(let t=0;t<3;t++)im.data[k*4+t]=clamp(rgb[t]+shade+grain+contour,0,255);
   im.data[k*4+3]=255;
  }
  g.putImageData(im,0,0);
  // Small woodland crowns give the relief an illustrated atlas appearance.
  for(let n=0;n<2300;n++){
   let x=hash(n,11)*640,y=hash(n,29)*640,wx=bounds.x+x/640*224,wz=bounds.z+y/640*224;
   if(Math.abs(wx-river(wz))<8||noise(wx/22,wz/22)<.53)continue;
   let r=1.1+hash(n,45)*2.5;
   g.fillStyle="#345e4c88";g.beginPath();g.ellipse(x+1.2,y+1.8,r,r*.8,0,0,Math.PI*2);g.fill();
   g.fillStyle=n%2?"#638d65":"#769c70";g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();
  }
  return c;
 }
 function point(x,z){return [w/2+((x-bounds.x)/224-.5)*scale+panX,h/2+((z-bounds.z)/224-.5)*scale+panY]}
 function draw(){
  if(!dialog.open)return;
  if(!terrain)terrain=makeTerrain();
  let box=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
  w=box.width;h=box.height;if(!w||!h)return;
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle="#355c69";ctx.fillRect(0,0,w,h);
  scale=Math.min(w,h)*zoom*.94;
  let [left,top]=point(bounds.x,bounds.z);ctx.drawImage(terrain,left,top,scale,scale);
  let s=getState();
  function path(points,color,width){
   ctx.beginPath();points.forEach(([x,z],i)=>{let [a,b]=point(x,z);i?ctx.lineTo(a,b):ctx.moveTo(a,b)});
   ctx.strokeStyle=color;ctx.lineWidth=width*scale/224;ctx.lineJoin="round";ctx.lineCap="round";ctx.stroke();
  }
  s.roads.forEach(r=>{path(r,"#746d50",3.1);path(r,"#d7c399",1.8)});
  const markers=[];
  function pin(x,z,type,label){
   let [a,b]=point(x,z);markers.push({a,b,type,label,x,z});
   ctx.save();ctx.translate(a,b);ctx.shadowColor="#263e47";ctx.shadowBlur=4;ctx.shadowOffsetY=2;
   ctx.fillStyle=type==="hero"?"#eefaff":type==="portal"?"#79c9ed":type==="npc"?"#f7d889":"#e1c89a";
   ctx.strokeStyle="#354e63";ctx.lineWidth=2;ctx.beginPath();
   if(type==="hero"){ctx.rotate(-s.heading);ctx.moveTo(0,9);ctx.lineTo(-7,-6);ctx.lineTo(7,-6);ctx.closePath()}
   else if(type==="portal"||type==="npc"){ctx.moveTo(0,-8);ctx.lineTo(7,0);ctx.lineTo(0,8);ctx.lineTo(-7,0);ctx.closePath()}
   else ctx.arc(0,0,5,0,Math.PI*2);
   ctx.fill();ctx.stroke();ctx.restore();
   if(selected?.type===type&&selected?.x===x&&selected?.z===z){
    ctx.strokeStyle="#fff4bf";ctx.lineWidth=2;ctx.beginPath();ctx.arc(a,b,12,0,Math.PI*2);ctx.stroke();
   }
  }
  s.districts.forEach(([x,z],i)=>{let [a,b]=point(x,z);ctx.font="600 13px Georgia";ctx.textAlign="center";ctx.lineWidth=3;ctx.strokeStyle="#334e45";ctx.strokeText(["Tarixiy maydon","Ko‘l bo‘yi","Gulzor","Tog‘ yo‘li"][i],a,b+16);ctx.fillStyle="#fff3d5";ctx.fillText(["Tarixiy maydon","Ko‘l bo‘yi","Gulzor","Tog‘ yo‘li"][i],a,b+16)});
  s.positions.forEach(([x,z],i)=>pin(x,z,"npc",["Tarixchi","Arxivchi","Muzeyshunos"][i]));
  pin(...s.portal,"portal","Teleport");pin(s.x,s.z,"hero","Siz");
  canvas.atlasMarkers=markers;
 }
 function center(){let s=getState();zoom=1;panX=panY=0;draw()}
 function open(){selected=null;el("atlasTitle").textContent=getState().city||"Hudud xaritasi";el("atlasInfo").textContent="Belgini tanlang.";el("atlasGo").hidden=true;dialog.showModal();center()}
 function changeZoom(f,ax=w/2,ay=h/2){
  let next=clamp(zoom*f,1,4),ratio=next/zoom;
  panX=(panX+ w/2-ax)*ratio+ax-w/2;panY=(panY+h/2-ay)*ratio+ay-h/2;zoom=next;limit();draw();
 }
 function limit(){let mx=Math.max(0,(scale*zoom/Math.max(zoom,1)-w/2)*.5)+w*.25,my=Math.max(0,(scale*zoom/Math.max(zoom,1)-h/2)*.5)+h*.25;panX=clamp(panX,-mx,mx);panY=clamp(panY,-my,my)}
 el("atlasClose").onclick=()=>dialog.close();
 el("atlasPlus").onclick=()=>changeZoom(1.4);el("atlasMinus").onclick=()=>changeZoom(1/1.4);el("atlasCenter").onclick=center;
 canvas.addEventListener("wheel",e=>{e.preventDefault();let r=canvas.getBoundingClientRect();changeZoom(Math.exp(-e.deltaY*.002),e.clientX-r.left,e.clientY-r.top)},{passive:false});
 canvas.addEventListener("pointerdown",e=>{canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false}});
 canvas.addEventListener("pointermove",e=>{
  if(!drag||drag.id!==e.pointerId)return;
  let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>2)drag.moved=true;
  if(drag.moved){panX+=dx;panY+=dy;limit();draw()}drag.x=e.clientX;drag.y=e.clientY;
 });
 canvas.addEventListener("pointerup",e=>{
  if(!drag||drag.id!==e.pointerId)return;let moved=drag.moved;drag=null;if(moved)return;
  let r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  let m=(canvas.atlasMarkers||[]).map(v=>[v,Math.hypot(v.a-x,v.b-y)]).sort((a,b)=>a[1]-b[1])[0];
  if(!m||m[1]>20)return;selected=m[0];el("atlasInfo").textContent=selected.label;
  el("atlasGo").hidden=selected.type==="hero"||(selected.type==="portal"&&!getState().ready);draw();
 });
 canvas.addEventListener("pointercancel",()=>drag=null);
 el("atlasGo").onclick=()=>{if(!selected)return;let m=selected;dialog.close();actions.go(m)};
 window.addEventListener("resize",draw);
 return {open,isOpen:()=>dialog.open,background:()=>terrain||(terrain=makeTerrain())};
}
