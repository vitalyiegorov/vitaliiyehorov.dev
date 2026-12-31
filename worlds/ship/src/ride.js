if(root.classList.contains('live')) start()
function start(){
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const story=$('.story'),stage=$('.stage'),canvas=$('canvas'),sections=all('.scene'),words=all('.words'),stills=all('.still'),parts=all('.track i').map(e=>[e.firstChild.style,+e.dataset.from,+e.dataset.of]),hint=$('#hint')
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),last=sections.length-1,span=+sections[1].style.getPropertyValue('--start'),damp=(a,b,k,dt)=>b+(a-b)*Math.exp(-k*dt)
// s.p is the one value of the page: the picture, the words, the counter, the dots and the colours are all drawn from it in show()
const s={edges:sections.map(e=>e.dataset.edge),p:0,t:0,x:0,y:0,paused:false,tap:null}
let tops=[],size=0,active=-1,world,time=performance.now(),frame=0,away=false
let drawn=-1,shade='',tiltX=0,tiltY=0,baseX,baseY,sensor=false
const CUE=[0,1,3,5,4,2,1,3,5,2,0,0,0,0,0,6,7]
const sounds=harbourSound($('#sound'),()=>CUE[active],()=>s.paused||away||!root.classList.contains('live'))
const wake=()=>{frame||=requestAnimationFrame(guard(tick))}
const input=stationInput(story,()=>tops,()=>s.paused,wake,(to,from)=>to===2||from===2?1060:720)
// Safari 26 throws a scripted move back while the stops are mandatory; the next swipe up or down switches them on again
const place=y=>{root.classList.remove('finger-ride');scrollTo(0,y)}
function measure(){
 if(!root.classList.contains('live'))return
 const old=size
 size=stage.offsetHeight*span;tops=sections.map((_,i)=>Math.round(i*size))
 if(old&&old!==size&&active>-1&&!away)place(tops[active])
 s.w=canvas.offsetWidth;s.h=stage.offsetHeight;s.bleed=(canvas.offsetHeight-s.h)/2
 s.safeBottom=s.h-$('.helm').offsetTop
 s.wide=matchMedia('(min-width:700px) and (min-aspect-ratio:11/10),(min-aspect-ratio:3/2)').matches
 s.text=words.map(e=>e.offsetTop+e.offsetHeight)
 if(world){world.resize();s.dirty=true}
 wake()
}
function show(p){
 const now=clamp(Math.round(p),0,last)
 if(active!==now){
  const first=active<0;if(!first)words[active].style.opacity=0;active=now;story.dataset.now=now
  story.classList.toggle('dark',sections[now].hasAttribute('data-dark'))
  sections.forEach((e,i)=>{e.toggleAttribute('data-words',i===now);e.inert=i!==now;if(!world)stills[i].classList.toggle('active',i===now)})
  $('#back').disabled=!now;$('#next').classList.toggle('down',now===last);$('#next').setAttribute('aria-label',now===last?'All projects':'Next stop')
  hint.textContent=sections[now].dataset.label
  if(!first)sounds.cue(CUE[now])
 }
 // the words of the nearest stop, and only those: gone before the cargo of the next one crosses their place, back when it has passed
 const d=p-now,e=words[now].style,o=clamp((.27-Math.abs(d))/.15,0,1)
 e.opacity=o;e.transform=d&&o?'translate3d('+(-d*64).toFixed(1)+'px,0,0)':''
 // a chapter's bar fills with its stops
 for(const [bar,from,of] of parts)bar.transform='scaleX('+clamp((p-from+1)/of,0,1).toFixed(3)+')'
}
function tick(now){
 frame=0;if(!root.classList.contains('live'))return
 const elapsed=Math.max(0,(now-time)/1000),dt=Math.min(elapsed,.05);time=now
 let p=clamp(input.update(),0,last),busy=input.busy
 // the stops hold the page at rest; an enlarged page may rest between two of them, its picture doesn't
 if(!busy){const stop=Math.round(p);if(p!==stop)p=Math.abs(s.p-stop)<.002?stop:damp(s.p,stop,9,dt)}
 if(s.paused)p=Math.round(p)
 s.p=p;show(p)
 const below=scrollY>tops[last]+s.h*.6
 if(below!==away){away=below;sounds.quiet(away||s.paused)}
 const edge=away?'#0b3645':sections[active].dataset.edge;if(edge!==shade)root.style.setProperty('--edge',shade=edge)
 if(away&&scrollY>tops[last]+s.h)return
 if(!s.paused){s.t+=dt;s.x=damp(s.x,tiltX,5,dt);s.y=damp(s.y,tiltY,5,dt)}
 if(world&&(!s.paused||drawn!==p||s.dirty)){
  world.draw(s.paused?0:dt,s.paused?0:now,Math.abs(p-Math.round(p))<.002);s.dirty=false
  drawn=p;canvas.dataset.at=p.toFixed(3)
 }
 if(busy||!s.paused&&world||Math.abs(p-Math.round(p))>0)wake()
}
// ---- the water under the finger. A swipe belongs to the journey; a tap drops one ring, a finger that rests first and then moves draws a wake.
const calmSea=()=>!world||visualViewport?.scale>1.02||s.paused||away
let touch=null,hold=0,mouse=null
const onSea=e=>e.target.closest?.('.story')&&!e.target.closest('button,a')
const drop=(x,y,k=1)=>{const a=world.water(x,y);if(a)world.touch(a,a,.23*k,.85);return !!a}
addEventListener('pointerdown',e=>{
 clearTimeout(hold);touch=null
 if(e.button||!e.isPrimary||!onSea(e)||calmSea())return
 touch={id:e.pointerId,x:e.clientX,y:e.clientY,at:e.timeStamp,type:e.pointerType}
 if(e.pointerType!=='mouse')hold=setTimeout(()=>{if(!touch||touch.moved||input.busy&&Math.abs(s.p-Math.round(s.p))>.01)return;const a=world.water(touch.x,touch.y);if(a){touch.wake=a;world.touch(a,a,.10,.8)}},450)
},{capture:true,passive:true})
addEventListener('pointermove',e=>{
 if(e.pointerType==='mouse'&&!sensor&&s.w){tiltX=e.clientX/s.w*2-1;tiltY=e.clientY/s.h*2-1}
 if(touch?.id===e.pointerId){
  if(touch.wake){
   e.stopPropagation()
   const a=world.water(e.clientX,e.clientY);if(a)draw(touch.wake,a,e,touch);if(a)touch.wake=a
  }else if(Math.hypot(e.clientX-touch.x,e.clientY-touch.y)>9){touch.moved=true;clearTimeout(hold)}
  return
 }
 if(e.pointerType==='mouse'&&!e.buttons&&onSea(e)&&!calmSea()&&Math.abs(s.p-Math.round(s.p))<.01){const a=world.water(e.clientX,e.clientY);if(a&&mouse)draw(mouse.at,a,e,mouse,.45);mouse=a?{at:a,time:mouse?.time}:null}
},{capture:true,passive:true})
function draw(from,to,e,state,k=1){
 const way=Math.hypot(to[0]-from[0],to[1]-from[1]);if(way<.02)return
 const pace=clamp(way/Math.max(.008,(e.timeStamp-(state.time??e.timeStamp-16))/1000)/9,.15,1);state.time=e.timeStamp
 world.touch(from,to,.060*pace*k,.62)
}
addEventListener('touchmove',e=>{if(touch?.wake){if(e.cancelable)e.preventDefault();e.stopPropagation()}},{capture:true,passive:false})
const lift=e=>{
 clearTimeout(hold);const d=touch;if(!d||d.id!==e.pointerId)return;touch=null
 if(e.type!=='pointerup'||d.moved||d.wake||calmSea()||Math.abs(s.p-Math.round(s.p))>.01)return
 drop(e.clientX,e.clientY);s.tap={at:s.t,port:active};sounds.cue(CUE[active])
 wake()
}
for(const n of ['pointerup','pointercancel'])addEventListener(n,lift,{capture:true,passive:true})
document.addEventListener('contextmenu',e=>{if(touch?.wake)e.preventDefault()})

// ---- tilt
function orientation(e){
 if(e.beta==null||e.gamma==null||s.paused)return
 const d=Math.PI/180,b=e.beta*d,g=e.gamma*d,a=(screen.orientation?.angle??window.orientation??0)*d
 const x=Math.sin(g)*Math.cos(b),y=Math.sin(b),up=y*Math.cos(a)+x*Math.sin(a),right=x*Math.cos(a)-y*Math.sin(a)
 if(Math.hypot(x,y)<.12)return
 const roll=Math.atan2(right,Math.abs(up)),pitch=Math.atan2(Math.cos(g)*Math.cos(b),Math.hypot(x,y))
 // the way the phone is held becomes the new middle, slowly
 baseX=baseX===undefined?roll:baseX+(roll-baseX)*.004;baseY=baseY===undefined?pitch:baseY+(pitch-baseY)*.004;sensor=true
 tiltX=clamp((roll-baseX)*3.2,-1,1);tiltY=clamp((pitch-baseY)*2.6,-1,1)
}
const tilt=$('#tilt'),D=window.DeviceOrientationEvent
const listen=()=>addEventListener('deviceorientation',orientation,{passive:true})
screen.orientation?.addEventListener('change',()=>{baseX=baseY=undefined;tiltX=tiltY=0})
if(D?.requestPermission){tilt.hidden=!isSecureContext;tilt.onclick=async()=>{try{if(await D.requestPermission()==='granted')listen()}catch{}finally{tilt.remove()}}}
else{tilt.remove();if(D)listen()}

// ---- buttons, keys, links
$('#pause').onclick=()=>{
 s.paused=!s.paused;s.dirty=true;sounds.quiet(s.paused);$('#sound').disabled=s.paused
 const b=$('#pause'),name=s.paused?'Resume motion':'Pause motion';b.setAttribute('aria-label',name);b.title=name
 b.querySelector('path').setAttribute('d',s.paused?'M8 5.5v13l10.5-6.5Z':'M8.5 6v12m7-12v12');wake()
}
$('#back').onclick=()=>input.go(input.target-1);$('#next').onclick=()=>{if(active>=last&&input.target>=last)$('.bar [data-all-projects]').click();else input.go(input.target+1)}
const jump=i=>{place(tops[i]);input.go(i,true)}
document.addEventListener('click',e=>{const to=/^#s(\d+)$/.exec(e.target.closest?.('a')?.getAttribute('href')||'');if(to&&root.classList.contains('live')){e.preventDefault();e.stopPropagation();history.replaceState(null,'',location.pathname+location.search+to[0]);jump(+to[1])}},true)
const fromHash=()=>{const to=/^#s(\d+)$/.exec(location.hash);if(to&&+to[1]<=last)jump(+to[1])}
addEventListener('hashchange',()=>{if(root.classList.contains('live'))fromHash()})
let heldKey
addEventListener('keyup',e=>{if(heldKey===e.key)heldKey=null})
addEventListener('blur',()=>{heldKey=null})
const steps={ArrowRight:1,ArrowDown:1,PageDown:1,' ':1,ArrowLeft:-1,ArrowUp:-1,PageUp:-1}
addEventListener('keydown',e=>{
 const direction=e.key===' '&&e.shiftKey?-1:steps[e.key]
 if(!direction||!root.classList.contains('live')||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.target.closest?.('input,textarea,select,[contenteditable]')||e.key===' '&&e.target.closest?.('a,button,summary'))return
 if(e.repeat&&heldKey===e.key){e.preventDefault();return}
 const to=input.target+direction
 if(scrollY<-5||scrollY>tops[last]+5||to<0||to>last)return
 e.preventDefault()
 if(!e.repeat){heldKey=e.key;input.go(to)}
})
const layout=new ResizeObserver(guard(measure))
for(const el of [stage,$('.helm')])layout.observe(el)
addEventListener('resize',guard(()=>{if(stage.offsetHeight*span!==size||canvas.offsetWidth!==s.w)measure()}))
document.addEventListener('visibilitychange',()=>{time=performance.now();if(!document.hidden)wake()})
const fallback=new MutationObserver(()=>{
 if(root.classList.contains('live'))return
 fallback.disconnect();layout.disconnect();input.dispose();sounds.off()
 clearTimeout(hold);touch=world=null;removeEventListener('deviceorientation',orientation)
 for(const e of sections)e.inert=false;for(const e of words)e.removeAttribute('style')
})
fallback.observe(root,{attributes:true,attributeFilter:['class']})
canvas.addEventListener('webglcontextlost',stop)
guard(measure)();if(location.hash)fromHash()
wake()
document.fonts.ready.then(guard(measure))
import(new URL('./world.js?v=0',document.baseURI)).then(async m=>{
 if(!canvas.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'})){stop();return}
 const w=await m.create(canvas,s)
 if(!root.classList.contains('live'))return
 world=w;measure();world.draw(0);story.dataset.ready='';wake()
 // Drop hidden backgrounds once the handoff completes. Fallback sections keep their own stills.
 setTimeout(()=>{if(root.classList.contains('live'))story.classList.add('painted')},620)
}).catch(e=>{console.error(e);stop()})
}
