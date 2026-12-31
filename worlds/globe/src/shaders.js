// The painted sky, the still water it stands on, and the window light: shared by the glass, the foot and the small worlds
const ENV=`
uniform sampler2D uSky,uRel;uniform vec3 uP[5];uniform vec3 uShift;uniform vec3 uSkyK;uniform vec3 uWin;uniform vec3 uLight;
vec3 paint(vec2 uv,float lod,float v){vec3 t=textureLod(uSky,uv,max(lod,uSkyK.z)).rgb;vec3 s=mix(uP[0],uP[1],clamp((v-.10)/.74+(t.r-.5)*.55,0.,1.));vec3 c=t.r<.5?mix(uP[2],uP[3],t.r*2.):mix(uP[3],uP[4],t.r*2.-1.);float re=lod<1.5?textureLod(uRel,uv*vec2(5.33,2.67),max(lod,uSkyK.z+.4)).r:.5;return mix(s,c,t.g*smoothstep(.0,.07,v))*(1.+(re-.5)*.20);}
vec3 sky(vec3 d,float lod){float el=asin(clamp(abs(d.y),0.,1.)),az=atan(d.x,-d.z);float v=.985-el/uSkyK.y;return paint(vec2(az/uSkyK.x+.5+uShift.z,max(v,.012))+uShift.xy,lod,v);}
float window(vec3 d){vec3 X=normalize(cross(vec3(0,1,0),uWin)),Y=cross(uWin,X);float a=dot(d,uWin);if(a<=.05)return 0.;vec2 u=vec2(dot(d,X),dot(d,Y))/a;vec2 e=smoothstep(vec2(.06),vec2(-.05),abs(u)-vec2(.34,.48));vec2 m=.25+.75*smoothstep(vec2(.004),vec2(.050),abs(u-vec2(0.,.12)));return e.x*e.y*m.x*m.y*(.62+.55*u.y-.35*u.x);}
`;
const TABLE=`
uniform sampler2D uCau;uniform vec4 uGlobe;uniform float uTY,uSh;uniform vec2 uSoft;/* how soft the shadow on the water is, how clear the window on the glass */
vec3 floorC(vec3 o,vec3 d,float lod){vec3 up=vec3(d.x,-d.y,d.z);float g=-d.y;vec3 r=sky(up,max(lod,2.2+g*2.4));float t=(uTY-o.y)/min(d.y,-1e-4);vec3 p=o+d*t;float lift=uGlobe.y;vec2 q=p.xz-uGlobe.xz-vec2(.72,.16)*lift*1.2;q=mat2(.955,-.296,.296,.955)*q;vec2 uv=q/8.+.5;float far=smoothstep(26.,5.,t);float L=textureLod(uCau,uv,min(lod*.6+lift*4.5+uSoft.x*3.6,6.)).r;L=L*L*4./.80;
 float k=uSh*far*mix(1.,.45,min(lift,1.))*(1.-.42*uSoft.x);vec3 c=mix(r,uP[0]*1.02,.34*smoothstep(.05,.6,g));vec3 sh=c*mix(vec3(.50,.56,.74),vec3(1.),.10);c=mix(c,mix(sh,c,clamp(L,0.,1.)),k);c+=uLight*max(L-1.02,0.)*.34*k;return c;}
vec3 scene(vec3 o,vec3 d,float lod){vec3 s=sky(d,lod);if(d.y>=0.)return s;return mix(floorC(o,d,lod),s,smoothstep(-.055,-.002,d.y));}
`;
const OUT=`
uniform vec3 uPage;uniform float uVeil,uFit;uniform vec2 uRes;uniform vec4 uCalm;uniform vec3 uMist;out vec4 o;
void put(vec3 c){vec2 g=gl_FragCoord.xy/uRes;float y=(g.y-.5)*uFit+.5;g.x=(g.x-.5)*uRes.x/uRes.y*uFit;
 // mist on the side where the text stands
 float ms=clamp(1.-uCalm.x*smoothstep(.48,.74,y),0.,1.)*(1.-uCalm.y*smoothstep(.54,.33,y))*(1.-uCalm.z*smoothstep(.14,-.28,g.x))*(1.-uCalm.w*smoothstep(-.14,.28,g.x));c=mix(uMist,c,ms);c=mix(c,uPage,uVeil);float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);o=vec4(c+(n-.5)/180.,1);}
`;
export const QUAD=`out vec2 vN;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);vN=p;gl_Position=vec4(p,1.,1.);}`;
const RAY=`in vec2 vN;uniform mat4 uInv,uVP;uniform vec3 uEye;vec3 ray(){vec4 f=uInv*vec4(vN,1.,1.);return normalize(f.xyz/f.w-uEye);}`;
// everything the lens sees: sky, still water, the globe with what the glass does to it
export const GLASS=RAY+ENV+TABLE+OUT+`
uniform sampler2D uWorld;uniform vec3 uFwd,uW0,uW1,uBub;uniform float uK,uGl,uTint,uGlow;
void main(){vec3 rd=ray(),C=vec3(uGlobe.x,uGlobe.y+uGlobe.w,uGlobe.z),oc=uEye-C;float b=dot(oc,rd),c=dot(oc,oc)-1.,h=b*b-c;bool ins=c<0.;
 if(h<=0.||(!ins&&-b-sqrt(h)<0.)){put(scene(uEye,rd,0.));return;}
 vec3 p,r,n;float F=0.,cs=1.,ior=mix(1.0005,1.37,uK);
 if(ins){p=oc;r=rd;n=rd;}else{p=oc+rd*(-b-sqrt(h));n=normalize(p);cs=clamp(-dot(rd,n),0.,1.);F=(.035+.965*pow(1.-cs,5.))*uGl;r=refract(rd,n,1./ior);}
 float pr=dot(p,r);float s=-pr+sqrt(max(0.,pr*pr-dot(p,p)+1.));vec3 q=normalize(p+r*s);
 vec3 e=refract(r,-q,ior);if(dot(e,e)<.5)e=reflect(r,-q);
 float g=dot(r,uFwd);float m=mix(s,clamp(-dot(p,uFwd)/max(g,.05),0.,s),uK);vec4 v=uVP*vec4(C+p+r*m,1.);vec2 uv=v.xy/v.w*.5+.5;
 float ed=1.-cs,rim=ed*ed;vec4 cc=uVP*vec4(C,1.);vec2 dv=(uv-(cc.xy/cc.w*.5+.5))*rim*rim*.034*uK;float lod=rim*1.5*uK;
 // look only as often as it shows: the colour split at the rim, the sky where the little world leaves a gap
 vec4 W=textureLod(uWorld,uv,lod),Wr=W,Wb=W;if(dot(dv,dv)>1e-8){Wr=textureLod(uWorld,uv+dv,lod);Wb=textureLod(uWorld,uv-dv,lod);}
 vec3 bg=vec3(0.);if(min(W.a,min(Wr.a,Wb.a))<.998){bg=scene(C+q,e,1.2);bg=mix(bg,mix(uW0,uW1,smoothstep(-.45,.75,q.y)),uTint*smoothstep(0.,1.1,s));}
 vec3 col=vec3(bg.r*(1.-Wr.a)+Wr.r,bg.g*(1.-W.a)+W.g,bg.b*(1.-Wb.a)+Wb.b);
 if(!ins){
  // light gathers on the far side of the lens, and the wall of the glass is thick
  float gl=pow(max(dot(n,normalize(vec3(-uWin.x*.9,-.38,uWin.z*.5+.35))),0.),5.);col+=uLight*gl*(.10+.42*ed)*uGlow*uGl;
  float wall=smoothstep(.52,.30,cs)*uGl;col=mix(col,col*vec3(.80,.90,.95)+vec3(.02,.035,.04),wall*.75);
  vec3 rr=reflect(rd,n);vec3 R=scene(C+n,rr,1.6);col=mix(col,R*1.08,clamp(F*1.25,0.,1.));
  float wi=window(rr);col=mix(col,uLight*1.02,clamp(wi*(.62+2.*F),0.,1.)*uGl*uSoft.y);
  vec3 r2=reflect(r,-q);vec3 q2=q-2.*dot(q,r2)*r2;vec3 e2=refract(r2,-q2,ior);col+=uLight*window(e2)*.13*uGl;
  // the maker's air bubble
  vec3 bo=n-uBub*.93;float bd=length(bo-dot(bo,uBub)*uBub*.0)/.052;if(bd<1.){float br=smoothstep(.55,.98,bd);vec2 hl=vec2(dot(bo,normalize(cross(vec3(0,1,0),n)))/.052,bo.y/.052);col=mix(col,mix(col*1.10+.05,uP[4],.35),.55);col=mix(col,col*.62,br*(1.-smoothstep(.98,1.,bd))*.8);col+=uLight*smoothstep(.30,.10,length(hl-vec2(-.35,.35)))*.8;}
  col+=uP[4]*smoothstep(.20,.02,cs)*.16*uGl;
 }
 put(col);}`;
export const MESHV=`in vec3 aP;in vec3 aN;in vec2 aU;in vec4 aX;uniform mat4 uVP,uM,uPart[14];uniform vec2 uPS,uSl,uTk;uniform float uTime,uSea;out vec3 vP,vN3,vL;out vec2 vU;out float vG,vE,vK;
void main(){int k=int(aX.x+.5);vec3 a=aP*uPS.x,b=aN;
 vec4 l=uPart[k]*vec4(a,1.);vec3 n=mat3(uPart[k])*b;
 // shaken: the water leans and takes the floes along; the fields jump one by one and land where they were
 if(aX.w>.5){if(uSea>.5){float g=smoothstep(-.47,-.395,l.y);l.y+=g*dot(l.xz,uSl);n.xz-=uSl*g;}
  else if(uTk.x>0.){float c=aX.w-1.,i=mod(c,9.),j=floor(c/9.);vec2 m=(vec2(i,j)-4.)*.1335+(floor(vec2(i,j)/3.)-1.)*.02,r=fract(sin(vec2(c*12.99,c*78.23)+1.)*43758.5);float T=.34+.18*r.x,x=(uTk.y-.20*r.y)/T,z=(x-1.)/.42;float h=x>0.&&x<1.?4.*x*(1.-x):z>0.&&z<1.?.5*z*(1.-z):0.;l.y+=h*uTk.x*(.6+.4*r.x)+h*dot(l.xz-m,r-.5)*1.1;n.xz-=h*(r-.5)*1.1;}}
 if(uSea>.5&&k>0){float a=atan(l.z,l.x)*3.;l.y+=.006*sin(uTime*1.3+a+float(k));}vL=l.xyz;vec4 w=uM*l;vP=w.xyz;vN3=mat3(uM)*n;vU=aU*uPS.y;vG=aX.y/31.;vE=aX.z/255.;vK=aX.x;gl_Position=uVP*w;}`;
export const MESHF=`in vec3 vP,vN3,vL;in vec2 vU;in float vG,vE,vK;uniform sampler2D uMap,uMap2;uniform vec4 uCar,uWat,uMark,uBl[2];uniform vec2 uBlY;uniform vec2 uCarD,uLamp;uniform float uEve,uGain,uHazeD,uHaze0,uSea,uTime;uniform vec3 uEye,uHaze;uniform vec4 uCell;out vec4 o;`+ENV+`
void main(){float even=1.-smoothstep(.25,.95,length(fwidth(vN3)));
 vec3 c=texture(uMap,vU).rgb;if(uEve>.001)c=mix(c,texture(uMap2,vU).rgb,uEve);c*=uGain;vec3 n=normalize(vN3),V=vP-uEye;float t=length(V);V/=t;
 // the lorry's shadow: tight under the frame, a longer soft one away from the sun
 if(uCar.w>.001&&vK<.5){vec3 q=vL-uCar.xyz;if(dot(q,q)<.06&&abs(q.y)<.05){vec2 a=vec2(dot(q.xz,uCarD),dot(q.xz,vec2(-uCarD.y,uCarD.x))),b=a-vec2(dot(vec2(.026,-.012),uCarD),dot(vec2(.026,-.012),vec2(-uCarD.y,uCarD.x)));vec2 e=abs(a)-vec2(.047,.0115),g=abs(b)-vec2(.040,.006);float u=length(max(e,0.))+min(max(e.x,e.y),0.),v=length(max(g,0.))+min(max(g.x,g.y),0.);float k=max(.78*smoothstep(.011,-.010,u),.50*smoothstep(.026,-.012,v))*uCar.w*smoothstep(.05,.02,abs(q.y));c*=mix(vec3(1.),vec3(.40,.34,.50),k);}}
 // soft square shadows of things that hang or are carried
 if(uBl[0].z+uBl[1].z>.001&&vK<.5&&n.y>.4){float k=0.;for(int i=0;i<2;i++){vec4 b=uBl[i];vec2 q=vL.xz-b.xy;if(b.z<.001||dot(q,q)>.12)continue;float s=sin(uBlY[i]),w=cos(uBlY[i]);q=abs(vec2(q.x*w-q.y*s,q.x*s+q.y*w))-vec2(.125,.088);float e=length(max(q,0.))+min(max(q.x,q.y),0.);k=max(k,b.z*smoothstep(b.w+.035,-b.w,e-.02));}c*=mix(vec3(1.),vec3(.50,.55,.78),k);}
 float gl=vG;
 // under the ice: the deeper, the more it takes the colour of the lake; a bright edge around every layer
 if(uWat.w>-5.){float d=max(0.,uWat.w-vL.y);float r=pow(1.-max(-dot(V,n),0.),2.4);if(vK>.5)c+=vec3(.62,.60,.50)*r*(c.r<.60?.18:.32);if(vK>.5)c*=vec3(1.04,.985,.965);c=mix(c,uWat.rgb,(1.-exp(-d*1.25))*(vK>.5?.09:.50));/* the knee stays ivory, only the lake behind it is deep */if(vK<.5)c=mix(c,uWat.rgb,smoothstep(.36,.55,length(vL.xz))*smoothstep(.07,.20,d));
  // the spot where the line of light stopped: a small orange mark in the cartilage gap
  if(vK>.5&&uMark.w>.001){float q=length(vL.xz-uMark.xz),a=fwidth(q)*.8+.0008;if(abs(vL.y-uMark.y)<.14){c=mix(c,vec3(.98,.47,.13),smoothstep(.0215+a,.0215-a,q)*uMark.w);c=mix(c,vec3(1.,.97,.90),smoothstep(.0040+a,.0040-a,abs(q-.0255))*uMark.w);}}}
 if(uCell.w>.001){vec2 q=abs(vL.xz-uCell.xy);vec2 bx=abs(vL.xz-floor(uCell.xy/.4205+.5)*.4205);float on=max(max(step(q.x,.0668),step(q.y,.0668)),step(max(bx.x,bx.y),.203));on*=step(max(abs(vL.x),abs(vL.z)),.625);c=mix(c,mix(c*vec3(.60,.62,.74),c*1.10,on),uCell.w);}
 if(uSea>.5&&vG>.9&&vG<.98){n=normalize(n+.10*vec3(sin(vL.x*46.+uTime*1.1)+sin(vL.z*31.-uTime*.8),0.,cos(vL.z*52.+uTime*.9+vL.x*21.)));}
 if(gl>.13){ // matt things show no reflection: no need to look it up
 vec3 r=reflect(V,n);float f=pow(1.-max(-dot(V,n),0.),4.);float w=window(r)*even;f*=even;if(uWat.w>-5.&&vL.y<uWat.w)w=0.;/* no window shines on what lies under the ice */vec3 s=sky(r,4.); // an edge thinner than a pixel must not sparkle
 if(vG>.98){float l=dot(s,vec3(.33));c=c*(.62+.62*l)+uP[4]*w*.85*(1.-uEve*.6)+c*f*.6;}else{c+=(s*f*.55+uLight*w*.75*(1.-uEve*.5))*gl*gl;}}
 if(vE>.02){float hd=step(.8,vE),tl=step(.42,vE)*(1.-hd);c+=c*(hd*uLamp.x*.7+tl*uLamp.y);}
 c=mix(c,uHaze,1.-exp(-max(0.,t-uHaze0)*uHazeD));o=vec4(min(c,1.),1.);}`;
export const FOOTF=`in vec3 vP,vN3,vL;in vec2 vU;in float vG;uniform sampler2D uMap;uniform vec3 uEye,uEna;uniform mat4 uM;`+ENV+TABLE+OUT+`
void main(){vec3 V=vP-uEye;float t=length(V);V/=t;vec3 C=vec3(uGlobe.x,uGlobe.y+uGlobe.w,uGlobe.z),oc=uEye-C;float b=dot(oc,V),h=b*b-dot(oc,oc)+1.;if(h>0.&&-b-sqrt(h)>0.&&-b-sqrt(h)<t-.002)discard;
 vec3 n=normalize(vN3);if(dot(n,V)>0.)n=-n;float a=texture(uMap,vU).r;vec3 r=reflect(V,n);float fr=pow(1.-max(-dot(V,n),0.),5.);vec3 e=scene(vP,r,vG>.9?4.6:3.4);float w=window(r);vec3 c;
 if(vG>.9){float l=dot(e,vec3(.3,.5,.2));c=mix(vec3(.30,.15,.05),vec3(1.,.80,.46),smoothstep(.25,.95,l*mix(.6,1.08,a)));c=mix(c,vec3(1.,.95,.80),smoothstep(.80,1.05,l*a)*.7);c=mix(c,e,.22+.5*fr);c+=uLight*w*.8;}
 else if(vG<.1){c=uEna*.5;}
 else{float d=clamp(a*1.18,0.,1.2);c=uEna*(.30+.62*d)+uEna*max(dot(n,uWin),0.)*.34;c=mix(c,e,.10+.75*fr);c+=uLight*w*.62;}
 // light through the ball falls on the foot
 put(c);}`;
// flakes: whirl, fall along gravity, lie down. Each world has its own weather.
export const FLAKEV=`in vec2 aQ;in vec4 aS;uniform mat4 uVP;uniform vec3 uC,uGr,uEye,uUpG,uX,uY;uniform float uTime,uRun,uStir,uSpin,uAmb,uSize,uFocus,uAper,uFl,uBack;uniform vec4 uKind,uRoof[4];uniform vec3 uPush;out vec2 vQ;out vec4 vA;out vec2 vT;flat out int vK;
void main(){vec4 s=aS;vec3 up=-uGr;vec3 X=normalize(cross(up,vec3(.12,.05,1.))),Z=cross(X,up);float rad=.89*sqrt(s.x);float ang=s.y*6.2832+uTime*.10+uSpin*(1.975-1.117*rad);float hh=sqrt(.80-rad*rad*.98);float y=(s.z*2.-1.)*hh;bool am=fract(s.w*7.31)<uAmb;float al=1.,f;
 if(am){float k=fract(s.z-uTime*(.022+.030*s.x));y=(k*2.-1.)*hh;al=smoothstep(0.,.10,k)*smoothstep(1.,.88,k);ang+=.25*sin(uTime*.4+s.w*30.);}
 y+=.05*uStir*sin(uTime*2.1+s.w*41.);vec3 P=X*cos(ang)*rad+Z*sin(ang)*rad+up*y;
 float bs=dot(P,uGr);float ts=-bs+sqrt(max(0.,bs*bs-dot(P,P)+.82));float den=dot(uGr,uUpG),hp=dot(P,uUpG)-uFl;float tp=(den<-.05&&hp>0.)?hp/-den:9.;float d=min(ts,tp);
 f=am?1.:smoothstep(s.w*.55,s.w*.55+.45,uStir);P+=uPush*f*(.55+.9*s.x);P*=min(1.,.90/max(length(P),.01));if(am&&tp<9.&&tp<.0)al=0.;vec3 W=mix(P+uGr*d,P,f);if(!am)al*=mix(tp<9.?0.:1.,1.,smoothstep(0.,.12,f));if(am&&hp<.02)al*=0.;if(uFl>0.&&hp<.02)al=0.;/* a floor above the middle is ice: no flake below it */
 // it goes on snowing, but not in front of what is to be read
 if(uBack>.5){float free;if(uBack<1.5)free=smoothstep(-.12,-.30,dot(P,normalize(vec3(uEye.x,0.,uEye.z))));
  else{/* the board, seen from above: where would the flake stand on it? */vec3 v=W-uEye;vec2 h=abs(uEye.xz+v.xz*((-.37-uEye.y)/min(v.y,-.01)));free=smoothstep(.67,.73,max(h.x,h.y));}
  al*=mix(free,1.,uBack>1.5?smoothstep(.90,1.,uStir):smoothstep(.25,.70,uStir));/* a digit in front of the board is in the way at once */}
 // some of it lay on the roofs
 float ro=fract(s.w*53.7)/.15;if(!am&&ro<1.){vec4 R=uRoof[int(ro*4.)];if(R.w>0.){W=mix(R.xyz+(X*cos(s.y*40.)+Z*sin(s.y*40.))*R.w*s.x,P,f);al=smoothstep(0.,.10,f);}}

 W+=uC;vec3 v=W-uEye;float dist=length(v);al*=smoothstep(.10,.30,dist);int K=int((s.w<uKind.z?uKind.y:uKind.x)+.5);float sz=uSize*(.55+.9*fract(s.w*13.7));if(K==1)sz*=1.9;if(K==2)sz*=2.5;if(K==3)sz*=2.0;if(K==4)sz*=1.7;
 float coc=min(abs(dist-uFocus)/dist*uAper,.10);float R=sz+coc;vA=vec4(al*clamp(sz*sz/(R*R)*1.6,.10,1.),coc/R,s.w,fract(s.w*91.7));float tm=(uTime*.35+uRun)*(.8+1.4*s.x)+s.y*30.;float ca=cos(tm*.7+s.z*20.),sa=sin(tm*.7+s.z*20.);if(K==2){ca=cos(sin(tm)*.6);sa=sin(sin(tm)*.6);}vec2 q=aQ;vT=vec2(cos(tm*1.3),sin(tm*1.3));vQ=q;vK=K;if(K==0)q=q;else q=mat2(ca,sa,-sa,ca)*(q*vec2(1.,mix(1.,max(.22,abs(vT.x)),K==2?.25:1.)));gl_Position=uVP*vec4(W+(uX*q.x+uY*q.y)*R,1.);if(al<.004)gl_Position=vec4(2.,2.,2.,1.);}`;
export const FLAKEF=`in vec2 vQ;in vec4 vA;in vec2 vT;flat in int vK;uniform sampler2D uNum;uniform vec3 uSnow,uShade;uniform float uEve;out vec4 o;
void main(){float r=length(vQ),so=max(mix(.10,.9,vA.y),min(.9,fwidth(r)*1.4)),sq=smoothstep(1.,.86,max(abs(vQ.x),abs(vQ.y)));float a=smoothstep(1.,1.-so,r);vec3 c=mix(uShade,uSnow,clamp(.62+.5*vQ.y+.2*vA.w,0.,1.));
 if(vK==1){float aa=max(.03,fwidth(r)),li=dot(vQ/max(r,.01),vec2(-.55,.83)),e=smoothstep(.72+aa,.72,r)*smoothstep(.62-aa,.66,r),f=smoothstep(.84-aa,.84,r);c=mix(vec3(.93,.56,.10),vec3(1.,.86,.38),clamp(.5+.6*vT.y+.35*vQ.y,0.,1.));
#define BD(q) min(min(length((q-vec2(-.02,.04))*vec2(1.,.74))-.29,length(q-vec2(.18,.28))-.17),length((q-vec2(-.24,-.31))*vec2(1.,1.14))-.12)
  float b0=BD(vQ),b1=BD((vQ+vec2(-.035,.045)));float bar=smoothstep(aa,-aa,b0);c*=1.-e*(.17+.17*li)+f*.13*li+bar*(.08+.12*vQ.y)-(max(smoothstep(aa*1.5,-aa*1.5,b1),bar)-bar)*.20;c+=pow(max(vT.y,0.),12.)*.5;}
 else if(vK==2){float i=floor(vA.w*9.);vec2 u=vec2((i+clamp(vQ.x*.5+.5,.02,.98))/9.,.5-vQ.y*.5);float g=texture(uNum,u,vA.y*2.5).r;a=g*smoothstep(1.,.9,max(abs(vQ.x),abs(vQ.y)));c=vA.z<.45?vec3(1.):vA.z<.75?vec3(.16,.32,.80):vec3(1.,.72,.12);}
 else if(vK==3){vec2 q=vQ*vec2(1.35,1.);float d=length(q-vec2(0.,-.12))-.80+.28*max(q.y,0.)+.16*smoothstep(.16,0.,abs(q.x))*step(0.,q.y);a=smoothstep(so*.5+.03,-so*.5,d)*sq;c=mix(vec3(1.,.55,.68),vec3(1.,.88,.91),clamp(.5+.5*vQ.y+.25*vT.y,0.,1.));}
 else if(vK==4){vec2 q=vQ*vec2(2.1,1.);float d=length(q)-.92+.35*abs(q.y);a=smoothstep(so*.5+.04,-so*.5,d)*sq;c*=1.-.16*smoothstep(.05,.0,abs(q.x))*(1.-vA.y);c=mix(vec3(.93,.36,.18),vec3(1.,.76,.26),clamp(vA.w+.35*vT.y,0.,1.));}
 a*=vA.x;o=vec4(c*a,a);}`;
// the whirl itself: a bank of flakes too fine to draw one by one
export const CLOUDF=RAY+`uniform vec3 uC,uSnow,uShade,uFwd,uX,uY,uWin;uniform float uCloud,uTime,uSpin;out vec4 o;
float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return .52*ns(p)+.27*ns(p*2.1+7.)+.14*ns(p*4.3+3.)+.07*ns(p*8.9);}
void main(){vec3 rd=ray(),oc=uEye-uC;float t=max(.35,-dot(oc,uFwd)/max(dot(rd,uFwd),.05));vec3 P=oc+rd*t;vec2 p=vec2(dot(P,uX),dot(P,uY));float r=length(p);float a=uSpin*.55+uTime*.35+1.9*(1.-min(r,1.));vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*p;float w=fb(q*2.2+3.);float d=fb(q*3.1+w*1.6+vec2(uTime*.12,0.));float k=smoothstep(1.02-uCloud*1.28,1.38-uCloud*1.28,d+.20*(1.-r)*0.+.12);float l=fb(q*3.1+w*1.6+vec2(uTime*.12,0.)+vec2(-.10,.14));vec3 c=mix(uShade,uSnow,clamp(.62+(d-l)*3.4+.30*dot(p,normalize(vec2(-.6,.8))),0.,1.));o=vec4(c*k,k);}`;
export const BEAMV=`in vec2 aQ;uniform mat4 uVP;uniform vec3 uA,uDir,uEye,uL;out vec2 vQ;void main(){vec3 s=normalize(cross(uDir,uA-uEye));vec3 p=uA+uDir*aQ.x*uL.x+s*aQ.y*(uL.y+uL.z*aQ.x);vQ=aQ;gl_Position=uVP*vec4(p,1.);}`;
export const BEAMF=`in vec2 vQ;uniform float uAmt;out vec4 o;void main(){float a=pow(max(0.,1.-abs(vQ.y)),1.6)*(1.-vQ.x)*(1.-vQ.x)*uAmt;o=vec4(vec3(1.,.86,.55)*a,a*.35);}`;

// clear ice: almost nothing in the middle, frost and drifted snow towards the bank, a broad sheen, bubbles just below
export const ICEV=`uniform mat4 uVP,uM;uniform vec2 uIce;out vec3 vP;out vec2 vQ;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;vQ=q*uIce.y;vec4 w=uM*vec4(vQ.x,uIce.x,vQ.y,1.);vP=w.xyz;gl_Position=uVP*w;}`;
export const ICEF=`in vec3 vP;in vec2 vQ;uniform vec3 uEye,uHaze;uniform mat4 uM;uniform vec2 uIce;uniform vec4 uScan;uniform float uTime;out vec4 o;`+ENV+`
float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
void main(){float r=length(vQ)/uIce.y;if(r>1.)discard;vec3 V=normalize(vP-uEye);vec3 n=mat3(uM)*vec3(0.,1.,0.);float g=textureLod(uRel,vQ*1.7+.3,2.5).r-.5,g2=textureLod(uRel,vQ*.62+.1,3.5).r-.5;
 float cs=max(-dot(V,n),0.),f=.03+.97*pow(1.-cs,5.);vec3 s=sky(reflect(V,n),4.);float a=f*.8;vec3 c=s*a;
 // sheen: two broad soft bands, wider than any crack
 float d=dot(vQ,normalize(vec2(.62,.78)))+g2*.05;float sh=.17*smoothstep(.085,.0,abs(d+.33))+.10*smoothstep(.03,.0,abs(d+.185));
 float fr=smoothstep(.80,1.02,r+g*.22+g2*.18);fr=fr*fr*.85+.10*smoothstep(.55,1.,r)+.16*smoothstep(.16,.42,g2+g*.4)*smoothstep(.45,.85,r);
 float k=clamp(sh+fr,0.,.96);vec3 w=mix(vec3(.80,.955,.97),vec3(1.),fr);c=mix(c,w,k);a=mix(a,1.,k);
 // the line of light of the scan: thin, straight, softer towards its ends
 if(uScan.y>.001){float q=abs(vQ.y-uScan.x),w=fwidth(vQ.y),e=smoothstep(uScan.z,uScan.z*.72,abs(vQ.x))*uScan.y,l=e*max(smoothstep(.0028+w,.0028-w*.4,q),.26*exp(-q*q*1800.));c=mix(c,vec3(1.,.97,.90),l);a=mix(a,1.,l);}
 // bubbles
 vec3 L=transpose(mat3(uM))*V;for(int i=0;i<2;i++){float dp=i==0?.055:.120,z=i==0?7.:5.;vec2 q=(vQ+L.xz/max(-L.y,.2)*dp)*z+float(i)*9.7,b=floor(q);float h=h1(b);if(h<.93)continue;float R=.05+.10*fract(h*17.);vec2 e=q-b-.5-(vec2(fract(h*91.),fract(h*57.))-.5)*(.9-2.*R);float t=length(e)/R;if(t>1.)continue;float m=smoothstep(.62,.85,length(vQ)/uIce.y);float ring=smoothstep(.60,.90,t)*smoothstep(1.,.92,t),hi=smoothstep(.34,.12,length(e/R-vec2(-.34,-.36)));float q2=clamp(ring*.60+hi*.95+.10,0.,1.)*m;c=mix(c,vec3(.93,1.,1.),q2);a=mix(a,1.,q2);}
 o=vec4(c,a);}`;
// a puff of powder: soft balls close together in front of the thing they hide, then they drift apart and thin out; the last third are single flakes flying off
export const PUFFV=`in vec2 aQ;in vec4 aS;uniform mat4 uVP;uniform vec3 uA,uX,uY,uZ;uniform vec2 uG;out vec2 vQ,vP;out vec3 vA;
void main(){float i=float(gl_InstanceID),g=uG.x,f=uG.y;bool fl=i>89.5;float n=fl?sqrt(aS.x):sqrt((89.5-i)/90.),a=fl?aS.y*6.2832:i*2.39996+aS.x*.7;vec2 p=vec2(cos(a),sin(a))*n;
 float al,R;if(fl){p*=vec2(.25,.30)*mix(.4,1.,g)+vec2(.24,.20)*(1.-(1.-f)*(1.-f))*(.4+aS.w);R=.0065*(.6+.9*aS.z);al=smoothstep(.3,.8,g)*(1.-smoothstep(.35+.3*aS.w,.7+.3*aS.w,f));p.y-=.16*f*f;}
 else{R=.105*(.75+.55*aS.y)*mix(.55,1.,g)*(1.+.25*f);p*=vec2(.160,.205)*(mix(.70,1.,g)+f*(.5+.9*aS.z));p.y+=.03*f-.09*f*f;/* they come and go one by one, so it opens in gaps and never turns to glass */float s=.02+aS.w*.62,b=fract(aS.w*7.7)*.62;al=smoothstep(b,b+.30,g)*(1.-smoothstep(s,s+.24,f));}
 vQ=aQ;vP=p/vec2(.25,.30);vA=vec3(al,fl?1.:0.,aS.x*40.);gl_Position=uVP*vec4(uA+uZ*(.24+.05*aS.z)+(uX*(p.x+aQ.x*R)+uY*(p.y+aQ.y*R)),1.);if(al<.004)gl_Position=vec4(2.,2.,2.,1.);}`;
export const PUFFF=`in vec2 vQ,vP;in vec3 vA;uniform vec3 uSnow,uShade;out vec4 o;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float r=length(vQ),a;vec3 c=uSnow;if(vA.y>.5)a=smoothstep(1.,.45,r);else{float w=ns(vQ*2.6+vA.z)*.65+ns(vQ*6.+vA.z)*.35;r+=(w-.5)*.55;a=smoothstep(.98,.42,r)*.92;c=mix(uShade,uSnow,clamp(.66+.30*dot(vQ,vec2(-.45,.9))+.26*dot(vP,vec2(-.45,.9))+(w-.5)*.35,0.,1.));}a*=vA.x;o=vec4(c*a,a);}`;
export const FLAREV=`in vec2 aQ;uniform mat4 uVP;uniform vec3 uA,uX,uY;uniform float uS;out vec2 vQ;void main(){vQ=aQ;gl_Position=uVP*vec4(uA+(uX*aQ.x+uY*aQ.y)*uS,1.);gl_Position.z-=.0006*gl_Position.w;}`;
export const FLAREF=`in vec2 vQ;uniform float uAmt;out vec4 o;void main(){float r=length(vQ),a=max(0.,exp(-r*r*4.5)-.012)*uAmt;o=vec4(vec3(1.,.87,.56)*a,a*.30);}`;
export const UNPACKF=`in vec2 vN;uniform sampler2D uA;out vec4 o;void main(){vec2 u=vec2(vN.x*.5+.5,vN.y*.5+.5);o=vec4(textureLod(uA,vec2(u.x,u.y*.5),0.).r,textureLod(uA,vec2(u.x,u.y*.5+.5),0.).r,0.,1.);}`;
