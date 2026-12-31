import * as T from 'three'
import {wake} from './sea.js'
import {paint as freshPaint} from './paint.js'
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b)),ease=(a,b,x)=>{const k=clamp((x-a)/(b-a));return k*k*(3-2*k)},mix=(a,b,k)=>a+(b-a)*k
export {clamp,ease,mix}
const REAL=1,MIRROR=2          // layers: 0 is seen by both cameras, 1 only above the water, 2 only in it
const only=(o,layer)=>{o.traverse(c=>{c.layers.set(layer);if(layer===MIRROR){c.castShadow=false;c.receiveShadow=false}});return o}
const RED=0xe9573a,GREEN=0x3f9b6a,BLUE=0x2b6fb3,YELLOW=0xffc21f,TEALB=0x1c9d99,VIOLET=0x7d62c4,SAND=0xe9a24a,CORAL=0xf0553a
// Every stop is a place of its own; `ship` is the vertex-coloured set, `heroes` the four textured models.
const rest=()=>new Promise(k=>setTimeout(k))
export async function places({set,heroes,mats,uniforms,label}){
 const {paint,paintIn,glow,glass}=mats,root=new T.Group(),list=[],trail=wake(uniforms)
 const G=name=>{const o=set[name];if(!o)throw Error('No model '+name);return o}
 const mesh=(parent,name,x=0,y=0,z=0,s=1,ry=0)=>{const src=G(name),m=new T.Mesh(src.geometry,paint);const g=new T.Group();m.position.copy(src.position);m.quaternion.copy(src.quaternion);m.scale.copy(src.scale);g.add(m);g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.y=ry;m.castShadow=m.receiveShadow=true;parent.add(g);return g}
 // many copies in one draw: rows of {x,y,z,s|sx sy sz,ry,color}
 const many=(parent,name,rows,material=paintIn)=>{const src=G(name),m=new T.InstancedMesh(src.geometry,material,rows.length),d=new T.Object3D(),base=new T.Matrix4().compose(src.position,src.quaternion,src.scale),c=new T.Color()
  rows.forEach((r,i)=>{d.position.set(r.x||0,r.y||0,r.z||0);d.rotation.set(r.rx||0,r.ry||0,r.rz||0);d.scale.set(r.sx??r.s??1,r.sy??r.s??1,r.sz??r.s??1);d.updateMatrix();m.setMatrixAt(i,d.matrix.clone().multiply(base));c.set(r.color??0xffffff);c.r=Math.sqrt(c.r);c.g=Math.sqrt(c.g);c.b=Math.sqrt(c.b);m.setColorAt(i,c)})
  m.castShadow=m.receiveShadow=true;m.frustumCulled=false;parent.add(m);return m}
 const group=(parent,x=0,y=0,z=0,ry=0)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);return g}
 const place=o=>{const g=new T.Group();g.visible=false;root.add(g);const p={group:g,shore:[],width:7,height:4.6,orbit:0,pitch:.095,x:0,update(){},...o(g)};list.push(p);return p}
 const box=(parent,text,color,ink,x,y,z,sx=1,sy=sx,sz=sx)=>{const g=group(parent,x,y,z);const b=many(g,'box',[{color}]);b.frustumCulled=false;g.scale.set(sx,sy,sz);if(text){const l=label(text,ink);l.position.set(0,.49,.505);l.scale.set(1.36,.46*sx/sy,1);g.add(l)}return g}
 // a house and its roof: the roof takes the colour of its 3 x 3 block, blue and terracotta in turn
 const SLATE=0x2f66d8,CLAY=0xd9683a,ROOF={1:'gabled',2:'eaved',3:'dome',4:'gabled',5:'eaved',6:'eaved',7:'eaved',8:'gabled',9:'eaved'}
 const roofed=(house,d,color)=>{many(house,'roof'+ROOF[d],[{color}]);return house}
 const spot=(parent,x,y,z,r,color,strength=1)=>{const m=new T.Sprite(glow.clone());m.material.color.set(color);m.material.color.multiplyScalar(strength);m.scale.setScalar(r);m.position.set(x,y,z);parent.add(m);return m}
 const clone=(n,full)=>heroes[n].take(full)

 // the lifted lid of the five product stops: a sealed box above, its hero already in the water below
 function reveal(g,text,color,ink,sx,sy,sz,y,z=0){
  const end=y+.98*sy
  const b=box(g,text,color,ink,0,y,z,sx,sy,sz);only(b,REAL)
  const h=mesh(g,'hook',0,end,z,1);only(h,REAL);for(const o of [b,h])o.traverse(c=>{c.castShadow=false})
  return (f,wide)=>{
   const up=f<0?ease(-.62,wide?-.06:-.24,f):1,lift=up*up*18
   b.visible=h.visible=up<.995
   b.position.y=y+lift;h.position.y=end+lift;b.rotation.z=h.rotation.z=.035*Math.sin(up*19)*(1-up);
  }
 }
 const freighter=g=>{const s=group(g);mesh(s,'ship');return s}
 const stack=(s,tiers,colors,skip)=>{const rows=[];let k=0;for(const [i,[x,z]] of [[-.495,.51],[1.235,.51],[-.495,-.51],[1.235,-.51]].entries())for(let j=0;j<tiers[i];j++){const id=i+'-'+j;if(skip?.includes(id)){k++;continue}rows.push({x,z,y:1.31+j*.985,color:colors[k++%colors.length]})}return rows}
 const sail=(s,t,i=0)=>{s.position.y=.05*Math.sin(t*.9+i);s.rotation.x=.022*Math.sin(t*.75+i*2);s.rotation.z=.012*Math.sin(t*.62+i)}

 // 0 · the name: a loaded ship, the BUDGIE box is a budgie in the water
 place(g=>{
  const s=freighter(g);s.rotation.y=-.62
  many(s,'box',stack(s,[2,2,3,2],[RED,BLUE,GREEN,TEALB,SAND,VIOLET,TEALB,CORAL,BLUE]))
  const top=box(s,null,YELLOW,1,-.495,1.31+2*.985,.51);only(top,REAL);box(s,null,VIOLET,0,1.235,1.31+2*.985,.51)
  // one lettering for all six; the lowest row sits higher, clear of the rail
  for(const [text,x,y,ink=0,up=0] of [['JointLens',-.495,0,0,.13],['Suuudokuuu',-.495,1],['Unyoke',1.09,0,0,.13],['Pony Garden',1.235,1],['Budgie',-.495,2,1],['Trust Me',1.235,2]]){const l=label(text,ink,150);l.position.set(x,1.31+y*.985+.49+up,.51+.505);l.scale.set(1.62,.54,1);s.add(l);if(text==='Budgie')only(l,REAL)}
  const bird=clone('budgie');bird.group.position.set(-.45,1.31+2*.985-.02,.55);bird.group.scale.setScalar(5.2);bird.group.rotation.y=.30;s.add(only(bird.group,MIRROR))
  trail(s,16,8.4,.17).position.x=2.9
  return {width:7.75,height:5.2,below:6.7,orbit:.0,pitch:.088,shore:[[0,0,3.75,1.36,-.62]],update(f,t,c){sail(s,t);bird.live(t,c.tap)}}
 })
 // 1 · Plan once: the deck is empty, the water shows the finished load as a drawing
 place(g=>{
  const s=freighter(g);s.rotation.y=-2.5
  const rows=stack(s,[3,3,3,3],[0xffffff]);const ghost=many(s,'ghost',rows,mats.lines);only(ghost,MIRROR);const fill=many(s,'box',rows.map(r=>({...r,s:.985})),mats.veil);only(fill,MIRROR)
  const first=box(g,null,YELLOW,1,0,0,0);only(first,REAL);const h=mesh(g,'hook');h.children[0].material=mats.rope;h.children[0].castShadow=false;only(h,REAL)
  return {width:7.6,height:7.0,below:4.8,orbit:.02,pitch:.10,shore:[[0,0,3.75,1.36,-2.5]],update(f,t){sail(s,t,2);const k=.5+.5*Math.sin(t*.8),y=4.35+.16*Math.sin(t*.9)+3*ease(.1,.8,Math.abs(f));first.position.set(-.35,y,.15);first.rotation.y=.64+.05*Math.sin(t*.7);first.scale.setScalar(1);h.position.set(-.35,y+.98,.15);mats.rope.userData.fade.value.set(y+1.75,y+2.75);h.rotation.y=first.rotation.y;mats.lines.color.setRGB(1.5+.5*k,2.6+.5*k,3.0+.4*k)}}
 })
 await rest()
 // 2 · Fan out: four tugs, four sealed boxes, four finished parts in the water
 place(g=>{
  const L=[[-1.3,-8.2,-.95,RED],[2.35,-4.6,-.62,BLUE],[-1.85,-.7,-.86,GREEN],[1.55,3.1,-.70,VIOLET]],boats=[],S=1.02
  L.forEach(([x,z,ry,color],i)=>{const b=group(g,x,0,z,ry);b.scale.setScalar(S);mesh(b,'tug');many(b,'tugpaint',[{color}]);const c=box(b,null,color,1,-.78,.66,0,.74);only(c,REAL);trail(b,5.6,3.0,.2,.9).position.x=1.1;boats.push(b)})
  const inside=(i,o,s,y=0,ry=0)=>{o.scale.setScalar(s);o.position.set(-.78,.64+y,0);o.rotation.y=ry;boats[i].add(only(o,MIRROR))}
  const bird=clone('budgie');inside(3,bird.group,2.9,0,.95)
  inside(0,roofed(mesh(g,'house5'),5,SLATE),2.0,0,.7);const po=clone('pony');inside(2,po.group,1.95,0,1.15);inside(1,mesh(g,'rack'),.92,0,.9)
  return {width:7.2,height:4.9,below:4.5,orbit:0,pitch:.37,deep:true,shore:L.map(([x,z,ry])=>[x,z,1.5*S,.74*S,ry]),update(f,t,c){bird.live(t,c.tap);po.live(t,c.tap);boats.forEach((b,i)=>{sail(b,t*1.25,i*1.7);const k=f*1.6;b.position.x=L[i][0]+Math.cos(L[i][2])*k;b.position.z=L[i][1]-Math.sin(L[i][2])*k;this.shore[i][0]=b.position.x;this.shore[i][1]=b.position.z})}}
 })
 // 3 · Judge hard: four lamps on one box
 place(g=>{
  mesh(g,'gate');const c=box(g,null,SAND,1,0,.24,.05,1.28);only(c,REAL)
  const h=clone('jointlens').group;h.scale.setScalar(.70);h.position.set(0,.26,.1);g.add(only(h,MIRROR))
  const lamps=[],cones=[],halos=[];for(let i=0;i<4;i++){const x=-1.35+i*.9;const l=many(g,'lamp',[{x,y:2.36,z:.12}],mats.lampIn);lamps.push(l);const k=new T.Mesh(mats.coneGeo,mats.cone.clone());k.position.set(x,2.34,.12);k.scale.set(1,1.95,1);k.rotation.z=x*-.30;k.renderOrder=4;k.layers.set(REAL);g.add(k);cones.push(k);const h=spot(g,x,2.3,.3,1.0,0xffffff,1);h.layers.set(REAL);halos.push(h)}
  const on=new T.Color(0x8dffc0),off=new T.Color(0xffe3ae),q=new T.Color()
  return {width:6.4,height:4.4,below:4.6,orbit:.16,pitch:.10,shore:[[-2.3,0,1,1,0],[2.3,0,1,1,0],[0,0,1.5,1,0]],update(f,t,c){lamps.forEach((l,i)=>{const k=ease(.25+i*.42,.55+i*.42,c.stay);q.copy(off).lerp(on,k).multiplyScalar(1.6+k*1.2);l.setColorAt(0,q);l.instanceColor.needsUpdate=true;cones[i].material.color.copy(q);halos[i].material.color.copy(q).multiplyScalar(.2+.35*k);cones[i].material.opacity=.26+.16*k})}}
 })
 // 4 · Unyoke: the crane, and what a job gets
 place(g=>{
  const k=group(g,-.62,0,0);mesh(k,'crane');const load=group(k,-1.15,1.5,0);const b=box(load,null,TEALB,0,0,0,0,1.22);only(b,REAL);const l=label('One job',0);l.position.set(0,.49,.505);l.scale.set(1.2,.34,1);b.add(l);l.layers.set(REAL)
  const r=mesh(load,'rack',0,0,0,1.22);only(r,MIRROR);const h=mesh(load,'hook',0,1.2,0,1);h.scale.set(1.1,1,1.1);h.traverse(c=>{if(c.isMesh)c.material=mats.paintCut})
  const v=mesh(k,'lorry',.55,.41,1.12,.27,0)
  return {width:8.1,height:5.95,below:6.6,orbit:-.30,pitch:.085,shore:[[1.25,0,2.05,1.7,0]],update(f,t){const s=.045*Math.sin(t*1.1)+.12*Math.sin(f*9)*Math.abs(f);load.rotation.z=s;load.position.x=-1.15+s*1.6;load.position.y=1.5+.05*Math.sin(t*.6)}}
 })
 await rest()
 // 5 · Budgie
 place(g=>{
  mesh(g,'isle');const d=group(g,0,.02,0);d.add(clone('branch').group);const bird=clone('budgie');bird.group.scale.setScalar(3.9);bird.group.position.set(.05,1.25,0);bird.group.rotation.y=.5;d.add(bird.group)
  const lid=reveal(g,'Budgie',YELLOW,1,2.45,3.9,2.5,.5)
  return {width:5.7,height:4.5,tight:.4,below:4.6,peak:.76,orbit:-.12,pitch:.10,shore:[[0,0,2.75,2.05,0]],update(f,t,c){lid(f,c.wide);bird.live(t,c.tap);bird.group.position.y=1.25+.5*Math.sin(Math.PI*ease(-.3,.0,f))}}
 })
 // 6 · Suuudokuuu: eighty-one houses, one digit still to land
 place(g=>{
  const i=mesh(g,'isle',0,-.12,0);i.scale.set(1.36,.9,1.62);const town=group(g,0,.18,-.35);town.scale.y=1.42;const plain=1/1.42;mesh(town,'terrace')
  const grid='534678912672195348198342567859761423426853791713924856961537284287419635345286179',by={},roofs={};let last
  ;[...grid].forEach((d,n)=>{const r=Math.floor(n/9),c=n%9,o={x:(c-4)*.545+(Math.floor(c/3)-1)*.13,y:.33+(8-r)*.4,z:1.98-(8-r)*.5+.02};if(n===40)last={...o};else{const h={...o,sx:.94,sy:.94*plain,sz:.8};(by[d]??=[]).push(h);(roofs[ROOF[d]]??=[]).push({...h,color:(Math.floor(r/3)+Math.floor(c/3))%2?CLAY:SLATE})}})
  for(const d in by)many(town,'house'+d,by[d]);for(const k in roofs)many(town,'roof'+k,roofs[k])
  const five=roofed(mesh(town,'house5',last.x,last.y,last.z,.94),5,SLATE);five.scale.y*=plain;const lid=reveal(g,'Suuudokuuu',BLUE,0,3.7,6.1,5.3,.1,-.2)
  const shine=spot(town,last.x,last.y+.35,last.z+.35,1.7,0xffd27a,.9)
  return {width:7.0,half:4.6,height:6.1,below:6.2,peak:.84,orbit:0,pitch:.17,shore:[[0,0,3.65,3.2,0]],update(f,t,c){lid(f,c.wide);const k=ease(.9,1.7,c.stay)*(1-(c.tap<1.6?Math.sin(Math.PI*clamp(c.tap/1.6)):0));five.position.y=last.y+(1-k)*(1.05+.07*Math.sin(t*2));five.position.z=last.z+(1-k)*.55;five.rotation.y=(1-k)*.3*Math.sin(t*1.3);shine.material.opacity=.35+.5*(1-k)}}
 })
 // 7 · Pony Garden
 place(g=>{
  const i=mesh(g,'isle');i.scale.set(1.08,.8,1.28);const po=clone('pony',true);po.group.scale.setScalar(3.05);po.group.position.set(0,-1.62,.02);g.add(po.group)
  const lid=reveal(g,'Pony Garden',TEALB,0,2.75,4.15,3.9,.35)
  return {width:5.9,height:4.0,below:4.2,orbit:.0,pitch:.15,shore:[[0,0,2.95,2.6,0]],update(f,t,c){lid(f,c.wide);po.live(t,c.tap)}}
 })
 await rest()
 // 8 · JointLens
 place(g=>{
  mesh(g,'isle2');const j=clone('jointlens');j.group.scale.setScalar(1.32);j.group.position.set(0,.5,0);g.add(j.group);const lid=reveal(g,'JointLens',RED,0,2.05,4.25,2.2,.4)
  return {width:4.7,height:4.6,tight:.4,below:4.7,peak:.94,orbit:-.22,pitch:.09,shore:[[0,0,2.0,1.6,0]],update(f,t,c){lid(f,c.wide);j.live(t,c.tap)}}
 })
 // 9 · Trust Me
 place(g=>{
  mesh(g,'isle');const j=clone('trustme');j.group.scale.setScalar(1.12);j.group.position.set(0,.5,0);g.add(j.group);const lid=reveal(g,'Trust Me',VIOLET,0,2.55,3.9,2.4,.4)
  return {width:5.6,height:4.3,below:4.4,orbit:.14,pitch:.10,shore:[[0,0,2.75,2.05,0]],update(f,t,c){lid(f,c.wide);j.live(t,c.tap)}}
 })
 // 10 to 14 · five lighthouses for five jobs; the water shows what was built there
 function light(n,H,below,o={}){place(g=>{
  const isle=mesh(g,o.big?'isle':'isle2',0,0,0,1,n*1.3);const s=o.s||1,tw=group(g,o.x||0,0,0);tw.scale.setScalar(s);const a=mesh(tw,'tower'+n);only(a,REAL);const li=mesh(tw,'tower'+n+'light');only(li,REAL)
  const top=(.45+H+.66)*s,halo=spot(g,o.x||0,top,.2,3.4*s,0xffcf8a,1.5);halo.layers.set(REAL);const beams=group(g,o.x||0,top,0);only(beams,REAL)
  for(const q of [0,Math.PI]){const b=new T.Mesh(mats.beamGeo,mats.beam);b.rotation.y=q;b.renderOrder=5;b.layers.set(REAL);beams.add(b)}
  if(n===2){const h2=spot(g,(o.x||0)+1.28*s,(.52+H*.8+.6)*s,.45,2.6,0xffcf8a,1.2);h2.layers.set(REAL)}
  const w=below(g);only(w,MIRROR)
  return {width:o.width||5.2,height:top+1.75*s,below:o.below||4.4,orbit:o.orbit||0,pitch:o.pitch||.085,peak:o.peak,shore:[o.big?[0,0,2.75,2.05,0]:[0,0,2.02,1.62,0]],update(f,t,c){beams.rotation.y=.25+.6*Math.sin(t*.32+n);w.rotation.y=(o.turn||0)+.10*Math.sin(t*.5)}}
 })}
 light(1,1.7,g=>{const w=group(g,0,.5,0),rows=[],C=[RED,BLUE,GREEN,YELLOW,TEALB,VIOLET,SAND];let y=0,k=0;for(const [a,b] of [[5,4],[4,3],[3,2],[2,1]]){for(let i=0;i<a;i++)for(let j=0;j<b;j++)rows.push({x:(i-(a-1)/2)*.80,z:(j-(b-1)/2)*.46,y,s:.44,color:C[(k++*3+i+j)%7]});y+=.435}many(w,'box',rows);w.scale.setScalar(1.12);return w},{big:true,s:1.3,x:-.35,width:5.2,below:3.0,turn:-.35,pitch:.14,orbit:.10})
 light(2,2.7,g=>{const w=group(g,0,.1,0);mesh(w,'shop');mesh(w,'shoplight');w.scale.setScalar(1.12);return w},{big:true,s:1.12,x:-.7,width:5.6,below:4.6,turn:-.3,pitch:.11,orbit:-.30})
 light(3,3.3,g=>{const w=group(g,0,.1,0);mesh(w,'office');mesh(w,'officelight');w.scale.setScalar(1.05);return w},{big:true,s:1.1,x:-.45,width:5.4,below:5.9,turn:-.42,pitch:.06,orbit:.12})
 light(4,3.9,g=>{const w=group(g,0,.35,0);mesh(w,'lorry');w.scale.setScalar(1.12);return w},{big:true,s:1.05,x:-.4,width:5.4,below:4.2,turn:-.5,pitch:.13,orbit:.24})
 light(5,4.9,g=>{const w=group(g,-.2,.45,0);const bright=freshPaint({color:new T.Color(1.9,1.8,1.7)});mesh(w,'lift').traverse(c=>{if(c.isMesh)c.material=bright});w.scale.setScalar(1.22);return w},{big:true,s:1.0,x:-.5,width:5.0,below:6.0,turn:-.55,pitch:.10,peak:.80})
 await rest()
 // 15 · one year from above: 41,327 lights, 2,753 of them gold
 place(g=>{
  const s=group(g,0,0,-3.1,Math.PI/2);mesh(s,'ship');many(s,'box',stack(s,[2,2,2,2],[RED,YELLOW,TEALB,GREEN,BLUE,SAND,VIOLET,CORAL]))
  const N=41327,P=2753,a=new Float32Array(N*3);let seed=77;const r=()=>(seed=seed*16807%2147483647)/2147483647
  for(let i=0;i<N;i++){const d=Math.pow(r(),.78),side=r()<.5?-1:1,arm=.35+Math.pow(d,.75)*5.6,spread=r()+r()+r()-1.5;a[i*3]=r()<.62?side*arm+spread*(.35+d*1.9):(r()*2-1)*arm;a[i*3+1]=d*19;a[i*3+2]=i<P?1+r():r()}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(a,3));const pts=new T.Points(geo,mats.sparks);pts.frustumCulled=false;pts.position.set(0,.05,-1.6);pts.layers.set(REAL);pts.renderOrder=6;g.add(pts)
  return {width:8.4,height:7.6,below:5.4,orbit:0,pitch:1.28,flat:true,shore:[[0,-3.1,3.75,1.36,Math.PI/2]],update(f,t){sail(s,t,4);mats.sparks.uniforms.time.value=t}}
 })
 // 16 · write to me: a corked letter above, the open one below
 place(g=>{
  const b=group(g,0,-.62,0);const c=mesh(b,'cork');only(c,REAL);const gl=mesh(b,'bottle');gl.children[0].material=glass;gl.children[0].castShadow=false;gl.children[0].renderOrder=7;only(gl,REAL);b.scale.setScalar(1.16)
  const l=group(g,0,.1,0);const le=mesh(l,'letter');l.scale.setScalar(.80);only(l,MIRROR);const lost=freshPaint({transparent:true,userData:{fade:{value:new T.Vector2(1.6,4.6)}}});le.traverse(c=>{if(c.isMesh)c.material=lost})
  const bird=clone('budgie');bird.group.scale.setScalar(2.5);bird.group.position.set(0,4.66,0);bird.group.rotation.y=.35;b.add(only(bird.group,REAL))
  return {width:4.4,height:6.25,below:5.5,orbit:0,pitch:.085,shore:[[0,0,1.22,1.18,0]],update(f,t,c){b.rotation.z=.11+.035*Math.sin(t*.8);b.rotation.x=.03*Math.sin(t*.63);b.position.y=-.62+.06*Math.sin(t*.9);l.rotation.y=.08*Math.sin(t*.55);l.rotation.z=-.05+.02*Math.sin(t*.8);bird.live(t,c.tap)}}
 })
 return {root,list}
}
