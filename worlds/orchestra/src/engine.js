import { early } from '../../shared/early.js';
import * as THREE from 'three';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import * as S from './shaders.js';
import SH from './sh.json';
export { THREE };
export const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
export const SUN=V3(-.80,.33,.50).normalize();
export const U={uPano:{value:null},uStroke:{value:null},uCloud:{value:null},uSun:{value:SUN},uSunC:{value:new THREE.Color(2.15,1.42,.86)},uSH:{value:SH.map(c=>V3(...c))},uTime:{value:0},uGlow:{value:0},uExpo:{value:1.06},uSpot:{value:new THREE.Vector4(0,8,0,5)},uSpotV:{value:new THREE.Vector4(0,0,0,5)},uSpotA:{value:0},uTilt:{value:new THREE.Vector2()},uDrift:{value:0},uFil:{value:new THREE.Vector4(0,100,0,1e5)},uFilV:{value:new THREE.Vector3(1,1,0)},uCloudA:{value:1},uPal:{value:[]},uBend:{value:0}};
const img=u=>new Promise((ok,no)=>{const i=new Image();i.crossOrigin='anonymous';i.decoding='async';i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>ok(i));i.onerror=no;i.src=u});
export async function texture(u,mip=true,wrap=THREE.RepeatWrapping){const t=new THREE.Texture(await img(u));t.colorSpace=THREE.NoColorSpace;t.wrapS=wrap;t.wrapT=THREE.ClampToEdgeWrapping;t.generateMipmaps=mip;t.minFilter=mip?THREE.LinearMipmapLinearFilter:THREE.LinearFilter;t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t}
export async function pack(url,main=true){await MeshoptDecoder.ready;let b=await early(url);
  if(new Uint8Array(b,0,2)[0]===0x1f)b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const n=new DataView(b).getUint32(0,true),J=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),o=4+n,geo={};
  if(main)U.uPal.value=Array.from({length:40},(_,i)=>new THREE.Vector4(...(J.pal[i]||[0,1,0]),0));
  for(const m of J.mesh){const v=new Uint8Array(m.v*16);MeshoptDecoder.decodeVertexBuffer(v,m.v,16,new Uint8Array(b,o+m.off[0],m.off[1]));const ib=new Uint8Array(m.i*m.w);MeshoptDecoder.decodeIndexBuffer(ib,m.i,m.w,new Uint8Array(b,o+m.off[2],m.off[3]));
    const g=new THREE.BufferGeometry(),a=new THREE.InterleavedBuffer(new Int16Array(v.buffer),8),c=new THREE.InterleavedBuffer(new Int8Array(v.buffer),16),d=new THREE.InterleavedBuffer(v,16);
    g.setAttribute('position',new THREE.InterleavedBufferAttribute(a,3,0,true));g.setAttribute('aN',new THREE.InterleavedBufferAttribute(c,4,8,true));g.setAttribute('aC',new THREE.InterleavedBufferAttribute(d,4,12,true));
    g.setIndex(new THREE.BufferAttribute(m.w===4?new Uint32Array(ib.buffer):new Uint16Array(ib.buffer),1));g.boundingSphere=new THREE.Sphere(V3(...m.c),m.s*1.75);g.userData=m;geo[m.n]=g}
  return {geo,put:J.put,J}}
export const shared=k=>Object.fromEntries(k.split(' ').map(n=>[n,U[n]]));
export const G='uPano uStroke uSun uSunC uSH uTime uGlow uExpo uTilt uSpot uSpotA';
export function mat(vs,fs,un={},o={}){return new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:vs,fragmentShader:fs,uniforms:{...shared(G),...un},...o})}
export function inst(g,o={},un={}){const m=g.userData;return mat(S.instVS,S.instFS,{uC:{value:V3(...m.c)},uS:{value:m.s},uPal:U.uPal,uBend:U.uBend,uFade:{value:1},uShade:{value:1},uTint:{value:V3(1,1,1)},...un},{side:THREE.DoubleSide,...o})}
export function strokeMap(r,size=1024){const rt=new THREE.WebGLRenderTarget(size,size,{type:THREE.UnsignedByteType,format:THREE.RGBAFormat,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,wrapS:THREE.RepeatWrapping,wrapT:THREE.RepeatWrapping,depthBuffer:false});
  let s=7;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};const A=[],B=[];
  for(const [n,l,w] of [[420,.062,.020],[1100,.046,.0125],[1500,.032,.0085]])for(let i=0;i<n;i++){const x=R(),y=R(),a=(R()-.5)*1.5+(R()<.12?1.2:0),L=l*(.7+.5*R()),W=w*(.7+.6*R()),b=(R()-.5)*.35,id=R();for(let p=-1;p<2;p++)for(let q=-1;q<2;q++){const X=x+p,Y=y+q;if(X<-.08||X>1.08||Y<-.08||Y>1.08)continue;A.push(X,Y,a,L);B.push(W,b,id,0)}}
  const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);g.setAttribute('a',new THREE.InstancedBufferAttribute(new Float32Array(A),4));g.setAttribute('b',new THREE.InstancedBufferAttribute(new Float32Array(B),4));g.instanceCount=A.length/4;
  const m=new THREE.Mesh(g,new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:S.strokeVS,fragmentShader:S.strokeFS,depthTest:false,depthWrite:false,side:THREE.DoubleSide}));m.frustumCulled=false;const sc=new THREE.Scene();sc.add(m);
  r.setRenderTarget(rt);r.setClearColor(new THREE.Color().setRGB(.50196,.50196,.5,THREE.LinearSRGBColorSpace),.5);r.clear();r.render(sc,new THREE.Camera());r.setRenderTarget(null);g.dispose();rt.texture.anisotropy=4;return rt.texture}
