function Pm(e){let t=Math.min(1,Math.max(0,e/1550)),n=.23225806451612904,i=Math.min(t,1-t),s=(i<.23225806451612904?i*i/.4645161290322581:i-.11612903225806452)/.7677419354838709;return t<.5?s:1-s}function Au(e,t,n){let i=e.length-1,s=()=>e.reduce((M,D,R)=>Math.abs(scrollY-D)<Math.abs(scrollY-e[M])?R:M,0),r=s(),a=null,o=0,c=[],l=null,u=0,d=-1/0,h=!1,f=!1,g=-1/0,y=scrollY,m=!1,p=!1,x=!1,S=document.getElementById("log"),_=()=>c.at(-1)??a?.to??r,A=(M=scrollY)=>!f&&M>e[i]+t()*.52&&_()===i&&!a;function E(M){r=M,o=0,a=null,c.length=0,m=f=!1,u=0,h=p=!1}function b(M){let D=_()+M;if(D<0||D>i)return;c.push(D),m=f=!0}let v={passive:!0,capture:!0};addEventListener("touchstart",(M)=>{let{clientX:D,clientY:R}=M.touches[0];if(x=A(),l={x:D,y:R,list:x,skip:M.touches.length!==1||window.visualViewport?.scale>1},!l.skip&&!l.list)f=!0,p=!1;u=0},v);function P(M){if(M.touches.length)return;let D=l;if(l=null,g=performance.now(),!D||D.skip)return;let R=D.x-M.changedTouches[0].clientX,C=D.y-M.changedTouches[0].clientY;if(D.list){if(C<0&&scrollY<S.offsetTop-8)f=m=!0,p=!1;return}if(Math.abs(R)>=Math.abs(C)||M.type==="touchcancel"){m=!0;return}if(_()===i&&C>0&&!a&&!c.length&&C>.2*t()){p=!0,f=m=!1;return}if(m=!0,Math.abs(C)>=Math.min(t()*.205,168))b(Math.sign(C))}addEventListener("touchend",P,v),addEventListener("touchcancel",P,v),addEventListener("wheel",(M)=>{if(M.ctrlKey||window.visualViewport?.scale>1||Math.abs(M.deltaY)<=Math.abs(M.deltaX))return;if(A(Math.max(y,scrollY))){x=!0,g=performance.now();return}let D=performance.now(),R=M.deltaY*(M.deltaMode===1?16:M.deltaMode===2?t():1);if(_()===i&&R>0&&!a&&!c.length&&!f)return;if(_()===i&&R<0&&!a&&!c.length&&scrollY>e[i]+1){d=g=D,u=0,f=m=h=!0;return}if(D-d>190){if(h||D-d>1100)u=0;h=!1}if(d=g=D,f=m=!0,h)return;if(u*R<0)u=0;if(u+=R,Math.abs(u)>=Math.min(.2*t(),168))b(Math.sign(u)),h=!0},v),addEventListener("keydown",(M)=>{if(M.key==="Home"||M.key==="End"){B();return}if(M.defaultPrevented||M.metaKey||M.ctrlKey||M.altKey||A()||M.target.closest("input,textarea,select,[contenteditable]"))return;let D={ArrowUp:-1,PageUp:-1,ArrowDown:1,PageDown:1," ":M.shiftKey?-1:1}[M.key];if(!D||M.key===" "&&M.target.closest("button,summary")||D>0&&_()===i&&!a)return;if(M.preventDefault(),!M.repeat)b(D)});function B(){E(s()),y=scrollY,x=!1}addEventListener("hashchange",B),addEventListener("pageshow",B),addEventListener("click",(M)=>{if(M.target.closest('a[href^="#"]'))requestAnimationFrame(B)});function L(M){if(a||c.length||!n(r))return;if(g=performance.now(),r!==M)r=M,m=f=!0}function O(M,D){if(y!==scrollY){if(!l&&M-g>400)x=!1;if(x&&!l&&!f&&scrollY<y&&scrollY<S.offsetTop-8)E(i),f=m=h=!0,x=!1,d=M;if(y=scrollY,g=M,!f&&!l&&!p)E(s())}if(a&&(D||M>=a.end))r=a.to,a=null,o=c.length?M+440:M;if(!a&&c.length&&M>=o){let C=c.shift();if(D)r=C;else a={to:C,start:M,end:M+1550}}if(!a&&!c.length&&!l&&M-g>190){let C=p?Math.max(y,S.offsetTop):e[r];if((m||p)&&Math.abs(y-C)>1)window.scrollTo({top:C,behavior:"instant"}),y=scrollY;m=f=p=!1}let R=a?Pm(M-a.start):0;return{cover:f||!!a||c.length>0,leg:a?-1:r,p:a?r+(a.to-r)*R:r}}return{frame:O,project:L,stay:()=>{m=f=!0,g=performance.now()}}}var yd="187";var Sd=0,hl=1,Md=2;var aa=1,wd=2,lr=3,Yi=0,pn=1,Wt=2,Ss=0,oa=1,ca=2,ul=3,dl=4,Td=5;var hr=100,Ad=101,Ed=102,Rd=103,Cd=104,Pd=200,Id=201,Ld=202,Nd=203,Dd=204,Fd=205,Ud=206,Od=207,kd=208,Bd=209,zd=210,Gd=211,Hd=212,Wd=213,Vd=214,qd=0,Xd=1,Kd=2,fl=3,jd=4,Yd=5,Jd=6,Zd=7,$d=0,Qd=1,ef=2,ai=0,pl=1,ml=2,gl=3,bl=4,xl=5,_l=6,la=7;var ha=301,ur=302,Co=303,Po=304,dr=1e3,fr=1001,Io=1002,Yn=1003,Lo=1004;var Ms=1005;var mn=1006,pr=1007;var Jn=1008;var Zn=1009,tf=1010,nf=1011,ua=1012,vl=1013,Ji=1014,Ii=1015,oi=1016,yl=1017,Sl=1018,ws=1020,sf=35902,rf=35899,af=1021,of=1022,Li=1023,mr=1026,Zi=1027,cf=1028,Ml=1029,Ts=1030,wl=1031;var Tl=1033,No=33776,Do=33777,Fo=33778,Uo=33779,Al=35840,El=35841,Rl=35842,Cl=35843,Pl=36196,Il=37492,Ll=37496,Nl=37488,Dl=37489,Oo=37490,Fl=37491,Ul=37808,Ol=37809,kl=37810,Bl=37811,zl=37812,Gl=37813,Hl=37814,Wl=37815,Vl=37816,ql=37817,Xl=37818,Kl=37819,jl=37820,Yl=37821,Jl=36492,Zl=36494,$l=36495,Ql=36283,eh=36284,ko=36285,th=36286;var nh=2300,Bo=2301;var ih=0,da=1,gr=2;var sh=0,lf=1,As="",ci="srgb",Pn="srgb-linear",rh="linear",Lt="srgb";var hf=512,uf=513,df=514,ah=515,ff=516,pf=517,oh=518,ch=519;var lh="300 es",hh=2e3;function Im(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Lm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function rr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function mf(){let e=rr("canvas");return e.style.display="block",e}var Eu={},ar=null;function na(...e){let t="THREE."+e.shift();if(ar)ar("log",t,...e);else console.log(t,...e)}function gf(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Qe(...e){e=gf(e);let t="THREE."+e.shift();if(ar)ar("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function ot(...e){e=gf(e);let t="THREE."+e.shift();if(ar)ar("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function _s(...e){let t=e.join(" ");if(t in Eu)return;Eu[t]=!0,Qe(...e)}function bf(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var xf={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class li{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ru=1234567,$r=Math.PI/180,vs=180/Math.PI;function $n(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[e&255]+dn[e>>8&255]+dn[e>>16&255]+dn[e>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[n&63|128]+dn[n>>8&255]+"-"+dn[n>>16&255]+dn[n>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function dt(e,t,n){return Math.max(t,Math.min(n,e))}function uh(e,t){return(e%t+t)%t}function Nm(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Dm(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Qr(e,t,n){return(1-n)*e+n*t}function Fm(e,t,n,i){return Qr(e,t,1-Math.exp(-n*i))}function Um(e,t=1){return t-Math.abs(uh(e,t*2)-t)}function Om(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function km(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Bm(e,t){return e+Math.floor(Math.random()*(t-e+1))}function zm(e,t){return e+Math.random()*(t-e)}function Gm(e){return e*(.5-Math.random())}function Hm(e){if(e!==void 0)Ru=e;let t=Ru+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wm(e){return e*$r}function Vm(e){return e*vs}function qm(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Xm(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function dh(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Km(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),c=a(n/2),l=r((t+i)/2),u=a((t+i)/2),d=r((t-i)/2),h=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":e.set(o*u,c*d,c*h,o*l);break;case"YZY":e.set(c*h,o*u,c*d,o*l);break;case"ZXZ":e.set(c*d,c*h,o*u,o*l);break;case"XZX":e.set(o*u,c*g,c*f,o*l);break;case"YXY":e.set(c*f,o*u,c*g,o*l);break;case"ZYZ":e.set(c*g,c*f,o*u,o*l);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zo(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fh(e,t){if(t.constructor===Float32Array)return e;let n=zo(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function ph(e,t){if(t.constructor===Float32Array)return e;let n=zo(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var In={DEG2RAD:$r,RAD2DEG:vs,generateUUID:$n,clamp:dt,euclideanModulo:uh,mapLinear:Nm,inverseLerp:Dm,lerp:Qr,damp:Fm,pingpong:Um,smoothstep:Om,smootherstep:km,randInt:Bm,randFloat:zm,randFloatSpread:Gm,seededRandom:Hm,degToRad:Wm,radToDeg:Vm,isPowerOfTwo:qm,ceilPowerOfTwo:Xm,floorPowerOfTwo:dh,setQuaternionFromProperEuler:Km,normalize:ph,denormalize:fh};class Ee{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],c=n[i+1],l=n[i+2],u=n[i+3],d=s[r+0],h=s[r+1],f=s[r+2],g=s[r+3];if(u!==g||o!==d||c!==h||l!==f){let y=o*d+c*h+l*f+u*g;if(y<0)d=-d,h=-h,f=-f,g=-g,y=-y;let m=1-a;if(y<.9995){let p=Math.acos(y),x=Math.sin(p);m=Math.sin(m*p)/x,a=Math.sin(a*p)/x,o=o*m+d*a,c=c*m+h*a,l=l*m+f*a,u=u*m+g*a}else{o=o*m+d*a,c=c*m+h*a,l=l*m+f*a,u=u*m+g*a;let p=1/Math.sqrt(o*o+c*c+l*l+u*u);o*=p,c*=p,l*=p,u*=p}}e[t]=o,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],c=n[i+2],l=n[i+3],u=s[r],d=s[r+1],h=s[r+2],f=s[r+3];return e[t]=a*f+l*u+o*h-c*d,e[t+1]=o*f+l*d+c*u-a*h,e[t+2]=c*f+l*h+a*d-o*u,e[t+3]=l*f-a*u-o*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,c=a(n/2),l=a(i/2),u=a(s/2),d=o(n/2),h=o(i/2),f=o(s/2);switch(r){case"XYZ":this._x=d*l*u+c*h*f,this._y=c*h*u-d*l*f,this._z=c*l*f+d*h*u,this._w=c*l*u-d*h*f;break;case"YXZ":this._x=d*l*u+c*h*f,this._y=c*h*u-d*l*f,this._z=c*l*f-d*h*u,this._w=c*l*u+d*h*f;break;case"ZXY":this._x=d*l*u-c*h*f,this._y=c*h*u+d*l*f,this._z=c*l*f+d*h*u,this._w=c*l*u-d*h*f;break;case"ZYX":this._x=d*l*u-c*h*f,this._y=c*h*u+d*l*f,this._z=c*l*f-d*h*u,this._w=c*l*u+d*h*f;break;case"YZX":this._x=d*l*u+c*h*f,this._y=c*h*u+d*l*f,this._z=c*l*f-d*h*u,this._w=c*l*u-d*h*f;break;case"XZY":this._x=d*l*u-c*h*f,this._y=c*h*u-d*l*f,this._z=c*l*f+d*h*u,this._w=c*l*u+d*h*f;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],u=t[10],d=n+a+u;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(l-o)*h,this._y=(s-c)*h,this._z=(r-i)*h}else if(n>a&&n>u){let h=2*Math.sqrt(1+n-a-u);this._w=(l-o)/h,this._x=.25*h,this._y=(i+r)/h,this._z=(s+c)/h}else if(a>u){let h=2*Math.sqrt(1+a-n-u);this._w=(s-c)/h,this._x=(i+r)/h,this._y=.25*h,this._z=(o+l)/h}else{let h=2*Math.sqrt(1+u-n-a);this._w=(r-i)/h,this._x=(s+c)/h,this._y=(o+l)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<1e-8)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:c,_w:l}=t;return this._x=n*l+r*a+i*c-s*o,this._y=i*l+r*o+s*a-n*c,this._z=s*l+r*c+n*o-i*a,this._w=r*l-n*a-i*o-s*c,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<.9995){let c=Math.acos(a),l=Math.sin(c);o=Math.sin(o*c)/l,t=Math.sin(t*c)/l,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,c=2*(r*i-a*n),l=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+o*c+r*u-a*l,this.y=n+o*l+a*c-s*u,this.z=i+o*u+s*l-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lc.copy(this).projectOnVector(e),this.sub(Lc)}reflect(e){return this.sub(Lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Lc=new H,Cu=new Gt;class ct{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,c){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,c)}set(e,t,n,i,s,r,a,o,c){let l=this.elements;return l[0]=e,l[1]=i,l[2]=a,l[3]=t,l[4]=s,l[5]=o,l[6]=n,l[7]=r,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],c=n[1],l=n[4],u=n[7],d=n[2],h=n[5],f=n[8],g=i[0],y=i[3],m=i[6],p=i[1],x=i[4],S=i[7],_=i[2],A=i[5],E=i[8];return s[0]=r*g+a*p+o*_,s[3]=r*y+a*x+o*A,s[6]=r*m+a*S+o*E,s[1]=c*g+l*p+u*_,s[4]=c*y+l*x+u*A,s[7]=c*m+l*S+u*E,s[2]=d*g+h*p+f*_,s[5]=d*y+h*x+f*A,s[8]=d*m+h*S+f*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],l=e[8];return t*r*l-t*a*c-n*s*l+n*a*o+i*s*c-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],l=e[8],u=l*r-a*c,d=a*o-l*s,h=c*s-r*o,f=t*u+n*d+i*h;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=u*g,e[1]=(i*c-l*n)*g,e[2]=(a*n-i*r)*g,e[3]=d*g,e[4]=(l*t-i*o)*g,e[5]=(i*s-a*t)*g,e[6]=h*g,e[7]=(n*o-c*t)*g,e[8]=(r*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),c=Math.sin(s);return this.set(n*o,n*c,-n*(o*r+c*a)+r+e,-i*c,i*o,-i*(-c*r+o*a)+a+t,0,0,1),this}scale(e,t){return _s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nc.makeScale(e,t)),this}rotate(e){return _s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nc.makeRotation(-e)),this}translate(e,t){return _s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nc.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Nc=new ct,Pu=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jm(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var gt=jm();function Ci(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function sr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var zs;class mh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(zs===void 0)zs=rr("canvas");zs.width=e.width,zs.height=e.height;let i=zs.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ci(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Ci(t[n]/255)*255);else t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Ym=0;class fa{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Dc(i[r].image));else s.push(Dc(i[r]))}else s=Dc(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Dc(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return mh.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Qe("Texture: Unable to serialize Texture."),{}}var Jm=0,Fc=new H;class Ht extends li{constructor(e=Ht.DEFAULT_IMAGE,t=Ht.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,c=Ht.DEFAULT_ANISOTROPY,l=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=$n(),this.name="",this.source=new fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=300;Ht.DEFAULT_ANISOTROPY=1;class Ct{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<1e-4)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=.01,a=.1,o=e.elements,c=o[0],l=o[4],u=o[8],d=o[1],h=o[5],f=o[9],g=o[2],y=o[6],m=o[10];if(Math.abs(l-d)<.01&&Math.abs(u-g)<.01&&Math.abs(f-y)<.01){if(Math.abs(l+d)<.1&&Math.abs(u+g)<.1&&Math.abs(f+y)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,S=(h+1)/2,_=(m+1)/2,A=(l+d)/4,E=(u+g)/4,b=(f+y)/4;if(x>S&&x>_)if(x<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(x),i=A/n,s=E/n;else if(S>_)if(S<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(S),n=A/i,s=b/i;else if(_<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(_),n=E/s,i=b/s;return this.set(n,i,s,t),this}let p=Math.sqrt((y-f)*(y-f)+(u-g)*(u-g)+(d-l)*(d-l));if(Math.abs(p)<.001)p=1;return this.x=(y-f)/p,this.y=(u-g)/p,this.z=(d-l)/p,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gh extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Ht({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)if(this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0)this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new fa(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class On extends gh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Go extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class bh extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class at{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,c,l,u,d,h,f,g,y){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,c,l,u,d,h,f,g,y)}set(e,t,n,i,s,r,a,o,c,l,u,d,h,f,g,y){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=o,m[2]=c,m[6]=l,m[10]=u,m[14]=d,m[3]=h,m[7]=f,m[11]=g,m[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new at().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Gs.setFromMatrixColumn(e,0).length(),s=1/Gs.setFromMatrixColumn(e,1).length(),r=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),c=Math.sin(i),l=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=r*l,h=r*u,f=a*l,g=a*u;t[0]=o*l,t[4]=-o*u,t[8]=c,t[1]=h+f*c,t[5]=d-g*c,t[9]=-a*o,t[2]=g-d*c,t[6]=f+h*c,t[10]=r*o}else if(e.order==="YXZ"){let d=o*l,h=o*u,f=c*l,g=c*u;t[0]=d+g*a,t[4]=f*a-h,t[8]=r*c,t[1]=r*u,t[5]=r*l,t[9]=-a,t[2]=h*a-f,t[6]=g+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*l,h=o*u,f=c*l,g=c*u;t[0]=d-g*a,t[4]=-r*u,t[8]=f+h*a,t[1]=h+f*a,t[5]=r*l,t[9]=g-d*a,t[2]=-r*c,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*l,h=r*u,f=a*l,g=a*u;t[0]=o*l,t[4]=f*c-h,t[8]=d*c+g,t[1]=o*u,t[5]=g*c+d,t[9]=h*c-f,t[2]=-c,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,h=r*c,f=a*o,g=a*c;t[0]=o*l,t[4]=g-d*u,t[8]=f*u+h,t[1]=u,t[5]=r*l,t[9]=-a*l,t[2]=-c*l,t[6]=h*u+f,t[10]=d-g*u}else if(e.order==="XZY"){let d=r*o,h=r*c,f=a*o,g=a*c;t[0]=o*l,t[4]=-u,t[8]=c*l,t[1]=d*u+g,t[5]=r*l,t[9]=h*u-f,t[2]=f*u-h,t[6]=a*l,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zm,e,$m)}lookAt(e,t,n){let i=this.elements;if(En.subVectors(e,t),En.lengthSq()===0)En.z=1;if(En.normalize(),Hi.crossVectors(n,En),Hi.lengthSq()===0){if(Math.abs(n.z)===1)En.x+=1e-4;else En.z+=1e-4;En.normalize(),Hi.crossVectors(n,En)}return Hi.normalize(),Ya.crossVectors(En,Hi),i[0]=Hi.x,i[4]=Ya.x,i[8]=En.x,i[1]=Hi.y,i[5]=Ya.y,i[9]=En.y,i[2]=Hi.z,i[6]=Ya.z,i[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],c=n[12],l=n[1],u=n[5],d=n[9],h=n[13],f=n[2],g=n[6],y=n[10],m=n[14],p=n[3],x=n[7],S=n[11],_=n[15],A=i[0],E=i[4],b=i[8],v=i[12],P=i[1],B=i[5],L=i[9],O=i[13],U=i[2],M=i[6],D=i[10],R=i[14],C=i[3],ee=i[7],z=i[11],X=i[15];return s[0]=r*A+a*P+o*U+c*C,s[4]=r*E+a*B+o*M+c*ee,s[8]=r*b+a*L+o*D+c*z,s[12]=r*v+a*O+o*R+c*X,s[1]=l*A+u*P+d*U+h*C,s[5]=l*E+u*B+d*M+h*ee,s[9]=l*b+u*L+d*D+h*z,s[13]=l*v+u*O+d*R+h*X,s[2]=f*A+g*P+y*U+m*C,s[6]=f*E+g*B+y*M+m*ee,s[10]=f*b+g*L+y*D+m*z,s[14]=f*v+g*O+y*R+m*X,s[3]=p*A+x*P+S*U+_*C,s[7]=p*E+x*B+S*M+_*ee,s[11]=p*b+x*L+S*D+_*z,s[15]=p*v+x*O+S*R+_*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],c=e[13],l=e[2],u=e[6],d=e[10],h=e[14],f=e[3],g=e[7],y=e[11],m=e[15],p=o*h-c*d,x=a*h-c*u,S=a*d-o*u,_=r*h-c*l,A=r*d-o*l,E=r*u-a*l;return t*(g*p-y*x+m*S)-n*(f*p-y*_+m*A)+i*(f*x-g*_+m*E)-s*(f*S-g*A+y*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],c=e[6],l=e[10];return t*(r*l-a*c)-n*(s*l-a*o)+i*(s*c-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],l=e[8],u=e[9],d=e[10],h=e[11],f=e[12],g=e[13],y=e[14],m=e[15],p=t*a-n*r,x=t*o-i*r,S=t*c-s*r,_=n*o-i*a,A=n*c-s*a,E=i*c-s*o,b=l*g-u*f,v=l*y-d*f,P=l*m-h*f,B=u*y-d*g,L=u*m-h*g,O=d*m-h*y,U=p*O-x*L+S*B+_*P-A*v+E*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/U;return e[0]=(a*O-o*L+c*B)*M,e[1]=(i*L-n*O-s*B)*M,e[2]=(g*E-y*A+m*_)*M,e[3]=(d*A-u*E-h*_)*M,e[4]=(o*P-r*O-c*v)*M,e[5]=(t*O-i*P+s*v)*M,e[6]=(y*S-f*E-m*x)*M,e[7]=(l*E-d*S+h*x)*M,e[8]=(r*L-a*P+c*b)*M,e[9]=(n*P-t*L-s*b)*M,e[10]=(f*A-g*S+m*p)*M,e[11]=(u*S-l*A-h*p)*M,e[12]=(a*v-r*B-o*b)*M,e[13]=(t*B-n*v+i*b)*M,e[14]=(g*x-f*_-y*p)*M,e[15]=(l*_-u*x+d*p)*M,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,c=s*r,l=s*a;return this.set(c*r+n,c*a-i*o,c*o+i*a,0,c*a+i*o,l*a+n,l*o-i*r,0,c*o-i*a,l*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,c=s+s,l=r+r,u=a+a,d=s*c,h=s*l,f=s*u,g=r*l,y=r*u,m=a*u,p=o*c,x=o*l,S=o*u,{x:_,y:A,z:E}=n;return i[0]=(1-(g+m))*_,i[1]=(h+S)*_,i[2]=(f-x)*_,i[3]=0,i[4]=(h-S)*A,i[5]=(1-(d+m))*A,i[6]=(y+p)*A,i[7]=0,i[8]=(f+x)*E,i[9]=(y-p)*E,i[10]=(1-(d+g))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Gs.set(i[0],i[1],i[2]).length(),a=Gs.set(i[4],i[5],i[6]).length(),o=Gs.set(i[8],i[9],i[10]).length();if(s<0)r=-r;qn.copy(this);let c=1/r,l=1/a,u=1/o;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=l,qn.elements[5]*=l,qn.elements[6]*=l,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,t.setFromRotationMatrix(qn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2e3,o=!1){let c=this.elements,l=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),h=(n+i)/(n-i),f,g;if(o)f=s/(r-s),g=r*s/(r-s);else if(a===2e3)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===2001)f=-r/(r-s),g=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2e3,o=!1){let c=this.elements,l=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),h=-(n+i)/(n-i),f,g;if(o)f=1/(r-s),g=r/(r-s);else if(a===2e3)f=-2/(r-s),g=-(r+s)/(r-s);else if(a===2001)f=-1/(r-s),g=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Gs=new H,qn=new at,Zm=new H(0,0,0),$m=new H(1,1,1),Hi=new H,Ya=new H,En=new H,Lu=new at,Nu=new Gt;class tn{constructor(e=0,t=0,n=0,i=tn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],c=i[5],l=i[9],u=i[2],d=i[6],h=i[10];switch(t){case"XYZ":if(this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-l,h),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,c),this._z=0;break;case"YXZ":if(this._x=Math.asin(-dt(l,-1,1)),Math.abs(l)<.9999999)this._y=Math.atan2(a,h),this._z=Math.atan2(o,c);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999)this._y=Math.atan2(-u,h),this._z=Math.atan2(-r,c);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999)this._x=Math.atan2(d,h),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,c);break;case"YZX":if(this._z=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(a,h);break;case"XZY":if(this._z=Math.asin(-dt(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(d,c),this._y=Math.atan2(a,s);else this._x=Math.atan2(-l,h),this._y=0;break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Lu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}tn.DEFAULT_ORDER="XYZ";class Ho{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Qm=0,Du=new H,Hs=new Gt,Mi=new at,Ja=new H,Br=new H,eg=new H,tg=new Gt,Fu=new H(1,0,0),Uu=new H(0,1,0),Ou=new H(0,0,1),ku={type:"added"},ng={type:"removed"},Ws={type:"childadded",child:null},Uc={type:"childremoved",child:null};class Tt extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();let e=new H,t=new tn,n=new Gt,i=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new at},normalMatrix:{value:new ct}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(Fu,e)}rotateY(e){return this.rotateOnAxis(Uu,e)}rotateZ(e){return this.rotateOnAxis(Ou,e)}translateOnAxis(e,t){return Du.copy(e).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fu,e)}translateY(e){return this.translateOnAxis(Uu,e)}translateZ(e){return this.translateOnAxis(Ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Ja.copy(e);else Ja.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Mi.lookAt(Br,Ja,this.up);else Mi.lookAt(Ja,Br,this.up);if(this.quaternion.setFromRotationMatrix(Mi),i)Mi.extractRotation(i.matrixWorld),Hs.setFromRotationMatrix(Mi),this.quaternion.premultiply(Hs.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return ot("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ku),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null;else ot("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(ng),Uc.child=e,this.dispatchEvent(Uc),Uc.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld);return e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ku),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,eg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,tg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null)i.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let c=0,l=o.length;c<l;c++){let u=o[c];s(e.shapes,u)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,c=this.material.length;o<c;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),c=r(e.textures),l=r(e.images),u=r(e.shapes),d=r(e.skeletons),h=r(e.animations),f=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(c.length>0)n.textures=c;if(l.length>0)n.images=l;if(u.length>0)n.shapes=u;if(d.length>0)n.skeletons=d;if(h.length>0)n.animations=h;if(f.length>0)n.nodes=f}return n.object=i,n;function r(a){let o=[];for(let c in a){let l=a[c];delete l.metadata,o.push(l)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Tt.DEFAULT_UP=new H(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ot extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}var ig={type:"move"};class pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let g of e.hand.values()){let y=t.getJointPose(g,n),m=this._getHandJoint(c,g);if(y!==null)m.matrix.fromArray(y.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=y.radius;m.visible=y!==null}let l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=l.position.distanceTo(u.position),h=.02,f=.005;if(c.inputState.pinching&&d>h+f)c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!c.inputState.pinching&&d<=h-f)c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(ig)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(c!==null)c.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var _f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Za={h:0,s:0,l:0};function Oc(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return e+(t-e)*6*n;if(n<.5)return t;if(n<.6666666666666666)return e+(t-e)*6*(.6666666666666666-n);return e}class Ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=gt.workingColorSpace){if(e=uh(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Oc(r,s,e+.3333333333333333),this.g=Oc(r,s,e),this.b=Oc(r,s,e-.3333333333333333)}return gt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=_f[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Qe("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return gt.workingToColorSpace(fn.copy(this),e),Math.round(dt(fn.r*255,0,255))*65536+Math.round(dt(fn.g*255,0,255))*256+Math.round(dt(fn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(fn.copy(this),t);let{r:n,g:i,b:s}=fn,r=Math.max(n,i,s),a=Math.min(n,i,s),o,c,l=(a+r)/2;if(a===r)o=0,c=0;else{let u=r-a;switch(c=l<=.5?u/(r+a):u/(2-r-a),r){case n:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-n)/u+2;break;case s:o=(n-i)/u+4;break}o/=6}return e.h=o,e.s=c,e.l=l,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e="srgb"){gt.workingToColorSpace(fn.copy(this),e);let{r:t,g:n,b:i}=fn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(Za);let n=Qr(Wi.h,Za.h,t),i=Qr(Wi.s,Za.s,t),s=Qr(Wi.l,Za.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var fn=new Ye;Ye.NAMES=_f;class Wo extends Tt{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Xn=new H,wi=new H,kc=new H,Ti=new H,Vs=new H,qs=new H,Bu=new H,Bc=new H,zc=new H,Gc=new H,Hc=new Ct,Wc=new Ct,Vc=new Ct;class Cn{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Xn.subVectors(e,t),i.cross(Xn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Xn.subVectors(i,t),wi.subVectors(n,t),kc.subVectors(e,t);let r=Xn.dot(Xn),a=Xn.dot(wi),o=Xn.dot(kc),c=wi.dot(wi),l=wi.dot(kc),u=r*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,h=(c*o-a*l)*d,f=(r*l-a*o)*d;return s.set(1-h-f,f,h)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Ti)===null)return!1;return Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Ti)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Ti.x),o.addScaledVector(r,Ti.y),o.addScaledVector(a,Ti.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Hc.setScalar(0),Wc.setScalar(0),Vc.setScalar(0),Hc.fromBufferAttribute(e,t),Wc.fromBufferAttribute(e,n),Vc.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Hc,s.x),r.addScaledVector(Wc,s.y),r.addScaledVector(Vc,s.z),r}static isFrontFacing(e,t,n,i){return Xn.subVectors(n,t),wi.subVectors(e,t),Xn.cross(wi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Xn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return Cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Cn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Vs.subVectors(i,n),qs.subVectors(s,n),Bc.subVectors(e,n);let o=Vs.dot(Bc),c=qs.dot(Bc);if(o<=0&&c<=0)return t.copy(n);zc.subVectors(e,i);let l=Vs.dot(zc),u=qs.dot(zc);if(l>=0&&u<=l)return t.copy(i);let d=o*u-l*c;if(d<=0&&o>=0&&l<=0&&o-l>0)return r=o/(o-l),t.copy(n).addScaledVector(Vs,r);Gc.subVectors(e,s);let h=Vs.dot(Gc),f=qs.dot(Gc);if(f>=0&&h<=f)return t.copy(s);let g=h*c-o*f;if(g<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(n).addScaledVector(qs,a);let y=l*f-h*u;if(y<=0&&u-l>=0&&h-f>=0)return Bu.subVectors(s,i),a=(u-l)/(u-l+(h-f)),t.copy(i).addScaledVector(Bu,a);let m=1/(y+g+d);return r=g*m,a=d*m,t.copy(n).addScaledVector(Vs,r).addScaledVector(qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class kn{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Kn);else Kn.fromBufferAttribute(s,r);Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();$a.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();$a.copy(n.boundingBox)}$a.applyMatrix4(e.matrixWorld),this.union($a)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zr),Qa.subVectors(this.max,zr),Xs.subVectors(e.a,zr),Ks.subVectors(e.b,zr),js.subVectors(e.c,zr),Vi.subVectors(Ks,Xs),qi.subVectors(js,Ks),ps.subVectors(Xs,js);let t=[0,-Vi.z,Vi.y,0,-qi.z,qi.y,0,-ps.z,ps.y,Vi.z,0,-Vi.x,qi.z,0,-qi.x,ps.z,0,-ps.x,-Vi.y,Vi.x,0,-qi.y,qi.x,0,-ps.y,ps.x,0];if(!qc(t,Xs,Ks,js,Qa))return!1;if(t=[1,0,0,0,1,0,0,0,1],!qc(t,Xs,Ks,js,Qa))return!1;return eo.crossVectors(Vi,qi),t=[eo.x,eo.y,eo.z],qc(t,Xs,Ks,js,Qa)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Ai=[new H,new H,new H,new H,new H,new H,new H,new H],Kn=new H,$a=new kn,Xs=new H,Ks=new H,js=new H,Vi=new H,qi=new H,ps=new H,zr=new H,Qa=new H,eo=new H,ms=new H;function qc(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){ms.fromArray(e,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),c=t.dot(ms),l=n.dot(ms),u=i.dot(ms);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Qt=new H,to=new Ee,sg=0;class jt extends li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?zo(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ph(e,this.array)}}class Vo extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class qo extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ft extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var rg=new kn,Gr=new H,Xc=new H;class gn{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else rg.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Gr,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Xc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(Xc)),this.expandByPoint(Gr.copy(e.center).sub(Xc));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var ag=0,Un=new at,Kc=new Tt,Ys=new H,Rn=new kn,Hr=new kn,on=new H;class wt extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new(Im(e)?qo:Vo)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new ct().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new kn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Rn.setFromBufferAttribute(s),this.morphTargetsRelative)on.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(on);else this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new gn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Hr.setFromBufferAttribute(a),this.morphTargetsRelative)on.addVectors(Rn.min,Hr.min),Rn.expandByPoint(on),on.addVectors(Rn.max,Hr.max),Rn.expandByPoint(on);else Rn.expandByPoint(Hr.min),Rn.expandByPoint(Hr.max)}Rn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)on.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(on));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++){if(on.fromBufferAttribute(a,c),o)Ys.fromBufferAttribute(e,c),on.add(Ys);i=Math.max(i,n.distanceToSquared(on))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],c=new Uint8Array(n.count);for(let v=0;v<n.count;v++)a[v]=new H,o[v]=new H;let l=new H,u=new H,d=new H,h=new Ee,f=new Ee,g=new Ee,y=new H,m=new H;function p(v,P,B){c[v]=c[P]=c[B]=1,l.fromBufferAttribute(n,v),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,B),h.fromBufferAttribute(s,v),f.fromBufferAttribute(s,P),g.fromBufferAttribute(s,B),u.sub(l),d.sub(l),f.sub(h),g.sub(h);let L=1/(f.x*g.y-g.x*f.y);if(!isFinite(L))return;y.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(L),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(L),a[v].add(y),a[P].add(y),a[B].add(y),o[v].add(m),o[P].add(m),o[B].add(m)}let x=this.groups;if(x.length===0)x=[{start:0,count:e.count}];for(let v=0,P=x.length;v<P;++v){let B=x[v],{start:L,count:O}=B;for(let U=L,M=L+O;U<M;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let S=new H,_=new H,A=new H,E=new H;function b(v){A.fromBufferAttribute(i,v),E.copy(A);let P=a[v];S.copy(P),S.sub(A.multiplyScalar(A.dot(P))).normalize(),_.crossVectors(E,P);let L=_.dot(o[v])<0?-1:1;r.setXYZW(v,S.x,S.y,S.z,L)}for(let v=0,P=n.count;v<P;++v)if(c[v])b(v);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new H,s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,h=e.count;d<h;d+=3){let f=e.getX(d+0),g=e.getX(d+1),y=e.getX(d+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),l.subVectors(r,s),u.subVectors(i,s),l.cross(u),a.fromBufferAttribute(n,f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),a.add(l),o.add(l),c.add(l),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),l.subVectors(r,s),u.subVectors(i,s),l.cross(u),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,o){let{array:c,itemSize:l,normalized:u}=a,d=new c.constructor(o.length*l),h=0,f=0;for(let g=0,y=o.length;g<y;g++){if(a.isInterleavedBufferAttribute)h=o[g]*a.data.stride+a.offset;else h=o[g]*l;for(let m=0;m<l;m++)d[f++]=c[h++]}return new jt(d,l,u)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new wt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],c=e(o,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let o=[],c=s[a];for(let l=0,u=c.length;l<u;l++){let d=c[l],h=e(d,n);o.push(h)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)if(o[c]!==void 0)e[c]=o[c];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],l=[];for(let u=0,d=c.length;u<d;u++){let h=c[u];l.push(h.toJSON(e.data))}if(l.length>0)i[o]=l,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(t))}let s=e.morphAttributes;for(let c in s){let l=[],u=s[c];for(let d=0,h=u.length;d<h;d++)l.push(u[d].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,l=r.length;c<l;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class br{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=zu(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=this.array.slice(0).buffer;let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=zu(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function zu(e){if(e.buffer._uuid===void 0)e.buffer._uuid=$n();if(e.byteOffset===0&&e.byteLength===e.buffer.byteLength)return e.buffer._uuid;return e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var Sn=new H;class ji{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?zo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];if(this.normalized)t=this._denormalize(t);return t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];if(this.normalized)t=this._denormalize(t);return t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];if(this.normalized)t=this._denormalize(t);return t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];if(this.normalized)t=this._denormalize(t);return t}setXY(e,t,n){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.clone(e);return new ji(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(e){if(e===void 0){na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ph(e,this.data.array)}}var jc=new H,og=new H,cg=new ct;class si{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=jc.subVectors(n,t).cross(og.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(jc),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cg.getNormalMatrix(e),i=this.coplanarPoint(jc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var lg=0;class Mn extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Ye().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new si().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Ee().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class ma extends Mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Js,Wr=new H,Zs=new H,$s=new H,Qs=new Ee,Vr=new Ee,vf=new at,no=new H,qr=new H,io=new H,Gu=new Ee,Yc=new Ee,Hu=new Ee;class Xo extends Tt{constructor(e=new ma){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new br(t,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new ji(n,3,0,!1)),Js.setAttribute("uv",new ji(n,2,3,!1))}this.geometry=Js,this.material=e,this.center=new Ee(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){if(e.camera===null)ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(Zs.setFromMatrixScale(this.matrixWorld),vf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)Zs.multiplyScalar(-$s.z);let n=this.material.rotation,i,s;if(n!==0)s=Math.cos(n),i=Math.sin(n);let r=this.center;so(no.set(-.5,-.5,0),$s,r,Zs,i,s),so(qr.set(.5,-.5,0),$s,r,Zs,i,s),so(io.set(.5,.5,0),$s,r,Zs,i,s),Gu.set(0,0),Yc.set(1,0),Hu.set(1,1);let a=e.ray.intersectTriangle(no,qr,io,!1,Wr);if(a===null){if(so(qr.set(-.5,.5,0),$s,r,Zs,i,s),Yc.set(0,1),a=e.ray.intersectTriangle(no,io,qr,!1,Wr),a===null)return}let o=e.ray.origin.distanceTo(Wr);if(o<e.near||o>e.far)return;t.push({distance:o,point:Wr.clone(),uv:Cn.getInterpolation(Wr,no,qr,io,Gu,Yc,Hu,new Ee),face:null,object:this})}copy(e,t){if(super.copy(e,t),e.center!==void 0)this.center.copy(e.center);return this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function so(e,t,n,i,s,r){if(Qs.subVectors(e,n).addScalar(.5).multiply(i),s!==void 0)Vr.x=r*Qs.x-s*Qs.y,Vr.y=s*Qs.x+r*Qs.y;else Vr.copy(Qs);e.copy(t),e.x+=Vr.x,e.y+=Vr.y,e.applyMatrix4(vf)}var Ei=new H,Jc=new H,ro=new H,ao=new H;class xr{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Jc.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),ao.copy(this.origin).sub(Jc);let s=e.distanceTo(t)*.5,r=-this.direction.dot(ro),a=ao.dot(this.direction),o=-ao.dot(ro),c=ao.lengthSq(),l=Math.abs(1-r*r),u,d,h,f;if(l>0)if(u=r*o-a,d=r*a-o,f=s*l,u>=0)if(d>=-f)if(d<=f){let g=1/l;u*=g,d*=g,h=u*(u+r*d+2*a)+d*(r*u+d+2*o)+c}else d=s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+c;else d=-s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+c;else if(d<=-f)u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-o),s),h=-u*u+d*(d+2*o)+c;else if(d<=f)u=0,d=Math.min(Math.max(-s,-o),s),h=d*(d+2*o)+c;else u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-o),s),h=-u*u+d*(d+2*o)+c;else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+c;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(Jc).addScaledVector(ro,d);return h}intersectSphere(e,t){if(e.radius<0)return null;Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),i=Ei.dot(Ei)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;if(c>=0)n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c;else n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c;if(l>=0)s=(e.min.y-d.y)*l,r=(e.max.y-d.y)*l;else s=(e.max.y-d.y)*l,r=(e.min.y-d.y)*l;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)a=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u;else a=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:c,z:l}=a,u=e.x-r.x,d=e.y-r.y,h=e.z-r.z,f=t.x-r.x,g=t.y-r.y,y=t.z-r.z,m=n.x-r.x,p=n.y-r.y,x=n.z-r.z,S=Math.abs(o),_=Math.abs(c),A=Math.abs(l),E,b,v,P,B,L,O,U,M,D,R,C;if(S>=_&&S>=A)if(v=o,L=u,M=f,C=m,o>=0)E=c,b=l,P=d,B=h,O=g,U=y,D=p,R=x;else E=l,b=c,P=h,B=d,O=y,U=g,D=x,R=p;else if(_>=A)if(v=c,L=d,M=g,C=p,c>=0)E=l,b=o,P=h,B=u,O=y,U=f,D=x,R=m;else E=o,b=l,P=u,B=h,O=f,U=y,D=m,R=x;else if(v=l,L=h,M=y,C=x,l>=0)E=o,b=c,P=u,B=d,O=f,U=g,D=m,R=p;else E=c,b=o,P=d,B=u,O=g,U=f,D=p,R=m;if(v===0)return null;let ee=E/v,z=b/v,X=1/v,Y=P-ee*L,oe=B-z*L,j=O-ee*M,ce=U-z*M,ve=D-ee*C,Te=R-z*C,Ce=ve*ce-Te*j,Se=Y*Te-oe*ve,Ze=j*oe-ce*Y;if(i){if(Ce<0||Se<0||Ze<0)return null}else if((Ce<0||Se<0||Ze<0)&&(Ce>0||Se>0||Ze>0))return null;let W=Ce+Se+Ze;if(W===0)return null;let G=X*(Ce*L+Se*M+Ze*C);if(W>0?G<0:G>0)return null;return this.at(G/W,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qn extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Wu=new at,gs=new xr,oo=new gn,Vu=new H,co=new H,lo=new H,ho=new H,Zc=new H,uo=new H,qu=new H,fo=new H;class At extends Tt{constructor(e=new wt,t=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){uo.set(0,0,0);for(let o=0,c=s.length;o<c;o++){let l=a[o],u=s[o];if(l===0)continue;if(Zc.fromBufferAttribute(u,e),r)uo.addScaledVector(Zc,l);else uo.addScaledVector(Zc.sub(t),l)}t.add(uo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(oo.copy(n.boundingSphere),oo.applyMatrix4(s),gs.copy(e.ray).recast(e.near),oo.containsPoint(gs.origin)===!1){if(gs.intersectSphere(oo,Vu)===null)return;if(gs.origin.distanceToSquared(Vu)>(e.far-e.near)**2)return}if(Wu.copy(s).invert(),gs.copy(e.ray).applyMatrix4(Wu),n.boundingBox!==null){if(gs.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,gs)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,{groups:d,drawRange:h}=s;if(a!==null)if(Array.isArray(r))for(let f=0,g=d.length;f<g;f++){let y=d[f],m=r[y.materialIndex],p=Math.max(y.start,h.start),x=Math.min(a.count,Math.min(y.start+y.count,h.start+h.count));for(let S=p,_=x;S<_;S+=3){let A=a.getX(S),E=a.getX(S+1),b=a.getX(S+2);if(i=po(this,m,e,n,c,l,u,A,E,b),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let f=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let y=f,m=g;y<m;y+=3){let p=a.getX(y),x=a.getX(y+1),S=a.getX(y+2);if(i=po(this,r,e,n,c,l,u,p,x,S),i)i.faceIndex=Math.floor(y/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let f=0,g=d.length;f<g;f++){let y=d[f],m=r[y.materialIndex],p=Math.max(y.start,h.start),x=Math.min(o.count,Math.min(y.start+y.count,h.start+h.count));for(let S=p,_=x;S<_;S+=3){let A=S,E=S+1,b=S+2;if(i=po(this,m,e,n,c,l,u,A,E,b),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let f=Math.max(0,h.start),g=Math.min(o.count,h.start+h.count);for(let y=f,m=g;y<m;y+=3){let p=y,x=y+1,S=y+2;if(i=po(this,r,e,n,c,l,u,p,x,S),i)i.faceIndex=Math.floor(y/3),t.push(i)}}}}function hg(e,t,n,i,s,r,a,o){let c;if(t.side===1)c=i.intersectTriangle(a,r,s,!0,o);else c=i.intersectTriangle(s,r,a,t.side===0,o);if(c===null)return null;fo.copy(o),fo.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(fo);if(l<n.near||l>n.far)return null;return{distance:l,point:fo.clone(),object:e}}function po(e,t,n,i,s,r,a,o,c,l){e.getVertexPosition(o,co),e.getVertexPosition(c,lo),e.getVertexPosition(l,ho);let u=hg(e,t,n,i,co,lo,ho,qu);if(u){let d=new H;if(Cn.getBarycoord(qu,co,lo,ho,d),s)u.uv=Cn.getInterpolatedAttribute(s,o,c,l,d,new Ee);if(r)u.uv1=Cn.getInterpolatedAttribute(r,o,c,l,d,new Ee);if(a){if(u.normal=Cn.getInterpolatedAttribute(a,o,c,l,d,new H),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let h={a:o,b:c,c:l,normal:new H,materialIndex:0};Cn.getNormal(co,lo,ho,h.normal),u.face=h,u.barycoord=d}return u}var Xr=new Ct,Xu=new Ct,Ku=new Ct,ug=new Ct,ju=new at,mo=new H,$c=new gn,Yu=new at,Qc=new xr;class _r extends At{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new at,this.bindMatrixInverse=new at,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;if(this.boundingBox===null)this.boundingBox=new kn;this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,mo),this.boundingBox.expandByPoint(mo)}computeBoundingSphere(){let e=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new gn;this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,mo),this.boundingSphere.expandByPoint(mo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;if(n===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if($c.copy(this.boundingSphere),$c.applyMatrix4(i),e.ray.intersectsSphere($c)===!1)return;if(Yu.copy(i).invert(),Qc.copy(e.ray).applyMatrix4(Yu),this.boundingBox!==null){if(Qc.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(e,t,Qc)}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){if(this.skeleton=e,t===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld;this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();if(s!==1/0)e.multiplyScalar(s);else e.set(1,0,0,0);t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else Qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;if(Xu.fromBufferAttribute(i.attributes.skinIndex,e),Ku.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4)Xr.copy(t),t.set(0,0,0,0);else Xr.set(t.x,t.y,t.z,1),t.set(0,0,0);Xr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let r=Ku.getComponent(s);if(r!==0){let a=Xu.getComponent(s);ju.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ug.copy(Xr).applyMatrix4(ju),r)}}if(t.isVector4)t.w=Xr.w;return t.applyMatrix4(this.bindMatrixInverse)}}class ga extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ba extends Ht{constructor(e=null,t=1,n=1,i,s,r,a,o,c=1003,l=1003,u,d){super(null,r,a,o,c,l,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Ju=new at,dg=new at;class xa{constructor(e=[],t=[]){this.uuid=$n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new at)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new at;if(this.bones[e])n.copy(this.bones[e].matrixWorld).invert();this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];if(n)n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];if(n){if(n.parent&&n.parent.isBone)n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld);else n.matrix.copy(n.matrixWorld);n.matrix.decompose(n.position,n.quaternion,n.scale)}}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let a=e[s]?e[s].matrixWorld:dg;Ju.multiplyMatrices(a,t[s]),Ju.toArray(n,s*16)}if(i!==null)i.needsUpdate=!0}clone(){return new xa(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ba(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],r=t[s];if(r===void 0)Qe("Skeleton: No bone found with UUID:",s),r=new ga;this.bones.push(r),this.boneInverses.push(new at().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let r=t[i];e.bones.push(r.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}}class jn extends jt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var er=new at,Zu=new at,go=[],$u=new kn,fg=new at,Kr=new At,jr=new gn;class hi extends At{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,fg)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new kn;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),$u.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union($u)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new gn;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),jr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(jr.copy(this.boundingSphere),jr.applyMatrix4(n),e.ray.intersectsSphere(jr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,er),Zu.multiplyMatrices(n,er),Kr.matrixWorld=Zu,Kr.raycast(e,go);for(let r=0,a=go.length;r<a;r++){let o=go[r];o.instanceId=s,o.object=this,t.push(o)}go.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new jn(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new ba(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var bs=new gn,pg=new Ee(.5,.5),bo=new H;class Pi{constructor(e=new si,t=new si,n=new si,i=new si,s=new si,r=new si){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],u=s[5],d=s[6],h=s[7],f=s[8],g=s[9],y=s[10],m=s[11],p=s[12],x=s[13],S=s[14],_=s[15];if(i[0].setComponents(c-r,h-l,m-f,_-p).normalize(),i[1].setComponents(c+r,h+l,m+f,_+p).normalize(),i[2].setComponents(c+a,h+u,m+g,_+x).normalize(),i[3].setComponents(c-a,h-u,m-g,_-x).normalize(),n)i[4].setComponents(o,d,y,S).normalize(),i[5].setComponents(c-o,h-d,m-y,_-S).normalize();else if(i[4].setComponents(c-o,h-d,m-y,_-S).normalize(),t===2e3)i[5].setComponents(c+o,h+d,m+y,_+S).normalize();else if(t===2001)i[5].setComponents(o,d,y,S).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=pg.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(bo.x=i.normal.x>0?e.max.x:e.min.x,bo.y=i.normal.y>0?e.max.y:e.min.y,bo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Qu=new at;class Ko{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Qu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Pi;n[i].setFromProjectionMatrix(Qu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Pi;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Ko().copy(this)}}class _a extends Mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var Ao=new H,Eo=new H,ed=new at,Yr=new xr,xo=new gn,el=new H,td=new H;class vr extends Tt{constructor(e=new wt,t=new _a){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Ao.fromBufferAttribute(t,i-1),Eo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ao.distanceTo(Eo);e.setAttribute("lineDistance",new ft(n,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(xo.copy(n.boundingSphere),xo.applyMatrix4(i),xo.radius+=s,e.ray.intersectsSphere(xo)===!1)return;ed.copy(i).invert(),Yr.copy(e.ray).applyMatrix4(ed);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,c=this.isLineSegments?2:1,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let g=h,y=f-1;g<y;g+=c){let m=l.getX(g),p=l.getX(g+1),x=_o(this,e,Yr,o,m,p,g);if(x)t.push(x)}if(this.isLineLoop){let g=l.getX(f-1),y=l.getX(h),m=_o(this,e,Yr,o,g,y,f-1);if(m)t.push(m)}}else{let h=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let g=h,y=f-1;g<y;g+=c){let m=_o(this,e,Yr,o,g,g+1,g);if(m)t.push(m)}if(this.isLineLoop){let g=_o(this,e,Yr,o,f-1,h,f-1);if(g)t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function _o(e,t,n,i,s,r,a){let o=e.geometry.attributes.position;if(Ao.fromBufferAttribute(o,s),Eo.fromBufferAttribute(o,r),n.distanceSqToSegment(Ao,Eo,el,td)>i)return;el.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(el);if(l<t.near||l>t.far)return;return{distance:l,point:td.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var nd=new H,id=new H;class jo extends vr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)nd.fromBufferAttribute(t,i),id.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+nd.distanceTo(id);e.setAttribute("lineDistance",new ft(n,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Yo extends vr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class va extends Mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var sd=new at,al=new xr,vo=new gn,yo=new H;class $i extends Tt{constructor(e=new wt,t=new va){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(vo.copy(n.boundingSphere),vo.applyMatrix4(i),vo.radius+=s,e.ray.intersectsSphere(vo)===!1)return;sd.copy(i).invert(),al.copy(e.ray).applyMatrix4(sd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,r.start),h=Math.min(c.count,r.start+r.count);for(let f=d,g=h;f<g;f++){let y=c.getX(f);yo.fromBufferAttribute(u,y),rd(yo,y,o,i,e,t,this)}}else{let d=Math.max(0,r.start),h=Math.min(u.count,r.start+r.count);for(let f=d,g=h;f<g;f++)yo.fromBufferAttribute(u,f),rd(yo,f,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function rd(e,t,n,i,s,r,a){let o=al.distanceSqToPoint(e);if(o<n){let c=new H;al.closestPointToPoint(e,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Jo extends Ht{constructor(e=[],t=301,n,i,s,r,a,o,c,l){super(e,t,n,i,s,r,a,o,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zo extends Ht{constructor(e,t,n,i,s,r,a,o,c){super(e,t,n,i,s,r,a,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qi extends Ht{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,c,l=1026,u=1){if(l!==1026&&l!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,s,r,a,o,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class $o extends Qi{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,c=1026){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,i,s,r,a,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Qo extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ui extends wt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],c=[],l=[],u=[],d=0,h=0;f("z","y","x",-1,-1,n,t,e,r,s,0),f("z","y","x",1,-1,n,t,-e,r,s,1),f("x","z","y",1,1,e,n,t,i,r,2),f("x","z","y",1,-1,e,n,-t,i,r,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(u,2));function f(g,y,m,p,x,S,_,A,E,b,v){let P=S/E,B=_/b,L=S/2,O=_/2,U=A/2,M=E+1,D=b+1,R=0,C=0,ee=new H;for(let z=0;z<D;z++){let X=z*B-O;for(let Y=0;Y<M;Y++){let oe=Y*P-L;ee[g]=oe*p,ee[y]=X*x,ee[m]=U,c.push(ee.x,ee.y,ee.z),ee[g]=0,ee[y]=0,ee[m]=A>0?1:-1,l.push(ee.x,ee.y,ee.z),u.push(Y/E),u.push(1-z/b),R+=1}}for(let z=0;z<b;z++)for(let X=0;X<E;X++){let Y=d+X+M*z,oe=d+X+M*(z+1),j=d+(X+1)+M*(z+1),ce=d+(X+1)+M*z;o.push(Y,oe,ce),o.push(oe,j,ce),C+=6}a.addGroup(h,C,v),h+=C,d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ui(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Es extends wt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let c=this;i=Math.floor(i),s=Math.floor(s);let l=[],u=[],d=[],h=[],f=0,g=[],y=n/2,m=0;if(p(),r===!1){if(e>0)x(!0);if(t>0)x(!1)}this.setIndex(l),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(h,2));function p(){let S=new H,_=new H,A=0,E=(t-e)/n;for(let b=0;b<=s;b++){let v=[],P=b/s,B=P*(t-e)+e;for(let L=0;L<=i;L++){let O=L/i,U=O*o+a,M=Math.sin(U),D=Math.cos(U);_.x=B*M,_.y=-P*n+y,_.z=B*D,u.push(_.x,_.y,_.z),S.set(M,E,D).normalize(),d.push(S.x,S.y,S.z),h.push(O,1-P),v.push(f++)}g.push(v)}for(let b=0;b<i;b++)for(let v=0;v<s;v++){let P=g[v][b],B=g[v+1][b],L=g[v+1][b+1],O=g[v][b+1];if(e>0||v!==0)l.push(P,B,O),A+=3;if(t>0||v!==s-1)l.push(B,L,O),A+=3}c.addGroup(m,A,0),m+=A}function x(S){let _=f,A=new Ee,E=new H,b=0,v=S===!0?e:t,P=S===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,y*P,0),d.push(0,P,0),h.push(.5,.5),f++;let B=f;for(let L=0;L<=i;L++){let U=L/i*o+a,M=Math.cos(U),D=Math.sin(U);E.x=v*D,E.y=y*P,E.z=v*M,u.push(E.x,E.y,E.z),d.push(0,P,0),A.x=M*.5+.5,A.y=D*.5*P+.5,h.push(A.x,A.y),f++}for(let L=0;L<i;L++){let O=_+L,U=B+L;if(S===!0)l.push(U,U+1,O);else l.push(U+1,U,O);b+=3}c.addGroup(m,b,S===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Es(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,c;while(a<=o)if(i=Math.floor(a+(o-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let l=n[i],d=n[i+1]-l,h=(r-l)/d;return(i+h)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new Ee:new H);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,i=[],s=[],r=[],a=new H,o=new at;for(let h=0;h<=e;h++){let f=h/e;i[h]=this.getTangentAt(f,new H)}s[0]=new H,r[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);if(l<=c)c=l,n.set(1,0,0);if(u<=c)c=u,n.set(0,1,0);if(d<=c)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),r[h]=r[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(dt(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(o.makeRotationAxis(a,f))}r[h].crossVectors(i[h],s[h])}if(t===!0){let h=Math.acos(dt(s[0].dot(s[e]),-1,1));if(h/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)h=-h;for(let f=1;f<=e;f++)s[f].applyMatrix4(o.makeRotationAxis(i[f],h*f)),r[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class ya extends Bn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new Ee){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=o-this.aX,h=c-this.aY;o=d*l-h*u+this.aX,c=d*u+h*l+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class xh extends ya{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function _h(){let e=0,t=0,n=0,i=0;function s(r,a,o,c){e=r,t=o,n=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var ad=new H,od=new H,tl=new _h,nl=new _h,il=new _h;class Rs extends Bn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new H){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let c,l;if(this.closed||a>0)c=i[(a-1)%s];else od.subVectors(i[0],i[1]).add(i[0]),c=od;let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s)l=i[(a+2)%s];else ad.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=ad;if(this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),h),g=Math.pow(u.distanceToSquared(d),h),y=Math.pow(d.distanceToSquared(l),h);if(g<1e-4)g=1;if(f<1e-4)f=g;if(y<1e-4)y=g;tl.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,f,g,y),nl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,f,g,y),il.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,f,g,y)}else if(this.curveType==="catmullrom")tl.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),nl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),il.initCatmullRom(c.z,u.z,d.z,l.z,this.tension);return n.set(tl.calc(o),nl.calc(o),il.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new H().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function cd(e,t,n,i,s){let r=(i-t)*.5,a=(s-n)*.5,o=e*e,c=e*o;return(2*n-2*i+r+a)*c+(-3*n+3*i-2*r-a)*o+r*e+n}function mg(e,t){let n=1-e;return n*n*t}function gg(e,t){return 2*(1-e)*e*t}function bg(e,t){return e*e*t}function ea(e,t,n,i){return mg(e,t)+gg(e,n)+bg(e,i)}function xg(e,t){let n=1-e;return n*n*n*t}function _g(e,t){let n=1-e;return 3*n*n*e*t}function vg(e,t){return 3*(1-e)*e*e*t}function yg(e,t){return e*e*e*t}function ta(e,t,n,i,s){return xg(e,t)+_g(e,n)+vg(e,i)+yg(e,s)}class ec extends Bn{constructor(e=new Ee,t=new Ee,n=new Ee,i=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ee){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(ta(e,i.x,s.x,r.x,a.x),ta(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class vh extends Bn{constructor(e=new H,t=new H,n=new H,i=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new H){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(ta(e,i.x,s.x,r.x,a.x),ta(e,i.y,s.y,r.y,a.y),ta(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class tc extends Bn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yh extends Bn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nc extends Bn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(ea(e,i.x,s.x,r.x),ea(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sh extends Bn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(ea(e,i.x,s.x,r.x),ea(e,i.y,s.y,r.y),ea(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ic extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],c=i[r],l=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(cd(a,o.x,c.x,l.x,u.x),cd(a,o.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ee().fromArray(i))}return this}}var ol=Object.freeze({__proto__:null,ArcCurve:xh,CatmullRomCurve3:Rs,CubicBezierCurve:ec,CubicBezierCurve3:vh,EllipseCurve:ya,LineCurve:tc,LineCurve3:yh,QuadraticBezierCurve:nc,QuadraticBezierCurve3:Sh,SplineCurve:ic});class Mh extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ol[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),c=o===0?0:1-r/o;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let c=0;c<o.length;c++){let l=o[c];if(n&&n.equals(l))continue;t.push(l),n=l}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ol[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Ro extends Mh{constructor(e){if(super(),this.type="Path",this.currentPoint=new Ee,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new tc(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new nc(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new ec(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i),new Ee(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ic(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let c=new ya(e,t,n,i,s,r,a,o);if(this.curves.length>0){let u=c.getPoint(0);if(!u.equals(this.currentPoint))this.lineTo(u.x,u.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Sa extends Ro{constructor(e){super(e),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ro().fromJSON(i))}return this}}function Sg(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=yf(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i)r=Eg(e,t,r,n);if(e.length>80*n){o=e[0],c=e[1];let u=o,d=c;for(let h=n;h<s;h+=n){let f=e[h],g=e[h+1];if(f<o)o=f;if(g<c)c=g;if(f>u)u=f;if(g>d)d=g}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return ia(r,a,n,o,c,l,0),a}function yf(e,t,n,i,s){let r;if(s===kg(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=ld(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=ld(a/i|0,e[a],e[a+1],r);if(r&&or(r,r.next))ra(r),r=r.next;return r}function ys(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(or(n,n.next)||zt(n.prev,n,n.next)===0)){if(ra(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function ia(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)Lg(e,i,s,r);let o=e;while(e.prev!==e.next){let c=e.prev,l=e.next;if(r?wg(e,i,s,r):Mg(e)){t.push(c.i,e.i,l.i),ra(e),e=l.next,o=l.next;continue}if(e=l,e===o){if(!a)ia(ys(e),t,n,i,s,r,1);else if(a===1)e=Tg(ys(e),t),ia(e,t,n,i,s,r,2);else if(a===2)Ag(e,t,n,i,s,r);break}}}function Mg(e){let t=e.prev,n=e,i=e.next;if(zt(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,c=n.y,l=i.y,u=Math.min(s,r,a),d=Math.min(o,c,l),h=Math.max(s,r,a),f=Math.max(o,c,l),g=i.next;while(g!==t){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&Jr(s,o,r,c,a,l,g.x,g.y)&&zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function wg(e,t,n,i){let s=e.prev,r=e,a=e.next;if(zt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,c,l),g=Math.min(u,d,h),y=Math.max(o,c,l),m=Math.max(u,d,h),p=cl(f,g,t,n,i),x=cl(y,m,t,n,i),{prevZ:S,nextZ:_}=e;while(S&&S.z>=p&&_&&_.z<=x){if(S.x>=f&&S.x<=y&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Jr(o,u,c,d,l,h,S.x,S.y)&&zt(S.prev,S,S.next)>=0)return!1;if(S=S.prevZ,_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Jr(o,u,c,d,l,h,_.x,_.y)&&zt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}while(S&&S.z>=p){if(S.x>=f&&S.x<=y&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Jr(o,u,c,d,l,h,S.x,S.y)&&zt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}while(_&&_.z<=x){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Jr(o,u,c,d,l,h,_.x,_.y)&&zt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Tg(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!or(i,s)&&Mf(i,n,n.next,s)&&sa(i,s)&&sa(s,i))t.push(i.i,n.i,s.i),ra(n),ra(n.next),n=e=s;n=n.next}while(n!==e);return ys(n)}function Ag(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&Fg(a,o)){let c=wf(a,o);a=ys(a,a.next),c=ys(c,c.next),ia(a,t,n,i,s,r,0),ia(c,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function Eg(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:e.length,l=yf(e,o,c,i,!1);if(l===l.next)l.steiner=!0;s.push(Dg(l))}s.sort(Rg);for(let r=0;r<s.length;r++)n=Cg(s[r],n);return n}function Rg(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function Cg(e,t){let n=Pg(e,t);if(!n)return t;let i=wf(n,e);return ys(i,i.next),ys(n,n.next)}function Pg(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(or(e,n))return n;do{if(or(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r){if(r=d,a=n.x<n.next.x?n:n.next,d===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;n=a;do{if(i>=n.x&&n.x>=c&&i!==n.x&&Sf(s<l?i:r,s,c,l,s<l?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);if(sa(n,e)&&(d<u||d===u&&(n.x>a.x||n.x===a.x&&Ig(a,n))))a=n,u=d}n=n.next}while(n!==o);return a}function Ig(e,t){return zt(e.prev,e,t.prev)<0&&zt(t.next,e,e.next)<0}function Lg(e,t,n,i){let s=e;do{if(s.z===0)s.z=cl(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Ng(s)}function Ng(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let l=0;l<n;l++)if(o++,a=a.nextZ,!a)break;let c=n;while(o>0||c>0&&a){if(o!==0&&(c===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,c--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function cl(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Dg(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function Sf(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Jr(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&Sf(e,t,n,i,s,r,a,o)}function Fg(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Ug(e,t)&&(sa(e,t)&&sa(t,e)&&Og(e,t)&&(zt(e.prev,e,t.prev)||zt(e,t.prev,t))||or(e,t)&&zt(e.prev,e,e.next)>0&&zt(t.prev,t,t.next)>0)}function zt(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function or(e,t){return e.x===t.x&&e.y===t.y}function Mf(e,t,n,i){let s=Mo(zt(e,t,n)),r=Mo(zt(e,t,i)),a=Mo(zt(n,i,e)),o=Mo(zt(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&So(e,n,t))return!0;if(r===0&&So(e,i,t))return!0;if(a===0&&So(n,e,i))return!0;if(o===0&&So(n,t,i))return!0;return!1}function So(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Mo(e){return e>0?1:e<0?-1:0}function Ug(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Mf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function sa(e,t){return zt(e.prev,e,e.next)<0?zt(e,t,e.next)>=0&&zt(e,e.prev,t)>=0:zt(e,t,e.prev)<0||zt(e,e.next,t)<0}function Og(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function wf(e,t){let n=ll(e.i,e.x,e.y),i=ll(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function ld(e,t,n,i){let s=ll(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function ra(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function ll(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kg(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class Tf{static triangulate(e,t,n=2){return Sg(e,t,n)}}class xs{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return xs.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];hd(e),ud(n,e);let r=e.length;t.forEach(hd);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,ud(n,t[o]);let a=Tf.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function hd(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function ud(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class Ma extends wt{constructor(e=new Sa([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let c=e[a];r(c)}this.setAttribute("position",new ft(i,3)),this.setAttribute("uv",new ft(s,2)),this.computeVertexNormals();function r(a){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:h-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,p=t.UVGenerator!==void 0?t.UVGenerator:Bg,x,S=!1,_,A,E,b;if(m){x=m.getSpacedPoints(l),S=!0,d=!1;let F=m.isCatmullRomCurve3?m.closed:!1;_=m.computeFrenetFrames(l,F),A=new H,E=new H,b=new H}if(!d)y=0,h=0,f=0,g=0;let v=a.extractPoints(c),{shape:P,holes:B}=v;if(!xs.isClockWise(P)){P=P.reverse();for(let F=0,V=B.length;F<V;F++){let K=B[F];if(xs.isClockWise(K))B[F]=K.reverse()}}function O(F){let he=F[0];for(let ie=1;ie<=F.length;ie++){let te=ie%F.length,ue=F[te],me=ue.x-he.x,Me=ue.y-he.y,ye=me*me+Me*Me,N=Math.max(Math.abs(ue.x),Math.abs(ue.y),Math.abs(he.x),Math.abs(he.y)),Be=10000000000000001e-36*N*N;if(ye<=Be){F.splice(te,1),ie--;continue}he=ue}}O(P),B.forEach(O);let U=B.length,M=P;for(let F=0;F<U;F++){let V=B[F];P=P.concat(V)}function D(F,V,K){if(!V)ot("ExtrudeGeometry: vec does not exist");return F.clone().addScaledVector(V,K)}let R=P.length;function C(F,V,K){let he,ie,te,ue=F.x-V.x,me=F.y-V.y,Me=K.x-F.x,ye=K.y-F.y,N=ue*ue+me*me,Be=ue*ye-me*Me;if(Math.abs(Be)>Number.EPSILON){let He=Math.sqrt(N),mt=Math.sqrt(Me*Me+ye*ye),Pe=V.x-me/He,ht=V.y+ue/He,tt=K.x-ye/mt,st=K.y+Me/mt,Kt=((tt-Pe)*ye-(st-ht)*Me)/(ue*ye-me*Me);he=Pe+ue*Kt-F.x,ie=ht+me*Kt-F.y;let I=he*he+ie*ie;if(I<=2)return new Ee(he,ie);else te=Math.sqrt(I/2)}else{let He=!1;if(ue>Number.EPSILON){if(Me>Number.EPSILON)He=!0}else if(ue<-Number.EPSILON){if(Me<-Number.EPSILON)He=!0}else if(Math.sign(me)===Math.sign(ye))He=!0;if(He)he=-me,ie=ue,te=Math.sqrt(N);else he=ue,ie=me,te=Math.sqrt(N/2)}return new Ee(he/te,ie/te)}let ee=[];for(let F=0,V=M.length,K=V-1,he=F+1;F<V;F++,K++,he++){if(K===V)K=0;if(he===V)he=0;ee[F]=C(M[F],M[K],M[he])}let z=[],X,Y=ee.concat();for(let F=0,V=U;F<V;F++){let K=B[F];X=[];for(let he=0,ie=K.length,te=ie-1,ue=he+1;he<ie;he++,te++,ue++){if(te===ie)te=0;if(ue===ie)ue=0;X[he]=C(K[he],K[te],K[ue])}z.push(X),Y=Y.concat(X)}let oe;if(y===0)oe=xs.triangulateShape(M,B);else{let F=[],V=[];for(let K=0;K<y;K++){let he=K/y,ie=h*Math.cos(he*Math.PI/2),te=f*Math.sin(he*Math.PI/2)+g;for(let ue=0,me=M.length;ue<me;ue++){let Me=D(M[ue],ee[ue],te);if(Se(Me.x,Me.y,-ie),he===0)F.push(Me)}for(let ue=0,me=U;ue<me;ue++){let Me=B[ue];X=z[ue];let ye=[];for(let N=0,Be=Me.length;N<Be;N++){let He=D(Me[N],X[N],te);if(Se(He.x,He.y,-ie),he===0)ye.push(He)}if(he===0)V.push(ye)}}oe=xs.triangulateShape(F,V)}let j=oe.length,ce=f+g;for(let F=0;F<R;F++){let V=d?D(P[F],Y[F],ce):P[F];if(!S)Se(V.x,V.y,0);else E.copy(_.normals[0]).multiplyScalar(V.x),A.copy(_.binormals[0]).multiplyScalar(V.y),b.copy(x[0]).add(E).add(A),Se(b.x,b.y,b.z)}for(let F=1;F<=l;F++)for(let V=0;V<R;V++){let K=d?D(P[V],Y[V],ce):P[V];if(!S)Se(K.x,K.y,u/l*F);else E.copy(_.normals[F]).multiplyScalar(K.x),A.copy(_.binormals[F]).multiplyScalar(K.y),b.copy(x[F]).add(E).add(A),Se(b.x,b.y,b.z)}for(let F=y-1;F>=0;F--){let V=F/y,K=h*Math.cos(V*Math.PI/2),he=f*Math.sin(V*Math.PI/2)+g;for(let ie=0,te=M.length;ie<te;ie++){let ue=D(M[ie],ee[ie],he);Se(ue.x,ue.y,u+K)}for(let ie=0,te=B.length;ie<te;ie++){let ue=B[ie];X=z[ie];for(let me=0,Me=ue.length;me<Me;me++){let ye=D(ue[me],X[me],he);if(!S)Se(ye.x,ye.y,u+K);else Se(ye.x,ye.y+x[l-1].y,x[l-1].x+K)}}}ve(),Te();function ve(){let F=i.length/3;if(d){let V=0,K=R*V;for(let he=0;he<j;he++){let ie=oe[he];Ze(ie[2]+K,ie[1]+K,ie[0]+K)}V=l+y*2,K=R*V;for(let he=0;he<j;he++){let ie=oe[he];Ze(ie[0]+K,ie[1]+K,ie[2]+K)}}else{for(let V=0;V<j;V++){let K=oe[V];Ze(K[2],K[1],K[0])}for(let V=0;V<j;V++){let K=oe[V];Ze(K[0]+R*l,K[1]+R*l,K[2]+R*l)}}n.addGroup(F,i.length/3-F,0)}function Te(){let F=i.length/3,V=0;Ce(M,V),V+=M.length;for(let K=0,he=B.length;K<he;K++){let ie=B[K];Ce(ie,V),V+=ie.length}n.addGroup(F,i.length/3-F,1)}function Ce(F,V){let K=F.length;while(--K>=0){let he=K,ie=K-1;if(ie<0)ie=F.length-1;for(let te=0,ue=l+y*2;te<ue;te++){let me=R*te,Me=R*(te+1),ye=V+he+me,N=V+ie+me,Be=V+ie+Me,He=V+he+Me;W(ye,N,Be,He)}}}function Se(F,V,K){o.push(F),o.push(V),o.push(K)}function Ze(F,V,K){G(F),G(V),G(K);let he=i.length/3,ie=p.generateTopUV(n,i,he-3,he-2,he-1);Z(ie[0]),Z(ie[1]),Z(ie[2])}function W(F,V,K,he){G(F),G(V),G(he),G(V),G(K),G(he);let ie=i.length/3,te=p.generateSideWallUV(n,i,ie-6,ie-3,ie-2,ie-1);Z(te[0]),Z(te[1]),Z(te[3]),Z(te[1]),Z(te[2]),Z(te[3])}function G(F){i.push(o[F*3+0]),i.push(o[F*3+1]),i.push(o[F*3+2])}function Z(F){s.push(F.x),s.push(F.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return zg(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new ol[i.type]().fromJSON(i);return new Ma(n,e.options)}}var Bg={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],u=t[s*3+1];return[new Ee(r,a),new Ee(o,c),new Ee(l,u)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],c=t[n*3+2],l=t[i*3],u=t[i*3+1],d=t[i*3+2],h=t[s*3],f=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];if(Math.abs(o-u)<Math.abs(a-l))return[new Ee(a,1-c),new Ee(l,1-d),new Ee(h,1-g),new Ee(y,1-p)];else return[new Ee(o,1-c),new Ee(u,1-d),new Ee(f,1-g),new Ee(m,1-p)]}};function zg(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class yr extends wt{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=dt(i,0,Math.PI*2);let s=[],r=[],a=[],o=[],c=[],l=1/t,u=new H,d=new Ee,h=new H,f=new H,g=new H,y=0,m=0;for(let p=0;p<=e.length-1;p++)switch(p){case 0:y=e[p+1].x-e[p].x,m=e[p+1].y-e[p].y,h.x=m*1,h.y=-y,h.z=m*0,g.copy(h),h.normalize(),o.push(h.x,h.y,h.z);break;case e.length-1:g.normalize(),o.push(g.x,g.y,g.z);break;default:y=e[p+1].x-e[p].x,m=e[p+1].y-e[p].y,h.x=m*1,h.y=-y,h.z=m*0,f.copy(h),h.x+=g.x,h.y+=g.y,h.z+=g.z,h.normalize(),o.push(h.x,h.y,h.z),g.copy(f)}for(let p=0;p<=t;p++){let x=n+p*l*i,S=Math.sin(x),_=Math.cos(x);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*S,u.y=e[A].y,u.z=e[A].x*_,r.push(u.x,u.y,u.z),d.x=p/t,d.y=A/(e.length-1),a.push(d.x,d.y);let E=o[3*A+0]*S,b=o[3*A+1],v=o[3*A+0]*_;c.push(E,b,v)}}for(let p=0;p<t;p++)for(let x=0;x<e.length-1;x++){let S=x+p*e.length,_=S,A=S+e.length,E=S+e.length+1,b=S+1;s.push(_,A,b),s.push(E,b,A)}this.setIndex(s),this.setAttribute("position",new ft(r,3)),this.setAttribute("uv",new ft(a,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yr(e.points,e.segments,e.phiStart,e.phiLength)}}class Ni extends wt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),c=a+1,l=o+1,u=e/a,d=t/o,h=[],f=[],g=[],y=[];for(let m=0;m<l;m++){let p=m*d-r;for(let x=0;x<c;x++){let S=x*u-s;f.push(S,-p,0),g.push(0,0,1),y.push(x/a),y.push(1-m/o)}}for(let m=0;m<o;m++)for(let p=0;p<a;p++){let x=p+c*m,S=p+c*(m+1),_=p+1+c*(m+1),A=p+1+c*m;h.push(x,S,A),h.push(S,_,A)}this.setIndex(h),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(g,3)),this.setAttribute("uv",new ft(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.width,e.height,e.widthSegments,e.heightSegments)}}class wa extends wt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),c=0,l=[],u=new H,d=new H,h=[],f=[],g=[],y=[];for(let m=0;m<=n;m++){let p=[],x=m/n,S=r+x*a,_=e*Math.cos(S),A=Math.sqrt(e*e-_*_),E=0;if(m===0&&r===0)E=.5/t;else if(m===n&&o===Math.PI)E=-.5/t;for(let b=0;b<=t;b++){let v=b/t,P=i+v*s;u.x=-A*Math.cos(P),u.y=_,u.z=A*Math.sin(P),f.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),y.push(v+E,1-x),p.push(c++)}l.push(p)}for(let m=0;m<n;m++)for(let p=0;p<t;p++){let x=l[m][p+1],S=l[m][p],_=l[m+1][p],A=l[m+1][p+1];if(m!==0||r>0)h.push(x,S,A);if(m!==n-1||o<Math.PI)h.push(S,_,A)}this.setIndex(h),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(g,3)),this.setAttribute("uv",new ft(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Cs(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(dd(s))if(s.isRenderTargetTexture)Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(dd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function bn(e){let t={};for(let n=0;n<e.length;n++){let i=Cs(e[n]);for(let s in i)t[s]=i[s]}return t}function dd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Gg(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function wh(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return gt.workingColorSpace}var Af={clone:Cs,merge:bn},Hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dt extends Mn{constructor(e){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hg,this.fragmentShader=Wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=Gg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(i.value);break;case"v3":this.uniforms[n].value=new H().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(i.value);break;case"m4":this.uniforms[n].value=new at().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Th extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Sr extends Mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wn extends Sr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return _s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){_s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Ah extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Eh extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ki(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Zr(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Vg(e){function t(s,r){return e[s]-e[r]}let n=e.length,i=Array(n);for(let s=0;s!==n;++s)i[s]=s;return i.sort(t),i}function fd(e,t,n){let i=e.length,s=new e.constructor(i);for(let r=0,a=0;a!==i;++r){let o=n[r]*t;for(let c=0;c!==t;++c)s[a++]=e[o+c]}return s}function qg(e,t,n,i){let s=1,r=e[0];while(r!==void 0&&r[i]===void 0)r=e[s++];if(r===void 0)return;let a=r[i];if(a===void 0)return;if(Array.isArray(a))do{if(a=r[i],a!==void 0)t.push(r.time),n.push(...a);r=e[s++]}while(r!==void 0);else if(a.toArray!==void 0)do{if(a=r[i],a!==void 0)t.push(r.time),a.toArray(n,n.length);r=e[s++]}while(r!==void 0);else do{if(a=r[i],a!==void 0)t.push(r.time),n.push(a);r=e[s++]}while(r!==void 0)}class Di{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let r;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}r=t.length;break n}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break t}r=n,n=0;break n}break e}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Rh extends Di{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(o-n),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,h=this._weightNext,f=(n-t)/(i-t),g=f*f,y=g*f,m=-d*y+2*d*g-d*f,p=(1+d)*y+(-1.5-2*d)*g+(-.5+d)*f+1,x=(-1-h)*y+(1.5+h)*g+.5*f,S=h*y-h*g;for(let _=0;_!==a;++_)s[_]=m*r[l+_]+p*r[c+_]+x*r[o+_]+S*r[u+_];return s}}class sc extends Di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=(n-t)/(i-t),u=1-l;for(let d=0;d!==a;++d)s[d]=r[c+d]*u+r[o+d]*l;return s}}class Ch extends Di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ph extends Di{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=this.inTangents,u=this.outTangents;if(!l||!u){let f=(n-t)/(i-t),g=1-f;for(let y=0;y!==a;++y)s[y]=r[c+y]*g+r[o+y]*f;return s}let d=a*2,h=e-1;for(let f=0;f!==a;++f){let g=r[c+f],y=r[o+f],m=h*d+f*2,p=u[m],x=u[m+1],S=e*d+f*2,_=l[S],A=l[S+1],E=Kg(n,t,p,_,i);s[f]=Ef(E,g,x,A,y)}return s}}function Ef(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Xg(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Kg(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Ef(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let c=Xg(r,t,n,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}class Ln{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ki(t,this.TimeBufferType),this.values=Ki(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ki(e.times,Array),values:Ki(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Zr(e.settings))n.settings={inTangents:Ki(e.settings.inTangents,Array),outTangents:Ki(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ph(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Zr(this.settings))pd(this.settings.inTangents,e),pd(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Zr(this.settings))md(this.settings.inTangents,e),md(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)ot("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)ot("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){ot("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){ot("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Lm(i))for(let a=0,o=i.length;a!==o;++a){let c=i[a];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,c=e[a],l=e[a+1];if(c!==l&&(a!==1||c!==e[0]))if(!i){let u=a*n,d=u-n,h=u+n;for(let f=0;f!==n;++f){let g=t[u+f];if(g!==t[d+f]||g!==t[h+f]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let u=a*n,d=r*n;for(let h=0;h!==n;++h)t[d+h]=t[u+h]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,c=0;c!==n;++c)t[o+c]=t[a+c];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Zr(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function pd(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function md(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=2301;class es extends Ln{constructor(e,t,n){super(e,t,n)}}es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=2300;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;class rc extends Ln{constructor(e,t,n,i){super(e,t,n,i)}}rc.prototype.ValueTypeName="color";class ts extends Ln{constructor(e,t,n,i){super(e,t,n,i)}}ts.prototype.ValueTypeName="number";class Ih extends Di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),c=e*a;for(let l=c+a;c!==l;c+=4)Gt.slerpFlat(s,0,r,c-a,r,c,o);return s}}class ns extends Ln{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ih(this.times,this.values,this.getValueSize(),e)}}ns.prototype.ValueTypeName="quaternion";ns.prototype.InterpolantFactoryMethodSmooth=void 0;class is extends Ln{constructor(e,t,n){super(e,t,n)}}is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=2300;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;class Ps extends Ln{constructor(e,t,n,i){super(e,t,n,i)}}Ps.prototype.ValueTypeName="vector";class cr{constructor(e="",t=-1,n=[],i=2500){if(this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=$n(),this.userData={},this.duration<0)this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(Yg(n[r]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=n.length;s!==r;++s)t.push(Ln.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,r=[];for(let a=0;a<s;a++){let o=[],c=[];o.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let l=Vg(o);if(o=fd(o,1,l),c=fd(c,1,l),!i&&o[0]===0)o.push(s),c.push(c[0]);r.push(new ts(".morphTargetInfluences["+t[a].name+"]",o,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,o=e.length;a<o;a++){let c=e[a],l=c.name.match(s);if(l&&l.length>1){let u=l[1],d=i[u];if(!d)i[u]=d=[];d.push(c)}}let r=[];for(let a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return r}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function jg(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ts;case"vector":case"vector2":case"vector3":case"vector4":return Ps;case"color":return rc;case"quaternion":return ns;case"bool":case"boolean":return es;case"string":return is}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function Yg(e){if(e.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=jg(e.type);if(e.times===void 0){let i=[],s=[];qg(e.keys,i,s,"value"),e.times=i,e.values=s}let n;if(t.parse!==void 0)n=t.parse(e);else n=new t(e.name,e.times,e.values,e.interpolation);if(Zr(e.settings))n.settings={inTangents:Ki(e.settings.inTangents,Float32Array),outTangents:Ki(e.settings.outTangents,Float32Array)};return n}var ri={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;if(gd(e))return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;if(gd(e))return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function gd(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch(t){return!1}}class Lh{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(l){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(l,r,a)}s=!0},this.itemEnd=function(l){if(r++,i.onProgress!==void 0)i.onProgress(l,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(l){if(i.onError!==void 0)i.onError(l)},this.resolveURL=function(l){if(l=l.normalize("NFC"),o)return o(l);return l},this.setURLModifier=function(l){return o=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){let u=c.indexOf(l);if(u!==-1)c.splice(u,2);return this},this.getHandler=function(l){for(let u=0,d=c.length;u<d;u+=2){let h=c[u],f=c[u+1];if(h.global)h.lastIndex=0;if(h.test(l))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Rf=new Lh;class Fi{constructor(e){if(this.manager=e!==void 0?e:Rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ri={};class Cf extends Error{constructor(e,t){super(e),this.response=t}}class Ta extends Fi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=ri.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{if(t)t(s);this.manager.itemEnd(e)},0);return}if(Ri[e]!==void 0){Ri[e].push({onLoad:t,onProgress:n,onError:i});return}Ri[e]=[],Ri[e].push({onLoad:t,onProgress:n,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,o=this.responseType;fetch(r).then((c)=>{if(c.status===200||c.status===0){if(c.status===0)Qe("FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let l=Ri[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),h=d?parseInt(d):0,f=h!==0,g=0,y=new ReadableStream({start(m){p();function p(){u.read().then(({done:x,value:S})=>{if(x)m.close();else{g+=S.byteLength;let _=new ProgressEvent("progress",{lengthComputable:f,loaded:g,total:h});for(let A=0,E=l.length;A<E;A++){let b=l[A];if(b.onProgress)b.onProgress(_)}m.enqueue(S),p()}},(x)=>{m.error(x)})}}});return new Response(y)}else throw new Cf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then((c)=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((l)=>new DOMParser().parseFromString(l,a));case"json":return c.json();default:if(a==="")return c.text();else{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,h=new TextDecoder(d);return c.arrayBuffer().then((f)=>h.decode(f))}}}).then((c)=>{ri.add(`file:${e}`,c);let l=Ri[e];delete Ri[e];for(let u=0,d=l.length;u<d;u++){let h=l[u];if(h.onLoad)h.onLoad(c)}}).catch((c)=>{let l=Ri[e];if(l===void 0)throw this.manager.itemError(e),c;delete Ri[e];for(let u=0,d=l.length;u<d;u++){let h=l[u];if(h.onError)h.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var tr=new WeakMap;class Nh extends Fi{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=ri.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let u=tr.get(r);if(u===void 0)u=[],tr.set(r,u);u.push({onLoad:t,onError:i})}return r}let a=rr("img");function o(){if(l(),t)t(this);let u=tr.get(this)||[];for(let d=0;d<u.length;d++){let h=u[d];if(h.onLoad)h.onLoad(this)}tr.delete(this),s.manager.itemEnd(e)}function c(u){if(l(),i)i(u);ri.remove(`image:${e}`);let d=tr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];if(f.onError)f.onError(u)}tr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function l(){a.removeEventListener("load",o,!1),a.removeEventListener("error",c,!1)}if(a.addEventListener("load",o,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)a.crossOrigin=this.crossOrigin}return ri.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class Mr extends Fi{constructor(e){super(e)}load(e,t,n,i){let s=new Ht,r=new Nh(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){if(s.image=a,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class Aa extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var sl=new at,bd=new H,xd=new H;class Ea{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(bd),xd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sl,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,c=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1);else t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1);t.multiply(sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var wo=new H,To=new Gt,ii=new H;class ac extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(wo,To,ii),ii.x===1&&ii.y===1&&ii.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(wo,To,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){if(super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(wo,To,ii),ii.x===1&&ii.y===1&&ii.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(wo,To,ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var Xi=new H,_d=new Ee,vd=new Ee;class cn extends ac{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vs*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,_d,vd),t.subVectors(vd,_d)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($r*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:c}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/c,i*=r.width/o,n*=r.height/c}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Pf extends Ea{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=vs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;if(n!==t.fov||i!==t.aspect||s!==t.far)t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix();super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class oc extends Aa{constructor(e,t,n=0,i=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Pf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);if(t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture)t.object.map=this.map.toJSON(e).uuid;return t.object.shadow=this.shadow.toJSON(),t}}class If extends Ea{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}}class cc extends Aa{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new If}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class wr extends ac{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=l*this.view.offsetY,o=a-l*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Lf extends Ea{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class lc extends Aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Lf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ss{static extractUrlBase(e){let t=e.lastIndexOf("/");if(t===-1)return"./";return e.slice(0,t+1)}static resolveURL(e,t){if(typeof e!=="string"||e==="")return"";if(/^https?:\/\//i.test(t)&&/^\//.test(e))t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(e))return e;if(/^data:.*,.*$/i.test(e))return e;if(/^blob:.*$/i.test(e))return e;return t+e}}class hc extends wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}var rl=new WeakMap;class uc extends Fi{constructor(e){if(super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")Qe("ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")Qe("ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=ri.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then((c)=>{if(rl.has(r)===!0){if(i)i(rl.get(r));s.manager.itemError(e),s.manager.itemEnd(e)}else{if(t)t(c);s.manager.itemEnd(e)}});return}setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){if(ri.add(`image-bitmap:${e}`,c),t)t(c);return s.manager.itemEnd(e),c}).catch(function(c){if(i)i(c);rl.set(o,c),ri.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});ri.add(`image-bitmap:${e}`,o),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var nr=-90,ir=1;class Ra extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new cn(nr,ir,e,t);i.layers=this.layers,this.add(i);let s=new cn(nr,ir,e,t);s.layers=this.layers,this.add(s);let r=new cn(nr,ir,e,t);r.layers=this.layers,this.add(r);let a=new cn(nr,ir,e,t);a.layers=this.layers,this.add(a);let o=new cn(nr,ir,e,t);o.layers=this.layers,this.add(o);let c=new cn(nr,ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;if(e.isWebGLRenderer===!0)y=e.state.buffers.depth.getReversed();else y=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),y&&e.autoClear===!1)e.clearDepth();e.render(t,l),e.setRenderTarget(u,d,h),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class Dh extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Fh{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,r;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,r=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,r=this.cumulativeWeight;if(r===0){for(let a=0;a!==i;++a)n[s+a]=n[a];r=t}else{r+=t;let a=t/r;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=r}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;if(this.cumulativeWeightAdditive===0)this._setIdentity();this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let o=t*this._origIndex;this._mixBufferRegion(n,i,o,1-s,t)}if(r>0)this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let o=t,c=t+t;o!==c;++o)if(n[o]!==n[o+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,r=i;s!==r;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let r=0;r!==s;++r)e[t+r]=e[n+r]}_slerp(e,t,n,i){Gt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let r=this._workIndex*s;Gt.multiplyQuaternionsFlat(e,r,e,t,e,n),Gt.slerpFlat(e,t,e,t,e,r,i)}_lerp(e,t,n,i,s){let r=1-i;for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]*r+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let r=0;r!==s;++r){let a=t+r;e[a]=e[a]+e[n+r]*i}}}var Uh="\\[\\]\\.:\\/",Jg=new RegExp("["+Uh+"]","g"),Oh="[^"+Uh+"]",Zg="[^"+Uh.replace("\\.","")+"]",$g=/((?:WC+[\/:])*)/.source.replace("WC",Oh),Qg=/(WCOD+)?/.source.replace("WCOD",Zg),e0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),t0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),n0=new RegExp("^"+$g+Qg+e0+t0+"$"),i0=["material","materials","bones","map"];class Nf{constructor(e,t,n){let i=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class St{constructor(e,t,n){this.path=t,this.parsedPath=n||St.parseTrackName(t),this.node=St.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new St(e,t,n);else return new St.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jg,"")}static parseTrackName(e){let t=n0.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(i0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=St.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}St.Composite=Nf;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class kh{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,r=s.length,a=Array(r),o={endingStart:2400,endingEnd:2400};for(let c=0;c!==r;++c){let l=s[c].createInterpolant(null);a[c]=l,l.settings=o}this._interpolantSettings=o,this._interpolants=a,this._propertyBindings=Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,r=s/i,a=i/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,r,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;if(e!==null)this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e);return this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,r=this.timeScale,a=this._timeScaleInterpolant;if(a===null)a=i._lendControlInterpolant(),this._timeScaleInterpolant=a;let o=a.parameterPositions,c=a.sampleValues;return o[0]=s,o[1]=s+n,c[0]=e/r,c[1]=t/r,this}stopWarping(){let e=this._timeScaleInterpolant;if(e!==null)this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e);return this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let o=(e-s)*n;if(o<0||n===0)t=0;else this._startTime=null,t=n*o}t*=this._updateTimeScale(e);let r=this._updateTime(t),a=this._updateWeight(e);if(a>0){let o=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case 2501:for(let l=0,u=o.length;l!==u;++l)o[l].evaluate(r),c[l].accumulateAdditive(a);break;case 2500:default:for(let l=0,u=o.length;l!==u;++l)o[l].evaluate(r),c[l].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];if(t*=i,e>n.parameterPositions[1]){if(this.stopFading(),i===0)this.enabled=!1}}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];if(t*=i,e>n.parameterPositions[1]){if(t===0)this.paused=!0;else{if(this._restoreTimeScale!==null)t=this._restoreTimeScale;this.timeScale=t}this.stopWarping()}}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,r=n===2202;if(e===0){if(s===-1)return i;return r&&(s&1)===1?t-i:i}if(n===2200){if(s===-1)this._loopCount=0,this._setEndings(!0,!0,!1);e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1)if(e>=0)s=0,this._setEndings(!0,this.repetitions===0,r);else this._setEndings(this.repetitions===0,!0,r);if(i>=t||i<0){let a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);let o=this.repetitions-s;if(o<=0){if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1})}else{if(o===1){let c=e<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=s,this.time=i;if(r&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;if(n)i.endingStart=2401,i.endingEnd=2401;else{if(e)i.endingStart=this.zeroSlopeAtStart?2401:2400;else i.endingStart=2402;if(t)i.endingEnd=this.zeroSlopeAtEnd?2401:2400;else i.endingEnd=2402}}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,r=this._weightInterpolant;if(r===null)r=i._lendControlInterpolant(),this._weightInterpolant=r;let a=r.parameterPositions,o=r.sampleValues;return a[0]=s,o[0]=t,a[1]=s+e,o[1]=n,this}}var s0=new Float32Array(1);class dc extends li{constructor(e){if(super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,{_propertyBindings:r,_interpolants:a}=e,o=n.uuid,c=this._bindingsByRootAndName,l=c[o];if(l===void 0)l={},c[o]=l;for(let u=0;u!==s;++u){let d=i[u],h=d.name,f=l[h];if(f!==void 0)++f.referenceCount,r[u]=f;else{if(f=r[u],f!==void 0){if(f._cacheIndex===null)++f.referenceCount,this._addInactiveBinding(f,o,h);continue}let g=t&&t._propertyBindings[u].binding.parsedPath;f=new Fh(St.create(n,h,g),d.ValueTypeName,d.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,o,h),r[u]=f}a[u].resultBuffer=f.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];if(s.useCount++===0)this._lendBinding(s),s.saveOriginalState()}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];if(--s.useCount===0)s.restoreOriginalState(),this._takeBackBinding(s)}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,r=s[t];if(r===void 0)r={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=r;else{let a=r.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),r.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,r=this._actionsByClip,a=r[s],o=a.knownActions,c=o[o.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,o[l]=c,o.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;if(delete u[d],o.length===0)delete r[s];this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];if(--s.referenceCount===0)this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,r=i[t];if(r===void 0)r={},i[t]=r;r[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,r=this._bindingsByRootAndName,a=r[i],o=t[t.length-1],c=e._cacheIndex;if(o._cacheIndex=c,t[c]=o,t.pop(),delete a[s],Object.keys(a).length===0)delete r[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];if(n===void 0)n=new sc(new Float32Array(2),new Float32Array(2),1,s0),n.__cacheIndex=t,e[t]=n;return n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,r=typeof e==="string"?cr.findByName(i,e):e,a=r!==null?r.uuid:e,o=this._actionsByClip[a],c=null;if(n===void 0)if(r!==null)n=r.blendMode;else n=2500;if(o!==void 0){let u=o.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;if(c=o.knownActions[0],r===null)r=c._clip}if(r===null)return null;let l=new kh(this,r,t,n);return this._bindAction(l,c),this._addInactiveAction(l,a,s),l}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e==="string"?cr.findByName(n,e):e,r=s?s.uuid:e,a=this._actionsByClip[r];if(a!==void 0)return a.actionByRoot[i]||null;return null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),r=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,r);let a=this._bindings,o=this._nActiveBindings;for(let c=0;c!==o;++c)a[c].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let r=s.knownActions;for(let a=0,o=r.length;a!==o;++a){let c=r[a];this._deactivateAction(c);let l=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=l,t[l]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let r in n){let a=n[r].actionByRoot,o=a[t];if(o!==void 0)this._deactivateAction(o),this._removeInactiveAction(o)}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let r in s){let a=s[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);if(n!==null)this._deactivateAction(n),this._removeInactiveAction(n)}}class Df{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function Bh(e,t,n,i){let s=r0(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function r0(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)Qe("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function np(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function a0(e){let t=new WeakMap;function n(o,c){let{array:l,usage:u}=o,d=l.byteLength,h=e.createBuffer();e.bindBuffer(c,h),e.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=e.HALF_FLOAT;else if(l instanceof Uint16Array)if(o.isFloat16BufferAttribute)f=e.HALF_FLOAT;else f=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=e.SHORT;else if(l instanceof Uint32Array)f=e.UNSIGNED_INT;else if(l instanceof Int32Array)f=e.INT;else if(l instanceof Int8Array)f=e.BYTE;else if(l instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let{array:u,updateRanges:d}=c;if(e.bindBuffer(l,o),d.length===0)e.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],y=d[f];if(y.start<=g.start+g.count+1)g.count=Math.max(g.count,y.start+y.count-g.start);else++h,d[h]=y}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];e.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let c=t.get(o);if(c)e.deleteBuffer(c.buffer),t.delete(o)}function a(o,c){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let u=t.get(o);if(!u||u.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,n(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,p0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,g0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,v0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,y0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,P0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,I0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,W0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,j0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,$0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ib=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,sb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ab=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ob=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cb=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,lb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ub=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,db=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,gb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_b=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vb=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Mb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Tb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Pb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ib=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Db=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ub=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ob=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Wb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Vb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,qb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Xb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,jb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Jb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$b=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ex=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,tx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`;var rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ox=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,fx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,px=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,mx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_x=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,yx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Tx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ax=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ex=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Px=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ix=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Fx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ux=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ox=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pt={alphahash_fragment:o0,alphahash_pars_fragment:c0,alphamap_fragment:l0,alphamap_pars_fragment:h0,alphatest_fragment:u0,alphatest_pars_fragment:d0,aomap_fragment:f0,aomap_pars_fragment:p0,batching_pars_vertex:m0,batching_vertex:g0,begin_vertex:b0,beginnormal_vertex:x0,bsdfs:_0,iridescence_fragment:v0,bumpmap_pars_fragment:y0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:M0,clipping_planes_pars_vertex:w0,clipping_planes_vertex:T0,color_fragment:A0,color_pars_fragment:E0,color_pars_vertex:R0,color_vertex:C0,common:P0,defaultnormal_vertex:I0,displacementmap_pars_vertex:L0,displacementmap_vertex:N0,emissivemap_fragment:D0,emissivemap_pars_fragment:F0,colorspace_fragment:U0,colorspace_pars_fragment:O0,envmap_fragment:k0,envmap_common_pars_fragment:B0,envmap_pars_fragment:z0,envmap_pars_vertex:G0,envmap_physical_pars_fragment:$0,envmap_vertex:H0,fog_vertex:W0,fog_pars_vertex:V0,fog_fragment:q0,fog_pars_fragment:X0,gradientmap_pars_fragment:K0,lightmap_pars_fragment:j0,lights_lambert_fragment:Y0,lights_lambert_pars_fragment:J0,lights_pars_begin:Z0,lights_toon_fragment:Q0,lights_toon_pars_fragment:eb,lights_phong_fragment:tb,lights_phong_pars_fragment:nb,lights_physical_fragment:ib,lights_physical_pars_fragment:sb,lights_fragment_begin:rb,lights_fragment_maps:ab,lights_fragment_end:ob,lightprobes_pars_fragment:cb,logdepthbuf_fragment:lb,logdepthbuf_pars_fragment:hb,logdepthbuf_pars_vertex:ub,logdepthbuf_vertex:db,map_fragment:fb,map_pars_fragment:pb,map_particle_fragment:mb,map_particle_pars_fragment:gb,metalnessmap_fragment:bb,metalnessmap_pars_fragment:xb,morphinstance_vertex:_b,morphcolor_vertex:vb,morphnormal_vertex:yb,morphtarget_pars_vertex:Sb,morphtarget_vertex:Mb,normal_fragment_begin:wb,normal_fragment_maps:Tb,normal_pars_fragment:Ab,normal_pars_vertex:Eb,normal_vertex:Rb,normalmap_pars_fragment:Cb,clearcoat_normal_fragment_begin:Pb,clearcoat_normal_fragment_maps:Ib,clearcoat_pars_fragment:Lb,iridescence_pars_fragment:Nb,opaque_fragment:Db,packing:Fb,premultiplied_alpha_fragment:Ub,project_vertex:Ob,dithering_fragment:kb,dithering_pars_fragment:Bb,roughnessmap_fragment:zb,roughnessmap_pars_fragment:Gb,shadowmap_pars_fragment:Hb,shadowmap_pars_vertex:Wb,shadowmap_vertex:Vb,shadowmask_pars_fragment:qb,skinbase_vertex:Xb,skinning_pars_vertex:Kb,skinning_vertex:jb,skinnormal_vertex:Yb,specularmap_fragment:Jb,specularmap_pars_fragment:Zb,tonemapping_fragment:$b,tonemapping_pars_fragment:Qb,transmission_fragment:ex,transmission_pars_fragment:tx,uv_pars_fragment:nx,uv_pars_vertex:ix,uv_vertex:sx,worldpos_vertex:rx,background_vert:ax,background_frag:ox,backgroundCube_vert:cx,backgroundCube_frag:lx,cube_vert:hx,cube_frag:ux,depth_vert:dx,depth_frag:fx,distance_vert:px,distance_frag:mx,equirect_vert:gx,equirect_frag:bx,linedashed_vert:xx,linedashed_frag:_x,meshbasic_vert:vx,meshbasic_frag:yx,meshlambert_vert:Sx,meshlambert_frag:Mx,meshmatcap_vert:wx,meshmatcap_frag:Tx,meshnormal_vert:Ax,meshnormal_frag:Ex,meshphong_vert:Rx,meshphong_frag:Cx,meshphysical_vert:Px,meshphysical_frag:Ix,meshtoon_vert:Lx,meshtoon_frag:Nx,points_vert:Dx,points_frag:Fx,shadow_vert:Ux,shadow_frag:Ox,sprite_vert:kx,sprite_frag:Bx},Ve={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},fi={basic:{uniforms:bn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:bn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:bn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:bn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:bn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Ye(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:bn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:bn([Ve.points,Ve.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:bn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:bn([Ve.common,Ve.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:bn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:bn([Ve.sprite,Ve.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:bn([Ve.common,Ve.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:bn([Ve.lights,Ve.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};fi.physical={uniforms:bn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var fc={r:0,b:0,g:0},zx=new at,ip=new ct;ip.set(-1,0,0,0,1,0,0,0,1);function Gx(e,t,n,i,s,r){let a=new Ye(0),o=s===!0?0:1,c,l,u=null,d=0,h=null;function f(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let _=x.backgroundBlurriness>0;S=t.get(S,_)}return S}function g(x){let S=!1,_=f(x);if(_===null)m(a,o);else if(_&&_.isColor)m(_,1),S=!0;let A=e.xr.getEnvironmentBlendMode();if(A==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(A==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||S)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function y(x,S){let _=f(S);if(_&&_.isCubeTexture){if(l===void 0)l=new At(new ui(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:Cs(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l);if(l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(zx.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1)l.material.uniforms.backgroundRotation.value.premultiply(ip);if(l.material.toneMapped=gt.getTransfer(_.colorSpace)!==Lt,u!==_||d!==_.version||h!==e.toneMapping)l.material.needsUpdate=!0,u=_,d=_.version,h=e.toneMapping;l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)}else if(_&&_.isTexture){if(c===void 0)c=new At(new Ni(2,2),new Dt({name:"BackgroundMaterial",uniforms:Cs(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c);if(c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=gt.getTransfer(_.colorSpace)!==Lt,_.matrixAutoUpdate===!0)_.updateMatrix();if(c.material.uniforms.uvTransform.value.copy(_.matrix),u!==_||d!==_.version||h!==e.toneMapping)c.material.needsUpdate=!0,u=_,d=_.version,h=e.toneMapping;c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)}}function m(x,S){x.getRGB(fc,wh(e)),n.buffers.color.setClear(fc.r,fc.g,fc.b,S,r)}function p(){if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0}return{getClearColor:function(){return a},setClearColor:function(x,S=1){a.set(x),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:y,dispose:p}}function Hx(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(L,O,U,M,D){let R=!1,C=d(L,M,U,O);if(r!==C)r=C,l(r.object);if(R=f(L,M,U,D),R)g(L,M,U,D);if(D!==null)t.update(D,e.ELEMENT_ARRAY_BUFFER);if(R||a){if(a=!1,_(L,O,U,M),D!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(D).buffer)}}function c(){return e.createVertexArray()}function l(L){return e.bindVertexArray(L)}function u(L){return e.deleteVertexArray(L)}function d(L,O,U,M){let D=M.wireframe===!0,R=i[O.id];if(R===void 0)R={},i[O.id]=R;let C=L.isInstancedMesh===!0?L.id:0,ee=R[C];if(ee===void 0)ee={},R[C]=ee;let z=ee[U.id];if(z===void 0)z={},ee[U.id]=z;let X=z[D];if(X===void 0)X=h(c()),z[D]=X;return X}function h(L){let O=[],U=[],M=[];for(let D=0;D<n;D++)O[D]=0,U[D]=0,M[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:M,object:L,attributes:{},index:null}}function f(L,O,U,M){let D=r.attributes,R=O.attributes,C=0,ee=U.getAttributes();for(let z in ee)if(ee[z].location>=0){let Y=D[z],oe=R[z];if(oe===void 0){if(z==="instanceMatrix"&&L.instanceMatrix)oe=L.instanceMatrix;if(z==="instanceColor"&&L.instanceColor)oe=L.instanceColor}if(Y===void 0)return!0;if(Y.attribute!==oe)return!0;if(oe&&Y.data!==oe.data)return!0;C++}if(r.attributesNum!==C)return!0;if(r.index!==M)return!0;return!1}function g(L,O,U,M){let D={},R=O.attributes,C=0,ee=U.getAttributes();for(let z in ee)if(ee[z].location>=0){let Y=R[z];if(Y===void 0){if(z==="instanceMatrix"&&L.instanceMatrix)Y=L.instanceMatrix;if(z==="instanceColor"&&L.instanceColor)Y=L.instanceColor}let oe={};if(oe.attribute=Y,Y&&Y.data)oe.data=Y.data;D[z]=oe,C++}r.attributes=D,r.attributesNum=C,r.index=M}function y(){let L=r.newAttributes;for(let O=0,U=L.length;O<U;O++)L[O]=0}function m(L){p(L,0)}function p(L,O){let U=r.newAttributes,M=r.enabledAttributes,D=r.attributeDivisors;if(U[L]=1,M[L]===0)e.enableVertexAttribArray(L),M[L]=1;if(D[L]!==O)e.vertexAttribDivisor(L,O),D[L]=O}function x(){let L=r.newAttributes,O=r.enabledAttributes;for(let U=0,M=O.length;U<M;U++)if(O[U]!==L[U])e.disableVertexAttribArray(U),O[U]=0}function S(L,O,U,M,D,R,C){if(C===!0)e.vertexAttribIPointer(L,O,U,D,R);else e.vertexAttribPointer(L,O,U,M,D,R)}function _(L,O,U,M){y();let D=M.attributes,R=U.getAttributes(),C=O.defaultAttributeValues;for(let ee in R){let z=R[ee];if(z.location>=0){let X=D[ee];if(X===void 0){if(ee==="instanceMatrix"&&L.instanceMatrix)X=L.instanceMatrix;if(ee==="instanceColor"&&L.instanceColor)X=L.instanceColor}if(X!==void 0){let Y=X.normalized,oe=X.itemSize,j=t.get(X);if(j===void 0)continue;let{buffer:ce,type:ve,bytesPerElement:Te}=j,Ce=ve===e.INT||ve===e.UNSIGNED_INT||X.gpuType===vl;if(X.isInterleavedBufferAttribute){let Se=X.data,Ze=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,W=X.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let G=0;G<z.locationSize;G++)p(z.location+G,Se.meshPerAttribute);if(L.isInstancedMesh!==!0&&M._maxInstanceCount===void 0)M._maxInstanceCount=Se.meshPerAttribute*Se.count}else for(let G=0;G<z.locationSize;G++)m(z.location+G);e.bindBuffer(e.ARRAY_BUFFER,ce);for(let G=0;G<z.locationSize;G++)S(z.location+G,oe/z.locationSize,ve,Y,Ze*Te,(W+oe/z.locationSize*G)*Te,Ce)}else{if(X.isInstancedBufferAttribute){for(let Se=0;Se<z.locationSize;Se++)p(z.location+Se,X.meshPerAttribute);if(L.isInstancedMesh!==!0&&M._maxInstanceCount===void 0)M._maxInstanceCount=X.meshPerAttribute*X.count}else for(let Se=0;Se<z.locationSize;Se++)m(z.location+Se);e.bindBuffer(e.ARRAY_BUFFER,ce);for(let Se=0;Se<z.locationSize;Se++)S(z.location+Se,oe/z.locationSize,ve,Y,oe*Te,oe/z.locationSize*Se*Te,Ce)}}else if(C!==void 0){let Y=C[ee];if(Y!==void 0)switch(Y.length){case 2:e.vertexAttrib2fv(z.location,Y);break;case 3:e.vertexAttrib3fv(z.location,Y);break;case 4:e.vertexAttrib4fv(z.location,Y);break;default:e.vertexAttrib1fv(z.location,Y)}}}}x()}function A(){P();for(let L in i){let O=i[L];for(let U in O){let M=O[U];for(let D in M){let R=M[D];for(let C in R)u(R[C].object),delete R[C];delete M[D]}}delete i[L]}}function E(L){if(i[L.id]===void 0)return;let O=i[L.id];for(let U in O){let M=O[U];for(let D in M){let R=M[D];for(let C in R)u(R[C].object),delete R[C];delete M[D]}}delete i[L.id]}function b(L){for(let O in i){let U=i[O];for(let M in U){let D=U[M];if(D[L.id]===void 0)continue;let R=D[L.id];for(let C in R)u(R[C].object),delete R[C];delete D[L.id]}}}function v(L){for(let O in i){let U=i[O],M=L.isInstancedMesh===!0?L.id:0,D=U[M];if(D===void 0)continue;for(let R in D){let C=D[R];for(let ee in C)u(C[ee].object),delete C[ee];delete D[R]}if(delete U[M],Object.keys(U).length===0)delete i[O]}}function P(){if(B(),a=!0,r===s)return;r=s,l(r.object)}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:B,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function Wx(e,t,n){let i;function s(c){i=c}function r(c,l){e.drawArrays(i,c,l),n.update(l,i,1)}function a(c,l,u){if(u===0)return;e.drawArraysInstanced(i,c,l,u),n.update(l,i,u)}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];n.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Vx(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){if(b!==Li&&i.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(b){let v=b===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(b!==Zn&&b!==Ii&&!v&&i.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function c(b){if(b==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";b="mediump"}if(b==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let l=n.precision!==void 0?n.precision:"highp",u=c(l);if(u!==l)Qe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u;let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:_,maxSamples:A,samples:E}}function qx(e){let t=this,n=null,i=0,s=!1,r=!1,a=new si,o=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){n=u(d,h,0)},this.setState=function(d,h,f){let{clippingPlanes:g,clipIntersection:y,clipShadows:m}=d,p=e.get(d);if(!s||g===null||g.length===0||r&&!m)if(r)u(null);else l();else{let x=r?0:i,S=x*4,_=p.clippingState||null;c.value=_,_=u(g,h,S,f);for(let A=0;A!==S;++A)_[A]=n[A];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){if(c.value!==n)c.value=n,c.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function u(d,h,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=f+y*4,x=h.matrixWorldInverse;if(o.getNormalMatrix(x),m===null||m.length<p)m=new Float32Array(p);for(let S=0,_=f;S!==y;++S,_+=4)a.copy(d[S]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}class gc extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Jo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ui(5,5,5),s=new Dt({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Ss});s.uniforms.tEquirect.value=t;let r=new At(i,s),a=t.minFilter;if(t.minFilter===Jn)t.minFilter=mn;return new Ra(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}var Ff=256,Xx=3,Kx=20,sp=256,rp=16,jx=3,Yx=new H,Jx=new Ye;class mc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ra(1,10,null),this._boxMesh=new At(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:r=256,position:a=Yx}=s,o=this._renderer;this._setSize(r);let c=this._allocateTarget(),l=this._getSourceTarget(!0);if(t>0)l.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:d,autoClearDepth:h,autoClearStencil:f}=o,g=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,g===null)e.background=o.getClearColor(Jx);let y=new Ra(n,i,l);if(y.position.copy(a),y.update(o,e),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=h,o.autoClearStencil=f,e.background=g,t>0)l.texture.mipmapsAutoUpdate=!0,this._blur(c,t);return this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=kf(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Of(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ff,dh(e))}_fromTexture(e,t){if(e.mapping===ha||e.mapping===ur)this._setSize(e.image.length===0?Ff:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Uf(e,!1,!1),n=Math.log2(e)-Xx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Uf(t,!0,e)}return this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;if(e.mapping===ha||e.mapping===ur){if(this._cubemapMaterial===null)this._cubemapMaterial=kf();t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Of();t=this._equirectMaterial}t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Zx(),this._integrationMaterial=$x();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/rp);for(let r=0;r<=n;r++){let a=mc.lodToRoughness(r,n);if(r>n-jx)s.roughness.value=a,this._renderCube(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+.5*Math.log2(6/(sp*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=o,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=Qx();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}}function Uf(e,t,n){return new gc(e,{minFilter:Jn,generateMipmaps:t,type:oi,colorSpace:Pn,depthBuffer:n})}function La(e,t,n){return new Dt({name:e,uniforms:t,vertexShader:pt.cube_vert,fragmentShader:n,side:pn,blending:Ss,depthTest:!1,depthWrite:!1})}function Zx(){return La("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $x(){return La("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Qx(){return La("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Of(){return La("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function kf(){return La("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function e_(e){let t=new WeakMap,n=new WeakMap,i=null;function s(h,f=!1){if(h===null||h===void 0)return null;if(f)return a(h);return r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Co||f===Po)if(t.has(h)){let g=t.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let y=new gc(g.height);return y.fromEquirectangularTexture(e,h),t.set(h,y),h.addEventListener("dispose",l),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===Co||f===Po,y=f===ha||f===ur;if(g||y){let m=n.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p){if(i===null)i=new mc(e);return m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),m.texture}else if(m!==void 0)return m.texture;else{let x=h.image;if(g&&x&&x.height>0||y&&x&&c(x)){if(i===null)i=new mc(e);return m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),h.addEventListener("dispose",u),m.texture}else return null}}}return h}function o(h,f){if(f===Co)h.mapping=ha;else if(f===Po)h.mapping=ur;return h}function c(h){let f=0,g=6;for(let y=0;y<g;y++)if(h[y]!==void 0)f++;return f===g}function l(h){let f=h.target;f.removeEventListener("dispose",l);let g=t.get(f);if(g!==void 0)t.delete(f),g.dispose()}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=n.get(f);if(g!==void 0)n.delete(f),g.dispose()}function d(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function t_(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)_s("WebGLRenderer: "+i+" extension not supported.");return s}}}function n_(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((g)=>delete s[g]);function o(g){c(g.target)}function c(g){if(g.index!==null)t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);if(y)t.remove(y),r.delete(g);if(i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0)delete g._maxInstanceCount;n.memory.geometries--}function l(g,y){if(s[y.id]!==void 0)return y;return y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++,y}function u(g){let y=g.attributes;for(let m in y)t.update(y[m],e.ARRAY_BUFFER)}function d(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let x=y!==null?y.array.length:m.array.length/3-1,_=new(m.count>=65535?qo:Vo)(Math.ceil(x/3)*6,1),A=_.array;if(y!==null){let b=y.array;p=y.version;for(let v=0,P=0;v<x;v+=3){let B=b[v+0],L=b[v+1],O=b[v+2];A[P++]=B,A[P++]=L,A[P++]=L,A[P++]=O,A[P++]=O,A[P++]=B}}else{p=m.version;for(let b=0,v=0;b<x;b+=3){let P=b+0,B=b+1,L=b+2;A[v++]=P,A[v++]=B,A[v++]=B,A[v++]=L,A[v++]=L,A[v++]=P}}_.version=p;let E=r.get(g);if(E)t.remove(E);r.set(g,_)}function h(g){let y=r.get(g);if(y){let m=g.index;if(m!==null){if(y.version<m.version)d(g)}}else d(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();if(y!==void 0)c(y)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function i_(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){e.drawElements(i,h,r,d*a),n.update(h,i,1)}function l(d,h,f){if(f===0)return;e.drawElementsInstanced(i,h,r,d*a,f),n.update(h,i,f)}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=h[m];n.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function s_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function r_(e,t,n){let i=new WeakMap,s=new Ct;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let P=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",P)};if(h!==void 0)h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;if(f===!0)S=1;if(g===!0)S=2;if(y===!0)S=3;let _=o.attributes.position.count*S,A=1;if(_>t.maxTextureSize)A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize;let E=new Float32Array(_*A*4*d),b=new Go(E,_,A,d);b.type=Ii,b.needsUpdate=!0;let v=S*4;for(let B=0;B<d;B++){let L=m[B],O=p[B],U=x[B],M=_*A*4*B;for(let D=0;D<L.count;D++){let R=D*v;if(f===!0)s.fromBufferAttribute(L,D),E[M+R+0]=s.x,E[M+R+1]=s.y,E[M+R+2]=s.z,E[M+R+3]=0;if(g===!0)s.fromBufferAttribute(O,D),E[M+R+4]=s.x,E[M+R+5]=s.y,E[M+R+6]=s.z,E[M+R+7]=0;if(y===!0)s.fromBufferAttribute(U,D),E[M+R+8]=s.x,E[M+R+9]=s.y,E[M+R+10]=s.z,E[M+R+11]=U.itemSize===4?s.w:1}}h={count:d,texture:b,size:new Ee(_,A)},i.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(e,"morphTargetBaseInfluence",g),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),c.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:r}}function a_(e,t,n,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,h=t.get(l,d);if(r.get(h)!==u)t.update(h),r.set(h,u);if(l.isInstancedMesh){if(l.hasEventListener("dispose",c)===!1)l.addEventListener("dispose",c);if(r.get(l)!==u){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);r.set(l,u)}}if(l.isSkinnedMesh){let f=l.skeleton;if(r.get(f)!==u)f.update(),r.set(f,u)}return h}function o(){r=new WeakMap}function c(l){let u=l.target;if(u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:a,dispose:o}}var o_={[pl]:"LINEAR_TONE_MAPPING",[ml]:"REINHARD_TONE_MAPPING",[gl]:"CINEON_TONE_MAPPING",[bl]:"ACES_FILMIC_TONE_MAPPING",[_l]:"AGX_TONE_MAPPING",[la]:"NEUTRAL_TONE_MAPPING",[xl]:"CUSTOM_TONE_MAPPING"};function c_(e,t,n,i,s,r){let a=new On(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new wt;u.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ft([0,2,0,0,2,0],2));let d=new Th({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new At(u,d),f=new wr(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,x=null,S=[],_=!1;this.setSize=function(A,E){if(a.setSize(A,E),o!==null)o.setSize(A,E);if(c!==null)c.setSize(A,E);for(let b=0;b<S.length;b++){let v=S[b];if(v.setSize)v.setSize(A,E)}},this.setEffects=function(A){S=A,_=S.length>0&&S[0].isRenderPass===!0;let{width:E,height:b}=a;if(S.length>0&&o===null)o=new On(E,b,{type:oi,depthBuffer:!1,stencilBuffer:!1}),c=new On(E,b,{type:oi,depthBuffer:!1,stencilBuffer:!1});let v=s===!0&&S.some((P)=>P.needsDepthTexture===!0);if(v!==(a.depthTexture!==null)){if(v===!0&&l===null){if(l=new Qi(E,b),r===!0)l.format=Zi,l.type=ws}a.dispose(),a.depthTexture=v?l:null,a.resolveDepthBuffer=v,a.storeMultisampledDepthBuffer=v}for(let P=0;P<S.length;P++){let B=S[P];if(B.setSize)B.setSize(E,b);if(v&&B.needsDepthTexture===!0&&B.setDepthTexture)B.setDepthTexture(l)}},this.begin=function(A,E){if(m)return!1;if(A.toneMapping===ai&&S.length===0)return!1;if(x=E,E!==null){let{width:b,height:v}=E;if(a.width!==b||a.height!==v)this.setSize(b,v)}if(_===!1)A.setRenderTarget(a);return p=A.toneMapping,A.toneMapping=ai,!0},this.hasRenderPass=function(){return _},this.end=function(A,E){A.toneMapping=p,m=!0;let b=a,v=o;for(let P=0;P<S.length;P++){let B=S[P];if(B.enabled===!1)continue;if(B.render(A,v,b,E),B.needsSwap!==!1)b=v,v=v===o?c:o}if(g!==A.outputColorSpace||y!==A.toneMapping){if(g=A.outputColorSpace,y=A.toneMapping,d.defines={},gt.getTransfer(g)===Lt)d.defines.SRGB_TRANSFER="";let P=o_[y];if(P)d.defines[P]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,A.setRenderTarget(x),A.render(h,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(c!==null)c.dispose();u.dispose(),d.dispose()}}var ap=new Ht,op=new Qi(1,1),cp=new $o(1),lp=new Go,hp=new bh,up=new Jo,Bf=[],zf=[],Gf=new Float32Array(16),Hf=new Float32Array(9),Wf=new Float32Array(4);function Tr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Bf[s];if(r===void 0)r=new Float32Array(s),Bf[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function nn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function sn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function bc(e,t){let n=zf[t];if(n===void 0)n=new Int32Array(t),zf[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function l_(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function h_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(nn(n,t))return;e.uniform2fv(this.addr,t),sn(n,t)}}function u_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(nn(n,t))return;e.uniform3fv(this.addr,t),sn(n,t)}}function d_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(nn(n,t))return;e.uniform4fv(this.addr,t),sn(n,t)}}function f_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(nn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),sn(n,t)}else{if(nn(n,i))return;Wf.set(i),e.uniformMatrix2fv(this.addr,!1,Wf),sn(n,i)}}function p_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(nn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),sn(n,t)}else{if(nn(n,i))return;Hf.set(i),e.uniformMatrix3fv(this.addr,!1,Hf),sn(n,i)}}function m_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(nn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),sn(n,t)}else{if(nn(n,i))return;Gf.set(i),e.uniformMatrix4fv(this.addr,!1,Gf),sn(n,i)}}function g_(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function b_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(nn(n,t))return;e.uniform2iv(this.addr,t),sn(n,t)}}function x_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(nn(n,t))return;e.uniform3iv(this.addr,t),sn(n,t)}}function __(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(nn(n,t))return;e.uniform4iv(this.addr,t),sn(n,t)}}function v_(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function y_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(nn(n,t))return;e.uniform2uiv(this.addr,t),sn(n,t)}}function S_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(nn(n,t))return;e.uniform3uiv(this.addr,t),sn(n,t)}}function M_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(nn(n,t))return;e.uniform4uiv(this.addr,t),sn(n,t)}}function xc(e){if(e.version===0)e.compareFunction=ch,e.needsUpdate=!0;return e}function w_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=xc(op);else r=ap;n.setTexture2D(t||r,s)}function T_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||hp,s)}function A_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=xc(cp);else r=up;n.setTextureCube(t||r,s)}function E_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||lp,s)}function R_(e){switch(e){case 5126:return l_;case 35664:return h_;case 35665:return u_;case 35666:return d_;case 35674:return f_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return b_;case 35668:case 35672:return x_;case 35669:case 35673:return __;case 5125:return v_;case 36294:return y_;case 36295:return S_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return E_}}function C_(e,t){e.uniform1fv(this.addr,t)}function P_(e,t){let n=Tr(t,this.size,2);e.uniform2fv(this.addr,n)}function I_(e,t){let n=Tr(t,this.size,3);e.uniform3fv(this.addr,n)}function L_(e,t){let n=Tr(t,this.size,4);e.uniform4fv(this.addr,n)}function N_(e,t){let n=Tr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function D_(e,t){let n=Tr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function F_(e,t){let n=Tr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function U_(e,t){e.uniform1iv(this.addr,t)}function O_(e,t){e.uniform2iv(this.addr,t)}function k_(e,t){e.uniform3iv(this.addr,t)}function B_(e,t){e.uniform4iv(this.addr,t)}function z_(e,t){e.uniform1uiv(this.addr,t)}function G_(e,t){e.uniform2uiv(this.addr,t)}function H_(e,t){e.uniform3uiv(this.addr,t)}function W_(e,t){e.uniform4uiv(this.addr,t)}function V_(e,t,n){let i=this.cache,s=t.length,r=bc(n,s);if(!nn(i,r))e.uniform1iv(this.addr,r),sn(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=xc(op);else a=ap;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function q_(e,t,n){let i=this.cache,s=t.length,r=bc(n,s);if(!nn(i,r))e.uniform1iv(this.addr,r),sn(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||hp,r[a])}function X_(e,t,n){let i=this.cache,s=t.length,r=bc(n,s);if(!nn(i,r))e.uniform1iv(this.addr,r),sn(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=xc(cp);else a=up;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function K_(e,t,n){let i=this.cache,s=t.length,r=bc(n,s);if(!nn(i,r))e.uniform1iv(this.addr,r),sn(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||lp,r[a])}function j_(e){switch(e){case 5126:return C_;case 35664:return P_;case 35665:return I_;case 35666:return L_;case 35674:return N_;case 35675:return D_;case 35676:return F_;case 5124:case 35670:return U_;case 35667:case 35671:return O_;case 35668:case 35672:return k_;case 35669:case 35673:return B_;case 5125:return z_;case 36294:return G_;case 36295:return H_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return K_}}class dp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=R_(t.type)}}class fp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j_(t.type)}}class pp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var zh=/(\w+)(\])?(\[|\.)?/g;function Vf(e,t){e.seq.push(t),e.map[t.id]=t}function Y_(e,t,n){let i=e.name,s=i.length;zh.lastIndex=0;while(!0){let r=zh.exec(i),a=zh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c)o=o|0;if(l===void 0||l==="["&&a+2===s){Vf(n,l===void 0?new dp(o,e,t):new fp(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new pp(o),Vf(n,d);n=d}}}class Ia{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);Y_(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function qf(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var J_=37297,Z_=0;function $_(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Xf=new ct;function Q_(e){gt._getMatrix(Xf,gt.workingColorSpace,e);let t=`mat3( ${Xf.elements.map((n)=>n.toFixed(4))} )`;switch(gt.getTransfer(e)){case rh:return[t,"LinearTransferOETF"];case Lt:return[t,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Kf(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+$_(e.getShaderSource(t),o)}else return r}function ev(e,t){let n=Q_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tv={[pl]:"Linear",[ml]:"Reinhard",[gl]:"Cineon",[bl]:"ACESFilmic",[_l]:"AgX",[la]:"Neutral",[xl]:"Custom"};function nv(e,t){let n=tv[t];if(n===void 0)return Qe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var pc=new H;function iv(){gt.getLuminanceCoefficients(pc);let e=pc.x.toFixed(4),t=pc.y.toFixed(4),n=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function sv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function rv(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function av(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Pa(e){return e!==""}function jf(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yf(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(e){return e.replace(ov,cv)}function cv(e,t){let n=pt[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hh(n)}var lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(e){return e.replace(lv,hv)}function hv(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zf(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;if(e.precision==="highp")t+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")t+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")t+=`
#define LOW_PRECISION`;return t}var uv={[aa]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function dv(e){return uv[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fv={[ur]:"ENVMAP_MODE_REFRACTION"};function pv(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return fv[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mv={[$d]:"ENVMAP_BLENDING_MULTIPLY",[Qd]:"ENVMAP_BLENDING_MIX",[ef]:"ENVMAP_BLENDING_ADD"};function gv(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return mv[e.combine]||"ENVMAP_BLENDING_NONE"}function bv(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,c=dv(n),l=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=pv(n),d=gv(n),h=sv(n),f=rv(r),g=s.createProgram(),y,m,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Pa).join(`
`),y.length>0)y+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Pa).join(`
`),m.length>0)m+=`
`}else y=[Zf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),m=[Zf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ai?"#define TONE_MAPPING":"",n.toneMapping!==ai?pt.tonemapping_pars_fragment:"",n.toneMapping!==ai?nv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,ev("linearToOutputTexel",n.outputColorSpace),iv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Pa).join(`
`);if(a=Hh(a),a=jf(a,n),a=Yf(a,n),o=Hh(o),o=jf(o,n),o=Yf(o,n),a=Jf(a),o=Jf(o),n.isRawShaderMaterial!==!0)p=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",n.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let x=p+y+a,S=p+m+o,_=qf(s,s.VERTEX_SHADER,x),A=qf(s,s.FRAGMENT_SHADER,S);if(s.attachShader(g,_),s.attachShader(g,A),n.index0AttributeName!==void 0)s.bindAttribLocation(g,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(g,0,"position");s.linkProgram(g);function E(B){if(e.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(_)||"",U=s.getShaderInfoLog(A)||"",M=L.trim(),D=O.trim(),R=U.trim(),C=!0,ee=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(C=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,g,_,A);else{let z=Kf(s,_,"vertex"),X=Kf(s,A,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+M+`
`+z+`
`+X)}else if(M!=="")Qe("WebGLProgram: Program Info Log:",M);else if(D===""||R==="")ee=!1;if(ee)B.diagnostics={runnable:C,programLog:M,vertexShader:{log:D,prefix:y},fragmentShader:{log:R,prefix:m}}}s.deleteShader(_),s.deleteShader(A),b=new Ia(s,g),v=av(s,g)}let b;this.getUniforms=function(){if(b===void 0)E(this);return b};let v;this.getAttributes=function(){if(v===void 0)E(this);return v};let P=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(P===!1)P=s.getProgramParameter(g,J_);return P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Z_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=A,this}var xv=0;class mp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new gp(e),t.set(e,n);return n}}class gp{constructor(e){this.id=xv++,this.code=e,this.usedTimes=0}}function _v(e){return e===Ts||e===Oo||e===ko}function vv(e,t,n,i,s,r){let a=new Ho,o=new mp,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){if(c.add(b),b===0)return"uv";return`uv${b}`}function g(b,v,P,B,L,O){let U=B.fog,M=L.geometry,D=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?B.environment:null,R=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,C=t.get(b.envMap||D,R),ee=h[b.type],z=i.precision;if(b.precision!==null){if(z=i.getMaxPrecision(b.precision),z!==b.precision)Qe("WebGLProgram.getParameters:",b.precision,"not supported, using",z,"instead.")}let X=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,Y=X!==void 0?X.length:0,oe=0;if(M.morphAttributes.position!==void 0)oe=1;if(M.morphAttributes.normal!==void 0)oe=2;if(M.morphAttributes.color!==void 0)oe=3;let j,ce,ve,Te;if(ee){let We=fi[ee];j=We.vertexShader,ce=We.fragmentShader}else{j=b.vertexShader,ce=b.fragmentShader;let We=o.getVertexShaderStage(b),vt=o.getFragmentShaderStage(b);o.update(b,We,vt),ve=We.id,Te=vt.id}let Ce=e.getRenderTarget(),Se=e.state.buffers.depth.getReversed(),Ze=L.isInstancedMesh===!0,W=L.isBatchedMesh===!0,G=!!b.map,Z=!!b.matcap,F=!!C,V=F&&C.isPMREMTexture===!0,K=!!b.aoMap,he=!!b.lightMap,ie=!!b.bumpMap&&b.wireframe===!1,te=!!b.normalMap,ue=!!b.displacementMap,me=!!b.emissiveMap,Me=!!b.metalnessMap,ye=!!b.roughnessMap,N=b.anisotropy>0,Be=b.clearcoat>0,He=b.diffuseRoughness>0,mt=b.dispersion>0,Pe=b.retroreflectivity>0,ht=b.iridescence>0,tt=b.sheen>0,st=b.transmission>0,Kt=N&&!!b.anisotropyMap,I=Be&&!!b.clearcoatMap,T=Be&&!!b.clearcoatNormalMap,re=Be&&!!b.clearcoatRoughnessMap,we=He&&!!b.diffuseRoughnessMap,_e=ht&&!!b.iridescenceMap,Ie=ht&&!!b.iridescenceThicknessMap,De=tt&&!!b.sheenColorMap,de=tt&&!!b.sheenRoughnessMap,xe=!!b.specularMap,Ue=!!b.specularColorMap,q=!!b.specularIntensityMap,be=st&&!!b.transmissionMap,fe=st&&!!b.thicknessMap,Ae=!!b.gradientMap,Le=!!b.alphaMap,Oe=b.alphaTest>0,et=!!b.alphaHash,$e=!!b.extensions,Ge=ai;if(b.toneMapped){if(Ce===null||Ce.isXRRenderTarget===!0)Ge=e.toneMapping}let nt=V?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,lt={shaderID:ee,shaderType:b.type,shaderName:b.name,vertexShader:j,fragmentShader:ce,defines:b.defines,customVertexShaderID:ve,customFragmentShaderID:Te,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:z,batching:W,batchingColor:W&&L._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&L.instanceColor!==null,instancingMorph:Ze&&L.morphTexture!==null,outputColorSpace:Ce===null?e.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:G,matcap:Z,envMap:F,envMapMode:F&&C.mapping,envMapPMREM:V,envMapMaxLod:V?nt.length-1:null,envMapSize:V?nt[0].width:null,aoMap:K,lightMap:he,bumpMap:ie,normalMap:te,displacementMap:ue,emissiveMap:me,normalMapObjectSpace:te&&b.normalMapType===lf,normalMapTangentSpace:te&&b.normalMapType===sh,packedNormalMap:te&&b.normalMapType===sh&&_v(b.normalMap.format),metalnessMap:Me,roughnessMap:ye,anisotropy:N,anisotropyMap:Kt,clearcoat:Be,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:re,diffuseRoughness:He,diffuseRoughnessMap:we,dispersion:mt,retroreflection:Pe,iridescence:ht,iridescenceMap:_e,iridescenceThicknessMap:Ie,sheen:tt,sheenColorMap:De,sheenRoughnessMap:de,specularMap:xe,specularColorMap:Ue,specularIntensityMap:q,transmission:st,transmissionMap:be,thicknessMap:fe,gradientMap:Ae,opaque:b.transparent===!1&&b.blending===oa&&b.alphaToCoverage===!1,alphaMap:Le,alphaTest:Oe,alphaHash:et,combine:b.combine,mapUv:G&&f(b.map.channel),aoMapUv:K&&f(b.aoMap.channel),lightMapUv:he&&f(b.lightMap.channel),bumpMapUv:ie&&f(b.bumpMap.channel),normalMapUv:te&&f(b.normalMap.channel),displacementMapUv:ue&&f(b.displacementMap.channel),emissiveMapUv:me&&f(b.emissiveMap.channel),metalnessMapUv:Me&&f(b.metalnessMap.channel),roughnessMapUv:ye&&f(b.roughnessMap.channel),anisotropyMapUv:Kt&&f(b.anisotropyMap.channel),clearcoatMapUv:I&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:De&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:de&&f(b.sheenRoughnessMap.channel),specularMapUv:xe&&f(b.specularMap.channel),specularColorMapUv:Ue&&f(b.specularColorMap.channel),specularIntensityMapUv:q&&f(b.specularIntensityMap.channel),transmissionMapUv:be&&f(b.transmissionMap.channel),thicknessMapUv:fe&&f(b.thicknessMap.channel),alphaMapUv:Le&&f(b.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(te||N),vertexNormals:!!M.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!M.attributes.uv&&(G||Le),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||M.attributes.normal===void 0&&te===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Se,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:M.attributes.position!==void 0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:oe,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:O.filter((We)=>We.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ge,decodeVideoTexture:G&&b.map.isVideoTexture===!0&&gt.getTransfer(b.map.colorSpace)===Lt,decodeVideoTextureEmissive:me&&b.emissiveMap.isVideoTexture===!0&&gt.getTransfer(b.emissiveMap.colorSpace)===Lt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Wt,flipSided:b.side===pn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:$e&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&b.extensions.multiDraw===!0||W)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt}function y(b){let v=[];if(b.shaderID)v.push(b.shaderID);else v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID);if(b.defines!==void 0)for(let P in b.defines)v.push(P),v.push(b.defines[P]);if(b.isRawShaderMaterial===!1)m(v,b),p(v,b),v.push(e.outputColorSpace);return v.push(b.customProgramCacheKey),v.join()}function m(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapPMREM),b.push(v.envMapMaxLod),b.push(v.envMapSize),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.diffuseRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.numSunLights),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numSunLightShadows),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.numLightProbeGrids),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function p(b,v){if(a.disableAll(),v.instancing)a.enable(0);if(v.instancingColor)a.enable(1);if(v.instancingMorph)a.enable(2);if(v.matcap)a.enable(3);if(v.envMap)a.enable(4);if(v.normalMapObjectSpace)a.enable(5);if(v.normalMapTangentSpace)a.enable(6);if(v.clearcoat)a.enable(7);if(v.iridescence)a.enable(8);if(v.alphaTest)a.enable(9);if(v.vertexColors)a.enable(10);if(v.vertexAlphas)a.enable(11);if(v.vertexUv1s)a.enable(12);if(v.vertexUv2s)a.enable(13);if(v.vertexUv3s)a.enable(14);if(v.vertexTangents)a.enable(15);if(v.anisotropy)a.enable(16);if(v.alphaHash)a.enable(17);if(v.batching)a.enable(18);if(v.dispersion)a.enable(19);if(v.retroreflection)a.enable(24);if(v.diffuseRoughness)a.enable(25);if(v.batchingColor)a.enable(20);if(v.gradientMap)a.enable(21);if(v.packedNormalMap)a.enable(22);if(v.vertexNormals)a.enable(23);if(b.push(a.mask),a.disableAll(),v.fog)a.enable(0);if(v.useFog)a.enable(1);if(v.flatShading)a.enable(2);if(v.logarithmicDepthBuffer)a.enable(3);if(v.reversedDepthBuffer)a.enable(4);if(v.skinning)a.enable(5);if(v.morphTargets)a.enable(6);if(v.morphNormals)a.enable(7);if(v.morphColors)a.enable(8);if(v.premultipliedAlpha)a.enable(9);if(v.shadowMapEnabled)a.enable(10);if(v.doubleSided)a.enable(11);if(v.flipSided)a.enable(12);if(v.useDepthPacking)a.enable(13);if(v.dithering)a.enable(14);if(v.transmission)a.enable(15);if(v.sheen)a.enable(16);if(v.opaque)a.enable(17);if(v.pointsUvs)a.enable(18);if(v.decodeVideoTexture)a.enable(19);if(v.decodeVideoTextureEmissive)a.enable(20);if(v.alphaToCoverage)a.enable(21);if(v.numLightProbeGrids>0)a.enable(22);if(v.hasPositionAttribute)a.enable(23);b.push(a.mask)}function x(b){let v=h[b.type],P;if(v){let B=fi[v];P=Af.clone(B.uniforms)}else P=b.uniforms;return P}function S(b,v){let P=u.get(v);if(P!==void 0)++P.usedTimes;else P=new bv(e,v,b,s),l.push(P),u.set(v,P);return P}function _(b){if(--b.usedTimes===0){let v=l.indexOf(b);l[v]=l[l.length-1],l.pop(),u.delete(b.cacheKey),b.destroy()}}function A(b){o.remove(b)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:x,acquireProgram:S,releaseProgram:_,releaseShaderCache:A,programs:l,dispose:E}}function yv(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,c){e.get(a)[o]=c}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Sv(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function $f(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Qf(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(h){let f=0;if(h.isInstancedMesh)f+=2;if(h.isSkinnedMesh)f+=1;return f}function o(h,f,g,y,m,p){let x=e[t];if(x===void 0)x={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:p},e[t]=x;else x.id=h.id,x.object=h,x.geometry=f,x.material=g,x.materialVariant=a(h),x.groupOrder=y,x.renderOrder=h.renderOrder,x.z=m,x.group=p;return t++,x}function c(h,f,g,y,m,p,x){if(x.reversedDepth===!0)m=-m;let S=o(h,f,g,y,m,p);if(g.transmission>0)i.push(S);else if(g.transparent===!0)s.push(S);else n.push(S)}function l(h,f,g,y,m,p){let x=o(h,f,g,y,m,p);if(g.transmission>0)i.unshift(x);else if(g.transparent===!0)s.unshift(x);else n.unshift(x)}function u(h,f){if(n.length>1)n.sort(h||Sv);if(i.length>1)i.sort(f||$f);if(s.length>1)s.sort(f||$f)}function d(){for(let h=t,f=e.length;h<f;h++){let g=e[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function Mv(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new Qf,e.set(i,[a]);else if(s>=r.length)a=new Qf,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function wv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new H,color:new Ye};break;case"SpotLight":n={position:new H,direction:new H,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new H,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":n={direction:new H,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":n={color:new Ye,position:new H,halfWidth:new H,halfHeight:new H};break}return e[t.id]=n,n}}}function Tv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var Av=0;function Ev(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Rv(e){let t=new wv,n=Tv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new H);let s=new H,r=new at,a=new at;function o(l){let u=0,d=0,h=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,x=0,S=0,_=0,A=0,E=0,b=0,v=0,P=0,B=0;l.sort(Ev);for(let O=0,U=l.length;O<U;O++){let M=l[O],{color:D,intensity:R,distance:C}=M,ee=null;if(M.shadow&&M.shadow.map)if(M.shadow.map.texture.format===Ts)ee=M.shadow.map.texture;else ee=M.shadow.map.depthTexture||M.shadow.map.texture;if(M.isAmbientLight)u+=D.r*R,d+=D.g*R,h+=D.b*R;else if(M.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(M.sh.coefficients[z],R);B++}else if(M.isSunLight){let z=t.get(M);if(z.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let X=M.shadow,Y=n.get(M);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[g]=Y,i.sunShadowMap[g]=ee;let oe=X.getViewportCount();for(let j=0;j<oe;j++)i.sunShadowMatrix[y+j]=X.getMatrix(j),i.sunShadowCascade[y+j]=X._cascadeData[j];y+=oe,g++}i.sun[f]=z,f++}else if(M.isDirectionalLight){let z=t.get(M);if(z.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let X=M.shadow,Y=n.get(M);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,i.directionalShadow[m]=Y,i.directionalShadowMap[m]=ee,i.directionalShadowMatrix[m]=M.shadow.matrix,A++}i.directional[m]=z,m++}else if(M.isSpotLight){let z=t.get(M);z.position.setFromMatrixPosition(M.matrixWorld),z.color.copy(D).multiplyScalar(R),z.distance=C,z.coneCos=Math.cos(M.angle),z.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),z.decay=M.decay,i.spot[x]=z;let X=M.shadow;if(M.map){if(i.spotLightMap[v]=M.map,v++,X.updateMatrices(M),M.castShadow)P++}if(i.spotLightMatrix[x]=X.matrix,M.castShadow){let Y=n.get(M);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,i.spotShadow[x]=Y,i.spotShadowMap[x]=ee,b++}x++}else if(M.isRectAreaLight){let z=t.get(M);z.color.copy(D).multiplyScalar(R),z.halfWidth.set(M.width*.5,0,0),z.halfHeight.set(0,M.height*.5,0),i.rectArea[S]=z,S++}else if(M.isPointLight){let z=t.get(M);if(z.color.copy(M.color).multiplyScalar(M.intensity),z.distance=M.distance,z.decay=M.decay,M.castShadow){let X=M.shadow,Y=n.get(M);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,Y.shadowCameraNear=X.camera.near,Y.shadowCameraFar=X.camera.far,i.pointShadow[p]=Y,i.pointShadowMap[p]=ee,i.pointShadowMatrix[p]=M.shadow.matrix,E++}i.point[p]=z,p++}else if(M.isHemisphereLight){let z=t.get(M);z.skyColor.copy(M.color).multiplyScalar(R),z.groundColor.copy(M.groundColor).multiplyScalar(R),i.hemi[_]=z,_++}}if(S>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Ve.LTC_FLOAT_1,i.rectAreaLTC2=Ve.LTC_FLOAT_2;else i.rectAreaLTC1=Ve.LTC_HALF_1,i.rectAreaLTC2=Ve.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let L=i.hash;if(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==p||L.spotLength!==x||L.rectAreaLength!==S||L.hemiLength!==_||L.numSunShadows!==g||L.numDirectionalShadows!==A||L.numPointShadows!==E||L.numSpotShadows!==b||L.numSpotMaps!==v||L.numLightProbes!==B)i.sun.length=f,i.directional.length=m,i.spot.length=x,i.rectArea.length=S,i.point.length=p,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+v-P,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=B,L.sunLength=f,L.directionalLength=m,L.pointLength=p,L.spotLength=x,L.rectAreaLength=S,L.hemiLength=_,L.numSunShadows=g,L.numDirectionalShadows=A,L.numPointShadows=E,L.numSpotShadows=b,L.numSpotMaps=v,L.numLightProbes=B,i.version=Av++}function c(l,u){let d=0,h=0,f=0,g=0,y=0,m=0,p=u.matrixWorldInverse;for(let x=0,S=l.length;x<S;x++){let _=l[x];if(_.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(p),d++}else if(_.isDirectionalLight){let A=i.directional[h];A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),h++}else if(_.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:i}}function ep(e){let t=new Rv(e),n=[],i=[],s=[];function r(d){u.camera=d,n.length=0,i.length=0,s.length=0}function a(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function c(){t.setup(n),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){t.setupView(n,d)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Cv(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new ep(e),t.set(s,[o]);else if(r>=a.length)o=new ep(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Lv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Nv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],tp=new at,Ca=new H,Gh=new H;function Dv(e,t,n){let i=new Pi,s=new Ee,r=new Ee,a=new Ct,o=new Ah,c=new Eh,l={},u=n.maxTextureSize,d={[Yi]:pn,[pn]:Yi,[Wt]:Wt},h=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:Pv,fragmentShader:Iv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new wt;g.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new At(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=aa;let p=this.type;this.render=function(E,b,v){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(E.length===0)return;if(this.type===wd)Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=aa;let P=e.getRenderTarget(),B=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),O=e.state;if(O.setBlending(Ss),O.buffers.depth.getReversed()===!0)O.buffers.color.setClear(0,0,0,0);else O.buffers.color.setClear(1,1,1,1);O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=p!==this.type;if(U)b.traverse(function(M){if(M.material)if(Array.isArray(M.material))M.material.forEach((D)=>D.needsUpdate=!0);else M.material.needsUpdate=!0});for(let M=0,D=E.length;M<D;M++){let R=E[M],C=R.shadow;if(C===void 0){Qe("WebGLShadowMap:",R,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let ee=C.getFrameExtents();if(s.multiply(ee),r.copy(C.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,C.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,C.mapSize.y=r.y}let z=e.state.buffers.depth.getReversed();if(C.camera._reversedDepth=z,C.map===null||U===!0){if(C.map!==null){if(C.map.depthTexture!==null)C.map.depthTexture.dispose(),C.map.depthTexture=null;C.map.dispose()}if(this.type===lr){if(R.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new On(s.x,s.y,{format:Ts,type:oi,minFilter:mn,magFilter:mn,generateMipmaps:!1}),C.map.texture.name=R.name+".shadowMap",C.map.depthTexture=new Qi(s.x,s.y,Ii),C.map.depthTexture.name=R.name+".shadowMapDepth",C.map.depthTexture.format=mr,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Yn,C.map.depthTexture.magFilter=Yn}else{if(R.isPointLight)C.map=new gc(s.x),C.map.depthTexture=new $o(s.x,Ji);else C.map=new On(s.x,s.y),C.map.depthTexture=new Qi(s.x,s.y,Ji);if(C.map.depthTexture.name=R.name+".shadowMap",C.map.depthTexture.format=mr,this.type===aa)C.map.depthTexture.compareFunction=z?oh:ah,C.map.depthTexture.minFilter=mn,C.map.depthTexture.magFilter=mn;else C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Yn,C.map.depthTexture.magFilter=Yn}C.camera.updateProjectionMatrix()}if(C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y))C.map.setSize(s.x,s.y);let X=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();if(R.isPointLight!==!0)C.updateMatrices(R,v);let Y=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:v.layers;for(let oe=0;oe<X;oe++){let j=C.getCamera(oe);if(R.isPointLight){let{camera:ce,matrix:ve}=C,Te=R.distance||ce.far;if(Te!==ce.far)ce.far=Te,ce.updateProjectionMatrix();Ca.setFromMatrixPosition(R.matrixWorld),ce.position.copy(Ca),Gh.copy(ce.position),Gh.add(Lv[oe]),ce.up.copy(Nv[oe]),ce.lookAt(Gh),ce.updateMatrixWorld(),ve.makeTranslation(-Ca.x,-Ca.y,-Ca.z),tp.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),C._frustum.setFromProjectionMatrix(tp,ce.coordinateSystem,ce.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)e.setRenderTarget(C.map,oe),e.clear();else{if(oe===0)e.setRenderTarget(C.map),e.clear();let ce=C.getViewport(oe);a.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),O.viewport(a)}i=C.getFrustum(oe),_(b,v,j,R,Y,this.type)}if(C.isPointLightShadow!==!0&&this.type===lr)x(C,v);C.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(P,B,L)};function x(E,b){let v=t.update(y);if(h.defines.VSM_SAMPLES!==E.blurSamples)h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new On(s.x,s.y,{format:Ts,type:oi});else if(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)E.mapPass.setSize(E.map.width,E.map.height);h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(b,null,v,h,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(b,null,v,f,y,null)}function S(E,b,v,P){let B=null,L=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)B=L;else if(B=v.isPointLight===!0?c:o,e.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let O=B.uuid,U=b.uuid,M=l[O];if(M===void 0)M={},l[O]=M;let D=M[U];if(D===void 0)D=B.clone(),M[U]=D,b.addEventListener("dispose",A);B=D}if(B.visible=b.visible,B.wireframe=b.wireframe,P===lr)B.side=b.shadowSide!==null?b.shadowSide:b.side;else B.side=b.shadowSide!==null?b.shadowSide:d[b.side];if(B.alphaMap=b.alphaMap,B.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,B.map=b.map,B.clipShadows=b.clipShadows,B.clippingPlanes=b.clippingPlanes,B.clipIntersection=b.clipIntersection,B.displacementMap=b.displacementMap,B.displacementScale=b.displacementScale,B.displacementBias=b.displacementBias,B.wireframeLinewidth=b.wireframeLinewidth,B.linewidth=b.linewidth,v.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let O=e.properties.get(B);O.light=v}return B}function _(E,b,v,P,B,L){if(E.visible===!1)return;if(E.layers.test(B)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&L===lr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let M=t.update(E),D=E.material;if(Array.isArray(D)){let R=M.groups;for(let C=0,ee=R.length;C<ee;C++){let z=R[C],X=D[z.materialIndex];if(X&&X.visible){let Y=S(E,X,P,L);E.onBeforeShadow(e,E,b,v,M,Y,z),e.renderBufferDirect(v,null,M,Y,E,z),E.onAfterShadow(e,E,b,v,M,Y,z)}}}else if(D.visible){let R=S(E,D,P,L);E.onBeforeShadow(e,E,b,v,M,R,null),e.renderBufferDirect(v,null,M,R,E,null),E.onAfterShadow(e,E,b,v,M,R,null)}}}let U=E.children;for(let M=0,D=U.length;M<D;M++)_(U[M],b,v,P,B,L)}function A(E){E.target.removeEventListener("dispose",A);for(let v in l){let P=l[v],B=E.target.uuid;if(B in P)P[B].dispose(),delete P[B]}}}function Fv(e,t){function n(){let q=!1,be=new Ct,fe=null,Ae=new Ct(0,0,0,0);return{setMask:function(Le){if(fe!==Le&&!q)e.colorMask(Le,Le,Le,Le),fe=Le},setLocked:function(Le){q=Le},setClear:function(Le,Oe,et,$e,Ge){if(Ge===!0)Le*=$e,Oe*=$e,et*=$e;if(be.set(Le,Oe,et,$e),Ae.equals(be)===!1)e.clearColor(Le,Oe,et,$e),Ae.copy(be)},reset:function(){q=!1,fe=null,Ae.set(-1,0,0,0)}}}function i(){let q=!1,be=!1,fe=null,Ae=null,Le=null;return{setReversed:function(Oe){if(be!==Oe){let et=t.get("EXT_clip_control");if(Oe)et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT);else et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT);be=Oe;let $e=Le;Le=null,this.setClear($e)}},getReversed:function(){return be},setTest:function(Oe){if(Oe)Se(e.DEPTH_TEST);else Ze(e.DEPTH_TEST)},setMask:function(Oe){if(fe!==Oe&&!q)e.depthMask(Oe),fe=Oe},setFunc:function(Oe){if(be)Oe=xf[Oe];if(Ae!==Oe){switch(Oe){case qd:e.depthFunc(e.NEVER);break;case Xd:e.depthFunc(e.ALWAYS);break;case Kd:e.depthFunc(e.LESS);break;case fl:e.depthFunc(e.LEQUAL);break;case jd:e.depthFunc(e.EQUAL);break;case Yd:e.depthFunc(e.GEQUAL);break;case Jd:e.depthFunc(e.GREATER);break;case Zd:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ae=Oe}},setLocked:function(Oe){q=Oe},setClear:function(Oe){if(Le!==Oe){if(Le=Oe,be)Oe=1-Oe;e.clearDepth(Oe)}},reset:function(){q=!1,fe=null,Ae=null,Le=null,be=!1}}}function s(){let q=!1,be=null,fe=null,Ae=null,Le=null,Oe=null,et=null,$e=null,Ge=null;return{setTest:function(nt){if(!q)if(nt)Se(e.STENCIL_TEST);else Ze(e.STENCIL_TEST)},setMask:function(nt){if(be!==nt&&!q)e.stencilMask(nt),be=nt},setFunc:function(nt,lt,We){if(fe!==nt||Ae!==lt||Le!==We)e.stencilFunc(nt,lt,We),fe=nt,Ae=lt,Le=We},setOp:function(nt,lt,We){if(Oe!==nt||et!==lt||$e!==We)e.stencilOp(nt,lt,We),Oe=nt,et=lt,$e=We},setLocked:function(nt){q=nt},setClear:function(nt){if(Ge!==nt)e.clearStencil(nt),Ge=nt},reset:function(){q=!1,be=null,fe=null,Ae=null,Le=null,Oe=null,et=null,$e=null,Ge=null}}}let r=new n,a=new i,o=new s,c={},l=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],y=null,m=!1,p=null,x=null,S=null,_=null,A=null,E=null,b=null,v=new Ye(0,0,0),P=0,B=!1,L=null,O=null,U=null,M=null,D=null,R=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,ee=0,z=e.getParameter(e.VERSION);if(z.indexOf("WebGL")!==-1)ee=parseFloat(/^WebGL (\d)/.exec(z)[1]),C=ee>=1;else if(z.indexOf("OpenGL ES")!==-1)ee=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),C=ee>=2;let X=null,Y={},oe=e.getParameter(e.SCISSOR_BOX),j=e.getParameter(e.VIEWPORT),ce=new Ct().fromArray(oe),ve=new Ct().fromArray(j);function Te(q,be,fe,Ae){let Le=new Uint8Array(4),Oe=e.createTexture();e.bindTexture(q,Oe),e.texParameteri(q,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(q,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let et=0;et<fe;et++)if(q===e.TEXTURE_3D||q===e.TEXTURE_2D_ARRAY)e.texImage3D(be,0,e.RGBA,1,1,Ae,0,e.RGBA,e.UNSIGNED_BYTE,Le);else e.texImage2D(be+et,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Le);return Oe}let Ce={};Ce[e.TEXTURE_2D]=Te(e.TEXTURE_2D,e.TEXTURE_2D,1),Ce[e.TEXTURE_CUBE_MAP]=Te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[e.TEXTURE_2D_ARRAY]=Te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ce[e.TEXTURE_3D]=Te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(e.DEPTH_TEST),a.setFunc(fl),ie(!1),te(hl),Se(e.CULL_FACE),K(Ss);function Se(q){if(u[q]!==!0)e.enable(q),u[q]=!0}function Ze(q){if(u[q]!==!1)e.disable(q),u[q]=!1}function W(q,be){if(h[q]!==be){if(e.bindFramebuffer(q,be),h[q]=be,q===e.DRAW_FRAMEBUFFER)h[e.FRAMEBUFFER]=be;if(q===e.FRAMEBUFFER)h[e.DRAW_FRAMEBUFFER]=be;return!0}return!1}function G(q,be){let fe=g,Ae=!1;if(q){if(fe=f.get(be),fe===void 0)fe=[],f.set(be,fe);let Le=q.textures;if(fe.length!==Le.length||fe[0]!==e.COLOR_ATTACHMENT0){for(let Oe=0,et=Le.length;Oe<et;Oe++)fe[Oe]=e.COLOR_ATTACHMENT0+Oe;fe.length=Le.length,Ae=!0}}else if(fe[0]!==e.BACK)fe[0]=e.BACK,Ae=!0;if(Ae)e.drawBuffers(fe)}function Z(q){if(y!==q)return e.useProgram(q),y=q,!0;return!1}let F={[hr]:e.FUNC_ADD,[Ad]:e.FUNC_SUBTRACT,[Ed]:e.FUNC_REVERSE_SUBTRACT};F[Rd]=e.MIN,F[Cd]=e.MAX;let V={[Pd]:e.ZERO,[Id]:e.ONE,[Ld]:e.SRC_COLOR,[Dd]:e.SRC_ALPHA,[zd]:e.SRC_ALPHA_SATURATE,[kd]:e.DST_COLOR,[Ud]:e.DST_ALPHA,[Nd]:e.ONE_MINUS_SRC_COLOR,[Fd]:e.ONE_MINUS_SRC_ALPHA,[Bd]:e.ONE_MINUS_DST_COLOR,[Od]:e.ONE_MINUS_DST_ALPHA,[Gd]:e.CONSTANT_COLOR,[Hd]:e.ONE_MINUS_CONSTANT_COLOR,[Wd]:e.CONSTANT_ALPHA,[Vd]:e.ONE_MINUS_CONSTANT_ALPHA};function K(q,be,fe,Ae,Le,Oe,et,$e,Ge,nt){if(q===Ss){if(m===!0)Ze(e.BLEND),m=!1;return}if(m===!1)Se(e.BLEND),m=!0;if(q!==Td){if(q!==p||nt!==B){if(x!==hr||A!==hr)e.blendEquation(e.FUNC_ADD),x=hr,A=hr;if(nt)switch(q){case oa:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ca:e.blendFunc(e.ONE,e.ONE);break;case ul:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case dl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ot("WebGLState: Invalid blending: ",q);break}else switch(q){case oa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ca:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ul:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dl:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",q);break}S=null,_=null,E=null,b=null,v.set(0,0,0),P=0,p=q,B=nt}return}if(Le=Le||be,Oe=Oe||fe,et=et||Ae,be!==x||Le!==A)e.blendEquationSeparate(F[be],F[Le]),x=be,A=Le;if(fe!==S||Ae!==_||Oe!==E||et!==b)e.blendFuncSeparate(V[fe],V[Ae],V[Oe],V[et]),S=fe,_=Ae,E=Oe,b=et;if($e.equals(v)===!1||Ge!==P)e.blendColor($e.r,$e.g,$e.b,Ge),v.copy($e),P=Ge;p=q,B=!1}function he(q,be){q.side===Wt?Ze(e.CULL_FACE):Se(e.CULL_FACE);let fe=q.side===pn;if(be)fe=!fe;ie(fe),q.blending===oa&&q.transparent===!1?K(Ss):K(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let Ae=q.stencilWrite;if(o.setTest(Ae),Ae)o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass);me(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?Se(e.SAMPLE_ALPHA_TO_COVERAGE):Ze(e.SAMPLE_ALPHA_TO_COVERAGE)}function ie(q){if(L!==q){if(q)e.frontFace(e.CW);else e.frontFace(e.CCW);L=q}}function te(q){if(q!==Sd){if(Se(e.CULL_FACE),q!==O)if(q===hl)e.cullFace(e.BACK);else if(q===Md)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Ze(e.CULL_FACE);O=q}function ue(q){if(q!==U){if(C)e.lineWidth(q);U=q}}function me(q,be,fe){if(q){if(Se(e.POLYGON_OFFSET_FILL),M!==be||D!==fe){if(M=be,D=fe,a.getReversed())be=-be,fe=-fe;e.polygonOffset(be,fe)}}else Ze(e.POLYGON_OFFSET_FILL)}function Me(q){if(q)Se(e.SCISSOR_TEST);else Ze(e.SCISSOR_TEST)}function ye(q){if(q===void 0)q=e.TEXTURE0+R-1;if(X!==q)e.activeTexture(q),X=q}function N(q,be,fe){if(fe===void 0)if(X===null)fe=e.TEXTURE0+R-1;else fe=X;let Ae=Y[fe];if(Ae===void 0)Ae={type:void 0,texture:void 0},Y[fe]=Ae;if(Ae.type!==q||Ae.texture!==be){if(X!==fe)e.activeTexture(fe),X=fe;e.bindTexture(q,be||Ce[q]),Ae.type=q,Ae.texture=be}}function Be(){let q=Y[X];if(q!==void 0&&q.type!==void 0)e.bindTexture(q.type,null),q.type=void 0,q.texture=void 0}function He(){try{e.compressedTexImage2D(...arguments)}catch(q){ot("WebGLState:",q)}}function mt(){try{e.compressedTexImage3D(...arguments)}catch(q){ot("WebGLState:",q)}}function Pe(){try{e.texSubImage2D(...arguments)}catch(q){ot("WebGLState:",q)}}function ht(){try{e.texSubImage3D(...arguments)}catch(q){ot("WebGLState:",q)}}function tt(){try{e.compressedTexSubImage2D(...arguments)}catch(q){ot("WebGLState:",q)}}function st(){try{e.compressedTexSubImage3D(...arguments)}catch(q){ot("WebGLState:",q)}}function Kt(){try{e.texStorage2D(...arguments)}catch(q){ot("WebGLState:",q)}}function I(){try{e.texStorage3D(...arguments)}catch(q){ot("WebGLState:",q)}}function T(){try{e.texImage2D(...arguments)}catch(q){ot("WebGLState:",q)}}function re(){try{e.texImage3D(...arguments)}catch(q){ot("WebGLState:",q)}}function we(q){if(d[q]!==void 0)return d[q];else return e.getParameter(q)}function _e(q,be){if(d[q]!==be)e.pixelStorei(q,be),d[q]=be}function Ie(q){if(ce.equals(q)===!1)e.scissor(q.x,q.y,q.z,q.w),ce.copy(q)}function De(q){if(ve.equals(q)===!1)e.viewport(q.x,q.y,q.z,q.w),ve.copy(q)}function de(q,be){let fe=l.get(be);if(fe===void 0)fe=new WeakMap,l.set(be,fe);let Ae=fe.get(q);if(Ae===void 0)Ae=e.getUniformBlockIndex(be,q.name),e.uniformBlockBinding(be,Ae,Ae),fe.set(q,Ae)}function xe(q,be,fe){let Le=l.get(be).get(q);if(c[Le]!==fe)e.bindBufferBase(e.UNIFORM_BUFFER,Le,fe),c[Le]=fe}function Ue(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},X=null,Y={},h={},c={},f=new WeakMap,g=[],y=null,m=!1,p=null,x=null,S=null,_=null,A=null,E=null,b=null,v=new Ye(0,0,0),P=0,B=!1,L=null,O=null,U=null,M=null,D=null,ce.set(0,0,e.canvas.width,e.canvas.height),ve.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:Ze,bindFramebuffer:W,drawBuffers:G,useProgram:Z,setBlending:K,setMaterial:he,setFlipSided:ie,setCullFace:te,setLineWidth:ue,setPolygonOffset:me,setScissorTest:Me,activeTexture:ye,bindTexture:N,unbindTexture:Be,compressedTexImage2D:He,compressedTexImage3D:mt,texImage2D:T,texImage3D:re,pixelStorei:_e,getParameter:we,updateUBOMapping:de,uniformBlockBinding:xe,texStorage2D:Kt,texStorage3D:I,texSubImage2D:Pe,texSubImage3D:ht,compressedTexSubImage2D:tt,compressedTexSubImage3D:st,scissor:Ie,viewport:De,reset:Ue}}function Uv(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ee,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,y=new FinalizationRegistry((I)=>g.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function p(I,T){return m?new OffscreenCanvas(I,T):rr("canvas")}function x(I,T,re){let we=1,_e=Kt(I);if(_e.width>re||_e.height>re)we=re/Math.max(_e.width,_e.height);if(we<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Ie=Math.floor(we*_e.width),De=Math.floor(we*_e.height);if(h===void 0)h=p(Ie,De);let de=T?p(Ie,De):h;return de.width=Ie,de.height=De,de.getContext("2d").drawImage(I,0,0,Ie,De),Qe("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+Ie+"x"+De+")."),de}else{if("data"in I)Qe("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+").");return I}return I}function S(I){return I.generateMipmaps}function _(I){e.generateMipmap(I)}function A(I){if(I.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(I.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function E(I,T,re,we,_e,Ie=!1){if(I!==null){if(e[I]!==void 0)return e[I];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let De;if(we){if(De=t.get("EXT_texture_norm16"),!De)Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let de=T;if(T===e.RED){if(re===e.FLOAT)de=e.R32F;if(re===e.HALF_FLOAT)de=e.R16F;if(re===e.UNSIGNED_BYTE)de=e.R8;if(re===e.UNSIGNED_SHORT&&De)de=De.R16_EXT;if(re===e.SHORT&&De)de=De.R16_SNORM_EXT}if(T===e.RED_INTEGER){if(re===e.UNSIGNED_BYTE)de=e.R8UI;if(re===e.UNSIGNED_SHORT)de=e.R16UI;if(re===e.UNSIGNED_INT)de=e.R32UI;if(re===e.BYTE)de=e.R8I;if(re===e.SHORT)de=e.R16I;if(re===e.INT)de=e.R32I}if(T===e.RG){if(re===e.FLOAT)de=e.RG32F;if(re===e.HALF_FLOAT)de=e.RG16F;if(re===e.UNSIGNED_BYTE)de=e.RG8;if(re===e.UNSIGNED_SHORT&&De)de=De.RG16_EXT;if(re===e.SHORT&&De)de=De.RG16_SNORM_EXT}if(T===e.RG_INTEGER){if(re===e.UNSIGNED_BYTE)de=e.RG8UI;if(re===e.UNSIGNED_SHORT)de=e.RG16UI;if(re===e.UNSIGNED_INT)de=e.RG32UI;if(re===e.BYTE)de=e.RG8I;if(re===e.SHORT)de=e.RG16I;if(re===e.INT)de=e.RG32I}if(T===e.RGB_INTEGER){if(re===e.UNSIGNED_BYTE)de=e.RGB8UI;if(re===e.UNSIGNED_SHORT)de=e.RGB16UI;if(re===e.UNSIGNED_INT)de=e.RGB32UI;if(re===e.BYTE)de=e.RGB8I;if(re===e.SHORT)de=e.RGB16I;if(re===e.INT)de=e.RGB32I}if(T===e.RGBA_INTEGER){if(re===e.UNSIGNED_BYTE)de=e.RGBA8UI;if(re===e.UNSIGNED_SHORT)de=e.RGBA16UI;if(re===e.UNSIGNED_INT)de=e.RGBA32UI;if(re===e.BYTE)de=e.RGBA8I;if(re===e.SHORT)de=e.RGBA16I;if(re===e.INT)de=e.RGBA32I}if(T===e.RGB){if(re===e.UNSIGNED_SHORT&&De)de=De.RGB16_EXT;if(re===e.SHORT&&De)de=De.RGB16_SNORM_EXT;if(re===e.UNSIGNED_INT_5_9_9_9_REV)de=e.RGB9_E5;if(re===e.UNSIGNED_INT_10F_11F_11F_REV)de=e.R11F_G11F_B10F}if(T===e.RGBA){let xe=Ie?rh:gt.getTransfer(_e);if(re===e.FLOAT)de=e.RGBA32F;if(re===e.HALF_FLOAT)de=e.RGBA16F;if(re===e.UNSIGNED_BYTE)de=xe===Lt?e.SRGB8_ALPHA8:e.RGBA8;if(re===e.UNSIGNED_SHORT&&De)de=De.RGBA16_EXT;if(re===e.SHORT&&De)de=De.RGBA16_SNORM_EXT;if(re===e.UNSIGNED_SHORT_4_4_4_4)de=e.RGBA4;if(re===e.UNSIGNED_SHORT_5_5_5_1)de=e.RGB5_A1}if(de===e.R16F||de===e.R32F||de===e.RG16F||de===e.RG32F||de===e.RGBA16F||de===e.RGBA32F)t.get("EXT_color_buffer_float");return de}function b(I,T){let re;if(I){if(T===null||T===Ji||T===ws)re=e.DEPTH24_STENCIL8;else if(T===Ii)re=e.DEPTH32F_STENCIL8;else if(T===ua)re=e.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(T===null||T===Ji||T===ws)re=e.DEPTH_COMPONENT24;else if(T===Ii)re=e.DEPTH_COMPONENT32F;else if(T===ua)re=e.DEPTH_COMPONENT16;return re}function v(I,T){if(S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Yn&&I.minFilter!==mn)return Math.log2(Math.max(T.width,T.height))+1;else if(I.mipmaps.length>0)return I.mipmaps.length;else if(I.isCompressedTexture&&Array.isArray(I.image))return T.mipmaps.length;else return 1}function P(I){let T=new WeakRef(I);i.get(I).__ref=T,g.add(T),y.register(I,T,T)}function B(I){let T=i.get(I).__ref;if(T===void 0)return;g.delete(T),y.unregister(T)}function L(I){U(I.target)}function O(I){M(I.target)}function U(I){if(I.removeEventListener("dispose",L),B(I),R(I),I.isVideoTexture)u.delete(I);if(I.isHTMLTexture)d.delete(I)}function M(I){I.removeEventListener("dispose",O),B(I),ee(I)}function D(){for(let I of g){let T=I.deref();if(T===void 0)continue;if(T.isRenderTarget===!0)M(T);else U(T)}g.clear(),d.clear()}function R(I){let T=i.get(I);if(T.__webglInit===void 0)return;let re=I.source,we=f.get(re);if(we){let _e=we[T.__cacheKey];if(_e.usedTimes--,_e.usedTimes===0)C(I);if(Object.keys(we).length===0)f.delete(re)}i.remove(I)}function C(I){let T=i.get(I);e.deleteTexture(T.__webglTexture);let re=I.source,we=f.get(re);delete we[T.__cacheKey],a.memory.textures--}function ee(I){let T=i.get(I);if(T.__depthDisposeCallback)T.__depthDisposeCallback();let re=I.depthTexture;if(re&&re.renderTarget===I)U(re);if(I.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(T.__webglFramebuffer[_e]))for(let Ie=0;Ie<T.__webglFramebuffer[_e].length;Ie++)e.deleteFramebuffer(T.__webglFramebuffer[_e][Ie]);else e.deleteFramebuffer(T.__webglFramebuffer[_e]);if(T.__webglDepthbuffer)e.deleteRenderbuffer(T.__webglDepthbuffer[_e])}else{if(Array.isArray(T.__webglFramebuffer))for(let _e=0;_e<T.__webglFramebuffer.length;_e++)e.deleteFramebuffer(T.__webglFramebuffer[_e]);else e.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer)e.deleteRenderbuffer(T.__webglDepthbuffer);if(T.__webglMultisampledFramebuffer)e.deleteFramebuffer(T.__webglMultisampledFramebuffer);if(T.__webglColorRenderbuffer){for(let _e=0;_e<T.__webglColorRenderbuffer.length;_e++)if(T.__webglColorRenderbuffer[_e])e.deleteRenderbuffer(T.__webglColorRenderbuffer[_e])}if(T.__webglDepthRenderbuffer)e.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let we=I.textures;for(let _e=0,Ie=we.length;_e<Ie;_e++){let De=i.get(we[_e]);if(De.__webglTexture)e.deleteTexture(De.__webglTexture),a.memory.textures--;i.remove(we[_e])}i.remove(I)}let z=0;function X(){z=0}function Y(){return z}function oe(I){z=I}function j(){let I=z;if(I>=s.maxTextures)Qe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures);return z+=1,I}function ce(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ve(I,T){let re=i.get(I);if(I.isVideoTexture)tt(I);if(I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&re.__version!==I.version){let we=I.image;if(we===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{he(re,I,T);return}}else if(I.isExternalTexture)re.__webglTexture=I.sourceTexture?I.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,re.__webglTexture,e.TEXTURE0+T)}function Te(I,T){let re=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&re.__version!==I.version){he(re,I,T);return}else if(I.isExternalTexture)re.__webglTexture=I.sourceTexture?I.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,re.__webglTexture,e.TEXTURE0+T)}function Ce(I,T){let re=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&re.__version!==I.version){he(re,I,T);return}n.bindTexture(e.TEXTURE_3D,re.__webglTexture,e.TEXTURE0+T)}function Se(I,T){let re=i.get(I);if(I.version>0&&re.__version!==I.version){ie(re,I,T);return}n.bindTexture(e.TEXTURE_CUBE_MAP,re.__webglTexture,e.TEXTURE0+T)}let Ze={[dr]:e.REPEAT,[fr]:e.CLAMP_TO_EDGE,[Io]:e.MIRRORED_REPEAT},W={[Yn]:e.NEAREST,[Lo]:e.NEAREST_MIPMAP_NEAREST,[Ms]:e.NEAREST_MIPMAP_LINEAR,[mn]:e.LINEAR,[pr]:e.LINEAR_MIPMAP_NEAREST,[Jn]:e.LINEAR_MIPMAP_LINEAR},G={[hf]:e.NEVER,[ch]:e.ALWAYS,[uf]:e.LESS,[ah]:e.LEQUAL,[df]:e.EQUAL,[oh]:e.GEQUAL,[ff]:e.GREATER,[pf]:e.NOTEQUAL};function Z(I,T){if(T.type===Ii&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===mn||T.magFilter===pr||T.magFilter===Ms||T.magFilter===Jn||T.minFilter===mn||T.minFilter===pr||T.minFilter===Ms||T.minFilter===Jn))Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(I,e.TEXTURE_WRAP_S,Ze[T.wrapS]),e.texParameteri(I,e.TEXTURE_WRAP_T,Ze[T.wrapT]),I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY)e.texParameteri(I,e.TEXTURE_WRAP_R,Ze[T.wrapR]);if(e.texParameteri(I,e.TEXTURE_MAG_FILTER,W[T.magFilter]),e.texParameteri(I,e.TEXTURE_MIN_FILTER,W[T.minFilter]),T.compareFunction)e.texParameteri(I,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(I,e.TEXTURE_COMPARE_FUNC,G[T.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Yn)return;if(T.minFilter!==Ms&&T.minFilter!==Jn)return;if(T.type===Ii&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let re=t.get("EXT_texture_filter_anisotropic");e.texParameterf(I,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function F(I,T){let re=!1;if(I.__webglInit===void 0)I.__webglInit=!0,T.addEventListener("dispose",L),P(T);let we=T.source,_e=f.get(we);if(_e===void 0)_e={},f.set(we,_e);let Ie=ce(T);if(Ie!==I.__cacheKey){if(_e[Ie]===void 0)_e[Ie]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,re=!0;_e[Ie].usedTimes++;let De=_e[I.__cacheKey];if(De!==void 0){if(_e[I.__cacheKey].usedTimes--,De.usedTimes===0)C(T)}I.__cacheKey=Ie,I.__webglTexture=_e[Ie].texture}return re}function V(I,T,re){return Math.floor(Math.floor(I/re)/T)}function K(I,T,re,we){let Ie=I.updateRanges;if(Ie.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,T.width,T.height,re,we,T.data);else{Ie.sort((q,be)=>q.start-be.start);let De=0;for(let q=1;q<Ie.length;q++){let be=Ie[De],fe=Ie[q],Ae=be.start+be.count,Le=V(fe.start,T.width,4),Oe=V(be.start,T.width,4);if(fe.start<=Ae+1&&Le===Oe&&V(fe.start+fe.count-1,T.width,4)===Le)be.count=Math.max(be.count,fe.start+fe.count-be.start);else++De,Ie[De]=fe}Ie.length=De+1;let de=n.getParameter(e.UNPACK_ROW_LENGTH),xe=n.getParameter(e.UNPACK_SKIP_PIXELS),Ue=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,T.width);for(let q=0,be=Ie.length;q<be;q++){let fe=Ie[q],Ae=Math.floor(fe.start/4),Le=Math.ceil(fe.count/4),Oe=Ae%T.width,et=Math.floor(Ae/T.width),$e=Le,Ge=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Oe),n.pixelStorei(e.UNPACK_SKIP_ROWS,et),n.texSubImage2D(e.TEXTURE_2D,0,Oe,et,$e,1,re,we,T.data)}I.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,de),n.pixelStorei(e.UNPACK_SKIP_PIXELS,xe),n.pixelStorei(e.UNPACK_SKIP_ROWS,Ue)}}function he(I,T,re){let we=e.TEXTURE_2D;if(T.isDataArrayTexture||T.isCompressedArrayTexture)we=e.TEXTURE_2D_ARRAY;if(T.isData3DTexture)we=e.TEXTURE_3D;let _e=F(I,T),Ie=T.source;n.bindTexture(we,I.__webglTexture,e.TEXTURE0+re);let De=i.get(Ie);if(Ie.version!==De.__version||_e===!0){if(n.activeTexture(e.TEXTURE0+re),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Ge=gt.getPrimaries(gt.workingColorSpace),nt=T.colorSpace===As?null:gt.getPrimaries(T.colorSpace),lt=T.colorSpace===As||Ge===nt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}n.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment);let xe=x(T.image,!1,s.maxTextureSize);xe=st(T,xe);let Ue=r.convert(T.format,T.colorSpace),q=r.convert(T.type),be=E(T.internalFormat,Ue,q,T.normalized,T.colorSpace,T.isVideoTexture);Z(we,T);let fe,Ae=T.mipmaps,Le=T.isVideoTexture!==!0,Oe=De.__version===void 0||_e===!0,et=Ie.dataReady,$e=v(T,xe);if(T.isDepthTexture){if(be=b(T.format===Zi,T.type),Oe)if(Le)n.texStorage2D(e.TEXTURE_2D,1,be,xe.width,xe.height);else n.texImage2D(e.TEXTURE_2D,0,be,xe.width,xe.height,0,Ue,q,null)}else if(T.isDataTexture)if(Ae.length>0){if(Le&&Oe)n.texStorage2D(e.TEXTURE_2D,$e,be,Ae[0].width,Ae[0].height);for(let Ge=0,nt=Ae.length;Ge<nt;Ge++)if(fe=Ae[Ge],Le){if(et)n.texSubImage2D(e.TEXTURE_2D,Ge,0,0,fe.width,fe.height,Ue,q,fe.data)}else n.texImage2D(e.TEXTURE_2D,Ge,be,fe.width,fe.height,0,Ue,q,fe.data);T.generateMipmaps=!1}else if(Le){if(Oe)n.texStorage2D(e.TEXTURE_2D,$e,be,xe.width,xe.height);if(et)K(T,xe,Ue,q)}else n.texImage2D(e.TEXTURE_2D,0,be,xe.width,xe.height,0,Ue,q,xe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){if(Le&&Oe)n.texStorage3D(e.TEXTURE_2D_ARRAY,$e,be,Ae[0].width,Ae[0].height,xe.depth);for(let Ge=0,nt=Ae.length;Ge<nt;Ge++)if(fe=Ae[Ge],T.format!==Li)if(Ue!==null)if(Le){if(et)if(T.layerUpdates.size>0){let lt=Bh(fe.width,fe.height,T.format,T.type);for(let We of T.layerUpdates){let vt=fe.data.subarray(We*lt/fe.data.BYTES_PER_ELEMENT,(We+1)*lt/fe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Ge,0,0,We,fe.width,fe.height,1,Ue,vt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Ge,0,0,0,fe.width,fe.height,xe.depth,Ue,fe.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Ge,be,fe.width,fe.height,xe.depth,0,fe.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Le){if(et)n.texSubImage3D(e.TEXTURE_2D_ARRAY,Ge,0,0,0,fe.width,fe.height,xe.depth,Ue,q,fe.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,Ge,be,fe.width,fe.height,xe.depth,0,Ue,q,fe.data);if(T.layerUpdates.size>0)T.clearLayerUpdates()}else{if(Le&&Oe)n.texStorage2D(e.TEXTURE_2D,$e,be,Ae[0].width,Ae[0].height);for(let Ge=0,nt=Ae.length;Ge<nt;Ge++)if(fe=Ae[Ge],T.format!==Li)if(Ue!==null)if(Le){if(et)n.compressedTexSubImage2D(e.TEXTURE_2D,Ge,0,0,fe.width,fe.height,Ue,fe.data)}else n.compressedTexImage2D(e.TEXTURE_2D,Ge,be,fe.width,fe.height,0,fe.data);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Le){if(et)n.texSubImage2D(e.TEXTURE_2D,Ge,0,0,fe.width,fe.height,Ue,q,fe.data)}else n.texImage2D(e.TEXTURE_2D,Ge,be,fe.width,fe.height,0,Ue,q,fe.data)}else if(T.isDataArrayTexture)if(Le){if(Oe)n.texStorage3D(e.TEXTURE_2D_ARRAY,$e,be,xe.width,xe.height,xe.depth);if(et)if(T.layerUpdates.size>0){let Ge=Bh(xe.width,xe.height,T.format,T.type);for(let nt of T.layerUpdates){let lt=xe.data.subarray(nt*Ge/xe.data.BYTES_PER_ELEMENT,(nt+1)*Ge/xe.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,nt,xe.width,xe.height,1,Ue,q,lt)}T.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ue,q,xe.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,be,xe.width,xe.height,xe.depth,0,Ue,q,xe.data);else if(T.isData3DTexture)if(Le){if(Oe)n.texStorage3D(e.TEXTURE_3D,$e,be,xe.width,xe.height,xe.depth);if(et)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ue,q,xe.data)}else n.texImage3D(e.TEXTURE_3D,0,be,xe.width,xe.height,xe.depth,0,Ue,q,xe.data);else if(T.isFramebufferTexture){if(Oe)if(Le)n.texStorage2D(e.TEXTURE_2D,$e,be,xe.width,xe.height);else{let Ge=xe.width,nt=xe.height;for(let lt=0;lt<$e;lt++)n.texImage2D(e.TEXTURE_2D,lt,be,Ge,nt,0,Ue,q,null),Ge>>=1,nt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in e){let Ge=e.canvas;if(!Ge.hasAttribute("layoutsubtree"))Ge.setAttribute("layoutsubtree","true");if(xe.parentNode!==Ge){Ge.appendChild(xe),d.add(T),Ge.onpaint=(nt)=>{let lt=nt.changedElements;for(let We of d)if(lt.includes(We.image))We.needsUpdate=!0},Ge.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,xe);else{let{RGBA:lt,RGBA:We,UNSIGNED_BYTE:vt}=e;e.texElementImage2D(e.TEXTURE_2D,0,lt,We,vt,xe)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(Le&&Oe){let Ge=Kt(Ae[0]);n.texStorage2D(e.TEXTURE_2D,$e,be,Ge.width,Ge.height)}for(let Ge=0,nt=Ae.length;Ge<nt;Ge++)if(fe=Ae[Ge],Le){if(et)n.texSubImage2D(e.TEXTURE_2D,Ge,0,0,Ue,q,fe)}else n.texImage2D(e.TEXTURE_2D,Ge,be,Ue,q,fe);T.generateMipmaps=!1}else if(Le){if(Oe){let Ge=Kt(xe);n.texStorage2D(e.TEXTURE_2D,$e,be,Ge.width,Ge.height)}if(et)n.texSubImage2D(e.TEXTURE_2D,0,0,0,Ue,q,xe)}else n.texImage2D(e.TEXTURE_2D,0,be,Ue,q,xe);if(S(T)&&T.mipmapsAutoUpdate===!0)_(we);if(De.__version=Ie.version,T.onUpdate)T.onUpdate(T)}I.__version=T.version}function ie(I,T,re){if(T.image.length!==6)return;let we=F(I,T),_e=T.source;n.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+re);let Ie=i.get(_e);if(_e.version!==Ie.__version||we===!0){n.activeTexture(e.TEXTURE0+re);let De=gt.getPrimaries(gt.workingColorSpace),de=T.colorSpace===As?null:gt.getPrimaries(T.colorSpace),xe=T.colorSpace===As||De===de?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Ue=T.isCompressedTexture||T.image[0].isCompressedTexture,q=T.image[0]&&T.image[0].isDataTexture,be=[];for(let We=0;We<6;We++){if(!Ue&&!q)be[We]=x(T.image[We],!0,s.maxCubemapSize);else be[We]=q?T.image[We].image:T.image[We];be[We]=st(T,be[We])}let fe=be[0],Ae=r.convert(T.format,T.colorSpace),Le=r.convert(T.type),Oe=E(T.internalFormat,Ae,Le,T.normalized,T.colorSpace),et=T.isVideoTexture!==!0,$e=Ie.__version===void 0||we===!0,Ge=_e.dataReady,nt=v(T,fe);Z(e.TEXTURE_CUBE_MAP,T);let lt;if(T.isDepthTexture){if(Oe=b(T.format===Zi,T.type),$e)if(et)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Oe,fe.width,fe.height);else for(let We=0;We<6;We++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Oe,fe.width,fe.height,0,Ae,Le,null)}else if(Ue){if(et&&$e)n.texStorage2D(e.TEXTURE_CUBE_MAP,nt,Oe,fe.width,fe.height);for(let We=0;We<6;We++){lt=be[We].mipmaps;for(let vt=0;vt<lt.length;vt++){let Zt=lt[vt];if(T.format!==Li)if(Ae!==null)if(et){if(Ge)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,vt,0,0,Zt.width,Zt.height,Ae,Zt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,vt,Oe,Zt.width,Zt.height,0,Zt.data);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(et){if(Ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,vt,0,0,Zt.width,Zt.height,Ae,Le,Zt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,vt,Oe,Zt.width,Zt.height,0,Ae,Le,Zt.data)}}}else{if(lt=T.mipmaps,et&&$e){if(lt.length>0)nt++;let We=Kt(be[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,nt,Oe,We.width,We.height)}for(let We=0;We<6;We++)if(q){if(et){if(Ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,be[We].width,be[We].height,Ae,Le,be[We].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Oe,be[We].width,be[We].height,0,Ae,Le,be[We].data);for(let vt=0;vt<lt.length;vt++){let Fn=lt[vt].image[We].image;if(et){if(Ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,vt+1,0,0,Fn.width,Fn.height,Ae,Le,Fn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,vt+1,Oe,Fn.width,Fn.height,0,Ae,Le,Fn.data)}}else{if(et){if(Ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,Ae,Le,be[We])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Oe,Ae,Le,be[We]);for(let vt=0;vt<lt.length;vt++){let Zt=lt[vt];if(et){if(Ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,vt+1,0,0,Ae,Le,Zt.image[We])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,vt+1,Oe,Ae,Le,Zt.image[We])}}}if(S(T)&&T.mipmapsAutoUpdate===!0)_(e.TEXTURE_CUBE_MAP);if(Ie.__version=_e.version,T.onUpdate)T.onUpdate(T)}I.__version=T.version}function te(I,T,re,we,_e,Ie){let De=r.convert(re.format,re.colorSpace),de=r.convert(re.type),xe=E(re.internalFormat,De,de,re.normalized,re.colorSpace),Ue=i.get(T),q=i.get(re);if(q.__renderTarget=T,!Ue.__hasExternalTextures){let be=Math.max(1,T.width>>Ie),fe=Math.max(1,T.height>>Ie);if(_e===e.TEXTURE_3D||_e===e.TEXTURE_2D_ARRAY)n.texImage3D(_e,Ie,xe,be,fe,T.depth,0,De,de,null);else n.texImage2D(_e,Ie,xe,be,fe,0,De,de,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,I),ht(T))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,we,_e,q.__webglTexture,0,Pe(T));else if(_e===e.TEXTURE_2D||_e>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,we,_e,q.__webglTexture,Ie);n.bindFramebuffer(e.FRAMEBUFFER,null)}function ue(I,T,re){if(e.bindRenderbuffer(e.RENDERBUFFER,I),T.depthBuffer){let we=T.depthTexture,_e=we&&we.isDepthTexture?we.type:null,Ie=b(T.stencilBuffer,_e),De=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(ht(T))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Pe(T),Ie,T.width,T.height);else if(re)e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe(T),Ie,T.width,T.height);else e.renderbufferStorage(e.RENDERBUFFER,Ie,T.width,T.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,De,e.RENDERBUFFER,I)}else{let we=T.textures;for(let _e=0;_e<we.length;_e++){let Ie=we[_e],De=r.convert(Ie.format,Ie.colorSpace),de=r.convert(Ie.type),xe=E(Ie.internalFormat,De,de,Ie.normalized,Ie.colorSpace);if(ht(T))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Pe(T),xe,T.width,T.height);else if(re)e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe(T),xe,T.width,T.height);else e.renderbufferStorage(e.RENDERBUFFER,xe,T.width,T.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function me(I,T,re){let we=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _e=i.get(T.depthTexture);_e.__renderTarget=T;let Ie=we?T.depthTexture.image[0]:T.depthTexture.image;if(!_e.__webglTexture||Ie.width!==T.width||Ie.height!==T.height)Ie.width=T.width,Ie.height=T.height,T.depthTexture.needsUpdate=!0;if(we)Se(T.depthTexture,0);else ve(T.depthTexture,0);let De=_e.__webglTexture,de=Pe(T),xe=we?e.TEXTURE_CUBE_MAP_POSITIVE_X+re:e.TEXTURE_2D,Ue=T.depthTexture.format===Zi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(T.depthTexture.format===mr)if(ht(T))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ue,xe,De,0,de);else e.framebufferTexture2D(e.FRAMEBUFFER,Ue,xe,De,0);else if(T.depthTexture.format===Zi)if(ht(T))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ue,xe,De,0,de);else e.framebufferTexture2D(e.FRAMEBUFFER,Ue,xe,De,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Me(I){let T=i.get(I),re=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let we=I.depthTexture;if(T.__depthDisposeCallback)T.__depthDisposeCallback();if(we){let _e=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,we.removeEventListener("dispose",_e)};we.addEventListener("dispose",_e),T.__depthDisposeCallback=_e}T.__boundDepthTexture=we}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(re)for(let we=0;we<6;we++)me(T.__webglFramebuffer[we],I,we);else if(I.texture.mipmaps.length>0)me(T.__webglFramebuffer[0],I,0);else me(T.__webglFramebuffer,I,0);else if(re){T.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(n.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[we]),T.__webglDepthbuffer[we]===void 0)T.__webglDepthbuffer[we]=e.createRenderbuffer(),ue(T.__webglDepthbuffer[we],I,!1);else{let _e=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ie=T.__webglDepthbuffer[we];e.bindRenderbuffer(e.RENDERBUFFER,Ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,_e,e.RENDERBUFFER,Ie)}}else{if(I.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer);if(T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=e.createRenderbuffer(),ue(T.__webglDepthbuffer,I,!1);else{let _e=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ie=T.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,_e,e.RENDERBUFFER,Ie)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(I,T,re){let we=i.get(I);if(T!==void 0)te(we.__webglFramebuffer,I,I.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(re!==void 0)Me(I)}function N(I){let T=I.texture,re=i.get(I),we=i.get(T);I.addEventListener("dispose",O),P(I);let _e=I.textures,Ie=I.isWebGLCubeRenderTarget===!0,De=_e.length>1;if(!De){if(we.__webglTexture===void 0)we.__webglTexture=e.createTexture();we.__version=T.version,a.memory.textures++}if(Ie){re.__webglFramebuffer=[];for(let de=0;de<6;de++)if(T.mipmaps.length>0){re.__webglFramebuffer[de]=[];for(let xe=0;xe<T.mipmaps.length;xe++)re.__webglFramebuffer[de][xe]=e.createFramebuffer()}else re.__webglFramebuffer[de]=e.createFramebuffer()}else{if(T.mipmaps.length>0){re.__webglFramebuffer=[];for(let de=0;de<T.mipmaps.length;de++)re.__webglFramebuffer[de]=e.createFramebuffer()}else re.__webglFramebuffer=e.createFramebuffer();if(De)for(let de=0,xe=_e.length;de<xe;de++){let Ue=i.get(_e[de]);if(Ue.__webglTexture===void 0)Ue.__webglTexture=e.createTexture(),a.memory.textures++}if(I.samples>0&&ht(I)===!1){re.__webglMultisampledFramebuffer=e.createFramebuffer(),re.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let de=0;de<_e.length;de++){let xe=_e[de];re.__webglColorRenderbuffer[de]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,re.__webglColorRenderbuffer[de]);let Ue=r.convert(xe.format,xe.colorSpace),q=r.convert(xe.type),be=E(xe.internalFormat,Ue,q,xe.normalized,xe.colorSpace,I.isXRRenderTarget===!0),fe=Pe(I);e.renderbufferStorageMultisample(e.RENDERBUFFER,fe,be,I.width,I.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,re.__webglColorRenderbuffer[de])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),I.depthBuffer)re.__webglDepthRenderbuffer=e.createRenderbuffer(),ue(re.__webglDepthRenderbuffer,I,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Ie){n.bindTexture(e.TEXTURE_CUBE_MAP,we.__webglTexture),Z(e.TEXTURE_CUBE_MAP,T);for(let de=0;de<6;de++)if(T.mipmaps.length>0)for(let xe=0;xe<T.mipmaps.length;xe++)te(re.__webglFramebuffer[de][xe],I,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+de,xe);else te(re.__webglFramebuffer[de],I,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);if(S(T))_(e.TEXTURE_CUBE_MAP);else if(T.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1);n.unbindTexture()}else if(De){for(let de=0,xe=_e.length;de<xe;de++){let Ue=_e[de],q=i.get(Ue),be=e.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)be=I.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(be,q.__webglTexture),Z(be,Ue),te(re.__webglFramebuffer,I,Ue,e.COLOR_ATTACHMENT0+de,be,0),S(Ue))_(be)}n.unbindTexture()}else{let de=e.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)de=I.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(de,we.__webglTexture),Z(de,T),T.mipmaps.length>0)for(let xe=0;xe<T.mipmaps.length;xe++)te(re.__webglFramebuffer[xe],I,T,e.COLOR_ATTACHMENT0,de,xe);else te(re.__webglFramebuffer,I,T,e.COLOR_ATTACHMENT0,de,0);if(S(T))_(de);else if(T.mipmaps.length>0)e.texParameteri(de,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1);n.unbindTexture()}if(I.depthBuffer)Me(I)}function Be(I){let T=I.textures;for(let re=0,we=T.length;re<we;re++){let _e=T[re];if(S(_e)&&_e.mipmapsAutoUpdate===!0){let Ie=A(I),De=i.get(_e).__webglTexture;n.bindTexture(Ie,De),_(Ie),n.unbindTexture()}}}let He=[];function mt(I){if(I.samples>0){if(ht(I)===!1){let{textures:T,width:re,height:we}=I,_e=e.COLOR_BUFFER_BIT,Ie=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,De=i.get(I),de=T.length>1;if(de)for(let Ue=0;Ue<T.length;Ue++)n.bindFramebuffer(e.FRAMEBUFFER,De.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,De.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ue=0;Ue<T.length;Ue++){if(I.resolveDepthBuffer){if(I.depthBuffer)_e|=e.DEPTH_BUFFER_BIT;if(I.stencilBuffer&&I.resolveStencilBuffer)_e|=e.STENCIL_BUFFER_BIT}if(de){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,De.__webglColorRenderbuffer[Ue]);let q=i.get(T[Ue]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,q,0)}if(e.blitFramebuffer(0,0,re,we,0,0,re,we,_e,e.NEAREST),c===!0){if(He.length=0,He.push(e.COLOR_ATTACHMENT0+Ue),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1)He.push(Ie);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,He)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),de)for(let Ue=0;Ue<T.length;Ue++){n.bindFramebuffer(e.FRAMEBUFFER,De.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.RENDERBUFFER,De.__webglColorRenderbuffer[Ue]);let q=i.get(T[Ue]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,De.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.TEXTURE_2D,q,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let T=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[T])}}}function Pe(I){return Math.min(s.maxSamples,I.samples)}function ht(I){let T=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function tt(I){let T=a.render.frame;if(u.get(I)!==T)u.set(I,T),I.update()}function st(I,T){let{colorSpace:re,format:we,type:_e}=I;if(I.isCompressedTexture===!0||I.isVideoTexture===!0)return T;if(re!==Pn&&re!==As)if(gt.getTransfer(re)===Lt){if(we!==Li||_e!==Zn)Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else ot("WebGLTextures: Unsupported texture color space:",re);return T}function Kt(I){if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement)l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height;else if(typeof VideoFrame<"u"&&I instanceof VideoFrame)l.width=I.displayWidth,l.height=I.displayHeight;else l.width=I.width,l.height=I.height;return l}this.allocateTextureUnit=j,this.resetTextureUnits=X,this.getTextureUnits=Y,this.setTextureUnits=oe,this.setTexture2D=ve,this.setTexture2DArray=Te,this.setTexture3D=Ce,this.setTextureCube=Se,this.rebindTextures=ye,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=te,this.useMultisampledRTT=ht,this.dispose=D}function Ov(e,t){function n(i,s=As){let r,a=gt.getTransfer(s);if(i===Zn)return e.UNSIGNED_BYTE;if(i===yl)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Sl)return e.UNSIGNED_SHORT_5_5_5_1;if(i===sf)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===rf)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===tf)return e.BYTE;if(i===nf)return e.SHORT;if(i===ua)return e.UNSIGNED_SHORT;if(i===vl)return e.INT;if(i===Ji)return e.UNSIGNED_INT;if(i===Ii)return e.FLOAT;if(i===oi)return e.HALF_FLOAT;if(i===af)return e.ALPHA;if(i===of)return e.RGB;if(i===Li)return e.RGBA;if(i===mr)return e.DEPTH_COMPONENT;if(i===Zi)return e.DEPTH_STENCIL;if(i===cf)return e.RED;if(i===Ml)return e.RED_INTEGER;if(i===Ts)return e.RG;if(i===wl)return e.RG_INTEGER;if(i===Tl)return e.RGBA_INTEGER;if(i===No||i===Do||i===Fo||i===Uo)if(a===Lt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===No)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===No)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Al||i===El||i===Rl||i===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pl||i===Il||i===Ll||i===Nl||i===Dl||i===Oo||i===Fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pl||i===Il)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ll)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Nl)return r.COMPRESSED_R11_EAC;if(i===Dl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Oo)return r.COMPRESSED_RG11_EAC;if(i===Fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ul||i===Ol||i===kl||i===Bl||i===zl||i===Gl||i===Hl||i===Wl||i===Vl||i===ql||i===Xl||i===Kl||i===jl||i===Yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ul)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ol)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ql)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jl||i===Zl||i===$l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Jl)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ql||i===eh||i===ko||i===th)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(i===eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===ws)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class bp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qo(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:kv,fragmentShader:Bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new Ni(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xp extends li{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,c=null,l=null,u=null,d=null,h=null,f=null,g=typeof XRWebGLBinding<"u",y=new bp,m={},p=t.getContextAttributes(),x=null,S=null,_=[],A=[],E=new Ee,b=null,v=null,P=new cn;P.viewport=new Ct;let B=new cn;B.viewport=new Ct;let L=[P,B],O=new Dh,U=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ce=_[j];if(ce===void 0)ce=new pa,_[j]=ce;return ce.getTargetRaySpace()},this.getControllerGrip=function(j){let ce=_[j];if(ce===void 0)ce=new pa,_[j]=ce;return ce.getGripSpace()},this.getHand=function(j){let ce=_[j];if(ce===void 0)ce=new pa,_[j]=ce;return ce.getHandSpace()};function D(j){let ce=A.indexOf(j.inputSource);if(ce===-1)return;let ve=_[ce];if(ve!==void 0)ve.update(j.inputSource,j.frame,c||r),ve.dispatchEvent({type:j.type,data:j.inputSource})}function R(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",R),i.removeEventListener("inputsourceschange",C);for(let j=0;j<_.length;j++){let ce=A[j];if(ce===null)continue;A[j]=null,_[j].disconnect(ce)}U=null,M=null,y.reset();for(let j in m)delete m[j];if(e.setRenderTarget(x),h=null,d=null,u=null,i=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(E.width,E.height,!1),v!==null){let j=v.camera;j.fov=v.fov,j.zoom=v.zoom,j.updateProjectionMatrix(),v=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){if(s=j,n.isPresenting===!0)Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){if(a=j,n.isPresenting===!0)Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){if(u===null&&g)u=new XRWebGLBinding(i,t);return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",R),i.addEventListener("inputsourceschange",C),p.xrCompatible!==!0)await t.makeXRCompatible();if(b=e.getPixelRatio(),e.getSize(E),!(g&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ve={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,ve),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new On(h.framebufferWidth,h.framebufferHeight,{format:Li,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ve=null,Te=null,Ce=null;if(p.depth)Ce=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=p.stencil?Zi:mr,Te=p.stencil?ws:Ji;let Se={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Se),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new On(d.textureWidth,d.textureHeight,{format:Li,type:Zn,depthTexture:new Qi(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await i.requestReferenceSpace(a),oe.setContext(i),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function C(j){for(let ce=0;ce<j.removed.length;ce++){let ve=j.removed[ce],Te=A.indexOf(ve);if(Te>=0)A[Te]=null,_[Te].disconnect(ve)}for(let ce=0;ce<j.added.length;ce++){let ve=j.added[ce],Te=A.indexOf(ve);if(Te===-1){for(let Se=0;Se<_.length;Se++)if(Se>=A.length){A.push(ve),Te=Se;break}else if(A[Se]===null){A[Se]=ve,Te=Se;break}if(Te===-1)break}let Ce=_[Te];if(Ce)Ce.connect(ve)}}function ee(j,ce){if(ce===null)j.matrixWorld.copy(j.matrix);else j.matrixWorld.multiplyMatrices(ce.matrixWorld,j.matrix);j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let{near:ce,far:ve}=j;if(y.texture!==null){if(y.depthNear>0)ce=y.depthNear;if(y.depthFar>0)ve=y.depthFar}if(O.near=B.near=P.near=ce,O.far=B.far=P.far=ve,U!==O.near||M!==O.far)i.updateRenderState({depthNear:O.near,depthFar:O.far}),U=O.near,M=O.far;O.layers.mask=j.layers.mask|6,P.layers.mask=O.layers.mask&-5,B.layers.mask=O.layers.mask&-3;let Te=j.parent,Ce=O.cameras;ee(O,Te);for(let Se=0;Se<Ce.length;Se++)ee(Ce[Se],Te);if(O.projectionMatrix.copy(P.projectionMatrix),O.projectionMatrixInverse.copy(P.projectionMatrixInverse),v===null&&j.isPerspectiveCamera)v={camera:j,fov:j.fov,zoom:j.zoom};z(j,O,Te)};function z(j,ce,ve){if(ve===null)j.matrix.copy(ce.matrixWorld);else j.matrix.copy(ve.matrixWorld),j.matrix.invert(),j.matrix.multiply(ce.matrixWorld);if(j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ce.projectionMatrix),j.projectionMatrixInverse.copy(ce.projectionMatrixInverse),j.isPerspectiveCamera)j.fov=vs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1}this.getCamera=function(){return O},this.getFoveation=function(){if(d===null&&h===null)return;return o},this.setFoveation=function(j){if(o=j,d!==null)d.fixedFoveation=j;if(h!==null&&h.fixedFoveation!==void 0)h.fixedFoveation=j},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(O)},this.getCameraTexture=function(j){return m[j]};let X=null;function Y(j,ce){if(l=ce.getViewerPose(c||r),f=ce,l!==null){let ve=l.views;if(h!==null)e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S);let Te=!1;if(ve.length!==O.cameras.length)O.cameras.length=0,Te=!0;for(let W=0;W<ve.length;W++){let G=ve[W],Z=null;if(h!==null)Z=h.getViewport(G);else{let V=u.getViewSubImage(d,G);if(Z=V.viewport,W===0)e.setRenderTargetTextures(S,V.colorTexture,V.depthStencilTexture),e.setRenderTarget(S)}let F=L[W];if(F===void 0)F=new cn,F.layers.enable(W),F.viewport=new Ct,L[W]=F;if(F.matrix.fromArray(G.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(G.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(Z.x,Z.y,Z.width,Z.height),W===0)O.matrix.copy(F.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale);if(Te===!0)O.cameras.push(F)}let Ce=i.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let W=u.getDepthInformation(ve[0]);if(W&&W.isValid&&W.texture)y.init(W,i.renderState)}if(Ce&&Ce.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let W=0;W<ve.length;W++){let G=ve[W].camera;if(G){let Z=m[G];if(!Z)Z=new Qo,m[G]=Z;let F=u.getCameraImage(G);Z.sourceTexture=F}}}}for(let ve=0;ve<_.length;ve++){let Te=A[ve],Ce=_[ve];if(Te!==null&&Ce!==void 0)Ce.update(Te,ce,c||r)}if(X)X(j,ce);if(ce.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:ce});f=null}let oe=new np;oe.setAnimationLoop(Y),this.setAnimationLoop=function(j){X=j},this.dispose=function(){}}}var zv=new at,_p=new ct;_p.set(-1,0,0,0,1,0,0,0,1);function Gv(e,t){function n(m,p){if(m.matrixAutoUpdate===!0)m.updateMatrix();p.value.copy(m.matrix)}function i(m,p){if(p.color.getRGB(m.fogColor.value,wh(e)),p.isFog)m.fogNear.value=p.near,m.fogFar.value=p.far;else if(p.isFogExp2)m.fogDensity.value=p.density}function s(m,p,x,S,_){if(p.isNodeMaterial)p.uniformsNeedUpdate=!1;else if(p.isMeshBasicMaterial)r(m,p);else if(p.isMeshLambertMaterial){if(r(m,p),p.envMap)m.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshToonMaterial)r(m,p),d(m,p);else if(p.isMeshPhongMaterial){if(r(m,p),u(m,p),p.envMap)m.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshStandardMaterial){if(r(m,p),h(m,p),p.isMeshPhysicalMaterial)f(m,p,_)}else if(p.isMeshMatcapMaterial)r(m,p),g(m,p);else if(p.isMeshDepthMaterial)r(m,p);else if(p.isMeshDistanceMaterial)r(m,p),y(m,p);else if(p.isMeshNormalMaterial)r(m,p);else if(p.isLineBasicMaterial){if(a(m,p),p.isLineDashedMaterial)o(m,p)}else if(p.isPointsMaterial)c(m,p,x,S);else if(p.isSpriteMaterial)l(m,p);else if(p.isShadowMaterial)m.color.value.copy(p.color),m.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(m,p){if(m.opacity.value=p.opacity,p.color)m.diffuse.value.copy(p.color);if(p.emissive)m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)m.map.value=p.map,n(p.map,m.mapTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.bumpMap){if(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pn)m.bumpScale.value*=-1}if(p.normalMap){if(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pn)m.normalScale.value.negate()}if(p.displacementMap)m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias;if(p.emissiveMap)m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform);if(p.specularMap)m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest;let x=t.get(p),{envMap:S,envMapRotation:_}=x;if(S){if(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(zv.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(_p);m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio}if(p.lightMap)m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform);if(p.aoMap)m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform)}function a(m,p){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map)m.map.value=p.map,n(p.map,m.mapTransform)}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,S){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=S*.5,p.map)m.map.value=p.map,n(p.map,m.uvTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest}function l(m,p){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map)m.map.value=p.map,n(p.map,m.mapTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){if(p.gradientMap)m.gradientMap.value=p.gradientMap}function h(m,p){if(m.metalness.value=p.metalness,p.metalnessMap)m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=p.roughness,p.roughnessMap)m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform);if(p.envMap)m.envMapIntensity.value=p.envMapIntensity}function f(m,p,x){if(m.ior.value=p.ior,p.diffuseRoughness>0){if(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap)m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(p.sheen>0){if(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform);if(p.sheenRoughnessMap)m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform);if(p.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn)m.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)m.dispersion.value=p.dispersion;if(p.retroreflectivity>0)m.retroreflectivity.value=p.retroreflectivity;if(p.iridescence>0){if(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap)m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform);if(p.iridescenceThicknessMap)m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(p.transmission>0){if(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap)m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=p.thickness,p.thicknessMap)m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap)m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform);if(p.specularIntensityMap)m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform)}function g(m,p){if(p.matcap)m.matcap.value=p.matcap}function y(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Hv(e,t,n,i){let s={},r={};function a(x,S){let _=S.program;i.uniformBlockBinding(x,_,s[x.id])}function o(x,S){let _=s[x.id];if(_===void 0)g(x),_=c(x),s[x.id]=_,x.addEventListener("dispose",m);let A=S.program;i.updateUBOMapping(x,A);let E=t.render.frame;if(r[x.id]!==E)l(x),r[x.id]=E}function c(x){let S=e.createBuffer(),{__size:_,usage:A}=x;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,_,A),e.bindBuffer(e.UNIFORM_BUFFER,null),S}function l(x){let S=s[x.id],{uniforms:_,__cache:A}=x;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let E=0,b=_.length;E<b;E++){let v=_[E];if(Array.isArray(v))for(let P=0,B=v.length;P<B;P++)u(v[P],E,P,A);else u(v,E,0,A)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(x,S,_,A){if(h(x,S,_,A)===!0){let{__offset:E,value:b}=x;if(Array.isArray(b)){let v=0;for(let P=0;P<b.length;P++){let B=b[P],L=y(B,!0);d(B,x.__data,v),v+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,x.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,x.__data)}}function d(x,S,_){if(typeof x==="number"||typeof x==="boolean")S[_]=x;else if(x.isMatrix3)S[_]=x.elements[0],S[_+1]=x.elements[1],S[_+2]=x.elements[2],S[_+3]=0,S[_+4]=x.elements[3],S[_+5]=x.elements[4],S[_+6]=x.elements[5],S[_+7]=0,S[_+8]=x.elements[6],S[_+9]=x.elements[7],S[_+10]=x.elements[8],S[_+11]=0;else if(ArrayBuffer.isView(x))S.set(x.subarray(0,S.length-_),_);else x.toArray(S,_)}function h(x,S,_,A){let E=x.value,b=S+"_"+_;if(Array.isArray(E)){if(A[b]===void 0)A[b]=[];let v=A[b],P=!1;for(let B=0;B<E.length;B++)if(f(E[B],v,B)===!0)P=!0;return P}return f(E,A,b)}function f(x,S,_){if(S[_]===void 0){if(typeof x==="number"||typeof x==="boolean")S[_]=x;else if(ArrayBuffer.isView(x))S[_]=x.slice();else S[_]=x.clone();return!0}else{let A=S[_];if(typeof x==="number"||typeof x==="boolean"){if(A!==x)return S[_]=x,!0}else if(ArrayBuffer.isView(x))return!0;else if(A.equals(x)===!1)return A.copy(x),!0}return!1}function g(x){let S=x.uniforms,_=0,A=16;for(let b=0,v=S.length;b<v;b++){let P=Array.isArray(S[b])?S[b]:[S[b]];for(let B=0,L=P.length;B<L;B++){let O=P[B],U=Array.isArray(O.value)?O.value:[O.value],M=Array.isArray(S[b])||Array.isArray(O.value),D=_;for(let C=0,ee=U.length;C<ee;C++){let z=U[C],X=y(z,M),Y=_%A,oe=Y%X.boundary,j=Y+oe;if(_+=oe,j!==0&&A-j<X.storage)_+=A-j;if(C===0)D=_;_+=X.storage}let R=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new R((_-D)/Float32Array.BYTES_PER_ELEMENT),O.__offset=D}}let E=_%A;if(E>0)_+=A-E;return x.__size=_,x.__cache={},this}function y(x,S){let _={boundary:0,storage:0};if(typeof x==="number"||typeof x==="boolean")_.boundary=4,_.storage=4;else if(x.isVector2)_.boundary=8,_.storage=8;else if(x.isVector3||x.isColor)_.boundary=16,_.storage=12;else if(x.isVector4)_.boundary=16,_.storage=16;else if(x.isMatrix3)_.boundary=16,_.storage=48;else if(x.isMatrix4)_.boundary=16,_.storage=64;else if(x.isTexture)Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(x))_.boundary=16,_.storage=x.byteLength;else Qe("WebGLRenderer: Unsupported uniform value type.",x);if(S===!0)_.boundary=16,_.storage=Math.ceil(_.storage/16)*16;return _}function m(x){let S=x.target;S.removeEventListener("dispose",m),e.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let x in s)e.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var Wv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function Vv(){if(di===null)di=new ba(Wv,16,16,Ts,oi),di.name="DFG_LUT",di.minFilter=mn,di.magFilter=mn,di.wrapS=fr,di.wrapT=fr,di.generateMipmaps=!1,di.needsUpdate=!0;return di}class Wh{constructor(e={}){let{canvas:t=mf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:h=Zn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let g=h,y=new Set([Tl,wl,Ml]),m=new Set([Zn,Ji,ua,ws,yl,Sl]),p=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},_=null,A=null,E=[],b=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,B=!1,L=null,O=null,U=null,M=null;this._outputColorSpace=ci;let D=0,R=0,C=null,ee=-1,z=null,X=new Ct,Y=new Ct,oe=null,j=new Ye(0),ce=0,{width:ve,height:Te}=t,Ce=1,Se=null,Ze=null,W=new Ct(0,0,ve,Te),G=new Ct(0,0,ve,Te),Z=!1,F=new Pi,V=new Ko,K=!1,he=!1,ie=new at,te=new H,ue=new Ct,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function ye(){return C===null?Ce:1}let N=n;function Be(w,k){return t.getContext(w,k)}let He,mt,Pe,ht,tt,st,Kt,I,T,re,we,_e,Ie,De,de,xe,Ue,q,be,fe,Ae,Le,Oe;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${yd}`);if(t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",lt,!1),N===null){if(N=Be("webgl2",w),N===null)if(Be("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(w){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",lt,!1),ot("WebGLRenderer: "+w.message),w}function et(){if(He=new t_(N),He.init(),Ae=new Ov(N,He),mt=new Vx(N,He,e,Ae),Pe=new Fv(N,He),mt.reversedDepthBuffer&&d)Pe.buffers.depth.setReversed(!0);O=N.createFramebuffer(),U=N.createFramebuffer(),M=N.createFramebuffer(),ht=new s_(N),tt=new yv,st=new Uv(N,He,Pe,tt,mt,Ae,ht),Kt=new e_(P),I=new a0(N),Le=new Hx(N,I),T=new n_(N,I,ht,Le),re=new a_(N,T,I,Le,ht),q=new r_(N,mt,st),de=new qx(tt),we=new vv(P,Kt,He,mt,Le,de),_e=new Gv(P,tt),Ie=new Mv,De=new Cv(He),Ue=new Gx(P,Kt,Pe,re,f,o),xe=new Dv(P,re,mt),Oe=new Hv(N,ht,mt,Pe),be=new Wx(N,He,ht),fe=new i_(N,He,ht),ht.programs=we.programs,P.capabilities=mt,P.extensions=He,P.properties=tt,P.renderLists=Ie,P.shadowMap=xe,P.state=Pe,P.info=ht}if(g!==Zn)v=new c_(g,t.width,t.height,a,i,s);let $e=new xp(P,N);this.xr=$e,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=He.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=He.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(w){if(w===void 0)return;Ce=w,this.setSize(ve,Te,!1)},this.getSize=function(w){return w.set(ve,Te)},this.setSize=function(w,k,le=!0){if($e.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}if(ve=w,Te=k,t.width=Math.floor(w*Ce),t.height=Math.floor(k*Ce),le===!0)t.style.width=w+"px",t.style.height=k+"px";if(v!==null)v.setSize(t.width,t.height);this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(ve*Ce,Te*Ce).floor()},this.setDrawingBufferSize=function(w,k,le){ve=w,Te=k,Ce=le,t.width=Math.floor(w*le),t.height=Math.floor(k*le),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(g===Zn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(X)},this.getViewport=function(w){return w.copy(W)},this.setViewport=function(w,k,le,ne){if(w.isVector4)W.set(w.x,w.y,w.z,w.w);else W.set(w,k,le,ne);Pe.viewport(X.copy(W).multiplyScalar(ye()).round())},this.getScissor=function(w){return w.copy(G)},this.setScissor=function(w,k,le,ne){if(w.isVector4)G.set(w.x,w.y,w.z,w.w);else G.set(w,k,le,ne);Pe.scissor(Y.copy(G).multiplyScalar(ye()).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(w){Pe.setScissorTest(Z=w)},this.setOpaqueSort=function(w){Se=w},this.setTransparentSort=function(w){Ze=w},this.getClearColor=function(w){return w.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,le=!0){let ne=0;if(w){let se=!1;if(C!==null){let Ne=C.texture.format;se=y.has(Ne)}if(se){let Ne=C.texture.type,Xe=m.has(Ne),Fe=Ue.getClearColor(),ze=Ue.getClearAlpha(),{r:je,g:rt,b:ut}=Fe;if(Xe)p[0]=je,p[1]=rt,p[2]=ut,p[3]=ze,N.clearBufferuiv(N.COLOR,0,p);else x[0]=je,x[1]=rt,x[2]=ut,x[3]=ze,N.clearBufferiv(N.COLOR,0,x)}else ne|=N.COLOR_BUFFER_BIT}if(k)ne|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(le)ne|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(ne!==0)N.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",lt,!1),Ue.dispose(),Ie.dispose(),De.dispose(),st.dispose(),tt.dispose(),Kt.dispose(),re.dispose(),T.dispose(),Le.dispose(),Oe.dispose(),we.dispose(),$e.dispose(),$e.removeEventListener("sessionstart",Or),$e.removeEventListener("sessionend",kr),ni.stop()};function Ge(w){w.preventDefault(),na("WebGLRenderer: Context Lost."),B=!0}function nt(){na("WebGLRenderer: Context Restored."),B=!1;let w=ht.autoReset,k=xe.enabled,le=xe.autoUpdate,ne=xe.needsUpdate,se=xe.type;et(),ht.autoReset=w,xe.enabled=k,xe.autoUpdate=le,xe.needsUpdate=ne,xe.type=se}function lt(w){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function We(w){let k=w.target;k.removeEventListener("dispose",We),vt(k)}function vt(w){Zt(w),tt.remove(w)}function Zt(w){let k=tt.get(w).programs;if(k!==void 0){if(k.forEach(function(le){we.releaseProgram(le)}),w.isShaderMaterial)we.releaseShaderCache(w)}}this.renderBufferDirect=function(w,k,le,ne,se,Ne){if(k===null)k=me;let Xe=se.isMesh&&se.matrixWorld.determinantAffine()<0,Fe=Re(w,k,le,ne,se);Pe.setMaterial(ne,Xe);let ze=le.index,je=1;if(ne.wireframe===!0){if(ze=T.getWireframeAttribute(le),ze===void 0)return;je=2}let rt=le.drawRange,ut=le.attributes.position,Ke=rt.start*je,xt=(rt.start+rt.count)*je;if(Ne!==null)Ke=Math.max(Ke,Ne.start*je),xt=Math.min(xt,(Ne.start+Ne.count)*je);if(ze!==null)Ke=Math.max(Ke,0),xt=Math.min(xt,ze.count);else if(ut!==void 0&&ut!==null)Ke=Math.max(Ke,0),xt=Math.min(xt,ut.count);let $t=xt-Ke;if($t<0||$t===1/0)return;Le.setup(se,ne,Fe,le,ze);let Nt,It=be;if(ze!==null)Nt=I.get(ze),It=fe,It.setIndex(Nt);if(se.isMesh)if(ne.wireframe===!0)Pe.setLineWidth(ne.wireframeLinewidth*ye()),It.setMode(N.LINES);else It.setMode(N.TRIANGLES);else if(se.isLine){let hn=ne.linewidth;if(hn===void 0)hn=1;if(Pe.setLineWidth(hn*ye()),se.isLineSegments)It.setMode(N.LINES);else if(se.isLineLoop)It.setMode(N.LINE_LOOP);else It.setMode(N.LINE_STRIP)}else if(se.isPoints)It.setMode(N.POINTS);else if(se.isSprite)It.setMode(N.TRIANGLES);if(se.isBatchedMesh)if(!He.get("WEBGL_multi_draw")){let{_multiDrawStarts:hn,_multiDrawCounts:Je,_multiDrawCount:yn}=se,Mt=ze?I.get(ze).bytesPerElement:1,ds=tt.get(ne).currentProgram.getUniforms();for(let un=0;un<yn;un++)ds.setValue(N,"_gl_DrawID",un),It.render(hn[un]/Mt,Je[un])}else It.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else if(se.isInstancedMesh)It.renderInstances(Ke,$t,se.count);else if(le.isInstancedBufferGeometry){let hn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Je=Math.min(le.instanceCount,hn);It.renderInstances(Ke,$t,Je)}else It.render(Ke,$t)};function Fn(w,k,le,ne){if(L!==null&&w.isNodeMaterial)L.setObject(ne,w);if(K===!0)de.setState(w,le,!1);if(w.transparent===!0&&w.side===Wt&&w.forceSinglePass===!1)w.side=pn,w.needsUpdate=!0,Q(w,k,ne),w.side=Yi,w.needsUpdate=!0,Q(w,k,ne),w.side=Wt;else Q(w,k,ne)}this.compile=function(w,k,le=null){if(le===null)le=w;if(L!==null)L.renderStart(w,k,le);if(A=De.get(le),A.init(k),b.push(A),le.traverseVisible(function(se){if(se.isLight&&se.layers.test(k.layers)){if(A.pushLight(se),se.castShadow)A.pushShadow(se)}}),w!==le)w.traverseVisible(function(se){if(se.isLight&&se.layers.test(k.layers)){if(A.pushLight(se),se.castShadow)A.pushShadow(se)}});if(A.setupLights(),L!==null)L.updateLights(A.state.lightsArray);if(he=this.localClippingEnabled,K=de.init(this.clippingPlanes,he),K===!0)de.setGlobalState(this.clippingPlanes,k);if(L!==null)xe.render(A.state.shadowsArray,le,k);let ne=new Set;if(w.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ne=se.material;if(Ne)if(Array.isArray(Ne))for(let Xe=0;Xe<Ne.length;Xe++){let Fe=Ne[Xe];Fn(Fe,le,k,se),ne.add(Fe)}else Fn(Ne,le,k,se),ne.add(Ne)}),A=b.pop(),L!==null)L.renderEnd();return ne},this.compileAsync=function(w,k,le=null){let ne=this.compile(w,k,le);return new Promise((se)=>{function Ne(){if(ne.forEach(function(Xe){let ze=tt.get(Xe).currentProgram;if(ze===void 0||ze.isReady())ne.delete(Xe)}),ne.size===0){se(w);return}setTimeout(Ne,10)}if(He.get("KHR_parallel_shader_compile")!==null)Ne();else setTimeout(Ne,10)})};let zi=null;function qa(w){if(zi)zi(w)}function Or(){ni.stop()}function kr(){ni.start()}let ni=new np;if(ni.setAnimationLoop(qa),typeof self<"u")ni.setContext(self);this.setAnimationLoop=function(w){zi=w,$e.setAnimationLoop(w),w===null?ni.stop():ni.start()},$e.addEventListener("sessionstart",Or),$e.addEventListener("sessionend",kr),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(L!==null)L.renderStart(w,k);let le=$e.enabled===!0&&$e.isPresenting===!0,ne=v!==null&&(C===null||le)&&v.begin(P,C);if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(k.parent===null&&k.matrixWorldAutoUpdate===!0)k.updateMatrixWorld();if($e.enabled===!0&&$e.isPresenting===!0&&(v===null||v.isCompositing()===!1)){if($e.cameraAutoUpdate===!0)$e.updateCamera(k);k=$e.getCamera()}if(w.isScene===!0)w.onBeforeRender(P,w,k,C);if(A=De.get(w,b.length),A.init(k),A.state.textureUnits=st.getTextureUnits(),b.push(A),ie.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera)V.setFromArrayCamera(k);else F.setFromProjectionMatrix(ie,hh,k.reversedDepth);if(he=this.localClippingEnabled,K=de.init(this.clippingPlanes,he),_=Ie.get(w,E.length),_.init(),E.push(_),this.info.render.frame++,$e.enabled===!0&&$e.isPresenting===!0){let Xe=P.xr.getDepthSensingMesh();if(Xe!==null)Wn(Xe,k,-1/0,P.sortObjects)}if(Wn(w,k,0,P.sortObjects),_.finish(),L!==null)L.updateLights(A.state.lightsArray);if(P.sortObjects===!0)_.sort(Se,Ze);if(Me=$e.enabled===!1||$e.isPresenting===!1||$e.hasDepthSensing()===!1,Me)Ue.addToRenderList(_,w);if(this.info.autoReset===!0)this.info.reset();if(K===!0)de.beginShadows();let se=A.state.shadowsArray;if(xe.render(se,w,k),K===!0)de.endShadows();if((ne&&v.hasRenderPass())===!1){let Xe=_.opaque,Fe=_.transmissive;if(A.setupLights(),k.isArrayCamera){let ze=k.cameras;if(Fe.length>0)for(let je=0,rt=ze.length;je<rt;je++){let ut=ze[je];Xa(Xe,Fe,w,ut)}if(Me)Ue.render(w);for(let je=0,rt=ze.length;je<rt;je++){let ut=ze[je];us(_,w,ut,ut.viewport)}}else{if(Fe.length>0)Xa(Xe,Fe,w,k);if(Me)Ue.render(w);us(_,w,k)}}if(C!==null&&R===0)st.updateMultisampleRenderTarget(C),st.updateRenderTargetMipmap(C);if(ne)v.end(P);if(w.isScene===!0)w.onAfterRender(P,w,k);if(Le.resetDefaultState(),ee=-1,z=null,b.pop(),b.length>0){if(A=b[b.length-1],st.setTextureUnits(A.state.textureUnits),K===!0)de.setGlobalState(P.clippingPlanes,A.state.camera)}else A=null;if(E.pop(),E.length>0)_=E[E.length-1];else _=null;if(L!==null)L.renderEnd()};function Wn(w,k,le,ne){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)le=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(k)}else if(w.isLight){if(A.pushLight(w),w.castShadow)A.pushShadow(w)}else if(w.isSprite){let Xe=k.isArrayCamera?V:F;if(!w.frustumCulled||w.intersectsFrustum(Xe)){if(ne)ue.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ie);let Fe=re.update(w),ze=w.material;if(ze.visible)_.push(w,Fe,ze,le,ue.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let Xe=k.isArrayCamera?V:F;if(!w.frustumCulled||w.intersectsFrustum(Xe)){let Fe=re.update(w),ze=w.material;if(ne){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();ue.copy(w.boundingSphere.center)}else{if(Fe.boundingSphere===null)Fe.computeBoundingSphere();ue.copy(Fe.boundingSphere.center)}ue.applyMatrix4(w.matrixWorld).applyMatrix4(ie)}if(Array.isArray(ze)){let je=Fe.groups;for(let rt=0,ut=je.length;rt<ut;rt++){let Ke=je[rt],xt=ze[Ke.materialIndex];if(xt&&xt.visible)_.push(w,Fe,xt,le,ue.z,Ke,k)}}else if(ze.visible)_.push(w,Fe,ze,le,ue.z,null,k)}}}let Ne=w.children;for(let Xe=0,Fe=Ne.length;Xe<Fe;Xe++)Wn(Ne[Xe],k,le,ne)}function us(w,k,le,ne){let{opaque:se,transmissive:Ne,transparent:Xe}=w;if(A.setupLightsView(le),K===!0)de.setGlobalState(P.clippingPlanes,le);if(ne)Pe.viewport(X.copy(ne));if(se.length>0)yi(se,k,le);if(Ne.length>0)yi(Ne,k,le);if(Xe.length>0)yi(Xe,k,le);Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Xa(w,k,le,ne){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[ne.id]===void 0){let Ke=He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[ne.id]=new On(1,1,{generateMipmaps:!0,type:Ke?oi:Zn,minFilter:Jn,samples:Math.max(4,mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let Ne=A.state.transmissionRenderTarget[ne.id],Xe=ne.viewport||X;Ne.setSize(Xe.z*P.transmissionResolutionScale,Xe.w*P.transmissionResolutionScale);let Fe=P.getRenderTarget(),ze=P.getActiveCubeFace(),je=P.getActiveMipmapLevel();if(P.setRenderTarget(Ne),P.getClearColor(j),ce=P.getClearAlpha(),ce<1)P.setClearColor(16777215,.5);if(P.clear(),Me)Ue.render(le);let rt=P.toneMapping;P.toneMapping=ai;let ut=ne.viewport;if(ne.viewport!==void 0)ne.viewport=void 0;if(A.setupLightsView(ne),K===!0)de.setGlobalState(P.clippingPlanes,ne);if(yi(w,le,ne),st.updateMultisampleRenderTarget(Ne),st.updateRenderTargetMipmap(Ne),He.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let xt=0,$t=k.length;xt<$t;xt++){let Nt=k[xt],{object:It,geometry:hn,material:Je,group:yn}=Nt;if(Je.side===Wt&&It.layers.test(ne.layers)){let Mt=Je.side;Je.side=pn,Je.needsUpdate=!0,Bs(It,le,ne,hn,Je,yn),Je.side=Mt,Je.needsUpdate=!0,Ke=!0}}if(Ke===!0)st.updateMultisampleRenderTarget(Ne),st.updateRenderTargetMipmap(Ne)}if(P.setRenderTarget(Fe,ze,je),P.setClearColor(j,ce),ut!==void 0)ne.viewport=ut;P.toneMapping=rt}function yi(w,k,le){let ne=k.isScene===!0?k.overrideMaterial:null;for(let se=0,Ne=w.length;se<Ne;se++){let Xe=w[se],{object:Fe,geometry:ze,group:je}=Xe,rt=Xe.material;if(rt.allowOverride===!0&&ne!==null)rt=ne;if(Fe.layers.test(le.layers))Bs(Fe,k,le,ze,rt,je)}}function Bs(w,k,le,ne,se,Ne){if(L!==null&&se.isNodeMaterial)L.setObject(w,se);if(w.onBeforeRender(P,k,le,ne,se,Ne),w.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),se.onBeforeRender(P,k,le,ne,w,Ne),se.transparent===!0&&se.side===Wt&&se.forceSinglePass===!1)se.side=pn,se.needsUpdate=!0,P.renderBufferDirect(le,k,ne,se,w,Ne),se.side=Yi,se.needsUpdate=!0,P.renderBufferDirect(le,k,ne,se,w,Ne),se.side=Wt;else P.renderBufferDirect(le,k,ne,se,w,Ne);w.onAfterRender(P,k,le,ne,se,Ne)}function Ka(w){let k=0;for(let le of w)if(le.texture!==null)k++;return k}function Q(w,k,le){if(k.isScene!==!0)k=me;let ne=tt.get(w),se=A.state.lights,Ne=A.state.shadowsArray,Xe=se.state.version,Fe=we.getParameters(w,se.state,Ne,k,le,A.state.lightProbeGridArray),ze=we.getProgramCacheKey(Fe),je=ne.programs;ne.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,ne.fog=k.fog;let rt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;if(ne.envMap=Kt.get(w.envMap||ne.environment,rt),ne.envMapRotation=ne.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,je===void 0)w.addEventListener("dispose",We),je=new Map,ne.programs=je,ne.programVariants=new Map;let ut=je.get(ze);if(ut!==void 0){if(ne.currentProgram===ut&&ne.lightsStateVersion===Xe)return ge(w,Fe),ut}else{if(Fe.uniforms=we.getUniforms(w),L!==null&&w.isNodeMaterial)L.build(w,le,Fe);w.onBeforeCompile(Fe,P),ut=we.acquireProgram(Fe,ze),je.set(ze,ut),ne.uniforms=Fe.uniforms}let Ke=ne.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)Ke.clippingPlanes=de.uniform;if(ge(w,Fe),ne.needsLights=it(w),ne.lightsStateVersion=Xe,ne.needsLights)Ke.ambientLightColor.value=se.state.ambient,Ke.lightProbe.value=se.state.probe,Ke.sunLights.value=se.state.sun,Ke.sunLightShadows.value=se.state.sunShadow,Ke.directionalLights.value=se.state.directional,Ke.directionalLightShadows.value=se.state.directionalShadow,Ke.spotLights.value=se.state.spot,Ke.spotLightShadows.value=se.state.spotShadow,Ke.rectAreaLights.value=se.state.rectArea,Ke.ltc_1.value=se.state.rectAreaLTC1,Ke.ltc_2.value=se.state.rectAreaLTC2,Ke.pointLights.value=se.state.point,Ke.pointLightShadows.value=se.state.pointShadow,Ke.hemisphereLights.value=se.state.hemi,Ke.sunShadowMatrix.value=se.state.sunShadowMatrix,Ke.sunShadowCascade.value=se.state.sunShadowCascade,Ke.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Ke.spotLightMatrix.value=se.state.spotLightMatrix,Ke.spotLightMap.value=se.state.spotLightMap,Ke.pointShadowMatrix.value=se.state.pointShadowMatrix;return ne.numLightProbeGrids=Ka(A.state.lightProbeGridArray),ne.currentProgram=ut,ne.uniformsList=null,ut}function J(w,k,le,ne,se){let Ne=tt.get(w),Xe=Ne.currentProgram.id+","+ne+","+se,Fe=Ne.programVariants.get(Xe);if(Fe===void 0)Fe=Q(w,k,le),Ne.programVariants.set(Xe,Fe);else Ne.currentProgram=Fe,Ne.uniformsList=null,Ne.outputColorSpace=ne,Ne.toneMapping=se;return Fe}function ae(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=Ia.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function ge(w,k){let le=tt.get(w);le.outputColorSpace=k.outputColorSpace,le.batching=k.batching,le.batchingColor=k.batchingColor,le.instancing=k.instancing,le.instancingColor=k.instancingColor,le.instancingMorph=k.instancingMorph,le.skinning=k.skinning,le.morphTargets=k.morphTargets,le.morphNormals=k.morphNormals,le.morphColors=k.morphColors,le.morphTargetsCount=k.morphTargetsCount,le.numClippingPlanes=k.numClippingPlanes,le.numIntersection=k.numClipIntersection,le.vertexAlphas=k.vertexAlphas,le.vertexTangents=k.vertexTangents,le.toneMapping=k.toneMapping}function Re(w,k,le,ne,se){if(k.isScene!==!0)k=me;st.resetTextureUnits();let Ne=k.fog,Xe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?k.environment:null,Fe=C===null?P.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:gt.workingColorSpace,ze=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,je=Kt.get(ne.envMap||Xe,ze),rt=ne.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,ut=!!le.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ke=!!le.morphAttributes.position,xt=!!le.morphAttributes.normal,$t=!!le.morphAttributes.color,Nt=ai;if(ne.toneMapped){if(C===null||C.isXRRenderTarget===!0)Nt=P.toneMapping}let It=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,hn=It!==void 0?It.length:0,Je=tt.get(ne),yn=A.state.lights;if(K===!0){if(he===!0||w!==z){let Bt=w===z&&ne.id===ee;de.setState(ne,w,Bt)}}let Mt=!1,ds=!1;if(ne.version===Je.__version){if(Je.needsLights&&Je.lightsStateVersion!==yn.state.version)Mt=!0;else if(se.isBatchedMesh&&Je.batching===!1)Mt=!0;else if(!se.isBatchedMesh&&Je.batching===!0)Mt=!0;else if(se.isBatchedMesh&&Je.batchingColor===!0&&se._colorsTexture===null)Mt=!0;else if(se.isBatchedMesh&&Je.batchingColor===!1&&se._colorsTexture!==null)Mt=!0;else if(se.isInstancedMesh&&Je.instancing===!1)Mt=!0;else if(!se.isInstancedMesh&&Je.instancing===!0)Mt=!0;else if(se.isSkinnedMesh&&Je.skinning===!1)Mt=!0;else if(!se.isSkinnedMesh&&Je.skinning===!0)Mt=!0;else if(se.isInstancedMesh&&Je.instancingColor===!0&&se.instanceColor===null)Mt=!0;else if(se.isInstancedMesh&&Je.instancingColor===!1&&se.instanceColor!==null)Mt=!0;else if(se.isInstancedMesh&&Je.instancingMorph===!0&&se.morphTexture===null)Mt=!0;else if(se.isInstancedMesh&&Je.instancingMorph===!1&&se.morphTexture!==null)Mt=!0;else if(Je.envMap!==je)Mt=!0;else if(ne.fog===!0&&Je.fog!==Ne)Mt=!0;else if(Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==de.numPlanes||Je.numIntersection!==de.numIntersection))Mt=!0;else if(Je.vertexAlphas!==rt)Mt=!0;else if(Je.vertexTangents!==ut)Mt=!0;else if(Je.morphTargets!==Ke)Mt=!0;else if(Je.morphNormals!==xt)Mt=!0;else if(Je.morphColors!==$t)Mt=!0;else if(Je.morphTargetsCount!==hn)Mt=!0;else if(Je.numLightProbeGrids!==Ka(A.state.lightProbeGridArray))Mt=!0;else if(Je.outputColorSpace!==Fe||Je.toneMapping!==Nt)ds=!0}else Mt=!0,Je.__version=ne.version;let un=Je.currentProgram;if(Mt===!0||ds===!0){if(un=ds===!0?J(ne,k,se,Fe,Nt):Q(ne,k,se),L&&ne.isNodeMaterial)L.onUpdateProgram(ne,un,Je)}let ja=!1,Gi=!1,fs=!1,yt=un.getUniforms(),ln=Je.uniforms;if(Pe.useProgram(un.program))ja=!0,Gi=!0,fs=!0;if(ne.id!==ee)ee=ne.id,Gi=!0;if(ja||z!==w){if(Pe.buffers.depth.getReversed()&&w.reversedDepth!==!0)w._reversedDepth=!0,w.updateProjectionMatrix();yt.setValue(N,"projectionMatrix",w.projectionMatrix),yt.setValue(N,"viewMatrix",w.matrixWorldInverse);let an=yt.map.cameraPosition;if(an!==void 0)an.setValue(N,te.setFromMatrixPosition(w.matrixWorld));if(mt.logarithmicDepthBuffer)yt.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)yt.setValue(N,"isOrthographic",w.isOrthographicCamera===!0);if(z!==w)z=w,Gi=!0,fs=!0}if(Je.needsLights){if(yn.state.sunShadowMap.length>0)yt.setValue(N,"sunShadowMap",yn.state.sunShadowMap,st);if(yn.state.directionalShadowMap.length>0)yt.setValue(N,"directionalShadowMap",yn.state.directionalShadowMap,st);if(yn.state.spotShadowMap.length>0)yt.setValue(N,"spotShadowMap",yn.state.spotShadowMap,st);if(yn.state.pointShadowMap.length>0)yt.setValue(N,"pointShadowMap",yn.state.pointShadowMap,st)}if(se.isSkinnedMesh){yt.setOptional(N,se,"bindMatrix"),yt.setOptional(N,se,"bindMatrixInverse");let Bt=se.skeleton;if(Bt){if(Bt.boneTexture===null)Bt.computeBoneTexture();yt.setValue(N,"boneTexture",Bt.boneTexture,st)}}if(se.isBatchedMesh){if(yt.setOptional(N,se,"batchingTexture"),yt.setValue(N,"batchingTexture",se._matricesTexture,st),yt.setOptional(N,se,"batchingIdTexture"),yt.setValue(N,"batchingIdTexture",se._indirectTexture,st),yt.setOptional(N,se,"batchingColorTexture"),se._colorsTexture!==null)yt.setValue(N,"batchingColorTexture",se._colorsTexture,st)}let Vn=le.morphAttributes;if(Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)q.update(se,le,un);if(Gi||Je.receiveShadow!==se.receiveShadow)Je.receiveShadow=se.receiveShadow,yt.setValue(N,"receiveShadow",se.receiveShadow);if((ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&k.environment!==null)ln.envMapIntensity.value=k.environmentIntensity;if(ln.dfgLUT!==void 0)ln.dfgLUT.value=Vv();if(Gi){if(yt.setValue(N,"toneMappingExposure",P.toneMappingExposure),Je.needsLights)ke(ln,fs);if(Ne&&ne.fog===!0)_e.refreshFogUniforms(ln,Ne);if(_e.refreshMaterialUniforms(ln,ne,Ce,Te,A.state.transmissionRenderTarget[w.id]),Je.needsLights&&Je.numLightProbeGrids>0){let Bt=S,an=0;for(let Si of A.state.lightProbeGridArray){if(Si.texture===null)continue;Bt.textures[an]=Si.texture,Bt.min[an]=Si.boundingBox.min,Bt.max[an]=Si.boundingBox.max,Bt.resolution[an]=Si.resolution,an++}for(let Si in Bt)Bt[Si].length=an;ln.probesSH.value=Bt.textures,ln.probesMin.value=Bt.min,ln.probesMax.value=Bt.max,ln.probesResolution.value=Bt.resolution}Ia.upload(N,ae(Je),ln,st)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0)Ia.upload(N,ae(Je),ln,st),ne.uniformsNeedUpdate=!1;if(ne.isSpriteMaterial)yt.setValue(N,"center",se.center);if(yt.setValue(N,"modelViewMatrix",se.modelViewMatrix),yt.setValue(N,"normalMatrix",se.normalMatrix),yt.setValue(N,"modelMatrix",se.matrixWorld),ne.uniformsGroups!==void 0){let Bt=ne.uniformsGroups;for(let an=0,Si=Bt.length;an<Si;an++){let Tu=Bt[an];Oe.update(Tu,un),Oe.bind(Tu,un)}}return un}function ke(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function it(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,k,le){let ne=tt.get(w);if(ne.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1)ne.__useRenderToTexture=!1;tt.get(w.texture).__webglTexture=k,tt.get(w.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:le,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let le=tt.get(w);le.__webglFramebuffer=k,le.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,le=0){C=w,D=k,R=le;let ne=null,se=!1,Ne=!1;if(w){let Fe=tt.get(w);if(Fe.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(N.FRAMEBUFFER,Fe.__webglFramebuffer),X.copy(w.viewport),Y.copy(w.scissor),oe=w.scissorTest,Pe.viewport(X),Pe.scissor(Y),Pe.setScissorTest(oe),ee=-1;return}else if(Fe.__webglFramebuffer===void 0)st.setupRenderTarget(w);else if(Fe.__hasExternalTextures)st.rebindTextures(w,tt.get(w.texture).__webglTexture,tt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let rt=w.depthTexture;if(Fe.__boundDepthTexture!==rt){if(rt!==null&&tt.has(rt)&&(w.width!==rt.image.width||w.height!==rt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(w)}}let ze=w.texture;if(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)Ne=!0;let je=tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray(je[k]))ne=je[k][le];else ne=je[k];se=!0}else if(w.samples>0&&st.useMultisampledRTT(w)===!1)ne=tt.get(w).__webglMultisampledFramebuffer;else if(Array.isArray(je))ne=je[le];else ne=je;X.copy(w.viewport),Y.copy(w.scissor),oe=w.scissorTest}else X.copy(W).multiplyScalar(Ce).floor(),Y.copy(G).multiplyScalar(Ce).floor(),oe=Z;if(le!==0)ne=O;if(Pe.bindFramebuffer(N.FRAMEBUFFER,ne))Pe.drawBuffers(w,ne);if(Pe.viewport(X),Pe.scissor(Y),Pe.setScissorTest(oe),se){let Fe=tt.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,Fe.__webglTexture,le)}else if(Ne){let Fe=k;for(let ze=0;ze<w.textures.length;ze++){let je=tt.get(w.textures[ze]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ze,je.__webglTexture,le,Fe)}}else if(w!==null&&le!==0){let Fe=tt.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Fe.__webglTexture,le)}ee=-1};function _t(w){let k=tt.get(w);if(k.__readFormat!==w.format||k.__readType!==w.type)k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=mt.textureFormatReadable(w.format),k.__typeReadable=mt.textureTypeReadable(w.type);return k}if(this.readRenderTargetPixels=function(w,k,le,ne,se,Ne,Xe,Fe=0){if(!(w&&w.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Xe!==void 0){if(ze=ze[Xe],Array.isArray(ze))ze=ze[0]}if(ze){Pe.bindFramebuffer(N.FRAMEBUFFER,ze);try{let je=w.textures[Fe],{format:rt,type:ut}=je;if(w.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+Fe);let Ke=_t(je);if(Ke.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(k>=0&&k<=w.width-ne&&(le>=0&&le<=w.height-se))N.readPixels(k,le,ne,se,Ae.convert(rt),Ae.convert(ut),Ne)}finally{let je=C!==null?tt.get(C).__webglFramebuffer:null;Pe.bindFramebuffer(N.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(w,k,le,ne,se,Ne,Xe,Fe=0){if(!(w&&w.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Xe!==void 0){if(ze=ze[Xe],Array.isArray(ze))ze=ze[0]}if(ze)if(k>=0&&k<=w.width-ne&&(le>=0&&le<=w.height-se)){Pe.bindFramebuffer(N.FRAMEBUFFER,ze);let je=w.textures[Fe],{format:rt,type:ut}=je;if(w.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+Fe);let Ke=_t(je);if(Ke.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,xt),N.bufferData(N.PIXEL_PACK_BUFFER,Ne.byteLength,N.STREAM_READ),N.readPixels(k,le,ne,se,Ae.convert(rt),Ae.convert(ut),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let $t=C!==null?tt.get(C).__webglFramebuffer:null;Pe.bindFramebuffer(N.FRAMEBUFFER,$t);let Nt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await bf(N,Nt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,xt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ne),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(xt),N.deleteSync(Nt),Ne}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,le=0){let ne=Math.pow(2,-le),se=Math.floor(w.image.width*ne),Ne=Math.floor(w.image.height*ne),Xe=k!==null?k.x:0,Fe=k!==null?k.y:0;st.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,le,0,0,Xe,Fe,se,Ne),Pe.unbindTexture()},this.copyTextureToTexture=function(w,k,le=null,ne=null,se=0,Ne=0){let Xe,Fe,ze,je,rt,ut,Ke,xt,$t,Nt=w.isCompressedTexture?w.mipmaps[Ne]:w.image;if(le!==null)Xe=le.max.x-le.min.x,Fe=le.max.y-le.min.y,ze=le.isBox3?le.max.z-le.min.z:1,je=le.min.x,rt=le.min.y,ut=le.isBox3?le.min.z:0;else{let yt=Math.pow(2,-se);if(Xe=Math.floor(Nt.width*yt),Fe=Math.floor(Nt.height*yt),w.isDataArrayTexture)ze=Nt.depth;else if(w.isData3DTexture)ze=Math.floor(Nt.depth*yt);else ze=1;je=0,rt=0,ut=0}if(ne!==null)Ke=ne.x,xt=ne.y,$t=ne.z;else Ke=0,xt=0,$t=0;let It=Ae.convert(k.format),hn=Ae.convert(k.type),Je;if(k.isData3DTexture)st.setTexture3D(k,0),Je=N.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)st.setTexture2DArray(k,0),Je=N.TEXTURE_2D_ARRAY;else st.setTexture2D(k,0),Je=N.TEXTURE_2D;Pe.activeTexture(N.TEXTURE0),Pe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),Pe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Pe.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);let yn=Pe.getParameter(N.UNPACK_ROW_LENGTH),Mt=Pe.getParameter(N.UNPACK_IMAGE_HEIGHT),ds=Pe.getParameter(N.UNPACK_SKIP_PIXELS),un=Pe.getParameter(N.UNPACK_SKIP_ROWS),ja=Pe.getParameter(N.UNPACK_SKIP_IMAGES);Pe.pixelStorei(N.UNPACK_ROW_LENGTH,Nt.width),Pe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Nt.height),Pe.pixelStorei(N.UNPACK_SKIP_PIXELS,je),Pe.pixelStorei(N.UNPACK_SKIP_ROWS,rt),Pe.pixelStorei(N.UNPACK_SKIP_IMAGES,ut);let Gi=w.isDataArrayTexture||w.isData3DTexture,fs=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let yt=tt.get(w),ln=tt.get(k),Vn=tt.get(yt.__renderTarget),Bt=tt.get(ln.__renderTarget);Pe.bindFramebuffer(N.READ_FRAMEBUFFER,Vn.__webglFramebuffer),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let an=0;an<ze;an++){if(Gi)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,tt.get(w).__webglTexture,se,ut+an),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,tt.get(k).__webglTexture,Ne,$t+an);N.blitFramebuffer(je,rt,je+Xe,rt+Fe,Ke,xt,Ke+Xe,xt+Fe,N.DEPTH_BUFFER_BIT,N.NEAREST)}Pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(se!==0||w.isRenderTargetTexture||tt.has(w)){let yt=tt.get(w),ln=tt.get(k);Pe.bindFramebuffer(N.READ_FRAMEBUFFER,U),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,M);for(let Vn=0;Vn<ze;Vn++){if(Gi)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yt.__webglTexture,se,ut+Vn);else N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yt.__webglTexture,se);if(fs)N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ln.__webglTexture,Ne,$t+Vn);else N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ln.__webglTexture,Ne);if(se!==0)N.blitFramebuffer(je,rt,je+Xe,rt+Fe,Ke,xt,Ke+Xe,xt+Fe,N.COLOR_BUFFER_BIT,N.NEAREST);else if(fs)N.copyTexSubImage3D(Je,Ne,Ke,xt,$t+Vn,je,rt,Xe,Fe);else N.copyTexSubImage2D(Je,Ne,Ke,xt,je,rt,Xe,Fe)}Pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(fs)if(w.isDataTexture||w.isData3DTexture)N.texSubImage3D(Je,Ne,Ke,xt,$t,Xe,Fe,ze,It,hn,Nt.data);else if(k.isCompressedArrayTexture)N.compressedTexSubImage3D(Je,Ne,Ke,xt,$t,Xe,Fe,ze,It,Nt.data);else N.texSubImage3D(Je,Ne,Ke,xt,$t,Xe,Fe,ze,It,hn,Nt);else if(w.isDataTexture)N.texSubImage2D(N.TEXTURE_2D,Ne,Ke,xt,Xe,Fe,It,hn,Nt.data);else if(w.isCompressedTexture)N.compressedTexSubImage2D(N.TEXTURE_2D,Ne,Ke,xt,Nt.width,Nt.height,It,Nt.data);else N.texSubImage2D(N.TEXTURE_2D,Ne,Ke,xt,Xe,Fe,It,hn,Nt);if(Pe.pixelStorei(N.UNPACK_ROW_LENGTH,yn),Pe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Mt),Pe.pixelStorei(N.UNPACK_SKIP_PIXELS,ds),Pe.pixelStorei(N.UNPACK_SKIP_ROWS,un),Pe.pixelStorei(N.UNPACK_SKIP_IMAGES,ja),Ne===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0)N.generateMipmap(Je);Pe.unbindTexture()},this.initRenderTarget=function(w){if(tt.get(w).__webglFramebuffer===void 0)st.setupRenderTarget(w)},this.initTexture=function(w){if(w.isCubeTexture)st.setTextureCube(w,0);else if(w.isData3DTexture)st.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)st.setTexture2DArray(w,0);else st.setTexture2D(w,0);Pe.unbindTexture()},this.resetState=function(){D=0,R=0,C=null,Pe.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hh}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}var qv={plan:[0,0,1024,768],letter:[1024,0,1024,704],mark0:[1024,704,256,256],mark1:[1280,704,256,256],mark2:[1536,704,256,256],mark3:[1792,704,256,256],post0:[0,768,256,176],back:[0,944,256,176],kraft0:[256,944,256,256],kraft1:[512,944,256,256],kyiv:[768,960,512,128],stockholm:[1280,960,768,128],hull:[768,1088,768,128],fork:[0,1216,512,400],digger:[512,1216,576,400],scrub:[1088,1216,400,400],tag0:[1488,1216,128,224],tag1:[1616,1216,128,224],tag2:[1744,1216,128,224],floor:[0,1616,1024,432],wall:[1024,1616,1024,432],craft0:[1488,1440,256,140],craft1:[1744,1440,256,140],plain:[0,1120,250,90]};function Is(e,t=1.5){let[n,i,s,r]=qv[e];return[(n+t)/2048,(i+t)/2048,(n+s-t)/2048,(i+r-t)/2048]}var{sin:qe,cos:rn,PI:en,abs:xn,min:jh,max:yc,sqrt:Xv,floor:Rr}=Math,Tn=2*en,Yh=(e,t=0,n=1)=>yc(t,jh(n,e)),Jt=(e,t,n)=>{let i=Yh((n-e)/(t-e));return i*i*(3-2*i)},pe=(e,t,n)=>new H(e,t,n),Mp=`
 uniform sampler2D atlas;
 varying vec2 tc;varying vec3 dye,norm,point,sunward;varying vec2 skin;
 void main(){
  vec4 print=texture2D(atlas,tc);
  float cut=smoothstep(.5-.5*fwidth(print.a)-.001,.5+.5*fwidth(print.a)+.001,print.a);
  if(cut<.02)discard;
  vec3 n=normalize(norm);
  if(skin.y>.5)n=normalize(cross(dFdx(point),dFdy(point)));
  vec3 eye=normalize(-point);if(dot(n,eye)<0.)n=-n;
  vec3 key=normalize(vec3(-.69,.99,.78));
  float lit=smoothstep(-.44,1.,dot(n,key)),side=max(0.,dot(n,normalize(vec3(.48,.69,-.8))));
  float edge=pow(1.-clamp(dot(n,eye),0.,1.),3.);
  vec3 sky=mix(vec3(.227,.168,.247),vec3(.31,.44,.74),n.y*.5+.5);
  vec3 light=sky+vec3(1.47,1.12,.80)*lit+vec3(1.48,1.,.51)*side;
  // Sun on the far face glows through the sheet.
  light+=vec3(1.28,.71,.29)*skin.x*pow(max(0.,-dot(n,normalize(sunward))),1.4);
  vec3 color=dye*print.rgb,c=color*light;
  float gloss=pow(max(0.,dot(reflect(-eye,n),key)),18.);
  c+=vec3(1.,.91,.73)*(gloss*.075+edge*(.05+.33*side));
  float fog=1.-exp(-pow(max(0.,length(point)-38.)*.008,1.76));
  c=mix(c,vec3(.81,.496,.378),fog);
  gl_FragColor=vec4(c,cut);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`,wp=`
 attribute vec2 finish;
 varying vec2 tc;varying vec3 dye,norm,point,sunward;varying vec2 skin;`;function Kv(e){return new Dt({side:Wt,vertexColors:!0,alphaToCoverage:!0,uniforms:{atlas:{value:e}},fragmentShader:Mp,vertexShader:wp+`
 #ifdef USE_INSTANCING
  attribute vec2 shift;
 #endif
 void main(){
  mat4 m=modelViewMatrix;tc=uv;dye=color.rgb;skin=finish;
  #ifdef USE_INSTANCING
   m=m*instanceMatrix;tc+=shift;
  #endif
  #ifdef USE_INSTANCING_COLOR
   dye*=instanceColor;
  #endif
  norm=mat3(m)*normal;point=(m*vec4(position,1.)).xyz;
  sunward=mat3(viewMatrix)*vec3(-.052,.065,-1.);
  gl_Position=projectionMatrix*vec4(point,1.);
 }`})}function Yt(){let e=[],t=[],n=[],i=[],s=[],r=[],a=new Ye,o=pe(0,0,0),c=pe(0,0,0),l=pe(0,0,0);function u(h,f,g,y,m,p,x,S){return a.set(m),e.push(h.x,h.y,h.z),t.push(f.x,f.y,f.z),n.push(g,y),i.push(a.r*p,a.g*p,a.b*p),s.push(x,S),e.length/3-1}let d={net(h,f,g,{print:y="plain",colour:m=16777215,shade:p=()=>1,glow:x=0,wrap:S=[1,1]}={}){let[_,A,E,b]=Is(y),v=e.length/3,B=(L)=>{let O=L%2;return O>1?2-O:O};for(let L=0;L<=f;L++)for(let O=0;O<=h;O++){let U=O/h,M=L/f,D=g(U,M),R=Yh(U,.0015,.9985),C=Yh(M,.012,.988);o.copy(g(R+.0015,C)).sub(c.copy(g(R-.0015,C))),l.copy(g(R,C+.0015)).sub(c.copy(g(R,C-.0015)));let ee=o.cross(l).normalize().clone();if(u(D,ee,_+(E-_)*B(U*S[0]),A+(b-A)*B(M*S[1]),typeof m==="function"?m(U,M):m,p(U,M),x,0),L&&O){let z=v+L*(h+1)+O;r.push(z-h-2,z,z-h-1,z-h-2,z-1,z)}}return d},sheet(h,{print:f="plain",colour:g=16777215,k:y=1,glow:m=0,flat:p=0}={}){let[x,S,_,A]=Is(f),E=c.copy(h[3]).sub(h[0]).cross(o.copy(h[1]).sub(h[0])).normalize().clone(),b=[[x,S],[_,S],[_,A],[x,A]].map(([v,P],B)=>u(h[B],E,v,P,g,Array.isArray(y)?y[B]:y,m,p));return r.push(b[0],b[2],b[1],b[0],b[3],b[2]),d},fold(h,f,g=1,y=.6,m="plain"){let[p,x,S,_]=Is(m),A=pe(0,1,0),E=h.map((b,v)=>u(b,A,v===1?S:p,v===2?_:x,f,g,y,1));for(let b=2;b<E.length;b++)r.push(E[0],E[b-1],E[b]);return d},slab(h,f,g,{front:y="plain",back:m=y,side:p="plain",colour:x=16777215,edge:S=16777215,at:_=pe(0,0,0),r:A=jh(h,f,g)*.09,turn:E=null,glow:b=0}={}){let v=(D,R,C)=>{let ee=pe(D,R,C);if(E)ee.applyEuler(E);return ee.add(_)},P=h/2,B=f/2,L=g/2,O=P-A,U=B-A,M=L-A;d.sheet([v(-O,U,L),v(O,U,L),v(O,-U,L),v(-O,-U,L)],{print:y,colour:x,k:[1.06,1.06,.86,.86],glow:b}),d.sheet([v(O,U,-L),v(-O,U,-L),v(-O,-U,-L),v(O,-U,-L)],{print:m,colour:x,k:[1,1,.8,.8],glow:b}),d.sheet([v(-O,B,-M),v(O,B,-M),v(O,B,M),v(-O,B,M)],{print:p,colour:x,k:1.08}),d.sheet([v(-O,-B,M),v(O,-B,M),v(O,-B,-M),v(-O,-B,-M)],{print:p,colour:x,k:.56}),d.sheet([v(P,U,M),v(P,U,-M),v(P,-U,-M),v(P,-U,M)],{print:p,colour:x,k:[1,1,.74,.74]}),d.sheet([v(-P,U,-M),v(-P,U,M),v(-P,-U,M),v(-P,-U,-M)],{print:p,colour:x,k:[.9,.9,.66,.66]});for(let D of[-1,1])d.sheet([v(-O,D*U,D*L),v(-O,D*B,D*M),v(O,D*B,D*M),v(O,D*U,D*L)],{colour:S,k:1.1}),d.sheet([v(-O,-D*U,D*L),v(-O,-D*B,D*M),v(O,-D*B,D*M),v(O,-D*U,D*L)],{colour:S,k:.8}),d.sheet([v(D*O,U,L),v(D*P,U,M),v(D*P,-U,M),v(D*O,-U,L)],{colour:S,k:1}),d.sheet([v(D*O,U,-L),v(D*P,U,-M),v(D*P,-U,-M),v(D*O,-U,-L)],{colour:S,k:.8});return d},rope(h,f,g,y=6,m=1){let p=h.length>2?new Rs(h):null,x=p?h.length*m:1,S=(_)=>p?p.getPoint(_):h[0].clone().lerp(h[1],_);for(let _=0;_<x;_++){let A=S(_/x),E=S((_+1)/x),b=E.clone().sub(A).normalize(),v=pe(0,1,0).cross(b);if(v.lengthSq()<.02)v.set(1,0,0);v.normalize();let P=b.clone().cross(v);d.net(y,1,(B,L)=>A.clone().lerp(E,L).addScaledVector(v,f*rn(B*Tn)).addScaledVector(P,f*qe(B*Tn)),{colour:g})}return d},turn(h,{colour:f=16777215,n:g=28,at:y=pe(0,0,0),shade:m=()=>1,glow:p=0,print:x="plain",wrap:S=[4,1],bulge:_=0,gores:A=0,spin:E=null}={}){let b=h.length-1;return d.net(g,b*(h.fine||1),(v,P)=>{let B=P*b,L=jh(b-1,Rr(B)),O=B-L,U=v*Tn,[M,D]=h[L],[R,C]=h[L+1],ee=(M+(R-M)*O)*(1+_*xn(qe(A*U/2))),z=pe(ee*qe(U),D+(C-D)*O,ee*rn(U));if(E)z.applyEuler(E);return z.add(y)},{colour:f,shade:m,glow:p,print:x,wrap:S})},build(){let h=new wt;for(let[f,g,y]of[["position",e,3],["normal",t,3],["uv",n,2],["color",i,3],["finish",s,2]])h.setAttribute(f,new ft(g,y));return h.setIndex(r),h}};return d}var Vh=[15230527,1809542,3105720,9064360],Er=16772298,_c=2373455,Ui=14172202,jv=2054052,vp=16760110,Yv=1550234,Na=12153146,qh=13211490,vc=2753,yp=41327,Xh=23,Kh=42,Da=22,Vt={plan:pe(-4.9,19.1,-58.6),fan:pe(4.4,12.7,-66.2),judge:pe(9.3,14.6,-66.6),samson:pe(-9.8,24.3,-186),omnivalor:pe(8,24.6,-208),clearmove:pe(23,29,-212),ontheway:pe(38,32,-215),toolsense:pe(53,28.4,-217)},Tp=[[1,Vt.plan,5.5,4.2,0],[2,Vt.fan,6.1,4.3,.35],[3,Vt.judge,5.2,5.4,-.8],[8,Vt.omnivalor,7.9,7.9,.05],[9,Vt.clearmove,9.4,7.4,0],[10,Vt.ontheway,8.5,6.2,-1.05],[11,Vt.toolsense,6.9,4.7,.45]],Nn={x:66,z:-196,length:206,across:14,rows:Math.ceil(vc/14)};function Sp(e,t=pe(0,0,0)){let n=yc(0,e),i=Jt(4,58,n);return t.set(Nn.x+3.4-i*(8.2-12.6*qe(n*.0405-.48)),21.4+n*.021+1.15*qe(n*.071+.8)*i,Nn.z-e)}function Ap(e,t){let n=new Ot;e.add(n);let i=Kv(t),s=[],r=(Q,J=n)=>{let ae=new Ot;if(Q)ae.position.copy(Q);return J.add(ae),ae};function a(Q,J,ae){let ge=new At(Q.build?Q.build():Q,i);return ge.name=ae,J.add(ge),ge.frustumCulled=!1,s.push(ge),ge}function o(Q,J,ae,ge,Re){let ke=Q.build(),it=new hi(ke,i,J);if(ke.setAttribute("shift",new jn(new Float32Array(J*2),2)),Re)for(let _t=0;_t<J;_t++)ke.attributes.shift.setXY(_t,...Re(_t));return it.name=ge,it.frustumCulled=!1,ae.add(it),s.push(it),it}let c=new Tt,l=5.2,u=3.9,d=u*300/768,h=u-d,f=l/4,g=r(Vt.plan);g.rotation.set(-.05,-.16,.035);let y=(Q,J,ae)=>.13*qe(Q*1.15+ae*1.3)+.05*qe(Q*2.3-J*1.1+ae*1.9),m=Yt().net(20,6,(Q,J)=>pe((Q-.5)*l,u/2-J*d,0),{print:"plan",glow:.4});{let Q=m.build(),J=Q.attributes.uv,[,ae,,ge]=Is("plan"),Re=(ge-ae)*300/768;for(let ke=0;ke<J.count;ke++)J.setY(ke,ae+(J.getY(ke)-ae)*Re/(ge-ae));m.built=Q}let p=a(m.built,g,"Plan"),x=p.geometry.attributes.position.array.slice(),S=a(Yt().turn([[0,.16],[.12,.15],[.17,.07],[.15,0],[.05,-.03],[.05,-.1]],{colour:Ui,n:18,spin:new tn(en/2,0,0)}),g,"Plan");S.position.set(-l/2+.1,u/2-.1,.2);let _=S.clone();_.position.x*=-1,g.add(_),s.push(_);let A=h,E=f/2-.006,b=[[0,A/2],[-E,A/2],[-E,-A/2],[-.13,-A/2],[0,-A/2],[.13,-A/2],[E,-A/2],[E,A/2]].map(([Q,J])=>[Q,J,0]),v=[[0,-.02,-A/2],[-.13,.055,.12],[-.79,.1,A/2],[-.045,0,A/2],[0,-.34,A/2],[.045,0,A/2],[.79,.1,A/2],[.13,.055,.12]],P=[[0,1,2],[0,2,3],[0,3,4],[0,4,5],[0,5,6],[0,6,7]],B=Vh.map((Q,J)=>{let ae=new wt,ge=P.length*3,[Re,ke,it,_t]=Is("plan"),w=[],k=[],le=[],ne=new Ye;for(let[Ne,Xe]of P.entries())for(let Fe of Xe){let[ze,je]=b[Fe],rt=(J+.5+ze/f)/4,ut=(300+(.5-je/A)*468)/768;w.push(Re+(it-Re)*rt,ke+(_t-ke)*ut),ne.set(16777215),k.push(ne.r,ne.g,ne.b),le.push(.55,1)}ae.setAttribute("position",new ft(new Float32Array(ge*3),3)),ae.setAttribute("normal",new ft(new Float32Array(ge*3).fill(.57),3)),ae.setAttribute("uv",new ft(w,2)),ae.setAttribute("color",new ft(k,3)),ae.setAttribute("finish",new ft(le,2));let se=a(ae,n,"Brief"+J);return se.userData.folds=!0,se.userData.tint=new Ye(Q),se}),L=new Ye(16777215),O=L.clone(),U=pe(0,0,0),M={from:pe(0,0,0),to:pe(0,0,0),q:new Gt,q2:new Gt,e:new tn};function D(Q,J,ae,ge){let Re=Jt(1.05+.05*J,1.93-.03*(3-J),ae),ke=Jt(.1,.62,Re),it=Q.geometry.attributes.position.array,_t=(J-1.5)*f;for(let[Ne,Xe]of P.entries())for(let[Fe,ze]of Xe.entries()){let[je,rt]=b[ze],ut=v[ze],Ke=(Ne*3+Fe)*3;it[Ke]=je+(ut[0]-je)*ke,it[Ke+1]=rt*rn(ke*en/2)*(1-ke)+ut[1]*ke,it[Ke+2]=-rt*qe(ke*en/2)*(1-ke)+ut[2]*ke+y(_t+je,u/2-d-A/2+rt,ge)*(1-ke)}let w=Q.geometry.attributes.color;O.copy(L).lerp(Q.userData.tint,.7*ke);for(let Ne=0;Ne<w.count;Ne++)w.setXYZ(Ne,O.r,O.g,O.b);w.needsUpdate=Q.geometry.attributes.position.needsUpdate=!0,M.from.set(_t,u/2-d-A/2-.012,0).applyQuaternion(g.quaternion).add(g.position);let k=J-1.5,le=.1*qe(ge*1.7+J*1.9),ne=Jt(2.08,2.96,ae);M.to.copy(Vt.fan).add(pe(k*1.52+.2*xn(k),1.62-1.02*xn(k+.14)+le,-1.7-1.05*(1.5-xn(k))-(J===2?.9:0))),M.to.add(pe(-7.4+k*.5,-.4+.4*k,-9-2.4*J).multiplyScalar(ne)),M.to.add(U.set(9,11,36).multiplyScalar(Jt(3.02,3.9,ae)));let se=Re;Q.position.copy(M.from).lerp(M.to,se),Q.position.y+=1.1*qe(en*se)*(.5+.3*J),Q.position.x+=qe(en*se)*k*3,Q.position.z+=qe(en*se)*(2.4-.5*J),M.q.copy(g.quaternion),M.q2.setFromEuler(M.e.set(.31+.05*qe(ge*1.3+J),-k*.27-.1,-k*.16+.07*qe(ge*1.5+J*2),"YXZ")),Q.quaternion.copy(M.q).slerp(M.q2,Jt(.16,.8,Re))}let R=r(Vt.judge);R.rotation.set(-.07,-.4,-.025);let C=4.7,ee=3.23;a(Yt().slab(C,ee,.07,{front:"letter",back:"back",colour:16777215,edge:Er,r:.02}),R,"Change");let z=(Q)=>-1.56+Q*1.04,X=-.86,Y=Vh.map((Q,J)=>{let ae=a(Yt().sheet([pe(-.52,.52,0),pe(.52,.52,0),pe(.52,-.52,0),pe(-.52,-.52,0)],{print:"mark"+J}),R,"Mark");return ae.position.set(z(J),X,.047),ae.rotation.z=[.16,-.1,.08,-.17][J],ae}),oe=Vh.map((Q,J)=>{let ae=[[0,1.52],[.09,1.51],[.18,1.46],[.235,1.37],[.25,1.27],[.22,1.15],[.15,1.05],[.105,.94],[.1,.8],[.13,.64],[.2,.52]];ae.fine=2;let ge=a(Yt().turn(ae,{colour:Na,n:26,shade:(Re,ke)=>.88+.2*qe(Re*Tn*5+ke*9)*.4+.16*(1-ke)}).turn([[.2,.52],[.3,.5],[.31,.43],[.3,.39]],{colour:vp,n:26}).turn([[.3,.4],[.41,.385],[.445,.35],[.45,.2],[.43,.17]],{colour:Q,n:30,shade:(Re,ke)=>1.15-.35*ke}).turn([[.43,.17],[.44,.15],[.44,.03],[.42,.004],[0,.002]],{colour:3877429,n:30}),R,"Stamp"+J);return ge});function j(Q,J){for(let ae=0;ae<4;ae++){let ge=2.62+.075*ae,Re=1-Jt(0,.052,xn(Q-ge)),ke=((J*.31+ae*.25+.62)%1+1)%1,it=J?(1-Jt(0,.075,xn(ke-.5)))*Jt(2.96,3,Q)*(1-Jt(3,3.04,Q)):0,_t=yc(Re,it),w=oe[ae],k=Jt(0,1,_t);w.position.set(z(ae)*(1.12-.12*k),-1.93+(X+1.93)*k+.045*qe(J*1.4+ae)*(1-k),.34*(1-k)+.085*k+1.15*qe(en*k)),w.rotation.set(2.2+(en/2-2.2)*k,0,(ae-1.5)*-.06*(1-k),"XYZ"),Y[ae].visible=Q>ge}}let[ce,,ve]=Is("post0",0),Te=ve-ce,Se=o((()=>Yt().slab(1.36,.93,.03,{front:"post0",back:"post0",edge:Er,r:.008,glow:.5}))(),Kh,n,"Project",(Q)=>[Q*7%4*Te,0]);function Ze(Q,J){for(let ae=0;ae<Kh;ae++){let ge=ae/Kh,Re=ge*Tn*2.35+J*.105+1.1*Jt(6,8,Q),ke=ge*9.6,it=8.15+1.5*qe(ge*en)+.35*qe(ae*2.4);c.position.set(Vt.samson.x+it*rn(Re),Vt.samson.y-5.7+ke+.22*qe(J*1.1+ae*1.7),Vt.samson.z+it*qe(Re)),c.rotation.set(-.12+.2*qe(ae*1.3+J*.8),.42*rn(Re)+.22*qe(ae*2.1),.2*qe(ae*1.9+J*.7),"YXZ"),c.updateMatrix(),Se.setMatrixAt(ae,c.matrix)}Se.instanceMatrix.needsUpdate=!0}let W=r(Vt.omnivalor),G=[[.001,3.28],[.36,3.24],[.76,3.11],[1.16,2.87],[1.49,2.53],[1.74,2.08],[1.85,1.6],[1.83,1.12],[1.67,.63],[1.4,.16],[1.08,-.27],[.78,-.62],[.55,-.9],[.46,-1.05]];G.fine=2;let Z=(Q)=>{let J=0;while(J<G.length-2&&G[J+1][1]>Q)J++;let[ae,ge]=G[J],[Re,ke]=G[J+1];return ae+(Re-ae)*(ge-Q)/(ge-ke)},F=(Q,J,ae,ge)=>{let Re=Yt().turn(G,{n:96,gores:16,bulge:.034,glow:.52,colour:(ke)=>Rr(ke*16+1e-4)%2?Q:J,shade:(ke,it)=>(.83+.19*xn(qe(ke*Tn*8))**.6)*(1.08-.32*it)});return Re.net(96,4,(ke,it)=>{let _t=1.86-it*.82,w=ke*Tn,k=Z(_t)*(1+.034*xn(qe(8*w)))+.02;return pe(k*qe(w),_t,k*rn(w))},{colour:Er,glow:.4,shade:(ke,it)=>.96-.1*it}),Re.net(40,4,(ke,it)=>{let _t=1.79-it*.68,w=(ke-.5)*ge,k=Z(_t)*1.034+.035;return pe(k*qe(w),_t,k*rn(w))},{print:ae}),Re.turn([[.47,-1.04],[.5,-1.09],[.5,-1.15],[.45,-1.2]],{colour:Na,n:28}),Re},V=[F(Ui,16767398,"kyiv",1.55),F(Yv,16773327,"stockholm",2.1)].map((Q,J)=>{let ae=a(Q,W,"Balloon"+J);return ae}),K=a(Yt().slab(2.15,1.4,1.4,{front:"kraft0",back:"kraft1",side:"kraft1",edge:13208141,r:.07}),W,"Cargo"),he=Array.from({length:6},()=>a(Yt().rope([pe(0,0,0),pe(0,1,0)],.022,qh),W,"Cord")),ie=pe(0,1,0),te=pe(0,0,0),ue=pe(0,0,0);function me(Q,J,ae){Q.position.copy(J),ue.copy(ae).sub(J),Q.scale.set(1,ue.length(),1),Q.quaternion.setFromUnitVectors(ie,ue.normalize())}function Me(Q,J){V.forEach((ae,ge)=>{let Re=ge?1:-1;ae.position.set(Re*2.03+.05*qe(J*.7+ge*2),(ge?.52:-.36)+.1*qe(J*.9+ge*2.2),ge?-.75:.35),ae.rotation.set(.02*qe(J*.8+ge),Re*-.1+.05*qe(J*.35+ge),Re*-.075+.022*qe(J*.75+ge))}),K.position.set(.05*qe(J*.7),-3.05+.07*qe(J*.9+.5),0),K.rotation.set(0,-.36+.06*qe(J*.5),.026*qe(J*.8)),W.updateMatrixWorld(!0);for(let ae=0;ae<6;ae++){let ge=ae<3?0:1,Re=ae%3*Tn/3+(ge?.5:0);te.set((ge?1:-1)*(.96-.3*(ae%3===2)),.7,[-.5,.5,0][ae%3]).applyQuaternion(K.quaternion).add(K.position);let ke=pe(.45*qe(Re),-1.19,.45*rn(Re)).applyQuaternion(V[ge].quaternion).add(V[ge].position);me(he[ae],te,ke)}}let ye=r(Vt.clearmove),N=Yt().fold([pe(.24,-.02,0),pe(0,.03,.1),pe(0,-.2,0)],16777215,1).fold([pe(.24,-.02,0),pe(0,-.2,0),pe(0,.03,-.1)],16777215,.82).fold([pe(-.24,-.02,0),pe(0,-.2,0),pe(0,.03,.1)],16777215,.94).fold([pe(-.24,-.02,0),pe(0,.03,-.1),pe(0,-.2,0)],16777215,.78).fold([pe(.24,-.02,0),pe(0,.09,0),pe(0,.03,.1)],16777215,1.05).fold([pe(-.24,-.02,0),pe(0,.03,.1),pe(0,.09,0)],16777215,1).fold([pe(.24,-.02,0),pe(0,.03,-.1),pe(0,.09,0)],16777215,.9).fold([pe(-.24,-.02,0),pe(0,.09,0),pe(0,.03,-.1)],16777215,.88);for(let Q of[-1,1])N.fold([pe(.08,-.1,Q*.045),pe(.2,.06,Q*.03),pe(.66,.43,0)],16777215,Q>0?1:.8).fold([pe(.08,-.1,Q*.045),pe(.66,.43,0),pe(.22,-.08,0)],16777215,Q>0?.86:.7).fold([pe(.66,.43,0),pe(.6,.35,Q*.025),pe(.86,.31,0)],Ui,1).fold([pe(-.08,-.1,Q*.045),pe(-.78,.4,0),pe(-.2,.06,Q*.03)],16777215,Q>0?1:.82).fold([pe(-.08,-.1,Q*.045),pe(-.22,-.08,0),pe(-.78,.4,0)],16777215,Q>0?.86:.72);let Be=(Q)=>Yt().fold([pe(.23,0,0),pe(.05,.035,Q*.5),pe(0,.02,0)],16777215,1.03,.75,"craft0").fold([pe(.23,0,0),pe(.02,-.03,Q*1.02),pe(.05,.035,Q*.5)],16777215,.95,.75,"craft0").fold([pe(-.23,0,0),pe(0,.02,0),pe(.05,.035,Q*.5)],16777215,.92,.75,"craft1").fold([pe(-.23,0,0),pe(.05,.035,Q*.5),pe(-.1,-.045,Q*1)],16777215,.84,.75,"craft1").fold([pe(.05,.035,Q*.5),pe(.02,-.03,Q*1.02),pe(-.1,-.045,Q*1)],16777215,.9,.75),He=[o(N,Da,ye,"Crane"),o(Be(1),Da,ye,"CraneWing"),o(Be(-1),Da,ye,"CraneWing")],mt=[15885631,16751224,16761666,4572342,8300266].map((Q)=>new Ye(Q));for(let Q of He)for(let J=0;J<Da;J++)Q.setColorAt(J,mt[(J*3+Rr(J/5))%5]);let Pe=new at,ht=new at,tt=new tn,st=[1,2,3,4,5,7].flatMap((Q,J)=>Array.from({length:Q},(ae,ge)=>[J,ge,Q]));function Kt(Q,J){for(let ae=0;ae<Da;ae++){let[ge,Re,ke]=st[ae],it=Jt(8.16+.031*ae,8.4+.026*ae,Q),_t=1-it;c.position.set(3.75-1.56*ge-_t*(3+.1*ae)+.05*qe(J*.8+ae),((ke-1)/2-Re)*1.04+.07*qe(J*1.1+ae*1.3)-9*_t,.42*(Re%2?1:-1)-.32*ge+28*_t),c.rotation.set(.05*qe(J*.9+ae),.12+.05*qe(J*.6+ae*2),.1+.05*qe(J*1.1+ae),"YXZ"),c.scale.setScalar(1),c.updateMatrix(),ht.copy(c.matrix),He[0].setMatrixAt(ae,ht);let w=.2+.43*qe(J*3.1+ae*.83);for(let[k,le]of[[1,1],[2,-1]])Pe.makeRotationFromEuler(tt.set(-le*w,0,0)).setPosition(0,.05,le*.035),He[k].setMatrixAt(ae,Pe.premultiply(ht))}for(let ae of He)ae.instanceMatrix.needsUpdate=!0}let I=r(Vt.ontheway),T=r(null,I),re=1.47,we=3.65,_e=(Q)=>{let J=(Q+we)/(2*we);return re*Xv(yc(0,1-xn(2*J-1.16)**2.35/(J>.58?.6638291546738566:1.417347280268594)))},Ie=Yt().net(72,56,(Q,J)=>{let ae=.5-.5*rn(J*en),ge=we-2*we*ae,Re=Q*Tn,ke=_e(ge)*(1+.012*xn(qe(6*Re)));return pe(ge,ke*rn(Re),ke*qe(Re))},{glow:.24,colour:(Q,J)=>{let ae=.5-.5*rn(J*en);if(ae<.105)return Ui;if(ae>.83&&ae<.885)return jv;return Rr(Q*12+.5)%6===3?Ui:Er},shade:(Q)=>.9+.1*xn(qe(Q*Tn*6))});for(let Q of[-1,1])Ie.net(36,5,(J,ae)=>{let ge=(-1.72+J*3.5)*Q-.08,Re=Q*(en/2-.37+ae*.5),ke=_e(ge)*1.013+.018;return pe(ge,ke*rn(Re),ke*qe(Re))},{print:"hull"});for(let Q=0;Q<4;Q++){let J=Q*en/2+en/4,ae=(ke,it)=>pe(ke,it*rn(J),it*qe(J)),ge=pe(0,-qe(J),rn(J)).multiplyScalar(.035),Re=[ae(-2.28,1.02),ae(-2.95,1.79),ae(-3.72,1.75),ae(-3.52,.32)];for(let ke of[-1,1])Ie.sheet(Re.map((it)=>it.clone().addScaledVector(ge,ke)),{colour:Ui,k:ke>0?1.05:.86,glow:.2,print:"craft1"});for(let ke=0;ke<4;ke++){let it=Re[ke],_t=Re[(ke+1)%4];Ie.sheet([it.clone().add(ge),_t.clone().add(ge),_t.clone().sub(ge),it.clone().sub(ge)],{colour:Er})}}a(Ie,T,"Hull");let De=Yt().net(30,10,(Q,J)=>{let ae=Q*Tn,ge=rn(ae),Re=qe(ae),it=.98*Math.sign(ge)*xn(ge)**.56,_t=.36*Math.sign(Re)*xn(Re)**.56,w=-1.42-J*.6,k=1-.17*J*J;return pe(it*k+.36,w,_t*k)},{colour:(Q,J)=>J>.22&&J<.66&&Rr(Q*30)%3?16767094:J>.7&&J<.8?Ui:_c,shade:(Q,J)=>1.06-.2*J});De.net(24,1,(Q,J)=>{let ae=Q*Tn,ge=rn(ae),Re=qe(ae);return pe(.98*Math.sign(ge)*xn(ge)**.56*.83*J+.36,-2.02,.36*Math.sign(Re)*xn(Re)**.56*.83*J)},{colour:_c,shade:()=>.75});for(let Q of[-.3,1.05])for(let J of[-1,1])De.rope([pe(Q,-1.5,J*.2),pe(Q*.98,-1.29,J*.3)],.03,Na);for(let Q of[-1,1])De.rope([pe(-.72,-1.74,Q*.24),pe(-1.22,-1.67,Q*.58)],.035,_c),De.turn([[.001,.3],[.12,.26],[.17,.1],[.16,-.12],[.09,-.27],[.001,-.29]],{colour:vp,n:18,at:pe(-1.3,-1.66,Q*.62),spin:new tn(0,0,en/2)});a(De,T,"Cabin");let de=[-1,1].map((Q)=>{let J=Yt().turn([[.001,.09],[.05,.05],[.055,-.05]],{colour:Ui,n:14,spin:new tn(0,0,en/2)});for(let ge of[0,Tn/3,Tn/1.5]){let Re=(ke,it,_t)=>pe(_t,ke*rn(ge)-it*qe(ge),ke*qe(ge)+it*rn(ge));J.sheet([Re(.05,-.035,.02),Re(.38,-.075,.05),Re(.38,.055,-.02),Re(.05,.035,-.02)],{colour:Na})}let ae=a(J,T,"Propeller");return ae.position.set(-1.68,-1.66,Q*.62),ae}),Ue=[.36,.48,.62,.78,.96].map((Q,J)=>{let ae=Yt().slab(Q*1.22,Q,Q,{front:"kraft"+J%2,back:"kraft"+(J+1)%2,side:"kraft"+(J+1)%2,edge:13208141,r:Q*.045,at:pe(0,-Q/2-.5,0)});ae.rope([pe(0,.35,0),pe(0,-.5,0)],.02,qh);for(let ge of[-1,1])ae.rope([pe(0,-.28,0),pe(ge*Q*.5,-.5,0)],.016,qh);return a(ae,I,"Parcel"+J)}),q=[-2.45,-1.72,-.82,.28,1.62];function be(Q,J){T.rotation.set(.02*qe(J*.7),0,.028*qe(J*.55)),T.position.y=.1*qe(J*.8),de.forEach((ae,ge)=>{ae.rotation.x=J*7.3+ge}),Ue.forEach((ae,ge)=>{ae.position.set(q[ge],T.position.y-2.56+q[ge]*.028*qe(J*.55),0),ae.rotation.set(.045*qe(J*1.1+ge*.9),0,.05*qe(J*.9+ge*.7))}),fe.position.y=T.position.y,fe.rotation.z=.028*qe(J*.55)}let fe=a((()=>{let Q=Yt().rope([pe(-2.75,-2.2,0),pe(2.2,-2.2,0)],.045,Na,8);for(let[J,ae]of[[-2.35,-1.08],[-1.3,-1.44],[1.75,-1.42]])for(let ge of[-1,1])Q.rope([pe(J,-2.2,0),pe(J+.05,ae,ge*.3)],.02,_c);return Q})(),I,"Rail"),Ae=r(Vt.toolsense),Le=6.1,Oe=2.57,et=(Q,J)=>Yt().slab(Le,Oe,.07,{front:Q,back:"craft1",edge:Er,r:.02,at:pe(0,J*Oe/2,0)}),$e=a(et("wall",1),Ae,"Wall"),Ge=a(et("floor",-1),Ae,"Floor"),nt=(Q,J,ae,ge)=>{let Re=Yt().sheet([pe(-J/2,ae,.022),pe(J/2,ae,.022),pe(J/2,0,.022),pe(-J/2,0,.022)],{print:Q,glow:.1});return Re.sheet([pe(-J/2,ae,-.022),pe(J/2,ae,-.022),pe(J/2,0,-.022),pe(-J/2,0,-.022)],{print:Q,k:.82}),Re},lt=[["digger",2.62,1.82,.72,.62,-.55,1.02],["fork",1.98,1.55,-1.72,.98,-.66,.9],["scrub",1.36,1.36,2.05,1.18,.27,.92]].map(([Q,J,ae,ge,Re,ke,it],_t)=>{let w=a(nt(Q,J,ae),Ge,"Machine"+_t);w.position.set(ge,-Re,.062);let k=Yt().sheet([pe(-.19,-.17,0),pe(.19,-.17,0),pe(.19,-.835,0),pe(-.19,-.835,0)],{print:"tag"+(_t+1)%3,glow:.3}).rope([pe(0,.02,-.01),pe(0,-.26,.006)],.011,Ui),le=a(k,w,"Tag"+_t);return le.position.set(ke,it,.1),w.userData.tag=le,w});function We(Q,J){let ae=Jt(10.36,10.95,Q)*(1-Jt(11.14,11.8,Q)*.6),ge=.18+(en*.55-.18)*ae;Ae.rotation.set(.3+.02*qe(J*.6),.12+.035*qe(J*.4),.02*qe(J*.5)),$e.rotation.x=-.12,Ge.rotation.x=-.12+ge-en,lt.forEach((Re,ke)=>{Re.rotation.x=en-ge,Re.userData.tag.position.z=.034+.066*ae,Re.userData.tag.rotation.z=.11*qe(J*1.6+ke*1.4)})}let vt=r(null),Zt=(()=>{let Q=new hc,J=Yt();J.sheet([pe(-.62,.012,-.42),pe(.62,.012,-.42),pe(.62,.012,.42),pe(-.62,.012,.42)],{print:"post0",glow:.45}),J.sheet([pe(.62,-.012,-.42),pe(-.62,-.012,-.42),pe(-.62,-.012,.42),pe(.62,-.012,.42)],{print:"back",k:.8});let ae=J.build();for(let Re of Object.keys(ae.attributes))Q.setAttribute(Re,ae.attributes[Re]);Q.setIndex(ae.index);let ge=new Float32Array(vc*4);for(let Re=0;Re<vc;Re++){let ke=Rr(Re/Nn.across),it=Re%Nn.across;ge.set([(it-(Nn.across-1)/2)*1.5+.24*qe(Re*7.13),ke*Nn.length/Nn.rows+.2*(it%2)*1.6,(Re*13+ke)%4*Te,Re*2.399],Re*4)}return Q.setAttribute("slot",new jn(ge,4)),Q.instanceCount=vc,Q})(),Fn=`
  uniform float clock,arrive;
  vec3 path(float s){
   float far=max(0.,s),bend=smoothstep(4.,58.,far);
   return vec3(${Nn.x.toFixed(2)}+3.4-bend*(8.2-12.6*sin(far*.0405-.48)),21.4+far*.021+1.15*sin(far*.071+.8)*bend,${Nn.z.toFixed(2)}-s);
  }`,zi={atlas:{value:t},clock:{value:0},arrive:{value:0},grain:{value:2}},qa=new At(Zt,new Dt({side:Wt,vertexColors:!0,alphaToCoverage:!0,uniforms:zi,fragmentShader:Mp,vertexShader:wp+Fn+`
  attribute vec4 slot;
  void main(){
   float L=${Nn.length.toFixed(1)},s=mod(slot.y+clock,L)-9.-(1.-arrive)*(L+12.);
   vec3 c=path(s),ahead=path(s+.4)-path(s-.4);
   vec2 way=normalize(ahead.xz);
   // Every letter rides its own small swell but keeps its lane.
   float swell=sin(slot.w+clock*1.7),roll=.26*sin(slot.w*1.7+clock*1.3)+.045*slot.x,lift=.34+.13*sin(slot.w*2.3);
   vec3 q=position,n=normal;
   mat2 a=mat2(cos(roll),sin(roll),-sin(roll),cos(roll)),b=mat2(cos(lift),sin(lift),-sin(lift),cos(lift));
   q.xy=a*q.xy;n.xy=a*n.xy;q.yz=b*q.yz;n.yz=b*n.yz;
   vec2 side=vec2(-way.y,way.x);
   vec3 place=c+vec3(side.x,0.,side.y)*slot.x;place.y+=.16*swell+.028*slot.x*slot.x*.3;
   vec3 turned=vec3(side.x*q.x-way.x*q.z,q.y,side.y*q.x-way.y*q.z);
   norm=mat3(viewMatrix)*vec3(side.x*n.x-way.x*n.z,n.y,side.y*n.x-way.y*n.z);
   tc=uv+vec2(position.y>0.?slot.z:0.,0.);dye=color.rgb;skin=finish;
   point=(viewMatrix*vec4(place+turned,1.)).xyz;
   sunward=mat3(viewMatrix)*vec3(-.052,.065,-1.);
   gl_Position=projectionMatrix*vec4(point,1.);
  }`}));qa.frustumCulled=!1,vt.add(qa);let Or=new wt;{let Q=9127,J=()=>(Q=Math.imul(Q,1664525)+1013904223>>>0)/4294967296,ae=new Float32Array(yp*3);for(let ge=0;ge<yp;ge++){let Re=(J()+J()+J()-1.5)*15.5;ae.set([Re,J()*Nn.length,.55+J()*J()*2.5+.0084*Re*Re],ge*3)}Or.setAttribute("position",new jt(ae,3))}let kr=new $i(Or,new Dt({transparent:!0,depthWrite:!1,uniforms:zi,vertexShader:Fn+`
  uniform float grain;varying float fade,warm;
  void main(){
   float L=${Nn.length.toFixed(1)},s=mod(position.y+clock*1.25,L)-9.-(1.-arrive)*(L+12.);
   vec3 c=path(s),ahead=path(s+.4)-path(s-.4);vec2 way=normalize(ahead.xz);
   float seed=fract(position.x*43.7+position.y*17.1);
   vec3 q=c+vec3(-way.y,0.,way.x)*position.x;q.y+=position.z+.3*sin(seed*6.28+clock*2.);
   vec4 v=viewMatrix*vec4(q,1.);
   gl_Position=projectionMatrix*v;gl_PointSize=clamp(grain*(26.+30.*seed)/-v.z,1.1*grain*.5,grain*4.5);
   warm=seed;fade=(.56+.44*sin(seed*60.+clock*3.2))*smoothstep(1.5,7.,-v.z);
  }`,fragmentShader:`varying float fade,warm;void main(){
   float d=length(gl_PointCoord-.5);if(d>.5)discard;
   gl_FragColor=vec4(mix(vec3(.93,.27,.02),vec3(1.,.66,.09),warm),fade*(1.-smoothstep(.2,.5,d)));
   #include <colorspace_fragment>
  }`}));kr.frustumCulled=!1,vt.add(kr);let ni=o(Yt().slab(1.34,1.02,1.02,{front:"kraft0",back:"kraft1",side:"kraft1",edge:13208141,r:.05}),Xh,vt,"Package"),Wn=pe(0,0,0),us=pe(0,0,0);function Xa(Q,J){let ae=Jt(11.08,11.86,Q);zi.clock.value=J*.62,zi.arrive.value=ae;for(let ge=0;ge<Xh;ge++){let ke=((8+ge*118/Xh+J*.62)%118+118)%118-3-(1-ae)*(Nn.length+12);Sp(ke,Wn),Sp(ke+.4,us),us.sub(Wn).normalize();let it=[-3.6,2.9,-.4,4.7,-5.2][ge%5];c.position.set(Wn.x-us.z*it,Wn.y+2.02+.0084*it*it+.12*qe(J*1.1+ge*1.9),Wn.z+us.x*it),c.rotation.set(.07*qe(J+ge),ge*1.31+.12*qe(J*.5+ge),.07*rn(J*.9+ge*2),"YXZ"),c.scale.setScalar(1),c.updateMatrix(),ni.setMatrixAt(ge,c.matrix)}ni.instanceMatrix.needsUpdate=!0}function yi(Q,J,ae,ge,Re=4,ke=9){let it=ge-ae;Q.position.copy(J),Q.position.x+=Re*Jt(.3,.98,-it)-ke*Jt(.3,.98,it),Q.position.y+=1.5*Jt(.1,1,xn(it))}let Bs=p.geometry.attributes.position;function Ka(Q,J){let ae=(ge,Re,ke)=>ge.visible=Q>Re&&Q<ke;if(ae(g,.5,3)){g.position.copy(Vt.plan).add(Wn.set(-4,32,0).multiplyScalar(1-Jt(.5,.97,Q)));for(let ge=0;ge<Bs.count;ge++)Bs.array[ge*3+2]=x[ge*3+2]+y(x[ge*3],x[ge*3+1],J);Bs.needsUpdate=!0}for(let[ge,Re]of B.entries())if(ae(Re,.5,4))D(Re,ge,Q,J);if(ae(R,2,4))R.position.copy(Vt.judge).add(Wn.set(13,2.5,3).multiplyScalar(1-Jt(2.06,2.6,Q))),j(Q,J);if(ae(Se,5,8.9))Ze(Q,J);if(ae(W,7,9))yi(W,Vt.omnivalor,8,Q,16),Me(Q,J);if(ae(ye,8,10))yi(ye,Vt.clearmove,9,Q,0),Kt(Q,J);if(ae(I,9,11))yi(I,Vt.ontheway,10,Q),I.rotation.y=.33,be(Q,J);if(ae(Ae,10,12))yi(Ae,Vt.toolsense,11,Q),We(Q,J);if(ae(vt,11,14))Xa(Q,J)}return{update:Ka,world:n,solids:s}}var Ls=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Pt=(e,t,n)=>{let i=Ls((n-e)/(t-e));return i*i*(3-2*i)};function Ep(e,t,n,i,s,r,a,o){let c=[[0,-1.85,20.72,-4,-.038,-.099,-.005,.51,-.08,-.14,.88,.649,.629],[.242,-3.7,21.9,9,-.059,-.151,.027,1.23,-.18,.065,.68,.682,.611],[.545,-7.3,22.31,21,.004,-.196,.048,2.38,-.16,.11,.416,.722,.675],[.727,-8.25,22.68,25.15,.011,-.21,-.012,2.95,.069,.17,.334,.735,.754],[.86,-5.6,22.2,34.2,.05,-.24,-.05,3.1,.14,.22,.35,.6,.76],[1,-1.7,20.6,44.4,.03,-.21,.012,2.45,.12,.16,.3,.2,.905],[1.3,-.3,19.7,46.6,.07,-.16,-.05,2.9,-.18,.18,.36,.32,.8],[1.66,3.4,17.6,49.6,.15,.04,-.04,3.3,-.12,.26,.39,.42,.82],[2,3.2,15.6,52,.15,.09,.012,3.2,.06,.24,.38,.5,.86],[2.4,3.9,16.4,53.4,.09,.26,.055,2.8,.2,.12,.37,.36,.8],[3,4.1,15.4,55,.03,.4,.01,1.3,.1,.05,.27,.5,.935],[3.45,3.3,12.3,56.4,.1,.17,-.055,3.2,-.16,.31,.4,.42,.68],[4,0,7.8,60,.057,0,.015,3.35,.25,.31,.405,.48,.652],[4.24,.06,5.75,74,-.054,-.02,-.067,3.04,-.16,.22,.38,.53,.683],[4.42,.03,4.34,84,.024,0,-.075,2.82,-.26,.08,.56,.52,.569],[4.69,10.5,17.4,91,.52,.377,.112,3.48,.16,.59,.56,.68,.682],[5,22,47,95,1.047,0,.013,3.46,.21,.72,.329,.755,.775],[5.26,25,39,103,.928,.052,-.066,3.88,.21,.75,.355,.34,.772],[5.55,32,31.3,116,.642,.32,-.146,4.15,-.21,.46,.54,.42,.61],[5.82,41,24,122,.46,.13,-.078,3.18,-.21,.2,.39,.39,.746],[6,43.34,17.8,124.1,.225,0,.01,3.27,.1,.36,.32,.196,.796],[6.26,43,19.5,133,.183,.01,.025,3.03,-.15,.22,.34,.52,.71],[6.48,43,19.75,144,.133,0,.059,3.14,.11,.14,.49,.5,.534],[6.74,24,20.5,153,-.042,-.44,.14,2.37,.33,.24,.71,.56,.634],[7,-3.9,18.6,161,-.117,-.129,.024,1.14,.19,.09,.75,.655,.644],[7.36,-1.4,21.9,172,-.11,-.01,-.06,.98,-.2,.02,.62,.52,.66],[7.7,3.6,24.6,182,-.06,.02,-.025,1.1,-.1,.02,.46,.36,.76],[8,8,25.4,190,-.045,0,.008,1.02,.1,.03,.35,.2,.87],[8.5,15.4,28.4,193,.02,.04,-.045,1.35,-.16,.06,.42,.42,.8],[9,22.6,30.4,194,.07,0,.01,1.32,.06,.03,.34,.24,.9],[9.5,30.2,33,196,.09,.04,-.045,1.35,-.16,.07,.4,.44,.82],[10,37.6,34,197,.12,0,.008,1.12,.1,.02,.34,.22,.89],[10.5,45.2,33,199,.13,.04,-.045,1.35,-.16,.05,.4,.4,.82],[11,52.6,31,200,.14,0,.01,1.02,.08,.03,.31,.2,.885],[11.45,58.4,31.8,203.5,.17,.05,-.05,2.2,-.16,.16,.42,.55,.74],[12,63.4,32,207,.09,-.02,.012,2.95,.08,.24,.4,.3,.83],[12.4,62.4,35.2,214,.02,-.05,-.04,1.8,-.2,-.02,.6,.44,.7],[12.7,63.4,37,220,-.13,.02,-.02,.4,-.14,-.04,.93,.48,.6],[13,66,38,226,-.139,.041,.027,-.039,.055,-.013,.968,.515,.538]],l=c.at(-1)[0];function u(y){let m=0;while(m<c.length-2&&y>c[m+1][0])m++;let p=c[Math.max(m-1,0)],x=c[m],S=c[m+1],_=c[Math.min(c.length-1,m+2)],A=S[0]-x[0],E=Ls((y-x[0])/A),b=1-E;return x.map((v,P)=>v*b*b*(1+2*E)+S[P]*E*E*(1+2*b)+E*b*A*(b*(S[P]-p[P])/(S[0]-p[0])-E*(_[P]-v)/(_[0]-x[0])))}let d=null,{sin:h}=Math,f=new H,g=new tn;return function(m,p,x,S,_,A,E,b,v,P){let[B,L,O,U,M,D,R,C,ee,z,X,Y,oe]=u(m),j=m*.66,ce=m-3,ve=m-8,Te=1-Pt(.24,.63,j),Ce=Pt(4.58,4.96,ve),Se=Ls((.59-e.aspect)/.13);if(Se){let ue=(me)=>1-Pt(.02,.31,Math.abs(ce-me));D-=Se*.025*(1-Pt(.12,.42,j)),U-=Se*(1.9*(1-Pt(.02,.31,Math.abs(j-.43)))+3.6*ue(1)+4.8*ue(2)+2.95*ue(3)),M+=Se*(.008*ue(2)-.024*ue(3)),O+=Se*(6.9*ue(2))}if(b){Y=.691+(Y-.5)*.51,oe=.515+(oe-.57)*.9,D-=.224*(1-.57*Te),M+=.055*(1-Te),oe-=.096*(1-Pt(0,.29,j)),X+=.086*(1-Pt(0,.29,j));let ue=1-Pt(.02,.39,Math.abs(ce-2));L-=5.9*ue,M+=.036*ue,D+=.13*ue,D-=.055*Pt(.02,.31,j)*(1-Pt(.53,.66,j))}let Ze=1-Pt(.012,.33,Math.abs(ce-2)),W=1-Pt(.012,.33,Math.abs(ce-3)),G=Pt(4.5,4.98,ve);if(!b)M-=(.048+.024*Pt(.47,.56,e.aspect)*(1-Pt(.58,.68,e.aspect)))*Ze+.024*W,oe+=.088*G+.113*Ze,Y+=.036*G-.554*Ze;if(X*=1-.121*G-.222*Ze-.205*W-(b?.254:.154)*Te,oe+=.008*Te,b)Y+=.025*Te-.053*G;else Y-=.017*Te;let Z=Pt(.19,.42,j)*(1-Pt(.505,.65,j));if(!b)U-=(1.85+1.85*Se)*Z,D+=.053*Z,M-=.019*Z;if(v){let ue=1-Pt(.015,.39,j);D-=.062*e.aspect*ue,Y+=.002*ue+.082*Ce,D-=.035*e.aspect*Ze,oe+=.044*ue,X*=1-.195*ue-.084*Ce}let F=1-.73*Z;for(let[ue,me,Me,ye,N]of Tp){let Be=1-Pt(.03,.47,Math.abs(m-ue));if(!Be)continue;if(b&&ue===3)Y-=.18*Be,oe+=.03*Be;let He=Math.tan(e.fov*Math.PI/360),[mt,Pe]=v?[.74,.56]:b?[ue===3?.74:.7,.56]:ue>7?[.5,.605]:ue===3?[.5,.63]:[.5,.675],ht=b?(ue===3?.39:.455)*e.aspect:.9*e.aspect,tt=v?.8:b?.74:ue>7?.46:.5,st=Math.max(Me/ht/(2*He),ye/tt/(2*He));f.set((mt-.5)*2*He*e.aspect,(.5-Pe)*2*He,-1).multiplyScalar(st).applyEuler(g.set(-M,-D,R,"YXZ")),L+=(me.x-f.x-L)*Be,O+=(me.y+N-f.y-O)*Be,U+=(f.z-me.z-U)*Be}e.rotation.set(-M+E*.032,-D-A*.035*F,R-.052*x+.027*A,"YXZ"),e.position.set(L+(x*.32+A*.88)*F,O+E*.65,-U),n.position.copy(e.position);let V=Math.min(e.aspect,b?.954:.709),K=2*Math.tan(e.fov*Math.PI/360)*2.12,he=Pt(.56,.996,ce)*(1-Pt(1.02,1.4,ce));if(C+=he*(2*Math.PI-C),z*=1-he,ee*=1-he,oe+=((b?.59:.625)-oe)*he,X+=(Math.min(.6,.432/V)-X)*he,!b)Y+=(.5-Y)*he;if(b)Y+=(.676-Y)*he;if(C-=.214*Te+.373*(1-Pt(.03,.38,Math.abs(ce-4))),P)d=null;let ie=!P&&_<-.026;if(ie||d!==null){let ue=C;if(ie){let ye=u(Math.max(0,m-.015)),N=u(Math.min(l,m+.015)),Be=ye[1]-N[1],He=N[3]-ye[3];ue=Ls(D+Math.atan2(Be,He)-.3,-1.16,.85);let mt=Math.atan2(N[2]-ye[2],Math.hypot(Be,He));z+=(Ls(M+mt,-.34,.42)-z)*Pt(.04,.44,-_)}d??=C;let me=Math.atan2(h(ue-d),Math.cos(ue-d)),Me=S*9;if(!ie&&Math.abs(me)<=Me)d=null;else d+=Ls(me,-Me,Me),ee+=.32*h(me),C=d}if(!b)X*=1-.126*Pt(4.02,4.35,ve),Y+=.053*Pt(4.06,4.3,ve)*(1-Pt(4.45,4.9,ve));if(!v&&!b)X*=1+.22*(1-Pt(.015,.24,j));if(b)C-=.6*(1-Pt(.015,.39,j));let te=V*K*X/1.61;t.scale.setScalar(te),t.position.set(K*e.aspect*(Y-.5+(x*.109+A*.076)*(1-.69*Ce)),K*(.5-oe+.008*h(p*2.35)+E*.046*(1-.83*Ce)),-2.12),t.rotation.set(z+.026*h(p*2.38)*(1-.7*Ce),C+(.039*h(p*1.95)+.36*x)*(1-.79*Ce),ee-.136*_*Math.sin(Math.PI*Ls(ce-1,0,2))+.033*h(p*2.4)-(x*.52+A*.216)*(1-.72*Ce),"ZXY"),i(j,ce,p,X,Ce,C,b,he,o(e)),s(ce,p),r(j),a(m,p)}}function Jh(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},o=e[0].morphTargetsRelative,c=new wt;c.morphTargetsRelative=o;let l=0;for(let u=0;u<e.length;++u){let d=e[u],h=0,f=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;if(r[g]===void 0)r[g]=[];r[g].push(d.attributes[g]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==e[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;if(a[g]===void 0)a[g]=[];a[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(n)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,u),l+=g}}if(n){let u=0,d=[];for(let h=0;h<e.length;++h){let f=e[h].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=e[h].attributes.position.count}c.setIndex(d)}for(let u in r){let d=Rp(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d===0)continue;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let y=0;y<a[u].length;++y)f.push(a[u][y][h]);let g=Rp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Rp(e){let t,n,i,s=-1,r=0;for(let l=0;l<e.length;++l){let u=e[l];if(t===void 0)t=u.array.constructor;if(t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0)n=u.itemSize;if(n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0)i=u.normalized;if(i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1)s=u.gpuType;if(s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*n}let a=new t(r),o=new jt(a,n,i),c=0;for(let l=0;l<e.length;++l){let u=e[l];if(u.isInterleavedBufferAttribute){let d=c/n;for(let h=0,f=u.count;h<f;h++)for(let g=0;g<n;g++){let y=u.getComponent(h,g);o.setComponent(h+d,g,y)}}else a.set(u.array,c);c+=u.count*n}if(s!==void 0)o.gpuType=s;return o}function Zh(e,t){if(t===ih)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===gr||t===da){let n=e.getIndex();if(n===null){let r=[],a=e.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);e.setIndex(r),n=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}let i=n.count-2,s=[];if(t===gr)for(let r=1;r<=i;r++)s.push(n.getX(0)),s.push(n.getX(r)),s.push(n.getX(r+1));else for(let r=0;r<i;r++)if(r%2===0)s.push(n.getX(r)),s.push(n.getX(r+1)),s.push(n.getX(r+2));else s.push(n.getX(r+2)),s.push(n.getX(r+1)),s.push(n.getX(r));if(s.length/3!==i)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");return e.setIndex(s),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}function Cp(e){let t=new Map,n=new Map,i=e.clone();return Pp(e,i,function(s,r){t.set(r,s),n.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=t.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return n.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Pp(e,t,n){n(e,t);for(let i=0;i<e.children.length;i++)Pp(e.children[i],t.children[i],n)}class su extends Fi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new kp(t)}),this.register(function(t){return new Bp(t)}),this.register(function(t){return new zp(t)}),this.register(function(t){return new Yp(t)}),this.register(function(t){return new Jp(t)}),this.register(function(t){return new Zp(t)}),this.register(function(t){return new Hp(t)}),this.register(function(t){return new Wp(t)}),this.register(function(t){return new Vp(t)}),this.register(function(t){return new qp(t)}),this.register(function(t){return new Op(t)}),this.register(function(t){return new Xp(t)}),this.register(function(t){return new Gp(t)}),this.register(function(t){return new jp(t)}),this.register(function(t){return new Kp(t)}),this.register(function(t){return new Fp(t)}),this.register(function(t){return new tu(t,bt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new tu(t,bt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new $p(t)})}load(e,t,n,i){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let c=ss.extractUrlBase(e);r=ss.resolveURL(c,this.path)}else r=ss.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){if(i)i(c);else console.error(c);s.manager.itemError(e),s.manager.itemEnd(e)},o=new Ta(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{s.parse(c,r,function(l){t(l),s.manager.itemEnd(e)},a)}catch(l){a(l)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){if(this.pluginCallbacks.indexOf(e)===-1)this.pluginCallbacks.push(e);return this}unregister(e){if(this.pluginCallbacks.indexOf(e)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1);return this}parse(e,t,n,i){let s,r={},a={},o=new TextDecoder;if(typeof e==="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===Qp){try{r[bt.KHR_BINARY_GLTF]=new em(e)}catch(u){if(i)i(u);return}s=JSON.parse(r[bt.KHR_BINARY_GLTF].content)}else s=JSON.parse(o.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){if(i)i(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new rm(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let l=0;l<this.pluginCallbacks.length;l++){let u=this.pluginCallbacks[l](c);if(!u.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");a[u.name]=u,r[u.name]=!0}if(s.extensionsUsed)for(let l=0;l<s.extensionsUsed.length;++l){let u=s.extensionsUsed[l],d=s.extensionsRequired||[];switch(u){case bt.KHR_MATERIALS_UNLIT:r[u]=new Up;break;case bt.KHR_DRACO_MESH_COMPRESSION:r[u]=new tm(s,this.dracoLoader);break;case bt.KHR_TEXTURE_TRANSFORM:r[u]=new nm;break;case bt.KHR_MESH_QUANTIZATION:r[u]=new im;break;default:if(d.indexOf(u)>=0&&a[u]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function Jv(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function qt(e,t,n){let i=e.json.materials[t];if(i.extensions&&i.extensions[n])return i.extensions[n];return null}var bt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Fp{constructor(e){this.parser=e,this.name=bt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];if(s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0)e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,o=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,l=new Ye(16777215);if(o.color!==void 0)l.setRGB(o.color[0],o.color[1],o.color[2],Pn);let u=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new lc(l),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new cc(l),c.distance=u;break;case"spot":c=new oc(l),c.distance=u,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}if(c.position.set(0,0,0),pi(c,o),o.intensity!==void 0)c.intensity=o.intensity;return c.name=t.createUniqueName(o.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e!=="light")return;return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;if(a===void 0)return null;return this._loadLight(a).then(function(o){return n._getNodeRef(t.cache,a,o)})}}class Up{constructor(){this.name=bt.KHR_MATERIALS_UNLIT}getMaterialType(){return Qn}extendParams(e,t,n){let i=[];e.color=new Ye(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Pn),e.opacity=r[3]}if(s.baseColorTexture!==void 0)i.push(n.assignTexture(e,"map",s.baseColorTexture,ci))}return Promise.all(i)}}class Op{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();if(n.emissiveStrength!==void 0)t.emissiveIntensity=n.emissiveStrength;return Promise.resolve()}}class kp{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0)t.clearcoat=n.clearcoatFactor;if(n.clearcoatTexture!==void 0)i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture));if(n.clearcoatRoughnessFactor!==void 0)t.clearcoatRoughness=n.clearcoatRoughnessFactor;if(n.clearcoatRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture));if(n.clearcoatNormalTexture!==void 0){if(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(s,s)}}return Promise.all(i)}}class Bp{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture));return Promise.all(i)}}class zp{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();return t.dispersion=n.dispersion!==void 0?n.dispersion:0,Promise.resolve()}}class Gp{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.iridescenceFactor!==void 0)t.iridescence=n.iridescenceFactor;if(n.iridescenceTexture!==void 0)i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture));if(n.iridescenceIor!==void 0)t.iridescenceIOR=n.iridescenceIor;if(n.iridescenceThicknessMinimum!==void 0)t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum;if(n.iridescenceThicknessMaximum!==void 0)t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum;if(n.iridescenceThicknessTexture!==void 0)i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture));return Promise.all(i)}}class Hp{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SHEEN}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ye(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Pn)}if(n.sheenRoughnessFactor!==void 0)t.sheenRoughness=n.sheenRoughnessFactor;if(n.sheenColorTexture!==void 0)i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,ci));if(n.sheenRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture));return Promise.all(i)}}class Wp{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.transmissionFactor!==void 0)t.transmission=n.transmissionFactor;if(n.transmissionTexture!==void 0)i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture));return Promise.all(i)}}class Vp{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_VOLUME}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0)i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture));t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ye().setRGB(s[0],s[1],s[2],Pn),Promise.all(i)}}class qp{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IOR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();if(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0)t.ior=1e3;return Promise.resolve()}}class Xp{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0)i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];if(t.specularColor=new Ye().setRGB(s[0],s[1],s[2],Pn),n.specularColorTexture!==void 0)i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,ci));return Promise.all(i)}}class Kp{constructor(e){this.parser=e,this.name=bt.EXT_MATERIALS_BUMP}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0)i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture));return Promise.all(i)}}class jp{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.anisotropyStrength!==void 0)t.anisotropy=n.anisotropyStrength;if(n.anisotropyRotation!==void 0)t.anisotropyRotation=n.anisotropyRotation;if(n.anisotropyTexture!==void 0)i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture));return Promise.all(i)}}class Yp{constructor(e){this.parser=e,this.name=bt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],r=t.options.ktx2Loader;if(!r)if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return t.loadTextureImage(e,s.source,r)}}class Jp{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],a=i.images[r.source],o=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);if(c!==null)o=c}return n.loadTextureImage(e,r.source,o)}}class Zp{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],a=i.images[r.source],o=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);if(c!==null)o=c}return n.loadTextureImage(e,r.source,o)}}class tu{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported)if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return s.then(function(a){let o=i.byteOffset||0,c=i.byteLength||0,{count:l,byteStride:u}=i,d=new Uint8Array(a,o,c);if(r.decodeGltfBufferAsync)return r.decodeGltfBufferAsync(l,u,d,i.mode,i.filter).then(function(h){return h.buffer});else return r.ready.then(function(){let h=new ArrayBuffer(l*u);return r.decodeGltfBuffer(new Uint8Array(h),l,u,d,i.mode,i.filter),h})})}else return null}}class $p{constructor(e){this.name=bt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==zn.TRIANGLES&&c.mode!==zn.TRIANGLE_STRIP&&c.mode!==zn.TRIANGLE_FAN&&c.mode!==void 0)return null;let r=n.extensions[this.name].attributes,a=[],o={};for(let c in r)a.push(this.parser.getDependency("accessor",r[c]).then((l)=>(o[c]=l,o[c])));if(a.length<1)return null;return a.push(this.parser.createNodeMesh(e)),Promise.all(a).then((c)=>{let l=c.pop(),u=l.isGroup?l.children:[l],d=c[0].count,h=[];for(let f of u){let g=new at,y=new H,m=new Gt,p=new H(1,1,1),x=new hi(f.geometry,f.material,d);for(let _=0;_<d;_++){if(o.TRANSLATION)y.fromBufferAttribute(o.TRANSLATION,_);if(o.ROTATION)m.fromBufferAttribute(o.ROTATION,_);if(o.SCALE)p.fromBufferAttribute(o.SCALE,_);x.setMatrixAt(_,g.compose(y,m,p))}let S=null;for(let _ in o)if(_==="_COLOR_0"){let A=o[_];x.instanceColor=new jn(A.array,A.itemSize,A.normalized)}else if(_!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"){if(S===null){let E=x.geometry;S=new wt,S.name=E.name;for(let b in E.attributes)S.setAttribute(b,E.attributes[b]);for(let b in E.morphAttributes)S.morphAttributes[b]=E.morphAttributes[b];if(E.index!==null)S.setIndex(E.index);S.morphTargetsRelative=E.morphTargetsRelative;for(let b of E.groups)S.addGroup(b.start,b.count,b.materialIndex);if(E.boundingBox!==null)S.boundingBox=E.boundingBox.clone();if(E.boundingSphere!==null)S.boundingSphere=E.boundingSphere.clone();S.drawRange.start=E.drawRange.start,S.drawRange.count=E.drawRange.count,S.userData=Object.assign({},E.userData),x.geometry=S}let A=o[_];S.setAttribute(_,new jn(A.array,A.itemSize,A.normalized))}Tt.prototype.copy.call(x,f),this.parser.assignFinalMaterial(x),h.push(x)}if(l.isGroup)return l.clear(),l.add(...h),l;return h[0]})}}var Qp="glTF",Fa=12,Ip={JSON:1313821514,BIN:5130562};class em{constructor(e){this.name=bt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Fa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Qp)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Fa,s=new DataView(e,Fa),r=0;while(r<i){let a=s.getUint32(r,!0);r+=4;let o=s.getUint32(r,!0);if(r+=4,o===Ip.JSON){let c=new Uint8Array(e,Fa+r,a);this.content=n.decode(c)}else if(o===Ip.BIN){let c=Fa+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class tm{constructor(e,t){if(!t)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=bt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},o={},c={};for(let l in r){let u=nu[l]||l.toLowerCase();a[u]=r[l]}for(let l in e.attributes){let u=nu[l]||l.toLowerCase();if(r[l]!==void 0){let d=n.accessors[e.attributes[l]],h=Cr[d.componentType];c[u]=h.name,o[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(l){return new Promise(function(u,d){i.decodeDracoFile(l,function(h){for(let f in h.attributes){let g=h.attributes[f],y=o[f];if(y!==void 0)g.normalized=y}u(h)},a,c,Pn,d)})})}}class nm{constructor(){this.name=bt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0)e.channel=t.texCoord;if(t.offset!==void 0)e.offset.fromArray(t.offset);if(t.rotation!==void 0)e.rotation=t.rotation;if(t.scale!==void 0)e.repeat.fromArray(t.scale);if(t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class im{constructor(){this.name=bt.KHR_MESH_QUANTIZATION}}class ru extends Di{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=a*2,c=a*3,l=i-t,u=(n-t)/l,d=u*u,h=d*u,f=e*c,g=f-c,y=-2*h+3*d,m=h-d,p=1-y,x=m-d+u;for(let S=0;S!==a;S++){let _=r[g+S+a],A=r[g+S+o]*l,E=r[f+S+a],b=r[f+S]*l;s[S]=p*_+x*A+y*E+m*b}return s}}var Zv=new Gt;class sm extends ru{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Zv.fromArray(s).normalize().toArray(s),s}}var zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Cr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Lp={9728:Yn,9729:mn,9984:Lo,9985:pr,9986:Ms,9987:Jn},Np={33071:fr,33648:Io,10497:dr},$h={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$v={CUBICSPLINE:void 0,LINEAR:Bo,STEP:nh},Qh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Qv(e){if(e.DefaultMaterial===void 0)e.DefaultMaterial=new Sr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yi});return e.DefaultMaterial}function Ns(e,t,n){for(let i in n.extensions)if(e[i]===void 0)t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=n.extensions[i]}function pi(e,t){if(t.extras!==void 0)if(typeof t.extras==="object")Object.assign(e.userData,t.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras)}function e1(e,t,n){let i=!1,s=!1,r=!1;for(let l=0,u=t.length;l<u;l++){let d=t[l];if(d.POSITION!==void 0)i=!0;if(d.NORMAL!==void 0)s=!0;if(d.COLOR_0!==void 0)r=!0;if(i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(e);let a=[],o=[],c=[];for(let l=0,u=t.length;l<u;l++){let d=t[l];if(i){let h=d.POSITION!==void 0?n.getDependency("accessor",d.POSITION):e.attributes.position;a.push(h)}if(s){let h=d.NORMAL!==void 0?n.getDependency("accessor",d.NORMAL):e.attributes.normal;o.push(h)}if(r){let h=d.COLOR_0!==void 0?n.getDependency("accessor",d.COLOR_0):e.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],h=l[2];if(i)e.morphAttributes.position=u;if(s)e.morphAttributes.normal=d;if(r)e.morphAttributes.color=h;return e.morphTargetsRelative=!0,e})}function t1(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,i=t.weights.length;n<i;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++)e.morphTargetDictionary[n[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function n1(e){let t,n=e.extensions&&e.extensions[bt.KHR_DRACO_MESH_COMPRESSION];if(n)t="draco:"+n.bufferView+":"+n.indices+":"+eu(n.attributes);else t=e.indices+":"+eu(e.attributes)+":"+e.mode;if(e.targets!==void 0)for(let i=0,s=e.targets.length;i<s;i++)t+=":"+eu(e.targets[i]);return t}function eu(e){let t="",n=Object.keys(e).sort();for(let i=0,s=n.length;i<s;i++)t+=n[i]+":"+e[n[i]]+";";return t}function iu(e){switch(e){case Int8Array:return .007874015748031496;case Uint8Array:return .00392156862745098;case Int16Array:return 3051850947599719e-20;case Uint16Array:return 15259021896696422e-21;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function i1(e){if(e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0)return"image/webp";if(e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var s1=new at;class rm{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Jv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let o=a.match(/Version\/(\d+)/);i=n&&o?parseInt(o[1],10):-1,s=a.indexOf("Firefox")>-1,r=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||n&&i<17||s&&r<98)this.textureLoader=new Mr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);else this.textureLoader=new uc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ta(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),this.options.withCredentials||this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return Ns(s,a,i),pi(a,i),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(a)})).then(function(){for(let o of a.scenes)o.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i].joints;for(let a=0,o=r.length;a<o;a++)e[r[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let r=e[i];if(r.mesh!==void 0){if(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0)n[r.mesh].isSkinnedMesh=!0}if(r.camera!==void 0)this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){if(t===void 0)return;if(e.refs[t]===void 0)e.refs[t]=e.uses[t]=0;e.refs[t]++}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(r,a)=>{let o=this.associations.get(r);if(o!=null)this.associations.set(a,o);for(let[c,l]of r.children.entries())s(l,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,r){n.load(ss.resolveURL(t.uri,i.path),s,void 0,function(){r(Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let r=$h[i.type],a=Cr[i.componentType],o=i.normalized===!0,c=new a(i.count*r);return Promise.resolve(new jt(c,r,o))}let s=[];if(i.bufferView!==void 0)s.push(this.getDependency("bufferView",i.bufferView));else s.push(null);if(i.sparse!==void 0)s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView));return Promise.all(s).then(function(r){let a=r[0],o=$h[i.type],c=Cr[i.componentType],l=c.BYTES_PER_ELEMENT,u=l*o,d=i.byteOffset||0,h=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,f=i.normalized===!0,g,y;if(h&&h!==u){let m=Math.floor(d/h),p="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,x=t.cache.get(p);if(!x)g=new c(a,m*h,i.count*h/l),x=new br(g,h/l),t.cache.add(p,x);y=new ji(x,o,d%h/l,f)}else{if(a===null)g=new c(i.count*o);else g=new c(a,d,i.count*o);y=new jt(g,o,f)}if(i.sparse!==void 0){let m=$h.SCALAR,p=Cr[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,S=i.sparse.values.byteOffset||0,_=new p(r[1],x,i.sparse.count*m),A=new c(r[2],S,i.sparse.count*o);if(a!==null)y=new jt(y.array.slice(),y.itemSize,y.normalized);y.normalized=!1;for(let E=0,b=_.length;E<b;E++){let v=_[E];if(y.setX(v,A[E*o]),o>=2)y.setY(v,A[E*o+1]);if(o>=3)y.setZ(v,A[E*o+2]);if(o>=4)y.setW(v,A[E*o+3]);if(o>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=f}return y})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s],a=this.textureLoader;if(r.uri){let o=n.manager.getHandler(r.uri);if(o!==null)a=o}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,r=s.textures[e],a=s.images[t],o=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,n).then(function(l){if(l.flipY=!1,l.name=r.name||a.name||"",l.name===""&&typeof a.uri==="string"&&a.uri.startsWith("data:image/")===!1)l.name=a.uri;let d=(s.samplers||{})[r.sampler]||{};return l.magFilter=Lp[d.magFilter]||mn,l.minFilter=Lp[d.minFilter]||Jn,l.wrapS=Np[d.wrapS]||dr,l.wrapT=Np[d.wrapT]||dr,l.generateMipmaps=!l.isCompressedTexture&&l.minFilter!==Yn&&l.minFilter!==mn,i.associations.set(l,{textures:e}),l}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then((d)=>d.clone());let r=i.images[e],a=self.URL||self.webkitURL,o=r.uri||"",c=!1,l;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(d){return new Promise(function(h,f){t.parse(d,h,f)})});else{if(r.bufferView!==void 0)o=n.getDependency("bufferView",r.bufferView).then(function(d){c=!0;let h=new Blob([d],{type:r.mimeType});return o=a.createObjectURL(h),o});else if(r.uri===void 0)throw Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");l=Promise.resolve(o).then(function(d){return new Promise(function(h,f){let g=h;if(t.isImageBitmapLoader===!0)g=function(y){let m=new Ht(y);m.needsUpdate=!0,h(m)};t.load(ss.resolveURL(d,s.path),g,void 0,f)})})}let u=l.then(function(d){if(c===!0)a.revokeObjectURL(o);return pi(d,r),d.userData.mimeType=r.mimeType||i1(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0)r=r.clone(),r.channel=n.texCoord;if(s.extensions[bt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[bt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let o=s.associations.get(r);r=s.extensions[bt.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),s.associations.set(r,o)}}if(i!==void 0)r.colorSpace=i;return e[t]=r,r})}assignFinalMaterial(e){let{geometry:t,material:n}=e,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,o=this.cache.get(a);if(!o)o=new va,Mn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(a,o);n=o}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,o=this.cache.get(a);if(!o)o=new _a,Mn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(a,o);n=o}if(i||s||r){let a="ClonedMaterial:"+n.uuid+":";if(i)a+="derivative-tangents:";if(s)a+="vertex-colors:";if(r)a+="flat-shading:";let o=this.cache.get(a);if(!o){if(o=n.clone(),s)o.vertexColors=!0;if(r)o.flatShading=!0;if(i){if(o.normalScale)o.normalScale.y*=-1;if(o.clearcoatNormalScale)o.clearcoatNormalScale.y*=-1}this.cache.add(a,o),this.associations.set(o,this.associations.get(n))}n=o}e.material=n}getMaterialType(){return Sr}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],r,a={},o=s.extensions||{},c=[];if(o[bt.KHR_MATERIALS_UNLIT]){let u=i[bt.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new Ye(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Pn),a.opacity=d[3]}if(u.baseColorTexture!==void 0)c.push(t.assignTexture(a,"map",u.baseColorTexture,ci));if(a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0)c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture));r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}if(s.doubleSided===!0)a.side=Wt;let l=s.alphaMode||Qh.OPAQUE;if(l===Qh.BLEND)a.transparent=!0,a.depthWrite=!1;else if(a.transparent=!1,l===Qh.MASK)a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5;if(s.normalTexture!==void 0&&r!==Qn){if(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Ee(1,1),s.normalTexture.scale!==void 0){let u=s.normalTexture.scale;a.normalScale.set(u,u)}}if(s.occlusionTexture!==void 0&&r!==Qn){if(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0)a.aoMapIntensity=s.occlusionTexture.strength}if(s.emissiveFactor!==void 0&&r!==Qn){let u=s.emissiveFactor;a.emissive=new Ye().setRGB(u[0],u[1],u[2],Pn)}if(s.emissiveTexture!==void 0&&r!==Qn)c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,ci));return Promise.all(c).then(function(){let u=new r(a);if(s.name)u.name=s.name;if(pi(u,s),t.associations.set(u,{materials:e}),s.extensions)Ns(i,u,s);return u})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");if(t in this.nodeNamesUsed)return t+"_"+ ++this.nodeNamesUsed[t];else return this.nodeNamesUsed[t]=0,t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[bt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(o){return Dp(o,a,t)})}let r=[];for(let a=0,o=e.length;a<o;a++){let c=e[a],l=n1(c),u=i[l];if(u)r.push(u.promise);else{let d;if(c.extensions&&c.extensions[bt.KHR_DRACO_MESH_COMPRESSION])d=s(c);else d=Dp(new wt,c,t);if(c.mode===zn.TRIANGLE_STRIP)d=d.then((h)=>Zh(h,da));else if(c.mode===zn.TRIANGLE_FAN)d=d.then((h)=>Zh(h,gr));i[l]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],r=s.primitives,a=[];for(let o=0,c=r.length;o<c;o++){let l=r[o].material===void 0?Qv(this.cache):this.getDependency("material",r[o].material);a.push(l)}return a.push(t.loadGeometries(r)),Promise.all(a).then(async function(o){let c=o.slice(0,o.length-1),l=o[o.length-1],u=[];for(let h=0,f=l.length;h<f;h++){let g=l[h],y=r[h],m,p=c[h];if(y.mode===zn.TRIANGLES||y.mode===zn.TRIANGLE_STRIP||y.mode===zn.TRIANGLE_FAN||y.mode===void 0){let x=s.isSkinnedMesh===!0,S=g.hasAttribute("skinIndex")&&g.hasAttribute("skinWeight");if(x&&S===!1)console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.");if(m=x&&S?new _r(g,p):new At(g,p),m.isSkinnedMesh===!0)m.normalizeSkinWeights()}else if(y.mode===zn.LINES)m=new jo(g,p);else if(y.mode===zn.LINE_STRIP)m=new vr(g,p);else if(y.mode===zn.LINE_LOOP)m=new Yo(g,p);else if(y.mode===zn.POINTS)m=new $i(g,p);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);if(Object.keys(m.geometry.morphAttributes).length>0)t1(m,s);if(m.name=t.createUniqueName(s.name||"mesh_"+e),pi(m,s),y.extensions)Ns(i,m,y);t.assignFinalMaterial(m),u.push(m)}for(let h=0,f=u.length;h<f;h++)t.associations.set(u[h],{meshes:e,primitives:h});if(u.length===1){if(s.extensions)Ns(i,u[0],s);return u[0]}let d=new Ot;if(s.extensions)Ns(i,d,s);t.associations.set(d,{meshes:e});for(let h=0,f=u.length;h<f;h++)d.add(u[h]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(n.type==="perspective")t=new cn(In.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6);else if(n.type==="orthographic")t=new wr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar);if(n.name)t.name=this.createUniqueName(n.name);return pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));if(t.inverseBindMatrices!==void 0)n.push(this.getDependency("accessor",t.inverseBindMatrices));else n.push(null);return Promise.all(n).then(function(i){let s=i.pop(),r=i,a=[],o=[];for(let c=0,l=r.length;c<l;c++){let u=r[c];if(u){a.push(u);let d=new at;if(s!==null)d.fromArray(s.array,c*16);o.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new xa(a,o)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,r=[],a=[],o=[],c=[],l=[];for(let u=0,d=i.channels.length;u<d;u++){let h=i.channels[u],f=i.samplers[h.sampler],g=h.target,y=g.node,m=i.parameters!==void 0?i.parameters[f.input]:f.input,p=i.parameters!==void 0?i.parameters[f.output]:f.output;if(g.node===void 0)continue;r.push(this.getDependency("node",y)),a.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",p)),c.push(f),l.push(g)}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l)]).then(function(u){let d=u[0],h=u[1],f=u[2],g=u[3],y=u[4],m=[];for(let x=0,S=d.length;x<S;x++){let _=d[x],A=h[x],E=f[x],b=g[x],v=y[x];if(_===void 0)continue;if(_.updateMatrix)_.updateMatrix();let P=n._createAnimationTracks(_,A,E,b,v);if(P)for(let B=0;B<P.length;B++)m.push(P[B])}let p=new cr(s,void 0,m);return pi(p,i),p})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];if(i.mesh===void 0)return null;return n.getDependency("mesh",i.mesh).then(function(s){let r=n._getNodeRef(n.meshCache,i.mesh,s);if(i.weights!==void 0)r.traverse(function(a){if(!a.isMesh)return;for(let o=0,c=i.weights.length;o<c;o++)a.morphTargetInfluences[o]=i.weights[o]});return r})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),r=[],a=i.children||[];for(let c=0,l=a.length;c<l;c++)r.push(n.getDependency("node",a[c]));let o=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),o]).then(function(c){let l=c[0],u=c[1],d=c[2];if(d!==null)l.traverse(function(h){if(!h.isSkinnedMesh)return;h.bind(d,s1)});for(let h=0,f=u.length;h<f;h++)l.add(u[h]);if(l.userData.pivot!==void 0&&u.length>0){let h=l.userData.pivot,f=u[0];l.pivot=new H().fromArray(h),l.position.x-=h[0],l.position.y-=h[1],l.position.z-=h[2],f.position.set(0,0,0),delete l.userData.pivot}return l})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],r=s.name?i.createUniqueName(s.name):"",a=[],o=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});if(o)a.push(o);if(s.camera!==void 0)a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)}));return i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let l;if(s.isBone===!0)l=new ga;else if(c.length>1)l=new Ot;else if(c.length===1)l=c[0];else l=new Tt;if(l!==c[0])for(let u=0,d=c.length;u<d;u++)l.add(c[u]);if(s.name)l.userData.name=s.name,l.name=r;if(pi(l,s),s.extensions)Ns(n,l,s);if(s.matrix!==void 0){let u=new at;u.fromArray(s.matrix),l.applyMatrix4(u)}else{if(s.translation!==void 0)l.position.fromArray(s.translation);if(s.rotation!==void 0)l.quaternion.fromArray(s.rotation);if(s.scale!==void 0)l.scale.fromArray(s.scale)}if(!i.associations.has(l))i.associations.set(l,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(l);i.associations.set(l,{...u})}return i.associations.get(l).nodes=e,l}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Ot;if(n.name)s.name=i.createUniqueName(n.name);if(pi(s,n),n.extensions)Ns(t,s,n);let r=n.nodes||[],a=[];for(let o=0,c=r.length;o<c;o++)a.push(i.getDependency("node",r[o]));return Promise.all(a).then(function(o){for(let l=0,u=o.length;l<u;l++){let d=o[l];if(d.parent!==null)s.add(Cp(d));else s.add(d)}let c=(l)=>{let u=new Map;for(let[d,h]of i.associations)if(d instanceof Mn||d instanceof Ht)u.set(d,h);return l.traverse((d)=>{let h=i.associations.get(d);if(h!=null)u.set(d,h)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let r=[],a=e.name?e.name:e.uuid,o=[];function c(h){if(h.morphTargetInfluences)o.push(h.name?h.name:h.uuid)}if(rs[s.path]===rs.weights){if(c(e),e.isGroup)e.children.forEach(c)}else o.push(a);let l;switch(rs[s.path]){case rs.weights:l=ts;break;case rs.rotation:l=ns;break;case rs.translation:case rs.scale:l=Ps;break;default:switch(n.itemSize){case 1:l=ts;break;case 2:case 3:default:l=Ps;break}break}let u=i.interpolation!==void 0?$v[i.interpolation]:Bo,d=this._getArrayFromAccessor(n);for(let h=0,f=o.length;h<f;h++){let g=new l(o[h]+"."+rs[s.path],t.array,d,u);if(i.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(g);r.push(g)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=iu(t.constructor),i=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){return new(this instanceof ns?sm:ru)(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function r1(e,t,n){let i=t.attributes,s=new kn;if(i.POSITION!==void 0){let o=n.json.accessors[i.POSITION],{min:c,max:l}=o;if(c!==void 0&&l!==void 0){if(s.set(new H(c[0],c[1],c[2]),new H(l[0],l[1],l[2])),o.normalized){let u=iu(Cr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let o=new H,c=new H;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let h=n.json.accessors[d.POSITION],{min:f,max:g}=h;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let y=iu(Cr[h.componentType]);c.multiplyScalar(y)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}e.boundingBox=s;let a=new gn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,e.boundingSphere=a}function Dp(e,t,n){let i=t.attributes,s=[];function r(a,o){return n.getDependency("accessor",a).then(function(c){e.setAttribute(o,c)})}for(let a in i){let o=nu[a]||a.toLowerCase();if(o in e.attributes)continue;s.push(r(i[a],o))}if(t.indices!==void 0&&!e.index){let a=n.getDependency("accessor",t.indices).then(function(o){e.setIndex(o)});s.push(a)}if(gt.workingColorSpace!==Pn&&"COLOR_0"in i)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`);return pi(e,t),r1(e,t,n),Promise.all(s).then(function(){return t.targets!==void 0?e1(e,t.targets,n):e})}var am=function(){var e="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",n=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=="object")return{supported:!1};var s=WebAssembly.validate(n)?o(t):o(e),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){var x=new Uint8Array(p.length);for(var S=0;S<p.length;++S){var _=p.charCodeAt(S);x[S]=_>96?_-97:_>64?_-39:_+4}var A=0;for(var S=0;S<p.length;++S)x[A++]=x[S]<60?i[x[S]]:(x[S]-60)*64+x[++S];return x.buffer.slice(0,A)}function c(p,x,S,_,A,E,b){var v=p.exports.sbrk,P=_+3&-4,B=v(P*A),L=v(E.length),O=new Uint8Array(p.exports.memory.buffer);O.set(E,L);var U=x(B,_,A,L,E.length);if(U==0&&b)b(B,P,A);if(S.set(O.subarray(B,B+_*A)),v(B-v(0)),U!=0)throw Error("Malformed buffer data: "+U)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],h=0;function f(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(S){var _=S.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function g(p){var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),S=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(S);for(var A=d.length;A<p;++A)d[A]=f(_);for(var A=p;A<d.length;++A)d[A].object.postMessage({});d.length=p,URL.revokeObjectURL(_)}function y(p,x,S,_,A){var E=d[0];for(var b=1;b<d.length;++b)if(d[b].pending<E.pending)E=d[b];return new Promise(function(v,P){var B=new Uint8Array(S),L=++h;E.pending+=p,E.requests[L]={resolve:v,reject:P},E.object.postMessage({id:L,count:p,size:x,source:B,mode:_,filter:A},[B.buffer])})}function m(p){var x=p.data;self.ready.then(function(S){if(!x.id)return self.close();try{var _=new Uint8Array(x.count*x.size);c(S,S.exports[x.mode],_,x.count,x.size,x.source,S.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(A){self.postMessage({id:x.id,count:x.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,x,S,_,A){c(r,r.exports.meshopt_decodeVertexBuffer,p,x,S,_,r.exports[l[A]])},decodeIndexBuffer:function(p,x,S,_){c(r,r.exports.meshopt_decodeIndexBuffer,p,x,S,_)},decodeIndexSequence:function(p,x,S,_){c(r,r.exports.meshopt_decodeIndexSequence,p,x,S,_)},decodeGltfBuffer:function(p,x,S,_,A,E){c(r,r.exports[u[A]],p,x,S,_,r.exports[l[E]])},decodeGltfBufferAsync:function(p,x,S,_,A){if(d.length>0)return y(p,x,S,u[_],l[A]);return a.then(function(){var E=new Uint8Array(p*x);return c(r,r.exports[u[_]],E,p,x,S,r.exports[l[A]]),E})}}}();var a1=new su().setMeshoptDecoder(am),{PI:o1,sin:Ds,cos:Sc}=Math,Oi=(e,t,n)=>In.smoothstep(n,e,t),om=new H,_n=(e)=>({value:e});function cm(e,t,n,i){let s={paint:_n(e.map||null),relief:_n(e.normalMap||null),glaze:_n(e.roughnessMap||null),base:_n(e.color.clone()),varnish:_n(e.roughness??.7),scaleN:_n(Math.abs(e.normalScale?.x??1)),hasMap:_n(!!e.map),hasNormal:_n(!!e.normalMap),hasORM:_n(!!e.roughnessMap),emit:_n(e.emissive.clone().multiplyScalar(e.emissiveIntensity)),blend:t,far:_n(n),glow:i,clear:_n(e.transparent)};return new Dt({side:Wt,uniforms:s,vertexColors:!0,transparent:e.transparent,depthWrite:e.depthWrite,vertexShader:`
 #include <common>
 #include <skinning_pars_vertex>
 varying vec2 tc;varying vec3 dye,norm,point;
 void main(){
  vec3 transformed=position,objectNormal=normal;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  tc=uv;dye=color.rgb;
  #ifdef USE_INSTANCING_COLOR
   dye*=instanceColor;
  #endif
  #ifdef USE_INSTANCING
   objectNormal=mat3(instanceMatrix)*objectNormal;transformed=(instanceMatrix*vec4(transformed,1.)).xyz;
  #endif
  norm=normalize(normalMatrix*objectNormal);
  point=(modelViewMatrix*vec4(transformed,1.)).xyz;
  gl_Position=projectionMatrix*vec4(point,1.);
 }`,fragmentShader:`
 uniform sampler2D paint,relief,glaze;
 uniform bool hasMap,hasNormal,hasORM,far,clear;
 uniform float varnish,blend,glow,scaleN;
 uniform vec3 base,emit;
 varying vec2 tc;varying vec3 dye,norm,point;
 void main(){
  // Complementary screen-door coverage. Near and far animate from the same clock.
  if(blend>0. && blend<1.){
   float sampleAt=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
   if(far==(sampleAt<blend)) discard;
  }
  vec3 n=normalize(norm)*(gl_FrontFacing?1.:-1.);
  if(hasNormal){
   vec3 tangent=texture2D(relief,tc).xyz*2.-1.;
   vec3 d1=cross(dFdy(point),n),d2=cross(n,dFdx(point));
   vec2 u=dFdx(tc),w=dFdy(tc);
   vec3 t=d1*u.x+d2*w.x,b=d1*u.y+d2*w.y;
   float k=inversesqrt(max(1.e-14,max(dot(t,t),dot(b,b))));
   n=normalize(n*tangent.z+(t*tangent.x+b*tangent.y)*k*scaleN*.66);
  }
  vec3 color=base*dye;
  float see=1.;
  if(hasMap){vec4 dab=texture2D(paint,tc);color*=dab.rgb;if(clear)see=dab.a;}
  vec2 orm=hasORM?texture2D(glaze,tc).rg:vec2(1.,varnish);
  float rough=orm.g;
  vec3 eye=normalize(-point),ray=reflect(-eye,n);
  vec3 key=normalize(vec3(-.69,.99,.78));
  float lit=smoothstep(-.44,1.,dot(n,key)),side=max(0.,dot(n,normalize(vec3(.48,.69,-.8))));
  float edge=pow(1.-clamp(dot(n,eye),0.,1.),3.);
  vec3 sky=mix(vec3(.227,.168,.247),vec3(.31,.44,.74),n.y*.5+.5);
  vec3 light=sky+vec3(1.47,1.12,.80)*lit+vec3(1.48,1.,.51)*side;
  vec3 c=color*light*orm.x+emit;
  float spec=pow(max(0.,dot(ray,key)),mix(85.,4.,rough));
  c+=vec3(1.,.91,.73)*(spec*(1.-rough)*.31+edge*(.055+.58*side));
  c+=vec3(.67,.79,1.)*pow(max(0.,dot(ray,normalize(vec3(.81,.24,.63)))),36.)*(1.-rough)*.29;
  c+=glow*vec3(1.,.38,.023)*smoothstep(.07,.55,color.r);
  float fog=1.-exp(-pow(max(0.,length(point)-38.)*.008,1.76));
  c=mix(c,vec3(.81,.496,.378),fog);
  gl_FragColor=vec4(c,see);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`})}async function c1(e,t){let n=await fetch("./"+e+".glb.gz?v=12");if(!n.ok)throw Error(e+" "+n.status);let i=await n.arrayBuffer();if(new Uint8Array(i)[0]===31)i=await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return await t?.(),a1.parseAsync(i,"")}var l1=_n(0);async function au(e,t,n){let i=await c1(e+(t?"-far":""),n),s=i.scene,r=(h)=>s.getObjectByName(h),a=new dc(s),o=_n(1),c=_n(0),l=new Set,u=new Map;for(let h of i.animations)a.clipAction(h).play();if(e==="budgie")r("CoinTrail").removeFromParent(),r("Courier").parent.position.set(0,0,0);if(e==="pony")s.position.set(43.14,10.06,-140.25),s.scale.setScalar(3.24);if(e==="sudoku")s.position.set(22,2.88,-116),s.scale.setScalar(5.967);let d=r("MissingFive");return s.traverse((h)=>{if(!h.isMesh)return;let f=h.material;for(let g of[f.map,f.normalMap,f.roughnessMap])if(g)g.anisotropy=4,l.add(g);if(h.parent===d){h.material=cm(f,o,t,c);return}if(!u.has(f))u.set(f,cm(f,o,t,l1));h.material=u.get(f)}),{root:s,find:r,mixer:a,glow:c,blend:o,textures:l}}function Ua(e,t,n,i,s,r,a=.48){let o=new Dt({transparent:!0,depthWrite:!1,uniforms:{density:_n(a)},vertexShader:"varying vec2 p; void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p; uniform float density; void main(){float a=max(0.,1.-dot(p,p));gl_FragColor=vec4(.134,.087,.197,a*a*density);}"}),c=new At(new Ni(s,r),o);return c.rotation.x=-o1/2,c.position.set(t,n,i),e.add(c),c}function h1(e){let t=new Ot;e.add(t),t.position.set(43.14,10.06,-140.25),t.scale.setScalar(3.24),Ua(t,-.028,.105,0,1.46,.75,.49);for(let[l,u]of[[.035,.12],[-.11,-.05],[-.26,-.22]])Ua(t,l,.106,u,.361,.33,.79);Ua(t,0,-.002,0,2.7,2.71,.6);let n=new Ot;e.add(n),n.position.set(22,2.88,-116),n.scale.setScalar(5.967);for(let l of[-1,1])for(let u of[-.61,.75])Ua(n,l*1.36,.375,u,.67,.67,.72);let i=new Xo(new ma({color:16756007,transparent:!0,depthWrite:!1,blending:ca})),s=document.createElement("canvas");s.width=s.height=64;let r=s.getContext("2d"),a=r.createRadialGradient(32,32,1,32,32,32);a.addColorStop(0,"#fff"),a.addColorStop(.42,"#ffffff6b"),a.addColorStop(1,"#ffffff00"),r.fillStyle=a,r.fillRect(0,0,64,64),i.material.map=new Zo(s),e.add(i);let o=i.clone();o.material=i.material.clone(),o.position.set(22,7.77,-115.28),o.scale.setScalar(4.44),e.add(o);let c=Ua(n,0,.683,.102,.456,.456,.68);return c.rotation.x+=.277,(l,u)=>{if(t.visible=l>1.3,n.visible=l>.88&&l<2.66,o.visible=i.visible=!!u&&n.visible,!i.visible)return;let d=u.find("MissingFive");d.localToWorld(om.set(0,.039,0)),i.position.copy(om),i.position.y-=.53,i.position.z-=.33;let h=d.position.y;i.scale.setScalar(5.8+h*2.35),i.material.opacity=.23+.127*u.glow.value,o.material.opacity=.49+.23*h,c.material.uniforms.density.value=.66-.42*h}}var lm=[-1,0,1].flatMap((e)=>[-1,0,1].flatMap((t)=>[-1,0,1].map((n)=>new H(e,t,n)))).filter((e)=>e.lengthSq());function u1(e){let t=[],n=new H;e.root.updateMatrixWorld(!0);for(let i of["WingL","WingR","Tail","Head","Letter"]){let s=e.find(i),r=s.matrixWorld.clone().invert(),a=lm.map(()=>[-1/0,new H]);s.traverse((o)=>{if(!o.isMesh)return;let c=o.geometry.attributes.position,l=r.clone().multiply(o.matrixWorld);for(let u=0;u<c.count;u+=2)n.fromBufferAttribute(c,u).applyMatrix4(l),lm.forEach((d,h)=>{let f=n.dot(d);if(f>a[h][0])a[h][0]=f,a[h][1].copy(n)})});for(let o of a)t.push([s,o[1]])}return t}var d1=new H,f1=new Gt;function p1(e,t,n){let i=Math.tan(e.fov*Math.PI/360)*.946,s=i*e.aspect,r=-1/0,a=1/0,o=-1/0,c=1/0;t.updateMatrixWorld(!0);for(let[u,d]of n){let h=d1.copy(d).applyMatrix4(u.matrixWorld).applyMatrix4(e.matrixWorldInverse);r=Math.max(r,s*h.z-h.x),a=Math.min(a,-s*h.z-h.x),o=Math.max(o,i*h.z-h.y),c=Math.min(c,-i*h.z-h.y)}let l=Math.max(0,(r-a)/(2*s),(o-c)/(2*i));t.position.x+=Math.max(r-l*s,Math.min(0,a+l*s)),t.position.y+=Math.max(o-l*i,Math.min(0,c+l*i)),t.position.z-=l}function m1(e,t,n,i){let s=new Ot;t.add(s);let r=new gn(new H(22,5,-116),15),a=new gn(new H(43.14,12.88,-140.25),5.6),o={budgie:!0,sudoku:!0,pony:!0},c={budgie:{},sudoku:{},pony:{}};function l(h,f,g){if(h==="budgie")f.tips=u1(f);f.born=performance.now(),c[h][g?"far":"near"]=f,f.root.visible=!1,(h==="budgie"?s:e).add(f.root),n()}function u(h,f,g,y){let m=c[h];if(!m.near)f=0;if(!m.far)f=1;if(m.near&&m.far){let p=m.near.born>m.far.born?m.near:m.far,x=Oi(0,320,performance.now()-p.born);if(f=p===m.near?f*x:1-(1-f)*x,x<1)requestAnimationFrame(n)}for(let p of[m.near,m.far]){if(!p)continue;if(p.root.visible=o[h]&&(p===m.near?f>0:f<1),p.root.visible)p.blend.value=f,p.mixer.setTime(g),y(p)}return f>0?m.near:m.far}function d(h,f,g,y,m,p,x,S,_){o.pony=_.intersectsSphere(a),o.sudoku=_.intersectsSphere(r);let A=1-Oi(.09,.56,h),E=u("budgie",Math.max(S,Oi(.39,.575,y)),g,(v)=>{let P=v.find("Courier"),B=v.find("Head"),L=v.find("Letter"),O=Oi(-.32,.81,Sc(p));P.rotation.set(-.06-.231*O,.676*O,.015,"YXZ"),B.rotation.set(.16*O,-.578*O-.205*A+.082*Ds(g*1.6),.155*O+.061*Ds(g*1.87),"YXZ");let U=v.find("Tail");U.rotation.x=-.267+.048*(1-Sc(2*g*Math.PI));let M=Ds(g*7.64)*(.094+.403*(.5+.5*Sc(g*2.35))**2);for(let D of[-1,1])v.find(D===1?"WingR":"WingL").rotation.set(.153*O+.249*(1-O),-.518*O-.035*(1-O),-.085*O+D*(M*(1-.59*A)-.285*A-.136*(1-O)),"YXZ");L.position.set(.209-m*(x?1.06:.48),-.29-m*.668,.733+m*1.26),L.rotation.set(-.21+.047*Ds(g*3.25),.087-.21*m,-.117-.126*m+.028*Ds(g*2.9)),L.scale.setScalar(.883+(x?.457:.654)*m)});p1(t,s,E.tips);let b=u("sudoku",1-Oi(.245,.43,Math.abs(f-2)),g,(v)=>{let P=v.find("MissingFive"),B=P.position.y;P.quaternion.slerp(f1,1-Oi(.11,.29,B)),P.scale.setScalar(1+Oi(.11,.85,B)*.49),P.position.z=-(x?1.47:1.236)*Oi(.11,.843,B),v.glow.value=.68+.62*Math.exp(-B*4.8)+.12*Ds(3*g)});u("pony",1-Oi(.25,.455,Math.abs(f-3)),g,(v)=>{for(let P of[-1,1]){let B=v.find("Ear"+P);B.rotation.z=-P*(.44+.29*Ds(g*16)*Math.pow(.5+.5*Sc(g*2+P),14))}}),i(f,o.sudoku?b:null)}return{courier:s,run:d,add:l,sets:c}}async function hm(e,t,n,i,s){let{courier:r,run:a,add:o,sets:c}=m1(t,n,i,h1(t)),u=window.innerWidth/window.innerHeight>.62?[["budgie",!1],["sudoku",!0],["pony",!0]]:[["budgie",!1]];await Promise.all(u.map(async([x,S])=>o(x,await au(x,S),S)));let d=()=>new Promise((x)=>requestAnimationFrame(x));async function h(){let x=performance.now();while(document.body.classList.contains("in-flight")&&performance.now()-x<4200)await d()}async function f(){await new Promise((x)=>requestAnimationFrame(()=>"requestIdleCallback"in window?requestIdleCallback(x,{timeout:160}):setTimeout(x,16))),await h()}async function g(x){let S=[];x.traverse((_)=>{if(_.isMesh||_.isPoints)S.push(_)});while(S.length){await h();let _=new Ot,A=new Map,E=new Set;t.traverseVisible((v)=>E.add(v.geometry));let b=0;while(S.length&&(!b||b+S[0].geometry.attributes.position.count<9e3)){let v=S.shift(),P=v.geometry;if(A.has(P)||E.has(P))continue;b+=P.attributes.position.count,A.set(P,P.drawRange.count),P.drawRange.count=0;let B=v.isPoints?new $i(P,v.material):v.isInstancedMesh?new hi(P,v.material,0):v.isSkinnedMesh?new _r(P,v.material):new At(P,v.material);if(v.isSkinnedMesh)B.bind(v.skeleton,v.bindMatrix);if(v.isInstancedMesh)Object.assign(B,{count:v.count,instanceMatrix:v.instanceMatrix,instanceColor:v.instanceColor});B.frustumCulled=!1,_.add(B)}t.add(_),i();try{await new Promise((v)=>requestAnimationFrame(v))}finally{t.remove(_);for(let[v,P]of A)v.drawRange.count=P;i()}}}async function y(x,S){let _=await au(x,S,f);await f(),await e.compileAsync(_.root,n,t);for(let A of _.textures){if(!S)await f();e.initTexture(A)}await g(_.root),o(x,_,S)}async function m(){await f(),await g(s.world),await g(s.city);for(let[x,S]of[["sudoku",!0],["pony",!0],["budgie",!0],["sudoku",!1],["pony",!1]]){if(S&&c[x].far)continue;await f();try{await y(x,S)}catch(_){console.warn("Flight detail unavailable",x,_)}}}let p=()=>{let x=s.here(),S=c[x];return S&&!S.far&&!S.near?x:null};do{let x=p();if(x)o(x,await au(x,!0),!0);await e.compileAsync(t,n)}while(p());return requestAnimationFrame(()=>requestAnimationFrame(m)),{courier:r,run:a}}var Oa=new H;function Gn(e,t,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Oa.copy(t),Oa[i]=0,Oa.normalize();let l=.5*a/(a+o),u=1-Oa.angleTo(e)/c;if(Math.sign(Oa[n])===1)return u*l;else return o/(a+o)+l+l*(1-u)}class Mc extends ui{constructor(e=1,t=1,n=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new H,c=new H,l=new H(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,f=u.length/6,g=new H,y=.5/r;for(let m=0,p=0;m<u.length;m+=3,p+=2)switch(o.fromArray(u,m),c.copy(o),c.x-=Math.sign(c.x)*y,c.y-=Math.sign(c.y)*y,c.z-=Math.sign(c.z)*y,c.normalize(),u[m+0]=l.x*Math.sign(o.x)+c.x*s,u[m+1]=l.y*Math.sign(o.y)+c.y*s,u[m+2]=l.z*Math.sign(o.z)+c.z*s,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/f)){case 0:g.set(1,0,0),h[p+0]=Gn(g,c,"z","y",s,n),h[p+1]=1-Gn(g,c,"y","z",s,t);break;case 1:g.set(-1,0,0),h[p+0]=1-Gn(g,c,"z","y",s,n),h[p+1]=1-Gn(g,c,"y","z",s,t);break;case 2:g.set(0,1,0),h[p+0]=1-Gn(g,c,"x","z",s,e),h[p+1]=Gn(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),h[p+0]=1-Gn(g,c,"x","z",s,e),h[p+1]=1-Gn(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),h[p+0]=1-Gn(g,c,"x","y",s,e),h[p+1]=1-Gn(g,c,"y","x",s,t);break;case 5:g.set(0,0,-1),h[p+0]=Gn(g,c,"x","y",s,e),h[p+1]=1-Gn(g,c,"y","x",s,t);break}}static fromJSON(e){return new Mc(e.width,e.height,e.depth,e.segments,e.radius)}}var{sin:Ft,cos:kt,PI:wc}=Math,as=2*wc;function um(e,t,n){let i=new Ot;e.add(i),i.position.set(0,4.49,-84);let s=new yr([[0,-.116],[.573,-.116],[.601,-.144],[.638,-.167],[.706,-.151],[.732,-.104],[.732,.104],[.706,.151],[.638,.167],[.601,.144],[.573,.116],[0,.116]].map(([U,M])=>new Ee(U,M)),48).rotateX(wc/2),r=new Dt({vertexShader:`
 varying vec3 normalV,pt;varying vec2 tc;
 void main(){normalV=normalMatrix*mat3(instanceMatrix)*normal;pt=(modelViewMatrix*instanceMatrix*vec4(position,1.)).xyz;tc=uv;gl_Position=projectionMatrix*vec4(pt,1.);}
 `,fragmentShader:`varying vec3 normalV,pt;varying vec2 tc;
 void main(){
  vec3 n=normalize(normalV),r=reflect(normalize(pt),n);
  float q=r.y+.25*r.x, shine=.5+.5*sin(q*6.+1.2);
  vec3 c=mix(vec3(.82,.266,.018),vec3(1.,.823,.265),shine*.77+.23*n.y);
  c+=vec3(.29,.34,.28)*smoothstep(.796,1.,shine);
  if(abs(tc.y-.5)>.391)c=mix(vec3(.945,.43,.031),vec3(1.,.86,.358),smoothstep(-.72,.92,r.y+r.x*.44+.38*cos(6.283*tc.x)));
  if(abs(tc.y-.5)<.065)c*=.72+.16*sin(tc.x*345.)+.082*sin(q*5.);
  c=mix(c,vec3(1.,.779,.586),smoothstep(27.,125.,-pt.z)*.74);
  gl_FragColor=vec4(c,1.);
 }`}),a=new hi(s,r,13),o=[];i.add(a);for(let U=0;U<13;U++){let M=U*as/13,D=new Tt;D.position.set(3.84*kt(M),3.84*Ft(M),-1.17*Ft(2*M)),o.push(D)}let c=[];for(let U=0;U<13;U++){let M=U*as/13,D=3.84*kt(M),R=-84-1.17*Ft(M*2);for(let C=0;C<8;C++){let ee=.14+.46*(.5+.5*kt(U*13+C*4.9));c.push(new Ni(ee,.025+.016*(C%3)).rotateX(-wc/2).translate(D+.27*Ft(C+U*4),-.131,R+.254*C))}}e.add(new At(Jh(c),new Qn({color:16768389,toneMapped:!1})));let l=new Ot,u=new Ot;e.add(l,u),l.position.set(43.14,10.06,-140.25),u.position.set(22,0,-116);let d=213,h=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,f=new Dt({vertexColors:!0,side:Wt,uniforms:{atlas:{value:t}},vertexShader:`
  varying vec3 ink;varying vec3 local;varying float depth;
  void main(){
   vec4 p=modelViewMatrix*vec4(position,1.);
   local=position;ink=color;depth=length(p.xyz);
   gl_Position=projectionMatrix*p;
  }`,fragmentShader:`
  varying vec3 ink;varying vec3 local;varying float depth;
  uniform sampler2D atlas;
  void main(){
   vec2 st=local.xz*.281+local.y*vec2(.073,.257);
   vec3 stroke=texture2D(atlas,vec2(.252,.505)+fract(st)*vec2(.245,.49)).rgb;
   vec3 c=ink*(.675+.495*stroke);
   if(local.y<-.31)c*=vec3(.56,.77,.89)+.58*stroke;
   float air=smoothstep(27.,159.,depth);
   gl_FragColor=vec4(mix(c,vec3(.69,.46,.39),air*.67),1.);
   #include <colorspace_fragment>
  }`}),g=[];function y(U,M){let D=U.attributes.position,R=U.attributes.normal,C=new Float32Array(D.count*3),ee=new Ye(M);for(let z=0;z<D.count;z++){let X=.66+.155*R.getZ(z)+.54*R.getY(z)-.25*R.getX(z);C[z*3]=ee.r*X,C[z*3+1]=ee.g*(.07+X*.88),C[z*3+2]=ee.b*(.35+X*.57)}U.setAttribute("color",new jt(C,3)),g.push(U.index?U.toNonIndexed():U)}function m(U){let M=new At(Jh(g),f);U.add(M),g.length=0}let p=[15911062,16767143,16106897,16768688];function x(U,M,D,R,C,ee,z=0,X=.047){y(new Mc(U,M,D,1,X).rotateY(z).translate(R,C,ee),p[Math.floor(h()*4)])}for(let U=0;U<3;U++)for(let M=0;M<8;M++){let D=(M-3.5)*2.29;for(let R of[-1,1])x(2.269,.954,1.14,D,U*.97+.455,R*9.14),x(2.164,.954,.88,R*8.81,U*.97+.455,(M-3.5)*2.183,wc/2)}y(new ui(17.78,3.02,18.55).translate(0,1.36,0),12160360),m(u),y(new Es(10.94,15.92,10.24,64).translate(0,-5.18,0),2446153);let S=[13889786,16770723,12248557,15135950,16773335];for(let U=0;U<3;U++)for(let M=0;M<31;M++){let D=as*(M+.491*U)/31,R=12.02+U*1.52+h()*.63,C=2.06+h()*.69,ee=4.16+h()*1.08,z=(h()-.5)*.064;n(Ft(D+z)*R,-2.36-U*3.47+h()*.65,kt(D+z)*R,ee,C,S[(M+U*3)%5])}y(new Es(10.98,10.98,.16,64).translate(0,-.081,0),15911315);for(let U=0;U<28;U++){let M=as*U/28;if(x(2.364,.59,.79,10.75*Ft(M),.13,10.75*kt(M),M),x(2.373,.18,.91,10.75*Ft(M),.48,10.75*kt(M),M),U%3===0)y(new Es(.49,.53,1.31,18).translate(10.72*Ft(M),.646,10.72*kt(M)),16768697)}m(l);let _=[],A=[],E=[],b=[];function v(U,M,D,R,C){for(let ee=0;ee<6;ee++){let z=C+ee*2.39,X=R*(.51+.61*h()),Y=.303*X,oe=_.length/3,j=Ft(z)*X,ce=kt(z)*X,ve=(.16+h()*.65)*X,Te=new Ye().lerpColors(new Ye(2316083),new Ye(12638277),.19+.57*h());P(U,M,D,Te.clone().multiplyScalar(.48)),P(U+j*.44+Y*kt(z),M+ve*.51,D+ce*.44-Y*Ft(z),Te),P(U+j,M+ve,D+ce,Te.clone().multiplyScalar(.84)),P(U+j*.44-Y*kt(z),M+ve*.51,D+ce*.44+Y*Ft(z),Te),P(U+j*.51,M+ve*.66+X*.12,D+ce*.51,Te.clone().multiplyScalar(1.48)),b.push(oe,oe+1,oe+4,oe+1,oe+2,oe+4,oe+2,oe+3,oe+4,oe+3,oe,oe+4)}}function P(U,M,D,R){_.push(U,M,D),A.push(R.r,R.g,R.b)}function B(U,M,D){let R=Math.ceil((D-M)*U*2.7),C=_.length/3,ee=[[-.48,-.02,.16],[-.48,.65,.38],[-.401,.837,.79],[0,.897,1.24],[.401,.837,.93],[.48,.65,.51],[.48,-.02,.13]];for(let z=0;z<=R;z++){let X=M+(D-M)*z/R;for(let[Y,oe,j]of ee)P(Ft(X)*(U+Y),oe,kt(X)*(U+Y),new Ye(7643425).multiplyScalar(j));if(z===0)continue;for(let Y=0;Y<6;Y++){let oe=C+z*7+Y;E.push(oe-7,oe,oe+1,oe-7,oe+1,oe-6)}}for(let z of[M,D]){let X=U*Ft(z),Y=U*kt(z),oe=new yr(ee.slice(3).reverse().map(([j,ce])=>new Ee(j,ce)),16);y(oe.translate(X,0,Y),7578406);for(let j=0;j<21;j++){let ce=j*2.399,ve=.391*Math.sqrt(j/21);v(X+ve*kt(ce),.892-.14*ve,Y+ve*Ft(ce),.137+.045*kt(ce),ce)}for(let j=0;j<19;j++){let ce=j*2.399;v(X+.426*kt(ce),.12+.74*h(),Y+.426*Ft(ce),.219,ce)}}for(let z=0;z<Math.ceil((D-M)*U*113);z++){let X=M+h()*(D-M),Y=h(),oe=h()<.5?-1:1,j=U+oe*Math.min(.467,Y*1.1),ce=.923-Math.max(0,Y-.232)*.22-Math.max(0,Y-.49)*1.162,ve=j*Ft(X),Te=j*kt(X),Ce=.111+h()*.143,Se=Ft(X)*oe*Ce*(1.18-Y),Ze=kt(X)*oe*Ce*(1.18-Y),W=kt(X)*Ce*.58,G=-Ft(X)*Ce*.58,Z=-Y*Ce-.046,F=new Ye().lerpColors(new Ye(1923118),new Ye(12114486),.41+h()*.48-Y*.65),V=_.length/3;P(ve,ce,Te,F.clone().multiplyScalar(.52)),P(ve+Se*.5+W,ce+.43*Z,Te+Ze*.5+G,F),P(ve+Se,ce+Z,Te+Ze,F.clone().multiplyScalar(.65)),P(ve+Se*.5-W,ce+.43*Z,Te+Ze*.5-G,F),P(ve+Se*.53+.044*Ft(X)*oe,ce+.43*Z+.052,Te+Ze*.53+.044*kt(X)*oe,F.clone().multiplyScalar(1.38)),b.push(V,V+1,V+4,V+1,V+2,V+4,V+2,V+3,V+4,V+3,V,V+4)}}for(let U=0;U<3;U++)for(let M=0;M<3;M++){let D=U*.84+M*as/3;B(4.33+2.227*U,D+.149,D+as/3-.148)}for(let U=0;U<27;U++){let M=1.62+h()*2.94,D=11.8+h()*1.7,R=h()*2.51,C=Ft(M)*D,ee=kt(M)*D;n(C,R-.51,ee,3.04,1.46,S[U%5]);for(let z=0;z<19;z++){let X=z*2.399,Y=h()*1.95;v(C+1.09*Ft(X)*Ft(Y),R-.51+1.26*kt(Y),ee+1.09*kt(X)*Ft(Y),.39,X)}}for(let U=0;U<1170;U++){let M=h()*as,D=3.23+h()*6.97,R=D*Ft(M),C=D*kt(M),ee=_.length/3,z=new Ye([14659203,16768936,16773079,12094064][U%4]),X=.016+h()*.099;P(R,.009,C,z),P(R+X,.011,C-.032,z),P(R+X*.39,.009,C+X*.73,z),b.push(ee,ee+1,ee+2)}m(l);let L=new wt;L.setAttribute("position",new ft(_,3)),L.setAttribute("color",new ft(A,3)),L.setIndex([...E,...b]);let O=f.clone();return O.uniforms.atlas.value=t,O.uniforms.coverage={value:1},O.fragmentShader=`uniform float coverage;
`+O.fragmentShader.replace("void main(){",`void main(){
    if(coverage<1. && fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>coverage)discard;`),L.addGroup(0,E.length,0),L.addGroup(E.length,b.length,1),l.add(new At(L,[f,O])),(U,M)=>{if(U<1.53)for(let D=0;D<13;D++){let R=D*as/13;o[D].rotation.set(-.34+.272*Ft(R*2.1+M*.67),.79*kt(3*R+M*.43),R*.92),o[D].updateMatrix(),a.setMatrixAt(D,o[D].matrix)}if(U<1.53)a.instanceMatrix.needsUpdate=!0;O.uniforms.coverage.value=In.smoothstep(U,2.185,2.335)*(1-In.smoothstep(U,3.8,3.98)),L.setDrawRange(0,O.uniforms.coverage.value>0?E.length+b.length:E.length)}}var{sin:Rt,cos:Ut,PI:ka,abs:Fs,pow:dm,exp:os,max:Us,min:ou}=Math,ki=ka*2,Tc=(...e)=>new H(...e);function fm(e,t){let n=new Ot;n.position.set(-11.2,16.9,-39),n.scale.setScalar(.18),n.rotation.y=.18,e.add(n);function i(a){let o=(R,C)=>a?R:C,c=[],l=[],u=[],d=new Dt({side:Wt,uniforms:{atlas:{value:t},amount:{value:0},detail:{value:+a}},vertexShader:`
  attribute vec3 pigment;
  varying vec3 colour,point,normalV,eye;
  void main(){
   vec4 p=modelViewMatrix*vec4(position,1.);
   normalV=normalMatrix*normal;
   point=position;eye=-p.xyz;colour=pigment;
   gl_Position=projectionMatrix*p;
  }`,fragmentShader:`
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
  }`});function h(R){l.push((R>>16)/255,(R>>8&255)/255,(R&255)/255)}function f(R,C,ee,z,X=!0){let Y=c.length/3,oe=C+(X?0:1);for(let j=0;j<=ee;j++)for(let ce=0;ce<oe;ce++){let ve=ce/C,Te=j/ee;if(c.push(...z(ve,Te,j)),h(typeof R==="function"?R(ve,Te):R),j&&ce<C){let Ce=Y+(j-1)*oe+ce,Se=Y+(j-1)*oe+(ce+1)%oe;u.push(Ce,Se,Ce+oe,Ce+oe,Se,Se+oe)}}}function g(R,C,ee,z){f(R,ee,C.length-1,(X,Y,oe)=>{let j=X*ki,[ce,ve,Te,Ce=0,Se=0]=C[oe];return z?z(j,ce,ve,Te,Ce,Se,Y):[Se+Rt(j)*ve,ce,Ce+Ut(j)*Te]})}function y(R,C,ee,z,X,Y,oe,j=0,ce=o(18,9)){f(R,ce,Math.ceil(ce*.56),(ve,Te)=>{let Ce=(Te-.5)*ka,Se=X*Rt(ve*ki)*Ut(Ce),Ze=Y*Rt(Ce);return[C+Se*Ut(j)-Ze*Rt(j),ee+Se*Rt(j)+Ze*Ut(j),z+oe*Ut(ve*ki)*Ut(Ce)]})}function m(R,C,ee,z=o(12,5),X=o(9,5),Y=1){let oe=new Rs(C.map((Te)=>Tc(...Te))),j=oe.getPoints(z),ce=Tc(0,0,1),ve=j.map((Te,Ce)=>{let Se=oe.getTangent(Ce/z),Ze=Tc().crossVectors(ce,Se).normalize();ce=Tc().crossVectors(Se,Ze).normalize();let W=Ce/z*(ee.length-1),G=Math.floor(W);return[Ze,ce,typeof ee==="number"?ee:In.lerp(ee[G],ee[ou(ee.length-1,G+1)],W-G)]});f(R,X,z,(Te,Ce,Se)=>{let[Ze,W,G]=ve[Se];return j[Se].clone().addScaledVector(Ze,G*Ut(ki*Te)).addScaledVector(W,G*Y*Rt(ki*Te)).toArray()})}function p(R,C,ee,z,X=.045){let Y=new Ma(new Sa(C.map((j)=>new Ee(...j))),{depth:z,bevelThickness:X,bevelSize:X,bevelSegments:o(2,1)}),oe=Y.attributes.position;for(let j=0;j<oe.count;j++)u.push(c.length/3),c.push(oe.getX(j),oe.getY(j),oe.getZ(j)+ee),h(R);Y.dispose()}let x=10267067,S=11517386,_=6781589,A=2437961,E=3754084;g(8950438,[[-40,34,32],[-37,34,32],[-36.9,30,29],[-33,30,29],[-32,26,25],[-31,18,18],[-28,17,17],[-4,12,12],[-3.4,11.9,11.9],[-3,9.1,9.1],[-.28,8.52,8.52],[0,8.43,8.43],[0,.01,.01]],o(84,42));for(let[R,C]of[[-37,34],[-33,30],[-31,19],[-4,12.12],[0,8.7]])g(12433074,[[R-.75,C-.28,C-.28],[R-.4,C,C],[R-.11,C,C],[R,C-.18,C-.18],[R,C-1.6,C-1.6]],o(72,36)),g(E,[[R-.9,C-.32,C-.32],[R-.75,C-.27,C-.27]],o(72,36));let v=[[-2.9,-2.81,.16,.41,.07,0,33],[-2.15,-2.35,.17,.5,.16,0,33],[-1.57,-1.62,.089,.37,-.08,0,33],[-1.28,-1.02,.108,.66,.07,0,33],[-.95,-.85,.095,.56,-.11,3,21],[-.81,-.32,.091,.78,.073,0,33],[-.36,-.16,.057,.58,-.021,12,33],[-.216,.066,.136,.91,.112,0,33],[.126,.12,.058,.61,-.089,0,15],[.395,.266,.1,.62,-.079,0,33],[.521,.94,.068,.73,-.016,10,33],[.913,1.05,.146,.65,-.065,0,21],[1.32,1.22,.058,.52,-.082,0,25],[1.65,1.56,.156,.52,.11,0,33],[2.28,2.1,.089,.41,-.09,0,33],[2.67,2.6,.141,.56,.07,0,33]],P=(R,C,ee)=>In.smoothstep(ee,R,C);g(x,[[0,6.69,4.35],[1,6.7,4.33],[5,6.77,4.36],[9,6.81,4.4],[12,6.88,4.45],[14,6.92,4.47],[16,6.97,4.49],[18,6.98,4.49],[20,6.99,4.47],[22,6.95,4.37],[23,6.91,4.31],[24,6.87,4.26],[25,6.8,4.21],[26,6.68,4.15],[27,6.53,4.07],[28,6.34,3.98],[29,6.12,3.8],[30,5.88,3.75],[31,5.63,3.6],[32.6,5.37,3.38]],o(192,72),(R,C,ee,z)=>{let X=dm(C/33,1.36),Y=os(-(((C-14)/6.7)**2)),oe=.12*Ut(5*R+.11*C)+.055*Ut(8*R+.034*C);for(let[ce,ve,Te,Ce,Se,Ze,W]of v){let G=ce+(ve-ce)*X+Se*Y,Z=Fs(R-G-Math.round((R-G)/ki)*ki);if(Z>Te*4)continue;let F=(Ze?P(Ze-4,Ze+5,C):1)*(W<33?1-P(W-5,W+4,C):1),V=Z/(Te*(1.15-.32*X));oe+=Ce*F*(.23*os(-V*V*.17)-1.12*os(-V*V))}oe+=.57*Y*os(-(((Rt(R)+.38)/.36)**2));let j=C-23.55-Fs(Rt(R))*8.43-1.42*Rt(R);return oe+=.41*Ut(j*1.39)*os(-((j/3.3)**2))*Fs(Rt(2*R)),[Rt(R)*(ee+oe)+.115*Y,C,Ut(R)*(z+oe)]});for(let R of[-1,1])f((C,ee)=>ee>.95?E:x,o(80,34),o(20,9),(C,ee)=>{let z=ki*C,X=ou(1,ee*1.085),Y=29.2+3.4*Rt(z)-10*Us(0,-Ut(z))-1.16*Ut(3*z+.68),oe=.52*Ut(5*z+1.85*X)+.31*Ut(9*z-1.42*X),j=(39.02+Rt(z)*1.78)*(1-X)+Y*X+.48*Us(0,(ee-.92)/.08),ce=Rt(X*ka*.72),ve=1-.145*Us(0,(ee-.92)/.08),Te=6.31+.82*(1-X)+Rt(z)*(2.71+.5*ce+oe)*ve+1.44*Us(0,Rt(z))*(1-X),Ce=-.19+Ut(z)*(1.65+2.9*ce+oe)*ve;return[Te*R,j,Ce]}),f((C,ee)=>ee>.95?E:x,o(42,22),o(16,7),(C,ee)=>{let z=ki*C,X=ou(1,ee*1.08),Y=dm(.5-.5*Ut(z),1.2),oe=Rt(14*X+1.6*Y),j=1-.11*Us(0,(ee-.92)/.08),ce=5.1+4.12*X+(1.54+.34*oe)*Ut(z)*j+.39*Y,ve=37.42+2.98*X-Y*(4.78+.61*oe)-.78*Rt(X*ka)+.81*Ut(z)*j,Te=.31+(2.62+.77*Rt(X*ka)+.39*oe)*Rt(z)*j;return[R*ce,ve,Te]}),m(x,[[R*4.86,36,0],[R*8.15,38.04,.25],[R*10.56,40.5,.55],[R*11.87,43.25,1.07],[R*12.98,46.55,1.62]],[2.65,2.27,1.66,1.65,1.04],o(20,9),o(26,12));g(x,[[30.5,5.9,3.91],[31.05,6.05,4.13],[31.7,5.94,4.02],[33,5.91,3.92],[34.6,6.26,4.12],[35.3,6.5,4.28],[36.3,6.94,3.71],[37.51,7.53,3.03],[38.44,6.54,2.46],[38.62,2.39,2.13]],o(112,44),(R,C,ee,z)=>{let X=C-32.62-Fs(Rt(R))*4.32,Y=.165*Ut(R*12+.47*C)+.091*Rt(R*21-.38*C);Y+=.33*Rt(X*2.15)*os(-((X/2.2)**2))*Fs(Rt(R));let oe=os(-(((C-35.23)/1.17)**2+((Fs(Rt(R))-.44)/.28)**2));return[Rt(R)*(ee+Y),C-.81*Ut(R)**2*Us(0,C-37)/2-.67*Rt(R)**2*Us(0,32-C),Ut(R)*(z+Y+.97*oe)]});for(let R of[-1,1])m(S,[[R*6.28,38.04,1.74],[R*4.86,36.99,2.94],[R*3.47,35.27,4.46],[R*2.07,33.15,3.98],[R*1.34,30.81,4.12]],[.05,.22,.33,.23,.04],o(20,8),o(10,6),.58);for(let[R,C,ee]of[[-1.06,.255,-.42],[-.31,.41,-.09],[.44,.21,.23],[.96,.28,.46]])m(S,[[R*.62,38.37,1.87],[R*.87,37.23,3.26],[R+ee*.68,35.6,4.37],[R+ee*.32,33.47,4.22],[R*.93,30.96+.12*Ut(R*2),4.37],[R*.93,30.93+.12*Ut(R*2),4.1]],[C*.32,C*.87,C*.96,C,C*1.14,C*.7],o(17,7),o(9,5),.72);g(x,[[37.42,2.25,2.05],[38.31,1.85,1.88],[39.8,1.66,1.56],[41.45,1.55,1.49]],o(32,14)),g(S,[[40.04,.47,.81,1.05],[40.17,1.08,1.49,.73],[40.59,1.56,1.72,.46],[41,1.71,1.86,.34],[41.81,1.97,1.98,.25],[42.15,2.045,2.01,.22],[42.56,2,1.94,.18],[42.91,2.02,2.02,.16],[43.86,2.04,1.97,.17],[44.58,1.72,1.79,.02],[45.14,.64,1,.04]],o(42,16),(R,C,ee,z,X)=>{let Y=ee*Rt(R),oe=os(-(((Fs(Y)-.85)/.61)**2+((C-42.53)/.36)**2));return[Y,C,X+Ut(R)*(z-.255*oe)+.11*Rt(2*R)**2]}),y(_,0,43.04,-.96,2.26,2.35,1.88),y(x,0,42.6,-2.61,1.77,1.53,1.19),g(S,[[41.5,.19,.19,2.22],[41.65,.43,.43,2.38],[41.86,.34,.45,2.44],[42.41,.227,.28,2.24],[42.97,.27,.25,2.19],[43.23,.32,.11,2.01]],o(18,9)),m(x,[[-.76,41.01,2.073],[-.29,41.11,2.284],[0,41.06,2.29],[.29,41.11,2.284],[.76,41.01,2.073]],[.015,.145,.12,.145,.015]),m(S,[[-.74,41,2.1],[0,40.86,2.26],[.74,41,2.1]],[.015,.144,.015]),m(E,[[-.74,40.99,2.12],[-.24,41,2.39],[0,40.975,2.415],[.24,41,2.39],[.74,40.99,2.12]],[.02,.061,.061,.061,.02]);for(let R of[-1,1]){if(y(x,R*2.03,42.13,-.11,.282,.59,.395,-R*.13),y(x,R*.338,41.69,2.365,.218,.153,.213),a)y(E,R*.29,41.59,2.53,.115,.052,.093);if(y(_,R*.91,42.54,1.91,.73,.318,.24,.055*R),y(S,R*.91,42.48,1.97,.524,.196,.229,.035*R),y(E,R*.89,42.52,2.185,.177,.177,.056),a)y(A,R*.89,42.53,2.21,.082,.103,.059),y(16445913,R*.89+.04,42.59,2.262,.038,.038,.024,0,6),m(x,[[R*.34,42.41,2.07],[R*.91,42.28,2.13],[R*1.52,42.47,1.82]],[.028,.085,.044]);m(E,[[R*.31,42.47,2.1],[R*.78,42.67,2.17],[R*1.14,42.665,2.07],[R*1.58,42.5,1.73]],[.033,.079,.08,.019]),m(x,[[R*.135,42.91,2.18],[R*.91,43.029,2.075],[R*1.68,42.92,1.44]],[.126,.238,.068]);for(let C=0;C<3;C++)m(C===0?x:8557483,[[R*(.035+C*.57),44.03-.17*C,2.06-.18*C],[R*(.56+.51*C),44.71-.49*C,1.76-C*.225],[R*(1.71+C*.206),44.69-.62*C,.85-.05*C],[R*2.11,44.09-.695*C,-.69],[R*1.34,43.37-.636*C,-2.14],[R*.5,42.33-.47*C,-2.95]],[.12,.51,.51,.47,.42,.23],o(20,8),o(10,6));y(x,R*12.98,47.41,1.67,1.34,1.74,1.27)}for(let R=0;R<4;R++)m(S,[[-14.16,46.24+R*.62,1.71],[-13.86,46.34+R*.62,2.83],[-12.52,46.46+R*.62,3.04],[-12.16,46.55+R*.62,2.58]],[.27,.356,.318,.18]);m(_,[[-12.7,48.53,2.24],[-11.97,47.8,2.87],[-12.04,47.29,2.59]],[.31,.375,.235]),g(_,[[44.88,.05,.05,1.92,-13],[45.06,.81,.81,1.92,-13],[45.44,.86,.86,1.92,-13],[45.74,.61,.61,1.92,-13],[49,.65,.65,1.92,-13]],12),g(x,[[48.64,2.11,1.53,1.94,-13],[49.17,2.09,1.51,1.94,-13],[49.55,1.24,.98,1.94,-13],[49.58,.01,.01,1.94,-13]],12);for(let R of[-1,1])for(let C of[-1,1])f(R<0?7701918:12766166,1,2,(ee,z,X)=>[-13+R*ee*[1.05,.97,.002][X],[49.29,61.34,62][X],1.94+C*(1-ee)*[.56,.42,.001][X]],!1);let B=[[0,53.01],[1.44,52.95],[2.98,52.67],[4.32,52.17],[4.29,46.11],[4.17,45.21],[3.93,44.31],[3.42,43.37],[2.68,42.53],[1.53,41.71],[0,40.91]],L=[...B,...B.slice(1,-1).reverse().map(([R,C])=>[-R,C])],O=12.71;p(_,L.map(([R,C])=>[O+R,C]),2.43,.57,.17),p(S,L.map(([R,C])=>[O+.965*R,47+.974*(C-47)]),3.12,.134,.069);let U=43.025;for(let R of[-1,1]){let C=(ee,z=.16)=>m(A,ee.map(([X,Y])=>[O+X*R,Y,3.43]),z,ee.length*o(3,1),o(7,5),.69);C([[0,U],[.75,43.7],[.99,44.65],[.74,45.61],[.22,46.68],[0,47.84]]),C([[.89,44.69],[2.55,44.69]]),C([[2.55,44.55],[2.55,49.82]]),C([[2.55,49.62],[1.83,48.91],[1.48,48.11],[1.29,46.71],[1.81,46.48],[1.81,46.06],[1.48,45.82],[.52,45.56],[0,45.17]]),C([[1.72,46.05],[2.53,46.05]],.138)}m(A,[[O,U,3.43],[O,44.57,3.43],[O,45.19,3.43]],[.123,.164,.155]),p(A,[[O,46.37],[O-.166,47.35],[O-.234,49.73],[O,50.43],[O+.234,49.73],[O+.166,47.35]],3.342,.142,.019);let M=new wt;M.setAttribute("position",new ft(c,3)),M.setAttribute("pigment",new ft(l,3)),M.setIndex(u),M.computeVertexNormals();let D=new At(M,d);return n.add(D),D}let s=i(!1),r=i(!0);return(a)=>{let o=In.smoothstep(a,.14,.212);s.visible=o<1,r.visible=o>0&&a<.78,s.material.uniforms.amount.value=r.material.uniforms.amount.value=o}}var{cos:mi,sin:vn,PI:cu,abs:pm}=Math,cs=2*cu;function mm(e,t,n){let i=312,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,r=(W,G)=>W+(G-W)*s(),a=(W)=>W[Math.floor(s()*W.length)],o=new Dt({side:Wt,uniforms:{atlas:{value:t},crown:{value:n}},vertexShader:`
 attribute vec4 tint;
 varying vec3 dye;varying vec2 tile;varying float fog;varying vec3 pos;varying float kind;varying vec2 leafUV;
 void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  dye=tint.rgb;pos=position;kind=tint.a;leafUV=uv;
  tile=(vec2(mod(tint.a,4.),mod(floor(tint.a*.25),2.))+.007+.986*uv)*vec2(.25,.5);
  if(kind>8.5){
   // Each spray lives on a separate branch in space. Its painted leaf tips always face the light.
   leafUV=step(vec2(0.),vec2(uv.x,-uv.y));
   p.xy+=uv;
   p.x+=.125*uv.y*sin(position.x*37.+position.z);
  }
  float d=length(p.xyz);
  fog=1.-exp(-pow(max(0.,d-9.)*.0074,1.59));
  if(tint.a>7.5){
   fog=fog*.78+.12*smoothstep(12.,73.,d);
  }
  
  gl_Position=projectionMatrix*p;
 }`,fragmentShader:`
 uniform sampler2D atlas,crown;
 varying vec3 dye,pos;varying vec2 tile,leafUV;varying float fog,kind;
 float hash(vec2 p){
  vec3 v=fract(p.xyx*vec3(.1031,.1030,.0973));
  v+=dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
 }
 void main(){
  vec3 c=kind<5.5?texture2D(atlas,tile).rgb*dye:vec3(0.);
  float haze=fog;
  if(kind>8.5){
   vec4 spray=texture2D(crown,leafUV);
   if(spray.a<.42)discard;
   // Cool river light below the canopy, sun on the right, honey at the crown.
   float light=smoothstep(.22,.79,spray.g);
   float rim=smoothstep(.47,.81,leafUV.x*.38+(1.-leafUV.y)*.62);
   vec3 moss=mix(vec3(.073,.242,.303),vec3(.263,.519,.315),light);
   moss=mix(moss,vec3(.832,.721,.219),smoothstep(.41,.97,light));
   c=mix(moss,spray.rgb,.36)*dye;
   c+=vec3(.263,.176,.039)*rim*(.25+.75*light);
   c+=vec3(.042,.113,.155)*(1.-light);
  }else if(kind>7.5){
   vec2 surface=pos.xz*.19+pos.yy*vec2(.081,.21);
   vec3 moss=texture2D(crown,vec2(.21)+abs(fract(surface)-.5)*1.12).rgb;
   vec3 moss2=texture2D(crown,vec2(.21)+abs(fract(surface.yx*2.7+.23)-.5)*1.12).rgb;
   c=dye*.46+moss*.26+moss2*.171;
  }else if(kind>5.5){
   // The gilded skins reflect a long bright strip and the cooler river below it.
   float a=leafUV.x*6.283;
   float lamp=pow(max(0.,cos(a-.41+leafUV.y*.15)),54.);
   float bounce=pow(max(0.,cos(a+1.12)),14.);
   c=dye*(.81+.24*sin(a+.45))*(.84+.17*texture2D(atlas,.005+leafUV*vec2(.24,.48)).rgb);
   c+=vec3(1.,.68,.37)*lamp*.58+vec3(.45,.32,.38)*bounce*.49;
   haze*=.72;
  }else if(kind>3.5){
   vec3 ray=normalize(pos-cameraPosition);
   float path=abs(ray.x+.052);
   vec2 uv=pos.xz*vec2(1.76,10.6);
   uv.x+=hash(floor(uv.yy))*12.;
   float flare=hash(floor(uv)),fade=1.-smoothstep(.32,1.52,fwidth(uv.y));
   float spark=pow(flare,7.)*fade*(1.-smoothstep(.24,.51,abs(fract(uv.x)-.5)));
   float sunBand=exp(-path*14.);
   c=mix(c*vec3(.56,.71,.99),vec3(.99,.48,.25),.26*exp(-path*5.));
   c+=vec3(1.,.66,.27)*sunBand*(.34+spark*1.92)+vec3(.23,.18,.12)*spark;
   c*=.77+.23*smoothstep(.04,1.,abs(pos.z+96.)*.22);
   // Dissolve the distant edge of the water plane into the painted horizon, including the sun halo.
   float horizon=smoothstep(82.,143.,length(pos-cameraPosition));
   float halo=exp(-7.*distance(ray,normalize(vec3(-.052,.065,-1.))));
   c=mix(mix(c,mix(vec3(.64,.56,.73),vec3(1.,.748,.553),haze*.82),haze*.82),
         vec3(1.,.844,.666)+vec3(.21,.141,.04)*halo,horizon);
   haze=0.;
  }
  vec3 air=mix(vec3(.64,.56,.73),vec3(1.,.748,.553),haze);
  gl_FragColor=vec4(mix(c,air,haze),1.);
 }`}),c=[],l=[],u=[],d=[],h=[];function f(){if(!h.length)return;let W=new wt;for(let[Z,F,V]of[["position",l,3],["tint",u,4],["uv",d,2]])W.setAttribute(Z,new ft(F,V));W.setIndex(h);let G=new At(W,o);W.computeBoundingBox(),W.boundingBox.expandByScalar(2.6),G.frustumCulled=!1,c.push(G),e.add(G),l=[],u=[],d=[],h=[]}function g(W,G,Z,F,V,K){l.push(W[0],W[1],-W[2]),d.push(V,K),u.push((G>>16)/255*Z,(G>>8&255)/255*(.89*Z+.1),(G&255)/255*(.61*Z+.404),F)}function y(W,G,Z,F,V,K=0,he=1,ie=he){let te=l.length/3;g(W,V,ie,K,0,1),g(G,V,ie,K,1,1),g(Z,V,he,K,1,0),g(F,V,he,K,0,0),h.push(te,te+1,te+2,te,te+2,te+3)}function m(W,G,Z,F,V,K,he=0,ie=1){y([W-F/2,G,Z-V/2],[W+F/2,G,Z-V/2],[W+F/2,G,Z+V/2],[W-F/2,G,Z+V/2],K,he,ie)}function p(W,G,Z,F,V,K,he,ie=0,te=1,ue=!0){let me=W-F/2,Me=W+F/2,ye=Z-K/2,N=Z+K/2,Be=G+V;if(y([me,G,ye],[Me,G,ye],[Me,Be,ye],[me,Be,ye],he,ie,te*.98,te*.62),y([Me,G,ye],[Me,G,N],[Me,Be,N],[Me,Be,ye],he,ie,te*1.14,te*.8),y([me,G,N],[me,G,ye],[me,Be,ye],[me,Be,N],he,ie,te*.72,te*.51),y([Me,G,N],[me,G,N],[me,Be,N],[Me,Be,N],he,ie,te*.8,te*.62),ue)m(W,Be,Z,F,K,he,ie==1?0:ie,te*1.19)}function x(W,G,Z,F,V,K,he,ie=2,te=.67){let ue=W-F/2,me=W+F/2,Me=Z-K/2,ye=Z+K/2,N=G+V,Be=W-F*te/2,He=W+F*te/2;y([ue,G,Me],[me,G,Me],[He,N,Z],[Be,N,Z],he,ie,1.25,1),y([me,G,Me],[me,G,ye],[He,N,Z],[He,N,Z],he,ie,1.45,1.12),y([ue,G,ye],[ue,G,Me],[Be,N,Z],[Be,N,Z],he,ie,.86,.61),y([me,G,ye],[ue,G,ye],[Be,N,Z],[He,N,Z],he,ie,.94,.66)}function S(W,G,Z,F,V,K=12,he=1,ie=0,te=0){let ue=l.length/3;for(let me=0;me<F.length;me++){let[Me,ye,N]=F[me];for(let Be=0;Be<=K;Be++){let He=cs*Be/K,mt=ye*(1+te*vn(He*3+Z+me)),Pe=N*(1+.176*vn(He+.37));if(g([W+mt*vn(He),G+Me,Z-mt*mi(He)*he],V,Pe,ie,Be/K,1-me/(F.length-1)),me*Be){let ht=ue+me*(K+1)+Be;h.push(ht-K-2,ht-K-1,ht,ht-K-2,ht,ht-1)}}}}function _(W,G,Z,F,V,K,he=8,ie=0,te=1){S(W,G,Z,[[-V,.01,.46],[-.54*V,F*.83,.68],[.14*V,F,1],[V*.76,F*.68,1.21],[V,.01,1.45]],K,he,te,ie,ie==5?.12:.033)}let A=16770748,E=16773071,b=14046006,v=16758051,P=3442562,B=3428713,L=16748915,O=[15229249,b,13126452,14905935,4686219,4356481,12604745,15429958,12795947],U=[A,16777215,16105618,16767940,16763562,15983307,16757612];function M(W,G,Z,F,V,K){let he=a(U),ie=a(O),te=r(1.05,2.4);if(p(W,0,G,Z,V,F,he,1,1.06,!1),x(W,V,G,Z+.22,te,F+.22,ie,2,r(.51,.91)),!K)return;p(W,V-.31,G,Z+.22,.31,F+.22,E,0,1,!1);let ue=W+Z*.29,me=G+.59;p(ue,V+te*.5,me,.51,te*.67+.5,.6,he),p(ue,V+te*1.17+.42,me,.64,.18,.72,B);for(let Me of[-.25,0,.25]){let ye=W+Me*Z;p(ye,V+.09,G-F*.32,.75,.66,.85,16106137),y([ye-.22,V+.11,G-F*.32-.434],[ye+.22,V+.11,G-F*.32-.434],[ye+.22,V+.69,G-F*.32-.434],[ye-.22,V+.69,G-F*.32-.434],B),x(ye,V+.72,G-F*.32,.92,.4,1.05,ie,2,0)}}function D(W,G,Z,F,V,K=!1){let he=[[0,.64],[.041,.78],[.086,.874],[.14,.957],[.215,1],[.28,.998],[.35,.965],[.43,.884],[.55,.721],[.66,.536],[.8,.291],[.89,.144],[.944,.074],[1,.048]];S(W,G,Z,he.map(([te,ue])=>[V*te,F*ue,.91+te*.49]),K?15633684:750191,48,1,6),S(W,G,Z,[[-.093,F*.77,.71],[-.031,F*.79,1.31],[.018,F*.76,1.15]],v,36,1,6);for(let te=0;te<12;te++){let ue=te*cs/12;for(let me=1;me<he.length;me++){let Me=(ye,N)=>[W+(he[ye][1]*F+.015)*vn(ue+N),G+he[ye][0]*V,Z-(he[ye][1]*F+.015)*mi(ue+N)];y(Me(me-1,-.032),Me(me-1,.032),Me(me,.032),Me(me,-.032),16764769,0,1.3)}}_(W,G+V,Z,F*.136,F*.156,v,22,6);let ie=F*.062;p(W,G+V,Z,ie,F*.89,ie,v),p(W,G+V+F*.53,Z,.478*F,ie,ie,v)}function R(W,G,Z,F,V,K,he=8){S(W,G,Z,[[0,F*1.1,.68],[.093*V,F*1.11,1.2],[.13*V,F,.77],[.89*V,F,.96],[.91*V,F*1.12,1.18],[V,F*1.11,1.33]],K,he*4);for(let ie=0;ie<he;ie++){let ue=function(ye,N,Be=1.044){return[W+F*Be*vn(ye),G+V*N,Z-F*Be*mi(ye)]},Me=function(ye,N=1,Be=1.044){return ue(te+me*mi(ye)*N,.734+vn(ye)*N*.132*F/V,Be)},te=ie*cs/he,me=.137;for(let ye=0;ye<8;ye++){let N=ye*cu/8,Be=(ye+1)*cu/8;y(Me(N),Me(Be),ue(te,.734),ue(te,.734),1977159),y(Me(N),Me(Be),Me(Be,1.22,1.072),Me(N,1.22,1.072),16770750,0,1.26,.66)}if(y(ue(te-me,.17),ue(te+me,.17),ue(te+me,.735),ue(te-me,.735),3031381,0,.57,1.21),K===10348249){for(let ye of[-1,1]){let N=te+ye*.044;y(ue(N-.006,.176,1.055),ue(N+.006,.176,1.055),ue(N+.006,.791,1.055),ue(N-.006,.791,1.055),6976128)}for(let ye of[.37,.57,.73])y(ue(te-me,ye,1.065),ue(te+me,ye,1.065),ue(te+me,ye+.009,1.065),ue(te-me,ye+.009,1.065),6976128)}y(ue(te-me,.16,1.078),ue(te+me,.16,1.078),ue(te+me,.19),ue(te-me,.19),A);for(let ye of[-1,1]){let[N,Be,He]=ue(te+ye*.214,.103,1.031);y(ue(te+ye*me,.18),ue(te+ye*me,.734),ue(te+ye*me*1.22,.734,1.072),ue(te+ye*me*1.22,.18,1.072),ye<0?12680525:8222608),S(N,Be,He,[[0,F*.098,.74],[.056*V,F*.101,1.16],[.072*V,F*.069,.77],[.7*V,F*.061,1],[.739*V,F*.095,1.16]],16773078,8),S(N,G+V*.837,He,[[0,F*.079,.81],[.037*V,F*.105,1.37],[.069*V,F*.106,1.1]],v,8,1,6)}}}function C(W,G,Z){function V(K,he,ie,te,ue){let me=(Me,ye,N)=>[K+vn(Me)*ye*te,he+mi(Me)*ye*te,ie+ue*N*te];for(let Me=0;Me<32;Me++){let ye=Me*cs/32,N=(Me+1)*cs/32,Be=1.1+.36*vn(ye+.84);y(me(ye,.72,0),me(N,.72,0),[K,he,ie],[K,he,ie],1390164,0,.79,1.08),y(me(ye,.72,0),me(N,.72,0),me(N,.8,.24),me(ye,.8,.24),11166758,0,Be*.72,Be),y(me(ye,.8,.24),me(N,.8,.24),me(N,1.07,.08),me(ye,1.07,.08),v,0,Be*.94,Be*1.27)}for(let Me of[-.32,0,.32])p(K+te*Me,he-te*.63,ie+ue*te*.03,te*.061,te*1.26,te*.065,9660988);p(K-te*.01,he,ie+ue*te*.04,te*1.37,te*.054,te*.071,9660988)}p(W,G-2.8,Z,8.35,2.88,8.35,10348249,1),p(W,G,Z,8.7,.34,8.7,E),p(W,G+.34,Z,6.53,4.36,5.46,10348249),p(W,G+.34,Z,4.3,4.36,7.63,10348249);for(let K of[-1,1]){for(let he of[-1,1]){let ie=W+3*he,te=Z+K*2.56;for(let ue of[-1,1])p(ie+ue*.255,G+.34,te,.32,4.22,.44,E),p(ie+ue*.255,G+4.19,te,.39,.33,.53,v);p(ie,G+4.51,te,1.26,.43,1.26,E),R(ie,G+4.94,te,.52,2.54,E,6),S(ie,G+7.48,te,[[0,.61,.8],[.44,.36,.83],[.67,.48,1.24]],P,24,1,6),D(ie,G+8.15,te,.6,1.34)}for(let he=-2;he<=2;he++){let ie=W+he*.84,te=Z+3.839*K;if(p(ie,G+.38,te,.205,4.29,.21,E),he<2)p(ie+.415,G+.61,te,.367,2.52,.11,B),V(ie+.415,G+3.68,te+K*.105,.25,K)}p(W,G+4.55,Z+3.73*K,4.75,.28,.59,E),x(W,G+4.83,Z+3.73*K,4.88,1.12,1,P,0,.03),V(W,G+5.12,Z+4.251*K,.37,K),p(W,G+4.756,Z+3.761*K,4.87,.057,1.13,v)}p(W,G+4.4,Z,6.78,.41,5.87,E),x(W,G+4.81,Z,6.78,1.09,5.85,P,0,.36),R(W,G+5.27,Z,2.01,2.66,10348249,10),S(W,G+7.93,Z,[[0,2.26,.69],[.28,2.224,.81],[.56,2.14,.86],[.85,2.01,.92],[1.12,1.85,.94],[1.37,1.65,.98],[1.54,1.43,1.02],[1.68,1.18,1.05],[1.81,1.01,1.08],[1.96,.89,1.12],[2.12,.84,1.2]],1140323,64,1,6),D(W,G+10.05,Z,1.17,2.12);for(let K=0;K<14;K++)p(W,G-2.71,Z-7.03+K*.217,2.39,K*.21+.21,.227,A)}function ee(W,G,Z){let F=G;for(let[V,K,he]of[[3.14,4.15,14785109],[2.7,4.18,A],[2.1,3.8,E],[1.67,3.26,E]])R(W,F,Z,V,K,he),S(W,F+K,Z,[[0,V*1.14,.86],[.32,V*1.18,1.3],[.54,V*.96,.91]],E,8),F+=K+.54;S(W,F,Z,[[0,1.89,.8],[.36,1.806,.93],[.71,1.593,1.1],[.94,1.34,1.17],[1.11,1.04,1.12],[1.23,.71,1.05],[1.35,.565,.99],[1.51,.49,1.08],[1.71,.478,1.12]],v,48,1,6),D(W,F+1.71,Z,.69,1.22,!0)}function z(W){p(0,2.77,W,55,.38,1.14,6387073),p(0,3.15,W,55,.094,1.22,12627348);for(let F of[-1,1]){let he=function(ie){return pm(ie)<10.56?3.81+4.16*(ie/10.56)**2:7.97-4.77*(pm(ie)-10.56)/9.6},V=F*10.56;for(let ie of[-1,1])p(V,0,W+ie*.5,.92,2.82,.51,8491412),p(V,3.23,W+ie*.61,.206,4.72,.181,9743034),p(V,7.88,W+ie*.61,.32,.172,.252,B);for(let ie of[2.4,5.91,7.78])p(V,ie,W,.198,.162,1.38,9743034);for(let ie=0;ie<8;ie++)p(V,7.54,W-.57+ie*.16,.04,.32,.04,B);p(V,0,W,1.27,.53,1.89,B);for(let ie of[19.9,24.5])p(F*ie,0,W,.47,2.8,1.25,7769240);let K=W+F*.54;for(let ie of[3.29,3.63])p(0,ie,K,55,.058,.052,10237254);for(let ie=-150;ie<=150;ie++)y([ie*.18,3.3,K],[ie*.18+.03,3.3,K],[ie*.18+.03,3.63,K],[ie*.18,3.63,K],10237254);for(let ie=-21;ie<21;ie++){let te=ie*.96,ue=te+.96,me=he(te);if(y([te,me-.093,K],[ue,he(ue)-.093,K],[ue,he(ue)+.03,K],[te,me+.03,K],9743034,0,1.3,.52),ie!==-21){for(let Me of[-.04,.04])y([te+Me,3.12,K],[te+.026+Me,3.12,K],[te+.026+Me,me,K],[te+Me,me,K],B);for(let Me=3.63;Me<me;Me+=.41)y([te-.04,Me,K],[te+.06,Me,K],[te+.06,Me+.042,K],[te-.04,Me+.042,K],B)}if(ie%4===0){p(te,3.22,K,.051,.99,.05,10237254);for(let Me of[-.116,.116])_(te+Me,4.19,K,.084,.085,v,5)}}}}let X=34352,Y=()=>(X=Math.imul(X,1664525)+1013904223>>>0)/4294967296;function oe(W,G,Z,F=0,V=a([13953275,16770193,10340845,15527134,12643301]),K=!1){if(Math.hypot(W-43.14,G-140.25)<13.4||Math.hypot(W-22,G-116)<13)return;if(Math.hypot(W+11.2,G-39)<7.69&&F>5&&V!==16183247)return;if(G>58&&G<81&&W<0&&W>-8)W=-8+(W+8)*.29;if(G>58&&G<80&&W<-9&&W>-20)Z*=.61;let he=V===12442325||V===12377303,ie=Y()<.103&&!K,te=Y()*cs;if(ie)Z*=1.24;let ue=Z*(ie?.175:.437),me=F+.54*Z;if(!he&&(Z>2.42||K))p(W,F-.22,G,.047*Z,Z*.83,.043*Z,6899008);j(W,me,G,Z,ue,V,te,he,K)}function j(W,G,Z,F,V,K,he,ie=!1,te=!1){function ue(me,Me,ye,N,Be,He){let mt=l.length/3,Pe=[me,Me,ye];g(Pe,K,He*.65,9,-Be,-N),g(Pe,K,He*.65,9,Be,-N),g(Pe,K,He,9,Be,N),g(Pe,K,He,9,-Be,N),h.push(mt,mt+1,mt+2,mt,mt+2,mt+3)}ue(W,G,Z,F*.569,V*1.21,.924);for(let me=0;me<(ie?3:6);me++){let Me=me*2.39+he,ye=Y(),N=W+V*.58*vn(Me),Be=Z+V*.58*mi(Me),He=G+F*(ye*.46-.177),mt=V*(.62+.26*ye);if(ue(N,He,Be,F*(.204+.157*Y()),mt,.826+.161*vn(Me)+.34*ye),te&&me%2===0)_(N,He+.21*F,Be,F*.056,F*.091,16771517,5)}}function ce(W,G,Z,F,V,K){S(W,-.3,G,[[0,Z,.57],[.58,Z*.96,.85],[.93,Z*.9,.91],[V*.48,Z*.83,.72],[V*.85,Z*.63,.89],[V,Z*.42,.96],[V,.001,1.03]],K,36,F/Z,8,.042)}for(let W=0;W<352;W+=11)for(let G=-162;G<186;G+=22)m(G,-.2,W,22.03,11.02,7586510,4,1.13);f();for(let W=0;W<12;W++){let G=-68+12*W,Z=261+vn(W*7.1)*12;ce(G,Z,24,16,5.4+vn(W)*1.76,3499366);for(let F=0;F<20;F++)oe(G+Y()*19,Z+4*Y(),3.4+Y()*3.2,3.8,12442325);for(let F=0;F<26;F++)oe(G+Y()*18,Z-13+Y()*10,2.4+Y()*3.2,.35+Y()*2.2,12442325)}f();for(let W=0;W<13;W++){let G=r(-71,-44),Z=r(9,235),F=r(9,25),V=r(12,31),K=r(2,7);ce(G,Z,F,V,K,a([7312245,11973242,6850178]));for(let he=0;he<29;he++)oe(G+F*(Y()-.5),Z+V*(Y()-.5),2+Y()*4,K-.82,12377303);for(let he=0;he<20;he++)oe(G+F*(Y()-.5),Z-V*(.5+.32*Y()),2.3+Y()*4,K*.58,12377303)}f(),X=34352;function ve(W,G,Z,F,V,K){ce(W,G,Z,F,V,2971983);for(let he=0;he<K*2.31;he++){let ie=he*2.399963+r(-.06,.06),te=r(.32,.954),ue=te<.42?V:te<.63?V*(1.3-.714*te):te<.83?V*(.85-1.85*(te-.63)):Math.max(.22,V*.48*(.96-te)/.13);oe(W+vn(ie)*Z*te,G+F*mi(ie)*te,r(1.72,4.04),Math.max(-.18,ue-.94))}f()}ve(-22,38,19,25,9.2,105),ve(-21.7,68,20.1,24,11.8,132),ve(-29,90,20,21,6,36),ve(-23,124,17,29,7,53);for(let W=0;W<14;W++)p(-11.1,4.8,29+W*.382,3.96,1.31+.247*W,.407,14864815);S(-11.2,3.4,39,[[0,8.63,.69],[5.3,7.16,1.03],[6.36,6.6,1.18],[6.36,.1,1.04]],4816455,36,1,8);for(let W=0;W<84;W++){let G=W*2.4,Z=7.32+Y()*1.28;if(Math.abs(vn(G)*Z)<2.13&&mi(G)<0)continue;oe(-11.2+vn(G)*Z,39+mi(G)*Z,1.31+1.66*Y(),8.56-(Z-7.32)*3.11,16183247)}f(),ee(-25.8,11.4,66);for(let W=0;W<7;W++){let G=W*cs/6,Z=-15.3+(W===6?0:mi(G)*2.63),F=69+(W===6?0:vn(G)*2.34);p(Z,10.55,F,2.54,4.15,2.45,E,1),x(Z,14.7,F,2.63,.81,2.56,2329452,0,.25),R(Z,15.2,F,.86,W===6?3.5:1.75,E,6),D(Z,W===6?18.7:16.95,F,W===6?1.32:.98,W===6?2.16:1.55,!0)}for(let W=0;W<6;W++){let G=-13.2-.75*W,Z=60.5+3.01*W,F=8.77+.22*W;p(G,5,Z,3.26,F-5,3.12,6787941),p(G,F,Z,3.26,3.53,3.12,E,1),x(G,F+3.53,Z,3.55,1.08,3.27,3575665,0)}f();for(let W of[[15,19,10,19,3,28],[22,62,15,28,2.8,41],[43,82,24,23,3.7,35],[59,117,27,33,6.8,40],[45,152,24,25,10,54],[28,217,27,31,9,47],[-23,181,23,36,9,66],[-17,211,12,23,3,32]])ve(...W);C(-9.8,8.65,186),f(),z(96),f();for(let W=0;W<4;W++)for(let G=0;G<7;G++){let Z=-6.1-W*5.2-G*.53,F=151+3.64*G,V=l.length;M(Z,F,4.57,3.35,r(2.4,4.2),!1);for(let K=V+1;K<l.length;K+=3)l[K]+=G*.46;p(Z,G*.46-3,F,5.32,3.1,4.1,6455388),oe(Z+2,F-1,r(2,3.5),G*.49,14675914,W===0)}f(),ve(37,247,33,13,10.4,24);for(let[W,G,Z,F,V,K]of[[9.4,239,4.6,3.6,3.2,8.2],[15.2,241.5,4.9,3.7,3.9,9.2],[21,239.4,4.4,3.6,3,9.8],[26.8,242.6,5,3.8,4.2,10.2],[31.2,238.2,4.4,3.6,3.1,9.7],[43.6,239.4,4.8,3.7,3.6,9.8],[49,242.4,4.6,3.6,3.9,10],[55,239.6,4.7,3.6,3.2,9.4],[60.8,242,4.8,3.7,4,8.6],[66.6,240,4.5,3.5,3.6,7.6],[24.2,247.4,4.7,3.5,4.4,10.6],[46,248,4.7,3.5,4.2,10.4],[52.4,248.6,4.7,3.5,4,10]]){let he=l.length;M(W,G,Z,F,V,!0);for(let ie=he+1;ie<l.length;ie+=3)l[ie]+=K;p(W,K-7,G,Z,7,F,6455388),oe(W+Z*.62,G-F*.7,2.3+1.1*Y(),K-.6,14675914),oe(W-Z*.6,G-F*.62,1.9+1.2*Y(),K-.6,16770193)}f();{p(37.4,5.199999999999999,242,5.2,8.4,4.6,E,1),x(37.4,13.6,242,5.5,1.1,4.9,2329452,0,.3);for(let[F,V,K,he]of[[0,0,1.18,2.7],[-1.72,-.4,.66,1.5],[1.72,-.4,.66,1.5]])R(37.4+F,14.1,242+V,K,he,E,6),D(37.4+F,14.1+he,242+V,K*1.12,K*1.9,!0);f()}function Te(W,G,Z,F,V,K){j(43.14+W,10.06+G,140.25-Z,F,V,K,Y()*cs)}let Ce=new Pi,Se=new at;function Ze(W){W.updateWorldMatrix(!0,!1),Ce.setFromProjectionMatrix(Se.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse));for(let G of c)G.visible=Ce.intersectsBox(G.geometry.boundingBox);return Ce}return{views:c,visibleDistricts:Ze,gardenTree:Te,finishGarden:f}}function gm(e,t,n){let i=document.getElementById("world"),s=i.querySelector("canvas"),r=matchMedia("(min-aspect-ratio:108/100)"),a=new Map,o=!1,c=!1,l=0,u=(f)=>f>=n&&f<n+t.length?t[f-n].dataset.scene:e[f]?.dataset.scene;function d(f){let g=u(f);if(!g||f===0)return null;let y="./still-"+g+(r.matches?"-wide":"")+".webp?v=12";if(!a.has(y)){let m=new Image;m.className="still",m.alt="",m.decoding="async",m.src=y,i.insertBefore(m,s),a.set(y,m)}return a.get(y)}function h(){if(!o)return;let f=d(l);for(let g of a.values())g.classList.toggle("on",g===f);d(l+1),d(l-1)}return r.addEventListener("change",h),{show(f){if(f>=0&&f!==l)l=f,o||=!c,h()},start(){o=!0,h()},stop(){c=!0,o=!1;for(let f of a.values())f.remove();a.clear()}}}var ls=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),vi=(e)=>document.querySelector(e),ei=vi("#world"),Dr=vi("main"),Ac=vi("canvas"),Va=[...document.querySelectorAll(".leg")],Mm=matchMedia("(prefers-reduced-motion: reduce)"),du=vi("#pause"),Xt=Mm.matches,Et,bi=[],fu=0,xi,An,wm,Ic=0,ks=0,Lr=0,Hn,bm,Ga=0,Ha=!1,Fr=vi("#strip"),ti=[...Fr.querySelectorAll("article")],Tm=vi(".controls button"),xu=vi(".controls button:last-child"),Os=Va.length-1,Dn=Va.indexOf(Fr.closest(".leg")),Am=(e)=>e>=Dn&&e<Dn+ti.length,xm=ti.map((e)=>ti.filter((t)=>t.dataset.chapter===e.dataset.chapter)),_i=-1,_m=!1,pu=0,Wa=1;function Ur(e,t=!1){Fr.scrollTo({left:ls(e,0,ti.length-1)*Wa,behavior:Xt||t?"instant":"smooth"})}Tm.onclick=()=>Ur(_i-1);xu.onclick=()=>Ur(_i+1);window.addEventListener("keydown",(e)=>{if(gi!==Dn||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return;if(!["ArrowLeft","ArrowRight"].includes(e.key))return;if(e.preventDefault(),e.repeat)return;Ha=!1,Ur(_i+(e.key==="ArrowRight"?1:-1),!0)});Fr.onfocusin=(e)=>{let t=e.target.closest("article");if(t)Ur(ti.indexOf(t),!0)};function _u(){pu=ls(Fr.scrollLeft/Wa,0,ti.length-1);let e=Math.round(pu);if(_i!==e)_i=e,Tm.disabled=e===0,xu.disabled=e===ti.length-1,vi("#count").textContent=xm[e].indexOf(ti[e])+1+" / "+xm[e].length}function g1(){if(!_m&&Math.abs(fu-Dn)<.25){if(_m=!0,!Xt)xu.animate([{transform:"translateX(0)"},{transform:"translateX(5px)"},{transform:"translateX(0)"}],{duration:280,easing:"cubic-bezier(.77,0,.175,1)"})}}Fr.onscroll=()=>{if(_u(),gi===Dn)Mu.project(Dn+_i)};var hs=new Gt,Ec=hs.clone(),mu=hs.clone(),lu=hs.clone(),b1=hs.clone(),x1=new Gt().setFromAxisAngle(new H(1,0,0),-Math.PI/2),vm=new tn,_1=new H(0,0,1),Em=!1,Cc=!1,Pr=0,Ir=0,vu=0,yu=0,gu=!1,Rc=vi("#tilt"),za=window.DeviceOrientationEvent;function v1(e){if(Xt||e.beta==null||e.gamma==null)return;let t=Math.PI/180;vm.set(e.beta*t,(e.alpha||0)*t,-e.gamma*t,"YXZ");let n=window.screen.orientation?.angle??window.orientation??0;if(hs.setFromEuler(vm).multiply(x1).multiply(b1.setFromAxisAngle(_1,-n*t)),!Cc)mu.copy(hs),Ec.copy(hs),Cc=!0}function ym(){window.addEventListener("deviceorientation",v1,{passive:!0})}if(za&&typeof za.requestPermission==="function"){if(isSecureContext&&!Xt)Rc.hidden=!1;Rc.onclick=async()=>{Em=!0;try{if(await za.requestPermission()==="granted")ym()}catch{}Rc.hidden=!0}}else if(za)ym();window.addEventListener("pointermove",(e)=>{if(e.pointerType!=="mouse"||Xt)return;vu=e.clientX/xi*2-1,yu=e.clientY/An*2-1,gu=!0},{passive:!0});function y1(e){if(Xt||!Et||Et.first){Pr=Ir=0;return}let t=1-Math.exp(-10*e);if(Cc)Ec.slerp(hs,t),mu.slerp(Ec,1-Math.exp(-.82*e)),lu.copy(mu).invert().multiply(Ec),Pr=ls(lu.y*8,-1,1),Ir=ls(lu.x*7,-1,1);else Pr+=((gu?vu:.12*Math.sin(Ga*.81))-Pr)*t,Ir+=((gu?yu:.08*Math.sin(Ga*.62))-Ir)*t}var S1=matchMedia("(max-width:1000px) and (max-height:520px) and (min-aspect-ratio:108/100)"),Nr=0,Rm=1;function Su(){let e=Wa,t=bi[Os];if(bi.splice(0,bi.length,...Va.map((n)=>n.offsetTop)),Rm=vi(".caption").offsetHeight,Wa=Math.max(1,ti[0].getBoundingClientRect().width),_i>=0&&e!==Wa)Ur(_i,!0);if(t!==void 0&&t!==bi[Os]&&gi>=0)Mu.stay();if(_u(),Nr=parseFloat(getComputedStyle(ei).getPropertyValue("--over"))||0,xi===ei.clientWidth&&An===ei.clientHeight-2*Nr)return;xi=ei.clientWidth,An=ei.clientHeight-2*Nr,wm=xi/An>=1.08,Et?.resize()}var Ba=!1,Cm=0,Bi=0,gi=-1,hu=!1,uu=!1,Sm=!1;function bu(e){let t=ls((e-(bm??e))*.001,0,.048);if(bm=e,document.visibilityState==="hidden"){requestAnimationFrame(bu);return}let{cover:n,leg:i,p:s}=Mu.frame(e,Xt||!Et);if(Ba!==n)Ba=n,document.body.classList.toggle("in-flight",Ba),document.getElementById("log").inert=Ba;let r=Ba?Math.min(bi[Os],window.scrollY):window.scrollY;fu=s;let a=Am(i);if(a&&_i!==i-Dn)Ur(i-Dn,!0),_u();let o=r<bi[Os]+An*.52?a?Dn:i:-1;if(gi!==o){if(gi=o,Va.forEach((u,d)=>{if(!u.firstElementChild)return;u.classList.toggle("here",d===gi),u.firstElementChild.inert=d!==gi}),ei.style.setProperty("--fog",gi>0?"1":"0"),gi===Dn)g1()}if(Pc.show(i),uu!==r>An*.26)uu=r>An*.26,ei.style.setProperty("--veil",uu?"1":"0");if(hu!==r>bi[Os]+An*.86)hu=r>bi[Os]+An*.86,document.body.classList.toggle("indexing",hu);let c=a&&!Xt?Dn+pu:fu,l=Bi;if(!Ha||Xt||!a||!Sm||Math.abs(c-Bi)<.002)Bi=c;else Bi+=ls((c-Bi)*(1-Math.exp(-11*t)),-1.4*t,1.4*t);if(Sm=a,Cm=t&&Ha&&!Xt?ls((Bi-l)/t,-1.2,1.2):0,Ha=!0,y1(t),!Xt&&Et&&!Et.first)Ga+=t;if(Hn)ks=Ic;else for(let u=0;u<4;u++)Lr+=(-145*ks-20*Lr)*t*.25,ks+=Lr*t*.25;if(r<bi[Os]+An*1.25&&Et&&(!Xt||Et.last!==Bi||Et.fresh)){if(Et.first)Ga=0,Et.first=!1;Et(Bi,Ga,ks,t),Et.last=Bi,Et.fresh=!1}requestAnimationFrame(bu)}Su();var Mu=Au(bi,()=>Rm,Am),Pc=gm(Va,ti,Dn);window.addEventListener("resize",Su);new ResizeObserver(Su).observe(ei);requestAnimationFrame(bu);function wu(e){if(Xt=e,document.body.classList.toggle("static",Xt),Rc.hidden=!!(Xt||Em||!isSecureContext||!za?.requestPermission),du.setAttribute("aria-pressed",String(Xt)),du.setAttribute("aria-label",Xt?"Resume flight animation":"Pause flight animation"),Xt)Pr=Ir=vu=yu=ks=Lr=0,Cc=!1,Hn=null;if(Et)Et.fresh=!0}wu(Xt);Mm.onchange=(e)=>wu(e.matches);du.onclick=()=>wu(!Xt);Dr.onpointerdown=(e)=>{if(Hn||Xt||!e.isPrimary||e.target.closest("a,button,#strip,summary,#log"))return;Dr.setPointerCapture(e.pointerId),Hn={x:e.clientX,v:ks},Ic=ks,Lr=0};Dr.onpointermove=(e)=>{if(Hn&&e.isPrimary)Ic=ls(Hn.v+(e.clientX-Hn.x)/xi*4,-1,1)};Dr.onlostpointercapture=()=>{Hn=null,Ic=0};Dr.onpointerup=(e)=>{if(Hn&&Math.abs(e.clientX-Hn.x)<6)Lr=e.clientX<xi*.5?-9:9;Hn=null};Dr.onpointercancel=()=>{Hn=null};for(let e of document.querySelectorAll('a[href^="#"]'))e.addEventListener("click",()=>{Ha=!1});async function M1(){let e=new Wh({canvas:Ac,alpha:!1,antialias:!0,powerPreference:"low-power"}),t=async(E)=>{let b=await new Mr().loadAsync(E);return b.flipY=!1,b.anisotropy=2,b};e.toneMapping=la;let n=async()=>{let E=await fetch("./post.webp?v=12");if(!E.ok)throw Error("post "+E.status);let b=new Ht(await createImageBitmap(await E.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"}));return b.flipY=!1,b.colorSpace=ci,b.anisotropy=8,b.needsUpdate=!0,b},[i,s,r,a]=await Promise.all([...["paint","clouds","crown"].map((E)=>t("./"+E+".webp?v=12")),n()]);e.initTexture(a);let o=new Wo,c=new cn(44,1,.05,350),l=new At(new wa(290,28,18),new Dt({depthWrite:!1,side:pn,uniforms:{clouds:{value:s}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D clouds;varying vec3 v;void main(){
  vec3 ray=normalize(v);
  vec2 st=vec2(.48+atan(ray.x,-ray.z)*.54,.87-asin(ray.y)*1.61);
  vec3 c=texture2D(clouds,clamp(st,.002,.998)).rgb;
  c=mix(c,vec3(1.,.844,.666),smoothstep(.88,.996,st.y));float d=distance(ray,normalize(vec3(-.052,.065,-1.)));
  // Keep the darkest cloud band behind navy lettering above the contrast floor.
  float cloud=dot(c,vec3(.2126,.7152,.0722));
  c+=max(0.,.578-cloud)*vec3(1.05,1.,.92);
  c+=vec3(.21,.141,.04)*exp(-d*7.);
  c=mix(c,vec3(1.,.992,.829),1.-smoothstep(.043,.044,d));
  gl_FragColor=vec4(c,1.);
 }`}));l.renderOrder=2,o.add(l);let{views:u,visibleDistricts:d,gardenTree:h,finishGarden:f}=mm(o,i,r),g=fm(o,i);o.add(c);let y=um(o,i,h);f();let m=Ap(o,a),{courier:p,run:x}=await hm(e,o,c,()=>{if(Et)Et.fresh=!0},{here:()=>gi===Dn?ti[_i].dataset.scene:"",world:m.world,city:{traverse:(E)=>u.forEach(E)}});function S(){e.setSize(Math.round(xi*2),Math.round((An+2*Nr)*2),!1),c.aspect=xi/An,c.setViewOffset(xi,An,0,-Nr,xi,An+2*Nr),Et.fresh=!0}let _=Ep(c,p,l,x,y,g,m.update,d);if(e.getContext().isContextLost())throw Error("3D lost while loading");Et=(E,b,v,P)=>{_(E,b,v,P,Cm,Pr,Ir,wm,S1.matches,Xt),e.render(o,c);let B=e.info.render;if(B.triangles!==Et.triangles||B.calls!==Et.calls)Et.calls=B.calls,Et.triangles=B.triangles,Ac.dataset.stats=B.triangles+" triangles / "+B.calls+" calls";if(!ei.classList.contains("ready"))ei.classList.add("ready"),performance.mark("flight-live"),setTimeout(()=>{if(Et)Pc.stop()},600)},Et.first=!0,Et.resize=S,S();let A=Et;Ac.addEventListener("webglcontextlost",()=>{ei.classList.remove("ready"),document.body.classList.add("flat"),Pc.start(),Et=null}),Ac.addEventListener("webglcontextrestored",()=>{document.body.classList.remove("flat"),Et=A,S()})}M1().catch((e)=>{console.warn(e),document.body.classList.add("flat"),Pc.start()});
