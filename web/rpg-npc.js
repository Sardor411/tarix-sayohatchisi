"use strict";
const npcPositions=[220,335,455];
const npcRoles=["Tarixchi","Arxivchi","Muzeyshunos"];
function npcProgress(){
 if(current<save.done)return 3;
 save.studies=save.studies||{};
 if(save.studies[current]===undefined){
  // Preserve checkpoints from the earlier version of the game.
  let old=save.combat?.[current]?.studied??save.guardianProgress?.[current]??0;
  save.studies[current]=Math.max(0,Math.min(3,Number(old)||0));
 }
 return save.studies[current];
}
function visitNpc(index=npcProgress()){
 if(modalOpen||warping||index<0||index>2)return;
 if(current>=save.done&&index>npcProgress()){fightHint("Avval oldingi NPC bilan suhbatlashing.");return}
 autoWalk=false;
 let e=track.entries[current];
 let focus=["Asosiy voqeani eslab qoling.",
  e.dates.length?"Sanalar: "+e.dates.join(", "):"Voqealarning sababi va oqibatini ajrating.",
  e.names.length?"Shaxs va joylar: "+e.names.join(", "):"Asosiy tushunchalarni o‘z so‘zingiz bilan izohlang."][index];
 let html='<small>NPC · '+esc(npcRoles[index])+'</small><h2>'+esc(e.title)+'</h2><p>'+esc(e.note||"Darslikdan mavzuning asosiy voqealari va tushunchalarini toping.")+'</p><p>'+esc(focus)+'</p><p>'+sourceLink(current)+'</p><div class="actions"><button id="npcQuiz" class="gold">'+(current<save.done||index<npcProgress()?'Yopish':'Topshiriqqa o‘tish')+'</button><button id="cancel">Orqaga</button></div>';
 openModal(html);
 $("npcQuiz").onclick=()=>current<save.done||index<npcProgress()?closeModal():question(index);
 $("cancel").onclick=closeModal;
}
function completeStudy(i){
 if(current!==save.done||i!==npcProgress())return;
 save.studies[current]=i+1;
 if(i===2){finish();return}
 persist();
 $("modalBody").innerHTML='<small>TOPSHIRIQ BAJARILDI</small><h2>Keyingi NPC bilan suhbatlashing</h2><p>'+(i+1)+' / 3 suhbat yakunlandi.</p><button id="studyDone" class="gold">O‘yinga qaytish</button>';
 $("studyDone").onclick=()=>{closeModal();goToNpc()};
}
function goToNpc(){
 if(modalOpen||warping)return;
 if(npcProgress()>=3){requestWarp();return}
 walkTarget=npcPositions[npcProgress()];autoWalk=true;
}
function fightHint(message){$("taskHint").textContent=message}
function paintNpcs(){
 let progress=npcProgress();
 npcPositions.forEach((pos,i)=>{
  let px=pos-cam;if(px < -30||px > W+30)return;
  let active=i===progress,done=i<progress,bob=active?Math.round(Math.sin(frame*.06)):0;
  npc(px,G-5+bob);
  rect(["#967247","#497d87","#866a94"][i],px-8,G-27+bob,16,5);
  ctx.textAlign="center";ctx.font="bold 7px monospace";
  ctx.fillStyle="#182a38";ctx.fillRect(px-29,G-60,58,13);
  ctx.fillStyle=active?"#ffe09a":done?"#9ce0bf":"#d0d8e1";
  ctx.fillText(npcRoles[i],px,G-51);
  if(active){ctx.fillStyle="#ffe09a";ctx.font="bold 12px monospace";ctx.fillText("!",px,G-65+bob)}
  ctx.textAlign="start";
 });
}
