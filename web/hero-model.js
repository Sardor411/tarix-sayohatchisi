// Articulated, cel-shaded travelers. All clothing and hair are 3D geometry.
export function createTraveler(T,kind,photo="") {
 const root=new T.Group(),body=new T.Group();root.add(body);
 const palettes=[
  ["#286b86","#63b6ba","#e7bc70","#493b45"],
  ["#73508b","#b49acb","#edca85","#443548"],
  ["#a14d40","#df8962","#ecc47e","#594238"],
  ["#286b91","#7bcede","#f2ca79","#543d38"]
 ];
 const [coat,trim,gold,hair]=palettes[kind],skin="#e7b58d",dark="#283447";
 const materials=new Map();
 function mat(c){if(!materials.has(c))materials.set(c,new T.MeshToonMaterial({color:c,side:T.DoubleSide}));return materials.get(c)}
 function group(p,x=0,y=0,z=0){let g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
 function mesh(p,geo,c,x,y,z){let m=new T.Mesh(geo,typeof c==="string"?mat(c):c);p.add(m);m.position.set(x,y,z);m.castShadow=true;return m}
 function oval(p,c,x,y,z,a,b,d){let m=mesh(p,new T.SphereGeometry(1,16,12),c,x,y,z);m.scale.set(a,b,d);return m}
 function block(p,c,x,y,z,a,b,d){return mesh(p,new T.BoxGeometry(a,b,d),c,x,y,z)}
 function loft(p,c,rings){
  let v=[],idx=[],n=20;
  rings.forEach(([y,rx,rz,offset=0],j)=>{
   for(let i=0;i<n;i++){
    let a=i/n*Math.PI*2;v.push(Math.cos(a)*rx,y,offset+Math.sin(a)*rz);
    if(j){let k=j*n+i,q=j*n+(i+1)%n;idx.push(k-n,q-n,k,q-n,q,k)}
   }
  });
  let g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(v,3));g.setIndex(idx);g.computeVertexNormals();return mesh(p,g,c,0,0,0);
 }
 function line(p,c,pts,r){
  let curve=new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q)));
  return mesh(p,new T.TubeGeometry(curve,12,r,6,false),c,0,0,0);
 }
 let legs=[],arms=[];
 for(let side of [-1,1]){
  let hip=group(body,side*.145,.91,0),knee=group(hip,0,-.43,0);
  loft(hip,dark,[[-.44,.105,.11],[-.15,.135,.14],[0,.14,.15]]);
  oval(knee,dark,0,0,0,.11,.11,.11);
  loft(knee,"#44566b",[[-.43,.085,.085],[-.24,.11,.105],[-.07,.125,.12]]);
  loft(knee,gold,[[-.11,.128,.122],[-.075,.13,.124]]);
  oval(knee,"#374354",0,-.42,.07,.105,.09,.21);
  legs.push({hip,knee});
  let shoulder=group(body,side*.34,1.48,0),elbow=group(shoulder,0,-.3,0);
  oval(shoulder,trim,0,-.045,0,.155,.15,.16);
  loft(shoulder,coat,[[-.31,.095,.1],[-.12,.13,.14],[-.04,.13,.14]]);
  oval(elbow,coat,0,0,0,.095,.095,.095);
  loft(elbow,trim,[[-.27,.085,.085],[-.04,.105,.105]]);
  loft(elbow,gold,[[-.25,.093,.093],[-.22,.096,.096]]);
  oval(elbow,skin,0,-.32,.01,.084,.11,.078);
  arms.push({shoulder,elbow});
 }
 loft(body,coat,[[.82,.32,.22],[.96,.28,.19],[1.19,.245,.17],[1.43,.33,.19],[1.51,.22,.15]]);
 loft(body,gold,[[.91,.304,.205],[.96,.297,.203]]);
 loft(body,trim,[[1.46,.28,.17],[1.58,.18,.14]]);
 block(body,gold,0,.95,.205,.12,.09,.045);
 line(body,gold,[[-.22,1.45,.12],[-.12,1.29,.17],[0,1.14,.17],[.2,.99,.12]],.022);
 line(body,gold,[[.22,1.45,.12],[.12,1.29,.17],[0,1.14,.17]],.018);
 oval(body,gold,0,1.34,.185,.065,.08,.035);
 oval(body,trim,0,1.34,.214,.035,.05,.02);
 let cape=group(body,0,1.48,-.16);
 loft(cape,coat,[[-.79,.36,.04,-.22],[-.5,.31,.06,-.15],[-.1,.29,.08,-.04],[0,.24,.07,0]]);
 line(cape,gold,[[-.31,-.76,-.22],[0,-.8,-.26],[.31,-.76,-.22]],.018);
 let scarf=group(body,0,1.56,-.16);
 loft(body,trim,[[1.5,.19,.16],[1.63,.17,.15]]);
 block(scarf,trim,0,-.25,-.12,.16,.5,.045);
 block(scarf,gold,0,-.48,-.12,.16,.035,.05);
 let head=group(body,0,1.64,0);
 oval(head,skin,0,.22,0,.225,.27,.21);
 for(let side of [-1,1]){
  oval(head,skin,side*.22,.2,0,.05,.08,.05);
  let eye=oval(head,"#fff0da",side*.092,.225,.182,.078,.083,.036);eye.rotation.y=side*.26;
  oval(head,"#446f83",side*.093,.22,.209,.043,.065,.022);
  oval(head,"#253044",side*.093,.22,.223,.021,.047,.014);
  oval(head,"#ffffff",side*.093-.012,.246,.234,.012,.016,.01);
  line(head,hair,[[side*.04,.31,.195],[side*.1,.325,.19],[side*.16,.305,.17]],.015);
 }
 oval(head,skin,0,.18,.208,.033,.045,.038);
 oval(head,"#a76658",0,.115,.185,.045,.013,.015);
 oval(head,hair,0,.34,-.045,.237,.22,.23);
 for(let i=0;i<7;i++){
  let x=(i-3)*.058,m=oval(head,hair,x,.36-Math.abs(x)*.18,.16-Math.abs(x)*.15,.071,.14,.064);
  m.rotation.z=-.38;
 }
 for(let side of [-1,1]){
  let lock=oval(head,hair,side*.19,.17,-.08,.065,.22,.11);lock.rotation.z=side*.16;
 }
 let tail=group(head,0,.25,-.21);
 oval(tail,gold,0,0,0,.11,.08,.08);
 oval(tail,hair,0,-.16,-.06,.105,.22,.11);
 if(kind!==3){
  oval(head,coat,0,.48,-.025,.23,.1,.22);
  loft(head,gold,[[.43,.226,.21,-.025],[.46,.225,.21,-.025]]);
 }
 if(photo&&kind===3)new T.TextureLoader().load(photo,tex=>{
  tex.colorSpace=T.SRGBColorSpace;
  mesh(head,new T.PlaneGeometry(.24,.24),new T.MeshBasicMaterial({map:tex}),0,.21,.225);
 },undefined,()=>{});
 const shadow=mesh(root,new T.CircleGeometry(1,24),new T.MeshBasicMaterial({color:"#26352e",transparent:true,opacity:.23,depthWrite:false,side:T.DoubleSide}),0,.035,0);
 shadow.rotation.x=-Math.PI/2;shadow.scale.set(.37,.24,1);shadow.castShadow=false;
 let wings=[];
 if(kind===3)for(let side of [-1,1]){
  let wing=group(body,side*.12,1.48,-.23);wings.push(wing);
  let vertices=[0,0,0, side*.65,.35,-.14, side*1.65,.14,-.32, side*1.28,-.16,-.32, side*.55,-.32,-.19];
  let geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(vertices,3));
  geo.setIndex([0,1,4,1,3,4,1,2,3]);geo.computeVertexNormals();mesh(wing,geo,trim,0,0,0);
  line(wing,gold,[[0,0,0],[side*.65,.35,-.14],[side*1.65,.14,-.32]],.028);
  for(let j=0;j<4;j++){
   let x=.35+j*.26;
   line(wing,gold,[[side*x,.13,-.15],[side*(x+.1),-.2+j*.06,-.24]],.012);
  }
  wing.visible=false;
 }
 return {root,animate(t,moving,gliding=false){
  let phase=t*9,w=moving?Math.sin(phase)*.85:0;
  legs.forEach(({hip,knee},i)=>{let q=i?-w:w;hip.rotation.x=q;knee.rotation.x=moving?Math.max(0,-q)*.85:0});
  arms.forEach(({shoulder,elbow},i)=>{shoulder.rotation.x=(i?1:-1)*w*.8;shoulder.rotation.z=gliding?(i?1:-1)*1.05:0;elbow.rotation.x=-.18-Math.abs(w)*.17});
  body.position.y=moving?Math.abs(Math.sin(phase))*.045:Math.sin(t*2)*.012;
  body.rotation.z=moving?Math.sin(phase)*.045:0;
  body.rotation.x=gliding?.18:0;
  cape.rotation.x=.12+(moving?.28:0)+Math.sin(t*4)*.06;
  scarf.rotation.x=.3+(moving?.5:0)+Math.sin(t*5)*.13;
  tail.rotation.z=Math.sin(t*4)*.09;
  wings.forEach((wing,i)=>{wing.visible=gliding;wing.rotation.z=(i?1:-1)*Math.sin(t*2)*.035});
 }};
}
