import * as T from 'three'
const {sin,cos,PI,abs,pow,exp,max,min}=Math,tau=PI*2
const V=(...xyz)=>new T.Vector3(...xyz)
export function sculptures(scene,atlas){
 // Coordinates in metres above the museum. Both casts share the same profiles.
 const monument=new T.Group()
 monument.position.set(-11.2,16.9,-39);monument.scale.setScalar(.18);monument.rotation.y=.18;scene.add(monument)
 function cast(near){
  const n=(a,b)=>near?a:b,positions=[],dyes=[],indices=[]
  const material=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{atlas:{value:atlas},amount:{value:0},detail:{value:+near}},
  vertexShader:`
  attribute vec3 pigment;
  varying vec3 colour,point,normalV,eye;
  void main(){
   vec4 p=modelViewMatrix*vec4(position,1.);
   normalV=normalMatrix*normal;
   point=position;eye=-p.xyz;colour=pigment;
   gl_Position=projectionMatrix*p;
  }`,
  fragmentShader:`
  uniform sampler2D atlas;uniform float amount,detail;
  varying vec3 colour,point,normalV,eye;
  // Filter the panel welds before they become narrower than a pixel.
  float weld(vec2 cell,float size){
   vec2 px=max(fwidth(cell),vec2(.0001));
   vec2 line=1.-smoothstep(vec2(0.),px*.68+size,abs(fract(cell+.5)-.5));
   line*=1.-smoothstep(.085,.45,px);
   return max(line.x,line.y);
  }
  void main(){
   vec3 N=normalize(normalV),V=normalize(eye);
   N=faceforward(N,-V,N);
   vec3 R=reflect(-V,N);
   float stone=1.-step(-.06,point.y);
   float hair=1.-smoothstep(.38,.57,colour.b);
   float rim=pow(1.-clamp(dot(N,V),0.,1.),2.5);
   vec3 key=normalize(vec3(.86,.64,.34));
   float sun=dot(N,key);
   vec3 c=colour*mix(vec3(.38,.44,.67),vec3(1.34,1.14,.90),smoothstep(-.47,.84,sun));
   float sheen=pow(max(0.,dot(R,normalize(vec3(-.72,.44,.85)))),8.);
   vec3 sky=mix(vec3(.075,.12,.23),vec3(.62,.79,.96),smoothstep(-.35,.43,R.y));
   sky+=vec3(.9,.53,.23)*pow(max(0.,dot(R,normalize(vec3(.73,.24,.68)))),14.);
   sky+=vec3(.56,.60,.66)*sheen;
   float light=(1.-stone)*(1.-hair);
   c=mix(c,sky,.28*light);
   c+=vec3(1.,.61,.21)*(rim*.42*max(0.,N.x+.3)+pow(max(0.,dot(R,key)),26.)*.64)*light;
   c+=vec3(.13,.21,.32)*rim*max(0.,-N.x);
   vec2 cell=vec2(point.x+point.z*.34,point.y)/vec2(.94,1.21);
   if(stone>.5){
    cell=vec2(atan(point.x,point.z)*10.1859,point.y*.63);
    cell.x+=.5*mod(floor(cell.y),2.);
   }
   float seam=weld(cell,mix(.009,.028,stone));
   float variation=fract(52.982*fract(dot(floor(cell),vec2(.06711,.005837))));
   vec2 grain=fract((point.xy+point.z*vec2(.17,-.07))*vec2(.15,.43));
   vec3 wash=texture2D(atlas,grain*vec2(.24,.48)+.006).rgb;
   c*=.81+.22*wash;
   c*=1.+(variation-.5)*(.045+.032*stone)-seam*(.083+.117*stone);
   c*=1.-.26*exp(-abs(point.y)*1.5);
   // Occlusion beneath the hanging over-tunic, jaw and swept locks.
   c*=1.-.25*exp(-abs(point.y-30.69)*1.44)*smoothstep(2.,3.7,point.z);
   c*=1.-.28*exp(-abs(point.y-39.98)*2.5)*(1.-smoothstep(1.2,2.1,abs(point.x)));
   c*=1.-.14*exp(-abs(point.y-43.94)*4.)*(1.-smoothstep(1.2,2.2,abs(point.x)));
   float fog=1.-exp(-pow(max(0.,length(eye)-16.)*.007,1.46));
   float mask=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
   if((detail>.5)!=(mask<amount))discard;
   gl_FragColor=vec4(mix(c,vec3(1.,.73,.54),fog),1.);
  }`})
  function pigment(c){dyes.push((c>>16)/255,(c>>8&255)/255,(c&255)/255)}
  // Regular wrapped nets share their seam vertices. Only panel edges have a hard normal.
  function net(c,cols,rows,point,wrap=true){
   const base=positions.length/3,m=cols+(wrap?0:1)
   for(let j=0;j<=rows;j++)for(let i=0;i<m;i++){
    const u=i/cols,v=j/rows
    positions.push(...point(u,v,j));pigment(typeof c==='function'?c(u,v):c)
    if(j&&i<cols){
     let a=base+(j-1)*m+i,b=base+(j-1)*m+(i+1)%m
     indices.push(a,b,a+m,a+m,b,b+m)
    }
   }
  }
  function loft(c,profile,cols,warp){
   net(c,cols,profile.length-1,(u,v,i)=>{
    const a=u*tau,[y,w,d,z=0,x=0]=profile[i]
    return warp?warp(a,y,w,d,z,x,v):[x+sin(a)*w,y,z+cos(a)*d]
   })
  }
  function oval(c,x,y,z,w,h,d,az=0,steps=n(18,9)){
   net(c,steps,Math.ceil(steps*.56),(u,v)=>{
    let b=(v-.5)*PI,X=w*sin(u*tau)*cos(b),Y=h*sin(b)
    return [x+X*cos(az)-Y*sin(az),y+X*sin(az)+Y*cos(az),z+d*cos(u*tau)*cos(b)]
   })
  }
  function rail(c,pts,r,steps=n(12,5),sides=n(9,5),depth=1){
   const arc=new T.CatmullRomCurve3(pts.map(p=>V(...p))),centres=arc.getPoints(steps)
   let Y=V(0,0,1)
   const frames=centres.map((p,i)=>{
    const t=arc.getTangent(i/steps),X=V().crossVectors(Y,t).normalize()
    Y=V().crossVectors(t,X).normalize()
    const f=i/steps*(r.length-1),k=Math.floor(f)
    return [X,Y,typeof r==='number'?r:T.MathUtils.lerp(r[k],r[min(r.length-1,k+1)],f-k)]
   })
   net(c,sides,steps,(u,v,j)=>{
    const [X,Y,w]=frames[j]
    return centres[j].clone().addScaledVector(X,w*cos(tau*u)).addScaledVector(Y,w*depth*sin(tau*u)).toArray()
   })
  }
  function relief(c,path,z,depth,bevel=.045){
   let g=new T.ExtrudeGeometry(new T.Shape(path.map(p=>new T.Vector2(...p))),{depth,bevelThickness:bevel,bevelSize:bevel,bevelSegments:n(2,1)})
   const pts=g.attributes.position
   for(let i=0;i<pts.count;i++){
    indices.push(positions.length/3);positions.push(pts.getX(i),pts.getY(i),pts.getZ(i)+z);pigment(c)
   }
   g.dispose()
  }
  const steel=0x9ca9bb,silver=0xafbdca,shadow=0x677a95,dark=0x253349,deep=0x394864
  // Granite courses, inset plinth and projecting circular cornices.
  const rings=[[-40,34,32],[-37,34,32],[-36.9,30,29],[-33,30,29],[-32,26,25],[-31,18,18],[-28,17,17],[-4,12,12],[-3.4,11.9,11.9],[-3,9.1,9.1],[-.28,8.52,8.52],[0,8.43,8.43],[0,.01,.01]]
  loft(0x8892a6,rings,n(84,42))
  for(let [y,r] of [[-37,34],[-33,30],[-31,19],[-4,12.12],[0,8.7]]){
   loft(0xbdb6b2,[[y-.75,r-.28,r-.28],[y-.4,r,r],[y-.11,r,r],[y,r-.18,r-.18],[y,r-1.6,r-1.6]],n(72,36))
   loft(deep,[[y-.9,r-.32,r-.32],[y-.75,r-.27,r-.27]],n(72,36))
  }
  // Cut each valley separately. A short pleat can end at the knee while the long
  // ones continue to the plinth. Angles are measured from the front centre.
  const valleys=[
   // hem angle, waist angle, width, depth, knee bend, start, end
   [-2.9,-2.81,.16,.41,.07,0,33],[-2.15,-2.35,.17,.5,.16,0,33],
   [-1.57,-1.62,.089,.37,-.08,0,33],[-1.28,-1.02,.108,.66,.07,0,33],
   [-.95,-.85,.095,.56,-.11,3,21],[-.81,-.32,.091,.78,.073,0,33],
   [-.36,-.16,.057,.58,-.021,12,33],[-.216,.066,.136,.91,.112,0,33],
   [.126,.12,.058,.61,-.089,0,15],[.395,.266,.10,.62,-.079,0,33],
   [.521,.94,.068,.73,-.016,10,33],[.913,1.05,.146,.65,-.065,0,21],
   [1.32,1.22,.058,.52,-.082,0,25],[1.65,1.56,.156,.52,.11,0,33],
   [2.28,2.1,.089,.41,-.09,0,33],[2.67,2.6,.141,.56,.07,0,33]]
  const ease=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)
  loft(steel,[[0,6.69,4.35],[1,6.7,4.33],[5,6.77,4.36],[9,6.81,4.4],[12,6.88,4.45],[14,6.92,4.47],[16,6.97,4.49],[18,6.98,4.49],[20,6.99,4.47],[22,6.95,4.37],[23,6.91,4.31],[24,6.87,4.26],[25,6.80,4.21],[26,6.68,4.15],[27,6.53,4.07],[28,6.34,3.98],[29,6.12,3.8],[30,5.88,3.75],[31,5.63,3.6],[32.6,5.37,3.38]],n(192,72),(a,y,w,d)=>{
   const pull=pow(y/33,1.36),knee=exp(-(((y-14)/6.7)**2))
   let f=.12*cos(5*a+.11*y)+.055*cos(8*a+.034*y)
   for(let [hem,waist,width,depth,bend,start,end] of valleys){
    const t=hem+(waist-hem)*pull+bend*knee
    const dist=abs(a-t-Math.round((a-t)/tau)*tau)
    if(dist>width*4)continue
    const edge=(start?ease(start-4,start+5,y):1)*(end<33?1-ease(end-5,end+4,y):1)
    const q=dist/(width*(1.15-.32*pull))
    f+=depth*edge*(.23*exp(-q*q*.17)-1.12*exp(-q*q))
   }
   f+=.57*knee*exp(-(((sin(a)+.38)/.36)**2))
   const tension=y-23.55-abs(sin(a))*8.43-1.42*sin(a)
   f+=.41*cos(tension*1.39)*exp(-((tension/3.3)**2))*abs(sin(2*a))
   return [sin(a)*(w+f)+.115*knee,y,cos(a)*(d+f)]
  })
  // The mantle is longer behind. Roll the hem back on itself to give the folds thickness.
  for(let s of [-1,1]){
   net((u,v)=>v>.95?deep:steel,n(80,34),n(20,9),(u,v)=>{
    let a=tau*u,t=min(1,v*1.085),hem=29.2+3.4*sin(a)-10*max(0,-cos(a))-1.16*cos(3*a+.68)
    let k=.52*cos(5*a+1.85*t)+.31*cos(9*a-1.42*t)
    let y=(39.02+sin(a)*1.78)*(1-t)+hem*t+.48*max(0,(v-.92)/.08)
    let drop=sin(t*PI*.72),edge=1-.145*max(0,(v-.92)/.08)
    let x=6.31+.82*(1-t)+sin(a)*(2.71+.5*drop+k)*edge+1.44*max(0,sin(a))*(1-t)
    let z=-.19+cos(a)*(1.65+2.9*drop+k)*edge
    return [x*s,y,z]
   })
   // The wide cuff lies obliquely over the raised arm, falling in nested scallops.
   net((u,v)=>v>.95?deep:steel,n(42,22),n(16,7),(u,v)=>{
    const a=tau*u,t=min(1,v*1.08),underside=pow(.5-.5*cos(a),1.2)
    const fold=sin(14*t+1.6*underside),f=1-.11*max(0,(v-.92)/.08)
    const x=5.1+4.12*t+(1.54+.34*fold)*cos(a)*f+.39*underside
    const y=37.42+2.98*t-underside*(4.78+.61*fold)-.78*sin(t*PI)+.81*cos(a)*f
    const z=.31+(2.62+.77*sin(t*PI)+.39*fold)*sin(a)*f
    return [s*x,y,z]
   })
   rail(steel,[[s*4.86,36,0],[s*8.15,38.04,.25],[s*10.56,40.5,.55],[s*11.87,43.25,1.07],[s*12.98,46.55,1.62]],[2.65,2.27,1.66,1.65,1.04],n(20,9),n(26,12))
  }
  loft(steel,[[30.5,5.9,3.91],[31.05,6.05,4.13],[31.7,5.94,4.02],[33,5.91,3.92],[34.6,6.26,4.12],[35.3,6.5,4.28],[36.3,6.94,3.71],[37.51,7.53,3.03],[38.44,6.54,2.46],[38.62,2.39,2.13]],n(112,44),(a,y,w,d)=>{
   const strain=y-32.62-abs(sin(a))*4.32
   let f=.165*cos(a*12+.47*y)+.091*sin(a*21-.38*y)
   f+=.33*sin(strain*2.15)*exp(-((strain/2.2)**2))*abs(sin(a))
   let b=exp(-(((y-35.23)/1.17)**2+((abs(sin(a))-.44)/.28)**2))
   return [sin(a)*(w+f),y-.81*cos(a)**2*max(0,y-37)/2-.67*sin(a)**2*max(0,32-y),cos(a)*(d+f+.97*b)]
  })
  // The neckline narrows into the sash. Tension runs toward the lifted elbows.
  for(let s of [-1,1]){
   rail(silver,[[s*6.28,38.04,1.74],[s*4.86,36.99,2.94],[s*3.47,35.27,4.46],[s*2.07,33.15,3.98],[s*1.34,30.81,4.12]],[.05,.22,.33,.23,.04],n(20,8),n(10,6),.58)
  }
  for(const [x,w,lean] of [[-1.06,.255,-.42],[-.31,.41,-.09],[.44,.21,.23],[.96,.28,.46]]){
   rail(silver,[[x*.62,38.37,1.87],[x*.87,37.23,3.26],[x+lean*.68,35.6,4.37],[x+lean*.32,33.47,4.22],[x*.93,30.96+.12*cos(x*2),4.37],[x*.93,30.93+.12*cos(x*2),4.1]],[w*.32,w*.87,w*.96,w,w*1.14,w*.7],n(17,7),n(9,5),.72)
  }
  loft(steel,[[37.42,2.25,2.05],[38.31,1.85,1.88],[39.8,1.66,1.56],[41.45,1.55,1.49]],n(32,14))
  // Planar jaw, cheek ridge and recessed orbits. The lips and lids stand proud of the face.
  loft(silver,[[40.04,.47,.81,1.05],[40.17,1.08,1.49,.73],[40.59,1.56,1.72,.46],[41,1.71,1.86,.34],[41.81,1.97,1.98,.25],[42.15,2.045,2.01,.22],[42.56,2,1.94,.18],[42.91,2.02,2.02,.16],[43.86,2.04,1.97,.17],[44.58,1.72,1.79,.02],[45.14,.64,1,.04]],n(42,16),(a,y,w,d,z)=>{
   const x=w*sin(a),eye=exp(-(((abs(x)-.85)/.61)**2+((y-42.53)/.36)**2))
   return [x,y,z+cos(a)*(d-.255*eye)+.11*sin(2*a)**2]
  })
  oval(shadow,0,43.04,-.96,2.26,2.35,1.88)
  oval(steel,0,42.6,-2.61,1.77,1.53,1.19)
  loft(silver,[[41.5,.19,.19,2.22],[41.65,.43,.43,2.38],[41.86,.34,.45,2.44],[42.41,.227,.28,2.24],[42.97,.27,.25,2.19],[43.23,.32,.11,2.01]],n(18,9))
  rail(steel,[[-.76,41.01,2.073],[-.29,41.11,2.284],[0,41.06,2.29],[.29,41.11,2.284],[.76,41.01,2.073]],[.015,.145,.12,.145,.015])
  rail(silver,[[-.74,41,2.1],[0,40.86,2.26],[.74,41,2.1]],[.015,.144,.015])
  rail(deep,[[-.74,40.99,2.12],[-.24,41,2.39],[0,40.975,2.415],[.24,41,2.39],[.74,40.99,2.12]],[.02,.061,.061,.061,.02])
  for(let s of [-1,1]){
   oval(steel,s*2.03,42.13,-.11,.282,.59,.395,-s*.13)
   oval(steel,s*.338,41.69,2.365,.218,.153,.213)
   if(near)oval(deep,s*.29,41.59,2.53,.115,.052,.093)
   oval(shadow,s*.91,42.54,1.91,.73,.318,.24,.055*s)
   oval(silver,s*.91,42.48,1.97,.524,.196,.229,.035*s)
   oval(deep,s*.89,42.52,2.185,.177,.177,.056)
   if(near){
    oval(dark,s*.89,42.53,2.21,.082,.103,.059)
    oval(0xfaf1d9,s*.89+.04,42.59,2.262,.038,.038,.024,0,6)
    rail(steel,[[s*.34,42.41,2.07],[s*.91,42.28,2.13],[s*1.52,42.47,1.82]],[.028,.085,.044])
   }
   rail(deep,[[s*.31,42.47,2.1],[s*.78,42.67,2.17],[s*1.14,42.665,2.07],[s*1.58,42.5,1.73]],[.033,.079,.08,.019])
   rail(steel,[[s*.135,42.91,2.18],[s*.91,43.029,2.075],[s*1.68,42.92,1.44]],[.126,.238,.068])
   for(let i=0;i<3;i++){
    rail(i===0?steel:0x8293ab,[[s*(.035+i*.57),44.03-.17*i,2.06-.18*i],[s*(.56+.51*i),44.71-.49*i,1.76-i*.225],[s*(1.71+i*.206),44.69-.62*i,.85-.05*i],[s*2.11,44.09-.695*i,-.69],[s*1.34,43.37-.636*i,-2.14],[s*.5,42.33-.47*i,-2.95]],[.12,.51,.51,.47,.42,.23],n(20,8),n(10,6))
   }
   oval(steel,s*12.98,47.41,1.67,1.34,1.74,1.27)
  }
  // Grip, curved knuckles and the four faces of the sword.
  for(let i=0;i<4;i++)rail(silver,[[-14.16,46.24+i*.62,1.71],[-13.86,46.34+i*.62,2.83],[-12.52,46.46+i*.62,3.04],[-12.16,46.55+i*.62,2.58]],[.27,.356,.318,.18])
  rail(shadow,[[-12.7,48.53,2.24],[-11.97,47.8,2.87],[-12.04,47.29,2.59]],[.31,.375,.235])
  loft(shadow,[[44.88,.05,.05,1.92,-13],[45.06,.81,.81,1.92,-13],[45.44,.86,.86,1.92,-13],[45.74,.61,.61,1.92,-13],[49,.65,.65,1.92,-13]],12)
  loft(steel,[[48.64,2.11,1.53,1.94,-13],[49.17,2.09,1.51,1.94,-13],[49.55,1.24,.98,1.94,-13],[49.58,.01,.01,1.94,-13]],12)
  for(let s of [-1,1]){
   // A central arris catches a continuous line of light as we bank past.
   for(let side of [-1,1]){
    net(s<0?0x75859e:0xc2cbd6,1,2,(u,v,i)=>[
     -13+s*u*[1.05,.97,.002][i],[49.29,61.34,62][i],
     1.94+side*(1-u)*[.56,.42,.001][i]
    ],false)
   }
  }
  // The border and the raised tryzub are separate from the shield plate.
  let edge=[[0,53.01],[1.44,52.95],[2.98,52.67],[4.32,52.17],[4.29,46.11],[4.17,45.21],[3.93,44.31],[3.42,43.37],[2.68,42.53],[1.53,41.71],[0,40.91]]
  let panel=[...edge,...edge.slice(1,-1).reverse().map(([x,y])=>[-x,y])]
  const X=12.71
  relief(shadow,panel.map(([x,y])=>[X+x,y]),2.43,.57,.17)
  relief(silver,panel.map(([x,y])=>[X+.965*x,47+.974*(y-47)]),3.12,.134,.069)
  const tip=43.025
  for(let s of [-1,1]){
   const line=(pts,w=.16)=>rail(dark,pts.map(([x,y])=>[X+x*s,y,3.43]),w,pts.length*n(3,1),n(7,5),.69)
   line([[0,tip],[.75,43.7],[.99,44.65],[.74,45.61],[.22,46.68],[0,47.84]])
   line([[.89,44.69],[2.55,44.69]])
   line([[2.55,44.55],[2.55,49.82]])
   line([[2.55,49.62],[1.83,48.91],[1.48,48.11],[1.29,46.71],[1.81,46.48],[1.81,46.06],[1.48,45.82],[.52,45.56],[0,45.17]])
   line([[1.72,46.05],[2.53,46.05]],.138)
  }
  rail(dark,[[X,tip,3.43],[X,44.57,3.43],[X,45.19,3.43]],[.123,.164,.155])
  relief(dark,[[X,46.37],[X-.166,47.35],[X-.234,49.73],[X,50.43],[X+.234,49.73],[X+.166,47.35]],3.342,.142,.019)
  let g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setAttribute('pigment',new T.Float32BufferAttribute(dyes,3))
  g.setIndex(indices);g.computeVertexNormals()
  const mesh=new T.Mesh(g,material);monument.add(mesh)
  return mesh
 }
 const far=cast(false),near=cast(true)
 return p=>{
  let amount=T.MathUtils.smoothstep(p,.14,.212)
  far.visible=amount<1;near.visible=amount>0&&p<.78
  far.material.uniforms.amount.value=near.material.uniforms.amount.value=amount
 }
}
