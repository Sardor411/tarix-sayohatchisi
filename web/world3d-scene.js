// The four districts share one continuous terrain and connected roads.
export const districts=[[0,0],[108,0],[108,-108],[0,-108]];
export const worldBounds={minX:-58,maxX:166,minZ:-166,maxZ:58};
export const roads=[[[0,0],[24,3],[48,8],[76,5],[108,0]],
 [[108,0],[119,-32],[116,-73],[108,-108]],
 [[108,-108],[78,-115],[40,-116],[0,-108]],
 [[0,-108],[-12,-77],[-14,-38],[0,0]]];
const riverX=z=>54+Math.sin(z*.045)*5;
export const landmarks=[
 {x:-35,z:-67,name:"Qadimiy xaroba",note:"Bu uslubiy xaroba orqali tarixiy inshootlarning saqlanib qolgan qismlarini tasavvur qilish mumkin."},
 {x:145,z:-55,name:"Tog‘ kuzatuv minorasi",note:"Baland joydan yo‘llar va daryo vodiysi ko‘rinadi. Tarixiy manzilgohlar ko‘pincha suv va savdo yo‘llariga yaqin qurilgan."},
 {x:85,z:-64,name:"Toshlar bog‘i",note:"Tosh ustunlar va poydevor izlari arxeologik yodgorliklarni o‘rganishda qanday dalillar muhimligini eslatadi."}
];
// Original scenery for the history world.
export function makeSceneKit(T) {
 const boxGeo=new T.BoxGeometry(1,1,1);
 const tubeGeo=new T.CylinderGeometry(1,1,1,10);
 const coneGeo=new T.CylinderGeometry(.55,1,1,10);
 const sphereGeo=new T.IcosahedronGeometry(1,1);
 const domeGeo=new T.SphereGeometry(1,24,12,0,Math.PI*2,0,Math.PI/2);
 const mats=new Map(), archCache=new Map();
 let facadeMaterial=null;
 const ramp=new T.DataTexture(new Uint8Array([65,65,65,255,135,135,135,255,210,210,210,255,255,255,255,255]),4,1,T.RGBAFormat);
 ramp.minFilter=ramp.magFilter=T.NearestFilter;ramp.needsUpdate=true;
 function material(color,extra={}) {
  if(Object.keys(extra).length)return new T.MeshStandardMaterial({color,roughness:.82,...extra});
  if(!mats.has(color))mats.set(color,new T.MeshToonMaterial({color,gradientMap:ramp}));
  return mats.get(color);
 }
 function mesh(parent,geo,mat,x,y,z,a=1,b=1,c=1) {
  const m=new T.Mesh(geo,typeof mat==="string"?material(mat):mat);
  m.position.set(x,y,z);m.scale.set(a,b,c);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
 }
 const box=(p,col,x,y,z,a,b,c)=>mesh(p,boxGeo,col,x,y,z,a,b,c);
 const tube=(p,col,x,y,z,r,h)=>mesh(p,tubeGeo,col,x,y,z,r,h,r);
 const cone=(p,col,x,y,z,r,h)=>mesh(p,coneGeo,col,x,y,z,r,h,r);
 const ball=(p,col,x,y,z,a,b=a,c=a)=>mesh(p,sphereGeo,col,x,y,z,a,b,c);
 const group=p=>{let g=new T.Group();p.add(g);return g};
 function archGeometry(w,h,thick=0) {
  const key=[w,h,thick].join("/");
  if(archCache.has(key))return archCache.get(key);
  const shape=new T.Shape(),r=w/2,shoulder=h-r;
  shape.moveTo(-r,0);shape.lineTo(-r,shoulder);
  shape.absarc(0,shoulder,r,Math.PI,0,true);shape.lineTo(r,0);shape.closePath();
  if(thick>0){
   const hole=new T.Path(),ri=r-thick,base=thick*.15;
   hole.moveTo(-ri,base);hole.lineTo(ri,base);hole.lineTo(ri,shoulder);
   hole.absarc(0,shoulder,ri,0,Math.PI,false);hole.lineTo(-ri,base);
   shape.holes.push(hole);
  }
  let g=new T.ExtrudeGeometry(shape,{depth:.18,bevelEnabled:false,curveSegments:10});
  archCache.set(key,g);return g;
 }
 function arch(p,x,y,z,w,h,col,thick=0) {return mesh(p,archGeometry(w,h,thick),col,x,y,z)}
 function dome(p,x,y,z,r,h,col) {
  tube(p,"#cfaf77",x,y+.12,z,r*1.03,.24);
  mesh(p,domeGeo,col,x,y+.22,z,r,h,r);
  tube(p,"#c6a04e",x,y+h+.4,z,.1,.7);
  ball(p,"#e1bc64",x,y+h+.77,z,.18);
 }
 function tower(p,x,z,col,roof,h=8) {
  tube(p,col,x,h/2,z,.85,h);
  tube(p,"#dfbd80",x,h-.9,z,1.04,.34);
  tube(p,"#327f88",x,h-1.4,z,.88,.2);
  dome(p,x,h,z,.9,1.4,roof);
 }
 function building(p,x,z,style,scale=1) {
  const g=group(p);g.position.set(x,0,z);g.scale.setScalar(scale);
  if(style==="nile"){
   box(g,"#b99157",0,1.5,0,13,3,6);
   box(g,"#e0bd7e",0,3.05,0,13.5,.35,6.3);
   for(let i=-2;i<=2;i++){
    tube(g,"#d7ad68",i*2.35,2.4,3.5,.48,4.8);
    tube(g,"#efd194",i*2.35,4.75,3.5,.72,.45);
   }
   box(g,"#d7ac69",0,5.1,2.8,13.6,.65,2.1);
   arch(g,0,0,3.05,2.8,4,"#514337");
   for(let j=-6;j<=6;j++)box(g,j%2?"#9c7845":"#e1c28a",j,5.15,3.89,.5,.22,.15);
  } else if(style==="europe"){
   box(g,"#74664e",0,.22,0,13.4,.44,6.4);
   box(g,"#d3b484",0,2.5,0,13,4.6,6);
   box(g,"#85543e",0,2.4,3.07,13,.2,.18);
   box(g,"#85543e",0,4.6,3.1,13.4,.26,.22);
   for(let xx of [-5,-3,3,5]){
    arch(g,xx,1.2,3.12,1.15,2.5,"#594d43");
    arch(g,xx,1.2,3.31,1.35,2.7,"#d6bc86",.16);
    box(g,"#ae8759",xx,2.15,3.4,.08,1.6,.1);
   }
   arch(g,0,.15,3.1,2.2,3.8,"#654438");
   arch(g,0,.15,3.3,2.55,4.05,"#b79a69",.23);
   let roof=mesh(g,new T.CylinderGeometry(1,1,1,3), "#845242",0,5.5,0,5,13.8,2.7);
   roof.rotation.z=Math.PI/2;roof.rotation.x=Math.PI/2;
   box(g,"#ad8862",4.6,6,0,1.1,3,1.1);
   box(g,"#d1b282",4.6,7.5,0,1.45,.3,1.45);
  } else if(style==="east"){
   for(let i=0;i<4;i++){
    let w=12-i*2.2,y=i*1.85;
    box(g,"#aa6949",0,y+.7,0,w*.72,1.4,w*.57);
    box(g,"#466e69",0,y+1.42,0,w,.25,w*.75);
    box(g,"#365651",0,y+1.67,0,w*.82,.25,w*.6);
   }
  } else if(style==="modern"){
   box(g,"#9caaab",0,.24,0,13.8,.48,6.8);
   box(g,"#d6c6a4",0,2.8,0,13,5.2,6);
   for(let y of [1.25,2.85,4.45])for(let xx=-5.4;xx<=5.4;xx+=1.8){
    box(g,"#527889",xx,y,3.06,1.28,1.05,.14);
    box(g,"#dfd0aa",xx,y-.58,3.18,1.5,.14,.27);
   }
   box(g,"#ab8a5e",0,5.45,0,13.7,.42,6.5);
   box(g,"#d8c29a",0,5.9,0,8,.5,4);
   dome(g,0,6.15,0,2.1,1.6,"#448c91");
  } else if(style==="classic"){
   box(g,"#bbab8c",0,.25,0,14,.5,8);
   box(g,"#ddd0ac",0,.65,0,13.3,.3,7.5);
   box(g,"#a8977c",0,2.8,-.7,10,4.1,5);
   for(let i=0;i<6;i++){
    tube(g,"#e5d6b1",-5.5+i*2.2,2.9,3.2,.43,4.1);
    tube(g,"#c6b48c",-5.5+i*2.2,.95,3.2,.58,.28);
    box(g,"#e5d6b1",-5.5+i*2.2,4.95,3.2,1.1,.3,1.1);
   }
   box(g,"#dac9a1",0,5.35,0,13.4,.55,7.4);
   let roof=mesh(g,new T.ConeGeometry(1,1,3), "#c6ae84",0,6.3,0,8,2.1,4.4);
   roof.rotation.y=Math.PI/2;
  } else {
   const wall="#b98551",trim="#e5c58a",tile="#29858c",dark="#25475b";
   box(g,wall,0,2.4,0,13,4.8,5);
   box(g,trim,0,.25,0,13.5,.5,5.5);
   box(g,trim,0,4.75,0,13.5,.3,5.4);
   for(let xx of [-5,-3.3,3.3,5]){
    arch(g,xx,.6,2.51,1.35,2.9,dark);
    arch(g,xx,.6,2.7,1.48,3.06,tile,.17);
    box(g,trim,xx,3.9,2.68,1.5,.14,.22);
   }
   box(g,trim,0,3.5,1.2,4.1,7,3.7);
   box(g,tile,0,3.6,3.1,3.6,6.8,.23);
   // Glazed geometric mosaics around the entrance.
   for(let yy=1;yy<6.4;yy+=.54)for(let xx of [-1.62,1.62]){
    let tilePiece=box(g,Math.round(yy*10)%2?"#e9ca86":"#72c1b6",xx,yy,3.28,.2,.2,.08);
    tilePiece.rotation.z=Math.PI/4;
   }
   arch(g,0,.1,3.26,2.65,5.5,dark);
   arch(g,0,.1,3.46,2.98,5.8,"#69b5ad",.24);
   for(let i=-3;i<=3;i++)box(g,i%2?trim:"#69b5ad",i*.43,6.35,3.3,.26,.3,.2);
   tube(g,wall,0,5.35,-.65,2.05,1.2);
   dome(g,0,5.9,-.65,2.15,2.5,tile);
   tower(g,-6,1,wall,tile,7.1);tower(g,6,1,wall,tile,7.1);
   if(typeof Image!=="undefined"){
    if(!facadeMaterial){
     let map=new T.TextureLoader().load("anime-madrasa-v1.png",t=>{t.colorSpace=T.SRGBColorSpace});
     facadeMaterial=new T.MeshBasicMaterial({map,alphaTest:.25,side:T.FrontSide,toneMapped:false});
    }
    mesh(g,new T.PlaneGeometry(16.6,8.3),facadeMaterial,0,4.15,4.2).castShadow=false;
   }
  }
  return g;
 }
 // Stylised architectural models. Their names and positions come from the
 // lesson's city record; the surrounding streets remain freely walkable.
 function historicBuilding(parent,x,z,city,scale=1) {
  if(city.shape==="silk")return building(parent,x,z,"silk",scale);
  const g=group(parent);g.position.set(x,0,z);g.scale.setScalar(scale);
  const stone="#c5a16b",light="#ead1a0",dark="#806747",tile="#398c96";
  switch(city.shape){
   case "pyramid":
    for(let i=0;i<14;i++){
     let w=14-i*.94;
     box(g,i%3?stone:light,0,.28+i*.55,0,w,.56,w);
    }break;
   case "temple":
   case "classic":
    for(let i=0;i<3;i++)box(g,i%2?stone:light,0,.15+i*.27,0,15-i*.6,.3,8-i*.4);
    for(let xx=-5.7;xx<=5.8;xx+=2.3)for(let zz of [-2.8,2.8]){
     tube(g,light,xx,3.25,zz,.43,4.7);box(g,stone,xx,5.55,zz,1.1,.4,1.1);
    }
    box(g,light,0,5.95,0,14,.6,7.2);
    let roof=mesh(g,new T.CylinderGeometry(1,1,1,3),stone,0,6.8,0,7.4,1.3,4);
    roof.rotation.y=Math.PI/2;break;
   case "tower":
    box(g,stone,0,.3,0,6,.6,6);
    for(let i=0;i<7;i++){
     let r=2.2-i*.22;
     tube(g,i%2?stone:light,0,.8+i*1.15,0,r,1.15);
     tube(g,dark,0,1.35+i*1.15,0,r*1.09,.14);
    }
    break;
   case "dome":
    box(g,stone,0,2.2,0,10,4.4,8);
    box(g,light,0,4.4,0,10.4,.4,8.4);
    arch(g,0,.05,4.05,2.5,3.8,dark);
    tube(g,light,0,4.9,0,3.2,1);
    dome(g,0,5.3,0,3.25,3.4,tile);break;
   case "gate":
    box(g,stone,0,1.7,0,14,3.4,5);
    box(g,light,0,3.4,0,14.5,.3,5.4);
    box(g,tile,0,3.4,1.5,5.5,6.8,2.8);
    arch(g,0,.1,3,3.1,5.6,dark);
    arch(g,0,.1,3.2,3.6,6.1,light,.25);
    for(let xx of [-5,-3.8,3.8,5])arch(g,xx,.6,2.55,.8,2.1,dark);
    break;
   case "fort":
    box(g,stone,0,2.1,0,14,4.2,7);
    box(g,dark,0,4.15,0,14.4,.25,7.4);
    for(let xx=-6.5;xx<=6.5;xx+=1.4)for(let zz of [-3.3,3.3])
     box(g,light,xx,4.7,zz,.75,.9,.75);
    arch(g,0,0,3.53,2.5,3.5,dark);
    for(let xx of [-6,6])tube(g,stone,xx,2.7,3.1,1.1,5.4);
    break;
   case "pagoda":
    for(let i=0;i<4;i++){
     let w=11-i*2,y=i*1.75;
     box(g,light,0,y+.65,0,w*.75,1.3,w*.65);
     box(g,"#a95039",0,y+1.38,0,w,.26,w*.85);
     box(g,"#74493c",0,y+1.59,0,w*.8,.2,w*.68);
    }break;
   case "modern":
    box(g,light,0,3.4,0,13,6.8,7);
    for(let yy=1;yy<6.5;yy+=1.15)for(let xx=-5.5;xx<=5.5;xx+=1.5)
     box(g,"#507a88",xx,yy,3.53,1.05,.72,.12);
    box(g,stone,0,6.8,0,13.6,.35,7.5);break;
   case "arena":
    for(let level=0;level<3;level++){
     let ring=mesh(g,new T.CylinderGeometry(1,1,1,32),level%2?stone:light,0,1+level*1.65,0,7.2,1.7,4.6);
     for(let j=0;j<20;j++){
      let a=j*Math.PI/10;
      box(g,dark,Math.sin(a)*7.08,1+level*1.65,Math.cos(a)*4.5,.65,1,.35);
     }
    }break;
   case "pavilion":
    box(g,stone,0,.35,0,13,.7,7);
    for(let xx of [-5,-2.5,2.5,5])for(let zz of [-2.5,2.5])tube(g,light,xx,2.8,zz,.35,4.2);
    box(g,stone,0,5.1,0,13.5,.45,7.5);
    box(g,dark,0,5.5,0,12,.35,6.5);
    box(g,light,0,5.85,0,10.5,.4,5.6);break;
   case "cube":
    box(g,"#36323a",0,3.3,0,7,6.6,7);
    box(g,"#d5ae58",0,5.1,0,7.05,.5,7.05);break;
   default:
    return building(parent,x,z,city.shape==="europe"?"europe":"silk",scale);
  }
  return g;
 }
 const sin=Math.sin,cos=Math.cos;
 const smooth=(a,b,v)=>{let t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)};
 const ground=(x,z)=>{
  let d=Math.min(...districts.map(([a,b])=>Math.hypot(x-a,z-b)));
  let rise=smooth(39,78,d);
  let base=.16*Math.sin(x*.19)*Math.cos(z*.15)+.1*Math.sin(z*.27+x*.12)
   +rise*(5+3.8*Math.sin(x*.055)*Math.cos(z*.06));
  let bank=Math.abs(x-riverX(z));
  base=base*(1-(1-smooth(7,18,bank)))+.35*(1-smooth(7,18,bank));
  return base-2.3*(1-smooth(3,7,bank));
 };
 const walkGround=(x,z)=>{
  let y=ground(x,z),cross=Math.max(1-smooth(2.5,5,Math.abs(z-8)),1-smooth(2.5,5,Math.abs(z+116)));
  let bridge=cross*(1-smooth(7,12,Math.abs(x-riverX(z))));
  return y*(1-bridge)+.72*bridge;
 };
 function rng(seed) {let n=seed>>>0;return ()=>{n=(1664525*n+1013904223)>>>0;return n/4294967296}}
 function surfaceTexture() {
  const c=document.createElement("canvas");c.width=c.height=256;let q=c.getContext("2d"),r=rng(81);
  q.fillStyle="#8fa55b";q.fillRect(0,0,256,256);
  for(let i=0;i<17000;i++){let v=r();q.fillStyle=v<.33?"#79934b":v<.66?"#a1b369":"#91a85e";q.fillRect(r()*256,r()*256,1+r()*3,1+r()*2)}
  let tex=new T.CanvasTexture(c);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(32,32);tex.colorSpace=T.SRGBColorSpace;return tex;
 }
 function skyTexture() {
  const c=document.createElement("canvas");c.width=1024;c.height=512;let q=c.getContext("2d");
  let g=q.createLinearGradient(0,0,0,512);g.addColorStop(0,"#397fba");g.addColorStop(.48,"#a1d7e7");g.addColorStop(.68,"#e6dcb6");g.addColorStop(1,"#c8d2b0");q.fillStyle=g;q.fillRect(0,0,1024,512);
  let r=rng(947);for(let i=0;i<38;i++){let x=r()*1024,y=45+r()*165;q.fillStyle="rgba(255,249,228,.24)";q.beginPath();q.ellipse(x,y,16+r()*39,2+r()*5,0,0,Math.PI*2);q.fill()}
  let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;
 }
 function batchStatic(root) {
  root.updateMatrixWorld(true);
  let buckets=new Map(),old=[];
  root.traverse(o=>{
   if(!o.isMesh)return;
   let key=o.geometry.uuid+"/"+o.material.uuid;
   if(!buckets.has(key))buckets.set(key,{geo:o.geometry,mat:o.material,matrices:[]});
   buckets.get(key).matrices.push(o.matrixWorld.clone());old.push(o);
  });
  for(let o of old)o.removeFromParent();
  for(let b of buckets.values()){
   let m=new T.InstancedMesh(b.geo,b.mat,b.matrices.length);
   b.matrices.forEach((v,i)=>m.setMatrixAt(i,v));m.instanceMatrix.needsUpdate=true;
   m.castShadow=!b.mat.isMeshBasicMaterial;m.receiveShadow=!b.mat.isMeshBasicMaterial;root.add(m);
  }
 }
 function createLandscape(scene,state) {
  const style=state.city?(
   ["O‘zbekiston","Turkmaniston","Tojikiston","Afg‘oniston"].includes(state.city.country)?"silk":
   state.city.country==="Misr"?"nile":
   ["Xitoy","Yaponiya","Janubiy Koreya","Vyetnam","Indoneziya","Tailand"].includes(state.city.country)?"east":
   ["Iroq","Suriya","Eron","Saudiya Arabistoni","Turkiya","Quddus","Hindiston"].includes(state.city.country)?"silk":
   ["Yunoniston","Italiya"].includes(state.city.country)?"classic":
   ["Fransiya","Germaniya","Buyuk Britaniya","Ispaniya","Portugaliya","Avstriya","Belgiya"].includes(state.city.country)?"europe":"modern"
  ):/misr|nil vodiysi|piramida/i.test(state.title)?"nile":
    (state.track.includes("qadimgi-dunyo")||/yunon|rim respublikasi|rim imperiyasi/i.test(state.title))?"classic":
    /jahon-tarixi/.test(state.track)&&/fransiya|angliya|germaniya|italiya|yevropa|britaniya/i.test(state.title)?"europe":
    Number(state.track.split("-")[0])>=10?"modern":"silk";
  scene.background=new T.Color("#a1d7e7");scene.fog=new T.FogExp2("#b6d1ce",.0048);
  let sky=new T.Mesh(new T.SphereGeometry(560,32,16),new T.MeshBasicMaterial({map:skyTexture(),side:T.BackSide,fog:false}));
  scene.add(sky);
  let hemi=new T.HemisphereLight("#fff3dc","#7893a2",2.0);scene.add(hemi);
  let sun=new T.DirectionalLight("#ffebc5",2.35);sun.position.set(20,36,14);sun.castShadow=true;
  sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-34;sun.shadow.camera.right=34;
  sun.shadow.camera.top=34;sun.shadow.camera.bottom=-34;sun.shadow.camera.far=100;sun.shadow.bias=-.0005;scene.add(sun);scene.add(sun.target);
  scene.userData.sun=sun;
  const land=new T.Group();scene.add(land);
  let terrain=new T.PlaneGeometry(600,600,300,300);terrain.rotateX(-Math.PI/2);
  let pos=terrain.attributes.position;
  for(let i=0;i<pos.count;i++)pos.setY(i,ground(pos.getX(i),pos.getZ(i)));
  terrain.computeVertexNormals();
  let colors=[],tint=new T.Color();
  for(let i=0;i<pos.count;i++){
   let x=pos.getX(i),z=pos.getZ(i);
   let v=(Math.sin(x*.09+Math.cos(z*.06)*2)+Math.cos(z*.11+x*.04))*.25+.5;
   tint.setRGB(.72+v*.28,.79+v*.21,.68+v*.24);colors.push(tint.r,tint.g,tint.b);
  }
  terrain.setAttribute("color",new T.Float32BufferAttribute(colors,3));
  mesh(land,terrain,material("#ffffff",{map:surfaceTexture(),flatShading:true,vertexColors:true}),0,0,0).castShadow=false;
  let r=rng(125+state.current*19+state.track.length);
  // Irregular, terraced mountain ridges frame the horizon.
  const ridgeMat=material("#ffffff",{vertexColors:true,flatShading:true});
  const foothill=new T.Color("#668b78"),rockColor=new T.Color("#86979b"),snowColor=new T.Color("#dbe3df");
  for(let i=0;i<20;i++){
   let a=i/20*Math.PI*2,dist=220+r()*22,x=54+Math.sin(a)*dist,z=-54+Math.cos(a)*dist;
   let h=42+r()*34,w=31+r()*19,seed=r()*20;
   let geo=new T.PlaneGeometry(2,2,16,16);geo.rotateX(-Math.PI/2);
   let p=geo.attributes.position,cols=[],color=new T.Color();
   for(let j=0;j<p.count;j++){
    let u=p.getX(j),v=p.getZ(j),rad=Math.hypot(u,v);
    let ridge=Math.max(0,1-rad)*(.82+.18*Math.cos(u*12+v*8+seed));
    let y=Math.pow(ridge,.8)*h;
    p.setXYZ(j,u*w,y-7,v*w*.8);
    color.copy(foothill).lerp(rockColor,smooth(.23,.58,ridge)).lerp(snowColor,smooth(.65,.82,ridge));
    cols.push(color.r,color.g,color.b);
   }
   geo.setAttribute("color",new T.Float32BufferAttribute(cols,3));geo.computeVertexNormals();
   let mountain=mesh(land,geo,ridgeMat,x,0,z);mountain.rotation.y=r()*6;
  }
  // Stepped cloud shapes remain crisp at the game's pixel resolution.
  const cloudMat=new T.MeshBasicMaterial({color:"#e1e6d8"});
  for(let i=0;i<14;i++){
   let a=i/14*Math.PI*2,x=54+Math.sin(a)*125,z=-54+Math.cos(a)*125,y=31+r()*17;
   for(let j=0;j<5;j++){
    let cloud=box(land,cloudMat,x+(j-2)*3,y+Math.max(0,2-Math.abs(j-2))*1.1,z,4+r()*3,1.3+r()*1.2,4);
    cloud.castShadow=false;
   }
  }
  // Curving paths sit slightly above the rolling ground.
  function path(points,width,col){
   let curve=new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z)));
   let verts=[],inds=[];
   for(let i=0;i<=60;i++){
    let t=i/60,v=curve.getPoint(t),d=curve.getTangent(t),nx=-d.z*width/2,nz=d.x*width/2;
    for(let k of [-1,1]){let x=v.x+nx*k,z=v.z+nz*k;verts.push(x,walkGround(x,z)+.055,z)}
    if(i<60){let j=i*2;inds.push(j,j+2,j+1,j+1,j+2,j+3)}
   }
   let geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(verts,3));geo.setIndex(inds);geo.computeVertexNormals();
   mesh(land,geo,material(col,{side:T.DoubleSide}),0,0,0).castShadow=false;
  }
  path([[0,31],[1,15],[0,1],[0,-14],[0,-32]],3.6,"#c6ad78");
  path([[0,9],[-6,4],[-10,-3],[-13,-13]],2.1,"#c6ad78");
  path([[0,9],[6,4],[11,-3],[15,-15]],2.1,"#c6ad78");
  // Roads connect all districts without loading a new scene.
  for(let road of roads)path(road,3.6,"#c6ad78");
  // A river runs through the valley, with bridges at the two road crossings.
  let rv=[],ri=[];
  for(let i=0;i<=220;i++){
   let z=-290+i*2.5,x=riverX(z);rv.push(x-5.4,-.55,z,x+5.4,-.55,z);
   if(i<220){let j=i*2;ri.push(j,j+2,j+1,j+1,j+2,j+3)}
  }
  let riverGeo=new T.BufferGeometry();riverGeo.setAttribute("position",new T.Float32BufferAttribute(rv,3));
  riverGeo.setIndex(ri);riverGeo.computeVertexNormals();
  mesh(land,riverGeo,material("#438d9b",{roughness:.27,metalness:.12,side:T.DoubleSide}),0,0,0).castShadow=false;
  for(let z=-170;z<62;z+=3.7){
   let x=riverX(z)+Math.sin(z*1.7)*2.5;
   box(land,"#8cb7b5",x,-.525,z,1.1,.025,.16);
  }
  for(let z of [8,-116]){
   let x=riverX(z);
   for(let j=-8;j<=8;j++)box(land,j%2?"#a58155":"#b59464",x+j*.8,.64,z,.77,.16,3.8);
   for(let side of [-1,1]){
    box(land,"#775c3e",x,.98,z+side*1.9,13.4,.13,.16);
    for(let j=-8;j<=8;j+=4)box(land,"#876643",x+j*.8,1.03,z+side*1.9,.23,.9,.23);
   }
  }
  for(let [cx,cz] of districts.slice(1)){
   path([[cx,cz+30],[cx+1,cz+14],[cx,cz],[cx,cz-14],[cx,cz-32]],3.6,"#c6ad78");
   path([[cx,cz+9],[cx-6,cz+4],[cx-10,cz-3]],2.1,"#c6ad78");
   path([[cx,cz+9],[cx+6,cz+4],[cx+11,cz-3]],2.1,"#c6ad78");
   let variant=districts.findIndex(([x,z])=>x===cx&&z===cz);
   if(state.city&&variant===state.current%4)historicBuilding(land,cx,cz-36,state.city,1.05);
   else building(land,cx,cz-36,style,variant===1 ? .9 : variant===2 ? 1.25 : 1.05);
   building(land,cx-20,cz-22,style,variant===1 ? .62 : .78);
   building(land,cx+20,cz-22,style,variant===2 ? .63 : .78);
   if(variant===1||variant===3){
    for(let side of [-1,1]){
     let g=group(land);g.position.set(cx+side*10,0,cz-35);
     tower(g,0,0,"#b98551",variant===1?"#358b96":"#628c85",variant===1?7:10);
    }
   }
   if(variant===2){
    for(let j=-5;j<=5;j++){
     let x=cx+j*1.5,z=cz-29;
     tube(land,"#d8bf8b",x,1.5,z,.22,3);
    }
    box(land,"#ae8753",cx,3.15,cz-29,16.4,.35,1.3);
   }
   if(cx===108&&cz===0){
    let water=mesh(land,new T.CircleGeometry(1,32),material("#478fa4",{roughness:.24}),cx+20,.22,cz+7,6,4,1);
    water.rotation.x=-Math.PI/2;water.castShadow=false;
    for(let j=0;j<20;j++){let a=j*Math.PI/10;ball(land,"#a6a385",cx+20+6*Math.cos(a),.22,cz+7+4*Math.sin(a),.35,.22,.3)}
   }
   if(cz===-108){
    for(let j=0;j<18;j++){
     let x=cx-15+(j%3)*2.5,z=cz+13-Math.floor(j/3)*2.5,y=ground(x,z);
     tube(land,"#705039",x,y+1,z,.13,2);
     ball(land,j%2?"#cb8e88":"#dba39c",x,y+2.4,z,1.05,.9,1.05);
    }
   }
   for(let z=cz+20;z>=cz-20;z-=7)for(let x of [cx-3.1,cx+3.1]){
    tube(land,"#795d3b",x,ground(x,z)+.56,z,.11,1.12);
    ball(land,"#edcc78",x,ground(x,z)+1.18,z,.19,.22,.19);
   }
   for(let i=0;i<38;i++){
    let a=r()*Math.PI*2,dist=25+r()*12,x=cx+Math.sin(a)*dist,z=cz+Math.cos(a)*dist;
    if(Math.abs(x-cx)<5||Math.abs(z-(cz-22))<7)continue;
    let y=ground(x,z),h=2.4+r()*2;
    tube(land,"#705039",x,y+h*.27,z,.16,h*.54);
    cone(land,"#426d40",x,y+h*.7,z,.85,h*.95);
    ball(land,"#668947",x,y+h*1.03,z,.48,.6,.48);
   }
  }
  // Hand-laid paving stones and low edging.
  for(let z=-28;z<30;z+=1.2){
   for(let x of [-1.9,1.9])box(land,"#aa966b",x,ground(x,z)+.08,z,.26,.13,.78);
   if(r()>.34)box(land,r()>.5?"#cfb989":"#baa374",(r()-.5)*2.6,.19,z,.6,.045,.42);
  }
  if(state.city&&state.current%4===0)historicBuilding(land,0,-36,state.city,1.1);
  else building(land,0,-36,style,1.1);
  building(land,-20,-22,style,.78);building(land,20,-22,style,.78);
  if(style==="nile"&&!state.city){
   for(let i=0;i<2;i++){
    let pyramid=mesh(land,new T.ConeGeometry(1,1,4),"#c8a46a",i?30:-32,5,-38,11-i*3,14-i*3,11-i*3);
    pyramid.rotation.y=Math.PI/4;
   }
  }
  for(let z=18;z>=-21;z-=7)for(let x of [-3.1,3.1]){
   tube(land,"#795d3b",x,.56,z,.11,1.12);
   ball(land,"#edcc78",x,1.18,z,.19,.22,.19);
  }
  // Pond with stone shore.
  let pond=mesh(land,new T.CircleGeometry(1,40),material("#478fa4",{roughness:.24,metalness:.12}),-20,.17,6,6,4,1);
  pond.rotation.x=-Math.PI/2;pond.scale.set(6,4,1);pond.castShadow=false;
  for(let i=0;i<24;i++){let a=i/24*Math.PI*2;ball(land,"#a6a385",-20+6*Math.cos(a),.18,6+4*Math.sin(a),.35,.22,.3)}
  // Cypress and broadleaf trees, with a clear central walking area.
  for(let i=0;i<100;i++){
   let x=(r()-.5)*78,z=(r()-.5)*83;
   if((Math.abs(x)<17&&z>-29&&z<25)||Math.abs(x)<5||z<-31||Math.abs(x)>32||((x+20)/8)**2+((z-6)/6)**2<1)continue;
   if(Math.abs(z+24)<8&&Math.abs(x)>9&&Math.abs(x)<25)continue;
   let y=ground(x,z),h=2.2+r()*2.2;
   tube(land,"#705039",x,y+h*.27,z,.16,h*.54);
   if(i%3===0){cone(land,"#426d40",x,y+h*.7,z,.7,h*.95);ball(land,"#547c43",x,y+h*1.03,z,.43,.6,.43)}
   else {ball(land,i%2?"#527d43":"#668947",x,y+h*.78,z,1.15,h*.38,1.15);
    ball(land,"#739b51",x+.75,y+h*.82,z+.2,.75,.85,.8)}
  }
  for(let i=0;i<1100;i++){
   let x=(r()-.5)*60,z=(r()-.5)*65;
   if(Math.abs(x)<2.5||((x+20)/7)**2+((z-6)/5)**2<1)continue;
   let y=ground(x,z);
   if(i%5===0){tube(land,"#607945",x,y+.11,z,.025,.22);ball(land,i%2?"#f5cd71":"#b698d7",x,y+.24,z,.1,.1,.1)}
   else {let blade=cone(land,i%2?"#78964d":"#829b52",x,y+.09,z,.045,.2+r()*.13);blade.rotation.z=(r()-.5)*.35}
  }
  // Groves and rocky outcrops fill the space between the districts.
  const roadPoints=roads.flatMap((r,i)=>i?r.slice(1):r);
  function roadDistance(x,z){
   let best=Infinity;
   for(let i=1;i<roadPoints.length;i++){
    let [a,b]=roadPoints[i-1],[c,d]=roadPoints[i],u=c-a,v=d-b;
    let t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)));
    best=Math.min(best,Math.hypot(x-a-t*u,z-b-t*v));
   }
   return best;
  }
  for(let i=0;i<1500;i++){
   let x=-58+r()*224,z=-166+r()*224;
   if(districts.some(([a,b])=>Math.hypot(x-a,z-b)<34)||roadDistance(x,z)<5||Math.abs(x-riverX(z))<9)continue;
   let y=ground(x,z),h=2.4+r()*3.2;
   if(i%4===0){
    ball(land,"#8b9280",x,y+.35,z,1.1,.8,1.2);
    ball(land,"#a6a38a",x+.7,y+.2,z+.3,.6,.45,.7);
   }else{
    tube(land,"#705039",x,y+h*.27,z,.16,h*.54);
    if(i%3===0)cone(land,"#426d40",x,y+h*.7,z,.8,h*.95);
    else {ball(land,"#527d43",x,y+h*.78,z,1.25,h*.38,1.25);
     ball(land,"#739b51",x+.75,y+h*.82,z+.2,.75,.85,.8)}
   }
  }
  // Optional landmarks give the valleys places to discover away from the roads.
  for(let [i,l] of (state.city?[]:landmarks).entries()){
   let g=group(land);g.position.set(l.x,ground(l.x,l.z),l.z);
   if(i===1){
    for(let j=0;j<3;j++)tube(g,"#9d8a66",0,.22+j*.3,0,4-j*.7,.42);
    tower(g,0,0,"#b98551","#358b96",11);
   }else{
    box(g,"#a28c68",0,.12,0,10,.24,7);
    for(let j=-2;j<=2;j++){
     let h=2.1+((j+3)*(i+2)%4)*.7;
     tube(g,"#c2ad83",j*1.8,h/2,0,.43,h);
     tube(g,"#a18b65",j*1.8,.35,0,.65,.35);
     box(g,"#d0bc91",j*1.8,h,0,1.05,.3,1.05);
    }
    for(let j=0;j<9;j++)box(g,"#a99573",Math.sin(j*2)*5,.25,Math.cos(j*2)*4,.7,.5,.8);
   }
  }
  // Layered rock formations frame the valleys and remain visible from afar.
  for(let [x,z] of [[-53,-111],[-53,-70],[156,-145],[158,37],[76,49]]){
   let y=ground(x,z);
   for(let j=0;j<5;j++){
    let xx=x+Math.sin(j*2.4)*3,zz=z+Math.cos(j*2.4)*3,h=8+(j%3)*3;
    let rock=mesh(land,new T.CylinderGeometry(.55,1,1,6),j%2?"#98866c":"#aa987a",xx,y+h/2-1,zz,4,h,4);
    rock.rotation.y=j*.7;
    tube(land,"#b8a487",xx,y+h*.45-1,zz,2.9,.22);
    ball(land,"#68814c",xx,y+h-1,zz,2,.38,2);
   }
  }
  batchStatic(land);
  // Keep moving elements outside the static geometry batch.
  const life=new T.Group();scene.add(life);
  const motes=new T.InstancedMesh(new T.SphereGeometry(1,6,4),
   new T.MeshBasicMaterial({color:"#ffe4a0",transparent:true,opacity:.65,depthWrite:false}),100);
  life.add(motes);
  const seeds=Array.from({length:100},()=>[r()*224-58,r()*224-166,r()*2,r()*6.28]);
  const dummy=new T.Object3D(),glints=new T.Group();life.add(glints);
  const glintMat=new T.MeshBasicMaterial({color:"#a6d9dd",transparent:true,opacity:.53,depthWrite:false});
  for(let z=-165;z<58;z+=2.7){
   let glint=new T.Mesh(new T.PlaneGeometry(1,.1),glintMat);
   glint.rotation.x=-Math.PI/2;glint.position.set(riverX(z)+(r()-.5)*7,-.51,z);glints.add(glint);
  }
  const drifting=new T.Group();life.add(drifting);
  const vapor=new T.MeshBasicMaterial({color:"#f1e9d8",transparent:true,opacity:.75,depthWrite:false});
  for(let i=0;i<12;i++){
   let a=i/12*Math.PI*2,x=54+Math.sin(a)*130,z=-54+Math.cos(a)*130,y=30+r()*22;
   for(let j=0;j<4;j++)ball(drifting,vapor,x+(j-1.5)*3,y+Math.sin(j)*1.1,z,4+r()*3,1+r()*1.5,3);
  }
  scene.userData.animateLife=t=>{
   for(let i=0;i<seeds.length;i++){
    let [x,z,y,p]=seeds[i];dummy.position.set(x+Math.sin(t*.65+p)*1.2,ground(x,z)+.7+y+Math.sin(t*1.4+p)*.35,z+Math.cos(t*.5+p));
    dummy.scale.setScalar(.025+Math.max(0,Math.sin(t*2+p))*.035);dummy.updateMatrix();motes.setMatrixAt(i,dummy.matrix);
   }
   motes.instanceMatrix.needsUpdate=true;
   glints.children.forEach((m,i)=>{m.scale.x=.65+Math.sin(t*1.8+i)*.3});
   drifting.position.x=Math.sin(t*.035)*12;
  };
 }

 function character(kind,photo="") {
  let root=new T.Group(),body=group(root),colors=[
   ["#286b86","#4ca5a8","#d4a752"],["#765397","#a58ac0","#d8b56b"],
   ["#9b493b","#d07b53","#e4bc64"],["#316c83","#4f9aaf","#e9be64"]
  ][kind];
  const [coat,light,gold]=colors,skin="#d9a77c",dark="#3a3533";
  let legs=[],arms=[];
  for(let side of [-1,1]){
   let leg=group(body);leg.position.set(side*.19,.88,0);legs.push(leg);
   tube(leg,"#424b60",0,-.35,0,.14,.7);
   box(leg,dark,0,-.78,.07,.28,.22,.48);
   let arm=group(body);arm.position.set(side*.43,1.48,0);arms.push(arm);
   tube(arm,coat,0,-.28,0,.15,.56);ball(arm,skin,0,-.59,0,.14);
  }
  cone(body,coat,0,1.17,0,.44,.78);
  tube(body,gold,0,.91,0,.43,.09);
  box(body,light,0,1.34,.28,.13,.4,.08);
  let cape=box(body,coat,0,1.17,-.29,.67,.84,.12);cape.rotation.x=-.12;
  box(body,gold,0,.78,-.37,.66,.055,.08);
  for(let side of [-1,1]){
   box(body,light,side*.34,1.48,0,.19,.16,.39);
   box(body,gold,side*.34,1.39,0,.2,.055,.39);
   box(body,gold,side*.2,1.19,-.38,.04,.58,.035);
  }
  if(kind===3){
   box(body,"#79543d",0,1.18,-.46,.48,.54,.24);
   box(body,"#b78a50",0,1.37,-.6,.5,.18,.08);
   box(body,"#e6bd70",0,1.24,-.65,.13,.11,.05);
  }
  ball(body,skin,0,1.86,0,.29,.33,.29);
  ball(body,dark,0,2.03,-.07,.3,.22,.28);
  tube(body,gold,0,2.05,0,.31,.08);
  ball(body,light,0,2.18,-.02,.33,.19,.32);
  tube(body,light,0,2.14,-.02,.32,.055);
  box(body,gold,0,2.09,.29,.14,.12,.07);
  if(kind===1||kind===2){
   ball(body,light,0,2.3,-.07,.22,.14,.23);
   box(body,gold,0,2.16,-.32,.16,.13,.12);
  }
  for(let side of [-1,1])ball(body,"#292b30",side*.11,1.9,.255,.044,.054,.035);
  if(kind!==3)box(body,"#b58b52",.43,1.03,.18,.22,.33,.12);
  let faceMesh=null;
  // Sculpted eyes, hair and a moving scarf remain visible from every angle.
  for(let side of [-1,1]){
   ball(body,"#f7e4c6",side*.115,1.89,.267,.093,.082,.035);
   ball(body,"#398492",side*.115,1.89,.294,.049,.067,.025);
   ball(body,"#ffffff",side*.115-.014,1.92,.314,.017,.021,.012);
   ball(body,skin,side*.29,1.84,0,.065,.105,.065);
   let bang=ball(body,dark,side*.19,2.01,.21,.12,.17,.085);bang.rotation.z=side*.42;
  }
  tube(body,light,0,1.58,0,.29,.16);
  let scarf=group(body);scarf.position.set(0,1.59,-.24);
  box(scarf,light,0,-.27,-.11,.23,.55,.07);
  box(scarf,gold,0,-.52,-.11,.23,.05,.075);
    let contact=new T.Mesh(new T.CircleGeometry(1,24),
     new T.MeshBasicMaterial({color:"#26352e",transparent:true,opacity:.24,depthWrite:false,side:T.DoubleSide}));
    contact.rotation.x=-Math.PI/2;contact.scale.set(.39,.25,1);contact.position.y=.035;root.add(contact);
  if(photo&&kind===3){
   let loader=new T.TextureLoader();loader.load(photo,tex=>{
    tex.colorSpace=T.SRGBColorSpace;
    faceMesh=mesh(body,new T.PlaneGeometry(.34,.34),new T.MeshBasicMaterial({map:tex}),0,1.88,.276);
   },undefined,()=>{});
  }
  return {root,animate(t,moving){
   let w=moving?Math.sin(t*9)*.82:0;
   legs[0].rotation.x=w;legs[1].rotation.x=-w;
   arms[0].rotation.x=-w*.7;arms[1].rotation.x=w*.7;
   body.position.y=moving?Math.abs(Math.sin(t*9))*.055:Math.sin(t*2)*.012;
   body.rotation.z=moving?Math.sin(t*9)*.045:0;
   scarf.rotation.x=.25+(moving?.65:.12)+Math.sin(t*5)*.12;

  }};
 }
 function portal() {
  let root=new T.Group();
  let ring=mesh(root,new T.TorusGeometry(1.3,.2,8,40),material("#bfa26b"),0,1.6,0);
  let glow=mesh(root,new T.TorusGeometry(1.03,.07,8,48),material("#6eeaf4",{emissive:"#2796b0",emissiveIntensity:1.6}),0,1.6,.06);
  let disc=mesh(root,new T.CircleGeometry(1.03,40),material("#53cde1",{emissive:"#168aa9",emissiveIntensity:.8,transparent:true,opacity:.38,side:T.DoubleSide}),0,1.6,0);
  box(root,"#9e8a67",0,.1,0,3.1,.2,1.1);
  return {root,animate(t,ready){glow.rotation.z=t*.5;disc.material.opacity=ready?.35+Math.sin(t*2)*.09:.08;root.visible=true;ring.rotation.z=Math.sin(t*.5)*.025}};
 }
 function blocked(x,z){
  let onBridge=Math.abs(z-8)<2.6||Math.abs(z+116)<2.6;
  if(Math.abs(x-riverX(z))<5.2&&!onBridge)return true;
  if(landmarks.some(l=>Math.hypot(x-l.x,z-l.z)<3))return true;
  for(let [cx,cz] of districts){
   for(let [bx,bz,s] of [[cx,cz-36,1.1],[cx-20,cz-22,.78],[cx+20,cz-22,.78]]){
    if(Math.abs(x-bx)<6.8*s+.35&&Math.abs(z-bz)<3.7*s+.35)return true;
   }
  }
  return ((x+20)/6.3)**2+((z-6)/4.3)**2<1||((x-128)/6.3)**2+((z-7)/4.3)**2<1;
 }
 return {ground:walkGround,createLandscape,character,portal,blocked};
}
