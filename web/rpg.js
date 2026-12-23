"use strict";
let chosenTrack="";try{chosenTrack=localStorage.getItem("ts-track-v2")||""}catch{}
const track=CURRICULUM.find(t=>t.id===chosenTrack)||CURRICULUM[0];
const topics=track.entries.map((e,i)=>[track.grade,e.title,"Manzil "+(i+1),e.note||"", "", "", "", "", ""]);
const saveKey="ts-rpg-v2:"+track.id;
const $=id=>document.getElementById(id);
const defaults={done:0,score:0,clan:"",name:"Sayohatchi",photo:"",guardianProgress:{}};
let save;try{save={...defaults,...JSON.parse(localStorage.getItem(saveKey)||"{}")}}catch{save={...defaults}}
save.done=Math.max(0,Math.min(topics.length,Number(save.done)||0));
function persist(){try{localStorage.setItem(saveKey,JSON.stringify(save))}catch{}refresh()}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let current=Math.min(save.done,topics.length-1),x=65,y=0,vy=0,face=1,cam=0,keys={},modalOpen=false,frame=0,standing=true;
const canvas=$("world"),ctx=canvas.getContext("2d");ctx.imageSmoothingEnabled=false;
const W=480,H=240,G=185,station=300,worldWidth=900;
function refresh(){
 let t=topics[current],s=npcProgress(),ready=current<save.done&&current<topics.length-1;
 $("score").textContent=save.score;$("chapter").textContent=t[0]+"-SINF · "+track.subject.toUpperCase()+" · "+planLabel(current)+" · "+cityModel(current).city;
 $("mission").textContent=t[1];$("level").textContent="Daraja "+(1+save.done);$("warpBtn").disabled=!ready;
 $("npcBtn").disabled=s>=3&&current<save.done;
 $("npcBtn").textContent=s>=3&&current===save.done?"Topshiriqlar":"Keyingi NPC";
 $("taskHint").textContent=ready?"Missiya yakunlandi. Teleport orqali keyingi shaharga o‘ting.":
 current<save.done?"Shahar yakunlangan.":
 s>=3?"Raqibga yaqinlashing va tarixiy savolga javob bering.":"Tushuntirish "+(s+1)+"/3 · "+npcRoles[s]+" bilan suhbatlashing.";
}
function rect(c,a,b,w,h){ctx.fillStyle=c;ctx.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h))}
function seed(n){let a=Math.sin(n*127.1+311.7)*43758.5453;return a-Math.floor(a)}
function mountain(base,col,step,offset){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,base);for(let i=-1;i<Math.ceil(W/step)+2;i++){let n=i+Math.floor(cam*offset/step);let xx=i*step-(cam*offset%step);ctx.lineTo(xx,base-18-seed(n+30)*44)}ctx.lineTo(W,base);ctx.fill()}
function tree(tx,ty,n){rect("#694b38",tx-3,ty-26,6,27);rect("#8d6342",tx-1,ty-23,2,22);for(let j=0;j<24;j++){let a=seed(n*30+j)*32-16,b=seed(n*40+j+9)*24;rect(j%3===0?"#689854":j%3===1?"#386849":"#477d4d",tx+a,ty-43+b,8,7)}}
function building(bx,by,n){let wall=["#bd9261","#bba27c","#a7a08a"][n%3];rect("#655749",bx-4,by-4,65,5);rect(wall,bx,by-51,57,47);rect("#7d634e",bx,by-51,57,4);rect("#77614c",bx-5,by-55,67,5);rect("#d4ac72",bx-2,by-59,61,4);rect("#b58a5d",bx+3,by-63,51,4);for(let k=0;k<7;k++){rect("#806a55",bx+k*8,by-46,1,4);rect("#967855",bx+k*8+3,by-34,4,1)}rect("#534b42",bx+23,by-25,12,21);rect("#e0b880",bx+20,by-28,18,3);for(let k of [8,42]){rect("#665744",bx+k,by-42,7,12);rect("#f1c57e",bx+k+2,by-40,3,7)}}
function hero(px,py,dir,walk){ctx.save();ctx.translate(Math.round(px),Math.round(py));ctx.scale(dir,1);let leg=walk?Math.sin(frame*.23)*3:0;rect("#443c44",-5,-8,4,8+leg);rect("#443c44",2,-8,4,8-leg);rect("#262a32",-7,-2+leg,6,3);rect("#262a32",2,-2-leg,7,3);rect("#a54d35",-7,-23,14,15);rect("#e0a64d",-6,-11,13,3);rect("#485d77",-9,-21,4,12);rect("#e9b486",5,-21,4,10);rect("#e9b486",-5,-34,12,12);rect("#593f31",-7,-36,13,6);rect("#593f31",-7,-30,4,6);rect("#27323a",4,-29,2,2);rect("#e0a64d",-7,-37,14,3);if(photoImg){ctx.imageSmoothingEnabled=false;ctx.drawImage(photoImg,-4,-31,10,10)}ctx.restore()}
function draw(){
 if(window.historyWorld?.active){requestAnimationFrame(draw);return}
 frame++;
 if(!modalOpen&&!warping){
  let d=(keys.right?1:0)-(keys.left?1:0);
  if(d)autoWalk=false;
  if(!d&&autoWalk){
   if(Math.abs(x-walkTarget)<24){autoWalk=false;if(walkTarget===portalX)travelTo(current+1);else if(walkTarget===rivalMarkerX(quizProgress()))startQuiz();else visitNpc(npcPositions.indexOf(walkTarget))}
   else d=x<walkTarget?1:-1;
  }
  if(d){face=d;x=Math.max(12,Math.min(worldWidth-12,x+d*1.8))}
  let oldY=y;vy-=.34;y=Math.max(0,y+vy);standing=false;for(let p of ledges){if(vy<=0&&oldY>=p.h&&y<=p.h&&x>=p.x-4&&x<=p.x+p.w+4){y=p.h;vy=0;standing=true;break}}if(y===0){vy=0;standing=true}
 }
 cam=Math.max(0,Math.min(worldWidth-W,x-W*.38));
 ctx.imageSmoothingEnabled=false;paintScene();paintLedges();
  paintNpcs();paintGuardians2d();paintPortal(portalX-cam,current<save.done&&current<topics.length-1);
 paintExplorer(x-cam,G-4-y,face,!!(keys.left||keys.right||autoWalk));
 requestAnimationFrame(draw)
}
function jump(){if(!modalOpen&&!warping&&standing){vy=5.5;standing=false}}
function setKey(k,on){if(k==="jump"){if(on)jump();return}keys[k]=on}
document.querySelectorAll("[data-key]").forEach(b=>{let k=b.dataset.key;b.addEventListener("pointerdown",e=>{e.preventDefault();b.setPointerCapture(e.pointerId);setKey(k,true)});for(let ev of ["pointerup","pointercancel","lostpointercapture"])b.addEventListener(ev,()=>setKey(k,false))});
document.addEventListener("keydown",e=>{if(modalOpen||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;let k={ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right",ArrowUp:"jump",w:"jump"," ":"jump"}[e.key];if(k){e.preventDefault();if(!e.repeat||k!=="jump")setKey(k,true)}if(e.key.toLowerCase()==="e"&&!e.repeat)interact()});
document.addEventListener("keyup",e=>{let k={ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right"}[e.key];if(k)setKey(k,false)});window.addEventListener("blur",()=>keys={});
function openModal(html){keys={};modalOpen=true;$("modalBody").innerHTML=html;$("modal").showModal()}
function closeModal(){stopNpcVoice();modalOpen=false;keys={};if($("modal").open)$("modal").close()}
$("modal").addEventListener("close",()=>{stopNpcVoice();modalOpen=false;keys={}});
function interact(){
 if(window.historyWorld?.active){window.historyWorld.interact();return}
 if(modalOpen||warping)return;
 if(Math.abs(x-portalX)<48&&current<save.done){requestWarp();return}
 let nearby=npcPositions.findIndex(p=>Math.abs(x-p)<34);
 if(nearby>=0){visitNpc(nearby);return}
 if(npcProgress()<3){goToNpc();return}
 if(current===save.done){if(Math.abs(x-rivalMarkerX(quizProgress()))<34)startQuiz();else approachGuardian2d();return}
 fightHint("Keyingi shaharga teleport orqali o‘ting.");
}
$("interact").addEventListener("click",interact);
function planLabel(i){
 let e=track.entries[i],ls=e.lessons;return (e.period?e.period+" · ":"")+(ls.length===1?ls[0]:ls[0]+"–"+ls[ls.length-1])+"-dars";
}
let quizVocabulary=null;
function makeQuestion(i){
   let e=track.entries[current],speech=guidePages(e,track,current)[i].text;
 const words=s=>[...s.matchAll(/[\p{L}\p{N}]+(?:[‘’ʻ'][\p{L}\p{N}]+)*/gu)];
 const lower=s=>s.toLocaleLowerCase("uz");
 const stop=new Set(["uchun","bilan","hamda","orqali","uning","edi","bo‘lib","kabi","esa","yoki","qadar","keyin","davrida","haqida","asosiy","muhim"]);
 let eligible=words(speech).filter(m=>(m[0].length>=5||/^\d{3,}$/.test(m[0]))&&!stop.has(lower(m[0])));
 if(!eligible.length)eligible=words(speech);
 let picked=eligible[(current+i*2)%eligible.length],answer=picked[0];
 let prompt="NPC aytgan gapdagi bo‘sh joyni to‘ldiring. "+speech.slice(0,picked.index)+"_____"+speech.slice(picked.index+answer.length);
 let own=new Set(words(e.note).map(m=>lower(m[0])));
   own.add(lower(answer));
 if(!quizVocabulary)quizVocabulary=[...new Set(track.entries.flatMap(v=>words(v.note).map(m=>m[0])).concat(["1206","1492","1789","1914","1991","manbalar","xaritalar","shaharlar","davlatlar"]))];
   let seen=new Set();
   let pool=quizVocabulary.filter(v=>{
    let key=lower(v);
    if(v.length<4||own.has(key)||seen.has(key)||/^\d+$/.test(v)!==/^\d+$/.test(answer))return false;
    seen.add(key);return true;
   });
 pool.sort((a,b)=>Math.abs(a.length-answer.length)-Math.abs(b.length-answer.length));
 let wrong=pool.slice((current+i)%Math.min(12,pool.length),(current+i)%Math.min(12,pool.length)+2);
 if(wrong.length<2)wrong=[...wrong,...pool.filter(v=>!wrong.includes(v))].slice(0,2);
 let choices=[answer,...wrong];
 // Stable rotation varies the correct position across topics and stages.
 let shift=(current+i)%choices.length;choices=choices.slice(shift).concat(choices.slice(0,shift));
 return {prompt,choices,correct:choices.indexOf(answer)};
}
function question(i){
 let q=makeQuestion(i);
 $("modalBody").innerHTML='<small>TOPSHIRIQ '+(i+1)+' / 3</small><h2>'+esc(q.prompt)+'</h2><div class="answers">'+q.choices.map((v,j)=>'<button data-answer="'+j+'">'+esc(v)+'</button>').join("")+'</div><p class="feedback" id="feedback"></p><button id="cancel">Yopish</button>';
 $("cancel").onclick=closeModal;document.querySelectorAll("[data-answer]").forEach(b=>b.onclick=()=>{
  if(+b.dataset.answer===q.correct)completeStudy(i);else $("feedback").textContent="Javobni qayta tekshiring va yana urinib ko‘ring.";
 });
}
function finish(){
 let fresh=current===save.done;if(fresh){save.done++;save.score+=30;persist()}
 let hasNext=current<topics.length-1,m=cityModel(current);
 $("modalBody").innerHTML='<small>MISSIYA YAKUNLANDI</small><h2>'+esc(m.city)+' ochildi!</h2><canvas id="rewardModel" width="240" height="144"></canvas><p>'+esc(m.building)+' · Maket kolleksiyaga qo‘shildi.</p><p>Daraja '+(1+save.done)+' · +30 ball</p><div class="actions"><button id="next" class="gold">'+(hasNext?'Teleportga borish':'Kolleksiyani ochish')+'</button><button id="cancel">Yopish</button></div>';
 modelArt($("rewardModel"),m);
 if(hasNext&&window.historyWorld?.active&&cityModel(current).id===cityModel(current+1).id){
  let walk=document.createElement("button");walk.textContent="Keyingi hududga yurish";
  $("next").before(walk);walk.onclick=()=>{closeModal();window.historyWorld.walkNext()};
 }
 $("cancel").onclick=closeModal;$("next").onclick=()=>{closeModal();if(hasNext)requestWarp();else panel("cities")};
}
function requestWarp(){if(modalOpen||warping||current>=save.done||current>=topics.length-1)return;if(window.historyWorld?.active){window.historyWorld.approachPortal();return}walkTarget=portalX;autoWalk=true}
function travelTo(idx){
 if(warping||idx<0||idx>=topics.length||idx>save.done)return;
 warping=true;autoWalk=false;keys={};$("warp").classList.add("on");
 setTimeout(()=>{current=idx;x=65;y=vy=0;standing=true;face=1;refresh();panel("map");setTimeout(()=>{$("warp").classList.remove("on");warping=false},350)},400)
}

let photoImg=null,autoWalk=false,walkTarget=station,warping=false;
function loadPhoto(){photoImg=null;if(save.photo){let im=new Image();im.onload=()=>photoImg=im;im.src=save.photo}}
loadPhoto();
function island(c,x,y,w,h,n){c.fillStyle="#514f4b";for(let j=0;j<h;j++){let a=Math.sin(j/h*Math.PI)*w*.19;c.fillRect(Math.round(x+a),y+j,Math.round(w-2*a),1)}c.fillStyle="#72964f";for(let j=0;j<9;j++){let a=Math.abs(4-j)*w*.035;c.fillRect(Math.round(x+a),y-8+j,Math.round(w-2*a),1)}for(let k=0;k<5;k++){let xx=x+w*(.13+k*.16),yy=y-7-seed(n+k)*7;c.fillStyle="#446c43";c.fillRect(xx,yy-4,5,6)}c.fillStyle="#c8a570";c.fillRect(x+w*.42,y-21,12,14);c.fillStyle="#816547";c.fillRect(x+w*.40,y-23,16,3)}
function art(el,idx,map=false){let c=el.getContext("2d");c.imageSmoothingEnabled=false;let w=el.width,h=el.height;let pic=scenePics[sceneForTopic(idx)];if(!map&&pic.complete&&pic.naturalWidth){c.drawImage(pic,0,0,w,h);return}c.fillStyle="#315f72";c.fillRect(0,0,w,h);for(let i=0;i<75;i++){c.fillStyle=i%2?"#447b86":"#558991";c.fillRect(Math.round(seed(i+idx)*w),Math.round(seed(i+88)*h),5,1)}if(map){for(let j=0;j<7;j++){island(c,8+j*(w-22)/7,30+(j%2)*20,(w-30)/7*.9,13,j)}}else island(c,12,h*.56,w-24,h*.34,idx)}
function panel(name){document.querySelectorAll("[data-panel]").forEach(b=>b.classList.toggle("active",b.dataset.panel===name));let p=$("panel");
if(name==="map"){
 p.innerHTML='<h2>'+track.grade+'-sinf · '+esc(track.subject)+'</h2><p class="hint">Yillik ish rejasi tartibi · '+save.done+' / '+topics.length+' mavzu</p>'+geoMapMarkup(current,save.done)+'<div class="cards">'+track.entries.map((e,i)=>'<article class="card '+(i>save.done?'locked':'')+'"><small>'+esc(planLabel(i))+'</small><h3>'+esc(e.title)+'</h3><p>📍 '+esc(cityModel(i).city)+' · '+esc(cityModel(i).country)+'</p><p>'+(i<save.done?'✓ Yakunlangan':i===save.done?'Joriy mavzu':'🔒 Qulflangan')+'</p><button data-go="'+i+'" '+(i>save.done?'disabled':'')+'>Tanlash</button></article>').join("")+'</div>';
 p.querySelectorAll("[data-map-view]").forEach(b=>b.onclick=()=>{geoView=b.dataset.mapView;panel("map")});
}
if(name==="cities"){
 p.innerHTML='<h2>Binolar maketlari kolleksiyasi</h2><p class="hint">'+save.done+' / '+topics.length+' maket yig‘ildi</p><div class="cards">'+topics.map((t,i)=>{
  if(i>=save.done)return '<article class="card locked"><p>🔒</p><h3>Manzil '+(i+1)+'</h3><p>Missiyani yakunlang</p></article>';
  let m=cityModel(i);return '<article class="card"><canvas class="city-art" width="120" height="72" data-model="'+i+'"></canvas><h3>'+esc(m.city)+'</h3><p>'+esc(m.building)+'</p><small>'+esc(t[1])+'</small><button data-detail="'+i+'">Maketni ko‘rish</button></article>';
 }).join("")+'</div>';
 p.querySelectorAll("[data-model]").forEach(c=>modelArt(c,cityModel(+c.dataset.model)));
 p.querySelectorAll("[data-detail]").forEach(b=>b.onclick=()=>{let i=+b.dataset.detail,m=cityModel(i);
  openModal('<small>MAKETLAR KOLLEKSIYASI</small><h2>'+esc(m.building)+'</h2><canvas id="detailModel" width="240" height="144"></canvas><p>'+esc(m.city)+' · '+esc(track.entries[i].title)+'</p><p class="hint">Maket uslubiy tasvirlangan.</p><button id="cancel">Yopish</button>');
  modelArt($("detailModel"),m);$("cancel").onclick=closeModal;
 });
}
if(name==="hero"){p.innerHTML='<h2>Qahramon</h2><div class="actions">'+(save.photo?'<img id="portrait" src="'+save.photo+'" alt="Avatar">':'<span>🧑‍🎓</span>')+'<div><b>'+esc(save.name)+'</b><p>Daraja '+(1+Math.floor(save.score/60))+' · '+save.score+' ball</p></div></div><div class="actions"><button id="photoBtn">Foto orqali avatar</button><button id="removePhoto">Avatarni o‘chirish</button><input id="photoFile" type="file" accept="image/*" hidden></div><h3>Yig‘ilgan yodgorliklar</h3><div class="cards">'+topics.slice(0,save.done).map(t=>'<div class="card">📜 '+esc(t[2])+'</div>').join("")+'</div><p class="hint">Foto faqat shu qurilmada saqlanadi.</p>';
$("photoBtn").onclick=()=>$("photoFile").click();$("removePhoto").onclick=()=>{save.photo="";loadPhoto();persist();panel("hero")};$("photoFile").onchange=e=>{let f=e.target.files[0];if(!f)return;let url=URL.createObjectURL(f),im=new Image();im.onload=()=>{let c=document.createElement("canvas");c.width=c.height=96;let s=Math.min(im.width,im.height);c.getContext("2d").drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,96,96);save.photo=c.toDataURL("image/jpeg",.75);URL.revokeObjectURL(url);loadPhoto();persist();panel("hero")};im.onerror=()=>URL.revokeObjectURL(url);im.src=url}}
if(name==="clan"){p.innerHTML='<h2>Sinf klani</h2><p>Mahalliy namuna · reyting topshiriq ballari asosida.</p><div class="actions"><input id="clanName" maxlength="32" placeholder="Klan nomi" value="'+esc(save.clan)+'"><input id="studentName" maxlength="24" value="'+esc(save.name)+'" aria-label="O‘quvchi ismi"><button id="saveClan">Saqlash</button></div><h3 id="rankTitle"></h3><div id="ranking"></div><p class="hint">Boshqa qurilmalardagi o‘quvchilarni ko‘rish uchun umumiy server kerak.</p>';
$("rankTitle").textContent=save.clan||"Klan reytingi";let ranks=[{n:save.name,s:save.score,me:true},{n:"Namuna A",s:60},{n:"Namuna B",s:30}].sort((a,b)=>b.s-a.s);$("ranking").innerHTML=ranks.map((r,i)=>'<p>'+ (i+1)+'. '+esc(r.n)+' · '+r.s+' ball'+(r.me?' · siz':'')+'</p>').join("");$("saveClan").onclick=()=>{save.clan=$("clanName").value.trim();save.name=$("studentName").value.trim()||"Sayohatchi";persist();panel("clan")}}
p.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{travelTo(+b.dataset.go);document.querySelector(".game").scrollIntoView({behavior:"smooth",block:"start"})});
}
document.querySelectorAll("[data-panel]").forEach(b=>b.onclick=()=>panel(b.dataset.panel));
$("warpBtn").onclick=requestWarp;
function npc(px,py){ctx.save();ctx.translate(Math.round(px),py);rect("#433b39",-5,-8,4,8);rect("#433b39",2,-8,4,8);rect("#426278",-7,-22,14,15);rect("#e2ad83",-5,-32,11,10);rect("#ded4ac",-7,-35,15,5);rect("#e0ac66",-7,-23,14,2);ctx.restore()}

refresh();panel("map");requestAnimationFrame(draw);

function landmarks(){
for(let k=0;k<4;k++){let a=35+k*237-cam*.8;if(a<-50||a>W+50)continue;
rect("#756c59",a,G-42,6,42);rect("#756c59",a+26,G-42,6,42);
rect("#94856c",a-2,G-46,36,8);rect("#b09a75",a+2,G-50,28,5);
rect("#c2aa80",a+5,G-42,4,5);rect("#c2aa80",a+23,G-42,4,5);
for(let j=0;j<5;j++){rect("#615b50",a,G-34+j*7,5,1);rect("#615b50",a+27,G-34+j*7,5,1)}
}
for(let k=0;k<11;k++){let xx=80+k*89-cam;if(xx<-10||xx>W+10)continue;
rect("#695342",xx,G-22,2,21);rect("#a6583f",xx+2,G-22,9,6);rect("#e4b46b",xx+2,G-17,7,2)}
}

canvas.addEventListener("pointerup",e=>{
 if(modalOpen||warping)return;
 let r=canvas.getBoundingClientRect(),px=(e.clientX-r.left)*W/r.width+cam,py=(e.clientY-r.top)*H/r.height;
 let n=npcPositions.findIndex(p=>Math.abs(px-p)<26);
 if(py>G-100&&py<G+5&&n>=0){
  selectNpc(n);
  return;
 }
 if(py>G-65&&Math.abs(px-portalX)<26){if(current<save.done&&current<topics.length-1)requestWarp();else fightHint("Teleport uchun NPC topshiriqlarini yakunlang.");return}
});
if(window.Telegram?.WebApp){window.Telegram.WebApp.ready();window.Telegram.WebApp.expand()}

window.historyWorldBridge={
 state:()=>({current,done:save.done,progress:npcProgress(),modal:modalOpen,warping,
  portalReady:current<save.done&&current<topics.length-1,
  title:track.entries[current].title,subject:track.subject,photo:save.photo,track:track.id,
  city:cityModel(current),study:quizProgress(),canWalkNext:current<track.entries.length-1&&cityModel(current).id===cityModel(current+1).id}),
 visit:i=>visitNpc(i),quiz:()=>startQuiz(),hint:s=>fightHint(s),
 inspect:(name,note)=>{
  if(modalOpen||warping)return;
  openModal('<small>OCHIQ OLAM · USLUBIY MANZIL</small><h2>'+esc(name)+'</h2><p>'+esc(note)+'</p><button id="closeExplore">Yopish</button>');
  $("closeExplore").onclick=closeModal;
 },
 walkNext:()=>{
  if(modalOpen||warping||current>=save.done||current>=topics.length-1)return;
  if(cityModel(current).id!==cityModel(current+1).id)return;
  current++;refresh();panel("map");
 },
 travel:()=>{if(!modalOpen&&current<save.done)travelTo(current+1)},
 reset2d:()=>{x=65;y=vy=0;cam=0;autoWalk=false;keys={}}
};

$("npcBtn").onclick=goToNpc;
document.querySelectorAll("[data-npc]").forEach(b=>b.onclick=()=>selectNpc(+b.dataset.npc));

function sceneForTopic(i){
 let title=topics[i][1].toLowerCase();
 if(/misr|nil vodiysi|fir’avn/.test(title))return "nile";
 if(track.grade===6||track.subject==="Jahon tarixi"&&track.grade<=8)return "classic";
 return "silk";
}
function selectTrack(id){try{localStorage.setItem("ts-track-v2",id)}catch{}location.reload()}
function setupTracks(){
 let grades=[5,6,7,8,9,10,11];
 $("gradeSelect").innerHTML=grades.map(g=>'<option value="'+g+'" '+(g===track.grade?'selected':'')+'>'+g+'-sinf</option>').join("");
 $("subjectSelect").innerHTML=CURRICULUM.filter(t=>t.grade===track.grade).map(t=>'<option value="'+t.id+'" '+(t.id===track.id?'selected':'')+'>'+esc(t.subject)+'</option>').join("");
 $("gradeSelect").onchange=()=>{let t=CURRICULUM.find(t=>t.grade===+$("gradeSelect").value);if(t)selectTrack(t.id)};
 $("subjectSelect").onchange=()=>selectTrack($("subjectSelect").value);
}
setupTracks();

function rivalMarkerX(i){return [535,610,685][i]??-999}
function approachGuardian2d(){if(quizProgress()<3){walkTarget=rivalMarkerX(quizProgress());autoWalk=true}}
function paintGuardians2d(){
 if(current<save.done)return;
 for(let i=quizProgress();i<3;i++){
  let px=rivalMarkerX(i)-cam;if(px<-24||px>W+24)continue;
  let py=G-16+Math.sin(frame*.05+i)*3;
  ctx.save();ctx.translate(px,py);ctx.fillStyle=["#65cde0","#bd97eb","#efb96b"][i];
  ctx.beginPath();ctx.moveTo(0,-24);ctx.lineTo(15,-8);ctx.lineTo(0,5);ctx.lineTo(-15,-8);ctx.closePath();ctx.fill();
  ctx.strokeStyle="#42546b";ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle="#f5e4b5";ctx.fillRect(-7,-12,14,5);ctx.fillStyle="#314158";ctx.fillRect(-2,-13,4,7);
  for(let j=0;j<4;j++){let a=frame*.025+j*Math.PI/2;ctx.fillStyle="#dfbd78";ctx.fillRect(Math.cos(a)*19-2,-8+Math.sin(a)*8,4,4)}
  ctx.restore();
 }
}
