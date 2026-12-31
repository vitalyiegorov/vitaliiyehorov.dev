import {pushes} from '../shared/push.js'
export const duration=1550
// Accelerate and brake for 360 ms, with a steady cruise between ramps.
export function travel(ms){
 const u=Math.min(1,Math.max(0,ms/duration))
 const ramp=360/duration,k=Math.min(u,1-u)
 const eased=(k<ramp?k*k/(2*ramp):k-.5*ramp)/(1-ramp)
 return u<.5?eased:1-eased
}

// The page owns the touch and its inertia. Observe the finger separately so
// the last half of a fling cannot choose another destination.
export function stops(anchors,unit,onStrip){
 const last=anchors.length-1
 const nearest=()=>anchors.reduce((best,y,i)=>Math.abs(scrollY-y)<Math.abs(scrollY-anchors[best])?i:best,0)
 let landed=nearest(),moving=null,heldUntil=0,queue=[]
 let finger=null,leaving=false,owned=false,changed=-Infinity
 let asked=-Infinity,y=scrollY,align=false,toIndex=false,fromList=false
 const push=pushes()
 const index=document.getElementById('log')
 const destination=()=>queue.at(-1)??moving?.to??landed
 const inList=(at=scrollY)=>!owned&&at>anchors[last]+unit()*.52&&destination()===last&&!moving
 function reset(i){
  landed=i;heldUntil=0;moving=null;queue.length=0;align=owned=false
  toIndex=false
 }
 function step(d){
  const to=destination()+d
  if(to<0||to>last)return
  queue.push(to);align=owned=true;leaving=false
 }
 const passive={passive:true,capture:true}
 addEventListener('touchstart',e=>{
  const {clientX:x,clientY:y}=e.touches[0]
  fromList=inList()
  finger={x,y,list:fromList,skip:e.touches.length!==1||window.visualViewport?.scale>1}
  if(!finger.skip&&!finger.list){owned=true;toIndex=false}
 },passive)
 function release(e){
  if(e.touches.length)return
  const touch=finger;finger=null
  changed=performance.now()
  if(!touch||touch.skip)return
  const dx=touch.x-e.changedTouches[0].clientX,dy=touch.y-e.changedTouches[0].clientY
  if(touch.list){
   // A downward swipe over the top of the free-flowing index returns to Contact.
   if(dy<0&&scrollY<index.offsetTop-8){owned=align=true;toIndex=false}
   return
  }
  if(Math.abs(dx)>=Math.abs(dy)||e.type==='touchcancel'){align=true;return}
  if(destination()===last&&dy>0&&!moving&&!queue.length&&dy>.2*unit()){
   toIndex=true;owned=align=false
   return
  }
  align=true
  if(Math.abs(dy)>=Math.min(unit()*.205,168))step(Math.sign(dy))
 }
 addEventListener('touchend',release,passive)
 addEventListener('touchcancel',release,passive)
 // The wheel and the trackpad belong to the journey: one push, one landing. The tail of a Mac swipe must not carry the page on behind the picture.
 addEventListener('wheel',e=>{
  if(e.ctrlKey||window.visualViewport?.scale>1||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return
  const now=performance.now(),t=e.timeStamp||now,delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?unit():1),{fresh,step:go}=push.read(delta,t)
  // The browser may have scrolled already: where the last frame stood decides.
  if(inList(Math.max(y,scrollY))){fromList=true;changed=now;push.spend(t);return}
  const home=destination()===last&&!moving&&!queue.length
  // Up from the free index: the whole gesture ends at Contact.
  if(home&&delta<0&&scrollY>anchors[last]+1){changed=now;owned=align=true;push.spend(t);return}
  if(fresh)leaving=home&&delta>0
  if(leaving&&delta>0)return
  if(e.cancelable)e.preventDefault();else changed=now
  // two landings ahead are enough: more would fly on long after the hand has stopped
  if(go&&queue.length<2){if(moving||queue.length)asked=now;step(go)}
 },{passive:false,capture:true})
 addEventListener('keydown',e=>{
  // The browser's own jump wins over a flight.
  if(e.key==='Home'||e.key==='End'){jump();return}
  if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||inList()||e.target.closest('input,textarea,select,[contenteditable]'))return
  const d=({ArrowUp:-1,PageUp:-1,ArrowDown:1,PageDown:1,' ':e.shiftKey?-1:1})[e.key]
  if(!d||e.key===' '&&e.target.closest('button,summary')||d>0&&destination()===last&&!moving)return
  e.preventDefault()
  if(!e.repeat)step(d)
 })
 function jump(){leaving=false;reset(nearest());y=scrollY;fromList=false}
 addEventListener('hashchange',jump)
 addEventListener('pageshow',jump)
 addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]')
  // The site's own head moves the page for these links and marks the event as handled.
  if(a)requestAnimationFrame(jump)
 })
 // The horizontal browser scroller selects one of the same landings.
 // A programmatic strip sync at arrival already points at the current stop.
 function project(i){
  if(moving||queue.length||!onStrip(landed))return
  changed=performance.now()
  if(landed!==i){landed=i;align=owned=true}
 }
 function frame(now,still){
  if(y!==scrollY){
   // One gesture up out of the index, momentum included, ends at Contact. After a rest the page goes where it likes.
   if(!finger&&now-changed>400)fromList=false
   if(fromList&&!finger&&!owned&&scrollY<y&&scrollY<index.offsetTop-8){
    reset(last);owned=align=true;fromList=false;push.spend(now)
   }
   y=scrollY;changed=now
   if(!owned&&!finger&&!toIndex)reset(nearest())
  }
  if(moving&&(still||now>=moving.end)){
   landed=moving.to;moving=null;heldUntil=queue.length?now+240:now
  }
  if(!moving&&queue.length&&now>=heldUntil){
   const to=queue.shift()
   if(still)landed=to
   // somebody who already asked for the next place gets there sooner
   else{const run=queue.length||now-asked<700?duration*.68:duration;moving={to,start:now,end:now+run,pace:duration/run}}
  }
  if(!moving&&!queue.length&&!finger&&now-changed>190){
   const target=toIndex?Math.max(y,index.offsetTop):anchors[landed]
   if((align||toIndex)&&Math.abs(y-target)>1){
    window.scrollTo({top:target,behavior:'instant'})
    y=scrollY
   }
   align=owned=toIndex=false
  }
  const t=moving?travel((now-moving.start)*moving.pace):0
  return {cover:owned||!!moving||queue.length>0,leg:moving?-1:landed,p:moving?landed+(moving.to-landed)*t:landed}
 }
 const stay=()=>{align=owned=true;changed=performance.now()}
 // The last horizontal arrow joins the same flight as Page Down.
 const forward=from=>{if(destination()===from)step(1)}
 return {frame,project,stay,forward}
}
