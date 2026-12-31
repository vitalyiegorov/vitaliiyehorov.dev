// the sideways chapter: six instruments on a ridge of basalt, one project each
import { THREE, U, V3, mat } from './engine.js'; import * as S from './shaders.js';
export const PITCH=3,STOPS=6;
export function solos(Y0,HR){const root=new THREE.Group();
  // the ridge comes in its own file, after the opening's
  const lay=geo=>{const ridge=new THREE.Mesh(geo.ridge,mat(S.rockVS,S.rockFS,{uC:{value:V3(...geo.ridge.userData.c)},uS:{value:geo.ridge.userData.s},uBase:{value:Y0-.72},uSpan:{value:.95},uFil:U.uFil,uFilV:U.uFilV}));root.add(ridge)};
  HR.stops.forEach((s,i)=>{const h=new THREE.Group();h.position.x=(i-(STOPS-1)/2)*PITCH;root.add(h);h.add(s.H);const b=HR.ground(2.9,2.5);b.position.y=.012;h.add(b);s.blob=b});
  return {root,lay,update(st,on,t,tilt,dt,fz){HR.row(st,on,t,dt,tilt,fz);HR.stops.forEach((s,i)=>{s.blob.visible=s.H.visible&&s.hide.value<.5})}}}
