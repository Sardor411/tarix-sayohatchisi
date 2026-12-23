"use strict";
function cityModel(i){return historyCityFor(track,i)}
let geoView="region";
function geoMapMarkup(current,done){
 let selected=cityModel(current),project=m=>[450+m.lon*2.5,225-m.lat*2.5];
 let [x,y]=project(selected),w=geoView==="world"?900:190,h=w/2;
 let left=Math.max(0,Math.min(900-w,x-w/2)),top=Math.max(0,Math.min(450-h,y-h/2));
 let seen=new Set(),markers=[];
 track.entries.forEach((e,i)=>{
  let m=cityModel(i);if(seen.has(m.id))return;seen.add(m.id);
  let [a,b]=project(m);if(a<left||a>left+w||b<top||b>top+h||m.id===selected.id)return;
  markers.push('<circle cx="'+a+'" cy="'+b+'" r="'+w/360+'" fill="'+(i<done?'#ffe19a':'#8fb6bd')+'" stroke="#263d4a" stroke-width="'+w/900+'"><title>'+esc(m.city)+'</title></circle>');
 });
 return '<div class="geo-map"><div class="geo-tools"><b>'+esc(selected.city)+' · '+esc(selected.country)+'</b>'+
  '<button data-map-view="region" aria-pressed="'+(geoView==="region")+'">Mintaqa</button>'+
  '<button data-map-view="world" aria-pressed="'+(geoView==="world")+'">Dunyo</button></div>'+
  '<svg role="img" aria-label="Haqiqiy geografik joylashuv xaritasi" viewBox="'+[left,top,w,h].join(" ")+'">'+
  '<image href="world-map.svg" width="900" height="450"/>'+markers.join("")+
  '<circle cx="'+x+'" cy="'+y+'" r="'+w/85+'" fill="#ffd276" opacity=".35"/>'+
  '<circle cx="'+x+'" cy="'+y+'" r="'+w/155+'" fill="#ffcf64" stroke="#342b1e" stroke-width="'+w/450+'"><title>'+esc(selected.city)+'</title></circle>'+
  '</svg><small>'+Math.abs(selected.lat).toFixed(2)+'° '+(selected.lat>=0?'sh.k.':'j.k.')+' · '+Math.abs(selected.lon).toFixed(2)+'° '+(selected.lon>=0?'sh.u.':'g.u.')+
  ' · Sariq nuqta — joriy manzil</small></div>';
}
function modelArt(el,model){
 let c=el.getContext("2d");c.imageSmoothingEnabled=false;
 let w=el.width,h=el.height,scale=Math.min(w/120,h/72);
 c.fillStyle="#263b50";c.fillRect(0,0,w,h);
 c.save();c.translate((w-120*scale)/2,(h-72*scale)/2);c.scale(scale,scale);
 const r=(color,x,y,a,b)=>{c.fillStyle=color;c.fillRect(x,y,a,b)};
 r("#526e64",8,58,104,5);r("#977d58",15,55,90,5);r("#d0ae77",18,52,84,4);
 let wall="#c2a375",light="#ebcf96",dark="#79634e",blue="#478c9c";
 switch(model.shape){
 case "silk":
  r(wall,22,32,76,20);r(light,20,30,80,3);
  for(let x of [24,83]){
   r(wall,x,21,12,31);r(blue,x-1,19,14,4);
   r(blue,x+2,15,8,5);r(light,x+5,12,2,4);
  }
  r(blue,48,23,24,29);r(light,47,22,26,3);
  r(dark,54,34,12,18);r(light,52,32,16,3);break;
 case "pagoda":
  for(let j=0;j<4;j++){
   let w=64-j*13,y=45-j*9;
   r(wall,60-w/2,y,w,9);r("#a4573e",57-w/2,y-3,w+6,4);
   r(dark,60-w/2,y-5,w,2);
  }break;
 case "modern":
  r(wall,30,17,60,35);r(light,28,15,64,3);
  for(let y=21;y<48;y+=7)for(let x=35;x<86;x+=9)r(blue,x,y,6,4);
  break;
 case "europe":
  r(wall,24,29,72,23);r(dark,21,26,78,4);r("#80564a",29,20,62,7);
  for(let x=30;x<92;x+=10){r(dark,x,33,5,8);r(light,x-1,32,7,2)}
  r(dark,55,41,10,11);break;
 case "cube":
  r("#37343d",39,22,42,30);r("#d8b25f",39,27,42,4);break;
 case "pyramid":
  for(let j=0;j<38;j++){let a=Math.floor(j*.79);r(j%4===0?light:wall,25+Math.floor((38-j)*.79),15+j,70-2*Math.floor((38-j)*.79),1)}break;
 case "dome":
  r(wall,29,32,62,20);r(dark,26,30,68,3);
  for(let j=0;j<14;j++){let a=Math.round(Math.sqrt(Math.max(0,1-(j/14)**2))*18);r(blue,60-a,30-j,a*2,2)}
  r(light,58,12,4,5);r(dark,55,39,10,13);break;
 case "gate":
  r(wall,24,24,72,28);r(blue,22,21,76,5);r(light,26,18,68,4);
  r(dark,49,33,22,19);r("#263b50",53,37,14,15);
  for(let x of [29,37,78,86]){r(blue,x,28,4,6);r(light,x,39,4,8)}break;
 case "tower":
  r(wall,32,35,56,17);r(wall,53,14,14,38);r(dark,51,12,18,4);r(light,56,7,8,5);
  for(let j=0;j<4;j++)r(dark,58,19+j*6,4,4);break;
 case "fort":
  r(wall,23,29,74,23);r(dark,22,27,76,4);
  for(let x=24;x<96;x+=9)r(wall,x,22,5,6);
  r(dark,51,38,18,14);r(light,48,35,24,4);break;
 case "arena":
  r(wall,22,29,76,23);r(light,26,25,68,5);
  for(let j=0;j<2;j++)for(let x=28;x<94;x+=9)r(dark,x,32+j*9,5,6);break;
 case "temple":
  for(let j=0;j<10;j++)r(light,58-j*3,17+j,4+j*6,2);
  r(dark,26,28,68,4);for(let x=30;x<=84;x+=13){r(wall,x,32,6,18);r(light,x-1,31,8,3)}break;
 default:
  r(wall,29,28,62,24);r(dark,25,26,70,4);
  for(let j=0;j<8;j++)r(j%2?wall:light,30+j,25-j,60-2*j,2);
  for(let x=36;x<=78;x+=14)r(dark,x,35,7,12);
 }
 c.restore();
}
