// the inside of the giant cello: a wooden hall with two f shaped windows and the maker's label
import { THREE, U, V3, mat } from './engine.js'; import { common } from './shaders.js';
const W=[[0,.30],[.03,.62],[.08,.84],[.16,.98],[.24,1],[.34,.93],[.42,.76],[.48,.68],[.55,.665],[.62,.70],[.68,.76],[.78,.80],[.87,.75],[.94,.58],[.98,.38],[1,.26]],L=14,HW=3.5,H=2.7;
const wid=v=>{let i=0;while(i<W.length-2&&W[i+1][0]<v)i++;const [a,b]=[W[i],W[i+1]],t=(v-a[0])/(b[0]-a[0]),s=t*t*(3-2*t)*.5+t*.5;return HW*(a[1]+(b[1]-a[1])*s)};
export const ROOM={H,label:{x:0,y:-.0,z:1.3}};
function mask(){const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.scale(2,2);x.fillStyle='#000';x.fillRect(0,0,512,512);x.fillStyle='#fff';x.strokeStyle='#fff';x.lineCap='round';
  for(const s of[-1,1]){x.save();x.translate(256+s*128,262);x.scale(s,1);x.rotate(-.13);// stem: a filled S that swells in the middle
    x.beginPath();x.moveTo(-34,-150);x.bezierCurveTo(-10,-196,40,-170,30,-110);x.bezierCurveTo(24,-60,-8,-20,-14,30);x.bezierCurveTo(-22,90,-8,150,30,150);x.bezierCurveTo(-20,186,-58,150,-44,84);x.bezierCurveTo(-34,30,2,-10,6,-66);x.bezierCurveTo(12,-130,2,-160,-34,-150);x.fill();
    x.beginPath();x.arc(-26,-142,21,0,7);x.arc(24,148,24,0,7);x.fill();x.lineWidth=7;x.beginPath();x.moveTo(-34,2);x.lineTo(16,-12);x.stroke();x.restore()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.NoColorSpace;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;t.flipY=false;return t}
const VS=`in float aK; in vec2 aE; out vec3 vP,vN; out float vk; out vec2 ve; void main(){vP=position;vN=normal;vk=aK;ve=aE;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const FS=common+`in vec3 vP,vN; in float vk; in vec2 ve; out vec4 o; uniform sampler2D uF,uTxt; uniform vec4 uTx; uniform vec3 uCam; uniform vec4 uLab; uniform float uAir; uniform vec3 uFilV;
float mk(vec2 p,float l){vec2 u=vec2(p.x/6.+.5,(p.y+.7)/6.+.5);return textureLod(uF,u,l+1.).r*step(.0,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);}
void main(){vec3 N=normalize(vN),V=normalize(uCam-vP);if(dot(N,V)<0.)N=-N;vec3 S=normalize(vec3(.20-uTilt.x*.42,1.,.34-uTilt.y*.2));vec3 sunC=vec3(3.0,2.30,1.55);
 float K=floor(vk+.5);vec3 A;vec2 gu;
 if(K==0.)gu=vP.zx*vec2(.055,.62);else if(K==1.)gu=vP.zx*vec2(.05,.9);else if(K==3.)gu=vec2(vP.y*.2,atan(vN.x,vN.z)*.3);else gu=vec2(vP.y*.06,vP.z*.55+vP.x*.4);
 vec4 g=texture(uStroke,gu),g2=texture(uStroke,gu*3.1+.4);
 A=K==0.?vec3(.52,.26,.105):K==1.?vec3(.68,.42,.20):K==3.?vec3(.74,.50,.25):vec3(.50,.27,.12);
 A*=1.+(g.b-.45)*.75+(g2.b-.45)*.45+(g.a-.5)*.22;if(K==0.)A*=1.+.13*sin(vP.x*9.+sin(vP.z*1.7)*1.6+g.a*2.);
 if(K==2.)A*=.86+.14*smoothstep(.1,.35,abs(fract(vP.z*3.+vP.x*2.)-.5));
 vec3 c;if(K==1.&&mk(vP.xz,-1.)>.5){c=pano(normalize(vec3(-V.x,abs(V.y)*.4+.12,-V.z)),3.)*2.6+vec3(.45,.35,.24);o=vec4(outc(c),1.);return;}
 float ao=mix(.38,1.,smoothstep(0.,.55,ve.x))*mix(.55,1.,smoothstep(0.,.6,ve.y));
 vec3 E=vec3(.115,.060,.034);
 for(int i=0;i<2;i++){vec3 h=vec3(i==0?-1.5:1.5,${H.toFixed(2)}+.05,-.6);h.y=${(H+.1).toFixed(2)};vec3 l=h-vP;float d2=dot(l,l);l/=sqrt(d2);E+=vec3(.62,.60,.62)*max(dot(N,l)*.85+.15,0.)*max(l.y,.04)*2.6/(d2+1.2);
  vec3 b=h-S*(${(H+.1).toFixed(2)}/S.y);b.y=.25;vec3 m=b-vP;float e2=dot(m,m);m/=sqrt(e2);E+=vec3(1.5,.62,.22)*max(dot(N,m)*.6+.4,0.)*1.5/(e2+1.6);}
 float t=(${(H+.12).toFixed(2)}-vP.y)/S.y;float sp=mk((vP+S*t).xz,clamp(t*.75,0.,4.));sp=smoothstep(.02,.92,sp+(g.b-.45)*.05);
 if(K==4.){vec2 q=(vP.xz-uLab.xy)/uLab.zw;vec2 e=1.-abs(q);A=vec3(.93,.83,.63)*(1.+(g.b-.45)*.10+(g2.b-.45)*.06);float ed=min(e.x*uLab.z,e.y*uLab.w);vec2 tu=(vP.xz-uLab.xy)/uLab.zw*.5+.5;A*=mix(.70,1.,smoothstep(0.,.07,ed));float ln=smoothstep(.006,.002,abs(ed-.055))+.6*smoothstep(.004,.001,abs(ed-.071));A=mix(A,vec3(.05,.09,.42),clamp(ln,0.,1.)*.75);A=mix(A,vec3(.012,.022,.115),texture(uTxt,tu).r*uTx.x);E=vec3(.78,.70,.60);c=A*(E+sunC*.10*sp*uTx.y);}
 else{c=A*(E*ao*1.5+sunC*sp*max(dot(N,S),0.)*step(vP.y,${(H-.05).toFixed(2)}));
 float fr=pow(1.-max(dot(N,V),0.),4.);c+=fr*.10*vec3(1.,.7,.4)*E*4.;}
 // the light in the air
 vec3 D=vP-uCam;float len=length(D);float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float a=0.;for(int i=0;i<16;i++){vec3 p=uCam+D*(float(i)+j)/16.;float q=(${(H+.12).toFixed(2)}-p.y)/S.y;a+=mk((p+S*q).xz,3.+q*.5);}a*=len/16.;
 c+=vec3(1.,.66,.34)*a*.15*uAir*(1.+.9*pow(max(dot(-V,S),0.),2.));c+=vec3(.055,.030,.018)*min(len*.12,1.);
 c*=mix(1.,.40,1.-smoothstep(56.,170.,uFilV.y-gl_FragCoord.y/uFilV.x-uFilV.z));o=vec4(outc(c),1.);}`;
export function room(){const pos=[],nr=[],k=[],e=[],ix=[];
  const patch=(nu,nv,f,K,E)=>{const o=pos.length/3;for(let i=0;i<=nv;i++)for(let j=0;j<=nu;j++){const u=j/nu,v=i/nv,p=f(u,v),d=.002,a=f(Math.min(1,u+d),v),a0=f(Math.max(0,u-d),v),b=f(u,Math.min(1,v+d)),b0=f(u,Math.max(0,v-d));const n=V3(a[0]-a0[0],a[1]-a0[1],a[2]-a0[2]).cross(V3(b[0]-b0[0],b[1]-b0[1],b[2]-b0[2])).normalize();pos.push(...p);nr.push(n.x,n.y,n.z);k.push(K);e.push(...E(u,v,p))}
    for(let i=0;i<nv;i++)for(let j=0;j<nu;j++){const a=o+i*(nu+1)+j,b=a+1,c=a+nu+1,d=c+1;ix.push(a,b,d,a,d,c)}};
  const z=v=>L*(.5-v),ed=(u,v)=>[Math.min(u,1-u)*2*wid(v),2],lf=.42;
  patch(16,72,(u,v)=>{const w=wid(v),x=(u*2-1)*w;return [x,-.16*(1-(u*2-1)**2),z(v)]},0,ed);patch(16,72,(u,v)=>{const w=wid(v),x=(u*2-1)*w;return [x,H+.12*(1-(u*2-1)**2),z(v)]},1,ed);
  for(const s of[-1,1]){patch(3,96,(u,v)=>[s*wid(v),H*u,z(v)],2,(u)=>[2,Math.min(u,1-u)*H+.05]);
    for(const y of[0,H-lf]){patch(1,96,(u,v)=>[s*(wid(v)-.16),y+lf*u,z(v)],2,()=>[2,1]);patch(1,96,(u,v)=>[s*(wid(v)-.16*u),y?y:lf,z(v)],2,()=>[2,1])}}
  for(const s of[-1,1])patch(6,3,(u,v)=>[(u*2-1)*1.5,-.25+(H+.5)*v,s*(L/2-.75+.25*(u*2-1)**2)],2,(u,v)=>[2,Math.min(v,1-v)*H]);
  patch(20,2,(u,v)=>[.95+.15*Math.cos(u*6.2832),H*v+.05,-1.6+.15*Math.sin(u*6.2832)],3,(u,v)=>[2,Math.min(v,1-v)*H+.1]);
  const bb=(y,t)=>(u,v)=>{const q=(v*2-1),h=.34*(1-q*q*.85);const a=[[-.10,0],[-.10,-h],[.10,-h],[.10,0]][Math.round(u*3)];return [-1.0+a[0]+q*.25,H+.10+a[1],-1+q*4.6]};patch(3,24,bb(),3,()=>[2,1]);
  // four blocks where the waist begins
  for(const s of[-1,1])for(const v of[.40,.69])patch(8,2,(u,q)=>[s*(wid(v)-.02-.42*Math.sin(u*Math.PI)),H*q,z(v)+(u*2-1)*.55],2,(u,q)=>[2,Math.min(q,1-q)*H+.1]);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nr,3));g.setAttribute('aK',new THREE.Float32BufferAttribute(k,1));g.setAttribute('aE',new THREE.Float32BufferAttribute(e,2));g.setIndex(ix);
  const un={uF:{value:mask()},uCam:{value:V3()},uLab:{value:new THREE.Vector4(0,2,1,1)},uAir:{value:1},uTxt:{value:null},uTx:{value:new THREE.Vector4(1,1,0,0)},uFilV:U.uFilV},m=new THREE.Mesh(g,mat(VS,FS,un,{side:THREE.DoubleSide}));m.frustumCulled=false;
  const lg=new THREE.PlaneGeometry(2,2,1,1).rotateX(-Math.PI/2);lg.setAttribute('aK',new THREE.Float32BufferAttribute([4,4,4,4],1));lg.setAttribute('aE',new THREE.Float32BufferAttribute([2,2,2,2,2,2,2,2],2));
  const lab=new THREE.Mesh(lg,mat(VS.replace('vP=position;','vP=(modelMatrix*vec4(position,1.)).xyz;'),FS,un,{side:THREE.DoubleSide}));lab.frustumCulled=false;const root=new THREE.Group();root.add(m,lab);
  // the page's own words, printed on the label where the page has them, so that it can be read from the far end of the room
  function print(el){const R=el.getBoundingClientRect(),k=Math.min(2,2048/Math.max(R.width,R.height)),c=document.createElement('canvas');c.width=Math.round(R.width*k);c.height=Math.round(R.height*k);const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);x.scale(k,k);x.fillStyle='#fff';x.textBaseline='alphabetic';
    const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),r=document.createRange();for(let n;n=w.nextNode();){if(!n.data.trim())continue;const s=getComputedStyle(n.parentElement);x.font=`${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;if('letterSpacing' in x)x.letterSpacing=s.letterSpacing==='normal'?'0px':s.letterSpacing;const m=x.measureText('x');
      for(const q of n.data.matchAll(/\S+/g)){r.setStart(n,q.index);r.setEnd(n,q.index+q[0].length);const b=r.getBoundingClientRect(),up=m.fontBoundingBoxAscent,dn=m.fontBoundingBoxDescent;x.fillText(q[0],b.left-R.left,b.top-R.top+(b.height-up-dn)/2+up)}}
    const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.NoColorSpace;t.flipY=false;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=8;un.uTxt.value?.dispose();un.uTxt.value=t}
  return {root,un,print,place(x,z,w,h){lab.scale.set(w/2,1,h/2);lab.position.set(x,.02,z+h/2);lab.updateMatrixWorld();un.uLab.value.set(x,z+h/2,w/2,h/2)}}}
