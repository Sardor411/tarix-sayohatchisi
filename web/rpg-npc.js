"use strict";
const npcPositions=[220,335,455];
const npcRoles=["Tarixchi","Arxivchi","Muzeyshunos"];
const npcPics=["historian","archivist","curator"].map(name=>{
 let img=new Image();img.src="npc-"+name+"-v2.png";return img;
});
function npcProgress(){
 if(current<save.done)return 3;
 save.reading=save.reading||{};
 return Math.max(0,Math.min(3,Number(save.reading[current])||0));
}
function quizProgress(){
 if(current<save.done)return 3;
 save.studies=save.studies||{};
 if(save.studies[current]===undefined){
  // Preserve checkpoints from the earlier version of the game.
  let old=save.combat?.[current]?.studied??save.guardianProgress?.[current]??0;
  save.studies[current]=Math.max(0,Math.min(3,Number(old)||0));
 }
 return save.studies[current];
}
function lessonSpeech(entry,index){
 let sentences=entry.note.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map(s=>s.trim()).filter(Boolean)||[entry.note];
 if(index===0)return sentences[0];
 if(index===1)return sentences[1]||sentences[0];
 return sentences.join(" ");
}
function lessonRecap(entry,expanded=false){
 let pages=guidePages(entry,track,current);
 let terms=typeof lessonTermStages==="function"?lessonTermStages(entry,pages):[[],[],[]];
 return '<details class="lesson-recap" '+(expanded?'open':'')+'><summary>Mavzuning barcha izohlari</summary>'+
  pages.map((p,i)=>'<section><b>'+esc(npcRoles[i])+' · '+esc(p.heading)+'</b><p>'+esc(p.text)+
   '</p><button type="button" data-listen-stage="'+i+'">Eshitish</button>'+
   terms[i].map(t=>'<p>'+esc(t.text)+'</p><button type="button" data-listen-term="'+t.id+'" data-audio-stage="'+t.audioStage+'">Eshitish</button>').join("")+
   '</section>').join("")+'</details>';
}
function bindRecapVoice(){
 document.querySelectorAll("[data-listen-stage]").forEach(b=>b.onclick=()=>playNpcVoice(+b.dataset.listenStage));
 document.querySelectorAll("[data-listen-term]").forEach(b=>b.onclick=()=>playNpcVoice(+b.dataset.audioStage,b.dataset.listenTerm));
}
function visitNpc(index=npcProgress()){
 if(modalOpen||warping||index<0||index>2)return;
 if(current>=save.done&&index>npcProgress()){fightHint("Avval oldingi NPC bilan suhbatlashing.");return}
 autoWalk=false;
 let e=track.entries[current],pages=guidePages(e,track,current);
 let terms=typeof lessonTermStages==="function"?lessonTermStages(e,pages)[index]:[];
 let steps=[pages[index],...terms.map(t=>({heading:"Atama va misol",text:t.text,term:t}))];
 let review=current<save.done||index<npcProgress();
 let opened=false;
 function showStep(step){
 let page=steps[step];
 let html='<div class="npc-speaker" id="npcSpeaker"><img src="npc-'+["historian","archivist","curator"][index]+'-v2.png" alt=""><div><small>TUSHUNTIRISH · '+(index+1)+'/3</small><h2>'+esc(npcRoles[index])+'</h2></div></div><h3>'+esc(e.title)+'</h3><div class="npc-speech"><b>'+esc(page.heading)+'</b><p>“'+esc(page.text)+'”</p></div><div class="voice-controls"><button id="voicePlay">Eshitish</button><button id="voiceReplay">Qayta eshitish</button><button id="voiceToggle">Ovozni o‘chirish</button></div><small id="voiceStatus" aria-live="polite"></small>'+guideVisual(e,track,current)+'<div class="actions"><button id="npcNext" class="gold">'+(review?'Yopish':index===2?'Tushuntirishni yakunlash':'Keyingi tushuntirish')+'</button><button id="cancel">Orqaga</button></div>';
 html=html.replace(/<img src="npc-[^"]+" alt="">/,'<span class="anime-portrait anime-portrait-'+index+'" aria-hidden="true"></span>');
 html=html.replace('<div class="actions">',lessonRecap(e)+'<div class="actions">');
 if(steps.length>1)html=html.replace('<div class="npc-speech">','<small>Izoh '+(step+1)+' / '+steps.length+'</small><div class="npc-speech">');
 if(step>0)html=html.replace('<div class="actions">','<div class="actions"><button id="previousStep">Oldingi izoh</button>');
 if(step<steps.length-1)html=html.replace(/(<button id="npcNext" class="gold">).*?(<\/button>)/,'$1Keyingi izoh$2');
 if(!opened){openModal(html);opened=true}else $("modalBody").innerHTML=html;
 page.term?bindNpcVoice(page.term.audioStage,page.term.id):bindNpcVoice(index);
 bindRecapVoice();
 if(step>0)$("previousStep").onclick=()=>showStep(step-1);
 $("npcNext").onclick=()=>step<steps.length-1?showStep(step+1):review?closeModal():completeReading(index);
 $("cancel").onclick=closeModal;
 }
 showStep(0);
}
function completeReading(i){
 if(current!==save.done||i!==npcProgress())return;
 stopNpcVoice();
 save.reading[current]=i+1;persist();
 if(i===2){
  $("modalBody").innerHTML='<small>DARS TUGADI</small><h2>Mavzu tushuntirildi</h2><p>Endi uchta topshiriq orqali bilimlaringizni tekshiring.</p>'+lessonRecap(track.entries[current],true)+'<small id="voiceStatus" aria-live="polite"></small><button id="startQuiz" class="gold">Topshiriqlarni boshlash</button><button id="cancel">Yopish</button>';
  bindRecapVoice();
  $("startQuiz").onclick=()=>{if(window.historyWorld?.active){closeModal();window.historyWorld.approachGuardian()}else{closeModal();approachGuardian2d()}};
  $("cancel").onclick=closeModal;return;
 }
 closeModal();goToNpc();
}
function startQuiz(){
 if(modalOpen||warping||npcProgress()<3||current!==save.done)return;
 openModal("");question(quizProgress());
}
function completeStudy(i){
 if(current!==save.done||npcProgress()<3||i!==quizProgress())return;
 save.studies[current]=i+1;
 if(i===2){finish();return}
 persist();
 $("modalBody").innerHTML='<small>TOPSHIRIQ BAJARILDI</small><h2>Keyingi topshiriq</h2><p>'+(i+1)+' / 3 topshiriq yakunlandi.</p><button id="studyDone" class="gold">Davom etish</button>';
 $("studyDone").textContent="Keyingi raqibga borish";$("studyDone").onclick=()=>{closeModal();if(window.historyWorld?.active)window.historyWorld.approachGuardian();else approachGuardian2d()};
}
function goToNpc(){
 if(modalOpen||warping)return;
 if(npcProgress()>=3){if(current<save.done)requestWarp();else if(window.historyWorld?.active)window.historyWorld.approachGuardian();else approachGuardian2d();return}
 if(window.historyWorld?.active){window.historyWorld.approachNpc(npcProgress());return}
 walkTarget=npcPositions[npcProgress()];autoWalk=true;
}
function fightHint(message){$("taskHint").textContent=message}
function paintNpcSprite(px,base,index,active){
 let img=npcPics[index];
 if(img.complete&&img.naturalWidth){
  let h=62,w=Math.round(h*img.naturalWidth/img.naturalHeight);
  ctx.imageSmoothingEnabled=false;
  ctx.drawImage(img,Math.round(px-w/2),Math.round(base-h),w,h);
  return;
 }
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
  let active=i===progress;
  rect("#243543aa",px-19,G-6,38,3);
  paintNpcSprite(px,G-6,i,active);
  ctx.textAlign="center";
  ctx.textAlign="start";
 });
 document.querySelectorAll("[data-npc]").forEach(label=>{
  let i=+label.dataset.npc,px=npcPositions[i]-cam;
  label.style.visibility=px<0||px>W?"hidden":"visible";
  label.style.left="clamp(var(--npc-half), "+(px/W*100)+"%, calc(100% - var(--npc-half)))";
  label.classList.toggle("active",i===progress);
  label.classList.toggle("complete",i<progress);
 });
}
function selectNpc(i){
 if(modalOpen||warping)return;
 if(i>npcProgress()){fightHint("Avval oldingi NPC bilan suhbatlashing.");return}
 if(Math.abs(x-npcPositions[i])<34)visitNpc(i);
 else{walkTarget=npcPositions[i];autoWalk=true}
}
