import {pushes} from './push.js'
// The browser owns vertical motion, including the coast. A touch has one
// destination, decided from finger travel, never from momentum pixels.
// leg(to, from): how long the way to the next stop takes, in ms
export function stationInput(line, tops, still, wake=()=>{}, leg=()=>560) {
  const last=()=>tops().length-1
  const limit=n=>Math.min(last(),Math.max(0,n))
  const now=()=>performance.now()
  let aligning=false, target=0, shown=0, start=0, duration=0, from=0, carry=0, speed=0, before=0, seen=0, pending=false
  const push=pushes()
  let finger, drag, blocked=false, touching=false, leaving=false, lastY=window.scrollY, moved=-Infinity, way=1, fromList=false
  const yAt=i=>Math.round(tops()[limit(i)])
  const zoomed=()=>window.visualViewport?.scale>1.02
  const position=()=>{
    const y=window.scrollY,a=tops()
    let i=0
    while(i<a.length-2&&y>a[i+1])i++
    return limit(i+(y-a[i])/Math.max(1,a[i+1]-a[i]))
  }
  function go(i, instant=false){
    aligning=fromList=false;target=limit(i)
    from=shown; start=now()
    const legs=Math.abs(target-from)
    duration=instant||still()||legs<.001?0:Math.min(1380,leg(target,from)*Math.max(.45,Math.sqrt(legs)))
    // a new swipe in the middle of a move goes on at the speed the picture already has
    const way=target-from;carry=way?Math.min(3,Math.max(-1,speed*duration/way))*way:0
    if(!duration){shown=before=target;speed=0}
    leaving=false;pending=true;wake()
  }
  function stopSnap(){
    document.documentElement?.classList.remove('finger-ride')
  }
  const events=new AbortController()
  const passive={passive:true,signal:events.signal}
  const coarse=window.matchMedia?.('(pointer:coarse)').matches
  function motion(){
    const y=window.scrollY
    if(Math.abs(y-lastY)>.5){
      // A fresh native scroll supersedes a pending correction for the
      // previous position, including Home/End and a deep link.
      if(aligning)aligning=pending=false
      // After a rest, only a new swipe or wheel comes out of the list. A tap on the clock or Back goes where it likes.
      if(!touching&&now()-moved>400)fromList=false
      way=Math.sign(y-lastY);moved=now();lastY=y}
    wake()
  }
  window.addEventListener('scroll',motion,passive)
  window.addEventListener('touchstart',e=>{
    touching=true
    // two fingers, or one that moves an enlarged page: hands off
    if(e.touches.length>1||zoomed()){finger=null;pending=false;stopSnap();return}
    const t=e.touches[0]
    fromList=window.scrollY>yAt(last())+2&&!pending
    if(fromList)return
    finger={home:target,x:t.clientX,y:t.clientY,dy:0}
    wake()
  },passive)
  window.addEventListener('touchmove',e=>{
    if(!finger||e.touches.length>1||zoomed()||drag?.on)return
    const t=e.touches[0],dy=finger.y-t.clientY
    if(!finger.vertical&&Math.abs(dy)<=Math.max(8,Math.abs(t.clientX-finger.x)))return
    if(finger.home===last()&&dy>0){finger=null;pending=false; if(!coarse||target===last())stopSnap();return}
    // Mandatory stops only for a finger that rides up or down. Switched on for a tap or a sideways swipe,
    // Safari 26 goes back to the stop the finger last reached.
    if(!finger.vertical)document.documentElement?.classList.add('finger-ride')
    finger.vertical=true;finger.dy=dy
    wake()
  },passive)
  function finish(e){
    touching=e.touches.length>0
    if(touching)return
    const f=finger; finger=null
    if(!f?.vertical)return
    const dir=Math.sign(f.dy), length=Math.abs(yAt(f.home+dir)-yAt(f.home))
    const threshold=Math.min(length*.32,window.innerHeight*.22)
    const advance=e.type!=='touchcancel'&&Math.abs(f.dy)>=threshold
    moved=now()
    go(f.home+(advance?dir:0))
  }
  for(const name of ['touchend','touchcancel'])window.addEventListener(name,finish,passive)
  // One gesture, one direction: iOS takes a slightly slanted sideways swipe as a scroll and cancels it.
  // Up and down stays the browser's own.
  let axis
  line.addEventListener('touchstart',e=>{const t=e.touches[0];axis=e.touches.length===1&&t.clientX>=22&&t.clientX<=window.innerWidth-22?{x:t.clientX,y:t.clientY}:null},passive)
  line.addEventListener('touchmove',e=>{
    if(e.touches.length>1||zoomed()){axis=drag=null;line.classList.remove('dragging')}
    if(!axis)return
    const t=e.touches[0],dx=Math.abs(t.clientX-axis.x),dy=Math.abs(t.clientY-axis.y)
    if(!axis.on&&Math.max(dx,dy)<8)return
    axis.on||=dx>dy?'x':'y'
    if(axis.on==='x'&&e.cancelable)e.preventDefault()
  },{passive:false,signal:events.signal})
  line.addEventListener('pointerdown',e=>{
    blocked=false
    if(e.button||!e.isPrimary||zoomed()||e.clientX<22||e.clientX>window.innerWidth-22)return
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,at:e.timeStamp,home:target}
  },passive)
  line.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return
    const dx=e.clientX-drag.x
    if(!drag.on){
      if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(e.clientY-drag.y))return
      drag.on=true;blocked=true;finger=null
      line.setPointerCapture(e.pointerId);line.classList.add('dragging')
    }
    drag.dx=dx;wake()
  },passive)
  function release(e){
    if(!drag||drag.id!==e.pointerId)return
    const d=drag;drag=null
    if(!d.on)return
    line.classList.remove('dragging')
    const far=Math.abs(d.dx),quick=far>36&&far/Math.max(1,e.timeStamp-d.at)>.45
    const step=e.type!=='pointercancel'&&(quick||far>.27*Math.min(560,window.innerWidth))
    go(d.home-(step?Math.sign(d.dx):0))
  }
  for(const name of ['pointerup','pointercancel'])line.addEventListener(name,release,passive)
  line.addEventListener('click',e=>{if(blocked){e.preventDefault();e.stopPropagation();blocked=false}},{capture:true,signal:events.signal})
  window.addEventListener('click',e=>{
    if(e.target.closest?.('a[href^="#"]:not([data-go])')){
      aligning=pending=fromList=false
      stopSnap()
    }
  },passive)
  line.addEventListener('dragstart',e=>e.preventDefault(),{signal:events.signal})
  // The wheel and the trackpad belong to the journey: each push is one stop, and the page goes there with the picture.
  // Left to the browser, the tail of a Mac swipe carries the page on behind the pinned picture, down to the very end.
  window.addEventListener('wheel',e=>{
    if(e.ctrlKey||zoomed())return
    const t=e.timeStamp||now(),{flat,delta}=push.along(e),d=delta*(e.deltaMode===1?16:e.deltaMode===2?window.innerHeight:1)
    if(!d)return
    const {fresh,step}=push.read(d,t)
    // The browser may have scrolled already: where the page stood before decides.
    if(Math.max(window.scrollY,lastY)>yAt(last())+2&&!pending){fromList=true;moved=now();push.spend(t);return}
    // the tail of a swipe out of the list goes on after the page has reached its top
    if(fromList)moved=now()
    // a push down from the last stop leads out of the story
    if(fresh)leaving=d>0&&target===last()&&!pending
    if(leaving&&d>0)return
    // before the first stop there is only the browser's own way back
    if(d<0&&target===0&&!pending&&(flat||window.scrollY>yAt(0)))return
    if(e.cancelable)e.preventDefault()
    if(!step||limit(target+step)===target)return
    stopSnap();go(target+step)
    if(e.cancelable){lastY=yAt(target);window.scrollTo(0,lastY)}
  },{passive:false,signal:events.signal})
  window.addEventListener('keydown',e=>{
    // End is the browser's own jump, down to the end of the list. It wins over a step that is still running.
    if(e.key==='End')aligning=pending=fromList=false
    if(e.key!=='Home'||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.target.closest?.('input,textarea,select'))return
    e.preventDefault();stopSnap();go(0,true)
    lastY=yAt(0);window.scrollTo({top:lastY,behavior:'instant'})
  },{signal:events.signal})
  function update(){
    if(window.scrollY!==lastY)motion()
    const t=now(),gap=t-moved
    if(t>seen){speed=t-seen<120?(shown-before)/(t-seen):0;before=shown;seen=t}
    if(drag?.on||finger?.vertical){
      const f=drag?.on?drag:finger
      const d=drag?.on?-drag.dx/Math.min(560,window.innerWidth):f.dy/Math.min(window.innerHeight*.72,Math.abs(yAt(f.home+Math.sign(f.dy))-yAt(f.home))||window.innerHeight)
      const amount=Math.min(.85,Math.abs(d)*.09+Math.max(0,Math.abs(d)-.32))
      shown=limit(f.home+Math.sign(d)*amount)
    }else if(pending){
      const k=duration?Math.min(1,(t-start)/duration):1
      shown=k>=1?target:limit(from+(target-from)*k*k*(3-2*k)+carry*k*(1-k)*(1-k))
      if(k>=1&&!touching&&gap>=210){
        pending=false; if(!coarse||target===last())stopSnap()
        const y=yAt(target)
        // Safari 26 goes back to the stop the finger last reached, unless snapping is off for a scripted move.
        // The next swipe up or down switches it on again.
        if(Math.abs(window.scrollY-y)>.5){stopSnap();lastY=y;window.scrollTo(0,y)}
      }
    }else if(zoomed())shown=position()
    else if(!touching){
      const p=position()
      if(window.scrollY>yAt(last())+1){
        shown=target=last();stopSnap()
        // Back from the list, but short of the stop: the picture is whole already, so finish the way unseen.
        if(gap>=210&&way<0&&window.scrollY<line.offsetHeight-window.innerHeight)go(last(),true)
      }
      // One swipe up out of the list, however strong, ends at the last stop.
      else if(fromList){shown=target=last();if(gap>=210)go(last(),true)}
      else if(Math.abs(p-Math.round(p))<.003)shown=target=Math.round(p)
      else if(gap<160)shown=p
      else{
        const f=p%1,rest=f<.15?Math.floor(p):f>.85?Math.ceil(p):way>0?Math.ceil(p):Math.floor(p)
        if(Math.abs(yAt(rest)-window.scrollY)>.5){go(rest,true);aligning=true}
        shown=target=rest
      }
    }
    // only a move of the picture has a speed to carry on, a jump of the page has none
    if(!(drag?.on||finger?.vertical||pending&&duration)){before=shown;speed=0}
    return shown
  }
  return {go,update,dispose(){events.abort();stopSnap()},get target(){return target},get busy(){return !!(pending||touching||drag?.on||now()-moved<230)}}
}
