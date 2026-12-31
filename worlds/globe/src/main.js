import{engine}from'./engine.js';import{frame,sat,ss,mix,palette}from'./story.js';import{path,WAY,PRO,LASTP}from'./path.js';import{ACTS,LONG,HEARD}from'./acts.js';import{steps}from'./steps.js';import{POSES,CAL,GUEST}from'./poses.js';import{sense,globe}from'./shake.js';import{Q}from'./gl.js';import{pace}from'../../shared/pace.js';import{sound}from'./sound.js';
const root=document.documentElement,$=id=>document.getElementById(id),cv=$('gl'),film=cv.parentElement,strip=$('strip'),mq=matchMedia('(prefers-reduced-motion:reduce)'),calm={off:false,get matches(){return mq.matches||calm.off}},fine=matchMedia('(hover:hover) and (pointer:fine)'),tint=document.querySelector('meta[name=theme-color]');
const beats=[...document.querySelectorAll('[data-beat]')].map(el=>({el,name:el.dataset.beat,copy:el.querySelector('.hold>.copy')||el.querySelector('.rest')})),panels=[...strip.children].map(el=>({el,copy:el.firstElementChild,rest:[...el.querySelectorAll('.copy>p')]}));const stops=[...document.querySelectorAll('.stop'),$('all')],WORK=WAY.indexOf(PRO[0]),END=WAY.length-1;for(const b of beats)b.i=b.name==='work'?WORK:WAY.indexOf(b.name);
// u: where the picture is, counted in scenes (0 = first, 1 = second ...). It follows the page, but in its own time.
const pixels=pace();let due=true;let vw,vh,ch,vis,wide,at,Y=[],E,step=1,shown='fleet',last=0,u=null,aim=0,s=0,raf=0;
// <html data-calm>: only what moves by itself stops (falling snow, lights, waves, idle sway); scroll, touch and settling stay live, so tools can compare pictures
const hush=()=>root.hasAttribute('data-calm');
const live={time:12,tilt:[0,0],sway:.28,turn:0,whirl:0,run:0,stir:0,cloud:0,bub:[0,0],rt:1,wd:1};
const G=globe();
const dprCap=()=>Math.min(devicePixelRatio||1,2);
function measure(){vw=root.clientWidth;const sv=$('svh').offsetHeight;ch=film.offsetHeight;vis=$('lvh').offsetHeight;wide=vw/vis>=1;at=path(POSES(wide,wide&&vis<=480?vw/vis:0),wide);vh=sv;const y=scrollY;Y=stops.map((e,i)=>i?e.getBoundingClientRect().top+y:0);way.measure(Y,sv);step=panels[1].el.offsetLeft-panels[0].el.offsetLeft||1;size();lastText=-1;count()}
// asked for at any time, done only right before a picture is drawn: a canvas resized after drawing is shown empty for one frame
function size(){due=true}
function fit(){due=false;const d=dprCap()*pixels.scale,w=Math.round(vw*d),h=Math.round(ch*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}}
// the page's own position, counted in scenes
const where=y=>{let i=0;while(i<END-1&&y>=Y[i+1])i++;const v=Math.min(END,i+sat((y-Y[i])/Math.max(1,Y[i+1]-Y[i]))),n=Math.round(v);return Math.abs(v-n)<.004?n:v};
const way=steps({root,stops,pos:()=>u??0,calm:()=>calm.matches});
// A finished scene holds, then the next one comes at its own pace, however hard the flick was; the far ends of the way are passed quickly because hardly anything happens there
const follow=dt=>{const d=aim-u,f=u-Math.floor(u),mid=ss((.5-Math.abs(f-.5)-.24)/.10),v=u>END-1?1.7:mix(1.8,.50,mid)+1.4*sat(Math.abs(d)-1);u+=sat(d*(1-Math.exp(-dt*9)),-v*dt,v*dt);if(Math.abs(aim-u)<.0006)u=aim};
/* ---- tilt: any way of holding the phone becomes straight ahead */
const T={q:null,rest:null,on:false,raw:[0,0],v:[0,0],x:[0,0],mouse:[0,0],b:[0,0],bv:[0,0]};
const quat=(a,b,g,o)=>{const d=Math.PI/360,cX=Math.cos(b*d),cY=Math.cos(g*d),cZ=Math.cos(a*d),sX=Math.sin(b*d),sY=Math.sin(g*d),sZ=Math.sin(a*d),w=cX*cY*cZ-sX*sY*sZ,x=sX*cY*cZ-cX*sY*sZ,y=cX*sY*cZ+sX*cY*sZ,z=cX*cY*sZ+sX*sY*cZ,h=-o*d,c=Math.cos(h),k=Math.sin(h);return[x*c+y*k,y*c-x*k,z*c+w*k,w*c-z*k]};
const slerp=(a,b,t)=>{const d=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3]<0?-1:1,r=a.map((v,i)=>v+(b[i]*d-v)*t),l=Math.hypot(...r);return r.map(v=>v/l)};
const rel=(r,q)=>{const[a,b,c,d]=[-r[0],-r[1],-r[2],r[3]],[x,y,z,w]=q,k=d*w-a*x-b*y-c*z<0?-2:2;return[(d*x+a*w+b*z-c*y)*k,(d*y-a*z+b*w+c*x)*k]};
let seen=0;const onTilt=e=>{if(e.beta==null||calm.matches)return;T.q=quat(e.alpha||0,e.beta,e.gamma||0,(screen.orientation?.angle??window.orientation)||0);T.on=true;seen=performance.now()};
/* ---- shaking. iPhones ask first, and only inside a tap: one yes covers tilt and shake. Everybody else is listened to at once. */
const DO=window.DeviceOrientationEvent,DM=window.DeviceMotionEvent,asks=DO?.requestPermission||DM?.requestPermission,hands=$('hands'),btn=$('shake'),hint=$('hint');
// iPhones count the push the other way round
const feel=sense((k,d)=>{G.hit(k,d);if(hint.textContent)bye(hint)},asks?-1:1);let felt=false,heard=false;
const onMove=e=>{if((e.acceleration?.x??e.accelerationIncludingGravity?.x)==null)return;felt=true;if(calm.matches||document.hidden)return;feel(e.acceleration,e.accelerationIncludingGravity,performance.now(),(screen.orientation?.angle??window.orientation)||0)};
const listen=()=>{if(heard)return;heard=true;addEventListener('deviceorientation',onTilt,{passive:true});addEventListener('devicemotion',onMove,{passive:true})};
const allow=()=>Promise.all([DO,DM].map(x=>x?.requestPermission?.())).then(a=>a.every(v=>v===undefined||v==='granted'));
const bye=el=>{if(el.classList.contains('gone'))return;el.classList.add('gone');setTimeout(()=>{if(el===hint)hint.textContent='';else el.hidden=true},400)};
if(asks){// asked without a tap it never opens a question: it says yes to people who allowed it before, no to people who refused, and fails for new ones
 allow().then(ok=>{if(ok)listen()},()=>{btn.hidden=false});
 btn.addEventListener('click',async()=>{if(btn.hidden||btn.classList.contains('gone')||calm.matches||root.classList.contains('flat'))return;G.hit(.6,[1,.4,0],.70,2.4);bye(btn);try{if(!await allow())return}catch{return}listen();
  // a phone that stays silent for a second and a half has no sensor to offer: say nothing
  const t0=performance.now();const wait=()=>{if(felt){if(u<.4&&!calm.matches){hint.textContent='Now shake your phone';hint.classList.remove('gone')}}else if(performance.now()-t0<1500)setTimeout(wait,60)};wait()})}else if(DO||DM)listen();
if(fine.matches)addEventListener('pointermove',e=>{if(e.pointerType==='mouse')T.mouse=[e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1]},{passive:true});
function tilt(dt,t){let g;if(calm.matches){live.tilt=[0,0];return}
 if(T.on&&T.q){T.f=T.f?slerp(T.f,T.q,1-Math.exp(-10*dt)):T.q;const off=T.rest?rel(T.rest,T.f):[0,0],far=Math.min(1,Math.hypot(...off)/.9);T.rest=T.rest?slerp(T.rest,T.f,1-Math.exp(-(.6+5.4*far*far*far)*dt)):T.f;const r=rel(T.rest,T.f);g=[sat(r[1]*2.5,-1,1),sat(r[0]*2.5,-1,1)]}
 else if(fine.matches)g=[T.mouse[0]*.75,T.mouse[1]*.6];else{const a=ss((t-12)/5);g=[Math.sin((t-12)*.37)*.22*a,Math.sin((t-12)*.29)*.15*a]};
 for(let i=0;i<2;i++){// a heavy ball of water: follows, leans a little too far, comes to rest
  T.v[i]+=((g[i]-T.x[i])*46-T.v[i]*9.5)*dt;T.x[i]+=T.v[i]*dt;T.bv[i]+=((-g[i]*.75-T.b[i])*30-T.bv[i]*4.2)*dt;T.b[i]+=T.bv[i]*dt;if(Math.abs(T.v[i])+Math.abs(g[i]-T.x[i])<1e-4){T.x[i]=g[i];T.v[i]=0}if(Math.abs(T.bv[i])+Math.abs(g[i]*.75+T.b[i])<1e-4){T.b[i]=-g[i]*.75;T.bv[i]=0}}live.tilt=T.x.map(v=>sat(v,-1.2,1.2));live.bub=T.b}
/* ---- a finger turns the globe, a quick one shakes it. Up and down stays the page's own. */
const F={id:null,x:0,v:0,turn:0,tv:0};
addEventListener('pointerdown',e=>{if(!e.isPrimary||calm.matches||e.target.closest('a,button,.all'))return;F.id=e.pointerId;F.tap=!!e.target.closest('.strip');F.sx=0;F.sd=0;F.x=e.clientX;F.t=e.timeStamp;F.y=e.clientY;F.go=0},{passive:true});
addEventListener('pointermove',e=>{if(e.pointerId!==F.id||F.tap)return;const dx=e.clientX-F.x,dt=Math.max(4,e.timeStamp-F.t);F.x=e.clientX;F.t=e.timeStamp;F.go+=Math.abs(dx);const k=3.2/Math.min(vw,700);F.turn+=dx*k;F.tv=dx*k/dt*1000;
 // a quick stroke is one shake, back and forth without letting go is a hard one
 const v=Math.abs(dx)/dt;if(dx*F.sx<0){F.sx=0;F.sd=0}F.sx+=dx;if(!F.sd&&Math.abs(F.sx)>46&&v>.45){F.sd=1;F.n=e.timeStamp-(F.nt||0)<700?(F.n||0)+1:1;F.nt=e.timeStamp;G.hit(sat(v/2.6,.25,1),[dx<0?-1:1,0,0],Math.min(1,.55+.15*F.n),1.5)}},{passive:true});
const drop=e=>{if(e.pointerId===F.id){if(e.type==='pointerup'&&F.go<6&&Math.abs(e.clientY-F.y)<6)G.hit(.5,[e.clientX<vw/2?1:-1,.5,0],.70,2);F.id=null}};addEventListener('pointerup',drop,{passive:true});addEventListener('pointercancel',drop,{passive:true});
/* ---- sideways chapter */
let goal=0,goalT=0;const by=d=>{const t=performance.now();if(d>0&&(t-goalT<600?goal:now())===LASTP){root.classList.contains('flat')?beats.find(b=>b.i===WORK+LASTP+1).el.scrollIntoView():way.go(WORK+LASTP+1);return}goal=sat((t-goalT<600?goal:now())+d,0,LASTP);goalT=t;go(goal)};const go=i=>strip.scrollTo({left:sat(i,0,LASTP)*step,behavior:calm.matches?'auto':'smooth'});hands.hidden=calm.matches;let index=-1;const now=()=>Math.round(sat(strip.scrollLeft/step,0,LASTP));
const count=()=>{const i=now();if(i!==index){index=i;$('at').textContent=i+1;$('prev').setAttribute('aria-disabled',i===0);$('next').setAttribute('aria-label',i===LASTP?'Next: my career':'Next project')}};
// Every project has its own resting place on the way down, and the strip lies across all of them. Whoever moves takes the other along:
// going down puts the next panel in while the words are away; a sideways swipe, once it stands, moves the page to the place of its project (the picture is the same there).
let side=0,sideT=0,sideX=-1;const sync=(t,y)=>{const i=sat(Math.round(u)-WORK,0,LASTP),x=strip.scrollLeft/step;
 if(i!==side){side=s=i;strip.scrollTo({left:i*step,behavior:'instant'});return i}
 const j=Math.round(x);if(Math.abs(x-sideX)>.002||way.touching||Math.abs(x-j)>.012){sideX=x;sideT=t}
 if(j!==side&&t-sideT>90&&Math.abs(aim-WORK-side)<.01&&Math.abs(u-aim)<.01){side=j;way.free();scrollTo({top:Y[WORK+j],behavior:'instant'});u=aim=where(scrollY)}
 return Math.abs(x-j)<.006?sat(j,0,LASTP):sat(x,0,LASTP)};
$('prev').onclick=()=>by(-1);$('next').onclick=()=>by(1);
strip.addEventListener('keydown',e=>{if(e.target!==strip)return;const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();by(d)}});
strip.addEventListener('focusin',e=>{const p=e.target.closest('.panel');if(p)go([...strip.children].indexOf(p))});
let nudge=0,hinted=false;const peek=()=>{hinted=true;if(strip.scrollLeft>3)return;strip.classList.add('nudge');nudge=performance.now();setTimeout(()=>strip.classList.remove('nudge'),1200)};
for(const n of['pointerdown','wheel'])strip.addEventListener(n,()=>strip.classList.remove('nudge'),{passive:true});
const voices=[$('sound'),$('sound-end')];const speak=on=>{sound.set(on);voices[0].setAttribute('aria-pressed',on);voices[1].textContent=on?'Turn the sound off':'Turn the sound on'};for(const b of voices){b.hidden=!sound.able;b.onclick=()=>speak(!sound.on)}
$('still-motion').onclick=e=>{calm.off=!calm.off;rest();paint.k=0;calmKey='';e.target.setAttribute('aria-pressed',calm.off);e.target.textContent=calm.off?'Start the motion':'Pause the motion';if(!calm.off){cv.style.opacity='';calmKey='';calmT=0;u=null}};
/* ---- texts */
// texts follow the scroll; when it rests they finish: a text is either there or gone, never half
// in a swipe the name of the next project comes in from the right, pale at first; at rest no letter of it is there
const PEEK=.62;let lastText=-1,lastS=-1,textT=0,busy=false;const settle=(o,want,rest,dt)=>{const g=rest?(want>=.5?1:0):want,v=o==null?g:o+(g-o)*(1-Math.exp(-dt*(rest?8:26)));return Math.abs(v-g)<.004?g:(busy=true,v)};
function texts(y,dt=1,now_=performance.now()){const same=y===lastText&&s===lastS&&u===texts.u;if(!same)textT=now_;const rest=calm.matches||now_-textT>140;if(same&&!busy&&rest===texts.rest)return;texts.rest=rest;texts.u=u;lastText=y;lastS=s;busy=false;
 // a text stays with its scene while the picture holds, and the next one only comes when its picture is nearly there
 const p=where(y),show=(i,z=i)=>Math.min(1-sat((Math.max(i-p,p-z)-.30)/.18),calm.matches?1:1-sat((Math.max(i-u,u-z)-.26)/.16));
 // past half the way a text is no longer pinned: whatever is left of it goes at once
 const away=(i,z=i)=>Math.max(i-p,p-z)>.5;
 beats.forEach(b=>{if(!b.copy)return;const o=b.v=b.i===END?settle(b.v,sat((p-END+.72)/.3),rest,dt):away(b.i)?0:settle(b.v,show(b.i),rest,dt);const k=o<=0?0:+o.toFixed(3);if(k!==b.o){b.o=k;b.copy.style.opacity=k;b.copy.style.pointerEvents=k?'auto':'none'}});
 const w=beats.find(b=>b.name==='work'),g=+(w.v=away(WORK,WORK+LASTP)?0:settle(w.v,Math.max(...PRO.map((_,i)=>show(WORK+i))),rest,dt)).toFixed(3),h=+(w.w=away(WORK,WORK+LASTP)?0:settle(w.w,show(WORK,WORK+LASTP),rest,dt)).toFixed(3);panels.forEach((p,i)=>{const o=+(g*mix(1,.0,ss(sat((Math.abs(s-i)-(i>s?.55:.10))/(i>s?.42:.5))))*(i>s?mix(1,PEEK,sat((i-s)*1.4)):1)).toFixed(3);const e=i>s&&i-s<=1.02&&o<=PEEK?+(g*PEEK*ss((1-i+s)/.10)).toFixed(3):o;if(e!==p.o){p.o=e;p.copy.style.opacity=e;const q=i>s?(1-sat((i-s)*2.2)).toFixed(3):'';for(const x of p.rest){x.style.opacity=q;x.style.pointerEvents=q==='0.000'?'none':''}p.copy.style.pointerEvents=e?'auto':'none'}});
 const st=$('steps');if(h!==st.o){st.o=h;st.style.opacity=h;st.style.pointerEvents=h?'auto':'none'}const pe=g?'auto':'none';if(pe!==strip.o){strip.o=pe;strip.style.pointerEvents=pe}if(g>.95&&!hinted&&!calm.matches)peek();
 count();
 const bt=p>.4;if(bt!==hands.o){hands.o=bt;hands.classList.toggle('away',bt);if(bt&&hint.textContent)bye(hint)}}
let pageC='';const page=c=>{const v=`rgb(${c.map(x=>Math.round(x*255)).join(' ')})`;if(v!==pageC){pageC=v;root.style.setProperty('--page',v);tint.content=v}};
const need=n=>E.worlds[n]?.ready;
// a world that is wanted now and fails three times will not come: the plain page has a picture of it
const ask=n=>{if(E.failed[n]>2)flat();else E.load(n).catch(()=>{})};
// All files come right after the first picture, the nearest first, one after the other. On the chip are only the lighthouse (it begins and ends the page)
// and the worlds of the scenes around: one behind, two ahead. A new neighbour is unpacked from memory while a scene rests, never in a swipe.
let met=-1,ahead_=1,wanted='';const held=(n,d)=>[...new Set([n,n+d,n-d,n+2*d].filter(i=>i>=0&&i<WAY.length).map(i=>at(i,0).world).concat(n<=4?['fleet',PRO[0]]:['fleet']))],late=n=>n<=3||n>=WAY.indexOf('job1');
const clear=()=>{const near=held(met,ahead_);for(const w in E.worlds)if(!near.includes(w)&&w!==shown&&w!==wanted&&w!=='base'&&w!=='guest'&&w!=='fleet')E.drop(w);if(!late(met))E.dusk()};
const ahead=async n=>{ahead_=met<0||n===met?1:n>met?1:-1;met=n;const near=held(n,ahead_),still=async()=>{while(met===n&&!calm.matches&&(Math.abs(aim-u)>.002||wanted))await new Promise(r=>setTimeout(r,60));return met===n};
 if(!await still())return;clear();for(const w of near){if(!await still())return;await E.load(w).catch(()=>{})}
 if(late(n)&&ahead.eve){if(!await still())return;E.evening(()=>still()).catch(()=>{})}
 for(let k=0;k<WAY.length;k++)for(const i of[n+k,n-k])if(i>=0&&i<WAY.length){if(!await still())return;await E.form(at(i,0).world).catch(()=>{})}/* and their shapes, a megabyte or two each: only the big pictures come and go */
 if(await still())clear()};
let jump=0,calmKey='',calmT=0;
function paint(t){raf=requestAnimationFrame(paint);const real=(t-last)/1000||.016;last=t;const dt=sat(real,0,.05);const y=sat(scrollY,0,1e9);aim=way.limit(where(y));if(u==null)u=aim;const here=Math.round(aim);if(here!==met)ahead(here);
 if(calm.matches)u=Math.round(aim);const raw=sync(t,y);
 if(calm.matches){sound.kit?.play(0);const n=Math.round(aim),i=Math.round(raw),key=n>=WORK&&n<=WORK+LASTP?'w'+(n-WORK-side+i):n+'';if(key!==calmKey){if(!calmKey){calmKey=key}else if(!calmT){calmT=t;cv.style.opacity=0}if(calmT&&t-calmT>230&&need(at(n,i-side).world)){calmKey=key;calmT=0;cv.style.opacity=1}else if(calmT){texts(y);if(t-calmT>230)ask(at(n,i-side).world);return}}else if(calmT){calmT=0;cv.style.opacity=1}
  s=i;texts(y);const p=at(n,s-side);if(!need(p.world)){ask(p.world);return}shown=p.world;const L={...live,time:12,tilt:[0,0],stir:0,cloud:0,turn:0,R:null,act:null,guest:null,world:p.world};const k=calmKey+vw+cv.width+ch;if(paint.k!==k){paint.k=k;show(p,L)}return}
 // a link that jumps far ahead: the snow closes first, then the camera is somewhere else
 if(Math.abs(aim-u)>1.6)jump=1;if(jump){if(live.hide>.97){u=aim;jump=0}}else follow(dt);s=Math.abs(raw-s)<.0004?raw:s+(raw-s)*(1-Math.exp(-dt*22));texts(y,dt);
 const amb=hush()?0:dt;live.time+=amb;tilt(dt,live.time);
 // the flick of the wrist: energy goes in fast and the snow takes its time
 const R=G.step(dt);live.R=R;live.stir=R.snow;
 if(F.id==null){F.tv+=(-F.turn*7-F.tv*3.4)*dt;F.turn+=F.tv*dt;if(Math.abs(F.turn)<1e-4&&Math.abs(F.tv)<1e-4)F.turn=F.tv=0}live.turn=F.turn;
 if(nudge){const u=(t-nudge)/1100;live.turn-=u<1?.5*Math.sin(Math.PI*u)**2:0;if(u>1)nudge=0}
 const p=at(u,s-side);const st=Math.max(p.stir,live.stir);
 // another world may only be put in while the snow hides everything
 let want=p.world,force=jump;wanted=need(want)?'':want;if(want!==shown||!need(want)){if(live.hide>.985&&need(want)){shown=want;act=null}else force=1;if(!need(want))ask(want)/* also when its picture was given back: nothing else would ask for it now */}
 const target=Math.max(p.cloud||0,force,R.white,ss((R.e-.55)/.40)*.55);live.hide??=0;live.hide+=(target-live.hide)*(1-Math.exp(-dt*(target>live.hide?(force?26:14):5)));if(force&&live.hide>.97)live.hide=1;live.cloud=live.hide;p.cloud=0;p.stir=0;live.s2??=0;const s2=Math.max(st,force);live.s2=s2>live.s2?Math.min(s2,live.s2+(s2-live.s2)*(1-Math.exp(-dt*16))+dt*.03):Math.max(s2,live.s2+(s2-live.s2)*(1-Math.exp(-dt*1.1))-dt*.03);if(Math.abs(target-live.hide)<.002)live.hide=target;
 live.wd+=(R.dir-live.wd)*(1-Math.exp(-dt*4));live.run+=amb*live.s2;live.whirl+=amb*live.s2*2.4*live.wd;
 visitor(p,dt,R);play(p,amb,R);
 if(shown==='road')cart(p.car,dt,amb);if(!hush()&&pixels.step(t,Math.abs(aim-u)<.002&&!live.s2))size();show(p,{...live,stir:live.s2,world:shown});sound.kit?.play(live.s2)}
// the short motion of a world: once when its scene is there and the snow has cleared, and again after every shake
let act=null;function play(p,dt,R){const hitNow=R.tk<1.5&&R.e>.30;if(!ACTS[shown]||hush()){live.act=act=null;return}
 act??={w:shown,t:0,k:1,go:false};if(shown===p.world){const n=near();if(!act.go&&n===shown&&live.hide<.22&&Math.abs(aim-u)<.02&&Math.abs(s-Math.round(s))<.02)act.go=true;
  if(hitNow&&act.go&&act.t>=LONG[shown]-.3)act={...act,t:0,k:sat(.55+.5*R.e,0,1),hold:true}}
  /* a hard shake turns the globe white: the story waits until there is something to see */if(act.hold){act.hold=R.tk<.6||!!R.white||live.hide>.40;live.act=act;return}
 if(act.go&&act.t<99){const a=act.t;act.t=Math.min(99,a+dt);for(const[at,n]of HEARD[shown])if(a<=at&&act.t>at)sound.kit?.cue(n)}live.act=act}
// after a whiteout somebody stands there: a snowman, for about as long as it takes to call a friend over
let guest=null;function visitor(p,dt,R){if(R.white&&live.hide>.97&&E.worlds.guest?.ready){const n=near(),g=GUEST[n];if(g&&shown===p.world&&(!guest||guest.t>1.5)){const q=Q.mul(Q.axis([Math.sin(p.az),0,Math.cos(p.az)],p.flip),Q.axis([0,1,0],p.spin)),i=Q.inv(q),room=n==='flip',at=g.slice(0,3);guest={w:shown,t:0,h:g[3],k:1,p:room?Q.rot(i,at):at,up:Q.rot(i,[0,1,0]),q:Q.mul(i,Q.axis([0,1,0],p.az+(Math.random()-.5)*.5))}}}
 if(!guest)return;guest.t+=dt;if(guest.t>26)guest.k=Math.max(0,guest.k-dt*.9);if(guest.w!==shown||!guest.k)guest=null;live.guest=guest}
// Reduce Motion or the pause button: everything lies still at once, and nothing goes on where it was
const rest=()=>{G.still();guest=live.guest=null;live.R=null;live.stir=0;live.s2=0;act=live.act=null;if(hint.textContent)bye(hint);hands.hidden=calm.matches};mq.addEventListener('change',rest);
const near=()=>{const n=WAY[Math.round(u)];return PRO.includes(n)?PRO[Math.round(s)]:n};
// the lorry leans on its springs: the nose dips when it brakes and comes back with one soft swing
const car={u:null,v:0,n:0,w:0,ph:0};function cart(u,dt,amb){if(car.u==null||Math.abs(u-car.u)>.12){car.u=u;car.v=0}const v=(u-car.u)/Math.max(dt,.004),was=car.v;car.u=u;car.v+=(v-car.v)*(1-Math.exp(-dt*10));const a=sat((car.v-was)/Math.max(dt,.004),-2,2);car.w+=(-a*9-car.n*150-car.w*5.5)*dt;car.n=sat(car.n+car.w*dt,-.075,.085);if(Math.abs(car.n)+Math.abs(car.w)<2e-4)car.n=car.w=0;if(Math.abs(car.v)<1e-5)car.v=0;car.ph=(car.ph+amb*(.34+Math.min(1.1,Math.abs(car.v)*3)))%1;live.van={n:car.n,v:car.v,ph:car.ph}}
function show(p,L){if(due)fit();const pl=palette(p.pal);L.asp=ch/vw;L.fit=ch/vis/(wide?CAL[1]:CAL[0]);L.page=pl.pal[0];E.draw(frame(p,L));page(pl.pal[0])}
const flat=()=>{if(root.classList.contains('flat'))return;cancelAnimationFrame(raf);speak(false);u=aim;met=-1;const here=beats.findLast(b=>b.i<=Math.round(aim));root.classList.add('flat');root.classList.remove('js','live');strip.addEventListener('scroll',count,{passive:true});for(const e of[...beats.map(b=>b.copy),...panels.flatMap(p=>[p.copy,...p.rest]),$('steps'),strip])if(e)e.style.opacity=e.style.pointerEvents='';if(aim>.5)here.el.scrollIntoView({behavior:'instant'})};
// until the first world is there the opening picture stands still, but the words already follow the page
const wait=t=>{raf=requestAnimationFrame(wait);const dt=sat((t-last)/1000||.016,0,.05);last=t;const y=sat(scrollY,0,1e9);u=aim=way.limit(where(y));s=sync(t,y);texts(y,dt)};
/* ---- links inside the page and the keyboard take the same way */
for(const a of document.querySelectorAll('a[href^="#"]'))a.addEventListener('click',e=>{if(!root.classList.contains('js'))return;const el=document.querySelector(a.hash),b=beats.find(b=>b.el===el);if(!b)return;const i=b.i;e.preventDefault();history.replaceState(null,'',location.pathname+location.search+a.hash);way.go(i,Math.abs(i-aim)>1.6);if(!el.hasAttribute('tabindex')){el.tabIndex=-1}el.focus({preventScroll:true})});
beats.forEach(({el,i,name})=>el.addEventListener('focusin',e=>{const n=Math.round(aim);if(e.target!==el&&root.classList.contains('js')&&n!==i&&!(name==='work'&&n>i&&n<=i+LASTP)&&e.target.matches(':focus-visible'))way.go(i,Math.abs(i-aim)>1.6)}));
async function start(){measure();
 let W=innerWidth;new ResizeObserver(()=>measure()).observe(document.body);addEventListener('resize',()=>{if(innerWidth!==W||fine.matches){W=innerWidth;measure()}},{passive:true});document.fonts.ready.then(measure);
 E=engine(cv,{font:'"Tilt Warp"',samples:4,flakes:wide?3000:2200});if(!E){flat();return}
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(raf);speak(false);root.classList.remove('live');setTimeout(flat,3000)});cv.addEventListener('webglcontextrestored',()=>location.reload());
 size();raf=requestAnimationFrame(wait);
 try{await Promise.all([E.boot(),E.load('fleet')]);if(due)fit();if(E.gl.isContextLost())throw Error('3D lost while loading');E.warm();document.fonts.load('40px "Tilt Warp"','123').then(E.digits);live.flakes=0;
  if(scrollY<4||calm.matches){show(at(calm.matches?0:where(sat(scrollY,0,1e9)),0),{...live,world:'fleet',tilt:[0,0]})}
  requestAnimationFrame(t=>{cancelAnimationFrame(raf);root.classList.add('live');last=t;raf=requestAnimationFrame(paint)});
  // the parts of a scene go to the chip one a frame and wait while the picture travels, unless it is the scene that is needed now
  E.turn=async name=>{do await new Promise(requestAnimationFrame);while(!wanted&&!calm.matches&&Math.abs(aim-u)>.002&&!E.gl.isContextLost())};
  /* whatever comes too late to be needed goes at once */E.landed=()=>{if(met>=0)clear()};
  /* large pictures go to the chip while nobody travels */const quiet=(most=3)=>new Promise(ok=>{let n=0;const look=()=>{if(E.gl.isContextLost())return;n=calm.matches||Math.abs(aim-u)<.002?n+1:0;if(aim>3)most=3;n>most?ok():setTimeout(look,100)};look()});quiet(25).then(()=>{ahead.eve=true;return late(Math.round(aim))?E.evening(()=>quiet()):0}).catch(()=>{}).then(()=>quiet()).then(()=>E.load('guest',()=>quiet())).catch(()=>{});
 }catch(e){flat();console.warn(e);return}
 document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);if(!document.hidden&&root.classList.contains('live')){last=performance.now();raf=requestAnimationFrame(paint)}});
 window.__globe={live,E,G,get s(){return s},get u(){return u},get aim(){return aim},get Y(){return Y},WAY,get scale(){return pixels.scale},get act(){return act},get full(){return E.have.size>7&&PRO.every(E.formed)&&held(met,ahead_).every(need)}}}
start();
