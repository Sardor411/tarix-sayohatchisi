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
function paintNpcSprite(px,base,index,active){
 let palettes=[
  {coat:"#397c91",light:"#72c4cf",shade:"#23465c",hair:"#62402d",hat:"#d5a64d"},
  {coat:"#7356a1",light:"#ae91df",shade:"#413464",hair:"#3a3034",hat:"#c7ad79"},
  {coat:"#a54e3d",light:"#e68b5d",shade:"#66352e",hair:"#70432a",hat:"#e4b75e"}
 ];
 let a=palettes[index],outline="#202738",skin="#e6ad7c",shine="#ffe0ac";
 ctx.save();ctx.translate(Math.round(px)-20,Math.round(base)-58);ctx.scale(2,2);
 const p=(c,x,y,w,h)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
 // Boots, trousers and coat use a two-screen-pixel grid.
 p(outline,5,21,5,7);p(outline,11,21,5,7);
 p("#4b4c62",6,21,3,5);p("#4b4c62",12,21,3,5);
 p(outline,4,26,6,3);p(outline,11,26,7,3);
 p("#76553f",5,26,4,2);p("#76553f",12,26,5,2);
 p(outline,4,12,13,11);p(outline,2,14,4,8);p(outline,16,14,3,8);
 p(a.shade,5,13,11,9);p(a.coat,6,13,9,8);
 p(a.light,6,14,2,6);p(a.light,13,14,2,6);
 p("#e2b657",9,14,3,7);p("#e2b657",5,21,11,2);
 p(skin,3,20,2,3);p(skin,17,20,2,3);
 p(outline,5,3,12,10);p(outline,4,5,2,6);
 p(a.hair,5,4,11,7);p(skin,7,6,9,6);p(shine,8,6,6,2);
 p(a.hair,5,6,3,5);p(a.hair,7,4,7,3);
 p(outline,10,8,2,2);p(outline,14,8,2,2);
 p("#a56549",11,11,3,1);
 p(outline,5,1,11,4);p(a.hat,6,1,9,3);p(outline,3,4,15,2);
 p(a.hat,4,4,13,1);p("#f6d98c",7,1,5,1);
 // A book or scroll distinguishes each scholar.
 p(outline,0,16,5,8);p(index===1?"#e6c78c":"#9a5639",1,17,3,6);
 p("#f5d99c",2,18,2,4);
 if(active){p("#f6d98c",10,15,1,2)}
 ctx.restore();
}
function paintNpcs(){
 let progress=npcProgress();
 npcPositions.forEach((pos,i)=>{
  let px=pos-cam;if(px < -45||px > W+45)return;
  let active=i===progress,done=i<progress,bob=active?Math.round(Math.sin(frame*.06)):0;
  rect("#243543aa",px-19,G-6,38,3);
  paintNpcSprite(px,G-6+bob,i,active);
  let labelX=Math.max(43,Math.min(W-43,px));
  ctx.textAlign="center";ctx.font="bold 11px monospace";
  rect("#101b29",labelX-42,G-84,84,19);
  rect(active?"#ffce65":done?"#71d8a3":"#8399ad",labelX-41,G-83,82,2);
  ctx.fillStyle="#ffffff";ctx.fillText(npcRoles[i],labelX,G-70);
  if(active){
   rect("#172332",px-5,G-98+bob,10,12);
   rect("#ffe17c",px-2,G-96+bob,4,6);rect("#ffe17c",px-2,G-88+bob,4,2);
  }
  ctx.textAlign="start";
 });
}
