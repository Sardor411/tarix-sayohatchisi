// Screen-space lighting for the 3D world. The direct renderer remains available
// for devices without the required render-target support.
export function createCinematicRenderer(T,renderer,quality="ultra") {
 const size=new T.Vector2(),quadScene=new T.Scene(),quadCamera=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const floatOK=renderer.extensions.has("EXT_color_buffer_float");
 const target=new T.WebGLRenderTarget(1,1,{
  type:floatOK?T.HalfFloatType:T.UnsignedByteType,
  minFilter:T.LinearFilter,magFilter:T.LinearFilter,
  depthBuffer:true,stencilBuffer:false
 });
 target.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType);
 target.depthTexture.format=T.DepthFormat;
 target.samples=Math.min(quality==="ultra"?4:2,renderer.capabilities.maxSamples||0);
 const uniforms={
  sceneColor:{value:target.texture},sceneDepth:{value:target.depthTexture},
  inverseProjection:{value:new T.Matrix4()},pixel:{value:new T.Vector2(1,1)},
  projectionScale:{value:1},aoStrength:{value:quality==="ultra"?1.05:.7},
  glowStrength:{value:floatOK?(quality==="ultra"?.22:.12):0}
 };
 const shader=new T.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,
  vertexShader:`
   varying vec2 uvScreen;
   void main(){uvScreen=uv;gl_Position=vec4(position.xy,0.0,1.0);}
  `,fragmentShader:`
   uniform sampler2D sceneColor;
   uniform sampler2D sceneDepth;
   uniform mat4 inverseProjection;
   uniform vec2 pixel;
   uniform float projectionScale,aoStrength,glowStrength;
   varying vec2 uvScreen;
   vec3 viewPoint(vec2 uv,float d){
    vec4 p=inverseProjection*vec4(uv*2.0-1.0,d*2.0-1.0,1.0);
    return p.xyz/p.w;
   }
   float luminance(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
   void main(){
    vec2 uv=uvScreen;
    vec3 color=texture2D(sceneColor,uv).rgb;
    float depth=texture2D(sceneDepth,uv).x;
    vec3 p=viewPoint(uv,depth);
    if(depth<.99995){
     vec3 n=normalize(cross(dFdx(p),dFdy(p)));
     if(dot(n,-p)<0.0)n=-n;
     float radius=clamp(projectionScale*.65/max(-p.z,1.0),2.0,28.0);
     float occ=0.0;
     for(int i=0;i<12;i++){
      float a=float(i)*2.399963;
      float r=sqrt((float(i)+.5)/12.0);
      vec2 q=clamp(uv+vec2(cos(a),sin(a))*pixel*radius*r,vec2(0.001),vec2(.999));
      float d=texture2D(sceneDepth,q).x;
      vec3 delta=viewPoint(q,d)-p;
      float len=length(delta);
      float horizon=max(dot(n,delta/max(len,.0001))-.12,0.0);
      occ+=horizon*(1.0-smoothstep(.18,1.1,len));
     }
     color*=1.0-clamp(occ/12.0*aoStrength,0.0,.38);
    }
    vec3 glow=vec3(0.0);
    if(glowStrength>0.0){
     for(int i=0;i<12;i++){
      float a=float(i)*2.399963;
      float r=2.0+sqrt((float(i)+.5)/12.0)*9.0;
      vec3 s=texture2D(sceneColor,clamp(uv+vec2(cos(a),sin(a))*pixel*r,vec2(0.0),vec2(1.0))).rgb;
      glow+=s*max(luminance(s)-1.0,0.0)/max(luminance(s),.001);
     }
     color+=glow*(glowStrength/12.0);
    }
    gl_FragColor=vec4(color,1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }
  `});
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),shader);quad.frustumCulled=false;quadScene.add(quad);
 function render(scene,camera){
  renderer.getDrawingBufferSize(size);
  if(target.width!==size.x||target.height!==size.y){
   target.setSize(size.x,size.y);uniforms.pixel.value.set(1/size.x,1/size.y);
  }
  uniforms.inverseProjection.value.copy(camera.projectionMatrixInverse);
  uniforms.projectionScale.value=size.y*camera.projectionMatrix.elements[5]*.5;
  renderer.setRenderTarget(target);renderer.render(scene,camera);
  renderer.setRenderTarget(null);renderer.render(quadScene,quadCamera);
 }
 function dispose(){target.dispose();shader.dispose();quad.geometry.dispose()}
 return {render,dispose};
}
