import {crossing} from './places.js'
import * as T from 'three'
const {cos,sin,PI,abs}=Math, TAU=2*PI
export function kyiv(scene,atlas,crown){
 let seed=312, rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296), r=(a,b)=>a+(b-a)*rand(),pick=a=>a[Math.floor(rand()*a.length)]
 const material=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{atlas:{value:atlas},crown:{value:crown}},
 vertexShader:`
 attribute vec4 tint;
 varying vec3 dye;varying vec2 tile;varying float fog;varying vec3 pos;varying float kind;varying vec2 leafUV;
 void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  dye=tint.rgb;pos=position;kind=tint.a;leafUV=uv;
  tile=(vec2(mod(tint.a,4.),mod(floor(tint.a*.25),2.))+.007+.986*uv)*vec2(.25,.5);
  if(kind>8.5){
   // Each spray lives on a separate branch in space. Its painted leaf tips always face the light.
   leafUV=step(vec2(0.),vec2(uv.x,-uv.y));
   p.xy+=uv;
   p.x+=.125*uv.y*sin(position.x*37.+position.z);
  }
  float d=length(p.xyz);
  fog=1.-exp(-pow(max(0.,d-9.)*.0074,1.59));
  if(tint.a>7.5){
   fog=fog*.78+.12*smoothstep(12.,73.,d);
  }
  
  gl_Position=projectionMatrix*p;
 }`,
 fragmentShader:`
 uniform sampler2D atlas,crown;
 varying vec3 dye,pos;varying vec2 tile,leafUV;varying float fog,kind;
 float hash(vec2 p){
  vec3 v=fract(p.xyx*vec3(.1031,.1030,.0973));
  v+=dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
 }
 void main(){
  vec3 c=kind<5.5?texture2D(atlas,tile).rgb*dye:vec3(0.);
  float haze=fog;
  if(kind>8.5){
   vec4 spray=texture2D(crown,leafUV);
   if(spray.a<.42)discard;
   // Cool river light below the canopy, sun on the right, honey at the crown.
   float light=smoothstep(.22,.79,spray.g);
   float rim=smoothstep(.47,.81,leafUV.x*.38+(1.-leafUV.y)*.62);
   vec3 moss=mix(vec3(.073,.242,.303),vec3(.263,.519,.315),light);
   moss=mix(moss,vec3(.832,.721,.219),smoothstep(.41,.97,light));
   c=mix(moss,spray.rgb,.36)*dye;
   c+=vec3(.263,.176,.039)*rim*(.25+.75*light);
   c+=vec3(.042,.113,.155)*(1.-light);
  }else if(kind>7.5){
   vec2 surface=pos.xz*.19+pos.yy*vec2(.081,.21);
   vec3 moss=texture2D(crown,vec2(.21)+abs(fract(surface)-.5)*1.12).rgb;
   vec3 moss2=texture2D(crown,vec2(.21)+abs(fract(surface.yx*2.7+.23)-.5)*1.12).rgb;
   c=dye*.46+moss*.26+moss2*.171;
  }else if(kind>5.5){
   // The gilded skins reflect a long bright strip and the cooler river below it.
   float a=leafUV.x*6.283;
   float lamp=pow(max(0.,cos(a-.41+leafUV.y*.15)),54.);
   float bounce=pow(max(0.,cos(a+1.12)),14.);
   c=dye*(.81+.24*sin(a+.45))*(.84+.17*texture2D(atlas,.005+leafUV*vec2(.24,.48)).rgb);
   c+=vec3(1.,.68,.37)*lamp*.58+vec3(.45,.32,.38)*bounce*.49;
   haze*=.72;
  }else if(kind>3.5){
   vec3 ray=normalize(pos-cameraPosition);
   float path=abs(ray.x+.052);
   vec2 uv=pos.xz*vec2(1.76,10.6);
   uv.x+=hash(floor(uv.yy))*12.;
   float flare=hash(floor(uv)),fade=1.-smoothstep(.32,1.52,fwidth(uv.y));
   float spark=pow(flare,7.)*fade*(1.-smoothstep(.24,.51,abs(fract(uv.x)-.5)));
   float sunBand=exp(-path*14.);
   c=mix(c*vec3(.56,.71,.99),vec3(.99,.48,.25),.26*exp(-path*5.));
   c+=vec3(1.,.66,.27)*sunBand*(.34+spark*1.92)+vec3(.23,.18,.12)*spark;
   c*=.77+.23*smoothstep(.04,1.,abs(pos.z+96.)*.22);
   // Dissolve the distant edge of the water plane into the painted horizon, including the sun halo.
   float horizon=smoothstep(82.,143.,length(pos-cameraPosition));
   float halo=exp(-7.*distance(ray,normalize(vec3(-.052,.065,-1.))));
   c=mix(mix(c,mix(vec3(.64,.56,.73),vec3(1.,.748,.553),haze*.82),haze*.82),
         vec3(1.,.844,.666)+vec3(.21,.141,.04)*halo,horizon);
   haze=0.;
  }
  vec3 air=mix(vec3(.64,.56,.73),vec3(1.,.748,.553),haze);
  gl_FragColor=vec4(mix(c,air,haze),1.);
 }`})
 const views=[]
 let P=[],C=[],UV=[],I=[]
 function flush(){
  if(!I.length)return
  let g=new T.BufferGeometry()
  for(let [key,array,n] of [['position',P,3],['tint',C,4],['uv',UV,2]])g.setAttribute(key,new T.Float32BufferAttribute(array,n))
  g.setIndex(I)
  const m=new T.Mesh(g,material);g.computeBoundingBox();g.boundingBox.expandByScalar(2.6);m.frustumCulled=false;views.push(m);scene.add(m);P=[];C=[];UV=[];I=[]
 }
 // X east, Y elevation, z distance upriver.
 function point(p,c,l,t,u,v){
  P.push(p[0],p[1],-p[2]);UV.push(u,v)
  C.push((c>>16)/255*l,(c>>8&255)/255*(.89*l+.1),(c&255)/255*(.61*l+.404),t)
 }
 function quad(a,b,c,d,k,t=0,L=1,B=L){
  let j=P.length/3
  point(a,k,B,t,0,1);point(b,k,B,t,1,1);point(c,k,L,t,1,0);point(d,k,L,t,0,0)
  I.push(j,j+1,j+2,j,j+2,j+3)
 }
 function top(x,y,z,w,d,c,t=0,b=1){
  quad([x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2],c,t,b)
 }
 function block(x,y,z,w,h,d,c,t=0,l=1,cap=true){
  let a=x-w/2,b=x+w/2,i=z-d/2,j=z+d/2,k=y+h
  quad([a,y,i],[b,y,i],[b,k,i],[a,k,i],c,t,l*.98,l*.62)
  quad([b,y,i],[b,y,j],[b,k,j],[b,k,i],c,t,l*1.14,l*.8)
  quad([a,y,j],[a,y,i],[a,k,i],[a,k,j],c,t,l*.72,l*.51)
  quad([b,y,j],[a,y,j],[a,k,j],[b,k,j],c,t,l*.8,l*.62)
  if(cap)top(x,k,z,w,d,c,t==1?0:t,l*1.19)
 }
 function roof(x,y,z,w,h,d,c,t=2,tip=.67){
  let a=x-w/2,b=x+w/2,i=z-d/2,j=z+d/2,k=y+h,f=x-w*tip/2,g=x+w*tip/2
  quad([a,y,i],[b,y,i],[g,k,z],[f,k,z],c,t,1.25,1)
  quad([b,y,i],[b,y,j],[g,k,z],[g,k,z],c,t,1.45,1.12)
  quad([a,y,j],[a,y,i],[f,k,z],[f,k,z],c,t,.86,.61)
  quad([b,y,j],[a,y,j],[f,k,z],[g,k,z],c,t,.94,.66)
 }
 function lathe(x,y,z,profile,color,n=12,ratio=1,t=0,rough=0){
  let j=P.length/3
  for(let i=0;i<profile.length;i++){
   let [h,w,l]=profile[i]
   for(let f=0;f<=n;f++){
    let a=TAU*f/n,rr=w*(1+rough*sin(a*3+z+i))
    let intensity=l*(1+.176*sin(a+.37))
    point([x+rr*sin(a),y+h,z-rr*cos(a)*ratio],color,intensity,t,f/n,1-i/(profile.length-1))
    if(i*f){let b=j+i*(n+1)+f;I.push(b-n-2,b-n-1,b,b-n-2,b,b-1)}
   }
  }
 }
 function ball(x,y,z,w,h,c,n=8,t=0,ratio=1){
  lathe(x,y,z,[[-h,.01,.46],[-.54*h,w*.83,.68],[.14*h,w,1],[h*.76,w*.68,1.21],[h,.01,1.45]],c,n,ratio,t,t==5?.12:.033)
 }
 const cream=0xffe6bc,ivory=0xffefcf,red=0xd65336,brass=0xffb523,sea=0x348782,ink=0x345169,rose=0xff9173
 const roofs=[0xe86141,red,0xC84B34,0xe3724f,0x47818b,0x427981,0xC05549,0xeb7146,0xc3402b],walls=[cream,0xffffff,0xF5C092,0xFFDBC4,0xFFCAAA,0xF3E2CB,0xFFB36C]
 function house(x,z,w,d,h,close){
  const c=pick(walls),tile=pick(roofs),H=r(1.05,2.4)
  block(x,0,z,w,h,d,c,1,1.06,false)
  roof(x,h,z,w+.22,H,d+.22,tile,2,r(.51,.91))
  if(!close)return
  block(x,h-.31,z,w+.22,.31,d+.22,ivory,0,1,false)
  let a=x+w*.29,b=z+.59
  block(a,h+H*.5,b,.51,H*.67+.5,.6,c)
  block(a,h+H*1.17+.42,b,.64,.18,.72,ink)
  for(let i of [-.25,0,.25]){
   let xx=x+i*w
   block(xx,h+.09,z-d*.32,.75,.66,.85,0xf5c299)
   quad([xx-.22,h+.11,z-d*.32-.434],[xx+.22,h+.11,z-d*.32-.434],[xx+.22,h+.69,z-d*.32-.434],[xx-.22,h+.69,z-d*.32-.434],ink)
   roof(xx,h+.72,z-d*.32,.92,.4,1.05,tile,2,0)
  }
 }
 // Gold ribs catch the sun at every station along the curve.
 function cupola(x,y,z,w,h,gold=false){
  const profile=[[0,.64],[.041,.78],[.086,.874],[.14,.957],[.215,1],[.28,.998],[.35,.965],[.43,.884],[.55,.721],[.66,.536],[.80,.291],[.89,.144],[.944,.074],[1,.048]]
  lathe(x,y,z,profile.map(([v,u])=>[h*v,w*u,.91+v*.49]),gold?0xee8d14:0x0b726f,48,1,6)
  lathe(x,y,z,[[-.093,w*.77,.71],[-.031,w*.79,1.31],[.018,w*.76,1.15]],brass,36,1,6)
  for(let i=0;i<12;i++){
   let a=i*TAU/12
   for(let j=1;j<profile.length;j++){
    let p=(n,b)=>[x+(profile[n][1]*w+.015)*sin(a+b),y+profile[n][0]*h,z-(profile[n][1]*w+.015)*cos(a+b)]
    quad(p(j-1,-.032),p(j-1,.032),p(j,.032),p(j,-.032),0xffcf61,0,1.3)
   }
  }
  ball(x,y+h,z,w*.136,w*.156,brass,22,6)
  const k=w*.062
  block(x,y+h,z,k,w*.89,k,brass)
  block(x,y+h+w*.53,z,.478*w,k,k,brass)
 }
 function drum(x,y,z,w,h,c,n=8){
  lathe(x,y,z,[[0,w*1.1,.68],[.093*h,w*1.11,1.2],[.13*h,w,.77],[.89*h,w,.96],[.91*h,w*1.12,1.18],[h,w*1.11,1.33]],c,n*4)
  for(let i=0;i<n;i++){
   const a=i*TAU/n
   function p(t,v,r=1.044){return [x+w*r*sin(t),y+h*v,z-w*r*cos(t)]}
   // A shadowed archivolt with a warm sill, inner bevel and two attached columns.
   let span=.137
   function edge(k,f=1,r=1.044){
    return p(a+span*cos(k)*f,.734+sin(k)*f*.132*w/h,r)
   }
   for(let j=0;j<8;j++){
    const q=j*PI/8,e=(j+1)*PI/8
    quad(edge(q),edge(e),p(a,.734),p(a,.734),0x1e2b47)
    quad(edge(q),edge(e),edge(e,1.22,1.072),edge(q,1.22,1.072),0xffe6be,0,1.26,.66)
   }
   quad(p(a-span,.17),p(a+span,.17),p(a+span,.735),p(a-span,.735),0x2e4155,0,.57,1.21)
   if(c===0x9de6d9){
    for(let s of [-1,1]){
     let b=a+s*.044
     quad(p(b-.006,.176,1.055),p(b+.006,.176,1.055),p(b+.006,.791,1.055),p(b-.006,.791,1.055),0x6a7280)
    }
    for(let f of [.37,.57,.73])quad(p(a-span,f,1.065),p(a+span,f,1.065),p(a+span,f+.009,1.065),p(a-span,f+.009,1.065),0x6a7280)
   }
   quad(p(a-span,.16,1.078),p(a+span,.16,1.078),p(a+span,.19),p(a-span,.19),cream)
   for(let sign of [-1,1]){
    let [xx,yy,zz]=p(a+sign*.214,.103,1.031)
    quad(p(a+sign*span,.18),p(a+sign*span,.734),p(a+sign*span*1.22,.734,1.072),p(a+sign*span*1.22,.18,1.072),sign<0?0xc17d4d:0x7d7790)
    lathe(xx,yy,zz,[[0,w*.098,.74],[.056*h,w*.101,1.16],[.072*h,w*.069,.77],[.7*h,w*.061,1],[.739*h,w*.095,1.16]],0xffefd6,8)
    lathe(xx,y+h*.837,zz,[[0,w*.079,.81],[.037*h,w*.105,1.37],[.069*h,w*.106,1.1]],brass,8,1,6)
   }
  }
 }
 function andrew(x,y,z){
  const mint=0x9de6d9
  function oculus(X,Y,Z,r,sign){
   const q=(a,radius,depth)=>[X+sin(a)*radius*r,Y+cos(a)*radius*r,Z+sign*depth*r]
   for(let i=0;i<32;i++){
    let a=i*TAU/32,b=(i+1)*TAU/32,l=1.1+.36*sin(a+.84)
    quad(q(a,.72,0),q(b,.72,0),[X,Y,Z],[X,Y,Z],0x153654,0,.79,1.08)
    quad(q(a,.72,0),q(b,.72,0),q(b,.8,.24),q(a,.8,.24),0xaa6426,0,l*.72,l)
    quad(q(a,.8,.24),q(b,.8,.24),q(b,1.07,.08),q(a,1.07,.08),brass,0,l*.94,l*1.27)
   }
   for(let j of [-.32,0,.32])block(X+r*j,Y-r*.63,Z+sign*r*.03,r*.061,r*1.26,r*.065,0x936a3c)
   block(X-r*.01,Y,Z+sign*r*.04,r*1.37,r*.054,r*.071,0x936a3c)
  }
  block(x,y-2.8,z,8.35,2.88,8.35,mint,1)
  block(x,y,z,8.7,.34,8.7,ivory)
  block(x,y+.34,z,6.53,4.36,5.46,mint)
  block(x,y+.34,z,4.3,4.36,7.63,mint)
  for(let j of [-1,1]){
   for(let i of [-1,1]){
    let X=x+3*i,Z=z+j*2.56
    for(let k of [-1,1]){
     block(X+k*.255,y+.34,Z,.32,4.22,.44,ivory)
     block(X+k*.255,y+4.19,Z,.39,.33,.53,brass)
    }
    block(X,y+4.51,Z,1.26,.43,1.26,ivory)
    drum(X,y+4.94,Z,.52,2.54,ivory,6)
    lathe(X,y+7.48,Z,[[0,.61,.8],[.44,.36,.83],[.67,.48,1.24]],sea,24,1,6)
    cupola(X,y+8.15,Z,.6,1.34)
   }
   for(let k=-2;k<=2;k++){
    let X=x+k*.84,Z=z+3.839*j
    block(X,y+.38,Z,.205,4.29,.21,ivory)
    if(k<2){
     block(X+.415,y+.61,Z,.367,2.52,.11,ink)
     oculus(X+.415,y+3.68,Z+j*.105,.25,j)
    }
   }
   block(x,y+4.55,z+3.73*j,4.75,.28,.59,ivory)
   roof(x,y+4.83,z+3.73*j,4.88,1.12,1,sea,0,.03)
   oculus(x,y+5.12,z+4.251*j,.37,j)
   block(x,y+4.756,z+3.761*j,4.87,.057,1.13,brass)
  }
  block(x,y+4.4,z,6.78,.41,5.87,ivory)
  roof(x,y+4.81,z,6.78,1.09,5.85,sea,0,.36)
  drum(x,y+5.27,z,2.01,2.66,mint,10)
  lathe(x,y+7.93,z,[[0,2.26,.69],[.28,2.224,.81],[.56,2.14,.86],[.85,2.01,.92],[1.12,1.85,.94],[1.37,1.65,.98],[1.54,1.43,1.02],[1.68,1.18,1.05],[1.81,1.01,1.08],[1.96,.89,1.12],[2.12,.84,1.2]],0x116663,64,1,6)
  cupola(x,y+10.05,z,1.17,2.12)
  for(let i=0;i<14;i++)block(x,y-2.71,z-7.03+i*.217,2.39,i*.21+.21,.227,cream)
 }
 function lavra(x,y,z){
  let base=y
  for(let [w,h,c] of [[3.14,4.15,0xe19a55],[2.7,4.18,cream],[2.1,3.8,ivory],[1.67,3.26,ivory]]){
   drum(x,base,z,w,h,c)
   lathe(x,base+h,z,[[0,w*1.14,.86],[.32,w*1.18,1.3],[.54,w*.96,.91]],ivory,8)
   base+=h+.54
  }
  lathe(x,base,z,[[0,1.89,.8],[.36,1.806,.93],[.71,1.593,1.1],[.94,1.34,1.17],[1.11,1.04,1.12],[1.23,.71,1.05],[1.35,.565,.99],[1.51,.49,1.08],[1.71,.478,1.12]],brass,48,1,6)
  cupola(x,base+1.71,z,.69,1.22,true)
 }
 // Construct each crown from a shaded core, radiating boughs and an upward-facing spray.
 // A second random stream keeps the city plan independent of the planting density.
 let planting=34352
 const leafRand=()=>((planting=Math.imul(planting,1664525)+1013904223>>>0)/4294967296)
 function tree(x,z,h,y=0,c=pick([0xd4e8fb,0xffe491,0x9dc9ed,0xececde,0xc0ebe5]),bloom=false){
  if(Math.hypot(x-43.14,z-140.25)<13.4||Math.hypot(x-22,z-116)<13)return
  if(Math.hypot(x+11.2,z-39)<7.69&&y>5&&c!==0xf6efcf)return
  // Pull the outermost boughs back from the right-bank approach.
  if(z>58&&z<81&&x<0&&x>-8)x=-8+(x+8)*.29
  if(z>58&&z<80&&x<-9&&x>-20)h*=.61
  const distant=c===0xbddad5||c===0xbcdcd7
  const poplar=leafRand()<.103&&!bloom,phase=leafRand()*TAU
  if(poplar)h*=1.24
  let w=h*(poplar?.175:.437),mid=y+.54*h
  if(!distant&&(h>2.42||bloom))block(x,y-.22,z,.047*h,h*.83,.043*h,0x694540)
  canopy(x,mid,z,h,w,c,phase,distant,bloom)
 }
 function canopy(x,mid,z,h,w,c,phase,distant=false,bloom=false){
  function branch(X,Y,Z,b,r,light){
   let j=P.length/3,center=[X,Y,Z]
   point(center,c,light*.65,9,-r,-b);point(center,c,light*.65,9,r,-b)
   point(center,c,light,9,r,b);point(center,c,light,9,-r,b)
   I.push(j,j+1,j+2,j,j+2,j+3)
  }
  branch(x,mid,z,h*.569,w*1.21,.924)
  for(let k=0;k<(distant?3:6);k++){
   let a=k*2.39+phase,f=leafRand(),X=x+w*.58*sin(a),Z=z+w*.58*cos(a),Y=mid+h*(f*.46-.177)
   let r=w*(.62+.26*f)
   branch(X,Y,Z,h*(.204+.157*leafRand()),r,.826+.161*sin(a)+.34*f)
   if(bloom&&k%2===0)ball(X,Y+.21*h,Z,h*.056,h*.091,0xffe9bd,5)
  }
 }
 function bank(x,z,w,d,h,c){
  lathe(x,-.3,z,[[0,w,.57],[.58,w*.96,.85],[.93,w*.9,.91],[h*.48,w*.83,.72],[h*.85,w*.63,.89],[h,w*.42,.96],[h,.001,1.03]],c,36,d/w,8,.042)
 }
 for(let z=0;z<352;z+=11){
  for(let x=-162;x<186;x+=22)top(x,-.2,z,22.03,11.02,0x73c2ce,4,1.13)
 }
 flush()
 // The distant islands break up the horizon between the right bank and the bend.
 for(let k=0;k<12;k++){
  const x=-68+12*k,z=261+sin(k*7.1)*12
  bank(x,z,24,16,5.4+sin(k)*1.76,0x356566)
  for(let j=0;j<20;j++)tree(x+leafRand()*19,z+4*leafRand(),3.4+leafRand()*3.2,3.8,0xbddad5)
  for(let j=0;j<26;j++)tree(x+leafRand()*18,z-13+leafRand()*10,2.4+leafRand()*3.2,.35+leafRand()*2.2,0xbddad5)
 }
 flush()
 // Looking north. The wooded right bank is west of the channel.
 for(let i=0;i<13;i++){
  let x=r(-71,-44),z=r(9,235)
  const w=r(9,25),d=r(12,31),h=r(2,7)
  bank(x,z,w,d,h,pick([0x6f9375,0xb6b27a,0x688682]))
  for(let k=0;k<29;k++)tree(x+w*(leafRand()-.5),z+d*(leafRand()-.5),2+leafRand()*4,h-.82,0xbcdcd7)
  for(let k=0;k<20;k++)tree(x+w*(leafRand()-.5),z-d*(.5+.32*leafRand()),2.3+leafRand()*4,h*.58,0xbcdcd7)
 }
 flush()
 planting=34352
 function hill(x,z,w,d,h,n){
  bank(x,z,w,d,h,0x2d594f)
  for(let j=0;j<n*2.31;j++){
   let a=j*2.399963+r(-.06,.06),v=r(.32,.954)
   let land=v<.42?h:v<.63?h*(1.3-.714*v):v<.83?h*(.85-1.85*(v-.63)):Math.max(.22,h*.48*(.96-v)/.13)
   tree(x+sin(a)*w*v,z+d*cos(a)*v,r(1.72,4.04),Math.max(-.18,land-.94))
  }
  flush()
 }
 // Pechersk plateau, ravines and the grand stair at the foot of the museum.
 hill(-22,38,19,25,9.2,105);hill(-21.7,68,20.1,24,11.8,132)
 hill(-29,90,20,21,6,36);hill(-23,124,17,29,7,53)
 for(let j=0;j<14;j++)block(-11.1,4.8,29+j*.382,3.96,1.31+.247*j,.407,0xe2d1af)
 lathe(-11.2,3.4,39,[[0,8.63,.69],[5.3,7.16,1.03],[6.36,6.6,1.18],[6.36,.1,1.04]],0x497e47,36,1,8)
 for(let k=0;k<84;k++){
  const a=k*2.4,d=7.32+leafRand()*1.28
  if(Math.abs(sin(a)*d)<2.13&&cos(a)<0)continue
  tree(-11.2+sin(a)*d,39+cos(a)*d,1.31+1.66*leafRand(),8.56-(d-7.32)*3.11,0xf6efcf)
 }
 flush()
 lavra(-25.8,11.4,66)
 for(let i=0;i<7;i++){
  const a=i*TAU/6,x=-15.3+(i===6?0:cos(a)*2.63),z=69+(i===6?0:sin(a)*2.34)
  block(x,10.55,z,2.54,4.15,2.45,ivory,1)
  roof(x,14.7,z,2.63,.81,2.56,0x238b6c,0,.25)
  drum(x,15.2,z,.86,i===6?3.5:1.75,ivory,6)
  cupola(x,i===6?18.7:16.95,z,i===6?1.32:.98,i===6?2.16:1.55,true)
 }
 for(let j=0;j<6;j++){
  const x=-13.2-.75*j,z=60.5+3.01*j,y=8.77+.22*j
  block(x,5,z,3.26,y-5,3.12,0x679365)
  block(x,y,z,3.26,3.53,3.12,ivory,1)
  roof(x,y+3.53,z,3.55,1.08,3.27,0x368f71,0)
 }
 flush()
 for(let args of [[15,19,10,19,3,28],[22,62,15,28,2.8,41],[43,82,24,23,3.7,35],[59,117,27,33,6.8,40],[45,152,24,25,10,54],[28,217,27,31,9,47],[-23,181,23,36,9,66],[-17,211,12,23,3,32]])hill(...args)
 andrew(-9.8,8.65,186);flush()
 bridge(96,{block,ball,quad,ink,brass});flush()
 for(let j=0;j<4;j++)for(let k=0;k<7;k++){
  let x=-6.1-j*5.2-k*.53,z=151+3.64*k
  let before=P.length
  house(x,z,4.57,3.35,r(2.4,4.2),false)
  for(let a=before+1;a<P.length;a+=3)P[a]+=k*.46
  block(x,k*.46-3,z,5.32,3.1,4.1,0x62805c)
  tree(x+2,z-1,r(2,3.5),k*.49,0xdfefca,j===0)
 }
 flush()
 // The upper town along the career legs: roofs between the crowns and one small gilded church.
 hill(37,247,33,13,10.4,24)
 for(const [x,z,w,d,h,y] of [[9.4,239,4.6,3.6,3.2,8.2],[15.2,241.5,4.9,3.7,3.9,9.2],[21,239.4,4.4,3.6,3,9.8],[26.8,242.6,5,3.8,4.2,10.2],[31.2,238.2,4.4,3.6,3.1,9.7],[43.6,239.4,4.8,3.7,3.6,9.8],[49,242.4,4.6,3.6,3.9,10],[55,239.6,4.7,3.6,3.2,9.4],[60.8,242,4.8,3.7,4,8.6],[66.6,240,4.5,3.5,3.6,7.6],[24.2,247.4,4.7,3.5,4.4,10.6],[46,248,4.7,3.5,4.2,10.4],[52.4,248.6,4.7,3.5,4,10]]){
  const before=P.length
  house(x,z,w,d,h,true)
  for(let a=before+1;a<P.length;a+=3)P[a]+=y
  block(x,y-7,z,w,7,d,0x62805c)
  tree(x+w*.62,z-d*.7,2.3+1.1*leafRand(),y-.6,0xdfefca)
  tree(x-w*.6,z-d*.62,1.9+1.2*leafRand(),y-.6,0xffe491)
 }
 flush()
 {
  const x=37.4,y=10.2,z=242
  block(x,y-5,z,5.2,8.4,4.6,ivory,1);roof(x,y+3.4,z,5.5,1.1,4.9,0x238b6c,0,.3)
  for(const [a,b,r,h] of [[0,0,1.18,2.7],[-1.72,-.4,.66,1.5],[1.72,-.4,.66,1.5]]){drum(x+a,y+3.9,z+b,r,h,ivory,6);cupola(x+a,y+3.9+h,z+b,r*1.12,r*1.9,true)}
  flush()
 }
 // Break up the masonry below the upper town without reseeding the garden.
 const gardenSeed=planting
 for(let x=6;x<71;x+=2.35){
  const y=6.9-.0024*(x-37)**2
  canopy(x,y+leafRand(),233+leafRand()*2,6.6,3.2,0xdfefca,leafRand()*TAU,true)
  canopy(x+1.1,y-3,231+leafRand()*2,6.3,3.5,0xbcdcd7,leafRand()*TAU,true)
 }
 planting=gardenSeed
 flush()
 // Carry the footbridge from the outer piers all the way to both banks.
 for(const [a,b] of [[-7,-.125],[20.125,39]]){
  const x=(a+b)/2,w=b-a
  block(x,1.77,170,w,.268,.764,0x617581)
  block(x,2.038,170,w,.066,.817,0xc0ad94)
  for(const s of [-1,1]){
   const z=170+s*.362
   for(const y of [2.137,2.377])block(x,y,z,w,.041,.035,0xe83e24)
   for(let j=a+.05;j<b;j+=.18)block(j,2.104,z,.027,.273,.035,0xe83e24)
  }
  for(let j=a+1.6;j<b;j+=3.8)block(j,-.2,170,.26,1.97,.78,0x768c98)
 }
 flush()
 const approaches=views.at(-1)
 // Culling against the actual district bounds avoids sending the entire skyline on a phone.
 // Local garden coordinates are converted here once so the canopy, lighting and
 // culling stay identical on both banks and the hillside above the Sudoku square.
 function gardenTree(x,y,z,h,w,tint){
  canopy(43.14+x,10.06+y,140.25-z,h,w,tint,leafRand()*TAU)
 }
 const view=new T.Frustum(),matrix=new T.Matrix4()
 function visibleDistricts(camera,progress){
  camera.updateWorldMatrix(true,false)
  view.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  for(let m of views)m.visible=view.intersectsBox(m.geometry.boundingBox)
  approaches.visible&&=crossing(progress)
  return view
 }
 return {views,visibleDistricts,gardenTree,finishGarden:flush}
}

// The JointLens scene uses these same portals, hangers, railings and lights.
export function bridge(z,{block,ball,quad,ink,brass}){
  const silver=0x94aaba,bordeaux=0x9c3546
  // Steel girder, crimson pedestrian rails and paired portal towers.
  block(0,2.77,z,55,.38,1.14,0x617581)
  block(0,3.15,z,55,.094,1.22,0xc0ad94)
  for(let s of [-1,1]){
   const X=s*10.56
   for(let v of [-1,1]){
    block(X,0,z+v*.5,.92,2.82,.51,0x819194)
    block(X,3.23,z+v*.61,.206,4.72,.181,silver)
    block(X,7.88,z+v*.61,.32,.172,.252,ink)
   }
   for(let h of [2.4,5.91,7.78])block(X,h,z,.198,.162,1.38,silver)
   for(let k=0;k<8;k++)block(X,7.54,z-.57+k*.16,.04,.32,.04,ink)
   block(X,0,z,1.27,.53,1.89,ink)
   for(let x of [19.9,24.5])block(s*x,0,z,.47,2.8,1.25,0x768c98)
   const Z=z+s*.54
   for(let y of [3.29,3.63])block(0,y,Z,55,.058,.052,bordeaux)
   for(let j=-150;j<=150;j++)quad([j*.18,3.3,Z],[j*.18+.03,3.3,Z],[j*.18+.03,3.63,Z],[j*.18,3.63,Z],bordeaux)
   function cable(x){return abs(x)<10.56?3.81+4.16*(x/10.56)**2:7.97-4.77*(abs(x)-10.56)/9.6}
   for(let j=-21;j<21;j++){
    let x=j*.96,b=x+.96,h=cable(x)
    quad([x,h-.093,Z],[b,cable(b)-.093,Z],[b,cable(b)+.03,Z],[x,h+.03,Z],silver,0,1.3,.52)
    if(j!==-21){
     for(let q of [-.04,.04])quad([x+q,3.12,Z],[x+.026+q,3.12,Z],[x+.026+q,h,Z],[x+q,h,Z],ink)
     for(let y=3.63;y<h;y+=.41)quad([x-.04,y,Z],[x+.06,y,Z],[x+.06,y+.042,Z],[x-.04,y+.042,Z],ink)
    }
    if(j%4===0){
     block(x,3.22,Z,.051,.99,.05,bordeaux)
     for(let k of [-.116,.116])ball(x+k,4.19,Z,.084,.085,brass,5)
    }
   }
  }
 }
