var ku="187";var zu=0,Rc=1,Gu=2;var wr=1,Hu=2,Fs=3,Ti=0,$t=1,Ut=2,$i=0,Er=1,Rr=2,Cc=3,Pc=4,Wu=5;var Us=100,Vu=101,qu=102,Xu=103,ju=104,Ku=200,Ju=201,Yu=202,Zu=203,$u=204,Qu=205,ed=206,td=207,nd=208,id=209,sd=210,rd=211,ad=212,od=213,cd=214,ld=0,hd=1,ud=2,Ic=3,dd=4,fd=5,pd=6,md=7,gd=0,bd=1,_d=2,Gn=0,Lc=1,Dc=2,Nc=3,Fc=4,Uc=5,Oc=6,Cr=7;var Pr=301,Os=302,Wa=303,Va=304,Bs=1e3,ks=1001,qa=1002,Pn=1003,Xa=1004;var Qi=1005;var Qt=1006,zs=1007;var In=1008;var Ln=1009,xd=1010,vd=1011,Ir=1012,Bc=1013,Ai=1014,ci=1015,Hn=1016,kc=1017,zc=1018,es=1020,yd=35902,Sd=35899,Md=1021,Td=1022,li=1023,Gs=1026,wi=1027,Ad=1028,Gc=1029,ts=1030,Hc=1031;var Wc=1033,ja=33776,Ka=33777,Ja=33778,Ya=33779,Vc=35840,qc=35841,Xc=35842,jc=35843,Kc=36196,Jc=37492,Yc=37496,Zc=37488,$c=37489,Za=37490,Qc=37491,el=37808,tl=37809,nl=37810,il=37811,sl=37812,rl=37813,al=37814,ol=37815,cl=37816,ll=37817,hl=37818,ul=37819,dl=37820,fl=37821,pl=36492,ml=36494,gl=36495,bl=36283,_l=36284,$a=36285,xl=36286;var vl=2300,Qa=2301;var yl=0,Lr=1,Hs=2;var Sl=0,wd=1,ns="",Ei="srgb",fn="srgb-linear",Ml="linear",xt="srgb";var Ed=512,Rd=513,Cd=514,Tl=515,Pd=516,Id=517,Al=518,wl=519;var El="300 es",Rl=2e3;function kp(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function zp(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Is(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Ld(){let e=Is("canvas");return e.style.display="block",e}var qh={},Ls=null;function Sr(...e){let t="THREE."+e.shift();if(Ls)Ls("log",t,...e);else console.log(t,...e)}function Dd(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function He(...e){e=Dd(e);let t="THREE."+e.shift();if(Ls)Ls("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Je(...e){e=Dd(e);let t="THREE."+e.shift();if(Ls)Ls("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function Ji(...e){let t=e.join(" ");if(t in qh)return;qh[t]=!0,He(...e)}function Nd(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Fd={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Wn{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xh=1234567,_r=Math.PI/180,Yi=180/Math.PI;function Dn(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[e&255]+Yt[e>>8&255]+Yt[e>>16&255]+Yt[e>>24&255]+"-"+Yt[t&255]+Yt[t>>8&255]+"-"+Yt[t>>16&15|64]+Yt[t>>24&255]+"-"+Yt[n&63|128]+Yt[n>>8&255]+"-"+Yt[n>>16&255]+Yt[n>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function tt(e,t,n){return Math.max(t,Math.min(n,e))}function Cl(e,t){return(e%t+t)%t}function Gp(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Hp(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function xr(e,t,n){return(1-n)*e+n*t}function Wp(e,t,n,i){return xr(e,t,1-Math.exp(-n*i))}function Vp(e,t=1){return t-Math.abs(Cl(e,t*2)-t)}function qp(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function Xp(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function jp(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Kp(e,t){return e+Math.random()*(t-e)}function Jp(e){return e*(.5-Math.random())}function Yp(e){if(e!==void 0)Xh=e;let t=Xh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zp(e){return e*_r}function $p(e){return e*Yi}function Qp(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function em(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Pl(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function tm(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),c=a(n/2),l=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":e.set(o*h,c*d,c*u,o*l);break;case"YZY":e.set(c*u,o*h,c*d,o*l);break;case"ZXZ":e.set(c*d,c*u,o*h,o*l);break;case"XZX":e.set(o*h,c*g,c*f,o*l);break;case"YXY":e.set(c*f,o*h,c*g,o*l);break;case"ZYZ":e.set(c*g,c*f,o*h,o*l);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function eo(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Il(e,t){if(t.constructor===Float32Array)return e;let n=eo(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Ll(e,t){if(t.constructor===Float32Array)return e;let n=eo(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var pn={DEG2RAD:_r,RAD2DEG:Yi,generateUUID:Dn,clamp:tt,euclideanModulo:Cl,mapLinear:Gp,inverseLerp:Hp,lerp:xr,damp:Wp,pingpong:Vp,smoothstep:qp,smootherstep:Xp,randInt:jp,randFloat:Kp,randFloatSpread:Jp,seededRandom:Yp,degToRad:Zp,radToDeg:$p,isPowerOfTwo:Qp,ceilPowerOfTwo:em,floorPowerOfTwo:Pl,setQuaternionFromProperEuler:tm,normalize:Ll,denormalize:Il};class ve{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],c=n[i+1],l=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],f=s[r+2],g=s[r+3];if(h!==g||o!==d||c!==u||l!==f){let x=o*d+c*u+l*f+h*g;if(x<0)d=-d,u=-u,f=-f,g=-g,x=-x;let m=1-a;if(x<.9995){let p=Math.acos(x),y=Math.sin(p);m=Math.sin(m*p)/y,a=Math.sin(a*p)/y,o=o*m+d*a,c=c*m+u*a,l=l*m+f*a,h=h*m+g*a}else{o=o*m+d*a,c=c*m+u*a,l=l*m+f*a,h=h*m+g*a;let p=1/Math.sqrt(o*o+c*c+l*l+h*h);o*=p,c*=p,l*=p,h*=p}}e[t]=o,e[t+1]=c,e[t+2]=l,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],c=n[i+2],l=n[i+3],h=s[r],d=s[r+1],u=s[r+2],f=s[r+3];return e[t]=a*f+l*h+o*u-c*d,e[t+1]=o*f+l*d+c*h-a*u,e[t+2]=c*f+l*u+a*d-o*h,e[t+3]=l*f-a*h-o*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,c=a(n/2),l=a(i/2),h=a(s/2),d=o(n/2),u=o(i/2),f=o(s/2);switch(r){case"XYZ":this._x=d*l*h+c*u*f,this._y=c*u*h-d*l*f,this._z=c*l*f+d*u*h,this._w=c*l*h-d*u*f;break;case"YXZ":this._x=d*l*h+c*u*f,this._y=c*u*h-d*l*f,this._z=c*l*f-d*u*h,this._w=c*l*h+d*u*f;break;case"ZXY":this._x=d*l*h-c*u*f,this._y=c*u*h+d*l*f,this._z=c*l*f+d*u*h,this._w=c*l*h-d*u*f;break;case"ZYX":this._x=d*l*h-c*u*f,this._y=c*u*h+d*l*f,this._z=c*l*f-d*u*h,this._w=c*l*h+d*u*f;break;case"YZX":this._x=d*l*h+c*u*f,this._y=c*u*h+d*l*f,this._z=c*l*f-d*u*h,this._w=c*l*h-d*u*f;break;case"XZY":this._x=d*l*h-c*u*f,this._y=c*u*h-d*l*f,this._z=c*l*f+d*u*h,this._w=c*l*h+d*u*f;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10],d=n+a+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(l-o)*u,this._y=(s-c)*u,this._z=(r-i)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(l-o)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(s+c)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(s-c)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(o+l)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(r-i)/u,this._x=(s+c)/u,this._y=(o+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<1e-8)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:c,_w:l}=t;return this._x=n*l+r*a+i*c-s*o,this._y=i*l+r*o+s*a-n*c,this._z=s*l+r*c+n*o-i*a,this._w=r*l-n*a-i*o-s*c,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<.9995){let c=Math.acos(a),l=Math.sin(c);o=Math.sin(o*c)/l,t=Math.sin(t*c)/l,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,c=2*(r*i-a*n),l=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*c+r*h-a*l,this.y=n+o*l+a*c-s*h,this.z=i+o*h+s*l-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yo.copy(this).projectOnVector(e),this.sub(Yo)}reflect(e){return this.sub(Yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Yo=new O,jh=new qt;class $e{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,c){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,c)}set(e,t,n,i,s,r,a,o,c){let l=this.elements;return l[0]=e,l[1]=i,l[2]=a,l[3]=t,l[4]=s,l[5]=o,l[6]=n,l[7]=r,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],c=n[1],l=n[4],h=n[7],d=n[2],u=n[5],f=n[8],g=i[0],x=i[3],m=i[6],p=i[1],y=i[4],v=i[7],_=i[2],T=i[5],w=i[8];return s[0]=r*g+a*p+o*_,s[3]=r*x+a*y+o*T,s[6]=r*m+a*v+o*w,s[1]=c*g+l*p+h*_,s[4]=c*x+l*y+h*T,s[7]=c*m+l*v+h*w,s[2]=d*g+u*p+f*_,s[5]=d*x+u*y+f*T,s[8]=d*m+u*v+f*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],l=e[8];return t*r*l-t*a*c-n*s*l+n*a*o+i*s*c-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],l=e[8],h=l*r-a*c,d=a*o-l*s,u=c*s-r*o,f=t*h+n*d+i*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=h*g,e[1]=(i*c-l*n)*g,e[2]=(a*n-i*r)*g,e[3]=d*g,e[4]=(l*t-i*o)*g,e[5]=(i*s-a*t)*g,e[6]=u*g,e[7]=(n*o-c*t)*g,e[8]=(r*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),c=Math.sin(s);return this.set(n*o,n*c,-n*(o*r+c*a)+r+e,-i*c,i*o,-i*(-c*r+o*a)+a+t,0,0,1),this}scale(e,t){return Ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zo.makeScale(e,t)),this}rotate(e){return Ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zo.makeRotation(-e)),this}translate(e,t){return Ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zo.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Zo=new $e,Kh=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nm(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Kh,fromXYZ:Jh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Kh,fromXYZ:Jh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var it=nm();function ai(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ps(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var ds;class Dl{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(ds===void 0)ds=Is("canvas");ds.width=e.width,ds.height=e.height;let i=ds.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=ds}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Is("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ai(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(ai(t[n]/255)*255);else t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var im=0;class Dr{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push($o(i[r].image));else s.push($o(i[r]))}else s=$o(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function $o(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Dl.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return He("Texture: Unable to serialize Texture."),{}}var sm=0,Qo=new O;class Lt extends Wn{constructor(e=Lt.DEFAULT_IMAGE,t=Lt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,c=Lt.DEFAULT_ANISOTROPY,l=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Dn(),this.name="",this.source=new Dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=o,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qo).x}get height(){return this.source.getSize(Qo).y}get depth(){return this.source.getSize(Qo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=300;Lt.DEFAULT_ANISOTROPY=1;class bt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<1e-4)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=.01,a=.1,o=e.elements,c=o[0],l=o[4],h=o[8],d=o[1],u=o[5],f=o[9],g=o[2],x=o[6],m=o[10];if(Math.abs(l-d)<.01&&Math.abs(h-g)<.01&&Math.abs(f-x)<.01){if(Math.abs(l+d)<.1&&Math.abs(h+g)<.1&&Math.abs(f+x)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(u+1)/2,_=(m+1)/2,T=(l+d)/4,w=(h+g)/4,b=(f+x)/4;if(y>v&&y>_)if(y<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(y),i=T/n,s=w/n;else if(v>_)if(v<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(v),n=T/i,s=b/i;else if(_<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(_),n=w/s,i=b/s;return this.set(n,i,s,t),this}let p=Math.sqrt((x-f)*(x-f)+(h-g)*(h-g)+(d-l)*(d-l));if(Math.abs(p)<.001)p=1;return this.x=(x-f)/p,this.y=(h-g)/p,this.z=(d-l)/p,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nl extends Wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Lt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)if(this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0)this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Dr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends Nl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class to extends Lt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fl extends Lt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Ye{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,c,l,h,d,u,f,g,x){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,c,l,h,d,u,f,g,x)}set(e,t,n,i,s,r,a,o,c,l,h,d,u,f,g,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=o,m[2]=c,m[6]=l,m[10]=h,m[14]=d,m[3]=u,m[7]=f,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ye().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/fs.setFromMatrixColumn(e,0).length(),s=1/fs.setFromMatrixColumn(e,1).length(),r=1/fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),c=Math.sin(i),l=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*l,u=r*h,f=a*l,g=a*h;t[0]=o*l,t[4]=-o*h,t[8]=c,t[1]=u+f*c,t[5]=d-g*c,t[9]=-a*o,t[2]=g-d*c,t[6]=f+u*c,t[10]=r*o}else if(e.order==="YXZ"){let d=o*l,u=o*h,f=c*l,g=c*h;t[0]=d+g*a,t[4]=f*a-u,t[8]=r*c,t[1]=r*h,t[5]=r*l,t[9]=-a,t[2]=u*a-f,t[6]=g+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*l,u=o*h,f=c*l,g=c*h;t[0]=d-g*a,t[4]=-r*h,t[8]=f+u*a,t[1]=u+f*a,t[5]=r*l,t[9]=g-d*a,t[2]=-r*c,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*l,u=r*h,f=a*l,g=a*h;t[0]=o*l,t[4]=f*c-u,t[8]=d*c+g,t[1]=o*h,t[5]=g*c+d,t[9]=u*c-f,t[2]=-c,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,u=r*c,f=a*o,g=a*c;t[0]=o*l,t[4]=g-d*h,t[8]=f*h+u,t[1]=h,t[5]=r*l,t[9]=-a*l,t[2]=-c*l,t[6]=u*h+f,t[10]=d-g*h}else if(e.order==="XZY"){let d=r*o,u=r*c,f=a*o,g=a*c;t[0]=o*l,t[4]=-h,t[8]=c*l,t[1]=d*h+g,t[5]=r*l,t[9]=u*h-f,t[2]=f*h-u,t[6]=a*l,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rm,e,am)}lookAt(e,t,n){let i=this.elements;if(hn.subVectors(e,t),hn.lengthSq()===0)hn.z=1;if(hn.normalize(),gi.crossVectors(n,hn),gi.lengthSq()===0){if(Math.abs(n.z)===1)hn.x+=1e-4;else hn.z+=1e-4;hn.normalize(),gi.crossVectors(n,hn)}return gi.normalize(),ha.crossVectors(hn,gi),i[0]=gi.x,i[4]=ha.x,i[8]=hn.x,i[1]=gi.y,i[5]=ha.y,i[9]=hn.y,i[2]=gi.z,i[6]=ha.z,i[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],c=n[12],l=n[1],h=n[5],d=n[9],u=n[13],f=n[2],g=n[6],x=n[10],m=n[14],p=n[3],y=n[7],v=n[11],_=n[15],T=i[0],w=i[4],b=i[8],S=i[12],L=i[1],q=i[5],N=i[9],X=i[13],U=i[2],E=i[6],V=i[10],C=i[14],R=i[3],Q=i[7],F=i[11],k=i[15];return s[0]=r*T+a*L+o*U+c*R,s[4]=r*w+a*q+o*E+c*Q,s[8]=r*b+a*N+o*V+c*F,s[12]=r*S+a*X+o*C+c*k,s[1]=l*T+h*L+d*U+u*R,s[5]=l*w+h*q+d*E+u*Q,s[9]=l*b+h*N+d*V+u*F,s[13]=l*S+h*X+d*C+u*k,s[2]=f*T+g*L+x*U+m*R,s[6]=f*w+g*q+x*E+m*Q,s[10]=f*b+g*N+x*V+m*F,s[14]=f*S+g*X+x*C+m*k,s[3]=p*T+y*L+v*U+_*R,s[7]=p*w+y*q+v*E+_*Q,s[11]=p*b+y*N+v*V+_*F,s[15]=p*S+y*X+v*C+_*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],c=e[13],l=e[2],h=e[6],d=e[10],u=e[14],f=e[3],g=e[7],x=e[11],m=e[15],p=o*u-c*d,y=a*u-c*h,v=a*d-o*h,_=r*u-c*l,T=r*d-o*l,w=r*h-a*l;return t*(g*p-x*y+m*v)-n*(f*p-x*_+m*T)+i*(f*y-g*_+m*w)-s*(f*v-g*T+x*w)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],c=e[6],l=e[10];return t*(r*l-a*c)-n*(s*l-a*o)+i*(s*c-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],l=e[8],h=e[9],d=e[10],u=e[11],f=e[12],g=e[13],x=e[14],m=e[15],p=t*a-n*r,y=t*o-i*r,v=t*c-s*r,_=n*o-i*a,T=n*c-s*a,w=i*c-s*o,b=l*g-h*f,S=l*x-d*f,L=l*m-u*f,q=h*x-d*g,N=h*m-u*g,X=d*m-u*x,U=p*X-y*N+v*q+_*L-T*S+w*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/U;return e[0]=(a*X-o*N+c*q)*E,e[1]=(i*N-n*X-s*q)*E,e[2]=(g*w-x*T+m*_)*E,e[3]=(d*T-h*w-u*_)*E,e[4]=(o*L-r*X-c*S)*E,e[5]=(t*X-i*L+s*S)*E,e[6]=(x*v-f*w-m*y)*E,e[7]=(l*w-d*v+u*y)*E,e[8]=(r*N-a*L+c*b)*E,e[9]=(n*L-t*N-s*b)*E,e[10]=(f*T-g*v+m*p)*E,e[11]=(h*v-l*T-u*p)*E,e[12]=(a*S-r*q-o*b)*E,e[13]=(t*q-n*S+i*b)*E,e[14]=(g*y-f*_-x*p)*E,e[15]=(l*_-h*y+d*p)*E,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,c=s*r,l=s*a;return this.set(c*r+n,c*a-i*o,c*o+i*a,0,c*a+i*o,l*a+n,l*o-i*r,0,c*o-i*a,l*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,c=s+s,l=r+r,h=a+a,d=s*c,u=s*l,f=s*h,g=r*l,x=r*h,m=a*h,p=o*c,y=o*l,v=o*h,{x:_,y:T,z:w}=n;return i[0]=(1-(g+m))*_,i[1]=(u+v)*_,i[2]=(f-y)*_,i[3]=0,i[4]=(u-v)*T,i[5]=(1-(d+m))*T,i[6]=(x+p)*T,i[7]=0,i[8]=(f+y)*w,i[9]=(x-p)*w,i[10]=(1-(d+g))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=fs.set(i[0],i[1],i[2]).length(),a=fs.set(i[4],i[5],i[6]).length(),o=fs.set(i[8],i[9],i[10]).length();if(s<0)r=-r;wn.copy(this);let c=1/r,l=1/a,h=1/o;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=l,wn.elements[5]*=l,wn.elements[6]*=l,wn.elements[8]*=h,wn.elements[9]*=h,wn.elements[10]*=h,t.setFromRotationMatrix(wn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2e3,o=!1){let c=this.elements,l=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),f,g;if(o)f=s/(r-s),g=r*s/(r-s);else if(a===2e3)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===2001)f=-r/(r-s),g=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2e3,o=!1){let c=this.elements,l=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),f,g;if(o)f=1/(r-s),g=r/(r-s);else if(a===2e3)f=-2/(r-s),g=-(r+s)/(r-s);else if(a===2001)f=-1/(r-s),g=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var fs=new O,wn=new Ye,rm=new O(0,0,0),am=new O(1,1,1),gi=new O,ha=new O,hn=new O,Yh=new Ye,Zh=new qt;class Cn{constructor(e=0,t=0,n=0,i=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],c=i[5],l=i[9],h=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-l,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,c),this._z=0;break;case"YXZ":if(this._x=Math.asin(-tt(l,-1,1)),Math.abs(l)<.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,c);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,c);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,c);break;case"YZX":if(this._z=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-tt(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(d,c),this._y=Math.atan2(a,s);else this._x=Math.atan2(-l,u),this._y=0;break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Yh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class no{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var om=0,$h=new O,ps=new qt,ei=new Ye,ua=new O,rr=new O,cm=new O,lm=new qt,Qh=new O(1,0,0),eu=new O(0,1,0),tu=new O(0,0,1),nu={type:"added"},hm={type:"removed"},ms={type:"childadded",child:null},ec={type:"childremoved",child:null};class gt extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gt.DEFAULT_UP.clone();let e=new O,t=new Cn,n=new qt,i=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ye},normalMatrix:{value:new $e}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(Qh,e)}rotateY(e){return this.rotateOnAxis(eu,e)}rotateZ(e){return this.rotateOnAxis(tu,e)}translateOnAxis(e,t){return $h.copy(e).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qh,e)}translateY(e){return this.translateOnAxis(eu,e)}translateZ(e){return this.translateOnAxis(tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)ua.copy(e);else ua.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)ei.lookAt(rr,ua,this.up);else ei.lookAt(ua,rr,this.up);if(this.quaternion.setFromRotationMatrix(ei),i)ei.extractRotation(i.matrixWorld),ps.setFromRotationMatrix(ei),this.quaternion.premultiply(ps.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Je("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nu),ms.child=e,this.dispatchEvent(ms),ms.child=null;else Je("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(hm),ec.child=e,this.dispatchEvent(ec),ec.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld);return e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nu),ms.child=e,this.dispatchEvent(ms),ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,cm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null)i.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let c=0,l=o.length;c<l;c++){let h=o[c];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,c=this.material.length;o<c;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),c=r(e.textures),l=r(e.images),h=r(e.shapes),d=r(e.skeletons),u=r(e.animations),f=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(c.length>0)n.textures=c;if(l.length>0)n.images=l;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(f.length>0)n.nodes=f}return n.object=i,n;function r(a){let o=[];for(let c in a){let l=a[c];delete l.metadata,o.push(l)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}gt.DEFAULT_UP=new O(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class It extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}var um={type:"move"};class Nr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let g of e.hand.values()){let x=t.getJointPose(g,n),m=this._getHandJoint(c,g);if(x!==null)m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius;m.visible=x!==null}let l=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=l.position.distanceTo(h.position),u=.02,f=.005;if(c.inputState.pinching&&d>u+f)c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!c.inputState.pinching&&d<=u-f)c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(um)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(c!==null)c.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},da={h:0,s:0,l:0};function tc(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return e+(t-e)*6*n;if(n<.5)return t;if(n<.6666666666666666)return e+(t-e)*6*(.6666666666666666-n);return e}class We{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=it.workingColorSpace){if(e=Cl(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=tc(r,s,e+.3333333333333333),this.g=tc(r,s,e),this.b=tc(r,s,e-.3333333333333333)}return it.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)He("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Ud[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else He("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return it.workingToColorSpace(Zt.copy(this),e),Math.round(tt(Zt.r*255,0,255))*65536+Math.round(tt(Zt.g*255,0,255))*256+Math.round(tt(Zt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Zt.copy(this),t);let{r:n,g:i,b:s}=Zt,r=Math.max(n,i,s),a=Math.min(n,i,s),o,c,l=(a+r)/2;if(a===r)o=0,c=0;else{let h=r-a;switch(c=l<=.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=c,e.l=l,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e="srgb"){it.workingToColorSpace(Zt.copy(this),e);let{r:t,g:n,b:i}=Zt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(da);let n=xr(bi.h,da.h,t),i=xr(bi.s,da.s,t),s=xr(bi.l,da.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Zt=new We;We.NAMES=Ud;class io extends gt{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var En=new O,ti=new O,nc=new O,ni=new O,gs=new O,bs=new O,iu=new O,ic=new O,sc=new O,rc=new O,ac=new bt,oc=new bt,cc=new bt;class dn{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),En.subVectors(e,t),i.cross(En);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){En.subVectors(i,t),ti.subVectors(n,t),nc.subVectors(e,t);let r=En.dot(En),a=En.dot(ti),o=En.dot(nc),c=ti.dot(ti),l=ti.dot(nc),h=r*c-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(c*o-a*l)*d,f=(r*l-a*o)*d;return s.set(1-u-f,f,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,ni)===null)return!1;return ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,ni)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,ni.x),o.addScaledVector(r,ni.y),o.addScaledVector(a,ni.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return ac.setScalar(0),oc.setScalar(0),cc.setScalar(0),ac.fromBufferAttribute(e,t),oc.fromBufferAttribute(e,n),cc.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(ac,s.x),r.addScaledVector(oc,s.y),r.addScaledVector(cc,s.z),r}static isFrontFacing(e,t,n,i){return En.subVectors(n,t),ti.subVectors(e,t),En.cross(ti).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),En.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return dn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;gs.subVectors(i,n),bs.subVectors(s,n),ic.subVectors(e,n);let o=gs.dot(ic),c=bs.dot(ic);if(o<=0&&c<=0)return t.copy(n);sc.subVectors(e,i);let l=gs.dot(sc),h=bs.dot(sc);if(l>=0&&h<=l)return t.copy(i);let d=o*h-l*c;if(d<=0&&o>=0&&l<=0&&o-l>0)return r=o/(o-l),t.copy(n).addScaledVector(gs,r);rc.subVectors(e,s);let u=gs.dot(rc),f=bs.dot(rc);if(f>=0&&u<=f)return t.copy(s);let g=u*c-o*f;if(g<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(n).addScaledVector(bs,a);let x=l*f-u*h;if(x<=0&&h-l>=0&&u-f>=0)return iu.subVectors(s,i),a=(h-l)/(h-l+(u-f)),t.copy(i).addScaledVector(iu,a);let m=1/(x+g+d);return r=g*m,a=d*m,t.copy(n).addScaledVector(gs,r).addScaledVector(bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class _n{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Rn);else Rn.fromBufferAttribute(s,r);Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();fa.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();fa.copy(n.boundingBox)}fa.applyMatrix4(e.matrixWorld),this.union(fa)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ar),pa.subVectors(this.max,ar),_s.subVectors(e.a,ar),xs.subVectors(e.b,ar),vs.subVectors(e.c,ar),_i.subVectors(xs,_s),xi.subVectors(vs,xs),Vi.subVectors(_s,vs);let t=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-Vi.z,Vi.y,_i.z,0,-_i.x,xi.z,0,-xi.x,Vi.z,0,-Vi.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-Vi.y,Vi.x,0];if(!lc(t,_s,xs,vs,pa))return!1;if(t=[1,0,0,0,1,0,0,0,1],!lc(t,_s,xs,vs,pa))return!1;return ma.crossVectors(_i,xi),t=[ma.x,ma.y,ma.z],lc(t,_s,xs,vs,pa)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var ii=[new O,new O,new O,new O,new O,new O,new O,new O],Rn=new O,fa=new _n,_s=new O,xs=new O,vs=new O,_i=new O,xi=new O,Vi=new O,ar=new O,pa=new O,ma=new O,qi=new O;function lc(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){qi.fromArray(e,r);let o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),c=t.dot(qi),l=n.dot(qi),h=i.dot(qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ft=new O,ga=new ve,dm=0;class Bt extends Wn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?eo(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Il(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ll(e,this.array)}}class so extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ro extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ht extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var fm=new _n,or=new O,hc=new O;class en{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else fm.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);let t=or.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(or,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else hc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(hc)),this.expandByPoint(or.copy(e.center).sub(hc));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var pm=0,gn=new Ye,uc=new gt,ys=new O,un=new _n,cr=new _n,Wt=new O;class St extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new(kp(e)?ro:so)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return uc.lookAt(e),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ht(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new _n;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(un.setFromBufferAttribute(s),this.morphTargetsRelative)Wt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Wt);else this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new en;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(cr.setFromBufferAttribute(a),this.morphTargetsRelative)Wt.addVectors(un.min,cr.min),un.expandByPoint(Wt),Wt.addVectors(un.max,cr.max),un.expandByPoint(Wt);else un.expandByPoint(cr.min),un.expandByPoint(cr.max)}un.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Wt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Wt));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++){if(Wt.fromBufferAttribute(a,c),o)ys.fromBufferAttribute(e,c),Wt.add(ys);i=Math.max(i,n.distanceToSquared(Wt))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],c=new Uint8Array(n.count);for(let S=0;S<n.count;S++)a[S]=new O,o[S]=new O;let l=new O,h=new O,d=new O,u=new ve,f=new ve,g=new ve,x=new O,m=new O;function p(S,L,q){c[S]=c[L]=c[q]=1,l.fromBufferAttribute(n,S),h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,q),u.fromBufferAttribute(s,S),f.fromBufferAttribute(s,L),g.fromBufferAttribute(s,q),h.sub(l),d.sub(l),f.sub(u),g.sub(u);let N=1/(f.x*g.y-g.x*f.y);if(!isFinite(N))return;x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(N),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(N),a[S].add(x),a[L].add(x),a[q].add(x),o[S].add(m),o[L].add(m),o[q].add(m)}let y=this.groups;if(y.length===0)y=[{start:0,count:e.count}];for(let S=0,L=y.length;S<L;++S){let q=y[S],{start:N,count:X}=q;for(let U=N,E=N+X;U<E;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let v=new O,_=new O,T=new O,w=new O;function b(S){T.fromBufferAttribute(i,S),w.copy(T);let L=a[S];v.copy(L),v.sub(T.multiplyScalar(T.dot(L))).normalize(),_.crossVectors(w,L);let N=_.dot(o[S])<0?-1:1;r.setXYZW(S,v.x,v.y,v.z,N)}for(let S=0,L=n.count;S<L;++S)if(c[S])b(S);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new O,s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O;if(e)for(let d=0,u=e.count;d<u;d+=3){let f=e.getX(d+0),g=e.getX(d+1),x=e.getX(d+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),l.subVectors(r,s),h.subVectors(i,s),l.cross(h),a.fromBufferAttribute(n,f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),a.add(l),o.add(l),c.add(l),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),l.subVectors(r,s),h.subVectors(i,s),l.cross(h),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,o){let{array:c,itemSize:l,normalized:h}=a,d=new c.constructor(o.length*l),u=0,f=0;for(let g=0,x=o.length;g<x;g++){if(a.isInterleavedBufferAttribute)u=o[g]*a.data.stride+a.offset;else u=o[g]*l;for(let m=0;m<l;m++)d[f++]=c[u++]}return new Bt(d,l,h)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new St,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],c=e(o,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let o=[],c=s[a];for(let l=0,h=c.length;l<h;l++){let d=c[l],u=e(d,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)if(o[c]!==void 0)e[c]=o[c];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],l=[];for(let h=0,d=c.length;h<d;h++){let u=c[h];l.push(u.toJSON(e.data))}if(l.length>0)i[o]=l,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(t))}let s=e.morphAttributes;for(let c in s){let l=[],h=s[c];for(let d=0,u=h.length;d<u;d++)l.push(h[d].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,l=r.length;c<l;c++){let h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ws{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=su(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=this.array.slice(0).buffer;let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=su(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function su(e){if(e.buffer._uuid===void 0)e.buffer._uuid=Dn();if(e.byteOffset===0&&e.byteLength===e.buffer.byteLength)return e.buffer._uuid;return e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var rn=new O;class Si{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?eo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];if(this.normalized)t=this._denormalize(t);return t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];if(this.normalized)t=this._denormalize(t);return t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];if(this.normalized)t=this._denormalize(t);return t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];if(this.normalized)t=this._denormalize(t);return t}setXY(e,t,n){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Sr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.clone(e);return new Si(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(e){if(e===void 0){Sr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Il(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ll(e,this.data.array)}}var dc=new O,mm=new O,gm=new $e;class kn{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=dc.subVectors(n,t).cross(mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(dc),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gm.getNormalMatrix(e),i=this.coplanarPoint(dc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var bm=0;class cn extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new We().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new kn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ve().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class Fr extends cn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Ss,lr=new O,Ms=new O,Ts=new O,As=new ve,hr=new ve,Od=new Ye,ba=new O,ur=new O,_a=new O,ru=new ve,fc=new ve,au=new ve;class ao extends gt{constructor(e=new Fr){if(super(),this.isSprite=!0,this.type="Sprite",Ss===void 0){Ss=new St;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ws(t,5);Ss.setIndex([0,1,2,0,2,3]),Ss.setAttribute("position",new Si(n,3,0,!1)),Ss.setAttribute("uv",new Si(n,2,3,!1))}this.geometry=Ss,this.material=e,this.center=new ve(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){if(e.camera===null)Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(Ms.setFromMatrixScale(this.matrixWorld),Od.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ts.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)Ms.multiplyScalar(-Ts.z);let n=this.material.rotation,i,s;if(n!==0)s=Math.cos(n),i=Math.sin(n);let r=this.center;xa(ba.set(-.5,-.5,0),Ts,r,Ms,i,s),xa(ur.set(.5,-.5,0),Ts,r,Ms,i,s),xa(_a.set(.5,.5,0),Ts,r,Ms,i,s),ru.set(0,0),fc.set(1,0),au.set(1,1);let a=e.ray.intersectTriangle(ba,ur,_a,!1,lr);if(a===null){if(xa(ur.set(-.5,.5,0),Ts,r,Ms,i,s),fc.set(0,1),a=e.ray.intersectTriangle(ba,_a,ur,!1,lr),a===null)return}let o=e.ray.origin.distanceTo(lr);if(o<e.near||o>e.far)return;t.push({distance:o,point:lr.clone(),uv:dn.getInterpolation(lr,ba,ur,_a,ru,fc,au,new ve),face:null,object:this})}copy(e,t){if(super.copy(e,t),e.center!==void 0)this.center.copy(e.center);return this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function xa(e,t,n,i,s,r){if(As.subVectors(e,n).addScalar(.5).multiply(i),s!==void 0)hr.x=r*As.x-s*As.y,hr.y=s*As.x+r*As.y;else hr.copy(As);e.copy(t),e.x+=hr.x,e.y+=hr.y,e.applyMatrix4(Od)}var si=new O,pc=new O,va=new O,ya=new O;class Vs{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){pc.copy(e).add(t).multiplyScalar(.5),va.copy(t).sub(e).normalize(),ya.copy(this.origin).sub(pc);let s=e.distanceTo(t)*.5,r=-this.direction.dot(va),a=ya.dot(this.direction),o=-ya.dot(va),c=ya.lengthSq(),l=Math.abs(1-r*r),h,d,u,f;if(l>0)if(h=r*o-a,d=r*a-o,f=s*l,h>=0)if(d>=-f)if(d<=f){let g=1/l;h*=g,d*=g,u=h*(h+r*d+2*a)+d*(r*h+d+2*o)+c}else d=s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+c;else d=-s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+c;else if(d<=-f)h=Math.max(0,-(-r*s+a)),d=h>0?-s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+c;else if(d<=f)h=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+c;else h=Math.max(0,-(r*s+a)),d=h>0?s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+c;else d=r>0?-s:s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+c;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(pc).addScaledVector(va,d);return u}intersectSphere(e,t){if(e.radius<0)return null;si.subVectors(e.center,this.origin);let n=si.dot(this.direction),i=si.dot(si)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(c>=0)n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c;else n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c;if(l>=0)s=(e.min.y-d.y)*l,r=(e.max.y-d.y)*l;else s=(e.max.y-d.y)*l,r=(e.min.y-d.y)*l;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h;else a=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:c,z:l}=a,h=e.x-r.x,d=e.y-r.y,u=e.z-r.z,f=t.x-r.x,g=t.y-r.y,x=t.z-r.z,m=n.x-r.x,p=n.y-r.y,y=n.z-r.z,v=Math.abs(o),_=Math.abs(c),T=Math.abs(l),w,b,S,L,q,N,X,U,E,V,C,R;if(v>=_&&v>=T)if(S=o,N=h,E=f,R=m,o>=0)w=c,b=l,L=d,q=u,X=g,U=x,V=p,C=y;else w=l,b=c,L=u,q=d,X=x,U=g,V=y,C=p;else if(_>=T)if(S=c,N=d,E=g,R=p,c>=0)w=l,b=o,L=u,q=h,X=x,U=f,V=y,C=m;else w=o,b=l,L=h,q=u,X=f,U=x,V=m,C=y;else if(S=l,N=u,E=x,R=y,l>=0)w=o,b=c,L=h,q=d,X=f,U=g,V=m,C=p;else w=c,b=o,L=d,q=h,X=g,U=f,V=p,C=m;if(S===0)return null;let Q=w/S,F=b/S,k=1/S,J=L-Q*N,re=q-F*N,K=X-Q*E,ae=U-F*E,me=V-Q*R,ye=C-F*R,Me=me*ae-ye*K,ge=J*ye-re*me,qe=K*re-ae*J;if(i){if(Me<0||ge<0||qe<0)return null}else if((Me<0||ge<0||qe<0)&&(Me>0||ge>0||qe>0))return null;let H=Me+ge+qe;if(H===0)return null;let z=k*(Me*N+ge*E+qe*R);if(H>0?z<0:z>0)return null;return this.at(z/H,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nn extends cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var ou=new Ye,Xi=new Vs,Sa=new en,cu=new O,Ma=new O,Ta=new O,Aa=new O,mc=new O,wa=new O,lu=new O,Ea=new O;class vt extends gt{constructor(e=new St,t=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){wa.set(0,0,0);for(let o=0,c=s.length;o<c;o++){let l=a[o],h=s[o];if(l===0)continue;if(mc.fromBufferAttribute(h,e),r)wa.addScaledVector(mc,l);else wa.addScaledVector(mc.sub(t),l)}t.add(wa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Xi.copy(e.ray).recast(e.near),Sa.containsPoint(Xi.origin)===!1){if(Xi.intersectSphere(Sa,cu)===null)return;if(Xi.origin.distanceToSquared(cu)>(e.far-e.near)**2)return}if(ou.copy(s).invert(),Xi.copy(e.ray).applyMatrix4(ou),n.boundingBox!==null){if(Xi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Xi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let f=0,g=d.length;f<g;f++){let x=d[f],m=r[x.materialIndex],p=Math.max(x.start,u.start),y=Math.min(a.count,Math.min(x.start+x.count,u.start+u.count));for(let v=p,_=y;v<_;v+=3){let T=a.getX(v),w=a.getX(v+1),b=a.getX(v+2);if(i=Ra(this,m,e,n,c,l,h,T,w,b),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let f=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let x=f,m=g;x<m;x+=3){let p=a.getX(x),y=a.getX(x+1),v=a.getX(x+2);if(i=Ra(this,r,e,n,c,l,h,p,y,v),i)i.faceIndex=Math.floor(x/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let f=0,g=d.length;f<g;f++){let x=d[f],m=r[x.materialIndex],p=Math.max(x.start,u.start),y=Math.min(o.count,Math.min(x.start+x.count,u.start+u.count));for(let v=p,_=y;v<_;v+=3){let T=v,w=v+1,b=v+2;if(i=Ra(this,m,e,n,c,l,h,T,w,b),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let f=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let x=f,m=g;x<m;x+=3){let p=x,y=x+1,v=x+2;if(i=Ra(this,r,e,n,c,l,h,p,y,v),i)i.faceIndex=Math.floor(x/3),t.push(i)}}}}function _m(e,t,n,i,s,r,a,o){let c;if(t.side===1)c=i.intersectTriangle(a,r,s,!0,o);else c=i.intersectTriangle(s,r,a,t.side===0,o);if(c===null)return null;Ea.copy(o),Ea.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ea);if(l<n.near||l>n.far)return null;return{distance:l,point:Ea.clone(),object:e}}function Ra(e,t,n,i,s,r,a,o,c,l){e.getVertexPosition(o,Ma),e.getVertexPosition(c,Ta),e.getVertexPosition(l,Aa);let h=_m(e,t,n,i,Ma,Ta,Aa,lu);if(h){let d=new O;if(dn.getBarycoord(lu,Ma,Ta,Aa,d),s)h.uv=dn.getInterpolatedAttribute(s,o,c,l,d,new ve);if(r)h.uv1=dn.getInterpolatedAttribute(r,o,c,l,d,new ve);if(a){if(h.normal=dn.getInterpolatedAttribute(a,o,c,l,d,new O),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a:o,b:c,c:l,normal:new O,materialIndex:0};dn.getNormal(Ma,Ta,Aa,u.normal),h.face=u,h.barycoord=d}return h}var dr=new bt,hu=new bt,uu=new bt,xm=new bt,du=new Ye,Ca=new O,gc=new en,fu=new Ye,bc=new Vs;class oo extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;if(this.boundingBox===null)this.boundingBox=new _n;this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ca),this.boundingBox.expandByPoint(Ca)}computeBoundingSphere(){let e=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new en;this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ca),this.boundingSphere.expandByPoint(Ca)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;if(n===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(gc.copy(this.boundingSphere),gc.applyMatrix4(i),e.ray.intersectsSphere(gc)===!1)return;if(fu.copy(i).invert(),bc.copy(e.ray).applyMatrix4(fu),this.boundingBox!==null){if(bc.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(e,t,bc)}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){if(this.skeleton=e,t===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld;this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();if(s!==1/0)e.multiplyScalar(s);else e.set(1,0,0,0);t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else He("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;if(hu.fromBufferAttribute(i.attributes.skinIndex,e),uu.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4)dr.copy(t),t.set(0,0,0,0);else dr.set(t.x,t.y,t.z,1),t.set(0,0,0);dr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let r=uu.getComponent(s);if(r!==0){let a=hu.getComponent(s);du.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(xm.copy(dr).applyMatrix4(du),r)}}if(t.isVector4)t.w=dr.w;return t.applyMatrix4(this.bindMatrixInverse)}}class Ur extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Or extends Lt{constructor(e=null,t=1,n=1,i,s,r,a,o,c=1003,l=1003,h,d){super(null,r,a,o,c,l,i,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var pu=new Ye,vm=new Ye;class Br{constructor(e=[],t=[]){this.uuid=Dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){He("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ye;if(this.bones[e])n.copy(this.bones[e].matrixWorld).invert();this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];if(n)n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];if(n){if(n.parent&&n.parent.isBone)n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld);else n.matrix.copy(n.matrixWorld);n.matrix.decompose(n.position,n.quaternion,n.scale)}}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let a=e[s]?e[s].matrixWorld:vm;pu.multiplyMatrices(a,t[s]),pu.toArray(n,s*16)}if(i!==null)i.needsUpdate=!0}clone(){return new Br(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Or(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],r=t[s];if(r===void 0)He("Skeleton: No bone found with UUID:",s),r=new Ur;this.bones.push(r),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let r=t[i];e.bones.push(r.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}}class Mi extends Bt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var ws=new Ye,mu=new Ye,Pa=[],gu=new _n,ym=new Ye,fr=new vt,pr=new en;class qs extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ym)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new _n;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),gu.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(gu)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new en;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),pr.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(pr.copy(this.boundingSphere),pr.applyMatrix4(n),e.ray.intersectsSphere(pr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,ws),mu.multiplyMatrices(n,ws),fr.matrixWorld=mu,fr.raycast(e,Pa);for(let r=0,a=Pa.length;r<a;r++){let o=Pa[r];o.instanceId=s,o.object=this,t.push(o)}Pa.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Or(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var ji=new en,Sm=new ve(.5,.5),Ia=new O;class oi{constructor(e=new kn,t=new kn,n=new kn,i=new kn,s=new kn,r=new kn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],y=s[13],v=s[14],_=s[15];if(i[0].setComponents(c-r,u-l,m-f,_-p).normalize(),i[1].setComponents(c+r,u+l,m+f,_+p).normalize(),i[2].setComponents(c+a,u+h,m+g,_+y).normalize(),i[3].setComponents(c-a,u-h,m-g,_-y).normalize(),n)i[4].setComponents(o,d,x,v).normalize(),i[5].setComponents(c-o,u-d,m-x,_-v).normalize();else if(i[4].setComponents(c-o,u-d,m-x,_-v).normalize(),t===2e3)i[5].setComponents(c+o,u+d,m+x,_+v).normalize();else if(t===2001)i[5].setComponents(o,d,x,v).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){ji.center.set(0,0,0);let t=Sm.distanceTo(e.center);return ji.radius=.7071067811865476+t,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ia.x=i.normal.x>0?e.max.x:e.min.x,Ia.y=i.normal.y>0?e.max.y:e.min.y,Ia.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var bu=new Ye;class co{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(bu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new oi;n[i].setFromProjectionMatrix(bu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new oi;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new co().copy(this)}}class kr extends cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var za=new O,Ga=new O,_u=new Ye,mr=new Vs,La=new en,_c=new O,xu=new O;class Xs extends gt{constructor(e=new St,t=new kr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)za.fromBufferAttribute(t,i-1),Ga.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=za.distanceTo(Ga);e.setAttribute("lineDistance",new ht(n,1))}else He("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(La.copy(n.boundingSphere),La.applyMatrix4(i),La.radius+=s,e.ray.intersectsSphere(La)===!1)return;_u.copy(i).invert(),mr.copy(e.ray).applyMatrix4(_u);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,c=this.isLineSegments?2:1,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let g=u,x=f-1;g<x;g+=c){let m=l.getX(g),p=l.getX(g+1),y=Da(this,e,mr,o,m,p,g);if(y)t.push(y)}if(this.isLineLoop){let g=l.getX(f-1),x=l.getX(u),m=Da(this,e,mr,o,g,x,f-1);if(m)t.push(m)}}else{let u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let g=u,x=f-1;g<x;g+=c){let m=Da(this,e,mr,o,g,g+1,g);if(m)t.push(m)}if(this.isLineLoop){let g=Da(this,e,mr,o,f-1,u,f-1);if(g)t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Da(e,t,n,i,s,r,a){let o=e.geometry.attributes.position;if(za.fromBufferAttribute(o,s),Ga.fromBufferAttribute(o,r),n.distanceSqToSegment(za,Ga,_c,xu)>i)return;_c.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(_c);if(l<t.near||l>t.far)return;return{distance:l,point:xu.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var vu=new O,yu=new O;class lo extends Xs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)vu.fromBufferAttribute(t,i),yu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+vu.distanceTo(yu);e.setAttribute("lineDistance",new ht(n,1))}else He("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ho extends Xs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class zr extends cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Su=new Ye,Tc=new Vs,Na=new en,Fa=new O;class uo extends gt{constructor(e=new St,t=new zr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Na.copy(n.boundingSphere),Na.applyMatrix4(i),Na.radius+=s,e.ray.intersectsSphere(Na)===!1)return;Su.copy(i).invert(),Tc.copy(e.ray).applyMatrix4(Su);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,r.start),u=Math.min(c.count,r.start+r.count);for(let f=d,g=u;f<g;f++){let x=c.getX(f);Fa.fromBufferAttribute(h,x),Mu(Fa,x,o,i,e,t,this)}}else{let d=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let f=d,g=u;f<g;f++)Fa.fromBufferAttribute(h,f),Mu(Fa,f,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Mu(e,t,n,i,s,r,a){let o=Tc.distanceSqToPoint(e);if(o<n){let c=new O;Tc.closestPointToPoint(e,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class fo extends Lt{constructor(e=[],t=301,n,i,s,r,a,o,c,l){super(e,t,n,i,s,r,a,o,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class po extends Lt{constructor(e,t,n,i,s,r,a,o,c){super(e,t,n,i,s,r,a,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ri extends Lt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,c,l=1026,h=1){if(l!==1026&&l!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,s,r,a,o,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class mo extends Ri{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,c=1026){let l={width:e,height:e,depth:1},h=[l,l,l,l,l,l];super(e,e,t,n,i,s,r,a,o,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class go extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Vn extends St{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],c=[],l=[],h=[],d=0,u=0;f("z","y","x",-1,-1,n,t,e,r,s,0),f("z","y","x",1,-1,n,t,-e,r,s,1),f("x","z","y",1,1,e,n,t,i,r,2),f("x","z","y",1,-1,e,n,-t,i,r,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(h,2));function f(g,x,m,p,y,v,_,T,w,b,S){let L=v/w,q=_/b,N=v/2,X=_/2,U=T/2,E=w+1,V=b+1,C=0,R=0,Q=new O;for(let F=0;F<V;F++){let k=F*q-X;for(let J=0;J<E;J++){let re=J*L-N;Q[g]=re*p,Q[x]=k*y,Q[m]=U,c.push(Q.x,Q.y,Q.z),Q[g]=0,Q[x]=0,Q[m]=T>0?1:-1,l.push(Q.x,Q.y,Q.z),h.push(J/w),h.push(1-F/b),C+=1}}for(let F=0;F<b;F++)for(let k=0;k<w;k++){let J=d+k+E*F,re=d+k+E*(F+1),K=d+(k+1)+E*(F+1),ae=d+(k+1)+E*F;o.push(J,re,ae),o.push(re,K,ae),R+=6}a.addGroup(u,R,S),u+=R,d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class is extends St{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let c=this;i=Math.floor(i),s=Math.floor(s);let l=[],h=[],d=[],u=[],f=0,g=[],x=n/2,m=0;if(p(),r===!1){if(e>0)y(!0);if(t>0)y(!1)}this.setIndex(l),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(u,2));function p(){let v=new O,_=new O,T=0,w=(t-e)/n;for(let b=0;b<=s;b++){let S=[],L=b/s,q=L*(t-e)+e;for(let N=0;N<=i;N++){let X=N/i,U=X*o+a,E=Math.sin(U),V=Math.cos(U);_.x=q*E,_.y=-L*n+x,_.z=q*V,h.push(_.x,_.y,_.z),v.set(E,w,V).normalize(),d.push(v.x,v.y,v.z),u.push(X,1-L),S.push(f++)}g.push(S)}for(let b=0;b<i;b++)for(let S=0;S<s;S++){let L=g[S][b],q=g[S+1][b],N=g[S+1][b+1],X=g[S][b+1];if(e>0||S!==0)l.push(L,q,X),T+=3;if(t>0||S!==s-1)l.push(q,N,X),T+=3}c.addGroup(m,T,0),m+=T}function y(v){let _=f,T=new ve,w=new O,b=0,S=v===!0?e:t,L=v===!0?1:-1;for(let N=1;N<=i;N++)h.push(0,x*L,0),d.push(0,L,0),u.push(.5,.5),f++;let q=f;for(let N=0;N<=i;N++){let U=N/i*o+a,E=Math.cos(U),V=Math.sin(U);w.x=S*V,w.y=x*L,w.z=S*E,h.push(w.x,w.y,w.z),d.push(0,L,0),T.x=E*.5+.5,T.y=V*.5*L+.5,u.push(T.x,T.y),f++}for(let N=0;N<i;N++){let X=_+N,U=q+N;if(v===!0)l.push(U,U+1,X);else l.push(U+1,U,X);b+=3}c.addGroup(m,b,v===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new is(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){He("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,c;while(a<=o)if(i=Math.floor(a+(o-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let l=n[i],d=n[i+1]-l,u=(r-l)/d;return(i+u)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new ve:new O);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,i=[],s=[],r=[],a=new O,o=new Ye;for(let u=0;u<=e;u++){let f=u/e;i[u]=this.getTangentAt(f,new O)}s[0]=new O,r[0]=new O;let c=Number.MAX_VALUE,l=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);if(l<=c)c=l,n.set(1,0,0);if(h<=c)c=h,n.set(0,1,0);if(d<=c)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(tt(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(o.makeRotationAxis(a,f))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(tt(s[0].dot(s[e]),-1,1));if(u/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)u=-u;for(let f=1;f<=e;f++)s[f].applyMatrix4(o.makeRotationAxis(i[f],u*f)),r[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Gr extends xn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new ve){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=c-this.aY;o=d*l-u*h+this.aX,c=d*h+u*l+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ul extends Gr{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Ol(){let e=0,t=0,n=0,i=0;function s(r,a,o,c){e=r,t=o,n=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var Tu=new O,Au=new O,xc=new Ol,vc=new Ol,yc=new Ol;class Hr extends xn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let c,l;if(this.closed||a>0)c=i[(a-1)%s];else Au.subVectors(i[0],i[1]).add(i[0]),c=Au;let h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s)l=i[(a+2)%s];else Tu.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Tu;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(l),u);if(g<1e-4)g=1;if(f<1e-4)f=g;if(x<1e-4)x=g;xc.initNonuniformCatmullRom(c.x,h.x,d.x,l.x,f,g,x),vc.initNonuniformCatmullRom(c.y,h.y,d.y,l.y,f,g,x),yc.initNonuniformCatmullRom(c.z,h.z,d.z,l.z,f,g,x)}else if(this.curveType==="catmullrom")xc.initCatmullRom(c.x,h.x,d.x,l.x,this.tension),vc.initCatmullRom(c.y,h.y,d.y,l.y,this.tension),yc.initCatmullRom(c.z,h.z,d.z,l.z,this.tension);return n.set(xc.calc(o),vc.calc(o),yc.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function wu(e,t,n,i,s){let r=(i-t)*.5,a=(s-n)*.5,o=e*e,c=e*o;return(2*n-2*i+r+a)*c+(-3*n+3*i-2*r-a)*o+r*e+n}function Mm(e,t){let n=1-e;return n*n*t}function Tm(e,t){return 2*(1-e)*e*t}function Am(e,t){return e*e*t}function vr(e,t,n,i){return Mm(e,t)+Tm(e,n)+Am(e,i)}function wm(e,t){let n=1-e;return n*n*n*t}function Em(e,t){let n=1-e;return 3*n*n*e*t}function Rm(e,t){return 3*(1-e)*e*e*t}function Cm(e,t){return e*e*e*t}function yr(e,t,n,i,s){return wm(e,t)+Em(e,n)+Rm(e,i)+Cm(e,s)}class bo extends xn{constructor(e=new ve,t=new ve,n=new ve,i=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ve){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(yr(e,i.x,s.x,r.x,a.x),yr(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Bl extends xn{constructor(e=new O,t=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(yr(e,i.x,s.x,r.x,a.x),yr(e,i.y,s.y,r.y,a.y),yr(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _o extends xn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kl extends xn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xo extends xn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(vr(e,i.x,s.x,r.x),vr(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zl extends xn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(vr(e,i.x,s.x,r.x),vr(e,i.y,s.y,r.y),vr(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vo extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],c=i[r],l=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(wu(a,o.x,c.x,l.x,h.x),wu(a,o.y,c.y,l.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ve().fromArray(i))}return this}}var Ac=Object.freeze({__proto__:null,ArcCurve:Ul,CatmullRomCurve3:Hr,CubicBezierCurve:bo,CubicBezierCurve3:Bl,EllipseCurve:Gr,LineCurve:_o,LineCurve3:kl,QuadraticBezierCurve:xo,QuadraticBezierCurve3:zl,SplineCurve:vo});class Gl extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ac[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),c=o===0?0:1-r/o;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let c=0;c<o.length;c++){let l=o[c];if(n&&n.equals(l))continue;t.push(l),n=l}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ac[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Ha extends Gl{constructor(e){if(super(),this.type="Path",this.currentPoint=new ve,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _o(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new xo(this.currentPoint.clone(),new ve(e,t),new ve(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new bo(this.currentPoint.clone(),new ve(e,t),new ve(n,i),new ve(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new vo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let c=new Gr(e,t,n,i,s,r,a,o);if(this.curves.length>0){let h=c.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Wr extends Ha{constructor(e){super(e),this.uuid=Dn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ha().fromJSON(i))}return this}}function Pm(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=Bd(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i)r=Fm(e,t,r,n);if(e.length>80*n){o=e[0],c=e[1];let h=o,d=c;for(let u=n;u<s;u+=n){let f=e[u],g=e[u+1];if(f<o)o=f;if(g<c)c=g;if(f>h)h=f;if(g>d)d=g}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return Mr(r,a,n,o,c,l,0),a}function Bd(e,t,n,i,s){let r;if(s===Xm(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=Eu(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=Eu(a/i|0,e[a],e[a+1],r);if(r&&Ds(r,r.next))Ar(r),r=r.next;return r}function Zi(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(Ds(n,n.next)||Rt(n.prev,n,n.next)===0)){if(Ar(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Mr(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)zm(e,i,s,r);let o=e;while(e.prev!==e.next){let c=e.prev,l=e.next;if(r?Lm(e,i,s,r):Im(e)){t.push(c.i,e.i,l.i),Ar(e),e=l.next,o=l.next;continue}if(e=l,e===o){if(!a)Mr(Zi(e),t,n,i,s,r,1);else if(a===1)e=Dm(Zi(e),t),Mr(e,t,n,i,s,r,2);else if(a===2)Nm(e,t,n,i,s,r);break}}}function Im(e){let t=e.prev,n=e,i=e.next;if(Rt(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,c=n.y,l=i.y,h=Math.min(s,r,a),d=Math.min(o,c,l),u=Math.max(s,r,a),f=Math.max(o,c,l),g=i.next;while(g!==t){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&gr(s,o,r,c,a,l,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Lm(e,t,n,i){let s=e.prev,r=e,a=e.next;if(Rt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,c,l),g=Math.min(h,d,u),x=Math.max(o,c,l),m=Math.max(h,d,u),p=wc(f,g,t,n,i),y=wc(x,m,t,n,i),{prevZ:v,nextZ:_}=e;while(v&&v.z>=p&&_&&_.z<=y){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&gr(o,h,c,d,l,u,v.x,v.y)&&Rt(v.prev,v,v.next)>=0)return!1;if(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&gr(o,h,c,d,l,u,_.x,_.y)&&Rt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}while(v&&v.z>=p){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&gr(o,h,c,d,l,u,v.x,v.y)&&Rt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}while(_&&_.z<=y){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&gr(o,h,c,d,l,u,_.x,_.y)&&Rt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Dm(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!Ds(i,s)&&zd(i,n,n.next,s)&&Tr(i,s)&&Tr(s,i))t.push(i.i,n.i,s.i),Ar(n),Ar(n.next),n=e=s;n=n.next}while(n!==e);return Zi(n)}function Nm(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&Wm(a,o)){let c=Gd(a,o);a=Zi(a,a.next),c=Zi(c,c.next),Mr(a,t,n,i,s,r,0),Mr(c,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function Fm(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:e.length,l=Bd(e,o,c,i,!1);if(l===l.next)l.steiner=!0;s.push(Hm(l))}s.sort(Um);for(let r=0;r<s.length;r++)n=Om(s[r],n);return n}function Um(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function Om(e,t){let n=Bm(e,t);if(!n)return t;let i=Gd(n,e);return Zi(i,i.next),Zi(n,n.next)}function Bm(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(Ds(e,n))return n;do{if(Ds(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r){if(r=d,a=n.x<n.next.x?n:n.next,d===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=c&&i!==n.x&&kd(s<l?i:r,s,c,l,s<l?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);if(Tr(n,e)&&(d<h||d===h&&(n.x>a.x||n.x===a.x&&km(a,n))))a=n,h=d}n=n.next}while(n!==o);return a}function km(e,t){return Rt(e.prev,e,t.prev)<0&&Rt(t.next,e,e.next)<0}function zm(e,t,n,i){let s=e;do{if(s.z===0)s.z=wc(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Gm(s)}function Gm(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let l=0;l<n;l++)if(o++,a=a.nextZ,!a)break;let c=n;while(o>0||c>0&&a){if(o!==0&&(c===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,c--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function wc(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Hm(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function kd(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function gr(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&kd(e,t,n,i,s,r,a,o)}function Wm(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Vm(e,t)&&(Tr(e,t)&&Tr(t,e)&&qm(e,t)&&(Rt(e.prev,e,t.prev)||Rt(e,t.prev,t))||Ds(e,t)&&Rt(e.prev,e,e.next)>0&&Rt(t.prev,t,t.next)>0)}function Rt(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ds(e,t){return e.x===t.x&&e.y===t.y}function zd(e,t,n,i){let s=Oa(Rt(e,t,n)),r=Oa(Rt(e,t,i)),a=Oa(Rt(n,i,e)),o=Oa(Rt(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&Ua(e,n,t))return!0;if(r===0&&Ua(e,i,t))return!0;if(a===0&&Ua(n,e,i))return!0;if(o===0&&Ua(n,t,i))return!0;return!1}function Ua(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Oa(e){return e>0?1:e<0?-1:0}function Vm(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&zd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Tr(e,t){return Rt(e.prev,e,e.next)<0?Rt(e,t,e.next)>=0&&Rt(e,e.prev,t)>=0:Rt(e,t,e.prev)<0||Rt(e,e.next,t)<0}function qm(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Gd(e,t){let n=Ec(e.i,e.x,e.y),i=Ec(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Eu(e,t,n,i){let s=Ec(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Ar(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function Ec(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xm(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class Hd{static triangulate(e,t,n=2){return Pm(e,t,n)}}class Ki{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return Ki.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Ru(e),Cu(n,e);let r=e.length;t.forEach(Ru);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,Cu(n,t[o]);let a=Hd.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function Ru(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function Cu(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class Vr extends St{constructor(e=new Wr([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let c=e[a];r(c)}this.setAttribute("position",new ht(i,3)),this.setAttribute("uv",new ht(s,2)),this.computeVertexNormals();function r(a){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:u-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,p=t.UVGenerator!==void 0?t.UVGenerator:jm,y,v=!1,_,T,w,b;if(m){y=m.getSpacedPoints(l),v=!0,d=!1;let D=m.isCatmullRomCurve3?m.closed:!1;_=m.computeFrenetFrames(l,D),T=new O,w=new O,b=new O}if(!d)x=0,u=0,f=0,g=0;let S=a.extractPoints(c),{shape:L,holes:q}=S;if(!Ki.isClockWise(L)){L=L.reverse();for(let D=0,G=q.length;D<G;D++){let j=q[D];if(Ki.isClockWise(j))q[D]=j.reverse()}}function X(D){let se=D[0];for(let ee=1;ee<=D.length;ee++){let Z=ee%D.length,ue=D[Z],fe=ue.x-se.x,_e=ue.y-se.y,be=fe*fe+_e*_e,I=Math.max(Math.abs(ue.x),Math.abs(ue.y),Math.abs(se.x),Math.abs(se.y)),Ue=10000000000000001e-36*I*I;if(be<=Ue){D.splice(Z,1),ee--;continue}se=ue}}X(L),q.forEach(X);let U=q.length,E=L;for(let D=0;D<U;D++){let G=q[D];L=L.concat(G)}function V(D,G,j){if(!G)Je("ExtrudeGeometry: vec does not exist");return D.clone().addScaledVector(G,j)}let C=L.length;function R(D,G,j){let se,ee,Z,ue=D.x-G.x,fe=D.y-G.y,_e=j.x-D.x,be=j.y-D.y,I=ue*ue+fe*fe,Ue=ue*be-fe*_e;if(Math.abs(Ue)>Number.EPSILON){let Be=Math.sqrt(I),ct=Math.sqrt(_e*_e+be*be),Ae=G.x-fe/Be,rt=G.y+ue/Be,Ke=j.x-be/ct,Ze=j.y+_e/ct,Ot=((Ke-Ae)*be-(Ze-rt)*_e)/(ue*be-fe*_e);se=Ae+ue*Ot-D.x,ee=rt+fe*Ot-D.y;let P=se*se+ee*ee;if(P<=2)return new ve(se,ee);else Z=Math.sqrt(P/2)}else{let Be=!1;if(ue>Number.EPSILON){if(_e>Number.EPSILON)Be=!0}else if(ue<-Number.EPSILON){if(_e<-Number.EPSILON)Be=!0}else if(Math.sign(fe)===Math.sign(be))Be=!0;if(Be)se=-fe,ee=ue,Z=Math.sqrt(I);else se=ue,ee=fe,Z=Math.sqrt(I/2)}return new ve(se/Z,ee/Z)}let Q=[];for(let D=0,G=E.length,j=G-1,se=D+1;D<G;D++,j++,se++){if(j===G)j=0;if(se===G)se=0;Q[D]=R(E[D],E[j],E[se])}let F=[],k,J=Q.concat();for(let D=0,G=U;D<G;D++){let j=q[D];k=[];for(let se=0,ee=j.length,Z=ee-1,ue=se+1;se<ee;se++,Z++,ue++){if(Z===ee)Z=0;if(ue===ee)ue=0;k[se]=R(j[se],j[Z],j[ue])}F.push(k),J=J.concat(k)}let re;if(x===0)re=Ki.triangulateShape(E,q);else{let D=[],G=[];for(let j=0;j<x;j++){let se=j/x,ee=u*Math.cos(se*Math.PI/2),Z=f*Math.sin(se*Math.PI/2)+g;for(let ue=0,fe=E.length;ue<fe;ue++){let _e=V(E[ue],Q[ue],Z);if(ge(_e.x,_e.y,-ee),se===0)D.push(_e)}for(let ue=0,fe=U;ue<fe;ue++){let _e=q[ue];k=F[ue];let be=[];for(let I=0,Ue=_e.length;I<Ue;I++){let Be=V(_e[I],k[I],Z);if(ge(Be.x,Be.y,-ee),se===0)be.push(Be)}if(se===0)G.push(be)}}re=Ki.triangulateShape(D,G)}let K=re.length,ae=f+g;for(let D=0;D<C;D++){let G=d?V(L[D],J[D],ae):L[D];if(!v)ge(G.x,G.y,0);else w.copy(_.normals[0]).multiplyScalar(G.x),T.copy(_.binormals[0]).multiplyScalar(G.y),b.copy(y[0]).add(w).add(T),ge(b.x,b.y,b.z)}for(let D=1;D<=l;D++)for(let G=0;G<C;G++){let j=d?V(L[G],J[G],ae):L[G];if(!v)ge(j.x,j.y,h/l*D);else w.copy(_.normals[D]).multiplyScalar(j.x),T.copy(_.binormals[D]).multiplyScalar(j.y),b.copy(y[D]).add(w).add(T),ge(b.x,b.y,b.z)}for(let D=x-1;D>=0;D--){let G=D/x,j=u*Math.cos(G*Math.PI/2),se=f*Math.sin(G*Math.PI/2)+g;for(let ee=0,Z=E.length;ee<Z;ee++){let ue=V(E[ee],Q[ee],se);ge(ue.x,ue.y,h+j)}for(let ee=0,Z=q.length;ee<Z;ee++){let ue=q[ee];k=F[ee];for(let fe=0,_e=ue.length;fe<_e;fe++){let be=V(ue[fe],k[fe],se);if(!v)ge(be.x,be.y,h+j);else ge(be.x,be.y+y[l-1].y,y[l-1].x+j)}}}me(),ye();function me(){let D=i.length/3;if(d){let G=0,j=C*G;for(let se=0;se<K;se++){let ee=re[se];qe(ee[2]+j,ee[1]+j,ee[0]+j)}G=l+x*2,j=C*G;for(let se=0;se<K;se++){let ee=re[se];qe(ee[0]+j,ee[1]+j,ee[2]+j)}}else{for(let G=0;G<K;G++){let j=re[G];qe(j[2],j[1],j[0])}for(let G=0;G<K;G++){let j=re[G];qe(j[0]+C*l,j[1]+C*l,j[2]+C*l)}}n.addGroup(D,i.length/3-D,0)}function ye(){let D=i.length/3,G=0;Me(E,G),G+=E.length;for(let j=0,se=q.length;j<se;j++){let ee=q[j];Me(ee,G),G+=ee.length}n.addGroup(D,i.length/3-D,1)}function Me(D,G){let j=D.length;while(--j>=0){let se=j,ee=j-1;if(ee<0)ee=D.length-1;for(let Z=0,ue=l+x*2;Z<ue;Z++){let fe=C*Z,_e=C*(Z+1),be=G+se+fe,I=G+ee+fe,Ue=G+ee+_e,Be=G+se+_e;H(be,I,Ue,Be)}}}function ge(D,G,j){o.push(D),o.push(G),o.push(j)}function qe(D,G,j){z(D),z(G),z(j);let se=i.length/3,ee=p.generateTopUV(n,i,se-3,se-2,se-1);Y(ee[0]),Y(ee[1]),Y(ee[2])}function H(D,G,j,se){z(D),z(G),z(se),z(G),z(j),z(se);let ee=i.length/3,Z=p.generateSideWallUV(n,i,ee-6,ee-3,ee-2,ee-1);Y(Z[0]),Y(Z[1]),Y(Z[3]),Y(Z[1]),Y(Z[2]),Y(Z[3])}function z(D){i.push(o[D*3+0]),i.push(o[D*3+1]),i.push(o[D*3+2])}function Y(D){s.push(D.x),s.push(D.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Km(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new Ac[i.type]().fromJSON(i);return new Vr(n,e.options)}}var jm={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new ve(r,a),new ve(o,c),new ve(l,h)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],c=t[n*3+2],l=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];if(Math.abs(o-h)<Math.abs(a-l))return[new ve(a,1-c),new ve(l,1-d),new ve(u,1-g),new ve(x,1-p)];else return[new ve(o,1-c),new ve(h,1-d),new ve(f,1-g),new ve(m,1-p)]}};function Km(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class js extends St{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=tt(i,0,Math.PI*2);let s=[],r=[],a=[],o=[],c=[],l=1/t,h=new O,d=new ve,u=new O,f=new O,g=new O,x=0,m=0;for(let p=0;p<=e.length-1;p++)switch(p){case 0:x=e[p+1].x-e[p].x,m=e[p+1].y-e[p].y,u.x=m*1,u.y=-x,u.z=m*0,g.copy(u),u.normalize(),o.push(u.x,u.y,u.z);break;case e.length-1:g.normalize(),o.push(g.x,g.y,g.z);break;default:x=e[p+1].x-e[p].x,m=e[p+1].y-e[p].y,u.x=m*1,u.y=-x,u.z=m*0,f.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),o.push(u.x,u.y,u.z),g.copy(f)}for(let p=0;p<=t;p++){let y=n+p*l*i,v=Math.sin(y),_=Math.cos(y);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*v,h.y=e[T].y,h.z=e[T].x*_,r.push(h.x,h.y,h.z),d.x=p/t,d.y=T/(e.length-1),a.push(d.x,d.y);let w=o[3*T+0]*v,b=o[3*T+1],S=o[3*T+0]*_;c.push(w,b,S)}}for(let p=0;p<t;p++)for(let y=0;y<e.length-1;y++){let v=y+p*e.length,_=v,T=v+e.length,w=v+e.length+1,b=v+1;s.push(_,T,b),s.push(w,b,T)}this.setIndex(s),this.setAttribute("position",new ht(r,3)),this.setAttribute("uv",new ht(a,2)),this.setAttribute("normal",new ht(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.points,e.segments,e.phiStart,e.phiLength)}}class hi extends St{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),c=a+1,l=o+1,h=e/a,d=t/o,u=[],f=[],g=[],x=[];for(let m=0;m<l;m++){let p=m*d-r;for(let y=0;y<c;y++){let v=y*h-s;f.push(v,-p,0),g.push(0,0,1),x.push(y/a),x.push(1-m/o)}}for(let m=0;m<o;m++)for(let p=0;p<a;p++){let y=p+c*m,v=p+c*(m+1),_=p+1+c*(m+1),T=p+1+c*m;u.push(y,v,T),u.push(v,_,T)}this.setIndex(u),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(g,3)),this.setAttribute("uv",new ht(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hi(e.width,e.height,e.widthSegments,e.heightSegments)}}class qr extends St{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),c=0,l=[],h=new O,d=new O,u=[],f=[],g=[],x=[];for(let m=0;m<=n;m++){let p=[],y=m/n,v=r+y*a,_=e*Math.cos(v),T=Math.sqrt(e*e-_*_),w=0;if(m===0&&r===0)w=.5/t;else if(m===n&&o===Math.PI)w=-.5/t;for(let b=0;b<=t;b++){let S=b/t,L=i+S*s;h.x=-T*Math.cos(L),h.y=_,h.z=T*Math.sin(L),f.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),x.push(S+w,1-y),p.push(c++)}l.push(p)}for(let m=0;m<n;m++)for(let p=0;p<t;p++){let y=l[m][p+1],v=l[m][p],_=l[m+1][p],T=l[m+1][p+1];if(m!==0||r>0)u.push(y,v,T);if(m!==n-1||o<Math.PI)u.push(v,_,T)}this.setIndex(u),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(g,3)),this.setAttribute("uv",new ht(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function ss(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Pu(s))if(s.isRenderTargetTexture)He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Pu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function tn(e){let t={};for(let n=0;n<e.length;n++){let i=ss(e[n]);for(let s in i)t[s]=i[s]}return t}function Pu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Jm(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Hl(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return it.workingColorSpace}var Wd={clone:ss,merge:tn},Ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dt extends cn{constructor(e){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ym,this.fragmentShader=Zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=Jm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(i.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ye().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Wl extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ks extends cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ln extends Ks{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return Ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Vl extends cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ql extends cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function yi(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function br(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function $m(e){function t(s,r){return e[s]-e[r]}let n=e.length,i=Array(n);for(let s=0;s!==n;++s)i[s]=s;return i.sort(t),i}function Iu(e,t,n){let i=e.length,s=new e.constructor(i);for(let r=0,a=0;a!==i;++r){let o=n[r]*t;for(let c=0;c!==t;++c)s[a++]=e[o+c]}return s}function Qm(e,t,n,i){let s=1,r=e[0];while(r!==void 0&&r[i]===void 0)r=e[s++];if(r===void 0)return;let a=r[i];if(a===void 0)return;if(Array.isArray(a))do{if(a=r[i],a!==void 0)t.push(r.time),n.push(...a);r=e[s++]}while(r!==void 0);else if(a.toArray!==void 0)do{if(a=r[i],a!==void 0)t.push(r.time),a.toArray(n,n.length);r=e[s++]}while(r!==void 0);else do{if(a=r[i],a!==void 0)t.push(r.time),n.push(a);r=e[s++]}while(r!==void 0)}class ui{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let r;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}r=t.length;break n}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break t}r=n,n=0;break n}break e}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Xl extends ui{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(o-n),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,f=(n-t)/(i-t),g=f*f,x=g*f,m=-d*x+2*d*g-d*f,p=(1+d)*x+(-1.5-2*d)*g+(-.5+d)*f+1,y=(-1-u)*x+(1.5+u)*g+.5*f,v=u*x-u*g;for(let _=0;_!==a;++_)s[_]=m*r[l+_]+p*r[c+_]+y*r[o+_]+v*r[h+_];return s}}class yo extends ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=(n-t)/(i-t),h=1-l;for(let d=0;d!==a;++d)s[d]=r[c+d]*h+r[o+d]*l;return s}}class jl extends ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Kl extends ui{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=this.inTangents,h=this.outTangents;if(!l||!h){let f=(n-t)/(i-t),g=1-f;for(let x=0;x!==a;++x)s[x]=r[c+x]*g+r[o+x]*f;return s}let d=a*2,u=e-1;for(let f=0;f!==a;++f){let g=r[c+f],x=r[o+f],m=u*d+f*2,p=h[m],y=h[m+1],v=e*d+f*2,_=l[v],T=l[v+1],w=tg(n,t,p,_,i);s[f]=Vd(w,g,y,T,x)}return s}}function Vd(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function eg(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function tg(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Vd(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let c=eg(r,t,n,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}class mn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yi(t,this.TimeBufferType),this.values=yi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yi(e.times,Array),values:yi(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(br(e.settings))n.settings={inTangents:yi(e.settings.inTangents,Array),outTangents:yi(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Kl(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return He("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(br(this.settings))Lu(this.settings.inTangents,e),Lu(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(br(this.settings))Du(this.settings.inTangents,e),Du(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Je("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Je("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Je("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){Je("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(zp(i))for(let a=0,o=i.length;a!==o;++a){let c=i[a];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,c=e[a],l=e[a+1];if(c!==l&&(a!==1||c!==e[0]))if(!i){let h=a*n,d=h-n,u=h+n;for(let f=0;f!==n;++f){let g=t[h+f];if(g!==t[d+f]||g!==t[u+f]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,c=0;c!==n;++c)t[o+c]=t[a+c];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,br(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Lu(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Du(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=2301;class Ci extends mn{constructor(e,t,n){super(e,t,n)}}Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=2300;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;class So extends mn{constructor(e,t,n,i){super(e,t,n,i)}}So.prototype.ValueTypeName="color";class Pi extends mn{constructor(e,t,n,i){super(e,t,n,i)}}Pi.prototype.ValueTypeName="number";class Jl extends ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),c=e*a;for(let l=c+a;c!==l;c+=4)qt.slerpFlat(s,0,r,c-a,r,c,o);return s}}class Ii extends mn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Jl(this.times,this.values,this.getValueSize(),e)}}Ii.prototype.ValueTypeName="quaternion";Ii.prototype.InterpolantFactoryMethodSmooth=void 0;class Li extends mn{constructor(e,t,n){super(e,t,n)}}Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=2300;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;class rs extends mn{constructor(e,t,n,i){super(e,t,n,i)}}rs.prototype.ValueTypeName="vector";class Ns{constructor(e="",t=-1,n=[],i=2500){if(this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Dn(),this.userData={},this.duration<0)this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(ig(n[r]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=n.length;s!==r;++s)t.push(mn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,r=[];for(let a=0;a<s;a++){let o=[],c=[];o.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let l=$m(o);if(o=Iu(o,1,l),c=Iu(c,1,l),!i&&o[0]===0)o.push(s),c.push(c[0]);r.push(new Pi(".morphTargetInfluences["+t[a].name+"]",o,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,o=e.length;a<o;a++){let c=e[a],l=c.name.match(s);if(l&&l.length>1){let h=l[1],d=i[h];if(!d)i[h]=d=[];d.push(c)}}let r=[];for(let a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return r}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function ng(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Pi;case"vector":case"vector2":case"vector3":case"vector4":return rs;case"color":return So;case"quaternion":return Ii;case"bool":case"boolean":return Ci;case"string":return Li}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function ig(e){if(e.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=ng(e.type);if(e.times===void 0){let i=[],s=[];Qm(e.keys,i,s,"value"),e.times=i,e.values=s}let n;if(t.parse!==void 0)n=t.parse(e);else n=new t(e.name,e.times,e.values,e.interpolation);if(br(e.settings))n.settings={inTangents:yi(e.settings.inTangents,Float32Array),outTangents:yi(e.settings.outTangents,Float32Array)};return n}var zn={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;if(Nu(e))return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;if(Nu(e))return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Nu(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch(t){return!1}}class Yl{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(l){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(l,r,a)}s=!0},this.itemEnd=function(l){if(r++,i.onProgress!==void 0)i.onProgress(l,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(l){if(i.onError!==void 0)i.onError(l)},this.resolveURL=function(l){if(l=l.normalize("NFC"),o)return o(l);return l},this.setURLModifier=function(l){return o=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);if(h!==-1)c.splice(h,2);return this},this.getHandler=function(l){for(let h=0,d=c.length;h<d;h+=2){let u=c[h],f=c[h+1];if(u.global)u.lastIndex=0;if(u.test(l))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var qd=new Yl;class di{constructor(e){if(this.manager=e!==void 0?e:qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}di.DEFAULT_MATERIAL_NAME="__DEFAULT";var ri={};class Xd extends Error{constructor(e,t){super(e),this.response=t}}class Xr extends di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=zn.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{if(t)t(s);this.manager.itemEnd(e)},0);return}if(ri[e]!==void 0){ri[e].push({onLoad:t,onProgress:n,onError:i});return}ri[e]=[],ri[e].push({onLoad:t,onProgress:n,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,o=this.responseType;fetch(r).then((c)=>{if(c.status===200||c.status===0){if(c.status===0)He("FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let l=ri[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=d?parseInt(d):0,f=u!==0,g=0,x=new ReadableStream({start(m){p();function p(){h.read().then(({done:y,value:v})=>{if(y)m.close();else{g+=v.byteLength;let _=new ProgressEvent("progress",{lengthComputable:f,loaded:g,total:u});for(let T=0,w=l.length;T<w;T++){let b=l[T];if(b.onProgress)b.onProgress(_)}m.enqueue(v),p()}},(y)=>{m.error(y)})}}});return new Response(x)}else throw new Xd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then((c)=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((l)=>new DOMParser().parseFromString(l,a));case"json":return c.json();default:if(a==="")return c.text();else{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,u=new TextDecoder(d);return c.arrayBuffer().then((f)=>u.decode(f))}}}).then((c)=>{zn.add(`file:${e}`,c);let l=ri[e];delete ri[e];for(let h=0,d=l.length;h<d;h++){let u=l[h];if(u.onLoad)u.onLoad(c)}}).catch((c)=>{let l=ri[e];if(l===void 0)throw this.manager.itemError(e),c;delete ri[e];for(let h=0,d=l.length;h<d;h++){let u=l[h];if(u.onError)u.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var Es=new WeakMap;class Zl extends di{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=zn.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let h=Es.get(r);if(h===void 0)h=[],Es.set(r,h);h.push({onLoad:t,onError:i})}return r}let a=Is("img");function o(){if(l(),t)t(this);let h=Es.get(this)||[];for(let d=0;d<h.length;d++){let u=h[d];if(u.onLoad)u.onLoad(this)}Es.delete(this),s.manager.itemEnd(e)}function c(h){if(l(),i)i(h);zn.remove(`image:${e}`);let d=Es.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];if(f.onError)f.onError(h)}Es.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function l(){a.removeEventListener("load",o,!1),a.removeEventListener("error",c,!1)}if(a.addEventListener("load",o,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)a.crossOrigin=this.crossOrigin}return zn.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class Js extends di{constructor(e){super(e)}load(e,t,n,i){let s=new Lt,r=new Zl(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){if(s.image=a,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class jr extends gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var Sc=new Ye,Fu=new O,Uu=new O;class Kr{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oi,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Fu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fu),Uu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,c=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1);else t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1);t.multiply(Sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Ba=new O,ka=new qt,Bn=new O;class Mo extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Ba,ka,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Ba,ka,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){if(super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ba,ka,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Ba,ka,Bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var vi=new O,Ou=new ve,Bu=new ve;class Vt extends Mo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yi*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,Ou,Bu),t.subVectors(Bu,Ou)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_r*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:c}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/c,i*=r.width/o,n*=r.height/c}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class jd extends Kr{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Yi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;if(n!==t.fov||i!==t.aspect||s!==t.far)t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix();super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class To extends jr{constructor(e,t,n=0,i=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new jd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);if(t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture)t.object.map=this.map.toJSON(e).uuid;return t.object.shadow=this.shadow.toJSON(),t}}class Kd extends Kr{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0}}class Ao extends jr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Kd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ys extends Mo{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=l*this.view.offsetY,o=a-l*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Jd extends Kr{constructor(){super(new Ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wo extends jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new Jd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Di{static extractUrlBase(e){let t=e.lastIndexOf("/");if(t===-1)return"./";return e.slice(0,t+1)}static resolveURL(e,t){if(typeof e!=="string"||e==="")return"";if(/^https?:\/\//i.test(t)&&/^\//.test(e))t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(e))return e;if(/^data:.*,.*$/i.test(e))return e;if(/^blob:.*$/i.test(e))return e;return t+e}}var Mc=new WeakMap;class Eo extends di{constructor(e){if(super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")He("ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")He("ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=zn.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then((c)=>{if(Mc.has(r)===!0){if(i)i(Mc.get(r));s.manager.itemError(e),s.manager.itemEnd(e)}else{if(t)t(c);s.manager.itemEnd(e)}});return}setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){if(zn.add(`image-bitmap:${e}`,c),t)t(c);return s.manager.itemEnd(e),c}).catch(function(c){if(i)i(c);Mc.set(o,c),zn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});zn.add(`image-bitmap:${e}`,o),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var Rs=-90,Cs=1;class Jr extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Vt(Rs,Cs,e,t);i.layers=this.layers,this.add(i);let s=new Vt(Rs,Cs,e,t);s.layers=this.layers,this.add(s);let r=new Vt(Rs,Cs,e,t);r.layers=this.layers,this.add(r);let a=new Vt(Rs,Cs,e,t);a.layers=this.layers,this.add(a);let o=new Vt(Rs,Cs,e,t);o.layers=this.layers,this.add(o);let c=new Vt(Rs,Cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,c,l]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;if(e.isWebGLRenderer===!0)x=e.state.buffers.depth.getReversed();else x=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),x&&e.autoClear===!1)e.clearDepth();e.render(t,l),e.setRenderTarget(h,d,u),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class $l extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Ql{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,r;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,r=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,r=this.cumulativeWeight;if(r===0){for(let a=0;a!==i;++a)n[s+a]=n[a];r=t}else{r+=t;let a=t/r;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=r}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;if(this.cumulativeWeightAdditive===0)this._setIdentity();this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let o=t*this._origIndex;this._mixBufferRegion(n,i,o,1-s,t)}if(r>0)this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let o=t,c=t+t;o!==c;++o)if(n[o]!==n[o+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,r=i;s!==r;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let r=0;r!==s;++r)e[t+r]=e[n+r]}_slerp(e,t,n,i){qt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let r=this._workIndex*s;qt.multiplyQuaternionsFlat(e,r,e,t,e,n),qt.slerpFlat(e,t,e,t,e,r,i)}_lerp(e,t,n,i,s){let r=1-i;for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]*r+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let r=0;r!==s;++r){let a=t+r;e[a]=e[a]+e[n+r]*i}}}var eh="\\[\\]\\.:\\/",sg=new RegExp("["+eh+"]","g"),th="[^"+eh+"]",rg="[^"+eh.replace("\\.","")+"]",ag=/((?:WC+[\/:])*)/.source.replace("WC",th),og=/(WCOD+)?/.source.replace("WCOD",rg),cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),hg=new RegExp("^"+ag+og+cg+lg+"$"),ug=["material","materials","bones","map"];class Yd{constructor(e,t,n){let i=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ut{constructor(e,t,n){this.path=t,this.parsedPath=n||ut.parseTrackName(t),this.node=ut.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new ut(e,t,n);else return new ut.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sg,"")}static parseTrackName(e){let t=hg.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(ug.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=ut.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ut.Composite=Yd;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class nh{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,r=s.length,a=Array(r),o={endingStart:2400,endingEnd:2400};for(let c=0;c!==r;++c){let l=s[c].createInterpolant(null);a[c]=l,l.settings=o}this._interpolantSettings=o,this._interpolants=a,this._propertyBindings=Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,r=s/i,a=i/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,r,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;if(e!==null)this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e);return this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,r=this.timeScale,a=this._timeScaleInterpolant;if(a===null)a=i._lendControlInterpolant(),this._timeScaleInterpolant=a;let o=a.parameterPositions,c=a.sampleValues;return o[0]=s,o[1]=s+n,c[0]=e/r,c[1]=t/r,this}stopWarping(){let e=this._timeScaleInterpolant;if(e!==null)this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e);return this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let o=(e-s)*n;if(o<0||n===0)t=0;else this._startTime=null,t=n*o}t*=this._updateTimeScale(e);let r=this._updateTime(t),a=this._updateWeight(e);if(a>0){let o=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case 2501:for(let l=0,h=o.length;l!==h;++l)o[l].evaluate(r),c[l].accumulateAdditive(a);break;case 2500:default:for(let l=0,h=o.length;l!==h;++l)o[l].evaluate(r),c[l].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];if(t*=i,e>n.parameterPositions[1]){if(this.stopFading(),i===0)this.enabled=!1}}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];if(t*=i,e>n.parameterPositions[1]){if(t===0)this.paused=!0;else{if(this._restoreTimeScale!==null)t=this._restoreTimeScale;this.timeScale=t}this.stopWarping()}}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,r=n===2202;if(e===0){if(s===-1)return i;return r&&(s&1)===1?t-i:i}if(n===2200){if(s===-1)this._loopCount=0,this._setEndings(!0,!0,!1);e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1)if(e>=0)s=0,this._setEndings(!0,this.repetitions===0,r);else this._setEndings(this.repetitions===0,!0,r);if(i>=t||i<0){let a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);let o=this.repetitions-s;if(o<=0){if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1})}else{if(o===1){let c=e<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=s,this.time=i;if(r&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;if(n)i.endingStart=2401,i.endingEnd=2401;else{if(e)i.endingStart=this.zeroSlopeAtStart?2401:2400;else i.endingStart=2402;if(t)i.endingEnd=this.zeroSlopeAtEnd?2401:2400;else i.endingEnd=2402}}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,r=this._weightInterpolant;if(r===null)r=i._lendControlInterpolant(),this._weightInterpolant=r;let a=r.parameterPositions,o=r.sampleValues;return a[0]=s,o[0]=t,a[1]=s+e,o[1]=n,this}}var dg=new Float32Array(1);class Ro extends Wn{constructor(e){if(super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,{_propertyBindings:r,_interpolants:a}=e,o=n.uuid,c=this._bindingsByRootAndName,l=c[o];if(l===void 0)l={},c[o]=l;for(let h=0;h!==s;++h){let d=i[h],u=d.name,f=l[u];if(f!==void 0)++f.referenceCount,r[h]=f;else{if(f=r[h],f!==void 0){if(f._cacheIndex===null)++f.referenceCount,this._addInactiveBinding(f,o,u);continue}let g=t&&t._propertyBindings[h].binding.parsedPath;f=new Ql(ut.create(n,u,g),d.ValueTypeName,d.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,o,u),r[h]=f}a[h].resultBuffer=f.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];if(s.useCount++===0)this._lendBinding(s),s.saveOriginalState()}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];if(--s.useCount===0)s.restoreOriginalState(),this._takeBackBinding(s)}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,r=s[t];if(r===void 0)r={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=r;else{let a=r.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),r.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,r=this._actionsByClip,a=r[s],o=a.knownActions,c=o[o.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,o[l]=c,o.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,d=(e._localRoot||this._root).uuid;if(delete h[d],o.length===0)delete r[s];this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];if(--s.referenceCount===0)this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,r=i[t];if(r===void 0)r={},i[t]=r;r[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,r=this._bindingsByRootAndName,a=r[i],o=t[t.length-1],c=e._cacheIndex;if(o._cacheIndex=c,t[c]=o,t.pop(),delete a[s],Object.keys(a).length===0)delete r[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];if(n===void 0)n=new yo(new Float32Array(2),new Float32Array(2),1,dg),n.__cacheIndex=t,e[t]=n;return n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,r=typeof e==="string"?Ns.findByName(i,e):e,a=r!==null?r.uuid:e,o=this._actionsByClip[a],c=null;if(n===void 0)if(r!==null)n=r.blendMode;else n=2500;if(o!==void 0){let h=o.actionByRoot[s];if(h!==void 0&&h.blendMode===n)return h;if(c=o.knownActions[0],r===null)r=c._clip}if(r===null)return null;let l=new nh(this,r,t,n);return this._bindAction(l,c),this._addInactiveAction(l,a,s),l}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e==="string"?Ns.findByName(n,e):e,r=s?s.uuid:e,a=this._actionsByClip[r];if(a!==void 0)return a.actionByRoot[i]||null;return null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),r=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,r);let a=this._bindings,o=this._nActiveBindings;for(let c=0;c!==o;++c)a[c].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let r=s.knownActions;for(let a=0,o=r.length;a!==o;++a){let c=r[a];this._deactivateAction(c);let l=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=l,t[l]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let r in n){let a=n[r].actionByRoot,o=a[t];if(o!==void 0)this._deactivateAction(o),this._removeInactiveAction(o)}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let r in s){let a=s[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);if(n!==null)this._deactivateAction(n),this._removeInactiveAction(n)}}class Zd{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function ih(e,t,n,i){let s=fg(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function fg(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)He("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function vf(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function pg(e){let t=new WeakMap;function n(o,c){let{array:l,usage:h}=o,d=l.byteLength,u=e.createBuffer();e.bindBuffer(c,u),e.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=e.HALF_FLOAT;else if(l instanceof Uint16Array)if(o.isFloat16BufferAttribute)f=e.HALF_FLOAT;else f=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=e.SHORT;else if(l instanceof Uint32Array)f=e.UNSIGNED_INT;else if(l instanceof Int32Array)f=e.INT;else if(l instanceof Int8Array)f=e.BYTE;else if(l instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let{array:h,updateRanges:d}=c;if(e.bindBuffer(l,o),d.length===0)e.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];if(x.start<=g.start+g.count+1)g.count=Math.max(g.count,x.start+x.count-g.start);else++u,d[u]=x}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];e.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let c=t.get(o);if(c)e.deleteBuffer(c.buffer),t.delete(o)}function a(o,c){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let h=t.get(o);if(!h||h.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,n(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gg=`#ifdef USE_ALPHAHASH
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
#endif`,bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yg=`#ifdef USE_AOMAP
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
#endif`,Sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mg=`#ifdef USE_BATCHING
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
#endif`,Tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rg=`#ifdef USE_IRIDESCENCE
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
#endif`,Cg=`#ifdef USE_BUMPMAP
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bg=`#define PI 3.141592653589793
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
} // validated`,kg=`vec3 transformedNormal = objectNormal;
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
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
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
}`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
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
#endif`,d0=`uniform sampler2D dfgLUT;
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
}`,f0=`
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T0=`#if defined( USE_POINTS_UV )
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
#endif`,A0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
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
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`#ifdef USE_MORPHTARGETS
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
#endif`,I0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q0=`float getShadowMask() {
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
}`,eb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tb=`#ifdef USE_SKINNING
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
#endif`,nb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ib=`#ifdef USE_SKINNING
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
#endif`,sb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ab=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ob=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cb=`#ifdef USE_TRANSMISSION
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
#endif`,lb=`#ifdef USE_TRANSMISSION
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
#endif`,hb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var fb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mb=`uniform sampler2D t2D;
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
}`,gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bb=`uniform float backgroundBlurriness;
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
}`,_b=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vb=`#include <common>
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
}`,yb=`#if DEPTH_PACKING == 3200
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
}`,Sb=`#define DISTANCE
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
}`,Mb=`#define DISTANCE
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
}`,Tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ab=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wb=`uniform float scale;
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
}`,Eb=`uniform vec3 diffuse;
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
}`,Rb=`#include <common>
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
}`,Cb=`uniform vec3 diffuse;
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
}`,Pb=`#define LAMBERT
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
}`,Ib=`#define LAMBERT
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
}`,Lb=`#define MATCAP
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
}`,Db=`#define MATCAP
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
}`,Nb=`#define NORMAL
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
}`,Fb=`#define NORMAL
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
}`,Ub=`#define PHONG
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
}`,Ob=`#define PHONG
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
}`,Bb=`#define STANDARD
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
}`,kb=`#define STANDARD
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
}`,zb=`#define TOON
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
}`,Gb=`#define TOON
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
}`,Hb=`uniform float size;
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
}`,Wb=`uniform vec3 diffuse;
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
}`,Vb=`#include <common>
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
}`,qb=`uniform vec3 color;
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
}`,Xb=`uniform float rotation;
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
}`,jb=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:mg,alphahash_pars_fragment:gg,alphamap_fragment:bg,alphamap_pars_fragment:_g,alphatest_fragment:xg,alphatest_pars_fragment:vg,aomap_fragment:yg,aomap_pars_fragment:Sg,batching_pars_vertex:Mg,batching_vertex:Tg,begin_vertex:Ag,beginnormal_vertex:wg,bsdfs:Eg,iridescence_fragment:Rg,bumpmap_pars_fragment:Cg,clipping_planes_fragment:Pg,clipping_planes_pars_fragment:Ig,clipping_planes_pars_vertex:Lg,clipping_planes_vertex:Dg,color_fragment:Ng,color_pars_fragment:Fg,color_pars_vertex:Ug,color_vertex:Og,common:Bg,defaultnormal_vertex:kg,displacementmap_pars_vertex:zg,displacementmap_vertex:Gg,emissivemap_fragment:Hg,emissivemap_pars_fragment:Wg,colorspace_fragment:Vg,colorspace_pars_fragment:qg,envmap_fragment:Xg,envmap_common_pars_fragment:jg,envmap_pars_fragment:Kg,envmap_pars_vertex:Jg,envmap_physical_pars_fragment:a0,envmap_vertex:Yg,fog_vertex:Zg,fog_pars_vertex:$g,fog_fragment:Qg,fog_pars_fragment:e0,gradientmap_pars_fragment:t0,lightmap_pars_fragment:n0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:s0,lights_pars_begin:r0,lights_toon_fragment:o0,lights_toon_pars_fragment:c0,lights_phong_fragment:l0,lights_phong_pars_fragment:h0,lights_physical_fragment:u0,lights_physical_pars_fragment:d0,lights_fragment_begin:f0,lights_fragment_maps:p0,lights_fragment_end:m0,lightprobes_pars_fragment:g0,logdepthbuf_fragment:b0,logdepthbuf_pars_fragment:_0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:v0,map_fragment:y0,map_pars_fragment:S0,map_particle_fragment:M0,map_particle_pars_fragment:T0,metalnessmap_fragment:A0,metalnessmap_pars_fragment:w0,morphinstance_vertex:E0,morphcolor_vertex:R0,morphnormal_vertex:C0,morphtarget_pars_vertex:P0,morphtarget_vertex:I0,normal_fragment_begin:L0,normal_fragment_maps:D0,normal_pars_fragment:N0,normal_pars_vertex:F0,normal_vertex:U0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:k0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:G0,opaque_fragment:H0,packing:W0,premultiplied_alpha_fragment:V0,project_vertex:q0,dithering_fragment:X0,dithering_pars_fragment:j0,roughnessmap_fragment:K0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:Z0,shadowmap_vertex:$0,shadowmask_pars_fragment:Q0,skinbase_vertex:eb,skinning_pars_vertex:tb,skinning_vertex:nb,skinnormal_vertex:ib,specularmap_fragment:sb,specularmap_pars_fragment:rb,tonemapping_fragment:ab,tonemapping_pars_fragment:ob,transmission_fragment:cb,transmission_pars_fragment:lb,uv_pars_fragment:hb,uv_pars_vertex:ub,uv_vertex:db,worldpos_vertex:fb,background_vert:pb,background_frag:mb,backgroundCube_vert:gb,backgroundCube_frag:bb,cube_vert:_b,cube_frag:xb,depth_vert:vb,depth_frag:yb,distance_vert:Sb,distance_frag:Mb,equirect_vert:Tb,equirect_frag:Ab,linedashed_vert:wb,linedashed_frag:Eb,meshbasic_vert:Rb,meshbasic_frag:Cb,meshlambert_vert:Pb,meshlambert_frag:Ib,meshmatcap_vert:Lb,meshmatcap_frag:Db,meshnormal_vert:Nb,meshnormal_frag:Fb,meshphong_vert:Ub,meshphong_frag:Ob,meshphysical_vert:Bb,meshphysical_frag:kb,meshtoon_vert:zb,meshtoon_frag:Gb,points_vert:Hb,points_frag:Wb,shadow_vert:Vb,shadow_frag:qb,sprite_vert:Xb,sprite_frag:jb},Le={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Xn={basic:{uniforms:tn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:tn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:tn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:tn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:tn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new We(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:tn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:tn([Le.points,Le.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:tn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:tn([Le.common,Le.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:tn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:tn([Le.sprite,Le.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:tn([Le.common,Le.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:tn([Le.lights,Le.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Xn.physical={uniforms:tn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Co={r:0,b:0,g:0},Kb=new Ye,yf=new $e;yf.set(-1,0,0,0,1,0,0,0,1);function Jb(e,t,n,i,s,r){let a=new We(0),o=s===!0?0:1,c,l,h=null,d=0,u=null;function f(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let _=y.backgroundBlurriness>0;v=t.get(v,_)}return v}function g(y){let v=!1,_=f(y);if(_===null)m(a,o);else if(_&&_.isColor)m(_,1),v=!0;let T=e.xr.getEnvironmentBlendMode();if(T==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(T==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||v)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function x(y,v){let _=f(v);if(_&&_.isCubeTexture){if(l===void 0)l=new vt(new Vn(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:ss(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l);if(l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Kb.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1)l.material.uniforms.backgroundRotation.value.premultiply(yf);if(l.material.toneMapped=it.getTransfer(_.colorSpace)!==xt,h!==_||d!==_.version||u!==e.toneMapping)l.material.needsUpdate=!0,h=_,d=_.version,u=e.toneMapping;l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)}else if(_&&_.isTexture){if(c===void 0)c=new vt(new hi(2,2),new Dt({name:"BackgroundMaterial",uniforms:ss(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c);if(c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=it.getTransfer(_.colorSpace)!==xt,_.matrixAutoUpdate===!0)_.updateMatrix();if(c.material.uniforms.uvTransform.value.copy(_.matrix),h!==_||d!==_.version||u!==e.toneMapping)c.material.needsUpdate=!0,h=_,d=_.version,u=e.toneMapping;c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)}}function m(y,v){y.getRGB(Co,Hl(e)),n.buffers.color.setClear(Co.r,Co.g,Co.b,v,r)}function p(){if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),o=v,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:g,addToRenderList:x,dispose:p}}function Yb(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(N,X,U,E,V){let C=!1,R=d(N,E,U,X);if(r!==R)r=R,l(r.object);if(C=f(N,E,U,V),C)g(N,E,U,V);if(V!==null)t.update(V,e.ELEMENT_ARRAY_BUFFER);if(C||a){if(a=!1,_(N,X,U,E),V!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(V).buffer)}}function c(){return e.createVertexArray()}function l(N){return e.bindVertexArray(N)}function h(N){return e.deleteVertexArray(N)}function d(N,X,U,E){let V=E.wireframe===!0,C=i[X.id];if(C===void 0)C={},i[X.id]=C;let R=N.isInstancedMesh===!0?N.id:0,Q=C[R];if(Q===void 0)Q={},C[R]=Q;let F=Q[U.id];if(F===void 0)F={},Q[U.id]=F;let k=F[V];if(k===void 0)k=u(c()),F[V]=k;return k}function u(N){let X=[],U=[],E=[];for(let V=0;V<n;V++)X[V]=0,U[V]=0,E[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:U,attributeDivisors:E,object:N,attributes:{},index:null}}function f(N,X,U,E){let V=r.attributes,C=X.attributes,R=0,Q=U.getAttributes();for(let F in Q)if(Q[F].location>=0){let J=V[F],re=C[F];if(re===void 0){if(F==="instanceMatrix"&&N.instanceMatrix)re=N.instanceMatrix;if(F==="instanceColor"&&N.instanceColor)re=N.instanceColor}if(J===void 0)return!0;if(J.attribute!==re)return!0;if(re&&J.data!==re.data)return!0;R++}if(r.attributesNum!==R)return!0;if(r.index!==E)return!0;return!1}function g(N,X,U,E){let V={},C=X.attributes,R=0,Q=U.getAttributes();for(let F in Q)if(Q[F].location>=0){let J=C[F];if(J===void 0){if(F==="instanceMatrix"&&N.instanceMatrix)J=N.instanceMatrix;if(F==="instanceColor"&&N.instanceColor)J=N.instanceColor}let re={};if(re.attribute=J,J&&J.data)re.data=J.data;V[F]=re,R++}r.attributes=V,r.attributesNum=R,r.index=E}function x(){let N=r.newAttributes;for(let X=0,U=N.length;X<U;X++)N[X]=0}function m(N){p(N,0)}function p(N,X){let U=r.newAttributes,E=r.enabledAttributes,V=r.attributeDivisors;if(U[N]=1,E[N]===0)e.enableVertexAttribArray(N),E[N]=1;if(V[N]!==X)e.vertexAttribDivisor(N,X),V[N]=X}function y(){let N=r.newAttributes,X=r.enabledAttributes;for(let U=0,E=X.length;U<E;U++)if(X[U]!==N[U])e.disableVertexAttribArray(U),X[U]=0}function v(N,X,U,E,V,C,R){if(R===!0)e.vertexAttribIPointer(N,X,U,V,C);else e.vertexAttribPointer(N,X,U,E,V,C)}function _(N,X,U,E){x();let V=E.attributes,C=U.getAttributes(),R=X.defaultAttributeValues;for(let Q in C){let F=C[Q];if(F.location>=0){let k=V[Q];if(k===void 0){if(Q==="instanceMatrix"&&N.instanceMatrix)k=N.instanceMatrix;if(Q==="instanceColor"&&N.instanceColor)k=N.instanceColor}if(k!==void 0){let J=k.normalized,re=k.itemSize,K=t.get(k);if(K===void 0)continue;let{buffer:ae,type:me,bytesPerElement:ye}=K,Me=me===e.INT||me===e.UNSIGNED_INT||k.gpuType===Bc;if(k.isInterleavedBufferAttribute){let ge=k.data,qe=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,H=k.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let z=0;z<F.locationSize;z++)p(F.location+z,ge.meshPerAttribute);if(N.isInstancedMesh!==!0&&E._maxInstanceCount===void 0)E._maxInstanceCount=ge.meshPerAttribute*ge.count}else for(let z=0;z<F.locationSize;z++)m(F.location+z);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let z=0;z<F.locationSize;z++)v(F.location+z,re/F.locationSize,me,J,qe*ye,(H+re/F.locationSize*z)*ye,Me)}else{if(k.isInstancedBufferAttribute){for(let ge=0;ge<F.locationSize;ge++)p(F.location+ge,k.meshPerAttribute);if(N.isInstancedMesh!==!0&&E._maxInstanceCount===void 0)E._maxInstanceCount=k.meshPerAttribute*k.count}else for(let ge=0;ge<F.locationSize;ge++)m(F.location+ge);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let ge=0;ge<F.locationSize;ge++)v(F.location+ge,re/F.locationSize,me,J,re*ye,re/F.locationSize*ge*ye,Me)}}else if(R!==void 0){let J=R[Q];if(J!==void 0)switch(J.length){case 2:e.vertexAttrib2fv(F.location,J);break;case 3:e.vertexAttrib3fv(F.location,J);break;case 4:e.vertexAttrib4fv(F.location,J);break;default:e.vertexAttrib1fv(F.location,J)}}}}y()}function T(){L();for(let N in i){let X=i[N];for(let U in X){let E=X[U];for(let V in E){let C=E[V];for(let R in C)h(C[R].object),delete C[R];delete E[V]}}delete i[N]}}function w(N){if(i[N.id]===void 0)return;let X=i[N.id];for(let U in X){let E=X[U];for(let V in E){let C=E[V];for(let R in C)h(C[R].object),delete C[R];delete E[V]}}delete i[N.id]}function b(N){for(let X in i){let U=i[X];for(let E in U){let V=U[E];if(V[N.id]===void 0)continue;let C=V[N.id];for(let R in C)h(C[R].object),delete C[R];delete V[N.id]}}}function S(N){for(let X in i){let U=i[X],E=N.isInstancedMesh===!0?N.id:0,V=U[E];if(V===void 0)continue;for(let C in V){let R=V[C];for(let Q in R)h(R[Q].object),delete R[Q];delete V[C]}if(delete U[E],Object.keys(U).length===0)delete i[X]}}function L(){if(q(),a=!0,r===s)return;r=s,l(r.object)}function q(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:q,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Zb(e,t,n){let i;function s(c){i=c}function r(c,l){e.drawArrays(i,c,l),n.update(l,i,1)}function a(c,l,h){if(h===0)return;e.drawArraysInstanced(i,c,l,h),n.update(l,i,h)}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $b(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){if(b!==li&&i.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(b){let S=b===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(b!==Ln&&b!==ci&&!S&&i.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function c(b){if(b==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";b="mediump"}if(b==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let l=n.precision!==void 0?n.precision:"highp",h=c(l);if(h!==l)He("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h;let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,maxSamples:T,samples:w}}function Qb(e){let t=this,n=null,i=0,s=!1,r=!1,a=new kn,o=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,f){let{clippingPlanes:g,clipIntersection:x,clipShadows:m}=d,p=e.get(d);if(!s||g===null||g.length===0||r&&!m)if(r)h(null);else l();else{let y=r?0:i,v=y*4,_=p.clippingState||null;c.value=_,_=h(g,u,v,f);for(let T=0;T!==v;++T)_[T]=n[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){if(c.value!==n)c.value=n,c.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,y=u.matrixWorldInverse;if(o.getNormalMatrix(y),m===null||m.length<p)m=new Float32Array(p);for(let v=0,_=f;v!==x;++v,_+=4)a.copy(d[v]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}class Lo extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new fo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Vn(5,5,5),s=new Dt({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:$i});s.uniforms.tEquirect.value=t;let r=new vt(i,s),a=t.minFilter;if(t.minFilter===In)t.minFilter=Qt;return new Jr(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}var $d=256,e_=3,t_=20,Sf=256,Mf=16,n_=3,i_=new O,s_=new We;class Io{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Jr(1,10,null),this._boxMesh=new vt(new Vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:r=256,position:a=i_}=s,o=this._renderer;this._setSize(r);let c=this._allocateTarget(),l=this._getSourceTarget(!0);if(t>0)l.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:f}=o,g=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,g===null)e.background=o.getClearColor(s_);let x=new Jr(n,i,l);if(x.position.copy(a),x.update(o,e),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=f,e.background=g,t>0)l.texture.mipmapsAutoUpdate=!0,this._blur(c,t);return this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=tf(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=ef(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($d,Pl(e))}_fromTexture(e,t){if(e.mapping===Pr||e.mapping===Os)this._setSize(e.image.length===0?$d:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Qd(e,!1,!1),n=Math.log2(e)-e_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Qd(t,!0,e)}return this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;if(e.mapping===Pr||e.mapping===Os){if(this._cubemapMaterial===null)this._cubemapMaterial=tf();t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=ef();t=this._equirectMaterial}t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=r_(),this._integrationMaterial=a_();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Mf);for(let r=0;r<=n;r++){let a=Io.lodToRoughness(r,n);if(r>n-n_)s.roughness.value=a,this._renderCube(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+.5*Math.log2(6/(Sf*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=o,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=o_();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}}function Qd(e,t,n){return new Lo(e,{minFilter:In,generateMipmaps:t,type:Hn,colorSpace:fn,depthBuffer:n})}function Qr(e,t,n){return new Dt({name:e,uniforms:t,vertexShader:nt.cube_vert,fragmentShader:n,side:$t,blending:$i,depthTest:!1,depthWrite:!1})}function r_(){return Qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sf}u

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
	`)}function a_(){return Qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mf}},`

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
	`)}function o_(){return Qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${t_}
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
	`)}function ef(){return Qr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tf(){return Qr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function c_(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,f=!1){if(u===null||u===void 0)return null;if(f)return a(u);return r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Wa||f===Va)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new Lo(g.height);return x.fromEquirectangularTexture(e,u),t.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Wa||f===Va,x=f===Pr||f===Os;if(g||x){let m=n.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p){if(i===null)i=new Io(e);return m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),m.texture}else if(m!==void 0)return m.texture;else{let y=u.image;if(g&&y&&y.height>0||x&&y&&c(y)){if(i===null)i=new Io(e);return m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),u.addEventListener("dispose",h),m.texture}else return null}}}return u}function o(u,f){if(f===Wa)u.mapping=Pr;else if(f===Va)u.mapping=Os;return u}function c(u){let f=0,g=6;for(let x=0;x<g;x++)if(u[x]!==void 0)f++;return f===g}function l(u){let f=u.target;f.removeEventListener("dispose",l);let g=t.get(f);if(g!==void 0)t.delete(f),g.dispose()}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=n.get(f);if(g!==void 0)n.delete(f),g.dispose()}function d(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function l_(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Ji("WebGLRenderer: "+i+" extension not supported.");return s}}}function h_(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((g)=>delete s[g]);function o(g){c(g.target)}function c(g){if(g.index!==null)t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);if(x)t.remove(x),r.delete(g);if(i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0)delete g._maxInstanceCount;n.memory.geometries--}function l(g,x){if(s[x.id]!==void 0)return x;return x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++,x}function h(g){let x=g.attributes;for(let m in x)t.update(x[m],e.ARRAY_BUFFER)}function d(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,_=new(m.count>=65535?ro:so)(Math.ceil(y/3)*6,1),T=_.array;if(x!==null){let b=x.array;p=x.version;for(let S=0,L=0;S<y;S+=3){let q=b[S+0],N=b[S+1],X=b[S+2];T[L++]=q,T[L++]=N,T[L++]=N,T[L++]=X,T[L++]=X,T[L++]=q}}else{p=m.version;for(let b=0,S=0;b<y;b+=3){let L=b+0,q=b+1,N=b+2;T[S++]=L,T[S++]=q,T[S++]=q,T[S++]=N,T[S++]=N,T[S++]=L}}_.version=p;let w=r.get(g);if(w)t.remove(w);r.set(g,_)}function u(g){let x=r.get(g);if(x){let m=g.index;if(m!==null){if(x.version<m.version)d(g)}}else d(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();if(x!==void 0)c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function u_(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){e.drawElements(i,u,r,d*a),n.update(u,i,1)}function l(d,u,f){if(f===0)return;e.drawElementsInstanced(i,u,r,d*a,f),n.update(u,i,f)}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];n.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function d_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function f_(e,t,n){let i=new WeakMap,s=new bt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let L=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",L)};if(u!==void 0)u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;if(f===!0)v=1;if(g===!0)v=2;if(x===!0)v=3;let _=o.attributes.position.count*v,T=1;if(_>t.maxTextureSize)T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize;let w=new Float32Array(_*T*4*d),b=new to(w,_,T,d);b.type=ci,b.needsUpdate=!0;let S=v*4;for(let q=0;q<d;q++){let N=m[q],X=p[q],U=y[q],E=_*T*4*q;for(let V=0;V<N.count;V++){let C=V*S;if(f===!0)s.fromBufferAttribute(N,V),w[E+C+0]=s.x,w[E+C+1]=s.y,w[E+C+2]=s.z,w[E+C+3]=0;if(g===!0)s.fromBufferAttribute(X,V),w[E+C+4]=s.x,w[E+C+5]=s.y,w[E+C+6]=s.z,w[E+C+7]=0;if(x===!0)s.fromBufferAttribute(U,V),w[E+C+8]=s.x,w[E+C+9]=s.y,w[E+C+10]=s.z,w[E+C+11]=U.itemSize===4?s.w:1}}u={count:d,texture:b,size:new ve(_,T)},i.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(e,"morphTargetBaseInfluence",g),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),c.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function p_(e,t,n,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h)t.update(u),r.set(u,h);if(l.isInstancedMesh){if(l.hasEventListener("dispose",c)===!1)l.addEventListener("dispose",c);if(r.get(l)!==h){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);r.set(l,h)}}if(l.isSkinnedMesh){let f=l.skeleton;if(r.get(f)!==h)f.update(),r.set(f,h)}return u}function o(){r=new WeakMap}function c(l){let h=l.target;if(h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var m_={[Lc]:"LINEAR_TONE_MAPPING",[Dc]:"REINHARD_TONE_MAPPING",[Nc]:"CINEON_TONE_MAPPING",[Fc]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[Cr]:"NEUTRAL_TONE_MAPPING",[Uc]:"CUSTOM_TONE_MAPPING"};function g_(e,t,n,i,s,r){let a=new bn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new St;h.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ht([0,2,0,0,2,0],2));let d=new Wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new vt(h,d),f=new Ys(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,y=null,v=[],_=!1;this.setSize=function(T,w){if(a.setSize(T,w),o!==null)o.setSize(T,w);if(c!==null)c.setSize(T,w);for(let b=0;b<v.length;b++){let S=v[b];if(S.setSize)S.setSize(T,w)}},this.setEffects=function(T){v=T,_=v.length>0&&v[0].isRenderPass===!0;let{width:w,height:b}=a;if(v.length>0&&o===null)o=new bn(w,b,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),c=new bn(w,b,{type:Hn,depthBuffer:!1,stencilBuffer:!1});let S=s===!0&&v.some((L)=>L.needsDepthTexture===!0);if(S!==(a.depthTexture!==null)){if(S===!0&&l===null){if(l=new Ri(w,b),r===!0)l.format=wi,l.type=es}a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S}for(let L=0;L<v.length;L++){let q=v[L];if(q.setSize)q.setSize(w,b);if(S&&q.needsDepthTexture===!0&&q.setDepthTexture)q.setDepthTexture(l)}},this.begin=function(T,w){if(m)return!1;if(T.toneMapping===Gn&&v.length===0)return!1;if(y=w,w!==null){let{width:b,height:S}=w;if(a.width!==b||a.height!==S)this.setSize(b,S)}if(_===!1)T.setRenderTarget(a);return p=T.toneMapping,T.toneMapping=Gn,!0},this.hasRenderPass=function(){return _},this.end=function(T,w){T.toneMapping=p,m=!0;let b=a,S=o;for(let L=0;L<v.length;L++){let q=v[L];if(q.enabled===!1)continue;if(q.render(T,S,b,w),q.needsSwap!==!1)b=S,S=S===o?c:o}if(g!==T.outputColorSpace||x!==T.toneMapping){if(g=T.outputColorSpace,x=T.toneMapping,d.defines={},it.getTransfer(g)===xt)d.defines.SRGB_TRANSFER="";let L=m_[x];if(L)d.defines[L]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,T.setRenderTarget(y),T.render(u,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(c!==null)c.dispose();h.dispose(),d.dispose()}}var Tf=new Lt,Af=new Ri(1,1),wf=new mo(1),Ef=new to,Rf=new Fl,Cf=new fo,nf=[],sf=[],rf=new Float32Array(16),af=new Float32Array(9),of=new Float32Array(4);function Zs(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=nf[s];if(r===void 0)r=new Float32Array(s),nf[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function kt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function zt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Do(e,t){let n=sf[t];if(n===void 0)n=new Int32Array(t),sf[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function b_(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function __(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(kt(n,t))return;e.uniform2fv(this.addr,t),zt(n,t)}}function x_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(kt(n,t))return;e.uniform3fv(this.addr,t),zt(n,t)}}function v_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(kt(n,t))return;e.uniform4fv(this.addr,t),zt(n,t)}}function y_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(kt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),zt(n,t)}else{if(kt(n,i))return;of.set(i),e.uniformMatrix2fv(this.addr,!1,of),zt(n,i)}}function S_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(kt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),zt(n,t)}else{if(kt(n,i))return;af.set(i),e.uniformMatrix3fv(this.addr,!1,af),zt(n,i)}}function M_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(kt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),zt(n,t)}else{if(kt(n,i))return;rf.set(i),e.uniformMatrix4fv(this.addr,!1,rf),zt(n,i)}}function T_(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function A_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(kt(n,t))return;e.uniform2iv(this.addr,t),zt(n,t)}}function w_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(kt(n,t))return;e.uniform3iv(this.addr,t),zt(n,t)}}function E_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(kt(n,t))return;e.uniform4iv(this.addr,t),zt(n,t)}}function R_(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function C_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(kt(n,t))return;e.uniform2uiv(this.addr,t),zt(n,t)}}function P_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(kt(n,t))return;e.uniform3uiv(this.addr,t),zt(n,t)}}function I_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(kt(n,t))return;e.uniform4uiv(this.addr,t),zt(n,t)}}function No(e){if(e.version===0)e.compareFunction=wl,e.needsUpdate=!0;return e}function L_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=No(Af);else r=Tf;n.setTexture2D(t||r,s)}function D_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Rf,s)}function N_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=No(wf);else r=Cf;n.setTextureCube(t||r,s)}function F_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Ef,s)}function U_(e){switch(e){case 5126:return b_;case 35664:return __;case 35665:return x_;case 35666:return v_;case 35674:return y_;case 35675:return S_;case 35676:return M_;case 5124:case 35670:return T_;case 35667:case 35671:return A_;case 35668:case 35672:return w_;case 35669:case 35673:return E_;case 5125:return R_;case 36294:return C_;case 36295:return P_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return F_}}function O_(e,t){e.uniform1fv(this.addr,t)}function B_(e,t){let n=Zs(t,this.size,2);e.uniform2fv(this.addr,n)}function k_(e,t){let n=Zs(t,this.size,3);e.uniform3fv(this.addr,n)}function z_(e,t){let n=Zs(t,this.size,4);e.uniform4fv(this.addr,n)}function G_(e,t){let n=Zs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function H_(e,t){let n=Zs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function W_(e,t){let n=Zs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function V_(e,t){e.uniform1iv(this.addr,t)}function q_(e,t){e.uniform2iv(this.addr,t)}function X_(e,t){e.uniform3iv(this.addr,t)}function j_(e,t){e.uniform4iv(this.addr,t)}function K_(e,t){e.uniform1uiv(this.addr,t)}function J_(e,t){e.uniform2uiv(this.addr,t)}function Y_(e,t){e.uniform3uiv(this.addr,t)}function Z_(e,t){e.uniform4uiv(this.addr,t)}function $_(e,t,n){let i=this.cache,s=t.length,r=Do(n,s);if(!kt(i,r))e.uniform1iv(this.addr,r),zt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=No(Af);else a=Tf;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function Q_(e,t,n){let i=this.cache,s=t.length,r=Do(n,s);if(!kt(i,r))e.uniform1iv(this.addr,r),zt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Rf,r[a])}function ex(e,t,n){let i=this.cache,s=t.length,r=Do(n,s);if(!kt(i,r))e.uniform1iv(this.addr,r),zt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=No(wf);else a=Cf;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function tx(e,t,n){let i=this.cache,s=t.length,r=Do(n,s);if(!kt(i,r))e.uniform1iv(this.addr,r),zt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Ef,r[a])}function nx(e){switch(e){case 5126:return O_;case 35664:return B_;case 35665:return k_;case 35666:return z_;case 35674:return G_;case 35675:return H_;case 35676:return W_;case 5124:case 35670:return V_;case 35667:case 35671:return q_;case 35668:case 35672:return X_;case 35669:case 35673:return j_;case 5125:return K_;case 36294:return J_;case 36295:return Y_;case 36296:return Z_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return tx}}class Pf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=U_(t.type)}}class If{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nx(t.type)}}class Lf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var sh=/(\w+)(\])?(\[|\.)?/g;function cf(e,t){e.seq.push(t),e.map[t.id]=t}function ix(e,t,n){let i=e.name,s=i.length;sh.lastIndex=0;while(!0){let r=sh.exec(i),a=sh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c)o=o|0;if(l===void 0||l==="["&&a+2===s){cf(n,l===void 0?new Pf(o,e,t):new If(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new Lf(o),cf(n,d);n=d}}}class $r{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);ix(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function lf(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var sx=37297,rx=0;function ax(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var hf=new $e;function ox(e){it._getMatrix(hf,it.workingColorSpace,e);let t=`mat3( ${hf.elements.map((n)=>n.toFixed(4))} )`;switch(it.getTransfer(e)){case Ml:return[t,"LinearTransferOETF"];case xt:return[t,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function uf(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+ax(e.getShaderSource(t),o)}else return r}function cx(e,t){let n=ox(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lx={[Lc]:"Linear",[Dc]:"Reinhard",[Nc]:"Cineon",[Fc]:"ACESFilmic",[Oc]:"AgX",[Cr]:"Neutral",[Uc]:"Custom"};function hx(e,t){let n=lx[t];if(n===void 0)return He("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Po=new O;function ux(){it.getLuminanceCoefficients(Po);let e=Po.x.toFixed(4),t=Po.y.toFixed(4),n=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function dx(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function fx(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function px(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Zr(e){return e!==""}function df(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ff(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(e){return e.replace(mx,gx)}function gx(e,t){let n=nt[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ah(n)}var bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pf(e){return e.replace(bx,_x)}function _x(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mf(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var xx={[wr]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function vx(e){return xx[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yx={[Os]:"ENVMAP_MODE_REFRACTION"};function Sx(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return yx[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mx={[gd]:"ENVMAP_BLENDING_MULTIPLY",[bd]:"ENVMAP_BLENDING_MIX",[_d]:"ENVMAP_BLENDING_ADD"};function Tx(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return Mx[e.combine]||"ENVMAP_BLENDING_NONE"}function Ax(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,c=vx(n),l=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Sx(n),d=Tx(n),u=dx(n),f=fx(r),g=s.createProgram(),x,m,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Zr).join(`
`),x.length>0)x+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Zr).join(`
`),m.length>0)m+=`
`}else x=[mf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),m=[mf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Gn?"#define TONE_MAPPING":"",n.toneMapping!==Gn?nt.tonemapping_pars_fragment:"",n.toneMapping!==Gn?hx("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,cx("linearToOutputTexel",n.outputColorSpace),ux(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Zr).join(`
`);if(a=ah(a),a=df(a,n),a=ff(a,n),o=ah(o),o=df(o,n),o=ff(o,n),a=pf(a),o=pf(o),n.isRawShaderMaterial!==!0)p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",n.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let y=p+x+a,v=p+m+o,_=lf(s,s.VERTEX_SHADER,y),T=lf(s,s.FRAGMENT_SHADER,v);if(s.attachShader(g,_),s.attachShader(g,T),n.index0AttributeName!==void 0)s.bindAttribLocation(g,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(g,0,"position");s.linkProgram(g);function w(q){if(e.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",X=s.getShaderInfoLog(_)||"",U=s.getShaderInfoLog(T)||"",E=N.trim(),V=X.trim(),C=U.trim(),R=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(R=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,g,_,T);else{let F=uf(s,_,"vertex"),k=uf(s,T,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+E+`
`+F+`
`+k)}else if(E!=="")He("WebGLProgram: Program Info Log:",E);else if(V===""||C==="")Q=!1;if(Q)q.diagnostics={runnable:R,programLog:E,vertexShader:{log:V,prefix:x},fragmentShader:{log:C,prefix:m}}}s.deleteShader(_),s.deleteShader(T),b=new $r(s,g),S=px(s,g)}let b;this.getUniforms=function(){if(b===void 0)w(this);return b};let S;this.getAttributes=function(){if(S===void 0)w(this);return S};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(L===!1)L=s.getProgramParameter(g,sx);return L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=rx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=T,this}var wx=0;class Df{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Nf(e),t.set(e,n);return n}}class Nf{constructor(e){this.id=wx++,this.code=e,this.usedTimes=0}}function Ex(e){return e===ts||e===Za||e===$a}function Rx(e,t,n,i,s,r){let a=new no,o=new Df,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){if(c.add(b),b===0)return"uv";return`uv${b}`}function g(b,S,L,q,N,X){let U=q.fog,E=N.geometry,V=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?q.environment:null,C=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,R=t.get(b.envMap||V,C),Q=u[b.type],F=i.precision;if(b.precision!==null){if(F=i.getMaxPrecision(b.precision),F!==b.precision)He("WebGLProgram.getParameters:",b.precision,"not supported, using",F,"instead.")}let k=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,J=k!==void 0?k.length:0,re=0;if(E.morphAttributes.position!==void 0)re=1;if(E.morphAttributes.normal!==void 0)re=2;if(E.morphAttributes.color!==void 0)re=3;let K,ae,me,ye;if(Q){let Ne=Xn[Q];K=Ne.vertexShader,ae=Ne.fragmentShader}else{K=b.vertexShader,ae=b.fragmentShader;let Ne=o.getVertexShaderStage(b),mt=o.getFragmentShaderStage(b);o.update(b,Ne,mt),me=Ne.id,ye=mt.id}let Me=e.getRenderTarget(),ge=e.state.buffers.depth.getReversed(),qe=N.isInstancedMesh===!0,H=N.isBatchedMesh===!0,z=!!b.map,Y=!!b.matcap,D=!!R,G=D&&R.isPMREMTexture===!0,j=!!b.aoMap,se=!!b.lightMap,ee=!!b.bumpMap&&b.wireframe===!1,Z=!!b.normalMap,ue=!!b.displacementMap,fe=!!b.emissiveMap,_e=!!b.metalnessMap,be=!!b.roughnessMap,I=b.anisotropy>0,Ue=b.clearcoat>0,Be=b.diffuseRoughness>0,ct=b.dispersion>0,Ae=b.retroreflectivity>0,rt=b.iridescence>0,Ke=b.sheen>0,Ze=b.transmission>0,Ot=I&&!!b.anisotropyMap,P=Ue&&!!b.clearcoatMap,M=Ue&&!!b.clearcoatNormalMap,te=Ue&&!!b.clearcoatRoughnessMap,xe=Be&&!!b.diffuseRoughnessMap,pe=rt&&!!b.iridescenceMap,we=rt&&!!b.iridescenceThicknessMap,Ce=Ke&&!!b.sheenColorMap,ce=Ke&&!!b.sheenRoughnessMap,de=!!b.specularMap,Ee=!!b.specularColorMap,B=!!b.specularIntensityMap,he=Ze&&!!b.transmissionMap,le=Ze&&!!b.thicknessMap,Se=!!b.gradientMap,Te=!!b.alphaMap,Ie=b.alphaTest>0,Xe=!!b.alphaHash,Ve=!!b.extensions,De=Gn;if(b.toneMapped){if(Me===null||Me.isXRRenderTarget===!0)De=e.toneMapping}let je=G?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,et={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:K,fragmentShader:ae,defines:b.defines,customVertexShaderID:me,customFragmentShaderID:ye,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:F,batching:H,batchingColor:H&&N._colorsTexture!==null,instancing:qe,instancingColor:qe&&N.instanceColor!==null,instancingMorph:qe&&N.morphTexture!==null,outputColorSpace:Me===null?e.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:z,matcap:Y,envMap:D,envMapMode:D&&R.mapping,envMapPMREM:G,envMapMaxLod:G?je.length-1:null,envMapSize:G?je[0].width:null,aoMap:j,lightMap:se,bumpMap:ee,normalMap:Z,displacementMap:ue,emissiveMap:fe,normalMapObjectSpace:Z&&b.normalMapType===wd,normalMapTangentSpace:Z&&b.normalMapType===Sl,packedNormalMap:Z&&b.normalMapType===Sl&&Ex(b.normalMap.format),metalnessMap:_e,roughnessMap:be,anisotropy:I,anisotropyMap:Ot,clearcoat:Ue,clearcoatMap:P,clearcoatNormalMap:M,clearcoatRoughnessMap:te,diffuseRoughness:Be,diffuseRoughnessMap:xe,dispersion:ct,retroreflection:Ae,iridescence:rt,iridescenceMap:pe,iridescenceThicknessMap:we,sheen:Ke,sheenColorMap:Ce,sheenRoughnessMap:ce,specularMap:de,specularColorMap:Ee,specularIntensityMap:B,transmission:Ze,transmissionMap:he,thicknessMap:le,gradientMap:Se,opaque:b.transparent===!1&&b.blending===Er&&b.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ie,alphaHash:Xe,combine:b.combine,mapUv:z&&f(b.map.channel),aoMapUv:j&&f(b.aoMap.channel),lightMapUv:se&&f(b.lightMap.channel),bumpMapUv:ee&&f(b.bumpMap.channel),normalMapUv:Z&&f(b.normalMap.channel),displacementMapUv:ue&&f(b.displacementMap.channel),emissiveMapUv:fe&&f(b.emissiveMap.channel),metalnessMapUv:_e&&f(b.metalnessMap.channel),roughnessMapUv:be&&f(b.roughnessMap.channel),anisotropyMapUv:Ot&&f(b.anisotropyMap.channel),clearcoatMapUv:P&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:we&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:ce&&f(b.sheenRoughnessMap.channel),specularMapUv:de&&f(b.specularMap.channel),specularColorMapUv:Ee&&f(b.specularColorMap.channel),specularIntensityMapUv:B&&f(b.specularIntensityMap.channel),transmissionMapUv:he&&f(b.transmissionMap.channel),thicknessMapUv:le&&f(b.thicknessMap.channel),alphaMapUv:Te&&f(b.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(Z||I),vertexNormals:!!E.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!E.attributes.uv&&(z||Te),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||E.attributes.normal===void 0&&Z===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:re,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:X.filter((Ne)=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:De,decodeVideoTexture:z&&b.map.isVideoTexture===!0&&it.getTransfer(b.map.colorSpace)===xt,decodeVideoTextureEmissive:fe&&b.emissiveMap.isVideoTexture===!0&&it.getTransfer(b.emissiveMap.colorSpace)===xt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ut,flipSided:b.side===$t,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ve&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&b.extensions.multiDraw===!0||H)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return et.vertexUv1s=c.has(1),et.vertexUv2s=c.has(2),et.vertexUv3s=c.has(3),c.clear(),et}function x(b){let S=[];if(b.shaderID)S.push(b.shaderID);else S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID);if(b.defines!==void 0)for(let L in b.defines)S.push(L),S.push(b.defines[L]);if(b.isRawShaderMaterial===!1)m(S,b),p(S,b),S.push(e.outputColorSpace);return S.push(b.customProgramCacheKey),S.join()}function m(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function p(b,S){if(a.disableAll(),S.instancing)a.enable(0);if(S.instancingColor)a.enable(1);if(S.instancingMorph)a.enable(2);if(S.matcap)a.enable(3);if(S.envMap)a.enable(4);if(S.normalMapObjectSpace)a.enable(5);if(S.normalMapTangentSpace)a.enable(6);if(S.clearcoat)a.enable(7);if(S.iridescence)a.enable(8);if(S.alphaTest)a.enable(9);if(S.vertexColors)a.enable(10);if(S.vertexAlphas)a.enable(11);if(S.vertexUv1s)a.enable(12);if(S.vertexUv2s)a.enable(13);if(S.vertexUv3s)a.enable(14);if(S.vertexTangents)a.enable(15);if(S.anisotropy)a.enable(16);if(S.alphaHash)a.enable(17);if(S.batching)a.enable(18);if(S.dispersion)a.enable(19);if(S.retroreflection)a.enable(24);if(S.diffuseRoughness)a.enable(25);if(S.batchingColor)a.enable(20);if(S.gradientMap)a.enable(21);if(S.packedNormalMap)a.enable(22);if(S.vertexNormals)a.enable(23);if(b.push(a.mask),a.disableAll(),S.fog)a.enable(0);if(S.useFog)a.enable(1);if(S.flatShading)a.enable(2);if(S.logarithmicDepthBuffer)a.enable(3);if(S.reversedDepthBuffer)a.enable(4);if(S.skinning)a.enable(5);if(S.morphTargets)a.enable(6);if(S.morphNormals)a.enable(7);if(S.morphColors)a.enable(8);if(S.premultipliedAlpha)a.enable(9);if(S.shadowMapEnabled)a.enable(10);if(S.doubleSided)a.enable(11);if(S.flipSided)a.enable(12);if(S.useDepthPacking)a.enable(13);if(S.dithering)a.enable(14);if(S.transmission)a.enable(15);if(S.sheen)a.enable(16);if(S.opaque)a.enable(17);if(S.pointsUvs)a.enable(18);if(S.decodeVideoTexture)a.enable(19);if(S.decodeVideoTextureEmissive)a.enable(20);if(S.alphaToCoverage)a.enable(21);if(S.numLightProbeGrids>0)a.enable(22);if(S.hasPositionAttribute)a.enable(23);b.push(a.mask)}function y(b){let S=u[b.type],L;if(S){let q=Xn[S];L=Wd.clone(q.uniforms)}else L=b.uniforms;return L}function v(b,S){let L=h.get(S);if(L!==void 0)++L.usedTimes;else L=new Ax(e,S,b,s),l.push(L),h.set(S,L);return L}function _(b){if(--b.usedTimes===0){let S=l.indexOf(b);l[S]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function T(b){o.remove(b)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:v,releaseProgram:_,releaseShaderCache:T,programs:l,dispose:w}}function Cx(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,c){e.get(a)[o]=c}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Px(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function gf(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function bf(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(u){let f=0;if(u.isInstancedMesh)f+=2;if(u.isSkinnedMesh)f+=1;return f}function o(u,f,g,x,m,p){let y=e[t];if(y===void 0)y={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:p},e[t]=y;else y.id=u.id,y.object=u,y.geometry=f,y.material=g,y.materialVariant=a(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=m,y.group=p;return t++,y}function c(u,f,g,x,m,p,y){if(y.reversedDepth===!0)m=-m;let v=o(u,f,g,x,m,p);if(g.transmission>0)i.push(v);else if(g.transparent===!0)s.push(v);else n.push(v)}function l(u,f,g,x,m,p){let y=o(u,f,g,x,m,p);if(g.transmission>0)i.unshift(y);else if(g.transparent===!0)s.unshift(y);else n.unshift(y)}function h(u,f){if(n.length>1)n.sort(u||Px);if(i.length>1)i.sort(f||gf);if(s.length>1)s.sort(f||gf)}function d(){for(let u=t,f=e.length;u<f;u++){let g=e[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function Ix(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new bf,e.set(i,[a]);else if(s>=r.length)a=new bf,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Lx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new O,color:new We};break;case"SpotLight":n={position:new O,direction:new O,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new We,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new We,groundColor:new We};break;case"RectAreaLight":n={color:new We,position:new O,halfWidth:new O,halfHeight:new O};break}return e[t.id]=n,n}}}function Dx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var Nx=0;function Fx(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Ux(e){let t=new Lx,n=Dx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);let s=new O,r=new Ye,a=new Ye;function o(l){let h=0,d=0,u=0;for(let X=0;X<9;X++)i.probe[X].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,v=0,_=0,T=0,w=0,b=0,S=0,L=0,q=0;l.sort(Fx);for(let X=0,U=l.length;X<U;X++){let E=l[X],{color:V,intensity:C,distance:R}=E,Q=null;if(E.shadow&&E.shadow.map)if(E.shadow.map.texture.format===ts)Q=E.shadow.map.texture;else Q=E.shadow.map.depthTexture||E.shadow.map.texture;if(E.isAmbientLight)h+=V.r*C,d+=V.g*C,u+=V.b*C;else if(E.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(E.sh.coefficients[F],C);q++}else if(E.isSunLight){let F=t.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,J=n.get(E);J.shadowIntensity=k.intensity,J.shadowBias=k.bias,J.shadowNormalBias=k.normalBias,J.shadowRadius=k.radius,J.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[g]=J,i.sunShadowMap[g]=Q;let re=k.getViewportCount();for(let K=0;K<re;K++)i.sunShadowMatrix[x+K]=k.getMatrix(K),i.sunShadowCascade[x+K]=k._cascadeData[K];x+=re,g++}i.sun[f]=F,f++}else if(E.isDirectionalLight){let F=t.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,J=n.get(E);J.shadowIntensity=k.intensity,J.shadowBias=k.bias,J.shadowNormalBias=k.normalBias,J.shadowRadius=k.radius,J.shadowMapSize=k.mapSize,i.directionalShadow[m]=J,i.directionalShadowMap[m]=Q,i.directionalShadowMatrix[m]=E.shadow.matrix,T++}i.directional[m]=F,m++}else if(E.isSpotLight){let F=t.get(E);F.position.setFromMatrixPosition(E.matrixWorld),F.color.copy(V).multiplyScalar(C),F.distance=R,F.coneCos=Math.cos(E.angle),F.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),F.decay=E.decay,i.spot[y]=F;let k=E.shadow;if(E.map){if(i.spotLightMap[S]=E.map,S++,k.updateMatrices(E),E.castShadow)L++}if(i.spotLightMatrix[y]=k.matrix,E.castShadow){let J=n.get(E);J.shadowIntensity=k.intensity,J.shadowBias=k.bias,J.shadowNormalBias=k.normalBias,J.shadowRadius=k.radius,J.shadowMapSize=k.mapSize,i.spotShadow[y]=J,i.spotShadowMap[y]=Q,b++}y++}else if(E.isRectAreaLight){let F=t.get(E);F.color.copy(V).multiplyScalar(C),F.halfWidth.set(E.width*.5,0,0),F.halfHeight.set(0,E.height*.5,0),i.rectArea[v]=F,v++}else if(E.isPointLight){let F=t.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),F.distance=E.distance,F.decay=E.decay,E.castShadow){let k=E.shadow,J=n.get(E);J.shadowIntensity=k.intensity,J.shadowBias=k.bias,J.shadowNormalBias=k.normalBias,J.shadowRadius=k.radius,J.shadowMapSize=k.mapSize,J.shadowCameraNear=k.camera.near,J.shadowCameraFar=k.camera.far,i.pointShadow[p]=J,i.pointShadowMap[p]=Q,i.pointShadowMatrix[p]=E.shadow.matrix,w++}i.point[p]=F,p++}else if(E.isHemisphereLight){let F=t.get(E);F.skyColor.copy(E.color).multiplyScalar(C),F.groundColor.copy(E.groundColor).multiplyScalar(C),i.hemi[_]=F,_++}}if(v>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2;else i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let N=i.hash;if(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==p||N.spotLength!==y||N.rectAreaLength!==v||N.hemiLength!==_||N.numSunShadows!==g||N.numDirectionalShadows!==T||N.numPointShadows!==w||N.numSpotShadows!==b||N.numSpotMaps!==S||N.numLightProbes!==q)i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=v,i.point.length=p,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=q,N.sunLength=f,N.directionalLength=m,N.pointLength=p,N.spotLength=y,N.rectAreaLength=v,N.hemiLength=_,N.numSunShadows=g,N.numDirectionalShadows=T,N.numPointShadows=w,N.numSpotShadows=b,N.numSpotMaps=S,N.numLightProbes=q,i.version=Nx++}function c(l,h){let d=0,u=0,f=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let y=0,v=l.length;y<v;y++){let _=l[y];if(_.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(p),d++}else if(_.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),u++}else if(_.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:i}}function _f(e){let t=new Ux(e),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function a(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function c(){t.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Ox(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new _f(e),t.set(s,[o]);else if(r>=a.length)o=new _f(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kx=`uniform sampler2D shadow_pass;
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
}`,zx=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Gx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],xf=new Ye,Yr=new O,rh=new O;function Hx(e,t,n){let i=new oi,s=new ve,r=new ve,a=new bt,o=new Vl,c=new ql,l={},h=n.maxTextureSize,d={[Ti]:$t,[$t]:Ti,[Ut]:Ut},u=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:Bx,fragmentShader:kx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new St;g.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new vt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wr;let p=this.type;this.render=function(w,b,S){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(w.length===0)return;if(this.type===Hu)He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wr;let L=e.getRenderTarget(),q=e.getActiveCubeFace(),N=e.getActiveMipmapLevel(),X=e.state;if(X.setBlending($i),X.buffers.depth.getReversed()===!0)X.buffers.color.setClear(0,0,0,0);else X.buffers.color.setClear(1,1,1,1);X.buffers.depth.setTest(!0),X.setScissorTest(!1);let U=p!==this.type;if(U)b.traverse(function(E){if(E.material)if(Array.isArray(E.material))E.material.forEach((V)=>V.needsUpdate=!0);else E.material.needsUpdate=!0});for(let E=0,V=w.length;E<V;E++){let C=w[E],R=C.shadow;if(R===void 0){He("WebGLShadowMap:",C,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let Q=R.getFrameExtents();if(s.multiply(Q),r.copy(R.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,R.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,R.mapSize.y=r.y}let F=e.state.buffers.depth.getReversed();if(R.camera._reversedDepth=F,R.map===null||U===!0){if(R.map!==null){if(R.map.depthTexture!==null)R.map.depthTexture.dispose(),R.map.depthTexture=null;R.map.dispose()}if(this.type===Fs){if(C.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new bn(s.x,s.y,{format:ts,type:Hn,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),R.map.texture.name=C.name+".shadowMap",R.map.depthTexture=new Ri(s.x,s.y,ci),R.map.depthTexture.name=C.name+".shadowMapDepth",R.map.depthTexture.format=Gs,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=Pn,R.map.depthTexture.magFilter=Pn}else{if(C.isPointLight)R.map=new Lo(s.x),R.map.depthTexture=new mo(s.x,Ai);else R.map=new bn(s.x,s.y),R.map.depthTexture=new Ri(s.x,s.y,Ai);if(R.map.depthTexture.name=C.name+".shadowMap",R.map.depthTexture.format=Gs,this.type===wr)R.map.depthTexture.compareFunction=F?Al:Tl,R.map.depthTexture.minFilter=Qt,R.map.depthTexture.magFilter=Qt;else R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=Pn,R.map.depthTexture.magFilter=Pn}R.camera.updateProjectionMatrix()}if(R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==s.x||R.map.height!==s.y))R.map.setSize(s.x,s.y);let k=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();if(C.isPointLight!==!0)R.updateMatrices(C,S);let J=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:S.layers;for(let re=0;re<k;re++){let K=R.getCamera(re);if(C.isPointLight){let{camera:ae,matrix:me}=R,ye=C.distance||ae.far;if(ye!==ae.far)ae.far=ye,ae.updateProjectionMatrix();Yr.setFromMatrixPosition(C.matrixWorld),ae.position.copy(Yr),rh.copy(ae.position),rh.add(zx[re]),ae.up.copy(Gx[re]),ae.lookAt(rh),ae.updateMatrixWorld(),me.makeTranslation(-Yr.x,-Yr.y,-Yr.z),xf.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),R._frustum.setFromProjectionMatrix(xf,ae.coordinateSystem,ae.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)e.setRenderTarget(R.map,re),e.clear();else{if(re===0)e.setRenderTarget(R.map),e.clear();let ae=R.getViewport(re);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),X.viewport(a)}i=R.getFrustum(re),_(b,S,K,C,J,this.type)}if(R.isPointLightShadow!==!0&&this.type===Fs)y(R,S);R.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(L,q,N)};function y(w,b){let S=t.update(x);if(u.defines.VSM_SAMPLES!==w.blurSamples)u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0;if(w.mapPass===null)w.mapPass=new bn(s.x,s.y,{format:ts,type:Hn});else if(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)w.mapPass.setSize(w.map.width,w.map.height);u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(b,null,S,u,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(b,null,S,f,x,null)}function v(w,b,S,L){let q=null,N=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)q=N;else if(q=S.isPointLight===!0?c:o,e.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let X=q.uuid,U=b.uuid,E=l[X];if(E===void 0)E={},l[X]=E;let V=E[U];if(V===void 0)V=q.clone(),E[U]=V,b.addEventListener("dispose",T);q=V}if(q.visible=b.visible,q.wireframe=b.wireframe,L===Fs)q.side=b.shadowSide!==null?b.shadowSide:b.side;else q.side=b.shadowSide!==null?b.shadowSide:d[b.side];if(q.alphaMap=b.alphaMap,q.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,q.map=b.map,q.clipShadows=b.clipShadows,q.clippingPlanes=b.clippingPlanes,q.clipIntersection=b.clipIntersection,q.displacementMap=b.displacementMap,q.displacementScale=b.displacementScale,q.displacementBias=b.displacementBias,q.wireframeLinewidth=b.wireframeLinewidth,q.linewidth=b.linewidth,S.isPointLight===!0&&q.isMeshDistanceMaterial===!0){let X=e.properties.get(q);X.light=S}return q}function _(w,b,S,L,q,N){if(w.visible===!1)return;if(w.layers.test(q)&&(w.isMesh||w.isLine||w.isPoints)){if((w.castShadow||w.receiveShadow&&N===Fs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let E=t.update(w),V=w.material;if(Array.isArray(V)){let C=E.groups;for(let R=0,Q=C.length;R<Q;R++){let F=C[R],k=V[F.materialIndex];if(k&&k.visible){let J=v(w,k,L,N);w.onBeforeShadow(e,w,b,S,E,J,F),e.renderBufferDirect(S,null,E,J,w,F),w.onAfterShadow(e,w,b,S,E,J,F)}}}else if(V.visible){let C=v(w,V,L,N);w.onBeforeShadow(e,w,b,S,E,C,null),e.renderBufferDirect(S,null,E,C,w,null),w.onAfterShadow(e,w,b,S,E,C,null)}}}let U=w.children;for(let E=0,V=U.length;E<V;E++)_(U[E],b,S,L,q,N)}function T(w){w.target.removeEventListener("dispose",T);for(let S in l){let L=l[S],q=w.target.uuid;if(q in L)L[q].dispose(),delete L[q]}}}function Wx(e,t){function n(){let B=!1,he=new bt,le=null,Se=new bt(0,0,0,0);return{setMask:function(Te){if(le!==Te&&!B)e.colorMask(Te,Te,Te,Te),le=Te},setLocked:function(Te){B=Te},setClear:function(Te,Ie,Xe,Ve,De){if(De===!0)Te*=Ve,Ie*=Ve,Xe*=Ve;if(he.set(Te,Ie,Xe,Ve),Se.equals(he)===!1)e.clearColor(Te,Ie,Xe,Ve),Se.copy(he)},reset:function(){B=!1,le=null,Se.set(-1,0,0,0)}}}function i(){let B=!1,he=!1,le=null,Se=null,Te=null;return{setReversed:function(Ie){if(he!==Ie){let Xe=t.get("EXT_clip_control");if(Ie)Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT);else Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);he=Ie;let Ve=Te;Te=null,this.setClear(Ve)}},getReversed:function(){return he},setTest:function(Ie){if(Ie)ge(e.DEPTH_TEST);else qe(e.DEPTH_TEST)},setMask:function(Ie){if(le!==Ie&&!B)e.depthMask(Ie),le=Ie},setFunc:function(Ie){if(he)Ie=Fd[Ie];if(Se!==Ie){switch(Ie){case ld:e.depthFunc(e.NEVER);break;case hd:e.depthFunc(e.ALWAYS);break;case ud:e.depthFunc(e.LESS);break;case Ic:e.depthFunc(e.LEQUAL);break;case dd:e.depthFunc(e.EQUAL);break;case fd:e.depthFunc(e.GEQUAL);break;case pd:e.depthFunc(e.GREATER);break;case md:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Se=Ie}},setLocked:function(Ie){B=Ie},setClear:function(Ie){if(Te!==Ie){if(Te=Ie,he)Ie=1-Ie;e.clearDepth(Ie)}},reset:function(){B=!1,le=null,Se=null,Te=null,he=!1}}}function s(){let B=!1,he=null,le=null,Se=null,Te=null,Ie=null,Xe=null,Ve=null,De=null;return{setTest:function(je){if(!B)if(je)ge(e.STENCIL_TEST);else qe(e.STENCIL_TEST)},setMask:function(je){if(he!==je&&!B)e.stencilMask(je),he=je},setFunc:function(je,et,Ne){if(le!==je||Se!==et||Te!==Ne)e.stencilFunc(je,et,Ne),le=je,Se=et,Te=Ne},setOp:function(je,et,Ne){if(Ie!==je||Xe!==et||Ve!==Ne)e.stencilOp(je,et,Ne),Ie=je,Xe=et,Ve=Ne},setLocked:function(je){B=je},setClear:function(je){if(De!==je)e.clearStencil(je),De=je},reset:function(){B=!1,he=null,le=null,Se=null,Te=null,Ie=null,Xe=null,Ve=null,De=null}}}let r=new n,a=new i,o=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],x=null,m=!1,p=null,y=null,v=null,_=null,T=null,w=null,b=null,S=new We(0,0,0),L=0,q=!1,N=null,X=null,U=null,E=null,V=null,C=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,Q=0,F=e.getParameter(e.VERSION);if(F.indexOf("WebGL")!==-1)Q=parseFloat(/^WebGL (\d)/.exec(F)[1]),R=Q>=1;else if(F.indexOf("OpenGL ES")!==-1)Q=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),R=Q>=2;let k=null,J={},re=e.getParameter(e.SCISSOR_BOX),K=e.getParameter(e.VIEWPORT),ae=new bt().fromArray(re),me=new bt().fromArray(K);function ye(B,he,le,Se){let Te=new Uint8Array(4),Ie=e.createTexture();e.bindTexture(B,Ie),e.texParameteri(B,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(B,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Xe=0;Xe<le;Xe++)if(B===e.TEXTURE_3D||B===e.TEXTURE_2D_ARRAY)e.texImage3D(he,0,e.RGBA,1,1,Se,0,e.RGBA,e.UNSIGNED_BYTE,Te);else e.texImage2D(he+Xe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Te);return Ie}let Me={};Me[e.TEXTURE_2D]=ye(e.TEXTURE_2D,e.TEXTURE_2D,1),Me[e.TEXTURE_CUBE_MAP]=ye(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[e.TEXTURE_2D_ARRAY]=ye(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Me[e.TEXTURE_3D]=ye(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(e.DEPTH_TEST),a.setFunc(Ic),ee(!1),Z(Rc),ge(e.CULL_FACE),j($i);function ge(B){if(h[B]!==!0)e.enable(B),h[B]=!0}function qe(B){if(h[B]!==!1)e.disable(B),h[B]=!1}function H(B,he){if(u[B]!==he){if(e.bindFramebuffer(B,he),u[B]=he,B===e.DRAW_FRAMEBUFFER)u[e.FRAMEBUFFER]=he;if(B===e.FRAMEBUFFER)u[e.DRAW_FRAMEBUFFER]=he;return!0}return!1}function z(B,he){let le=g,Se=!1;if(B){if(le=f.get(he),le===void 0)le=[],f.set(he,le);let Te=B.textures;if(le.length!==Te.length||le[0]!==e.COLOR_ATTACHMENT0){for(let Ie=0,Xe=Te.length;Ie<Xe;Ie++)le[Ie]=e.COLOR_ATTACHMENT0+Ie;le.length=Te.length,Se=!0}}else if(le[0]!==e.BACK)le[0]=e.BACK,Se=!0;if(Se)e.drawBuffers(le)}function Y(B){if(x!==B)return e.useProgram(B),x=B,!0;return!1}let D={[Us]:e.FUNC_ADD,[Vu]:e.FUNC_SUBTRACT,[qu]:e.FUNC_REVERSE_SUBTRACT};D[Xu]=e.MIN,D[ju]=e.MAX;let G={[Ku]:e.ZERO,[Ju]:e.ONE,[Yu]:e.SRC_COLOR,[$u]:e.SRC_ALPHA,[sd]:e.SRC_ALPHA_SATURATE,[nd]:e.DST_COLOR,[ed]:e.DST_ALPHA,[Zu]:e.ONE_MINUS_SRC_COLOR,[Qu]:e.ONE_MINUS_SRC_ALPHA,[id]:e.ONE_MINUS_DST_COLOR,[td]:e.ONE_MINUS_DST_ALPHA,[rd]:e.CONSTANT_COLOR,[ad]:e.ONE_MINUS_CONSTANT_COLOR,[od]:e.CONSTANT_ALPHA,[cd]:e.ONE_MINUS_CONSTANT_ALPHA};function j(B,he,le,Se,Te,Ie,Xe,Ve,De,je){if(B===$i){if(m===!0)qe(e.BLEND),m=!1;return}if(m===!1)ge(e.BLEND),m=!0;if(B!==Wu){if(B!==p||je!==q){if(y!==Us||T!==Us)e.blendEquation(e.FUNC_ADD),y=Us,T=Us;if(je)switch(B){case Er:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Rr:e.blendFunc(e.ONE,e.ONE);break;case Cc:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Pc:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Je("WebGLState: Invalid blending: ",B);break}else switch(B){case Er:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Rr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Cc:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pc:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",B);break}v=null,_=null,w=null,b=null,S.set(0,0,0),L=0,p=B,q=je}return}if(Te=Te||he,Ie=Ie||le,Xe=Xe||Se,he!==y||Te!==T)e.blendEquationSeparate(D[he],D[Te]),y=he,T=Te;if(le!==v||Se!==_||Ie!==w||Xe!==b)e.blendFuncSeparate(G[le],G[Se],G[Ie],G[Xe]),v=le,_=Se,w=Ie,b=Xe;if(Ve.equals(S)===!1||De!==L)e.blendColor(Ve.r,Ve.g,Ve.b,De),S.copy(Ve),L=De;p=B,q=!1}function se(B,he){B.side===Ut?qe(e.CULL_FACE):ge(e.CULL_FACE);let le=B.side===$t;if(he)le=!le;ee(le),B.blending===Er&&B.transparent===!1?j($i):j(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Se=B.stencilWrite;if(o.setTest(Se),Se)o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass);fe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ge(e.SAMPLE_ALPHA_TO_COVERAGE):qe(e.SAMPLE_ALPHA_TO_COVERAGE)}function ee(B){if(N!==B){if(B)e.frontFace(e.CW);else e.frontFace(e.CCW);N=B}}function Z(B){if(B!==zu){if(ge(e.CULL_FACE),B!==X)if(B===Rc)e.cullFace(e.BACK);else if(B===Gu)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else qe(e.CULL_FACE);X=B}function ue(B){if(B!==U){if(R)e.lineWidth(B);U=B}}function fe(B,he,le){if(B){if(ge(e.POLYGON_OFFSET_FILL),E!==he||V!==le){if(E=he,V=le,a.getReversed())he=-he,le=-le;e.polygonOffset(he,le)}}else qe(e.POLYGON_OFFSET_FILL)}function _e(B){if(B)ge(e.SCISSOR_TEST);else qe(e.SCISSOR_TEST)}function be(B){if(B===void 0)B=e.TEXTURE0+C-1;if(k!==B)e.activeTexture(B),k=B}function I(B,he,le){if(le===void 0)if(k===null)le=e.TEXTURE0+C-1;else le=k;let Se=J[le];if(Se===void 0)Se={type:void 0,texture:void 0},J[le]=Se;if(Se.type!==B||Se.texture!==he){if(k!==le)e.activeTexture(le),k=le;e.bindTexture(B,he||Me[B]),Se.type=B,Se.texture=he}}function Ue(){let B=J[k];if(B!==void 0&&B.type!==void 0)e.bindTexture(B.type,null),B.type=void 0,B.texture=void 0}function Be(){try{e.compressedTexImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function ct(){try{e.compressedTexImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function Ae(){try{e.texSubImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function rt(){try{e.texSubImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function Ke(){try{e.compressedTexSubImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function Ze(){try{e.compressedTexSubImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function Ot(){try{e.texStorage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function P(){try{e.texStorage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function M(){try{e.texImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function te(){try{e.texImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function xe(B){if(d[B]!==void 0)return d[B];else return e.getParameter(B)}function pe(B,he){if(d[B]!==he)e.pixelStorei(B,he),d[B]=he}function we(B){if(ae.equals(B)===!1)e.scissor(B.x,B.y,B.z,B.w),ae.copy(B)}function Ce(B){if(me.equals(B)===!1)e.viewport(B.x,B.y,B.z,B.w),me.copy(B)}function ce(B,he){let le=l.get(he);if(le===void 0)le=new WeakMap,l.set(he,le);let Se=le.get(B);if(Se===void 0)Se=e.getUniformBlockIndex(he,B.name),e.uniformBlockBinding(he,Se,Se),le.set(B,Se)}function de(B,he,le){let Te=l.get(he).get(B);if(c[Te]!==le)e.bindBufferBase(e.UNIFORM_BUFFER,Te,le),c[Te]=le}function Ee(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},k=null,J={},u={},c={},f=new WeakMap,g=[],x=null,m=!1,p=null,y=null,v=null,_=null,T=null,w=null,b=null,S=new We(0,0,0),L=0,q=!1,N=null,X=null,U=null,E=null,V=null,ae.set(0,0,e.canvas.width,e.canvas.height),me.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:qe,bindFramebuffer:H,drawBuffers:z,useProgram:Y,setBlending:j,setMaterial:se,setFlipSided:ee,setCullFace:Z,setLineWidth:ue,setPolygonOffset:fe,setScissorTest:_e,activeTexture:be,bindTexture:I,unbindTexture:Ue,compressedTexImage2D:Be,compressedTexImage3D:ct,texImage2D:M,texImage3D:te,pixelStorei:pe,getParameter:xe,updateUBOMapping:ce,uniformBlockBinding:de,texStorage2D:Ot,texStorage3D:P,texSubImage2D:Ae,texSubImage3D:rt,compressedTexSubImage2D:Ke,compressedTexSubImage3D:Ze,scissor:we,viewport:Ce,reset:Ee}}function Vx(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ve,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,x=new FinalizationRegistry((P)=>g.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(P){}function p(P,M){return m?new OffscreenCanvas(P,M):Is("canvas")}function y(P,M,te){let xe=1,pe=Ot(P);if(pe.width>te||pe.height>te)xe=te/Math.max(pe.width,pe.height);if(xe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let we=Math.floor(xe*pe.width),Ce=Math.floor(xe*pe.height);if(u===void 0)u=p(we,Ce);let ce=M?p(we,Ce):u;return ce.width=we,ce.height=Ce,ce.getContext("2d").drawImage(P,0,0,we,Ce),He("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+we+"x"+Ce+")."),ce}else{if("data"in P)He("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+").");return P}return P}function v(P){return P.generateMipmaps}function _(P){e.generateMipmap(P)}function T(P){if(P.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(P.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function w(P,M,te,xe,pe,we=!1){if(P!==null){if(e[P]!==void 0)return e[P];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ce;if(xe){if(Ce=t.get("EXT_texture_norm16"),!Ce)He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let ce=M;if(M===e.RED){if(te===e.FLOAT)ce=e.R32F;if(te===e.HALF_FLOAT)ce=e.R16F;if(te===e.UNSIGNED_BYTE)ce=e.R8;if(te===e.UNSIGNED_SHORT&&Ce)ce=Ce.R16_EXT;if(te===e.SHORT&&Ce)ce=Ce.R16_SNORM_EXT}if(M===e.RED_INTEGER){if(te===e.UNSIGNED_BYTE)ce=e.R8UI;if(te===e.UNSIGNED_SHORT)ce=e.R16UI;if(te===e.UNSIGNED_INT)ce=e.R32UI;if(te===e.BYTE)ce=e.R8I;if(te===e.SHORT)ce=e.R16I;if(te===e.INT)ce=e.R32I}if(M===e.RG){if(te===e.FLOAT)ce=e.RG32F;if(te===e.HALF_FLOAT)ce=e.RG16F;if(te===e.UNSIGNED_BYTE)ce=e.RG8;if(te===e.UNSIGNED_SHORT&&Ce)ce=Ce.RG16_EXT;if(te===e.SHORT&&Ce)ce=Ce.RG16_SNORM_EXT}if(M===e.RG_INTEGER){if(te===e.UNSIGNED_BYTE)ce=e.RG8UI;if(te===e.UNSIGNED_SHORT)ce=e.RG16UI;if(te===e.UNSIGNED_INT)ce=e.RG32UI;if(te===e.BYTE)ce=e.RG8I;if(te===e.SHORT)ce=e.RG16I;if(te===e.INT)ce=e.RG32I}if(M===e.RGB_INTEGER){if(te===e.UNSIGNED_BYTE)ce=e.RGB8UI;if(te===e.UNSIGNED_SHORT)ce=e.RGB16UI;if(te===e.UNSIGNED_INT)ce=e.RGB32UI;if(te===e.BYTE)ce=e.RGB8I;if(te===e.SHORT)ce=e.RGB16I;if(te===e.INT)ce=e.RGB32I}if(M===e.RGBA_INTEGER){if(te===e.UNSIGNED_BYTE)ce=e.RGBA8UI;if(te===e.UNSIGNED_SHORT)ce=e.RGBA16UI;if(te===e.UNSIGNED_INT)ce=e.RGBA32UI;if(te===e.BYTE)ce=e.RGBA8I;if(te===e.SHORT)ce=e.RGBA16I;if(te===e.INT)ce=e.RGBA32I}if(M===e.RGB){if(te===e.UNSIGNED_SHORT&&Ce)ce=Ce.RGB16_EXT;if(te===e.SHORT&&Ce)ce=Ce.RGB16_SNORM_EXT;if(te===e.UNSIGNED_INT_5_9_9_9_REV)ce=e.RGB9_E5;if(te===e.UNSIGNED_INT_10F_11F_11F_REV)ce=e.R11F_G11F_B10F}if(M===e.RGBA){let de=we?Ml:it.getTransfer(pe);if(te===e.FLOAT)ce=e.RGBA32F;if(te===e.HALF_FLOAT)ce=e.RGBA16F;if(te===e.UNSIGNED_BYTE)ce=de===xt?e.SRGB8_ALPHA8:e.RGBA8;if(te===e.UNSIGNED_SHORT&&Ce)ce=Ce.RGBA16_EXT;if(te===e.SHORT&&Ce)ce=Ce.RGBA16_SNORM_EXT;if(te===e.UNSIGNED_SHORT_4_4_4_4)ce=e.RGBA4;if(te===e.UNSIGNED_SHORT_5_5_5_1)ce=e.RGB5_A1}if(ce===e.R16F||ce===e.R32F||ce===e.RG16F||ce===e.RG32F||ce===e.RGBA16F||ce===e.RGBA32F)t.get("EXT_color_buffer_float");return ce}function b(P,M){let te;if(P){if(M===null||M===Ai||M===es)te=e.DEPTH24_STENCIL8;else if(M===ci)te=e.DEPTH32F_STENCIL8;else if(M===Ir)te=e.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(M===null||M===Ai||M===es)te=e.DEPTH_COMPONENT24;else if(M===ci)te=e.DEPTH_COMPONENT32F;else if(M===Ir)te=e.DEPTH_COMPONENT16;return te}function S(P,M){if(v(P)===!0||P.isFramebufferTexture&&P.minFilter!==Pn&&P.minFilter!==Qt)return Math.log2(Math.max(M.width,M.height))+1;else if(P.mipmaps.length>0)return P.mipmaps.length;else if(P.isCompressedTexture&&Array.isArray(P.image))return M.mipmaps.length;else return 1}function L(P){let M=new WeakRef(P);i.get(P).__ref=M,g.add(M),x.register(P,M,M)}function q(P){let M=i.get(P).__ref;if(M===void 0)return;g.delete(M),x.unregister(M)}function N(P){U(P.target)}function X(P){E(P.target)}function U(P){if(P.removeEventListener("dispose",N),q(P),C(P),P.isVideoTexture)h.delete(P);if(P.isHTMLTexture)d.delete(P)}function E(P){P.removeEventListener("dispose",X),q(P),Q(P)}function V(){for(let P of g){let M=P.deref();if(M===void 0)continue;if(M.isRenderTarget===!0)E(M);else U(M)}g.clear(),d.clear()}function C(P){let M=i.get(P);if(M.__webglInit===void 0)return;let te=P.source,xe=f.get(te);if(xe){let pe=xe[M.__cacheKey];if(pe.usedTimes--,pe.usedTimes===0)R(P);if(Object.keys(xe).length===0)f.delete(te)}i.remove(P)}function R(P){let M=i.get(P);e.deleteTexture(M.__webglTexture);let te=P.source,xe=f.get(te);delete xe[M.__cacheKey],a.memory.textures--}function Q(P){let M=i.get(P);if(M.__depthDisposeCallback)M.__depthDisposeCallback();let te=P.depthTexture;if(te&&te.renderTarget===P)U(te);if(P.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(M.__webglFramebuffer[pe]))for(let we=0;we<M.__webglFramebuffer[pe].length;we++)e.deleteFramebuffer(M.__webglFramebuffer[pe][we]);else e.deleteFramebuffer(M.__webglFramebuffer[pe]);if(M.__webglDepthbuffer)e.deleteRenderbuffer(M.__webglDepthbuffer[pe])}else{if(Array.isArray(M.__webglFramebuffer))for(let pe=0;pe<M.__webglFramebuffer.length;pe++)e.deleteFramebuffer(M.__webglFramebuffer[pe]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer)e.deleteRenderbuffer(M.__webglDepthbuffer);if(M.__webglMultisampledFramebuffer)e.deleteFramebuffer(M.__webglMultisampledFramebuffer);if(M.__webglColorRenderbuffer){for(let pe=0;pe<M.__webglColorRenderbuffer.length;pe++)if(M.__webglColorRenderbuffer[pe])e.deleteRenderbuffer(M.__webglColorRenderbuffer[pe])}if(M.__webglDepthRenderbuffer)e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let xe=P.textures;for(let pe=0,we=xe.length;pe<we;pe++){let Ce=i.get(xe[pe]);if(Ce.__webglTexture)e.deleteTexture(Ce.__webglTexture),a.memory.textures--;i.remove(xe[pe])}i.remove(P)}let F=0;function k(){F=0}function J(){return F}function re(P){F=P}function K(){let P=F;if(P>=s.maxTextures)He("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures);return F+=1,P}function ae(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.mipmapsAutoUpdate),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function me(P,M){let te=i.get(P);if(P.isVideoTexture)Ke(P);if(P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&te.__version!==P.version){let xe=P.image;if(xe===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{se(te,P,M);return}}else if(P.isExternalTexture)te.__webglTexture=P.sourceTexture?P.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,te.__webglTexture,e.TEXTURE0+M)}function ye(P,M){let te=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&te.__version!==P.version){se(te,P,M);return}else if(P.isExternalTexture)te.__webglTexture=P.sourceTexture?P.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,te.__webglTexture,e.TEXTURE0+M)}function Me(P,M){let te=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&te.__version!==P.version){se(te,P,M);return}n.bindTexture(e.TEXTURE_3D,te.__webglTexture,e.TEXTURE0+M)}function ge(P,M){let te=i.get(P);if(P.version>0&&te.__version!==P.version){ee(te,P,M);return}n.bindTexture(e.TEXTURE_CUBE_MAP,te.__webglTexture,e.TEXTURE0+M)}let qe={[Bs]:e.REPEAT,[ks]:e.CLAMP_TO_EDGE,[qa]:e.MIRRORED_REPEAT},H={[Pn]:e.NEAREST,[Xa]:e.NEAREST_MIPMAP_NEAREST,[Qi]:e.NEAREST_MIPMAP_LINEAR,[Qt]:e.LINEAR,[zs]:e.LINEAR_MIPMAP_NEAREST,[In]:e.LINEAR_MIPMAP_LINEAR},z={[Ed]:e.NEVER,[wl]:e.ALWAYS,[Rd]:e.LESS,[Tl]:e.LEQUAL,[Cd]:e.EQUAL,[Al]:e.GEQUAL,[Pd]:e.GREATER,[Id]:e.NOTEQUAL};function Y(P,M){if(M.type===ci&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Qt||M.magFilter===zs||M.magFilter===Qi||M.magFilter===In||M.minFilter===Qt||M.minFilter===zs||M.minFilter===Qi||M.minFilter===In))He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(P,e.TEXTURE_WRAP_S,qe[M.wrapS]),e.texParameteri(P,e.TEXTURE_WRAP_T,qe[M.wrapT]),P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)e.texParameteri(P,e.TEXTURE_WRAP_R,qe[M.wrapR]);if(e.texParameteri(P,e.TEXTURE_MAG_FILTER,H[M.magFilter]),e.texParameteri(P,e.TEXTURE_MIN_FILTER,H[M.minFilter]),M.compareFunction)e.texParameteri(P,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(P,e.TEXTURE_COMPARE_FUNC,z[M.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Pn)return;if(M.minFilter!==Qi&&M.minFilter!==In)return;if(M.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let te=t.get("EXT_texture_filter_anisotropic");e.texParameterf(P,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function D(P,M){let te=!1;if(P.__webglInit===void 0)P.__webglInit=!0,M.addEventListener("dispose",N),L(M);let xe=M.source,pe=f.get(xe);if(pe===void 0)pe={},f.set(xe,pe);let we=ae(M);if(we!==P.__cacheKey){if(pe[we]===void 0)pe[we]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,te=!0;pe[we].usedTimes++;let Ce=pe[P.__cacheKey];if(Ce!==void 0){if(pe[P.__cacheKey].usedTimes--,Ce.usedTimes===0)R(M)}P.__cacheKey=we,P.__webglTexture=pe[we].texture}return te}function G(P,M,te){return Math.floor(Math.floor(P/te)/M)}function j(P,M,te,xe){let we=P.updateRanges;if(we.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,te,xe,M.data);else{we.sort((B,he)=>B.start-he.start);let Ce=0;for(let B=1;B<we.length;B++){let he=we[Ce],le=we[B],Se=he.start+he.count,Te=G(le.start,M.width,4),Ie=G(he.start,M.width,4);if(le.start<=Se+1&&Te===Ie&&G(le.start+le.count-1,M.width,4)===Te)he.count=Math.max(he.count,le.start+le.count-he.start);else++Ce,we[Ce]=le}we.length=Ce+1;let ce=n.getParameter(e.UNPACK_ROW_LENGTH),de=n.getParameter(e.UNPACK_SKIP_PIXELS),Ee=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let B=0,he=we.length;B<he;B++){let le=we[B],Se=Math.floor(le.start/4),Te=Math.ceil(le.count/4),Ie=Se%M.width,Xe=Math.floor(Se/M.width),Ve=Te,De=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Ie),n.pixelStorei(e.UNPACK_SKIP_ROWS,Xe),n.texSubImage2D(e.TEXTURE_2D,0,Ie,Xe,Ve,1,te,xe,M.data)}P.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,ce),n.pixelStorei(e.UNPACK_SKIP_PIXELS,de),n.pixelStorei(e.UNPACK_SKIP_ROWS,Ee)}}function se(P,M,te){let xe=e.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)xe=e.TEXTURE_2D_ARRAY;if(M.isData3DTexture)xe=e.TEXTURE_3D;let pe=D(P,M),we=M.source;n.bindTexture(xe,P.__webglTexture,e.TEXTURE0+te);let Ce=i.get(we);if(we.version!==Ce.__version||pe===!0){if(n.activeTexture(e.TEXTURE0+te),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let De=it.getPrimaries(it.workingColorSpace),je=M.colorSpace===ns?null:it.getPrimaries(M.colorSpace),et=M.colorSpace===ns||De===je?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let de=y(M.image,!1,s.maxTextureSize);de=Ze(M,de);let Ee=r.convert(M.format,M.colorSpace),B=r.convert(M.type),he=w(M.internalFormat,Ee,B,M.normalized,M.colorSpace,M.isVideoTexture);Y(xe,M);let le,Se=M.mipmaps,Te=M.isVideoTexture!==!0,Ie=Ce.__version===void 0||pe===!0,Xe=we.dataReady,Ve=S(M,de);if(M.isDepthTexture){if(he=b(M.format===wi,M.type),Ie)if(Te)n.texStorage2D(e.TEXTURE_2D,1,he,de.width,de.height);else n.texImage2D(e.TEXTURE_2D,0,he,de.width,de.height,0,Ee,B,null)}else if(M.isDataTexture)if(Se.length>0){if(Te&&Ie)n.texStorage2D(e.TEXTURE_2D,Ve,he,Se[0].width,Se[0].height);for(let De=0,je=Se.length;De<je;De++)if(le=Se[De],Te){if(Xe)n.texSubImage2D(e.TEXTURE_2D,De,0,0,le.width,le.height,Ee,B,le.data)}else n.texImage2D(e.TEXTURE_2D,De,he,le.width,le.height,0,Ee,B,le.data);M.generateMipmaps=!1}else if(Te){if(Ie)n.texStorage2D(e.TEXTURE_2D,Ve,he,de.width,de.height);if(Xe)j(M,de,Ee,B)}else n.texImage2D(e.TEXTURE_2D,0,he,de.width,de.height,0,Ee,B,de.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(Te&&Ie)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ve,he,Se[0].width,Se[0].height,de.depth);for(let De=0,je=Se.length;De<je;De++)if(le=Se[De],M.format!==li)if(Ee!==null)if(Te){if(Xe)if(M.layerUpdates.size>0){let et=ih(le.width,le.height,M.format,M.type);for(let Ne of M.layerUpdates){let mt=le.data.subarray(Ne*et/le.data.BYTES_PER_ELEMENT,(Ne+1)*et/le.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,De,0,0,Ne,le.width,le.height,1,Ee,mt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,De,0,0,0,le.width,le.height,de.depth,Ee,le.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,De,he,le.width,le.height,de.depth,0,le.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Te){if(Xe)n.texSubImage3D(e.TEXTURE_2D_ARRAY,De,0,0,0,le.width,le.height,de.depth,Ee,B,le.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,De,he,le.width,le.height,de.depth,0,Ee,B,le.data);if(M.layerUpdates.size>0)M.clearLayerUpdates()}else{if(Te&&Ie)n.texStorage2D(e.TEXTURE_2D,Ve,he,Se[0].width,Se[0].height);for(let De=0,je=Se.length;De<je;De++)if(le=Se[De],M.format!==li)if(Ee!==null)if(Te){if(Xe)n.compressedTexSubImage2D(e.TEXTURE_2D,De,0,0,le.width,le.height,Ee,le.data)}else n.compressedTexImage2D(e.TEXTURE_2D,De,he,le.width,le.height,0,le.data);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Te){if(Xe)n.texSubImage2D(e.TEXTURE_2D,De,0,0,le.width,le.height,Ee,B,le.data)}else n.texImage2D(e.TEXTURE_2D,De,he,le.width,le.height,0,Ee,B,le.data)}else if(M.isDataArrayTexture)if(Te){if(Ie)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ve,he,de.width,de.height,de.depth);if(Xe)if(M.layerUpdates.size>0){let De=ih(de.width,de.height,M.format,M.type);for(let je of M.layerUpdates){let et=de.data.subarray(je*De/de.data.BYTES_PER_ELEMENT,(je+1)*De/de.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,je,de.width,de.height,1,Ee,B,et)}M.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ee,B,de.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,he,de.width,de.height,de.depth,0,Ee,B,de.data);else if(M.isData3DTexture)if(Te){if(Ie)n.texStorage3D(e.TEXTURE_3D,Ve,he,de.width,de.height,de.depth);if(Xe)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ee,B,de.data)}else n.texImage3D(e.TEXTURE_3D,0,he,de.width,de.height,de.depth,0,Ee,B,de.data);else if(M.isFramebufferTexture){if(Ie)if(Te)n.texStorage2D(e.TEXTURE_2D,Ve,he,de.width,de.height);else{let De=de.width,je=de.height;for(let et=0;et<Ve;et++)n.texImage2D(e.TEXTURE_2D,et,he,De,je,0,Ee,B,null),De>>=1,je>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in e){let De=e.canvas;if(!De.hasAttribute("layoutsubtree"))De.setAttribute("layoutsubtree","true");if(de.parentNode!==De){De.appendChild(de),d.add(M),De.onpaint=(je)=>{let et=je.changedElements;for(let Ne of d)if(et.includes(Ne.image))Ne.needsUpdate=!0},De.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,de);else{let{RGBA:et,RGBA:Ne,UNSIGNED_BYTE:mt}=e;e.texElementImage2D(e.TEXTURE_2D,0,et,Ne,mt,de)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Se.length>0){if(Te&&Ie){let De=Ot(Se[0]);n.texStorage2D(e.TEXTURE_2D,Ve,he,De.width,De.height)}for(let De=0,je=Se.length;De<je;De++)if(le=Se[De],Te){if(Xe)n.texSubImage2D(e.TEXTURE_2D,De,0,0,Ee,B,le)}else n.texImage2D(e.TEXTURE_2D,De,he,Ee,B,le);M.generateMipmaps=!1}else if(Te){if(Ie){let De=Ot(de);n.texStorage2D(e.TEXTURE_2D,Ve,he,De.width,De.height)}if(Xe)n.texSubImage2D(e.TEXTURE_2D,0,0,0,Ee,B,de)}else n.texImage2D(e.TEXTURE_2D,0,he,Ee,B,de);if(v(M)&&M.mipmapsAutoUpdate===!0)_(xe);if(Ce.__version=we.version,M.onUpdate)M.onUpdate(M)}P.__version=M.version}function ee(P,M,te){if(M.image.length!==6)return;let xe=D(P,M),pe=M.source;n.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+te);let we=i.get(pe);if(pe.version!==we.__version||xe===!0){n.activeTexture(e.TEXTURE0+te);let Ce=it.getPrimaries(it.workingColorSpace),ce=M.colorSpace===ns?null:it.getPrimaries(M.colorSpace),de=M.colorSpace===ns||Ce===ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Ee=M.isCompressedTexture||M.image[0].isCompressedTexture,B=M.image[0]&&M.image[0].isDataTexture,he=[];for(let Ne=0;Ne<6;Ne++){if(!Ee&&!B)he[Ne]=y(M.image[Ne],!0,s.maxCubemapSize);else he[Ne]=B?M.image[Ne].image:M.image[Ne];he[Ne]=Ze(M,he[Ne])}let le=he[0],Se=r.convert(M.format,M.colorSpace),Te=r.convert(M.type),Ie=w(M.internalFormat,Se,Te,M.normalized,M.colorSpace),Xe=M.isVideoTexture!==!0,Ve=we.__version===void 0||xe===!0,De=pe.dataReady,je=S(M,le);Y(e.TEXTURE_CUBE_MAP,M);let et;if(M.isDepthTexture){if(Ie=b(M.format===wi,M.type),Ve)if(Xe)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Ie,le.width,le.height);else for(let Ne=0;Ne<6;Ne++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ie,le.width,le.height,0,Se,Te,null)}else if(Ee){if(Xe&&Ve)n.texStorage2D(e.TEXTURE_CUBE_MAP,je,Ie,le.width,le.height);for(let Ne=0;Ne<6;Ne++){et=he[Ne].mipmaps;for(let mt=0;mt<et.length;mt++){let Gt=et[mt];if(M.format!==li)if(Se!==null)if(Xe){if(De)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,mt,0,0,Gt.width,Gt.height,Se,Gt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,mt,Ie,Gt.width,Gt.height,0,Gt.data);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Xe){if(De)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,mt,0,0,Gt.width,Gt.height,Se,Te,Gt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,mt,Ie,Gt.width,Gt.height,0,Se,Te,Gt.data)}}}else{if(et=M.mipmaps,Xe&&Ve){if(et.length>0)je++;let Ne=Ot(he[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,je,Ie,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(B){if(Xe){if(De)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,he[Ne].width,he[Ne].height,Se,Te,he[Ne].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ie,he[Ne].width,he[Ne].height,0,Se,Te,he[Ne].data);for(let mt=0;mt<et.length;mt++){let $n=et[mt].image[Ne].image;if(Xe){if(De)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,mt+1,0,0,$n.width,$n.height,Se,Te,$n.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,mt+1,Ie,$n.width,$n.height,0,Se,Te,$n.data)}}else{if(Xe){if(De)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Se,Te,he[Ne])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ie,Se,Te,he[Ne]);for(let mt=0;mt<et.length;mt++){let Gt=et[mt];if(Xe){if(De)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,mt+1,0,0,Se,Te,Gt.image[Ne])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,mt+1,Ie,Se,Te,Gt.image[Ne])}}}if(v(M)&&M.mipmapsAutoUpdate===!0)_(e.TEXTURE_CUBE_MAP);if(we.__version=pe.version,M.onUpdate)M.onUpdate(M)}P.__version=M.version}function Z(P,M,te,xe,pe,we){let Ce=r.convert(te.format,te.colorSpace),ce=r.convert(te.type),de=w(te.internalFormat,Ce,ce,te.normalized,te.colorSpace),Ee=i.get(M),B=i.get(te);if(B.__renderTarget=M,!Ee.__hasExternalTextures){let he=Math.max(1,M.width>>we),le=Math.max(1,M.height>>we);if(pe===e.TEXTURE_3D||pe===e.TEXTURE_2D_ARRAY)n.texImage3D(pe,we,de,he,le,M.depth,0,Ce,ce,null);else n.texImage2D(pe,we,de,he,le,0,Ce,ce,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,P),rt(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xe,pe,B.__webglTexture,0,Ae(M));else if(pe===e.TEXTURE_2D||pe>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,xe,pe,B.__webglTexture,we);n.bindFramebuffer(e.FRAMEBUFFER,null)}function ue(P,M,te){if(e.bindRenderbuffer(e.RENDERBUFFER,P),M.depthBuffer){let xe=M.depthTexture,pe=xe&&xe.isDepthTexture?xe.type:null,we=b(M.stencilBuffer,pe),Ce=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(rt(M))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ae(M),we,M.width,M.height);else if(te)e.renderbufferStorageMultisample(e.RENDERBUFFER,Ae(M),we,M.width,M.height);else e.renderbufferStorage(e.RENDERBUFFER,we,M.width,M.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,Ce,e.RENDERBUFFER,P)}else{let xe=M.textures;for(let pe=0;pe<xe.length;pe++){let we=xe[pe],Ce=r.convert(we.format,we.colorSpace),ce=r.convert(we.type),de=w(we.internalFormat,Ce,ce,we.normalized,we.colorSpace);if(rt(M))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ae(M),de,M.width,M.height);else if(te)e.renderbufferStorageMultisample(e.RENDERBUFFER,Ae(M),de,M.width,M.height);else e.renderbufferStorage(e.RENDERBUFFER,de,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(P,M,te){let xe=M.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=i.get(M.depthTexture);pe.__renderTarget=M;let we=xe?M.depthTexture.image[0]:M.depthTexture.image;if(!pe.__webglTexture||we.width!==M.width||we.height!==M.height)we.width=M.width,we.height=M.height,M.depthTexture.needsUpdate=!0;if(xe)ge(M.depthTexture,0);else me(M.depthTexture,0);let Ce=pe.__webglTexture,ce=Ae(M),de=xe?e.TEXTURE_CUBE_MAP_POSITIVE_X+te:e.TEXTURE_2D,Ee=M.depthTexture.format===wi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===Gs)if(rt(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ee,de,Ce,0,ce);else e.framebufferTexture2D(e.FRAMEBUFFER,Ee,de,Ce,0);else if(M.depthTexture.format===wi)if(rt(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ee,de,Ce,0,ce);else e.framebufferTexture2D(e.FRAMEBUFFER,Ee,de,Ce,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(P){let M=i.get(P),te=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let xe=P.depthTexture;if(M.__depthDisposeCallback)M.__depthDisposeCallback();if(xe){let pe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,xe.removeEventListener("dispose",pe)};xe.addEventListener("dispose",pe),M.__depthDisposeCallback=pe}M.__boundDepthTexture=xe}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(te)for(let xe=0;xe<6;xe++)fe(M.__webglFramebuffer[xe],P,xe);else if(P.texture.mipmaps.length>0)fe(M.__webglFramebuffer[0],P,0);else fe(M.__webglFramebuffer,P,0);else if(te){M.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[xe]),M.__webglDepthbuffer[xe]===void 0)M.__webglDepthbuffer[xe]=e.createRenderbuffer(),ue(M.__webglDepthbuffer[xe],P,!1);else{let pe=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,we=M.__webglDepthbuffer[xe];e.bindRenderbuffer(e.RENDERBUFFER,we),e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,we)}}else{if(P.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer);if(M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),ue(M.__webglDepthbuffer,P,!1);else{let pe=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,we=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,we),e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,we)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function be(P,M,te){let xe=i.get(P);if(M!==void 0)Z(xe.__webglFramebuffer,P,P.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(te!==void 0)_e(P)}function I(P){let M=P.texture,te=i.get(P),xe=i.get(M);P.addEventListener("dispose",X),L(P);let pe=P.textures,we=P.isWebGLCubeRenderTarget===!0,Ce=pe.length>1;if(!Ce){if(xe.__webglTexture===void 0)xe.__webglTexture=e.createTexture();xe.__version=M.version,a.memory.textures++}if(we){te.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(M.mipmaps.length>0){te.__webglFramebuffer[ce]=[];for(let de=0;de<M.mipmaps.length;de++)te.__webglFramebuffer[ce][de]=e.createFramebuffer()}else te.__webglFramebuffer[ce]=e.createFramebuffer()}else{if(M.mipmaps.length>0){te.__webglFramebuffer=[];for(let ce=0;ce<M.mipmaps.length;ce++)te.__webglFramebuffer[ce]=e.createFramebuffer()}else te.__webglFramebuffer=e.createFramebuffer();if(Ce)for(let ce=0,de=pe.length;ce<de;ce++){let Ee=i.get(pe[ce]);if(Ee.__webglTexture===void 0)Ee.__webglTexture=e.createTexture(),a.memory.textures++}if(P.samples>0&&rt(P)===!1){te.__webglMultisampledFramebuffer=e.createFramebuffer(),te.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let ce=0;ce<pe.length;ce++){let de=pe[ce];te.__webglColorRenderbuffer[ce]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,te.__webglColorRenderbuffer[ce]);let Ee=r.convert(de.format,de.colorSpace),B=r.convert(de.type),he=w(de.internalFormat,Ee,B,de.normalized,de.colorSpace,P.isXRRenderTarget===!0),le=Ae(P);e.renderbufferStorageMultisample(e.RENDERBUFFER,le,he,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,te.__webglColorRenderbuffer[ce])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),P.depthBuffer)te.__webglDepthRenderbuffer=e.createRenderbuffer(),ue(te.__webglDepthRenderbuffer,P,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(we){n.bindTexture(e.TEXTURE_CUBE_MAP,xe.__webglTexture),Y(e.TEXTURE_CUBE_MAP,M);for(let ce=0;ce<6;ce++)if(M.mipmaps.length>0)for(let de=0;de<M.mipmaps.length;de++)Z(te.__webglFramebuffer[ce][de],P,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,de);else Z(te.__webglFramebuffer[ce],P,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);if(v(M))_(e.TEXTURE_CUBE_MAP);else if(M.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);n.unbindTexture()}else if(Ce){for(let ce=0,de=pe.length;ce<de;ce++){let Ee=pe[ce],B=i.get(Ee),he=e.TEXTURE_2D;if(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)he=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(he,B.__webglTexture),Y(he,Ee),Z(te.__webglFramebuffer,P,Ee,e.COLOR_ATTACHMENT0+ce,he,0),v(Ee))_(he)}n.unbindTexture()}else{let ce=e.TEXTURE_2D;if(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)ce=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(ce,xe.__webglTexture),Y(ce,M),M.mipmaps.length>0)for(let de=0;de<M.mipmaps.length;de++)Z(te.__webglFramebuffer[de],P,M,e.COLOR_ATTACHMENT0,ce,de);else Z(te.__webglFramebuffer,P,M,e.COLOR_ATTACHMENT0,ce,0);if(v(M))_(ce);else if(M.mipmaps.length>0)e.texParameteri(ce,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);n.unbindTexture()}if(P.depthBuffer)_e(P)}function Ue(P){let M=P.textures;for(let te=0,xe=M.length;te<xe;te++){let pe=M[te];if(v(pe)&&pe.mipmapsAutoUpdate===!0){let we=T(P),Ce=i.get(pe).__webglTexture;n.bindTexture(we,Ce),_(we),n.unbindTexture()}}}let Be=[];function ct(P){if(P.samples>0){if(rt(P)===!1){let{textures:M,width:te,height:xe}=P,pe=e.COLOR_BUFFER_BIT,we=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ce=i.get(P),ce=M.length>1;if(ce)for(let Ee=0;Ee<M.length;Ee++)n.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ee=0;Ee<M.length;Ee++){if(P.resolveDepthBuffer){if(P.depthBuffer)pe|=e.DEPTH_BUFFER_BIT;if(P.stencilBuffer&&P.resolveStencilBuffer)pe|=e.STENCIL_BUFFER_BIT}if(ce){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ee]);let B=i.get(M[Ee]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,B,0)}if(e.blitFramebuffer(0,0,te,xe,0,0,te,xe,pe,e.NEAREST),c===!0){if(Be.length=0,Be.push(e.COLOR_ATTACHMENT0+Ee),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1)Be.push(we);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Be)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ce)for(let Ee=0;Ee<M.length;Ee++){n.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ee]);let B=i.get(M[Ee]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.TEXTURE_2D,B,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let M=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function Ae(P){return Math.min(s.maxSamples,P.samples)}function rt(P){let M=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ke(P){let M=a.render.frame;if(h.get(P)!==M)h.set(P,M),P.update()}function Ze(P,M){let{colorSpace:te,format:xe,type:pe}=P;if(P.isCompressedTexture===!0||P.isVideoTexture===!0)return M;if(te!==fn&&te!==ns)if(it.getTransfer(te)===xt){if(xe!==li||pe!==Ln)He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Je("WebGLTextures: Unsupported texture color space:",te);return M}function Ot(P){if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement)l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height;else if(typeof VideoFrame<"u"&&P instanceof VideoFrame)l.width=P.displayWidth,l.height=P.displayHeight;else l.width=P.width,l.height=P.height;return l}this.allocateTextureUnit=K,this.resetTextureUnits=k,this.getTextureUnits=J,this.setTextureUnits=re,this.setTexture2D=me,this.setTexture2DArray=ye,this.setTexture3D=Me,this.setTextureCube=ge,this.rebindTextures=be,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=rt,this.dispose=V}function qx(e,t){function n(i,s=ns){let r,a=it.getTransfer(s);if(i===Ln)return e.UNSIGNED_BYTE;if(i===kc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===zc)return e.UNSIGNED_SHORT_5_5_5_1;if(i===yd)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Sd)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===xd)return e.BYTE;if(i===vd)return e.SHORT;if(i===Ir)return e.UNSIGNED_SHORT;if(i===Bc)return e.INT;if(i===Ai)return e.UNSIGNED_INT;if(i===ci)return e.FLOAT;if(i===Hn)return e.HALF_FLOAT;if(i===Md)return e.ALPHA;if(i===Td)return e.RGB;if(i===li)return e.RGBA;if(i===Gs)return e.DEPTH_COMPONENT;if(i===wi)return e.DEPTH_STENCIL;if(i===Ad)return e.RED;if(i===Gc)return e.RED_INTEGER;if(i===ts)return e.RG;if(i===Hc)return e.RG_INTEGER;if(i===Wc)return e.RGBA_INTEGER;if(i===ja||i===Ka||i===Ja||i===Ya)if(a===xt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vc||i===qc||i===Xc||i===jc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kc||i===Jc||i===Yc||i===Zc||i===$c||i===Za||i===Qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kc||i===Jc)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Zc)return r.COMPRESSED_R11_EAC;if(i===$c)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Za)return r.COMPRESSED_RG11_EAC;if(i===Qc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===cl||i===ll||i===hl||i===ul||i===dl||i===fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===el)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===il)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===al)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ol)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ll)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ul)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pl||i===ml||i===gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===pl)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bl||i===_l||i===$a||i===xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===es)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jx=`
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

}`;class Ff{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new go(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:Xx,fragmentShader:jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new hi(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Uf extends Wn{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,c=null,l=null,h=null,d=null,u=null,f=null,g=typeof XRWebGLBinding<"u",x=new Ff,m={},p=t.getContextAttributes(),y=null,v=null,_=[],T=[],w=new ve,b=null,S=null,L=new Vt;L.viewport=new bt;let q=new Vt;q.viewport=new bt;let N=[L,q],X=new $l,U=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ae=_[K];if(ae===void 0)ae=new Nr,_[K]=ae;return ae.getTargetRaySpace()},this.getControllerGrip=function(K){let ae=_[K];if(ae===void 0)ae=new Nr,_[K]=ae;return ae.getGripSpace()},this.getHand=function(K){let ae=_[K];if(ae===void 0)ae=new Nr,_[K]=ae;return ae.getHandSpace()};function V(K){let ae=T.indexOf(K.inputSource);if(ae===-1)return;let me=_[ae];if(me!==void 0)me.update(K.inputSource,K.frame,c||r),me.dispatchEvent({type:K.type,data:K.inputSource})}function C(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",C),i.removeEventListener("inputsourceschange",R);for(let K=0;K<_.length;K++){let ae=T[K];if(ae===null)continue;T[K]=null,_[K].disconnect(ae)}U=null,E=null,x.reset();for(let K in m)delete m[K];if(e.setRenderTarget(y),u=null,d=null,h=null,i=null,v=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(w.width,w.height,!1),S!==null){let K=S.camera;K.fov=S.fov,K.zoom=S.zoom,K.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){if(s=K,n.isPresenting===!0)He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){if(a=K,n.isPresenting===!0)He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&g)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",C),i.addEventListener("inputsourceschange",R),p.xrCompatible!==!0)await t.makeXRCompatible();if(b=e.getPixelRatio(),e.getSize(w),!(g&&("createProjectionLayer"in XRWebGLBinding.prototype))){let me={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new bn(u.framebufferWidth,u.framebufferHeight,{format:li,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let me=null,ye=null,Me=null;if(p.depth)Me=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=p.stencil?wi:Gs,ye=p.stencil?es:Ai;let ge={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(ge),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new bn(d.textureWidth,d.textureHeight,{format:li,type:Ln,depthTexture:new Ri(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await i.requestReferenceSpace(a),re.setContext(i),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function R(K){for(let ae=0;ae<K.removed.length;ae++){let me=K.removed[ae],ye=T.indexOf(me);if(ye>=0)T[ye]=null,_[ye].disconnect(me)}for(let ae=0;ae<K.added.length;ae++){let me=K.added[ae],ye=T.indexOf(me);if(ye===-1){for(let ge=0;ge<_.length;ge++)if(ge>=T.length){T.push(me),ye=ge;break}else if(T[ge]===null){T[ge]=me,ye=ge;break}if(ye===-1)break}let Me=_[ye];if(Me)Me.connect(me)}}function Q(K,ae){if(ae===null)K.matrixWorld.copy(K.matrix);else K.matrixWorld.multiplyMatrices(ae.matrixWorld,K.matrix);K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let{near:ae,far:me}=K;if(x.texture!==null){if(x.depthNear>0)ae=x.depthNear;if(x.depthFar>0)me=x.depthFar}if(X.near=q.near=L.near=ae,X.far=q.far=L.far=me,U!==X.near||E!==X.far)i.updateRenderState({depthNear:X.near,depthFar:X.far}),U=X.near,E=X.far;X.layers.mask=K.layers.mask|6,L.layers.mask=X.layers.mask&-5,q.layers.mask=X.layers.mask&-3;let ye=K.parent,Me=X.cameras;Q(X,ye);for(let ge=0;ge<Me.length;ge++)Q(Me[ge],ye);if(X.projectionMatrix.copy(L.projectionMatrix),X.projectionMatrixInverse.copy(L.projectionMatrixInverse),S===null&&K.isPerspectiveCamera)S={camera:K,fov:K.fov,zoom:K.zoom};F(K,X,ye)};function F(K,ae,me){if(me===null)K.matrix.copy(ae.matrixWorld);else K.matrix.copy(me.matrixWorld),K.matrix.invert(),K.matrix.multiply(ae.matrixWorld);if(K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse),K.isPerspectiveCamera)K.fov=Yi*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1}this.getCamera=function(){return X},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(K){if(o=K,d!==null)d.fixedFoveation=K;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=K},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(X)},this.getCameraTexture=function(K){return m[K]};let k=null;function J(K,ae){if(l=ae.getViewerPose(c||r),f=ae,l!==null){let me=l.views;if(u!==null)e.setRenderTargetFramebuffer(v,u.framebuffer),e.setRenderTarget(v);let ye=!1;if(me.length!==X.cameras.length)X.cameras.length=0,ye=!0;for(let H=0;H<me.length;H++){let z=me[H],Y=null;if(u!==null)Y=u.getViewport(z);else{let G=h.getViewSubImage(d,z);if(Y=G.viewport,H===0)e.setRenderTargetTextures(v,G.colorTexture,G.depthStencilTexture),e.setRenderTarget(v)}let D=N[H];if(D===void 0)D=new Vt,D.layers.enable(H),D.viewport=new bt,N[H]=D;if(D.matrix.fromArray(z.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(z.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(Y.x,Y.y,Y.width,Y.height),H===0)X.matrix.copy(D.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale);if(ye===!0)X.cameras.push(D)}let Me=i.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let H=h.getDepthInformation(me[0]);if(H&&H.isValid&&H.texture)x.init(H,i.renderState)}if(Me&&Me.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let H=0;H<me.length;H++){let z=me[H].camera;if(z){let Y=m[z];if(!Y)Y=new go,m[z]=Y;let D=h.getCameraImage(z);Y.sourceTexture=D}}}}for(let me=0;me<_.length;me++){let ye=T[me],Me=_[me];if(ye!==null&&Me!==void 0)Me.update(ye,ae,c||r)}if(k)k(K,ae);if(ae.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:ae});f=null}let re=new vf;re.setAnimationLoop(J),this.setAnimationLoop=function(K){k=K},this.dispose=function(){}}}var Kx=new Ye,Of=new $e;Of.set(-1,0,0,0,1,0,0,0,1);function Jx(e,t){function n(m,p){if(m.matrixAutoUpdate===!0)m.updateMatrix();p.value.copy(m.matrix)}function i(m,p){if(p.color.getRGB(m.fogColor.value,Hl(e)),p.isFog)m.fogNear.value=p.near,m.fogFar.value=p.far;else if(p.isFogExp2)m.fogDensity.value=p.density}function s(m,p,y,v,_){if(p.isNodeMaterial)p.uniformsNeedUpdate=!1;else if(p.isMeshBasicMaterial)r(m,p);else if(p.isMeshLambertMaterial){if(r(m,p),p.envMap)m.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshToonMaterial)r(m,p),d(m,p);else if(p.isMeshPhongMaterial){if(r(m,p),h(m,p),p.envMap)m.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshStandardMaterial){if(r(m,p),u(m,p),p.isMeshPhysicalMaterial)f(m,p,_)}else if(p.isMeshMatcapMaterial)r(m,p),g(m,p);else if(p.isMeshDepthMaterial)r(m,p);else if(p.isMeshDistanceMaterial)r(m,p),x(m,p);else if(p.isMeshNormalMaterial)r(m,p);else if(p.isLineBasicMaterial){if(a(m,p),p.isLineDashedMaterial)o(m,p)}else if(p.isPointsMaterial)c(m,p,y,v);else if(p.isSpriteMaterial)l(m,p);else if(p.isShadowMaterial)m.color.value.copy(p.color),m.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(m,p){if(m.opacity.value=p.opacity,p.color)m.diffuse.value.copy(p.color);if(p.emissive)m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)m.map.value=p.map,n(p.map,m.mapTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.bumpMap){if(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$t)m.bumpScale.value*=-1}if(p.normalMap){if(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$t)m.normalScale.value.negate()}if(p.displacementMap)m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias;if(p.emissiveMap)m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform);if(p.specularMap)m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest;let y=t.get(p),{envMap:v,envMapRotation:_}=y;if(v){if(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(Of);m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio}if(p.lightMap)m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform);if(p.aoMap)m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform)}function a(m,p){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map)m.map.value=p.map,n(p.map,m.mapTransform)}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,v){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map)m.map.value=p.map,n(p.map,m.uvTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest}function l(m,p){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map)m.map.value=p.map,n(p.map,m.mapTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){if(p.gradientMap)m.gradientMap.value=p.gradientMap}function u(m,p){if(m.metalness.value=p.metalness,p.metalnessMap)m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=p.roughness,p.roughnessMap)m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform);if(p.envMap)m.envMapIntensity.value=p.envMapIntensity}function f(m,p,y){if(m.ior.value=p.ior,p.diffuseRoughness>0){if(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap)m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(p.sheen>0){if(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform);if(p.sheenRoughnessMap)m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform);if(p.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$t)m.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)m.dispersion.value=p.dispersion;if(p.retroreflectivity>0)m.retroreflectivity.value=p.retroreflectivity;if(p.iridescence>0){if(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap)m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform);if(p.iridescenceThicknessMap)m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(p.transmission>0){if(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap)m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=p.thickness,p.thicknessMap)m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap)m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform);if(p.specularIntensityMap)m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform)}function g(m,p){if(p.matcap)m.matcap.value=p.matcap}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Yx(e,t,n,i){let s={},r={};function a(y,v){let _=v.program;i.uniformBlockBinding(y,_,s[y.id])}function o(y,v){let _=s[y.id];if(_===void 0)g(y),_=c(y),s[y.id]=_,y.addEventListener("dispose",m);let T=v.program;i.updateUBOMapping(y,T);let w=t.render.frame;if(r[y.id]!==w)l(y),r[y.id]=w}function c(y){let v=e.createBuffer(),{__size:_,usage:T}=y;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,_,T),e.bindBuffer(e.UNIFORM_BUFFER,null),v}function l(y){let v=s[y.id],{uniforms:_,__cache:T}=y;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let w=0,b=_.length;w<b;w++){let S=_[w];if(Array.isArray(S))for(let L=0,q=S.length;L<q;L++)h(S[L],w,L,T);else h(S,w,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(y,v,_,T){if(u(y,v,_,T)===!0){let{__offset:w,value:b}=y;if(Array.isArray(b)){let S=0;for(let L=0;L<b.length;L++){let q=b[L],N=x(q,!0);d(q,y.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,y.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,w,y.__data)}}function d(y,v,_){if(typeof y==="number"||typeof y==="boolean")v[_]=y;else if(y.isMatrix3)v[_]=y.elements[0],v[_+1]=y.elements[1],v[_+2]=y.elements[2],v[_+3]=0,v[_+4]=y.elements[3],v[_+5]=y.elements[4],v[_+6]=y.elements[5],v[_+7]=0,v[_+8]=y.elements[6],v[_+9]=y.elements[7],v[_+10]=y.elements[8],v[_+11]=0;else if(ArrayBuffer.isView(y))v.set(y.subarray(0,v.length-_),_);else y.toArray(v,_)}function u(y,v,_,T){let w=y.value,b=v+"_"+_;if(Array.isArray(w)){if(T[b]===void 0)T[b]=[];let S=T[b],L=!1;for(let q=0;q<w.length;q++)if(f(w[q],S,q)===!0)L=!0;return L}return f(w,T,b)}function f(y,v,_){if(v[_]===void 0){if(typeof y==="number"||typeof y==="boolean")v[_]=y;else if(ArrayBuffer.isView(y))v[_]=y.slice();else v[_]=y.clone();return!0}else{let T=v[_];if(typeof y==="number"||typeof y==="boolean"){if(T!==y)return v[_]=y,!0}else if(ArrayBuffer.isView(y))return!0;else if(T.equals(y)===!1)return T.copy(y),!0}return!1}function g(y){let v=y.uniforms,_=0,T=16;for(let b=0,S=v.length;b<S;b++){let L=Array.isArray(v[b])?v[b]:[v[b]];for(let q=0,N=L.length;q<N;q++){let X=L[q],U=Array.isArray(X.value)?X.value:[X.value],E=Array.isArray(v[b])||Array.isArray(X.value),V=_;for(let R=0,Q=U.length;R<Q;R++){let F=U[R],k=x(F,E),J=_%T,re=J%k.boundary,K=J+re;if(_+=re,K!==0&&T-K<k.storage)_+=T-K;if(R===0)V=_;_+=k.storage}let C=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new C((_-V)/Float32Array.BYTES_PER_ELEMENT),X.__offset=V}}let w=_%T;if(w>0)_+=T-w;return y.__size=_,y.__cache={},this}function x(y,v){let _={boundary:0,storage:0};if(typeof y==="number"||typeof y==="boolean")_.boundary=4,_.storage=4;else if(y.isVector2)_.boundary=8,_.storage=8;else if(y.isVector3||y.isColor)_.boundary=16,_.storage=12;else if(y.isVector4)_.boundary=16,_.storage=16;else if(y.isMatrix3)_.boundary=16,_.storage=48;else if(y.isMatrix4)_.boundary=16,_.storage=64;else if(y.isTexture)He("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(y))_.boundary=16,_.storage=y.byteLength;else He("WebGLRenderer: Unsupported uniform value type.",y);if(v===!0)_.boundary=16,_.storage=Math.ceil(_.storage/16)*16;return _}function m(y){let v=y.target;v.removeEventListener("dispose",m),e.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)e.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var Zx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qn=null;function $x(){if(qn===null)qn=new Or(Zx,16,16,ts,Hn),qn.name="DFG_LUT",qn.minFilter=Qt,qn.magFilter=Qt,qn.wrapS=ks,qn.wrapT=ks,qn.generateMipmaps=!1,qn.needsUpdate=!0;return qn}class oh{constructor(e={}){let{canvas:t=Ld(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Ln}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let g=u,x=new Set([Wc,Hc,Gc]),m=new Set([Ln,Ai,Ir,es,kc,zc]),p=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},_=null,T=null,w=[],b=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,q=!1,N=null,X=null,U=null,E=null;this._outputColorSpace=Ei;let V=0,C=0,R=null,Q=-1,F=null,k=new bt,J=new bt,re=null,K=new We(0),ae=0,{width:me,height:ye}=t,Me=1,ge=null,qe=null,H=new bt(0,0,me,ye),z=new bt(0,0,me,ye),Y=!1,D=new oi,G=new co,j=!1,se=!1,ee=new Ye,Z=new O,ue=new bt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function be(){return R===null?Me:1}let I=n;function Ue(A,W){return t.getContext(A,W)}let Be,ct,Ae,rt,Ke,Ze,Ot,P,M,te,xe,pe,we,Ce,ce,de,Ee,B,he,le,Se,Te,Ie;try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${ku}`);if(t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",et,!1),I===null){if(I=Ue("webgl2",A),I===null)if(Ue("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(A){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",et,!1),Je("WebGLRenderer: "+A.message),A}function Xe(){if(Be=new l_(I),Be.init(),Se=new qx(I,Be),ct=new $b(I,Be,e,Se),Ae=new Wx(I,Be),ct.reversedDepthBuffer&&d)Ae.buffers.depth.setReversed(!0);X=I.createFramebuffer(),U=I.createFramebuffer(),E=I.createFramebuffer(),rt=new d_(I),Ke=new Cx,Ze=new Vx(I,Be,Ae,Ke,ct,Se,rt),Ot=new c_(L),P=new pg(I),Te=new Yb(I,P),M=new h_(I,P,rt,Te),te=new p_(I,M,P,Te,rt),B=new f_(I,ct,Ze),ce=new Qb(Ke),xe=new Rx(L,Ot,Be,ct,Te,ce),pe=new Jx(L,Ke),we=new Ix,Ce=new Ox(Be),Ee=new Jb(L,Ot,Ae,te,f,o),de=new Hx(L,te,ct),Ie=new Yx(I,rt,ct,Ae),he=new Zb(I,Be,rt),le=new u_(I,Be,rt),rt.programs=xe.programs,L.capabilities=ct,L.extensions=Be,L.properties=Ke,L.renderLists=we,L.shadowMap=de,L.state=Ae,L.info=rt}if(g!==Ln)S=new g_(g,t.width,t.height,a,i,s);let Ve=new Uf(L,I);this.xr=Ve,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=Be.get("WEBGL_lose_context");if(A)A.loseContext()},this.forceContextRestore=function(){let A=Be.get("WEBGL_lose_context");if(A)A.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(A){if(A===void 0)return;Me=A,this.setSize(me,ye,!1)},this.getSize=function(A){return A.set(me,ye)},this.setSize=function(A,W,oe=!0){if(Ve.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}if(me=A,ye=W,t.width=Math.floor(A*Me),t.height=Math.floor(W*Me),oe===!0)t.style.width=A+"px",t.style.height=W+"px";if(S!==null)S.setSize(t.width,t.height);this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(me*Me,ye*Me).floor()},this.setDrawingBufferSize=function(A,W,oe){me=A,ye=W,Me=oe,t.width=Math.floor(A*oe),t.height=Math.floor(W*oe),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(g===Ln){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(k)},this.getViewport=function(A){return A.copy(H)},this.setViewport=function(A,W,oe,ne){if(A.isVector4)H.set(A.x,A.y,A.z,A.w);else H.set(A,W,oe,ne);Ae.viewport(k.copy(H).multiplyScalar(be()).round())},this.getScissor=function(A){return A.copy(z)},this.setScissor=function(A,W,oe,ne){if(A.isVector4)z.set(A.x,A.y,A.z,A.w);else z.set(A,W,oe,ne);Ae.scissor(J.copy(z).multiplyScalar(be()).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(A){Ae.setScissorTest(Y=A)},this.setOpaqueSort=function(A){ge=A},this.setTransparentSort=function(A){qe=A},this.getClearColor=function(A){return A.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,oe=!0){let ne=0;if(A){let ie=!1;if(R!==null){let Pe=R.texture.format;ie=x.has(Pe)}if(ie){let Pe=R.texture.type,Oe=m.has(Pe),Re=Ee.getClearColor(),Fe=Ee.getClearAlpha(),{r:Ge,g:Qe,b:at}=Re;if(Oe)p[0]=Ge,p[1]=Qe,p[2]=at,p[3]=Fe,I.clearBufferuiv(I.COLOR,0,p);else y[0]=Ge,y[1]=Qe,y[2]=at,y[3]=Fe,I.clearBufferiv(I.COLOR,0,y)}else ne|=I.COLOR_BUFFER_BIT}if(W)ne|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(oe)ne|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(ne!==0)I.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",et,!1),Ee.dispose(),we.dispose(),Ce.dispose(),Ze.dispose(),Ke.dispose(),Ot.dispose(),te.dispose(),M.dispose(),Te.dispose(),Ie.dispose(),xe.dispose(),Ve.dispose(),Ve.removeEventListener("sessionstart",Fh),Ve.removeEventListener("sessionend",Uh),Gi.stop()};function De(A){A.preventDefault(),Sr("WebGLRenderer: Context Lost."),q=!0}function je(){Sr("WebGLRenderer: Context Restored."),q=!1;let A=rt.autoReset,W=de.enabled,oe=de.autoUpdate,ne=de.needsUpdate,ie=de.type;Xe(),rt.autoReset=A,de.enabled=W,de.autoUpdate=oe,de.needsUpdate=ne,de.type=ie}function et(A){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ne(A){let W=A.target;W.removeEventListener("dispose",Ne),mt(W)}function mt(A){Gt(A),Ke.remove(A)}function Gt(A){let W=Ke.get(A).programs;if(W!==void 0){if(W.forEach(function(oe){xe.releaseProgram(oe)}),A.isShaderMaterial)xe.releaseShaderCache(A)}}this.renderBufferDirect=function(A,W,oe,ne,ie,Pe){if(W===null)W=fe;let Oe=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Re=Up(A,W,oe,ne,ie);Ae.setMaterial(ne,Oe);let Fe=oe.index,Ge=1;if(ne.wireframe===!0){if(Fe=M.getWireframeAttribute(oe),Fe===void 0)return;Ge=2}let Qe=oe.drawRange,at=oe.attributes.position,ke=Qe.start*Ge,ot=(Qe.start+Qe.count)*Ge;if(Pe!==null)ke=Math.max(ke,Pe.start*Ge),ot=Math.min(ot,(Pe.start+Pe.count)*Ge);if(Fe!==null)ke=Math.max(ke,0),ot=Math.min(ot,Fe.count);else if(at!==void 0&&at!==null)ke=Math.max(ke,0),ot=Math.min(ot,at.count);let Nt=ot-ke;if(Nt<0||Nt===1/0)return;Te.setup(ie,ne,Re,oe,Fe);let yt,_t=he;if(Fe!==null)yt=P.get(Fe),_t=le,_t.setIndex(yt);if(ie.isMesh)if(ne.wireframe===!0)Ae.setLineWidth(ne.wireframeLinewidth*be()),_t.setMode(I.LINES);else _t.setMode(I.TRIANGLES);else if(ie.isLine){let Kt=ne.linewidth;if(Kt===void 0)Kt=1;if(Ae.setLineWidth(Kt*be()),ie.isLineSegments)_t.setMode(I.LINES);else if(ie.isLineLoop)_t.setMode(I.LINE_LOOP);else _t.setMode(I.LINE_STRIP)}else if(ie.isPoints)_t.setMode(I.POINTS);else if(ie.isSprite)_t.setMode(I.TRIANGLES);if(ie.isBatchedMesh)if(!Be.get("WEBGL_multi_draw")){let{_multiDrawStarts:Kt,_multiDrawCounts:ze,_multiDrawCount:sn}=ie,dt=Fe?P.get(Fe).bytesPerElement:1,Hi=Ke.get(ne).currentProgram.getUniforms();for(let Jt=0;Jt<sn;Jt++)Hi.setValue(I,"_gl_DrawID",Jt),_t.render(Kt[Jt]/dt,ze[Jt])}else _t.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else if(ie.isInstancedMesh)_t.renderInstances(ke,Nt,ie.count);else if(oe.isInstancedBufferGeometry){let Kt=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,ze=Math.min(oe.instanceCount,Kt);_t.renderInstances(ke,Nt,ze)}else _t.render(ke,Nt)};function $n(A,W,oe,ne){if(N!==null&&A.isNodeMaterial)N.setObject(ne,A);if(j===!0)ce.setState(A,oe,!1);if(A.transparent===!0&&A.side===Ut&&A.forceSinglePass===!1)A.side=$t,A.needsUpdate=!0,sr(A,W,ne),A.side=Ti,A.needsUpdate=!0,sr(A,W,ne),A.side=Ut;else sr(A,W,ne)}this.compile=function(A,W,oe=null){if(oe===null)oe=A;if(N!==null)N.renderStart(A,W,oe);if(T=Ce.get(oe),T.init(W),b.push(T),oe.traverseVisible(function(ie){if(ie.isLight&&ie.layers.test(W.layers)){if(T.pushLight(ie),ie.castShadow)T.pushShadow(ie)}}),A!==oe)A.traverseVisible(function(ie){if(ie.isLight&&ie.layers.test(W.layers)){if(T.pushLight(ie),ie.castShadow)T.pushShadow(ie)}});if(T.setupLights(),N!==null)N.updateLights(T.state.lightsArray);if(se=this.localClippingEnabled,j=ce.init(this.clippingPlanes,se),j===!0)ce.setGlobalState(this.clippingPlanes,W);if(N!==null)de.render(T.state.shadowsArray,oe,W);let ne=new Set;if(A.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Pe=ie.material;if(Pe)if(Array.isArray(Pe))for(let Oe=0;Oe<Pe.length;Oe++){let Re=Pe[Oe];$n(Re,oe,W,ie),ne.add(Re)}else $n(Pe,oe,W,ie),ne.add(Pe)}),T=b.pop(),N!==null)N.renderEnd();return ne},this.compileAsync=function(A,W,oe=null){let ne=this.compile(A,W,oe);return new Promise((ie)=>{function Pe(){if(ne.forEach(function(Oe){let Fe=Ke.get(Oe).currentProgram;if(Fe===void 0||Fe.isReady())ne.delete(Oe)}),ne.size===0){ie(A);return}setTimeout(Pe,10)}if(Be.get("KHR_parallel_shader_compile")!==null)Pe();else setTimeout(Pe,10)})};let Ko=null;function Np(A){if(Ko)Ko(A)}function Fh(){Gi.stop()}function Uh(){Gi.start()}let Gi=new vf;if(Gi.setAnimationLoop(Np),typeof self<"u")Gi.setContext(self);this.setAnimationLoop=function(A){Ko=A,Ve.setAnimationLoop(A),A===null?Gi.stop():Gi.start()},Ve.addEventListener("sessionstart",Fh),Ve.addEventListener("sessionend",Uh),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;if(N!==null)N.renderStart(A,W);let oe=Ve.enabled===!0&&Ve.isPresenting===!0,ne=S!==null&&(R===null||oe)&&S.begin(L,R);if(A.matrixWorldAutoUpdate===!0)A.updateMatrixWorld();if(W.parent===null&&W.matrixWorldAutoUpdate===!0)W.updateMatrixWorld();if(Ve.enabled===!0&&Ve.isPresenting===!0&&(S===null||S.isCompositing()===!1)){if(Ve.cameraAutoUpdate===!0)Ve.updateCamera(W);W=Ve.getCamera()}if(A.isScene===!0)A.onBeforeRender(L,A,W,R);if(T=Ce.get(A,b.length),T.init(W),T.state.textureUnits=Ze.getTextureUnits(),b.push(T),ee.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera)G.setFromArrayCamera(W);else D.setFromProjectionMatrix(ee,Rl,W.reversedDepth);if(se=this.localClippingEnabled,j=ce.init(this.clippingPlanes,se),_=we.get(A,w.length),_.init(),w.push(_),this.info.render.frame++,Ve.enabled===!0&&Ve.isPresenting===!0){let Oe=L.xr.getDepthSensingMesh();if(Oe!==null)Jo(Oe,W,-1/0,L.sortObjects)}if(Jo(A,W,0,L.sortObjects),_.finish(),N!==null)N.updateLights(T.state.lightsArray);if(L.sortObjects===!0)_.sort(ge,qe);if(_e=Ve.enabled===!1||Ve.isPresenting===!1||Ve.hasDepthSensing()===!1,_e)Ee.addToRenderList(_,A);if(this.info.autoReset===!0)this.info.reset();if(j===!0)ce.beginShadows();let ie=T.state.shadowsArray;if(de.render(ie,A,W),j===!0)ce.endShadows();if((ne&&S.hasRenderPass())===!1){let Oe=_.opaque,Re=_.transmissive;if(T.setupLights(),W.isArrayCamera){let Fe=W.cameras;if(Re.length>0)for(let Ge=0,Qe=Fe.length;Ge<Qe;Ge++){let at=Fe[Ge];Bh(Oe,Re,A,at)}if(_e)Ee.render(A);for(let Ge=0,Qe=Fe.length;Ge<Qe;Ge++){let at=Fe[Ge];Oh(_,A,at,at.viewport)}}else{if(Re.length>0)Bh(Oe,Re,A,W);if(_e)Ee.render(A);Oh(_,A,W)}}if(R!==null&&C===0)Ze.updateMultisampleRenderTarget(R),Ze.updateRenderTargetMipmap(R);if(ne)S.end(L);if(A.isScene===!0)A.onAfterRender(L,A,W);if(Te.resetDefaultState(),Q=-1,F=null,b.pop(),b.length>0){if(T=b[b.length-1],Ze.setTextureUnits(T.state.textureUnits),j===!0)ce.setGlobalState(L.clippingPlanes,T.state.camera)}else T=null;if(w.pop(),w.length>0)_=w[w.length-1];else _=null;if(N!==null)N.renderEnd()};function Jo(A,W,oe,ne){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)oe=A.renderOrder;else if(A.isLOD){if(A.autoUpdate===!0)A.update(W)}else if(A.isLight){if(T.pushLight(A),A.castShadow)T.pushShadow(A)}else if(A.isSprite){let Oe=W.isArrayCamera?G:D;if(!A.frustumCulled||A.intersectsFrustum(Oe)){if(ne)ue.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ee);let Re=te.update(A),Fe=A.material;if(Fe.visible)_.push(A,Re,Fe,oe,ue.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){let Oe=W.isArrayCamera?G:D;if(!A.frustumCulled||A.intersectsFrustum(Oe)){let Re=te.update(A),Fe=A.material;if(ne){if(A.boundingSphere!==void 0){if(A.boundingSphere===null)A.computeBoundingSphere();ue.copy(A.boundingSphere.center)}else{if(Re.boundingSphere===null)Re.computeBoundingSphere();ue.copy(Re.boundingSphere.center)}ue.applyMatrix4(A.matrixWorld).applyMatrix4(ee)}if(Array.isArray(Fe)){let Ge=Re.groups;for(let Qe=0,at=Ge.length;Qe<at;Qe++){let ke=Ge[Qe],ot=Fe[ke.materialIndex];if(ot&&ot.visible)_.push(A,Re,ot,oe,ue.z,ke,W)}}else if(Fe.visible)_.push(A,Re,Fe,oe,ue.z,null,W)}}}let Pe=A.children;for(let Oe=0,Re=Pe.length;Oe<Re;Oe++)Jo(Pe[Oe],W,oe,ne)}function Oh(A,W,oe,ne){let{opaque:ie,transmissive:Pe,transparent:Oe}=A;if(T.setupLightsView(oe),j===!0)ce.setGlobalState(L.clippingPlanes,oe);if(ne)Ae.viewport(k.copy(ne));if(ie.length>0)ca(ie,W,oe);if(Pe.length>0)ca(Pe,W,oe);if(Oe.length>0)ca(Oe,W,oe);Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Bh(A,W,oe,ne){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ne.id]===void 0){let ke=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ne.id]=new bn(1,1,{generateMipmaps:!0,type:ke?Hn:Ln,minFilter:In,samples:Math.max(4,ct.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let Pe=T.state.transmissionRenderTarget[ne.id],Oe=ne.viewport||k;Pe.setSize(Oe.z*L.transmissionResolutionScale,Oe.w*L.transmissionResolutionScale);let Re=L.getRenderTarget(),Fe=L.getActiveCubeFace(),Ge=L.getActiveMipmapLevel();if(L.setRenderTarget(Pe),L.getClearColor(K),ae=L.getClearAlpha(),ae<1)L.setClearColor(16777215,.5);if(L.clear(),_e)Ee.render(oe);let Qe=L.toneMapping;L.toneMapping=Gn;let at=ne.viewport;if(ne.viewport!==void 0)ne.viewport=void 0;if(T.setupLightsView(ne),j===!0)ce.setGlobalState(L.clippingPlanes,ne);if(ca(A,oe,ne),Ze.updateMultisampleRenderTarget(Pe),Ze.updateRenderTargetMipmap(Pe),Be.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let ot=0,Nt=W.length;ot<Nt;ot++){let yt=W[ot],{object:_t,geometry:Kt,material:ze,group:sn}=yt;if(ze.side===Ut&&_t.layers.test(ne.layers)){let dt=ze.side;ze.side=$t,ze.needsUpdate=!0,kh(_t,oe,ne,Kt,ze,sn),ze.side=dt,ze.needsUpdate=!0,ke=!0}}if(ke===!0)Ze.updateMultisampleRenderTarget(Pe),Ze.updateRenderTargetMipmap(Pe)}if(L.setRenderTarget(Re,Fe,Ge),L.setClearColor(K,ae),at!==void 0)ne.viewport=at;L.toneMapping=Qe}function ca(A,W,oe){let ne=W.isScene===!0?W.overrideMaterial:null;for(let ie=0,Pe=A.length;ie<Pe;ie++){let Oe=A[ie],{object:Re,geometry:Fe,group:Ge}=Oe,Qe=Oe.material;if(Qe.allowOverride===!0&&ne!==null)Qe=ne;if(Re.layers.test(oe.layers))kh(Re,W,oe,Fe,Qe,Ge)}}function kh(A,W,oe,ne,ie,Pe){if(N!==null&&ie.isNodeMaterial)N.setObject(A,ie);if(A.onBeforeRender(L,W,oe,ne,ie,Pe),A.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ie.onBeforeRender(L,W,oe,ne,A,Pe),ie.transparent===!0&&ie.side===Ut&&ie.forceSinglePass===!1)ie.side=$t,ie.needsUpdate=!0,L.renderBufferDirect(oe,W,ne,ie,A,Pe),ie.side=Ti,ie.needsUpdate=!0,L.renderBufferDirect(oe,W,ne,ie,A,Pe),ie.side=Ut;else L.renderBufferDirect(oe,W,ne,ie,A,Pe);A.onAfterRender(L,W,oe,ne,ie,Pe)}function zh(A){let W=0;for(let oe of A)if(oe.texture!==null)W++;return W}function sr(A,W,oe){if(W.isScene!==!0)W=fe;let ne=Ke.get(A),ie=T.state.lights,Pe=T.state.shadowsArray,Oe=ie.state.version,Re=xe.getParameters(A,ie.state,Pe,W,oe,T.state.lightProbeGridArray),Fe=xe.getProgramCacheKey(Re),Ge=ne.programs;ne.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,ne.fog=W.fog;let Qe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;if(ne.envMap=Ot.get(A.envMap||ne.environment,Qe),ne.envMapRotation=ne.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Ge===void 0)A.addEventListener("dispose",Ne),Ge=new Map,ne.programs=Ge,ne.programVariants=new Map;let at=Ge.get(Fe);if(at!==void 0){if(ne.currentProgram===at&&ne.lightsStateVersion===Oe)return Hh(A,Re),at}else{if(Re.uniforms=xe.getUniforms(A),N!==null&&A.isNodeMaterial)N.build(A,oe,Re);A.onBeforeCompile(Re,L),at=xe.acquireProgram(Re,Fe),Ge.set(Fe,at),ne.uniforms=Re.uniforms}let ke=ne.uniforms;if(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)ke.clippingPlanes=ce.uniform;if(Hh(A,Re),ne.needsLights=Bp(A),ne.lightsStateVersion=Oe,ne.needsLights)ke.ambientLightColor.value=ie.state.ambient,ke.lightProbe.value=ie.state.probe,ke.sunLights.value=ie.state.sun,ke.sunLightShadows.value=ie.state.sunShadow,ke.directionalLights.value=ie.state.directional,ke.directionalLightShadows.value=ie.state.directionalShadow,ke.spotLights.value=ie.state.spot,ke.spotLightShadows.value=ie.state.spotShadow,ke.rectAreaLights.value=ie.state.rectArea,ke.ltc_1.value=ie.state.rectAreaLTC1,ke.ltc_2.value=ie.state.rectAreaLTC2,ke.pointLights.value=ie.state.point,ke.pointLightShadows.value=ie.state.pointShadow,ke.hemisphereLights.value=ie.state.hemi,ke.sunShadowMatrix.value=ie.state.sunShadowMatrix,ke.sunShadowCascade.value=ie.state.sunShadowCascade,ke.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,ke.spotLightMatrix.value=ie.state.spotLightMatrix,ke.spotLightMap.value=ie.state.spotLightMap,ke.pointShadowMatrix.value=ie.state.pointShadowMatrix;return ne.numLightProbeGrids=zh(T.state.lightProbeGridArray),ne.currentProgram=at,ne.uniformsList=null,at}function Fp(A,W,oe,ne,ie){let Pe=Ke.get(A),Oe=Pe.currentProgram.id+","+ne+","+ie,Re=Pe.programVariants.get(Oe);if(Re===void 0)Re=sr(A,W,oe),Pe.programVariants.set(Oe,Re);else Pe.currentProgram=Re,Pe.uniformsList=null,Pe.outputColorSpace=ne,Pe.toneMapping=ie;return Re}function Gh(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=$r.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function Hh(A,W){let oe=Ke.get(A);oe.outputColorSpace=W.outputColorSpace,oe.batching=W.batching,oe.batchingColor=W.batchingColor,oe.instancing=W.instancing,oe.instancingColor=W.instancingColor,oe.instancingMorph=W.instancingMorph,oe.skinning=W.skinning,oe.morphTargets=W.morphTargets,oe.morphNormals=W.morphNormals,oe.morphColors=W.morphColors,oe.morphTargetsCount=W.morphTargetsCount,oe.numClippingPlanes=W.numClippingPlanes,oe.numIntersection=W.numClipIntersection,oe.vertexAlphas=W.vertexAlphas,oe.vertexTangents=W.vertexTangents,oe.toneMapping=W.toneMapping}function Up(A,W,oe,ne,ie){if(W.isScene!==!0)W=fe;Ze.resetTextureUnits();let Pe=W.fog,Oe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?W.environment:null,Re=R===null?L.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:it.workingColorSpace,Fe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Ge=Ot.get(ne.envMap||Oe,Fe),Qe=ne.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,at=!!oe.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),ke=!!oe.morphAttributes.position,ot=!!oe.morphAttributes.normal,Nt=!!oe.morphAttributes.color,yt=Gn;if(ne.toneMapped){if(R===null||R.isXRRenderTarget===!0)yt=L.toneMapping}let _t=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Kt=_t!==void 0?_t.length:0,ze=Ke.get(ne),sn=T.state.lights;if(j===!0){if(se===!0||A!==F){let Et=A===F&&ne.id===Q;ce.setState(ne,A,Et)}}let dt=!1,Hi=!1;if(ne.version===ze.__version){if(ze.needsLights&&ze.lightsStateVersion!==sn.state.version)dt=!0;else if(ie.isBatchedMesh&&ze.batching===!1)dt=!0;else if(!ie.isBatchedMesh&&ze.batching===!0)dt=!0;else if(ie.isBatchedMesh&&ze.batchingColor===!0&&ie._colorsTexture===null)dt=!0;else if(ie.isBatchedMesh&&ze.batchingColor===!1&&ie._colorsTexture!==null)dt=!0;else if(ie.isInstancedMesh&&ze.instancing===!1)dt=!0;else if(!ie.isInstancedMesh&&ze.instancing===!0)dt=!0;else if(ie.isSkinnedMesh&&ze.skinning===!1)dt=!0;else if(!ie.isSkinnedMesh&&ze.skinning===!0)dt=!0;else if(ie.isInstancedMesh&&ze.instancingColor===!0&&ie.instanceColor===null)dt=!0;else if(ie.isInstancedMesh&&ze.instancingColor===!1&&ie.instanceColor!==null)dt=!0;else if(ie.isInstancedMesh&&ze.instancingMorph===!0&&ie.morphTexture===null)dt=!0;else if(ie.isInstancedMesh&&ze.instancingMorph===!1&&ie.morphTexture!==null)dt=!0;else if(ze.envMap!==Ge)dt=!0;else if(ne.fog===!0&&ze.fog!==Pe)dt=!0;else if(ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ce.numPlanes||ze.numIntersection!==ce.numIntersection))dt=!0;else if(ze.vertexAlphas!==Qe)dt=!0;else if(ze.vertexTangents!==at)dt=!0;else if(ze.morphTargets!==ke)dt=!0;else if(ze.morphNormals!==ot)dt=!0;else if(ze.morphColors!==Nt)dt=!0;else if(ze.morphTargetsCount!==Kt)dt=!0;else if(ze.numLightProbeGrids!==zh(T.state.lightProbeGridArray))dt=!0;else if(ze.outputColorSpace!==Re||ze.toneMapping!==yt)Hi=!0}else dt=!0,ze.__version=ne.version;let Jt=ze.currentProgram;if(dt===!0||Hi===!0){if(Jt=Hi===!0?Fp(ne,W,ie,Re,yt):sr(ne,W,ie),N&&ne.isNodeMaterial)N.onUpdateProgram(ne,Jt,ze)}let la=!1,mi=!1,Wi=!1,lt=Jt.getUniforms(),Xt=ze.uniforms;if(Ae.useProgram(Jt.program))la=!0,mi=!0,Wi=!0;if(ne.id!==Q)Q=ne.id,mi=!0;if(la||F!==A){if(Ae.buffers.depth.getReversed()&&A.reversedDepth!==!0)A._reversedDepth=!0,A.updateProjectionMatrix();lt.setValue(I,"projectionMatrix",A.projectionMatrix),lt.setValue(I,"viewMatrix",A.matrixWorldInverse);let Ht=lt.map.cameraPosition;if(Ht!==void 0)Ht.setValue(I,Z.setFromMatrixPosition(A.matrixWorld));if(ct.logarithmicDepthBuffer)lt.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2));if(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)lt.setValue(I,"isOrthographic",A.isOrthographicCamera===!0);if(F!==A)F=A,mi=!0,Wi=!0}if(ze.needsLights){if(sn.state.sunShadowMap.length>0)lt.setValue(I,"sunShadowMap",sn.state.sunShadowMap,Ze);if(sn.state.directionalShadowMap.length>0)lt.setValue(I,"directionalShadowMap",sn.state.directionalShadowMap,Ze);if(sn.state.spotShadowMap.length>0)lt.setValue(I,"spotShadowMap",sn.state.spotShadowMap,Ze);if(sn.state.pointShadowMap.length>0)lt.setValue(I,"pointShadowMap",sn.state.pointShadowMap,Ze)}if(ie.isSkinnedMesh){lt.setOptional(I,ie,"bindMatrix"),lt.setOptional(I,ie,"bindMatrixInverse");let Et=ie.skeleton;if(Et){if(Et.boneTexture===null)Et.computeBoneTexture();lt.setValue(I,"boneTexture",Et.boneTexture,Ze)}}if(ie.isBatchedMesh){if(lt.setOptional(I,ie,"batchingTexture"),lt.setValue(I,"batchingTexture",ie._matricesTexture,Ze),lt.setOptional(I,ie,"batchingIdTexture"),lt.setValue(I,"batchingIdTexture",ie._indirectTexture,Ze),lt.setOptional(I,ie,"batchingColorTexture"),ie._colorsTexture!==null)lt.setValue(I,"batchingColorTexture",ie._colorsTexture,Ze)}let An=oe.morphAttributes;if(An.position!==void 0||An.normal!==void 0||An.color!==void 0)B.update(ie,oe,Jt);if(mi||ze.receiveShadow!==ie.receiveShadow)ze.receiveShadow=ie.receiveShadow,lt.setValue(I,"receiveShadow",ie.receiveShadow);if((ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&W.environment!==null)Xt.envMapIntensity.value=W.environmentIntensity;if(Xt.dfgLUT!==void 0)Xt.dfgLUT.value=$x();if(mi){if(lt.setValue(I,"toneMappingExposure",L.toneMappingExposure),ze.needsLights)Op(Xt,Wi);if(Pe&&ne.fog===!0)pe.refreshFogUniforms(Xt,Pe);if(pe.refreshMaterialUniforms(Xt,ne,Me,ye,T.state.transmissionRenderTarget[A.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Et=v,Ht=0;for(let Qn of T.state.lightProbeGridArray){if(Qn.texture===null)continue;Et.textures[Ht]=Qn.texture,Et.min[Ht]=Qn.boundingBox.min,Et.max[Ht]=Qn.boundingBox.max,Et.resolution[Ht]=Qn.resolution,Ht++}for(let Qn in Et)Et[Qn].length=Ht;Xt.probesSH.value=Et.textures,Xt.probesMin.value=Et.min,Xt.probesMax.value=Et.max,Xt.probesResolution.value=Et.resolution}$r.upload(I,Gh(ze),Xt,Ze)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0)$r.upload(I,Gh(ze),Xt,Ze),ne.uniformsNeedUpdate=!1;if(ne.isSpriteMaterial)lt.setValue(I,"center",ie.center);if(lt.setValue(I,"modelViewMatrix",ie.modelViewMatrix),lt.setValue(I,"normalMatrix",ie.normalMatrix),lt.setValue(I,"modelMatrix",ie.matrixWorld),ne.uniformsGroups!==void 0){let Et=ne.uniformsGroups;for(let Ht=0,Qn=Et.length;Ht<Qn;Ht++){let Vh=Et[Ht];Ie.update(Vh,Jt),Ie.bind(Vh,Jt)}}return Jt}function Op(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function Bp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,W,oe){let ne=Ke.get(A);if(ne.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1)ne.__useRenderToTexture=!1;Ke.get(A.texture).__webglTexture=W,Ke.get(A.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:oe,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){let oe=Ke.get(A);oe.__webglFramebuffer=W,oe.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,oe=0){R=A,V=W,C=oe;let ne=null,ie=!1,Pe=!1;if(A){let Re=Ke.get(A);if(Re.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(I.FRAMEBUFFER,Re.__webglFramebuffer),k.copy(A.viewport),J.copy(A.scissor),re=A.scissorTest,Ae.viewport(k),Ae.scissor(J),Ae.setScissorTest(re),Q=-1;return}else if(Re.__webglFramebuffer===void 0)Ze.setupRenderTarget(A);else if(Re.__hasExternalTextures)Ze.rebindTextures(A,Ke.get(A.texture).__webglTexture,Ke.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Qe=A.depthTexture;if(Re.__boundDepthTexture!==Qe){if(Qe!==null&&Ke.has(Qe)&&(A.width!==Qe.image.width||A.height!==Qe.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(A)}}let Fe=A.texture;if(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)Pe=!0;let Ge=Ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget){if(Array.isArray(Ge[W]))ne=Ge[W][oe];else ne=Ge[W];ie=!0}else if(A.samples>0&&Ze.useMultisampledRTT(A)===!1)ne=Ke.get(A).__webglMultisampledFramebuffer;else if(Array.isArray(Ge))ne=Ge[oe];else ne=Ge;k.copy(A.viewport),J.copy(A.scissor),re=A.scissorTest}else k.copy(H).multiplyScalar(Me).floor(),J.copy(z).multiplyScalar(Me).floor(),re=Y;if(oe!==0)ne=X;if(Ae.bindFramebuffer(I.FRAMEBUFFER,ne))Ae.drawBuffers(A,ne);if(Ae.viewport(k),Ae.scissor(J),Ae.setScissorTest(re),ie){let Re=Ke.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+W,Re.__webglTexture,oe)}else if(Pe){let Re=W;for(let Fe=0;Fe<A.textures.length;Fe++){let Ge=Ke.get(A.textures[Fe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Fe,Ge.__webglTexture,oe,Re)}}else if(A!==null&&oe!==0){let Re=Ke.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Re.__webglTexture,oe)}Q=-1};function Wh(A){let W=Ke.get(A);if(W.__readFormat!==A.format||W.__readType!==A.type)W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=ct.textureFormatReadable(A.format),W.__typeReadable=ct.textureTypeReadable(A.type);return W}if(this.readRenderTargetPixels=function(A,W,oe,ne,ie,Pe,Oe,Re=0){if(!(A&&A.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0){if(Fe=Fe[Oe],Array.isArray(Fe))Fe=Fe[0]}if(Fe){Ae.bindFramebuffer(I.FRAMEBUFFER,Fe);try{let Ge=A.textures[Re],{format:Qe,type:at}=Ge;if(A.textures.length>1)I.readBuffer(I.COLOR_ATTACHMENT0+Re);let ke=Wh(Ge);if(ke.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(W>=0&&W<=A.width-ne&&(oe>=0&&oe<=A.height-ie))I.readPixels(W,oe,ne,ie,Se.convert(Qe),Se.convert(at),Pe)}finally{let Ge=R!==null?Ke.get(R).__webglFramebuffer:null;Ae.bindFramebuffer(I.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,W,oe,ne,ie,Pe,Oe,Re=0){if(!(A&&A.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0){if(Fe=Fe[Oe],Array.isArray(Fe))Fe=Fe[0]}if(Fe)if(W>=0&&W<=A.width-ne&&(oe>=0&&oe<=A.height-ie)){Ae.bindFramebuffer(I.FRAMEBUFFER,Fe);let Ge=A.textures[Re],{format:Qe,type:at}=Ge;if(A.textures.length>1)I.readBuffer(I.COLOR_ATTACHMENT0+Re);let ke=Wh(Ge);if(ke.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ot),I.bufferData(I.PIXEL_PACK_BUFFER,Pe.byteLength,I.STREAM_READ),I.readPixels(W,oe,ne,ie,Se.convert(Qe),Se.convert(at),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let Nt=R!==null?Ke.get(R).__webglFramebuffer:null;Ae.bindFramebuffer(I.FRAMEBUFFER,Nt);let yt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Nd(I,yt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ot),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Pe),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(ot),I.deleteSync(yt),Pe}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,oe=0){let ne=Math.pow(2,-oe),ie=Math.floor(A.image.width*ne),Pe=Math.floor(A.image.height*ne),Oe=W!==null?W.x:0,Re=W!==null?W.y:0;Ze.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,oe,0,0,Oe,Re,ie,Pe),Ae.unbindTexture()},this.copyTextureToTexture=function(A,W,oe=null,ne=null,ie=0,Pe=0){let Oe,Re,Fe,Ge,Qe,at,ke,ot,Nt,yt=A.isCompressedTexture?A.mipmaps[Pe]:A.image;if(oe!==null)Oe=oe.max.x-oe.min.x,Re=oe.max.y-oe.min.y,Fe=oe.isBox3?oe.max.z-oe.min.z:1,Ge=oe.min.x,Qe=oe.min.y,at=oe.isBox3?oe.min.z:0;else{let lt=Math.pow(2,-ie);if(Oe=Math.floor(yt.width*lt),Re=Math.floor(yt.height*lt),A.isDataArrayTexture)Fe=yt.depth;else if(A.isData3DTexture)Fe=Math.floor(yt.depth*lt);else Fe=1;Ge=0,Qe=0,at=0}if(ne!==null)ke=ne.x,ot=ne.y,Nt=ne.z;else ke=0,ot=0,Nt=0;let _t=Se.convert(W.format),Kt=Se.convert(W.type),ze;if(W.isData3DTexture)Ze.setTexture3D(W,0),ze=I.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)Ze.setTexture2DArray(W,0),ze=I.TEXTURE_2D_ARRAY;else Ze.setTexture2D(W,0),ze=I.TEXTURE_2D;Ae.activeTexture(I.TEXTURE0),Ae.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,W.flipY),Ae.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Ae.pixelStorei(I.UNPACK_ALIGNMENT,W.unpackAlignment);let sn=Ae.getParameter(I.UNPACK_ROW_LENGTH),dt=Ae.getParameter(I.UNPACK_IMAGE_HEIGHT),Hi=Ae.getParameter(I.UNPACK_SKIP_PIXELS),Jt=Ae.getParameter(I.UNPACK_SKIP_ROWS),la=Ae.getParameter(I.UNPACK_SKIP_IMAGES);Ae.pixelStorei(I.UNPACK_ROW_LENGTH,yt.width),Ae.pixelStorei(I.UNPACK_IMAGE_HEIGHT,yt.height),Ae.pixelStorei(I.UNPACK_SKIP_PIXELS,Ge),Ae.pixelStorei(I.UNPACK_SKIP_ROWS,Qe),Ae.pixelStorei(I.UNPACK_SKIP_IMAGES,at);let mi=A.isDataArrayTexture||A.isData3DTexture,Wi=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){let lt=Ke.get(A),Xt=Ke.get(W),An=Ke.get(lt.__renderTarget),Et=Ke.get(Xt.__renderTarget);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,An.__webglFramebuffer),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Ht=0;Ht<Fe;Ht++){if(mi)I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ke.get(A).__webglTexture,ie,at+Ht),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ke.get(W).__webglTexture,Pe,Nt+Ht);I.blitFramebuffer(Ge,Qe,Ge+Oe,Qe+Re,ke,ot,ke+Oe,ot+Re,I.DEPTH_BUFFER_BIT,I.NEAREST)}Ae.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(ie!==0||A.isRenderTargetTexture||Ke.has(A)){let lt=Ke.get(A),Xt=Ke.get(W);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,U),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,E);for(let An=0;An<Fe;An++){if(mi)I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,lt.__webglTexture,ie,at+An);else I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,lt.__webglTexture,ie);if(Wi)I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Xt.__webglTexture,Pe,Nt+An);else I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Xt.__webglTexture,Pe);if(ie!==0)I.blitFramebuffer(Ge,Qe,Ge+Oe,Qe+Re,ke,ot,ke+Oe,ot+Re,I.COLOR_BUFFER_BIT,I.NEAREST);else if(Wi)I.copyTexSubImage3D(ze,Pe,ke,ot,Nt+An,Ge,Qe,Oe,Re);else I.copyTexSubImage2D(ze,Pe,ke,ot,Ge,Qe,Oe,Re)}Ae.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(Wi)if(A.isDataTexture||A.isData3DTexture)I.texSubImage3D(ze,Pe,ke,ot,Nt,Oe,Re,Fe,_t,Kt,yt.data);else if(W.isCompressedArrayTexture)I.compressedTexSubImage3D(ze,Pe,ke,ot,Nt,Oe,Re,Fe,_t,yt.data);else I.texSubImage3D(ze,Pe,ke,ot,Nt,Oe,Re,Fe,_t,Kt,yt);else if(A.isDataTexture)I.texSubImage2D(I.TEXTURE_2D,Pe,ke,ot,Oe,Re,_t,Kt,yt.data);else if(A.isCompressedTexture)I.compressedTexSubImage2D(I.TEXTURE_2D,Pe,ke,ot,yt.width,yt.height,_t,yt.data);else I.texSubImage2D(I.TEXTURE_2D,Pe,ke,ot,Oe,Re,_t,Kt,yt);if(Ae.pixelStorei(I.UNPACK_ROW_LENGTH,sn),Ae.pixelStorei(I.UNPACK_IMAGE_HEIGHT,dt),Ae.pixelStorei(I.UNPACK_SKIP_PIXELS,Hi),Ae.pixelStorei(I.UNPACK_SKIP_ROWS,Jt),Ae.pixelStorei(I.UNPACK_SKIP_IMAGES,la),Pe===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0)I.generateMipmap(ze);Ae.unbindTexture()},this.initRenderTarget=function(A){if(Ke.get(A).__webglFramebuffer===void 0)Ze.setupRenderTarget(A)},this.initTexture=function(A){if(A.isCubeTexture)Ze.setTextureCube(A,0);else if(A.isData3DTexture)Ze.setTexture3D(A,0);else if(A.isDataArrayTexture||A.isCompressedArrayTexture)Ze.setTexture2DArray(A,0);else Ze.setTexture2D(A,0);Ae.unbindTexture()},this.resetState=function(){V=0,C=0,R=null,Ae.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}function ch(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},o=e[0].morphTargetsRelative,c=new St;c.morphTargetsRelative=o;let l=0;for(let h=0;h<e.length;++h){let d=e[h],u=0,f=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;if(r[g]===void 0)r[g]=[];r[g].push(d.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==e[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;if(a[g]===void 0)a[g]=[];a[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(n)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,h),l+=g}}if(n){let h=0,d=[];for(let u=0;u<e.length;++u){let f=e[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=e[u].attributes.position.count}c.setIndex(d)}for(let h in r){let d=Bf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)continue;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);let g=Bf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Bf(e){let t,n,i,s=-1,r=0;for(let l=0;l<e.length;++l){let h=e[l];if(t===void 0)t=h.array.constructor;if(t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0)n=h.itemSize;if(n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0)i=h.normalized;if(i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1)s=h.gpuType;if(s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*n}let a=new t(r),o=new Bt(a,n,i),c=0;for(let l=0;l<e.length;++l){let h=e[l];if(h.isInterleavedBufferAttribute){let d=c/n;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<n;g++){let x=h.getComponent(u,g);o.setComponent(u+d,g,x)}}else a.set(h.array,c);c+=h.count*n}if(s!==void 0)o.gpuType=s;return o}function lh(e,t){if(t===yl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===Hs||t===Lr){let n=e.getIndex();if(n===null){let r=[],a=e.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);e.setIndex(r),n=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}let i=n.count-2,s=[];if(t===Hs)for(let r=1;r<=i;r++)s.push(n.getX(0)),s.push(n.getX(r)),s.push(n.getX(r+1));else for(let r=0;r<i;r++)if(r%2===0)s.push(n.getX(r)),s.push(n.getX(r+1)),s.push(n.getX(r+2));else s.push(n.getX(r+2)),s.push(n.getX(r+1)),s.push(n.getX(r));if(s.length/3!==i)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");return e.setIndex(s),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}function kf(e){let t=new Map,n=new Map,i=e.clone();return zf(e,i,function(s,r){t.set(r,s),n.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=t.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return n.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function zf(e,t,n){n(e,t);for(let i=0;i<e.children.length;i++)zf(e.children[i],t.children[i],n)}class gh extends di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Kf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new sp(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new fh(t,st.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new fh(t,st.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new cp(t)})}load(e,t,n,i){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let c=Di.extractUrlBase(e);r=Di.resolveURL(c,this.path)}else r=Di.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){if(i)i(c);else console.error(c);s.manager.itemError(e),s.manager.itemEnd(e)},o=new Xr(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{s.parse(c,r,function(l){t(l),s.manager.itemEnd(e)},a)}catch(l){a(l)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){if(this.pluginCallbacks.indexOf(e)===-1)this.pluginCallbacks.push(e);return this}unregister(e){if(this.pluginCallbacks.indexOf(e)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1);return this}parse(e,t,n,i){let s,r={},a={},o=new TextDecoder;if(typeof e==="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===lp){try{r[st.KHR_BINARY_GLTF]=new hp(e)}catch(h){if(i)i(h);return}s=JSON.parse(r[st.KHR_BINARY_GLTF].content)}else s=JSON.parse(o.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){if(i)i(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new mp(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let l=0;l<this.pluginCallbacks.length;l++){let h=this.pluginCallbacks[l](c);if(!h.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");a[h.name]=h,r[h.name]=!0}if(s.extensionsUsed)for(let l=0;l<s.extensionsUsed.length;++l){let h=s.extensionsUsed[l],d=s.extensionsRequired||[];switch(h){case st.KHR_MATERIALS_UNLIT:r[h]=new Xf;break;case st.KHR_DRACO_MESH_COMPRESSION:r[h]=new up(s,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:r[h]=new dp;break;case st.KHR_MESH_QUANTIZATION:r[h]=new fp;break;default:if(d.indexOf(h)>=0&&a[h]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function Qx(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Ct(e,t,n){let i=e.json.materials[t];if(i.extensions&&i.extensions[n])return i.extensions[n];return null}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class qf{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];if(s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0)e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,o=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,l=new We(16777215);if(o.color!==void 0)l.setRGB(o.color[0],o.color[1],o.color[2],fn);let h=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new wo(l),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ao(l),c.distance=h;break;case"spot":c=new To(l),c.distance=h,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}if(c.position.set(0,0,0),jn(c,o),o.intensity!==void 0)c.intensity=o.intensity;return c.name=t.createUniqueName(o.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e!=="light")return;return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;if(a===void 0)return null;return this._loadLight(a).then(function(o){return n._getNodeRef(t.cache,a,o)})}}class Xf{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return Nn}extendParams(e,t,n){let i=[];e.color=new We(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],fn),e.opacity=r[3]}if(s.baseColorTexture!==void 0)i.push(n.assignTexture(e,"map",s.baseColorTexture,Ei))}return Promise.all(i)}}class jf{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();if(n.emissiveStrength!==void 0)t.emissiveIntensity=n.emissiveStrength;return Promise.resolve()}}class Kf{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0)t.clearcoat=n.clearcoatFactor;if(n.clearcoatTexture!==void 0)i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture));if(n.clearcoatRoughnessFactor!==void 0)t.clearcoatRoughness=n.clearcoatRoughnessFactor;if(n.clearcoatRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture));if(n.clearcoatNormalTexture!==void 0){if(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(s,s)}}return Promise.all(i)}}class Jf{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture));return Promise.all(i)}}class Yf{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();return t.dispersion=n.dispersion!==void 0?n.dispersion:0,Promise.resolve()}}class Zf{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.iridescenceFactor!==void 0)t.iridescence=n.iridescenceFactor;if(n.iridescenceTexture!==void 0)i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture));if(n.iridescenceIor!==void 0)t.iridescenceIOR=n.iridescenceIor;if(n.iridescenceThicknessMinimum!==void 0)t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum;if(n.iridescenceThicknessMaximum!==void 0)t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum;if(n.iridescenceThicknessTexture!==void 0)i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture));return Promise.all(i)}}class $f{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new We(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],fn)}if(n.sheenRoughnessFactor!==void 0)t.sheenRoughness=n.sheenRoughnessFactor;if(n.sheenColorTexture!==void 0)i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ei));if(n.sheenRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture));return Promise.all(i)}}class Qf{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.transmissionFactor!==void 0)t.transmission=n.transmissionFactor;if(n.transmissionTexture!==void 0)i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture));return Promise.all(i)}}class ep{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0)i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture));t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new We().setRGB(s[0],s[1],s[2],fn),Promise.all(i)}}class tp{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();if(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0)t.ior=1e3;return Promise.resolve()}}class np{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0)i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];if(t.specularColor=new We().setRGB(s[0],s[1],s[2],fn),n.specularColorTexture!==void 0)i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ei));return Promise.all(i)}}class ip{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0)i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture));return Promise.all(i)}}class sp{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.anisotropyStrength!==void 0)t.anisotropy=n.anisotropyStrength;if(n.anisotropyRotation!==void 0)t.anisotropyRotation=n.anisotropyRotation;if(n.anisotropyTexture!==void 0)i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture));return Promise.all(i)}}class rp{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],r=t.options.ktx2Loader;if(!r)if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return t.loadTextureImage(e,s.source,r)}}class ap{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],a=i.images[r.source],o=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);if(c!==null)o=c}return n.loadTextureImage(e,r.source,o)}}class op{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],a=i.images[r.source],o=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);if(c!==null)o=c}return n.loadTextureImage(e,r.source,o)}}class fh{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported)if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return s.then(function(a){let o=i.byteOffset||0,c=i.byteLength||0,{count:l,byteStride:h}=i,d=new Uint8Array(a,o,c);if(r.decodeGltfBufferAsync)return r.decodeGltfBufferAsync(l,h,d,i.mode,i.filter).then(function(u){return u.buffer});else return r.ready.then(function(){let u=new ArrayBuffer(l*h);return r.decodeGltfBuffer(new Uint8Array(u),l,h,d,i.mode,i.filter),u})})}else return null}}class cp{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==vn.TRIANGLES&&c.mode!==vn.TRIANGLE_STRIP&&c.mode!==vn.TRIANGLE_FAN&&c.mode!==void 0)return null;let r=n.extensions[this.name].attributes,a=[],o={};for(let c in r)a.push(this.parser.getDependency("accessor",r[c]).then((l)=>(o[c]=l,o[c])));if(a.length<1)return null;return a.push(this.parser.createNodeMesh(e)),Promise.all(a).then((c)=>{let l=c.pop(),h=l.isGroup?l.children:[l],d=c[0].count,u=[];for(let f of h){let g=new Ye,x=new O,m=new qt,p=new O(1,1,1),y=new qs(f.geometry,f.material,d);for(let _=0;_<d;_++){if(o.TRANSLATION)x.fromBufferAttribute(o.TRANSLATION,_);if(o.ROTATION)m.fromBufferAttribute(o.ROTATION,_);if(o.SCALE)p.fromBufferAttribute(o.SCALE,_);y.setMatrixAt(_,g.compose(x,m,p))}let v=null;for(let _ in o)if(_==="_COLOR_0"){let T=o[_];y.instanceColor=new Mi(T.array,T.itemSize,T.normalized)}else if(_!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"){if(v===null){let w=y.geometry;v=new St,v.name=w.name;for(let b in w.attributes)v.setAttribute(b,w.attributes[b]);for(let b in w.morphAttributes)v.morphAttributes[b]=w.morphAttributes[b];if(w.index!==null)v.setIndex(w.index);v.morphTargetsRelative=w.morphTargetsRelative;for(let b of w.groups)v.addGroup(b.start,b.count,b.materialIndex);if(w.boundingBox!==null)v.boundingBox=w.boundingBox.clone();if(w.boundingSphere!==null)v.boundingSphere=w.boundingSphere.clone();v.drawRange.start=w.drawRange.start,v.drawRange.count=w.drawRange.count,v.userData=Object.assign({},w.userData),y.geometry=v}let T=o[_];v.setAttribute(_,new Mi(T.array,T.itemSize,T.normalized))}gt.prototype.copy.call(y,f),this.parser.assignFinalMaterial(y),u.push(y)}if(l.isGroup)return l.clear(),l.add(...u),l;return u[0]})}}var lp="glTF",ta=12,Gf={JSON:1313821514,BIN:5130562};class hp{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ta),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==lp)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ta,s=new DataView(e,ta),r=0;while(r<i){let a=s.getUint32(r,!0);r+=4;let o=s.getUint32(r,!0);if(r+=4,o===Gf.JSON){let c=new Uint8Array(e,ta+r,a);this.content=n.decode(c)}else if(o===Gf.BIN){let c=ta+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class up{constructor(e,t){if(!t)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},o={},c={};for(let l in r){let h=ph[l]||l.toLowerCase();a[h]=r[l]}for(let l in e.attributes){let h=ph[l]||l.toLowerCase();if(r[l]!==void 0){let d=n.accessors[e.attributes[l]],u=$s[d.componentType];c[h]=u.name,o[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(l){return new Promise(function(h,d){i.decodeDracoFile(l,function(u){for(let f in u.attributes){let g=u.attributes[f],x=o[f];if(x!==void 0)g.normalized=x}h(u)},a,c,fn,d)})})}}class dp{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0)e.channel=t.texCoord;if(t.offset!==void 0)e.offset.fromArray(t.offset);if(t.rotation!==void 0)e.rotation=t.rotation;if(t.scale!==void 0)e.repeat.fromArray(t.scale);if(t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class fp{constructor(){this.name=st.KHR_MESH_QUANTIZATION}}class bh extends ui{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=a*2,c=a*3,l=i-t,h=(n-t)/l,d=h*h,u=d*h,f=e*c,g=f-c,x=-2*u+3*d,m=u-d,p=1-x,y=m-d+h;for(let v=0;v!==a;v++){let _=r[g+v+a],T=r[g+v+o]*l,w=r[f+v+a],b=r[f+v]*l;s[v]=p*_+y*T+x*w+m*b}return s}}var ev=new qt;class pp extends bh{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return ev.fromArray(s).normalize().toArray(s),s}}var vn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},$s={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hf={9728:Pn,9729:Qt,9984:Xa,9985:zs,9986:Qi,9987:In},Wf={33071:ks,33648:qa,10497:Bs},hh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ph={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ni={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},tv={CUBICSPLINE:void 0,LINEAR:Qa,STEP:vl},uh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function nv(e){if(e.DefaultMaterial===void 0)e.DefaultMaterial=new Ks({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ti});return e.DefaultMaterial}function as(e,t,n){for(let i in n.extensions)if(e[i]===void 0)t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=n.extensions[i]}function jn(e,t){if(t.extras!==void 0)if(typeof t.extras==="object")Object.assign(e.userData,t.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras)}function iv(e,t,n){let i=!1,s=!1,r=!1;for(let l=0,h=t.length;l<h;l++){let d=t[l];if(d.POSITION!==void 0)i=!0;if(d.NORMAL!==void 0)s=!0;if(d.COLOR_0!==void 0)r=!0;if(i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(e);let a=[],o=[],c=[];for(let l=0,h=t.length;l<h;l++){let d=t[l];if(i){let u=d.POSITION!==void 0?n.getDependency("accessor",d.POSITION):e.attributes.position;a.push(u)}if(s){let u=d.NORMAL!==void 0?n.getDependency("accessor",d.NORMAL):e.attributes.normal;o.push(u)}if(r){let u=d.COLOR_0!==void 0?n.getDependency("accessor",d.COLOR_0):e.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],u=l[2];if(i)e.morphAttributes.position=h;if(s)e.morphAttributes.normal=d;if(r)e.morphAttributes.color=u;return e.morphTargetsRelative=!0,e})}function sv(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,i=t.weights.length;n<i;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++)e.morphTargetDictionary[n[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function rv(e){let t,n=e.extensions&&e.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(n)t="draco:"+n.bufferView+":"+n.indices+":"+dh(n.attributes);else t=e.indices+":"+dh(e.attributes)+":"+e.mode;if(e.targets!==void 0)for(let i=0,s=e.targets.length;i<s;i++)t+=":"+dh(e.targets[i]);return t}function dh(e){let t="",n=Object.keys(e).sort();for(let i=0,s=n.length;i<s;i++)t+=n[i]+":"+e[n[i]]+";";return t}function mh(e){switch(e){case Int8Array:return .007874015748031496;case Uint8Array:return .00392156862745098;case Int16Array:return 3051850947599719e-20;case Uint16Array:return 15259021896696422e-21;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function av(e){if(e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0)return"image/webp";if(e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var ov=new Ye;class mp{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Qx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let o=a.match(/Version\/(\d+)/);i=n&&o?parseInt(o[1],10):-1,s=a.indexOf("Firefox")>-1,r=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||n&&i<17||s&&r<98)this.textureLoader=new Js(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);else this.textureLoader=new Eo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),this.options.withCredentials||this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return as(s,a,i),jn(a,i),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(a)})).then(function(){for(let o of a.scenes)o.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i].joints;for(let a=0,o=r.length;a<o;a++)e[r[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let r=e[i];if(r.mesh!==void 0){if(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0)n[r.mesh].isSkinnedMesh=!0}if(r.camera!==void 0)this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){if(t===void 0)return;if(e.refs[t]===void 0)e.refs[t]=e.uses[t]=0;e.refs[t]++}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(r,a)=>{let o=this.associations.get(r);if(o!=null)this.associations.set(a,o);for(let[c,l]of r.children.entries())s(l,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,r){n.load(Di.resolveURL(t.uri,i.path),s,void 0,function(){r(Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let r=hh[i.type],a=$s[i.componentType],o=i.normalized===!0,c=new a(i.count*r);return Promise.resolve(new Bt(c,r,o))}let s=[];if(i.bufferView!==void 0)s.push(this.getDependency("bufferView",i.bufferView));else s.push(null);if(i.sparse!==void 0)s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView));return Promise.all(s).then(function(r){let a=r[0],o=hh[i.type],c=$s[i.componentType],l=c.BYTES_PER_ELEMENT,h=l*o,d=i.byteOffset||0,u=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,f=i.normalized===!0,g,x;if(u&&u!==h){let m=Math.floor(d/u),p="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,y=t.cache.get(p);if(!y)g=new c(a,m*u,i.count*u/l),y=new Ws(g,u/l),t.cache.add(p,y);x=new Si(y,o,d%u/l,f)}else{if(a===null)g=new c(i.count*o);else g=new c(a,d,i.count*o);x=new Bt(g,o,f)}if(i.sparse!==void 0){let m=hh.SCALAR,p=$s[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,_=new p(r[1],y,i.sparse.count*m),T=new c(r[2],v,i.sparse.count*o);if(a!==null)x=new Bt(x.array.slice(),x.itemSize,x.normalized);x.normalized=!1;for(let w=0,b=_.length;w<b;w++){let S=_[w];if(x.setX(S,T[w*o]),o>=2)x.setY(S,T[w*o+1]);if(o>=3)x.setZ(S,T[w*o+2]);if(o>=4)x.setW(S,T[w*o+3]);if(o>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=f}return x})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s],a=this.textureLoader;if(r.uri){let o=n.manager.getHandler(r.uri);if(o!==null)a=o}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,r=s.textures[e],a=s.images[t],o=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,n).then(function(l){if(l.flipY=!1,l.name=r.name||a.name||"",l.name===""&&typeof a.uri==="string"&&a.uri.startsWith("data:image/")===!1)l.name=a.uri;let d=(s.samplers||{})[r.sampler]||{};return l.magFilter=Hf[d.magFilter]||Qt,l.minFilter=Hf[d.minFilter]||In,l.wrapS=Wf[d.wrapS]||Bs,l.wrapT=Wf[d.wrapT]||Bs,l.generateMipmaps=!l.isCompressedTexture&&l.minFilter!==Pn&&l.minFilter!==Qt,i.associations.set(l,{textures:e}),l}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then((d)=>d.clone());let r=i.images[e],a=self.URL||self.webkitURL,o=r.uri||"",c=!1,l;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(d){return new Promise(function(u,f){t.parse(d,u,f)})});else{if(r.bufferView!==void 0)o=n.getDependency("bufferView",r.bufferView).then(function(d){c=!0;let u=new Blob([d],{type:r.mimeType});return o=a.createObjectURL(u),o});else if(r.uri===void 0)throw Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");l=Promise.resolve(o).then(function(d){return new Promise(function(u,f){let g=u;if(t.isImageBitmapLoader===!0)g=function(x){let m=new Lt(x);m.needsUpdate=!0,u(m)};t.load(Di.resolveURL(d,s.path),g,void 0,f)})})}let h=l.then(function(d){if(c===!0)a.revokeObjectURL(o);return jn(d,r),d.userData.mimeType=r.mimeType||av(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0)r=r.clone(),r.channel=n.texCoord;if(s.extensions[st.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let o=s.associations.get(r);r=s.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),s.associations.set(r,o)}}if(i!==void 0)r.colorSpace=i;return e[t]=r,r})}assignFinalMaterial(e){let{geometry:t,material:n}=e,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,o=this.cache.get(a);if(!o)o=new zr,cn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(a,o);n=o}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,o=this.cache.get(a);if(!o)o=new kr,cn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(a,o);n=o}if(i||s||r){let a="ClonedMaterial:"+n.uuid+":";if(i)a+="derivative-tangents:";if(s)a+="vertex-colors:";if(r)a+="flat-shading:";let o=this.cache.get(a);if(!o){if(o=n.clone(),s)o.vertexColors=!0;if(r)o.flatShading=!0;if(i){if(o.normalScale)o.normalScale.y*=-1;if(o.clearcoatNormalScale)o.clearcoatNormalScale.y*=-1}this.cache.add(a,o),this.associations.set(o,this.associations.get(n))}n=o}e.material=n}getMaterialType(){return Ks}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],r,a={},o=s.extensions||{},c=[];if(o[st.KHR_MATERIALS_UNLIT]){let h=i[st.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),c.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new We(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],fn),a.opacity=d[3]}if(h.baseColorTexture!==void 0)c.push(t.assignTexture(a,"map",h.baseColorTexture,Ei));if(a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0)c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture));r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}if(s.doubleSided===!0)a.side=Ut;let l=s.alphaMode||uh.OPAQUE;if(l===uh.BLEND)a.transparent=!0,a.depthWrite=!1;else if(a.transparent=!1,l===uh.MASK)a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5;if(s.normalTexture!==void 0&&r!==Nn){if(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ve(1,1),s.normalTexture.scale!==void 0){let h=s.normalTexture.scale;a.normalScale.set(h,h)}}if(s.occlusionTexture!==void 0&&r!==Nn){if(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0)a.aoMapIntensity=s.occlusionTexture.strength}if(s.emissiveFactor!==void 0&&r!==Nn){let h=s.emissiveFactor;a.emissive=new We().setRGB(h[0],h[1],h[2],fn)}if(s.emissiveTexture!==void 0&&r!==Nn)c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Ei));return Promise.all(c).then(function(){let h=new r(a);if(s.name)h.name=s.name;if(jn(h,s),t.associations.set(h,{materials:e}),s.extensions)as(i,h,s);return h})}createUniqueName(e){let t=ut.sanitizeNodeName(e||"");if(t in this.nodeNamesUsed)return t+"_"+ ++this.nodeNamesUsed[t];else return this.nodeNamesUsed[t]=0,t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(o){return Vf(o,a,t)})}let r=[];for(let a=0,o=e.length;a<o;a++){let c=e[a],l=rv(c),h=i[l];if(h)r.push(h.promise);else{let d;if(c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION])d=s(c);else d=Vf(new St,c,t);if(c.mode===vn.TRIANGLE_STRIP)d=d.then((u)=>lh(u,Lr));else if(c.mode===vn.TRIANGLE_FAN)d=d.then((u)=>lh(u,Hs));i[l]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],r=s.primitives,a=[];for(let o=0,c=r.length;o<c;o++){let l=r[o].material===void 0?nv(this.cache):this.getDependency("material",r[o].material);a.push(l)}return a.push(t.loadGeometries(r)),Promise.all(a).then(async function(o){let c=o.slice(0,o.length-1),l=o[o.length-1],h=[];for(let u=0,f=l.length;u<f;u++){let g=l[u],x=r[u],m,p=c[u];if(x.mode===vn.TRIANGLES||x.mode===vn.TRIANGLE_STRIP||x.mode===vn.TRIANGLE_FAN||x.mode===void 0){let y=s.isSkinnedMesh===!0,v=g.hasAttribute("skinIndex")&&g.hasAttribute("skinWeight");if(y&&v===!1)console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.");if(m=y&&v?new oo(g,p):new vt(g,p),m.isSkinnedMesh===!0)m.normalizeSkinWeights()}else if(x.mode===vn.LINES)m=new lo(g,p);else if(x.mode===vn.LINE_STRIP)m=new Xs(g,p);else if(x.mode===vn.LINE_LOOP)m=new ho(g,p);else if(x.mode===vn.POINTS)m=new uo(g,p);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);if(Object.keys(m.geometry.morphAttributes).length>0)sv(m,s);if(m.name=t.createUniqueName(s.name||"mesh_"+e),jn(m,s),x.extensions)as(i,m,x);t.assignFinalMaterial(m),h.push(m)}for(let u=0,f=h.length;u<f;u++)t.associations.set(h[u],{meshes:e,primitives:u});if(h.length===1){if(s.extensions)as(i,h[0],s);return h[0]}let d=new It;if(s.extensions)as(i,d,s);t.associations.set(d,{meshes:e});for(let u=0,f=h.length;u<f;u++)d.add(h[u]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(n.type==="perspective")t=new Vt(pn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6);else if(n.type==="orthographic")t=new Ys(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar);if(n.name)t.name=this.createUniqueName(n.name);return jn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));if(t.inverseBindMatrices!==void 0)n.push(this.getDependency("accessor",t.inverseBindMatrices));else n.push(null);return Promise.all(n).then(function(i){let s=i.pop(),r=i,a=[],o=[];for(let c=0,l=r.length;c<l;c++){let h=r[c];if(h){a.push(h);let d=new Ye;if(s!==null)d.fromArray(s.array,c*16);o.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Br(a,o)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,r=[],a=[],o=[],c=[],l=[];for(let h=0,d=i.channels.length;h<d;h++){let u=i.channels[h],f=i.samplers[u.sampler],g=u.target,x=g.node,m=i.parameters!==void 0?i.parameters[f.input]:f.input,p=i.parameters!==void 0?i.parameters[f.output]:f.output;if(g.node===void 0)continue;r.push(this.getDependency("node",x)),a.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",p)),c.push(f),l.push(g)}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l)]).then(function(h){let d=h[0],u=h[1],f=h[2],g=h[3],x=h[4],m=[];for(let y=0,v=d.length;y<v;y++){let _=d[y],T=u[y],w=f[y],b=g[y],S=x[y];if(_===void 0)continue;if(_.updateMatrix)_.updateMatrix();let L=n._createAnimationTracks(_,T,w,b,S);if(L)for(let q=0;q<L.length;q++)m.push(L[q])}let p=new Ns(s,void 0,m);return jn(p,i),p})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];if(i.mesh===void 0)return null;return n.getDependency("mesh",i.mesh).then(function(s){let r=n._getNodeRef(n.meshCache,i.mesh,s);if(i.weights!==void 0)r.traverse(function(a){if(!a.isMesh)return;for(let o=0,c=i.weights.length;o<c;o++)a.morphTargetInfluences[o]=i.weights[o]});return r})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),r=[],a=i.children||[];for(let c=0,l=a.length;c<l;c++)r.push(n.getDependency("node",a[c]));let o=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),o]).then(function(c){let l=c[0],h=c[1],d=c[2];if(d!==null)l.traverse(function(u){if(!u.isSkinnedMesh)return;u.bind(d,ov)});for(let u=0,f=h.length;u<f;u++)l.add(h[u]);if(l.userData.pivot!==void 0&&h.length>0){let u=l.userData.pivot,f=h[0];l.pivot=new O().fromArray(u),l.position.x-=u[0],l.position.y-=u[1],l.position.z-=u[2],f.position.set(0,0,0),delete l.userData.pivot}return l})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],r=s.name?i.createUniqueName(s.name):"",a=[],o=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});if(o)a.push(o);if(s.camera!==void 0)a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)}));return i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let l;if(s.isBone===!0)l=new Ur;else if(c.length>1)l=new It;else if(c.length===1)l=c[0];else l=new gt;if(l!==c[0])for(let h=0,d=c.length;h<d;h++)l.add(c[h]);if(s.name)l.userData.name=s.name,l.name=r;if(jn(l,s),s.extensions)as(n,l,s);if(s.matrix!==void 0){let h=new Ye;h.fromArray(s.matrix),l.applyMatrix4(h)}else{if(s.translation!==void 0)l.position.fromArray(s.translation);if(s.rotation!==void 0)l.quaternion.fromArray(s.rotation);if(s.scale!==void 0)l.scale.fromArray(s.scale)}if(!i.associations.has(l))i.associations.set(l,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let h=i.associations.get(l);i.associations.set(l,{...h})}return i.associations.get(l).nodes=e,l}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new It;if(n.name)s.name=i.createUniqueName(n.name);if(jn(s,n),n.extensions)as(t,s,n);let r=n.nodes||[],a=[];for(let o=0,c=r.length;o<c;o++)a.push(i.getDependency("node",r[o]));return Promise.all(a).then(function(o){for(let l=0,h=o.length;l<h;l++){let d=o[l];if(d.parent!==null)s.add(kf(d));else s.add(d)}let c=(l)=>{let h=new Map;for(let[d,u]of i.associations)if(d instanceof cn||d instanceof Lt)h.set(d,u);return l.traverse((d)=>{let u=i.associations.get(d);if(u!=null)h.set(d,u)}),h};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let r=[],a=e.name?e.name:e.uuid,o=[];function c(u){if(u.morphTargetInfluences)o.push(u.name?u.name:u.uuid)}if(Ni[s.path]===Ni.weights){if(c(e),e.isGroup)e.children.forEach(c)}else o.push(a);let l;switch(Ni[s.path]){case Ni.weights:l=Pi;break;case Ni.rotation:l=Ii;break;case Ni.translation:case Ni.scale:l=rs;break;default:switch(n.itemSize){case 1:l=Pi;break;case 2:case 3:default:l=rs;break}break}let h=i.interpolation!==void 0?tv[i.interpolation]:Qa,d=this._getArrayFromAccessor(n);for(let u=0,f=o.length;u<f;u++){let g=new l(o[u]+"."+Ni[s.path],t.array,d,h);if(i.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(g);r.push(g)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=mh(t.constructor),i=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){return new(this instanceof Ii?pp:bh)(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function cv(e,t,n){let i=t.attributes,s=new _n;if(i.POSITION!==void 0){let o=n.json.accessors[i.POSITION],{min:c,max:l}=o;if(c!==void 0&&l!==void 0){if(s.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),o.normalized){let h=mh($s[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let o=new O,c=new O;for(let l=0,h=r.length;l<h;l++){let d=r[l];if(d.POSITION!==void 0){let u=n.json.accessors[d.POSITION],{min:f,max:g}=u;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){let x=mh($s[u.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}e.boundingBox=s;let a=new en;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,e.boundingSphere=a}function Vf(e,t,n){let i=t.attributes,s=[];function r(a,o){return n.getDependency("accessor",a).then(function(c){e.setAttribute(o,c)})}for(let a in i){let o=ph[a]||a.toLowerCase();if(o in e.attributes)continue;s.push(r(i[a],o))}if(t.indices!==void 0&&!e.index){let a=n.getDependency("accessor",t.indices).then(function(o){e.setIndex(o)});s.push(a)}if(it.workingColorSpace!==fn&&"COLOR_0"in i)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`);return jn(e,t),cv(e,t,n),Promise.all(s).then(function(){return t.targets!==void 0?iv(e,t.targets,n):e})}var gp=function(){var e="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",n=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=="object")return{supported:!1};var s=WebAssembly.validate(n)?o(t):o(e),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){var y=new Uint8Array(p.length);for(var v=0;v<p.length;++v){var _=p.charCodeAt(v);y[v]=_>96?_-97:_>64?_-39:_+4}var T=0;for(var v=0;v<p.length;++v)y[T++]=y[v]<60?i[y[v]]:(y[v]-60)*64+y[++v];return y.buffer.slice(0,T)}function c(p,y,v,_,T,w,b){var S=p.exports.sbrk,L=_+3&-4,q=S(L*T),N=S(w.length),X=new Uint8Array(p.exports.memory.buffer);X.set(w,N);var U=y(q,_,T,N,w.length);if(U==0&&b)b(q,L,T);if(v.set(X.subarray(q,q+_*T)),S(q-S(0)),U!=0)throw Error("Malformed buffer data: "+U)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(v){var _=v.data;y.pending-=_.count,y.requests[_.id][_.action](_.value),delete y.requests[_.id]},y}function g(p){var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),v=new Blob([y],{type:"text/javascript"}),_=URL.createObjectURL(v);for(var T=d.length;T<p;++T)d[T]=f(_);for(var T=p;T<d.length;++T)d[T].object.postMessage({});d.length=p,URL.revokeObjectURL(_)}function x(p,y,v,_,T){var w=d[0];for(var b=1;b<d.length;++b)if(d[b].pending<w.pending)w=d[b];return new Promise(function(S,L){var q=new Uint8Array(v),N=++u;w.pending+=p,w.requests[N]={resolve:S,reject:L},w.object.postMessage({id:N,count:p,size:y,source:q,mode:_,filter:T},[q.buffer])})}function m(p){var y=p.data;self.ready.then(function(v){if(!y.id)return self.close();try{var _=new Uint8Array(y.count*y.size);c(v,v.exports[y.mode],_,y.count,y.size,y.source,v.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:_},[_.buffer])}catch(T){self.postMessage({id:y.id,count:y.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,y,v,_,T){c(r,r.exports.meshopt_decodeVertexBuffer,p,y,v,_,r.exports[l[T]])},decodeIndexBuffer:function(p,y,v,_){c(r,r.exports.meshopt_decodeIndexBuffer,p,y,v,_)},decodeIndexSequence:function(p,y,v,_){c(r,r.exports.meshopt_decodeIndexSequence,p,y,v,_)},decodeGltfBuffer:function(p,y,v,_,T,w){c(r,r.exports[h[T]],p,y,v,_,r.exports[l[w]])},decodeGltfBufferAsync:function(p,y,v,_,T){if(d.length>0)return x(p,y,v,h[_],l[T]);return a.then(function(){var w=new Uint8Array(p*y);return c(r,r.exports[h[_]],w,p,y,v,r.exports[l[T]]),w})}}}();var lv=new gh().setMeshoptDecoder(gp),{PI:hv,sin:fi,cos:ia}=Math,Fi=(e,t,n)=>pn.smoothstep(n,e,t),bp=new O,an=(e)=>({value:e});function _p(e,t,n,i){let s={paint:an(e.map||null),relief:an(e.normalMap||null),glaze:an(e.roughnessMap||null),base:an(e.color.clone()),varnish:an(e.roughness??.7),scaleN:an(Math.abs(e.normalScale?.x??1)),hasMap:an(!!e.map),hasNormal:an(!!e.normalMap),hasORM:an(!!e.roughnessMap),emit:an(e.emissive.clone().multiplyScalar(e.emissiveIntensity)),blend:t,far:an(n),glow:i};return new Dt({side:Ut,uniforms:s,vertexColors:!0,vertexShader:`
 varying vec2 tc;varying vec3 dye,norm,point;
 void main(){
  tc=uv;dye=color.rgb;norm=normalize(normalMatrix*normal);
  point=(modelViewMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*vec4(point,1.);
 }`,fragmentShader:`
 uniform sampler2D paint,relief,glaze;
 uniform bool hasMap,hasNormal,hasORM,far;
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
  if(hasMap)color*=texture2D(paint,tc).rgb;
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
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`})}async function uv(e){let t=await fetch("./"+e+".glb.gz?v=6");if(!t.ok)throw Error(e+" "+t.status);let n=await t.arrayBuffer();if(new Uint8Array(n)[0]===31)n=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return lv.parseAsync(n,"")}var dv=an(0);async function xp(e,t){let n=await uv(e+(t?"-far":"")),i=n.scene,s=(d)=>i.getObjectByName(d),r=new Ro(i),a=an(1),o=an(0),c=new Set,l=new Map;for(let d of n.animations)r.clipAction(d).play();if(e==="budgie")s("CoinTrail").removeFromParent(),s("Courier").parent.position.set(0,0,0);if(e==="pony")i.position.set(43.14,10.06,-140.25),i.scale.setScalar(3.24);if(e==="sudoku")i.position.set(22,2.88,-116),i.scale.setScalar(5.967);let h=s("MissingFive");return i.traverse((d)=>{if(!d.isMesh)return;let u=d.material;for(let f of[u.map,u.normalMap,u.roughnessMap])if(f)f.anisotropy=4,c.add(f);if(d.parent===h){d.material=_p(u,a,t,o);return}if(!l.has(u))l.set(u,_p(u,a,t,dv));d.material=l.get(u)}),{root:i,find:s,mixer:r,glow:o,blend:a,textures:c}}function na(e,t,n,i,s,r,a=.48){let o=new Dt({transparent:!0,depthWrite:!1,uniforms:{density:an(a)},vertexShader:"varying vec2 p; void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p; uniform float density; void main(){float a=max(0.,1.-dot(p,p));gl_FragColor=vec4(.134,.087,.197,a*a*density);}"}),c=new vt(new hi(s,r),o);return c.rotation.x=-hv/2,c.position.set(t,n,i),e.add(c),c}function fv(e){let t=new It;e.add(t),t.position.set(43.14,10.06,-140.25),t.scale.setScalar(3.24),na(t,-.028,.105,0,1.46,.75,.49);for(let[l,h]of[[-.137,-.367],[.137,-.219],[.136,.236]])na(t,.016+l*ia(1.15)+h*fi(1.15),.106,h*ia(1.15)-l*fi(1.15),.361,.33,.79);na(t,0,-.002,0,2.7,2.71,.6);let n=new It;e.add(n),n.position.set(22,2.88,-116),n.scale.setScalar(5.967);for(let l of[-1,1])for(let h of[-.61,.75])na(n,l*1.36,.375,h,.67,.67,.72);let i=new ao(new Fr({color:16756007,transparent:!0,depthWrite:!1,blending:Rr})),s=document.createElement("canvas");s.width=s.height=64;let r=s.getContext("2d"),a=r.createRadialGradient(32,32,1,32,32,32);a.addColorStop(0,"#fff"),a.addColorStop(.42,"#ffffff6b"),a.addColorStop(1,"#ffffff00"),r.fillStyle=a,r.fillRect(0,0,64,64),i.material.map=new po(s),e.add(i);let o=i.clone();o.material=i.material.clone(),o.position.set(22,7.77,-115.28),o.scale.setScalar(4.44),e.add(o);let c=na(n,0,.683,.102,.456,.456,.68);return c.rotation.x+=.277,(l,h)=>{if(t.visible=l>1.3,n.visible=l>.88&&l<2.66,o.visible=i.visible=!!h&&n.visible,!i.visible)return;let d=h.find("MissingFive");d.localToWorld(bp.set(0,.039,0)),i.position.copy(bp),i.position.y-=.53,i.position.z-=.33;let u=d.position.y;i.scale.setScalar(5.8+u*2.35),i.material.opacity=.23+.127*h.glow.value,o.material.opacity=.49+.23*u,c.material.uniforms.density.value=.66-.42*u}}async function vp(e,t,n,i){let s=new It;n.add(s);let r=fv(t),a=new en(new O(22,5,-116),15),o=new en(new O(43.14,12.88,-140.25),5.6),c={budgie:!0,sudoku:!0,pony:!0},l={budgie:{},sudoku:{},pony:{}};function h(v,_,T){_.born=performance.now(),l[v][T?"far":"near"]=_,_.root.visible=!1,(v==="budgie"?s:t).add(_.root),i()}let u=window.innerWidth/window.innerHeight>.62?[["budgie",!1],["sudoku",!0],["pony",!0]]:[["budgie",!1]];await Promise.all(u.map(async([v,_])=>h(v,await xp(v,_),_)));let f=()=>new Promise((v)=>requestAnimationFrame(()=>"requestIdleCallback"in window?requestIdleCallback(v,{timeout:160}):setTimeout(v,16)));async function g(v){let _=[];v.traverse((T)=>{if(T.isMesh)_.push(T)});while(_.length){let T=new It,w=new Map;for(let b of _.splice(0,4)){let S=b.geometry;if(w.has(S))continue;w.set(S,S.drawRange.count),S.drawRange.count=0;let L=new vt(S,b.material);L.frustumCulled=!1,T.add(L)}t.add(T),i();try{await new Promise((b)=>requestAnimationFrame(b))}finally{t.remove(T);for(let[b,S]of w)b.drawRange.count=S}}}async function x(v,_){let T=await xp(v,_);await f(),await e.compileAsync(T.root,n,t);for(let w of T.textures){if(!_)await f();e.initTexture(w)}await g(T.root),h(v,T,_)}async function m(){await f(),await e.compileAsync(t,n);for(let[v,_]of[["sudoku",!0],["pony",!0],["budgie",!0],["sudoku",!1],["pony",!1]]){if(_&&l[v].far)continue;await f();try{await x(v,_)}catch(T){console.warn("Flight detail unavailable",v,T)}}}requestAnimationFrame(()=>requestAnimationFrame(m));function p(v,_,T,w){let b=l[v];if(!b.near)_=0;if(!b.far)_=1;if(b.near&&b.far){let S=b.near.born>b.far.born?b.near:b.far,L=Fi(0,320,performance.now()-S.born);if(_=S===b.near?_*L:1-(1-_)*L,L<1)requestAnimationFrame(i)}for(let S of[b.near,b.far]){if(!S)continue;if(S.root.visible=c[v]&&(S===b.near?_>0:_<1),S.root.visible)S.blend.value=_,S.mixer.setTime(T),w(S)}return _>0?b.near:b.far}function y(v,_,T,w,b,S,L,q){c.pony=q.intersectsSphere(o),c.sudoku=q.intersectsSphere(a);let N=1-Fi(.09,.56,v);p("budgie",Math.max(L,Fi(.39,.575,T)),_,(U)=>{let E=U.find("Courier"),V=U.find("Head"),C=U.find("Letter"),R=Fi(-.32,.81,ia(b));E.rotation.set(-.06-.231*R,.676*R,.015,"YXZ"),V.rotation.set(.16*R,-.578*R-.205*N+.082*fi(_*1.6),.155*R+.061*fi(_*1.87),"YXZ");let Q=fi(_*7.64)*(.094+.403*(.5+.5*ia(_*2.35))**2);for(let F of[-1,1])U.find(F===1?"WingR":"WingL").rotation.set(.153*R+.249*(1-R),-.518*R-.035*(1-R),-.085*R+F*(Q*(1-.59*N)-.285*N-.136*(1-R)),"YXZ");C.position.set(.209-w*(S?1.06:.48),-.29-w*.668,.733+w*1.26),C.rotation.set(-.21+.047*fi(_*3.25),.087-.21*w,-.117-.126*w+.028*fi(_*2.9)),C.scale.setScalar(.883+(S?.457:.654)*w)});let X=p("sudoku",1-Fi(.245,.43,Math.abs(v-2)),_,(U)=>{let E=U.find("MissingFive"),V=E.position.y;E.scale.setScalar(1+Fi(.02,.85,V)*.49),E.position.z=-(S?1.47:1.236)*Fi(.012,.843,V),U.glow.value=.68+.62*Math.exp(-V*4.8)+.12*fi(3*_)});p("pony",1-Fi(.25,.455,Math.abs(v-3)),_,(U)=>{for(let E of[-1,1]){let V=U.find("Ear"+E);V.rotation.z=-E*(.44+.29*fi(_*16)*Math.pow(.5+.5*ia(_*2+E),14))}}),r(v,c.sudoku?X:null)}return{courier:s,run:y}}var sa=new O;function yn(e,t,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;sa.copy(t),sa[i]=0,sa.normalize();let l=.5*a/(a+o),h=1-sa.angleTo(e)/c;if(Math.sign(sa[n])===1)return h*l;else return o/(a+o)+l+l*(1-h)}class Fo extends Vn{constructor(e=1,t=1,n=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new O,c=new O,l=new O(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,g=new O,x=.5/r;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(o.fromArray(h,m),c.copy(o),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[m+0]=l.x*Math.sign(o.x)+c.x*s,h[m+1]=l.y*Math.sign(o.y)+c.y*s,h[m+2]=l.z*Math.sign(o.z)+c.z*s,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/f)){case 0:g.set(1,0,0),u[p+0]=yn(g,c,"z","y",s,n),u[p+1]=1-yn(g,c,"y","z",s,t);break;case 1:g.set(-1,0,0),u[p+0]=1-yn(g,c,"z","y",s,n),u[p+1]=1-yn(g,c,"y","z",s,t);break;case 2:g.set(0,1,0),u[p+0]=1-yn(g,c,"x","z",s,e),u[p+1]=yn(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),u[p+0]=1-yn(g,c,"x","z",s,e),u[p+1]=1-yn(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),u[p+0]=1-yn(g,c,"x","y",s,e),u[p+1]=1-yn(g,c,"y","x",s,t);break;case 5:g.set(0,0,-1),u[p+0]=yn(g,c,"x","y",s,e),u[p+1]=1-yn(g,c,"y","x",s,t);break}}static fromJSON(e){return new Fo(e.width,e.height,e.depth,e.segments,e.radius)}}var{sin:Mt,cos:At,PI:Uo}=Math,Ui=2*Uo;function yp(e,t,n){let i=new It;e.add(i),i.position.set(0,4.34,-84);let s=new js([[0,-.116],[.573,-.116],[.601,-.144],[.638,-.167],[.706,-.151],[.732,-.104],[.732,.104],[.706,.151],[.638,.167],[.601,.144],[.573,.116],[0,.116]].map(([U,E])=>new ve(U,E)),48).rotateX(Uo/2),r=new Dt({vertexShader:`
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
 }`}),a=new qs(s,r,13),o=[];i.add(a);for(let U=0;U<13;U++){let E=U*Ui/13,V=new gt;V.position.set(3.84*At(E),3.84*Mt(E),-1.17*Mt(2*E)),o.push(V)}let c=[];for(let U=0;U<13;U++){let E=U*Ui/13,V=3.84*At(E),C=-84-1.17*Mt(E*2);for(let R=0;R<8;R++){let Q=.14+.46*(.5+.5*At(U*13+R*4.9));c.push(new hi(Q,.025+.016*(R%3)).rotateX(-Uo/2).translate(V+.27*Mt(R+U*4),-.131,C+.254*R))}}e.add(new vt(ch(c),new Nn({color:16768389,toneMapped:!1})));let l=new It,h=new It;e.add(l,h),l.position.set(43.14,10.06,-140.25),h.position.set(22,0,-116);let d=213,u=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,f=new Dt({vertexColors:!0,side:Ut,uniforms:{atlas:{value:t}},vertexShader:`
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
  }`}),g=[];function x(U,E){let V=U.attributes.position,C=U.attributes.normal,R=new Float32Array(V.count*3),Q=new We(E);for(let F=0;F<V.count;F++){let k=.66+.155*C.getZ(F)+.54*C.getY(F)-.25*C.getX(F);R[F*3]=Q.r*k,R[F*3+1]=Q.g*(.07+k*.88),R[F*3+2]=Q.b*(.35+k*.57)}U.setAttribute("color",new Bt(R,3)),g.push(U.index?U.toNonIndexed():U)}function m(U){let E=new vt(ch(g),f);U.add(E),g.length=0}let p=[15911062,16767143,16106897,16768688];function y(U,E,V,C,R,Q,F=0,k=.047){x(new Fo(U,E,V,1,k).rotateY(F).translate(C,R,Q),p[Math.floor(u()*4)])}for(let U=0;U<3;U++)for(let E=0;E<8;E++){let V=(E-3.5)*2.29;for(let C of[-1,1])y(2.269,.954,1.14,V,U*.97+.455,C*9.14),y(2.164,.954,.88,C*8.81,U*.97+.455,(E-3.5)*2.183,Uo/2)}x(new Vn(17.78,3.02,18.55).translate(0,1.36,0),12160360),m(h),x(new is(10.94,15.92,10.24,64).translate(0,-5.18,0),2446153);let v=[13889786,16770723,12248557,15135950,16773335];for(let U=0;U<3;U++)for(let E=0;E<31;E++){let V=Ui*(E+.491*U)/31,C=12.02+U*1.52+u()*.63,R=2.06+u()*.69,Q=4.16+u()*1.08,F=(u()-.5)*.064;n(Mt(V+F)*C,-2.36-U*3.47+u()*.65,At(V+F)*C,Q,R,v[(E+U*3)%5])}x(new is(10.98,10.98,.16,64).translate(0,-.081,0),15911315);for(let U=0;U<28;U++){let E=Ui*U/28;if(y(2.364,.59,.79,10.75*Mt(E),.13,10.75*At(E),E),y(2.373,.18,.91,10.75*Mt(E),.48,10.75*At(E),E),U%3===0)x(new is(.49,.53,1.31,18).translate(10.72*Mt(E),.646,10.72*At(E)),16768697)}m(l);let _=[],T=[],w=[],b=[];function S(U,E,V,C,R){for(let Q=0;Q<6;Q++){let F=R+Q*2.39,k=C*(.51+.61*u()),J=.303*k,re=_.length/3,K=Mt(F)*k,ae=At(F)*k,me=(.16+u()*.65)*k,ye=new We().lerpColors(new We(2316083),new We(12638277),.19+.57*u());L(U,E,V,ye.clone().multiplyScalar(.48)),L(U+K*.44+J*At(F),E+me*.51,V+ae*.44-J*Mt(F),ye),L(U+K,E+me,V+ae,ye.clone().multiplyScalar(.84)),L(U+K*.44-J*At(F),E+me*.51,V+ae*.44+J*Mt(F),ye),L(U+K*.51,E+me*.66+k*.12,V+ae*.51,ye.clone().multiplyScalar(1.48)),b.push(re,re+1,re+4,re+1,re+2,re+4,re+2,re+3,re+4,re+3,re,re+4)}}function L(U,E,V,C){_.push(U,E,V),T.push(C.r,C.g,C.b)}function q(U,E,V){let C=Math.ceil((V-E)*U*2.7),R=_.length/3,Q=[[-.48,-.02,.16],[-.48,.65,.38],[-.401,.837,.79],[0,.897,1.24],[.401,.837,.93],[.48,.65,.51],[.48,-.02,.13]];for(let F=0;F<=C;F++){let k=E+(V-E)*F/C;for(let[J,re,K]of Q)L(Mt(k)*(U+J),re,At(k)*(U+J),new We(7643425).multiplyScalar(K));if(F===0)continue;for(let J=0;J<6;J++){let re=R+F*7+J;w.push(re-7,re,re+1,re-7,re+1,re-6)}}for(let F of[E,V]){let k=U*Mt(F),J=U*At(F),re=new js(Q.slice(3).reverse().map(([K,ae])=>new ve(K,ae)),16);x(re.translate(k,0,J),7578406);for(let K=0;K<21;K++){let ae=K*2.399,me=.391*Math.sqrt(K/21);S(k+me*At(ae),.892-.14*me,J+me*Mt(ae),.137+.045*At(ae),ae)}for(let K=0;K<19;K++){let ae=K*2.399;S(k+.426*At(ae),.12+.74*u(),J+.426*Mt(ae),.219,ae)}}for(let F=0;F<Math.ceil((V-E)*U*113);F++){let k=E+u()*(V-E),J=u(),re=u()<.5?-1:1,K=U+re*Math.min(.467,J*1.1),ae=.923-Math.max(0,J-.232)*.22-Math.max(0,J-.49)*1.162,me=K*Mt(k),ye=K*At(k),Me=.111+u()*.143,ge=Mt(k)*re*Me*(1.18-J),qe=At(k)*re*Me*(1.18-J),H=At(k)*Me*.58,z=-Mt(k)*Me*.58,Y=-J*Me-.046,D=new We().lerpColors(new We(1923118),new We(12114486),.41+u()*.48-J*.65),G=_.length/3;L(me,ae,ye,D.clone().multiplyScalar(.52)),L(me+ge*.5+H,ae+.43*Y,ye+qe*.5+z,D),L(me+ge,ae+Y,ye+qe,D.clone().multiplyScalar(.65)),L(me+ge*.5-H,ae+.43*Y,ye+qe*.5-z,D),L(me+ge*.53+.044*Mt(k)*re,ae+.43*Y+.052,ye+qe*.53+.044*At(k)*re,D.clone().multiplyScalar(1.38)),b.push(G,G+1,G+4,G+1,G+2,G+4,G+2,G+3,G+4,G+3,G,G+4)}}for(let U=0;U<3;U++)for(let E=0;E<3;E++){let V=U*.84+E*Ui/3;q(4.33+2.227*U,V+.149,V+Ui/3-.148)}for(let U=0;U<27;U++){let E=1.62+u()*2.94,V=11.8+u()*1.7,C=u()*2.51,R=Mt(E)*V,Q=At(E)*V;n(R,C-.51,Q,3.04,1.46,v[U%5]);for(let F=0;F<19;F++){let k=F*2.399,J=u()*1.95;S(R+1.09*Mt(k)*Mt(J),C-.51+1.26*At(J),Q+1.09*At(k)*Mt(J),.39,k)}}for(let U=0;U<1170;U++){let E=u()*Ui,V=3.23+u()*6.97,C=V*Mt(E),R=V*At(E),Q=_.length/3,F=new We([14659203,16768936,16773079,12094064][U%4]),k=.016+u()*.099;L(C,.009,R,F),L(C+k,.011,R-.032,F),L(C+k*.39,.009,R+k*.73,F),b.push(Q,Q+1,Q+2)}m(l);let N=new St;N.setAttribute("position",new ht(_,3)),N.setAttribute("color",new ht(T,3)),N.setIndex([...w,...b]);let X=f.clone();return X.uniforms.atlas.value=t,X.uniforms.coverage={value:1},X.fragmentShader=`uniform float coverage;
`+X.fragmentShader.replace("void main(){",`void main(){
    if(coverage<1. && fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>coverage)discard;`),N.addGroup(0,w.length,0),N.addGroup(w.length,b.length,1),l.add(new vt(N,[f,X])),(U,E)=>{if(U<1.53)for(let V=0;V<13;V++){let C=V*Ui/13;o[V].rotation.set(-.34+.272*Mt(C*2.1+E*.67),.79*At(3*C+E*.43),C*.92),o[V].updateMatrix(),a.setMatrixAt(V,o[V].matrix)}if(U<1.53)a.instanceMatrix.needsUpdate=!0;X.uniforms.coverage.value=pn.smoothstep(U,2.185,2.335)*(1-pn.smoothstep(U,3.8,3.98)),N.setDrawRange(0,X.uniforms.coverage.value>0?w.length+b.length:w.length)}}var{sin:pt,cos:Tt,PI:ra,abs:os,pow:Sp,exp:Oi,max:cs,min:_h}=Math,pi=ra*2,Oo=(...e)=>new O(...e);function Mp(e,t){let n=new It;n.position.set(-11.2,16.9,-39),n.scale.setScalar(.18),n.rotation.y=.18,e.add(n);function i(a){let o=(C,R)=>a?C:R,c=[],l=[],h=[],d=new Dt({side:Ut,uniforms:{atlas:{value:t},amount:{value:0},detail:{value:+a}},vertexShader:`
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
  }`});function u(C){l.push((C>>16)/255,(C>>8&255)/255,(C&255)/255)}function f(C,R,Q,F,k=!0){let J=c.length/3,re=R+(k?0:1);for(let K=0;K<=Q;K++)for(let ae=0;ae<re;ae++){let me=ae/R,ye=K/Q;if(c.push(...F(me,ye,K)),u(typeof C==="function"?C(me,ye):C),K&&ae<R){let Me=J+(K-1)*re+ae,ge=J+(K-1)*re+(ae+1)%re;h.push(Me,ge,Me+re,Me+re,ge,ge+re)}}}function g(C,R,Q,F){f(C,Q,R.length-1,(k,J,re)=>{let K=k*pi,[ae,me,ye,Me=0,ge=0]=R[re];return F?F(K,ae,me,ye,Me,ge,J):[ge+pt(K)*me,ae,Me+Tt(K)*ye]})}function x(C,R,Q,F,k,J,re,K=0,ae=o(18,9)){f(C,ae,Math.ceil(ae*.56),(me,ye)=>{let Me=(ye-.5)*ra,ge=k*pt(me*pi)*Tt(Me),qe=J*pt(Me);return[R+ge*Tt(K)-qe*pt(K),Q+ge*pt(K)+qe*Tt(K),F+re*Tt(me*pi)*Tt(Me)]})}function m(C,R,Q,F=o(12,5),k=o(9,5),J=1){let re=new Hr(R.map((ye)=>Oo(...ye))),K=re.getPoints(F),ae=Oo(0,0,1),me=K.map((ye,Me)=>{let ge=re.getTangent(Me/F),qe=Oo().crossVectors(ae,ge).normalize();ae=Oo().crossVectors(ge,qe).normalize();let H=Me/F*(Q.length-1),z=Math.floor(H);return[qe,ae,typeof Q==="number"?Q:pn.lerp(Q[z],Q[_h(Q.length-1,z+1)],H-z)]});f(C,k,F,(ye,Me,ge)=>{let[qe,H,z]=me[ge];return K[ge].clone().addScaledVector(qe,z*Tt(pi*ye)).addScaledVector(H,z*J*pt(pi*ye)).toArray()})}function p(C,R,Q,F,k=.045){let J=new Vr(new Wr(R.map((K)=>new ve(...K))),{depth:F,bevelThickness:k,bevelSize:k,bevelSegments:o(2,1)}),re=J.attributes.position;for(let K=0;K<re.count;K++)h.push(c.length/3),c.push(re.getX(K),re.getY(K),re.getZ(K)+Q),u(C);J.dispose()}let y=10267067,v=11517386,_=6781589,T=2437961,w=3754084;g(8950438,[[-40,34,32],[-37,34,32],[-36.9,30,29],[-33,30,29],[-32,26,25],[-31,18,18],[-28,17,17],[-4,12,12],[-3.4,11.9,11.9],[-3,9.1,9.1],[-.28,8.52,8.52],[0,8.43,8.43],[0,.01,.01]],o(84,42));for(let[C,R]of[[-37,34],[-33,30],[-31,19],[-4,12.12],[0,8.7]])g(12433074,[[C-.75,R-.28,R-.28],[C-.4,R,R],[C-.11,R,R],[C,R-.18,R-.18],[C,R-1.6,R-1.6]],o(72,36)),g(w,[[C-.9,R-.32,R-.32],[C-.75,R-.27,R-.27]],o(72,36));let S=[[-2.9,-2.81,.16,.41,.07,0,33],[-2.15,-2.35,.17,.5,.16,0,33],[-1.57,-1.62,.089,.37,-.08,0,33],[-1.28,-1.02,.108,.66,.07,0,33],[-.95,-.85,.095,.56,-.11,3,21],[-.81,-.32,.091,.78,.073,0,33],[-.36,-.16,.057,.58,-.021,12,33],[-.216,.066,.136,.91,.112,0,33],[.126,.12,.058,.61,-.089,0,15],[.395,.266,.1,.62,-.079,0,33],[.521,.94,.068,.73,-.016,10,33],[.913,1.05,.146,.65,-.065,0,21],[1.32,1.22,.058,.52,-.082,0,25],[1.65,1.56,.156,.52,.11,0,33],[2.28,2.1,.089,.41,-.09,0,33],[2.67,2.6,.141,.56,.07,0,33]],L=(C,R,Q)=>pn.smoothstep(Q,C,R);g(y,[[0,6.69,4.35],[1,6.7,4.33],[5,6.77,4.36],[9,6.81,4.4],[12,6.88,4.45],[14,6.92,4.47],[16,6.97,4.49],[18,6.98,4.49],[20,6.99,4.47],[22,6.95,4.37],[23,6.91,4.31],[24,6.87,4.26],[25,6.8,4.21],[26,6.68,4.15],[27,6.53,4.07],[28,6.34,3.98],[29,6.12,3.8],[30,5.88,3.75],[31,5.63,3.6],[32.6,5.37,3.38]],o(192,72),(C,R,Q,F)=>{let k=Sp(R/33,1.36),J=Oi(-(((R-14)/6.7)**2)),re=.12*Tt(5*C+.11*R)+.055*Tt(8*C+.034*R);for(let[ae,me,ye,Me,ge,qe,H]of S){let z=ae+(me-ae)*k+ge*J,Y=os(C-z-Math.round((C-z)/pi)*pi);if(Y>ye*4)continue;let D=(qe?L(qe-4,qe+5,R):1)*(H<33?1-L(H-5,H+4,R):1),G=Y/(ye*(1.15-.32*k));re+=Me*D*(.23*Oi(-G*G*.17)-1.12*Oi(-G*G))}re+=.57*J*Oi(-(((pt(C)+.38)/.36)**2));let K=R-23.55-os(pt(C))*8.43-1.42*pt(C);return re+=.41*Tt(K*1.39)*Oi(-((K/3.3)**2))*os(pt(2*C)),[pt(C)*(Q+re)+.115*J,R,Tt(C)*(F+re)]});for(let C of[-1,1])f((R,Q)=>Q>.95?w:y,o(80,34),o(20,9),(R,Q)=>{let F=pi*R,k=_h(1,Q*1.085),J=29.2+3.4*pt(F)-10*cs(0,-Tt(F))-1.16*Tt(3*F+.68),re=.52*Tt(5*F+1.85*k)+.31*Tt(9*F-1.42*k),K=(39.02+pt(F)*1.78)*(1-k)+J*k+.48*cs(0,(Q-.92)/.08),ae=pt(k*ra*.72),me=1-.145*cs(0,(Q-.92)/.08),ye=6.31+.82*(1-k)+pt(F)*(2.71+.5*ae+re)*me+1.44*cs(0,pt(F))*(1-k),Me=-.19+Tt(F)*(1.65+2.9*ae+re)*me;return[ye*C,K,Me]}),f((R,Q)=>Q>.95?w:y,o(42,22),o(16,7),(R,Q)=>{let F=pi*R,k=_h(1,Q*1.08),J=Sp(.5-.5*Tt(F),1.2),re=pt(14*k+1.6*J),K=1-.11*cs(0,(Q-.92)/.08),ae=5.1+4.12*k+(1.54+.34*re)*Tt(F)*K+.39*J,me=37.42+2.98*k-J*(4.78+.61*re)-.78*pt(k*ra)+.81*Tt(F)*K,ye=.31+(2.62+.77*pt(k*ra)+.39*re)*pt(F)*K;return[C*ae,me,ye]}),m(y,[[C*4.86,36,0],[C*8.15,38.04,.25],[C*10.56,40.5,.55],[C*11.87,43.25,1.07],[C*12.98,46.55,1.62]],[2.65,2.27,1.66,1.65,1.04],o(20,9),o(26,12));g(y,[[30.5,5.9,3.91],[31.05,6.05,4.13],[31.7,5.94,4.02],[33,5.91,3.92],[34.6,6.26,4.12],[35.3,6.5,4.28],[36.3,6.94,3.71],[37.51,7.53,3.03],[38.44,6.54,2.46],[38.62,2.39,2.13]],o(112,44),(C,R,Q,F)=>{let k=R-32.62-os(pt(C))*4.32,J=.165*Tt(C*12+.47*R)+.091*pt(C*21-.38*R);J+=.33*pt(k*2.15)*Oi(-((k/2.2)**2))*os(pt(C));let re=Oi(-(((R-35.23)/1.17)**2+((os(pt(C))-.44)/.28)**2));return[pt(C)*(Q+J),R-.81*Tt(C)**2*cs(0,R-37)/2-.67*pt(C)**2*cs(0,32-R),Tt(C)*(F+J+.97*re)]});for(let C of[-1,1])m(v,[[C*6.28,38.04,1.74],[C*4.86,36.99,2.94],[C*3.47,35.27,4.46],[C*2.07,33.15,3.98],[C*1.34,30.81,4.12]],[.05,.22,.33,.23,.04],o(20,8),o(10,6),.58);for(let[C,R,Q]of[[-1.06,.255,-.42],[-.31,.41,-.09],[.44,.21,.23],[.96,.28,.46]])m(v,[[C*.62,38.37,1.87],[C*.87,37.23,3.26],[C+Q*.68,35.6,4.37],[C+Q*.32,33.47,4.22],[C*.93,30.96+.12*Tt(C*2),4.37],[C*.93,30.93+.12*Tt(C*2),4.1]],[R*.32,R*.87,R*.96,R,R*1.14,R*.7],o(17,7),o(9,5),.72);g(y,[[37.42,2.25,2.05],[38.31,1.85,1.88],[39.8,1.66,1.56],[41.45,1.55,1.49]],o(32,14)),g(v,[[40.04,.47,.81,1.05],[40.17,1.08,1.49,.73],[40.59,1.56,1.72,.46],[41,1.71,1.86,.34],[41.81,1.97,1.98,.25],[42.15,2.045,2.01,.22],[42.56,2,1.94,.18],[42.91,2.02,2.02,.16],[43.86,2.04,1.97,.17],[44.58,1.72,1.79,.02],[45.14,.64,1,.04]],o(42,16),(C,R,Q,F,k)=>{let J=Q*pt(C),re=Oi(-(((os(J)-.85)/.61)**2+((R-42.53)/.36)**2));return[J,R,k+Tt(C)*(F-.255*re)+.11*pt(2*C)**2]}),x(_,0,43.04,-.96,2.26,2.35,1.88),x(y,0,42.6,-2.61,1.77,1.53,1.19),g(v,[[41.5,.19,.19,2.22],[41.65,.43,.43,2.38],[41.86,.34,.45,2.44],[42.41,.227,.28,2.24],[42.97,.27,.25,2.19],[43.23,.32,.11,2.01]],o(18,9)),m(y,[[-.76,41.01,2.073],[-.29,41.11,2.284],[0,41.06,2.29],[.29,41.11,2.284],[.76,41.01,2.073]],[.015,.145,.12,.145,.015]),m(v,[[-.74,41,2.1],[0,40.86,2.26],[.74,41,2.1]],[.015,.144,.015]),m(w,[[-.74,40.99,2.12],[-.24,41,2.39],[0,40.975,2.415],[.24,41,2.39],[.74,40.99,2.12]],[.02,.061,.061,.061,.02]);for(let C of[-1,1]){if(x(y,C*2.03,42.13,-.11,.282,.59,.395,-C*.13),x(y,C*.338,41.69,2.365,.218,.153,.213),a)x(w,C*.29,41.59,2.53,.115,.052,.093);if(x(_,C*.91,42.54,1.91,.73,.318,.24,.055*C),x(v,C*.91,42.48,1.97,.524,.196,.229,.035*C),x(w,C*.89,42.52,2.185,.177,.177,.056),a)x(T,C*.89,42.53,2.21,.082,.103,.059),x(16445913,C*.89+.04,42.59,2.262,.038,.038,.024,0,6),m(y,[[C*.34,42.41,2.07],[C*.91,42.28,2.13],[C*1.52,42.47,1.82]],[.028,.085,.044]);m(w,[[C*.31,42.47,2.1],[C*.78,42.67,2.17],[C*1.14,42.665,2.07],[C*1.58,42.5,1.73]],[.033,.079,.08,.019]),m(y,[[C*.135,42.91,2.18],[C*.91,43.029,2.075],[C*1.68,42.92,1.44]],[.126,.238,.068]);for(let R=0;R<3;R++)m(R===0?y:8557483,[[C*(.035+R*.57),44.03-.17*R,2.06-.18*R],[C*(.56+.51*R),44.71-.49*R,1.76-R*.225],[C*(1.71+R*.206),44.69-.62*R,.85-.05*R],[C*2.11,44.09-.695*R,-.69],[C*1.34,43.37-.636*R,-2.14],[C*.5,42.33-.47*R,-2.95]],[.12,.51,.51,.47,.42,.23],o(20,8),o(10,6));x(y,C*12.98,47.41,1.67,1.34,1.74,1.27)}for(let C=0;C<4;C++)m(v,[[-14.16,46.24+C*.62,1.71],[-13.86,46.34+C*.62,2.83],[-12.52,46.46+C*.62,3.04],[-12.16,46.55+C*.62,2.58]],[.27,.356,.318,.18]);m(_,[[-12.7,48.53,2.24],[-11.97,47.8,2.87],[-12.04,47.29,2.59]],[.31,.375,.235]),g(_,[[44.88,.05,.05,1.92,-13],[45.06,.81,.81,1.92,-13],[45.44,.86,.86,1.92,-13],[45.74,.61,.61,1.92,-13],[49,.65,.65,1.92,-13]],12),g(y,[[48.64,2.11,1.53,1.94,-13],[49.17,2.09,1.51,1.94,-13],[49.55,1.24,.98,1.94,-13],[49.58,.01,.01,1.94,-13]],12);for(let C of[-1,1])for(let R of[-1,1])f(C<0?7701918:12766166,1,2,(Q,F,k)=>[-13+C*Q*[1.05,.97,.002][k],[49.29,61.34,62][k],1.94+R*(1-Q)*[.56,.42,.001][k]],!1);let q=[[0,53.01],[1.44,52.95],[2.98,52.67],[4.32,52.17],[4.29,46.11],[4.17,45.21],[3.93,44.31],[3.42,43.37],[2.68,42.53],[1.53,41.71],[0,40.91]],N=[...q,...q.slice(1,-1).reverse().map(([C,R])=>[-C,R])],X=12.71;p(_,N.map(([C,R])=>[X+C,R]),2.43,.57,.17),p(v,N.map(([C,R])=>[X+.965*C,47+.974*(R-47)]),3.12,.134,.069);let U=43.025;for(let C of[-1,1]){let R=(Q,F=.16)=>m(T,Q.map(([k,J])=>[X+k*C,J,3.43]),F,Q.length*o(3,1),o(7,5),.69);R([[0,U],[.75,43.7],[.99,44.65],[.74,45.61],[.22,46.68],[0,47.84]]),R([[.89,44.69],[2.55,44.69]]),R([[2.55,44.55],[2.55,49.82]]),R([[2.55,49.62],[1.83,48.91],[1.48,48.11],[1.29,46.71],[1.81,46.48],[1.81,46.06],[1.48,45.82],[.52,45.56],[0,45.17]]),R([[1.72,46.05],[2.53,46.05]],.138)}m(T,[[X,U,3.43],[X,44.57,3.43],[X,45.19,3.43]],[.123,.164,.155]),p(T,[[X,46.37],[X-.166,47.35],[X-.234,49.73],[X,50.43],[X+.234,49.73],[X+.166,47.35]],3.342,.142,.019);let E=new St;E.setAttribute("position",new ht(c,3)),E.setAttribute("pigment",new ht(l,3)),E.setIndex(h),E.computeVertexNormals();let V=new vt(E,d);return n.add(V),V}let s=i(!1),r=i(!0);return(a)=>{let o=pn.smoothstep(a,.14,.212);s.visible=o<1,r.visible=o>0&&a<.78,s.material.uniforms.amount.value=r.material.uniforms.amount.value=o}}var{cos:Kn,sin:nn,PI:xh,abs:Tp}=Math,Bi=2*xh;function Ap(e,t,n){let i=312,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,r=(H,z)=>H+(z-H)*s(),a=(H)=>H[Math.floor(s()*H.length)],o=new Dt({side:Ut,uniforms:{atlas:{value:t},crown:{value:n}},vertexShader:`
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
 }`}),c=[],l=[],h=[],d=[],u=[];function f(){if(!u.length)return;let H=new St;for(let[Y,D,G]of[["position",l,3],["tint",h,4],["uv",d,2]])H.setAttribute(Y,new ht(D,G));H.setIndex(u);let z=new vt(H,o);H.computeBoundingBox(),H.boundingBox.expandByScalar(2.6),z.frustumCulled=!1,c.push(z),e.add(z),l=[],h=[],d=[],u=[]}function g(H,z,Y,D,G,j){l.push(H[0],H[1],-H[2]),d.push(G,j),h.push((z>>16)/255*Y,(z>>8&255)/255*(.89*Y+.1),(z&255)/255*(.61*Y+.404),D)}function x(H,z,Y,D,G,j=0,se=1,ee=se){let Z=l.length/3;g(H,G,ee,j,0,1),g(z,G,ee,j,1,1),g(Y,G,se,j,1,0),g(D,G,se,j,0,0),u.push(Z,Z+1,Z+2,Z,Z+2,Z+3)}function m(H,z,Y,D,G,j,se=0,ee=1){x([H-D/2,z,Y-G/2],[H+D/2,z,Y-G/2],[H+D/2,z,Y+G/2],[H-D/2,z,Y+G/2],j,se,ee)}function p(H,z,Y,D,G,j,se,ee=0,Z=1,ue=!0){let fe=H-D/2,_e=H+D/2,be=Y-j/2,I=Y+j/2,Ue=z+G;if(x([fe,z,be],[_e,z,be],[_e,Ue,be],[fe,Ue,be],se,ee,Z*.98,Z*.62),x([_e,z,be],[_e,z,I],[_e,Ue,I],[_e,Ue,be],se,ee,Z*1.14,Z*.8),x([fe,z,I],[fe,z,be],[fe,Ue,be],[fe,Ue,I],se,ee,Z*.72,Z*.51),x([_e,z,I],[fe,z,I],[fe,Ue,I],[_e,Ue,I],se,ee,Z*.8,Z*.62),ue)m(H,Ue,Y,D,j,se,ee==1?0:ee,Z*1.19)}function y(H,z,Y,D,G,j,se,ee=2,Z=.67){let ue=H-D/2,fe=H+D/2,_e=Y-j/2,be=Y+j/2,I=z+G,Ue=H-D*Z/2,Be=H+D*Z/2;x([ue,z,_e],[fe,z,_e],[Be,I,Y],[Ue,I,Y],se,ee,1.25,1),x([fe,z,_e],[fe,z,be],[Be,I,Y],[Be,I,Y],se,ee,1.45,1.12),x([ue,z,be],[ue,z,_e],[Ue,I,Y],[Ue,I,Y],se,ee,.86,.61),x([fe,z,be],[ue,z,be],[Ue,I,Y],[Be,I,Y],se,ee,.94,.66)}function v(H,z,Y,D,G,j=12,se=1,ee=0,Z=0){let ue=l.length/3;for(let fe=0;fe<D.length;fe++){let[_e,be,I]=D[fe];for(let Ue=0;Ue<=j;Ue++){let Be=Bi*Ue/j,ct=be*(1+Z*nn(Be*3+Y+fe)),Ae=I*(1+.176*nn(Be+.37));if(g([H+ct*nn(Be),z+_e,Y-ct*Kn(Be)*se],G,Ae,ee,Ue/j,1-fe/(D.length-1)),fe*Ue){let rt=ue+fe*(j+1)+Ue;u.push(rt-j-2,rt-j-1,rt,rt-j-2,rt,rt-1)}}}}function _(H,z,Y,D,G,j,se=8,ee=0,Z=1){v(H,z,Y,[[-G,.01,.46],[-.54*G,D*.83,.68],[.14*G,D,1],[G*.76,D*.68,1.21],[G,.01,1.45]],j,se,Z,ee,ee==5?.12:.033)}let T=16770748,w=16773071,b=14046006,S=16758051,L=3442562,q=3428713,N=16748915,X=[15229249,b,13126452,14905935,4686219,4356481,12604745,15429958,12795947],U=[T,16777215,16105618,16767940,16763562,15983307,16757612];function E(H,z,Y,D,G,j){let se=a(U),ee=a(X),Z=r(1.05,2.4);if(p(H,0,z,Y,G,D,se,1,1.06,!1),y(H,G,z,Y+.22,Z,D+.22,ee,2,r(.51,.91)),!j)return;p(H,G-.31,z,Y+.22,.31,D+.22,w,0,1,!1);let ue=H+Y*.29,fe=z+.59;p(ue,G+Z*.5,fe,.51,Z*.67+.5,.6,se),p(ue,G+Z*1.17+.42,fe,.64,.18,.72,q);for(let _e of[-.25,0,.25]){let be=H+_e*Y;p(be,G+.09,z-D*.32,.75,.66,.85,16106137),x([be-.22,G+.11,z-D*.32-.434],[be+.22,G+.11,z-D*.32-.434],[be+.22,G+.69,z-D*.32-.434],[be-.22,G+.69,z-D*.32-.434],q),y(be,G+.72,z-D*.32,.92,.4,1.05,ee,2,0)}}function V(H,z,Y,D,G,j=!1){let se=[[0,.64],[.041,.78],[.086,.874],[.14,.957],[.215,1],[.28,.998],[.35,.965],[.43,.884],[.55,.721],[.66,.536],[.8,.291],[.89,.144],[.944,.074],[1,.048]];v(H,z,Y,se.map(([Z,ue])=>[G*Z,D*ue,.91+Z*.49]),j?15633684:750191,48,1,6),v(H,z,Y,[[-.093,D*.77,.71],[-.031,D*.79,1.31],[.018,D*.76,1.15]],S,36,1,6);for(let Z=0;Z<12;Z++){let ue=Z*Bi/12;for(let fe=1;fe<se.length;fe++){let _e=(be,I)=>[H+(se[be][1]*D+.015)*nn(ue+I),z+se[be][0]*G,Y-(se[be][1]*D+.015)*Kn(ue+I)];x(_e(fe-1,-.032),_e(fe-1,.032),_e(fe,.032),_e(fe,-.032),16764769,0,1.3)}}_(H,z+G,Y,D*.136,D*.156,S,22,6);let ee=D*.062;p(H,z+G,Y,ee,D*.89,ee,S),p(H,z+G+D*.53,Y,.478*D,ee,ee,S)}function C(H,z,Y,D,G,j,se=8){v(H,z,Y,[[0,D*1.1,.68],[.093*G,D*1.11,1.2],[.13*G,D,.77],[.89*G,D,.96],[.91*G,D*1.12,1.18],[G,D*1.11,1.33]],j,se*4);for(let ee=0;ee<se;ee++){let ue=function(be,I,Ue=1.044){return[H+D*Ue*nn(be),z+G*I,Y-D*Ue*Kn(be)]},_e=function(be,I=1,Ue=1.044){return ue(Z+fe*Kn(be)*I,.734+nn(be)*I*.132*D/G,Ue)},Z=ee*Bi/se,fe=.137;for(let be=0;be<8;be++){let I=be*xh/8,Ue=(be+1)*xh/8;x(_e(I),_e(Ue),ue(Z,.734),ue(Z,.734),1977159),x(_e(I),_e(Ue),_e(Ue,1.22,1.072),_e(I,1.22,1.072),16770750,0,1.26,.66)}if(x(ue(Z-fe,.17),ue(Z+fe,.17),ue(Z+fe,.735),ue(Z-fe,.735),3031381,0,.57,1.21),j===10348249){for(let be of[-1,1]){let I=Z+be*.044;x(ue(I-.006,.176,1.055),ue(I+.006,.176,1.055),ue(I+.006,.791,1.055),ue(I-.006,.791,1.055),6976128)}for(let be of[.37,.57,.73])x(ue(Z-fe,be,1.065),ue(Z+fe,be,1.065),ue(Z+fe,be+.009,1.065),ue(Z-fe,be+.009,1.065),6976128)}x(ue(Z-fe,.16,1.078),ue(Z+fe,.16,1.078),ue(Z+fe,.19),ue(Z-fe,.19),T);for(let be of[-1,1]){let[I,Ue,Be]=ue(Z+be*.214,.103,1.031);x(ue(Z+be*fe,.18),ue(Z+be*fe,.734),ue(Z+be*fe*1.22,.734,1.072),ue(Z+be*fe*1.22,.18,1.072),be<0?12680525:8222608),v(I,Ue,Be,[[0,D*.098,.74],[.056*G,D*.101,1.16],[.072*G,D*.069,.77],[.7*G,D*.061,1],[.739*G,D*.095,1.16]],16773078,8),v(I,z+G*.837,Be,[[0,D*.079,.81],[.037*G,D*.105,1.37],[.069*G,D*.106,1.1]],S,8,1,6)}}}function R(H,z,Y){function G(j,se,ee,Z,ue){let fe=(_e,be,I)=>[j+nn(_e)*be*Z,se+Kn(_e)*be*Z,ee+ue*I*Z];for(let _e=0;_e<32;_e++){let be=_e*Bi/32,I=(_e+1)*Bi/32,Ue=1.1+.36*nn(be+.84);x(fe(be,.72,0),fe(I,.72,0),[j,se,ee],[j,se,ee],1390164,0,.79,1.08),x(fe(be,.72,0),fe(I,.72,0),fe(I,.8,.24),fe(be,.8,.24),11166758,0,Ue*.72,Ue),x(fe(be,.8,.24),fe(I,.8,.24),fe(I,1.07,.08),fe(be,1.07,.08),S,0,Ue*.94,Ue*1.27)}for(let _e of[-.32,0,.32])p(j+Z*_e,se-Z*.63,ee+ue*Z*.03,Z*.061,Z*1.26,Z*.065,9660988);p(j-Z*.01,se,ee+ue*Z*.04,Z*1.37,Z*.054,Z*.071,9660988)}p(H,z-2.8,Y,8.35,2.88,8.35,10348249,1),p(H,z,Y,8.7,.34,8.7,w),p(H,z+.34,Y,6.53,4.36,5.46,10348249),p(H,z+.34,Y,4.3,4.36,7.63,10348249);for(let j of[-1,1]){for(let se of[-1,1]){let ee=H+3*se,Z=Y+j*2.56;for(let ue of[-1,1])p(ee+ue*.255,z+.34,Z,.32,4.22,.44,w),p(ee+ue*.255,z+4.19,Z,.39,.33,.53,S);p(ee,z+4.51,Z,1.26,.43,1.26,w),C(ee,z+4.94,Z,.52,2.54,w,6),v(ee,z+7.48,Z,[[0,.61,.8],[.44,.36,.83],[.67,.48,1.24]],L,24,1,6),V(ee,z+8.15,Z,.6,1.34)}for(let se=-2;se<=2;se++){let ee=H+se*.84,Z=Y+3.839*j;if(p(ee,z+.38,Z,.205,4.29,.21,w),se<2)p(ee+.415,z+.61,Z,.367,2.52,.11,q),G(ee+.415,z+3.68,Z+j*.105,.25,j)}p(H,z+4.55,Y+3.73*j,4.75,.28,.59,w),y(H,z+4.83,Y+3.73*j,4.88,1.12,1,L,0,.03),G(H,z+5.12,Y+4.251*j,.37,j),p(H,z+4.756,Y+3.761*j,4.87,.057,1.13,S)}p(H,z+4.4,Y,6.78,.41,5.87,w),y(H,z+4.81,Y,6.78,1.09,5.85,L,0,.36),C(H,z+5.27,Y,2.01,2.66,10348249,10),v(H,z+7.93,Y,[[0,2.26,.69],[.28,2.224,.81],[.56,2.14,.86],[.85,2.01,.92],[1.12,1.85,.94],[1.37,1.65,.98],[1.54,1.43,1.02],[1.68,1.18,1.05],[1.81,1.01,1.08],[1.96,.89,1.12],[2.12,.84,1.2]],1140323,64,1,6),V(H,z+10.05,Y,1.17,2.12);for(let j=0;j<14;j++)p(H,z-2.71,Y-7.03+j*.217,2.39,j*.21+.21,.227,T)}function Q(H,z,Y){let D=z;for(let[G,j,se]of[[3.14,4.15,14785109],[2.7,4.18,T],[2.1,3.8,w],[1.67,3.26,w]])C(H,D,Y,G,j,se),v(H,D+j,Y,[[0,G*1.14,.86],[.32,G*1.18,1.3],[.54,G*.96,.91]],w,8),D+=j+.54;v(H,D,Y,[[0,1.89,.8],[.36,1.806,.93],[.71,1.593,1.1],[.94,1.34,1.17],[1.11,1.04,1.12],[1.23,.71,1.05],[1.35,.565,.99],[1.51,.49,1.08],[1.71,.478,1.12]],S,48,1,6),V(H,D+1.71,Y,.69,1.22,!0)}function F(H){p(0,2.77,H,55,.38,1.14,6387073),p(0,3.15,H,55,.094,1.22,12627348);for(let D of[-1,1]){let se=function(ee){return Tp(ee)<10.56?3.81+4.16*(ee/10.56)**2:7.97-4.77*(Tp(ee)-10.56)/9.6},G=D*10.56;for(let ee of[-1,1])p(G,0,H+ee*.5,.92,2.82,.51,8491412),p(G,3.23,H+ee*.61,.206,4.72,.181,9743034),p(G,7.88,H+ee*.61,.32,.172,.252,q);for(let ee of[2.4,5.91,7.78])p(G,ee,H,.198,.162,1.38,9743034);for(let ee=0;ee<8;ee++)p(G,7.54,H-.57+ee*.16,.04,.32,.04,q);p(G,0,H,1.27,.53,1.89,q);for(let ee of[19.9,24.5])p(D*ee,0,H,.47,2.8,1.25,7769240);let j=H+D*.54;for(let ee of[3.29,3.63])p(0,ee,j,55,.058,.052,10237254);for(let ee=-150;ee<=150;ee++)x([ee*.18,3.3,j],[ee*.18+.03,3.3,j],[ee*.18+.03,3.63,j],[ee*.18,3.63,j],10237254);for(let ee=-21;ee<21;ee++){let Z=ee*.96,ue=Z+.96,fe=se(Z);if(x([Z,fe-.093,j],[ue,se(ue)-.093,j],[ue,se(ue)+.03,j],[Z,fe+.03,j],9743034,0,1.3,.52),ee!==-21){for(let _e of[-.04,.04])x([Z+_e,3.12,j],[Z+.026+_e,3.12,j],[Z+.026+_e,fe,j],[Z+_e,fe,j],q);for(let _e=3.63;_e<fe;_e+=.41)x([Z-.04,_e,j],[Z+.06,_e,j],[Z+.06,_e+.042,j],[Z-.04,_e+.042,j],q)}if(ee%4===0){p(Z,3.22,j,.051,.99,.05,10237254);for(let _e of[-.116,.116])_(Z+_e,4.19,j,.084,.085,S,5)}}}}let k=34352,J=()=>(k=Math.imul(k,1664525)+1013904223>>>0)/4294967296;function re(H,z,Y,D=0,G=a([13953275,16770193,10340845,15527134,12643301]),j=!1){if(Math.hypot(H-43.14,z-140.25)<13.4||Math.hypot(H-22,z-116)<13)return;if(Math.hypot(H+11.2,z-39)<7.69&&D>5&&G!==16183247)return;if(z>58&&z<80&&H<-9&&H>-20)Y*=.61;let se=G===12442325||G===12377303,ee=J()<.103&&!j,Z=J()*Bi;if(ee)Y*=1.24;let ue=Y*(ee?.175:.437),fe=D+.54*Y;if(!se&&(Y>2.42||j))p(H,D-.22,z,.047*Y,Y*.83,.043*Y,6899008);K(H,fe,z,Y,ue,G,Z,se,j)}function K(H,z,Y,D,G,j,se,ee=!1,Z=!1){function ue(fe,_e,be,I,Ue,Be){let ct=l.length/3,Ae=[fe,_e,be];g(Ae,j,Be*.65,9,-Ue,-I),g(Ae,j,Be*.65,9,Ue,-I),g(Ae,j,Be,9,Ue,I),g(Ae,j,Be,9,-Ue,I),u.push(ct,ct+1,ct+2,ct,ct+2,ct+3)}ue(H,z,Y,D*.569,G*1.21,.924);for(let fe=0;fe<(ee?3:6);fe++){let _e=fe*2.39+se,be=J(),I=H+G*.58*nn(_e),Ue=Y+G*.58*Kn(_e),Be=z+D*(be*.46-.177),ct=G*(.62+.26*be);if(ue(I,Be,Ue,D*(.204+.157*J()),ct,.826+.161*nn(_e)+.34*be),Z&&fe%2===0)_(I,Be+.21*D,Ue,D*.056,D*.091,16771517,5)}}function ae(H,z,Y,D,G,j){v(H,-.3,z,[[0,Y,.57],[.58,Y*.96,.85],[.93,Y*.9,.91],[G*.48,Y*.83,.72],[G*.85,Y*.63,.89],[G,Y*.42,.96],[G,.001,1.03]],j,36,D/Y,8,.042)}for(let H=0;H<352;H+=11)for(let z=-162;z<186;z+=22)m(z,-.2,H,22.03,11.02,7586510,4,1.13);f();for(let H=0;H<12;H++){let z=-68+12*H,Y=261+nn(H*7.1)*12;ae(z,Y,24,16,5.4+nn(H)*1.76,3499366);for(let D=0;D<20;D++)re(z+J()*19,Y+4*J(),3.4+J()*3.2,3.8,12442325);for(let D=0;D<26;D++)re(z+J()*18,Y-13+J()*10,2.4+J()*3.2,.35+J()*2.2,12442325)}f();for(let H=0;H<13;H++){let z=r(-71,-44),Y=r(9,235),D=r(9,25),G=r(12,31),j=r(2,7);ae(z,Y,D,G,j,a([7312245,11973242,6850178]));for(let se=0;se<29;se++)re(z+D*(J()-.5),Y+G*(J()-.5),2+J()*4,j-.82,12377303);for(let se=0;se<20;se++)re(z+D*(J()-.5),Y-G*(.5+.32*J()),2.3+J()*4,j*.58,12377303)}f(),k=34352;function me(H,z,Y,D,G,j){ae(H,z,Y,D,G,2971983);for(let se=0;se<j*2.31;se++){let ee=se*2.399963+r(-.06,.06),Z=r(.32,.954),ue=Z<.42?G:Z<.63?G*(1.3-.714*Z):Z<.83?G*(.85-1.85*(Z-.63)):Math.max(.22,G*.48*(.96-Z)/.13);re(H+nn(ee)*Y*Z,z+D*Kn(ee)*Z,r(1.72,4.04),Math.max(-.18,ue-.94))}f()}me(-22,38,19,25,9.2,105),me(-21.7,68,20.1,24,11.8,132),me(-29,90,20,21,6,36),me(-23,124,17,29,7,53);for(let H=0;H<14;H++)p(-11.1,4.8,29+H*.382,3.96,1.31+.247*H,.407,14864815);v(-11.2,3.4,39,[[0,8.63,.69],[5.3,7.16,1.03],[6.36,6.6,1.18],[6.36,.1,1.04]],4816455,36,1,8);for(let H=0;H<84;H++){let z=H*2.4,Y=7.32+J()*1.28;if(Math.abs(nn(z)*Y)<2.13&&Kn(z)<0)continue;re(-11.2+nn(z)*Y,39+Kn(z)*Y,1.31+1.66*J(),8.56-(Y-7.32)*3.11,16183247)}f(),Q(-25.8,11.4,66);for(let H=0;H<7;H++){let z=H*Bi/6,Y=-15.3+(H===6?0:Kn(z)*2.63),D=69+(H===6?0:nn(z)*2.34);p(Y,10.55,D,2.54,4.15,2.45,w,1),y(Y,14.7,D,2.63,.81,2.56,2329452,0,.25),C(Y,15.2,D,.86,H===6?3.5:1.75,w,6),V(Y,H===6?18.7:16.95,D,H===6?1.32:.98,H===6?2.16:1.55,!0)}for(let H=0;H<6;H++){let z=-13.2-.75*H,Y=60.5+3.01*H,D=8.77+.22*H;p(z,5,Y,3.26,D-5,3.12,6787941),p(z,D,Y,3.26,3.53,3.12,w,1),y(z,D+3.53,Y,3.55,1.08,3.27,3575665,0)}f();for(let H of[[15,19,10,19,3,28],[22,62,15,28,2.8,41],[43,82,24,23,3.7,35],[59,117,27,33,6.8,40],[45,152,24,25,10,54],[28,217,27,31,9,47],[-23,181,23,36,9,66],[-17,211,12,23,3,32]])me(...H);R(-9.8,8.65,186),f(),F(96),f();for(let H=0;H<4;H++)for(let z=0;z<7;z++){let Y=-6.1-H*5.2-z*.53,D=151+3.64*z,G=l.length;E(Y,D,4.57,3.35,r(2.4,4.2),!1);for(let j=G+1;j<l.length;j+=3)l[j]+=z*.46;p(Y,z*.46-3,D,5.32,3.1,4.1,6455388),re(Y+2,D-1,r(2,3.5),z*.49,14675914,H===0)}f();function ye(H,z,Y,D,G,j){K(43.14+H,10.06+z,140.25-Y,D,G,j,J()*Bi)}let Me=new oi,ge=new Ye;function qe(H){H.updateWorldMatrix(!0,!1),Me.setFromProjectionMatrix(ge.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse));for(let z of c)z.visible=Me.intersectsBox(z.geometry.boundingBox);return Me}return{visibleDistricts:qe,gardenTree:ye,finishGarden:f}}var jt=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Pt=(e,t,n)=>{let i=jt((n-e)/(t-e));return i*i*(3-2*i)},Zn=(e)=>document.querySelector(e),On=Zn("#world"),nr=Zn("main"),Bo=Zn("canvas"),Ho=[...document.querySelectorAll(".leg")],Pp=matchMedia("(prefers-reduced-motion: reduce)"),Mh=Zn("#pause"),wt=Pp.matches,ft,Mn=[],ko=0,Yn,on,Fn,Xo=0,hs=0,er=0,Tn,wp,oa=0,Wo=!1,ls=!1,ir=Zn("#strip"),Rh=[...ir.querySelectorAll("article")],Ip=Zn(".controls button"),Ch=Zn(".controls button:last-child");for(let e of Rh.slice().reverse()){let t=e.firstChild.cloneNode(!0),n=document.createElement("h3");n.textContent=t.firstChild.textContent,t.firstChild.replaceWith(n),Zn("#all").prepend(t)}var us=-1,Ep=!1,Th=0,Ph=1;function jo(e,t=!1){ir.scrollTo({left:jt(e,0,2)*Ph,behavior:wt||t?"instant":"smooth"})}Ip.onclick=()=>jo(us-1);Ch.onclick=()=>jo(us+1);ir.onkeydown=(e)=>{if(!["ArrowLeft","ArrowRight"].includes(e.key))return;e.preventDefault(),Wo=!1,jo(us+(e.key==="ArrowRight"?1:-1),!0)};ir.onfocusin=(e)=>{let t=e.target.closest("article");if(t)jo(Rh.indexOf(t),!0)};function Lp(){Th=jt(ir.scrollLeft/Ph,0,2);let e=Math.round(Th);if(us!==e)us=e,Ip.disabled=e===0,Ch.disabled=e===2,Zn("#count").textContent=e+1+" / 3"}function pv(){if(!Ep&&Math.abs(ko-1)<.25){if(Ep=!0,!wt)Ch.animate([{transform:"translateX(0)"},{transform:"translateX(5px)"},{transform:"translateX(0)"}],{duration:280,easing:"cubic-bezier(.77,0,.175,1)"})}}ir.onscroll=Lp;var zi=new qt,zo=zi.clone(),Ah=zi.clone(),vh=zi.clone(),mv=zi.clone(),gv=new qt().setFromAxisAngle(new O(1,0,0),-Math.PI/2),Rp=new Cn,bv=new O(0,0,1),Dp=!1,Vo=!1,Jn=0,ki=0,Ih=0,Lh=0,wh=!1,Go=Zn("#tilt"),aa=window.DeviceOrientationEvent;function _v(e){if(wt||e.beta==null||e.gamma==null)return;let t=Math.PI/180;Rp.set(e.beta*t,(e.alpha||0)*t,-e.gamma*t,"YXZ");let n=window.screen.orientation?.angle??window.orientation??0;if(zi.setFromEuler(Rp).multiply(gv).multiply(mv.setFromAxisAngle(bv,-n*t)),!Vo)Ah.copy(zi),zo.copy(zi),Vo=!0}function Cp(){window.addEventListener("deviceorientation",_v,{passive:!0})}if(aa&&typeof aa.requestPermission==="function"){if(isSecureContext&&!wt)Go.hidden=!1;Go.onclick=async()=>{Dp=!0;try{if(await aa.requestPermission()==="granted")Cp()}catch{}Go.hidden=!0}}else if(aa)Cp();window.addEventListener("pointermove",(e)=>{if(e.pointerType!=="mouse"||wt)return;Ih=e.clientX/Yn*2-1,Lh=e.clientY/on*2-1,wh=!0},{passive:!0});function xv(e){if(wt||ls||!ft||ft.first){Jn=ki=0;return}let t=1-Math.exp(-10*e);if(Vo)zo.slerp(zi,t),Ah.slerp(zo,1-Math.exp(-.82*e)),vh.copy(Ah).invert().multiply(zo),Jn=jt(vh.y*8,-1,1),ki=jt(vh.x*7,-1,1);else Jn+=((wh?Ih:.12*Math.sin(oa*.81))-Jn)*t,ki+=((wh?Lh:.08*Math.sin(oa*.62))-ki)*t}var vv=matchMedia("(max-width:1000px) and (max-height:520px) and (min-aspect-ratio:108/100)"),yv=Ho.map(({style:e})=>Number(e.getPropertyValue("--end"))-Number(e.getPropertyValue("--start"))),tr=0,qo=[];function Dh(){Mn=Ho.map((t)=>t.offsetTop);let e=Ho[0].firstElementChild.offsetHeight;if(qo=yv.map((t)=>t*e),Ph=Math.max(1,Rh[0].getBoundingClientRect().width),Lp(),tr=parseFloat(getComputedStyle(On).getPropertyValue("--over"))||0,Yn===On.clientWidth&&on===On.clientHeight-2*tr)return;Yn=On.clientWidth,on=On.clientHeight-2*tr,Fn=Yn/on>=1.08,ft?.resize()}function Sv(e){let t=0;while(t<Mn.length-1&&e>=Mn[t+1])t++;if(t===3)return 3;let n=jt((e-Mn[t]-qo[t])/(Mn[t+1]-Mn[t]-qo[t]));return t+.54*n+.46*n*n*(3-2*n)}var Un=0,Sn=0,Qs=-1,yh=!1,Sh=!1;function Eh(e){let t=jt((e-(wp??e))*.001,0,.048);if(wp=e,document.visibilityState==="hidden"){requestAnimationFrame(Eh);return}let n=window.scrollY;ko=ls?0:Sv(n);let i=0;while(i<3&&n>=Mn[i+1]-1)i++;let s=n-Mn[i],a=(wt||!ft||s<=qo[i]+(i===3?0:on*.14))&&n<Mn[3]+on*.38?i:-1;if(Qs!==a){if(Qs=a,Ho.forEach((h,d)=>{h.classList.toggle("here",d===Qs),h.firstElementChild.inert=d!==Qs}),On.style.setProperty("--fog",Qs>0?"1":"0"),Qs===1)pv()}if(Sh!==n>on*.26)Sh=n>on*.26,On.style.setProperty("--veil",Sh?"1":"0");if(yh!==n>Mn[3]+on*.86)yh=n>Mn[3]+on*.86,document.body.classList.toggle("indexing",yh);let o=1+(wt?us:Th),c=wt?i:ko,l=c<=1?c*o:c<=2?o+(4-o)*(c-1):c+2;if(!Wo||wt||ls)Sn=l,Un=0;else{let d=ko===1&&Sn>=1&&Sn<=3?.88:.75+.23*Pt(.6,1,Sn);for(let u=0;u<4;u++){let f=t/4,g=l-Sn;Un+=jt(125*g-22.5*Un,-6.8,6.8)*f,Un=jt(Un,-d,d),Sn=jt(Sn+f*Un,0,5)}if(Math.abs(Sn-l)<14e-5&&Math.abs(Un)<.002)Sn=l,Un=0}if(Wo=!0,xv(t),!wt&&!ls&&ft&&!ft.first&&!document.documentElement.hasAttribute("data-calm"))oa+=t;if(Tn)hs=Xo;else for(let h=0;h<4;h++)er+=(-145*hs-20*er)*t*.25,hs+=er*t*.25;if((ls||n<Mn[3]+on*1.25)&&ft&&(!wt||ft.last!==Sn||ft.fresh)&&(!ls||ft.fresh)){if(ft.first)oa=0,ft.first=!1;ft(Sn,oa,hs,t),ft.last=Sn,ft.fresh=!1}requestAnimationFrame(Eh)}Dh();window.addEventListener("resize",Dh);new ResizeObserver(Dh).observe(On);requestAnimationFrame(Eh);function Nh(e){if(wt=e,document.body.classList.toggle("static",wt),Go.hidden=!!(wt||Dp||!isSecureContext||!aa?.requestPermission),Mh.setAttribute("aria-pressed",String(wt)),Mh.setAttribute("aria-label",wt?"Resume flight animation":"Pause flight animation"),wt)Jn=ki=Ih=Lh=hs=er=0,Vo=!1,Tn=null;if(ft)ft.fresh=!0}Nh(wt);Pp.onchange=(e)=>Nh(e.matches);Mh.onclick=()=>Nh(!wt);nr.onpointerdown=(e)=>{if(Tn||wt||!e.isPrimary||e.target.closest("a,button,#strip,summary,#log"))return;nr.setPointerCapture(e.pointerId),Tn={x:e.clientX,v:hs},Xo=hs,er=0};nr.onpointermove=(e)=>{if(Tn&&e.isPrimary)Xo=jt(Tn.v+(e.clientX-Tn.x)/Yn*4,-1,1)};nr.onlostpointercapture=()=>{Tn=null,Xo=0};nr.onpointerup=(e)=>{if(Tn&&Math.abs(e.clientX-Tn.x)<6)er=e.clientX<Yn*.5?-9:9;Tn=null};nr.onpointercancel=()=>{Tn=null};for(let e of document.querySelectorAll('a[href^="#"]'))e.addEventListener("click",(t)=>{if(wt||!t.detail||!e.closest("#home")||us>0)Wo=!1});async function Mv(){let e=new oh({canvas:Bo,alpha:!1,antialias:!0,powerPreference:"low-power"}),t=async(T)=>{let w=await new Js().loadAsync(T);return w.flipY=!1,w.anisotropy=2,w};e.toneMapping=Cr;let[n,i,s]=await Promise.all([t("./paint.webp?v=6"),t("./clouds.webp?v=6"),t("./crown.webp?v=6")]),r=new io,a=new Vt(44,1,.05,350),o=new vt(new qr(290,28,18),new Dt({depthWrite:!1,side:$t,uniforms:{clouds:{value:i}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D clouds;varying vec3 v;void main(){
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
 }`}));o.renderOrder=2,r.add(o);let{visibleDistricts:c,gardenTree:l,finishGarden:h}=Ap(r,n,s),d=Mp(r,n);r.add(a);let u=yp(r,n,l);h();let{courier:f,run:g}=await vp(e,r,a,()=>{if(ft)ft.fresh=!0});function x(){e.setSize(Math.round(Yn*2),Math.round((on+2*tr)*2),!1),a.aspect=Yn/on,a.setViewOffset(Yn,on,0,-tr,Yn,on+2*tr),ft.fresh=!0}let m=[[0,-1.85,20.72,-4,-.038,-.099,-.005,.51,-.08,-.14,.88,.649,.629],[.16,-3.7,21.9,9,-.059,-.151,.027,1.23,-.18,.065,.68,.682,.611],[.36,-7.3,22.31,21,.004,-.196,.048,2.38,-.16,.11,.416,.722,.675],[.48,-8.25,22.68,25.15,.011,-.21,-.012,2.95,.069,.17,.334,.735,.754],[.62,-6.1,22.4,33,.089,-.235,-.094,3.55,.18,.27,.39,.61,.697],[.81,-1.1,15.87,48,.078,-.137,-.061,3.51,.19,.3,.44,.47,.649],[1,0,7.8,60,.057,0,.015,3.35,.25,.31,.405,.48,.652],[1.24,.06,5.75,74,-.054,-.02,-.067,3.04,-.16,.22,.38,.53,.683],[1.42,.03,4.34,84,.024,0,-.075,2.82,-.26,.08,.56,.52,.569],[1.69,10.5,17.4,91,.52,.377,.112,3.48,.16,.59,.56,.68,.682],[2,22,47,95,1.047,0,.013,3.46,.21,.72,.329,.755,.775],[2.26,25,39,103,.928,.052,-.066,3.88,.21,.75,.355,.34,.772],[2.55,32,31.3,116,.642,.32,-.146,4.15,-.21,.46,.54,.42,.61],[2.82,41,24,122,.46,.13,-.078,3.18,-.21,.2,.39,.39,.746],[3,43.34,17.8,124.1,.225,0,.01,3.27,.1,.36,.32,.196,.796],[3.26,43,19.5,133,.183,.01,.025,3.03,-.15,.22,.34,.52,.71],[3.48,43,19.75,144,.133,0,.059,3.14,.11,.14,.49,.5,.534],[3.74,24,20.5,153,-.042,-.44,.14,2.37,.33,.24,.71,.56,.634],[4,-3.9,18.6,161,-.117,-.129,.024,1.14,.19,.09,.75,.655,.644],[4.32,-1,22.4,173,-.16,.1,-.078,.71,-.25,-.11,.89,.41,.644],[4.68,3,23.2,182,-.19,.042,-.03,.23,-.17,-.04,.97,.48,.58],[5,8,24,194,-.139,.041,.027,-.039,.055,-.013,.968,.515,.538]];function p(T){let w=0;while(w<m.length-2&&T>m[w+1][0])w++;let b=m[Math.max(w-1,0)],S=m[w],L=m[w+1],q=m[Math.min(m.length-1,w+2)],N=L[0]-S[0],X=jt((T-S[0])/N),U=1-X;return S.map((E,V)=>E*U*U*(1+2*X)+L[V]*X*X*(1+2*U)+X*U*N*(U*(L[V]-b[V])/(L[0]-b[0])-X*(q[V]-E)/(q[0]-S[0])))}let y=null,{sin:v}=Math;ft=(T,w,b,S)=>{let[L,q,N,X,U,E,V,C,R,Q,F,k,J]=p(T),re=1-Pt(.24,.63,T),K=Pt(4.58,4.96,T),ae=jt((.59-a.aspect)/.13);if(ae){let se=(ee)=>1-Pt(.02,.31,Math.abs(T-ee));E-=ae*.025*(1-Pt(.12,.42,T)),X-=ae*(1.9*se(.43)+3.6*se(1)+4.8*se(2)+2.95*se(3)),U+=ae*(.008*se(2)-.024*se(3)),N+=ae*(6.9*se(2))}if(Fn){k=.691+(k-.5)*.51,J=.515+(J-.57)*.9,E-=.224*(1-.57*re),U+=.055*(1-re),J-=.096*(1-Pt(0,.29,T)),F+=.086*(1-Pt(0,.29,T));let se=1-Pt(.02,.39,Math.abs(T-2));if(q-=5.9*se,U+=.036*se,E+=.13*se,T<.91)E-=.055*Pt(.02,.31,T)*(1-Pt(.53,.91,T))}let me=1-Pt(.012,.33,Math.abs(T-2)),ye=1-Pt(.012,.33,Math.abs(T-3)),Me=Pt(4.5,4.98,T);if(!Fn)U-=(.048+.024*Pt(.47,.56,a.aspect)*(1-Pt(.58,.68,a.aspect)))*me+.024*ye,J+=.088*Me+.113*me,k+=.036*Me-.554*me;if(F*=1-.121*Me-.222*me-.205*ye-(Fn?.254:.154)*re,J+=.008*re,Fn)k+=.025*re-.053*Me;else k-=.017*re;let ge=Pt(.19,.42,T)*(1-Pt(.505,.68,T));if(!Fn)X-=(1.85+1.85*ae)*ge,E+=.053*ge,U-=.019*ge;if(vv.matches){let se=1-Pt(.015,.39,T);E-=.062*a.aspect*se,k+=.002*se+.082*K,E-=.035*a.aspect*me,J+=.044*se,F*=1-.195*se-.084*K}let qe=1-.73*ge;a.rotation.set(-U+ki*.032,-E-Jn*.035*qe,V-.052*b+.027*Jn,"YXZ"),a.position.set(q+(b*.32+Jn*.88)*qe,N+ki*.65,-X),o.position.copy(a.position);let H=Math.min(a.aspect,Fn?.954:.709),z=2*Math.tan(a.fov*Math.PI/360)*2.12,Y=Pt(.56,.996,T)*(1-Pt(1.02,1.4,T));if(C+=Y*(2*Math.PI-C),Q*=1-Y,R*=1-Y,J+=((Fn?.59:.625)-J)*Y,F+=(Math.min(.6,.432/H)-F)*Y,!Fn)k+=(.5-k)*Y;if(Fn)k+=(.676-k)*Y;if(C-=.214*re+.373*(1-Pt(.03,.38,Math.abs(T-4))),wt||ft.first)y=null;let D=!wt&&Un<-.026;if(D||y!==null){let se=C;if(D){let ue=p(Math.max(0,T-.015)),fe=p(Math.min(5,T+.015)),_e=ue[1]-fe[1],be=fe[3]-ue[3];se=jt(E+Math.atan2(_e,be)-.3,-1.16,.85);let I=Math.atan2(fe[2]-ue[2],Math.hypot(_e,be));Q+=(jt(U+I,-.34,.42)-Q)*Pt(.04,.44,-Un)}y??=C;let ee=Math.atan2(v(se-y),Math.cos(se-y)),Z=S*9;if(!D&&Math.abs(ee)<=Z)y=null;else y+=jt(ee,-Z,Z),R+=.32*v(ee),C=y}let G=H*z*F/1.61;f.scale.setScalar(G),f.position.set(z*a.aspect*(k-.5+(b*.109+Jn*.076)*(1-.69*K)),z*(.5-J+.008*v(w*2.35)+ki*.046*(1-.83*K)),-2.12),f.rotation.set(Q+.026*v(w*2.38)*(1-.7*K),C+(.039*v(w*1.95)+.36*b)*(1-.79*K),R-.136*Un*Math.sin(Math.PI*jt(T-1,0,2))+.033*v(w*2.4)-(b*.52+Jn*.216)*(1-.72*K),"ZXY"),g(T,w,F,K,C,Fn,Y,c(a)),u(T,w),d(T),e.render(r,a);let j=e.info.render;if(j.triangles!==ft.triangles||j.calls!==ft.calls)ft.calls=j.calls,ft.triangles=j.triangles,Bo.dataset.stats=j.triangles+" triangles / "+j.calls+" calls";if(!On.classList.contains("ready"))On.classList.add("ready"),performance.mark("flight-live")},ft.first=!0,ft.resize=x,x();let _=ft;Bo.addEventListener("webglcontextlost",()=>{On.classList.remove("ready"),document.body.classList.add("flat"),ft=null}),Bo.addEventListener("webglcontextrestored",()=>{document.body.classList.remove("flat"),ft=_,x()})}if(ls)document.body.classList.add("poster");Mv().catch((e)=>{console.warn(e),document.body.classList.add("flat")});
