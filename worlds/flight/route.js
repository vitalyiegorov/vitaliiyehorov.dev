const clamp=(t,l=0,h=1)=>Math.max(l,Math.min(h,t)),smooth=(a,b,t)=>{let x=clamp((t-a)/(b-a));return x*x*(3-2*x)}
import {Euler,Vector3} from 'three'
import {frames} from './post.js'
import {projectFrames} from './places.js'
const compositions=[...frames,...projectFrames]
// The clearance check uses exactly the transforms the renderer submits.
export function flightPath(camera,bird,sky,run,update,statue,mail,visibleDistricts){
 // time, eye, elevation, depth, pitch, yaw, roll, courier heading, bank, pitch, span, X, Y
 // The clock counts stops: 0 opening, 1 to 3 method, 4 to 9 projects, 10 to 14 career, 15 the year, 16 contact.
 const route=[
 [0,-1.85,20.72,-4,-.038,-.099,-.005,.51,-.08,-.14,.88,.649,.629],
 [0.242,-3.7,21.9,9,-.059,-.151,.027,1.23,-.18,.065,.68,.682,.611],
 [0.545,-7.3,22.31,21,.004,-.196,.048,2.38,-.16,.11,.416,.722,.675],
 [0.727,-8.25,22.68,25.15,.011,-.21,-.012,2.95,.069,.17,.334,.735,.754],
 [0.86,-5.6,22.2,34.2,.05,-.24,-.05,3.1,.14,.22,.35,.6,.76],
 [1,-1.7,20.6,44.4,.03,-.21,.012,2.45,.12,.16,.3,.2,.905],
 [1.3,-.3,19.7,46.6,.07,-.16,-.05,2.9,-.18,.18,.36,.32,.8],
 [1.66,3.4,17.6,49.6,.15,.04,-.04,3.3,-.12,.26,.39,.42,.82],
 [2,3.2,15.6,52,.15,.09,.012,3.2,.06,.24,.38,.5,.86],
 [2.4,3.9,16.4,53.4,.09,.26,.055,2.8,.2,.12,.37,.36,.8],
 [3,4.1,15.4,55,.03,.4,.01,1.3,.1,.05,.27,.5,.935],
 [3.38,4.59,13.1,57.5,.097,.262,-.035,2.1,-.114,.226,.32,.399,.717],
 [3.68,7.53,11.4,62.6,.089,.03,-.041,2.31,-.131,.144,.33,.32,.731],
 [4,10.3,9.52,68.2,.045,-.146,-.009,.67,-.105,.065,.37,.302,.803],
 [4.38,6.41,8.95,66.1,.039,-.134,.046,2.33,.16,.17,.382,.37,.753],
 [4.71,1.59,7.99,62.4,.04,.027,.059,3.1,.19,.217,.412,.45,.689],
 [5,0,7.8,60,.057,0,.015,3.35,.25,.31,.405,.48,.652],
 [5.24,.06,5.75,74,-.054,-.02,-.067,3.04,-.16,.22,.38,.53,.683],
 [5.42,.03,4.34,84,.024,0,-.075,2.82,-.26,.08,.56,.52,.569],
 [5.69,10.5,17.4,91,.52,.377,.112,3.48,.16,.59,.56,.68,.682],
 [6,22,47,95,1.047,0,.013,3.46,.21,.72,.329,.755,.775],
 [6.26,25,39,103,.928,.052,-.066,3.88,.21,.75,.355,.34,.772],
 [6.55,32,31.3,116,.642,.32,-.146,4.15,-.21,.46,.54,.42,.61],
 [6.82,41,24,122,.46,.13,-.078,3.18,-.21,.2,.39,.39,.746],
 [7,43.34,17.8,124.1,.225,0,.01,3.27,.1,.36,.32,.196,.796],
 [7.26,43,19.5,133,.183,.01,.025,3.03,-.15,.22,.34,.52,.71],
 [7.47,38,19.08,141,.247,-.223,.087,2.69,.184,.174,.431,.476,.584],
 [7.7,23.5,13.5,150,.245,-.324,.102,2.42,.235,.155,.36,.29,.734],
 [8,11.5,6.6,156,.061,-.081,.008,1.237,.066,.094,.242,.164,.829],
 [8.36,8.25,8.2,158,-.048,-.177,-.06,2.156,-.15,-.062,.374,.41,.758],
 [8.69,6.26,10.64,160.8,-.091,-.141,-.044,2.43,-.131,-.07,.369,.297,.811],
 [9,4.91,12.1,163,-.043,-.055,.006,1.26,.058,.042,.254,.169,.828],
 [9.34,2.32,14.18,163.6,-.083,-.137,.052,2.07,.133,-.052,.37,.401,.709],
 [9.67,-.71,17.1,162,-.124,-.201,.066,1.93,.185,-.044,.542,.586,.608],
 [10,-3.9,18.6,161,-.117,-.129,.024,1.14,.19,.09,.75,.655,.644],
 [10.36,-1.4,21.9,172,-.11,-.01,-.06,.98,-.2,.02,.62,.52,.66],
 [10.7,3.6,24.6,182,-.06,.02,-.025,1.1,-.1,.02,.46,.36,.76],
 [11,8,25.4,190,-.045,0,.008,1.02,.1,.03,.35,.2,.87],
 [11.5,15.4,28.4,193,.02,.04,-.045,1.35,-.16,.06,.42,.42,.8],
 [12,22.6,30.4,194,.07,0,.01,1.32,.06,.03,.34,.24,.9],
 [12.5,30.2,33,196,.09,.04,-.045,1.35,-.16,.07,.4,.44,.82],
 [13,37.6,34,197,.12,0,.008,1.12,.1,.02,.34,.22,.89],
 [13.5,45.2,33,199,.13,.04,-.045,1.35,-.16,.05,.4,.4,.82],
 [14,52.6,31,200,.14,0,.01,1.02,.08,.03,.31,.2,.885],
 [14.45,58.4,31.8,203.5,.17,.05,-.05,2.2,-.16,.16,.42,.55,.74],
 [15,63.4,32,207,.09,-.02,.012,2.95,.08,.24,.4,.3,.83],
 [15.4,62.4,35.2,214,.02,-.05,-.04,1.8,-.2,-.02,.6,.44,.7],
 [15.7,63.4,37,220,-.13,.02,-.02,.4,-.14,-.04,.93,.48,.6],
 [16,66,38,226,-.139,.041,.027,-.039,.055,-.013,.968,.515,.538]]
 const end=route.at(-1)[0]
 function at(t){
  let i=0;while(i<route.length-2&&t>route[i+1][0])i++
  let a=route[Math.max(i-1,0)],b=route[i],c=route[i+1],d=route[Math.min(route.length-1,i+2)]
  let span=c[0]-b[0],u=clamp((t-b[0])/span),v=1-u
  return b.map((val,k)=>val*v*v*(1+2*u)+c[k]*u*u*(1+2*v)+u*v*span*(v*(c[k]-a[k])/(c[0]-a[0])-u*(d[k]-val)/(d[0]-b[0])))
 }
 // During a return, follow the route tangent in camera space. Slew through
 // the shortest arc and bank into the turn. At rest use the authored pose
 // exactly, including the first forward frame after reduced motion.
 let bearing=null
 const {sin}=Math,ray=new Vector3(),lens=new Euler()
 return function pose(progress,time,dx,dt,speed,lookX,lookY,wide,sideways,still){
  let [_,x,y,z,pitch,yaw,roll,heading,bank,tilt,span,bx,by]=at(progress)

  // The opening shot, the projects and the delivery were each composed on their own clock.
  const leaving=progress*.66,place=progress-4,post=progress-11
  let page=1-smooth(.24,.63,leaving),delivery=smooth(4.58,4.96,post)
  // Keep the full shield and both ears in frame even on narrow, tall displays.
  const tall=clamp((.59-camera.aspect)/.13)
  if(tall){
   const closeTo=t=>1-smooth(.02,.31,Math.abs(place-t))
   yaw-=tall*.025*(1-smooth(.12,.42,leaving))
   z-=tall*(1.9*(1-smooth(.02,.31,Math.abs(leaving-.43)))+3.6*closeTo(1)+4.8*closeTo(2)+2.95*closeTo(3))
   pitch+=tall*(.008*closeTo(2)-.024*closeTo(3))
   y+=tall*(6.9*closeTo(2))
  }
  if(wide){
   bx=.691+(bx-.5)*.51;by=.515+(by-.57)*.9
   yaw-=.224*(1-.57*page);pitch+=.055*(1-page)
   by-=.096*(1-smooth(0,.29,leaving))
   span+=.086*(1-smooth(0,.29,leaving))
   const board=1-smooth(.02,.39,Math.abs(place-2))
   x-=5.9*board;pitch+=.036*board
   yaw+=.13*board
   yaw-=.055*smooth(.02,.31,leaving)*(1-smooth(.53,.66,leaving))
  }
  const square=1-smooth(.012,.33,Math.abs(place-2))
  const garden=1-smooth(.012,.33,Math.abs(place-3))
  const letters=smooth(4.5,4.98,post)
  if(!wide){
   pitch-=(.048+.024*smooth(.47,.56,camera.aspect)*(1-smooth(.58,.68,camera.aspect)))*square+.024*garden
   by+=.088*letters+.113*square
   bx+=.036*letters-.554*square
  }
  span*=1-.121*letters-.222*square-.205*garden-(wide?.254:.154)*page
  by+=.008*page
  if(wide)bx+=.025*page-.053*letters
  else bx-=.017*page
  // Compose the sword and the wing of the shield as a pair on the museum fly-by.
  const approach=smooth(.19,.42,leaving)*(1-smooth(.505,.65,leaving))
  if(!wide){
   z-=(1.85+1.85*tall)*approach
   yaw+=.053*approach
   pitch-=.019*approach
  }
  // Make space for the left column on short phones. The camera returns to
  // its normal route between stops. The courier rides in camera space.
  if(sideways){
   const opening=1-smooth(.015,.39,leaving)
   yaw-=.062*camera.aspect*opening
   bx+=.002*opening+.082*delivery
   yaw-=.035*camera.aspect*square
   by+=.044*opening
   span*=1-.195*opening-.084*delivery
  }
  // Approach the quay from across the river. Leave open water and
  // sky beside the crane for the bird and the travelling letter.
  const quay=1-smooth(.025,.35,Math.abs(place))
  const glass=1-smooth(.025,.35,Math.abs(place-4))
  yaw-=quay*(wide?.485:.281)
  pitch-=quay*(wide?.163:.084)
  // Keep the courier to the left of the pony until the camera clears its ears.
  bx-=(wide?.17:.31)*smooth(0,.085,place-3)*(1-smooth(.2,.48,place-3))
  bx-=quay*(sideways?.02:wide?.071:.161)+glass*(wide?.055:0)
  by+=quay*(wide?.034:-.041)-glass*(wide?-.031:.034)
  span*=1-(wide?.197:.274)*quay
  const belfry=1-smooth(.025,.35,Math.abs(place-5))
  // Looking across a turned phone, keep the low pan in the opening,
  // clear of the deep right reveal, and the courier clear of the caption.
  if(sideways)yaw-=belfry*clamp(Math.atan(.48*Math.tan(camera.fov*Math.PI/360)*camera.aspect)-.247,0,.32)
  bx-=belfry*(sideways?.006:wide?.044:.064)
  by+=belfry*(wide?.064:.041)
  span*=1-belfry*(wide?.082:.273)

  const close=Math.min(...projectFrames.map(([i])=>Math.abs(i-progress)))
  const drift=1-.73*approach-.83*(1-smooth(.06,.48,close))
  // A post stop fits its subject into the room the words leave, at any shape of window.
  for(const [stop,anchor,w,h,lift] of compositions){
   const near=1-smooth(.03,.47,Math.abs(progress-stop))
   if(!near)continue
   // On a wide screen the courier waits over the water, left of the hand stamps.
   if(wide&&stop===3){bx-=.18*near;by+=.03*near}
   const project=stop>=4&&stop<=9
   const half=Math.tan(camera.fov*Math.PI/360),[sx,sy]=sideways?[.74,.56]:wide?[stop===3?.74:.7,.56]:project?[stop===4?.555:stop===9?.533:.5,stop===8?.565:stop===4?.592:.642]:stop>10?[.5,.605]:stop===3?[.5,.63]:[.5,.675]
   const room=wide?(stop===3?.39:.455)*camera.aspect:.9*camera.aspect,tallest=sideways?.8:wide?.74:project?(stop===8?.447:.478):stop>10?.46:.5
   const away=Math.max(w/room/(2*half),h/tallest/(2*half))
   ray.set((sx-.5)*2*half*camera.aspect,(.5-sy)*2*half,-1).multiplyScalar(away).applyEuler(lens.set(-pitch,-yaw,roll,'YXZ'))
   x+=(anchor.x-ray.x-x)*near;y+=(anchor.y+lift-ray.y-y)*near;z+=(ray.z-anchor.z-z)*near
  }
  camera.rotation.set(-pitch+lookY*.032*(close<.48?drift:1),-yaw-lookX*.035*drift,roll-.052*dx+.027*lookX,'YXZ')
  camera.position.set(x+(dx*.32+lookX*.88)*drift,y+lookY*.65*(close<.48?drift:1),-z);sky.position.copy(camera.position)
  const base=Math.min(camera.aspect,wide?.954:.709)
  let H=2*Math.tan(camera.fov*Math.PI/360)*2.12
  // The courier banks back to face us in the coin ring, then leads us through it.
  const gate=smooth(.56,.996,place)*(1-smooth(1.02,1.4,place))
  heading+=gate*(2*Math.PI-heading)
  tilt*=1-gate
  bank*=1-gate
  by+=((wide?.59:.625)-by)*gate
  span+=(Math.min(.6,.432/base)-span)*gate
  if(!wide)bx+=(.5-bx)*gate
  if(wide)bx+=(.676-bx)*gate
  heading-=.214*page+.373*(1-smooth(.03,.38,Math.abs(progress-10)))
  if(still)bearing=null
  const returning=!still&&speed<-.026
  if(returning||bearing!==null){
   let target=heading
   if(returning){
    const from=at(Math.max(0,progress-.015)),to=at(Math.min(end,progress+.015))
    const east=from[1]-to[1],south=to[3]-from[3]
    // The courier's body already leans to starboard when it faces the camera.
    target=clamp(yaw+Math.atan2(east,south)-.3,-1.16,.85)
    const climb=Math.atan2(to[2]-from[2],Math.hypot(east,south))
    tilt+=(clamp(pitch+climb,-.34,.42)-tilt)*smooth(.04,.44,-speed)
   }
   bearing??=heading
   const turn=Math.atan2(sin(target-bearing),Math.cos(target-bearing))
   const step=dt*9
   if(!returning&&Math.abs(turn)<=step)bearing=null
   else{
    bearing+=clamp(turn,-step,step)
    bank+=.32*sin(turn)
    heading=bearing
   }
  }
  // Reserve room on the delivery approach for a relaxed wingbeat.
  if(!wide){
   span*=1-.126*smooth(4.02,4.35,post)
   bx+=.053*smooth(4.06,4.3,post)*(1-smooth(4.45,4.9,post))
  }
  // The first picture belongs to the courier: larger there on a phone, its normal size once we fly.
  if(!sideways&&!wide)span*=1+.22*(1-smooth(.015,.24,leaving))
  // On a wide screen the courier turns to us a little, so its far wing shows beside the head.
  if(wide)heading-=.6*(1-smooth(.015,.39,leaving))
  let scale=base*H*span/1.61
  bird.scale.setScalar(scale)
  bird.position.set(H*camera.aspect*(bx-.5+(dx*.109+lookX*.076)*(1-.69*delivery)),H*(.5-by+.008*sin(time*2.35)+lookY*.046*(1-.83*delivery)),-2.12)
  bird.rotation.set(tilt+.026*sin(time*2.38)*(1-.7*delivery),heading+(.039*sin(time*1.95)+.36*dx)*(1-.79*delivery),bank-.136*speed*Math.sin(Math.PI*clamp(place-1,0,2))+.033*sin(time*2.4)-(dx*.52+lookX*.216)*(1-.72*delivery),'ZXY')
  run(leaving,place,time,span,delivery,heading,wide,gate,visibleDistricts(camera,progress),progress,still)
  update(place,time)
  statue(leaving)
  mail(progress,time)
 }
}
