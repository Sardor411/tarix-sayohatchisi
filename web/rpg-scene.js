"use strict";
const scenePics={};
for(const [key,file] of Object.entries({silk:"city-silkroad.png",nile:"city-nile.png",classic:"city-classical.png",hero:"explorer.png"})){let im=new Image();im.src=file;scenePics[key]=im}
const portalX=565;
function paintScene(){
 let key=current===1?"nile":current===2||current===3?"classic":"silk";
 let im=scenePics[key],tile=480,offset=Math.floor(cam)%960;
 if(im.complete&&im.naturalWidth){
  for(let n=0;n<3;n++){let left=n*tile-offset;ctx.save();if(n%2===1){ctx.translate(left+tile,0);ctx.scale(-1,1);ctx.drawImage(im,0,0,tile,H)}else ctx.drawImage(im,left,0,tile,H);ctx.restore()}
  // A repeat begins mirrored at each tile edge.
 }else{rect("#64a5bf",0,0,W,H);rect("#69894e",0,G-5,W,9);rect("#66503d",0,G+4,W,H-G)}
}
function paintPortal(px,active){if(px < -30 || px > W+30)return;
 let t=frame*.06,cy=G-28;
 ctx.save();ctx.translate(Math.round(px),0);
 rect("#333c46",-20,G-3,40,5);rect("#ad8d58",-18,G-6,36,3);
 // Pixel-stepped arch with a luminous animated interior.
 for(let yy=-25;yy<=25;yy++)for(let xx=-17;xx<=17;xx++){
  let d=(xx/16)**2+(yy/26)**2;
  if(d>1||yy>23)continue;
  let col;
  if(d>.83)col=(xx+yy)%3===0?"#e4c17d":"#9a7951";
  else if(d>.65)col=(xx-yy)%4===0?"#536476":"#354352";
  else if(active){let v=Math.sin(Math.sqrt(xx*xx+yy*yy)*.9-t*2+Math.atan2(yy,xx)*3);col=v>.65?"#b2ffff":v>0?"#46c8e6":v>-.6?"#247fb9":"#314d96"}
  else col=(xx+yy)%5===0?"#596475":"#303847";
  rect(col,xx,cy+yy,1,1);
 }
 if(active){for(let i=0;i<12;i++){let a=t*.6+i*2.4,xx=Math.sin(a)*(16+i%4),yy=cy+Math.cos(a*1.3)*25;rect(i%2?"#aafcff":"#61cbff",xx,yy,2,2)}}
 ctx.fillStyle=active?"#b8ffff":"#e7c88d";ctx.font="bold 7px monospace";ctx.textAlign="center";ctx.fillText(active?"TELEPORT":"YOPIQ",0,G-59);ctx.textAlign="start";ctx.restore();
}
function paintQuest(px){if(px < -40 || px > W+40)return;
 let bob=Math.round(Math.sin(frame*.075)*2);
 rect("#513c32",px-3,G-25,6,25);rect("#c89954",px-12,G-33,24,11);rect("#725435",px-9,G-30,18,5);
 rect("#ffe4a1",px-4,G-46+bob,8,8);rect("#fff7d6",px-2,G-47+bob,4,11);
 npc(px+20,G-5);
}
function paintExplorer(px,py,dir,moving){
 let im=scenePics.hero;ctx.save();ctx.translate(Math.round(px),Math.round(py));ctx.scale(dir,1);
 if(im.complete&&im.naturalWidth){
  let bob=moving?Math.round(Math.abs(Math.sin(frame*.25))*2):0;
  rect("#343f3980",-11,-1,22,2);
  if(moving){let step=Math.round(Math.sin(frame*.25)*2);ctx.drawImage(im,0,0,40,48,-13,-43-bob,26,32);ctx.drawImage(im,0,48,20,16,-13-step,-11-bob,13,11);ctx.drawImage(im,20,48,20,16,step,-11-bob,13,11)}else ctx.drawImage(im,-13,-43,26,43);
  if(photoImg){ctx.save();ctx.beginPath();ctx.rect(0,-37-bob,5,6);ctx.clip();ctx.drawImage(photoImg,-2,-39-bob,9,10);ctx.restore()}
 }else hero(0,0,1,moving);
 ctx.restore();
}

const ledges=[{x:156,w:43,h:29},{x:402,w:48,h:33},{x:690,w:55,h:30}];
function paintLedges(){
 for(let p of ledges){let a=p.x-cam,b=G-4-p.h;if(a+p.w<0||a>W)continue;
 rect("#443a36",a+3,b+3,p.w-6,9);rect("#665348",a+6,b+12,p.w-12,4);
 rect("#9c7550",a,b,p.w,7);rect("#d4a86e",a,b,p.w,2);
 for(let j=0;j<p.w;j+=8){rect("#604938",a+j,b+3,1,4);rect("#7d6248",a+j+3,b+9,5,2)}
 rect("#568147",a-1,b-3,p.w+2,4);rect("#a4bc66",a,b-4,p.w,2);
 for(let j=4;j<p.w;j+=13){rect("#54834b",a+j,b+1,2,5);rect("#709d50",a+j+1,b+4,2,3)}
 }
}

const guardianX=355;
const guardianNames=[
 "Xotira soyasi","Qum qo‘riqchisi","Afina sharpasi","Rim soyasi",
 "Ipak yo‘li soyasi","Buxoro qo‘riqchisi","Samarqand afsuni","Yulduz sharpasi",
 "Tutun soyasi","Toshkent qo‘riqchisi","Siyoh sharpasi","Versal soyasi",
 "Tinchlik soyasi","Mustaqillik sharpasi"
];
let defeatCity=-1,defeatFrame=-1000;
function paintGuardian(px){
 if(px < -40 || px > W+40)return;
 let cleared=current<save.done,age=frame-defeatFrame;
 if(cleared&&(defeatCity!==current||age>75))return;
 let steps=guardianSteps(),phase=frame*.055,bob=Math.round(Math.sin(phase)*2);
 let colors=[["#59466d","#9477ad","#d3aaf1"],["#785539","#b88b51","#ffe09a"],["#345671","#548cab","#9feaf0"],["#4d5960","#809597","#cfefdb"]][current%4];
 ctx.save();ctx.translate(Math.round(px),0);
 rect("#30323880",-16,G-5,32,4);
 if(cleared){
  for(let i=0;i<34;i++){let q=seed(i+current*39),r=seed(i+80);let dx=(q-.5)*30+(q-.5)*age*.7,dy=G-12-r*36-age*(.18+r*.25);rect(i%2?colors[2]:"#b3fbff",dx,dy,2,2)}
  ctx.restore();return
 }
 ctx.translate(0,bob);
 rect("#323449",-11,G-14,22,5);rect(colors[0],-13,G-32,26,19);
 rect(colors[1],-11,G-33,22,17);rect(colors[0],-15,G-29,4,12);rect(colors[0],11,G-29,4,12);
 rect("#36384d",-10,G-43,20,13);rect(colors[1],-8,G-44,16,13);
 rect(colors[0],-12,G-47,5,8);rect(colors[0],7,G-47,5,8);
 rect(colors[2],-9,G-45,4,3);rect(colors[2],5,G-45,4,3);
 rect("#252b3c",-7,G-38,5,3);rect("#252b3c",2,G-38,5,3);
 rect("#b3fbff",-6,G-38,3,2);rect("#b3fbff",3,G-38,3,2);
 rect(colors[0],-5,G-27,10,10);rect(colors[2],-3,G-25,6,6);rect("#f4e9bb",-1,G-24,2,2);
 ctx.restore();
 rect("#202738",px-17,G-58,34,5);
 for(let i=0;i<3;i++)rect(i<3-steps?colors[2]:"#455363",px-15+i*10,G-57,8,3);
 ctx.fillStyle="#fff0c9";ctx.font="bold 7px monospace";ctx.textAlign="center";ctx.fillText("QO‘RIQCHI",px,G-62);ctx.textAlign="start";
}

const wispPositions=[330,415];
let hitCity=-1,hitIndex=-1,hitFrame=-1000;
function paintWisps(){
 let steps=guardianSteps();
 wispPositions.forEach((wx,i)=>{
  let px=wx-cam;if(px < -15 || px > W+15)return;
  let gone=steps>i,age=frame-hitFrame;
  let fading=gone&&hitCity===current&&hitIndex===i&&age<45;
  if(gone&&!fading)return;
  let yy=G-17+Math.round(Math.sin(frame*.07+i*2)*3);
  if(fading){
   for(let k=0;k<10;k++){let a=k*2.4;rect(k%2?"#b3fbff":"#e6caff",px+Math.cos(a)*age*.4,yy+Math.sin(a)*age*.4-age*.2,2,2)}
   return
  }
  rect("#30384b80",px-8,G-4,16,2);
  rect("#4c416d",px-8,yy-7,16,10);rect("#7964a0",px-6,yy-10,12,15);
  rect("#a78ac9",px-4,yy-11,8,3);rect("#c3a8ee",px-6,yy-5,3,7);
  rect("#242b42",px-4,yy-4,8,3);rect("#b3fbff",px-3,yy-4,2,2);rect("#b3fbff",px+2,yy-4,2,2);
  rect("#7964a0",px-4,yy+4,3,3);rect("#7964a0",px+2,yy+3,2,3);
 });
}
function nearWisp(pos){return wispPositions.some((wx,i)=>guardianSteps()<=i&&Math.abs(pos-wx)<22)}
