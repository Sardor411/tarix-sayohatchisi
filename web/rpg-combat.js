"use strict";
const foePositions=[330,415,475];
const foeMaxHp=[2,2,3];
let fightCity=-1,foeHp=0,energy=100,attackDelay=0,enemyDelay=80,playerShot=null,enemyShot=null;
function combatState(){
 if(current<save.done)return {defeated:3,studied:3};
 save.combat=save.combat||{};
 if(!save.combat[current]){
  let old=Math.max(0,Math.min(3,Number(save.guardianProgress?.[current])||0));
  save.combat[current]={defeated:old,studied:old};
 }
 return save.combat[current];
}
function syncFight(){
 if(fightCity===current)return;
 fightCity=current;foeHp=foeMaxHp[combatState().defeated]||0;
 energy=100;attackDelay=0;enemyDelay=80;playerShot=enemyShot=null;
}
function fightHint(message){$("taskHint").textContent=message}
function attack(){
 if(modalOpen||warping)return;
 syncFight();let s=combatState();
 if(s.studied<s.defeated){fightHint("Avval ochilgan mavzuni o‘rganing va topshiriqni bajaring. E ni bosing.");return}
 if(s.defeated>=3){fightHint("Raqiblar yengilgan. Teleportga o‘ting.");return}
 if(attackDelay>0||playerShot)return;
 let idx=s.defeated,tx=foePositions[idx];
 if(Math.abs(x-tx)>95){fightHint("Faol raqibga yaqinlashing va zarba tugmasini bosing.");return}
 face=tx>=x?1:-1;attackDelay=22;
 playerShot={idx,age:0,duration:12,x1:x,y1:G-19-y,x2:tx,y2:G-23};
}
function combatTick(){
 syncFight();if(attackDelay>0)attackDelay--;
 energy=Math.min(100,energy+.035);
 let s=combatState();
 if(playerShot){
  playerShot.age++;
  if(playerShot.age>=playerShot.duration){
   let idx=playerShot.idx;playerShot=null;
   if(idx===s.defeated&&s.studied===s.defeated&&idx<3){
    foeHp--;
    if(foeHp<=0){
     s.defeated++;attackDelay=0;hitCity=current;hitIndex=idx;hitFrame=frame;
     if(idx===2){defeatCity=current;defeatFrame=frame}
     foeHp=foeMaxHp[s.defeated]||0;enemyShot=null;enemyDelay=80;
     persist();lesson();
    }
   }
  }
 }
 if(s.defeated>=3||s.studied<s.defeated){enemyShot=null;return}
 if(enemyShot){
  enemyShot.age++;
  if(enemyShot.age>=enemyShot.duration){
   if(Math.abs(x-enemyShot.target)<20&&y<16)energy=Math.max(0,energy-12);
   enemyShot=null;
   if(energy<=0){x=65;y=vy=0;standing=true;energy=100;enemyDelay=90;fightHint("Quvvat tiklandi. Raqibga qayta yaqinlashing.")}
  }
 }else if(--enemyDelay<=0){
  let tx=foePositions[s.defeated];
  if(Math.abs(x-tx)<80){enemyShot={age:0,duration:30,x1:tx,y1:G-23,x2:x,y2:G-19-y,target:x};enemyDelay=95}
  else enemyDelay=25;
 }
}
function paintPulse(shot,hostile){
 if(!shot)return;
 let t=Math.min(1,shot.age/shot.duration),xx=shot.x1+(shot.x2-shot.x1)*t-cam,yy=shot.y1+(shot.y2-shot.y1)*t;
 let a=hostile?"#c792ee":"#7ceaf2",b=hostile?"#f6dcff":"#d4ffff";
 for(let i=0;i<5;i++){let z=Math.max(0,t-i*.035);rect(i%2?a:b,shot.x1+(shot.x2-shot.x1)*z-cam-2,shot.y1+(shot.y2-shot.y1)*z-2,4,4)}
 rect(a,xx-4,yy-4,8,8);rect(b,xx-2,yy-2,4,4);
}
function paintFightEffects(){
 paintPulse(playerShot,false);paintPulse(enemyShot,true);
 let s=combatState();
 if(s.defeated<3&&s.studied===s.defeated){
  let px=foePositions[s.defeated]-cam;
  if(px>=0&&px<=W){
   rect("#252b3c",px-15,G-57,30,5);
   rect("#e6ad69",px-14,G-56,28*foeHp/foeMaxHp[s.defeated],3);
   ctx.fillStyle="#fff0c9";ctx.font="bold 7px monospace";ctx.textAlign="center";ctx.fillText("FAOL",px,G-61);ctx.textAlign="start";
  }
 }
 let bar=$("energyFill");if(bar)bar.style.width=energy+"%";
}
function completeStudy(i){
 let s=combatState();
 if(current!==save.done||i!==s.studied||s.defeated<=i)return;
 s.studied++;persist();
 if(s.studied===3){finish();return}
 $("modalBody").innerHTML='<small>TOPSHIRIQ BAJARILDI</small><h2>Keyingi raqib ochildi</h2><p>'+s.studied+' / 3 mavzu bosqichi yakunlandi. Keyingi raqibga yaqinlashing.</p><button id="studyDone" class="gold">O‘yinga qaytish</button>';
 $("studyDone").onclick=()=>{closeModal();fightHint("Keyingi raqibga yaqinlashing va ✦ tugmasini bosing.")};
}
