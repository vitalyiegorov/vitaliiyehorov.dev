import * as T from 'three'
import {SPAN} from './ripples.js'
// Sky and sea share one description of the light, so the horizon has no seam.
export function sea(scene,mirror,clouds,renderer){
 // A tile of long soft waves: slopes in red and green, height in blue. Drawn once on the graphics card.
 const tile=new T.WebGLRenderTarget(512,512,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,depthBuffer:false,anisotropy:8})
 {
  const waves=[];let seed=9;const r=()=>(seed=seed*16807%2147483647)/2147483647
  for(let i=0;i<34;i++){const k=1+Math.floor(i/3.1),a=(r()-.5)*1.5;let x=Math.round(Math.sin(a)*k),y=Math.round(Math.cos(a)*k)||1;waves.push(`w(vec2(${x}.,${y}.),${(r()*6.283).toFixed(3)},${(1/Math.pow(k,1.25)).toFixed(4)});`)}
  const s=new T.Scene(),c=new T.OrthographicCamera(-1,1,1,-1,0,1)
  s.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 v;vec3 s=vec3(0.);
   void w(vec2 k,float p,float a){float q=dot(k,v)*6.2831853+p;s.z+=sin(q)*a;s.xy+=normalize(k)*cos(q)*a*sqrt(length(k));}
   void main(){${waves.join('')}gl_FragColor=vec4(s*.34,1.);}`})))
  renderer.setRenderTarget(tile);renderer.render(s,c);renderer.setRenderTarget(null)
 }
 const col=()=>({value:new T.Color()})
 const u={time:{value:0},map:{value:mirror.texture},clouds:{value:clouds},tile:{value:tile.texture},mirrorMatrix:{value:new T.Matrix4()},
  top:col(),low:col(),lit:col(),shade:col(),deep:col(),near:col(),far:col(),glow:col(),night:{value:0},sunAt:{value:-.42},turn:{value:0},stars:{value:0},
  touched:{value:null},touchOn:{value:0},centre:{value:new T.Vector2()},above:{value:0},
  shore:{value:Array.from({length:8},()=>new T.Vector4(0,0,0,0))},lean:{value:new Float32Array(8)}}
 const common=`
 uniform sampler2D clouds,tile,map,touched;uniform float time,night,sunAt,turn,stars,touchOn,above;uniform vec2 centre;
 uniform vec3 top,low,lit,shade,deep,near,far,glow;uniform vec4 shore[8];uniform float lean[8];uniform mat4 mirrorMatrix;
 varying vec3 at;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 vec3 air(vec3 d,float blur){
  float az=atan(d.x,-d.z)+turn,h=max(d.y,0.);
  vec3 c=mix(low,top,smoothstep(-.02,.34,h));
  vec2 q=vec2(az*.34+.62,.035+h*1.75);
  float l=dot(textureLod(clouds,q,blur).rgb,vec3(.2,.7,.1));
  float body=smoothstep(.0,.05,h)*(1.-smoothstep(.40,.62,h));
  vec3 cloud=mix(shade,lit,smoothstep(.42,.90,l));
  float there=smoothstep(.035,.16,abs(l-.70)+.11*(1.-smoothstep(.0,.30,h)));
  c=mix(c,cloud,there*body*.86);
  float s=az-sunAt;
  c+=glow*(.55*exp(-(s*s*7.+h*h*46.))+.28*exp(-(s*s*42.+(h-.085)*(h-.085)*150.)))*(1.-night*.85);
  c=mix(c,mix(low,lit,.35),.55*exp(-h*26.));
  return c;
 }`
 const dome=new T.Mesh(new T.SphereGeometry(180,32,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:u,vertexShader:'varying vec3 at;void main(){at=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
  fragmentShader:common+`void main(){vec3 d=normalize(at);vec3 c=air(d,0.);
   if(stars>.01&&d.y>.02){vec2 g=vec2(atan(d.x,-d.z)*46.,d.y*52.);vec2 id=floor(g);float r=hash(id);vec2 o=fract(g)-.5-(vec2(hash(id+7.),hash(id+13.))-.5)*.7;
    c+=vec3(.9,.95,1.)*step(.86,r)*smoothstep(.09,.0,length(o))*(.35+.65*fract(r*91.))*(.75+.25*sin(time*(1.+r*2.)+r*60.))*stars*smoothstep(.10,.32,d.y);}
   gl_FragColor=vec4(c,1.);}`}))
 dome.renderOrder=-10;dome.frustumCulled=false;scene.add(dome)
 const plane=new T.PlaneGeometry(1,1,1,1).rotateX(-Math.PI/2)
 const water=new T.Mesh(plane,new T.ShaderMaterial({uniforms:u,vertexShader:'varying vec3 at;void main(){vec4 w=modelMatrix*vec4(position,1.);at=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:common+`
  void main(){
   vec3 to=cameraPosition-at;float dist=length(to);vec3 V=to/dist;float up=clamp(V.y,0.,1.);
   vec2 p=at.xz;float t=time;
   // long swell, waves, small chop. The far ones melt into a sheen through the tile's own mip levels.
   vec3 w1=texture2D(tile,p*vec2(.022,.056)+vec2(.0035,-.010)*t).rgb;
   vec3 w2=texture2D(tile,mat2(.94,.34,-.34,.94)*p*vec2(.040,.150)+vec2(-.007,-.019)*t).rgb;
   vec3 w3=texture2D(tile,mat2(.87,-.5,.5,.87)*p*vec2(.19,.30)+vec2(.017,-.034)*t).rgb;
   float calm=1./(1.+dist*.022);
   vec2 slope=w1.xy*.95+w2.xy*.62+w3.xy*.26*calm;
   float height=w1.z+.5*w2.z;
   // the visitor's own waves
   vec2 q=(p-centre)/${SPAN}.+.5;q.y=1.-q.y;vec2 rip=vec2(0.);float lift=0.;
   if(touchOn>.5&&q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){
    float e=1.4/320.;float hx=texture2D(touched,q+vec2(e,0.)).r-texture2D(touched,q-vec2(e,0.)).r,hy=texture2D(touched,q+vec2(0.,e)).r-texture2D(touched,q-vec2(0.,e)).r;
    rip=vec2(hx,-hy);lift=texture2D(touched,q).r;
   }
   vec4 m=mirrorMatrix*vec4(at,1.);vec2 uv=m.xy/m.w;
   // one metre on the water in screen units, so the bend keeps its true perspective
   float metre=1.35/m.w;
   vec2 bend=slope*vec2(.016,.040)+rip*vec2(1.0,2.0);
   vec2 r=uv+bend*metre*mix(1.,.55,above);
   vec2 step1=vec2(.0,.0009);
   float lod=mix(.0,.45,smoothstep(16.,40.,dist));
   vec2 lo=vec2(.002),hi=vec2(.998);
   vec4 seen=.36*textureLod(map,clamp(r,lo,hi),lod)+.22*(textureLod(map,clamp(r+step1,lo,hi),lod)+textureLod(map,clamp(r-step1,lo,hi),lod))+.10*(textureLod(map,clamp(r+step1*2.3,lo,hi),lod+.9)+textureLod(map,clamp(r-step1*2.3,lo,hi),lod+.9));
   vec3 R=reflect(-V,normalize(vec3(-slope.x*.10-rip.x*2.,1.,-slope.y*.17-rip.y*2.)));R.y=abs(R.y)+.012;
   vec3 mirrored=air(normalize(R),2.5);
   float F=.06+.94*pow(1.-up,4.2);
   float face=dot(slope,normalize(vec2(.25,.97)));
   vec3 body=mix(deep,near,clamp(.40+face*.34+height*.16+lift*1.5,0.,1.)*smoothstep(1.4,.25,up*2.6));
   body=mix(body,deep,.35*smoothstep(26.,12.,dist)*(1.-above));
   vec3 c=mix(body,mirrored,clamp(F*(.92-.10*face),0.,.93)*mix(1.,.25,above));
   c=mix(c,far,.30*smoothstep(26.,90.,dist)*(1.-above));
   float keep=mix(.95,.80,smoothstep(.05,.42,up));
   c=mix(c,seen.rgb/max(seen.a,.0001)*mix(vec3(.90,.95,1.),vec3(1.),.35)+body*.05,clamp(seen.a,0.,1.)*keep);
   // sheen: long, thin, calm strokes of the sky's light on wave shoulders
   float az=atan(-V.x,V.z)+turn-sunAt;
   float path=exp(-az*az*13.);
   float shoulder=w2.y*.62+w1.y*.55+w3.y*.34;
   float wdt=fwidth(shoulder)+.05;
   float stroke=smoothstep(.12,1.25,shoulder);stroke*=stroke*(1.6-.6*stroke);
   float fine=smoothstep(.30,1.05+wdt,w3.y*.72+w2.y*.52);
   float away=smoothstep(14.,46.,dist);c+=glow*stroke*(.05+.58*path)*mix(.20,1.,away)*pow(1.-above,4.)*mix(1.,.35,seen.a);
   c+=glow*fine*path*mix(.22,.95,smoothstep(16.,60.,dist))*pow(1.-above,4.)*(1.-night*.4)*(1.-seen.a*.55);
   c=mix(c,mix(near,lit,.35),(1.-stroke)*.05);
   // touched water: the near side of each ring catches the sky, the far side shows the deep
   float ring=dot(rip,normalize(vec2(-.35,.94)));
   c+=mix(lit,glow,.4)*smoothstep(.002,.060,ring)*.42;c*=1.-.30*smoothstep(.002,.060,-ring);
   // foam where the sea meets things: a thin broken line and a softer second one that breathes out
   float foam=0.;float n=w3.z*.6+w2.z*.5;float grain=texture2D(tile,p*vec2(.71,.83)+vec2(.02,-.03)*t).z;
   for(int i=0;i<8;i++){vec4 s=shore[i];if(s.z<=0.)continue;
    vec2 d=p-s.xy;float cs=cos(lean[i]),sn=sin(lean[i]);d=vec2(cs*d.x-sn*d.y,sn*d.x+cs*d.y);
    float k=length(d/s.zw);float e=(k-1.)*min(s.z,s.w)/max(.35,length(d/s.zw/s.zw)*min(s.z,s.w)/max(k,.001));
    float breathe=.5+.5*sin(t*.7+d.x*.6+float(i));
    foam=max(foam,(1.-smoothstep(.02,.17+.08*n,abs(e-.06-.05*n)))*(.80+.2*grain));
    foam=max(foam,(1.-smoothstep(.0,.10,abs(e-.42-.16*breathe-.13*n)))*smoothstep(-.15,.5,n+grain*.7)*.55*(1.-breathe*.6));
    c*=1.-.34*exp(-max(e,0.)*2.6)*step(1.,k);
   }
   c=mix(c,mix(lit,vec3(1.),.45)*(1.-.45*night),clamp(foam,0.,1.)*.88);
   // the last metres before the horizon are air
   c=mix(c,air(normalize(vec3(-V.x,.004,-V.z)),1.5),.85*smoothstep(.030,.004,V.y));
   gl_FragColor=vec4(c,1.);
  }`}))
 water.scale.set(4000,1,4000);water.frustumCulled=false;water.renderOrder=-5;scene.add(water)
 return {dome,water,u}
}
// A wake: a flat ribbon behind a hull, foam that thins out and spreads. Lies a finger above the water.
export function wake(uniforms){
 const geo=new T.PlaneGeometry(1,1,1,1).rotateX(-Math.PI/2).translate(-.5,0,0)
 const make=()=>new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,uniforms:{time:uniforms.time,tile:uniforms.tile,lit:uniforms.lit,night:uniforms.night,shape:{value:new T.Vector4(.16,1,8,3)}},
  vertexShader:'varying vec2 v;void main(){v=vec2(-position.x,position.z*2.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform sampler2D tile;uniform float time,night;uniform vec3 lit;uniform vec4 shape;varying vec2 v;
  void main(){
   vec2 q=vec2(v.x*shape.z,v.y*shape.w);
   float a=texture2D(tile,vec2(q.x*.17-time*.10,q.y*.21)).z,b=texture2D(tile,vec2(q.x*.43-time*.16,q.y*.47+a*.05)).z;
   float arm=mix(shape.x,.86,pow(v.x,.62));float y=abs(v.y)+a*.05;
   float line=(1.-smoothstep(.0,.05+.13*v.x,abs(y-arm)))*(1.-v.x*.7);
   float inside=(1.-smoothstep(arm*.55,arm,y))*(1.-smoothstep(.0,.62,v.x));
   float churn=smoothstep(-.18,.55,b*.8+a*.5+(line*1.5+inside*.75)-.55-v.x*.55);
   float al=churn*max(line,inside*.8)*(1.-smoothstep(.7,1.,v.x))*smoothstep(.0,.02,v.x);
   gl_FragColor=vec4(mix(lit,vec3(1.),.5)*(1.-.4*night),al*.85*shape.y);}`})
 return (parent,length,width,from=.16,strength=1)=>{const m=new T.Mesh(geo,make());m.material.uniforms.shape.value.set(from,strength,length,width/2);m.scale.set(length,1,width);m.position.y=.02;m.layers.set(1);m.userData.flat=true;parent.add(m);return m}
}
