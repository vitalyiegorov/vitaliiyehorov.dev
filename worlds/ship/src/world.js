import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import {clone as copy} from 'three/examples/jsm/utils/SkeletonUtils.js'
import {paint,room,shared} from './paint.js'
import {sea} from './sea.js'
import {ripples,SPAN} from './ripples.js'
import {places,clamp,ease,mix} from './places.js'
import {blend,mixed} from './light.js'
import {stops} from './stops.js'
import {pace} from '../../shared/pace.js'
import {lean} from '../../shared/lean.js'
import {early} from '../../shared/early.js'
lean(T.Object3D)
const FOV=34,TAN=Math.tan(FOV*Math.PI/360),frame=()=>new Promise(k=>document.hidden?setTimeout(k,16):requestAnimationFrame(k))
export async function create(canvas,s){
 const pixels=pace()
 const here=f=>new URL(f+new URL(import.meta.url).search,document.baseURI).href
 const gl=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder),tex=new T.TextureLoader()
 const files=Promise.all([...['set','budgie','pony','jointlens','trustme','branch'].map(async n=>gl.parseAsync(await early(n+'.glb'+new URL(import.meta.url).search),'')),...['ao','clouds','coast'].map(n=>tex.loadAsync(here(n+'.webp'))),document.fonts.load('700 90px Label'),document.fonts.load('700 90px Stencil')])
 const r=new T.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'high-performance'})
 r.debug.checkShaderErrors=s.debug===true;r.autoClear=false;r.toneMapping=T.NoToneMapping;r.outputColorSpace=T.LinearSRGBColorSpace
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.shadowMap.autoUpdate=false
 const [set,budgie,pony,joint,trust,branch,ao,clouds,coast]=await files
 ao.flipY=false;ao.anisotropy=4;clouds.wrapS=T.MirroredRepeatWrapping;clouds.generateMipmaps=true;clouds.minFilter=T.LinearMipmapLinearFilter;coast.colorSpace=T.SRGBColorSpace;shared.ao.value=ao
 await frame()
 const scene=new T.Scene();scene.environment=room(r);await frame()
 const camera=new T.PerspectiveCamera(FOV,1,1,420);camera.layers.enable(1)
 const below=new T.PerspectiveCamera(FOV,1,1,420);below.layers.enable(2);below.matrixAutoUpdate=false
 const screen=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4}),mirror=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 const {dome,water,u}=sea(scene,mirror,clouds,r);dome.layers.set(1);water.layers.set(1)
 const wet=ripples(r);await frame()
 const key=new T.DirectionalLight(0xffffff,3),fill=new T.HemisphereLight(0xffffff,0xffffff,1);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.normalBias=.035;key.shadow.bias=-.0004;key.shadow.radius=2.2
 Object.assign(key.shadow.camera,{left:-10,right:10,top:9.5,bottom:-9.5,near:1,far:44});scene.add(key,key.target,fill);key.layers.enableAll();fill.layers.enableAll()

 // ---- materials the places share
 const dot=()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),q=g.createRadialGradient(64,64,0,64,64,64);for(const [a,b] of [[0,1],[.12,.62],[.3,.24],[.6,.06],[1,0]])q.addColorStop(a,`rgba(255,255,255,${b})`);g.fillStyle=q;g.fillRect(0,0,128,128);return new T.CanvasTexture(c)}
 const fade=(geo,f)=>{const p=geo.attributes.position,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++)c.fill(f(p.getX(i),p.getY(i),p.getZ(i)),i*3,i*3+3);geo.setAttribute('color',new T.BufferAttribute(c,3));return geo}
 const add={transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}
 const mats={paint:paint(),paintIn:paint(),rope:paint({transparent:true,userData:{fade:{value:new T.Vector2(3,5)}}}),paintCut:paint({transparent:true,userData:{fade:{value:new T.Vector2(4.3,4.42)}}}),glow:new T.SpriteMaterial({map:dot(),...add}),
  glass:Object.assign(new T.MeshStandardMaterial({color:0x2f9c8c,roughness:.04,metalness:0,transparent:true,envMapIntensity:2.2,depthWrite:false}),{onBeforeCompile:c=>{c.fragmentShader=c.fragmentShader.replace('#include <opaque_fragment>','float rimE=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.7);diffuseColor.a=clamp(.20+.75*rimE+dot(reflectedLight.directSpecular+reflectedLight.indirectSpecular,vec3(.5)),0.,1.);\n#include <opaque_fragment>')},customProgramCacheKey:()=>'glass'}),
  lines:new T.MeshBasicMaterial({color:0xffffff}),veil:new T.MeshBasicMaterial({color:0x4fc4e6,...add,opacity:.10}),lampIn:new T.MeshBasicMaterial(),
  cone:new T.MeshBasicMaterial({vertexColors:true,...add,side:T.DoubleSide,opacity:.3}),beam:new T.MeshBasicMaterial({vertexColors:true,...add,side:T.DoubleSide,color:0xffd79a}),
  coneGeo:fade(new T.CylinderGeometry(.13,.62,1,36,8,true).translate(0,-.5,0),(x,y)=>Math.pow(1+y,1.7)),
  beamGeo:fade((()=>{const a=[],L=11;for(let q=0;q<4;q++){const t=q*Math.PI/4,cy=Math.cos(t),sz=Math.sin(t);for(let i=0;i<10;i++){const x0=i/10,x1=(i+1)/10,w=k=>.16+k*.85;for(const s of [-1,1])for(const [x,e] of [[x0,0],[x1,0],[x1,s],[x0,0],[x1,s],[x0,s]])a.push(x*L,e*w(x)*cy,e*w(x)*sz)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));return g})(),(x,y,z)=>Math.pow(1-x/11,2)*.62*(Math.hypot(y,z)>1e-4?0:1)),
  sparks:new T.ShaderMaterial({...add,uniforms:{time:{value:0},size:{value:1},show:{value:1},floorAt:{value:-2}},vertexShader:`uniform float time,size,show,floorAt;varying vec3 c;varying float a;
   void main(){float gold=step(1.,position.z),r=fract(position.z);float d=position.y;vec3 p=vec3(position.x+.05*sin(time*.6+r*40.+d),.0,d+.06*sin(time*.5+r*70.));
    float tw=.55+.45*sin(time*(.7+r*1.9)+r*90.);c=mix(mix(vec3(.45,.72,1.),vec3(.95,.98,1.),r),vec3(1.7,1.02,.30),gold);a=(mix(.38,1.25,gold)*tw+.12)*show*smoothstep(18.,11.,d);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);a*=smoothstep(floorAt,floorAt+.2,gl_Position.y/gl_Position.w);gl_PointSize=size*mix(.029+.018*r,.050,gold)/gl_Position.w*show;}`,
   fragmentShader:'varying vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*a*smoothstep(1.,.15,d)*1.5,1.);}'})}
 const inkMat=new T.MeshStandardMaterial({transparent:true,roughness:.7,polygonOffset:true,polygonOffsetFactor:-1}),labels={}
 const label=(text,ink,size=190)=>{const id=text+ink+size;labels[id]??=(()=>{const c=document.createElement('canvas');c.width=768;c.height=256;const g=c.getContext('2d');g.fillStyle=ink?'#173343':'#fff3da';g.textAlign='center';g.textBaseline='middle';let z=size;g.font=`700 ${z}px Label`;z*=Math.min(1,720/g.measureText(text).width);g.font=`700 ${z}px Label`;g.fillText(text,384,134);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=inkMat.clone();m.map=t;return m})();const m=new T.Mesh(plate,labels[id]);m.renderOrder=2;return m}
 const plate=new T.PlaneGeometry(1,1)

 // ---- the four textured heroes: one plain material family, own clock per copy
 const hero=(g,talk,tidy=()=>{})=>{
  const known=new Map()
  g.scene.traverse(o=>{if(!o.isMesh)return;const conv=m=>{if(!known.has(m)){const n=new T.MeshStandardMaterial();T.MeshStandardMaterial.prototype.copy.call(n,m);n.envMapIntensity=1.15;if(m.clearcoat>0)n.roughness=Math.min(n.roughness,.22);n.aoMapIntensity=.7;known.set(m,n)}return known.get(m)};o.material=Array.isArray(o.material)?o.material.map(conv):conv(o.material)})
  return {take(full){const group=new T.Group(),o=copy(g.scene);tidy(o,full);group.add(o);o.traverse(c=>{if(c.isMesh){c.castShadow=c.receiveShadow=true;c.frustumCulled=false}})
   const mixer=new T.AnimationMixer(o),act=Object.fromEntries(g.animations.map(a=>{const x=mixer.clipAction(a);x.play();x.paused=true;return [a.name,x]}))
   return {group,live(t,tap){talk(act,t,tap);mixer.update(0)}}}}
 }
 const at=(a,time,w=1)=>{a.time=clamp(time,0,a.getClip().duration-.001);a.setEffectiveWeight(w)}
 const blink=(a,t)=>{const d=a.getClip().duration;at(a,Math.max(0,(t%4.3)-4.3+d))}
 const heroes={
  branch:hero(branch,()=>{}),
  budgie:hero(budgie,(a,t,tap)=>{const d=a.sing.getClip().duration,k=t%9;at(a.sing,tap<d?tap:k<d?k:0);blink(a.blink,t)},o=>{o.updateMatrixWorld(true);const b=new T.Box3().setFromObject(o.getObjectByName('feet')),c=b.getCenter(new T.Vector3());o.position.sub(c.setY(b.min.y+.012))}),
  pony:hero(pony,(a,t,tap)=>{const d=a.beat.getClip().duration,b=a.breathe.getClip().duration,w=tap<d?Math.sin(Math.PI*clamp(tap/d))**.5:0;at(a.beat,tap<d?tap:0,w);at(a.breathe,t%b,1-w);blink(a.blink,t)},(o,full)=>{if(!full)for(const n of ['hedge','leaves','blossoms']){const x=o.getObjectByName(n);x?.removeFromParent()}}),
  jointlens:hero(joint,(a,t,tap)=>{for(const n in a){const d=a[n].getClip().duration;at(a[n],t%d)}}),
  trustme:hero(trust,(a,t,tap)=>{for(const n in a){const d=a[n].getClip().duration;at(a[n],t%d)}})
 }
 const named={};set.scene.traverse(o=>{if(o.isMesh)named[o.name]=o})
 await frame()
 const land=await places({set:named,heroes,mats,uniforms:u,label});scene.add(land.root)
 // ---- between the stops: buoys near the camera, a coast far behind
 const buoys=[];for(let i=0;i<land.list.length-1;i++){const g=new T.Group(),m=new T.Mesh(named.buoy.geometry,mats.paint);m.position.copy(named.buoy.position);m.quaternion.copy(named.buoy.quaternion);m.scale.copy(named.buoy.scale);g.add(m);m.castShadow=m.receiveShadow=true;scene.add(g);buoys.push(g)}
 const shoreMat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{map:{value:coast},air:{value:new T.Color()},night:u.night},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D map;uniform vec3 air;uniform float night;varying vec2 v;void main(){vec4 c=texture2D(map,v);float side=smoothstep(0.,.36,v.x)*smoothstep(1.,.64,v.x),h=smoothstep(.31,.62,v.y);gl_FragColor=vec4(mix(c.rgb*(1.-.75*night),air,mix(.72,.42+.16*night,h)),c.a*side*smoothstep(.308,.322,v.y));}'})
 const coasts=[[-150,-420,270],[190,-430,330],[540,-420,270]].map(([x,z,w])=>{const m=new T.Mesh(plate,shoreMat);m.scale.set(w,w*523/1570,1);m.position.set(x,0,z);m.userData.y=w*523/1570*.19;m.renderOrder=-8;m.layers.set(1);m.userData.x=x;scene.add(m);return m})

 // ---- last pass: soft shoulder that keeps the hue, a little vignette, dither
 const post=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{map:{value:screen.texture},gain:{value:1},time:u.time,night:u.night,mist:{value:new T.Vector4()},hush:{value:new T.Vector4(0,0,0,0)},brim:{value:new T.Vector4()},size:{value:new T.Vector2()}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`uniform sampler2D map;uniform float gain,time,night;uniform vec2 size;uniform vec4 hush,brim,mist;varying vec2 v;
  void main(){vec3 c=max(texture2D(map,v).rgb,0.)*gain;
   // evening words: the light behind them goes down (x: how much, y: where the words end, z: wide window)
   float behind=hush.z>.5?smoothstep(hush.y+.20,hush.y-.14,v.x)*smoothstep(.02,.46,v.y):smoothstep(hush.y-.12,hush.y+.03,v.y);c*=1.-hush.x*behind;
   // daylight words: haze behind them (rgb, w: how much)
   c=mix(c,mist.rgb,mist.w*(hush.z>.5?behind*(1.-smoothstep(.10,.66,v.x)):smoothstep(hush.y-.02,hush.y+.08,v.y)));
   float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));
   if(p>.72){float d=.28,n=1.-d*d/(p+d-.72);c*=n/p;float g=1.-1./(.15*(p-n)+1.);c=mix(c,vec3(n),g);}
   float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,1.07),0.);
   vec2 q=(v-.5)*vec2(min(1.,size.x/size.y)*1.1,.9);c*=1.-dot(q,q)*.34;
   c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));
   // Safari's top bar has one flat colour: the sky runs into it (w: where the page begins, 0: no such bar)
   if(brim.w>0.)c=mix(brim.rgb,c,smoothstep(0.,.085,brim.w-v.y));
   c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.;
   gl_FragColor=vec4(c,1.);}`}));post.frustumCulled=false
 const last=new T.Scene();last.add(post);const flat=new T.OrthographicCamera(-1,1,1,-1,0,1)

 // ---- framing: every stop is fitted once into the room the words leave
 let resized=false,shots=[],brims=[],xs=[],W=1,H=1,ratio=0,turn=0
 const list=land.list
 function fit(){
  W=s.w;H=s.h+2*s.bleed;const wide=s.wide,x0=wide?s.w*.43:0,x1=s.w,room=x1-x0
  shots=list.map((p,i)=>{
   const top=wide?s.h*.13:s.text[i]+s.h*.018,bottom=wide?s.h*.965:s.h-s.safeBottom-20,tall=bottom-top
   const v=(p.flat?1:.93)*(wide&&p.peak||1),high=p.height-(wide&&p.tight||0)
   const unit=Math.min(room*(wide?.93:.955)/p.width,tall/(high+p.below*v))
   const spare=tall-unit*(high+p.below*v)
   const line=top+unit*high+spare*(wide?.5:.34)
   const X=wide?x0+room*(p.peak?.48:.52):s.w*.5
   return {unit,left:X/unit,right:(s.w-X)/unit,far:H/(unit*2*TAN),x:(.5-X/s.w),y:(.5-(line+s.bleed)/H),pitch:p.pitch,orbit:p.orbit}
  })
  brims=s.edges.map(c=>new T.Color().setStyle(c,T.LinearSRGBColorSpace))
  // as close as two stops can lie without seeing each other at rest
  xs=[0];for(let i=1;i<list.length;i++){const a=shots[i-1],b=shots[i];xs[i]=xs[i-1]+Math.max(a.right+(list[i].half||list[i].width/2),b.left+(list[i-1].half||list[i-1].width/2))+(list[i].deep||list[i-1].deep?2.4:1.4)}
  list.forEach((p,i)=>{p.group.position.x=xs[i]})
  buoys.forEach((b,i)=>{b.position.set((xs[i]+xs[i+1])/2,-.05,i%3===1?1.5:4.6+(i%2)*1.1);b.scale.setScalar(i%3===1?1.1:.82)})
 }
 function size(){
  const want=Math.min(2,devicePixelRatio||1)*pixels.scale
  if(ratio!==want||r.domElement.width!==Math.floor(W*want)||r.domElement.height!==Math.floor(H*want)){
   ratio=want;r.setPixelRatio(want);r.setSize(W,H,false);const w=r.domElement.width,h=r.domElement.height;screen.setSize(w,h);mirror.setSize(Math.round(w*.64),Math.round(h*.64));post.material.uniforms.size.value.set(w,h);mats.sparks.uniforms.size.value=h/TAN
  }
 }
 const light=mixed(),tone=new T.Color(),aim=new T.Vector3(),eye=new T.Vector3(),up=new T.Vector3(),q=new T.Vector4(),plane=new T.Plane(),bias=new T.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),ctx={tap:99,stay:99}
 let centre=0,stay=0,at0=-1
 function pose(){
  const p=clamp(s.p,0,list.length-1),i=Math.min(list.length-2,Math.floor(p)),f=p-i,a=shots[i],b=shots[i+1],e=ease(0,1,f)
  // between two stops the camera steps back a little, so both worlds are seen to be one sea
  const swing=Math.sin(Math.PI*f),far=Math.exp(mix(Math.log(a.far),Math.log(b.far),e))*(1+.10*swing)
  const x=mix(xs[i],xs[i+1],f),pitch=mix(a.pitch,b.pitch,e)+s.y*.035,orbit=mix(a.orbit,b.orbit,e)+s.x*.16
  aim.set(x,0,0);eye.set(Math.sin(orbit)*Math.cos(pitch),Math.sin(pitch),Math.cos(orbit)*Math.cos(pitch)).multiplyScalar(far).add(aim);eye.y=Math.max(eye.y,.35)
  camera.fov=FOV;camera.aspect=W/H;camera.near=Math.max(.5,far-40);camera.far=2400
  camera.setViewOffset(W,H,mix(a.x,b.x,e)*W,mix(a.y,b.y,e)*H,W,H);camera.position.copy(eye);camera.up.set(0,1,0);camera.lookAt(aim);camera.updateMatrixWorld();camera.updateProjectionMatrix()
  // the same eye below the water
  below.position.set(eye.x,-eye.y,eye.z);below.updateMatrix();up.set(0,1,0).applyQuaternion(camera.quaternion);below.up.set(up.x,-up.y,up.z);below.lookAt(aim);below.updateMatrix();below.updateMatrixWorld(true)
  const P=below.projectionMatrix.copy(camera.projectionMatrix);P.elements[8]*=-1;below.projectionMatrixInverse.copy(P).invert()
  u.mirrorMatrix.value.copy(bias).multiply(P).multiply(below.matrixWorldInverse)
  plane.set(up.set(0,1,0),.004).applyMatrix4(below.matrixWorldInverse)
  const n=new T.Vector4(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant),m=P.elements
  q.set((Math.sign(n.x)+m[8])/m[0],(Math.sign(n.y)+m[9])/m[5],-1,(1+m[10])/m[14]);n.multiplyScalar(2/n.dot(q));m[2]=n.x;m[6]=n.y;m[10]=n.z+1;m[14]=n.w
  const over=clamp((pitch-.35)/.7);u.above.value=over
  blend(light,stops[i].light,stops[i+1].light,e)
  for(const n of ['top','low','lit','shade','deep','near','far','glow'])u[n].value.copy(light[n])
  post.material.uniforms.hush.value.set(light.dark*.50*(1-.8*swing),s.wide?.40:1-(mix(s.text[i],s.text[i+1],e)+s.bleed)/H,s.wide?1:0,0);post.material.uniforms.mist.value.set(light.low.r,light.low.g,light.low.b,mix(.34,.46,mix(list[i].deep?1:0,list[i+1].deep?1:0,e))*(1-light.dark)*(1-.7*swing));tone.lerpColors(brims[i],brims[i+1],e);post.material.uniforms.brim.value.set(tone.r,tone.g,tone.b,s.bleed?1-s.bleed/H:0);u.night.value=light.dark*.8;u.stars.value=clamp((light.dark-.4)/.6)*clamp((light.lamps-2.3)/.8);u.turn.value=p*.11;u.sunAt.value=-.34+.11*p;u.time.value=s.t
  key.color.copy(light.sun);key.intensity=light.sunPower*1.12;fill.color.copy(light.fillUp);fill.groundColor.copy(light.fillDown);fill.intensity=light.fillPower*1.15;scene.environmentIntensity=mix(.62,.34,light.dark)
  shared.lamps.value=light.lamps;shared.rim.value.copy(light.glow).multiplyScalar(mix(.42,.34,light.dark))
  key.target.position.set(Math.round(x*50)/50,1,1);key.position.copy(key.target.position).add(up.set(-9.5,14,14.5));shared.sun.value.set(-.45,.65,.6)
  shoreMat.uniforms.air.value.copy(light.low).lerp(light.shade,.6)
  for(const c of coasts){c.position.x=x+c.userData.x-p*26;c.position.y=c.userData.y+Math.min(eye.y,14)*.985}
  water.position.x=x
  mats.beam.color.copy(light.glow).multiplyScalar(mix(.15,.95,light.dark))
  // who is here
  const now=Math.round(p);if(now!==at0){at0=now;stay=0}
  let slot=0;const shore=u.shore.value
  list.forEach((o,j)=>{const g=p-j,on=Math.abs(g)<.999;o.group.visible=on;if(!on)return
   ctx.wide=s.wide;ctx.stay=j===now?stay:0;ctx.tap=s.tap&&s.tap.port===j?s.t-s.tap.at:99;o.update(g,s.t,ctx)
   for(const h of o.shore)if(slot<7){shore[slot].set(h[0]+o.group.position.x,h[1],h[2],h[3]);u.lean.value[slot++]=h[4]}})
  buoys.forEach((b,j)=>{b.visible=Math.abs(p-j-.5)<.46;if(b.visible){b.rotation.z=.09*Math.sin(s.t*1.1+j);b.rotation.x=.07*Math.sin(s.t*.83+j*2);b.position.y=-.05-2.6*(1-ease(.05,.30,.5-Math.abs(p-j-.5)))+.06*Math.sin(s.t*1.2+j);if(Math.abs(p-j-.5)<.28&&slot<8){const c=b.scale.x*.6;shore[slot].set(b.position.x,b.position.z,c,c);u.lean.value[slot++]=0}}})
  for(;slot<8;slot++)shore[slot].set(0,0,0,0)
  mats.sparks.uniforms.show.value=ease(.42,.95,1-Math.abs(p-15));mats.sparks.uniforms.floorAt.value=s.wide?-2:1-2*(s.h-s.safeBottom+s.bleed)/H;
  if(centre!==xs[now]&&Math.abs(p-now)<.4){centre=xs[now];if(wet.awake)wet.clear()}
  u.centre.value.set(centre+shots[now].x*s.w/shots[now].unit,mix(8,0,over))
 }
 function paintAll(){
  scene.updateMatrixWorld()
  r.setRenderTarget(mirror);r.setClearColor(0,0)
  r.clear();r.render(scene,below)
  if((turn^=1)||s.paused)r.shadowMap.needsUpdate=true;r.setRenderTarget(screen);r.setClearColor(0,1);r.clear();r.render(scene,camera)
  r.setRenderTarget(null);r.render(last,flat)
 }
 const world={
  resize(){fit();resized=true},
  // the finger, in window pixels, to metres on the water beside this stop; null above the horizon
  water(x,y){const n=new T.Vector3(x/W*2-1,1-(y+s.bleed)/H*2,.5).unproject(camera).sub(camera.position);if(n.y>-.004)return null;const k=-camera.position.y/n.y,X=camera.position.x+n.x*k-u.centre.value.x,Z=camera.position.z+n.z*k-u.centre.value.y;return Math.abs(X)<SPAN*.47&&Math.abs(Z)<SPAN*.47?[X,Z]:null},
  touch(a,b,strength,wide){wet.touch(a[0],a[1],b[0],b[1],strength,wide)},
  // now, rest: only for a picture that belongs to the running clock
  draw(dt,now,rest){
   if(now&&pixels.step(now,rest))resized=true
   if(resized){resized=false;size()}
   stay+=dt
   pose();wet.step(dt);u.touched.value=wet.map;u.touchOn.value=wet.awake?1:0
   paintAll()
  },
  places:land
 }
 // ---- behind the still: every texture up, every program ready, every mesh drawn once in all three passes
 await frame();fit();size();await frame()
 const small=new T.WebGLRenderTarget(8,8,{type:T.HalfFloatType,samples:4})
 pose();list.forEach(p=>p.group.visible=true);buoys.forEach(b=>b.visible=true)
 const textures=new Set([ao,clouds,coast]);scene.traverse(o=>{for(const m of [o.material].flat())if(m)for(const n of ['map','normalMap','roughnessMap','metalnessMap','aoMap'])if(m[n]?.isTexture)textures.add(m[n])})
 let spent=performance.now();const breathe=async()=>{if(r.getContext().isContextLost())throw Error('picture lost');if(performance.now()-spent>9){await frame();spent=performance.now()}}
 for(const t of textures){r.initTexture(t);await breathe()}
 r.setRenderTarget(small);camera.layers.mask=7
 await r.compileAsync(scene,camera)
 const all=[];scene.traverse(o=>{if(o.isMesh||o.isPoints||o.isSprite)all.push(o)})
 for(const o of all){o.userData.v=o.visible;o.userData.c=o.frustumCulled;o.visible=false;o.frustumCulled=false}
 // a hidden parent hides its children, so only the leaves are switched
 const parents=new Set();for(const o of all)o.traverseAncestors(p=>{if(all.includes(p))parents.add(p)})
 for(const p of parents)p.visible=true
 for(let i=0;i<all.length;i+=5){const some=all.slice(i,i+5);some.forEach(o=>o.visible=true);r.shadowMap.needsUpdate=true;r.setRenderTarget(small);r.render(scene,camera);some.forEach(o=>o.visible=parents.has(o));await breathe()}
 for(const o of all){o.visible=o.userData.v;o.frustumCulled=o.userData.c}
 camera.layers.mask=3;small.dispose()
 wet.touch(0,0,0,0,0);wet.step(.05);await frame();wet.clear()
 r.setRenderTarget(null);scene.matrixWorldAutoUpdate=false;await frame()
 return world
}
