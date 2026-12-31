import {early} from '../shared/early.js'
import {stops} from './stops.js'
import {flightPath} from './route.js'
import {makeHeroes} from './heroes.js'
import {landscape} from './landscape.js'
import * as T from 'three'
import {lean} from '../shared/lean.js'
import {sculptures} from './sculpture.js'
import {kyiv} from './kyiv.js'
import {airmail} from './post.js'
import {stills} from './stills.js'
import {sound} from './sound.js'
import {pace} from '../shared/pace.js'
lean(T.Object3D)
const clamp=(t,l=0,h=1)=>Math.max(l,Math.min(h,t))
const $=s=>document.querySelector(s), screen=$('#world'), hold=$('main'), canvas=$('canvas'), chapters=[...document.querySelectorAll('.leg')]
const reduce=matchMedia('(prefers-reduced-motion: reduce)'), paused=$('#pause')
let still=reduce.matches,draw,top=[],p=0,width,height,wide,pointer=0,drag=0,velocity=0,grab,then,now=0,started=false
const strip=$('#strip'),projects=[...strip.querySelectorAll('article')],prev=$('.controls button'),next=$('.controls button:last-child')
const last=chapters.length-1
// Every card of the strip has a stop of its own, beginning at the section that holds it.
const first=chapters.indexOf(strip.closest('.leg')),work=i=>i>=first&&i<first+projects.length
const chapter=projects.map(card=>projects.filter(other=>other.dataset.chapter===card.dataset.chapter))
let step=-1,nudged=false,chapterX=0,stepWidth=1
function go(i,instant=false){
 if(i===projects.length)return ride.forward(first+step)
 strip.scrollTo({left:clamp(i,0,projects.length-1)*stepWidth,behavior:still||instant?'instant':'smooth'})
}
prev.onclick=()=>go(step-1)
next.onclick=()=>go(step+1)
window.addEventListener('keydown',e=>{
 if(active!==first||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return
 e.preventDefault();if(e.repeat)return
 started=false;go(step+(e.key==='ArrowRight'?1:-1),true)
})
strip.onfocusin=e=>{
 let panel=e.target.closest('article')
 if(panel)go(projects.indexOf(panel),true)
}
function projectUpdate(){
 chapterX=clamp(strip.scrollLeft/stepWidth,0,projects.length-1)
 let j=Math.round(chapterX)
 if(step!==j){
  screen.dataset.view=projects[j].dataset.scene
  step=j;prev.disabled=j===0
  next.setAttribute('aria-label',j===projects.length-1?'Next, One year':'Next')
  $('#count').textContent=(chapter[j].indexOf(projects[j])+1)+' / '+chapter[j].length
 }
}
function hint(){
 if(!nudged&&Math.abs(p-first)<.25){
  nudged=true
  if(!still)next.animate([{transform:'translateX(0)'},{transform:'translateX(5px)'},{transform:'translateX(0)'}],{duration:280,easing:'cubic-bezier(.77,0,.175,1)'})
 }
}
strip.onscroll=()=>{
 projectUpdate()
 if(active===first)ride.project(first+step)
}
// The time constants keep an arbitrary grip neutral, with a slower reference than the actual device.
const reading=new T.Quaternion(),target=reading.clone(),rest=reading.clone(),offset=reading.clone(),orientation=reading.clone()
const deviceAxes=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-Math.PI/2)
const angles=new T.Euler(),screenAxis=new T.Vector3(0,0,1)
let prompted=false,sensor=false,lookX=0,lookY=0,mx=0,my=0,mouse=false
const speaker=$('#sound');speaker.hidden=!sound.able
const speak=on=>{sound.set(on);speaker.setAttribute('aria-pressed',String(sound.on))}
speaker.onclick=()=>speak(!sound.on)
const tilt=$('#tilt'),Device=window.DeviceOrientationEvent
function sense(e){
 if(still||e.beta==null||e.gamma==null)return
 const d=Math.PI/180
 angles.set(e.beta*d,(e.alpha||0)*d,-e.gamma*d,'YXZ')
 const angle=(window.screen.orientation?.angle??window.orientation??0)
 reading.setFromEuler(angles).multiply(deviceAxes).multiply(orientation.setFromAxisAngle(screenAxis,-angle*d))
 if(!sensor){rest.copy(reading);target.copy(reading);sensor=true}
}
function listen(){window.addEventListener('deviceorientation',sense,{passive:true})}
if(Device&&typeof Device.requestPermission==='function'){
 if(isSecureContext&&!still)tilt.hidden=false
 tilt.onclick=async()=>{
  prompted=true;try{if(await Device.requestPermission()==='granted')listen()}catch{}
  tilt.hidden=true
 }
}else if(Device)listen()
window.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||still)return
 mx=e.clientX/width*2-1;my=e.clientY/height*2-1;mouse=true
},{passive:true})
function look(dt){
 if(still||!draw||draw.first){lookX=lookY=0;return}
 const fast=1-Math.exp(-10*dt)
 if(sensor){
  target.slerp(reading,fast);rest.slerp(target,1-Math.exp(-.82*dt))
  offset.copy(rest).invert().multiply(target)
  lookX=clamp(offset.y*8,-1,1);lookY=clamp(offset.x*7,-1,1)
 }else{
  lookX+=((mouse?mx:.12*Math.sin(now*.81))-lookX)*fast
  lookY+=((mouse?my:.08*Math.sin(now*.62))-lookY)*fast
 }
}

const sideways=matchMedia('(max-width:1000px) and (max-height:520px) and (min-aspect-ratio:108/100)')
let over=0,unit=1
function size(){
 const card=stepWidth,end=top[last]
 top.splice(0,top.length,...chapters.map(e=>e.offsetTop))
 unit=$('.caption').offsetHeight
 stepWidth=Math.max(1,projects[0].getBoundingClientRect().width)
 // A turned phone stays with its stop and its card.
 if(step>=0&&card!==stepWidth)go(step,true)
 if(end!==undefined&&end!==top[last]&&active>=0)ride.stay()
 projectUpdate()
 over=parseFloat(getComputedStyle(screen).getPropertyValue("--over"))||0
 if(width===screen.clientWidth&&height===screen.clientHeight-2*over)return
 width=screen.clientWidth;height=screen.clientHeight-2*over;wide=width/height>=1.08
 draw?.resize()
}
const pixels=pace()
let cover=false
let speed=0,flight=0,active=-1,indexing=false,veil=false,inStrip=false
function tick(time){
 const dt=clamp((time-(then??time))*.001,0,.048);then=time
 if(document.visibilityState==='hidden'){requestAnimationFrame(tick);return}
 const {cover:inFlight,leg,p:progress}=ride.frame(time,still||!draw)
 // Real finger momentum may already be over the index when several flights
 // are queued. Keep its layer below the sky until the last picture lands.
 if(cover!==inFlight){
  cover=inFlight;document.body.classList.toggle('in-flight',cover)
  document.getElementById('log').inert=cover
 }
 const y=cover?Math.min(top[last],window.scrollY):window.scrollY
 p=progress
 const atProject=work(leg)
 // All the project and job captions share a single native horizontal strip.
 if(atProject&&step!==leg-first){go(leg-first,true);projectUpdate()}
 const show=y<top[last]+height*.52?(atProject?first:leg):-1
 if(active!==show){
  active=show
  chapters.forEach((section,i)=>{
   if(!section.firstElementChild)return
   section.classList.toggle('here',i===active)
   section.firstElementChild.inert=i!==active
  })
  screen.style.setProperty('--fog',active>0?'1':'0')
  if(active===first)hint()
 }
 fallback.show(leg)
 if(veil!==(y>height*.26)){veil=y>height*.26;screen.style.setProperty('--veil',veil?'1':'0')}
 if(indexing!==(y>top[last]+height*.86)){indexing=y>top[last]+height*.86;document.body.classList.toggle('indexing',indexing)}
 const goal=atProject&&!still?first+chapterX:p
 // The native sideways strip and the flight share the same exact landing.
 const before=flight
 // A jump into the strip from elsewhere lands at once, it doesn't fly past every card.
 if(!started||still||!atProject||!inStrip||Math.abs(goal-flight)<.002)flight=goal
 else flight+=clamp((goal-flight)*(1-Math.exp(-11*dt)),-1.4*dt,1.4*dt)
 inStrip=atProject
 speed=dt&&started&&!still?clamp((flight-before)/dt,-1.2,1.2):0
 started=true
 look(dt)
 if(!still&&draw&&!draw.first)now+=dt
 if(grab)drag=pointer
 else{
  for(let i=0;i<4;i++){velocity+=(-145*drag-20*velocity)*dt*.25;drag+=velocity*dt*.25}
 }
 if(y<top[last]+height*1.25&&draw&&(!still||draw.last!==flight||draw.fresh)){
  if(draw.first){now=0;draw.first=false}
  if(!still&&pixels.step(time,!cover&&Math.abs(speed)<.002))draw.due=true
  draw(flight,now,drag,dt);draw.last=flight;draw.fresh=false
 }
 sound.kit?.fly(speed,still?0:Math.sin(now*7.64))
 requestAnimationFrame(tick)
}
size()
const ride=stops(top,()=>unit,work)
const fallback=stills(chapters,projects,first,()=>{if(draw)draw.fresh=true})
window.addEventListener('resize',size)
new ResizeObserver(size).observe(screen)
requestAnimationFrame(tick)
function motion(b){
 still=b;speaker.disabled=b&&!reduce.matches;sound.hold(speaker.disabled);document.body.classList.toggle("static",still);tilt.hidden=!!(still||prompted||!isSecureContext||!Device?.requestPermission);paused.setAttribute('aria-pressed',String(still))
 paused.setAttribute('aria-label',still?'Resume flight animation':'Pause flight animation')
 if(still){lookX=lookY=mx=my=drag=velocity=0;sensor=false;grab=null}
 if(draw)draw.fresh=true
}
motion(still)
reduce.onchange=e=>motion(e.matches)
paused.onclick=()=>motion(!still)
hold.onpointerdown=e=>{
 if(grab||still||!e.isPrimary||e.target.closest('a,button,#strip,summary,#log'))return
 hold.setPointerCapture(e.pointerId);grab={x:e.clientX,v:drag};pointer=drag
 velocity=0
}
hold.onpointermove=e=>{if(grab&&e.isPrimary)pointer=clamp(grab.v+(e.clientX-grab.x)/width*4,-1,1)}
hold.onlostpointercapture=()=>{grab=null;pointer=0}
hold.onpointerup=e=>{if(grab&&Math.abs(e.clientX-grab.x)<6)velocity=e.clientX<width*.5?-9:9;grab=null}
hold.onpointercancel=()=>{grab=null}
// The plain index still has all external links without scripts. With
// navigation active its first six titles return to the same strip cards.
const titles=document.querySelectorAll('#all h3')
projects.forEach((card,i)=>{
 if(card.dataset.chapter!=='projects')return
 const title=titles[i],link=document.createElement('a')
 link.href='#'+chapters[first+i].id
 link.textContent=title.textContent
 title.replaceChildren(link)
})
for(const link of document.querySelectorAll('a[href^="#"]'))link.addEventListener('click',()=>{started=false})
async function load(){
 let renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:true,powerPreference:'high-performance'})
 const loadTexture=async url=>{
  const t=await new T.TextureLoader().loadAsync(url);t.flipY=false;t.anisotropy=2;return t
 }
 renderer.toneMapping=T.NeutralToneMapping
 // The airmail sheet is large and first seen one swipe later: decode it off the main thread.
 const sheet=async()=>{
  const t=new T.Texture(await createImageBitmap(new Blob([await early('./post.webp?v=14')],{type:'image/webp'}),{premultiplyAlpha:'none',colorSpaceConversion:'none'}))
  t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;return t
 }
 const [atlas,clouds,crown,prints]=await Promise.all([...['paint','clouds','crown'].map(id=>loadTexture('./'+id+'.webp?v=14')),sheet()])
 // Upload it behind the poster, before the first live picture.
 renderer.initTexture(prints)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(44,1,.05,350)
 const sky=new T.Mesh(new T.SphereGeometry(290,28,18),new T.ShaderMaterial({depthWrite:false,side:T.BackSide,uniforms:{clouds:{value:clouds}},
 vertexShader:`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform sampler2D clouds;varying vec3 v;void main(){
  vec3 ray=normalize(v);
  vec2 st=vec2(.48+atan(ray.x,-ray.z)*.54,.87-asin(ray.y)*1.61);
  // Past either side the painting goes on as its own mirror picture.
  st.x=1.-abs(1.-mod(st.x,2.));
  vec3 c=texture2D(clouds,clamp(st,.002,.998)).rgb;
  c=mix(c,vec3(1.,.844,.666),smoothstep(.88,.996,st.y));float d=distance(ray,normalize(vec3(-.052,.065,-1.)));
  // Keep the darkest cloud band behind navy lettering above the contrast floor.
  float cloud=dot(c,vec3(.2126,.7152,.0722));
  c+=max(0.,.578-cloud)*vec3(1.05,1.,.92);
  c+=vec3(.21,.141,.04)*exp(-d*7.);
  c=mix(c,vec3(1.,.992,.829),1.-smoothstep(.043,.044,d));
  gl_FragColor=vec4(c,1.);
 }`}))
 sky.renderOrder=2;scene.add(sky)
 const {visibleDistricts,gardenTree,finishGarden}=kyiv(scene,atlas,crown)
 const statue=sculptures(scene,atlas)
 scene.add(camera)
 const update=landscape(scene,atlas,gardenTree)
 finishGarden()
 const mail=airmail(scene,prints)
 const {courier:bird,run,rehearse,render,readyAt}=await makeHeroes(renderer,scene,camera,()=>{if(draw)draw.fresh=true},()=>Math.abs(speed)>.002,()=>flight)
 // The bird is tracked in camera space. Its wings and body turn independently of the view.
 function resize(){
  camera.aspect=width/height;camera.setViewOffset(width,height,0,-over,width,height+2*over)
  draw.fresh=draw.due=true
 }
 // Only in a frame that is drawn right after: a canvas resized later is shown empty for one frame.
 function fit(){
  draw.due=false
  const d=2*pixels.scale,w=Math.round(width*d),h=Math.round((height+2*over)*d)
  if(canvas.width!==w||canvas.height!==h)renderer.setSize(w,h,false)
 }
 const pose=flightPath(camera,bird,sky,run,update,statue,mail.update,visibleDistricts)
 // Lost before anything listened for it: the pictures take over, as after any failed load.
 if(renderer.getContext().isContextLost())throw Error('3D lost while loading')
 draw=(progress,time,dx,dt)=>{
  pose(progress,time,dx,dt,speed,lookX,lookY,wide,sideways.matches,still)
  if(draw.due)fit()
  render()
  const info=renderer.info.render
  if(info.triangles!==draw.triangles||info.calls!==draw.calls){
   draw.calls=info.calls
   draw.triangles=info.triangles
   canvas.dataset.stats=info.triangles+' triangles / '+info.calls+' calls'
  }
  if(!draw.rehearsed){
   draw.rehearsed=true
   performance.mark('flight-live')
   requestAnimationFrame(rehearse)
  }
  if(!readyAt(progress)){
   if(!draw.waiting){draw.waiting=true;fallback.start()}
   // The river stays until the place's own picture is there, or the opening would show through.
   if(fallback.drawn())screen.classList.remove('ready')
  }else if(draw.waiting||!screen.classList.contains('ready')){
   draw.waiting=false
   screen.classList.add('ready')
   fallback.stop()
  }
 }
 draw.first=true;draw.resize=resize;resize()
 const resume=draw
 canvas.addEventListener('webglcontextlost',()=>{
  screen.classList.remove('ready');document.body.classList.add('flat');speak(false);fallback.start();draw=null
 })
 canvas.addEventListener('webglcontextrestored',()=>{
  document.body.classList.remove('flat');draw=resume;resize()
 })
}
load().catch(error=>{console.warn(error);document.body.classList.add('flat');speak(false);fallback.start()})
