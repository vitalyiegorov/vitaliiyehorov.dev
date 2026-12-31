// the baton: phone tilt, mouse, finger or a gentle idle drift, all as one soft value in -1..1
import { THREE } from './engine.js';
const Q=THREE.Quaternion,D=Math.PI/180;
export function baton(btn,calm){const v=new THREE.Vector2(),raw=new THREE.Vector2(),vel=new THREE.Vector2(),tgt=new Q(),cur=new Q(),rest=new Q(),e=new THREE.Euler(),q1=new Q(-Math.SQRT1_2,0,0,Math.SQRT1_2),q0=new Q(),z=new THREE.Vector3(0,0,1),d=new Q(),de=new THREE.Euler();let on=false,seen=false,ptr=0,px=0,py=0,idle=1;
  const ori=ev=>{if(ev.beta===null||ev.gamma===null||ev.alpha===null&&ev.beta===null)return;e.set(ev.beta*D,(ev.alpha||0)*D,-ev.gamma*D,'YXZ');tgt.setFromEuler(e).multiply(q1).multiply(q0.setFromAxisAngle(z,-((screen.orientation&&screen.orientation.angle)||window.orientation||0)*D));if(!seen){cur.copy(tgt);rest.copy(tgt);seen=true}};
  const start=()=>{if(on)return;on=true;addEventListener('deviceorientation',ori)};
  const DO=window.DeviceOrientationEvent,ask=DO&&typeof DO.requestPermission==='function';const leave=()=>{btn.classList.add('gone');setTimeout(()=>btn.hidden=true,260)};
  if(!calm.matches&&DO&&matchMedia('(pointer:coarse)').matches){start();if(ask){btn.addEventListener('click',()=>{DO.requestPermission().catch(()=>{}).then(leave)});setTimeout(()=>{if(!seen&&!calm.matches)btn.hidden=false},700)}}
  calm.addEventListener('change',()=>{if(calm.matches)btn.hidden=true});
  addEventListener('pointermove',ev=>{if(ev.pointerType==='touch'&&seen)return;ptr=performance.now();px=ev.clientX/innerWidth*2-1;py=ev.clientY/innerHeight*2-1},{passive:true});
  // a lifted finger lets go at once: the picture comes to rest with the page
  for(const n of ['pointerup','pointercancel'])addEventListener(n,ev=>{if(ev.pointerType==='touch'){ptr=0;idle=1}},{passive:true});
  return {v,raw,update(dt,t,still){if(calm.matches){v.set(0,0);return v}let x,y;const drift=still?[0,0]:[Math.sin(t*.55)*.34+Math.sin(t*.23+1)*.16,Math.sin(t*.41+2)*.22];
      if(seen){cur.slerp(tgt,1-Math.exp(-10*dt));const a=cur.angleTo(rest);rest.slerp(cur,1-Math.exp(-(.6+5.4*Math.min(1,Math.max(0,a-.45)/.5))*dt));d.copy(rest).invert().multiply(cur);de.setFromQuaternion(d,'YXZ');x=-de.y*3.4;y=-de.x*3.0;const c=Math.max(-1,Math.min(1,x));x=c;y=Math.max(-1,Math.min(1,y));idle=0}
      else{const act=performance.now()-ptr<2600&&ptr?1:0;idle+=((act?0:1)-idle)*(1-Math.exp(-1.6*dt));x=px*(1-idle)+drift[0]*idle;y=py*(1-idle)+drift[1]*idle}
      raw.set(x,y);const k=46,c=11.5;let n=Math.max(1,Math.ceil(dt/.012));for(let i=0;i<n;i++){const h=dt/n;vel.x+=((x-v.x)*k-vel.x*c)*h;vel.y+=((y-v.y)*k-vel.y*c)*h;v.x+=vel.x*h;v.y+=vel.y*h}return v}}}
