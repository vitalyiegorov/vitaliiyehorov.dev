import * as T from 'three'
import {places,placeIds,visits} from './places.js'
import {early} from '../shared/early.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'meshoptimizer/decoder'
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const {PI,sin,cos}=Math
const smooth=(a,b,t)=>T.MathUtils.smoothstep(t,a,b)
const vec=new T.Vector3(),v=value=>({value})
// Shared shader for all the camera distances. All the textures, including dye, enter in linear light.
// The three soft studio cards are fixed relative to our eye as the camera banks and dives.
function finish(m,blend,far,glow,pan,lens,effect=blank,used=false,reflector=false,niche=false){
 const uniforms={
  effect,used:v(used),reflector:v(reflector),pilots:v(m.name==='pilots'),vote:v(m.name==='vote'),
  cap:v(m.name==='cartilage'),illustration:v(!!lens),lensWorld:v(lens?.matrixWorld||new T.Matrix4()),
  gilding:v(m.name==='gilding'),throat:v(m.name==='throat'),roof:v(m.name==='roof'),
  paint:v(m.map||null),relief:v(m.normalMap||null),glaze:v(m.roughnessMap||null),
  base:v(m.color.clone()),varnish:v(m.roughness??.7),scaleN:v(Math.abs(m.normalScale?.x??1)),
  hasMap:v(!!m.map),hasNormal:v(!!m.normalMap),hasORM:v(!!m.roughnessMap),
  emit:v(m.emissive.clone().multiplyScalar(m.emissiveIntensity)),blend,far:v(far),glow,clear:v(m.transparent),pearl:v(m.name==='bone'),alpha:v(m.opacity),pan:pan??blank,painted:v(!!pan),niche:v(niche)
 }
 return new T.ShaderMaterial({side:T.DoubleSide,uniforms,vertexColors:true,transparent:m.transparent,depthWrite:m.depthWrite,
 vertexShader:`
 #include <common>
 #include <skinning_pars_vertex>
 uniform mat4 lensWorld;
 varying vec2 tc,dial;varying vec3 dye,norm,point,objectPoint;
 uniform bool illustration,reflector,used;
 uniform float effect,pan;
 void main(){
  vec3 transformed=position,objectNormal=normal;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  if(used)transformed.y-=effect;
  objectPoint=position;tc=uv;dye=color.rgb;
  #ifdef USE_INSTANCING_COLOR
   dye*=instanceColor;
  #endif
  #ifdef USE_INSTANCING
   objectNormal=mat3(instanceMatrix)*objectNormal;transformed=(instanceMatrix*vec4(transformed,1.)).xyz;
  #endif
  norm=normalize(normalMatrix*objectNormal);
  point=(modelViewMatrix*vec4(transformed,1.)).xyz;
  // The lens forms an enlarged image on its front surface. Preserve
  // internal depth so the cap, menisci and ligaments occlude one another.
  dial=vec2(0.);
  if(illustration){
   vec3 model=(modelMatrix*vec4(transformed,1.)).xyz;
   vec3 local=transpose(mat3(lensWorld))*(model-lensWorld[3].xyz);
   dial=local.xy*1.44;
   point=(viewMatrix*lensWorld*vec4(dial,.071+.03*local.z,1.)).xyz;
  }else if(reflector){
   // Project the curved glass onto the same plane as the scan.
   vec3 eye=transpose(mat3(modelMatrix))*(cameraPosition-modelMatrix[3].xyz);
   float t=(.071-eye.z)/(position.z-eye.z);
   dial=eye.xy+t*(position.xy-eye.xy);
  }
  gl_Position=projectionMatrix*vec4(point,1.);
  gl_Position.x+=pan*gl_Position.w;
 }`,
 fragmentShader:`
 uniform sampler2D paint,relief,glaze;
 uniform bool hasMap,hasNormal,hasORM,far,clear;
 uniform float varnish,blend,glow,scaleN,alpha,effect;
 uniform bool used,pilots,vote,reflector;
 uniform bool painted,niche,pearl,gilding,throat,roof,cap;
 uniform vec3 base,emit;
 varying vec2 tc,dial;varying vec3 dye,norm,point,objectPoint;
 uniform bool illustration;
 void main(){
  if(illustration&&dot(dial,dial)>4.95)discard;
  // Complementary screen-door coverage. Near and far animate from the same clock.
  if(blend>0. && blend<1.){
   float sampleAt=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
   if(far==(sampleAt<blend)) discard;
  }
  if(used&&objectPoint.y<effect)discard;
  vec3 n=normalize(norm)*(gl_FrontFacing?1.:-1.);
  if(hasNormal){
   vec3 tangent=texture2D(relief,tc).xyz*2.-1.;
   vec3 d1=cross(dFdy(point),n),d2=cross(n,dFdx(point));
   vec2 u=dFdx(tc),w=dFdy(tc);
   vec3 t=d1*u.x+d2*w.x,b=d1*u.y+d2*w.y;
   float k=inversesqrt(max(1.e-14,max(dot(t,t),dot(b,b))));
   n=normalize(n*tangent.z+(t*tangent.x+b*tangent.y)*k*scaleN*.66);
  }
  vec3 color=base*dye;
  float see=1.;
  if(hasMap){vec4 dab=texture2D(paint,tc);color*=dab.rgb;if(clear)see=dab.a;}
  vec2 orm=hasORM?texture2D(glaze,tc).rg:vec2(1.,varnish);
  float rough=orm.g;
  vec3 eye=normalize(-point),ray=reflect(-eye,n);
  vec3 key=normalize(vec3(-.69,.99,.78));
  float lit=smoothstep(-.44,1.,dot(n,key)),side=max(0.,dot(n,normalize(vec3(.48,.69,-.8))));
  float edge=pow(1.-clamp(dot(n,eye),0.,1.),3.);
  vec3 sky=mix(vec3(.227,.168,.247),vec3(.31,.44,.74),n.y*.5+.5);
  vec3 light=sky+vec3(1.47,1.12,.80)*lit+vec3(1.48,1.,.51)*side;
  vec3 c=color*light*orm.x+emit;
  float spec=pow(max(0.,dot(ray,key)),mix(85.,4.,rough));
  c+=vec3(1.,.91,.73)*(spec*(1.-rough)*.31+edge*(.055+.58*side));
  c+=vec3(.67,.79,1.)*pow(max(0.,dot(ray,normalize(vec3(.81,.24,.63)))),36.)*(1.-rough)*.29;
  c+=glow*vec3(1.,.38,.023)*smoothstep(.07,.55,color.r);
  if(painted){
   float band=ray.y+.21*ray.x;
   if(color.b>color.r*1.35&&color.g<.08){
    float shine=max(0.,dot(n,normalize(vec3(.7,-.49,.21))));
    c=color*light+vec3(.27,.096,.32)*pow(shine,4.)+vec3(.19,.081,.21)*edge;
   }
   float stripe=exp(-19.*abs(band-.31));
   c+=vec3(.93,.73,.45)*stripe*(1.-rough)*.144*smoothstep(.22,.62,ray.x+.35);
   c+=vec3(.75,.93,1.)*pow(edge,1.6)*.15;
   float occlusion=smoothstep(-.8,.85,n.y*.72+n.x*(-.36)+n.z*.22);
   c*=mix(vec3(.58,.7,.84),vec3(1.13,1.06,1.),occlusion);
   c+=.071*vec3(1.,.72,.44)*pow(max(0.,dot(n,key)),7.);
   vec3 u=objectPoint;
   float stroke=u.y*81.+21.*u.x+12.*u.z+2.7*sin(u.x*4.+u.y*11.);
   c*=.976+.021*cos(stroke)+.013*sin(stroke*2.52);
   if(niche&&u.z<-1.3&&dye.b>dye.r){
    // Reflected river light dies away under the vault. The socket
    // casts a short, soft shadow down the back wall.
    vec2 p=u.xy;
    float arch=length(vec2(p.x,max(p.y-2.423,0.)));
    float bounce=(1.-smoothstep(.82,1.76,arch))*smoothstep(-.46,.36,p.y);
    float shaft=exp(-.51*dot(p-vec2(-.42,1.09),p-vec2(-.42,1.09)));
    float contact=smoothstep(.32,.68,length(p-vec2(.82,2.77)));
    c=mix(vec3(.006,.009,.028),vec3(.039,.099,.206)+shaft*vec3(.021,.116,.14),bounce*contact);
   }
   if(illustration){
    float facing=clamp(dot(n,key)*.57+.43,0.,1.);
    float shade=pow(dye.r,2.1)*(.74+.26*max(0.,dot(n,eye)));
    vec3 ivory=mix(vec3(.073,.123,.164),vec3(1.05,.96,.78),facing);
    vec3 blueRim=vec3(.061,.155,.224)*pow(edge,.75)*(.42+.58*side);
    vec3 surface=base*(vec3(.19,.28,.41)+vec3(.79,.76,.71)*facing);
    if(cap)surface=mix(surface,ivory*vec3(.68,.91,.98),.45+.28*n.y);
    c=(pearl?ivory:surface)*shade+blueRim;
    c+=shade*(vec3(.57,.49,.32)*pow(max(0.,dot(ray,key)),24.)+
      vec3(.38,.68,.77)*pow(max(0.,dot(ray,normalize(vec3(.79,.48,.32)))),20.));
    c*=1.-.33*smoothstep(1.97,2.31,length(dial));
   }
   if(illustration||reflector){
    vec2 d=dial;
    if(reflector){
     // Light through a smoke-tinted pane. A strip of sky catches its
     // upper left edge, with a much softer bounce off the river below.
     float r=length(d);
     float lip=smoothstep(1.48,2.31,r);
     float arc=exp(-92.*pow(abs(r-1.95),2.))*smoothstep(2.42,2.7,d.y-d.x);
     vec2 bounce=(d-vec2(1.19,-1.2))*vec2(1.75,1.22);
     c=mix(vec3(.004,.033,.049),vec3(.041,.15,.156),lip);
     c+=vec3(.106,.165,.161)*exp(-dot(bounce,bounce));
     c+=vec3(.76,.88,.79)*arc+.036*vec3(.7,1.,1.)*stripe;
     see=alpha+.089*lip;
    }
    // The sweep is drawn on the bone and the glass, under the rim.
    float scan=abs(d.y-mix(1.23,-.195,effect));
    float sweep=(1.-smoothstep(.011,.028,scan))+.39*exp(-23.*scan);
    float mark=length(d-vec2(.497,-.195));
    float found=.9+.1*smoothstep(.86,1.,effect);
    float iris=(1.-smoothstep(.043,.079,mark))+.72*(1.-smoothstep(.012,.029,abs(mark-.159)));
    float aperture=1.-smoothstep(2.12,2.24,length(d));
    c=mix(c,vec3(.55,1.04,1.),aperture*sweep*(1.-.39*found));
    c=mix(c,vec3(1.75,.243,.012),found*iris);
    c+=found*vec3(1.25,.44,.037)*exp(-11.*mark);
   }
   if(roof){
    c=vec3(.94,.118,.004)*(.43+1.05*lit)+vec3(.46,.19,.015)*pow(max(0.,n.y),5.);
    c+=vec3(.89,.46,.085)*spec+.091*vec3(1.,.32,.08)*stripe;
   }
   if(gilding){
    float a=atan(n.x,n.z);
    float sun=pow(max(0.,cos(a+.46-.12*n.y)),46.);
    float bounce=pow(max(0.,cos(a-.91)),19.);
    float horizon=exp(-19.*abs(ray.y-.28));
    vec3 gild=mix(vec3(.29,.069,.004),vec3(1.18,.59,.049),.55+.45*sin(a*2.-.72));
    c=gild*(.55+.47*n.y+.12*cos(n.y*13.)) + vec3(1.,.75,.26)*horizon;
    c+=vec3(2.5,1.74,.81)*sun+vec3(.49,.29,.12)*bounce;
    c*=.93+.07*cos(a*34.);
   }
   if(throat){
    float rim=pow(clamp(length(objectPoint-vec3(-1.804,.077,2.436)),0.,1.),4.);
    float hot=pow(max(0.,dot(n,normalize(vec3(-.48,.88,.4)))),4.);
    float opening=smoothstep(.011,.425,color.b);
    c=mix(vec3(.019,.007,.044),vec3(.124,.041,.19),opening);
    c+=vec3(.186,.104,.216)*hot*rim+vec3(.057,.025,.089)*edge;
   }else if(!illustration&&color.b>color.r*1.35&&color.g<.04&&color.r>.048){
    vec3 plum=mix(vec3(.045,.015,.087),vec3(.132,.043,.19),smoothstep(.055,.265,color.r));
    c=plum*(.6+.84*lit)+vec3(.072,.048,.095)*pow(max(0.,dot(n,key)),5.)+.047*edge;
   }
   if(vote)c=color*(.83+.31*lit)+vec3(.044,.027,.014)*spec;
   if(pilots)c=mix(vec3(.016,.039,.056),color*1.65,used?(1.-glow)*2.38:glow);
   if(clear&&!reflector){
    float streak=exp(-16.*abs(ray.x-.35*ray.y+.73));
    c+=vec3(.77,.94,1.)*streak;
    see=.58*alpha+.39*edge+.36*stripe+.44*streak;
    if(!used){
     vec2 spot=(objectPoint.xy-vec2(.38,.855))*vec2(1.75,.29);
     float aura=glow*exp(-8.*dot(spot,spot));
     c+=vec3(.67,.46,.146)*aura;
     see+=.125*aura;
    }
   }
  }
  float fog=1.-exp(-pow(max(0.,length(point)-38.)*.008,1.76));
  c=mix(c,vec3(.81,.496,.378),fog);
  gl_FragColor=vec4(c,see);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`})
}

const fetched={}
const fileURL=id=>`./${id}.glb.gz?v=14`
async function parse(id,ready){
 const asked=await fetched[id];delete fetched[id]
 let bytes=await(asked?.ok?asked.arrayBuffer():early(fileURL(id)))
 if(new Uint8Array(bytes)[0]===31)bytes=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 await ready?.()
 return loader.parseAsync(bytes,'')
}
const blank=v(0)
export async function load(id,far,ready){
 const file=await parse(id+(far?'-far':''),ready)
 const root=file.scene,find=name=>root.getObjectByName(name)
 const mixer=new T.AnimationMixer(root),blend=v(1),glow=v(0),effect=v(0),textures=new Set(),mats=new Map()
 for(const a of file.animations)mixer.clipAction(a).play()
 if(id==='budgie'){
  // Keep the original local flight pivots. The seven display coins become the free-standing ring.
  find('CoinTrail').removeFromParent()
  find('Courier').parent.position.set(0,0,0)
 }
 const pan=places[id]?v(0):null
 if(pan){
  root.position.copy(places[id].origin)
  // Look across the quay with daylight between the load and the mast.
  root.rotation.y=places[id].yaw??0
 }
 if(id==='pony'){root.position.set(43.14,10.06,-140.25);root.scale.setScalar(3.24)}
 if(id==='sudoku'){root.position.set(22,2.88,-116);root.scale.setScalar(5.967)}
 const five=find('MissingFive')
 root.traverse(o=>{
  if(!o.isMesh)return
  let m=o.material
  for(const t of [m.map,m.normalMap,m.roughnessMap])if(t){t.anisotropy=4;textures.add(t)}
  if(o.parent===five){o.material=finish(m,blend,far,glow);return}
  const used=o.parent.name==='Workshop',reflector=m.name==='optic'
  const lens=id==='jointlens'&&['bone','cartilage','meniscus','ligament'].includes(m.name)?find('Lens'):null
  if(pan&&id!=='jointlens')o.frustumCulled=false
  const niche=o.name==='Arch_plaster'
  const key=used||reflector||niche?o:m
  if(!mats.has(key))mats.set(key,finish(m,blend,far,m.name==='light'||m.name==='pilots'||m.name==='glass'?glow:blank,pan,lens,effect,used,reflector,niche))
  o.material=mats.get(key)
 })
 return {root,find,mixer,glow,blend,textures,pan,effect}
}

// A low, elliptical contact patch with a soft reflected blue edge.
function shade(parent,x,y,z,w,d,strength=.48){
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{density:v(strength)},
 vertexShader:'varying vec2 p; void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec2 p; uniform float density; void main(){float a=max(0.,1.-dot(p,p));gl_FragColor=vec4(.134,.087,.197,a*a*density);}'})
 const o=new T.Mesh(new T.PlaneGeometry(w,d),mat)
 o.rotation.x=-PI/2;o.position.set(x,y,z);parent.add(o);return o
}
function accents(scene){
 const garden=new T.Group();scene.add(garden);garden.position.set(43.14,10.06,-140.25);garden.scale.setScalar(3.24)
 shade(garden,-.028,.105,0,1.46,.75,.49)
 for(const [x,z] of [[.035,.12],[-.11,-.05],[-.26,-.22]])shade(garden,x,.106,z,.361,.33,.79)
 shade(garden,0,-.002,0,2.7,2.71,.6)
 const terrace=new T.Group();scene.add(terrace);terrace.position.set(22,2.88,-116);terrace.scale.setScalar(5.967)
 for(let s of [-1,1])for(let z of [-.61,.75])shade(terrace,s*1.36,.375,z,.67,.67,.72)
 const glow=new T.Sprite(new T.SpriteMaterial({color:0xffad27,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 const c=document.createElement('canvas');c.width=c.height=64
 const ctx=c.getContext('2d'),g=ctx.createRadialGradient(32,32,1,32,32,32)
 g.addColorStop(0,'#fff');g.addColorStop(.42,'#ffffff6b');g.addColorStop(1,'#ffffff00')
 ctx.fillStyle=g;ctx.fillRect(0,0,64,64)
 glow.material.map=new T.CanvasTexture(c);scene.add(glow)
 const ember=glow.clone();ember.material=glow.material.clone()
 ember.position.set(22,7.77,-115.28);ember.scale.setScalar(4.44);scene.add(ember)
 const drop=shade(terrace,0,.683,.102,.456,.456,.68);drop.rotation.x+=.277
 return (p,hero)=>{
  garden.visible=p>1.3;terrace.visible=p>.88&&p<2.66
  ember.visible=glow.visible=!!hero&&terrace.visible
  if(!glow.visible)return
  const five=hero.find('MissingFive')
  five.localToWorld(vec.set(0,.039,0));glow.position.copy(vec);glow.position.y-=.53;glow.position.z-=.33
  let height=five.position.y
  glow.scale.setScalar(5.8+height*2.35);glow.material.opacity=.23+.127*hero.glow.value
  ember.material.opacity=.49+.23*height
  drop.material.uniforms.density.value=.66-.42*height
 }
}

// The outermost corners of the wings, tail, head and envelope in their own bone spaces, read
// from the model itself. Keep these inside the visible frustum even on the return bank, where
// the long axis of the wing turns across the short edge of a phone.
const ways=[-1,0,1].flatMap(x=>[-1,0,1].flatMap(y=>[-1,0,1].map(z=>new T.Vector3(x,y,z)))).filter(d=>d.lengthSq())
function framing(model){
 const points=[],p=new T.Vector3()
 model.root.updateMatrixWorld(true)
 for(const name of ['WingL','WingR','Tail','Head','Letter']){
  const bone=model.find(name),toBone=bone.matrixWorld.clone().invert(),best=ways.map(()=>[-Infinity,new T.Vector3()])
  bone.traverse(o=>{
   if(!o.isMesh)return
   const at=o.geometry.attributes.position,m=toBone.clone().multiply(o.matrixWorld)
   for(let i=0;i<at.count;i+=2){
    p.fromBufferAttribute(at,i).applyMatrix4(m)
    ways.forEach((d,k)=>{const reach=p.dot(d);if(reach>best[k][0]){best[k][0]=reach;best[k][1].copy(p)}})
   }
  })
  for(const b of best)points.push([bone,b[1]])
 }
 return points
}
const local=new T.Vector3(),level=new T.Quaternion()
function frameCourier(camera,courier,points){
 const h=Math.tan(camera.fov*Math.PI/360)*.946,w=h*camera.aspect
 let left=-Infinity,right=Infinity,bottom=-Infinity,top=Infinity
 courier.updateMatrixWorld(true)
 for(const [bone,point] of points){
  const v=local.copy(point).applyMatrix4(bone.matrixWorld).applyMatrix4(camera.matrixWorldInverse)
  left=Math.max(left,w*v.z-v.x);right=Math.min(right,-w*v.z-v.x)
  bottom=Math.max(bottom,h*v.z-v.y);top=Math.min(top,-h*v.z-v.y)
 }
 const back=Math.max(0,(left-right)/(2*w),(bottom-top)/(2*h))
 courier.position.x+=Math.max(left-back*w,Math.min(0,right+back*w))
 courier.position.y+=Math.max(bottom-back*h,Math.min(0,top+back*h))
 courier.position.z-=back
}

export function cast(scene,camera,refresh,highlights){
 const courier=new T.Group();camera.add(courier)
 const plaza=new T.Sphere(new T.Vector3(22,5,-116),15),park=new T.Sphere(new T.Vector3(43.14,12.88,-140.25),5.6)
 const eye={budgie:true,sudoku:true,pony:true}
 const sets={budgie:{},sudoku:{},pony:{}}
 for(const id of placeIds)sets[id]={}
 const visit=visits()
 function add(id,model,far){
  if(id==='budgie')model.tips=framing(model)
  model.born=performance.now()
  sets[id][far?'far':'near']=model
  model.root.visible=false
  ;(id==='budgie'?courier:scene).add(model.root)
  refresh()
 }
 function show(id,weight,time,animate){
  const pair=sets[id]
  if(!pair.near)weight=0
  if(!pair.far)weight=1
  if(pair.near&&pair.far&&!places[id]){
   const later=pair.near.born>pair.far.born?pair.near:pair.far
   const u=smooth(0,320,performance.now()-later.born)
   weight=later===pair.near?weight*u:1-(1-weight)*u
   if(u<1)requestAnimationFrame(refresh)
  }
  for(const m of [pair.near,pair.far]){
   if(!m)continue
   m.root.visible=eye[id]&&(m===pair.near?weight>0:weight<1)
   if(m.root.visible){
    m.blend.value=weight
    m.mixer.setTime(time)
    animate(m)
   }
  }
  return weight>0?pair.near:pair.far
 }
 function run(leaving,p,t,span,delivery,heading,wide,gate,view,progress,still){
  eye.pony=view.intersectsSphere(park)
  eye.sudoku=view.intersectsSphere(plaza)
  const atHome=1-smooth(.09,.56,leaving)
  const bird=show('budgie',Math.max(gate,smooth(.39,.575,span)),t,m=>{
   let body=m.find('Courier'),head=m.find('Head'),letter=m.find('Letter')
   const front=smooth(-.32,.81,cos(heading))
   body.rotation.set(-.06-.231*front,.676*front,.015,'YXZ')
   head.rotation.set(.16*front,-.578*front-.205*atHome+.082*sin(t*1.6),.155*front+.061*sin(t*1.87),'YXZ')
   const tail=m.find('Tail')
   tail.rotation.x=-.267+.048*(1-cos(2*t*Math.PI))
   const flap=sin(t*7.64)*(.094+.403*(.5+.5*cos(t*2.35))**2)
   for(let s of [-1,1]){
    let wing=m.find(s===1?'WingR':'WingL')
    wing.rotation.set(.153*front+.249*(1-front),-.518*front-.035*(1-front),-.085*front+s*(flap*(1-.59*atHome)-.285*atHome-.136*(1-front)),'YXZ')
   }
   letter.visible=true
   letter.position.set(.209-delivery*(wide?1.06:.48),-.29-delivery*.668,.733+delivery*1.26)
   letter.rotation.set(-.21+.047*sin(t*3.25),.087-.21*delivery,-.117-.126*delivery+.028*sin(t*2.9))
   letter.scale.setScalar(.883+(wide?.457:.654)*delivery)
  })
  frameCourier(camera,courier,bird.tips)
  visit(progress,t,still,show,eye,courier)
  const sudoku=show('sudoku',1-smooth(.245,.43,Math.abs(p-2)),t,m=>{
   const five=m.find('MissingFive'),y=five.position.y
   // Level out over the empty cell before the rim reaches the adjacent tiles.
   five.quaternion.slerp(level,1-smooth(.11,.29,y))
   five.scale.setScalar(1+smooth(.11,.85,y)*.49)
   five.position.z=-(wide?1.47:1.236)*smooth(.11,.843,y)
   m.glow.value=.68+.62*Math.exp(-y*4.8)+.12*sin(3*t)
  })
  show('pony',1-smooth(.25,.455,Math.abs(p-3)),t,m=>{

   for(let s of [-1,1]){
    let ear=m.find('Ear'+s)
    ear.rotation.z=-s*(.44+.29*sin(t*16)*Math.pow(.5+.5*cos(t*2+s),14))
   }
  })
  highlights(p,eye.sudoku?sudoku:null)
 }
 // A deep link may arrive before the idle rehearsal. Keep the matching
 // still visible until a copy of that scene has been drawn.
 const readyAt=()=>placeIds.every(id=>!eye[id]||sets[id].near||sets[id].far)
 const due=p=>placeIds.some(id=>!sets[id].near&&!sets[id].far&&Math.abs(p-places[id].stop)<2.3)
 return {courier,run,add,readyAt,due}
}

export async function makeHeroes(renderer,scene,camera,refresh,gliding,at){
 const {courier,run,add,readyAt,due}=cast(scene,camera,refresh,accents(scene))
 // Keep the opening request set intact. The new quays rehearse after first paint.
 const initial=[['budgie',false],['sudoku',true],['pony',true]]
 await Promise.all(initial.map(async ([id,far])=>add(id,await load(id,far),far)))
 const frame=()=>new Promise(r=>requestAnimationFrame(r))
 // Upload only while both the vertical and horizontal flights are at rest. Whoever flies on without
 // a rest still needs the next place: one that is due within two stops goes on in the same small steps.
 const moving=()=>!due(at())&&(document.body.classList.contains('in-flight')||gliding())
 async function landed(){
  while(moving())await frame()
 }
 async function gap(){
  await new Promise(r=>requestAnimationFrame(()=>('requestIdleCallback' in window?requestIdleCallback(r,{timeout:160}):setTimeout(r,16))))
  await landed()
 }
 // Compilation and initTexture do not transfer the vertex and index buffers.
 // Bind a small load of meshes on each ordinary frame before the model can appear. A zero
 // draw count prepares their VAOs without changing a pixel or clearing the canvas.
 let batch
 function meshes(root){
  const pending=[]
  root.traverse(o=>{if(o.isMesh||o.isPoints)pending.push(o)})
  return pending
 }
 async function bindGeometry(root){
  const pending=meshes(root)
  while(pending.length)await new Promise(resolve=>{
   batch={pending,resolve}
   refresh()
  })
 }
 // A swipe can start between scheduling a batch and the very next paint.
 // Attach the proxies only in the idle frame that will actually draw them.
 function render(){
  if(!batch||moving()){
   if(batch)requestAnimationFrame(refresh)
   renderer.render(scene,camera)
   return
  }
  const {pending,resolve}=batch
  batch=null
  try{bind(pending,scene,9000)}
  finally{resolve()}
 }
 function bind(pending,target,limit){
  const group=new T.Group(),saved=new Map(),used=new Set()
  // What is on screen is bound already, and must not blink.
  target.traverseVisible(o=>used.add(o.geometry))
  // Small paper parts travel together, a large model takes a frame of its own.
  let load=0
  while(pending.length&&(!load||load+pending[0].geometry.attributes.position.count<limit)){
   const mesh=pending.shift(),g=mesh.geometry
   if(saved.has(g)||used.has(g))continue
   load+=g.attributes.position.count
   saved.set(g,g.drawRange.count)
   g.drawRange.count=0
   const proxy=mesh.isPoints?new T.Points(g,mesh.material):mesh.isInstancedMesh?new T.InstancedMesh(g,mesh.material,0):mesh.isSkinnedMesh?new T.SkinnedMesh(g,mesh.material):new T.Mesh(g,mesh.material)
   if(mesh.isSkinnedMesh)proxy.bind(mesh.skeleton,mesh.bindMatrix)
   if(mesh.isInstancedMesh)Object.assign(proxy,{count:mesh.count,instanceMatrix:mesh.instanceMatrix,instanceColor:mesh.instanceColor})
   proxy.frustumCulled=false
   group.add(proxy)
  }
  target.add(group)
  try{renderer.render(target,camera)}
  finally{
   target.remove(group)
   for(const [g,count] of saved)g.drawRange.count=count
  }
 }
 async function warm(id,far){
  const m=await load(id,far,gap)
  await gap()
  await renderer.compileAsync(m.root,camera,scene)
  for(const tex of m.textures){
   if(!far)await gap()
   renderer.initTexture(tex)
  }
  await bindGeometry(m.root)
  add(id,m,far)
 }
 const late=e=>console.warn('Flight detail unavailable',e)
 // First paint has its own budget. Decode one model at a time once that frame is on screen.
 async function prepare(){
  await gap()
  for(const id of placeIds)await warm(id,true).catch(late)
  for(const id of ['unyoke','sudoku','pony','jointlens','trustme']){
   await gap()
   try{await warm(id,false)}catch(e){late(e)}
  }
  await warm('budgie',true).catch(late)
  performance.mark('flight-rehearsed')
 }
 // Link every program behind the poster. A driver still linking would hold up a quick first swipe.
 await renderer.compileAsync(scene,camera)
 // Even the garden and distant heroes can enter a wide frustum early.
 // Transfer every resident mesh behind the poster before the first swipe.
 performance.mark('flight-city-start')
 bind(meshes(scene),new T.Scene(),Infinity)
 performance.measure('flight-city','flight-city-start')
 function rehearse(){
  // Initiate every download from the first paint, independent of navigation.
  for(const id of [...placeIds.map(id=>id+'-far'),...placeIds,'sudoku','pony','budgie-far']){
   fetched[id]=fetch(fileURL(id),{priority:'low'}).catch(()=>null)
  }
  requestAnimationFrame(prepare)
 }
 return {courier,run,rehearse,render,readyAt}
}
