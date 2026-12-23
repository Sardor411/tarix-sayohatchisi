// Original, non-weapon fantasy rivals for the history challenges.
export const guardianNames=["Xotira qo‘riqchisi","Dalil ruhi","Davr qo‘riqchisi"];
export function createGuardian(T,index){
 const colors=["#62cce1","#bc92ef","#efb96b"],c=colors[index];
 const root=new T.Group(),body=new T.Group();root.add(body);
 const stone=new T.MeshToonMaterial({color:["#435e70","#675479","#785b45"][index]});
 const crystal=new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.42,roughness:.22,metalness:.2});
 const gold=new T.MeshStandardMaterial({color:"#e6be76",roughness:.4,metalness:.4});
 function add(parent,geo,mat,x,y,z){let m=new T.Mesh(geo,mat);parent.add(m);m.position.set(x,y,z);m.castShadow=true;return m}
 let core=add(body,new T.OctahedronGeometry(.66,0),crystal,0,1.45,0);core.scale.y=1.3;
 let shell=add(body,new T.IcosahedronGeometry(.74,0),stone,0,1.5,0);shell.scale.set(1,.85,.7);
 let eye=add(body,new T.SphereGeometry(1,16,12),crystal,0,1.56,.47);eye.scale.set(.34,.17,.12);
 let pupil=add(body,new T.SphereGeometry(1,12,8),gold,0,1.56,.56);pupil.scale.set(.055,.13,.045);
 let crown=add(body,new T.TorusGeometry(.46,.065,8,24),gold,0,2.05,0);crown.rotation.x=Math.PI/2;
 let shards=[];
 for(let j=0;j<6;j++){
  let pivot=new T.Group();body.add(pivot);shards.push(pivot);
  let m=add(pivot,new T.OctahedronGeometry(.19,0),j%2?crystal:gold,0,0,0);m.scale.y=2.1;
 }
 let ring=add(root,new T.RingGeometry(.68,.74,40),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.56,side:T.DoubleSide,depthWrite:false}),0,.05,0);
 ring.rotation.x=-Math.PI/2;
 let visibility=1;
 return {root,animate(t,solved,active,angle){
  visibility+=((solved?0:1)-visibility)*.09;root.visible=visibility>.015;root.scale.setScalar(Math.max(.001,visibility));
  body.position.y=.15+Math.sin(t*2+index)*.13;body.rotation.y=Math.sin(t*.8+index)*.16;
  body.rotation.z=Math.sin(t*1.5+index)*.035;
  shards.forEach((p,j)=>{
   let a=t*.55+j*Math.PI/3+index;
   p.position.set(Math.cos(a)*.94,1.42+Math.sin(a*2)*.23,Math.sin(a)*.72);p.rotation.y=a;p.rotation.z=Math.sin(a)*.3;
  });
  ring.rotation.z=t*.3;ring.material.opacity=active?.75:.28;
  crystal.emissiveIntensity=active?.55+Math.sin(t*3)*.12:.19;
 }};
}
