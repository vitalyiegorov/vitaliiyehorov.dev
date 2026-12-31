// where the near clouds float: x,y,z, half height s, kind k, random r, flip f, width w
export function cloudList(){let s=5;const R=()=>{s=(s*16807)%2147483647;return s/2147483647},L=[];
  for(let i=0;i<30;i++){const a=i/30*6.283+R()*.3,d=9+R()*5;L.push({x:Math.cos(a)*d,z:Math.sin(a)*d,y:-3.6-R()*1.0+ (d-9)*.05,s:2.0+R()*1.2,k:R()<.6?2:0,r:R(),f:R()<.5?-1:1,w:1.25+R()*.4})}
  for(let i=0;i<26;i++){const a=R()*6.283,d=17+R()*26;L.push({x:Math.cos(a)*d,z:Math.sin(a)*d,y:-4.4-R()*1.6,s:3.2+R()*2.6,k:Math.floor(R()*4),r:R(),f:R()<.5?-1:1,w:1.2+R()*.3})}
  return L}
