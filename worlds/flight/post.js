import * as T from 'three'
import {plate} from './plates.js'
const {sin,cos,PI,abs,min,max,sqrt,floor}=Math,tau=2*PI
const clamp=(t,l=0,h=1)=>max(l,min(h,t)),smooth=(a,b,t)=>{let x=clamp((t-a)/(b-a));return x*x*(3-2*x)}
const V=(x,y,z)=>new T.Vector3(x,y,z)
// Paper, cloth and card share one light with the courier. Thin sheets let the low sun through.
const lighting=`
 uniform sampler2D atlas;
 varying vec2 tc;varying vec3 dye,norm,point,sunward;varying vec2 skin;
 void main(){
  vec4 print=texture2D(atlas,tc);
  float cut=smoothstep(.5-.5*fwidth(print.a)-.001,.5+.5*fwidth(print.a)+.001,print.a);
  if(cut<.02)discard;
  vec3 n=normalize(norm);
  if(skin.y>.5)n=normalize(cross(dFdx(point),dFdy(point)));
  vec3 eye=normalize(-point);if(dot(n,eye)<0.)n=-n;
  vec3 key=normalize(vec3(-.69,.99,.78));
  float lit=smoothstep(-.44,1.,dot(n,key)),side=max(0.,dot(n,normalize(vec3(.48,.69,-.8))));
  float edge=pow(1.-clamp(dot(n,eye),0.,1.),3.);
  vec3 sky=mix(vec3(.227,.168,.247),vec3(.31,.44,.74),n.y*.5+.5);
  vec3 light=sky+vec3(1.47,1.12,.80)*lit+vec3(1.48,1.,.51)*side;
  // Sun on the far face glows through the sheet.
  light+=vec3(1.28,.71,.29)*skin.x*pow(max(0.,-dot(n,normalize(sunward))),1.4);
  vec3 color=dye*print.rgb,c=color*light;
  float gloss=pow(max(0.,dot(reflect(-eye,n),key)),18.);
  c+=vec3(1.,.91,.73)*(gloss*.075+edge*(.05+.33*side));
  float fog=1.-exp(-pow(max(0.,length(point)-38.)*.008,1.76));
  c=mix(c,vec3(.81,.496,.378),fog);
  gl_FragColor=vec4(c,cut);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`
const varyings=`
 attribute vec2 finish;
 varying vec2 tc;varying vec3 dye,norm,point,sunward;varying vec2 skin;`
function inks(atlas){
 const uniforms={atlas:{value:atlas}}
 const mesh=new T.ShaderMaterial({side:T.DoubleSide,vertexColors:true,alphaToCoverage:true,uniforms,fragmentShader:lighting,vertexShader:varyings+`
 #ifdef USE_INSTANCING
  attribute vec2 shift;
 #endif
 void main(){
  mat4 m=modelViewMatrix;tc=uv;dye=color.rgb;skin=finish;
  #ifdef USE_INSTANCING
   m=m*instanceMatrix;tc+=shift;
  #endif
  #ifdef USE_INSTANCING_COLOR
   dye*=instanceColor;
  #endif
  norm=mat3(m)*normal;point=(m*vec4(position,1.)).xyz;
  sunward=mat3(viewMatrix)*vec3(-.052,.065,-1.);
  gl_Position=projectionMatrix*vec4(point,1.);
 }`})
 return mesh
}
// A small geometry press. Every part keeps its own print, dye, glow and fold.
function press(){
 const pos=[],nor=[],uvs=[],col=[],fin=[],idx=[],ink=new T.Color()
 const a=V(0,0,0),b=V(0,0,0),c=V(0,0,0)
 function point(p,n,u,v,colour,k,glow,flat){
  ink.set(colour)
  pos.push(p.x,p.y,p.z);nor.push(n.x,n.y,n.z);uvs.push(u,v)
  col.push(ink.r*k,ink.g*k,ink.b*k);fin.push(glow,flat)
  return pos.length/3-1
 }
 const kit={
  // A parametric cloth with normals from its own slope.
  net(nu,nv,fn,{print='plain',colour=0xffffff,shade=()=>1,glow=0,wrap=[1,1]}={}){
   const [x,y,X,Y]=plate(print),start=pos.length/3,e=.0015
   const tile=t=>{const k=t%2;return k>1?2-k:k}
   for(let i=0;i<=nv;i++)for(let j=0;j<=nu;j++){
    const u=j/nu,v=i/nv,p=fn(u,v)
    const U=clamp(u,e,1-e),W=clamp(v,.012,.988)
    a.copy(fn(U+e,W)).sub(b.copy(fn(U-e,W)));c.copy(fn(U,W+e)).sub(b.copy(fn(U,W-e)))
    const n=a.cross(c).normalize().clone()
    point(p,n,x+(X-x)*tile(u*wrap[0]),y+(Y-y)*tile(v*wrap[1]),typeof colour==='function'?colour(u,v):colour,shade(u,v),glow,0)
    if(i&&j){const k=start+i*(nu+1)+j;idx.push(k-nu-2,k,k-nu-1,k-nu-2,k-1,k)}
   }
   return kit
  },
  // Corners run top left, top right, bottom right, bottom left as seen from the front.
  sheet(pts,{print='plain',colour=0xffffff,k=1,glow=0,flat=0}={}){
   const [x,y,X,Y]=plate(print)
   const n=b.copy(pts[3]).sub(pts[0]).cross(a.copy(pts[1]).sub(pts[0])).normalize().clone()
   const q=[[x,y],[X,y],[X,Y],[x,Y]].map(([u,v],i)=>point(pts[i],n,u,v,colour,Array.isArray(k)?k[i]:k,glow,flat))
   idx.push(q[0],q[2],q[1],q[0],q[3],q[2])
   return kit
  },
  fold(pts,colour,k=1,glow=.6,print='plain'){
   const [x,y,X,Y]=plate(print),n=V(0,1,0),q=pts.map((p,i)=>point(p,n,i===1?X:x,i===2?Y:y,colour,k,glow,1))
   for(let i=2;i<q.length;i++)idx.push(q[0],q[i-1],q[i])
   return kit
  },
  // A card or parcel with a caught edge. Prints may differ on front, back and sides.
  slab(w,h,d,{front='plain',back=front,side='plain',colour=0xffffff,edge=0xffffff,at=V(0,0,0),r=min(w,h,d)*.09,turn=null,glow=0}={}){
   const f=(x,y,z)=>{const p=V(x,y,z);if(turn)p.applyEuler(turn);return p.add(at)}
   const W=w/2,H=h/2,D=d/2,i=W-r,j=H-r,l=D-r
   kit.sheet([f(-i,j,D),f(i,j,D),f(i,-j,D),f(-i,-j,D)],{print:front,colour,k:[1.06,1.06,.86,.86],glow})
   kit.sheet([f(i,j,-D),f(-i,j,-D),f(-i,-j,-D),f(i,-j,-D)],{print:back,colour,k:[1,1,.8,.8],glow})
   kit.sheet([f(-i,H,-l),f(i,H,-l),f(i,H,l),f(-i,H,l)],{print:side,colour,k:1.08})
   kit.sheet([f(-i,-H,l),f(i,-H,l),f(i,-H,-l),f(-i,-H,-l)],{print:side,colour,k:.56})
   kit.sheet([f(W,j,l),f(W,j,-l),f(W,-j,-l),f(W,-j,l)],{print:side,colour,k:[1,1,.74,.74]})
   kit.sheet([f(-W,j,-l),f(-W,j,l),f(-W,-j,l),f(-W,-j,-l)],{print:side,colour,k:[.9,.9,.66,.66]})
   for(const s of [-1,1]){
    kit.sheet([f(-i,s*j,s*D),f(-i,s*H,s*l),f(i,s*H,s*l),f(i,s*j,s*D)],{colour:edge,k:1.1})
    kit.sheet([f(-i,-s*j,s*D),f(-i,-s*H,s*l),f(i,-s*H,s*l),f(i,-s*j,s*D)],{colour:edge,k:.8})
    kit.sheet([f(s*i,j,D),f(s*W,j,l),f(s*W,-j,l),f(s*i,-j,D)],{colour:edge,k:1})
    kit.sheet([f(s*i,j,-D),f(s*W,j,-l),f(s*W,-j,-l),f(s*i,-j,-D)],{colour:edge,k:.8})
   }
   return kit
  },
  rope(path,r,colour,n=6,sub=1){
   const curve=path.length>2?new T.CatmullRomCurve3(path):null
   const steps=curve?path.length*sub:1,at=t=>curve?curve.getPoint(t):path[0].clone().lerp(path[1],t)
   for(let i=0;i<steps;i++){
    const p=at(i/steps),q=at((i+1)/steps),d=q.clone().sub(p).normalize()
    const x=V(0,1,0).cross(d);if(x.lengthSq()<.02)x.set(1,0,0);x.normalize();const y=d.clone().cross(x)
    kit.net(n,1,(u,v)=>p.clone().lerp(q,v).addScaledVector(x,r*cos(u*tau)).addScaledVector(y,r*sin(u*tau)),{colour})
   }
   return kit
  },
  turn(profile,{colour=0xffffff,n=28,at=V(0,0,0),shade=()=>1,glow=0,print='plain',wrap=[4,1],bulge=0,gores=0,spin=null}={}){
   const last=profile.length-1
   return kit.net(n,last*(profile.fine||1),(u,v)=>{
    const s=v*last,i=min(last-1,floor(s)),f=s-i,A=u*tau
    const [r0,y0]=profile[i],[r1,y1]=profile[i+1]
    const r=(r0+(r1-r0)*f)*(1+bulge*abs(sin(gores*A/2)))
    const p=V(r*sin(A),y0+(y1-y0)*f,r*cos(A));if(spin)p.applyEuler(spin)
    return p.add(at)
   },{colour,shade,glow,print,wrap})
  },
  build(){
   const g=new T.BufferGeometry()
   for(const [key,array,n] of [['position',pos,3],['normal',nor,3],['uv',uvs,2],['color',col,3],['finish',fin,2]])g.setAttribute(key,new T.Float32BufferAttribute(array,n))
   g.setIndex(idx);return g
  }
 }
 return kit
}
const crew=[0xe8663f,0x1b9c86,0x2f63b8,0x8a4fa8]
const cream=0xffecca,ink=0x24374f,red=0xd8402a,blue=0x1f57a4,gold=0xffbd2e,teal=0x17a79a,wood=0xb9713a,twine=0xc99762
// Work out the stops once. The route composes each picture around the same anchors.
export const letterCount=2753,sparkCount=41327,packageCount=23,projectCount=42,teamCount=22
export const spots={
 plan:V(-4.9,19.1,-58.6),fan:V(4.4,12.7,-66.2),judge:V(9.3,14.6,-66.6),
 samson:V(-9.8,24.3,-186),omnivalor:V(8,24.6,-208),clearmove:V(23,29,-212),ontheway:V(38,32,-215),toolsense:V(53,28.4,-217)
}
// What each picture must hold: stop, anchor, width, height and how far its middle sits above the anchor.
export const frames=[
 [1,spots.plan,5.5,4.2,0],[2,spots.fan,6.1,4.3,.35],[3,spots.judge,5.2,5.4,-.8],
 [11,spots.omnivalor,7.9,7.9,.05],[12,spots.clearmove,9.4,7.4,0],[13,spots.ontheway,8.5,6.2,-1.05],[14,spots.toolsense,6.9,4.7,.45]
]
// The year is a river of post in the air. s is the distance from the visitor's side.
export const stream={x:66,z:-196,length:206,across:14,rows:Math.ceil(letterCount/14)}
export function streamPoint(s,out=V(0,0,0)){
 const far=max(0,s),bend=smooth(4,58,far)
 return out.set(stream.x+3.4-bend*(8.2-12.6*sin(far*.0405-.48)),21.4+far*.021+1.15*sin(far*.071+.8)*bend,stream.z-s)
}
export function airmail(scene,atlas){
 const world=new T.Group();scene.add(world)
 const paint=inks(atlas),solids=[]
 const group=(at,parent=world)=>{const g=new T.Group();if(at)g.position.copy(at);parent.add(g);return g}
 function mesh(kit,parent,name){
  const m=new T.Mesh(kit.build?kit.build():kit,paint);m.name=name;parent.add(m);m.frustumCulled=false;solids.push(m);return m
 }
 function flock(kit,count,parent,name,shifts){
  const g=kit.build(),m=new T.InstancedMesh(g,paint,count)
  g.setAttribute('shift',new T.InstancedBufferAttribute(new Float32Array(count*2),2))
  if(shifts)for(let i=0;i<count;i++)g.attributes.shift.setXY(i,...shifts(i))
  m.name=name;m.frustumCulled=false;parent.add(m);solids.push(m);return m
 }
 const pose=new T.Object3D()

 // 1 Plan once. A plan with four briefs along its perforations.
 const W=5.2,H=3.9,top=H*300/768,briefHeight=H-top,briefWidth=W/4
 const plan=group(spots.plan);plan.rotation.set(-.05,-.16,.035)
 const ripple=(x,y,t)=>.13*sin(x*1.15+t*1.3)+.05*sin(x*2.3-y*1.1+t*1.9)
 const header=press().net(20,6,(u,v)=>V((u-.5)*W,H/2-v*top,0),{print:'plan',glow:.4})
 {
  // Print only the upper part of the sheet on the plan itself.
  const g=header.build(),uv=g.attributes.uv,[,y,,Y]=plate('plan'),span=(Y-y)*300/768
  for(let i=0;i<uv.count;i++)uv.setY(i,y+(uv.getY(i)-y)*span/(Y-y))
  header.built=g
 }
 const headerMesh=mesh(header.built,plan,'Plan'),flatHeader=headerMesh.geometry.attributes.position.array.slice()
 const pin=mesh(press().turn([[0,.16],[.12,.15],[.17,.07],[.15,0],[.05,-.03],[.05,-.1]],{colour:red,n:18,spin:new T.Euler(PI/2,0,0)}),plan,'Plan')
 pin.position.set(-W/2+.1,H/2-.1,.2)
 const pin2=pin.clone();pin2.position.x*=-1;plan.add(pin2);solids.push(pin2)

 // 2 Fan out. Each brief folds into its own dart. Flat corners and folded corners share one sheet.
 const L=briefHeight,w=briefWidth/2-.006
 const flat=[[0,L/2],[-w,L/2],[-w,-L/2],[-.13,-L/2],[0,-L/2],[.13,-L/2],[w,-L/2],[w,L/2]].map(([x,y])=>[x,y,0])
 const dart=[[0,-.02,-L/2],[-.13,.055,.12],[-.79,.1,L/2],[-.045,0,L/2],[0,-.34,L/2],[.045,0,L/2],[.79,.1,L/2],[.13,.055,.12]]
 // Fold the flat brief in the plane of the dart so the paper never turns inside out.
 const tris=[[0,1,2],[0,2,3],[0,3,4],[0,4,5],[0,5,6],[0,6,7]]
 const darts=crew.map((colour,i)=>{
  const g=new T.BufferGeometry(),n=tris.length*3,[x,y,X,Y]=plate('plan')
  const uv=[],col=[],fin=[],c=new T.Color()
  for(const [j,tri] of tris.entries())for(const k of tri){
   const [a,b]=flat[k],u=(i+.5+a/briefWidth)/4,v=(300+(.5-b/L)*468)/768
   uv.push(x+(X-x)*u,y+(Y-y)*v)
   c.set(0xffffff);col.push(c.r,c.g,c.b);fin.push(.55,1)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(n*3),3))
  g.setAttribute('normal',new T.Float32BufferAttribute(new Float32Array(n*3).fill(.57),3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setAttribute('finish',new T.Float32BufferAttribute(fin,2))
  const m=mesh(g,world,'Brief'+i);m.userData.folds=true
  m.userData.tint=new T.Color(colour)
  return m
 })
 const white=new T.Color(0xffffff),mixed=white.clone(),back=V(0,0,0)
 const ends={from:V(0,0,0),to:V(0,0,0),q:new T.Quaternion(),q2:new T.Quaternion(),e:new T.Euler()}
 function brief(m,i,p,t){
  // The nose is the top of the brief. While it hangs, the sheet's own ripple moves it.
  const leave=smooth(1.05+.05*i,1.93-.03*(3-i),p),fold=smooth(.1,.62,leave),array=m.geometry.attributes.position.array
  const x0=(i-1.5)*briefWidth
  for(const [j,tri] of tris.entries())for(const [q,k] of tri.entries()){
   const [a,b]=flat[k],d=dart[k],o=(j*3+q)*3
   array[o]=a+(d[0]-a)*fold
   array[o+1]=(b*cos(fold*PI/2)*(1-fold)+d[1]*fold)
   array[o+2]=-b*sin(fold*PI/2)*(1-fold)+d[2]*fold+ripple(x0+a,H/2-top-L/2+b,t)*(1-fold)
  }
  const dyeing=m.geometry.attributes.color
  mixed.copy(white).lerp(m.userData.tint,.7*fold)
  for(let j=0;j<dyeing.count;j++)dyeing.setXYZ(j,mixed.r,mixed.g,mixed.b)
  dyeing.needsUpdate=m.geometry.attributes.position.needsUpdate=true
  ends.from.set(x0,H/2-top-L/2-.012,0).applyQuaternion(plan.quaternion).add(plan.position)
  // Four parallel courses open like a hand from one point.
  const lane=(i-1.5),bob=.1*sin(t*1.7+i*1.9)
  const gone=smooth(2.08,2.96,p)
  ends.to.copy(spots.fan).add(V(lane*1.52+.2*abs(lane),1.62-1.02*abs(lane+.14)+bob,-1.7-1.05*(1.5-abs(lane))-(i===2?.9:0)))
  ends.to.add(V(-7.4+lane*.5,-.4+.4*lane,-9-2.4*i).multiplyScalar(gone))
  // From the letter they turn back over our heads for the next plan.
  ends.to.add(back.set(9,11,36).multiplyScalar(smooth(3.02,3.9,p)))
  const u=leave
  m.position.copy(ends.from).lerp(ends.to,u)
  m.position.y+=1.1*sin(PI*u)*(.5+.3*i);m.position.x+=sin(PI*u)*lane*3;m.position.z+=sin(PI*u)*(2.4-.5*i)
  ends.q.copy(plan.quaternion)
  ends.q2.setFromEuler(ends.e.set(.31+.05*sin(t*1.3+i),-lane*.27-.1,-lane*.16+.07*sin(t*1.5+i*2),'YXZ'))
  m.quaternion.copy(ends.q).slerp(ends.q2,smooth(.16,.8,leave))
 }

 // 3 Judge hard. Four hand stamps, one per model family, read the same letter.
 const judge=group(spots.judge);judge.rotation.set(-.07,-.4,-.025)
 const paperW=4.7,paperH=3.23
 mesh(press().slab(paperW,paperH,.07,{front:'letter',back:'back',colour:0xffffff,edge:cream,r:.02}),judge,'Change')
 const markX=i=>-1.56+i*1.04,markY=-.86
 const marks=crew.map((c,i)=>{
  const m=mesh(press().sheet([V(-.52,.52,0),V(.52,.52,0),V(.52,-.52,0),V(-.52,-.52,0)],{print:'mark'+i}),judge,'Mark')
  m.position.set(markX(i),markY,.047);m.rotation.z=[.16,-.1,.08,-.17][i];return m
 })
 const stamps=crew.map((c,i)=>{
  const knob=[[0,1.52],[.09,1.51],[.18,1.46],[.235,1.37],[.25,1.27],[.22,1.15],[.15,1.05],[.105,.94],[.1,.8],[.13,.64],[.2,.52]]
  knob.fine=2
  const m=mesh(press()
   .turn(knob,{colour:wood,n:26,shade:(u,v)=>.88+.2*sin(u*tau*5+v*9)*.4+.16*(1-v)})
   .turn([[.2,.52],[.3,.5],[.31,.43],[.3,.39]],{colour:gold,n:26})
   .turn([[.3,.4],[.41,.385],[.445,.35],[.45,.2],[.43,.17]],{colour:c,n:30,shade:(u,v)=>1.15-.35*v})
   .turn([[.43,.17],[.44,.15],[.44,.03],[.42,.004],[0,.002]],{colour:0x3b2a35,n:30}),judge,'Stamp'+i)
  return m
 })
 function press4(p,t){
  for(let i=0;i<4;i++){
   // Each family stamps once on the way in, then one after another in a slow round.
   const strike=2.62+.075*i,arrive=1-smooth(0,.052,abs(p-strike))
   const beat=((t*.31+i*.25+.62)%1+1)%1,idle=t?(1-smooth(0,.075,abs(beat-.5)))*smooth(2.96,3,p)*(1-smooth(3,3.04,p)):0
   const k=max(arrive,idle),m=stamps[i],swing=smooth(0,1,k)
   m.position.set(markX(i)*(1.12-.12*swing),-1.93+(markY+1.93)*swing+.045*sin(t*1.4+i)*(1-swing),.34*(1-swing)+.085*swing+1.15*sin(PI*swing))
   m.rotation.set(2.2+(PI/2-2.2)*swing,0,(i-1.5)*-.06*(1-swing),'XYZ')
   // The mark stays after the first strike and lifts off again on the way back.
   marks[i].visible=p>strike
  }
 }

 // 4 SamsonOS. Forty-two letters circle the church the way the first projects left Kyiv.
 const [px,,pX]=plate('post0',0),print=pX-px
 const envelope=()=>press().slab(1.36,.93,.03,{front:'post0',back:'post0',edge:cream,r:.008,glow:.5})
 const projects=flock(envelope(),projectCount,world,'Project',i=>[(i*7%4)*print,0])
 function circle(p,t){
  for(let i=0;i<projectCount;i++){
   const u=i/projectCount,a=u*tau*2.35+t*.105+1.1*smooth(6,8,p),lift=u*9.6
   const r=8.15+1.5*sin(u*PI)+.35*sin(i*2.4)
   pose.position.set(spots.samson.x+r*cos(a),spots.samson.y-5.7+lift+.22*sin(t*1.1+i*1.7),spots.samson.z+r*sin(a))
   pose.rotation.set(-.12+.2*sin(i*1.3+t*.8),.42*cos(a)+.22*sin(i*2.1),.2*sin(i*1.9+t*.7),'YXZ')
   pose.updateMatrix();projects.setMatrixAt(i,pose.matrix)
  }
  projects.instanceMatrix.needsUpdate=true
 }

 // 5 Omnivalor. Two balloons, one parcel.
 const omni=group(spots.omnivalor)
 const cut=[[.001,3.28],[.36,3.24],[.76,3.11],[1.16,2.87],[1.49,2.53],[1.74,2.08],[1.85,1.6],[1.83,1.12],[1.67,.63],[1.4,.16],[1.08,-.27],[.78,-.62],[.55,-.9],[.46,-1.05]]
 cut.fine=2
 const skin=y=>{let i=0;while(i<cut.length-2&&cut[i+1][1]>y)i++;const [r,a]=cut[i],[R,b]=cut[i+1];return r+(R-r)*(a-y)/(a-b)}
 const balloon=(a,b,label,span)=>{
  const k=press().turn(cut,{n:96,gores:16,bulge:.034,glow:.52,colour:u=>floor(u*16+.0001)%2?a:b,shade:(u,v)=>(.83+.19*abs(sin(u*tau*8))**.6)*(1.08-.32*v)})
  // A cream belt carries the city's name around the front.
  k.net(96,4,(u,v)=>{const y=1.86-v*.82,A=u*tau,r=skin(y)*(1+.034*abs(sin(8*A)))+.02;return V(r*sin(A),y,r*cos(A))},{colour:cream,glow:.4,shade:(u,v)=>.96-.1*v})
  k.net(40,4,(u,v)=>{const y=1.79-v*.68,A=(u-.5)*span,r=skin(y)*1.034+.035;return V(r*sin(A),y,r*cos(A))},{print:label})
  k.turn([[.47,-1.04],[.5,-1.09],[.5,-1.15],[.45,-1.2]],{colour:wood,n:28})
  return k
 }
 const pair=[balloon(red,0xffd9a6,'kyiv',1.55),balloon(teal,0xfff0cf,'stockholm',2.1)].map((k,i)=>{
  const m=mesh(k,omni,'Balloon'+i);return m
 })
 const cargo=mesh(press().slab(2.15,1.4,1.4,{front:'kraft0',back:'kraft1',side:'kraft1',edge:0xc98a4d,r:.07}),omni,'Cargo')
 const cords=Array.from({length:6},()=>mesh(press().rope([V(0,0,0),V(0,1,0)],.022,twine),omni,'Cord'))
 const upright=V(0,1,0),from=V(0,0,0),to=V(0,0,0)
 function stretch(m,a,b){
  m.position.copy(a);to.copy(b).sub(a);m.scale.set(1,to.length(),1);m.quaternion.setFromUnitVectors(upright,to.normalize())
 }
 function carry(p,t){
  pair.forEach((m,i)=>{
   const s=i?1:-1
   m.position.set(s*2.03+.05*sin(t*.7+i*2),(i?.52:-.36)+.1*sin(t*.9+i*2.2),i?-.75:.35)
   m.rotation.set(.02*sin(t*.8+i),s*-.1+.05*sin(t*.35+i),s*-.075+.022*sin(t*.75+i))
  })
  cargo.position.set(.05*sin(t*.7),-3.05+.07*sin(t*.9+.5),0)
  cargo.rotation.set(0,-.36+.06*sin(t*.5),.026*sin(t*.8))
  omni.updateMatrixWorld(true)
  for(let j=0;j<6;j++){
   const i=j<3?0:1,a=(j%3)*tau/3+(i?.5:0)
   from.set((i?1:-1)*(.96-.3*(j%3===2)),.7,[-.5,.5,0][j%3]).applyQuaternion(cargo.quaternion).add(cargo.position)
   const h=V(.45*sin(a),-1.19,.45*cos(a)).applyQuaternion(pair[i].quaternion).add(pair[i].position)
   stretch(cords[j],from,h)
  }
 }

 // 6 Clearmove. A folded flock that grows from nothing to twenty-two.
 const clear=group(spots.clearmove)
 const body=press()
  .fold([V(.24,-.02,0),V(0,.03,.1),V(0,-.2,0)],0xffffff,1).fold([V(.24,-.02,0),V(0,-.2,0),V(0,.03,-.1)],0xffffff,.82)
  .fold([V(-.24,-.02,0),V(0,-.2,0),V(0,.03,.1)],0xffffff,.94).fold([V(-.24,-.02,0),V(0,.03,-.1),V(0,-.2,0)],0xffffff,.78)
  .fold([V(.24,-.02,0),V(0,.09,0),V(0,.03,.1)],0xffffff,1.05).fold([V(-.24,-.02,0),V(0,.03,.1),V(0,.09,0)],0xffffff,1)
  .fold([V(.24,-.02,0),V(0,.03,-.1),V(0,.09,0)],0xffffff,.9).fold([V(-.24,-.02,0),V(0,.09,0),V(0,.03,-.1)],0xffffff,.88)
 for(const s of [-1,1])body
  .fold([V(.08,-.1,s*.045),V(.2,.06,s*.03),V(.66,.43,0)],0xffffff,s>0?1:.8).fold([V(.08,-.1,s*.045),V(.66,.43,0),V(.22,-.08,0)],0xffffff,s>0?.86:.7)
  .fold([V(.66,.43,0),V(.6,.35,s*.025),V(.86,.31,0)],red,1)
  .fold([V(-.08,-.1,s*.045),V(-.78,.4,0),V(-.2,.06,s*.03)],0xffffff,s>0?1:.82).fold([V(-.08,-.1,s*.045),V(-.22,-.08,0),V(-.78,.4,0)],0xffffff,s>0?.86:.72)
 const wing=s=>press()
  .fold([V(.23,0,0),V(.05,.035,s*.5),V(0,.02,0)],0xffffff,1.03,.75,'craft0').fold([V(.23,0,0),V(.02,-.03,s*1.02),V(.05,.035,s*.5)],0xffffff,.95,.75,'craft0')
  .fold([V(-.23,0,0),V(0,.02,0),V(.05,.035,s*.5)],0xffffff,.92,.75,'craft1').fold([V(-.23,0,0),V(.05,.035,s*.5),V(-.1,-.045,s*1.0)],0xffffff,.84,.75,'craft1')
  .fold([V(.05,.035,s*.5),V(.02,-.03,s*1.02),V(-.1,-.045,s*1.0)],0xffffff,.9,.75)
 const cranes=[flock(body,teamCount,clear,'Crane'),flock(wing(1),teamCount,clear,'CraneWing'),flock(wing(-1),teamCount,clear,'CraneWing')]
 const plumage=[0xf2653f,0xff9a78,0xffc342,0x45c4b6,0x7ea6ea].map(c=>new T.Color(c))
 for(const m of cranes)for(let i=0;i<teamCount;i++)m.setColorAt(i,plumage[(i*3+floor(i/5))%5])
 const wingAt=new T.Matrix4(),craneAt=new T.Matrix4(),beat=new T.Euler()
 const ranks=[1,2,3,4,5,7].flatMap((wide,rank)=>Array.from({length:wide},(_,place)=>[rank,place,wide]))
 // The flock keeps one distance per bird, so no wing can reach its neighbour.
 function flockOn(p,t){
  for(let i=0;i<teamCount;i++){
   // A wedge of ranks: one leads, then two, three, four, five and seven.
   const [rank,place,wide]=ranks[i]
   // One after another they catch up from below and behind us.
   const join=smooth(8.16+.031*i,8.4+.026*i,p),late=1-join
   pose.position.set(
    3.75-1.56*rank-late*(3+.1*i)+.05*sin(t*.8+i),
    ((wide-1)/2-place)*1.04+.07*sin(t*1.1+i*1.3)-9*late,
    .42*(place%2?1:-1)-.32*rank+28*late)
   pose.rotation.set(.05*sin(t*.9+i),.12+.05*sin(t*.6+i*2),.1+.05*sin(t*1.1+i),'YXZ');pose.scale.setScalar(1);pose.updateMatrix()
   craneAt.copy(pose.matrix);cranes[0].setMatrixAt(i,craneAt)
   const flap=.2+.43*sin(t*3.1+i*.83)
   for(const [j,side] of [[1,1],[2,-1]]){
    wingAt.makeRotationFromEuler(beat.set(-side*flap,0,0)).setPosition(0,.05,side*.035)
    cranes[j].setMatrixAt(i,wingAt.premultiply(craneAt))
   }
  }
  for(const m of cranes)m.instanceMatrix.needsUpdate=true
 }

 // 7 OnTheWay. The mail ship of the sky and a growing load.
 const way=group(spots.ontheway),ship=group(null,way)
 const R=1.47,half=3.65
 const hullR=x=>{const u=(x+half)/(2*half);return R*sqrt(max(0,1-abs(2*u-1.16)**2.35/(u>.58?.84**2.35:1.16**2.35)))}
 const hull=press().net(72,56,(u,v)=>{
  const q=.5-.5*cos(v*PI),x=half-2*half*q,A=u*tau,r=hullR(x)*(1+.012*abs(sin(6*A)))
  return V(x,r*cos(A),r*sin(A))
 },{glow:.24,colour:(u,v)=>{
  const q=.5-.5*cos(v*PI);if(q<.105)return red
  if(q>.83&&q<.885)return blue
  return floor(u*12+.5)%6===3?red:cream
 },shade:u=>.9+.1*abs(sin(u*tau*6))})
 // The city's name bends with the hull on both sides.
 for(const s of [-1,1])hull.net(36,5,(u,v)=>{
  const x=(-1.72+u*3.5)*s-.08,A=s*(PI/2-.37+v*.5),r=hullR(x)*1.013+.018
  return V(x,r*cos(A),r*sin(A))
 },{print:'hull'})
 for(let i=0;i<4;i++){
  const a=i*PI/2+PI/4,fin=(x,r)=>V(x,r*cos(a),r*sin(a)),n=V(0,-sin(a),cos(a)).multiplyScalar(.035)
  const f=[fin(-2.28,1.02),fin(-2.95,1.79),fin(-3.72,1.75),fin(-3.52,.32)]
  for(const s of [-1,1])hull.sheet(f.map(q=>q.clone().addScaledVector(n,s)),{colour:red,k:s>0?1.05:.86,glow:.2,print:'craft1'})
  for(let j=0;j<4;j++){const q=f[j],r=f[(j+1)%4];hull.sheet([q.clone().add(n),r.clone().add(n),r.clone().sub(n),q.clone().sub(n)],{colour:cream})}
 }
 mesh(hull,ship,'Hull')
 const cabin=press().net(30,10,(u,v)=>{
  const A=u*tau,c=cos(A),s=sin(A),k=.56,x=.98*Math.sign(c)*abs(c)**k,z=.36*Math.sign(s)*abs(s)**k
  const y=-1.42-v*.6,e=1-.17*v*v;return V(x*e+.36,y,z*e)
 },{colour:(u,v)=>v>.22&&v<.66&&floor(u*30)%3?0xffd876:v>.7&&v<.8?red:ink,shade:(u,v)=>1.06-.2*v})
 cabin.net(24,1,(u,v)=>{const A=u*tau,c=cos(A),s=sin(A),k=.56;return V((.98*Math.sign(c)*abs(c)**k*.83*v)+.36,-2.02,.36*Math.sign(s)*abs(s)**k*.83*v)},{colour:ink,shade:()=>.75})
 for(const x of [-.3,1.05])for(const s of [-1,1])cabin.rope([V(x,-1.5,s*.2),V(x*.98,-1.29,s*.3)],.03,wood)
 for(const s of [-1,1]){
  cabin.rope([V(-.72,-1.74,s*.24),V(-1.22,-1.67,s*.58)],.035,ink)
  cabin.turn([[.001,.3],[.12,.26],[.17,.1],[.16,-.12],[.09,-.27],[.001,-.29]],{colour:gold,n:18,at:V(-1.3,-1.66,s*.62),spin:new T.Euler(0,0,PI/2)})
 }
 mesh(cabin,ship,'Cabin')
 const props=[-1,1].map(s=>{
  const k=press().turn([[.001,.09],[.05,.05],[.055,-.05]],{colour:red,n:14,spin:new T.Euler(0,0,PI/2)})
  for(const a of [0,tau/3,tau/1.5]){
   const b=(r,q,x)=>V(x,r*cos(a)-q*sin(a),r*sin(a)+q*cos(a))
   k.sheet([b(.05,-.035,.02),b(.38,-.075,.05),b(.38,.055,-.02),b(.05,.035,-.02)],{colour:wood})
  }
  const m=mesh(k,ship,'Propeller');m.position.set(-1.68,-1.66,s*.62);return m
 })
 const loadSize=[.36,.48,.62,.78,.96]
 const parcels=loadSize.map((s,i)=>{
  const k=press().slab(s*1.22,s,s,{front:'kraft'+i%2,back:'kraft'+(i+1)%2,side:'kraft'+(i+1)%2,edge:0xc98a4d,r:s*.045,at:V(0,-s/2-.5,0)})
  k.rope([V(0,.35,0),V(0,-.5,0)],.02,twine)
  for(const q of [-1,1])k.rope([V(0,-.28,0),V(q*s*.5,-.5,0)],.016,twine)
  return mesh(k,way,'Parcel'+i)
 })
 const loadX=[-2.45,-1.72,-.82,.28,1.62]
 function sail(p,t){
  ship.rotation.set(.02*sin(t*.7),0,.028*sin(t*.55))
  ship.position.y=.1*sin(t*.8)
  props.forEach((m,i)=>{m.rotation.x=t*7.3+i})
  parcels.forEach((m,i)=>{
   // The rig hangs from a keel rail, clear of the cabin.
   m.position.set(loadX[i],ship.position.y-2.56+loadX[i]*.028*sin(t*.55),0)
   m.rotation.set(.045*sin(t*1.1+i*.9),0,.05*sin(t*.9+i*.7))
  })
  rail.position.y=ship.position.y;rail.rotation.z=.028*sin(t*.55)
 }
 const rail=mesh((()=>{
  const k=press().rope([V(-2.75,-2.2,0),V(2.2,-2.2,0)],.045,wood,8)
  for(const [x,y] of [[-2.35,-1.08],[-1.3,-1.44],[1.75,-1.42]])for(const s of [-1,1])k.rope([V(x,-2.2,0),V(x+.05,y,s*.3)],.02,ink)
  return k
 })(),way,'Rail')

 // 8 ToolSense. A pop-up card with the machines a team looks after.
 const tool=group(spots.toolsense),cardW=6.1,cardD=2.57
 const panel=(front,s)=>press().slab(cardW,cardD,.07,{front,back:'craft1',edge:cream,r:.02,at:V(0,s*cardD/2,0)})
 const wall=mesh(panel('wall',1),tool,'Wall'),floorCard=mesh(panel('floor',-1),tool,'Floor')
 const machine=(print,w,h,colour)=>{
  const k=press().sheet([V(-w/2,h,.022),V(w/2,h,.022),V(w/2,0,.022),V(-w/2,0,.022)],{print,glow:.1})
  k.sheet([V(-w/2,h,-.022),V(w/2,h,-.022),V(w/2,0,-.022),V(-w/2,0,-.022)],{print,k:.82})
  return k
 }
 // Each machine has its own tag on a string, like every asset a team keeps running.
 const machines=[['digger',2.62,1.82,.72,.62,-.55,1.02],['fork',1.98,1.55,-1.72,.98,-.66,.9],['scrub',1.36,1.36,2.05,1.18,.27,.92]].map(([id,w,h,x,z,tx,ty],i)=>{
  const m=mesh(machine(id,w,h),floorCard,'Machine'+i);m.position.set(x,-z,.062)
  const k=press().sheet([V(-.19,-.17,0),V(.19,-.17,0),V(.19,-.835,0),V(-.19,-.835,0)],{print:'tag'+(i+1)%3,glow:.3}).rope([V(0,.02,-.01),V(0,-.26,.006)],.011,red)
  const tag=mesh(k,m,'Tag'+i);tag.position.set(tx,ty,.1);m.userData.tag=tag
  return m
 })
 function open(p,t){
  const e=smooth(10.36,10.95,p)*(1-smooth(11.14,11.8,p)*.6),angle=.18+(PI*.55-.18)*e
  tool.rotation.set(.3+.02*sin(t*.6),.12+.035*sin(t*.4),.02*sin(t*.5))
  // Both leaves turn on the spine. The cut-outs stay parallel to the back leaf, as in a real pop-up.
  wall.rotation.x=-.12;floorCard.rotation.x=-.12+angle-PI
  machines.forEach((m,i)=>{m.rotation.x=PI-angle;m.userData.tag.position.z=.034+.066*e;m.userData.tag.rotation.z=.11*sin(t*1.6+i*1.4)})
 }

 // 9 One year. Every letter is one pull request, every parcel one package, every spark one contribution.
 const river=group(null)
 const letters=(()=>{
  const g=new T.InstancedBufferGeometry(),k=press()
  k.sheet([V(-.62,.012,-.42),V(.62,.012,-.42),V(.62,.012,.42),V(-.62,.012,.42)],{print:'post0',glow:.45})
  k.sheet([V(.62,-.012,-.42),V(-.62,-.012,-.42),V(-.62,-.012,.42),V(.62,-.012,.42)],{print:'back',k:.8})
  const base=k.build();for(const key of Object.keys(base.attributes))g.setAttribute(key,base.attributes[key])
  g.setIndex(base.index)
  const slot=new Float32Array(letterCount*4)
  for(let i=0;i<letterCount;i++){
   const row=floor(i/stream.across),col=i%stream.across
   slot.set([(col-(stream.across-1)/2)*1.5+.24*sin(i*7.13),row*stream.length/stream.rows+.2*(col%2)*1.6,(i*13+row)%4*print,i*2.399],i*4)
  }
  g.setAttribute('slot',new T.InstancedBufferAttribute(slot,4));g.instanceCount=letterCount
  return g
 })()
 const course=`
  uniform float clock,arrive;
  vec3 path(float s){
   float far=max(0.,s),bend=smoothstep(4.,58.,far);
   return vec3(${stream.x.toFixed(2)}+3.4-bend*(8.2-12.6*sin(far*.0405-.48)),21.4+far*.021+1.15*sin(far*.071+.8)*bend,${stream.z.toFixed(2)}-s);
  }`
 const flow={atlas:{value:atlas},clock:{value:0},arrive:{value:0},grain:{value:2}}
 const lettersMesh=new T.Mesh(letters,new T.ShaderMaterial({side:T.DoubleSide,vertexColors:true,alphaToCoverage:true,uniforms:flow,fragmentShader:lighting,vertexShader:varyings+course+`
  attribute vec4 slot;
  void main(){
   float L=${stream.length.toFixed(1)},s=mod(slot.y+clock,L)-9.-(1.-arrive)*(L+12.);
   vec3 c=path(s),ahead=path(s+.4)-path(s-.4);
   vec2 way=normalize(ahead.xz);
   // Every letter rides its own small swell but keeps its lane.
   float swell=sin(slot.w+clock*1.7),roll=.26*sin(slot.w*1.7+clock*1.3)+.045*slot.x,lift=.34+.13*sin(slot.w*2.3);
   vec3 q=position,n=normal;
   mat2 a=mat2(cos(roll),sin(roll),-sin(roll),cos(roll)),b=mat2(cos(lift),sin(lift),-sin(lift),cos(lift));
   q.xy=a*q.xy;n.xy=a*n.xy;q.yz=b*q.yz;n.yz=b*n.yz;
   vec2 side=vec2(-way.y,way.x);
   vec3 place=c+vec3(side.x,0.,side.y)*slot.x;place.y+=.16*swell+.028*slot.x*slot.x*.3;
   vec3 turned=vec3(side.x*q.x-way.x*q.z,q.y,side.y*q.x-way.y*q.z);
   norm=mat3(viewMatrix)*vec3(side.x*n.x-way.x*n.z,n.y,side.y*n.x-way.y*n.z);
   tc=uv+vec2(position.y>0.?slot.z:0.,0.);dye=color.rgb;skin=finish;
   point=(viewMatrix*vec4(place+turned,1.)).xyz;
   sunward=mat3(viewMatrix)*vec3(-.052,.065,-1.);
   gl_Position=projectionMatrix*vec4(point,1.);
  }`}))
 lettersMesh.frustumCulled=false;river.add(lettersMesh)
 const dust=new T.BufferGeometry()
 {
  let seed=9127;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const p=new Float32Array(sparkCount*3)
  for(let i=0;i<sparkCount;i++){
   // Dense over the letters, thinning out to both banks.
   const x=(rand()+rand()+rand()-1.5)*15.5
   p.set([x,rand()*stream.length,.55+rand()*rand()*2.5+.0084*x*x],i*3)
  }
  dust.setAttribute('position',new T.BufferAttribute(p,3))
 }
 const sparks=new T.Points(dust,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:flow,vertexShader:course+`
  uniform float grain;varying float fade,warm;
  void main(){
   float L=${stream.length.toFixed(1)},s=mod(position.y+clock*1.25,L)-9.-(1.-arrive)*(L+12.);
   vec3 c=path(s),ahead=path(s+.4)-path(s-.4);vec2 way=normalize(ahead.xz);
   float seed=fract(position.x*43.7+position.y*17.1);
   vec3 q=c+vec3(-way.y,0.,way.x)*position.x;q.y+=position.z+.3*sin(seed*6.28+clock*2.);
   vec4 v=viewMatrix*vec4(q,1.);
   gl_Position=projectionMatrix*v;gl_PointSize=clamp(grain*(26.+30.*seed)/-v.z,1.1*grain*.5,grain*4.5);
   warm=seed;fade=(.56+.44*sin(seed*60.+clock*3.2))*smoothstep(1.5,7.,-v.z);
  }`,fragmentShader:`varying float fade,warm;void main(){
   float d=length(gl_PointCoord-.5);if(d>.5)discard;
   gl_FragColor=vec4(mix(vec3(.93,.27,.02),vec3(1.,.66,.09),warm),fade*(1.-smoothstep(.2,.5,d)));
   #include <colorspace_fragment>
  }`}))
 sparks.frustumCulled=false;river.add(sparks)
 const packages=flock(press().slab(1.34,1.02,1.02,{front:'kraft0',back:'kraft1',side:'kraft1',edge:0xc98a4d,r:.05}),packageCount,river,'Package')
 const a0=V(0,0,0),b0=V(0,0,0)
 function year(p,t){
  const arrive=smooth(11.08,11.86,p)
  flow.clock.value=t*.62;flow.arrive.value=arrive
  for(let i=0;i<packageCount;i++){
   const span=118,s=((8+i*span/packageCount+t*.62)%span+span)%span-3-(1-arrive)*(stream.length+12)
   streamPoint(s,a0);streamPoint(s+.4,b0);b0.sub(a0).normalize()
   const lane=[-3.6,2.9,-.4,4.7,-5.2][i%5]
   pose.position.set(a0.x-b0.z*lane,a0.y+2.02+.0084*lane*lane+.12*sin(t*1.1+i*1.9),a0.z+b0.x*lane)
   pose.rotation.set(.07*sin(t+i),i*1.31+.12*sin(t*.5+i),.07*cos(t*.9+i*2),'YXZ');pose.scale.setScalar(1);pose.updateMatrix();packages.setMatrixAt(i,pose.matrix)
  }
  packages.instanceMatrix.needsUpdate=true
 }

 // Post travels with the visitor: it comes in from the right and stays behind on the left.
 function drift(g,home,k,p,back=4,away=9){
  const e=p-k
  g.position.copy(home);g.position.x+=back*smooth(.3,.98,-e)-away*smooth(.3,.98,e);g.position.y+=1.5*smooth(.1,1,abs(e))
 }
 const waves=headerMesh.geometry.attributes.position
 function update(p,t){
  const at=(g,a,b)=>(g.visible=p>a&&p<b)
  if(at(plan,.5,3)){
   plan.position.copy(spots.plan).add(a0.set(-4,32,0).multiplyScalar(1-smooth(.5,.97,p)))
   for(let i=0;i<waves.count;i++)waves.array[i*3+2]=flatHeader[i*3+2]+ripple(flatHeader[i*3],flatHeader[i*3+1],t)
   waves.needsUpdate=true
  }
  for(const [i,m] of darts.entries())if(at(m,.5,4))brief(m,i,p,t)
  if(at(judge,2,4)){
   judge.position.copy(spots.judge).add(a0.set(13,2.5,3).multiplyScalar(1-smooth(2.06,2.6,p)));press4(p,t)
  }
  // The flying post keeps its original local clock once we reach SamsonOS.
  // Its orbit begins over the square, before the bird turns towards Podil.
  p=p<7?p-1:p<10?6+(p-7)/3:p-3
  if(at(projects,5,8.9))circle(p,t)
  if(at(omni,7,9)){drift(omni,spots.omnivalor,8,p,16);carry(p,t)}
  if(at(clear,8,10)){drift(clear,spots.clearmove,9,p,0);flockOn(p,t)}
  if(at(way,9,11)){drift(way,spots.ontheway,10,p);way.rotation.y=.33;sail(p,t)}
  if(at(tool,10,12)){drift(tool,spots.toolsense,11,p);open(p,t)}
  if(at(river,11,14))year(p,t)
 }
 return {update,world,solids}
}
