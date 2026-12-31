// The whole ride as one pure function: where on the way (0 = first stop, 1 = second ...) -> camera, world, weather, lorry.
// Kept apart from the page, so work/touch.mjs can walk it and look for things that run into each other.
import{blend,ss,sat,mix,road,STOPS}from'./story.js';
// every project: one place on the way down, one panel of the strip
export const PRO=['unyoke','budgie','sudoku','pony','jointlens','trustme'],LASTP=PRO.length-1,WAY=['open','plan','fan','judge','flip',...PRO,'job0','job1','job2','job3','job4','contact','all'];
// A finished scene holds: nearly the first third of the way, and the last, only breathe. In between the scene changes.
export const HOLD=.32,held=t=>sat((t-HOLD)/(1-2*HOLD));
// the slight movement around a stop, so nothing ever stands still under the thumb
const DRIFT={open:{az:.10,d:-.35},plan:{ty:.05,az:.10},fan:{play:.3,az:.12},judge:{az:.10},flip:{az:.14,spin:.3},job0:{az:.07},job1:{az:.07},job2:{az:.07},job3:{az:.07},job4:{az:.10},contact:{az:.08,d:-.15}};
const wrap=(p,k,d)=>{const o={...p};for(const n in d)o[n]+=d[n]*k;return o};
export function path(P,wide){
 // the sideways chapter: x 0..5 across the projects
 const project=x=>{x=sat(x,0,LASTP);const i=Math.min(LASTP-1,Math.floor(x)),a=P[PRO[i]],b=P[PRO[i+1]];const r=blend(a,b,x-i);const c=1-Math.abs(x-i-.5)*2;r.d+=ss(c)*(wide?1.0:.9);if(PRO[i]==='sudoku'||PRO[i+1]==='sudoku')r.play=ss(1-Math.abs(x-PRO.indexOf('sudoku'))*1.6);return r};
 // x: how far the strip was drawn sideways from the project that belongs to this place
 const at=(n,k,x)=>{const i=PRO.indexOf(n);if(i<0)return wrap(P[n],k,DRIFT[n]||{});const r=project(i+x);r.az+=.06*k;return r};
 return(u,x=0)=>{u=sat(u,0,WAY.length-1);const i=Math.min(WAY.length-2,Math.floor(u)),a=WAY[i],b=WAY[i+1],f=u-i;
  const A=at(a,f,x);if(f<=0)return A;const t=b==='all'?sat((f-.2)/.8):held(f);
  // from project to project it is the same turn of the globe as with a sideways swipe
  if(PRO.includes(a)&&PRO.includes(b)){const r=project(PRO.indexOf(a)+t+x);r.az+=.06*(f-ss(t));return r}
  const B=at(b,f-1,x),job=a.startsWith('job')&&b.startsWith('job'),r=blend(A,B,t,job?ss:undefined);
  // distances travel evenly to the eye when they shrink in proportion
  r.d=Math.exp(mix(Math.log(A.d),Math.log(B.d),ss(t)));if(A.world!==B.world)r.d+=(1-Math.abs(t-.5)*2)*.5;if(job){const k=ss(t);r.car=mix(A.car,B.car,k);
   // the eye goes round the hill along the road, not straight through it, so the lorry stays in the picture
   const n=+a[3],p=road(STOPS[n]),q=road(STOPS[n+1]),m=road(mix(STOPS[n],STOPS[n+1],k)),c=.86;r.tx=m[0]*c+mix(A.tx-p[0]*c,B.tx-q[0]*c,k);r.ty=m[1]+mix(A.ty-p[1],B.ty-q[1],k);r.tz=m[2]*c+mix(A.tz-p[2]*c,B.tz-q[2]*c,k)}
  // on the way in, a phone's eye goes round the lantern
  if(a==='fan'&&!wide)r.az-=.88*Math.sin(Math.PI*t)**2;
  // on the way out of the globe the eye passes well above the roof of the lantern
  if(a==='judge'&&t<.7)r.el+=.16*Math.sin(Math.PI*t/.7)**2;
  // while it tips over, the globe is lifted far enough to keep its foot out of the water
  const si=Math.abs(Math.sin(r.flip));if(si>1e-3){const n=1.51*Math.cos(r.flip)+1.02*si-1.5+.03*si,d=r.lift-n;r.lift=(r.lift+n+Math.sqrt(d*d+.02*si*si))/2}
  return r}}
