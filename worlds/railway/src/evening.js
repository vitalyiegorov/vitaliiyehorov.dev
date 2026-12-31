import * as T from 'three'

// A compressed exposure of the terminus sky for reflections. The tall side
// window and the long overhead strip remain invisible to the main camera.
export function eveningLight(renderer, scene, weather) {
  const box = new T.Scene()
  const sky = new T.Mesh(new T.SphereGeometry(28,48,32), new T.ShaderMaterial({
    side:T.BackSide, depthWrite:false,
    uniforms:{top:{value:weather.top},mid:{value:weather.mid},hor:{value:weather.hor},lit:{value:weather.cLit}},
    vertexShader:'varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 v;uniform vec3 top,mid,hor,lit;
    void main(){
      vec3 d=normalize(v);
      float y=d.y;
      vec3 sky=mix(hor,mid,smoothstep(-.02,.24,y));
      sky=mix(sky,top,smoothstep(.2,.72,y));
      float bank=sin(21.*d.x+sin(7.*d.z)+7.*y)+sin(50.*y+4.*d.z);
      sky=mix(sky,lit,.6*smoothstep(.25,1.7,bank)*smoothstep(.0,.13,y)*(1.-smoothstep(.32,.54,y)));
      sky=mix(vec3(.073,.094,.084),sky,smoothstep(-.22,.025,y));
      gl_FragColor=vec4(sky,1.);
    }`
  }))
  box.add(sky)
  const strip=(w,h,x,y,z,tint,gain)=>{
    const plane=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({side:T.DoubleSide,color:new T.Color(tint).multiplyScalar(gain)}))
    plane.position.set(x,y,z);plane.lookAt(0,0,0);box.add(plane)
  }
  strip(29,2.1,0,10,5,'#fff9ee',7)
  strip(18,1.2,0,6,-8,'#ffecde',6)
  strip(3,10,-8,3,5,'#fff8e8',5)
  strip(3,12,9,3,3,'#e1edff',4)
  strip(9,1.6,-2,-4,8,'#fff3cc',2.4)
  const pm=new T.PMREMGenerator(renderer)
  const rt=pm.fromScene(box,.025,.1,60)
  scene.environment=rt.texture
  scene.environmentIntensity=.91
  pm.dispose()
  box.children.forEach(o=>{o.geometry.dispose();o.material.dispose()})
}

// Additive, depth-tested diffusion through frosted glass. A bright core
// remains visible even without the optional macro pass or half-float targets.
export function glassLamps() {
  const c=document.createElement('canvas');c.width=c.height=128
  const p=c.getContext('2d'),g=p.createRadialGradient(64,64,0,64,64,64)
  for(const [x,a] of [[0,1],[.14,.86],[.27,.41],[.48,.15],[.78,.036],[1,0]])g.addColorStop(x,'rgba(255,255,255,'+a+')')
  p.fillStyle=g;p.fillRect(0,0,128,128)
  const tex=new T.CanvasTexture(c)
  return function glow(parent,x,y,z,size,opacity=.79){
    const glass=new T.Sprite(new T.SpriteMaterial({map:tex,color:0xffbc47,opacity,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}))
    glass.position.set(x,y,z);glass.scale.set(size,size,1);parent.add(glass)
  }
}
