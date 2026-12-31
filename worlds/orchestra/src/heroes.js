// the modern instruments: a light copy of each is always there and casts the shadow, the full one takes over at its stop. The organ has no stop: it only sits in the ensemble
import { early } from '../../shared/early.js'; import { THREE, U, V3 } from './engine.js'; import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'; import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'; import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { lean } from '../../shared/lean.js';
lean(THREE.Object3D);
const D=Math.PI/180,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,sm=x=>(x=cl(x),x*x*(3-2*x));
// in the order of the row. At its stop: scale s (wide: on a screen that also shows its neighbours), turn yaw; loops run all the time, a turn is [clip, from second, every seconds, the loop it takes over from].
// late: its full copy is fetched once the first live picture stands, so the opening does not wait for it: the two newest and the last of the row
// open: in the opening, on the rock with the orchestra: x, y, z, scale, turn, and its own place in time
const STOP=[
  {n:'unyoke',late:1,s:1.91,yaw:-6,loop:['sway'],turn:['ring',3,11,'sway'],open:[-1.35,1.2,4.75,1.5,2,5],soft:.80},
  {n:'budgie',s:1.98,yaw:-6,loop:['sing','blink'],open:[2.72,1.62,3.85,1.52,-10,1]},
  {n:'sudoku',s:1.36,yaw:-27,loop:['float'],turn:['place',1.6,9,'float'],open:[.18,2.06,2.35,1.95,-22,0]},
  {n:'pony',s:1.73,yaw:2,loop:['breathe','blink'],turn:['beat',1.2,6,'breathe'],open:[-3.42,1.36,3.55,1.82,4,2]},
  // slim: on a phone its own scale and place (across, away). Half open in the opening, with a box of its own. It opens at its stop
  {n:'jointlens',late:1,s:1.64,wide:1.62,slim:[1.78,.12,-.34],yaw:10,loop:['breathe'],turn:['play',1.2,8,'breathe'],open:[.9,1.2,5.25,1.32,17,6],soft:.80,shut:{loop:['ajar'],box:[-.80,0,-.45,.80,1.09,.45]}},
  {n:'trustme',late:1,s:2.0,yaw:4,loop:['play'],turn:['weigh',1.0,9],open:[4.78,1.92,2.45,1.86,-8,3]},
  {n:'rnw',set:1,loop:['play'],open:[-4.45,3.0,.35,2.55,14,4]}];
const NAMES=STOP.map(s=>s.n),OPEN=STOP.map(s=>s.open);
const ld=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
// unpacking takes a moment, so it waits for one in which nobody scrolls
let still=true,waiting=[];const quiet=()=>still?null:new Promise(r=>waiting.push(r));
const got={},get=n=>got[n]??=(async()=>{let b=await early(`m/${n}.glb.gz?v=13`);if(new Uint8Array(b,0,2)[0]===0x1f)b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();return b})();
async function parse(n){const b=await get(n);delete got[n];await quiet();return ld.parseAsync(b,'')}
const OUT=`{vec3 c=gl_FragColor.rgb*hE*hL*(1.+hA*(1.-smoothstep(hS.w*.6,hS.w,distance(-vViewPosition,hS.xyz))));c+=hG*vec3(1.,.80,.56)*(.35+c);c=mix(vec3(dot(c,vec3(.25,.62,.13))),c,.68+.32*clamp((hL-.36)/.64,0.,1.));float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p>.76){float n=1.-.0576/(p-.52);c*=n/p;c=mix(c,vec3(n),1.-1./(.15*(p-n)+1.));}c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(.41666))-.055,step(.0031308,c));gl_FragColor=vec4(c,gl_FragColor.a);}`;
// the site's own finish: same exposure and glow as the painted world, and a fine screen-door for the change from light to full copy
const seen={value:0};
const lit={value:1};
// ---- clear parts: the colour of a point is no colour but data. Glass is thin in the middle and bright where it turns away, drawn in one go from both sides.
// parts that are not clear but can be switched off and turned into dust
const DUST={'unyoke used':1};
const EDGE='float fr=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.2),sp=dot(reflectedLight.directSpecular+reflectedLight.indirectSpecular,vec3(.3333));';
// a bell: red = from its rim (0) to its crown (1), green = the brass of the rim. Whole glass is lit from the rack in it and clear in front of it
const BELL=EDGE+`float up=vColor.r,rim=smoothstep(.3,.7,vColor.g),lamp=exp(-pow((up-.22)*3.4,2.))*(1.-.7*fr);
vec3 c=mix(vec3(.26,.40,.88),vec3(1.,.97,.93),smoothstep(.10,.72,fr));c=mix(c,mix(vec3(.92,.34,.05),vec3(1.25,.66,.22),fr),lamp*.45*(1.-LO))+sp*1.1;float a=mix(.13,.97,fr)+lamp*.05+sp*.7;
c=mix(c,vec3(1.22,.56,.12),rim);a=mix(a,1.,rim);`;
// the used bell, hM: from 0 to 1 its lights go out, from 1 to 2 it turns into grains of gold, until 3 the dust drifts off
const GRAIN='float lo=clamp(hM,0.,1.),go=clamp(hM-1.,0.,1.)*1.12,gr=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy*.5),vec2(.06711056,.00583715))));if(gr<go-.06)discard;float gold=(1.-smoothstep(0.,.22,gr-go+.06))*step(.001,go);';
const CLEAR={'unyoke glass':'const float LO=0.;'+BELL+'gl_FragColor=vec4(c,clamp(a,0.,1.));',
  'unyoke melt':GRAIN+'float LO=lo;'+BELL+'c=mix(c,vec3(2.2,1.35,.42),gold);a=mix(a,1.,gold*.8);gl_FragColor=vec4(c,clamp(a,0.,1.));',
  // red = how high in the bell a grain lies, green = its chance
  'unyoke spark':'float on=smoothstep(1.,1.6,hM)*(1.-smoothstep(2.,3.,hM)),tw=.60+.40*sin(hT*(2.+vColor.g*3.)+vColor.g*61.);if(hM<.02||vColor.g>on*tw*1.35)discard;gl_FragColor=vec4(vec3(2.6,1.75,.62),1.);',
  // the clear middle of the concertina: red = how near a point is to the crest of a fold. Its folds show at the edge only: over the knee the glass stays quiet. Its far wall is deep blue, so that the bones stand out against it, and thins out towards the edge, where the sky shines through
  'jointlens glass':EDGE+'sp=min(sp,.18);float k=vColor.r,q=smoothstep(.10,.65,fr);vec3 c=mix(vec3(.24,.55,.93),vec3(.30,.55,.86),fr)*(.6+.4*fr)+sp*.5*q+vec3(.25,.55,.8)*k*k*.05*q;float a=clamp(mix(.05,.62,q*fr+.28*q)+sp*.3*q+.08*k*k*q,0.,1.)*(1.-smoothstep(.72,.98,fr));if(!gl_FrontFacing){c=mix(vec3(.016,.036,.17),vec3(.13,.28,.64),q*q)+vec3(.012,.03,.09)*k;a=mix(.88,.44,smoothstep(.22,.92,fr))*(1.-.4*smoothstep(.86,1.,fr));}gl_FragColor=vec4(c,a);'};
const REST=0;
function finish(m,dis,full,hide=seen,dim=lit,clear='',melt=null,dust=false){const q=m.clone();if(clear)Object.assign(q,{transparent:true,depthWrite:false,forceSinglePass:true,side:THREE.DoubleSide});if(q.isMeshPhysicalMaterial)q.sheen=0;for(const t of[q.map,q.normalMap,q.roughnessMap])if(t)t.anisotropy=4;
  q.onBeforeCompile=s=>{Object.assign(s.uniforms,{hE:U.uExpo,hS:U.uSpotV,hA:U.uSpotA,hL:dim,hG:U.uGlow,hD:dis,hV:hide,hF:{value:full?1:0}});if(dust){s.uniforms.hM=melt;s.fragmentShader=s.fragmentShader.replace('void main() {','uniform float hM;\nvoid main() {'+GRAIN).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance=mix(totalEmissiveRadiance*(1.-lo*.96),vec3(1.6,.95,.28),gold);diffuseColor.rgb*=1.-.45*lo;')}if(clear){Object.assign(s.uniforms,{hM:melt,hT:U.uTime});s.fragmentShader=s.fragmentShader.replace('void main() {','uniform float hM,hT;\nvoid main() {').replace('#include <color_fragment>','').replace('#include <opaque_fragment>',CLEAR[clear])}s.fragmentShader=s.fragmentShader.replace('void main() {',`uniform float hE,hG,hD,hF,hV,hA,hL;uniform vec4 hS;\nvoid main() {{float k=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));if(k<hV||(hF>.5?k>=hD:k<hD))discard;}`).replace('#include <tonemapping_fragment>',OUT).replace('#include <colorspace_fragment>','')};q.customProgramCacheKey=()=>'hero'+clear+(dust?'dust':'');return q}
function dress(root,dis,full,hide,dim,name,melt){const M=new Map();root.traverse(o=>{if(!o.isMesh)return;if(!M.has(o.material))M.set(o.material,finish(o.material,dis,full,hide,dim,CLEAR[name+' '+o.material.name]?name+' '+o.material.name:'',melt,!!DUST[name+' '+o.material.name]));o.clear=!!CLEAR[name+' '+o.material.name];o.material=M.get(o.material);o.receiveShadow=true;o.frustumCulled=false;if(o.material.transparent)o.renderOrder=21});return [...M.values()]}
// the used bell by the second of its clip: its lights go out while it still hangs, off the hook it turns into dust, and the dust drifts off
const MELT=[[0,REST],[.20,0],[.55,1],[.92,1],[1.60,2],[2.6,3],[2.95,3]],melted=q=>{let i=0;while(i<MELT.length-2&&q>MELT[i+1][0])i++;const [a,x]=MELT[i],[b,y]=MELT[i+1];return x+(y-x)*sm((q-a)/(b-a))};
function actor(g,root,melt){const mx=new THREE.AnimationMixer(root),A={};for(const c of g.animations){const a=mx.clipAction(c);a.play();a.setEffectiveWeight(0);A[c.name]=a}
  // loops run on the shared clock; a turn takes over the moving parts for its own length
  return {pose(S,t,on){if(melt)melt.value=REST;for(const k in A)A[k].setEffectiveWeight(0);for(const k of S.loop)if(A[k]){A[k].setEffectiveWeight(1);A[k].time=t%A[k].getClip().duration}
    if(S.turn&&A[S.turn[0]]){const [k,a,e,l]=S.turn,d=A[k].getClip().duration,q=(on-a)%e;if(on>a&&q<d){const w=l?sm(Math.min(q,d-q)/.12):1;A[k].setEffectiveWeight(w);A[k].time=q;if(melt&&k==='ring')melt.value=melted(q);if(A[l])A[l].setEffectiveWeight(1-w)}}mx.update(0)}}}
export async function heroes(R3,scene){
  // ---- light: a soft room at sunrise for the reflections, one warm key that throws shadows, one cool fill, one rim
  const es=new THREE.Scene(),room=new THREE.Mesh(new THREE.SphereGeometry(20,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 d;void main(){float y=normalize(d).y;vec3 a=vec3(.27,.40,.79),b=vec3(.86,.62,.50),c=vec3(.52,.36,.43);gl_FragColor=vec4(y>0.?mix(b,a,smoothstep(0.,.6,y)):mix(b,c,smoothstep(0.,-.5,y)),1.);}'}));es.add(room);
  const card=(w,h,p,c,k)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k),side:THREE.DoubleSide}));o.position.set(...p);o.lookAt(0,0,0);es.add(o)};
  card(5,6,[-7,7,6],'#fff0da',9);card(1.4,9,[9,3,3],'#a9c0ff',6);card(9,1.5,[0,6,-9],'#ffd3a4',7);card(3,3,[2,10,1],'#ffffff',4);card(2.2,7,[-9,1.5,7],'#fff0da',6);card(6,2.6,[-6,-5.5,6],'#ffe3c4',4);card(1.2,5,[8,-4,5],'#a9c0ff',4);
  const pm=new THREE.PMREMGenerator(R3);scene.environment=pm.fromScene(es,.02).texture;scene.environmentIntensity=.66;pm.dispose();
  const rig=new THREE.Group(),key=new THREE.DirectionalLight('#ffe9cd',3.1),fill=new THREE.DirectionalLight('#9db4ff',.75),rim=new THREE.DirectionalLight('#ffcf9c',2.7);key.position.set(-4,6,4.6);fill.position.set(4,2,3);rim.position.set(3,3.5,-4);rig.add(key,key.target,fill,fill.target,rim,rim.target);scene.add(rig);
  R3.shadowMap.enabled=true;R3.shadowMap.type=THREE.PCFShadowMap;R3.shadowMap.autoUpdate=false;key.castShadow=true;key.shadow.mapSize.set(1536,1536);key.shadow.radius=4;key.shadow.bias=-.0005;key.shadow.normalBias=.022;Object.assign(key.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:1,far:18});
  const one={value:0},open=new THREE.Group(),stops=[],all=[];
  // ---- light copies: one set in the opening, one on the row
  const far=await Promise.all(NAMES.map(n=>parse(n+'-far')));
  const blob=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,8,64,64,64);g.addColorStop(0,'rgba(34,18,58,.62)');g.addColorStop(.6,'rgba(34,18,58,.34)');g.addColorStop(1,'rgba(34,18,58,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
  const ground=(w,h)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:blob,transparent:true,depthWrite:false,toneMapped:false}));m.rotation.x=-Math.PI/2;m.renderOrder=3;return m};
  far.forEach((g,i)=>{const N=NAMES[i],om={value:REST},r=clone(g.scene);dress(r,one,false,seen,STOP[i].soft?{value:STOP[i].soft}:lit,N,om);const o=OPEN[i],h=new THREE.Group();h.position.set(o[0],o[1],o[2]);h.scale.setScalar(o[3]);h.rotation.y=o[4]*D;h.add(r);const b=ground(1.75,1.55);b.position.y=.012;h.add(b);open.add(h);const O={oh:h,oa:actor(g,r,om),obox:STOP[i].shut?new THREE.Box3(V3(...STOP[i].shut.box.slice(0,3)),V3(...STOP[i].shut.box.slice(3))):new THREE.Box3().setFromObject(r)};all.push(O);if(STOP[i].set)return;
    const dis={value:0},hide={value:0},dim={value:1},melt={value:REST},f=g.scene;dress(f,dis,false,hide,dim,N,melt);const box=new THREE.Box3().setFromObject(f),H=new THREE.Group(),S={};H.add(f);
    // behind the full copy the light one is only a shadow
    f.traverse(q=>{if(q.isMesh){q.onBeforeRender=()=>{if(S.b>=1)q.geometry.setDrawRange(0,0)};q.onAfterRender=()=>q.geometry.setDrawRange(0,Infinity)}});stops.push(Object.assign(S,O,{H,dis,hide,dim,melt,far:f,fa:actor(g,f,melt),near:null,state:0,b:0,on:0,box}))});
  const shade=new THREE.Mesh(new THREE.CircleGeometry(1.62,48),new THREE.ShadowMaterial({color:'#24123c',opacity:.38,depthWrite:false}));shade.rotation.x=-Math.PI/2;shade.position.y=.016;shade.receiveShadow=true;shade.renderOrder=4;
  // ---- full copies: all fetched early in the order of the row, uploaded and drawn once unseen, piece by piece while nobody scrolls, and then kept.
  // Nothing is left to do at a swipe: compiling and unpacking there froze Safari for half a second.
  let busy=false,jobs=[];
  async function fetchNear(i,cam){const s=stops[i];if(s.state||busy)return;busy=true;s.state=1;try{const g=await parse(NAMES[i]);const mats=dress(g.scene,s.dis,true,s.hide,s.dim,NAMES[i],s.melt);s.near=g.scene;s.na=actor(g,g.scene,s.melt);await R3.compileAsync(g.scene,cam,scene);
      const T=new Set();mats.forEach(m=>Object.values(m).forEach(v=>v?.isTexture&&T.add(v)));jobs.push(...[...T].map(t=>()=>R3.initTexture(t)),()=>{scene.add(s.near)},()=>{s.near.visible=false;s.H.add(s.near);s.state=2;/* on the graphics chip now; the decoded copies would stay in memory */T.forEach(t=>t.image?.close?.())})}catch(e){s.state=3;console.warn('light copy only:',NAMES[i],e.message)}busy=false}
  let odd=0,face=0,turn=0;
  // where they stand on the rock, half sizes with a little room
  const feet=all.map((s,i)=>{const o=OPEN[i],b=s.obox,k=o[3],mx=(b.min.x+b.max.x)/2*k,mz=(b.min.z+b.max.z)/2*k,a=o[4]*D,c=Math.cos(a),n=Math.sin(a);return {x:o[0]+mx*c+mz*n,z:o[2]-mx*n+mz*c,w:(b.max.x-b.min.x)/2*k+.22,d:(b.max.z-b.min.z)/2*k+.22,turn:a,h:o[1],step:o[2]>4.4}});
  return {fetch(){for(const s of STOP)if(!s.late&&!s.set)get(s.n).catch(()=>{})},open,stops,all,shade,ground,rig,STOP,NAMES,feet,
    // behind the still picture: every full copy is unpacked, uploaded and drawn once. What a slow line has not brought by then follows in prepare
    async early(cam,draw,until){const pause=()=>new Promise(r=>setTimeout(r));for(let i=0;i<stops.length&&performance.now()<until;i++){if(STOP[i].late)continue;const one=fetchNear(i,cam);if(!await Promise.race([one.then(()=>1),new Promise(r=>setTimeout(r,Math.max(0,until-performance.now())))]))return;while(jobs.length){const last=jobs.length===1;if(last)draw();jobs.shift()();await pause()}}},
    // the full copies get ready: cur first, then its neighbours. rest = nobody scrolls
    pending(cur){return[cur-1,cur,cur+1].some(i=>stops[i]&&stops[i].state<2)},
    prepare(cur,rest,cam){still=rest;if(!rest)return;if(waiting.length){waiting.shift()();return}if(jobs.length){jobs.shift()();return}if(busy)return;for(const i of[cur,cur+1,cur-1,...stops.keys()])if(stops[i]&&!stops[i].state){fetchNear(i,cam);return}},
    opening(t,wake,tilt,dt){turn^=1;all.forEach((s,i)=>{const o=OPEN[i];s.oh.rotation.y=o[4]*D+Math.sin(t*.5+o[5]*1.3)*.035+tilt.x*.13;s.oh.position.y=o[1]+Math.abs(Math.sin(t*2.1+o[5]))*.035*wake;/* at full speed half of them move their joints in one frame, the others in the next */if(dt<=0||dt>.025||i%2===turn)s.oa.pose(STOP[i].shut||STOP[i],t+o[5]*1.7,(t+o[5]*2.3)%14)})},
    row(st,on,t,dt,tilt,fz){/* on a phone a neighbour stands back, out of the picture */const wide=innerWidth>innerHeight,slim=innerWidth<600;const cur=cl(Math.round(st),0,stops.length-1);let cast=null;stops.forEach((s,i)=>{const d=st-i,vis=on>.001&&Math.abs(d)<2.3;s.H.visible=vis;const S=STOP[i],lead=i===cur&&on>.5;s.on=lead&&!fz?s.on+dt:0;const h=this.low?cl((Math.abs(d)-.30)/.28):0;s.hide.value=h;if(h>=1)s.H.visible=false;if(!s.H.visible)return;
        const want=s.state===2&&(lead||wide&&on>.5&&Math.abs(d)<1.3)?1:0;s.b=dt?cl(s.b+Math.sign(want-s.b)*dt/.28):want;s.dis.value=s.b;if(s.near&&s.state===2)s.near.visible=s.b>0;
        const a=on*(1-sm(Math.abs(d)*.9));s.dim.value=wide?.46+.54*(1-sm(Math.abs(d))):.62+.38*(1-sm(Math.abs(d)));s.H.scale.setScalar((wide&&S.wide||slim&&S.slim?.[0]||S.s)*(slim?.60+.40*a:.80+.20*a));s.H.position.y=.008;if(S.slim){const p=s.H.parent;p.userData.x??=p.position.x;p.position.x=p.userData.x+(slim?S.slim[1]:0);p.position.z=slim?S.slim[2]:0}s.H.rotation.set(0,S.yaw*D-d*.55+tilt.x*.20+Math.sin(t*.45+i)*.03,0);s.fa.pose(S,t,s.on);if(s.b>0)s.na.pose(S,t,s.on);if(lead)cast=s});
      stops.forEach(s=>{const c=s===cast;if(s.cs!==c){s.cs=c;s.far.traverse(o=>{o.castShadow=c&&!o.clear})}});
      if(cast){const h=cast.H.parent;if(shade.parent!==h)h.add(shade);h.getWorldPosition(key.target.position);key.target.position.y+=1.2;rig.updateMatrixWorld();if((odd^=1)||!dt||this.rehearsal)R3.shadowMap.needsUpdate=true}},
    // the light keeps its place relative to the camera's side of the scene
    aim(S){const a=-Math.PI/2*S;const c=Math.cos(a),s=Math.sin(a),r=(x,z)=>[x*c+z*s,-x*s+z*c],p=key.target.position;if(S<.5)p.set(0,3,2);for(const [l,x,y,z] of[[key,-5.0,10.4,6.0],[fill,4,2,3],[rim,3,3.5,-4]]){const [u,v]=r(x,z);l.position.set(p.x+u,p.y+y,p.z+v);if(l!==key)l.target.position.copy(p)}rig.updateMatrixWorld(true);if(S!==face){face=S;scene.environmentRotation.set(0,a,0)}}}}
