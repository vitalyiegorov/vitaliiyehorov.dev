import {extra} from './sidings.js'
const {sin,cos,PI}=Math
const TAU=2*PI
export function workshops({rail,ground,center,career,data,beam,lathe,face,front,bed,plant,flush,rand,pick,root,tint}){
  const oak=0x61362a,shade=0x281f2a,sill=0xffce88,iron=0x2d3a47,red=0xbe3432,teal=0x1f6c6d,gold=0xf5ae42
  const tube=(x,y,z,r,h,c)=>lathe(x,y,z,[[0,r],[h-.02,r],[h,r*.74],[h,.0001]],c,12)
  const disc=(x,y,z,r,c,n=32)=>lathe(x,y,z,[[0,r*.91],[.012,r],[.053,r],[.07,r*.933],[.07,.0001]],c,n,2)
  function bars(x,y,z,w,h,angle,c){beam(x,y,z,w,h,.064,c,0,angle)}
  function clock(x,y,z,r){
    disc(x,y,z,r*1.14,iron);disc(x,y,z+.065,r*1.066,gold)
    disc(x,y,z+.13,r,0xffe6aa)
    for(let i=0;i<12;i++){
      const a=i*TAU/12
      bars(x+.86*r*cos(a),y+.86*r*sin(a),z+.21,r*.148,r*.061,a,shade)
    }
    bars(x-.211*r,y+.146*r,z+.24,r*.62,r*.089,-.604,shade)
    bars(x+.257*r,y+.214*r,z+.24,r*.78,r*.062,.711,shade)
    disc(x,y,z+.25,r*.103,0x713620,12)
  }
  function sash(x,y,z,w,h,trim=sill){
    const c=rand()<.84?[tint(0xff9834),tint(0xffc362),tint(0xfff3bd,2.4),tint(0xffe99c,1.8)]:[tint(0x463448),tint(0x4c3b4e),tint(0x996357),tint(0x784c4a)]
    front(x,y-.092,z,w+.18,h+.173,shade)
    face([[x-w/2,y,z+.02],[x+w/2,y,z+.02],[x+w/2,y+h,z+.02],[x-w/2,y+h,z+.02]],c)
    for(const s of [-1,1])beam(x+s*(w/2+.033),y+h/2,z+.045,.069,h+.11,.11,trim)
    beam(x,y+h/2,z+.047,.037,h,.071,oak)
    beam(x,y+h*.68,z+.047,w,.037,.07,oak)
    if(w>.365)front(x,y+.293*h,z+.085,w,.024,oak)
    beam(x,y-.029,z+.087,w+.244,.078,.181,trim)
    beam(x,y+h+.031,z+.074,w+.18,.056,.112,trim)
  }
  function platform(x,y,z,w,d){
    beam(x,y-1.94,z,w,3.8,d,0x988078,5)
    beam(x,y-.124,z,w+.1,.214,d+.095,0xdfb07e)
    for(let i=0;i<w/.42;i++)beam(x-w/2+i*.42+.2,y-.038,z+d/2,.407,.088,.202,0xe6be9a)
    for(const s of [-1,1])bed(x+s*w*.397,y,z+d*.391,w*.23,.438,rand()<.5?3:4)
  }
  function house(x,y,z,w,h,peak,c,roof,d=1.44,count=3){
    const f=z+.015,top=y+h,b=w/2+.167
    beam(x,y+h/2,z-d/2,w,h,d,c,c===red?5:0)
    // Graduated eave shadow and clapboard seams.
    for(let i=1;i<h/.147;i++){
      const Y=y+i*.147
      front(x,Y,z+.003,w,.014,0x674234)
      front(x,Y+.014,z+.004,w,.009,0xe8a771)
    }
    front(x,top-.258,f,w,.258,0x65312a)
    face([[x-w/2,top-.023,f],[x+w/2,top-.023,f],[x,top+peak,f]],c,0,.81)
    for(const side of [-1,1]){
      const e=x+side*b
      face([[e,top-.087,f+.211],[e,top-.087,z-d-.162],[x,top+peak,z-d-.162],[x,top+peak,f+.211]],roof,6,side<0?1.31:.664)
      const l=Math.hypot(b,peak+.087),a=-side*Math.atan2(peak+.087,b)
      bars((e+x)/2,top+peak*.5-.103,f+.17,l+.025,.154,a,oak)
      bars((e+x)/2,top+peak*.5-.035,f+.209,l+.025,.067,a,0xffce8f)
      beam(e,top-.104,z-d/2,.102,.136,d+.425,oak)
      beam(x+side*(w/2-.078),y+h/2,f,.121,h,.153,oak)
    }
    beam(x,top+peak,z-d/2,.115,.129,d+.47,roof)
    beam(x,top-.105,f+.058,w,.11,.13,oak)
    for(let j=0;j<5;j++)beam(x+(j-2)*w*.193,top-.171,f+.092,.073,.131,.148,0xb37951)
    for(let i=0;i<count;i++){
      const step=w/count,X=x+step*(i-(count-1)/2)
      sash(X,y+.32,f+.031,step*.53,Math.min(h-.63,1.14))
    }
    if(w>1.3){
      const X=x+w*.313,Z=z-.74*d
      beam(X,top+peak*.52,Z,.307,peak*.7+.68,.32,0xc0866a,5)
      beam(X,top+peak*.87+.34,Z,.401,.118,.415,shade)
      for(const s of [-1,1])tube(X+s*.081,top+peak*.87+.379,Z,.066,.148,0xb86a42)
    }
  }
  function signal(x,y,z,name,c){
    tube(x,y,z,.114,.34,iron);tube(x,y+.315,z,.042,1.23,sill)
    tube(x,y+1.505,z,.087,.112,iron)
    disc(x,y+1.491,z+.035,.131,iron,14);disc(x,y+1.491,z+.094,.077,0xffba39,16)
    flush('Lamp '+name)
    beam(.357,0,0,.759,.137,.063,c)
    beam(.54,0,.036,.149,.128,.021,0xfff0cc)
    disc(.66,0,.038,.071,c,10)
    flush(name,[x,y+1.488,z+.085])
  }
  function wheel(x,y,z,r){
    const n=32
    function p(i,r0){return [x+r0*cos(i*TAU/n),y+r0*sin(i*TAU/n),z]}
    for(let i=0;i<n;i++){
      face([p(i,r),p(i+1,r),p(i+1,.73*r),p(i,.73*r)],gold,0,1.12-.46*cos(i*TAU/n))
      if(i%2===0)bars(...p(i,1.035*r),r*.21,r*.172,i*TAU/n,gold)
    }
    for(let i=0;i<4;i++)bars(x,y,z-.027,r*1.56,r*.107,i*PI/4,0xd68433)
    disc(x,y,z,r*.26,iron);disc(x,y,z+.06,r*.131,gold)
  }
  function crate(x,y,z,s){
    beam(x,y+s/2,z,s,s,s,0xae5732)
    for(const side of [-1,1]){
      beam(x+side*s*.394,y+s/2,z+s*.508,.061,s,.052,0xf5be70)
      bars(x,y+s/2,z+s*.542,s*1.16,.045,side*.73,0xeb9f51)
    }
  }
  // The R&D bay has a circular rotunda, in contrast to the gabled
  // workshops. Fanlight mullions echo the camera iris in the telescope.
  function rotunda(x,y,z){
    lathe(x,y,z-.86,[[0,1.176],[.17,1.211],[.23,1.148],[1.349,1.148],[1.43,1.243],[1.542,1.244],[1.63,.994]],0xb0533b,46)
    for(let i=-3;i<=3;i++){
      const a=i*.415,b=a-.142,c=a+.142
      const pt=(t,h,r)=>[x+r*sin(t),y+h,z-.86+r*cos(t)]
      const q=(r,h,H,C)=>face([pt(b,h,r),pt(c,h,r),pt(c,H,r),pt(b,H,r)],C)
      q(1.177,.301,1.338,shade)
      q(1.193,.368,1.289,[tint(0xee7931),tint(0xf4792a),tint(0xffecc8,2),tint(0xfdd282)])
      q(1.21,.911,.954,oak)
      tube(...pt(a,.348,1.202),.02,.985,oak)
      tube(...pt(a+.201,.196,1.152),.041,1.23,sill)
    }
    lathe(x,y,z-.86,[[1.506,1.26],[1.576,1.26],[1.637,1.196],[1.67,.96]],gold,46)
  }
  function works(x,y,z){
    // A metal sawtooth roof with three northlights and a raised machine wheel.
    beam(x,y+.844,z-.87,2.84,1.68,1.72,0x1b5460)
    for(let i=0;i<3;i++){
      const X=x+(i-1)*.924
      face([[X-.462,y+1.671,z],[X+.462,y+1.671,z],[X-.282,y+2.538,z]],0x447880)
      const roof=(a,b)=>[[X+a,y+b,z+.134],[X+a,y+b,z-1.855]]
      const [a,b]=roof(-.282,2.538),[c,d]=roof(.511,1.671),[e,f]=roof(-.487,1.671)
      face([c,d,b,a],0x7696a2,6)
      face([e,f,b,a],0xffda8b)
      bars(X+.117,y+2.112,z+.154,1.193,.069,-.833,sill)
      bars(X-.389,y+2.121,z+.148,.966,.083,1.327,sill)
      beam(X-.458,y+.874,z+.076,.089,1.733,.115,0x184449)
      sash(X,y+.292,z+.063,.524,1.024,0x97bead)
    }
    beam(x,y+1.651,z+.088,2.923,.142,.252,iron)
    wheel(x,y+1.704,z+.31,.676)
    tube(x+1.004,y+1.714,z-1.156,.156,1.343,0x834037)
    tube(x+1.004,y+2.904,z-1.156,.199,.139,iron)
  }
  // The project count lives on the first gable.
  function tally(x,y,z){
    beam(x,y,z,1.241,.71,.116,0x143d43)
    for(const s of [-1,1])beam(x,y+s*.355,z+.06,1.31,.048,.045,gold)
    const b=(dx,dy,w,h)=>front(x+dx,y+dy-h/2,z+.067,w,h,0xffda73)
    b(-.487,.118,.057,.279);b(-.361,.013,.299,.058);b(-.246,0,.059,.499)
    for(const s of [-1,1]){b(.043+s*.122,0,.054,.476);b(.043,s*.222,.239,.052)}
    b(.393,0,.227,.055);b(.393,0,.056,.235)
  }
  // Each facade is a different working part of the trackside town.
  for(let i=0;i<5;i++){
    const x=career[i],[,track,zz]=rail(x),z=zz-3.68,y=track+1.139
    platform(x,y,z-.771,3.4,2.68)
    switch(i){
      case 0:
        house(x,y,z,2.593,1.782,1.19,0xfaba52,0xc65332)
        tally(x,y+1.992,z+.321)
        break
      case 1:
        // Two teams share one glazed crossing.
        for(const s of [-1,1])house(x+s*.963,y,z-.17,1.071,s<0?1.98:2.174,.774,s<0?0xcd6931:0x468f94,0x4b6a79,1.35,1)
        beam(x,y+1.326,z-.445,.929,.718,.746,teal)
        for(let k=-1;k<=1;k++)front(x+k*.269,y+1.146,z-.062,.209,.365,0xffcc66)
        beam(x,y+1.692,z-.447,1.08,.068,.88,sill)
        break
      case 2:
        // Research hall. The glass dome and telescope face the sunset.
        rotunda(x,y,z)
        lathe(x,y+1.58,z-.79,[[0,.96],[.44,.96],[.612,.909],[.87,.74],[1.049,.52],[1.171,.278],[1.228,.001]],0x55afb0,36)
        tube(x,y+1.981,z-.79,1.001,.118,gold)
        bars(x-.617,y+2.579,z-.19,1.67,.318,-.466,iron)
        for(let k=0;k<4;k++)bars(x-1.34+.354*k,y+2.945-.177*k,z-.146,.093,k===0?.479:.347,-.466,gold)
        break
      case 3:
        house(x-.768,y,z-.332,1.368,1.497,.524,0x8c4c32,0xc94626,1.53,1)
        // The shipping shed's truss crane lifts a brass-strapped crate.
        const tower=x+1.113
        for(let s of [-1,1])beam(tower+s*.122,y+1.309,z,.081,2.628,.216,gold)
        for(let k=0;k<8;k++)bars(tower,y+.183+k*.316,z+.134,.416,.062,(k%2?1:-1)*.86,0xd67629)
        for(let s of [0,.222])beam(x+.493,y+2.696+s,z,2.288,.081,.224,gold)
        for(let k=0;k<10;k++)bars(x-.527+k*.224,y+2.795,z+.121,.325,.061,(k%2?1:-1)*.764,0xf9ae35)
        beam(x+.228,y+2.25,z,.023,.93,.042,iron)
        crate(x+.228,y+1.109,z,.68);crate(x+.282,y,z+.1,.47)
        break
      case 4:
        works(x,y,z-.106)
        break
    }
    const [,foot,edge]=rail(x-1.43)
    signal(x-1.43,foot,edge-.931,'CareerSem_'+i,red)
  }
  const extension=extra(300)
  // Fan of four switch routes up to the tiled engine shed.
  for(let k=0;k<4;k++){
    const color=[0xe34541,0x298269,0x416bb9,0xffb52a][k]
    const x=extension+81.05+k*1.441,[,y,z]=rail(x)
    for(let i=0;i<26;i++){
      const p=(j,u,v)=>{
        const t=(i+j)/26,X=extension+77.55+(x-extension-77.55)*t,[,Y,Z]=rail(X)
        return [X,Y+v,Z-(1.4+.252*k)*t*t+u]
      }
      face([p(0,-.43,-.069),p(1,-.43,-.069),p(1,.43,-.069),p(0,.43,-.069)],0xb89c8a,7,.82,[0,.02,.08,.28])
      for(const s of [-1,1])face([p(0,s*.269,.036),p(1,s*.269,.036),p(1,s*.339,.036),p(0,s*.339,.036)],0xffce91)
    }
    const a=rail(x)[1]-.041
    platform(x,a,z-3.688,1.442,2.45)
    house(x,a,z-2.861,1.308,2.437,k%2?.466:.904,color,0x4c7684,1.746,1)
    front(x,a+.11,z-2.716,.853,1.465,iron)
    for(let i=-1;i<=1;i++)front(x+i*.25,a+1.042,z-2.68,.189,.329,0xffc778)
    disc(x,a+1.906,z-2.739,.215,shade);disc(x,a+1.906,z-2.677,.15,color)
    signal(x-.49,y,z-1.21,'FleetArm_'+k,color)
  }
  // Terracotta post office and the station's hanging arrival bell.
  const X=extension+95.206,Z=-6.107,Y=2.133
  platform(X-1.073,Y,Z-.636,7.982,3.635)
  house(X-3.105,Y,Z+.413,2.938,2.241,1.273,red,0xe37b4c,2,3)
  house(X+1.422,Y,Z-.394,2.192,2.126,1.09,0xefaf58,0xb55438,2,2)
  house(X-.388,Y,Z+.292,2.391,3.793,1.326,0xffc989,0x39667b,2.146,2)
  clock(X-.388,Y+2.866,Z+.487,.748)
  for(const s of [-1,1])beam(X-.397+s*.858,Y+1.044,Z+.734,.108,2.116,.152,teal)
  beam(X-.397,Y+2.006,Z+.764,2.24,.178,.816,teal)
  for(let k=0;k<6;k++)beam(X-4.392+k*.493,Y+.725,Z+1.028,.45,1.433,.062,0x146062)
  for(let k=0;k<12;k++)front(X-4.392+k%6*.493,Y+.199+Math.floor(k/6)*.631,Z+1.064,.29,.117,0xffc45b)
  flush('Mail and parcels')
  lathe(0,0,0,[[-1.126,.04],[-1.057,.129],[-.901,.119],[-.852,.554],[-.754,.58],[-.666,.447],[-.402,.371],[-.206,.339],[-.13,.186],[0,.068]],0xf8b237,38)
  flush('TerminusBell',[X-.379,Y+1.922,Z+1.328])
}
