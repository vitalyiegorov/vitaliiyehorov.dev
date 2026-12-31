// The short motions of three little worlds: what the product does, told once in under three seconds, then rest.
// Pure functions of the seconds since it began, so the page, the still pictures and work/touch.mjs all see the same thing.
import{M,Q,V}from'./gl.js';
const sat=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=t=>{t=sat(t);return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t,back=t=>{t=sat(t)-1;return 1+2.2*t*t*t+1.2*t*t};
export const LONG={unyoke:2.9,jointlens:2.5,trustme:2.4};
// what is heard, and when
export const HEARD={unyoke:[[.20,'winch'],[1.16,'puff'],[2.12,'set'],[2.18,'fresh']],jointlens:[[.05,'ice'],[.46,'ice2'],[1.8,'ice3']],trustme:[[.10,'hum'],[1.0,'creak']]};
// act: {t seconds, k how strongly}. Nothing given: at rest
export const REST={t:99,k:1};
const Y=a=>Q.axis([0,1,0],a),NO=[0,0,0,1];
const non=(p,sx,sy)=>{const m=M.trs([0,0,0],NO);m[0]=m[10]=sx;m[5]=sy;m[12]=p[0]*(1-sx);m[13]=p[1]*(1-sy);m[14]=p[2]*(1-sx);return m};
/* Unyoke. A finished cabin stands on its plot, the claw hangs open above it. The claw comes down, takes the used one, its lights off, and up into a puff of snow;
   the next one, lights on, comes down on the same hook, is set on the plot, and the claw opens and leaves. So the story ends as it began. */
export function unyoke(s,A,H,time){const{t}=A;
 s.parts=(set,pv,ab)=>{const g=pv.geo,used=t<1.40,held=t>.84&&t<2.16;
  // the height of the claw over a cabin that stands, and of a cabin that hangs
  const lift=t<.84?g.rest*(1-ss((t-.16)/.52)):t<2.16?g.lift*(ss((t-.84)/.60)-ss((t-1.54)/.60)):g.rest*ss((t-2.30)/.56),grip=ss((t-.62)/.22)-ss((t-2.16)/.24);
  // where the hook is: turned about the mast
  const swing=ss((t-.98)/.46)-ss((t-1.52)/.56),a=g.ad-.12*swing,base=g.zd+lift,hy=base+g.hd,x=pv[1][0]+g.R*Math.cos(a),z=pv[1][2]-g.R*Math.sin(a);
  const free=sat(lift/g.lift)**2,ax=[Math.cos(a),0,-Math.sin(a)],side=[-Math.sin(a),0,-Math.cos(a)],q=Q.mul(Q.axis(ax,(H.s[0]*.16+.008*Math.sin(time*.9))*free),Q.axis(side,(H.s[2]*.14+.10*H.rk*Math.sin(H.sp*.5))*free));
  const C=ab(pv[1],Y(a-g.ad));set(1,C);set(2,C);
  // everything on the rope swings about the wheel
  const T=[x,g.top,z],sw=M.mul(M.trs(T,q),M.trs(V.mul(T,-1),NO));
  set(4,M.mul(sw,M.mul(M.trs([x-pv[4][0],0,z-pv[4][2]],NO),non(pv[4],1,(g.top-hy-.01)/g.len))));
  const yaw=g.yd+a-g.ad,K=M.mul(sw,M.mul(M.trs([x,hy,z],Y(yaw-g.yd)),M.trs(V.mul(pv[3],-1),NO))),open=.46*(1-grip);set(3,K);for(const i of[6,7])set(i,M.mul(K,ab(pv[i],Q.axis(g.jaw,i===6?open:-open))));
  const there=[pv[5][0],g.zd,pv[5][2]],put=(p,y)=>M.mul(M.trs(p,Y(y-g.yd)),M.trs([-pv[5][0],-pv[5][1],-pv[5][2]],NO));set(5,held?M.mul(sw,put([x,base,z],yaw)):put(there,g.yd));
  // up in the air a puff of snow covers it, and only in there the one becomes the next. The new one comes down out of it
  if(t>1.04&&t<2.20){const o=t<1.44?a:g.ad-.12,y=t<1.44?base:g.zd+g.lift;s.puff=[pv[1][0]+g.R*Math.cos(o),y+.19,pv[1][2]-g.R*Math.sin(o),ss((t-1.08)/.27),sat((t-1.42)/.62)]}
  // the machine's lights: out as soon as the used one is taken, on in the next one, bright for a moment when it starts
  const on=used?1-ss((t-.80)/.12):1,go=ss((t-2.16)/.10)*(1-ss((t-2.60)/.25));s.lamp=[mix(-1.2,.72+.28*go,on),mix(-.85,.72+.28*go,on)];
  // a soft shadow under it: x z, how dark, how wide the edge
  const h=held?lift:0,p=held?[x,base,z]:there;s.blob=[p[0]+h*.30,p[2]-h*.22,.62*(1-.42*sat(h/g.lift)),.030+h*.26,0,0,0,0];s.blobYaw=[held?yaw:g.yd,0]};return s}
/* JointLens. At rest the knee is whole. The layers lift off the thigh bone a little and close again while a line of light goes down the joint; it comes back to the one spot that is marked, all along.
   The thigh bone itself lies still, it is grown into the bank. The way is the one the knee kit was tested on. */
export const LAYERS={rest:.03,cap:.03,open:.13,capOpen:.11};
export function jointlens(s,A,H,time){const{k}=A,t=A.t*1.2,L=LAYERS,o=(ss(t/.90)-ss((t-1.25)/1.0))*k,c=(ss(t/.80)-ss((t-1.35)/1.0))*k;
 s.parts=(set,pv,ab)=>{const e=L.rest+(L.open-L.rest)*o,E=L.cap+(L.capOpen-L.cap)*c,bone=pv.out[1];for(let i=1;i<10;i++){const own=pv.out[i]||[0,0,0];set(i,ab(pv[i],NO,1,i===1?[0,0,0]:V.sub(V.mul(own,i===3||i===4?E:e),V.mul(bone,e))))}
  const m=V.add(pv.mark,V.mul(V.sub(pv.out[2],bone),e-L.rest))/* it stays on its spot of the cartilage */,at=m[2]+.34*(pv.ice[0]-m[1])/* the light lies on the ice, the spot below it: seen from the front they meet */,line=t<.45?mix(at,-.36,ss(t/.45)):t<1.55?mix(-.36,.34,ss((t-.45)/1.1)):mix(.34,at,ss((t-1.55)/.70));
  s.ice=pv.ice;s.water=[.012,.215,.300,pv.ice[0]];s.scan=[line,1,.40,0];s.mark=[...m,1]};return s}
/* Trust Me. Somebody speaks: the horn hums and bows a little, the beam lifts while it weighs, never as far as level, and tips back to its verdict: near an end, never at it. */
export function trustme(s,A,H,time){const{t}=A,lift=ss(t/.45)-ss((t-.95)/.50),wob=t>1.30?.050*Math.exp(-3.0*(t-1.30))*Math.sin(7.6*(t-1.30)):0,sh=Math.min(1,H.rk);
 s.parts=(set,pv,ab)=>{const g=pv.geo,d=g.dir,l=Math.hypot(d[0],d[2]),bow=[d[2]/l,0,-d[0]/l];
  const nod=.045*(ss((t-.05)/.5)-ss((t-.95)/.8))+.012*Math.sin(t*9)*ss((t-.10)/.2)*(1-ss((t-.90)/.2))+.022*sh*Math.sin(H.sp*.55);set(1,ab(pv[1],Q.mul(Q.axis(bow,nod),Q.axis([0,0,1],-.018*H.s[0]))));
  // where it may go: well inside the way that is free (work/touch.mjs measures it)
  const P=ab(pv[2],Q.axis([0,0,-1],sat(-g.rest*.50*lift+wob+.045*sh*Math.sin(H.sp*.62)+.0035*Math.sin(time*.8)*(t>2?1:0),-g.rest*.62,.075)));set(2,P);set(3,P);set(4,P)};return s}
export const ACTS={unyoke,jointlens,trustme};
