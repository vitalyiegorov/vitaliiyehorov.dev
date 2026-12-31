import { THREE, U, V3, mat, inst, shared } from './engine.js'; import * as S from './shaders.js';
const M4=THREE.Matrix4,Q=THREE.Quaternion;
// Blender placement matrix (z up) -> three (y up): C * M * C^-1
const C=new M4().set(1,0,0,0, 0,0,1,0, 0,-1,0,0, 0,0,0,1),Ci=C.clone().invert();
export const conv=a=>C.clone().multiply(new M4().fromArray(a)).multiply(Ci);
const USE={cello:['cello0'],bass:['cello1'],violin:['violin1'],tuba:['tuba1'],trumpet:['trumpet1'],trombone:['trombone1'],clarinet:['clarinet1'],oboe:['oboe1'],flute:['flute1'],cymbal:['cymbal0']};
// how each family moves when it plays
const PLAY={cello:[.035,.02],bass:[.04,.02],violin:[.10,.10],piano:[0,0],harp:[.03,0],tuba:[.05,.05],timpani:[.012,.02],horn:[.07,.06],trumpet:[.07,.10],trombone:[.06,.08],clarinet:[.06,.08],oboe:[.06,.08],flute:[.07,.09],cymbal:[.35,.05]};
export const FAMILY={violin:0,cello:0,bass:0,harp:0,clarinet:1,oboe:1,flute:1,horn:2,trumpet:2,trombone:2,tuba:2,timpani:3,cymbal:3,piano:3};
// small steps aside, so that nobody plays through a neighbour or the rock (found with a collision check over the whole ride)
const ASIDE={cello0:[-.19,.05,.08],bass0:[-.49,.49,-.49],bass1:[.31,.49,-.31],violin0:[-.84,.38,-.08],violin1:[1.38,.80,.07],violin2:[-.68,.6,.08],tuba0:[0,.52,-.40],trumpet0:[0,.30,0],trumpet1:[0,.25,-.25],trumpet2:[0,.16,0],trombone0:[-.08,.32,0],clarinet0:[0,.13,-.4],clarinet1:[0,.25,0],oboe0:[-.16,.27,-.13],flute0:[-.32,.4,-.36],cymbal0:[-.6,0,-.72],cymbal1:[-.08,0,-.73]};
// the basalt is cut level where an instrument stands: every column that reaches into its place {x,z,w,d,turn,h} (half sizes) ends just below it. Under a place with `step` the lower ones are pulled up to it: a step for the front row
function level(geo,spots){const pos=geo.getAttribute('position'),u=geo.userData,ix=geo.index,n=pos.count,up=new Uint32Array(n).map((_,i)=>i),find=i=>{while(up[i]!==i)i=up[i]=up[up[i]];return i},seen=new Map(),Y=i=>pos.getY(i)*u.s+u.c[1];
  for(let i=0;i<n;i++){const k=pos.getX(i)+','+pos.getY(i)+','+pos.getZ(i),j=seen.get(k);if(j===undefined)seen.set(k,i);else up[find(i)]=find(j)}for(let i=0;i<ix.count;i+=3){const a=find(ix.getX(i));up[find(ix.getX(i+1))]=a;up[find(ix.getX(i+2))]=find(a)}
  const cap=new Map(),lift=new Map(),peak=new Map();for(let i=0;i<n;i++){const c=find(i);peak.set(c,Math.max(peak.get(c)??-1e9,Y(i)))}
  for(let i=0;i<n;i++){const y=Y(i),x=pos.getX(i)*u.s+u.c[0],z=pos.getZ(i)*u.s+u.c[2];for(const {x:sx,z:sz,w,d,turn,h,step} of spots){if(y<=h-.02&&!step)continue;const a=x-sx,b=z-sz,c1=Math.cos(turn),s1=Math.sin(turn);if(Math.abs(a*c1-b*s1)<w&&Math.abs(a*s1+b*c1)<d){const c=find(i);if(y>h-.02)cap.set(c,Math.min(cap.get(c)??1e9,h-.02));else if(peak.get(c)<h-.02)lift.set(c,h-.02)}}}
  for(let i=0;i<n;i++){const c=find(i),h=cap.get(c),l=lift.get(c),t=peak.get(c);if(l!==undefined&&Y(i)>t-.16)pos.setY(i,(Y(i)+l-t-u.c[1])/u.s);if(h!==undefined&&Y(i)>h)pos.setY(i,(h-u.c[1])/u.s)}pos.needsUpdate=true;return {parts:new Set([...up.keys()].map(find)).size,cut:cap.size}}
export function orchestra(P,spots=[]){const root=new THREE.Group(),geo=P.geo,sets={},items=[],nth={},cut=level(geo.rock,spots);
  P.put.forEach((p,i)=>{const m=conv(p.m),am=ASIDE[p.k+(nth[p.k]=(nth[p.k]??-1)+1)];if(am)m.premultiply(new M4().makeTranslation(...am));const pos=V3(),q=new Q(),s=V3();m.decompose(pos,q,s);const it={k:p.k,i,ph:p.ph,base:m,pos,q,s,fam:FAMILY[p.k],w:0,hit:0,foot:pos.clone()};if('cello bass'.includes(p.k)){it.foot=V3(0,0,.8).applyMatrix4(m)}else if('trumpet trombone clarinet oboe flute'.includes(p.k))it.foot=V3(0,0,.36).applyMatrix4(m);items.push(it)});
  const add=(g,n,o)=>{const m=new THREE.InstancedMesh(geo[g],inst(geo[g],o),n);m.frustumCulled=false;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);root.add(m);return m};
  for(const k in USE){const L=items.filter(i=>i.k===k);if(L.length)sets[k]={L,ms:USE[k].map(g=>add(g,L.length))}}
  const bowed=items.filter(i=>'cello bass violin'.includes(i.k)),bows=add('bow',bowed.length),tr=items.filter(i=>i.k==='trombone'),slides=add('slide1',tr.length);
  
  const rock=new THREE.Mesh(geo.rock,mat(S.rockVS,S.rockFS,{uFil:U.uFil,uFilV:U.uFilV,uC:{value:V3(...geo.rock.userData.c)},uS:{value:geo.rock.userData.s},uBase:{value:-3.6},uSpan:{value:3.4}}));root.add(rock);
  const m=new M4(),m2=new M4(),q=new Q(),e=new THREE.Euler(),off=V3(),d=V3(),T=new M4();
  // s: {t, wake:[4], energy, tilt:Vector2, bow, beat}
  function update(s,dt=0){const t=s.t;for(const it of items){if(it.v||it.hit){it.v=(it.v||0)+(-it.hit*70-(it.v||0)*6)*dt;it.hit+=it.v*dt;if(Math.abs(it.hit)+Math.abs(it.v)<.002)it.hit=it.v=0}const wk=s.wake[it.fam],[rot,lift]=PLAY[it.k],tm=t*(1.1+.5*s.energy),a=(.25+.75*wk)*(1+.35*s.energy);const sway=Math.sin(tm+it.ph)*rot*a,nod=Math.sin(tm*.83+it.ph*1.7)*rot*.6*a;
      // lead with the baton: everything leans, near things more
      e.set(nod+it.hit*.35+s.tilt.y*.10*(1+rot*3)+s.bowing*.26*Math.cos(s.az||0),0,-s.bowing*.26*Math.sin(s.az||0)-sway-s.tilt.x*.15*(1+rot*4));q.setFromEuler(e);off.set(s.tilt.x*.06,Math.sin(tm*1.3+it.ph)*lift*a+wk*lift*3+s.energy*lift*2+it.hit*.25,0);
      m.makeTranslation(it.foot.x+off.x,it.foot.y+off.y,it.foot.z+off.z).multiply(m2.makeRotationFromQuaternion(q)).multiply(T.makeTranslation(-it.foot.x,-it.foot.y,-it.foot.z)).multiply(it.base);(it.m??=new M4()).copy(m)}
    for(const k in sets)for(const im of sets[k].ms){sets[k].L.forEach((it,i)=>im.setMatrixAt(i,it.m));im.instanceMatrix.needsUpdate=true}
    bowed.forEach((it,i)=>{const wk=s.wake[0],sp=it.k==='violin'?2.1:1.35,x=Math.sin(t*sp*(1+.4*s.energy)+it.ph*2)*.30*wk+s.tilt.x*.16,z=it.k==='violin'?.165:.225,ang=Math.sin(t*.7+it.ph)*.10*wk;
      T.makeTranslation(.12+x,z,.055).multiply(m2.makeRotationY(Math.PI/2+ang));bows.setMatrixAt(i,m.copy(it.m).multiply(T))});bows.instanceMatrix.needsUpdate=true;
    tr.forEach((it,i)=>{slides.setMatrixAt(i,m.copy(it.m).multiply(T.makeTranslation(0,0,-(.14+.14*Math.sin(t*1.1+it.ph))*s.wake[2])))});slides.instanceMatrix.needsUpdate=true;}
  const pv=V3();function beat(x,y,cam){let b=null,bd=9;for(const it of items){pv.set(0,0,0).applyMatrix4(it.m||it.base).project(cam);it.sd=pv.z<1?Math.hypot((pv.x-x)*cam.aspect,pv.y-y):9;if(it.sd<bd){bd=it.sd;b=it}}for(const it of items)if(it.sd<1.2)setTimeout(()=>{it.v=(it.v||0)+4.2*(1-it.sd/1.2)},it.sd*420);return b?b.fam:0}
  // highest point of the rock in rings one unit wide, for the sheets above it
  const top=new Float32Array(24).fill(-9);{const p=geo.rock.getAttribute('position'),u=geo.rock.userData;for(let i=0;i<p.count;i++){const r=Math.hypot(p.getX(i)*u.s+u.c[0],p.getZ(i)*u.s+u.c[2]),y=p.getY(i)*u.s+u.c[1];for(let k=Math.max(0,Math.floor(r)-1);k<=Math.min(23,Math.ceil(r)+1);k++)if(y>top[k])top[k]=y}}
  return {root,items,update,rock,sets,beat,cut,bows,bowed,top}}
export function sky(){const g=new THREE.Group(),d=new THREE.Mesh(new THREE.SphereGeometry(1,32,16),mat(S.domeVS,S.domeFS,{uDrift:U.uDrift,uFil:U.uFil,uFilV:U.uFilV},{side:THREE.BackSide,depthWrite:false,depthTest:false}));d.frustumCulled=false;d.renderOrder=-10;g.add(d);return g}
export function clouds(list){const n=list.length,A=new Float32Array(n*4),B=new Float32Array(n*4),g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);const a=new THREE.InstancedBufferAttribute(A,4),b=new THREE.InstancedBufferAttribute(B,4);g.setAttribute('aI',a);g.setAttribute('aJ',b);g.instanceCount=n;
  const m=new THREE.Mesh(g,mat(S.cloudVS,S.cloudFS,{uCloud:U.uCloud,uCloudA:U.uCloudA,uDrift:U.uDrift,uFil:U.uFil,uFilV:U.uFilV},{transparent:true,depthWrite:false,side:THREE.DoubleSide}));m.frustumCulled=false;m.renderOrder=20;let last=V3(1e9,0,0);
  m.sort=cam=>{if(cam.distanceToSquared(last)<.6)return;last.copy(cam);list.sort((p,q)=>cam.distanceToSquared(q)-cam.distanceToSquared(p));list.forEach((c,i)=>{A.set([c.x,c.y,c.z,c.s],i*4);B.set([c.k,c.r,c.f,c.w],i*4)});a.needsUpdate=b.needsUpdate=true};return m}
