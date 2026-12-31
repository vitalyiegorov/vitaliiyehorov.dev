// 2,753 sheets of music, one per pull request, and the one long sheet that carries the programme
import { THREE, U, V3, mat } from './engine.js'; import { common } from './shaders.js';
export const SHEETS=2753, NOTES=41327, FULL=NOTES-SHEETS*15; // 32 sheets carry a sixteenth note
function pages(){const c=document.createElement('canvas');c.width=1024;c.height=1024;const x=c.getContext('2d');let s=11;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};
  for(let p=0;p<4;p++){const ox=(p%2)*512,oy=(p>>1)*512,n=p===3?16:15;x.save();x.translate(ox,oy);x.fillStyle='#fff';x.fillRect(0,0,512,512);x.strokeStyle='#777';x.lineWidth=3;const st=[0,1,2,3];
    for(const k of st){const y=70+k*108;for(let l=0;l<5;l++){x.beginPath();x.moveTo(34,y+l*13);x.lineTo(478,y+l*13);x.stroke()}}
    x.fillStyle='#000';x.strokeStyle='#000';for(let i=0;i<n;i++){const k=i>>2,q=i%4,y=70+k*108+13*(R()*4),X=86+q*108+R()*22,up=R()<.5;x.save();x.translate(X,y);x.rotate(-.35);x.beginPath();x.ellipse(0,0,15,11,0,0,7);x.fill();x.restore();x.lineWidth=5;x.beginPath();x.moveTo(X+(up?13:-13),y);x.lineTo(X+(up?13:-13),y+(up?-46:46));x.stroke()}
    x.restore()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.NoColorSpace;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=4;t.flipY=false;return t}
const VS=common+`in vec4 a; in vec4 b; uniform float uT,uAsp; uniform vec4 uClear; uniform vec2 uMenu; uniform vec4 uA[32]; uniform vec3 uB[32]; uniform float uH[24]; out vec2 vu; out vec3 vN,vP; out float vh;
// the top of the rock at this distance from its middle
float ground(vec2 p){float r=min(length(p),22.);int k=int(r);return mix(uH[k],uH[k+1],fract(r));}
mat3 rot(vec3 r){vec3 c=cos(r),s=sin(r);return mat3(c.z,s.z,0.,-s.z,c.z,0.,0.,0.,1.)*mat3(c.y,0.,-s.y,0.,1.,0.,s.y,0.,c.y)*mat3(1.,0.,0.,0.,c.x,s.x,0.,-s.x,c.x);}
void main(){float arm=floor(a.y*3.);float lag=(1.-a.x);float e=clamp(uT*(1.16-lag*1.02),0.,1.);float g=e*e*(3.-2.*e);
 float th=arm*2.0944+.6+g*5.6+uTime*.055+(1.-a.x)*.5;float R=1.4+15.*pow(g,1.15)*(1.+.13*arm);float y=4.8+10.5*pow(g,.85)+arm*1.1;float sp=(.35+2.5*g);vec3 j=(vec3(a.z,a.w,b.x)-.5)*2.;j*=abs(j);
 float ang=th+j.x*sp*.10;R+=j.y*sp*.95;y+=j.z*sp*.85+sin(uTime*.6+b.y*6.28)*.22;
 vec3 c=vec3(cos(ang)*R,y,sin(ang)*R);c.x+=uTilt.x*(.25+R*.05);float s0=.21+.12*fract(b.y*7.);
 // the stream stays above the rock and parts around every instrument
 float fl=ground(c.xz)+s0,h=c.y-fl;if(h<1.)c.y=fl+max(0.,.5+h*.5);
 for(int k=0;k<2;k++)for(int i=0;i<32;i++){float r=uA[i].w+s0*1.25;vec3 ab=uB[i]-uA[i].xyz,ap=c-uA[i].xyz;vec3 d=ap-ab*clamp(dot(ap,ab)/max(dot(ab,ab),1e-4),0.,1.);float l=length(d);if(l<r*1.5){float m=r+(l/(r*1.5))*r*.5;c+=d/max(l,.001)*(m-l);}}
 c.y=max(c.y,ground(c.xz)+s0);
 // a sheet squeezed between two of them grows smaller
 float room=1.;for(int i=0;i<32;i++){vec3 ab=uB[i]-uA[i].xyz,ap=c-uA[i].xyz;room=min(room,(length(ap-ab*clamp(dot(ap,ab)/max(dot(ab,ab),1e-4),0.,1.))-uA[i].w)/s0);}
 vec3 r=vec3(-.5+sin(uTime*(.6+b.y)+b.x*20.)*.55,ang*-1.+1.57+sin(uTime*(.5+b.z)+b.y*30.)*.6,sin(uTime*(.4+b.x)+b.z*20.)*.5+uTilt.x*-.35);mat3 M=rot(r);
 float s=s0*smoothstep(0.,.10,e)*smoothstep(.62,1.05,room);vec3 q=vec3(position.x*.74,position.y,0.);float cu=.55*sin(b.x*40.+uTime*1.3);q.z=cu*(position.x*position.x-.3)*.6+.14*sin(position.y*2.6+uTime*2.+b.y*9.);vec3 n=normalize(vec3(-cu*1.2*position.x,-.36*cos(position.y*2.6+uTime*2.+b.y*9.),1.));
 vec4 cp=projectionMatrix*viewMatrix*vec4(c,1.);vec2 nd=cp.xy/max(cp.w,.01);vec2 dd=(nd-uClear.xy)/uClear.zw;float inC=1.-smoothstep(.75,1.15,length(dd*dd));s*=1.-inC;s*=1.-smoothstep(uMenu.x-.10,uMenu.x,nd.x+s/max(cp.w,.01))*smoothstep(uMenu.y-.12,uMenu.y,nd.y+s*2./max(cp.w,.01));s*=smoothstep(1.2,3.5,cp.w);
 vec3 w=c+M*(q*s);vP=w;vN=M*n;float k=floor(b.z*2.999);if(b.w>1.5)k=3.;vu=(vec2(mod(k,2.),floor(k*.5))+vec2(position.x*.5+.5,.5-position.y*.5))*.5;vh=b.y;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
const FS=common+`in vec2 vu; in vec3 vN,vP; in float vh; uniform sampler2D uPg; out vec4 o;
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vP);bool bk=!gl_FrontFacing;if(dot(N,V)<0.)N=-N;float ink=1.-texture(uPg,vu,-.6).r;float nl=dot(N,uSun);vec3 A=mix(vec3(.94,.86,.70),vec3(.02,.05,.42),ink);if(bk)A=mix(vec3(.035,.075,.50),vec3(.10,.17,.72),vh*.6);A*=.95+.1*vh;
 vec3 c=A*(irr(N)*.80+uSunC*(max(nl,0.)*.98+max(-nl,0.)*.42*(1.-ink)*(bk?0.3:1.)*vec3(1.,.82,.6)));float d=distance(cameraPosition,vP);c=mix(c,pano(-V,5.),clamp(1.-exp(-d*d*.0002),0.,.45));o=vec4(outc(c),1.);}`;
export function flock(){let s=31;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};const A=new Float32Array(SHEETS*4),B=new Float32Array(SHEETS*4);for(let i=0;i<SHEETS;i++){A.set([R(),R(),R(),R()],i*4);B.set([R(),R(),R(),i<FULL?2:R()],i*4)}
  const p=new THREE.PlaneGeometry(2,2,2,2),g=new THREE.InstancedBufferGeometry();g.setAttribute('position',p.getAttribute('position'));g.setIndex(p.getIndex());g.setAttribute('a',new THREE.InstancedBufferAttribute(A,4));g.setAttribute('b',new THREE.InstancedBufferAttribute(B,4));g.instanceCount=SHEETS;
  const un={uPg:{value:pages()},uT:{value:0},uAsp:{value:1},uClear:{value:new THREE.Vector4(0,9,.1,.1)},uMenu:{value:new THREE.Vector2(9,9)},uA:{value:[...Array(32)].map(()=>new THREE.Vector4(0,-99,0,.01))},uH:{value:new Float32Array(24).fill(-99)},uB:{value:[...Array(32)].map(()=>V3(0,-99,0))}},m=new THREE.Mesh(g,mat(VS,FS,un,{side:THREE.DoubleSide}));m.frustumCulled=false;m.renderOrder=22;
  // each instrument as a rounded bar: its longest side, as thick as the next one
  const bm=new THREE.Matrix4(),bars=new Map(),bar=g=>{if(!bars.has(g)){g.computeBoundingBox();const b=g.boundingBox,u=g.userData,k=u.s??1,c=u.c??[0,0,0],lo=b.min.clone().multiplyScalar(k).add(V3(...c)),hi=b.max.clone().multiplyScalar(k).add(V3(...c)),d=hi.clone().sub(lo),ax=['x','y','z'].sort((p,q)=>d[q]-d[p]),mid=lo.clone().add(hi).multiplyScalar(.5),r=d[ax[1]]/2,h=Math.max(0,d[ax[0]]/2-r),p=mid.clone(),q=mid.clone();p[ax[0]]-=h;q[ax[0]]+=h;bars.set(g,[p,q,r])}return bars.get(g)};
  return {root:m,un,around(orc,HR){if(un.uH.value[0]<-9)un.uH.value.set(orc.top);let i=0;const A=un.uA.value,B=un.uB.value,put=(p,q,r,M)=>{if(i>31)return;const k=M.getMaxScaleOnAxis(),v=p.clone().applyMatrix4(M);A[i].set(v.x,v.y,v.z,r*k);B[i].copy(q).applyMatrix4(M);i++};
    for(const n in orc.sets)orc.sets[n].L.forEach(it=>put(...bar(orc.sets[n].ms[0].geometry),it.m));orc.bowed.forEach((it,k)=>{if(it.k!=='violin'){orc.bows.getMatrixAt(k,bm);put(...bar(orc.bows.geometry),bm)}});HR.all.forEach(s=>{const b=s.obox,r=Math.max(b.max.x-b.min.x,b.max.z-b.min.z)/2,y=b.max.y-r,c=[(b.min.x+b.max.x)/2,(b.min.z+b.max.z)/2];put(V3(c[0],Math.min(r,y),c[1]),V3(c[0],y,c[1]),r,s.oh.matrixWorld)});for(;i<32;i++){A[i].set(0,-99,0,.01);B[i].set(0,-99,0)}}}}
// the long sheet
const LVS=`uniform vec4 uR; out vec2 vq; out vec3 vP,vN; void main(){vec3 p=vec3(uR.x+position.x*uR.z,uR.y+position.y*uR.w,0.);float e=min(1.,(1.-position.y)*uR.w);float ty=uR.w*(1.-abs(position.y));float b=smoothstep(.9,0.,ty);p.z-=b*b*.55*(position.y>0.?1.:-1.2);vN=normalize(vec3(0.,b*.8*(position.y>0.?1.:1.2),1.));vq=position.xy;vP=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`;
const LFS=common+`in vec2 vq; in vec3 vP,vN; uniform vec4 uR; uniform float uPx; out vec4 o; void main(){vec2 d=(1.-abs(vq))*uR.zw;float e=min(d.x,d.y);vec4 s=texture(uStroke,vP.xy*.23),s2=texture(uStroke,vP.yx*.71+.3);vec3 A=vec3(.955,.885,.745)*(1.+(s.b-.45)*.035+(s2.b-.45)*.03+(s.a-.5)*.02);A*=mix(.80,1.,smoothstep(0.,.10,e));
 float yt=(1.-vq.y)*uR.w,yb=(1.+vq.y)*uR.w;float l=0.;for(int i=0;i<5;i++){float yy=abs(min(yt,yb)/uPx-46.-float(i)*13.);l+=smoothstep(1.5,.5,yy);}l*=smoothstep(.10,.12,d.x);A=mix(A,vec3(.10,.17,.55),clamp(l,0.,1.)*.55);
 vec3 N=normalize(vN);float nl=dot(N,normalize(vec3(-.45+uTilt.x*.3,.5,.75)));vec3 c=A*(vec3(.40,.39,.42)+vec3(.78,.70,.60)*max(nl,0.));o=vec4(outc(c),1.);}`;
export function longSheet(){const g=new THREE.PlaneGeometry(2,2,1,160),un={uR:{value:new THREE.Vector4(0,0,1,1)},uPx:{value:.004}},m=new THREE.Mesh(g,mat(LVS,LFS,un,{side:THREE.DoubleSide}));m.frustumCulled=false;m.renderOrder=24;return {root:m,un}}
