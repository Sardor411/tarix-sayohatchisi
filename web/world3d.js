import * as T from "./vendor/three.module.min.js";
import {createGuardian,guardianNames} from "./guardian-model.js?v=1";
import {createGuardianFight} from "./guardian-fight.js?v=1";
import {makeSceneKit,districts,worldBounds,roads,landmarks} from "./world3d-scene.js?v=9";
import {installAtlas} from "./world-atlas.js?v=1";

import {createCinematicRenderer} from "./cinematic-renderer.js?v=1";

const canvas=document.getElementById("world3d"),sceneEl=canvas.closest(".scene");
const mode=document.getElementById("worldMode"),hint=document.getElementById("worldModeHint");
const labels=document.getElementById("world3dLabels"),controls=document.getElementById("world3dControls");
const action=document.getElementById("world3dAction"),bridge=window.historyWorldBridge;
const localNpcs=[[-10,-3],[0,-13],[11,-3]];
let positions=[],portalPos=[0,-25],district=0,route=[],guardians=[],guardianPositions=[],fight=null;
const compass=document.getElementById("worldCompass"),mapCtx=compass.getContext("2d");
const miniMap=document.getElementById("worldMiniMap"),miniToggle=document.getElementById("miniMapToggle"),miniBody=document.getElementById("miniMapBody");
miniToggle.onclick=()=>{
 miniBody.hidden=!miniBody.hidden;miniToggle.setAttribute("aria-expanded",String(!miniBody.hidden));
 if(!miniBody.hidden)drawCompass();
};
const locationTag=document.getElementById("worldLocation");
const districtNames=["Tarixiy maydon","Ko‘l bo‘yi","Gulzor","Tog‘ yo‘li"];
const walkButton=document.getElementById("walkNext");
const immersiveButton=document.getElementById("worldImmersive"),game=sceneEl.closest(".game");
const menuButton=document.getElementById("worldMenu");
const held=new Set(),labelButtons=[];
let renderer,scene,camera,kit,hero,npcs=[],portal,loadedKey="",photo="",target=null;
let cinematic=null,quality="ultra";
const qualitySelect=document.getElementById("renderQuality");
try{quality=localStorage.getItem("ts-render-quality")||"ultra"}catch{}
if(!["ultra","high","performance"].includes(quality))quality="ultra";
qualitySelect.value=quality;
function applyQuality(){
 if(!renderer)return;
 cinematic?.dispose();cinematic=null;
 let ratio=window.devicePixelRatio||1;
 renderer.setPixelRatio(quality==="ultra"?Math.min(2,Math.max(1.5,ratio)):quality==="high"?Math.min(1.5,ratio):Math.min(1,ratio));
 if(quality!=="performance"){
  try{cinematic=createCinematicRenderer(T,renderer,quality)}catch(error){console.warn("Render effekti yoqilmadi",error)}
 }
 if(scene?.userData.sun){
  let shadow=scene.userData.sun.shadow;
  let n=quality==="ultra"?Math.min(4096,renderer.capabilities.maxTextureSize):quality==="high"?2048:1024;
  if(shadow.map){shadow.map.dispose();shadow.map=null}
  shadow.mapSize.set(n,n);renderer.shadowMap.needsUpdate=true;
 }
 resize();
}
qualitySelect.onchange=()=>{
 quality=qualitySelect.value;try{localStorage.setItem("ts-render-quality",quality)}catch{}
 applyQuality();
};
let yaw=.12,pitch=.23,distance=5.2,heading=Math.PI,hx=0,hz=21,active=false;
let last=0,frames=0,drag=null;
let jumpY=0,jumpV=0,gliding=false;
const vector=new T.Vector3(),desired=new T.Vector3(),look=new T.Vector3();
const atlas=installAtlas(()=>({
 city:bridge.state().city?.city,positions,portal:portalPos,roads,districts,
 x:hx,z:hz,heading,ready:bridge.state().portalReady
}),{go:m=>{if(m.type==="npc"){let i=positions.findIndex(([x,z])=>x===m.x&&z===m.z);approachNpc(i)}else if(m.type==="portal"&&bridge.state().portalReady)approachPortal()}});
document.getElementById("atlasOpen").onclick=()=>{if(active&&!bridge.state().modal)atlas.open()};
function locateDistrict(index){
 district=index%4;let [cx,cz]=districts[district];
 positions=localNpcs.map(([x,z])=>[cx+x,cz+z]);portalPos=[cx,cz-25];
 return [cx,cz];
}
function placeGuardians(){
 let [cx,cz]=districts[district];guardianPositions=[[cx-5,cz-19],[cx+5,cz-19],[cx,cz-29]];
 guardians.forEach((g,i)=>{let [x,z]=guardianPositions[i];g.root.position.set(x,kit.ground(x,z),z)});
 fight?.reset(guardianPositions);
}
function placeDistrict(){
 placeGuardians();
 npcs.forEach((npc,i)=>{let [x,z]=positions[i];npc.root.position.set(x,kit.ground(x,z),z)});
 portal.root.position.set(portalPos[0],kit.ground(...portalPos),portalPos[1]);
}
function walkToNext(){
 let s=bridge.state();if(!active||s.modal||s.warping||!s.portalReady||!s.canWalkNext)return;
 let [cx,cz]=districts[district],next=(district+1)%4,[nx,nz]=districts[next];
 // Follow the connected roads to the next district's entrance.
 route=[[cx,cz],...roads[district].slice(1),[nx,nz+21]];
 target=null;
}
function setDestination(destination){
 let side=(x,z)=>x-(54+Math.sin(z*.045)*5);
 if(side(hx,hz)*side(destination.x,destination.z)<0){
  let z=[8,-116].sort((a,b)=>Math.hypot(hx-54,hz-a)+Math.hypot(destination.x-54,destination.z-a)
   -Math.hypot(hx-54,hz-b)-Math.hypot(destination.x-54,destination.z-b))[0];
  destination.via=side(hx,hz)<0?[[42,z],[66,z]]:[[66,z],[42,z]];
 }
 target=destination;
}

function disposeScene() {
 if(!scene)return;
 const geometries=new Set(),materials=new Set(),textures=new Set();
 scene.traverse(o=>{
  if(o.geometry)geometries.add(o.geometry);
  if(o.material)for(let m of Array.isArray(o.material)?o.material:[o.material]){
   materials.add(m);if(m.map)textures.add(m.map);
  }
 });
 for(let t of textures)t.dispose();
 for(let m of materials)m.dispose();
 for(let g of geometries)g.dispose();
}
function rebuild(s) {
 fight?.hud.remove();fight=null;disposeScene();scene=new T.Scene();kit=makeSceneKit(T);
 kit.createLandscape(scene,s);
 hero=kit.character(3,s.photo);scene.add(hero.root);
 locateDistrict(s.current);
 npcs=positions.map(([x,z],i)=>{
  let npc=kit.character(i);npc.root.position.set(x,kit.ground(x,z),z);scene.add(npc.root);return npc;
 });
 portal=kit.portal();portal.root.position.set(portalPos[0],kit.ground(...portalPos),portalPos[1]);scene.add(portal.root);
 guardians=guardianNames.map((_,i)=>{let g=createGuardian(T,i);scene.add(g.root);return g});placeGuardians();
 fight=createGuardianFight(T,guardians,kit.ground,scene,sceneEl,s=>bridge.hint(s),()=>bridge.quiz());fight.reset(guardianPositions);fight.button.onclick=()=>{if(active)fight.cast(bridge.state(),hx,hz)};
 loadedKey=s.track+":"+s.current;photo=s.photo||"";
 let [cx,cz]=districts[district];
 hx=cx;hz=cz+21;heading=Math.PI;yaw=.12;pitch=.23;distance=5.2;target=null;route=[];held.clear();
 camera.position.set(hx,2.9,hz+5.2);look.set(hx,1.65,hz);
 if(renderer)renderer.shadowMap.needsUpdate=true;
 if(renderer)applyQuality();
}
function resize() {
 if(!active||!renderer)return;
 const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
 renderer.setSize(w,h,false);
 camera.aspect=w/h;camera.updateProjectionMatrix();
}
function setMode(on) {
 active=!!on;world.active=active;if(fight)fight.hud.hidden=!active;
 sceneEl.classList.toggle("world3d-ready",active);
 canvas.hidden=!active;labels.hidden=!active;controls.hidden=!active;
 compass.hidden=!active;miniMap.hidden=!active;locationTag.hidden=!active;immersiveButton.hidden=!active;menuButton.hidden=!active;walkButton.hidden=true;route=[];
 if(!active&&game.classList.contains("immersive-world"))exitImmersive();
 mode.textContent=active?"2D rejimga o‘tish":"3D dunyoga o‘tish";
 hint.textContent=active?"WASD · yurish · sudrab kamera · E · suhbat":"2D xarita va boshqaruv";
 target=null;held.clear();drag=null;
 if(active){rebuild(bridge.state());resize()}else bridge.reset2d();
 try{localStorage.setItem("ts-world-mode",active?"3d":"2d")}catch{}
}
function exitImmersive(){
 game.classList.remove("immersive-world");document.body.classList.remove("world-immersive-body");
 immersiveButton.textContent="⛶ Katta ekran";
 try{localStorage.setItem("ts-immersive","off")}catch{}
 if(document.fullscreenElement===game)document.exitFullscreen().catch(()=>{});
 resize();
}
function enterImmersive(){
 game.classList.add("immersive-world");document.body.classList.add("world-immersive-body");
 immersiveButton.textContent="⛶ Sahifaga qaytish";
 try{localStorage.setItem("ts-immersive","on")}catch{}
 resize();
}
immersiveButton.onclick=()=>{
 if(game.classList.contains("immersive-world")){exitImmersive();return}
 enterImmersive();
};
menuButton.onclick=()=>{
 if(game.classList.contains("immersive-world"))exitImmersive();
 document.querySelector("nav").scrollIntoView({behavior:"smooth",block:"start"});
};
document.addEventListener("fullscreenchange",()=>{
 if(!document.fullscreenElement&&game.classList.contains("immersive-world"))exitImmersive();
});
function jump(){if(!active||bridge.state().modal)return;if(!jumpY&&!jumpV){jumpV=5.2;gliding=false}else if(jumpY>.25){gliding=!gliding;if(gliding)jumpV=0}}
document.getElementById("worldJump").onclick=jump;
function approachNpc(i) {
 if(!active)return;
 let s=bridge.state();if(s.modal||s.warping)return;
 if(i<0||i>2)return;
 if(s.current>=s.done&&i>s.progress){bridge.hint("Avval oldingi NPC bilan suhbatlashing.");return}
 route=[];const [x,z]=positions[i];
 setDestination({x,z:z+1.6,kind:"npc",index:i});
}
function approachPortal() {
 if(!active||!bridge.state().portalReady)return;
 route=[];
 setDestination({x:portalPos[0],z:portalPos[1]+1.5,kind:"portal"});
}
function approachGuardian(i=bridge.state().study){
 let s=bridge.state();if(!active||s.modal||s.warping)return;
 if(s.current!==s.done||s.progress<3||i!==s.study||i>2){bridge.hint("Avval NPC tushuntirishlarini yakunlang.");return}
 let x=guardians[i].root.position.x,z=guardians[i].root.position.z;route=[];setDestination({x,z:z+1.8,kind:"guardian"});
}
function interact() {
 if(!active)return;
 let s=bridge.state();if(s.modal||s.warping)return;
 if(fight?.interact(s,hx,hz))return;
 if(s.portalReady&&Math.hypot(hx-portalPos[0],hz-portalPos[1])<3){approachPortal();return}
 let [cx,cz]=districts[district];
 if(s.city&&Math.hypot(hx-cx,hz-(cz-32))<4){
  bridge.inspect(s.city.building,s.city.city+" · "+s.city.country+". Tarixiy inshootning uslubiy 3D maketi.");return
 }
 let sight=!s.city&&landmarks.find(l=>Math.hypot(hx-l.x,hz-l.z)<5.2);
 if(sight){bridge.inspect(sight.name,sight.note);return}
 let near=positions.map(([x,z],i)=>[i,Math.hypot(hx-x,hz-z)]).sort((a,b)=>a[1]-b[1])[0];
 if(near[1]<3.3&&(near[0]<=s.progress||s.current<s.done)){target=null;bridge.visit(near[0]);return}
 if(s.progress<3)approachNpc(s.progress);
 else if(s.current===s.done)approachGuardian();
 else if(s.portalReady)approachPortal();
}
const world={active:false,approachNpc,approachPortal,approachGuardian,interact,walkNext:walkToNext};
window.historyWorld=world;

for(let i=0;i<3;i++){
 let b=document.createElement("button");b.type="button";b.textContent=["Tarixchi","Arxivchi","Muzeyshunos"][i];
 b.onclick=()=>approachNpc(i);labels.appendChild(b);labelButtons.push(b);
}
let portalLabel=document.createElement("button");portalLabel.textContent="✦ Teleport";
portalLabel.onclick=approachPortal;labels.appendChild(portalLabel);
let cityLabel=document.createElement("button");cityLabel.type="button";labels.appendChild(cityLabel);
cityLabel.onclick=()=>{
 let s=bridge.state();if(s.modal||!s.city)return;
 let [cx,cz]=districts[district];route=[];setDestination({x:cx,z:cz-31,kind:"city"});
};
const guardianLabels=guardianNames.map((name,i)=>{
 let b=document.createElement("button");b.textContent="◇ "+name;b.onclick=()=>approachGuardian(i);labels.appendChild(b);return b;
});
const landmarkLabels=landmarks.map(l=>{
 let b=document.createElement("button");b.textContent="◇ "+l.name;
 b.onclick=()=>{if(bridge.state().modal)return;route=[];setDestination({x:l.x,z:l.z+4.5,kind:"landmark",landmark:l})};
 labels.appendChild(b);return b;
});
function project(el,x,y,z,enabled) {
 vector.set(x,y,z).project(camera);
 let visible=enabled&&vector.z>-1&&vector.z<1&&Math.abs(vector.x)<.95&&Math.abs(vector.y)<.95;
 el.hidden=!visible;if(!visible)return;
 el.style.left=(vector.x*.5+.5)*canvas.clientWidth+"px";
 el.style.top=(-vector.y*.5+.5)*canvas.clientHeight+"px";
}
function update(dt,t) {
 if(atlas.isOpen()){held.clear();target=null;route=[];if(cinematic)cinematic.render(scene,camera);else renderer.render(scene,camera);return}
 const s=bridge.state();
 if(loadedKey!==s.track+":"+s.current){
  if(s.city||!loadedKey.startsWith(s.track+":"))rebuild(s);
  else {
   let [cx,cz]=locateDistrict(s.current);placeDistrict();
   if(Math.hypot(hx-cx,hz-cz-21)>5){hx=cx;hz=cz+21;camera.position.set(hx,4,hz+8);look.set(hx,1.25,hz)}
   loadedKey=s.track+":"+s.current;route=[];target=null;
  }
 }
 if(photo!==(s.photo||"")){
  scene.remove(hero.root);hero=kit.character(3,s.photo);scene.add(hero.root);photo=s.photo||"";
 }
 let moving=false,dx=0,dz=0;
 walkButton.hidden=!s.portalReady||!s.canWalkNext||s.modal||s.warping;
 if(s.modal||s.warping){held.clear();target=null;route=[]}
 else {
  if(s.portalReady&&s.canWalkNext){
   let [nx,nz]=districts[(district+1)%4];
   if(Math.hypot(hx-nx,hz-(nz+21))<2.2){route=[];target=null;bridge.walkNext();return}
  }
  let forward=(held.has("forward")?1:0)-(held.has("back")?1:0);
  let right=(held.has("right")?1:0)-(held.has("left")?1:0);
  if(forward||right){
   target=null;route=[];dx=right*Math.cos(yaw)-forward*Math.sin(yaw);
   dz=-right*Math.sin(yaw)-forward*Math.cos(yaw);
  }else if(route.length){
   let [rx,rz]=route[0];dx=rx-hx;dz=rz-hz;
   if(Math.hypot(dx,dz)<.6){
    route.shift();dx=dz=0;
    if(!route.length)bridge.walkNext();
   }
  }else if(target){
   let [tx,tz]=target.via?.[0]||[target.x,target.z];
   dx=tx-hx;dz=tz-hz;
   if(Math.hypot(dx,dz)<.55&&target.via?.length){target.via.shift();dx=dz=0}
   else if(Math.hypot(dx,dz)<.55){
    let done=target;target=null;dx=dz=0;
    if(done.kind==="npc")bridge.visit(done.index);
    else if(done.kind==="guardian"){if(!fight?.interact(bridge.state(),hx,hz))bridge.hint("F — nur impulsi. Space — sakrash.");}
    else if(done.kind==="landmark")bridge.inspect(done.landmark.name,done.landmark.note);
    else if(done.kind==="city")bridge.inspect(s.city.building,s.city.city+" · "+s.city.country+". Tarixiy inshootning uslubiy 3D maketi.");
    else bridge.travel();
   }
  }
  let len=Math.hypot(dx,dz);
  if(len>.001){
   let speed=dt*(gliding?8:held.has("run")?8:5.1),step=Math.min(speed,target?len:Infinity);
   let nextX=Math.max(worldBounds.minX,Math.min(worldBounds.maxX,hx+dx/len*step));
   let nextZ=Math.max(worldBounds.minZ,Math.min(worldBounds.maxZ,hz+dz/len*step));
   if(target||route.length){hx=nextX;hz=nextZ}
   else {
    if(!kit.blocked(nextX,hz))hx=nextX;
    if(!kit.blocked(hx,nextZ))hz=nextZ;
   }
   heading=Math.atan2(dx,dz);moving=true;
  }
 }
 if(jumpV||jumpY){jumpV=gliding?Math.max(-1.6,jumpV-4*dt):jumpV-12*dt;jumpY=Math.max(0,jumpY+jumpV*dt);if(!jumpY){jumpV=0;gliding=false}}
 hero.root.position.set(hx,kit.ground(hx,hz)+jumpY,hz);
 const sun=scene.userData.sun;
 sun.position.set(hx+20,36,hz+14);sun.target.position.set(hx,0,hz);
 if(frames%8===0){
  let nearest=0,dist=Infinity;
  districts.forEach(([x,z],i)=>{let d=Math.hypot(x-hx,z-hz);if(d<dist){dist=d;nearest=i}});
  locationTag.textContent=s.city?s.city.city+" · "+(dist<32?districtNames[nearest]:"Hududlar oralig‘i"):(dist<32?districtNames[nearest]:"Hududlar oralig‘i");
 }
 let delta=Math.atan2(Math.sin(heading-hero.root.rotation.y),Math.cos(heading-hero.root.rotation.y));
 hero.root.rotation.y+=delta*Math.min(1,dt*13);hero.animate(t,moving,gliding);
 npcs.forEach((npc,i)=>{
  let [x,z]=positions[i];npc.root.rotation.y=Math.atan2(hx-x,hz-z);
  npc.animate(t+i,false);
 });
 if(fight?.update(dt,t,s,hx,hz,jumpY)){let [x,z]=districts[district];hx=x;hz=z+21;held.clear();target=null;route=[];bridge.hint("Quvvat tiklandi. Qayta urinib ko‘ring.");}
 portal.animate(t,s.portalReady);
 guardians.forEach((g,i)=>g.animate(t+i,s.current<s.done||i<s.study,s.progress===3&&i===s.study));
 scene.userData.animateLife?.(t);
 action.textContent=s.progress>=3&&s.current===s.done?"Raqibga yaqinlashish":"Suhbat";
 let camDist=distance+(gliding?2: moving&&held.has("run")?1.1:0);
 desired.set(hx+Math.sin(yaw)*camDist,kit.ground(hx,hz)+1.2+Math.sin(pitch)*camDist,hz+Math.cos(yaw)*camDist);
 camera.position.lerp(desired,1-Math.exp(-dt*9));
 let fov=gliding?65:moving&&held.has("run")?62:57;camera.fov+=(fov-camera.fov)*(1-Math.exp(-dt*5));camera.updateProjectionMatrix();
 look.lerp(new T.Vector3(hx,kit.ground(hx,hz)+1.65,hz),1-Math.exp(-dt*12));
 camera.lookAt(look);camera.updateMatrixWorld();
 npcs.forEach((npc,i)=>{
  let [x,z]=positions[i],b=labelButtons[i];b.classList.toggle("active",i===s.progress);
  project(b,x,kit.ground(x,z)+2.65,z,Math.hypot(hx-x,hz-z)<31);
 });
 guardians.forEach((g,i)=>{let {x,y,z}=g.root.position;project(guardianLabels[i],x,y+2.8,z,s.current===s.done&&i>=s.study&&Math.hypot(hx-x,hz-z)<22)});
 project(portalLabel,portalPos[0],kit.ground(...portalPos)+3.35,portalPos[1],s.portalReady);
 let [cx,cz]=districts[district];cityLabel.textContent=s.city?"◇ "+s.city.building:"";
 project(cityLabel,cx,kit.ground(cx,cz-36)+8,cz-36,!!s.city&&Math.hypot(hx-cx,hz-(cz-36))<40);
 landmarks.forEach((l,i)=>project(landmarkLabels[i],l.x,kit.ground(l.x,l.z)+4,l.z,!s.city&&Math.hypot(hx-l.x,hz-l.z)<27));
 if(++frames%(quality==="ultra"?1:4)===0)renderer.shadowMap.needsUpdate=true;
 if(frames%8===0)drawCompass();
 renderer.render(scene,camera);
}
function drawCompass(){
 const c=mapCtx,k=176/224,px=x=>12+(x-worldBounds.minX)*k,pz=z=>12+(z-worldBounds.minZ)*k;
 c.clearRect(0,0,200,200);c.fillStyle="#294b42";c.fillRect(0,0,200,200);
 c.save();c.beginPath();c.rect(12,12,176,176);c.clip();
 c.drawImage(atlas.background(),12,12,176,176);
 const line=(points,color,width)=>{c.strokeStyle=color;c.lineWidth=width;c.lineJoin="round";c.beginPath();points.forEach(([x,z],i)=>i?c.lineTo(px(x),pz(z)):c.moveTo(px(x),pz(z)));c.stroke()};
 let river=[];for(let z=worldBounds.minZ;z<=worldBounds.maxZ;z+=4)river.push([54+Math.sin(z*.045)*5,z]);
 line(river,"#397b95",10*k);
 roads.forEach(r=>line(r,"#c8ab78",2.5));
 districts.forEach(([x,z],i)=>{c.fillStyle=i===district?"#e7bf75":"#819c78";c.fillRect(px(x)-4,pz(z)-4,8,8)});
 const diamond=(x,z,color)=>{c.fillStyle=color;c.beginPath();c.moveTo(px(x),pz(z)-4);c.lineTo(px(x)+4,pz(z));c.lineTo(px(x),pz(z)+4);c.lineTo(px(x)-4,pz(z));c.closePath();c.fill()};
 positions.forEach(([x,z],i)=>diamond(x,z,i===bridge.state().progress?"#ffe28c":"#7fe0df"));
 c.strokeStyle="#e6aaff";c.lineWidth=2;c.beginPath();c.arc(px(portalPos[0]),pz(portalPos[1]),4,0,Math.PI*2);c.stroke();
 c.save();c.translate(px(hx),pz(hz));c.rotate(-heading);c.fillStyle="#fff";c.strokeStyle="#122333";c.lineWidth=1.5;c.beginPath();c.moveTo(0,7);c.lineTo(-5,-4);c.lineTo(5,-4);c.closePath();c.fill();c.stroke();c.restore();c.restore();
 c.fillStyle="#fff0c7";c.font="bold 10px sans-serif";c.fillText("N",96,10);
}
function frame(now) {
 let dt=last?Math.min(.05,(now-last)/1000):.016;last=now;
 if(active&&renderer)update(dt,now/1000);
 requestAnimationFrame(frame);
}
const bindings={KeyW:"forward",ArrowUp:"forward",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",ShiftLeft:"run",ShiftRight:"run"};
window.addEventListener("keydown",e=>{
 if(atlas.isOpen())return;
 if(active&&e.code==="KeyM"&&!bridge.state().modal&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)){e.preventDefault();atlas.open();return}
 if(!active||bridge.state().modal||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||e.target.isContentEditable)return;
 if(e.code==="KeyF"){e.preventDefault();if(!e.repeat)fight?.cast(bridge.state(),hx,hz);return}
 if(e.code==="Escape"&&game.classList.contains("immersive-world")){exitImmersive();return}
 if(e.code==="Space"&&e.target.tagName!=="BUTTON"){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)jump();return}
 let key=bindings[e.code];
 if(key){e.preventDefault();e.stopImmediatePropagation();held.add(key);target=null}
 else if(e.code==="KeyE"){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)interact()}
},true);
window.addEventListener("keyup",e=>{if(bindings[e.code])held.delete(bindings[e.code])},true);
window.addEventListener("blur",()=>{held.clear();drag=null});
document.querySelectorAll("[data-move3d]").forEach(b=>{
 const k=b.dataset.move3d;
 b.addEventListener("pointerdown",e=>{e.preventDefault();b.setPointerCapture(e.pointerId);held.add(k);target=null});
 for(let ev of ["pointerup","pointercancel","lostpointercapture"])b.addEventListener(ev,()=>held.delete(k));
});
canvas.addEventListener("pointerdown",e=>{
 if(!active)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener("pointermove",e=>{
 if(!drag||drag.id!==e.pointerId)return;
 yaw-=(e.clientX-drag.x)*.006;pitch=Math.max(.12,Math.min(1.08,pitch+(e.clientY-drag.y)*.005));
 drag.x=e.clientX;drag.y=e.clientY;
});
for(let ev of ["pointerup","pointercancel","lostpointercapture"])canvas.addEventListener(ev,()=>drag=null);
canvas.addEventListener("wheel",e=>{if(active){e.preventDefault();distance=Math.max(4.5,Math.min(13,distance+e.deltaY*.01))}},{passive:false});
action.onclick=interact;
walkButton.onclick=walkToNext;
mode.onclick=()=>setMode(!active);
try {
 renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:"high-performance"});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));
 renderer.outputColorSpace=T.SRGBColorSpace;
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 renderer.shadowMap.autoUpdate=false;
 camera=new T.PerspectiveCamera(57,1,.1,900);
 applyQuality();
 mode.disabled=false;
 let saved="3d";try{saved=localStorage.getItem("ts-world-mode")||"3d"}catch{}
 setMode(saved!=="2d");
 let immersive="on";try{immersive=localStorage.getItem("ts-immersive")||"on"}catch{}
 if(active&&immersive==="on")enterImmersive();
 if(!active){mode.textContent="3D dunyoga o‘tish";hint.textContent="2D xarita va boshqaruv"}
 new ResizeObserver(resize).observe(sceneEl);
 requestAnimationFrame(frame);
}catch(error){
 active=false;world.active=false;sceneEl.classList.remove("world3d-ready");
 canvas.hidden=true;labels.hidden=true;controls.hidden=true;
 mode.textContent="2D rejim";mode.disabled=true;hint.textContent="Bu qurilmada WebGL mavjud emas.";
 console.warn("3D sahna ishga tushmadi",error);
}
