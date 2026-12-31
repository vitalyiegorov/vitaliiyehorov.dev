import * as T from 'three'
import {PMREMGenerator} from 'three'
// One paint for the whole modelled set: colour and roughness come with the vertices (alpha is the roughness,
// above .955 the part is a lamp), soft contact shade from one atlas. One program for plain and one for instanced meshes.
export const shared={ao:{value:null},lamps:{value:1},rim:{value:new T.Color(.6,.42,.26)},sun:{value:new T.Vector3(-.5,.6,.5)}}
export function paint(options={}){
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:0,side:T.DoubleSide,...options})
 m.defines={...m.defines,USE_UV:''}
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{ao:shared.ao,lamps:shared.lamps,rimColor:shared.rim,sunDir:shared.sun})
  const fade=m.userData.fade
  if(fade){s.uniforms.fade=fade;s.vertexShader='varying float high;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nhigh=(modelMatrix*vec4(transformed,1.)).y;')}
  s.fragmentShader=(fade?'varying float high;uniform vec2 fade;\n':'')+'uniform sampler2D ao;uniform float lamps;uniform vec3 rimColor,sunDir;\n'+s.fragmentShader
   .replace('#include <color_fragment>',`
    float shade=texture2D(ao,vUv).g;
    float lamp=step(.955,vColor.a);
    diffuseColor.rgb*=vColor.rgb*vColor.rgb*mix(vec3(.34,.33,.47),vec3(1.),mix(smoothstep(.02,.92,shade),1.,lamp));`)
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(vColor.a,.05,.94);')
   .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*lamp*lamps;')
   .replace('#include <opaque_fragment>',`
    float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.2);
    outgoingLight+=edge*rimColor*(.25+.75*shade)*(1.-lamp)*(.35+.65*clamp(dot(inverseTransformDirection(normal,viewMatrix),vec3(sunDir.x,.55,-.35)),0.,1.));${fade?'diffuseColor.a*=1.-smoothstep(fade.x,fade.y,high);':''}
    #include <opaque_fragment>`)
 }
 m.customProgramCacheKey=()=>m.userData.fade?'rope':'paint'
 return m
}
// A bright room for reflections: warm window, cool sky, light floor. Painted steel and glass need something to mirror.
export function room(renderer){
 const s=new T.Scene()
 s.add(new T.Mesh(new T.SphereGeometry(20,24,12),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 d;void main(){vec3 n=normalize(d);
   vec3 c=mix(vec3(1.05,.86,.72),vec3(.42,.62,.92),smoothstep(-.02,.75,n.y));
   c=mix(c,vec3(.10,.34,.42),smoothstep(.02,-.22,n.y));
   float w=smoothstep(.80,.93,dot(n,normalize(vec3(-.62,.62,.48))));
   c+=vec3(9.,7.4,5.4)*w;
   c+=vec3(1.6,1.9,2.4)*smoothstep(.12,.0,abs(n.y-.42-.08*n.x))*smoothstep(.1,.6,n.x);
   gl_FragColor=vec4(c,1.);}`})))
 const g=new PMREMGenerator(renderer),t=g.fromScene(s,.015,.1,60,{size:128}).texture
 g.dispose();return t
}
