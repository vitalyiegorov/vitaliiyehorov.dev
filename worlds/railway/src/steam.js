import * as THREE from 'three';

const COUNT = 64;
const NOISE = /* glsl */ `
  float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){return noise(p)*.55+noise(p*2.1+3.7)*.29+noise(p*4.3+9.1)*.16;}
`;

export function createSteam(scene) {
  const geo = new THREE.InstancedBufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  geo.setIndex([0, 1, 2, 0, 2, 3]);
  const at = new THREE.InstancedBufferAttribute(new Float32Array(COUNT * 3), 3).setUsage(THREE.DynamicDrawUsage);
  const look = new THREE.InstancedBufferAttribute(new Float32Array(COUNT * 4), 4).setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('at', at); geo.setAttribute('look', look);
  const bounds = new THREE.Vector2(0,1);
  const mat = new THREE.ShaderMaterial({
    uniforms:{bounds:{value:bounds}},
    transparent: true, depthWrite: false,
    vertexShader: /* glsl */ `
      attribute vec3 at; attribute vec4 look; varying vec2 vUv; varying vec4 vLook; varying float vNear; varying float row;
      void main(){
        vUv=position.xy; vLook=look;
        vec4 mv=viewMatrix*vec4(at,1.);
        vNear=smoothstep(1.2,3.6,-mv.z);
        mv.xy+=position.xy*look.x;
        gl_Position=projectionMatrix*mv;
        row=.5-.5*gl_Position.y/gl_Position.w;
      }`,
    fragmentShader: /* glsl */ `
      varying vec2 vUv; varying vec4 vLook; varying float vNear; varying float row; ${NOISE}
      uniform vec2 bounds;
      void main(){
        float fade=smoothstep(bounds.x,bounds.x+.036,row)*(1.-smoothstep(bounds.y-.044,bounds.y,row));
        if(fade==0.||length(vUv)>1.)discard;
        float seed=vLook.z, age=vLook.w, t=6.28*seed+(seed-.5)*age*2.7;
        vec2 p=mat2(cos(t),sin(t),-sin(t),cos(t))*vUv;
        p*=vec2(1.+.39*seed,1.22-.3*seed);
        vec2 q=p*(1.3+seed)+seed*39.;
        float n=fbm(q+vec2(age*.4,-age*.62));
        float r=length(p)+(n-.5)*.87;
        float body=(1.-smoothstep(.18,.92,r))*(1.-smoothstep(.75,1.,length(vUv)));
        float a=body*vLook.y*vNear*fade;if(a<.003)discard;
        float lit=smoothstep(-.55,.62,.65*vUv.y-.54*vUv.x+(n-.5)*.77);
        gl_FragColor=vec4(mix(vec3(.32,.43,.65),vec3(1.95,1.52,1.09),lit),a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false; mesh.renderOrder = 5;
  scene.add(mesh);
  const pool = Array.from({ length: COUNT }, () => ({ age: 9, life: 1, p: new THREE.Vector3(), v: new THREE.Vector3(), a: 0, s0: 0, s1: 0, seed: Math.random(), drag: 1 }));
  let head = 0;
  function emit(p, v, { life = 2.6, from = 0.2, to = 1.2, alpha = 0.7, drag = 0.9 } = {}) {
    const q = pool[head]; head = (head + 1) % COUNT;
    q.p.copy(p); q.v.copy(v); q.age = 0; q.life = life * (0.8 + Math.random() * 0.4); q.s0 = from; q.s1 = to * (0.75 + Math.random() * 0.5); q.a = alpha; q.drag = drag; q.seed = Math.random();
  }
  function update(dt, clear = 0) {
    pool.forEach((q, i) => {
      if (q.age >= q.life) { look.array[i * 4] = 0; look.array[i * 4 + 1] = 0; return; }
      q.age += dt;
      const t = Math.min(1, q.age / q.life);
      q.v.multiplyScalar(Math.exp(-q.drag * dt));
      q.v.y += dt * 0.16; q.v.x += dt * 0.1;
      q.p.addScaledVector(q.v, dt);
      at.array.set([q.p.x, q.p.y, q.p.z], i * 3);
      // Let the previous plume dissipate as the engine enters a platform.
      const plume = 1 - clear * .93;
      const radius = q.s0 + (q.s1 - q.s0) * (1 - (1 - t) ** 2.2) * (1 - clear * .65);
      look.array.set([radius, q.a * plume * Math.min(1, t * 12) * (1 - t) ** 1.5, q.seed, q.age], i * 4);
    });
    at.needsUpdate = true; look.needsUpdate = true;
  }
  return { emit, update, bounds };
}

export function createVeil() {
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const uniforms = { uAspect: { value: 1 } };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 1.24), new THREE.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false, uniforms,
    vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.x,position.y-.38,0.,1.);}',
    fragmentShader: /* glsl */ `
      uniform float uAspect; varying vec2 vUv;
      void main(){
        float dark=uAspect<1.?.81*smoothstep(.796,.256,vUv.y):.84*smoothstep(1.08,.2,length(vec2(vUv.x/.6,vUv.y/.98)));
        gl_FragColor=vec4(.052,.11,.08,dark);
      }`,
  }));
  mesh.frustumCulled = false;
  scene.add(mesh);
  // The shade behind the header belongs to the picture: a pinned strip in the page makes Safari paint the status bar flat.
  uniforms.uTop = { value: .2 };
  const top = new THREE.Mesh(new THREE.PlaneGeometry(2, 1), new THREE.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false, uniforms,
    vertexShader: 'uniform float uTop;varying float d;void main(){d=1.-uv.y;gl_Position=vec4(position.x,1.-d*uTop*2.,0.,1.);}',
    fragmentShader: 'varying float d;void main(){gl_FragColor=vec4(.105,.19,.28,.33*(1.-smoothstep(0.,1.,d)));}',
  }));
  top.frustumCulled = false;
  scene.add(top);
  return { scene, camera, uniforms };
}
