"use strict";
// Landmark choices are based on explicit place names in lesson titles.
const landmarksCatalog=[
 [/misr|nil vodiysi|piramida/i,"Giza","Xufu piramidasi","pyramid"],
 [/bobil|mesopotamiya/i,"Bobil","Ishtar darvozasi","gate"],
 [/afina|yunon/i,"Afina","Parfenon","temple"],
 [/rim imperiyasi|qadimgi rim/i,"Rim","Kolizey","arena"],
 [/vizantiya|constantinopol|konstantinopol/i,"Istanbul","Ayasofiya","dome"],
 [/samarqand/i,"Samarqand","Registon majmuasi","gate"],
 [/buxoro/i,"Buxoro","Ark qal’asi","fort"],
 [/xiva|xorazm/i,"Xiva","Ichan qal’a","fort"],
 [/toshkent/i,"Toshkent","Hazrati Imom majmuasi","dome"],
 [/hindiston/i,"Agra","Toj Mahal","dome"],
 [/xitoy/i,"Pekin","Osmon ibodatxonasi","temple"],
 [/yaponiya/i,"Kioto","Kinkakuji ibodatxonasi","pavilion"],
 [/fransiya/i,"Parij","Luvr saroyi","pavilion"],
 [/angliya|britaniya/i,"London","Vestminster saroyi","tower"],
 [/germaniya/i,"Berlin","Brandenburg darvozasi","temple"],
 [/rossiya/i,"Moskva","Kreml devorlari","fort"],
 [/eron/i,"Isfahon","Shoh masjidi","dome"],
 [/arab xalifaligi|islom dunyosi/i,"Bag‘dod","Donishmandlik uyi","pavilion"],
 [/amerika|aqsh/i,"Vashington","Kapitoliy","dome"]
];
const extraLandmarks={
 "Giza":[["Xafra piramidasi","pyramid"],["Menkaura piramidasi","pyramid"]],
 "Bobil":[["Bobil saroyi","fort"]],
 "Afina":[["Erexteyon","temple"]],
 "Rim":[["Panteon","dome"],["Avgust maqbarasi","arena"]],
 "Istanbul":[["Bo‘g‘iz saroyi","pavilion"]],
 "Samarqand":[["Go‘ri Amir maqbarasi","dome"],["Shohi Zinda majmuasi","gate"],["Ulug‘bek rasadxonasi","tower"]],
 "Buxoro":[["Minorayi Kalon","tower"],["Mag‘oki Attori masjidi","dome"],["Somoniylar maqbarasi","dome"]],
 "Xiva":[["Kalta Minor","tower"],["Toshhovli saroyi","pavilion"]],
 "Toshkent":[["Ko‘kaldosh madrasasi","gate"]],
 "Parij":[["Eyfel minorasi","tower"],["Panteon","dome"]],
 "London":[["London minorasi","fort"]],
 "Moskva":[["Avliyo Vasiliy sobori","dome"]],
 "Pekin":[["Taqiqlangan shahar","gate"]],
 "Agra":[["Agra qal’asi","fort"]]
};
let modelCache=null;
function cityModel(i){
 if(!modelCache){
  let used=new Set();
  modelCache=track.entries.map((e,n)=>{
   let match=landmarksCatalog.find(([re])=>re.test(e.title));
   if(match){
    let candidates=[[match[2],match[3]],...(extraLandmarks[match[1]]||[])];
    let choice=candidates.find(([building])=>!used.has(match[1]+building));
    if(choice){used.add(match[1]+choice[0]);return {city:match[1],building:choice[0],shape:choice[1],reference:true}}
   }
   return {city:"Tarix shahri "+(n+1),building:"“"+e.title+"” ko‘rgazma zali",shape:"pavilion",reference:false};
  });
 }
 return modelCache[i];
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
