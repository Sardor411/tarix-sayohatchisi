"use strict";
const topics=[
[5,"Tarixiy manbalar","Manbalar shahri","Tarix o‘tmishni yozma, moddiy va og‘zaki manbalar orqali o‘rganadi.","Tanga qaysi manba turiga kiradi?","Moddiy","Og‘zaki","Yozma","Arxiv hujjati yozma manbadir."],
[5,"Qadimgi Misr","Nil bo‘yi","Misr sivilizatsiyasi Nil daryosi vodiysida rivojlangan. Daryo dehqonchilik uchun suv va unumdor loy keltirgan.","Misr qaysi daryo bo‘yida rivojlangan?","Nil","Dajla","Frot","Misrda Nil suvi dehqonchilikda ishlatilgan."],
[6,"Qadimgi Yunoniston","Afina","Qadimgi Yunonistonda polislar shahar-davlatlar bo‘lgan. Afina demokratiyaning qadimgi shakllaridan biri bilan tanilgan.","Afina nima edi?","Polis","Piramida","Imperiya poytaxti","Polis shahar-davlat bo‘lishi mumkin."],
[6,"Qadimgi Rim","Rim","Rim dastlab respublika, keyinchalik imperiya sifatida rivojlangan. Rimliklar yo‘llar va suv inshootlari qurgan.","Rimda suv olib keluvchi inshoot nima?","Akveduk","Zikkurat","Maqbara","Rimda akveduklar suv tashish uchun xizmat qilgan."],
[7,"Ilk o‘rta asrlar","Ipak yo‘li","Buyuk Ipak yo‘li bo‘ylab savdo bilan birga bilim, madaniyat va g‘oyalar ham tarqalgan.","Ipak yo‘li nima uchun muhim edi?","Savdo va madaniy almashinuv","Faqat dengiz sayohati","Faqat sport","Ipak yo‘li orqali g‘oyalar ham tarqalgan."],
[7,"Somoniylar davlati","Buxoro","Somoniylar davrida Buxoro yirik siyosiy va madaniy markaz bo‘lgan. Ilm-fan va hunarmandchilik rivojlangan.","Somoniylar davrining muhim markazi qaysi?","Buxoro","Afina","Rim","Buxoro Somoniylar davrida muhim markaz bo‘lgan."],
[8,"Amir Temur davlati","Samarqand","Amir Temur 1370-yilda hokimiyatga kelgan. Samarqand uning davlati poytaxtiga aylangan.","Amir Temur davlati poytaxti qaysi?","Samarqand","Xiva","Toshkent","Samarqand Amir Temur davrida poytaxt bo‘lgan."],
[8,"Temuriylar ilm-fani","Ulug‘bek rasadxonasi","Mirzo Ulug‘bek Samarqandda rasadxona bunyod ettirgan. U astronomik kuzatishlar olib borgan.","Ulug‘bek qaysi fanni rivojlantirgan?","Astronomiya","Geologiya","Tibbiyot","Ulug‘bek osmon jismlarini kuzatgan."],
[9,"Sanoat inqilobi","Manchester","XVIII asrda Britaniyada boshlangan sanoat inqilobi ishlab chiqarishning mexanizatsiyalashuvini tezlashtirgan.","Sanoat inqilobi qayerda boshlangan?","Britaniya","Misr","Yaponiya","Sanoat inqilobi dastlab Britaniyada boshlangan."],
[9,"XIX asr Turkistoni","Toshkent","1865-yilda Toshkent Rossiya imperiyasi tomonidan egallangan. Keyinchalik u Turkiston general-gubernatorligi markazi bo‘lgan.","Toshkent qachon egallangan?","1865","1750","1918","1865-yilda Toshkent egallangan."],
[10,"Jadidchilik","Yangi maktab","Jadidlar yangi usul maktablari, matbuot va ma’rifat orqali jamiyatni rivojlantirishga intilgan.","Jadidlar qaysi sohani rivojlantirgan?","Ta’lim va matbuot","Faqat konchilik","Faqat dengizchilik","Jadidlar yangi usul maktablarini ochgan."],
[10,"Birinchi jahon urushi","Versal","Birinchi jahon urushi 1914–1918-yillarda bo‘lib o‘tgan. 1919-yilda Versal shartnomasi imzolangan.","Urush qaysi yillarda bo‘lgan?","1914–1918","1939–1945","1812–1815","Versal shartnomasi 1919-yilda imzolangan."],
[11,"Ikkinchi jahon urushi","Tinchlik maydoni","Ikkinchi jahon urushi 1939–1945-yillarda davom etgan. Urush millionlab insonlar hayotiga ta’sir ko‘rsatgan.","Ikkinchi jahon urushi qachon tugagan?","1945","1918","1960","Ikkinchi jahon urushi 1945-yilda tugagan."],
[11,"O‘zbekiston mustaqilligi","Mustaqillik maydoni","O‘zbekiston davlat mustaqilligi 1991-yil 31-avgustda e’lon qilingan. 1-sentabr Mustaqillik kuni sifatida nishonlanadi.","Mustaqillik qachon e’lon qilingan?","31-avgust 1991","1-yanvar 1990","9-may 1945","1-sentabr Mustaqillik kuni hisoblanadi."]
];
const $=id=>document.getElementById(id);
const defaults={done:0,score:0,clan:"",name:"Sayohatchi",photo:"",guardianProgress:{},guardianProgress:{}};
let save;try{save={...defaults,...JSON.parse(localStorage.getItem("ts-rpg-v1")||"{}")}}catch{save={...defaults}}
save.done=Math.max(0,Math.min(topics.length,Number(save.done)||0));
function persist(){try{localStorage.setItem("ts-rpg-v1",JSON.stringify(save))}catch{}refresh()}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let current=Math.min(save.done,topics.length-1),x=65,y=0,vy=0,face=1,cam=0,keys={},modalOpen=false,frame=0,standing=true;
const canvas=$("world"),ctx=canvas.getContext("2d");ctx.imageSmoothingEnabled=false;
const W=480,H=240,G=185,station=300,worldWidth=900;
function refresh(){
 let t=topics[current],s=combatState(),ready=current<save.done&&current<topics.length-1;
 $("score").textContent=save.score;$("chapter").textContent=t[0]+"-SINF · MAVZU "+(current+1);
 $("mission").textContent=t[1];$("level").textContent="Daraja "+(1+Math.floor(save.score/60));$("warpBtn").disabled=!ready;
 $("taskHint").textContent=ready?"Darvoza ochildi. Keyingi manzil · "+topics[current+1][2]:
 current<save.done?"Shahar yakunlangan.":
 s.studied<s.defeated?"Mavzu ochildi. E ni bosib o‘qing va topshiriqni bajaring.":
 "Faol raqib: "+(s.defeated+1)+"/3 · yaqinlashing va ✦ ni bosing.";
}
function rect(c,a,b,w,h){ctx.fillStyle=c;ctx.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h))}
function seed(n){let a=Math.sin(n*127.1+311.7)*43758.5453;return a-Math.floor(a)}
function mountain(base,col,step,offset){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,base);for(let i=-1;i<Math.ceil(W/step)+2;i++){let n=i+Math.floor(cam*offset/step);let xx=i*step-(cam*offset%step);ctx.lineTo(xx,base-18-seed(n+30)*44)}ctx.lineTo(W,base);ctx.fill()}
function tree(tx,ty,n){rect("#694b38",tx-3,ty-26,6,27);rect("#8d6342",tx-1,ty-23,2,22);for(let j=0;j<24;j++){let a=seed(n*30+j)*32-16,b=seed(n*40+j+9)*24;rect(j%3===0?"#689854":j%3===1?"#386849":"#477d4d",tx+a,ty-43+b,8,7)}}
function building(bx,by,n){let wall=["#bd9261","#bba27c","#a7a08a"][n%3];rect("#655749",bx-4,by-4,65,5);rect(wall,bx,by-51,57,47);rect("#7d634e",bx,by-51,57,4);rect("#77614c",bx-5,by-55,67,5);rect("#d4ac72",bx-2,by-59,61,4);rect("#b58a5d",bx+3,by-63,51,4);for(let k=0;k<7;k++){rect("#806a55",bx+k*8,by-46,1,4);rect("#967855",bx+k*8+3,by-34,4,1)}rect("#534b42",bx+23,by-25,12,21);rect("#e0b880",bx+20,by-28,18,3);for(let k of [8,42]){rect("#665744",bx+k,by-42,7,12);rect("#f1c57e",bx+k+2,by-40,3,7)}}
function hero(px,py,dir,walk){ctx.save();ctx.translate(Math.round(px),Math.round(py));ctx.scale(dir,1);let leg=walk?Math.sin(frame*.23)*3:0;rect("#443c44",-5,-8,4,8+leg);rect("#443c44",2,-8,4,8-leg);rect("#262a32",-7,-2+leg,6,3);rect("#262a32",2,-2-leg,7,3);rect("#a54d35",-7,-23,14,15);rect("#e0a64d",-6,-11,13,3);rect("#485d77",-9,-21,4,12);rect("#e9b486",5,-21,4,10);rect("#e9b486",-5,-34,12,12);rect("#593f31",-7,-36,13,6);rect("#593f31",-7,-30,4,6);rect("#27323a",4,-29,2,2);rect("#e0a64d",-7,-37,14,3);if(photoImg){ctx.imageSmoothingEnabled=false;ctx.drawImage(photoImg,-4,-31,10,10)}ctx.restore()}
function draw(){
 frame++;
 if(!modalOpen&&!warping){
  let d=(keys.right?1:0)-(keys.left?1:0);
  if(d)autoWalk=false;
  if(!d&&autoWalk){
   if(Math.abs(x-walkTarget)<32){autoWalk=false;if(walkTarget===portalX)travelTo(current+1);else lesson()}
   else d=x<walkTarget?1:-1;
  }
  if(d){face=d;x=Math.max(12,Math.min(worldWidth-12,x+d*1.8))}
  let oldY=y;vy-=.34;y=Math.max(0,y+vy);standing=false;for(let p of ledges){if(vy<=0&&oldY>=p.h&&y<=p.h&&x>=p.x-4&&x<=p.x+p.w+4){y=p.h;vy=0;standing=true;break}}if(y===0){vy=0;standing=true}
 }
 cam=Math.max(0,Math.min(worldWidth-W,x-W*.38));
 if(!modalOpen&&!warping)combatTick();
 ctx.imageSmoothingEnabled=false;paintScene();paintLedges();
 paintQuest(station-cam);paintWisps();paintGuardian(guardianX-cam);paintPortal(portalX-cam,current<save.done&&current<topics.length-1);
 paintExplorer(x-cam,G-4-y,face,!!(keys.left||keys.right||autoWalk));paintFightEffects();
 requestAnimationFrame(draw)
}
function jump(){if(!modalOpen&&!warping&&standing){vy=5.5;standing=false}}
function setKey(k,on){if(k==="jump"){if(on)jump();return}keys[k]=on}
document.querySelectorAll("[data-key]").forEach(b=>{let k=b.dataset.key;b.addEventListener("pointerdown",e=>{e.preventDefault();b.setPointerCapture(e.pointerId);setKey(k,true)});for(let ev of ["pointerup","pointercancel","lostpointercapture"])b.addEventListener(ev,()=>setKey(k,false))});
document.addEventListener("keydown",e=>{if(modalOpen||/INPUT|TEXTAREA/.test(e.target.tagName))return;let k={ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right",ArrowUp:"jump",w:"jump"," ":"jump"}[e.key];if(k){e.preventDefault();if(!e.repeat||k!=="jump")setKey(k,true)}if(e.key.toLowerCase()==="e")interact();if(e.key.toLowerCase()==="f"&&!e.repeat)attack()});
document.addEventListener("keyup",e=>{let k={ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right"}[e.key];if(k)setKey(k,false)});window.addEventListener("blur",()=>keys={});
function openModal(html){keys={};modalOpen=true;$("modalBody").innerHTML=html;$("modal").showModal()}
function closeModal(){modalOpen=false;keys={};if($("modal").open)$("modal").close()}
$("modal").addEventListener("close",()=>{modalOpen=false;keys={}});
function interact(){
 if(modalOpen||warping)return;
 let s=combatState();
 if(s.studied<s.defeated){lesson();return}
 if(Math.abs(x-portalX)<48&&current<save.done){requestWarp();return}
 if(current<save.done){lesson();return}
 fightHint("Avval faol raqibni ✦ tugmasi yoki F bilan yenging.");
}
$("interact").addEventListener("click",interact);
function lesson(){autoWalk=false;lessonPage(0)}
function lessonPage(page){
 let t=topics[current],s=combatState(),stage=Math.min(2,s.studied);
 let text=stage===0?(page===0?t[3]:t[8]):stage===1?(page===0?t[8]:t[4]+" — "+t[5]):(page===0?t[3]:t[2]+" · "+t[8]);
 let html='<small>'+t[0]+'-SINF · MAVZU '+(current+1)+' · '+(current<save.done?'TAKRORLASH':'RAQIB YENGILDI')+'</small><h2>'+t[1]+'</h2><canvas id="lessonArt" width="240" height="72"></canvas><p>'+esc(text)+'</p><div class="actions"><button class="gold" id="lessonNext">'+(page===0?'Davom etish':current<save.done?'Yopish':'Topshiriqqa o‘tish')+'</button><button id="cancel">Yopish</button></div>';
 if(modalOpen)$("modalBody").innerHTML=html;else openModal(html);
 art($("lessonArt"),current);$("lessonNext").onclick=()=>page===0?lessonPage(1):current<save.done?closeModal():question(stage);
 $("cancel").onclick=closeModal;
}
function question(i){let t=topics[current];if(i===3){finish();return}

let prompt,answers,correct;
if(i===0){prompt=t[4];answers=[t[6],t[7],t[5]];correct=2}
else if(i===1){let truth=current%2===0;prompt="Rost yoki yolg‘on? «"+t[4]+"» — "+(truth?t[5]:t[6])+".";answers=["Rost","Yolg‘on"];correct=truth?0:1}
else{prompt="«"+t[1]+"» mavzusiga mos manzilni toping.";answers=[topics[(current+1)%topics.length][2],t[2],topics[(current+2)%topics.length][2]];correct=1}
$( "modalBody").innerHTML='<small>TOPSHIRIQ '+(i+1)+' / 3 · '+esc(i<2?'Ruh '+(i+1):guardianNames[current])+'</small><h2>'+prompt+'</h2><div class="answers">'+answers.map((a,j)=>'<button data-answer="'+j+'">'+esc(a)+'</button>').join("")+'</div><p class="feedback" id="feedback"></p><button id="cancel">Yopish</button>';
$("cancel").onclick=closeModal;document.querySelectorAll("[data-answer]").forEach(b=>b.onclick=()=>{if(+b.dataset.answer===correct){completeStudy(i)}else $("feedback").textContent="Javobni qayta tekshiring va yana urinib ko‘ring."})}
function finish(){
 let fresh=current===save.done;if(fresh){save.done++;save.score+=30;persist()}
 let hasNext=current<topics.length-1;
 $("modalBody").innerHTML='<small>QO‘RIQCHI YENGILDI</small><h2>🏛 '+topics[current][2]+' ochildi!</h2><p>'+(fresh?'+30 ball. Shahar kolleksiyangizga qo‘shildi.':'Mavzu takrorlandi.')+'</p><div class="actions"><button id="next" class="gold">'+(hasNext?'Teleportga borish':'Yakunlash')+'</button><button id="cancel">Yopish</button></div>';
 $("cancel").onclick=closeModal;$("next").onclick=()=>{closeModal();if(hasNext)requestWarp();else panel("cities")};
}
function requestWarp(){if(modalOpen||warping||current>=save.done||current>=topics.length-1)return;walkTarget=portalX;autoWalk=true}
function travelTo(idx){
 if(warping||idx<0||idx>=topics.length||idx>save.done)return;
 warping=true;autoWalk=false;keys={};$("warp").classList.add("on");
 setTimeout(()=>{current=idx;fightCity=-1;x=65;y=vy=0;standing=true;face=1;refresh();panel("map");setTimeout(()=>{$("warp").classList.remove("on");warping=false},350)},400)
}

let photoImg=null,autoWalk=false,walkTarget=station,warping=false;
function loadPhoto(){photoImg=null;if(save.photo){let im=new Image();im.onload=()=>photoImg=im;im.src=save.photo}}
loadPhoto();
function island(c,x,y,w,h,n){c.fillStyle="#514f4b";for(let j=0;j<h;j++){let a=Math.sin(j/h*Math.PI)*w*.19;c.fillRect(Math.round(x+a),y+j,Math.round(w-2*a),1)}c.fillStyle="#72964f";for(let j=0;j<9;j++){let a=Math.abs(4-j)*w*.035;c.fillRect(Math.round(x+a),y-8+j,Math.round(w-2*a),1)}for(let k=0;k<5;k++){let xx=x+w*(.13+k*.16),yy=y-7-seed(n+k)*7;c.fillStyle="#446c43";c.fillRect(xx,yy-4,5,6)}c.fillStyle="#c8a570";c.fillRect(x+w*.42,y-21,12,14);c.fillStyle="#816547";c.fillRect(x+w*.40,y-23,16,3)}
function art(el,idx,map=false){let c=el.getContext("2d");c.imageSmoothingEnabled=false;let w=el.width,h=el.height;let pic=scenePics[idx===1?"nile":idx===2||idx===3?"classic":"silk"];if(!map&&pic.complete&&pic.naturalWidth){c.drawImage(pic,0,0,w,h);return}c.fillStyle="#315f72";c.fillRect(0,0,w,h);for(let i=0;i<75;i++){c.fillStyle=i%2?"#447b86":"#558991";c.fillRect(Math.round(seed(i+idx)*w),Math.round(seed(i+88)*h),5,1)}if(map){for(let j=0;j<7;j++){island(c,8+j*(w-22)/7,30+(j%2)*20,(w-30)/7*.9,13,j)}}else island(c,12,h*.56,w-24,h*.34,idx)}
function panel(name){document.querySelectorAll("[data-panel]").forEach(b=>b.classList.toggle("active",b.dataset.panel===name));let p=$("panel");
if(name==="map"){p.innerHTML='<h2>Xronologik xarita</h2><p class="hint">5–11-sinflar bo‘ylab ketma-ket sayohat.</p><canvas id="mapArt" width="420" height="75"></canvas><div class="cards">'+[5,6,7,8,9,10,11].map(g=>{let idx=topics.findIndex(t=>t[0]===g),open=idx<=save.done;return '<article class="card '+(open?'':'locked')+'"><h3>'+g+'-sinf</h3><p>'+(open?'Hudud ochiq':'🔒 Qulflangan')+'</p><button data-go="'+idx+'" '+(open?'':'disabled')+'>Hududga o‘tish</button></article>'}).join("")+'</div><h3>Hudud mavzulari</h3><div class="cards">'+topics.map((t,i)=>t[0]===topics[current][0]?'<article class="card"><h3>'+esc(t[1])+'</h3><p>'+(i<save.done?'✓ O‘zlashtirilgan':i===save.done?'Joriy mavzu':'🔒')+'</p><button data-go="'+i+'" '+(i>save.done?'disabled':'')+'>Tanlash</button></article>':'').join("")+'</div>';art($("mapArt"),0,true)}
if(name==="cities"){p.innerHTML='<h2>Shaharlar kolleksiyasi</h2><div class="cards">'+topics.map((t,i)=>'<article class="card '+(i<save.done?'':'locked')+'">'+(i<save.done?'<canvas class="city-art" width="120" height="60" data-city="'+i+'"></canvas>':'<p>🔒</p>')+'<h3>'+esc(t[2])+'</h3><p>'+(i<save.done?'Ochildi':'Mavzuni yakunlang')+'</p></article>').join("")+'</div>';p.querySelectorAll("[data-city]").forEach(c=>art(c,+c.dataset.city))}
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
 if(py>G-60&&foePositions.some(p=>Math.abs(px-p)<22)&&current>=save.done){attack();return}
 if(py>G-65&&Math.abs(px-portalX)<26){if(current<save.done&&current<topics.length-1)requestWarp();else fightHint("Teleport uchun barcha raqiblarni yengib, topshiriqlarni bajaring.");return}
 if(py>G-55&&Math.abs(px-station)<34)interact();
});
if(window.Telegram?.WebApp){window.Telegram.WebApp.ready();window.Telegram.WebApp.expand()}

function guardianSteps(){return combatState().studied}
$("attack").onclick=attack;
