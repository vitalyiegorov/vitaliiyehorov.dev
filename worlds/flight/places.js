import {Vector3,MathUtils,Quaternion} from 'three'
const V=(...xyz)=>new Vector3(...xyz)
const smooth=(a,b,t)=>MathUtils.smoothstep(t,a,b)
export const places={
 unyoke:{stop:4,yaw:.354,origin:V(8.28,-.186,-82.4),centre:7.49,width:4.7,height:6.19},
 jointlens:{stop:8,origin:V(10,-.186,-170),centre:3.58,width:5.98,height:5.1},
 trustme:{stop:9,origin:V(4,-.186,-179),centre:10.59,width:5.09,height:6.25}
}
export const projectFrames=Object.values(places).map(({stop,origin,centre,width,height})=>[stop,origin,width,height,centre])
export const placeIds=Object.keys(places)
export const crossing=p=>p>=6&&p<8.8
const address=V(.53,5.142,.6).applyAxisAngle(V(0,1,0),places.unyoke.yaw).add(places.unyoke.origin),slot=V(),rotation=new Quaternion(),flat=new Quaternion().setFromAxisAngle(V(1,0,0),-.54).multiply(new Quaternion().setFromAxisAngle(V(0,0,1),-.163))
// Start once per arrival. An interrupted visit holds the mechanism while
// flying away, then returns to its starting pose once the camera has turned away.
export function visits(){
 const starts={}
 return (progress,time,still,show,eye,courier)=>{
  for(const id of placeIds){
   const {stop}=places[id],distance=Math.abs(progress-stop)
   if(distance>=.97)delete starts[id]
   if(distance<.025)starts[id]??=time
   const age=still?4:time-(starts[id]??time)
   eye[id]=id==='jointlens'?crossing(progress):distance<1
   if(eye[id]&&id==='unyoke'){
    // Project the courier's own envelope down to the letter box after
    // framing the wings, in the coordinates of the head that held it.
    const u=smooth(.4,1.26,age),depart=smooth(.025,.31,distance),send=smooth(.14,.55,age)*(1-depart)
    courier.updateWorldMatrix(true,true)
    courier.traverseVisible(o=>{
     if(o.name!=='Letter')return
     const hold=(1-depart)*(1-u),lift=(1.54+.34*send)*hold
     rotation.copy(o.parent.getWorldQuaternion(rotation)).invert()
     o.position.add(slot.set(courier.parent.aspect>=1.08?.677:1,-.078,1.02).applyQuaternion(courier.parent.quaternion).applyQuaternion(rotation).multiplyScalar(lift))
     o.position.lerp(o.parent.worldToLocal(slot.copy(address)),u*(1-depart))
     o.quaternion.slerp(rotation.multiply(flat),Math.max(hold*.88,smooth(.39,1,send)))
     o.scale.multiplyScalar(MathUtils.lerp((1+1.07*hold+4.4*u)*(1-smooth(.944,1.252,age)),1,depart))
     o.visible=o.scale.x>.001
    })
   }
   show(id,1,0,m=>{
    // Let the camera pan past the two isolated piers on a separate
    // depth plane. At the change of stop both are beyond the frame.
    if(id!=='jointlens'){
     const wide=smooth(.46,1.16,courier.parent.aspect)
     const edge=progress<stop?-.77-.77*wide:.43+.5*wide
     m.pan.value=edge*smooth(.42,1,distance)
    }
    if(id==='unyoke')exchange(m,age)
    if(id==='jointlens')scan(m,age)
    if(id==='trustme')listen(m,age)
   })
  }
 }
}
function exchange(m,t){
 // The old instance leaves in one piece. Lower the replacement onto
 // the brass seat before lifting just the yoke back up the cable.
 const old=m.find('Workshop'),leave=smooth(1.24,1.87,t)
 old.visible=leave<1
 // The shader clips the retired room at the lip of its lift shaft.
 m.effect.value=2.21*leave
 const floor=MathUtils.lerp(7.138,4.812,smooth(1.55,2.77,t))
 const beam=floor+2.183+2.55*smooth(2.84,3.8,t)
 m.find('Fresh').position.y=floor
 m.find('Hook').position.y=beam
 m.find('Fall').scale.y=(10.26-beam)/.483
 m.glow.value=.58+.42*smooth(.42,1.42,t)
}
function scan(m,t){
 // Keep every layer seated while a single sweep resolves a point.
 const knee=m.find('knee')
 knee.scale.setScalar(1.48)
 knee.position.y=-.124
 for(const part of knee.children){
  // The two low-poly surfaces need a fraction more space at the groove.
  if(part.name.startsWith('patell'))part.position.fromArray(part.userData.out).multiplyScalar(knee.userData.rest ? .052 : 0)
 }
 m.effect.value=smooth(.14,2.61,t)
}
function listen(m,t){
 const dip=smooth(0,.84,t)*(1-smooth(.84,1.6,t))
 m.find('Horn').rotation.y=.21+.009*dip
 // Keep the hanging pans level and the beam tilted throughout.
 const a=-.151-.062*smooth(.4,1.72,t)+.037*smooth(1.72,2.31,t)-.009*smooth(2.31,2.66,t)
 const beam=m.find('Beam')
 beam.rotation.z=a
 beam.position.y=9.204
 for(const s of [-1,1]){
  const pan=m.find(s===1?'RightPan':'LeftPan')
  pan.position.x=s*.871*beam.scale.x*Math.cos(a)
  pan.position.y=beam.position.y-.763+s*.871*beam.scale.x*Math.sin(a)
 }
}
