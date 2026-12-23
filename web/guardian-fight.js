// Real-time fantasy encounters. A light pulse reveals each rival's history quiz.
export function createGuardianFight(T,guardians,ground,scene,hudParent,onHint,onQuiz){
 const effects=new T.Group();scene.add(effects);
 const ringGeo=new T.RingGeometry(.94,1,64);
 function ring(color){
  let m=new T.Mesh(ringGeo,new T.MeshBasicMaterial({color,transparent:true,opacity:.75,side:T.DoubleSide,depthWrite:false}));
  m.rotation.x=-Math.PI/2;m.visible=false;effects.add(m);return m;
 }
 const warnings=guardians.map(()=>ring("#ff9b58")),pulse=ring("#83e5ff");
 const hud=document.createElement("div");hud.id="guardianHud";
 hud.innerHTML='<div class="guardian-meter"><span>Sayohatchi quvvati</span><b id="guardianEnergy">100</b></div><div class="guardian-track"><i id="guardianFill"></i></div><div class="guardian-meter"><span>Raqib</span><b id="guardianHealth">—</b></div><div class="guardian-track enemy"><i id="guardianHpFill"></i></div><button id="guardianCast" type="button">✦ Nur impulsi · F</button><small id="guardianStatus" aria-live="polite"></small>';
 hudParent.appendChild(hud);
 const el=id=>hud.querySelector("#"+id);
 let anchors=[],states=[],energy=100,cool=0,hitCool=0,wave=0,waveX=0,waveZ=0,lastHint="";
 const maxHp=[3,4,5];
 function reset(points){
  anchors=points.map(p=>p.slice());
  states=points.map(([x,z],i)=>({x,z,hp:maxHp[i],phase:"idle",timer:0,attackX:x,attackZ:z}));
  energy=100;cool=hitCool=wave=0;warnings.forEach(w=>w.visible=false);pulse.visible=false;
 }
 function message(s){if(s!==lastHint){lastHint=s;el("guardianStatus").textContent=s}}
 function cast(s,hx,hz){
  if(s.modal||s.warping||cool>0)return;
  if(s.current!==s.done||s.progress<3){message("Avval NPC tushuntirishlarini yakunlang.");return}
  let i=s.study,g=states[i];if(!g)return;
  let d=Math.hypot(hx-g.x,hz-g.z);
  if(d>7){message("Raqibga yaqinlashing.");return}
  if(g.hp<=0){onQuiz();return}
  cool=.65;wave=.42;waveX=hx;waveZ=hz;
  g.hp=Math.max(0,g.hp-1);g.phase="rest";g.timer=.9;
  message(g.hp?"Nur impulsi tegdi. Yana F ni bosing.":"Raqib tinchlandi. Tarixiy savolga javob bering.");
  if(!g.hp)onQuiz();
 }
 function interact(s,hx,hz){
  let g=states[s.study];if(!g)return false;
  if(g.hp<=0&&Math.hypot(hx-g.x,hz-g.z)<8){onQuiz();return true}
  return false;
 }
 function update(dt,t,s,hx,hz,jumpY){
  if(!states.length)return false;
  hud.hidden=s.current<s.done;
  if(hud.hidden){warnings.forEach(w=>w.visible=false);pulse.visible=false;return false}
  if(s.modal||s.warping){warnings.forEach(w=>w.visible=false);pulse.visible=false;return false}
  cool=Math.max(0,cool-dt);hitCool=Math.max(0,hitCool-dt);wave=Math.max(0,wave-dt);
  energy=Math.min(100,energy+dt*2);
  let respawn=false;
  states.forEach((g,i)=>{
   let [ax,az]=anchors[i],enabled=s.progress===3&&s.study===i&&g.hp>0;
   let d=Math.hypot(hx-g.x,hz-g.z),tx=ax+Math.sin(t*.75+i)*1.1,tz=az+Math.cos(t*.65+i)*.8;
   if(enabled&&d<11&&d>2.5){tx=hx;tz=hz}
   let dx=tx-g.x,dz=tz-g.z,len=Math.hypot(dx,dz);
   if(g.phase==="idle"&&len>.05){
    let step=Math.min(len,dt*(enabled&&d<11?2.15:.65));
    let nx=g.x+dx/len*step,nz=g.z+dz/len*step;
    if(Math.hypot(nx-ax,nz-az)<8){g.x=nx;g.z=nz}
   }
   guardians[i].root.position.set(g.x,ground(g.x,g.z),g.z);
   if(enabled&&d<5.2&&g.phase==="idle"){g.phase="charge";g.timer=.95;g.attackX=g.x;g.attackZ=g.z}
   if(g.phase!=="idle"){
    g.timer-=dt;
    if(g.timer<=0){
     if(g.phase==="charge"){g.phase="burst";g.timer=.48}
     else if(g.phase==="burst"){g.phase="rest";g.timer=1.35}
     else {g.phase="idle";g.timer=0}
    }
   }
   let w=warnings[i];w.visible=enabled&&(g.phase==="charge"||g.phase==="burst");
   if(w.visible){
    let radius=g.phase==="charge"?4.2:Math.max(.15,4.2*(1-g.timer/.48));
    w.position.set(g.attackX,ground(g.attackX,g.attackZ)+.12,g.attackZ);
    w.scale.setScalar(radius);w.material.opacity=g.phase==="charge"?.42+.25*Math.sin(t*14):.8;
    if(g.phase==="burst"&&hitCool<=0&&jumpY<.65&&Math.hypot(hx-g.attackX,hz-g.attackZ)<radius+.45){
     energy=Math.max(0,energy-14);hitCool=.8;
     if(energy<=0){energy=100;respawn=true;g.hp=maxHp[i];g.phase="idle";g.timer=0}
    }
   }
  });
  pulse.visible=wave>0;
  if(pulse.visible){pulse.position.set(waveX,ground(waveX,waveZ)+.14,waveZ);pulse.scale.setScalar(.4+(1-wave/.42)*7);pulse.material.opacity=wave/.42}
  let g=states[s.study];el("guardianEnergy").textContent=Math.round(energy);
  el("guardianFill").style.width=energy+"%";
  el("guardianHealth").textContent=g?g.hp+" / "+maxHp[s.study]:"—";
  el("guardianHpFill").style.width=g?100*g.hp/maxHp[s.study]+"%":"0%";
  el("guardianCast").disabled=s.progress<3||cool>0;
  if(s.progress<3)message("Avval NPC tushuntirishlarini tinglang.");
  else if(g?.hp===0)message("Savolga javob berish uchun E ni bosing.");
  else if(g?.phase==="charge")message("Qizil doiradan chiqing yoki sakrang!");
  else if(!lastHint||lastHint.includes("Avval NPC"))message("Yaqinlashib F ni bosing. Space bilan sakrang.");
  return respawn;
 }
 return {reset,cast,interact,update,hud,button:el("guardianCast")};
}
