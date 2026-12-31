import * as T from 'three'
// The touched sea: a small wave equation on the water's own plane, 26 by 26 metres from the stop towards the visitor. Red is the height,
// green the height one step ago. It sleeps until somebody touches the water, and again once the last wave has died.
export const SPAN=26
export function ripples(renderer){
 const N=320,opt={type:T.HalfFloatType,format:T.RGBAFormat,depthBuffer:false,magFilter:T.LinearFilter,minFilter:T.LinearFilter,wrapS:T.ClampToEdgeWrapping,wrapT:T.ClampToEdgeWrapping}
 let a=new T.WebGLRenderTarget(N,N,opt),b=new T.WebGLRenderTarget(N,N,opt)
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const u={map:{value:null},from:{value:new T.Vector2()},to:{value:new T.Vector2()},push:{value:0},wide:{value:.4}}
 const m=new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
  uniform sampler2D map;uniform vec2 from,to;uniform float push,wide;varying vec2 v;
  void main(){
   float e=1./${N}.;vec4 c=texture2D(map,v);
   float n=texture2D(map,v+vec2(e,0.)).r+texture2D(map,v-vec2(e,0.)).r+texture2D(map,v+vec2(0.,e)).r+texture2D(map,v-vec2(0.,e)).r;
   float d=texture2D(map,v+e).r+texture2D(map,v-e).r+texture2D(map,v+vec2(e,-e)).r+texture2D(map,v+vec2(-e,e)).r;
   float lap=(4.*n+d-20.*c.r)/6.;
   float h=c.r+(c.r-c.g)*.9915+lap*.235;
   vec2 q=(v-.5)*${SPAN}.,ab=to-from;float k=clamp(dot(q-from,ab)/max(dot(ab,ab),1e-5),0.,1.);
   float r=length(q-from-ab*k)/wide;
   h-=push*(1.-1.0*r*r)*exp(-r*r);
   vec2 s=smoothstep(vec2(.5),vec2(.40),abs(v-.5));h*=mix(.9,1.,s.x*s.y);
   gl_FragColor=vec4(h*.9992,c.r,0.,1.);
  }`})
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),m);quad.frustumCulled=false;scene.add(quad)
 let awake=0,rest=0,queue=[]
 const clear=()=>{const old=renderer.getRenderTarget();for(const t of [a,b]){renderer.setRenderTarget(t);renderer.setClearColor(0,1);renderer.clear()}renderer.setRenderTarget(old);awake=0;queue=[]}
 function pass(){m.uniforms.map.value=a.texture;renderer.setRenderTarget(b);renderer.render(scene,cam);[a,b]=[b,a]}
 return {
  get map(){return a.texture},get awake(){return awake>0},clear,
  // x, z in metres from the stop
  touch(x0,z0,x1,z1,strength,wide=.42){queue.push([x0,z0,x1,z1,strength,wide]);if(queue.length>12)queue.shift();awake=9},
  step(dt){
   if(awake<=0)return
   awake-=dt;rest=Math.min(rest+dt,.05)
   const old=renderer.getRenderTarget()
   while(rest>=1/75){
    rest-=1/75
    const q=queue.shift()
    if(q){u.from.value.set(q[0],-q[1]);u.to.value.set(q[2],-q[3]);u.push.value=q[4];u.wide.value=q[5]}else u.push.value=0
    pass()
   }
   renderer.setRenderTarget(old)
   if(awake<=0)clear()
  }
 }
}
