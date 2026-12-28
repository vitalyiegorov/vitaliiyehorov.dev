var Mu="187";var wu=0,bc=1,Tu=2;var Ws=1,Au=2,qs=3,Ii=0,Jt=1,yt=2,os=0,Er=1,xc=2,_c=3,vc=4,Eu=5;var Xs=100,Ru=101,Cu=102,Pu=103,Iu=104,Lu=200,Du=201,Fu=202,Nu=203,Uu=204,Ou=205,Bu=206,ku=207,zu=208,Gu=209,Hu=210,Vu=211,Wu=212,qu=213,Xu=214,Ku=0,Yu=1,ju=2,yc=3,Ju=4,Zu=5,$u=6,Qu=7,ed=0,td=1,nd=2,On=0,Sc=1,Mc=2,wc=3,Tc=4,Ac=5,Ec=6,Rc=7;var Rr=301,Ks=302,Ba=303,ka=304,Xn=1e3,Kn=1001,za=1002,Bn=1003,Ga=1004;var cs=1005;var Ct=1006,Ys=1007;var Ht=1008;var _n=1009,id=1010,sd=1011,Cr=1012,Cc=1013,Li=1014,mi=1015,Yn=1016,Pc=1017,Ic=1018,ls=1020,rd=35902,ad=35899,od=1021,cd=1022,kn=1023,js=1026,Di=1027,ld=1028,Lc=1029,hs=1030,Dc=1031;var Fc=1033,Ha=33776,Va=33777,Wa=33778,qa=33779,Nc=35840,Uc=35841,Oc=35842,Bc=35843,kc=36196,zc=37492,Gc=37496,Hc=37488,Vc=37489,Xa=37490,Wc=37491,qc=37808,Xc=37809,Kc=37810,Yc=37811,jc=37812,Jc=37813,Zc=37814,$c=37815,Qc=37816,el=37817,tl=37818,nl=37819,il=37820,sl=37821,rl=36492,al=36494,ol=36495,cl=36283,ll=36284,Ka=36285,hl=36286;var ul=2300,Ya=2301;var dl=0,Pr=1,Js=2;var fl=0,hd=1,An="",Fi="srgb",Zt="srgb-linear",pl="linear",ct="srgb";var ud=512,dd=513,fd=514,ml=515,pd=516,md=517,gl=518,bl=519;var gd=35048;var Ni="300 es",xl=2e3;function im(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function sm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Gs(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function bd(){let e=Gs("canvas");return e.style.display="block",e}var Oh={},Hs=null;function Ar(...e){let t="THREE."+e.shift();if(Hs)Hs("log",t,...e);else console.log(t,...e)}function xd(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ae(...e){e=xd(e);let t="THREE."+e.shift();if(Hs)Hs("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Fe(...e){e=xd(e);let t="THREE."+e.shift();if(Hs)Hs("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function ss(...e){let t=e.join(" ");if(t in Oh)return;Oh[t]=!0,Ae(...e)}function _d(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var vd={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class jn{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bh=1234567,wr=Math.PI/180,rs=180/Math.PI;function Jn(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[e&255]+Yt[e>>8&255]+Yt[e>>16&255]+Yt[e>>24&255]+"-"+Yt[t&255]+Yt[t>>8&255]+"-"+Yt[t>>16&15|64]+Yt[t>>24&255]+"-"+Yt[n&63|128]+Yt[n>>8&255]+"-"+Yt[n>>16&255]+Yt[n>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function Ke(e,t,n){return Math.max(t,Math.min(n,e))}function _l(e,t){return(e%t+t)%t}function rm(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function am(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Tr(e,t,n){return(1-n)*e+n*t}function om(e,t,n,i){return Tr(e,t,1-Math.exp(-n*i))}function cm(e,t=1){return t-Math.abs(_l(e,t*2)-t)}function lm(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function hm(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function um(e,t){return e+Math.floor(Math.random()*(t-e+1))}function dm(e,t){return e+Math.random()*(t-e)}function fm(e){return e*(.5-Math.random())}function pm(e){if(e!==void 0)Bh=e;let t=Bh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mm(e){return e*wr}function gm(e){return e*rs}function bm(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function xm(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function vl(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function _m(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),c=a(n/2),l=r((t+i)/2),u=a((t+i)/2),h=r((t-i)/2),d=a((t-i)/2),p=r((i-t)/2),x=a((i-t)/2);switch(s){case"XYX":e.set(o*u,c*h,c*d,o*l);break;case"YZY":e.set(c*d,o*u,c*h,o*l);break;case"ZXZ":e.set(c*h,c*d,o*u,o*l);break;case"XZX":e.set(o*u,c*x,c*p,o*l);break;case"YXY":e.set(c*p,o*u,c*x,o*l);break;case"ZYZ":e.set(c*x,c*p,o*u,o*l);break;default:Ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ja(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yl(e,t){if(t.constructor===Float32Array)return e;let n=ja(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Sl(e,t){if(t.constructor===Float32Array)return e;let n=ja(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var Ja={DEG2RAD:wr,RAD2DEG:rs,generateUUID:Jn,clamp:Ke,euclideanModulo:_l,mapLinear:rm,inverseLerp:am,lerp:Tr,damp:om,pingpong:cm,smoothstep:lm,smootherstep:hm,randInt:um,randFloat:dm,randFloatSpread:fm,seededRandom:pm,degToRad:mm,radToDeg:gm,isPowerOfTwo:bm,ceilPowerOfTwo:xm,floorPowerOfTwo:vl,setQuaternionFromProperEuler:_m,normalize:Sl,denormalize:yl};class Ue{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Mt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],c=n[i+1],l=n[i+2],u=n[i+3],h=s[r+0],d=s[r+1],p=s[r+2],x=s[r+3];if(u!==x||o!==h||c!==d||l!==p){let S=o*h+c*d+l*p+u*x;if(S<0)h=-h,d=-d,p=-p,x=-x,S=-S;let m=1-a;if(S<.9995){let f=Math.acos(S),b=Math.sin(f);m=Math.sin(m*f)/b,a=Math.sin(a*f)/b,o=o*m+h*a,c=c*m+d*a,l=l*m+p*a,u=u*m+x*a}else{o=o*m+h*a,c=c*m+d*a,l=l*m+p*a,u=u*m+x*a;let f=1/Math.sqrt(o*o+c*c+l*l+u*u);o*=f,c*=f,l*=f,u*=f}}e[t]=o,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],c=n[i+2],l=n[i+3],u=s[r],h=s[r+1],d=s[r+2],p=s[r+3];return e[t]=a*p+l*u+o*d-c*h,e[t+1]=o*p+l*h+c*u-a*d,e[t+2]=c*p+l*d+a*h-o*u,e[t+3]=l*p-a*u-o*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,c=a(n/2),l=a(i/2),u=a(s/2),h=o(n/2),d=o(i/2),p=o(s/2);switch(r){case"XYZ":this._x=h*l*u+c*d*p,this._y=c*d*u-h*l*p,this._z=c*l*p+h*d*u,this._w=c*l*u-h*d*p;break;case"YXZ":this._x=h*l*u+c*d*p,this._y=c*d*u-h*l*p,this._z=c*l*p-h*d*u,this._w=c*l*u+h*d*p;break;case"ZXY":this._x=h*l*u-c*d*p,this._y=c*d*u+h*l*p,this._z=c*l*p+h*d*u,this._w=c*l*u-h*d*p;break;case"ZYX":this._x=h*l*u-c*d*p,this._y=c*d*u+h*l*p,this._z=c*l*p-h*d*u,this._w=c*l*u+h*d*p;break;case"YZX":this._x=h*l*u+c*d*p,this._y=c*d*u+h*l*p,this._z=c*l*p-h*d*u,this._w=c*l*u-h*d*p;break;case"XZY":this._x=h*l*u-c*d*p,this._y=c*d*u-h*l*p,this._z=c*l*p+h*d*u,this._w=c*l*u+h*d*p;break;default:Ae("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],u=t[10],h=n+a+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(l-o)*d,this._y=(s-c)*d,this._z=(r-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(l-o)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(o+l)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(r-i)/d,this._x=(s+c)/d,this._y=(o+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<1e-8)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:c,_w:l}=t;return this._x=n*l+r*a+i*c-s*o,this._y=i*l+r*o+s*a-n*c,this._z=s*l+r*c+n*o-i*a,this._w=r*l-n*a-i*o-s*c,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<.9995){let c=Math.acos(a),l=Math.sin(c);o=Math.sin(o*c)/l,t=Math.sin(t*c)/l,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,c=2*(r*i-a*n),l=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+o*c+r*u-a*l,this.y=n+o*l+a*c-s*u,this.z=i+o*u+s*l-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xo.copy(this).projectOnVector(e),this.sub(Xo)}reflect(e){return this.sub(Xo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Xo=new z,kh=new Mt;class Oe{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,c){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,c)}set(e,t,n,i,s,r,a,o,c){let l=this.elements;return l[0]=e,l[1]=i,l[2]=a,l[3]=t,l[4]=s,l[5]=o,l[6]=n,l[7]=r,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],c=n[1],l=n[4],u=n[7],h=n[2],d=n[5],p=n[8],x=i[0],S=i[3],m=i[6],f=i[1],b=i[4],v=i[7],_=i[2],A=i[5],E=i[8];return s[0]=r*x+a*f+o*_,s[3]=r*S+a*b+o*A,s[6]=r*m+a*v+o*E,s[1]=c*x+l*f+u*_,s[4]=c*S+l*b+u*A,s[7]=c*m+l*v+u*E,s[2]=h*x+d*f+p*_,s[5]=h*S+d*b+p*A,s[8]=h*m+d*v+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],l=e[8];return t*r*l-t*a*c-n*s*l+n*a*o+i*s*c-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],l=e[8],u=l*r-a*c,h=a*o-l*s,d=c*s-r*o,p=t*u+n*h+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(i*c-l*n)*x,e[2]=(a*n-i*r)*x,e[3]=h*x,e[4]=(l*t-i*o)*x,e[5]=(i*s-a*t)*x,e[6]=d*x,e[7]=(n*o-c*t)*x,e[8]=(r*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),c=Math.sin(s);return this.set(n*o,n*c,-n*(o*r+c*a)+r+e,-i*c,i*o,-i*(-c*r+o*a)+a+t,0,0,1),this}scale(e,t){return ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ko.makeScale(e,t)),this}rotate(e){return ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ko.makeRotation(-e)),this}translate(e,t){return ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ko.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Ko=new Oe,zh=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vm(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:zh,fromXYZ:Gh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:zh,fromXYZ:Gh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var We=vm();function pi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function zs(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var As;class Ml{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(As===void 0)As=Gs("canvas");As.width=e.width,As.height=e.height;let i=As.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=As}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=pi(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(pi(t[n]/255)*255);else t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var ym=0;class Ir{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Yo(i[r].image));else s.push(Yo(i[r]))}else s=Yo(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Yo(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Ml.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Ae("Texture: Unable to serialize Texture."),{}}var Sm=0,jo=new z;class bt extends jn{constructor(e=bt.DEFAULT_IMAGE,t=bt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,c=bt.DEFAULT_ANISOTROPY,l=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Jn(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jo).x}get height(){return this.source.getSize(jo).y}get depth(){return this.source.getSize(jo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ae(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ae(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}bt.DEFAULT_IMAGE=null;bt.DEFAULT_MAPPING=300;bt.DEFAULT_ANISOTROPY=1;class Ze{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<1e-4)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=.01,a=.1,o=e.elements,c=o[0],l=o[4],u=o[8],h=o[1],d=o[5],p=o[9],x=o[2],S=o[6],m=o[10];if(Math.abs(l-h)<.01&&Math.abs(u-x)<.01&&Math.abs(p-S)<.01){if(Math.abs(l+h)<.1&&Math.abs(u+x)<.1&&Math.abs(p+S)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(d+1)/2,_=(m+1)/2,A=(l+h)/4,E=(u+x)/4,g=(p+S)/4;if(b>v&&b>_)if(b<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(b),i=A/n,s=E/n;else if(v>_)if(v<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(v),n=A/i,s=g/i;else if(_<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(_),n=E/s,i=g/s;return this.set(n,i,s,t),this}let f=Math.sqrt((S-p)*(S-p)+(u-x)*(u-x)+(h-l)*(h-l));if(Math.abs(f)<.001)f=1;return this.x=(S-p)/f,this.y=(u-x)/f,this.z=(h-l)/f,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wl extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new bt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)if(this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0)this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ir(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ln extends wl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Za extends bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tl extends bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Ne{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,c,l,u,h,d,p,x,S){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,c,l,u,h,d,p,x,S)}set(e,t,n,i,s,r,a,o,c,l,u,h,d,p,x,S){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=o,m[2]=c,m[6]=l,m[10]=u,m[14]=h,m[3]=d,m[7]=p,m[11]=x,m[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ne().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Es.setFromMatrixColumn(e,0).length(),s=1/Es.setFromMatrixColumn(e,1).length(),r=1/Es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),c=Math.sin(i),l=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=r*l,d=r*u,p=a*l,x=a*u;t[0]=o*l,t[4]=-o*u,t[8]=c,t[1]=d+p*c,t[5]=h-x*c,t[9]=-a*o,t[2]=x-h*c,t[6]=p+d*c,t[10]=r*o}else if(e.order==="YXZ"){let h=o*l,d=o*u,p=c*l,x=c*u;t[0]=h+x*a,t[4]=p*a-d,t[8]=r*c,t[1]=r*u,t[5]=r*l,t[9]=-a,t[2]=d*a-p,t[6]=x+h*a,t[10]=r*o}else if(e.order==="ZXY"){let h=o*l,d=o*u,p=c*l,x=c*u;t[0]=h-x*a,t[4]=-r*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=r*l,t[9]=x-h*a,t[2]=-r*c,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let h=r*l,d=r*u,p=a*l,x=a*u;t[0]=o*l,t[4]=p*c-d,t[8]=h*c+x,t[1]=o*u,t[5]=x*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let h=r*o,d=r*c,p=a*o,x=a*c;t[0]=o*l,t[4]=x-h*u,t[8]=p*u+d,t[1]=u,t[5]=r*l,t[9]=-a*l,t[2]=-c*l,t[6]=d*u+p,t[10]=h-x*u}else if(e.order==="XZY"){let h=r*o,d=r*c,p=a*o,x=a*c;t[0]=o*l,t[4]=-u,t[8]=c*l,t[1]=h*u+x,t[5]=r*l,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*l,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mm,e,wm)}lookAt(e,t,n){let i=this.elements;if(gn.subVectors(e,t),gn.lengthSq()===0)gn.z=1;if(gn.normalize(),Ti.crossVectors(n,gn),Ti.lengthSq()===0){if(Math.abs(n.z)===1)gn.x+=1e-4;else gn.z+=1e-4;gn.normalize(),Ti.crossVectors(n,gn)}return Ti.normalize(),ua.crossVectors(gn,Ti),i[0]=Ti.x,i[4]=ua.x,i[8]=gn.x,i[1]=Ti.y,i[5]=ua.y,i[9]=gn.y,i[2]=Ti.z,i[6]=ua.z,i[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],c=n[12],l=n[1],u=n[5],h=n[9],d=n[13],p=n[2],x=n[6],S=n[10],m=n[14],f=n[3],b=n[7],v=n[11],_=n[15],A=i[0],E=i[4],g=i[8],y=i[12],T=i[1],L=i[5],P=i[9],D=i[13],k=i[2],R=i[6],G=i[10],U=i[14],I=i[3],q=i[7],O=i[11],Y=i[15];return s[0]=r*A+a*T+o*k+c*I,s[4]=r*E+a*L+o*R+c*q,s[8]=r*g+a*P+o*G+c*O,s[12]=r*y+a*D+o*U+c*Y,s[1]=l*A+u*T+h*k+d*I,s[5]=l*E+u*L+h*R+d*q,s[9]=l*g+u*P+h*G+d*O,s[13]=l*y+u*D+h*U+d*Y,s[2]=p*A+x*T+S*k+m*I,s[6]=p*E+x*L+S*R+m*q,s[10]=p*g+x*P+S*G+m*O,s[14]=p*y+x*D+S*U+m*Y,s[3]=f*A+b*T+v*k+_*I,s[7]=f*E+b*L+v*R+_*q,s[11]=f*g+b*P+v*G+_*O,s[15]=f*y+b*D+v*U+_*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],c=e[13],l=e[2],u=e[6],h=e[10],d=e[14],p=e[3],x=e[7],S=e[11],m=e[15],f=o*d-c*h,b=a*d-c*u,v=a*h-o*u,_=r*d-c*l,A=r*h-o*l,E=r*u-a*l;return t*(x*f-S*b+m*v)-n*(p*f-S*_+m*A)+i*(p*b-x*_+m*E)-s*(p*v-x*A+S*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],c=e[6],l=e[10];return t*(r*l-a*c)-n*(s*l-a*o)+i*(s*c-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],l=e[8],u=e[9],h=e[10],d=e[11],p=e[12],x=e[13],S=e[14],m=e[15],f=t*a-n*r,b=t*o-i*r,v=t*c-s*r,_=n*o-i*a,A=n*c-s*a,E=i*c-s*o,g=l*x-u*p,y=l*S-h*p,T=l*m-d*p,L=u*S-h*x,P=u*m-d*x,D=h*m-d*S,k=f*D-b*P+v*L+_*T-A*y+E*g;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/k;return e[0]=(a*D-o*P+c*L)*R,e[1]=(i*P-n*D-s*L)*R,e[2]=(x*E-S*A+m*_)*R,e[3]=(h*A-u*E-d*_)*R,e[4]=(o*T-r*D-c*y)*R,e[5]=(t*D-i*T+s*y)*R,e[6]=(S*v-p*E-m*b)*R,e[7]=(l*E-h*v+d*b)*R,e[8]=(r*P-a*T+c*g)*R,e[9]=(n*T-t*P-s*g)*R,e[10]=(p*A-x*v+m*f)*R,e[11]=(u*v-l*A-d*f)*R,e[12]=(a*y-r*L-o*g)*R,e[13]=(t*L-n*y+i*g)*R,e[14]=(x*b-p*_-S*f)*R,e[15]=(l*_-u*b+h*f)*R,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,c=s*r,l=s*a;return this.set(c*r+n,c*a-i*o,c*o+i*a,0,c*a+i*o,l*a+n,l*o-i*r,0,c*o-i*a,l*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,c=s+s,l=r+r,u=a+a,h=s*c,d=s*l,p=s*u,x=r*l,S=r*u,m=a*u,f=o*c,b=o*l,v=o*u,{x:_,y:A,z:E}=n;return i[0]=(1-(x+m))*_,i[1]=(d+v)*_,i[2]=(p-b)*_,i[3]=0,i[4]=(d-v)*A,i[5]=(1-(h+m))*A,i[6]=(S+f)*A,i[7]=0,i[8]=(p+b)*E,i[9]=(S-f)*E,i[10]=(1-(h+x))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Es.set(i[0],i[1],i[2]).length(),a=Es.set(i[4],i[5],i[6]).length(),o=Es.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Fn.copy(this);let c=1/r,l=1/a,u=1/o;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=l,Fn.elements[5]*=l,Fn.elements[6]*=l,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,t.setFromRotationMatrix(Fn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2e3,o=!1){let c=this.elements,l=2*s/(t-e),u=2*s/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),p,x;if(o)p=s/(r-s),x=r*s/(r-s);else if(a===2e3)p=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(a===2001)p=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2e3,o=!1){let c=this.elements,l=2/(t-e),u=2/(n-i),h=-(t+e)/(t-e),d=-(n+i)/(n-i),p,x;if(o)p=1/(r-s),x=r/(r-s);else if(a===2e3)p=-2/(r-s),x=-(r+s)/(r-s);else if(a===2001)p=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Es=new z,Fn=new Ne,Mm=new z(0,0,0),wm=new z(1,1,1),Ti=new z,ua=new z,gn=new z,Hh=new Ne,Vh=new Mt;class xn{constructor(e=0,t=0,n=0,i=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],c=i[5],l=i[9],u=i[2],h=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-l,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(h,c),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Ke(l,-1,1)),Math.abs(l)<.9999999)this._y=Math.atan2(a,d),this._z=Math.atan2(o,c);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Ke(h,-1,1)),Math.abs(h)<.9999999)this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,c);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999)this._x=Math.atan2(h,d),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,c);break;case"YZX":if(this._z=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(a,d);break;case"XZY":if(this._z=Math.asin(-Ke(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(h,c),this._y=Math.atan2(a,s);else this._x=Math.atan2(-l,d),this._y=0;break;default:Ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class $a{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Tm=0,Wh=new z,Rs=new Mt,ci=new Ne,da=new z,mr=new z,Am=new z,Em=new Mt,qh=new z(1,0,0),Xh=new z(0,1,0),Kh=new z(0,0,1),Yh={type:"added"},Rm={type:"removed"},Cs={type:"childadded",child:null},Jo={type:"childremoved",child:null};class pt extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pt.DEFAULT_UP.clone();let e=new z,t=new xn,n=new Mt,i=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Oe}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(qh,e)}rotateY(e){return this.rotateOnAxis(Xh,e)}rotateZ(e){return this.rotateOnAxis(Kh,e)}translateOnAxis(e,t){return Wh.copy(e).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qh,e)}translateY(e){return this.translateOnAxis(Xh,e)}translateZ(e){return this.translateOnAxis(Kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)da.copy(e);else da.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)ci.lookAt(mr,da,this.up);else ci.lookAt(da,mr,this.up);if(this.quaternion.setFromRotationMatrix(ci),i)ci.extractRotation(i.matrixWorld),Rs.setFromRotationMatrix(ci),this.quaternion.premultiply(Rs.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Fe("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yh),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null;else Fe("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rm),Jo.child=e,this.dispatchEvent(Jo),Jo.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld);return e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yh),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,e,Am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null)i.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let c=0,l=o.length;c<l;c++){let u=o[c];s(e.shapes,u)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,c=this.material.length;o<c;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),c=r(e.textures),l=r(e.images),u=r(e.shapes),h=r(e.skeletons),d=r(e.animations),p=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(c.length>0)n.textures=c;if(l.length>0)n.images=l;if(u.length>0)n.shapes=u;if(h.length>0)n.skeletons=h;if(d.length>0)n.animations=d;if(p.length>0)n.nodes=p}return n.object=i,n;function r(a){let o=[];for(let c in a){let l=a[c];delete l.metadata,o.push(l)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}pt.DEFAULT_UP=new z(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Pt extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}var Cm={type:"move"};class Lr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let x of e.hand.values()){let S=t.getJointPose(x,n),m=this._getHandJoint(c,x);if(S!==null)m.matrix.fromArray(S.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=S.radius;m.visible=S!==null}let l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=l.position.distanceTo(u.position),d=.02,p=.005;if(c.inputState.pinching&&h>d+p)c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!c.inputState.pinching&&h<=d-p)c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Cm)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(c!==null)c.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},fa={h:0,s:0,l:0};function Zo(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return e+(t-e)*6*n;if(n<.5)return t;if(n<.6666666666666666)return e+(t-e)*6*(.6666666666666666-n);return e}class Le{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=We.workingColorSpace){if(e=_l(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Zo(r,s,e+.3333333333333333),this.g=Zo(r,s,e),this.b=Zo(r,s,e-.3333333333333333)}return We.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Ae("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ae("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Ae("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=yd[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Ae("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return We.workingToColorSpace(jt.copy(this),e),Math.round(Ke(jt.r*255,0,255))*65536+Math.round(Ke(jt.g*255,0,255))*256+Math.round(Ke(jt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.workingToColorSpace(jt.copy(this),t);let{r:n,g:i,b:s}=jt,r=Math.max(n,i,s),a=Math.min(n,i,s),o,c,l=(a+r)/2;if(a===r)o=0,c=0;else{let u=r-a;switch(c=l<=.5?u/(r+a):u/(2-r-a),r){case n:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-n)/u+2;break;case s:o=(n-i)/u+4;break}o/=6}return e.h=o,e.s=c,e.l=l,e}getRGB(e,t=We.workingColorSpace){return We.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e="srgb"){We.workingToColorSpace(jt.copy(this),e);let{r:t,g:n,b:i}=jt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(fa);let n=Tr(Ai.h,fa.h,t),i=Tr(Ai.s,fa.s,t),s=Tr(Ai.l,fa.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var jt=new Le;Le.NAMES=yd;class us extends pt{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Nn=new z,li=new z,$o=new z,hi=new z,Ps=new z,Is=new z,jh=new z,Qo=new z,ec=new z,tc=new z,nc=new Ze,ic=new Ze,sc=new Ze;class Tn{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Nn.subVectors(e,t),i.cross(Nn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Nn.subVectors(i,t),li.subVectors(n,t),$o.subVectors(e,t);let r=Nn.dot(Nn),a=Nn.dot(li),o=Nn.dot($o),c=li.dot(li),l=li.dot($o),u=r*c-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(c*o-a*l)*h,p=(r*l-a*o)*h;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,hi)===null)return!1;return hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,hi)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,hi.x),o.addScaledVector(r,hi.y),o.addScaledVector(a,hi.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return nc.setScalar(0),ic.setScalar(0),sc.setScalar(0),nc.fromBufferAttribute(e,t),ic.fromBufferAttribute(e,n),sc.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(nc,s.x),r.addScaledVector(ic,s.y),r.addScaledVector(sc,s.z),r}static isFrontFacing(e,t,n,i){return Nn.subVectors(n,t),li.subVectors(e,t),Nn.cross(li).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Nn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return Tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Tn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Ps.subVectors(i,n),Is.subVectors(s,n),Qo.subVectors(e,n);let o=Ps.dot(Qo),c=Is.dot(Qo);if(o<=0&&c<=0)return t.copy(n);ec.subVectors(e,i);let l=Ps.dot(ec),u=Is.dot(ec);if(l>=0&&u<=l)return t.copy(i);let h=o*u-l*c;if(h<=0&&o>=0&&l<=0&&o-l>0)return r=o/(o-l),t.copy(n).addScaledVector(Ps,r);tc.subVectors(e,s);let d=Ps.dot(tc),p=Is.dot(tc);if(p>=0&&d<=p)return t.copy(s);let x=d*c-o*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Is,a);let S=l*p-d*u;if(S<=0&&u-l>=0&&d-p>=0)return jh.subVectors(s,i),a=(u-l)/(u-l+(d-p)),t.copy(i).addScaledVector(jh,a);let m=1/(S+x+h);return r=x*m,a=h*m,t.copy(n).addScaledVector(Ps,r).addScaledVector(Is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class vn{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Un);else Un.fromBufferAttribute(s,r);Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();pa.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();pa.copy(n.boundingBox)}pa.applyMatrix4(e.matrixWorld),this.union(pa)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gr),ma.subVectors(this.max,gr),Ls.subVectors(e.a,gr),Ds.subVectors(e.b,gr),Fs.subVectors(e.c,gr),Ei.subVectors(Ds,Ls),Ri.subVectors(Fs,Ds),es.subVectors(Ls,Fs);let t=[0,-Ei.z,Ei.y,0,-Ri.z,Ri.y,0,-es.z,es.y,Ei.z,0,-Ei.x,Ri.z,0,-Ri.x,es.z,0,-es.x,-Ei.y,Ei.x,0,-Ri.y,Ri.x,0,-es.y,es.x,0];if(!rc(t,Ls,Ds,Fs,ma))return!1;if(t=[1,0,0,0,1,0,0,0,1],!rc(t,Ls,Ds,Fs,ma))return!1;return ga.crossVectors(Ei,Ri),t=[ga.x,ga.y,ga.z],rc(t,Ls,Ds,Fs,ma)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var ui=[new z,new z,new z,new z,new z,new z,new z,new z],Un=new z,pa=new vn,Ls=new z,Ds=new z,Fs=new z,Ei=new z,Ri=new z,es=new z,gr=new z,ma=new z,ga=new z,ts=new z;function rc(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){ts.fromArray(e,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),c=t.dot(ts),l=n.dot(ts),u=i.dot(ts);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Rt=new z,ba=new Ue,Pm=0;class vt extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?ja(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yl(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sl(e,this.array)}}class Qa extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class eo extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ut extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Im=new vn,br=new z,ac=new z;class nn{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Im.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(br,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(ac)),this.expandByPoint(br.copy(e.center).sub(ac));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Lm=0,wn=new Ne,oc=new pt,Ns=new z,bn=new vn,xr=new vn,Bt=new z;class wt extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new(im(e)?eo:Qa)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Oe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return oc.lookAt(e),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new vn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(bn.setFromBufferAttribute(s),this.morphTargetsRelative)Bt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Bt);else this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new nn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(xr.setFromBufferAttribute(a),this.morphTargetsRelative)Bt.addVectors(bn.min,xr.min),bn.expandByPoint(Bt),Bt.addVectors(bn.max,xr.max),bn.expandByPoint(Bt);else bn.expandByPoint(xr.min),bn.expandByPoint(xr.max)}bn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Bt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Bt));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++){if(Bt.fromBufferAttribute(a,c),o)Ns.fromBufferAttribute(e,c),Bt.add(Ns);i=Math.max(i,n.distanceToSquared(Bt))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],c=new Uint8Array(n.count);for(let y=0;y<n.count;y++)a[y]=new z,o[y]=new z;let l=new z,u=new z,h=new z,d=new Ue,p=new Ue,x=new Ue,S=new z,m=new z;function f(y,T,L){c[y]=c[T]=c[L]=1,l.fromBufferAttribute(n,y),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,L),d.fromBufferAttribute(s,y),p.fromBufferAttribute(s,T),x.fromBufferAttribute(s,L),u.sub(l),h.sub(l),p.sub(d),x.sub(d);let P=1/(p.x*x.y-x.x*p.y);if(!isFinite(P))return;S.copy(u).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(P),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(P),a[y].add(S),a[T].add(S),a[L].add(S),o[y].add(m),o[T].add(m),o[L].add(m)}let b=this.groups;if(b.length===0)b=[{start:0,count:e.count}];for(let y=0,T=b.length;y<T;++y){let L=b[y],{start:P,count:D}=L;for(let k=P,R=P+D;k<R;k+=3)f(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let v=new z,_=new z,A=new z,E=new z;function g(y){A.fromBufferAttribute(i,y),E.copy(A);let T=a[y];v.copy(T),v.sub(A.multiplyScalar(A.dot(T))).normalize(),_.crossVectors(E,T);let P=_.dot(o[y])<0?-1:1;r.setXYZW(y,v.x,v.y,v.z,P)}for(let y=0,T=n.count;y<T;++y)if(c[y])g(y);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new z,s=new z,r=new z,a=new z,o=new z,c=new z,l=new z,u=new z;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),x=e.getX(h+1),S=e.getX(h+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,S),l.subVectors(r,s),u.subVectors(i,s),l.cross(u),a.fromBufferAttribute(n,p),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,S),a.add(l),o.add(l),c.add(l),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),l.subVectors(r,s),u.subVectors(i,s),l.cross(u),n.setXYZ(h+0,l.x,l.y,l.z),n.setXYZ(h+1,l.x,l.y,l.z),n.setXYZ(h+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,o){let{array:c,itemSize:l,normalized:u}=a,h=new c.constructor(o.length*l),d=0,p=0;for(let x=0,S=o.length;x<S;x++){if(a.isInterleavedBufferAttribute)d=o[x]*a.data.stride+a.offset;else d=o[x]*l;for(let m=0;m<l;m++)h[p++]=c[d++]}return new vt(h,l,u)}if(this.index===null)return Ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new wt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],c=e(o,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let o=[],c=s[a];for(let l=0,u=c.length;l<u;l++){let h=c[l],d=e(h,n);o.push(d)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)if(o[c]!==void 0)e[c]=o[c];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],l=[];for(let u=0,h=c.length;u<h;u++){let d=c[u];l.push(d.toJSON(e.data))}if(l.length>0)i[o]=l,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(t))}let s=e.morphAttributes;for(let c in s){let l=[],u=s[c];for(let h=0,d=u.length;h<d;h++)l.push(u[h].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,l=r.length;c<l;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gi{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=Jh(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=this.array.slice(0).buffer;let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=Jh(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Jh(e){if(e.buffer._uuid===void 0)e.buffer._uuid=Jn();if(e.byteOffset===0&&e.byteLength===e.buffer.byteLength)return e.buffer._uuid;return e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var en=new z;class Zn{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?ja(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];if(this.normalized)t=this._denormalize(t);return t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];if(this.normalized)t=this._denormalize(t);return t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];if(this.normalized)t=this._denormalize(t);return t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];if(this.normalized)t=this._denormalize(t);return t}setXY(e,t,n){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ar("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.clone(e);return new Zn(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(e){if(e===void 0){Ar("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yl(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sl(e,this.data.array)}}var cc=new z,Dm=new z,Fm=new Oe;class Wn{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=cc.subVectors(n,t).cross(Dm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(cc),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fm.getNormalMatrix(e),i=this.coplanarPoint(cc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Nm=0;class hn extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Ae(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ae(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Le().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Wn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Ue().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var di=new z,lc=new z,xa=new z,_a=new z;class Zs{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){lc.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),_a.copy(this.origin).sub(lc);let s=e.distanceTo(t)*.5,r=-this.direction.dot(xa),a=_a.dot(this.direction),o=-_a.dot(xa),c=_a.lengthSq(),l=Math.abs(1-r*r),u,h,d,p;if(l>0)if(u=r*o-a,h=r*a-o,p=s*l,u>=0)if(h>=-p)if(h<=p){let x=1/l;u*=x,h*=x,d=u*(u+r*h+2*a)+h*(r*u+h+2*o)+c}else h=s,u=Math.max(0,-(r*h+a)),d=-u*u+h*(h+2*o)+c;else h=-s,u=Math.max(0,-(r*h+a)),d=-u*u+h*(h+2*o)+c;else if(h<=-p)u=Math.max(0,-(-r*s+a)),h=u>0?-s:Math.min(Math.max(-s,-o),s),d=-u*u+h*(h+2*o)+c;else if(h<=p)u=0,h=Math.min(Math.max(-s,-o),s),d=h*(h+2*o)+c;else u=Math.max(0,-(r*s+a)),h=u>0?s:Math.min(Math.max(-s,-o),s),d=-u*u+h*(h+2*o)+c;else h=r>0?-s:s,u=Math.max(0,-(r*h+a)),d=-u*u+h*(h+2*o)+c;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(lc).addScaledVector(xa,h);return d}intersectSphere(e,t){if(e.radius<0)return null;di.subVectors(e.center,this.origin);let n=di.dot(this.direction),i=di.dot(di)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,h=this.origin;if(c>=0)n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c;else n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c;if(l>=0)s=(e.min.y-h.y)*l,r=(e.max.y-h.y)*l;else s=(e.max.y-h.y)*l,r=(e.min.y-h.y)*l;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)a=(e.min.z-h.z)*u,o=(e.max.z-h.z)*u;else a=(e.max.z-h.z)*u,o=(e.min.z-h.z)*u;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:c,z:l}=a,u=e.x-r.x,h=e.y-r.y,d=e.z-r.z,p=t.x-r.x,x=t.y-r.y,S=t.z-r.z,m=n.x-r.x,f=n.y-r.y,b=n.z-r.z,v=Math.abs(o),_=Math.abs(c),A=Math.abs(l),E,g,y,T,L,P,D,k,R,G,U,I;if(v>=_&&v>=A)if(y=o,P=u,R=p,I=m,o>=0)E=c,g=l,T=h,L=d,D=x,k=S,G=f,U=b;else E=l,g=c,T=d,L=h,D=S,k=x,G=b,U=f;else if(_>=A)if(y=c,P=h,R=x,I=f,c>=0)E=l,g=o,T=d,L=u,D=S,k=p,G=b,U=m;else E=o,g=l,T=u,L=d,D=p,k=S,G=m,U=b;else if(y=l,P=d,R=S,I=b,l>=0)E=o,g=c,T=u,L=h,D=p,k=x,G=m,U=f;else E=c,g=o,T=h,L=u,D=x,k=p,G=f,U=m;if(y===0)return null;let q=E/y,O=g/y,Y=1/y,ee=T-q*P,fe=L-O*P,J=D-q*R,se=k-O*R,_e=G-q*I,Pe=U-O*I,Re=_e*se-Pe*J,ve=ee*Pe-fe*_e,st=J*fe-se*ee;if(i){if(Re<0||ve<0||st<0)return null}else if((Re<0||ve<0||st<0)&&(Re>0||ve>0||st>0))return null;let Xe=Re+ve+st;if(Xe===0)return null;let ze=Y*(Re*P+ve*R+st*I);if(Xe>0?ze<0:ze>0)return null;return this.at(ze/Xe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class zn extends hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Zh=new Ne,ns=new Zs,va=new nn,$h=new z,ya=new z,Sa=new z,Ma=new z,hc=new z,wa=new z,Qh=new z,Ta=new z;class nt extends pt{constructor(e=new wt,t=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){wa.set(0,0,0);for(let o=0,c=s.length;o<c;o++){let l=a[o],u=s[o];if(l===0)continue;if(hc.fromBufferAttribute(u,e),r)wa.addScaledVector(hc,l);else wa.addScaledVector(hc.sub(t),l)}t.add(wa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(va.copy(n.boundingSphere),va.applyMatrix4(s),ns.copy(e.ray).recast(e.near),va.containsPoint(ns.origin)===!1){if(ns.intersectSphere(va,$h)===null)return;if(ns.origin.distanceToSquared($h)>(e.far-e.near)**2)return}if(Zh.copy(s).invert(),ns.copy(e.ray).applyMatrix4(Zh),n.boundingBox!==null){if(ns.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,ns)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,{groups:h,drawRange:d}=s;if(a!==null)if(Array.isArray(r))for(let p=0,x=h.length;p<x;p++){let S=h[p],m=r[S.materialIndex],f=Math.max(S.start,d.start),b=Math.min(a.count,Math.min(S.start+S.count,d.start+d.count));for(let v=f,_=b;v<_;v+=3){let A=a.getX(v),E=a.getX(v+1),g=a.getX(v+2);if(i=Aa(this,m,e,n,c,l,u,A,E,g),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let S=p,m=x;S<m;S+=3){let f=a.getX(S),b=a.getX(S+1),v=a.getX(S+2);if(i=Aa(this,r,e,n,c,l,u,f,b,v),i)i.faceIndex=Math.floor(S/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let p=0,x=h.length;p<x;p++){let S=h[p],m=r[S.materialIndex],f=Math.max(S.start,d.start),b=Math.min(o.count,Math.min(S.start+S.count,d.start+d.count));for(let v=f,_=b;v<_;v+=3){let A=v,E=v+1,g=v+2;if(i=Aa(this,m,e,n,c,l,u,A,E,g),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let S=p,m=x;S<m;S+=3){let f=S,b=S+1,v=S+2;if(i=Aa(this,r,e,n,c,l,u,f,b,v),i)i.faceIndex=Math.floor(S/3),t.push(i)}}}}function Um(e,t,n,i,s,r,a,o){let c;if(t.side===1)c=i.intersectTriangle(a,r,s,!0,o);else c=i.intersectTriangle(s,r,a,t.side===0,o);if(c===null)return null;Ta.copy(o),Ta.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ta);if(l<n.near||l>n.far)return null;return{distance:l,point:Ta.clone(),object:e}}function Aa(e,t,n,i,s,r,a,o,c,l){e.getVertexPosition(o,ya),e.getVertexPosition(c,Sa),e.getVertexPosition(l,Ma);let u=Um(e,t,n,i,ya,Sa,Ma,Qh);if(u){let h=new z;if(Tn.getBarycoord(Qh,ya,Sa,Ma,h),s)u.uv=Tn.getInterpolatedAttribute(s,o,c,l,h,new Ue);if(r)u.uv1=Tn.getInterpolatedAttribute(r,o,c,l,h,new Ue);if(a){if(u.normal=Tn.getInterpolatedAttribute(a,o,c,l,h,new z),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let d={a:o,b:c,c:l,normal:new z,materialIndex:0};Tn.getNormal(ya,Sa,Ma,d.normal),u.face=d,u.barycoord=h}return u}var _r=new Ze,eu=new Ze,tu=new Ze,Om=new Ze,nu=new Ne,Ea=new z,uc=new nn,iu=new Ne,dc=new Zs;class to extends nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;if(this.boundingBox===null)this.boundingBox=new vn;this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ea),this.boundingBox.expandByPoint(Ea)}computeBoundingSphere(){let e=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new nn;this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ea),this.boundingSphere.expandByPoint(Ea)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;if(n===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(uc.copy(this.boundingSphere),uc.applyMatrix4(i),e.ray.intersectsSphere(uc)===!1)return;if(iu.copy(i).invert(),dc.copy(e.ray).applyMatrix4(iu),this.boundingBox!==null){if(dc.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(e,t,dc)}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){if(this.skeleton=e,t===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld;this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ze,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();if(s!==1/0)e.multiplyScalar(s);else e.set(1,0,0,0);t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else Ae("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;if(eu.fromBufferAttribute(i.attributes.skinIndex,e),tu.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4)_r.copy(t),t.set(0,0,0,0);else _r.set(t.x,t.y,t.z,1),t.set(0,0,0);_r.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let r=tu.getComponent(s);if(r!==0){let a=eu.getComponent(s);nu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Om.copy(_r).applyMatrix4(nu),r)}}if(t.isVector4)t.w=_r.w;return t.applyMatrix4(this.bindMatrixInverse)}}class Dr extends pt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Fr extends bt{constructor(e=null,t=1,n=1,i,s,r,a,o,c=1003,l=1003,u,h){super(null,r,a,o,c,l,i,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var su=new Ne,Bm=new Ne;class Nr{constructor(e=[],t=[]){this.uuid=Jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ae("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ne;if(this.bones[e])n.copy(this.bones[e].matrixWorld).invert();this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];if(n)n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];if(n){if(n.parent&&n.parent.isBone)n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld);else n.matrix.copy(n.matrixWorld);n.matrix.decompose(n.position,n.quaternion,n.scale)}}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let a=e[s]?e[s].matrixWorld:Bm;su.multiplyMatrices(a,t[s]),su.toArray(n,s*16)}if(i!==null)i.needsUpdate=!0}clone(){return new Nr(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Fr(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],r=t[s];if(r===void 0)Ae("Skeleton: No bone found with UUID:",s),r=new Dr;this.bones.push(r),this.boneInverses.push(new Ne().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let r=t[i];e.bones.push(r.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}}class tn extends vt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Us=new Ne,ru=new Ne,Ra=[],au=new vn,km=new Ne,vr=new nt,yr=new nn;class Ur extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,km)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new vn;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),au.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(au)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new nn;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),yr.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(yr.copy(this.boundingSphere),yr.applyMatrix4(n),e.ray.intersectsSphere(yr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Us),ru.multiplyMatrices(n,Us),vr.matrixWorld=ru,vr.raycast(e,Ra);for(let r=0,a=Ra.length;r<a;r++){let o=Ra[r];o.instanceId=s,o.object=this,t.push(o)}Ra.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Fr(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var is=new nn,zm=new Ue(.5,.5),Ca=new z;class as{constructor(e=new Wn,t=new Wn,n=new Wn,i=new Wn,s=new Wn,r=new Wn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],u=s[5],h=s[6],d=s[7],p=s[8],x=s[9],S=s[10],m=s[11],f=s[12],b=s[13],v=s[14],_=s[15];if(i[0].setComponents(c-r,d-l,m-p,_-f).normalize(),i[1].setComponents(c+r,d+l,m+p,_+f).normalize(),i[2].setComponents(c+a,d+u,m+x,_+b).normalize(),i[3].setComponents(c-a,d-u,m-x,_-b).normalize(),n)i[4].setComponents(o,h,S,v).normalize(),i[5].setComponents(c-o,d-h,m-S,_-v).normalize();else if(i[4].setComponents(c-o,d-h,m-S,_-v).normalize(),t===2e3)i[5].setComponents(c+o,d+h,m+S,_+v).normalize();else if(t===2001)i[5].setComponents(o,h,S,v).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);let t=zm.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ca.x=i.normal.x>0?e.max.x:e.min.x,Ca.y=i.normal.y>0?e.max.y:e.min.y,Ca.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var ou=new Ne;class no{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(ou.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new as;n[i].setFromProjectionMatrix(ou,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new as;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new no().copy(this)}}class Or extends hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var Ua=new z,Oa=new z,cu=new Ne,Sr=new Zs,Pa=new nn,fc=new z,lu=new z;class $s extends pt{constructor(e=new wt,t=new Or){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Ua.fromBufferAttribute(t,i-1),Oa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ua.distanceTo(Oa);e.setAttribute("lineDistance",new ut(n,1))}else Ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Pa.copy(n.boundingSphere),Pa.applyMatrix4(i),Pa.radius+=s,e.ray.intersectsSphere(Pa)===!1)return;cu.copy(i).invert(),Sr.copy(e.ray).applyMatrix4(cu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,c=this.isLineSegments?2:1,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),p=Math.min(l.count,r.start+r.count);for(let x=d,S=p-1;x<S;x+=c){let m=l.getX(x),f=l.getX(x+1),b=Ia(this,e,Sr,o,m,f,x);if(b)t.push(b)}if(this.isLineLoop){let x=l.getX(p-1),S=l.getX(d),m=Ia(this,e,Sr,o,x,S,p-1);if(m)t.push(m)}}else{let d=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let x=d,S=p-1;x<S;x+=c){let m=Ia(this,e,Sr,o,x,x+1,x);if(m)t.push(m)}if(this.isLineLoop){let x=Ia(this,e,Sr,o,p-1,d,p-1);if(x)t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ia(e,t,n,i,s,r,a){let o=e.geometry.attributes.position;if(Ua.fromBufferAttribute(o,s),Oa.fromBufferAttribute(o,r),n.distanceSqToSegment(Ua,Oa,fc,lu)>i)return;fc.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(fc);if(l<t.near||l>t.far)return;return{distance:l,point:lu.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var hu=new z,uu=new z;class io extends $s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)hu.fromBufferAttribute(t,i),uu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+hu.distanceTo(uu);e.setAttribute("lineDistance",new ut(n,1))}else Ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class so extends $s{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Br extends hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var du=new Ne,gc=new Zs,La=new nn,Da=new z;class ro extends pt{constructor(e=new wt,t=new Br){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(La.copy(n.boundingSphere),La.applyMatrix4(i),La.radius+=s,e.ray.intersectsSphere(La)===!1)return;du.copy(i).invert(),gc.copy(e.ray).applyMatrix4(du);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,c=n.index,u=n.attributes.position;if(c!==null){let h=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let p=h,x=d;p<x;p++){let S=c.getX(p);Da.fromBufferAttribute(u,S),fu(Da,S,o,i,e,t,this)}}else{let h=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let p=h,x=d;p<x;p++)Da.fromBufferAttribute(u,p),fu(Da,p,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function fu(e,t,n,i,s,r,a){let o=gc.distanceSqToPoint(e);if(o<n){let c=new z;gc.closestPointToPoint(e,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ao extends bt{constructor(e=[],t=301,n,i,s,r,a,o,c,l){super(e,t,n,i,s,r,a,o,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Qs extends bt{constructor(e,t,n,i,s,r,a,o,c){super(e,t,n,i,s,r,a,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ui extends bt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,c,l=1026,u=1){if(l!==1026&&l!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,i,s,r,a,o,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class oo extends Ui{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,c=1026){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,i,s,r,a,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class co extends bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class er extends wt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],c=[],l=[],u=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,r,s,0),p("z","y","x",1,-1,n,t,-e,r,s,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(u,2));function p(x,S,m,f,b,v,_,A,E,g,y){let T=v/E,L=_/g,P=v/2,D=_/2,k=A/2,R=E+1,G=g+1,U=0,I=0,q=new z;for(let O=0;O<G;O++){let Y=O*L-D;for(let ee=0;ee<R;ee++){let fe=ee*T-P;q[x]=fe*f,q[S]=Y*b,q[m]=k,c.push(q.x,q.y,q.z),q[x]=0,q[S]=0,q[m]=A>0?1:-1,l.push(q.x,q.y,q.z),u.push(ee/E),u.push(1-O/g),U+=1}}for(let O=0;O<g;O++)for(let Y=0;Y<E;Y++){let ee=h+Y+R*O,fe=h+Y+R*(O+1),J=h+(Y+1)+R*(O+1),se=h+(Y+1)+R*O;o.push(ee,fe,se),o.push(fe,J,se),I+=6}a.addGroup(d,I,y),d+=I,h+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new er(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class lo extends wt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],c=new z,l=new Ue;r.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),r.push(c.x,c.y,c.z),a.push(0,0,1),l.x=(r[h]/e+1)/2,l.y=(r[h+1]/e+1)/2,o.push(l.x,l.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Gn extends wt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),c=a+1,l=o+1,u=e/a,h=t/o,d=[],p=[],x=[],S=[];for(let m=0;m<l;m++){let f=m*h-r;for(let b=0;b<c;b++){let v=b*u-s;p.push(v,-f,0),x.push(0,0,1),S.push(b/a),S.push(1-m/o)}}for(let m=0;m<o;m++)for(let f=0;f<a;f++){let b=f+c*m,v=f+c*(m+1),_=f+1+c*(m+1),A=f+1+c*m;d.push(b,v,A),d.push(v,_,A)}this.setIndex(d),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.width,e.height,e.widthSegments,e.heightSegments)}}class kr extends wt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),c=0,l=[],u=new z,h=new z,d=[],p=[],x=[],S=[];for(let m=0;m<=n;m++){let f=[],b=m/n,v=r+b*a,_=e*Math.cos(v),A=Math.sqrt(e*e-_*_),E=0;if(m===0&&r===0)E=.5/t;else if(m===n&&o===Math.PI)E=-.5/t;for(let g=0;g<=t;g++){let y=g/t,T=i+y*s;u.x=-A*Math.cos(T),u.y=_,u.z=A*Math.sin(T),p.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),S.push(y+E,1-b),f.push(c++)}l.push(f)}for(let m=0;m<n;m++)for(let f=0;f<t;f++){let b=l[m][f+1],v=l[m][f],_=l[m+1][f],A=l[m+1][f+1];if(m!==0||r>0)d.push(b,v,A);if(m!==n-1||o<Math.PI)d.push(v,_,A)}this.setIndex(d),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Al extends hn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Le(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function ds(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(pu(s))if(s.isRenderTargetTexture)Ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(pu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function $t(e){let t={};for(let n=0;n<e.length;n++){let i=ds(e[n]);for(let s in i)t[s]=i[s]}return t}function pu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Gm(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function El(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return We.workingColorSpace}var Sd={clone:ds,merge:$t},Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class un extends hn{constructor(e){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=Vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=Gm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ze().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ne().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class zr extends un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class tr extends hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dn extends tr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return ss('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ss('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Rl extends hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Cl extends hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Pi(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Mr(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Wm(e){function t(s,r){return e[s]-e[r]}let n=e.length,i=Array(n);for(let s=0;s!==n;++s)i[s]=s;return i.sort(t),i}function mu(e,t,n){let i=e.length,s=new e.constructor(i);for(let r=0,a=0;a!==i;++r){let o=n[r]*t;for(let c=0;c!==t;++c)s[a++]=e[o+c]}return s}function qm(e,t,n,i){let s=1,r=e[0];while(r!==void 0&&r[i]===void 0)r=e[s++];if(r===void 0)return;let a=r[i];if(a===void 0)return;if(Array.isArray(a))do{if(a=r[i],a!==void 0)t.push(r.time),n.push(...a);r=e[s++]}while(r!==void 0);else if(a.toArray!==void 0)do{if(a=r[i],a!==void 0)t.push(r.time),a.toArray(n,n.length);r=e[s++]}while(r!==void 0);else do{if(a=r[i],a!==void 0)t.push(r.time),n.push(a);r=e[s++]}while(r!==void 0)}class bi{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let r;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}r=t.length;break n}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break t}r=n,n=0;break n}break e}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Pl extends bi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(o-n),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),x=p*p,S=x*p,m=-h*S+2*h*x-h*p,f=(1+h)*S+(-1.5-2*h)*x+(-.5+h)*p+1,b=(-1-d)*S+(1.5+d)*x+.5*p,v=d*S-d*x;for(let _=0;_!==a;++_)s[_]=m*r[l+_]+f*r[c+_]+b*r[o+_]+v*r[u+_];return s}}class ho extends bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=(n-t)/(i-t),u=1-l;for(let h=0;h!==a;++h)s[h]=r[c+h]*u+r[o+h]*l;return s}}class Il extends bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ll extends bi{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=this.inTangents,u=this.outTangents;if(!l||!u){let p=(n-t)/(i-t),x=1-p;for(let S=0;S!==a;++S)s[S]=r[c+S]*x+r[o+S]*p;return s}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let x=r[c+p],S=r[o+p],m=d*h+p*2,f=u[m],b=u[m+1],v=e*h+p*2,_=l[v],A=l[v+1],E=Km(n,t,f,_,i);s[p]=Md(E,x,b,A,S)}return s}}function Md(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Xm(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Km(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Md(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let c=Xm(r,t,n,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}class yn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pi(t,this.TimeBufferType),this.values=Pi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Pi(e.times,Array),values:Pi(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Mr(e.settings))n.settings={inTangents:Pi(e.settings.inTangents,Array),outTangents:Pi(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ll(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Ae("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Mr(this.settings))gu(this.settings.inTangents,e),gu(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Mr(this.settings))bu(this.settings.inTangents,e),bu(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Fe("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Fe("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Fe("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){Fe("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(sm(i))for(let a=0,o=i.length;a!==o;++a){let c=i[a];if(isNaN(c)){Fe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,c=e[a],l=e[a+1];if(c!==l&&(a!==1||c!==e[0]))if(!i){let u=a*n,h=u-n,d=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[h+p]||x!==t[d+p]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let u=a*n,h=r*n;for(let d=0;d!==n;++d)t[h+d]=t[u+d]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,c=0;c!==n;++c)t[o+c]=t[a+c];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Mr(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function gu(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function bu(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=2301;class Oi extends yn{constructor(e,t,n){super(e,t,n)}}Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=2300;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;class uo extends yn{constructor(e,t,n,i){super(e,t,n,i)}}uo.prototype.ValueTypeName="color";class Bi extends yn{constructor(e,t,n,i){super(e,t,n,i)}}Bi.prototype.ValueTypeName="number";class Dl extends bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),c=e*a;for(let l=c+a;c!==l;c+=4)Mt.slerpFlat(s,0,r,c-a,r,c,o);return s}}class ki extends yn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}}ki.prototype.ValueTypeName="quaternion";ki.prototype.InterpolantFactoryMethodSmooth=void 0;class zi extends yn{constructor(e,t,n){super(e,t,n)}}zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=2300;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;class fs extends yn{constructor(e,t,n,i){super(e,t,n,i)}}fs.prototype.ValueTypeName="vector";class Vs{constructor(e="",t=-1,n=[],i=2500){if(this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Jn(),this.userData={},this.duration<0)this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(jm(n[r]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=n.length;s!==r;++s)t.push(yn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,r=[];for(let a=0;a<s;a++){let o=[],c=[];o.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let l=Wm(o);if(o=mu(o,1,l),c=mu(c,1,l),!i&&o[0]===0)o.push(s),c.push(c[0]);r.push(new Bi(".morphTargetInfluences["+t[a].name+"]",o,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,o=e.length;a<o;a++){let c=e[a],l=c.name.match(s);if(l&&l.length>1){let u=l[1],h=i[u];if(!h)i[u]=h=[];h.push(c)}}let r=[];for(let a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return r}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Ym(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Bi;case"vector":case"vector2":case"vector3":case"vector4":return fs;case"color":return uo;case"quaternion":return ki;case"bool":case"boolean":return Oi;case"string":return zi}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function jm(e){if(e.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Ym(e.type);if(e.times===void 0){let i=[],s=[];qm(e.keys,i,s,"value"),e.times=i,e.values=s}let n;if(t.parse!==void 0)n=t.parse(e);else n=new t(e.name,e.times,e.values,e.interpolation);if(Mr(e.settings))n.settings={inTangents:Pi(e.settings.inTangents,Float32Array),outTangents:Pi(e.settings.outTangents,Float32Array)};return n}var qn={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;if(xu(e))return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;if(xu(e))return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function xu(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch(t){return!1}}class Fl{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(l){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(l,r,a)}s=!0},this.itemEnd=function(l){if(r++,i.onProgress!==void 0)i.onProgress(l,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(l){if(i.onError!==void 0)i.onError(l)},this.resolveURL=function(l){if(l=l.normalize("NFC"),o)return o(l);return l},this.setURLModifier=function(l){return o=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){let u=c.indexOf(l);if(u!==-1)c.splice(u,2);return this},this.getHandler=function(l){for(let u=0,h=c.length;u<h;u+=2){let d=c[u],p=c[u+1];if(d.global)d.lastIndex=0;if(d.test(l))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var wd=new Fl;class xi{constructor(e){if(this.manager=e!==void 0?e:wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var fi={};class Td extends Error{constructor(e,t){super(e),this.response=t}}class Gr extends xi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=qn.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{if(t)t(s);this.manager.itemEnd(e)},0);return}if(fi[e]!==void 0){fi[e].push({onLoad:t,onProgress:n,onError:i});return}fi[e]=[],fi[e].push({onLoad:t,onProgress:n,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,o=this.responseType;fetch(r).then((c)=>{if(c.status===200||c.status===0){if(c.status===0)Ae("FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let l=fi[e],u=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,x=0,S=new ReadableStream({start(m){f();function f(){u.read().then(({done:b,value:v})=>{if(b)m.close();else{x+=v.byteLength;let _=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let A=0,E=l.length;A<E;A++){let g=l[A];if(g.onProgress)g.onProgress(_)}m.enqueue(v),f()}},(b)=>{m.error(b)})}}});return new Response(S)}else throw new Td(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then((c)=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((l)=>new DOMParser().parseFromString(l,a));case"json":return c.json();default:if(a==="")return c.text();else{let u=/charset="?([^;"\s]*)"?/i.exec(a),h=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then((p)=>d.decode(p))}}}).then((c)=>{qn.add(`file:${e}`,c);let l=fi[e];delete fi[e];for(let u=0,h=l.length;u<h;u++){let d=l[u];if(d.onLoad)d.onLoad(c)}}).catch((c)=>{let l=fi[e];if(l===void 0)throw this.manager.itemError(e),c;delete fi[e];for(let u=0,h=l.length;u<h;u++){let d=l[u];if(d.onError)d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var Os=new WeakMap;class Nl extends xi{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=qn.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let u=Os.get(r);if(u===void 0)u=[],Os.set(r,u);u.push({onLoad:t,onError:i})}return r}let a=Gs("img");function o(){if(l(),t)t(this);let u=Os.get(this)||[];for(let h=0;h<u.length;h++){let d=u[h];if(d.onLoad)d.onLoad(this)}Os.delete(this),s.manager.itemEnd(e)}function c(u){if(l(),i)i(u);qn.remove(`image:${e}`);let h=Os.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];if(p.onError)p.onError(u)}Os.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function l(){a.removeEventListener("load",o,!1),a.removeEventListener("error",c,!1)}if(a.addEventListener("load",o,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)a.crossOrigin=this.crossOrigin}return qn.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class fo extends xi{constructor(e){super(e)}load(e,t,n,i){let s=new bt,r=new Nl(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){if(s.image=a,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class Hr extends pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var pc=new Ne,_u=new z,vu=new z;class Vr{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_u.setFromMatrixPosition(e.matrixWorld),t.position.copy(_u),vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(pc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,c=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1);else t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1);t.multiply(pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Fa=new z,Na=new Mt,Vn=new z;class nr extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Fa,Na,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Fa,Na,Vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){if(super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Fa,Na,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Fa,Na,Vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var Ci=new z,yu=new Ue,Su=new Ue;class Gt extends nr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,yu,Su),t.subVectors(Su,yu)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:c}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/c,i*=r.width/o,n*=r.height/c}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ad extends Vr{constructor(){super(new Gt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=rs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;if(n!==t.fov||i!==t.aspect||s!==t.far)t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix();super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class po extends Hr{constructor(e,t,n=0,i=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Ad}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);if(t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture)t.object.map=this.map.toJSON(e).uuid;return t.object.shadow=this.shadow.toJSON(),t}}class Ed extends Vr{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0}}class mo extends Hr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ed}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class ir extends nr{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=l*this.view.offsetY,o=a-l*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Rd extends Vr{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ps extends Hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new Rd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Gi{static extractUrlBase(e){let t=e.lastIndexOf("/");if(t===-1)return"./";return e.slice(0,t+1)}static resolveURL(e,t){if(typeof e!=="string"||e==="")return"";if(/^https?:\/\//i.test(t)&&/^\//.test(e))t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(e))return e;if(/^data:.*,.*$/i.test(e))return e;if(/^blob:.*$/i.test(e))return e;return t+e}}class sr extends wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}var mc=new WeakMap;class go extends xi{constructor(e){if(super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")Ae("ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")Ae("ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=qn.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then((c)=>{if(mc.has(r)===!0){if(i)i(mc.get(r));s.manager.itemError(e),s.manager.itemEnd(e)}else{if(t)t(c);s.manager.itemEnd(e)}});return}setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){if(qn.add(`image-bitmap:${e}`,c),t)t(c);return s.manager.itemEnd(e),c}).catch(function(c){if(i)i(c);mc.set(o,c),qn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});qn.add(`image-bitmap:${e}`,o),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var Bs=-90,ks=1;class Wr extends pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Gt(Bs,ks,e,t);i.layers=this.layers,this.add(i);let s=new Gt(Bs,ks,e,t);s.layers=this.layers,this.add(s);let r=new Gt(Bs,ks,e,t);r.layers=this.layers,this.add(r);let a=new Gt(Bs,ks,e,t);a.layers=this.layers,this.add(a);let o=new Gt(Bs,ks,e,t);o.layers=this.layers,this.add(o);let c=new Gt(Bs,ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,c,l]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let S=!1;if(e.isWebGLRenderer===!0)S=e.state.buffers.depth.getReversed();else S=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),S&&e.autoClear===!1)e.clearDepth();e.render(t,l),e.setRenderTarget(u,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Ul extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Ol{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,r;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,r=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,r=this.cumulativeWeight;if(r===0){for(let a=0;a!==i;++a)n[s+a]=n[a];r=t}else{r+=t;let a=t/r;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=r}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;if(this.cumulativeWeightAdditive===0)this._setIdentity();this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let o=t*this._origIndex;this._mixBufferRegion(n,i,o,1-s,t)}if(r>0)this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let o=t,c=t+t;o!==c;++o)if(n[o]!==n[o+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,r=i;s!==r;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let r=0;r!==s;++r)e[t+r]=e[n+r]}_slerp(e,t,n,i){Mt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let r=this._workIndex*s;Mt.multiplyQuaternionsFlat(e,r,e,t,e,n),Mt.slerpFlat(e,t,e,t,e,r,i)}_lerp(e,t,n,i,s){let r=1-i;for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]*r+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let r=0;r!==s;++r){let a=t+r;e[a]=e[a]+e[n+r]*i}}}var Bl="\\[\\]\\.:\\/",Jm=new RegExp("["+Bl+"]","g"),kl="[^"+Bl+"]",Zm="[^"+Bl.replace("\\.","")+"]",$m=/((?:WC+[\/:])*)/.source.replace("WC",kl),Qm=/(WCOD+)?/.source.replace("WCOD",Zm),eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kl),tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kl),ng=new RegExp("^"+$m+Qm+eg+tg+"$"),ig=["material","materials","bones","map"];class Cd{constructor(e,t,n){let i=n||et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class et{constructor(e,t,n){this.path=t,this.parsedPath=n||et.parseTrackName(t),this.node=et.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new et(e,t,n);else return new et.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jm,"")}static parseTrackName(e){let t=ng.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(ig.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=et.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}et.Composite=Cd;et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};et.prototype.GetterByBindingType=[et.prototype._getValue_direct,et.prototype._getValue_array,et.prototype._getValue_arrayElement,et.prototype._getValue_toArray];et.prototype.SetterByBindingTypeAndVersioning=[[et.prototype._setValue_direct,et.prototype._setValue_direct_setNeedsUpdate,et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[et.prototype._setValue_array,et.prototype._setValue_array_setNeedsUpdate,et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[et.prototype._setValue_arrayElement,et.prototype._setValue_arrayElement_setNeedsUpdate,et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[et.prototype._setValue_fromArray,et.prototype._setValue_fromArray_setNeedsUpdate,et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class zl{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,r=s.length,a=Array(r),o={endingStart:2400,endingEnd:2400};for(let c=0;c!==r;++c){let l=s[c].createInterpolant(null);a[c]=l,l.settings=o}this._interpolantSettings=o,this._interpolants=a,this._propertyBindings=Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,r=s/i,a=i/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,r,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;if(e!==null)this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e);return this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,r=this.timeScale,a=this._timeScaleInterpolant;if(a===null)a=i._lendControlInterpolant(),this._timeScaleInterpolant=a;let o=a.parameterPositions,c=a.sampleValues;return o[0]=s,o[1]=s+n,c[0]=e/r,c[1]=t/r,this}stopWarping(){let e=this._timeScaleInterpolant;if(e!==null)this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e);return this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let o=(e-s)*n;if(o<0||n===0)t=0;else this._startTime=null,t=n*o}t*=this._updateTimeScale(e);let r=this._updateTime(t),a=this._updateWeight(e);if(a>0){let o=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case 2501:for(let l=0,u=o.length;l!==u;++l)o[l].evaluate(r),c[l].accumulateAdditive(a);break;case 2500:default:for(let l=0,u=o.length;l!==u;++l)o[l].evaluate(r),c[l].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];if(t*=i,e>n.parameterPositions[1]){if(this.stopFading(),i===0)this.enabled=!1}}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];if(t*=i,e>n.parameterPositions[1]){if(t===0)this.paused=!0;else{if(this._restoreTimeScale!==null)t=this._restoreTimeScale;this.timeScale=t}this.stopWarping()}}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,r=n===2202;if(e===0){if(s===-1)return i;return r&&(s&1)===1?t-i:i}if(n===2200){if(s===-1)this._loopCount=0,this._setEndings(!0,!0,!1);e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1)if(e>=0)s=0,this._setEndings(!0,this.repetitions===0,r);else this._setEndings(this.repetitions===0,!0,r);if(i>=t||i<0){let a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);let o=this.repetitions-s;if(o<=0){if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1})}else{if(o===1){let c=e<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=s,this.time=i;if(r&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;if(n)i.endingStart=2401,i.endingEnd=2401;else{if(e)i.endingStart=this.zeroSlopeAtStart?2401:2400;else i.endingStart=2402;if(t)i.endingEnd=this.zeroSlopeAtEnd?2401:2400;else i.endingEnd=2402}}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,r=this._weightInterpolant;if(r===null)r=i._lendControlInterpolant(),this._weightInterpolant=r;let a=r.parameterPositions,o=r.sampleValues;return a[0]=s,o[0]=t,a[1]=s+e,o[1]=n,this}}var sg=new Float32Array(1);class Gl extends jn{constructor(e){if(super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,{_propertyBindings:r,_interpolants:a}=e,o=n.uuid,c=this._bindingsByRootAndName,l=c[o];if(l===void 0)l={},c[o]=l;for(let u=0;u!==s;++u){let h=i[u],d=h.name,p=l[d];if(p!==void 0)++p.referenceCount,r[u]=p;else{if(p=r[u],p!==void 0){if(p._cacheIndex===null)++p.referenceCount,this._addInactiveBinding(p,o,d);continue}let x=t&&t._propertyBindings[u].binding.parsedPath;p=new Ol(et.create(n,d,x),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,o,d),r[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];if(s.useCount++===0)this._lendBinding(s),s.saveOriginalState()}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];if(--s.useCount===0)s.restoreOriginalState(),this._takeBackBinding(s)}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,r=s[t];if(r===void 0)r={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=r;else{let a=r.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),r.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,r=this._actionsByClip,a=r[s],o=a.knownActions,c=o[o.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,o[l]=c,o.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,h=(e._localRoot||this._root).uuid;if(delete u[h],o.length===0)delete r[s];this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];if(--s.referenceCount===0)this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,r=i[t];if(r===void 0)r={},i[t]=r;r[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,r=this._bindingsByRootAndName,a=r[i],o=t[t.length-1],c=e._cacheIndex;if(o._cacheIndex=c,t[c]=o,t.pop(),delete a[s],Object.keys(a).length===0)delete r[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];if(n===void 0)n=new ho(new Float32Array(2),new Float32Array(2),1,sg),n.__cacheIndex=t,e[t]=n;return n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,r=typeof e==="string"?Vs.findByName(i,e):e,a=r!==null?r.uuid:e,o=this._actionsByClip[a],c=null;if(n===void 0)if(r!==null)n=r.blendMode;else n=2500;if(o!==void 0){let u=o.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;if(c=o.knownActions[0],r===null)r=c._clip}if(r===null)return null;let l=new zl(this,r,t,n);return this._bindAction(l,c),this._addInactiveAction(l,a,s),l}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e==="string"?Vs.findByName(n,e):e,r=s?s.uuid:e,a=this._actionsByClip[r];if(a!==void 0)return a.actionByRoot[i]||null;return null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),r=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,r);let a=this._bindings,o=this._nActiveBindings;for(let c=0;c!==o;++c)a[c].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let r=s.knownActions;for(let a=0,o=r.length;a!==o;++a){let c=r[a];this._deactivateAction(c);let l=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=l,t[l]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let r in n){let a=n[r].actionByRoot,o=a[t];if(o!==void 0)this._deactivateAction(o),this._removeInactiveAction(o)}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let r in s){let a=s[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);if(n!==null)this._deactivateAction(n),this._removeInactiveAction(n)}}class Pd{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function Hl(e,t,n,i){let s=rg(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function rg(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)Ae("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function $d(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function ag(e){let t=new WeakMap;function n(o,c){let{array:l,usage:u}=o,h=l.byteLength,d=e.createBuffer();e.bindBuffer(c,d),e.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=e.HALF_FLOAT;else if(l instanceof Uint16Array)if(o.isFloat16BufferAttribute)p=e.HALF_FLOAT;else p=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=e.SHORT;else if(l instanceof Uint32Array)p=e.UNSIGNED_INT;else if(l instanceof Int32Array)p=e.INT;else if(l instanceof Int8Array)p=e.BYTE;else if(l instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){let{array:u,updateRanges:h}=c;if(e.bindBuffer(l,o),h.length===0)e.bufferSubData(l,0,u);else{h.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<h.length;p++){let x=h[d],S=h[p];if(S.start<=x.start+x.count+1)x.count=Math.max(x.count,S.start+S.count-x.start);else++d,h[d]=S}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let S=h[p];e.bufferSubData(l,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let c=t.get(o);if(c)e.deleteBuffer(c.buffer),t.delete(o)}function a(o,c){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let u=t.get(o);if(!u||u.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,n(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cg=`#ifdef USE_ALPHAHASH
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
#endif`,lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fg=`#ifdef USE_AOMAP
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
#endif`,pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mg=`#ifdef USE_BATCHING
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
#endif`,gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vg=`#ifdef USE_IRIDESCENCE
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
#endif`,yg=`#ifdef USE_BUMPMAP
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",Og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kg=`#ifdef USE_GRADIENTMAP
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
}`,Yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$g=`#ifdef USE_ENVMAP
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
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i0=`PhysicalMaterial material;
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
#endif`,s0=`uniform sampler2D dfgLUT;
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
}`,r0=`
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g0=`#if defined( USE_POINTS_UV )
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
#endif`,b0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v0=`#if defined( USE_MORPHCOLORS )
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
#endif`,y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`#ifdef USE_MORPHTARGETS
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
#endif`,M0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,C0=`#ifdef USE_NORMALMAP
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
#endif`,P0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q0=`float getShadowMask() {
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
}`,X0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,Y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,J0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eb=`#ifdef USE_TRANSMISSION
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
#endif`,tb=`#ifdef USE_TRANSMISSION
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
#endif`,nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var rb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ab=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ob=`uniform sampler2D t2D;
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
}`,cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lb=`uniform float backgroundBlurriness;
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
}`,hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ub=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,db=`#include <common>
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
}`,fb=`#if DEPTH_PACKING == 3200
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
}`,pb=`#define DISTANCE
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
}`,mb=`#define DISTANCE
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
}`,gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xb=`uniform float scale;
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
}`,_b=`uniform vec3 diffuse;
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
}`,vb=`#include <common>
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
}`,yb=`uniform vec3 diffuse;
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
}`,Sb=`#define LAMBERT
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
}`,Mb=`#define LAMBERT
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
}`,wb=`#define MATCAP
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
}`,Tb=`#define MATCAP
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
}`,Ab=`#define NORMAL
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
}`,Eb=`#define NORMAL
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
}`,Rb=`#define PHONG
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
}`,Cb=`#define PHONG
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
}`,Pb=`#define STANDARD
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
}`,Ib=`#define STANDARD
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
}`,Lb=`#define TOON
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
}`,Db=`#define TOON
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
}`,Fb=`uniform float size;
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
}`,Nb=`uniform vec3 diffuse;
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
}`,Ub=`#include <common>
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
}`,Ob=`uniform vec3 color;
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
}`,Bb=`uniform float rotation;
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
}`,kb=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:og,alphahash_pars_fragment:cg,alphamap_fragment:lg,alphamap_pars_fragment:hg,alphatest_fragment:ug,alphatest_pars_fragment:dg,aomap_fragment:fg,aomap_pars_fragment:pg,batching_pars_vertex:mg,batching_vertex:gg,begin_vertex:bg,beginnormal_vertex:xg,bsdfs:_g,iridescence_fragment:vg,bumpmap_pars_fragment:yg,clipping_planes_fragment:Sg,clipping_planes_pars_fragment:Mg,clipping_planes_pars_vertex:wg,clipping_planes_vertex:Tg,color_fragment:Ag,color_pars_fragment:Eg,color_pars_vertex:Rg,color_vertex:Cg,common:Pg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Lg,displacementmap_vertex:Dg,emissivemap_fragment:Fg,emissivemap_pars_fragment:Ng,colorspace_fragment:Ug,colorspace_pars_fragment:Og,envmap_fragment:Bg,envmap_common_pars_fragment:kg,envmap_pars_fragment:zg,envmap_pars_vertex:Gg,envmap_physical_pars_fragment:$g,envmap_vertex:Hg,fog_vertex:Vg,fog_pars_vertex:Wg,fog_fragment:qg,fog_pars_fragment:Xg,gradientmap_pars_fragment:Kg,lightmap_pars_fragment:Yg,lights_lambert_fragment:jg,lights_lambert_pars_fragment:Jg,lights_pars_begin:Zg,lights_toon_fragment:Qg,lights_toon_pars_fragment:e0,lights_phong_fragment:t0,lights_phong_pars_fragment:n0,lights_physical_fragment:i0,lights_physical_pars_fragment:s0,lights_fragment_begin:r0,lights_fragment_maps:a0,lights_fragment_end:o0,lightprobes_pars_fragment:c0,logdepthbuf_fragment:l0,logdepthbuf_pars_fragment:h0,logdepthbuf_pars_vertex:u0,logdepthbuf_vertex:d0,map_fragment:f0,map_pars_fragment:p0,map_particle_fragment:m0,map_particle_pars_fragment:g0,metalnessmap_fragment:b0,metalnessmap_pars_fragment:x0,morphinstance_vertex:_0,morphcolor_vertex:v0,morphnormal_vertex:y0,morphtarget_pars_vertex:S0,morphtarget_vertex:M0,normal_fragment_begin:w0,normal_fragment_maps:T0,normal_pars_fragment:A0,normal_pars_vertex:E0,normal_vertex:R0,normalmap_pars_fragment:C0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:I0,clearcoat_pars_fragment:L0,iridescence_pars_fragment:D0,opaque_fragment:F0,packing:N0,premultiplied_alpha_fragment:U0,project_vertex:O0,dithering_fragment:B0,dithering_pars_fragment:k0,roughnessmap_fragment:z0,roughnessmap_pars_fragment:G0,shadowmap_pars_fragment:H0,shadowmap_pars_vertex:V0,shadowmap_vertex:W0,shadowmask_pars_fragment:q0,skinbase_vertex:X0,skinning_pars_vertex:K0,skinning_vertex:Y0,skinnormal_vertex:j0,specularmap_fragment:J0,specularmap_pars_fragment:Z0,tonemapping_fragment:$0,tonemapping_pars_fragment:Q0,transmission_fragment:eb,transmission_pars_fragment:tb,uv_pars_fragment:nb,uv_pars_vertex:ib,uv_vertex:sb,worldpos_vertex:rb,background_vert:ab,background_frag:ob,backgroundCube_vert:cb,backgroundCube_frag:lb,cube_vert:hb,cube_frag:ub,depth_vert:db,depth_frag:fb,distance_vert:pb,distance_frag:mb,equirect_vert:gb,equirect_frag:bb,linedashed_vert:xb,linedashed_frag:_b,meshbasic_vert:vb,meshbasic_frag:yb,meshlambert_vert:Sb,meshlambert_frag:Mb,meshmatcap_vert:wb,meshmatcap_frag:Tb,meshnormal_vert:Ab,meshnormal_frag:Eb,meshphong_vert:Rb,meshphong_frag:Cb,meshphysical_vert:Pb,meshphysical_frag:Ib,meshtoon_vert:Lb,meshtoon_frag:Db,points_vert:Fb,points_frag:Nb,shadow_vert:Ub,shadow_frag:Ob,sprite_vert:Bb,sprite_frag:kb},me={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Qn={basic:{uniforms:$t([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:$t([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:$t([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:$t([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:$t([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:$t([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:$t([me.points,me.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:$t([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:$t([me.common,me.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:$t([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:$t([me.sprite,me.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:$t([me.common,me.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:$t([me.lights,me.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Qn.physical={uniforms:$t([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var bo={r:0,b:0,g:0},zb=new Ne,Qd=new Oe;Qd.set(-1,0,0,0,1,0,0,0,1);function Gb(e,t,n,i,s,r){let a=new Le(0),o=s===!0?0:1,c,l,u=null,h=0,d=null;function p(b){let v=b.isScene===!0?b.background:null;if(v&&v.isTexture){let _=b.backgroundBlurriness>0;v=t.get(v,_)}return v}function x(b){let v=!1,_=p(b);if(_===null)m(a,o);else if(_&&_.isColor)m(_,1),v=!0;let A=e.xr.getEnvironmentBlendMode();if(A==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(A==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||v)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function S(b,v){let _=p(v);if(_&&_.isCubeTexture){if(l===void 0)l=new nt(new er(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:ds(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,E,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l);if(l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(zb.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1)l.material.uniforms.backgroundRotation.value.premultiply(Qd);if(l.material.toneMapped=We.getTransfer(_.colorSpace)!==ct,u!==_||h!==_.version||d!==e.toneMapping)l.material.needsUpdate=!0,u=_,h=_.version,d=e.toneMapping;l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)}else if(_&&_.isTexture){if(c===void 0)c=new nt(new Gn(2,2),new un({name:"BackgroundMaterial",uniforms:ds(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c);if(c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=We.getTransfer(_.colorSpace)!==ct,_.matrixAutoUpdate===!0)_.updateMatrix();if(c.material.uniforms.uvTransform.value.copy(_.matrix),u!==_||h!==_.version||d!==e.toneMapping)c.material.needsUpdate=!0,u=_,h=_.version,d=e.toneMapping;c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)}}function m(b,v){b.getRGB(bo,El(e)),n.buffers.color.setClear(bo.r,bo.g,bo.b,v,r)}function f(){if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),o=v,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:x,addToRenderList:S,dispose:f}}function Hb(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(P,D,k,R,G){let U=!1,I=h(P,R,k,D);if(r!==I)r=I,l(r.object);if(U=p(P,R,k,G),U)x(P,R,k,G);if(G!==null)t.update(G,e.ELEMENT_ARRAY_BUFFER);if(U||a){if(a=!1,_(P,D,k,R),G!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(G).buffer)}}function c(){return e.createVertexArray()}function l(P){return e.bindVertexArray(P)}function u(P){return e.deleteVertexArray(P)}function h(P,D,k,R){let G=R.wireframe===!0,U=i[D.id];if(U===void 0)U={},i[D.id]=U;let I=P.isInstancedMesh===!0?P.id:0,q=U[I];if(q===void 0)q={},U[I]=q;let O=q[k.id];if(O===void 0)O={},q[k.id]=O;let Y=O[G];if(Y===void 0)Y=d(c()),O[G]=Y;return Y}function d(P){let D=[],k=[],R=[];for(let G=0;G<n;G++)D[G]=0,k[G]=0,R[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:R,object:P,attributes:{},index:null}}function p(P,D,k,R){let G=r.attributes,U=D.attributes,I=0,q=k.getAttributes();for(let O in q)if(q[O].location>=0){let ee=G[O],fe=U[O];if(fe===void 0){if(O==="instanceMatrix"&&P.instanceMatrix)fe=P.instanceMatrix;if(O==="instanceColor"&&P.instanceColor)fe=P.instanceColor}if(ee===void 0)return!0;if(ee.attribute!==fe)return!0;if(fe&&ee.data!==fe.data)return!0;I++}if(r.attributesNum!==I)return!0;if(r.index!==R)return!0;return!1}function x(P,D,k,R){let G={},U=D.attributes,I=0,q=k.getAttributes();for(let O in q)if(q[O].location>=0){let ee=U[O];if(ee===void 0){if(O==="instanceMatrix"&&P.instanceMatrix)ee=P.instanceMatrix;if(O==="instanceColor"&&P.instanceColor)ee=P.instanceColor}let fe={};if(fe.attribute=ee,ee&&ee.data)fe.data=ee.data;G[O]=fe,I++}r.attributes=G,r.attributesNum=I,r.index=R}function S(){let P=r.newAttributes;for(let D=0,k=P.length;D<k;D++)P[D]=0}function m(P){f(P,0)}function f(P,D){let k=r.newAttributes,R=r.enabledAttributes,G=r.attributeDivisors;if(k[P]=1,R[P]===0)e.enableVertexAttribArray(P),R[P]=1;if(G[P]!==D)e.vertexAttribDivisor(P,D),G[P]=D}function b(){let P=r.newAttributes,D=r.enabledAttributes;for(let k=0,R=D.length;k<R;k++)if(D[k]!==P[k])e.disableVertexAttribArray(k),D[k]=0}function v(P,D,k,R,G,U,I){if(I===!0)e.vertexAttribIPointer(P,D,k,G,U);else e.vertexAttribPointer(P,D,k,R,G,U)}function _(P,D,k,R){S();let G=R.attributes,U=k.getAttributes(),I=D.defaultAttributeValues;for(let q in U){let O=U[q];if(O.location>=0){let Y=G[q];if(Y===void 0){if(q==="instanceMatrix"&&P.instanceMatrix)Y=P.instanceMatrix;if(q==="instanceColor"&&P.instanceColor)Y=P.instanceColor}if(Y!==void 0){let ee=Y.normalized,fe=Y.itemSize,J=t.get(Y);if(J===void 0)continue;let{buffer:se,type:_e,bytesPerElement:Pe}=J,Re=_e===e.INT||_e===e.UNSIGNED_INT||Y.gpuType===Cc;if(Y.isInterleavedBufferAttribute){let ve=Y.data,st=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Xe=Y.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let ze=0;ze<O.locationSize;ze++)f(O.location+ze,ve.meshPerAttribute);if(P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0)R._maxInstanceCount=ve.meshPerAttribute*ve.count}else for(let ze=0;ze<O.locationSize;ze++)m(O.location+ze);e.bindBuffer(e.ARRAY_BUFFER,se);for(let ze=0;ze<O.locationSize;ze++)v(O.location+ze,fe/O.locationSize,_e,ee,st*Pe,(Xe+fe/O.locationSize*ze)*Pe,Re)}else{if(Y.isInstancedBufferAttribute){for(let ve=0;ve<O.locationSize;ve++)f(O.location+ve,Y.meshPerAttribute);if(P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0)R._maxInstanceCount=Y.meshPerAttribute*Y.count}else for(let ve=0;ve<O.locationSize;ve++)m(O.location+ve);e.bindBuffer(e.ARRAY_BUFFER,se);for(let ve=0;ve<O.locationSize;ve++)v(O.location+ve,fe/O.locationSize,_e,ee,fe*Pe,fe/O.locationSize*ve*Pe,Re)}}else if(I!==void 0){let ee=I[q];if(ee!==void 0)switch(ee.length){case 2:e.vertexAttrib2fv(O.location,ee);break;case 3:e.vertexAttrib3fv(O.location,ee);break;case 4:e.vertexAttrib4fv(O.location,ee);break;default:e.vertexAttrib1fv(O.location,ee)}}}}b()}function A(){T();for(let P in i){let D=i[P];for(let k in D){let R=D[k];for(let G in R){let U=R[G];for(let I in U)u(U[I].object),delete U[I];delete R[G]}}delete i[P]}}function E(P){if(i[P.id]===void 0)return;let D=i[P.id];for(let k in D){let R=D[k];for(let G in R){let U=R[G];for(let I in U)u(U[I].object),delete U[I];delete R[G]}}delete i[P.id]}function g(P){for(let D in i){let k=i[D];for(let R in k){let G=k[R];if(G[P.id]===void 0)continue;let U=G[P.id];for(let I in U)u(U[I].object),delete U[I];delete G[P.id]}}}function y(P){for(let D in i){let k=i[D],R=P.isInstancedMesh===!0?P.id:0,G=k[R];if(G===void 0)continue;for(let U in G){let I=G[U];for(let q in I)u(I[q].object),delete I[q];delete G[U]}if(delete k[R],Object.keys(k).length===0)delete i[D]}}function T(){if(L(),a=!0,r===s)return;r=s,l(r.object)}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:m,disableUnusedAttributes:b}}function Vb(e,t,n){let i;function s(c){i=c}function r(c,l){e.drawArrays(i,c,l),n.update(l,i,1)}function a(c,l,u){if(u===0)return;e.drawArraysInstanced(i,c,l,u),n.update(l,i,u)}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let d=0;for(let p=0;p<u;p++)d+=l[p];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Wb(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){if(g!==kn&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(g){let y=g===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(g!==_n&&g!==mi&&!y&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function c(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}if(g==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let l=n.precision!==void 0?n.precision:"highp",u=c(l);if(u!==l)Ae("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u;let h=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&h===!1;if(n.reversedDepthBuffer===!0&&h===!1)Ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&h===!0)Ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:_,maxSamples:A,samples:E}}function qb(e){let t=this,n=null,i=0,s=!1,r=!1,a=new Wn,o=new Oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){n=u(h,d,0)},this.setState=function(h,d,p){let{clippingPlanes:x,clipIntersection:S,clipShadows:m}=h,f=e.get(h);if(!s||x===null||x.length===0||r&&!m)if(r)u(null);else l();else{let b=r?0:i,v=b*4,_=f.clippingState||null;c.value=_,_=u(x,d,v,p);for(let A=0;A!==v;++A)_[A]=n[A];f.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=b}};function l(){if(c.value!==n)c.value=n,c.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function u(h,d,p,x){let S=h!==null?h.length:0,m=null;if(S!==0){if(m=c.value,x!==!0||m===null){let f=p+S*4,b=d.matrixWorldInverse;if(o.getNormalMatrix(b),m===null||m.length<f)m=new Float32Array(f);for(let v=0,_=p;v!==S;++v,_+=4)a.copy(h[v]).applyMatrix4(b,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}class _o extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ao(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new er(5,5,5),s=new un({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:os});s.uniforms.tEquirect.value=t;let r=new nt(i,s),a=t.minFilter;if(t.minFilter===Ht)t.minFilter=Ct;return new Wr(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}var Id=256,Xb=3,Kb=20,ef=256,tf=16,Yb=3,jb=new z,Jb=new Le;class Yr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wr(1,10,null),this._boxMesh=new nt(new er(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:r=256,position:a=jb}=s,o=this._renderer;this._setSize(r);let c=this._allocateTarget(),l=this._getSourceTarget(!0);if(t>0)l.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:h,autoClearDepth:d,autoClearStencil:p}=o,x=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null)e.background=o.getClearColor(Jb);let S=new Wr(n,i,l);if(S.position.copy(a),S.update(o,e),o.autoClear=u,o.autoClearColor=h,o.autoClearDepth=d,o.autoClearStencil=p,e.background=x,t>0)l.texture.mipmapsAutoUpdate=!0,this._blur(c,t);return this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Fd(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Dd(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Id,vl(e))}_fromTexture(e,t){if(e.mapping===Rr||e.mapping===Ks)this._setSize(e.image.length===0?Id:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ld(e,!1,!1),n=Math.log2(e)-Xb;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Ld(t,!0,e)}return this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;if(e.mapping===Rr||e.mapping===Ks){if(this._cubemapMaterial===null)this._cubemapMaterial=Fd();t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Dd();t=this._equirectMaterial}t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Zb(),this._integrationMaterial=$b();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/tf);for(let r=0;r<=n;r++){let a=Yr.lodToRoughness(r,n);if(r>n-Yb)s.roughness.value=a,this._renderCube(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+.5*Math.log2(6/(ef*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=o,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=Qb();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}}function Ld(e,t,n){return new _o(e,{minFilter:Ht,generateMipmaps:t,type:Yn,colorSpace:Zt,depthBuffer:n})}function jr(e,t,n){return new un({name:e,uniforms:t,vertexShader:Ve.cube_vert,fragmentShader:n,side:Jt,blending:os,depthTest:!1,depthWrite:!1})}function Zb(){return jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ef}u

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
	`)}function $b(){return jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tf}},`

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
	`)}function Qb(){return jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kb}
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
	`)}function Dd(){return jr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fd(){return jr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ex(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,p=!1){if(d===null||d===void 0)return null;if(p)return a(d);return r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Ba||p===ka)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let S=new _o(x.height);return S.fromEquirectangularTexture(e,d),t.set(d,S),d.addEventListener("dispose",l),o(S.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,x=p===Ba||p===ka,S=p===Rr||p===Ks;if(x||S){let m=n.get(d),f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f){if(i===null)i=new Yr(e);return m=x?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),m.texture}else if(m!==void 0)return m.texture;else{let b=d.image;if(x&&b&&b.height>0||S&&b&&c(b)){if(i===null)i=new Yr(e);return m=x?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),d.addEventListener("dispose",u),m.texture}else return null}}}return d}function o(d,p){if(p===Ba)d.mapping=Rr;else if(p===ka)d.mapping=Ks;return d}function c(d){let p=0,x=6;for(let S=0;S<x;S++)if(d[S]!==void 0)p++;return p===x}function l(d){let p=d.target;p.removeEventListener("dispose",l);let x=t.get(p);if(x!==void 0)t.delete(p),x.dispose()}function u(d){let p=d.target;p.removeEventListener("dispose",u);let x=n.get(p);if(x!==void 0)n.delete(p),x.dispose()}function h(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:h}}function tx(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)ss("WebGLRenderer: "+i+" extension not supported.");return s}}}function nx(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((x)=>delete s[x]);function o(x){c(x.target)}function c(x){if(x.index!==null)t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let S=r.get(x);if(S)t.remove(S),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function l(x,S){if(s[S.id]!==void 0)return S;return S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),n.memory.geometries++,S}function u(x){let S=x.attributes;for(let m in S)t.update(S[m],e.ARRAY_BUFFER)}function h(x){let S=x.index,m=x.attributes.position,f=0;if(m===void 0)return;let b=S!==null?S.array.length:m.array.length/3-1,_=new(m.count>=65535?eo:Qa)(Math.ceil(b/3)*6,1),A=_.array;if(S!==null){let g=S.array;f=S.version;for(let y=0,T=0;y<b;y+=3){let L=g[y+0],P=g[y+1],D=g[y+2];A[T++]=L,A[T++]=P,A[T++]=P,A[T++]=D,A[T++]=D,A[T++]=L}}else{f=m.version;for(let g=0,y=0;g<b;g+=3){let T=g+0,L=g+1,P=g+2;A[y++]=T,A[y++]=L,A[y++]=L,A[y++]=P,A[y++]=P,A[y++]=T}}_.version=f;let E=r.get(x);if(E)t.remove(E);r.set(x,_)}function d(x){let S=r.get(x);if(S){let m=x.index;if(m!==null){if(S.version<m.version)h(x)}}else h(x);return r.get(x)}function p(){for(let x in s){let S=s[x].deref();if(S!==void 0)c(S)}}return{get:l,update:u,getWireframeAttribute:d,dispose:p}}function ix(e,t,n){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){e.drawElements(i,d,r,h*a),n.update(d,i,1)}function l(h,d,p){if(p===0)return;e.drawElementsInstanced(i,d,r,h*a,p),n.update(d,i,p)}function u(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,p);let S=0;for(let m=0;m<p;m++)S+=d[m];n.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function sx(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function rx(e,t,n){let i=new WeakMap,s=new Ze;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let T=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",T)};if(d!==void 0)d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],v=0;if(p===!0)v=1;if(x===!0)v=2;if(S===!0)v=3;let _=o.attributes.position.count*v,A=1;if(_>t.maxTextureSize)A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize;let E=new Float32Array(_*A*4*h),g=new Za(E,_,A,h);g.type=mi,g.needsUpdate=!0;let y=v*4;for(let L=0;L<h;L++){let P=m[L],D=f[L],k=b[L],R=_*A*4*L;for(let G=0;G<P.count;G++){let U=G*y;if(p===!0)s.fromBufferAttribute(P,G),E[R+U+0]=s.x,E[R+U+1]=s.y,E[R+U+2]=s.z,E[R+U+3]=0;if(x===!0)s.fromBufferAttribute(D,G),E[R+U+4]=s.x,E[R+U+5]=s.y,E[R+U+6]=s.z,E[R+U+7]=0;if(S===!0)s.fromBufferAttribute(k,G),E[R+U+8]=s.x,E[R+U+9]=s.y,E[R+U+10]=s.z,E[R+U+11]=k.itemSize===4?s.w:1}}d={count:h,texture:g,size:new Ue(_,A)},i.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let p=0;for(let S=0;S<l.length;S++)p+=l[S];let x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(e,"morphTargetBaseInfluence",x),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),c.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function ax(e,t,n,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,d=t.get(l,h);if(r.get(d)!==u)t.update(d),r.set(d,u);if(l.isInstancedMesh){if(l.hasEventListener("dispose",c)===!1)l.addEventListener("dispose",c);if(r.get(l)!==u){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);r.set(l,u)}}if(l.isSkinnedMesh){let p=l.skeleton;if(r.get(p)!==u)p.update(),r.set(p,u)}return d}function o(){r=new WeakMap}function c(l){let u=l.target;if(u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:a,dispose:o}}var ox={[Sc]:"LINEAR_TONE_MAPPING",[Mc]:"REINHARD_TONE_MAPPING",[wc]:"CINEON_TONE_MAPPING",[Tc]:"ACES_FILMIC_TONE_MAPPING",[Ec]:"AGX_TONE_MAPPING",[Rc]:"NEUTRAL_TONE_MAPPING",[Ac]:"CUSTOM_TONE_MAPPING"};function cx(e,t,n,i,s,r){let a=new ln(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new wt;u.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ut([0,2,0,0,2,0],2));let h=new zr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new nt(u,h),p=new ir(-1,1,1,-1,0,1),x=null,S=null,m=!1,f,b=null,v=[],_=!1;this.setSize=function(A,E){if(a.setSize(A,E),o!==null)o.setSize(A,E);if(c!==null)c.setSize(A,E);for(let g=0;g<v.length;g++){let y=v[g];if(y.setSize)y.setSize(A,E)}},this.setEffects=function(A){v=A,_=v.length>0&&v[0].isRenderPass===!0;let{width:E,height:g}=a;if(v.length>0&&o===null)o=new ln(E,g,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),c=new ln(E,g,{type:Yn,depthBuffer:!1,stencilBuffer:!1});let y=s===!0&&v.some((T)=>T.needsDepthTexture===!0);if(y!==(a.depthTexture!==null)){if(y===!0&&l===null){if(l=new Ui(E,g),r===!0)l.format=Di,l.type=ls}a.dispose(),a.depthTexture=y?l:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y}for(let T=0;T<v.length;T++){let L=v[T];if(L.setSize)L.setSize(E,g);if(y&&L.needsDepthTexture===!0&&L.setDepthTexture)L.setDepthTexture(l)}},this.begin=function(A,E){if(m)return!1;if(A.toneMapping===On&&v.length===0)return!1;if(b=E,E!==null){let{width:g,height:y}=E;if(a.width!==g||a.height!==y)this.setSize(g,y)}if(_===!1)A.setRenderTarget(a);return f=A.toneMapping,A.toneMapping=On,!0},this.hasRenderPass=function(){return _},this.end=function(A,E){A.toneMapping=f,m=!0;let g=a,y=o;for(let T=0;T<v.length;T++){let L=v[T];if(L.enabled===!1)continue;if(L.render(A,y,g,E),L.needsSwap!==!1)g=y,y=y===o?c:o}if(x!==A.outputColorSpace||S!==A.toneMapping){if(x=A.outputColorSpace,S=A.toneMapping,h.defines={},We.getTransfer(x)===ct)h.defines.SRGB_TRANSFER="";let T=ox[S];if(T)h.defines[T]="";h.needsUpdate=!0}h.uniforms.tDiffuse.value=g.texture,A.setRenderTarget(b),A.render(d,p),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(c!==null)c.dispose();u.dispose(),h.dispose()}}var nf=new bt,sf=new Ui(1,1),rf=new oo(1),af=new Za,of=new Tl,cf=new ao,Nd=[],Ud=[],Od=new Float32Array(16),Bd=new Float32Array(9),kd=new Float32Array(4);function rr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Nd[s];if(r===void 0)r=new Float32Array(s),Nd[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function It(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Lt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function vo(e,t){let n=Ud[t];if(n===void 0)n=new Int32Array(t),Ud[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function lx(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function hx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(It(n,t))return;e.uniform2fv(this.addr,t),Lt(n,t)}}function ux(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(It(n,t))return;e.uniform3fv(this.addr,t),Lt(n,t)}}function dx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(It(n,t))return;e.uniform4fv(this.addr,t),Lt(n,t)}}function fx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(It(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Lt(n,t)}else{if(It(n,i))return;kd.set(i),e.uniformMatrix2fv(this.addr,!1,kd),Lt(n,i)}}function px(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(It(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Lt(n,t)}else{if(It(n,i))return;Bd.set(i),e.uniformMatrix3fv(this.addr,!1,Bd),Lt(n,i)}}function mx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(It(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Lt(n,t)}else{if(It(n,i))return;Od.set(i),e.uniformMatrix4fv(this.addr,!1,Od),Lt(n,i)}}function gx(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function bx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(It(n,t))return;e.uniform2iv(this.addr,t),Lt(n,t)}}function xx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(It(n,t))return;e.uniform3iv(this.addr,t),Lt(n,t)}}function _x(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(It(n,t))return;e.uniform4iv(this.addr,t),Lt(n,t)}}function vx(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function yx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(It(n,t))return;e.uniform2uiv(this.addr,t),Lt(n,t)}}function Sx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(It(n,t))return;e.uniform3uiv(this.addr,t),Lt(n,t)}}function Mx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(It(n,t))return;e.uniform4uiv(this.addr,t),Lt(n,t)}}function yo(e){if(e.version===0)e.compareFunction=bl,e.needsUpdate=!0;return e}function wx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=yo(sf);else r=nf;n.setTexture2D(t||r,s)}function Tx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||of,s)}function Ax(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=yo(rf);else r=cf;n.setTextureCube(t||r,s)}function Ex(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||af,s)}function Rx(e){switch(e){case 5126:return lx;case 35664:return hx;case 35665:return ux;case 35666:return dx;case 35674:return fx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return bx;case 35668:case 35672:return xx;case 35669:case 35673:return _x;case 5125:return vx;case 36294:return yx;case 36295:return Sx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Ex}}function Cx(e,t){e.uniform1fv(this.addr,t)}function Px(e,t){let n=rr(t,this.size,2);e.uniform2fv(this.addr,n)}function Ix(e,t){let n=rr(t,this.size,3);e.uniform3fv(this.addr,n)}function Lx(e,t){let n=rr(t,this.size,4);e.uniform4fv(this.addr,n)}function Dx(e,t){let n=rr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Fx(e,t){let n=rr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Nx(e,t){let n=rr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ux(e,t){e.uniform1iv(this.addr,t)}function Ox(e,t){e.uniform2iv(this.addr,t)}function Bx(e,t){e.uniform3iv(this.addr,t)}function kx(e,t){e.uniform4iv(this.addr,t)}function zx(e,t){e.uniform1uiv(this.addr,t)}function Gx(e,t){e.uniform2uiv(this.addr,t)}function Hx(e,t){e.uniform3uiv(this.addr,t)}function Vx(e,t){e.uniform4uiv(this.addr,t)}function Wx(e,t,n){let i=this.cache,s=t.length,r=vo(n,s);if(!It(i,r))e.uniform1iv(this.addr,r),Lt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=yo(sf);else a=nf;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function qx(e,t,n){let i=this.cache,s=t.length,r=vo(n,s);if(!It(i,r))e.uniform1iv(this.addr,r),Lt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||of,r[a])}function Xx(e,t,n){let i=this.cache,s=t.length,r=vo(n,s);if(!It(i,r))e.uniform1iv(this.addr,r),Lt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=yo(rf);else a=cf;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function Kx(e,t,n){let i=this.cache,s=t.length,r=vo(n,s);if(!It(i,r))e.uniform1iv(this.addr,r),Lt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||af,r[a])}function Yx(e){switch(e){case 5126:return Cx;case 35664:return Px;case 35665:return Ix;case 35666:return Lx;case 35674:return Dx;case 35675:return Fx;case 35676:return Nx;case 5124:case 35670:return Ux;case 35667:case 35671:return Ox;case 35668:case 35672:return Bx;case 35669:case 35673:return kx;case 5125:return zx;case 36294:return Gx;case 36295:return Hx;case 36296:return Vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return Kx}}class lf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rx(t.type)}}class hf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yx(t.type)}}class uf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Vl=/(\w+)(\])?(\[|\.)?/g;function zd(e,t){e.seq.push(t),e.map[t.id]=t}function jx(e,t,n){let i=e.name,s=i.length;Vl.lastIndex=0;while(!0){let r=Vl.exec(i),a=Vl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c)o=o|0;if(l===void 0||l==="["&&a+2===s){zd(n,l===void 0?new lf(o,e,t):new hf(o,e,t));break}else{let h=n.map[o];if(h===void 0)h=new uf(o),zd(n,h);n=h}}}class Kr{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);jx(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Gd(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Jx=37297,Zx=0;function $x(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Hd=new Oe;function Qx(e){We._getMatrix(Hd,We.workingColorSpace,e);let t=`mat3( ${Hd.elements.map((n)=>n.toFixed(4))} )`;switch(We.getTransfer(e)){case pl:return[t,"LinearTransferOETF"];case ct:return[t,"sRGBTransferOETF"];default:return Ae("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Vd(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+$x(e.getShaderSource(t),o)}else return r}function e_(e,t){let n=Qx(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var t_={[Sc]:"Linear",[Mc]:"Reinhard",[wc]:"Cineon",[Tc]:"ACESFilmic",[Ec]:"AgX",[Rc]:"Neutral",[Ac]:"Custom"};function n_(e,t){let n=t_[t];if(n===void 0)return Ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var xo=new z;function i_(){We.getLuminanceCoefficients(xo);let e=xo.x.toFixed(4),t=xo.y.toFixed(4),n=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function s_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function r_(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function a_(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Xr(e){return e!==""}function Wd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(e){return e.replace(o_,c_)}function c_(e,t){let n=Ve[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ql(n)}var l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(e){return e.replace(l_,h_)}function h_(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kd(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var u_={[Ws]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function d_(e){return u_[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var f_={[Ks]:"ENVMAP_MODE_REFRACTION"};function p_(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return f_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var m_={[ed]:"ENVMAP_BLENDING_MULTIPLY",[td]:"ENVMAP_BLENDING_MIX",[nd]:"ENVMAP_BLENDING_ADD"};function g_(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return m_[e.combine]||"ENVMAP_BLENDING_NONE"}function b_(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,c=d_(n),l=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=p_(n),h=g_(n),d=s_(n),p=r_(r),x=s.createProgram(),S,m,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Xr).join(`
`),S.length>0)S+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Xr).join(`
`),m.length>0)m+=`
`}else S=[Kd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),m=[Kd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==On?"#define TONE_MAPPING":"",n.toneMapping!==On?Ve.tonemapping_pars_fragment:"",n.toneMapping!==On?n_("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,e_("linearToOutputTexel",n.outputColorSpace),i_(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Xr).join(`
`);if(a=ql(a),a=Wd(a,n),a=qd(a,n),o=ql(o),o=Wd(o,n),o=qd(o,n),a=Xd(a),o=Xd(o),n.isRawShaderMaterial!==!0)f=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",n.glslVersion===Ni?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ni?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let b=f+S+a,v=f+m+o,_=Gd(s,s.VERTEX_SHADER,b),A=Gd(s,s.FRAGMENT_SHADER,v);if(s.attachShader(x,_),s.attachShader(x,A),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function E(L){if(e.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(_)||"",k=s.getShaderInfoLog(A)||"",R=P.trim(),G=D.trim(),U=k.trim(),I=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(I=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,x,_,A);else{let O=Vd(s,_,"vertex"),Y=Vd(s,A,"fragment");Fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+R+`
`+O+`
`+Y)}else if(R!=="")Ae("WebGLProgram: Program Info Log:",R);else if(G===""||U==="")q=!1;if(q)L.diagnostics={runnable:I,programLog:R,vertexShader:{log:G,prefix:S},fragmentShader:{log:U,prefix:m}}}s.deleteShader(_),s.deleteShader(A),g=new Kr(s,x),y=a_(s,x)}let g;this.getUniforms=function(){if(g===void 0)E(this);return g};let y;this.getAttributes=function(){if(y===void 0)E(this);return y};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(T===!1)T=s.getProgramParameter(x,Jx);return T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Zx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=A,this}var x_=0;class df{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new ff(e),t.set(e,n);return n}}class ff{constructor(e){this.id=x_++,this.code=e,this.usedTimes=0}}function __(e){return e===hs||e===Xa||e===Ka}function v_(e,t,n,i,s,r){let a=new $a,o=new df,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){if(c.add(g),g===0)return"uv";return`uv${g}`}function x(g,y,T,L,P,D){let k=L.fog,R=P.geometry,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?L.environment:null,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,I=t.get(g.envMap||G,U),q=d[g.type],O=i.precision;if(g.precision!==null){if(O=i.getMaxPrecision(g.precision),O!==g.precision)Ae("WebGLProgram.getParameters:",g.precision,"not supported, using",O,"instead.")}let Y=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ee=Y!==void 0?Y.length:0,fe=0;if(R.morphAttributes.position!==void 0)fe=1;if(R.morphAttributes.normal!==void 0)fe=2;if(R.morphAttributes.color!==void 0)fe=3;let J,se,_e,Pe;if(q){let be=Qn[q];J=be.vertexShader,se=be.fragmentShader}else{J=g.vertexShader,se=g.fragmentShader;let be=o.getVertexShaderStage(g),at=o.getFragmentShaderStage(g);o.update(g,be,at),_e=be.id,Pe=at.id}let Re=e.getRenderTarget(),ve=e.state.buffers.depth.getReversed(),st=P.isInstancedMesh===!0,Xe=P.isBatchedMesh===!0,ze=!!g.map,ft=!!g.matcap,$e=!!I,St=$e&&I.isPMREMTexture===!0,Tt=!!g.aoMap,an=!!g.lightMap,mn=!!g.bumpMap&&g.wireframe===!1,At=!!g.normalMap,Wt=!!g.displacementMap,on=!!g.emissiveMap,cn=!!g.metalnessMap,In=!!g.roughnessMap,B=g.anisotropy>0,Ln=g.clearcoat>0,rt=g.diffuseRoughness>0,Nt=g.dispersion>0,pe=g.retroreflectivity>0,lt=g.iridescence>0,De=g.sheen>0,Be=g.transmission>0,qt=B&&!!g.anisotropyMap,C=Ln&&!!g.clearcoatMap,M=Ln&&!!g.clearcoatNormalMap,H=Ln&&!!g.clearcoatRoughnessMap,ie=rt&&!!g.diffuseRoughnessMap,te=lt&&!!g.iridescenceMap,oe=lt&&!!g.iridescenceThicknessMap,he=De&&!!g.sheenColorMap,K=De&&!!g.sheenRoughnessMap,Q=!!g.specularMap,ce=!!g.specularColorMap,F=!!g.specularIntensityMap,Z=Be&&!!g.transmissionMap,j=Be&&!!g.thicknessMap,re=!!g.gradientMap,ae=!!g.alphaMap,de=g.alphaTest>0,Ce=!!g.alphaHash,Te=!!g.extensions,ge=On;if(g.toneMapped){if(Re===null||Re.isXRRenderTarget===!0)ge=e.toneMapping}let Ie=St?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Ge={shaderID:q,shaderType:g.type,shaderName:g.name,vertexShader:J,fragmentShader:se,defines:g.defines,customVertexShaderID:_e,customFragmentShaderID:Pe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:O,batching:Xe,batchingColor:Xe&&P._colorsTexture!==null,instancing:st,instancingColor:st&&P.instanceColor!==null,instancingMorph:st&&P.morphTexture!==null,outputColorSpace:Re===null?e.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:We.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ze,matcap:ft,envMap:$e,envMapMode:$e&&I.mapping,envMapPMREM:St,envMapMaxLod:St?Ie.length-1:null,envMapSize:St?Ie[0].width:null,aoMap:Tt,lightMap:an,bumpMap:mn,normalMap:At,displacementMap:Wt,emissiveMap:on,normalMapObjectSpace:At&&g.normalMapType===hd,normalMapTangentSpace:At&&g.normalMapType===fl,packedNormalMap:At&&g.normalMapType===fl&&__(g.normalMap.format),metalnessMap:cn,roughnessMap:In,anisotropy:B,anisotropyMap:qt,clearcoat:Ln,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:rt,diffuseRoughnessMap:ie,dispersion:Nt,retroreflection:pe,iridescence:lt,iridescenceMap:te,iridescenceThicknessMap:oe,sheen:De,sheenColorMap:he,sheenRoughnessMap:K,specularMap:Q,specularColorMap:ce,specularIntensityMap:F,transmission:Be,transmissionMap:Z,thicknessMap:j,gradientMap:re,opaque:g.transparent===!1&&g.blending===Er&&g.alphaToCoverage===!1,alphaMap:ae,alphaTest:de,alphaHash:Ce,combine:g.combine,mapUv:ze&&p(g.map.channel),aoMapUv:Tt&&p(g.aoMap.channel),lightMapUv:an&&p(g.lightMap.channel),bumpMapUv:mn&&p(g.bumpMap.channel),normalMapUv:At&&p(g.normalMap.channel),displacementMapUv:Wt&&p(g.displacementMap.channel),emissiveMapUv:on&&p(g.emissiveMap.channel),metalnessMapUv:cn&&p(g.metalnessMap.channel),roughnessMapUv:In&&p(g.roughnessMap.channel),anisotropyMapUv:qt&&p(g.anisotropyMap.channel),clearcoatMapUv:C&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:te&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:he&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(g.sheenRoughnessMap.channel),specularMapUv:Q&&p(g.specularMap.channel),specularColorMapUv:ce&&p(g.specularColorMap.channel),specularIntensityMapUv:F&&p(g.specularIntensityMap.channel),transmissionMapUv:Z&&p(g.transmissionMap.channel),thicknessMapUv:j&&p(g.thicknessMap.channel),alphaMapUv:ae&&p(g.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(At||B),vertexNormals:!!R.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!R.attributes.uv&&(ze||ae),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||R.attributes.normal===void 0&&At===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:fe,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:D.filter((be)=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&T.length>0,shadowMapType:e.shadowMap.type,toneMapping:ge,decodeVideoTexture:ze&&g.map.isVideoTexture===!0&&We.getTransfer(g.map.colorSpace)===ct,decodeVideoTextureEmissive:on&&g.emissiveMap.isVideoTexture===!0&&We.getTransfer(g.emissiveMap.colorSpace)===ct,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===yt,flipSided:g.side===Jt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Te&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&g.extensions.multiDraw===!0||Xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function S(g){let y=[];if(g.shaderID)y.push(g.shaderID);else y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID);if(g.defines!==void 0)for(let T in g.defines)y.push(T),y.push(g.defines[T]);if(g.isRawShaderMaterial===!1)m(y,g),f(y,g),y.push(e.outputColorSpace);return y.push(g.customProgramCacheKey),y.join()}function m(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function f(g,y){if(a.disableAll(),y.instancing)a.enable(0);if(y.instancingColor)a.enable(1);if(y.instancingMorph)a.enable(2);if(y.matcap)a.enable(3);if(y.envMap)a.enable(4);if(y.normalMapObjectSpace)a.enable(5);if(y.normalMapTangentSpace)a.enable(6);if(y.clearcoat)a.enable(7);if(y.iridescence)a.enable(8);if(y.alphaTest)a.enable(9);if(y.vertexColors)a.enable(10);if(y.vertexAlphas)a.enable(11);if(y.vertexUv1s)a.enable(12);if(y.vertexUv2s)a.enable(13);if(y.vertexUv3s)a.enable(14);if(y.vertexTangents)a.enable(15);if(y.anisotropy)a.enable(16);if(y.alphaHash)a.enable(17);if(y.batching)a.enable(18);if(y.dispersion)a.enable(19);if(y.retroreflection)a.enable(24);if(y.diffuseRoughness)a.enable(25);if(y.batchingColor)a.enable(20);if(y.gradientMap)a.enable(21);if(y.packedNormalMap)a.enable(22);if(y.vertexNormals)a.enable(23);if(g.push(a.mask),a.disableAll(),y.fog)a.enable(0);if(y.useFog)a.enable(1);if(y.flatShading)a.enable(2);if(y.logarithmicDepthBuffer)a.enable(3);if(y.reversedDepthBuffer)a.enable(4);if(y.skinning)a.enable(5);if(y.morphTargets)a.enable(6);if(y.morphNormals)a.enable(7);if(y.morphColors)a.enable(8);if(y.premultipliedAlpha)a.enable(9);if(y.shadowMapEnabled)a.enable(10);if(y.doubleSided)a.enable(11);if(y.flipSided)a.enable(12);if(y.useDepthPacking)a.enable(13);if(y.dithering)a.enable(14);if(y.transmission)a.enable(15);if(y.sheen)a.enable(16);if(y.opaque)a.enable(17);if(y.pointsUvs)a.enable(18);if(y.decodeVideoTexture)a.enable(19);if(y.decodeVideoTextureEmissive)a.enable(20);if(y.alphaToCoverage)a.enable(21);if(y.numLightProbeGrids>0)a.enable(22);if(y.hasPositionAttribute)a.enable(23);g.push(a.mask)}function b(g){let y=d[g.type],T;if(y){let L=Qn[y];T=Sd.clone(L.uniforms)}else T=g.uniforms;return T}function v(g,y){let T=u.get(y);if(T!==void 0)++T.usedTimes;else T=new b_(e,y,g,s),l.push(T),u.set(y,T);return T}function _(g){if(--g.usedTimes===0){let y=l.indexOf(g);l[y]=l[l.length-1],l.pop(),u.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:b,acquireProgram:v,releaseProgram:_,releaseShaderCache:A,programs:l,dispose:E}}function y_(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,c){e.get(a)[o]=c}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function S_(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Yd(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function jd(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d){let p=0;if(d.isInstancedMesh)p+=2;if(d.isSkinnedMesh)p+=1;return p}function o(d,p,x,S,m,f){let b=e[t];if(b===void 0)b={id:d.id,object:d,geometry:p,material:x,materialVariant:a(d),groupOrder:S,renderOrder:d.renderOrder,z:m,group:f},e[t]=b;else b.id=d.id,b.object=d,b.geometry=p,b.material=x,b.materialVariant=a(d),b.groupOrder=S,b.renderOrder=d.renderOrder,b.z=m,b.group=f;return t++,b}function c(d,p,x,S,m,f,b){if(b.reversedDepth===!0)m=-m;let v=o(d,p,x,S,m,f);if(x.transmission>0)i.push(v);else if(x.transparent===!0)s.push(v);else n.push(v)}function l(d,p,x,S,m,f){let b=o(d,p,x,S,m,f);if(x.transmission>0)i.unshift(b);else if(x.transparent===!0)s.unshift(b);else n.unshift(b)}function u(d,p){if(n.length>1)n.sort(d||S_);if(i.length>1)i.sort(p||Yd);if(s.length>1)s.sort(p||Yd)}function h(){for(let d=t,p=e.length;d<p;d++){let x=e[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function M_(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new jd,e.set(i,[a]);else if(s>=r.length)a=new jd,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function w_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new z,color:new Le};break;case"SpotLight":n={position:new z,direction:new z,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new Le,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":n={color:new Le,position:new z,halfWidth:new z,halfHeight:new z};break}return e[t.id]=n,n}}}function T_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var A_=0;function E_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function R_(e){let t=new w_,n=T_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);let s=new z,r=new Ne,a=new Ne;function o(l){let u=0,h=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let p=0,x=0,S=0,m=0,f=0,b=0,v=0,_=0,A=0,E=0,g=0,y=0,T=0,L=0;l.sort(E_);for(let D=0,k=l.length;D<k;D++){let R=l[D],{color:G,intensity:U,distance:I}=R,q=null;if(R.shadow&&R.shadow.map)if(R.shadow.map.texture.format===hs)q=R.shadow.map.texture;else q=R.shadow.map.depthTexture||R.shadow.map.texture;if(R.isAmbientLight)u+=G.r*U,h+=G.g*U,d+=G.b*U;else if(R.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(R.sh.coefficients[O],U);L++}else if(R.isSunLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,ee=n.get(R);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[x]=ee,i.sunShadowMap[x]=q;let fe=Y.getViewportCount();for(let J=0;J<fe;J++)i.sunShadowMatrix[S+J]=Y.getMatrix(J),i.sunShadowCascade[S+J]=Y._cascadeData[J];S+=fe,x++}i.sun[p]=O,p++}else if(R.isDirectionalLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,ee=n.get(R);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,i.directionalShadow[m]=ee,i.directionalShadowMap[m]=q,i.directionalShadowMatrix[m]=R.shadow.matrix,A++}i.directional[m]=O,m++}else if(R.isSpotLight){let O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(G).multiplyScalar(U),O.distance=I,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,i.spot[b]=O;let Y=R.shadow;if(R.map){if(i.spotLightMap[y]=R.map,y++,Y.updateMatrices(R),R.castShadow)T++}if(i.spotLightMatrix[b]=Y.matrix,R.castShadow){let ee=n.get(R);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,i.spotShadow[b]=ee,i.spotShadowMap[b]=q,g++}b++}else if(R.isRectAreaLight){let O=t.get(R);O.color.copy(G).multiplyScalar(U),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),i.rectArea[v]=O,v++}else if(R.isPointLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let Y=R.shadow,ee=n.get(R);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,ee.shadowCameraNear=Y.camera.near,ee.shadowCameraFar=Y.camera.far,i.pointShadow[f]=ee,i.pointShadowMap[f]=q,i.pointShadowMatrix[f]=R.shadow.matrix,E++}i.point[f]=O,f++}else if(R.isHemisphereLight){let O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(U),O.groundColor.copy(R.groundColor).multiplyScalar(U),i.hemi[_]=O,_++}}if(v>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2;else i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let P=i.hash;if(P.sunLength!==p||P.directionalLength!==m||P.pointLength!==f||P.spotLength!==b||P.rectAreaLength!==v||P.hemiLength!==_||P.numSunShadows!==x||P.numDirectionalShadows!==A||P.numPointShadows!==E||P.numSpotShadows!==g||P.numSpotMaps!==y||P.numLightProbes!==L)i.sun.length=p,i.directional.length=m,i.spot.length=b,i.rectArea.length=v,i.point.length=f,i.hemi.length=_,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+y-T,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=L,P.sunLength=p,P.directionalLength=m,P.pointLength=f,P.spotLength=b,P.rectAreaLength=v,P.hemiLength=_,P.numSunShadows=x,P.numDirectionalShadows=A,P.numPointShadows=E,P.numSpotShadows=g,P.numSpotMaps=y,P.numLightProbes=L,i.version=A_++}function c(l,u){let h=0,d=0,p=0,x=0,S=0,m=0,f=u.matrixWorldInverse;for(let b=0,v=l.length;b<v;b++){let _=l[b];if(_.isSunLight){let A=i.sun[h];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(f),h++}else if(_.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),d++}else if(_.isSpotLight){let A=i.spot[x];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),x++}else if(_.isRectAreaLight){let A=i.rectArea[S];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(f),a.identity(),r.copy(_.matrixWorld),r.premultiply(f),a.extractRotation(r),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),S++}else if(_.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(f),p++}else if(_.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(f),m++}}}return{setup:o,setupView:c,state:i}}function Jd(e){let t=new R_(e),n=[],i=[],s=[];function r(h){u.camera=h,n.length=0,i.length=0,s.length=0}function a(h){if(h.isLightProbeGrid)s.push(h);else n.push(h)}function o(h){i.push(h)}function c(){t.setup(n),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){t.setupView(n,h)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function C_(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Jd(e),t.set(s,[o]);else if(r>=a.length)o=new Jd(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var P_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I_=`uniform sampler2D shadow_pass;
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
}`,L_=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],D_=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Zd=new Ne,qr=new z,Wl=new z;function F_(e,t,n){let i=new as,s=new Ue,r=new Ue,a=new Ze,o=new Rl,c=new Cl,l={},u=n.maxTextureSize,h={[Ii]:Jt,[Jt]:Ii,[yt]:yt},d=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:P_,fragmentShader:I_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new wt;x.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new nt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let f=this.type;this.render=function(E,g,y){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(E.length===0)return;if(this.type===Au)Ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws;let T=e.getRenderTarget(),L=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),D=e.state;if(D.setBlending(os),D.buffers.depth.getReversed()===!0)D.buffers.color.setClear(0,0,0,0);else D.buffers.color.setClear(1,1,1,1);D.buffers.depth.setTest(!0),D.setScissorTest(!1);let k=f!==this.type;if(k)g.traverse(function(R){if(R.material)if(Array.isArray(R.material))R.material.forEach((G)=>G.needsUpdate=!0);else R.material.needsUpdate=!0});for(let R=0,G=E.length;R<G;R++){let U=E[R],I=U.shadow;if(I===void 0){Ae("WebGLShadowMap:",U,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let q=I.getFrameExtents();if(s.multiply(q),r.copy(I.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/q.x),s.x=r.x*q.x,I.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/q.y),s.y=r.y*q.y,I.mapSize.y=r.y}let O=e.state.buffers.depth.getReversed();if(I.camera._reversedDepth=O,I.map===null||k===!0){if(I.map!==null){if(I.map.depthTexture!==null)I.map.depthTexture.dispose(),I.map.depthTexture=null;I.map.dispose()}if(this.type===qs){if(U.isPointLight){Ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new ln(s.x,s.y,{format:hs,type:Yn,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),I.map.texture.name=U.name+".shadowMap",I.map.depthTexture=new Ui(s.x,s.y,mi),I.map.depthTexture.name=U.name+".shadowMapDepth",I.map.depthTexture.format=js,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Bn,I.map.depthTexture.magFilter=Bn}else{if(U.isPointLight)I.map=new _o(s.x),I.map.depthTexture=new oo(s.x,Li);else I.map=new ln(s.x,s.y),I.map.depthTexture=new Ui(s.x,s.y,Li);if(I.map.depthTexture.name=U.name+".shadowMap",I.map.depthTexture.format=js,this.type===Ws)I.map.depthTexture.compareFunction=O?gl:ml,I.map.depthTexture.minFilter=Ct,I.map.depthTexture.magFilter=Ct;else I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Bn,I.map.depthTexture.magFilter=Bn}I.camera.updateProjectionMatrix()}if(I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y))I.map.setSize(s.x,s.y);let Y=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();if(U.isPointLight!==!0)I.updateMatrices(U,y);let ee=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:y.layers;for(let fe=0;fe<Y;fe++){let J=I.getCamera(fe);if(U.isPointLight){let{camera:se,matrix:_e}=I,Pe=U.distance||se.far;if(Pe!==se.far)se.far=Pe,se.updateProjectionMatrix();qr.setFromMatrixPosition(U.matrixWorld),se.position.copy(qr),Wl.copy(se.position),Wl.add(L_[fe]),se.up.copy(D_[fe]),se.lookAt(Wl),se.updateMatrixWorld(),_e.makeTranslation(-qr.x,-qr.y,-qr.z),Zd.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),I._frustum.setFromProjectionMatrix(Zd,se.coordinateSystem,se.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)e.setRenderTarget(I.map,fe),e.clear();else{if(fe===0)e.setRenderTarget(I.map),e.clear();let se=I.getViewport(fe);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),D.viewport(a)}i=I.getFrustum(fe),_(g,y,J,U,ee,this.type)}if(I.isPointLightShadow!==!0&&this.type===qs)b(I,y);I.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(T,L,P)};function b(E,g){let y=t.update(S);if(d.defines.VSM_SAMPLES!==E.blurSamples)d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new ln(s.x,s.y,{format:hs,type:Yn});else if(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)E.mapPass.setSize(E.map.width,E.map.height);d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(g,null,y,d,S,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(g,null,y,p,S,null)}function v(E,g,y,T){let L=null,P=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)L=P;else if(L=y.isPointLight===!0?c:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=L.uuid,k=g.uuid,R=l[D];if(R===void 0)R={},l[D]=R;let G=R[k];if(G===void 0)G=L.clone(),R[k]=G,g.addEventListener("dispose",A);L=G}if(L.visible=g.visible,L.wireframe=g.wireframe,T===qs)L.side=g.shadowSide!==null?g.shadowSide:g.side;else L.side=g.shadowSide!==null?g.shadowSide:h[g.side];if(L.alphaMap=g.alphaMap,L.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,L.map=g.map,L.clipShadows=g.clipShadows,L.clippingPlanes=g.clippingPlanes,L.clipIntersection=g.clipIntersection,L.displacementMap=g.displacementMap,L.displacementScale=g.displacementScale,L.displacementBias=g.displacementBias,L.wireframeLinewidth=g.wireframeLinewidth,L.linewidth=g.linewidth,y.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let D=e.properties.get(L);D.light=y}return L}function _(E,g,y,T,L,P){if(E.visible===!1)return;if(E.layers.test(L)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&P===qs)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let R=t.update(E),G=E.material;if(Array.isArray(G)){let U=R.groups;for(let I=0,q=U.length;I<q;I++){let O=U[I],Y=G[O.materialIndex];if(Y&&Y.visible){let ee=v(E,Y,T,P);E.onBeforeShadow(e,E,g,y,R,ee,O),e.renderBufferDirect(y,null,R,ee,E,O),E.onAfterShadow(e,E,g,y,R,ee,O)}}}else if(G.visible){let U=v(E,G,T,P);E.onBeforeShadow(e,E,g,y,R,U,null),e.renderBufferDirect(y,null,R,U,E,null),E.onAfterShadow(e,E,g,y,R,U,null)}}}let k=E.children;for(let R=0,G=k.length;R<G;R++)_(k[R],g,y,T,L,P)}function A(E){E.target.removeEventListener("dispose",A);for(let y in l){let T=l[y],L=E.target.uuid;if(L in T)T[L].dispose(),delete T[L]}}}function N_(e,t){function n(){let F=!1,Z=new Ze,j=null,re=new Ze(0,0,0,0);return{setMask:function(ae){if(j!==ae&&!F)e.colorMask(ae,ae,ae,ae),j=ae},setLocked:function(ae){F=ae},setClear:function(ae,de,Ce,Te,ge){if(ge===!0)ae*=Te,de*=Te,Ce*=Te;if(Z.set(ae,de,Ce,Te),re.equals(Z)===!1)e.clearColor(ae,de,Ce,Te),re.copy(Z)},reset:function(){F=!1,j=null,re.set(-1,0,0,0)}}}function i(){let F=!1,Z=!1,j=null,re=null,ae=null;return{setReversed:function(de){if(Z!==de){let Ce=t.get("EXT_clip_control");if(de)Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT);else Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT);Z=de;let Te=ae;ae=null,this.setClear(Te)}},getReversed:function(){return Z},setTest:function(de){if(de)ve(e.DEPTH_TEST);else st(e.DEPTH_TEST)},setMask:function(de){if(j!==de&&!F)e.depthMask(de),j=de},setFunc:function(de){if(Z)de=vd[de];if(re!==de){switch(de){case Ku:e.depthFunc(e.NEVER);break;case Yu:e.depthFunc(e.ALWAYS);break;case ju:e.depthFunc(e.LESS);break;case yc:e.depthFunc(e.LEQUAL);break;case Ju:e.depthFunc(e.EQUAL);break;case Zu:e.depthFunc(e.GEQUAL);break;case $u:e.depthFunc(e.GREATER);break;case Qu:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}re=de}},setLocked:function(de){F=de},setClear:function(de){if(ae!==de){if(ae=de,Z)de=1-de;e.clearDepth(de)}},reset:function(){F=!1,j=null,re=null,ae=null,Z=!1}}}function s(){let F=!1,Z=null,j=null,re=null,ae=null,de=null,Ce=null,Te=null,ge=null;return{setTest:function(Ie){if(!F)if(Ie)ve(e.STENCIL_TEST);else st(e.STENCIL_TEST)},setMask:function(Ie){if(Z!==Ie&&!F)e.stencilMask(Ie),Z=Ie},setFunc:function(Ie,Ge,be){if(j!==Ie||re!==Ge||ae!==be)e.stencilFunc(Ie,Ge,be),j=Ie,re=Ge,ae=be},setOp:function(Ie,Ge,be){if(de!==Ie||Ce!==Ge||Te!==be)e.stencilOp(Ie,Ge,be),de=Ie,Ce=Ge,Te=be},setLocked:function(Ie){F=Ie},setClear:function(Ie){if(ge!==Ie)e.clearStencil(Ie),ge=Ie},reset:function(){F=!1,Z=null,j=null,re=null,ae=null,de=null,Ce=null,Te=null,ge=null}}}let r=new n,a=new i,o=new s,c={},l=new WeakMap,u={},h={},d={},p=new WeakMap,x=[],S=null,m=!1,f=null,b=null,v=null,_=null,A=null,E=null,g=null,y=new Le(0,0,0),T=0,L=!1,P=null,D=null,k=null,R=null,G=null,U=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,q=0,O=e.getParameter(e.VERSION);if(O.indexOf("WebGL")!==-1)q=parseFloat(/^WebGL (\d)/.exec(O)[1]),I=q>=1;else if(O.indexOf("OpenGL ES")!==-1)q=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),I=q>=2;let Y=null,ee={},fe=e.getParameter(e.SCISSOR_BOX),J=e.getParameter(e.VIEWPORT),se=new Ze().fromArray(fe),_e=new Ze().fromArray(J);function Pe(F,Z,j,re){let ae=new Uint8Array(4),de=e.createTexture();e.bindTexture(F,de),e.texParameteri(F,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(F,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ce=0;Ce<j;Ce++)if(F===e.TEXTURE_3D||F===e.TEXTURE_2D_ARRAY)e.texImage3D(Z,0,e.RGBA,1,1,re,0,e.RGBA,e.UNSIGNED_BYTE,ae);else e.texImage2D(Z+Ce,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ae);return de}let Re={};Re[e.TEXTURE_2D]=Pe(e.TEXTURE_2D,e.TEXTURE_2D,1),Re[e.TEXTURE_CUBE_MAP]=Pe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[e.TEXTURE_2D_ARRAY]=Pe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Re[e.TEXTURE_3D]=Pe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(e.DEPTH_TEST),a.setFunc(yc),mn(!1),At(bc),ve(e.CULL_FACE),Tt(os);function ve(F){if(u[F]!==!0)e.enable(F),u[F]=!0}function st(F){if(u[F]!==!1)e.disable(F),u[F]=!1}function Xe(F,Z){if(d[F]!==Z){if(e.bindFramebuffer(F,Z),d[F]=Z,F===e.DRAW_FRAMEBUFFER)d[e.FRAMEBUFFER]=Z;if(F===e.FRAMEBUFFER)d[e.DRAW_FRAMEBUFFER]=Z;return!0}return!1}function ze(F,Z){let j=x,re=!1;if(F){if(j=p.get(Z),j===void 0)j=[],p.set(Z,j);let ae=F.textures;if(j.length!==ae.length||j[0]!==e.COLOR_ATTACHMENT0){for(let de=0,Ce=ae.length;de<Ce;de++)j[de]=e.COLOR_ATTACHMENT0+de;j.length=ae.length,re=!0}}else if(j[0]!==e.BACK)j[0]=e.BACK,re=!0;if(re)e.drawBuffers(j)}function ft(F){if(S!==F)return e.useProgram(F),S=F,!0;return!1}let $e={[Xs]:e.FUNC_ADD,[Ru]:e.FUNC_SUBTRACT,[Cu]:e.FUNC_REVERSE_SUBTRACT};$e[Pu]=e.MIN,$e[Iu]=e.MAX;let St={[Lu]:e.ZERO,[Du]:e.ONE,[Fu]:e.SRC_COLOR,[Uu]:e.SRC_ALPHA,[Hu]:e.SRC_ALPHA_SATURATE,[zu]:e.DST_COLOR,[Bu]:e.DST_ALPHA,[Nu]:e.ONE_MINUS_SRC_COLOR,[Ou]:e.ONE_MINUS_SRC_ALPHA,[Gu]:e.ONE_MINUS_DST_COLOR,[ku]:e.ONE_MINUS_DST_ALPHA,[Vu]:e.CONSTANT_COLOR,[Wu]:e.ONE_MINUS_CONSTANT_COLOR,[qu]:e.CONSTANT_ALPHA,[Xu]:e.ONE_MINUS_CONSTANT_ALPHA};function Tt(F,Z,j,re,ae,de,Ce,Te,ge,Ie){if(F===os){if(m===!0)st(e.BLEND),m=!1;return}if(m===!1)ve(e.BLEND),m=!0;if(F!==Eu){if(F!==f||Ie!==L){if(b!==Xs||A!==Xs)e.blendEquation(e.FUNC_ADD),b=Xs,A=Xs;if(Ie)switch(F){case Er:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case xc:e.blendFunc(e.ONE,e.ONE);break;case _c:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case vc:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Fe("WebGLState: Invalid blending: ",F);break}else switch(F){case Er:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case xc:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case _c:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",F);break}v=null,_=null,E=null,g=null,y.set(0,0,0),T=0,f=F,L=Ie}return}if(ae=ae||Z,de=de||j,Ce=Ce||re,Z!==b||ae!==A)e.blendEquationSeparate($e[Z],$e[ae]),b=Z,A=ae;if(j!==v||re!==_||de!==E||Ce!==g)e.blendFuncSeparate(St[j],St[re],St[de],St[Ce]),v=j,_=re,E=de,g=Ce;if(Te.equals(y)===!1||ge!==T)e.blendColor(Te.r,Te.g,Te.b,ge),y.copy(Te),T=ge;f=F,L=!1}function an(F,Z){F.side===yt?st(e.CULL_FACE):ve(e.CULL_FACE);let j=F.side===Jt;if(Z)j=!j;mn(j),F.blending===Er&&F.transparent===!1?Tt(os):Tt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let re=F.stencilWrite;if(o.setTest(re),re)o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass);on(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ve(e.SAMPLE_ALPHA_TO_COVERAGE):st(e.SAMPLE_ALPHA_TO_COVERAGE)}function mn(F){if(P!==F){if(F)e.frontFace(e.CW);else e.frontFace(e.CCW);P=F}}function At(F){if(F!==wu){if(ve(e.CULL_FACE),F!==D)if(F===bc)e.cullFace(e.BACK);else if(F===Tu)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else st(e.CULL_FACE);D=F}function Wt(F){if(F!==k){if(I)e.lineWidth(F);k=F}}function on(F,Z,j){if(F){if(ve(e.POLYGON_OFFSET_FILL),R!==Z||G!==j){if(R=Z,G=j,a.getReversed())Z=-Z,j=-j;e.polygonOffset(Z,j)}}else st(e.POLYGON_OFFSET_FILL)}function cn(F){if(F)ve(e.SCISSOR_TEST);else st(e.SCISSOR_TEST)}function In(F){if(F===void 0)F=e.TEXTURE0+U-1;if(Y!==F)e.activeTexture(F),Y=F}function B(F,Z,j){if(j===void 0)if(Y===null)j=e.TEXTURE0+U-1;else j=Y;let re=ee[j];if(re===void 0)re={type:void 0,texture:void 0},ee[j]=re;if(re.type!==F||re.texture!==Z){if(Y!==j)e.activeTexture(j),Y=j;e.bindTexture(F,Z||Re[F]),re.type=F,re.texture=Z}}function Ln(){let F=ee[Y];if(F!==void 0&&F.type!==void 0)e.bindTexture(F.type,null),F.type=void 0,F.texture=void 0}function rt(){try{e.compressedTexImage2D(...arguments)}catch(F){Fe("WebGLState:",F)}}function Nt(){try{e.compressedTexImage3D(...arguments)}catch(F){Fe("WebGLState:",F)}}function pe(){try{e.texSubImage2D(...arguments)}catch(F){Fe("WebGLState:",F)}}function lt(){try{e.texSubImage3D(...arguments)}catch(F){Fe("WebGLState:",F)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(F){Fe("WebGLState:",F)}}function Be(){try{e.compressedTexSubImage3D(...arguments)}catch(F){Fe("WebGLState:",F)}}function qt(){try{e.texStorage2D(...arguments)}catch(F){Fe("WebGLState:",F)}}function C(){try{e.texStorage3D(...arguments)}catch(F){Fe("WebGLState:",F)}}function M(){try{e.texImage2D(...arguments)}catch(F){Fe("WebGLState:",F)}}function H(){try{e.texImage3D(...arguments)}catch(F){Fe("WebGLState:",F)}}function ie(F){if(h[F]!==void 0)return h[F];else return e.getParameter(F)}function te(F,Z){if(h[F]!==Z)e.pixelStorei(F,Z),h[F]=Z}function oe(F){if(se.equals(F)===!1)e.scissor(F.x,F.y,F.z,F.w),se.copy(F)}function he(F){if(_e.equals(F)===!1)e.viewport(F.x,F.y,F.z,F.w),_e.copy(F)}function K(F,Z){let j=l.get(Z);if(j===void 0)j=new WeakMap,l.set(Z,j);let re=j.get(F);if(re===void 0)re=e.getUniformBlockIndex(Z,F.name),e.uniformBlockBinding(Z,re,re),j.set(F,re)}function Q(F,Z,j){let ae=l.get(Z).get(F);if(c[ae]!==j)e.bindBufferBase(e.UNIFORM_BUFFER,ae,j),c[ae]=j}function ce(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},h={},Y=null,ee={},d={},c={},p=new WeakMap,x=[],S=null,m=!1,f=null,b=null,v=null,_=null,A=null,E=null,g=null,y=new Le(0,0,0),T=0,L=!1,P=null,D=null,k=null,R=null,G=null,se.set(0,0,e.canvas.width,e.canvas.height),_e.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:st,bindFramebuffer:Xe,drawBuffers:ze,useProgram:ft,setBlending:Tt,setMaterial:an,setFlipSided:mn,setCullFace:At,setLineWidth:Wt,setPolygonOffset:on,setScissorTest:cn,activeTexture:In,bindTexture:B,unbindTexture:Ln,compressedTexImage2D:rt,compressedTexImage3D:Nt,texImage2D:M,texImage3D:H,pixelStorei:te,getParameter:ie,updateUBOMapping:K,uniformBlockBinding:Q,texStorage2D:qt,texStorage3D:C,texSubImage2D:pe,texSubImage3D:lt,compressedTexSubImage2D:De,compressedTexSubImage3D:Be,scissor:oe,viewport:he,reset:ce}}function U_(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ue,u=new WeakMap,h=new Set,d,p=new WeakMap,x=new Set,S=new FinalizationRegistry((C)=>x.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function f(C,M){return m?new OffscreenCanvas(C,M):Gs("canvas")}function b(C,M,H){let ie=1,te=qt(C);if(te.width>H||te.height>H)ie=H/Math.max(te.width,te.height);if(ie<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let oe=Math.floor(ie*te.width),he=Math.floor(ie*te.height);if(d===void 0)d=f(oe,he);let K=M?f(oe,he):d;return K.width=oe,K.height=he,K.getContext("2d").drawImage(C,0,0,oe,he),Ae("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+oe+"x"+he+")."),K}else{if("data"in C)Ae("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+").");return C}return C}function v(C){return C.generateMipmaps}function _(C){e.generateMipmap(C)}function A(C){if(C.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function E(C,M,H,ie,te,oe=!1){if(C!==null){if(e[C]!==void 0)return e[C];Ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let he;if(ie){if(he=t.get("EXT_texture_norm16"),!he)Ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let K=M;if(M===e.RED){if(H===e.FLOAT)K=e.R32F;if(H===e.HALF_FLOAT)K=e.R16F;if(H===e.UNSIGNED_BYTE)K=e.R8;if(H===e.UNSIGNED_SHORT&&he)K=he.R16_EXT;if(H===e.SHORT&&he)K=he.R16_SNORM_EXT}if(M===e.RED_INTEGER){if(H===e.UNSIGNED_BYTE)K=e.R8UI;if(H===e.UNSIGNED_SHORT)K=e.R16UI;if(H===e.UNSIGNED_INT)K=e.R32UI;if(H===e.BYTE)K=e.R8I;if(H===e.SHORT)K=e.R16I;if(H===e.INT)K=e.R32I}if(M===e.RG){if(H===e.FLOAT)K=e.RG32F;if(H===e.HALF_FLOAT)K=e.RG16F;if(H===e.UNSIGNED_BYTE)K=e.RG8;if(H===e.UNSIGNED_SHORT&&he)K=he.RG16_EXT;if(H===e.SHORT&&he)K=he.RG16_SNORM_EXT}if(M===e.RG_INTEGER){if(H===e.UNSIGNED_BYTE)K=e.RG8UI;if(H===e.UNSIGNED_SHORT)K=e.RG16UI;if(H===e.UNSIGNED_INT)K=e.RG32UI;if(H===e.BYTE)K=e.RG8I;if(H===e.SHORT)K=e.RG16I;if(H===e.INT)K=e.RG32I}if(M===e.RGB_INTEGER){if(H===e.UNSIGNED_BYTE)K=e.RGB8UI;if(H===e.UNSIGNED_SHORT)K=e.RGB16UI;if(H===e.UNSIGNED_INT)K=e.RGB32UI;if(H===e.BYTE)K=e.RGB8I;if(H===e.SHORT)K=e.RGB16I;if(H===e.INT)K=e.RGB32I}if(M===e.RGBA_INTEGER){if(H===e.UNSIGNED_BYTE)K=e.RGBA8UI;if(H===e.UNSIGNED_SHORT)K=e.RGBA16UI;if(H===e.UNSIGNED_INT)K=e.RGBA32UI;if(H===e.BYTE)K=e.RGBA8I;if(H===e.SHORT)K=e.RGBA16I;if(H===e.INT)K=e.RGBA32I}if(M===e.RGB){if(H===e.UNSIGNED_SHORT&&he)K=he.RGB16_EXT;if(H===e.SHORT&&he)K=he.RGB16_SNORM_EXT;if(H===e.UNSIGNED_INT_5_9_9_9_REV)K=e.RGB9_E5;if(H===e.UNSIGNED_INT_10F_11F_11F_REV)K=e.R11F_G11F_B10F}if(M===e.RGBA){let Q=oe?pl:We.getTransfer(te);if(H===e.FLOAT)K=e.RGBA32F;if(H===e.HALF_FLOAT)K=e.RGBA16F;if(H===e.UNSIGNED_BYTE)K=Q===ct?e.SRGB8_ALPHA8:e.RGBA8;if(H===e.UNSIGNED_SHORT&&he)K=he.RGBA16_EXT;if(H===e.SHORT&&he)K=he.RGBA16_SNORM_EXT;if(H===e.UNSIGNED_SHORT_4_4_4_4)K=e.RGBA4;if(H===e.UNSIGNED_SHORT_5_5_5_1)K=e.RGB5_A1}if(K===e.R16F||K===e.R32F||K===e.RG16F||K===e.RG32F||K===e.RGBA16F||K===e.RGBA32F)t.get("EXT_color_buffer_float");return K}function g(C,M){let H;if(C){if(M===null||M===Li||M===ls)H=e.DEPTH24_STENCIL8;else if(M===mi)H=e.DEPTH32F_STENCIL8;else if(M===Cr)H=e.DEPTH24_STENCIL8,Ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(M===null||M===Li||M===ls)H=e.DEPTH_COMPONENT24;else if(M===mi)H=e.DEPTH_COMPONENT32F;else if(M===Cr)H=e.DEPTH_COMPONENT16;return H}function y(C,M){if(v(C)===!0||C.isFramebufferTexture&&C.minFilter!==Bn&&C.minFilter!==Ct)return Math.log2(Math.max(M.width,M.height))+1;else if(C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return M.mipmaps.length;else return 1}function T(C){let M=new WeakRef(C);i.get(C).__ref=M,x.add(M),S.register(C,M,M)}function L(C){let M=i.get(C).__ref;if(M===void 0)return;x.delete(M),S.unregister(M)}function P(C){k(C.target)}function D(C){R(C.target)}function k(C){if(C.removeEventListener("dispose",P),L(C),U(C),C.isVideoTexture)u.delete(C);if(C.isHTMLTexture)h.delete(C)}function R(C){C.removeEventListener("dispose",D),L(C),q(C)}function G(){for(let C of x){let M=C.deref();if(M===void 0)continue;if(M.isRenderTarget===!0)R(M);else k(M)}x.clear(),h.clear()}function U(C){let M=i.get(C);if(M.__webglInit===void 0)return;let H=C.source,ie=p.get(H);if(ie){let te=ie[M.__cacheKey];if(te.usedTimes--,te.usedTimes===0)I(C);if(Object.keys(ie).length===0)p.delete(H)}i.remove(C)}function I(C){let M=i.get(C);e.deleteTexture(M.__webglTexture);let H=C.source,ie=p.get(H);delete ie[M.__cacheKey],a.memory.textures--}function q(C){let M=i.get(C);if(M.__depthDisposeCallback)M.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C)k(H);if(C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(M.__webglFramebuffer[te]))for(let oe=0;oe<M.__webglFramebuffer[te].length;oe++)e.deleteFramebuffer(M.__webglFramebuffer[te][oe]);else e.deleteFramebuffer(M.__webglFramebuffer[te]);if(M.__webglDepthbuffer)e.deleteRenderbuffer(M.__webglDepthbuffer[te])}else{if(Array.isArray(M.__webglFramebuffer))for(let te=0;te<M.__webglFramebuffer.length;te++)e.deleteFramebuffer(M.__webglFramebuffer[te]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer)e.deleteRenderbuffer(M.__webglDepthbuffer);if(M.__webglMultisampledFramebuffer)e.deleteFramebuffer(M.__webglMultisampledFramebuffer);if(M.__webglColorRenderbuffer){for(let te=0;te<M.__webglColorRenderbuffer.length;te++)if(M.__webglColorRenderbuffer[te])e.deleteRenderbuffer(M.__webglColorRenderbuffer[te])}if(M.__webglDepthRenderbuffer)e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ie=C.textures;for(let te=0,oe=ie.length;te<oe;te++){let he=i.get(ie[te]);if(he.__webglTexture)e.deleteTexture(he.__webglTexture),a.memory.textures--;i.remove(ie[te])}i.remove(C)}let O=0;function Y(){O=0}function ee(){return O}function fe(C){O=C}function J(){let C=O;if(C>=s.maxTextures)Ae("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures);return O+=1,C}function se(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function _e(C,M){let H=i.get(C);if(C.isVideoTexture)De(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let ie=C.image;if(ie===null)Ae("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ae("WebGLRenderer: Texture marked for update but image is incomplete");else{an(H,C,M);return}}else if(C.isExternalTexture)H.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+M)}function Pe(C,M){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){an(H,C,M);return}else if(C.isExternalTexture)H.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+M)}function Re(C,M){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){an(H,C,M);return}n.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+M)}function ve(C,M){let H=i.get(C);if(C.version>0&&H.__version!==C.version){mn(H,C,M);return}n.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+M)}let st={[Xn]:e.REPEAT,[Kn]:e.CLAMP_TO_EDGE,[za]:e.MIRRORED_REPEAT},Xe={[Bn]:e.NEAREST,[Ga]:e.NEAREST_MIPMAP_NEAREST,[cs]:e.NEAREST_MIPMAP_LINEAR,[Ct]:e.LINEAR,[Ys]:e.LINEAR_MIPMAP_NEAREST,[Ht]:e.LINEAR_MIPMAP_LINEAR},ze={[ud]:e.NEVER,[bl]:e.ALWAYS,[dd]:e.LESS,[ml]:e.LEQUAL,[fd]:e.EQUAL,[gl]:e.GEQUAL,[pd]:e.GREATER,[md]:e.NOTEQUAL};function ft(C,M){if(M.type===mi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Ct||M.magFilter===Ys||M.magFilter===cs||M.magFilter===Ht||M.minFilter===Ct||M.minFilter===Ys||M.minFilter===cs||M.minFilter===Ht))Ae("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(C,e.TEXTURE_WRAP_S,st[M.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,st[M.wrapT]),C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)e.texParameteri(C,e.TEXTURE_WRAP_R,st[M.wrapR]);if(e.texParameteri(C,e.TEXTURE_MAG_FILTER,Xe[M.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,Xe[M.minFilter]),M.compareFunction)e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,ze[M.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Bn)return;if(M.minFilter!==cs&&M.minFilter!==Ht)return;if(M.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function $e(C,M){let H=!1;if(C.__webglInit===void 0)C.__webglInit=!0,M.addEventListener("dispose",P),T(M);let ie=M.source,te=p.get(ie);if(te===void 0)te={},p.set(ie,te);let oe=se(M);if(oe!==C.__cacheKey){if(te[oe]===void 0)te[oe]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,H=!0;te[oe].usedTimes++;let he=te[C.__cacheKey];if(he!==void 0){if(te[C.__cacheKey].usedTimes--,he.usedTimes===0)I(M)}C.__cacheKey=oe,C.__webglTexture=te[oe].texture}return H}function St(C,M,H){return Math.floor(Math.floor(C/H)/M)}function Tt(C,M,H,ie){let oe=C.updateRanges;if(oe.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,H,ie,M.data);else{oe.sort((F,Z)=>F.start-Z.start);let he=0;for(let F=1;F<oe.length;F++){let Z=oe[he],j=oe[F],re=Z.start+Z.count,ae=St(j.start,M.width,4),de=St(Z.start,M.width,4);if(j.start<=re+1&&ae===de&&St(j.start+j.count-1,M.width,4)===ae)Z.count=Math.max(Z.count,j.start+j.count-Z.start);else++he,oe[he]=j}oe.length=he+1;let K=n.getParameter(e.UNPACK_ROW_LENGTH),Q=n.getParameter(e.UNPACK_SKIP_PIXELS),ce=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let F=0,Z=oe.length;F<Z;F++){let j=oe[F],re=Math.floor(j.start/4),ae=Math.ceil(j.count/4),de=re%M.width,Ce=Math.floor(re/M.width),Te=ae,ge=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,de),n.pixelStorei(e.UNPACK_SKIP_ROWS,Ce),n.texSubImage2D(e.TEXTURE_2D,0,de,Ce,Te,1,H,ie,M.data)}C.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,K),n.pixelStorei(e.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(e.UNPACK_SKIP_ROWS,ce)}}function an(C,M,H){let ie=e.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)ie=e.TEXTURE_2D_ARRAY;if(M.isData3DTexture)ie=e.TEXTURE_3D;let te=$e(C,M),oe=M.source;n.bindTexture(ie,C.__webglTexture,e.TEXTURE0+H);let he=i.get(oe);if(oe.version!==he.__version||te===!0){if(n.activeTexture(e.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ge=We.getPrimaries(We.workingColorSpace),Ie=M.colorSpace===An?null:We.getPrimaries(M.colorSpace),Ge=M.colorSpace===An||ge===Ie?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=b(M.image,!1,s.maxTextureSize);Q=Be(M,Q);let ce=r.convert(M.format,M.colorSpace),F=r.convert(M.type),Z=E(M.internalFormat,ce,F,M.normalized,M.colorSpace,M.isVideoTexture);ft(ie,M);let j,re=M.mipmaps,ae=M.isVideoTexture!==!0,de=he.__version===void 0||te===!0,Ce=oe.dataReady,Te=y(M,Q);if(M.isDepthTexture){if(Z=g(M.format===Di,M.type),de)if(ae)n.texStorage2D(e.TEXTURE_2D,1,Z,Q.width,Q.height);else n.texImage2D(e.TEXTURE_2D,0,Z,Q.width,Q.height,0,ce,F,null)}else if(M.isDataTexture)if(re.length>0){if(ae&&de)n.texStorage2D(e.TEXTURE_2D,Te,Z,re[0].width,re[0].height);for(let ge=0,Ie=re.length;ge<Ie;ge++)if(j=re[ge],ae){if(Ce)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,j.width,j.height,ce,F,j.data)}else n.texImage2D(e.TEXTURE_2D,ge,Z,j.width,j.height,0,ce,F,j.data);M.generateMipmaps=!1}else if(ae){if(de)n.texStorage2D(e.TEXTURE_2D,Te,Z,Q.width,Q.height);if(Ce)Tt(M,Q,ce,F)}else n.texImage2D(e.TEXTURE_2D,0,Z,Q.width,Q.height,0,ce,F,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(ae&&de)n.texStorage3D(e.TEXTURE_2D_ARRAY,Te,Z,re[0].width,re[0].height,Q.depth);for(let ge=0,Ie=re.length;ge<Ie;ge++)if(j=re[ge],M.format!==kn)if(ce!==null)if(ae){if(Ce)if(M.layerUpdates.size>0){let Ge=Hl(j.width,j.height,M.format,M.type);for(let be of M.layerUpdates){let at=j.data.subarray(be*Ge/j.data.BYTES_PER_ELEMENT,(be+1)*Ge/j.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,be,j.width,j.height,1,ce,at)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,0,j.width,j.height,Q.depth,ce,j.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ge,Z,j.width,j.height,Q.depth,0,j.data,0,0);else Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ae){if(Ce)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,0,j.width,j.height,Q.depth,ce,F,j.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ge,Z,j.width,j.height,Q.depth,0,ce,F,j.data);if(M.layerUpdates.size>0)M.clearLayerUpdates()}else{if(ae&&de)n.texStorage2D(e.TEXTURE_2D,Te,Z,re[0].width,re[0].height);for(let ge=0,Ie=re.length;ge<Ie;ge++)if(j=re[ge],M.format!==kn)if(ce!==null)if(ae){if(Ce)n.compressedTexSubImage2D(e.TEXTURE_2D,ge,0,0,j.width,j.height,ce,j.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ge,Z,j.width,j.height,0,j.data);else Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ae){if(Ce)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,j.width,j.height,ce,F,j.data)}else n.texImage2D(e.TEXTURE_2D,ge,Z,j.width,j.height,0,ce,F,j.data)}else if(M.isDataArrayTexture)if(ae){if(de)n.texStorage3D(e.TEXTURE_2D_ARRAY,Te,Z,Q.width,Q.height,Q.depth);if(Ce)if(M.layerUpdates.size>0){let ge=Hl(Q.width,Q.height,M.format,M.type);for(let Ie of M.layerUpdates){let Ge=Q.data.subarray(Ie*ge/Q.data.BYTES_PER_ELEMENT,(Ie+1)*ge/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ie,Q.width,Q.height,1,ce,F,Ge)}M.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ce,F,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Z,Q.width,Q.height,Q.depth,0,ce,F,Q.data);else if(M.isData3DTexture)if(ae){if(de)n.texStorage3D(e.TEXTURE_3D,Te,Z,Q.width,Q.height,Q.depth);if(Ce)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ce,F,Q.data)}else n.texImage3D(e.TEXTURE_3D,0,Z,Q.width,Q.height,Q.depth,0,ce,F,Q.data);else if(M.isFramebufferTexture){if(de)if(ae)n.texStorage2D(e.TEXTURE_2D,Te,Z,Q.width,Q.height);else{let ge=Q.width,Ie=Q.height;for(let Ge=0;Ge<Te;Ge++)n.texImage2D(e.TEXTURE_2D,Ge,Z,ge,Ie,0,ce,F,null),ge>>=1,Ie>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in e){let ge=e.canvas;if(!ge.hasAttribute("layoutsubtree"))ge.setAttribute("layoutsubtree","true");if(Q.parentNode!==ge){ge.appendChild(Q),h.add(M),ge.onpaint=(Ie)=>{let Ge=Ie.changedElements;for(let be of h)if(Ge.includes(be.image))be.needsUpdate=!0},ge.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,Q);else{let{RGBA:Ge,RGBA:be,UNSIGNED_BYTE:at}=e;e.texElementImage2D(e.TEXTURE_2D,0,Ge,be,at,Q)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(re.length>0){if(ae&&de){let ge=qt(re[0]);n.texStorage2D(e.TEXTURE_2D,Te,Z,ge.width,ge.height)}for(let ge=0,Ie=re.length;ge<Ie;ge++)if(j=re[ge],ae){if(Ce)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,ce,F,j)}else n.texImage2D(e.TEXTURE_2D,ge,Z,ce,F,j);M.generateMipmaps=!1}else if(ae){if(de){let ge=qt(Q);n.texStorage2D(e.TEXTURE_2D,Te,Z,ge.width,ge.height)}if(Ce)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ce,F,Q)}else n.texImage2D(e.TEXTURE_2D,0,Z,ce,F,Q);if(v(M)&&M.mipmapsAutoUpdate===!0)_(ie);if(he.__version=oe.version,M.onUpdate)M.onUpdate(M)}C.__version=M.version}function mn(C,M,H){if(M.image.length!==6)return;let ie=$e(C,M),te=M.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+H);let oe=i.get(te);if(te.version!==oe.__version||ie===!0){n.activeTexture(e.TEXTURE0+H);let he=We.getPrimaries(We.workingColorSpace),K=M.colorSpace===An?null:We.getPrimaries(M.colorSpace),Q=M.colorSpace===An||he===K?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ce=M.isCompressedTexture||M.image[0].isCompressedTexture,F=M.image[0]&&M.image[0].isDataTexture,Z=[];for(let be=0;be<6;be++){if(!ce&&!F)Z[be]=b(M.image[be],!0,s.maxCubemapSize);else Z[be]=F?M.image[be].image:M.image[be];Z[be]=Be(M,Z[be])}let j=Z[0],re=r.convert(M.format,M.colorSpace),ae=r.convert(M.type),de=E(M.internalFormat,re,ae,M.normalized,M.colorSpace),Ce=M.isVideoTexture!==!0,Te=oe.__version===void 0||ie===!0,ge=te.dataReady,Ie=y(M,j);ft(e.TEXTURE_CUBE_MAP,M);let Ge;if(M.isDepthTexture){if(de=g(M.format===Di,M.type),Te)if(Ce)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,de,j.width,j.height);else for(let be=0;be<6;be++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,de,j.width,j.height,0,re,ae,null)}else if(ce){if(Ce&&Te)n.texStorage2D(e.TEXTURE_CUBE_MAP,Ie,de,j.width,j.height);for(let be=0;be<6;be++){Ge=Z[be].mipmaps;for(let at=0;at<Ge.length;at++){let Ut=Ge[at];if(M.format!==kn)if(re!==null)if(Ce){if(ge)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,at,0,0,Ut.width,Ut.height,re,Ut.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,at,de,Ut.width,Ut.height,0,Ut.data);else Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ce){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,at,0,0,Ut.width,Ut.height,re,ae,Ut.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,at,de,Ut.width,Ut.height,0,re,ae,Ut.data)}}}else{if(Ge=M.mipmaps,Ce&&Te){if(Ge.length>0)Ie++;let be=qt(Z[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ie,de,be.width,be.height)}for(let be=0;be<6;be++)if(F){if(Ce){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Z[be].width,Z[be].height,re,ae,Z[be].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,de,Z[be].width,Z[be].height,0,re,ae,Z[be].data);for(let at=0;at<Ge.length;at++){let ai=Ge[at].image[be].image;if(Ce){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,at+1,0,0,ai.width,ai.height,re,ae,ai.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,at+1,de,ai.width,ai.height,0,re,ae,ai.data)}}else{if(Ce){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,re,ae,Z[be])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,de,re,ae,Z[be]);for(let at=0;at<Ge.length;at++){let Ut=Ge[at];if(Ce){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,at+1,0,0,re,ae,Ut.image[be])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,at+1,de,re,ae,Ut.image[be])}}}if(v(M)&&M.mipmapsAutoUpdate===!0)_(e.TEXTURE_CUBE_MAP);if(oe.__version=te.version,M.onUpdate)M.onUpdate(M)}C.__version=M.version}function At(C,M,H,ie,te,oe){let he=r.convert(H.format,H.colorSpace),K=r.convert(H.type),Q=E(H.internalFormat,he,K,H.normalized,H.colorSpace),ce=i.get(M),F=i.get(H);if(F.__renderTarget=M,!ce.__hasExternalTextures){let Z=Math.max(1,M.width>>oe),j=Math.max(1,M.height>>oe);if(te===e.TEXTURE_3D||te===e.TEXTURE_2D_ARRAY)n.texImage3D(te,oe,Q,Z,j,M.depth,0,he,K,null);else n.texImage2D(te,oe,Q,Z,j,0,he,K,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,C),lt(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,te,F.__webglTexture,0,pe(M));else if(te===e.TEXTURE_2D||te>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,ie,te,F.__webglTexture,oe);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Wt(C,M,H){if(e.bindRenderbuffer(e.RENDERBUFFER,C),M.depthBuffer){let ie=M.depthTexture,te=ie&&ie.isDepthTexture?ie.type:null,oe=g(M.stencilBuffer,te),he=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(lt(M))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(M),oe,M.width,M.height);else if(H)e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(M),oe,M.width,M.height);else e.renderbufferStorage(e.RENDERBUFFER,oe,M.width,M.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,he,e.RENDERBUFFER,C)}else{let ie=M.textures;for(let te=0;te<ie.length;te++){let oe=ie[te],he=r.convert(oe.format,oe.colorSpace),K=r.convert(oe.type),Q=E(oe.internalFormat,he,K,oe.normalized,oe.colorSpace);if(lt(M))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(M),Q,M.width,M.height);else if(H)e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(M),Q,M.width,M.height);else e.renderbufferStorage(e.RENDERBUFFER,Q,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function on(C,M,H){let ie=M.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(M.depthTexture);te.__renderTarget=M;let oe=ie?M.depthTexture.image[0]:M.depthTexture.image;if(!te.__webglTexture||oe.width!==M.width||oe.height!==M.height)oe.width=M.width,oe.height=M.height,M.depthTexture.needsUpdate=!0;if(ie)ve(M.depthTexture,0);else _e(M.depthTexture,0);let he=te.__webglTexture,K=pe(M),Q=ie?e.TEXTURE_CUBE_MAP_POSITIVE_X+H:e.TEXTURE_2D,ce=M.depthTexture.format===Di?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===js)if(lt(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,Q,he,0,K);else e.framebufferTexture2D(e.FRAMEBUFFER,ce,Q,he,0);else if(M.depthTexture.format===Di)if(lt(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,Q,he,0,K);else e.framebufferTexture2D(e.FRAMEBUFFER,ce,Q,he,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function cn(C){let M=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let ie=C.depthTexture;if(M.__depthDisposeCallback)M.__depthDisposeCallback();if(ie){let te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ie.removeEventListener("dispose",te)};ie.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=ie}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let ie=0;ie<6;ie++)on(M.__webglFramebuffer[ie],C,ie);else if(C.texture.mipmaps.length>0)on(M.__webglFramebuffer[0],C,0);else on(M.__webglFramebuffer,C,0);else if(H){M.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[ie]),M.__webglDepthbuffer[ie]===void 0)M.__webglDepthbuffer[ie]=e.createRenderbuffer(),Wt(M.__webglDepthbuffer[ie],C,!1);else{let te=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,oe=M.__webglDepthbuffer[ie];e.bindRenderbuffer(e.RENDERBUFFER,oe),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,oe)}}else{if(C.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer);if(M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),Wt(M.__webglDepthbuffer,C,!1);else{let te=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,oe=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,oe),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,oe)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function In(C,M,H){let ie=i.get(C);if(M!==void 0)At(ie.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(H!==void 0)cn(C)}function B(C){let M=C.texture,H=i.get(C),ie=i.get(M);C.addEventListener("dispose",D),T(C);let te=C.textures,oe=C.isWebGLCubeRenderTarget===!0,he=te.length>1;if(!he){if(ie.__webglTexture===void 0)ie.__webglTexture=e.createTexture();ie.__version=M.version,a.memory.textures++}if(oe){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let Q=0;Q<M.mipmaps.length;Q++)H.__webglFramebuffer[K][Q]=e.createFramebuffer()}else H.__webglFramebuffer[K]=e.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)H.__webglFramebuffer[K]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(he)for(let K=0,Q=te.length;K<Q;K++){let ce=i.get(te[K]);if(ce.__webglTexture===void 0)ce.__webglTexture=e.createTexture(),a.memory.textures++}if(C.samples>0&&lt(C)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<te.length;K++){let Q=te[K];H.__webglColorRenderbuffer[K]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[K]);let ce=r.convert(Q.format,Q.colorSpace),F=r.convert(Q.type),Z=E(Q.internalFormat,ce,F,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),j=pe(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,j,Z,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+K,e.RENDERBUFFER,H.__webglColorRenderbuffer[K])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer)H.__webglDepthRenderbuffer=e.createRenderbuffer(),Wt(H.__webglDepthRenderbuffer,C,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(oe){n.bindTexture(e.TEXTURE_CUBE_MAP,ie.__webglTexture),ft(e.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)At(H.__webglFramebuffer[K][Q],C,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else At(H.__webglFramebuffer[K],C,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);if(v(M))_(e.TEXTURE_CUBE_MAP);else if(M.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);n.unbindTexture()}else if(he){for(let K=0,Q=te.length;K<Q;K++){let ce=te[K],F=i.get(ce),Z=e.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)Z=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(Z,F.__webglTexture),ft(Z,ce),At(H.__webglFramebuffer,C,ce,e.COLOR_ATTACHMENT0+K,Z,0),v(ce))_(Z)}n.unbindTexture()}else{let K=e.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)K=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(K,ie.__webglTexture),ft(K,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)At(H.__webglFramebuffer[Q],C,M,e.COLOR_ATTACHMENT0,K,Q);else At(H.__webglFramebuffer,C,M,e.COLOR_ATTACHMENT0,K,0);if(v(M))_(K);else if(M.mipmaps.length>0)e.texParameteri(K,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);n.unbindTexture()}if(C.depthBuffer)cn(C)}function Ln(C){let M=C.textures;for(let H=0,ie=M.length;H<ie;H++){let te=M[H];if(v(te)&&te.mipmapsAutoUpdate===!0){let oe=A(C),he=i.get(te).__webglTexture;n.bindTexture(oe,he),_(oe),n.unbindTexture()}}}let rt=[];function Nt(C){if(C.samples>0){if(lt(C)===!1){let{textures:M,width:H,height:ie}=C,te=e.COLOR_BUFFER_BIT,oe=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=i.get(C),K=M.length>1;if(K)for(let ce=0;ce<M.length;ce++)n.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ce=0;ce<M.length;ce++){if(C.resolveDepthBuffer){if(C.depthBuffer)te|=e.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)te|=e.STENCIL_BUFFER_BIT}if(K){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let F=i.get(M[ce]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,F,0)}if(e.blitFramebuffer(0,0,H,ie,0,0,H,ie,te,e.NEAREST),c===!0){if(rt.length=0,rt.push(e.COLOR_ATTACHMENT0+ce),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1)rt.push(oe);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,rt)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),K)for(let ce=0;ce<M.length;ce++){n.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let F=i.get(M[ce]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.TEXTURE_2D,F,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let M=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function pe(C){return Math.min(s.maxSamples,C.samples)}function lt(C){let M=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function De(C){let M=a.render.frame;if(u.get(C)!==M)u.set(C,M),C.update()}function Be(C,M){let{colorSpace:H,format:ie,type:te}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return M;if(H!==Zt&&H!==An)if(We.getTransfer(H)===ct){if(ie!==kn||te!==_n)Ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Fe("WebGLTextures: Unsupported texture color space:",H);return M}function qt(C){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement)l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height;else if(typeof VideoFrame<"u"&&C instanceof VideoFrame)l.width=C.displayWidth,l.height=C.displayHeight;else l.width=C.width,l.height=C.height;return l}this.allocateTextureUnit=J,this.resetTextureUnits=Y,this.getTextureUnits=ee,this.setTextureUnits=fe,this.setTexture2D=_e,this.setTexture2DArray=Pe,this.setTexture3D=Re,this.setTextureCube=ve,this.rebindTextures=In,this.setupRenderTarget=B,this.updateRenderTargetMipmap=Ln,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=cn,this.setupFrameBufferTexture=At,this.useMultisampledRTT=lt,this.dispose=G}function O_(e,t){function n(i,s=An){let r,a=We.getTransfer(s);if(i===_n)return e.UNSIGNED_BYTE;if(i===Pc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ic)return e.UNSIGNED_SHORT_5_5_5_1;if(i===rd)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===ad)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===id)return e.BYTE;if(i===sd)return e.SHORT;if(i===Cr)return e.UNSIGNED_SHORT;if(i===Cc)return e.INT;if(i===Li)return e.UNSIGNED_INT;if(i===mi)return e.FLOAT;if(i===Yn)return e.HALF_FLOAT;if(i===od)return e.ALPHA;if(i===cd)return e.RGB;if(i===kn)return e.RGBA;if(i===js)return e.DEPTH_COMPONENT;if(i===Di)return e.DEPTH_STENCIL;if(i===ld)return e.RED;if(i===Lc)return e.RED_INTEGER;if(i===hs)return e.RG;if(i===Dc)return e.RG_INTEGER;if(i===Fc)return e.RGBA_INTEGER;if(i===Ha||i===Va||i===Wa||i===qa)if(a===ct)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nc||i===Uc||i===Oc||i===Bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kc||i===zc||i===Gc||i===Hc||i===Vc||i===Xa||i===Wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===kc||i===zc)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Gc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hc)return r.COMPRESSED_R11_EAC;if(i===Vc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Xa)return r.COMPRESSED_RG11_EAC;if(i===Wc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===qc||i===Xc||i===Kc||i===Yc||i===jc||i===Jc||i===Zc||i===$c||i===Qc||i===el||i===tl||i===nl||i===il||i===sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===qc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$c)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===el)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===il)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rl||i===al||i===ol)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===rl)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cl||i===ll||i===Ka||i===hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===ls)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var B_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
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

}`;class pf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new co(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new un({vertexShader:B_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Gn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mf extends jn{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,c=null,l=null,u=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",S=new pf,m={},f=t.getContextAttributes(),b=null,v=null,_=[],A=[],E=new Ue,g=null,y=null,T=new Gt;T.viewport=new Ze;let L=new Gt;L.viewport=new Ze;let P=[T,L],D=new Ul,k=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let se=_[J];if(se===void 0)se=new Lr,_[J]=se;return se.getTargetRaySpace()},this.getControllerGrip=function(J){let se=_[J];if(se===void 0)se=new Lr,_[J]=se;return se.getGripSpace()},this.getHand=function(J){let se=_[J];if(se===void 0)se=new Lr,_[J]=se;return se.getHandSpace()};function G(J){let se=A.indexOf(J.inputSource);if(se===-1)return;let _e=_[se];if(_e!==void 0)_e.update(J.inputSource,J.frame,c||r),_e.dispatchEvent({type:J.type,data:J.inputSource})}function U(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",I);for(let J=0;J<_.length;J++){let se=A[J];if(se===null)continue;A[J]=null,_[J].disconnect(se)}k=null,R=null,S.reset();for(let J in m)delete m[J];if(e.setRenderTarget(b),d=null,h=null,u=null,i=null,v=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(g),e.setSize(E.width,E.height,!1),y!==null){let J=y.camera;J.fov=y.fov,J.zoom=y.zoom,J.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){if(s=J,n.isPresenting===!0)Ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){if(a=J,n.isPresenting===!0)Ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){if(u===null&&x)u=new XRWebGLBinding(i,t);return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",U),i.addEventListener("inputsourceschange",I),f.xrCompatible!==!0)await t.makeXRCompatible();if(g=e.getPixelRatio(),e.getSize(E),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let _e={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,_e),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ln(d.framebufferWidth,d.framebufferHeight,{format:kn,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _e=null,Pe=null,Re=null;if(f.depth)Re=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=f.stencil?Di:js,Pe=f.stencil?ls:Li;let ve={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(ve),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new ln(h.textureWidth,h.textureHeight,{format:kn,type:_n,depthTexture:new Ui(h.textureWidth,h.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await i.requestReferenceSpace(a),fe.setContext(i),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function I(J){for(let se=0;se<J.removed.length;se++){let _e=J.removed[se],Pe=A.indexOf(_e);if(Pe>=0)A[Pe]=null,_[Pe].disconnect(_e)}for(let se=0;se<J.added.length;se++){let _e=J.added[se],Pe=A.indexOf(_e);if(Pe===-1){for(let ve=0;ve<_.length;ve++)if(ve>=A.length){A.push(_e),Pe=ve;break}else if(A[ve]===null){A[ve]=_e,Pe=ve;break}if(Pe===-1)break}let Re=_[Pe];if(Re)Re.connect(_e)}}function q(J,se){if(se===null)J.matrixWorld.copy(J.matrix);else J.matrixWorld.multiplyMatrices(se.matrixWorld,J.matrix);J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let{near:se,far:_e}=J;if(S.texture!==null){if(S.depthNear>0)se=S.depthNear;if(S.depthFar>0)_e=S.depthFar}if(D.near=L.near=T.near=se,D.far=L.far=T.far=_e,k!==D.near||R!==D.far)i.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,R=D.far;D.layers.mask=J.layers.mask|6,T.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let Pe=J.parent,Re=D.cameras;q(D,Pe);for(let ve=0;ve<Re.length;ve++)q(Re[ve],Pe);if(D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),y===null&&J.isPerspectiveCamera)y={camera:J,fov:J.fov,zoom:J.zoom};O(J,D,Pe)};function O(J,se,_e){if(_e===null)J.matrix.copy(se.matrixWorld);else J.matrix.copy(_e.matrixWorld),J.matrix.invert(),J.matrix.multiply(se.matrixWorld);if(J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(se.projectionMatrix),J.projectionMatrixInverse.copy(se.projectionMatrixInverse),J.isPerspectiveCamera)J.fov=rs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1}this.getCamera=function(){return D},this.getFoveation=function(){if(h===null&&d===null)return;return o},this.setFoveation=function(J){if(o=J,h!==null)h.fixedFoveation=J;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=J},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(D)},this.getCameraTexture=function(J){return m[J]};let Y=null;function ee(J,se){if(l=se.getViewerPose(c||r),p=se,l!==null){let _e=l.views;if(d!==null)e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v);let Pe=!1;if(_e.length!==D.cameras.length)D.cameras.length=0,Pe=!0;for(let Xe=0;Xe<_e.length;Xe++){let ze=_e[Xe],ft=null;if(d!==null)ft=d.getViewport(ze);else{let St=u.getViewSubImage(h,ze);if(ft=St.viewport,Xe===0)e.setRenderTargetTextures(v,St.colorTexture,St.depthStencilTexture),e.setRenderTarget(v)}let $e=P[Xe];if($e===void 0)$e=new Gt,$e.layers.enable(Xe),$e.viewport=new Ze,P[Xe]=$e;if($e.matrix.fromArray(ze.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(ze.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(ft.x,ft.y,ft.width,ft.height),Xe===0)D.matrix.copy($e.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale);if(Pe===!0)D.cameras.push($e)}let Re=i.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Xe=u.getDepthInformation(_e[0]);if(Xe&&Xe.isValid&&Xe.texture)S.init(Xe,i.renderState)}if(Re&&Re.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Xe=0;Xe<_e.length;Xe++){let ze=_e[Xe].camera;if(ze){let ft=m[ze];if(!ft)ft=new co,m[ze]=ft;let $e=u.getCameraImage(ze);ft.sourceTexture=$e}}}}for(let _e=0;_e<_.length;_e++){let Pe=A[_e],Re=_[_e];if(Pe!==null&&Re!==void 0)Re.update(Pe,se,c||r)}if(Y)Y(J,se);if(se.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:se});p=null}let fe=new $d;fe.setAnimationLoop(ee),this.setAnimationLoop=function(J){Y=J},this.dispose=function(){}}}var z_=new Ne,gf=new Oe;gf.set(-1,0,0,0,1,0,0,0,1);function G_(e,t){function n(m,f){if(m.matrixAutoUpdate===!0)m.updateMatrix();f.value.copy(m.matrix)}function i(m,f){if(f.color.getRGB(m.fogColor.value,El(e)),f.isFog)m.fogNear.value=f.near,m.fogFar.value=f.far;else if(f.isFogExp2)m.fogDensity.value=f.density}function s(m,f,b,v,_){if(f.isNodeMaterial)f.uniformsNeedUpdate=!1;else if(f.isMeshBasicMaterial)r(m,f);else if(f.isMeshLambertMaterial){if(r(m,f),f.envMap)m.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshToonMaterial)r(m,f),h(m,f);else if(f.isMeshPhongMaterial){if(r(m,f),u(m,f),f.envMap)m.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshStandardMaterial){if(r(m,f),d(m,f),f.isMeshPhysicalMaterial)p(m,f,_)}else if(f.isMeshMatcapMaterial)r(m,f),x(m,f);else if(f.isMeshDepthMaterial)r(m,f);else if(f.isMeshDistanceMaterial)r(m,f),S(m,f);else if(f.isMeshNormalMaterial)r(m,f);else if(f.isLineBasicMaterial){if(a(m,f),f.isLineDashedMaterial)o(m,f)}else if(f.isPointsMaterial)c(m,f,b,v);else if(f.isSpriteMaterial)l(m,f);else if(f.isShadowMaterial)m.color.value.copy(f.color),m.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(m,f){if(m.opacity.value=f.opacity,f.color)m.diffuse.value.copy(f.color);if(f.emissive)m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)m.map.value=f.map,n(f.map,m.mapTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.bumpMap){if(m.bumpMap.value=f.bumpMap,n(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Jt)m.bumpScale.value*=-1}if(f.normalMap){if(m.normalMap.value=f.normalMap,n(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Jt)m.normalScale.value.negate()}if(f.displacementMap)m.displacementMap.value=f.displacementMap,n(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias;if(f.emissiveMap)m.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,m.emissiveMapTransform);if(f.specularMap)m.specularMap.value=f.specularMap,n(f.specularMap,m.specularMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest;let b=t.get(f),{envMap:v,envMapRotation:_}=b;if(v){if(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(z_.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(gf);m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio}if(f.lightMap)m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,m.lightMapTransform);if(f.aoMap)m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,m.aoMapTransform)}function a(m,f){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map)m.map.value=f.map,n(f.map,m.mapTransform)}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,b,v){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=v*.5,f.map)m.map.value=f.map,n(f.map,m.uvTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest}function l(m,f){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map)m.map.value=f.map,n(f.map,m.mapTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){if(f.gradientMap)m.gradientMap.value=f.gradientMap}function d(m,f){if(m.metalness.value=f.metalness,f.metalnessMap)m.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=f.roughness,f.roughnessMap)m.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,m.roughnessMapTransform);if(f.envMap)m.envMapIntensity.value=f.envMapIntensity}function p(m,f,b){if(m.ior.value=f.ior,f.diffuseRoughness>0){if(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap)m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(f.sheen>0){if(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)m.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,m.sheenColorMapTransform);if(f.sheenRoughnessMap)m.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)m.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,m.clearcoatMapTransform);if(f.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(m.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Jt)m.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)m.dispersion.value=f.dispersion;if(f.retroreflectivity>0)m.retroreflectivity.value=f.retroreflectivity;if(f.iridescence>0){if(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap)m.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,m.iridescenceMapTransform);if(f.iridescenceThicknessMap)m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(f.transmission>0){if(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap)m.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=f.thickness,f.thicknessMap)m.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)m.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap)m.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,m.specularColorMapTransform);if(f.specularIntensityMap)m.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,m.specularIntensityMapTransform)}function x(m,f){if(f.matcap)m.matcap.value=f.matcap}function S(m,f){let b=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function H_(e,t,n,i){let s={},r={};function a(b,v){let _=v.program;i.uniformBlockBinding(b,_,s[b.id])}function o(b,v){let _=s[b.id];if(_===void 0)x(b),_=c(b),s[b.id]=_,b.addEventListener("dispose",m);let A=v.program;i.updateUBOMapping(b,A);let E=t.render.frame;if(r[b.id]!==E)l(b),r[b.id]=E}function c(b){let v=e.createBuffer(),{__size:_,usage:A}=b;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,_,A),e.bindBuffer(e.UNIFORM_BUFFER,null),v}function l(b){let v=s[b.id],{uniforms:_,__cache:A}=b;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let E=0,g=_.length;E<g;E++){let y=_[E];if(Array.isArray(y))for(let T=0,L=y.length;T<L;T++)u(y[T],E,T,A);else u(y,E,0,A)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(b,v,_,A){if(d(b,v,_,A)===!0){let{__offset:E,value:g}=b;if(Array.isArray(g)){let y=0;for(let T=0;T<g.length;T++){let L=g[T],P=S(L,!0);h(L,b.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,b.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,b.__data)}}function h(b,v,_){if(typeof b==="number"||typeof b==="boolean")v[_]=b;else if(b.isMatrix3)v[_]=b.elements[0],v[_+1]=b.elements[1],v[_+2]=b.elements[2],v[_+3]=0,v[_+4]=b.elements[3],v[_+5]=b.elements[4],v[_+6]=b.elements[5],v[_+7]=0,v[_+8]=b.elements[6],v[_+9]=b.elements[7],v[_+10]=b.elements[8],v[_+11]=0;else if(ArrayBuffer.isView(b))v.set(b.subarray(0,v.length-_),_);else b.toArray(v,_)}function d(b,v,_,A){let E=b.value,g=v+"_"+_;if(Array.isArray(E)){if(A[g]===void 0)A[g]=[];let y=A[g],T=!1;for(let L=0;L<E.length;L++)if(p(E[L],y,L)===!0)T=!0;return T}return p(E,A,g)}function p(b,v,_){if(v[_]===void 0){if(typeof b==="number"||typeof b==="boolean")v[_]=b;else if(ArrayBuffer.isView(b))v[_]=b.slice();else v[_]=b.clone();return!0}else{let A=v[_];if(typeof b==="number"||typeof b==="boolean"){if(A!==b)return v[_]=b,!0}else if(ArrayBuffer.isView(b))return!0;else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function x(b){let v=b.uniforms,_=0,A=16;for(let g=0,y=v.length;g<y;g++){let T=Array.isArray(v[g])?v[g]:[v[g]];for(let L=0,P=T.length;L<P;L++){let D=T[L],k=Array.isArray(D.value)?D.value:[D.value],R=Array.isArray(v[g])||Array.isArray(D.value),G=_;for(let I=0,q=k.length;I<q;I++){let O=k[I],Y=S(O,R),ee=_%A,fe=ee%Y.boundary,J=ee+fe;if(_+=fe,J!==0&&A-J<Y.storage)_+=A-J;if(I===0)G=_;_+=Y.storage}let U=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new U((_-G)/Float32Array.BYTES_PER_ELEMENT),D.__offset=G}}let E=_%A;if(E>0)_+=A-E;return b.__size=_,b.__cache={},this}function S(b,v){let _={boundary:0,storage:0};if(typeof b==="number"||typeof b==="boolean")_.boundary=4,_.storage=4;else if(b.isVector2)_.boundary=8,_.storage=8;else if(b.isVector3||b.isColor)_.boundary=16,_.storage=12;else if(b.isVector4)_.boundary=16,_.storage=16;else if(b.isMatrix3)_.boundary=16,_.storage=48;else if(b.isMatrix4)_.boundary=16,_.storage=64;else if(b.isTexture)Ae("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(b))_.boundary=16,_.storage=b.byteLength;else Ae("WebGLRenderer: Unsupported uniform value type.",b);if(v===!0)_.boundary=16,_.storage=Math.ceil(_.storage/16)*16;return _}function m(b){let v=b.target;v.removeEventListener("dispose",m),e.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let b in s)e.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:f}}var V_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function W_(){if($n===null)$n=new Fr(V_,16,16,hs,Yn),$n.name="DFG_LUT",$n.minFilter=Ct,$n.magFilter=Ct,$n.wrapS=Kn,$n.wrapT=Kn,$n.generateMipmaps=!1,$n.needsUpdate=!0;return $n}class bf{constructor(e={}){let{canvas:t=bd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=_n}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let x=d,S=new Set([Fc,Dc,Lc]),m=new Set([_n,Li,Cr,ls,Pc,Ic]),f=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},_=null,A=null,E=[],g=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,L=!1,P=null,D=null,k=null,R=null;this._outputColorSpace=Fi;let G=0,U=0,I=null,q=-1,O=null,Y=new Ze,ee=new Ze,fe=null,J=new Le(0),se=0,{width:_e,height:Pe}=t,Re=1,ve=null,st=null,Xe=new Ze(0,0,_e,Pe),ze=new Ze(0,0,_e,Pe),ft=!1,$e=new as,St=new no,Tt=!1,an=!1,mn=new Ne,At=new z,Wt=new Ze,on={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cn=!1;function In(){return I===null?Re:1}let B=n;function Ln(w,N){return t.getContext(w,N)}let rt,Nt,pe,lt,De,Be,qt,C,M,H,ie,te,oe,he,K,Q,ce,F,Z,j,re,ae,de;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Mu}`);if(t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),B===null){if(B=Ln("webgl2",w),B===null)if(Ln("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ce()}catch(w){throw t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),Fe("WebGLRenderer: "+w.message),w}function Ce(){if(rt=new tx(B),rt.init(),re=new O_(B,rt),Nt=new Wb(B,rt,e,re),pe=new N_(B,rt),Nt.reversedDepthBuffer&&h)pe.buffers.depth.setReversed(!0);D=B.createFramebuffer(),k=B.createFramebuffer(),R=B.createFramebuffer(),lt=new sx(B),De=new y_,Be=new U_(B,rt,pe,De,Nt,re,lt),qt=new ex(T),C=new ag(B),ae=new Hb(B,C),M=new nx(B,C,lt,ae),H=new ax(B,M,C,ae,lt),F=new rx(B,Nt,Be),K=new qb(De),ie=new v_(T,qt,rt,Nt,ae,K),te=new G_(T,De),oe=new M_,he=new C_(rt),ce=new Gb(T,qt,pe,H,p,o),Q=new F_(T,H,Nt),de=new H_(B,lt,Nt,pe),Z=new Vb(B,rt,lt),j=new ix(B,rt,lt),lt.programs=ie.programs,T.capabilities=Nt,T.extensions=rt,T.properties=De,T.renderLists=oe,T.shadowMap=Q,T.state=pe,T.info=lt}if(x!==_n)y=new cx(x,t.width,t.height,a,i,s);let Te=new mf(T,B);this.xr=Te,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=rt.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=rt.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(w){if(w===void 0)return;Re=w,this.setSize(_e,Pe,!1)},this.getSize=function(w){return w.set(_e,Pe)},this.setSize=function(w,N,X=!0){if(Te.isPresenting){Ae("WebGLRenderer: Can't change size while VR device is presenting.");return}if(_e=w,Pe=N,t.width=Math.floor(w*Re),t.height=Math.floor(N*Re),X===!0)t.style.width=w+"px",t.style.height=N+"px";if(y!==null)y.setSize(t.width,t.height);this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(_e*Re,Pe*Re).floor()},this.setDrawingBufferSize=function(w,N,X){_e=w,Pe=N,Re=X,t.width=Math.floor(w*X),t.height=Math.floor(N*X),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(x===_n){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){Ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Y)},this.getViewport=function(w){return w.copy(Xe)},this.setViewport=function(w,N,X,V){if(w.isVector4)Xe.set(w.x,w.y,w.z,w.w);else Xe.set(w,N,X,V);pe.viewport(Y.copy(Xe).multiplyScalar(In()).round())},this.getScissor=function(w){return w.copy(ze)},this.setScissor=function(w,N,X,V){if(w.isVector4)ze.set(w.x,w.y,w.z,w.w);else ze.set(w,N,X,V);pe.scissor(ee.copy(ze).multiplyScalar(In()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(w){pe.setScissorTest(ft=w)},this.setOpaqueSort=function(w){ve=w},this.setTransparentSort=function(w){st=w},this.getClearColor=function(w){return w.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor(...arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,X=!0){let V=0;if(w){let W=!1;if(I!==null){let ue=I.texture.format;W=S.has(ue)}if(W){let ue=I.texture.type,ye=m.has(ue),le=ce.getClearColor(),xe=ce.getClearAlpha(),{r:we,g:ke,b:je}=le;if(ye)f[0]=we,f[1]=ke,f[2]=je,f[3]=xe,B.clearBufferuiv(B.COLOR,0,f);else b[0]=we,b[1]=ke,b[2]=je,b[3]=xe,B.clearBufferiv(B.COLOR,0,b)}else V|=B.COLOR_BUFFER_BIT}if(N)V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(X)V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(V!==0)B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),P=w},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),ce.dispose(),oe.dispose(),he.dispose(),Be.dispose(),De.dispose(),qt.dispose(),H.dispose(),M.dispose(),ae.dispose(),de.dispose(),ie.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Eh),Te.removeEventListener("sessionend",Rh),Zi.stop()};function ge(w){w.preventDefault(),Ar("WebGLRenderer: Context Lost."),L=!0}function Ie(){Ar("WebGLRenderer: Context Restored."),L=!1;let w=lt.autoReset,N=Q.enabled,X=Q.autoUpdate,V=Q.needsUpdate,W=Q.type;Ce(),lt.autoReset=w,Q.enabled=N,Q.autoUpdate=X,Q.needsUpdate=V,Q.type=W}function Ge(w){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function be(w){let N=w.target;N.removeEventListener("dispose",be),at(N)}function at(w){Ut(w),De.remove(w)}function Ut(w){let N=De.get(w).programs;if(N!==void 0){if(N.forEach(function(X){ie.releaseProgram(X)}),w.isShaderMaterial)ie.releaseShaderCache(w)}}this.renderBufferDirect=function(w,N,X,V,W,ue){if(N===null)N=on;let ye=W.isMesh&&W.matrixWorld.determinantAffine()<0,le=em(w,N,X,V,W);pe.setMaterial(V,ye);let xe=X.index,we=1;if(V.wireframe===!0){if(xe=M.getWireframeAttribute(X),xe===void 0)return;we=2}let ke=X.drawRange,je=X.attributes.position,Se=ke.start*we,Je=(ke.start+ke.count)*we;if(ue!==null)Se=Math.max(Se,ue.start*we),Je=Math.min(Je,(ue.start+ue.count)*we);if(xe!==null)Se=Math.max(Se,0),Je=Math.min(Je,xe.count);else if(je!==void 0&&je!==null)Se=Math.max(Se,0),Je=Math.min(Je,je.count);let Et=Je-Se;if(Et<0||Et===1/0)return;ae.setup(W,V,le,X,xe);let ht,ot=Z;if(xe!==null)ht=C.get(xe),ot=j,ot.setIndex(ht);if(W.isMesh)if(V.wireframe===!0)pe.setLineWidth(V.wireframeLinewidth*In()),ot.setMode(B.LINES);else ot.setMode(B.TRIANGLES);else if(W.isLine){let Xt=V.linewidth;if(Xt===void 0)Xt=1;if(pe.setLineWidth(Xt*In()),W.isLineSegments)ot.setMode(B.LINES);else if(W.isLineLoop)ot.setMode(B.LINE_LOOP);else ot.setMode(B.LINE_STRIP)}else if(W.isPoints)ot.setMode(B.POINTS);else if(W.isSprite)ot.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(!rt.get("WEBGL_multi_draw")){let{_multiDrawStarts:Xt,_multiDrawCounts:Me,_multiDrawCount:Qt}=W,tt=xe?C.get(xe).bytesPerElement:1,$i=De.get(V).currentProgram.getUniforms();for(let Kt=0;Kt<Qt;Kt++)$i.setValue(B,"_gl_DrawID",Kt),ot.render(Xt[Kt]/tt,Me[Kt])}else ot.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)ot.renderInstances(Se,Et,W.count);else if(X.isInstancedBufferGeometry){let Xt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Me=Math.min(X.instanceCount,Xt);ot.renderInstances(Se,Et,Me)}else ot.render(Se,Et)};function ai(w,N,X,V){if(P!==null&&w.isNodeMaterial)P.setObject(V,w);if(Tt===!0)K.setState(w,X,!1);if(w.transparent===!0&&w.side===yt&&w.forceSinglePass===!1)w.side=Jt,w.needsUpdate=!0,pr(w,N,V),w.side=Ii,w.needsUpdate=!0,pr(w,N,V),w.side=yt;else pr(w,N,V)}this.compile=function(w,N,X=null){if(X===null)X=w;if(P!==null)P.renderStart(w,N,X);if(A=he.get(X),A.init(N),g.push(A),X.traverseVisible(function(W){if(W.isLight&&W.layers.test(N.layers)){if(A.pushLight(W),W.castShadow)A.pushShadow(W)}}),w!==X)w.traverseVisible(function(W){if(W.isLight&&W.layers.test(N.layers)){if(A.pushLight(W),W.castShadow)A.pushShadow(W)}});if(A.setupLights(),P!==null)P.updateLights(A.state.lightsArray);if(an=this.localClippingEnabled,Tt=K.init(this.clippingPlanes,an),Tt===!0)K.setGlobalState(this.clippingPlanes,N);if(P!==null)Q.render(A.state.shadowsArray,X,N);let V=new Set;if(w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ue=W.material;if(ue)if(Array.isArray(ue))for(let ye=0;ye<ue.length;ye++){let le=ue[ye];ai(le,X,N,W),V.add(le)}else ai(ue,X,N,W),V.add(ue)}),A=g.pop(),P!==null)P.renderEnd();return V},this.compileAsync=function(w,N,X=null){let V=this.compile(w,N,X);return new Promise((W)=>{function ue(){if(V.forEach(function(ye){let xe=De.get(ye).currentProgram;if(xe===void 0||xe.isReady())V.delete(ye)}),V.size===0){W(w);return}setTimeout(ue,10)}if(rt.get("KHR_parallel_shader_compile")!==null)ue();else setTimeout(ue,10)})};let Wo=null;function $p(w){if(Wo)Wo(w)}function Eh(){Zi.stop()}function Rh(){Zi.start()}let Zi=new $d;if(Zi.setAnimationLoop($p),typeof self<"u")Zi.setContext(self);this.setAnimationLoop=function(w){Wo=w,Te.setAnimationLoop(w),w===null?Zi.stop():Zi.start()},Te.addEventListener("sessionstart",Eh),Te.addEventListener("sessionend",Rh),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(P!==null)P.renderStart(w,N);let X=Te.enabled===!0&&Te.isPresenting===!0,V=y!==null&&(I===null||X)&&y.begin(T,I);if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(N.parent===null&&N.matrixWorldAutoUpdate===!0)N.updateMatrixWorld();if(Te.enabled===!0&&Te.isPresenting===!0&&(y===null||y.isCompositing()===!1)){if(Te.cameraAutoUpdate===!0)Te.updateCamera(N);N=Te.getCamera()}if(w.isScene===!0)w.onBeforeRender(T,w,N,I);if(A=he.get(w,g.length),A.init(N),A.state.textureUnits=Be.getTextureUnits(),g.push(A),mn.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera)St.setFromArrayCamera(N);else $e.setFromProjectionMatrix(mn,xl,N.reversedDepth);if(an=this.localClippingEnabled,Tt=K.init(this.clippingPlanes,an),_=oe.get(w,E.length),_.init(),E.push(_),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){let ye=T.xr.getDepthSensingMesh();if(ye!==null)qo(ye,N,-1/0,T.sortObjects)}if(qo(w,N,0,T.sortObjects),_.finish(),P!==null)P.updateLights(A.state.lightsArray);if(T.sortObjects===!0)_.sort(ve,st);if(cn=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,cn)ce.addToRenderList(_,w);if(this.info.autoReset===!0)this.info.reset();if(Tt===!0)K.beginShadows();let W=A.state.shadowsArray;if(Q.render(W,w,N),Tt===!0)K.endShadows();if((V&&y.hasRenderPass())===!1){let ye=_.opaque,le=_.transmissive;if(A.setupLights(),N.isArrayCamera){let xe=N.cameras;if(le.length>0)for(let we=0,ke=xe.length;we<ke;we++){let je=xe[we];Ph(ye,le,w,je)}if(cn)ce.render(w);for(let we=0,ke=xe.length;we<ke;we++){let je=xe[we];Ch(_,w,je,je.viewport)}}else{if(le.length>0)Ph(ye,le,w,N);if(cn)ce.render(w);Ch(_,w,N)}}if(I!==null&&U===0)Be.updateMultisampleRenderTarget(I),Be.updateRenderTargetMipmap(I);if(V)y.end(T);if(w.isScene===!0)w.onAfterRender(T,w,N);if(ae.resetDefaultState(),q=-1,O=null,g.pop(),g.length>0){if(A=g[g.length-1],Be.setTextureUnits(A.state.textureUnits),Tt===!0)K.setGlobalState(T.clippingPlanes,A.state.camera)}else A=null;if(E.pop(),E.length>0)_=E[E.length-1];else _=null;if(P!==null)P.renderEnd()};function qo(w,N,X,V){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(N)}else if(w.isLight){if(A.pushLight(w),w.castShadow)A.pushShadow(w)}else if(w.isSprite){let ye=N.isArrayCamera?St:$e;if(!w.frustumCulled||w.intersectsFrustum(ye)){if(V)Wt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(mn);let le=H.update(w),xe=w.material;if(xe.visible)_.push(w,le,xe,X,Wt.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let ye=N.isArrayCamera?St:$e;if(!w.frustumCulled||w.intersectsFrustum(ye)){let le=H.update(w),xe=w.material;if(V){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();Wt.copy(w.boundingSphere.center)}else{if(le.boundingSphere===null)le.computeBoundingSphere();Wt.copy(le.boundingSphere.center)}Wt.applyMatrix4(w.matrixWorld).applyMatrix4(mn)}if(Array.isArray(xe)){let we=le.groups;for(let ke=0,je=we.length;ke<je;ke++){let Se=we[ke],Je=xe[Se.materialIndex];if(Je&&Je.visible)_.push(w,le,Je,X,Wt.z,Se,N)}}else if(xe.visible)_.push(w,le,xe,X,Wt.z,null,N)}}}let ue=w.children;for(let ye=0,le=ue.length;ye<le;ye++)qo(ue[ye],N,X,V)}function Ch(w,N,X,V){let{opaque:W,transmissive:ue,transparent:ye}=w;if(A.setupLightsView(X),Tt===!0)K.setGlobalState(T.clippingPlanes,X);if(V)pe.viewport(Y.copy(V));if(W.length>0)la(W,N,X);if(ue.length>0)la(ue,N,X);if(ye.length>0)la(ye,N,X);pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Ph(w,N,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[V.id]===void 0){let Se=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[V.id]=new ln(1,1,{generateMipmaps:!0,type:Se?Yn:_n,minFilter:Ht,samples:Math.max(4,Nt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:We.workingColorSpace})}let ue=A.state.transmissionRenderTarget[V.id],ye=V.viewport||Y;ue.setSize(ye.z*T.transmissionResolutionScale,ye.w*T.transmissionResolutionScale);let le=T.getRenderTarget(),xe=T.getActiveCubeFace(),we=T.getActiveMipmapLevel();if(T.setRenderTarget(ue),T.getClearColor(J),se=T.getClearAlpha(),se<1)T.setClearColor(16777215,.5);if(T.clear(),cn)ce.render(X);let ke=T.toneMapping;T.toneMapping=On;let je=V.viewport;if(V.viewport!==void 0)V.viewport=void 0;if(A.setupLightsView(V),Tt===!0)K.setGlobalState(T.clippingPlanes,V);if(la(w,X,V),Be.updateMultisampleRenderTarget(ue),Be.updateRenderTargetMipmap(ue),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Je=0,Et=N.length;Je<Et;Je++){let ht=N[Je],{object:ot,geometry:Xt,material:Me,group:Qt}=ht;if(Me.side===yt&&ot.layers.test(V.layers)){let tt=Me.side;Me.side=Jt,Me.needsUpdate=!0,Ih(ot,X,V,Xt,Me,Qt),Me.side=tt,Me.needsUpdate=!0,Se=!0}}if(Se===!0)Be.updateMultisampleRenderTarget(ue),Be.updateRenderTargetMipmap(ue)}if(T.setRenderTarget(le,xe,we),T.setClearColor(J,se),je!==void 0)V.viewport=je;T.toneMapping=ke}function la(w,N,X){let V=N.isScene===!0?N.overrideMaterial:null;for(let W=0,ue=w.length;W<ue;W++){let ye=w[W],{object:le,geometry:xe,group:we}=ye,ke=ye.material;if(ke.allowOverride===!0&&V!==null)ke=V;if(le.layers.test(X.layers))Ih(le,N,X,xe,ke,we)}}function Ih(w,N,X,V,W,ue){if(P!==null&&W.isNodeMaterial)P.setObject(w,W);if(w.onBeforeRender(T,N,X,V,W,ue),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(T,N,X,V,w,ue),W.transparent===!0&&W.side===yt&&W.forceSinglePass===!1)W.side=Jt,W.needsUpdate=!0,T.renderBufferDirect(X,N,V,W,w,ue),W.side=Ii,W.needsUpdate=!0,T.renderBufferDirect(X,N,V,W,w,ue),W.side=yt;else T.renderBufferDirect(X,N,V,W,w,ue);w.onAfterRender(T,N,X,V,W,ue)}function Lh(w){let N=0;for(let X of w)if(X.texture!==null)N++;return N}function pr(w,N,X){if(N.isScene!==!0)N=on;let V=De.get(w),W=A.state.lights,ue=A.state.shadowsArray,ye=W.state.version,le=ie.getParameters(w,W.state,ue,N,X,A.state.lightProbeGridArray),xe=ie.getProgramCacheKey(le),we=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let ke=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;if(V.envMap=qt.get(w.envMap||V.environment,ke),V.envMapRotation=V.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,we===void 0)w.addEventListener("dispose",be),we=new Map,V.programs=we,V.programVariants=new Map;let je=we.get(xe);if(je!==void 0){if(V.currentProgram===je&&V.lightsStateVersion===ye)return Fh(w,le),je}else{if(le.uniforms=ie.getUniforms(w),P!==null&&w.isNodeMaterial)P.build(w,X,le);w.onBeforeCompile(le,T),je=ie.acquireProgram(le,xe),we.set(xe,je),V.uniforms=le.uniforms}let Se=V.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)Se.clippingPlanes=K.uniform;if(Fh(w,le),V.needsLights=nm(w),V.lightsStateVersion=ye,V.needsLights)Se.ambientLightColor.value=W.state.ambient,Se.lightProbe.value=W.state.probe,Se.sunLights.value=W.state.sun,Se.sunLightShadows.value=W.state.sunShadow,Se.directionalLights.value=W.state.directional,Se.directionalLightShadows.value=W.state.directionalShadow,Se.spotLights.value=W.state.spot,Se.spotLightShadows.value=W.state.spotShadow,Se.rectAreaLights.value=W.state.rectArea,Se.ltc_1.value=W.state.rectAreaLTC1,Se.ltc_2.value=W.state.rectAreaLTC2,Se.pointLights.value=W.state.point,Se.pointLightShadows.value=W.state.pointShadow,Se.hemisphereLights.value=W.state.hemi,Se.sunShadowMatrix.value=W.state.sunShadowMatrix,Se.sunShadowCascade.value=W.state.sunShadowCascade,Se.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Se.spotLightMatrix.value=W.state.spotLightMatrix,Se.spotLightMap.value=W.state.spotLightMap,Se.pointShadowMatrix.value=W.state.pointShadowMatrix;return V.numLightProbeGrids=Lh(A.state.lightProbeGridArray),V.currentProgram=je,V.uniformsList=null,je}function Qp(w,N,X,V,W){let ue=De.get(w),ye=ue.currentProgram.id+","+V+","+W,le=ue.programVariants.get(ye);if(le===void 0)le=pr(w,N,X),ue.programVariants.set(ye,le);else ue.currentProgram=le,ue.uniformsList=null,ue.outputColorSpace=V,ue.toneMapping=W;return le}function Dh(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Kr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Fh(w,N){let X=De.get(w);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function em(w,N,X,V,W){if(N.isScene!==!0)N=on;Be.resetTextureUnits();let ue=N.fog,ye=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,le=I===null?T.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:We.workingColorSpace,xe=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,we=qt.get(V.envMap||ye,xe),ke=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,je=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Se=!!X.morphAttributes.position,Je=!!X.morphAttributes.normal,Et=!!X.morphAttributes.color,ht=On;if(V.toneMapped){if(I===null||I.isXRRenderTarget===!0)ht=T.toneMapping}let ot=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Xt=ot!==void 0?ot.length:0,Me=De.get(V),Qt=A.state.lights;if(Tt===!0){if(an===!0||w!==O){let gt=w===O&&V.id===q;K.setState(V,w,gt)}}let tt=!1,$i=!1;if(V.version===Me.__version){if(Me.needsLights&&Me.lightsStateVersion!==Qt.state.version)tt=!0;else if(W.isBatchedMesh&&Me.batching===!1)tt=!0;else if(!W.isBatchedMesh&&Me.batching===!0)tt=!0;else if(W.isBatchedMesh&&Me.batchingColor===!0&&W._colorsTexture===null)tt=!0;else if(W.isBatchedMesh&&Me.batchingColor===!1&&W._colorsTexture!==null)tt=!0;else if(W.isInstancedMesh&&Me.instancing===!1)tt=!0;else if(!W.isInstancedMesh&&Me.instancing===!0)tt=!0;else if(W.isSkinnedMesh&&Me.skinning===!1)tt=!0;else if(!W.isSkinnedMesh&&Me.skinning===!0)tt=!0;else if(W.isInstancedMesh&&Me.instancingColor===!0&&W.instanceColor===null)tt=!0;else if(W.isInstancedMesh&&Me.instancingColor===!1&&W.instanceColor!==null)tt=!0;else if(W.isInstancedMesh&&Me.instancingMorph===!0&&W.morphTexture===null)tt=!0;else if(W.isInstancedMesh&&Me.instancingMorph===!1&&W.morphTexture!==null)tt=!0;else if(Me.envMap!==we)tt=!0;else if(V.fog===!0&&Me.fog!==ue)tt=!0;else if(Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==K.numPlanes||Me.numIntersection!==K.numIntersection))tt=!0;else if(Me.vertexAlphas!==ke)tt=!0;else if(Me.vertexTangents!==je)tt=!0;else if(Me.morphTargets!==Se)tt=!0;else if(Me.morphNormals!==Je)tt=!0;else if(Me.morphColors!==Et)tt=!0;else if(Me.morphTargetsCount!==Xt)tt=!0;else if(Me.numLightProbeGrids!==Lh(A.state.lightProbeGridArray))tt=!0;else if(Me.outputColorSpace!==le||Me.toneMapping!==ht)$i=!0}else tt=!0,Me.__version=V.version;let Kt=Me.currentProgram;if(tt===!0||$i===!0){if(Kt=$i===!0?Qp(V,N,W,le,ht):pr(V,N,W),P&&V.isNodeMaterial)P.onUpdateProgram(V,Kt,Me)}let ha=!1,wi=!1,Qi=!1,Qe=Kt.getUniforms(),zt=Me.uniforms;if(pe.useProgram(Kt.program))ha=!0,wi=!0,Qi=!0;if(V.id!==q)q=V.id,wi=!0;if(ha||O!==w){if(pe.buffers.depth.getReversed()&&w.reversedDepth!==!0)w._reversedDepth=!0,w.updateProjectionMatrix();Qe.setValue(B,"projectionMatrix",w.projectionMatrix),Qe.setValue(B,"viewMatrix",w.matrixWorldInverse);let Ot=Qe.map.cameraPosition;if(Ot!==void 0)Ot.setValue(B,At.setFromMatrixPosition(w.matrixWorld));if(Nt.logarithmicDepthBuffer)Qe.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)Qe.setValue(B,"isOrthographic",w.isOrthographicCamera===!0);if(O!==w)O=w,wi=!0,Qi=!0}if(Me.needsLights){if(Qt.state.sunShadowMap.length>0)Qe.setValue(B,"sunShadowMap",Qt.state.sunShadowMap,Be);if(Qt.state.directionalShadowMap.length>0)Qe.setValue(B,"directionalShadowMap",Qt.state.directionalShadowMap,Be);if(Qt.state.spotShadowMap.length>0)Qe.setValue(B,"spotShadowMap",Qt.state.spotShadowMap,Be);if(Qt.state.pointShadowMap.length>0)Qe.setValue(B,"pointShadowMap",Qt.state.pointShadowMap,Be)}if(W.isSkinnedMesh){Qe.setOptional(B,W,"bindMatrix"),Qe.setOptional(B,W,"bindMatrixInverse");let gt=W.skeleton;if(gt){if(gt.boneTexture===null)gt.computeBoneTexture();Qe.setValue(B,"boneTexture",gt.boneTexture,Be)}}if(W.isBatchedMesh){if(Qe.setOptional(B,W,"batchingTexture"),Qe.setValue(B,"batchingTexture",W._matricesTexture,Be),Qe.setOptional(B,W,"batchingIdTexture"),Qe.setValue(B,"batchingIdTexture",W._indirectTexture,Be),Qe.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null)Qe.setValue(B,"batchingColorTexture",W._colorsTexture,Be)}let Dn=X.morphAttributes;if(Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)F.update(W,X,Kt);if(wi||Me.receiveShadow!==W.receiveShadow)Me.receiveShadow=W.receiveShadow,Qe.setValue(B,"receiveShadow",W.receiveShadow);if((V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null)zt.envMapIntensity.value=N.environmentIntensity;if(zt.dfgLUT!==void 0)zt.dfgLUT.value=W_();if(wi){if(Qe.setValue(B,"toneMappingExposure",T.toneMappingExposure),Me.needsLights)tm(zt,Qi);if(ue&&V.fog===!0)te.refreshFogUniforms(zt,ue);if(te.refreshMaterialUniforms(zt,V,Re,Pe,A.state.transmissionRenderTarget[w.id]),Me.needsLights&&Me.numLightProbeGrids>0){let gt=v,Ot=0;for(let oi of A.state.lightProbeGridArray){if(oi.texture===null)continue;gt.textures[Ot]=oi.texture,gt.min[Ot]=oi.boundingBox.min,gt.max[Ot]=oi.boundingBox.max,gt.resolution[Ot]=oi.resolution,Ot++}for(let oi in gt)gt[oi].length=Ot;zt.probesSH.value=gt.textures,zt.probesMin.value=gt.min,zt.probesMax.value=gt.max,zt.probesResolution.value=gt.resolution}Kr.upload(B,Dh(Me),zt,Be)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0)Kr.upload(B,Dh(Me),zt,Be),V.uniformsNeedUpdate=!1;if(V.isSpriteMaterial)Qe.setValue(B,"center",W.center);if(Qe.setValue(B,"modelViewMatrix",W.modelViewMatrix),Qe.setValue(B,"normalMatrix",W.normalMatrix),Qe.setValue(B,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let gt=V.uniformsGroups;for(let Ot=0,oi=gt.length;Ot<oi;Ot++){let Uh=gt[Ot];de.update(Uh,Kt),de.bind(Uh,Kt)}}return Kt}function tm(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function nm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,N,X){let V=De.get(w);if(V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1)V.__useRenderToTexture=!1;De.get(w.texture).__webglTexture=N,De.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let X=De.get(w);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,X=0){I=w,G=N,U=X;let V=null,W=!1,ue=!1;if(w){let le=De.get(w);if(le.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(B.FRAMEBUFFER,le.__webglFramebuffer),Y.copy(w.viewport),ee.copy(w.scissor),fe=w.scissorTest,pe.viewport(Y),pe.scissor(ee),pe.setScissorTest(fe),q=-1;return}else if(le.__webglFramebuffer===void 0)Be.setupRenderTarget(w);else if(le.__hasExternalTextures)Be.rebindTextures(w,De.get(w.texture).__webglTexture,De.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ke=w.depthTexture;if(le.__boundDepthTexture!==ke){if(ke!==null&&De.has(ke)&&(w.width!==ke.image.width||w.height!==ke.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(w)}}let xe=w.texture;if(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)ue=!0;let we=De.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray(we[N]))V=we[N][X];else V=we[N];W=!0}else if(w.samples>0&&Be.useMultisampledRTT(w)===!1)V=De.get(w).__webglMultisampledFramebuffer;else if(Array.isArray(we))V=we[X];else V=we;Y.copy(w.viewport),ee.copy(w.scissor),fe=w.scissorTest}else Y.copy(Xe).multiplyScalar(Re).floor(),ee.copy(ze).multiplyScalar(Re).floor(),fe=ft;if(X!==0)V=D;if(pe.bindFramebuffer(B.FRAMEBUFFER,V))pe.drawBuffers(w,V);if(pe.viewport(Y),pe.scissor(ee),pe.setScissorTest(fe),W){let le=De.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+N,le.__webglTexture,X)}else if(ue){let le=N;for(let xe=0;xe<w.textures.length;xe++){let we=De.get(w.textures[xe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+xe,we.__webglTexture,X,le)}}else if(w!==null&&X!==0){let le=De.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,le.__webglTexture,X)}q=-1};function Nh(w){let N=De.get(w);if(N.__readFormat!==w.format||N.__readType!==w.type)N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=Nt.textureFormatReadable(w.format),N.__typeReadable=Nt.textureTypeReadable(w.type);return N}if(this.readRenderTargetPixels=function(w,N,X,V,W,ue,ye,le=0){if(!(w&&w.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=De.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0){if(xe=xe[ye],Array.isArray(xe))xe=xe[0]}if(xe){pe.bindFramebuffer(B.FRAMEBUFFER,xe);try{let we=w.textures[le],{format:ke,type:je}=we;if(w.textures.length>1)B.readBuffer(B.COLOR_ATTACHMENT0+le);let Se=Nh(we);if(Se.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(N>=0&&N<=w.width-V&&(X>=0&&X<=w.height-W))B.readPixels(N,X,V,W,re.convert(ke),re.convert(je),ue)}finally{let we=I!==null?De.get(I).__webglFramebuffer:null;pe.bindFramebuffer(B.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(w,N,X,V,W,ue,ye,le=0){if(!(w&&w.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=De.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0){if(xe=xe[ye],Array.isArray(xe))xe=xe[0]}if(xe)if(N>=0&&N<=w.width-V&&(X>=0&&X<=w.height-W)){pe.bindFramebuffer(B.FRAMEBUFFER,xe);let we=w.textures[le],{format:ke,type:je}=we;if(w.textures.length>1)B.readBuffer(B.COLOR_ATTACHMENT0+le);let Se=Nh(we);if(Se.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Je),B.bufferData(B.PIXEL_PACK_BUFFER,ue.byteLength,B.STREAM_READ),B.readPixels(N,X,V,W,re.convert(ke),re.convert(je),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Et=I!==null?De.get(I).__webglFramebuffer:null;pe.bindFramebuffer(B.FRAMEBUFFER,Et);let ht=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await _d(B,ht,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Je),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ue),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Je),B.deleteSync(ht),ue}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,X=0){let V=Math.pow(2,-X),W=Math.floor(w.image.width*V),ue=Math.floor(w.image.height*V),ye=N!==null?N.x:0,le=N!==null?N.y:0;Be.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,X,0,0,ye,le,W,ue),pe.unbindTexture()},this.copyTextureToTexture=function(w,N,X=null,V=null,W=0,ue=0){let ye,le,xe,we,ke,je,Se,Je,Et,ht=w.isCompressedTexture?w.mipmaps[ue]:w.image;if(X!==null)ye=X.max.x-X.min.x,le=X.max.y-X.min.y,xe=X.isBox3?X.max.z-X.min.z:1,we=X.min.x,ke=X.min.y,je=X.isBox3?X.min.z:0;else{let Qe=Math.pow(2,-W);if(ye=Math.floor(ht.width*Qe),le=Math.floor(ht.height*Qe),w.isDataArrayTexture)xe=ht.depth;else if(w.isData3DTexture)xe=Math.floor(ht.depth*Qe);else xe=1;we=0,ke=0,je=0}if(V!==null)Se=V.x,Je=V.y,Et=V.z;else Se=0,Je=0,Et=0;let ot=re.convert(N.format),Xt=re.convert(N.type),Me;if(N.isData3DTexture)Be.setTexture3D(N,0),Me=B.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)Be.setTexture2DArray(N,0),Me=B.TEXTURE_2D_ARRAY;else Be.setTexture2D(N,0),Me=B.TEXTURE_2D;pe.activeTexture(B.TEXTURE0),pe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,N.flipY),pe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),pe.pixelStorei(B.UNPACK_ALIGNMENT,N.unpackAlignment);let Qt=pe.getParameter(B.UNPACK_ROW_LENGTH),tt=pe.getParameter(B.UNPACK_IMAGE_HEIGHT),$i=pe.getParameter(B.UNPACK_SKIP_PIXELS),Kt=pe.getParameter(B.UNPACK_SKIP_ROWS),ha=pe.getParameter(B.UNPACK_SKIP_IMAGES);pe.pixelStorei(B.UNPACK_ROW_LENGTH,ht.width),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ht.height),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,we),pe.pixelStorei(B.UNPACK_SKIP_ROWS,ke),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,je);let wi=w.isDataArrayTexture||w.isData3DTexture,Qi=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let Qe=De.get(w),zt=De.get(N),Dn=De.get(Qe.__renderTarget),gt=De.get(zt.__renderTarget);pe.bindFramebuffer(B.READ_FRAMEBUFFER,Dn.__webglFramebuffer),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Ot=0;Ot<xe;Ot++){if(wi)B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,De.get(w).__webglTexture,W,je+Ot),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,De.get(N).__webglTexture,ue,Et+Ot);B.blitFramebuffer(we,ke,we+ye,ke+le,Se,Je,Se+ye,Je+le,B.DEPTH_BUFFER_BIT,B.NEAREST)}pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||De.has(w)){let Qe=De.get(w),zt=De.get(N);pe.bindFramebuffer(B.READ_FRAMEBUFFER,k),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,R);for(let Dn=0;Dn<xe;Dn++){if(wi)B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Qe.__webglTexture,W,je+Dn);else B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Qe.__webglTexture,W);if(Qi)B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,zt.__webglTexture,ue,Et+Dn);else B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,zt.__webglTexture,ue);if(W!==0)B.blitFramebuffer(we,ke,we+ye,ke+le,Se,Je,Se+ye,Je+le,B.COLOR_BUFFER_BIT,B.NEAREST);else if(Qi)B.copyTexSubImage3D(Me,ue,Se,Je,Et+Dn,we,ke,ye,le);else B.copyTexSubImage2D(Me,ue,Se,Je,we,ke,ye,le)}pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Qi)if(w.isDataTexture||w.isData3DTexture)B.texSubImage3D(Me,ue,Se,Je,Et,ye,le,xe,ot,Xt,ht.data);else if(N.isCompressedArrayTexture)B.compressedTexSubImage3D(Me,ue,Se,Je,Et,ye,le,xe,ot,ht.data);else B.texSubImage3D(Me,ue,Se,Je,Et,ye,le,xe,ot,Xt,ht);else if(w.isDataTexture)B.texSubImage2D(B.TEXTURE_2D,ue,Se,Je,ye,le,ot,Xt,ht.data);else if(w.isCompressedTexture)B.compressedTexSubImage2D(B.TEXTURE_2D,ue,Se,Je,ht.width,ht.height,ot,ht.data);else B.texSubImage2D(B.TEXTURE_2D,ue,Se,Je,ye,le,ot,Xt,ht);if(pe.pixelStorei(B.UNPACK_ROW_LENGTH,Qt),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,tt),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,$i),pe.pixelStorei(B.UNPACK_SKIP_ROWS,Kt),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,ha),ue===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0)B.generateMipmap(Me);pe.unbindTexture()},this.initRenderTarget=function(w){if(De.get(w).__webglFramebuffer===void 0)Be.setupRenderTarget(w)},this.initTexture=function(w){if(w.isCubeTexture)Be.setTextureCube(w,0);else if(w.isData3DTexture)Be.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)Be.setTexture2DArray(w,0);else Be.setTexture2D(w,0);pe.unbindTexture()},this.resetState=function(){G=0,U=0,I=null,pe.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}}var ar=function(){var e="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",n=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=="object")return{supported:!1};var s=WebAssembly.validate(n)?o(t):o(e),r,a=WebAssembly.instantiate(s,{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){var b=new Uint8Array(f.length);for(var v=0;v<f.length;++v){var _=f.charCodeAt(v);b[v]=_>96?_-97:_>64?_-39:_+4}var A=0;for(var v=0;v<f.length;++v)b[A++]=b[v]<60?i[b[v]]:(b[v]-60)*64+b[++v];return b.buffer.slice(0,A)}function c(f,b,v,_,A,E,g){var y=f.exports.sbrk,T=_+3&-4,L=y(T*A),P=y(E.length),D=new Uint8Array(f.exports.memory.buffer);D.set(E,P);var k=b(L,_,A,P,E.length);if(k==0&&g)g(L,T,A);if(v.set(D.subarray(L,L+_*A)),y(L-y(0)),k!=0)throw Error("Malformed buffer data: "+k)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function p(f){var b={object:new Worker(f),pending:0,requests:{}};return b.object.onmessage=function(v){var _=v.data;b.pending-=_.count,b.requests[_.id][_.action](_.value),delete b.requests[_.id]},b}function x(f){var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),v=new Blob([b],{type:"text/javascript"}),_=URL.createObjectURL(v);for(var A=h.length;A<f;++A)h[A]=p(_);for(var A=f;A<h.length;++A)h[A].object.postMessage({});h.length=f,URL.revokeObjectURL(_)}function S(f,b,v,_,A){var E=h[0];for(var g=1;g<h.length;++g)if(h[g].pending<E.pending)E=h[g];return new Promise(function(y,T){var L=new Uint8Array(v),P=++d;E.pending+=f,E.requests[P]={resolve:y,reject:T},E.object.postMessage({id:P,count:f,size:b,source:L,mode:_,filter:A},[L.buffer])})}function m(f){var b=f.data;self.ready.then(function(v){if(!b.id)return self.close();try{var _=new Uint8Array(b.count*b.size);c(v,v.exports[b.mode],_,b.count,b.size,b.source,v.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:_},[_.buffer])}catch(A){self.postMessage({id:b.id,count:b.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(f){x(f)},decodeVertexBuffer:function(f,b,v,_,A){c(r,r.exports.meshopt_decodeVertexBuffer,f,b,v,_,r.exports[l[A]])},decodeIndexBuffer:function(f,b,v,_){c(r,r.exports.meshopt_decodeIndexBuffer,f,b,v,_)},decodeIndexSequence:function(f,b,v,_){c(r,r.exports.meshopt_decodeIndexSequence,f,b,v,_)},decodeGltfBuffer:function(f,b,v,_,A,E){c(r,r.exports[u[A]],f,b,v,_,r.exports[l[E]])},decodeGltfBufferAsync:function(f,b,v,_,A){if(h.length>0)return S(f,b,v,u[_],l[A]);return a.then(function(){var E=new Uint8Array(f*b);return c(r,r.exports[u[_]],E,f,b,v,r.exports[l[A]]),E})}}}();var or=`
precision highp float; precision highp sampler2D;
uniform sampler2D uPano,uStroke; uniform vec3 uSun,uSunC,uSH[9]; uniform float uTime,uGlow,uExpo; uniform vec2 uTilt;
const float PI=3.14159265;
vec2 eq(vec3 d){return vec2(.5+atan(d.x,-d.z)*.15915494,.5+asin(clamp(d.y,-1.,1.))*.31830989);}
vec3 dec(vec3 c){return c*c*2.;}
vec3 pano(vec3 d,float l){return dec(textureLod(uPano,eq(d),l).rgb);}
vec3 irr(vec3 n){return max(vec3(0),uSH[0]+uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x+uSH[4]*(n.x*n.y)+uSH[5]*(n.y*n.z)+uSH[6]*(3.*n.z*n.z-1.)+uSH[7]*(n.x*n.z)+uSH[8]*(n.x*n.x-n.y*n.y));}
vec3 outc(vec3 c){c*=uExpo;c+=uGlow*vec3(1.,.80,.56)*(.35+c);c=mix(c,1.-exp(-c*1.35),smoothstep(.55,1.6,max(c.r,max(c.g,c.b))));c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(.41666))-.055,step(.0031308,c));float l=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(l),c,1.17),0.,1.);return mix(c,c*c*(3.-2.*c),.42);}
vec2 soff(vec4 s){return (s.rg-.50196)*.25;}
float h11(float p){p=fract(p*.1031);p*=p+33.33;return fract(p*(p+p));}
`;var xf="in vec3 position; in vec4 a; in vec4 b; out vec2 vq,vo; out vec4 vb; void main(){vq=position.xy;float c=cos(a.z),s=sin(a.z);vec2 p=position.xy*vec2(a.w,b.x);p.y+=b.y*(position.x*position.x-.3)*a.w;p=mat2(c,s,-s,c)*p;vo=-p;vb=b;gl_Position=vec4((a.xy+p)*2.-1.,0.,1.);}",_f=`precision highp float; in vec2 vq,vo; in vec4 vb; out vec4 o; float h(float p){p=fract(p*.1031);p*=p+33.33;return fract(p*(p+p));}
float n(float x,float s){float i=floor(x),f=fract(x);return mix(h(i+s),h(i+1.+s),f*f*(3.-2.*f));}
void main(){float y=vq.y,x=vq.x;float br=n(y*9.+x*.6,vb.z*91.)*.6+n(y*23.,vb.z*37.)*.4;float e=1.-.5*n(y*13.,vb.z*53.);if(abs(y)>.92-.16*n(x*5.,vb.z*7.)||x>e||x<-1.+.18*n(y*8.,vb.z*11.))discard;if(x>.35&&br<(x-.35)*.75)discard;
o=vec4(vo*4.+.50196,clamp(br*.8+.1+.22*(-y)*step(.6,abs(y)),0.,1.),vb.z);}`,vf="out vec3 vd; void main(){vd=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",yf=`
precision highp float; precision highp sampler2D;
uniform sampler2D uPano,uStroke; uniform vec3 uSun,uSunC,uSH[9]; uniform float uTime,uGlow,uExpo; uniform vec2 uTilt;
const float PI=3.14159265;
vec2 eq(vec3 d){return vec2(.5+atan(d.x,-d.z)*.15915494,.5+asin(clamp(d.y,-1.,1.))*.31830989);}
vec3 dec(vec3 c){return c*c*2.;}
vec3 pano(vec3 d,float l){return dec(textureLod(uPano,eq(d),l).rgb);}
vec3 irr(vec3 n){return max(vec3(0),uSH[0]+uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x+uSH[4]*(n.x*n.y)+uSH[5]*(n.y*n.z)+uSH[6]*(3.*n.z*n.z-1.)+uSH[7]*(n.x*n.z)+uSH[8]*(n.x*n.x-n.y*n.y));}
vec3 outc(vec3 c){c*=uExpo;c+=uGlow*vec3(1.,.80,.56)*(.35+c);c=mix(c,1.-exp(-c*1.35),smoothstep(.55,1.6,max(c.r,max(c.g,c.b))));c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(.41666))-.055,step(.0031308,c));float l=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(l),c,1.17),0.,1.);return mix(c,c*c*(3.-2.*c),.42);}
vec2 soff(vec4 s){return (s.rg-.50196)*.25;}
float h11(float p){p=fract(p*.1031);p*=p+33.33;return fract(p*(p+p));}
uniform vec4 uFil; uniform vec3 uFilV;
vec3 grad(vec3 c,float b){vec2 p=vec2(gl_FragCoord.x/uFilV.x,uFilV.y-gl_FragCoord.y/uFilV.x-uFilV.z);p+=(b-.5)*uFilV.y*vec2(.09,.06);float g=(1.-smoothstep(uFil.x,uFil.x+uFil.y,p.y))*(1.-smoothstep(uFil.w,uFil.w*1.75,p.x));g=max(uFil.z>0.?g:0.,1.-smoothstep(66.,150.,p.y));
 float l=dot(c,vec3(.3,.59,.11));vec3 t=mix(vec3(.10,.27,.57),vec3(.222,.412,.68),smoothstep(.36,.95,l));if(uFil.z<=0.){float q=p.y/(uFilV.y-2.*uFilV.z);g=1.-smoothstep(.10,.58,q);t=mix(vec3(.08,.20,.50),vec3(.36,.47,.78),smoothstep(.45,.95,l))*(1.-.22*(1.-smoothstep(44.,120.,p.y)));float e=uFil.x/(uFilV.y-2.*uFilV.z)-.05;c=mix(c,vec3(.975,.845,.765),uFil.y<0.?.86*(1.-smoothstep(uFil.w,uFil.w*1.3,p.x)):smoothstep(e,e+.11,q)*.80);if(uFil.y<0.)g*=smoothstep(uFil.w,uFil.w*1.3,p.x);}return mix(c,t,g*abs(uFil.z)*.96);}
in vec3 vd; out vec4 o; uniform float uDrift;
void main(){vec3 d=normalize(vd);float el=asin(clamp(d.y,-1.,1.));el+=uDrift*max(el,0.)*smoothstep(.02,.28,el);el=min(el,1.5);d=vec3(normalize(d.xz)*cos(el),sin(el)).xzy;vec2 uv=eq(d);vec2 k1=vec2(12.,6.),k2=vec2(30.,15.);
 vec4 s1=texture(uStroke,uv*k1),s2=texture(uStroke,uv.yx*k2.yx+.37);vec2 o2=soff(s2).yx;
 vec2 u1=uv+soff(s1)/k1,u2=uv+o2/k2;vec3 c1=dec(textureLod(uPano,u1,1.).rgb),c2=dec(textureLod(uPano,u2,0.).rgb),c0=dec(textureLod(uPano,uv,0.).rgb);
 float det=smoothstep(.015,.10,length(c1-c0));float m=max(step(.62,s2.a),det);vec3 c=mix(c1,c2,m);float b=mix(s1.b,s2.b,m);float id=mix(s1.a,s2.a,m);
 c*=1.+(b-.5)*.17+(id-.5)*.07;c=mix(c,c*vec3(1.05,1.,.95),step(.8,id));
 float sd=max(dot(d,uSun),0.);c+=vec3(1.,.72,.42)*(pow(sd,900.)*1.2+pow(sd,24.)*.16);
 o=vec4(grad(outc(c),b),1.);}`,Sf=`
precision highp float; precision highp sampler2D;
uniform sampler2D uPano,uStroke; uniform vec3 uSun,uSunC,uSH[9]; uniform float uTime,uGlow,uExpo; uniform vec2 uTilt;
const float PI=3.14159265;
vec2 eq(vec3 d){return vec2(.5+atan(d.x,-d.z)*.15915494,.5+asin(clamp(d.y,-1.,1.))*.31830989);}
vec3 dec(vec3 c){return c*c*2.;}
vec3 pano(vec3 d,float l){return dec(textureLod(uPano,eq(d),l).rgb);}
vec3 irr(vec3 n){return max(vec3(0),uSH[0]+uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x+uSH[4]*(n.x*n.y)+uSH[5]*(n.y*n.z)+uSH[6]*(3.*n.z*n.z-1.)+uSH[7]*(n.x*n.z)+uSH[8]*(n.x*n.x-n.y*n.y));}
vec3 outc(vec3 c){c*=uExpo;c+=uGlow*vec3(1.,.80,.56)*(.35+c);c=mix(c,1.-exp(-c*1.35),smoothstep(.55,1.6,max(c.r,max(c.g,c.b))));c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(.41666))-.055,step(.0031308,c));float l=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(l),c,1.17),0.,1.);return mix(c,c*c*(3.-2.*c),.42);}
vec2 soff(vec4 s){return (s.rg-.50196)*.25;}
float h11(float p){p=fract(p*.1031);p*=p+33.33;return fract(p*(p+p));}
in vec4 aN; in vec4 aC; uniform vec3 uC; uniform float uS; uniform vec4 uPal[40]; uniform float uBend;
out vec3 vN,vP,vA,vO; out vec4 vM; out float vAO;
void main(){vec3 p=position*uS+uC;vO=p;
#ifdef USE_INSTANCING
 mat4 m=modelMatrix*instanceMatrix;
#else
 mat4 m=modelMatrix;
#endif
 vec4 w=m*vec4(p,1.);vP=w.xyz;vN=normalize(mat3(m)*aN.xyz);vAO=aN.w;vA=pow(aC.rgb,vec3(2.2));vM=uPal[int(aC.a*255.+.5)];gl_Position=projectionMatrix*viewMatrix*w;}`,Mf=`
precision highp float; precision highp sampler2D;
uniform sampler2D uPano,uStroke; uniform vec3 uSun,uSunC,uSH[9]; uniform float uTime,uGlow,uExpo; uniform vec2 uTilt;
const float PI=3.14159265;
vec2 eq(vec3 d){return vec2(.5+atan(d.x,-d.z)*.15915494,.5+asin(clamp(d.y,-1.,1.))*.31830989);}
vec3 dec(vec3 c){return c*c*2.;}
vec3 pano(vec3 d,float l){return dec(textureLod(uPano,eq(d),l).rgb);}
vec3 irr(vec3 n){return max(vec3(0),uSH[0]+uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x+uSH[4]*(n.x*n.y)+uSH[5]*(n.y*n.z)+uSH[6]*(3.*n.z*n.z-1.)+uSH[7]*(n.x*n.z)+uSH[8]*(n.x*n.x-n.y*n.y));}
vec3 outc(vec3 c){c*=uExpo;c+=uGlow*vec3(1.,.80,.56)*(.35+c);c=mix(c,1.-exp(-c*1.35),smoothstep(.55,1.6,max(c.r,max(c.g,c.b))));c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(.41666))-.055,step(.0031308,c));float l=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(l),c,1.17),0.,1.);return mix(c,c*c*(3.-2.*c),.42);}
vec2 soff(vec4 s){return (s.rg-.50196)*.25;}
float h11(float p){p=fract(p*.1031);p*=p+33.33;return fract(p*(p+p));}
in vec3 vN,vP,vA,vO; in vec4 vM; in float vAO; out vec4 o; uniform float uFade,uShade; uniform vec3 uTint;
void main(){vec3 V=normalize(cameraPosition-vP),N=normalize(vN);if(!gl_FrontFacing)N=-N;float ao=clamp(vAO*1.05,0.,1.);ao*=ao;float metal=vM.x,rough=vM.y,kind=vM.z;vec3 A=vA*uTint;
 float grain=0.;
 if(kind>.5&&kind<1.5){float g=texture(uStroke,vec2(vO.x*1.7+vO.z*.9,vO.y*.10)).b;float g2=texture(uStroke,vec2(vO.x*5.3-vO.z*2.,vO.y*.31)).b;grain=(g-.45)*.55+(g2-.45)*.3;A*=1.+grain;A=pow(A,vec3(1.12));}
 float nv=max(dot(N,V),0.);vec3 R=reflect(-V,N);float nl=dot(N,uSun);float sh=smoothstep(.25,.8,vAO)*uShade;float sun=max(nl,0.)*sh;
 vec3 irrN=irr(N)*mix(vec3(.55,.52,.62),vec3(1.),ao);vec3 dif=A*(irrN+uSunC*sun*.95);
 if(kind>1.5&&kind<2.5){float r=pow(1.-nv,2.5);dif+=A*r*(irr(R)+uSunC*.35)*.9;dif*=.92+.25*texture(uStroke,vO.xy*2.3+vO.z*1.7).b;}
 vec3 F0=mix(vec3(.045),A,metal);float fr=pow(1.-nv,5.);vec3 F=F0+(max(vec3(1.-rough),F0)-F0)*fr;
 vec3 env=pano(R,rough*7.5+.5);env=mix(env,vec3(dot(env,vec3(.3,.55,.15)))*vec3(1.42,1.16,.84),metal*.72)*(1.+metal*.42);float hz=smoothstep(-.5,.15,R.y);env*=mix(.55,1.,hz);float so=mix(ao,1.,.35);
 vec3 H=normalize(V+uSun);float a=max(rough*rough,.004),nh=max(dot(N,H),0.),dd=nh*nh*(a*a-1.)+1.;float D=min(a*a/(PI*dd*dd),60.);
 vec3 spec=env*F*so+uSunC*F*D*max(nl,0.)*sh*.28;
 vec3 c=dif*(1.-metal)+spec;if(metal>.5)c+=A*irrN*.18;
 if(kind>2.5&&kind<3.5)c=A*2.;
 float d=distance(cameraPosition,vP);vec3 fog=pano(-V,5.);c=mix(c,fog,clamp(1.-exp(-d*d*.00009),0.,.5));
 o=vec4(outc(c),uFade);}`,So=`
precision highp float; precision highp sampler2D;
uniform sampler2D uPano,uStroke; uniform vec3 uSun,uSunC,uSH[9]; uniform float uTime,uGlow,uExpo; uniform vec2 uTilt;
const float PI=3.14159265;
vec2 eq(vec3 d){return vec2(.5+atan(d.x,-d.z)*.15915494,.5+asin(clamp(d.y,-1.,1.))*.31830989);}
vec3 dec(vec3 c){return c*c*2.;}
vec3 pano(vec3 d,float l){return dec(textureLod(uPano,eq(d),l).rgb);}
vec3 irr(vec3 n){return max(vec3(0),uSH[0]+uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x+uSH[4]*(n.x*n.y)+uSH[5]*(n.y*n.z)+uSH[6]*(3.*n.z*n.z-1.)+uSH[7]*(n.x*n.z)+uSH[8]*(n.x*n.x-n.y*n.y));}
vec3 outc(vec3 c){c*=uExpo;c+=uGlow*vec3(1.,.80,.56)*(.35+c);c=mix(c,1.-exp(-c*1.35),smoothstep(.55,1.6,max(c.r,max(c.g,c.b))));c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(.41666))-.055,step(.0031308,c));float l=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(l),c,1.17),0.,1.);return mix(c,c*c*(3.-2.*c),.42);}
vec2 soff(vec4 s){return (s.rg-.50196)*.25;}
float h11(float p){p=fract(p*.1031);p*=p+33.33;return fract(p*(p+p));}
in vec4 aN; in vec4 aC; uniform vec3 uC; uniform float uS; out vec3 vN,vP,vA,vQ; out float vAO,vSu;
void main(){vec3 p=position*uS+uC;vQ=p;vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*aN.xyz);vAO=aN.w;vSu=aC.a;vA=pow(aC.rgb,vec3(2.2));gl_Position=projectionMatrix*viewMatrix*w;}`,Mo=`
precision highp float; precision highp sampler2D;
uniform sampler2D uPano,uStroke; uniform vec3 uSun,uSunC,uSH[9]; uniform float uTime,uGlow,uExpo; uniform vec2 uTilt;
const float PI=3.14159265;
vec2 eq(vec3 d){return vec2(.5+atan(d.x,-d.z)*.15915494,.5+asin(clamp(d.y,-1.,1.))*.31830989);}
vec3 dec(vec3 c){return c*c*2.;}
vec3 pano(vec3 d,float l){return dec(textureLod(uPano,eq(d),l).rgb);}
vec3 irr(vec3 n){return max(vec3(0),uSH[0]+uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x+uSH[4]*(n.x*n.y)+uSH[5]*(n.y*n.z)+uSH[6]*(3.*n.z*n.z-1.)+uSH[7]*(n.x*n.z)+uSH[8]*(n.x*n.x-n.y*n.y));}
vec3 outc(vec3 c){c*=uExpo;c+=uGlow*vec3(1.,.80,.56)*(.35+c);c=mix(c,1.-exp(-c*1.35),smoothstep(.55,1.6,max(c.r,max(c.g,c.b))));c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(.41666))-.055,step(.0031308,c));float l=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(l),c,1.17),0.,1.);return mix(c,c*c*(3.-2.*c),.42);}
vec2 soff(vec4 s){return (s.rg-.50196)*.25;}
float h11(float p){p=fract(p*.1031);p*=p+33.33;return fract(p*(p+p));}
in vec3 vN,vP,vA,vQ; in float vAO,vSu; out vec4 o; uniform float uBase,uSpan; uniform vec4 uFil; uniform vec3 uFilV;
void main(){vec3 V=normalize(cameraPosition-vP),N=normalize(vN);float top=smoothstep(.6,.9,N.y);float ang=atan(N.z,N.x);
 vec2 t=mix(vec2(vP.x*N.z-vP.z*N.x+floor(ang*3.)*.37,vP.y)*.21,vP.xz*.23,top);vec4 s=texture(uStroke,mix(t.yx,t,top));vec4 s2=texture(uStroke,mix(t.yx,t,top)*2.7+.3);
 float b=mix(s.b,s2.b,.45),id=mix(s.a,s2.a,.4);vec3 A=vA*(1.+(id-.5)*.55+(b-.5)*.42);A=mix(A,A*vec3(1.25,.98,.86),smoothstep(.62,.9,id)*.7);A=mix(A,A*vec3(.86,1.,1.2),smoothstep(.4,.1,id)*.6);
 float ao=vAO*vAO;float sv=smoothstep(.02,.62,vSu+(id-.5)*.22);vec3 c=A*(irr(N)*mix(vec3(.42,.42,.55),vec3(1.),ao)+uSunC*sv*1.05);
 float fr=pow(1.-max(dot(N,V),0.),4.);c+=pano(reflect(-V,N),6.)*fr*.12;
 float d=distance(cameraPosition,vP);vec3 fog=pano(normalize(vec3(-V.x,min(-V.y,-.02),-V.z)),4.5);float f=smoothstep(uBase+uSpan,uBase,vP.y+((id-.5)*1.3+(s.b-.5)*.8)*uSpan*.3);f=max(f,clamp(1.-exp(-d*d*.0002),0.,.6));c=mix(c,fog*(1.+(b-.5)*.1),f);
 c=outc(c);if(uFil.z<-.01){float q=(uFilV.y-gl_FragCoord.y/uFilV.x-uFilV.z)/(uFilV.y-2.*uFilV.z),e=uFil.x/(uFilV.y-2.*uFilV.z)-.05;c=mix(c,vec3(.975,.845,.765),(uFil.y<0.?1.-smoothstep(uFil.w,uFil.w*1.3,gl_FragCoord.x/uFilV.x+(b-.5)*30.):smoothstep(e,e+.10,q+(b-.5)*.05))*-.80*uFil.z);}o=vec4(c,1.);}`,wf=`
precision highp float; precision highp sampler2D;
uniform sampler2D uPano,uStroke; uniform vec3 uSun,uSunC,uSH[9]; uniform float uTime,uGlow,uExpo; uniform vec2 uTilt;
const float PI=3.14159265;
vec2 eq(vec3 d){return vec2(.5+atan(d.x,-d.z)*.15915494,.5+asin(clamp(d.y,-1.,1.))*.31830989);}
vec3 dec(vec3 c){return c*c*2.;}
vec3 pano(vec3 d,float l){return dec(textureLod(uPano,eq(d),l).rgb);}
vec3 irr(vec3 n){return max(vec3(0),uSH[0]+uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x+uSH[4]*(n.x*n.y)+uSH[5]*(n.y*n.z)+uSH[6]*(3.*n.z*n.z-1.)+uSH[7]*(n.x*n.z)+uSH[8]*(n.x*n.x-n.y*n.y));}
vec3 outc(vec3 c){c*=uExpo;c+=uGlow*vec3(1.,.80,.56)*(.35+c);c=mix(c,1.-exp(-c*1.35),smoothstep(.55,1.6,max(c.r,max(c.g,c.b))));c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(.41666))-.055,step(.0031308,c));float l=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(l),c,1.17),0.,1.);return mix(c,c*c*(3.-2.*c),.42);}
vec2 soff(vec4 s){return (s.rg-.50196)*.25;}
float h11(float p){p=fract(p*.1031);p*=p+33.33;return fract(p*(p+p));}
in vec4 aI; in vec4 aJ; out vec2 vu,vl; out vec3 vP; out float vk,vs; uniform float uDrift;
void main(){vec3 c=aI.xyz;c.x+=sin(uTime*.03+aJ.y*9.)*1.2;vec3 f=cameraPosition-c;f.y=0.;f=normalize(f);vec3 r=normalize(cross(vec3(0,1,0),f));vec2 q=position.xy;vec3 w=c+r*q.x*aI.w*aJ.w+vec3(0,1,0)*q.y*aI.w;vP=w;vu=(q*vec2(sign(aJ.z),1.)*.5+.5);vl=vu;vk=aJ.x;vs=aI.w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,Tf=`
precision highp float; precision highp sampler2D;
uniform sampler2D uPano,uStroke; uniform vec3 uSun,uSunC,uSH[9]; uniform float uTime,uGlow,uExpo; uniform vec2 uTilt;
const float PI=3.14159265;
vec2 eq(vec3 d){return vec2(.5+atan(d.x,-d.z)*.15915494,.5+asin(clamp(d.y,-1.,1.))*.31830989);}
vec3 dec(vec3 c){return c*c*2.;}
vec3 pano(vec3 d,float l){return dec(textureLod(uPano,eq(d),l).rgb);}
vec3 irr(vec3 n){return max(vec3(0),uSH[0]+uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x+uSH[4]*(n.x*n.y)+uSH[5]*(n.y*n.z)+uSH[6]*(3.*n.z*n.z-1.)+uSH[7]*(n.x*n.z)+uSH[8]*(n.x*n.x-n.y*n.y));}
vec3 outc(vec3 c){c*=uExpo;c+=uGlow*vec3(1.,.80,.56)*(.35+c);c=mix(c,1.-exp(-c*1.35),smoothstep(.55,1.6,max(c.r,max(c.g,c.b))));c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(.41666))-.055,step(.0031308,c));float l=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(l),c,1.17),0.,1.);return mix(c,c*c*(3.-2.*c),.42);}
vec2 soff(vec4 s){return (s.rg-.50196)*.25;}
float h11(float p){p=fract(p*.1031);p*=p+33.33;return fract(p*(p+p));}
uniform vec4 uFil; uniform vec3 uFilV;
vec3 grad(vec3 c,float b){vec2 p=vec2(gl_FragCoord.x/uFilV.x,uFilV.y-gl_FragCoord.y/uFilV.x-uFilV.z);p+=(b-.5)*uFilV.y*vec2(.09,.06);float g=(1.-smoothstep(uFil.x,uFil.x+uFil.y,p.y))*(1.-smoothstep(uFil.w,uFil.w*1.75,p.x));g=max(uFil.z>0.?g:0.,1.-smoothstep(66.,150.,p.y));
 float l=dot(c,vec3(.3,.59,.11));vec3 t=mix(vec3(.10,.27,.57),vec3(.222,.412,.68),smoothstep(.36,.95,l));if(uFil.z<=0.){float q=p.y/(uFilV.y-2.*uFilV.z);g=1.-smoothstep(.10,.58,q);t=mix(vec3(.08,.20,.50),vec3(.36,.47,.78),smoothstep(.45,.95,l))*(1.-.22*(1.-smoothstep(44.,120.,p.y)));float e=uFil.x/(uFilV.y-2.*uFilV.z)-.05;c=mix(c,vec3(.975,.845,.765),uFil.y<0.?.86*(1.-smoothstep(uFil.w,uFil.w*1.3,p.x)):smoothstep(e,e+.11,q)*.80);if(uFil.y<0.)g*=smoothstep(uFil.w,uFil.w*1.3,p.x);}return mix(c,t,g*abs(uFil.z)*.96);}
uniform sampler2D uCloud; uniform float uCloudA; in vec2 vu,vl; in vec3 vP; in float vk,vs; out vec4 o;
void main(){vec2 k=vec2(1.1,1.1);vec2 t=vu*k*(.6+vs*.10)+vk*.31;vec4 s=texture(uStroke,t),s2=texture(uStroke,t*2.6+.2);vec2 kk=k*(.6+vs*.10);float pick=step(.45,s2.a);vec2 u=vu+mix(soff(s)/kk*.9,soff(s2)/(kk*2.6),pick);
 u=clamp(u,.012,.988);vec2 cell=vec2(mod(vk,2.),floor(vk*.5));vec4 c=textureLod(uCloud,(cell+vec2(u.x,u.y))*.5,.5);float a=smoothstep(.30,.62,c.a)*smoothstep(0.,.20,u.y)*smoothstep(0.,.09,min(u.x,1.-u.x)-.012)*smoothstep(0.,.06,.988-u.y);if(a<.02)discard;
 vec3 q=dec(c.rgb/max(c.a,.35)*min(1.,c.a*1.02+.0));float b=mix(s.b,s2.b,pick),id=mix(s.a,s2.a,pick);q*=1.+(b-.5)*.16+(id-.5)*.08;
 vec3 V=normalize(vP-cameraPosition);float d=distance(cameraPosition,vP);vec3 fog=pano(vec3(V.x,min(V.y,-.015),V.z),4.5);q=mix(q,fog,max(clamp(1.-exp(-d*.010),0.,.75),smoothstep(.42,.05,u.y)*.9));
 a*=smoothstep(5.,13.,d)*uCloudA;o=vec4(grad(outc(q),b),a);}`;var Af=[[.4591,.3563,.3875],[-.135,-.0475,.0138],[-.026,-.0098,-.005],[.0807,.0356,.0177],[-.0778,-.0433,-.0168],[.0309,.0197,.0092],[.0178,.0083,6e-4],[-.0411,-.0228,-.0094],[.0622,.0306,.0043]];var He=(e,t,n)=>new z(e,t,n),Kl=He(-.8,.33,.5).normalize(),Ye={uPano:{value:null},uStroke:{value:null},uCloud:{value:null},uSun:{value:Kl},uSunC:{value:new Le(2.15,1.42,.86)},uSH:{value:Af.map((e)=>He(...e))},uTime:{value:0},uGlow:{value:0},uExpo:{value:1.06},uTilt:{value:new Ue},uDrift:{value:0},uFil:{value:new Ze(0,100,0,1e5)},uFilV:{value:new z(1,1,0)},uCloudA:{value:1},uPal:{value:[]},uBend:{value:0}},X_=(e)=>new Promise((t,n)=>{let i=new Image;i.decoding="async",i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>t(i)),i.onerror=n,i.src=e});async function Yl(e,t=!0,n=Xn){let i=new bt(await X_(e));return i.colorSpace=An,i.wrapS=n,i.wrapT=Kn,i.generateMipmaps=t,i.minFilter=t?Ht:Ct,i.magFilter=Ct,i.needsUpdate=!0,i}async function Ef(e){await ar.ready;let t=await(await fetch(e)).arrayBuffer();if(new Uint8Array(t,0,2)[0]===31)t=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();let n=new DataView(t).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),s=4+n,r={};Ye.uPal.value=Array.from({length:40},(a,o)=>new Ze(...i.pal[o]||[0,1,0],0));for(let a of i.mesh){let o=new Uint8Array(a.v*16);ar.decodeVertexBuffer(o,a.v,16,new Uint8Array(t,s+a.off[0],a.off[1]));let c=new Uint8Array(a.i*a.w);ar.decodeIndexBuffer(c,a.i,a.w,new Uint8Array(t,s+a.off[2],a.off[3]));let l=new wt,u=new gi(new Int16Array(o.buffer),8),h=new gi(new Int8Array(o.buffer),16),d=new gi(o,16);l.setAttribute("position",new Zn(u,3,0,!0)),l.setAttribute("aN",new Zn(h,4,8,!0)),l.setAttribute("aC",new Zn(d,4,12,!0)),l.setIndex(new vt(a.w===4?new Uint32Array(c.buffer):new Uint16Array(c.buffer),1)),l.boundingSphere=new nn(He(...a.c),a.s*1.75),l.userData=a,r[a.n]=l}return{geo:r,put:i.put,J:i}}var Rf=(e)=>Object.fromEntries(e.split(" ").map((t)=>[t,Ye[t]])),K_="uPano uStroke uSun uSunC uSH uTime uGlow uExpo uTilt";function Sn(e,t,n={},i={}){return new un({glslVersion:Ni,vertexShader:e,fragmentShader:t,uniforms:{...Rf(K_),...n},...i})}function wo(e,t={},n={}){let i=e.userData;return Sn(Sf,Mf,{uC:{value:He(...i.c)},uS:{value:i.s},uPal:Ye.uPal,uBend:Ye.uBend,uFade:{value:1},uShade:{value:1},uTint:{value:He(1,1,1)},...n},{side:yt,...t})}function Cf(e,t=1024){let n=new ln(t,t,{type:_n,format:kn,generateMipmaps:!0,minFilter:Ht,magFilter:Ct,wrapS:Xn,wrapT:Xn,depthBuffer:!1}),i=7,s=()=>(i=i*16807%2147483647,i/2147483647),r=[],a=[];for(let[u,h,d]of[[420,.062,.02],[1100,.046,.0125],[1500,.032,.0085]])for(let p=0;p<u;p++){let x=s(),S=s(),m=(s()-.5)*1.5+(s()<.12?1.2:0),f=h*(.7+.5*s()),b=d*(.7+.6*s()),v=(s()-.5)*.35,_=s();for(let A=-1;A<2;A++)for(let E=-1;E<2;E++){let g=x+A,y=S+E;if(g<-.08||g>1.08||y<-.08||y>1.08)continue;r.push(g,y,m,f),a.push(b,v,_,0)}}let o=new sr;o.setAttribute("position",new vt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),o.setIndex([0,1,2,0,2,3]),o.setAttribute("a",new tn(new Float32Array(r),4)),o.setAttribute("b",new tn(new Float32Array(a),4)),o.instanceCount=r.length/4;let c=new nt(o,new zr({glslVersion:Ni,vertexShader:xf,fragmentShader:_f,depthTest:!1,depthWrite:!1,side:yt}));c.frustumCulled=!1;let l=new us;return l.add(c),e.setRenderTarget(n),e.setClearColor(new Le().setRGB(.50196,.50196,.5,Zt),.5),e.clear(),e.render(l,new nr),e.setRenderTarget(null),o.dispose(),n.texture.anisotropy=4,n.texture}var ms=Ne,Pf=Mt,Lf=new ms().set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1),Y_=Lf.clone().invert(),j_=(e)=>Lf.clone().multiply(new ms().fromArray(e)).multiply(Y_),If={cello:["cello0"],bass:["cello1"],violin:["violin1"],tuba:["tuba1"],trumpet:["trumpet1"],trombone:["trombone1"],clarinet:["clarinet1"],oboe:["oboe1"],flute:["flute1"],cymbal:["cymbal0"]},J_={cello:[.035,.02],bass:[.04,.02],violin:[.1,.1],piano:[0,0],harp:[.03,0],tuba:[.05,.05],timpani:[.012,.02],horn:[.07,.06],trumpet:[.07,.1],trombone:[.06,.08],clarinet:[.06,.08],oboe:[.06,.08],flute:[.07,.09],cymbal:[.35,.05]},Z_={violin:0,cello:0,bass:0,harp:0,clarinet:1,oboe:1,flute:1,horn:2,trumpet:2,trombone:2,tuba:2,timpani:3,cymbal:3,piano:3},$_={cello0:[-.19,.05,.08],bass0:[-.49,.49,-.49],bass1:[.31,.49,-.31],violin0:[-.84,.38,-.08],violin1:[1.38,.8,.07],violin2:[-.68,.6,.08],tuba0:[0,.52,-.4],trumpet0:[0,.3,0],trumpet1:[0,.25,-.25],trumpet2:[0,.16,0],trombone0:[-.08,.32,0],clarinet0:[0,.13,-.4],clarinet1:[0,.25,0],oboe0:[-.16,.27,-.13],flute0:[-.32,.4,-.36],cymbal0:[-.6,0,-.72],cymbal1:[-.08,0,-.73]};function Q_(e,t){let n=e.getAttribute("position"),{userData:i,index:s}=e,r=n.count,a=new Uint32Array(r).map((h,d)=>d),o=(h)=>{while(a[h]!==h)h=a[h]=a[a[h]];return h},c=new Map,l=(h)=>n.getY(h)*i.s+i.c[1];for(let h=0;h<r;h++){let d=n.getX(h)+","+n.getY(h)+","+n.getZ(h),p=c.get(d);if(p===void 0)c.set(d,h);else a[o(h)]=o(p)}for(let h=0;h<s.count;h+=3){let d=o(s.getX(h));a[o(s.getX(h+1))]=d,a[o(s.getX(h+2))]=o(d)}let u=new Map;for(let h=0;h<r;h++){let d=l(h),p=n.getX(h)*i.s+i.c[0],x=n.getZ(h)*i.s+i.c[2];for(let{x:S,z:m,w:f,d:b,turn:v,h:_}of t){if(d<=_-.02)continue;let A=p-S,E=x-m,g=Math.cos(v),y=Math.sin(v);if(Math.abs(A*g-E*y)<f&&Math.abs(A*y+E*g)<b){let T=o(h);u.set(T,Math.min(u.get(T)??1e9,_-.02))}}}for(let h=0;h<r;h++){let d=u.get(o(h));if(d!==void 0&&l(h)>d)n.setY(h,(d-i.c[1])/i.s)}return n.needsUpdate=!0,{parts:new Set([...a.keys()].map(o)).size,cut:u.size}}function Df(e,t=[]){let n=new Pt,i=e.geo,s={},r=[],a={},o=Q_(i.rock,t);e.put.forEach((T,L)=>{let P=j_(T.m),D=$_[T.k+(a[T.k]=(a[T.k]??-1)+1)];if(D)P.premultiply(new ms().makeTranslation(...D));let k=He(),R=new Pf,G=He();P.decompose(k,R,G);let U={k:T.k,i:L,ph:T.ph,base:P,pos:k,q:R,s:G,fam:Z_[T.k],w:0,hit:0,foot:k.clone()};if("cello bass".includes(T.k))U.foot=He(0,0,.8).applyMatrix4(P);else if("trumpet trombone clarinet oboe flute".includes(T.k))U.foot=He(0,0,.36).applyMatrix4(P);r.push(U)});let c=(T,L,P)=>{let D=new Ur(i[T],wo(i[T],P),L);return D.frustumCulled=!1,D.instanceMatrix.setUsage(gd),n.add(D),D};for(let T in If){let L=r.filter((P)=>P.k===T);if(L.length)s[T]={L,ms:If[T].map((P)=>c(P,L.length))}}let l=r.filter((T)=>"cello bass violin".includes(T.k)),u=c("bow",l.length),h=r.filter((T)=>T.k==="trombone"),d=c("slide1",h.length),p=new nt(i.rock,Sn(So,Mo,{uFil:Ye.uFil,uFilV:Ye.uFilV,uC:{value:He(...i.rock.userData.c)},uS:{value:i.rock.userData.s},uBase:{value:-3.6},uSpan:{value:3.4}}));n.add(p);let x=new ms,S=new ms,m=new Pf,f=new xn,b=He(),v=He(),_=new ms;function A(T,L=0){let P=T.t;for(let D of r){if(D.v||D.hit){if(D.v=(D.v||0)+(-D.hit*70-(D.v||0)*6)*L,D.hit+=D.v*L,Math.abs(D.hit)+Math.abs(D.v)<.002)D.hit=D.v=0}let k=T.wake[D.fam],[R,G]=J_[D.k],U=P*(1.1+.5*T.energy),I=(.25+.75*k)*(1+.35*T.energy),q=Math.sin(U+D.ph)*R*I,O=Math.sin(U*.83+D.ph*1.7)*R*.6*I;f.set(O+D.hit*.35+T.tilt.y*.1*(1+R*3)+T.bowing*.26*Math.cos(T.az||0),0,-T.bowing*.26*Math.sin(T.az||0)-q-T.tilt.x*.15*(1+R*4)),m.setFromEuler(f),b.set(T.tilt.x*.06,Math.sin(U*1.3+D.ph)*G*I+k*G*3+T.energy*G*2+D.hit*.25,0),x.makeTranslation(D.foot.x+b.x,D.foot.y+b.y,D.foot.z+b.z).multiply(S.makeRotationFromQuaternion(m)).multiply(_.makeTranslation(-D.foot.x,-D.foot.y,-D.foot.z)).multiply(D.base),(D.m??=new ms).copy(x)}for(let D in s)for(let k of s[D].ms)s[D].L.forEach((R,G)=>k.setMatrixAt(G,R.m)),k.instanceMatrix.needsUpdate=!0;l.forEach((D,k)=>{let R=T.wake[0],G=D.k==="violin"?2.1:1.35,U=Math.sin(P*G*(1+.4*T.energy)+D.ph*2)*.3*R+T.tilt.x*.16,I=D.k==="violin"?.165:.225,q=Math.sin(P*.7+D.ph)*.1*R;_.makeTranslation(.12+U,I,.055).multiply(S.makeRotationY(Math.PI/2+q)),u.setMatrixAt(k,x.copy(D.m).multiply(_))}),u.instanceMatrix.needsUpdate=!0,h.forEach((D,k)=>{d.setMatrixAt(k,x.copy(D.m).multiply(_.makeTranslation(0,0,-(.14+.14*Math.sin(P*1.1+D.ph))*T.wake[2])))}),d.instanceMatrix.needsUpdate=!0}let E=He();function g(T,L,P){let D=null,k=9;for(let R of r)if(E.set(0,0,0).applyMatrix4(R.m||R.base).project(P),R.sd=E.z<1?Math.hypot((E.x-T)*P.aspect,E.y-L):9,R.sd<k)k=R.sd,D=R;for(let R of r)if(R.sd<1.2)setTimeout(()=>{R.v=(R.v||0)+4.2*(1-R.sd/1.2)},R.sd*420);return D?D.fam:0}let y=new Float32Array(24).fill(-9);{let T=i.rock.getAttribute("position"),L=i.rock.userData;for(let P=0;P<T.count;P++){let D=Math.hypot(T.getX(P)*L.s+L.c[0],T.getZ(P)*L.s+L.c[2]),k=T.getY(P)*L.s+L.c[1];for(let R=Math.max(0,Math.floor(D)-1);R<=Math.min(23,Math.ceil(D)+1);R++)if(k>y[R])y[R]=k}}return{root:n,items:r,update:A,rock:p,sets:s,beat:g,cut:o,bows:u,bowed:l,top:y}}function Ff(){let e=new Pt,t=new nt(new kr(1,32,16),Sn(vf,yf,{uDrift:Ye.uDrift,uFil:Ye.uFil,uFilV:Ye.uFilV},{side:Jt,depthWrite:!1,depthTest:!1}));return t.frustumCulled=!1,t.renderOrder=-10,e.add(t),e}function Nf(e){let t=e.length,n=new Float32Array(t*4),i=new Float32Array(t*4),s=new sr;s.setAttribute("position",new vt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),s.setIndex([0,1,2,0,2,3]);let r=new tn(n,4),a=new tn(i,4);s.setAttribute("aI",r),s.setAttribute("aJ",a),s.instanceCount=t;let o=new nt(s,Sn(wf,Tf,{uCloud:Ye.uCloud,uCloudA:Ye.uCloudA,uDrift:Ye.uDrift,uFil:Ye.uFil,uFilV:Ye.uFilV},{transparent:!0,depthWrite:!1,side:yt}));o.frustumCulled=!1,o.renderOrder=20;let c=He(1e9,0,0);return o.sort=(l)=>{if(l.distanceToSquared(c)<.6)return;c.copy(l),e.sort((u,h)=>l.distanceToSquared(h)-l.distanceToSquared(u)),e.forEach((u,h)=>{n.set([u.x,u.y,u.z,u.s],h*4),i.set([u.k,u.r,u.f,u.w],h*4)}),r.needsUpdate=a.needsUpdate=!0},o}function Uf(){let e=5,t=()=>(e=e*16807%2147483647,e/2147483647),n=[];for(let i=0;i<30;i++){let s=i/30*6.283+t()*.3,r=9+t()*5;n.push({x:Math.cos(s)*r,z:Math.sin(s)*r,y:-3.6-t()*1+(r-9)*.05,s:2+t()*1.2,k:t()<.6?2:0,r:t(),f:t()<.5?-1:1,w:1.25+t()*.4})}for(let i=0;i<26;i++){let s=t()*6.283,r=17+t()*26;n.push({x:Math.cos(s)*r,z:Math.sin(s)*r,y:-4.4-t()*1.6,s:3.2+t()*2.6,k:Math.floor(t()*4),r:t(),f:t()<.5?-1:1,w:1.2+t()*.3})}return n}var ev=3;function Of(e,t,n){let i=new Pt,s=e.geo,r=new nt(s.ridge,Sn(So,Mo,{uC:{value:He(...s.ridge.userData.c)},uS:{value:s.ridge.userData.s},uBase:{value:t-.72},uSpan:{value:.95},uFil:Ye.uFil,uFilV:Ye.uFilV}));return i.add(r),n.stops.forEach((a,o)=>{let c=new Pt;c.position.x=-6+o*ev,i.add(c),c.add(a.H);let l=n.ground(2.9,2.5);l.position.y=.012,c.add(l),a.blob=l}),{root:i,update(a,o,c,l,u,h){n.row(a,o,c,u,l,h),n.stops.forEach((d,p)=>{d.blob.visible=d.H.visible&&d.hide.value<.5})}}}var To=[[0,.3],[.03,.62],[.08,.84],[.16,.98],[.24,1],[.34,.93],[.42,.76],[.48,.68],[.55,.665],[.62,.7],[.68,.76],[.78,.8],[.87,.75],[.94,.58],[.98,.38],[1,.26]],Bf=14,tv=3.5,kt=2.7,gs=(e)=>{let t=0;while(t<To.length-2&&To[t+1][0]<e)t++;let[n,i]=[To[t],To[t+1]],s=(e-n[0])/(i[0]-n[0]),r=s*s*(3-2*s)*.5+s*.5;return tv*(n[1]+(i[1]-n[1])*r)},Gf={H:kt,label:{x:0,y:-0,z:1.3}};function nv(){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d");t.scale(2,2),t.fillStyle="#000",t.fillRect(0,0,512,512),t.fillStyle="#fff",t.strokeStyle="#fff",t.lineCap="round";for(let i of[-1,1])t.save(),t.translate(256+i*128,262),t.scale(i,1),t.rotate(-.13),t.beginPath(),t.moveTo(-34,-150),t.bezierCurveTo(-10,-196,40,-170,30,-110),t.bezierCurveTo(24,-60,-8,-20,-14,30),t.bezierCurveTo(-22,90,-8,150,30,150),t.bezierCurveTo(-20,186,-58,150,-44,84),t.bezierCurveTo(-34,30,2,-10,6,-66),t.bezierCurveTo(12,-130,2,-160,-34,-150),t.fill(),t.beginPath(),t.arc(-26,-142,21,0,7),t.arc(24,148,24,0,7),t.fill(),t.lineWidth=7,t.beginPath(),t.moveTo(-34,2),t.lineTo(16,-12),t.stroke(),t.restore();let n=new Qs(e);return n.colorSpace=An,n.generateMipmaps=!0,n.minFilter=Ht,n.wrapS=n.wrapT=Kn,n.flipY=!1,n}var kf="in float aK; in vec2 aE; out vec3 vP,vN; out float vk; out vec2 ve; void main(){vP=position;vN=normal;vk=aK;ve=aE;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",zf=or+`in vec3 vP,vN; in float vk; in vec2 ve; out vec4 o; uniform sampler2D uF,uTxt; uniform vec4 uTx; uniform vec3 uCam; uniform vec4 uLab; uniform float uAir; uniform vec3 uFilV;
float mk(vec2 p,float l){vec2 u=vec2(p.x/6.+.5,(p.y+.7)/6.+.5);return textureLod(uF,u,l+1.).r*step(.0,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);}
void main(){vec3 N=normalize(vN),V=normalize(uCam-vP);if(dot(N,V)<0.)N=-N;vec3 S=normalize(vec3(.20-uTilt.x*.42,1.,.34-uTilt.y*.2));vec3 sunC=vec3(3.4,2.25,1.25);
 float K=floor(vk+.5);vec3 A;vec2 gu;
 if(K==0.)gu=vP.zx*vec2(.055,.62);else if(K==1.)gu=vP.zx*vec2(.05,.9);else if(K==3.)gu=vec2(vP.y*.2,atan(vN.x,vN.z)*.3);else gu=vec2(vP.z*.35,vP.y*.35+vP.x*.2).yx;
 vec4 g=texture(uStroke,gu),g2=texture(uStroke,gu*3.1+.4);
 A=K==0.?vec3(.60,.27,.085):K==1.?vec3(.74,.42,.17):K==3.?vec3(.80,.50,.22):vec3(.62,.30,.10);
 A*=1.+(g.b-.45)*.75+(g2.b-.45)*.45+(g.a-.5)*.22;if(K==0.)A*=1.+.13*sin(vP.x*9.+sin(vP.z*1.7)*1.6+g.a*2.);
 if(K==2.)A*=.86+.14*smoothstep(.1,.35,abs(fract(vP.z*3.+vP.x*2.)-.5));
 vec3 c;if(K==1.&&mk(vP.xz,-1.)>.5){c=pano(normalize(vec3(-V.x,abs(V.y)*.4+.12,-V.z)),3.)*2.6+vec3(.45,.35,.24);o=vec4(outc(c),1.);return;}
 float ao=mix(.38,1.,smoothstep(0.,.55,ve.x))*mix(.55,1.,smoothstep(0.,.6,ve.y));
 vec3 E=vec3(.115,.060,.034);
 for(int i=0;i<2;i++){vec3 h=vec3(i==0?-1.5:1.5,${kt.toFixed(2)}+.05,-.6);h.y=${(kt+.1).toFixed(2)};vec3 l=h-vP;float d2=dot(l,l);l/=sqrt(d2);E+=vec3(.62,.60,.62)*max(dot(N,l)*.85+.15,0.)*max(l.y,.04)*2.6/(d2+1.2);
  vec3 b=h-S*(${(kt+.1).toFixed(2)}/S.y);b.y=.25;vec3 m=b-vP;float e2=dot(m,m);m/=sqrt(e2);E+=vec3(1.5,.62,.22)*max(dot(N,m)*.6+.4,0.)*1.5/(e2+1.6);}
 float t=(${(kt+.12).toFixed(2)}-vP.y)/S.y;float sp=mk((vP+S*t).xz,clamp(t*.75,0.,4.));sp=smoothstep(.12,.72,sp+(g.b-.45)*.12);
 if(K==4.){vec2 q=(vP.xz-uLab.xy)/uLab.zw;vec2 e=1.-abs(q);A=vec3(.93,.83,.63)*(1.+(g.b-.45)*.10+(g2.b-.45)*.06);float ed=min(e.x*uLab.z,e.y*uLab.w);vec2 tu=(vP.xz-uLab.xy)/uLab.zw*.5+.5;A*=mix(.70,1.,smoothstep(0.,.07,ed));float ln=smoothstep(.006,.002,abs(ed-.055))+.6*smoothstep(.004,.001,abs(ed-.071));A=mix(A,vec3(.05,.09,.42),clamp(ln,0.,1.)*.75);A=mix(A,vec3(.012,.022,.115),texture(uTxt,tu).r*uTx.x);E=vec3(.78,.70,.60);c=A*(E+sunC*.10*sp*uTx.y);}
 else{c=A*(E*ao*1.5+sunC*sp*max(dot(N,S),0.)*step(vP.y,${(kt-.05).toFixed(2)}));
 float fr=pow(1.-max(dot(N,V),0.),4.);c+=fr*.10*vec3(1.,.7,.4)*E*4.;}
 // the light in the air
 vec3 D=vP-uCam;float len=length(D);float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float a=0.;for(int i=0;i<16;i++){vec3 p=uCam+D*(float(i)+j)/16.;float q=(${(kt+.12).toFixed(2)}-p.y)/S.y;a+=mk((p+S*q).xz,3.+q*.5);}a*=len/16.;
 c+=vec3(1.,.66,.34)*a*.15*uAir*(1.+.9*pow(max(dot(-V,S),0.),2.));c+=vec3(.055,.030,.018)*min(len*.12,1.);
 c*=mix(1.,.40,1.-smoothstep(56.,170.,uFilV.y-gl_FragCoord.y/uFilV.x-uFilV.z));o=vec4(outc(c),1.);}`;function Hf(){let e=[],t=[],n=[],i=[],s=[],r=(f,b,v,_,A)=>{let E=e.length/3;for(let g=0;g<=b;g++)for(let y=0;y<=f;y++){let T=y/f,L=g/b,P=v(T,L),k=v(Math.min(1,T+.002),L),R=v(Math.max(0,T-.002),L),G=v(T,Math.min(1,L+.002)),U=v(T,Math.max(0,L-.002)),I=He(k[0]-R[0],k[1]-R[1],k[2]-R[2]).cross(He(G[0]-U[0],G[1]-U[1],G[2]-U[2])).normalize();e.push(...P),t.push(I.x,I.y,I.z),n.push(_),i.push(...A(T,L,P))}for(let g=0;g<b;g++)for(let y=0;y<f;y++){let T=E+g*(f+1)+y,L=T+1,P=T+f+1,D=P+1;s.push(T,L,D,T,D,P)}},a=(f)=>Bf*(.5-f),o=(f,b)=>[Math.min(f,1-f)*2*gs(b),2],c=.42;r(16,72,(f,b)=>{let v=gs(b);return[(f*2-1)*v,-.16*(1-(f*2-1)**2),a(b)]},0,o),r(16,72,(f,b)=>{let v=gs(b);return[(f*2-1)*v,kt+.12*(1-(f*2-1)**2),a(b)]},1,o);for(let f of[-1,1]){r(3,96,(b,v)=>[f*gs(v),kt*b,a(v)],2,(b)=>[2,Math.min(b,1-b)*kt+.05]);for(let b of[0,kt-.42])r(1,96,(v,_)=>[f*(gs(_)-.16),b+.42*v,a(_)],2,()=>[2,1]),r(1,96,(v,_)=>[f*(gs(_)-.16*v),b?b:.42,a(_)],2,()=>[2,1])}for(let f of[-1,1])r(6,3,(b,v)=>[(b*2-1)*1.5,-.25+(kt+.5)*v,f*(Bf/2-.75+.25*(b*2-1)**2)],2,(b,v)=>[2,Math.min(v,1-v)*kt]);r(20,2,(f,b)=>[.95+.15*Math.cos(f*6.2832),kt*b+.05,-1.6+.15*Math.sin(f*6.2832)],3,(f,b)=>[2,Math.min(b,1-b)*kt+.1]),r(3,24,((f,b)=>(v,_)=>{let A=_*2-1,E=.34*(1-A*A*.85),g=[[-.1,0],[-.1,-E],[.1,-E],[.1,0]][Math.round(v*3)];return[-1+g[0]+A*.25,kt+.1+g[1],-1+A*4.6]})(),3,()=>[2,1]);for(let f of[-1,1])for(let b of[.4,.69])r(8,2,(v,_)=>[f*(gs(b)-.02-.42*Math.sin(v*Math.PI)),kt*_,a(b)+(v*2-1)*.55],2,(v,_)=>[2,Math.min(_,1-_)*kt+.1]);let u=new wt;u.setAttribute("position",new ut(e,3)),u.setAttribute("normal",new ut(t,3)),u.setAttribute("aK",new ut(n,1)),u.setAttribute("aE",new ut(i,2)),u.setIndex(s);let h={uF:{value:nv()},uCam:{value:He()},uLab:{value:new Ze(0,2,1,1)},uAir:{value:1},uTxt:{value:null},uTx:{value:new Ze(1,1,0,0)},uFilV:Ye.uFilV},d=new nt(u,Sn(kf,zf,h,{side:yt}));d.frustumCulled=!1;let p=new Gn(2,2,1,1).rotateX(-Math.PI/2);p.setAttribute("aK",new ut([4,4,4,4],1)),p.setAttribute("aE",new ut([2,2,2,2,2,2,2,2],2));let x=new nt(p,Sn(kf.replace("vP=position;","vP=(modelMatrix*vec4(position,1.)).xyz;"),zf,h,{side:yt}));x.frustumCulled=!1;let S=new Pt;S.add(d,x);function m(f){let b=f.getBoundingClientRect(),v=Math.min(2,2048/Math.max(b.width,b.height)),_=document.createElement("canvas");_.width=Math.round(b.width*v),_.height=Math.round(b.height*v);let A=_.getContext("2d");A.fillStyle="#000",A.fillRect(0,0,_.width,_.height),A.scale(v,v),A.fillStyle="#fff",A.textBaseline="alphabetic";let E=document.createTreeWalker(f,NodeFilter.SHOW_TEXT),g=document.createRange();for(let T;T=E.nextNode();){if(!T.data.trim())continue;let L=getComputedStyle(T.parentElement);if(A.font=`${L.fontStyle} ${L.fontWeight} ${L.fontSize} ${L.fontFamily}`,"letterSpacing"in A)A.letterSpacing=L.letterSpacing==="normal"?"0px":L.letterSpacing;let P=A.measureText("x");for(let D of T.data.matchAll(/\S+/g)){g.setStart(T,D.index),g.setEnd(T,D.index+D[0].length);let k=g.getBoundingClientRect(),{fontBoundingBoxAscent:R,fontBoundingBoxDescent:G}=P;A.fillText(D[0],k.left-b.left,k.top-b.top+(k.height-R-G)/2+R)}}let y=new Qs(_);y.colorSpace=An,y.flipY=!1,y.generateMipmaps=!0,y.minFilter=Ht,y.anisotropy=8,h.uTxt.value?.dispose(),h.uTxt.value=y}return{root:S,un:h,print:m,place(f,b,v,_){x.scale.set(v/2,1,_/2),x.position.set(f,.02,b+_/2),x.updateMatrixWorld(),h.uLab.value.set(f,b+_/2,v/2,_/2)}}}var Jr=2753,iv=41327,sv=iv-Jr*15;function rv(){let e=document.createElement("canvas");e.width=1024,e.height=1024;let t=e.getContext("2d"),n=11,i=()=>(n=n*16807%2147483647,n/2147483647);for(let r=0;r<4;r++){let a=r%2*512,o=(r>>1)*512,c=r===3?16:15;t.save(),t.translate(a,o),t.fillStyle="#fff",t.fillRect(0,0,512,512),t.strokeStyle="#777",t.lineWidth=3;let l=[0,1,2,3];for(let u of l){let h=70+u*108;for(let d=0;d<5;d++)t.beginPath(),t.moveTo(34,h+d*13),t.lineTo(478,h+d*13),t.stroke()}t.fillStyle="#000",t.strokeStyle="#000";for(let u=0;u<c;u++){let h=u>>2,d=u%4,p=70+h*108+13*(i()*4),x=86+d*108+i()*22,S=i()<.5;t.save(),t.translate(x,p),t.rotate(-.35),t.beginPath(),t.ellipse(0,0,15,11,0,0,7),t.fill(),t.restore(),t.lineWidth=5,t.beginPath(),t.moveTo(x+(S?13:-13),p),t.lineTo(x+(S?13:-13),p+(S?-46:46)),t.stroke()}t.restore()}let s=new Qs(e);return s.colorSpace=An,s.generateMipmaps=!0,s.minFilter=Ht,s.anisotropy=4,s.flipY=!1,s}var av=or+`in vec4 a; in vec4 b; uniform float uT,uAsp; uniform vec4 uClear; uniform vec2 uMenu; uniform vec4 uA[32]; uniform vec3 uB[32]; uniform float uH[24]; out vec2 vu; out vec3 vN,vP; out float vh;
// the top of the rock at this distance from its middle
float ground(vec2 p){float r=min(length(p),22.);int k=int(r);return mix(uH[k],uH[k+1],fract(r));}
mat3 rot(vec3 r){vec3 c=cos(r),s=sin(r);return mat3(c.z,s.z,0.,-s.z,c.z,0.,0.,0.,1.)*mat3(c.y,0.,-s.y,0.,1.,0.,s.y,0.,c.y)*mat3(1.,0.,0.,0.,c.x,s.x,0.,-s.x,c.x);}
void main(){float arm=floor(a.y*3.);float lag=(1.-a.x);float e=clamp(uT*(1.16-lag*1.02),0.,1.);float g=e*e*(3.-2.*e);
 float th=arm*2.0944+.6+g*5.6+uTime*.055+(1.-a.x)*.5;float R=1.4+15.*pow(g,1.15)*(1.+.13*arm);float y=4.8+10.5*pow(g,.85)+arm*1.1;float sp=(.35+2.5*g);vec3 j=(vec3(a.z,a.w,b.x)-.5)*2.;j*=abs(j);
 float ang=th+j.x*sp*.10;R+=j.y*sp*.95;y+=j.z*sp*.85+sin(uTime*.6+b.y*6.28)*.22;
 vec3 c=vec3(cos(ang)*R,y,sin(ang)*R);c.x+=uTilt.x*(.25+R*.05);float s0=.21+.12*fract(b.y*7.);
 // the stream stays above the rock and parts around every instrument
 float fl=ground(c.xz)+s0,h=c.y-fl;if(h<1.)c.y=fl+max(0.,.5+h*.5);
 for(int k=0;k<2;k++)for(int i=0;i<32;i++){float r=uA[i].w+s0*1.25;vec3 ab=uB[i]-uA[i].xyz,ap=c-uA[i].xyz;vec3 d=ap-ab*clamp(dot(ap,ab)/max(dot(ab,ab),1e-4),0.,1.);float l=length(d);if(l<r*1.5){float m=r+(l/(r*1.5))*r*.5;c+=d/max(l,.001)*(m-l);}}
 c.y=max(c.y,ground(c.xz)+s0);
 // a sheet squeezed between two of them grows smaller
 float room=1.;for(int i=0;i<32;i++){vec3 ab=uB[i]-uA[i].xyz,ap=c-uA[i].xyz;room=min(room,(length(ap-ab*clamp(dot(ap,ab)/max(dot(ab,ab),1e-4),0.,1.))-uA[i].w)/s0);}
 vec3 r=vec3(-.5+sin(uTime*(.6+b.y)+b.x*20.)*.55,ang*-1.+1.57+sin(uTime*(.5+b.z)+b.y*30.)*.6,sin(uTime*(.4+b.x)+b.z*20.)*.5+uTilt.x*-.35);mat3 M=rot(r);
 float s=s0*smoothstep(0.,.10,e)*smoothstep(.62,1.05,room);vec3 q=vec3(position.x*.74,position.y,0.);float cu=.55*sin(b.x*40.+uTime*1.3);q.z=cu*(position.x*position.x-.3)*.6+.14*sin(position.y*2.6+uTime*2.+b.y*9.);vec3 n=normalize(vec3(-cu*1.2*position.x,-.36*cos(position.y*2.6+uTime*2.+b.y*9.),1.));
 vec4 cp=projectionMatrix*viewMatrix*vec4(c,1.);vec2 nd=cp.xy/max(cp.w,.01);vec2 dd=(nd-uClear.xy)/uClear.zw;float inC=1.-smoothstep(.75,1.15,length(dd*dd));s*=1.-inC;s*=1.-smoothstep(uMenu.x-.10,uMenu.x,nd.x+s/max(cp.w,.01))*smoothstep(uMenu.y-.12,uMenu.y,nd.y+s*2./max(cp.w,.01));s*=smoothstep(1.2,3.5,cp.w);
 vec3 w=c+M*(q*s);vP=w;vN=M*n;float k=floor(b.z*2.999);if(b.w>1.5)k=3.;vu=(vec2(mod(k,2.),floor(k*.5))+vec2(position.x*.5+.5,.5-position.y*.5))*.5;vh=b.y;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,ov=or+`in vec2 vu; in vec3 vN,vP; in float vh; uniform sampler2D uPg; out vec4 o;
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vP);bool bk=!gl_FrontFacing;if(dot(N,V)<0.)N=-N;float ink=1.-texture(uPg,vu,-.6).r;float nl=dot(N,uSun);vec3 A=mix(vec3(.94,.86,.70),vec3(.02,.05,.42),ink);if(bk)A=mix(vec3(.035,.075,.50),vec3(.10,.17,.72),vh*.6);A*=.95+.1*vh;
 vec3 c=A*(irr(N)*.80+uSunC*(max(nl,0.)*.98+max(-nl,0.)*.42*(1.-ink)*(bk?0.3:1.)*vec3(1.,.82,.6)));float d=distance(cameraPosition,vP);c=mix(c,pano(-V,5.),clamp(1.-exp(-d*d*.0002),0.,.45));o=vec4(outc(c),1.);}`;function Vf(){let e=31,t=()=>(e=e*16807%2147483647,e/2147483647),n=new Float32Array(Jr*4),i=new Float32Array(Jr*4);for(let h=0;h<Jr;h++)n.set([t(),t(),t(),t()],h*4),i.set([t(),t(),t(),h<sv?2:t()],h*4);let s=new Gn(2,2,2,2),r=new sr;r.setAttribute("position",s.getAttribute("position")),r.setIndex(s.getIndex()),r.setAttribute("a",new tn(n,4)),r.setAttribute("b",new tn(i,4)),r.instanceCount=Jr;let a={uPg:{value:rv()},uT:{value:0},uAsp:{value:1},uClear:{value:new Ze(0,9,.1,.1)},uMenu:{value:new Ue(9,9)},uA:{value:[...Array(32)].map(()=>new Ze(0,-99,0,.01))},uH:{value:new Float32Array(24).fill(-99)},uB:{value:[...Array(32)].map(()=>He(0,-99,0))}},o=new nt(r,Sn(av,ov,a,{side:yt}));o.frustumCulled=!1,o.renderOrder=22;let c=new Ne,l=new Map,u=(h)=>{if(!l.has(h)){h.computeBoundingBox();let{boundingBox:d,userData:p}=h,x=p.s??1,S=p.c??[0,0,0],m=d.min.clone().multiplyScalar(x).add(He(...S)),f=d.max.clone().multiplyScalar(x).add(He(...S)),b=f.clone().sub(m),v=["x","y","z"].sort((T,L)=>b[L]-b[T]),_=m.clone().add(f).multiplyScalar(.5),A=b[v[1]]/2,E=Math.max(0,b[v[0]]/2-A),g=_.clone(),y=_.clone();g[v[0]]-=E,y[v[0]]+=E,l.set(h,[g,y,A])}return l.get(h)};return{root:o,un:a,around(h,d){if(a.uH.value[0]<-9)a.uH.value.set(h.top);let p=0,x=a.uA.value,S=a.uB.value,m=(f,b,v,_)=>{if(p>31)return;let A=_.getMaxScaleOnAxis(),E=f.clone().applyMatrix4(_);x[p].set(E.x,E.y,E.z,v*A),S[p].copy(b).applyMatrix4(_),p++};for(let f in h.sets)h.sets[f].L.forEach((b)=>m(...u(h.sets[f].ms[0].geometry),b.m));h.bowed.forEach((f,b)=>{if(f.k!=="violin")h.bows.getMatrixAt(b,c),m(...u(h.bows.geometry),c)}),d.stops.forEach((f)=>{let b=f.box,v=Math.max(b.max.x-b.min.x,b.max.z-b.min.z)/2,_=b.max.y-v,A=[(b.min.x+b.max.x)/2,(b.min.z+b.max.z)/2];m(He(A[0],Math.min(v,_),A[1]),He(A[0],_,A[1]),v,f.oh.matrixWorld)});for(;p<32;p++)x[p].set(0,-99,0,.01),S[p].set(0,-99,0)}}}var cv="uniform vec4 uR; out vec2 vq; out vec3 vP,vN; void main(){vec3 p=vec3(uR.x+position.x*uR.z,uR.y+position.y*uR.w,0.);float e=min(1.,(1.-position.y)*uR.w);float ty=uR.w*(1.-abs(position.y));float b=smoothstep(.9,0.,ty);p.z-=b*b*.55*(position.y>0.?1.:-1.2);vN=normalize(vec3(0.,b*.8*(position.y>0.?1.:1.2),1.));vq=position.xy;vP=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",lv=or+`in vec2 vq; in vec3 vP,vN; uniform vec4 uR; uniform float uPx; out vec4 o; void main(){vec2 d=(1.-abs(vq))*uR.zw;float e=min(d.x,d.y);vec4 s=texture(uStroke,vP.xy*.23),s2=texture(uStroke,vP.yx*.71+.3);vec3 A=vec3(.955,.885,.745)*(1.+(s.b-.45)*.035+(s2.b-.45)*.03+(s.a-.5)*.02);A*=mix(.80,1.,smoothstep(0.,.10,e));
 float yt=(1.-vq.y)*uR.w,yb=(1.+vq.y)*uR.w;float l=0.;for(int i=0;i<5;i++){float yy=abs(min(yt,yb)/uPx-46.-float(i)*13.);l+=smoothstep(1.5,.5,yy);}l*=smoothstep(.10,.12,d.x);A=mix(A,vec3(.10,.17,.55),clamp(l,0.,1.)*.55);
 vec3 N=normalize(vN);float nl=dot(N,normalize(vec3(-.45+uTilt.x*.3,.5,.75)));vec3 c=A*(vec3(.40,.39,.42)+vec3(.78,.70,.60)*max(nl,0.));o=vec4(outc(c),1.);}`;function Wf(){let e=new Gn(2,2,1,160),t={uR:{value:new Ze(0,0,1,1)},uPx:{value:.004}},n=new nt(e,Sn(cv,lv,t,{side:yt}));return n.frustumCulled=!1,n.renderOrder=24,{root:n,un:t}}function jl(e,t){if(t===dl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===Js||t===Pr){let n=e.getIndex();if(n===null){let r=[],a=e.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);e.setIndex(r),n=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}let i=n.count-2,s=[];if(t===Js)for(let r=1;r<=i;r++)s.push(n.getX(0)),s.push(n.getX(r)),s.push(n.getX(r+1));else for(let r=0;r<i;r++)if(r%2===0)s.push(n.getX(r)),s.push(n.getX(r+1)),s.push(n.getX(r+2));else s.push(n.getX(r+2)),s.push(n.getX(r+1)),s.push(n.getX(r));if(s.length/3!==i)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");return e.setIndex(s),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}function Ao(e){let t=new Map,n=new Map,i=e.clone();return qf(e,i,function(s,r){t.set(r,s),n.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=t.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return n.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function qf(e,t,n){n(e,t);for(let i=0;i<e.children.length;i++)qf(e.children[i],t.children[i],n)}class nh extends xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Qf(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new hp(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new sp(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new cp(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new Ql(t,qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ql(t,qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new fp(t)})}load(e,t,n,i){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let c=Gi.extractUrlBase(e);r=Gi.resolveURL(c,this.path)}else r=Gi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){if(i)i(c);else console.error(c);s.manager.itemError(e),s.manager.itemEnd(e)},o=new Gr(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{s.parse(c,r,function(l){t(l),s.manager.itemEnd(e)},a)}catch(l){a(l)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){if(this.pluginCallbacks.indexOf(e)===-1)this.pluginCallbacks.push(e);return this}unregister(e){if(this.pluginCallbacks.indexOf(e)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1);return this}parse(e,t,n,i){let s,r={},a={},o=new TextDecoder;if(typeof e==="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===pp){try{r[qe.KHR_BINARY_GLTF]=new mp(e)}catch(u){if(i)i(u);return}s=JSON.parse(r[qe.KHR_BINARY_GLTF].content)}else s=JSON.parse(o.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){if(i)i(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new vp(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let l=0;l<this.pluginCallbacks.length;l++){let u=this.pluginCallbacks[l](c);if(!u.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");a[u.name]=u,r[u.name]=!0}if(s.extensionsUsed)for(let l=0;l<s.extensionsUsed.length;++l){let u=s.extensionsUsed[l],h=s.extensionsRequired||[];switch(u){case qe.KHR_MATERIALS_UNLIT:r[u]=new Zf;break;case qe.KHR_DRACO_MESH_COMPRESSION:r[u]=new gp(s,this.dracoLoader);break;case qe.KHR_TEXTURE_TRANSFORM:r[u]=new bp;break;case qe.KHR_MESH_QUANTIZATION:r[u]=new xp;break;default:if(h.indexOf(u)>=0&&a[u]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function hv(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function xt(e,t,n){let i=e.json.materials[t];if(i.extensions&&i.extensions[n])return i.extensions[n];return null}var qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Jf{constructor(e){this.parser=e,this.name=qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];if(s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0)e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,o=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,l=new Le(16777215);if(o.color!==void 0)l.setRGB(o.color[0],o.color[1],o.color[2],Zt);let u=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new ps(l),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new mo(l),c.distance=u;break;case"spot":c=new po(l),c.distance=u,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}if(c.position.set(0,0,0),ei(c,o),o.intensity!==void 0)c.intensity=o.intensity;return c.name=t.createUniqueName(o.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e!=="light")return;return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;if(a===void 0)return null;return this._loadLight(a).then(function(o){return n._getNodeRef(t.cache,a,o)})}}class Zf{constructor(){this.name=qe.KHR_MATERIALS_UNLIT}getMaterialType(){return zn}extendParams(e,t,n){let i=[];e.color=new Le(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Zt),e.opacity=r[3]}if(s.baseColorTexture!==void 0)i.push(n.assignTexture(e,"map",s.baseColorTexture,Fi))}return Promise.all(i)}}class $f{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();if(n.emissiveStrength!==void 0)t.emissiveIntensity=n.emissiveStrength;return Promise.resolve()}}class Qf{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return xt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0)t.clearcoat=n.clearcoatFactor;if(n.clearcoatTexture!==void 0)i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture));if(n.clearcoatRoughnessFactor!==void 0)t.clearcoatRoughness=n.clearcoatRoughnessFactor;if(n.clearcoatRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture));if(n.clearcoatNormalTexture!==void 0){if(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ue(s,s)}}return Promise.all(i)}}class ep{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return xt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture));return Promise.all(i)}}class tp{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return xt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();return t.dispersion=n.dispersion!==void 0?n.dispersion:0,Promise.resolve()}}class np{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return xt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.iridescenceFactor!==void 0)t.iridescence=n.iridescenceFactor;if(n.iridescenceTexture!==void 0)i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture));if(n.iridescenceIor!==void 0)t.iridescenceIOR=n.iridescenceIor;if(n.iridescenceThicknessMinimum!==void 0)t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum;if(n.iridescenceThicknessMaximum!==void 0)t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum;if(n.iridescenceThicknessTexture!==void 0)i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture));return Promise.all(i)}}class ip{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return xt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Zt)}if(n.sheenRoughnessFactor!==void 0)t.sheenRoughness=n.sheenRoughnessFactor;if(n.sheenColorTexture!==void 0)i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Fi));if(n.sheenRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture));return Promise.all(i)}}class sp{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return xt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.transmissionFactor!==void 0)t.transmission=n.transmissionFactor;if(n.transmissionTexture!==void 0)i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture));return Promise.all(i)}}class rp{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return xt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0)i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture));t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(s[0],s[1],s[2],Zt),Promise.all(i)}}class ap{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IOR}getMaterialType(e){return xt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();if(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0)t.ior=1e3;return Promise.resolve()}}class op{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return xt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0)i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];if(t.specularColor=new Le().setRGB(s[0],s[1],s[2],Zt),n.specularColorTexture!==void 0)i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Fi));return Promise.all(i)}}class cp{constructor(e){this.parser=e,this.name=qe.EXT_MATERIALS_BUMP}getMaterialType(e){return xt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0)i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture));return Promise.all(i)}}class lp{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return xt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.anisotropyStrength!==void 0)t.anisotropy=n.anisotropyStrength;if(n.anisotropyRotation!==void 0)t.anisotropyRotation=n.anisotropyRotation;if(n.anisotropyTexture!==void 0)i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture));return Promise.all(i)}}class hp{constructor(e){this.parser=e,this.name=qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],r=t.options.ktx2Loader;if(!r)if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return t.loadTextureImage(e,s.source,r)}}class up{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],a=i.images[r.source],o=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);if(c!==null)o=c}return n.loadTextureImage(e,r.source,o)}}class dp{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],a=i.images[r.source],o=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);if(c!==null)o=c}return n.loadTextureImage(e,r.source,o)}}class Ql{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported)if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return s.then(function(a){let o=i.byteOffset||0,c=i.byteLength||0,{count:l,byteStride:u}=i,h=new Uint8Array(a,o,c);if(r.decodeGltfBufferAsync)return r.decodeGltfBufferAsync(l,u,h,i.mode,i.filter).then(function(d){return d.buffer});else return r.ready.then(function(){let d=new ArrayBuffer(l*u);return r.decodeGltfBuffer(new Uint8Array(d),l,u,h,i.mode,i.filter),d})})}else return null}}class fp{constructor(e){this.name=qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==En.TRIANGLES&&c.mode!==En.TRIANGLE_STRIP&&c.mode!==En.TRIANGLE_FAN&&c.mode!==void 0)return null;let r=n.extensions[this.name].attributes,a=[],o={};for(let c in r)a.push(this.parser.getDependency("accessor",r[c]).then((l)=>(o[c]=l,o[c])));if(a.length<1)return null;return a.push(this.parser.createNodeMesh(e)),Promise.all(a).then((c)=>{let l=c.pop(),u=l.isGroup?l.children:[l],h=c[0].count,d=[];for(let p of u){let x=new Ne,S=new z,m=new Mt,f=new z(1,1,1),b=new Ur(p.geometry,p.material,h);for(let _=0;_<h;_++){if(o.TRANSLATION)S.fromBufferAttribute(o.TRANSLATION,_);if(o.ROTATION)m.fromBufferAttribute(o.ROTATION,_);if(o.SCALE)f.fromBufferAttribute(o.SCALE,_);b.setMatrixAt(_,x.compose(S,m,f))}let v=null;for(let _ in o)if(_==="_COLOR_0"){let A=o[_];b.instanceColor=new tn(A.array,A.itemSize,A.normalized)}else if(_!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"){if(v===null){let E=b.geometry;v=new wt,v.name=E.name;for(let g in E.attributes)v.setAttribute(g,E.attributes[g]);for(let g in E.morphAttributes)v.morphAttributes[g]=E.morphAttributes[g];if(E.index!==null)v.setIndex(E.index);v.morphTargetsRelative=E.morphTargetsRelative;for(let g of E.groups)v.addGroup(g.start,g.count,g.materialIndex);if(E.boundingBox!==null)v.boundingBox=E.boundingBox.clone();if(E.boundingSphere!==null)v.boundingSphere=E.boundingSphere.clone();v.drawRange.start=E.drawRange.start,v.drawRange.count=E.drawRange.count,v.userData=Object.assign({},E.userData),b.geometry=v}let A=o[_];v.setAttribute(_,new tn(A.array,A.itemSize,A.normalized))}pt.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),d.push(b)}if(l.isGroup)return l.clear(),l.add(...d),l;return d[0]})}}var pp="glTF",Zr=12,Xf={JSON:1313821514,BIN:5130562};class mp{constructor(e){this.name=qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Zr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==pp)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Zr,s=new DataView(e,Zr),r=0;while(r<i){let a=s.getUint32(r,!0);r+=4;let o=s.getUint32(r,!0);if(r+=4,o===Xf.JSON){let c=new Uint8Array(e,Zr+r,a);this.content=n.decode(c)}else if(o===Xf.BIN){let c=Zr+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class gp{constructor(e,t){if(!t)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},o={},c={};for(let l in r){let u=eh[l]||l.toLowerCase();a[u]=r[l]}for(let l in e.attributes){let u=eh[l]||l.toLowerCase();if(r[l]!==void 0){let h=n.accessors[e.attributes[l]],d=cr[h.componentType];c[u]=d.name,o[u]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(l){return new Promise(function(u,h){i.decodeDracoFile(l,function(d){for(let p in d.attributes){let x=d.attributes[p],S=o[p];if(S!==void 0)x.normalized=S}u(d)},a,c,Zt,h)})})}}class bp{constructor(){this.name=qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0)e.channel=t.texCoord;if(t.offset!==void 0)e.offset.fromArray(t.offset);if(t.rotation!==void 0)e.rotation=t.rotation;if(t.scale!==void 0)e.repeat.fromArray(t.scale);if(t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class xp{constructor(){this.name=qe.KHR_MESH_QUANTIZATION}}class ih extends bi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=a*2,c=a*3,l=i-t,u=(n-t)/l,h=u*u,d=h*u,p=e*c,x=p-c,S=-2*d+3*h,m=d-h,f=1-S,b=m-h+u;for(let v=0;v!==a;v++){let _=r[x+v+a],A=r[x+v+o]*l,E=r[p+v+a],g=r[p+v]*l;s[v]=f*_+b*A+S*E+m*g}return s}}var uv=new Mt;class _p extends ih{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return uv.fromArray(s).normalize().toArray(s),s}}var En={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},cr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Kf={9728:Bn,9729:Ct,9984:Ga,9985:Ys,9986:cs,9987:Ht},Yf={33071:Kn,33648:za,10497:Xn},Jl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},eh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Vi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},dv={CUBICSPLINE:void 0,LINEAR:Ya,STEP:ul},Zl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function fv(e){if(e.DefaultMaterial===void 0)e.DefaultMaterial=new tr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ii});return e.DefaultMaterial}function bs(e,t,n){for(let i in n.extensions)if(e[i]===void 0)t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=n.extensions[i]}function ei(e,t){if(t.extras!==void 0)if(typeof t.extras==="object")Object.assign(e.userData,t.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras)}function pv(e,t,n){let i=!1,s=!1,r=!1;for(let l=0,u=t.length;l<u;l++){let h=t[l];if(h.POSITION!==void 0)i=!0;if(h.NORMAL!==void 0)s=!0;if(h.COLOR_0!==void 0)r=!0;if(i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(e);let a=[],o=[],c=[];for(let l=0,u=t.length;l<u;l++){let h=t[l];if(i){let d=h.POSITION!==void 0?n.getDependency("accessor",h.POSITION):e.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?n.getDependency("accessor",h.NORMAL):e.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?n.getDependency("accessor",h.COLOR_0):e.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];if(i)e.morphAttributes.position=u;if(s)e.morphAttributes.normal=h;if(r)e.morphAttributes.color=d;return e.morphTargetsRelative=!0,e})}function mv(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,i=t.weights.length;n<i;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++)e.morphTargetDictionary[n[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function gv(e){let t,n=e.extensions&&e.extensions[qe.KHR_DRACO_MESH_COMPRESSION];if(n)t="draco:"+n.bufferView+":"+n.indices+":"+$l(n.attributes);else t=e.indices+":"+$l(e.attributes)+":"+e.mode;if(e.targets!==void 0)for(let i=0,s=e.targets.length;i<s;i++)t+=":"+$l(e.targets[i]);return t}function $l(e){let t="",n=Object.keys(e).sort();for(let i=0,s=n.length;i<s;i++)t+=n[i]+":"+e[n[i]]+";";return t}function th(e){switch(e){case Int8Array:return .007874015748031496;case Uint8Array:return .00392156862745098;case Int16Array:return 3051850947599719e-20;case Uint16Array:return 15259021896696422e-21;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function bv(e){if(e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0)return"image/webp";if(e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var xv=new Ne;class vp{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new hv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let o=a.match(/Version\/(\d+)/);i=n&&o?parseInt(o[1],10):-1,s=a.indexOf("Firefox")>-1,r=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||n&&i<17||s&&r<98)this.textureLoader=new fo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);else this.textureLoader=new go(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Gr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),this.options.withCredentials||this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return bs(s,a,i),ei(a,i),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(a)})).then(function(){for(let o of a.scenes)o.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i].joints;for(let a=0,o=r.length;a<o;a++)e[r[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let r=e[i];if(r.mesh!==void 0){if(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0)n[r.mesh].isSkinnedMesh=!0}if(r.camera!==void 0)this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){if(t===void 0)return;if(e.refs[t]===void 0)e.refs[t]=e.uses[t]=0;e.refs[t]++}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(r,a)=>{let o=this.associations.get(r);if(o!=null)this.associations.set(a,o);for(let[c,l]of r.children.entries())s(l,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[qe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,r){n.load(Gi.resolveURL(t.uri,i.path),s,void 0,function(){r(Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let r=Jl[i.type],a=cr[i.componentType],o=i.normalized===!0,c=new a(i.count*r);return Promise.resolve(new vt(c,r,o))}let s=[];if(i.bufferView!==void 0)s.push(this.getDependency("bufferView",i.bufferView));else s.push(null);if(i.sparse!==void 0)s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView));return Promise.all(s).then(function(r){let a=r[0],o=Jl[i.type],c=cr[i.componentType],l=c.BYTES_PER_ELEMENT,u=l*o,h=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,S;if(d&&d!==u){let m=Math.floor(h/d),f="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,b=t.cache.get(f);if(!b)x=new c(a,m*d,i.count*d/l),b=new gi(x,d/l),t.cache.add(f,b);S=new Zn(b,o,h%d/l,p)}else{if(a===null)x=new c(i.count*o);else x=new c(a,h,i.count*o);S=new vt(x,o,p)}if(i.sparse!==void 0){let m=Jl.SCALAR,f=cr[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,_=new f(r[1],b,i.sparse.count*m),A=new c(r[2],v,i.sparse.count*o);if(a!==null)S=new vt(S.array.slice(),S.itemSize,S.normalized);S.normalized=!1;for(let E=0,g=_.length;E<g;E++){let y=_[E];if(S.setX(y,A[E*o]),o>=2)S.setY(y,A[E*o+1]);if(o>=3)S.setZ(y,A[E*o+2]);if(o>=4)S.setW(y,A[E*o+3]);if(o>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}S.normalized=p}return S})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s],a=this.textureLoader;if(r.uri){let o=n.manager.getHandler(r.uri);if(o!==null)a=o}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,r=s.textures[e],a=s.images[t],o=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,n).then(function(l){if(l.flipY=!1,l.name=r.name||a.name||"",l.name===""&&typeof a.uri==="string"&&a.uri.startsWith("data:image/")===!1)l.name=a.uri;let h=(s.samplers||{})[r.sampler]||{};return l.magFilter=Kf[h.magFilter]||Ct,l.minFilter=Kf[h.minFilter]||Ht,l.wrapS=Yf[h.wrapS]||Xn,l.wrapT=Yf[h.wrapT]||Xn,l.generateMipmaps=!l.isCompressedTexture&&l.minFilter!==Bn&&l.minFilter!==Ct,i.associations.set(l,{textures:e}),l}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then((h)=>h.clone());let r=i.images[e],a=self.URL||self.webkitURL,o=r.uri||"",c=!1,l;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(h){return new Promise(function(d,p){t.parse(h,d,p)})});else{if(r.bufferView!==void 0)o=n.getDependency("bufferView",r.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:r.mimeType});return o=a.createObjectURL(d),o});else if(r.uri===void 0)throw Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");l=Promise.resolve(o).then(function(h){return new Promise(function(d,p){let x=d;if(t.isImageBitmapLoader===!0)x=function(S){let m=new bt(S);m.needsUpdate=!0,d(m)};t.load(Gi.resolveURL(h,s.path),x,void 0,p)})})}let u=l.then(function(h){if(c===!0)a.revokeObjectURL(o);return ei(h,r),h.userData.mimeType=r.mimeType||bv(r.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0)r=r.clone(),r.channel=n.texCoord;if(s.extensions[qe.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[qe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let o=s.associations.get(r);r=s.extensions[qe.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),s.associations.set(r,o)}}if(i!==void 0)r.colorSpace=i;return e[t]=r,r})}assignFinalMaterial(e){let{geometry:t,material:n}=e,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,o=this.cache.get(a);if(!o)o=new Br,hn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(a,o);n=o}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,o=this.cache.get(a);if(!o)o=new Or,hn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(a,o);n=o}if(i||s||r){let a="ClonedMaterial:"+n.uuid+":";if(i)a+="derivative-tangents:";if(s)a+="vertex-colors:";if(r)a+="flat-shading:";let o=this.cache.get(a);if(!o){if(o=n.clone(),s)o.vertexColors=!0;if(r)o.flatShading=!0;if(i){if(o.normalScale)o.normalScale.y*=-1;if(o.clearcoatNormalScale)o.clearcoatNormalScale.y*=-1}this.cache.add(a,o),this.associations.set(o,this.associations.get(n))}n=o}e.material=n}getMaterialType(){return tr}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],r,a={},o=s.extensions||{},c=[];if(o[qe.KHR_MATERIALS_UNLIT]){let u=i[qe.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new Le(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let h=u.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Zt),a.opacity=h[3]}if(u.baseColorTexture!==void 0)c.push(t.assignTexture(a,"map",u.baseColorTexture,Fi));if(a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0)c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture));r=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}if(s.doubleSided===!0)a.side=yt;let l=s.alphaMode||Zl.OPAQUE;if(l===Zl.BLEND)a.transparent=!0,a.depthWrite=!1;else if(a.transparent=!1,l===Zl.MASK)a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5;if(s.normalTexture!==void 0&&r!==zn){if(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Ue(1,1),s.normalTexture.scale!==void 0){let u=s.normalTexture.scale;a.normalScale.set(u,u)}}if(s.occlusionTexture!==void 0&&r!==zn){if(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0)a.aoMapIntensity=s.occlusionTexture.strength}if(s.emissiveFactor!==void 0&&r!==zn){let u=s.emissiveFactor;a.emissive=new Le().setRGB(u[0],u[1],u[2],Zt)}if(s.emissiveTexture!==void 0&&r!==zn)c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Fi));return Promise.all(c).then(function(){let u=new r(a);if(s.name)u.name=s.name;if(ei(u,s),t.associations.set(u,{materials:e}),s.extensions)bs(i,u,s);return u})}createUniqueName(e){let t=et.sanitizeNodeName(e||"");if(t in this.nodeNamesUsed)return t+"_"+ ++this.nodeNamesUsed[t];else return this.nodeNamesUsed[t]=0,t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(o){return jf(o,a,t)})}let r=[];for(let a=0,o=e.length;a<o;a++){let c=e[a],l=gv(c),u=i[l];if(u)r.push(u.promise);else{let h;if(c.extensions&&c.extensions[qe.KHR_DRACO_MESH_COMPRESSION])h=s(c);else h=jf(new wt,c,t);if(c.mode===En.TRIANGLE_STRIP)h=h.then((d)=>jl(d,Pr));else if(c.mode===En.TRIANGLE_FAN)h=h.then((d)=>jl(d,Js));i[l]={primitive:c,promise:h},r.push(h)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],r=s.primitives,a=[];for(let o=0,c=r.length;o<c;o++){let l=r[o].material===void 0?fv(this.cache):this.getDependency("material",r[o].material);a.push(l)}return a.push(t.loadGeometries(r)),Promise.all(a).then(async function(o){let c=o.slice(0,o.length-1),l=o[o.length-1],u=[];for(let d=0,p=l.length;d<p;d++){let x=l[d],S=r[d],m,f=c[d];if(S.mode===En.TRIANGLES||S.mode===En.TRIANGLE_STRIP||S.mode===En.TRIANGLE_FAN||S.mode===void 0){let b=s.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");if(b&&v===!1)console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.");if(m=b&&v?new to(x,f):new nt(x,f),m.isSkinnedMesh===!0)m.normalizeSkinWeights()}else if(S.mode===En.LINES)m=new io(x,f);else if(S.mode===En.LINE_STRIP)m=new $s(x,f);else if(S.mode===En.LINE_LOOP)m=new so(x,f);else if(S.mode===En.POINTS)m=new ro(x,f);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+S.mode);if(Object.keys(m.geometry.morphAttributes).length>0)mv(m,s);if(m.name=t.createUniqueName(s.name||"mesh_"+e),ei(m,s),S.extensions)bs(i,m,S);t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1){if(s.extensions)bs(i,u[0],s);return u[0]}let h=new Pt;if(s.extensions)bs(i,h,s);t.associations.set(h,{meshes:e});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(n.type==="perspective")t=new Gt(Ja.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6);else if(n.type==="orthographic")t=new ir(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar);if(n.name)t.name=this.createUniqueName(n.name);return ei(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));if(t.inverseBindMatrices!==void 0)n.push(this.getDependency("accessor",t.inverseBindMatrices));else n.push(null);return Promise.all(n).then(function(i){let s=i.pop(),r=i,a=[],o=[];for(let c=0,l=r.length;c<l;c++){let u=r[c];if(u){a.push(u);let h=new Ne;if(s!==null)h.fromArray(s.array,c*16);o.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Nr(a,o)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,r=[],a=[],o=[],c=[],l=[];for(let u=0,h=i.channels.length;u<h;u++){let d=i.channels[u],p=i.samplers[d.sampler],x=d.target,S=x.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,f=i.parameters!==void 0?i.parameters[p.output]:p.output;if(x.node===void 0)continue;r.push(this.getDependency("node",S)),a.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",f)),c.push(p),l.push(x)}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l)]).then(function(u){let h=u[0],d=u[1],p=u[2],x=u[3],S=u[4],m=[];for(let b=0,v=h.length;b<v;b++){let _=h[b],A=d[b],E=p[b],g=x[b],y=S[b];if(_===void 0)continue;if(_.updateMatrix)_.updateMatrix();let T=n._createAnimationTracks(_,A,E,g,y);if(T)for(let L=0;L<T.length;L++)m.push(T[L])}let f=new Vs(s,void 0,m);return ei(f,i),f})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];if(i.mesh===void 0)return null;return n.getDependency("mesh",i.mesh).then(function(s){let r=n._getNodeRef(n.meshCache,i.mesh,s);if(i.weights!==void 0)r.traverse(function(a){if(!a.isMesh)return;for(let o=0,c=i.weights.length;o<c;o++)a.morphTargetInfluences[o]=i.weights[o]});return r})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),r=[],a=i.children||[];for(let c=0,l=a.length;c<l;c++)r.push(n.getDependency("node",a[c]));let o=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),o]).then(function(c){let l=c[0],u=c[1],h=c[2];if(h!==null)l.traverse(function(d){if(!d.isSkinnedMesh)return;d.bind(h,xv)});for(let d=0,p=u.length;d<p;d++)l.add(u[d]);if(l.userData.pivot!==void 0&&u.length>0){let d=l.userData.pivot,p=u[0];l.pivot=new z().fromArray(d),l.position.x-=d[0],l.position.y-=d[1],l.position.z-=d[2],p.position.set(0,0,0),delete l.userData.pivot}return l})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],r=s.name?i.createUniqueName(s.name):"",a=[],o=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});if(o)a.push(o);if(s.camera!==void 0)a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)}));return i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let l;if(s.isBone===!0)l=new Dr;else if(c.length>1)l=new Pt;else if(c.length===1)l=c[0];else l=new pt;if(l!==c[0])for(let u=0,h=c.length;u<h;u++)l.add(c[u]);if(s.name)l.userData.name=s.name,l.name=r;if(ei(l,s),s.extensions)bs(n,l,s);if(s.matrix!==void 0){let u=new Ne;u.fromArray(s.matrix),l.applyMatrix4(u)}else{if(s.translation!==void 0)l.position.fromArray(s.translation);if(s.rotation!==void 0)l.quaternion.fromArray(s.rotation);if(s.scale!==void 0)l.scale.fromArray(s.scale)}if(!i.associations.has(l))i.associations.set(l,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(l);i.associations.set(l,{...u})}return i.associations.get(l).nodes=e,l}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Pt;if(n.name)s.name=i.createUniqueName(n.name);if(ei(s,n),n.extensions)bs(t,s,n);let r=n.nodes||[],a=[];for(let o=0,c=r.length;o<c;o++)a.push(i.getDependency("node",r[o]));return Promise.all(a).then(function(o){for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h.parent!==null)s.add(Ao(h));else s.add(h)}let c=(l)=>{let u=new Map;for(let[h,d]of i.associations)if(h instanceof hn||h instanceof bt)u.set(h,d);return l.traverse((h)=>{let d=i.associations.get(h);if(d!=null)u.set(h,d)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let r=[],a=e.name?e.name:e.uuid,o=[];function c(d){if(d.morphTargetInfluences)o.push(d.name?d.name:d.uuid)}if(Vi[s.path]===Vi.weights){if(c(e),e.isGroup)e.children.forEach(c)}else o.push(a);let l;switch(Vi[s.path]){case Vi.weights:l=Bi;break;case Vi.rotation:l=ki;break;case Vi.translation:case Vi.scale:l=fs;break;default:switch(n.itemSize){case 1:l=Bi;break;case 2:case 3:default:l=fs;break}break}let u=i.interpolation!==void 0?dv[i.interpolation]:Ya,h=this._getArrayFromAccessor(n);for(let d=0,p=o.length;d<p;d++){let x=new l(o[d]+"."+Vi[s.path],t.array,h,u);if(i.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(x);r.push(x)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=th(t.constructor),i=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){return new(this instanceof ki?_p:ih)(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function _v(e,t,n){let i=t.attributes,s=new vn;if(i.POSITION!==void 0){let o=n.json.accessors[i.POSITION],{min:c,max:l}=o;if(c!==void 0&&l!==void 0){if(s.set(new z(c[0],c[1],c[2]),new z(l[0],l[1],l[2])),o.normalized){let u=th(cr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let o=new z,c=new z;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=n.json.accessors[h.POSITION],{min:p,max:x}=d;if(p!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(x[2]))),d.normalized){let S=th(cr[d.componentType]);c.multiplyScalar(S)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}e.boundingBox=s;let a=new nn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,e.boundingSphere=a}function jf(e,t,n){let i=t.attributes,s=[];function r(a,o){return n.getDependency("accessor",a).then(function(c){e.setAttribute(o,c)})}for(let a in i){let o=eh[a]||a.toLowerCase();if(o in e.attributes)continue;s.push(r(i[a],o))}if(t.indices!==void 0&&!e.index){let a=n.getDependency("accessor",t.indices).then(function(o){e.setIndex(o)});s.push(a)}if(We.workingColorSpace!==Zt&&"COLOR_0"in i)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${We.workingColorSpace}" not supported.`);return ei(e,t),_v(e,t,n),Promise.all(s).then(function(){return t.targets!==void 0?pv(e,t.targets,n):e})}var Eo=Math.PI/180,Co=(e,t=0,n=1)=>e<t?t:e>n?n:e,Sp=(e)=>(e=Co(e),e*e*(3-2*e)),Ro=["sudoku","budgie","pony","trustme","rnw"],sh=[{s:1.36,yaw:-27,loop:["float"],turn:["place",1.6,9,"float"]},{s:1.98,yaw:-6,loop:["sing","blink"]},{s:1.73,yaw:2,loop:["breathe","blink"],turn:["beat",1.2,6,"breathe"]},{s:2,yaw:4,loop:["play"],turn:["weigh",1,9]},{s:2.08,yaw:-14,loop:["play"]}],rh=[[.25,2,2.55,2.15,-22],[2.5,1.62,3.95,1.7,-10],[-3.28,1.36,3.63,2.05,4],[4.61,1.92,2.55,2,-8],[-4.45,3,.35,2.55,14]],vv=new nh().setMeshoptDecoder(ar),Mp=!0,ch=[],yv=()=>Mp?null:new Promise((e)=>ch.push(e));async function yp(e){let t=await(await fetch(`m/${e}.glb.gz?v=7`)).arrayBuffer();if(new Uint8Array(t,0,2)[0]===31)t=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return await yv(),vv.parseAsync(t,"")}var Sv="{vec3 c=gl_FragColor.rgb*hE;c+=hG*vec3(1.,.80,.56)*(.35+c);float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p>.76){float n=1.-.0576/(p-.52);c*=n/p;c=mix(c,vec3(n),1.-1./(.15*(p-n)+1.));}c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(.41666))-.055,step(.0031308,c));gl_FragColor=vec4(c,gl_FragColor.a);}",Mv={value:0};function wv(e,t,n,i=Mv){let s=e.clone();if(s.isMeshPhysicalMaterial)s.sheen=0;for(let r of[s.map,s.normalMap,s.roughnessMap])if(r)r.anisotropy=4;return s.onBeforeCompile=(r)=>{Object.assign(r.uniforms,{hE:Ye.uExpo,hG:Ye.uGlow,hD:t,hV:i,hF:{value:n?1:0}}),r.fragmentShader=r.fragmentShader.replace("void main() {",`uniform float hE,hG,hD,hF,hV;
void main() {{float k=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));if(k<hV||(hF>.5?k>=hD:k<hD))discard;}`).replace("#include <tonemapping_fragment>",Sv).replace("#include <colorspace_fragment>","")},s.customProgramCacheKey=()=>"hero",s}function ah(e,t,n,i){let s=new Map;return e.traverse((r)=>{if(!r.isMesh)return;if(!s.has(r.material))s.set(r.material,wv(r.material,t,n,i));if(r.material=s.get(r.material),r.receiveShadow=!0,r.frustumCulled=!1,r.material.transparent)r.renderOrder=21}),[...s.values()]}function oh(e,t){let n=new Gl(t),i={};for(let s of e.animations){let r=n.clipAction(s);r.play(),r.setEffectiveWeight(0),i[s.name]=r}return{pose(s,r,a){for(let o in i)i[o].setEffectiveWeight(0);for(let o of s.loop)if(i[o])i[o].setEffectiveWeight(1),i[o].time=r%i[o].getClip().duration;if(s.turn&&i[s.turn[0]]){let[o,c,l,u]=s.turn,h=i[o].getClip().duration,d=(a-c)%l;if(a>c&&d<h){let p=u?Sp(Math.min(d,h-d)/.12):1;if(i[o].setEffectiveWeight(p),i[o].time=d,i[u])i[u].setEffectiveWeight(1-p)}}n.update(0)}}}async function wp(e,t){let n=new us,i=new nt(new kr(20,32,16),new un({side:Jt,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;void main(){float y=normalize(d).y;vec3 a=vec3(.27,.40,.79),b=vec3(.86,.62,.50),c=vec3(.52,.36,.43);gl_FragColor=vec4(y>0.?mix(b,a,smoothstep(0.,.6,y)):mix(b,c,smoothstep(0.,-.5,y)),1.);}"}));n.add(i);let s=(g,y,T,L,P)=>{let D=new nt(new Gn(g,y),new zn({color:new Le(L).multiplyScalar(P),side:yt}));D.position.set(...T),D.lookAt(0,0,0),n.add(D)};s(5,6,[-7,7,6],"#fff0da",9),s(1.4,9,[9,3,3],"#a9c0ff",6),s(9,1.5,[0,6,-9],"#ffd3a4",7),s(3,3,[2,10,1],"#ffffff",4),s(2.2,7,[-9,1.5,7],"#fff0da",6),s(6,2.6,[-6,-5.5,6],"#ffe3c4",4),s(1.2,5,[8,-4,5],"#a9c0ff",4);let r=new Yr(e);t.environment=r.fromScene(n,.02).texture,t.environmentIntensity=.66,r.dispose();let a=new Pt,o=new ps("#ffe9cd",3.1),c=new ps("#9db4ff",.75),l=new ps("#ffcf9c",2.7);o.position.set(-4,6,4.6),c.position.set(4,2,3),l.position.set(3,3.5,-4),a.add(o,o.target,c,c.target,l,l.target),t.add(a),e.shadowMap.enabled=!0,e.shadowMap.type=Ws,e.shadowMap.autoUpdate=!1,o.castShadow=!0,o.shadow.mapSize.set(1536,1536),o.shadow.radius=4,o.shadow.bias=-5e-4,o.shadow.normalBias=.022,Object.assign(o.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:1,far:18});let u={value:0},h=new Pt,d=[],p=await Promise.all(Ro.map((g)=>yp(g+"-far"))),x=(()=>{let g=document.createElement("canvas");g.width=g.height=128;let y=g.getContext("2d"),T=y.createRadialGradient(64,64,8,64,64,64);return T.addColorStop(0,"rgba(34,18,58,.62)"),T.addColorStop(.6,"rgba(34,18,58,.34)"),T.addColorStop(1,"rgba(34,18,58,0)"),y.fillStyle=T,y.fillRect(0,0,128,128),new Qs(g)})(),S=(g,y)=>{let T=new nt(new Gn(g,y),new zn({map:x,transparent:!0,depthWrite:!1,toneMapped:!1}));return T.rotation.x=-Math.PI/2,T.renderOrder=3,T};p.forEach((g,y)=>{let T=Ao(g.scene);ah(T,u,!1);let L=rh[y],P=new Pt;P.position.set(L[0],L[1],L[2]),P.scale.setScalar(L[3]),P.rotation.y=L[4]*Eo,P.add(T);let D=S(1.75,1.55);D.position.y=.012,P.add(D),h.add(P);let k={value:0},R={value:0},G=g.scene;ah(G,k,!1,R);let U=new vn().setFromObject(G),I=new Pt,q={};I.add(G),G.traverse((O)=>{if(O.isMesh)O.onBeforeRender=()=>{if(q.b>=1)O.geometry.setDrawRange(0,0)},O.onAfterRender=()=>O.geometry.setDrawRange(0,1/0)}),d.push(Object.assign(q,{H:I,dis:k,hide:R,far:G,fa:oh(g,G),oa:oh(g,T),oh:P,near:null,state:0,b:0,on:0,box:U}))});let m=new nt(new lo(1.62,48),new Al({color:"#24123c",opacity:.38,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.position.y=.016,m.receiveShadow=!0,m.renderOrder=4;let f=!1,b=[];async function v(g,y){let T=d[g];if(T.state||f)return;f=!0,T.state=1;try{let L=await yp(Ro[g]),P=ah(L.scene,T.dis,!0,T.hide);T.near=L.scene,T.na=oh(L,L.scene),await e.compileAsync(L.scene,y,t);let D=new Set;P.forEach((k)=>Object.values(k).forEach((R)=>R?.isTexture&&D.add(R))),b.push(...[...D].map((k)=>()=>e.initTexture(k)),()=>{t.add(T.near)},()=>{T.near.visible=!1,T.H.add(T.near),T.state=2,D.forEach((k)=>k.image?.close?.())})}catch(L){T.state=3,console.warn("light copy only:",Ro[g],L.message)}f=!1}let _=0,A=0,E=d.map((g,y)=>{let T=rh[y],L=g.box,P=T[3],D=(L.min.x+L.max.x)/2*P,k=(L.min.z+L.max.z)/2*P,R=T[4]*Eo,G=Math.cos(R),U=Math.sin(R);return{x:T[0]+D*G+k*U,z:T[2]-D*U+k*G,w:(L.max.x-L.min.x)/2*P+.22,d:(L.max.z-L.min.z)/2*P+.22,turn:R,h:T[1]}});return{open:h,stops:d,shade:m,ground:S,rig:a,STOP:sh,NAMES:Ro,feet:E,pending(g){return[g-1,g,g+1].some((y)=>d[y]&&d[y].state<2)},prepare(g,y,T){if(Mp=y,!y)return;if(ch.length){ch.shift()();return}if(b.length){b.shift()();return}if(f)return;for(let L of[g,g+1,g-1,0,1,2,3,4])if(d[L]&&!d[L].state){v(L,T);return}},opening(g,y,T){d.forEach((L,P)=>{let D=rh[P];L.oh.rotation.y=D[4]*Eo+Math.sin(g*.5+P*1.3)*.035+T.x*.13,L.oh.position.y=D[1]+Math.abs(Math.sin(g*2.1+P))*.035*y,L.oa.pose(sh[P],g+P*1.7,(g+P*2.3)%14)})},row(g,y,T,L,P,D){let k=innerWidth>innerHeight,R=Co(Math.round(g),0,4),G=null;if(d.forEach((U,I)=>{let q=g-I,O=y>.001&&Math.abs(q)<2.3;U.H.visible=O;let Y=sh[I],ee=I===R&&y>.5;U.on=ee&&!D?U.on+L:0;let fe=this.low?Co((Math.abs(q)-.3)/.28):0;if(U.hide.value=fe,fe>=1)U.H.visible=!1;if(!U.H.visible)return;let J=U.state===2&&(ee||k&&y>.5&&Math.abs(q)<1.3)?1:0;if(U.b=L?Co(U.b+Math.sign(J-U.b)*L/.28):J,U.dis.value=U.b,U.near&&U.state===2)U.near.visible=U.b>0;let se=y*(1-Sp(Math.abs(q)*.9));if(U.H.scale.setScalar(Y.s*(.9+.1*se)),U.H.position.y=.008,U.H.rotation.set(0,Y.yaw*Eo-q*.55+P.x*.2+Math.sin(T*.45+I)*.03,0),U.fa.pose(Y,T,U.on),U.b>0)U.na.pose(Y,T,U.on);if(ee)G=U}),d.forEach((U)=>{let I=U===G;if(U.cs!==I)U.cs=I,U.far.traverse((q)=>{q.castShadow=I})}),G){let U=G.H.parent;if(m.parent!==U)U.add(m);if(U.getWorldPosition(o.target.position),o.target.position.y+=1.2,a.updateMatrixWorld(),(_^=1)||!L)e.shadowMap.needsUpdate=!0}},aim(g){let y=-Math.PI/2*g,T=Math.cos(y),L=Math.sin(y),P=(k,R)=>[k*T+R*L,-k*L+R*T],D=o.target.position;if(g<.5)D.set(0,3,2);for(let[k,R,G,U]of[[o,-5,10.4,6],[c,4,2,3],[l,3,3.5,-4]]){let[I,q]=P(R,U);if(k.position.set(D.x+I,D.y+G,D.z+q),k!==o)k.target.position.copy(D)}if(a.updateMatrixWorld(!0),g!==A)A=g,t.environmentRotation.set(0,y,0)}}}var lr=Mt,Po=Math.PI/180;function Tp(e,t){let n=new Ue,i=new Ue,s=new Ue,r=new lr,a=new lr,o=new lr,c=new xn,l=new lr(-Math.SQRT1_2,0,0,Math.SQRT1_2),u=new lr,h=new z(0,0,1),d=new lr,p=new xn,x=!1,S=!1,m=0,f=0,b=0,v=1,_=(T)=>{if(T.beta===null||T.gamma===null||T.alpha===null&&T.beta===null)return;if(c.set(T.beta*Po,(T.alpha||0)*Po,-T.gamma*Po,"YXZ"),r.setFromEuler(c).multiply(l).multiply(u.setFromAxisAngle(h,-(screen.orientation&&screen.orientation.angle||window.orientation||0)*Po)),!S)a.copy(r),o.copy(r),S=!0},A=()=>{if(x)return;x=!0,addEventListener("deviceorientation",_)},E=window.DeviceOrientationEvent,g=E&&typeof E.requestPermission==="function",y=()=>{e.classList.add("gone"),setTimeout(()=>e.hidden=!0,260)};if(!t.matches&&E&&matchMedia("(pointer:coarse)").matches){if(A(),g)e.addEventListener("click",()=>{E.requestPermission().catch(()=>{}).then(y)}),setTimeout(()=>{if(!S&&!t.matches)e.hidden=!1},700)}t.addEventListener("change",()=>{if(t.matches)e.hidden=!0}),addEventListener("pointermove",(T)=>{if(T.pointerType==="touch"&&S)return;m=performance.now(),f=T.clientX/innerWidth*2-1,b=T.clientY/innerHeight*2-1},{passive:!0});for(let T of["pointerup","pointercancel"])addEventListener(T,(L)=>{if(L.pointerType==="touch")m=0,v=1},{passive:!0});return{v:n,raw:i,update(T,L,P){if(t.matches)return n.set(0,0),n;let D,k,R=P?[0,0]:[Math.sin(L*.55)*.34+Math.sin(L*.23+1)*.16,Math.sin(L*.41+2)*.22];if(S){a.slerp(r,1-Math.exp(-10*T));let q=a.angleTo(o);o.slerp(a,1-Math.exp(-(.6+5.4*Math.min(1,Math.max(0,q-.45)/.5))*T)),d.copy(o).invert().multiply(a),p.setFromQuaternion(d,"YXZ"),D=-p.y*3.4,k=-p.x*3,D=Math.max(-1,Math.min(1,D)),k=Math.max(-1,Math.min(1,k)),v=0}else{let q=performance.now()-m<2600&&m?1:0;v+=((q?0:1)-v)*(1-Math.exp(-1.6*T)),D=f*(1-v)+R[0]*v,k=b*(1-v)+R[1]*v}i.set(D,k);let G=46,U=11.5,I=Math.max(1,Math.ceil(T/.012));for(let q=0;q<I;q++){let O=T/I;s.x+=((D-n.x)*G-s.x*U)*O,s.y+=((k-n.y)*G-s.y*U)*O,n.x+=s.x*O,n.y+=s.y*O}return n}}}function Ap(e){let t,n,i,s=0,r=0,a=!1,o,c={wake:[0,0,0,0],energy:0,pan:0},l=[[38,57,62,66,69],[43,55,62,67,71],[40,55,59,64,71],[45,57,61,64,69],[47,54,62,66,71],[43,55,59,62,67],[45,52,57,62,69],[45,57,61,64,73]],u=[0,2,4,3,1,3,4,2],h=(S)=>440*2**((S-69)/12),d=(S,m,f,b,v,_,A,E,g=0)=>{let y=t.createOscillator(),T=t.createGain(),L=t.createBiquadFilter();y.type=S,y.frequency.value=h(m),y.detune.value=g,L.type="lowpass",L.frequency.value=E,T.gain.setValueAtTime(0,f),T.gain.linearRampToValueAtTime(A,f+b),T.gain.setTargetAtTime(0,f+b+v,_),y.connect(L).connect(T).connect(i),y.start(f),y.stop(f+b+v+_*6)},p=()=>{let S=t.sampleRate*2.6,m=t.createBuffer(2,S,t.sampleRate);for(let b=0;b<2;b++){let v=m.getChannelData(b);for(let _=0;_<S;_++)v[_]=(Math.random()*2-1)*(1-_/S)**3.2}let f=t.createConvolver();return f.buffer=m,f},x=()=>{if(s<t.currentTime)s=t.currentTime+.08;let S=.46-.1*c.energy;while(s<t.currentTime+.35){let m=l[(r>>3)%8],f=r&7,b=c.wake,v=c.energy;if(f===0){let _=S*8;if(m.forEach((A,E)=>{let g=(E?.02:.045)*(.35+b[0]);d("sawtooth",A,s,_*.3,_*.5,.7,g,420+900*v+300*b[0],-6),d("sawtooth",A,s,_*.34,_*.5,.7,g*.8,420+900*v,7)}),b[2]>.2)[1,3].forEach((A)=>d("triangle",m[A],s,.5,_*.6,.5,.05*b[2]*(.5+v),900))}if(d("triangle",m[u[f]]+12,s,.006,.02,.42,.055*(.5+.5*b[0]),2600),b[1]>.2&&f%2===0)d("sine",m[(f/2+2)%5]+12,s,.06,S*1.4,.2,.045*b[1],1800);if(b[3]>.3&&(f===0||v>.5&&f===6||v>.5&&f===4))d("sine",m[0]-(m[0]>43?12:0),s,.005,.05,.35,.22*b[3]*(.4+.6*v),300);if(v>.7&&r%32===0)for(let _=0;_<6;_++)d("square",92+_*2.7,s,.01,.05,1.1,.006,9e3,_*13);s+=S,r++}};return e.addEventListener("click",()=>{if(a=!a,e.setAttribute("aria-pressed",a),navigator.audioSession)navigator.audioSession.type=a?"playback":"auto";if(a&&!t){t=new(window.AudioContext||window.webkitAudioContext),n=t.createGain(),n.gain.value=0;let S=t.createDynamicsCompressor(),m=p(),f=t.createGain();f.gain.value=.5,i=t.createGain(),i.connect(S),i.connect(m).connect(f).connect(S),S.connect(n).connect(t.destination)}if(a)t.resume(),s=t.currentTime+.08,clearInterval(o),o=setInterval(x,90),n.gain.setTargetAtTime(.9,t.currentTime,.4);else n.gain.setTargetAtTime(0,t.currentTime,.15),setTimeout(()=>{if(!a)clearInterval(o),t.suspend()},900)}),document.addEventListener("visibilitychange",()=>{if(t&&a)document.hidden?t.suspend():t.resume()}),document.addEventListener("click",()=>{if(a&&t.state!=="running")t.resume()}),{set(S){c=S},hit(S){if(a)d("triangle",[69,74,62,50][S]+0,t.currentTime,.004,.03,.5,.12,2400)}}}var Tv={ArrowDown:1,PageDown:1," ":1,ArrowUp:-1,PageUp:-1};function Ep(e,t,n,i){let s=document.documentElement,r=()=>performance.now(),a=(I,q,O={passive:!0})=>addEventListener(I,q,O),o=null,c=0,l=-1e4,u=-1e4,h=0,d=0,p=!1,x=0,S=-1,m=!1,f=()=>!s.classList.contains("flat")&&!(window.visualViewport?.scale>1.01),b=()=>{s.classList.add("steps"),R(-1)},v=(I,q)=>{if(I=Math.round(I),Math.abs(scrollY-I)<2)return;o=I,c=r(),b(),scrollTo({top:I,behavior:q||(n()?"instant":"smooth")})},_=(I)=>t().find(([q,O])=>O-q>3&&(I>0?scrollY>q-2&&scrollY<O-2:scrollY>q+2&&scrollY<O+2)),A=(I)=>{let q=scrollY,O=e(),Y=I>0?O.find((ee)=>ee>q+2):O.findLast((ee)=>ee<q-2);if(Y!==void 0)v(Y)},E=[...document.querySelectorAll(".at")],g=.1,y=.05,T=-1,L=-1,P=null,D=0,k=!1,R=(I,q=!1)=>{if(T===I&&k===q)return;T=I,k=q,s.classList.toggle("text",q)},G=(I)=>{let q=_(I);return q&&q[1]-q[0]>innerHeight*.9?q:null},U=()=>G(1)&&G(-1);a("touchstart",(I)=>{if(o=null,D=I.touches.length,P=null,!f()){R(-1),b();return}let q=U();if(q&&!k)R(-1,!0);if(D!==1){if(!q)R(-1);return}let O=e(),Y=scrollY;if(L=T>=0&&Math.abs(Y-O[T])>3?T:O.findIndex((fe)=>Math.abs(fe-Y)<30),L<0&&!q)R(-1);P={x:I.touches[0].clientX,y:I.touches[0].clientY,t:r(),far:0,axis:0}}),a("touchmove",(I)=>{if(!P||I.touches.length!==1)return;let q=P.x-I.touches[0].clientX,O=P.y-I.touches[0].clientY,Y=Math.abs(O)/innerHeight,ee=r()-P.t;if(!P.axis){if(Math.max(Math.abs(q),Math.abs(O))<8)return;P.axis=Math.abs(O)>=Math.abs(q)?1:2}if(P.axis===2)return;s.classList.remove("steps");let fe=G(Math.sign(O)||1);if(fe){R(e().indexOf(O>0?fe[1]:fe[0]),!0);return}if(L<0)return;P.far=O*P.far<0?Y:Math.max(Y,Math.abs(P.far)),P.far*=Math.sign(O)||1;let J=Math.abs(P.far)-Y>.05,se=!J&&(Y>g||Y>y&&Math.abs(O)/Math.max(ee,1)>.9),_e=L+Math.sign(O);if(se&&_e>=0&&_e<E.length)R(_e);else if(J||ee>90)R(L)});for(let I of["touchend","touchcancel"])a(I,(q)=>{if(D=q.touches.length,!D)x=r()});a("pointerdown",()=>{m=!0});for(let I of["pointerup","pointercancel","blur"])a(I,()=>{m=!1,x=r()});return a("wheel",(I)=>{if(I.ctrlKey||I.defaultPrevented||!f())return;let q=Math.abs(I.deltaX)>Math.abs(I.deltaY),O=q?I.deltaX:I.deltaY,Y=q?i(Math.sign(O)):!0;if(!O||Y===void 0)return;b();let ee=O*(I.deltaMode===1?18:I.deltaMode===2?innerHeight:1),fe=Math.abs(ee),J=I.timeStamp||r(),se=J-u,_e=Math.sign(ee),Pe=se>300||se>140&&fe>=12||o===null&&(J-l>260&&fe>h*1.7+8||J-l>700&&fe>=50&&fe>=h*.98);if(u=J,h=se>140?fe:h*.8+fe*.2,o!==null){I.preventDefault(),p=!0;return}if(Pe)p=!1,d=0;if(p){I.preventDefault();return}let Re=_(_e);if(Re){let ve=_e>0?Re[1]:Re[0];if((scrollY+ee-ve)*_e>=0)I.preventDefault(),p=!0,v(ve);return}if(I.preventDefault(),d+=ee,Math.abs(d)>=20){if(p=!0,Y)A(_e)}},{passive:!1}),a("keydown",(I)=>{if(I.defaultPrevented||I.metaKey||I.ctrlKey||I.altKey||!f()||I.target.closest?.("input,textarea,select"))return;let q=I.key==="End"?1:I.key==="Home"?-1:0,O={ArrowRight:1,ArrowLeft:-1}[I.key],Y=O?i(O)&&O:I.key===" "&&I.shiftKey?-1:Tv[I.key];if(!q&&!Y||I.key===" "&&I.target.closest?.("a,button"))return;if(I.preventDefault(),b(),q){v(q>0?e().at(-1):0);return}if(I.repeat&&(o!==null||r()-l<320))return;let ee=_(Y);if(ee){v(Math.max(ee[0],Math.min(ee[1],(o??scrollY)+Y*(I.key.startsWith("Arrow")?80:innerHeight*.82))));return}if(o!==null&&r()-c<250)return;A(Y)},{passive:!1}),{to:v,update(){if(scrollY!==S)S=scrollY,x=r();if((T>=0||k)&&!D&&r()-x>140&&(!k||!U()))R(-1);if(o!==null&&(Math.abs(scrollY-o)<1.6||r()-c>1600))o=null,l=r();if(o===null&&!m&&s.classList.contains("steps")&&f()&&r()-x>260&&!t().some(([I,q])=>scrollY>I-2&&scrollY<q+2)){let I=e().reduce((q,O)=>Math.abs(O-scrollY)<Math.abs(q-scrollY)?O:q);if(Math.abs(I-scrollY)>2)v(I)}}}}var mt=(e)=>document.querySelector(e),ws=(e)=>[...document.querySelectorAll(e)],si=document.documentElement,dr=mt("#world"),Ji=matchMedia("(prefers-reduced-motion:reduce)"),Av=matchMedia("(min-aspect-ratio:1/1) and (max-height:500px)"),Do=()=>si.hasAttribute("data-calm"),oa=new URLSearchParams(location.search),rn=(e,t=0,n=1)=>e<t?t:e>n?n:e,yi=(e,t,n)=>(n=rn((n-e)/(t-e)),n*n*(3-2*n)),fh=(e,t,n)=>e+(t-e)*n,Vt=1,ne=1,ri=0,_t=!1,Cn=!1,Ee={},Fo=!0,Pn=!1,vs=1,zp=Ap(mt("#sound")),Rp=Tp(mt("#tilt"),Ji),Ev=ws(".beat").map((e)=>{let[t,n=t]=e.dataset.at.split(" ").map(Number);return{el:e,at:t,to:n,on:!1}}),Gp=ws(".read"),Rv=mt("#hero"),Sh=mt("#strip"),No=ws(".panel"),Cv=ws("#dots i"),Pv=mt("#count"),Hp=mt("#prev"),Vp=mt("#next"),ca=1,ys=4,fr=(e)=>rn((e-Ee.solos.t)/ne-.3,0,4),_i=0,Ki=null,Ts=null,Mh=0,Cp=-1;function Wp(e){Mh=e,No.forEach((n,i)=>{n.style.transform=`translate3d(${(-e*ca).toFixed(2)}px,0,0)`,n.style.opacity=Cn?(1-yi(.05,.2,Math.abs(e-i))).toFixed(2):""});let t=rn(Math.round(e),0,4);if(t===Cp)return;Cp=t,Cv.forEach((n,i)=>n.classList.toggle("on",i===t)),Pv.textContent=`${t+1} of 5`,Hp.disabled=t===0,Vp.disabled=t===4}var wh=()=>rn(Math.round(ji(scrollY))-ys,0,4),Ho=(e)=>si.classList.contains("flat")||Th.to(sn[ys+rn(e,0,4)]);Hp.onclick=()=>Ho(wh()-1);Vp.onclick=()=>Ho(wh()+1);No.forEach((e,t)=>e.addEventListener("focusin",(n)=>{if(n.target.matches(":focus-visible"))Ho(t)}));Sh.addEventListener("pointerdown",(e)=>{Ts=e.pointerType!=="mouse"&&e.isPrimary&&Pn&&!(window.visualViewport?.scale>1.02)?{id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,on:!1,from:Mh,at:wh()}:null,Ki=null},{passive:!0});addEventListener("pointermove",(e)=>{let t=Ts;if(!t||e.pointerId!==t.id)return;let n=t.x-e.clientX,i=t.y-e.clientY;if(!t.on){if(Math.abs(n)<8||Math.abs(n)<Math.abs(i))return;t.on=!0,t.x=e.clientX;return}let s=t.from+n/ca;t.v=s<0?s*.3:s>4?4+(s-4)*.3:s},{passive:!0});var Wi=null;Sh.addEventListener("touchstart",(e)=>{let t=e.touches[0];Wi=e.touches.length===1?{x:t.clientX,y:t.clientY}:null},{passive:!0});Sh.addEventListener("touchmove",(e)=>{if(e.touches.length>1||window.visualViewport?.scale>1.02)Wi=Ts=null;if(!Wi||!Pn)return;let t=e.touches[0],n=Math.abs(t.clientX-Wi.x),i=Math.abs(t.clientY-Wi.y);if(!Wi.on&&Math.max(n,i)<8)return;if(Wi.on||=n>i?"x":"y",Wi.on==="x"&&e.cancelable)e.preventDefault()},{passive:!1});var qp=(e)=>{let t=Ts;if(!t||e.pointerId!==t.id)return;if(Ts=null,!t.on||t.v===void 0)return;let n=t.v-t.from,i=Math.abs(n)/Math.max(1,e.timeStamp-t.t)*ca>.45;Ki=rn(t.at+(e.type==="pointerup"&&(Math.abs(n)>.22||i&&Math.abs(n)>.04)?Math.sign(n):0),0,4),Ho(Ki)};addEventListener("pointerup",qp,{passive:!0});addEventListener("pointercancel",qp,{passive:!0});var Ss=(e)=>{let t=e.getBoundingClientRect(),n=scrollY;return{t:t.top+n,h:t.height,b:t.bottom+n,w:t.width,l:t.left}},Uo=[[10,11],[14,15]],sn=[0,1],vi=[0,1],Qr=[],Xp=[],ti=.34,Pp=.05;function ph(){Vt=si.clientWidth,ne=mt("#lvh").offsetHeight,ri=-mt("#lvh").offsetTop,_t=Vt/ne>1,Cn=Av.matches,ca=No[0].offsetWidth;let e=ws(".at").map((h)=>Math.round(Ss(h).t)),t=Ss(mt("#label")),n=Ss(mt("#list")),i=(h,d,p={})=>({t:h,h:d,b:h+d,...p}),s=(h,d)=>({...h,t:d,b:d+h.h});Ee.hero=i(0,ne*1.28),Ee.method=i(Ee.hero.b,ne*3.45),Ee.solos=i(Ee.method.b,ne*6.05);let r=Ee.solos.b;Ee.label=s(t,r+ne*2.05),Ee.inside=i(r,Ee.label.b+ne*1.05-r),Ee.year=i(Ee.inside.b,ne*3.3),Ee.list=s(n,Ee.year.b+ne*.8),Ee.programme=i(Ee.year.b,Ee.list.b-Ee.year.b),Ee.contact=i(Ee.list.b-ne*.06,ne*1.9),Ee.end=Ee.contact.b-ne,Ee.foot_=Ss(mt("#contact")).b;let a=Ee.method.t,o=Ee.year.t,c=Ee.label.t-t.t,l=Ee.list.t-n.t;sn=e,vi=[0,a+ne*.05,a+ne*.95,a+ne*1.85,...[.3,1.3,2.3,3.3,4.3].map((h)=>Ee.solos.t+ne*h),r+ne*.6,e[10]+c,e[11]+c,o+ne*.55,o+ne*1.6,e[14]+l,e[15]+l,Ee.end],Qr=vi.map((h,d)=>Uo.some((p)=>p.includes(d))),Xp=Uo.map(([h,d])=>[e[h],e[d]]);for(let h of ws("[data-scene]")){let[d,p=d]=h.dataset.at.split(" ");h.style.setProperty("--start",sn[d]/innerHeight),h.style.setProperty("--end",sn[p]/innerHeight)}let u=No[0].querySelector("h2");Ee.foot=Cn?mt("#contact .stage").offsetHeight-6:u.offsetTop+mt(".beat.full").offsetTop,Lv(),Fo=!0}var ji=(e)=>{let t=0;while(t<sn.length-2&&e>=sn[t+1])t++;return t+rn((e-sn[t])/Math.max(1,sn[t+1]-sn[t]))};function Si(e){let t=ji(e),n=Math.min(sn.length-2,Math.floor(t)),i=t-n,s=sn[n+1]-sn[n],r=vi[n+1]-vi[n];if(s<3)return vi[n];if(Qr[n]&&Qr[n+1]&&r===s)return vi[n]+i*s;let a=Qr[n]?s:r*Pp/ti,o=Qr[n+1]?s:r*Pp/ti;if(i<=ti)return vi[n]+a*i;if(i>=1-ti)return vi[n+1]-o*(1-i);let c=1-2*ti,l=(i-ti)/c,u=a*ti,h=r-o*ti,d=l*l,p=d*l;return vi[n]+(2*p-3*d+1)*u+(p-2*d+l)*c*a+(3*d-2*p)*h+(p-d)*c*o}var Io=(e)=>{for(let[t,n]of Uo)if(e>t-ti&&e<n+ti)return t;return-1},Th=Ep(()=>sn,()=>Xp,()=>Ji.matches,(e)=>{let t=Math.round(ji(scrollY));return t<ys||t>ys+4?void 0:t+e>=ys&&t+e<=ys+4}),Oo=(e,t,n=[0,1,0])=>{let i=new Ne().lookAt(He(...e),He(...t),He(...n));return new Mt().setFromRotationMatrix(i)},Ip=["x","y","z","f","sx","sy","w0","w1","w2","w3","en","gl","bow","tl","bt","fl","ex","fi","fa"],it=(e,t)=>{let n={f:36,sx:0,sy:0,w0:.35,w1:.2,w2:.2,w3:.15,en:0,gl:0,bow:0,tl:1,bt:1,fl:0,ex:1.06,fi:.1,fa:1,...t};if(t.w!==void 0)n.w0=n.w1=n.w2=n.w3=t.w;return[n.x,n.y,n.z]=t.p,n.q=t.q||Oo(t.p,t.l,t.up),n.at=e,n},mh=[],gh=[],Kp=[],Hn=0,ii=0;var pn=[0,0],Dt=[0,0],ia={},bh=22,Bo=2.2,Yp=8.4;function Iv(e=Ee.solos.t){let t=rn(fr(e)+_i,-.4,4.4),n=(e-Ee.solos.t)/ne,i=Cn?38:_t?34:54,r=Math.min(ca/3,(Ee.foot-i)/3.06),a=_t?8.6:7.8,o=+(oa.get("el")||(_t?13:14))*Math.PI/180,c=a*Math.cos(o),l=_t?1.22:1.36,u=a*Math.sin(o),h=Yp-6+t*3,d=(rn(n<.3?n:n<4.3?.3:n-4,-.3,1.2)-.45)*.24,p=[bh-c*Math.cos(d),Bo+l+u,h+c*Math.sin(d)],x=[bh,Bo+l,h],S=Math.hypot(c,u),m=2*Math.atan(ne/(2*r*S))*180/Math.PI,f=Ee.foot-(_t?1.6:1.7)*r-(Cn?0:10);return{p,l:x,f:m,sx:Cn?.45:0,sy:1-2*f/ne}}function Lv(){let{hero:e,method:t,solos:n,inside:i,year:s,contact:r}=Ee,a=!_t,o=a&&ne/Vt<1.6,c=ws(".beat").map((O)=>(O.offsetTop+O.offsetHeight+12)/ne),l=Math.max(a?o?.4:.45:.54,(Ss(mt("#hero .fact")).b-Ss(mt(".pin")).t+12)/ne);Ee.fb=c[5];let u=a?{fi:l,p:[0,6.55,o?Vt<560?37:29:33.2],l:[0,6.55,0],f:36,sy:o?-.4:-.44}:{fi:l,p:[-1,6.2,32.5],l:[-1,6.2,0],f:34,sx:.7*ne/Vt,sy:-.38};mh=[it(0,{...u}),it(e.b-ne*.55,{...u,p:[u.p[0],u.p[1],u.p[2]-2]}),it(t.t+ne*.05,a?{fi:c[0],p:[-5.2,9.4,14],l:[.1,8.6,-1.5],f:38,sy:-.4,w0:.9,w1:0,w2:0,w3:0}:{fi:c[0],p:[-6.4,8.9,15],l:[.1,8.4,-1.5],f:36,sx:.4,sy:-.4,w0:.9,w1:0,w2:0,w3:0}),it(t.t+ne*.95,a?{fi:c[1],p:[7,6.4,21],l:[.2,5.9,0],f:44,sy:-.42,w:1,en:.45}:{fi:c[1],p:[9.5,6.2,22],l:[.2,5.9,0],f:40,sx:.38,sy:-.42,w:1,en:.45}),it(t.t+ne*1.85,a?{fi:c[2],p:[8.5,9.6,12.5],l:[.6,8.4,-1],f:40,sy:-.5,w:.02}:{fi:c[2],p:[10.4,9.2,12],l:[.6,8.4,-1],f:38,sx:.4,sy:-.42,w:.02}),it(t.t+ne*2.2,a?{fi:c[2],p:[8.9,9.5,13],l:[.6,8.4,-1],f:40,sy:-.5,w:.02}:{fi:c[2],p:[10.8,9.1,12.5],l:[.6,8.4,-1],f:38,sx:.4,sy:-.42,w:.02}),it(n.t-ne*.12,{p:[0,0,0],l:[1,0,0],S:1,w:.1,bt:0,tl:.55,fa:-1}),it(n.b-ne*1.02,{p:[0,0,0],l:[1,0,0],S:1,w:.1,bt:0,tl:.55,fa:-1}),it(n.b-ne*.45,a?{p:[8,10.5,17],l:[.1,8.6,-1.5],f:40,sy:-.1,w0:.8,w1:.1,w2:.1,w3:.1,bt:0}:{p:[8,10,15],l:[.1,8.6,-1.5],f:40,w0:.8,w1:.1,w2:.1,w3:.1,bt:0})];let h=[-.42,7.86,-1.02];Hn=i.t+ne*.3,mh.push(it(i.t-ne*.08,{p:[.4,8.2,5.2],l:[h[0]*.6,h[1],h[2]],f:36,w0:.5,w1:0,w2:0,w3:0,bt:0,tl:.5}),it(Hn,{p:[h[0]+.02,h[1]+.02,h[2]+.42],l:h,f:30,w:0,bt:0,tl:0,ex:.1}),it(Hn+ne,{p:[h[0]+.02,h[1]+.02,h[2]+.3],l:h,f:30,w:0,bt:0,tl:0,ex:0}));let d=Ee.label,p=50,x=Cn?1.5:2.3,S=ne/(2*x*Math.tan(p/2*Math.PI/180)),m=Gf.label.z,f=(O)=>m+(O+ne/2-d.t)/S,b=Oo([0,x,0],[0,0,0],[0,0,-1]);ia.lab=[0,m,d.w/S,d.h/S];let v={w:0,bt:0,f:p};pn=[d.t-ne*1,d.b-ne*.12],gh=[it(Hn-ne,{...v,p:[0,1.35,6.2],l:[0,1.15,-3],ex:0}),it(Hn,{...v,p:[0,1.35,6],l:[0,1.18,-3],ex:.12,f:58}),it(Hn+ne*.2,{...v,p:[0,1.72,m+2.75],l:[0,0,m-.62],f:60}),it(Hn+ne*.42,{...v,p:[0,1.74,m+2.65],l:[0,0,m-.6],f:60}),it(pn[0],{...v,p:[0,x,f(pn[0])],q:b,tl:.12}),it(pn[1],{...v,p:[0,x,f(pn[1])],q:b,tl:.12})],ii=s.t-ne*.1,gh.push(it(fh(pn[1],ii,.55),{...v,p:[.7,.75,1.9],l:[1.3,2.9,-.9],f:52,ex:1.15}),it(ii,{...v,p:[1.25,2.2,-.1],l:[1.5,2.95,-.9],f:40,gl:2.4}),it(ii+ne,{...v,p:[1.3,2.4,-.2],l:[1.5,2.95,-.9],f:40,gl:3}));let _=+(oa.get("az")||(a?-.46:-.5)),A=4,E=a?38:34,g=Ee.list,y=ne/(2*A*Math.tan(E/2*Math.PI/180)),T=a?o?28:29:29,L=a?6.2:5.6,P=[Math.sin(_),0,Math.cos(_)],D=[Math.cos(_),0,-Math.sin(_)],k=a?-.36:-.44,R=a?0:.36;Dt=[g.t-ne*1,g.b];let G=(O)=>L+(Dt[1]-O)/y,U=(O,Y,ee=0)=>[P[0]*O+D[0]*ee,Y,P[2]*O+D[2]*ee],I=Oo(U(1,0),[0,0,0]),q=a?{fi:c[4],p:U(30,11.4),l:[0,9.4,0],f:54,sy:-.4}:{fi:c[4],p:U(28,11.4),l:[0,9.5,0],f:53,sx:.34,sy:-.42};Kp=[it(ii-ne,{...q,p:U(12,8.5),w:1,en:1,gl:3,fl:0}),it(ii,{...q,p:U(13,8.6),w:1,en:1,gl:2.4,fl:.02}),it(s.t+ne*.12,{...q,p:U(a?20:18,9.8),w:1,en:1,gl:.9,fl:.22}),it(s.t+ne*.55,{...q,w:1,en:1,fl:.62,gl:.07}),it(s.t+ne*1.6,{...q,fi:c[5],p:U(a?28:25,12.6),l:[0,a?10.6:10.4,0],w:1,en:1,fl:.96,gl:.04}),it(Dt[0],{p:U(T,G(Dt[0])),q:I,f:E,sx:R,sy:k,w:.7,en:.5,fl:1,bt:0,tl:.1}),it(Dt[0]+ne*.6,{p:U(T,G(Dt[0]+ne*.6)),q:I,f:E,sx:R,sy:k,w:.5,fl:1,bt:0,tl:.05}),it(Dt[1]-ne*.9,{p:U(T,G(Dt[1]-ne*.9)),q:I,f:E,sx:R,sy:k,w:.5,fl:0,bt:0,tl:.05}),it(Dt[1],{fi:c[6],p:U(T,L),q:I,f:E,sx:R,sy:k,w:.8,bt:0,tl:.5}),it(Math.max(Dt[1]+ne*.4,Ee.end),{fi:c[6],p:U(T-1.5,L+.75),q:I,f:E,sx:R,sy:k,w:.8,en:.2,bow:1,gl:.1})],ia.long={az:_,pc:y,pos:U(T-A,0),w:a?Vt*1.03/y:g.w/y,x:a?0:(g.l+g.w/2-Vt/2)/y-R*(Vt/2)/y,h:g.h/y,y:L+g.h/y/2+(1-k)*ne/2/y}}var Dv=(e,t)=>{let n=0;while(n<e.length-2&&e[n+1].at<t)n++;let i=e[n],s=e[n+1],r=rn((t-i.at)/Math.max(1,s.at-i.at));return[i,s,r]},hr={q:new Mt},xs=new Mt;function Fv(e,t){let n=Iv(t);for(let u of e)if(u.S)[u.x,u.y,u.z]=n.p,u.q=Oo(n.p,n.l),u.f=n.f,u.sx=n.sx,u.sy=n.sy;for(let u of Ip)hr[u]=0;hr.S=0;let i=0,s=0,r=0,a=0,o=null,c=ne*.17,l=[.06,.24,.4,.24,.06];for(let u=0;u<5;u++){let[h,d,p]=Dv(e,t+(u-2)*c*.5),x=l[u];for(let m of Ip)hr[m]+=fh(h[m],d[m],p)*x;hr.S+=fh(h.S||0,d.S||0,p)*x,xs.slerpQuaternions(h.q,d.q,p),o??=xs.clone();let S=o.dot(xs)<0?-x:x;i+=xs.x*S,s+=xs.y*S,r+=xs.z*S,a+=xs.w*S}return hr.q.set(i,s,r,a).normalize(),hr}var xh,_h,Ft,qi,sa,dt,Mi,Ms,Mn,Rn,ni,Xi,ra,Yi,ko,lh=Kl.clone();async function Nv(){Ft=new bf({canvas:dr,antialias:!0,powerPreference:"high-performance"}),Ft.outputColorSpace=Zt,Ft.toneMapping=On,Ft.autoClear=!1,Ft.info.autoReset=!1;let[e,t,n]=await Promise.all([Ef("orchestra.bin?v=6"),Yl("pano.webp"),Yl("clouds.webp",!0,Kn),null]);Ye.uPano.value=t,Ye.uCloud.value=n,Ye.uStroke.value=Cf(Ft),dt=new Gt(36,1,.05,2e3),qi=new us,sa=new us,Mn=await wp(Ft,qi),Mi=Df(e,Mn.feet),Mi.root.add(Mn.open),Ms=Of(e,Bo,Mn),Rn=Hf(),ni=Vf(),Xi=Wf(),ra=Nf(Uf()),qi.add(Ff(),Mi.root,Ms.root,ra,ni.root,Xi.root),sa.add(Rn.root),Ms.root.position.set(bh,Bo,Yp),Ms.root.rotation.y=-Math.PI/2,xh=Lp(),qi.add(xh),_h=Lp(".20,.075,.02",.72),sa.add(_h),Yi=new nt(e.geo.baton,wo(e.geo.baton,{depthTest:!0},{uTint:{value:He(1.1,1.1,1.1)}})),Yi.frustumCulled=!1,Yi.matrixAutoUpdate=!1,Yi.renderOrder=40,qi.add(Yi),ko=Uv(),qi.add(ko.m),Vo(),Mn.stops[0].far.traverse((i)=>{i.castShadow=!0}),Mn.rig.updateMatrixWorld(),Ft.shadowMap.needsUpdate=!0,await Ft.compileAsync(qi,dt)}function Uv(){let t=new wt,n=new Float32Array(180),i=new Float32Array(60),s=[];for(let o=0;o<30;o++)if(i[o*2]=i[o*2+1]=1-o/29,o<29)s.push(o*2,o*2+1,o*2+2,o*2+1,o*2+3,o*2+2);t.setAttribute("position",new vt(n,3)),t.setAttribute("a",new vt(i,1)),t.setIndex(s);let r=new nt(t,new un({glslVersion:Ni,transparent:!0,depthWrite:!1,depthTest:!1,side:yt,uniforms:{uA:{value:0}},vertexShader:"in float a;out float va;void main(){va=a;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in float va;uniform float uA;out vec4 o;void main(){o=vec4(1.,.93,.76,va*va*.55*uA);}"}));r.frustumCulled=!1,r.renderOrder=39;let a=[];return{m:r,push(o,c,l){if(a.unshift(o.clone()),a.length>30)a.length=30;let u=He(),h=He(),d=He(),p=0;for(let S=0;S<30;S++){let m=a[Math.min(S,a.length-1)],f=a[Math.min(S+1,a.length-1)],b=1-S/29;if(u.copy(m).applyMatrix4(c),d.copy(f).sub(m),S<6)p+=d.length();if(h.set(-d.y,d.x,0).normalize().multiplyScalar(.0065*Math.sin(Math.PI*Math.min(1,b*1.15))**.7*b),!isFinite(h.x))h.set(0,0,0);h.applyQuaternion(dt.quaternion),n.set([u.x+h.x,u.y+h.y,u.z+h.z,u.x-h.x,u.y-h.y,u.z-h.z],S*6)}t.attributes.position.needsUpdate=!0;let x=r.material.uniforms.uA;x.value+=(rn(p*9-.06)-x.value)*(1-Math.exp(-l*7))}}}function Lp(e=".105,.25,.54",t=.86){let n=new Gn(2,2),i=new nt(n,new un({glslVersion:Ni,transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{uFilV:Ye.uFilV,uX:{value:0},uA:{value:1}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision highp float;uniform vec3 uFilV;uniform float uX,uA;out vec4 o;void main(){float y=uFilV.y-gl_FragCoord.y/uFilV.x-uFilV.z,x=gl_FragCoord.x/uFilV.x;o=vec4("+e+",uA*"+t.toFixed(2)+"*(1.-smoothstep(34.,84.,y))*smoothstep(uX-150.,uX,x));}"}));return i.frustumCulled=!1,i.renderOrder=50,i}function Vo(){if(!dt)return;let e=ne+ri*2,t=Math.min(devicePixelRatio||1,_t?1.6:2)*vs;Ft.setPixelRatio(t),Ft.setSize(Vt,e,!1),dt.aspect=Vt/e,Ye.uDrift.value=_t?1.75:.95}var jp=0,Ah=0;for(let e of["touchstart","touchend","touchcancel"])addEventListener(e,(t)=>{jp=t.touches.length,Ah=performance.now()},{passive:!0});addEventListener("scroll",()=>{Ah=performance.now()},{passive:!0});var fn=0,_s=2,ea=0,ur=0,$r=[],Dp="",ta="",Fp=!1,Np=new Ue,Ov=He(0,.52,0),Up=He(),hh=new Ne,Jp=new Mt,zo=new xn,Op=He(),vh=mt("header"),Bv=mt("#tilt"),aa=-1e9;function yh(e,t){let n=Math.abs(Si(scrollY)-t);Bv.classList.toggle("off",e>.4),Rv.classList.toggle("off",e>.42);for(let o of Ev){let c=e>o.at-.42&&e<o.to+.42,l=c&&(o.on||!Pn||n<ne*.3);if(l!==o.on)o.on=l,o.el.classList.toggle("on",l),o.el.classList.toggle("past",!l&&e>o.to)}let i=Io(e);Gp.forEach((o,c)=>o.classList.toggle("off",Pn&&!(i===Uo[c][0]&&(n<2.5||Ji.matches||!o.classList.contains("off")&&n<ne*.1))));let s=_t?t>Ee.list.t+24&&t<Dt[1]-24:t>Dt[0]+ne*.92&&t<Dt[1]-20,r=t>pn[0]+ne*.92&&t<ii&&(!_t||Cn);vh.toggleAttribute("data-hide",s||r||t>ii-ne*.55&&t<ii+ne*.14);let a="light";if(a!==Dp)Dp=a,vh.dataset.tone=a}dr.addEventListener("webglcontextlost",()=>{let e=mt("#sound");if(e.getAttribute("aria-pressed")==="true")e.click();Pn=!1,dr.classList.remove("on"),si.classList.add("flat")});function Zp(e){if(requestAnimationFrame(Zp),!Pn||document.hidden){ea=e;return}Th.update();let t=scrollY,n=ji(t),i=Si(t),s=Ji.matches,r=Math.min(.05,(e-ea)/1e3||.016),a=e-ea;if(ea=e,Math.abs(i-fn)>ne*3)fn=i;else{if(Io(n)>=0&&Io(ji(aa))>=0)fn+=i-Si(aa);let h=(i-fn)*(1-Math.exp(-r*8)),d=ne*2.3*r;if(fn+=rn(h,-d,d),Math.abs(i-fn)<.05)fn=i}aa=t;let o=Io(n)>=0;yh(n,s?i:fn);let c=fn;if(s){fn=i,c=kv(i);let h=c.toFixed(0)+"|"+Vt+ne,d=c>Ee.method.t-ne*.3&&c<Ee.solos.b+ne*.2&&Mn.pending(Math.round(fr(c))),p=Fp;if(Fp=d,h===ta&&!Fo&&!d&&!p)return;if(!o&&ta&&h!==ta)dr.animate([{opacity:0},{opacity:1}],{duration:200});ta=h,r=0}if(Do())ur=1;else if(!s)ur=Math.min(1,ur+r/2.2),_s+=r*yi(0,1,ur);Fo=!1;let u=fr(c);if(s)_i=0;else if(Ts?.v!==void 0)_i=Ts.v-u;else if(Ki!==null){if(_i=u+_i+(Ki-u-_i)*(1-Math.exp(-r*9))-u,Math.abs(u-Ki)<.004&&Math.abs(_i)<.004||Math.abs(ji(t)-ys-Ki)>1.3)Ki=null}else _i*=Math.exp(-r*9);if(Lo(c,r),!s)zv(a)}function kv(e){let t=Ee;if(e<t.method.t-ne*.4)return 0;if(e<t.solos.t-ne*.4)return t.method.t+ne*[.05,.95,1.85][rn(Math.round((e-t.method.t)/ne/.9),0,2)];if(e<t.inside.t-ne*.3)return t.solos.t+ne*(.3+Math.round(fr(e)));if(e<pn[0]+ne*.2)return Hn+ne*.35;if(e<pn[1])return e;if(e<t.year.t-ne*.3)return pn[1];if(e<Dt[0]+ne*.1)return t.year.t+ne*(e<t.year.t+ne*1.1?.62:1.5);if(e<Dt[1])return e;return t.end}function zv(e){if(e>120||oa.has("full")||Do())return;if($r.push(e),$r.length<50)return;$r.sort((i,s)=>i-s);let t=$r[30];$r=[];let n=vs;if(t>20.5&&vs>.55)vs=Math.max(.55,vs*.86);if(n!==vs)Vo()}function Bp(e,t){let n=e.material.uniforms,i=vh.hasAttribute("data-hide")?0:1;n.uX.value=_t?Vt-(Cn?290:380):-150,n.uA.value+=(i-n.uA.value)*(t?1-Math.exp(-t*9):1),e.visible=n.uA.value>.01}function Lo(e,t){let n=e>=Hn&&e<ii,i=n?gh:e<Hn?mh:Kp,s=Fv(i,e);Rp.update(t,_s,Do()),Np.copy(Rp.v).multiplyScalar(s.tl*yi(0,1,ur));let r=Np;Ye.uTime.value=_s,Ye.uGlow.value=s.gl,Ye.uExpo.value=s.ex,Ye.uFil.value.set(s.fa<0?Ee.foot:s.fi*ne,s.fa<0&&Cn?-1:ne*(_t?.22:.17),s.fa,_t?Vt*.47:1e5),Ye.uFilV.value.set(Ft.getPixelRatio(),ne+ri*2,ri),Ye.uTilt.value.copy(r),Ye.uSun.value.set(lh.x+r.x*.16,lh.y+r.y*.05,lh.z+r.x*.1).normalize();let a=ne+ri*2,o=2*Math.atan(Math.tan(s.f*Math.PI/360)*a/ne);dt.fov=o*180/Math.PI,dt.quaternion.copy(s.q),dt.position.set(s.x,s.y,s.z);let c=n?.34:s.S>.5?.7:1.5;Op.set(r.x*c,-r.y*c*.45,0).applyQuaternion(s.q),dt.position.add(Op),zo.set(r.y*-.01*c,r.x*.03*(n?1:Math.min(1,c)),r.x*-.018),dt.quaternion.multiply(Jp.setFromEuler(zo)),dt.updateProjectionMatrix();let l=dt.projectionMatrix.elements;if(l[8]-=s.sx,l[9]-=s.sy*ne/a,dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.updateMatrixWorld(),Ft.info.reset(),Ft.clear(),n){if(Rn.un.uCam.value.copy(dt.position),!Rn.un.uTxt.value)Rn.print(mt("#label"));{let u=Rn.un.uTx.value,h=Gp[0].classList.contains("off")?1:0;u.x=t?u.x+(h-u.x)*(1-Math.exp(-t*(h?22:9))):h}Rn.un.uAir.value=1-.75*yi(pn[0]+ne*.2,pn[0]+ne*.7,e)*(1-yi(pn[1]-ne*.1,pn[1]+ne*.4,e)),Rn.place(...ia.lab),Bp(_h,t),Ft.render(sa,dt)}else{let u=rn(fr(e)+_i,-.4,4.4),h=s.S;if(Pn&&u!==Mh)Wp(u);if(Mi.update({t:_s,wake:[s.w0,s.w1,s.w2,s.w3],energy:s.en,tilt:r,bowing:s.bow*(1+.12*Math.sin(_s*.8)),az:ia.long.az},t),Ms.root.visible=e<Hn&&e>Ee.method.t+ne,Mn.low=Cn,Mn.aim(h>.5?1:0),Ms.root.visible)Ms.update(u,yi(.35,1,h),_s,r,t,Do());if(Pn&&(t||Ji.matches))Mn.prepare(rn(Math.round(u),0,4),!jp&&performance.now()-Ah>220&&Math.abs(Si(scrollY)-fn)<2&&Math.abs(u-Math.round(u))<.02,dt);if(Mi.root.visible=!(h>.985),Mi.root.visible)Mn.opening(_s,s.w3,r);if(ni.root.visible=s.fl>.012,ni.un.uT.value=s.fl,ni.root.visible)ni.around(Mi,Mn);ni.un.uMenu.value.set(1-2*(_t||Vt>700?320:255)/Vt,(ne-132)/(ne+ri*2));let d=ni.un.uClear.value,p=1-2*Ee.fb;if(d.set(_t?-.46:0,(1+p)/2,_t?Cn?.62:.56:1.45,(1-p)/2+.06),e>Ee.programme.t-ne*.6)d.w*=1-yi(Ee.programme.t-ne*.6,Ee.programme.t-ne*.1,e);let x=ia.long;if(Xi.root.visible=e>Dt[0]-ne*.4&&e<Dt[1]+ne*.2,Xi.root.visible)Xi.root.position.set(...x.pos),Xi.root.rotation.y=x.az,Xi.un.uR.value.set(x.x,x.y,x.w/2,x.h/2),Xi.un.uPx.value=1/x.pc;if(!_t&&e>Dt[0]+ne*1.08&&e<Dt[1]-ne*1.08)Mi.root.visible=ni.root.visible=ra.visible=!1;else ra.visible=!0;ra.sort(dt.position),Gv(s,r,t),Bp(xh,t),Ft.render(qi,dt)}zp.set({wake:[s.w0,s.w1,s.w2,s.w3],energy:s.en}),window.__i={near:Mn.stops.map((u)=>u.state).join(""),...Ft.info.render,y:e,scale:vs,tilt:[+r.x.toFixed(2),+r.y.toFixed(2)]}}function Gv(e,t,n){let i=dt.aspect,s=ne/(ne+ri*2),r=Math.tan(dt.fov*Math.PI/360),o=1-yi(0,1,e.bt)*(Ji.matches?1:yi(.12,.75,ur)),c=((_t?.8:.66)-e.sx)*r*i,l=(-(_t?.8:.72)-e.sy)*s*r;if(Yi.visible=ko.m.visible=o<.98,!Yi.visible)return;let u=(_t?.95:.8)*r*s/.52*(_t?1:.92);if(zo.set(-.55+t.y*.35,t.x*.25,.62-t.x*.62),hh.compose(He(c+t.x*.05*r,l-o*r*1.1-t.y*.03,-1),Jp.setFromEuler(zo),He(u,u,u)),Yi.matrix.copy(dt.matrixWorld).multiply(hh),Up.copy(Ov).applyMatrix4(hh),Pn)ko.push(Up,dt.matrixWorld,n||.016)}var na=null;addEventListener("pointerdown",(e)=>{na=[e.clientX,e.clientY,scrollY]},{passive:!0});addEventListener("pointerup",(e)=>{if(!na||!Pn||e.target.closest("a,button")||Math.hypot(e.clientX-na[0],e.clientY-na[1])>9||Math.abs(scrollY-na[2])>4||Ji.matches)return;let t=e.clientX/Vt*2-1,n=1-(e.clientY+ri)/(ne+ri*2)*2;zp.hit(Mi.beat(t,n,dt))},{passive:!0});async function Hv(){try{await Ft.compileAsync(sa,dt),await document.fonts.ready,Rn.print(mt("#label"));for(let e of[Rn.un.uF.value,Rn.un.uTxt.value,ni.un.uPg.value])Ft.initTexture(e)}catch{}}var uh=0,dh=0,kp=()=>{ph(),Vo(),Rn?.print(mt("#label"))},Go={"#hero":0,"#method":1,"#solos":4,"#inside":10,"#year":12,"#programme":14,"#list":14,"#contact":16};document.addEventListener("click",(e)=>{let t=e.target.closest?.('a[href^="#"]');if(!t||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||si.classList.contains("flat")||!(t.hash in Go))return;if(e.preventDefault(),history.replaceState(null,"",location.pathname+location.search+t.hash),Th.to(sn[Go[t.hash]]),t.hash==="#list"){let n=mt("#list");n.tabIndex=-1,n.focus({preventScroll:!0})}});async function Vv(){if(ph(),location.hash in Go){let e=()=>scrollTo({top:sn[Go[location.hash]],behavior:"instant"});e();let t=!0;for(let i of["touchstart","wheel","keydown","pointerdown"])addEventListener(i,()=>{t=!1},{once:!0,passive:!0});let n=()=>{if(t)ph(),e()};if(document.fonts.ready.then(n),document.readyState==="complete")setTimeout(n,60);else addEventListener("load",()=>setTimeout(n,60))}yh(ji(scrollY),Si(scrollY)),Wp(fr(Si(scrollY))),uh=Vt,dh=innerHeight,addEventListener("resize",()=>{if(si.clientWidth===uh&&Math.abs(innerHeight-dh)<150&&!_t)return;uh=si.clientWidth,dh=innerHeight,kp()}),new ResizeObserver(()=>{if(Math.abs(Ss(mt("#contact")).b-Ee.foot_)>1)kp()}).observe(document.body),Ji.addEventListener("change",()=>{ta="",Fo=!0}),addEventListener("scroll",()=>{if(!Pn)yh(ji(scrollY),Si(scrollY))},{passive:!0});try{if(await Nv(),si.classList.contains("flat"))return;if(fn=Si(scrollY),aa=scrollY,!oa.has("poster")){for(let e of[()=>Ee.solos.t+ne*.3,()=>Ee.year.t+ne*1.6,()=>Ee.end])if(Lo(e(),.016),await new Promise((t)=>setTimeout(t,40)),si.classList.contains("flat"))return;fn=Si(scrollY),aa=scrollY,Lo(fn,.016)}if(Pn=!0,dr.classList.add("on"),ea=performance.now(),oa.has("poster"))ri=Math.round(ne*.13),Vo(),Lo(0,0),window.__still=dr.toDataURL("image/png");else requestAnimationFrame(Zp),setTimeout(Hv,900)}catch(e){console.warn("still picture only:",e.message),si.classList.add("flat")}}Vv();
