import {early} from '../../shared/early.js';
import * as T from 'three'
import {glassLamps} from './evening.js'

import {extra} from './sidings.js'
export const rangeMetres=20.2
const dueMetres=45
const stations = [
  ['unyoke', 5.35, 2.343, -5.27, 1, -.026],
  ['budgie', 17.86+extra(129), 1.922, -3.48, .997, -.06],
  ['sudoku', 29.5+extra(155), 2.405, -2.48, .855, .025],
  ['pony', 45.09+extra(186), 2.08, -2.93, 1.064, .022],
  ['jointlens', 58.528+extra(214), 3.02, 1.184, 1, 0],
  ['trustme', 72.16+extra(241), 2.99, -2.99, 1, -.028],
]
const late=new Set(['unyoke','jointlens','trustme'])
const wrap=(t,period)=>T.MathUtils.euclideanModulo(t,period)

// Soft local occlusion under moving machinery, independent of sun-map texels.
function shadowMaker(){
  const c=document.createElement('canvas');c.width=c.height=128
  const p=c.getContext('2d'),g=p.createRadialGradient(64,64,0,64,64,64)
  for(const [x,a] of [[0,.82],[.52,.68],[.79,.31],[1,0]])g.addColorStop(x,'rgba(27,11,8,'+a+')')
  p.fillStyle=g;p.fillRect(0,0,128,128)
  const mat=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,opacity:.88,depthWrite:false})
  return (parent,y,w,h,z=0)=>{
    const shade=new T.Mesh(new T.PlaneGeometry(w,h),mat.clone())
    shade.rotation.x=-Math.PI*.5;shade.position.set(0,y,z);parent.add(shade)
  }
}

// A sideways phone can still see the previous platform at the far
// left edge of the shot. Use one screen-space mask for all its parts
// while it recedes. Opaque wheels, glass, lamps and shadows then fade
// together, without changing depth sorting or compiling a second pass.
function platformFade(root){
  const fade={value:0},materials=new Set()
  root.traverse(o=>{if(o.material)materials.add(o.material)})
  for(const mat of materials){
    const base=mat.onBeforeCompile,key=mat.customProgramCacheKey()
    mat.customProgramCacheKey=()=>key+'-platform'
    mat.onBeforeCompile=function(shader,renderer){
      base.call(this,shader,renderer)
      shader.uniforms.uRetreat=fade
      shader.fragmentShader='uniform float uRetreat;\n'+shader.fragmentShader.replace(/void main\s*\(\s*\)\s*\{/, `
        void main(){
          if(uRetreat>0.){
            float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
            if(grain<uRetreat)discard;
          }`)
    }
  }
  return fade
}

// The houses, their fixed signals and the moving arms are separate
// batches. Retreat together after their own stop, in either direction.
export function villageViews(world,U,length){
  function village(names,start,end){
    const buildings=names.flatMap(name=>[name,'Lamp '+name]).map(name=>world.getObjectByName(name))
    const material=buildings[0].material.clone()
    for(const obj of buildings)obj.material=material
    const retreat=platformFade(buildings[0])
    return (u,wide)=>{
      retreat.value=wide?T.MathUtils.smoothstep(u,start,end):0
      for(const obj of buildings)obj.visible=retreat.value<1
    }
  }
  const career=village(Array.from({length:5},(_,i)=>'CareerSem_'+i),U.unyoke-6/length,U.unyoke-1/length)
  const fleet=village(Array.from({length:4},(_,i)=>'FleetArm_'+i),U.judge+1/length,U.github-.8/length)
  return (u,wide)=>{career(u,wide);fleet(u,wide)}
}

function finish(root){
  const done=new Set()
  root.traverse(o=>{
    if(!o.isMesh)return
    const m=o.material
    if(!m || done.has(m))return
    done.add(m)
    if(m.name==='brass'){m.roughness=.81;m.metalness=1;m.envMapIntensity=1.48}
    if(m.name==='paint'&&m.isMeshPhysicalMaterial){
      m.clearcoat=.7;m.clearcoatRoughness=.14
    }
    if(m.name==='bulbs'||m.name==='lamp'){
      m.emissive.set(0xff9a22);m.emissiveIntensity=m.name==='bulbs'?4.2:2.1
    }
  })
}

export function rollingStock(scene,gltf){
  const root=gltf.scene
  const glow=glassLamps(),shade=shadowMaker()
  finish(root)
  scene.add(root)
  function chassis(name){
    const mount=new T.Group(),part=root.getObjectByName(name)
    // The railway follows local -Z, the model was authored nose to +Z.
    mount.add(part);root.add(mount)
    part.position.z=0;part.rotateY(Math.PI)
    return mount
  }
  const trainRoot=chassis('TrainRoot'),cabooseRoot=chassis('CabooseRoot')
  // The brass skirt clears the rail head on changes of gradient.
  for(const name of ['pilot','toe'])root.getObjectByName(name).position.y+=.046
  // Keep the drawbar beneath the tender floor through a bounce.
  const hitch=root.getObjectByName('hitch')
  hitch.position.y-=.088
  // Shorten at the tender end to clear the leading axle on reverse curves.
  hitch.position.x-=.04
  hitch.scale.x*=.88
  const trainBell=root.getObjectByName('TrainBell')
  const motion=new T.AnimationMixer(root)
  motion.clipAction(T.AnimationClip.findByName(gltf.animations,'Running')).play()
  glow(trainRoot,0,.915,-1.583,1.22,.96)
  shade(trainRoot,-.036,1.54,3.98,-.19)
  shade(cabooseRoot,-.036,1.39,2.44)
  const rod=root.getObjectByName('RodLeft')
  return {trainRoot,cabooseRoot,trainBell,glow,shade,
    get crank(){return T.MathUtils.clamp((rod.position.y-.268)/.094,-1,1)},
    roll(distance){motion.setTime(wrap(distance/(Math.PI*.252),6))}}
}

// Magnify the moving three-dimensional layers through the signal glass.
// Preserve their depth order, normals, lighting and motion. The mouth of the
// lens clips the virtual image, including on an oblique approach.
function signalOptics(model) {
  model.updateMatrixWorld(true)
  const aperture=new T.Box3().setFromObject(model.getObjectByName('LightGuide'))
  const center=aperture.getCenter(new T.Vector3())
  const radius=aperture.getSize(new T.Vector3()).x*.5
  const lip=new T.Vector4(center.x,center.y,center.z,radius)
  const project=shader=>{
    shader.uniforms.lip={value:lip}
    const declarations='uniform vec4 lip; varying vec3 lensPoint;\n'
    shader.vertexShader=declarations+shader.vertexShader.replace('#include <project_vertex>',`
      lensPoint=(modelMatrix*vec4(transformed,1.)).xyz;
      lensPoint.xy=lip.xy+1.74*(lensPoint.xy-lip.xy)-vec2(0.,.222);
      // Bring the virtual image along the view ray inside the front
      // glass. Otherwise the deep metal barrel clips it before the lip.
      vec3 sight=cameraPosition-lensPoint;
      float travel=(lip.z-.022-lensPoint.z)/max(.001,sight.z);
      lensPoint+=sight*clamp(.97*travel,0.,.97);
      vec4 mvPosition=viewMatrix*vec4(lensPoint,1.);
      gl_Position=projectionMatrix*mvPosition;
    `)
    shader.fragmentShader=declarations+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
      #include <clipping_planes_fragment>
      vec3 ray=cameraPosition-lensPoint;
      vec2 glass=lensPoint.xy+ray.xy*((lip.z-lensPoint.z)/max(.001,ray.z));
      if(distance(glass,lip.xy)>lip.w)discard;
    `)
  }
  model.traverse(o=>{
    if(!o.isMesh)return
    if(o.name==='acl')o.material=o.material.clone()
    const m=o.material
    if(m.name==='bone'){m.roughness=.29;m.metalness=.16;m.envMapIntensity=.54;m.color.set(0xffedc4)}
    else if(m.name==='meniscus')m.color.set(0x00767c)
    else if(m.name==='cartilage')m.color.set(0x96d8de)
    else if(m.name==='ligament'){m.color.set(o.name==='acl'?0xffce81:0xe9f9ff);m.emissive.set(o.name==='acl'?0x5a2a05:0x233d4d)}
    else return
    m.onBeforeCompile=project
  })
  return lip
}

// Each batch is fetched together, then uploaded, compiled and drawn once out of sight, one small piece a frame.
export function platforms({scene,camera,renderer,post,loader,stock,U,length,still}){
  const installed=[],frame=()=>new Promise(r=>requestAnimationFrame(r))
  const install=(gltf,[name,x,y,z,scale,yaw])=>{
    const model=gltf.scene
    model.position.set(x,y,z);model.scale.setScalar(scale);model.rotation.y=yaw
    finish(model)
    if(name!=='jointlens')stock.shade(model,name==='pony'?.032:.144,6.35,name==='pony'?6.35:3.74)
    const coat=(part,properties)=>{
      model.getObjectByName(part).traverse(o=>{
        if(!o.isMesh)return
        const m=o.material=o.material.clone()
        m.setValues(properties)
      })
    }
    if(late.has(name))model.traverse(o=>{
      if(!o.isMesh||o.material.name!=='bulbs')return
      o.material.color.set(0xe98918)
      o.material.emissive.set(0xff8408)
      o.material.emissiveIntensity=1.36
    })
    if(name==='unyoke'||name==='trustme'){
      model.scale.x*=name==='unyoke'?1.145:1.101
      coat('sandstone',{color:0xbba994,envMapIntensity:.35,roughness:1})
      if(name==='unyoke'){
        for(const part of ['Girder','Trolley']){
          coat(part,{color:0xffe691,emissive:0xff5300,emissiveIntensity:.132,envMapIntensity:.41,clearcoat:.32,clearcoatRoughness:.22})
        }
        for(const part of ['UsedFreshVan','UsedServerRacks','UsedPorcelainRoof'])coat(part,{color:0x88868b,envMapIntensity:.22})
        coat('FreshVan',{emissive:0xff5300,emissiveIntensity:.095,envMapIntensity:.41})
        coat('PorcelainRoof',{color:0xe8cda3,envMapIntensity:.35})
        model.getObjectByName('StatusLights').traverse(o=>{
          if(o.isMesh)o.material.onBeforeCompile=shader=>{
            shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',
              'totalEmissiveRadiance=diffuseColor.rgb*2.35;')
          }
        })
        coat('LiftingClamps',{emissive:0xfd8906,emissiveIntensity:.29})
        coat('Falls',{emissive:0xffdfbb,emissiveIntensity:.76})
        for(const s of [-1,1])stock.glow(model,s*2.09,4.37,.321,.8,.42)
      }else{
        const plum={roughnessMap:null,roughness:.71,
          clearcoat:.09,clearcoatRoughness:.65,envMapIntensity:.51}
        coat('SpeakingTube',{...plum,normalMap:null,color:0xbdb6d9,emissive:0x5d3193,emissiveIntensity:.047})
        coat('VioletCasting',{...plum,color:0xb4afd9,emissive:0x503284,emissiveIntensity:.069})
        coat('Bezel',{color:0xffc66c,envMapIntensity:1.18})
        coat('IvoryDial',{envMapIntensity:.32})
        for(const s of [-1,1])stock.glow(model,s*2.17,1.692,.263,1.09,.55)
      }
    }
    const scan={value:-.115}
    if(name==='jointlens'){
      for(const s of [-1,1])stock.glow(model,s*2.307,4.14,.795,1.08,.46)
      coat('CastBridge',{color:0x94b8ec,clearcoat:.23,clearcoatRoughness:.28,envMapIntensity:.37})
      coat('Hood',{roughness:1,envMapIntensity:.71})
      coat('Crystal',{opacity:.09,envMapIntensity:.47})
      const lip=signalOptics(model)
      // Sweep a single illuminated line over the face of the glass.
      // The line comes to rest on a warm point by the joint.
      model.getObjectByName('Crystal').traverse(o=>{
        if(!o.isMesh)return
        o.material.onBeforeCompile=shader=>{
          shader.uniforms.scan=scan
          shader.uniforms.lip={value:lip}
          shader.vertexShader='varying vec3 pointOnGlass;\n'+shader.vertexShader.replace('#include <project_vertex>',`
            #include <project_vertex>
            pointOnGlass=(modelMatrix*vec4(transformed,1.)).xyz;`)
          shader.fragmentShader='varying vec3 pointOnGlass;uniform vec4 lip;uniform float scan;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
            #include <opaque_fragment>
            vec2 p=(pointOnGlass.xy-lip.xy)/lip.w;
            float line=1.-smoothstep(.005,.016,abs(p.y-scan));
            float r=distance(p,vec2(.249,-.115));
            float mark=1.-smoothstep(.033,.055,r);
            float glow=.46*(1.-smoothstep(.02,.144,r));
            gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.,1.45,1.52),line);
            gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(2.,.224,.013),max(mark,glow));
            gl_FragColor.a=max(gl_FragColor.a,max(line,max(mark,glow)));`)
        }
      })
      // A dark teal reflector under the glass. Shade by radial distance across
      // the back plate so the spokes of the turned cap never show.
      model.getObjectByName('Reflector').traverse(o=>{
        if(!o.isMesh)return
        o.material=new T.ShaderMaterial({
          side:T.DoubleSide,uniforms:{lip:{value:lip}},
          vertexShader:`varying vec3 surface;
          void main(){surface=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
          fragmentShader:`uniform vec4 lip;varying vec3 surface;
          void main(){
            vec3 ray=cameraPosition-surface;
            vec2 glass=surface.xy+ray.xy*((lip.z-surface.z)/max(.001,ray.z));
            float r=distance(glass,lip.xy)/lip.w;
            vec3 c=mix(vec3(.001,.029,.048),vec3(.009,.122,.147),smoothstep(.16,.91,r));
            c+=vec3(.074,.224,.251)*pow(smoothstep(.872,1.,r),4.);
            gl_FragColor=vec4(c,1.);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`
        })
      })
      model.getObjectByName('LightGuide').traverse(child=>{
        if(!child.isMesh)return
        child.material=child.material.clone()
        child.material.emissive.set(0x6daaa5)
      })
    }
    if(name==='budgie'){
      for(const s of [-1,1])stock.glow(model,s*1.585,2.54,.715,1.02)
      stock.glow(model,-1.217,1.076,1.132,.55)
    }
    if(name==='sudoku'){
      // Suspend the bell ahead of the lining and raise the sliding key
      // off its brass track, including the final part of its stroke.
      const bell=model.getObjectByName('bell')
      bell.position.z+=.208
      bell.scale.multiplyScalar(.896)
      for(const a of gltf.animations)for(const track of a.tracks)
        if(track.name==='SudokuSlide.position')for(let i=2;i<track.values.length;i+=3)track.values[i]+=.055
      for(const s of [-1,1])stock.glow(model,s*1.936,3.655,.71,1.12)
    }
    if(name==='pony'){
      model.getObjectByName('spindle').position.z-=.491
      for(const leaf of ['gateL','gateR'])model.getObjectByName(leaf).position.y+=.091
      for(const s of [-1,1])stock.glow(model,s*.985,3.411,.932,.79,.32)
    }
    const mixer=new T.AnimationMixer(model)
    const actions=Object.fromEntries(gltf.animations.map(clip=>{
      const a=mixer.clipAction(clip).play();a.paused=true;return [clip.name,a]
    }))
    const textures=new Set()
    model.traverse(o=>{if(o.material)for(const v of Object.values(o.material))if(v?.isTexture)textures.add(v)})
    const hinge=model.getObjectByName('CrankHinge')
    let guide
    model.getObjectByName('LightGuide')?.traverse(o=>{if(o.isMesh)guide=o.material})
    return {name,model,actions,mixer,textures:[...textures],age:0,hinge,guide,scan,fade:platformFade(model)}
  }
  // at(): where the train is. calm(): the still picture is up, or nobody is travelling.
  // Whoever travels fast never gives a quiet moment: a station that is due soon goes on in small steps.
  const asked=new Set()
  async function prepare(at,calm,batch){
    const loads=new Map(),ready=[]
    const away=([name])=>Math.abs(U[name]-at())*length
    const due=()=>[...loads.keys()].some(spec=>away(spec)<dueMetres)
    const quiet=async()=>{do{await frame();if(renderer.getContext().isContextLost())throw Error('picture lost')}while(!calm()&&!due())}
    // the same kind of picture as the real one, so the programs made here are the ones used later
    const probe=new T.WebGLRenderTarget(8,8,{type:T.HalfFloatType,samples:4}),like=()=>post.target?probe:null
    const compile=async(root)=>{renderer.setRenderTarget(like());const done=renderer.compileAsync(root,camera,scene);renderer.setRenderTarget(null);await done}
    for(const spec of stations){
      const [name]=spec
      if(asked.has(name)||batch==='opening'&&late.has(name)&&away(spec)>=dueMetres/3)continue
      asked.add(name)
      loads.set(spec,early(`./assets/${name}.glb?v=6`).then(async b=>{
        if(batch==='late')await quiet()
        return loader.parseAsync(b,'')
      }).then(gltf=>ready.push([spec,gltf]),e=>{loads.delete(spec);console.error('Station load failed',name,e)}))
    }
    if(batch!=='late')await compile(scene)
    while(loads.size){
      if(!ready.length){await Promise.race(loads.values());continue}
      const [spec,gltf]=ready.sort(([a],[b])=>away(a)-away(b)).shift()
      try{
        if(batch==='late')await quiet()
        const job=install(gltf,spec)
        for(const t of job.textures){await quiet();renderer.initTexture(t)}
        // a late one material by material: all its programs together take several frames
        const parts=new Map();if(batch==='late')job.model.traverse(o=>{if(o.isMesh)parts.set(o.material,o)});else parts.set(0,job.model)
        for(const part of parts.values()){await quiet();await compile(part)}
        await quiet()
        const others=scene.children.filter(o=>o.visible&&!o.isLight)
        const loose=[];job.model.traverse(o=>{if(o.frustumCulled){o.frustumCulled=false;loose.push(o)}})
        scene.add(job.model);for(const o of others)o.visible=false
        try{renderer.setRenderTarget(probe);renderer.render(scene,camera)}finally{renderer.setRenderTarget(null);for(const o of others)o.visible=true}
        for(const o of loose)o.frustumCulled=true
        job.model.visible=false
        installed.push(job)
      }catch(e){console.error('Station load failed',spec[0],e)}
      loads.delete(spec)
    }
    probe.dispose()
  }
  return {
    get ready(){return installed.length},has:name=>installed.some(job=>job.name===name),prepare,
    update(u,dt,boost,ambientDt=dt,covered=null){
      for(const job of installed){
        const {name,model,mixer,actions}=job
        const dist=Math.abs(U[name]-u)*length
        model.visible=dist<rangeMetres
        if(!model.visible){job.age=0;continue}
        // Match the resting picture on the first frame after a late
        // download. A subsequent visit replays the exchange as usual.
        if(covered===name&&job.shown===undefined){
          job.shown=1
          job.age=late.has(name)?4:actions.Answer?1.75:0
        }
        job.shown=still?1:Math.min(1,(job.shown??0)+ambientDt/.6)
        job.fade.value=Math.max(1-job.shown,T.MathUtils.smoothstep(dist,rangeMetres-6,rangeMetres))
        const act=1-T.MathUtils.smoothstep(dist,.22,9.57)
        if(!still){
          if(!late.has(name))job.age+=ambientDt*(.27+.73*act+boost*.75)
          else if(dist<1.46||job.age)job.age=Math.min(4,job.age+ambientDt)
        }
        for(const [clip,a] of Object.entries(actions)){
          const d=a.getClip().duration
          if(clip==='Exchange'){a.time=still?88/24:Math.min(job.age,88/24);continue}
          if(clip==='Layers'){a.time=still?0:Math.min(job.age*1.1,d-.001);continue}
          if(clip==='Listen'){a.time=still?77/24:Math.min(job.age,77/24);continue}
          a.time=clip==='Crossing'?act*1.39:clip==='Answer'?(still?3:wrap(job.age+1.25,d)):wrap(job.age,d)
        }
        mixer.update(0)
        if(job.hinge){
          // The local driving rod moves 94 mm each side of its bearing.
          // The seated knee is at 40 degrees. Add at most three degrees.
          job.hinge.rotation.x=still?0:-.026*(1+stock.crank)*act
          job.scan.value=still?-.115:.76-.875*T.MathUtils.smoothstep(job.age,.12,2.52)
          job.guide.emissiveIntensity=.18+act*.49
        }
      }
    }
  }
}
