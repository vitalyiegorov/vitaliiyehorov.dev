import{MeshoptDecoder as D}from'meshoptimizer/decoder';
import{V,M,Q,program,target}from'./gl.js';
import*as S from'./shaders.js';
export const inv=m=>{const o=new Float32Array(16),[a,b,c,d,e,f,g,h,i,j,k,l,n,p,q,r]=m,A=a*f-b*e,B=a*g-c*e,C=a*h-d*e,E=b*g-c*f,F=b*h-d*f,G=c*h-d*g,H=i*p-j*n,I=i*q-k*n,J=i*r-l*n,K=j*q-k*p,L=j*r-l*p,N=k*r-l*q,t=1/(A*N-B*L+C*K+E*J-F*I+G*H);
 o.set([(f*N-g*L+h*K)*t,(c*L-b*N-d*K)*t,(p*G-q*F+r*E)*t,(k*F-j*G-l*E)*t,(g*J-e*N-h*I)*t,(a*N-c*J+d*I)*t,(q*C-n*G-r*B)*t,(i*G-k*C+l*B)*t,(e*L-f*J+h*H)*t,(b*J-a*L-d*H)*t,(n*F-p*C+r*A)*t,(j*C-i*F-l*A)*t,(f*I-e*K-g*H)*t,(a*K-b*I+c*H)*t,(p*B-n*E-q*A)*t,(i*E-j*B+k*A)*t]);return o};
export const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const ss01=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
const I4=M.trs([0,0,0],[0,0,0,1]);
const about=(p,q,s=1,off=[0,0,0])=>M.mul(M.trs(V.add(p,off),q,s),M.trs(V.mul(p,-1),[0,0,0,1]));
// the road of the career world, the same spiral the model was built on (web axes: y up)
export const road=(t,off=0)=>{const r=.705+(.120-.705)*t+off,a=-Math.PI/2+Math.PI*3.5*t;return[r*Math.cos(a),-.375+.60*Math.pow(Math.max(t,0),.95),-r*Math.sin(a)]};
export const STOPS=[.045,.285,.525,.765,1];
// at a stop the road is wider (bay in model/road.py) and the lorry pulls over to its outer lane, clear of everything that stands there
export const lane=t=>.0365*Math.max(...STOPS.slice(0,4).map(s=>1/(1+(Math.abs(t-s)*(.705-.585*t)*11/.17)**4)));
export const drive=t=>road(t,lane(t));
// metres driven, so the wheels turn exactly as far as the road went by
const MILES=(()=>{const o=[0];let a=drive(0);for(let i=1;i<=400;i++){const b=drive(i/400);o.push(o[i-1]+V.len(V.sub(b,a)));a=b}return o})();
export const miles=t=>{const x=Math.max(0,Math.min(399.999,t*400)),i=x|0;return MILES[i]+(MILES[i+1]-MILES[i])*(x-i)};
const NIL=[0,0,0,0],NIL8=[0,0,0,0,0,0,0,0],DRY=[0,0,0,-9];
export function engine(cv,{samples=4,flakes=2400,font='sans-serif'}={}){
 const gl=cv.getContext('webgl2',{alpha:false,antialias:true,depth:true,stencil:false,powerPreference:'high-performance'});if(!gl)return null;
 const A=['aP','aN','aU','aX'],P={un:program(gl,S.QUAD,S.UNPACKF),glass:program(gl,S.QUAD,S.GLASS),mesh:program(gl,S.MESHV,S.MESHF,A),foot:program(gl,S.MESHV,S.FOOTF,A),flake:program(gl,S.FLAKEV,S.FLAKEF,['aQ','aS']),cloud:program(gl,S.QUAD,S.CLOUDF),beam:program(gl,S.BEAMV,S.BEAMF,['aQ']),flare:program(gl,S.FLAREV,S.FLAREF,['aQ']),ice:program(gl,S.ICEV,S.ICEF),puff:program(gl,S.PUFFV,S.PUFFF,['aQ','aS'])};
 const RT=target(gl,samples),worlds={},aniso=gl.getExtension('EXT_texture_filter_anisotropic');const empty=gl.createVertexArray();
 const tex=(src,{wrap=gl.CLAMP_TO_EDGE,mip=true,fmt=gl.RGB,int=gl.RGB8,w=0,h=0}={})=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);src?gl.texImage2D(gl.TEXTURE_2D,0,int,fmt,gl.UNSIGNED_BYTE,src):gl.texImage2D(gl.TEXTURE_2D,0,int,w,h,0,fmt,gl.UNSIGNED_BYTE,null);if(mip&&src)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,wrap);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,wrap);return t};
 const bytes={n:0},get=async u=>{const r=await fetch(u+'?v=7',{signal:AbortSignal.timeout(30000)});if(!r.ok)throw Error(u);const b=await r.arrayBuffer();bytes.n+=b.byteLength;return b};
 const image=async u=>createImageBitmap(new Blob([await get(u)],{type:'image/webp'}),{premultiplyAlpha:'none',colorSpaceConversion:'none'});
 const bind=(u,t)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t)};
 const buf=(t,d)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b};
 async function glb(b){await D.ready;const dv=new DataView(b),jl=dv.getUint32(12,true),J=JSON.parse(new TextDecoder().decode(new Uint8Array(b,20,jl))),bin=new Uint8Array(b,28+jl);
  const vao=gl.createVertexArray();gl.bindVertexArray(vao);let n=0;J.bufferViews.forEach((v,i)=>{const e=v.extensions.KHR_meshopt_compression,o=new Uint8Array(e.count*e.byteStride);D.decodeGltfBuffer(o,e.count,e.byteStride,bin.subarray(e.byteOffset,e.byteOffset+e.byteLength),e.mode);
   if(i===4){buf(gl.ELEMENT_ARRAY_BUFFER,o);n=e.count;return}buf(gl.ARRAY_BUFFER,o);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,[3,3,2,4][i],[gl.SHORT,gl.BYTE,gl.UNSIGNED_SHORT,gl.UNSIGNED_BYTE][i],i<3,e.byteStride,0)});gl.bindVertexArray(null);return{vao,n,piv:J.extras.pivots,ps:[J.nodes[0].scale[0],J.extras.uv||32.0156]}}
 /* Files stay in memory once they are here (some hundred kB each), shapes stay on the chip, and the large pictures only while they are near: load() and drop().
    One world at a time, the one asked for last goes first */
 const have=new Set,files={},shapes={},soon={},queue=[],failed={};const keep=(o,k,f)=>o[k]??=f().catch(e=>{delete o[k];throw e});
 const bring=name=>Promise.all([keep(files,name+'.glb',()=>get(`w/${name}.glb`)),keep(files,name+'.webp',async()=>new Blob([await get(`w/${name}.webp`)],{type:'image/webp'}))]).then(r=>{have.add(name);return r});
 const form=async name=>{const[f]=await bring(name);return keep(shapes,name,async()=>{await E.turn?.(name);return glb(f)})};
let busy;const pump=()=>{if(busy||!queue.length)return;busy=true;queue.pop().run().then(()=>{busy=false;pump()})};
 const load=(name,calm)=>{const i=queue.findIndex(q=>q.name===name);if(i>=0)queue.push(...queue.splice(i,1));return soon[name]??=new Promise((ok,no)=>{queue.push({name,run:()=>fetchWorld(name,calm).then(ok,no)});pump()})};
 async function fetchWorld(name,calm){const w=worlds[name]??={ready:false};try{const[,b]=await bring(name);const[g,t]=await Promise.all([form(name),createImageBitmap(b,{premultiplyAlpha:'none',colorSpaceConversion:'none'})]);
  await calm?.();Object.assign(w,g);w.map=await fill(t,name);if(aniso)gl.bindTexture(gl.TEXTURE_2D,w.map),gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,4);w.ready=true;failed[name]=0}catch(e){failed[name]=(failed[name]||0)+1;setTimeout(()=>{delete worlds[name];delete soon[name]},2000);throw e}E.landed?.();return w}
 // give a picture back. The next load() takes it from memory, not from the net
 const drop=name=>{const w=worlds[name];if(!w?.ready)return;w.ready=false;gl.deleteTexture(w.map);w.map=null;delete soon[name]};
 const dusk=()=>{const w=worlds.fleet;if(!w?.map2)return;gl.deleteTexture(w.map2);w.map2=null};
 // shared pictures
 let sky,rel,cau,num;
 async function boot(){const[a,b,c]=await Promise.all([image('w/sky.webp'),image('w/paint.webp'),image('w/caustic.webp'),soon.base=fetchWorld('base')]);rel=tex(b,{wrap:gl.MIRRORED_REPEAT});cau=tex(c);const raw=tex(a,{mip:false});sky=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,sky);gl.texStorage2D(gl.TEXTURE_2D,10,gl.RGBA8,1536,768);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,sky,0);gl.viewport(0,0,1536,768);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);bind(0,raw);P.un.use({uA:0});gl.bindVertexArray(empty);gl.drawArrays(gl.TRIANGLES,0,3);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(f);gl.deleteTexture(raw);bind(0,sky);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);digits()}
 const digits=()=>{const c=document.createElement('canvas');c.width=9*96;c.height=96;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,c.width,96);x.fillStyle='#fff';x.font=`84px ${font}`;x.textAlign='center';x.textBaseline='alphabetic';for(let i=0;i<9;i++)x.fillText(i+1,i*96+48,78);if(num)gl.deleteTexture(num);num=tex(c)};
 const fv=gl.createVertexArray();gl.bindVertexArray(fv);buf(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]));gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;buf(gl.ARRAY_BUFFER,new Float32Array(Array.from({length:flakes*4},rnd)));gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,0,0);gl.vertexAttribDivisor(1,1);
 const bv=gl.createVertexArray();gl.bindVertexArray(bv);buf(gl.ARRAY_BUFFER,new Float32Array([0,-1,1,-1,0,1,1,1]));gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindVertexArray(null);
 const parts=new Float32Array(14*16),stat={calls:0,tris:0};const el=n=>{gl.drawElements(gl.TRIANGLES,n,gl.UNSIGNED_INT,0);stat.calls++;stat.tris+=n/3};
 const RO=new Float32Array(16),roofs=s=>{RO.fill(0);(s.roofs||[]).forEach((r,i)=>{RO.set(Q.rot(s.q,r),i*4);RO[i*4+3]=r[3]});return RO};
 function draw(s){stat.calls=stat.tris=0;const W=cv.width,H=cv.height,C=[0,s.lift,0];const tx=s.fov*W/H;
  const near=Math.max(.02,Math.min(.2,(V.len(V.sub(s.eye,C))-1)*.5));const L=M.look(s.eye,s.at,s.roll),vp=M.mul(M.proj(tx,s.fov,s.sx,s.sy,near,60),L.m),fwd=V.mul(L.z,-1),dist=V.len(V.sub(s.eye,C));
  RT.size(Math.round(W*s.rt),Math.round(H*s.rt));const iv=inv(vp),env={uSky:0,uRel:1,uP:s.pal.flat(),uShift:s.shift,uSkyK:[...s.skyK,Math.max(0,Math.log2(1536/s.skyK[0]*2*s.fov/H))],uWin:s.win,uLight:s.light,uCau:2,uTY:-1.52,uSoft:[s.soft||0,s.pane??1],uSh:ss01((dist-.95)/.5),uGlobe:[0,s.lift,0,0]};bind(0,sky);bind(1,rel);bind(2,cau);
  const k=Math.max(0,Math.min(1,(dist-1)/.7)),uK=k*k*(3-2*k);const uM=M.trs(C,s.q),up=Q.rot(s.q,[0,1,0]);
  const w=worlds[s.world];
  RT.begin();
  if(w?.ready){for(let i=0;i<14;i++)parts.set(I4,i*16);const set=(i,m)=>parts.set(m,i*16);s.parts?.(set,w.piv,about);
   gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);gl.disable(gl.BLEND);bind(3,w.map);bind(4,w.map2||w.map);gl.bindVertexArray(w.vao);
   P.mesh.use({...env,uVP:vp,uM,uPart:parts,uPS:w.ps,uCar:s.car?.at||[0,0,0,0],uCarD:s.car?.dir||[0,0],uLamp:s.lamp||s.car?.lamp||[0,0],uTime:s.time,uSea:s.world==='fleet'?1:0,uMap:3,uMap2:4,uEve:w.map2?s.eve:0,uGain:s.gain,uHaze:s.haze,uHazeD:s.hazeD,uHaze0:Math.max(.25,dist-.9),uEye:s.eye,uCell:s.cell||[0,0,0,0],uBl:s.blob||NIL8,uBlY:s.blobYaw||[0,0],uWat:s.water||DRY,uMark:s.mark||NIL,uSl:s.slope||[0,0],uTk:s.jump||[0,0]});el(w.n);
   // who is there when the snow clears
   const v=s.guest&&worlds.guest;if(v?.ready){bind(3,v.map);bind(4,v.map);gl.bindVertexArray(v.vao);P.mesh.use({uM:M.mul(uM,s.guest),uPS:v.ps,uCar:[0,0,0,0],uSea:0,uEve:0,uGain:s.gain*(1-.30*s.eve),uCell:[0,0,0,0],uTk:[0,0],uBl:NIL8,uWat:DRY,uMark:NIL});el(v.n)}}
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  gl.disable(gl.CULL_FACE);gl.depthMask(false);
  if(s.ice&&w?.ready){gl.bindVertexArray(empty);P.ice.use({...env,uVP:vp,uM,uIce:s.ice,uScan:s.scan||NIL,uEye:s.eye,uHaze:s.haze,uTime:s.time});gl.drawArrays(gl.TRIANGLE_STRIP,0,4);stat.calls++}
  if(s.beam>0&&w?.piv?.lamp){const a=Q.rot(s.q,w.piv.lamp);gl.bindVertexArray(bv);for(const o of[0,Math.PI]){P.beam.use({uVP:vp,uA:V.add(a,C),uDir:Q.rot(s.q,[Math.cos(s.beamA+o),.02,Math.sin(s.beamA+o)]),uL:[.95,.012,.17],uEye:s.eye,uAmt:s.beam});gl.drawArrays(gl.TRIANGLE_STRIP,0,4);stat.calls++}}
  // headlamps: a short beam on the road and a soft bloom around the glass
  if(s.car&&w?.ready){const d=Q.rot(s.q,s.car.fwd);for(const l of s.car.eyes){const a=V.add(Q.rot(s.q,l),C),f=V.dot(d,V.norm(V.sub(s.eye,a))),k=s.car.lamp[0];gl.bindVertexArray(bv);P.beam.use({uVP:vp,uA:a,uDir:d,uL:[.13,.0022,.026],uEye:s.eye,uAmt:.34*k});gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.bindVertexArray(fv);P.flare.use({uVP:vp,uA:a,uX:L.x,uY:L.y,uS:.013,uAmt:k*(.35+.65*ss01((f+.25)/.9))});gl.drawArrays(gl.TRIANGLE_STRIP,0,4);stat.calls+=2}}
  if(s.cloud>.01){gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(empty);P.cloud.use({uInv:iv,uEye:s.eye,uC:C,uSnow:s.snow,uShade:s.shade,uFwd:fwd,uX:L.x,uY:L.y,uCloud:s.cloud,uTime:s.time,uSpin:s.whirl});gl.drawArrays(gl.TRIANGLES,0,3);stat.calls++;gl.enable(gl.DEPTH_TEST)}
  // a puff of powder snow
  if(s.puff&&w?.ready){gl.bindVertexArray(fv);const c=V.add(Q.rot(s.q,s.puff),C);P.puff.use({uVP:vp,uA:c,uX:L.x,uY:L.y,uZ:V.norm(V.sub(s.eye,c)),uG:[s.puff[3],s.puff[4]],uSnow:s.snow,uShade:s.shade});gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,150);stat.calls++;stat.tris+=300}
  const fl=Math.round((s.flakes||flakes)*(s.few||1));bind(3,num);gl.bindVertexArray(fv);P.flake.use({uVP:vp,uC:C,uGr:s.grav,uEye:s.eye,uUpG:up,uFl:s.floor??-.385,uX:L.x,uY:L.y,uTime:s.time,uRun:s.run||0,uPush:s.push||[0,0,0],uRoof:roofs(s),uStir:s.stir,uSpin:s.whirl,uBack:s.back||0,uAmb:s.amb,uSize:s.size,uFocus:s.focus,uAper:s.aper,uKind:s.kind,uNum:3,uSnow:s.flake||s.snow,uShade:s.shade,uEve:s.eve});gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,fl);stat.calls++;stat.tris+=fl*2;
  gl.depthMask(true);RT.end(uK>0);
  gl.viewport(0,0,W,H);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);bind(3,RT.tex);gl.bindVertexArray(empty);const out={uPage:s.page,uFit:s.fit,uVeil:s.veil||0,uCalm:s.calm,uMist:s.mist,uRes:[W,H]};
  P.glass.use({...env,...out,uInv:iv,uVP:vp,uEye:s.eye,uWorld:3,uFwd:fwd,uW0:s.w0,uW1:s.w1,uBub:s.bub,uK,uGl:uK,uTint:s.tint,uGlow:s.glow});gl.drawArrays(gl.TRIANGLES,0,3);stat.calls++;
  const b=worlds.base;if(b?.ready&&dist>1.02&&s.foot!==0){gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);bind(3,b.map);for(let i=0;i<14;i++)parts.set(I4,i*16);gl.bindVertexArray(b.vao);P.foot.use({...env,...out,uVP:vp,uM,uPart:parts,uPS:b.ps,uSea:0,uTime:0,uMap:3,uEye:s.eye,uEna:s.enamel});el(b.n);gl.disable(gl.CULL_FACE)}
  gl.bindVertexArray(null)}
 let eve;async function evening(calm){const w=worlds.fleet;if(w.map2||eve)return;eve=true;try{const b=await keep(files,'eve',async()=>new Blob([await get('w/fleet-eve.webp')],{type:'image/webp'})),i=await createImageBitmap(b,{premultiplyAlpha:'none',colorSpaceConversion:'none'});await calm();w.map2=await fill(i)}finally{eve=false}}
 // a large picture in strips, one a frame, once the page has said when (E.turn): all at once it takes several frames long
 async function fill(i,name){if(!E.turn)return tex(i);const t=tex(null,{w:i.width,h:i.height}),use=()=>gl.bindTexture(gl.TEXTURE_2D,t);
  try{for(let y=0;y<i.height;y+=128){const b=await createImageBitmap(i,0,y,i.width,Math.min(128,i.height-y),{premultiplyAlpha:'none',colorSpaceConversion:'none'});await E.turn(name);use();gl.texSubImage2D(gl.TEXTURE_2D,0,0,y,gl.RGB,gl.UNSIGNED_BYTE,b);b.close()}
  await E.turn(name);use();gl.generateMipmap(gl.TEXTURE_2D);return t}catch(e){gl.deleteTexture(t);throw e}finally{i.close()}}
 // what only the later scenes use is built behind the opening picture: one drawing without any size
 const warm=()=>{RT.size(cv.width,cv.height);RT.begin();gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);bind(0,sky);bind(1,rel);gl.bindVertexArray(empty);P.ice.use({uSky:0,uRel:1,uVP:new Float32Array(16),uM:I4,uIce:[0,1]});gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.depthMask(true);gl.bindVertexArray(null);gl.bindFramebuffer(gl.FRAMEBUFFER,null)};
 const E={gl,draw,load,bring,form,formed:n=>!!shapes[n],have,failed,drop,dusk,warm,evening,boot,digits,worlds,bytes,stat};return E}
