import * as T from 'three'
import {extra} from './sidings.js'
import { workshops } from './workshops.js'

const {sin,cos,abs,min,max,PI,hypot}=Math
const TAU=2*PI
const clip=t=>Math.max(0,Math.min(1,t))
const mix=(a,b,t)=>a+(b-a)*t
const ramp=(a,b,x)=>{const u=clip((x-a)/(b-a));return u*u*(3-2*u)}
const swatches=[[1792,234,1,1],[4,2,504,1020],[516,2,504,1020],[1028,4,504,504],[1028,516,504,504],[2,1026,508,508],[514,1026,508,508],[1026,1026,508,508],[1538,1026,508,508]]

// One material for distant spurs, cut masonry, fir boughs, ballast and lit
// façades. Batch by section so a single frustum test skips a whole village.
export function valley(data,atlas,range){
  let seed=38171
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const pick=a=>a[Math.floor(rand()*a.length)]
  const root=new T.Group()
  atlas.colorSpace=T.SRGBColorSpace
  atlas.anisotropy=2
  const mat=new T.MeshBasicMaterial({map:atlas,vertexColors:true,side:T.DoubleSide,alphaTest:.39})
  const cache=new Map()
  function tint(hex,light=1){
    if(typeof hex!=='number')return hex
    if(!cache.has(hex))cache.set(hex,new T.Color(hex))
    const {r,g,b}=cache.get(hex)
    return [r*light,g*(.88*light+.088),b*(.62*light+.29)]
  }
  let pos=[],rgb=[],uv=[],ix=[]
  function flush(name,at=[0,0,0]){
    if(!ix.length)return
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setIndex(ix);g.computeBoundingSphere()
    const o=new T.Mesh(g,mat);o.name=name;o.position.set(...at);root.add(o)
    pos=[];rgb=[];uv=[];ix=[]
    return o
  }
  function face(p,c,tex=0,light=1,span=[0,0,1,1]){
    const [x,y,w,h]=swatches[tex],n=pos.length/3
    const solid=typeof c==='number'||typeof c[0]==='number'
    const flat=solid?tint(c,light):null
    for(let i=0;i<p.length;i++){
      const a=p[i],color=flat||c[i]
      pos.push(a[0],a[1],a[2]);rgb.push(color[0],color[1],color[2])
      uv.push((x+w*span[i===1||i===2?2:0])/2048,1-(y+h*span[i<2?3:1])/1536)
    }
    ix.push(n,n+1,n+2);if(p.length===4)ix.push(n,n+2,n+3)
  }
  const front=(x,y,z,w,h,c,tex=0)=>face([[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]],c,tex)
  function beam(x,y,z,w,h,d,c,tex=0,angle=0){
    const a=cos(angle),b=sin(angle)
    function p(i,j,k){return [x+i*w*.5*a-j*h*.5*b,y+j*h*.5*a+i*w*.5*b,z+k*d*.5]}
    // A cut edge catches the amber key even on narrow painted joinery.
    // Keep sleepers and the thin iron rail in their own section.
    if(d>.063 && w>.046 && h>.046 && !(w===.151&&h===.093)){
      const radius=min(.028,w*.149,h*.149,d*.28),u=1-2*radius/w,v=1-2*radius/h
      const ring=(a,b,k)=>[p(-a,-b,k),p(a,-b,k),p(a,b,k),p(-a,b,k)]
      const front=ring(u,v,1),lip=ring(1,1,1-2*radius/d),back=ring(1,1,-1)
      face(front,c,tex,.81)
      face(back,c,tex,.52)
      for(let i=0;i<4;i++){
        const j=(i+1)%4
        face([front[i],front[j],lip[j],lip[i]],c,0,[.48,.69,1.71,1.26][i])
        face([lip[i],lip[j],back[j],back[i]],c,i%2?tex:0,[.26,.39,1.47,1.17][i])
      }
      return
    }
    const A=p(-1,-1,1),B=p(1,-1,1),C=p(1,1,1),D=p(-1,1,1)
    const E=p(-1,-1,-1),F=p(1,-1,-1),G=p(1,1,-1),H=p(-1,1,-1)
    face([A,B,C,D],c,tex,.81)
    face([E,A,D,H],c,tex,1.22);face([B,F,G,C],c,tex,.4)
    face([D,C,G,H],c,0,1.47);face([B,A,E,F],c,0,.26)
    face([F,E,H,G],c,tex,.57)
  }
  function lathe(x,y,z,profile,color,n=18,axis=1){
    const ring=(r,h)=>Array.from({length:n},(_,i)=>{
      const a=TAU*i/n
      return axis===1?[x+r*cos(a),y+h,z+r*sin(a)]:[x+r*cos(a),y+r*sin(a),z+h]
    })
    let last
    for(let j=0;j<profile.length;j++){
      const [h,r]=profile[j],now=ring(r,h)
      if(last)for(let k=0;k<n;k++){
        const a=(k+.5)*TAU/n,b=(k+1)%n
        const l=.47+.61*max(0,sin(a-.7))+.8*max(0,sin(a-.7))**15
        face([last[k],last[b],now[b],now[k]],color,0,l)
      }
      last=now
    }
  }
  const track=data.points
  function rail(x){
    let lo=0,hi=track.length-1
    while(hi>lo+1){const mid=(lo+hi)>>1;if(track[mid][0]<x)lo=mid;else hi=mid}
    const a=track[lo],b=track[hi],t=(x-a[0])/(b[0]-a[0])
    return [x,mix(a[1],b[1],t),mix(a[2],b[2],t)]
  }
  const center=u=>track[Math.round(u*(track.length-1))][0]
  const extension=extra(300)
  const stations=[[5.35,2.43,-5.27],[17.86+extra(129),2.01,-3.48],[29.5+extra(155),2.485,-2.48],[45.09+extra(186),2.09,-2.93],[58.528+extra(214),3.55,-2.736],[72.16+extra(241),3.076,-2.99]]
  function ground(x,z){
    const [,y,zz]=rail(x),d=z-zz
    let h=y-.178+.038*sin(4*x+z*2)+ramp(1.3,9,-d)*(.36+.57*sin(x*.53+z*.37)+.137*cos(x*2+z)+.35*sin(.81*z))
    h+=ramp(7,22,-d)*(.84+.61*sin(x*.25)+.85*sin(x*.63+.51*z))
    h-=ramp(1.1,7,d)*(1.2+.67*cos(x))
    const gorge=ramp(-25,-21,x)*ramp(-.2,-4.5,x)
    h=mix(h,-1.62+.23*cos(x+z),gorge*ramp(-4,-2,d))
    h+=gorge*ramp(-1.6,-4.4,d)*.38
    for(const [a,b,c] of stations)h=mix(h,b,ramp(3.9,2.48,hypot(x-a,(z-c)*1.18)))
    if(x>77+extension)h=mix(h,y-.17,ramp(-9,-5,d)*ramp(5,2,d)*ramp(77,79,x-extension))
    return h
  }
  function plant(x,y,z,w,h,kind,gain=1,count=2){
    const a=(rand()-.5)*.84
    for(let j=0;j<count;j++){
      const t=a+j*PI/count,dx=w*cos(t)*.5,dz=w*sin(t)*.5
      const l=tint(0xe4dcd7,gain*.62),r=tint(0xfff3e7,gain*1.14)
      face([[x-dx,y,z-dz],[x+dx,y,z+dz],[x+dx,y+h,z+dz],[x-dx,y+h,z-dz]],[l,l,r,r],kind)
    }
  }
  function fir(x,z,h){
    const y=ground(x,z)-.06
    plant(x,y,z,h*(.42+.17*rand()),h,rand()>.5?1:2,.83+rand()*.52,h>3?3:2)
    if(h>3.1)lathe(x,y,z,[[0,h*.022],[h*.52,h*.011]],0x684039,6)
  }
  function bed(x,y,z,w,h,kind=3){
    for(let j=0;j<6;j++){
      const dx=(rand()-.5)*w
      plant(x+dx,y-.04,z+rand()*.15,h*1.49,h*(.54+.68*rand()),kind,.88+rand()*.41)
    }
  }
  // The rock faces are lit in the hill generator. Bend the far range
  // around the ends of the table, behind separate, nearer wooded spurs.
  range.colorSpace=T.SRGBColorSpace
  range.wrapS=T.MirroredRepeatWrapping
  const rim=new T.MeshBasicMaterial({map:range,side:T.DoubleSide,alphaTest:.36,fog:false,toneMapped:false})
  const point=(i,j)=>{
    const x=i*.82-130
    const a=clip((-44-x)/76)*PI*.659,b=clip((x-99-extension)/76)*PI*.659
    const y=j/8
    const p=(1-y)**2*(5.6+1.6*sin(i*.284))
    return [min(99+extension,max(-44,x))+(sin(b)-sin(a))*(39-p),-4.1+19.1*y,-32+p+(1-cos(a+b))*(39-p)]
  }
  for(let i=0;i<380+extension/.82;i++)for(let j=0;j<8;j++){
    const n=pos.length/3
    for(const [a,b] of [[i,j],[i+1,j],[i+1,j+1],[i,j+1]]){
      const gain=.62+.5*b/8
      pos.push(...point(a,b));uv.push(a/99+.189,b/8)
      rgb.push(gain,gain*.967,gain*.951)
    }
    ix.push(n,n+1,n+2,n,n+2,n+3)
  }
  flush('Alpenglow').material=rim
  for(let k=0;k<2;k++){
    const shape=i=>[i*.42-87,2.1+1.35*k+1.19*sin(i*.067+k)+.47*sin(i*.243)+.16*cos(i*.616+k),-20-k*4+1.33*sin(i*.051)]
    for(let i=0;i<528+extension/.42;i++){
      const a=shape(i),b=shape(i+1)
      const l=tint(0x334b4b),h=tint(k?0x77809a:0x435f68)
      face([[a[0],-3,a[2]+1],[b[0],-3,b[2]+1],b,a],[l,l,h,h])
    }
  }
  flush('Wooded spurs')
  // Keep the scatter sequence independent of the detail in the mountains.
  seed=73819478
  let originalSeed
  for(let section=-5;section<11+extension/10;section++){
    const begin=section*10
    for(let i=0;i<24;i++){
      let x=begin+i*10/24
      const point=(k,j)=>{
        const X=x+k*10/24,z=rail(X)[2]+j*.47
        return [X,ground(X,z),z]
      }
      for(let j=-54;j<27;j++){
        const v=[point(0,j),point(1,j),point(1,j+1),point(0,j+1)]
        const slope=clip(.52+(v[1][1]-v[0][1])*.81+(v[3][1]-v[0][1])*.35)
        const l=(.76+.59*slope)*(.83+.17*sin(.76*x+.19*j)+.12*cos(.8*j+x*.35))
        const s=(i%3)/3,t=((j+54)%3)/3
        // The signal overhangs its stone piers. Bake their contact
        // shadows into the bank so they follow the slope at every tilt.
        const [cx,,cz]=stations[4]
        if(abs(x-cx)<4&&j<0&&j>-15){
          const c=v.map(([X,,Z])=>{
            const dx=abs(X-cx),dz=Z-cz
            const foot=1-ramp(.39,1.02,hypot(dx-2.307,dz))
            const lens=1-ramp(.34,1,hypot(dx/2.54,(dz-.81)/1.31))
            return tint(0xffe6bc,l*(1-.69*foot)*(1-.55*lens))
          })
          face(v,c,8,1,[s,t,s+1/3,t+1/3])
        }else face(v,j<-19?0x9fb0af:0xffe6bc,8,l,[s,t,s+1/3,t+1/3])
      }
    }
    for(let j=0;j<32;j++){
      const x=begin+rand()*10,z=rail(x)[2]-9.5-rand()*13
      fir(x,z,1.03+rand()*2.58)
    }
    flush('Alpine slopes '+section)
    if(section===10)originalSeed=seed
  }
  seed=originalSeed
  // The grove around the original viaduct keeps its original scatter seed.
  for(const [x,z,h] of [[-44,-4,4.8],[-45,-2,3.8],[-41,-5,2.7],[-42,-2.3,3.22],[-47,1.8,5.6],[-46,-1.62,4.2],[-34,-4.55,6],[-24,-8,6],[-18.7,-10,3.8],[-11.3,-10,3.78],[-3.4,-7.3,5.47],[1.52,-6.44,5.18],[9.46,-6.64,5.15],[14.5,-6,5.45],[19,-5.7,4.2],[23.5,-4,5.45],[29.97,-4.68,6.3],[35,-4.7,5.4],[43.07,-3.8,5.8],[49.7,-3.9,5.45],[56,-5,4.7],[64.5,-3.78,5.87],[71.76,-4.4,5.9],[78,-5.5,4.1],[85.62,-3.93,6.07],[93.73,-3.78,5.58],[101,-4,5.1],[106.5,-4.75,4.87],[113.63,-4.21,5.15],[118,-6.1,5],[123,-5.3,4.6],[128,-5,5],[139.1,-6.8,5.8],[149,-7,7]])fir(x,z,h)
  for(let j=0;j<84;j++){
    const x=-55+rand()*12
    fir(x,rail(x)[2]-2.64-rand()*12,1.26+rand()*3.19)
  }
  flush('Fir groves')
  // Stone voussoirs follow the curved deck, including the underside.
  const career=data.semaphoresU.map(center)
  const stone=0xb99d86
  for(const x of career){
    const p=(u,v,z)=>{let [a,b,c]=rail(x+u);return [a,b+v,c+z]}
    const arc=(a,k=0,z=.918)=>p((1.43+k)*cos(a),-2.35+(1.46+k)*sin(a),z)
    for(let j=0;j<23;j++){
      const a=j*PI/23,b=a+PI/23
      face([arc(a),arc(b),p(1.43*cos(b),-.14,.918),p(1.43*cos(a),-.14,.918)],stone,5,.88,[(j%9)/9,0,(j%9+1)/9,1])
      face([arc(a),arc(b),arc(b,0,-.96),arc(a,0,-.96)],0x664a4b,5,.53)
      const t=j===11?.36:.247
      face([arc(a,0,.95),arc(b-.009,0,.95),arc(b-.009,t,.95),arc(a,t,.95)],j===11?0xf9d9a1:pick([0xdcc0a5,0xdaaa84,0xb18a74,0xc79575]))
      face([arc(a,t,.95),arc(b-.009,t,.95),arc(b-.009,t,.917),arc(a,t,.917)],0xffdda6)
    }
    for(const dir of [-1,1]){
      const [x0,y,z]=p(dir*1.655,-.22,0)
      beam(x0,y-3.1,z,.46,6.19,1.83,stone,5)
      beam(x0,y-2.16,z,.53,.188,2.01,0xe3bd96)
      beam(x0,y-1.09,z,.465,1.94,1.85,0xb99581,5)
    }
    for(let j=-9;j<=9;j++){
      const a=j*.195
      face([p(a,-.52,.962),p(a+.195,-.52,.962),p(a+.195,-.16,.962),p(a,-.16,.962)],0xc09a86,5,1,[.02,0,.14,.12])
      face([p(a,-.15,.975),p(a+.19,-.15,.975),p(a+.19,-.075,.975),p(a,-.075,.975)],0xf7ca9a)
      if(j%2===0)beam(...p(a,.14,.856),.039,.47,.043,0x634439)
      for(let y of [.368,.132])face([p(a,y,.854),p(a+.195,y,.854),p(a+.195,y+.025,.854),p(a,y+.025,.854)],0xd3a35c)
    }
  }
  front(-13,-3,-9,24,3,0x446676)
  face([[-26,-1.37,9],[0,-1.37,9],[0,-1.37,-10],[-26,-1.37,-10]],0x536e81)
  for(let i=0;i<190;i++){
    const x=-23+rand()*20,z=-7+rand()*14
    face([[x,-1.36,z],[x+.54,-1.36,z],[x+.49,-1.36,z-.047],[x+.13,-1.36,z-.039]],pick([0x957577,0xc39684,0x425878]))
  }
  flush('Five arches')
  // Ballast shoulders, transverse sleepers, two polished heads on each rail.
  for(let s=-5;s<=9+extension/10;s++){
    const start=s*10
    for(let i=0;i<40;i++){
      const x=start+i*.25,[,y,z]=rail(x),bridge=x>-21.96&&x<-3.76
      const p=(a,b,c)=>{let [X,Y,Z]=rail(x+a);return [X,Y+b,Z+c]}
      const u=(i%7)/7
      face([p(0,-.061,.96),p(.251,-.061,.96),p(.251,-.061,-.96),p(0,-.061,-.96)],0xfbe9de,7,.82,[u,0,u+1/7,1])
      beam(x,y-.025,z,.151,.093,1.22,pick([0x6a4832,0x8c6144,0x543837,0x744430]))
      for(const side of [-1,1]){
        if(!bridge)face([p(0,-.061,.96*side),p(.25,-.061,.96*side),p(.25,-.44,1.45*side),p(0,-.44,1.45*side)],0xbaa999,7,.73,[u,.1,u+1/7,.32])
        const k=.31*side
        for(const [bottom,top,width,c] of [[.013,.044,.058,0x623b30],[.044,.076,.026,0x885945],[.076,.099,.042,0x9b8272]]){
          face([p(0,bottom,k+width),p(.251,bottom,k+width),p(.251,top,k+width),p(0,top,k+width)],c)
          face([p(0,top,k-width),p(.251,top,k-width),p(.251,top,k+width),p(0,top,k+width)],top>.09?0xffdfb8:0xb28770)
        }
        if(!bridge&&rand()<.7){
          let a=z+side*(1.15+rand()*.81),h=ground(x,a)
          plant(x,h-.04,a,.56+rand()*.43,.26+rand()*.43,rand()<.69?3:4)
          // Keep the remaining flowers and sleepers on their original seeds.
          if(side===1&&i%2){rand();rand()}
        }
      }
    }
    flush('Permanent way '+s)
  }
  for(const [x,,z] of stations){
    for(let j=0;j<58;j++){
      const a=rand()*TAU,r=(x>30?2.89:2.81)+rand()*.91,X=x+cos(a)*r,Z=z+sin(a)*r*.77
      if(abs(X-x)<1.76&&Z>z||abs(rail(X)[2]-Z)<1)continue
      // Trim the heather beneath the gantry's return siding.
      const h=.29+rand()*.54
      const siding=x===stations[0][0]&&Z<z&&abs(X-x)<2.45
      plant(X,ground(X,Z)-.039,Z,.69,siding?Math.min(h,.33):h,x>30?4:3)
    }
  }
  flush('Heather')
  workshops({rail,ground,center,career,data,beam,lathe,face,front,bed,plant,flush,rand,pick,root,tint})
  return root
}
