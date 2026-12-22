"use strict";
let lessonAudio=null,voiceEnabled=true;
try{voiceEnabled=localStorage.getItem("ts-voice-v1")!=="off"}catch{}
function voiceStatus(message,speaking=false){
 let status=$("voiceStatus"),speaker=$("npcSpeaker"),button=$("voicePlay");
 if(status)status.textContent=message;
 if(speaker)speaker.classList.toggle("speaking",speaking);
 if(button)button.textContent=speaking?"Pauza":"Eshitish";
}
function stopNpcVoice(){
 if(lessonAudio){lessonAudio.onended=null;lessonAudio.onerror=null;lessonAudio.onplay=null;lessonAudio.onpause=null;lessonAudio.pause();lessonAudio=null}
 if(window.speechSynthesis)window.speechSynthesis.cancel();
}
function playNpcVoice(stage){
 stopNpcVoice();
 if(!voiceEnabled){voiceStatus("Ovoz o‘chirilgan.");return}
 if(typeof Audio==="undefined")return;
 let audio=new Audio("audio/"+track.id+"/"+current+"-"+stage+".mp3?v=6");
 lessonAudio=audio;
 audio.onplay=()=>{if(lessonAudio===audio)voiceStatus("NPC gapiryapti.",true)};
 audio.onpause=()=>{if(lessonAudio===audio)voiceStatus("Ovoz to‘xtatildi.")};
 audio.onended=()=>{if(lessonAudio===audio)voiceStatus("Ovoz tugadi.")};
 audio.onerror=()=>{if(lessonAudio===audio)voiceStatus("Ovozni yuklab bo‘lmadi. Qayta urinib ko‘ring.")};
 audio.play()?.catch(()=>{if(lessonAudio===audio)voiceStatus("Ovozni eshitish uchun tugmani bosing.")});
}
function bindNpcVoice(stage){
 let play=$("voicePlay"),replay=$("voiceReplay"),toggle=$("voiceToggle");
 function update(){
  toggle.textContent=voiceEnabled?"Ovozni o‘chirish":"Ovozni yoqish";
  play.disabled=!voiceEnabled;replay.disabled=!voiceEnabled;
 }
 play.onclick=()=>{
  if(!voiceEnabled)return;
  if(!lessonAudio){playNpcVoice(stage);return}
  if(lessonAudio.paused){if(lessonAudio.ended)lessonAudio.currentTime=0;lessonAudio.play()?.catch(()=>voiceStatus("Ovozni qayta ishga tushirib bo‘lmadi."))}
  else lessonAudio.pause();
 };
 replay.onclick=()=>playNpcVoice(stage);
 toggle.onclick=()=>{
  voiceEnabled=!voiceEnabled;
  try{localStorage.setItem("ts-voice-v1",voiceEnabled?"on":"off")}catch{}
  update();if(voiceEnabled)playNpcVoice(stage);else{stopNpcVoice();voiceStatus("Ovoz o‘chirilgan.")}
 };
 update();playNpcVoice(stage);
}
