var ao=(e)=>{let t=globalThis.early?.[e];if(t)delete globalThis.early[e];let n=()=>fetch(e).then((i)=>i.ok?i.arrayBuffer():Promise.reject(Error(`${e} ${i.status}`)));return t?t.catch(n):n()};function Hu(){let e=-1/0,t=0,n=0,i=0,s=0,r=!1,a=0,o=0,c=1/0,l=0,u=0,d=0,h=0,m=!1,g=!1,x=!1,f=0,p=0,y=0,v=-1/0;return{along(_){if(_.timeStamp-v>400||_.deltaX*t<0&&_.deltaY*t<0)f=p=y=0;f=f*.5+Math.abs(_.deltaX),p=p*.5+Math.abs(_.deltaY);let S=y>24?1.5:1,E=S>1?2:0;if(y+=Math.abs(_.deltaX)+Math.abs(_.deltaY),x?p>S*f+E:f>S*p+E){if(x=!x,S>1)e=-1/0}v=_.timeStamp;let b=x?_.deltaX:_.deltaY,M=Math.abs(_.deltaX)>Math.abs(_.deltaY);return{flat:M,delta:r&&t&&x!==M?t*Math.abs(b||_.deltaX+_.deltaY):b||_.deltaX+_.deltaY}},read(_,S){let E=Math.abs(_),b=Math.sign(_),M=S-e,P=E*16.666666666666668/Math.max(8.333333333333334,Math.min(M,400)),O=M>140&&(g||E>=24&&Math.abs(E-n)<E*.05);g=M>140;let D=Math.max(P,u),k=M>140&&P<s*.25;if(m||=k,s=M>400||k?P:D<s*.4?D:(s+P)/2,e=S,n=E,u=P,l=b===t?0:l+E,l&&l<8&&r)return{fresh:!1,step:0};let F=M>400||l>0||O;if(!F&&r){if(o=Math.max(o,s),s<o*.6||c<1/0)if(s<=c)c=s,h=0;else h+=E;if(s<=c*1.8+(m?1:4))d=S;F=c<1/0?S-d>=(m?1:45)&&S-a>180:s>o*.9&&S-a>700&&i>400}if(F){if(r||l||M>1500)i=M>400||O?0:Math.max((l||h)-E,0);r=!1,l=0,t=b,o=0,c=1/0,m=!1,h=0}if(i+=E,r||i<24)return{fresh:F,step:0};return r=!0,a=S,o=s,{fresh:F,step:b}},spend(_){r=!0,a=_,o=Math.max(o,s)}}}var Jr=1550;function eg(e){let t=Math.min(1,Math.max(0,e/Jr)),n=360/Jr,i=Math.min(t,1-t),s=(i<n?i*i/(2*n):i-.5*n)/(1-n);return t<.5?s:1-s}function Wu(e,t,n){let i=e.length-1,s=()=>e.reduce((I,R,C)=>Math.abs(scrollY-R)<Math.abs(scrollY-e[I])?C:I,0),r=s(),a=null,o=0,c=[],l=null,u=!1,d=!1,h=-1/0,m=-1/0,g=scrollY,x=!1,f=!1,p=!1,y=Hu(),v=document.getElementById("log"),_=()=>c.at(-1)??a?.to??r,S=(I=scrollY)=>!d&&I>e[i]+t()*.52&&_()===i&&!a;function E(I){r=I,o=0,a=null,c.length=0,x=d=!1,f=!1}function b(I){let R=_()+I;if(R<0||R>i)return;c.push(R),x=d=!0,u=!1}let M={passive:!0,capture:!0};addEventListener("touchstart",(I)=>{let{clientX:R,clientY:C}=I.touches[0];if(p=S(),l={x:R,y:C,list:p,skip:I.touches.length!==1||window.visualViewport?.scale>1},!l.skip&&!l.list)d=!0,f=!1},M);function P(I){if(I.touches.length)return;let R=l;if(l=null,h=performance.now(),!R||R.skip)return;let C=R.x-I.changedTouches[0].clientX,Y=R.y-I.changedTouches[0].clientY;if(R.list){if(Y<0&&scrollY<v.offsetTop-8)d=x=!0,f=!1;return}if(Math.abs(C)>=Math.abs(Y)||I.type==="touchcancel"){x=!0;return}if(_()===i&&Y>0&&!a&&!c.length&&Y>.2*t()){f=!0,d=x=!1;return}if(x=!0,Math.abs(Y)>=Math.min(t()*.205,168))b(Math.sign(Y))}addEventListener("touchend",P,M),addEventListener("touchcancel",P,M),addEventListener("wheel",(I)=>{if(I.ctrlKey||window.visualViewport?.scale>1||Math.abs(I.deltaY)<=Math.abs(I.deltaX))return;let R=performance.now(),C=I.timeStamp||R,Y=I.deltaY*(I.deltaMode===1?16:I.deltaMode===2?t():1),{fresh:B,step:z}=y.read(Y,C);if(S(Math.max(g,scrollY))){p=!0,h=R,y.spend(C);return}let Z=_()===i&&!a&&!c.length;if(Z&&Y<0&&scrollY>e[i]+1){h=R,d=x=!0,y.spend(C);return}if(B)u=Z&&Y>0;if(u&&Y>0)return;if(I.cancelable)I.preventDefault();else h=R;if(z&&c.length<2){if(a||c.length)m=R;b(z)}},{passive:!1,capture:!0}),addEventListener("keydown",(I)=>{if(I.key==="Home"||I.key==="End"){O();return}if(I.defaultPrevented||I.metaKey||I.ctrlKey||I.altKey||S()||I.target.closest("input,textarea,select,[contenteditable]"))return;let R={ArrowUp:-1,PageUp:-1,ArrowDown:1,PageDown:1," ":I.shiftKey?-1:1}[I.key];if(!R||I.key===" "&&I.target.closest("button,summary")||R>0&&_()===i&&!a)return;if(I.preventDefault(),!I.repeat)b(R)});function O(){u=!1,E(s()),g=scrollY,p=!1}addEventListener("hashchange",O),addEventListener("pageshow",O),addEventListener("click",(I)=>{if(I.target.closest('a[href^="#"]'))requestAnimationFrame(O)});function D(I){if(a||c.length||!n(r))return;if(h=performance.now(),r!==I)r=I,x=d=!0}function k(I,R){if(g!==scrollY){if(!l&&I-h>400)p=!1;if(p&&!l&&!d&&scrollY<g&&scrollY<v.offsetTop-8)E(i),d=x=!0,p=!1,y.spend(I);if(g=scrollY,h=I,!d&&!l&&!f)E(s())}if(a&&(R||I>=a.end))r=a.to,a=null,o=c.length?I+240:I;if(!a&&c.length&&I>=o){let Y=c.shift();if(R)r=Y;else{let B=c.length||I-m<700?Jr*.68:Jr;a={to:Y,start:I,end:I+B,pace:Jr/B}}}if(!a&&!c.length&&!l&&I-h>190){let Y=f?Math.max(g,v.offsetTop):e[r];if((x||f)&&Math.abs(g-Y)>1)window.scrollTo({top:Y,behavior:"instant"}),g=scrollY;x=d=f=!1}let C=a?eg((I-a.start)*a.pace):0;return{cover:d||!!a||c.length>0,leg:a?-1:r,p:a?r+(a.to-r)*C:r}}return{frame:k,project:D,stay:()=>{x=d=!0,h=performance.now()},forward:(I)=>{if(_()===I)b(1)}}}var kd="187";var Bd=0,Ml=1,zd=2;var xa=1,Gd=2,pr=3,$i=0,bn=1,Xt=2,Es=0,_a=1,va=2,Sl=3,wl=4,Hd=5;var mr=100,Wd=101,Vd=102,qd=103,Xd=104,jd=200,Kd=201,Yd=202,Jd=203,Zd=204,$d=205,Qd=206,ef=207,tf=208,nf=209,sf=210,rf=211,af=212,of=213,cf=214,lf=0,hf=1,uf=2,Tl=3,df=4,ff=5,pf=6,mf=7,gf=0,bf=1,xf=2,li=0,Al=1,El=2,Rl=3,Cl=4,Pl=5,Il=6,ya=7;var Ma=301,gr=302,Go=303,Ho=304,br=1e3,xr=1001,Wo=1002,$n=1003,Vo=1004;var Rs=1005;var xn=1006,_r=1007;var Qn=1008;var ei=1009,_f=1010,vf=1011,Sa=1012,Ll=1013,Qi=1014,Di=1015,hi=1016,Nl=1017,Dl=1018,Cs=1020,yf=35902,Mf=35899,Sf=1021,wf=1022,Fi=1023,vr=1026,es=1027,Tf=1028,Fl=1029,Ps=1030,Ul=1031;var Ol=1033,qo=33776,Xo=33777,jo=33778,Ko=33779,kl=35840,Bl=35841,zl=35842,Gl=35843,Hl=36196,Wl=37492,Vl=37496,ql=37488,Xl=37489,Yo=37490,jl=37491,Kl=37808,Yl=37809,Jl=37810,Zl=37811,$l=37812,Ql=37813,eh=37814,th=37815,nh=37816,ih=37817,sh=37818,rh=37819,ah=37820,oh=37821,ch=36492,lh=36494,hh=36495,uh=36283,dh=36284,Jo=36285,fh=36286;var ph=2300,Zo=2301;var mh=0,wa=1,yr=2;var gh=0,Af=1,Is="",ui="srgb",Nn="srgb-linear",bh="linear",Dt="srgb";var Ef=512,Rf=513,Cf=514,xh=515,Pf=516,If=517,_h=518,vh=519;var yh="300 es",Mh=2e3;function tg(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ng(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function hr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Lf(){let e=hr("canvas");return e.style.display="block",e}var Vu={},ur=null;function pa(...e){let t="THREE."+e.shift();if(ur)ur("log",t,...e);else console.log(t,...e)}function Nf(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function et(...e){e=Nf(e);let t="THREE."+e.shift();if(ur)ur("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function lt(...e){e=Nf(e);let t="THREE."+e.shift();if(ur)ur("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function ws(...e){let t=e.join(" ");if(t in Vu)return;Vu[t]=!0,et(...e)}function Df(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Ff={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class di{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qu=1234567,ha=Math.PI/180,Ts=180/Math.PI;function ti(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[e&255]+mn[e>>8&255]+mn[e>>16&255]+mn[e>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[n&63|128]+mn[n>>8&255]+"-"+mn[n>>16&255]+mn[n>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function pt(e,t,n){return Math.max(t,Math.min(n,e))}function Sh(e,t){return(e%t+t)%t}function ig(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function sg(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function ua(e,t,n){return(1-n)*e+n*t}function rg(e,t,n,i){return ua(e,t,1-Math.exp(-n*i))}function ag(e,t=1){return t-Math.abs(Sh(e,t*2)-t)}function og(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function cg(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function lg(e,t){return e+Math.floor(Math.random()*(t-e+1))}function hg(e,t){return e+Math.random()*(t-e)}function ug(e){return e*(.5-Math.random())}function dg(e){if(e!==void 0)qu=e;let t=qu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fg(e){return e*ha}function pg(e){return e*Ts}function mg(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function gg(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function wh(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function bg(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),c=a(n/2),l=r((t+i)/2),u=a((t+i)/2),d=r((t-i)/2),h=a((t-i)/2),m=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":e.set(o*u,c*d,c*h,o*l);break;case"YZY":e.set(c*h,o*u,c*d,o*l);break;case"ZXZ":e.set(c*d,c*h,o*u,o*l);break;case"XZX":e.set(o*u,c*g,c*m,o*l);break;case"YXY":e.set(c*m,o*u,c*g,o*l);break;case"ZYZ":e.set(c*g,c*m,o*u,o*l);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $o(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Th(e,t){if(t.constructor===Float32Array)return e;let n=$o(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Ah(e,t){if(t.constructor===Float32Array)return e;let n=$o(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var hn={DEG2RAD:ha,RAD2DEG:Ts,generateUUID:ti,clamp:pt,euclideanModulo:Sh,mapLinear:ig,inverseLerp:sg,lerp:ua,damp:rg,pingpong:ag,smoothstep:og,smootherstep:cg,randInt:lg,randFloat:hg,randFloatSpread:ug,seededRandom:dg,degToRad:fg,radToDeg:pg,isPowerOfTwo:mg,ceilPowerOfTwo:gg,floorPowerOfTwo:wh,setQuaternionFromProperEuler:bg,normalize:Ah,denormalize:Th};class Ee{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],c=n[i+1],l=n[i+2],u=n[i+3],d=s[r+0],h=s[r+1],m=s[r+2],g=s[r+3];if(u!==g||o!==d||c!==h||l!==m){let x=o*d+c*h+l*m+u*g;if(x<0)d=-d,h=-h,m=-m,g=-g,x=-x;let f=1-a;if(x<.9995){let p=Math.acos(x),y=Math.sin(p);f=Math.sin(f*p)/y,a=Math.sin(a*p)/y,o=o*f+d*a,c=c*f+h*a,l=l*f+m*a,u=u*f+g*a}else{o=o*f+d*a,c=c*f+h*a,l=l*f+m*a,u=u*f+g*a;let p=1/Math.sqrt(o*o+c*c+l*l+u*u);o*=p,c*=p,l*=p,u*=p}}e[t]=o,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],c=n[i+2],l=n[i+3],u=s[r],d=s[r+1],h=s[r+2],m=s[r+3];return e[t]=a*m+l*u+o*h-c*d,e[t+1]=o*m+l*d+c*u-a*h,e[t+2]=c*m+l*h+a*d-o*u,e[t+3]=l*m-a*u-o*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,c=a(n/2),l=a(i/2),u=a(s/2),d=o(n/2),h=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=d*l*u+c*h*m,this._y=c*h*u-d*l*m,this._z=c*l*m+d*h*u,this._w=c*l*u-d*h*m;break;case"YXZ":this._x=d*l*u+c*h*m,this._y=c*h*u-d*l*m,this._z=c*l*m-d*h*u,this._w=c*l*u+d*h*m;break;case"ZXY":this._x=d*l*u-c*h*m,this._y=c*h*u+d*l*m,this._z=c*l*m+d*h*u,this._w=c*l*u-d*h*m;break;case"ZYX":this._x=d*l*u-c*h*m,this._y=c*h*u+d*l*m,this._z=c*l*m-d*h*u,this._w=c*l*u+d*h*m;break;case"YZX":this._x=d*l*u+c*h*m,this._y=c*h*u+d*l*m,this._z=c*l*m-d*h*u,this._w=c*l*u-d*h*m;break;case"XZY":this._x=d*l*u-c*h*m,this._y=c*h*u-d*l*m,this._z=c*l*m+d*h*u,this._w=c*l*u+d*h*m;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],u=t[10],d=n+a+u;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(l-o)*h,this._y=(s-c)*h,this._z=(r-i)*h}else if(n>a&&n>u){let h=2*Math.sqrt(1+n-a-u);this._w=(l-o)/h,this._x=.25*h,this._y=(i+r)/h,this._z=(s+c)/h}else if(a>u){let h=2*Math.sqrt(1+a-n-u);this._w=(s-c)/h,this._x=(i+r)/h,this._y=.25*h,this._z=(o+l)/h}else{let h=2*Math.sqrt(1+u-n-a);this._w=(r-i)/h,this._x=(s+c)/h,this._y=(o+l)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<1e-8)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:c,_w:l}=t;return this._x=n*l+r*a+i*c-s*o,this._y=i*l+r*o+s*a-n*c,this._z=s*l+r*c+n*o-i*a,this._w=r*l-n*a-i*o-s*c,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<.9995){let c=Math.acos(a),l=Math.sin(c);o=Math.sin(o*c)/l,t=Math.sin(t*c)/l,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,c=2*(r*i-a*n),l=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+o*c+r*u-a*l,this.y=n+o*l+a*c-s*u,this.z=i+o*u+s*l-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vc.copy(this).projectOnVector(e),this.sub(Vc)}reflect(e){return this.sub(Vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Vc=new V,Xu=new Nt;class ht{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,c){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,c)}set(e,t,n,i,s,r,a,o,c){let l=this.elements;return l[0]=e,l[1]=i,l[2]=a,l[3]=t,l[4]=s,l[5]=o,l[6]=n,l[7]=r,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],c=n[1],l=n[4],u=n[7],d=n[2],h=n[5],m=n[8],g=i[0],x=i[3],f=i[6],p=i[1],y=i[4],v=i[7],_=i[2],S=i[5],E=i[8];return s[0]=r*g+a*p+o*_,s[3]=r*x+a*y+o*S,s[6]=r*f+a*v+o*E,s[1]=c*g+l*p+u*_,s[4]=c*x+l*y+u*S,s[7]=c*f+l*v+u*E,s[2]=d*g+h*p+m*_,s[5]=d*x+h*y+m*S,s[8]=d*f+h*v+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],l=e[8];return t*r*l-t*a*c-n*s*l+n*a*o+i*s*c-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],l=e[8],u=l*r-a*c,d=a*o-l*s,h=c*s-r*o,m=t*u+n*d+i*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(i*c-l*n)*g,e[2]=(a*n-i*r)*g,e[3]=d*g,e[4]=(l*t-i*o)*g,e[5]=(i*s-a*t)*g,e[6]=h*g,e[7]=(n*o-c*t)*g,e[8]=(r*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),c=Math.sin(s);return this.set(n*o,n*c,-n*(o*r+c*a)+r+e,-i*c,i*o,-i*(-c*r+o*a)+a+t,0,0,1),this}scale(e,t){return ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qc.makeScale(e,t)),this}rotate(e){return ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qc.makeRotation(-e)),this}translate(e,t){return ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qc.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var qc=new ht,ju=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ku=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xg(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:ju,fromXYZ:Ku,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:ju,fromXYZ:Ku,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var bt=xg();function Li(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function lr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var qs;class Eh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(qs===void 0)qs=hr("canvas");qs.width=e.width,qs.height=e.height;let i=qs.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Li(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Li(t[n]/255)*255);else t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var _g=0;class Ta{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Xc(i[r].image));else s.push(Xc(i[r]))}else s=Xc(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Xc(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Eh.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return et("Texture: Unable to serialize Texture."),{}}var vg=0,jc=new V;class qt extends di{constructor(e=qt.DEFAULT_IMAGE,t=qt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,c=qt.DEFAULT_ANISOTROPY,l=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=ti(),this.name="",this.source=new Ta(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=300;qt.DEFAULT_ANISOTROPY=1;class It{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<1e-4)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=.01,a=.1,o=e.elements,c=o[0],l=o[4],u=o[8],d=o[1],h=o[5],m=o[9],g=o[2],x=o[6],f=o[10];if(Math.abs(l-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(l+d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(c+h+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(h+1)/2,_=(f+1)/2,S=(l+d)/4,E=(u+g)/4,b=(m+x)/4;if(y>v&&y>_)if(y<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(y),i=S/n,s=E/n;else if(v>_)if(v<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(v),n=S/i,s=b/i;else if(_<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(_),n=E/s,i=b/s;return this.set(n,i,s,t),this}let p=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(d-l)*(d-l));if(Math.abs(p)<.001)p=1;return this.x=(x-m)/p,this.y=(u-g)/p,this.z=(d-l)/p,this.w=Math.acos((c+h+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Rh extends di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new qt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)if(this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0)this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ta(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends Rh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Qo extends qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ch extends qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class rt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,c,l,u,d,h,m,g,x){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,c,l,u,d,h,m,g,x)}set(e,t,n,i,s,r,a,o,c,l,u,d,h,m,g,x){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=a,f[13]=o,f[2]=c,f[6]=l,f[10]=u,f[14]=d,f[3]=h,f[7]=m,f[11]=g,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Xs.setFromMatrixColumn(e,0).length(),s=1/Xs.setFromMatrixColumn(e,1).length(),r=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),c=Math.sin(i),l=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=r*l,h=r*u,m=a*l,g=a*u;t[0]=o*l,t[4]=-o*u,t[8]=c,t[1]=h+m*c,t[5]=d-g*c,t[9]=-a*o,t[2]=g-d*c,t[6]=m+h*c,t[10]=r*o}else if(e.order==="YXZ"){let d=o*l,h=o*u,m=c*l,g=c*u;t[0]=d+g*a,t[4]=m*a-h,t[8]=r*c,t[1]=r*u,t[5]=r*l,t[9]=-a,t[2]=h*a-m,t[6]=g+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*l,h=o*u,m=c*l,g=c*u;t[0]=d-g*a,t[4]=-r*u,t[8]=m+h*a,t[1]=h+m*a,t[5]=r*l,t[9]=g-d*a,t[2]=-r*c,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*l,h=r*u,m=a*l,g=a*u;t[0]=o*l,t[4]=m*c-h,t[8]=d*c+g,t[1]=o*u,t[5]=g*c+d,t[9]=h*c-m,t[2]=-c,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,h=r*c,m=a*o,g=a*c;t[0]=o*l,t[4]=g-d*u,t[8]=m*u+h,t[1]=u,t[5]=r*l,t[9]=-a*l,t[2]=-c*l,t[6]=h*u+m,t[10]=d-g*u}else if(e.order==="XZY"){let d=r*o,h=r*c,m=a*o,g=a*c;t[0]=o*l,t[4]=-u,t[8]=c*l,t[1]=d*u+g,t[5]=r*l,t[9]=h*u-m,t[2]=m*u-h,t[6]=a*l,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yg,e,Mg)}lookAt(e,t,n){let i=this.elements;if(Pn.subVectors(e,t),Pn.lengthSq()===0)Pn.z=1;if(Pn.normalize(),qi.crossVectors(n,Pn),qi.lengthSq()===0){if(Math.abs(n.z)===1)Pn.x+=1e-4;else Pn.z+=1e-4;Pn.normalize(),qi.crossVectors(n,Pn)}return qi.normalize(),oo.crossVectors(Pn,qi),i[0]=qi.x,i[4]=oo.x,i[8]=Pn.x,i[1]=qi.y,i[5]=oo.y,i[9]=Pn.y,i[2]=qi.z,i[6]=oo.z,i[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],c=n[12],l=n[1],u=n[5],d=n[9],h=n[13],m=n[2],g=n[6],x=n[10],f=n[14],p=n[3],y=n[7],v=n[11],_=n[15],S=i[0],E=i[4],b=i[8],M=i[12],P=i[1],O=i[5],D=i[9],k=i[13],F=i[2],A=i[6],I=i[10],R=i[14],C=i[3],Y=i[7],B=i[11],z=i[15];return s[0]=r*S+a*P+o*F+c*C,s[4]=r*E+a*O+o*A+c*Y,s[8]=r*b+a*D+o*I+c*B,s[12]=r*M+a*k+o*R+c*z,s[1]=l*S+u*P+d*F+h*C,s[5]=l*E+u*O+d*A+h*Y,s[9]=l*b+u*D+d*I+h*B,s[13]=l*M+u*k+d*R+h*z,s[2]=m*S+g*P+x*F+f*C,s[6]=m*E+g*O+x*A+f*Y,s[10]=m*b+g*D+x*I+f*B,s[14]=m*M+g*k+x*R+f*z,s[3]=p*S+y*P+v*F+_*C,s[7]=p*E+y*O+v*A+_*Y,s[11]=p*b+y*D+v*I+_*B,s[15]=p*M+y*k+v*R+_*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],c=e[13],l=e[2],u=e[6],d=e[10],h=e[14],m=e[3],g=e[7],x=e[11],f=e[15],p=o*h-c*d,y=a*h-c*u,v=a*d-o*u,_=r*h-c*l,S=r*d-o*l,E=r*u-a*l;return t*(g*p-x*y+f*v)-n*(m*p-x*_+f*S)+i*(m*y-g*_+f*E)-s*(m*v-g*S+x*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],c=e[6],l=e[10];return t*(r*l-a*c)-n*(s*l-a*o)+i*(s*c-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],l=e[8],u=e[9],d=e[10],h=e[11],m=e[12],g=e[13],x=e[14],f=e[15],p=t*a-n*r,y=t*o-i*r,v=t*c-s*r,_=n*o-i*a,S=n*c-s*a,E=i*c-s*o,b=l*g-u*m,M=l*x-d*m,P=l*f-h*m,O=u*x-d*g,D=u*f-h*g,k=d*f-h*x,F=p*k-y*D+v*O+_*P-S*M+E*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/F;return e[0]=(a*k-o*D+c*O)*A,e[1]=(i*D-n*k-s*O)*A,e[2]=(g*E-x*S+f*_)*A,e[3]=(d*S-u*E-h*_)*A,e[4]=(o*P-r*k-c*M)*A,e[5]=(t*k-i*P+s*M)*A,e[6]=(x*v-m*E-f*y)*A,e[7]=(l*E-d*v+h*y)*A,e[8]=(r*D-a*P+c*b)*A,e[9]=(n*P-t*D-s*b)*A,e[10]=(m*S-g*v+f*p)*A,e[11]=(u*v-l*S-h*p)*A,e[12]=(a*M-r*O-o*b)*A,e[13]=(t*O-n*M+i*b)*A,e[14]=(g*y-m*_-x*p)*A,e[15]=(l*_-u*y+d*p)*A,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,c=s*r,l=s*a;return this.set(c*r+n,c*a-i*o,c*o+i*a,0,c*a+i*o,l*a+n,l*o-i*r,0,c*o-i*a,l*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,c=s+s,l=r+r,u=a+a,d=s*c,h=s*l,m=s*u,g=r*l,x=r*u,f=a*u,p=o*c,y=o*l,v=o*u,{x:_,y:S,z:E}=n;return i[0]=(1-(g+f))*_,i[1]=(h+v)*_,i[2]=(m-y)*_,i[3]=0,i[4]=(h-v)*S,i[5]=(1-(d+f))*S,i[6]=(x+p)*S,i[7]=0,i[8]=(m+y)*E,i[9]=(x-p)*E,i[10]=(1-(d+g))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Xs.set(i[0],i[1],i[2]).length(),a=Xs.set(i[4],i[5],i[6]).length(),o=Xs.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Kn.copy(this);let c=1/r,l=1/a,u=1/o;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=l,Kn.elements[5]*=l,Kn.elements[6]*=l,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,t.setFromRotationMatrix(Kn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2e3,o=!1){let c=this.elements,l=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),h=(n+i)/(n-i),m,g;if(o)m=s/(r-s),g=r*s/(r-s);else if(a===2e3)m=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),g=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2e3,o=!1){let c=this.elements,l=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),h=-(n+i)/(n-i),m,g;if(o)m=1/(r-s),g=r/(r-s);else if(a===2e3)m=-2/(r-s),g=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),g=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Xs=new V,Kn=new rt,yg=new V(0,0,0),Mg=new V(1,1,1),qi=new V,oo=new V,Pn=new V,Yu=new rt,Ju=new Nt;class nn{constructor(e=0,t=0,n=0,i=nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],c=i[5],l=i[9],u=i[2],d=i[6],h=i[10];switch(t){case"XYZ":if(this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-l,h),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,c),this._z=0;break;case"YXZ":if(this._x=Math.asin(-pt(l,-1,1)),Math.abs(l)<.9999999)this._y=Math.atan2(a,h),this._z=Math.atan2(o,c);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(pt(d,-1,1)),Math.abs(d)<.9999999)this._y=Math.atan2(-u,h),this._z=Math.atan2(-r,c);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999)this._x=Math.atan2(d,h),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,c);break;case"YZX":if(this._z=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(a,h);break;case"XZY":if(this._z=Math.asin(-pt(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(d,c),this._y=Math.atan2(a,s);else this._x=Math.atan2(-l,h),this._y=0;break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}nn.DEFAULT_ORDER="XYZ";class ec{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Sg=0,Zu=new V,js=new Nt,Ai=new rt,co=new V,Zr=new V,wg=new V,Tg=new Nt,$u=new V(1,0,0),Qu=new V(0,1,0),ed=new V(0,0,1),td={type:"added"},Ag={type:"removed"},Ks={type:"childadded",child:null},Kc={type:"childremoved",child:null};class Tt extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();let e=new V,t=new nn,n=new Nt,i=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rt},normalMatrix:{value:new ht}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ec,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis($u,e)}rotateY(e){return this.rotateOnAxis(Qu,e)}rotateZ(e){return this.rotateOnAxis(ed,e)}translateOnAxis(e,t){return Zu.copy(e).applyQuaternion(this.quaternion),this.position.add(Zu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($u,e)}translateY(e){return this.translateOnAxis(Qu,e)}translateZ(e){return this.translateOnAxis(ed,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)co.copy(e);else co.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Ai.lookAt(Zr,co,this.up);else Ai.lookAt(co,Zr,this.up);if(this.quaternion.setFromRotationMatrix(Ai),i)Ai.extractRotation(i.matrixWorld),js.setFromRotationMatrix(Ai),this.quaternion.premultiply(js.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return lt("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(td),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null;else lt("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ag),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld);return e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(td),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,e,wg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,Tg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null)i.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let c=0,l=o.length;c<l;c++){let u=o[c];s(e.shapes,u)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,c=this.material.length;o<c;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),c=r(e.textures),l=r(e.images),u=r(e.shapes),d=r(e.skeletons),h=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(c.length>0)n.textures=c;if(l.length>0)n.images=l;if(u.length>0)n.shapes=u;if(d.length>0)n.skeletons=d;if(h.length>0)n.animations=h;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let c in a){let l=a[c];delete l.metadata,o.push(l)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Tt.DEFAULT_UP=new V(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Bt extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}var Eg={type:"move"};class Aa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let g of e.hand.values()){let x=t.getJointPose(g,n),f=this._getHandJoint(c,g);if(x!==null)f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius;f.visible=x!==null}let l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=l.position.distanceTo(u.position),h=.02,m=.005;if(c.inputState.pinching&&d>h+m)c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!c.inputState.pinching&&d<=h-m)c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Eg)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(c!==null)c.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},lo={h:0,s:0,l:0};function Yc(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return e+(t-e)*6*n;if(n<.5)return t;if(n<.6666666666666666)return e+(t-e)*6*(.6666666666666666-n);return e}class Ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=bt.workingColorSpace){if(e=Sh(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Yc(r,s,e+.3333333333333333),this.g=Yc(r,s,e),this.b=Yc(r,s,e-.3333333333333333)}return bt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)et("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Uf[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else et("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return bt.workingToColorSpace(gn.copy(this),e),Math.round(pt(gn.r*255,0,255))*65536+Math.round(pt(gn.g*255,0,255))*256+Math.round(pt(gn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(gn.copy(this),t);let{r:n,g:i,b:s}=gn,r=Math.max(n,i,s),a=Math.min(n,i,s),o,c,l=(a+r)/2;if(a===r)o=0,c=0;else{let u=r-a;switch(c=l<=.5?u/(r+a):u/(2-r-a),r){case n:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-n)/u+2;break;case s:o=(n-i)/u+4;break}o/=6}return e.h=o,e.s=c,e.l=l,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e="srgb"){bt.workingToColorSpace(gn.copy(this),e);let{r:t,g:n,b:i}=gn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(lo);let n=ua(Xi.h,lo.h,t),i=ua(Xi.s,lo.s,t),s=ua(Xi.l,lo.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var gn=new Ye;Ye.NAMES=Uf;class Mr extends Tt{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Yn=new V,Ei=new V,Jc=new V,Ri=new V,Ys=new V,Js=new V,nd=new V,Zc=new V,$c=new V,Qc=new V,el=new It,tl=new It,nl=new It;class Ln{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Yn.subVectors(e,t),i.cross(Yn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Yn.subVectors(i,t),Ei.subVectors(n,t),Jc.subVectors(e,t);let r=Yn.dot(Yn),a=Yn.dot(Ei),o=Yn.dot(Jc),c=Ei.dot(Ei),l=Ei.dot(Jc),u=r*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,h=(c*o-a*l)*d,m=(r*l-a*o)*d;return s.set(1-h-m,m,h)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Ri)===null)return!1;return Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Ri)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Ri.x),o.addScaledVector(r,Ri.y),o.addScaledVector(a,Ri.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return el.setScalar(0),tl.setScalar(0),nl.setScalar(0),el.fromBufferAttribute(e,t),tl.fromBufferAttribute(e,n),nl.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(el,s.x),r.addScaledVector(tl,s.y),r.addScaledVector(nl,s.z),r}static isFrontFacing(e,t,n,i){return Yn.subVectors(n,t),Ei.subVectors(e,t),Yn.cross(Ei).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Yn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return Ln.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ln.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Ln.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Ln.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ln.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Ys.subVectors(i,n),Js.subVectors(s,n),Zc.subVectors(e,n);let o=Ys.dot(Zc),c=Js.dot(Zc);if(o<=0&&c<=0)return t.copy(n);$c.subVectors(e,i);let l=Ys.dot($c),u=Js.dot($c);if(l>=0&&u<=l)return t.copy(i);let d=o*u-l*c;if(d<=0&&o>=0&&l<=0&&o-l>0)return r=o/(o-l),t.copy(n).addScaledVector(Ys,r);Qc.subVectors(e,s);let h=Ys.dot(Qc),m=Js.dot(Qc);if(m>=0&&h<=m)return t.copy(s);let g=h*c-o*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Js,a);let x=l*m-h*u;if(x<=0&&u-l>=0&&h-m>=0)return nd.subVectors(s,i),a=(u-l)/(u-l+(h-m)),t.copy(i).addScaledVector(nd,a);let f=1/(x+g+d);return r=g*f,a=d*f,t.copy(n).addScaledVector(Ys,r).addScaledVector(Js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Gn{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Jn);else Jn.fromBufferAttribute(s,r);Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();ho.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();ho.copy(n.boundingBox)}ho.applyMatrix4(e.matrixWorld),this.union(ho)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($r),uo.subVectors(this.max,$r),Zs.subVectors(e.a,$r),$s.subVectors(e.b,$r),Qs.subVectors(e.c,$r),ji.subVectors($s,Zs),Ki.subVectors(Qs,$s),_s.subVectors(Zs,Qs);let t=[0,-ji.z,ji.y,0,-Ki.z,Ki.y,0,-_s.z,_s.y,ji.z,0,-ji.x,Ki.z,0,-Ki.x,_s.z,0,-_s.x,-ji.y,ji.x,0,-Ki.y,Ki.x,0,-_s.y,_s.x,0];if(!il(t,Zs,$s,Qs,uo))return!1;if(t=[1,0,0,0,1,0,0,0,1],!il(t,Zs,$s,Qs,uo))return!1;return fo.crossVectors(ji,Ki),t=[fo.x,fo.y,fo.z],il(t,Zs,$s,Qs,uo)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Ci=[new V,new V,new V,new V,new V,new V,new V,new V],Jn=new V,ho=new Gn,Zs=new V,$s=new V,Qs=new V,ji=new V,Ki=new V,_s=new V,$r=new V,uo=new V,fo=new V,vs=new V;function il(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){vs.fromArray(e,r);let o=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),c=t.dot(vs),l=n.dot(vs),u=i.dot(vs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var en=new V,po=new Ee,Rg=0;class Yt extends di{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?$o(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyMatrix3(e),this.setXY(t,po.x,po.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Th(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ah(e,this.array)}}class tc extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class nc extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class mt extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Cg=new Gn,Qr=new V,sl=new V;class _n{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Cg.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qr.subVectors(e,this.center);let t=Qr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Qr,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else sl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qr.copy(e.center).add(sl)),this.expandByPoint(Qr.copy(e.center).sub(sl));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Pg=0,Bn=new rt,rl=new Tt,er=new V,In=new Gn,ea=new Gn,cn=new V;class Rt extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new(tg(e)?nc:tc)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new ht().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return rl.lookAt(e),rl.updateMatrix(),this.applyMatrix4(rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Gn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(In.setFromBufferAttribute(s),this.morphTargetsRelative)cn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(cn);else this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new _n;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(ea.setFromBufferAttribute(a),this.morphTargetsRelative)cn.addVectors(In.min,ea.min),In.expandByPoint(cn),cn.addVectors(In.max,ea.max),In.expandByPoint(cn);else In.expandByPoint(ea.min),In.expandByPoint(ea.max)}In.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)cn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(cn));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++){if(cn.fromBufferAttribute(a,c),o)er.fromBufferAttribute(e,c),cn.add(er);i=Math.max(i,n.distanceToSquared(cn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],c=new Uint8Array(n.count);for(let M=0;M<n.count;M++)a[M]=new V,o[M]=new V;let l=new V,u=new V,d=new V,h=new Ee,m=new Ee,g=new Ee,x=new V,f=new V;function p(M,P,O){c[M]=c[P]=c[O]=1,l.fromBufferAttribute(n,M),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,O),h.fromBufferAttribute(s,M),m.fromBufferAttribute(s,P),g.fromBufferAttribute(s,O),u.sub(l),d.sub(l),m.sub(h),g.sub(h);let D=1/(m.x*g.y-g.x*m.y);if(!isFinite(D))return;x.copy(u).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(D),f.copy(d).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(D),a[M].add(x),a[P].add(x),a[O].add(x),o[M].add(f),o[P].add(f),o[O].add(f)}let y=this.groups;if(y.length===0)y=[{start:0,count:e.count}];for(let M=0,P=y.length;M<P;++M){let O=y[M],{start:D,count:k}=O;for(let F=D,A=D+k;F<A;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new V,_=new V,S=new V,E=new V;function b(M){S.fromBufferAttribute(i,M),E.copy(S);let P=a[M];v.copy(P),v.sub(S.multiplyScalar(S.dot(P))).normalize(),_.crossVectors(E,P);let D=_.dot(o[M])<0?-1:1;r.setXYZW(M,v.x,v.y,v.z,D)}for(let M=0,P=n.count;M<P;++M)if(c[M])b(M);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new V,s=new V,r=new V,a=new V,o=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,h=e.count;d<h;d+=3){let m=e.getX(d+0),g=e.getX(d+1),x=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),l.subVectors(r,s),u.subVectors(i,s),l.cross(u),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),a.add(l),o.add(l),c.add(l),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),l.subVectors(r,s),u.subVectors(i,s),l.cross(u),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,o){let{array:c,itemSize:l,normalized:u}=a,d=new c.constructor(o.length*l),h=0,m=0;for(let g=0,x=o.length;g<x;g++){if(a.isInterleavedBufferAttribute)h=o[g]*a.data.stride+a.offset;else h=o[g]*l;for(let f=0;f<l;f++)d[m++]=c[h++]}return new Yt(d,l,u)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Rt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],c=e(o,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let o=[],c=s[a];for(let l=0,u=c.length;l<u;l++){let d=c[l],h=e(d,n);o.push(h)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)if(o[c]!==void 0)e[c]=o[c];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],l=[];for(let u=0,d=c.length;u<d;u++){let h=c[u];l.push(h.toJSON(e.data))}if(l.length>0)i[o]=l,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(t))}let s=e.morphAttributes;for(let c in s){let l=[],u=s[c];for(let d=0,h=u.length;d<h;d++)l.push(u[d].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,l=r.length;c<l;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sr{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=id(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=this.array.slice(0).buffer;let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=id(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function id(e){if(e.buffer._uuid===void 0)e.buffer._uuid=ti();if(e.byteOffset===0&&e.byteLength===e.buffer.byteLength)return e.buffer._uuid;return e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var wn=new V;class Zi{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?$o(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];if(this.normalized)t=this._denormalize(t);return t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];if(this.normalized)t=this._denormalize(t);return t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];if(this.normalized)t=this._denormalize(t);return t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];if(this.normalized)t=this._denormalize(t);return t}setXY(e,t,n){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.clone(e);return new Zi(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(e){if(e===void 0){pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Th(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ah(e,this.data.array)}}var al=new V,Ig=new V,Lg=new ht;class oi{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=al.subVectors(n,t).cross(Ig.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(al),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lg.getNormalMatrix(e),i=this.coplanarPoint(al).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Ng=0;class Tn extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Ye().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new oi().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Ee().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class Ea extends Tn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var tr,ta=new V,nr=new V,ir=new V,sr=new Ee,na=new Ee,Of=new rt,mo=new V,ia=new V,go=new V,sd=new Ee,ol=new Ee,rd=new Ee;class ic extends Tt{constructor(e=new Ea){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new Rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sr(t,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new Zi(n,3,0,!1)),tr.setAttribute("uv",new Zi(n,2,3,!1))}this.geometry=tr,this.material=e,this.center=new Ee(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){if(e.camera===null)lt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(nr.setFromMatrixScale(this.matrixWorld),Of.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)nr.multiplyScalar(-ir.z);let n=this.material.rotation,i,s;if(n!==0)s=Math.cos(n),i=Math.sin(n);let r=this.center;bo(mo.set(-.5,-.5,0),ir,r,nr,i,s),bo(ia.set(.5,-.5,0),ir,r,nr,i,s),bo(go.set(.5,.5,0),ir,r,nr,i,s),sd.set(0,0),ol.set(1,0),rd.set(1,1);let a=e.ray.intersectTriangle(mo,ia,go,!1,ta);if(a===null){if(bo(ia.set(-.5,.5,0),ir,r,nr,i,s),ol.set(0,1),a=e.ray.intersectTriangle(mo,go,ia,!1,ta),a===null)return}let o=e.ray.origin.distanceTo(ta);if(o<e.near||o>e.far)return;t.push({distance:o,point:ta.clone(),uv:Ln.getInterpolation(ta,mo,ia,go,sd,ol,rd,new Ee),face:null,object:this})}copy(e,t){if(super.copy(e,t),e.center!==void 0)this.center.copy(e.center);return this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function bo(e,t,n,i,s,r){if(sr.subVectors(e,n).addScalar(.5).multiply(i),s!==void 0)na.x=r*sr.x-s*sr.y,na.y=s*sr.x+r*sr.y;else na.copy(sr);e.copy(t),e.x+=na.x,e.y+=na.y,e.applyMatrix4(Of)}var Pi=new V,cl=new V,xo=new V,_o=new V;class wr{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){cl.copy(e).add(t).multiplyScalar(.5),xo.copy(t).sub(e).normalize(),_o.copy(this.origin).sub(cl);let s=e.distanceTo(t)*.5,r=-this.direction.dot(xo),a=_o.dot(this.direction),o=-_o.dot(xo),c=_o.lengthSq(),l=Math.abs(1-r*r),u,d,h,m;if(l>0)if(u=r*o-a,d=r*a-o,m=s*l,u>=0)if(d>=-m)if(d<=m){let g=1/l;u*=g,d*=g,h=u*(u+r*d+2*a)+d*(r*u+d+2*o)+c}else d=s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+c;else d=-s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+c;else if(d<=-m)u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-o),s),h=-u*u+d*(d+2*o)+c;else if(d<=m)u=0,d=Math.min(Math.max(-s,-o),s),h=d*(d+2*o)+c;else u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-o),s),h=-u*u+d*(d+2*o)+c;else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+c;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(cl).addScaledVector(xo,d);return h}intersectSphere(e,t){if(e.radius<0)return null;Pi.subVectors(e.center,this.origin);let n=Pi.dot(this.direction),i=Pi.dot(Pi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;if(c>=0)n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c;else n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c;if(l>=0)s=(e.min.y-d.y)*l,r=(e.max.y-d.y)*l;else s=(e.max.y-d.y)*l,r=(e.min.y-d.y)*l;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)a=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u;else a=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:c,z:l}=a,u=e.x-r.x,d=e.y-r.y,h=e.z-r.z,m=t.x-r.x,g=t.y-r.y,x=t.z-r.z,f=n.x-r.x,p=n.y-r.y,y=n.z-r.z,v=Math.abs(o),_=Math.abs(c),S=Math.abs(l),E,b,M,P,O,D,k,F,A,I,R,C;if(v>=_&&v>=S)if(M=o,D=u,A=m,C=f,o>=0)E=c,b=l,P=d,O=h,k=g,F=x,I=p,R=y;else E=l,b=c,P=h,O=d,k=x,F=g,I=y,R=p;else if(_>=S)if(M=c,D=d,A=g,C=p,c>=0)E=l,b=o,P=h,O=u,k=x,F=m,I=y,R=f;else E=o,b=l,P=u,O=h,k=m,F=x,I=f,R=y;else if(M=l,D=h,A=x,C=y,l>=0)E=o,b=c,P=u,O=d,k=m,F=g,I=f,R=p;else E=c,b=o,P=d,O=u,k=g,F=m,I=p,R=f;if(M===0)return null;let Y=E/M,B=b/M,z=1/M,Z=P-Y*D,ce=O-B*D,K=k-Y*A,se=F-B*A,ve=I-Y*C,Se=R-B*C,Ce=ve*se-Se*K,_e=Z*Se-ce*ve,$e=K*ce-se*Z;if(i){if(Ce<0||_e<0||$e<0)return null}else if((Ce<0||_e<0||$e<0)&&(Ce>0||_e>0||$e>0))return null;let Je=Ce+_e+$e;if(Je===0)return null;let W=z*(Ce*D+_e*A+$e*C);if(Je>0?W<0:W>0)return null;return this.at(W/Je,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ni extends Tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var ad=new rt,ys=new wr,vo=new _n,od=new V,yo=new V,Mo=new V,So=new V,ll=new V,wo=new V,cd=new V,To=new V;class Ct extends Tt{constructor(e=new Rt,t=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){wo.set(0,0,0);for(let o=0,c=s.length;o<c;o++){let l=a[o],u=s[o];if(l===0)continue;if(ll.fromBufferAttribute(u,e),r)wo.addScaledVector(ll,l);else wo.addScaledVector(ll.sub(t),l)}t.add(wo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(vo.copy(n.boundingSphere),vo.applyMatrix4(s),ys.copy(e.ray).recast(e.near),vo.containsPoint(ys.origin)===!1){if(ys.intersectSphere(vo,od)===null)return;if(ys.origin.distanceToSquared(od)>(e.far-e.near)**2)return}if(ad.copy(s).invert(),ys.copy(e.ray).applyMatrix4(ad),n.boundingBox!==null){if(ys.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,ys)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,{groups:d,drawRange:h}=s;if(a!==null)if(Array.isArray(r))for(let m=0,g=d.length;m<g;m++){let x=d[m],f=r[x.materialIndex],p=Math.max(x.start,h.start),y=Math.min(a.count,Math.min(x.start+x.count,h.start+h.count));for(let v=p,_=y;v<_;v+=3){let S=a.getX(v),E=a.getX(v+1),b=a.getX(v+2);if(i=Ao(this,f,e,n,c,l,u,S,E,b),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let m=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let x=m,f=g;x<f;x+=3){let p=a.getX(x),y=a.getX(x+1),v=a.getX(x+2);if(i=Ao(this,r,e,n,c,l,u,p,y,v),i)i.faceIndex=Math.floor(x/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,g=d.length;m<g;m++){let x=d[m],f=r[x.materialIndex],p=Math.max(x.start,h.start),y=Math.min(o.count,Math.min(x.start+x.count,h.start+h.count));for(let v=p,_=y;v<_;v+=3){let S=v,E=v+1,b=v+2;if(i=Ao(this,f,e,n,c,l,u,S,E,b),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let m=Math.max(0,h.start),g=Math.min(o.count,h.start+h.count);for(let x=m,f=g;x<f;x+=3){let p=x,y=x+1,v=x+2;if(i=Ao(this,r,e,n,c,l,u,p,y,v),i)i.faceIndex=Math.floor(x/3),t.push(i)}}}}function Dg(e,t,n,i,s,r,a,o){let c;if(t.side===1)c=i.intersectTriangle(a,r,s,!0,o);else c=i.intersectTriangle(s,r,a,t.side===0,o);if(c===null)return null;To.copy(o),To.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(To);if(l<n.near||l>n.far)return null;return{distance:l,point:To.clone(),object:e}}function Ao(e,t,n,i,s,r,a,o,c,l){e.getVertexPosition(o,yo),e.getVertexPosition(c,Mo),e.getVertexPosition(l,So);let u=Dg(e,t,n,i,yo,Mo,So,cd);if(u){let d=new V;if(Ln.getBarycoord(cd,yo,Mo,So,d),s)u.uv=Ln.getInterpolatedAttribute(s,o,c,l,d,new Ee);if(r)u.uv1=Ln.getInterpolatedAttribute(r,o,c,l,d,new Ee);if(a){if(u.normal=Ln.getInterpolatedAttribute(a,o,c,l,d,new V),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let h={a:o,b:c,c:l,normal:new V,materialIndex:0};Ln.getNormal(yo,Mo,So,h.normal),u.face=h,u.barycoord=d}return u}var sa=new It,ld=new It,hd=new It,Fg=new It,ud=new rt,Eo=new V,hl=new _n,dd=new rt,ul=new wr;class Tr extends Ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new rt,this.bindMatrixInverse=new rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;if(this.boundingBox===null)this.boundingBox=new Gn;this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Eo),this.boundingBox.expandByPoint(Eo)}computeBoundingSphere(){let e=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new _n;this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Eo),this.boundingSphere.expandByPoint(Eo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;if(n===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(hl.copy(this.boundingSphere),hl.applyMatrix4(i),e.ray.intersectsSphere(hl)===!1)return;if(dd.copy(i).invert(),ul.copy(e.ray).applyMatrix4(dd),this.boundingBox!==null){if(ul.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(e,t,ul)}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){if(this.skeleton=e,t===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld;this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new It,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();if(s!==1/0)e.multiplyScalar(s);else e.set(1,0,0,0);t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else et("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;if(ld.fromBufferAttribute(i.attributes.skinIndex,e),hd.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4)sa.copy(t),t.set(0,0,0,0);else sa.set(t.x,t.y,t.z,1),t.set(0,0,0);sa.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let r=hd.getComponent(s);if(r!==0){let a=ld.getComponent(s);ud.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Fg.copy(sa).applyMatrix4(ud),r)}}if(t.isVector4)t.w=sa.w;return t.applyMatrix4(this.bindMatrixInverse)}}class Ra extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ca extends qt{constructor(e=null,t=1,n=1,i,s,r,a,o,c=1003,l=1003,u,d){super(null,r,a,o,c,l,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var fd=new rt,Ug=new rt;class Pa{constructor(e=[],t=[]){this.uuid=ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){et("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new rt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new rt;if(this.bones[e])n.copy(this.bones[e].matrixWorld).invert();this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];if(n)n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];if(n){if(n.parent&&n.parent.isBone)n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld);else n.matrix.copy(n.matrixWorld);n.matrix.decompose(n.position,n.quaternion,n.scale)}}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let a=e[s]?e[s].matrixWorld:Ug;fd.multiplyMatrices(a,t[s]),fd.toArray(n,s*16)}if(i!==null)i.needsUpdate=!0}clone(){return new Pa(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ca(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],r=t[s];if(r===void 0)et("Skeleton: No bone found with UUID:",s),r=new Ra;this.bones.push(r),this.boneInverses.push(new rt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let r=t[i];e.bones.push(r.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}}class Zn extends Yt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var rr=new rt,pd=new rt,Ro=[],md=new Gn,Og=new rt,ra=new Ct,aa=new _n;class fi extends Ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Og)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Gn;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),md.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(md)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new _n;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),aa.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(aa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(aa.copy(this.boundingSphere),aa.applyMatrix4(n),e.ray.intersectsSphere(aa)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,rr),pd.multiplyMatrices(n,rr),ra.matrixWorld=pd,ra.raycast(e,Ro);for(let r=0,a=Ro.length;r<a;r++){let o=Ro[r];o.instanceId=s,o.object=this,t.push(o)}Ro.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Ca(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var Ms=new _n,kg=new Ee(.5,.5),Co=new V;class Ni{constructor(e=new oi,t=new oi,n=new oi,i=new oi,s=new oi,r=new oi){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],u=s[5],d=s[6],h=s[7],m=s[8],g=s[9],x=s[10],f=s[11],p=s[12],y=s[13],v=s[14],_=s[15];if(i[0].setComponents(c-r,h-l,f-m,_-p).normalize(),i[1].setComponents(c+r,h+l,f+m,_+p).normalize(),i[2].setComponents(c+a,h+u,f+g,_+y).normalize(),i[3].setComponents(c-a,h-u,f-g,_-y).normalize(),n)i[4].setComponents(o,d,x,v).normalize(),i[5].setComponents(c-o,h-d,f-x,_-v).normalize();else if(i[4].setComponents(c-o,h-d,f-x,_-v).normalize(),t===2e3)i[5].setComponents(c+o,h+d,f+x,_+v).normalize();else if(t===2001)i[5].setComponents(o,d,x,v).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);let t=kg.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Co.x=i.normal.x>0?e.max.x:e.min.x,Co.y=i.normal.y>0?e.max.y:e.min.y,Co.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Co)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var gd=new rt;class sc{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(gd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Ni;n[i].setFromProjectionMatrix(gd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Ni;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new sc().copy(this)}}class Ia extends Tn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var ko=new V,Bo=new V,bd=new rt,oa=new wr,Po=new _n,dl=new V,xd=new V;class Ar extends Tt{constructor(e=new Rt,t=new Ia){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)ko.fromBufferAttribute(t,i-1),Bo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ko.distanceTo(Bo);e.setAttribute("lineDistance",new mt(n,1))}else et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Po.copy(n.boundingSphere),Po.applyMatrix4(i),Po.radius+=s,e.ray.intersectsSphere(Po)===!1)return;bd.copy(i).invert(),oa.copy(e.ray).applyMatrix4(bd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,c=this.isLineSegments?2:1,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,r.start),m=Math.min(l.count,r.start+r.count);for(let g=h,x=m-1;g<x;g+=c){let f=l.getX(g),p=l.getX(g+1),y=Io(this,e,oa,o,f,p,g);if(y)t.push(y)}if(this.isLineLoop){let g=l.getX(m-1),x=l.getX(h),f=Io(this,e,oa,o,g,x,m-1);if(f)t.push(f)}}else{let h=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let g=h,x=m-1;g<x;g+=c){let f=Io(this,e,oa,o,g,g+1,g);if(f)t.push(f)}if(this.isLineLoop){let g=Io(this,e,oa,o,m-1,h,m-1);if(g)t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Io(e,t,n,i,s,r,a){let o=e.geometry.attributes.position;if(ko.fromBufferAttribute(o,s),Bo.fromBufferAttribute(o,r),n.distanceSqToSegment(ko,Bo,dl,xd)>i)return;dl.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(dl);if(l<t.near||l>t.far)return;return{distance:l,point:xd.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var _d=new V,vd=new V;class rc extends Ar{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)_d.fromBufferAttribute(t,i),vd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+_d.distanceTo(vd);e.setAttribute("lineDistance",new mt(n,1))}else et("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ac extends Ar{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class La extends Tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var yd=new rt,xl=new wr,Lo=new _n,No=new V;class ts extends Tt{constructor(e=new Rt,t=new La){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Lo.copy(n.boundingSphere),Lo.applyMatrix4(i),Lo.radius+=s,e.ray.intersectsSphere(Lo)===!1)return;yd.copy(i).invert(),xl.copy(e.ray).applyMatrix4(yd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,r.start),h=Math.min(c.count,r.start+r.count);for(let m=d,g=h;m<g;m++){let x=c.getX(m);No.fromBufferAttribute(u,x),Md(No,x,o,i,e,t,this)}}else{let d=Math.max(0,r.start),h=Math.min(u.count,r.start+r.count);for(let m=d,g=h;m<g;m++)No.fromBufferAttribute(u,m),Md(No,m,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Md(e,t,n,i,s,r,a){let o=xl.distanceSqToPoint(e);if(o<n){let c=new V;xl.closestPointToPoint(e,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class oc extends qt{constructor(e=[],t=301,n,i,s,r,a,o,c,l){super(e,t,n,i,s,r,a,o,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cc extends qt{constructor(e,t,n,i,s,r,a,o,c){super(e,t,n,i,s,r,a,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ns extends qt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,c,l=1026,u=1){if(l!==1026&&l!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,s,r,a,o,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ta(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class lc extends ns{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,c=1026){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,i,s,r,a,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class hc extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class pi extends Rt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],c=[],l=[],u=[],d=0,h=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(u,2));function m(g,x,f,p,y,v,_,S,E,b,M){let P=v/E,O=_/b,D=v/2,k=_/2,F=S/2,A=E+1,I=b+1,R=0,C=0,Y=new V;for(let B=0;B<I;B++){let z=B*O-k;for(let Z=0;Z<A;Z++){let ce=Z*P-D;Y[g]=ce*p,Y[x]=z*y,Y[f]=F,c.push(Y.x,Y.y,Y.z),Y[g]=0,Y[x]=0,Y[f]=S>0?1:-1,l.push(Y.x,Y.y,Y.z),u.push(Z/E),u.push(1-B/b),R+=1}}for(let B=0;B<b;B++)for(let z=0;z<E;z++){let Z=d+z+A*B,ce=d+z+A*(B+1),K=d+(z+1)+A*(B+1),se=d+(z+1)+A*B;o.push(Z,ce,se),o.push(ce,K,se),C+=6}a.addGroup(h,C,M),h+=C,d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ls extends Rt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let c=this;i=Math.floor(i),s=Math.floor(s);let l=[],u=[],d=[],h=[],m=0,g=[],x=n/2,f=0;if(p(),r===!1){if(e>0)y(!0);if(t>0)y(!1)}this.setIndex(l),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(h,2));function p(){let v=new V,_=new V,S=0,E=(t-e)/n;for(let b=0;b<=s;b++){let M=[],P=b/s,O=P*(t-e)+e;for(let D=0;D<=i;D++){let k=D/i,F=k*o+a,A=Math.sin(F),I=Math.cos(F);_.x=O*A,_.y=-P*n+x,_.z=O*I,u.push(_.x,_.y,_.z),v.set(A,E,I).normalize(),d.push(v.x,v.y,v.z),h.push(k,1-P),M.push(m++)}g.push(M)}for(let b=0;b<i;b++)for(let M=0;M<s;M++){let P=g[M][b],O=g[M+1][b],D=g[M+1][b+1],k=g[M][b+1];if(e>0||M!==0)l.push(P,O,k),S+=3;if(t>0||M!==s-1)l.push(O,D,k),S+=3}c.addGroup(f,S,0),f+=S}function y(v){let _=m,S=new Ee,E=new V,b=0,M=v===!0?e:t,P=v===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,x*P,0),d.push(0,P,0),h.push(.5,.5),m++;let O=m;for(let D=0;D<=i;D++){let F=D/i*o+a,A=Math.cos(F),I=Math.sin(F);E.x=M*I,E.y=x*P,E.z=M*A,u.push(E.x,E.y,E.z),d.push(0,P,0),S.x=A*.5+.5,S.y=I*.5*P+.5,h.push(S.x,S.y),m++}for(let D=0;D<i;D++){let k=_+D,F=O+D;if(v===!0)l.push(F,F+1,k);else l.push(F+1,F,k);b+=3}c.addGroup(f,b,v===!0?1:2),f+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ls(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Hn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,c;while(a<=o)if(i=Math.floor(a+(o-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let l=n[i],d=n[i+1]-l,h=(r-l)/d;return(i+h)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new Ee:new V);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,i=[],s=[],r=[],a=new V,o=new rt;for(let h=0;h<=e;h++){let m=h/e;i[h]=this.getTangentAt(m,new V)}s[0]=new V,r[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);if(l<=c)c=l,n.set(1,0,0);if(u<=c)c=u,n.set(0,1,0);if(d<=c)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),r[h]=r[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(pt(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(o.makeRotationAxis(a,m))}r[h].crossVectors(i[h],s[h])}if(t===!0){let h=Math.acos(pt(s[0].dot(s[e]),-1,1));if(h/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)h=-h;for(let m=1;m<=e;m++)s[m].applyMatrix4(o.makeRotationAxis(i[m],h*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Na extends Hn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new Ee){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=o-this.aX,h=c-this.aY;o=d*l-h*u+this.aX,c=d*u+h*l+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ph extends Na{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Ih(){let e=0,t=0,n=0,i=0;function s(r,a,o,c){e=r,t=o,n=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,m=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,m*=u,s(a,o,h,m)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var Sd=new V,wd=new V,fl=new Ih,pl=new Ih,ml=new Ih;class Ns extends Hn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new V){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let c,l;if(this.closed||a>0)c=i[(a-1)%s];else wd.subVectors(i[0],i[1]).add(i[0]),c=wd;let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s)l=i[(a+2)%s];else Sd.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Sd;if(this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),h),g=Math.pow(u.distanceToSquared(d),h),x=Math.pow(d.distanceToSquared(l),h);if(g<1e-4)g=1;if(m<1e-4)m=g;if(x<1e-4)x=g;fl.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,m,g,x),pl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,m,g,x),ml.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,m,g,x)}else if(this.curveType==="catmullrom")fl.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),pl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ml.initCatmullRom(c.z,u.z,d.z,l.z,this.tension);return n.set(fl.calc(o),pl.calc(o),ml.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new V().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Td(e,t,n,i,s){let r=(i-t)*.5,a=(s-n)*.5,o=e*e,c=e*o;return(2*n-2*i+r+a)*c+(-3*n+3*i-2*r-a)*o+r*e+n}function Bg(e,t){let n=1-e;return n*n*t}function zg(e,t){return 2*(1-e)*e*t}function Gg(e,t){return e*e*t}function da(e,t,n,i){return Bg(e,t)+zg(e,n)+Gg(e,i)}function Hg(e,t){let n=1-e;return n*n*n*t}function Wg(e,t){let n=1-e;return 3*n*n*e*t}function Vg(e,t){return 3*(1-e)*e*e*t}function qg(e,t){return e*e*e*t}function fa(e,t,n,i,s){return Hg(e,t)+Wg(e,n)+Vg(e,i)+qg(e,s)}class uc extends Hn{constructor(e=new Ee,t=new Ee,n=new Ee,i=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ee){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(fa(e,i.x,s.x,r.x,a.x),fa(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Lh extends Hn{constructor(e=new V,t=new V,n=new V,i=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new V){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(fa(e,i.x,s.x,r.x,a.x),fa(e,i.y,s.y,r.y,a.y),fa(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class dc extends Hn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nh extends Hn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fc extends Hn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(da(e,i.x,s.x,r.x),da(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dh extends Hn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(da(e,i.x,s.x,r.x),da(e,i.y,s.y,r.y),da(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pc extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],c=i[r],l=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Td(a,o.x,c.x,l.x,u.x),Td(a,o.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ee().fromArray(i))}return this}}var _l=Object.freeze({__proto__:null,ArcCurve:Ph,CatmullRomCurve3:Ns,CubicBezierCurve:uc,CubicBezierCurve3:Lh,EllipseCurve:Na,LineCurve:dc,LineCurve3:Nh,QuadraticBezierCurve:fc,QuadraticBezierCurve3:Dh,SplineCurve:pc});class Fh extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _l[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),c=o===0?0:1-r/o;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let c=0;c<o.length;c++){let l=o[c];if(n&&n.equals(l))continue;t.push(l),n=l}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new _l[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class zo extends Fh{constructor(e){if(super(),this.type="Path",this.currentPoint=new Ee,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new dc(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new fc(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new uc(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i),new Ee(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new pc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let c=new Na(e,t,n,i,s,r,a,o);if(this.curves.length>0){let u=c.getPoint(0);if(!u.equals(this.currentPoint))this.lineTo(u.x,u.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Da extends zo{constructor(e){super(e),this.uuid=ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new zo().fromJSON(i))}return this}}function Xg(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=kf(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i)r=Zg(e,t,r,n);if(e.length>80*n){o=e[0],c=e[1];let u=o,d=c;for(let h=n;h<s;h+=n){let m=e[h],g=e[h+1];if(m<o)o=m;if(g<c)c=g;if(m>u)u=m;if(g>d)d=g}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return ma(r,a,n,o,c,l,0),a}function kf(e,t,n,i,s){let r;if(s===c0(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=Ad(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=Ad(a/i|0,e[a],e[a+1],r);if(r&&dr(r,r.next))ba(r),r=r.next;return r}function As(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(dr(n,n.next)||Vt(n.prev,n,n.next)===0)){if(ba(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function ma(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)n0(e,i,s,r);let o=e;while(e.prev!==e.next){let c=e.prev,l=e.next;if(r?Kg(e,i,s,r):jg(e)){t.push(c.i,e.i,l.i),ba(e),e=l.next,o=l.next;continue}if(e=l,e===o){if(!a)ma(As(e),t,n,i,s,r,1);else if(a===1)e=Yg(As(e),t),ma(e,t,n,i,s,r,2);else if(a===2)Jg(e,t,n,i,s,r);break}}}function jg(e){let t=e.prev,n=e,i=e.next;if(Vt(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,c=n.y,l=i.y,u=Math.min(s,r,a),d=Math.min(o,c,l),h=Math.max(s,r,a),m=Math.max(o,c,l),g=i.next;while(g!==t){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=m&&ca(s,o,r,c,a,l,g.x,g.y)&&Vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Kg(e,t,n,i){let s=e.prev,r=e,a=e.next;if(Vt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,h=a.y,m=Math.min(o,c,l),g=Math.min(u,d,h),x=Math.max(o,c,l),f=Math.max(u,d,h),p=vl(m,g,t,n,i),y=vl(x,f,t,n,i),{prevZ:v,nextZ:_}=e;while(v&&v.z>=p&&_&&_.z<=y){if(v.x>=m&&v.x<=x&&v.y>=g&&v.y<=f&&v!==s&&v!==a&&ca(o,u,c,d,l,h,v.x,v.y)&&Vt(v.prev,v,v.next)>=0)return!1;if(v=v.prevZ,_.x>=m&&_.x<=x&&_.y>=g&&_.y<=f&&_!==s&&_!==a&&ca(o,u,c,d,l,h,_.x,_.y)&&Vt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}while(v&&v.z>=p){if(v.x>=m&&v.x<=x&&v.y>=g&&v.y<=f&&v!==s&&v!==a&&ca(o,u,c,d,l,h,v.x,v.y)&&Vt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}while(_&&_.z<=y){if(_.x>=m&&_.x<=x&&_.y>=g&&_.y<=f&&_!==s&&_!==a&&ca(o,u,c,d,l,h,_.x,_.y)&&Vt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Yg(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!dr(i,s)&&zf(i,n,n.next,s)&&ga(i,s)&&ga(s,i))t.push(i.i,n.i,s.i),ba(n),ba(n.next),n=e=s;n=n.next}while(n!==e);return As(n)}function Jg(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&r0(a,o)){let c=Gf(a,o);a=As(a,a.next),c=As(c,c.next),ma(a,t,n,i,s,r,0),ma(c,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function Zg(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:e.length,l=kf(e,o,c,i,!1);if(l===l.next)l.steiner=!0;s.push(s0(l))}s.sort($g);for(let r=0;r<s.length;r++)n=Qg(s[r],n);return n}function $g(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function Qg(e,t){let n=e0(e,t);if(!n)return t;let i=Gf(n,e);return As(i,i.next),As(n,n.next)}function e0(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(dr(e,n))return n;do{if(dr(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r){if(r=d,a=n.x<n.next.x?n:n.next,d===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;n=a;do{if(i>=n.x&&n.x>=c&&i!==n.x&&Bf(s<l?i:r,s,c,l,s<l?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);if(ga(n,e)&&(d<u||d===u&&(n.x>a.x||n.x===a.x&&t0(a,n))))a=n,u=d}n=n.next}while(n!==o);return a}function t0(e,t){return Vt(e.prev,e,t.prev)<0&&Vt(t.next,e,e.next)<0}function n0(e,t,n,i){let s=e;do{if(s.z===0)s.z=vl(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,i0(s)}function i0(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let l=0;l<n;l++)if(o++,a=a.nextZ,!a)break;let c=n;while(o>0||c>0&&a){if(o!==0&&(c===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,c--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function vl(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function s0(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function Bf(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function ca(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&Bf(e,t,n,i,s,r,a,o)}function r0(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!a0(e,t)&&(ga(e,t)&&ga(t,e)&&o0(e,t)&&(Vt(e.prev,e,t.prev)||Vt(e,t.prev,t))||dr(e,t)&&Vt(e.prev,e,e.next)>0&&Vt(t.prev,t,t.next)>0)}function Vt(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function dr(e,t){return e.x===t.x&&e.y===t.y}function zf(e,t,n,i){let s=Fo(Vt(e,t,n)),r=Fo(Vt(e,t,i)),a=Fo(Vt(n,i,e)),o=Fo(Vt(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&Do(e,n,t))return!0;if(r===0&&Do(e,i,t))return!0;if(a===0&&Do(n,e,i))return!0;if(o===0&&Do(n,t,i))return!0;return!1}function Do(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Fo(e){return e>0?1:e<0?-1:0}function a0(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&zf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ga(e,t){return Vt(e.prev,e,e.next)<0?Vt(e,t,e.next)>=0&&Vt(e,e.prev,t)>=0:Vt(e,t,e.prev)<0||Vt(e,e.next,t)<0}function o0(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Gf(e,t){let n=yl(e.i,e.x,e.y),i=yl(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Ad(e,t,n,i){let s=yl(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function ba(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function yl(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function c0(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class Hf{static triangulate(e,t,n=2){return Xg(e,t,n)}}class Ss{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return Ss.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Ed(e),Rd(n,e);let r=e.length;t.forEach(Ed);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,Rd(n,t[o]);let a=Hf.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function Ed(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function Rd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class Fa extends Rt{constructor(e=new Da([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let c=e[a];r(c)}this.setAttribute("position",new mt(i,3)),this.setAttribute("uv",new mt(s,2)),this.computeVertexNormals();function r(a){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:h-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,p=t.UVGenerator!==void 0?t.UVGenerator:l0,y,v=!1,_,S,E,b;if(f){y=f.getSpacedPoints(l),v=!0,d=!1;let U=f.isCatmullRomCurve3?f.closed:!1;_=f.computeFrenetFrames(l,U),S=new V,E=new V,b=new V}if(!d)x=0,h=0,m=0,g=0;let M=a.extractPoints(c),{shape:P,holes:O}=M;if(!Ss.isClockWise(P)){P=P.reverse();for(let U=0,G=O.length;U<G;U++){let j=O[U];if(Ss.isClockWise(j))O[U]=j.reverse()}}function k(U){let ne=U[0];for(let le=1;le<=U.length;le++){let me=le%U.length,re=U[me],ye=re.x-ne.x,be=re.y-ne.y,Ue=ye*ye+be*be,L=Math.max(Math.abs(re.x),Math.abs(re.y),Math.abs(ne.x),Math.abs(ne.y)),Le=10000000000000001e-36*L*L;if(Ue<=Le){U.splice(me,1),le--;continue}ne=re}}k(P),O.forEach(k);let F=O.length,A=P;for(let U=0;U<F;U++){let G=O[U];P=P.concat(G)}function I(U,G,j){if(!G)lt("ExtrudeGeometry: vec does not exist");return U.clone().addScaledVector(G,j)}let R=P.length;function C(U,G,j){let ne,le,me,re=U.x-G.x,ye=U.y-G.y,be=j.x-U.x,Ue=j.y-U.y,L=re*re+ye*ye,Le=re*Ue-ye*be;if(Math.abs(Le)>Number.EPSILON){let we=Math.sqrt(L),at=Math.sqrt(be*be+Ue*Ue),Te=G.x-ye/we,ot=G.y+re/we,Xe=j.x-Ue/at,it=j.y+be/at,Ht=((Xe-Te)*Ue-(it-ot)*be)/(re*Ue-ye*be);ne=Te+re*Ht-U.x,le=ot+ye*Ht-U.y;let N=ne*ne+le*le;if(N<=2)return new Ee(ne,le);else me=Math.sqrt(N/2)}else{let we=!1;if(re>Number.EPSILON){if(be>Number.EPSILON)we=!0}else if(re<-Number.EPSILON){if(be<-Number.EPSILON)we=!0}else if(Math.sign(ye)===Math.sign(Ue))we=!0;if(we)ne=-ye,le=re,me=Math.sqrt(L);else ne=re,le=ye,me=Math.sqrt(L/2)}return new Ee(ne/me,le/me)}let Y=[];for(let U=0,G=A.length,j=G-1,ne=U+1;U<G;U++,j++,ne++){if(j===G)j=0;if(ne===G)ne=0;Y[U]=C(A[U],A[j],A[ne])}let B=[],z,Z=Y.concat();for(let U=0,G=F;U<G;U++){let j=O[U];z=[];for(let ne=0,le=j.length,me=le-1,re=ne+1;ne<le;ne++,me++,re++){if(me===le)me=0;if(re===le)re=0;z[ne]=C(j[ne],j[me],j[re])}B.push(z),Z=Z.concat(z)}let ce;if(x===0)ce=Ss.triangulateShape(A,O);else{let U=[],G=[];for(let j=0;j<x;j++){let ne=j/x,le=h*Math.cos(ne*Math.PI/2),me=m*Math.sin(ne*Math.PI/2)+g;for(let re=0,ye=A.length;re<ye;re++){let be=I(A[re],Y[re],me);if(_e(be.x,be.y,-le),ne===0)U.push(be)}for(let re=0,ye=F;re<ye;re++){let be=O[re];z=B[re];let Ue=[];for(let L=0,Le=be.length;L<Le;L++){let we=I(be[L],z[L],me);if(_e(we.x,we.y,-le),ne===0)Ue.push(we)}if(ne===0)G.push(Ue)}}ce=Ss.triangulateShape(U,G)}let K=ce.length,se=m+g;for(let U=0;U<R;U++){let G=d?I(P[U],Z[U],se):P[U];if(!v)_e(G.x,G.y,0);else E.copy(_.normals[0]).multiplyScalar(G.x),S.copy(_.binormals[0]).multiplyScalar(G.y),b.copy(y[0]).add(E).add(S),_e(b.x,b.y,b.z)}for(let U=1;U<=l;U++)for(let G=0;G<R;G++){let j=d?I(P[G],Z[G],se):P[G];if(!v)_e(j.x,j.y,u/l*U);else E.copy(_.normals[U]).multiplyScalar(j.x),S.copy(_.binormals[U]).multiplyScalar(j.y),b.copy(y[U]).add(E).add(S),_e(b.x,b.y,b.z)}for(let U=x-1;U>=0;U--){let G=U/x,j=h*Math.cos(G*Math.PI/2),ne=m*Math.sin(G*Math.PI/2)+g;for(let le=0,me=A.length;le<me;le++){let re=I(A[le],Y[le],ne);_e(re.x,re.y,u+j)}for(let le=0,me=O.length;le<me;le++){let re=O[le];z=B[le];for(let ye=0,be=re.length;ye<be;ye++){let Ue=I(re[ye],z[ye],ne);if(!v)_e(Ue.x,Ue.y,u+j);else _e(Ue.x,Ue.y+y[l-1].y,y[l-1].x+j)}}}ve(),Se();function ve(){let U=i.length/3;if(d){let G=0,j=R*G;for(let ne=0;ne<K;ne++){let le=ce[ne];$e(le[2]+j,le[1]+j,le[0]+j)}G=l+x*2,j=R*G;for(let ne=0;ne<K;ne++){let le=ce[ne];$e(le[0]+j,le[1]+j,le[2]+j)}}else{for(let G=0;G<K;G++){let j=ce[G];$e(j[2],j[1],j[0])}for(let G=0;G<K;G++){let j=ce[G];$e(j[0]+R*l,j[1]+R*l,j[2]+R*l)}}n.addGroup(U,i.length/3-U,0)}function Se(){let U=i.length/3,G=0;Ce(A,G),G+=A.length;for(let j=0,ne=O.length;j<ne;j++){let le=O[j];Ce(le,G),G+=le.length}n.addGroup(U,i.length/3-U,1)}function Ce(U,G){let j=U.length;while(--j>=0){let ne=j,le=j-1;if(le<0)le=U.length-1;for(let me=0,re=l+x*2;me<re;me++){let ye=R*me,be=R*(me+1),Ue=G+ne+ye,L=G+le+ye,Le=G+le+be,we=G+ne+be;Je(Ue,L,Le,we)}}}function _e(U,G,j){o.push(U),o.push(G),o.push(j)}function $e(U,G,j){W(U),W(G),W(j);let ne=i.length/3,le=p.generateTopUV(n,i,ne-3,ne-2,ne-1);X(le[0]),X(le[1]),X(le[2])}function Je(U,G,j,ne){W(U),W(G),W(ne),W(G),W(j),W(ne);let le=i.length/3,me=p.generateSideWallUV(n,i,le-6,le-3,le-2,le-1);X(me[0]),X(me[1]),X(me[3]),X(me[1]),X(me[2]),X(me[3])}function W(U){i.push(o[U*3+0]),i.push(o[U*3+1]),i.push(o[U*3+2])}function X(U){s.push(U.x),s.push(U.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return h0(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new _l[i.type]().fromJSON(i);return new Fa(n,e.options)}}var l0={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],u=t[s*3+1];return[new Ee(r,a),new Ee(o,c),new Ee(l,u)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],c=t[n*3+2],l=t[i*3],u=t[i*3+1],d=t[i*3+2],h=t[s*3],m=t[s*3+1],g=t[s*3+2],x=t[r*3],f=t[r*3+1],p=t[r*3+2];if(Math.abs(o-u)<Math.abs(a-l))return[new Ee(a,1-c),new Ee(l,1-d),new Ee(h,1-g),new Ee(x,1-p)];else return[new Ee(o,1-c),new Ee(u,1-d),new Ee(m,1-g),new Ee(f,1-p)]}};function h0(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Er extends Rt{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=pt(i,0,Math.PI*2);let s=[],r=[],a=[],o=[],c=[],l=1/t,u=new V,d=new Ee,h=new V,m=new V,g=new V,x=0,f=0;for(let p=0;p<=e.length-1;p++)switch(p){case 0:x=e[p+1].x-e[p].x,f=e[p+1].y-e[p].y,h.x=f*1,h.y=-x,h.z=f*0,g.copy(h),h.normalize(),o.push(h.x,h.y,h.z);break;case e.length-1:g.normalize(),o.push(g.x,g.y,g.z);break;default:x=e[p+1].x-e[p].x,f=e[p+1].y-e[p].y,h.x=f*1,h.y=-x,h.z=f*0,m.copy(h),h.x+=g.x,h.y+=g.y,h.z+=g.z,h.normalize(),o.push(h.x,h.y,h.z),g.copy(m)}for(let p=0;p<=t;p++){let y=n+p*l*i,v=Math.sin(y),_=Math.cos(y);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*v,u.y=e[S].y,u.z=e[S].x*_,r.push(u.x,u.y,u.z),d.x=p/t,d.y=S/(e.length-1),a.push(d.x,d.y);let E=o[3*S+0]*v,b=o[3*S+1],M=o[3*S+0]*_;c.push(E,b,M)}}for(let p=0;p<t;p++)for(let y=0;y<e.length-1;y++){let v=y+p*e.length,_=v,S=v+e.length,E=v+e.length+1,b=v+1;s.push(_,S,b),s.push(E,b,S)}this.setIndex(s),this.setAttribute("position",new mt(r,3)),this.setAttribute("uv",new mt(a,2)),this.setAttribute("normal",new mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Er(e.points,e.segments,e.phiStart,e.phiLength)}}class Ui extends Rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),c=a+1,l=o+1,u=e/a,d=t/o,h=[],m=[],g=[],x=[];for(let f=0;f<l;f++){let p=f*d-r;for(let y=0;y<c;y++){let v=y*u-s;m.push(v,-p,0),g.push(0,0,1),x.push(y/a),x.push(1-f/o)}}for(let f=0;f<o;f++)for(let p=0;p<a;p++){let y=p+c*f,v=p+c*(f+1),_=p+1+c*(f+1),S=p+1+c*f;h.push(y,v,S),h.push(v,_,S)}this.setIndex(h),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(g,3)),this.setAttribute("uv",new mt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ui(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ua extends Rt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),c=0,l=[],u=new V,d=new V,h=[],m=[],g=[],x=[];for(let f=0;f<=n;f++){let p=[],y=f/n,v=r+y*a,_=e*Math.cos(v),S=Math.sqrt(e*e-_*_),E=0;if(f===0&&r===0)E=.5/t;else if(f===n&&o===Math.PI)E=-.5/t;for(let b=0;b<=t;b++){let M=b/t,P=i+M*s;u.x=-S*Math.cos(P),u.y=_,u.z=S*Math.sin(P),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),x.push(M+E,1-y),p.push(c++)}l.push(p)}for(let f=0;f<n;f++)for(let p=0;p<t;p++){let y=l[f][p+1],v=l[f][p],_=l[f+1][p],S=l[f+1][p+1];if(f!==0||r>0)h.push(y,v,S);if(f!==n-1||o<Math.PI)h.push(v,_,S)}this.setIndex(h),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(g,3)),this.setAttribute("uv",new mt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ua(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Ds(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Cd(s))if(s.isRenderTargetTexture)et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Cd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function vn(e){let t={};for(let n=0;n<e.length;n++){let i=Ds(e[n]);for(let s in i)t[s]=i[s]}return t}function Cd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function u0(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Uh(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return bt.workingColorSpace}var Wf={clone:Ds,merge:vn},d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ut extends Tn{constructor(e){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=f0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=u0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(i.value);break;case"v3":this.uniforms[n].value=new V().fromArray(i.value);break;case"v4":this.uniforms[n].value=new It().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(i.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Oh extends Ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Rr extends Tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class An extends Rr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return ws('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ws('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class kh extends Tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bh extends Tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ji(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function la(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function p0(e){function t(s,r){return e[s]-e[r]}let n=e.length,i=Array(n);for(let s=0;s!==n;++s)i[s]=s;return i.sort(t),i}function Pd(e,t,n){let i=e.length,s=new e.constructor(i);for(let r=0,a=0;a!==i;++r){let o=n[r]*t;for(let c=0;c!==t;++c)s[a++]=e[o+c]}return s}function m0(e,t,n,i){let s=1,r=e[0];while(r!==void 0&&r[i]===void 0)r=e[s++];if(r===void 0)return;let a=r[i];if(a===void 0)return;if(Array.isArray(a))do{if(a=r[i],a!==void 0)t.push(r.time),n.push(...a);r=e[s++]}while(r!==void 0);else if(a.toArray!==void 0)do{if(a=r[i],a!==void 0)t.push(r.time),a.toArray(n,n.length);r=e[s++]}while(r!==void 0);else do{if(a=r[i],a!==void 0)t.push(r.time),n.push(a);r=e[s++]}while(r!==void 0)}class Oi{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let r;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}r=t.length;break n}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break t}r=n,n=0;break n}break e}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class zh extends Oi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(o-n),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,h=this._weightNext,m=(n-t)/(i-t),g=m*m,x=g*m,f=-d*x+2*d*g-d*m,p=(1+d)*x+(-1.5-2*d)*g+(-.5+d)*m+1,y=(-1-h)*x+(1.5+h)*g+.5*m,v=h*x-h*g;for(let _=0;_!==a;++_)s[_]=f*r[l+_]+p*r[c+_]+y*r[o+_]+v*r[u+_];return s}}class mc extends Oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=(n-t)/(i-t),u=1-l;for(let d=0;d!==a;++d)s[d]=r[c+d]*u+r[o+d]*l;return s}}class Gh extends Oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Hh extends Oi{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=this.inTangents,u=this.outTangents;if(!l||!u){let m=(n-t)/(i-t),g=1-m;for(let x=0;x!==a;++x)s[x]=r[c+x]*g+r[o+x]*m;return s}let d=a*2,h=e-1;for(let m=0;m!==a;++m){let g=r[c+m],x=r[o+m],f=h*d+m*2,p=u[f],y=u[f+1],v=e*d+m*2,_=l[v],S=l[v+1],E=b0(n,t,p,_,i);s[m]=Vf(E,g,y,S,x)}return s}}function Vf(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function g0(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function b0(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Vf(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let c=g0(r,t,n,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}class Dn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ji(t,this.TimeBufferType),this.values=Ji(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ji(e.times,Array),values:Ji(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(la(e.settings))n.settings={inTangents:Ji(e.settings.inTangents,Array),outTangents:Ji(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Hh(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(la(this.settings))Id(this.settings.inTangents,e),Id(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(la(this.settings))Ld(this.settings.inTangents,e),Ld(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)lt("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)lt("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){lt("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){lt("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(ng(i))for(let a=0,o=i.length;a!==o;++a){let c=i[a];if(isNaN(c)){lt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,c=e[a],l=e[a+1];if(c!==l&&(a!==1||c!==e[0]))if(!i){let u=a*n,d=u-n,h=u+n;for(let m=0;m!==n;++m){let g=t[u+m];if(g!==t[d+m]||g!==t[h+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let u=a*n,d=r*n;for(let h=0;h!==n;++h)t[d+h]=t[u+h]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,c=0;c!==n;++c)t[o+c]=t[a+c];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,la(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Id(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Ld(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=2301;class is extends Dn{constructor(e,t,n){super(e,t,n)}}is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=2300;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;class gc extends Dn{constructor(e,t,n,i){super(e,t,n,i)}}gc.prototype.ValueTypeName="color";class ss extends Dn{constructor(e,t,n,i){super(e,t,n,i)}}ss.prototype.ValueTypeName="number";class Wh extends Oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),c=e*a;for(let l=c+a;c!==l;c+=4)Nt.slerpFlat(s,0,r,c-a,r,c,o);return s}}class rs extends Dn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Wh(this.times,this.values,this.getValueSize(),e)}}rs.prototype.ValueTypeName="quaternion";rs.prototype.InterpolantFactoryMethodSmooth=void 0;class as extends Dn{constructor(e,t,n){super(e,t,n)}}as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=2300;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;class Fs extends Dn{constructor(e,t,n,i){super(e,t,n,i)}}Fs.prototype.ValueTypeName="vector";class fr{constructor(e="",t=-1,n=[],i=2500){if(this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ti(),this.userData={},this.duration<0)this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(_0(n[r]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=n.length;s!==r;++s)t.push(Dn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,r=[];for(let a=0;a<s;a++){let o=[],c=[];o.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let l=p0(o);if(o=Pd(o,1,l),c=Pd(c,1,l),!i&&o[0]===0)o.push(s),c.push(c[0]);r.push(new ss(".morphTargetInfluences["+t[a].name+"]",o,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,o=e.length;a<o;a++){let c=e[a],l=c.name.match(s);if(l&&l.length>1){let u=l[1],d=i[u];if(!d)i[u]=d=[];d.push(c)}}let r=[];for(let a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return r}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function x0(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ss;case"vector":case"vector2":case"vector3":case"vector4":return Fs;case"color":return gc;case"quaternion":return rs;case"bool":case"boolean":return is;case"string":return as}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function _0(e){if(e.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=x0(e.type);if(e.times===void 0){let i=[],s=[];m0(e.keys,i,s,"value"),e.times=i,e.values=s}let n;if(t.parse!==void 0)n=t.parse(e);else n=new t(e.name,e.times,e.values,e.interpolation);if(la(e.settings))n.settings={inTangents:Ji(e.settings.inTangents,Float32Array),outTangents:Ji(e.settings.outTangents,Float32Array)};return n}var ci={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;if(Nd(e))return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;if(Nd(e))return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Nd(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch(t){return!1}}class Vh{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(l){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(l,r,a)}s=!0},this.itemEnd=function(l){if(r++,i.onProgress!==void 0)i.onProgress(l,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(l){if(i.onError!==void 0)i.onError(l)},this.resolveURL=function(l){if(l=l.normalize("NFC"),o)return o(l);return l},this.setURLModifier=function(l){return o=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){let u=c.indexOf(l);if(u!==-1)c.splice(u,2);return this},this.getHandler=function(l){for(let u=0,d=c.length;u<d;u+=2){let h=c[u],m=c[u+1];if(h.global)h.lastIndex=0;if(h.test(l))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var qf=new Vh;class ki{constructor(e){if(this.manager=e!==void 0?e:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={};class Xf extends Error{constructor(e,t){super(e),this.response=t}}class Oa extends ki{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=ci.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{if(t)t(s);this.manager.itemEnd(e)},0);return}if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:n,onError:i});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:n,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,o=this.responseType;fetch(r).then((c)=>{if(c.status===200||c.status===0){if(c.status===0)et("FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let l=Ii[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),h=d?parseInt(d):0,m=h!==0,g=0,x=new ReadableStream({start(f){p();function p(){u.read().then(({done:y,value:v})=>{if(y)f.close();else{g+=v.byteLength;let _=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:h});for(let S=0,E=l.length;S<E;S++){let b=l[S];if(b.onProgress)b.onProgress(_)}f.enqueue(v),p()}},(y)=>{f.error(y)})}}});return new Response(x)}else throw new Xf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then((c)=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((l)=>new DOMParser().parseFromString(l,a));case"json":return c.json();default:if(a==="")return c.text();else{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,h=new TextDecoder(d);return c.arrayBuffer().then((m)=>h.decode(m))}}}).then((c)=>{ci.add(`file:${e}`,c);let l=Ii[e];delete Ii[e];for(let u=0,d=l.length;u<d;u++){let h=l[u];if(h.onLoad)h.onLoad(c)}}).catch((c)=>{let l=Ii[e];if(l===void 0)throw this.manager.itemError(e),c;delete Ii[e];for(let u=0,d=l.length;u<d;u++){let h=l[u];if(h.onError)h.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var ar=new WeakMap;class qh extends ki{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=ci.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let u=ar.get(r);if(u===void 0)u=[],ar.set(r,u);u.push({onLoad:t,onError:i})}return r}let a=hr("img");function o(){if(l(),t)t(this);let u=ar.get(this)||[];for(let d=0;d<u.length;d++){let h=u[d];if(h.onLoad)h.onLoad(this)}ar.delete(this),s.manager.itemEnd(e)}function c(u){if(l(),i)i(u);ci.remove(`image:${e}`);let d=ar.get(this)||[];for(let h=0;h<d.length;h++){let m=d[h];if(m.onError)m.onError(u)}ar.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function l(){a.removeEventListener("load",o,!1),a.removeEventListener("error",c,!1)}if(a.addEventListener("load",o,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)a.crossOrigin=this.crossOrigin}return ci.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class Cr extends ki{constructor(e){super(e)}load(e,t,n,i){let s=new qt,r=new qh(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){if(s.image=a,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class ka extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var gl=new rt,Dd=new V,Fd=new V;class Ba{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dd),Fd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){gl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gl,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,c=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1);else t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1);t.multiply(gl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Uo=new V,Oo=new Nt,ai=new V;class bc extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Uo,Oo,ai),ai.x===1&&ai.y===1&&ai.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Uo,Oo,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){if(super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Uo,Oo,ai),ai.x===1&&ai.y===1&&ai.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Uo,Oo,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var Yi=new V,Ud=new Ee,Od=new Ee;class ln extends bc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Ud,Od),t.subVectors(Od,Ud)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ha*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:c}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/c,i*=r.width/o,n*=r.height/c}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class jf extends Ba{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ts*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;if(n!==t.fov||i!==t.aspect||s!==t.far)t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix();super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class xc extends ka{constructor(e,t,n=0,i=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new jf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);if(t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture)t.object.map=this.map.toJSON(e).uuid;return t.object.shadow=this.shadow.toJSON(),t}}class Kf extends Ba{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}}class _c extends ka{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Kf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Pr extends bc{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=l*this.view.offsetY,o=a-l*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Yf extends Ba{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vc extends ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Yf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class os{static extractUrlBase(e){let t=e.lastIndexOf("/");if(t===-1)return"./";return e.slice(0,t+1)}static resolveURL(e,t){if(typeof e!=="string"||e==="")return"";if(/^https?:\/\//i.test(t)&&/^\//.test(e))t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(e))return e;if(/^data:.*,.*$/i.test(e))return e;if(/^blob:.*$/i.test(e))return e;return t+e}}class yc extends Rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}var bl=new WeakMap;class Mc extends ki{constructor(e){if(super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")et("ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")et("ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=ci.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then((c)=>{if(bl.has(r)===!0){if(i)i(bl.get(r));s.manager.itemError(e),s.manager.itemEnd(e)}else{if(t)t(c);s.manager.itemEnd(e)}});return}setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){if(ci.add(`image-bitmap:${e}`,c),t)t(c);return s.manager.itemEnd(e),c}).catch(function(c){if(i)i(c);bl.set(o,c),ci.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});ci.add(`image-bitmap:${e}`,o),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var or=-90,cr=1;class za extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ln(or,cr,e,t);i.layers=this.layers,this.add(i);let s=new ln(or,cr,e,t);s.layers=this.layers,this.add(s);let r=new ln(or,cr,e,t);r.layers=this.layers,this.add(r);let a=new ln(or,cr,e,t);a.layers=this.layers,this.add(a);let o=new ln(or,cr,e,t);o.layers=this.layers,this.add(o);let c=new ln(or,cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;if(e.isWebGLRenderer===!0)x=e.state.buffers.depth.getReversed();else x=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),x&&e.autoClear===!1)e.clearDepth();e.render(t,l),e.setRenderTarget(u,d,h),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Xh extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class jh{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,r;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,r=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,r=this.cumulativeWeight;if(r===0){for(let a=0;a!==i;++a)n[s+a]=n[a];r=t}else{r+=t;let a=t/r;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=r}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;if(this.cumulativeWeightAdditive===0)this._setIdentity();this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let o=t*this._origIndex;this._mixBufferRegion(n,i,o,1-s,t)}if(r>0)this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let o=t,c=t+t;o!==c;++o)if(n[o]!==n[o+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,r=i;s!==r;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let r=0;r!==s;++r)e[t+r]=e[n+r]}_slerp(e,t,n,i){Nt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let r=this._workIndex*s;Nt.multiplyQuaternionsFlat(e,r,e,t,e,n),Nt.slerpFlat(e,t,e,t,e,r,i)}_lerp(e,t,n,i,s){let r=1-i;for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]*r+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let r=0;r!==s;++r){let a=t+r;e[a]=e[a]+e[n+r]*i}}}var Kh="\\[\\]\\.:\\/",v0=new RegExp("["+Kh+"]","g"),Yh="[^"+Kh+"]",y0="[^"+Kh.replace("\\.","")+"]",M0=/((?:WC+[\/:])*)/.source.replace("WC",Yh),S0=/(WCOD+)?/.source.replace("WCOD",y0),w0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),T0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),A0=new RegExp("^"+M0+S0+w0+T0+"$"),E0=["material","materials","bones","map"];class Jf{constructor(e,t,n){let i=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class wt{constructor(e,t,n){this.path=t,this.parsedPath=n||wt.parseTrackName(t),this.node=wt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new wt(e,t,n);else return new wt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v0,"")}static parseTrackName(e){let t=A0.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(E0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=wt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}wt.Composite=Jf;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Jh{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,r=s.length,a=Array(r),o={endingStart:2400,endingEnd:2400};for(let c=0;c!==r;++c){let l=s[c].createInterpolant(null);a[c]=l,l.settings=o}this._interpolantSettings=o,this._interpolants=a,this._propertyBindings=Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,r=s/i,a=i/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,r,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;if(e!==null)this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e);return this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,r=this.timeScale,a=this._timeScaleInterpolant;if(a===null)a=i._lendControlInterpolant(),this._timeScaleInterpolant=a;let o=a.parameterPositions,c=a.sampleValues;return o[0]=s,o[1]=s+n,c[0]=e/r,c[1]=t/r,this}stopWarping(){let e=this._timeScaleInterpolant;if(e!==null)this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e);return this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let o=(e-s)*n;if(o<0||n===0)t=0;else this._startTime=null,t=n*o}t*=this._updateTimeScale(e);let r=this._updateTime(t),a=this._updateWeight(e);if(a>0){let o=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case 2501:for(let l=0,u=o.length;l!==u;++l)o[l].evaluate(r),c[l].accumulateAdditive(a);break;case 2500:default:for(let l=0,u=o.length;l!==u;++l)o[l].evaluate(r),c[l].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];if(t*=i,e>n.parameterPositions[1]){if(this.stopFading(),i===0)this.enabled=!1}}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];if(t*=i,e>n.parameterPositions[1]){if(t===0)this.paused=!0;else{if(this._restoreTimeScale!==null)t=this._restoreTimeScale;this.timeScale=t}this.stopWarping()}}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,r=n===2202;if(e===0){if(s===-1)return i;return r&&(s&1)===1?t-i:i}if(n===2200){if(s===-1)this._loopCount=0,this._setEndings(!0,!0,!1);e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1)if(e>=0)s=0,this._setEndings(!0,this.repetitions===0,r);else this._setEndings(this.repetitions===0,!0,r);if(i>=t||i<0){let a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);let o=this.repetitions-s;if(o<=0){if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1})}else{if(o===1){let c=e<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=s,this.time=i;if(r&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;if(n)i.endingStart=2401,i.endingEnd=2401;else{if(e)i.endingStart=this.zeroSlopeAtStart?2401:2400;else i.endingStart=2402;if(t)i.endingEnd=this.zeroSlopeAtEnd?2401:2400;else i.endingEnd=2402}}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,r=this._weightInterpolant;if(r===null)r=i._lendControlInterpolant(),this._weightInterpolant=r;let a=r.parameterPositions,o=r.sampleValues;return a[0]=s,o[0]=t,a[1]=s+e,o[1]=n,this}}var R0=new Float32Array(1);class Sc extends di{constructor(e){if(super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,{_propertyBindings:r,_interpolants:a}=e,o=n.uuid,c=this._bindingsByRootAndName,l=c[o];if(l===void 0)l={},c[o]=l;for(let u=0;u!==s;++u){let d=i[u],h=d.name,m=l[h];if(m!==void 0)++m.referenceCount,r[u]=m;else{if(m=r[u],m!==void 0){if(m._cacheIndex===null)++m.referenceCount,this._addInactiveBinding(m,o,h);continue}let g=t&&t._propertyBindings[u].binding.parsedPath;m=new jh(wt.create(n,h,g),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,o,h),r[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];if(s.useCount++===0)this._lendBinding(s),s.saveOriginalState()}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];if(--s.useCount===0)s.restoreOriginalState(),this._takeBackBinding(s)}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,r=s[t];if(r===void 0)r={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=r;else{let a=r.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),r.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,r=this._actionsByClip,a=r[s],o=a.knownActions,c=o[o.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,o[l]=c,o.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;if(delete u[d],o.length===0)delete r[s];this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];if(--s.referenceCount===0)this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,r=i[t];if(r===void 0)r={},i[t]=r;r[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,r=this._bindingsByRootAndName,a=r[i],o=t[t.length-1],c=e._cacheIndex;if(o._cacheIndex=c,t[c]=o,t.pop(),delete a[s],Object.keys(a).length===0)delete r[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];if(n===void 0)n=new mc(new Float32Array(2),new Float32Array(2),1,R0),n.__cacheIndex=t,e[t]=n;return n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,r=typeof e==="string"?fr.findByName(i,e):e,a=r!==null?r.uuid:e,o=this._actionsByClip[a],c=null;if(n===void 0)if(r!==null)n=r.blendMode;else n=2500;if(o!==void 0){let u=o.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;if(c=o.knownActions[0],r===null)r=c._clip}if(r===null)return null;let l=new Jh(this,r,t,n);return this._bindAction(l,c),this._addInactiveAction(l,a,s),l}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e==="string"?fr.findByName(n,e):e,r=s?s.uuid:e,a=this._actionsByClip[r];if(a!==void 0)return a.actionByRoot[i]||null;return null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),r=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,r);let a=this._bindings,o=this._nActiveBindings;for(let c=0;c!==o;++c)a[c].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let r=s.knownActions;for(let a=0,o=r.length;a!==o;++a){let c=r[a];this._deactivateAction(c);let l=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=l,t[l]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let r in n){let a=n[r].actionByRoot,o=a[t];if(o!==void 0)this._deactivateAction(o),this._removeInactiveAction(o)}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let r in s){let a=s[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);if(n!==null)this._deactivateAction(n),this._removeInactiveAction(n)}}class Zf{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function Zh(e,t,n,i){let s=C0(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function C0(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)et("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function _p(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function P0(e){let t=new WeakMap;function n(o,c){let{array:l,usage:u}=o,d=l.byteLength,h=e.createBuffer();e.bindBuffer(c,h),e.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=e.HALF_FLOAT;else if(l instanceof Uint16Array)if(o.isFloat16BufferAttribute)m=e.HALF_FLOAT;else m=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=e.SHORT;else if(l instanceof Uint32Array)m=e.UNSIGNED_INT;else if(l instanceof Int32Array)m=e.INT;else if(l instanceof Int8Array)m=e.BYTE;else if(l instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let{array:u,updateRanges:d}=c;if(e.bindBuffer(l,o),d.length===0)e.bufferSubData(l,0,u);else{d.sort((m,g)=>m.start-g.start);let h=0;for(let m=1;m<d.length;m++){let g=d[h],x=d[m];if(x.start<=g.start+g.count+1)g.count=Math.max(g.count,x.start+x.count-g.start);else++h,d[h]=x}d.length=h+1;for(let m=0,g=d.length;m<g;m++){let x=d[m];e.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let c=t.get(o);if(c)e.deleteBuffer(c.buffer),t.delete(o)}function a(o,c){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let u=t.get(o);if(!u||u.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,n(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var I0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L0=`#ifdef USE_ALPHAHASH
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
#endif`,N0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O0=`#ifdef USE_AOMAP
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
#endif`,k0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B0=`#ifdef USE_BATCHING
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
#endif`,z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V0=`#ifdef USE_IRIDESCENCE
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
#endif`,q0=`#ifdef USE_BUMPMAP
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,eb=`#define PI 3.141592653589793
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
} // validated`,tb=`vec3 transformedNormal = objectNormal;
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
#endif`,nb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ib=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ab="gl_FragColor = linearToOutputTexel( gl_FragColor );",ob=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cb=`#ifdef USE_ENVMAP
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
#endif`,lb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hb=`#ifdef USE_ENVMAP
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
#endif`,ub=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,db=`#ifdef USE_ENVMAP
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
#endif`,fb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bb=`#ifdef USE_GRADIENTMAP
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
}`,xb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_b=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mb=`#ifdef USE_ENVMAP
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
#endif`,Sb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ab=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eb=`PhysicalMaterial material;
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
#endif`,Rb=`uniform sampler2D dfgLUT;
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
}`,Cb=`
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
#endif`,Pb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ib=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Nb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Db=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ub=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ob=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zb=`#if defined( USE_POINTS_UV )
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
#endif`,Gb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vb=`#if defined( USE_MORPHCOLORS )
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
#endif`,qb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xb=`#ifdef USE_MORPHTARGETS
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
#endif`,jb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$b=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qb=`#ifdef USE_NORMALMAP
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
#endif`,ex=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ax=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ox=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mx=`float getShadowMask() {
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
}`,gx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wx=`#ifdef USE_TRANSMISSION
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
#endif`,Tx=`#ifdef USE_TRANSMISSION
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Cx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ix=`uniform sampler2D t2D;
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`uniform float backgroundBlurriness;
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ux=`#include <common>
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
}`,Ox=`#if DEPTH_PACKING == 3200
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
}`,kx=`#define DISTANCE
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
}`,Bx=`#define DISTANCE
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`uniform float scale;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Vx=`#include <common>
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
}`,qx=`uniform vec3 diffuse;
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
}`,Xx=`#define LAMBERT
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
}`,jx=`#define LAMBERT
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
}`,Kx=`#define MATCAP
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
}`,Yx=`#define MATCAP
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
}`,Jx=`#define NORMAL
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
}`,Zx=`#define NORMAL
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
}`,$x=`#define PHONG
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
}`,Qx=`#define PHONG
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
}`,e_=`#define STANDARD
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
}`,t_=`#define STANDARD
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
}`,n_=`#define TOON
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
}`,i_=`#define TOON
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
}`,s_=`uniform float size;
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
}`,r_=`uniform vec3 diffuse;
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
}`,a_=`#include <common>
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
}`,o_=`uniform vec3 color;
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
}`,c_=`uniform float rotation;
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
}`,l_=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:I0,alphahash_pars_fragment:L0,alphamap_fragment:N0,alphamap_pars_fragment:D0,alphatest_fragment:F0,alphatest_pars_fragment:U0,aomap_fragment:O0,aomap_pars_fragment:k0,batching_pars_vertex:B0,batching_vertex:z0,begin_vertex:G0,beginnormal_vertex:H0,bsdfs:W0,iridescence_fragment:V0,bumpmap_pars_fragment:q0,clipping_planes_fragment:X0,clipping_planes_pars_fragment:j0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:Y0,color_fragment:J0,color_pars_fragment:Z0,color_pars_vertex:$0,color_vertex:Q0,common:eb,defaultnormal_vertex:tb,displacementmap_pars_vertex:nb,displacementmap_vertex:ib,emissivemap_fragment:sb,emissivemap_pars_fragment:rb,colorspace_fragment:ab,colorspace_pars_fragment:ob,envmap_fragment:cb,envmap_common_pars_fragment:lb,envmap_pars_fragment:hb,envmap_pars_vertex:ub,envmap_physical_pars_fragment:Mb,envmap_vertex:db,fog_vertex:fb,fog_pars_vertex:pb,fog_fragment:mb,fog_pars_fragment:gb,gradientmap_pars_fragment:bb,lightmap_pars_fragment:xb,lights_lambert_fragment:_b,lights_lambert_pars_fragment:vb,lights_pars_begin:yb,lights_toon_fragment:Sb,lights_toon_pars_fragment:wb,lights_phong_fragment:Tb,lights_phong_pars_fragment:Ab,lights_physical_fragment:Eb,lights_physical_pars_fragment:Rb,lights_fragment_begin:Cb,lights_fragment_maps:Pb,lights_fragment_end:Ib,lightprobes_pars_fragment:Lb,logdepthbuf_fragment:Nb,logdepthbuf_pars_fragment:Db,logdepthbuf_pars_vertex:Fb,logdepthbuf_vertex:Ub,map_fragment:Ob,map_pars_fragment:kb,map_particle_fragment:Bb,map_particle_pars_fragment:zb,metalnessmap_fragment:Gb,metalnessmap_pars_fragment:Hb,morphinstance_vertex:Wb,morphcolor_vertex:Vb,morphnormal_vertex:qb,morphtarget_pars_vertex:Xb,morphtarget_vertex:jb,normal_fragment_begin:Kb,normal_fragment_maps:Yb,normal_pars_fragment:Jb,normal_pars_vertex:Zb,normal_vertex:$b,normalmap_pars_fragment:Qb,clearcoat_normal_fragment_begin:ex,clearcoat_normal_fragment_maps:tx,clearcoat_pars_fragment:nx,iridescence_pars_fragment:ix,opaque_fragment:sx,packing:rx,premultiplied_alpha_fragment:ax,project_vertex:ox,dithering_fragment:cx,dithering_pars_fragment:lx,roughnessmap_fragment:hx,roughnessmap_pars_fragment:ux,shadowmap_pars_fragment:dx,shadowmap_pars_vertex:fx,shadowmap_vertex:px,shadowmask_pars_fragment:mx,skinbase_vertex:gx,skinning_pars_vertex:bx,skinning_vertex:xx,skinnormal_vertex:_x,specularmap_fragment:vx,specularmap_pars_fragment:yx,tonemapping_fragment:Mx,tonemapping_pars_fragment:Sx,transmission_fragment:wx,transmission_pars_fragment:Tx,uv_pars_fragment:Ax,uv_pars_vertex:Ex,uv_vertex:Rx,worldpos_vertex:Cx,background_vert:Px,background_frag:Ix,backgroundCube_vert:Lx,backgroundCube_frag:Nx,cube_vert:Dx,cube_frag:Fx,depth_vert:Ux,depth_frag:Ox,distance_vert:kx,distance_frag:Bx,equirect_vert:zx,equirect_frag:Gx,linedashed_vert:Hx,linedashed_frag:Wx,meshbasic_vert:Vx,meshbasic_frag:qx,meshlambert_vert:Xx,meshlambert_frag:jx,meshmatcap_vert:Kx,meshmatcap_frag:Yx,meshnormal_vert:Jx,meshnormal_frag:Zx,meshphong_vert:$x,meshphong_frag:Qx,meshphysical_vert:e_,meshphysical_frag:t_,meshtoon_vert:n_,meshtoon_frag:i_,points_vert:s_,points_frag:r_,shadow_vert:a_,shadow_frag:o_,sprite_vert:c_,sprite_frag:l_},We={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},gi={basic:{uniforms:vn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:vn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:vn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:vn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:vn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new Ye(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:vn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:vn([We.points,We.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:vn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:vn([We.common,We.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:vn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:vn([We.sprite,We.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:vn([We.common,We.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:vn([We.lights,We.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};gi.physical={uniforms:vn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var wc={r:0,b:0,g:0},h_=new rt,vp=new ht;vp.set(-1,0,0,0,1,0,0,0,1);function u_(e,t,n,i,s,r){let a=new Ye(0),o=s===!0?0:1,c,l,u=null,d=0,h=null;function m(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let _=y.backgroundBlurriness>0;v=t.get(v,_)}return v}function g(y){let v=!1,_=m(y);if(_===null)f(a,o);else if(_&&_.isColor)f(_,1),v=!0;let S=e.xr.getEnvironmentBlendMode();if(S==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(S==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||v)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function x(y,v){let _=m(v);if(_&&_.isCubeTexture){if(l===void 0)l=new Ct(new pi(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:Ds(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l);if(l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(h_.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1)l.material.uniforms.backgroundRotation.value.premultiply(vp);if(l.material.toneMapped=bt.getTransfer(_.colorSpace)!==Dt,u!==_||d!==_.version||h!==e.toneMapping)l.material.needsUpdate=!0,u=_,d=_.version,h=e.toneMapping;l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)}else if(_&&_.isTexture){if(c===void 0)c=new Ct(new Ui(2,2),new Ut({name:"BackgroundMaterial",uniforms:Ds(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c);if(c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=bt.getTransfer(_.colorSpace)!==Dt,_.matrixAutoUpdate===!0)_.updateMatrix();if(c.material.uniforms.uvTransform.value.copy(_.matrix),u!==_||d!==_.version||h!==e.toneMapping)c.material.needsUpdate=!0,u=_,d=_.version,h=e.toneMapping;c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)}}function f(y,v){y.getRGB(wc,Uh(e)),n.buffers.color.setClear(wc.r,wc.g,wc.b,v,r)}function p(){if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),o=v,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,f(a,o)},render:g,addToRenderList:x,dispose:p}}function d_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(D,k,F,A,I){let R=!1,C=d(D,A,F,k);if(r!==C)r=C,l(r.object);if(R=m(D,A,F,I),R)g(D,A,F,I);if(I!==null)t.update(I,e.ELEMENT_ARRAY_BUFFER);if(R||a){if(a=!1,_(D,k,F,A),I!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(I).buffer)}}function c(){return e.createVertexArray()}function l(D){return e.bindVertexArray(D)}function u(D){return e.deleteVertexArray(D)}function d(D,k,F,A){let I=A.wireframe===!0,R=i[k.id];if(R===void 0)R={},i[k.id]=R;let C=D.isInstancedMesh===!0?D.id:0,Y=R[C];if(Y===void 0)Y={},R[C]=Y;let B=Y[F.id];if(B===void 0)B={},Y[F.id]=B;let z=B[I];if(z===void 0)z=h(c()),B[I]=z;return z}function h(D){let k=[],F=[],A=[];for(let I=0;I<n;I++)k[I]=0,F[I]=0,A[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:A,object:D,attributes:{},index:null}}function m(D,k,F,A){let I=r.attributes,R=k.attributes,C=0,Y=F.getAttributes();for(let B in Y)if(Y[B].location>=0){let Z=I[B],ce=R[B];if(ce===void 0){if(B==="instanceMatrix"&&D.instanceMatrix)ce=D.instanceMatrix;if(B==="instanceColor"&&D.instanceColor)ce=D.instanceColor}if(Z===void 0)return!0;if(Z.attribute!==ce)return!0;if(ce&&Z.data!==ce.data)return!0;C++}if(r.attributesNum!==C)return!0;if(r.index!==A)return!0;return!1}function g(D,k,F,A){let I={},R=k.attributes,C=0,Y=F.getAttributes();for(let B in Y)if(Y[B].location>=0){let Z=R[B];if(Z===void 0){if(B==="instanceMatrix"&&D.instanceMatrix)Z=D.instanceMatrix;if(B==="instanceColor"&&D.instanceColor)Z=D.instanceColor}let ce={};if(ce.attribute=Z,Z&&Z.data)ce.data=Z.data;I[B]=ce,C++}r.attributes=I,r.attributesNum=C,r.index=A}function x(){let D=r.newAttributes;for(let k=0,F=D.length;k<F;k++)D[k]=0}function f(D){p(D,0)}function p(D,k){let F=r.newAttributes,A=r.enabledAttributes,I=r.attributeDivisors;if(F[D]=1,A[D]===0)e.enableVertexAttribArray(D),A[D]=1;if(I[D]!==k)e.vertexAttribDivisor(D,k),I[D]=k}function y(){let D=r.newAttributes,k=r.enabledAttributes;for(let F=0,A=k.length;F<A;F++)if(k[F]!==D[F])e.disableVertexAttribArray(F),k[F]=0}function v(D,k,F,A,I,R,C){if(C===!0)e.vertexAttribIPointer(D,k,F,I,R);else e.vertexAttribPointer(D,k,F,A,I,R)}function _(D,k,F,A){x();let I=A.attributes,R=F.getAttributes(),C=k.defaultAttributeValues;for(let Y in R){let B=R[Y];if(B.location>=0){let z=I[Y];if(z===void 0){if(Y==="instanceMatrix"&&D.instanceMatrix)z=D.instanceMatrix;if(Y==="instanceColor"&&D.instanceColor)z=D.instanceColor}if(z!==void 0){let Z=z.normalized,ce=z.itemSize,K=t.get(z);if(K===void 0)continue;let{buffer:se,type:ve,bytesPerElement:Se}=K,Ce=ve===e.INT||ve===e.UNSIGNED_INT||z.gpuType===Ll;if(z.isInterleavedBufferAttribute){let _e=z.data,$e=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Je=z.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let W=0;W<B.locationSize;W++)p(B.location+W,_e.meshPerAttribute);if(D.isInstancedMesh!==!0&&A._maxInstanceCount===void 0)A._maxInstanceCount=_e.meshPerAttribute*_e.count}else for(let W=0;W<B.locationSize;W++)f(B.location+W);e.bindBuffer(e.ARRAY_BUFFER,se);for(let W=0;W<B.locationSize;W++)v(B.location+W,ce/B.locationSize,ve,Z,$e*Se,(Je+ce/B.locationSize*W)*Se,Ce)}else{if(z.isInstancedBufferAttribute){for(let _e=0;_e<B.locationSize;_e++)p(B.location+_e,z.meshPerAttribute);if(D.isInstancedMesh!==!0&&A._maxInstanceCount===void 0)A._maxInstanceCount=z.meshPerAttribute*z.count}else for(let _e=0;_e<B.locationSize;_e++)f(B.location+_e);e.bindBuffer(e.ARRAY_BUFFER,se);for(let _e=0;_e<B.locationSize;_e++)v(B.location+_e,ce/B.locationSize,ve,Z,ce*Se,ce/B.locationSize*_e*Se,Ce)}}else if(C!==void 0){let Z=C[Y];if(Z!==void 0)switch(Z.length){case 2:e.vertexAttrib2fv(B.location,Z);break;case 3:e.vertexAttrib3fv(B.location,Z);break;case 4:e.vertexAttrib4fv(B.location,Z);break;default:e.vertexAttrib1fv(B.location,Z)}}}}y()}function S(){P();for(let D in i){let k=i[D];for(let F in k){let A=k[F];for(let I in A){let R=A[I];for(let C in R)u(R[C].object),delete R[C];delete A[I]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;let k=i[D.id];for(let F in k){let A=k[F];for(let I in A){let R=A[I];for(let C in R)u(R[C].object),delete R[C];delete A[I]}}delete i[D.id]}function b(D){for(let k in i){let F=i[k];for(let A in F){let I=F[A];if(I[D.id]===void 0)continue;let R=I[D.id];for(let C in R)u(R[C].object),delete R[C];delete I[D.id]}}}function M(D){for(let k in i){let F=i[k],A=D.isInstancedMesh===!0?D.id:0,I=F[A];if(I===void 0)continue;for(let R in I){let C=I[R];for(let Y in C)u(C[Y].object),delete C[Y];delete I[R]}if(delete F[A],Object.keys(F).length===0)delete i[k]}}function P(){if(O(),a=!0,r===s)return;r=s,l(r.object)}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:O,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:f,disableUnusedAttributes:y}}function f_(e,t,n){let i;function s(c){i=c}function r(c,l){e.drawArrays(i,c,l),n.update(l,i,1)}function a(c,l,u){if(u===0)return;e.drawArraysInstanced(i,c,l,u),n.update(l,i,u)}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let m=0;m<u;m++)h+=l[m];n.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function p_(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){if(b!==Fi&&i.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(b){let M=b===hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(b!==ei&&b!==Di&&!M&&i.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function c(b){if(b==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";b="mediump"}if(b==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let l=n.precision!==void 0?n.precision:"highp",u=c(l);if(u!==l)et("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u;let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,maxSamples:S,samples:E}}function m_(e){let t=this,n=null,i=0,s=!1,r=!1,a=new oi,o=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||i!==0||s;return s=h,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){n=u(d,h,0)},this.setState=function(d,h,m){let{clippingPlanes:g,clipIntersection:x,clipShadows:f}=d,p=e.get(d);if(!s||g===null||g.length===0||r&&!f)if(r)u(null);else l();else{let y=r?0:i,v=y*4,_=p.clippingState||null;c.value=_,_=u(g,h,v,m);for(let S=0;S!==v;++S)_[S]=n[S];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){if(c.value!==n)c.value=n,c.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function u(d,h,m,g){let x=d!==null?d.length:0,f=null;if(x!==0){if(f=c.value,g!==!0||f===null){let p=m+x*4,y=h.matrixWorldInverse;if(o.getNormalMatrix(y),f===null||f.length<p)f=new Float32Array(p);for(let v=0,_=m;v!==x;++v,_+=4)a.copy(d[v]).applyMatrix4(y,o),a.normal.toArray(f,_),f[_+3]=a.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}class Ec extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new oc(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new pi(5,5,5),s=new Ut({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Es});s.uniforms.tEquirect.value=t;let r=new Ct(i,s),a=t.minFilter;if(t.minFilter===Qn)t.minFilter=xn;return new za(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}var $f=256,g_=3,b_=20,yp=256,Mp=16,x_=3,__=new V,v_=new Ye;class Ac{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new za(1,10,null),this._boxMesh=new Ct(new pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:r=256,position:a=__}=s,o=this._renderer;this._setSize(r);let c=this._allocateTarget(),l=this._getSourceTarget(!0);if(t>0)l.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:d,autoClearDepth:h,autoClearStencil:m}=o,g=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,g===null)e.background=o.getClearColor(v_);let x=new za(n,i,l);if(x.position.copy(a),x.update(o,e),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=h,o.autoClearStencil=m,e.background=g,t>0)l.texture.mipmapsAutoUpdate=!0,this._blur(c,t);return this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=tp(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=ep(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($f,wh(e))}_fromTexture(e,t){if(e.mapping===Ma||e.mapping===gr)this._setSize(e.image.length===0?$f:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Qf(e,!1,!1),n=Math.log2(e)-g_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Qf(t,!0,e)}return this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;if(e.mapping===Ma||e.mapping===gr){if(this._cubemapMaterial===null)this._cubemapMaterial=tp();t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=ep();t=this._equirectMaterial}t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=y_(),this._integrationMaterial=M_();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Mp);for(let r=0;r<=n;r++){let a=Ac.lodToRoughness(r,n);if(r>n-x_)s.roughness.value=a,this._renderCube(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+.5*Math.log2(6/(yp*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=o,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=S_();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}}function Qf(e,t,n){return new Ec(e,{minFilter:Qn,generateMipmaps:t,type:hi,colorSpace:Nn,depthBuffer:n})}function Va(e,t,n){return new Ut({name:e,uniforms:t,vertexShader:gt.cube_vert,fragmentShader:n,side:bn,blending:Es,depthTest:!1,depthWrite:!1})}function y_(){return Va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yp}u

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
	`)}function M_(){return Va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mp}},`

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
	`)}function S_(){return Va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b_}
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
	`)}function ep(){return Va("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tp(){return Va("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function w_(e){let t=new WeakMap,n=new WeakMap,i=null;function s(h,m=!1){if(h===null||h===void 0)return null;if(m)return a(h);return r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===Go||m===Ho)if(t.has(h)){let g=t.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new Ec(g.height);return x.fromEquirectangularTexture(e,h),t.set(h,x),h.addEventListener("dispose",l),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,g=m===Go||m===Ho,x=m===Ma||m===gr;if(g||x){let f=n.get(h),p=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p){if(i===null)i=new Ac(e);return f=g?i.fromEquirectangular(h,f):i.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,n.set(h,f),f.texture}else if(f!==void 0)return f.texture;else{let y=h.image;if(g&&y&&y.height>0||x&&y&&c(y)){if(i===null)i=new Ac(e);return f=g?i.fromEquirectangular(h):i.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,n.set(h,f),h.addEventListener("dispose",u),f.texture}else return null}}}return h}function o(h,m){if(m===Go)h.mapping=Ma;else if(m===Ho)h.mapping=gr;return h}function c(h){let m=0,g=6;for(let x=0;x<g;x++)if(h[x]!==void 0)m++;return m===g}function l(h){let m=h.target;m.removeEventListener("dispose",l);let g=t.get(m);if(g!==void 0)t.delete(m),g.dispose()}function u(h){let m=h.target;m.removeEventListener("dispose",u);let g=n.get(m);if(g!==void 0)n.delete(m),g.dispose()}function d(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function T_(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)ws("WebGLRenderer: "+i+" extension not supported.");return s}}}function A_(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((g)=>delete s[g]);function o(g){c(g.target)}function c(g){if(g.index!==null)t.remove(g.index);for(let f in g.attributes)t.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);if(x)t.remove(x),r.delete(g);if(i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0)delete g._maxInstanceCount;n.memory.geometries--}function l(g,x){if(s[x.id]!==void 0)return x;return x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++,x}function u(g){let x=g.attributes;for(let f in x)t.update(x[f],e.ARRAY_BUFFER)}function d(g){let x=g.index,f=g.attributes.position,p=0;if(f===void 0)return;let y=x!==null?x.array.length:f.array.length/3-1,_=new(f.count>=65535?nc:tc)(Math.ceil(y/3)*6,1),S=_.array;if(x!==null){let b=x.array;p=x.version;for(let M=0,P=0;M<y;M+=3){let O=b[M+0],D=b[M+1],k=b[M+2];S[P++]=O,S[P++]=D,S[P++]=D,S[P++]=k,S[P++]=k,S[P++]=O}}else{p=f.version;for(let b=0,M=0;b<y;b+=3){let P=b+0,O=b+1,D=b+2;S[M++]=P,S[M++]=O,S[M++]=O,S[M++]=D,S[M++]=D,S[M++]=P}}_.version=p;let E=r.get(g);if(E)t.remove(E);r.set(g,_)}function h(g){let x=r.get(g);if(x){let f=g.index;if(f!==null){if(x.version<f.version)d(g)}}else d(g);return r.get(g)}function m(){for(let g in s){let x=s[g].deref();if(x!==void 0)c(x)}}return{get:l,update:u,getWireframeAttribute:h,dispose:m}}function E_(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){e.drawElements(i,h,r,d*a),n.update(h,i,1)}function l(d,h,m){if(m===0)return;e.drawElementsInstanced(i,h,r,d*a,m),n.update(h,i,m)}function u(d,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,m);let x=0;for(let f=0;f<m;f++)x+=h[f];n.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function R_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function C_(e,t,n){let i=new WeakMap,s=new It;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let P=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",P)};if(h!==void 0)h.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;if(m===!0)v=1;if(g===!0)v=2;if(x===!0)v=3;let _=o.attributes.position.count*v,S=1;if(_>t.maxTextureSize)S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize;let E=new Float32Array(_*S*4*d),b=new Qo(E,_,S,d);b.type=Di,b.needsUpdate=!0;let M=v*4;for(let O=0;O<d;O++){let D=f[O],k=p[O],F=y[O],A=_*S*4*O;for(let I=0;I<D.count;I++){let R=I*M;if(m===!0)s.fromBufferAttribute(D,I),E[A+R+0]=s.x,E[A+R+1]=s.y,E[A+R+2]=s.z,E[A+R+3]=0;if(g===!0)s.fromBufferAttribute(k,I),E[A+R+4]=s.x,E[A+R+5]=s.y,E[A+R+6]=s.z,E[A+R+7]=0;if(x===!0)s.fromBufferAttribute(F,I),E[A+R+8]=s.x,E[A+R+9]=s.y,E[A+R+10]=s.z,E[A+R+11]=F.itemSize===4?s.w:1}}h={count:d,texture:b,size:new Ee(_,S)},i.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(e,"morphTargetBaseInfluence",g),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),c.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:r}}function P_(e,t,n,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,h=t.get(l,d);if(r.get(h)!==u)t.update(h),r.set(h,u);if(l.isInstancedMesh){if(l.hasEventListener("dispose",c)===!1)l.addEventListener("dispose",c);if(r.get(l)!==u){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);r.set(l,u)}}if(l.isSkinnedMesh){let m=l.skeleton;if(r.get(m)!==u)m.update(),r.set(m,u)}return h}function o(){r=new WeakMap}function c(l){let u=l.target;if(u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:a,dispose:o}}var I_={[Al]:"LINEAR_TONE_MAPPING",[El]:"REINHARD_TONE_MAPPING",[Rl]:"CINEON_TONE_MAPPING",[Cl]:"ACES_FILMIC_TONE_MAPPING",[Il]:"AGX_TONE_MAPPING",[ya]:"NEUTRAL_TONE_MAPPING",[Pl]:"CUSTOM_TONE_MAPPING"};function L_(e,t,n,i,s,r){let a=new zn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Rt;u.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new mt([0,2,0,0,2,0],2));let d=new Oh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ct(u,d),m=new Pr(-1,1,1,-1,0,1),g=null,x=null,f=!1,p,y=null,v=[],_=!1;this.setSize=function(S,E){if(a.setSize(S,E),o!==null)o.setSize(S,E);if(c!==null)c.setSize(S,E);for(let b=0;b<v.length;b++){let M=v[b];if(M.setSize)M.setSize(S,E)}},this.setEffects=function(S){v=S,_=v.length>0&&v[0].isRenderPass===!0;let{width:E,height:b}=a;if(v.length>0&&o===null)o=new zn(E,b,{type:hi,depthBuffer:!1,stencilBuffer:!1}),c=new zn(E,b,{type:hi,depthBuffer:!1,stencilBuffer:!1});let M=s===!0&&v.some((P)=>P.needsDepthTexture===!0);if(M!==(a.depthTexture!==null)){if(M===!0&&l===null){if(l=new ns(E,b),r===!0)l.format=es,l.type=Cs}a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M}for(let P=0;P<v.length;P++){let O=v[P];if(O.setSize)O.setSize(E,b);if(M&&O.needsDepthTexture===!0&&O.setDepthTexture)O.setDepthTexture(l)}},this.begin=function(S,E){if(f)return!1;if(S.toneMapping===li&&v.length===0)return!1;if(y=E,E!==null){let{width:b,height:M}=E;if(a.width!==b||a.height!==M)this.setSize(b,M)}if(_===!1)S.setRenderTarget(a);return p=S.toneMapping,S.toneMapping=li,!0},this.hasRenderPass=function(){return _},this.end=function(S,E){S.toneMapping=p,f=!0;let b=a,M=o;for(let P=0;P<v.length;P++){let O=v[P];if(O.enabled===!1)continue;if(O.render(S,M,b,E),O.needsSwap!==!1)b=M,M=M===o?c:o}if(g!==S.outputColorSpace||x!==S.toneMapping){if(g=S.outputColorSpace,x=S.toneMapping,d.defines={},bt.getTransfer(g)===Dt)d.defines.SRGB_TRANSFER="";let P=I_[x];if(P)d.defines[P]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,S.setRenderTarget(y),S.render(h,m),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(c!==null)c.dispose();u.dispose(),d.dispose()}}var Sp=new qt,wp=new ns(1,1),Tp=new lc(1),Ap=new Qo,Ep=new Ch,Rp=new oc,np=[],ip=[],sp=new Float32Array(16),rp=new Float32Array(9),ap=new Float32Array(4);function Ir(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=np[s];if(r===void 0)r=new Float32Array(s),np[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function sn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function rn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Rc(e,t){let n=ip[t];if(n===void 0)n=new Int32Array(t),ip[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function N_(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function D_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(sn(n,t))return;e.uniform2fv(this.addr,t),rn(n,t)}}function F_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(sn(n,t))return;e.uniform3fv(this.addr,t),rn(n,t)}}function U_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(sn(n,t))return;e.uniform4fv(this.addr,t),rn(n,t)}}function O_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(sn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),rn(n,t)}else{if(sn(n,i))return;ap.set(i),e.uniformMatrix2fv(this.addr,!1,ap),rn(n,i)}}function k_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(sn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),rn(n,t)}else{if(sn(n,i))return;rp.set(i),e.uniformMatrix3fv(this.addr,!1,rp),rn(n,i)}}function B_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(sn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),rn(n,t)}else{if(sn(n,i))return;sp.set(i),e.uniformMatrix4fv(this.addr,!1,sp),rn(n,i)}}function z_(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function G_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(sn(n,t))return;e.uniform2iv(this.addr,t),rn(n,t)}}function H_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(sn(n,t))return;e.uniform3iv(this.addr,t),rn(n,t)}}function W_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(sn(n,t))return;e.uniform4iv(this.addr,t),rn(n,t)}}function V_(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function q_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(sn(n,t))return;e.uniform2uiv(this.addr,t),rn(n,t)}}function X_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(sn(n,t))return;e.uniform3uiv(this.addr,t),rn(n,t)}}function j_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(sn(n,t))return;e.uniform4uiv(this.addr,t),rn(n,t)}}function Cc(e){if(e.version===0)e.compareFunction=vh,e.needsUpdate=!0;return e}function K_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Cc(wp);else r=Sp;n.setTexture2D(t||r,s)}function Y_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Ep,s)}function J_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Cc(Tp);else r=Rp;n.setTextureCube(t||r,s)}function Z_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Ap,s)}function $_(e){switch(e){case 5126:return N_;case 35664:return D_;case 35665:return F_;case 35666:return U_;case 35674:return O_;case 35675:return k_;case 35676:return B_;case 5124:case 35670:return z_;case 35667:case 35671:return G_;case 35668:case 35672:return H_;case 35669:case 35673:return W_;case 5125:return V_;case 36294:return q_;case 36295:return X_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return K_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return J_;case 36289:case 36303:case 36311:case 36292:return Z_}}function Q_(e,t){e.uniform1fv(this.addr,t)}function ev(e,t){let n=Ir(t,this.size,2);e.uniform2fv(this.addr,n)}function tv(e,t){let n=Ir(t,this.size,3);e.uniform3fv(this.addr,n)}function nv(e,t){let n=Ir(t,this.size,4);e.uniform4fv(this.addr,n)}function iv(e,t){let n=Ir(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function sv(e,t){let n=Ir(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function rv(e,t){let n=Ir(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function av(e,t){e.uniform1iv(this.addr,t)}function ov(e,t){e.uniform2iv(this.addr,t)}function cv(e,t){e.uniform3iv(this.addr,t)}function lv(e,t){e.uniform4iv(this.addr,t)}function hv(e,t){e.uniform1uiv(this.addr,t)}function uv(e,t){e.uniform2uiv(this.addr,t)}function dv(e,t){e.uniform3uiv(this.addr,t)}function fv(e,t){e.uniform4uiv(this.addr,t)}function pv(e,t,n){let i=this.cache,s=t.length,r=Rc(n,s);if(!sn(i,r))e.uniform1iv(this.addr,r),rn(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=Cc(wp);else a=Sp;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function mv(e,t,n){let i=this.cache,s=t.length,r=Rc(n,s);if(!sn(i,r))e.uniform1iv(this.addr,r),rn(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Ep,r[a])}function gv(e,t,n){let i=this.cache,s=t.length,r=Rc(n,s);if(!sn(i,r))e.uniform1iv(this.addr,r),rn(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=Cc(Tp);else a=Rp;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function bv(e,t,n){let i=this.cache,s=t.length,r=Rc(n,s);if(!sn(i,r))e.uniform1iv(this.addr,r),rn(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Ap,r[a])}function xv(e){switch(e){case 5126:return Q_;case 35664:return ev;case 35665:return tv;case 35666:return nv;case 35674:return iv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return av;case 35667:case 35671:return ov;case 35668:case 35672:return cv;case 35669:case 35673:return lv;case 5125:return hv;case 36294:return uv;case 36295:return dv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return bv}}class Cp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$_(t.type)}}class Pp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xv(t.type)}}class Ip{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var $h=/(\w+)(\])?(\[|\.)?/g;function op(e,t){e.seq.push(t),e.map[t.id]=t}function _v(e,t,n){let i=e.name,s=i.length;$h.lastIndex=0;while(!0){let r=$h.exec(i),a=$h.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c)o=o|0;if(l===void 0||l==="["&&a+2===s){op(n,l===void 0?new Cp(o,e,t):new Pp(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new Ip(o),op(n,d);n=d}}}class Wa{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);_v(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function cp(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var vv=37297,yv=0;function Mv(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var lp=new ht;function Sv(e){bt._getMatrix(lp,bt.workingColorSpace,e);let t=`mat3( ${lp.elements.map((n)=>n.toFixed(4))} )`;switch(bt.getTransfer(e)){case bh:return[t,"LinearTransferOETF"];case Dt:return[t,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function hp(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Mv(e.getShaderSource(t),o)}else return r}function wv(e,t){let n=Sv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tv={[Al]:"Linear",[El]:"Reinhard",[Rl]:"Cineon",[Cl]:"ACESFilmic",[Il]:"AgX",[ya]:"Neutral",[Pl]:"Custom"};function Av(e,t){let n=Tv[t];if(n===void 0)return et("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Tc=new V;function Ev(){bt.getLuminanceCoefficients(Tc);let e=Tc.x.toFixed(4),t=Tc.y.toFixed(4),n=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Rv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function Cv(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Pv(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ha(e){return e!==""}function up(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(e){return e.replace(Iv,Lv)}function Lv(e,t){let n=gt[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return eu(n)}var Nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fp(e){return e.replace(Nv,Dv)}function Dv(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pp(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var Fv={[xa]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function Uv(e){return Fv[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ov={[gr]:"ENVMAP_MODE_REFRACTION"};function kv(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Ov[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bv={[gf]:"ENVMAP_BLENDING_MULTIPLY",[bf]:"ENVMAP_BLENDING_MIX",[xf]:"ENVMAP_BLENDING_ADD"};function zv(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return Bv[e.combine]||"ENVMAP_BLENDING_NONE"}function Gv(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,c=Uv(n),l=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=kv(n),d=zv(n),h=Rv(n),m=Cv(r),g=s.createProgram(),x,f,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Ha).join(`
`),x.length>0)x+=`
`;if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Ha).join(`
`),f.length>0)f+=`
`}else x=[pp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),f=[pp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==li?"#define TONE_MAPPING":"",n.toneMapping!==li?gt.tonemapping_pars_fragment:"",n.toneMapping!==li?Av("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,wv("linearToOutputTexel",n.outputColorSpace),Ev(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ha).join(`
`);if(a=eu(a),a=up(a,n),a=dp(a,n),o=eu(o),o=up(o,n),o=dp(o,n),a=fp(a),o=fp(o),n.isRawShaderMaterial!==!0)p=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",n.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f;let y=p+x+a,v=p+f+o,_=cp(s,s.VERTEX_SHADER,y),S=cp(s,s.FRAGMENT_SHADER,v);if(s.attachShader(g,_),s.attachShader(g,S),n.index0AttributeName!==void 0)s.bindAttribLocation(g,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(g,0,"position");s.linkProgram(g);function E(O){if(e.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(_)||"",F=s.getShaderInfoLog(S)||"",A=D.trim(),I=k.trim(),R=F.trim(),C=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(C=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,g,_,S);else{let B=hp(s,_,"vertex"),z=hp(s,S,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+A+`
`+B+`
`+z)}else if(A!=="")et("WebGLProgram: Program Info Log:",A);else if(I===""||R==="")Y=!1;if(Y)O.diagnostics={runnable:C,programLog:A,vertexShader:{log:I,prefix:x},fragmentShader:{log:R,prefix:f}}}s.deleteShader(_),s.deleteShader(S),b=new Wa(s,g),M=Pv(s,g)}let b;this.getUniforms=function(){if(b===void 0)E(this);return b};let M;this.getAttributes=function(){if(M===void 0)E(this);return M};let P=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(P===!1)P=s.getProgramParameter(g,vv);return P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=yv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=S,this}var Hv=0;class Lp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Np(e),t.set(e,n);return n}}class Np{constructor(e){this.id=Hv++,this.code=e,this.usedTimes=0}}function Wv(e){return e===Ps||e===Yo||e===Jo}function Vv(e,t,n,i,s,r){let a=new ec,o=new Lp,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){if(c.add(b),b===0)return"uv";return`uv${b}`}function g(b,M,P,O,D,k){let F=O.fog,A=D.geometry,I=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,R=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,C=t.get(b.envMap||I,R),Y=h[b.type],B=i.precision;if(b.precision!==null){if(B=i.getMaxPrecision(b.precision),B!==b.precision)et("WebGLProgram.getParameters:",b.precision,"not supported, using",B,"instead.")}let z=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,Z=z!==void 0?z.length:0,ce=0;if(A.morphAttributes.position!==void 0)ce=1;if(A.morphAttributes.normal!==void 0)ce=2;if(A.morphAttributes.color!==void 0)ce=3;let K,se,ve,Se;if(Y){let He=gi[Y];K=He.vertexShader,se=He.fragmentShader}else{K=b.vertexShader,se=b.fragmentShader;let He=o.getVertexShaderStage(b),Mt=o.getFragmentShaderStage(b);o.update(b,He,Mt),ve=He.id,Se=Mt.id}let Ce=e.getRenderTarget(),_e=e.state.buffers.depth.getReversed(),$e=D.isInstancedMesh===!0,Je=D.isBatchedMesh===!0,W=!!b.map,X=!!b.matcap,U=!!C,G=U&&C.isPMREMTexture===!0,j=!!b.aoMap,ne=!!b.lightMap,le=!!b.bumpMap&&b.wireframe===!1,me=!!b.normalMap,re=!!b.displacementMap,ye=!!b.emissiveMap,be=!!b.metalnessMap,Ue=!!b.roughnessMap,L=b.anisotropy>0,Le=b.clearcoat>0,we=b.diffuseRoughness>0,at=b.dispersion>0,Te=b.retroreflectivity>0,ot=b.iridescence>0,Xe=b.sheen>0,it=b.transmission>0,Ht=L&&!!b.anisotropyMap,N=Le&&!!b.clearcoatMap,T=Le&&!!b.clearcoatNormalMap,ie=Le&&!!b.clearcoatRoughnessMap,Me=we&&!!b.diffuseRoughnessMap,xe=ot&&!!b.iridescenceMap,Pe=ot&&!!b.iridescenceThicknessMap,De=Xe&&!!b.sheenColorMap,he=Xe&&!!b.sheenRoughnessMap,ge=!!b.specularMap,Oe=!!b.specularColorMap,q=!!b.specularIntensityMap,pe=it&&!!b.transmissionMap,ue=it&&!!b.thicknessMap,Ae=!!b.gradientMap,Ie=!!b.alphaMap,ke=b.alphaTest>0,tt=!!b.alphaHash,Qe=!!b.extensions,Ge=li;if(b.toneMapped){if(Ce===null||Ce.isXRRenderTarget===!0)Ge=e.toneMapping}let nt=G?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,ut={shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:K,fragmentShader:se,defines:b.defines,customVertexShaderID:ve,customFragmentShaderID:Se,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:B,batching:Je,batchingColor:Je&&D._colorsTexture!==null,instancing:$e,instancingColor:$e&&D.instanceColor!==null,instancingMorph:$e&&D.morphTexture!==null,outputColorSpace:Ce===null?e.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:W,matcap:X,envMap:U,envMapMode:U&&C.mapping,envMapPMREM:G,envMapMaxLod:G?nt.length-1:null,envMapSize:G?nt[0].width:null,aoMap:j,lightMap:ne,bumpMap:le,normalMap:me,displacementMap:re,emissiveMap:ye,normalMapObjectSpace:me&&b.normalMapType===Af,normalMapTangentSpace:me&&b.normalMapType===gh,packedNormalMap:me&&b.normalMapType===gh&&Wv(b.normalMap.format),metalnessMap:be,roughnessMap:Ue,anisotropy:L,anisotropyMap:Ht,clearcoat:Le,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:ie,diffuseRoughness:we,diffuseRoughnessMap:Me,dispersion:at,retroreflection:Te,iridescence:ot,iridescenceMap:xe,iridescenceThicknessMap:Pe,sheen:Xe,sheenColorMap:De,sheenRoughnessMap:he,specularMap:ge,specularColorMap:Oe,specularIntensityMap:q,transmission:it,transmissionMap:pe,thicknessMap:ue,gradientMap:Ae,opaque:b.transparent===!1&&b.blending===_a&&b.alphaToCoverage===!1,alphaMap:Ie,alphaTest:ke,alphaHash:tt,combine:b.combine,mapUv:W&&m(b.map.channel),aoMapUv:j&&m(b.aoMap.channel),lightMapUv:ne&&m(b.lightMap.channel),bumpMapUv:le&&m(b.bumpMap.channel),normalMapUv:me&&m(b.normalMap.channel),displacementMapUv:re&&m(b.displacementMap.channel),emissiveMapUv:ye&&m(b.emissiveMap.channel),metalnessMapUv:be&&m(b.metalnessMap.channel),roughnessMapUv:Ue&&m(b.roughnessMap.channel),anisotropyMapUv:Ht&&m(b.anisotropyMap.channel),clearcoatMapUv:N&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&m(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&m(b.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:De&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:he&&m(b.sheenRoughnessMap.channel),specularMapUv:ge&&m(b.specularMap.channel),specularColorMapUv:Oe&&m(b.specularColorMap.channel),specularIntensityMapUv:q&&m(b.specularIntensityMap.channel),transmissionMapUv:pe&&m(b.transmissionMap.channel),thicknessMapUv:ue&&m(b.thicknessMap.channel),alphaMapUv:Ie&&m(b.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(me||L),vertexNormals:!!A.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!A.attributes.uv&&(W||Ie),fog:!!F,useFog:b.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||A.attributes.normal===void 0&&me===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_e,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ce,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:k.filter((He)=>He.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ge,decodeVideoTexture:W&&b.map.isVideoTexture===!0&&bt.getTransfer(b.map.colorSpace)===Dt,decodeVideoTextureEmissive:ye&&b.emissiveMap.isVideoTexture===!0&&bt.getTransfer(b.emissiveMap.colorSpace)===Dt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Xt,flipSided:b.side===bn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Qe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&b.extensions.multiDraw===!0||Je)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function x(b){let M=[];if(b.shaderID)M.push(b.shaderID);else M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID);if(b.defines!==void 0)for(let P in b.defines)M.push(P),M.push(b.defines[P]);if(b.isRawShaderMaterial===!1)f(M,b),p(M,b),M.push(e.outputColorSpace);return M.push(b.customProgramCacheKey),M.join()}function f(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapPMREM),b.push(M.envMapMaxLod),b.push(M.envMapSize),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.diffuseRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.numSunLights),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numSunLightShadows),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.numLightProbeGrids),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function p(b,M){if(a.disableAll(),M.instancing)a.enable(0);if(M.instancingColor)a.enable(1);if(M.instancingMorph)a.enable(2);if(M.matcap)a.enable(3);if(M.envMap)a.enable(4);if(M.normalMapObjectSpace)a.enable(5);if(M.normalMapTangentSpace)a.enable(6);if(M.clearcoat)a.enable(7);if(M.iridescence)a.enable(8);if(M.alphaTest)a.enable(9);if(M.vertexColors)a.enable(10);if(M.vertexAlphas)a.enable(11);if(M.vertexUv1s)a.enable(12);if(M.vertexUv2s)a.enable(13);if(M.vertexUv3s)a.enable(14);if(M.vertexTangents)a.enable(15);if(M.anisotropy)a.enable(16);if(M.alphaHash)a.enable(17);if(M.batching)a.enable(18);if(M.dispersion)a.enable(19);if(M.retroreflection)a.enable(24);if(M.diffuseRoughness)a.enable(25);if(M.batchingColor)a.enable(20);if(M.gradientMap)a.enable(21);if(M.packedNormalMap)a.enable(22);if(M.vertexNormals)a.enable(23);if(b.push(a.mask),a.disableAll(),M.fog)a.enable(0);if(M.useFog)a.enable(1);if(M.flatShading)a.enable(2);if(M.logarithmicDepthBuffer)a.enable(3);if(M.reversedDepthBuffer)a.enable(4);if(M.skinning)a.enable(5);if(M.morphTargets)a.enable(6);if(M.morphNormals)a.enable(7);if(M.morphColors)a.enable(8);if(M.premultipliedAlpha)a.enable(9);if(M.shadowMapEnabled)a.enable(10);if(M.doubleSided)a.enable(11);if(M.flipSided)a.enable(12);if(M.useDepthPacking)a.enable(13);if(M.dithering)a.enable(14);if(M.transmission)a.enable(15);if(M.sheen)a.enable(16);if(M.opaque)a.enable(17);if(M.pointsUvs)a.enable(18);if(M.decodeVideoTexture)a.enable(19);if(M.decodeVideoTextureEmissive)a.enable(20);if(M.alphaToCoverage)a.enable(21);if(M.numLightProbeGrids>0)a.enable(22);if(M.hasPositionAttribute)a.enable(23);b.push(a.mask)}function y(b){let M=h[b.type],P;if(M){let O=gi[M];P=Wf.clone(O.uniforms)}else P=b.uniforms;return P}function v(b,M){let P=u.get(M);if(P!==void 0)++P.usedTimes;else P=new Gv(e,M,b,s),l.push(P),u.set(M,P);return P}function _(b){if(--b.usedTimes===0){let M=l.indexOf(b);l[M]=l[l.length-1],l.pop(),u.delete(b.cacheKey),b.destroy()}}function S(b){o.remove(b)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:v,releaseProgram:_,releaseShaderCache:S,programs:l,dispose:E}}function qv(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,c){e.get(a)[o]=c}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Xv(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function mp(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function gp(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(h){let m=0;if(h.isInstancedMesh)m+=2;if(h.isSkinnedMesh)m+=1;return m}function o(h,m,g,x,f,p){let y=e[t];if(y===void 0)y={id:h.id,object:h,geometry:m,material:g,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:f,group:p},e[t]=y;else y.id=h.id,y.object=h,y.geometry=m,y.material=g,y.materialVariant=a(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=f,y.group=p;return t++,y}function c(h,m,g,x,f,p,y){if(y.reversedDepth===!0)f=-f;let v=o(h,m,g,x,f,p);if(g.transmission>0)i.push(v);else if(g.transparent===!0)s.push(v);else n.push(v)}function l(h,m,g,x,f,p){let y=o(h,m,g,x,f,p);if(g.transmission>0)i.unshift(y);else if(g.transparent===!0)s.unshift(y);else n.unshift(y)}function u(h,m){if(n.length>1)n.sort(h||Xv);if(i.length>1)i.sort(m||mp);if(s.length>1)s.sort(m||mp)}function d(){for(let h=t,m=e.length;h<m;h++){let g=e[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function jv(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new gp,e.set(i,[a]);else if(s>=r.length)a=new gp,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Kv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new V,color:new Ye};break;case"SpotLight":n={position:new V,direction:new V,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new V,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":n={direction:new V,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":n={color:new Ye,position:new V,halfWidth:new V,halfHeight:new V};break}return e[t.id]=n,n}}}function Yv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var Jv=0;function Zv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function $v(e){let t=new Kv,n=Yv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new V);let s=new V,r=new rt,a=new rt;function o(l){let u=0,d=0,h=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let m=0,g=0,x=0,f=0,p=0,y=0,v=0,_=0,S=0,E=0,b=0,M=0,P=0,O=0;l.sort(Zv);for(let k=0,F=l.length;k<F;k++){let A=l[k],{color:I,intensity:R,distance:C}=A,Y=null;if(A.shadow&&A.shadow.map)if(A.shadow.map.texture.format===Ps)Y=A.shadow.map.texture;else Y=A.shadow.map.depthTexture||A.shadow.map.texture;if(A.isAmbientLight)u+=I.r*R,d+=I.g*R,h+=I.b*R;else if(A.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(A.sh.coefficients[B],R);O++}else if(A.isSunLight){let B=t.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,Z=n.get(A);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[g]=Z,i.sunShadowMap[g]=Y;let ce=z.getViewportCount();for(let K=0;K<ce;K++)i.sunShadowMatrix[x+K]=z.getMatrix(K),i.sunShadowCascade[x+K]=z._cascadeData[K];x+=ce,g++}i.sun[m]=B,m++}else if(A.isDirectionalLight){let B=t.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,Z=n.get(A);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,i.directionalShadow[f]=Z,i.directionalShadowMap[f]=Y,i.directionalShadowMatrix[f]=A.shadow.matrix,S++}i.directional[f]=B,f++}else if(A.isSpotLight){let B=t.get(A);B.position.setFromMatrixPosition(A.matrixWorld),B.color.copy(I).multiplyScalar(R),B.distance=C,B.coneCos=Math.cos(A.angle),B.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),B.decay=A.decay,i.spot[y]=B;let z=A.shadow;if(A.map){if(i.spotLightMap[M]=A.map,M++,z.updateMatrices(A),A.castShadow)P++}if(i.spotLightMatrix[y]=z.matrix,A.castShadow){let Z=n.get(A);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,i.spotShadow[y]=Z,i.spotShadowMap[y]=Y,b++}y++}else if(A.isRectAreaLight){let B=t.get(A);B.color.copy(I).multiplyScalar(R),B.halfWidth.set(A.width*.5,0,0),B.halfHeight.set(0,A.height*.5,0),i.rectArea[v]=B,v++}else if(A.isPointLight){let B=t.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),B.distance=A.distance,B.decay=A.decay,A.castShadow){let z=A.shadow,Z=n.get(A);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,Z.shadowCameraNear=z.camera.near,Z.shadowCameraFar=z.camera.far,i.pointShadow[p]=Z,i.pointShadowMap[p]=Y,i.pointShadowMatrix[p]=A.shadow.matrix,E++}i.point[p]=B,p++}else if(A.isHemisphereLight){let B=t.get(A);B.skyColor.copy(A.color).multiplyScalar(R),B.groundColor.copy(A.groundColor).multiplyScalar(R),i.hemi[_]=B,_++}}if(v>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=We.LTC_FLOAT_1,i.rectAreaLTC2=We.LTC_FLOAT_2;else i.rectAreaLTC1=We.LTC_HALF_1,i.rectAreaLTC2=We.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let D=i.hash;if(D.sunLength!==m||D.directionalLength!==f||D.pointLength!==p||D.spotLength!==y||D.rectAreaLength!==v||D.hemiLength!==_||D.numSunShadows!==g||D.numDirectionalShadows!==S||D.numPointShadows!==E||D.numSpotShadows!==b||D.numSpotMaps!==M||D.numLightProbes!==O)i.sun.length=m,i.directional.length=f,i.spot.length=y,i.rectArea.length=v,i.point.length=p,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=O,D.sunLength=m,D.directionalLength=f,D.pointLength=p,D.spotLength=y,D.rectAreaLength=v,D.hemiLength=_,D.numSunShadows=g,D.numDirectionalShadows=S,D.numPointShadows=E,D.numSpotShadows=b,D.numSpotMaps=M,D.numLightProbes=O,i.version=Jv++}function c(l,u){let d=0,h=0,m=0,g=0,x=0,f=0,p=u.matrixWorldInverse;for(let y=0,v=l.length;y<v;y++){let _=l[y];if(_.isSunLight){let S=i.sun[d];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(p),d++}else if(_.isDirectionalLight){let S=i.directional[h];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),h++}else if(_.isSpotLight){let S=i.spot[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let S=i.point[m];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),m++}else if(_.isHemisphereLight){let S=i.hemi[f];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(p),f++}}}return{setup:o,setupView:c,state:i}}function bp(e){let t=new $v(e),n=[],i=[],s=[];function r(d){u.camera=d,n.length=0,i.length=0,s.length=0}function a(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function c(){t.setup(n),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){t.setupView(n,d)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Qv(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new bp(e),t.set(s,[o]);else if(r>=a.length)o=new bp(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var e1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t1=`uniform sampler2D shadow_pass;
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
}`,n1=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],i1=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],xp=new rt,Ga=new V,Qh=new V;function s1(e,t,n){let i=new Ni,s=new Ee,r=new Ee,a=new It,o=new kh,c=new Bh,l={},u=n.maxTextureSize,d={[$i]:bn,[bn]:$i,[Xt]:Xt},h=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:e1,fragmentShader:t1}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let g=new Rt;g.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ct(g,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xa;let p=this.type;this.render=function(E,b,M){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(E.length===0)return;if(this.type===Gd)et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xa;let P=e.getRenderTarget(),O=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),k=e.state;if(k.setBlending(Es),k.buffers.depth.getReversed()===!0)k.buffers.color.setClear(0,0,0,0);else k.buffers.color.setClear(1,1,1,1);k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=p!==this.type;if(F)b.traverse(function(A){if(A.material)if(Array.isArray(A.material))A.material.forEach((I)=>I.needsUpdate=!0);else A.material.needsUpdate=!0});for(let A=0,I=E.length;A<I;A++){let R=E[A],C=R.shadow;if(C===void 0){et("WebGLShadowMap:",R,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let Y=C.getFrameExtents();if(s.multiply(Y),r.copy(C.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,C.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,C.mapSize.y=r.y}let B=e.state.buffers.depth.getReversed();if(C.camera._reversedDepth=B,C.map===null||F===!0){if(C.map!==null){if(C.map.depthTexture!==null)C.map.depthTexture.dispose(),C.map.depthTexture=null;C.map.dispose()}if(this.type===pr){if(R.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new zn(s.x,s.y,{format:Ps,type:hi,minFilter:xn,magFilter:xn,generateMipmaps:!1}),C.map.texture.name=R.name+".shadowMap",C.map.depthTexture=new ns(s.x,s.y,Di),C.map.depthTexture.name=R.name+".shadowMapDepth",C.map.depthTexture.format=vr,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=$n,C.map.depthTexture.magFilter=$n}else{if(R.isPointLight)C.map=new Ec(s.x),C.map.depthTexture=new lc(s.x,Qi);else C.map=new zn(s.x,s.y),C.map.depthTexture=new ns(s.x,s.y,Qi);if(C.map.depthTexture.name=R.name+".shadowMap",C.map.depthTexture.format=vr,this.type===xa)C.map.depthTexture.compareFunction=B?_h:xh,C.map.depthTexture.minFilter=xn,C.map.depthTexture.magFilter=xn;else C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=$n,C.map.depthTexture.magFilter=$n}C.camera.updateProjectionMatrix()}if(C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y))C.map.setSize(s.x,s.y);let z=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();if(R.isPointLight!==!0)C.updateMatrices(R,M);let Z=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:M.layers;for(let ce=0;ce<z;ce++){let K=C.getCamera(ce);if(R.isPointLight){let{camera:se,matrix:ve}=C,Se=R.distance||se.far;if(Se!==se.far)se.far=Se,se.updateProjectionMatrix();Ga.setFromMatrixPosition(R.matrixWorld),se.position.copy(Ga),Qh.copy(se.position),Qh.add(n1[ce]),se.up.copy(i1[ce]),se.lookAt(Qh),se.updateMatrixWorld(),ve.makeTranslation(-Ga.x,-Ga.y,-Ga.z),xp.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),C._frustum.setFromProjectionMatrix(xp,se.coordinateSystem,se.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)e.setRenderTarget(C.map,ce),e.clear();else{if(ce===0)e.setRenderTarget(C.map),e.clear();let se=C.getViewport(ce);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),k.viewport(a)}i=C.getFrustum(ce),_(b,M,K,R,Z,this.type)}if(C.isPointLightShadow!==!0&&this.type===pr)y(C,M);C.needsUpdate=!1}p=this.type,f.needsUpdate=!1,e.setRenderTarget(P,O,D)};function y(E,b){let M=t.update(x);if(h.defines.VSM_SAMPLES!==E.blurSamples)h.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new zn(s.x,s.y,{format:Ps,type:hi});else if(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)E.mapPass.setSize(E.map.width,E.map.height);h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(b,null,M,h,x,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(b,null,M,m,x,null)}function v(E,b,M,P){let O=null,D=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)O=D;else if(O=M.isPointLight===!0?c:o,e.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let k=O.uuid,F=b.uuid,A=l[k];if(A===void 0)A={},l[k]=A;let I=A[F];if(I===void 0)I=O.clone(),A[F]=I,b.addEventListener("dispose",S);O=I}if(O.visible=b.visible,O.wireframe=b.wireframe,P===pr)O.side=b.shadowSide!==null?b.shadowSide:b.side;else O.side=b.shadowSide!==null?b.shadowSide:d[b.side];if(O.alphaMap=b.alphaMap,O.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,O.map=b.map,O.clipShadows=b.clipShadows,O.clippingPlanes=b.clippingPlanes,O.clipIntersection=b.clipIntersection,O.displacementMap=b.displacementMap,O.displacementScale=b.displacementScale,O.displacementBias=b.displacementBias,O.wireframeLinewidth=b.wireframeLinewidth,O.linewidth=b.linewidth,M.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let k=e.properties.get(O);k.light=M}return O}function _(E,b,M,P,O,D){if(E.visible===!1)return;if(E.layers.test(O)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&D===pr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let A=t.update(E),I=E.material;if(Array.isArray(I)){let R=A.groups;for(let C=0,Y=R.length;C<Y;C++){let B=R[C],z=I[B.materialIndex];if(z&&z.visible){let Z=v(E,z,P,D);E.onBeforeShadow(e,E,b,M,A,Z,B),e.renderBufferDirect(M,null,A,Z,E,B),E.onAfterShadow(e,E,b,M,A,Z,B)}}}else if(I.visible){let R=v(E,I,P,D);E.onBeforeShadow(e,E,b,M,A,R,null),e.renderBufferDirect(M,null,A,R,E,null),E.onAfterShadow(e,E,b,M,A,R,null)}}}let F=E.children;for(let A=0,I=F.length;A<I;A++)_(F[A],b,M,P,O,D)}function S(E){E.target.removeEventListener("dispose",S);for(let M in l){let P=l[M],O=E.target.uuid;if(O in P)P[O].dispose(),delete P[O]}}}function r1(e,t){function n(){let q=!1,pe=new It,ue=null,Ae=new It(0,0,0,0);return{setMask:function(Ie){if(ue!==Ie&&!q)e.colorMask(Ie,Ie,Ie,Ie),ue=Ie},setLocked:function(Ie){q=Ie},setClear:function(Ie,ke,tt,Qe,Ge){if(Ge===!0)Ie*=Qe,ke*=Qe,tt*=Qe;if(pe.set(Ie,ke,tt,Qe),Ae.equals(pe)===!1)e.clearColor(Ie,ke,tt,Qe),Ae.copy(pe)},reset:function(){q=!1,ue=null,Ae.set(-1,0,0,0)}}}function i(){let q=!1,pe=!1,ue=null,Ae=null,Ie=null;return{setReversed:function(ke){if(pe!==ke){let tt=t.get("EXT_clip_control");if(ke)tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT);else tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT);pe=ke;let Qe=Ie;Ie=null,this.setClear(Qe)}},getReversed:function(){return pe},setTest:function(ke){if(ke)_e(e.DEPTH_TEST);else $e(e.DEPTH_TEST)},setMask:function(ke){if(ue!==ke&&!q)e.depthMask(ke),ue=ke},setFunc:function(ke){if(pe)ke=Ff[ke];if(Ae!==ke){switch(ke){case lf:e.depthFunc(e.NEVER);break;case hf:e.depthFunc(e.ALWAYS);break;case uf:e.depthFunc(e.LESS);break;case Tl:e.depthFunc(e.LEQUAL);break;case df:e.depthFunc(e.EQUAL);break;case ff:e.depthFunc(e.GEQUAL);break;case pf:e.depthFunc(e.GREATER);break;case mf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ae=ke}},setLocked:function(ke){q=ke},setClear:function(ke){if(Ie!==ke){if(Ie=ke,pe)ke=1-ke;e.clearDepth(ke)}},reset:function(){q=!1,ue=null,Ae=null,Ie=null,pe=!1}}}function s(){let q=!1,pe=null,ue=null,Ae=null,Ie=null,ke=null,tt=null,Qe=null,Ge=null;return{setTest:function(nt){if(!q)if(nt)_e(e.STENCIL_TEST);else $e(e.STENCIL_TEST)},setMask:function(nt){if(pe!==nt&&!q)e.stencilMask(nt),pe=nt},setFunc:function(nt,ut,He){if(ue!==nt||Ae!==ut||Ie!==He)e.stencilFunc(nt,ut,He),ue=nt,Ae=ut,Ie=He},setOp:function(nt,ut,He){if(ke!==nt||tt!==ut||Qe!==He)e.stencilOp(nt,ut,He),ke=nt,tt=ut,Qe=He},setLocked:function(nt){q=nt},setClear:function(nt){if(Ge!==nt)e.clearStencil(nt),Ge=nt},reset:function(){q=!1,pe=null,ue=null,Ae=null,Ie=null,ke=null,tt=null,Qe=null,Ge=null}}}let r=new n,a=new i,o=new s,c={},l=new WeakMap,u={},d={},h={},m=new WeakMap,g=[],x=null,f=!1,p=null,y=null,v=null,_=null,S=null,E=null,b=null,M=new Ye(0,0,0),P=0,O=!1,D=null,k=null,F=null,A=null,I=null,R=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,Y=0,B=e.getParameter(e.VERSION);if(B.indexOf("WebGL")!==-1)Y=parseFloat(/^WebGL (\d)/.exec(B)[1]),C=Y>=1;else if(B.indexOf("OpenGL ES")!==-1)Y=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),C=Y>=2;let z=null,Z={},ce=e.getParameter(e.SCISSOR_BOX),K=e.getParameter(e.VIEWPORT),se=new It().fromArray(ce),ve=new It().fromArray(K);function Se(q,pe,ue,Ae){let Ie=new Uint8Array(4),ke=e.createTexture();e.bindTexture(q,ke),e.texParameteri(q,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(q,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let tt=0;tt<ue;tt++)if(q===e.TEXTURE_3D||q===e.TEXTURE_2D_ARRAY)e.texImage3D(pe,0,e.RGBA,1,1,Ae,0,e.RGBA,e.UNSIGNED_BYTE,Ie);else e.texImage2D(pe+tt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ie);return ke}let Ce={};Ce[e.TEXTURE_2D]=Se(e.TEXTURE_2D,e.TEXTURE_2D,1),Ce[e.TEXTURE_CUBE_MAP]=Se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[e.TEXTURE_2D_ARRAY]=Se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ce[e.TEXTURE_3D]=Se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(e.DEPTH_TEST),a.setFunc(Tl),le(!1),me(Ml),_e(e.CULL_FACE),j(Es);function _e(q){if(u[q]!==!0)e.enable(q),u[q]=!0}function $e(q){if(u[q]!==!1)e.disable(q),u[q]=!1}function Je(q,pe){if(h[q]!==pe){if(e.bindFramebuffer(q,pe),h[q]=pe,q===e.DRAW_FRAMEBUFFER)h[e.FRAMEBUFFER]=pe;if(q===e.FRAMEBUFFER)h[e.DRAW_FRAMEBUFFER]=pe;return!0}return!1}function W(q,pe){let ue=g,Ae=!1;if(q){if(ue=m.get(pe),ue===void 0)ue=[],m.set(pe,ue);let Ie=q.textures;if(ue.length!==Ie.length||ue[0]!==e.COLOR_ATTACHMENT0){for(let ke=0,tt=Ie.length;ke<tt;ke++)ue[ke]=e.COLOR_ATTACHMENT0+ke;ue.length=Ie.length,Ae=!0}}else if(ue[0]!==e.BACK)ue[0]=e.BACK,Ae=!0;if(Ae)e.drawBuffers(ue)}function X(q){if(x!==q)return e.useProgram(q),x=q,!0;return!1}let U={[mr]:e.FUNC_ADD,[Wd]:e.FUNC_SUBTRACT,[Vd]:e.FUNC_REVERSE_SUBTRACT};U[qd]=e.MIN,U[Xd]=e.MAX;let G={[jd]:e.ZERO,[Kd]:e.ONE,[Yd]:e.SRC_COLOR,[Zd]:e.SRC_ALPHA,[sf]:e.SRC_ALPHA_SATURATE,[tf]:e.DST_COLOR,[Qd]:e.DST_ALPHA,[Jd]:e.ONE_MINUS_SRC_COLOR,[$d]:e.ONE_MINUS_SRC_ALPHA,[nf]:e.ONE_MINUS_DST_COLOR,[ef]:e.ONE_MINUS_DST_ALPHA,[rf]:e.CONSTANT_COLOR,[af]:e.ONE_MINUS_CONSTANT_COLOR,[of]:e.CONSTANT_ALPHA,[cf]:e.ONE_MINUS_CONSTANT_ALPHA};function j(q,pe,ue,Ae,Ie,ke,tt,Qe,Ge,nt){if(q===Es){if(f===!0)$e(e.BLEND),f=!1;return}if(f===!1)_e(e.BLEND),f=!0;if(q!==Hd){if(q!==p||nt!==O){if(y!==mr||S!==mr)e.blendEquation(e.FUNC_ADD),y=mr,S=mr;if(nt)switch(q){case _a:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case va:e.blendFunc(e.ONE,e.ONE);break;case Sl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case wl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:lt("WebGLState: Invalid blending: ",q);break}else switch(q){case _a:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case va:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Sl:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wl:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",q);break}v=null,_=null,E=null,b=null,M.set(0,0,0),P=0,p=q,O=nt}return}if(Ie=Ie||pe,ke=ke||ue,tt=tt||Ae,pe!==y||Ie!==S)e.blendEquationSeparate(U[pe],U[Ie]),y=pe,S=Ie;if(ue!==v||Ae!==_||ke!==E||tt!==b)e.blendFuncSeparate(G[ue],G[Ae],G[ke],G[tt]),v=ue,_=Ae,E=ke,b=tt;if(Qe.equals(M)===!1||Ge!==P)e.blendColor(Qe.r,Qe.g,Qe.b,Ge),M.copy(Qe),P=Ge;p=q,O=!1}function ne(q,pe){q.side===Xt?$e(e.CULL_FACE):_e(e.CULL_FACE);let ue=q.side===bn;if(pe)ue=!ue;le(ue),q.blending===_a&&q.transparent===!1?j(Es):j(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let Ae=q.stencilWrite;if(o.setTest(Ae),Ae)o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass);ye(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?_e(e.SAMPLE_ALPHA_TO_COVERAGE):$e(e.SAMPLE_ALPHA_TO_COVERAGE)}function le(q){if(D!==q){if(q)e.frontFace(e.CW);else e.frontFace(e.CCW);D=q}}function me(q){if(q!==Bd){if(_e(e.CULL_FACE),q!==k)if(q===Ml)e.cullFace(e.BACK);else if(q===zd)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else $e(e.CULL_FACE);k=q}function re(q){if(q!==F){if(C)e.lineWidth(q);F=q}}function ye(q,pe,ue){if(q){if(_e(e.POLYGON_OFFSET_FILL),A!==pe||I!==ue){if(A=pe,I=ue,a.getReversed())pe=-pe,ue=-ue;e.polygonOffset(pe,ue)}}else $e(e.POLYGON_OFFSET_FILL)}function be(q){if(q)_e(e.SCISSOR_TEST);else $e(e.SCISSOR_TEST)}function Ue(q){if(q===void 0)q=e.TEXTURE0+R-1;if(z!==q)e.activeTexture(q),z=q}function L(q,pe,ue){if(ue===void 0)if(z===null)ue=e.TEXTURE0+R-1;else ue=z;let Ae=Z[ue];if(Ae===void 0)Ae={type:void 0,texture:void 0},Z[ue]=Ae;if(Ae.type!==q||Ae.texture!==pe){if(z!==ue)e.activeTexture(ue),z=ue;e.bindTexture(q,pe||Ce[q]),Ae.type=q,Ae.texture=pe}}function Le(){let q=Z[z];if(q!==void 0&&q.type!==void 0)e.bindTexture(q.type,null),q.type=void 0,q.texture=void 0}function we(){try{e.compressedTexImage2D(...arguments)}catch(q){lt("WebGLState:",q)}}function at(){try{e.compressedTexImage3D(...arguments)}catch(q){lt("WebGLState:",q)}}function Te(){try{e.texSubImage2D(...arguments)}catch(q){lt("WebGLState:",q)}}function ot(){try{e.texSubImage3D(...arguments)}catch(q){lt("WebGLState:",q)}}function Xe(){try{e.compressedTexSubImage2D(...arguments)}catch(q){lt("WebGLState:",q)}}function it(){try{e.compressedTexSubImage3D(...arguments)}catch(q){lt("WebGLState:",q)}}function Ht(){try{e.texStorage2D(...arguments)}catch(q){lt("WebGLState:",q)}}function N(){try{e.texStorage3D(...arguments)}catch(q){lt("WebGLState:",q)}}function T(){try{e.texImage2D(...arguments)}catch(q){lt("WebGLState:",q)}}function ie(){try{e.texImage3D(...arguments)}catch(q){lt("WebGLState:",q)}}function Me(q){if(d[q]!==void 0)return d[q];else return e.getParameter(q)}function xe(q,pe){if(d[q]!==pe)e.pixelStorei(q,pe),d[q]=pe}function Pe(q){if(se.equals(q)===!1)e.scissor(q.x,q.y,q.z,q.w),se.copy(q)}function De(q){if(ve.equals(q)===!1)e.viewport(q.x,q.y,q.z,q.w),ve.copy(q)}function he(q,pe){let ue=l.get(pe);if(ue===void 0)ue=new WeakMap,l.set(pe,ue);let Ae=ue.get(q);if(Ae===void 0)Ae=e.getUniformBlockIndex(pe,q.name),e.uniformBlockBinding(pe,Ae,Ae),ue.set(q,Ae)}function ge(q,pe,ue){let Ie=l.get(pe).get(q);if(c[Ie]!==ue)e.bindBufferBase(e.UNIFORM_BUFFER,Ie,ue),c[Ie]=ue}function Oe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},z=null,Z={},h={},c={},m=new WeakMap,g=[],x=null,f=!1,p=null,y=null,v=null,_=null,S=null,E=null,b=null,M=new Ye(0,0,0),P=0,O=!1,D=null,k=null,F=null,A=null,I=null,se.set(0,0,e.canvas.width,e.canvas.height),ve.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:$e,bindFramebuffer:Je,drawBuffers:W,useProgram:X,setBlending:j,setMaterial:ne,setFlipSided:le,setCullFace:me,setLineWidth:re,setPolygonOffset:ye,setScissorTest:be,activeTexture:Ue,bindTexture:L,unbindTexture:Le,compressedTexImage2D:we,compressedTexImage3D:at,texImage2D:T,texImage3D:ie,pixelStorei:xe,getParameter:Me,updateUBOMapping:he,uniformBlockBinding:ge,texStorage2D:Ht,texStorage3D:N,texSubImage2D:Te,texSubImage3D:ot,compressedTexSubImage2D:Xe,compressedTexSubImage3D:it,scissor:Pe,viewport:De,reset:Oe}}function a1(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ee,u=new WeakMap,d=new Set,h,m=new WeakMap,g=new Set,x=new FinalizationRegistry((N)=>g.delete(N)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(N){}function p(N,T){return f?new OffscreenCanvas(N,T):hr("canvas")}function y(N,T,ie){let Me=1,xe=Ht(N);if(xe.width>ie||xe.height>ie)Me=ie/Math.max(xe.width,xe.height);if(Me<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Pe=Math.floor(Me*xe.width),De=Math.floor(Me*xe.height);if(h===void 0)h=p(Pe,De);let he=T?p(Pe,De):h;return he.width=Pe,he.height=De,he.getContext("2d").drawImage(N,0,0,Pe,De),et("WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+Pe+"x"+De+")."),he}else{if("data"in N)et("WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+").");return N}return N}function v(N){return N.generateMipmaps}function _(N){e.generateMipmap(N)}function S(N){if(N.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(N.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function E(N,T,ie,Me,xe,Pe=!1){if(N!==null){if(e[N]!==void 0)return e[N];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let De;if(Me){if(De=t.get("EXT_texture_norm16"),!De)et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let he=T;if(T===e.RED){if(ie===e.FLOAT)he=e.R32F;if(ie===e.HALF_FLOAT)he=e.R16F;if(ie===e.UNSIGNED_BYTE)he=e.R8;if(ie===e.UNSIGNED_SHORT&&De)he=De.R16_EXT;if(ie===e.SHORT&&De)he=De.R16_SNORM_EXT}if(T===e.RED_INTEGER){if(ie===e.UNSIGNED_BYTE)he=e.R8UI;if(ie===e.UNSIGNED_SHORT)he=e.R16UI;if(ie===e.UNSIGNED_INT)he=e.R32UI;if(ie===e.BYTE)he=e.R8I;if(ie===e.SHORT)he=e.R16I;if(ie===e.INT)he=e.R32I}if(T===e.RG){if(ie===e.FLOAT)he=e.RG32F;if(ie===e.HALF_FLOAT)he=e.RG16F;if(ie===e.UNSIGNED_BYTE)he=e.RG8;if(ie===e.UNSIGNED_SHORT&&De)he=De.RG16_EXT;if(ie===e.SHORT&&De)he=De.RG16_SNORM_EXT}if(T===e.RG_INTEGER){if(ie===e.UNSIGNED_BYTE)he=e.RG8UI;if(ie===e.UNSIGNED_SHORT)he=e.RG16UI;if(ie===e.UNSIGNED_INT)he=e.RG32UI;if(ie===e.BYTE)he=e.RG8I;if(ie===e.SHORT)he=e.RG16I;if(ie===e.INT)he=e.RG32I}if(T===e.RGB_INTEGER){if(ie===e.UNSIGNED_BYTE)he=e.RGB8UI;if(ie===e.UNSIGNED_SHORT)he=e.RGB16UI;if(ie===e.UNSIGNED_INT)he=e.RGB32UI;if(ie===e.BYTE)he=e.RGB8I;if(ie===e.SHORT)he=e.RGB16I;if(ie===e.INT)he=e.RGB32I}if(T===e.RGBA_INTEGER){if(ie===e.UNSIGNED_BYTE)he=e.RGBA8UI;if(ie===e.UNSIGNED_SHORT)he=e.RGBA16UI;if(ie===e.UNSIGNED_INT)he=e.RGBA32UI;if(ie===e.BYTE)he=e.RGBA8I;if(ie===e.SHORT)he=e.RGBA16I;if(ie===e.INT)he=e.RGBA32I}if(T===e.RGB){if(ie===e.UNSIGNED_SHORT&&De)he=De.RGB16_EXT;if(ie===e.SHORT&&De)he=De.RGB16_SNORM_EXT;if(ie===e.UNSIGNED_INT_5_9_9_9_REV)he=e.RGB9_E5;if(ie===e.UNSIGNED_INT_10F_11F_11F_REV)he=e.R11F_G11F_B10F}if(T===e.RGBA){let ge=Pe?bh:bt.getTransfer(xe);if(ie===e.FLOAT)he=e.RGBA32F;if(ie===e.HALF_FLOAT)he=e.RGBA16F;if(ie===e.UNSIGNED_BYTE)he=ge===Dt?e.SRGB8_ALPHA8:e.RGBA8;if(ie===e.UNSIGNED_SHORT&&De)he=De.RGBA16_EXT;if(ie===e.SHORT&&De)he=De.RGBA16_SNORM_EXT;if(ie===e.UNSIGNED_SHORT_4_4_4_4)he=e.RGBA4;if(ie===e.UNSIGNED_SHORT_5_5_5_1)he=e.RGB5_A1}if(he===e.R16F||he===e.R32F||he===e.RG16F||he===e.RG32F||he===e.RGBA16F||he===e.RGBA32F)t.get("EXT_color_buffer_float");return he}function b(N,T){let ie;if(N){if(T===null||T===Qi||T===Cs)ie=e.DEPTH24_STENCIL8;else if(T===Di)ie=e.DEPTH32F_STENCIL8;else if(T===Sa)ie=e.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(T===null||T===Qi||T===Cs)ie=e.DEPTH_COMPONENT24;else if(T===Di)ie=e.DEPTH_COMPONENT32F;else if(T===Sa)ie=e.DEPTH_COMPONENT16;return ie}function M(N,T){if(v(N)===!0||N.isFramebufferTexture&&N.minFilter!==$n&&N.minFilter!==xn)return Math.log2(Math.max(T.width,T.height))+1;else if(N.mipmaps.length>0)return N.mipmaps.length;else if(N.isCompressedTexture&&Array.isArray(N.image))return T.mipmaps.length;else return 1}function P(N){let T=new WeakRef(N);i.get(N).__ref=T,g.add(T),x.register(N,T,T)}function O(N){let T=i.get(N).__ref;if(T===void 0)return;g.delete(T),x.unregister(T)}function D(N){F(N.target)}function k(N){A(N.target)}function F(N){if(N.removeEventListener("dispose",D),O(N),R(N),N.isVideoTexture)u.delete(N);if(N.isHTMLTexture)d.delete(N)}function A(N){N.removeEventListener("dispose",k),O(N),Y(N)}function I(){for(let N of g){let T=N.deref();if(T===void 0)continue;if(T.isRenderTarget===!0)A(T);else F(T)}g.clear(),d.clear()}function R(N){let T=i.get(N);if(T.__webglInit===void 0)return;let ie=N.source,Me=m.get(ie);if(Me){let xe=Me[T.__cacheKey];if(xe.usedTimes--,xe.usedTimes===0)C(N);if(Object.keys(Me).length===0)m.delete(ie)}i.remove(N)}function C(N){let T=i.get(N);e.deleteTexture(T.__webglTexture);let ie=N.source,Me=m.get(ie);delete Me[T.__cacheKey],a.memory.textures--}function Y(N){let T=i.get(N);if(T.__depthDisposeCallback)T.__depthDisposeCallback();let ie=N.depthTexture;if(ie&&ie.renderTarget===N)F(ie);if(N.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(T.__webglFramebuffer[xe]))for(let Pe=0;Pe<T.__webglFramebuffer[xe].length;Pe++)e.deleteFramebuffer(T.__webglFramebuffer[xe][Pe]);else e.deleteFramebuffer(T.__webglFramebuffer[xe]);if(T.__webglDepthbuffer)e.deleteRenderbuffer(T.__webglDepthbuffer[xe])}else{if(Array.isArray(T.__webglFramebuffer))for(let xe=0;xe<T.__webglFramebuffer.length;xe++)e.deleteFramebuffer(T.__webglFramebuffer[xe]);else e.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer)e.deleteRenderbuffer(T.__webglDepthbuffer);if(T.__webglMultisampledFramebuffer)e.deleteFramebuffer(T.__webglMultisampledFramebuffer);if(T.__webglColorRenderbuffer){for(let xe=0;xe<T.__webglColorRenderbuffer.length;xe++)if(T.__webglColorRenderbuffer[xe])e.deleteRenderbuffer(T.__webglColorRenderbuffer[xe])}if(T.__webglDepthRenderbuffer)e.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Me=N.textures;for(let xe=0,Pe=Me.length;xe<Pe;xe++){let De=i.get(Me[xe]);if(De.__webglTexture)e.deleteTexture(De.__webglTexture),a.memory.textures--;i.remove(Me[xe])}i.remove(N)}let B=0;function z(){B=0}function Z(){return B}function ce(N){B=N}function K(){let N=B;if(N>=s.maxTextures)et("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures);return B+=1,N}function se(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function ve(N,T){let ie=i.get(N);if(N.isVideoTexture)Xe(N);if(N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&ie.__version!==N.version){let Me=N.image;if(Me===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(ie,N,T);return}}else if(N.isExternalTexture)ie.__webglTexture=N.sourceTexture?N.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,ie.__webglTexture,e.TEXTURE0+T)}function Se(N,T){let ie=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ie.__version!==N.version){ne(ie,N,T);return}else if(N.isExternalTexture)ie.__webglTexture=N.sourceTexture?N.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,ie.__webglTexture,e.TEXTURE0+T)}function Ce(N,T){let ie=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ie.__version!==N.version){ne(ie,N,T);return}n.bindTexture(e.TEXTURE_3D,ie.__webglTexture,e.TEXTURE0+T)}function _e(N,T){let ie=i.get(N);if(N.version>0&&ie.__version!==N.version){le(ie,N,T);return}n.bindTexture(e.TEXTURE_CUBE_MAP,ie.__webglTexture,e.TEXTURE0+T)}let $e={[br]:e.REPEAT,[xr]:e.CLAMP_TO_EDGE,[Wo]:e.MIRRORED_REPEAT},Je={[$n]:e.NEAREST,[Vo]:e.NEAREST_MIPMAP_NEAREST,[Rs]:e.NEAREST_MIPMAP_LINEAR,[xn]:e.LINEAR,[_r]:e.LINEAR_MIPMAP_NEAREST,[Qn]:e.LINEAR_MIPMAP_LINEAR},W={[Ef]:e.NEVER,[vh]:e.ALWAYS,[Rf]:e.LESS,[xh]:e.LEQUAL,[Cf]:e.EQUAL,[_h]:e.GEQUAL,[Pf]:e.GREATER,[If]:e.NOTEQUAL};function X(N,T){if(T.type===Di&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===xn||T.magFilter===_r||T.magFilter===Rs||T.magFilter===Qn||T.minFilter===xn||T.minFilter===_r||T.minFilter===Rs||T.minFilter===Qn))et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(N,e.TEXTURE_WRAP_S,$e[T.wrapS]),e.texParameteri(N,e.TEXTURE_WRAP_T,$e[T.wrapT]),N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY)e.texParameteri(N,e.TEXTURE_WRAP_R,$e[T.wrapR]);if(e.texParameteri(N,e.TEXTURE_MAG_FILTER,Je[T.magFilter]),e.texParameteri(N,e.TEXTURE_MIN_FILTER,Je[T.minFilter]),T.compareFunction)e.texParameteri(N,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(N,e.TEXTURE_COMPARE_FUNC,W[T.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$n)return;if(T.minFilter!==Rs&&T.minFilter!==Qn)return;if(T.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ie=t.get("EXT_texture_filter_anisotropic");e.texParameterf(N,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function U(N,T){let ie=!1;if(N.__webglInit===void 0)N.__webglInit=!0,T.addEventListener("dispose",D),P(T);let Me=T.source,xe=m.get(Me);if(xe===void 0)xe={},m.set(Me,xe);let Pe=se(T);if(Pe!==N.__cacheKey){if(xe[Pe]===void 0)xe[Pe]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,ie=!0;xe[Pe].usedTimes++;let De=xe[N.__cacheKey];if(De!==void 0){if(xe[N.__cacheKey].usedTimes--,De.usedTimes===0)C(T)}N.__cacheKey=Pe,N.__webglTexture=xe[Pe].texture}return ie}function G(N,T,ie){return Math.floor(Math.floor(N/ie)/T)}function j(N,T,ie,Me){let Pe=N.updateRanges;if(Pe.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,T.width,T.height,ie,Me,T.data);else{Pe.sort((q,pe)=>q.start-pe.start);let De=0;for(let q=1;q<Pe.length;q++){let pe=Pe[De],ue=Pe[q],Ae=pe.start+pe.count,Ie=G(ue.start,T.width,4),ke=G(pe.start,T.width,4);if(ue.start<=Ae+1&&Ie===ke&&G(ue.start+ue.count-1,T.width,4)===Ie)pe.count=Math.max(pe.count,ue.start+ue.count-pe.start);else++De,Pe[De]=ue}Pe.length=De+1;let he=n.getParameter(e.UNPACK_ROW_LENGTH),ge=n.getParameter(e.UNPACK_SKIP_PIXELS),Oe=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,T.width);for(let q=0,pe=Pe.length;q<pe;q++){let ue=Pe[q],Ae=Math.floor(ue.start/4),Ie=Math.ceil(ue.count/4),ke=Ae%T.width,tt=Math.floor(Ae/T.width),Qe=Ie,Ge=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ke),n.pixelStorei(e.UNPACK_SKIP_ROWS,tt),n.texSubImage2D(e.TEXTURE_2D,0,ke,tt,Qe,1,ie,Me,T.data)}N.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,he),n.pixelStorei(e.UNPACK_SKIP_PIXELS,ge),n.pixelStorei(e.UNPACK_SKIP_ROWS,Oe)}}function ne(N,T,ie){let Me=e.TEXTURE_2D;if(T.isDataArrayTexture||T.isCompressedArrayTexture)Me=e.TEXTURE_2D_ARRAY;if(T.isData3DTexture)Me=e.TEXTURE_3D;let xe=U(N,T),Pe=T.source;n.bindTexture(Me,N.__webglTexture,e.TEXTURE0+ie);let De=i.get(Pe);if(Pe.version!==De.__version||xe===!0){if(n.activeTexture(e.TEXTURE0+ie),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Ge=bt.getPrimaries(bt.workingColorSpace),nt=T.colorSpace===Is?null:bt.getPrimaries(T.colorSpace),ut=T.colorSpace===Is||Ge===nt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}n.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment);let ge=y(T.image,!1,s.maxTextureSize);ge=it(T,ge);let Oe=r.convert(T.format,T.colorSpace),q=r.convert(T.type),pe=E(T.internalFormat,Oe,q,T.normalized,T.colorSpace,T.isVideoTexture);X(Me,T);let ue,Ae=T.mipmaps,Ie=T.isVideoTexture!==!0,ke=De.__version===void 0||xe===!0,tt=Pe.dataReady,Qe=M(T,ge);if(T.isDepthTexture){if(pe=b(T.format===es,T.type),ke)if(Ie)n.texStorage2D(e.TEXTURE_2D,1,pe,ge.width,ge.height);else n.texImage2D(e.TEXTURE_2D,0,pe,ge.width,ge.height,0,Oe,q,null)}else if(T.isDataTexture)if(Ae.length>0){if(Ie&&ke)n.texStorage2D(e.TEXTURE_2D,Qe,pe,Ae[0].width,Ae[0].height);for(let Ge=0,nt=Ae.length;Ge<nt;Ge++)if(ue=Ae[Ge],Ie){if(tt)n.texSubImage2D(e.TEXTURE_2D,Ge,0,0,ue.width,ue.height,Oe,q,ue.data)}else n.texImage2D(e.TEXTURE_2D,Ge,pe,ue.width,ue.height,0,Oe,q,ue.data);T.generateMipmaps=!1}else if(Ie){if(ke)n.texStorage2D(e.TEXTURE_2D,Qe,pe,ge.width,ge.height);if(tt)j(T,ge,Oe,q)}else n.texImage2D(e.TEXTURE_2D,0,pe,ge.width,ge.height,0,Oe,q,ge.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){if(Ie&&ke)n.texStorage3D(e.TEXTURE_2D_ARRAY,Qe,pe,Ae[0].width,Ae[0].height,ge.depth);for(let Ge=0,nt=Ae.length;Ge<nt;Ge++)if(ue=Ae[Ge],T.format!==Fi)if(Oe!==null)if(Ie){if(tt)if(T.layerUpdates.size>0){let ut=Zh(ue.width,ue.height,T.format,T.type);for(let He of T.layerUpdates){let Mt=ue.data.subarray(He*ut/ue.data.BYTES_PER_ELEMENT,(He+1)*ut/ue.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Ge,0,0,He,ue.width,ue.height,1,Oe,Mt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Ge,0,0,0,ue.width,ue.height,ge.depth,Oe,ue.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Ge,pe,ue.width,ue.height,ge.depth,0,ue.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Ie){if(tt)n.texSubImage3D(e.TEXTURE_2D_ARRAY,Ge,0,0,0,ue.width,ue.height,ge.depth,Oe,q,ue.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,Ge,pe,ue.width,ue.height,ge.depth,0,Oe,q,ue.data);if(T.layerUpdates.size>0)T.clearLayerUpdates()}else{if(Ie&&ke)n.texStorage2D(e.TEXTURE_2D,Qe,pe,Ae[0].width,Ae[0].height);for(let Ge=0,nt=Ae.length;Ge<nt;Ge++)if(ue=Ae[Ge],T.format!==Fi)if(Oe!==null)if(Ie){if(tt)n.compressedTexSubImage2D(e.TEXTURE_2D,Ge,0,0,ue.width,ue.height,Oe,ue.data)}else n.compressedTexImage2D(e.TEXTURE_2D,Ge,pe,ue.width,ue.height,0,ue.data);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Ie){if(tt)n.texSubImage2D(e.TEXTURE_2D,Ge,0,0,ue.width,ue.height,Oe,q,ue.data)}else n.texImage2D(e.TEXTURE_2D,Ge,pe,ue.width,ue.height,0,Oe,q,ue.data)}else if(T.isDataArrayTexture)if(Ie){if(ke)n.texStorage3D(e.TEXTURE_2D_ARRAY,Qe,pe,ge.width,ge.height,ge.depth);if(tt)if(T.layerUpdates.size>0){let Ge=Zh(ge.width,ge.height,T.format,T.type);for(let nt of T.layerUpdates){let ut=ge.data.subarray(nt*Ge/ge.data.BYTES_PER_ELEMENT,(nt+1)*Ge/ge.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,nt,ge.width,ge.height,1,Oe,q,ut)}T.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Oe,q,ge.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,pe,ge.width,ge.height,ge.depth,0,Oe,q,ge.data);else if(T.isData3DTexture)if(Ie){if(ke)n.texStorage3D(e.TEXTURE_3D,Qe,pe,ge.width,ge.height,ge.depth);if(tt)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Oe,q,ge.data)}else n.texImage3D(e.TEXTURE_3D,0,pe,ge.width,ge.height,ge.depth,0,Oe,q,ge.data);else if(T.isFramebufferTexture){if(ke)if(Ie)n.texStorage2D(e.TEXTURE_2D,Qe,pe,ge.width,ge.height);else{let Ge=ge.width,nt=ge.height;for(let ut=0;ut<Qe;ut++)n.texImage2D(e.TEXTURE_2D,ut,pe,Ge,nt,0,Oe,q,null),Ge>>=1,nt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in e){let Ge=e.canvas;if(!Ge.hasAttribute("layoutsubtree"))Ge.setAttribute("layoutsubtree","true");if(ge.parentNode!==Ge){Ge.appendChild(ge),d.add(T),Ge.onpaint=(nt)=>{let ut=nt.changedElements;for(let He of d)if(ut.includes(He.image))He.needsUpdate=!0},Ge.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,ge);else{let{RGBA:ut,RGBA:He,UNSIGNED_BYTE:Mt}=e;e.texElementImage2D(e.TEXTURE_2D,0,ut,He,Mt,ge)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(Ie&&ke){let Ge=Ht(Ae[0]);n.texStorage2D(e.TEXTURE_2D,Qe,pe,Ge.width,Ge.height)}for(let Ge=0,nt=Ae.length;Ge<nt;Ge++)if(ue=Ae[Ge],Ie){if(tt)n.texSubImage2D(e.TEXTURE_2D,Ge,0,0,Oe,q,ue)}else n.texImage2D(e.TEXTURE_2D,Ge,pe,Oe,q,ue);T.generateMipmaps=!1}else if(Ie){if(ke){let Ge=Ht(ge);n.texStorage2D(e.TEXTURE_2D,Qe,pe,Ge.width,Ge.height)}if(tt)n.texSubImage2D(e.TEXTURE_2D,0,0,0,Oe,q,ge)}else n.texImage2D(e.TEXTURE_2D,0,pe,Oe,q,ge);if(v(T)&&T.mipmapsAutoUpdate===!0)_(Me);if(De.__version=Pe.version,T.onUpdate)T.onUpdate(T)}N.__version=T.version}function le(N,T,ie){if(T.image.length!==6)return;let Me=U(N,T),xe=T.source;n.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+ie);let Pe=i.get(xe);if(xe.version!==Pe.__version||Me===!0){n.activeTexture(e.TEXTURE0+ie);let De=bt.getPrimaries(bt.workingColorSpace),he=T.colorSpace===Is?null:bt.getPrimaries(T.colorSpace),ge=T.colorSpace===Is||De===he?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Oe=T.isCompressedTexture||T.image[0].isCompressedTexture,q=T.image[0]&&T.image[0].isDataTexture,pe=[];for(let He=0;He<6;He++){if(!Oe&&!q)pe[He]=y(T.image[He],!0,s.maxCubemapSize);else pe[He]=q?T.image[He].image:T.image[He];pe[He]=it(T,pe[He])}let ue=pe[0],Ae=r.convert(T.format,T.colorSpace),Ie=r.convert(T.type),ke=E(T.internalFormat,Ae,Ie,T.normalized,T.colorSpace),tt=T.isVideoTexture!==!0,Qe=Pe.__version===void 0||Me===!0,Ge=xe.dataReady,nt=M(T,ue);X(e.TEXTURE_CUBE_MAP,T);let ut;if(T.isDepthTexture){if(ke=b(T.format===es,T.type),Qe)if(tt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ke,ue.width,ue.height);else for(let He=0;He<6;He++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,ke,ue.width,ue.height,0,Ae,Ie,null)}else if(Oe){if(tt&&Qe)n.texStorage2D(e.TEXTURE_CUBE_MAP,nt,ke,ue.width,ue.height);for(let He=0;He<6;He++){ut=pe[He].mipmaps;for(let Mt=0;Mt<ut.length;Mt++){let $t=ut[Mt];if(T.format!==Fi)if(Ae!==null)if(tt){if(Ge)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,Mt,0,0,$t.width,$t.height,Ae,$t.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,Mt,ke,$t.width,$t.height,0,$t.data);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(tt){if(Ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,Mt,0,0,$t.width,$t.height,Ae,Ie,$t.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,Mt,ke,$t.width,$t.height,0,Ae,Ie,$t.data)}}}else{if(ut=T.mipmaps,tt&&Qe){if(ut.length>0)nt++;let He=Ht(pe[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,nt,ke,He.width,He.height)}for(let He=0;He<6;He++)if(q){if(tt){if(Ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,pe[He].width,pe[He].height,Ae,Ie,pe[He].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,ke,pe[He].width,pe[He].height,0,Ae,Ie,pe[He].data);for(let Mt=0;Mt<ut.length;Mt++){let kn=ut[Mt].image[He].image;if(tt){if(Ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,Mt+1,0,0,kn.width,kn.height,Ae,Ie,kn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,Mt+1,ke,kn.width,kn.height,0,Ae,Ie,kn.data)}}else{if(tt){if(Ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,Ae,Ie,pe[He])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,ke,Ae,Ie,pe[He]);for(let Mt=0;Mt<ut.length;Mt++){let $t=ut[Mt];if(tt){if(Ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,Mt+1,0,0,Ae,Ie,$t.image[He])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,Mt+1,ke,Ae,Ie,$t.image[He])}}}if(v(T)&&T.mipmapsAutoUpdate===!0)_(e.TEXTURE_CUBE_MAP);if(Pe.__version=xe.version,T.onUpdate)T.onUpdate(T)}N.__version=T.version}function me(N,T,ie,Me,xe,Pe){let De=r.convert(ie.format,ie.colorSpace),he=r.convert(ie.type),ge=E(ie.internalFormat,De,he,ie.normalized,ie.colorSpace),Oe=i.get(T),q=i.get(ie);if(q.__renderTarget=T,!Oe.__hasExternalTextures){let pe=Math.max(1,T.width>>Pe),ue=Math.max(1,T.height>>Pe);if(xe===e.TEXTURE_3D||xe===e.TEXTURE_2D_ARRAY)n.texImage3D(xe,Pe,ge,pe,ue,T.depth,0,De,he,null);else n.texImage2D(xe,Pe,ge,pe,ue,0,De,he,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,N),ot(T))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Me,xe,q.__webglTexture,0,Te(T));else if(xe===e.TEXTURE_2D||xe>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,Me,xe,q.__webglTexture,Pe);n.bindFramebuffer(e.FRAMEBUFFER,null)}function re(N,T,ie){if(e.bindRenderbuffer(e.RENDERBUFFER,N),T.depthBuffer){let Me=T.depthTexture,xe=Me&&Me.isDepthTexture?Me.type:null,Pe=b(T.stencilBuffer,xe),De=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(ot(T))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(T),Pe,T.width,T.height);else if(ie)e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(T),Pe,T.width,T.height);else e.renderbufferStorage(e.RENDERBUFFER,Pe,T.width,T.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,De,e.RENDERBUFFER,N)}else{let Me=T.textures;for(let xe=0;xe<Me.length;xe++){let Pe=Me[xe],De=r.convert(Pe.format,Pe.colorSpace),he=r.convert(Pe.type),ge=E(Pe.internalFormat,De,he,Pe.normalized,Pe.colorSpace);if(ot(T))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(T),ge,T.width,T.height);else if(ie)e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(T),ge,T.width,T.height);else e.renderbufferStorage(e.RENDERBUFFER,ge,T.width,T.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(N,T,ie){let Me=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xe=i.get(T.depthTexture);xe.__renderTarget=T;let Pe=Me?T.depthTexture.image[0]:T.depthTexture.image;if(!xe.__webglTexture||Pe.width!==T.width||Pe.height!==T.height)Pe.width=T.width,Pe.height=T.height,T.depthTexture.needsUpdate=!0;if(Me)_e(T.depthTexture,0);else ve(T.depthTexture,0);let De=xe.__webglTexture,he=Te(T),ge=Me?e.TEXTURE_CUBE_MAP_POSITIVE_X+ie:e.TEXTURE_2D,Oe=T.depthTexture.format===es?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(T.depthTexture.format===vr)if(ot(T))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Oe,ge,De,0,he);else e.framebufferTexture2D(e.FRAMEBUFFER,Oe,ge,De,0);else if(T.depthTexture.format===es)if(ot(T))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Oe,ge,De,0,he);else e.framebufferTexture2D(e.FRAMEBUFFER,Oe,ge,De,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function be(N){let T=i.get(N),ie=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let Me=N.depthTexture;if(T.__depthDisposeCallback)T.__depthDisposeCallback();if(Me){let xe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Me.removeEventListener("dispose",xe)};Me.addEventListener("dispose",xe),T.__depthDisposeCallback=xe}T.__boundDepthTexture=Me}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(ie)for(let Me=0;Me<6;Me++)ye(T.__webglFramebuffer[Me],N,Me);else if(N.texture.mipmaps.length>0)ye(T.__webglFramebuffer[0],N,0);else ye(T.__webglFramebuffer,N,0);else if(ie){T.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(n.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[Me]),T.__webglDepthbuffer[Me]===void 0)T.__webglDepthbuffer[Me]=e.createRenderbuffer(),re(T.__webglDepthbuffer[Me],N,!1);else{let xe=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Pe=T.__webglDepthbuffer[Me];e.bindRenderbuffer(e.RENDERBUFFER,Pe),e.framebufferRenderbuffer(e.FRAMEBUFFER,xe,e.RENDERBUFFER,Pe)}}else{if(N.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer);if(T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=e.createRenderbuffer(),re(T.__webglDepthbuffer,N,!1);else{let xe=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Pe=T.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Pe),e.framebufferRenderbuffer(e.FRAMEBUFFER,xe,e.RENDERBUFFER,Pe)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ue(N,T,ie){let Me=i.get(N);if(T!==void 0)me(Me.__webglFramebuffer,N,N.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(ie!==void 0)be(N)}function L(N){let T=N.texture,ie=i.get(N),Me=i.get(T);N.addEventListener("dispose",k),P(N);let xe=N.textures,Pe=N.isWebGLCubeRenderTarget===!0,De=xe.length>1;if(!De){if(Me.__webglTexture===void 0)Me.__webglTexture=e.createTexture();Me.__version=T.version,a.memory.textures++}if(Pe){ie.__webglFramebuffer=[];for(let he=0;he<6;he++)if(T.mipmaps.length>0){ie.__webglFramebuffer[he]=[];for(let ge=0;ge<T.mipmaps.length;ge++)ie.__webglFramebuffer[he][ge]=e.createFramebuffer()}else ie.__webglFramebuffer[he]=e.createFramebuffer()}else{if(T.mipmaps.length>0){ie.__webglFramebuffer=[];for(let he=0;he<T.mipmaps.length;he++)ie.__webglFramebuffer[he]=e.createFramebuffer()}else ie.__webglFramebuffer=e.createFramebuffer();if(De)for(let he=0,ge=xe.length;he<ge;he++){let Oe=i.get(xe[he]);if(Oe.__webglTexture===void 0)Oe.__webglTexture=e.createTexture(),a.memory.textures++}if(N.samples>0&&ot(N)===!1){ie.__webglMultisampledFramebuffer=e.createFramebuffer(),ie.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let he=0;he<xe.length;he++){let ge=xe[he];ie.__webglColorRenderbuffer[he]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,ie.__webglColorRenderbuffer[he]);let Oe=r.convert(ge.format,ge.colorSpace),q=r.convert(ge.type),pe=E(ge.internalFormat,Oe,q,ge.normalized,ge.colorSpace,N.isXRRenderTarget===!0),ue=Te(N);e.renderbufferStorageMultisample(e.RENDERBUFFER,ue,pe,N.width,N.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+he,e.RENDERBUFFER,ie.__webglColorRenderbuffer[he])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),N.depthBuffer)ie.__webglDepthRenderbuffer=e.createRenderbuffer(),re(ie.__webglDepthRenderbuffer,N,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Pe){n.bindTexture(e.TEXTURE_CUBE_MAP,Me.__webglTexture),X(e.TEXTURE_CUBE_MAP,T);for(let he=0;he<6;he++)if(T.mipmaps.length>0)for(let ge=0;ge<T.mipmaps.length;ge++)me(ie.__webglFramebuffer[he][ge],N,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+he,ge);else me(ie.__webglFramebuffer[he],N,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);if(v(T))_(e.TEXTURE_CUBE_MAP);else if(T.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1);n.unbindTexture()}else if(De){for(let he=0,ge=xe.length;he<ge;he++){let Oe=xe[he],q=i.get(Oe),pe=e.TEXTURE_2D;if(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)pe=N.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(pe,q.__webglTexture),X(pe,Oe),me(ie.__webglFramebuffer,N,Oe,e.COLOR_ATTACHMENT0+he,pe,0),v(Oe))_(pe)}n.unbindTexture()}else{let he=e.TEXTURE_2D;if(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)he=N.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(he,Me.__webglTexture),X(he,T),T.mipmaps.length>0)for(let ge=0;ge<T.mipmaps.length;ge++)me(ie.__webglFramebuffer[ge],N,T,e.COLOR_ATTACHMENT0,he,ge);else me(ie.__webglFramebuffer,N,T,e.COLOR_ATTACHMENT0,he,0);if(v(T))_(he);else if(T.mipmaps.length>0)e.texParameteri(he,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1);n.unbindTexture()}if(N.depthBuffer)be(N)}function Le(N){let T=N.textures;for(let ie=0,Me=T.length;ie<Me;ie++){let xe=T[ie];if(v(xe)&&xe.mipmapsAutoUpdate===!0){let Pe=S(N),De=i.get(xe).__webglTexture;n.bindTexture(Pe,De),_(Pe),n.unbindTexture()}}}let we=[];function at(N){if(N.samples>0){if(ot(N)===!1){let{textures:T,width:ie,height:Me}=N,xe=e.COLOR_BUFFER_BIT,Pe=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,De=i.get(N),he=T.length>1;if(he)for(let Oe=0;Oe<T.length;Oe++)n.bindFramebuffer(e.FRAMEBUFFER,De.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,De.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Oe=0;Oe<T.length;Oe++){if(N.resolveDepthBuffer){if(N.depthBuffer)xe|=e.DEPTH_BUFFER_BIT;if(N.stencilBuffer&&N.resolveStencilBuffer)xe|=e.STENCIL_BUFFER_BIT}if(he){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,De.__webglColorRenderbuffer[Oe]);let q=i.get(T[Oe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,q,0)}if(e.blitFramebuffer(0,0,ie,Me,0,0,ie,Me,xe,e.NEAREST),c===!0){if(we.length=0,we.push(e.COLOR_ATTACHMENT0+Oe),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1)we.push(Pe);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),he)for(let Oe=0;Oe<T.length;Oe++){n.bindFramebuffer(e.FRAMEBUFFER,De.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.RENDERBUFFER,De.__webglColorRenderbuffer[Oe]);let q=i.get(T[Oe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,De.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.TEXTURE_2D,q,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let T=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[T])}}}function Te(N){return Math.min(s.maxSamples,N.samples)}function ot(N){let T=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Xe(N){let T=a.render.frame;if(u.get(N)!==T)u.set(N,T),N.update()}function it(N,T){let{colorSpace:ie,format:Me,type:xe}=N;if(N.isCompressedTexture===!0||N.isVideoTexture===!0)return T;if(ie!==Nn&&ie!==Is)if(bt.getTransfer(ie)===Dt){if(Me!==Fi||xe!==ei)et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else lt("WebGLTextures: Unsupported texture color space:",ie);return T}function Ht(N){if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement)l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height;else if(typeof VideoFrame<"u"&&N instanceof VideoFrame)l.width=N.displayWidth,l.height=N.displayHeight;else l.width=N.width,l.height=N.height;return l}this.allocateTextureUnit=K,this.resetTextureUnits=z,this.getTextureUnits=Z,this.setTextureUnits=ce,this.setTexture2D=ve,this.setTexture2DArray=Se,this.setTexture3D=Ce,this.setTextureCube=_e,this.rebindTextures=Ue,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ot,this.dispose=I}function o1(e,t){function n(i,s=Is){let r,a=bt.getTransfer(s);if(i===ei)return e.UNSIGNED_BYTE;if(i===Nl)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Dl)return e.UNSIGNED_SHORT_5_5_5_1;if(i===yf)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Mf)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===_f)return e.BYTE;if(i===vf)return e.SHORT;if(i===Sa)return e.UNSIGNED_SHORT;if(i===Ll)return e.INT;if(i===Qi)return e.UNSIGNED_INT;if(i===Di)return e.FLOAT;if(i===hi)return e.HALF_FLOAT;if(i===Sf)return e.ALPHA;if(i===wf)return e.RGB;if(i===Fi)return e.RGBA;if(i===vr)return e.DEPTH_COMPONENT;if(i===es)return e.DEPTH_STENCIL;if(i===Tf)return e.RED;if(i===Fl)return e.RED_INTEGER;if(i===Ps)return e.RG;if(i===Ul)return e.RG_INTEGER;if(i===Ol)return e.RGBA_INTEGER;if(i===qo||i===Xo||i===jo||i===Ko)if(a===Dt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kl||i===Bl||i===zl||i===Gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hl||i===Wl||i===Vl||i===ql||i===Xl||i===Yo||i===jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hl||i===Wl)return a===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ql)return r.COMPRESSED_R11_EAC;if(i===Xl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Yo)return r.COMPRESSED_RG11_EAC;if(i===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Kl||i===Yl||i===Jl||i===Zl||i===$l||i===Ql||i===eh||i===th||i===nh||i===ih||i===sh||i===rh||i===ah||i===oh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$l)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ql)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===eh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===th)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ih)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ah)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ch||i===lh||i===hh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ch)return a===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uh||i===dh||i===Jo||i===fh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===uh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Cs)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var c1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l1=`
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

}`;class Dp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hc(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Ut({vertexShader:c1,fragmentShader:l1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Ui(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fp extends di{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,c=null,l=null,u=null,d=null,h=null,m=null,g=typeof XRWebGLBinding<"u",x=new Dp,f={},p=t.getContextAttributes(),y=null,v=null,_=[],S=[],E=new Ee,b=null,M=null,P=new ln;P.viewport=new It;let O=new ln;O.viewport=new It;let D=[P,O],k=new Xh,F=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let se=_[K];if(se===void 0)se=new Aa,_[K]=se;return se.getTargetRaySpace()},this.getControllerGrip=function(K){let se=_[K];if(se===void 0)se=new Aa,_[K]=se;return se.getGripSpace()},this.getHand=function(K){let se=_[K];if(se===void 0)se=new Aa,_[K]=se;return se.getHandSpace()};function I(K){let se=S.indexOf(K.inputSource);if(se===-1)return;let ve=_[se];if(ve!==void 0)ve.update(K.inputSource,K.frame,c||r),ve.dispatchEvent({type:K.type,data:K.inputSource})}function R(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",R),i.removeEventListener("inputsourceschange",C);for(let K=0;K<_.length;K++){let se=S[K];if(se===null)continue;S[K]=null,_[K].disconnect(se)}F=null,A=null,x.reset();for(let K in f)delete f[K];if(e.setRenderTarget(y),h=null,d=null,u=null,i=null,v=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(E.width,E.height,!1),M!==null){let K=M.camera;K.fov=M.fov,K.zoom=M.zoom,K.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){if(s=K,n.isPresenting===!0)et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){if(a=K,n.isPresenting===!0)et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){if(u===null&&g)u=new XRWebGLBinding(i,t);return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",R),i.addEventListener("inputsourceschange",C),p.xrCompatible!==!0)await t.makeXRCompatible();if(b=e.getPixelRatio(),e.getSize(E),!(g&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ve={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,ve),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new zn(h.framebufferWidth,h.framebufferHeight,{format:Fi,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ve=null,Se=null,Ce=null;if(p.depth)Ce=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=p.stencil?es:vr,Se=p.stencil?Cs:Qi;let _e={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(_e),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new zn(d.textureWidth,d.textureHeight,{format:Fi,type:ei,depthTexture:new ns(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await i.requestReferenceSpace(a),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function C(K){for(let se=0;se<K.removed.length;se++){let ve=K.removed[se],Se=S.indexOf(ve);if(Se>=0)S[Se]=null,_[Se].disconnect(ve)}for(let se=0;se<K.added.length;se++){let ve=K.added[se],Se=S.indexOf(ve);if(Se===-1){for(let _e=0;_e<_.length;_e++)if(_e>=S.length){S.push(ve),Se=_e;break}else if(S[_e]===null){S[_e]=ve,Se=_e;break}if(Se===-1)break}let Ce=_[Se];if(Ce)Ce.connect(ve)}}function Y(K,se){if(se===null)K.matrixWorld.copy(K.matrix);else K.matrixWorld.multiplyMatrices(se.matrixWorld,K.matrix);K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let{near:se,far:ve}=K;if(x.texture!==null){if(x.depthNear>0)se=x.depthNear;if(x.depthFar>0)ve=x.depthFar}if(k.near=O.near=P.near=se,k.far=O.far=P.far=ve,F!==k.near||A!==k.far)i.updateRenderState({depthNear:k.near,depthFar:k.far}),F=k.near,A=k.far;k.layers.mask=K.layers.mask|6,P.layers.mask=k.layers.mask&-5,O.layers.mask=k.layers.mask&-3;let Se=K.parent,Ce=k.cameras;Y(k,Se);for(let _e=0;_e<Ce.length;_e++)Y(Ce[_e],Se);if(k.projectionMatrix.copy(P.projectionMatrix),k.projectionMatrixInverse.copy(P.projectionMatrixInverse),M===null&&K.isPerspectiveCamera)M={camera:K,fov:K.fov,zoom:K.zoom};B(K,k,Se)};function B(K,se,ve){if(ve===null)K.matrix.copy(se.matrixWorld);else K.matrix.copy(ve.matrixWorld),K.matrix.invert(),K.matrix.multiply(se.matrixWorld);if(K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(se.projectionMatrix),K.projectionMatrixInverse.copy(se.projectionMatrixInverse),K.isPerspectiveCamera)K.fov=Ts*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1}this.getCamera=function(){return k},this.getFoveation=function(){if(d===null&&h===null)return;return o},this.setFoveation=function(K){if(o=K,d!==null)d.fixedFoveation=K;if(h!==null&&h.fixedFoveation!==void 0)h.fixedFoveation=K},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(k)},this.getCameraTexture=function(K){return f[K]};let z=null;function Z(K,se){if(l=se.getViewerPose(c||r),m=se,l!==null){let ve=l.views;if(h!==null)e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v);let Se=!1;if(ve.length!==k.cameras.length)k.cameras.length=0,Se=!0;for(let Je=0;Je<ve.length;Je++){let W=ve[Je],X=null;if(h!==null)X=h.getViewport(W);else{let G=u.getViewSubImage(d,W);if(X=G.viewport,Je===0)e.setRenderTargetTextures(v,G.colorTexture,G.depthStencilTexture),e.setRenderTarget(v)}let U=D[Je];if(U===void 0)U=new ln,U.layers.enable(Je),U.viewport=new It,D[Je]=U;if(U.matrix.fromArray(W.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(W.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(X.x,X.y,X.width,X.height),Je===0)k.matrix.copy(U.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale);if(Se===!0)k.cameras.push(U)}let Ce=i.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let Je=u.getDepthInformation(ve[0]);if(Je&&Je.isValid&&Je.texture)x.init(Je,i.renderState)}if(Ce&&Ce.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let Je=0;Je<ve.length;Je++){let W=ve[Je].camera;if(W){let X=f[W];if(!X)X=new hc,f[W]=X;let U=u.getCameraImage(W);X.sourceTexture=U}}}}for(let ve=0;ve<_.length;ve++){let Se=S[ve],Ce=_[ve];if(Se!==null&&Ce!==void 0)Ce.update(Se,se,c||r)}if(z)z(K,se);if(se.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:se});m=null}let ce=new _p;ce.setAnimationLoop(Z),this.setAnimationLoop=function(K){z=K},this.dispose=function(){}}}var h1=new rt,Up=new ht;Up.set(-1,0,0,0,1,0,0,0,1);function u1(e,t){function n(f,p){if(f.matrixAutoUpdate===!0)f.updateMatrix();p.value.copy(f.matrix)}function i(f,p){if(p.color.getRGB(f.fogColor.value,Uh(e)),p.isFog)f.fogNear.value=p.near,f.fogFar.value=p.far;else if(p.isFogExp2)f.fogDensity.value=p.density}function s(f,p,y,v,_){if(p.isNodeMaterial)p.uniformsNeedUpdate=!1;else if(p.isMeshBasicMaterial)r(f,p);else if(p.isMeshLambertMaterial){if(r(f,p),p.envMap)f.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshToonMaterial)r(f,p),d(f,p);else if(p.isMeshPhongMaterial){if(r(f,p),u(f,p),p.envMap)f.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshStandardMaterial){if(r(f,p),h(f,p),p.isMeshPhysicalMaterial)m(f,p,_)}else if(p.isMeshMatcapMaterial)r(f,p),g(f,p);else if(p.isMeshDepthMaterial)r(f,p);else if(p.isMeshDistanceMaterial)r(f,p),x(f,p);else if(p.isMeshNormalMaterial)r(f,p);else if(p.isLineBasicMaterial){if(a(f,p),p.isLineDashedMaterial)o(f,p)}else if(p.isPointsMaterial)c(f,p,y,v);else if(p.isSpriteMaterial)l(f,p);else if(p.isShadowMaterial)f.color.value.copy(p.color),f.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(f,p){if(f.opacity.value=p.opacity,p.color)f.diffuse.value.copy(p.color);if(p.emissive)f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.bumpMap){if(f.bumpMap.value=p.bumpMap,n(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===bn)f.bumpScale.value*=-1}if(p.normalMap){if(f.normalMap.value=p.normalMap,n(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===bn)f.normalScale.value.negate()}if(p.displacementMap)f.displacementMap.value=p.displacementMap,n(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias;if(p.emissiveMap)f.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,f.emissiveMapTransform);if(p.specularMap)f.specularMap.value=p.specularMap,n(p.specularMap,f.specularMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest;let y=t.get(p),{envMap:v,envMapRotation:_}=y;if(v){if(f.envMap.value=v,f.envMapRotation.value.setFromMatrix4(h1.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1)f.envMapRotation.value.premultiply(Up);f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio}if(p.lightMap)f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,f.lightMapTransform);if(p.aoMap)f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,f.aoMapTransform)}function a(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map)f.map.value=p.map,n(p.map,f.mapTransform)}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function c(f,p,y,v){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*y,f.scale.value=v*.5,p.map)f.map.value=p.map,n(p.map,f.uvTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function l(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function u(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function d(f,p){if(p.gradientMap)f.gradientMap.value=p.gradientMap}function h(f,p){if(f.metalness.value=p.metalness,p.metalnessMap)f.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=p.roughness,p.roughnessMap)f.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,f.roughnessMapTransform);if(p.envMap)f.envMapIntensity.value=p.envMapIntensity}function m(f,p,y){if(f.ior.value=p.ior,p.diffuseRoughness>0){if(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap)f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform)}if(p.sheen>0){if(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)f.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,f.sheenColorMapTransform);if(p.sheenRoughnessMap)f.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)f.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,f.clearcoatMapTransform);if(p.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(f.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn)f.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)f.dispersion.value=p.dispersion;if(p.retroreflectivity>0)f.retroreflectivity.value=p.retroreflectivity;if(p.iridescence>0){if(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap)f.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,f.iridescenceMapTransform);if(p.iridescenceThicknessMap)f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(p.transmission>0){if(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap)f.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=p.thickness,p.thicknessMap)f.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)f.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap)f.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,f.specularColorMapTransform);if(p.specularIntensityMap)f.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,f.specularIntensityMapTransform)}function g(f,p){if(p.matcap)f.matcap.value=p.matcap}function x(f,p){let y=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function d1(e,t,n,i){let s={},r={};function a(y,v){let _=v.program;i.uniformBlockBinding(y,_,s[y.id])}function o(y,v){let _=s[y.id];if(_===void 0)g(y),_=c(y),s[y.id]=_,y.addEventListener("dispose",f);let S=v.program;i.updateUBOMapping(y,S);let E=t.render.frame;if(r[y.id]!==E)l(y),r[y.id]=E}function c(y){let v=e.createBuffer(),{__size:_,usage:S}=y;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,_,S),e.bindBuffer(e.UNIFORM_BUFFER,null),v}function l(y){let v=s[y.id],{uniforms:_,__cache:S}=y;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let E=0,b=_.length;E<b;E++){let M=_[E];if(Array.isArray(M))for(let P=0,O=M.length;P<O;P++)u(M[P],E,P,S);else u(M,E,0,S)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(y,v,_,S){if(h(y,v,_,S)===!0){let{__offset:E,value:b}=y;if(Array.isArray(b)){let M=0;for(let P=0;P<b.length;P++){let O=b[P],D=x(O,!0);d(O,y.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,y.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,y.__data)}}function d(y,v,_){if(typeof y==="number"||typeof y==="boolean")v[_]=y;else if(y.isMatrix3)v[_]=y.elements[0],v[_+1]=y.elements[1],v[_+2]=y.elements[2],v[_+3]=0,v[_+4]=y.elements[3],v[_+5]=y.elements[4],v[_+6]=y.elements[5],v[_+7]=0,v[_+8]=y.elements[6],v[_+9]=y.elements[7],v[_+10]=y.elements[8],v[_+11]=0;else if(ArrayBuffer.isView(y))v.set(y.subarray(0,v.length-_),_);else y.toArray(v,_)}function h(y,v,_,S){let E=y.value,b=v+"_"+_;if(Array.isArray(E)){if(S[b]===void 0)S[b]=[];let M=S[b],P=!1;for(let O=0;O<E.length;O++)if(m(E[O],M,O)===!0)P=!0;return P}return m(E,S,b)}function m(y,v,_){if(v[_]===void 0){if(typeof y==="number"||typeof y==="boolean")v[_]=y;else if(ArrayBuffer.isView(y))v[_]=y.slice();else v[_]=y.clone();return!0}else{let S=v[_];if(typeof y==="number"||typeof y==="boolean"){if(S!==y)return v[_]=y,!0}else if(ArrayBuffer.isView(y))return!0;else if(S.equals(y)===!1)return S.copy(y),!0}return!1}function g(y){let v=y.uniforms,_=0,S=16;for(let b=0,M=v.length;b<M;b++){let P=Array.isArray(v[b])?v[b]:[v[b]];for(let O=0,D=P.length;O<D;O++){let k=P[O],F=Array.isArray(k.value)?k.value:[k.value],A=Array.isArray(v[b])||Array.isArray(k.value),I=_;for(let C=0,Y=F.length;C<Y;C++){let B=F[C],z=x(B,A),Z=_%S,ce=Z%z.boundary,K=Z+ce;if(_+=ce,K!==0&&S-K<z.storage)_+=S-K;if(C===0)I=_;_+=z.storage}let R=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new R((_-I)/Float32Array.BYTES_PER_ELEMENT),k.__offset=I}}let E=_%S;if(E>0)_+=S-E;return y.__size=_,y.__cache={},this}function x(y,v){let _={boundary:0,storage:0};if(typeof y==="number"||typeof y==="boolean")_.boundary=4,_.storage=4;else if(y.isVector2)_.boundary=8,_.storage=8;else if(y.isVector3||y.isColor)_.boundary=16,_.storage=12;else if(y.isVector4)_.boundary=16,_.storage=16;else if(y.isMatrix3)_.boundary=16,_.storage=48;else if(y.isMatrix4)_.boundary=16,_.storage=64;else if(y.isTexture)et("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(y))_.boundary=16,_.storage=y.byteLength;else et("WebGLRenderer: Unsupported uniform value type.",y);if(v===!0)_.boundary=16,_.storage=Math.ceil(_.storage/16)*16;return _}function f(y){let v=y.target;v.removeEventListener("dispose",f),e.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)e.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var f1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function p1(){if(mi===null)mi=new Ca(f1,16,16,Ps,hi),mi.name="DFG_LUT",mi.minFilter=xn,mi.magFilter=xn,mi.wrapS=xr,mi.wrapT=xr,mi.generateMipmaps=!1,mi.needsUpdate=!0;return mi}class tu{constructor(e={}){let{canvas:t=Lf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:h=ei}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let g=h,x=new Set([Ol,Ul,Fl]),f=new Set([ei,Qi,Sa,Cs,Nl,Dl]),p=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},_=null,S=null,E=[],b=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,O=!1,D=null,k=null,F=null,A=null;this._outputColorSpace=ui;let I=0,R=0,C=null,Y=-1,B=null,z=new It,Z=new It,ce=null,K=new Ye(0),se=0,{width:ve,height:Se}=t,Ce=1,_e=null,$e=null,Je=new It(0,0,ve,Se),W=new It(0,0,ve,Se),X=!1,U=new Ni,G=new sc,j=!1,ne=!1,le=new rt,me=new V,re=new It,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Ue(){return C===null?Ce:1}let L=n;function Le(w,H){return t.getContext(w,H)}let we,at,Te,ot,Xe,it,Ht,N,T,ie,Me,xe,Pe,De,he,ge,Oe,q,pe,ue,Ae,Ie,ke;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${kd}`);if(t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",ut,!1),L===null){if(L=Le("webgl2",w),L===null)if(Le("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(w){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",ut,!1),lt("WebGLRenderer: "+w.message),w}function tt(){if(we=new T_(L),we.init(),Ae=new o1(L,we),at=new p_(L,we,e,Ae),Te=new r1(L,we),at.reversedDepthBuffer&&d)Te.buffers.depth.setReversed(!0);k=L.createFramebuffer(),F=L.createFramebuffer(),A=L.createFramebuffer(),ot=new R_(L),Xe=new qv,it=new a1(L,we,Te,Xe,at,Ae,ot),Ht=new w_(P),N=new P0(L),Ie=new d_(L,N),T=new A_(L,N,ot,Ie),ie=new P_(L,T,N,Ie,ot),q=new C_(L,at,it),he=new m_(Xe),Me=new Vv(P,Ht,we,at,Ie,he),xe=new u1(P,Xe),Pe=new jv,De=new Qv(we),Oe=new u_(P,Ht,Te,ie,m,o),ge=new s1(P,ie,at),ke=new d1(L,ot,at,Te),pe=new f_(L,we,ot),ue=new E_(L,we,ot),ot.programs=Me.programs,P.capabilities=at,P.extensions=we,P.properties=Xe,P.renderLists=Pe,P.shadowMap=ge,P.state=Te,P.info=ot}if(g!==ei)M=new L_(g,t.width,t.height,a,i,s);let Qe=new Fp(P,L);this.xr=Qe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=we.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=we.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(w){if(w===void 0)return;Ce=w,this.setSize(ve,Se,!1)},this.getSize=function(w){return w.set(ve,Se)},this.setSize=function(w,H,oe=!0){if(Qe.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}if(ve=w,Se=H,t.width=Math.floor(w*Ce),t.height=Math.floor(H*Ce),oe===!0)t.style.width=w+"px",t.style.height=H+"px";if(M!==null)M.setSize(t.width,t.height);this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(ve*Ce,Se*Ce).floor()},this.setDrawingBufferSize=function(w,H,oe){ve=w,Se=H,Ce=oe,t.width=Math.floor(w*oe),t.height=Math.floor(H*oe),this.setViewport(0,0,w,H)},this.setEffects=function(w){if(g===ei){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let H=0;H<w.length;H++)if(w[H].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(z)},this.getViewport=function(w){return w.copy(Je)},this.setViewport=function(w,H,oe,ee){if(w.isVector4)Je.set(w.x,w.y,w.z,w.w);else Je.set(w,H,oe,ee);Te.viewport(z.copy(Je).multiplyScalar(Ue()).round())},this.getScissor=function(w){return w.copy(W)},this.setScissor=function(w,H,oe,ee){if(w.isVector4)W.set(w.x,w.y,w.z,w.w);else W.set(w,H,oe,ee);Te.scissor(Z.copy(W).multiplyScalar(Ue()).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(w){Te.setScissorTest(X=w)},this.setOpaqueSort=function(w){_e=w},this.setTransparentSort=function(w){$e=w},this.getClearColor=function(w){return w.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,oe=!0){let ee=0;if(w){let te=!1;if(C!==null){let Ne=C.texture.format;te=x.has(Ne)}if(te){let Ne=C.texture.type,qe=f.has(Ne),Fe=Oe.getClearColor(),ze=Oe.getClearAlpha(),{r:Ke,g:ct,b:dt}=Fe;if(qe)p[0]=Ke,p[1]=ct,p[2]=dt,p[3]=ze,L.clearBufferuiv(L.COLOR,0,p);else y[0]=Ke,y[1]=ct,y[2]=dt,y[3]=ze,L.clearBufferiv(L.COLOR,0,y)}else ee|=L.COLOR_BUFFER_BIT}if(H)ee|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(oe)ee|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(ee!==0)L.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",ut,!1),Oe.dispose(),Pe.dispose(),De.dispose(),it.dispose(),Xe.dispose(),Ht.dispose(),ie.dispose(),T.dispose(),Ie.dispose(),ke.dispose(),Me.dispose(),Qe.dispose(),Qe.removeEventListener("sessionstart",Kr),Qe.removeEventListener("sessionend",Yr),ri.stop()};function Ge(w){w.preventDefault(),pa("WebGLRenderer: Context Lost."),O=!0}function nt(){pa("WebGLRenderer: Context Restored."),O=!1;let w=ot.autoReset,H=ge.enabled,oe=ge.autoUpdate,ee=ge.needsUpdate,te=ge.type;tt(),ot.autoReset=w,ge.enabled=H,ge.autoUpdate=oe,ge.needsUpdate=ee,ge.type=te}function ut(w){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function He(w){let H=w.target;H.removeEventListener("dispose",He),Mt(H)}function Mt(w){$t(w),Xe.remove(w)}function $t(w){let H=Xe.get(w).programs;if(H!==void 0){if(H.forEach(function(oe){Me.releaseProgram(oe)}),w.isShaderMaterial)Me.releaseShaderCache(w)}}this.renderBufferDirect=function(w,H,oe,ee,te,Ne){if(H===null)H=ye;let qe=te.isMesh&&te.matrixWorld.determinantAffine()<0,Fe=Re(w,H,oe,ee,te);Te.setMaterial(ee,qe);let ze=oe.index,Ke=1;if(ee.wireframe===!0){if(ze=T.getWireframeAttribute(oe),ze===void 0)return;Ke=2}let ct=oe.drawRange,dt=oe.attributes.position,je=ct.start*Ke,_t=(ct.start+ct.count)*Ke;if(Ne!==null)je=Math.max(je,Ne.start*Ke),_t=Math.min(_t,(Ne.start+Ne.count)*Ke);if(ze!==null)je=Math.max(je,0),_t=Math.min(_t,ze.count);else if(dt!==void 0&&dt!==null)je=Math.max(je,0),_t=Math.min(_t,dt.count);let Qt=_t-je;if(Qt<0||Qt===1/0)return;Ie.setup(te,ee,Fe,oe,ze);let Ft,Lt=pe;if(ze!==null)Ft=N.get(ze),Lt=ue,Lt.setIndex(Ft);if(te.isMesh)if(ee.wireframe===!0)Te.setLineWidth(ee.wireframeLinewidth*Ue()),Lt.setMode(L.LINES);else Lt.setMode(L.TRIANGLES);else if(te.isLine){let fn=ee.linewidth;if(fn===void 0)fn=1;if(Te.setLineWidth(fn*Ue()),te.isLineSegments)Lt.setMode(L.LINES);else if(te.isLineLoop)Lt.setMode(L.LINE_LOOP);else Lt.setMode(L.LINE_STRIP)}else if(te.isPoints)Lt.setMode(L.POINTS);else if(te.isSprite)Lt.setMode(L.TRIANGLES);if(te.isBatchedMesh)if(!we.get("WEBGL_multi_draw")){let{_multiDrawStarts:fn,_multiDrawCounts:Ze,_multiDrawCount:Sn}=te,Et=ze?N.get(ze).bytesPerElement:1,bs=Xe.get(ee).currentProgram.getUniforms();for(let pn=0;pn<Sn;pn++)bs.setValue(L,"_gl_DrawID",pn),Lt.render(fn[pn]/Et,Ze[pn])}else Lt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else if(te.isInstancedMesh)Lt.renderInstances(je,Qt,te.count);else if(oe.isInstancedBufferGeometry){let fn=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Ze=Math.min(oe.instanceCount,fn);Lt.renderInstances(je,Qt,Ze)}else Lt.render(je,Qt)};function kn(w,H,oe,ee){if(D!==null&&w.isNodeMaterial)D.setObject(ee,w);if(j===!0)he.setState(w,oe,!1);if(w.transparent===!0&&w.side===Xt&&w.forceSinglePass===!1)w.side=bn,w.needsUpdate=!0,Q(w,H,ee),w.side=$i,w.needsUpdate=!0,Q(w,H,ee),w.side=Xt;else Q(w,H,ee)}this.compile=function(w,H,oe=null){if(oe===null)oe=w;if(D!==null)D.renderStart(w,H,oe);if(S=De.get(oe),S.init(H),b.push(S),oe.traverseVisible(function(te){if(te.isLight&&te.layers.test(H.layers)){if(S.pushLight(te),te.castShadow)S.pushShadow(te)}}),w!==oe)w.traverseVisible(function(te){if(te.isLight&&te.layers.test(H.layers)){if(S.pushLight(te),te.castShadow)S.pushShadow(te)}});if(S.setupLights(),D!==null)D.updateLights(S.state.lightsArray);if(ne=this.localClippingEnabled,j=he.init(this.clippingPlanes,ne),j===!0)he.setGlobalState(this.clippingPlanes,H);if(D!==null)ge.render(S.state.shadowsArray,oe,H);let ee=new Set;if(w.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Ne=te.material;if(Ne)if(Array.isArray(Ne))for(let qe=0;qe<Ne.length;qe++){let Fe=Ne[qe];kn(Fe,oe,H,te),ee.add(Fe)}else kn(Ne,oe,H,te),ee.add(Ne)}),S=b.pop(),D!==null)D.renderEnd();return ee},this.compileAsync=function(w,H,oe=null){let ee=this.compile(w,H,oe);return new Promise((te)=>{function Ne(){if(ee.forEach(function(qe){let ze=Xe.get(qe).currentProgram;if(ze===void 0||ze.isReady())ee.delete(qe)}),ee.size===0){te(w);return}setTimeout(Ne,10)}if(we.get("KHR_parallel_shader_compile")!==null)Ne();else setTimeout(Ne,10)})};let Wi=null;function no(w){if(Wi)Wi(w)}function Kr(){ri.stop()}function Yr(){ri.start()}let ri=new _p;if(ri.setAnimationLoop(no),typeof self<"u")ri.setContext(self);this.setAnimationLoop=function(w){Wi=w,Qe.setAnimationLoop(w),w===null?ri.stop():ri.start()},Qe.addEventListener("sessionstart",Kr),Qe.addEventListener("sessionend",Yr),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(D!==null)D.renderStart(w,H);let oe=Qe.enabled===!0&&Qe.isPresenting===!0,ee=M!==null&&(C===null||oe)&&M.begin(P,C);if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(H.parent===null&&H.matrixWorldAutoUpdate===!0)H.updateMatrixWorld();if(Qe.enabled===!0&&Qe.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(Qe.cameraAutoUpdate===!0)Qe.updateCamera(H);H=Qe.getCamera()}if(w.isScene===!0)w.onBeforeRender(P,w,H,C);if(S=De.get(w,b.length),S.init(H),S.state.textureUnits=it.getTextureUnits(),b.push(S),le.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera)G.setFromArrayCamera(H);else U.setFromProjectionMatrix(le,Mh,H.reversedDepth);if(ne=this.localClippingEnabled,j=he.init(this.clippingPlanes,ne),_=Pe.get(w,E.length),_.init(),E.push(_),this.info.render.frame++,Qe.enabled===!0&&Qe.isPresenting===!0){let qe=P.xr.getDepthSensingMesh();if(qe!==null)Xn(qe,H,-1/0,P.sortObjects)}if(Xn(w,H,0,P.sortObjects),_.finish(),D!==null)D.updateLights(S.state.lightsArray);if(P.sortObjects===!0)_.sort(_e,$e);if(be=Qe.enabled===!1||Qe.isPresenting===!1||Qe.hasDepthSensing()===!1,be)Oe.addToRenderList(_,w);if(this.info.autoReset===!0)this.info.reset();if(j===!0)he.beginShadows();let te=S.state.shadowsArray;if(ge.render(te,w,H),j===!0)he.endShadows();if((ee&&M.hasRenderPass())===!1){let qe=_.opaque,Fe=_.transmissive;if(S.setupLights(),H.isArrayCamera){let ze=H.cameras;if(Fe.length>0)for(let Ke=0,ct=ze.length;Ke<ct;Ke++){let dt=ze[Ke];io(qe,Fe,w,dt)}if(be)Oe.render(w);for(let Ke=0,ct=ze.length;Ke<ct;Ke++){let dt=ze[Ke];gs(_,w,dt,dt.viewport)}}else{if(Fe.length>0)io(qe,Fe,w,H);if(be)Oe.render(w);gs(_,w,H)}}if(C!==null&&R===0)it.updateMultisampleRenderTarget(C),it.updateRenderTargetMipmap(C);if(ee)M.end(P);if(w.isScene===!0)w.onAfterRender(P,w,H);if(Ie.resetDefaultState(),Y=-1,B=null,b.pop(),b.length>0){if(S=b[b.length-1],it.setTextureUnits(S.state.textureUnits),j===!0)he.setGlobalState(P.clippingPlanes,S.state.camera)}else S=null;if(E.pop(),E.length>0)_=E[E.length-1];else _=null;if(D!==null)D.renderEnd()};function Xn(w,H,oe,ee){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)oe=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(H)}else if(w.isLight){if(S.pushLight(w),w.castShadow)S.pushShadow(w)}else if(w.isSprite){let qe=H.isArrayCamera?G:U;if(!w.frustumCulled||w.intersectsFrustum(qe)){if(ee)re.setFromMatrixPosition(w.matrixWorld).applyMatrix4(le);let Fe=ie.update(w),ze=w.material;if(ze.visible)_.push(w,Fe,ze,oe,re.z,null,H)}}else if(w.isMesh||w.isLine||w.isPoints){let qe=H.isArrayCamera?G:U;if(!w.frustumCulled||w.intersectsFrustum(qe)){let Fe=ie.update(w),ze=w.material;if(ee){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();re.copy(w.boundingSphere.center)}else{if(Fe.boundingSphere===null)Fe.computeBoundingSphere();re.copy(Fe.boundingSphere.center)}re.applyMatrix4(w.matrixWorld).applyMatrix4(le)}if(Array.isArray(ze)){let Ke=Fe.groups;for(let ct=0,dt=Ke.length;ct<dt;ct++){let je=Ke[ct],_t=ze[je.materialIndex];if(_t&&_t.visible)_.push(w,Fe,_t,oe,re.z,je,H)}}else if(ze.visible)_.push(w,Fe,ze,oe,re.z,null,H)}}}let Ne=w.children;for(let qe=0,Fe=Ne.length;qe<Fe;qe++)Xn(Ne[qe],H,oe,ee)}function gs(w,H,oe,ee){let{opaque:te,transmissive:Ne,transparent:qe}=w;if(S.setupLightsView(oe),j===!0)he.setGlobalState(P.clippingPlanes,oe);if(ee)Te.viewport(z.copy(ee));if(te.length>0)wi(te,H,oe);if(Ne.length>0)wi(Ne,H,oe);if(qe.length>0)wi(qe,H,oe);Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function io(w,H,oe,ee){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ee.id]===void 0){let je=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ee.id]=new zn(1,1,{generateMipmaps:!0,type:je?hi:ei,minFilter:Qn,samples:Math.max(4,at.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Ne=S.state.transmissionRenderTarget[ee.id],qe=ee.viewport||z;Ne.setSize(qe.z*P.transmissionResolutionScale,qe.w*P.transmissionResolutionScale);let Fe=P.getRenderTarget(),ze=P.getActiveCubeFace(),Ke=P.getActiveMipmapLevel();if(P.setRenderTarget(Ne),P.getClearColor(K),se=P.getClearAlpha(),se<1)P.setClearColor(16777215,.5);if(P.clear(),be)Oe.render(oe);let ct=P.toneMapping;P.toneMapping=li;let dt=ee.viewport;if(ee.viewport!==void 0)ee.viewport=void 0;if(S.setupLightsView(ee),j===!0)he.setGlobalState(P.clippingPlanes,ee);if(wi(w,oe,ee),it.updateMultisampleRenderTarget(Ne),it.updateRenderTargetMipmap(Ne),we.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let _t=0,Qt=H.length;_t<Qt;_t++){let Ft=H[_t],{object:Lt,geometry:fn,material:Ze,group:Sn}=Ft;if(Ze.side===Xt&&Lt.layers.test(ee.layers)){let Et=Ze.side;Ze.side=bn,Ze.needsUpdate=!0,Vs(Lt,oe,ee,fn,Ze,Sn),Ze.side=Et,Ze.needsUpdate=!0,je=!0}}if(je===!0)it.updateMultisampleRenderTarget(Ne),it.updateRenderTargetMipmap(Ne)}if(P.setRenderTarget(Fe,ze,Ke),P.setClearColor(K,se),dt!==void 0)ee.viewport=dt;P.toneMapping=ct}function wi(w,H,oe){let ee=H.isScene===!0?H.overrideMaterial:null;for(let te=0,Ne=w.length;te<Ne;te++){let qe=w[te],{object:Fe,geometry:ze,group:Ke}=qe,ct=qe.material;if(ct.allowOverride===!0&&ee!==null)ct=ee;if(Fe.layers.test(oe.layers))Vs(Fe,H,oe,ze,ct,Ke)}}function Vs(w,H,oe,ee,te,Ne){if(D!==null&&te.isNodeMaterial)D.setObject(w,te);if(w.onBeforeRender(P,H,oe,ee,te,Ne),w.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),te.onBeforeRender(P,H,oe,ee,w,Ne),te.transparent===!0&&te.side===Xt&&te.forceSinglePass===!1)te.side=bn,te.needsUpdate=!0,P.renderBufferDirect(oe,H,ee,te,w,Ne),te.side=$i,te.needsUpdate=!0,P.renderBufferDirect(oe,H,ee,te,w,Ne),te.side=Xt;else P.renderBufferDirect(oe,H,ee,te,w,Ne);w.onAfterRender(P,H,oe,ee,te,Ne)}function so(w){let H=0;for(let oe of w)if(oe.texture!==null)H++;return H}function Q(w,H,oe){if(H.isScene!==!0)H=ye;let ee=Xe.get(w),te=S.state.lights,Ne=S.state.shadowsArray,qe=te.state.version,Fe=Me.getParameters(w,te.state,Ne,H,oe,S.state.lightProbeGridArray),ze=Me.getProgramCacheKey(Fe),Ke=ee.programs;ee.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?H.environment:null,ee.fog=H.fog;let ct=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;if(ee.envMap=Ht.get(w.envMap||ee.environment,ct),ee.envMapRotation=ee.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,Ke===void 0)w.addEventListener("dispose",He),Ke=new Map,ee.programs=Ke,ee.programVariants=new Map;let dt=Ke.get(ze);if(dt!==void 0){if(ee.currentProgram===dt&&ee.lightsStateVersion===qe)return fe(w,Fe),dt}else{if(Fe.uniforms=Me.getUniforms(w),D!==null&&w.isNodeMaterial)D.build(w,oe,Fe);w.onBeforeCompile(Fe,P),dt=Me.acquireProgram(Fe,ze),Ke.set(ze,dt),ee.uniforms=Fe.uniforms}let je=ee.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)je.clippingPlanes=he.uniform;if(fe(w,Fe),ee.needsLights=st(w),ee.lightsStateVersion=qe,ee.needsLights)je.ambientLightColor.value=te.state.ambient,je.lightProbe.value=te.state.probe,je.sunLights.value=te.state.sun,je.sunLightShadows.value=te.state.sunShadow,je.directionalLights.value=te.state.directional,je.directionalLightShadows.value=te.state.directionalShadow,je.spotLights.value=te.state.spot,je.spotLightShadows.value=te.state.spotShadow,je.rectAreaLights.value=te.state.rectArea,je.ltc_1.value=te.state.rectAreaLTC1,je.ltc_2.value=te.state.rectAreaLTC2,je.pointLights.value=te.state.point,je.pointLightShadows.value=te.state.pointShadow,je.hemisphereLights.value=te.state.hemi,je.sunShadowMatrix.value=te.state.sunShadowMatrix,je.sunShadowCascade.value=te.state.sunShadowCascade,je.directionalShadowMatrix.value=te.state.directionalShadowMatrix,je.spotLightMatrix.value=te.state.spotLightMatrix,je.spotLightMap.value=te.state.spotLightMap,je.pointShadowMatrix.value=te.state.pointShadowMatrix;return ee.numLightProbeGrids=so(S.state.lightProbeGridArray),ee.currentProgram=dt,ee.uniformsList=null,dt}function J(w,H,oe,ee,te){let Ne=Xe.get(w),qe=Ne.currentProgram.id+","+ee+","+te,Fe=Ne.programVariants.get(qe);if(Fe===void 0)Fe=Q(w,H,oe),Ne.programVariants.set(qe,Fe);else Ne.currentProgram=Fe,Ne.uniformsList=null,Ne.outputColorSpace=ee,Ne.toneMapping=te;return Fe}function ae(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=Wa.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function fe(w,H){let oe=Xe.get(w);oe.outputColorSpace=H.outputColorSpace,oe.batching=H.batching,oe.batchingColor=H.batchingColor,oe.instancing=H.instancing,oe.instancingColor=H.instancingColor,oe.instancingMorph=H.instancingMorph,oe.skinning=H.skinning,oe.morphTargets=H.morphTargets,oe.morphNormals=H.morphNormals,oe.morphColors=H.morphColors,oe.morphTargetsCount=H.morphTargetsCount,oe.numClippingPlanes=H.numClippingPlanes,oe.numIntersection=H.numClipIntersection,oe.vertexAlphas=H.vertexAlphas,oe.vertexTangents=H.vertexTangents,oe.toneMapping=H.toneMapping}function Re(w,H,oe,ee,te){if(H.isScene!==!0)H=ye;it.resetTextureUnits();let Ne=H.fog,qe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?H.environment:null,Fe=C===null?P.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:bt.workingColorSpace,ze=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Ke=Ht.get(ee.envMap||qe,ze),ct=ee.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,dt=!!oe.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),je=!!oe.morphAttributes.position,_t=!!oe.morphAttributes.normal,Qt=!!oe.morphAttributes.color,Ft=li;if(ee.toneMapped){if(C===null||C.isXRRenderTarget===!0)Ft=P.toneMapping}let Lt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,fn=Lt!==void 0?Lt.length:0,Ze=Xe.get(ee),Sn=S.state.lights;if(j===!0){if(ne===!0||w!==B){let Wt=w===B&&ee.id===Y;he.setState(ee,w,Wt)}}let Et=!1,bs=!1;if(ee.version===Ze.__version){if(Ze.needsLights&&Ze.lightsStateVersion!==Sn.state.version)Et=!0;else if(te.isBatchedMesh&&Ze.batching===!1)Et=!0;else if(!te.isBatchedMesh&&Ze.batching===!0)Et=!0;else if(te.isBatchedMesh&&Ze.batchingColor===!0&&te._colorsTexture===null)Et=!0;else if(te.isBatchedMesh&&Ze.batchingColor===!1&&te._colorsTexture!==null)Et=!0;else if(te.isInstancedMesh&&Ze.instancing===!1)Et=!0;else if(!te.isInstancedMesh&&Ze.instancing===!0)Et=!0;else if(te.isSkinnedMesh&&Ze.skinning===!1)Et=!0;else if(!te.isSkinnedMesh&&Ze.skinning===!0)Et=!0;else if(te.isInstancedMesh&&Ze.instancingColor===!0&&te.instanceColor===null)Et=!0;else if(te.isInstancedMesh&&Ze.instancingColor===!1&&te.instanceColor!==null)Et=!0;else if(te.isInstancedMesh&&Ze.instancingMorph===!0&&te.morphTexture===null)Et=!0;else if(te.isInstancedMesh&&Ze.instancingMorph===!1&&te.morphTexture!==null)Et=!0;else if(Ze.envMap!==Ke)Et=!0;else if(ee.fog===!0&&Ze.fog!==Ne)Et=!0;else if(Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==he.numPlanes||Ze.numIntersection!==he.numIntersection))Et=!0;else if(Ze.vertexAlphas!==ct)Et=!0;else if(Ze.vertexTangents!==dt)Et=!0;else if(Ze.morphTargets!==je)Et=!0;else if(Ze.morphNormals!==_t)Et=!0;else if(Ze.morphColors!==Qt)Et=!0;else if(Ze.morphTargetsCount!==fn)Et=!0;else if(Ze.numLightProbeGrids!==so(S.state.lightProbeGridArray))Et=!0;else if(Ze.outputColorSpace!==Fe||Ze.toneMapping!==Ft)bs=!0}else Et=!0,Ze.__version=ee.version;let pn=Ze.currentProgram;if(Et===!0||bs===!0){if(pn=bs===!0?J(ee,H,te,Fe,Ft):Q(ee,H,te),D&&ee.isNodeMaterial)D.onUpdateProgram(ee,pn,Ze)}let ro=!1,Vi=!1,xs=!1,St=pn.getUniforms(),un=Ze.uniforms;if(Te.useProgram(pn.program))ro=!0,Vi=!0,xs=!0;if(ee.id!==Y)Y=ee.id,Vi=!0;if(ro||B!==w){if(Te.buffers.depth.getReversed()&&w.reversedDepth!==!0)w._reversedDepth=!0,w.updateProjectionMatrix();St.setValue(L,"projectionMatrix",w.projectionMatrix),St.setValue(L,"viewMatrix",w.matrixWorldInverse);let on=St.map.cameraPosition;if(on!==void 0)on.setValue(L,me.setFromMatrixPosition(w.matrixWorld));if(at.logarithmicDepthBuffer)St.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)St.setValue(L,"isOrthographic",w.isOrthographicCamera===!0);if(B!==w)B=w,Vi=!0,xs=!0}if(Ze.needsLights){if(Sn.state.sunShadowMap.length>0)St.setValue(L,"sunShadowMap",Sn.state.sunShadowMap,it);if(Sn.state.directionalShadowMap.length>0)St.setValue(L,"directionalShadowMap",Sn.state.directionalShadowMap,it);if(Sn.state.spotShadowMap.length>0)St.setValue(L,"spotShadowMap",Sn.state.spotShadowMap,it);if(Sn.state.pointShadowMap.length>0)St.setValue(L,"pointShadowMap",Sn.state.pointShadowMap,it)}if(te.isSkinnedMesh){St.setOptional(L,te,"bindMatrix"),St.setOptional(L,te,"bindMatrixInverse");let Wt=te.skeleton;if(Wt){if(Wt.boneTexture===null)Wt.computeBoneTexture();St.setValue(L,"boneTexture",Wt.boneTexture,it)}}if(te.isBatchedMesh){if(St.setOptional(L,te,"batchingTexture"),St.setValue(L,"batchingTexture",te._matricesTexture,it),St.setOptional(L,te,"batchingIdTexture"),St.setValue(L,"batchingIdTexture",te._indirectTexture,it),St.setOptional(L,te,"batchingColorTexture"),te._colorsTexture!==null)St.setValue(L,"batchingColorTexture",te._colorsTexture,it)}let jn=oe.morphAttributes;if(jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)q.update(te,oe,pn);if(Vi||Ze.receiveShadow!==te.receiveShadow)Ze.receiveShadow=te.receiveShadow,St.setValue(L,"receiveShadow",te.receiveShadow);if((ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&H.environment!==null)un.envMapIntensity.value=H.environmentIntensity;if(un.dfgLUT!==void 0)un.dfgLUT.value=p1();if(Vi){if(St.setValue(L,"toneMappingExposure",P.toneMappingExposure),Ze.needsLights)Be(un,xs);if(Ne&&ee.fog===!0)xe.refreshFogUniforms(un,Ne);if(xe.refreshMaterialUniforms(un,ee,Ce,Se,S.state.transmissionRenderTarget[w.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let Wt=v,on=0;for(let Ti of S.state.lightProbeGridArray){if(Ti.texture===null)continue;Wt.textures[on]=Ti.texture,Wt.min[on]=Ti.boundingBox.min,Wt.max[on]=Ti.boundingBox.max,Wt.resolution[on]=Ti.resolution,on++}for(let Ti in Wt)Wt[Ti].length=on;un.probesSH.value=Wt.textures,un.probesMin.value=Wt.min,un.probesMax.value=Wt.max,un.probesResolution.value=Wt.resolution}Wa.upload(L,ae(Ze),un,it)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0)Wa.upload(L,ae(Ze),un,it),ee.uniformsNeedUpdate=!1;if(ee.isSpriteMaterial)St.setValue(L,"center",te.center);if(St.setValue(L,"modelViewMatrix",te.modelViewMatrix),St.setValue(L,"normalMatrix",te.normalMatrix),St.setValue(L,"modelMatrix",te.matrixWorld),ee.uniformsGroups!==void 0){let Wt=ee.uniformsGroups;for(let on=0,Ti=Wt.length;on<Ti;on++){let Gu=Wt[on];ke.update(Gu,pn),ke.bind(Gu,pn)}}return pn}function Be(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.sunLights.needsUpdate=H,w.sunLightShadows.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function st(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,H,oe){let ee=Xe.get(w);if(ee.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1)ee.__useRenderToTexture=!1;Xe.get(w.texture).__webglTexture=H,Xe.get(w.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:oe,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){let oe=Xe.get(w);oe.__webglFramebuffer=H,oe.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(w,H=0,oe=0){C=w,I=H,R=oe;let ee=null,te=!1,Ne=!1;if(w){let Fe=Xe.get(w);if(Fe.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(L.FRAMEBUFFER,Fe.__webglFramebuffer),z.copy(w.viewport),Z.copy(w.scissor),ce=w.scissorTest,Te.viewport(z),Te.scissor(Z),Te.setScissorTest(ce),Y=-1;return}else if(Fe.__webglFramebuffer===void 0)it.setupRenderTarget(w);else if(Fe.__hasExternalTextures)it.rebindTextures(w,Xe.get(w.texture).__webglTexture,Xe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ct=w.depthTexture;if(Fe.__boundDepthTexture!==ct){if(ct!==null&&Xe.has(ct)&&(w.width!==ct.image.width||w.height!==ct.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(w)}}let ze=w.texture;if(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)Ne=!0;let Ke=Xe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray(Ke[H]))ee=Ke[H][oe];else ee=Ke[H];te=!0}else if(w.samples>0&&it.useMultisampledRTT(w)===!1)ee=Xe.get(w).__webglMultisampledFramebuffer;else if(Array.isArray(Ke))ee=Ke[oe];else ee=Ke;z.copy(w.viewport),Z.copy(w.scissor),ce=w.scissorTest}else z.copy(Je).multiplyScalar(Ce).floor(),Z.copy(W).multiplyScalar(Ce).floor(),ce=X;if(oe!==0)ee=k;if(Te.bindFramebuffer(L.FRAMEBUFFER,ee))Te.drawBuffers(w,ee);if(Te.viewport(z),Te.scissor(Z),Te.setScissorTest(ce),te){let Fe=Xe.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,Fe.__webglTexture,oe)}else if(Ne){let Fe=H;for(let ze=0;ze<w.textures.length;ze++){let Ke=Xe.get(w.textures[ze]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ze,Ke.__webglTexture,oe,Fe)}}else if(w!==null&&oe!==0){let Fe=Xe.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Fe.__webglTexture,oe)}Y=-1};function vt(w){let H=Xe.get(w);if(H.__readFormat!==w.format||H.__readType!==w.type)H.__readFormat=w.format,H.__readType=w.type,H.__formatReadable=at.textureFormatReadable(w.format),H.__typeReadable=at.textureTypeReadable(w.type);return H}if(this.readRenderTargetPixels=function(w,H,oe,ee,te,Ne,qe,Fe=0){if(!(w&&w.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Xe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&qe!==void 0){if(ze=ze[qe],Array.isArray(ze))ze=ze[0]}if(ze){Te.bindFramebuffer(L.FRAMEBUFFER,ze);try{let Ke=w.textures[Fe],{format:ct,type:dt}=Ke;if(w.textures.length>1)L.readBuffer(L.COLOR_ATTACHMENT0+Fe);let je=vt(Ke);if(je.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(H>=0&&H<=w.width-ee&&(oe>=0&&oe<=w.height-te))L.readPixels(H,oe,ee,te,Ae.convert(ct),Ae.convert(dt),Ne)}finally{let Ke=C!==null?Xe.get(C).__webglFramebuffer:null;Te.bindFramebuffer(L.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(w,H,oe,ee,te,Ne,qe,Fe=0){if(!(w&&w.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Xe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&qe!==void 0){if(ze=ze[qe],Array.isArray(ze))ze=ze[0]}if(ze)if(H>=0&&H<=w.width-ee&&(oe>=0&&oe<=w.height-te)){Te.bindFramebuffer(L.FRAMEBUFFER,ze);let Ke=w.textures[Fe],{format:ct,type:dt}=Ke;if(w.textures.length>1)L.readBuffer(L.COLOR_ATTACHMENT0+Fe);let je=vt(Ke);if(je.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,_t),L.bufferData(L.PIXEL_PACK_BUFFER,Ne.byteLength,L.STREAM_READ),L.readPixels(H,oe,ee,te,Ae.convert(ct),Ae.convert(dt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let Qt=C!==null?Xe.get(C).__webglFramebuffer:null;Te.bindFramebuffer(L.FRAMEBUFFER,Qt);let Ft=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Df(L,Ft,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,_t),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ne),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(_t),L.deleteSync(Ft),Ne}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,H=null,oe=0){let ee=Math.pow(2,-oe),te=Math.floor(w.image.width*ee),Ne=Math.floor(w.image.height*ee),qe=H!==null?H.x:0,Fe=H!==null?H.y:0;it.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,oe,0,0,qe,Fe,te,Ne),Te.unbindTexture()},this.copyTextureToTexture=function(w,H,oe=null,ee=null,te=0,Ne=0){let qe,Fe,ze,Ke,ct,dt,je,_t,Qt,Ft=w.isCompressedTexture?w.mipmaps[Ne]:w.image;if(oe!==null)qe=oe.max.x-oe.min.x,Fe=oe.max.y-oe.min.y,ze=oe.isBox3?oe.max.z-oe.min.z:1,Ke=oe.min.x,ct=oe.min.y,dt=oe.isBox3?oe.min.z:0;else{let St=Math.pow(2,-te);if(qe=Math.floor(Ft.width*St),Fe=Math.floor(Ft.height*St),w.isDataArrayTexture)ze=Ft.depth;else if(w.isData3DTexture)ze=Math.floor(Ft.depth*St);else ze=1;Ke=0,ct=0,dt=0}if(ee!==null)je=ee.x,_t=ee.y,Qt=ee.z;else je=0,_t=0,Qt=0;let Lt=Ae.convert(H.format),fn=Ae.convert(H.type),Ze;if(H.isData3DTexture)it.setTexture3D(H,0),Ze=L.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)it.setTexture2DArray(H,0),Ze=L.TEXTURE_2D_ARRAY;else it.setTexture2D(H,0),Ze=L.TEXTURE_2D;Te.activeTexture(L.TEXTURE0),Te.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,H.flipY),Te.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Te.pixelStorei(L.UNPACK_ALIGNMENT,H.unpackAlignment);let Sn=Te.getParameter(L.UNPACK_ROW_LENGTH),Et=Te.getParameter(L.UNPACK_IMAGE_HEIGHT),bs=Te.getParameter(L.UNPACK_SKIP_PIXELS),pn=Te.getParameter(L.UNPACK_SKIP_ROWS),ro=Te.getParameter(L.UNPACK_SKIP_IMAGES);Te.pixelStorei(L.UNPACK_ROW_LENGTH,Ft.width),Te.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ft.height),Te.pixelStorei(L.UNPACK_SKIP_PIXELS,Ke),Te.pixelStorei(L.UNPACK_SKIP_ROWS,ct),Te.pixelStorei(L.UNPACK_SKIP_IMAGES,dt);let Vi=w.isDataArrayTexture||w.isData3DTexture,xs=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){let St=Xe.get(w),un=Xe.get(H),jn=Xe.get(St.__renderTarget),Wt=Xe.get(un.__renderTarget);Te.bindFramebuffer(L.READ_FRAMEBUFFER,jn.__webglFramebuffer),Te.bindFramebuffer(L.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let on=0;on<ze;on++){if(Vi)L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xe.get(w).__webglTexture,te,dt+on),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xe.get(H).__webglTexture,Ne,Qt+on);L.blitFramebuffer(Ke,ct,Ke+qe,ct+Fe,je,_t,je+qe,_t+Fe,L.DEPTH_BUFFER_BIT,L.NEAREST)}Te.bindFramebuffer(L.READ_FRAMEBUFFER,null),Te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(te!==0||w.isRenderTargetTexture||Xe.has(w)){let St=Xe.get(w),un=Xe.get(H);Te.bindFramebuffer(L.READ_FRAMEBUFFER,F),Te.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let jn=0;jn<ze;jn++){if(Vi)L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.__webglTexture,te,dt+jn);else L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,St.__webglTexture,te);if(xs)L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,un.__webglTexture,Ne,Qt+jn);else L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,un.__webglTexture,Ne);if(te!==0)L.blitFramebuffer(Ke,ct,Ke+qe,ct+Fe,je,_t,je+qe,_t+Fe,L.COLOR_BUFFER_BIT,L.NEAREST);else if(xs)L.copyTexSubImage3D(Ze,Ne,je,_t,Qt+jn,Ke,ct,qe,Fe);else L.copyTexSubImage2D(Ze,Ne,je,_t,Ke,ct,qe,Fe)}Te.bindFramebuffer(L.READ_FRAMEBUFFER,null),Te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(xs)if(w.isDataTexture||w.isData3DTexture)L.texSubImage3D(Ze,Ne,je,_t,Qt,qe,Fe,ze,Lt,fn,Ft.data);else if(H.isCompressedArrayTexture)L.compressedTexSubImage3D(Ze,Ne,je,_t,Qt,qe,Fe,ze,Lt,Ft.data);else L.texSubImage3D(Ze,Ne,je,_t,Qt,qe,Fe,ze,Lt,fn,Ft);else if(w.isDataTexture)L.texSubImage2D(L.TEXTURE_2D,Ne,je,_t,qe,Fe,Lt,fn,Ft.data);else if(w.isCompressedTexture)L.compressedTexSubImage2D(L.TEXTURE_2D,Ne,je,_t,Ft.width,Ft.height,Lt,Ft.data);else L.texSubImage2D(L.TEXTURE_2D,Ne,je,_t,qe,Fe,Lt,fn,Ft);if(Te.pixelStorei(L.UNPACK_ROW_LENGTH,Sn),Te.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Et),Te.pixelStorei(L.UNPACK_SKIP_PIXELS,bs),Te.pixelStorei(L.UNPACK_SKIP_ROWS,pn),Te.pixelStorei(L.UNPACK_SKIP_IMAGES,ro),Ne===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0)L.generateMipmap(Ze);Te.unbindTexture()},this.initRenderTarget=function(w){if(Xe.get(w).__webglFramebuffer===void 0)it.setupRenderTarget(w)},this.initTexture=function(w){if(w.isCubeTexture)it.setTextureCube(w,0);else if(w.isData3DTexture)it.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)it.setTexture2DArray(w,0);else it.setTexture2D(w,0);Te.unbindTexture()},this.resetState=function(){I=0,R=0,C=null,Te.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mh}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}}var m1={plan:[0,0,1024,768],letter:[1024,0,1024,704],mark0:[1024,704,256,256],mark1:[1280,704,256,256],mark2:[1536,704,256,256],mark3:[1792,704,256,256],post0:[0,768,256,176],back:[0,944,256,176],kraft0:[256,944,256,256],kraft1:[512,944,256,256],kyiv:[768,960,512,128],stockholm:[1280,960,768,128],hull:[768,1088,768,128],fork:[0,1216,512,400],digger:[512,1216,576,400],scrub:[1088,1216,400,400],tag0:[1488,1216,128,224],tag1:[1616,1216,128,224],tag2:[1744,1216,128,224],floor:[0,1616,1024,432],wall:[1024,1616,1024,432],craft0:[1488,1440,256,140],craft1:[1744,1440,256,140],plain:[0,1120,250,90]};function Us(e,t=1.5){let[n,i,s,r]=m1[e];return[(n+t)/2048,(i+t)/2048,(n+s-t)/2048,(i+r-t)/2048]}var{sin:Ve,cos:an,PI:tn,abs:yn,min:au,max:Lc,sqrt:g1,floor:Dr}=Math,En=2*tn,ou=(e,t=0,n=1)=>Lc(t,au(n,e)),Zt=(e,t,n)=>{let i=ou((n-e)/(t-e));return i*i*(3-2*i)},de=(e,t,n)=>new V(e,t,n),zp=`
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
 }`,Gp=`
 attribute vec2 finish;
 varying vec2 tc;varying vec3 dye,norm,point,sunward;varying vec2 skin;`;function b1(e){return new Ut({side:Xt,vertexColors:!0,alphaToCoverage:!0,uniforms:{atlas:{value:e}},fragmentShader:zp,vertexShader:Gp+`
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
 }`})}function Jt(){let e=[],t=[],n=[],i=[],s=[],r=[],a=new Ye,o=de(0,0,0),c=de(0,0,0),l=de(0,0,0);function u(h,m,g,x,f,p,y,v){return a.set(f),e.push(h.x,h.y,h.z),t.push(m.x,m.y,m.z),n.push(g,x),i.push(a.r*p,a.g*p,a.b*p),s.push(y,v),e.length/3-1}let d={net(h,m,g,{print:x="plain",colour:f=16777215,shade:p=()=>1,glow:y=0,wrap:v=[1,1]}={}){let[_,S,E,b]=Us(x),M=e.length/3,O=(D)=>{let k=D%2;return k>1?2-k:k};for(let D=0;D<=m;D++)for(let k=0;k<=h;k++){let F=k/h,A=D/m,I=g(F,A),R=ou(F,.0015,.9985),C=ou(A,.012,.988);o.copy(g(R+.0015,C)).sub(c.copy(g(R-.0015,C))),l.copy(g(R,C+.0015)).sub(c.copy(g(R,C-.0015)));let Y=o.cross(l).normalize().clone();if(u(I,Y,_+(E-_)*O(F*v[0]),S+(b-S)*O(A*v[1]),typeof f==="function"?f(F,A):f,p(F,A),y,0),D&&k){let B=M+D*(h+1)+k;r.push(B-h-2,B,B-h-1,B-h-2,B-1,B)}}return d},sheet(h,{print:m="plain",colour:g=16777215,k:x=1,glow:f=0,flat:p=0}={}){let[y,v,_,S]=Us(m),E=c.copy(h[3]).sub(h[0]).cross(o.copy(h[1]).sub(h[0])).normalize().clone(),b=[[y,v],[_,v],[_,S],[y,S]].map(([M,P],O)=>u(h[O],E,M,P,g,Array.isArray(x)?x[O]:x,f,p));return r.push(b[0],b[2],b[1],b[0],b[3],b[2]),d},fold(h,m,g=1,x=.6,f="plain"){let[p,y,v,_]=Us(f),S=de(0,1,0),E=h.map((b,M)=>u(b,S,M===1?v:p,M===2?_:y,m,g,x,1));for(let b=2;b<E.length;b++)r.push(E[0],E[b-1],E[b]);return d},slab(h,m,g,{front:x="plain",back:f=x,side:p="plain",colour:y=16777215,edge:v=16777215,at:_=de(0,0,0),r:S=au(h,m,g)*.09,turn:E=null,glow:b=0}={}){let M=(I,R,C)=>{let Y=de(I,R,C);if(E)Y.applyEuler(E);return Y.add(_)},P=h/2,O=m/2,D=g/2,k=P-S,F=O-S,A=D-S;d.sheet([M(-k,F,D),M(k,F,D),M(k,-F,D),M(-k,-F,D)],{print:x,colour:y,k:[1.06,1.06,.86,.86],glow:b}),d.sheet([M(k,F,-D),M(-k,F,-D),M(-k,-F,-D),M(k,-F,-D)],{print:f,colour:y,k:[1,1,.8,.8],glow:b}),d.sheet([M(-k,O,-A),M(k,O,-A),M(k,O,A),M(-k,O,A)],{print:p,colour:y,k:1.08}),d.sheet([M(-k,-O,A),M(k,-O,A),M(k,-O,-A),M(-k,-O,-A)],{print:p,colour:y,k:.56}),d.sheet([M(P,F,A),M(P,F,-A),M(P,-F,-A),M(P,-F,A)],{print:p,colour:y,k:[1,1,.74,.74]}),d.sheet([M(-P,F,-A),M(-P,F,A),M(-P,-F,A),M(-P,-F,-A)],{print:p,colour:y,k:[.9,.9,.66,.66]});for(let I of[-1,1])d.sheet([M(-k,I*F,I*D),M(-k,I*O,I*A),M(k,I*O,I*A),M(k,I*F,I*D)],{colour:v,k:1.1}),d.sheet([M(-k,-I*F,I*D),M(-k,-I*O,I*A),M(k,-I*O,I*A),M(k,-I*F,I*D)],{colour:v,k:.8}),d.sheet([M(I*k,F,D),M(I*P,F,A),M(I*P,-F,A),M(I*k,-F,D)],{colour:v,k:1}),d.sheet([M(I*k,F,-D),M(I*P,F,-A),M(I*P,-F,-A),M(I*k,-F,-D)],{colour:v,k:.8});return d},rope(h,m,g,x=6,f=1){let p=h.length>2?new Ns(h):null,y=p?h.length*f:1,v=(_)=>p?p.getPoint(_):h[0].clone().lerp(h[1],_);for(let _=0;_<y;_++){let S=v(_/y),E=v((_+1)/y),b=E.clone().sub(S).normalize(),M=de(0,1,0).cross(b);if(M.lengthSq()<.02)M.set(1,0,0);M.normalize();let P=b.clone().cross(M);d.net(x,1,(O,D)=>S.clone().lerp(E,D).addScaledVector(M,m*an(O*En)).addScaledVector(P,m*Ve(O*En)),{colour:g})}return d},turn(h,{colour:m=16777215,n:g=28,at:x=de(0,0,0),shade:f=()=>1,glow:p=0,print:y="plain",wrap:v=[4,1],bulge:_=0,gores:S=0,spin:E=null}={}){let b=h.length-1;return d.net(g,b*(h.fine||1),(M,P)=>{let O=P*b,D=au(b-1,Dr(O)),k=O-D,F=M*En,[A,I]=h[D],[R,C]=h[D+1],Y=(A+(R-A)*k)*(1+_*yn(Ve(S*F/2))),B=de(Y*Ve(F),I+(C-I)*k,Y*an(F));if(E)B.applyEuler(E);return B.add(x)},{colour:m,shade:f,glow:p,print:y,wrap:v})},build(){let h=new Rt;for(let[m,g,x]of[["position",e,3],["normal",t,3],["uv",n,2],["color",i,3],["finish",s,2]])h.setAttribute(m,new mt(g,x));return h.setIndex(r),h}};return d}var nu=[15230527,1809542,3105720,9064360],Nr=16772298,Pc=2373455,Bi=14172202,x1=2054052,Op=16760110,_1=1550234,qa=12153146,iu=13211490,Ic=2753,kp=41327,su=23,ru=42,Xa=22,jt={plan:de(-4.9,19.1,-58.6),fan:de(4.4,12.7,-66.2),judge:de(9.3,14.6,-66.6),samson:de(-9.8,24.3,-186),omnivalor:de(8,24.6,-208),clearmove:de(23,29,-212),ontheway:de(38,32,-215),toolsense:de(53,28.4,-217)},Hp=[[1,jt.plan,5.5,4.2,0],[2,jt.fan,6.1,4.3,.35],[3,jt.judge,5.2,5.4,-.8],[11,jt.omnivalor,7.9,7.9,.05],[12,jt.clearmove,9.4,7.4,0],[13,jt.ontheway,8.5,6.2,-1.05],[14,jt.toolsense,6.9,4.7,.45]],Fn={x:66,z:-196,length:206,across:14,rows:Math.ceil(Ic/14)};function Bp(e,t=de(0,0,0)){let n=Lc(0,e),i=Zt(4,58,n);return t.set(Fn.x+3.4-i*(8.2-12.6*Ve(n*.0405-.48)),21.4+n*.021+1.15*Ve(n*.071+.8)*i,Fn.z-e)}function Wp(e,t){let n=new Bt;e.add(n);let i=b1(t),s=[],r=(Q,J=n)=>{let ae=new Bt;if(Q)ae.position.copy(Q);return J.add(ae),ae};function a(Q,J,ae){let fe=new Ct(Q.build?Q.build():Q,i);return fe.name=ae,J.add(fe),fe.frustumCulled=!1,s.push(fe),fe}function o(Q,J,ae,fe,Re){let Be=Q.build(),st=new fi(Be,i,J);if(Be.setAttribute("shift",new Zn(new Float32Array(J*2),2)),Re)for(let vt=0;vt<J;vt++)Be.attributes.shift.setXY(vt,...Re(vt));return st.name=fe,st.frustumCulled=!1,ae.add(st),s.push(st),st}let c=new Tt,l=5.2,u=3.9,d=u*300/768,h=u-d,m=l/4,g=r(jt.plan);g.rotation.set(-.05,-.16,.035);let x=(Q,J,ae)=>.13*Ve(Q*1.15+ae*1.3)+.05*Ve(Q*2.3-J*1.1+ae*1.9),f=Jt().net(20,6,(Q,J)=>de((Q-.5)*l,u/2-J*d,0),{print:"plan",glow:.4});{let Q=f.build(),J=Q.attributes.uv,[,ae,,fe]=Us("plan"),Re=(fe-ae)*300/768;for(let Be=0;Be<J.count;Be++)J.setY(Be,ae+(J.getY(Be)-ae)*Re/(fe-ae));f.built=Q}let p=a(f.built,g,"Plan"),y=p.geometry.attributes.position.array.slice(),v=a(Jt().turn([[0,.16],[.12,.15],[.17,.07],[.15,0],[.05,-.03],[.05,-.1]],{colour:Bi,n:18,spin:new nn(tn/2,0,0)}),g,"Plan");v.position.set(-l/2+.1,u/2-.1,.2);let _=v.clone();_.position.x*=-1,g.add(_),s.push(_);let S=h,E=m/2-.006,b=[[0,S/2],[-E,S/2],[-E,-S/2],[-.13,-S/2],[0,-S/2],[.13,-S/2],[E,-S/2],[E,S/2]].map(([Q,J])=>[Q,J,0]),M=[[0,-.02,-S/2],[-.13,.055,.12],[-.79,.1,S/2],[-.045,0,S/2],[0,-.34,S/2],[.045,0,S/2],[.79,.1,S/2],[.13,.055,.12]],P=[[0,1,2],[0,2,3],[0,3,4],[0,4,5],[0,5,6],[0,6,7]],O=nu.map((Q,J)=>{let ae=new Rt,fe=P.length*3,[Re,Be,st,vt]=Us("plan"),w=[],H=[],oe=[],ee=new Ye;for(let[Ne,qe]of P.entries())for(let Fe of qe){let[ze,Ke]=b[Fe],ct=(J+.5+ze/m)/4,dt=(300+(.5-Ke/S)*468)/768;w.push(Re+(st-Re)*ct,Be+(vt-Be)*dt),ee.set(16777215),H.push(ee.r,ee.g,ee.b),oe.push(.55,1)}ae.setAttribute("position",new mt(new Float32Array(fe*3),3)),ae.setAttribute("normal",new mt(new Float32Array(fe*3).fill(.57),3)),ae.setAttribute("uv",new mt(w,2)),ae.setAttribute("color",new mt(H,3)),ae.setAttribute("finish",new mt(oe,2));let te=a(ae,n,"Brief"+J);return te.userData.folds=!0,te.userData.tint=new Ye(Q),te}),D=new Ye(16777215),k=D.clone(),F=de(0,0,0),A={from:de(0,0,0),to:de(0,0,0),q:new Nt,q2:new Nt,e:new nn};function I(Q,J,ae,fe){let Re=Zt(1.05+.05*J,1.93-.03*(3-J),ae),Be=Zt(.1,.62,Re),st=Q.geometry.attributes.position.array,vt=(J-1.5)*m;for(let[Ne,qe]of P.entries())for(let[Fe,ze]of qe.entries()){let[Ke,ct]=b[ze],dt=M[ze],je=(Ne*3+Fe)*3;st[je]=Ke+(dt[0]-Ke)*Be,st[je+1]=ct*an(Be*tn/2)*(1-Be)+dt[1]*Be,st[je+2]=-ct*Ve(Be*tn/2)*(1-Be)+dt[2]*Be+x(vt+Ke,u/2-d-S/2+ct,fe)*(1-Be)}let w=Q.geometry.attributes.color;k.copy(D).lerp(Q.userData.tint,.7*Be);for(let Ne=0;Ne<w.count;Ne++)w.setXYZ(Ne,k.r,k.g,k.b);w.needsUpdate=Q.geometry.attributes.position.needsUpdate=!0,A.from.set(vt,u/2-d-S/2-.012,0).applyQuaternion(g.quaternion).add(g.position);let H=J-1.5,oe=.1*Ve(fe*1.7+J*1.9),ee=Zt(2.08,2.96,ae);A.to.copy(jt.fan).add(de(H*1.52+.2*yn(H),1.62-1.02*yn(H+.14)+oe,-1.7-1.05*(1.5-yn(H))-(J===2?.9:0))),A.to.add(de(-7.4+H*.5,-.4+.4*H,-9-2.4*J).multiplyScalar(ee)),A.to.add(F.set(9,11,36).multiplyScalar(Zt(3.02,3.9,ae)));let te=Re;Q.position.copy(A.from).lerp(A.to,te),Q.position.y+=1.1*Ve(tn*te)*(.5+.3*J),Q.position.x+=Ve(tn*te)*H*3,Q.position.z+=Ve(tn*te)*(2.4-.5*J),A.q.copy(g.quaternion),A.q2.setFromEuler(A.e.set(.31+.05*Ve(fe*1.3+J),-H*.27-.1,-H*.16+.07*Ve(fe*1.5+J*2),"YXZ")),Q.quaternion.copy(A.q).slerp(A.q2,Zt(.16,.8,Re))}let R=r(jt.judge);R.rotation.set(-.07,-.4,-.025);let C=4.7,Y=3.23;a(Jt().slab(C,Y,.07,{front:"letter",back:"back",colour:16777215,edge:Nr,r:.02}),R,"Change");let B=(Q)=>-1.56+Q*1.04,z=-.86,Z=nu.map((Q,J)=>{let ae=a(Jt().sheet([de(-.52,.52,0),de(.52,.52,0),de(.52,-.52,0),de(-.52,-.52,0)],{print:"mark"+J}),R,"Mark");return ae.position.set(B(J),z,.047),ae.rotation.z=[.16,-.1,.08,-.17][J],ae}),ce=nu.map((Q,J)=>{let ae=[[0,1.52],[.09,1.51],[.18,1.46],[.235,1.37],[.25,1.27],[.22,1.15],[.15,1.05],[.105,.94],[.1,.8],[.13,.64],[.2,.52]];ae.fine=2;let fe=a(Jt().turn(ae,{colour:qa,n:26,shade:(Re,Be)=>.88+.2*Ve(Re*En*5+Be*9)*.4+.16*(1-Be)}).turn([[.2,.52],[.3,.5],[.31,.43],[.3,.39]],{colour:Op,n:26}).turn([[.3,.4],[.41,.385],[.445,.35],[.45,.2],[.43,.17]],{colour:Q,n:30,shade:(Re,Be)=>1.15-.35*Be}).turn([[.43,.17],[.44,.15],[.44,.03],[.42,.004],[0,.002]],{colour:3877429,n:30}),R,"Stamp"+J);return fe});function K(Q,J){for(let ae=0;ae<4;ae++){let fe=2.62+.075*ae,Re=1-Zt(0,.052,yn(Q-fe)),Be=((J*.31+ae*.25+.62)%1+1)%1,st=J?(1-Zt(0,.075,yn(Be-.5)))*Zt(2.96,3,Q)*(1-Zt(3,3.04,Q)):0,vt=Lc(Re,st),w=ce[ae],H=Zt(0,1,vt);w.position.set(B(ae)*(1.12-.12*H),-1.93+(z+1.93)*H+.045*Ve(J*1.4+ae)*(1-H),.34*(1-H)+.085*H+1.15*Ve(tn*H)),w.rotation.set(2.2+(tn/2-2.2)*H,0,(ae-1.5)*-.06*(1-H),"XYZ"),Z[ae].visible=Q>fe}}let[se,,ve]=Us("post0",0),Se=ve-se,_e=o((()=>Jt().slab(1.36,.93,.03,{front:"post0",back:"post0",edge:Nr,r:.008,glow:.5}))(),ru,n,"Project",(Q)=>[Q*7%4*Se,0]);function $e(Q,J){for(let ae=0;ae<ru;ae++){let fe=ae/ru,Re=fe*En*2.35+J*.105+1.1*Zt(6,8,Q),Be=fe*9.6,st=8.15+1.5*Ve(fe*tn)+.35*Ve(ae*2.4);c.position.set(jt.samson.x+st*an(Re),jt.samson.y-5.7+Be+.22*Ve(J*1.1+ae*1.7),jt.samson.z+st*Ve(Re)),c.rotation.set(-.12+.2*Ve(ae*1.3+J*.8),.42*an(Re)+.22*Ve(ae*2.1),.2*Ve(ae*1.9+J*.7),"YXZ"),c.updateMatrix(),_e.setMatrixAt(ae,c.matrix)}_e.instanceMatrix.needsUpdate=!0}let Je=r(jt.omnivalor),W=[[.001,3.28],[.36,3.24],[.76,3.11],[1.16,2.87],[1.49,2.53],[1.74,2.08],[1.85,1.6],[1.83,1.12],[1.67,.63],[1.4,.16],[1.08,-.27],[.78,-.62],[.55,-.9],[.46,-1.05]];W.fine=2;let X=(Q)=>{let J=0;while(J<W.length-2&&W[J+1][1]>Q)J++;let[ae,fe]=W[J],[Re,Be]=W[J+1];return ae+(Re-ae)*(fe-Q)/(fe-Be)},U=(Q,J,ae,fe)=>{let Re=Jt().turn(W,{n:96,gores:16,bulge:.034,glow:.52,colour:(Be)=>Dr(Be*16+1e-4)%2?Q:J,shade:(Be,st)=>(.83+.19*yn(Ve(Be*En*8))**.6)*(1.08-.32*st)});return Re.net(96,4,(Be,st)=>{let vt=1.86-st*.82,w=Be*En,H=X(vt)*(1+.034*yn(Ve(8*w)))+.02;return de(H*Ve(w),vt,H*an(w))},{colour:Nr,glow:.4,shade:(Be,st)=>.96-.1*st}),Re.net(40,4,(Be,st)=>{let vt=1.79-st*.68,w=(Be-.5)*fe,H=X(vt)*1.034+.035;return de(H*Ve(w),vt,H*an(w))},{print:ae}),Re.turn([[.47,-1.04],[.5,-1.09],[.5,-1.15],[.45,-1.2]],{colour:qa,n:28}),Re},G=[U(Bi,16767398,"kyiv",1.55),U(_1,16773327,"stockholm",2.1)].map((Q,J)=>{let ae=a(Q,Je,"Balloon"+J);return ae}),j=a(Jt().slab(2.15,1.4,1.4,{front:"kraft0",back:"kraft1",side:"kraft1",edge:13208141,r:.07}),Je,"Cargo"),ne=Array.from({length:6},()=>a(Jt().rope([de(0,0,0),de(0,1,0)],.022,iu),Je,"Cord")),le=de(0,1,0),me=de(0,0,0),re=de(0,0,0);function ye(Q,J,ae){Q.position.copy(J),re.copy(ae).sub(J),Q.scale.set(1,re.length(),1),Q.quaternion.setFromUnitVectors(le,re.normalize())}function be(Q,J){G.forEach((ae,fe)=>{let Re=fe?1:-1;ae.position.set(Re*2.03+.05*Ve(J*.7+fe*2),(fe?.52:-.36)+.1*Ve(J*.9+fe*2.2),fe?-.75:.35),ae.rotation.set(.02*Ve(J*.8+fe),Re*-.1+.05*Ve(J*.35+fe),Re*-.075+.022*Ve(J*.75+fe))}),j.position.set(.05*Ve(J*.7),-3.05+.07*Ve(J*.9+.5),0),j.rotation.set(0,-.36+.06*Ve(J*.5),.026*Ve(J*.8)),Je.updateMatrixWorld(!0);for(let ae=0;ae<6;ae++){let fe=ae<3?0:1,Re=ae%3*En/3+(fe?.5:0);me.set((fe?1:-1)*(.96-.3*(ae%3===2)),.7,[-.5,.5,0][ae%3]).applyQuaternion(j.quaternion).add(j.position);let Be=de(.45*Ve(Re),-1.19,.45*an(Re)).applyQuaternion(G[fe].quaternion).add(G[fe].position);ye(ne[ae],me,Be)}}let Ue=r(jt.clearmove),L=Jt().fold([de(.24,-.02,0),de(0,.03,.1),de(0,-.2,0)],16777215,1).fold([de(.24,-.02,0),de(0,-.2,0),de(0,.03,-.1)],16777215,.82).fold([de(-.24,-.02,0),de(0,-.2,0),de(0,.03,.1)],16777215,.94).fold([de(-.24,-.02,0),de(0,.03,-.1),de(0,-.2,0)],16777215,.78).fold([de(.24,-.02,0),de(0,.09,0),de(0,.03,.1)],16777215,1.05).fold([de(-.24,-.02,0),de(0,.03,.1),de(0,.09,0)],16777215,1).fold([de(.24,-.02,0),de(0,.03,-.1),de(0,.09,0)],16777215,.9).fold([de(-.24,-.02,0),de(0,.09,0),de(0,.03,-.1)],16777215,.88);for(let Q of[-1,1])L.fold([de(.08,-.1,Q*.045),de(.2,.06,Q*.03),de(.66,.43,0)],16777215,Q>0?1:.8).fold([de(.08,-.1,Q*.045),de(.66,.43,0),de(.22,-.08,0)],16777215,Q>0?.86:.7).fold([de(.66,.43,0),de(.6,.35,Q*.025),de(.86,.31,0)],Bi,1).fold([de(-.08,-.1,Q*.045),de(-.78,.4,0),de(-.2,.06,Q*.03)],16777215,Q>0?1:.82).fold([de(-.08,-.1,Q*.045),de(-.22,-.08,0),de(-.78,.4,0)],16777215,Q>0?.86:.72);let Le=(Q)=>Jt().fold([de(.23,0,0),de(.05,.035,Q*.5),de(0,.02,0)],16777215,1.03,.75,"craft0").fold([de(.23,0,0),de(.02,-.03,Q*1.02),de(.05,.035,Q*.5)],16777215,.95,.75,"craft0").fold([de(-.23,0,0),de(0,.02,0),de(.05,.035,Q*.5)],16777215,.92,.75,"craft1").fold([de(-.23,0,0),de(.05,.035,Q*.5),de(-.1,-.045,Q*1)],16777215,.84,.75,"craft1").fold([de(.05,.035,Q*.5),de(.02,-.03,Q*1.02),de(-.1,-.045,Q*1)],16777215,.9,.75),we=[o(L,Xa,Ue,"Crane"),o(Le(1),Xa,Ue,"CraneWing"),o(Le(-1),Xa,Ue,"CraneWing")],at=[15885631,16751224,16761666,4572342,8300266].map((Q)=>new Ye(Q));for(let Q of we)for(let J=0;J<Xa;J++)Q.setColorAt(J,at[(J*3+Dr(J/5))%5]);let Te=new rt,ot=new rt,Xe=new nn,it=[1,2,3,4,5,7].flatMap((Q,J)=>Array.from({length:Q},(ae,fe)=>[J,fe,Q]));function Ht(Q,J){for(let ae=0;ae<Xa;ae++){let[fe,Re,Be]=it[ae],st=Zt(8.16+.031*ae,8.4+.026*ae,Q),vt=1-st;c.position.set(3.75-1.56*fe-vt*(3+.1*ae)+.05*Ve(J*.8+ae),((Be-1)/2-Re)*1.04+.07*Ve(J*1.1+ae*1.3)-9*vt,.42*(Re%2?1:-1)-.32*fe+28*vt),c.rotation.set(.05*Ve(J*.9+ae),.12+.05*Ve(J*.6+ae*2),.1+.05*Ve(J*1.1+ae),"YXZ"),c.scale.setScalar(1),c.updateMatrix(),ot.copy(c.matrix),we[0].setMatrixAt(ae,ot);let w=.2+.43*Ve(J*3.1+ae*.83);for(let[H,oe]of[[1,1],[2,-1]])Te.makeRotationFromEuler(Xe.set(-oe*w,0,0)).setPosition(0,.05,oe*.035),we[H].setMatrixAt(ae,Te.premultiply(ot))}for(let ae of we)ae.instanceMatrix.needsUpdate=!0}let N=r(jt.ontheway),T=r(null,N),ie=1.47,Me=3.65,xe=(Q)=>{let J=(Q+Me)/(2*Me);return ie*g1(Lc(0,1-yn(2*J-1.16)**2.35/(J>.58?.6638291546738566:1.417347280268594)))},Pe=Jt().net(72,56,(Q,J)=>{let ae=.5-.5*an(J*tn),fe=Me-2*Me*ae,Re=Q*En,Be=xe(fe)*(1+.012*yn(Ve(6*Re)));return de(fe,Be*an(Re),Be*Ve(Re))},{glow:.24,colour:(Q,J)=>{let ae=.5-.5*an(J*tn);if(ae<.105)return Bi;if(ae>.83&&ae<.885)return x1;return Dr(Q*12+.5)%6===3?Bi:Nr},shade:(Q)=>.9+.1*yn(Ve(Q*En*6))});for(let Q of[-1,1])Pe.net(36,5,(J,ae)=>{let fe=(-1.72+J*3.5)*Q-.08,Re=Q*(tn/2-.37+ae*.5),Be=xe(fe)*1.013+.018;return de(fe,Be*an(Re),Be*Ve(Re))},{print:"hull"});for(let Q=0;Q<4;Q++){let J=Q*tn/2+tn/4,ae=(Be,st)=>de(Be,st*an(J),st*Ve(J)),fe=de(0,-Ve(J),an(J)).multiplyScalar(.035),Re=[ae(-2.28,1.02),ae(-2.95,1.79),ae(-3.72,1.75),ae(-3.52,.32)];for(let Be of[-1,1])Pe.sheet(Re.map((st)=>st.clone().addScaledVector(fe,Be)),{colour:Bi,k:Be>0?1.05:.86,glow:.2,print:"craft1"});for(let Be=0;Be<4;Be++){let st=Re[Be],vt=Re[(Be+1)%4];Pe.sheet([st.clone().add(fe),vt.clone().add(fe),vt.clone().sub(fe),st.clone().sub(fe)],{colour:Nr})}}a(Pe,T,"Hull");let De=Jt().net(30,10,(Q,J)=>{let ae=Q*En,fe=an(ae),Re=Ve(ae),st=.98*Math.sign(fe)*yn(fe)**.56,vt=.36*Math.sign(Re)*yn(Re)**.56,w=-1.42-J*.6,H=1-.17*J*J;return de(st*H+.36,w,vt*H)},{colour:(Q,J)=>J>.22&&J<.66&&Dr(Q*30)%3?16767094:J>.7&&J<.8?Bi:Pc,shade:(Q,J)=>1.06-.2*J});De.net(24,1,(Q,J)=>{let ae=Q*En,fe=an(ae),Re=Ve(ae);return de(.98*Math.sign(fe)*yn(fe)**.56*.83*J+.36,-2.02,.36*Math.sign(Re)*yn(Re)**.56*.83*J)},{colour:Pc,shade:()=>.75});for(let Q of[-.3,1.05])for(let J of[-1,1])De.rope([de(Q,-1.5,J*.2),de(Q*.98,-1.29,J*.3)],.03,qa);for(let Q of[-1,1])De.rope([de(-.72,-1.74,Q*.24),de(-1.22,-1.67,Q*.58)],.035,Pc),De.turn([[.001,.3],[.12,.26],[.17,.1],[.16,-.12],[.09,-.27],[.001,-.29]],{colour:Op,n:18,at:de(-1.3,-1.66,Q*.62),spin:new nn(0,0,tn/2)});a(De,T,"Cabin");let he=[-1,1].map((Q)=>{let J=Jt().turn([[.001,.09],[.05,.05],[.055,-.05]],{colour:Bi,n:14,spin:new nn(0,0,tn/2)});for(let fe of[0,En/3,En/1.5]){let Re=(Be,st,vt)=>de(vt,Be*an(fe)-st*Ve(fe),Be*Ve(fe)+st*an(fe));J.sheet([Re(.05,-.035,.02),Re(.38,-.075,.05),Re(.38,.055,-.02),Re(.05,.035,-.02)],{colour:qa})}let ae=a(J,T,"Propeller");return ae.position.set(-1.68,-1.66,Q*.62),ae}),Oe=[.36,.48,.62,.78,.96].map((Q,J)=>{let ae=Jt().slab(Q*1.22,Q,Q,{front:"kraft"+J%2,back:"kraft"+(J+1)%2,side:"kraft"+(J+1)%2,edge:13208141,r:Q*.045,at:de(0,-Q/2-.5,0)});ae.rope([de(0,.35,0),de(0,-.5,0)],.02,iu);for(let fe of[-1,1])ae.rope([de(0,-.28,0),de(fe*Q*.5,-.5,0)],.016,iu);return a(ae,N,"Parcel"+J)}),q=[-2.45,-1.72,-.82,.28,1.62];function pe(Q,J){T.rotation.set(.02*Ve(J*.7),0,.028*Ve(J*.55)),T.position.y=.1*Ve(J*.8),he.forEach((ae,fe)=>{ae.rotation.x=J*7.3+fe}),Oe.forEach((ae,fe)=>{ae.position.set(q[fe],T.position.y-2.56+q[fe]*.028*Ve(J*.55),0),ae.rotation.set(.045*Ve(J*1.1+fe*.9),0,.05*Ve(J*.9+fe*.7))}),ue.position.y=T.position.y,ue.rotation.z=.028*Ve(J*.55)}let ue=a((()=>{let Q=Jt().rope([de(-2.75,-2.2,0),de(2.2,-2.2,0)],.045,qa,8);for(let[J,ae]of[[-2.35,-1.08],[-1.3,-1.44],[1.75,-1.42]])for(let fe of[-1,1])Q.rope([de(J,-2.2,0),de(J+.05,ae,fe*.3)],.02,Pc);return Q})(),N,"Rail"),Ae=r(jt.toolsense),Ie=6.1,ke=2.57,tt=(Q,J)=>Jt().slab(Ie,ke,.07,{front:Q,back:"craft1",edge:Nr,r:.02,at:de(0,J*ke/2,0)}),Qe=a(tt("wall",1),Ae,"Wall"),Ge=a(tt("floor",-1),Ae,"Floor"),nt=(Q,J,ae,fe)=>{let Re=Jt().sheet([de(-J/2,ae,.022),de(J/2,ae,.022),de(J/2,0,.022),de(-J/2,0,.022)],{print:Q,glow:.1});return Re.sheet([de(-J/2,ae,-.022),de(J/2,ae,-.022),de(J/2,0,-.022),de(-J/2,0,-.022)],{print:Q,k:.82}),Re},ut=[["digger",2.62,1.82,.72,.62,-.55,1.02],["fork",1.98,1.55,-1.72,.98,-.66,.9],["scrub",1.36,1.36,2.05,1.18,.27,.92]].map(([Q,J,ae,fe,Re,Be,st],vt)=>{let w=a(nt(Q,J,ae),Ge,"Machine"+vt);w.position.set(fe,-Re,.062);let H=Jt().sheet([de(-.19,-.17,0),de(.19,-.17,0),de(.19,-.835,0),de(-.19,-.835,0)],{print:"tag"+(vt+1)%3,glow:.3}).rope([de(0,.02,-.01),de(0,-.26,.006)],.011,Bi),oe=a(H,w,"Tag"+vt);return oe.position.set(Be,st,.1),w.userData.tag=oe,w});function He(Q,J){let ae=Zt(10.36,10.95,Q)*(1-Zt(11.14,11.8,Q)*.6),fe=.18+(tn*.55-.18)*ae;Ae.rotation.set(.3+.02*Ve(J*.6),.12+.035*Ve(J*.4),.02*Ve(J*.5)),Qe.rotation.x=-.12,Ge.rotation.x=-.12+fe-tn,ut.forEach((Re,Be)=>{Re.rotation.x=tn-fe,Re.userData.tag.position.z=.034+.066*ae,Re.userData.tag.rotation.z=.11*Ve(J*1.6+Be*1.4)})}let Mt=r(null),$t=(()=>{let Q=new yc,J=Jt();J.sheet([de(-.62,.012,-.42),de(.62,.012,-.42),de(.62,.012,.42),de(-.62,.012,.42)],{print:"post0",glow:.45}),J.sheet([de(.62,-.012,-.42),de(-.62,-.012,-.42),de(-.62,-.012,.42),de(.62,-.012,.42)],{print:"back",k:.8});let ae=J.build();for(let Re of Object.keys(ae.attributes))Q.setAttribute(Re,ae.attributes[Re]);Q.setIndex(ae.index);let fe=new Float32Array(Ic*4);for(let Re=0;Re<Ic;Re++){let Be=Dr(Re/Fn.across),st=Re%Fn.across;fe.set([(st-(Fn.across-1)/2)*1.5+.24*Ve(Re*7.13),Be*Fn.length/Fn.rows+.2*(st%2)*1.6,(Re*13+Be)%4*Se,Re*2.399],Re*4)}return Q.setAttribute("slot",new Zn(fe,4)),Q.instanceCount=Ic,Q})(),kn=`
  uniform float clock,arrive;
  vec3 path(float s){
   float far=max(0.,s),bend=smoothstep(4.,58.,far);
   return vec3(${Fn.x.toFixed(2)}+3.4-bend*(8.2-12.6*sin(far*.0405-.48)),21.4+far*.021+1.15*sin(far*.071+.8)*bend,${Fn.z.toFixed(2)}-s);
  }`,Wi={atlas:{value:t},clock:{value:0},arrive:{value:0},grain:{value:2}},no=new Ct($t,new Ut({side:Xt,vertexColors:!0,alphaToCoverage:!0,uniforms:Wi,fragmentShader:zp,vertexShader:Gp+kn+`
  attribute vec4 slot;
  void main(){
   float L=${Fn.length.toFixed(1)},s=mod(slot.y+clock,L)-9.-(1.-arrive)*(L+12.);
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
  }`}));no.frustumCulled=!1,Mt.add(no);let Kr=new Rt;{let Q=9127,J=()=>(Q=Math.imul(Q,1664525)+1013904223>>>0)/4294967296,ae=new Float32Array(kp*3);for(let fe=0;fe<kp;fe++){let Re=(J()+J()+J()-1.5)*15.5;ae.set([Re,J()*Fn.length,.55+J()*J()*2.5+.0084*Re*Re],fe*3)}Kr.setAttribute("position",new Yt(ae,3))}let Yr=new ts(Kr,new Ut({transparent:!0,depthWrite:!1,uniforms:Wi,vertexShader:kn+`
  uniform float grain;varying float fade,warm;
  void main(){
   float L=${Fn.length.toFixed(1)},s=mod(position.y+clock*1.25,L)-9.-(1.-arrive)*(L+12.);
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
  }`}));Yr.frustumCulled=!1,Mt.add(Yr);let ri=o(Jt().slab(1.34,1.02,1.02,{front:"kraft0",back:"kraft1",side:"kraft1",edge:13208141,r:.05}),su,Mt,"Package"),Xn=de(0,0,0),gs=de(0,0,0);function io(Q,J){let ae=Zt(11.08,11.86,Q);Wi.clock.value=J*.62,Wi.arrive.value=ae;for(let fe=0;fe<su;fe++){let Be=((8+fe*118/su+J*.62)%118+118)%118-3-(1-ae)*(Fn.length+12);Bp(Be,Xn),Bp(Be+.4,gs),gs.sub(Xn).normalize();let st=[-3.6,2.9,-.4,4.7,-5.2][fe%5];c.position.set(Xn.x-gs.z*st,Xn.y+2.02+.0084*st*st+.12*Ve(J*1.1+fe*1.9),Xn.z+gs.x*st),c.rotation.set(.07*Ve(J+fe),fe*1.31+.12*Ve(J*.5+fe),.07*an(J*.9+fe*2),"YXZ"),c.scale.setScalar(1),c.updateMatrix(),ri.setMatrixAt(fe,c.matrix)}ri.instanceMatrix.needsUpdate=!0}function wi(Q,J,ae,fe,Re=4,Be=9){let st=fe-ae;Q.position.copy(J),Q.position.x+=Re*Zt(.3,.98,-st)-Be*Zt(.3,.98,st),Q.position.y+=1.5*Zt(.1,1,yn(st))}let Vs=p.geometry.attributes.position;function so(Q,J){let ae=(fe,Re,Be)=>fe.visible=Q>Re&&Q<Be;if(ae(g,.5,3)){g.position.copy(jt.plan).add(Xn.set(-4,32,0).multiplyScalar(1-Zt(.5,.97,Q)));for(let fe=0;fe<Vs.count;fe++)Vs.array[fe*3+2]=y[fe*3+2]+x(y[fe*3],y[fe*3+1],J);Vs.needsUpdate=!0}for(let[fe,Re]of O.entries())if(ae(Re,.5,4))I(Re,fe,Q,J);if(ae(R,2,4))R.position.copy(jt.judge).add(Xn.set(13,2.5,3).multiplyScalar(1-Zt(2.06,2.6,Q))),K(Q,J);if(Q=Q<7?Q-1:Q<10?6+(Q-7)/3:Q-3,ae(_e,5,8.9))$e(Q,J);if(ae(Je,7,9))wi(Je,jt.omnivalor,8,Q,16),be(Q,J);if(ae(Ue,8,10))wi(Ue,jt.clearmove,9,Q,0),Ht(Q,J);if(ae(N,9,11))wi(N,jt.ontheway,10,Q),N.rotation.y=.33,pe(Q,J);if(ae(Ae,10,12))wi(Ae,jt.toolsense,11,Q),He(Q,J);if(ae(Mt,11,14))io(Q,J)}return{update:so,world:n,solids:s}}var cs=(...e)=>new V(...e),dn=(e,t,n)=>hn.smoothstep(n,e,t),ii={unyoke:{stop:4,yaw:.354,origin:cs(8.28,-.186,-82.4),centre:7.49,width:4.7,height:6.19},jointlens:{stop:8,origin:cs(10,-.186,-170),centre:3.58,width:5.98,height:5.1},trustme:{stop:9,origin:cs(4,-.186,-179),centre:10.59,width:5.09,height:6.25}},cu=Object.values(ii).map(({stop:e,origin:t,centre:n,width:i,height:s})=>[e,t,i,s,n]),ls=Object.keys(ii),lu=(e)=>e>=6&&e<8.8,v1=cs(.53,5.142,.6).applyAxisAngle(cs(0,1,0),ii.unyoke.yaw).add(ii.unyoke.origin),Vp=cs(),Nc=new Nt,y1=new Nt().setFromAxisAngle(cs(1,0,0),-.54).multiply(new Nt().setFromAxisAngle(cs(0,0,1),-.163));function qp(){let e={};return(t,n,i,s,r,a)=>{for(let o of ls){let{stop:c}=ii[o],l=Math.abs(t-c);if(l>=.97)delete e[o];if(l<.025)e[o]??=n;let u=i?4:n-(e[o]??n);if(r[o]=o==="jointlens"?lu(t):l<1,r[o]&&o==="unyoke"){let d=dn(.4,1.26,u),h=dn(.025,.31,l),m=dn(.14,.55,u)*(1-h);a.updateWorldMatrix(!0,!0),a.traverseVisible((g)=>{if(g.name!=="Letter")return;let x=(1-h)*(1-d),f=(1.54+.34*m)*x;Nc.copy(g.parent.getWorldQuaternion(Nc)).invert(),g.position.add(Vp.set(a.parent.aspect>=1.08?.677:1,-.078,1.02).applyQuaternion(a.parent.quaternion).applyQuaternion(Nc).multiplyScalar(f)),g.position.lerp(g.parent.worldToLocal(Vp.copy(v1)),d*(1-h)),g.quaternion.slerp(Nc.multiply(y1),Math.max(x*.88,dn(.39,1,m))),g.scale.multiplyScalar(hn.lerp((1+1.07*x+4.4*d)*(1-dn(.944,1.252,u)),1,h)),g.visible=g.scale.x>.001})}s(o,1,0,(d)=>{if(o!=="jointlens"){let h=dn(.46,1.16,a.parent.aspect),m=t<c?-.77-.77*h:.43+.5*h;d.pan.value=m*dn(.42,1,l)}if(o==="unyoke")M1(d,u);if(o==="jointlens")S1(d,u);if(o==="trustme")w1(d,u)})}}}function M1(e,t){let n=e.find("Workshop"),i=dn(1.24,1.87,t);n.visible=i<1,e.effect.value=2.21*i;let s=hn.lerp(7.138,4.812,dn(1.55,2.77,t)),r=s+2.183+2.55*dn(2.84,3.8,t);e.find("Fresh").position.y=s,e.find("Hook").position.y=r,e.find("Fall").scale.y=(10.26-r)/.483,e.glow.value=.58+.42*dn(.42,1.42,t)}function S1(e,t){let n=e.find("knee");n.scale.setScalar(1.48),n.position.y=-.124;for(let i of n.children)if(i.name.startsWith("patell"))i.position.fromArray(i.userData.out).multiplyScalar(n.userData.rest?.052:0);e.effect.value=dn(.14,2.61,t)}function w1(e,t){let n=dn(0,.84,t)*(1-dn(.84,1.6,t));e.find("Horn").rotation.y=.21+.009*n;let i=-.151-.062*dn(.4,1.72,t)+.037*dn(1.72,2.31,t)-.009*dn(2.31,2.66,t),s=e.find("Beam");s.rotation.z=i,s.position.y=9.204;for(let r of[-1,1]){let a=e.find(r===1?"RightPan":"LeftPan");a.position.x=r*.871*s.scale.x*Math.cos(i),a.position.y=s.position.y-.763+r*.871*s.scale.x*Math.sin(i)}}var hs=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),yt=(e,t,n)=>{let i=hs((n-e)/(t-e));return i*i*(3-2*i)},T1=[...Hp,...cu];function Xp(e,t,n,i,s,r,a,o){let c=[[0,-1.85,20.72,-4,-.038,-.099,-.005,.51,-.08,-.14,.88,.649,.629],[.242,-3.7,21.9,9,-.059,-.151,.027,1.23,-.18,.065,.68,.682,.611],[.545,-7.3,22.31,21,.004,-.196,.048,2.38,-.16,.11,.416,.722,.675],[.727,-8.25,22.68,25.15,.011,-.21,-.012,2.95,.069,.17,.334,.735,.754],[.86,-5.6,22.2,34.2,.05,-.24,-.05,3.1,.14,.22,.35,.6,.76],[1,-1.7,20.6,44.4,.03,-.21,.012,2.45,.12,.16,.3,.2,.905],[1.3,-.3,19.7,46.6,.07,-.16,-.05,2.9,-.18,.18,.36,.32,.8],[1.66,3.4,17.6,49.6,.15,.04,-.04,3.3,-.12,.26,.39,.42,.82],[2,3.2,15.6,52,.15,.09,.012,3.2,.06,.24,.38,.5,.86],[2.4,3.9,16.4,53.4,.09,.26,.055,2.8,.2,.12,.37,.36,.8],[3,4.1,15.4,55,.03,.4,.01,1.3,.1,.05,.27,.5,.935],[3.38,4.59,13.1,57.5,.097,.262,-.035,2.1,-.114,.226,.32,.399,.717],[3.68,7.53,11.4,62.6,.089,.03,-.041,2.31,-.131,.144,.33,.32,.731],[4,10.3,9.52,68.2,.045,-.146,-.009,.67,-.105,.065,.37,.302,.803],[4.38,6.41,8.95,66.1,.039,-.134,.046,2.33,.16,.17,.382,.37,.753],[4.71,1.59,7.99,62.4,.04,.027,.059,3.1,.19,.217,.412,.45,.689],[5,0,7.8,60,.057,0,.015,3.35,.25,.31,.405,.48,.652],[5.24,.06,5.75,74,-.054,-.02,-.067,3.04,-.16,.22,.38,.53,.683],[5.42,.03,4.34,84,.024,0,-.075,2.82,-.26,.08,.56,.52,.569],[5.69,10.5,17.4,91,.52,.377,.112,3.48,.16,.59,.56,.68,.682],[6,22,47,95,1.047,0,.013,3.46,.21,.72,.329,.755,.775],[6.26,25,39,103,.928,.052,-.066,3.88,.21,.75,.355,.34,.772],[6.55,32,31.3,116,.642,.32,-.146,4.15,-.21,.46,.54,.42,.61],[6.82,41,24,122,.46,.13,-.078,3.18,-.21,.2,.39,.39,.746],[7,43.34,17.8,124.1,.225,0,.01,3.27,.1,.36,.32,.196,.796],[7.26,43,19.5,133,.183,.01,.025,3.03,-.15,.22,.34,.52,.71],[7.47,38,19.08,141,.247,-.223,.087,2.69,.184,.174,.431,.476,.584],[7.7,23.5,13.5,150,.245,-.324,.102,2.42,.235,.155,.36,.29,.734],[8,11.5,6.6,156,.061,-.081,.008,1.237,.066,.094,.242,.164,.829],[8.36,8.25,8.2,158,-.048,-.177,-.06,2.156,-.15,-.062,.374,.41,.758],[8.69,6.26,10.64,160.8,-.091,-.141,-.044,2.43,-.131,-.07,.369,.297,.811],[9,4.91,12.1,163,-.043,-.055,.006,1.26,.058,.042,.254,.169,.828],[9.34,2.32,14.18,163.6,-.083,-.137,.052,2.07,.133,-.052,.37,.401,.709],[9.67,-.71,17.1,162,-.124,-.201,.066,1.93,.185,-.044,.542,.586,.608],[10,-3.9,18.6,161,-.117,-.129,.024,1.14,.19,.09,.75,.655,.644],[10.36,-1.4,21.9,172,-.11,-.01,-.06,.98,-.2,.02,.62,.52,.66],[10.7,3.6,24.6,182,-.06,.02,-.025,1.1,-.1,.02,.46,.36,.76],[11,8,25.4,190,-.045,0,.008,1.02,.1,.03,.35,.2,.87],[11.5,15.4,28.4,193,.02,.04,-.045,1.35,-.16,.06,.42,.42,.8],[12,22.6,30.4,194,.07,0,.01,1.32,.06,.03,.34,.24,.9],[12.5,30.2,33,196,.09,.04,-.045,1.35,-.16,.07,.4,.44,.82],[13,37.6,34,197,.12,0,.008,1.12,.1,.02,.34,.22,.89],[13.5,45.2,33,199,.13,.04,-.045,1.35,-.16,.05,.4,.4,.82],[14,52.6,31,200,.14,0,.01,1.02,.08,.03,.31,.2,.885],[14.45,58.4,31.8,203.5,.17,.05,-.05,2.2,-.16,.16,.42,.55,.74],[15,63.4,32,207,.09,-.02,.012,2.95,.08,.24,.4,.3,.83],[15.4,62.4,35.2,214,.02,-.05,-.04,1.8,-.2,-.02,.6,.44,.7],[15.7,63.4,37,220,-.13,.02,-.02,.4,-.14,-.04,.93,.48,.6],[16,66,38,226,-.139,.041,.027,-.039,.055,-.013,.968,.515,.538]],l=c.at(-1)[0];function u(x){let f=0;while(f<c.length-2&&x>c[f+1][0])f++;let p=c[Math.max(f-1,0)],y=c[f],v=c[f+1],_=c[Math.min(c.length-1,f+2)],S=v[0]-y[0],E=hs((x-y[0])/S),b=1-E;return y.map((M,P)=>M*b*b*(1+2*E)+v[P]*E*E*(1+2*b)+E*b*S*(b*(v[P]-p[P])/(v[0]-p[0])-E*(_[P]-M)/(_[0]-y[0])))}let d=null,{sin:h}=Math,m=new V,g=new nn;return function(f,p,y,v,_,S,E,b,M,P){let[O,D,k,F,A,I,R,C,Y,B,z,Z,ce]=u(f),K=f*.66,se=f-4,ve=f-11,Se=1-yt(.24,.63,K),Ce=yt(4.58,4.96,ve),_e=hs((.59-e.aspect)/.13);if(_e){let L=(Le)=>1-yt(.02,.31,Math.abs(se-Le));I-=_e*.025*(1-yt(.12,.42,K)),F-=_e*(1.9*(1-yt(.02,.31,Math.abs(K-.43)))+3.6*L(1)+4.8*L(2)+2.95*L(3)),A+=_e*(.008*L(2)-.024*L(3)),k+=_e*(6.9*L(2))}if(b){Z=.691+(Z-.5)*.51,ce=.515+(ce-.57)*.9,I-=.224*(1-.57*Se),A+=.055*(1-Se),ce-=.096*(1-yt(0,.29,K)),z+=.086*(1-yt(0,.29,K));let L=1-yt(.02,.39,Math.abs(se-2));D-=5.9*L,A+=.036*L,I+=.13*L,I-=.055*yt(.02,.31,K)*(1-yt(.53,.66,K))}let $e=1-yt(.012,.33,Math.abs(se-2)),Je=1-yt(.012,.33,Math.abs(se-3)),W=yt(4.5,4.98,ve);if(!b)A-=(.048+.024*yt(.47,.56,e.aspect)*(1-yt(.58,.68,e.aspect)))*$e+.024*Je,ce+=.088*W+.113*$e,Z+=.036*W-.554*$e;if(z*=1-.121*W-.222*$e-.205*Je-(b?.254:.154)*Se,ce+=.008*Se,b)Z+=.025*Se-.053*W;else Z-=.017*Se;let X=yt(.19,.42,K)*(1-yt(.505,.65,K));if(!b)F-=(1.85+1.85*_e)*X,I+=.053*X,A-=.019*X;if(M){let L=1-yt(.015,.39,K);I-=.062*e.aspect*L,Z+=.002*L+.082*Ce,I-=.035*e.aspect*$e,ce+=.044*L,z*=1-.195*L-.084*Ce}let U=1-yt(.025,.35,Math.abs(se)),G=1-yt(.025,.35,Math.abs(se-4));I-=U*(b?.485:.281),A-=U*(b?.163:.084),Z-=(b?.17:.31)*yt(0,.085,se-3)*(1-yt(.2,.48,se-3)),Z-=U*(M?.02:b?.071:.161)+G*(b?.055:0),ce+=U*(b?.034:-.041)-G*(b?-.031:.034),z*=1-(b?.197:.274)*U;let j=1-yt(.025,.35,Math.abs(se-5));if(M)I-=j*hs(Math.atan(.48*Math.tan(e.fov*Math.PI/360)*e.aspect)-.247,0,.32);Z-=j*(M?.006:b?.044:.064),ce+=j*(b?.064:.041),z*=1-j*(b?.082:.273);let ne=Math.min(...cu.map(([L])=>Math.abs(L-f))),le=1-.73*X-.83*(1-yt(.06,.48,ne));for(let[L,Le,we,at,Te]of T1){let ot=1-yt(.03,.47,Math.abs(f-L));if(!ot)continue;if(b&&L===3)Z-=.18*ot,ce+=.03*ot;let Xe=L>=4&&L<=9,it=Math.tan(e.fov*Math.PI/360),[Ht,N]=M?[.74,.56]:b?[L===3?.74:.7,.56]:Xe?[L===4?.555:L===9?.533:.5,L===8?.565:L===4?.592:.642]:L>10?[.5,.605]:L===3?[.5,.63]:[.5,.675],T=b?(L===3?.39:.455)*e.aspect:.9*e.aspect,ie=M?.8:b?.74:Xe?L===8?.447:.478:L>10?.46:.5,Me=Math.max(we/T/(2*it),at/ie/(2*it));m.set((Ht-.5)*2*it*e.aspect,(.5-N)*2*it,-1).multiplyScalar(Me).applyEuler(g.set(-A,-I,R,"YXZ")),D+=(Le.x-m.x-D)*ot,k+=(Le.y+Te-m.y-k)*ot,F+=(m.z-Le.z-F)*ot}e.rotation.set(-A+E*.032*(ne<.48?le:1),-I-S*.035*le,R-.052*y+.027*S,"YXZ"),e.position.set(D+(y*.32+S*.88)*le,k+E*.65*(ne<.48?le:1),-F),n.position.copy(e.position);let me=Math.min(e.aspect,b?.954:.709),re=2*Math.tan(e.fov*Math.PI/360)*2.12,ye=yt(.56,.996,se)*(1-yt(1.02,1.4,se));if(C+=ye*(2*Math.PI-C),B*=1-ye,Y*=1-ye,ce+=((b?.59:.625)-ce)*ye,z+=(Math.min(.6,.432/me)-z)*ye,!b)Z+=(.5-Z)*ye;if(b)Z+=(.676-Z)*ye;if(C-=.214*Se+.373*(1-yt(.03,.38,Math.abs(f-10))),P)d=null;let be=!P&&_<-.026;if(be||d!==null){let L=C;if(be){let at=u(Math.max(0,f-.015)),Te=u(Math.min(l,f+.015)),ot=at[1]-Te[1],Xe=Te[3]-at[3];L=hs(I+Math.atan2(ot,Xe)-.3,-1.16,.85);let it=Math.atan2(Te[2]-at[2],Math.hypot(ot,Xe));B+=(hs(A+it,-.34,.42)-B)*yt(.04,.44,-_)}d??=C;let Le=Math.atan2(h(L-d),Math.cos(L-d)),we=v*9;if(!be&&Math.abs(Le)<=we)d=null;else d+=hs(Le,-we,we),Y+=.32*h(Le),C=d}if(!b)z*=1-.126*yt(4.02,4.35,ve),Z+=.053*yt(4.06,4.3,ve)*(1-yt(4.45,4.9,ve));if(!M&&!b)z*=1+.22*(1-yt(.015,.24,K));if(b)C-=.6*(1-yt(.015,.39,K));let Ue=me*re*z/1.61;t.scale.setScalar(Ue),t.position.set(re*e.aspect*(Z-.5+(y*.109+S*.076)*(1-.69*Ce)),re*(.5-ce+.008*h(p*2.35)+E*.046*(1-.83*Ce)),-2.12),t.rotation.set(B+.026*h(p*2.38)*(1-.7*Ce),C+(.039*h(p*1.95)+.36*y)*(1-.79*Ce),Y-.136*_*Math.sin(Math.PI*hs(se-1,0,2))+.033*h(p*2.4)-(y*.52+S*.216)*(1-.72*Ce),"ZXY"),i(K,se,p,z,Ce,C,b,ye,o(e,f),f,P),s(se,p),r(K),a(f,p)}}function hu(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},o=e[0].morphTargetsRelative,c=new Rt;c.morphTargetsRelative=o;let l=0;for(let u=0;u<e.length;++u){let d=e[u],h=0,m=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;if(r[g]===void 0)r[g]=[];r[g].push(d.attributes[g]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==e[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;if(a[g]===void 0)a[g]=[];a[g].push(d.morphAttributes[g]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(n)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,u),l+=g}}if(n){let u=0,d=[];for(let h=0;h<e.length;++h){let m=e[h].index;for(let g=0;g<m.count;++g)d.push(m.getX(g)+u);u+=e[h].attributes.position.count}c.setIndex(d)}for(let u in r){let d=jp(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d===0)continue;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){let m=[];for(let x=0;x<a[u].length;++x)m.push(a[u][x][h]);let g=jp(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function jp(e){let t,n,i,s=-1,r=0;for(let l=0;l<e.length;++l){let u=e[l];if(t===void 0)t=u.array.constructor;if(t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0)n=u.itemSize;if(n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0)i=u.normalized;if(i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1)s=u.gpuType;if(s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*n}let a=new t(r),o=new Yt(a,n,i),c=0;for(let l=0;l<e.length;++l){let u=e[l];if(u.isInterleavedBufferAttribute){let d=c/n;for(let h=0,m=u.count;h<m;h++)for(let g=0;g<n;g++){let x=u.getComponent(h,g);o.setComponent(h+d,g,x)}}else a.set(u.array,c);c+=u.count*n}if(s!==void 0)o.gpuType=s;return o}function uu(e,t){if(t===mh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===yr||t===wa){let n=e.getIndex();if(n===null){let r=[],a=e.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);e.setIndex(r),n=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}let i=n.count-2,s=[];if(t===yr)for(let r=1;r<=i;r++)s.push(n.getX(0)),s.push(n.getX(r)),s.push(n.getX(r+1));else for(let r=0;r<i;r++)if(r%2===0)s.push(n.getX(r)),s.push(n.getX(r+1)),s.push(n.getX(r+2));else s.push(n.getX(r+2)),s.push(n.getX(r+1)),s.push(n.getX(r));if(s.length/3!==i)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");return e.setIndex(s),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}function Kp(e){let t=new Map,n=new Map,i=e.clone();return Yp(e,i,function(s,r){t.set(r,s),n.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=t.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return n.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Yp(e,t,n){n(e,t);for(let i=0;i<e.children.length;i++)Yp(e.children[i],t.children[i],n)}class xu extends ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new im(t)}),this.register(function(t){return new sm(t)}),this.register(function(t){return new rm(t)}),this.register(function(t){return new pm(t)}),this.register(function(t){return new mm(t)}),this.register(function(t){return new gm(t)}),this.register(function(t){return new om(t)}),this.register(function(t){return new cm(t)}),this.register(function(t){return new lm(t)}),this.register(function(t){return new hm(t)}),this.register(function(t){return new nm(t)}),this.register(function(t){return new um(t)}),this.register(function(t){return new am(t)}),this.register(function(t){return new fm(t)}),this.register(function(t){return new dm(t)}),this.register(function(t){return new em(t)}),this.register(function(t){return new mu(t,xt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new mu(t,xt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new bm(t)})}load(e,t,n,i){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let c=os.extractUrlBase(e);r=os.resolveURL(c,this.path)}else r=os.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){if(i)i(c);else console.error(c);s.manager.itemError(e),s.manager.itemEnd(e)},o=new Oa(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{s.parse(c,r,function(l){t(l),s.manager.itemEnd(e)},a)}catch(l){a(l)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){if(this.pluginCallbacks.indexOf(e)===-1)this.pluginCallbacks.push(e);return this}unregister(e){if(this.pluginCallbacks.indexOf(e)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1);return this}parse(e,t,n,i){let s,r={},a={},o=new TextDecoder;if(typeof e==="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===xm){try{r[xt.KHR_BINARY_GLTF]=new _m(e)}catch(u){if(i)i(u);return}s=JSON.parse(r[xt.KHR_BINARY_GLTF].content)}else s=JSON.parse(o.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){if(i)i(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new wm(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let l=0;l<this.pluginCallbacks.length;l++){let u=this.pluginCallbacks[l](c);if(!u.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");a[u.name]=u,r[u.name]=!0}if(s.extensionsUsed)for(let l=0;l<s.extensionsUsed.length;++l){let u=s.extensionsUsed[l],d=s.extensionsRequired||[];switch(u){case xt.KHR_MATERIALS_UNLIT:r[u]=new tm;break;case xt.KHR_DRACO_MESH_COMPRESSION:r[u]=new vm(s,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:r[u]=new ym;break;case xt.KHR_MESH_QUANTIZATION:r[u]=new Mm;break;default:if(d.indexOf(u)>=0&&a[u]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function A1(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Kt(e,t,n){let i=e.json.materials[t];if(i.extensions&&i.extensions[n])return i.extensions[n];return null}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class em{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];if(s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0)e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,o=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,l=new Ye(16777215);if(o.color!==void 0)l.setRGB(o.color[0],o.color[1],o.color[2],Nn);let u=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new vc(l),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new _c(l),c.distance=u;break;case"spot":c=new xc(l),c.distance=u,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}if(c.position.set(0,0,0),bi(c,o),o.intensity!==void 0)c.intensity=o.intensity;return c.name=t.createUniqueName(o.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e!=="light")return;return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;if(a===void 0)return null;return this._loadLight(a).then(function(o){return n._getNodeRef(t.cache,a,o)})}}class tm{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return ni}extendParams(e,t,n){let i=[];e.color=new Ye(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Nn),e.opacity=r[3]}if(s.baseColorTexture!==void 0)i.push(n.assignTexture(e,"map",s.baseColorTexture,ui))}return Promise.all(i)}}class nm{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();if(n.emissiveStrength!==void 0)t.emissiveIntensity=n.emissiveStrength;return Promise.resolve()}}class im{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0)t.clearcoat=n.clearcoatFactor;if(n.clearcoatTexture!==void 0)i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture));if(n.clearcoatRoughnessFactor!==void 0)t.clearcoatRoughness=n.clearcoatRoughnessFactor;if(n.clearcoatRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture));if(n.clearcoatNormalTexture!==void 0){if(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(s,s)}}return Promise.all(i)}}class sm{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture));return Promise.all(i)}}class rm{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();return t.dispersion=n.dispersion!==void 0?n.dispersion:0,Promise.resolve()}}class am{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.iridescenceFactor!==void 0)t.iridescence=n.iridescenceFactor;if(n.iridescenceTexture!==void 0)i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture));if(n.iridescenceIor!==void 0)t.iridescenceIOR=n.iridescenceIor;if(n.iridescenceThicknessMinimum!==void 0)t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum;if(n.iridescenceThicknessMaximum!==void 0)t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum;if(n.iridescenceThicknessTexture!==void 0)i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture));return Promise.all(i)}}class om{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ye(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Nn)}if(n.sheenRoughnessFactor!==void 0)t.sheenRoughness=n.sheenRoughnessFactor;if(n.sheenColorTexture!==void 0)i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,ui));if(n.sheenRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture));return Promise.all(i)}}class cm{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.transmissionFactor!==void 0)t.transmission=n.transmissionFactor;if(n.transmissionTexture!==void 0)i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture));return Promise.all(i)}}class lm{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0)i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture));t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ye().setRGB(s[0],s[1],s[2],Nn),Promise.all(i)}}class hm{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();if(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0)t.ior=1e3;return Promise.resolve()}}class um{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0)i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];if(t.specularColor=new Ye().setRGB(s[0],s[1],s[2],Nn),n.specularColorTexture!==void 0)i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,ui));return Promise.all(i)}}class dm{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0)i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture));return Promise.all(i)}}class fm{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.anisotropyStrength!==void 0)t.anisotropy=n.anisotropyStrength;if(n.anisotropyRotation!==void 0)t.anisotropyRotation=n.anisotropyRotation;if(n.anisotropyTexture!==void 0)i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture));return Promise.all(i)}}class pm{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],r=t.options.ktx2Loader;if(!r)if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return t.loadTextureImage(e,s.source,r)}}class mm{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],a=i.images[r.source],o=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);if(c!==null)o=c}return n.loadTextureImage(e,r.source,o)}}class gm{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],a=i.images[r.source],o=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);if(c!==null)o=c}return n.loadTextureImage(e,r.source,o)}}class mu{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported)if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return s.then(function(a){let o=i.byteOffset||0,c=i.byteLength||0,{count:l,byteStride:u}=i,d=new Uint8Array(a,o,c);if(r.decodeGltfBufferAsync)return r.decodeGltfBufferAsync(l,u,d,i.mode,i.filter).then(function(h){return h.buffer});else return r.ready.then(function(){let h=new ArrayBuffer(l*u);return r.decodeGltfBuffer(new Uint8Array(h),l,u,d,i.mode,i.filter),h})})}else return null}}class bm{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Wn.TRIANGLES&&c.mode!==Wn.TRIANGLE_STRIP&&c.mode!==Wn.TRIANGLE_FAN&&c.mode!==void 0)return null;let r=n.extensions[this.name].attributes,a=[],o={};for(let c in r)a.push(this.parser.getDependency("accessor",r[c]).then((l)=>(o[c]=l,o[c])));if(a.length<1)return null;return a.push(this.parser.createNodeMesh(e)),Promise.all(a).then((c)=>{let l=c.pop(),u=l.isGroup?l.children:[l],d=c[0].count,h=[];for(let m of u){let g=new rt,x=new V,f=new Nt,p=new V(1,1,1),y=new fi(m.geometry,m.material,d);for(let _=0;_<d;_++){if(o.TRANSLATION)x.fromBufferAttribute(o.TRANSLATION,_);if(o.ROTATION)f.fromBufferAttribute(o.ROTATION,_);if(o.SCALE)p.fromBufferAttribute(o.SCALE,_);y.setMatrixAt(_,g.compose(x,f,p))}let v=null;for(let _ in o)if(_==="_COLOR_0"){let S=o[_];y.instanceColor=new Zn(S.array,S.itemSize,S.normalized)}else if(_!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"){if(v===null){let E=y.geometry;v=new Rt,v.name=E.name;for(let b in E.attributes)v.setAttribute(b,E.attributes[b]);for(let b in E.morphAttributes)v.morphAttributes[b]=E.morphAttributes[b];if(E.index!==null)v.setIndex(E.index);v.morphTargetsRelative=E.morphTargetsRelative;for(let b of E.groups)v.addGroup(b.start,b.count,b.materialIndex);if(E.boundingBox!==null)v.boundingBox=E.boundingBox.clone();if(E.boundingSphere!==null)v.boundingSphere=E.boundingSphere.clone();v.drawRange.start=E.drawRange.start,v.drawRange.count=E.drawRange.count,v.userData=Object.assign({},E.userData),y.geometry=v}let S=o[_];v.setAttribute(_,new Zn(S.array,S.itemSize,S.normalized))}Tt.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),h.push(y)}if(l.isGroup)return l.clear(),l.add(...h),l;return h[0]})}}var xm="glTF",ja=12,Jp={JSON:1313821514,BIN:5130562};class _m{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ja),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==xm)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ja,s=new DataView(e,ja),r=0;while(r<i){let a=s.getUint32(r,!0);r+=4;let o=s.getUint32(r,!0);if(r+=4,o===Jp.JSON){let c=new Uint8Array(e,ja+r,a);this.content=n.decode(c)}else if(o===Jp.BIN){let c=ja+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class vm{constructor(e,t){if(!t)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},o={},c={};for(let l in r){let u=gu[l]||l.toLowerCase();a[u]=r[l]}for(let l in e.attributes){let u=gu[l]||l.toLowerCase();if(r[l]!==void 0){let d=n.accessors[e.attributes[l]],h=Fr[d.componentType];c[u]=h.name,o[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(l){return new Promise(function(u,d){i.decodeDracoFile(l,function(h){for(let m in h.attributes){let g=h.attributes[m],x=o[m];if(x!==void 0)g.normalized=x}u(h)},a,c,Nn,d)})})}}class ym{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0)e.channel=t.texCoord;if(t.offset!==void 0)e.offset.fromArray(t.offset);if(t.rotation!==void 0)e.rotation=t.rotation;if(t.scale!==void 0)e.repeat.fromArray(t.scale);if(t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class Mm{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}}class _u extends Oi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=a*2,c=a*3,l=i-t,u=(n-t)/l,d=u*u,h=d*u,m=e*c,g=m-c,x=-2*h+3*d,f=h-d,p=1-x,y=f-d+u;for(let v=0;v!==a;v++){let _=r[g+v+a],S=r[g+v+o]*l,E=r[m+v+a],b=r[m+v]*l;s[v]=p*_+y*S+x*E+f*b}return s}}var E1=new Nt;class Sm extends _u{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return E1.fromArray(s).normalize().toArray(s),s}}var Wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Fr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zp={9728:$n,9729:xn,9984:Vo,9985:_r,9986:Rs,9987:Qn},$p={33071:xr,33648:Wo,10497:br},du={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},us={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},R1={CUBICSPLINE:void 0,LINEAR:Zo,STEP:ph},fu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function C1(e){if(e.DefaultMaterial===void 0)e.DefaultMaterial=new Rr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$i});return e.DefaultMaterial}function Os(e,t,n){for(let i in n.extensions)if(e[i]===void 0)t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=n.extensions[i]}function bi(e,t){if(t.extras!==void 0)if(typeof t.extras==="object")Object.assign(e.userData,t.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras)}function P1(e,t,n){let i=!1,s=!1,r=!1;for(let l=0,u=t.length;l<u;l++){let d=t[l];if(d.POSITION!==void 0)i=!0;if(d.NORMAL!==void 0)s=!0;if(d.COLOR_0!==void 0)r=!0;if(i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(e);let a=[],o=[],c=[];for(let l=0,u=t.length;l<u;l++){let d=t[l];if(i){let h=d.POSITION!==void 0?n.getDependency("accessor",d.POSITION):e.attributes.position;a.push(h)}if(s){let h=d.NORMAL!==void 0?n.getDependency("accessor",d.NORMAL):e.attributes.normal;o.push(h)}if(r){let h=d.COLOR_0!==void 0?n.getDependency("accessor",d.COLOR_0):e.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],h=l[2];if(i)e.morphAttributes.position=u;if(s)e.morphAttributes.normal=d;if(r)e.morphAttributes.color=h;return e.morphTargetsRelative=!0,e})}function I1(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,i=t.weights.length;n<i;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++)e.morphTargetDictionary[n[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function L1(e){let t,n=e.extensions&&e.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(n)t="draco:"+n.bufferView+":"+n.indices+":"+pu(n.attributes);else t=e.indices+":"+pu(e.attributes)+":"+e.mode;if(e.targets!==void 0)for(let i=0,s=e.targets.length;i<s;i++)t+=":"+pu(e.targets[i]);return t}function pu(e){let t="",n=Object.keys(e).sort();for(let i=0,s=n.length;i<s;i++)t+=n[i]+":"+e[n[i]]+";";return t}function bu(e){switch(e){case Int8Array:return .007874015748031496;case Uint8Array:return .00392156862745098;case Int16Array:return 3051850947599719e-20;case Uint16Array:return 15259021896696422e-21;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function N1(e){if(e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0)return"image/webp";if(e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var D1=new rt;class wm{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new A1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let o=a.match(/Version\/(\d+)/);i=n&&o?parseInt(o[1],10):-1,s=a.indexOf("Firefox")>-1,r=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||n&&i<17||s&&r<98)this.textureLoader=new Cr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);else this.textureLoader=new Mc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Oa(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),this.options.withCredentials||this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return Os(s,a,i),bi(a,i),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(a)})).then(function(){for(let o of a.scenes)o.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i].joints;for(let a=0,o=r.length;a<o;a++)e[r[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let r=e[i];if(r.mesh!==void 0){if(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0)n[r.mesh].isSkinnedMesh=!0}if(r.camera!==void 0)this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){if(t===void 0)return;if(e.refs[t]===void 0)e.refs[t]=e.uses[t]=0;e.refs[t]++}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(r,a)=>{let o=this.associations.get(r);if(o!=null)this.associations.set(a,o);for(let[c,l]of r.children.entries())s(l,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,r){n.load(os.resolveURL(t.uri,i.path),s,void 0,function(){r(Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let r=du[i.type],a=Fr[i.componentType],o=i.normalized===!0,c=new a(i.count*r);return Promise.resolve(new Yt(c,r,o))}let s=[];if(i.bufferView!==void 0)s.push(this.getDependency("bufferView",i.bufferView));else s.push(null);if(i.sparse!==void 0)s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView));return Promise.all(s).then(function(r){let a=r[0],o=du[i.type],c=Fr[i.componentType],l=c.BYTES_PER_ELEMENT,u=l*o,d=i.byteOffset||0,h=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,g,x;if(h&&h!==u){let f=Math.floor(d/h),p="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+f+":"+i.count,y=t.cache.get(p);if(!y)g=new c(a,f*h,i.count*h/l),y=new Sr(g,h/l),t.cache.add(p,y);x=new Zi(y,o,d%h/l,m)}else{if(a===null)g=new c(i.count*o);else g=new c(a,d,i.count*o);x=new Yt(g,o,m)}if(i.sparse!==void 0){let f=du.SCALAR,p=Fr[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,_=new p(r[1],y,i.sparse.count*f),S=new c(r[2],v,i.sparse.count*o);if(a!==null)x=new Yt(x.array.slice(),x.itemSize,x.normalized);x.normalized=!1;for(let E=0,b=_.length;E<b;E++){let M=_[E];if(x.setX(M,S[E*o]),o>=2)x.setY(M,S[E*o+1]);if(o>=3)x.setZ(M,S[E*o+2]);if(o>=4)x.setW(M,S[E*o+3]);if(o>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=m}return x})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s],a=this.textureLoader;if(r.uri){let o=n.manager.getHandler(r.uri);if(o!==null)a=o}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,r=s.textures[e],a=s.images[t],o=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,n).then(function(l){if(l.flipY=!1,l.name=r.name||a.name||"",l.name===""&&typeof a.uri==="string"&&a.uri.startsWith("data:image/")===!1)l.name=a.uri;let d=(s.samplers||{})[r.sampler]||{};return l.magFilter=Zp[d.magFilter]||xn,l.minFilter=Zp[d.minFilter]||Qn,l.wrapS=$p[d.wrapS]||br,l.wrapT=$p[d.wrapT]||br,l.generateMipmaps=!l.isCompressedTexture&&l.minFilter!==$n&&l.minFilter!==xn,i.associations.set(l,{textures:e}),l}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then((d)=>d.clone());let r=i.images[e],a=self.URL||self.webkitURL,o=r.uri||"",c=!1,l;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(d){return new Promise(function(h,m){t.parse(d,h,m)})});else{if(r.bufferView!==void 0)o=n.getDependency("bufferView",r.bufferView).then(function(d){c=!0;let h=new Blob([d],{type:r.mimeType});return o=a.createObjectURL(h),o});else if(r.uri===void 0)throw Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");l=Promise.resolve(o).then(function(d){return new Promise(function(h,m){let g=h;if(t.isImageBitmapLoader===!0)g=function(x){let f=new qt(x);f.needsUpdate=!0,h(f)};t.load(os.resolveURL(d,s.path),g,void 0,m)})})}let u=l.then(function(d){if(c===!0)a.revokeObjectURL(o);return bi(d,r),d.userData.mimeType=r.mimeType||N1(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0)r=r.clone(),r.channel=n.texCoord;if(s.extensions[xt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let o=s.associations.get(r);r=s.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),s.associations.set(r,o)}}if(i!==void 0)r.colorSpace=i;return e[t]=r,r})}assignFinalMaterial(e){let{geometry:t,material:n}=e,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,o=this.cache.get(a);if(!o)o=new La,Tn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(a,o);n=o}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,o=this.cache.get(a);if(!o)o=new Ia,Tn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(a,o);n=o}if(i||s||r){let a="ClonedMaterial:"+n.uuid+":";if(i)a+="derivative-tangents:";if(s)a+="vertex-colors:";if(r)a+="flat-shading:";let o=this.cache.get(a);if(!o){if(o=n.clone(),s)o.vertexColors=!0;if(r)o.flatShading=!0;if(i){if(o.normalScale)o.normalScale.y*=-1;if(o.clearcoatNormalScale)o.clearcoatNormalScale.y*=-1}this.cache.add(a,o),this.associations.set(o,this.associations.get(n))}n=o}e.material=n}getMaterialType(){return Rr}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],r,a={},o=s.extensions||{},c=[];if(o[xt.KHR_MATERIALS_UNLIT]){let u=i[xt.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new Ye(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Nn),a.opacity=d[3]}if(u.baseColorTexture!==void 0)c.push(t.assignTexture(a,"map",u.baseColorTexture,ui));if(a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0)c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture));r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}if(s.doubleSided===!0)a.side=Xt;let l=s.alphaMode||fu.OPAQUE;if(l===fu.BLEND)a.transparent=!0,a.depthWrite=!1;else if(a.transparent=!1,l===fu.MASK)a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5;if(s.normalTexture!==void 0&&r!==ni){if(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Ee(1,1),s.normalTexture.scale!==void 0){let u=s.normalTexture.scale;a.normalScale.set(u,u)}}if(s.occlusionTexture!==void 0&&r!==ni){if(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0)a.aoMapIntensity=s.occlusionTexture.strength}if(s.emissiveFactor!==void 0&&r!==ni){let u=s.emissiveFactor;a.emissive=new Ye().setRGB(u[0],u[1],u[2],Nn)}if(s.emissiveTexture!==void 0&&r!==ni)c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,ui));return Promise.all(c).then(function(){let u=new r(a);if(s.name)u.name=s.name;if(bi(u,s),t.associations.set(u,{materials:e}),s.extensions)Os(i,u,s);return u})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");if(t in this.nodeNamesUsed)return t+"_"+ ++this.nodeNamesUsed[t];else return this.nodeNamesUsed[t]=0,t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(o){return Qp(o,a,t)})}let r=[];for(let a=0,o=e.length;a<o;a++){let c=e[a],l=L1(c),u=i[l];if(u)r.push(u.promise);else{let d;if(c.extensions&&c.extensions[xt.KHR_DRACO_MESH_COMPRESSION])d=s(c);else d=Qp(new Rt,c,t);if(c.mode===Wn.TRIANGLE_STRIP)d=d.then((h)=>uu(h,wa));else if(c.mode===Wn.TRIANGLE_FAN)d=d.then((h)=>uu(h,yr));i[l]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],r=s.primitives,a=[];for(let o=0,c=r.length;o<c;o++){let l=r[o].material===void 0?C1(this.cache):this.getDependency("material",r[o].material);a.push(l)}return a.push(t.loadGeometries(r)),Promise.all(a).then(async function(o){let c=o.slice(0,o.length-1),l=o[o.length-1],u=[];for(let h=0,m=l.length;h<m;h++){let g=l[h],x=r[h],f,p=c[h];if(x.mode===Wn.TRIANGLES||x.mode===Wn.TRIANGLE_STRIP||x.mode===Wn.TRIANGLE_FAN||x.mode===void 0){let y=s.isSkinnedMesh===!0,v=g.hasAttribute("skinIndex")&&g.hasAttribute("skinWeight");if(y&&v===!1)console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.");if(f=y&&v?new Tr(g,p):new Ct(g,p),f.isSkinnedMesh===!0)f.normalizeSkinWeights()}else if(x.mode===Wn.LINES)f=new rc(g,p);else if(x.mode===Wn.LINE_STRIP)f=new Ar(g,p);else if(x.mode===Wn.LINE_LOOP)f=new ac(g,p);else if(x.mode===Wn.POINTS)f=new ts(g,p);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);if(Object.keys(f.geometry.morphAttributes).length>0)I1(f,s);if(f.name=t.createUniqueName(s.name||"mesh_"+e),bi(f,s),x.extensions)Os(i,f,x);t.assignFinalMaterial(f),u.push(f)}for(let h=0,m=u.length;h<m;h++)t.associations.set(u[h],{meshes:e,primitives:h});if(u.length===1){if(s.extensions)Os(i,u[0],s);return u[0]}let d=new Bt;if(s.extensions)Os(i,d,s);t.associations.set(d,{meshes:e});for(let h=0,m=u.length;h<m;h++)d.add(u[h]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(n.type==="perspective")t=new ln(hn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6);else if(n.type==="orthographic")t=new Pr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar);if(n.name)t.name=this.createUniqueName(n.name);return bi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));if(t.inverseBindMatrices!==void 0)n.push(this.getDependency("accessor",t.inverseBindMatrices));else n.push(null);return Promise.all(n).then(function(i){let s=i.pop(),r=i,a=[],o=[];for(let c=0,l=r.length;c<l;c++){let u=r[c];if(u){a.push(u);let d=new rt;if(s!==null)d.fromArray(s.array,c*16);o.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Pa(a,o)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,r=[],a=[],o=[],c=[],l=[];for(let u=0,d=i.channels.length;u<d;u++){let h=i.channels[u],m=i.samplers[h.sampler],g=h.target,x=g.node,f=i.parameters!==void 0?i.parameters[m.input]:m.input,p=i.parameters!==void 0?i.parameters[m.output]:m.output;if(g.node===void 0)continue;r.push(this.getDependency("node",x)),a.push(this.getDependency("accessor",f)),o.push(this.getDependency("accessor",p)),c.push(m),l.push(g)}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l)]).then(function(u){let d=u[0],h=u[1],m=u[2],g=u[3],x=u[4],f=[];for(let y=0,v=d.length;y<v;y++){let _=d[y],S=h[y],E=m[y],b=g[y],M=x[y];if(_===void 0)continue;if(_.updateMatrix)_.updateMatrix();let P=n._createAnimationTracks(_,S,E,b,M);if(P)for(let O=0;O<P.length;O++)f.push(P[O])}let p=new fr(s,void 0,f);return bi(p,i),p})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];if(i.mesh===void 0)return null;return n.getDependency("mesh",i.mesh).then(function(s){let r=n._getNodeRef(n.meshCache,i.mesh,s);if(i.weights!==void 0)r.traverse(function(a){if(!a.isMesh)return;for(let o=0,c=i.weights.length;o<c;o++)a.morphTargetInfluences[o]=i.weights[o]});return r})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),r=[],a=i.children||[];for(let c=0,l=a.length;c<l;c++)r.push(n.getDependency("node",a[c]));let o=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),o]).then(function(c){let l=c[0],u=c[1],d=c[2];if(d!==null)l.traverse(function(h){if(!h.isSkinnedMesh)return;h.bind(d,D1)});for(let h=0,m=u.length;h<m;h++)l.add(u[h]);if(l.userData.pivot!==void 0&&u.length>0){let h=l.userData.pivot,m=u[0];l.pivot=new V().fromArray(h),l.position.x-=h[0],l.position.y-=h[1],l.position.z-=h[2],m.position.set(0,0,0),delete l.userData.pivot}return l})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],r=s.name?i.createUniqueName(s.name):"",a=[],o=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});if(o)a.push(o);if(s.camera!==void 0)a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)}));return i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let l;if(s.isBone===!0)l=new Ra;else if(c.length>1)l=new Bt;else if(c.length===1)l=c[0];else l=new Tt;if(l!==c[0])for(let u=0,d=c.length;u<d;u++)l.add(c[u]);if(s.name)l.userData.name=s.name,l.name=r;if(bi(l,s),s.extensions)Os(n,l,s);if(s.matrix!==void 0){let u=new rt;u.fromArray(s.matrix),l.applyMatrix4(u)}else{if(s.translation!==void 0)l.position.fromArray(s.translation);if(s.rotation!==void 0)l.quaternion.fromArray(s.rotation);if(s.scale!==void 0)l.scale.fromArray(s.scale)}if(!i.associations.has(l))i.associations.set(l,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(l);i.associations.set(l,{...u})}return i.associations.get(l).nodes=e,l}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Bt;if(n.name)s.name=i.createUniqueName(n.name);if(bi(s,n),n.extensions)Os(t,s,n);let r=n.nodes||[],a=[];for(let o=0,c=r.length;o<c;o++)a.push(i.getDependency("node",r[o]));return Promise.all(a).then(function(o){for(let l=0,u=o.length;l<u;l++){let d=o[l];if(d.parent!==null)s.add(Kp(d));else s.add(d)}let c=(l)=>{let u=new Map;for(let[d,h]of i.associations)if(d instanceof Tn||d instanceof qt)u.set(d,h);return l.traverse((d)=>{let h=i.associations.get(d);if(h!=null)u.set(d,h)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let r=[],a=e.name?e.name:e.uuid,o=[];function c(h){if(h.morphTargetInfluences)o.push(h.name?h.name:h.uuid)}if(us[s.path]===us.weights){if(c(e),e.isGroup)e.children.forEach(c)}else o.push(a);let l;switch(us[s.path]){case us.weights:l=ss;break;case us.rotation:l=rs;break;case us.translation:case us.scale:l=Fs;break;default:switch(n.itemSize){case 1:l=ss;break;case 2:case 3:default:l=Fs;break}break}let u=i.interpolation!==void 0?R1[i.interpolation]:Zo,d=this._getArrayFromAccessor(n);for(let h=0,m=o.length;h<m;h++){let g=new l(o[h]+"."+us[s.path],t.array,d,u);if(i.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(g);r.push(g)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=bu(t.constructor),i=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){return new(this instanceof rs?Sm:_u)(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function F1(e,t,n){let i=t.attributes,s=new Gn;if(i.POSITION!==void 0){let o=n.json.accessors[i.POSITION],{min:c,max:l}=o;if(c!==void 0&&l!==void 0){if(s.set(new V(c[0],c[1],c[2]),new V(l[0],l[1],l[2])),o.normalized){let u=bu(Fr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let o=new V,c=new V;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let h=n.json.accessors[d.POSITION],{min:m,max:g}=h;if(m!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),h.normalized){let x=bu(Fr[h.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}e.boundingBox=s;let a=new _n;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,e.boundingSphere=a}function Qp(e,t,n){let i=t.attributes,s=[];function r(a,o){return n.getDependency("accessor",a).then(function(c){e.setAttribute(o,c)})}for(let a in i){let o=gu[a]||a.toLowerCase();if(o in e.attributes)continue;s.push(r(i[a],o))}if(t.indices!==void 0&&!e.index){let a=n.getDependency("accessor",t.indices).then(function(o){e.setIndex(o)});s.push(a)}if(bt.workingColorSpace!==Nn&&"COLOR_0"in i)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bt.workingColorSpace}" not supported.`);return bi(e,t),F1(e,t,n),Promise.all(s).then(function(){return t.targets!==void 0?P1(e,t.targets,n):e})}var Tm=function(){var e="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",n=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=="object")return{supported:!1};var s=WebAssembly.validate(n)?o(t):o(e),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){var y=new Uint8Array(p.length);for(var v=0;v<p.length;++v){var _=p.charCodeAt(v);y[v]=_>96?_-97:_>64?_-39:_+4}var S=0;for(var v=0;v<p.length;++v)y[S++]=y[v]<60?i[y[v]]:(y[v]-60)*64+y[++v];return y.buffer.slice(0,S)}function c(p,y,v,_,S,E,b){var M=p.exports.sbrk,P=_+3&-4,O=M(P*S),D=M(E.length),k=new Uint8Array(p.exports.memory.buffer);k.set(E,D);var F=y(O,_,S,D,E.length);if(F==0&&b)b(O,P,S);if(v.set(k.subarray(O,O+_*S)),M(O-M(0)),F!=0)throw Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],h=0;function m(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(v){var _=v.data;y.pending-=_.count,y.requests[_.id][_.action](_.value),delete y.requests[_.id]},y}function g(p){var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+f.name+";"+c.toString()+f.toString(),v=new Blob([y],{type:"text/javascript"}),_=URL.createObjectURL(v);for(var S=d.length;S<p;++S)d[S]=m(_);for(var S=p;S<d.length;++S)d[S].object.postMessage({});d.length=p,URL.revokeObjectURL(_)}function x(p,y,v,_,S){var E=d[0];for(var b=1;b<d.length;++b)if(d[b].pending<E.pending)E=d[b];return new Promise(function(M,P){var O=new Uint8Array(v),D=++h;E.pending+=p,E.requests[D]={resolve:M,reject:P},E.object.postMessage({id:D,count:p,size:y,source:O,mode:_,filter:S},[O.buffer])})}function f(p){var y=p.data;self.ready.then(function(v){if(!y.id)return self.close();try{var _=new Uint8Array(y.count*y.size);c(v,v.exports[y.mode],_,y.count,y.size,y.source,v.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:_},[_.buffer])}catch(S){self.postMessage({id:y.id,count:y.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,y,v,_,S){c(r,r.exports.meshopt_decodeVertexBuffer,p,y,v,_,r.exports[l[S]])},decodeIndexBuffer:function(p,y,v,_){c(r,r.exports.meshopt_decodeIndexBuffer,p,y,v,_)},decodeIndexSequence:function(p,y,v,_){c(r,r.exports.meshopt_decodeIndexSequence,p,y,v,_)},decodeGltfBuffer:function(p,y,v,_,S,E){c(r,r.exports[u[S]],p,y,v,_,r.exports[l[E]])},decodeGltfBufferAsync:function(p,y,v,_,S){if(d.length>0)return x(p,y,v,u[_],l[S]);return a.then(function(){var E=new Uint8Array(p*y);return c(r,r.exports[u[_]],E,p,y,v,r.exports[l[S]]),E})}}}();var U1=new xu().setMeshoptDecoder(Tm),{PI:O1,sin:ks,cos:Dc}=Math,zi=(e,t,n)=>hn.smoothstep(n,e,t),Am=new V,At=(e)=>({value:e});function Em(e,t,n,i,s,r,a=yu,o=!1,c=!1,l=!1){let u={effect:a,used:At(o),reflector:At(c),pilots:At(e.name==="pilots"),vote:At(e.name==="vote"),cap:At(e.name==="cartilage"),illustration:At(!!r),lensWorld:At(r?.matrixWorld||new rt),gilding:At(e.name==="gilding"),throat:At(e.name==="throat"),roof:At(e.name==="roof"),paint:At(e.map||null),relief:At(e.normalMap||null),glaze:At(e.roughnessMap||null),base:At(e.color.clone()),varnish:At(e.roughness??.7),scaleN:At(Math.abs(e.normalScale?.x??1)),hasMap:At(!!e.map),hasNormal:At(!!e.normalMap),hasORM:At(!!e.roughnessMap),emit:At(e.emissive.clone().multiplyScalar(e.emissiveIntensity)),blend:t,far:At(n),glow:i,clear:At(e.transparent),pearl:At(e.name==="bone"),alpha:At(e.opacity),pan:s??yu,painted:At(!!s),niche:At(l)};return new Ut({side:Xt,uniforms:u,vertexColors:!0,transparent:e.transparent,depthWrite:e.depthWrite,vertexShader:`
 #include <common>
 #include <skinning_pars_vertex>
 uniform mat4 lensWorld;
 varying vec2 tc,dial;varying vec3 dye,norm,point,objectPoint;
 uniform bool illustration,reflector,used;
 uniform float effect,pan;
 void main(){
  vec3 transformed=position,objectNormal=normal;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  if(used)transformed.y-=effect;
  objectPoint=position;tc=uv;dye=color.rgb;
  #ifdef USE_INSTANCING_COLOR
   dye*=instanceColor;
  #endif
  #ifdef USE_INSTANCING
   objectNormal=mat3(instanceMatrix)*objectNormal;transformed=(instanceMatrix*vec4(transformed,1.)).xyz;
  #endif
  norm=normalize(normalMatrix*objectNormal);
  point=(modelViewMatrix*vec4(transformed,1.)).xyz;
  // The lens forms an enlarged image on its front surface. Preserve
  // internal depth so the cap, menisci and ligaments occlude one another.
  dial=vec2(0.);
  if(illustration){
   vec3 model=(modelMatrix*vec4(transformed,1.)).xyz;
   vec3 local=transpose(mat3(lensWorld))*(model-lensWorld[3].xyz);
   dial=local.xy*1.44;
   point=(viewMatrix*lensWorld*vec4(dial,.071+.03*local.z,1.)).xyz;
  }else if(reflector){
   // Project the curved glass onto the same plane as the scan.
   vec3 eye=transpose(mat3(modelMatrix))*(cameraPosition-modelMatrix[3].xyz);
   float t=(.071-eye.z)/(position.z-eye.z);
   dial=eye.xy+t*(position.xy-eye.xy);
  }
  gl_Position=projectionMatrix*vec4(point,1.);
  gl_Position.x+=pan*gl_Position.w;
 }`,fragmentShader:`
 uniform sampler2D paint,relief,glaze;
 uniform bool hasMap,hasNormal,hasORM,far,clear;
 uniform float varnish,blend,glow,scaleN,alpha,effect;
 uniform bool used,pilots,vote,reflector;
 uniform bool painted,niche,pearl,gilding,throat,roof,cap;
 uniform vec3 base,emit;
 varying vec2 tc,dial;varying vec3 dye,norm,point,objectPoint;
 uniform bool illustration;
 void main(){
  if(illustration&&dot(dial,dial)>4.95)discard;
  // Complementary screen-door coverage. Near and far animate from the same clock.
  if(blend>0. && blend<1.){
   float sampleAt=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
   if(far==(sampleAt<blend)) discard;
  }
  if(used&&objectPoint.y<effect)discard;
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
  if(painted){
   float band=ray.y+.21*ray.x;
   if(color.b>color.r*1.35&&color.g<.08){
    float shine=max(0.,dot(n,normalize(vec3(.7,-.49,.21))));
    c=color*light+vec3(.27,.096,.32)*pow(shine,4.)+vec3(.19,.081,.21)*edge;
   }
   float stripe=exp(-19.*abs(band-.31));
   c+=vec3(.93,.73,.45)*stripe*(1.-rough)*.144*smoothstep(.22,.62,ray.x+.35);
   c+=vec3(.75,.93,1.)*pow(edge,1.6)*.15;
   float occlusion=smoothstep(-.8,.85,n.y*.72+n.x*(-.36)+n.z*.22);
   c*=mix(vec3(.58,.7,.84),vec3(1.13,1.06,1.),occlusion);
   c+=.071*vec3(1.,.72,.44)*pow(max(0.,dot(n,key)),7.);
   vec3 u=objectPoint;
   float stroke=u.y*81.+21.*u.x+12.*u.z+2.7*sin(u.x*4.+u.y*11.);
   c*=.976+.021*cos(stroke)+.013*sin(stroke*2.52);
   if(niche&&u.z<-1.3&&dye.b>dye.r){
    // Reflected river light dies away under the vault. The socket
    // casts a short, soft shadow down the back wall.
    vec2 p=u.xy;
    float arch=length(vec2(p.x,max(p.y-2.423,0.)));
    float bounce=(1.-smoothstep(.82,1.76,arch))*smoothstep(-.46,.36,p.y);
    float shaft=exp(-.51*dot(p-vec2(-.42,1.09),p-vec2(-.42,1.09)));
    float contact=smoothstep(.32,.68,length(p-vec2(.82,2.77)));
    c=mix(vec3(.006,.009,.028),vec3(.039,.099,.206)+shaft*vec3(.021,.116,.14),bounce*contact);
   }
   if(illustration){
    float facing=clamp(dot(n,key)*.57+.43,0.,1.);
    float shade=pow(dye.r,2.1)*(.74+.26*max(0.,dot(n,eye)));
    vec3 ivory=mix(vec3(.073,.123,.164),vec3(1.05,.96,.78),facing);
    vec3 blueRim=vec3(.061,.155,.224)*pow(edge,.75)*(.42+.58*side);
    vec3 surface=base*(vec3(.19,.28,.41)+vec3(.79,.76,.71)*facing);
    if(cap)surface=mix(surface,ivory*vec3(.68,.91,.98),.45+.28*n.y);
    c=(pearl?ivory:surface)*shade+blueRim;
    c+=shade*(vec3(.57,.49,.32)*pow(max(0.,dot(ray,key)),24.)+
      vec3(.38,.68,.77)*pow(max(0.,dot(ray,normalize(vec3(.79,.48,.32)))),20.));
    c*=1.-.33*smoothstep(1.97,2.31,length(dial));
   }
   if(illustration||reflector){
    vec2 d=dial;
    if(reflector){
     // Light through a smoke-tinted pane. A strip of sky catches its
     // upper left edge, with a much softer bounce off the river below.
     float r=length(d);
     float lip=smoothstep(1.48,2.31,r);
     float arc=exp(-92.*pow(abs(r-1.95),2.))*smoothstep(2.42,2.7,d.y-d.x);
     vec2 bounce=(d-vec2(1.19,-1.2))*vec2(1.75,1.22);
     c=mix(vec3(.004,.033,.049),vec3(.041,.15,.156),lip);
     c+=vec3(.106,.165,.161)*exp(-dot(bounce,bounce));
     c+=vec3(.76,.88,.79)*arc+.036*vec3(.7,1.,1.)*stripe;
     see=alpha+.089*lip;
    }
    // The sweep is drawn on the bone and the glass, under the rim.
    float scan=abs(d.y-mix(1.23,-.195,effect));
    float sweep=(1.-smoothstep(.011,.028,scan))+.39*exp(-23.*scan);
    float mark=length(d-vec2(.497,-.195));
    float found=.9+.1*smoothstep(.86,1.,effect);
    float iris=(1.-smoothstep(.043,.079,mark))+.72*(1.-smoothstep(.012,.029,abs(mark-.159)));
    float aperture=1.-smoothstep(2.12,2.24,length(d));
    c=mix(c,vec3(.55,1.04,1.),aperture*sweep*(1.-.39*found));
    c=mix(c,vec3(1.75,.243,.012),found*iris);
    c+=found*vec3(1.25,.44,.037)*exp(-11.*mark);
   }
   if(roof){
    c=vec3(.94,.118,.004)*(.43+1.05*lit)+vec3(.46,.19,.015)*pow(max(0.,n.y),5.);
    c+=vec3(.89,.46,.085)*spec+.091*vec3(1.,.32,.08)*stripe;
   }
   if(gilding){
    float a=atan(n.x,n.z);
    float sun=pow(max(0.,cos(a+.46-.12*n.y)),46.);
    float bounce=pow(max(0.,cos(a-.91)),19.);
    float horizon=exp(-19.*abs(ray.y-.28));
    vec3 gild=mix(vec3(.29,.069,.004),vec3(1.18,.59,.049),.55+.45*sin(a*2.-.72));
    c=gild*(.55+.47*n.y+.12*cos(n.y*13.)) + vec3(1.,.75,.26)*horizon;
    c+=vec3(2.5,1.74,.81)*sun+vec3(.49,.29,.12)*bounce;
    c*=.93+.07*cos(a*34.);
   }
   if(throat){
    float rim=pow(clamp(length(objectPoint-vec3(-1.804,.077,2.436)),0.,1.),4.);
    float hot=pow(max(0.,dot(n,normalize(vec3(-.48,.88,.4)))),4.);
    float opening=smoothstep(.011,.425,color.b);
    c=mix(vec3(.019,.007,.044),vec3(.124,.041,.19),opening);
    c+=vec3(.186,.104,.216)*hot*rim+vec3(.057,.025,.089)*edge;
   }else if(!illustration&&color.b>color.r*1.35&&color.g<.04&&color.r>.048){
    vec3 plum=mix(vec3(.045,.015,.087),vec3(.132,.043,.19),smoothstep(.055,.265,color.r));
    c=plum*(.6+.84*lit)+vec3(.072,.048,.095)*pow(max(0.,dot(n,key)),5.)+.047*edge;
   }
   if(vote)c=color*(.83+.31*lit)+vec3(.044,.027,.014)*spec;
   if(pilots)c=mix(vec3(.016,.039,.056),color*1.65,used?(1.-glow)*2.38:glow);
   if(clear&&!reflector){
    float streak=exp(-16.*abs(ray.x-.35*ray.y+.73));
    c+=vec3(.77,.94,1.)*streak;
    see=.58*alpha+.39*edge+.36*stripe+.44*streak;
    if(!used){
     vec2 spot=(objectPoint.xy-vec2(.38,.855))*vec2(1.75,.29);
     float aura=glow*exp(-8.*dot(spot,spot));
     c+=vec3(.67,.46,.146)*aura;
     see+=.125*aura;
    }
   }
  }
  float fog=1.-exp(-pow(max(0.,length(point)-38.)*.008,1.76));
  c=mix(c,vec3(.81,.496,.378),fog);
  gl_FragColor=vec4(c,see);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`})}var vu={},Pm=(e)=>`./${e}.glb.gz?v=4330703c`;async function k1(e,t){let n=await vu[e];delete vu[e];let i=await(n?.ok?n.arrayBuffer():ao(Pm(e)));if(new Uint8Array(i)[0]===31)i=await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return await t?.(),U1.parseAsync(i,"")}var yu=At(0);async function Rm(e,t,n){let i=await k1(e+(t?"-far":""),n),s=i.scene,r=(g)=>s.getObjectByName(g),a=new Sc(s),o=At(1),c=At(0),l=At(0),u=new Set,d=new Map;for(let g of i.animations)a.clipAction(g).play();if(e==="budgie")r("CoinTrail").removeFromParent(),r("Courier").parent.position.set(0,0,0);let h=ii[e]?At(0):null;if(h)s.position.copy(ii[e].origin),s.rotation.y=ii[e].yaw??0;if(e==="pony")s.position.set(43.14,10.06,-140.25),s.scale.setScalar(3.24);if(e==="sudoku")s.position.set(22,2.88,-116),s.scale.setScalar(5.967);let m=r("MissingFive");return s.traverse((g)=>{if(!g.isMesh)return;let x=g.material;for(let S of[x.map,x.normalMap,x.roughnessMap])if(S)S.anisotropy=4,u.add(S);if(g.parent===m){g.material=Em(x,o,t,c);return}let f=g.parent.name==="Workshop",p=x.name==="optic",y=e==="jointlens"&&["bone","cartilage","meniscus","ligament"].includes(x.name)?r("Lens"):null;if(h&&e!=="jointlens")g.frustumCulled=!1;let v=g.name==="Arch_plaster",_=f||p||v?g:x;if(!d.has(_))d.set(_,Em(x,o,t,x.name==="light"||x.name==="pilots"||x.name==="glass"?c:yu,h,y,l,f,p,v));g.material=d.get(_)}),{root:s,find:r,mixer:a,glow:c,blend:o,textures:u,pan:h,effect:l}}function Ka(e,t,n,i,s,r,a=.48){let o=new Ut({transparent:!0,depthWrite:!1,uniforms:{density:At(a)},vertexShader:"varying vec2 p; void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p; uniform float density; void main(){float a=max(0.,1.-dot(p,p));gl_FragColor=vec4(.134,.087,.197,a*a*density);}"}),c=new Ct(new Ui(s,r),o);return c.rotation.x=-O1/2,c.position.set(t,n,i),e.add(c),c}function B1(e){let t=new Bt;e.add(t),t.position.set(43.14,10.06,-140.25),t.scale.setScalar(3.24),Ka(t,-.028,.105,0,1.46,.75,.49);for(let[l,u]of[[.035,.12],[-.11,-.05],[-.26,-.22]])Ka(t,l,.106,u,.361,.33,.79);Ka(t,0,-.002,0,2.7,2.71,.6);let n=new Bt;e.add(n),n.position.set(22,2.88,-116),n.scale.setScalar(5.967);for(let l of[-1,1])for(let u of[-.61,.75])Ka(n,l*1.36,.375,u,.67,.67,.72);let i=new ic(new Ea({color:16756007,transparent:!0,depthWrite:!1,blending:va})),s=document.createElement("canvas");s.width=s.height=64;let r=s.getContext("2d"),a=r.createRadialGradient(32,32,1,32,32,32);a.addColorStop(0,"#fff"),a.addColorStop(.42,"#ffffff6b"),a.addColorStop(1,"#ffffff00"),r.fillStyle=a,r.fillRect(0,0,64,64),i.material.map=new cc(s),e.add(i);let o=i.clone();o.material=i.material.clone(),o.position.set(22,7.77,-115.28),o.scale.setScalar(4.44),e.add(o);let c=Ka(n,0,.683,.102,.456,.456,.68);return c.rotation.x+=.277,(l,u)=>{if(t.visible=l>1.3,n.visible=l>.88&&l<2.66,o.visible=i.visible=!!u&&n.visible,!i.visible)return;let d=u.find("MissingFive");d.localToWorld(Am.set(0,.039,0)),i.position.copy(Am),i.position.y-=.53,i.position.z-=.33;let h=d.position.y;i.scale.setScalar(5.8+h*2.35),i.material.opacity=.23+.127*u.glow.value,o.material.opacity=.49+.23*h,c.material.uniforms.density.value=.66-.42*h}}var Cm=[-1,0,1].flatMap((e)=>[-1,0,1].flatMap((t)=>[-1,0,1].map((n)=>new V(e,t,n)))).filter((e)=>e.lengthSq());function z1(e){let t=[],n=new V;e.root.updateMatrixWorld(!0);for(let i of["WingL","WingR","Tail","Head","Letter"]){let s=e.find(i),r=s.matrixWorld.clone().invert(),a=Cm.map(()=>[-1/0,new V]);s.traverse((o)=>{if(!o.isMesh)return;let c=o.geometry.attributes.position,l=r.clone().multiply(o.matrixWorld);for(let u=0;u<c.count;u+=2)n.fromBufferAttribute(c,u).applyMatrix4(l),Cm.forEach((d,h)=>{let m=n.dot(d);if(m>a[h][0])a[h][0]=m,a[h][1].copy(n)})});for(let o of a)t.push([s,o[1]])}return t}var G1=new V,H1=new Nt;function W1(e,t,n){let i=Math.tan(e.fov*Math.PI/360)*.946,s=i*e.aspect,r=-1/0,a=1/0,o=-1/0,c=1/0;t.updateMatrixWorld(!0);for(let[u,d]of n){let h=G1.copy(d).applyMatrix4(u.matrixWorld).applyMatrix4(e.matrixWorldInverse);r=Math.max(r,s*h.z-h.x),a=Math.min(a,-s*h.z-h.x),o=Math.max(o,i*h.z-h.y),c=Math.min(c,-i*h.z-h.y)}let l=Math.max(0,(r-a)/(2*s),(o-c)/(2*i));t.position.x+=Math.max(r-l*s,Math.min(0,a+l*s)),t.position.y+=Math.max(o-l*i,Math.min(0,c+l*i)),t.position.z-=l}function V1(e,t,n,i){let s=new Bt;t.add(s);let r=new _n(new V(22,5,-116),15),a=new _n(new V(43.14,12.88,-140.25),5.6),o={budgie:!0,sudoku:!0,pony:!0},c={budgie:{},sudoku:{},pony:{}};for(let x of ls)c[x]={};let l=qp();function u(x,f,p){if(x==="budgie")f.tips=z1(f);f.born=performance.now(),c[x][p?"far":"near"]=f,f.root.visible=!1,(x==="budgie"?s:e).add(f.root),n()}function d(x,f,p,y){let v=c[x];if(!v.near)f=0;if(!v.far)f=1;if(v.near&&v.far&&!ii[x]){let _=v.near.born>v.far.born?v.near:v.far,S=zi(0,320,performance.now()-_.born);if(f=_===v.near?f*S:1-(1-f)*S,S<1)requestAnimationFrame(n)}for(let _ of[v.near,v.far]){if(!_)continue;if(_.root.visible=o[x]&&(_===v.near?f>0:f<1),_.root.visible)_.blend.value=f,_.mixer.setTime(p),y(_)}return f>0?v.near:v.far}function h(x,f,p,y,v,_,S,E,b,M,P){o.pony=b.intersectsSphere(a),o.sudoku=b.intersectsSphere(r);let O=1-zi(.09,.56,x),D=d("budgie",Math.max(E,zi(.39,.575,y)),p,(F)=>{let A=F.find("Courier"),I=F.find("Head"),R=F.find("Letter"),C=zi(-.32,.81,Dc(_));A.rotation.set(-.06-.231*C,.676*C,.015,"YXZ"),I.rotation.set(.16*C,-.578*C-.205*O+.082*ks(p*1.6),.155*C+.061*ks(p*1.87),"YXZ");let Y=F.find("Tail");Y.rotation.x=-.267+.048*(1-Dc(2*p*Math.PI));let B=ks(p*7.64)*(.094+.403*(.5+.5*Dc(p*2.35))**2);for(let z of[-1,1])F.find(z===1?"WingR":"WingL").rotation.set(.153*C+.249*(1-C),-.518*C-.035*(1-C),-.085*C+z*(B*(1-.59*O)-.285*O-.136*(1-C)),"YXZ");R.visible=!0,R.position.set(.209-v*(S?1.06:.48),-.29-v*.668,.733+v*1.26),R.rotation.set(-.21+.047*ks(p*3.25),.087-.21*v,-.117-.126*v+.028*ks(p*2.9)),R.scale.setScalar(.883+(S?.457:.654)*v)});W1(t,s,D.tips),l(M,p,P,d,o,s);let k=d("sudoku",1-zi(.245,.43,Math.abs(f-2)),p,(F)=>{let A=F.find("MissingFive"),I=A.position.y;A.quaternion.slerp(H1,1-zi(.11,.29,I)),A.scale.setScalar(1+zi(.11,.85,I)*.49),A.position.z=-(S?1.47:1.236)*zi(.11,.843,I),F.glow.value=.68+.62*Math.exp(-I*4.8)+.12*ks(3*p)});d("pony",1-zi(.25,.455,Math.abs(f-3)),p,(F)=>{for(let A of[-1,1]){let I=F.find("Ear"+A);I.rotation.z=-A*(.44+.29*ks(p*16)*Math.pow(.5+.5*Dc(p*2+A),14))}}),i(f,o.sudoku?k:null)}return{courier:s,run:h,add:u,readyAt:()=>ls.every((x)=>!o[x]||c[x].near||c[x].far),due:(x)=>ls.some((f)=>!c[f].near&&!c[f].far&&Math.abs(x-ii[f].stop)<2.3)}}async function Im(e,t,n,i,s,r){let{courier:a,run:o,add:c,readyAt:l,due:u}=V1(t,n,i,B1(t));await Promise.all([["budgie",!1],["sudoku",!0],["pony",!0]].map(async([P,O])=>c(P,await Rm(P,O),O)));let h=()=>new Promise((P)=>requestAnimationFrame(P)),m=()=>!u(r())&&(document.body.classList.contains("in-flight")||s());async function g(){while(m())await h()}async function x(){await new Promise((P)=>requestAnimationFrame(()=>"requestIdleCallback"in window?requestIdleCallback(P,{timeout:160}):setTimeout(P,16))),await g()}let f;function p(P){let O=[];return P.traverse((D)=>{if(D.isMesh||D.isPoints)O.push(D)}),O}async function y(P){let O=p(P);while(O.length)await new Promise((D)=>{f={pending:O,resolve:D},i()})}function v(){if(!f||m()){if(f)requestAnimationFrame(i);e.render(t,n);return}let{pending:P,resolve:O}=f;f=null;try{_(P,t,9e3)}finally{O()}}function _(P,O,D){let k=new Bt,F=new Map,A=new Set;O.traverseVisible((R)=>A.add(R.geometry));let I=0;while(P.length&&(!I||I+P[0].geometry.attributes.position.count<D)){let R=P.shift(),C=R.geometry;if(F.has(C)||A.has(C))continue;I+=C.attributes.position.count,F.set(C,C.drawRange.count),C.drawRange.count=0;let Y=R.isPoints?new ts(C,R.material):R.isInstancedMesh?new fi(C,R.material,0):R.isSkinnedMesh?new Tr(C,R.material):new Ct(C,R.material);if(R.isSkinnedMesh)Y.bind(R.skeleton,R.bindMatrix);if(R.isInstancedMesh)Object.assign(Y,{count:R.count,instanceMatrix:R.instanceMatrix,instanceColor:R.instanceColor});Y.frustumCulled=!1,k.add(Y)}O.add(k);try{e.render(O,n)}finally{O.remove(k);for(let[R,C]of F)R.drawRange.count=C}}async function S(P,O){let D=await Rm(P,O,x);await x(),await e.compileAsync(D.root,n,t);for(let k of D.textures){if(!O)await x();e.initTexture(k)}await y(D.root),c(P,D,O)}let E=(P)=>console.warn("Flight detail unavailable",P);async function b(){await x();for(let P of ls)await S(P,!0).catch(E);for(let P of["unyoke","sudoku","pony","jointlens","trustme"]){await x();try{await S(P,!1)}catch(O){E(O)}}await S("budgie",!0).catch(E),performance.mark("flight-rehearsed")}await e.compileAsync(t,n),performance.mark("flight-city-start"),_(p(t),new Mr,1/0),performance.measure("flight-city","flight-city-start");function M(){for(let P of[...ls.map((O)=>O+"-far"),...ls,"sudoku","pony","budgie-far"])vu[P]=fetch(Pm(P),{priority:"low"}).catch(()=>null);requestAnimationFrame(b)}return{courier:a,run:o,rehearse:M,render:v,readyAt:l}}var Ya=new V;function Vn(e,t,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ya.copy(t),Ya[i]=0,Ya.normalize();let l=.5*a/(a+o),u=1-Ya.angleTo(e)/c;if(Math.sign(Ya[n])===1)return u*l;else return o/(a+o)+l+l*(1-u)}class Fc extends pi{constructor(e=1,t=1,n=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new V,c=new V,l=new V(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,m=u.length/6,g=new V,x=.5/r;for(let f=0,p=0;f<u.length;f+=3,p+=2)switch(o.fromArray(u,f),c.copy(o),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[f+0]=l.x*Math.sign(o.x)+c.x*s,u[f+1]=l.y*Math.sign(o.y)+c.y*s,u[f+2]=l.z*Math.sign(o.z)+c.z*s,d[f+0]=c.x,d[f+1]=c.y,d[f+2]=c.z,Math.floor(f/m)){case 0:g.set(1,0,0),h[p+0]=Vn(g,c,"z","y",s,n),h[p+1]=1-Vn(g,c,"y","z",s,t);break;case 1:g.set(-1,0,0),h[p+0]=1-Vn(g,c,"z","y",s,n),h[p+1]=1-Vn(g,c,"y","z",s,t);break;case 2:g.set(0,1,0),h[p+0]=1-Vn(g,c,"x","z",s,e),h[p+1]=Vn(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),h[p+0]=1-Vn(g,c,"x","z",s,e),h[p+1]=1-Vn(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),h[p+0]=1-Vn(g,c,"x","y",s,e),h[p+1]=1-Vn(g,c,"y","x",s,t);break;case 5:g.set(0,0,-1),h[p+0]=Vn(g,c,"x","y",s,e),h[p+1]=1-Vn(g,c,"y","x",s,t);break}}static fromJSON(e){return new Fc(e.width,e.height,e.depth,e.segments,e.radius)}}var{sin:Ot,cos:zt,PI:Uc}=Math,ds=2*Uc;function Lm(e,t,n){let i=new Bt;e.add(i),i.position.set(0,4.49,-84);let s=new Er([[0,-.116],[.573,-.116],[.601,-.144],[.638,-.167],[.706,-.151],[.732,-.104],[.732,.104],[.706,.151],[.638,.167],[.601,.144],[.573,.116],[0,.116]].map(([F,A])=>new Ee(F,A)),48).rotateX(Uc/2),r=new Ut({vertexShader:`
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
 }`}),a=new fi(s,r,13),o=[];i.add(a);for(let F=0;F<13;F++){let A=F*ds/13,I=new Tt;I.position.set(3.84*zt(A),3.84*Ot(A),-1.17*Ot(2*A)),o.push(I)}let c=[];for(let F=0;F<13;F++){let A=F*ds/13,I=3.84*zt(A),R=-84-1.17*Ot(A*2);for(let C=0;C<8;C++){let Y=.14+.46*(.5+.5*zt(F*13+C*4.9));c.push(new Ui(Y,.025+.016*(C%3)).rotateX(-Uc/2).translate(I+.27*Ot(C+F*4),-.131,R+.254*C))}}e.add(new Ct(hu(c),new ni({color:16768389,toneMapped:!1})));let l=new Bt,u=new Bt;e.add(l,u),l.position.set(43.14,10.06,-140.25),u.position.set(22,0,-116);let d=213,h=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,m=new Ut({vertexColors:!0,side:Xt,uniforms:{atlas:{value:t}},vertexShader:`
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
  }`}),g=[];function x(F,A){let I=F.attributes.position,R=F.attributes.normal,C=new Float32Array(I.count*3),Y=new Ye(A);for(let B=0;B<I.count;B++){let z=.66+.155*R.getZ(B)+.54*R.getY(B)-.25*R.getX(B);C[B*3]=Y.r*z,C[B*3+1]=Y.g*(.07+z*.88),C[B*3+2]=Y.b*(.35+z*.57)}F.setAttribute("color",new Yt(C,3)),g.push(F.index?F.toNonIndexed():F)}function f(F){let A=new Ct(hu(g),m);F.add(A),g.length=0}let p=[15911062,16767143,16106897,16768688];function y(F,A,I,R,C,Y,B=0,z=.047){x(new Fc(F,A,I,1,z).rotateY(B).translate(R,C,Y),p[Math.floor(h()*4)])}for(let F=0;F<3;F++)for(let A=0;A<8;A++){let I=(A-3.5)*2.29;for(let R of[-1,1])y(2.269,.954,1.14,I,F*.97+.455,R*9.14),y(2.164,.954,.88,R*8.81,F*.97+.455,(A-3.5)*2.183,Uc/2)}x(new pi(17.78,3.02,18.55).translate(0,1.36,0),12160360),f(u),x(new Ls(10.94,15.92,10.24,64).translate(0,-5.18,0),2446153);let v=[13889786,16770723,12248557,15135950,16773335];for(let F=0;F<3;F++)for(let A=0;A<31;A++){let I=ds*(A+.491*F)/31,R=12.02+F*1.52+h()*.63,C=2.06+h()*.69,Y=4.16+h()*1.08,B=(h()-.5)*.064;n(Ot(I+B)*R,-2.36-F*3.47+h()*.65,zt(I+B)*R,Y,C,v[(A+F*3)%5])}x(new Ls(10.98,10.98,.16,64).translate(0,-.081,0),15911315);for(let F=0;F<28;F++){let A=ds*F/28;if(y(2.364,.59,.79,10.75*Ot(A),.13,10.75*zt(A),A),y(2.373,.18,.91,10.75*Ot(A),.48,10.75*zt(A),A),F%3===0)x(new Ls(.49,.53,1.31,18).translate(10.72*Ot(A),.646,10.72*zt(A)),16768697)}f(l);let _=[],S=[],E=[],b=[];function M(F,A,I,R,C){for(let Y=0;Y<6;Y++){let B=C+Y*2.39,z=R*(.51+.61*h()),Z=.303*z,ce=_.length/3,K=Ot(B)*z,se=zt(B)*z,ve=(.16+h()*.65)*z,Se=new Ye().lerpColors(new Ye(2316083),new Ye(12638277),.19+.57*h());P(F,A,I,Se.clone().multiplyScalar(.48)),P(F+K*.44+Z*zt(B),A+ve*.51,I+se*.44-Z*Ot(B),Se),P(F+K,A+ve,I+se,Se.clone().multiplyScalar(.84)),P(F+K*.44-Z*zt(B),A+ve*.51,I+se*.44+Z*Ot(B),Se),P(F+K*.51,A+ve*.66+z*.12,I+se*.51,Se.clone().multiplyScalar(1.48)),b.push(ce,ce+1,ce+4,ce+1,ce+2,ce+4,ce+2,ce+3,ce+4,ce+3,ce,ce+4)}}function P(F,A,I,R){_.push(F,A,I),S.push(R.r,R.g,R.b)}function O(F,A,I){let R=Math.ceil((I-A)*F*2.7),C=_.length/3,Y=[[-.48,-.02,.16],[-.48,.65,.38],[-.401,.837,.79],[0,.897,1.24],[.401,.837,.93],[.48,.65,.51],[.48,-.02,.13]];for(let B=0;B<=R;B++){let z=A+(I-A)*B/R;for(let[Z,ce,K]of Y)P(Ot(z)*(F+Z),ce,zt(z)*(F+Z),new Ye(7643425).multiplyScalar(K));if(B===0)continue;for(let Z=0;Z<6;Z++){let ce=C+B*7+Z;E.push(ce-7,ce,ce+1,ce-7,ce+1,ce-6)}}for(let B of[A,I]){let z=F*Ot(B),Z=F*zt(B),ce=new Er(Y.slice(3).reverse().map(([K,se])=>new Ee(K,se)),16);x(ce.translate(z,0,Z),7578406);for(let K=0;K<21;K++){let se=K*2.399,ve=.391*Math.sqrt(K/21);M(z+ve*zt(se),.892-.14*ve,Z+ve*Ot(se),.137+.045*zt(se),se)}for(let K=0;K<19;K++){let se=K*2.399;M(z+.426*zt(se),.12+.74*h(),Z+.426*Ot(se),.219,se)}}for(let B=0;B<Math.ceil((I-A)*F*113);B++){let z=A+h()*(I-A),Z=h(),ce=h()<.5?-1:1,K=F+ce*Math.min(.467,Z*1.1),se=.923-Math.max(0,Z-.232)*.22-Math.max(0,Z-.49)*1.162,ve=K*Ot(z),Se=K*zt(z),Ce=.111+h()*.143,_e=Ot(z)*ce*Ce*(1.18-Z),$e=zt(z)*ce*Ce*(1.18-Z),Je=zt(z)*Ce*.58,W=-Ot(z)*Ce*.58,X=-Z*Ce-.046,U=new Ye().lerpColors(new Ye(1923118),new Ye(12114486),.41+h()*.48-Z*.65),G=_.length/3;P(ve,se,Se,U.clone().multiplyScalar(.52)),P(ve+_e*.5+Je,se+.43*X,Se+$e*.5+W,U),P(ve+_e,se+X,Se+$e,U.clone().multiplyScalar(.65)),P(ve+_e*.5-Je,se+.43*X,Se+$e*.5-W,U),P(ve+_e*.53+.044*Ot(z)*ce,se+.43*X+.052,Se+$e*.53+.044*zt(z)*ce,U.clone().multiplyScalar(1.38)),b.push(G,G+1,G+4,G+1,G+2,G+4,G+2,G+3,G+4,G+3,G,G+4)}}for(let F=0;F<3;F++)for(let A=0;A<3;A++){let I=F*.84+A*ds/3;O(4.33+2.227*F,I+.149,I+ds/3-.148)}for(let F=0;F<27;F++){let A=1.62+h()*2.94,I=11.8+h()*1.7,R=h()*2.51,C=Ot(A)*I,Y=zt(A)*I;n(C,R-.51,Y,3.04,1.46,v[F%5]);for(let B=0;B<19;B++){let z=B*2.399,Z=h()*1.95;M(C+1.09*Ot(z)*Ot(Z),R-.51+1.26*zt(Z),Y+1.09*zt(z)*Ot(Z),.39,z)}}for(let F=0;F<1170;F++){let A=h()*ds,I=3.23+h()*6.97,R=I*Ot(A),C=I*zt(A),Y=_.length/3,B=new Ye([14659203,16768936,16773079,12094064][F%4]),z=.016+h()*.099;P(R,.009,C,B),P(R+z,.011,C-.032,B),P(R+z*.39,.009,C+z*.73,B),b.push(Y,Y+1,Y+2)}f(l);let D=new Rt;D.setAttribute("position",new mt(_,3)),D.setAttribute("color",new mt(S,3)),D.setIndex([...E,...b]);let k=m.clone();return k.uniforms.atlas.value=t,k.uniforms.coverage={value:1},k.fragmentShader=`uniform float coverage;
`+k.fragmentShader.replace("void main(){",`void main(){
    if(coverage<1. && fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>coverage)discard;`),D.addGroup(0,E.length,0),D.addGroup(E.length,b.length,1),l.add(new Ct(D,[m,k])),(F,A)=>{if(i.position.y=4.49-9.6*(1-hn.smoothstep(Math.abs(F),.1,.72)),F<1.53)for(let I=0;I<13;I++){let R=I*ds/13;o[I].rotation.set(-.34+.272*Ot(R*2.1+A*.67),.79*zt(3*R+A*.43),R*.92),o[I].updateMatrix(),a.setMatrixAt(I,o[I].matrix)}if(F<1.53)a.instanceMatrix.needsUpdate=!0;k.uniforms.coverage.value=hn.smoothstep(F,2.185,2.335)*(1-hn.smoothstep(F,3.8,3.98)),D.setDrawRange(0,k.uniforms.coverage.value>0?E.length+b.length:E.length)}}var Nm=(e)=>{e.prototype.updateMatrixWorld=function(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}for(let n of this.children)if(n.visible)n.updateMatrixWorld(t);else if(t)n.matrixWorldNeedsUpdate=!0}};var{sin:Pt,cos:kt,PI:Ja,abs:Bs,pow:Dm,exp:fs,max:zs,min:Mu}=Math,Gi=Ja*2,Oc=(...e)=>new V(...e);function Fm(e,t){let n=new Bt;n.position.set(-11.2,16.9,-39),n.scale.setScalar(.18),n.rotation.y=.18,e.add(n);function i(a){let o=(R,C)=>a?R:C,c=[],l=[],u=[],d=new Ut({side:Xt,uniforms:{atlas:{value:t},amount:{value:0},detail:{value:+a}},vertexShader:`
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
  }`});function h(R){l.push((R>>16)/255,(R>>8&255)/255,(R&255)/255)}function m(R,C,Y,B,z=!0){let Z=c.length/3,ce=C+(z?0:1);for(let K=0;K<=Y;K++)for(let se=0;se<ce;se++){let ve=se/C,Se=K/Y;if(c.push(...B(ve,Se,K)),h(typeof R==="function"?R(ve,Se):R),K&&se<C){let Ce=Z+(K-1)*ce+se,_e=Z+(K-1)*ce+(se+1)%ce;u.push(Ce,_e,Ce+ce,Ce+ce,_e,_e+ce)}}}function g(R,C,Y,B){m(R,Y,C.length-1,(z,Z,ce)=>{let K=z*Gi,[se,ve,Se,Ce=0,_e=0]=C[ce];return B?B(K,se,ve,Se,Ce,_e,Z):[_e+Pt(K)*ve,se,Ce+kt(K)*Se]})}function x(R,C,Y,B,z,Z,ce,K=0,se=o(18,9)){m(R,se,Math.ceil(se*.56),(ve,Se)=>{let Ce=(Se-.5)*Ja,_e=z*Pt(ve*Gi)*kt(Ce),$e=Z*Pt(Ce);return[C+_e*kt(K)-$e*Pt(K),Y+_e*Pt(K)+$e*kt(K),B+ce*kt(ve*Gi)*kt(Ce)]})}function f(R,C,Y,B=o(12,5),z=o(9,5),Z=1){let ce=new Ns(C.map((Se)=>Oc(...Se))),K=ce.getPoints(B),se=Oc(0,0,1),ve=K.map((Se,Ce)=>{let _e=ce.getTangent(Ce/B),$e=Oc().crossVectors(se,_e).normalize();se=Oc().crossVectors(_e,$e).normalize();let Je=Ce/B*(Y.length-1),W=Math.floor(Je);return[$e,se,typeof Y==="number"?Y:hn.lerp(Y[W],Y[Mu(Y.length-1,W+1)],Je-W)]});m(R,z,B,(Se,Ce,_e)=>{let[$e,Je,W]=ve[_e];return K[_e].clone().addScaledVector($e,W*kt(Gi*Se)).addScaledVector(Je,W*Z*Pt(Gi*Se)).toArray()})}function p(R,C,Y,B,z=.045){let Z=new Fa(new Da(C.map((K)=>new Ee(...K))),{depth:B,bevelThickness:z,bevelSize:z,bevelSegments:o(2,1)}),ce=Z.attributes.position;for(let K=0;K<ce.count;K++)u.push(c.length/3),c.push(ce.getX(K),ce.getY(K),ce.getZ(K)+Y),h(R);Z.dispose()}let y=10267067,v=11517386,_=6781589,S=2437961,E=3754084;g(8950438,[[-40,34,32],[-37,34,32],[-36.9,30,29],[-33,30,29],[-32,26,25],[-31,18,18],[-28,17,17],[-4,12,12],[-3.4,11.9,11.9],[-3,9.1,9.1],[-.28,8.52,8.52],[0,8.43,8.43],[0,.01,.01]],o(84,42));for(let[R,C]of[[-37,34],[-33,30],[-31,19],[-4,12.12],[0,8.7]])g(12433074,[[R-.75,C-.28,C-.28],[R-.4,C,C],[R-.11,C,C],[R,C-.18,C-.18],[R,C-1.6,C-1.6]],o(72,36)),g(E,[[R-.9,C-.32,C-.32],[R-.75,C-.27,C-.27]],o(72,36));let M=[[-2.9,-2.81,.16,.41,.07,0,33],[-2.15,-2.35,.17,.5,.16,0,33],[-1.57,-1.62,.089,.37,-.08,0,33],[-1.28,-1.02,.108,.66,.07,0,33],[-.95,-.85,.095,.56,-.11,3,21],[-.81,-.32,.091,.78,.073,0,33],[-.36,-.16,.057,.58,-.021,12,33],[-.216,.066,.136,.91,.112,0,33],[.126,.12,.058,.61,-.089,0,15],[.395,.266,.1,.62,-.079,0,33],[.521,.94,.068,.73,-.016,10,33],[.913,1.05,.146,.65,-.065,0,21],[1.32,1.22,.058,.52,-.082,0,25],[1.65,1.56,.156,.52,.11,0,33],[2.28,2.1,.089,.41,-.09,0,33],[2.67,2.6,.141,.56,.07,0,33]],P=(R,C,Y)=>hn.smoothstep(Y,R,C);g(y,[[0,6.69,4.35],[1,6.7,4.33],[5,6.77,4.36],[9,6.81,4.4],[12,6.88,4.45],[14,6.92,4.47],[16,6.97,4.49],[18,6.98,4.49],[20,6.99,4.47],[22,6.95,4.37],[23,6.91,4.31],[24,6.87,4.26],[25,6.8,4.21],[26,6.68,4.15],[27,6.53,4.07],[28,6.34,3.98],[29,6.12,3.8],[30,5.88,3.75],[31,5.63,3.6],[32.6,5.37,3.38]],o(192,72),(R,C,Y,B)=>{let z=Dm(C/33,1.36),Z=fs(-(((C-14)/6.7)**2)),ce=.12*kt(5*R+.11*C)+.055*kt(8*R+.034*C);for(let[se,ve,Se,Ce,_e,$e,Je]of M){let W=se+(ve-se)*z+_e*Z,X=Bs(R-W-Math.round((R-W)/Gi)*Gi);if(X>Se*4)continue;let U=($e?P($e-4,$e+5,C):1)*(Je<33?1-P(Je-5,Je+4,C):1),G=X/(Se*(1.15-.32*z));ce+=Ce*U*(.23*fs(-G*G*.17)-1.12*fs(-G*G))}ce+=.57*Z*fs(-(((Pt(R)+.38)/.36)**2));let K=C-23.55-Bs(Pt(R))*8.43-1.42*Pt(R);return ce+=.41*kt(K*1.39)*fs(-((K/3.3)**2))*Bs(Pt(2*R)),[Pt(R)*(Y+ce)+.115*Z,C,kt(R)*(B+ce)]});for(let R of[-1,1])m((C,Y)=>Y>.95?E:y,o(80,34),o(20,9),(C,Y)=>{let B=Gi*C,z=Mu(1,Y*1.085),Z=29.2+3.4*Pt(B)-10*zs(0,-kt(B))-1.16*kt(3*B+.68),ce=.52*kt(5*B+1.85*z)+.31*kt(9*B-1.42*z),K=(39.02+Pt(B)*1.78)*(1-z)+Z*z+.48*zs(0,(Y-.92)/.08),se=Pt(z*Ja*.72),ve=1-.145*zs(0,(Y-.92)/.08),Se=6.31+.82*(1-z)+Pt(B)*(2.71+.5*se+ce)*ve+1.44*zs(0,Pt(B))*(1-z),Ce=-.19+kt(B)*(1.65+2.9*se+ce)*ve;return[Se*R,K,Ce]}),m((C,Y)=>Y>.95?E:y,o(42,22),o(16,7),(C,Y)=>{let B=Gi*C,z=Mu(1,Y*1.08),Z=Dm(.5-.5*kt(B),1.2),ce=Pt(14*z+1.6*Z),K=1-.11*zs(0,(Y-.92)/.08),se=5.1+4.12*z+(1.54+.34*ce)*kt(B)*K+.39*Z,ve=37.42+2.98*z-Z*(4.78+.61*ce)-.78*Pt(z*Ja)+.81*kt(B)*K,Se=.31+(2.62+.77*Pt(z*Ja)+.39*ce)*Pt(B)*K;return[R*se,ve,Se]}),f(y,[[R*4.86,36,0],[R*8.15,38.04,.25],[R*10.56,40.5,.55],[R*11.87,43.25,1.07],[R*12.98,46.55,1.62]],[2.65,2.27,1.66,1.65,1.04],o(20,9),o(26,12));g(y,[[30.5,5.9,3.91],[31.05,6.05,4.13],[31.7,5.94,4.02],[33,5.91,3.92],[34.6,6.26,4.12],[35.3,6.5,4.28],[36.3,6.94,3.71],[37.51,7.53,3.03],[38.44,6.54,2.46],[38.62,2.39,2.13]],o(112,44),(R,C,Y,B)=>{let z=C-32.62-Bs(Pt(R))*4.32,Z=.165*kt(R*12+.47*C)+.091*Pt(R*21-.38*C);Z+=.33*Pt(z*2.15)*fs(-((z/2.2)**2))*Bs(Pt(R));let ce=fs(-(((C-35.23)/1.17)**2+((Bs(Pt(R))-.44)/.28)**2));return[Pt(R)*(Y+Z),C-.81*kt(R)**2*zs(0,C-37)/2-.67*Pt(R)**2*zs(0,32-C),kt(R)*(B+Z+.97*ce)]});for(let R of[-1,1])f(v,[[R*6.28,38.04,1.74],[R*4.86,36.99,2.94],[R*3.47,35.27,4.46],[R*2.07,33.15,3.98],[R*1.34,30.81,4.12]],[.05,.22,.33,.23,.04],o(20,8),o(10,6),.58);for(let[R,C,Y]of[[-1.06,.255,-.42],[-.31,.41,-.09],[.44,.21,.23],[.96,.28,.46]])f(v,[[R*.62,38.37,1.87],[R*.87,37.23,3.26],[R+Y*.68,35.6,4.37],[R+Y*.32,33.47,4.22],[R*.93,30.96+.12*kt(R*2),4.37],[R*.93,30.93+.12*kt(R*2),4.1]],[C*.32,C*.87,C*.96,C,C*1.14,C*.7],o(17,7),o(9,5),.72);g(y,[[37.42,2.25,2.05],[38.31,1.85,1.88],[39.8,1.66,1.56],[41.45,1.55,1.49]],o(32,14)),g(v,[[40.04,.47,.81,1.05],[40.17,1.08,1.49,.73],[40.59,1.56,1.72,.46],[41,1.71,1.86,.34],[41.81,1.97,1.98,.25],[42.15,2.045,2.01,.22],[42.56,2,1.94,.18],[42.91,2.02,2.02,.16],[43.86,2.04,1.97,.17],[44.58,1.72,1.79,.02],[45.14,.64,1,.04]],o(42,16),(R,C,Y,B,z)=>{let Z=Y*Pt(R),ce=fs(-(((Bs(Z)-.85)/.61)**2+((C-42.53)/.36)**2));return[Z,C,z+kt(R)*(B-.255*ce)+.11*Pt(2*R)**2]}),x(_,0,43.04,-.96,2.26,2.35,1.88),x(y,0,42.6,-2.61,1.77,1.53,1.19),g(v,[[41.5,.19,.19,2.22],[41.65,.43,.43,2.38],[41.86,.34,.45,2.44],[42.41,.227,.28,2.24],[42.97,.27,.25,2.19],[43.23,.32,.11,2.01]],o(18,9)),f(y,[[-.76,41.01,2.073],[-.29,41.11,2.284],[0,41.06,2.29],[.29,41.11,2.284],[.76,41.01,2.073]],[.015,.145,.12,.145,.015]),f(v,[[-.74,41,2.1],[0,40.86,2.26],[.74,41,2.1]],[.015,.144,.015]),f(E,[[-.74,40.99,2.12],[-.24,41,2.39],[0,40.975,2.415],[.24,41,2.39],[.74,40.99,2.12]],[.02,.061,.061,.061,.02]);for(let R of[-1,1]){if(x(y,R*2.03,42.13,-.11,.282,.59,.395,-R*.13),x(y,R*.338,41.69,2.365,.218,.153,.213),a)x(E,R*.29,41.59,2.53,.115,.052,.093);if(x(_,R*.91,42.54,1.91,.73,.318,.24,.055*R),x(v,R*.91,42.48,1.97,.524,.196,.229,.035*R),x(E,R*.89,42.52,2.185,.177,.177,.056),a)x(S,R*.89,42.53,2.21,.082,.103,.059),x(16445913,R*.89+.04,42.59,2.262,.038,.038,.024,0,6),f(y,[[R*.34,42.41,2.07],[R*.91,42.28,2.13],[R*1.52,42.47,1.82]],[.028,.085,.044]);f(E,[[R*.31,42.47,2.1],[R*.78,42.67,2.17],[R*1.14,42.665,2.07],[R*1.58,42.5,1.73]],[.033,.079,.08,.019]),f(y,[[R*.135,42.91,2.18],[R*.91,43.029,2.075],[R*1.68,42.92,1.44]],[.126,.238,.068]);for(let C=0;C<3;C++)f(C===0?y:8557483,[[R*(.035+C*.57),44.03-.17*C,2.06-.18*C],[R*(.56+.51*C),44.71-.49*C,1.76-C*.225],[R*(1.71+C*.206),44.69-.62*C,.85-.05*C],[R*2.11,44.09-.695*C,-.69],[R*1.34,43.37-.636*C,-2.14],[R*.5,42.33-.47*C,-2.95]],[.12,.51,.51,.47,.42,.23],o(20,8),o(10,6));x(y,R*12.98,47.41,1.67,1.34,1.74,1.27)}for(let R=0;R<4;R++)f(v,[[-14.16,46.24+R*.62,1.71],[-13.86,46.34+R*.62,2.83],[-12.52,46.46+R*.62,3.04],[-12.16,46.55+R*.62,2.58]],[.27,.356,.318,.18]);f(_,[[-12.7,48.53,2.24],[-11.97,47.8,2.87],[-12.04,47.29,2.59]],[.31,.375,.235]),g(_,[[44.88,.05,.05,1.92,-13],[45.06,.81,.81,1.92,-13],[45.44,.86,.86,1.92,-13],[45.74,.61,.61,1.92,-13],[49,.65,.65,1.92,-13]],12),g(y,[[48.64,2.11,1.53,1.94,-13],[49.17,2.09,1.51,1.94,-13],[49.55,1.24,.98,1.94,-13],[49.58,.01,.01,1.94,-13]],12);for(let R of[-1,1])for(let C of[-1,1])m(R<0?7701918:12766166,1,2,(Y,B,z)=>[-13+R*Y*[1.05,.97,.002][z],[49.29,61.34,62][z],1.94+C*(1-Y)*[.56,.42,.001][z]],!1);let O=[[0,53.01],[1.44,52.95],[2.98,52.67],[4.32,52.17],[4.29,46.11],[4.17,45.21],[3.93,44.31],[3.42,43.37],[2.68,42.53],[1.53,41.71],[0,40.91]],D=[...O,...O.slice(1,-1).reverse().map(([R,C])=>[-R,C])],k=12.71;p(_,D.map(([R,C])=>[k+R,C]),2.43,.57,.17),p(v,D.map(([R,C])=>[k+.965*R,47+.974*(C-47)]),3.12,.134,.069);let F=43.025;for(let R of[-1,1]){let C=(Y,B=.16)=>f(S,Y.map(([z,Z])=>[k+z*R,Z,3.43]),B,Y.length*o(3,1),o(7,5),.69);C([[0,F],[.75,43.7],[.99,44.65],[.74,45.61],[.22,46.68],[0,47.84]]),C([[.89,44.69],[2.55,44.69]]),C([[2.55,44.55],[2.55,49.82]]),C([[2.55,49.62],[1.83,48.91],[1.48,48.11],[1.29,46.71],[1.81,46.48],[1.81,46.06],[1.48,45.82],[.52,45.56],[0,45.17]]),C([[1.72,46.05],[2.53,46.05]],.138)}f(S,[[k,F,3.43],[k,44.57,3.43],[k,45.19,3.43]],[.123,.164,.155]),p(S,[[k,46.37],[k-.166,47.35],[k-.234,49.73],[k,50.43],[k+.234,49.73],[k+.166,47.35]],3.342,.142,.019);let A=new Rt;A.setAttribute("position",new mt(c,3)),A.setAttribute("pigment",new mt(l,3)),A.setIndex(u),A.computeVertexNormals();let I=new Ct(A,d);return n.add(I),I}let s=i(!1),r=i(!0);return(a)=>{let o=hn.smoothstep(a,.14,.212);s.visible=o<1,r.visible=o>0&&a<.78,s.material.uniforms.amount.value=r.material.uniforms.amount.value=o}}var{cos:xi,sin:Mn,PI:Su,abs:Um}=Math,_i=2*Su;function Om(e,t,n){let i=312,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,r=(W,X)=>W+(X-W)*s(),a=(W)=>W[Math.floor(s()*W.length)],o=new Ut({side:Xt,uniforms:{atlas:{value:t},crown:{value:n}},vertexShader:`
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
 }`}),c=[],l=[],u=[],d=[],h=[];function m(){if(!h.length)return;let W=new Rt;for(let[U,G,j]of[["position",l,3],["tint",u,4],["uv",d,2]])W.setAttribute(U,new mt(G,j));W.setIndex(h);let X=new Ct(W,o);W.computeBoundingBox(),W.boundingBox.expandByScalar(2.6),X.frustumCulled=!1,c.push(X),e.add(X),l=[],u=[],d=[],h=[]}function g(W,X,U,G,j,ne){l.push(W[0],W[1],-W[2]),d.push(j,ne),u.push((X>>16)/255*U,(X>>8&255)/255*(.89*U+.1),(X&255)/255*(.61*U+.404),G)}function x(W,X,U,G,j,ne=0,le=1,me=le){let re=l.length/3;g(W,j,me,ne,0,1),g(X,j,me,ne,1,1),g(U,j,le,ne,1,0),g(G,j,le,ne,0,0),h.push(re,re+1,re+2,re,re+2,re+3)}function f(W,X,U,G,j,ne,le=0,me=1){x([W-G/2,X,U-j/2],[W+G/2,X,U-j/2],[W+G/2,X,U+j/2],[W-G/2,X,U+j/2],ne,le,me)}function p(W,X,U,G,j,ne,le,me=0,re=1,ye=!0){let be=W-G/2,Ue=W+G/2,L=U-ne/2,Le=U+ne/2,we=X+j;if(x([be,X,L],[Ue,X,L],[Ue,we,L],[be,we,L],le,me,re*.98,re*.62),x([Ue,X,L],[Ue,X,Le],[Ue,we,Le],[Ue,we,L],le,me,re*1.14,re*.8),x([be,X,Le],[be,X,L],[be,we,L],[be,we,Le],le,me,re*.72,re*.51),x([Ue,X,Le],[be,X,Le],[be,we,Le],[Ue,we,Le],le,me,re*.8,re*.62),ye)f(W,we,U,G,ne,le,me==1?0:me,re*1.19)}function y(W,X,U,G,j,ne,le,me=2,re=.67){let ye=W-G/2,be=W+G/2,Ue=U-ne/2,L=U+ne/2,Le=X+j,we=W-G*re/2,at=W+G*re/2;x([ye,X,Ue],[be,X,Ue],[at,Le,U],[we,Le,U],le,me,1.25,1),x([be,X,Ue],[be,X,L],[at,Le,U],[at,Le,U],le,me,1.45,1.12),x([ye,X,L],[ye,X,Ue],[we,Le,U],[we,Le,U],le,me,.86,.61),x([be,X,L],[ye,X,L],[we,Le,U],[at,Le,U],le,me,.94,.66)}function v(W,X,U,G,j,ne=12,le=1,me=0,re=0){let ye=l.length/3;for(let be=0;be<G.length;be++){let[Ue,L,Le]=G[be];for(let we=0;we<=ne;we++){let at=_i*we/ne,Te=L*(1+re*Mn(at*3+U+be)),ot=Le*(1+.176*Mn(at+.37));if(g([W+Te*Mn(at),X+Ue,U-Te*xi(at)*le],j,ot,me,we/ne,1-be/(G.length-1)),be*we){let Xe=ye+be*(ne+1)+we;h.push(Xe-ne-2,Xe-ne-1,Xe,Xe-ne-2,Xe,Xe-1)}}}}function _(W,X,U,G,j,ne,le=8,me=0,re=1){v(W,X,U,[[-j,.01,.46],[-.54*j,G*.83,.68],[.14*j,G,1],[j*.76,G*.68,1.21],[j,.01,1.45]],ne,le,re,me,me==5?.12:.033)}let S=16770748,E=16773071,b=14046006,M=16758051,P=3442562,O=3428713,D=16748915,k=[15229249,b,13126452,14905935,4686219,4356481,12604745,15429958,12795947],F=[S,16777215,16105618,16767940,16763562,15983307,16757612];function A(W,X,U,G,j,ne){let le=a(F),me=a(k),re=r(1.05,2.4);if(p(W,0,X,U,j,G,le,1,1.06,!1),y(W,j,X,U+.22,re,G+.22,me,2,r(.51,.91)),!ne)return;p(W,j-.31,X,U+.22,.31,G+.22,E,0,1,!1);let ye=W+U*.29,be=X+.59;p(ye,j+re*.5,be,.51,re*.67+.5,.6,le),p(ye,j+re*1.17+.42,be,.64,.18,.72,O);for(let Ue of[-.25,0,.25]){let L=W+Ue*U;p(L,j+.09,X-G*.32,.75,.66,.85,16106137),x([L-.22,j+.11,X-G*.32-.434],[L+.22,j+.11,X-G*.32-.434],[L+.22,j+.69,X-G*.32-.434],[L-.22,j+.69,X-G*.32-.434],O),y(L,j+.72,X-G*.32,.92,.4,1.05,me,2,0)}}function I(W,X,U,G,j,ne=!1){let le=[[0,.64],[.041,.78],[.086,.874],[.14,.957],[.215,1],[.28,.998],[.35,.965],[.43,.884],[.55,.721],[.66,.536],[.8,.291],[.89,.144],[.944,.074],[1,.048]];v(W,X,U,le.map(([re,ye])=>[j*re,G*ye,.91+re*.49]),ne?15633684:750191,48,1,6),v(W,X,U,[[-.093,G*.77,.71],[-.031,G*.79,1.31],[.018,G*.76,1.15]],M,36,1,6);for(let re=0;re<12;re++){let ye=re*_i/12;for(let be=1;be<le.length;be++){let Ue=(L,Le)=>[W+(le[L][1]*G+.015)*Mn(ye+Le),X+le[L][0]*j,U-(le[L][1]*G+.015)*xi(ye+Le)];x(Ue(be-1,-.032),Ue(be-1,.032),Ue(be,.032),Ue(be,-.032),16764769,0,1.3)}}_(W,X+j,U,G*.136,G*.156,M,22,6);let me=G*.062;p(W,X+j,U,me,G*.89,me,M),p(W,X+j+G*.53,U,.478*G,me,me,M)}function R(W,X,U,G,j,ne,le=8){v(W,X,U,[[0,G*1.1,.68],[.093*j,G*1.11,1.2],[.13*j,G,.77],[.89*j,G,.96],[.91*j,G*1.12,1.18],[j,G*1.11,1.33]],ne,le*4);for(let me=0;me<le;me++){let ye=function(L,Le,we=1.044){return[W+G*we*Mn(L),X+j*Le,U-G*we*xi(L)]},Ue=function(L,Le=1,we=1.044){return ye(re+be*xi(L)*Le,.734+Mn(L)*Le*.132*G/j,we)},re=me*_i/le,be=.137;for(let L=0;L<8;L++){let Le=L*Su/8,we=(L+1)*Su/8;x(Ue(Le),Ue(we),ye(re,.734),ye(re,.734),1977159),x(Ue(Le),Ue(we),Ue(we,1.22,1.072),Ue(Le,1.22,1.072),16770750,0,1.26,.66)}if(x(ye(re-be,.17),ye(re+be,.17),ye(re+be,.735),ye(re-be,.735),3031381,0,.57,1.21),ne===10348249){for(let L of[-1,1]){let Le=re+L*.044;x(ye(Le-.006,.176,1.055),ye(Le+.006,.176,1.055),ye(Le+.006,.791,1.055),ye(Le-.006,.791,1.055),6976128)}for(let L of[.37,.57,.73])x(ye(re-be,L,1.065),ye(re+be,L,1.065),ye(re+be,L+.009,1.065),ye(re-be,L+.009,1.065),6976128)}x(ye(re-be,.16,1.078),ye(re+be,.16,1.078),ye(re+be,.19),ye(re-be,.19),S);for(let L of[-1,1]){let[Le,we,at]=ye(re+L*.214,.103,1.031);x(ye(re+L*be,.18),ye(re+L*be,.734),ye(re+L*be*1.22,.734,1.072),ye(re+L*be*1.22,.18,1.072),L<0?12680525:8222608),v(Le,we,at,[[0,G*.098,.74],[.056*j,G*.101,1.16],[.072*j,G*.069,.77],[.7*j,G*.061,1],[.739*j,G*.095,1.16]],16773078,8),v(Le,X+j*.837,at,[[0,G*.079,.81],[.037*j,G*.105,1.37],[.069*j,G*.106,1.1]],M,8,1,6)}}}function C(W,X,U){function j(ne,le,me,re,ye){let be=(Ue,L,Le)=>[ne+Mn(Ue)*L*re,le+xi(Ue)*L*re,me+ye*Le*re];for(let Ue=0;Ue<32;Ue++){let L=Ue*_i/32,Le=(Ue+1)*_i/32,we=1.1+.36*Mn(L+.84);x(be(L,.72,0),be(Le,.72,0),[ne,le,me],[ne,le,me],1390164,0,.79,1.08),x(be(L,.72,0),be(Le,.72,0),be(Le,.8,.24),be(L,.8,.24),11166758,0,we*.72,we),x(be(L,.8,.24),be(Le,.8,.24),be(Le,1.07,.08),be(L,1.07,.08),M,0,we*.94,we*1.27)}for(let Ue of[-.32,0,.32])p(ne+re*Ue,le-re*.63,me+ye*re*.03,re*.061,re*1.26,re*.065,9660988);p(ne-re*.01,le,me+ye*re*.04,re*1.37,re*.054,re*.071,9660988)}p(W,X-2.8,U,8.35,2.88,8.35,10348249,1),p(W,X,U,8.7,.34,8.7,E),p(W,X+.34,U,6.53,4.36,5.46,10348249),p(W,X+.34,U,4.3,4.36,7.63,10348249);for(let ne of[-1,1]){for(let le of[-1,1]){let me=W+3*le,re=U+ne*2.56;for(let ye of[-1,1])p(me+ye*.255,X+.34,re,.32,4.22,.44,E),p(me+ye*.255,X+4.19,re,.39,.33,.53,M);p(me,X+4.51,re,1.26,.43,1.26,E),R(me,X+4.94,re,.52,2.54,E,6),v(me,X+7.48,re,[[0,.61,.8],[.44,.36,.83],[.67,.48,1.24]],P,24,1,6),I(me,X+8.15,re,.6,1.34)}for(let le=-2;le<=2;le++){let me=W+le*.84,re=U+3.839*ne;if(p(me,X+.38,re,.205,4.29,.21,E),le<2)p(me+.415,X+.61,re,.367,2.52,.11,O),j(me+.415,X+3.68,re+ne*.105,.25,ne)}p(W,X+4.55,U+3.73*ne,4.75,.28,.59,E),y(W,X+4.83,U+3.73*ne,4.88,1.12,1,P,0,.03),j(W,X+5.12,U+4.251*ne,.37,ne),p(W,X+4.756,U+3.761*ne,4.87,.057,1.13,M)}p(W,X+4.4,U,6.78,.41,5.87,E),y(W,X+4.81,U,6.78,1.09,5.85,P,0,.36),R(W,X+5.27,U,2.01,2.66,10348249,10),v(W,X+7.93,U,[[0,2.26,.69],[.28,2.224,.81],[.56,2.14,.86],[.85,2.01,.92],[1.12,1.85,.94],[1.37,1.65,.98],[1.54,1.43,1.02],[1.68,1.18,1.05],[1.81,1.01,1.08],[1.96,.89,1.12],[2.12,.84,1.2]],1140323,64,1,6),I(W,X+10.05,U,1.17,2.12);for(let ne=0;ne<14;ne++)p(W,X-2.71,U-7.03+ne*.217,2.39,ne*.21+.21,.227,S)}function Y(W,X,U){let G=X;for(let[j,ne,le]of[[3.14,4.15,14785109],[2.7,4.18,S],[2.1,3.8,E],[1.67,3.26,E]])R(W,G,U,j,ne,le),v(W,G+ne,U,[[0,j*1.14,.86],[.32,j*1.18,1.3],[.54,j*.96,.91]],E,8),G+=ne+.54;v(W,G,U,[[0,1.89,.8],[.36,1.806,.93],[.71,1.593,1.1],[.94,1.34,1.17],[1.11,1.04,1.12],[1.23,.71,1.05],[1.35,.565,.99],[1.51,.49,1.08],[1.71,.478,1.12]],M,48,1,6),I(W,G+1.71,U,.69,1.22,!0)}let B=34352,z=()=>(B=Math.imul(B,1664525)+1013904223>>>0)/4294967296;function Z(W,X,U,G=0,j=a([13953275,16770193,10340845,15527134,12643301]),ne=!1){if(Math.hypot(W-43.14,X-140.25)<13.4||Math.hypot(W-22,X-116)<13)return;if(Math.hypot(W+11.2,X-39)<7.69&&G>5&&j!==16183247)return;if(X>58&&X<81&&W<0&&W>-8)W=-8+(W+8)*.29;if(X>58&&X<80&&W<-9&&W>-20)U*=.61;let le=j===12442325||j===12377303,me=z()<.103&&!ne,re=z()*_i;if(me)U*=1.24;let ye=U*(me?.175:.437),be=G+.54*U;if(!le&&(U>2.42||ne))p(W,G-.22,X,.047*U,U*.83,.043*U,6899008);ce(W,be,X,U,ye,j,re,le,ne)}function ce(W,X,U,G,j,ne,le,me=!1,re=!1){function ye(be,Ue,L,Le,we,at){let Te=l.length/3,ot=[be,Ue,L];g(ot,ne,at*.65,9,-we,-Le),g(ot,ne,at*.65,9,we,-Le),g(ot,ne,at,9,we,Le),g(ot,ne,at,9,-we,Le),h.push(Te,Te+1,Te+2,Te,Te+2,Te+3)}ye(W,X,U,G*.569,j*1.21,.924);for(let be=0;be<(me?3:6);be++){let Ue=be*2.39+le,L=z(),Le=W+j*.58*Mn(Ue),we=U+j*.58*xi(Ue),at=X+G*(L*.46-.177),Te=j*(.62+.26*L);if(ye(Le,at,we,G*(.204+.157*z()),Te,.826+.161*Mn(Ue)+.34*L),re&&be%2===0)_(Le,at+.21*G,we,G*.056,G*.091,16771517,5)}}function K(W,X,U,G,j,ne){v(W,-.3,X,[[0,U,.57],[.58,U*.96,.85],[.93,U*.9,.91],[j*.48,U*.83,.72],[j*.85,U*.63,.89],[j,U*.42,.96],[j,.001,1.03]],ne,36,G/U,8,.042)}for(let W=0;W<352;W+=11)for(let X=-162;X<186;X+=22)f(X,-.2,W,22.03,11.02,7586510,4,1.13);m();for(let W=0;W<12;W++){let X=-68+12*W,U=261+Mn(W*7.1)*12;K(X,U,24,16,5.4+Mn(W)*1.76,3499366);for(let G=0;G<20;G++)Z(X+z()*19,U+4*z(),3.4+z()*3.2,3.8,12442325);for(let G=0;G<26;G++)Z(X+z()*18,U-13+z()*10,2.4+z()*3.2,.35+z()*2.2,12442325)}m();for(let W=0;W<13;W++){let X=r(-71,-44),U=r(9,235),G=r(9,25),j=r(12,31),ne=r(2,7);K(X,U,G,j,ne,a([7312245,11973242,6850178]));for(let le=0;le<29;le++)Z(X+G*(z()-.5),U+j*(z()-.5),2+z()*4,ne-.82,12377303);for(let le=0;le<20;le++)Z(X+G*(z()-.5),U-j*(.5+.32*z()),2.3+z()*4,ne*.58,12377303)}m(),B=34352;function se(W,X,U,G,j,ne){K(W,X,U,G,j,2971983);for(let le=0;le<ne*2.31;le++){let me=le*2.399963+r(-.06,.06),re=r(.32,.954),ye=re<.42?j:re<.63?j*(1.3-.714*re):re<.83?j*(.85-1.85*(re-.63)):Math.max(.22,j*.48*(.96-re)/.13);Z(W+Mn(me)*U*re,X+G*xi(me)*re,r(1.72,4.04),Math.max(-.18,ye-.94))}m()}se(-22,38,19,25,9.2,105),se(-21.7,68,20.1,24,11.8,132),se(-29,90,20,21,6,36),se(-23,124,17,29,7,53);for(let W=0;W<14;W++)p(-11.1,4.8,29+W*.382,3.96,1.31+.247*W,.407,14864815);v(-11.2,3.4,39,[[0,8.63,.69],[5.3,7.16,1.03],[6.36,6.6,1.18],[6.36,.1,1.04]],4816455,36,1,8);for(let W=0;W<84;W++){let X=W*2.4,U=7.32+z()*1.28;if(Math.abs(Mn(X)*U)<2.13&&xi(X)<0)continue;Z(-11.2+Mn(X)*U,39+xi(X)*U,1.31+1.66*z(),8.56-(U-7.32)*3.11,16183247)}m(),Y(-25.8,11.4,66);for(let W=0;W<7;W++){let X=W*_i/6,U=-15.3+(W===6?0:xi(X)*2.63),G=69+(W===6?0:Mn(X)*2.34);p(U,10.55,G,2.54,4.15,2.45,E,1),y(U,14.7,G,2.63,.81,2.56,2329452,0,.25),R(U,15.2,G,.86,W===6?3.5:1.75,E,6),I(U,W===6?18.7:16.95,G,W===6?1.32:.98,W===6?2.16:1.55,!0)}for(let W=0;W<6;W++){let X=-13.2-.75*W,U=60.5+3.01*W,G=8.77+.22*W;p(X,5,U,3.26,G-5,3.12,6787941),p(X,G,U,3.26,3.53,3.12,E,1),y(X,G+3.53,U,3.55,1.08,3.27,3575665,0)}m();for(let W of[[15,19,10,19,3,28],[22,62,15,28,2.8,41],[43,82,24,23,3.7,35],[59,117,27,33,6.8,40],[45,152,24,25,10,54],[28,217,27,31,9,47],[-23,181,23,36,9,66],[-17,211,12,23,3,32]])se(...W);C(-9.8,8.65,186),m(),q1(96,{block:p,ball:_,quad:x,ink:O,brass:M}),m();for(let W=0;W<4;W++)for(let X=0;X<7;X++){let U=-6.1-W*5.2-X*.53,G=151+3.64*X,j=l.length;A(U,G,4.57,3.35,r(2.4,4.2),!1);for(let ne=j+1;ne<l.length;ne+=3)l[ne]+=X*.46;p(U,X*.46-3,G,5.32,3.1,4.1,6455388),Z(U+2,G-1,r(2,3.5),X*.49,14675914,W===0)}m(),se(37,247,33,13,10.4,24);for(let[W,X,U,G,j,ne]of[[9.4,239,4.6,3.6,3.2,8.2],[15.2,241.5,4.9,3.7,3.9,9.2],[21,239.4,4.4,3.6,3,9.8],[26.8,242.6,5,3.8,4.2,10.2],[31.2,238.2,4.4,3.6,3.1,9.7],[43.6,239.4,4.8,3.7,3.6,9.8],[49,242.4,4.6,3.6,3.9,10],[55,239.6,4.7,3.6,3.2,9.4],[60.8,242,4.8,3.7,4,8.6],[66.6,240,4.5,3.5,3.6,7.6],[24.2,247.4,4.7,3.5,4.4,10.6],[46,248,4.7,3.5,4.2,10.4],[52.4,248.6,4.7,3.5,4,10]]){let le=l.length;A(W,X,U,G,j,!0);for(let me=le+1;me<l.length;me+=3)l[me]+=ne;p(W,ne-7,X,U,7,G,6455388),Z(W+U*.62,X-G*.7,2.3+1.1*z(),ne-.6,14675914),Z(W-U*.6,X-G*.62,1.9+1.2*z(),ne-.6,16770193)}m();{p(37.4,5.199999999999999,242,5.2,8.4,4.6,E,1),y(37.4,13.6,242,5.5,1.1,4.9,2329452,0,.3);for(let[G,j,ne,le]of[[0,0,1.18,2.7],[-1.72,-.4,.66,1.5],[1.72,-.4,.66,1.5]])R(37.4+G,14.1,242+j,ne,le,E,6),I(37.4+G,14.1+le,242+j,ne*1.12,ne*1.9,!0);m()}let ve=B;for(let W=6;W<71;W+=2.35){let X=6.9-.0024*(W-37)**2;ce(W,X+z(),233+z()*2,6.6,3.2,14675914,z()*_i,!0),ce(W+1.1,X-3,231+z()*2,6.3,3.5,12377303,z()*_i,!0)}B=ve,m();for(let[W,X]of[[-7,-.125],[20.125,39]]){let U=(W+X)/2,G=X-W;p(U,1.77,170,G,.268,.764,6387073),p(U,2.038,170,G,.066,.817,12627348);for(let j of[-1,1]){let ne=170+j*.362;for(let le of[2.137,2.377])p(U,le,ne,G,.041,.035,15220260);for(let le=W+.05;le<X;le+=.18)p(le,2.104,ne,.027,.273,.035,15220260)}for(let j=W+1.6;j<X;j+=3.8)p(j,-.2,170,.26,1.97,.78,7769240)}m();let Se=c.at(-1);function Ce(W,X,U,G,j,ne){ce(43.14+W,10.06+X,140.25-U,G,j,ne,z()*_i)}let _e=new Ni,$e=new rt;function Je(W,X){W.updateWorldMatrix(!0,!1),_e.setFromProjectionMatrix($e.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse));for(let U of c)U.visible=_e.intersectsBox(U.geometry.boundingBox);return Se.visible&&=lu(X),_e}return{views:c,visibleDistricts:Je,gardenTree:Ce,finishGarden:m}}function q1(e,{block:t,ball:n,quad:i,ink:s,brass:r}){t(0,2.77,e,55,.38,1.14,6387073),t(0,3.15,e,55,.094,1.22,12627348);for(let c of[-1,1]){let d=function(h){return Um(h)<10.56?3.81+4.16*(h/10.56)**2:7.97-4.77*(Um(h)-10.56)/9.6},l=c*10.56;for(let h of[-1,1])t(l,0,e+h*.5,.92,2.82,.51,8491412),t(l,3.23,e+h*.61,.206,4.72,.181,9743034),t(l,7.88,e+h*.61,.32,.172,.252,s);for(let h of[2.4,5.91,7.78])t(l,h,e,.198,.162,1.38,9743034);for(let h=0;h<8;h++)t(l,7.54,e-.57+h*.16,.04,.32,.04,s);t(l,0,e,1.27,.53,1.89,s);for(let h of[19.9,24.5])t(c*h,0,e,.47,2.8,1.25,7769240);let u=e+c*.54;for(let h of[3.29,3.63])t(0,h,u,55,.058,.052,10237254);for(let h=-150;h<=150;h++)i([h*.18,3.3,u],[h*.18+.03,3.3,u],[h*.18+.03,3.63,u],[h*.18,3.63,u],10237254);for(let h=-21;h<21;h++){let m=h*.96,g=m+.96,x=d(m);if(i([m,x-.093,u],[g,d(g)-.093,u],[g,d(g)+.03,u],[m,x+.03,u],9743034,0,1.3,.52),h!==-21){for(let f of[-.04,.04])i([m+f,3.12,u],[m+.026+f,3.12,u],[m+.026+f,x,u],[m+f,x,u],s);for(let f=3.63;f<x;f+=.41)i([m-.04,f,u],[m+.06,f,u],[m+.06,f+.042,u],[m-.04,f+.042,u],s)}if(h%4===0){t(m,3.22,u,.051,.99,.05,10237254);for(let f of[-.116,.116])n(m+f,4.19,u,.084,.085,r,5)}}}}function km(e,t,n,i){let s=document.getElementById("world"),r=s.querySelector("canvas"),a=matchMedia("(min-aspect-ratio:108/100)"),o=new Map,c=!1,l=!1,u=0,d=(g)=>g>=n&&g<n+t.length?t[g-n].dataset.scene:e[g]?.dataset.scene;function h(g){let x=d(g);if(!x||g===0)return null;let f="./still-"+x+(a.matches?"-wide":"")+".webp?v=4330703c";if(!o.has(f)){let p=new Image;p.className="still",p.alt="",p.decoding="async",p.onload=()=>{m(),i()},p.src=f,s.insertBefore(p,r),o.set(f,p)}return o.get(f)}function m(){if(!c)return;let g=h(u);if(!g||g.naturalWidth)for(let x of o.values())x.classList.toggle("on",x===g);h(u+1),h(u-1)}return a.addEventListener("change",m),{show(g){if(g>=0&&g!==u)u=g,c||=!l,m()},drawn(){let g=h(u);return!g||g.complete&&g.naturalWidth>0},start(){c=!0,m()},stop(){l=!0,c=!1;for(let g of o.values())g.remove();o.clear()}}}function Bm(e){let t=window.AudioContext||window.webkitAudioContext,n,i,s=null,r=!1,a=!1,o,c=-1,l=!1,u=!1,d;function h(){if(o)return;let v=4e3,_=new DataView(new ArrayBuffer(44+v)),S=(E,b)=>{for(let M=0;M<b.length;M++)_.setUint8(E+M,b.charCodeAt(M))};S(0,"RIFF"),_.setUint32(4,36+v,!0),S(8,"WAVEfmt "),_.setUint32(16,16,!0),_.setUint16(20,1,!0),_.setUint16(22,1,!0),_.setUint32(24,8e3,!0),_.setUint32(28,8e3,!0),_.setUint16(32,1,!0),_.setUint16(34,8,!0),S(36,"data"),_.setUint32(40,v,!0);for(let E=0;E<v;E++)_.setUint8(44+E,128);o=new Audio(URL.createObjectURL(new Blob([_.buffer],{type:"audio/wav"}))),o.loop=!0,o.setAttribute("playsinline",""),o.setAttribute("x-webkit-airplay","deny")}function m(){n?.close().catch(()=>{}),n=new t,i=n.createGain(),i.gain.value=0;let v=n.createDynamicsCompressor();v.threshold.value=-10,v.ratio.value=8,i.connect(v).connect(n.destination),s=e(n,i),l=u=!1,c=-1}function g(){if(!r||!n||a||document.hidden)return;if(!l&&u&&n.state==="running"&&!o.paused)return;if(l)m();u=!0,x("playback"),o.play().catch(()=>{}),n.resume().catch(()=>{}),i.gain.cancelScheduledValues(n.currentTime),i.gain.setTargetAtTime(1,n.currentTime,.12)}let x=(v)=>{if(navigator.audioSession)try{navigator.audioSession.type=v}catch{}};function f(){n.suspend().catch(()=>{}),o.pause(),c=-1,l=!1}function p(v){if(!n)return;if(u=!1,v){f();return}i.gain.cancelScheduledValues(n.currentTime),i.gain.setTargetAtTime(0,n.currentTime,.06),setTimeout(()=>{if(!r||a||document.hidden)f()},320)}function y(v){if(!t)return;if(r=v,!r){x("auto"),p();return}if(d||=setInterval(()=>{if(!r||a||document.hidden||n.state!=="running")return;l=n.currentTime===c,c=n.currentTime},1500),h(),!n)m();g()}if(t){for(let v of["click","touchend"])document.addEventListener(v,g,{passive:!0,capture:!0});document.addEventListener("visibilitychange",()=>document.hidden?p(!0):g()),addEventListener("pagehide",()=>p(!0)),addEventListener("pageshow",g)}return{able:!!t,set:y,soon(v){if(r&&n)n.resume().then(()=>{if(this.kit)v(this.kit)},()=>{})},get on(){return r},get kit(){return r&&!a&&n?.state==="running"?s:null},hold(v){if(a===v)return;if(a=v,v)p();else g()}}}function X1(e){let t=e.sampleRate*2,n=e.createBuffer(1,t,e.sampleRate),i=n.getChannelData(0);for(let s=0;s<t;s++)i[s]=Math.random()*2-1;return n}function kc(e,t,n,i,s=.7){let r=e.createBufferSource(),a=e.createBiquadFilter(),o=e.createGain();return r.buffer=X1(e),r.loop=!0,a.type=n,a.frequency.value=i,a.Q.value=s,o.gain.value=0,r.connect(a).connect(o).connect(t),r.start(),{gain:o.gain,tone:a.frequency}}function zm(e,t,{at:n=e.currentTime,wave:i="sine",hz:s,to:r=s,rise:a=.005,last:o,loud:c}){let l=e.createOscillator(),u=e.createGain();if(l.type=i,l.frequency.setValueAtTime(s,n),r!==s)l.frequency.exponentialRampToValueAtTime(r,n+o);u.gain.setValueAtTime(1e-4,n),u.gain.linearRampToValueAtTime(c,n+a),u.gain.exponentialRampToValueAtTime(1e-4,n+o),l.connect(u).connect(t),l.start(n),l.stop(n+o+.03)}var Gs=Bm((e,t)=>{let n=kc(e,t,"bandpass",520,.5),i=kc(e,t,"lowpass",160),s=kc(e,t,"bandpass",900,.8),r=e.createGain(),a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=780,r.gain.value=.5,a.connect(r).connect(t);let o=[[50,57,62,66],[47,54,59,66],[43,55,59,62],[45,52,61,64]],c=(h)=>440*2**((h-69)/12),l=0,u=0,d=0;return{fly(h,m){let g=e.currentTime,x=Math.min(1,Math.abs(h)*1.5);if(n.gain.setTargetAtTime(.09+.34*x,g,.25),n.tone.setTargetAtTime(430+560*x,g,.3),i.gain.setTargetAtTime(.1+.16*x,g,.3),s.gain.setTargetAtTime(Math.max(0,m)*.1,g,.03),l<g+.3){let f=Math.max(g+.05,l);for(let[p,y]of o[u++%4].entries())for(let v of[-3,3]){let _=e.createOscillator(),S=e.createGain();_.type="triangle",_.frequency.value=c(y),_.detune.value=v,S.gain.setValueAtTime(0,f),S.gain.linearRampToValueAtTime(p?.034:.055,f+2.4),S.gain.setTargetAtTime(0,f+5.2,1.1),_.connect(S).connect(a),_.start(f),_.stop(f+10)}l=f+6}if(g>d){if(d)for(let f=0,p=2+Math.random()*4;f<p;f++){let y=2700+Math.random()*1300;zm(e,t,{at:g+f*.11+Math.random()*.03,hz:y,to:y*(.72+Math.random()*.6),last:.075,loud:.03,rise:.008})}d=g+2.5+Math.random()*5}}}});function Gm(e=globalThis.requestAnimationFrame){let t=[],n=0,i=0,s=(x)=>{if(!t||++i>200)return;if(n&&x-n<60)t.push(x-n);n=x,e(s)};if(e)e(s);let r=1,a=0,o=16.666666666666668,c=[],l=0,u="",d=0,h=0,m=2e4,g=(x)=>x.sort((f,p)=>f-p)[x.length>>1];return{get scale(){return r},step(x,f){if(t){if(t.length>19)t.sort((v,_)=>v-_),o=Math.max(16.666666666666668,t[t.length*.05|0]);t=null}h||=x+2500;let p=x-a;if(a=x,p>250||p<=0)return c=[],!1;if(x<h)return!1;if(!f)return c=[],!1;if(c.push(p)<45)return!1;let y=g(c);if(c=[],u==="less"){if(u="",y<l*.85)return d=x+m,!1;return o=y,r=1,h=x+300,!0}if(u==="more"){if(u="",y>l*1.2)return r=.72,m=Math.min(m*3,6e5),d=x+m,h=x+300,!0;return o=Math.max(16.666666666666668,y),m=2e4,!1}if(y<o*.8)o=Math.max(16.666666666666668,y);if(r===1&&y>o*1.22)return l=y,u="less",r=.72,h=x+300,!0;if(r<1&&x>d)return l=Math.max(16.666666666666668,y),u="more",r=1,h=x+300,!0;return!1}}}Nm(Tt);var ps=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),si=(e)=>document.querySelector(e),Un=si("#world"),Vr=si("main"),Ur=si("canvas"),qr=[...document.querySelectorAll(".leg")],Nu=matchMedia("(prefers-reduced-motion: reduce)"),Eu=si("#pause"),Gt=Nu.matches,ft,yi=[],Ru=0,Mi,Rn,Km,Hc=0,Ws=0,Hr=0,qn,Hm,kr=0,$a=!1,Xr=si("#strip"),On=[...Xr.querySelectorAll("article")],Ym=si(".controls button"),Du=si(".controls button:last-child"),Hs=qr.length-1,Cn=qr.indexOf(Xr.closest(".leg")),Jm=(e)=>e>=Cn&&e<Cn+On.length,Wm=On.map((e)=>On.filter((t)=>t.dataset.chapter===e.dataset.chapter)),Si=-1,Vm=!1,Cu=0,Qa=1;function jr(e,t=!1){if(e===On.length)return Wc.forward(Cn+Si);Xr.scrollTo({left:ps(e,0,On.length-1)*Qa,behavior:Gt||t?"instant":"smooth"})}Ym.onclick=()=>jr(Si-1);Du.onclick=()=>jr(Si+1);window.addEventListener("keydown",(e)=>{if(Hi!==Cn||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return;if(!["ArrowLeft","ArrowRight"].includes(e.key))return;if(e.preventDefault(),e.repeat)return;$a=!1,jr(Si+(e.key==="ArrowRight"?1:-1),!0)});Xr.onfocusin=(e)=>{let t=e.target.closest("article");if(t)jr(On.indexOf(t),!0)};function Fu(){Cu=ps(Xr.scrollLeft/Qa,0,On.length-1);let e=Math.round(Cu);if(Si!==e)Un.dataset.view=On[e].dataset.scene,Si=e,Ym.disabled=e===0,Du.setAttribute("aria-label",e===On.length-1?"Next, One year":"Next"),si("#count").textContent=Wm[e].indexOf(On[e])+1+" / "+Wm[e].length}function j1(){if(!Vm&&Math.abs(Ru-Cn)<.25){if(Vm=!0,!Gt)Du.animate([{transform:"translateX(0)"},{transform:"translateX(5px)"},{transform:"translateX(0)"}],{duration:280,easing:"cubic-bezier(.77,0,.175,1)"})}}Xr.onscroll=()=>{if(Fu(),Hi===Cn)Wc.project(Cn+Si)};var ms=new Nt,Bc=ms.clone(),Pu=ms.clone(),wu=ms.clone(),K1=ms.clone(),Y1=new Nt().setFromAxisAngle(new V(1,0,0),-Math.PI/2),qm=new nn,J1=new V(0,0,1),Zm=!1,Gc=!1,Br=0,zr=0,Uu=0,Ou=0,Iu=!1,to=si("#sound");to.hidden=!Gs.able;var ku=(e)=>{Gs.set(e),to.setAttribute("aria-pressed",String(Gs.on))};to.onclick=()=>ku(!Gs.on);var zc=si("#tilt"),Za=window.DeviceOrientationEvent;function Z1(e){if(Gt||e.beta==null||e.gamma==null)return;let t=Math.PI/180;qm.set(e.beta*t,(e.alpha||0)*t,-e.gamma*t,"YXZ");let n=window.screen.orientation?.angle??window.orientation??0;if(ms.setFromEuler(qm).multiply(Y1).multiply(K1.setFromAxisAngle(J1,-n*t)),!Gc)Pu.copy(ms),Bc.copy(ms),Gc=!0}function Xm(){window.addEventListener("deviceorientation",Z1,{passive:!0})}if(Za&&typeof Za.requestPermission==="function"){if(isSecureContext&&!Gt)zc.hidden=!1;zc.onclick=async()=>{Zm=!0;try{if(await Za.requestPermission()==="granted")Xm()}catch{}zc.hidden=!0}}else if(Za)Xm();window.addEventListener("pointermove",(e)=>{if(e.pointerType!=="mouse"||Gt)return;Uu=e.clientX/Mi*2-1,Ou=e.clientY/Rn*2-1,Iu=!0},{passive:!0});function $1(e){if(Gt||!ft||ft.first){Br=zr=0;return}let t=1-Math.exp(-10*e);if(Gc)Bc.slerp(ms,t),Pu.slerp(Bc,1-Math.exp(-.82*e)),wu.copy(Pu).invert().multiply(Bc),Br=ps(wu.y*8,-1,1),zr=ps(wu.x*7,-1,1);else Br+=((Iu?Uu:.12*Math.sin(kr*.81))-Br)*t,zr+=((Iu?Ou:.08*Math.sin(kr*.62))-zr)*t}var Q1=matchMedia("(max-width:1000px) and (max-height:520px) and (min-aspect-ratio:108/100)"),Wr=0,$m=1;function Bu(){let e=Qa,t=yi[Hs];if(yi.splice(0,yi.length,...qr.map((n)=>n.offsetTop)),$m=si(".caption").offsetHeight,Qa=Math.max(1,On[0].getBoundingClientRect().width),Si>=0&&e!==Qa)jr(Si,!0);if(t!==void 0&&t!==yi[Hs]&&Hi>=0)Wc.stay();if(Fu(),Wr=parseFloat(getComputedStyle(Un).getPropertyValue("--over"))||0,Mi===Un.clientWidth&&Rn===Un.clientHeight-2*Wr)return;Mi=Un.clientWidth,Rn=Un.clientHeight-2*Wr,Km=Mi/Rn>=1.08,ft?.resize()}var Qm=Gm(),Or=!1,eo=0,vi=0,Hi=-1,Tu=!1,Au=!1,jm=!1;function Lu(e){let t=ps((e-(Hm??e))*.001,0,.048);if(Hm=e,document.visibilityState==="hidden"){requestAnimationFrame(Lu);return}let{cover:n,leg:i,p:s}=Wc.frame(e,Gt||!ft);if(Or!==n)Or=n,document.body.classList.toggle("in-flight",Or),document.getElementById("log").inert=Or;let r=Or?Math.min(yi[Hs],window.scrollY):window.scrollY;Ru=s;let a=Jm(i);if(a&&Si!==i-Cn)jr(i-Cn,!0),Fu();let o=r<yi[Hs]+Rn*.52?a?Cn:i:-1;if(Hi!==o){if(Hi=o,qr.forEach((u,d)=>{if(!u.firstElementChild)return;u.classList.toggle("here",d===Hi),u.firstElementChild.inert=d!==Hi}),Un.style.setProperty("--fog",Hi>0?"1":"0"),Hi===Cn)j1()}if(Gr.show(i),Au!==r>Rn*.26)Au=r>Rn*.26,Un.style.setProperty("--veil",Au?"1":"0");if(Tu!==r>yi[Hs]+Rn*.86)Tu=r>yi[Hs]+Rn*.86,document.body.classList.toggle("indexing",Tu);let c=a&&!Gt?Cn+Cu:Ru,l=vi;if(!$a||Gt||!a||!jm||Math.abs(c-vi)<.002)vi=c;else vi+=ps((c-vi)*(1-Math.exp(-11*t)),-1.4*t,1.4*t);if(jm=a,eo=t&&$a&&!Gt?ps((vi-l)/t,-1.2,1.2):0,$a=!0,$1(t),!Gt&&ft&&!ft.first)kr+=t;if(qn)Ws=Hc;else for(let u=0;u<4;u++)Hr+=(-145*Ws-20*Hr)*t*.25,Ws+=Hr*t*.25;if(r<yi[Hs]+Rn*1.25&&ft&&(!Gt||ft.last!==vi||ft.fresh)){if(ft.first)kr=0,ft.first=!1;if(!Gt&&Qm.step(e,!Or&&Math.abs(eo)<.002))ft.due=!0;ft(vi,kr,Ws,t),ft.last=vi,ft.fresh=!1}Gs.kit?.fly(eo,Gt?0:Math.sin(kr*7.64)),requestAnimationFrame(Lu)}Bu();var Wc=Wu(yi,()=>$m,Jm),Gr=km(qr,On,Cn,()=>{if(ft)ft.fresh=!0});window.addEventListener("resize",Bu);new ResizeObserver(Bu).observe(Un);requestAnimationFrame(Lu);function zu(e){if(Gt=e,to.disabled=e&&!Nu.matches,Gs.hold(to.disabled),document.body.classList.toggle("static",Gt),zc.hidden=!!(Gt||Zm||!isSecureContext||!Za?.requestPermission),Eu.setAttribute("aria-pressed",String(Gt)),Eu.setAttribute("aria-label",Gt?"Resume flight animation":"Pause flight animation"),Gt)Br=zr=Uu=Ou=Ws=Hr=0,Gc=!1,qn=null;if(ft)ft.fresh=!0}zu(Gt);Nu.onchange=(e)=>zu(e.matches);Eu.onclick=()=>zu(!Gt);Vr.onpointerdown=(e)=>{if(qn||Gt||!e.isPrimary||e.target.closest("a,button,#strip,summary,#log"))return;Vr.setPointerCapture(e.pointerId),qn={x:e.clientX,v:Ws},Hc=Ws,Hr=0};Vr.onpointermove=(e)=>{if(qn&&e.isPrimary)Hc=ps(qn.v+(e.clientX-qn.x)/Mi*4,-1,1)};Vr.onlostpointercapture=()=>{qn=null,Hc=0};Vr.onpointerup=(e)=>{if(qn&&Math.abs(e.clientX-qn.x)<6)Hr=e.clientX<Mi*.5?-9:9;qn=null};Vr.onpointercancel=()=>{qn=null};var ey=document.querySelectorAll("#all h3");On.forEach((e,t)=>{if(e.dataset.chapter!=="projects")return;let n=ey[t],i=document.createElement("a");i.href="#"+qr[Cn+t].id,i.textContent=n.textContent,n.replaceChildren(i)});for(let e of document.querySelectorAll('a[href^="#"]'))e.addEventListener("click",()=>{$a=!1});async function ty(){let e=new tu({canvas:Ur,alpha:!1,antialias:!0,powerPreference:"high-performance"}),t=async(P)=>{let O=await new Cr().loadAsync(P);return O.flipY=!1,O.anisotropy=2,O};e.toneMapping=ya;let n=async()=>{let P=new qt(await createImageBitmap(new Blob([await ao("./post.webp?v=4330703c")],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}));return P.flipY=!1,P.colorSpace=ui,P.anisotropy=8,P.needsUpdate=!0,P},[i,s,r,a]=await Promise.all([...["paint","clouds","crown"].map((P)=>t("./"+P+".webp?v=4330703c")),n()]);e.initTexture(a);let o=new Mr,c=new ln(44,1,.05,350),l=new Ct(new Ua(290,28,18),new Ut({depthWrite:!1,side:bn,uniforms:{clouds:{value:s}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D clouds;varying vec3 v;void main(){
  vec3 ray=normalize(v);
  vec2 st=vec2(.48+atan(ray.x,-ray.z)*.54,.87-asin(ray.y)*1.61);
  // Past either side the painting goes on as its own mirror picture.
  st.x=1.-abs(1.-mod(st.x,2.));
  vec3 c=texture2D(clouds,clamp(st,.002,.998)).rgb;
  c=mix(c,vec3(1.,.844,.666),smoothstep(.88,.996,st.y));float d=distance(ray,normalize(vec3(-.052,.065,-1.)));
  // Keep the darkest cloud band behind navy lettering above the contrast floor.
  float cloud=dot(c,vec3(.2126,.7152,.0722));
  c+=max(0.,.578-cloud)*vec3(1.05,1.,.92);
  c+=vec3(.21,.141,.04)*exp(-d*7.);
  c=mix(c,vec3(1.,.992,.829),1.-smoothstep(.043,.044,d));
  gl_FragColor=vec4(c,1.);
 }`}));l.renderOrder=2,o.add(l);let{visibleDistricts:u,gardenTree:d,finishGarden:h}=Om(o,i,r),m=Fm(o,i);o.add(c);let g=Lm(o,i,d);h();let x=Wp(o,a),{courier:f,run:p,rehearse:y,render:v,readyAt:_}=await Im(e,o,c,()=>{if(ft)ft.fresh=!0},()=>Math.abs(eo)>.002,()=>vi);function S(){c.aspect=Mi/Rn,c.setViewOffset(Mi,Rn,0,-Wr,Mi,Rn+2*Wr),ft.fresh=ft.due=!0}function E(){ft.due=!1;let P=2*Qm.scale,O=Math.round(Mi*P),D=Math.round((Rn+2*Wr)*P);if(Ur.width!==O||Ur.height!==D)e.setSize(O,D,!1)}let b=Xp(c,f,l,p,g,m,x.update,u);if(e.getContext().isContextLost())throw Error("3D lost while loading");ft=(P,O,D,k)=>{if(b(P,O,D,k,eo,Br,zr,Km,Q1.matches,Gt),ft.due)E();v();let F=e.info.render;if(F.triangles!==ft.triangles||F.calls!==ft.calls)ft.calls=F.calls,ft.triangles=F.triangles,Ur.dataset.stats=F.triangles+" triangles / "+F.calls+" calls";if(!ft.rehearsed)ft.rehearsed=!0,performance.mark("flight-live"),requestAnimationFrame(y);if(!_(P)){if(!ft.waiting)ft.waiting=!0,Gr.start();if(Gr.drawn())Un.classList.remove("ready")}else if(ft.waiting||!Un.classList.contains("ready"))ft.waiting=!1,Un.classList.add("ready"),Gr.stop()},ft.first=!0,ft.resize=S,S();let M=ft;Ur.addEventListener("webglcontextlost",()=>{Un.classList.remove("ready"),document.body.classList.add("flat"),ku(!1),Gr.start(),ft=null}),Ur.addEventListener("webglcontextrestored",()=>{document.body.classList.remove("flat"),ft=M,S()})}ty().catch((e)=>{console.warn(e),document.body.classList.add("flat"),ku(!1),Gr.start()});
