import {pushes} from '../../shared/push.js';
// One swipe, one scene. The page keeps its native scrolling and its native snap points (scroll-snap-stop: always in the stylesheet);
// this only decides, while a finger is down, how far the picture may go: the scene the finger started on, or its neighbour.
// The snap points themselves never change: Safari 26.2 remembers them by number and jumps to the first scene when some are switched off and on.
// scrollY is never written during a touch. Wheel, trackpad and keys are commands: one push, one scene.
export function steps({root,stops,pos,calm}){let Y=[0],H=1,touching=false,base=0,dir=0,ref=0,ext=0,y0=0,x0=0,axis=0,free=true,quiet=0,want=-1,wantT=0;const last=stops.length-1,now=()=>scrollY,
 zoomed=()=>(window.visualViewport?.scale||1)>1.02,on=()=>root.classList.contains('js');
 const near=(y=now())=>{let b=0;for(let i=1;i<=last;i++)if(Math.abs(Y[i]-y)<Math.abs(Y[b]-y))b=i;return y>Y[last]?last:b};
 let open='',lo=0,hi=last;const allow=(...a)=>{lo=a.length?Math.min(...a):0;hi=a.length?Math.max(...a):last;const k=a.length?a.join():'';if(k===open)return;open=k};
 const rest=()=>{clearTimeout(quiet);quiet=setTimeout(()=>{if(!touching)allow()},140)};
 const step=(i,d)=>d&&i+d>=0&&i+d<=last?[i+d]:[i];
 // however far a wild flick swings out, the picture never goes further than the scene next door
 const limit=v=>{if(!open)return v;const a=base<0?lo:Math.max(0,base-1),z=base<0?hi:Math.min(last,base+1);return Math.max(a,Math.min(z,v))};
 // A scripted move switches snapping off until a finger moves up or down (not already at a tap or a sideways swipe), or until the page comes to rest between two scenes (scroll bar): Safari goes back to the stop the finger last reached otherwise.
 const back=()=>root.classList.remove('hop'),hop=()=>root.classList.add('hop');
 addEventListener('touchstart',e=>{y0=e.touches[0].clientY;x0=e.touches[0].clientX;axis=0;if(!on())return;clearTimeout(quiet);touching=true;free=e.touches.length>1||zoomed()||now()>Y[last]+8;if(free){allow();return}
  dir=ref=ext=0;const n=open&&!open.includes(',')?+open:near();
  // the picture is still on its way to a scene: this swipe may only bring it home, the next one is free again
  if(Math.abs(pos()-n)>.4){base=-1;allow(n);return}
  base=n;allow(...[n-1,n,n+1].filter(i=>i>=0&&i<=last))},{passive:true});
 addEventListener('touchmove',e=>{const h=Math.abs(e.touches[0].clientX-x0),v=Math.abs(e.touches[0].clientY-y0);if(!axis&&e.touches.length<2&&!zoomed()&&Math.max(h,v)>=8){axis=h>v?2:1;if(axis===1)back()}
  if(!touching||free||base<0||!on())return;if(e.touches.length>1){free=true;allow();return}
  if(axis!==1)return;
  const d=y0-e.touches[0].clientY,a=H*.07,was=dir;if(dir&&(ext=dir>0?Math.max(ext,d):Math.min(ext,d),Math.abs(ext-d)>H*.04)){dir=0;ref=d}
  if(!dir){if(d>Math.max(ref,0)+a)dir=1;else if(d<Math.min(ref,0)-a)dir=-1;if(dir)ext=d}
  if(dir!==was)allow(...step(base,dir))},{passive:true});
 const up=e=>{if(e.touches.length)return;touching=false;rest()};addEventListener('touchend',up,{passive:true});addEventListener('touchcancel',up,{passive:true});
 // the last part is longer than the screen: inside it the page may rest anywhere, down to its very end
 addEventListener('scrollend',()=>{if(!touching&&!zoomed()&&now()<Y[last]&&Math.abs(now()-Y[near()])>8)back()});
 addEventListener('scroll',()=>{if(open&&!touching)rest();const deep=now()>Y[last]+24;if(Y[last]&&(deep||!touching))root.classList.toggle('deep',deep)},{passive:true});
 /* ---- commands */
 const go=(i,far)=>{if(touching)return;allow();i=Math.max(0,Math.min(last,i));want=i;wantT=performance.now();hop();scrollTo({top:Y[i],behavior:calm()||far?'auto':'smooth'})};
 // where the last command goes, or where the page stands
 const at=()=>want>=0&&performance.now()-wantT<900&&Math.abs(now()-Y[want])<H*2?want:(want=-1,near());
 // a trackpad goes on pushing for a second after the fingers have left: that tail belongs to the same step, a fresh push does not
 const push=pushes();let sent=0,spent=false;
 addEventListener('wheel',e=>{if(!on()||e.ctrlKey||e.defaultPrevented||zoomed()||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY)return;
  const dy=e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?H:1),{fresh,step:d}=push.read(dy,e.timeStamp||performance.now()),here=at();if(fresh)spent=false;
  if(!spent&&here===last&&(dy>0||now()>Y[last]+2))return;e.preventDefault();if(d){spent=true;go(here+d)}},{passive:false});
 addEventListener('keydown',e=>{if(!on()||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||zoomed()||e.target.closest?.('input,textarea,select'))return;const k=e.key,b=e.target.closest?.('button');
  let d=k==='ArrowDown'||k==='PageDown'?1:k==='ArrowUp'||k==='PageUp'?-1:k===' '&&!b?(e.shiftKey?-1:1):0;const here=at();
  if(k==='Home'){e.preventDefault();go(0,here>1);return}if(!d||here===last&&(d>0||now()>Y[last]+2))return;e.preventDefault();if(e.repeat&&performance.now()-sent<700)return;sent=performance.now();go(here+d)});
 return{go,near,at,limit,free:()=>{allow();hop()},get touching(){return touching},
 // while snapping is off nobody else keeps the scene when the window changes its size
 measure(y,h){const n=at(),keep=on()&&root.classList.contains('hop')&&!touching&&now()<=Y[last]+2&&Math.abs(y[n]-Y[n])>1;Y=y;H=h;if(keep)scrollTo({top:y[n],behavior:'instant'})}}}
