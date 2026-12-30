var Qa=(e)=>{let t=globalThis.early?.[e];if(t)delete globalThis.early[e];let n=()=>fetch(e).then((i)=>i.ok?i.arrayBuffer():Promise.reject(Error(`${e} ${i.status}`)));return t?t.catch(n):n()};function Du(){let e=-1/0,t=0,n=0,i=0,s=0,r=!1,a=0,o=0,c=1/0,l=0,u=0,d=0,h=0,f=!1,g=!1,_=!1,p=0,m=0,v=0,S=-1/0;return{along(x){if(x.timeStamp-S>400)p=m=v=0;p=p*.5+Math.abs(x.deltaX),m=m*.5+Math.abs(x.deltaY),v+=Math.abs(x.deltaX)+Math.abs(x.deltaY);let w=v>24?1.5:1,A=w>1?2:0;if(_?m>w*p+A:p>w*m+A){if(_=!_,w>1)e=-1/0}S=x.timeStamp;let b=_?x.deltaX:x.deltaY,y=Math.abs(x.deltaX)>Math.abs(x.deltaY);return{flat:y,delta:r&&t&&_!==y?t*Math.abs(b||x.deltaX+x.deltaY):b||x.deltaX+x.deltaY}},read(x,w){let A=Math.abs(x),b=Math.sign(x),y=w-e,P=A*16.666666666666668/Math.max(8.333333333333334,Math.min(y,400)),z=y>140&&(g||A>=24&&Math.abs(A-n)<A*.05);g=y>140;let L=Math.max(P,u),O=y>140&&P<s*.25;if(f||=O,s=y>400||O?P:L<s*.4?L:(s+P)/2,e=w,n=A,u=P,l=b===t?0:l+A,l&&l<8&&r&&y<=400)return{fresh:!1,step:0};let F=y>400||l>0||z;if(!F&&r){if(o=Math.max(o,s),s<o*.6||c<1/0)if(s<=c)c=s,h=0;else h+=A;if(s<=c*1.8+(f?1:4))d=w;F=c<1/0?w-d>=(f?1:45)&&w-a>180:s>o*.9&&w-a>700&&i>400}if(F){if(r||l||y>1500)i=(l||h)&&(l||h)-A;r=!1,l=0,t=b,o=0,c=1/0,f=!1,h=0}if(i+=A,r||i<24)return{fresh:F,step:0};return r=!0,a=w,o=s,{fresh:F,step:b}},spend(x){r=!0,a=x,o=Math.max(o,s)}}}var Wr=1550;function Wm(e){let t=Math.min(1,Math.max(0,e/Wr)),n=360/Wr,i=Math.min(t,1-t),s=(i<n?i*i/(2*n):i-.5*n)/(1-n);return t<.5?s:1-s}function Fu(e,t,n){let i=e.length-1,s=()=>e.reduce((M,D,C)=>Math.abs(scrollY-D)<Math.abs(scrollY-e[M])?C:M,0),r=s(),a=null,o=0,c=[],l=null,u=!1,d=!1,h=-1/0,f=-1/0,g=scrollY,_=!1,p=!1,m=!1,v=Du(),S=document.getElementById("log"),x=()=>c.at(-1)??a?.to??r,w=(M=scrollY)=>!d&&M>e[i]+t()*.52&&x()===i&&!a;function A(M){r=M,o=0,a=null,c.length=0,_=d=!1,p=!1}function b(M){let D=x()+M;if(D<0||D>i)return;c.push(D),_=d=!0,u=!1}let y={passive:!0,capture:!0};addEventListener("touchstart",(M)=>{let{clientX:D,clientY:C}=M.touches[0];if(m=w(),l={x:D,y:C,list:m,skip:M.touches.length!==1||window.visualViewport?.scale>1},!l.skip&&!l.list)d=!0,p=!1},y);function P(M){if(M.touches.length)return;let D=l;if(l=null,h=performance.now(),!D||D.skip)return;let C=D.x-M.changedTouches[0].clientX,R=D.y-M.changedTouches[0].clientY;if(D.list){if(R<0&&scrollY<S.offsetTop-8)d=_=!0,p=!1;return}if(Math.abs(C)>=Math.abs(R)||M.type==="touchcancel"){_=!0;return}if(x()===i&&R>0&&!a&&!c.length&&R>.2*t()){p=!0,d=_=!1;return}if(_=!0,Math.abs(R)>=Math.min(t()*.205,168))b(Math.sign(R))}addEventListener("touchend",P,y),addEventListener("touchcancel",P,y),addEventListener("wheel",(M)=>{if(M.ctrlKey||window.visualViewport?.scale>1||Math.abs(M.deltaY)<=Math.abs(M.deltaX))return;let D=performance.now(),C=M.timeStamp||D,R=M.deltaY*(M.deltaMode===1?16:M.deltaMode===2?t():1),{fresh:Q,step:B}=v.read(R,C);if(w(Math.max(g,scrollY))){m=!0,h=D,v.spend(C);return}let X=x()===i&&!a&&!c.length;if(X&&R<0&&scrollY>e[i]+1){h=D,d=_=!0,v.spend(C);return}if(Q)u=X&&R>0;if(u&&R>0)return;if(M.cancelable)M.preventDefault();if(B&&c.length<2){if(a||c.length)f=D;b(B)}},{passive:!1,capture:!0}),addEventListener("keydown",(M)=>{if(M.key==="Home"||M.key==="End"){z();return}if(M.defaultPrevented||M.metaKey||M.ctrlKey||M.altKey||w()||M.target.closest("input,textarea,select,[contenteditable]"))return;let D={ArrowUp:-1,PageUp:-1,ArrowDown:1,PageDown:1," ":M.shiftKey?-1:1}[M.key];if(!D||M.key===" "&&M.target.closest("button,summary")||D>0&&x()===i&&!a)return;if(M.preventDefault(),!M.repeat)b(D)});function z(){u=!1,A(s()),g=scrollY,m=!1}addEventListener("hashchange",z),addEventListener("pageshow",z),addEventListener("click",(M)=>{if(M.target.closest('a[href^="#"]'))requestAnimationFrame(z)});function L(M){if(a||c.length||!n(r))return;if(h=performance.now(),r!==M)r=M,_=d=!0}function O(M,D){if(g!==scrollY){if(!l&&M-h>400)m=!1;if(m&&!l&&!d&&scrollY<g&&scrollY<S.offsetTop-8)A(i),d=_=!0,m=!1,v.spend(M);if(g=scrollY,h=M,!d&&!l&&!p)A(s())}if(a&&(D||M>=a.end))r=a.to,a=null,o=c.length?M+240:M;if(!a&&c.length&&M>=o){let R=c.shift();if(D)r=R;else{let Q=c.length||M-f<700?Wr*.68:Wr;a={to:R,start:M,end:M+Q,pace:Wr/Q}}}if(!a&&!c.length&&!l&&M-h>190){let R=p?Math.max(g,S.offsetTop):e[r];if((_||p)&&Math.abs(g-R)>1)window.scrollTo({top:R,behavior:"instant"}),g=scrollY;_=d=p=!1}let C=a?Wm((M-a.start)*a.pace):0;return{cover:d||!!a||c.length>0,leg:a?-1:r,p:a?r+(a.to-r)*C:r}}return{frame:O,project:L,stay:()=>{_=d=!0,h=performance.now()}}}var Pd="187";var Id=0,gl=1,Ld=2;var ua=1,Nd=2,hr=3,Yi=0,pn=1,Vt=2,Ss=0,da=1,fa=2,bl=3,xl=4,Dd=5;var ur=100,Fd=101,Ud=102,Od=103,kd=104,Bd=200,zd=201,Gd=202,Hd=203,Wd=204,Vd=205,qd=206,Xd=207,jd=208,Kd=209,Yd=210,Jd=211,Zd=212,$d=213,Qd=214,ef=0,tf=1,nf=2,_l=3,sf=4,rf=5,af=6,of=7,cf=0,lf=1,hf=2,ai=0,vl=1,yl=2,Sl=3,Ml=4,wl=5,Tl=6,pa=7;var ma=301,dr=302,Do=303,Fo=304,fr=1e3,pr=1001,Uo=1002,Yn=1003,Oo=1004;var Ms=1005;var mn=1006,mr=1007;var Jn=1008;var Zn=1009,uf=1010,df=1011,ga=1012,Al=1013,Ji=1014,Ci=1015,oi=1016,El=1017,Rl=1018,ws=1020,ff=35902,pf=35899,mf=1021,gf=1022,Pi=1023,gr=1026,Zi=1027,bf=1028,Cl=1029,Ts=1030,Pl=1031;var Il=1033,ko=33776,Bo=33777,zo=33778,Go=33779,Ll=35840,Nl=35841,Dl=35842,Fl=35843,Ul=36196,Ol=37492,kl=37496,Bl=37488,zl=37489,Ho=37490,Gl=37491,Hl=37808,Wl=37809,Vl=37810,ql=37811,Xl=37812,jl=37813,Kl=37814,Yl=37815,Jl=37816,Zl=37817,$l=37818,Ql=37819,eh=37820,th=37821,nh=36492,ih=36494,sh=36495,rh=36283,ah=36284,Wo=36285,oh=36286;var ch=2300,Vo=2301;var lh=0,ba=1,br=2;var hh=0,xf=1,As="",ci="srgb",Pn="srgb-linear",uh="linear",Lt="srgb";var _f=512,vf=513,yf=514,dh=515,Sf=516,Mf=517,fh=518,ph=519;var mh="300 es",gh=2e3;function Vm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ar(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function wf(){let e=ar("canvas");return e.style.display="block",e}var Uu={},or=null;function oa(...e){let t="THREE."+e.shift();if(or)or("log",t,...e);else console.log(t,...e)}function Tf(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Qe(...e){e=Tf(e);let t="THREE."+e.shift();if(or)or("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function ot(...e){e=Tf(e);let t="THREE."+e.shift();if(or)or("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function _s(...e){let t=e.join(" ");if(t in Uu)return;Uu[t]=!0,Qe(...e)}function Af(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Ef={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class li{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ou=1234567,ia=Math.PI/180,vs=180/Math.PI;function $n(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[e&255]+dn[e>>8&255]+dn[e>>16&255]+dn[e>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[n&63|128]+dn[n>>8&255]+"-"+dn[n>>16&255]+dn[n>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function dt(e,t,n){return Math.max(t,Math.min(n,e))}function bh(e,t){return(e%t+t)%t}function Xm(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function jm(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function sa(e,t,n){return(1-n)*e+n*t}function Km(e,t,n,i){return sa(e,t,1-Math.exp(-n*i))}function Ym(e,t=1){return t-Math.abs(bh(e,t*2)-t)}function Jm(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function Zm(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function $m(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Qm(e,t){return e+Math.random()*(t-e)}function eg(e){return e*(.5-Math.random())}function tg(e){if(e!==void 0)Ou=e;let t=Ou+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ng(e){return e*ia}function ig(e){return e*vs}function sg(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function rg(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function xh(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function ag(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),c=a(n/2),l=r((t+i)/2),u=a((t+i)/2),d=r((t-i)/2),h=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":e.set(o*u,c*d,c*h,o*l);break;case"YZY":e.set(c*h,o*u,c*d,o*l);break;case"ZXZ":e.set(c*d,c*h,o*u,o*l);break;case"XZX":e.set(o*u,c*g,c*f,o*l);break;case"YXY":e.set(c*f,o*u,c*g,o*l);break;case"ZYZ":e.set(c*g,c*f,o*u,o*l);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qo(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _h(e,t){if(t.constructor===Float32Array)return e;let n=qo(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function vh(e,t){if(t.constructor===Float32Array)return e;let n=qo(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var In={DEG2RAD:ia,RAD2DEG:vs,generateUUID:$n,clamp:dt,euclideanModulo:bh,mapLinear:Xm,inverseLerp:jm,lerp:sa,damp:Km,pingpong:Ym,smoothstep:Jm,smootherstep:Zm,randInt:$m,randFloat:Qm,randFloatSpread:eg,seededRandom:tg,degToRad:ng,radToDeg:ig,isPowerOfTwo:sg,ceilPowerOfTwo:rg,floorPowerOfTwo:xh,setQuaternionFromProperEuler:ag,normalize:vh,denormalize:_h};class Ee{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],c=n[i+1],l=n[i+2],u=n[i+3],d=s[r+0],h=s[r+1],f=s[r+2],g=s[r+3];if(u!==g||o!==d||c!==h||l!==f){let _=o*d+c*h+l*f+u*g;if(_<0)d=-d,h=-h,f=-f,g=-g,_=-_;let p=1-a;if(_<.9995){let m=Math.acos(_),v=Math.sin(m);p=Math.sin(p*m)/v,a=Math.sin(a*m)/v,o=o*p+d*a,c=c*p+h*a,l=l*p+f*a,u=u*p+g*a}else{o=o*p+d*a,c=c*p+h*a,l=l*p+f*a,u=u*p+g*a;let m=1/Math.sqrt(o*o+c*c+l*l+u*u);o*=m,c*=m,l*=m,u*=m}}e[t]=o,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],c=n[i+2],l=n[i+3],u=s[r],d=s[r+1],h=s[r+2],f=s[r+3];return e[t]=a*f+l*u+o*h-c*d,e[t+1]=o*f+l*d+c*u-a*h,e[t+2]=c*f+l*h+a*d-o*u,e[t+3]=l*f-a*u-o*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,c=a(n/2),l=a(i/2),u=a(s/2),d=o(n/2),h=o(i/2),f=o(s/2);switch(r){case"XYZ":this._x=d*l*u+c*h*f,this._y=c*h*u-d*l*f,this._z=c*l*f+d*h*u,this._w=c*l*u-d*h*f;break;case"YXZ":this._x=d*l*u+c*h*f,this._y=c*h*u-d*l*f,this._z=c*l*f-d*h*u,this._w=c*l*u+d*h*f;break;case"ZXY":this._x=d*l*u-c*h*f,this._y=c*h*u+d*l*f,this._z=c*l*f+d*h*u,this._w=c*l*u-d*h*f;break;case"ZYX":this._x=d*l*u-c*h*f,this._y=c*h*u+d*l*f,this._z=c*l*f-d*h*u,this._w=c*l*u+d*h*f;break;case"YZX":this._x=d*l*u+c*h*f,this._y=c*h*u+d*l*f,this._z=c*l*f-d*h*u,this._w=c*l*u-d*h*f;break;case"XZY":this._x=d*l*u-c*h*f,this._y=c*h*u-d*l*f,this._z=c*l*f+d*h*u,this._w=c*l*u+d*h*f;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],u=t[10],d=n+a+u;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(l-o)*h,this._y=(s-c)*h,this._z=(r-i)*h}else if(n>a&&n>u){let h=2*Math.sqrt(1+n-a-u);this._w=(l-o)/h,this._x=.25*h,this._y=(i+r)/h,this._z=(s+c)/h}else if(a>u){let h=2*Math.sqrt(1+a-n-u);this._w=(s-c)/h,this._x=(i+r)/h,this._y=.25*h,this._z=(o+l)/h}else{let h=2*Math.sqrt(1+u-n-a);this._w=(r-i)/h,this._x=(s+c)/h,this._y=(o+l)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<1e-8)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:c,_w:l}=t;return this._x=n*l+r*a+i*c-s*o,this._y=i*l+r*o+s*a-n*c,this._z=s*l+r*c+n*o-i*a,this._w=r*l-n*a-i*o-s*c,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<.9995){let c=Math.acos(a),l=Math.sin(c);o=Math.sin(o*c)/l,t=Math.sin(t*c)/l,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ku.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,c=2*(r*i-a*n),l=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+o*c+r*u-a*l,this.y=n+o*l+a*c-s*u,this.z=i+o*u+s*l-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kc.copy(this).projectOnVector(e),this.sub(kc)}reflect(e){return this.sub(kc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var kc=new H,ku=new Ht;class ct{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,c){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,c)}set(e,t,n,i,s,r,a,o,c){let l=this.elements;return l[0]=e,l[1]=i,l[2]=a,l[3]=t,l[4]=s,l[5]=o,l[6]=n,l[7]=r,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],c=n[1],l=n[4],u=n[7],d=n[2],h=n[5],f=n[8],g=i[0],_=i[3],p=i[6],m=i[1],v=i[4],S=i[7],x=i[2],w=i[5],A=i[8];return s[0]=r*g+a*m+o*x,s[3]=r*_+a*v+o*w,s[6]=r*p+a*S+o*A,s[1]=c*g+l*m+u*x,s[4]=c*_+l*v+u*w,s[7]=c*p+l*S+u*A,s[2]=d*g+h*m+f*x,s[5]=d*_+h*v+f*w,s[8]=d*p+h*S+f*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],l=e[8];return t*r*l-t*a*c-n*s*l+n*a*o+i*s*c-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],l=e[8],u=l*r-a*c,d=a*o-l*s,h=c*s-r*o,f=t*u+n*d+i*h;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=u*g,e[1]=(i*c-l*n)*g,e[2]=(a*n-i*r)*g,e[3]=d*g,e[4]=(l*t-i*o)*g,e[5]=(i*s-a*t)*g,e[6]=h*g,e[7]=(n*o-c*t)*g,e[8]=(r*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),c=Math.sin(s);return this.set(n*o,n*c,-n*(o*r+c*a)+r+e,-i*c,i*o,-i*(-c*r+o*a)+a+t,0,0,1),this}scale(e,t){return _s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bc.makeScale(e,t)),this}rotate(e){return _s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bc.makeRotation(-e)),this}translate(e,t){return _s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bc.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Bc=new ct,Bu=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zu=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function og(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Bu,fromXYZ:zu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Bu,fromXYZ:zu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var gt=og();function Ei(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function rr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Gs;class yh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Gs===void 0)Gs=ar("canvas");Gs.width=e.width,Gs.height=e.height;let i=Gs.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ei(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Ei(t[n]/255)*255);else t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var cg=0;class xa{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(zc(i[r].image));else s.push(zc(i[r]))}else s=zc(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function zc(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return yh.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Qe("Texture: Unable to serialize Texture."),{}}var lg=0,Gc=new H;class Wt extends li{constructor(e=Wt.DEFAULT_IMAGE,t=Wt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,c=Wt.DEFAULT_ANISOTROPY,l=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=$n(),this.name="",this.source=new xa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=300;Wt.DEFAULT_ANISOTROPY=1;class Ct{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<1e-4)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=.01,a=.1,o=e.elements,c=o[0],l=o[4],u=o[8],d=o[1],h=o[5],f=o[9],g=o[2],_=o[6],p=o[10];if(Math.abs(l-d)<.01&&Math.abs(u-g)<.01&&Math.abs(f-_)<.01){if(Math.abs(l+d)<.1&&Math.abs(u+g)<.1&&Math.abs(f+_)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,S=(h+1)/2,x=(p+1)/2,w=(l+d)/4,A=(u+g)/4,b=(f+_)/4;if(v>S&&v>x)if(v<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(v),i=w/n,s=A/n;else if(S>x)if(S<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(S),n=w/i,s=b/i;else if(x<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(x),n=A/s,i=b/s;return this.set(n,i,s,t),this}let m=Math.sqrt((_-f)*(_-f)+(u-g)*(u-g)+(d-l)*(d-l));if(Math.abs(m)<.001)m=1;return this.x=(_-f)/m,this.y=(u-g)/m,this.z=(d-l)/m,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sh extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Wt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)if(this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0)this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new xa(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends Sh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Xo extends Wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mh extends Wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class at{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,c,l,u,d,h,f,g,_){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,c,l,u,d,h,f,g,_)}set(e,t,n,i,s,r,a,o,c,l,u,d,h,f,g,_){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=o,p[2]=c,p[6]=l,p[10]=u,p[14]=d,p[3]=h,p[7]=f,p[11]=g,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new at().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Hs.setFromMatrixColumn(e,0).length(),s=1/Hs.setFromMatrixColumn(e,1).length(),r=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),c=Math.sin(i),l=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=r*l,h=r*u,f=a*l,g=a*u;t[0]=o*l,t[4]=-o*u,t[8]=c,t[1]=h+f*c,t[5]=d-g*c,t[9]=-a*o,t[2]=g-d*c,t[6]=f+h*c,t[10]=r*o}else if(e.order==="YXZ"){let d=o*l,h=o*u,f=c*l,g=c*u;t[0]=d+g*a,t[4]=f*a-h,t[8]=r*c,t[1]=r*u,t[5]=r*l,t[9]=-a,t[2]=h*a-f,t[6]=g+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*l,h=o*u,f=c*l,g=c*u;t[0]=d-g*a,t[4]=-r*u,t[8]=f+h*a,t[1]=h+f*a,t[5]=r*l,t[9]=g-d*a,t[2]=-r*c,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*l,h=r*u,f=a*l,g=a*u;t[0]=o*l,t[4]=f*c-h,t[8]=d*c+g,t[1]=o*u,t[5]=g*c+d,t[9]=h*c-f,t[2]=-c,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,h=r*c,f=a*o,g=a*c;t[0]=o*l,t[4]=g-d*u,t[8]=f*u+h,t[1]=u,t[5]=r*l,t[9]=-a*l,t[2]=-c*l,t[6]=h*u+f,t[10]=d-g*u}else if(e.order==="XZY"){let d=r*o,h=r*c,f=a*o,g=a*c;t[0]=o*l,t[4]=-u,t[8]=c*l,t[1]=d*u+g,t[5]=r*l,t[9]=h*u-f,t[2]=f*u-h,t[6]=a*l,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hg,e,ug)}lookAt(e,t,n){let i=this.elements;if(En.subVectors(e,t),En.lengthSq()===0)En.z=1;if(En.normalize(),Hi.crossVectors(n,En),Hi.lengthSq()===0){if(Math.abs(n.z)===1)En.x+=1e-4;else En.z+=1e-4;En.normalize(),Hi.crossVectors(n,En)}return Hi.normalize(),eo.crossVectors(En,Hi),i[0]=Hi.x,i[4]=eo.x,i[8]=En.x,i[1]=Hi.y,i[5]=eo.y,i[9]=En.y,i[2]=Hi.z,i[6]=eo.z,i[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],c=n[12],l=n[1],u=n[5],d=n[9],h=n[13],f=n[2],g=n[6],_=n[10],p=n[14],m=n[3],v=n[7],S=n[11],x=n[15],w=i[0],A=i[4],b=i[8],y=i[12],P=i[1],z=i[5],L=i[9],O=i[13],F=i[2],M=i[6],D=i[10],C=i[14],R=i[3],Q=i[7],B=i[11],X=i[15];return s[0]=r*w+a*P+o*F+c*R,s[4]=r*A+a*z+o*M+c*Q,s[8]=r*b+a*L+o*D+c*B,s[12]=r*y+a*O+o*C+c*X,s[1]=l*w+u*P+d*F+h*R,s[5]=l*A+u*z+d*M+h*Q,s[9]=l*b+u*L+d*D+h*B,s[13]=l*y+u*O+d*C+h*X,s[2]=f*w+g*P+_*F+p*R,s[6]=f*A+g*z+_*M+p*Q,s[10]=f*b+g*L+_*D+p*B,s[14]=f*y+g*O+_*C+p*X,s[3]=m*w+v*P+S*F+x*R,s[7]=m*A+v*z+S*M+x*Q,s[11]=m*b+v*L+S*D+x*B,s[15]=m*y+v*O+S*C+x*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],c=e[13],l=e[2],u=e[6],d=e[10],h=e[14],f=e[3],g=e[7],_=e[11],p=e[15],m=o*h-c*d,v=a*h-c*u,S=a*d-o*u,x=r*h-c*l,w=r*d-o*l,A=r*u-a*l;return t*(g*m-_*v+p*S)-n*(f*m-_*x+p*w)+i*(f*v-g*x+p*A)-s*(f*S-g*w+_*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],c=e[6],l=e[10];return t*(r*l-a*c)-n*(s*l-a*o)+i*(s*c-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],l=e[8],u=e[9],d=e[10],h=e[11],f=e[12],g=e[13],_=e[14],p=e[15],m=t*a-n*r,v=t*o-i*r,S=t*c-s*r,x=n*o-i*a,w=n*c-s*a,A=i*c-s*o,b=l*g-u*f,y=l*_-d*f,P=l*p-h*f,z=u*_-d*g,L=u*p-h*g,O=d*p-h*_,F=m*O-v*L+S*z+x*P-w*y+A*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/F;return e[0]=(a*O-o*L+c*z)*M,e[1]=(i*L-n*O-s*z)*M,e[2]=(g*A-_*w+p*x)*M,e[3]=(d*w-u*A-h*x)*M,e[4]=(o*P-r*O-c*y)*M,e[5]=(t*O-i*P+s*y)*M,e[6]=(_*S-f*A-p*v)*M,e[7]=(l*A-d*S+h*v)*M,e[8]=(r*L-a*P+c*b)*M,e[9]=(n*P-t*L-s*b)*M,e[10]=(f*w-g*S+p*m)*M,e[11]=(u*S-l*w-h*m)*M,e[12]=(a*y-r*z-o*b)*M,e[13]=(t*z-n*y+i*b)*M,e[14]=(g*v-f*x-_*m)*M,e[15]=(l*x-u*v+d*m)*M,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,c=s*r,l=s*a;return this.set(c*r+n,c*a-i*o,c*o+i*a,0,c*a+i*o,l*a+n,l*o-i*r,0,c*o-i*a,l*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,c=s+s,l=r+r,u=a+a,d=s*c,h=s*l,f=s*u,g=r*l,_=r*u,p=a*u,m=o*c,v=o*l,S=o*u,{x,y:w,z:A}=n;return i[0]=(1-(g+p))*x,i[1]=(h+S)*x,i[2]=(f-v)*x,i[3]=0,i[4]=(h-S)*w,i[5]=(1-(d+p))*w,i[6]=(_+m)*w,i[7]=0,i[8]=(f+v)*A,i[9]=(_-m)*A,i[10]=(1-(d+g))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Hs.set(i[0],i[1],i[2]).length(),a=Hs.set(i[4],i[5],i[6]).length(),o=Hs.set(i[8],i[9],i[10]).length();if(s<0)r=-r;qn.copy(this);let c=1/r,l=1/a,u=1/o;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=l,qn.elements[5]*=l,qn.elements[6]*=l,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,t.setFromRotationMatrix(qn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2e3,o=!1){let c=this.elements,l=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),h=(n+i)/(n-i),f,g;if(o)f=s/(r-s),g=r*s/(r-s);else if(a===2e3)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===2001)f=-r/(r-s),g=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2e3,o=!1){let c=this.elements,l=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),h=-(n+i)/(n-i),f,g;if(o)f=1/(r-s),g=r/(r-s);else if(a===2e3)f=-2/(r-s),g=-(r+s)/(r-s);else if(a===2001)f=-1/(r-s),g=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Hs=new H,qn=new at,hg=new H(0,0,0),ug=new H(1,1,1),Hi=new H,eo=new H,En=new H,Gu=new at,Hu=new Ht;class tn{constructor(e=0,t=0,n=0,i=tn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],c=i[5],l=i[9],u=i[2],d=i[6],h=i[10];switch(t){case"XYZ":if(this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-l,h),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,c),this._z=0;break;case"YXZ":if(this._x=Math.asin(-dt(l,-1,1)),Math.abs(l)<.9999999)this._y=Math.atan2(a,h),this._z=Math.atan2(o,c);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999)this._y=Math.atan2(-u,h),this._z=Math.atan2(-r,c);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999)this._x=Math.atan2(d,h),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,c);break;case"YZX":if(this._z=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(a,h);break;case"XZY":if(this._z=Math.asin(-dt(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(d,c),this._y=Math.atan2(a,s);else this._x=Math.atan2(-l,h),this._y=0;break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hu.setFromEuler(this),this.setFromQuaternion(Hu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}tn.DEFAULT_ORDER="XYZ";class jo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var dg=0,Wu=new H,Ws=new Ht,yi=new at,to=new H,Vr=new H,fg=new H,pg=new Ht,Vu=new H(1,0,0),qu=new H(0,1,0),Xu=new H(0,0,1),ju={type:"added"},mg={type:"removed"},Vs={type:"childadded",child:null},Hc={type:"childremoved",child:null};class wt extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();let e=new H,t=new tn,n=new Ht,i=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new at},normalMatrix:{value:new ct}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(Vu,e)}rotateY(e){return this.rotateOnAxis(qu,e)}rotateZ(e){return this.rotateOnAxis(Xu,e)}translateOnAxis(e,t){return Wu.copy(e).applyQuaternion(this.quaternion),this.position.add(Wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vu,e)}translateY(e){return this.translateOnAxis(qu,e)}translateZ(e){return this.translateOnAxis(Xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)to.copy(e);else to.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)yi.lookAt(Vr,to,this.up);else yi.lookAt(to,Vr,this.up);if(this.quaternion.setFromRotationMatrix(yi),i)yi.extractRotation(i.matrixWorld),Ws.setFromRotationMatrix(yi),this.quaternion.premultiply(Ws.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return ot("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ju),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null;else ot("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(mg),Hc.child=e,this.dispatchEvent(Hc),Hc.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld);return e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ju),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,e,fg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,pg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null)i.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let c=0,l=o.length;c<l;c++){let u=o[c];s(e.shapes,u)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,c=this.material.length;o<c;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),c=r(e.textures),l=r(e.images),u=r(e.shapes),d=r(e.skeletons),h=r(e.animations),f=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(c.length>0)n.textures=c;if(l.length>0)n.images=l;if(u.length>0)n.shapes=u;if(d.length>0)n.skeletons=d;if(h.length>0)n.animations=h;if(f.length>0)n.nodes=f}return n.object=i,n;function r(a){let o=[];for(let c in a){let l=a[c];delete l.metadata,o.push(l)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}wt.DEFAULT_UP=new H(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ot extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}var gg={type:"move"};class _a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let g of e.hand.values()){let _=t.getJointPose(g,n),p=this._getHandJoint(c,g);if(_!==null)p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius;p.visible=_!==null}let l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=l.position.distanceTo(u.position),h=.02,f=.005;if(c.inputState.pinching&&d>h+f)c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!c.inputState.pinching&&d<=h-f)c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(gg)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(c!==null)c.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},no={h:0,s:0,l:0};function Wc(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return e+(t-e)*6*n;if(n<.5)return t;if(n<.6666666666666666)return e+(t-e)*6*(.6666666666666666-n);return e}class Ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=gt.workingColorSpace){if(e=bh(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Wc(r,s,e+.3333333333333333),this.g=Wc(r,s,e),this.b=Wc(r,s,e-.3333333333333333)}return gt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Rf[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Qe("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return gt.workingToColorSpace(fn.copy(this),e),Math.round(dt(fn.r*255,0,255))*65536+Math.round(dt(fn.g*255,0,255))*256+Math.round(dt(fn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(fn.copy(this),t);let{r:n,g:i,b:s}=fn,r=Math.max(n,i,s),a=Math.min(n,i,s),o,c,l=(a+r)/2;if(a===r)o=0,c=0;else{let u=r-a;switch(c=l<=.5?u/(r+a):u/(2-r-a),r){case n:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-n)/u+2;break;case s:o=(n-i)/u+4;break}o/=6}return e.h=o,e.s=c,e.l=l,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e="srgb"){gt.workingToColorSpace(fn.copy(this),e);let{r:t,g:n,b:i}=fn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(no);let n=sa(Wi.h,no.h,t),i=sa(Wi.s,no.s,t),s=sa(Wi.l,no.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var fn=new Ye;Ye.NAMES=Rf;class Ko extends wt{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Xn=new H,Si=new H,Vc=new H,Mi=new H,qs=new H,Xs=new H,Ku=new H,qc=new H,Xc=new H,jc=new H,Kc=new Ct,Yc=new Ct,Jc=new Ct;class Cn{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Xn.subVectors(e,t),i.cross(Xn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Xn.subVectors(i,t),Si.subVectors(n,t),Vc.subVectors(e,t);let r=Xn.dot(Xn),a=Xn.dot(Si),o=Xn.dot(Vc),c=Si.dot(Si),l=Si.dot(Vc),u=r*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,h=(c*o-a*l)*d,f=(r*l-a*o)*d;return s.set(1-h-f,f,h)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Mi)===null)return!1;return Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Mi)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Mi.x),o.addScaledVector(r,Mi.y),o.addScaledVector(a,Mi.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Kc.setScalar(0),Yc.setScalar(0),Jc.setScalar(0),Kc.fromBufferAttribute(e,t),Yc.fromBufferAttribute(e,n),Jc.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Kc,s.x),r.addScaledVector(Yc,s.y),r.addScaledVector(Jc,s.z),r}static isFrontFacing(e,t,n,i){return Xn.subVectors(n,t),Si.subVectors(e,t),Xn.cross(Si).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Xn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return Cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Cn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;qs.subVectors(i,n),Xs.subVectors(s,n),qc.subVectors(e,n);let o=qs.dot(qc),c=Xs.dot(qc);if(o<=0&&c<=0)return t.copy(n);Xc.subVectors(e,i);let l=qs.dot(Xc),u=Xs.dot(Xc);if(l>=0&&u<=l)return t.copy(i);let d=o*u-l*c;if(d<=0&&o>=0&&l<=0&&o-l>0)return r=o/(o-l),t.copy(n).addScaledVector(qs,r);jc.subVectors(e,s);let h=qs.dot(jc),f=Xs.dot(jc);if(f>=0&&h<=f)return t.copy(s);let g=h*c-o*f;if(g<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(n).addScaledVector(Xs,a);let _=l*f-h*u;if(_<=0&&u-l>=0&&h-f>=0)return Ku.subVectors(s,i),a=(u-l)/(u-l+(h-f)),t.copy(i).addScaledVector(Ku,a);let p=1/(_+g+d);return r=g*p,a=d*p,t.copy(n).addScaledVector(qs,r).addScaledVector(Xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class On{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,jn);else jn.fromBufferAttribute(s,r);jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();io.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();io.copy(n.boundingBox)}io.applyMatrix4(e.matrixWorld),this.union(io)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qr),so.subVectors(this.max,qr),js.subVectors(e.a,qr),Ks.subVectors(e.b,qr),Ys.subVectors(e.c,qr),Vi.subVectors(Ks,js),qi.subVectors(Ys,Ks),ps.subVectors(js,Ys);let t=[0,-Vi.z,Vi.y,0,-qi.z,qi.y,0,-ps.z,ps.y,Vi.z,0,-Vi.x,qi.z,0,-qi.x,ps.z,0,-ps.x,-Vi.y,Vi.x,0,-qi.y,qi.x,0,-ps.y,ps.x,0];if(!Zc(t,js,Ks,Ys,so))return!1;if(t=[1,0,0,0,1,0,0,0,1],!Zc(t,js,Ks,Ys,so))return!1;return ro.crossVectors(Vi,qi),t=[ro.x,ro.y,ro.z],Zc(t,js,Ks,Ys,so)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var wi=[new H,new H,new H,new H,new H,new H,new H,new H],jn=new H,io=new On,js=new H,Ks=new H,Ys=new H,Vi=new H,qi=new H,ps=new H,qr=new H,so=new H,ro=new H,ms=new H;function Zc(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){ms.fromArray(e,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),c=t.dot(ms),l=n.dot(ms),u=i.dot(ms);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Qt=new H,ao=new Ee,bg=0;class Kt extends li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?qo(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_h(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vh(e,this.array)}}class Yo extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Jo extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ft extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var xg=new On,Xr=new H,$c=new H;class gn{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else xg.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xr.subVectors(e,this.center);let t=Xr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Xr,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else $c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xr.copy(e.center).add($c)),this.expandByPoint(Xr.copy(e.center).sub($c));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var _g=0,Fn=new at,Qc=new wt,Js=new H,Rn=new On,jr=new On,on=new H;class At extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new(Vm(e)?Jo:Yo)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new ct().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return Qc.lookAt(e),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new On;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Rn.setFromBufferAttribute(s),this.morphTargetsRelative)on.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(on);else this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new gn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(jr.setFromBufferAttribute(a),this.morphTargetsRelative)on.addVectors(Rn.min,jr.min),Rn.expandByPoint(on),on.addVectors(Rn.max,jr.max),Rn.expandByPoint(on);else Rn.expandByPoint(jr.min),Rn.expandByPoint(jr.max)}Rn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)on.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(on));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++){if(on.fromBufferAttribute(a,c),o)Js.fromBufferAttribute(e,c),on.add(Js);i=Math.max(i,n.distanceToSquared(on))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],c=new Uint8Array(n.count);for(let y=0;y<n.count;y++)a[y]=new H,o[y]=new H;let l=new H,u=new H,d=new H,h=new Ee,f=new Ee,g=new Ee,_=new H,p=new H;function m(y,P,z){c[y]=c[P]=c[z]=1,l.fromBufferAttribute(n,y),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,z),h.fromBufferAttribute(s,y),f.fromBufferAttribute(s,P),g.fromBufferAttribute(s,z),u.sub(l),d.sub(l),f.sub(h),g.sub(h);let L=1/(f.x*g.y-g.x*f.y);if(!isFinite(L))return;_.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(L),p.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(L),a[y].add(_),a[P].add(_),a[z].add(_),o[y].add(p),o[P].add(p),o[z].add(p)}let v=this.groups;if(v.length===0)v=[{start:0,count:e.count}];for(let y=0,P=v.length;y<P;++y){let z=v[y],{start:L,count:O}=z;for(let F=L,M=L+O;F<M;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let S=new H,x=new H,w=new H,A=new H;function b(y){w.fromBufferAttribute(i,y),A.copy(w);let P=a[y];S.copy(P),S.sub(w.multiplyScalar(w.dot(P))).normalize(),x.crossVectors(A,P);let L=x.dot(o[y])<0?-1:1;r.setXYZW(y,S.x,S.y,S.z,L)}for(let y=0,P=n.count;y<P;++y)if(c[y])b(y);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new H,s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,h=e.count;d<h;d+=3){let f=e.getX(d+0),g=e.getX(d+1),_=e.getX(d+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),l.subVectors(r,s),u.subVectors(i,s),l.cross(u),a.fromBufferAttribute(n,f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),a.add(l),o.add(l),c.add(l),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),l.subVectors(r,s),u.subVectors(i,s),l.cross(u),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,o){let{array:c,itemSize:l,normalized:u}=a,d=new c.constructor(o.length*l),h=0,f=0;for(let g=0,_=o.length;g<_;g++){if(a.isInterleavedBufferAttribute)h=o[g]*a.data.stride+a.offset;else h=o[g]*l;for(let p=0;p<l;p++)d[f++]=c[h++]}return new Kt(d,l,u)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new At,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],c=e(o,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let o=[],c=s[a];for(let l=0,u=c.length;l<u;l++){let d=c[l],h=e(d,n);o.push(h)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)if(o[c]!==void 0)e[c]=o[c];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],l=[];for(let u=0,d=c.length;u<d;u++){let h=c[u];l.push(h.toJSON(e.data))}if(l.length>0)i[o]=l,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(t))}let s=e.morphAttributes;for(let c in s){let l=[],u=s[c];for(let d=0,h=u.length;d<h;d++)l.push(u[d].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,l=r.length;c<l;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xr{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=Yu(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=this.array.slice(0).buffer;let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=Yu(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Yu(e){if(e.buffer._uuid===void 0)e.buffer._uuid=$n();if(e.byteOffset===0&&e.byteLength===e.buffer.byteLength)return e.buffer._uuid;return e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var Sn=new H;class Ki{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?qo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];if(this.normalized)t=this._denormalize(t);return t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];if(this.normalized)t=this._denormalize(t);return t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];if(this.normalized)t=this._denormalize(t);return t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];if(this.normalized)t=this._denormalize(t);return t}setXY(e,t,n){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Kt(new this.array.constructor(t),this.itemSize,this.normalized)}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.clone(e);return new Ki(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(e){if(e===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_h(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vh(e,this.data.array)}}var el=new H,vg=new H,yg=new ct;class si{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=el.subVectors(n,t).cross(vg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(el),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yg.getNormalMatrix(e),i=this.coplanarPoint(el).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Sg=0;class Mn extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Ye().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new si().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Ee().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class va extends Mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Zs,Kr=new H,$s=new H,Qs=new H,er=new Ee,Yr=new Ee,Cf=new at,oo=new H,Jr=new H,co=new H,Ju=new Ee,tl=new Ee,Zu=new Ee;class Zo extends wt{constructor(e=new va){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new At;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xr(t,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new Ki(n,3,0,!1)),Zs.setAttribute("uv",new Ki(n,2,3,!1))}this.geometry=Zs,this.material=e,this.center=new Ee(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){if(e.camera===null)ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if($s.setFromMatrixScale(this.matrixWorld),Cf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)$s.multiplyScalar(-Qs.z);let n=this.material.rotation,i,s;if(n!==0)s=Math.cos(n),i=Math.sin(n);let r=this.center;lo(oo.set(-.5,-.5,0),Qs,r,$s,i,s),lo(Jr.set(.5,-.5,0),Qs,r,$s,i,s),lo(co.set(.5,.5,0),Qs,r,$s,i,s),Ju.set(0,0),tl.set(1,0),Zu.set(1,1);let a=e.ray.intersectTriangle(oo,Jr,co,!1,Kr);if(a===null){if(lo(Jr.set(-.5,.5,0),Qs,r,$s,i,s),tl.set(0,1),a=e.ray.intersectTriangle(oo,co,Jr,!1,Kr),a===null)return}let o=e.ray.origin.distanceTo(Kr);if(o<e.near||o>e.far)return;t.push({distance:o,point:Kr.clone(),uv:Cn.getInterpolation(Kr,oo,Jr,co,Ju,tl,Zu,new Ee),face:null,object:this})}copy(e,t){if(super.copy(e,t),e.center!==void 0)this.center.copy(e.center);return this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function lo(e,t,n,i,s,r){if(er.subVectors(e,n).addScalar(.5).multiply(i),s!==void 0)Yr.x=r*er.x-s*er.y,Yr.y=s*er.x+r*er.y;else Yr.copy(er);e.copy(t),e.x+=Yr.x,e.y+=Yr.y,e.applyMatrix4(Cf)}var Ti=new H,nl=new H,ho=new H,uo=new H;class _r{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){nl.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),uo.copy(this.origin).sub(nl);let s=e.distanceTo(t)*.5,r=-this.direction.dot(ho),a=uo.dot(this.direction),o=-uo.dot(ho),c=uo.lengthSq(),l=Math.abs(1-r*r),u,d,h,f;if(l>0)if(u=r*o-a,d=r*a-o,f=s*l,u>=0)if(d>=-f)if(d<=f){let g=1/l;u*=g,d*=g,h=u*(u+r*d+2*a)+d*(r*u+d+2*o)+c}else d=s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+c;else d=-s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+c;else if(d<=-f)u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-o),s),h=-u*u+d*(d+2*o)+c;else if(d<=f)u=0,d=Math.min(Math.max(-s,-o),s),h=d*(d+2*o)+c;else u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-o),s),h=-u*u+d*(d+2*o)+c;else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+c;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(nl).addScaledVector(ho,d);return h}intersectSphere(e,t){if(e.radius<0)return null;Ti.subVectors(e.center,this.origin);let n=Ti.dot(this.direction),i=Ti.dot(Ti)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;if(c>=0)n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c;else n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c;if(l>=0)s=(e.min.y-d.y)*l,r=(e.max.y-d.y)*l;else s=(e.max.y-d.y)*l,r=(e.min.y-d.y)*l;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)a=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u;else a=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:c,z:l}=a,u=e.x-r.x,d=e.y-r.y,h=e.z-r.z,f=t.x-r.x,g=t.y-r.y,_=t.z-r.z,p=n.x-r.x,m=n.y-r.y,v=n.z-r.z,S=Math.abs(o),x=Math.abs(c),w=Math.abs(l),A,b,y,P,z,L,O,F,M,D,C,R;if(S>=x&&S>=w)if(y=o,L=u,M=f,R=p,o>=0)A=c,b=l,P=d,z=h,O=g,F=_,D=m,C=v;else A=l,b=c,P=h,z=d,O=_,F=g,D=v,C=m;else if(x>=w)if(y=c,L=d,M=g,R=m,c>=0)A=l,b=o,P=h,z=u,O=_,F=f,D=v,C=p;else A=o,b=l,P=u,z=h,O=f,F=_,D=p,C=v;else if(y=l,L=h,M=_,R=v,l>=0)A=o,b=c,P=u,z=d,O=f,F=g,D=p,C=m;else A=c,b=o,P=d,z=u,O=g,F=f,D=m,C=p;if(y===0)return null;let Q=A/y,B=b/y,X=1/y,Y=P-Q*L,oe=z-B*L,K=O-Q*M,ce=F-B*M,ve=D-Q*R,Te=C-B*R,Ce=ve*ce-Te*K,Se=Y*Te-oe*ve,Ze=K*oe-ce*Y;if(i){if(Ce<0||Se<0||Ze<0)return null}else if((Ce<0||Se<0||Ze<0)&&(Ce>0||Se>0||Ze>0))return null;let W=Ce+Se+Ze;if(W===0)return null;let G=X*(Ce*L+Se*M+Ze*R);if(W>0?G<0:G>0)return null;return this.at(G/W,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qn extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var $u=new at,gs=new _r,fo=new gn,Qu=new H,po=new H,mo=new H,go=new H,il=new H,bo=new H,ed=new H,xo=new H;class Et extends wt{constructor(e=new At,t=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){bo.set(0,0,0);for(let o=0,c=s.length;o<c;o++){let l=a[o],u=s[o];if(l===0)continue;if(il.fromBufferAttribute(u,e),r)bo.addScaledVector(il,l);else bo.addScaledVector(il.sub(t),l)}t.add(bo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(fo.copy(n.boundingSphere),fo.applyMatrix4(s),gs.copy(e.ray).recast(e.near),fo.containsPoint(gs.origin)===!1){if(gs.intersectSphere(fo,Qu)===null)return;if(gs.origin.distanceToSquared(Qu)>(e.far-e.near)**2)return}if($u.copy(s).invert(),gs.copy(e.ray).applyMatrix4($u),n.boundingBox!==null){if(gs.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,gs)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,{groups:d,drawRange:h}=s;if(a!==null)if(Array.isArray(r))for(let f=0,g=d.length;f<g;f++){let _=d[f],p=r[_.materialIndex],m=Math.max(_.start,h.start),v=Math.min(a.count,Math.min(_.start+_.count,h.start+h.count));for(let S=m,x=v;S<x;S+=3){let w=a.getX(S),A=a.getX(S+1),b=a.getX(S+2);if(i=_o(this,p,e,n,c,l,u,w,A,b),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let f=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let _=f,p=g;_<p;_+=3){let m=a.getX(_),v=a.getX(_+1),S=a.getX(_+2);if(i=_o(this,r,e,n,c,l,u,m,v,S),i)i.faceIndex=Math.floor(_/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let f=0,g=d.length;f<g;f++){let _=d[f],p=r[_.materialIndex],m=Math.max(_.start,h.start),v=Math.min(o.count,Math.min(_.start+_.count,h.start+h.count));for(let S=m,x=v;S<x;S+=3){let w=S,A=S+1,b=S+2;if(i=_o(this,p,e,n,c,l,u,w,A,b),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let f=Math.max(0,h.start),g=Math.min(o.count,h.start+h.count);for(let _=f,p=g;_<p;_+=3){let m=_,v=_+1,S=_+2;if(i=_o(this,r,e,n,c,l,u,m,v,S),i)i.faceIndex=Math.floor(_/3),t.push(i)}}}}function Mg(e,t,n,i,s,r,a,o){let c;if(t.side===1)c=i.intersectTriangle(a,r,s,!0,o);else c=i.intersectTriangle(s,r,a,t.side===0,o);if(c===null)return null;xo.copy(o),xo.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(xo);if(l<n.near||l>n.far)return null;return{distance:l,point:xo.clone(),object:e}}function _o(e,t,n,i,s,r,a,o,c,l){e.getVertexPosition(o,po),e.getVertexPosition(c,mo),e.getVertexPosition(l,go);let u=Mg(e,t,n,i,po,mo,go,ed);if(u){let d=new H;if(Cn.getBarycoord(ed,po,mo,go,d),s)u.uv=Cn.getInterpolatedAttribute(s,o,c,l,d,new Ee);if(r)u.uv1=Cn.getInterpolatedAttribute(r,o,c,l,d,new Ee);if(a){if(u.normal=Cn.getInterpolatedAttribute(a,o,c,l,d,new H),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let h={a:o,b:c,c:l,normal:new H,materialIndex:0};Cn.getNormal(po,mo,go,h.normal),u.face=h,u.barycoord=d}return u}var Zr=new Ct,td=new Ct,nd=new Ct,wg=new Ct,id=new at,vo=new H,sl=new gn,sd=new at,rl=new _r;class vr extends Et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new at,this.bindMatrixInverse=new at,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;if(this.boundingBox===null)this.boundingBox=new On;this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vo),this.boundingBox.expandByPoint(vo)}computeBoundingSphere(){let e=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new gn;this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vo),this.boundingSphere.expandByPoint(vo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;if(n===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(sl.copy(this.boundingSphere),sl.applyMatrix4(i),e.ray.intersectsSphere(sl)===!1)return;if(sd.copy(i).invert(),rl.copy(e.ray).applyMatrix4(sd),this.boundingBox!==null){if(rl.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(e,t,rl)}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){if(this.skeleton=e,t===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld;this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();if(s!==1/0)e.multiplyScalar(s);else e.set(1,0,0,0);t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else Qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;if(td.fromBufferAttribute(i.attributes.skinIndex,e),nd.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4)Zr.copy(t),t.set(0,0,0,0);else Zr.set(t.x,t.y,t.z,1),t.set(0,0,0);Zr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let r=nd.getComponent(s);if(r!==0){let a=td.getComponent(s);id.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(wg.copy(Zr).applyMatrix4(id),r)}}if(t.isVector4)t.w=Zr.w;return t.applyMatrix4(this.bindMatrixInverse)}}class ya extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Sa extends Wt{constructor(e=null,t=1,n=1,i,s,r,a,o,c=1003,l=1003,u,d){super(null,r,a,o,c,l,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var rd=new at,Tg=new at;class Ma{constructor(e=[],t=[]){this.uuid=$n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new at)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new at;if(this.bones[e])n.copy(this.bones[e].matrixWorld).invert();this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];if(n)n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];if(n){if(n.parent&&n.parent.isBone)n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld);else n.matrix.copy(n.matrixWorld);n.matrix.decompose(n.position,n.quaternion,n.scale)}}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let a=e[s]?e[s].matrixWorld:Tg;rd.multiplyMatrices(a,t[s]),rd.toArray(n,s*16)}if(i!==null)i.needsUpdate=!0}clone(){return new Ma(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Sa(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],r=t[s];if(r===void 0)Qe("Skeleton: No bone found with UUID:",s),r=new ya;this.bones.push(r),this.boneInverses.push(new at().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let r=t[i];e.bones.push(r.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}}class Kn extends Kt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var tr=new at,ad=new at,yo=[],od=new On,Ag=new at,$r=new Et,Qr=new gn;class hi extends Et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ag)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new On;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),od.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(od)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new gn;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Qr.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),e.ray.intersectsSphere(Qr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,tr),ad.multiplyMatrices(n,tr),$r.matrixWorld=ad,$r.raycast(e,yo);for(let r=0,a=yo.length;r<a;r++){let o=yo[r];o.instanceId=s,o.object=this,t.push(o)}yo.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Sa(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var bs=new gn,Eg=new Ee(.5,.5),So=new H;class Ri{constructor(e=new si,t=new si,n=new si,i=new si,s=new si,r=new si){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],u=s[5],d=s[6],h=s[7],f=s[8],g=s[9],_=s[10],p=s[11],m=s[12],v=s[13],S=s[14],x=s[15];if(i[0].setComponents(c-r,h-l,p-f,x-m).normalize(),i[1].setComponents(c+r,h+l,p+f,x+m).normalize(),i[2].setComponents(c+a,h+u,p+g,x+v).normalize(),i[3].setComponents(c-a,h-u,p-g,x-v).normalize(),n)i[4].setComponents(o,d,_,S).normalize(),i[5].setComponents(c-o,h-d,p-_,x-S).normalize();else if(i[4].setComponents(c-o,h-d,p-_,x-S).normalize(),t===2e3)i[5].setComponents(c+o,h+d,p+_,x+S).normalize();else if(t===2001)i[5].setComponents(o,d,_,S).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=Eg.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(So.x=i.normal.x>0?e.max.x:e.min.x,So.y=i.normal.y>0?e.max.y:e.min.y,So.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(So)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var cd=new at;class $o{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(cd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Ri;n[i].setFromProjectionMatrix(cd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Ri;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new $o().copy(this)}}class wa extends Mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var Io=new H,Lo=new H,ld=new at,ea=new _r,Mo=new gn,al=new H,hd=new H;class yr extends wt{constructor(e=new At,t=new wa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Io.fromBufferAttribute(t,i-1),Lo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Io.distanceTo(Lo);e.setAttribute("lineDistance",new ft(n,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Mo.copy(n.boundingSphere),Mo.applyMatrix4(i),Mo.radius+=s,e.ray.intersectsSphere(Mo)===!1)return;ld.copy(i).invert(),ea.copy(e.ray).applyMatrix4(ld);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,c=this.isLineSegments?2:1,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let g=h,_=f-1;g<_;g+=c){let p=l.getX(g),m=l.getX(g+1),v=wo(this,e,ea,o,p,m,g);if(v)t.push(v)}if(this.isLineLoop){let g=l.getX(f-1),_=l.getX(h),p=wo(this,e,ea,o,g,_,f-1);if(p)t.push(p)}}else{let h=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let g=h,_=f-1;g<_;g+=c){let p=wo(this,e,ea,o,g,g+1,g);if(p)t.push(p)}if(this.isLineLoop){let g=wo(this,e,ea,o,f-1,h,f-1);if(g)t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function wo(e,t,n,i,s,r,a){let o=e.geometry.attributes.position;if(Io.fromBufferAttribute(o,s),Lo.fromBufferAttribute(o,r),n.distanceSqToSegment(Io,Lo,al,hd)>i)return;al.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(al);if(l<t.near||l>t.far)return;return{distance:l,point:hd.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var ud=new H,dd=new H;class Qo extends yr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)ud.fromBufferAttribute(t,i),dd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ud.distanceTo(dd);e.setAttribute("lineDistance",new ft(n,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ec extends yr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Ta extends Mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var fd=new at,dl=new _r,To=new gn,Ao=new H;class $i extends wt{constructor(e=new At,t=new Ta){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(To.copy(n.boundingSphere),To.applyMatrix4(i),To.radius+=s,e.ray.intersectsSphere(To)===!1)return;fd.copy(i).invert(),dl.copy(e.ray).applyMatrix4(fd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,r.start),h=Math.min(c.count,r.start+r.count);for(let f=d,g=h;f<g;f++){let _=c.getX(f);Ao.fromBufferAttribute(u,_),pd(Ao,_,o,i,e,t,this)}}else{let d=Math.max(0,r.start),h=Math.min(u.count,r.start+r.count);for(let f=d,g=h;f<g;f++)Ao.fromBufferAttribute(u,f),pd(Ao,f,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function pd(e,t,n,i,s,r,a){let o=dl.distanceSqToPoint(e);if(o<n){let c=new H;dl.closestPointToPoint(e,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class tc extends Wt{constructor(e=[],t=301,n,i,s,r,a,o,c,l){super(e,t,n,i,s,r,a,o,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nc extends Wt{constructor(e,t,n,i,s,r,a,o,c){super(e,t,n,i,s,r,a,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qi extends Wt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,c,l=1026,u=1){if(l!==1026&&l!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,s,r,a,o,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ic extends Qi{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,c=1026){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,i,s,r,a,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class sc extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ui extends At{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],c=[],l=[],u=[],d=0,h=0;f("z","y","x",-1,-1,n,t,e,r,s,0),f("z","y","x",1,-1,n,t,-e,r,s,1),f("x","z","y",1,1,e,n,t,i,r,2),f("x","z","y",1,-1,e,n,-t,i,r,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(u,2));function f(g,_,p,m,v,S,x,w,A,b,y){let P=S/A,z=x/b,L=S/2,O=x/2,F=w/2,M=A+1,D=b+1,C=0,R=0,Q=new H;for(let B=0;B<D;B++){let X=B*z-O;for(let Y=0;Y<M;Y++){let oe=Y*P-L;Q[g]=oe*m,Q[_]=X*v,Q[p]=F,c.push(Q.x,Q.y,Q.z),Q[g]=0,Q[_]=0,Q[p]=w>0?1:-1,l.push(Q.x,Q.y,Q.z),u.push(Y/A),u.push(1-B/b),C+=1}}for(let B=0;B<b;B++)for(let X=0;X<A;X++){let Y=d+X+M*B,oe=d+X+M*(B+1),K=d+(X+1)+M*(B+1),ce=d+(X+1)+M*B;o.push(Y,oe,ce),o.push(oe,K,ce),R+=6}a.addGroup(h,R,y),h+=R,d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ui(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Es extends At{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let c=this;i=Math.floor(i),s=Math.floor(s);let l=[],u=[],d=[],h=[],f=0,g=[],_=n/2,p=0;if(m(),r===!1){if(e>0)v(!0);if(t>0)v(!1)}this.setIndex(l),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(h,2));function m(){let S=new H,x=new H,w=0,A=(t-e)/n;for(let b=0;b<=s;b++){let y=[],P=b/s,z=P*(t-e)+e;for(let L=0;L<=i;L++){let O=L/i,F=O*o+a,M=Math.sin(F),D=Math.cos(F);x.x=z*M,x.y=-P*n+_,x.z=z*D,u.push(x.x,x.y,x.z),S.set(M,A,D).normalize(),d.push(S.x,S.y,S.z),h.push(O,1-P),y.push(f++)}g.push(y)}for(let b=0;b<i;b++)for(let y=0;y<s;y++){let P=g[y][b],z=g[y+1][b],L=g[y+1][b+1],O=g[y][b+1];if(e>0||y!==0)l.push(P,z,O),w+=3;if(t>0||y!==s-1)l.push(z,L,O),w+=3}c.addGroup(p,w,0),p+=w}function v(S){let x=f,w=new Ee,A=new H,b=0,y=S===!0?e:t,P=S===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,_*P,0),d.push(0,P,0),h.push(.5,.5),f++;let z=f;for(let L=0;L<=i;L++){let F=L/i*o+a,M=Math.cos(F),D=Math.sin(F);A.x=y*D,A.y=_*P,A.z=y*M,u.push(A.x,A.y,A.z),d.push(0,P,0),w.x=M*.5+.5,w.y=D*.5*P+.5,h.push(w.x,w.y),f++}for(let L=0;L<i;L++){let O=x+L,F=z+L;if(S===!0)l.push(F,F+1,O);else l.push(F+1,F,O);b+=3}c.addGroup(p,b,S===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Es(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,c;while(a<=o)if(i=Math.floor(a+(o-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let l=n[i],d=n[i+1]-l,h=(r-l)/d;return(i+h)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new Ee:new H);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,i=[],s=[],r=[],a=new H,o=new at;for(let h=0;h<=e;h++){let f=h/e;i[h]=this.getTangentAt(f,new H)}s[0]=new H,r[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);if(l<=c)c=l,n.set(1,0,0);if(u<=c)c=u,n.set(0,1,0);if(d<=c)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),r[h]=r[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(dt(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(o.makeRotationAxis(a,f))}r[h].crossVectors(i[h],s[h])}if(t===!0){let h=Math.acos(dt(s[0].dot(s[e]),-1,1));if(h/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)h=-h;for(let f=1;f<=e;f++)s[f].applyMatrix4(o.makeRotationAxis(i[f],h*f)),r[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Aa extends kn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new Ee){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=o-this.aX,h=c-this.aY;o=d*l-h*u+this.aX,c=d*u+h*l+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class wh extends Aa{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Th(){let e=0,t=0,n=0,i=0;function s(r,a,o,c){e=r,t=o,n=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var md=new H,gd=new H,ol=new Th,cl=new Th,ll=new Th;class Rs extends kn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new H){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let c,l;if(this.closed||a>0)c=i[(a-1)%s];else gd.subVectors(i[0],i[1]).add(i[0]),c=gd;let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s)l=i[(a+2)%s];else md.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=md;if(this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),h),g=Math.pow(u.distanceToSquared(d),h),_=Math.pow(d.distanceToSquared(l),h);if(g<1e-4)g=1;if(f<1e-4)f=g;if(_<1e-4)_=g;ol.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,f,g,_),cl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,f,g,_),ll.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,f,g,_)}else if(this.curveType==="catmullrom")ol.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),cl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ll.initCatmullRom(c.z,u.z,d.z,l.z,this.tension);return n.set(ol.calc(o),cl.calc(o),ll.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new H().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function bd(e,t,n,i,s){let r=(i-t)*.5,a=(s-n)*.5,o=e*e,c=e*o;return(2*n-2*i+r+a)*c+(-3*n+3*i-2*r-a)*o+r*e+n}function Rg(e,t){let n=1-e;return n*n*t}function Cg(e,t){return 2*(1-e)*e*t}function Pg(e,t){return e*e*t}function ra(e,t,n,i){return Rg(e,t)+Cg(e,n)+Pg(e,i)}function Ig(e,t){let n=1-e;return n*n*n*t}function Lg(e,t){let n=1-e;return 3*n*n*e*t}function Ng(e,t){return 3*(1-e)*e*e*t}function Dg(e,t){return e*e*e*t}function aa(e,t,n,i,s){return Ig(e,t)+Lg(e,n)+Ng(e,i)+Dg(e,s)}class rc extends kn{constructor(e=new Ee,t=new Ee,n=new Ee,i=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ee){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(aa(e,i.x,s.x,r.x,a.x),aa(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ah extends kn{constructor(e=new H,t=new H,n=new H,i=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new H){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(aa(e,i.x,s.x,r.x,a.x),aa(e,i.y,s.y,r.y,a.y),aa(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ac extends kn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Eh extends kn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class oc extends kn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(ra(e,i.x,s.x,r.x),ra(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rh extends kn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(ra(e,i.x,s.x,r.x),ra(e,i.y,s.y,r.y),ra(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cc extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],c=i[r],l=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(bd(a,o.x,c.x,l.x,u.x),bd(a,o.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ee().fromArray(i))}return this}}var fl=Object.freeze({__proto__:null,ArcCurve:wh,CatmullRomCurve3:Rs,CubicBezierCurve:rc,CubicBezierCurve3:Ah,EllipseCurve:Aa,LineCurve:ac,LineCurve3:Eh,QuadraticBezierCurve:oc,QuadraticBezierCurve3:Rh,SplineCurve:cc});class Ch extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),c=o===0?0:1-r/o;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let c=0;c<o.length;c++){let l=o[c];if(n&&n.equals(l))continue;t.push(l),n=l}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new fl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class No extends Ch{constructor(e){if(super(),this.type="Path",this.currentPoint=new Ee,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ac(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new oc(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new rc(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i),new Ee(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new cc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let c=new Aa(e,t,n,i,s,r,a,o);if(this.curves.length>0){let u=c.getPoint(0);if(!u.equals(this.currentPoint))this.lineTo(u.x,u.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ea extends No{constructor(e){super(e),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new No().fromJSON(i))}return this}}function Fg(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=Pf(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i)r=zg(e,t,r,n);if(e.length>80*n){o=e[0],c=e[1];let u=o,d=c;for(let h=n;h<s;h+=n){let f=e[h],g=e[h+1];if(f<o)o=f;if(g<c)c=g;if(f>u)u=f;if(g>d)d=g}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return ca(r,a,n,o,c,l,0),a}function Pf(e,t,n,i,s){let r;if(s===Zg(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=xd(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=xd(a/i|0,e[a],e[a+1],r);if(r&&cr(r,r.next))ha(r),r=r.next;return r}function ys(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(cr(n,n.next)||Gt(n.prev,n,n.next)===0)){if(ha(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function ca(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)qg(e,i,s,r);let o=e;while(e.prev!==e.next){let c=e.prev,l=e.next;if(r?Og(e,i,s,r):Ug(e)){t.push(c.i,e.i,l.i),ha(e),e=l.next,o=l.next;continue}if(e=l,e===o){if(!a)ca(ys(e),t,n,i,s,r,1);else if(a===1)e=kg(ys(e),t),ca(e,t,n,i,s,r,2);else if(a===2)Bg(e,t,n,i,s,r);break}}}function Ug(e){let t=e.prev,n=e,i=e.next;if(Gt(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,c=n.y,l=i.y,u=Math.min(s,r,a),d=Math.min(o,c,l),h=Math.max(s,r,a),f=Math.max(o,c,l),g=i.next;while(g!==t){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&ta(s,o,r,c,a,l,g.x,g.y)&&Gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Og(e,t,n,i){let s=e.prev,r=e,a=e.next;if(Gt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,c,l),g=Math.min(u,d,h),_=Math.max(o,c,l),p=Math.max(u,d,h),m=pl(f,g,t,n,i),v=pl(_,p,t,n,i),{prevZ:S,nextZ:x}=e;while(S&&S.z>=m&&x&&x.z<=v){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&ta(o,u,c,d,l,h,S.x,S.y)&&Gt(S.prev,S,S.next)>=0)return!1;if(S=S.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&ta(o,u,c,d,l,h,x.x,x.y)&&Gt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}while(S&&S.z>=m){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&ta(o,u,c,d,l,h,S.x,S.y)&&Gt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}while(x&&x.z<=v){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&ta(o,u,c,d,l,h,x.x,x.y)&&Gt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function kg(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!cr(i,s)&&Lf(i,n,n.next,s)&&la(i,s)&&la(s,i))t.push(i.i,n.i,s.i),ha(n),ha(n.next),n=e=s;n=n.next}while(n!==e);return ys(n)}function Bg(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&Kg(a,o)){let c=Nf(a,o);a=ys(a,a.next),c=ys(c,c.next),ca(a,t,n,i,s,r,0),ca(c,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function zg(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:e.length,l=Pf(e,o,c,i,!1);if(l===l.next)l.steiner=!0;s.push(jg(l))}s.sort(Gg);for(let r=0;r<s.length;r++)n=Hg(s[r],n);return n}function Gg(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function Hg(e,t){let n=Wg(e,t);if(!n)return t;let i=Nf(n,e);return ys(i,i.next),ys(n,n.next)}function Wg(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(cr(e,n))return n;do{if(cr(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r){if(r=d,a=n.x<n.next.x?n:n.next,d===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;n=a;do{if(i>=n.x&&n.x>=c&&i!==n.x&&If(s<l?i:r,s,c,l,s<l?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);if(la(n,e)&&(d<u||d===u&&(n.x>a.x||n.x===a.x&&Vg(a,n))))a=n,u=d}n=n.next}while(n!==o);return a}function Vg(e,t){return Gt(e.prev,e,t.prev)<0&&Gt(t.next,e,e.next)<0}function qg(e,t,n,i){let s=e;do{if(s.z===0)s.z=pl(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Xg(s)}function Xg(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let l=0;l<n;l++)if(o++,a=a.nextZ,!a)break;let c=n;while(o>0||c>0&&a){if(o!==0&&(c===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,c--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function pl(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function jg(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function If(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function ta(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&If(e,t,n,i,s,r,a,o)}function Kg(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Yg(e,t)&&(la(e,t)&&la(t,e)&&Jg(e,t)&&(Gt(e.prev,e,t.prev)||Gt(e,t.prev,t))||cr(e,t)&&Gt(e.prev,e,e.next)>0&&Gt(t.prev,t,t.next)>0)}function Gt(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function cr(e,t){return e.x===t.x&&e.y===t.y}function Lf(e,t,n,i){let s=Ro(Gt(e,t,n)),r=Ro(Gt(e,t,i)),a=Ro(Gt(n,i,e)),o=Ro(Gt(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&Eo(e,n,t))return!0;if(r===0&&Eo(e,i,t))return!0;if(a===0&&Eo(n,e,i))return!0;if(o===0&&Eo(n,t,i))return!0;return!1}function Eo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ro(e){return e>0?1:e<0?-1:0}function Yg(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Lf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function la(e,t){return Gt(e.prev,e,e.next)<0?Gt(e,t,e.next)>=0&&Gt(e,e.prev,t)>=0:Gt(e,t,e.prev)<0||Gt(e,e.next,t)<0}function Jg(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Nf(e,t){let n=ml(e.i,e.x,e.y),i=ml(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function xd(e,t,n,i){let s=ml(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function ha(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function ml(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zg(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class Df{static triangulate(e,t,n=2){return Fg(e,t,n)}}class xs{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return xs.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];_d(e),vd(n,e);let r=e.length;t.forEach(_d);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,vd(n,t[o]);let a=Df.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function _d(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function vd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class Ra extends At{constructor(e=new Ea([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let c=e[a];r(c)}this.setAttribute("position",new ft(i,3)),this.setAttribute("uv",new ft(s,2)),this.computeVertexNormals();function r(a){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:h-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:$g,v,S=!1,x,w,A,b;if(p){v=p.getSpacedPoints(l),S=!0,d=!1;let U=p.isCatmullRomCurve3?p.closed:!1;x=p.computeFrenetFrames(l,U),w=new H,A=new H,b=new H}if(!d)_=0,h=0,f=0,g=0;let y=a.extractPoints(c),{shape:P,holes:z}=y;if(!xs.isClockWise(P)){P=P.reverse();for(let U=0,V=z.length;U<V;U++){let j=z[U];if(xs.isClockWise(j))z[U]=j.reverse()}}function O(U){let he=U[0];for(let ie=1;ie<=U.length;ie++){let te=ie%U.length,ue=U[te],me=ue.x-he.x,Me=ue.y-he.y,ye=me*me+Me*Me,N=Math.max(Math.abs(ue.x),Math.abs(ue.y),Math.abs(he.x),Math.abs(he.y)),Be=10000000000000001e-36*N*N;if(ye<=Be){U.splice(te,1),ie--;continue}he=ue}}O(P),z.forEach(O);let F=z.length,M=P;for(let U=0;U<F;U++){let V=z[U];P=P.concat(V)}function D(U,V,j){if(!V)ot("ExtrudeGeometry: vec does not exist");return U.clone().addScaledVector(V,j)}let C=P.length;function R(U,V,j){let he,ie,te,ue=U.x-V.x,me=U.y-V.y,Me=j.x-U.x,ye=j.y-U.y,N=ue*ue+me*me,Be=ue*ye-me*Me;if(Math.abs(Be)>Number.EPSILON){let He=Math.sqrt(N),mt=Math.sqrt(Me*Me+ye*ye),Pe=V.x-me/He,ht=V.y+ue/He,tt=j.x-ye/mt,st=j.y+Me/mt,jt=((tt-Pe)*ye-(st-ht)*Me)/(ue*ye-me*Me);he=Pe+ue*jt-U.x,ie=ht+me*jt-U.y;let I=he*he+ie*ie;if(I<=2)return new Ee(he,ie);else te=Math.sqrt(I/2)}else{let He=!1;if(ue>Number.EPSILON){if(Me>Number.EPSILON)He=!0}else if(ue<-Number.EPSILON){if(Me<-Number.EPSILON)He=!0}else if(Math.sign(me)===Math.sign(ye))He=!0;if(He)he=-me,ie=ue,te=Math.sqrt(N);else he=ue,ie=me,te=Math.sqrt(N/2)}return new Ee(he/te,ie/te)}let Q=[];for(let U=0,V=M.length,j=V-1,he=U+1;U<V;U++,j++,he++){if(j===V)j=0;if(he===V)he=0;Q[U]=R(M[U],M[j],M[he])}let B=[],X,Y=Q.concat();for(let U=0,V=F;U<V;U++){let j=z[U];X=[];for(let he=0,ie=j.length,te=ie-1,ue=he+1;he<ie;he++,te++,ue++){if(te===ie)te=0;if(ue===ie)ue=0;X[he]=R(j[he],j[te],j[ue])}B.push(X),Y=Y.concat(X)}let oe;if(_===0)oe=xs.triangulateShape(M,z);else{let U=[],V=[];for(let j=0;j<_;j++){let he=j/_,ie=h*Math.cos(he*Math.PI/2),te=f*Math.sin(he*Math.PI/2)+g;for(let ue=0,me=M.length;ue<me;ue++){let Me=D(M[ue],Q[ue],te);if(Se(Me.x,Me.y,-ie),he===0)U.push(Me)}for(let ue=0,me=F;ue<me;ue++){let Me=z[ue];X=B[ue];let ye=[];for(let N=0,Be=Me.length;N<Be;N++){let He=D(Me[N],X[N],te);if(Se(He.x,He.y,-ie),he===0)ye.push(He)}if(he===0)V.push(ye)}}oe=xs.triangulateShape(U,V)}let K=oe.length,ce=f+g;for(let U=0;U<C;U++){let V=d?D(P[U],Y[U],ce):P[U];if(!S)Se(V.x,V.y,0);else A.copy(x.normals[0]).multiplyScalar(V.x),w.copy(x.binormals[0]).multiplyScalar(V.y),b.copy(v[0]).add(A).add(w),Se(b.x,b.y,b.z)}for(let U=1;U<=l;U++)for(let V=0;V<C;V++){let j=d?D(P[V],Y[V],ce):P[V];if(!S)Se(j.x,j.y,u/l*U);else A.copy(x.normals[U]).multiplyScalar(j.x),w.copy(x.binormals[U]).multiplyScalar(j.y),b.copy(v[U]).add(A).add(w),Se(b.x,b.y,b.z)}for(let U=_-1;U>=0;U--){let V=U/_,j=h*Math.cos(V*Math.PI/2),he=f*Math.sin(V*Math.PI/2)+g;for(let ie=0,te=M.length;ie<te;ie++){let ue=D(M[ie],Q[ie],he);Se(ue.x,ue.y,u+j)}for(let ie=0,te=z.length;ie<te;ie++){let ue=z[ie];X=B[ie];for(let me=0,Me=ue.length;me<Me;me++){let ye=D(ue[me],X[me],he);if(!S)Se(ye.x,ye.y,u+j);else Se(ye.x,ye.y+v[l-1].y,v[l-1].x+j)}}}ve(),Te();function ve(){let U=i.length/3;if(d){let V=0,j=C*V;for(let he=0;he<K;he++){let ie=oe[he];Ze(ie[2]+j,ie[1]+j,ie[0]+j)}V=l+_*2,j=C*V;for(let he=0;he<K;he++){let ie=oe[he];Ze(ie[0]+j,ie[1]+j,ie[2]+j)}}else{for(let V=0;V<K;V++){let j=oe[V];Ze(j[2],j[1],j[0])}for(let V=0;V<K;V++){let j=oe[V];Ze(j[0]+C*l,j[1]+C*l,j[2]+C*l)}}n.addGroup(U,i.length/3-U,0)}function Te(){let U=i.length/3,V=0;Ce(M,V),V+=M.length;for(let j=0,he=z.length;j<he;j++){let ie=z[j];Ce(ie,V),V+=ie.length}n.addGroup(U,i.length/3-U,1)}function Ce(U,V){let j=U.length;while(--j>=0){let he=j,ie=j-1;if(ie<0)ie=U.length-1;for(let te=0,ue=l+_*2;te<ue;te++){let me=C*te,Me=C*(te+1),ye=V+he+me,N=V+ie+me,Be=V+ie+Me,He=V+he+Me;W(ye,N,Be,He)}}}function Se(U,V,j){o.push(U),o.push(V),o.push(j)}function Ze(U,V,j){G(U),G(V),G(j);let he=i.length/3,ie=m.generateTopUV(n,i,he-3,he-2,he-1);Z(ie[0]),Z(ie[1]),Z(ie[2])}function W(U,V,j,he){G(U),G(V),G(he),G(V),G(j),G(he);let ie=i.length/3,te=m.generateSideWallUV(n,i,ie-6,ie-3,ie-2,ie-1);Z(te[0]),Z(te[1]),Z(te[3]),Z(te[1]),Z(te[2]),Z(te[3])}function G(U){i.push(o[U*3+0]),i.push(o[U*3+1]),i.push(o[U*3+2])}function Z(U){s.push(U.x),s.push(U.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Qg(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new fl[i.type]().fromJSON(i);return new Ra(n,e.options)}}var $g={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],u=t[s*3+1];return[new Ee(r,a),new Ee(o,c),new Ee(l,u)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],c=t[n*3+2],l=t[i*3],u=t[i*3+1],d=t[i*3+2],h=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];if(Math.abs(o-u)<Math.abs(a-l))return[new Ee(a,1-c),new Ee(l,1-d),new Ee(h,1-g),new Ee(_,1-m)];else return[new Ee(o,1-c),new Ee(u,1-d),new Ee(f,1-g),new Ee(p,1-m)]}};function Qg(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Sr extends At{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=dt(i,0,Math.PI*2);let s=[],r=[],a=[],o=[],c=[],l=1/t,u=new H,d=new Ee,h=new H,f=new H,g=new H,_=0,p=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:_=e[m+1].x-e[m].x,p=e[m+1].y-e[m].y,h.x=p*1,h.y=-_,h.z=p*0,g.copy(h),h.normalize(),o.push(h.x,h.y,h.z);break;case e.length-1:g.normalize(),o.push(g.x,g.y,g.z);break;default:_=e[m+1].x-e[m].x,p=e[m+1].y-e[m].y,h.x=p*1,h.y=-_,h.z=p*0,f.copy(h),h.x+=g.x,h.y+=g.y,h.z+=g.z,h.normalize(),o.push(h.x,h.y,h.z),g.copy(f)}for(let m=0;m<=t;m++){let v=n+m*l*i,S=Math.sin(v),x=Math.cos(v);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*S,u.y=e[w].y,u.z=e[w].x*x,r.push(u.x,u.y,u.z),d.x=m/t,d.y=w/(e.length-1),a.push(d.x,d.y);let A=o[3*w+0]*S,b=o[3*w+1],y=o[3*w+0]*x;c.push(A,b,y)}}for(let m=0;m<t;m++)for(let v=0;v<e.length-1;v++){let S=v+m*e.length,x=S,w=S+e.length,A=S+e.length+1,b=S+1;s.push(x,w,b),s.push(A,b,w)}this.setIndex(s),this.setAttribute("position",new ft(r,3)),this.setAttribute("uv",new ft(a,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sr(e.points,e.segments,e.phiStart,e.phiLength)}}class Ii extends At{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),c=a+1,l=o+1,u=e/a,d=t/o,h=[],f=[],g=[],_=[];for(let p=0;p<l;p++){let m=p*d-r;for(let v=0;v<c;v++){let S=v*u-s;f.push(S,-m,0),g.push(0,0,1),_.push(v/a),_.push(1-p/o)}}for(let p=0;p<o;p++)for(let m=0;m<a;m++){let v=m+c*p,S=m+c*(p+1),x=m+1+c*(p+1),w=m+1+c*p;h.push(v,S,w),h.push(S,x,w)}this.setIndex(h),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(g,3)),this.setAttribute("uv",new ft(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ca extends At{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),c=0,l=[],u=new H,d=new H,h=[],f=[],g=[],_=[];for(let p=0;p<=n;p++){let m=[],v=p/n,S=r+v*a,x=e*Math.cos(S),w=Math.sqrt(e*e-x*x),A=0;if(p===0&&r===0)A=.5/t;else if(p===n&&o===Math.PI)A=-.5/t;for(let b=0;b<=t;b++){let y=b/t,P=i+y*s;u.x=-w*Math.cos(P),u.y=x,u.z=w*Math.sin(P),f.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),_.push(y+A,1-v),m.push(c++)}l.push(m)}for(let p=0;p<n;p++)for(let m=0;m<t;m++){let v=l[p][m+1],S=l[p][m],x=l[p+1][m],w=l[p+1][m+1];if(p!==0||r>0)h.push(v,S,w);if(p!==n-1||o<Math.PI)h.push(S,x,w)}this.setIndex(h),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(g,3)),this.setAttribute("uv",new ft(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ca(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Cs(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(yd(s))if(s.isRenderTargetTexture)Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(yd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function bn(e){let t={};for(let n=0;n<e.length;n++){let i=Cs(e[n]);for(let s in i)t[s]=i[s]}return t}function yd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function e0(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ph(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return gt.workingColorSpace}var Ff={clone:Cs,merge:bn},t0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dt extends Mn{constructor(e){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t0,this.fragmentShader=n0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=e0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(i.value);break;case"v3":this.uniforms[n].value=new H().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(i.value);break;case"m4":this.uniforms[n].value=new at().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Ih extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Mr extends Mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wn extends Mr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return _s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){_s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Lh extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Nh extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ji(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function na(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function i0(e){function t(s,r){return e[s]-e[r]}let n=e.length,i=Array(n);for(let s=0;s!==n;++s)i[s]=s;return i.sort(t),i}function Sd(e,t,n){let i=e.length,s=new e.constructor(i);for(let r=0,a=0;a!==i;++r){let o=n[r]*t;for(let c=0;c!==t;++c)s[a++]=e[o+c]}return s}function s0(e,t,n,i){let s=1,r=e[0];while(r!==void 0&&r[i]===void 0)r=e[s++];if(r===void 0)return;let a=r[i];if(a===void 0)return;if(Array.isArray(a))do{if(a=r[i],a!==void 0)t.push(r.time),n.push(...a);r=e[s++]}while(r!==void 0);else if(a.toArray!==void 0)do{if(a=r[i],a!==void 0)t.push(r.time),a.toArray(n,n.length);r=e[s++]}while(r!==void 0);else do{if(a=r[i],a!==void 0)t.push(r.time),n.push(a);r=e[s++]}while(r!==void 0)}class Li{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let r;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}r=t.length;break n}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break t}r=n,n=0;break n}break e}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Dh extends Li{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(o-n),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,h=this._weightNext,f=(n-t)/(i-t),g=f*f,_=g*f,p=-d*_+2*d*g-d*f,m=(1+d)*_+(-1.5-2*d)*g+(-.5+d)*f+1,v=(-1-h)*_+(1.5+h)*g+.5*f,S=h*_-h*g;for(let x=0;x!==a;++x)s[x]=p*r[l+x]+m*r[c+x]+v*r[o+x]+S*r[u+x];return s}}class lc extends Li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=(n-t)/(i-t),u=1-l;for(let d=0;d!==a;++d)s[d]=r[c+d]*u+r[o+d]*l;return s}}class Fh extends Li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Uh extends Li{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=this.inTangents,u=this.outTangents;if(!l||!u){let f=(n-t)/(i-t),g=1-f;for(let _=0;_!==a;++_)s[_]=r[c+_]*g+r[o+_]*f;return s}let d=a*2,h=e-1;for(let f=0;f!==a;++f){let g=r[c+f],_=r[o+f],p=h*d+f*2,m=u[p],v=u[p+1],S=e*d+f*2,x=l[S],w=l[S+1],A=a0(n,t,m,x,i);s[f]=Uf(A,g,v,w,_)}return s}}function Uf(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function r0(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function a0(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Uf(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let c=r0(r,t,n,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}class Ln{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ji(t,this.TimeBufferType),this.values=ji(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ji(e.times,Array),values:ji(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(na(e.settings))n.settings={inTangents:ji(e.settings.inTangents,Array),outTangents:ji(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Uh(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(na(this.settings))Md(this.settings.inTangents,e),Md(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(na(this.settings))wd(this.settings.inTangents,e),wd(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)ot("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)ot("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){ot("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){ot("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(qm(i))for(let a=0,o=i.length;a!==o;++a){let c=i[a];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,c=e[a],l=e[a+1];if(c!==l&&(a!==1||c!==e[0]))if(!i){let u=a*n,d=u-n,h=u+n;for(let f=0;f!==n;++f){let g=t[u+f];if(g!==t[d+f]||g!==t[h+f]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let u=a*n,d=r*n;for(let h=0;h!==n;++h)t[d+h]=t[u+h]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,c=0;c!==n;++c)t[o+c]=t[a+c];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,na(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Md(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function wd(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=2301;class es extends Ln{constructor(e,t,n){super(e,t,n)}}es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=2300;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;class hc extends Ln{constructor(e,t,n,i){super(e,t,n,i)}}hc.prototype.ValueTypeName="color";class ts extends Ln{constructor(e,t,n,i){super(e,t,n,i)}}ts.prototype.ValueTypeName="number";class Oh extends Li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),c=e*a;for(let l=c+a;c!==l;c+=4)Ht.slerpFlat(s,0,r,c-a,r,c,o);return s}}class ns extends Ln{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Oh(this.times,this.values,this.getValueSize(),e)}}ns.prototype.ValueTypeName="quaternion";ns.prototype.InterpolantFactoryMethodSmooth=void 0;class is extends Ln{constructor(e,t,n){super(e,t,n)}}is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=2300;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;class Ps extends Ln{constructor(e,t,n,i){super(e,t,n,i)}}Ps.prototype.ValueTypeName="vector";class lr{constructor(e="",t=-1,n=[],i=2500){if(this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=$n(),this.userData={},this.duration<0)this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(c0(n[r]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=n.length;s!==r;++s)t.push(Ln.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,r=[];for(let a=0;a<s;a++){let o=[],c=[];o.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let l=i0(o);if(o=Sd(o,1,l),c=Sd(c,1,l),!i&&o[0]===0)o.push(s),c.push(c[0]);r.push(new ts(".morphTargetInfluences["+t[a].name+"]",o,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,o=e.length;a<o;a++){let c=e[a],l=c.name.match(s);if(l&&l.length>1){let u=l[1],d=i[u];if(!d)i[u]=d=[];d.push(c)}}let r=[];for(let a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return r}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function o0(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ts;case"vector":case"vector2":case"vector3":case"vector4":return Ps;case"color":return hc;case"quaternion":return ns;case"bool":case"boolean":return es;case"string":return is}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function c0(e){if(e.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=o0(e.type);if(e.times===void 0){let i=[],s=[];s0(e.keys,i,s,"value"),e.times=i,e.values=s}let n;if(t.parse!==void 0)n=t.parse(e);else n=new t(e.name,e.times,e.values,e.interpolation);if(na(e.settings))n.settings={inTangents:ji(e.settings.inTangents,Float32Array),outTangents:ji(e.settings.outTangents,Float32Array)};return n}var ri={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;if(Td(e))return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;if(Td(e))return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Td(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch(t){return!1}}class kh{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(l){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(l,r,a)}s=!0},this.itemEnd=function(l){if(r++,i.onProgress!==void 0)i.onProgress(l,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(l){if(i.onError!==void 0)i.onError(l)},this.resolveURL=function(l){if(l=l.normalize("NFC"),o)return o(l);return l},this.setURLModifier=function(l){return o=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){let u=c.indexOf(l);if(u!==-1)c.splice(u,2);return this},this.getHandler=function(l){for(let u=0,d=c.length;u<d;u+=2){let h=c[u],f=c[u+1];if(h.global)h.lastIndex=0;if(h.test(l))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Of=new kh;class Ni{constructor(e){if(this.manager=e!==void 0?e:Of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ni.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ai={};class kf extends Error{constructor(e,t){super(e),this.response=t}}class Pa extends Ni{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=ri.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{if(t)t(s);this.manager.itemEnd(e)},0);return}if(Ai[e]!==void 0){Ai[e].push({onLoad:t,onProgress:n,onError:i});return}Ai[e]=[],Ai[e].push({onLoad:t,onProgress:n,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,o=this.responseType;fetch(r).then((c)=>{if(c.status===200||c.status===0){if(c.status===0)Qe("FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let l=Ai[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),h=d?parseInt(d):0,f=h!==0,g=0,_=new ReadableStream({start(p){m();function m(){u.read().then(({done:v,value:S})=>{if(v)p.close();else{g+=S.byteLength;let x=new ProgressEvent("progress",{lengthComputable:f,loaded:g,total:h});for(let w=0,A=l.length;w<A;w++){let b=l[w];if(b.onProgress)b.onProgress(x)}p.enqueue(S),m()}},(v)=>{p.error(v)})}}});return new Response(_)}else throw new kf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then((c)=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((l)=>new DOMParser().parseFromString(l,a));case"json":return c.json();default:if(a==="")return c.text();else{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,h=new TextDecoder(d);return c.arrayBuffer().then((f)=>h.decode(f))}}}).then((c)=>{ri.add(`file:${e}`,c);let l=Ai[e];delete Ai[e];for(let u=0,d=l.length;u<d;u++){let h=l[u];if(h.onLoad)h.onLoad(c)}}).catch((c)=>{let l=Ai[e];if(l===void 0)throw this.manager.itemError(e),c;delete Ai[e];for(let u=0,d=l.length;u<d;u++){let h=l[u];if(h.onError)h.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var nr=new WeakMap;class Bh extends Ni{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=ri.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let u=nr.get(r);if(u===void 0)u=[],nr.set(r,u);u.push({onLoad:t,onError:i})}return r}let a=ar("img");function o(){if(l(),t)t(this);let u=nr.get(this)||[];for(let d=0;d<u.length;d++){let h=u[d];if(h.onLoad)h.onLoad(this)}nr.delete(this),s.manager.itemEnd(e)}function c(u){if(l(),i)i(u);ri.remove(`image:${e}`);let d=nr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];if(f.onError)f.onError(u)}nr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function l(){a.removeEventListener("load",o,!1),a.removeEventListener("error",c,!1)}if(a.addEventListener("load",o,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)a.crossOrigin=this.crossOrigin}return ri.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class wr extends Ni{constructor(e){super(e)}load(e,t,n,i){let s=new Wt,r=new Bh(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){if(s.image=a,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class Ia extends wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var hl=new at,Ad=new H,Ed=new H;class La{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ad.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ad),Ed.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ed),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){hl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hl,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,c=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1);else t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1);t.multiply(hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Co=new H,Po=new Ht,ii=new H;class uc extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Co,Po,ii),ii.x===1&&ii.y===1&&ii.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Co,Po,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){if(super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Co,Po,ii),ii.x===1&&ii.y===1&&ii.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Co,Po,ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var Xi=new H,Rd=new Ee,Cd=new Ee;class cn extends uc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,Rd,Cd),t.subVectors(Cd,Rd)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ia*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:c}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/c,i*=r.width/o,n*=r.height/c}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Bf extends La{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=vs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;if(n!==t.fov||i!==t.aspect||s!==t.far)t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix();super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class dc extends Ia{constructor(e,t,n=0,i=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Bf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);if(t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture)t.object.map=this.map.toJSON(e).uuid;return t.object.shadow=this.shadow.toJSON(),t}}class zf extends La{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}}class fc extends Ia{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new zf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Tr extends uc{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=l*this.view.offsetY,o=a-l*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Gf extends La{constructor(){super(new Tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pc extends Ia{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Gf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ss{static extractUrlBase(e){let t=e.lastIndexOf("/");if(t===-1)return"./";return e.slice(0,t+1)}static resolveURL(e,t){if(typeof e!=="string"||e==="")return"";if(/^https?:\/\//i.test(t)&&/^\//.test(e))t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(e))return e;if(/^data:.*,.*$/i.test(e))return e;if(/^blob:.*$/i.test(e))return e;return t+e}}class mc extends At{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}var ul=new WeakMap;class gc extends Ni{constructor(e){if(super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")Qe("ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")Qe("ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=ri.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then((c)=>{if(ul.has(r)===!0){if(i)i(ul.get(r));s.manager.itemError(e),s.manager.itemEnd(e)}else{if(t)t(c);s.manager.itemEnd(e)}});return}setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){if(ri.add(`image-bitmap:${e}`,c),t)t(c);return s.manager.itemEnd(e),c}).catch(function(c){if(i)i(c);ul.set(o,c),ri.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});ri.add(`image-bitmap:${e}`,o),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var ir=-90,sr=1;class Na extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new cn(ir,sr,e,t);i.layers=this.layers,this.add(i);let s=new cn(ir,sr,e,t);s.layers=this.layers,this.add(s);let r=new cn(ir,sr,e,t);r.layers=this.layers,this.add(r);let a=new cn(ir,sr,e,t);a.layers=this.layers,this.add(a);let o=new cn(ir,sr,e,t);o.layers=this.layers,this.add(o);let c=new cn(ir,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;if(e.isWebGLRenderer===!0)_=e.state.buffers.depth.getReversed();else _=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),_&&e.autoClear===!1)e.clearDepth();e.render(t,l),e.setRenderTarget(u,d,h),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class zh extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Gh{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,r;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,r=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,r=this.cumulativeWeight;if(r===0){for(let a=0;a!==i;++a)n[s+a]=n[a];r=t}else{r+=t;let a=t/r;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=r}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;if(this.cumulativeWeightAdditive===0)this._setIdentity();this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let o=t*this._origIndex;this._mixBufferRegion(n,i,o,1-s,t)}if(r>0)this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let o=t,c=t+t;o!==c;++o)if(n[o]!==n[o+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,r=i;s!==r;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let r=0;r!==s;++r)e[t+r]=e[n+r]}_slerp(e,t,n,i){Ht.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let r=this._workIndex*s;Ht.multiplyQuaternionsFlat(e,r,e,t,e,n),Ht.slerpFlat(e,t,e,t,e,r,i)}_lerp(e,t,n,i,s){let r=1-i;for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]*r+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let r=0;r!==s;++r){let a=t+r;e[a]=e[a]+e[n+r]*i}}}var Hh="\\[\\]\\.:\\/",l0=new RegExp("["+Hh+"]","g"),Wh="[^"+Hh+"]",h0="[^"+Hh.replace("\\.","")+"]",u0=/((?:WC+[\/:])*)/.source.replace("WC",Wh),d0=/(WCOD+)?/.source.replace("WCOD",h0),f0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),p0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),m0=new RegExp("^"+u0+d0+f0+p0+"$"),g0=["material","materials","bones","map"];class Hf{constructor(e,t,n){let i=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Mt{constructor(e,t,n){this.path=t,this.parsedPath=n||Mt.parseTrackName(t),this.node=Mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new Mt(e,t,n);else return new Mt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(l0,"")}static parseTrackName(e){let t=m0.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(g0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=Mt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Mt.Composite=Hf;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Vh{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,r=s.length,a=Array(r),o={endingStart:2400,endingEnd:2400};for(let c=0;c!==r;++c){let l=s[c].createInterpolant(null);a[c]=l,l.settings=o}this._interpolantSettings=o,this._interpolants=a,this._propertyBindings=Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,r=s/i,a=i/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,r,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;if(e!==null)this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e);return this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,r=this.timeScale,a=this._timeScaleInterpolant;if(a===null)a=i._lendControlInterpolant(),this._timeScaleInterpolant=a;let o=a.parameterPositions,c=a.sampleValues;return o[0]=s,o[1]=s+n,c[0]=e/r,c[1]=t/r,this}stopWarping(){let e=this._timeScaleInterpolant;if(e!==null)this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e);return this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let o=(e-s)*n;if(o<0||n===0)t=0;else this._startTime=null,t=n*o}t*=this._updateTimeScale(e);let r=this._updateTime(t),a=this._updateWeight(e);if(a>0){let o=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case 2501:for(let l=0,u=o.length;l!==u;++l)o[l].evaluate(r),c[l].accumulateAdditive(a);break;case 2500:default:for(let l=0,u=o.length;l!==u;++l)o[l].evaluate(r),c[l].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];if(t*=i,e>n.parameterPositions[1]){if(this.stopFading(),i===0)this.enabled=!1}}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];if(t*=i,e>n.parameterPositions[1]){if(t===0)this.paused=!0;else{if(this._restoreTimeScale!==null)t=this._restoreTimeScale;this.timeScale=t}this.stopWarping()}}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,r=n===2202;if(e===0){if(s===-1)return i;return r&&(s&1)===1?t-i:i}if(n===2200){if(s===-1)this._loopCount=0,this._setEndings(!0,!0,!1);e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1)if(e>=0)s=0,this._setEndings(!0,this.repetitions===0,r);else this._setEndings(this.repetitions===0,!0,r);if(i>=t||i<0){let a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);let o=this.repetitions-s;if(o<=0){if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1})}else{if(o===1){let c=e<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=s,this.time=i;if(r&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;if(n)i.endingStart=2401,i.endingEnd=2401;else{if(e)i.endingStart=this.zeroSlopeAtStart?2401:2400;else i.endingStart=2402;if(t)i.endingEnd=this.zeroSlopeAtEnd?2401:2400;else i.endingEnd=2402}}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,r=this._weightInterpolant;if(r===null)r=i._lendControlInterpolant(),this._weightInterpolant=r;let a=r.parameterPositions,o=r.sampleValues;return a[0]=s,o[0]=t,a[1]=s+e,o[1]=n,this}}var b0=new Float32Array(1);class bc extends li{constructor(e){if(super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,{_propertyBindings:r,_interpolants:a}=e,o=n.uuid,c=this._bindingsByRootAndName,l=c[o];if(l===void 0)l={},c[o]=l;for(let u=0;u!==s;++u){let d=i[u],h=d.name,f=l[h];if(f!==void 0)++f.referenceCount,r[u]=f;else{if(f=r[u],f!==void 0){if(f._cacheIndex===null)++f.referenceCount,this._addInactiveBinding(f,o,h);continue}let g=t&&t._propertyBindings[u].binding.parsedPath;f=new Gh(Mt.create(n,h,g),d.ValueTypeName,d.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,o,h),r[u]=f}a[u].resultBuffer=f.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];if(s.useCount++===0)this._lendBinding(s),s.saveOriginalState()}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];if(--s.useCount===0)s.restoreOriginalState(),this._takeBackBinding(s)}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,r=s[t];if(r===void 0)r={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=r;else{let a=r.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),r.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,r=this._actionsByClip,a=r[s],o=a.knownActions,c=o[o.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,o[l]=c,o.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;if(delete u[d],o.length===0)delete r[s];this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];if(--s.referenceCount===0)this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,r=i[t];if(r===void 0)r={},i[t]=r;r[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,r=this._bindingsByRootAndName,a=r[i],o=t[t.length-1],c=e._cacheIndex;if(o._cacheIndex=c,t[c]=o,t.pop(),delete a[s],Object.keys(a).length===0)delete r[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];if(n===void 0)n=new lc(new Float32Array(2),new Float32Array(2),1,b0),n.__cacheIndex=t,e[t]=n;return n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,r=typeof e==="string"?lr.findByName(i,e):e,a=r!==null?r.uuid:e,o=this._actionsByClip[a],c=null;if(n===void 0)if(r!==null)n=r.blendMode;else n=2500;if(o!==void 0){let u=o.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;if(c=o.knownActions[0],r===null)r=c._clip}if(r===null)return null;let l=new Vh(this,r,t,n);return this._bindAction(l,c),this._addInactiveAction(l,a,s),l}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e==="string"?lr.findByName(n,e):e,r=s?s.uuid:e,a=this._actionsByClip[r];if(a!==void 0)return a.actionByRoot[i]||null;return null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),r=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,r);let a=this._bindings,o=this._nActiveBindings;for(let c=0;c!==o;++c)a[c].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let r=s.knownActions;for(let a=0,o=r.length;a!==o;++a){let c=r[a];this._deactivateAction(c);let l=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=l,t[l]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let r in n){let a=n[r].actionByRoot,o=a[t];if(o!==void 0)this._deactivateAction(o),this._removeInactiveAction(o)}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let r in s){let a=s[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);if(n!==null)this._deactivateAction(n),this._removeInactiveAction(n)}}class Wf{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function qh(e,t,n,i){let s=x0(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function x0(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)Qe("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function up(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function _0(e){let t=new WeakMap;function n(o,c){let{array:l,usage:u}=o,d=l.byteLength,h=e.createBuffer();e.bindBuffer(c,h),e.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=e.HALF_FLOAT;else if(l instanceof Uint16Array)if(o.isFloat16BufferAttribute)f=e.HALF_FLOAT;else f=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=e.SHORT;else if(l instanceof Uint32Array)f=e.UNSIGNED_INT;else if(l instanceof Int32Array)f=e.INT;else if(l instanceof Int8Array)f=e.BYTE;else if(l instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let{array:u,updateRanges:d}=c;if(e.bindBuffer(l,o),d.length===0)e.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],_=d[f];if(_.start<=g.start+g.count+1)g.count=Math.max(g.count,_.start+_.count-g.start);else++h,d[h]=_}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];e.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let c=t.get(o);if(c)e.deleteBuffer(c.buffer),t.delete(o)}function a(o,c){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let u=t.get(o);if(!u||u.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,n(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var v0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A0=`#ifdef USE_AOMAP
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
#endif`,E0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R0=`#ifdef USE_BATCHING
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
#endif`,C0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N0=`#ifdef USE_IRIDESCENCE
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
#endif`,D0=`#ifdef USE_BUMPMAP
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,W0=`#define PI 3.141592653589793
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
} // validated`,V0=`vec3 transformedNormal = objectNormal;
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
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",J0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,eb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tb=`#ifdef USE_ENVMAP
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
#endif`,nb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ib=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ab=`#ifdef USE_GRADIENTMAP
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
}`,ob=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ub=`#ifdef USE_ENVMAP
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
#endif`,db=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gb=`PhysicalMaterial material;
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
#endif`,bb=`uniform sampler2D dfgLUT;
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
}`,xb=`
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
#endif`,_b=`#if defined( RE_IndirectDiffuse )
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
#endif`,vb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ab=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cb=`#if defined( USE_POINTS_UV )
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
#endif`,Pb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ib=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Db=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fb=`#ifdef USE_MORPHTARGETS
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
#endif`,Ub=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ob=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hb=`#ifdef USE_NORMALMAP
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
#endif`,Wb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$b=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sx=`float getShadowMask() {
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
}`,rx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,lx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fx=`#ifdef USE_TRANSMISSION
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
#endif`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vx=`uniform sampler2D t2D;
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sx=`uniform float backgroundBlurriness;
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`#include <common>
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
}`,Ax=`#if DEPTH_PACKING == 3200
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
}`,Ex=`#define DISTANCE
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
}`,Rx=`#define DISTANCE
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`uniform float scale;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Fx=`#define LAMBERT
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
}`,Ux=`#define LAMBERT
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
}`,Ox=`#define MATCAP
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
}`,kx=`#define MATCAP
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
}`,Bx=`#define NORMAL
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
}`,zx=`#define NORMAL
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
}`,Gx=`#define PHONG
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
}`,Hx=`#define PHONG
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
}`,Wx=`#define STANDARD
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
}`,Vx=`#define STANDARD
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
}`,qx=`#define TOON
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
}`,Xx=`#define TOON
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
}`,jx=`uniform float size;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Jx=`uniform vec3 color;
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
}`,Zx=`uniform float rotation;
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
}`,$x=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:v0,alphahash_pars_fragment:y0,alphamap_fragment:S0,alphamap_pars_fragment:M0,alphatest_fragment:w0,alphatest_pars_fragment:T0,aomap_fragment:A0,aomap_pars_fragment:E0,batching_pars_vertex:R0,batching_vertex:C0,begin_vertex:P0,beginnormal_vertex:I0,bsdfs:L0,iridescence_fragment:N0,bumpmap_pars_fragment:D0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:U0,clipping_planes_pars_vertex:O0,clipping_planes_vertex:k0,color_fragment:B0,color_pars_fragment:z0,color_pars_vertex:G0,color_vertex:H0,common:W0,defaultnormal_vertex:V0,displacementmap_pars_vertex:q0,displacementmap_vertex:X0,emissivemap_fragment:j0,emissivemap_pars_fragment:K0,colorspace_fragment:Y0,colorspace_pars_fragment:J0,envmap_fragment:Z0,envmap_common_pars_fragment:$0,envmap_pars_fragment:Q0,envmap_pars_vertex:eb,envmap_physical_pars_fragment:ub,envmap_vertex:tb,fog_vertex:nb,fog_pars_vertex:ib,fog_fragment:sb,fog_pars_fragment:rb,gradientmap_pars_fragment:ab,lightmap_pars_fragment:ob,lights_lambert_fragment:cb,lights_lambert_pars_fragment:lb,lights_pars_begin:hb,lights_toon_fragment:db,lights_toon_pars_fragment:fb,lights_phong_fragment:pb,lights_phong_pars_fragment:mb,lights_physical_fragment:gb,lights_physical_pars_fragment:bb,lights_fragment_begin:xb,lights_fragment_maps:_b,lights_fragment_end:vb,lightprobes_pars_fragment:yb,logdepthbuf_fragment:Sb,logdepthbuf_pars_fragment:Mb,logdepthbuf_pars_vertex:wb,logdepthbuf_vertex:Tb,map_fragment:Ab,map_pars_fragment:Eb,map_particle_fragment:Rb,map_particle_pars_fragment:Cb,metalnessmap_fragment:Pb,metalnessmap_pars_fragment:Ib,morphinstance_vertex:Lb,morphcolor_vertex:Nb,morphnormal_vertex:Db,morphtarget_pars_vertex:Fb,morphtarget_vertex:Ub,normal_fragment_begin:Ob,normal_fragment_maps:kb,normal_pars_fragment:Bb,normal_pars_vertex:zb,normal_vertex:Gb,normalmap_pars_fragment:Hb,clearcoat_normal_fragment_begin:Wb,clearcoat_normal_fragment_maps:Vb,clearcoat_pars_fragment:qb,iridescence_pars_fragment:Xb,opaque_fragment:jb,packing:Kb,premultiplied_alpha_fragment:Yb,project_vertex:Jb,dithering_fragment:Zb,dithering_pars_fragment:$b,roughnessmap_fragment:Qb,roughnessmap_pars_fragment:ex,shadowmap_pars_fragment:tx,shadowmap_pars_vertex:nx,shadowmap_vertex:ix,shadowmask_pars_fragment:sx,skinbase_vertex:rx,skinning_pars_vertex:ax,skinning_vertex:ox,skinnormal_vertex:cx,specularmap_fragment:lx,specularmap_pars_fragment:hx,tonemapping_fragment:ux,tonemapping_pars_fragment:dx,transmission_fragment:fx,transmission_pars_fragment:px,uv_pars_fragment:mx,uv_pars_vertex:gx,uv_vertex:bx,worldpos_vertex:xx,background_vert:_x,background_frag:vx,backgroundCube_vert:yx,backgroundCube_frag:Sx,cube_vert:Mx,cube_frag:wx,depth_vert:Tx,depth_frag:Ax,distance_vert:Ex,distance_frag:Rx,equirect_vert:Cx,equirect_frag:Px,linedashed_vert:Ix,linedashed_frag:Lx,meshbasic_vert:Nx,meshbasic_frag:Dx,meshlambert_vert:Fx,meshlambert_frag:Ux,meshmatcap_vert:Ox,meshmatcap_frag:kx,meshnormal_vert:Bx,meshnormal_frag:zx,meshphong_vert:Gx,meshphong_frag:Hx,meshphysical_vert:Wx,meshphysical_frag:Vx,meshtoon_vert:qx,meshtoon_frag:Xx,points_vert:jx,points_frag:Kx,shadow_vert:Yx,shadow_frag:Jx,sprite_vert:Zx,sprite_frag:$x},Ve={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},fi={basic:{uniforms:bn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:bn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:bn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:bn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:bn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Ye(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:bn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:bn([Ve.points,Ve.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:bn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:bn([Ve.common,Ve.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:bn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:bn([Ve.sprite,Ve.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:bn([Ve.common,Ve.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:bn([Ve.lights,Ve.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};fi.physical={uniforms:bn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var xc={r:0,b:0,g:0},Qx=new at,dp=new ct;dp.set(-1,0,0,0,1,0,0,0,1);function e_(e,t,n,i,s,r){let a=new Ye(0),o=s===!0?0:1,c,l,u=null,d=0,h=null;function f(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let x=v.backgroundBlurriness>0;S=t.get(S,x)}return S}function g(v){let S=!1,x=f(v);if(x===null)p(a,o);else if(x&&x.isColor)p(x,1),S=!0;let w=e.xr.getEnvironmentBlendMode();if(w==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(w==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||S)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function _(v,S){let x=f(S);if(x&&x.isCubeTexture){if(l===void 0)l=new Et(new ui(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:Cs(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,A,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l);if(l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1)l.material.uniforms.backgroundRotation.value.premultiply(dp);if(l.material.toneMapped=gt.getTransfer(x.colorSpace)!==Lt,u!==x||d!==x.version||h!==e.toneMapping)l.material.needsUpdate=!0,u=x,d=x.version,h=e.toneMapping;l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)}else if(x&&x.isTexture){if(c===void 0)c=new Et(new Ii(2,2),new Dt({name:"BackgroundMaterial",uniforms:Cs(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c);if(c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=gt.getTransfer(x.colorSpace)!==Lt,x.matrixAutoUpdate===!0)x.updateMatrix();if(c.material.uniforms.uvTransform.value.copy(x.matrix),u!==x||d!==x.version||h!==e.toneMapping)c.material.needsUpdate=!0,u=x,d=x.version,h=e.toneMapping;c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)}}function p(v,S){v.getRGB(xc,Ph(e)),n.buffers.color.setClear(xc.r,xc.g,xc.b,S,r)}function m(){if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),o=S,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:g,addToRenderList:_,dispose:m}}function t_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(L,O,F,M,D){let C=!1,R=d(L,M,F,O);if(r!==R)r=R,l(r.object);if(C=f(L,M,F,D),C)g(L,M,F,D);if(D!==null)t.update(D,e.ELEMENT_ARRAY_BUFFER);if(C||a){if(a=!1,x(L,O,F,M),D!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(D).buffer)}}function c(){return e.createVertexArray()}function l(L){return e.bindVertexArray(L)}function u(L){return e.deleteVertexArray(L)}function d(L,O,F,M){let D=M.wireframe===!0,C=i[O.id];if(C===void 0)C={},i[O.id]=C;let R=L.isInstancedMesh===!0?L.id:0,Q=C[R];if(Q===void 0)Q={},C[R]=Q;let B=Q[F.id];if(B===void 0)B={},Q[F.id]=B;let X=B[D];if(X===void 0)X=h(c()),B[D]=X;return X}function h(L){let O=[],F=[],M=[];for(let D=0;D<n;D++)O[D]=0,F[D]=0,M[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:M,object:L,attributes:{},index:null}}function f(L,O,F,M){let D=r.attributes,C=O.attributes,R=0,Q=F.getAttributes();for(let B in Q)if(Q[B].location>=0){let Y=D[B],oe=C[B];if(oe===void 0){if(B==="instanceMatrix"&&L.instanceMatrix)oe=L.instanceMatrix;if(B==="instanceColor"&&L.instanceColor)oe=L.instanceColor}if(Y===void 0)return!0;if(Y.attribute!==oe)return!0;if(oe&&Y.data!==oe.data)return!0;R++}if(r.attributesNum!==R)return!0;if(r.index!==M)return!0;return!1}function g(L,O,F,M){let D={},C=O.attributes,R=0,Q=F.getAttributes();for(let B in Q)if(Q[B].location>=0){let Y=C[B];if(Y===void 0){if(B==="instanceMatrix"&&L.instanceMatrix)Y=L.instanceMatrix;if(B==="instanceColor"&&L.instanceColor)Y=L.instanceColor}let oe={};if(oe.attribute=Y,Y&&Y.data)oe.data=Y.data;D[B]=oe,R++}r.attributes=D,r.attributesNum=R,r.index=M}function _(){let L=r.newAttributes;for(let O=0,F=L.length;O<F;O++)L[O]=0}function p(L){m(L,0)}function m(L,O){let F=r.newAttributes,M=r.enabledAttributes,D=r.attributeDivisors;if(F[L]=1,M[L]===0)e.enableVertexAttribArray(L),M[L]=1;if(D[L]!==O)e.vertexAttribDivisor(L,O),D[L]=O}function v(){let L=r.newAttributes,O=r.enabledAttributes;for(let F=0,M=O.length;F<M;F++)if(O[F]!==L[F])e.disableVertexAttribArray(F),O[F]=0}function S(L,O,F,M,D,C,R){if(R===!0)e.vertexAttribIPointer(L,O,F,D,C);else e.vertexAttribPointer(L,O,F,M,D,C)}function x(L,O,F,M){_();let D=M.attributes,C=F.getAttributes(),R=O.defaultAttributeValues;for(let Q in C){let B=C[Q];if(B.location>=0){let X=D[Q];if(X===void 0){if(Q==="instanceMatrix"&&L.instanceMatrix)X=L.instanceMatrix;if(Q==="instanceColor"&&L.instanceColor)X=L.instanceColor}if(X!==void 0){let Y=X.normalized,oe=X.itemSize,K=t.get(X);if(K===void 0)continue;let{buffer:ce,type:ve,bytesPerElement:Te}=K,Ce=ve===e.INT||ve===e.UNSIGNED_INT||X.gpuType===Al;if(X.isInterleavedBufferAttribute){let Se=X.data,Ze=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,W=X.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let G=0;G<B.locationSize;G++)m(B.location+G,Se.meshPerAttribute);if(L.isInstancedMesh!==!0&&M._maxInstanceCount===void 0)M._maxInstanceCount=Se.meshPerAttribute*Se.count}else for(let G=0;G<B.locationSize;G++)p(B.location+G);e.bindBuffer(e.ARRAY_BUFFER,ce);for(let G=0;G<B.locationSize;G++)S(B.location+G,oe/B.locationSize,ve,Y,Ze*Te,(W+oe/B.locationSize*G)*Te,Ce)}else{if(X.isInstancedBufferAttribute){for(let Se=0;Se<B.locationSize;Se++)m(B.location+Se,X.meshPerAttribute);if(L.isInstancedMesh!==!0&&M._maxInstanceCount===void 0)M._maxInstanceCount=X.meshPerAttribute*X.count}else for(let Se=0;Se<B.locationSize;Se++)p(B.location+Se);e.bindBuffer(e.ARRAY_BUFFER,ce);for(let Se=0;Se<B.locationSize;Se++)S(B.location+Se,oe/B.locationSize,ve,Y,oe*Te,oe/B.locationSize*Se*Te,Ce)}}else if(R!==void 0){let Y=R[Q];if(Y!==void 0)switch(Y.length){case 2:e.vertexAttrib2fv(B.location,Y);break;case 3:e.vertexAttrib3fv(B.location,Y);break;case 4:e.vertexAttrib4fv(B.location,Y);break;default:e.vertexAttrib1fv(B.location,Y)}}}}v()}function w(){P();for(let L in i){let O=i[L];for(let F in O){let M=O[F];for(let D in M){let C=M[D];for(let R in C)u(C[R].object),delete C[R];delete M[D]}}delete i[L]}}function A(L){if(i[L.id]===void 0)return;let O=i[L.id];for(let F in O){let M=O[F];for(let D in M){let C=M[D];for(let R in C)u(C[R].object),delete C[R];delete M[D]}}delete i[L.id]}function b(L){for(let O in i){let F=i[O];for(let M in F){let D=F[M];if(D[L.id]===void 0)continue;let C=D[L.id];for(let R in C)u(C[R].object),delete C[R];delete D[L.id]}}}function y(L){for(let O in i){let F=i[O],M=L.isInstancedMesh===!0?L.id:0,D=F[M];if(D===void 0)continue;for(let C in D){let R=D[C];for(let Q in R)u(R[Q].object),delete R[Q];delete D[C]}if(delete F[M],Object.keys(F).length===0)delete i[O]}}function P(){if(z(),a=!0,r===s)return;r=s,l(r.object)}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:z,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:y,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function n_(e,t,n){let i;function s(c){i=c}function r(c,l){e.drawArrays(i,c,l),n.update(l,i,1)}function a(c,l,u){if(u===0)return;e.drawArraysInstanced(i,c,l,u),n.update(l,i,u)}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];n.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function i_(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){if(b!==Pi&&i.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(b){let y=b===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(b!==Zn&&b!==Ci&&!y&&i.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function c(b){if(b==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";b="mediump"}if(b==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let l=n.precision!==void 0?n.precision:"highp",u=c(l);if(u!==l)Qe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u;let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:x,maxSamples:w,samples:A}}function s_(e){let t=this,n=null,i=0,s=!1,r=!1,a=new si,o=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){n=u(d,h,0)},this.setState=function(d,h,f){let{clippingPlanes:g,clipIntersection:_,clipShadows:p}=d,m=e.get(d);if(!s||g===null||g.length===0||r&&!p)if(r)u(null);else l();else{let v=r?0:i,S=v*4,x=m.clippingState||null;c.value=x,x=u(g,h,S,f);for(let w=0;w!==S;++w)x[w]=n[w];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){if(c.value!==n)c.value=n,c.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function u(d,h,f,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let m=f+_*4,v=h.matrixWorldInverse;if(o.getNormalMatrix(v),p===null||p.length<m)p=new Float32Array(m);for(let S=0,x=f;S!==_;++S,x+=4)a.copy(d[S]).applyMatrix4(v,o),a.normal.toArray(p,x),p[x+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}class yc extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new tc(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ui(5,5,5),s=new Dt({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Ss});s.uniforms.tEquirect.value=t;let r=new Et(i,s),a=t.minFilter;if(t.minFilter===Jn)t.minFilter=mn;return new Na(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}var Vf=256,r_=3,a_=20,fp=256,pp=16,o_=3,c_=new H,l_=new Ye;class vc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Na(1,10,null),this._boxMesh=new Et(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:r=256,position:a=c_}=s,o=this._renderer;this._setSize(r);let c=this._allocateTarget(),l=this._getSourceTarget(!0);if(t>0)l.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:d,autoClearDepth:h,autoClearStencil:f}=o,g=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,g===null)e.background=o.getClearColor(l_);let _=new Na(n,i,l);if(_.position.copy(a),_.update(o,e),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=h,o.autoClearStencil=f,e.background=g,t>0)l.texture.mipmapsAutoUpdate=!0,this._blur(c,t);return this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=jf(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Xf(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vf,xh(e))}_fromTexture(e,t){if(e.mapping===ma||e.mapping===dr)this._setSize(e.image.length===0?Vf:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=qf(e,!1,!1),n=Math.log2(e)-r_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=qf(t,!0,e)}return this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;if(e.mapping===ma||e.mapping===dr){if(this._cubemapMaterial===null)this._cubemapMaterial=jf();t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Xf();t=this._equirectMaterial}t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=h_(),this._integrationMaterial=u_();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/pp);for(let r=0;r<=n;r++){let a=vc.lodToRoughness(r,n);if(r>n-o_)s.roughness.value=a,this._renderCube(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+.5*Math.log2(6/(fp*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=o,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=d_();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}}function qf(e,t,n){return new yc(e,{minFilter:Jn,generateMipmaps:t,type:oi,colorSpace:Pn,depthBuffer:n})}function Oa(e,t,n){return new Dt({name:e,uniforms:t,vertexShader:pt.cube_vert,fragmentShader:n,side:pn,blending:Ss,depthTest:!1,depthWrite:!1})}function h_(){return Oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fp}u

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
	`)}function u_(){return Oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pp}},`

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
	`)}function d_(){return Oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${a_}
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
	`)}function Xf(){return Oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jf(){return Oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function f_(e){let t=new WeakMap,n=new WeakMap,i=null;function s(h,f=!1){if(h===null||h===void 0)return null;if(f)return a(h);return r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Do||f===Fo)if(t.has(h)){let g=t.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new yc(g.height);return _.fromEquirectangularTexture(e,h),t.set(h,_),h.addEventListener("dispose",l),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===Do||f===Fo,_=f===ma||f===dr;if(g||_){let p=n.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m){if(i===null)i=new vc(e);return p=g?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),p.texture}else if(p!==void 0)return p.texture;else{let v=h.image;if(g&&v&&v.height>0||_&&v&&c(v)){if(i===null)i=new vc(e);return p=g?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),h.addEventListener("dispose",u),p.texture}else return null}}}return h}function o(h,f){if(f===Do)h.mapping=ma;else if(f===Fo)h.mapping=dr;return h}function c(h){let f=0,g=6;for(let _=0;_<g;_++)if(h[_]!==void 0)f++;return f===g}function l(h){let f=h.target;f.removeEventListener("dispose",l);let g=t.get(f);if(g!==void 0)t.delete(f),g.dispose()}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=n.get(f);if(g!==void 0)n.delete(f),g.dispose()}function d(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function p_(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)_s("WebGLRenderer: "+i+" extension not supported.");return s}}}function m_(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((g)=>delete s[g]);function o(g){c(g.target)}function c(g){if(g.index!==null)t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);if(_)t.remove(_),r.delete(g);if(i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0)delete g._maxInstanceCount;n.memory.geometries--}function l(g,_){if(s[_.id]!==void 0)return _;return _.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),n.memory.geometries++,_}function u(g){let _=g.attributes;for(let p in _)t.update(_[p],e.ARRAY_BUFFER)}function d(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=_!==null?_.array.length:p.array.length/3-1,x=new(p.count>=65535?Jo:Yo)(Math.ceil(v/3)*6,1),w=x.array;if(_!==null){let b=_.array;m=_.version;for(let y=0,P=0;y<v;y+=3){let z=b[y+0],L=b[y+1],O=b[y+2];w[P++]=z,w[P++]=L,w[P++]=L,w[P++]=O,w[P++]=O,w[P++]=z}}else{m=p.version;for(let b=0,y=0;b<v;b+=3){let P=b+0,z=b+1,L=b+2;w[y++]=P,w[y++]=z,w[y++]=z,w[y++]=L,w[y++]=L,w[y++]=P}}x.version=m;let A=r.get(g);if(A)t.remove(A);r.set(g,x)}function h(g){let _=r.get(g);if(_){let p=g.index;if(p!==null){if(_.version<p.version)d(g)}}else d(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();if(_!==void 0)c(_)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function g_(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){e.drawElements(i,h,r,d*a),n.update(h,i,1)}function l(d,h,f){if(f===0)return;e.drawElementsInstanced(i,h,r,d*a,f),n.update(h,i,f)}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let _=0;for(let p=0;p<f;p++)_+=h[p];n.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function b_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function x_(e,t,n){let i=new WeakMap,s=new Ct;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let P=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",P)};if(h!==void 0)h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;if(f===!0)S=1;if(g===!0)S=2;if(_===!0)S=3;let x=o.attributes.position.count*S,w=1;if(x>t.maxTextureSize)w=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize;let A=new Float32Array(x*w*4*d),b=new Xo(A,x,w,d);b.type=Ci,b.needsUpdate=!0;let y=S*4;for(let z=0;z<d;z++){let L=p[z],O=m[z],F=v[z],M=x*w*4*z;for(let D=0;D<L.count;D++){let C=D*y;if(f===!0)s.fromBufferAttribute(L,D),A[M+C+0]=s.x,A[M+C+1]=s.y,A[M+C+2]=s.z,A[M+C+3]=0;if(g===!0)s.fromBufferAttribute(O,D),A[M+C+4]=s.x,A[M+C+5]=s.y,A[M+C+6]=s.z,A[M+C+7]=0;if(_===!0)s.fromBufferAttribute(F,D),A[M+C+8]=s.x,A[M+C+9]=s.y,A[M+C+10]=s.z,A[M+C+11]=F.itemSize===4?s.w:1}}h={count:d,texture:b,size:new Ee(x,w)},i.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(e,"morphTargetBaseInfluence",g),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),c.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:r}}function __(e,t,n,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,h=t.get(l,d);if(r.get(h)!==u)t.update(h),r.set(h,u);if(l.isInstancedMesh){if(l.hasEventListener("dispose",c)===!1)l.addEventListener("dispose",c);if(r.get(l)!==u){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);r.set(l,u)}}if(l.isSkinnedMesh){let f=l.skeleton;if(r.get(f)!==u)f.update(),r.set(f,u)}return h}function o(){r=new WeakMap}function c(l){let u=l.target;if(u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:a,dispose:o}}var v_={[vl]:"LINEAR_TONE_MAPPING",[yl]:"REINHARD_TONE_MAPPING",[Sl]:"CINEON_TONE_MAPPING",[Ml]:"ACES_FILMIC_TONE_MAPPING",[Tl]:"AGX_TONE_MAPPING",[pa]:"NEUTRAL_TONE_MAPPING",[wl]:"CUSTOM_TONE_MAPPING"};function y_(e,t,n,i,s,r){let a=new Un(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new At;u.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ft([0,2,0,0,2,0],2));let d=new Ih({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Et(u,d),f=new Tr(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,v=null,S=[],x=!1;this.setSize=function(w,A){if(a.setSize(w,A),o!==null)o.setSize(w,A);if(c!==null)c.setSize(w,A);for(let b=0;b<S.length;b++){let y=S[b];if(y.setSize)y.setSize(w,A)}},this.setEffects=function(w){S=w,x=S.length>0&&S[0].isRenderPass===!0;let{width:A,height:b}=a;if(S.length>0&&o===null)o=new Un(A,b,{type:oi,depthBuffer:!1,stencilBuffer:!1}),c=new Un(A,b,{type:oi,depthBuffer:!1,stencilBuffer:!1});let y=s===!0&&S.some((P)=>P.needsDepthTexture===!0);if(y!==(a.depthTexture!==null)){if(y===!0&&l===null){if(l=new Qi(A,b),r===!0)l.format=Zi,l.type=ws}a.dispose(),a.depthTexture=y?l:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y}for(let P=0;P<S.length;P++){let z=S[P];if(z.setSize)z.setSize(A,b);if(y&&z.needsDepthTexture===!0&&z.setDepthTexture)z.setDepthTexture(l)}},this.begin=function(w,A){if(p)return!1;if(w.toneMapping===ai&&S.length===0)return!1;if(v=A,A!==null){let{width:b,height:y}=A;if(a.width!==b||a.height!==y)this.setSize(b,y)}if(x===!1)w.setRenderTarget(a);return m=w.toneMapping,w.toneMapping=ai,!0},this.hasRenderPass=function(){return x},this.end=function(w,A){w.toneMapping=m,p=!0;let b=a,y=o;for(let P=0;P<S.length;P++){let z=S[P];if(z.enabled===!1)continue;if(z.render(w,y,b,A),z.needsSwap!==!1)b=y,y=y===o?c:o}if(g!==w.outputColorSpace||_!==w.toneMapping){if(g=w.outputColorSpace,_=w.toneMapping,d.defines={},gt.getTransfer(g)===Lt)d.defines.SRGB_TRANSFER="";let P=v_[_];if(P)d.defines[P]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,w.setRenderTarget(v),w.render(h,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(c!==null)c.dispose();u.dispose(),d.dispose()}}var mp=new Wt,gp=new Qi(1,1),bp=new ic(1),xp=new Xo,_p=new Mh,vp=new tc,Kf=[],Yf=[],Jf=new Float32Array(16),Zf=new Float32Array(9),$f=new Float32Array(4);function Ar(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Kf[s];if(r===void 0)r=new Float32Array(s),Kf[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function nn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function sn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Sc(e,t){let n=Yf[t];if(n===void 0)n=new Int32Array(t),Yf[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function S_(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function M_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(nn(n,t))return;e.uniform2fv(this.addr,t),sn(n,t)}}function w_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(nn(n,t))return;e.uniform3fv(this.addr,t),sn(n,t)}}function T_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(nn(n,t))return;e.uniform4fv(this.addr,t),sn(n,t)}}function A_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(nn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),sn(n,t)}else{if(nn(n,i))return;$f.set(i),e.uniformMatrix2fv(this.addr,!1,$f),sn(n,i)}}function E_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(nn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),sn(n,t)}else{if(nn(n,i))return;Zf.set(i),e.uniformMatrix3fv(this.addr,!1,Zf),sn(n,i)}}function R_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(nn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),sn(n,t)}else{if(nn(n,i))return;Jf.set(i),e.uniformMatrix4fv(this.addr,!1,Jf),sn(n,i)}}function C_(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function P_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(nn(n,t))return;e.uniform2iv(this.addr,t),sn(n,t)}}function I_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(nn(n,t))return;e.uniform3iv(this.addr,t),sn(n,t)}}function L_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(nn(n,t))return;e.uniform4iv(this.addr,t),sn(n,t)}}function N_(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function D_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(nn(n,t))return;e.uniform2uiv(this.addr,t),sn(n,t)}}function F_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(nn(n,t))return;e.uniform3uiv(this.addr,t),sn(n,t)}}function U_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(nn(n,t))return;e.uniform4uiv(this.addr,t),sn(n,t)}}function Mc(e){if(e.version===0)e.compareFunction=ph,e.needsUpdate=!0;return e}function O_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Mc(gp);else r=mp;n.setTexture2D(t||r,s)}function k_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||_p,s)}function B_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Mc(bp);else r=vp;n.setTextureCube(t||r,s)}function z_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||xp,s)}function G_(e){switch(e){case 5126:return S_;case 35664:return M_;case 35665:return w_;case 35666:return T_;case 35674:return A_;case 35675:return E_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return P_;case 35668:case 35672:return I_;case 35669:case 35673:return L_;case 5125:return N_;case 36294:return D_;case 36295:return F_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return B_;case 36289:case 36303:case 36311:case 36292:return z_}}function H_(e,t){e.uniform1fv(this.addr,t)}function W_(e,t){let n=Ar(t,this.size,2);e.uniform2fv(this.addr,n)}function V_(e,t){let n=Ar(t,this.size,3);e.uniform3fv(this.addr,n)}function q_(e,t){let n=Ar(t,this.size,4);e.uniform4fv(this.addr,n)}function X_(e,t){let n=Ar(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function j_(e,t){let n=Ar(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function K_(e,t){let n=Ar(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Y_(e,t){e.uniform1iv(this.addr,t)}function J_(e,t){e.uniform2iv(this.addr,t)}function Z_(e,t){e.uniform3iv(this.addr,t)}function $_(e,t){e.uniform4iv(this.addr,t)}function Q_(e,t){e.uniform1uiv(this.addr,t)}function ev(e,t){e.uniform2uiv(this.addr,t)}function tv(e,t){e.uniform3uiv(this.addr,t)}function nv(e,t){e.uniform4uiv(this.addr,t)}function iv(e,t,n){let i=this.cache,s=t.length,r=Sc(n,s);if(!nn(i,r))e.uniform1iv(this.addr,r),sn(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=Mc(gp);else a=mp;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function sv(e,t,n){let i=this.cache,s=t.length,r=Sc(n,s);if(!nn(i,r))e.uniform1iv(this.addr,r),sn(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||_p,r[a])}function rv(e,t,n){let i=this.cache,s=t.length,r=Sc(n,s);if(!nn(i,r))e.uniform1iv(this.addr,r),sn(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=Mc(bp);else a=vp;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function av(e,t,n){let i=this.cache,s=t.length,r=Sc(n,s);if(!nn(i,r))e.uniform1iv(this.addr,r),sn(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||xp,r[a])}function ov(e){switch(e){case 5126:return H_;case 35664:return W_;case 35665:return V_;case 35666:return q_;case 35674:return X_;case 35675:return j_;case 35676:return K_;case 5124:case 35670:return Y_;case 35667:case 35671:return J_;case 35668:case 35672:return Z_;case 35669:case 35673:return $_;case 5125:return Q_;case 36294:return ev;case 36295:return tv;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return iv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return av}}class yp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=G_(t.type)}}class Sp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ov(t.type)}}class Mp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Xh=/(\w+)(\])?(\[|\.)?/g;function Qf(e,t){e.seq.push(t),e.map[t.id]=t}function cv(e,t,n){let i=e.name,s=i.length;Xh.lastIndex=0;while(!0){let r=Xh.exec(i),a=Xh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c)o=o|0;if(l===void 0||l==="["&&a+2===s){Qf(n,l===void 0?new yp(o,e,t):new Sp(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new Mp(o),Qf(n,d);n=d}}}class Ua{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);cv(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function ep(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var lv=37297,hv=0;function uv(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var tp=new ct;function dv(e){gt._getMatrix(tp,gt.workingColorSpace,e);let t=`mat3( ${tp.elements.map((n)=>n.toFixed(4))} )`;switch(gt.getTransfer(e)){case uh:return[t,"LinearTransferOETF"];case Lt:return[t,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function np(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+uv(e.getShaderSource(t),o)}else return r}function fv(e,t){let n=dv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pv={[vl]:"Linear",[yl]:"Reinhard",[Sl]:"Cineon",[Ml]:"ACESFilmic",[Tl]:"AgX",[pa]:"Neutral",[wl]:"Custom"};function mv(e,t){let n=pv[t];if(n===void 0)return Qe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var _c=new H;function gv(){gt.getLuminanceCoefficients(_c);let e=_c.x.toFixed(4),t=_c.y.toFixed(4),n=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function bv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function xv(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function _v(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Fa(e){return e!==""}function ip(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kh(e){return e.replace(vv,yv)}function yv(e,t){let n=pt[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kh(n)}var Sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rp(e){return e.replace(Sv,Mv)}function Mv(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ap(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var wv={[ua]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function Tv(e){return wv[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Av={[dr]:"ENVMAP_MODE_REFRACTION"};function Ev(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Av[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rv={[cf]:"ENVMAP_BLENDING_MULTIPLY",[lf]:"ENVMAP_BLENDING_MIX",[hf]:"ENVMAP_BLENDING_ADD"};function Cv(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return Rv[e.combine]||"ENVMAP_BLENDING_NONE"}function Pv(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,c=Tv(n),l=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ev(n),d=Cv(n),h=bv(n),f=xv(r),g=s.createProgram(),_,p,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Fa).join(`
`),_.length>0)_+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Fa).join(`
`),p.length>0)p+=`
`}else _=[ap(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),p=[ap(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ai?"#define TONE_MAPPING":"",n.toneMapping!==ai?pt.tonemapping_pars_fragment:"",n.toneMapping!==ai?mv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,fv("linearToOutputTexel",n.outputColorSpace),gv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Fa).join(`
`);if(a=Kh(a),a=ip(a,n),a=sp(a,n),o=Kh(o),o=ip(o,n),o=sp(o,n),a=rp(a),o=rp(o),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",n.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let v=m+_+a,S=m+p+o,x=ep(s,s.VERTEX_SHADER,v),w=ep(s,s.FRAGMENT_SHADER,S);if(s.attachShader(g,x),s.attachShader(g,w),n.index0AttributeName!==void 0)s.bindAttribLocation(g,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(g,0,"position");s.linkProgram(g);function A(z){if(e.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(x)||"",F=s.getShaderInfoLog(w)||"",M=L.trim(),D=O.trim(),C=F.trim(),R=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(R=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,g,x,w);else{let B=np(s,x,"vertex"),X=np(s,w,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+M+`
`+B+`
`+X)}else if(M!=="")Qe("WebGLProgram: Program Info Log:",M);else if(D===""||C==="")Q=!1;if(Q)z.diagnostics={runnable:R,programLog:M,vertexShader:{log:D,prefix:_},fragmentShader:{log:C,prefix:p}}}s.deleteShader(x),s.deleteShader(w),b=new Ua(s,g),y=_v(s,g)}let b;this.getUniforms=function(){if(b===void 0)A(this);return b};let y;this.getAttributes=function(){if(y===void 0)A(this);return y};let P=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(P===!1)P=s.getProgramParameter(g,lv);return P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=hv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=w,this}var Iv=0;class wp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Tp(e),t.set(e,n);return n}}class Tp{constructor(e){this.id=Iv++,this.code=e,this.usedTimes=0}}function Lv(e){return e===Ts||e===Ho||e===Wo}function Nv(e,t,n,i,s,r){let a=new jo,o=new wp,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){if(c.add(b),b===0)return"uv";return`uv${b}`}function g(b,y,P,z,L,O){let F=z.fog,M=L.geometry,D=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,C=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,R=t.get(b.envMap||D,C),Q=h[b.type],B=i.precision;if(b.precision!==null){if(B=i.getMaxPrecision(b.precision),B!==b.precision)Qe("WebGLProgram.getParameters:",b.precision,"not supported, using",B,"instead.")}let X=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,Y=X!==void 0?X.length:0,oe=0;if(M.morphAttributes.position!==void 0)oe=1;if(M.morphAttributes.normal!==void 0)oe=2;if(M.morphAttributes.color!==void 0)oe=3;let K,ce,ve,Te;if(Q){let We=fi[Q];K=We.vertexShader,ce=We.fragmentShader}else{K=b.vertexShader,ce=b.fragmentShader;let We=o.getVertexShaderStage(b),yt=o.getFragmentShaderStage(b);o.update(b,We,yt),ve=We.id,Te=yt.id}let Ce=e.getRenderTarget(),Se=e.state.buffers.depth.getReversed(),Ze=L.isInstancedMesh===!0,W=L.isBatchedMesh===!0,G=!!b.map,Z=!!b.matcap,U=!!R,V=U&&R.isPMREMTexture===!0,j=!!b.aoMap,he=!!b.lightMap,ie=!!b.bumpMap&&b.wireframe===!1,te=!!b.normalMap,ue=!!b.displacementMap,me=!!b.emissiveMap,Me=!!b.metalnessMap,ye=!!b.roughnessMap,N=b.anisotropy>0,Be=b.clearcoat>0,He=b.diffuseRoughness>0,mt=b.dispersion>0,Pe=b.retroreflectivity>0,ht=b.iridescence>0,tt=b.sheen>0,st=b.transmission>0,jt=N&&!!b.anisotropyMap,I=Be&&!!b.clearcoatMap,E=Be&&!!b.clearcoatNormalMap,re=Be&&!!b.clearcoatRoughnessMap,we=He&&!!b.diffuseRoughnessMap,_e=ht&&!!b.iridescenceMap,Ie=ht&&!!b.iridescenceThicknessMap,De=tt&&!!b.sheenColorMap,de=tt&&!!b.sheenRoughnessMap,xe=!!b.specularMap,Ue=!!b.specularColorMap,q=!!b.specularIntensityMap,be=st&&!!b.transmissionMap,fe=st&&!!b.thicknessMap,Ae=!!b.gradientMap,Le=!!b.alphaMap,Oe=b.alphaTest>0,et=!!b.alphaHash,$e=!!b.extensions,Ge=ai;if(b.toneMapped){if(Ce===null||Ce.isXRRenderTarget===!0)Ge=e.toneMapping}let nt=V?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,lt={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:K,fragmentShader:ce,defines:b.defines,customVertexShaderID:ve,customFragmentShaderID:Te,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:B,batching:W,batchingColor:W&&L._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&L.instanceColor!==null,instancingMorph:Ze&&L.morphTexture!==null,outputColorSpace:Ce===null?e.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:G,matcap:Z,envMap:U,envMapMode:U&&R.mapping,envMapPMREM:V,envMapMaxLod:V?nt.length-1:null,envMapSize:V?nt[0].width:null,aoMap:j,lightMap:he,bumpMap:ie,normalMap:te,displacementMap:ue,emissiveMap:me,normalMapObjectSpace:te&&b.normalMapType===xf,normalMapTangentSpace:te&&b.normalMapType===hh,packedNormalMap:te&&b.normalMapType===hh&&Lv(b.normalMap.format),metalnessMap:Me,roughnessMap:ye,anisotropy:N,anisotropyMap:jt,clearcoat:Be,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:re,diffuseRoughness:He,diffuseRoughnessMap:we,dispersion:mt,retroreflection:Pe,iridescence:ht,iridescenceMap:_e,iridescenceThicknessMap:Ie,sheen:tt,sheenColorMap:De,sheenRoughnessMap:de,specularMap:xe,specularColorMap:Ue,specularIntensityMap:q,transmission:st,transmissionMap:be,thicknessMap:fe,gradientMap:Ae,opaque:b.transparent===!1&&b.blending===da&&b.alphaToCoverage===!1,alphaMap:Le,alphaTest:Oe,alphaHash:et,combine:b.combine,mapUv:G&&f(b.map.channel),aoMapUv:j&&f(b.aoMap.channel),lightMapUv:he&&f(b.lightMap.channel),bumpMapUv:ie&&f(b.bumpMap.channel),normalMapUv:te&&f(b.normalMap.channel),displacementMapUv:ue&&f(b.displacementMap.channel),emissiveMapUv:me&&f(b.emissiveMap.channel),metalnessMapUv:Me&&f(b.metalnessMap.channel),roughnessMapUv:ye&&f(b.roughnessMap.channel),anisotropyMapUv:jt&&f(b.anisotropyMap.channel),clearcoatMapUv:I&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:De&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:de&&f(b.sheenRoughnessMap.channel),specularMapUv:xe&&f(b.specularMap.channel),specularColorMapUv:Ue&&f(b.specularColorMap.channel),specularIntensityMapUv:q&&f(b.specularIntensityMap.channel),transmissionMapUv:be&&f(b.transmissionMap.channel),thicknessMapUv:fe&&f(b.thicknessMap.channel),alphaMapUv:Le&&f(b.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(te||N),vertexNormals:!!M.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!M.attributes.uv&&(G||Le),fog:!!F,useFog:b.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||M.attributes.normal===void 0&&te===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Se,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:M.attributes.position!==void 0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:oe,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:O.filter((We)=>We.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ge,decodeVideoTexture:G&&b.map.isVideoTexture===!0&&gt.getTransfer(b.map.colorSpace)===Lt,decodeVideoTextureEmissive:me&&b.emissiveMap.isVideoTexture===!0&&gt.getTransfer(b.emissiveMap.colorSpace)===Lt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Vt,flipSided:b.side===pn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:$e&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&b.extensions.multiDraw===!0||W)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt}function _(b){let y=[];if(b.shaderID)y.push(b.shaderID);else y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID);if(b.defines!==void 0)for(let P in b.defines)y.push(P),y.push(b.defines[P]);if(b.isRawShaderMaterial===!1)p(y,b),m(y,b),y.push(e.outputColorSpace);return y.push(b.customProgramCacheKey),y.join()}function p(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapPMREM),b.push(y.envMapMaxLod),b.push(y.envMapSize),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.diffuseRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.numSunLights),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numSunLightShadows),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.numLightProbeGrids),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function m(b,y){if(a.disableAll(),y.instancing)a.enable(0);if(y.instancingColor)a.enable(1);if(y.instancingMorph)a.enable(2);if(y.matcap)a.enable(3);if(y.envMap)a.enable(4);if(y.normalMapObjectSpace)a.enable(5);if(y.normalMapTangentSpace)a.enable(6);if(y.clearcoat)a.enable(7);if(y.iridescence)a.enable(8);if(y.alphaTest)a.enable(9);if(y.vertexColors)a.enable(10);if(y.vertexAlphas)a.enable(11);if(y.vertexUv1s)a.enable(12);if(y.vertexUv2s)a.enable(13);if(y.vertexUv3s)a.enable(14);if(y.vertexTangents)a.enable(15);if(y.anisotropy)a.enable(16);if(y.alphaHash)a.enable(17);if(y.batching)a.enable(18);if(y.dispersion)a.enable(19);if(y.retroreflection)a.enable(24);if(y.diffuseRoughness)a.enable(25);if(y.batchingColor)a.enable(20);if(y.gradientMap)a.enable(21);if(y.packedNormalMap)a.enable(22);if(y.vertexNormals)a.enable(23);if(b.push(a.mask),a.disableAll(),y.fog)a.enable(0);if(y.useFog)a.enable(1);if(y.flatShading)a.enable(2);if(y.logarithmicDepthBuffer)a.enable(3);if(y.reversedDepthBuffer)a.enable(4);if(y.skinning)a.enable(5);if(y.morphTargets)a.enable(6);if(y.morphNormals)a.enable(7);if(y.morphColors)a.enable(8);if(y.premultipliedAlpha)a.enable(9);if(y.shadowMapEnabled)a.enable(10);if(y.doubleSided)a.enable(11);if(y.flipSided)a.enable(12);if(y.useDepthPacking)a.enable(13);if(y.dithering)a.enable(14);if(y.transmission)a.enable(15);if(y.sheen)a.enable(16);if(y.opaque)a.enable(17);if(y.pointsUvs)a.enable(18);if(y.decodeVideoTexture)a.enable(19);if(y.decodeVideoTextureEmissive)a.enable(20);if(y.alphaToCoverage)a.enable(21);if(y.numLightProbeGrids>0)a.enable(22);if(y.hasPositionAttribute)a.enable(23);b.push(a.mask)}function v(b){let y=h[b.type],P;if(y){let z=fi[y];P=Ff.clone(z.uniforms)}else P=b.uniforms;return P}function S(b,y){let P=u.get(y);if(P!==void 0)++P.usedTimes;else P=new Pv(e,y,b,s),l.push(P),u.set(y,P);return P}function x(b){if(--b.usedTimes===0){let y=l.indexOf(b);l[y]=l[l.length-1],l.pop(),u.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:x,releaseShaderCache:w,programs:l,dispose:A}}function Dv(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,c){e.get(a)[o]=c}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Fv(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function op(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function cp(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(h){let f=0;if(h.isInstancedMesh)f+=2;if(h.isSkinnedMesh)f+=1;return f}function o(h,f,g,_,p,m){let v=e[t];if(v===void 0)v={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:p,group:m},e[t]=v;else v.id=h.id,v.object=h,v.geometry=f,v.material=g,v.materialVariant=a(h),v.groupOrder=_,v.renderOrder=h.renderOrder,v.z=p,v.group=m;return t++,v}function c(h,f,g,_,p,m,v){if(v.reversedDepth===!0)p=-p;let S=o(h,f,g,_,p,m);if(g.transmission>0)i.push(S);else if(g.transparent===!0)s.push(S);else n.push(S)}function l(h,f,g,_,p,m){let v=o(h,f,g,_,p,m);if(g.transmission>0)i.unshift(v);else if(g.transparent===!0)s.unshift(v);else n.unshift(v)}function u(h,f){if(n.length>1)n.sort(h||Fv);if(i.length>1)i.sort(f||op);if(s.length>1)s.sort(f||op)}function d(){for(let h=t,f=e.length;h<f;h++){let g=e[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function Uv(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new cp,e.set(i,[a]);else if(s>=r.length)a=new cp,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ov(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new H,color:new Ye};break;case"SpotLight":n={position:new H,direction:new H,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new H,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":n={direction:new H,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":n={color:new Ye,position:new H,halfWidth:new H,halfHeight:new H};break}return e[t.id]=n,n}}}function kv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var Bv=0;function zv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Gv(e){let t=new Ov,n=kv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new H);let s=new H,r=new at,a=new at;function o(l){let u=0,d=0,h=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,v=0,S=0,x=0,w=0,A=0,b=0,y=0,P=0,z=0;l.sort(zv);for(let O=0,F=l.length;O<F;O++){let M=l[O],{color:D,intensity:C,distance:R}=M,Q=null;if(M.shadow&&M.shadow.map)if(M.shadow.map.texture.format===Ts)Q=M.shadow.map.texture;else Q=M.shadow.map.depthTexture||M.shadow.map.texture;if(M.isAmbientLight)u+=D.r*C,d+=D.g*C,h+=D.b*C;else if(M.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(M.sh.coefficients[B],C);z++}else if(M.isSunLight){let B=t.get(M);if(B.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let X=M.shadow,Y=n.get(M);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[g]=Y,i.sunShadowMap[g]=Q;let oe=X.getViewportCount();for(let K=0;K<oe;K++)i.sunShadowMatrix[_+K]=X.getMatrix(K),i.sunShadowCascade[_+K]=X._cascadeData[K];_+=oe,g++}i.sun[f]=B,f++}else if(M.isDirectionalLight){let B=t.get(M);if(B.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let X=M.shadow,Y=n.get(M);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,i.directionalShadow[p]=Y,i.directionalShadowMap[p]=Q,i.directionalShadowMatrix[p]=M.shadow.matrix,w++}i.directional[p]=B,p++}else if(M.isSpotLight){let B=t.get(M);B.position.setFromMatrixPosition(M.matrixWorld),B.color.copy(D).multiplyScalar(C),B.distance=R,B.coneCos=Math.cos(M.angle),B.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),B.decay=M.decay,i.spot[v]=B;let X=M.shadow;if(M.map){if(i.spotLightMap[y]=M.map,y++,X.updateMatrices(M),M.castShadow)P++}if(i.spotLightMatrix[v]=X.matrix,M.castShadow){let Y=n.get(M);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,i.spotShadow[v]=Y,i.spotShadowMap[v]=Q,b++}v++}else if(M.isRectAreaLight){let B=t.get(M);B.color.copy(D).multiplyScalar(C),B.halfWidth.set(M.width*.5,0,0),B.halfHeight.set(0,M.height*.5,0),i.rectArea[S]=B,S++}else if(M.isPointLight){let B=t.get(M);if(B.color.copy(M.color).multiplyScalar(M.intensity),B.distance=M.distance,B.decay=M.decay,M.castShadow){let X=M.shadow,Y=n.get(M);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,Y.shadowCameraNear=X.camera.near,Y.shadowCameraFar=X.camera.far,i.pointShadow[m]=Y,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=M.shadow.matrix,A++}i.point[m]=B,m++}else if(M.isHemisphereLight){let B=t.get(M);B.skyColor.copy(M.color).multiplyScalar(C),B.groundColor.copy(M.groundColor).multiplyScalar(C),i.hemi[x]=B,x++}}if(S>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Ve.LTC_FLOAT_1,i.rectAreaLTC2=Ve.LTC_FLOAT_2;else i.rectAreaLTC1=Ve.LTC_HALF_1,i.rectAreaLTC2=Ve.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let L=i.hash;if(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==S||L.hemiLength!==x||L.numSunShadows!==g||L.numDirectionalShadows!==w||L.numPointShadows!==A||L.numSpotShadows!==b||L.numSpotMaps!==y||L.numLightProbes!==z)i.sun.length=f,i.directional.length=p,i.spot.length=v,i.rectArea.length=S,i.point.length=m,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+y-P,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=z,L.sunLength=f,L.directionalLength=p,L.pointLength=m,L.spotLength=v,L.rectAreaLength=S,L.hemiLength=x,L.numSunShadows=g,L.numDirectionalShadows=w,L.numPointShadows=A,L.numSpotShadows=b,L.numSpotMaps=y,L.numLightProbes=z,i.version=Bv++}function c(l,u){let d=0,h=0,f=0,g=0,_=0,p=0,m=u.matrixWorldInverse;for(let v=0,S=l.length;v<S;v++){let x=l[v];if(x.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),d++}else if(x.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),h++}else if(x.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(x.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:i}}function lp(e){let t=new Gv(e),n=[],i=[],s=[];function r(d){u.camera=d,n.length=0,i.length=0,s.length=0}function a(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function c(){t.setup(n),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){t.setupView(n,d)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Hv(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new lp(e),t.set(s,[o]);else if(r>=a.length)o=new lp(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vv=`uniform sampler2D shadow_pass;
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
}`,qv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Xv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],hp=new at,Da=new H,jh=new H;function jv(e,t,n){let i=new Ri,s=new Ee,r=new Ee,a=new Ct,o=new Lh,c=new Nh,l={},u=n.maxTextureSize,d={[Yi]:pn,[pn]:Yi,[Vt]:Vt},h=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:Wv,fragmentShader:Vv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new At;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Et(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ua;let m=this.type;this.render=function(A,b,y){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(A.length===0)return;if(this.type===Nd)Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ua;let P=e.getRenderTarget(),z=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),O=e.state;if(O.setBlending(Ss),O.buffers.depth.getReversed()===!0)O.buffers.color.setClear(0,0,0,0);else O.buffers.color.setClear(1,1,1,1);O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=m!==this.type;if(F)b.traverse(function(M){if(M.material)if(Array.isArray(M.material))M.material.forEach((D)=>D.needsUpdate=!0);else M.material.needsUpdate=!0});for(let M=0,D=A.length;M<D;M++){let C=A[M],R=C.shadow;if(R===void 0){Qe("WebGLShadowMap:",C,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let Q=R.getFrameExtents();if(s.multiply(Q),r.copy(R.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,R.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,R.mapSize.y=r.y}let B=e.state.buffers.depth.getReversed();if(R.camera._reversedDepth=B,R.map===null||F===!0){if(R.map!==null){if(R.map.depthTexture!==null)R.map.depthTexture.dispose(),R.map.depthTexture=null;R.map.dispose()}if(this.type===hr){if(C.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new Un(s.x,s.y,{format:Ts,type:oi,minFilter:mn,magFilter:mn,generateMipmaps:!1}),R.map.texture.name=C.name+".shadowMap",R.map.depthTexture=new Qi(s.x,s.y,Ci),R.map.depthTexture.name=C.name+".shadowMapDepth",R.map.depthTexture.format=gr,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=Yn,R.map.depthTexture.magFilter=Yn}else{if(C.isPointLight)R.map=new yc(s.x),R.map.depthTexture=new ic(s.x,Ji);else R.map=new Un(s.x,s.y),R.map.depthTexture=new Qi(s.x,s.y,Ji);if(R.map.depthTexture.name=C.name+".shadowMap",R.map.depthTexture.format=gr,this.type===ua)R.map.depthTexture.compareFunction=B?fh:dh,R.map.depthTexture.minFilter=mn,R.map.depthTexture.magFilter=mn;else R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=Yn,R.map.depthTexture.magFilter=Yn}R.camera.updateProjectionMatrix()}if(R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==s.x||R.map.height!==s.y))R.map.setSize(s.x,s.y);let X=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();if(C.isPointLight!==!0)R.updateMatrices(C,y);let Y=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:y.layers;for(let oe=0;oe<X;oe++){let K=R.getCamera(oe);if(C.isPointLight){let{camera:ce,matrix:ve}=R,Te=C.distance||ce.far;if(Te!==ce.far)ce.far=Te,ce.updateProjectionMatrix();Da.setFromMatrixPosition(C.matrixWorld),ce.position.copy(Da),jh.copy(ce.position),jh.add(qv[oe]),ce.up.copy(Xv[oe]),ce.lookAt(jh),ce.updateMatrixWorld(),ve.makeTranslation(-Da.x,-Da.y,-Da.z),hp.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),R._frustum.setFromProjectionMatrix(hp,ce.coordinateSystem,ce.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)e.setRenderTarget(R.map,oe),e.clear();else{if(oe===0)e.setRenderTarget(R.map),e.clear();let ce=R.getViewport(oe);a.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),O.viewport(a)}i=R.getFrustum(oe),x(b,y,K,C,Y,this.type)}if(R.isPointLightShadow!==!0&&this.type===hr)v(R,y);R.needsUpdate=!1}m=this.type,p.needsUpdate=!1,e.setRenderTarget(P,z,L)};function v(A,b){let y=t.update(_);if(h.defines.VSM_SAMPLES!==A.blurSamples)h.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new Un(s.x,s.y,{format:Ts,type:oi});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(b,null,y,h,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(b,null,y,f,_,null)}function S(A,b,y,P){let z=null,L=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)z=L;else if(z=y.isPointLight===!0?c:o,e.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let O=z.uuid,F=b.uuid,M=l[O];if(M===void 0)M={},l[O]=M;let D=M[F];if(D===void 0)D=z.clone(),M[F]=D,b.addEventListener("dispose",w);z=D}if(z.visible=b.visible,z.wireframe=b.wireframe,P===hr)z.side=b.shadowSide!==null?b.shadowSide:b.side;else z.side=b.shadowSide!==null?b.shadowSide:d[b.side];if(z.alphaMap=b.alphaMap,z.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,z.map=b.map,z.clipShadows=b.clipShadows,z.clippingPlanes=b.clippingPlanes,z.clipIntersection=b.clipIntersection,z.displacementMap=b.displacementMap,z.displacementScale=b.displacementScale,z.displacementBias=b.displacementBias,z.wireframeLinewidth=b.wireframeLinewidth,z.linewidth=b.linewidth,y.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let O=e.properties.get(z);O.light=y}return z}function x(A,b,y,P,z,L){if(A.visible===!1)return;if(A.layers.test(z)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&L===hr)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);let M=t.update(A),D=A.material;if(Array.isArray(D)){let C=M.groups;for(let R=0,Q=C.length;R<Q;R++){let B=C[R],X=D[B.materialIndex];if(X&&X.visible){let Y=S(A,X,P,L);A.onBeforeShadow(e,A,b,y,M,Y,B),e.renderBufferDirect(y,null,M,Y,A,B),A.onAfterShadow(e,A,b,y,M,Y,B)}}}else if(D.visible){let C=S(A,D,P,L);A.onBeforeShadow(e,A,b,y,M,C,null),e.renderBufferDirect(y,null,M,C,A,null),A.onAfterShadow(e,A,b,y,M,C,null)}}}let F=A.children;for(let M=0,D=F.length;M<D;M++)x(F[M],b,y,P,z,L)}function w(A){A.target.removeEventListener("dispose",w);for(let y in l){let P=l[y],z=A.target.uuid;if(z in P)P[z].dispose(),delete P[z]}}}function Kv(e,t){function n(){let q=!1,be=new Ct,fe=null,Ae=new Ct(0,0,0,0);return{setMask:function(Le){if(fe!==Le&&!q)e.colorMask(Le,Le,Le,Le),fe=Le},setLocked:function(Le){q=Le},setClear:function(Le,Oe,et,$e,Ge){if(Ge===!0)Le*=$e,Oe*=$e,et*=$e;if(be.set(Le,Oe,et,$e),Ae.equals(be)===!1)e.clearColor(Le,Oe,et,$e),Ae.copy(be)},reset:function(){q=!1,fe=null,Ae.set(-1,0,0,0)}}}function i(){let q=!1,be=!1,fe=null,Ae=null,Le=null;return{setReversed:function(Oe){if(be!==Oe){let et=t.get("EXT_clip_control");if(Oe)et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT);else et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT);be=Oe;let $e=Le;Le=null,this.setClear($e)}},getReversed:function(){return be},setTest:function(Oe){if(Oe)Se(e.DEPTH_TEST);else Ze(e.DEPTH_TEST)},setMask:function(Oe){if(fe!==Oe&&!q)e.depthMask(Oe),fe=Oe},setFunc:function(Oe){if(be)Oe=Ef[Oe];if(Ae!==Oe){switch(Oe){case ef:e.depthFunc(e.NEVER);break;case tf:e.depthFunc(e.ALWAYS);break;case nf:e.depthFunc(e.LESS);break;case _l:e.depthFunc(e.LEQUAL);break;case sf:e.depthFunc(e.EQUAL);break;case rf:e.depthFunc(e.GEQUAL);break;case af:e.depthFunc(e.GREATER);break;case of:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ae=Oe}},setLocked:function(Oe){q=Oe},setClear:function(Oe){if(Le!==Oe){if(Le=Oe,be)Oe=1-Oe;e.clearDepth(Oe)}},reset:function(){q=!1,fe=null,Ae=null,Le=null,be=!1}}}function s(){let q=!1,be=null,fe=null,Ae=null,Le=null,Oe=null,et=null,$e=null,Ge=null;return{setTest:function(nt){if(!q)if(nt)Se(e.STENCIL_TEST);else Ze(e.STENCIL_TEST)},setMask:function(nt){if(be!==nt&&!q)e.stencilMask(nt),be=nt},setFunc:function(nt,lt,We){if(fe!==nt||Ae!==lt||Le!==We)e.stencilFunc(nt,lt,We),fe=nt,Ae=lt,Le=We},setOp:function(nt,lt,We){if(Oe!==nt||et!==lt||$e!==We)e.stencilOp(nt,lt,We),Oe=nt,et=lt,$e=We},setLocked:function(nt){q=nt},setClear:function(nt){if(Ge!==nt)e.clearStencil(nt),Ge=nt},reset:function(){q=!1,be=null,fe=null,Ae=null,Le=null,Oe=null,et=null,$e=null,Ge=null}}}let r=new n,a=new i,o=new s,c={},l=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],_=null,p=!1,m=null,v=null,S=null,x=null,w=null,A=null,b=null,y=new Ye(0,0,0),P=0,z=!1,L=null,O=null,F=null,M=null,D=null,C=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,Q=0,B=e.getParameter(e.VERSION);if(B.indexOf("WebGL")!==-1)Q=parseFloat(/^WebGL (\d)/.exec(B)[1]),R=Q>=1;else if(B.indexOf("OpenGL ES")!==-1)Q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),R=Q>=2;let X=null,Y={},oe=e.getParameter(e.SCISSOR_BOX),K=e.getParameter(e.VIEWPORT),ce=new Ct().fromArray(oe),ve=new Ct().fromArray(K);function Te(q,be,fe,Ae){let Le=new Uint8Array(4),Oe=e.createTexture();e.bindTexture(q,Oe),e.texParameteri(q,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(q,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let et=0;et<fe;et++)if(q===e.TEXTURE_3D||q===e.TEXTURE_2D_ARRAY)e.texImage3D(be,0,e.RGBA,1,1,Ae,0,e.RGBA,e.UNSIGNED_BYTE,Le);else e.texImage2D(be+et,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Le);return Oe}let Ce={};Ce[e.TEXTURE_2D]=Te(e.TEXTURE_2D,e.TEXTURE_2D,1),Ce[e.TEXTURE_CUBE_MAP]=Te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[e.TEXTURE_2D_ARRAY]=Te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ce[e.TEXTURE_3D]=Te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(e.DEPTH_TEST),a.setFunc(_l),ie(!1),te(gl),Se(e.CULL_FACE),j(Ss);function Se(q){if(u[q]!==!0)e.enable(q),u[q]=!0}function Ze(q){if(u[q]!==!1)e.disable(q),u[q]=!1}function W(q,be){if(h[q]!==be){if(e.bindFramebuffer(q,be),h[q]=be,q===e.DRAW_FRAMEBUFFER)h[e.FRAMEBUFFER]=be;if(q===e.FRAMEBUFFER)h[e.DRAW_FRAMEBUFFER]=be;return!0}return!1}function G(q,be){let fe=g,Ae=!1;if(q){if(fe=f.get(be),fe===void 0)fe=[],f.set(be,fe);let Le=q.textures;if(fe.length!==Le.length||fe[0]!==e.COLOR_ATTACHMENT0){for(let Oe=0,et=Le.length;Oe<et;Oe++)fe[Oe]=e.COLOR_ATTACHMENT0+Oe;fe.length=Le.length,Ae=!0}}else if(fe[0]!==e.BACK)fe[0]=e.BACK,Ae=!0;if(Ae)e.drawBuffers(fe)}function Z(q){if(_!==q)return e.useProgram(q),_=q,!0;return!1}let U={[ur]:e.FUNC_ADD,[Fd]:e.FUNC_SUBTRACT,[Ud]:e.FUNC_REVERSE_SUBTRACT};U[Od]=e.MIN,U[kd]=e.MAX;let V={[Bd]:e.ZERO,[zd]:e.ONE,[Gd]:e.SRC_COLOR,[Wd]:e.SRC_ALPHA,[Yd]:e.SRC_ALPHA_SATURATE,[jd]:e.DST_COLOR,[qd]:e.DST_ALPHA,[Hd]:e.ONE_MINUS_SRC_COLOR,[Vd]:e.ONE_MINUS_SRC_ALPHA,[Kd]:e.ONE_MINUS_DST_COLOR,[Xd]:e.ONE_MINUS_DST_ALPHA,[Jd]:e.CONSTANT_COLOR,[Zd]:e.ONE_MINUS_CONSTANT_COLOR,[$d]:e.CONSTANT_ALPHA,[Qd]:e.ONE_MINUS_CONSTANT_ALPHA};function j(q,be,fe,Ae,Le,Oe,et,$e,Ge,nt){if(q===Ss){if(p===!0)Ze(e.BLEND),p=!1;return}if(p===!1)Se(e.BLEND),p=!0;if(q!==Dd){if(q!==m||nt!==z){if(v!==ur||w!==ur)e.blendEquation(e.FUNC_ADD),v=ur,w=ur;if(nt)switch(q){case da:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case fa:e.blendFunc(e.ONE,e.ONE);break;case bl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case xl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ot("WebGLState: Invalid blending: ",q);break}else switch(q){case da:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case fa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case bl:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xl:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",q);break}S=null,x=null,A=null,b=null,y.set(0,0,0),P=0,m=q,z=nt}return}if(Le=Le||be,Oe=Oe||fe,et=et||Ae,be!==v||Le!==w)e.blendEquationSeparate(U[be],U[Le]),v=be,w=Le;if(fe!==S||Ae!==x||Oe!==A||et!==b)e.blendFuncSeparate(V[fe],V[Ae],V[Oe],V[et]),S=fe,x=Ae,A=Oe,b=et;if($e.equals(y)===!1||Ge!==P)e.blendColor($e.r,$e.g,$e.b,Ge),y.copy($e),P=Ge;m=q,z=!1}function he(q,be){q.side===Vt?Ze(e.CULL_FACE):Se(e.CULL_FACE);let fe=q.side===pn;if(be)fe=!fe;ie(fe),q.blending===da&&q.transparent===!1?j(Ss):j(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let Ae=q.stencilWrite;if(o.setTest(Ae),Ae)o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass);me(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?Se(e.SAMPLE_ALPHA_TO_COVERAGE):Ze(e.SAMPLE_ALPHA_TO_COVERAGE)}function ie(q){if(L!==q){if(q)e.frontFace(e.CW);else e.frontFace(e.CCW);L=q}}function te(q){if(q!==Id){if(Se(e.CULL_FACE),q!==O)if(q===gl)e.cullFace(e.BACK);else if(q===Ld)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Ze(e.CULL_FACE);O=q}function ue(q){if(q!==F){if(R)e.lineWidth(q);F=q}}function me(q,be,fe){if(q){if(Se(e.POLYGON_OFFSET_FILL),M!==be||D!==fe){if(M=be,D=fe,a.getReversed())be=-be,fe=-fe;e.polygonOffset(be,fe)}}else Ze(e.POLYGON_OFFSET_FILL)}function Me(q){if(q)Se(e.SCISSOR_TEST);else Ze(e.SCISSOR_TEST)}function ye(q){if(q===void 0)q=e.TEXTURE0+C-1;if(X!==q)e.activeTexture(q),X=q}function N(q,be,fe){if(fe===void 0)if(X===null)fe=e.TEXTURE0+C-1;else fe=X;let Ae=Y[fe];if(Ae===void 0)Ae={type:void 0,texture:void 0},Y[fe]=Ae;if(Ae.type!==q||Ae.texture!==be){if(X!==fe)e.activeTexture(fe),X=fe;e.bindTexture(q,be||Ce[q]),Ae.type=q,Ae.texture=be}}function Be(){let q=Y[X];if(q!==void 0&&q.type!==void 0)e.bindTexture(q.type,null),q.type=void 0,q.texture=void 0}function He(){try{e.compressedTexImage2D(...arguments)}catch(q){ot("WebGLState:",q)}}function mt(){try{e.compressedTexImage3D(...arguments)}catch(q){ot("WebGLState:",q)}}function Pe(){try{e.texSubImage2D(...arguments)}catch(q){ot("WebGLState:",q)}}function ht(){try{e.texSubImage3D(...arguments)}catch(q){ot("WebGLState:",q)}}function tt(){try{e.compressedTexSubImage2D(...arguments)}catch(q){ot("WebGLState:",q)}}function st(){try{e.compressedTexSubImage3D(...arguments)}catch(q){ot("WebGLState:",q)}}function jt(){try{e.texStorage2D(...arguments)}catch(q){ot("WebGLState:",q)}}function I(){try{e.texStorage3D(...arguments)}catch(q){ot("WebGLState:",q)}}function E(){try{e.texImage2D(...arguments)}catch(q){ot("WebGLState:",q)}}function re(){try{e.texImage3D(...arguments)}catch(q){ot("WebGLState:",q)}}function we(q){if(d[q]!==void 0)return d[q];else return e.getParameter(q)}function _e(q,be){if(d[q]!==be)e.pixelStorei(q,be),d[q]=be}function Ie(q){if(ce.equals(q)===!1)e.scissor(q.x,q.y,q.z,q.w),ce.copy(q)}function De(q){if(ve.equals(q)===!1)e.viewport(q.x,q.y,q.z,q.w),ve.copy(q)}function de(q,be){let fe=l.get(be);if(fe===void 0)fe=new WeakMap,l.set(be,fe);let Ae=fe.get(q);if(Ae===void 0)Ae=e.getUniformBlockIndex(be,q.name),e.uniformBlockBinding(be,Ae,Ae),fe.set(q,Ae)}function xe(q,be,fe){let Le=l.get(be).get(q);if(c[Le]!==fe)e.bindBufferBase(e.UNIFORM_BUFFER,Le,fe),c[Le]=fe}function Ue(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},X=null,Y={},h={},c={},f=new WeakMap,g=[],_=null,p=!1,m=null,v=null,S=null,x=null,w=null,A=null,b=null,y=new Ye(0,0,0),P=0,z=!1,L=null,O=null,F=null,M=null,D=null,ce.set(0,0,e.canvas.width,e.canvas.height),ve.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:Ze,bindFramebuffer:W,drawBuffers:G,useProgram:Z,setBlending:j,setMaterial:he,setFlipSided:ie,setCullFace:te,setLineWidth:ue,setPolygonOffset:me,setScissorTest:Me,activeTexture:ye,bindTexture:N,unbindTexture:Be,compressedTexImage2D:He,compressedTexImage3D:mt,texImage2D:E,texImage3D:re,pixelStorei:_e,getParameter:we,updateUBOMapping:de,uniformBlockBinding:xe,texStorage2D:jt,texStorage3D:I,texSubImage2D:Pe,texSubImage3D:ht,compressedTexSubImage2D:tt,compressedTexSubImage3D:st,scissor:Ie,viewport:De,reset:Ue}}function Yv(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ee,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,_=new FinalizationRegistry((I)=>g.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function m(I,E){return p?new OffscreenCanvas(I,E):ar("canvas")}function v(I,E,re){let we=1,_e=jt(I);if(_e.width>re||_e.height>re)we=re/Math.max(_e.width,_e.height);if(we<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Ie=Math.floor(we*_e.width),De=Math.floor(we*_e.height);if(h===void 0)h=m(Ie,De);let de=E?m(Ie,De):h;return de.width=Ie,de.height=De,de.getContext("2d").drawImage(I,0,0,Ie,De),Qe("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+Ie+"x"+De+")."),de}else{if("data"in I)Qe("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+").");return I}return I}function S(I){return I.generateMipmaps}function x(I){e.generateMipmap(I)}function w(I){if(I.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(I.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function A(I,E,re,we,_e,Ie=!1){if(I!==null){if(e[I]!==void 0)return e[I];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let De;if(we){if(De=t.get("EXT_texture_norm16"),!De)Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let de=E;if(E===e.RED){if(re===e.FLOAT)de=e.R32F;if(re===e.HALF_FLOAT)de=e.R16F;if(re===e.UNSIGNED_BYTE)de=e.R8;if(re===e.UNSIGNED_SHORT&&De)de=De.R16_EXT;if(re===e.SHORT&&De)de=De.R16_SNORM_EXT}if(E===e.RED_INTEGER){if(re===e.UNSIGNED_BYTE)de=e.R8UI;if(re===e.UNSIGNED_SHORT)de=e.R16UI;if(re===e.UNSIGNED_INT)de=e.R32UI;if(re===e.BYTE)de=e.R8I;if(re===e.SHORT)de=e.R16I;if(re===e.INT)de=e.R32I}if(E===e.RG){if(re===e.FLOAT)de=e.RG32F;if(re===e.HALF_FLOAT)de=e.RG16F;if(re===e.UNSIGNED_BYTE)de=e.RG8;if(re===e.UNSIGNED_SHORT&&De)de=De.RG16_EXT;if(re===e.SHORT&&De)de=De.RG16_SNORM_EXT}if(E===e.RG_INTEGER){if(re===e.UNSIGNED_BYTE)de=e.RG8UI;if(re===e.UNSIGNED_SHORT)de=e.RG16UI;if(re===e.UNSIGNED_INT)de=e.RG32UI;if(re===e.BYTE)de=e.RG8I;if(re===e.SHORT)de=e.RG16I;if(re===e.INT)de=e.RG32I}if(E===e.RGB_INTEGER){if(re===e.UNSIGNED_BYTE)de=e.RGB8UI;if(re===e.UNSIGNED_SHORT)de=e.RGB16UI;if(re===e.UNSIGNED_INT)de=e.RGB32UI;if(re===e.BYTE)de=e.RGB8I;if(re===e.SHORT)de=e.RGB16I;if(re===e.INT)de=e.RGB32I}if(E===e.RGBA_INTEGER){if(re===e.UNSIGNED_BYTE)de=e.RGBA8UI;if(re===e.UNSIGNED_SHORT)de=e.RGBA16UI;if(re===e.UNSIGNED_INT)de=e.RGBA32UI;if(re===e.BYTE)de=e.RGBA8I;if(re===e.SHORT)de=e.RGBA16I;if(re===e.INT)de=e.RGBA32I}if(E===e.RGB){if(re===e.UNSIGNED_SHORT&&De)de=De.RGB16_EXT;if(re===e.SHORT&&De)de=De.RGB16_SNORM_EXT;if(re===e.UNSIGNED_INT_5_9_9_9_REV)de=e.RGB9_E5;if(re===e.UNSIGNED_INT_10F_11F_11F_REV)de=e.R11F_G11F_B10F}if(E===e.RGBA){let xe=Ie?uh:gt.getTransfer(_e);if(re===e.FLOAT)de=e.RGBA32F;if(re===e.HALF_FLOAT)de=e.RGBA16F;if(re===e.UNSIGNED_BYTE)de=xe===Lt?e.SRGB8_ALPHA8:e.RGBA8;if(re===e.UNSIGNED_SHORT&&De)de=De.RGBA16_EXT;if(re===e.SHORT&&De)de=De.RGBA16_SNORM_EXT;if(re===e.UNSIGNED_SHORT_4_4_4_4)de=e.RGBA4;if(re===e.UNSIGNED_SHORT_5_5_5_1)de=e.RGB5_A1}if(de===e.R16F||de===e.R32F||de===e.RG16F||de===e.RG32F||de===e.RGBA16F||de===e.RGBA32F)t.get("EXT_color_buffer_float");return de}function b(I,E){let re;if(I){if(E===null||E===Ji||E===ws)re=e.DEPTH24_STENCIL8;else if(E===Ci)re=e.DEPTH32F_STENCIL8;else if(E===ga)re=e.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(E===null||E===Ji||E===ws)re=e.DEPTH_COMPONENT24;else if(E===Ci)re=e.DEPTH_COMPONENT32F;else if(E===ga)re=e.DEPTH_COMPONENT16;return re}function y(I,E){if(S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Yn&&I.minFilter!==mn)return Math.log2(Math.max(E.width,E.height))+1;else if(I.mipmaps.length>0)return I.mipmaps.length;else if(I.isCompressedTexture&&Array.isArray(I.image))return E.mipmaps.length;else return 1}function P(I){let E=new WeakRef(I);i.get(I).__ref=E,g.add(E),_.register(I,E,E)}function z(I){let E=i.get(I).__ref;if(E===void 0)return;g.delete(E),_.unregister(E)}function L(I){F(I.target)}function O(I){M(I.target)}function F(I){if(I.removeEventListener("dispose",L),z(I),C(I),I.isVideoTexture)u.delete(I);if(I.isHTMLTexture)d.delete(I)}function M(I){I.removeEventListener("dispose",O),z(I),Q(I)}function D(){for(let I of g){let E=I.deref();if(E===void 0)continue;if(E.isRenderTarget===!0)M(E);else F(E)}g.clear(),d.clear()}function C(I){let E=i.get(I);if(E.__webglInit===void 0)return;let re=I.source,we=f.get(re);if(we){let _e=we[E.__cacheKey];if(_e.usedTimes--,_e.usedTimes===0)R(I);if(Object.keys(we).length===0)f.delete(re)}i.remove(I)}function R(I){let E=i.get(I);e.deleteTexture(E.__webglTexture);let re=I.source,we=f.get(re);delete we[E.__cacheKey],a.memory.textures--}function Q(I){let E=i.get(I);if(E.__depthDisposeCallback)E.__depthDisposeCallback();let re=I.depthTexture;if(re&&re.renderTarget===I)F(re);if(I.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(E.__webglFramebuffer[_e]))for(let Ie=0;Ie<E.__webglFramebuffer[_e].length;Ie++)e.deleteFramebuffer(E.__webglFramebuffer[_e][Ie]);else e.deleteFramebuffer(E.__webglFramebuffer[_e]);if(E.__webglDepthbuffer)e.deleteRenderbuffer(E.__webglDepthbuffer[_e])}else{if(Array.isArray(E.__webglFramebuffer))for(let _e=0;_e<E.__webglFramebuffer.length;_e++)e.deleteFramebuffer(E.__webglFramebuffer[_e]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer)e.deleteRenderbuffer(E.__webglDepthbuffer);if(E.__webglMultisampledFramebuffer)e.deleteFramebuffer(E.__webglMultisampledFramebuffer);if(E.__webglColorRenderbuffer){for(let _e=0;_e<E.__webglColorRenderbuffer.length;_e++)if(E.__webglColorRenderbuffer[_e])e.deleteRenderbuffer(E.__webglColorRenderbuffer[_e])}if(E.__webglDepthRenderbuffer)e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let we=I.textures;for(let _e=0,Ie=we.length;_e<Ie;_e++){let De=i.get(we[_e]);if(De.__webglTexture)e.deleteTexture(De.__webglTexture),a.memory.textures--;i.remove(we[_e])}i.remove(I)}let B=0;function X(){B=0}function Y(){return B}function oe(I){B=I}function K(){let I=B;if(I>=s.maxTextures)Qe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures);return B+=1,I}function ce(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function ve(I,E){let re=i.get(I);if(I.isVideoTexture)tt(I);if(I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&re.__version!==I.version){let we=I.image;if(we===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{he(re,I,E);return}}else if(I.isExternalTexture)re.__webglTexture=I.sourceTexture?I.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,re.__webglTexture,e.TEXTURE0+E)}function Te(I,E){let re=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&re.__version!==I.version){he(re,I,E);return}else if(I.isExternalTexture)re.__webglTexture=I.sourceTexture?I.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,re.__webglTexture,e.TEXTURE0+E)}function Ce(I,E){let re=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&re.__version!==I.version){he(re,I,E);return}n.bindTexture(e.TEXTURE_3D,re.__webglTexture,e.TEXTURE0+E)}function Se(I,E){let re=i.get(I);if(I.version>0&&re.__version!==I.version){ie(re,I,E);return}n.bindTexture(e.TEXTURE_CUBE_MAP,re.__webglTexture,e.TEXTURE0+E)}let Ze={[fr]:e.REPEAT,[pr]:e.CLAMP_TO_EDGE,[Uo]:e.MIRRORED_REPEAT},W={[Yn]:e.NEAREST,[Oo]:e.NEAREST_MIPMAP_NEAREST,[Ms]:e.NEAREST_MIPMAP_LINEAR,[mn]:e.LINEAR,[mr]:e.LINEAR_MIPMAP_NEAREST,[Jn]:e.LINEAR_MIPMAP_LINEAR},G={[_f]:e.NEVER,[ph]:e.ALWAYS,[vf]:e.LESS,[dh]:e.LEQUAL,[yf]:e.EQUAL,[fh]:e.GEQUAL,[Sf]:e.GREATER,[Mf]:e.NOTEQUAL};function Z(I,E){if(E.type===Ci&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===mn||E.magFilter===mr||E.magFilter===Ms||E.magFilter===Jn||E.minFilter===mn||E.minFilter===mr||E.minFilter===Ms||E.minFilter===Jn))Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(I,e.TEXTURE_WRAP_S,Ze[E.wrapS]),e.texParameteri(I,e.TEXTURE_WRAP_T,Ze[E.wrapT]),I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY)e.texParameteri(I,e.TEXTURE_WRAP_R,Ze[E.wrapR]);if(e.texParameteri(I,e.TEXTURE_MAG_FILTER,W[E.magFilter]),e.texParameteri(I,e.TEXTURE_MIN_FILTER,W[E.minFilter]),E.compareFunction)e.texParameteri(I,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(I,e.TEXTURE_COMPARE_FUNC,G[E.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Yn)return;if(E.minFilter!==Ms&&E.minFilter!==Jn)return;if(E.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let re=t.get("EXT_texture_filter_anisotropic");e.texParameterf(I,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function U(I,E){let re=!1;if(I.__webglInit===void 0)I.__webglInit=!0,E.addEventListener("dispose",L),P(E);let we=E.source,_e=f.get(we);if(_e===void 0)_e={},f.set(we,_e);let Ie=ce(E);if(Ie!==I.__cacheKey){if(_e[Ie]===void 0)_e[Ie]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,re=!0;_e[Ie].usedTimes++;let De=_e[I.__cacheKey];if(De!==void 0){if(_e[I.__cacheKey].usedTimes--,De.usedTimes===0)R(E)}I.__cacheKey=Ie,I.__webglTexture=_e[Ie].texture}return re}function V(I,E,re){return Math.floor(Math.floor(I/re)/E)}function j(I,E,re,we){let Ie=I.updateRanges;if(Ie.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,E.width,E.height,re,we,E.data);else{Ie.sort((q,be)=>q.start-be.start);let De=0;for(let q=1;q<Ie.length;q++){let be=Ie[De],fe=Ie[q],Ae=be.start+be.count,Le=V(fe.start,E.width,4),Oe=V(be.start,E.width,4);if(fe.start<=Ae+1&&Le===Oe&&V(fe.start+fe.count-1,E.width,4)===Le)be.count=Math.max(be.count,fe.start+fe.count-be.start);else++De,Ie[De]=fe}Ie.length=De+1;let de=n.getParameter(e.UNPACK_ROW_LENGTH),xe=n.getParameter(e.UNPACK_SKIP_PIXELS),Ue=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,E.width);for(let q=0,be=Ie.length;q<be;q++){let fe=Ie[q],Ae=Math.floor(fe.start/4),Le=Math.ceil(fe.count/4),Oe=Ae%E.width,et=Math.floor(Ae/E.width),$e=Le,Ge=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Oe),n.pixelStorei(e.UNPACK_SKIP_ROWS,et),n.texSubImage2D(e.TEXTURE_2D,0,Oe,et,$e,1,re,we,E.data)}I.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,de),n.pixelStorei(e.UNPACK_SKIP_PIXELS,xe),n.pixelStorei(e.UNPACK_SKIP_ROWS,Ue)}}function he(I,E,re){let we=e.TEXTURE_2D;if(E.isDataArrayTexture||E.isCompressedArrayTexture)we=e.TEXTURE_2D_ARRAY;if(E.isData3DTexture)we=e.TEXTURE_3D;let _e=U(I,E),Ie=E.source;n.bindTexture(we,I.__webglTexture,e.TEXTURE0+re);let De=i.get(Ie);if(Ie.version!==De.__version||_e===!0){if(n.activeTexture(e.TEXTURE0+re),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Ge=gt.getPrimaries(gt.workingColorSpace),nt=E.colorSpace===As?null:gt.getPrimaries(E.colorSpace),lt=E.colorSpace===As||Ge===nt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}n.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment);let xe=v(E.image,!1,s.maxTextureSize);xe=st(E,xe);let Ue=r.convert(E.format,E.colorSpace),q=r.convert(E.type),be=A(E.internalFormat,Ue,q,E.normalized,E.colorSpace,E.isVideoTexture);Z(we,E);let fe,Ae=E.mipmaps,Le=E.isVideoTexture!==!0,Oe=De.__version===void 0||_e===!0,et=Ie.dataReady,$e=y(E,xe);if(E.isDepthTexture){if(be=b(E.format===Zi,E.type),Oe)if(Le)n.texStorage2D(e.TEXTURE_2D,1,be,xe.width,xe.height);else n.texImage2D(e.TEXTURE_2D,0,be,xe.width,xe.height,0,Ue,q,null)}else if(E.isDataTexture)if(Ae.length>0){if(Le&&Oe)n.texStorage2D(e.TEXTURE_2D,$e,be,Ae[0].width,Ae[0].height);for(let Ge=0,nt=Ae.length;Ge<nt;Ge++)if(fe=Ae[Ge],Le){if(et)n.texSubImage2D(e.TEXTURE_2D,Ge,0,0,fe.width,fe.height,Ue,q,fe.data)}else n.texImage2D(e.TEXTURE_2D,Ge,be,fe.width,fe.height,0,Ue,q,fe.data);E.generateMipmaps=!1}else if(Le){if(Oe)n.texStorage2D(e.TEXTURE_2D,$e,be,xe.width,xe.height);if(et)j(E,xe,Ue,q)}else n.texImage2D(e.TEXTURE_2D,0,be,xe.width,xe.height,0,Ue,q,xe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){if(Le&&Oe)n.texStorage3D(e.TEXTURE_2D_ARRAY,$e,be,Ae[0].width,Ae[0].height,xe.depth);for(let Ge=0,nt=Ae.length;Ge<nt;Ge++)if(fe=Ae[Ge],E.format!==Pi)if(Ue!==null)if(Le){if(et)if(E.layerUpdates.size>0){let lt=qh(fe.width,fe.height,E.format,E.type);for(let We of E.layerUpdates){let yt=fe.data.subarray(We*lt/fe.data.BYTES_PER_ELEMENT,(We+1)*lt/fe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Ge,0,0,We,fe.width,fe.height,1,Ue,yt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Ge,0,0,0,fe.width,fe.height,xe.depth,Ue,fe.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Ge,be,fe.width,fe.height,xe.depth,0,fe.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Le){if(et)n.texSubImage3D(e.TEXTURE_2D_ARRAY,Ge,0,0,0,fe.width,fe.height,xe.depth,Ue,q,fe.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,Ge,be,fe.width,fe.height,xe.depth,0,Ue,q,fe.data);if(E.layerUpdates.size>0)E.clearLayerUpdates()}else{if(Le&&Oe)n.texStorage2D(e.TEXTURE_2D,$e,be,Ae[0].width,Ae[0].height);for(let Ge=0,nt=Ae.length;Ge<nt;Ge++)if(fe=Ae[Ge],E.format!==Pi)if(Ue!==null)if(Le){if(et)n.compressedTexSubImage2D(e.TEXTURE_2D,Ge,0,0,fe.width,fe.height,Ue,fe.data)}else n.compressedTexImage2D(e.TEXTURE_2D,Ge,be,fe.width,fe.height,0,fe.data);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Le){if(et)n.texSubImage2D(e.TEXTURE_2D,Ge,0,0,fe.width,fe.height,Ue,q,fe.data)}else n.texImage2D(e.TEXTURE_2D,Ge,be,fe.width,fe.height,0,Ue,q,fe.data)}else if(E.isDataArrayTexture)if(Le){if(Oe)n.texStorage3D(e.TEXTURE_2D_ARRAY,$e,be,xe.width,xe.height,xe.depth);if(et)if(E.layerUpdates.size>0){let Ge=qh(xe.width,xe.height,E.format,E.type);for(let nt of E.layerUpdates){let lt=xe.data.subarray(nt*Ge/xe.data.BYTES_PER_ELEMENT,(nt+1)*Ge/xe.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,nt,xe.width,xe.height,1,Ue,q,lt)}E.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ue,q,xe.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,be,xe.width,xe.height,xe.depth,0,Ue,q,xe.data);else if(E.isData3DTexture)if(Le){if(Oe)n.texStorage3D(e.TEXTURE_3D,$e,be,xe.width,xe.height,xe.depth);if(et)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ue,q,xe.data)}else n.texImage3D(e.TEXTURE_3D,0,be,xe.width,xe.height,xe.depth,0,Ue,q,xe.data);else if(E.isFramebufferTexture){if(Oe)if(Le)n.texStorage2D(e.TEXTURE_2D,$e,be,xe.width,xe.height);else{let Ge=xe.width,nt=xe.height;for(let lt=0;lt<$e;lt++)n.texImage2D(e.TEXTURE_2D,lt,be,Ge,nt,0,Ue,q,null),Ge>>=1,nt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in e){let Ge=e.canvas;if(!Ge.hasAttribute("layoutsubtree"))Ge.setAttribute("layoutsubtree","true");if(xe.parentNode!==Ge){Ge.appendChild(xe),d.add(E),Ge.onpaint=(nt)=>{let lt=nt.changedElements;for(let We of d)if(lt.includes(We.image))We.needsUpdate=!0},Ge.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,xe);else{let{RGBA:lt,RGBA:We,UNSIGNED_BYTE:yt}=e;e.texElementImage2D(e.TEXTURE_2D,0,lt,We,yt,xe)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(Le&&Oe){let Ge=jt(Ae[0]);n.texStorage2D(e.TEXTURE_2D,$e,be,Ge.width,Ge.height)}for(let Ge=0,nt=Ae.length;Ge<nt;Ge++)if(fe=Ae[Ge],Le){if(et)n.texSubImage2D(e.TEXTURE_2D,Ge,0,0,Ue,q,fe)}else n.texImage2D(e.TEXTURE_2D,Ge,be,Ue,q,fe);E.generateMipmaps=!1}else if(Le){if(Oe){let Ge=jt(xe);n.texStorage2D(e.TEXTURE_2D,$e,be,Ge.width,Ge.height)}if(et)n.texSubImage2D(e.TEXTURE_2D,0,0,0,Ue,q,xe)}else n.texImage2D(e.TEXTURE_2D,0,be,Ue,q,xe);if(S(E)&&E.mipmapsAutoUpdate===!0)x(we);if(De.__version=Ie.version,E.onUpdate)E.onUpdate(E)}I.__version=E.version}function ie(I,E,re){if(E.image.length!==6)return;let we=U(I,E),_e=E.source;n.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+re);let Ie=i.get(_e);if(_e.version!==Ie.__version||we===!0){n.activeTexture(e.TEXTURE0+re);let De=gt.getPrimaries(gt.workingColorSpace),de=E.colorSpace===As?null:gt.getPrimaries(E.colorSpace),xe=E.colorSpace===As||De===de?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Ue=E.isCompressedTexture||E.image[0].isCompressedTexture,q=E.image[0]&&E.image[0].isDataTexture,be=[];for(let We=0;We<6;We++){if(!Ue&&!q)be[We]=v(E.image[We],!0,s.maxCubemapSize);else be[We]=q?E.image[We].image:E.image[We];be[We]=st(E,be[We])}let fe=be[0],Ae=r.convert(E.format,E.colorSpace),Le=r.convert(E.type),Oe=A(E.internalFormat,Ae,Le,E.normalized,E.colorSpace),et=E.isVideoTexture!==!0,$e=Ie.__version===void 0||we===!0,Ge=_e.dataReady,nt=y(E,fe);Z(e.TEXTURE_CUBE_MAP,E);let lt;if(E.isDepthTexture){if(Oe=b(E.format===Zi,E.type),$e)if(et)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Oe,fe.width,fe.height);else for(let We=0;We<6;We++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Oe,fe.width,fe.height,0,Ae,Le,null)}else if(Ue){if(et&&$e)n.texStorage2D(e.TEXTURE_CUBE_MAP,nt,Oe,fe.width,fe.height);for(let We=0;We<6;We++){lt=be[We].mipmaps;for(let yt=0;yt<lt.length;yt++){let Zt=lt[yt];if(E.format!==Pi)if(Ae!==null)if(et){if(Ge)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,yt,0,0,Zt.width,Zt.height,Ae,Zt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,yt,Oe,Zt.width,Zt.height,0,Zt.data);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(et){if(Ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,yt,0,0,Zt.width,Zt.height,Ae,Le,Zt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,yt,Oe,Zt.width,Zt.height,0,Ae,Le,Zt.data)}}}else{if(lt=E.mipmaps,et&&$e){if(lt.length>0)nt++;let We=jt(be[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,nt,Oe,We.width,We.height)}for(let We=0;We<6;We++)if(q){if(et){if(Ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,be[We].width,be[We].height,Ae,Le,be[We].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Oe,be[We].width,be[We].height,0,Ae,Le,be[We].data);for(let yt=0;yt<lt.length;yt++){let Dn=lt[yt].image[We].image;if(et){if(Ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,yt+1,0,0,Dn.width,Dn.height,Ae,Le,Dn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,yt+1,Oe,Dn.width,Dn.height,0,Ae,Le,Dn.data)}}else{if(et){if(Ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,Ae,Le,be[We])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Oe,Ae,Le,be[We]);for(let yt=0;yt<lt.length;yt++){let Zt=lt[yt];if(et){if(Ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,yt+1,0,0,Ae,Le,Zt.image[We])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,yt+1,Oe,Ae,Le,Zt.image[We])}}}if(S(E)&&E.mipmapsAutoUpdate===!0)x(e.TEXTURE_CUBE_MAP);if(Ie.__version=_e.version,E.onUpdate)E.onUpdate(E)}I.__version=E.version}function te(I,E,re,we,_e,Ie){let De=r.convert(re.format,re.colorSpace),de=r.convert(re.type),xe=A(re.internalFormat,De,de,re.normalized,re.colorSpace),Ue=i.get(E),q=i.get(re);if(q.__renderTarget=E,!Ue.__hasExternalTextures){let be=Math.max(1,E.width>>Ie),fe=Math.max(1,E.height>>Ie);if(_e===e.TEXTURE_3D||_e===e.TEXTURE_2D_ARRAY)n.texImage3D(_e,Ie,xe,be,fe,E.depth,0,De,de,null);else n.texImage2D(_e,Ie,xe,be,fe,0,De,de,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,I),ht(E))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,we,_e,q.__webglTexture,0,Pe(E));else if(_e===e.TEXTURE_2D||_e>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,we,_e,q.__webglTexture,Ie);n.bindFramebuffer(e.FRAMEBUFFER,null)}function ue(I,E,re){if(e.bindRenderbuffer(e.RENDERBUFFER,I),E.depthBuffer){let we=E.depthTexture,_e=we&&we.isDepthTexture?we.type:null,Ie=b(E.stencilBuffer,_e),De=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(ht(E))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Pe(E),Ie,E.width,E.height);else if(re)e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe(E),Ie,E.width,E.height);else e.renderbufferStorage(e.RENDERBUFFER,Ie,E.width,E.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,De,e.RENDERBUFFER,I)}else{let we=E.textures;for(let _e=0;_e<we.length;_e++){let Ie=we[_e],De=r.convert(Ie.format,Ie.colorSpace),de=r.convert(Ie.type),xe=A(Ie.internalFormat,De,de,Ie.normalized,Ie.colorSpace);if(ht(E))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Pe(E),xe,E.width,E.height);else if(re)e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe(E),xe,E.width,E.height);else e.renderbufferStorage(e.RENDERBUFFER,xe,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function me(I,E,re){let we=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _e=i.get(E.depthTexture);_e.__renderTarget=E;let Ie=we?E.depthTexture.image[0]:E.depthTexture.image;if(!_e.__webglTexture||Ie.width!==E.width||Ie.height!==E.height)Ie.width=E.width,Ie.height=E.height,E.depthTexture.needsUpdate=!0;if(we)Se(E.depthTexture,0);else ve(E.depthTexture,0);let De=_e.__webglTexture,de=Pe(E),xe=we?e.TEXTURE_CUBE_MAP_POSITIVE_X+re:e.TEXTURE_2D,Ue=E.depthTexture.format===Zi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(E.depthTexture.format===gr)if(ht(E))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ue,xe,De,0,de);else e.framebufferTexture2D(e.FRAMEBUFFER,Ue,xe,De,0);else if(E.depthTexture.format===Zi)if(ht(E))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ue,xe,De,0,de);else e.framebufferTexture2D(e.FRAMEBUFFER,Ue,xe,De,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Me(I){let E=i.get(I),re=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let we=I.depthTexture;if(E.__depthDisposeCallback)E.__depthDisposeCallback();if(we){let _e=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,we.removeEventListener("dispose",_e)};we.addEventListener("dispose",_e),E.__depthDisposeCallback=_e}E.__boundDepthTexture=we}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(re)for(let we=0;we<6;we++)me(E.__webglFramebuffer[we],I,we);else if(I.texture.mipmaps.length>0)me(E.__webglFramebuffer[0],I,0);else me(E.__webglFramebuffer,I,0);else if(re){E.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[we]),E.__webglDepthbuffer[we]===void 0)E.__webglDepthbuffer[we]=e.createRenderbuffer(),ue(E.__webglDepthbuffer[we],I,!1);else{let _e=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ie=E.__webglDepthbuffer[we];e.bindRenderbuffer(e.RENDERBUFFER,Ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,_e,e.RENDERBUFFER,Ie)}}else{if(I.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer);if(E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),ue(E.__webglDepthbuffer,I,!1);else{let _e=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ie=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,_e,e.RENDERBUFFER,Ie)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(I,E,re){let we=i.get(I);if(E!==void 0)te(we.__webglFramebuffer,I,I.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(re!==void 0)Me(I)}function N(I){let E=I.texture,re=i.get(I),we=i.get(E);I.addEventListener("dispose",O),P(I);let _e=I.textures,Ie=I.isWebGLCubeRenderTarget===!0,De=_e.length>1;if(!De){if(we.__webglTexture===void 0)we.__webglTexture=e.createTexture();we.__version=E.version,a.memory.textures++}if(Ie){re.__webglFramebuffer=[];for(let de=0;de<6;de++)if(E.mipmaps.length>0){re.__webglFramebuffer[de]=[];for(let xe=0;xe<E.mipmaps.length;xe++)re.__webglFramebuffer[de][xe]=e.createFramebuffer()}else re.__webglFramebuffer[de]=e.createFramebuffer()}else{if(E.mipmaps.length>0){re.__webglFramebuffer=[];for(let de=0;de<E.mipmaps.length;de++)re.__webglFramebuffer[de]=e.createFramebuffer()}else re.__webglFramebuffer=e.createFramebuffer();if(De)for(let de=0,xe=_e.length;de<xe;de++){let Ue=i.get(_e[de]);if(Ue.__webglTexture===void 0)Ue.__webglTexture=e.createTexture(),a.memory.textures++}if(I.samples>0&&ht(I)===!1){re.__webglMultisampledFramebuffer=e.createFramebuffer(),re.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let de=0;de<_e.length;de++){let xe=_e[de];re.__webglColorRenderbuffer[de]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,re.__webglColorRenderbuffer[de]);let Ue=r.convert(xe.format,xe.colorSpace),q=r.convert(xe.type),be=A(xe.internalFormat,Ue,q,xe.normalized,xe.colorSpace,I.isXRRenderTarget===!0),fe=Pe(I);e.renderbufferStorageMultisample(e.RENDERBUFFER,fe,be,I.width,I.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,re.__webglColorRenderbuffer[de])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),I.depthBuffer)re.__webglDepthRenderbuffer=e.createRenderbuffer(),ue(re.__webglDepthRenderbuffer,I,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Ie){n.bindTexture(e.TEXTURE_CUBE_MAP,we.__webglTexture),Z(e.TEXTURE_CUBE_MAP,E);for(let de=0;de<6;de++)if(E.mipmaps.length>0)for(let xe=0;xe<E.mipmaps.length;xe++)te(re.__webglFramebuffer[de][xe],I,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+de,xe);else te(re.__webglFramebuffer[de],I,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);if(S(E))x(e.TEXTURE_CUBE_MAP);else if(E.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,E.mipmaps.length-1);n.unbindTexture()}else if(De){for(let de=0,xe=_e.length;de<xe;de++){let Ue=_e[de],q=i.get(Ue),be=e.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)be=I.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(be,q.__webglTexture),Z(be,Ue),te(re.__webglFramebuffer,I,Ue,e.COLOR_ATTACHMENT0+de,be,0),S(Ue))x(be)}n.unbindTexture()}else{let de=e.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)de=I.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(de,we.__webglTexture),Z(de,E),E.mipmaps.length>0)for(let xe=0;xe<E.mipmaps.length;xe++)te(re.__webglFramebuffer[xe],I,E,e.COLOR_ATTACHMENT0,de,xe);else te(re.__webglFramebuffer,I,E,e.COLOR_ATTACHMENT0,de,0);if(S(E))x(de);else if(E.mipmaps.length>0)e.texParameteri(de,e.TEXTURE_MAX_LEVEL,E.mipmaps.length-1);n.unbindTexture()}if(I.depthBuffer)Me(I)}function Be(I){let E=I.textures;for(let re=0,we=E.length;re<we;re++){let _e=E[re];if(S(_e)&&_e.mipmapsAutoUpdate===!0){let Ie=w(I),De=i.get(_e).__webglTexture;n.bindTexture(Ie,De),x(Ie),n.unbindTexture()}}}let He=[];function mt(I){if(I.samples>0){if(ht(I)===!1){let{textures:E,width:re,height:we}=I,_e=e.COLOR_BUFFER_BIT,Ie=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,De=i.get(I),de=E.length>1;if(de)for(let Ue=0;Ue<E.length;Ue++)n.bindFramebuffer(e.FRAMEBUFFER,De.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,De.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ue=0;Ue<E.length;Ue++){if(I.resolveDepthBuffer){if(I.depthBuffer)_e|=e.DEPTH_BUFFER_BIT;if(I.stencilBuffer&&I.resolveStencilBuffer)_e|=e.STENCIL_BUFFER_BIT}if(de){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,De.__webglColorRenderbuffer[Ue]);let q=i.get(E[Ue]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,q,0)}if(e.blitFramebuffer(0,0,re,we,0,0,re,we,_e,e.NEAREST),c===!0){if(He.length=0,He.push(e.COLOR_ATTACHMENT0+Ue),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1)He.push(Ie);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,He)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),de)for(let Ue=0;Ue<E.length;Ue++){n.bindFramebuffer(e.FRAMEBUFFER,De.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.RENDERBUFFER,De.__webglColorRenderbuffer[Ue]);let q=i.get(E[Ue]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,De.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.TEXTURE_2D,q,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let E=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function Pe(I){return Math.min(s.maxSamples,I.samples)}function ht(I){let E=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function tt(I){let E=a.render.frame;if(u.get(I)!==E)u.set(I,E),I.update()}function st(I,E){let{colorSpace:re,format:we,type:_e}=I;if(I.isCompressedTexture===!0||I.isVideoTexture===!0)return E;if(re!==Pn&&re!==As)if(gt.getTransfer(re)===Lt){if(we!==Pi||_e!==Zn)Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else ot("WebGLTextures: Unsupported texture color space:",re);return E}function jt(I){if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement)l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height;else if(typeof VideoFrame<"u"&&I instanceof VideoFrame)l.width=I.displayWidth,l.height=I.displayHeight;else l.width=I.width,l.height=I.height;return l}this.allocateTextureUnit=K,this.resetTextureUnits=X,this.getTextureUnits=Y,this.setTextureUnits=oe,this.setTexture2D=ve,this.setTexture2DArray=Te,this.setTexture3D=Ce,this.setTextureCube=Se,this.rebindTextures=ye,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=te,this.useMultisampledRTT=ht,this.dispose=D}function Jv(e,t){function n(i,s=As){let r,a=gt.getTransfer(s);if(i===Zn)return e.UNSIGNED_BYTE;if(i===El)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Rl)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ff)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===pf)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===uf)return e.BYTE;if(i===df)return e.SHORT;if(i===ga)return e.UNSIGNED_SHORT;if(i===Al)return e.INT;if(i===Ji)return e.UNSIGNED_INT;if(i===Ci)return e.FLOAT;if(i===oi)return e.HALF_FLOAT;if(i===mf)return e.ALPHA;if(i===gf)return e.RGB;if(i===Pi)return e.RGBA;if(i===gr)return e.DEPTH_COMPONENT;if(i===Zi)return e.DEPTH_STENCIL;if(i===bf)return e.RED;if(i===Cl)return e.RED_INTEGER;if(i===Ts)return e.RG;if(i===Pl)return e.RG_INTEGER;if(i===Il)return e.RGBA_INTEGER;if(i===ko||i===Bo||i===zo||i===Go)if(a===Lt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ll||i===Nl||i===Dl||i===Fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ul||i===Ol||i===kl||i===Bl||i===zl||i===Ho||i===Gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ul||i===Ol)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===kl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bl)return r.COMPRESSED_R11_EAC;if(i===zl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ho)return r.COMPRESSED_RG11_EAC;if(i===Gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Hl||i===Wl||i===Vl||i===ql||i===Xl||i===jl||i===Kl||i===Yl||i===Jl||i===Zl||i===$l||i===Ql||i===eh||i===th)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Hl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ql)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$l)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ql)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===th)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nh||i===ih||i===sh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===nh)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rh||i===ah||i===Wo||i===oh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===rh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===ws)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$v=`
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

}`;class Ap{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sc(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:Zv,fragmentShader:$v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new Ii(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ep extends li{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,c=null,l=null,u=null,d=null,h=null,f=null,g=typeof XRWebGLBinding<"u",_=new Ap,p={},m=t.getContextAttributes(),v=null,S=null,x=[],w=[],A=new Ee,b=null,y=null,P=new cn;P.viewport=new Ct;let z=new cn;z.viewport=new Ct;let L=[P,z],O=new zh,F=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ce=x[K];if(ce===void 0)ce=new _a,x[K]=ce;return ce.getTargetRaySpace()},this.getControllerGrip=function(K){let ce=x[K];if(ce===void 0)ce=new _a,x[K]=ce;return ce.getGripSpace()},this.getHand=function(K){let ce=x[K];if(ce===void 0)ce=new _a,x[K]=ce;return ce.getHandSpace()};function D(K){let ce=w.indexOf(K.inputSource);if(ce===-1)return;let ve=x[ce];if(ve!==void 0)ve.update(K.inputSource,K.frame,c||r),ve.dispatchEvent({type:K.type,data:K.inputSource})}function C(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",C),i.removeEventListener("inputsourceschange",R);for(let K=0;K<x.length;K++){let ce=w[K];if(ce===null)continue;w[K]=null,x[K].disconnect(ce)}F=null,M=null,_.reset();for(let K in p)delete p[K];if(e.setRenderTarget(v),h=null,d=null,u=null,i=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(A.width,A.height,!1),y!==null){let K=y.camera;K.fov=y.fov,K.zoom=y.zoom,K.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){if(s=K,n.isPresenting===!0)Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){if(a=K,n.isPresenting===!0)Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){if(u===null&&g)u=new XRWebGLBinding(i,t);return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",C),i.addEventListener("inputsourceschange",R),m.xrCompatible!==!0)await t.makeXRCompatible();if(b=e.getPixelRatio(),e.getSize(A),!(g&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ve={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,ve),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new Un(h.framebufferWidth,h.framebufferHeight,{format:Pi,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ve=null,Te=null,Ce=null;if(m.depth)Ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=m.stencil?Zi:gr,Te=m.stencil?ws:Ji;let Se={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Se),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Un(d.textureWidth,d.textureHeight,{format:Pi,type:Zn,depthTexture:new Qi(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await i.requestReferenceSpace(a),oe.setContext(i),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function R(K){for(let ce=0;ce<K.removed.length;ce++){let ve=K.removed[ce],Te=w.indexOf(ve);if(Te>=0)w[Te]=null,x[Te].disconnect(ve)}for(let ce=0;ce<K.added.length;ce++){let ve=K.added[ce],Te=w.indexOf(ve);if(Te===-1){for(let Se=0;Se<x.length;Se++)if(Se>=w.length){w.push(ve),Te=Se;break}else if(w[Se]===null){w[Se]=ve,Te=Se;break}if(Te===-1)break}let Ce=x[Te];if(Ce)Ce.connect(ve)}}function Q(K,ce){if(ce===null)K.matrixWorld.copy(K.matrix);else K.matrixWorld.multiplyMatrices(ce.matrixWorld,K.matrix);K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let{near:ce,far:ve}=K;if(_.texture!==null){if(_.depthNear>0)ce=_.depthNear;if(_.depthFar>0)ve=_.depthFar}if(O.near=z.near=P.near=ce,O.far=z.far=P.far=ve,F!==O.near||M!==O.far)i.updateRenderState({depthNear:O.near,depthFar:O.far}),F=O.near,M=O.far;O.layers.mask=K.layers.mask|6,P.layers.mask=O.layers.mask&-5,z.layers.mask=O.layers.mask&-3;let Te=K.parent,Ce=O.cameras;Q(O,Te);for(let Se=0;Se<Ce.length;Se++)Q(Ce[Se],Te);if(O.projectionMatrix.copy(P.projectionMatrix),O.projectionMatrixInverse.copy(P.projectionMatrixInverse),y===null&&K.isPerspectiveCamera)y={camera:K,fov:K.fov,zoom:K.zoom};B(K,O,Te)};function B(K,ce,ve){if(ve===null)K.matrix.copy(ce.matrixWorld);else K.matrix.copy(ve.matrixWorld),K.matrix.invert(),K.matrix.multiply(ce.matrixWorld);if(K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ce.projectionMatrix),K.projectionMatrixInverse.copy(ce.projectionMatrixInverse),K.isPerspectiveCamera)K.fov=vs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1}this.getCamera=function(){return O},this.getFoveation=function(){if(d===null&&h===null)return;return o},this.setFoveation=function(K){if(o=K,d!==null)d.fixedFoveation=K;if(h!==null&&h.fixedFoveation!==void 0)h.fixedFoveation=K},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(O)},this.getCameraTexture=function(K){return p[K]};let X=null;function Y(K,ce){if(l=ce.getViewerPose(c||r),f=ce,l!==null){let ve=l.views;if(h!==null)e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S);let Te=!1;if(ve.length!==O.cameras.length)O.cameras.length=0,Te=!0;for(let W=0;W<ve.length;W++){let G=ve[W],Z=null;if(h!==null)Z=h.getViewport(G);else{let V=u.getViewSubImage(d,G);if(Z=V.viewport,W===0)e.setRenderTargetTextures(S,V.colorTexture,V.depthStencilTexture),e.setRenderTarget(S)}let U=L[W];if(U===void 0)U=new cn,U.layers.enable(W),U.viewport=new Ct,L[W]=U;if(U.matrix.fromArray(G.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(G.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(Z.x,Z.y,Z.width,Z.height),W===0)O.matrix.copy(U.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale);if(Te===!0)O.cameras.push(U)}let Ce=i.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let W=u.getDepthInformation(ve[0]);if(W&&W.isValid&&W.texture)_.init(W,i.renderState)}if(Ce&&Ce.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let W=0;W<ve.length;W++){let G=ve[W].camera;if(G){let Z=p[G];if(!Z)Z=new sc,p[G]=Z;let U=u.getCameraImage(G);Z.sourceTexture=U}}}}for(let ve=0;ve<x.length;ve++){let Te=w[ve],Ce=x[ve];if(Te!==null&&Ce!==void 0)Ce.update(Te,ce,c||r)}if(X)X(K,ce);if(ce.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:ce});f=null}let oe=new up;oe.setAnimationLoop(Y),this.setAnimationLoop=function(K){X=K},this.dispose=function(){}}}var Qv=new at,Rp=new ct;Rp.set(-1,0,0,0,1,0,0,0,1);function e1(e,t){function n(p,m){if(p.matrixAutoUpdate===!0)p.updateMatrix();m.value.copy(p.matrix)}function i(p,m){if(m.color.getRGB(p.fogColor.value,Ph(e)),m.isFog)p.fogNear.value=m.near,p.fogFar.value=m.far;else if(m.isFogExp2)p.fogDensity.value=m.density}function s(p,m,v,S,x){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(p,m);else if(m.isMeshLambertMaterial){if(r(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(p,m),d(p,m);else if(m.isMeshPhongMaterial){if(r(p,m),u(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(p,m),h(p,m),m.isMeshPhysicalMaterial)f(p,m,x)}else if(m.isMeshMatcapMaterial)r(p,m),g(p,m);else if(m.isMeshDepthMaterial)r(p,m);else if(m.isMeshDistanceMaterial)r(p,m),_(p,m);else if(m.isMeshNormalMaterial)r(p,m);else if(m.isLineBasicMaterial){if(a(p,m),m.isLineDashedMaterial)o(p,m)}else if(m.isPointsMaterial)c(p,m,v,S);else if(m.isSpriteMaterial)l(p,m);else if(m.isShadowMaterial)p.color.value.copy(m.color),p.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(p,m){if(p.opacity.value=m.opacity,m.color)p.diffuse.value.copy(m.color);if(m.emissive)p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.bumpMap){if(p.bumpMap.value=m.bumpMap,n(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===pn)p.bumpScale.value*=-1}if(m.normalMap){if(p.normalMap.value=m.normalMap,n(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===pn)p.normalScale.value.negate()}if(m.displacementMap)p.displacementMap.value=m.displacementMap,n(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias;if(m.emissiveMap)p.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,p.emissiveMapTransform);if(m.specularMap)p.specularMap.value=m.specularMap,n(m.specularMap,p.specularMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest;let v=t.get(m),{envMap:S,envMapRotation:x}=v;if(S){if(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(Rp);p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio}if(m.lightMap)p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,p.lightMapTransform);if(m.aoMap)p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,p.aoMapTransform)}function a(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map)p.map.value=m.map,n(m.map,p.mapTransform)}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,S){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=S*.5,m.map)p.map.value=m.map,n(m.map,p.uvTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function l(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){if(m.gradientMap)p.gradientMap.value=m.gradientMap}function h(p,m){if(p.metalness.value=m.metalness,m.metalnessMap)p.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=m.roughness,m.roughnessMap)p.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,p.roughnessMapTransform);if(m.envMap)p.envMapIntensity.value=m.envMapIntensity}function f(p,m,v){if(p.ior.value=m.ior,m.diffuseRoughness>0){if(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(m.sheen>0){if(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)p.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,p.sheenColorMapTransform);if(m.sheenRoughnessMap)p.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)p.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,p.clearcoatMapTransform);if(m.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(p.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pn)p.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)p.dispersion.value=m.dispersion;if(m.retroreflectivity>0)p.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)p.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,p.iridescenceMapTransform);if(m.iridescenceThicknessMap)p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(m.transmission>0){if(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap)p.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=m.thickness,m.thicknessMap)p.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)p.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap)p.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,p.specularColorMapTransform);if(m.specularIntensityMap)p.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,p.specularIntensityMapTransform)}function g(p,m){if(m.matcap)p.matcap.value=m.matcap}function _(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function t1(e,t,n,i){let s={},r={};function a(v,S){let x=S.program;i.uniformBlockBinding(v,x,s[v.id])}function o(v,S){let x=s[v.id];if(x===void 0)g(v),x=c(v),s[v.id]=x,v.addEventListener("dispose",p);let w=S.program;i.updateUBOMapping(v,w);let A=t.render.frame;if(r[v.id]!==A)l(v),r[v.id]=A}function c(v){let S=e.createBuffer(),{__size:x,usage:w}=v;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,x,w),e.bindBuffer(e.UNIFORM_BUFFER,null),S}function l(v){let S=s[v.id],{uniforms:x,__cache:w}=v;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let A=0,b=x.length;A<b;A++){let y=x[A];if(Array.isArray(y))for(let P=0,z=y.length;P<z;P++)u(y[P],A,P,w);else u(y,A,0,w)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(v,S,x,w){if(h(v,S,x,w)===!0){let{__offset:A,value:b}=v;if(Array.isArray(b)){let y=0;for(let P=0;P<b.length;P++){let z=b[P],L=_(z,!0);d(z,v.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,v.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,v.__data)}}function d(v,S,x){if(typeof v==="number"||typeof v==="boolean")S[x]=v;else if(v.isMatrix3)S[x]=v.elements[0],S[x+1]=v.elements[1],S[x+2]=v.elements[2],S[x+3]=0,S[x+4]=v.elements[3],S[x+5]=v.elements[4],S[x+6]=v.elements[5],S[x+7]=0,S[x+8]=v.elements[6],S[x+9]=v.elements[7],S[x+10]=v.elements[8],S[x+11]=0;else if(ArrayBuffer.isView(v))S.set(v.subarray(0,S.length-x),x);else v.toArray(S,x)}function h(v,S,x,w){let A=v.value,b=S+"_"+x;if(Array.isArray(A)){if(w[b]===void 0)w[b]=[];let y=w[b],P=!1;for(let z=0;z<A.length;z++)if(f(A[z],y,z)===!0)P=!0;return P}return f(A,w,b)}function f(v,S,x){if(S[x]===void 0){if(typeof v==="number"||typeof v==="boolean")S[x]=v;else if(ArrayBuffer.isView(v))S[x]=v.slice();else S[x]=v.clone();return!0}else{let w=S[x];if(typeof v==="number"||typeof v==="boolean"){if(w!==v)return S[x]=v,!0}else if(ArrayBuffer.isView(v))return!0;else if(w.equals(v)===!1)return w.copy(v),!0}return!1}function g(v){let S=v.uniforms,x=0,w=16;for(let b=0,y=S.length;b<y;b++){let P=Array.isArray(S[b])?S[b]:[S[b]];for(let z=0,L=P.length;z<L;z++){let O=P[z],F=Array.isArray(O.value)?O.value:[O.value],M=Array.isArray(S[b])||Array.isArray(O.value),D=x;for(let R=0,Q=F.length;R<Q;R++){let B=F[R],X=_(B,M),Y=x%w,oe=Y%X.boundary,K=Y+oe;if(x+=oe,K!==0&&w-K<X.storage)x+=w-K;if(R===0)D=x;x+=X.storage}let C=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new C((x-D)/Float32Array.BYTES_PER_ELEMENT),O.__offset=D}}let A=x%w;if(A>0)x+=w-A;return v.__size=x,v.__cache={},this}function _(v,S){let x={boundary:0,storage:0};if(typeof v==="number"||typeof v==="boolean")x.boundary=4,x.storage=4;else if(v.isVector2)x.boundary=8,x.storage=8;else if(v.isVector3||v.isColor)x.boundary=16,x.storage=12;else if(v.isVector4)x.boundary=16,x.storage=16;else if(v.isMatrix3)x.boundary=16,x.storage=48;else if(v.isMatrix4)x.boundary=16,x.storage=64;else if(v.isTexture)Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(v))x.boundary=16,x.storage=v.byteLength;else Qe("WebGLRenderer: Unsupported uniform value type.",v);if(S===!0)x.boundary=16,x.storage=Math.ceil(x.storage/16)*16;return x}function p(v){let S=v.target;S.removeEventListener("dispose",p),e.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let v in s)e.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var n1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function i1(){if(di===null)di=new Sa(n1,16,16,Ts,oi),di.name="DFG_LUT",di.minFilter=mn,di.magFilter=mn,di.wrapS=pr,di.wrapT=pr,di.generateMipmaps=!1,di.needsUpdate=!0;return di}class Yh{constructor(e={}){let{canvas:t=wf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:h=Zn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let g=h,_=new Set([Il,Pl,Cl]),p=new Set([Zn,Ji,ga,ws,El,Rl]),m=new Uint32Array(4),v=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},x=null,w=null,A=[],b=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,z=!1,L=null,O=null,F=null,M=null;this._outputColorSpace=ci;let D=0,C=0,R=null,Q=-1,B=null,X=new Ct,Y=new Ct,oe=null,K=new Ye(0),ce=0,{width:ve,height:Te}=t,Ce=1,Se=null,Ze=null,W=new Ct(0,0,ve,Te),G=new Ct(0,0,ve,Te),Z=!1,U=new Ri,V=new $o,j=!1,he=!1,ie=new at,te=new H,ue=new Ct,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function ye(){return R===null?Ce:1}let N=n;function Be(T,k){return t.getContext(T,k)}let He,mt,Pe,ht,tt,st,jt,I,E,re,we,_e,Ie,De,de,xe,Ue,q,be,fe,Ae,Le,Oe;try{let T={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Pd}`);if(t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",lt,!1),N===null){if(N=Be("webgl2",T),N===null)if(Be("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(T){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",lt,!1),ot("WebGLRenderer: "+T.message),T}function et(){if(He=new p_(N),He.init(),Ae=new Jv(N,He),mt=new i_(N,He,e,Ae),Pe=new Kv(N,He),mt.reversedDepthBuffer&&d)Pe.buffers.depth.setReversed(!0);O=N.createFramebuffer(),F=N.createFramebuffer(),M=N.createFramebuffer(),ht=new b_(N),tt=new Dv,st=new Yv(N,He,Pe,tt,mt,Ae,ht),jt=new f_(P),I=new _0(N),Le=new t_(N,I),E=new m_(N,I,ht,Le),re=new __(N,E,I,Le,ht),q=new x_(N,mt,st),de=new s_(tt),we=new Nv(P,jt,He,mt,Le,de),_e=new e1(P,tt),Ie=new Uv,De=new Hv(He),Ue=new e_(P,jt,Pe,re,f,o),xe=new jv(P,re,mt),Oe=new t1(N,ht,mt,Pe),be=new n_(N,He,ht),fe=new g_(N,He,ht),ht.programs=we.programs,P.capabilities=mt,P.extensions=He,P.properties=tt,P.renderLists=Ie,P.shadowMap=xe,P.state=Pe,P.info=ht}if(g!==Zn)y=new y_(g,t.width,t.height,a,i,s);let $e=new Ep(P,N);this.xr=$e,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=He.get("WEBGL_lose_context");if(T)T.loseContext()},this.forceContextRestore=function(){let T=He.get("WEBGL_lose_context");if(T)T.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(T){if(T===void 0)return;Ce=T,this.setSize(ve,Te,!1)},this.getSize=function(T){return T.set(ve,Te)},this.setSize=function(T,k,le=!0){if($e.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}if(ve=T,Te=k,t.width=Math.floor(T*Ce),t.height=Math.floor(k*Ce),le===!0)t.style.width=T+"px",t.style.height=k+"px";if(y!==null)y.setSize(t.width,t.height);this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(ve*Ce,Te*Ce).floor()},this.setDrawingBufferSize=function(T,k,le){ve=T,Te=k,Ce=le,t.width=Math.floor(T*le),t.height=Math.floor(k*le),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(g===Zn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(X)},this.getViewport=function(T){return T.copy(W)},this.setViewport=function(T,k,le,ne){if(T.isVector4)W.set(T.x,T.y,T.z,T.w);else W.set(T,k,le,ne);Pe.viewport(X.copy(W).multiplyScalar(ye()).round())},this.getScissor=function(T){return T.copy(G)},this.setScissor=function(T,k,le,ne){if(T.isVector4)G.set(T.x,T.y,T.z,T.w);else G.set(T,k,le,ne);Pe.scissor(Y.copy(G).multiplyScalar(ye()).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(T){Pe.setScissorTest(Z=T)},this.setOpaqueSort=function(T){Se=T},this.setTransparentSort=function(T){Ze=T},this.getClearColor=function(T){return T.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,le=!0){let ne=0;if(T){let se=!1;if(R!==null){let Ne=R.texture.format;se=_.has(Ne)}if(se){let Ne=R.texture.type,Xe=p.has(Ne),Fe=Ue.getClearColor(),ze=Ue.getClearAlpha(),{r:Ke,g:rt,b:ut}=Fe;if(Xe)m[0]=Ke,m[1]=rt,m[2]=ut,m[3]=ze,N.clearBufferuiv(N.COLOR,0,m);else v[0]=Ke,v[1]=rt,v[2]=ut,v[3]=ze,N.clearBufferiv(N.COLOR,0,v)}else ne|=N.COLOR_BUFFER_BIT}if(k)ne|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(le)ne|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(ne!==0)N.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",lt,!1),Ue.dispose(),Ie.dispose(),De.dispose(),st.dispose(),tt.dispose(),jt.dispose(),re.dispose(),E.dispose(),Le.dispose(),Oe.dispose(),we.dispose(),$e.dispose(),$e.removeEventListener("sessionstart",Gr),$e.removeEventListener("sessionend",Hr),ni.stop()};function Ge(T){T.preventDefault(),oa("WebGLRenderer: Context Lost."),z=!0}function nt(){oa("WebGLRenderer: Context Restored."),z=!1;let T=ht.autoReset,k=xe.enabled,le=xe.autoUpdate,ne=xe.needsUpdate,se=xe.type;et(),ht.autoReset=T,xe.enabled=k,xe.autoUpdate=le,xe.needsUpdate=ne,xe.type=se}function lt(T){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function We(T){let k=T.target;k.removeEventListener("dispose",We),yt(k)}function yt(T){Zt(T),tt.remove(T)}function Zt(T){let k=tt.get(T).programs;if(k!==void 0){if(k.forEach(function(le){we.releaseProgram(le)}),T.isShaderMaterial)we.releaseShaderCache(T)}}this.renderBufferDirect=function(T,k,le,ne,se,Ne){if(k===null)k=me;let Xe=se.isMesh&&se.matrixWorld.determinantAffine()<0,Fe=Re(T,k,le,ne,se);Pe.setMaterial(ne,Xe);let ze=le.index,Ke=1;if(ne.wireframe===!0){if(ze=E.getWireframeAttribute(le),ze===void 0)return;Ke=2}let rt=le.drawRange,ut=le.attributes.position,je=rt.start*Ke,xt=(rt.start+rt.count)*Ke;if(Ne!==null)je=Math.max(je,Ne.start*Ke),xt=Math.min(xt,(Ne.start+Ne.count)*Ke);if(ze!==null)je=Math.max(je,0),xt=Math.min(xt,ze.count);else if(ut!==void 0&&ut!==null)je=Math.max(je,0),xt=Math.min(xt,ut.count);let $t=xt-je;if($t<0||$t===1/0)return;Le.setup(se,ne,Fe,le,ze);let Nt,It=be;if(ze!==null)Nt=I.get(ze),It=fe,It.setIndex(Nt);if(se.isMesh)if(ne.wireframe===!0)Pe.setLineWidth(ne.wireframeLinewidth*ye()),It.setMode(N.LINES);else It.setMode(N.TRIANGLES);else if(se.isLine){let hn=ne.linewidth;if(hn===void 0)hn=1;if(Pe.setLineWidth(hn*ye()),se.isLineSegments)It.setMode(N.LINES);else if(se.isLineLoop)It.setMode(N.LINE_LOOP);else It.setMode(N.LINE_STRIP)}else if(se.isPoints)It.setMode(N.POINTS);else if(se.isSprite)It.setMode(N.TRIANGLES);if(se.isBatchedMesh)if(!He.get("WEBGL_multi_draw")){let{_multiDrawStarts:hn,_multiDrawCounts:Je,_multiDrawCount:yn}=se,Tt=ze?I.get(ze).bytesPerElement:1,ds=tt.get(ne).currentProgram.getUniforms();for(let un=0;un<yn;un++)ds.setValue(N,"_gl_DrawID",un),It.render(hn[un]/Tt,Je[un])}else It.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else if(se.isInstancedMesh)It.renderInstances(je,$t,se.count);else if(le.isInstancedBufferGeometry){let hn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Je=Math.min(le.instanceCount,hn);It.renderInstances(je,$t,Je)}else It.render(je,$t)};function Dn(T,k,le,ne){if(L!==null&&T.isNodeMaterial)L.setObject(ne,T);if(j===!0)de.setState(T,le,!1);if(T.transparent===!0&&T.side===Vt&&T.forceSinglePass===!1)T.side=pn,T.needsUpdate=!0,ee(T,k,ne),T.side=Yi,T.needsUpdate=!0,ee(T,k,ne),T.side=Vt;else ee(T,k,ne)}this.compile=function(T,k,le=null){if(le===null)le=T;if(L!==null)L.renderStart(T,k,le);if(w=De.get(le),w.init(k),b.push(w),le.traverseVisible(function(se){if(se.isLight&&se.layers.test(k.layers)){if(w.pushLight(se),se.castShadow)w.pushShadow(se)}}),T!==le)T.traverseVisible(function(se){if(se.isLight&&se.layers.test(k.layers)){if(w.pushLight(se),se.castShadow)w.pushShadow(se)}});if(w.setupLights(),L!==null)L.updateLights(w.state.lightsArray);if(he=this.localClippingEnabled,j=de.init(this.clippingPlanes,he),j===!0)de.setGlobalState(this.clippingPlanes,k);if(L!==null)xe.render(w.state.shadowsArray,le,k);let ne=new Set;if(T.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ne=se.material;if(Ne)if(Array.isArray(Ne))for(let Xe=0;Xe<Ne.length;Xe++){let Fe=Ne[Xe];Dn(Fe,le,k,se),ne.add(Fe)}else Dn(Ne,le,k,se),ne.add(Ne)}),w=b.pop(),L!==null)L.renderEnd();return ne},this.compileAsync=function(T,k,le=null){let ne=this.compile(T,k,le);return new Promise((se)=>{function Ne(){if(ne.forEach(function(Xe){let ze=tt.get(Xe).currentProgram;if(ze===void 0||ze.isReady())ne.delete(Xe)}),ne.size===0){se(T);return}setTimeout(Ne,10)}if(He.get("KHR_parallel_shader_compile")!==null)Ne();else setTimeout(Ne,10)})};let zi=null;function Ya(T){if(zi)zi(T)}function Gr(){ni.stop()}function Hr(){ni.start()}let ni=new up;if(ni.setAnimationLoop(Ya),typeof self<"u")ni.setContext(self);this.setAnimationLoop=function(T){zi=T,$e.setAnimationLoop(T),T===null?ni.stop():ni.start()},$e.addEventListener("sessionstart",Gr),$e.addEventListener("sessionend",Hr),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(L!==null)L.renderStart(T,k);let le=$e.enabled===!0&&$e.isPresenting===!0,ne=y!==null&&(R===null||le)&&y.begin(P,R);if(T.matrixWorldAutoUpdate===!0)T.updateMatrixWorld();if(k.parent===null&&k.matrixWorldAutoUpdate===!0)k.updateMatrixWorld();if($e.enabled===!0&&$e.isPresenting===!0&&(y===null||y.isCompositing()===!1)){if($e.cameraAutoUpdate===!0)$e.updateCamera(k);k=$e.getCamera()}if(T.isScene===!0)T.onBeforeRender(P,T,k,R);if(w=De.get(T,b.length),w.init(k),w.state.textureUnits=st.getTextureUnits(),b.push(w),ie.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera)V.setFromArrayCamera(k);else U.setFromProjectionMatrix(ie,gh,k.reversedDepth);if(he=this.localClippingEnabled,j=de.init(this.clippingPlanes,he),x=Ie.get(T,A.length),x.init(),A.push(x),this.info.render.frame++,$e.enabled===!0&&$e.isPresenting===!0){let Xe=P.xr.getDepthSensingMesh();if(Xe!==null)Wn(Xe,k,-1/0,P.sortObjects)}if(Wn(T,k,0,P.sortObjects),x.finish(),L!==null)L.updateLights(w.state.lightsArray);if(P.sortObjects===!0)x.sort(Se,Ze);if(Me=$e.enabled===!1||$e.isPresenting===!1||$e.hasDepthSensing()===!1,Me)Ue.addToRenderList(x,T);if(this.info.autoReset===!0)this.info.reset();if(j===!0)de.beginShadows();let se=w.state.shadowsArray;if(xe.render(se,T,k),j===!0)de.endShadows();if((ne&&y.hasRenderPass())===!1){let Xe=x.opaque,Fe=x.transmissive;if(w.setupLights(),k.isArrayCamera){let ze=k.cameras;if(Fe.length>0)for(let Ke=0,rt=ze.length;Ke<rt;Ke++){let ut=ze[Ke];Ja(Xe,Fe,T,ut)}if(Me)Ue.render(T);for(let Ke=0,rt=ze.length;Ke<rt;Ke++){let ut=ze[Ke];us(x,T,ut,ut.viewport)}}else{if(Fe.length>0)Ja(Xe,Fe,T,k);if(Me)Ue.render(T);us(x,T,k)}}if(R!==null&&C===0)st.updateMultisampleRenderTarget(R),st.updateRenderTargetMipmap(R);if(ne)y.end(P);if(T.isScene===!0)T.onAfterRender(P,T,k);if(Le.resetDefaultState(),Q=-1,B=null,b.pop(),b.length>0){if(w=b[b.length-1],st.setTextureUnits(w.state.textureUnits),j===!0)de.setGlobalState(P.clippingPlanes,w.state.camera)}else w=null;if(A.pop(),A.length>0)x=A[A.length-1];else x=null;if(L!==null)L.renderEnd()};function Wn(T,k,le,ne){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)le=T.renderOrder;else if(T.isLOD){if(T.autoUpdate===!0)T.update(k)}else if(T.isLight){if(w.pushLight(T),T.castShadow)w.pushShadow(T)}else if(T.isSprite){let Xe=k.isArrayCamera?V:U;if(!T.frustumCulled||T.intersectsFrustum(Xe)){if(ne)ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ie);let Fe=re.update(T),ze=T.material;if(ze.visible)x.push(T,Fe,ze,le,ue.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Xe=k.isArrayCamera?V:U;if(!T.frustumCulled||T.intersectsFrustum(Xe)){let Fe=re.update(T),ze=T.material;if(ne){if(T.boundingSphere!==void 0){if(T.boundingSphere===null)T.computeBoundingSphere();ue.copy(T.boundingSphere.center)}else{if(Fe.boundingSphere===null)Fe.computeBoundingSphere();ue.copy(Fe.boundingSphere.center)}ue.applyMatrix4(T.matrixWorld).applyMatrix4(ie)}if(Array.isArray(ze)){let Ke=Fe.groups;for(let rt=0,ut=Ke.length;rt<ut;rt++){let je=Ke[rt],xt=ze[je.materialIndex];if(xt&&xt.visible)x.push(T,Fe,xt,le,ue.z,je,k)}}else if(ze.visible)x.push(T,Fe,ze,le,ue.z,null,k)}}}let Ne=T.children;for(let Xe=0,Fe=Ne.length;Xe<Fe;Xe++)Wn(Ne[Xe],k,le,ne)}function us(T,k,le,ne){let{opaque:se,transmissive:Ne,transparent:Xe}=T;if(w.setupLightsView(le),j===!0)de.setGlobalState(P.clippingPlanes,le);if(ne)Pe.viewport(X.copy(ne));if(se.length>0)_i(se,k,le);if(Ne.length>0)_i(Ne,k,le);if(Xe.length>0)_i(Xe,k,le);Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Ja(T,k,le,ne){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ne.id]===void 0){let je=He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ne.id]=new Un(1,1,{generateMipmaps:!0,type:je?oi:Zn,minFilter:Jn,samples:Math.max(4,mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let Ne=w.state.transmissionRenderTarget[ne.id],Xe=ne.viewport||X;Ne.setSize(Xe.z*P.transmissionResolutionScale,Xe.w*P.transmissionResolutionScale);let Fe=P.getRenderTarget(),ze=P.getActiveCubeFace(),Ke=P.getActiveMipmapLevel();if(P.setRenderTarget(Ne),P.getClearColor(K),ce=P.getClearAlpha(),ce<1)P.setClearColor(16777215,.5);if(P.clear(),Me)Ue.render(le);let rt=P.toneMapping;P.toneMapping=ai;let ut=ne.viewport;if(ne.viewport!==void 0)ne.viewport=void 0;if(w.setupLightsView(ne),j===!0)de.setGlobalState(P.clippingPlanes,ne);if(_i(T,le,ne),st.updateMultisampleRenderTarget(Ne),st.updateRenderTargetMipmap(Ne),He.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let xt=0,$t=k.length;xt<$t;xt++){let Nt=k[xt],{object:It,geometry:hn,material:Je,group:yn}=Nt;if(Je.side===Vt&&It.layers.test(ne.layers)){let Tt=Je.side;Je.side=pn,Je.needsUpdate=!0,zs(It,le,ne,hn,Je,yn),Je.side=Tt,Je.needsUpdate=!0,je=!0}}if(je===!0)st.updateMultisampleRenderTarget(Ne),st.updateRenderTargetMipmap(Ne)}if(P.setRenderTarget(Fe,ze,Ke),P.setClearColor(K,ce),ut!==void 0)ne.viewport=ut;P.toneMapping=rt}function _i(T,k,le){let ne=k.isScene===!0?k.overrideMaterial:null;for(let se=0,Ne=T.length;se<Ne;se++){let Xe=T[se],{object:Fe,geometry:ze,group:Ke}=Xe,rt=Xe.material;if(rt.allowOverride===!0&&ne!==null)rt=ne;if(Fe.layers.test(le.layers))zs(Fe,k,le,ze,rt,Ke)}}function zs(T,k,le,ne,se,Ne){if(L!==null&&se.isNodeMaterial)L.setObject(T,se);if(T.onBeforeRender(P,k,le,ne,se,Ne),T.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),se.onBeforeRender(P,k,le,ne,T,Ne),se.transparent===!0&&se.side===Vt&&se.forceSinglePass===!1)se.side=pn,se.needsUpdate=!0,P.renderBufferDirect(le,k,ne,se,T,Ne),se.side=Yi,se.needsUpdate=!0,P.renderBufferDirect(le,k,ne,se,T,Ne),se.side=Vt;else P.renderBufferDirect(le,k,ne,se,T,Ne);T.onAfterRender(P,k,le,ne,se,Ne)}function Za(T){let k=0;for(let le of T)if(le.texture!==null)k++;return k}function ee(T,k,le){if(k.isScene!==!0)k=me;let ne=tt.get(T),se=w.state.lights,Ne=w.state.shadowsArray,Xe=se.state.version,Fe=we.getParameters(T,se.state,Ne,k,le,w.state.lightProbeGridArray),ze=we.getProgramCacheKey(Fe),Ke=ne.programs;ne.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,ne.fog=k.fog;let rt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;if(ne.envMap=jt.get(T.envMap||ne.environment,rt),ne.envMapRotation=ne.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Ke===void 0)T.addEventListener("dispose",We),Ke=new Map,ne.programs=Ke,ne.programVariants=new Map;let ut=Ke.get(ze);if(ut!==void 0){if(ne.currentProgram===ut&&ne.lightsStateVersion===Xe)return ge(T,Fe),ut}else{if(Fe.uniforms=we.getUniforms(T),L!==null&&T.isNodeMaterial)L.build(T,le,Fe);T.onBeforeCompile(Fe,P),ut=we.acquireProgram(Fe,ze),Ke.set(ze,ut),ne.uniforms=Fe.uniforms}let je=ne.uniforms;if(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)je.clippingPlanes=de.uniform;if(ge(T,Fe),ne.needsLights=it(T),ne.lightsStateVersion=Xe,ne.needsLights)je.ambientLightColor.value=se.state.ambient,je.lightProbe.value=se.state.probe,je.sunLights.value=se.state.sun,je.sunLightShadows.value=se.state.sunShadow,je.directionalLights.value=se.state.directional,je.directionalLightShadows.value=se.state.directionalShadow,je.spotLights.value=se.state.spot,je.spotLightShadows.value=se.state.spotShadow,je.rectAreaLights.value=se.state.rectArea,je.ltc_1.value=se.state.rectAreaLTC1,je.ltc_2.value=se.state.rectAreaLTC2,je.pointLights.value=se.state.point,je.pointLightShadows.value=se.state.pointShadow,je.hemisphereLights.value=se.state.hemi,je.sunShadowMatrix.value=se.state.sunShadowMatrix,je.sunShadowCascade.value=se.state.sunShadowCascade,je.directionalShadowMatrix.value=se.state.directionalShadowMatrix,je.spotLightMatrix.value=se.state.spotLightMatrix,je.spotLightMap.value=se.state.spotLightMap,je.pointShadowMatrix.value=se.state.pointShadowMatrix;return ne.numLightProbeGrids=Za(w.state.lightProbeGridArray),ne.currentProgram=ut,ne.uniformsList=null,ut}function J(T,k,le,ne,se){let Ne=tt.get(T),Xe=Ne.currentProgram.id+","+ne+","+se,Fe=Ne.programVariants.get(Xe);if(Fe===void 0)Fe=ee(T,k,le),Ne.programVariants.set(Xe,Fe);else Ne.currentProgram=Fe,Ne.uniformsList=null,Ne.outputColorSpace=ne,Ne.toneMapping=se;return Fe}function ae(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Ua.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function ge(T,k){let le=tt.get(T);le.outputColorSpace=k.outputColorSpace,le.batching=k.batching,le.batchingColor=k.batchingColor,le.instancing=k.instancing,le.instancingColor=k.instancingColor,le.instancingMorph=k.instancingMorph,le.skinning=k.skinning,le.morphTargets=k.morphTargets,le.morphNormals=k.morphNormals,le.morphColors=k.morphColors,le.morphTargetsCount=k.morphTargetsCount,le.numClippingPlanes=k.numClippingPlanes,le.numIntersection=k.numClipIntersection,le.vertexAlphas=k.vertexAlphas,le.vertexTangents=k.vertexTangents,le.toneMapping=k.toneMapping}function Re(T,k,le,ne,se){if(k.isScene!==!0)k=me;st.resetTextureUnits();let Ne=k.fog,Xe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?k.environment:null,Fe=R===null?P.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:gt.workingColorSpace,ze=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Ke=jt.get(ne.envMap||Xe,ze),rt=ne.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,ut=!!le.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),je=!!le.morphAttributes.position,xt=!!le.morphAttributes.normal,$t=!!le.morphAttributes.color,Nt=ai;if(ne.toneMapped){if(R===null||R.isXRRenderTarget===!0)Nt=P.toneMapping}let It=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,hn=It!==void 0?It.length:0,Je=tt.get(ne),yn=w.state.lights;if(j===!0){if(he===!0||T!==B){let zt=T===B&&ne.id===Q;de.setState(ne,T,zt)}}let Tt=!1,ds=!1;if(ne.version===Je.__version){if(Je.needsLights&&Je.lightsStateVersion!==yn.state.version)Tt=!0;else if(se.isBatchedMesh&&Je.batching===!1)Tt=!0;else if(!se.isBatchedMesh&&Je.batching===!0)Tt=!0;else if(se.isBatchedMesh&&Je.batchingColor===!0&&se._colorsTexture===null)Tt=!0;else if(se.isBatchedMesh&&Je.batchingColor===!1&&se._colorsTexture!==null)Tt=!0;else if(se.isInstancedMesh&&Je.instancing===!1)Tt=!0;else if(!se.isInstancedMesh&&Je.instancing===!0)Tt=!0;else if(se.isSkinnedMesh&&Je.skinning===!1)Tt=!0;else if(!se.isSkinnedMesh&&Je.skinning===!0)Tt=!0;else if(se.isInstancedMesh&&Je.instancingColor===!0&&se.instanceColor===null)Tt=!0;else if(se.isInstancedMesh&&Je.instancingColor===!1&&se.instanceColor!==null)Tt=!0;else if(se.isInstancedMesh&&Je.instancingMorph===!0&&se.morphTexture===null)Tt=!0;else if(se.isInstancedMesh&&Je.instancingMorph===!1&&se.morphTexture!==null)Tt=!0;else if(Je.envMap!==Ke)Tt=!0;else if(ne.fog===!0&&Je.fog!==Ne)Tt=!0;else if(Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==de.numPlanes||Je.numIntersection!==de.numIntersection))Tt=!0;else if(Je.vertexAlphas!==rt)Tt=!0;else if(Je.vertexTangents!==ut)Tt=!0;else if(Je.morphTargets!==je)Tt=!0;else if(Je.morphNormals!==xt)Tt=!0;else if(Je.morphColors!==$t)Tt=!0;else if(Je.morphTargetsCount!==hn)Tt=!0;else if(Je.numLightProbeGrids!==Za(w.state.lightProbeGridArray))Tt=!0;else if(Je.outputColorSpace!==Fe||Je.toneMapping!==Nt)ds=!0}else Tt=!0,Je.__version=ne.version;let un=Je.currentProgram;if(Tt===!0||ds===!0){if(un=ds===!0?J(ne,k,se,Fe,Nt):ee(ne,k,se),L&&ne.isNodeMaterial)L.onUpdateProgram(ne,un,Je)}let $a=!1,Gi=!1,fs=!1,St=un.getUniforms(),ln=Je.uniforms;if(Pe.useProgram(un.program))$a=!0,Gi=!0,fs=!0;if(ne.id!==Q)Q=ne.id,Gi=!0;if($a||B!==T){if(Pe.buffers.depth.getReversed()&&T.reversedDepth!==!0)T._reversedDepth=!0,T.updateProjectionMatrix();St.setValue(N,"projectionMatrix",T.projectionMatrix),St.setValue(N,"viewMatrix",T.matrixWorldInverse);let an=St.map.cameraPosition;if(an!==void 0)an.setValue(N,te.setFromMatrixPosition(T.matrixWorld));if(mt.logarithmicDepthBuffer)St.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2));if(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)St.setValue(N,"isOrthographic",T.isOrthographicCamera===!0);if(B!==T)B=T,Gi=!0,fs=!0}if(Je.needsLights){if(yn.state.sunShadowMap.length>0)St.setValue(N,"sunShadowMap",yn.state.sunShadowMap,st);if(yn.state.directionalShadowMap.length>0)St.setValue(N,"directionalShadowMap",yn.state.directionalShadowMap,st);if(yn.state.spotShadowMap.length>0)St.setValue(N,"spotShadowMap",yn.state.spotShadowMap,st);if(yn.state.pointShadowMap.length>0)St.setValue(N,"pointShadowMap",yn.state.pointShadowMap,st)}if(se.isSkinnedMesh){St.setOptional(N,se,"bindMatrix"),St.setOptional(N,se,"bindMatrixInverse");let zt=se.skeleton;if(zt){if(zt.boneTexture===null)zt.computeBoneTexture();St.setValue(N,"boneTexture",zt.boneTexture,st)}}if(se.isBatchedMesh){if(St.setOptional(N,se,"batchingTexture"),St.setValue(N,"batchingTexture",se._matricesTexture,st),St.setOptional(N,se,"batchingIdTexture"),St.setValue(N,"batchingIdTexture",se._indirectTexture,st),St.setOptional(N,se,"batchingColorTexture"),se._colorsTexture!==null)St.setValue(N,"batchingColorTexture",se._colorsTexture,st)}let Vn=le.morphAttributes;if(Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)q.update(se,le,un);if(Gi||Je.receiveShadow!==se.receiveShadow)Je.receiveShadow=se.receiveShadow,St.setValue(N,"receiveShadow",se.receiveShadow);if((ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&k.environment!==null)ln.envMapIntensity.value=k.environmentIntensity;if(ln.dfgLUT!==void 0)ln.dfgLUT.value=i1();if(Gi){if(St.setValue(N,"toneMappingExposure",P.toneMappingExposure),Je.needsLights)ke(ln,fs);if(Ne&&ne.fog===!0)_e.refreshFogUniforms(ln,Ne);if(_e.refreshMaterialUniforms(ln,ne,Ce,Te,w.state.transmissionRenderTarget[T.id]),Je.needsLights&&Je.numLightProbeGrids>0){let zt=S,an=0;for(let vi of w.state.lightProbeGridArray){if(vi.texture===null)continue;zt.textures[an]=vi.texture,zt.min[an]=vi.boundingBox.min,zt.max[an]=vi.boundingBox.max,zt.resolution[an]=vi.resolution,an++}for(let vi in zt)zt[vi].length=an;ln.probesSH.value=zt.textures,ln.probesMin.value=zt.min,ln.probesMax.value=zt.max,ln.probesResolution.value=zt.resolution}Ua.upload(N,ae(Je),ln,st)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0)Ua.upload(N,ae(Je),ln,st),ne.uniformsNeedUpdate=!1;if(ne.isSpriteMaterial)St.setValue(N,"center",se.center);if(St.setValue(N,"modelViewMatrix",se.modelViewMatrix),St.setValue(N,"normalMatrix",se.normalMatrix),St.setValue(N,"modelMatrix",se.matrixWorld),ne.uniformsGroups!==void 0){let zt=ne.uniformsGroups;for(let an=0,vi=zt.length;an<vi;an++){let Nu=zt[an];Oe.update(Nu,un),Oe.bind(Nu,un)}}return un}function ke(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function it(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,k,le){let ne=tt.get(T);if(ne.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1)ne.__useRenderToTexture=!1;tt.get(T.texture).__webglTexture=k,tt.get(T.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:le,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let le=tt.get(T);le.__webglFramebuffer=k,le.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,le=0){R=T,D=k,C=le;let ne=null,se=!1,Ne=!1;if(T){let Fe=tt.get(T);if(Fe.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(N.FRAMEBUFFER,Fe.__webglFramebuffer),X.copy(T.viewport),Y.copy(T.scissor),oe=T.scissorTest,Pe.viewport(X),Pe.scissor(Y),Pe.setScissorTest(oe),Q=-1;return}else if(Fe.__webglFramebuffer===void 0)st.setupRenderTarget(T);else if(Fe.__hasExternalTextures)st.rebindTextures(T,tt.get(T.texture).__webglTexture,tt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let rt=T.depthTexture;if(Fe.__boundDepthTexture!==rt){if(rt!==null&&tt.has(rt)&&(T.width!==rt.image.width||T.height!==rt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(T)}}let ze=T.texture;if(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)Ne=!0;let Ke=tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget){if(Array.isArray(Ke[k]))ne=Ke[k][le];else ne=Ke[k];se=!0}else if(T.samples>0&&st.useMultisampledRTT(T)===!1)ne=tt.get(T).__webglMultisampledFramebuffer;else if(Array.isArray(Ke))ne=Ke[le];else ne=Ke;X.copy(T.viewport),Y.copy(T.scissor),oe=T.scissorTest}else X.copy(W).multiplyScalar(Ce).floor(),Y.copy(G).multiplyScalar(Ce).floor(),oe=Z;if(le!==0)ne=O;if(Pe.bindFramebuffer(N.FRAMEBUFFER,ne))Pe.drawBuffers(T,ne);if(Pe.viewport(X),Pe.scissor(Y),Pe.setScissorTest(oe),se){let Fe=tt.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,Fe.__webglTexture,le)}else if(Ne){let Fe=k;for(let ze=0;ze<T.textures.length;ze++){let Ke=tt.get(T.textures[ze]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ze,Ke.__webglTexture,le,Fe)}}else if(T!==null&&le!==0){let Fe=tt.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Fe.__webglTexture,le)}Q=-1};function _t(T){let k=tt.get(T);if(k.__readFormat!==T.format||k.__readType!==T.type)k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=mt.textureFormatReadable(T.format),k.__typeReadable=mt.textureTypeReadable(T.type);return k}if(this.readRenderTargetPixels=function(T,k,le,ne,se,Ne,Xe,Fe=0){if(!(T&&T.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Xe!==void 0){if(ze=ze[Xe],Array.isArray(ze))ze=ze[0]}if(ze){Pe.bindFramebuffer(N.FRAMEBUFFER,ze);try{let Ke=T.textures[Fe],{format:rt,type:ut}=Ke;if(T.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+Fe);let je=_t(Ke);if(je.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(k>=0&&k<=T.width-ne&&(le>=0&&le<=T.height-se))N.readPixels(k,le,ne,se,Ae.convert(rt),Ae.convert(ut),Ne)}finally{let Ke=R!==null?tt.get(R).__webglFramebuffer:null;Pe.bindFramebuffer(N.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(T,k,le,ne,se,Ne,Xe,Fe=0){if(!(T&&T.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Xe!==void 0){if(ze=ze[Xe],Array.isArray(ze))ze=ze[0]}if(ze)if(k>=0&&k<=T.width-ne&&(le>=0&&le<=T.height-se)){Pe.bindFramebuffer(N.FRAMEBUFFER,ze);let Ke=T.textures[Fe],{format:rt,type:ut}=Ke;if(T.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+Fe);let je=_t(Ke);if(je.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,xt),N.bufferData(N.PIXEL_PACK_BUFFER,Ne.byteLength,N.STREAM_READ),N.readPixels(k,le,ne,se,Ae.convert(rt),Ae.convert(ut),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let $t=R!==null?tt.get(R).__webglFramebuffer:null;Pe.bindFramebuffer(N.FRAMEBUFFER,$t);let Nt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Af(N,Nt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,xt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ne),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(xt),N.deleteSync(Nt),Ne}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,le=0){let ne=Math.pow(2,-le),se=Math.floor(T.image.width*ne),Ne=Math.floor(T.image.height*ne),Xe=k!==null?k.x:0,Fe=k!==null?k.y:0;st.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,le,0,0,Xe,Fe,se,Ne),Pe.unbindTexture()},this.copyTextureToTexture=function(T,k,le=null,ne=null,se=0,Ne=0){let Xe,Fe,ze,Ke,rt,ut,je,xt,$t,Nt=T.isCompressedTexture?T.mipmaps[Ne]:T.image;if(le!==null)Xe=le.max.x-le.min.x,Fe=le.max.y-le.min.y,ze=le.isBox3?le.max.z-le.min.z:1,Ke=le.min.x,rt=le.min.y,ut=le.isBox3?le.min.z:0;else{let St=Math.pow(2,-se);if(Xe=Math.floor(Nt.width*St),Fe=Math.floor(Nt.height*St),T.isDataArrayTexture)ze=Nt.depth;else if(T.isData3DTexture)ze=Math.floor(Nt.depth*St);else ze=1;Ke=0,rt=0,ut=0}if(ne!==null)je=ne.x,xt=ne.y,$t=ne.z;else je=0,xt=0,$t=0;let It=Ae.convert(k.format),hn=Ae.convert(k.type),Je;if(k.isData3DTexture)st.setTexture3D(k,0),Je=N.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)st.setTexture2DArray(k,0),Je=N.TEXTURE_2D_ARRAY;else st.setTexture2D(k,0),Je=N.TEXTURE_2D;Pe.activeTexture(N.TEXTURE0),Pe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),Pe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Pe.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);let yn=Pe.getParameter(N.UNPACK_ROW_LENGTH),Tt=Pe.getParameter(N.UNPACK_IMAGE_HEIGHT),ds=Pe.getParameter(N.UNPACK_SKIP_PIXELS),un=Pe.getParameter(N.UNPACK_SKIP_ROWS),$a=Pe.getParameter(N.UNPACK_SKIP_IMAGES);Pe.pixelStorei(N.UNPACK_ROW_LENGTH,Nt.width),Pe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Nt.height),Pe.pixelStorei(N.UNPACK_SKIP_PIXELS,Ke),Pe.pixelStorei(N.UNPACK_SKIP_ROWS,rt),Pe.pixelStorei(N.UNPACK_SKIP_IMAGES,ut);let Gi=T.isDataArrayTexture||T.isData3DTexture,fs=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let St=tt.get(T),ln=tt.get(k),Vn=tt.get(St.__renderTarget),zt=tt.get(ln.__renderTarget);Pe.bindFramebuffer(N.READ_FRAMEBUFFER,Vn.__webglFramebuffer),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let an=0;an<ze;an++){if(Gi)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,tt.get(T).__webglTexture,se,ut+an),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,tt.get(k).__webglTexture,Ne,$t+an);N.blitFramebuffer(Ke,rt,Ke+Xe,rt+Fe,je,xt,je+Xe,xt+Fe,N.DEPTH_BUFFER_BIT,N.NEAREST)}Pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(se!==0||T.isRenderTargetTexture||tt.has(T)){let St=tt.get(T),ln=tt.get(k);Pe.bindFramebuffer(N.READ_FRAMEBUFFER,F),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,M);for(let Vn=0;Vn<ze;Vn++){if(Gi)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,St.__webglTexture,se,ut+Vn);else N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,St.__webglTexture,se);if(fs)N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ln.__webglTexture,Ne,$t+Vn);else N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ln.__webglTexture,Ne);if(se!==0)N.blitFramebuffer(Ke,rt,Ke+Xe,rt+Fe,je,xt,je+Xe,xt+Fe,N.COLOR_BUFFER_BIT,N.NEAREST);else if(fs)N.copyTexSubImage3D(Je,Ne,je,xt,$t+Vn,Ke,rt,Xe,Fe);else N.copyTexSubImage2D(Je,Ne,je,xt,Ke,rt,Xe,Fe)}Pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(fs)if(T.isDataTexture||T.isData3DTexture)N.texSubImage3D(Je,Ne,je,xt,$t,Xe,Fe,ze,It,hn,Nt.data);else if(k.isCompressedArrayTexture)N.compressedTexSubImage3D(Je,Ne,je,xt,$t,Xe,Fe,ze,It,Nt.data);else N.texSubImage3D(Je,Ne,je,xt,$t,Xe,Fe,ze,It,hn,Nt);else if(T.isDataTexture)N.texSubImage2D(N.TEXTURE_2D,Ne,je,xt,Xe,Fe,It,hn,Nt.data);else if(T.isCompressedTexture)N.compressedTexSubImage2D(N.TEXTURE_2D,Ne,je,xt,Nt.width,Nt.height,It,Nt.data);else N.texSubImage2D(N.TEXTURE_2D,Ne,je,xt,Xe,Fe,It,hn,Nt);if(Pe.pixelStorei(N.UNPACK_ROW_LENGTH,yn),Pe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Tt),Pe.pixelStorei(N.UNPACK_SKIP_PIXELS,ds),Pe.pixelStorei(N.UNPACK_SKIP_ROWS,un),Pe.pixelStorei(N.UNPACK_SKIP_IMAGES,$a),Ne===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0)N.generateMipmap(Je);Pe.unbindTexture()},this.initRenderTarget=function(T){if(tt.get(T).__webglFramebuffer===void 0)st.setupRenderTarget(T)},this.initTexture=function(T){if(T.isCubeTexture)st.setTextureCube(T,0);else if(T.isData3DTexture)st.setTexture3D(T,0);else if(T.isDataArrayTexture||T.isCompressedArrayTexture)st.setTexture2DArray(T,0);else st.setTexture2D(T,0);Pe.unbindTexture()},this.resetState=function(){D=0,C=0,R=null,Pe.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gh}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}var s1={plan:[0,0,1024,768],letter:[1024,0,1024,704],mark0:[1024,704,256,256],mark1:[1280,704,256,256],mark2:[1536,704,256,256],mark3:[1792,704,256,256],post0:[0,768,256,176],back:[0,944,256,176],kraft0:[256,944,256,256],kraft1:[512,944,256,256],kyiv:[768,960,512,128],stockholm:[1280,960,768,128],hull:[768,1088,768,128],fork:[0,1216,512,400],digger:[512,1216,576,400],scrub:[1088,1216,400,400],tag0:[1488,1216,128,224],tag1:[1616,1216,128,224],tag2:[1744,1216,128,224],floor:[0,1616,1024,432],wall:[1024,1616,1024,432],craft0:[1488,1440,256,140],craft1:[1744,1440,256,140],plain:[0,1120,250,90]};function Is(e,t=1.5){let[n,i,s,r]=s1[e];return[(n+t)/2048,(i+t)/2048,(n+s-t)/2048,(i+r-t)/2048]}var{sin:qe,cos:rn,PI:en,abs:xn,min:eu,max:Ac,sqrt:r1,floor:Cr}=Math,Tn=2*en,tu=(e,t=0,n=1)=>Ac(t,eu(n,e)),Jt=(e,t,n)=>{let i=tu((n-e)/(t-e));return i*i*(3-2*i)},pe=(e,t,n)=>new H(e,t,n),Lp=`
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
 }`,Np=`
 attribute vec2 finish;
 varying vec2 tc;varying vec3 dye,norm,point,sunward;varying vec2 skin;`;function a1(e){return new Dt({side:Vt,vertexColors:!0,alphaToCoverage:!0,uniforms:{atlas:{value:e}},fragmentShader:Lp,vertexShader:Np+`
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
 }`})}function Yt(){let e=[],t=[],n=[],i=[],s=[],r=[],a=new Ye,o=pe(0,0,0),c=pe(0,0,0),l=pe(0,0,0);function u(h,f,g,_,p,m,v,S){return a.set(p),e.push(h.x,h.y,h.z),t.push(f.x,f.y,f.z),n.push(g,_),i.push(a.r*m,a.g*m,a.b*m),s.push(v,S),e.length/3-1}let d={net(h,f,g,{print:_="plain",colour:p=16777215,shade:m=()=>1,glow:v=0,wrap:S=[1,1]}={}){let[x,w,A,b]=Is(_),y=e.length/3,z=(L)=>{let O=L%2;return O>1?2-O:O};for(let L=0;L<=f;L++)for(let O=0;O<=h;O++){let F=O/h,M=L/f,D=g(F,M),C=tu(F,.0015,.9985),R=tu(M,.012,.988);o.copy(g(C+.0015,R)).sub(c.copy(g(C-.0015,R))),l.copy(g(C,R+.0015)).sub(c.copy(g(C,R-.0015)));let Q=o.cross(l).normalize().clone();if(u(D,Q,x+(A-x)*z(F*S[0]),w+(b-w)*z(M*S[1]),typeof p==="function"?p(F,M):p,m(F,M),v,0),L&&O){let B=y+L*(h+1)+O;r.push(B-h-2,B,B-h-1,B-h-2,B-1,B)}}return d},sheet(h,{print:f="plain",colour:g=16777215,k:_=1,glow:p=0,flat:m=0}={}){let[v,S,x,w]=Is(f),A=c.copy(h[3]).sub(h[0]).cross(o.copy(h[1]).sub(h[0])).normalize().clone(),b=[[v,S],[x,S],[x,w],[v,w]].map(([y,P],z)=>u(h[z],A,y,P,g,Array.isArray(_)?_[z]:_,p,m));return r.push(b[0],b[2],b[1],b[0],b[3],b[2]),d},fold(h,f,g=1,_=.6,p="plain"){let[m,v,S,x]=Is(p),w=pe(0,1,0),A=h.map((b,y)=>u(b,w,y===1?S:m,y===2?x:v,f,g,_,1));for(let b=2;b<A.length;b++)r.push(A[0],A[b-1],A[b]);return d},slab(h,f,g,{front:_="plain",back:p=_,side:m="plain",colour:v=16777215,edge:S=16777215,at:x=pe(0,0,0),r:w=eu(h,f,g)*.09,turn:A=null,glow:b=0}={}){let y=(D,C,R)=>{let Q=pe(D,C,R);if(A)Q.applyEuler(A);return Q.add(x)},P=h/2,z=f/2,L=g/2,O=P-w,F=z-w,M=L-w;d.sheet([y(-O,F,L),y(O,F,L),y(O,-F,L),y(-O,-F,L)],{print:_,colour:v,k:[1.06,1.06,.86,.86],glow:b}),d.sheet([y(O,F,-L),y(-O,F,-L),y(-O,-F,-L),y(O,-F,-L)],{print:p,colour:v,k:[1,1,.8,.8],glow:b}),d.sheet([y(-O,z,-M),y(O,z,-M),y(O,z,M),y(-O,z,M)],{print:m,colour:v,k:1.08}),d.sheet([y(-O,-z,M),y(O,-z,M),y(O,-z,-M),y(-O,-z,-M)],{print:m,colour:v,k:.56}),d.sheet([y(P,F,M),y(P,F,-M),y(P,-F,-M),y(P,-F,M)],{print:m,colour:v,k:[1,1,.74,.74]}),d.sheet([y(-P,F,-M),y(-P,F,M),y(-P,-F,M),y(-P,-F,-M)],{print:m,colour:v,k:[.9,.9,.66,.66]});for(let D of[-1,1])d.sheet([y(-O,D*F,D*L),y(-O,D*z,D*M),y(O,D*z,D*M),y(O,D*F,D*L)],{colour:S,k:1.1}),d.sheet([y(-O,-D*F,D*L),y(-O,-D*z,D*M),y(O,-D*z,D*M),y(O,-D*F,D*L)],{colour:S,k:.8}),d.sheet([y(D*O,F,L),y(D*P,F,M),y(D*P,-F,M),y(D*O,-F,L)],{colour:S,k:1}),d.sheet([y(D*O,F,-L),y(D*P,F,-M),y(D*P,-F,-M),y(D*O,-F,-L)],{colour:S,k:.8});return d},rope(h,f,g,_=6,p=1){let m=h.length>2?new Rs(h):null,v=m?h.length*p:1,S=(x)=>m?m.getPoint(x):h[0].clone().lerp(h[1],x);for(let x=0;x<v;x++){let w=S(x/v),A=S((x+1)/v),b=A.clone().sub(w).normalize(),y=pe(0,1,0).cross(b);if(y.lengthSq()<.02)y.set(1,0,0);y.normalize();let P=b.clone().cross(y);d.net(_,1,(z,L)=>w.clone().lerp(A,L).addScaledVector(y,f*rn(z*Tn)).addScaledVector(P,f*qe(z*Tn)),{colour:g})}return d},turn(h,{colour:f=16777215,n:g=28,at:_=pe(0,0,0),shade:p=()=>1,glow:m=0,print:v="plain",wrap:S=[4,1],bulge:x=0,gores:w=0,spin:A=null}={}){let b=h.length-1;return d.net(g,b*(h.fine||1),(y,P)=>{let z=P*b,L=eu(b-1,Cr(z)),O=z-L,F=y*Tn,[M,D]=h[L],[C,R]=h[L+1],Q=(M+(C-M)*O)*(1+x*xn(qe(w*F/2))),B=pe(Q*qe(F),D+(R-D)*O,Q*rn(F));if(A)B.applyEuler(A);return B.add(_)},{colour:f,shade:p,glow:m,print:v,wrap:S})},build(){let h=new At;for(let[f,g,_]of[["position",e,3],["normal",t,3],["uv",n,2],["color",i,3],["finish",s,2]])h.setAttribute(f,new ft(g,_));return h.setIndex(r),h}};return d}var Jh=[15230527,1809542,3105720,9064360],Rr=16772298,wc=2373455,Di=14172202,o1=2054052,Cp=16760110,c1=1550234,ka=12153146,Zh=13211490,Tc=2753,Pp=41327,$h=23,Qh=42,Ba=22,qt={plan:pe(-4.9,19.1,-58.6),fan:pe(4.4,12.7,-66.2),judge:pe(9.3,14.6,-66.6),samson:pe(-9.8,24.3,-186),omnivalor:pe(8,24.6,-208),clearmove:pe(23,29,-212),ontheway:pe(38,32,-215),toolsense:pe(53,28.4,-217)},Dp=[[1,qt.plan,5.5,4.2,0],[2,qt.fan,6.1,4.3,.35],[3,qt.judge,5.2,5.4,-.8],[8,qt.omnivalor,7.9,7.9,.05],[9,qt.clearmove,9.4,7.4,0],[10,qt.ontheway,8.5,6.2,-1.05],[11,qt.toolsense,6.9,4.7,.45]],Nn={x:66,z:-196,length:206,across:14,rows:Math.ceil(Tc/14)};function Ip(e,t=pe(0,0,0)){let n=Ac(0,e),i=Jt(4,58,n);return t.set(Nn.x+3.4-i*(8.2-12.6*qe(n*.0405-.48)),21.4+n*.021+1.15*qe(n*.071+.8)*i,Nn.z-e)}function Fp(e,t){let n=new Ot;e.add(n);let i=a1(t),s=[],r=(ee,J=n)=>{let ae=new Ot;if(ee)ae.position.copy(ee);return J.add(ae),ae};function a(ee,J,ae){let ge=new Et(ee.build?ee.build():ee,i);return ge.name=ae,J.add(ge),ge.frustumCulled=!1,s.push(ge),ge}function o(ee,J,ae,ge,Re){let ke=ee.build(),it=new hi(ke,i,J);if(ke.setAttribute("shift",new Kn(new Float32Array(J*2),2)),Re)for(let _t=0;_t<J;_t++)ke.attributes.shift.setXY(_t,...Re(_t));return it.name=ge,it.frustumCulled=!1,ae.add(it),s.push(it),it}let c=new wt,l=5.2,u=3.9,d=u*300/768,h=u-d,f=l/4,g=r(qt.plan);g.rotation.set(-.05,-.16,.035);let _=(ee,J,ae)=>.13*qe(ee*1.15+ae*1.3)+.05*qe(ee*2.3-J*1.1+ae*1.9),p=Yt().net(20,6,(ee,J)=>pe((ee-.5)*l,u/2-J*d,0),{print:"plan",glow:.4});{let ee=p.build(),J=ee.attributes.uv,[,ae,,ge]=Is("plan"),Re=(ge-ae)*300/768;for(let ke=0;ke<J.count;ke++)J.setY(ke,ae+(J.getY(ke)-ae)*Re/(ge-ae));p.built=ee}let m=a(p.built,g,"Plan"),v=m.geometry.attributes.position.array.slice(),S=a(Yt().turn([[0,.16],[.12,.15],[.17,.07],[.15,0],[.05,-.03],[.05,-.1]],{colour:Di,n:18,spin:new tn(en/2,0,0)}),g,"Plan");S.position.set(-l/2+.1,u/2-.1,.2);let x=S.clone();x.position.x*=-1,g.add(x),s.push(x);let w=h,A=f/2-.006,b=[[0,w/2],[-A,w/2],[-A,-w/2],[-.13,-w/2],[0,-w/2],[.13,-w/2],[A,-w/2],[A,w/2]].map(([ee,J])=>[ee,J,0]),y=[[0,-.02,-w/2],[-.13,.055,.12],[-.79,.1,w/2],[-.045,0,w/2],[0,-.34,w/2],[.045,0,w/2],[.79,.1,w/2],[.13,.055,.12]],P=[[0,1,2],[0,2,3],[0,3,4],[0,4,5],[0,5,6],[0,6,7]],z=Jh.map((ee,J)=>{let ae=new At,ge=P.length*3,[Re,ke,it,_t]=Is("plan"),T=[],k=[],le=[],ne=new Ye;for(let[Ne,Xe]of P.entries())for(let Fe of Xe){let[ze,Ke]=b[Fe],rt=(J+.5+ze/f)/4,ut=(300+(.5-Ke/w)*468)/768;T.push(Re+(it-Re)*rt,ke+(_t-ke)*ut),ne.set(16777215),k.push(ne.r,ne.g,ne.b),le.push(.55,1)}ae.setAttribute("position",new ft(new Float32Array(ge*3),3)),ae.setAttribute("normal",new ft(new Float32Array(ge*3).fill(.57),3)),ae.setAttribute("uv",new ft(T,2)),ae.setAttribute("color",new ft(k,3)),ae.setAttribute("finish",new ft(le,2));let se=a(ae,n,"Brief"+J);return se.userData.folds=!0,se.userData.tint=new Ye(ee),se}),L=new Ye(16777215),O=L.clone(),F=pe(0,0,0),M={from:pe(0,0,0),to:pe(0,0,0),q:new Ht,q2:new Ht,e:new tn};function D(ee,J,ae,ge){let Re=Jt(1.05+.05*J,1.93-.03*(3-J),ae),ke=Jt(.1,.62,Re),it=ee.geometry.attributes.position.array,_t=(J-1.5)*f;for(let[Ne,Xe]of P.entries())for(let[Fe,ze]of Xe.entries()){let[Ke,rt]=b[ze],ut=y[ze],je=(Ne*3+Fe)*3;it[je]=Ke+(ut[0]-Ke)*ke,it[je+1]=rt*rn(ke*en/2)*(1-ke)+ut[1]*ke,it[je+2]=-rt*qe(ke*en/2)*(1-ke)+ut[2]*ke+_(_t+Ke,u/2-d-w/2+rt,ge)*(1-ke)}let T=ee.geometry.attributes.color;O.copy(L).lerp(ee.userData.tint,.7*ke);for(let Ne=0;Ne<T.count;Ne++)T.setXYZ(Ne,O.r,O.g,O.b);T.needsUpdate=ee.geometry.attributes.position.needsUpdate=!0,M.from.set(_t,u/2-d-w/2-.012,0).applyQuaternion(g.quaternion).add(g.position);let k=J-1.5,le=.1*qe(ge*1.7+J*1.9),ne=Jt(2.08,2.96,ae);M.to.copy(qt.fan).add(pe(k*1.52+.2*xn(k),1.62-1.02*xn(k+.14)+le,-1.7-1.05*(1.5-xn(k))-(J===2?.9:0))),M.to.add(pe(-7.4+k*.5,-.4+.4*k,-9-2.4*J).multiplyScalar(ne)),M.to.add(F.set(9,11,36).multiplyScalar(Jt(3.02,3.9,ae)));let se=Re;ee.position.copy(M.from).lerp(M.to,se),ee.position.y+=1.1*qe(en*se)*(.5+.3*J),ee.position.x+=qe(en*se)*k*3,ee.position.z+=qe(en*se)*(2.4-.5*J),M.q.copy(g.quaternion),M.q2.setFromEuler(M.e.set(.31+.05*qe(ge*1.3+J),-k*.27-.1,-k*.16+.07*qe(ge*1.5+J*2),"YXZ")),ee.quaternion.copy(M.q).slerp(M.q2,Jt(.16,.8,Re))}let C=r(qt.judge);C.rotation.set(-.07,-.4,-.025);let R=4.7,Q=3.23;a(Yt().slab(R,Q,.07,{front:"letter",back:"back",colour:16777215,edge:Rr,r:.02}),C,"Change");let B=(ee)=>-1.56+ee*1.04,X=-.86,Y=Jh.map((ee,J)=>{let ae=a(Yt().sheet([pe(-.52,.52,0),pe(.52,.52,0),pe(.52,-.52,0),pe(-.52,-.52,0)],{print:"mark"+J}),C,"Mark");return ae.position.set(B(J),X,.047),ae.rotation.z=[.16,-.1,.08,-.17][J],ae}),oe=Jh.map((ee,J)=>{let ae=[[0,1.52],[.09,1.51],[.18,1.46],[.235,1.37],[.25,1.27],[.22,1.15],[.15,1.05],[.105,.94],[.1,.8],[.13,.64],[.2,.52]];ae.fine=2;let ge=a(Yt().turn(ae,{colour:ka,n:26,shade:(Re,ke)=>.88+.2*qe(Re*Tn*5+ke*9)*.4+.16*(1-ke)}).turn([[.2,.52],[.3,.5],[.31,.43],[.3,.39]],{colour:Cp,n:26}).turn([[.3,.4],[.41,.385],[.445,.35],[.45,.2],[.43,.17]],{colour:ee,n:30,shade:(Re,ke)=>1.15-.35*ke}).turn([[.43,.17],[.44,.15],[.44,.03],[.42,.004],[0,.002]],{colour:3877429,n:30}),C,"Stamp"+J);return ge});function K(ee,J){for(let ae=0;ae<4;ae++){let ge=2.62+.075*ae,Re=1-Jt(0,.052,xn(ee-ge)),ke=((J*.31+ae*.25+.62)%1+1)%1,it=J?(1-Jt(0,.075,xn(ke-.5)))*Jt(2.96,3,ee)*(1-Jt(3,3.04,ee)):0,_t=Ac(Re,it),T=oe[ae],k=Jt(0,1,_t);T.position.set(B(ae)*(1.12-.12*k),-1.93+(X+1.93)*k+.045*qe(J*1.4+ae)*(1-k),.34*(1-k)+.085*k+1.15*qe(en*k)),T.rotation.set(2.2+(en/2-2.2)*k,0,(ae-1.5)*-.06*(1-k),"XYZ"),Y[ae].visible=ee>ge}}let[ce,,ve]=Is("post0",0),Te=ve-ce,Se=o((()=>Yt().slab(1.36,.93,.03,{front:"post0",back:"post0",edge:Rr,r:.008,glow:.5}))(),Qh,n,"Project",(ee)=>[ee*7%4*Te,0]);function Ze(ee,J){for(let ae=0;ae<Qh;ae++){let ge=ae/Qh,Re=ge*Tn*2.35+J*.105+1.1*Jt(6,8,ee),ke=ge*9.6,it=8.15+1.5*qe(ge*en)+.35*qe(ae*2.4);c.position.set(qt.samson.x+it*rn(Re),qt.samson.y-5.7+ke+.22*qe(J*1.1+ae*1.7),qt.samson.z+it*qe(Re)),c.rotation.set(-.12+.2*qe(ae*1.3+J*.8),.42*rn(Re)+.22*qe(ae*2.1),.2*qe(ae*1.9+J*.7),"YXZ"),c.updateMatrix(),Se.setMatrixAt(ae,c.matrix)}Se.instanceMatrix.needsUpdate=!0}let W=r(qt.omnivalor),G=[[.001,3.28],[.36,3.24],[.76,3.11],[1.16,2.87],[1.49,2.53],[1.74,2.08],[1.85,1.6],[1.83,1.12],[1.67,.63],[1.4,.16],[1.08,-.27],[.78,-.62],[.55,-.9],[.46,-1.05]];G.fine=2;let Z=(ee)=>{let J=0;while(J<G.length-2&&G[J+1][1]>ee)J++;let[ae,ge]=G[J],[Re,ke]=G[J+1];return ae+(Re-ae)*(ge-ee)/(ge-ke)},U=(ee,J,ae,ge)=>{let Re=Yt().turn(G,{n:96,gores:16,bulge:.034,glow:.52,colour:(ke)=>Cr(ke*16+1e-4)%2?ee:J,shade:(ke,it)=>(.83+.19*xn(qe(ke*Tn*8))**.6)*(1.08-.32*it)});return Re.net(96,4,(ke,it)=>{let _t=1.86-it*.82,T=ke*Tn,k=Z(_t)*(1+.034*xn(qe(8*T)))+.02;return pe(k*qe(T),_t,k*rn(T))},{colour:Rr,glow:.4,shade:(ke,it)=>.96-.1*it}),Re.net(40,4,(ke,it)=>{let _t=1.79-it*.68,T=(ke-.5)*ge,k=Z(_t)*1.034+.035;return pe(k*qe(T),_t,k*rn(T))},{print:ae}),Re.turn([[.47,-1.04],[.5,-1.09],[.5,-1.15],[.45,-1.2]],{colour:ka,n:28}),Re},V=[U(Di,16767398,"kyiv",1.55),U(c1,16773327,"stockholm",2.1)].map((ee,J)=>{let ae=a(ee,W,"Balloon"+J);return ae}),j=a(Yt().slab(2.15,1.4,1.4,{front:"kraft0",back:"kraft1",side:"kraft1",edge:13208141,r:.07}),W,"Cargo"),he=Array.from({length:6},()=>a(Yt().rope([pe(0,0,0),pe(0,1,0)],.022,Zh),W,"Cord")),ie=pe(0,1,0),te=pe(0,0,0),ue=pe(0,0,0);function me(ee,J,ae){ee.position.copy(J),ue.copy(ae).sub(J),ee.scale.set(1,ue.length(),1),ee.quaternion.setFromUnitVectors(ie,ue.normalize())}function Me(ee,J){V.forEach((ae,ge)=>{let Re=ge?1:-1;ae.position.set(Re*2.03+.05*qe(J*.7+ge*2),(ge?.52:-.36)+.1*qe(J*.9+ge*2.2),ge?-.75:.35),ae.rotation.set(.02*qe(J*.8+ge),Re*-.1+.05*qe(J*.35+ge),Re*-.075+.022*qe(J*.75+ge))}),j.position.set(.05*qe(J*.7),-3.05+.07*qe(J*.9+.5),0),j.rotation.set(0,-.36+.06*qe(J*.5),.026*qe(J*.8)),W.updateMatrixWorld(!0);for(let ae=0;ae<6;ae++){let ge=ae<3?0:1,Re=ae%3*Tn/3+(ge?.5:0);te.set((ge?1:-1)*(.96-.3*(ae%3===2)),.7,[-.5,.5,0][ae%3]).applyQuaternion(j.quaternion).add(j.position);let ke=pe(.45*qe(Re),-1.19,.45*rn(Re)).applyQuaternion(V[ge].quaternion).add(V[ge].position);me(he[ae],te,ke)}}let ye=r(qt.clearmove),N=Yt().fold([pe(.24,-.02,0),pe(0,.03,.1),pe(0,-.2,0)],16777215,1).fold([pe(.24,-.02,0),pe(0,-.2,0),pe(0,.03,-.1)],16777215,.82).fold([pe(-.24,-.02,0),pe(0,-.2,0),pe(0,.03,.1)],16777215,.94).fold([pe(-.24,-.02,0),pe(0,.03,-.1),pe(0,-.2,0)],16777215,.78).fold([pe(.24,-.02,0),pe(0,.09,0),pe(0,.03,.1)],16777215,1.05).fold([pe(-.24,-.02,0),pe(0,.03,.1),pe(0,.09,0)],16777215,1).fold([pe(.24,-.02,0),pe(0,.03,-.1),pe(0,.09,0)],16777215,.9).fold([pe(-.24,-.02,0),pe(0,.09,0),pe(0,.03,-.1)],16777215,.88);for(let ee of[-1,1])N.fold([pe(.08,-.1,ee*.045),pe(.2,.06,ee*.03),pe(.66,.43,0)],16777215,ee>0?1:.8).fold([pe(.08,-.1,ee*.045),pe(.66,.43,0),pe(.22,-.08,0)],16777215,ee>0?.86:.7).fold([pe(.66,.43,0),pe(.6,.35,ee*.025),pe(.86,.31,0)],Di,1).fold([pe(-.08,-.1,ee*.045),pe(-.78,.4,0),pe(-.2,.06,ee*.03)],16777215,ee>0?1:.82).fold([pe(-.08,-.1,ee*.045),pe(-.22,-.08,0),pe(-.78,.4,0)],16777215,ee>0?.86:.72);let Be=(ee)=>Yt().fold([pe(.23,0,0),pe(.05,.035,ee*.5),pe(0,.02,0)],16777215,1.03,.75,"craft0").fold([pe(.23,0,0),pe(.02,-.03,ee*1.02),pe(.05,.035,ee*.5)],16777215,.95,.75,"craft0").fold([pe(-.23,0,0),pe(0,.02,0),pe(.05,.035,ee*.5)],16777215,.92,.75,"craft1").fold([pe(-.23,0,0),pe(.05,.035,ee*.5),pe(-.1,-.045,ee*1)],16777215,.84,.75,"craft1").fold([pe(.05,.035,ee*.5),pe(.02,-.03,ee*1.02),pe(-.1,-.045,ee*1)],16777215,.9,.75),He=[o(N,Ba,ye,"Crane"),o(Be(1),Ba,ye,"CraneWing"),o(Be(-1),Ba,ye,"CraneWing")],mt=[15885631,16751224,16761666,4572342,8300266].map((ee)=>new Ye(ee));for(let ee of He)for(let J=0;J<Ba;J++)ee.setColorAt(J,mt[(J*3+Cr(J/5))%5]);let Pe=new at,ht=new at,tt=new tn,st=[1,2,3,4,5,7].flatMap((ee,J)=>Array.from({length:ee},(ae,ge)=>[J,ge,ee]));function jt(ee,J){for(let ae=0;ae<Ba;ae++){let[ge,Re,ke]=st[ae],it=Jt(8.16+.031*ae,8.4+.026*ae,ee),_t=1-it;c.position.set(3.75-1.56*ge-_t*(3+.1*ae)+.05*qe(J*.8+ae),((ke-1)/2-Re)*1.04+.07*qe(J*1.1+ae*1.3)-9*_t,.42*(Re%2?1:-1)-.32*ge+28*_t),c.rotation.set(.05*qe(J*.9+ae),.12+.05*qe(J*.6+ae*2),.1+.05*qe(J*1.1+ae),"YXZ"),c.scale.setScalar(1),c.updateMatrix(),ht.copy(c.matrix),He[0].setMatrixAt(ae,ht);let T=.2+.43*qe(J*3.1+ae*.83);for(let[k,le]of[[1,1],[2,-1]])Pe.makeRotationFromEuler(tt.set(-le*T,0,0)).setPosition(0,.05,le*.035),He[k].setMatrixAt(ae,Pe.premultiply(ht))}for(let ae of He)ae.instanceMatrix.needsUpdate=!0}let I=r(qt.ontheway),E=r(null,I),re=1.47,we=3.65,_e=(ee)=>{let J=(ee+we)/(2*we);return re*r1(Ac(0,1-xn(2*J-1.16)**2.35/(J>.58?.6638291546738566:1.417347280268594)))},Ie=Yt().net(72,56,(ee,J)=>{let ae=.5-.5*rn(J*en),ge=we-2*we*ae,Re=ee*Tn,ke=_e(ge)*(1+.012*xn(qe(6*Re)));return pe(ge,ke*rn(Re),ke*qe(Re))},{glow:.24,colour:(ee,J)=>{let ae=.5-.5*rn(J*en);if(ae<.105)return Di;if(ae>.83&&ae<.885)return o1;return Cr(ee*12+.5)%6===3?Di:Rr},shade:(ee)=>.9+.1*xn(qe(ee*Tn*6))});for(let ee of[-1,1])Ie.net(36,5,(J,ae)=>{let ge=(-1.72+J*3.5)*ee-.08,Re=ee*(en/2-.37+ae*.5),ke=_e(ge)*1.013+.018;return pe(ge,ke*rn(Re),ke*qe(Re))},{print:"hull"});for(let ee=0;ee<4;ee++){let J=ee*en/2+en/4,ae=(ke,it)=>pe(ke,it*rn(J),it*qe(J)),ge=pe(0,-qe(J),rn(J)).multiplyScalar(.035),Re=[ae(-2.28,1.02),ae(-2.95,1.79),ae(-3.72,1.75),ae(-3.52,.32)];for(let ke of[-1,1])Ie.sheet(Re.map((it)=>it.clone().addScaledVector(ge,ke)),{colour:Di,k:ke>0?1.05:.86,glow:.2,print:"craft1"});for(let ke=0;ke<4;ke++){let it=Re[ke],_t=Re[(ke+1)%4];Ie.sheet([it.clone().add(ge),_t.clone().add(ge),_t.clone().sub(ge),it.clone().sub(ge)],{colour:Rr})}}a(Ie,E,"Hull");let De=Yt().net(30,10,(ee,J)=>{let ae=ee*Tn,ge=rn(ae),Re=qe(ae),it=.98*Math.sign(ge)*xn(ge)**.56,_t=.36*Math.sign(Re)*xn(Re)**.56,T=-1.42-J*.6,k=1-.17*J*J;return pe(it*k+.36,T,_t*k)},{colour:(ee,J)=>J>.22&&J<.66&&Cr(ee*30)%3?16767094:J>.7&&J<.8?Di:wc,shade:(ee,J)=>1.06-.2*J});De.net(24,1,(ee,J)=>{let ae=ee*Tn,ge=rn(ae),Re=qe(ae);return pe(.98*Math.sign(ge)*xn(ge)**.56*.83*J+.36,-2.02,.36*Math.sign(Re)*xn(Re)**.56*.83*J)},{colour:wc,shade:()=>.75});for(let ee of[-.3,1.05])for(let J of[-1,1])De.rope([pe(ee,-1.5,J*.2),pe(ee*.98,-1.29,J*.3)],.03,ka);for(let ee of[-1,1])De.rope([pe(-.72,-1.74,ee*.24),pe(-1.22,-1.67,ee*.58)],.035,wc),De.turn([[.001,.3],[.12,.26],[.17,.1],[.16,-.12],[.09,-.27],[.001,-.29]],{colour:Cp,n:18,at:pe(-1.3,-1.66,ee*.62),spin:new tn(0,0,en/2)});a(De,E,"Cabin");let de=[-1,1].map((ee)=>{let J=Yt().turn([[.001,.09],[.05,.05],[.055,-.05]],{colour:Di,n:14,spin:new tn(0,0,en/2)});for(let ge of[0,Tn/3,Tn/1.5]){let Re=(ke,it,_t)=>pe(_t,ke*rn(ge)-it*qe(ge),ke*qe(ge)+it*rn(ge));J.sheet([Re(.05,-.035,.02),Re(.38,-.075,.05),Re(.38,.055,-.02),Re(.05,.035,-.02)],{colour:ka})}let ae=a(J,E,"Propeller");return ae.position.set(-1.68,-1.66,ee*.62),ae}),Ue=[.36,.48,.62,.78,.96].map((ee,J)=>{let ae=Yt().slab(ee*1.22,ee,ee,{front:"kraft"+J%2,back:"kraft"+(J+1)%2,side:"kraft"+(J+1)%2,edge:13208141,r:ee*.045,at:pe(0,-ee/2-.5,0)});ae.rope([pe(0,.35,0),pe(0,-.5,0)],.02,Zh);for(let ge of[-1,1])ae.rope([pe(0,-.28,0),pe(ge*ee*.5,-.5,0)],.016,Zh);return a(ae,I,"Parcel"+J)}),q=[-2.45,-1.72,-.82,.28,1.62];function be(ee,J){E.rotation.set(.02*qe(J*.7),0,.028*qe(J*.55)),E.position.y=.1*qe(J*.8),de.forEach((ae,ge)=>{ae.rotation.x=J*7.3+ge}),Ue.forEach((ae,ge)=>{ae.position.set(q[ge],E.position.y-2.56+q[ge]*.028*qe(J*.55),0),ae.rotation.set(.045*qe(J*1.1+ge*.9),0,.05*qe(J*.9+ge*.7))}),fe.position.y=E.position.y,fe.rotation.z=.028*qe(J*.55)}let fe=a((()=>{let ee=Yt().rope([pe(-2.75,-2.2,0),pe(2.2,-2.2,0)],.045,ka,8);for(let[J,ae]of[[-2.35,-1.08],[-1.3,-1.44],[1.75,-1.42]])for(let ge of[-1,1])ee.rope([pe(J,-2.2,0),pe(J+.05,ae,ge*.3)],.02,wc);return ee})(),I,"Rail"),Ae=r(qt.toolsense),Le=6.1,Oe=2.57,et=(ee,J)=>Yt().slab(Le,Oe,.07,{front:ee,back:"craft1",edge:Rr,r:.02,at:pe(0,J*Oe/2,0)}),$e=a(et("wall",1),Ae,"Wall"),Ge=a(et("floor",-1),Ae,"Floor"),nt=(ee,J,ae,ge)=>{let Re=Yt().sheet([pe(-J/2,ae,.022),pe(J/2,ae,.022),pe(J/2,0,.022),pe(-J/2,0,.022)],{print:ee,glow:.1});return Re.sheet([pe(-J/2,ae,-.022),pe(J/2,ae,-.022),pe(J/2,0,-.022),pe(-J/2,0,-.022)],{print:ee,k:.82}),Re},lt=[["digger",2.62,1.82,.72,.62,-.55,1.02],["fork",1.98,1.55,-1.72,.98,-.66,.9],["scrub",1.36,1.36,2.05,1.18,.27,.92]].map(([ee,J,ae,ge,Re,ke,it],_t)=>{let T=a(nt(ee,J,ae),Ge,"Machine"+_t);T.position.set(ge,-Re,.062);let k=Yt().sheet([pe(-.19,-.17,0),pe(.19,-.17,0),pe(.19,-.835,0),pe(-.19,-.835,0)],{print:"tag"+(_t+1)%3,glow:.3}).rope([pe(0,.02,-.01),pe(0,-.26,.006)],.011,Di),le=a(k,T,"Tag"+_t);return le.position.set(ke,it,.1),T.userData.tag=le,T});function We(ee,J){let ae=Jt(10.36,10.95,ee)*(1-Jt(11.14,11.8,ee)*.6),ge=.18+(en*.55-.18)*ae;Ae.rotation.set(.3+.02*qe(J*.6),.12+.035*qe(J*.4),.02*qe(J*.5)),$e.rotation.x=-.12,Ge.rotation.x=-.12+ge-en,lt.forEach((Re,ke)=>{Re.rotation.x=en-ge,Re.userData.tag.position.z=.034+.066*ae,Re.userData.tag.rotation.z=.11*qe(J*1.6+ke*1.4)})}let yt=r(null),Zt=(()=>{let ee=new mc,J=Yt();J.sheet([pe(-.62,.012,-.42),pe(.62,.012,-.42),pe(.62,.012,.42),pe(-.62,.012,.42)],{print:"post0",glow:.45}),J.sheet([pe(.62,-.012,-.42),pe(-.62,-.012,-.42),pe(-.62,-.012,.42),pe(.62,-.012,.42)],{print:"back",k:.8});let ae=J.build();for(let Re of Object.keys(ae.attributes))ee.setAttribute(Re,ae.attributes[Re]);ee.setIndex(ae.index);let ge=new Float32Array(Tc*4);for(let Re=0;Re<Tc;Re++){let ke=Cr(Re/Nn.across),it=Re%Nn.across;ge.set([(it-(Nn.across-1)/2)*1.5+.24*qe(Re*7.13),ke*Nn.length/Nn.rows+.2*(it%2)*1.6,(Re*13+ke)%4*Te,Re*2.399],Re*4)}return ee.setAttribute("slot",new Kn(ge,4)),ee.instanceCount=Tc,ee})(),Dn=`
  uniform float clock,arrive;
  vec3 path(float s){
   float far=max(0.,s),bend=smoothstep(4.,58.,far);
   return vec3(${Nn.x.toFixed(2)}+3.4-bend*(8.2-12.6*sin(far*.0405-.48)),21.4+far*.021+1.15*sin(far*.071+.8)*bend,${Nn.z.toFixed(2)}-s);
  }`,zi={atlas:{value:t},clock:{value:0},arrive:{value:0},grain:{value:2}},Ya=new Et(Zt,new Dt({side:Vt,vertexColors:!0,alphaToCoverage:!0,uniforms:zi,fragmentShader:Lp,vertexShader:Np+Dn+`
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
  }`}));Ya.frustumCulled=!1,yt.add(Ya);let Gr=new At;{let ee=9127,J=()=>(ee=Math.imul(ee,1664525)+1013904223>>>0)/4294967296,ae=new Float32Array(Pp*3);for(let ge=0;ge<Pp;ge++){let Re=(J()+J()+J()-1.5)*15.5;ae.set([Re,J()*Nn.length,.55+J()*J()*2.5+.0084*Re*Re],ge*3)}Gr.setAttribute("position",new Kt(ae,3))}let Hr=new $i(Gr,new Dt({transparent:!0,depthWrite:!1,uniforms:zi,vertexShader:Dn+`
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
  }`}));Hr.frustumCulled=!1,yt.add(Hr);let ni=o(Yt().slab(1.34,1.02,1.02,{front:"kraft0",back:"kraft1",side:"kraft1",edge:13208141,r:.05}),$h,yt,"Package"),Wn=pe(0,0,0),us=pe(0,0,0);function Ja(ee,J){let ae=Jt(11.08,11.86,ee);zi.clock.value=J*.62,zi.arrive.value=ae;for(let ge=0;ge<$h;ge++){let ke=((8+ge*118/$h+J*.62)%118+118)%118-3-(1-ae)*(Nn.length+12);Ip(ke,Wn),Ip(ke+.4,us),us.sub(Wn).normalize();let it=[-3.6,2.9,-.4,4.7,-5.2][ge%5];c.position.set(Wn.x-us.z*it,Wn.y+2.02+.0084*it*it+.12*qe(J*1.1+ge*1.9),Wn.z+us.x*it),c.rotation.set(.07*qe(J+ge),ge*1.31+.12*qe(J*.5+ge),.07*rn(J*.9+ge*2),"YXZ"),c.scale.setScalar(1),c.updateMatrix(),ni.setMatrixAt(ge,c.matrix)}ni.instanceMatrix.needsUpdate=!0}function _i(ee,J,ae,ge,Re=4,ke=9){let it=ge-ae;ee.position.copy(J),ee.position.x+=Re*Jt(.3,.98,-it)-ke*Jt(.3,.98,it),ee.position.y+=1.5*Jt(.1,1,xn(it))}let zs=m.geometry.attributes.position;function Za(ee,J){let ae=(ge,Re,ke)=>ge.visible=ee>Re&&ee<ke;if(ae(g,.5,3)){g.position.copy(qt.plan).add(Wn.set(-4,32,0).multiplyScalar(1-Jt(.5,.97,ee)));for(let ge=0;ge<zs.count;ge++)zs.array[ge*3+2]=v[ge*3+2]+_(v[ge*3],v[ge*3+1],J);zs.needsUpdate=!0}for(let[ge,Re]of z.entries())if(ae(Re,.5,4))D(Re,ge,ee,J);if(ae(C,2,4))C.position.copy(qt.judge).add(Wn.set(13,2.5,3).multiplyScalar(1-Jt(2.06,2.6,ee))),K(ee,J);if(ae(Se,5,8.9))Ze(ee,J);if(ae(W,7,9))_i(W,qt.omnivalor,8,ee,16),Me(ee,J);if(ae(ye,8,10))_i(ye,qt.clearmove,9,ee,0),jt(ee,J);if(ae(I,9,11))_i(I,qt.ontheway,10,ee),I.rotation.y=.33,be(ee,J);if(ae(Ae,10,12))_i(Ae,qt.toolsense,11,ee),We(ee,J);if(ae(yt,11,14))Ja(ee,J)}return{update:Za,world:n,solids:s}}var Ls=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Pt=(e,t,n)=>{let i=Ls((n-e)/(t-e));return i*i*(3-2*i)};function Up(e,t,n,i,s,r,a,o){let c=[[0,-1.85,20.72,-4,-.038,-.099,-.005,.51,-.08,-.14,.88,.649,.629],[.242,-3.7,21.9,9,-.059,-.151,.027,1.23,-.18,.065,.68,.682,.611],[.545,-7.3,22.31,21,.004,-.196,.048,2.38,-.16,.11,.416,.722,.675],[.727,-8.25,22.68,25.15,.011,-.21,-.012,2.95,.069,.17,.334,.735,.754],[.86,-5.6,22.2,34.2,.05,-.24,-.05,3.1,.14,.22,.35,.6,.76],[1,-1.7,20.6,44.4,.03,-.21,.012,2.45,.12,.16,.3,.2,.905],[1.3,-.3,19.7,46.6,.07,-.16,-.05,2.9,-.18,.18,.36,.32,.8],[1.66,3.4,17.6,49.6,.15,.04,-.04,3.3,-.12,.26,.39,.42,.82],[2,3.2,15.6,52,.15,.09,.012,3.2,.06,.24,.38,.5,.86],[2.4,3.9,16.4,53.4,.09,.26,.055,2.8,.2,.12,.37,.36,.8],[3,4.1,15.4,55,.03,.4,.01,1.3,.1,.05,.27,.5,.935],[3.45,3.3,12.3,56.4,.1,.17,-.055,3.2,-.16,.31,.4,.42,.68],[4,0,7.8,60,.057,0,.015,3.35,.25,.31,.405,.48,.652],[4.24,.06,5.75,74,-.054,-.02,-.067,3.04,-.16,.22,.38,.53,.683],[4.42,.03,4.34,84,.024,0,-.075,2.82,-.26,.08,.56,.52,.569],[4.69,10.5,17.4,91,.52,.377,.112,3.48,.16,.59,.56,.68,.682],[5,22,47,95,1.047,0,.013,3.46,.21,.72,.329,.755,.775],[5.26,25,39,103,.928,.052,-.066,3.88,.21,.75,.355,.34,.772],[5.55,32,31.3,116,.642,.32,-.146,4.15,-.21,.46,.54,.42,.61],[5.82,41,24,122,.46,.13,-.078,3.18,-.21,.2,.39,.39,.746],[6,43.34,17.8,124.1,.225,0,.01,3.27,.1,.36,.32,.196,.796],[6.26,43,19.5,133,.183,.01,.025,3.03,-.15,.22,.34,.52,.71],[6.48,43,19.75,144,.133,0,.059,3.14,.11,.14,.49,.5,.534],[6.74,24,20.5,153,-.042,-.44,.14,2.37,.33,.24,.71,.56,.634],[7,-3.9,18.6,161,-.117,-.129,.024,1.14,.19,.09,.75,.655,.644],[7.36,-1.4,21.9,172,-.11,-.01,-.06,.98,-.2,.02,.62,.52,.66],[7.7,3.6,24.6,182,-.06,.02,-.025,1.1,-.1,.02,.46,.36,.76],[8,8,25.4,190,-.045,0,.008,1.02,.1,.03,.35,.2,.87],[8.5,15.4,28.4,193,.02,.04,-.045,1.35,-.16,.06,.42,.42,.8],[9,22.6,30.4,194,.07,0,.01,1.32,.06,.03,.34,.24,.9],[9.5,30.2,33,196,.09,.04,-.045,1.35,-.16,.07,.4,.44,.82],[10,37.6,34,197,.12,0,.008,1.12,.1,.02,.34,.22,.89],[10.5,45.2,33,199,.13,.04,-.045,1.35,-.16,.05,.4,.4,.82],[11,52.6,31,200,.14,0,.01,1.02,.08,.03,.31,.2,.885],[11.45,58.4,31.8,203.5,.17,.05,-.05,2.2,-.16,.16,.42,.55,.74],[12,63.4,32,207,.09,-.02,.012,2.95,.08,.24,.4,.3,.83],[12.4,62.4,35.2,214,.02,-.05,-.04,1.8,-.2,-.02,.6,.44,.7],[12.7,63.4,37,220,-.13,.02,-.02,.4,-.14,-.04,.93,.48,.6],[13,66,38,226,-.139,.041,.027,-.039,.055,-.013,.968,.515,.538]],l=c.at(-1)[0];function u(_){let p=0;while(p<c.length-2&&_>c[p+1][0])p++;let m=c[Math.max(p-1,0)],v=c[p],S=c[p+1],x=c[Math.min(c.length-1,p+2)],w=S[0]-v[0],A=Ls((_-v[0])/w),b=1-A;return v.map((y,P)=>y*b*b*(1+2*A)+S[P]*A*A*(1+2*b)+A*b*w*(b*(S[P]-m[P])/(S[0]-m[0])-A*(x[P]-y)/(x[0]-v[0])))}let d=null,{sin:h}=Math,f=new H,g=new tn;return function(p,m,v,S,x,w,A,b,y,P){let[z,L,O,F,M,D,C,R,Q,B,X,Y,oe]=u(p),K=p*.66,ce=p-3,ve=p-8,Te=1-Pt(.24,.63,K),Ce=Pt(4.58,4.96,ve),Se=Ls((.59-e.aspect)/.13);if(Se){let ue=(me)=>1-Pt(.02,.31,Math.abs(ce-me));D-=Se*.025*(1-Pt(.12,.42,K)),F-=Se*(1.9*(1-Pt(.02,.31,Math.abs(K-.43)))+3.6*ue(1)+4.8*ue(2)+2.95*ue(3)),M+=Se*(.008*ue(2)-.024*ue(3)),O+=Se*(6.9*ue(2))}if(b){Y=.691+(Y-.5)*.51,oe=.515+(oe-.57)*.9,D-=.224*(1-.57*Te),M+=.055*(1-Te),oe-=.096*(1-Pt(0,.29,K)),X+=.086*(1-Pt(0,.29,K));let ue=1-Pt(.02,.39,Math.abs(ce-2));L-=5.9*ue,M+=.036*ue,D+=.13*ue,D-=.055*Pt(.02,.31,K)*(1-Pt(.53,.66,K))}let Ze=1-Pt(.012,.33,Math.abs(ce-2)),W=1-Pt(.012,.33,Math.abs(ce-3)),G=Pt(4.5,4.98,ve);if(!b)M-=(.048+.024*Pt(.47,.56,e.aspect)*(1-Pt(.58,.68,e.aspect)))*Ze+.024*W,oe+=.088*G+.113*Ze,Y+=.036*G-.554*Ze;if(X*=1-.121*G-.222*Ze-.205*W-(b?.254:.154)*Te,oe+=.008*Te,b)Y+=.025*Te-.053*G;else Y-=.017*Te;let Z=Pt(.19,.42,K)*(1-Pt(.505,.65,K));if(!b)F-=(1.85+1.85*Se)*Z,D+=.053*Z,M-=.019*Z;if(y){let ue=1-Pt(.015,.39,K);D-=.062*e.aspect*ue,Y+=.002*ue+.082*Ce,D-=.035*e.aspect*Ze,oe+=.044*ue,X*=1-.195*ue-.084*Ce}let U=1-.73*Z;for(let[ue,me,Me,ye,N]of Dp){let Be=1-Pt(.03,.47,Math.abs(p-ue));if(!Be)continue;if(b&&ue===3)Y-=.18*Be,oe+=.03*Be;let He=Math.tan(e.fov*Math.PI/360),[mt,Pe]=y?[.74,.56]:b?[ue===3?.74:.7,.56]:ue>7?[.5,.605]:ue===3?[.5,.63]:[.5,.675],ht=b?(ue===3?.39:.455)*e.aspect:.9*e.aspect,tt=y?.8:b?.74:ue>7?.46:.5,st=Math.max(Me/ht/(2*He),ye/tt/(2*He));f.set((mt-.5)*2*He*e.aspect,(.5-Pe)*2*He,-1).multiplyScalar(st).applyEuler(g.set(-M,-D,C,"YXZ")),L+=(me.x-f.x-L)*Be,O+=(me.y+N-f.y-O)*Be,F+=(f.z-me.z-F)*Be}e.rotation.set(-M+A*.032,-D-w*.035*U,C-.052*v+.027*w,"YXZ"),e.position.set(L+(v*.32+w*.88)*U,O+A*.65,-F),n.position.copy(e.position);let V=Math.min(e.aspect,b?.954:.709),j=2*Math.tan(e.fov*Math.PI/360)*2.12,he=Pt(.56,.996,ce)*(1-Pt(1.02,1.4,ce));if(R+=he*(2*Math.PI-R),B*=1-he,Q*=1-he,oe+=((b?.59:.625)-oe)*he,X+=(Math.min(.6,.432/V)-X)*he,!b)Y+=(.5-Y)*he;if(b)Y+=(.676-Y)*he;if(R-=.214*Te+.373*(1-Pt(.03,.38,Math.abs(ce-4))),P)d=null;let ie=!P&&x<-.026;if(ie||d!==null){let ue=R;if(ie){let ye=u(Math.max(0,p-.015)),N=u(Math.min(l,p+.015)),Be=ye[1]-N[1],He=N[3]-ye[3];ue=Ls(D+Math.atan2(Be,He)-.3,-1.16,.85);let mt=Math.atan2(N[2]-ye[2],Math.hypot(Be,He));B+=(Ls(M+mt,-.34,.42)-B)*Pt(.04,.44,-x)}d??=R;let me=Math.atan2(h(ue-d),Math.cos(ue-d)),Me=S*9;if(!ie&&Math.abs(me)<=Me)d=null;else d+=Ls(me,-Me,Me),Q+=.32*h(me),R=d}if(!b)X*=1-.126*Pt(4.02,4.35,ve),Y+=.053*Pt(4.06,4.3,ve)*(1-Pt(4.45,4.9,ve));if(!y&&!b)X*=1+.22*(1-Pt(.015,.24,K));if(b)R-=.6*(1-Pt(.015,.39,K));let te=V*j*X/1.61;t.scale.setScalar(te),t.position.set(j*e.aspect*(Y-.5+(v*.109+w*.076)*(1-.69*Ce)),j*(.5-oe+.008*h(m*2.35)+A*.046*(1-.83*Ce)),-2.12),t.rotation.set(B+.026*h(m*2.38)*(1-.7*Ce),R+(.039*h(m*1.95)+.36*v)*(1-.79*Ce),Q-.136*x*Math.sin(Math.PI*Ls(ce-1,0,2))+.033*h(m*2.4)-(v*.52+w*.216)*(1-.72*Ce),"ZXY"),i(K,ce,m,X,Ce,R,b,he,o(e)),s(ce,m),r(K),a(p,m)}}function nu(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},o=e[0].morphTargetsRelative,c=new At;c.morphTargetsRelative=o;let l=0;for(let u=0;u<e.length;++u){let d=e[u],h=0,f=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;if(r[g]===void 0)r[g]=[];r[g].push(d.attributes[g]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==e[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;if(a[g]===void 0)a[g]=[];a[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(n)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,u),l+=g}}if(n){let u=0,d=[];for(let h=0;h<e.length;++h){let f=e[h].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=e[h].attributes.position.count}c.setIndex(d)}for(let u in r){let d=Op(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d===0)continue;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let _=0;_<a[u].length;++_)f.push(a[u][_][h]);let g=Op(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Op(e){let t,n,i,s=-1,r=0;for(let l=0;l<e.length;++l){let u=e[l];if(t===void 0)t=u.array.constructor;if(t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0)n=u.itemSize;if(n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0)i=u.normalized;if(i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1)s=u.gpuType;if(s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*n}let a=new t(r),o=new Kt(a,n,i),c=0;for(let l=0;l<e.length;++l){let u=e[l];if(u.isInterleavedBufferAttribute){let d=c/n;for(let h=0,f=u.count;h<f;h++)for(let g=0;g<n;g++){let _=u.getComponent(h,g);o.setComponent(h+d,g,_)}}else a.set(u.array,c);c+=u.count*n}if(s!==void 0)o.gpuType=s;return o}function iu(e,t){if(t===lh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===br||t===ba){let n=e.getIndex();if(n===null){let r=[],a=e.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);e.setIndex(r),n=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}let i=n.count-2,s=[];if(t===br)for(let r=1;r<=i;r++)s.push(n.getX(0)),s.push(n.getX(r)),s.push(n.getX(r+1));else for(let r=0;r<i;r++)if(r%2===0)s.push(n.getX(r)),s.push(n.getX(r+1)),s.push(n.getX(r+2));else s.push(n.getX(r+2)),s.push(n.getX(r+1)),s.push(n.getX(r));if(s.length/3!==i)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");return e.setIndex(s),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}function kp(e){let t=new Map,n=new Map,i=e.clone();return Bp(e,i,function(s,r){t.set(r,s),n.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=t.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return n.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Bp(e,t,n){n(e,t);for(let i=0;i<e.children.length;i++)Bp(e.children[i],t.children[i],n)}class hu extends Ni{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jp(t)}),this.register(function(t){return new Kp(t)}),this.register(function(t){return new Yp(t)}),this.register(function(t){return new sm(t)}),this.register(function(t){return new rm(t)}),this.register(function(t){return new am(t)}),this.register(function(t){return new Zp(t)}),this.register(function(t){return new $p(t)}),this.register(function(t){return new Qp(t)}),this.register(function(t){return new em(t)}),this.register(function(t){return new Xp(t)}),this.register(function(t){return new tm(t)}),this.register(function(t){return new Jp(t)}),this.register(function(t){return new im(t)}),this.register(function(t){return new nm(t)}),this.register(function(t){return new Vp(t)}),this.register(function(t){return new ou(t,bt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ou(t,bt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new om(t)})}load(e,t,n,i){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let c=ss.extractUrlBase(e);r=ss.resolveURL(c,this.path)}else r=ss.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){if(i)i(c);else console.error(c);s.manager.itemError(e),s.manager.itemEnd(e)},o=new Pa(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{s.parse(c,r,function(l){t(l),s.manager.itemEnd(e)},a)}catch(l){a(l)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){if(this.pluginCallbacks.indexOf(e)===-1)this.pluginCallbacks.push(e);return this}unregister(e){if(this.pluginCallbacks.indexOf(e)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1);return this}parse(e,t,n,i){let s,r={},a={},o=new TextDecoder;if(typeof e==="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===cm){try{r[bt.KHR_BINARY_GLTF]=new lm(e)}catch(u){if(i)i(u);return}s=JSON.parse(r[bt.KHR_BINARY_GLTF].content)}else s=JSON.parse(o.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){if(i)i(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new pm(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let l=0;l<this.pluginCallbacks.length;l++){let u=this.pluginCallbacks[l](c);if(!u.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");a[u.name]=u,r[u.name]=!0}if(s.extensionsUsed)for(let l=0;l<s.extensionsUsed.length;++l){let u=s.extensionsUsed[l],d=s.extensionsRequired||[];switch(u){case bt.KHR_MATERIALS_UNLIT:r[u]=new qp;break;case bt.KHR_DRACO_MESH_COMPRESSION:r[u]=new hm(s,this.dracoLoader);break;case bt.KHR_TEXTURE_TRANSFORM:r[u]=new um;break;case bt.KHR_MESH_QUANTIZATION:r[u]=new dm;break;default:if(d.indexOf(u)>=0&&a[u]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function l1(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Xt(e,t,n){let i=e.json.materials[t];if(i.extensions&&i.extensions[n])return i.extensions[n];return null}var bt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Vp{constructor(e){this.parser=e,this.name=bt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];if(s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0)e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,o=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,l=new Ye(16777215);if(o.color!==void 0)l.setRGB(o.color[0],o.color[1],o.color[2],Pn);let u=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new pc(l),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new fc(l),c.distance=u;break;case"spot":c=new dc(l),c.distance=u,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}if(c.position.set(0,0,0),pi(c,o),o.intensity!==void 0)c.intensity=o.intensity;return c.name=t.createUniqueName(o.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e!=="light")return;return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;if(a===void 0)return null;return this._loadLight(a).then(function(o){return n._getNodeRef(t.cache,a,o)})}}class qp{constructor(){this.name=bt.KHR_MATERIALS_UNLIT}getMaterialType(){return Qn}extendParams(e,t,n){let i=[];e.color=new Ye(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Pn),e.opacity=r[3]}if(s.baseColorTexture!==void 0)i.push(n.assignTexture(e,"map",s.baseColorTexture,ci))}return Promise.all(i)}}class Xp{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();if(n.emissiveStrength!==void 0)t.emissiveIntensity=n.emissiveStrength;return Promise.resolve()}}class jp{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0)t.clearcoat=n.clearcoatFactor;if(n.clearcoatTexture!==void 0)i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture));if(n.clearcoatRoughnessFactor!==void 0)t.clearcoatRoughness=n.clearcoatRoughnessFactor;if(n.clearcoatRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture));if(n.clearcoatNormalTexture!==void 0){if(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(s,s)}}return Promise.all(i)}}class Kp{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture));return Promise.all(i)}}class Yp{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();return t.dispersion=n.dispersion!==void 0?n.dispersion:0,Promise.resolve()}}class Jp{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.iridescenceFactor!==void 0)t.iridescence=n.iridescenceFactor;if(n.iridescenceTexture!==void 0)i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture));if(n.iridescenceIor!==void 0)t.iridescenceIOR=n.iridescenceIor;if(n.iridescenceThicknessMinimum!==void 0)t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum;if(n.iridescenceThicknessMaximum!==void 0)t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum;if(n.iridescenceThicknessTexture!==void 0)i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture));return Promise.all(i)}}class Zp{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ye(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Pn)}if(n.sheenRoughnessFactor!==void 0)t.sheenRoughness=n.sheenRoughnessFactor;if(n.sheenColorTexture!==void 0)i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,ci));if(n.sheenRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture));return Promise.all(i)}}class $p{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.transmissionFactor!==void 0)t.transmission=n.transmissionFactor;if(n.transmissionTexture!==void 0)i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture));return Promise.all(i)}}class Qp{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0)i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture));t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ye().setRGB(s[0],s[1],s[2],Pn),Promise.all(i)}}class em{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IOR}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();if(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0)t.ior=1e3;return Promise.resolve()}}class tm{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0)i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];if(t.specularColor=new Ye().setRGB(s[0],s[1],s[2],Pn),n.specularColorTexture!==void 0)i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,ci));return Promise.all(i)}}class nm{constructor(e){this.parser=e,this.name=bt.EXT_MATERIALS_BUMP}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0)i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture));return Promise.all(i)}}class im{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.anisotropyStrength!==void 0)t.anisotropy=n.anisotropyStrength;if(n.anisotropyRotation!==void 0)t.anisotropyRotation=n.anisotropyRotation;if(n.anisotropyTexture!==void 0)i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture));return Promise.all(i)}}class sm{constructor(e){this.parser=e,this.name=bt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],r=t.options.ktx2Loader;if(!r)if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return t.loadTextureImage(e,s.source,r)}}class rm{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],a=i.images[r.source],o=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);if(c!==null)o=c}return n.loadTextureImage(e,r.source,o)}}class am{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],a=i.images[r.source],o=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);if(c!==null)o=c}return n.loadTextureImage(e,r.source,o)}}class ou{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported)if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return s.then(function(a){let o=i.byteOffset||0,c=i.byteLength||0,{count:l,byteStride:u}=i,d=new Uint8Array(a,o,c);if(r.decodeGltfBufferAsync)return r.decodeGltfBufferAsync(l,u,d,i.mode,i.filter).then(function(h){return h.buffer});else return r.ready.then(function(){let h=new ArrayBuffer(l*u);return r.decodeGltfBuffer(new Uint8Array(h),l,u,d,i.mode,i.filter),h})})}else return null}}class om{constructor(e){this.name=bt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Bn.TRIANGLES&&c.mode!==Bn.TRIANGLE_STRIP&&c.mode!==Bn.TRIANGLE_FAN&&c.mode!==void 0)return null;let r=n.extensions[this.name].attributes,a=[],o={};for(let c in r)a.push(this.parser.getDependency("accessor",r[c]).then((l)=>(o[c]=l,o[c])));if(a.length<1)return null;return a.push(this.parser.createNodeMesh(e)),Promise.all(a).then((c)=>{let l=c.pop(),u=l.isGroup?l.children:[l],d=c[0].count,h=[];for(let f of u){let g=new at,_=new H,p=new Ht,m=new H(1,1,1),v=new hi(f.geometry,f.material,d);for(let x=0;x<d;x++){if(o.TRANSLATION)_.fromBufferAttribute(o.TRANSLATION,x);if(o.ROTATION)p.fromBufferAttribute(o.ROTATION,x);if(o.SCALE)m.fromBufferAttribute(o.SCALE,x);v.setMatrixAt(x,g.compose(_,p,m))}let S=null;for(let x in o)if(x==="_COLOR_0"){let w=o[x];v.instanceColor=new Kn(w.array,w.itemSize,w.normalized)}else if(x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"){if(S===null){let A=v.geometry;S=new At,S.name=A.name;for(let b in A.attributes)S.setAttribute(b,A.attributes[b]);for(let b in A.morphAttributes)S.morphAttributes[b]=A.morphAttributes[b];if(A.index!==null)S.setIndex(A.index);S.morphTargetsRelative=A.morphTargetsRelative;for(let b of A.groups)S.addGroup(b.start,b.count,b.materialIndex);if(A.boundingBox!==null)S.boundingBox=A.boundingBox.clone();if(A.boundingSphere!==null)S.boundingSphere=A.boundingSphere.clone();S.drawRange.start=A.drawRange.start,S.drawRange.count=A.drawRange.count,S.userData=Object.assign({},A.userData),v.geometry=S}let w=o[x];S.setAttribute(x,new Kn(w.array,w.itemSize,w.normalized))}wt.prototype.copy.call(v,f),this.parser.assignFinalMaterial(v),h.push(v)}if(l.isGroup)return l.clear(),l.add(...h),l;return h[0]})}}var cm="glTF",za=12,zp={JSON:1313821514,BIN:5130562};class lm{constructor(e){this.name=bt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,za),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==cm)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-za,s=new DataView(e,za),r=0;while(r<i){let a=s.getUint32(r,!0);r+=4;let o=s.getUint32(r,!0);if(r+=4,o===zp.JSON){let c=new Uint8Array(e,za+r,a);this.content=n.decode(c)}else if(o===zp.BIN){let c=za+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class hm{constructor(e,t){if(!t)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=bt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},o={},c={};for(let l in r){let u=cu[l]||l.toLowerCase();a[u]=r[l]}for(let l in e.attributes){let u=cu[l]||l.toLowerCase();if(r[l]!==void 0){let d=n.accessors[e.attributes[l]],h=Pr[d.componentType];c[u]=h.name,o[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(l){return new Promise(function(u,d){i.decodeDracoFile(l,function(h){for(let f in h.attributes){let g=h.attributes[f],_=o[f];if(_!==void 0)g.normalized=_}u(h)},a,c,Pn,d)})})}}class um{constructor(){this.name=bt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0)e.channel=t.texCoord;if(t.offset!==void 0)e.offset.fromArray(t.offset);if(t.rotation!==void 0)e.rotation=t.rotation;if(t.scale!==void 0)e.repeat.fromArray(t.scale);if(t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class dm{constructor(){this.name=bt.KHR_MESH_QUANTIZATION}}class uu extends Li{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=a*2,c=a*3,l=i-t,u=(n-t)/l,d=u*u,h=d*u,f=e*c,g=f-c,_=-2*h+3*d,p=h-d,m=1-_,v=p-d+u;for(let S=0;S!==a;S++){let x=r[g+S+a],w=r[g+S+o]*l,A=r[f+S+a],b=r[f+S]*l;s[S]=m*x+v*w+_*A+p*b}return s}}var h1=new Ht;class fm extends uu{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return h1.fromArray(s).normalize().toArray(s),s}}var Bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Pr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gp={9728:Yn,9729:mn,9984:Oo,9985:mr,9986:Ms,9987:Jn},Hp={33071:pr,33648:Uo,10497:fr},su={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},u1={CUBICSPLINE:void 0,LINEAR:Vo,STEP:ch},ru={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function d1(e){if(e.DefaultMaterial===void 0)e.DefaultMaterial=new Mr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yi});return e.DefaultMaterial}function Ns(e,t,n){for(let i in n.extensions)if(e[i]===void 0)t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=n.extensions[i]}function pi(e,t){if(t.extras!==void 0)if(typeof t.extras==="object")Object.assign(e.userData,t.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras)}function f1(e,t,n){let i=!1,s=!1,r=!1;for(let l=0,u=t.length;l<u;l++){let d=t[l];if(d.POSITION!==void 0)i=!0;if(d.NORMAL!==void 0)s=!0;if(d.COLOR_0!==void 0)r=!0;if(i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(e);let a=[],o=[],c=[];for(let l=0,u=t.length;l<u;l++){let d=t[l];if(i){let h=d.POSITION!==void 0?n.getDependency("accessor",d.POSITION):e.attributes.position;a.push(h)}if(s){let h=d.NORMAL!==void 0?n.getDependency("accessor",d.NORMAL):e.attributes.normal;o.push(h)}if(r){let h=d.COLOR_0!==void 0?n.getDependency("accessor",d.COLOR_0):e.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],h=l[2];if(i)e.morphAttributes.position=u;if(s)e.morphAttributes.normal=d;if(r)e.morphAttributes.color=h;return e.morphTargetsRelative=!0,e})}function p1(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,i=t.weights.length;n<i;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++)e.morphTargetDictionary[n[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function m1(e){let t,n=e.extensions&&e.extensions[bt.KHR_DRACO_MESH_COMPRESSION];if(n)t="draco:"+n.bufferView+":"+n.indices+":"+au(n.attributes);else t=e.indices+":"+au(e.attributes)+":"+e.mode;if(e.targets!==void 0)for(let i=0,s=e.targets.length;i<s;i++)t+=":"+au(e.targets[i]);return t}function au(e){let t="",n=Object.keys(e).sort();for(let i=0,s=n.length;i<s;i++)t+=n[i]+":"+e[n[i]]+";";return t}function lu(e){switch(e){case Int8Array:return .007874015748031496;case Uint8Array:return .00392156862745098;case Int16Array:return 3051850947599719e-20;case Uint16Array:return 15259021896696422e-21;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function g1(e){if(e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0)return"image/webp";if(e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var b1=new at;class pm{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new l1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let o=a.match(/Version\/(\d+)/);i=n&&o?parseInt(o[1],10):-1,s=a.indexOf("Firefox")>-1,r=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||n&&i<17||s&&r<98)this.textureLoader=new wr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);else this.textureLoader=new gc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Pa(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),this.options.withCredentials||this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return Ns(s,a,i),pi(a,i),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(a)})).then(function(){for(let o of a.scenes)o.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i].joints;for(let a=0,o=r.length;a<o;a++)e[r[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let r=e[i];if(r.mesh!==void 0){if(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0)n[r.mesh].isSkinnedMesh=!0}if(r.camera!==void 0)this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){if(t===void 0)return;if(e.refs[t]===void 0)e.refs[t]=e.uses[t]=0;e.refs[t]++}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(r,a)=>{let o=this.associations.get(r);if(o!=null)this.associations.set(a,o);for(let[c,l]of r.children.entries())s(l,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,r){n.load(ss.resolveURL(t.uri,i.path),s,void 0,function(){r(Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let r=su[i.type],a=Pr[i.componentType],o=i.normalized===!0,c=new a(i.count*r);return Promise.resolve(new Kt(c,r,o))}let s=[];if(i.bufferView!==void 0)s.push(this.getDependency("bufferView",i.bufferView));else s.push(null);if(i.sparse!==void 0)s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView));return Promise.all(s).then(function(r){let a=r[0],o=su[i.type],c=Pr[i.componentType],l=c.BYTES_PER_ELEMENT,u=l*o,d=i.byteOffset||0,h=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,f=i.normalized===!0,g,_;if(h&&h!==u){let p=Math.floor(d/h),m="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(m);if(!v)g=new c(a,p*h,i.count*h/l),v=new xr(g,h/l),t.cache.add(m,v);_=new Ki(v,o,d%h/l,f)}else{if(a===null)g=new c(i.count*o);else g=new c(a,d,i.count*o);_=new Kt(g,o,f)}if(i.sparse!==void 0){let p=su.SCALAR,m=Pr[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,S=i.sparse.values.byteOffset||0,x=new m(r[1],v,i.sparse.count*p),w=new c(r[2],S,i.sparse.count*o);if(a!==null)_=new Kt(_.array.slice(),_.itemSize,_.normalized);_.normalized=!1;for(let A=0,b=x.length;A<b;A++){let y=x[A];if(_.setX(y,w[A*o]),o>=2)_.setY(y,w[A*o+1]);if(o>=3)_.setZ(y,w[A*o+2]);if(o>=4)_.setW(y,w[A*o+3]);if(o>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}_.normalized=f}return _})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s],a=this.textureLoader;if(r.uri){let o=n.manager.getHandler(r.uri);if(o!==null)a=o}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,r=s.textures[e],a=s.images[t],o=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,n).then(function(l){if(l.flipY=!1,l.name=r.name||a.name||"",l.name===""&&typeof a.uri==="string"&&a.uri.startsWith("data:image/")===!1)l.name=a.uri;let d=(s.samplers||{})[r.sampler]||{};return l.magFilter=Gp[d.magFilter]||mn,l.minFilter=Gp[d.minFilter]||Jn,l.wrapS=Hp[d.wrapS]||fr,l.wrapT=Hp[d.wrapT]||fr,l.generateMipmaps=!l.isCompressedTexture&&l.minFilter!==Yn&&l.minFilter!==mn,i.associations.set(l,{textures:e}),l}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then((d)=>d.clone());let r=i.images[e],a=self.URL||self.webkitURL,o=r.uri||"",c=!1,l;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(d){return new Promise(function(h,f){t.parse(d,h,f)})});else{if(r.bufferView!==void 0)o=n.getDependency("bufferView",r.bufferView).then(function(d){c=!0;let h=new Blob([d],{type:r.mimeType});return o=a.createObjectURL(h),o});else if(r.uri===void 0)throw Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");l=Promise.resolve(o).then(function(d){return new Promise(function(h,f){let g=h;if(t.isImageBitmapLoader===!0)g=function(_){let p=new Wt(_);p.needsUpdate=!0,h(p)};t.load(ss.resolveURL(d,s.path),g,void 0,f)})})}let u=l.then(function(d){if(c===!0)a.revokeObjectURL(o);return pi(d,r),d.userData.mimeType=r.mimeType||g1(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0)r=r.clone(),r.channel=n.texCoord;if(s.extensions[bt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[bt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let o=s.associations.get(r);r=s.extensions[bt.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),s.associations.set(r,o)}}if(i!==void 0)r.colorSpace=i;return e[t]=r,r})}assignFinalMaterial(e){let{geometry:t,material:n}=e,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,o=this.cache.get(a);if(!o)o=new Ta,Mn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(a,o);n=o}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,o=this.cache.get(a);if(!o)o=new wa,Mn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(a,o);n=o}if(i||s||r){let a="ClonedMaterial:"+n.uuid+":";if(i)a+="derivative-tangents:";if(s)a+="vertex-colors:";if(r)a+="flat-shading:";let o=this.cache.get(a);if(!o){if(o=n.clone(),s)o.vertexColors=!0;if(r)o.flatShading=!0;if(i){if(o.normalScale)o.normalScale.y*=-1;if(o.clearcoatNormalScale)o.clearcoatNormalScale.y*=-1}this.cache.add(a,o),this.associations.set(o,this.associations.get(n))}n=o}e.material=n}getMaterialType(){return Mr}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],r,a={},o=s.extensions||{},c=[];if(o[bt.KHR_MATERIALS_UNLIT]){let u=i[bt.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new Ye(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Pn),a.opacity=d[3]}if(u.baseColorTexture!==void 0)c.push(t.assignTexture(a,"map",u.baseColorTexture,ci));if(a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0)c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture));r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}if(s.doubleSided===!0)a.side=Vt;let l=s.alphaMode||ru.OPAQUE;if(l===ru.BLEND)a.transparent=!0,a.depthWrite=!1;else if(a.transparent=!1,l===ru.MASK)a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5;if(s.normalTexture!==void 0&&r!==Qn){if(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Ee(1,1),s.normalTexture.scale!==void 0){let u=s.normalTexture.scale;a.normalScale.set(u,u)}}if(s.occlusionTexture!==void 0&&r!==Qn){if(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0)a.aoMapIntensity=s.occlusionTexture.strength}if(s.emissiveFactor!==void 0&&r!==Qn){let u=s.emissiveFactor;a.emissive=new Ye().setRGB(u[0],u[1],u[2],Pn)}if(s.emissiveTexture!==void 0&&r!==Qn)c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,ci));return Promise.all(c).then(function(){let u=new r(a);if(s.name)u.name=s.name;if(pi(u,s),t.associations.set(u,{materials:e}),s.extensions)Ns(i,u,s);return u})}createUniqueName(e){let t=Mt.sanitizeNodeName(e||"");if(t in this.nodeNamesUsed)return t+"_"+ ++this.nodeNamesUsed[t];else return this.nodeNamesUsed[t]=0,t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[bt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(o){return Wp(o,a,t)})}let r=[];for(let a=0,o=e.length;a<o;a++){let c=e[a],l=m1(c),u=i[l];if(u)r.push(u.promise);else{let d;if(c.extensions&&c.extensions[bt.KHR_DRACO_MESH_COMPRESSION])d=s(c);else d=Wp(new At,c,t);if(c.mode===Bn.TRIANGLE_STRIP)d=d.then((h)=>iu(h,ba));else if(c.mode===Bn.TRIANGLE_FAN)d=d.then((h)=>iu(h,br));i[l]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],r=s.primitives,a=[];for(let o=0,c=r.length;o<c;o++){let l=r[o].material===void 0?d1(this.cache):this.getDependency("material",r[o].material);a.push(l)}return a.push(t.loadGeometries(r)),Promise.all(a).then(async function(o){let c=o.slice(0,o.length-1),l=o[o.length-1],u=[];for(let h=0,f=l.length;h<f;h++){let g=l[h],_=r[h],p,m=c[h];if(_.mode===Bn.TRIANGLES||_.mode===Bn.TRIANGLE_STRIP||_.mode===Bn.TRIANGLE_FAN||_.mode===void 0){let v=s.isSkinnedMesh===!0,S=g.hasAttribute("skinIndex")&&g.hasAttribute("skinWeight");if(v&&S===!1)console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.");if(p=v&&S?new vr(g,m):new Et(g,m),p.isSkinnedMesh===!0)p.normalizeSkinWeights()}else if(_.mode===Bn.LINES)p=new Qo(g,m);else if(_.mode===Bn.LINE_STRIP)p=new yr(g,m);else if(_.mode===Bn.LINE_LOOP)p=new ec(g,m);else if(_.mode===Bn.POINTS)p=new $i(g,m);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+_.mode);if(Object.keys(p.geometry.morphAttributes).length>0)p1(p,s);if(p.name=t.createUniqueName(s.name||"mesh_"+e),pi(p,s),_.extensions)Ns(i,p,_);t.assignFinalMaterial(p),u.push(p)}for(let h=0,f=u.length;h<f;h++)t.associations.set(u[h],{meshes:e,primitives:h});if(u.length===1){if(s.extensions)Ns(i,u[0],s);return u[0]}let d=new Ot;if(s.extensions)Ns(i,d,s);t.associations.set(d,{meshes:e});for(let h=0,f=u.length;h<f;h++)d.add(u[h]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(n.type==="perspective")t=new cn(In.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6);else if(n.type==="orthographic")t=new Tr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar);if(n.name)t.name=this.createUniqueName(n.name);return pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));if(t.inverseBindMatrices!==void 0)n.push(this.getDependency("accessor",t.inverseBindMatrices));else n.push(null);return Promise.all(n).then(function(i){let s=i.pop(),r=i,a=[],o=[];for(let c=0,l=r.length;c<l;c++){let u=r[c];if(u){a.push(u);let d=new at;if(s!==null)d.fromArray(s.array,c*16);o.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ma(a,o)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,r=[],a=[],o=[],c=[],l=[];for(let u=0,d=i.channels.length;u<d;u++){let h=i.channels[u],f=i.samplers[h.sampler],g=h.target,_=g.node,p=i.parameters!==void 0?i.parameters[f.input]:f.input,m=i.parameters!==void 0?i.parameters[f.output]:f.output;if(g.node===void 0)continue;r.push(this.getDependency("node",_)),a.push(this.getDependency("accessor",p)),o.push(this.getDependency("accessor",m)),c.push(f),l.push(g)}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l)]).then(function(u){let d=u[0],h=u[1],f=u[2],g=u[3],_=u[4],p=[];for(let v=0,S=d.length;v<S;v++){let x=d[v],w=h[v],A=f[v],b=g[v],y=_[v];if(x===void 0)continue;if(x.updateMatrix)x.updateMatrix();let P=n._createAnimationTracks(x,w,A,b,y);if(P)for(let z=0;z<P.length;z++)p.push(P[z])}let m=new lr(s,void 0,p);return pi(m,i),m})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];if(i.mesh===void 0)return null;return n.getDependency("mesh",i.mesh).then(function(s){let r=n._getNodeRef(n.meshCache,i.mesh,s);if(i.weights!==void 0)r.traverse(function(a){if(!a.isMesh)return;for(let o=0,c=i.weights.length;o<c;o++)a.morphTargetInfluences[o]=i.weights[o]});return r})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),r=[],a=i.children||[];for(let c=0,l=a.length;c<l;c++)r.push(n.getDependency("node",a[c]));let o=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),o]).then(function(c){let l=c[0],u=c[1],d=c[2];if(d!==null)l.traverse(function(h){if(!h.isSkinnedMesh)return;h.bind(d,b1)});for(let h=0,f=u.length;h<f;h++)l.add(u[h]);if(l.userData.pivot!==void 0&&u.length>0){let h=l.userData.pivot,f=u[0];l.pivot=new H().fromArray(h),l.position.x-=h[0],l.position.y-=h[1],l.position.z-=h[2],f.position.set(0,0,0),delete l.userData.pivot}return l})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],r=s.name?i.createUniqueName(s.name):"",a=[],o=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});if(o)a.push(o);if(s.camera!==void 0)a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)}));return i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let l;if(s.isBone===!0)l=new ya;else if(c.length>1)l=new Ot;else if(c.length===1)l=c[0];else l=new wt;if(l!==c[0])for(let u=0,d=c.length;u<d;u++)l.add(c[u]);if(s.name)l.userData.name=s.name,l.name=r;if(pi(l,s),s.extensions)Ns(n,l,s);if(s.matrix!==void 0){let u=new at;u.fromArray(s.matrix),l.applyMatrix4(u)}else{if(s.translation!==void 0)l.position.fromArray(s.translation);if(s.rotation!==void 0)l.quaternion.fromArray(s.rotation);if(s.scale!==void 0)l.scale.fromArray(s.scale)}if(!i.associations.has(l))i.associations.set(l,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(l);i.associations.set(l,{...u})}return i.associations.get(l).nodes=e,l}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Ot;if(n.name)s.name=i.createUniqueName(n.name);if(pi(s,n),n.extensions)Ns(t,s,n);let r=n.nodes||[],a=[];for(let o=0,c=r.length;o<c;o++)a.push(i.getDependency("node",r[o]));return Promise.all(a).then(function(o){for(let l=0,u=o.length;l<u;l++){let d=o[l];if(d.parent!==null)s.add(kp(d));else s.add(d)}let c=(l)=>{let u=new Map;for(let[d,h]of i.associations)if(d instanceof Mn||d instanceof Wt)u.set(d,h);return l.traverse((d)=>{let h=i.associations.get(d);if(h!=null)u.set(d,h)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let r=[],a=e.name?e.name:e.uuid,o=[];function c(h){if(h.morphTargetInfluences)o.push(h.name?h.name:h.uuid)}if(rs[s.path]===rs.weights){if(c(e),e.isGroup)e.children.forEach(c)}else o.push(a);let l;switch(rs[s.path]){case rs.weights:l=ts;break;case rs.rotation:l=ns;break;case rs.translation:case rs.scale:l=Ps;break;default:switch(n.itemSize){case 1:l=ts;break;case 2:case 3:default:l=Ps;break}break}let u=i.interpolation!==void 0?u1[i.interpolation]:Vo,d=this._getArrayFromAccessor(n);for(let h=0,f=o.length;h<f;h++){let g=new l(o[h]+"."+rs[s.path],t.array,d,u);if(i.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(g);r.push(g)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=lu(t.constructor),i=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){return new(this instanceof ns?fm:uu)(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function x1(e,t,n){let i=t.attributes,s=new On;if(i.POSITION!==void 0){let o=n.json.accessors[i.POSITION],{min:c,max:l}=o;if(c!==void 0&&l!==void 0){if(s.set(new H(c[0],c[1],c[2]),new H(l[0],l[1],l[2])),o.normalized){let u=lu(Pr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let o=new H,c=new H;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let h=n.json.accessors[d.POSITION],{min:f,max:g}=h;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let _=lu(Pr[h.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}e.boundingBox=s;let a=new gn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,e.boundingSphere=a}function Wp(e,t,n){let i=t.attributes,s=[];function r(a,o){return n.getDependency("accessor",a).then(function(c){e.setAttribute(o,c)})}for(let a in i){let o=cu[a]||a.toLowerCase();if(o in e.attributes)continue;s.push(r(i[a],o))}if(t.indices!==void 0&&!e.index){let a=n.getDependency("accessor",t.indices).then(function(o){e.setIndex(o)});s.push(a)}if(gt.workingColorSpace!==Pn&&"COLOR_0"in i)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`);return pi(e,t),x1(e,t,n),Promise.all(s).then(function(){return t.targets!==void 0?f1(e,t.targets,n):e})}var mm=function(){var e="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",n=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=="object")return{supported:!1};var s=WebAssembly.validate(n)?o(t):o(e),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){var v=new Uint8Array(m.length);for(var S=0;S<m.length;++S){var x=m.charCodeAt(S);v[S]=x>96?x-97:x>64?x-39:x+4}var w=0;for(var S=0;S<m.length;++S)v[w++]=v[S]<60?i[v[S]]:(v[S]-60)*64+v[++S];return v.buffer.slice(0,w)}function c(m,v,S,x,w,A,b){var y=m.exports.sbrk,P=x+3&-4,z=y(P*w),L=y(A.length),O=new Uint8Array(m.exports.memory.buffer);O.set(A,L);var F=v(z,x,w,L,A.length);if(F==0&&b)b(z,P,w);if(S.set(O.subarray(z,z+x*w)),y(z-y(0)),F!=0)throw Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],h=0;function f(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(S){var x=S.data;v.pending-=x.count,v.requests[x.id][x.action](x.value),delete v.requests[x.id]},v}function g(m){var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+c.toString()+p.toString(),S=new Blob([v],{type:"text/javascript"}),x=URL.createObjectURL(S);for(var w=d.length;w<m;++w)d[w]=f(x);for(var w=m;w<d.length;++w)d[w].object.postMessage({});d.length=m,URL.revokeObjectURL(x)}function _(m,v,S,x,w){var A=d[0];for(var b=1;b<d.length;++b)if(d[b].pending<A.pending)A=d[b];return new Promise(function(y,P){var z=new Uint8Array(S),L=++h;A.pending+=m,A.requests[L]={resolve:y,reject:P},A.object.postMessage({id:L,count:m,size:v,source:z,mode:x,filter:w},[z.buffer])})}function p(m){var v=m.data;self.ready.then(function(S){if(!v.id)return self.close();try{var x=new Uint8Array(v.count*v.size);c(S,S.exports[v.mode],x,v.count,v.size,v.source,S.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(w){self.postMessage({id:v.id,count:v.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,v,S,x,w){c(r,r.exports.meshopt_decodeVertexBuffer,m,v,S,x,r.exports[l[w]])},decodeIndexBuffer:function(m,v,S,x){c(r,r.exports.meshopt_decodeIndexBuffer,m,v,S,x)},decodeIndexSequence:function(m,v,S,x){c(r,r.exports.meshopt_decodeIndexSequence,m,v,S,x)},decodeGltfBuffer:function(m,v,S,x,w,A){c(r,r.exports[u[w]],m,v,S,x,r.exports[l[A]])},decodeGltfBufferAsync:function(m,v,S,x,w){if(d.length>0)return _(m,v,S,u[x],l[w]);return a.then(function(){var A=new Uint8Array(m*v);return c(r,r.exports[u[x]],A,m,v,S,r.exports[l[w]]),A})}}}();var _1=new hu().setMeshoptDecoder(mm),{PI:v1,sin:Ds,cos:Ec}=Math,Fi=(e,t,n)=>In.smoothstep(n,e,t),gm=new H,_n=(e)=>({value:e});function bm(e,t,n,i){let s={paint:_n(e.map||null),relief:_n(e.normalMap||null),glaze:_n(e.roughnessMap||null),base:_n(e.color.clone()),varnish:_n(e.roughness??.7),scaleN:_n(Math.abs(e.normalScale?.x??1)),hasMap:_n(!!e.map),hasNormal:_n(!!e.normalMap),hasORM:_n(!!e.roughnessMap),emit:_n(e.emissive.clone().multiplyScalar(e.emissiveIntensity)),blend:t,far:_n(n),glow:i,clear:_n(e.transparent)};return new Dt({side:Vt,uniforms:s,vertexColors:!0,transparent:e.transparent,depthWrite:e.depthWrite,vertexShader:`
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
 }`})}var du={};async function y1(e,t){let n=await du[e];delete du[e];let i=await(n?.ok?n.arrayBuffer():Qa("./"+e+".glb.gz?v=c7463c89"));if(new Uint8Array(i)[0]===31)i=await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return await t?.(),_1.parseAsync(i,"")}var S1=_n(0);async function xm(e,t,n){let i=await y1(e+(t?"-far":""),n),s=i.scene,r=(h)=>s.getObjectByName(h),a=new bc(s),o=_n(1),c=_n(0),l=new Set,u=new Map;for(let h of i.animations)a.clipAction(h).play();if(e==="budgie")r("CoinTrail").removeFromParent(),r("Courier").parent.position.set(0,0,0);if(e==="pony")s.position.set(43.14,10.06,-140.25),s.scale.setScalar(3.24);if(e==="sudoku")s.position.set(22,2.88,-116),s.scale.setScalar(5.967);let d=r("MissingFive");return s.traverse((h)=>{if(!h.isMesh)return;let f=h.material;for(let g of[f.map,f.normalMap,f.roughnessMap])if(g)g.anisotropy=4,l.add(g);if(h.parent===d){h.material=bm(f,o,t,c);return}if(!u.has(f))u.set(f,bm(f,o,t,S1));h.material=u.get(f)}),{root:s,find:r,mixer:a,glow:c,blend:o,textures:l}}function Ga(e,t,n,i,s,r,a=.48){let o=new Dt({transparent:!0,depthWrite:!1,uniforms:{density:_n(a)},vertexShader:"varying vec2 p; void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p; uniform float density; void main(){float a=max(0.,1.-dot(p,p));gl_FragColor=vec4(.134,.087,.197,a*a*density);}"}),c=new Et(new Ii(s,r),o);return c.rotation.x=-v1/2,c.position.set(t,n,i),e.add(c),c}function M1(e){let t=new Ot;e.add(t),t.position.set(43.14,10.06,-140.25),t.scale.setScalar(3.24),Ga(t,-.028,.105,0,1.46,.75,.49);for(let[l,u]of[[.035,.12],[-.11,-.05],[-.26,-.22]])Ga(t,l,.106,u,.361,.33,.79);Ga(t,0,-.002,0,2.7,2.71,.6);let n=new Ot;e.add(n),n.position.set(22,2.88,-116),n.scale.setScalar(5.967);for(let l of[-1,1])for(let u of[-.61,.75])Ga(n,l*1.36,.375,u,.67,.67,.72);let i=new Zo(new va({color:16756007,transparent:!0,depthWrite:!1,blending:fa})),s=document.createElement("canvas");s.width=s.height=64;let r=s.getContext("2d"),a=r.createRadialGradient(32,32,1,32,32,32);a.addColorStop(0,"#fff"),a.addColorStop(.42,"#ffffff6b"),a.addColorStop(1,"#ffffff00"),r.fillStyle=a,r.fillRect(0,0,64,64),i.material.map=new nc(s),e.add(i);let o=i.clone();o.material=i.material.clone(),o.position.set(22,7.77,-115.28),o.scale.setScalar(4.44),e.add(o);let c=Ga(n,0,.683,.102,.456,.456,.68);return c.rotation.x+=.277,(l,u)=>{if(t.visible=l>1.3,n.visible=l>.88&&l<2.66,o.visible=i.visible=!!u&&n.visible,!i.visible)return;let d=u.find("MissingFive");d.localToWorld(gm.set(0,.039,0)),i.position.copy(gm),i.position.y-=.53,i.position.z-=.33;let h=d.position.y;i.scale.setScalar(5.8+h*2.35),i.material.opacity=.23+.127*u.glow.value,o.material.opacity=.49+.23*h,c.material.uniforms.density.value=.66-.42*h}}var _m=[-1,0,1].flatMap((e)=>[-1,0,1].flatMap((t)=>[-1,0,1].map((n)=>new H(e,t,n)))).filter((e)=>e.lengthSq());function w1(e){let t=[],n=new H;e.root.updateMatrixWorld(!0);for(let i of["WingL","WingR","Tail","Head","Letter"]){let s=e.find(i),r=s.matrixWorld.clone().invert(),a=_m.map(()=>[-1/0,new H]);s.traverse((o)=>{if(!o.isMesh)return;let c=o.geometry.attributes.position,l=r.clone().multiply(o.matrixWorld);for(let u=0;u<c.count;u+=2)n.fromBufferAttribute(c,u).applyMatrix4(l),_m.forEach((d,h)=>{let f=n.dot(d);if(f>a[h][0])a[h][0]=f,a[h][1].copy(n)})});for(let o of a)t.push([s,o[1]])}return t}var T1=new H,A1=new Ht;function E1(e,t,n){let i=Math.tan(e.fov*Math.PI/360)*.946,s=i*e.aspect,r=-1/0,a=1/0,o=-1/0,c=1/0;t.updateMatrixWorld(!0);for(let[u,d]of n){let h=T1.copy(d).applyMatrix4(u.matrixWorld).applyMatrix4(e.matrixWorldInverse);r=Math.max(r,s*h.z-h.x),a=Math.min(a,-s*h.z-h.x),o=Math.max(o,i*h.z-h.y),c=Math.min(c,-i*h.z-h.y)}let l=Math.max(0,(r-a)/(2*s),(o-c)/(2*i));t.position.x+=Math.max(r-l*s,Math.min(0,a+l*s)),t.position.y+=Math.max(o-l*i,Math.min(0,c+l*i)),t.position.z-=l}function R1(e,t,n,i){let s=new Ot;t.add(s);let r=new gn(new H(22,5,-116),15),a=new gn(new H(43.14,12.88,-140.25),5.6),o={budgie:!0,sudoku:!0,pony:!0},c={budgie:{},sudoku:{},pony:{}};function l(h,f,g){if(h==="budgie")f.tips=w1(f);f.born=performance.now(),c[h][g?"far":"near"]=f,f.root.visible=!1,(h==="budgie"?s:e).add(f.root),n()}function u(h,f,g,_){let p=c[h];if(!p.near)f=0;if(!p.far)f=1;if(p.near&&p.far){let m=p.near.born>p.far.born?p.near:p.far,v=Fi(0,320,performance.now()-m.born);if(f=m===p.near?f*v:1-(1-f)*v,v<1)requestAnimationFrame(n)}for(let m of[p.near,p.far]){if(!m)continue;if(m.root.visible=o[h]&&(m===p.near?f>0:f<1),m.root.visible)m.blend.value=f,m.mixer.setTime(g),_(m)}return f>0?p.near:p.far}function d(h,f,g,_,p,m,v,S,x){o.pony=x.intersectsSphere(a),o.sudoku=x.intersectsSphere(r);let w=1-Fi(.09,.56,h),A=u("budgie",Math.max(S,Fi(.39,.575,_)),g,(y)=>{let P=y.find("Courier"),z=y.find("Head"),L=y.find("Letter"),O=Fi(-.32,.81,Ec(m));P.rotation.set(-.06-.231*O,.676*O,.015,"YXZ"),z.rotation.set(.16*O,-.578*O-.205*w+.082*Ds(g*1.6),.155*O+.061*Ds(g*1.87),"YXZ");let F=y.find("Tail");F.rotation.x=-.267+.048*(1-Ec(2*g*Math.PI));let M=Ds(g*7.64)*(.094+.403*(.5+.5*Ec(g*2.35))**2);for(let D of[-1,1])y.find(D===1?"WingR":"WingL").rotation.set(.153*O+.249*(1-O),-.518*O-.035*(1-O),-.085*O+D*(M*(1-.59*w)-.285*w-.136*(1-O)),"YXZ");L.position.set(.209-p*(v?1.06:.48),-.29-p*.668,.733+p*1.26),L.rotation.set(-.21+.047*Ds(g*3.25),.087-.21*p,-.117-.126*p+.028*Ds(g*2.9)),L.scale.setScalar(.883+(v?.457:.654)*p)});E1(t,s,A.tips);let b=u("sudoku",1-Fi(.245,.43,Math.abs(f-2)),g,(y)=>{let P=y.find("MissingFive"),z=P.position.y;P.quaternion.slerp(A1,1-Fi(.11,.29,z)),P.scale.setScalar(1+Fi(.11,.85,z)*.49),P.position.z=-(v?1.47:1.236)*Fi(.11,.843,z),y.glow.value=.68+.62*Math.exp(-z*4.8)+.12*Ds(3*g)});u("pony",1-Fi(.25,.455,Math.abs(f-3)),g,(y)=>{for(let P of[-1,1]){let z=y.find("Ear"+P);z.rotation.z=-P*(.44+.29*Ds(g*16)*Math.pow(.5+.5*Ec(g*2+P),14))}}),i(f,o.sudoku?b:null)}return{courier:s,run:d,add:l}}async function vm(e,t,n,i,s){let{courier:r,run:a,add:o}=R1(t,n,i,M1(t));await Promise.all([["budgie",!1],["sudoku",!0],["pony",!0]].map(async([p,m])=>o(p,await xm(p,m),m)));let l=()=>new Promise((p)=>requestAnimationFrame(p));async function u(){let p=performance.now();while(document.body.classList.contains("in-flight")&&performance.now()-p<4200)await l()}async function d(){await new Promise((p)=>requestAnimationFrame(()=>"requestIdleCallback"in window?requestIdleCallback(p,{timeout:160}):setTimeout(p,16))),await u()}async function h(p){let m=[];p.traverse((v)=>{if(v.isMesh||v.isPoints)m.push(v)});while(m.length){await u();let v=new Ot,S=new Map,x=new Set;t.traverseVisible((A)=>x.add(A.geometry));let w=0;while(m.length&&(!w||w+m[0].geometry.attributes.position.count<9e3)){let A=m.shift(),b=A.geometry;if(S.has(b)||x.has(b))continue;w+=b.attributes.position.count,S.set(b,b.drawRange.count),b.drawRange.count=0;let y=A.isPoints?new $i(b,A.material):A.isInstancedMesh?new hi(b,A.material,0):A.isSkinnedMesh?new vr(b,A.material):new Et(b,A.material);if(A.isSkinnedMesh)y.bind(A.skeleton,A.bindMatrix);if(A.isInstancedMesh)Object.assign(y,{count:A.count,instanceMatrix:A.instanceMatrix,instanceColor:A.instanceColor});y.frustumCulled=!1,v.add(y)}t.add(v),i();try{await new Promise((A)=>requestAnimationFrame(A))}finally{t.remove(v);for(let[A,b]of S)A.drawRange.count=b;i()}}}async function f(p,m){let v=await xm(p,m,d);await d(),await e.compileAsync(v.root,n,t);for(let S of v.textures){if(!m)await d();e.initTexture(S)}await h(v.root),o(p,v,m)}let g=(p)=>console.warn("Flight detail unavailable",p);async function _(){await d(),await h(s.world);for(let p of["sudoku","pony"]){await d();try{await f(p,!1)}catch(m){g(m)}}await h(s.city),await f("budgie",!0).catch(g)}await e.compileAsync(t,n);for(let p of["sudoku","pony"])du[p]=fetch("./"+p+".glb.gz?v=c7463c89").catch(()=>null);return requestAnimationFrame(()=>requestAnimationFrame(_)),{courier:r,run:a}}var Ha=new H;function zn(e,t,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ha.copy(t),Ha[i]=0,Ha.normalize();let l=.5*a/(a+o),u=1-Ha.angleTo(e)/c;if(Math.sign(Ha[n])===1)return u*l;else return o/(a+o)+l+l*(1-u)}class Rc extends ui{constructor(e=1,t=1,n=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new H,c=new H,l=new H(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,f=u.length/6,g=new H,_=.5/r;for(let p=0,m=0;p<u.length;p+=3,m+=2)switch(o.fromArray(u,p),c.copy(o),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),u[p+0]=l.x*Math.sign(o.x)+c.x*s,u[p+1]=l.y*Math.sign(o.y)+c.y*s,u[p+2]=l.z*Math.sign(o.z)+c.z*s,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/f)){case 0:g.set(1,0,0),h[m+0]=zn(g,c,"z","y",s,n),h[m+1]=1-zn(g,c,"y","z",s,t);break;case 1:g.set(-1,0,0),h[m+0]=1-zn(g,c,"z","y",s,n),h[m+1]=1-zn(g,c,"y","z",s,t);break;case 2:g.set(0,1,0),h[m+0]=1-zn(g,c,"x","z",s,e),h[m+1]=zn(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),h[m+0]=1-zn(g,c,"x","z",s,e),h[m+1]=1-zn(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),h[m+0]=1-zn(g,c,"x","y",s,e),h[m+1]=1-zn(g,c,"y","x",s,t);break;case 5:g.set(0,0,-1),h[m+0]=zn(g,c,"x","y",s,e),h[m+1]=1-zn(g,c,"y","x",s,t);break}}static fromJSON(e){return new Rc(e.width,e.height,e.depth,e.segments,e.radius)}}var{sin:Ft,cos:kt,PI:Cc}=Math,as=2*Cc;function ym(e,t,n){let i=new Ot;e.add(i),i.position.set(0,4.49,-84);let s=new Sr([[0,-.116],[.573,-.116],[.601,-.144],[.638,-.167],[.706,-.151],[.732,-.104],[.732,.104],[.706,.151],[.638,.167],[.601,.144],[.573,.116],[0,.116]].map(([F,M])=>new Ee(F,M)),48).rotateX(Cc/2),r=new Dt({vertexShader:`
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
 }`}),a=new hi(s,r,13),o=[];i.add(a);for(let F=0;F<13;F++){let M=F*as/13,D=new wt;D.position.set(3.84*kt(M),3.84*Ft(M),-1.17*Ft(2*M)),o.push(D)}let c=[];for(let F=0;F<13;F++){let M=F*as/13,D=3.84*kt(M),C=-84-1.17*Ft(M*2);for(let R=0;R<8;R++){let Q=.14+.46*(.5+.5*kt(F*13+R*4.9));c.push(new Ii(Q,.025+.016*(R%3)).rotateX(-Cc/2).translate(D+.27*Ft(R+F*4),-.131,C+.254*R))}}e.add(new Et(nu(c),new Qn({color:16768389,toneMapped:!1})));let l=new Ot,u=new Ot;e.add(l,u),l.position.set(43.14,10.06,-140.25),u.position.set(22,0,-116);let d=213,h=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,f=new Dt({vertexColors:!0,side:Vt,uniforms:{atlas:{value:t}},vertexShader:`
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
  }`}),g=[];function _(F,M){let D=F.attributes.position,C=F.attributes.normal,R=new Float32Array(D.count*3),Q=new Ye(M);for(let B=0;B<D.count;B++){let X=.66+.155*C.getZ(B)+.54*C.getY(B)-.25*C.getX(B);R[B*3]=Q.r*X,R[B*3+1]=Q.g*(.07+X*.88),R[B*3+2]=Q.b*(.35+X*.57)}F.setAttribute("color",new Kt(R,3)),g.push(F.index?F.toNonIndexed():F)}function p(F){let M=new Et(nu(g),f);F.add(M),g.length=0}let m=[15911062,16767143,16106897,16768688];function v(F,M,D,C,R,Q,B=0,X=.047){_(new Rc(F,M,D,1,X).rotateY(B).translate(C,R,Q),m[Math.floor(h()*4)])}for(let F=0;F<3;F++)for(let M=0;M<8;M++){let D=(M-3.5)*2.29;for(let C of[-1,1])v(2.269,.954,1.14,D,F*.97+.455,C*9.14),v(2.164,.954,.88,C*8.81,F*.97+.455,(M-3.5)*2.183,Cc/2)}_(new ui(17.78,3.02,18.55).translate(0,1.36,0),12160360),p(u),_(new Es(10.94,15.92,10.24,64).translate(0,-5.18,0),2446153);let S=[13889786,16770723,12248557,15135950,16773335];for(let F=0;F<3;F++)for(let M=0;M<31;M++){let D=as*(M+.491*F)/31,C=12.02+F*1.52+h()*.63,R=2.06+h()*.69,Q=4.16+h()*1.08,B=(h()-.5)*.064;n(Ft(D+B)*C,-2.36-F*3.47+h()*.65,kt(D+B)*C,Q,R,S[(M+F*3)%5])}_(new Es(10.98,10.98,.16,64).translate(0,-.081,0),15911315);for(let F=0;F<28;F++){let M=as*F/28;if(v(2.364,.59,.79,10.75*Ft(M),.13,10.75*kt(M),M),v(2.373,.18,.91,10.75*Ft(M),.48,10.75*kt(M),M),F%3===0)_(new Es(.49,.53,1.31,18).translate(10.72*Ft(M),.646,10.72*kt(M)),16768697)}p(l);let x=[],w=[],A=[],b=[];function y(F,M,D,C,R){for(let Q=0;Q<6;Q++){let B=R+Q*2.39,X=C*(.51+.61*h()),Y=.303*X,oe=x.length/3,K=Ft(B)*X,ce=kt(B)*X,ve=(.16+h()*.65)*X,Te=new Ye().lerpColors(new Ye(2316083),new Ye(12638277),.19+.57*h());P(F,M,D,Te.clone().multiplyScalar(.48)),P(F+K*.44+Y*kt(B),M+ve*.51,D+ce*.44-Y*Ft(B),Te),P(F+K,M+ve,D+ce,Te.clone().multiplyScalar(.84)),P(F+K*.44-Y*kt(B),M+ve*.51,D+ce*.44+Y*Ft(B),Te),P(F+K*.51,M+ve*.66+X*.12,D+ce*.51,Te.clone().multiplyScalar(1.48)),b.push(oe,oe+1,oe+4,oe+1,oe+2,oe+4,oe+2,oe+3,oe+4,oe+3,oe,oe+4)}}function P(F,M,D,C){x.push(F,M,D),w.push(C.r,C.g,C.b)}function z(F,M,D){let C=Math.ceil((D-M)*F*2.7),R=x.length/3,Q=[[-.48,-.02,.16],[-.48,.65,.38],[-.401,.837,.79],[0,.897,1.24],[.401,.837,.93],[.48,.65,.51],[.48,-.02,.13]];for(let B=0;B<=C;B++){let X=M+(D-M)*B/C;for(let[Y,oe,K]of Q)P(Ft(X)*(F+Y),oe,kt(X)*(F+Y),new Ye(7643425).multiplyScalar(K));if(B===0)continue;for(let Y=0;Y<6;Y++){let oe=R+B*7+Y;A.push(oe-7,oe,oe+1,oe-7,oe+1,oe-6)}}for(let B of[M,D]){let X=F*Ft(B),Y=F*kt(B),oe=new Sr(Q.slice(3).reverse().map(([K,ce])=>new Ee(K,ce)),16);_(oe.translate(X,0,Y),7578406);for(let K=0;K<21;K++){let ce=K*2.399,ve=.391*Math.sqrt(K/21);y(X+ve*kt(ce),.892-.14*ve,Y+ve*Ft(ce),.137+.045*kt(ce),ce)}for(let K=0;K<19;K++){let ce=K*2.399;y(X+.426*kt(ce),.12+.74*h(),Y+.426*Ft(ce),.219,ce)}}for(let B=0;B<Math.ceil((D-M)*F*113);B++){let X=M+h()*(D-M),Y=h(),oe=h()<.5?-1:1,K=F+oe*Math.min(.467,Y*1.1),ce=.923-Math.max(0,Y-.232)*.22-Math.max(0,Y-.49)*1.162,ve=K*Ft(X),Te=K*kt(X),Ce=.111+h()*.143,Se=Ft(X)*oe*Ce*(1.18-Y),Ze=kt(X)*oe*Ce*(1.18-Y),W=kt(X)*Ce*.58,G=-Ft(X)*Ce*.58,Z=-Y*Ce-.046,U=new Ye().lerpColors(new Ye(1923118),new Ye(12114486),.41+h()*.48-Y*.65),V=x.length/3;P(ve,ce,Te,U.clone().multiplyScalar(.52)),P(ve+Se*.5+W,ce+.43*Z,Te+Ze*.5+G,U),P(ve+Se,ce+Z,Te+Ze,U.clone().multiplyScalar(.65)),P(ve+Se*.5-W,ce+.43*Z,Te+Ze*.5-G,U),P(ve+Se*.53+.044*Ft(X)*oe,ce+.43*Z+.052,Te+Ze*.53+.044*kt(X)*oe,U.clone().multiplyScalar(1.38)),b.push(V,V+1,V+4,V+1,V+2,V+4,V+2,V+3,V+4,V+3,V,V+4)}}for(let F=0;F<3;F++)for(let M=0;M<3;M++){let D=F*.84+M*as/3;z(4.33+2.227*F,D+.149,D+as/3-.148)}for(let F=0;F<27;F++){let M=1.62+h()*2.94,D=11.8+h()*1.7,C=h()*2.51,R=Ft(M)*D,Q=kt(M)*D;n(R,C-.51,Q,3.04,1.46,S[F%5]);for(let B=0;B<19;B++){let X=B*2.399,Y=h()*1.95;y(R+1.09*Ft(X)*Ft(Y),C-.51+1.26*kt(Y),Q+1.09*kt(X)*Ft(Y),.39,X)}}for(let F=0;F<1170;F++){let M=h()*as,D=3.23+h()*6.97,C=D*Ft(M),R=D*kt(M),Q=x.length/3,B=new Ye([14659203,16768936,16773079,12094064][F%4]),X=.016+h()*.099;P(C,.009,R,B),P(C+X,.011,R-.032,B),P(C+X*.39,.009,R+X*.73,B),b.push(Q,Q+1,Q+2)}p(l);let L=new At;L.setAttribute("position",new ft(x,3)),L.setAttribute("color",new ft(w,3)),L.setIndex([...A,...b]);let O=f.clone();return O.uniforms.atlas.value=t,O.uniforms.coverage={value:1},O.fragmentShader=`uniform float coverage;
`+O.fragmentShader.replace("void main(){",`void main(){
    if(coverage<1. && fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>coverage)discard;`),L.addGroup(0,A.length,0),L.addGroup(A.length,b.length,1),l.add(new Et(L,[f,O])),(F,M)=>{if(F<1.53)for(let D=0;D<13;D++){let C=D*as/13;o[D].rotation.set(-.34+.272*Ft(C*2.1+M*.67),.79*kt(3*C+M*.43),C*.92),o[D].updateMatrix(),a.setMatrixAt(D,o[D].matrix)}if(F<1.53)a.instanceMatrix.needsUpdate=!0;O.uniforms.coverage.value=In.smoothstep(F,2.185,2.335)*(1-In.smoothstep(F,3.8,3.98)),L.setDrawRange(0,O.uniforms.coverage.value>0?A.length+b.length:A.length)}}var Sm=(e)=>{e.prototype.updateMatrixWorld=function(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}for(let n of this.children)if(n.visible)n.updateMatrixWorld(t);else if(t)n.matrixWorldNeedsUpdate=!0}};var{sin:Rt,cos:Ut,PI:Wa,abs:Fs,pow:Mm,exp:os,max:Us,min:fu}=Math,Ui=Wa*2,Pc=(...e)=>new H(...e);function wm(e,t){let n=new Ot;n.position.set(-11.2,16.9,-39),n.scale.setScalar(.18),n.rotation.y=.18,e.add(n);function i(a){let o=(C,R)=>a?C:R,c=[],l=[],u=[],d=new Dt({side:Vt,uniforms:{atlas:{value:t},amount:{value:0},detail:{value:+a}},vertexShader:`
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
  }`});function h(C){l.push((C>>16)/255,(C>>8&255)/255,(C&255)/255)}function f(C,R,Q,B,X=!0){let Y=c.length/3,oe=R+(X?0:1);for(let K=0;K<=Q;K++)for(let ce=0;ce<oe;ce++){let ve=ce/R,Te=K/Q;if(c.push(...B(ve,Te,K)),h(typeof C==="function"?C(ve,Te):C),K&&ce<R){let Ce=Y+(K-1)*oe+ce,Se=Y+(K-1)*oe+(ce+1)%oe;u.push(Ce,Se,Ce+oe,Ce+oe,Se,Se+oe)}}}function g(C,R,Q,B){f(C,Q,R.length-1,(X,Y,oe)=>{let K=X*Ui,[ce,ve,Te,Ce=0,Se=0]=R[oe];return B?B(K,ce,ve,Te,Ce,Se,Y):[Se+Rt(K)*ve,ce,Ce+Ut(K)*Te]})}function _(C,R,Q,B,X,Y,oe,K=0,ce=o(18,9)){f(C,ce,Math.ceil(ce*.56),(ve,Te)=>{let Ce=(Te-.5)*Wa,Se=X*Rt(ve*Ui)*Ut(Ce),Ze=Y*Rt(Ce);return[R+Se*Ut(K)-Ze*Rt(K),Q+Se*Rt(K)+Ze*Ut(K),B+oe*Ut(ve*Ui)*Ut(Ce)]})}function p(C,R,Q,B=o(12,5),X=o(9,5),Y=1){let oe=new Rs(R.map((Te)=>Pc(...Te))),K=oe.getPoints(B),ce=Pc(0,0,1),ve=K.map((Te,Ce)=>{let Se=oe.getTangent(Ce/B),Ze=Pc().crossVectors(ce,Se).normalize();ce=Pc().crossVectors(Se,Ze).normalize();let W=Ce/B*(Q.length-1),G=Math.floor(W);return[Ze,ce,typeof Q==="number"?Q:In.lerp(Q[G],Q[fu(Q.length-1,G+1)],W-G)]});f(C,X,B,(Te,Ce,Se)=>{let[Ze,W,G]=ve[Se];return K[Se].clone().addScaledVector(Ze,G*Ut(Ui*Te)).addScaledVector(W,G*Y*Rt(Ui*Te)).toArray()})}function m(C,R,Q,B,X=.045){let Y=new Ra(new Ea(R.map((K)=>new Ee(...K))),{depth:B,bevelThickness:X,bevelSize:X,bevelSegments:o(2,1)}),oe=Y.attributes.position;for(let K=0;K<oe.count;K++)u.push(c.length/3),c.push(oe.getX(K),oe.getY(K),oe.getZ(K)+Q),h(C);Y.dispose()}let v=10267067,S=11517386,x=6781589,w=2437961,A=3754084;g(8950438,[[-40,34,32],[-37,34,32],[-36.9,30,29],[-33,30,29],[-32,26,25],[-31,18,18],[-28,17,17],[-4,12,12],[-3.4,11.9,11.9],[-3,9.1,9.1],[-.28,8.52,8.52],[0,8.43,8.43],[0,.01,.01]],o(84,42));for(let[C,R]of[[-37,34],[-33,30],[-31,19],[-4,12.12],[0,8.7]])g(12433074,[[C-.75,R-.28,R-.28],[C-.4,R,R],[C-.11,R,R],[C,R-.18,R-.18],[C,R-1.6,R-1.6]],o(72,36)),g(A,[[C-.9,R-.32,R-.32],[C-.75,R-.27,R-.27]],o(72,36));let y=[[-2.9,-2.81,.16,.41,.07,0,33],[-2.15,-2.35,.17,.5,.16,0,33],[-1.57,-1.62,.089,.37,-.08,0,33],[-1.28,-1.02,.108,.66,.07,0,33],[-.95,-.85,.095,.56,-.11,3,21],[-.81,-.32,.091,.78,.073,0,33],[-.36,-.16,.057,.58,-.021,12,33],[-.216,.066,.136,.91,.112,0,33],[.126,.12,.058,.61,-.089,0,15],[.395,.266,.1,.62,-.079,0,33],[.521,.94,.068,.73,-.016,10,33],[.913,1.05,.146,.65,-.065,0,21],[1.32,1.22,.058,.52,-.082,0,25],[1.65,1.56,.156,.52,.11,0,33],[2.28,2.1,.089,.41,-.09,0,33],[2.67,2.6,.141,.56,.07,0,33]],P=(C,R,Q)=>In.smoothstep(Q,C,R);g(v,[[0,6.69,4.35],[1,6.7,4.33],[5,6.77,4.36],[9,6.81,4.4],[12,6.88,4.45],[14,6.92,4.47],[16,6.97,4.49],[18,6.98,4.49],[20,6.99,4.47],[22,6.95,4.37],[23,6.91,4.31],[24,6.87,4.26],[25,6.8,4.21],[26,6.68,4.15],[27,6.53,4.07],[28,6.34,3.98],[29,6.12,3.8],[30,5.88,3.75],[31,5.63,3.6],[32.6,5.37,3.38]],o(192,72),(C,R,Q,B)=>{let X=Mm(R/33,1.36),Y=os(-(((R-14)/6.7)**2)),oe=.12*Ut(5*C+.11*R)+.055*Ut(8*C+.034*R);for(let[ce,ve,Te,Ce,Se,Ze,W]of y){let G=ce+(ve-ce)*X+Se*Y,Z=Fs(C-G-Math.round((C-G)/Ui)*Ui);if(Z>Te*4)continue;let U=(Ze?P(Ze-4,Ze+5,R):1)*(W<33?1-P(W-5,W+4,R):1),V=Z/(Te*(1.15-.32*X));oe+=Ce*U*(.23*os(-V*V*.17)-1.12*os(-V*V))}oe+=.57*Y*os(-(((Rt(C)+.38)/.36)**2));let K=R-23.55-Fs(Rt(C))*8.43-1.42*Rt(C);return oe+=.41*Ut(K*1.39)*os(-((K/3.3)**2))*Fs(Rt(2*C)),[Rt(C)*(Q+oe)+.115*Y,R,Ut(C)*(B+oe)]});for(let C of[-1,1])f((R,Q)=>Q>.95?A:v,o(80,34),o(20,9),(R,Q)=>{let B=Ui*R,X=fu(1,Q*1.085),Y=29.2+3.4*Rt(B)-10*Us(0,-Ut(B))-1.16*Ut(3*B+.68),oe=.52*Ut(5*B+1.85*X)+.31*Ut(9*B-1.42*X),K=(39.02+Rt(B)*1.78)*(1-X)+Y*X+.48*Us(0,(Q-.92)/.08),ce=Rt(X*Wa*.72),ve=1-.145*Us(0,(Q-.92)/.08),Te=6.31+.82*(1-X)+Rt(B)*(2.71+.5*ce+oe)*ve+1.44*Us(0,Rt(B))*(1-X),Ce=-.19+Ut(B)*(1.65+2.9*ce+oe)*ve;return[Te*C,K,Ce]}),f((R,Q)=>Q>.95?A:v,o(42,22),o(16,7),(R,Q)=>{let B=Ui*R,X=fu(1,Q*1.08),Y=Mm(.5-.5*Ut(B),1.2),oe=Rt(14*X+1.6*Y),K=1-.11*Us(0,(Q-.92)/.08),ce=5.1+4.12*X+(1.54+.34*oe)*Ut(B)*K+.39*Y,ve=37.42+2.98*X-Y*(4.78+.61*oe)-.78*Rt(X*Wa)+.81*Ut(B)*K,Te=.31+(2.62+.77*Rt(X*Wa)+.39*oe)*Rt(B)*K;return[C*ce,ve,Te]}),p(v,[[C*4.86,36,0],[C*8.15,38.04,.25],[C*10.56,40.5,.55],[C*11.87,43.25,1.07],[C*12.98,46.55,1.62]],[2.65,2.27,1.66,1.65,1.04],o(20,9),o(26,12));g(v,[[30.5,5.9,3.91],[31.05,6.05,4.13],[31.7,5.94,4.02],[33,5.91,3.92],[34.6,6.26,4.12],[35.3,6.5,4.28],[36.3,6.94,3.71],[37.51,7.53,3.03],[38.44,6.54,2.46],[38.62,2.39,2.13]],o(112,44),(C,R,Q,B)=>{let X=R-32.62-Fs(Rt(C))*4.32,Y=.165*Ut(C*12+.47*R)+.091*Rt(C*21-.38*R);Y+=.33*Rt(X*2.15)*os(-((X/2.2)**2))*Fs(Rt(C));let oe=os(-(((R-35.23)/1.17)**2+((Fs(Rt(C))-.44)/.28)**2));return[Rt(C)*(Q+Y),R-.81*Ut(C)**2*Us(0,R-37)/2-.67*Rt(C)**2*Us(0,32-R),Ut(C)*(B+Y+.97*oe)]});for(let C of[-1,1])p(S,[[C*6.28,38.04,1.74],[C*4.86,36.99,2.94],[C*3.47,35.27,4.46],[C*2.07,33.15,3.98],[C*1.34,30.81,4.12]],[.05,.22,.33,.23,.04],o(20,8),o(10,6),.58);for(let[C,R,Q]of[[-1.06,.255,-.42],[-.31,.41,-.09],[.44,.21,.23],[.96,.28,.46]])p(S,[[C*.62,38.37,1.87],[C*.87,37.23,3.26],[C+Q*.68,35.6,4.37],[C+Q*.32,33.47,4.22],[C*.93,30.96+.12*Ut(C*2),4.37],[C*.93,30.93+.12*Ut(C*2),4.1]],[R*.32,R*.87,R*.96,R,R*1.14,R*.7],o(17,7),o(9,5),.72);g(v,[[37.42,2.25,2.05],[38.31,1.85,1.88],[39.8,1.66,1.56],[41.45,1.55,1.49]],o(32,14)),g(S,[[40.04,.47,.81,1.05],[40.17,1.08,1.49,.73],[40.59,1.56,1.72,.46],[41,1.71,1.86,.34],[41.81,1.97,1.98,.25],[42.15,2.045,2.01,.22],[42.56,2,1.94,.18],[42.91,2.02,2.02,.16],[43.86,2.04,1.97,.17],[44.58,1.72,1.79,.02],[45.14,.64,1,.04]],o(42,16),(C,R,Q,B,X)=>{let Y=Q*Rt(C),oe=os(-(((Fs(Y)-.85)/.61)**2+((R-42.53)/.36)**2));return[Y,R,X+Ut(C)*(B-.255*oe)+.11*Rt(2*C)**2]}),_(x,0,43.04,-.96,2.26,2.35,1.88),_(v,0,42.6,-2.61,1.77,1.53,1.19),g(S,[[41.5,.19,.19,2.22],[41.65,.43,.43,2.38],[41.86,.34,.45,2.44],[42.41,.227,.28,2.24],[42.97,.27,.25,2.19],[43.23,.32,.11,2.01]],o(18,9)),p(v,[[-.76,41.01,2.073],[-.29,41.11,2.284],[0,41.06,2.29],[.29,41.11,2.284],[.76,41.01,2.073]],[.015,.145,.12,.145,.015]),p(S,[[-.74,41,2.1],[0,40.86,2.26],[.74,41,2.1]],[.015,.144,.015]),p(A,[[-.74,40.99,2.12],[-.24,41,2.39],[0,40.975,2.415],[.24,41,2.39],[.74,40.99,2.12]],[.02,.061,.061,.061,.02]);for(let C of[-1,1]){if(_(v,C*2.03,42.13,-.11,.282,.59,.395,-C*.13),_(v,C*.338,41.69,2.365,.218,.153,.213),a)_(A,C*.29,41.59,2.53,.115,.052,.093);if(_(x,C*.91,42.54,1.91,.73,.318,.24,.055*C),_(S,C*.91,42.48,1.97,.524,.196,.229,.035*C),_(A,C*.89,42.52,2.185,.177,.177,.056),a)_(w,C*.89,42.53,2.21,.082,.103,.059),_(16445913,C*.89+.04,42.59,2.262,.038,.038,.024,0,6),p(v,[[C*.34,42.41,2.07],[C*.91,42.28,2.13],[C*1.52,42.47,1.82]],[.028,.085,.044]);p(A,[[C*.31,42.47,2.1],[C*.78,42.67,2.17],[C*1.14,42.665,2.07],[C*1.58,42.5,1.73]],[.033,.079,.08,.019]),p(v,[[C*.135,42.91,2.18],[C*.91,43.029,2.075],[C*1.68,42.92,1.44]],[.126,.238,.068]);for(let R=0;R<3;R++)p(R===0?v:8557483,[[C*(.035+R*.57),44.03-.17*R,2.06-.18*R],[C*(.56+.51*R),44.71-.49*R,1.76-R*.225],[C*(1.71+R*.206),44.69-.62*R,.85-.05*R],[C*2.11,44.09-.695*R,-.69],[C*1.34,43.37-.636*R,-2.14],[C*.5,42.33-.47*R,-2.95]],[.12,.51,.51,.47,.42,.23],o(20,8),o(10,6));_(v,C*12.98,47.41,1.67,1.34,1.74,1.27)}for(let C=0;C<4;C++)p(S,[[-14.16,46.24+C*.62,1.71],[-13.86,46.34+C*.62,2.83],[-12.52,46.46+C*.62,3.04],[-12.16,46.55+C*.62,2.58]],[.27,.356,.318,.18]);p(x,[[-12.7,48.53,2.24],[-11.97,47.8,2.87],[-12.04,47.29,2.59]],[.31,.375,.235]),g(x,[[44.88,.05,.05,1.92,-13],[45.06,.81,.81,1.92,-13],[45.44,.86,.86,1.92,-13],[45.74,.61,.61,1.92,-13],[49,.65,.65,1.92,-13]],12),g(v,[[48.64,2.11,1.53,1.94,-13],[49.17,2.09,1.51,1.94,-13],[49.55,1.24,.98,1.94,-13],[49.58,.01,.01,1.94,-13]],12);for(let C of[-1,1])for(let R of[-1,1])f(C<0?7701918:12766166,1,2,(Q,B,X)=>[-13+C*Q*[1.05,.97,.002][X],[49.29,61.34,62][X],1.94+R*(1-Q)*[.56,.42,.001][X]],!1);let z=[[0,53.01],[1.44,52.95],[2.98,52.67],[4.32,52.17],[4.29,46.11],[4.17,45.21],[3.93,44.31],[3.42,43.37],[2.68,42.53],[1.53,41.71],[0,40.91]],L=[...z,...z.slice(1,-1).reverse().map(([C,R])=>[-C,R])],O=12.71;m(x,L.map(([C,R])=>[O+C,R]),2.43,.57,.17),m(S,L.map(([C,R])=>[O+.965*C,47+.974*(R-47)]),3.12,.134,.069);let F=43.025;for(let C of[-1,1]){let R=(Q,B=.16)=>p(w,Q.map(([X,Y])=>[O+X*C,Y,3.43]),B,Q.length*o(3,1),o(7,5),.69);R([[0,F],[.75,43.7],[.99,44.65],[.74,45.61],[.22,46.68],[0,47.84]]),R([[.89,44.69],[2.55,44.69]]),R([[2.55,44.55],[2.55,49.82]]),R([[2.55,49.62],[1.83,48.91],[1.48,48.11],[1.29,46.71],[1.81,46.48],[1.81,46.06],[1.48,45.82],[.52,45.56],[0,45.17]]),R([[1.72,46.05],[2.53,46.05]],.138)}p(w,[[O,F,3.43],[O,44.57,3.43],[O,45.19,3.43]],[.123,.164,.155]),m(w,[[O,46.37],[O-.166,47.35],[O-.234,49.73],[O,50.43],[O+.234,49.73],[O+.166,47.35]],3.342,.142,.019);let M=new At;M.setAttribute("position",new ft(c,3)),M.setAttribute("pigment",new ft(l,3)),M.setIndex(u),M.computeVertexNormals();let D=new Et(M,d);return n.add(D),D}let s=i(!1),r=i(!0);return(a)=>{let o=In.smoothstep(a,.14,.212);s.visible=o<1,r.visible=o>0&&a<.78,s.material.uniforms.amount.value=r.material.uniforms.amount.value=o}}var{cos:mi,sin:vn,PI:pu,abs:Tm}=Math,cs=2*pu;function Am(e,t,n){let i=312,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,r=(W,G)=>W+(G-W)*s(),a=(W)=>W[Math.floor(s()*W.length)],o=new Dt({side:Vt,uniforms:{atlas:{value:t},crown:{value:n}},vertexShader:`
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
 }`}),c=[],l=[],u=[],d=[],h=[];function f(){if(!h.length)return;let W=new At;for(let[Z,U,V]of[["position",l,3],["tint",u,4],["uv",d,2]])W.setAttribute(Z,new ft(U,V));W.setIndex(h);let G=new Et(W,o);W.computeBoundingBox(),W.boundingBox.expandByScalar(2.6),G.frustumCulled=!1,c.push(G),e.add(G),l=[],u=[],d=[],h=[]}function g(W,G,Z,U,V,j){l.push(W[0],W[1],-W[2]),d.push(V,j),u.push((G>>16)/255*Z,(G>>8&255)/255*(.89*Z+.1),(G&255)/255*(.61*Z+.404),U)}function _(W,G,Z,U,V,j=0,he=1,ie=he){let te=l.length/3;g(W,V,ie,j,0,1),g(G,V,ie,j,1,1),g(Z,V,he,j,1,0),g(U,V,he,j,0,0),h.push(te,te+1,te+2,te,te+2,te+3)}function p(W,G,Z,U,V,j,he=0,ie=1){_([W-U/2,G,Z-V/2],[W+U/2,G,Z-V/2],[W+U/2,G,Z+V/2],[W-U/2,G,Z+V/2],j,he,ie)}function m(W,G,Z,U,V,j,he,ie=0,te=1,ue=!0){let me=W-U/2,Me=W+U/2,ye=Z-j/2,N=Z+j/2,Be=G+V;if(_([me,G,ye],[Me,G,ye],[Me,Be,ye],[me,Be,ye],he,ie,te*.98,te*.62),_([Me,G,ye],[Me,G,N],[Me,Be,N],[Me,Be,ye],he,ie,te*1.14,te*.8),_([me,G,N],[me,G,ye],[me,Be,ye],[me,Be,N],he,ie,te*.72,te*.51),_([Me,G,N],[me,G,N],[me,Be,N],[Me,Be,N],he,ie,te*.8,te*.62),ue)p(W,Be,Z,U,j,he,ie==1?0:ie,te*1.19)}function v(W,G,Z,U,V,j,he,ie=2,te=.67){let ue=W-U/2,me=W+U/2,Me=Z-j/2,ye=Z+j/2,N=G+V,Be=W-U*te/2,He=W+U*te/2;_([ue,G,Me],[me,G,Me],[He,N,Z],[Be,N,Z],he,ie,1.25,1),_([me,G,Me],[me,G,ye],[He,N,Z],[He,N,Z],he,ie,1.45,1.12),_([ue,G,ye],[ue,G,Me],[Be,N,Z],[Be,N,Z],he,ie,.86,.61),_([me,G,ye],[ue,G,ye],[Be,N,Z],[He,N,Z],he,ie,.94,.66)}function S(W,G,Z,U,V,j=12,he=1,ie=0,te=0){let ue=l.length/3;for(let me=0;me<U.length;me++){let[Me,ye,N]=U[me];for(let Be=0;Be<=j;Be++){let He=cs*Be/j,mt=ye*(1+te*vn(He*3+Z+me)),Pe=N*(1+.176*vn(He+.37));if(g([W+mt*vn(He),G+Me,Z-mt*mi(He)*he],V,Pe,ie,Be/j,1-me/(U.length-1)),me*Be){let ht=ue+me*(j+1)+Be;h.push(ht-j-2,ht-j-1,ht,ht-j-2,ht,ht-1)}}}}function x(W,G,Z,U,V,j,he=8,ie=0,te=1){S(W,G,Z,[[-V,.01,.46],[-.54*V,U*.83,.68],[.14*V,U,1],[V*.76,U*.68,1.21],[V,.01,1.45]],j,he,te,ie,ie==5?.12:.033)}let w=16770748,A=16773071,b=14046006,y=16758051,P=3442562,z=3428713,L=16748915,O=[15229249,b,13126452,14905935,4686219,4356481,12604745,15429958,12795947],F=[w,16777215,16105618,16767940,16763562,15983307,16757612];function M(W,G,Z,U,V,j){let he=a(F),ie=a(O),te=r(1.05,2.4);if(m(W,0,G,Z,V,U,he,1,1.06,!1),v(W,V,G,Z+.22,te,U+.22,ie,2,r(.51,.91)),!j)return;m(W,V-.31,G,Z+.22,.31,U+.22,A,0,1,!1);let ue=W+Z*.29,me=G+.59;m(ue,V+te*.5,me,.51,te*.67+.5,.6,he),m(ue,V+te*1.17+.42,me,.64,.18,.72,z);for(let Me of[-.25,0,.25]){let ye=W+Me*Z;m(ye,V+.09,G-U*.32,.75,.66,.85,16106137),_([ye-.22,V+.11,G-U*.32-.434],[ye+.22,V+.11,G-U*.32-.434],[ye+.22,V+.69,G-U*.32-.434],[ye-.22,V+.69,G-U*.32-.434],z),v(ye,V+.72,G-U*.32,.92,.4,1.05,ie,2,0)}}function D(W,G,Z,U,V,j=!1){let he=[[0,.64],[.041,.78],[.086,.874],[.14,.957],[.215,1],[.28,.998],[.35,.965],[.43,.884],[.55,.721],[.66,.536],[.8,.291],[.89,.144],[.944,.074],[1,.048]];S(W,G,Z,he.map(([te,ue])=>[V*te,U*ue,.91+te*.49]),j?15633684:750191,48,1,6),S(W,G,Z,[[-.093,U*.77,.71],[-.031,U*.79,1.31],[.018,U*.76,1.15]],y,36,1,6);for(let te=0;te<12;te++){let ue=te*cs/12;for(let me=1;me<he.length;me++){let Me=(ye,N)=>[W+(he[ye][1]*U+.015)*vn(ue+N),G+he[ye][0]*V,Z-(he[ye][1]*U+.015)*mi(ue+N)];_(Me(me-1,-.032),Me(me-1,.032),Me(me,.032),Me(me,-.032),16764769,0,1.3)}}x(W,G+V,Z,U*.136,U*.156,y,22,6);let ie=U*.062;m(W,G+V,Z,ie,U*.89,ie,y),m(W,G+V+U*.53,Z,.478*U,ie,ie,y)}function C(W,G,Z,U,V,j,he=8){S(W,G,Z,[[0,U*1.1,.68],[.093*V,U*1.11,1.2],[.13*V,U,.77],[.89*V,U,.96],[.91*V,U*1.12,1.18],[V,U*1.11,1.33]],j,he*4);for(let ie=0;ie<he;ie++){let ue=function(ye,N,Be=1.044){return[W+U*Be*vn(ye),G+V*N,Z-U*Be*mi(ye)]},Me=function(ye,N=1,Be=1.044){return ue(te+me*mi(ye)*N,.734+vn(ye)*N*.132*U/V,Be)},te=ie*cs/he,me=.137;for(let ye=0;ye<8;ye++){let N=ye*pu/8,Be=(ye+1)*pu/8;_(Me(N),Me(Be),ue(te,.734),ue(te,.734),1977159),_(Me(N),Me(Be),Me(Be,1.22,1.072),Me(N,1.22,1.072),16770750,0,1.26,.66)}if(_(ue(te-me,.17),ue(te+me,.17),ue(te+me,.735),ue(te-me,.735),3031381,0,.57,1.21),j===10348249){for(let ye of[-1,1]){let N=te+ye*.044;_(ue(N-.006,.176,1.055),ue(N+.006,.176,1.055),ue(N+.006,.791,1.055),ue(N-.006,.791,1.055),6976128)}for(let ye of[.37,.57,.73])_(ue(te-me,ye,1.065),ue(te+me,ye,1.065),ue(te+me,ye+.009,1.065),ue(te-me,ye+.009,1.065),6976128)}_(ue(te-me,.16,1.078),ue(te+me,.16,1.078),ue(te+me,.19),ue(te-me,.19),w);for(let ye of[-1,1]){let[N,Be,He]=ue(te+ye*.214,.103,1.031);_(ue(te+ye*me,.18),ue(te+ye*me,.734),ue(te+ye*me*1.22,.734,1.072),ue(te+ye*me*1.22,.18,1.072),ye<0?12680525:8222608),S(N,Be,He,[[0,U*.098,.74],[.056*V,U*.101,1.16],[.072*V,U*.069,.77],[.7*V,U*.061,1],[.739*V,U*.095,1.16]],16773078,8),S(N,G+V*.837,He,[[0,U*.079,.81],[.037*V,U*.105,1.37],[.069*V,U*.106,1.1]],y,8,1,6)}}}function R(W,G,Z){function V(j,he,ie,te,ue){let me=(Me,ye,N)=>[j+vn(Me)*ye*te,he+mi(Me)*ye*te,ie+ue*N*te];for(let Me=0;Me<32;Me++){let ye=Me*cs/32,N=(Me+1)*cs/32,Be=1.1+.36*vn(ye+.84);_(me(ye,.72,0),me(N,.72,0),[j,he,ie],[j,he,ie],1390164,0,.79,1.08),_(me(ye,.72,0),me(N,.72,0),me(N,.8,.24),me(ye,.8,.24),11166758,0,Be*.72,Be),_(me(ye,.8,.24),me(N,.8,.24),me(N,1.07,.08),me(ye,1.07,.08),y,0,Be*.94,Be*1.27)}for(let Me of[-.32,0,.32])m(j+te*Me,he-te*.63,ie+ue*te*.03,te*.061,te*1.26,te*.065,9660988);m(j-te*.01,he,ie+ue*te*.04,te*1.37,te*.054,te*.071,9660988)}m(W,G-2.8,Z,8.35,2.88,8.35,10348249,1),m(W,G,Z,8.7,.34,8.7,A),m(W,G+.34,Z,6.53,4.36,5.46,10348249),m(W,G+.34,Z,4.3,4.36,7.63,10348249);for(let j of[-1,1]){for(let he of[-1,1]){let ie=W+3*he,te=Z+j*2.56;for(let ue of[-1,1])m(ie+ue*.255,G+.34,te,.32,4.22,.44,A),m(ie+ue*.255,G+4.19,te,.39,.33,.53,y);m(ie,G+4.51,te,1.26,.43,1.26,A),C(ie,G+4.94,te,.52,2.54,A,6),S(ie,G+7.48,te,[[0,.61,.8],[.44,.36,.83],[.67,.48,1.24]],P,24,1,6),D(ie,G+8.15,te,.6,1.34)}for(let he=-2;he<=2;he++){let ie=W+he*.84,te=Z+3.839*j;if(m(ie,G+.38,te,.205,4.29,.21,A),he<2)m(ie+.415,G+.61,te,.367,2.52,.11,z),V(ie+.415,G+3.68,te+j*.105,.25,j)}m(W,G+4.55,Z+3.73*j,4.75,.28,.59,A),v(W,G+4.83,Z+3.73*j,4.88,1.12,1,P,0,.03),V(W,G+5.12,Z+4.251*j,.37,j),m(W,G+4.756,Z+3.761*j,4.87,.057,1.13,y)}m(W,G+4.4,Z,6.78,.41,5.87,A),v(W,G+4.81,Z,6.78,1.09,5.85,P,0,.36),C(W,G+5.27,Z,2.01,2.66,10348249,10),S(W,G+7.93,Z,[[0,2.26,.69],[.28,2.224,.81],[.56,2.14,.86],[.85,2.01,.92],[1.12,1.85,.94],[1.37,1.65,.98],[1.54,1.43,1.02],[1.68,1.18,1.05],[1.81,1.01,1.08],[1.96,.89,1.12],[2.12,.84,1.2]],1140323,64,1,6),D(W,G+10.05,Z,1.17,2.12);for(let j=0;j<14;j++)m(W,G-2.71,Z-7.03+j*.217,2.39,j*.21+.21,.227,w)}function Q(W,G,Z){let U=G;for(let[V,j,he]of[[3.14,4.15,14785109],[2.7,4.18,w],[2.1,3.8,A],[1.67,3.26,A]])C(W,U,Z,V,j,he),S(W,U+j,Z,[[0,V*1.14,.86],[.32,V*1.18,1.3],[.54,V*.96,.91]],A,8),U+=j+.54;S(W,U,Z,[[0,1.89,.8],[.36,1.806,.93],[.71,1.593,1.1],[.94,1.34,1.17],[1.11,1.04,1.12],[1.23,.71,1.05],[1.35,.565,.99],[1.51,.49,1.08],[1.71,.478,1.12]],y,48,1,6),D(W,U+1.71,Z,.69,1.22,!0)}function B(W){m(0,2.77,W,55,.38,1.14,6387073),m(0,3.15,W,55,.094,1.22,12627348);for(let U of[-1,1]){let he=function(ie){return Tm(ie)<10.56?3.81+4.16*(ie/10.56)**2:7.97-4.77*(Tm(ie)-10.56)/9.6},V=U*10.56;for(let ie of[-1,1])m(V,0,W+ie*.5,.92,2.82,.51,8491412),m(V,3.23,W+ie*.61,.206,4.72,.181,9743034),m(V,7.88,W+ie*.61,.32,.172,.252,z);for(let ie of[2.4,5.91,7.78])m(V,ie,W,.198,.162,1.38,9743034);for(let ie=0;ie<8;ie++)m(V,7.54,W-.57+ie*.16,.04,.32,.04,z);m(V,0,W,1.27,.53,1.89,z);for(let ie of[19.9,24.5])m(U*ie,0,W,.47,2.8,1.25,7769240);let j=W+U*.54;for(let ie of[3.29,3.63])m(0,ie,j,55,.058,.052,10237254);for(let ie=-150;ie<=150;ie++)_([ie*.18,3.3,j],[ie*.18+.03,3.3,j],[ie*.18+.03,3.63,j],[ie*.18,3.63,j],10237254);for(let ie=-21;ie<21;ie++){let te=ie*.96,ue=te+.96,me=he(te);if(_([te,me-.093,j],[ue,he(ue)-.093,j],[ue,he(ue)+.03,j],[te,me+.03,j],9743034,0,1.3,.52),ie!==-21){for(let Me of[-.04,.04])_([te+Me,3.12,j],[te+.026+Me,3.12,j],[te+.026+Me,me,j],[te+Me,me,j],z);for(let Me=3.63;Me<me;Me+=.41)_([te-.04,Me,j],[te+.06,Me,j],[te+.06,Me+.042,j],[te-.04,Me+.042,j],z)}if(ie%4===0){m(te,3.22,j,.051,.99,.05,10237254);for(let Me of[-.116,.116])x(te+Me,4.19,j,.084,.085,y,5)}}}}let X=34352,Y=()=>(X=Math.imul(X,1664525)+1013904223>>>0)/4294967296;function oe(W,G,Z,U=0,V=a([13953275,16770193,10340845,15527134,12643301]),j=!1){if(Math.hypot(W-43.14,G-140.25)<13.4||Math.hypot(W-22,G-116)<13)return;if(Math.hypot(W+11.2,G-39)<7.69&&U>5&&V!==16183247)return;if(G>58&&G<81&&W<0&&W>-8)W=-8+(W+8)*.29;if(G>58&&G<80&&W<-9&&W>-20)Z*=.61;let he=V===12442325||V===12377303,ie=Y()<.103&&!j,te=Y()*cs;if(ie)Z*=1.24;let ue=Z*(ie?.175:.437),me=U+.54*Z;if(!he&&(Z>2.42||j))m(W,U-.22,G,.047*Z,Z*.83,.043*Z,6899008);K(W,me,G,Z,ue,V,te,he,j)}function K(W,G,Z,U,V,j,he,ie=!1,te=!1){function ue(me,Me,ye,N,Be,He){let mt=l.length/3,Pe=[me,Me,ye];g(Pe,j,He*.65,9,-Be,-N),g(Pe,j,He*.65,9,Be,-N),g(Pe,j,He,9,Be,N),g(Pe,j,He,9,-Be,N),h.push(mt,mt+1,mt+2,mt,mt+2,mt+3)}ue(W,G,Z,U*.569,V*1.21,.924);for(let me=0;me<(ie?3:6);me++){let Me=me*2.39+he,ye=Y(),N=W+V*.58*vn(Me),Be=Z+V*.58*mi(Me),He=G+U*(ye*.46-.177),mt=V*(.62+.26*ye);if(ue(N,He,Be,U*(.204+.157*Y()),mt,.826+.161*vn(Me)+.34*ye),te&&me%2===0)x(N,He+.21*U,Be,U*.056,U*.091,16771517,5)}}function ce(W,G,Z,U,V,j){S(W,-.3,G,[[0,Z,.57],[.58,Z*.96,.85],[.93,Z*.9,.91],[V*.48,Z*.83,.72],[V*.85,Z*.63,.89],[V,Z*.42,.96],[V,.001,1.03]],j,36,U/Z,8,.042)}for(let W=0;W<352;W+=11)for(let G=-162;G<186;G+=22)p(G,-.2,W,22.03,11.02,7586510,4,1.13);f();for(let W=0;W<12;W++){let G=-68+12*W,Z=261+vn(W*7.1)*12;ce(G,Z,24,16,5.4+vn(W)*1.76,3499366);for(let U=0;U<20;U++)oe(G+Y()*19,Z+4*Y(),3.4+Y()*3.2,3.8,12442325);for(let U=0;U<26;U++)oe(G+Y()*18,Z-13+Y()*10,2.4+Y()*3.2,.35+Y()*2.2,12442325)}f();for(let W=0;W<13;W++){let G=r(-71,-44),Z=r(9,235),U=r(9,25),V=r(12,31),j=r(2,7);ce(G,Z,U,V,j,a([7312245,11973242,6850178]));for(let he=0;he<29;he++)oe(G+U*(Y()-.5),Z+V*(Y()-.5),2+Y()*4,j-.82,12377303);for(let he=0;he<20;he++)oe(G+U*(Y()-.5),Z-V*(.5+.32*Y()),2.3+Y()*4,j*.58,12377303)}f(),X=34352;function ve(W,G,Z,U,V,j){ce(W,G,Z,U,V,2971983);for(let he=0;he<j*2.31;he++){let ie=he*2.399963+r(-.06,.06),te=r(.32,.954),ue=te<.42?V:te<.63?V*(1.3-.714*te):te<.83?V*(.85-1.85*(te-.63)):Math.max(.22,V*.48*(.96-te)/.13);oe(W+vn(ie)*Z*te,G+U*mi(ie)*te,r(1.72,4.04),Math.max(-.18,ue-.94))}f()}ve(-22,38,19,25,9.2,105),ve(-21.7,68,20.1,24,11.8,132),ve(-29,90,20,21,6,36),ve(-23,124,17,29,7,53);for(let W=0;W<14;W++)m(-11.1,4.8,29+W*.382,3.96,1.31+.247*W,.407,14864815);S(-11.2,3.4,39,[[0,8.63,.69],[5.3,7.16,1.03],[6.36,6.6,1.18],[6.36,.1,1.04]],4816455,36,1,8);for(let W=0;W<84;W++){let G=W*2.4,Z=7.32+Y()*1.28;if(Math.abs(vn(G)*Z)<2.13&&mi(G)<0)continue;oe(-11.2+vn(G)*Z,39+mi(G)*Z,1.31+1.66*Y(),8.56-(Z-7.32)*3.11,16183247)}f(),Q(-25.8,11.4,66);for(let W=0;W<7;W++){let G=W*cs/6,Z=-15.3+(W===6?0:mi(G)*2.63),U=69+(W===6?0:vn(G)*2.34);m(Z,10.55,U,2.54,4.15,2.45,A,1),v(Z,14.7,U,2.63,.81,2.56,2329452,0,.25),C(Z,15.2,U,.86,W===6?3.5:1.75,A,6),D(Z,W===6?18.7:16.95,U,W===6?1.32:.98,W===6?2.16:1.55,!0)}for(let W=0;W<6;W++){let G=-13.2-.75*W,Z=60.5+3.01*W,U=8.77+.22*W;m(G,5,Z,3.26,U-5,3.12,6787941),m(G,U,Z,3.26,3.53,3.12,A,1),v(G,U+3.53,Z,3.55,1.08,3.27,3575665,0)}f();for(let W of[[15,19,10,19,3,28],[22,62,15,28,2.8,41],[43,82,24,23,3.7,35],[59,117,27,33,6.8,40],[45,152,24,25,10,54],[28,217,27,31,9,47],[-23,181,23,36,9,66],[-17,211,12,23,3,32]])ve(...W);R(-9.8,8.65,186),f(),B(96),f();for(let W=0;W<4;W++)for(let G=0;G<7;G++){let Z=-6.1-W*5.2-G*.53,U=151+3.64*G,V=l.length;M(Z,U,4.57,3.35,r(2.4,4.2),!1);for(let j=V+1;j<l.length;j+=3)l[j]+=G*.46;m(Z,G*.46-3,U,5.32,3.1,4.1,6455388),oe(Z+2,U-1,r(2,3.5),G*.49,14675914,W===0)}f(),ve(37,247,33,13,10.4,24);for(let[W,G,Z,U,V,j]of[[9.4,239,4.6,3.6,3.2,8.2],[15.2,241.5,4.9,3.7,3.9,9.2],[21,239.4,4.4,3.6,3,9.8],[26.8,242.6,5,3.8,4.2,10.2],[31.2,238.2,4.4,3.6,3.1,9.7],[43.6,239.4,4.8,3.7,3.6,9.8],[49,242.4,4.6,3.6,3.9,10],[55,239.6,4.7,3.6,3.2,9.4],[60.8,242,4.8,3.7,4,8.6],[66.6,240,4.5,3.5,3.6,7.6],[24.2,247.4,4.7,3.5,4.4,10.6],[46,248,4.7,3.5,4.2,10.4],[52.4,248.6,4.7,3.5,4,10]]){let he=l.length;M(W,G,Z,U,V,!0);for(let ie=he+1;ie<l.length;ie+=3)l[ie]+=j;m(W,j-7,G,Z,7,U,6455388),oe(W+Z*.62,G-U*.7,2.3+1.1*Y(),j-.6,14675914),oe(W-Z*.6,G-U*.62,1.9+1.2*Y(),j-.6,16770193)}f();{m(37.4,5.199999999999999,242,5.2,8.4,4.6,A,1),v(37.4,13.6,242,5.5,1.1,4.9,2329452,0,.3);for(let[U,V,j,he]of[[0,0,1.18,2.7],[-1.72,-.4,.66,1.5],[1.72,-.4,.66,1.5]])C(37.4+U,14.1,242+V,j,he,A,6),D(37.4+U,14.1+he,242+V,j*1.12,j*1.9,!0);f()}function Te(W,G,Z,U,V,j){K(43.14+W,10.06+G,140.25-Z,U,V,j,Y()*cs)}let Ce=new Ri,Se=new at;function Ze(W){W.updateWorldMatrix(!0,!1),Ce.setFromProjectionMatrix(Se.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse));for(let G of c)G.visible=Ce.intersectsBox(G.geometry.boundingBox);return Ce}return{views:c,visibleDistricts:Ze,gardenTree:Te,finishGarden:f}}function Em(e,t,n){let i=document.getElementById("world"),s=i.querySelector("canvas"),r=matchMedia("(min-aspect-ratio:108/100)"),a=new Map,o=!1,c=!1,l=0,u=(f)=>f>=n&&f<n+t.length?t[f-n].dataset.scene:e[f]?.dataset.scene;function d(f){let g=u(f);if(!g||f===0)return null;let _="./still-"+g+(r.matches?"-wide":"")+".webp?v=c7463c89";if(!a.has(_)){let p=new Image;p.className="still",p.alt="",p.decoding="async",p.src=_,i.insertBefore(p,s),a.set(_,p)}return a.get(_)}function h(){if(!o)return;let f=d(l);for(let g of a.values())g.classList.toggle("on",g===f);d(l+1),d(l-1)}return r.addEventListener("change",h),{show(f){if(f>=0&&f!==l)l=f,o||=!c,h()},start(){o=!0,h()},stop(){c=!0,o=!1;for(let f of a.values())f.remove();a.clear()}}}function Rm(e){let t=window.AudioContext||window.webkitAudioContext,n,i,s=null,r=!1,a=!1,o,c=-1,l=!1,u=!1,d;function h(){if(o)return;let S=4e3,x=new DataView(new ArrayBuffer(44+S)),w=(A,b)=>{for(let y=0;y<b.length;y++)x.setUint8(A+y,b.charCodeAt(y))};w(0,"RIFF"),x.setUint32(4,36+S,!0),w(8,"WAVEfmt "),x.setUint32(16,16,!0),x.setUint16(20,1,!0),x.setUint16(22,1,!0),x.setUint32(24,8e3,!0),x.setUint32(28,8e3,!0),x.setUint16(32,1,!0),x.setUint16(34,8,!0),w(36,"data"),x.setUint32(40,S,!0);for(let A=0;A<S;A++)x.setUint8(44+A,128);o=new Audio(URL.createObjectURL(new Blob([x.buffer],{type:"audio/wav"}))),o.loop=!0,o.setAttribute("playsinline",""),o.setAttribute("x-webkit-airplay","deny")}function f(){n?.close().catch(()=>{}),n=new t,i=n.createGain(),i.gain.value=0;let S=n.createDynamicsCompressor();S.threshold.value=-10,S.ratio.value=8,i.connect(S).connect(n.destination),s=e(n,i),l=u=!1,c=-1}function g(){if(!r||!n||a||document.hidden)return;if(!l&&u&&n.state==="running"&&!o.paused)return;if(l)f();u=!0,_("playback"),o.play().catch(()=>{}),n.resume().catch(()=>{}),i.gain.cancelScheduledValues(n.currentTime),i.gain.setTargetAtTime(1,n.currentTime,.12)}let _=(S)=>{if(navigator.audioSession)try{navigator.audioSession.type=S}catch{}};function p(){n.suspend().catch(()=>{}),o.pause(),c=-1,l=!1}function m(S){if(!n)return;if(u=!1,S){p();return}i.gain.cancelScheduledValues(n.currentTime),i.gain.setTargetAtTime(0,n.currentTime,.06),setTimeout(()=>{if(!r||a||document.hidden)p()},320)}function v(S){if(!t)return;if(r=S,!r){_("auto"),m();return}if(d||=setInterval(()=>{if(!r||a||document.hidden||n.state!=="running")return;l=n.currentTime===c,c=n.currentTime},1500),h(),!n)f();g()}if(t){for(let S of["click","touchend"])document.addEventListener(S,g,{passive:!0,capture:!0});document.addEventListener("visibilitychange",()=>document.hidden?m(!0):g()),addEventListener("pagehide",()=>m(!0)),addEventListener("pageshow",g)}return{able:!!t,set:v,soon(S){if(r&&n)n.resume().then(()=>{if(this.kit)S(this.kit)},()=>{})},get on(){return r},get kit(){return r&&!a&&n?.state==="running"?s:null},hold(S){if(a===S)return;if(a=S,S)m();else g()}}}function C1(e){let t=e.sampleRate*2,n=e.createBuffer(1,t,e.sampleRate),i=n.getChannelData(0);for(let s=0;s<t;s++)i[s]=Math.random()*2-1;return n}function Ic(e,t,n,i,s=.7){let r=e.createBufferSource(),a=e.createBiquadFilter(),o=e.createGain();return r.buffer=C1(e),r.loop=!0,a.type=n,a.frequency.value=i,a.Q.value=s,o.gain.value=0,r.connect(a).connect(o).connect(t),r.start(),{gain:o.gain,tone:a.frequency}}function Cm(e,t,{at:n=e.currentTime,wave:i="sine",hz:s,to:r=s,rise:a=.005,last:o,loud:c}){let l=e.createOscillator(),u=e.createGain();if(l.type=i,l.frequency.setValueAtTime(s,n),r!==s)l.frequency.exponentialRampToValueAtTime(r,n+o);u.gain.setValueAtTime(1e-4,n),u.gain.linearRampToValueAtTime(c,n+a),u.gain.exponentialRampToValueAtTime(1e-4,n+o),l.connect(u).connect(t),l.start(n),l.stop(n+o+.03)}var Os=Rm((e,t)=>{let n=Ic(e,t,"bandpass",520,.5),i=Ic(e,t,"lowpass",160),s=Ic(e,t,"bandpass",900,.8),r=e.createGain(),a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=780,r.gain.value=.5,a.connect(r).connect(t);let o=[[50,57,62,66],[47,54,59,66],[43,55,59,62],[45,52,61,64]],c=(h)=>440*2**((h-69)/12),l=0,u=0,d=0;return{fly(h,f){let g=e.currentTime,_=Math.min(1,Math.abs(h)*1.5);if(n.gain.setTargetAtTime(.09+.34*_,g,.25),n.tone.setTargetAtTime(430+560*_,g,.3),i.gain.setTargetAtTime(.1+.16*_,g,.3),s.gain.setTargetAtTime(Math.max(0,f)*.1,g,.03),l<g+.3){let p=Math.max(g+.05,l);for(let[m,v]of o[u++%4].entries())for(let S of[-3,3]){let x=e.createOscillator(),w=e.createGain();x.type="triangle",x.frequency.value=c(v),x.detune.value=S,w.gain.setValueAtTime(0,p),w.gain.linearRampToValueAtTime(m?.034:.055,p+2.4),w.gain.setTargetAtTime(0,p+5.2,1.1),x.connect(w).connect(a),x.start(p),x.stop(p+10)}l=p+6}if(g>d){if(d)for(let p=0,m=2+Math.random()*4;p<m;p++){let v=2700+Math.random()*1300;Cm(e,t,{at:g+p*.11+Math.random()*.03,hz:v,to:v*(.72+Math.random()*.6),last:.075,loud:.03,rise:.008})}d=g+2.5+Math.random()*5}}}});function Pm(e=globalThis.requestAnimationFrame){let t=[],n=0,i=0,s=(_)=>{if(!t||++i>200)return;if(n&&_-n<60)t.push(_-n);n=_,e(s)};if(e)e(s);let r=1,a=0,o=16.666666666666668,c=[],l=0,u="",d=0,h=0,f=2e4,g=(_)=>_.sort((p,m)=>p-m)[_.length>>1];return{get scale(){return r},step(_,p){if(t){if(t.length>19)t.sort((S,x)=>S-x),o=Math.max(16.666666666666668,t[t.length*.05|0]);t=null}h||=_+2500;let m=_-a;if(a=_,m>250||m<=0)return c=[],!1;if(_<h)return!1;if(!p)return c=[],!1;if(c.push(m)<45)return!1;let v=g(c);if(c=[],u==="less"){if(u="",v<l*.85)return d=_+f,!1;return o=v,r=1,h=_+300,!0}if(u==="more"){if(u="",v>l*1.2)return r=.72,f=Math.min(f*3,6e5),d=_+f,h=_+300,!0;return o=Math.max(16.666666666666668,v),f=2e4,!1}if(v<o*.8)o=Math.max(16.666666666666668,v);if(r===1&&v>o*1.22)return l=v,u="less",r=.72,h=_+300,!0;if(r<1&&_>d)return l=Math.max(16.666666666666668,v),u="more",r=1,h=_+300,!0;return!1}}}Sm(wt);var ls=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),ti=(e)=>document.querySelector(e),ei=ti("#world"),kr=ti("main"),Ir=ti("canvas"),Ka=[...document.querySelectorAll(".leg")],wu=matchMedia("(prefers-reduced-motion: reduce)"),xu=ti("#pause"),Bt=wu.matches,vt,gi=[],_u=0,bi,An,Om,Oc=0,Bs=0,Ur=0,Hn,Im,Nr=0,qa=!1,Br=ti("#strip"),xi=[...Br.querySelectorAll("article")],km=ti(".controls button"),Tu=ti(".controls button:last-child"),ks=Ka.length-1,Gn=Ka.indexOf(Br.closest(".leg")),Bm=(e)=>e>=Gn&&e<Gn+xi.length,Lm=xi.map((e)=>xi.filter((t)=>t.dataset.chapter===e.dataset.chapter)),Bi=-1,Nm=!1,vu=0,Xa=1;function zr(e,t=!1){Br.scrollTo({left:ls(e,0,xi.length-1)*Xa,behavior:Bt||t?"instant":"smooth"})}km.onclick=()=>zr(Bi-1);Tu.onclick=()=>zr(Bi+1);window.addEventListener("keydown",(e)=>{if(ki!==Gn||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return;if(!["ArrowLeft","ArrowRight"].includes(e.key))return;if(e.preventDefault(),e.repeat)return;qa=!1,zr(Bi+(e.key==="ArrowRight"?1:-1),!0)});Br.onfocusin=(e)=>{let t=e.target.closest("article");if(t)zr(xi.indexOf(t),!0)};function Au(){vu=ls(Br.scrollLeft/Xa,0,xi.length-1);let e=Math.round(vu);if(Bi!==e)Bi=e,km.disabled=e===0,Tu.disabled=e===xi.length-1,ti("#count").textContent=Lm[e].indexOf(xi[e])+1+" / "+Lm[e].length}function P1(){if(!Nm&&Math.abs(_u-Gn)<.25){if(Nm=!0,!Bt)Tu.animate([{transform:"translateX(0)"},{transform:"translateX(5px)"},{transform:"translateX(0)"}],{duration:280,easing:"cubic-bezier(.77,0,.175,1)"})}}Br.onscroll=()=>{if(Au(),ki===Gn)Iu.project(Gn+Bi)};var hs=new Ht,Lc=hs.clone(),yu=hs.clone(),mu=hs.clone(),I1=hs.clone(),L1=new Ht().setFromAxisAngle(new H(1,0,0),-Math.PI/2),Dm=new tn,N1=new H(0,0,1),zm=!1,Fc=!1,Dr=0,Fr=0,Eu=0,Ru=0,Su=!1,ja=ti("#sound");ja.hidden=!Os.able;var Cu=(e)=>{Os.set(e),ja.setAttribute("aria-pressed",String(Os.on))};ja.onclick=()=>Cu(!Os.on);var Nc=ti("#tilt"),Va=window.DeviceOrientationEvent;function D1(e){if(Bt||e.beta==null||e.gamma==null)return;let t=Math.PI/180;Dm.set(e.beta*t,(e.alpha||0)*t,-e.gamma*t,"YXZ");let n=window.screen.orientation?.angle??window.orientation??0;if(hs.setFromEuler(Dm).multiply(L1).multiply(I1.setFromAxisAngle(N1,-n*t)),!Fc)yu.copy(hs),Lc.copy(hs),Fc=!0}function Fm(){window.addEventListener("deviceorientation",D1,{passive:!0})}if(Va&&typeof Va.requestPermission==="function"){if(isSecureContext&&!Bt)Nc.hidden=!1;Nc.onclick=async()=>{zm=!0;try{if(await Va.requestPermission()==="granted")Fm()}catch{}Nc.hidden=!0}}else if(Va)Fm();window.addEventListener("pointermove",(e)=>{if(e.pointerType!=="mouse"||Bt)return;Eu=e.clientX/bi*2-1,Ru=e.clientY/An*2-1,Su=!0},{passive:!0});function F1(e){if(Bt||!vt||vt.first){Dr=Fr=0;return}let t=1-Math.exp(-10*e);if(Fc)Lc.slerp(hs,t),yu.slerp(Lc,1-Math.exp(-.82*e)),mu.copy(yu).invert().multiply(Lc),Dr=ls(mu.y*8,-1,1),Fr=ls(mu.x*7,-1,1);else Dr+=((Su?Eu:.12*Math.sin(Nr*.81))-Dr)*t,Fr+=((Su?Ru:.08*Math.sin(Nr*.62))-Fr)*t}var U1=matchMedia("(max-width:1000px) and (max-height:520px) and (min-aspect-ratio:108/100)"),Or=0,Gm=1;function Pu(){let e=Xa,t=gi[ks];if(gi.splice(0,gi.length,...Ka.map((n)=>n.offsetTop)),Gm=ti(".caption").offsetHeight,Xa=Math.max(1,xi[0].getBoundingClientRect().width),Bi>=0&&e!==Xa)zr(Bi,!0);if(t!==void 0&&t!==gi[ks]&&ki>=0)Iu.stay();if(Au(),Or=parseFloat(getComputedStyle(ei).getPropertyValue("--over"))||0,bi===ei.clientWidth&&An===ei.clientHeight-2*Or)return;bi=ei.clientWidth,An=ei.clientHeight-2*Or,Om=bi/An>=1.08,vt?.resize()}var Hm=Pm(),Lr=!1,Dc=0,Oi=0,ki=-1,gu=!1,bu=!1,Um=!1;function Mu(e){let t=ls((e-(Im??e))*.001,0,.048);if(Im=e,document.visibilityState==="hidden"){requestAnimationFrame(Mu);return}let{cover:n,leg:i,p:s}=Iu.frame(e,Bt||!vt);if(Lr!==n)Lr=n,document.body.classList.toggle("in-flight",Lr),document.getElementById("log").inert=Lr;let r=Lr?Math.min(gi[ks],window.scrollY):window.scrollY;_u=s;let a=Bm(i);if(a&&Bi!==i-Gn)zr(i-Gn,!0),Au();let o=r<gi[ks]+An*.52?a?Gn:i:-1;if(ki!==o){if(ki=o,Ka.forEach((u,d)=>{if(!u.firstElementChild)return;u.classList.toggle("here",d===ki),u.firstElementChild.inert=d!==ki}),ei.style.setProperty("--fog",ki>0?"1":"0"),ki===Gn)P1()}if(Uc.show(i),bu!==r>An*.26)bu=r>An*.26,ei.style.setProperty("--veil",bu?"1":"0");if(gu!==r>gi[ks]+An*.86)gu=r>gi[ks]+An*.86,document.body.classList.toggle("indexing",gu);let c=a&&!Bt?Gn+vu:_u,l=Oi;if(!qa||Bt||!a||!Um||Math.abs(c-Oi)<.002)Oi=c;else Oi+=ls((c-Oi)*(1-Math.exp(-11*t)),-1.4*t,1.4*t);if(Um=a,Dc=t&&qa&&!Bt?ls((Oi-l)/t,-1.2,1.2):0,qa=!0,F1(t),!Bt&&vt&&!vt.first)Nr+=t;if(Hn)Bs=Oc;else for(let u=0;u<4;u++)Ur+=(-145*Bs-20*Ur)*t*.25,Bs+=Ur*t*.25;if(r<gi[ks]+An*1.25&&vt&&(!Bt||vt.last!==Oi||vt.fresh)){if(vt.first)Nr=0,vt.first=!1;if(!Bt&&Hm.step(e,!Lr&&Math.abs(Dc)<.002))vt.due=!0;vt(Oi,Nr,Bs,t),vt.last=Oi,vt.fresh=!1}Os.kit?.fly(Dc,Bt?0:Math.sin(Nr*7.64)),requestAnimationFrame(Mu)}Pu();var Iu=Fu(gi,()=>Gm,Bm),Uc=Em(Ka,xi,Gn);window.addEventListener("resize",Pu);new ResizeObserver(Pu).observe(ei);requestAnimationFrame(Mu);function Lu(e){if(Bt=e,ja.disabled=e&&!wu.matches,Os.hold(ja.disabled),document.body.classList.toggle("static",Bt),Nc.hidden=!!(Bt||zm||!isSecureContext||!Va?.requestPermission),xu.setAttribute("aria-pressed",String(Bt)),xu.setAttribute("aria-label",Bt?"Resume flight animation":"Pause flight animation"),Bt)Dr=Fr=Eu=Ru=Bs=Ur=0,Fc=!1,Hn=null;if(vt)vt.fresh=!0}Lu(Bt);wu.onchange=(e)=>Lu(e.matches);xu.onclick=()=>Lu(!Bt);kr.onpointerdown=(e)=>{if(Hn||Bt||!e.isPrimary||e.target.closest("a,button,#strip,summary,#log"))return;kr.setPointerCapture(e.pointerId),Hn={x:e.clientX,v:Bs},Oc=Bs,Ur=0};kr.onpointermove=(e)=>{if(Hn&&e.isPrimary)Oc=ls(Hn.v+(e.clientX-Hn.x)/bi*4,-1,1)};kr.onlostpointercapture=()=>{Hn=null,Oc=0};kr.onpointerup=(e)=>{if(Hn&&Math.abs(e.clientX-Hn.x)<6)Ur=e.clientX<bi*.5?-9:9;Hn=null};kr.onpointercancel=()=>{Hn=null};for(let e of document.querySelectorAll('a[href^="#"]'))e.addEventListener("click",()=>{qa=!1});async function O1(){let e=new Yh({canvas:Ir,alpha:!1,antialias:!0,powerPreference:"high-performance"}),t=async(b)=>{let y=await new wr().loadAsync(b);return y.flipY=!1,y.anisotropy=2,y};e.toneMapping=pa;let n=async()=>{let b=new Wt(await createImageBitmap(new Blob([await Qa("./post.webp?v=c7463c89")],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}));return b.flipY=!1,b.colorSpace=ci,b.anisotropy=8,b.needsUpdate=!0,b},[i,s,r,a]=await Promise.all([...["paint","clouds","crown"].map((b)=>t("./"+b+".webp?v=c7463c89")),n()]);e.initTexture(a);let o=new Ko,c=new cn(44,1,.05,350),l=new Et(new Ca(290,28,18),new Dt({depthWrite:!1,side:pn,uniforms:{clouds:{value:s}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D clouds;varying vec3 v;void main(){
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
 }`}));l.renderOrder=2,o.add(l);let{views:u,visibleDistricts:d,gardenTree:h,finishGarden:f}=Am(o,i,r),g=wm(o,i);o.add(c);let _=ym(o,i,h);f();let p=Fp(o,a),{courier:m,run:v}=await vm(e,o,c,()=>{if(vt)vt.fresh=!0},{world:p.world,city:{traverse:(b)=>u.forEach(b)}});function S(){c.aspect=bi/An,c.setViewOffset(bi,An,0,-Or,bi,An+2*Or),vt.fresh=vt.due=!0}function x(){vt.due=!1;let b=2*Hm.scale,y=Math.round(bi*b),P=Math.round((An+2*Or)*b);if(Ir.width!==y||Ir.height!==P)e.setSize(y,P,!1)}let w=Up(c,m,l,v,_,g,p.update,d);if(e.getContext().isContextLost())throw Error("3D lost while loading");vt=(b,y,P,z)=>{if(w(b,y,P,z,Dc,Dr,Fr,Om,U1.matches,Bt),vt.due)x();e.render(o,c);let L=e.info.render;if(L.triangles!==vt.triangles||L.calls!==vt.calls)vt.calls=L.calls,vt.triangles=L.triangles,Ir.dataset.stats=L.triangles+" triangles / "+L.calls+" calls";if(!ei.classList.contains("ready"))ei.classList.add("ready"),performance.mark("flight-live"),setTimeout(()=>{if(vt)Uc.stop()},600)},vt.first=!0,vt.resize=S,S();let A=vt;Ir.addEventListener("webglcontextlost",()=>{ei.classList.remove("ready"),document.body.classList.add("flat"),Cu(!1),Uc.start(),vt=null}),Ir.addEventListener("webglcontextrestored",()=>{document.body.classList.remove("flat"),vt=A,S()})}O1().catch((e)=>{console.warn(e),document.body.classList.add("flat"),Cu(!1),Uc.start()});
