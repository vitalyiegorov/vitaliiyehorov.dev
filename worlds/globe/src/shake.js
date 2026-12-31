// Shaking the globe. Two halves without any page in them, so both can be tested with made-up events:
// sense() turns the numbers of the motion sensor into strokes of a real shake, globe() is the heavy ball of water that answers.
const sat=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=t=>{t=sat(t);return t*t*(3-2*t)};
/* ---- 1. the hand
 A shake is a hand that turns round again and again: at least two strong changes of direction within 600 ms.
 Walking is too weak, a lift or a put-down turns round once, a knock rings far quicker than any hand. */
export const STRONG=8,STRONG_G=11,SPAN=600,RING=55;
export function sense(hit,flip=1){let g=null,tg=0,dir=null,peak=0,ts=0,seen=-1e9,turns=[],amps=[];
 return(a,ag,t,angle=0)=>{let x,y,z,min=STRONG;
  if(a&&a.x!=null){x=a.x;y=a.y;z=a.z||0}
  else if(ag&&ag.x!=null){// no clean reading: take away what stays the same, which is gravity
   const k=g?1-Math.exp(-Math.min(200,t-tg)/500):1;g=g?[g[0]+(ag.x-g[0])*k,g[1]+(ag.y-g[1])*k,g[2]+((ag.z||0)-g[2])*k]:[ag.x,ag.y,ag.z||0];tg=t;x=ag.x-g[0];y=ag.y-g[1];z=(ag.z||0)-g[2];min=STRONG_G}
  else return 0;
  const m=Math.hypot(x,y,z);if(!(m<1e4))return 0;if(t-seen>SPAN||t<seen)dir=null;if(m<min)return 0;seen=t;
  if(!dir){dir=[x/m,y/m,z/m];peak=m;ts=t;turns=[];amps=[];return 0}
  const c=(x*dir[0]+y*dir[1]+z*dir[2])/m;
  if(c>-.35){if(m>peak){peak=m;dir=[x/m,y/m,z/m]}return 0}
  if(t-ts<RING)return 0;
  amps.push(peak);if(amps.length>3)amps.shift();turns.push(t);dir=[x/m,y/m,z/m];peak=m;ts=t;while(turns.length&&turns[0]<t-SPAN)turns.shift();
  if(turns.length<2)return 0;
  // the axis is the phone's own; the eye wants the axis of the picture, however the screen is turned
  const r=angle*Math.PI/180,co=Math.cos(r),si=Math.sin(r),k=sat((amps.reduce((p,v)=>p+v)/amps.length-min*.85)/22,.04);hit(k,[flip*(dir[0]*co-dir[1]*si),flip*(dir[0]*si+dir[1]*co),flip*dir[2]],turns.length);return k}}
/* ---- 2. the globe: heavy, full of water, everything in it a little late */
export const REST=()=>({e:0,snow:0,dir:1,s:[0,0,0],v:[0,0,0],bub:[0,0],bv:[0,0],env:0,rk:0,sp:0,white:0,tk:9,th:0,fly:0,fv:0,flap:0,wing:0,hop:0,hv:0,nod:0,nv:0,roll:0,rv:0});
export function globe(){let R=REST(),peak=0,since=1e9,calm=1e9,air=0,armed=true,shut=0;
 const spring=(p,v,i,k,c,dt)=>{v[i]+=(-p[i]*k-v[i]*c)*dt;p[i]+=v[i]*dt};
 return{get R(){return R},
  still(){R=REST();peak=shut=air=0;since=calm=1e9;armed=true},
  // one stroke: k 0..1 how hard, d the way it went in the picture (right, up, towards you), cap how far one kind of touch may go
  hit(k,d=[1,0,0],cap=1,gain=1){k=sat(k);const lim=Math.min(cap,.34+.92*k);R.e=Math.max(R.e,Math.min(lim,R.e+(.12+.30*k)*gain));
   if(calm>.7&&Math.abs(d[0])>.25)R.dir=d[0]<0?-1:1;calm=0;peak=Math.max(R.snow,R.e);since=0;
   for(let i=0;i<3;i++)R.v[i]=sat(R.v[i]-d[i]*(1.3+4.2*k),-6,6);R.bv[0]=sat(R.bv[0]+d[0]*(3+7*k),-9,9);R.bv[1]=sat(R.bv[1]+d[1]*(2+5*k),-9,9);
   R.env=Math.max(R.env,Math.min(1,.35+.8*k));
   if(R.tk>.98){R.tk=0;R.th=.35+.65*R.e}
   if(R.e>.22)air=Math.max(air,1.1+1.5*R.e);
   if(R.hop<.004&&R.hv<=0)R.hv=.34+.40*Math.max(k,R.e);R.nv=sat(R.nv+(d[0]<0?-1:1)*(.5+1.3*k),-2.4,2.4);R.rv=sat(R.rv+(d[1]<0?-1:1)*(.4+1.1*k),-2,2);
   if(R.e>.93&&armed){armed=false;shut=1.15}
   },
  step(dt){dt=Math.min(dt,.05);since+=dt;calm+=dt;
   R.e*=Math.exp(-dt*.75);if(R.e<1e-3)R.e=0;if(R.e<.45&&shut<=0)armed=true;
   // the snow is up at once and needs eight to twelve seconds to lie down, flake after flake
   const D=6.5+3.6*peak,u=sat((since-.35)/D),want=peak*Math.pow(1-u,1.35);R.snow+=(want-R.snow)*(1-Math.exp(-dt*(want>R.snow?8:6)));if(want===0&&R.snow<2e-3)R.snow=0;
   // water in a ball: about one swing a second, a few of them, softly bounded
   for(let i=0;i<3;i++){spring(R.s,R.v,i,i===1?70:38,i===1?3.6:1.5,dt);if(Math.abs(R.s[i])>1){R.s[i]=Math.sign(R.s[i]);R.v[i]*=-.2}}
   for(let i=0;i<2;i++){spring(R.bub,R.bv,i,34,2.3,dt);if(Math.abs(R.bub[i])>1.1){R.bub[i]=Math.sign(R.bub[i])*1.1;R.bv[i]*=-.3}}
   R.env*=Math.exp(-dt*(calm<.3?.2:.95));if(R.env<1.5e-3)R.env=0;R.rk+=(R.env-R.rk)*(1-Math.exp(-dt*9));if(!R.env&&R.rk<1e-3)R.rk=0;R.sp=R.rk?R.sp+dt*(9+8*R.env):0;
   R.tk=Math.min(9,R.tk+dt);
   // the bird: up while it is shaken, down again on the same spot
   air=Math.max(0,air-dt);const up=air>0?1:0;R.fv+=((up-R.fly)*(up?26:11)-R.fv*(up?7.5:6))*dt;R.fly+=R.fv*dt;if(R.fly<0){R.fly=0;R.fv=Math.abs(R.fv)>.25?-R.fv*.18:0}if(!up&&R.fly<.004&&Math.abs(R.fv)<.06)R.fly=R.fv=0;
   const open=up||R.fly>.05?1:0;R.wing+=(open-R.wing)*(1-Math.exp(-dt*(open?14:7)));if(!open&&R.wing<.003)R.wing=0;R.flap=R.wing?(R.flap+dt*(up?5.6:4.6))%1:0;
   // the lorry: thrown up, falls, bounces once or twice, sways on its springs
   R.hv-=5.2*dt;R.hop+=R.hv*dt;if(R.hop<=0){R.hop=0;R.hv=R.hv<-.14?-R.hv*.34:0}
   {const n=[R.nod],nv=[R.nv];spring(n,nv,0,120,5,dt);R.nod=sat(n[0],-.16,.16);R.nv=nv[0];const r=[R.roll],rv=[R.rv];spring(r,rv,0,95,4.5,dt);R.roll=sat(r[0],-.16,.16);R.rv=rv[0]}
   // a hard shake: nothing but snow for a second
   shut=Math.max(0,shut-dt);R.white=shut>0?1:0;
   for(const k of['nod','nv','roll','rv'])if(Math.abs(R[k])<1e-5)R[k]=0;for(const a of[R.s,R.v,R.bub,R.bv])for(let i=0;i<a.length;i++)if(Math.abs(a[i])<1e-4)a[i]=0;
   return R}}}
/* what stands still when nobody shakes */
export const resting=R=>!R.e&&!R.snow&&!R.env&&!R.rk&&!R.fly&&!R.wing&&!R.hop&&!R.white&&R.tk>1&&R.s.every(v=>Math.abs(v)<.01);
export{ss as soft};
