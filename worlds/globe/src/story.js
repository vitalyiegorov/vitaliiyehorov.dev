import{V,Q,M}from'./gl.js';import{hex,road,drive,miles,lane,STOPS}from'./engine.js';import{ACTS,REST}from'./acts.js';
export const mix=(a,b,t)=>a+(b-a)*t,sat=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=t=>{t=sat(t);return t*t*(3-2*t)},sx=t=>{t=sat(t);return t*t*t*(t*(6*t-15)+10)};
export const mix3=(a,b,t)=>a.map((v,i)=>Array.isArray(v)?mix3(v,b[i],t):mix(v,b[i],t));
// four times of one long day. sky top, sky low, cloud shadow, cloud middle, cloud light
export const PAL={
 morning:{pal:['#62b7ba','#fbe0a4','#ee9c80','#fdc772','#fff4d2'].map(hex),light:[1,.93,.78],w0:hex('#7fc4c4'),w1:hex('#d9efe2'),enamel:hex('#1f3f8f')},
 bloom:{pal:['#7cc0dd','#fde5d2','#e08fa6','#fcc0b2','#fff5ea'].map(hex),light:[1,.93,.86],w0:hex('#a9d8d8'),w1:hex('#e4f2f0'),enamel:hex('#1f3f8f')},
 noon:{pal:['#4fb0c9','#e6f3d6','#7fc0c4','#dff0d8','#fffbe6'].map(hex),light:[1,.97,.88],w0:hex('#a4dcd6'),w1:hex('#e2f4ea'),enamel:hex('#1f3f8f')},
 gold:{pal:['#4fae9f','#ffe39a','#ef9a52','#ffcf6b','#fff3c4'].map(hex),light:[1,.92,.68],w0:hex('#bfd9a0'),w1:hex('#fdf0c4'),enamel:hex('#1f3f8f')},
 late:{pal:['#4b93a6','#ffc98a','#d9707c','#fb9d74','#ffe0a8'].map(hex),light:[1,.82,.60],w0:hex('#c9b9a0'),w1:hex('#fbdcb2'),enamel:hex('#1b3a8c')},
 ice:{pal:['#55bfcd','#d5f8ee','#7ccbd4','#c0f0ec','#f4fffa'].map(hex),light:[1,.98,.92],w0:hex('#8fdfe0'),w1:hex('#e0f8f2'),enamel:hex('#1f3f8f')},
 evening:{pal:['#2f6b80','#ffb27c','#8d5a80','#ee8078','#ffd29a'].map(hex),light:[1,.78,.56],w0:hex('#3f6d86'),w1:hex('#e7a994'),enamel:hex('#16307a')}};
const snow={snow:[1,1,1],shade:hex('#c3dbe8')};
// what each little world is made of: weather, haze, colour of the whirl
export const WORLD={
 fleet:{kind:0,...snow,haze:hex('#bfe3e2'),hazeD:.16,size:.0085,amb:.16,aper:.010},
 budgie:{kind:1,snow:hex('#ffe08a'),shade:hex('#eda63a'),haze:hex('#fdeebc'),hazeD:.16,size:.0085,amb:.05,aper:.012},
 sudoku:{kind:2,snow:hex('#fdfdf6'),shade:hex('#a9cbea'),haze:hex('#d8f0ee'),hazeD:.12,size:.0095,amb:.035,few:.6,back:2,aper:.008},
 pony:{kind:3,snow:hex('#ffeef0'),shade:hex('#f7b3c4'),haze:hex('#fde6e2'),hazeD:.20,size:.0085,amb:.10,aper:.012},
 unyoke:{kind:0,...snow,haze:hex('#cdeae6'),hazeD:.13,size:.0100,amb:.07,aper:.010},
 jointlens:{kind:0,snow:[1,1,1],shade:hex('#9fdde4'),haze:hex('#c9f2ee'),hazeD:.08,size:.0090,amb:.022,few:.30,aper:.009,floor:.045,win:[-.15,-.42]},
 trustme:{kind:0,snow:[1,1,1],shade:hex('#cdbfee'),haze:hex('#d3e4ea'),hazeD:.13,size:.0100,amb:.07,back:1,aper:.010,win:[-.36,.36]},
 road:{kind:4,snow:hex('#ffe2b0'),shade:hex('#ec9a6c'),haze:hex('#fbdcb2'),hazeD:.20,size:.0070,amb:.07,aper:.010}};
// pose: az/el/d around the target, fov = tan of half the height, sx/sy moves the picture on the lens
export const base={az:0,el:.12,d:4.2,tx:0,ty:-.18,tz:0,fov:.36,sx:0,sy:0,roll:0,spin:0,tip:0,flip:0,lift:0,eve:0,stir:0,play:0,car:0,sky:0,skx:.5236,sky2:.27,veil:0,ct:0,cb:0,cl:0,cr:0,tint:.55,gain:1,glow:1,soft:0,pane:1};
const NUM=Object.keys(base);
export const pose=(o)=>({...base,...o});
export const blend=(a,b,t,e=ss)=>{const k=e(t),r={};for(const n of NUM)r[n]=mix(a[n],b[n],k);r.pal=[a.pal,b.pal,k];if(a.pal.length===3&&typeof a.pal!=='string')r.pal=k<.5?a.pal:b.pal;r.world=k<.5?a.world:b.world;
 if(a.world!==b.world){const c=1-Math.abs(t-.5)*2;r.cloud=Math.max(a.cloud||0,b.cloud||0,ss((c-.18)/.52));r.stir=Math.max(r.stir,ss(c/.42))}else r.cloud=mix(a.cloud||0,b.cloud||0,k);return r};
export const palette=p=>{if(typeof p==='string')return PAL[p];const a=palette(p[0]),b=palette(p[1]),t=p[2];if(t<=0||a===b)return a;if(t>=1)return b;return{pal:mix3(a.pal,b.pal,t),light:mix3(a.light,b.light,t),w0:mix3(a.w0,b.w0,t),w1:mix3(a.w1,b.w1,t),enamel:mix3(a.enamel,b.enamel,t)}};
// everything one frame needs, from a pose + the living values (tilt, time, shake)
// roofs that carry snow or leaves: x y z and how wide. A shake lifts it off
const ROOF={fleet:[[-.105,.40,-.09,.05],[.065,-.125,-.095,.09],[-.003,-.165,.095,.07],[-.06,-.29,-.06,.20]],budgie:[[-.33,-.12,.21,.05],[.10,-.10,-.02,.10]],pony:[[.12,-.02,.10,.09],[-.30,-.10,-.42,.09]],unyoke:[[.430,-.08,-.235,.09],[-.30,.33,-.24,.05],[.56,.03,-.44,.04]],jointlens:[[-.33,.08,-.64,.05],[.30,.08,-.67,.05],[-.64,.05,.34,.05],[.57,.05,.45,.05]],trustme:[[.60,.08,-.19,.05],[-.39,.10,.335,.05],[.33,.08,.335,.08]]};
// how far the two rings of boats were moved out or in, away from rocks and ice
export const RING=[.010,-.014];
const I=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
const STILL={s:[0,0,0],bub:[0,0],rk:0,sp:0,tk:9,th:0,fly:0,wing:0,flap:0,hop:0,nod:0,roll:0};
export function frame(p,L){const t=L.time,g=L.tilt,pl=palette(p.pal),W=WORLD[L.world||p.world],H=L.R||STILL,sl=H.s;
 const sway=L.sway*mix(.55,1,sat((p.d-1)/2));const az=p.az+g[0]*sway+sl[0]*.050,el=p.el+g[1]*sway*.55+(sl[1]+sl[2])*.022,at=[p.tx,p.ty+p.lift+sl[1]*.016,p.tz],eye=V.add(at,[Math.sin(az)*Math.cos(el)*p.d,Math.sin(el)*p.d,Math.cos(az)*Math.cos(el)*p.d]);if(p.d>1.7)eye[1]=Math.max(eye[1],-1.36);
 const q=Q.mul(Q.axis([Math.sin(az),0,Math.cos(az)],p.flip-(p.d>1.7?g[0]*.055+sl[0]*.075:0)),Q.mul(Q.axis([1,0,0],p.tip),Q.axis([0,1,0],p.spin+(L.turn||0))));
 const right=[Math.cos(az),0,-Math.sin(az)],back=[Math.sin(az),0,Math.cos(az)];
 const grav=V.norm(V.add([0,-1,0],V.add(V.mul(right,g[0]*.46+sl[0]*.42),V.mul(back,g[1]*.30+sl[2]*.35))));
 const wa=az-.86+(W.win?.[0]||0)+g[0]*.70,we=.62+(W.win?.[1]||0)+g[1]*.22,win=[Math.sin(wa)*Math.cos(we),Math.sin(we),Math.cos(wa)*Math.cos(we)];
 const bl=[(L.bub?.[0]||0)+H.bub[0]*.55,(L.bub?.[1]||0)+H.bub[1]*.55];const bub=V.norm(V.add([0,1,0],V.add(V.mul(back,.95),V.mul(right,.34+bl[0]))));bub[1]+=bl[1]*.2;
 const k=L.kind??W.kind;const world=L.world||p.world;
 const s={eye,at,roll:p.roll+g[0]*.012+sl[0]*.026,fit:L.fit,fov:p.fov*L.fit,sx:p.sx*L.asp/L.fit,sy:p.sy/L.fit,q,lift:p.lift,time:t,world,eve:p.eve,gain:p.gain,haze:W.haze,hazeD:W.hazeD,snow:W.snow,shade:W.shade,size:W.size,amb:W.amb,aper:W.aper,focus:p.d,kind:L.kinds||[k,k,-1,0],
  stir:sat(Math.max(p.stir,L.stir||0)),cloud:sat(Math.max(p.cloud||0,L.cloud||0)),whirl:L.whirl||0,run:L.run||0,push:V.add(V.mul(right,sl[0]*.30),V.add(V.mul(back,sl[2]*.24),[0,sl[1]*.24,0])),roofs:ROOF[world],floor:W.floor??-.385,grav,win,bub:V.norm(bub),pal:pl.pal,light:pl.light,w0:mix3(pl.w0,W.haze,.35),w1:mix3(pl.w1,W.haze,.35),enamel:pl.enamel,shift:[g[0]*.045,-g[1]*.022,p.sky],tint:p.tint,skyK:[p.skx,p.sky2],glow:p.glow,soft:p.soft,pane:p.pane,rt:L.rt||1,page:L.page||pl.pal[0],veil:p.veil,calm:[p.ct,p.cb,p.cl,p.cr],mist:mix3(pl.pal[0],hex('#fff8ea'),.42*(1-p.eve)),few:W.few,back:W.back,beam:p.eve*.55,beamA:t*.35+(L.beam||0),flakes:L.flakes};
 if(p.eve>0){const n=hex('#6f8fb0');s.haze=mix3(W.haze,hex('#e3a996'),p.eve);s.snow=mix3(W.snow,hex('#ffe6cf'),p.eve);s.shade=mix3(W.shade,n,p.eve)}
 const Y=(a)=>Q.axis([0,1,0],a);
 // the snowman: where he stands is fixed, he hops along with everything else and leaves by sinking into the snow
 if(L.guest?.k>0){const v=L.guest,k=v.k*(2-v.k);s.guest=M.mul(M.trs(V.add(v.p,V.mul(v.up,(H.hop*.8-(1-k)*.5*v.h))),Q.mul(v.q,Q.axis([0,0,1],sl[0]*.22+.10*H.rk*Math.sin(H.sp*.7))),v.h*Math.max(.02,k)),I)}
 if(world==='fleet'){const w=Q.rot(Q.inv(q),V.add(V.mul(right,sl[0]*.12),V.mul(back,sl[2]*.10)));s.slope=[w[0],w[2]];
  // two rings of boats, every one on its own keel. The rings keep clear of the rocks in the middle and of the ice further out
  s.parts=(set,pv,ab)=>{const w_=.05*Math.sin((t-12)*.4)/* they ride to and fro on the swell: every stop keeps the boats it was composed with, however long somebody stays */;for(let i=1;i<=12;i++){const a=i<6?.36+w_+p.play:-.264-.73*w_-p.play*.7,c=Math.cos(a),n=Math.sin(a),[x,,z]=pv[i],X=x*c+z*n,Z=z*c-x*n,h=X*w[0]+Z*w[2]+sl[1]*.012,k=H.rk;
   const r=Math.atan2(z,x)+a*0,ro=.30*k*Math.sin(H.sp*(.42+.05*(i%4))+i*2.4),pi=.20*k*Math.sin(H.sp*(.33+.04*(i%3))+i*1.7);const Rk=k||h?Q.mul(Q.axis([Math.cos(r),0,Math.sin(r)],pi),Q.axis([-Math.sin(r),0,Math.cos(r)],ro)):[0,0,0,1];const g=RING[i<6?0:1]/Math.hypot(x,z);set(i,M.mul(ab([0,0,0],Y(a)),ab(pv[i],Rk,1,[x*g,h+.010*k*Math.sin(H.sp*.6+i),z*g])))}}}
 if(world==='budgie')s.parts=(set,pv,ab)=>{const a=Math.sin(t*.7)*.5,b=ss(Math.sin(t*.31)*2);const f=H.fly,o=H.wing,be=Math.sin(H.flap*Math.PI*2),R=[.955,0,.296],F=[-.296,0,.955];
  // up, a small circle in the air, and back to the same spot on the phone
  const B=ab(pv[2],Q.mul(Q.axis(R,.78*f*f*(.55+.45*o))/* it lies flat in the air, so the tail comes up from behind the phone */,Q.axis(F,.16*Math.sin(t*2.1)*f)),1,[(-.13+.075*Math.sin(t*2.6))*f*f,.095*f*(1.7-.7*f)-.013*be*o*Math.min(1,f*4),(-.05+.05*Math.cos(t*2.6))*f*f]);set(2,B);
  set(1,M.mul(B,ab(pv[1],Q.mul(Q.axis(R,-.55*f*f),Q.mul(Y(mix(-.28,.34,b)*(1-.6*o)+g[0]*.35),Q.axis([0,0,1],.10*a+.10*b))))));
  const w=o*(1.28+.66*be);set(3,M.mul(B,ab(pv[3],Q.axis(F,-w))));set(4,M.mul(B,ab(pv[4],Q.axis(F,w))))};
 if(world==='pony')s.parts=(set,pv,ab)=>{const R=v=>Q.rot(Y(pv.rz),v),n=Math.sin(t*1.1),k=H.rk,z=H.sp;
  // she shakes her head, and everything that hangs comes a little later
  const h=ab(pv[1],Q.mul(Q.mul(Y(g[0]*.30+.10*Math.sin(t*.43)+.30*k*Math.sin(z)),Q.axis(R([0,0,1]),.17*k*Math.sin(z-.35))),Q.axis(R([1,0,0]),.05*n+.10*k)));set(1,h);set(6,M.mul(h,ab(pv[6],Q.mul(Y(.10*k*Math.sin(z-1.)),Q.axis(R([0,0,1]),.15*k*Math.sin(z-1.1))))));set(5,ab(pv[5],Q.mul(Y(.14*k*Math.sin(z-.9)),Q.axis(R([0,0,1]),.15*k*Math.sin(z-1.2)))));set(2,ab(pv[2],Q.axis(R([0,0,1]),.16*Math.sin(t*1.7)+.34*k*Math.sin(z*.8-.6)),1,[-.010,.010,.006]/* clear of the flower beside her */));const f=.18+.20*Math.sin(t*2.3)+.42*k*(.5+.5*Math.sin(z*1.7));set(3,ab(pv[3],Q.axis(R([0,0,1]),f)));set(4,ab(pv[4],Q.axis(R([0,0,1]),-f)))};
 if(world==='sudoku')s.parts=(set,pv,ab)=>{let on=0,cur=0;for(let i=1;i<=12;i++){const u=sat(p.play*13-i+.4);const e=1-Math.pow(1-u,3);if(u>0&&u<1){cur=i;on=Math.sin(Math.PI*u)}/* it grows out of its field and hops: never up through the board */set(i,ab(pv[i],[0,0,0,1],Math.max(1e-4,ss(e*1.5)),[0,.002*(1-e)+Math.sin(Math.PI*e)*.10,0]))}if(cur)s.cell=[pv[cur][0],pv[cur][2],0,ss(on*1.6)]};
 if(world==='sudoku'&&H.tk<.98)s.jump=[.17*H.th,H.tk];
 if(ACTS[world])ACTS[world](s,L.act||REST,H,t);
 if(world==='road')lorry(s,sat(p.car),L.van||{n:0,v:0,ph:t*.35},t,H);
 return s}
// the lorry: springs, turning wheels, a new load after every stop, a little steam from the pipe. All in millimetres * KS, nose to -x.
const KS=.002,KV=.33,back=x=>{const k=x-1;return 1+2.2*k*k*k+1.2*k*k},mm=(x,y,z)=>[x*KS,y*KS,z*KS];
function lorry(s,u,D0,t,H){const D={...D0,n:D0.n+H.nod};const a=drive(u),b=drive(Math.min(1,u+.003)),c=drive(Math.max(0,u-.003)),d=V.sub(b,c),flat=Math.hypot(d[0],d[2]),h=Math.atan2(d[2],-d[0]),pitch=Math.atan2(d[1],flat),at=[a[0],a[1]+.0070+.0026*Math.exp(-(((u-.925)/.018)**2))/* up the kerb of the square */+H.hop,a[2]],go=Math.min(1,Math.abs(D.v)*5);
 const Y=x=>Q.axis([0,1,0],x),Z=x=>Q.axis([0,0,1],x),base=M.trs(at,Q.mul(Y(h),Z(-pitch)),KV),q0=Q.mul(Y(h),Z(-pitch)),dist=miles(u),spin=dist/(11.5*KS*KV),steer=Math.atan(92*KS*KV/Math.max(.13,.705-.585*u))-(lane(u+.004)-lane(u-.004))*9;
 const fwd=Q.rot(q0,[-1,0,0]),loc=p=>V.add(at,Q.rot(q0,V.mul(p,KV)));const e=[d[0]/flat,d[2]/flat];
 // a loose wire: the lamps go out for a moment and come back
 const li=1-.88*sat(H.rk*4)*ss((Math.sin(H.sp*.9)*Math.sin(H.sp*.37+1.2)-.08)*9);
 s.car={at:[at[0],at[1]-H.hop,at[2],1-sat(H.hop*13,0,.75)],dir:e,fwd:V.norm(V.add(fwd,[0,-.10,0])),eyes:[loc(mm(-79,28,14.6)),loc(mm(-79,28,-14.6))],lamp:[(.75+.25*ss((u-.4)*4))*li,.15+Math.min(1,Math.max(0,D.n*22))]};
 s.parts=(set,pv,ab)=>{const spring=M.mul(base,ab(mm(-10,12,0),Q.mul(Z(D.n),Q.axis([1,0,0],go*.012*Math.sin(dist*70)+H.roll)),1,[0,go*.0016*Math.sin(dist*160)+Math.min(.0035,H.hop*.12)/KV,0]));set(1,spring);
  set(2,M.mul(base,M.trs(mm(-57,11.5,0),Q.mul(Y(steer),Z(spin%(Math.PI*2))))));set(3,M.mul(base,M.trs(mm(35,11.5,0),Z(spin%(Math.PI*2)))));
  let i=0;while(i<4&&u>=STOPS[i]+.034)i++;const x=i?sat((u-STOPS[i-1]-.034)/.034):1;for(let k=0;k<5;k++){const z=k===i?(x<.45?0:back((x-.45)/.55)):k===i-1?1-ss(x/.5):0;set(4+k,M.mul(spring,ab(mm(30,27,0),[0,0,0,1],Math.max(z,1e-4),[0,k===i?(1-ss((x-.4)/.6))*.05:0,0])))}
  for(let k=0;k<3;k++){const f=(D.ph+k/3)%1,z=(.30+.65*go)*Math.pow(Math.sin(Math.PI*f),.7)*(.30+.75*f);set(9+k,M.mul(base,M.trs(V.add(mm(-10,70,-18.6),[f*(.035+.10*go),f*.060,Math.sin(f*5+k*2)*.006]),Y(k*2+f),Math.max(z,1e-4))))}}}
export{road,STOPS};
