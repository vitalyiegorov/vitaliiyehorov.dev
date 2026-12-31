import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const {sin,cos,PI}=Math,tau=2*PI
export function landscape(scene,atlas,gardenTree){
 // A rolled double lip, inset face and milled rim. The opening is on the bridge approach.
 const ring=new T.Group();scene.add(ring);ring.position.set(0,4.49,-84)
 const rim=new T.LatheGeometry([[0,-.116],[.573,-.116],[.601,-.144],[.638,-.167],[.706,-.151],[.732,-.104],[.732,.104],[.706,.151],[.638,.167],[.601,.144],[.573,.116],[0,.116]].map(([x,y])=>new T.Vector2(x,y)),48).rotateX(PI/2)
 const gold=new T.ShaderMaterial({vertexShader:`
 varying vec3 normalV,pt;varying vec2 tc;
 void main(){normalV=normalMatrix*mat3(instanceMatrix)*normal;pt=(modelViewMatrix*instanceMatrix*vec4(position,1.)).xyz;tc=uv;gl_Position=projectionMatrix*vec4(pt,1.);}
 `,fragmentShader:`varying vec3 normalV,pt;varying vec2 tc;
 void main(){
  vec3 n=normalize(normalV),r=reflect(normalize(pt),n);
  float q=r.y+.25*r.x, shine=.5+.5*sin(q*6.+1.2);
  vec3 c=mix(vec3(.82,.266,.018),vec3(1.,.823,.265),shine*.77+.23*n.y);
  c+=vec3(.29,.34,.28)*smoothstep(.796,1.,shine);
  if(abs(tc.y-.5)>.391)c=mix(vec3(.945,.43,.031),vec3(1.,.86,.358),smoothstep(-.72,.92,r.y+r.x*.44+.38*cos(6.283*tc.x)));
  if(abs(tc.y-.5)<.065)c*=.72+.16*sin(tc.x*345.)+.082*sin(q*5.);
  c=mix(c,vec3(1.,.779,.586),smoothstep(27.,125.,-pt.z)*.74);
  gl_FragColor=vec4(c,1.);
 }`})
 const coins=new T.InstancedMesh(rim,gold,13),poses=[];ring.add(coins)
 for(let i=0;i<13;i++){
  const a=i*tau/13,m=new T.Object3D()
  m.position.set(3.84*cos(a),3.84*sin(a),-1.17*sin(2*a))
  poses.push(m)
 }
 // The ring casts short broken streaks on the river.
 const gleams=[]
 for(let i=0;i<13;i++){
  const a=i*tau/13,x=3.84*cos(a),z=-84-1.17*sin(a*2)
  for(let k=0;k<8;k++){
   const w=.14+.46*(.5+.5*cos(i*13+k*4.9))
   gleams.push(new T.PlaneGeometry(w,.025+.016*(k%3)).rotateX(-PI/2).translate(x+.27*sin(k+i*4),-.131,z+.254*k))
  }
 }
 scene.add(new T.Mesh(mergeGeometries(gleams),new T.MeshBasicMaterial({color:0xffdd85,toneMapped:false})))
 const garden=new T.Group(),quay=new T.Group()
 scene.add(garden,quay);garden.position.set(43.14,10.06,-140.25);quay.position.set(22,0,-116)
 let seed=213,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 // The foreground stone, leaves and distant planted slopes share the city's paint and haze.
 const paint=new T.ShaderMaterial({vertexColors:true,side:T.DoubleSide,uniforms:{atlas:{value:atlas}},
  vertexShader:`
  varying vec3 ink;varying vec3 local;varying float depth;
  void main(){
   vec4 p=modelViewMatrix*vec4(position,1.);
   local=position;ink=color;depth=length(p.xyz);
   gl_Position=projectionMatrix*p;
  }`,
  fragmentShader:`
  varying vec3 ink;varying vec3 local;varying float depth;
  uniform sampler2D atlas;
  void main(){
   vec2 st=local.xz*.281+local.y*vec2(.073,.257);
   vec3 stroke=texture2D(atlas,vec2(.252,.505)+fract(st)*vec2(.245,.49)).rgb;
   vec3 c=ink*(.675+.495*stroke);
   if(local.y<-.31)c*=vec3(.56,.77,.89)+.58*stroke;
   float air=smoothstep(27.,159.,depth);
   gl_FragColor=vec4(mix(c,vec3(.69,.46,.39),air*.67),1.);
   #include <colorspace_fragment>
  }`})
 const batches=[]
 function colorize(g,color){
  let a=g.attributes.position,b=g.attributes.normal,data=new Float32Array(a.count*3)
  const c=new T.Color(color)
  for(let i=0;i<a.count;i++){
   let l=.66+.155*b.getZ(i)+.54*b.getY(i)-.25*b.getX(i)
   data[i*3]=c.r*l;data[i*3+1]=c.g*(.07+l*.88);data[i*3+2]=c.b*(.35+l*.57)
  }
  g.setAttribute('color',new T.BufferAttribute(data,3))
  batches.push(g.index?g.toNonIndexed():g)
 }
 function flush(group){
  const m=new T.Mesh(mergeGeometries(batches),paint)
  group.add(m);batches.length=0
 }
 const limestone=[0xf2c896,0xffd8a7,0xf5c591,0xffdeb0]
 function course(w,h,d,x,y,z,yaw=0,r=.047){
  colorize(new RoundedBoxGeometry(w,h,d,1,r).rotateY(yaw).translate(x,y,z),limestone[Math.floor(rand()*4)])
 }
 // The quay rises out of the water. Stagger the bond and leave actual mortar gaps.
 for(let i=0;i<3;i++)for(let j=0;j<8;j++){
  const t=(j-3.5)*2.29
  for(let s of [-1,1]){
   course(2.269,.954,1.14,t,i*.97+.455,s*9.14)
   course(2.164,.954,.88,s*8.81,i*.97+.455,(j-3.5)*2.183,PI/2)
  }
 }
 colorize(new T.BoxGeometry(17.78,3.02,18.55).translate(0,1.36,0),0xb98d68)
 flush(quay)
 // The hill belongs to the same riverbank seen from above the tiled quay.
 colorize(new T.CylinderGeometry(10.94,15.92,10.24,64).translate(0,-5.18,0),0x255349)
 const leaves=[0xd3f0fa,0xffe6a3,0xbae5ed,0xe6f4ce,0xfff0d7]
 for(let row=0;row<3;row++)for(let j=0;j<31;j++){
  const a=tau*(j+.491*row)/31,rad=12.02+row*1.52+rand()*.63
  const w=2.06+rand()*.69,h=4.16+rand()*1.08,drift=(rand()-.5)*.064
  gardenTree(sin(a+drift)*rad,-2.36-row*3.47+rand()*.65,cos(a+drift)*rad,h,w,leaves[(j+row*3)%5])
 }
 colorize(new T.CylinderGeometry(10.98,10.98,.16,64).translate(0,-.081,0),0xf2c993)
 for(let i=0;i<28;i++){
  let a=tau*i/28
  course(2.364,.59,.79,10.75*sin(a),.13,10.75*cos(a),a)
  course(2.373,.18,.91,10.75*sin(a),.48,10.75*cos(a),a)
  if(i%3===0)colorize(new T.CylinderGeometry(.49,.53,1.31,18).translate(10.72*sin(a),.646,10.72*cos(a)),0xffdeb9)
 }
 flush(garden)
 // Concentric clipped parterres. Their entrances alternate so the ring paths connect.
 const pts=[],col=[],idx=[],gardenDetail=[]
 // Leaf sprays grow from a central vein. Variation is seeded so the still and first frame agree.
 function sprig(x,y,z,scale,phase){
   for(let i=0;i<6;i++){
    let a=phase+i*2.39,l=scale*(.51+.61*rand()),w=.303*l,j=pts.length/3
    let u=sin(a)*l,v=cos(a)*l,d=(.16+rand()*.65)*l
    const c=new T.Color().lerpColors(new T.Color(0x235733),new T.Color(0xc0d845),.19+.57*rand())
    add(x,y,z,c.clone().multiplyScalar(.48))
    add(x+u*.44+w*cos(a),y+d*.51,z+v*.44-w*sin(a),c)
    add(x+u,y+d,z+v,c.clone().multiplyScalar(.84))
    add(x+u*.44-w*cos(a),y+d*.51,z+v*.44+w*sin(a),c)
    add(x+u*.51,y+d*.66+l*.12,z+v*.51,c.clone().multiplyScalar(1.48))
    gardenDetail.push(j,j+1,j+4,j+1,j+2,j+4,j+2,j+3,j+4,j+3,j,j+4)
   }
 }
 function add(x,y,z,c){pts.push(x,y,z);col.push(c.r,c.g,c.b)}
 function hedge(radius,start,end){
  const seg=Math.ceil((end-start)*radius*2.7),n=pts.length/3
  const prof=[[-.48,-.02,.16],[-.48,.65,.38],[-.401,.837,.79],[0,.897,1.24],[.401,.837,.93],[.48,.65,.51],[.48,-.02,.13]]
  for(let j=0;j<=seg;j++){
   let a=start+(end-start)*j/seg
   for(let [w,y,k] of prof)add(sin(a)*(radius+w),y,cos(a)*(radius+w),new T.Color(0x74a121).multiplyScalar(k))
   if(j===0)continue
   for(let k=0;k<6;k++){
    let q=n+j*7+k;idx.push(q-7,q,q+1,q-7,q+1,q-6)
   }
  }
  for(let a of [start,end]){
   let x=radius*sin(a),z=radius*cos(a)
   // Carry the clipped side profile around the end of each parterre.
   const cap=new T.LatheGeometry(prof.slice(3).reverse().map(([w,y])=>new T.Vector2(w,y)),16)
   colorize(cap.translate(x,0,z),0x73a326)
   // Radial leaf clusters follow the cut top out to the corners.
   for(let j=0;j<21;j++){
    const q=j*2.399,r=.391*Math.sqrt(j/21)
    sprig(x+r*cos(q),.892-.14*r,z+r*sin(q),.137+.045*cos(q),q)
   }
   for(let j=0;j<19;j++){
    const q=j*2.399
    sprig(x+.426*cos(q),.12+.74*rand(),z+.426*sin(q),.219,q)
   }
  }
  for(let j=0;j<Math.ceil((end-start)*radius*113);j++){
   let a=start+rand()*(end-start),h=rand(),s=rand()<.5?-1:1
   let r=radius+s*Math.min(.467,h*1.1),y=.923-Math.max(0,h-.232)*.22-Math.max(0,h-.49)*1.162
   let x=r*sin(a),z=r*cos(a),size=.111+rand()*.143
   let dx=sin(a)*s*size*(1.18-h),dz=cos(a)*s*size*(1.18-h),u=cos(a)*size*.58,w=-sin(a)*size*.58
   const dy=-h*size-.046,c=new T.Color().lerpColors(new T.Color(0x1d582e),new T.Color(0xb8da36),.41+rand()*.48-h*.65)
   let k=pts.length/3
   add(x,y,z,c.clone().multiplyScalar(.52));add(x+dx*.5+u,y+.43*dy,z+dz*.5+w,c)
   add(x+dx,y+dy,z+dz,c.clone().multiplyScalar(.65));add(x+dx*.5-u,y+.43*dy,z+dz*.5-w,c)
   add(x+dx*.53+.044*sin(a)*s,y+.43*dy+.052,z+dz*.53+.044*cos(a)*s,c.clone().multiplyScalar(1.38))
   gardenDetail.push(k,k+1,k+4,k+1,k+2,k+4,k+2,k+3,k+4,k+3,k,k+4)
  }
 }
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  let a=i*.84+j*tau/3;hedge(4.33+2.227*i,a+.149,a+tau/3-.148)
 }
 // Richer green on the rim above the river, and flecks of quartz in the sunny path.
 for(let i=0;i<27;i++){
  const a=1.62+rand()*2.94,r=11.8+rand()*1.7,y=rand()*2.51
  const x=sin(a)*r,z=cos(a)*r
  gardenTree(x,y-.51,z,3.04,1.46,leaves[i%5])
  for(let j=0;j<19;j++){
   const b=j*2.399,c=rand()*1.95
   sprig(x+1.09*sin(b)*sin(c),y-.51+1.26*cos(c),z+1.09*cos(b)*sin(c),.39,b)
  }
 }
 for(let i=0;i<1170;i++){
  const a=rand()*tau,r=3.23+rand()*6.97,x=r*sin(a),z=r*cos(a),k=pts.length/3
  const c=new T.Color([0xdfae83,0xffdfa8,0xffefd7,0xb88a70][i%4])
  let w=.016+rand()*.099
  add(x,.009,z,c);add(x+w,.011,z-.032,c);add(x+w*.39,.009,z+w*.73,c)
  gardenDetail.push(k,k+1,k+2)
 }
 flush(garden)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex([...idx,...gardenDetail])
 // Fade the fine silhouette before dropping the extra indices entirely.
 const blades=paint.clone()
 blades.uniforms.atlas.value=atlas
 blades.uniforms.coverage={value:1}
 blades.fragmentShader='uniform float coverage;\n'+blades.fragmentShader.replace('void main(){',`void main(){
    if(coverage<1. && fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>coverage)discard;`)
 g.addGroup(0,idx.length,0);g.addGroup(idx.length,gardenDetail.length,1)
 garden.add(new T.Mesh(g,[paint,blades]))
 return (progress,t)=>{
  // solid all the way: under water while the crane works, then it rises out of the river
  ring.position.y=4.49-9.6*(1-T.MathUtils.smoothstep(Math.abs(progress),.1,.72))
  if(progress<1.53)for(let i=0;i<13;i++){
   let a=i*tau/13
   poses[i].rotation.set(-.34+.272*sin(a*2.1+t*.67),.79*cos(3*a+t*.43),a*.92)
   poses[i].updateMatrix()
   coins.setMatrixAt(i,poses[i].matrix)
  }
  if(progress<1.53)coins.instanceMatrix.needsUpdate=true
  // At river distance the clipped hedge profiles carry the silhouette. Omit the subpixel leaves.
  blades.uniforms.coverage.value=T.MathUtils.smoothstep(progress,2.185,2.335)*(1-T.MathUtils.smoothstep(progress,3.8,3.98))
  g.setDrawRange(0,blades.uniforms.coverage.value>0?idx.length+gardenDetail.length:idx.length)
 }
}
