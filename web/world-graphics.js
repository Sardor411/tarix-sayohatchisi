// Procedural materials and vegetation for the outdoor scene.
export function terrainPaint(T,style="silk") {
 const canvas=document.createElement("canvas");canvas.width=canvas.height=512;
 const c=canvas.getContext("2d");
 if(!c.createImageData){c.fillStyle="#91a65e";c.fillRect(0,0,512,512)}
 else {
  let seed=8241;
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  const grids=[8,16,32,64,128].map(n=>({n,data:Float32Array.from({length:n*n},rand)}));
  function sample(g,x,y){
   let a=x*g.n/512,b=y*g.n/512,i=Math.floor(a),j=Math.floor(b),u=a-i,v=b-j;
   u=u*u*(3-2*u);v=v*v*(3-2*v);
   let at=(p,q)=>g.data[(q%g.n)*g.n+p%g.n];
   return (at(i,j)*(1-u)+at(i+1,j)*u)*(1-v)+(at(i,j+1)*(1-u)+at(i+1,j+1)*u)*v;
  }
  const im=c.createImageData(512,512);
  const palette=style==="nile"?[151,124,77,66,62,44]:style==="classic"?[107,125,69,71,59,40]:[91,125,65,72,63,43];
  for(let y=0;y<512;y++)for(let x=0;x<512;x++){
   let n=sample(grids[0],x,y)*.42+sample(grids[1],x,y)*.25+sample(grids[2],x,y)*.17+
    sample(grids[3],x,y)*.10+sample(grids[4],x,y)*.06;
   let grain=(rand()-.5)*9,k=(y*512+x)*4;
   im.data[k]=palette[0]+n*palette[3]+grain;im.data[k+1]=palette[1]+n*palette[4]+grain;im.data[k+2]=palette[2]+n*palette[5]+grain;im.data[k+3]=255;
  }
  c.putImageData(im,0,0);
  for(let i=0;i<29000;i++){
   let x=rand()*512,y=rand()*512;
   c.fillStyle=style==="nile"?(i%2?"#bda36e88":"#89744788"):(i%3===0?"#b7c78288":i%3===1?"#526f4288":"#88a65a99");
   c.fillRect(x,y,.7+rand()*1.2,1+rand()*2.2);
  }
 }
 let t=new T.CanvasTexture(canvas);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(26,26);
 t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;
}

export function movingWater(T,geometry) {
 const uniforms={uTime:{value:0},deep:{value:new T.Color("#287b91")},shallow:{value:new T.Color("#6eb7ba")},skyTint:{value:new T.Color("#a6d8e7")}};
 const material=new T.ShaderMaterial({uniforms,side:T.DoubleSide,vertexShader:`
  varying vec3 p;
  void main(){vec4 world=modelMatrix*vec4(position,1.0);p=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}
 `,fragmentShader:`
  uniform float uTime;uniform vec3 deep;uniform vec3 shallow;uniform vec3 skyTint;varying vec3 p;
  void main(){
   float a=p.x*2.3+p.z*1.1+uTime*1.5;
   float b=p.x*4.7-p.z*2.8-uTime*1.9;
   vec3 n=normalize(vec3(sin(a)*.09+sin(b)*.035,1.0,cos(a*.83)*.07+cos(b)*.04));
   vec3 viewDir=normalize(cameraPosition-p);
   float fres=pow(1.0-max(dot(n,viewDir),0.0),3.0);
   float glint=pow(max(dot(reflect(-normalize(vec3(.45,.8,.3)),n),viewDir),0.0),75.0);
   vec3 col=mix(deep,shallow,.35+.12*sin(a*.45)+.08*cos(b*.32));
   col=mix(col,skyTint,fres*.72)+vec3(1.0,.88,.63)*glint*.75;
   float dist=length(cameraPosition-p);col=mix(col,skyTint,1.0-exp(-dist*dist*.000018));
   gl_FragColor=vec4(col,1.0);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }
 `});
 return {mesh:new T.Mesh(geometry,material),tick:t=>uniforms.uTime.value=t};
}

export function meadowGrass(T,points) {
 const verts=[],colors=[];
 for(let b=0;b<5;b++){
  let a=b*2.39996,x=Math.cos(a)*.12,z=Math.sin(a)*.12,dx=Math.cos(a+1.57)*.035,dz=Math.sin(a+1.57)*.035;
  verts.push(x-dx,0,z-dz,x+dx,0,z+dz,x*1.65,.32+(b%3)*.075,z*1.65);
  colors.push(.42,.57,.32,.42,.57,.32,.88,.98,.65);
 }
 let geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(verts,3));
 geo.setAttribute("color",new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
 let clock={value:0},mat=new T.MeshLambertMaterial({color:"#a5bd70",vertexColors:true,side:T.DoubleSide});
 mat.onBeforeCompile=shader=>{
  shader.uniforms.uGrassTime=clock;
  shader.vertexShader="uniform float uGrassTime;\n"+shader.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   float wind=sin(instanceMatrix[3].x*.38+instanceMatrix[3].z*.23+uGrassTime*1.8);
   transformed.x+=wind*position.y*position.y*.32;
  `);
 };
 const m=new T.InstancedMesh(geo,mat,points.length),dummy=new T.Object3D();
 points.forEach(([x,y,z,s],i)=>{dummy.position.set(x,y,z);dummy.scale.setScalar(s);dummy.rotation.y=i*2.399;dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)});
 m.instanceMatrix.needsUpdate=true;m.receiveShadow=true;
 return {mesh:m,tick:t=>clock.value=t};
}
