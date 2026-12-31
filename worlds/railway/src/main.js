import {extra} from './sidings.js';
import { early } from '../../shared/early.js';
import { createBoard } from './board.js';
import { createSteam, createVeil } from './steam.js';
import { createRide } from './ride.js';
import * as THREE from 'three';
import {lean} from '../../shared/lean.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { eveningLight } from './evening.js';
import { valley } from './valley.js';
import { rollingStock, platforms, villageViews } from './models.js';
import { sound } from './sound.js';
import { pace } from '../../shared/pace.js';
lean(THREE.Object3D)

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let ride = null;
const FINE_POINTER = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const canvas = document.getElementById('scene-canvas');
const worldEl = document.getElementById('world');
const mainEl = document.getElementById('main-content');
const posterImg = document.getElementById('poster-img');
const btnBell = document.getElementById('btn-bell');
const btnSound = document.getElementById('btn-sound');
const iconSoundOff = document.getElementById('icon-sound-off');
const iconSoundOn = document.getElementById('icon-sound-on');
const worldControls = document.querySelector('.world-controls');
const btnTilt = document.getElementById('btn-tilt');

// ============================================================================
// 1. OPTIONAL WEB AUDIO SYNTHESIZED BRASS RAILWAY BELL (STRICTLY OFF BY DEFAULT)
// ============================================================================
function setSound(on) {
  sound.set(on);
  btnSound.setAttribute('aria-pressed', String(on));
  // An SVG has no `hidden` property, only the attribute.
  iconSoundOff.toggleAttribute('hidden', on);
  iconSoundOn.toggleAttribute('hidden', !on);
}
btnSound.hidden = !sound.able;
btnSound.addEventListener('click', () => {
  setSound(!sound.on);
  sound.soon(kit => kit.whistle());
});
// The bell sounds from the first tap on; the train joins in once it is there.
let answerBell = () => {};
function ringBell() {
  sound.soon(kit => kit.bell());
  answerBell();
  btnBell.classList.remove('is-ringing');
  void btnBell.offsetWidth;
  btnBell.classList.add('is-ringing');
}
btnBell.addEventListener('click', () => {
  if (!sound.on) setSound(true);
  ringBell();
});

// Hide floating world controls quietly once the calm bottom directory enters view
if ('IntersectionObserver' in window && worldControls) {
  const dirEl = document.getElementById('directory');
  if (dirEl) {
    new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          worldControls.classList.toggle('is-quiet', e.isIntersecting);
        }
      },
      { threshold: 0.08 }
    ).observe(dirEl);
  }
}

// ============================================================================
// 2. QUATERNION TILT-WINDOW SENSOR (ATLAS.md SPEC) + MOUSE / IDLE FALLBACK
// ============================================================================
const tilt = {
  // Raw sensor quaternion targets (W3C deviceorientation)
  hasSensor: false,
  sensorInitialized: false,
  qSensor: new THREE.Quaternion(),
  qTarget: new THREE.Quaternion(),
  qRest: new THREE.Quaternion(),
  qDelta: new THREE.Quaternion(),
  eulerTmp: new THREE.Euler(),
  // Smoothed normalized output in [-1, 1]
  targetX: 0,
  targetY: 0,
  x: 0,
  y: 0,
  // Mouse input on desktop
  mouseActive: false,
  mouseX: 0,
  mouseY: 0,
};

const _zee = new THREE.Vector3(0, 0, 1);
const _eulerZXY = new THREE.Euler();
const _q0 = new THREE.Quaternion();
const _q1 = new THREE.Quaternion(-Math.sqrt(0.5), 0, 0, Math.sqrt(0.5)); // -PI/2 around X

function deviceOrientationToQuaternion(alphaDeg, betaDeg, gammaDeg, screenDeg, outQuat) {
  const alpha = THREE.MathUtils.degToRad(alphaDeg || 0);
  const beta = THREE.MathUtils.degToRad(betaDeg || 0);
  const gamma = THREE.MathUtils.degToRad(gammaDeg || 0);
  const orient = THREE.MathUtils.degToRad(screenDeg || 0);
  _eulerZXY.set(beta, alpha, -gamma, 'YXZ');
  outQuat.setFromEuler(_eulerZXY);
  outQuat.multiply(_q1);
  outQuat.multiply(_q0.setFromAxisAngle(_zee, -orient));
  return outQuat;
}

function getScreenAngle() {
  if (window.screen && window.screen.orientation && typeof window.screen.orientation.angle === 'number') {
    return window.screen.orientation.angle;
  }
  return typeof window.orientation === 'number' ? window.orientation : 0;
}

function onDeviceOrientation(e) {
  if (REDUCED_MOTION) return;
  if (e.beta === null && e.gamma === null && e.alpha === null) return;
  const alpha = e.alpha ?? 0;
  const beta = e.beta ?? 60;
  const gamma = e.gamma ?? 0;
  const scr = getScreenAngle();
  deviceOrientationToQuaternion(alpha, beta, gamma, scr, tilt.qSensor);

  if (!tilt.sensorInitialized) {
    tilt.sensorInitialized = true;
    tilt.qTarget.copy(tilt.qSensor);
    // If initial sample is neutral-ish (< 10 deg roll), adopt it as exact resting pose;
    // otherwise seed resting pose from upright-zero gamma so immediate synthetic test tilts show full parallax!
    if (Math.abs(gamma) < 10) {
      tilt.qRest.copy(tilt.qSensor);
    } else {
      deviceOrientationToQuaternion(alpha, beta, 0, scr, tilt.qRest);
    }
  }
  tilt.hasSensor = true;
}

// Permission UI: ONLY show "Tilt to look around" on iOS where requestPermission() is required
const needsTiltPermission =
  !REDUCED_MOTION &&
  typeof window.DeviceOrientationEvent !== 'undefined' &&
  typeof window.DeviceOrientationEvent.requestPermission === 'function';

if (needsTiltPermission) {
  btnTilt.hidden = false;
  btnTilt.addEventListener('click', async () => {
    try {
      const res = await window.DeviceOrientationEvent.requestPermission();
      if (res === 'granted') {
        window.addEventListener('deviceorientation', onDeviceOrientation, true);
      }
    } catch {
      // Quietly degrade if blocked or non-HTTPS
    }
    btnTilt.hidden = true;
    sizeBoard();
  });
} else if (!REDUCED_MOTION && typeof window.DeviceOrientationEvent !== 'undefined') {
  // Android & browsers without explicit permission start listening automatically
  window.addEventListener('deviceorientation', onDeviceOrientation, true);
}

// Desktop mouse parallax feeds the exact same damped tilt channel
if (!REDUCED_MOTION && FINE_POINTER) {
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      tilt.mouseActive = true;
      tilt.mouseX = ((e.clientX / Math.max(1, window.innerWidth)) - 0.5) * 2;
      tilt.mouseY = ((e.clientY / Math.max(1, window.innerHeight)) - 0.5) * 2;
    },
    { passive: true }
  );
}

function updateTilt(dt, elapsed, calm) {
  if (REDUCED_MOTION) {
    tilt.x = 0;
    tilt.y = 0;
    return;
  }

  if (tilt.hasSensor) {
    // Exact ATLAS.md dual-exponential quaternion delta (fast target, slow resting pose -> zero drift!)
    const kFast = 1 - Math.exp(-10 * dt);
    const kSlow = 1 - Math.exp(-0.9 * dt);
    tilt.qTarget.slerp(tilt.qSensor, kFast);
    tilt.qRest.slerp(tilt.qTarget, kSlow);
    tilt.qDelta.copy(tilt.qRest).invert().multiply(tilt.qTarget);
    tilt.eulerTmp.setFromQuaternion(tilt.qDelta, 'YXZ');

    // Combine yaw & roll gently into horizontal lean, pitch into vertical lean
    const rawX = (tilt.eulerTmp.y * 0.85 - tilt.eulerTmp.z * 0.65) * 2.8;
    const rawY = tilt.eulerTmp.x * 2.6;
    tilt.targetX = Math.tanh(rawX);
    tilt.targetY = Math.tanh(rawY);
  } else if (tilt.mouseActive) {
    tilt.targetX = THREE.MathUtils.clamp(tilt.mouseX, -1, 1);
    tilt.targetY = THREE.MathUtils.clamp(tilt.mouseY, -1, 1);
  } else {
    if (calm) return;
    // Gentle slow breathing drift when no sensor or mouse moved yet
    tilt.targetX = Math.sin(elapsed * 0.42) * 0.14;
    tilt.targetY = Math.cos(elapsed * 0.31) * 0.08;
  }

  // Heavy, liquid soft damping — never shaky!
  const kSmooth = 1 - Math.exp(-6.2 * dt);
  tilt.x += (tilt.targetX - tilt.x) * kSmooth;
  tilt.y += (tilt.targetY - tilt.y) * kSmooth;
}

const BOARD = [
  ['VITALII', 'YEHOROV'], ['SAMSONOS', '2010 - 2017'], ['OMNIVALOR', '2017 - 2019'], ['CLEARMOVE', '2019 - 2021'], ['ONTHEWAY', '2021 - 2023'], ['TOOLSENSE', '2023 - NOW'],
  ['UNYOKE', 'CI RUNNERS'], ['BUDGIE', 'MONEY APP'], ['SUUUDOKUUU', 'SUDOKU GAME'], ['PONY GARDEN', 'AGES 4 TO 7'],
  ['JOINTLENS', '2ND OPINION'], ['TRUST ME', 'TRUE OR NOT'],
  ['PLAN ONCE', 'STEP 1 OF 3'], ['FAN OUT', 'STEP 2 OF 3'], ['JUDGE HARD', 'STEP 3 OF 3'], ['41,327', 'IN ONE YEAR'], ['WRITE TO ME', 'LAST STOP'],
];
const board = createBoard(document.getElementById('board'), { still: () => REDUCED_MOTION, onTick: () => sound.kit?.flap() });
const still=document.getElementById('project-still');
let stops,firstFrameRendered=false,fallback=false,decoded=false,blend=0;

function hideStill(){
  still.hidden=true;
  canvas.style.opacity=canvas.style.zIndex='';
}
// Start fetching on selection. A previous station's decode may finish
// after another swipe, so only the current address can reveal a picture.
function selectStill(i){
  const project=projects[i-6];
  if(!project||(!fallback&&stops?.has(project.name))){
    if(still.hasAttribute('src')){
      hideStill();
      still.removeAttribute('src');
      decoded=false;
    }
    return;
  }
  const w=worldEl.clientWidth,over=parseFloat(getComputedStyle(worldEl).getPropertyValue('--over'))||0;
  const h=worldEl.clientHeight-2*over,phone=w<h;
  const path=`./assets/still-${project.name}${phone?'-phone':'-desk'}.webp?v=3`;
  if(path!==still.getAttribute('src')){
    hideStill();
    decoded=false;
    still.src=path;
    still.decode().then(()=>{if(still.getAttribute('src')===path)decoded=true;}).catch(()=>{});
  }
  const {scale,pan,focus}=(phone?framePhone:frameDesk)(w,h)[i];
  const [cx,cy,zoom]=phone?project.phone:project.desk,k=scale/zoom;
  Object.assign(still.style,{width:(phone?402:1440)*k+'px',left:w/2+pan-cx*k+'px',top:focus+over-cy*k+'px',transform:'none'});
}
function coverGap(resting,dt){
  if(!decoded)return;
  if(resting&&(fallback||!firstFrameRendered||!stops.has(projects[ride.active-6].name))){
    if(still.hidden){
      still.hidden=false;
      canvas.style.zIndex='4';
      canvas.style.opacity='0';
      blend=0;
    }
  }else if(!still.hidden){
    // Dissolve over the same pose, but leave immediately on departure.
    if(resting&&!REDUCED_MOTION){
      blend=Math.min(1,blend+dt/.36);
      canvas.style.opacity=String(THREE.MathUtils.smoothstep(blend,0,1));
      if(blend<1)return;
    }
    hideStill();
  }
}
function useStills(){
  if(fallback)return;
  fallback=true;
  captions.forEach(c=>c.classList.remove('approaching'));
  document.documentElement.classList.add('flat');
  selectStill(ride.active);
}
ride = createRide({ still: () => REDUCED_MOTION, onStop: i => {
  board.set(BOARD[i]);
  selectStill(i);
} });
// The stop and its caption describe the same point on the line. Measure
// against the real legs because taller screens cap their height at 640px.
const legs = [...document.querySelectorAll('.leg')];
const captions = [...document.querySelectorAll('.cap')];
// Capture centres and zoom (checks/six.mjs, 402 × 714 and 1440 × 900)
// alongside the live phone and desktop outlines measured below.
const projects = [
  {name:'unyoke',    phone:[201,297.81,.60336],   desk:[941.61,436.43,1.4148],   vertical:[117,660],wide:[-15,519,98,679]},
  {name:'budgie',    phone:[201,296.83,.89336],   desk:[955,398.14,1.3565],      vertical:[196,584],wide:[-61,532,160,657]},
  {name:'sudoku',    phone:[201,286.57,.81944],   desk:[997.56,374.86,1.41124],  vertical:[194,617],wide:[-81,489,147,699]},
  {name:'pony',      phone:[201,283.58,.79138],   desk:[1036.86,355.93,1.37505], vertical:[192,630],wide:[-117,468,157,720]},
  {name:'jointlens', phone:[184.24,345.74,.76181],desk:[867.69,497.97,1.47541],  vertical:[104,559],wide:[94,506,91,600]},
  {name:'trustme',   phone:[209.32,314.73,.59460],desk:[916.70,459.58,1.33876],  vertical:[85,636], wide:[2,545,66,680]},
];
// Projected outline of the opaque train at 714px and a 44° vertical lens.
// Includes both vehicles and the limits of tilt. At the six project stops
// the upper edge also includes the station canopy or clock.
const phoneBounds = [
  [244,425], [339,528], [334,492], [337,508], [331,489], [331,505],
  ...projects.map(p=>p.vertical), [333,582], [346,542], [342,538],
  // The clock starts at 219. The swinging post-office bell reaches +209.
  [210,582], [249,499],
];
// Occupied rectangle at 714px and 44 degrees, all nine combinations of
// vertical and lateral tilt (checks/sweep.mjs desk). Leave the left column
// to the departure board, live text and controls, even on a short screen.
const wideBounds = [
  [-40,491,230,495],[72,460,335,537],[53,488,326,507],
  [68,482,335,516],[80,483,324,513],[76,504,328,527],
  ...projects.map(p=>p.wide),
  [22,433,324,570],[-3,446,346,549],[-28,482,352,573],
  [50,491,352,587],[85,434,367,513],
];
function framePhone(w,h) {
  // The scene bleeds to 100lvh while the entire ride fits in 100svh.
  // Read actual caption wrapping, safe areas and the iOS permission row.
  const origin = document.querySelector('.ride').getBoundingClientRect().top;
  const top = document.getElementById('board').getBoundingClientRect().bottom - origin + 12;
  const floor = document.querySelector('.caps').getBoundingClientRect().bottom - origin;
  return phoneBounds.map(([lo,hi],i) => {
    const bottom = floor - captions[i].offsetHeight - 14;
    const project = i >= 6 && i <= 11;
    const preferred = i === 0 ? w/343 : project ? Math.min(1.05,w/349) : Math.min(w/336,h/680);
    // As on the original three platforms, centre the attraction and
    // allow the rear of the tender to extend past the left edge.
    const bounds = {6:[476,267],10:[390,173],11:[480,254],15:[438,201]}[i];
    const gutter=i===10||i===11?18:7;
    const widthLimit = bounds ? (w-2*gutter)/bounds[0] : Infinity;
    const scale = Math.max(.18,Math.min(preferred,widthLimit,(bottom-top)/(hi-lo)));
    const min = top + scale*(357-lo), max = bottom + scale*(357-hi);
    const focus = project || i===0 || i===15 ? (min+max)/2 : THREE.MathUtils.clamp(h*.455,min,max);
    const left=bounds?.[1]??0;
    const pan=i===10||i===11||i===15 ? (left-bounds[0]*.5)*scale : Math.max(0,7+left*scale-w*.5);
    const lower=i===6||i===10||i===11 ? Math.min(9,Math.max(0,max-focus)) : 0;
    return {scale,focus:focus+lower,pan};
  });
}
function frameDesk(w,h){
  const start=Math.max(document.getElementById('board').getBoundingClientRect().right,
    document.getElementById('route').getBoundingClientRect().right,
    ...captions.map(c=>c.getBoundingClientRect().right))+14;
  const end=w-Math.max(14,.025*w);
  return wideBounds.map(([left,right,top,bottom],i)=>{
    const scale=Math.max(.15,Math.min(h/(i===0?564:610),(end-start)/(right-left),(h-78)/(bottom-top)));
    const center=THREE.MathUtils.clamp(.704*w,start+scale*(right-left)*.5,end-scale*(right-left)*.5);
    const pan=center-w*.5-scale*((left+right)*.5-201);
    const lower=i===6||i===10||i===11;
    const focus=h*.5+(projects[i-6]?(lower?Math.min(31,h*.073):18)-scale*((top+bottom)*.5-357):0);
    return {scale,pan,focus};
  });
}
function alignPoster(){
  const {clientWidth:w,clientHeight:h}=posterImg.parentElement;
  if(matchMedia(posterImg.previousElementSibling.media).matches){posterImg.removeAttribute('style');return;}
  // The wide phone negative was captured with the 44° reference projection.
  const {scale,focus}=framePhone(w,h)[0];
  const width=624*scale;
  Object.assign(posterImg.style,{width:width+'px',height:(1140*scale)+'px',left:((w-width)/2)+'px',top:(focus-450*scale)+'px'});
}
function sizeBoard() {
  board.resize(); board.update(0); ride.measure(); ride.update();
  alignPoster();
  if(still.hasAttribute('src'))selectStill(ride.active);
  const positions = legs.map(leg => leg.offsetTop / window.innerHeight);
  captions.forEach((cap, i) => {
    for (const element of [legs[i], cap]) {
      element.dataset.scene = cap.getAttribute('aria-label');
      element.style.setProperty('--start', positions[i]);
      element.style.setProperty('--end', positions[i]);
    }
  });
}
sizeBoard();
document.fonts.ready.then(sizeBoard);
window.addEventListener('resize', sizeBoard, { passive: true });
let uiThen = performance.now();
function uiFrame(now) {
  const dt = Math.min(0.05, (now - uiThen) / 1000); uiThen = now;
  ride.update(); board.update(dt);
  if(fallback||!firstFrameRendered)coverGap(true,dt);
  requestAnimationFrame(uiFrame);
}
requestAnimationFrame(uiFrame);

// ============================================================================
// 4. PAINTERLY SUNSET PEACH-AGAINST-SLATE SKY DOME SHADER (ATLAS-INSPIRED!)
// ============================================================================
function createPainterlySkyDome() {
  const geo = new THREE.SphereGeometry(235, 36, 24);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uTime: { value: 0 },
      uTilt: { value: new THREE.Vector2(0, 0) },
      uTopColor: { value: new THREE.Color('#4d6b85') },
      uMidColor: { value: new THREE.Color('#869eb2') },
      uHorizonColor: { value: new THREE.Color('#e8be9c') },
      uCloudLit: { value: new THREE.Color('#f7d5b4') },
      uCloudShade: { value: new THREE.Color('#777c96') },
      uSunDir: { value: new THREE.Vector3(-0.32, 0.23, -0.92).normalize() },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec2 uTilt;
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uCloudLit;
      uniform vec3 uCloudShade;
      uniform vec3 uSunDir;
      varying vec3 vWorldDir;

      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
        for (int i = 0; i < 5; i++) {
          v += a * noise(p);
          p = rot * p * 2.04 + vec2(1.7, 9.2);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y, -0.1, 1.0);

        // Rich alpine sunset sky gradient: slate zenith -> misty blue -> warm sunset peach horizon
        vec3 sky = mix(uHorizonColor, uMidColor, smoothstep(-0.02, 0.24, h));
        sky = mix(sky, uTopColor, smoothstep(0.20, 0.72, h));

        // Painterly oil-brushstroke clouds (domain-warped directional streaks!)
        if (dir.y > -0.04) {
          vec2 uv = dir.xz / (max(0.11, dir.y + 0.16));
          uv *= 0.52;
          uv += vec2(uTime * 0.008 + uTilt.x * 0.03, uTilt.y * 0.015);

          // Brushstroke domain warp
          vec2 warp = vec2(
            fbm(uv * 1.4 + vec2(2.3, 1.1)),
            fbm(uv * 1.4 + vec2(5.8, 3.4))
          );
          float brush = fbm(uv * vec2(1.6, 2.3) + (warp - 0.5) * 1.35);
          // Fine oil-canvas bristle micro-variation
          float bristle = noise(uv * vec2(14.0, 4.5) + warp * 2.2);
          float cloudDensity = smoothstep(0.42, 0.78, brush + (bristle - 0.5) * 0.14);
          // Fade clouds cleanly near extreme horizon & keep zenith airy
          cloudDensity *= smoothstep(-0.02, 0.14, dir.y) * (1.0 - smoothstep(0.60, 0.94, dir.y));

          // Sunlit peach tops vs cool slate-lavender cloud bellies
          float sunAlign = clamp(dot(dir, uSunDir) * 0.5 + 0.5, 0.0, 1.0);
          float litFactor = smoothstep(0.32, 0.78, warp.y * 0.65 + sunAlign * 0.45 + (bristle - 0.5) * 0.18);
          vec3 cloudCol = mix(uCloudShade, uCloudLit, litFactor);
          sky = mix(sky, cloudCol, cloudDensity * 0.78);
        }

        // Subtle warm low sun atmospheric bloom
        float sunDot = max(dot(dir, uSunDir), 0.0);
        sky += vec3(1.0, 0.78, 0.54) * pow(sunDot, 12.0) * 0.28;
        sky += vec3(1.0, 0.90, 0.74) * pow(sunDot, 96.0) * 0.35;

        // Soft muted ground reflection below horizon
        if (dir.y < 0.0) {
          sky = mix(sky, uHorizonColor * 0.78, smoothstep(0.0, -0.15, dir.y));
        }

        gl_FragColor = vec4(sky, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  return { mesh: new THREE.Mesh(geo, mat), mat };
}

// ============================================================================
// 5. FAST 1-PASS MACRO TILT-SHIFT DOF + FILMIC VIGNETTE COMPOSITOR
// ============================================================================
function createMacroPost(renderer) {
  const postScene = new THREE.Scene();
  const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const postMat = new THREE.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: {
      tDiffuse: { value: null },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uFocusY: { value: 0.44 },
      uBlurStrength: { value: 1.0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse;
      uniform vec2 uResolution;
      uniform float uFocusY;
      uniform float uBlurStrength;
      varying vec2 vUv;

      void main() {
        // Vertical tilt-shift focal band (shifts dynamically with head tilt!)
        float dist = abs(vUv.y - uFocusY);
        // Stronger foreground blur below focal plane, gentler sky haze above!
        float fgBoost = vUv.y < uFocusY ? 1.45 : 0.72;
        float coc = smoothstep(0.14, 0.46, dist) * fgBoost * uBlurStrength;

        vec4 base = texture2D(tDiffuse, vUv);
        if (coc > 0.015) {
          vec2 px = (1.0 / uResolution) * (coc * 5.2);
          // 8-tap golden-angle Poisson macro bokeh disk (super fast on mobile GPU!)
          vec4 acc = base * 0.20;
          acc += texture2D(tDiffuse, vUv + px * vec2( 0.92,  0.38)) * 0.10;
          acc += texture2D(tDiffuse, vUv + px * vec2(-0.38,  0.92)) * 0.10;
          acc += texture2D(tDiffuse, vUv + px * vec2(-0.92, -0.38)) * 0.10;
          acc += texture2D(tDiffuse, vUv + px * vec2( 0.38, -0.92)) * 0.10;
          acc += texture2D(tDiffuse, vUv + px * vec2( 0.50, -0.50)) * 0.10;
          acc += texture2D(tDiffuse, vUv + px * vec2(-0.50,  0.50)) * 0.10;
          acc += texture2D(tDiffuse, vUv + px * vec2( 0.50,  0.50)) * 0.10;
          acc += texture2D(tDiffuse, vUv + px * vec2(-0.50, -0.50)) * 0.10;
          base = acc;
        }

        // Subtle warm optical macro lens vignette (keeps center luminous, edges filmic)
        vec2 centered = vUv - 0.5;
        float vig = 1.0 - dot(centered, centered) * 0.32;
        base.rgb *= vig;

        gl_FragColor = vec4(base.rgb, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });

  const tri = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat);
  postScene.add(tri);

  let rt = null;
  function resize(w, h, pr) {
    const rw = Math.max(1, Math.floor(w * pr));
    const rh = Math.max(1, Math.floor(h * pr));
    if (rt) rt.dispose();
    rt = new THREE.WebGLRenderTarget(rw, rh, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      samples: 4,
      type: THREE.HalfFloatType,
    });
    postMat.uniforms.uResolution.value.set(rw, rh);
  }

  return {
    postScene,
    postCam,
    postMat,
    resize,
    get target() { return rt; },
  };
}

// ============================================================================
// 6. EVENING SKY AND REFLECTION PALETTE
// ============================================================================
const dusk={
  top:new THREE.Color('#304f80'), mid:new THREE.Color('#b38699'),
  hor:new THREE.Color('#ffb976'), cLit:new THREE.Color('#ffd399'),
  cShd:new THREE.Color('#885e74'),
}
function sampleWeather(sky) {
  sky.uTopColor.value.copy(dusk.top);
  sky.uMidColor.value.copy(dusk.mid);
  sky.uHorizonColor.value.copy(dusk.hor);
  sky.uCloudLit.value.copy(dusk.cLit);
  sky.uCloudShade.value.copy(dusk.cShd);
}

// ============================================================================
// 7. MAIN THREE.JS MINIATURE WORLD INITIALIZATION
// ============================================================================
async function init() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
  } catch {
    // Graceful static poster fallback if WebGL is unavailable
    useStills();
    canvas.style.display = 'none';
    btnTilt.hidden = true;
    return;
  }

  // A phone short of memory takes the canvas away: back to the still picture.
  let isLost = false;
  canvas.addEventListener('webglcontextlost', () => {
    isLost = true;
    useStills();
    setSound(false);
    alignPoster();
    posterImg.parentElement.classList.remove('is-hidden');
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.14;

  const scene = new THREE.Scene();
  const fog = new THREE.FogExp2('#be8290', .014);
  scene.fog = fog;

  eveningLight(renderer,scene,dusk);

  // Painterly Sunset Sky Dome
  const skyDome = createPainterlySkyDome();
  scene.add(skyDome.mesh);

  // One directional golden-hour raking sun light + cool slate hemisphere bounce for dynamic PBR meshes
  // The valley has its own amber key and blue shadow colours baked per vertex.
  const sunLight = new THREE.DirectionalLight('#ffdaa5', 2.51);
  const sunBasePos = new THREE.Vector3(-28, 22, -45);
  sunLight.position.copy(sunBasePos);
  scene.add(sunLight);

  const hemiLight = new THREE.HemisphereLight('#c3ceff', '#986552', .96);
  scene.add(hemiLight);

  const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.15, 320);

  // Macro Tilt-Shift Post-Process
  const post = createMacroPost(renderer);
  const usePost = !REDUCED_MOTION;
  function computeMaxDpr(w, totalH) {
    const native = Math.min(window.devicePixelRatio || 1, 2);
    const pxCap = Math.sqrt(1800000 / Math.max(1, w * totalH));
    return Math.max(1, Math.min(native, pxCap));
  }

  const pixels = pace();
  let currentDpr = 0, drawnW = 0, drawnH = 0, sizeDue = true;

  let liftAt=[], panAt=[], shadeTop=.2;
  function handleResize() {
    const over = worldEl ? parseFloat(getComputedStyle(worldEl).getPropertyValue('--over')) || 0 : 0;
    const w = Math.max(1, worldEl ? worldEl.clientWidth : window.innerWidth);
    const totalH = Math.max(1, worldEl ? worldEl.clientHeight : window.innerHeight);
    const h = Math.max(1, totalH - 2 * over);
    shadeTop = (over + 252) / totalH;
    camera.aspect = w / h;
    const lift = w < h ? h * 0.045 : 0;
    camera.setViewOffset(w, h, w < h ? 0 : -w * (h < 560 ? 0.2 : 0.07), lift - over, w, h + 2 * over);
    const origin=document.querySelector('.ride').getBoundingClientRect().top;
    const floor=document.querySelector('.caps').getBoundingClientRect().bottom-origin;
    const ceiling=document.getElementById('board').getBoundingClientRect().bottom-origin;
    exhaustLimits=captions.map(c=>(floor-c.offsetHeight+over-7)/totalH);
    steam.bounds.x=(ceiling+over+4)/totalH;
    liftAt=camStops.map(()=>lift-over);
    panAt=camStops.map(()=>camera.view.offsetX);
    const phone=w<h;
    (phone?framePhone:frameDesk)(w,h).forEach(({scale,focus,pan},i)=>{
      const key=camStops.findIndex(c=>c.u===stopU[i]);
      const fov=2*Math.atan(Math.tan(22*Math.PI/180)*h/(714*scale));
      camStops[key][phone?'phoneFov':'deskFov']=fov*180/Math.PI;
      liftAt[key]=h*.5-focus-over;
      panAt[key]=-pan;
    });
    camera.updateProjectionMatrix();
    // Only a real change touches the canvas, and only in a frame that draws it again:
    // the captions and Safari's bars change the framing many times without changing its size.
    const dpr = computeMaxDpr(w, totalH) * pixels.scale;
    if (dpr === currentDpr && w === drawnW && totalH === drawnH) return;
    currentDpr = dpr; drawnW = w; drawnH = totalH;
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, totalH, false);
    if (usePost) post.resize(w, totalH, dpr);
  }
  const askResize = () => { sizeDue = true; };

  const gltfLoader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const [trackData,atlas,range,engine]=await Promise.all([
    trackPromise, new THREE.TextureLoader().loadAsync('./assets/valley.webp?v=5'),
    new THREE.TextureLoader().loadAsync('./assets/alpenglow.webp?v=5'), early('./assets/train.glb?v=6').then(b=>gltfLoader.parseAsync(b,'')),
  ]);
  const stock=rollingStock(scene,engine);
  const worldGroup=valley(trackData,atlas,range);
  scene.add(worldGroup);
  const updateBuildings=villageViews(worldGroup,trackData.namedU,trackData.totalLength);
  sampleWeather(skyDome.mat.uniforms);

  // Collect named dynamic hierarchy references
  const refs = {
    trainRoot:stock.trainRoot, trainBell:stock.trainBell, cabooseRoot:stock.cabooseRoot,
    careerSems: Array.from({ length: 5 }, (_, i) => worldGroup.getObjectByName(`CareerSem_${i}`)).filter(Boolean),
    fleetArms: Array.from({ length: 4 }, (_, i) => worldGroup.getObjectByName(`FleetArm_${i}`)).filter(Boolean),
    terminusBell: worldGroup.getObjectByName('TerminusBell'),
  };

  // Record base rotations/positions of animated mechanisms so every animation is 100% reversible
  const basePose = new Map();
  for (const obj of [
    refs.trainBell,
    refs.terminusBell, ...refs.careerSems, ...refs.fleetArms,
  ]) {
    if (obj) {
      basePose.set(obj, {
        pos: obj.position.clone(),
        rot: obj.rotation.clone(),
      });
    }
  }

  const steam = createSteam(scene);
  const veil = createVeil();
  const _sp = new THREE.Vector3(), _sv = new THREE.Vector3();
  let exhaustLimits=[], moving=false, idle=0, pulse=-1, spent=0;
  const rnd=a=>(Math.random()-.5)*a;
  function funnel(power,speed=0){
    _sp.set(rnd(.056),1.618,-1.094).applyMatrix4(stock.trainRoot.matrixWorld);
    _sv.set(rnd(.31),.81+power*.77+rnd(.25),.19+rnd(.21)+Math.min(.83,speed*.08)).applyQuaternion(stock.trainRoot.quaternion);
    steam.emit(_sp,_sv,{life:1.04+power*.31,from:.087,to:.38+power*.2,alpha:.52+power*.14,drag:.84});
  }
  function cylinders(power){
    for(const side of [-1,1]){
      _sp.set(side*.41,.287,-1.08+rnd(.07)).applyMatrix4(stock.trainRoot.matrixWorld);
      _sv.set(side*(.76+rnd(.3)),.19+Math.random()*.32,.23+power*.42).applyQuaternion(stock.trainRoot.quaternion);
      steam.emit(_sp,_sv,{life:.53+power*.26,from:.045,to:.19+power*.13,alpha:.43,drag:1.12});
    }
  }
  function makeSteam(dt,speed,calm){
    if(REDUCED_MOTION||calm)return;
    const i=ride.active;
    steam.bounds.y=exhaustLimits[i];
    stock.trainRoot.updateWorldMatrix(true,false);
    // Four exhaust beats per driver revolution. Faster than the eye can
    // resolve, skip beats rather than accumulating a cloud or a backlog.
    const beat=Math.floor(uCurrent*TOTAL_LEN*4/(Math.PI*.504));
    spent+=dt;
    if(!moving&&speed>.42){
      moving=true;funnel(1,speed);cylinders(1);spent=0;
    }else if(moving&&speed<.105){
      moving=false;idle=.83;cylinders(.56);funnel(.44);
    }else if(moving&&beat!==pulse&&spent>.072){
      funnel(.53+rnd(.43),speed);
      if(beat%4===0)cylinders(.21);
      spent=0;
    }else if(!moving&&(idle-=dt)<0){
      funnel(.18+rnd(.22));idle=.6+rnd(.43);
    }
    pulse=beat;
    const dist=Math.min(...projectU.map(u=>Math.abs(u-uCurrent)))*TOTAL_LEN;
    steam.update(dt,.48*(1-THREE.MathUtils.smoothstep(dist,.22,6.05)));
  }
  function whistle(){
    if(REDUCED_MOTION||document.documentElement.hasAttribute('data-calm'))return;
    stock.trainRoot.updateWorldMatrix(true,false);
    cylinders(.83);funnel(1);funnel(.52);
  }

  // Subtle drifting spring cherry-blossom petals over Pony Garden meadow (30 tiny instanced petals -> 1 draw call!)
  const petalCount = 34;
  const petalGeo = new THREE.PlaneGeometry(0.11, 0.08);
  const petalMat = new THREE.MeshBasicMaterial({ color: '#f7b2c4', side: THREE.DoubleSide, transparent: true, opacity: 0.82 });
  const petals = new THREE.InstancedMesh(petalGeo, petalMat, petalCount);
  const petalSeeds = Array.from({ length: petalCount }, (_, i) => ({
    x: 41.5 + extra(186) + (i * 0.73 % 9.5),
    y: 2.8 + (i * 0.41 % 3.2),
    z: -7.5 + (i * 0.89 % 9.0),
    phase: i * 1.37,
    speed: 0.35 + (i % 5) * 0.08,
  }));
  scene.add(petals);
  const _dummy = new THREE.Object3D();

  // ============================================================================
  // 8. CATMULL-ROM TRACK SAMPLER
  // ============================================================================
  const curvePts = trackData.points.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
  const trackCurve = new THREE.CatmullRomCurve3(curvePts, false, 'centripetal', 0.5);
  const U = trackData.namedU;
  stops=platforms({scene,camera,renderer,post,loader:gltfLoader,stock,U,length:trackData.totalLength,still:REDUCED_MOTION});
  const TOTAL_LEN = trackData.totalLength;
  const projectU = projects.map(p=>U[p.name]);

  const CABOOSE_DU = 2.142 / TOTAL_LEN;
  const _pA = new THREE.Vector3();
  const _pB = new THREE.Vector3();
  const _tan = new THREE.Vector3();
  const _right = new THREE.Vector3();
  const _up = new THREE.Vector3();
  const _worldUp = new THREE.Vector3(0, 1, 0);
  const _mat4 = new THREE.Matrix4();

  function placeCarOnSpline(obj, u, extraRoll = 0, extraY = 0) {
    if (!obj) return;
    const uc = THREE.MathUtils.clamp(u, 0.002, 0.998);
    trackCurve.getPoint(uc, _pA);
    trackCurve.getPoint(Math.min(0.999, uc + .33/TOTAL_LEN), _pB);
    _tan.subVectors(_pB, _pA).normalize();
    // In Blender local +Y was forward, +X right, +Z up; glTF Y-up export mapped local (X, Y, Z) -> (X, Z, -Y),
    // so local -Z is forward, +Y is up, +X is right!
    _right.crossVectors(_tan, _worldUp).normalize();
    _up.crossVectors(_right, _tan).normalize();

    // Basis columns: +X = right, +Y = up, +Z = -forward
    _mat4.makeBasis(_right, _up, _tan.clone().negate());
    obj.position.set(_pA.x, _pA.y + .074 + extraY, _pA.z);
    obj.quaternion.setFromRotationMatrix(_mat4);
    if (extraRoll !== 0) {
      obj.rotateZ(extraRoll);
    }
  }

  // Smooth camera stop interpolation (varying phone vs desktop framing cleanly!)
  const camStops = trackData.stops.map((s) => ({
    u: s.u,
    phoneEye: new THREE.Vector3(...s.phone.eye),
    phoneTgt: new THREE.Vector3(...s.phone.target),
    phoneFov: s.phone.fov,
    deskEye: new THREE.Vector3(...s.desktop.eye),
    deskTgt: new THREE.Vector3(...s.desktop.target),
    deskFov: s.desktop.fov,
  }));

  camStops[1].phoneEye.add(new THREE.Vector3(1.2, 0.9, 4.2));
  camStops[0].phoneTgt.y -= 1.15;
  camStops[0].phoneEye.add(new THREE.Vector3(0.9, 0.35, 1.5));
  // Frame the moving engine below the mechanism. The full clock and
  // canopy fit between the departure display and the project caption.
  for(const [i,x,y,z,dx,dy,dz] of [
    [U.budgie,17.75+extra(129),4.05,-3.22,-2.36,1.87,14.6],
    [U.sudoku,29.49+extra(155),4.46,-2.34,0.66,4.87,14.91],
    [U.pony,45.06+extra(186),4.13,-2.62,0.21,3.81,15.97],
  ]){
    const c=camStops.find(c=>c.u===i);
    c.phoneTgt.set(x,y,z);c.phoneEye.set(x+dx,y+dy,z+dz);
    c.deskTgt.set(x-1.42,y+.13,z);c.deskEye.set(x+dx*1.34,y+dy*.92,z+dz*.84);
  }
  // Look down across the shoulder of the line, leaving a ribbon of
  // hillside between the locomotive and the two station platforms.
  const signal=camStops.find(c=>c.u===U.jointlens);
  for(const eye of [signal.phoneEye,signal.deskEye])eye.y+=2.25;
  for(const target of [signal.phoneTgt,signal.deskTgt])target.y+=.67;
  const wide = camStops.findIndex((c) => Math.abs(c.u - U.viaductMid) < 1e-4);
  const crossing = trackData.semaphoresU.map((u, i) => {
    const at = trackCurve.getPoint(u);
    const dx=[-3.4,1.52,-2.61,2.684,-1.128][i];
    const eye=at.clone().add(new THREE.Vector3(dx,[2.43,1.37,2.44,1.17,2.125][i],[11.718,12.314,11.732,12.542,11.828][i]));
    const target=at.clone().add(new THREE.Vector3(-dx*.041,1.626,-1.05));
    return {u,phoneEye:eye,phoneTgt:target,phoneFov:42,deskEye:eye.clone().add(new THREE.Vector3(-1,.38,-1.1)),deskTgt:target.clone().add(new THREE.Vector3(-1.68,0,0)),deskFov:39};
  });
  camStops.splice(wide, 1, ...crossing);
  const yard = camStops.findIndex(c=>Math.abs(c.u-U.switchyard)<1e-4);
  function town(u,x,y,z,dx,dy,dz){
    x+=extra(300);
    const target=new THREE.Vector3(x,y,z),eye=target.clone().add(new THREE.Vector3(dx,dy,dz));
    return {u,phoneEye:eye,phoneTgt:target,phoneFov:43,deskEye:eye.clone().add(new THREE.Vector3(-.6,.46,-.53)),deskTgt:target.clone().add(new THREE.Vector3(-1.52,0,0)),deskFov:39};
  }
  camStops.splice(yard,2,
    town(U.plan,80.93,3.3,-1.18,-2.62,4.13,11.8),
    town(U.fan,83.211,3.578,-2.391,.87,2.251,13.43),
    town(U.judge,85.263,3.516,-3.15,3.891,2.605,11.52),
    town(U.github,92.557,3.921,-4.76,-2.62,1.531,12.049),
    town(U.terminus,94.849,4.241,-5.144,4.038,1.233,15.892)
  );


  const _camEye = new THREE.Vector3();
  const _camTgt = new THREE.Vector3();
  const _camFwd = new THREE.Vector3();
  const _camRight = new THREE.Vector3();
  const _camUp = new THREE.Vector3();

  function sampleCameraAt(u, isPhone) {
    // Let the lens and scale enter the phone frame before the engine
    // finishes coasting. Keep the train itself on the original clock.
    if(isPhone||camera.aspect>2){
      for(const stop of [U.jointlens,U.trustme]){
        const d=Math.abs(u-stop)*TOTAL_LEN;
        if(d<6)u=THREE.MathUtils.lerp(stop,u,THREE.MathUtils.smoothstep(d,1.85,6));
      }
    }
    let idx = 0;
    while (idx < camStops.length - 2 && u > camStops[idx + 1].u) idx++;
    const s0 = camStops[idx];
    const s1 = camStops[idx + 1];
    const span = Math.max(1e-5, s1.u - s0.u);
    const t = THREE.MathUtils.clamp((u - s0.u) / span, 0, 1);
    // Smoothstep easing between stops so camera sweeps feel like an oiled cinema crane!
    const k = t * t * (3 - 2 * t);

    const e0 = isPhone ? s0.phoneEye : s0.deskEye;
    const e1 = isPhone ? s1.phoneEye : s1.deskEye;
    const g0 = isPhone ? s0.phoneTgt : s0.deskTgt;
    const g1 = isPhone ? s1.phoneTgt : s1.deskTgt;
    const f0 = isPhone ? s0.phoneFov : s0.deskFov;
    const f1 = isPhone ? s1.phoneFov : s1.deskFov;

    camera.view.offsetX=THREE.MathUtils.lerp(panAt[idx],panAt[idx+1],k);
    camera.view.offsetY=THREE.MathUtils.lerp(liftAt[idx],liftAt[idx+1],k);
    _camEye.lerpVectors(e0, e1, k);
    _camTgt.lerpVectors(g0, g1, k);
    return THREE.MathUtils.lerp(f0, f1, k);
  }

  const stopU = [
    U.opening, ...trackData.semaphoresU, ...projectU,
    U.plan, U.fan, U.judge, U.github, U.terminus,
  ];
  function computeTargetU() {
    const p = ride.position();
    const i = Math.min(stopU.length - 2, Math.floor(p));
    return THREE.MathUtils.lerp(stopU[i], stopU[i + 1], THREE.MathUtils.smoothstep(p - i, 0.18, 0.82));
  }

  // ============================================================================
  // 10. TACTILE BRASS BELL SPRING & DIRECT CANVAS TAP ON THE TRAIN!
  // ============================================================================
  let bellAmp = 0;
  let bellPhase = 0;
  let mechanismBoost = 0;

  answerBell = () => {
    bellAmp = 1.0;
    bellPhase = 0;
    mechanismBoost = 1.0;
    whistle();
  };

  // Tap directly on the 3D train via main (since #stage has pointer-events: none!) without blocking scroll!
  const raycaster = new THREE.Raycaster();
  const tapNdc = new THREE.Vector2();
  let pointerDownPos = null;
  const tapTargetEl = mainEl || window;

  tapTargetEl.addEventListener(
    'pointerdown',
    (e) => {
      if (e.target && e.target.closest && e.target.closest('a, button, .directory')) {
        pointerDownPos = null;
        return;
      }
      pointerDownPos = { x: e.clientX, y: e.clientY, t: performance.now() };
    },
    { passive: true }
  );

  tapTargetEl.addEventListener(
    'pointerup',
    (e) => {
      if (!pointerDownPos) return;
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      const dtTap = performance.now() - pointerDownPos.t;
      pointerDownPos = null;
      if (dist > 14 || dtTap > 420) return;

      const rect = canvas.getBoundingClientRect();
      tapNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      tapNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(tapNdc, camera);
      const targets = [refs.trainRoot, refs.cabooseRoot, refs.terminusBell].filter(Boolean);
      const hits = raycaster.intersectObjects(targets, true);
      if (hits.length > 0) {
        ringBell();
      }
    },
    { passive: true }
  );

  // ============================================================================
  // 11. ANIMATION LOOP (60 FPS ADAPTIVE QUALITY + ALL WAKING MECHANISMS!)
  // ============================================================================
  handleResize();
  document.fonts.ready.then(askResize);
  // A granted or denied motion prompt can change the controls' row count.
  const captionSizer = new ResizeObserver(() => {
    if (!firstFrameRendered) alignPoster();
    askResize();
  });
  // Browser chrome can change the height available for captions without
  // changing their own intrinsic heights or the visual viewport width.
  captionSizer.observe(document.querySelector('.caps'));
  captionSizer.observe(worldEl);
  captions.forEach(c => captionSizer.observe(c));
  window.addEventListener('resize', askResize, { passive: true });

  let uCurrent = computeTargetU();
  let lastScroll=window.scrollY;
  let lastNow = performance.now();
  let elapsed = 0;
  let resting = false;
  let lastSceneTris = 0;
  let lastSceneCalls = 0;

  // Expose lightweight telemetry for verification & synthetic tests
  window.__MINIATURE_LINE__ = {
    getStats: () => ({
      triangles: lastSceneTris,
      drawCalls: lastSceneCalls,
      u: +uCurrent.toFixed(4),
      tiltX: +tilt.x.toFixed(3),
      tiltY: +tilt.y.toFixed(3),
      stop: ride.active, stations: stops.ready, dpr:currentDpr,
    }),
    ringBell,
    setTiltTest: (tx, ty) => {
      tilt.hasSensor = false;
      tilt.mouseActive = true;
      tilt.mouseX = tx;
      tilt.mouseY = ty;
    },
  };

  function renderFrame(now) {
    if (isLost) return;
    requestAnimationFrame(renderFrame);
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    // Hold only the ambient clock. Travel, input damping, arrival effects,
    // station warm-up and the split-flap board all run on real frame time.
    const calm = document.documentElement.hasAttribute('data-calm');
    const ambientDt = calm ? 0 : dt;
    elapsed += ambientDt;

    if (pixels.step(now, Math.abs(uCurrent - computeTargetU()) < .00015)) sizeDue = true;
    if (sizeDue) { sizeDue = false; handleResize(); }

    // 1. Critically-damped scroll easing (instant snap under reduced motion)
    const uTarget = computeTargetU();
    const prevU = uCurrent;
    if (REDUCED_MOTION) {
      uCurrent = uTarget;
    } else {
      const reach = (uTarget - uCurrent) * (1 - Math.exp(-5.2 * dt));
      const cap = dt * Math.max(16.49/TOTAL_LEN, Math.abs(uTarget - uCurrent) * 1.5);
      uCurrent += THREE.MathUtils.clamp(reach, -cap, cap);
      // Converge to one exact pose from either direction below pixel scale.
      if (Math.abs(uTarget - uCurrent) < 1e-6) uCurrent = uTarget;
    }

    // 2. Update quaternion tilt-window parallax
    if(!still.hidden)tilt.x=tilt.y=0;
    else updateTilt(dt, elapsed, calm);

    // 3. Bell spring oscillation (under-damped playful bounce!)
    let bellSwing = 0;
    let bodyBounceY = 0;
    let bodyRockRoll = 0;
    if (bellAmp > 0.002) {
      bellPhase += dt * 26.0;
      bellAmp *= Math.exp(-3.4 * dt);
      bellSwing = Math.sin(bellPhase) * bellAmp * 0.55;
      bodyBounceY = Math.abs(Math.sin(bellPhase * 0.5)) * bellAmp * 0.045;
      bodyRockRoll = Math.sin(bellPhase * 0.5) * bellAmp * 0.042;
    }
    mechanismBoost *= Math.exp(-1.5 * dt);

    // 4. Place articulated Lead Engine & Caboose along spline + rotate all 6 wheelsets by arc length!
    const tiltLean = -tilt.x * 0.028;
    placeCarOnSpline(refs.trainRoot, uCurrent, bodyRockRoll + tiltLean, bodyBounceY);
    placeCarOnSpline(refs.cabooseRoot, Math.max(0.002, uCurrent - CABOOSE_DU), bodyRockRoll * 0.5 + tiltLean * 0.6, bodyBounceY * 0.4);

    const deltaDist = (uCurrent - prevU) * TOTAL_LEN;
    stock.roll(uCurrent*TOTAL_LEN);

    if (refs.trainBell) {
      const bp = basePose.get(refs.trainBell);
      refs.trainBell.rotation.z = bp.rot.z + bellSwing;
      refs.trainBell.rotation.x = bp.rot.x + bellSwing * 0.35;
    }

    // 5. Move the clouds over the evening sky
    const baseFocusY = .51;
    skyDome.mat.uniforms.uTime.value = REDUCED_MOTION ? 0 : elapsed;
    skyDome.mat.uniforms.uTilt.value.set(tilt.x, tilt.y);

    // 6. Camera placement + STRONG HEAD-LEAN TILT PARALLAX + SPECULAR RESPONSE!
    const isPhone = window.innerWidth < window.innerHeight;
    const baseFov = sampleCameraAt(uCurrent, isPhone);
    camera.fov = baseFov;
    camera.updateProjectionMatrix();

    _camFwd.subVectors(_camTgt, _camEye).normalize();
    _camRight.crossVectors(_camFwd, _worldUp).normalize();
    _camUp.crossVectors(_camRight, _camFwd).normalize();

    const camDist = _camEye.distanceTo(_camTgt);
    const parallaxLat = THREE.MathUtils.clamp(camDist * 0.17, 1.15, 2.8);
    // Reduce the downward lean at rail height beside the cut and tunnel.
    const lowPass = 1-THREE.MathUtils.smoothstep(_camEye.y,3.2,4.7);
    const parallaxVert = THREE.MathUtils.clamp(camDist * 0.08, 0.55, 1.35)*(1-.82*lowPass);

    // Leaning your head over the miniature: eye shifts strongly while focus target stays anchored!
    camera.position
      .copy(_camEye)
      .addScaledVector(_camRight, tilt.x * parallaxLat)
      .addScaledVector(_camUp, -tilt.y * parallaxVert);
    camera.lookAt(
      _camTgt.x + _camRight.x * tilt.x * 0.22,
      _camTgt.y - tilt.y * 0.12,
      _camTgt.z + _camRight.z * tilt.x * 0.22
    );

    // Reflections & raking sunlight answer softly to phone tilt!
    updateBuildings(uCurrent,!isPhone);
    sunLight.position.set(
      sunBasePos.x + tilt.x * 16.0,
      sunBasePos.y - tilt.y * 7.0,
      sunBasePos.z + tilt.x * 8.0
    );
    if (scene.environmentRotation) {
      scene.environmentRotation.y = tilt.x * 0.48;
      scene.environmentRotation.x = tilt.y * 0.18;
    }

    // Macro focus plane shifts with vertical tilt!
    post.postMat.uniforms.uFocusY.value = THREE.MathUtils.clamp(baseFocusY - tilt.y * 0.14, 0.22, 0.72);
    // Follow the track into focus across the six platforms. The engine
    // sits below the focal band even when the camera is level.
    const platformFocus = THREE.MathUtils.smoothstep(uCurrent, U.unyoke-6/TOTAL_LEN, U.unyoke)
      * (1-THREE.MathUtils.smoothstep(uCurrent, U.trustme, U.trustme+6/TOTAL_LEN));
    post.postMat.uniforms.uBlurStrength.value = REDUCED_MOTION ? 0 : 1-platformFocus;

    // 7. WAKING STOP MECHANISMS (Start smoothly on arrival, reverse cleanly on departure!)
    const env = (center, width) => Math.max(0, 1 - Math.abs(uCurrent - center) / width);

    // Stop 1: 5 Viaduct Career Semaphores tip up in sequence as train approaches each pier!
    const semUs = trackData.semaphoresU || [];
    refs.careerSems.forEach((sem, i) => {
      const bp = basePose.get(sem);
      const su = semUs[i] ?? U.viaductMid;
      const lift = THREE.MathUtils.smoothstep(uCurrent, su - 6.05/TOTAL_LEN, su + .55/TOTAL_LEN);
      sem.rotation.z = bp.rot.z + lift * 0.78;
    });

    resting=Math.abs(uTarget-uCurrent)<.00015 && Math.abs(deltaDist)<.002 && lastScroll===window.scrollY;
    // The tunnel close-up crosses the phone caption in both directions.
    // Coming back down from Plan Once, the tender also crosses Trust Me.
    // Allow for the words' existing 240 ms lead-in on these three rides.
    const i=ride.active,remaining=(stopU[i]-uCurrent)*TOTAL_LEN;
    const crossing=isPhone&&(i===9&&remaining>3.2||i===8&&remaining< -6.9||i===11&&remaining< -11.2);
    captions[i].classList.toggle('approaching',crossing&&!REDUCED_MOTION);
    stops.update(uCurrent,dt,mechanismBoost,ambientDt,still.hidden?null:projects[i-6].name);
    if(!fallback)coverGap((resting||!still.hidden)&&Math.abs(remaining)<.36,dt);
    lastScroll=window.scrollY;

    // Drifting blossom petals over Pony Garden
    if (!REDUCED_MOTION) {
      for (let i = 0; i < petalCount; i++) {
        const s = petalSeeds[i];
        const yOff = ((elapsed * s.speed + s.phase) % 3.2);
        _dummy.position.set(
          s.x + Math.sin(elapsed * 0.9 + s.phase) * 0.45,
          s.y + 3.0 - yOff,
          s.z + Math.cos(elapsed * 0.7 + s.phase) * 0.35
        );
        _dummy.rotation.set(elapsed * 1.3 + s.phase, elapsed * 0.9, s.phase);
        _dummy.scale.setScalar(0.85 + 0.25 * Math.sin(s.phase));
        _dummy.updateMatrix();
        petals.setMatrixAt(i, _dummy.matrix);
      }
      petals.instanceMatrix.needsUpdate = true;
    }

    // Stop 5: Switchyard — 4 Colored AI Fleet Semaphores Lift Together in Staggered Parallel Wave!
    const switchAct = env(U.switchyard, 9.345/TOTAL_LEN);
    refs.fleetArms.forEach((arm, i) => {
      const bp = basePose.get(arm);
      const lift = THREE.MathUtils.smoothstep(switchAct + mechanismBoost * 0.5, 0.12 + i * 0.08, 0.65 + i * 0.06);
      arm.rotation.z = bp.rot.z + lift * 0.82;
    });

    // Stop 6: Terminus Brass Arrival Bell swings warmly on docking or bell tap!
    if (refs.terminusBell) {
      const bp = basePose.get(refs.terminusBell);
      const termAct = env(U.terminus, 6.597/TOTAL_LEN);
      const idleSwing = REDUCED_MOTION ? 0 : Math.sin(elapsed * 3.2) * 0.14 * termAct;
      refs.terminusBell.rotation.z = bp.rot.z + bellSwing * 1.15 + idleSwing;
    }

    makeSteam(dt, Math.abs(deltaDist) / dt, calm);
    sound.kit?.ride(uCurrent * TOTAL_LEN, Math.abs(deltaDist) / dt);

    // 8. Render frame (with fast 1-pass macro tilt-shift DOF when active!)
    if (post.target) {
      renderer.setRenderTarget(post.target);
      renderer.render(scene, camera);
      lastSceneTris = renderer.info.render.triangles;
      lastSceneCalls = renderer.info.render.calls;
      renderer.setRenderTarget(null);
      post.postMat.uniforms.tDiffuse.value = post.target.texture;
      renderer.render(post.postScene, post.postCam);
    } else {
      renderer.setRenderTarget(null);
      renderer.render(scene, camera);
      lastSceneTris = renderer.info.render.triangles;
      lastSceneCalls = renderer.info.render.calls;
    }

    {
      veil.uniforms.uAspect.value = window.innerWidth / window.innerHeight;
      veil.uniforms.uTop.value = shadeTop;
      renderer.autoClear = false;
      renderer.render(veil.scene, veil.camera);
      renderer.autoClear = true;
    }

    // Hide opening poster invisibly after first live 3D frame is painted!
    if (!firstFrameRendered) {
      firstFrameRendered = true;
      posterImg.parentElement.classList.add('is-hidden');
      requestAnimationFrame(()=>stops.prepare(()=>uCurrent,()=>resting&&!ride.busy,'late'));
    }
  }

  // Rehearse the original stations behind the opening. The extension starts after the first live frame,
  // and only uploads at rest.
  await Promise.race([stops.prepare(()=>firstFrameRendered?uCurrent:computeTargetU(), () => !firstFrameRendered || resting,'opening'), new Promise(r => setTimeout(r, 2500))]);
  uCurrent = computeTargetU();
  lastNow = performance.now();
  requestAnimationFrame(renderFrame);
}

// Pre-fetch lightweight track spline immediately without blocking first paint or window.onload
const trackPromise = fetch('./assets/track.json?v=7').then((r) => r.json());

function startWorld() {
  init().catch((err) => {
    btnTilt.hidden = true;
    useStills();
    console.error('Miniature Line init error:', err);
  });
}

// The still picture comes first; the rest of the page need not be finished.
posterImg.decode().catch(() => {}).then(() => setTimeout(startWorld, 0));

const directory = document.querySelector('#directory');
const paintBelow = () => document.documentElement.classList.toggle('below', directory.getBoundingClientRect().top <= 0);
addEventListener('scroll', paintBelow, { passive: true });
paintBelow();
