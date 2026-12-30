var pa=(e)=>{let t=globalThis.early?.[e];if(t)delete globalThis.early[e];let n=()=>fetch(e).then((i)=>i.ok?i.arrayBuffer():Promise.reject(Error(`${e} ${i.status}`)));return t?t.catch(n):n()};var Ru="187";var Cu=0,Mc=1,Pu=2;var Ws=1,Iu=2,qs=3,Ui=0,$t=1,_t=2,hs=0,Rr=1,Ha=2,wc=3,Tc=4,Lu=5;var Xs=100,Du=101,Fu=102,Nu=103,Uu=104,Ou=200,ku=201,Bu=202,zu=203,Gu=204,Hu=205,Vu=206,Wu=207,qu=208,Xu=209,Yu=210,ju=211,Ku=212,Ju=213,Zu=214,$u=0,Qu=1,ed=2,Ac=3,td=4,nd=5,id=6,sd=7,rd=0,ad=1,od=2,kn=0,Ec=1,Rc=2,Cc=3,Pc=4,Ic=5,Lc=6,Dc=7;var Cr=301,Ys=302,Va=303,Wa=304,Kn=1e3,Jn=1001,qa=1002,Bn=1003,Xa=1004;var us=1005;var Pt=1006,js=1007;var qt=1008;var Sn=1009,cd=1010,ld=1011,Pr=1012,Fc=1013,Oi=1014,_i=1015,Zn=1016,Nc=1017,Uc=1018,ds=1020,hd=35902,ud=35899,dd=1021,fd=1022,zn=1023,Ks=1026,ki=1027,pd=1028,Oc=1029,fs=1030,kc=1031;var Bc=1033,Ya=33776,ja=33777,Ka=33778,Ja=33779,zc=35840,Gc=35841,Hc=35842,Vc=35843,Wc=36196,qc=37492,Xc=37496,Yc=37488,jc=37489,Za=37490,Kc=37491,Jc=37808,Zc=37809,$c=37810,Qc=37811,el=37812,tl=37813,nl=37814,il=37815,sl=37816,rl=37817,al=37818,ol=37819,cl=37820,ll=37821,hl=36492,ul=36494,dl=36495,fl=36283,pl=36284,$a=36285,ml=36286;var gl=2300,Qa=2301;var bl=0,Ir=1,Js=2;var xl=0,md=1,Rn="",Bi="srgb",Qt="srgb-linear",_l="linear",ht="srgb";var gd=512,bd=513,xd=514,vl=515,_d=516,vd=517,yl=518,Sl=519;var yd=35048;var vi="300 es",Ml=2e3;function _m(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function vm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Gs(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Sd(){let e=Gs("canvas");return e.style.display="block",e}var Hh={},Hs=null;function Er(...e){let t="THREE."+e.shift();if(Hs)Hs("log",t,...e);else console.log(t,...e)}function Md(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ee(...e){e=Md(e);let t="THREE."+e.shift();if(Hs)Hs("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Fe(...e){e=Md(e);let t="THREE."+e.shift();if(Hs)Hs("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function os(...e){let t=e.join(" ");if(t in Hh)return;Hh[t]=!0,Ee(...e)}function wd(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Td={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class $n{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vh=1234567,Tr=Math.PI/180,cs=180/Math.PI;function Qn(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jt[e&255]+Jt[e>>8&255]+Jt[e>>16&255]+Jt[e>>24&255]+"-"+Jt[t&255]+Jt[t>>8&255]+"-"+Jt[t>>16&15|64]+Jt[t>>24&255]+"-"+Jt[n&63|128]+Jt[n>>8&255]+"-"+Jt[n>>16&255]+Jt[n>>24&255]+Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]).toLowerCase()}function Ke(e,t,n){return Math.max(t,Math.min(n,e))}function wl(e,t){return(e%t+t)%t}function ym(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Sm(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Ar(e,t,n){return(1-n)*e+n*t}function Mm(e,t,n,i){return Ar(e,t,1-Math.exp(-n*i))}function wm(e,t=1){return t-Math.abs(wl(e,t*2)-t)}function Tm(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function Am(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Em(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Rm(e,t){return e+Math.random()*(t-e)}function Cm(e){return e*(.5-Math.random())}function Pm(e){if(e!==void 0)Vh=e;let t=Vh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Im(e){return e*Tr}function Lm(e){return e*cs}function Dm(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Fm(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Tl(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Nm(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),c=a(n/2),l=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),p=r((i-t)/2),b=a((i-t)/2);switch(s){case"XYX":e.set(o*h,c*u,c*d,o*l);break;case"YZY":e.set(c*d,o*h,c*u,o*l);break;case"ZXZ":e.set(c*u,c*d,o*h,o*l);break;case"XZX":e.set(o*h,c*b,c*p,o*l);break;case"YXY":e.set(c*p,o*h,c*b,o*l);break;case"ZYZ":e.set(c*b,c*p,o*h,o*l);break;default:Ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function eo(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Al(e,t){if(t.constructor===Float32Array)return e;let n=eo(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function El(e,t){if(t.constructor===Float32Array)return e;let n=eo(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var to={DEG2RAD:Tr,RAD2DEG:cs,generateUUID:Qn,clamp:Ke,euclideanModulo:wl,mapLinear:ym,inverseLerp:Sm,lerp:Ar,damp:Mm,pingpong:wm,smoothstep:Tm,smootherstep:Am,randInt:Em,randFloat:Rm,randFloatSpread:Cm,seededRandom:Pm,degToRad:Im,radToDeg:Lm,isPowerOfTwo:Dm,ceilPowerOfTwo:Fm,floorPowerOfTwo:Tl,setQuaternionFromProperEuler:Nm,normalize:El,denormalize:Al};class Ne{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class wt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],c=n[i+1],l=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],p=s[r+2],b=s[r+3];if(h!==b||o!==u||c!==d||l!==p){let S=o*u+c*d+l*p+h*b;if(S<0)u=-u,d=-d,p=-p,b=-b,S=-S;let m=1-a;if(S<.9995){let f=Math.acos(S),x=Math.sin(f);m=Math.sin(m*f)/x,a=Math.sin(a*f)/x,o=o*m+u*a,c=c*m+d*a,l=l*m+p*a,h=h*m+b*a}else{o=o*m+u*a,c=c*m+d*a,l=l*m+p*a,h=h*m+b*a;let f=1/Math.sqrt(o*o+c*c+l*l+h*h);o*=f,c*=f,l*=f,h*=f}}e[t]=o,e[t+1]=c,e[t+2]=l,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],c=n[i+2],l=n[i+3],h=s[r],u=s[r+1],d=s[r+2],p=s[r+3];return e[t]=a*p+l*h+o*d-c*u,e[t+1]=o*p+l*u+c*h-a*d,e[t+2]=c*p+l*d+a*u-o*h,e[t+3]=l*p-a*h-o*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,c=a(n/2),l=a(i/2),h=a(s/2),u=o(n/2),d=o(i/2),p=o(s/2);switch(r){case"XYZ":this._x=u*l*h+c*d*p,this._y=c*d*h-u*l*p,this._z=c*l*p+u*d*h,this._w=c*l*h-u*d*p;break;case"YXZ":this._x=u*l*h+c*d*p,this._y=c*d*h-u*l*p,this._z=c*l*p-u*d*h,this._w=c*l*h+u*d*p;break;case"ZXY":this._x=u*l*h-c*d*p,this._y=c*d*h+u*l*p,this._z=c*l*p+u*d*h,this._w=c*l*h-u*d*p;break;case"ZYX":this._x=u*l*h-c*d*p,this._y=c*d*h+u*l*p,this._z=c*l*p-u*d*h,this._w=c*l*h+u*d*p;break;case"YZX":this._x=u*l*h+c*d*p,this._y=c*d*h+u*l*p,this._z=c*l*p-u*d*h,this._w=c*l*h-u*d*p;break;case"XZY":this._x=u*l*h-c*d*p,this._y=c*d*h-u*l*p,this._z=c*l*p+u*d*h,this._w=c*l*h+u*d*p;break;default:Ee("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10],u=n+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(l-o)*d,this._y=(s-c)*d,this._z=(r-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(l-o)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(o+l)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(r-i)/d,this._x=(s+c)/d,this._y=(o+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<1e-8)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:c,_w:l}=t;return this._x=n*l+r*a+i*c-s*o,this._y=i*l+r*o+s*a-n*c,this._z=s*l+r*c+n*o-i*a,this._w=r*l-n*a-i*o-s*c,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<.9995){let c=Math.acos(a),l=Math.sin(c);o=Math.sin(o*c)/l,t=Math.sin(t*c)/l,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,c=2*(r*i-a*n),l=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*c+r*h-a*l,this.y=n+o*l+a*c-s*h,this.z=i+o*h+s*l-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $o.copy(this).projectOnVector(e),this.sub($o)}reflect(e){return this.sub($o.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var $o=new G,Wh=new wt;class Oe{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,c){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,c)}set(e,t,n,i,s,r,a,o,c){let l=this.elements;return l[0]=e,l[1]=i,l[2]=a,l[3]=t,l[4]=s,l[5]=o,l[6]=n,l[7]=r,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],c=n[1],l=n[4],h=n[7],u=n[2],d=n[5],p=n[8],b=i[0],S=i[3],m=i[6],f=i[1],x=i[4],y=i[7],_=i[2],T=i[5],E=i[8];return s[0]=r*b+a*f+o*_,s[3]=r*S+a*x+o*T,s[6]=r*m+a*y+o*E,s[1]=c*b+l*f+h*_,s[4]=c*S+l*x+h*T,s[7]=c*m+l*y+h*E,s[2]=u*b+d*f+p*_,s[5]=u*S+d*x+p*T,s[8]=u*m+d*y+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],l=e[8];return t*r*l-t*a*c-n*s*l+n*a*o+i*s*c-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],l=e[8],h=l*r-a*c,u=a*o-l*s,d=c*s-r*o,p=t*h+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=h*b,e[1]=(i*c-l*n)*b,e[2]=(a*n-i*r)*b,e[3]=u*b,e[4]=(l*t-i*o)*b,e[5]=(i*s-a*t)*b,e[6]=d*b,e[7]=(n*o-c*t)*b,e[8]=(r*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),c=Math.sin(s);return this.set(n*o,n*c,-n*(o*r+c*a)+r+e,-i*c,i*o,-i*(-c*r+o*a)+a+t,0,0,1),this}scale(e,t){return os("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qo.makeScale(e,t)),this}rotate(e){return os("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qo.makeRotation(-e)),this}translate(e,t){return os("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qo.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Qo=new Oe,qh=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xh=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Um(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:qh,fromXYZ:Xh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:qh,fromXYZ:Xh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var qe=Um();function xi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function zs(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var As;class Rl{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(As===void 0)As=Gs("canvas");As.width=e.width,As.height=e.height;let i=As.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=As}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=xi(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(xi(t[n]/255)*255);else t[n]=xi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Om=0;class Lr{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(ec(i[r].image));else s.push(ec(i[r]))}else s=ec(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function ec(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Rl.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Ee("Texture: Unable to serialize Texture."),{}}var km=0,tc=new G;class xt extends $n{constructor(e=xt.DEFAULT_IMAGE,t=xt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,c=xt.DEFAULT_ANISOTROPY,l=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Qn(),this.name="",this.source=new Lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ee(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ee(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}xt.DEFAULT_IMAGE=null;xt.DEFAULT_MAPPING=300;xt.DEFAULT_ANISOTROPY=1;class je{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<1e-4)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=.01,a=.1,o=e.elements,c=o[0],l=o[4],h=o[8],u=o[1],d=o[5],p=o[9],b=o[2],S=o[6],m=o[10];if(Math.abs(l-u)<.01&&Math.abs(h-b)<.01&&Math.abs(p-S)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+b)<.1&&Math.abs(p+S)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(d+1)/2,_=(m+1)/2,T=(l+u)/4,E=(h+b)/4,g=(p+S)/4;if(x>y&&x>_)if(x<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(x),i=T/n,s=E/n;else if(y>_)if(y<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(y),n=T/i,s=g/i;else if(_<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(_),n=E/s,i=g/s;return this.set(n,i,s,t),this}let f=Math.sqrt((S-p)*(S-p)+(h-b)*(h-b)+(u-l)*(u-l));if(Math.abs(f)<.001)f=1;return this.x=(S-p)/f,this.y=(h-b)/f,this.z=(u-l)/f,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cl extends $n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new xt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)if(this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0)this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Lr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pn extends Cl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class no extends xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pl extends xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Ue{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,c,l,h,u,d,p,b,S){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,c,l,h,u,d,p,b,S)}set(e,t,n,i,s,r,a,o,c,l,h,u,d,p,b,S){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=o,m[2]=c,m[6]=l,m[10]=h,m[14]=u,m[3]=d,m[7]=p,m[11]=b,m[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ue().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Es.setFromMatrixColumn(e,0).length(),s=1/Es.setFromMatrixColumn(e,1).length(),r=1/Es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),c=Math.sin(i),l=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*l,d=r*h,p=a*l,b=a*h;t[0]=o*l,t[4]=-o*h,t[8]=c,t[1]=d+p*c,t[5]=u-b*c,t[9]=-a*o,t[2]=b-u*c,t[6]=p+d*c,t[10]=r*o}else if(e.order==="YXZ"){let u=o*l,d=o*h,p=c*l,b=c*h;t[0]=u+b*a,t[4]=p*a-d,t[8]=r*c,t[1]=r*h,t[5]=r*l,t[9]=-a,t[2]=d*a-p,t[6]=b+u*a,t[10]=r*o}else if(e.order==="ZXY"){let u=o*l,d=o*h,p=c*l,b=c*h;t[0]=u-b*a,t[4]=-r*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=r*l,t[9]=b-u*a,t[2]=-r*c,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let u=r*l,d=r*h,p=a*l,b=a*h;t[0]=o*l,t[4]=p*c-d,t[8]=u*c+b,t[1]=o*h,t[5]=b*c+u,t[9]=d*c-p,t[2]=-c,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let u=r*o,d=r*c,p=a*o,b=a*c;t[0]=o*l,t[4]=b-u*h,t[8]=p*h+d,t[1]=h,t[5]=r*l,t[9]=-a*l,t[2]=-c*l,t[6]=d*h+p,t[10]=u-b*h}else if(e.order==="XZY"){let u=r*o,d=r*c,p=a*o,b=a*c;t[0]=o*l,t[4]=-h,t[8]=c*l,t[1]=u*h+b,t[5]=r*l,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*l,t[10]=b*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bm,e,zm)}lookAt(e,t,n){let i=this.elements;if(_n.subVectors(e,t),_n.lengthSq()===0)_n.z=1;if(_n.normalize(),Pi.crossVectors(n,_n),Pi.lengthSq()===0){if(Math.abs(n.z)===1)_n.x+=1e-4;else _n.z+=1e-4;_n.normalize(),Pi.crossVectors(n,_n)}return Pi.normalize(),ma.crossVectors(_n,Pi),i[0]=Pi.x,i[4]=ma.x,i[8]=_n.x,i[1]=Pi.y,i[5]=ma.y,i[9]=_n.y,i[2]=Pi.z,i[6]=ma.z,i[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],c=n[12],l=n[1],h=n[5],u=n[9],d=n[13],p=n[2],b=n[6],S=n[10],m=n[14],f=n[3],x=n[7],y=n[11],_=n[15],T=i[0],E=i[4],g=i[8],v=i[12],A=i[1],L=i[5],R=i[9],I=i[13],O=i[2],C=i[6],F=i[10],k=i[14],D=i[3],X=i[7],z=i[11],J=i[15];return s[0]=r*T+a*A+o*O+c*D,s[4]=r*E+a*L+o*C+c*X,s[8]=r*g+a*R+o*F+c*z,s[12]=r*v+a*I+o*k+c*J,s[1]=l*T+h*A+u*O+d*D,s[5]=l*E+h*L+u*C+d*X,s[9]=l*g+h*R+u*F+d*z,s[13]=l*v+h*I+u*k+d*J,s[2]=p*T+b*A+S*O+m*D,s[6]=p*E+b*L+S*C+m*X,s[10]=p*g+b*R+S*F+m*z,s[14]=p*v+b*I+S*k+m*J,s[3]=f*T+x*A+y*O+_*D,s[7]=f*E+x*L+y*C+_*X,s[11]=f*g+x*R+y*F+_*z,s[15]=f*v+x*I+y*k+_*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],c=e[13],l=e[2],h=e[6],u=e[10],d=e[14],p=e[3],b=e[7],S=e[11],m=e[15],f=o*d-c*u,x=a*d-c*h,y=a*u-o*h,_=r*d-c*l,T=r*u-o*l,E=r*h-a*l;return t*(b*f-S*x+m*y)-n*(p*f-S*_+m*T)+i*(p*x-b*_+m*E)-s*(p*y-b*T+S*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],c=e[6],l=e[10];return t*(r*l-a*c)-n*(s*l-a*o)+i*(s*c-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],l=e[8],h=e[9],u=e[10],d=e[11],p=e[12],b=e[13],S=e[14],m=e[15],f=t*a-n*r,x=t*o-i*r,y=t*c-s*r,_=n*o-i*a,T=n*c-s*a,E=i*c-s*o,g=l*b-h*p,v=l*S-u*p,A=l*m-d*p,L=h*S-u*b,R=h*m-d*b,I=u*m-d*S,O=f*I-x*R+y*L+_*A-T*v+E*g;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/O;return e[0]=(a*I-o*R+c*L)*C,e[1]=(i*R-n*I-s*L)*C,e[2]=(b*E-S*T+m*_)*C,e[3]=(u*T-h*E-d*_)*C,e[4]=(o*A-r*I-c*v)*C,e[5]=(t*I-i*A+s*v)*C,e[6]=(S*y-p*E-m*x)*C,e[7]=(l*E-u*y+d*x)*C,e[8]=(r*R-a*A+c*g)*C,e[9]=(n*A-t*R-s*g)*C,e[10]=(p*T-b*y+m*f)*C,e[11]=(h*y-l*T-d*f)*C,e[12]=(a*v-r*L-o*g)*C,e[13]=(t*L-n*v+i*g)*C,e[14]=(b*x-p*_-S*f)*C,e[15]=(l*_-h*x+u*f)*C,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,c=s*r,l=s*a;return this.set(c*r+n,c*a-i*o,c*o+i*a,0,c*a+i*o,l*a+n,l*o-i*r,0,c*o-i*a,l*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,c=s+s,l=r+r,h=a+a,u=s*c,d=s*l,p=s*h,b=r*l,S=r*h,m=a*h,f=o*c,x=o*l,y=o*h,{x:_,y:T,z:E}=n;return i[0]=(1-(b+m))*_,i[1]=(d+y)*_,i[2]=(p-x)*_,i[3]=0,i[4]=(d-y)*T,i[5]=(1-(u+m))*T,i[6]=(S+f)*T,i[7]=0,i[8]=(p+x)*E,i[9]=(S-f)*E,i[10]=(1-(u+b))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Es.set(i[0],i[1],i[2]).length(),a=Es.set(i[4],i[5],i[6]).length(),o=Es.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Nn.copy(this);let c=1/r,l=1/a,h=1/o;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=l,Nn.elements[5]*=l,Nn.elements[6]*=l,Nn.elements[8]*=h,Nn.elements[9]*=h,Nn.elements[10]*=h,t.setFromRotationMatrix(Nn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2e3,o=!1){let c=this.elements,l=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,b;if(o)p=s/(r-s),b=r*s/(r-s);else if(a===2e3)p=-(r+s)/(r-s),b=-2*r*s/(r-s);else if(a===2001)p=-r/(r-s),b=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2e3,o=!1){let c=this.elements,l=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),p,b;if(o)p=1/(r-s),b=r/(r-s);else if(a===2e3)p=-2/(r-s),b=-(r+s)/(r-s);else if(a===2001)p=-1/(r-s),b=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Es=new G,Nn=new Ue,Bm=new G(0,0,0),zm=new G(1,1,1),Pi=new G,ma=new G,_n=new G,Yh=new Ue,jh=new wt;class yn{constructor(e=0,t=0,n=0,i=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],c=i[5],l=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-l,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,c),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Ke(l,-1,1)),Math.abs(l)<.9999999)this._y=Math.atan2(a,d),this._z=Math.atan2(o,c);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,c);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,c);break;case"YZX":if(this._z=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,d);break;case"XZY":if(this._z=Math.asin(-Ke(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(u,c),this._y=Math.atan2(a,s);else this._x=Math.atan2(-l,d),this._y=0;break;default:Ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Yh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jh.setFromEuler(this),this.setFromQuaternion(jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class io{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Gm=0,Kh=new G,Rs=new wt,di=new Ue,ga=new G,gr=new G,Hm=new G,Vm=new wt,Jh=new G(1,0,0),Zh=new G(0,1,0),$h=new G(0,0,1),Qh={type:"added"},Wm={type:"removed"},Cs={type:"childadded",child:null},nc={type:"childremoved",child:null};class mt extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mt.DEFAULT_UP.clone();let e=new G,t=new yn,n=new wt,i=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Oe}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(Jh,e)}rotateY(e){return this.rotateOnAxis(Zh,e)}rotateZ(e){return this.rotateOnAxis($h,e)}translateOnAxis(e,t){return Kh.copy(e).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jh,e)}translateY(e){return this.translateOnAxis(Zh,e)}translateZ(e){return this.translateOnAxis($h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)ga.copy(e);else ga.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)di.lookAt(gr,ga,this.up);else di.lookAt(ga,gr,this.up);if(this.quaternion.setFromRotationMatrix(di),i)di.extractRotation(i.matrixWorld),Rs.setFromRotationMatrix(di),this.quaternion.premultiply(Rs.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Fe("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qh),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null;else Fe("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wm),nc.child=e,this.dispatchEvent(nc),nc.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld);return e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qh),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,Hm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Vm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null)i.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let c=0,l=o.length;c<l;c++){let h=o[c];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,c=this.material.length;o<c;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),c=r(e.textures),l=r(e.images),h=r(e.shapes),u=r(e.skeletons),d=r(e.animations),p=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(c.length>0)n.textures=c;if(l.length>0)n.images=l;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(p.length>0)n.nodes=p}return n.object=i,n;function r(a){let o=[];for(let c in a){let l=a[c];delete l.metadata,o.push(l)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}mt.DEFAULT_UP=new G(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Dt extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}var qm={type:"move"};class Dr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let b of e.hand.values()){let S=t.getJointPose(b,n),m=this._getHandJoint(c,b);if(S!==null)m.matrix.fromArray(S.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=S.radius;m.visible=S!==null}let l=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=l.position.distanceTo(h.position),d=.02,p=.005;if(c.inputState.pinching&&u>d+p)c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!c.inputState.pinching&&u<=d-p)c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(qm)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(c!==null)c.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},ba={h:0,s:0,l:0};function ic(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return e+(t-e)*6*n;if(n<.5)return t;if(n<.6666666666666666)return e+(t-e)*6*(.6666666666666666-n);return e}class Ie{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=qe.workingColorSpace){if(e=wl(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=ic(r,s,e+.3333333333333333),this.g=ic(r,s,e),this.b=ic(r,s,e-.3333333333333333)}return qe.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Ee("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ee("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Ee("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Ad[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Ee("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return qe.workingToColorSpace(Zt.copy(this),e),Math.round(Ke(Zt.r*255,0,255))*65536+Math.round(Ke(Zt.g*255,0,255))*256+Math.round(Ke(Zt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Zt.copy(this),t);let{r:n,g:i,b:s}=Zt,r=Math.max(n,i,s),a=Math.min(n,i,s),o,c,l=(a+r)/2;if(a===r)o=0,c=0;else{let h=r-a;switch(c=l<=.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=c,e.l=l,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e="srgb"){qe.workingToColorSpace(Zt.copy(this),e);let{r:t,g:n,b:i}=Zt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(ba);let n=Ar(Ii.h,ba.h,t),i=Ar(Ii.s,ba.s,t),s=Ar(Ii.l,ba.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Zt=new Ie;Ie.NAMES=Ad;class ps extends mt{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Un=new G,fi=new G,sc=new G,pi=new G,Ps=new G,Is=new G,eu=new G,rc=new G,ac=new G,oc=new G,cc=new je,lc=new je,hc=new je;class En{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Un.subVectors(e,t),i.cross(Un);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Un.subVectors(i,t),fi.subVectors(n,t),sc.subVectors(e,t);let r=Un.dot(Un),a=Un.dot(fi),o=Un.dot(sc),c=fi.dot(fi),l=fi.dot(sc),h=r*c-a*a;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(c*o-a*l)*u,p=(r*l-a*o)*u;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,pi)===null)return!1;return pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,pi)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,pi.x),o.addScaledVector(r,pi.y),o.addScaledVector(a,pi.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return cc.setScalar(0),lc.setScalar(0),hc.setScalar(0),cc.fromBufferAttribute(e,t),lc.fromBufferAttribute(e,n),hc.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(cc,s.x),r.addScaledVector(lc,s.y),r.addScaledVector(hc,s.z),r}static isFrontFacing(e,t,n,i){return Un.subVectors(n,t),fi.subVectors(e,t),Un.cross(fi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Un.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return En.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return En.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return En.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return En.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return En.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Ps.subVectors(i,n),Is.subVectors(s,n),rc.subVectors(e,n);let o=Ps.dot(rc),c=Is.dot(rc);if(o<=0&&c<=0)return t.copy(n);ac.subVectors(e,i);let l=Ps.dot(ac),h=Is.dot(ac);if(l>=0&&h<=l)return t.copy(i);let u=o*h-l*c;if(u<=0&&o>=0&&l<=0&&o-l>0)return r=o/(o-l),t.copy(n).addScaledVector(Ps,r);oc.subVectors(e,s);let d=Ps.dot(oc),p=Is.dot(oc);if(p>=0&&d<=p)return t.copy(s);let b=d*c-o*p;if(b<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Is,a);let S=l*p-d*h;if(S<=0&&h-l>=0&&d-p>=0)return eu.subVectors(s,i),a=(h-l)/(h-l+(d-p)),t.copy(i).addScaledVector(eu,a);let m=1/(S+b+u);return r=b*m,a=u*m,t.copy(n).addScaledVector(Ps,r).addScaledVector(Is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Mn{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,On);else On.fromBufferAttribute(s,r);On.applyMatrix4(e.matrixWorld),this.expandByPoint(On)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();xa.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();xa.copy(n.boundingBox)}xa.applyMatrix4(e.matrixWorld),this.union(xa)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(br),_a.subVectors(this.max,br),Ls.subVectors(e.a,br),Ds.subVectors(e.b,br),Fs.subVectors(e.c,br),Li.subVectors(Ds,Ls),Di.subVectors(Fs,Ds),is.subVectors(Ls,Fs);let t=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-is.z,is.y,Li.z,0,-Li.x,Di.z,0,-Di.x,is.z,0,-is.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-is.y,is.x,0];if(!uc(t,Ls,Ds,Fs,_a))return!1;if(t=[1,0,0,0,1,0,0,0,1],!uc(t,Ls,Ds,Fs,_a))return!1;return va.crossVectors(Li,Di),t=[va.x,va.y,va.z],uc(t,Ls,Ds,Fs,_a)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(On).length()*.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var mi=[new G,new G,new G,new G,new G,new G,new G,new G],On=new G,xa=new Mn,Ls=new G,Ds=new G,Fs=new G,Li=new G,Di=new G,is=new G,br=new G,_a=new G,va=new G,ss=new G;function uc(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){ss.fromArray(e,r);let o=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),c=t.dot(ss),l=n.dot(ss),h=i.dot(ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ct=new G,ya=new Ne,Xm=0;class yt extends $n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?eo(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Al(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):El(e,this.array)}}class so extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ro extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Ym=new Mn,xr=new G,dc=new G;class on{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Ym.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);let t=xr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(xr,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(dc)),this.expandByPoint(xr.copy(e.center).sub(dc));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var jm=0,An=new Ue,fc=new mt,Ns=new G,vn=new Mn,_r=new Mn,Bt=new G;class St extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new(_m(e)?ro:so)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Oe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return fc.lookAt(e),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Mn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(vn.setFromBufferAttribute(s),this.morphTargetsRelative)Bt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Bt);else this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new on;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(_r.setFromBufferAttribute(a),this.morphTargetsRelative)Bt.addVectors(vn.min,_r.min),vn.expandByPoint(Bt),Bt.addVectors(vn.max,_r.max),vn.expandByPoint(Bt);else vn.expandByPoint(_r.min),vn.expandByPoint(_r.max)}vn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Bt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Bt));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++){if(Bt.fromBufferAttribute(a,c),o)Ns.fromBufferAttribute(e,c),Bt.add(Ns);i=Math.max(i,n.distanceToSquared(Bt))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],c=new Uint8Array(n.count);for(let v=0;v<n.count;v++)a[v]=new G,o[v]=new G;let l=new G,h=new G,u=new G,d=new Ne,p=new Ne,b=new Ne,S=new G,m=new G;function f(v,A,L){c[v]=c[A]=c[L]=1,l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,L),d.fromBufferAttribute(s,v),p.fromBufferAttribute(s,A),b.fromBufferAttribute(s,L),h.sub(l),u.sub(l),p.sub(d),b.sub(d);let R=1/(p.x*b.y-b.x*p.y);if(!isFinite(R))return;S.copy(h).multiplyScalar(b.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-b.x).multiplyScalar(R),a[v].add(S),a[A].add(S),a[L].add(S),o[v].add(m),o[A].add(m),o[L].add(m)}let x=this.groups;if(x.length===0)x=[{start:0,count:e.count}];for(let v=0,A=x.length;v<A;++v){let L=x[v],{start:R,count:I}=L;for(let O=R,C=R+I;O<C;O+=3)f(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new G,_=new G,T=new G,E=new G;function g(v){T.fromBufferAttribute(i,v),E.copy(T);let A=a[v];y.copy(A),y.sub(T.multiplyScalar(T.dot(A))).normalize(),_.crossVectors(E,A);let R=_.dot(o[v])<0?-1:1;r.setXYZW(v,y.x,y.y,y.z,R)}for(let v=0,A=n.count;v<A;++v)if(c[v])g(v);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new G,s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,h=new G;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),b=e.getX(u+1),S=e.getX(u+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,S),l.subVectors(r,s),h.subVectors(i,s),l.cross(h),a.fromBufferAttribute(n,p),o.fromBufferAttribute(n,b),c.fromBufferAttribute(n,S),a.add(l),o.add(l),c.add(l),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),l.subVectors(r,s),h.subVectors(i,s),l.cross(h),n.setXYZ(u+0,l.x,l.y,l.z),n.setXYZ(u+1,l.x,l.y,l.z),n.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,o){let{array:c,itemSize:l,normalized:h}=a,u=new c.constructor(o.length*l),d=0,p=0;for(let b=0,S=o.length;b<S;b++){if(a.isInterleavedBufferAttribute)d=o[b]*a.data.stride+a.offset;else d=o[b]*l;for(let m=0;m<l;m++)u[p++]=c[d++]}return new yt(u,l,h)}if(this.index===null)return Ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new St,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],c=e(o,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let o=[],c=s[a];for(let l=0,h=c.length;l<h;l++){let u=c[l],d=e(u,n);o.push(d)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)if(o[c]!==void 0)e[c]=o[c];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],l=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];l.push(d.toJSON(e.data))}if(l.length>0)i[o]=l,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(t))}let s=e.morphAttributes;for(let c in s){let l=[],h=s[c];for(let u=0,d=h.length;u<d;u++)l.push(h[u].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,l=r.length;c<l;c++){let h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=tu(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=this.array.slice(0).buffer;let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=tu(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function tu(e){if(e.buffer._uuid===void 0)e.buffer._uuid=Qn();if(e.byteOffset===0&&e.byteLength===e.buffer.byteLength)return e.buffer._uuid;return e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var rn=new G;class ei{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?eo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];if(this.normalized)t=this._denormalize(t);return t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];if(this.normalized)t=this._denormalize(t);return t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];if(this.normalized)t=this._denormalize(t);return t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];if(this.normalized)t=this._denormalize(t);return t}setXY(e,t,n){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Er("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.clone(e);return new ei(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(e){if(e===void 0){Er("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Al(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):El(e,this.data.array)}}var pc=new G,Km=new G,Jm=new Oe;class Yn{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=pc.subVectors(n,t).cross(Km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(pc),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jm.getNormalMatrix(e),i=this.coplanarPoint(pc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Zm=0;class mn extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Ee(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ee(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Ie().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Yn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Ne().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var gi=new G,mc=new G,Sa=new G,Ma=new G;class Zs{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){mc.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),Ma.copy(this.origin).sub(mc);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Sa),a=Ma.dot(this.direction),o=-Ma.dot(Sa),c=Ma.lengthSq(),l=Math.abs(1-r*r),h,u,d,p;if(l>0)if(h=r*o-a,u=r*a-o,p=s*l,h>=0)if(u>=-p)if(u<=p){let b=1/l;h*=b,u*=b,d=h*(h+r*u+2*a)+u*(r*h+u+2*o)+c}else u=s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+c;else u=-s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+c;else if(u<=-p)h=Math.max(0,-(-r*s+a)),u=h>0?-s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+c;else if(u<=p)h=0,u=Math.min(Math.max(-s,-o),s),d=u*(u+2*o)+c;else h=Math.max(0,-(r*s+a)),u=h>0?s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+c;else u=r>0?-s:s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+c;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(mc).addScaledVector(Sa,u);return d}intersectSphere(e,t){if(e.radius<0)return null;gi.subVectors(e.center,this.origin);let n=gi.dot(this.direction),i=gi.dot(gi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(c>=0)n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c;else n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c;if(l>=0)s=(e.min.y-u.y)*l,r=(e.max.y-u.y)*l;else s=(e.max.y-u.y)*l,r=(e.min.y-u.y)*l;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-u.z)*h,o=(e.max.z-u.z)*h;else a=(e.max.z-u.z)*h,o=(e.min.z-u.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:c,z:l}=a,h=e.x-r.x,u=e.y-r.y,d=e.z-r.z,p=t.x-r.x,b=t.y-r.y,S=t.z-r.z,m=n.x-r.x,f=n.y-r.y,x=n.z-r.z,y=Math.abs(o),_=Math.abs(c),T=Math.abs(l),E,g,v,A,L,R,I,O,C,F,k,D;if(y>=_&&y>=T)if(v=o,R=h,C=p,D=m,o>=0)E=c,g=l,A=u,L=d,I=b,O=S,F=f,k=x;else E=l,g=c,A=d,L=u,I=S,O=b,F=x,k=f;else if(_>=T)if(v=c,R=u,C=b,D=f,c>=0)E=l,g=o,A=d,L=h,I=S,O=p,F=x,k=m;else E=o,g=l,A=h,L=d,I=p,O=S,F=m,k=x;else if(v=l,R=d,C=S,D=x,l>=0)E=o,g=c,A=h,L=u,I=p,O=b,F=m,k=f;else E=c,g=o,A=u,L=h,I=b,O=p,F=f,k=m;if(v===0)return null;let X=E/v,z=g/v,J=1/v,ee=A-X*R,fe=L-z*R,j=I-X*C,ie=O-z*C,_e=F-X*D,Re=k-z*D,Le=_e*ie-Re*j,Me=ee*Re-fe*_e,st=j*fe-ie*ee;if(i){if(Le<0||Me<0||st<0)return null}else if((Le<0||Me<0||st<0)&&(Le>0||Me>0||st>0))return null;let Ye=Le+Me+st;if(Ye===0)return null;let He=J*(Le*R+Me*C+st*D);if(Ye>0?He<0:He>0)return null;return this.at(He/Ye,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gn extends mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var nu=new Ue,rs=new Zs,wa=new on,iu=new G,Ta=new G,Aa=new G,Ea=new G,gc=new G,Ra=new G,su=new G,Ca=new G;class tt extends mt{constructor(e=new St,t=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Ra.set(0,0,0);for(let o=0,c=s.length;o<c;o++){let l=a[o],h=s[o];if(l===0)continue;if(gc.fromBufferAttribute(h,e),r)Ra.addScaledVector(gc,l);else Ra.addScaledVector(gc.sub(t),l)}t.add(Ra)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(wa.copy(n.boundingSphere),wa.applyMatrix4(s),rs.copy(e.ray).recast(e.near),wa.containsPoint(rs.origin)===!1){if(rs.intersectSphere(wa,iu)===null)return;if(rs.origin.distanceToSquared(iu)>(e.far-e.near)**2)return}if(nu.copy(s).invert(),rs.copy(e.ray).applyMatrix4(nu),n.boundingBox!==null){if(rs.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,rs)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(a!==null)if(Array.isArray(r))for(let p=0,b=u.length;p<b;p++){let S=u[p],m=r[S.materialIndex],f=Math.max(S.start,d.start),x=Math.min(a.count,Math.min(S.start+S.count,d.start+d.count));for(let y=f,_=x;y<_;y+=3){let T=a.getX(y),E=a.getX(y+1),g=a.getX(y+2);if(i=Pa(this,m,e,n,c,l,h,T,E,g),i)i.faceIndex=Math.floor(y/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let p=Math.max(0,d.start),b=Math.min(a.count,d.start+d.count);for(let S=p,m=b;S<m;S+=3){let f=a.getX(S),x=a.getX(S+1),y=a.getX(S+2);if(i=Pa(this,r,e,n,c,l,h,f,x,y),i)i.faceIndex=Math.floor(S/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let p=0,b=u.length;p<b;p++){let S=u[p],m=r[S.materialIndex],f=Math.max(S.start,d.start),x=Math.min(o.count,Math.min(S.start+S.count,d.start+d.count));for(let y=f,_=x;y<_;y+=3){let T=y,E=y+1,g=y+2;if(i=Pa(this,m,e,n,c,l,h,T,E,g),i)i.faceIndex=Math.floor(y/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let p=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let S=p,m=b;S<m;S+=3){let f=S,x=S+1,y=S+2;if(i=Pa(this,r,e,n,c,l,h,f,x,y),i)i.faceIndex=Math.floor(S/3),t.push(i)}}}}function $m(e,t,n,i,s,r,a,o){let c;if(t.side===1)c=i.intersectTriangle(a,r,s,!0,o);else c=i.intersectTriangle(s,r,a,t.side===0,o);if(c===null)return null;Ca.copy(o),Ca.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ca);if(l<n.near||l>n.far)return null;return{distance:l,point:Ca.clone(),object:e}}function Pa(e,t,n,i,s,r,a,o,c,l){e.getVertexPosition(o,Ta),e.getVertexPosition(c,Aa),e.getVertexPosition(l,Ea);let h=$m(e,t,n,i,Ta,Aa,Ea,su);if(h){let u=new G;if(En.getBarycoord(su,Ta,Aa,Ea,u),s)h.uv=En.getInterpolatedAttribute(s,o,c,l,u,new Ne);if(r)h.uv1=En.getInterpolatedAttribute(r,o,c,l,u,new Ne);if(a){if(h.normal=En.getInterpolatedAttribute(a,o,c,l,u,new G),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a:o,b:c,c:l,normal:new G,materialIndex:0};En.getNormal(Ta,Aa,Ea,d.normal),h.face=d,h.barycoord=u}return h}var vr=new je,ru=new je,au=new je,Qm=new je,ou=new Ue,Ia=new G,bc=new on,cu=new Ue,xc=new Zs;class ao extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;if(this.boundingBox===null)this.boundingBox=new Mn;this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ia),this.boundingBox.expandByPoint(Ia)}computeBoundingSphere(){let e=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new on;this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ia),this.boundingSphere.expandByPoint(Ia)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;if(n===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(bc.copy(this.boundingSphere),bc.applyMatrix4(i),e.ray.intersectsSphere(bc)===!1)return;if(cu.copy(i).invert(),xc.copy(e.ray).applyMatrix4(cu),this.boundingBox!==null){if(xc.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(e,t,xc)}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){if(this.skeleton=e,t===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld;this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new je,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();if(s!==1/0)e.multiplyScalar(s);else e.set(1,0,0,0);t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else Ee("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;if(ru.fromBufferAttribute(i.attributes.skinIndex,e),au.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4)vr.copy(t),t.set(0,0,0,0);else vr.set(t.x,t.y,t.z,1),t.set(0,0,0);vr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let r=au.getComponent(s);if(r!==0){let a=ru.getComponent(s);ou.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Qm.copy(vr).applyMatrix4(ou),r)}}if(t.isVector4)t.w=vr.w;return t.applyMatrix4(this.bindMatrixInverse)}}class Fr extends mt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Nr extends xt{constructor(e=null,t=1,n=1,i,s,r,a,o,c=1003,l=1003,h,u){super(null,r,a,o,c,l,i,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var lu=new Ue,eg=new Ue;class Ur{constructor(e=[],t=[]){this.uuid=Qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ee("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ue;if(this.bones[e])n.copy(this.bones[e].matrixWorld).invert();this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];if(n)n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];if(n){if(n.parent&&n.parent.isBone)n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld);else n.matrix.copy(n.matrixWorld);n.matrix.decompose(n.position,n.quaternion,n.scale)}}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let a=e[s]?e[s].matrixWorld:eg;lu.multiplyMatrices(a,t[s]),lu.toArray(n,s*16)}if(i!==null)i.needsUpdate=!0}clone(){return new Ur(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Nr(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],r=t[s];if(r===void 0)Ee("Skeleton: No bone found with UUID:",s),r=new Fr;this.bones.push(r),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let r=t[i];e.bones.push(r.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}}class an extends yt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Us=new Ue,hu=new Ue,La=[],uu=new Mn,tg=new Ue,yr=new tt,Sr=new on;class Or extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new an(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,tg)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Mn;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),uu.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(uu)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new on;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),Sr.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),e.ray.intersectsSphere(Sr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Us),hu.multiplyMatrices(n,Us),yr.matrixWorld=hu,yr.raycast(e,La);for(let r=0,a=La.length;r<a;r++){let o=La[r];o.instanceId=s,o.object=this,t.push(o)}La.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new an(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Nr(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var as=new on,ng=new Ne(.5,.5),Da=new G;class ls{constructor(e=new Yn,t=new Yn,n=new Yn,i=new Yn,s=new Yn,r=new Yn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],b=s[9],S=s[10],m=s[11],f=s[12],x=s[13],y=s[14],_=s[15];if(i[0].setComponents(c-r,d-l,m-p,_-f).normalize(),i[1].setComponents(c+r,d+l,m+p,_+f).normalize(),i[2].setComponents(c+a,d+h,m+b,_+x).normalize(),i[3].setComponents(c-a,d-h,m-b,_-x).normalize(),n)i[4].setComponents(o,u,S,y).normalize(),i[5].setComponents(c-o,d-u,m-S,_-y).normalize();else if(i[4].setComponents(c-o,d-u,m-S,_-y).normalize(),t===2e3)i[5].setComponents(c+o,d+u,m+S,_+y).normalize();else if(t===2001)i[5].setComponents(o,u,S,y).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);let t=ng.distanceTo(e.center);return as.radius=.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Da.x=i.normal.x>0?e.max.x:e.min.x,Da.y=i.normal.y>0?e.max.y:e.min.y,Da.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var du=new Ue;class oo{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(du.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new ls;n[i].setFromProjectionMatrix(du,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new ls;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new oo().copy(this)}}class kr extends mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var za=new G,Ga=new G,fu=new Ue,Mr=new Zs,Fa=new on,_c=new G,pu=new G;class $s extends mt{constructor(e=new St,t=new kr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)za.fromBufferAttribute(t,i-1),Ga.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=za.distanceTo(Ga);e.setAttribute("lineDistance",new rt(n,1))}else Ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Fa.copy(n.boundingSphere),Fa.applyMatrix4(i),Fa.radius+=s,e.ray.intersectsSphere(Fa)===!1)return;fu.copy(i).invert(),Mr.copy(e.ray).applyMatrix4(fu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),p=Math.min(l.count,r.start+r.count);for(let b=d,S=p-1;b<S;b+=c){let m=l.getX(b),f=l.getX(b+1),x=Na(this,e,Mr,o,m,f,b);if(x)t.push(x)}if(this.isLineLoop){let b=l.getX(p-1),S=l.getX(d),m=Na(this,e,Mr,o,b,S,p-1);if(m)t.push(m)}}else{let d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let b=d,S=p-1;b<S;b+=c){let m=Na(this,e,Mr,o,b,b+1,b);if(m)t.push(m)}if(this.isLineLoop){let b=Na(this,e,Mr,o,p-1,d,p-1);if(b)t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Na(e,t,n,i,s,r,a){let o=e.geometry.attributes.position;if(za.fromBufferAttribute(o,s),Ga.fromBufferAttribute(o,r),n.distanceSqToSegment(za,Ga,_c,pu)>i)return;_c.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(_c);if(l<t.near||l>t.far)return;return{distance:l,point:pu.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var mu=new G,gu=new G;class co extends $s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)mu.fromBufferAttribute(t,i),gu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+mu.distanceTo(gu);e.setAttribute("lineDistance",new rt(n,1))}else Ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class lo extends $s{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Br extends mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var bu=new Ue,Sc=new Zs,Ua=new on,Oa=new G;class ho extends mt{constructor(e=new St,t=new Br){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ua.copy(n.boundingSphere),Ua.applyMatrix4(i),Ua.radius+=s,e.ray.intersectsSphere(Ua)===!1)return;bu.copy(i).invert(),Sc.copy(e.ray).applyMatrix4(bu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,c=n.index,h=n.attributes.position;if(c!==null){let u=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let p=u,b=d;p<b;p++){let S=c.getX(p);Oa.fromBufferAttribute(h,S),xu(Oa,S,o,i,e,t,this)}}else{let u=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let p=u,b=d;p<b;p++)Oa.fromBufferAttribute(h,p),xu(Oa,p,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function xu(e,t,n,i,s,r,a){let o=Sc.distanceSqToPoint(e);if(o<n){let c=new G;Sc.closestPointToPoint(e,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class uo extends xt{constructor(e=[],t=301,n,i,s,r,a,o,c,l){super(e,t,n,i,s,r,a,o,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Qs extends xt{constructor(e,t,n,i,s,r,a,o,c){super(e,t,n,i,s,r,a,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zi extends xt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,c,l=1026,h=1){if(l!==1026&&l!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,i,s,r,a,o,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class fo extends zi{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,c=1026){let l={width:e,height:e,depth:1},h=[l,l,l,l,l,l];super(e,e,t,n,i,s,r,a,o,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class po extends xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class er extends St{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],c=[],l=[],h=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,r,s,0),p("z","y","x",1,-1,n,t,-e,r,s,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(h,2));function p(b,S,m,f,x,y,_,T,E,g,v){let A=y/E,L=_/g,R=y/2,I=_/2,O=T/2,C=E+1,F=g+1,k=0,D=0,X=new G;for(let z=0;z<F;z++){let J=z*L-I;for(let ee=0;ee<C;ee++){let fe=ee*A-R;X[b]=fe*f,X[S]=J*x,X[m]=O,c.push(X.x,X.y,X.z),X[b]=0,X[S]=0,X[m]=T>0?1:-1,l.push(X.x,X.y,X.z),h.push(ee/E),h.push(1-z/g),k+=1}}for(let z=0;z<g;z++)for(let J=0;J<E;J++){let ee=u+J+C*z,fe=u+J+C*(z+1),j=u+(J+1)+C*(z+1),ie=u+(J+1)+C*z;o.push(ee,fe,ie),o.push(fe,j,ie),D+=6}a.addGroup(d,D,v),d+=D,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new er(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class mo extends St{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],c=new G,l=new Ne;r.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){let d=n+h/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),r.push(c.x,c.y,c.z),a.push(0,0,1),l.x=(r[u]/e+1)/2,l.y=(r[u+1]/e+1)/2,o.push(l.x,l.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class go extends St{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let c=this;i=Math.floor(i),s=Math.floor(s);let l=[],h=[],u=[],d=[],p=0,b=[],S=n/2,m=0;if(f(),r===!1){if(e>0)x(!0);if(t>0)x(!1)}this.setIndex(l),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(d,2));function f(){let y=new G,_=new G,T=0,E=(t-e)/n;for(let g=0;g<=s;g++){let v=[],A=g/s,L=A*(t-e)+e;for(let R=0;R<=i;R++){let I=R/i,O=I*o+a,C=Math.sin(O),F=Math.cos(O);_.x=L*C,_.y=-A*n+S,_.z=L*F,h.push(_.x,_.y,_.z),y.set(C,E,F).normalize(),u.push(y.x,y.y,y.z),d.push(I,1-A),v.push(p++)}b.push(v)}for(let g=0;g<i;g++)for(let v=0;v<s;v++){let A=b[v][g],L=b[v+1][g],R=b[v+1][g+1],I=b[v][g+1];if(e>0||v!==0)l.push(A,L,I),T+=3;if(t>0||v!==s-1)l.push(L,R,I),T+=3}c.addGroup(m,T,0),m+=T}function x(y){let _=p,T=new Ne,E=new G,g=0,v=y===!0?e:t,A=y===!0?1:-1;for(let R=1;R<=i;R++)h.push(0,S*A,0),u.push(0,A,0),d.push(.5,.5),p++;let L=p;for(let R=0;R<=i;R++){let O=R/i*o+a,C=Math.cos(O),F=Math.sin(O);E.x=v*F,E.y=S*A,E.z=v*C,h.push(E.x,E.y,E.z),u.push(0,A,0),T.x=C*.5+.5,T.y=F*.5*A+.5,d.push(T.x,T.y),p++}for(let R=0;R<i;R++){let I=_+R,O=L+R;if(y===!0)l.push(O,O+1,I);else l.push(O+1,O,I);g+=3}c.addGroup(m,g,y===!0?1:2),m+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new go(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Hn extends St{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),c=a+1,l=o+1,h=e/a,u=t/o,d=[],p=[],b=[],S=[];for(let m=0;m<l;m++){let f=m*u-r;for(let x=0;x<c;x++){let y=x*h-s;p.push(y,-f,0),b.push(0,0,1),S.push(x/a),S.push(1-m/o)}}for(let m=0;m<o;m++)for(let f=0;f<a;f++){let x=f+c*m,y=f+c*(m+1),_=f+1+c*(m+1),T=f+1+c*m;d.push(x,y,T),d.push(y,_,T)}this.setIndex(d),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(b,3)),this.setAttribute("uv",new rt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hn(e.width,e.height,e.widthSegments,e.heightSegments)}}class zr extends St{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),c=0,l=[],h=new G,u=new G,d=[],p=[],b=[],S=[];for(let m=0;m<=n;m++){let f=[],x=m/n,y=r+x*a,_=e*Math.cos(y),T=Math.sqrt(e*e-_*_),E=0;if(m===0&&r===0)E=.5/t;else if(m===n&&o===Math.PI)E=-.5/t;for(let g=0;g<=t;g++){let v=g/t,A=i+v*s;h.x=-T*Math.cos(A),h.y=_,h.z=T*Math.sin(A),p.push(h.x,h.y,h.z),u.copy(h).normalize(),b.push(u.x,u.y,u.z),S.push(v+E,1-x),f.push(c++)}l.push(f)}for(let m=0;m<n;m++)for(let f=0;f<t;f++){let x=l[m][f+1],y=l[m][f],_=l[m+1][f],T=l[m+1][f+1];if(m!==0||r>0)d.push(x,y,T);if(m!==n-1||o<Math.PI)d.push(y,_,T)}this.setIndex(d),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(b,3)),this.setAttribute("uv",new rt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Il extends mn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ie(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function ms(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(_u(s))if(s.isRenderTargetTexture)Ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(_u(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function en(e){let t={};for(let n=0;n<e.length;n++){let i=ms(e[n]);for(let s in i)t[s]=i[s]}return t}function _u(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ig(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ll(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return qe.workingColorSpace}var Ed={clone:ms,merge:en},sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cn extends mn{constructor(e){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sg,this.fragmentShader=rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=ig(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(i.value);break;case"v3":this.uniforms[n].value=new G().fromArray(i.value);break;case"v4":this.uniforms[n].value=new je().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Gr extends cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class tr extends mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gn extends tr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Dl extends mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Fl extends mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ni(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function wr(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function ag(e){function t(s,r){return e[s]-e[r]}let n=e.length,i=Array(n);for(let s=0;s!==n;++s)i[s]=s;return i.sort(t),i}function vu(e,t,n){let i=e.length,s=new e.constructor(i);for(let r=0,a=0;a!==i;++r){let o=n[r]*t;for(let c=0;c!==t;++c)s[a++]=e[o+c]}return s}function og(e,t,n,i){let s=1,r=e[0];while(r!==void 0&&r[i]===void 0)r=e[s++];if(r===void 0)return;let a=r[i];if(a===void 0)return;if(Array.isArray(a))do{if(a=r[i],a!==void 0)t.push(r.time),n.push(...a);r=e[s++]}while(r!==void 0);else if(a.toArray!==void 0)do{if(a=r[i],a!==void 0)t.push(r.time),a.toArray(n,n.length);r=e[s++]}while(r!==void 0);else do{if(a=r[i],a!==void 0)t.push(r.time),n.push(a);r=e[s++]}while(r!==void 0)}class Si{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let r;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}r=t.length;break n}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break t}r=n,n=0;break n}break e}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Nl extends Si{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(o-n),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),b=p*p,S=b*p,m=-u*S+2*u*b-u*p,f=(1+u)*S+(-1.5-2*u)*b+(-.5+u)*p+1,x=(-1-d)*S+(1.5+d)*b+.5*p,y=d*S-d*b;for(let _=0;_!==a;++_)s[_]=m*r[l+_]+f*r[c+_]+x*r[o+_]+y*r[h+_];return s}}class bo extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=(n-t)/(i-t),h=1-l;for(let u=0;u!==a;++u)s[u]=r[c+u]*h+r[o+u]*l;return s}}class Ul extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ol extends Si{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,l=this.inTangents,h=this.outTangents;if(!l||!h){let p=(n-t)/(i-t),b=1-p;for(let S=0;S!==a;++S)s[S]=r[c+S]*b+r[o+S]*p;return s}let u=a*2,d=e-1;for(let p=0;p!==a;++p){let b=r[c+p],S=r[o+p],m=d*u+p*2,f=h[m],x=h[m+1],y=e*u+p*2,_=l[y],T=l[y+1],E=lg(n,t,f,_,i);s[p]=Rd(E,b,x,T,S)}return s}}function Rd(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function cg(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function lg(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Rd(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let c=cg(r,t,n,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}class wn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ni(t,this.TimeBufferType),this.values=Ni(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ni(e.times,Array),values:Ni(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(wr(e.settings))n.settings={inTangents:Ni(e.settings.inTangents,Array),outTangents:Ni(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ol(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Ee("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(wr(this.settings))yu(this.settings.inTangents,e),yu(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(wr(this.settings))Su(this.settings.inTangents,e),Su(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Fe("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Fe("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Fe("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){Fe("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(vm(i))for(let a=0,o=i.length;a!==o;++a){let c=i[a];if(isNaN(c)){Fe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,c=e[a],l=e[a+1];if(c!==l&&(a!==1||c!==e[0]))if(!i){let h=a*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let b=t[h+p];if(b!==t[u+p]||b!==t[d+p]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,c=0;c!==n;++c)t[o+c]=t[a+c];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,wr(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function yu(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Su(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=2301;class Gi extends wn{constructor(e,t,n){super(e,t,n)}}Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=2300;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;class xo extends wn{constructor(e,t,n,i){super(e,t,n,i)}}xo.prototype.ValueTypeName="color";class Hi extends wn{constructor(e,t,n,i){super(e,t,n,i)}}Hi.prototype.ValueTypeName="number";class kl extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),c=e*a;for(let l=c+a;c!==l;c+=4)wt.slerpFlat(s,0,r,c-a,r,c,o);return s}}class Vi extends wn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}}Vi.prototype.ValueTypeName="quaternion";Vi.prototype.InterpolantFactoryMethodSmooth=void 0;class Wi extends wn{constructor(e,t,n){super(e,t,n)}}Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=2300;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;class gs extends wn{constructor(e,t,n,i){super(e,t,n,i)}}gs.prototype.ValueTypeName="vector";class Vs{constructor(e="",t=-1,n=[],i=2500){if(this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Qn(),this.userData={},this.duration<0)this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(ug(n[r]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=n.length;s!==r;++s)t.push(wn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,r=[];for(let a=0;a<s;a++){let o=[],c=[];o.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let l=ag(o);if(o=vu(o,1,l),c=vu(c,1,l),!i&&o[0]===0)o.push(s),c.push(c[0]);r.push(new Hi(".morphTargetInfluences["+t[a].name+"]",o,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,o=e.length;a<o;a++){let c=e[a],l=c.name.match(s);if(l&&l.length>1){let h=l[1],u=i[h];if(!u)i[h]=u=[];u.push(c)}}let r=[];for(let a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return r}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function hg(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Hi;case"vector":case"vector2":case"vector3":case"vector4":return gs;case"color":return xo;case"quaternion":return Vi;case"bool":case"boolean":return Gi;case"string":return Wi}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function ug(e){if(e.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=hg(e.type);if(e.times===void 0){let i=[],s=[];og(e.keys,i,s,"value"),e.times=i,e.values=s}let n;if(t.parse!==void 0)n=t.parse(e);else n=new t(e.name,e.times,e.values,e.interpolation);if(wr(e.settings))n.settings={inTangents:Ni(e.settings.inTangents,Float32Array),outTangents:Ni(e.settings.outTangents,Float32Array)};return n}var jn={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;if(Mu(e))return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;if(Mu(e))return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Mu(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch(t){return!1}}class Bl{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(l){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(l,r,a)}s=!0},this.itemEnd=function(l){if(r++,i.onProgress!==void 0)i.onProgress(l,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(l){if(i.onError!==void 0)i.onError(l)},this.resolveURL=function(l){if(l=l.normalize("NFC"),o)return o(l);return l},this.setURLModifier=function(l){return o=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);if(h!==-1)c.splice(h,2);return this},this.getHandler=function(l){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],p=c[h+1];if(d.global)d.lastIndex=0;if(d.test(l))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Cd=new Bl;class Mi{constructor(e){if(this.manager=e!==void 0?e:Cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var bi={};class Pd extends Error{constructor(e,t){super(e),this.response=t}}class Hr extends Mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=jn.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{if(t)t(s);this.manager.itemEnd(e)},0);return}if(bi[e]!==void 0){bi[e].push({onLoad:t,onProgress:n,onError:i});return}bi[e]=[],bi[e].push({onLoad:t,onProgress:n,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,o=this.responseType;fetch(r).then((c)=>{if(c.status===200||c.status===0){if(c.status===0)Ee("FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let l=bi[e],h=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,b=0,S=new ReadableStream({start(m){f();function f(){h.read().then(({done:x,value:y})=>{if(x)m.close();else{b+=y.byteLength;let _=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:d});for(let T=0,E=l.length;T<E;T++){let g=l[T];if(g.onProgress)g.onProgress(_)}m.enqueue(y),f()}},(x)=>{m.error(x)})}}});return new Response(S)}else throw new Pd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then((c)=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((l)=>new DOMParser().parseFromString(l,a));case"json":return c.json();default:if(a==="")return c.text();else{let h=/charset="?([^;"\s]*)"?/i.exec(a),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then((p)=>d.decode(p))}}}).then((c)=>{jn.add(`file:${e}`,c);let l=bi[e];delete bi[e];for(let h=0,u=l.length;h<u;h++){let d=l[h];if(d.onLoad)d.onLoad(c)}}).catch((c)=>{let l=bi[e];if(l===void 0)throw this.manager.itemError(e),c;delete bi[e];for(let h=0,u=l.length;h<u;h++){let d=l[h];if(d.onError)d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var Os=new WeakMap;class zl extends Mi{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=jn.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let h=Os.get(r);if(h===void 0)h=[],Os.set(r,h);h.push({onLoad:t,onError:i})}return r}let a=Gs("img");function o(){if(l(),t)t(this);let h=Os.get(this)||[];for(let u=0;u<h.length;u++){let d=h[u];if(d.onLoad)d.onLoad(this)}Os.delete(this),s.manager.itemEnd(e)}function c(h){if(l(),i)i(h);jn.remove(`image:${e}`);let u=Os.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];if(p.onError)p.onError(h)}Os.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function l(){a.removeEventListener("load",o,!1),a.removeEventListener("error",c,!1)}if(a.addEventListener("load",o,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)a.crossOrigin=this.crossOrigin}return jn.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class _o extends Mi{constructor(e){super(e)}load(e,t,n,i){let s=new xt,r=new zl(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){if(s.image=a,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class Vr extends mt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var vc=new Ue,wu=new G,Tu=new G;class Wr{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wu.setFromMatrixPosition(e.matrixWorld),t.position.copy(wu),Tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){vc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,c=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1);else t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1);t.multiply(vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var ka=new G,Ba=new wt,Xn=new G;class nr extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(ka,Ba,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ka,Ba,Xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){if(super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ka,Ba,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ka,Ba,Xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var Fi=new G,Au=new Ne,Eu=new Ne;class Wt extends nr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cs*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,Au,Eu),t.subVectors(Eu,Au)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:c}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/c,i*=r.width/o,n*=r.height/c}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Id extends Wr{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=cs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;if(n!==t.fov||i!==t.aspect||s!==t.far)t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix();super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class vo extends Vr{constructor(e,t,n=0,i=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Id}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);if(t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture)t.object.map=this.map.toJSON(e).uuid;return t.object.shadow=this.shadow.toJSON(),t}}class Ld extends Wr{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0}}class yo extends Vr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ld}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class ir extends nr{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=l*this.view.offsetY,o=a-l*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Dd extends Wr{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class bs extends Vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new Dd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class qi{static extractUrlBase(e){let t=e.lastIndexOf("/");if(t===-1)return"./";return e.slice(0,t+1)}static resolveURL(e,t){if(typeof e!=="string"||e==="")return"";if(/^https?:\/\//i.test(t)&&/^\//.test(e))t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(e))return e;if(/^data:.*,.*$/i.test(e))return e;if(/^blob:.*$/i.test(e))return e;return t+e}}class sr extends St{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}var yc=new WeakMap;class So extends Mi{constructor(e){if(super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")Ee("ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")Ee("ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=jn.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then((c)=>{if(yc.has(r)===!0){if(i)i(yc.get(r));s.manager.itemError(e),s.manager.itemEnd(e)}else{if(t)t(c);s.manager.itemEnd(e)}});return}setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){if(jn.add(`image-bitmap:${e}`,c),t)t(c);return s.manager.itemEnd(e),c}).catch(function(c){if(i)i(c);yc.set(o,c),jn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});jn.add(`image-bitmap:${e}`,o),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var ks=-90,Bs=1;class qr extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Wt(ks,Bs,e,t);i.layers=this.layers,this.add(i);let s=new Wt(ks,Bs,e,t);s.layers=this.layers,this.add(s);let r=new Wt(ks,Bs,e,t);r.layers=this.layers,this.add(r);let a=new Wt(ks,Bs,e,t);a.layers=this.layers,this.add(a);let o=new Wt(ks,Bs,e,t);o.layers=this.layers,this.add(o);let c=new Wt(ks,Bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,c,l]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let S=!1;if(e.isWebGLRenderer===!0)S=e.state.buffers.depth.getReversed();else S=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,i),S&&e.autoClear===!1)e.clearDepth();e.render(t,l),e.setRenderTarget(h,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Gl extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Hl{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,r;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,r=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,r=this.cumulativeWeight;if(r===0){for(let a=0;a!==i;++a)n[s+a]=n[a];r=t}else{r+=t;let a=t/r;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=r}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;if(this.cumulativeWeightAdditive===0)this._setIdentity();this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let o=t*this._origIndex;this._mixBufferRegion(n,i,o,1-s,t)}if(r>0)this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let o=t,c=t+t;o!==c;++o)if(n[o]!==n[o+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,r=i;s!==r;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let r=0;r!==s;++r)e[t+r]=e[n+r]}_slerp(e,t,n,i){wt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let r=this._workIndex*s;wt.multiplyQuaternionsFlat(e,r,e,t,e,n),wt.slerpFlat(e,t,e,t,e,r,i)}_lerp(e,t,n,i,s){let r=1-i;for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]*r+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let r=0;r!==s;++r){let a=t+r;e[a]=e[a]+e[n+r]*i}}}var Vl="\\[\\]\\.:\\/",dg=new RegExp("["+Vl+"]","g"),Wl="[^"+Vl+"]",fg="[^"+Vl.replace("\\.","")+"]",pg=/((?:WC+[\/:])*)/.source.replace("WC",Wl),mg=/(WCOD+)?/.source.replace("WCOD",fg),gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wl),bg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wl),xg=new RegExp("^"+pg+mg+gg+bg+"$"),_g=["material","materials","bones","map"];class Fd{constructor(e,t,n){let i=n||et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class et{constructor(e,t,n){this.path=t,this.parsedPath=n||et.parseTrackName(t),this.node=et.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new et(e,t,n);else return new et.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dg,"")}static parseTrackName(e){let t=xg.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(_g.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=et.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}et.Composite=Fd;et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};et.prototype.GetterByBindingType=[et.prototype._getValue_direct,et.prototype._getValue_array,et.prototype._getValue_arrayElement,et.prototype._getValue_toArray];et.prototype.SetterByBindingTypeAndVersioning=[[et.prototype._setValue_direct,et.prototype._setValue_direct_setNeedsUpdate,et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[et.prototype._setValue_array,et.prototype._setValue_array_setNeedsUpdate,et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[et.prototype._setValue_arrayElement,et.prototype._setValue_arrayElement_setNeedsUpdate,et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[et.prototype._setValue_fromArray,et.prototype._setValue_fromArray_setNeedsUpdate,et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class ql{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,r=s.length,a=Array(r),o={endingStart:2400,endingEnd:2400};for(let c=0;c!==r;++c){let l=s[c].createInterpolant(null);a[c]=l,l.settings=o}this._interpolantSettings=o,this._interpolants=a,this._propertyBindings=Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,r=s/i,a=i/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,r,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;if(e!==null)this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e);return this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,r=this.timeScale,a=this._timeScaleInterpolant;if(a===null)a=i._lendControlInterpolant(),this._timeScaleInterpolant=a;let o=a.parameterPositions,c=a.sampleValues;return o[0]=s,o[1]=s+n,c[0]=e/r,c[1]=t/r,this}stopWarping(){let e=this._timeScaleInterpolant;if(e!==null)this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e);return this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let o=(e-s)*n;if(o<0||n===0)t=0;else this._startTime=null,t=n*o}t*=this._updateTimeScale(e);let r=this._updateTime(t),a=this._updateWeight(e);if(a>0){let o=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case 2501:for(let l=0,h=o.length;l!==h;++l)o[l].evaluate(r),c[l].accumulateAdditive(a);break;case 2500:default:for(let l=0,h=o.length;l!==h;++l)o[l].evaluate(r),c[l].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];if(t*=i,e>n.parameterPositions[1]){if(this.stopFading(),i===0)this.enabled=!1}}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];if(t*=i,e>n.parameterPositions[1]){if(t===0)this.paused=!0;else{if(this._restoreTimeScale!==null)t=this._restoreTimeScale;this.timeScale=t}this.stopWarping()}}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,r=n===2202;if(e===0){if(s===-1)return i;return r&&(s&1)===1?t-i:i}if(n===2200){if(s===-1)this._loopCount=0,this._setEndings(!0,!0,!1);e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1)if(e>=0)s=0,this._setEndings(!0,this.repetitions===0,r);else this._setEndings(this.repetitions===0,!0,r);if(i>=t||i<0){let a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);let o=this.repetitions-s;if(o<=0){if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1})}else{if(o===1){let c=e<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=s,this.time=i;if(r&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;if(n)i.endingStart=2401,i.endingEnd=2401;else{if(e)i.endingStart=this.zeroSlopeAtStart?2401:2400;else i.endingStart=2402;if(t)i.endingEnd=this.zeroSlopeAtEnd?2401:2400;else i.endingEnd=2402}}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,r=this._weightInterpolant;if(r===null)r=i._lendControlInterpolant(),this._weightInterpolant=r;let a=r.parameterPositions,o=r.sampleValues;return a[0]=s,o[0]=t,a[1]=s+e,o[1]=n,this}}var vg=new Float32Array(1);class Xl extends $n{constructor(e){if(super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,{_propertyBindings:r,_interpolants:a}=e,o=n.uuid,c=this._bindingsByRootAndName,l=c[o];if(l===void 0)l={},c[o]=l;for(let h=0;h!==s;++h){let u=i[h],d=u.name,p=l[d];if(p!==void 0)++p.referenceCount,r[h]=p;else{if(p=r[h],p!==void 0){if(p._cacheIndex===null)++p.referenceCount,this._addInactiveBinding(p,o,d);continue}let b=t&&t._propertyBindings[h].binding.parsedPath;p=new Hl(et.create(n,d,b),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,o,d),r[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];if(s.useCount++===0)this._lendBinding(s),s.saveOriginalState()}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];if(--s.useCount===0)s.restoreOriginalState(),this._takeBackBinding(s)}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,r=s[t];if(r===void 0)r={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=r;else{let a=r.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),r.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,r=this._actionsByClip,a=r[s],o=a.knownActions,c=o[o.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,o[l]=c,o.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,u=(e._localRoot||this._root).uuid;if(delete h[u],o.length===0)delete r[s];this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];if(--s.referenceCount===0)this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,r=i[t];if(r===void 0)r={},i[t]=r;r[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,r=this._bindingsByRootAndName,a=r[i],o=t[t.length-1],c=e._cacheIndex;if(o._cacheIndex=c,t[c]=o,t.pop(),delete a[s],Object.keys(a).length===0)delete r[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];if(n===void 0)n=new bo(new Float32Array(2),new Float32Array(2),1,vg),n.__cacheIndex=t,e[t]=n;return n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,r=typeof e==="string"?Vs.findByName(i,e):e,a=r!==null?r.uuid:e,o=this._actionsByClip[a],c=null;if(n===void 0)if(r!==null)n=r.blendMode;else n=2500;if(o!==void 0){let h=o.actionByRoot[s];if(h!==void 0&&h.blendMode===n)return h;if(c=o.knownActions[0],r===null)r=c._clip}if(r===null)return null;let l=new ql(this,r,t,n);return this._bindAction(l,c),this._addInactiveAction(l,a,s),l}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e==="string"?Vs.findByName(n,e):e,r=s?s.uuid:e,a=this._actionsByClip[r];if(a!==void 0)return a.actionByRoot[i]||null;return null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),r=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,r);let a=this._bindings,o=this._nActiveBindings;for(let c=0;c!==o;++c)a[c].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let r=s.knownActions;for(let a=0,o=r.length;a!==o;++a){let c=r[a];this._deactivateAction(c);let l=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=l,t[l]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let r in n){let a=n[r].actionByRoot,o=a[t];if(o!==void 0)this._deactivateAction(o),this._removeInactiveAction(o)}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let r in s){let a=s[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);if(n!==null)this._deactivateAction(n),this._removeInactiveAction(n)}}class Nd{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function Yl(e,t,n,i){let s=yg(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function yg(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)Ee("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function sf(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Sg(e){let t=new WeakMap;function n(o,c){let{array:l,usage:h}=o,u=l.byteLength,d=e.createBuffer();e.bindBuffer(c,d),e.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=e.HALF_FLOAT;else if(l instanceof Uint16Array)if(o.isFloat16BufferAttribute)p=e.HALF_FLOAT;else p=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=e.SHORT;else if(l instanceof Uint32Array)p=e.UNSIGNED_INT;else if(l instanceof Int32Array)p=e.INT;else if(l instanceof Int8Array)p=e.BYTE;else if(l instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let{array:h,updateRanges:u}=c;if(e.bindBuffer(l,o),u.length===0)e.bufferSubData(l,0,h);else{u.sort((p,b)=>p.start-b.start);let d=0;for(let p=1;p<u.length;p++){let b=u[d],S=u[p];if(S.start<=b.start+b.count+1)b.count=Math.max(b.count,S.start+S.count-b.start);else++d,u[d]=S}u.length=d+1;for(let p=0,b=u.length;p<b;p++){let S=u[p];e.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let c=t.get(o);if(c)e.deleteBuffer(c.buffer),t.delete(o)}function a(o,c){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let h=t.get(o);if(!h||h.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,n(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wg=`#ifdef USE_ALPHAHASH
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
#endif`,Tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ag=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cg=`#ifdef USE_AOMAP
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
#endif`,Pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ig=`#ifdef USE_BATCHING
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
#endif`,Lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ng=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ug=`#ifdef USE_IRIDESCENCE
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
#endif`,Og=`#ifdef USE_BUMPMAP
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xg=`#define PI 3.141592653589793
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
} // validated`,Yg=`vec3 transformedNormal = objectNormal;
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
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$g="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l0=`#ifdef USE_GRADIENTMAP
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
}`,h0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_0=`PhysicalMaterial material;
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
#endif`,v0=`uniform sampler2D dfgLUT;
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
}`,y0=`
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L0=`#if defined( USE_POINTS_UV )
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
#endif`,D0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U0=`#if defined( USE_MORPHCOLORS )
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
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`#ifdef USE_MORPHTARGETS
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
#endif`,B0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,q0=`#ifdef USE_NORMALMAP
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
#endif`,X0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ib=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ab=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ob=`float getShadowMask() {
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
}`,cb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lb=`#ifdef USE_SKINNING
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
#endif`,hb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ub=`#ifdef USE_SKINNING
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
#endif`,db=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gb=`#ifdef USE_TRANSMISSION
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
#endif`,bb=`#ifdef USE_TRANSMISSION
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
#endif`,xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var yb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mb=`uniform sampler2D t2D;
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
}`,wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tb=`uniform float backgroundBlurriness;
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
}`,Ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rb=`#include <common>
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
}`,Cb=`#if DEPTH_PACKING == 3200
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
}`,Pb=`#define DISTANCE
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
}`,Ib=`#define DISTANCE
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
}`,Lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Db=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fb=`uniform float scale;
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
}`,Nb=`uniform vec3 diffuse;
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
}`,Ub=`#include <common>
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
}`,Ob=`uniform vec3 diffuse;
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
}`,kb=`#define LAMBERT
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
}`,Bb=`#define LAMBERT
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
}`,zb=`#define MATCAP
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
}`,Gb=`#define MATCAP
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
}`,Hb=`#define NORMAL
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
}`,Vb=`#define NORMAL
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
}`,Wb=`#define PHONG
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
}`,qb=`#define PHONG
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
}`,Xb=`#define STANDARD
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
}`,Yb=`#define STANDARD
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
}`,jb=`#define TOON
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
}`,Kb=`#define TOON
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
}`,Jb=`uniform float size;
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
}`,Zb=`uniform vec3 diffuse;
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
}`,$b=`#include <common>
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
}`,Qb=`uniform vec3 color;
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
}`,ex=`uniform float rotation;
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
}`,tx=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Mg,alphahash_pars_fragment:wg,alphamap_fragment:Tg,alphamap_pars_fragment:Ag,alphatest_fragment:Eg,alphatest_pars_fragment:Rg,aomap_fragment:Cg,aomap_pars_fragment:Pg,batching_pars_vertex:Ig,batching_vertex:Lg,begin_vertex:Dg,beginnormal_vertex:Fg,bsdfs:Ng,iridescence_fragment:Ug,bumpmap_pars_fragment:Og,clipping_planes_fragment:kg,clipping_planes_pars_fragment:Bg,clipping_planes_pars_vertex:zg,clipping_planes_vertex:Gg,color_fragment:Hg,color_pars_fragment:Vg,color_pars_vertex:Wg,color_vertex:qg,common:Xg,defaultnormal_vertex:Yg,displacementmap_pars_vertex:jg,displacementmap_vertex:Kg,emissivemap_fragment:Jg,emissivemap_pars_fragment:Zg,colorspace_fragment:$g,colorspace_pars_fragment:Qg,envmap_fragment:e0,envmap_common_pars_fragment:t0,envmap_pars_fragment:n0,envmap_pars_vertex:i0,envmap_physical_pars_fragment:p0,envmap_vertex:s0,fog_vertex:r0,fog_pars_vertex:a0,fog_fragment:o0,fog_pars_fragment:c0,gradientmap_pars_fragment:l0,lightmap_pars_fragment:h0,lights_lambert_fragment:u0,lights_lambert_pars_fragment:d0,lights_pars_begin:f0,lights_toon_fragment:m0,lights_toon_pars_fragment:g0,lights_phong_fragment:b0,lights_phong_pars_fragment:x0,lights_physical_fragment:_0,lights_physical_pars_fragment:v0,lights_fragment_begin:y0,lights_fragment_maps:S0,lights_fragment_end:M0,lightprobes_pars_fragment:w0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:A0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:R0,map_fragment:C0,map_pars_fragment:P0,map_particle_fragment:I0,map_particle_pars_fragment:L0,metalnessmap_fragment:D0,metalnessmap_pars_fragment:F0,morphinstance_vertex:N0,morphcolor_vertex:U0,morphnormal_vertex:O0,morphtarget_pars_vertex:k0,morphtarget_vertex:B0,normal_fragment_begin:z0,normal_fragment_maps:G0,normal_pars_fragment:H0,normal_pars_vertex:V0,normal_vertex:W0,normalmap_pars_fragment:q0,clearcoat_normal_fragment_begin:X0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:j0,iridescence_pars_fragment:K0,opaque_fragment:J0,packing:Z0,premultiplied_alpha_fragment:$0,project_vertex:Q0,dithering_fragment:eb,dithering_pars_fragment:tb,roughnessmap_fragment:nb,roughnessmap_pars_fragment:ib,shadowmap_pars_fragment:sb,shadowmap_pars_vertex:rb,shadowmap_vertex:ab,shadowmask_pars_fragment:ob,skinbase_vertex:cb,skinning_pars_vertex:lb,skinning_vertex:hb,skinnormal_vertex:ub,specularmap_fragment:db,specularmap_pars_fragment:fb,tonemapping_fragment:pb,tonemapping_pars_fragment:mb,transmission_fragment:gb,transmission_pars_fragment:bb,uv_pars_fragment:xb,uv_pars_vertex:_b,uv_vertex:vb,worldpos_vertex:yb,background_vert:Sb,background_frag:Mb,backgroundCube_vert:wb,backgroundCube_frag:Tb,cube_vert:Ab,cube_frag:Eb,depth_vert:Rb,depth_frag:Cb,distance_vert:Pb,distance_frag:Ib,equirect_vert:Lb,equirect_frag:Db,linedashed_vert:Fb,linedashed_frag:Nb,meshbasic_vert:Ub,meshbasic_frag:Ob,meshlambert_vert:kb,meshlambert_frag:Bb,meshmatcap_vert:zb,meshmatcap_frag:Gb,meshnormal_vert:Hb,meshnormal_frag:Vb,meshphong_vert:Wb,meshphong_frag:qb,meshphysical_vert:Xb,meshphysical_frag:Yb,meshtoon_vert:jb,meshtoon_frag:Kb,points_vert:Jb,points_frag:Zb,shadow_vert:$b,shadow_frag:Qb,sprite_vert:ex,sprite_frag:tx},me={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},ni={basic:{uniforms:en([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:en([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:en([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:en([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:en([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ie(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:en([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:en([me.points,me.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:en([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:en([me.common,me.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:en([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:en([me.sprite,me.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:en([me.common,me.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:en([me.lights,me.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};ni.physical={uniforms:en([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Mo={r:0,b:0,g:0},nx=new Ue,rf=new Oe;rf.set(-1,0,0,0,1,0,0,0,1);function ix(e,t,n,i,s,r){let a=new Ie(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function p(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let _=x.backgroundBlurriness>0;y=t.get(y,_)}return y}function b(x){let y=!1,_=p(x);if(_===null)m(a,o);else if(_&&_.isColor)m(_,1),y=!0;let T=e.xr.getEnvironmentBlendMode();if(T==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(T==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||y)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function S(x,y){let _=p(y);if(_&&_.isCubeTexture){if(l===void 0)l=new tt(new er(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:ms(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,E,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l);if(l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(nx.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1)l.material.uniforms.backgroundRotation.value.premultiply(rf);if(l.material.toneMapped=qe.getTransfer(_.colorSpace)!==ht,h!==_||u!==_.version||d!==e.toneMapping)l.material.needsUpdate=!0,h=_,u=_.version,d=e.toneMapping;l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)}else if(_&&_.isTexture){if(c===void 0)c=new tt(new Hn(2,2),new cn({name:"BackgroundMaterial",uniforms:ms(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c);if(c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=qe.getTransfer(_.colorSpace)!==ht,_.matrixAutoUpdate===!0)_.updateMatrix();if(c.material.uniforms.uvTransform.value.copy(_.matrix),h!==_||u!==_.version||d!==e.toneMapping)c.material.needsUpdate=!0,h=_,u=_.version,d=e.toneMapping;c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)}}function m(x,y){x.getRGB(Mo,Ll(e)),n.buffers.color.setClear(Mo.r,Mo.g,Mo.b,y,r)}function f(){if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:b,addToRenderList:S,dispose:f}}function sx(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(R,I,O,C,F){let k=!1,D=u(R,C,O,I);if(r!==D)r=D,l(r.object);if(k=p(R,C,O,F),k)b(R,C,O,F);if(F!==null)t.update(F,e.ELEMENT_ARRAY_BUFFER);if(k||a){if(a=!1,_(R,I,O,C),F!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(F).buffer)}}function c(){return e.createVertexArray()}function l(R){return e.bindVertexArray(R)}function h(R){return e.deleteVertexArray(R)}function u(R,I,O,C){let F=C.wireframe===!0,k=i[I.id];if(k===void 0)k={},i[I.id]=k;let D=R.isInstancedMesh===!0?R.id:0,X=k[D];if(X===void 0)X={},k[D]=X;let z=X[O.id];if(z===void 0)z={},X[O.id]=z;let J=z[F];if(J===void 0)J=d(c()),z[F]=J;return J}function d(R){let I=[],O=[],C=[];for(let F=0;F<n;F++)I[F]=0,O[F]=0,C[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:C,object:R,attributes:{},index:null}}function p(R,I,O,C){let F=r.attributes,k=I.attributes,D=0,X=O.getAttributes();for(let z in X)if(X[z].location>=0){let ee=F[z],fe=k[z];if(fe===void 0){if(z==="instanceMatrix"&&R.instanceMatrix)fe=R.instanceMatrix;if(z==="instanceColor"&&R.instanceColor)fe=R.instanceColor}if(ee===void 0)return!0;if(ee.attribute!==fe)return!0;if(fe&&ee.data!==fe.data)return!0;D++}if(r.attributesNum!==D)return!0;if(r.index!==C)return!0;return!1}function b(R,I,O,C){let F={},k=I.attributes,D=0,X=O.getAttributes();for(let z in X)if(X[z].location>=0){let ee=k[z];if(ee===void 0){if(z==="instanceMatrix"&&R.instanceMatrix)ee=R.instanceMatrix;if(z==="instanceColor"&&R.instanceColor)ee=R.instanceColor}let fe={};if(fe.attribute=ee,ee&&ee.data)fe.data=ee.data;F[z]=fe,D++}r.attributes=F,r.attributesNum=D,r.index=C}function S(){let R=r.newAttributes;for(let I=0,O=R.length;I<O;I++)R[I]=0}function m(R){f(R,0)}function f(R,I){let O=r.newAttributes,C=r.enabledAttributes,F=r.attributeDivisors;if(O[R]=1,C[R]===0)e.enableVertexAttribArray(R),C[R]=1;if(F[R]!==I)e.vertexAttribDivisor(R,I),F[R]=I}function x(){let R=r.newAttributes,I=r.enabledAttributes;for(let O=0,C=I.length;O<C;O++)if(I[O]!==R[O])e.disableVertexAttribArray(O),I[O]=0}function y(R,I,O,C,F,k,D){if(D===!0)e.vertexAttribIPointer(R,I,O,F,k);else e.vertexAttribPointer(R,I,O,C,F,k)}function _(R,I,O,C){S();let F=C.attributes,k=O.getAttributes(),D=I.defaultAttributeValues;for(let X in k){let z=k[X];if(z.location>=0){let J=F[X];if(J===void 0){if(X==="instanceMatrix"&&R.instanceMatrix)J=R.instanceMatrix;if(X==="instanceColor"&&R.instanceColor)J=R.instanceColor}if(J!==void 0){let ee=J.normalized,fe=J.itemSize,j=t.get(J);if(j===void 0)continue;let{buffer:ie,type:_e,bytesPerElement:Re}=j,Le=_e===e.INT||_e===e.UNSIGNED_INT||J.gpuType===Fc;if(J.isInterleavedBufferAttribute){let Me=J.data,st=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,Ye=J.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let He=0;He<z.locationSize;He++)f(z.location+He,Me.meshPerAttribute);if(R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0)C._maxInstanceCount=Me.meshPerAttribute*Me.count}else for(let He=0;He<z.locationSize;He++)m(z.location+He);e.bindBuffer(e.ARRAY_BUFFER,ie);for(let He=0;He<z.locationSize;He++)y(z.location+He,fe/z.locationSize,_e,ee,st*Re,(Ye+fe/z.locationSize*He)*Re,Le)}else{if(J.isInstancedBufferAttribute){for(let Me=0;Me<z.locationSize;Me++)f(z.location+Me,J.meshPerAttribute);if(R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0)C._maxInstanceCount=J.meshPerAttribute*J.count}else for(let Me=0;Me<z.locationSize;Me++)m(z.location+Me);e.bindBuffer(e.ARRAY_BUFFER,ie);for(let Me=0;Me<z.locationSize;Me++)y(z.location+Me,fe/z.locationSize,_e,ee,fe*Re,fe/z.locationSize*Me*Re,Le)}}else if(D!==void 0){let ee=D[X];if(ee!==void 0)switch(ee.length){case 2:e.vertexAttrib2fv(z.location,ee);break;case 3:e.vertexAttrib3fv(z.location,ee);break;case 4:e.vertexAttrib4fv(z.location,ee);break;default:e.vertexAttrib1fv(z.location,ee)}}}}x()}function T(){A();for(let R in i){let I=i[R];for(let O in I){let C=I[O];for(let F in C){let k=C[F];for(let D in k)h(k[D].object),delete k[D];delete C[F]}}delete i[R]}}function E(R){if(i[R.id]===void 0)return;let I=i[R.id];for(let O in I){let C=I[O];for(let F in C){let k=C[F];for(let D in k)h(k[D].object),delete k[D];delete C[F]}}delete i[R.id]}function g(R){for(let I in i){let O=i[I];for(let C in O){let F=O[C];if(F[R.id]===void 0)continue;let k=F[R.id];for(let D in k)h(k[D].object),delete k[D];delete F[R.id]}}}function v(R){for(let I in i){let O=i[I],C=R.isInstancedMesh===!0?R.id:0,F=O[C];if(F===void 0)continue;for(let k in F){let D=F[k];for(let X in D)h(D[X].object),delete D[X];delete F[k]}if(delete O[C],Object.keys(O).length===0)delete i[I]}}function A(){if(L(),a=!0,r===s)return;r=s,l(r.object)}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:L,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:m,disableUnusedAttributes:x}}function rx(e,t,n){let i;function s(c){i=c}function r(c,l){e.drawArrays(i,c,l),n.update(l,i,1)}function a(c,l,h){if(h===0)return;e.drawArraysInstanced(i,c,l,h),n.update(l,i,h)}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let p=0;p<h;p++)d+=l[p];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ax(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){if(g!==zn&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(g){let v=g===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(g!==Sn&&g!==_i&&!v&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function c(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}if(g==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let l=n.precision!==void 0?n.precision:"highp",h=c(l);if(h!==l)Ee("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h;let u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)Ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)Ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:b,maxTextureSize:S,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,maxSamples:T,samples:E}}function ox(e){let t=this,n=null,i=0,s=!1,r=!1,a=new Yn,o=new Oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,p){let{clippingPlanes:b,clipIntersection:S,clipShadows:m}=u,f=e.get(u);if(!s||b===null||b.length===0||r&&!m)if(r)h(null);else l();else{let x=r?0:i,y=x*4,_=f.clippingState||null;c.value=_,_=h(b,d,y,p);for(let T=0;T!==y;++T)_[T]=n[T];f.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=x}};function l(){if(c.value!==n)c.value=n,c.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(u,d,p,b){let S=u!==null?u.length:0,m=null;if(S!==0){if(m=c.value,b!==!0||m===null){let f=p+S*4,x=d.matrixWorldInverse;if(o.getNormalMatrix(x),m===null||m.length<f)m=new Float32Array(f);for(let y=0,_=p;y!==S;++y,_+=4)a.copy(u[y]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}class To extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new uo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new er(5,5,5),s=new cn({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:hs});s.uniforms.tEquirect.value=t;let r=new tt(i,s),a=t.minFilter;if(t.minFilter===qt)t.minFilter=Pt;return new qr(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}var Ud=256,cx=3,lx=20,af=256,of=16,hx=3,ux=new G,dx=new Ie;class Kr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qr(1,10,null),this._boxMesh=new tt(new er(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:r=256,position:a=ux}=s,o=this._renderer;this._setSize(r);let c=this._allocateTarget(),l=this._getSourceTarget(!0);if(t>0)l.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:p}=o,b=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,b===null)e.background=o.getClearColor(dx);let S=new qr(n,i,l);if(S.position.copy(a),S.update(o,e),o.autoClear=h,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=p,e.background=b,t>0)l.texture.mipmapsAutoUpdate=!0,this._blur(c,t);return this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Bd(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=kd(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ud,Tl(e))}_fromTexture(e,t){if(e.mapping===Cr||e.mapping===Ys)this._setSize(e.image.length===0?Ud:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Od(e,!1,!1),n=Math.log2(e)-cx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Od(t,!0,e)}return this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;if(e.mapping===Cr||e.mapping===Ys){if(this._cubemapMaterial===null)this._cubemapMaterial=Bd();t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=kd();t=this._equirectMaterial}t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=fx(),this._integrationMaterial=px();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/of);for(let r=0;r<=n;r++){let a=Kr.lodToRoughness(r,n);if(r>n-hx)s.roughness.value=a,this._renderCube(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+.5*Math.log2(6/(af*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=o,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=mx();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}}function Od(e,t,n){return new To(e,{minFilter:qt,generateMipmaps:t,type:Zn,colorSpace:Qt,depthBuffer:n})}function Jr(e,t,n){return new cn({name:e,uniforms:t,vertexShader:We.cube_vert,fragmentShader:n,side:$t,blending:hs,depthTest:!1,depthWrite:!1})}function fx(){return Jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${af}u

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
	`)}function px(){return Jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:of}},`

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
	`)}function mx(){return Jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lx}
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
	`)}function kd(){return Jr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bd(){return Jr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function gx(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,p=!1){if(d===null||d===void 0)return null;if(p)return a(d);return r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Va||p===Wa)if(t.has(d)){let b=t.get(d).texture;return o(b,d.mapping)}else{let b=d.image;if(b&&b.height>0){let S=new To(b.height);return S.fromEquirectangularTexture(e,d),t.set(d,S),d.addEventListener("dispose",l),o(S.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,b=p===Va||p===Wa,S=p===Cr||p===Ys;if(b||S){let m=n.get(d),f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f){if(i===null)i=new Kr(e);return m=b?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),m.texture}else if(m!==void 0)return m.texture;else{let x=d.image;if(b&&x&&x.height>0||S&&x&&c(x)){if(i===null)i=new Kr(e);return m=b?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),d.addEventListener("dispose",h),m.texture}else return null}}}return d}function o(d,p){if(p===Va)d.mapping=Cr;else if(p===Wa)d.mapping=Ys;return d}function c(d){let p=0,b=6;for(let S=0;S<b;S++)if(d[S]!==void 0)p++;return p===b}function l(d){let p=d.target;p.removeEventListener("dispose",l);let b=t.get(p);if(b!==void 0)t.delete(p),b.dispose()}function h(d){let p=d.target;p.removeEventListener("dispose",h);let b=n.get(p);if(b!==void 0)n.delete(p),b.dispose()}function u(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function bx(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)os("WebGLRenderer: "+i+" extension not supported.");return s}}}function xx(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((b)=>delete s[b]);function o(b){c(b.target)}function c(b){if(b.index!==null)t.remove(b.index);for(let m in b.attributes)t.remove(b.attributes[m]);b.removeEventListener("dispose",o),delete s[b.id],a.unregister(b);let S=r.get(b);if(S)t.remove(S),r.delete(b);if(i.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0)delete b._maxInstanceCount;n.memory.geometries--}function l(b,S){if(s[S.id]!==void 0)return S;return S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),n.memory.geometries++,S}function h(b){let S=b.attributes;for(let m in S)t.update(S[m],e.ARRAY_BUFFER)}function u(b){let S=b.index,m=b.attributes.position,f=0;if(m===void 0)return;let x=S!==null?S.array.length:m.array.length/3-1,_=new(m.count>=65535?ro:so)(Math.ceil(x/3)*6,1),T=_.array;if(S!==null){let g=S.array;f=S.version;for(let v=0,A=0;v<x;v+=3){let L=g[v+0],R=g[v+1],I=g[v+2];T[A++]=L,T[A++]=R,T[A++]=R,T[A++]=I,T[A++]=I,T[A++]=L}}else{f=m.version;for(let g=0,v=0;g<x;g+=3){let A=g+0,L=g+1,R=g+2;T[v++]=A,T[v++]=L,T[v++]=L,T[v++]=R,T[v++]=R,T[v++]=A}}_.version=f;let E=r.get(b);if(E)t.remove(E);r.set(b,_)}function d(b){let S=r.get(b);if(S){let m=b.index;if(m!==null){if(S.version<m.version)u(b)}}else u(b);return r.get(b)}function p(){for(let b in s){let S=s[b].deref();if(S!==void 0)c(S)}}return{get:l,update:h,getWireframeAttribute:d,dispose:p}}function _x(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){e.drawElements(i,d,r,u*a),n.update(d,i,1)}function l(u,d,p){if(p===0)return;e.drawElementsInstanced(i,d,r,u*a,p),n.update(d,i,p)}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let S=0;for(let m=0;m<p;m++)S+=d[m];n.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function vx(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function yx(e,t,n){let i=new WeakMap,s=new je;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let A=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",A)};if(d!==void 0)d.texture.dispose();let p=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;if(p===!0)y=1;if(b===!0)y=2;if(S===!0)y=3;let _=o.attributes.position.count*y,T=1;if(_>t.maxTextureSize)T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize;let E=new Float32Array(_*T*4*u),g=new no(E,_,T,u);g.type=_i,g.needsUpdate=!0;let v=y*4;for(let L=0;L<u;L++){let R=m[L],I=f[L],O=x[L],C=_*T*4*L;for(let F=0;F<R.count;F++){let k=F*v;if(p===!0)s.fromBufferAttribute(R,F),E[C+k+0]=s.x,E[C+k+1]=s.y,E[C+k+2]=s.z,E[C+k+3]=0;if(b===!0)s.fromBufferAttribute(I,F),E[C+k+4]=s.x,E[C+k+5]=s.y,E[C+k+6]=s.z,E[C+k+7]=0;if(S===!0)s.fromBufferAttribute(O,F),E[C+k+8]=s.x,E[C+k+9]=s.y,E[C+k+10]=s.z,E[C+k+11]=O.itemSize===4?s.w:1}}d={count:u,texture:g,size:new Ne(_,T)},i.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let p=0;for(let S=0;S<l.length;S++)p+=l[S];let b=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(e,"morphTargetBaseInfluence",b),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),c.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function Sx(e,t,n,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h)t.update(d),r.set(d,h);if(l.isInstancedMesh){if(l.hasEventListener("dispose",c)===!1)l.addEventListener("dispose",c);if(r.get(l)!==h){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);r.set(l,h)}}if(l.isSkinnedMesh){let p=l.skeleton;if(r.get(p)!==h)p.update(),r.set(p,h)}return d}function o(){r=new WeakMap}function c(l){let h=l.target;if(h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var Mx={[Ec]:"LINEAR_TONE_MAPPING",[Rc]:"REINHARD_TONE_MAPPING",[Cc]:"CINEON_TONE_MAPPING",[Pc]:"ACES_FILMIC_TONE_MAPPING",[Lc]:"AGX_TONE_MAPPING",[Dc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function wx(e,t,n,i,s,r){let a=new pn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new St;h.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rt([0,2,0,0,2,0],2));let u=new Gr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new tt(h,u),p=new ir(-1,1,1,-1,0,1),b=null,S=null,m=!1,f,x=null,y=[],_=!1;this.setSize=function(T,E){if(a.setSize(T,E),o!==null)o.setSize(T,E);if(c!==null)c.setSize(T,E);for(let g=0;g<y.length;g++){let v=y[g];if(v.setSize)v.setSize(T,E)}},this.setEffects=function(T){y=T,_=y.length>0&&y[0].isRenderPass===!0;let{width:E,height:g}=a;if(y.length>0&&o===null)o=new pn(E,g,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),c=new pn(E,g,{type:Zn,depthBuffer:!1,stencilBuffer:!1});let v=s===!0&&y.some((A)=>A.needsDepthTexture===!0);if(v!==(a.depthTexture!==null)){if(v===!0&&l===null){if(l=new zi(E,g),r===!0)l.format=ki,l.type=ds}a.dispose(),a.depthTexture=v?l:null,a.resolveDepthBuffer=v,a.storeMultisampledDepthBuffer=v}for(let A=0;A<y.length;A++){let L=y[A];if(L.setSize)L.setSize(E,g);if(v&&L.needsDepthTexture===!0&&L.setDepthTexture)L.setDepthTexture(l)}},this.begin=function(T,E){if(m)return!1;if(T.toneMapping===kn&&y.length===0)return!1;if(x=E,E!==null){let{width:g,height:v}=E;if(a.width!==g||a.height!==v)this.setSize(g,v)}if(_===!1)T.setRenderTarget(a);return f=T.toneMapping,T.toneMapping=kn,!0},this.hasRenderPass=function(){return _},this.end=function(T,E){T.toneMapping=f,m=!0;let g=a,v=o;for(let A=0;A<y.length;A++){let L=y[A];if(L.enabled===!1)continue;if(L.render(T,v,g,E),L.needsSwap!==!1)g=v,v=v===o?c:o}if(b!==T.outputColorSpace||S!==T.toneMapping){if(b=T.outputColorSpace,S=T.toneMapping,u.defines={},qe.getTransfer(b)===ht)u.defines.SRGB_TRANSFER="";let A=Mx[S];if(A)u.defines[A]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,T.setRenderTarget(x),T.render(d,p),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(c!==null)c.dispose();h.dispose(),u.dispose()}}var cf=new xt,lf=new zi(1,1),hf=new fo(1),uf=new no,df=new Pl,ff=new uo,zd=[],Gd=[],Hd=new Float32Array(16),Vd=new Float32Array(9),Wd=new Float32Array(4);function rr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=zd[s];if(r===void 0)r=new Float32Array(s),zd[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Ft(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Nt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Ao(e,t){let n=Gd[t];if(n===void 0)n=new Int32Array(t),Gd[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Tx(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Ax(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Ft(n,t))return;e.uniform2fv(this.addr,t),Nt(n,t)}}function Ex(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Ft(n,t))return;e.uniform3fv(this.addr,t),Nt(n,t)}}function Rx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Ft(n,t))return;e.uniform4fv(this.addr,t),Nt(n,t)}}function Cx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ft(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Nt(n,t)}else{if(Ft(n,i))return;Wd.set(i),e.uniformMatrix2fv(this.addr,!1,Wd),Nt(n,i)}}function Px(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ft(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Nt(n,t)}else{if(Ft(n,i))return;Vd.set(i),e.uniformMatrix3fv(this.addr,!1,Vd),Nt(n,i)}}function Ix(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ft(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Nt(n,t)}else{if(Ft(n,i))return;Hd.set(i),e.uniformMatrix4fv(this.addr,!1,Hd),Nt(n,i)}}function Lx(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function Dx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Ft(n,t))return;e.uniform2iv(this.addr,t),Nt(n,t)}}function Fx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Ft(n,t))return;e.uniform3iv(this.addr,t),Nt(n,t)}}function Nx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Ft(n,t))return;e.uniform4iv(this.addr,t),Nt(n,t)}}function Ux(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Ox(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Ft(n,t))return;e.uniform2uiv(this.addr,t),Nt(n,t)}}function kx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Ft(n,t))return;e.uniform3uiv(this.addr,t),Nt(n,t)}}function Bx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Ft(n,t))return;e.uniform4uiv(this.addr,t),Nt(n,t)}}function Eo(e){if(e.version===0)e.compareFunction=Sl,e.needsUpdate=!0;return e}function zx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Eo(lf);else r=cf;n.setTexture2D(t||r,s)}function Gx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||df,s)}function Hx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Eo(hf);else r=ff;n.setTextureCube(t||r,s)}function Vx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||uf,s)}function Wx(e){switch(e){case 5126:return Tx;case 35664:return Ax;case 35665:return Ex;case 35666:return Rx;case 35674:return Cx;case 35675:return Px;case 35676:return Ix;case 5124:case 35670:return Lx;case 35667:case 35671:return Dx;case 35668:case 35672:return Fx;case 35669:case 35673:return Nx;case 5125:return Ux;case 36294:return Ox;case 36295:return kx;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Vx}}function qx(e,t){e.uniform1fv(this.addr,t)}function Xx(e,t){let n=rr(t,this.size,2);e.uniform2fv(this.addr,n)}function Yx(e,t){let n=rr(t,this.size,3);e.uniform3fv(this.addr,n)}function jx(e,t){let n=rr(t,this.size,4);e.uniform4fv(this.addr,n)}function Kx(e,t){let n=rr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Jx(e,t){let n=rr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Zx(e,t){let n=rr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function $x(e,t){e.uniform1iv(this.addr,t)}function Qx(e,t){e.uniform2iv(this.addr,t)}function e_(e,t){e.uniform3iv(this.addr,t)}function t_(e,t){e.uniform4iv(this.addr,t)}function n_(e,t){e.uniform1uiv(this.addr,t)}function i_(e,t){e.uniform2uiv(this.addr,t)}function s_(e,t){e.uniform3uiv(this.addr,t)}function r_(e,t){e.uniform4uiv(this.addr,t)}function a_(e,t,n){let i=this.cache,s=t.length,r=Ao(n,s);if(!Ft(i,r))e.uniform1iv(this.addr,r),Nt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=Eo(lf);else a=cf;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function o_(e,t,n){let i=this.cache,s=t.length,r=Ao(n,s);if(!Ft(i,r))e.uniform1iv(this.addr,r),Nt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||df,r[a])}function c_(e,t,n){let i=this.cache,s=t.length,r=Ao(n,s);if(!Ft(i,r))e.uniform1iv(this.addr,r),Nt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=Eo(hf);else a=ff;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function l_(e,t,n){let i=this.cache,s=t.length,r=Ao(n,s);if(!Ft(i,r))e.uniform1iv(this.addr,r),Nt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||uf,r[a])}function h_(e){switch(e){case 5126:return qx;case 35664:return Xx;case 35665:return Yx;case 35666:return jx;case 35674:return Kx;case 35675:return Jx;case 35676:return Zx;case 5124:case 35670:return $x;case 35667:case 35671:return Qx;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return l_}}class pf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wx(t.type)}}class mf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h_(t.type)}}class gf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var jl=/(\w+)(\])?(\[|\.)?/g;function qd(e,t){e.seq.push(t),e.map[t.id]=t}function u_(e,t,n){let i=e.name,s=i.length;jl.lastIndex=0;while(!0){let r=jl.exec(i),a=jl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c)o=o|0;if(l===void 0||l==="["&&a+2===s){qd(n,l===void 0?new pf(o,e,t):new mf(o,e,t));break}else{let u=n.map[o];if(u===void 0)u=new gf(o),qd(n,u);n=u}}}class jr{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);u_(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Xd(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var d_=37297,f_=0;function p_(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Yd=new Oe;function m_(e){qe._getMatrix(Yd,qe.workingColorSpace,e);let t=`mat3( ${Yd.elements.map((n)=>n.toFixed(4))} )`;switch(qe.getTransfer(e)){case _l:return[t,"LinearTransferOETF"];case ht:return[t,"sRGBTransferOETF"];default:return Ee("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function jd(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+p_(e.getShaderSource(t),o)}else return r}function g_(e,t){let n=m_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var b_={[Ec]:"Linear",[Rc]:"Reinhard",[Cc]:"Cineon",[Pc]:"ACESFilmic",[Lc]:"AgX",[Dc]:"Neutral",[Ic]:"Custom"};function x_(e,t){let n=b_[t];if(n===void 0)return Ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var wo=new G;function __(){qe.getLuminanceCoefficients(wo);let e=wo.x.toFixed(4),t=wo.y.toFixed(4),n=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function v_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function y_(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function S_(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Yr(e){return e!==""}function Kd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(e){return e.replace(M_,w_)}function w_(e,t){let n=We[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jl(n)}var T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zd(e){return e.replace(T_,A_)}function A_(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $d(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var E_={[Ws]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function R_(e){return E_[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var C_={[Ys]:"ENVMAP_MODE_REFRACTION"};function P_(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return C_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var I_={[rd]:"ENVMAP_BLENDING_MULTIPLY",[ad]:"ENVMAP_BLENDING_MIX",[od]:"ENVMAP_BLENDING_ADD"};function L_(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return I_[e.combine]||"ENVMAP_BLENDING_NONE"}function D_(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,c=R_(n),l=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=P_(n),u=L_(n),d=v_(n),p=y_(r),b=s.createProgram(),S,m,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Yr).join(`
`),S.length>0)S+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Yr).join(`
`),m.length>0)m+=`
`}else S=[$d(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),m=[$d(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==kn?"#define TONE_MAPPING":"",n.toneMapping!==kn?We.tonemapping_pars_fragment:"",n.toneMapping!==kn?x_("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,g_("linearToOutputTexel",n.outputColorSpace),__(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Yr).join(`
`);if(a=Jl(a),a=Kd(a,n),a=Jd(a,n),o=Jl(o),o=Kd(o,n),o=Jd(o,n),a=Zd(a),o=Zd(o),n.isRawShaderMaterial!==!0)f=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",n.glslVersion===vi?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===vi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let x=f+S+a,y=f+m+o,_=Xd(s,s.VERTEX_SHADER,x),T=Xd(s,s.FRAGMENT_SHADER,y);if(s.attachShader(b,_),s.attachShader(b,T),n.index0AttributeName!==void 0)s.bindAttribLocation(b,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(b,0,"position");s.linkProgram(b);function E(L){if(e.debug.checkShaderErrors){let R=s.getProgramInfoLog(b)||"",I=s.getShaderInfoLog(_)||"",O=s.getShaderInfoLog(T)||"",C=R.trim(),F=I.trim(),k=O.trim(),D=!0,X=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(D=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,b,_,T);else{let z=jd(s,_,"vertex"),J=jd(s,T,"fragment");Fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+C+`
`+z+`
`+J)}else if(C!=="")Ee("WebGLProgram: Program Info Log:",C);else if(F===""||k==="")X=!1;if(X)L.diagnostics={runnable:D,programLog:C,vertexShader:{log:F,prefix:S},fragmentShader:{log:k,prefix:m}}}s.deleteShader(_),s.deleteShader(T),g=new jr(s,b),v=S_(s,b)}let g;this.getUniforms=function(){if(g===void 0)E(this);return g};let v;this.getAttributes=function(){if(v===void 0)E(this);return v};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=s.getProgramParameter(b,d_);return A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=f_++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=_,this.fragmentShader=T,this}var F_=0;class bf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new xf(e),t.set(e,n);return n}}class xf{constructor(e){this.id=F_++,this.code=e,this.usedTimes=0}}function N_(e){return e===fs||e===Za||e===$a}function U_(e,t,n,i,s,r){let a=new io,o=new bf,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){if(c.add(g),g===0)return"uv";return`uv${g}`}function b(g,v,A,L,R,I){let O=L.fog,C=R.geometry,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?L.environment:null,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,D=t.get(g.envMap||F,k),X=d[g.type],z=i.precision;if(g.precision!==null){if(z=i.getMaxPrecision(g.precision),z!==g.precision)Ee("WebGLProgram.getParameters:",g.precision,"not supported, using",z,"instead.")}let J=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ee=J!==void 0?J.length:0,fe=0;if(C.morphAttributes.position!==void 0)fe=1;if(C.morphAttributes.normal!==void 0)fe=2;if(C.morphAttributes.color!==void 0)fe=3;let j,ie,_e,Re;if(X){let be=ni[X];j=be.vertexShader,ie=be.fragmentShader}else{j=g.vertexShader,ie=g.fragmentShader;let be=o.getVertexShaderStage(g),ct=o.getFragmentShaderStage(g);o.update(g,be,ct),_e=be.id,Re=ct.id}let Le=e.getRenderTarget(),Me=e.state.buffers.depth.getReversed(),st=R.isInstancedMesh===!0,Ye=R.isBatchedMesh===!0,He=!!g.map,gt=!!g.matcap,$e=!!D,Mt=$e&&D.isPMREMTexture===!0,At=!!g.aoMap,un=!!g.lightMap,xn=!!g.bumpMap&&g.wireframe===!1,Et=!!g.normalMap,Xt=!!g.displacementMap,dn=!!g.emissiveMap,fn=!!g.metalnessMap,Ln=!!g.roughnessMap,B=g.anisotropy>0,Dn=g.clearcoat>0,ot=g.diffuseRoughness>0,Ut=g.dispersion>0,pe=g.retroreflectivity>0,ft=g.iridescence>0,De=g.sheen>0,ke=g.transmission>0,Yt=B&&!!g.anisotropyMap,P=Dn&&!!g.clearcoatMap,M=Dn&&!!g.clearcoatNormalMap,H=Dn&&!!g.clearcoatRoughnessMap,se=ot&&!!g.diffuseRoughnessMap,ne=ft&&!!g.iridescenceMap,oe=ft&&!!g.iridescenceThicknessMap,he=De&&!!g.sheenColorMap,Y=De&&!!g.sheenRoughnessMap,Q=!!g.specularMap,ce=!!g.specularColorMap,N=!!g.specularIntensityMap,Z=ke&&!!g.transmissionMap,K=ke&&!!g.thicknessMap,re=!!g.gradientMap,ae=!!g.alphaMap,de=g.alphaTest>0,Ce=!!g.alphaHash,Ae=!!g.extensions,ge=kn;if(g.toneMapped){if(Le===null||Le.isXRRenderTarget===!0)ge=e.toneMapping}let Pe=Mt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Ve={shaderID:X,shaderType:g.type,shaderName:g.name,vertexShader:j,fragmentShader:ie,defines:g.defines,customVertexShaderID:_e,customFragmentShaderID:Re,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:z,batching:Ye,batchingColor:Ye&&R._colorsTexture!==null,instancing:st,instancingColor:st&&R.instanceColor!==null,instancingMorph:st&&R.morphTexture!==null,outputColorSpace:Le===null?e.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:He,matcap:gt,envMap:$e,envMapMode:$e&&D.mapping,envMapPMREM:Mt,envMapMaxLod:Mt?Pe.length-1:null,envMapSize:Mt?Pe[0].width:null,aoMap:At,lightMap:un,bumpMap:xn,normalMap:Et,displacementMap:Xt,emissiveMap:dn,normalMapObjectSpace:Et&&g.normalMapType===md,normalMapTangentSpace:Et&&g.normalMapType===xl,packedNormalMap:Et&&g.normalMapType===xl&&N_(g.normalMap.format),metalnessMap:fn,roughnessMap:Ln,anisotropy:B,anisotropyMap:Yt,clearcoat:Dn,clearcoatMap:P,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:ot,diffuseRoughnessMap:se,dispersion:Ut,retroreflection:pe,iridescence:ft,iridescenceMap:ne,iridescenceThicknessMap:oe,sheen:De,sheenColorMap:he,sheenRoughnessMap:Y,specularMap:Q,specularColorMap:ce,specularIntensityMap:N,transmission:ke,transmissionMap:Z,thicknessMap:K,gradientMap:re,opaque:g.transparent===!1&&g.blending===Rr&&g.alphaToCoverage===!1,alphaMap:ae,alphaTest:de,alphaHash:Ce,combine:g.combine,mapUv:He&&p(g.map.channel),aoMapUv:At&&p(g.aoMap.channel),lightMapUv:un&&p(g.lightMap.channel),bumpMapUv:xn&&p(g.bumpMap.channel),normalMapUv:Et&&p(g.normalMap.channel),displacementMapUv:Xt&&p(g.displacementMap.channel),emissiveMapUv:dn&&p(g.emissiveMap.channel),metalnessMapUv:fn&&p(g.metalnessMap.channel),roughnessMapUv:Ln&&p(g.roughnessMap.channel),anisotropyMapUv:Yt&&p(g.anisotropyMap.channel),clearcoatMapUv:P&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:he&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:Y&&p(g.sheenRoughnessMap.channel),specularMapUv:Q&&p(g.specularMap.channel),specularColorMapUv:ce&&p(g.specularColorMap.channel),specularIntensityMapUv:N&&p(g.specularIntensityMap.channel),transmissionMapUv:Z&&p(g.transmissionMap.channel),thicknessMapUv:K&&p(g.thicknessMap.channel),alphaMapUv:ae&&p(g.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Et||B),vertexNormals:!!C.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!C.attributes.uv&&(He||ae),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||C.attributes.normal===void 0&&Et===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Me,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:fe,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:I.filter((be)=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:ge,decodeVideoTexture:He&&g.map.isVideoTexture===!0&&qe.getTransfer(g.map.colorSpace)===ht,decodeVideoTextureEmissive:dn&&g.emissiveMap.isVideoTexture===!0&&qe.getTransfer(g.emissiveMap.colorSpace)===ht,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===_t,flipSided:g.side===$t,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ae&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&g.extensions.multiDraw===!0||Ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function S(g){let v=[];if(g.shaderID)v.push(g.shaderID);else v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID);if(g.defines!==void 0)for(let A in g.defines)v.push(A),v.push(g.defines[A]);if(g.isRawShaderMaterial===!1)m(v,g),f(v,g),v.push(e.outputColorSpace);return v.push(g.customProgramCacheKey),v.join()}function m(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapPMREM),g.push(v.envMapMaxLod),g.push(v.envMapSize),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.diffuseRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.numSunLights),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numSunLightShadows),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbes),g.push(v.numLightProbeGrids),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function f(g,v){if(a.disableAll(),v.instancing)a.enable(0);if(v.instancingColor)a.enable(1);if(v.instancingMorph)a.enable(2);if(v.matcap)a.enable(3);if(v.envMap)a.enable(4);if(v.normalMapObjectSpace)a.enable(5);if(v.normalMapTangentSpace)a.enable(6);if(v.clearcoat)a.enable(7);if(v.iridescence)a.enable(8);if(v.alphaTest)a.enable(9);if(v.vertexColors)a.enable(10);if(v.vertexAlphas)a.enable(11);if(v.vertexUv1s)a.enable(12);if(v.vertexUv2s)a.enable(13);if(v.vertexUv3s)a.enable(14);if(v.vertexTangents)a.enable(15);if(v.anisotropy)a.enable(16);if(v.alphaHash)a.enable(17);if(v.batching)a.enable(18);if(v.dispersion)a.enable(19);if(v.retroreflection)a.enable(24);if(v.diffuseRoughness)a.enable(25);if(v.batchingColor)a.enable(20);if(v.gradientMap)a.enable(21);if(v.packedNormalMap)a.enable(22);if(v.vertexNormals)a.enable(23);if(g.push(a.mask),a.disableAll(),v.fog)a.enable(0);if(v.useFog)a.enable(1);if(v.flatShading)a.enable(2);if(v.logarithmicDepthBuffer)a.enable(3);if(v.reversedDepthBuffer)a.enable(4);if(v.skinning)a.enable(5);if(v.morphTargets)a.enable(6);if(v.morphNormals)a.enable(7);if(v.morphColors)a.enable(8);if(v.premultipliedAlpha)a.enable(9);if(v.shadowMapEnabled)a.enable(10);if(v.doubleSided)a.enable(11);if(v.flipSided)a.enable(12);if(v.useDepthPacking)a.enable(13);if(v.dithering)a.enable(14);if(v.transmission)a.enable(15);if(v.sheen)a.enable(16);if(v.opaque)a.enable(17);if(v.pointsUvs)a.enable(18);if(v.decodeVideoTexture)a.enable(19);if(v.decodeVideoTextureEmissive)a.enable(20);if(v.alphaToCoverage)a.enable(21);if(v.numLightProbeGrids>0)a.enable(22);if(v.hasPositionAttribute)a.enable(23);g.push(a.mask)}function x(g){let v=d[g.type],A;if(v){let L=ni[v];A=Ed.clone(L.uniforms)}else A=g.uniforms;return A}function y(g,v){let A=h.get(v);if(A!==void 0)++A.usedTimes;else A=new D_(e,v,g,s),l.push(A),h.set(v,A);return A}function _(g){if(--g.usedTimes===0){let v=l.indexOf(g);l[v]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function E(){o.dispose()}return{getParameters:b,getProgramCacheKey:S,getUniforms:x,acquireProgram:y,releaseProgram:_,releaseShaderCache:T,programs:l,dispose:E}}function O_(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,c){e.get(a)[o]=c}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function k_(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Qd(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function ef(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d){let p=0;if(d.isInstancedMesh)p+=2;if(d.isSkinnedMesh)p+=1;return p}function o(d,p,b,S,m,f){let x=e[t];if(x===void 0)x={id:d.id,object:d,geometry:p,material:b,materialVariant:a(d),groupOrder:S,renderOrder:d.renderOrder,z:m,group:f},e[t]=x;else x.id=d.id,x.object=d,x.geometry=p,x.material=b,x.materialVariant=a(d),x.groupOrder=S,x.renderOrder=d.renderOrder,x.z=m,x.group=f;return t++,x}function c(d,p,b,S,m,f,x){if(x.reversedDepth===!0)m=-m;let y=o(d,p,b,S,m,f);if(b.transmission>0)i.push(y);else if(b.transparent===!0)s.push(y);else n.push(y)}function l(d,p,b,S,m,f){let x=o(d,p,b,S,m,f);if(b.transmission>0)i.unshift(x);else if(b.transparent===!0)s.unshift(x);else n.unshift(x)}function h(d,p){if(n.length>1)n.sort(d||k_);if(i.length>1)i.sort(p||Qd);if(s.length>1)s.sort(p||Qd)}function u(){for(let d=t,p=e.length;d<p;d++){let b=e[d];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function B_(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new ef,e.set(i,[a]);else if(s>=r.length)a=new ef,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function z_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new G,color:new Ie};break;case"SpotLight":n={position:new G,direction:new G,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new G,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":n={direction:new G,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":n={color:new Ie,position:new G,halfWidth:new G,halfHeight:new G};break}return e[t.id]=n,n}}}function G_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var H_=0;function V_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function W_(e){let t=new z_,n=G_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new G);let s=new G,r=new Ue,a=new Ue;function o(l){let h=0,u=0,d=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let p=0,b=0,S=0,m=0,f=0,x=0,y=0,_=0,T=0,E=0,g=0,v=0,A=0,L=0;l.sort(V_);for(let I=0,O=l.length;I<O;I++){let C=l[I],{color:F,intensity:k,distance:D}=C,X=null;if(C.shadow&&C.shadow.map)if(C.shadow.map.texture.format===fs)X=C.shadow.map.texture;else X=C.shadow.map.depthTexture||C.shadow.map.texture;if(C.isAmbientLight)h+=F.r*k,u+=F.g*k,d+=F.b*k;else if(C.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(C.sh.coefficients[z],k);L++}else if(C.isSunLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,ee=n.get(C);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[b]=ee,i.sunShadowMap[b]=X;let fe=J.getViewportCount();for(let j=0;j<fe;j++)i.sunShadowMatrix[S+j]=J.getMatrix(j),i.sunShadowCascade[S+j]=J._cascadeData[j];S+=fe,b++}i.sun[p]=z,p++}else if(C.isDirectionalLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,ee=n.get(C);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,i.directionalShadow[m]=ee,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=C.shadow.matrix,T++}i.directional[m]=z,m++}else if(C.isSpotLight){let z=t.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(F).multiplyScalar(k),z.distance=D,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,i.spot[x]=z;let J=C.shadow;if(C.map){if(i.spotLightMap[v]=C.map,v++,J.updateMatrices(C),C.castShadow)A++}if(i.spotLightMatrix[x]=J.matrix,C.castShadow){let ee=n.get(C);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,i.spotShadow[x]=ee,i.spotShadowMap[x]=X,g++}x++}else if(C.isRectAreaLight){let z=t.get(C);z.color.copy(F).multiplyScalar(k),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),i.rectArea[y]=z,y++}else if(C.isPointLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let J=C.shadow,ee=n.get(C);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,ee.shadowCameraNear=J.camera.near,ee.shadowCameraFar=J.camera.far,i.pointShadow[f]=ee,i.pointShadowMap[f]=X,i.pointShadowMatrix[f]=C.shadow.matrix,E++}i.point[f]=z,f++}else if(C.isHemisphereLight){let z=t.get(C);z.skyColor.copy(C.color).multiplyScalar(k),z.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[_]=z,_++}}if(y>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2;else i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;if(R.sunLength!==p||R.directionalLength!==m||R.pointLength!==f||R.spotLength!==x||R.rectAreaLength!==y||R.hemiLength!==_||R.numSunShadows!==b||R.numDirectionalShadows!==T||R.numPointShadows!==E||R.numSpotShadows!==g||R.numSpotMaps!==v||R.numLightProbes!==L)i.sun.length=p,i.directional.length=m,i.spot.length=x,i.rectArea.length=y,i.point.length=f,i.hemi.length=_,i.sunShadow.length=b,i.sunShadowMap.length=b,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+v-A,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=L,R.sunLength=p,R.directionalLength=m,R.pointLength=f,R.spotLength=x,R.rectAreaLength=y,R.hemiLength=_,R.numSunShadows=b,R.numDirectionalShadows=T,R.numPointShadows=E,R.numSpotShadows=g,R.numSpotMaps=v,R.numLightProbes=L,i.version=H_++}function c(l,h){let u=0,d=0,p=0,b=0,S=0,m=0,f=h.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){let _=l[x];if(_.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(f),u++}else if(_.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),d++}else if(_.isSpotLight){let T=i.spot[b];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),b++}else if(_.isRectAreaLight){let T=i.rectArea[S];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(_.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),S++}else if(_.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(f),p++}else if(_.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(f),m++}}}return{setup:o,setupView:c,state:i}}function tf(e){let t=new W_(e),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function a(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function o(u){i.push(u)}function c(){t.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function q_(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new tf(e),t.set(s,[o]);else if(r>=a.length)o=new tf(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var X_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y_=`uniform sampler2D shadow_pass;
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
}`,j_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],K_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],nf=new Ue,Xr=new G,Kl=new G;function J_(e,t,n){let i=new ls,s=new Ne,r=new Ne,a=new je,o=new Dl,c=new Fl,l={},h=n.maxTextureSize,u={[Ui]:$t,[$t]:Ui,[_t]:_t},d=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:X_,fragmentShader:Y_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let b=new St;b.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new tt(b,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let f=this.type;this.render=function(E,g,v){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(E.length===0)return;if(this.type===Iu)Ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws;let A=e.getRenderTarget(),L=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),I=e.state;if(I.setBlending(hs),I.buffers.depth.getReversed()===!0)I.buffers.color.setClear(0,0,0,0);else I.buffers.color.setClear(1,1,1,1);I.buffers.depth.setTest(!0),I.setScissorTest(!1);let O=f!==this.type;if(O)g.traverse(function(C){if(C.material)if(Array.isArray(C.material))C.material.forEach((F)=>F.needsUpdate=!0);else C.material.needsUpdate=!0});for(let C=0,F=E.length;C<F;C++){let k=E[C],D=k.shadow;if(D===void 0){Ee("WebGLShadowMap:",k,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let X=D.getFrameExtents();if(s.multiply(X),r.copy(D.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/X.x),s.x=r.x*X.x,D.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/X.y),s.y=r.y*X.y,D.mapSize.y=r.y}let z=e.state.buffers.depth.getReversed();if(D.camera._reversedDepth=z,D.map===null||O===!0){if(D.map!==null){if(D.map.depthTexture!==null)D.map.depthTexture.dispose(),D.map.depthTexture=null;D.map.dispose()}if(this.type===qs){if(k.isPointLight){Ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new pn(s.x,s.y,{format:fs,type:Zn,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),D.map.texture.name=k.name+".shadowMap",D.map.depthTexture=new zi(s.x,s.y,_i),D.map.depthTexture.name=k.name+".shadowMapDepth",D.map.depthTexture.format=Ks,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Bn,D.map.depthTexture.magFilter=Bn}else{if(k.isPointLight)D.map=new To(s.x),D.map.depthTexture=new fo(s.x,Oi);else D.map=new pn(s.x,s.y),D.map.depthTexture=new zi(s.x,s.y,Oi);if(D.map.depthTexture.name=k.name+".shadowMap",D.map.depthTexture.format=Ks,this.type===Ws)D.map.depthTexture.compareFunction=z?yl:vl,D.map.depthTexture.minFilter=Pt,D.map.depthTexture.magFilter=Pt;else D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Bn,D.map.depthTexture.magFilter=Bn}D.camera.updateProjectionMatrix()}if(D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y))D.map.setSize(s.x,s.y);let J=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();if(k.isPointLight!==!0)D.updateMatrices(k,v);let ee=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:v.layers;for(let fe=0;fe<J;fe++){let j=D.getCamera(fe);if(k.isPointLight){let{camera:ie,matrix:_e}=D,Re=k.distance||ie.far;if(Re!==ie.far)ie.far=Re,ie.updateProjectionMatrix();Xr.setFromMatrixPosition(k.matrixWorld),ie.position.copy(Xr),Kl.copy(ie.position),Kl.add(j_[fe]),ie.up.copy(K_[fe]),ie.lookAt(Kl),ie.updateMatrixWorld(),_e.makeTranslation(-Xr.x,-Xr.y,-Xr.z),nf.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),D._frustum.setFromProjectionMatrix(nf,ie.coordinateSystem,ie.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)e.setRenderTarget(D.map,fe),e.clear();else{if(fe===0)e.setRenderTarget(D.map),e.clear();let ie=D.getViewport(fe);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),I.viewport(a)}i=D.getFrustum(fe),_(g,v,j,k,ee,this.type)}if(D.isPointLightShadow!==!0&&this.type===qs)x(D,v);D.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(A,L,R)};function x(E,g){let v=t.update(S);if(d.defines.VSM_SAMPLES!==E.blurSamples)d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new pn(s.x,s.y,{format:fs,type:Zn});else if(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)E.mapPass.setSize(E.map.width,E.map.height);d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(g,null,v,d,S,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(g,null,v,p,S,null)}function y(E,g,v,A){let L=null,R=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)L=R;else if(L=v.isPointLight===!0?c:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let I=L.uuid,O=g.uuid,C=l[I];if(C===void 0)C={},l[I]=C;let F=C[O];if(F===void 0)F=L.clone(),C[O]=F,g.addEventListener("dispose",T);L=F}if(L.visible=g.visible,L.wireframe=g.wireframe,A===qs)L.side=g.shadowSide!==null?g.shadowSide:g.side;else L.side=g.shadowSide!==null?g.shadowSide:u[g.side];if(L.alphaMap=g.alphaMap,L.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,L.map=g.map,L.clipShadows=g.clipShadows,L.clippingPlanes=g.clippingPlanes,L.clipIntersection=g.clipIntersection,L.displacementMap=g.displacementMap,L.displacementScale=g.displacementScale,L.displacementBias=g.displacementBias,L.wireframeLinewidth=g.wireframeLinewidth,L.linewidth=g.linewidth,v.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let I=e.properties.get(L);I.light=v}return L}function _(E,g,v,A,L,R){if(E.visible===!1)return;if(E.layers.test(L)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&R===qs)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let C=t.update(E),F=E.material;if(Array.isArray(F)){let k=C.groups;for(let D=0,X=k.length;D<X;D++){let z=k[D],J=F[z.materialIndex];if(J&&J.visible){let ee=y(E,J,A,R);E.onBeforeShadow(e,E,g,v,C,ee,z),e.renderBufferDirect(v,null,C,ee,E,z),E.onAfterShadow(e,E,g,v,C,ee,z)}}}else if(F.visible){let k=y(E,F,A,R);E.onBeforeShadow(e,E,g,v,C,k,null),e.renderBufferDirect(v,null,C,k,E,null),E.onAfterShadow(e,E,g,v,C,k,null)}}}let O=E.children;for(let C=0,F=O.length;C<F;C++)_(O[C],g,v,A,L,R)}function T(E){E.target.removeEventListener("dispose",T);for(let v in l){let A=l[v],L=E.target.uuid;if(L in A)A[L].dispose(),delete A[L]}}}function Z_(e,t){function n(){let N=!1,Z=new je,K=null,re=new je(0,0,0,0);return{setMask:function(ae){if(K!==ae&&!N)e.colorMask(ae,ae,ae,ae),K=ae},setLocked:function(ae){N=ae},setClear:function(ae,de,Ce,Ae,ge){if(ge===!0)ae*=Ae,de*=Ae,Ce*=Ae;if(Z.set(ae,de,Ce,Ae),re.equals(Z)===!1)e.clearColor(ae,de,Ce,Ae),re.copy(Z)},reset:function(){N=!1,K=null,re.set(-1,0,0,0)}}}function i(){let N=!1,Z=!1,K=null,re=null,ae=null;return{setReversed:function(de){if(Z!==de){let Ce=t.get("EXT_clip_control");if(de)Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT);else Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT);Z=de;let Ae=ae;ae=null,this.setClear(Ae)}},getReversed:function(){return Z},setTest:function(de){if(de)Me(e.DEPTH_TEST);else st(e.DEPTH_TEST)},setMask:function(de){if(K!==de&&!N)e.depthMask(de),K=de},setFunc:function(de){if(Z)de=Td[de];if(re!==de){switch(de){case $u:e.depthFunc(e.NEVER);break;case Qu:e.depthFunc(e.ALWAYS);break;case ed:e.depthFunc(e.LESS);break;case Ac:e.depthFunc(e.LEQUAL);break;case td:e.depthFunc(e.EQUAL);break;case nd:e.depthFunc(e.GEQUAL);break;case id:e.depthFunc(e.GREATER);break;case sd:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}re=de}},setLocked:function(de){N=de},setClear:function(de){if(ae!==de){if(ae=de,Z)de=1-de;e.clearDepth(de)}},reset:function(){N=!1,K=null,re=null,ae=null,Z=!1}}}function s(){let N=!1,Z=null,K=null,re=null,ae=null,de=null,Ce=null,Ae=null,ge=null;return{setTest:function(Pe){if(!N)if(Pe)Me(e.STENCIL_TEST);else st(e.STENCIL_TEST)},setMask:function(Pe){if(Z!==Pe&&!N)e.stencilMask(Pe),Z=Pe},setFunc:function(Pe,Ve,be){if(K!==Pe||re!==Ve||ae!==be)e.stencilFunc(Pe,Ve,be),K=Pe,re=Ve,ae=be},setOp:function(Pe,Ve,be){if(de!==Pe||Ce!==Ve||Ae!==be)e.stencilOp(Pe,Ve,be),de=Pe,Ce=Ve,Ae=be},setLocked:function(Pe){N=Pe},setClear:function(Pe){if(ge!==Pe)e.clearStencil(Pe),ge=Pe},reset:function(){N=!1,Z=null,K=null,re=null,ae=null,de=null,Ce=null,Ae=null,ge=null}}}let r=new n,a=new i,o=new s,c={},l=new WeakMap,h={},u={},d={},p=new WeakMap,b=[],S=null,m=!1,f=null,x=null,y=null,_=null,T=null,E=null,g=null,v=new Ie(0,0,0),A=0,L=!1,R=null,I=null,O=null,C=null,F=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,X=0,z=e.getParameter(e.VERSION);if(z.indexOf("WebGL")!==-1)X=parseFloat(/^WebGL (\d)/.exec(z)[1]),D=X>=1;else if(z.indexOf("OpenGL ES")!==-1)X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),D=X>=2;let J=null,ee={},fe=e.getParameter(e.SCISSOR_BOX),j=e.getParameter(e.VIEWPORT),ie=new je().fromArray(fe),_e=new je().fromArray(j);function Re(N,Z,K,re){let ae=new Uint8Array(4),de=e.createTexture();e.bindTexture(N,de),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ce=0;Ce<K;Ce++)if(N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY)e.texImage3D(Z,0,e.RGBA,1,1,re,0,e.RGBA,e.UNSIGNED_BYTE,ae);else e.texImage2D(Z+Ce,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ae);return de}let Le={};Le[e.TEXTURE_2D]=Re(e.TEXTURE_2D,e.TEXTURE_2D,1),Le[e.TEXTURE_CUBE_MAP]=Re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[e.TEXTURE_2D_ARRAY]=Re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Le[e.TEXTURE_3D]=Re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(e.DEPTH_TEST),a.setFunc(Ac),xn(!1),Et(Mc),Me(e.CULL_FACE),At(hs);function Me(N){if(h[N]!==!0)e.enable(N),h[N]=!0}function st(N){if(h[N]!==!1)e.disable(N),h[N]=!1}function Ye(N,Z){if(d[N]!==Z){if(e.bindFramebuffer(N,Z),d[N]=Z,N===e.DRAW_FRAMEBUFFER)d[e.FRAMEBUFFER]=Z;if(N===e.FRAMEBUFFER)d[e.DRAW_FRAMEBUFFER]=Z;return!0}return!1}function He(N,Z){let K=b,re=!1;if(N){if(K=p.get(Z),K===void 0)K=[],p.set(Z,K);let ae=N.textures;if(K.length!==ae.length||K[0]!==e.COLOR_ATTACHMENT0){for(let de=0,Ce=ae.length;de<Ce;de++)K[de]=e.COLOR_ATTACHMENT0+de;K.length=ae.length,re=!0}}else if(K[0]!==e.BACK)K[0]=e.BACK,re=!0;if(re)e.drawBuffers(K)}function gt(N){if(S!==N)return e.useProgram(N),S=N,!0;return!1}let $e={[Xs]:e.FUNC_ADD,[Du]:e.FUNC_SUBTRACT,[Fu]:e.FUNC_REVERSE_SUBTRACT};$e[Nu]=e.MIN,$e[Uu]=e.MAX;let Mt={[Ou]:e.ZERO,[ku]:e.ONE,[Bu]:e.SRC_COLOR,[Gu]:e.SRC_ALPHA,[Yu]:e.SRC_ALPHA_SATURATE,[qu]:e.DST_COLOR,[Vu]:e.DST_ALPHA,[zu]:e.ONE_MINUS_SRC_COLOR,[Hu]:e.ONE_MINUS_SRC_ALPHA,[Xu]:e.ONE_MINUS_DST_COLOR,[Wu]:e.ONE_MINUS_DST_ALPHA,[ju]:e.CONSTANT_COLOR,[Ku]:e.ONE_MINUS_CONSTANT_COLOR,[Ju]:e.CONSTANT_ALPHA,[Zu]:e.ONE_MINUS_CONSTANT_ALPHA};function At(N,Z,K,re,ae,de,Ce,Ae,ge,Pe){if(N===hs){if(m===!0)st(e.BLEND),m=!1;return}if(m===!1)Me(e.BLEND),m=!0;if(N!==Lu){if(N!==f||Pe!==L){if(x!==Xs||T!==Xs)e.blendEquation(e.FUNC_ADD),x=Xs,T=Xs;if(Pe)switch(N){case Rr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ha:e.blendFunc(e.ONE,e.ONE);break;case wc:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Tc:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Fe("WebGLState: Invalid blending: ",N);break}else switch(N){case Rr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ha:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case wc:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tc:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",N);break}y=null,_=null,E=null,g=null,v.set(0,0,0),A=0,f=N,L=Pe}return}if(ae=ae||Z,de=de||K,Ce=Ce||re,Z!==x||ae!==T)e.blendEquationSeparate($e[Z],$e[ae]),x=Z,T=ae;if(K!==y||re!==_||de!==E||Ce!==g)e.blendFuncSeparate(Mt[K],Mt[re],Mt[de],Mt[Ce]),y=K,_=re,E=de,g=Ce;if(Ae.equals(v)===!1||ge!==A)e.blendColor(Ae.r,Ae.g,Ae.b,ge),v.copy(Ae),A=ge;f=N,L=!1}function un(N,Z){N.side===_t?st(e.CULL_FACE):Me(e.CULL_FACE);let K=N.side===$t;if(Z)K=!K;xn(K),N.blending===Rr&&N.transparent===!1?At(hs):At(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let re=N.stencilWrite;if(o.setTest(re),re)o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass);dn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Me(e.SAMPLE_ALPHA_TO_COVERAGE):st(e.SAMPLE_ALPHA_TO_COVERAGE)}function xn(N){if(R!==N){if(N)e.frontFace(e.CW);else e.frontFace(e.CCW);R=N}}function Et(N){if(N!==Cu){if(Me(e.CULL_FACE),N!==I)if(N===Mc)e.cullFace(e.BACK);else if(N===Pu)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else st(e.CULL_FACE);I=N}function Xt(N){if(N!==O){if(D)e.lineWidth(N);O=N}}function dn(N,Z,K){if(N){if(Me(e.POLYGON_OFFSET_FILL),C!==Z||F!==K){if(C=Z,F=K,a.getReversed())Z=-Z,K=-K;e.polygonOffset(Z,K)}}else st(e.POLYGON_OFFSET_FILL)}function fn(N){if(N)Me(e.SCISSOR_TEST);else st(e.SCISSOR_TEST)}function Ln(N){if(N===void 0)N=e.TEXTURE0+k-1;if(J!==N)e.activeTexture(N),J=N}function B(N,Z,K){if(K===void 0)if(J===null)K=e.TEXTURE0+k-1;else K=J;let re=ee[K];if(re===void 0)re={type:void 0,texture:void 0},ee[K]=re;if(re.type!==N||re.texture!==Z){if(J!==K)e.activeTexture(K),J=K;e.bindTexture(N,Z||Le[N]),re.type=N,re.texture=Z}}function Dn(){let N=ee[J];if(N!==void 0&&N.type!==void 0)e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0}function ot(){try{e.compressedTexImage2D(...arguments)}catch(N){Fe("WebGLState:",N)}}function Ut(){try{e.compressedTexImage3D(...arguments)}catch(N){Fe("WebGLState:",N)}}function pe(){try{e.texSubImage2D(...arguments)}catch(N){Fe("WebGLState:",N)}}function ft(){try{e.texSubImage3D(...arguments)}catch(N){Fe("WebGLState:",N)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(N){Fe("WebGLState:",N)}}function ke(){try{e.compressedTexSubImage3D(...arguments)}catch(N){Fe("WebGLState:",N)}}function Yt(){try{e.texStorage2D(...arguments)}catch(N){Fe("WebGLState:",N)}}function P(){try{e.texStorage3D(...arguments)}catch(N){Fe("WebGLState:",N)}}function M(){try{e.texImage2D(...arguments)}catch(N){Fe("WebGLState:",N)}}function H(){try{e.texImage3D(...arguments)}catch(N){Fe("WebGLState:",N)}}function se(N){if(u[N]!==void 0)return u[N];else return e.getParameter(N)}function ne(N,Z){if(u[N]!==Z)e.pixelStorei(N,Z),u[N]=Z}function oe(N){if(ie.equals(N)===!1)e.scissor(N.x,N.y,N.z,N.w),ie.copy(N)}function he(N){if(_e.equals(N)===!1)e.viewport(N.x,N.y,N.z,N.w),_e.copy(N)}function Y(N,Z){let K=l.get(Z);if(K===void 0)K=new WeakMap,l.set(Z,K);let re=K.get(N);if(re===void 0)re=e.getUniformBlockIndex(Z,N.name),e.uniformBlockBinding(Z,re,re),K.set(N,re)}function Q(N,Z,K){let ae=l.get(Z).get(N);if(c[ae]!==K)e.bindBufferBase(e.UNIFORM_BUFFER,ae,K),c[ae]=K}function ce(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,ee={},d={},c={},p=new WeakMap,b=[],S=null,m=!1,f=null,x=null,y=null,_=null,T=null,E=null,g=null,v=new Ie(0,0,0),A=0,L=!1,R=null,I=null,O=null,C=null,F=null,ie.set(0,0,e.canvas.width,e.canvas.height),_e.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:st,bindFramebuffer:Ye,drawBuffers:He,useProgram:gt,setBlending:At,setMaterial:un,setFlipSided:xn,setCullFace:Et,setLineWidth:Xt,setPolygonOffset:dn,setScissorTest:fn,activeTexture:Ln,bindTexture:B,unbindTexture:Dn,compressedTexImage2D:ot,compressedTexImage3D:Ut,texImage2D:M,texImage3D:H,pixelStorei:ne,getParameter:se,updateUBOMapping:Y,uniformBlockBinding:Q,texStorage2D:Yt,texStorage3D:P,texSubImage2D:pe,texSubImage3D:ft,compressedTexSubImage2D:De,compressedTexSubImage3D:ke,scissor:oe,viewport:he,reset:ce}}function $_(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,h=new WeakMap,u=new Set,d,p=new WeakMap,b=new Set,S=new FinalizationRegistry((P)=>b.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(P){}function f(P,M){return m?new OffscreenCanvas(P,M):Gs("canvas")}function x(P,M,H){let se=1,ne=Yt(P);if(ne.width>H||ne.height>H)se=H/Math.max(ne.width,ne.height);if(se<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let oe=Math.floor(se*ne.width),he=Math.floor(se*ne.height);if(d===void 0)d=f(oe,he);let Y=M?f(oe,he):d;return Y.width=oe,Y.height=he,Y.getContext("2d").drawImage(P,0,0,oe,he),Ee("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+oe+"x"+he+")."),Y}else{if("data"in P)Ee("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+").");return P}return P}function y(P){return P.generateMipmaps}function _(P){e.generateMipmap(P)}function T(P){if(P.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(P.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function E(P,M,H,se,ne,oe=!1){if(P!==null){if(e[P]!==void 0)return e[P];Ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let he;if(se){if(he=t.get("EXT_texture_norm16"),!he)Ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Y=M;if(M===e.RED){if(H===e.FLOAT)Y=e.R32F;if(H===e.HALF_FLOAT)Y=e.R16F;if(H===e.UNSIGNED_BYTE)Y=e.R8;if(H===e.UNSIGNED_SHORT&&he)Y=he.R16_EXT;if(H===e.SHORT&&he)Y=he.R16_SNORM_EXT}if(M===e.RED_INTEGER){if(H===e.UNSIGNED_BYTE)Y=e.R8UI;if(H===e.UNSIGNED_SHORT)Y=e.R16UI;if(H===e.UNSIGNED_INT)Y=e.R32UI;if(H===e.BYTE)Y=e.R8I;if(H===e.SHORT)Y=e.R16I;if(H===e.INT)Y=e.R32I}if(M===e.RG){if(H===e.FLOAT)Y=e.RG32F;if(H===e.HALF_FLOAT)Y=e.RG16F;if(H===e.UNSIGNED_BYTE)Y=e.RG8;if(H===e.UNSIGNED_SHORT&&he)Y=he.RG16_EXT;if(H===e.SHORT&&he)Y=he.RG16_SNORM_EXT}if(M===e.RG_INTEGER){if(H===e.UNSIGNED_BYTE)Y=e.RG8UI;if(H===e.UNSIGNED_SHORT)Y=e.RG16UI;if(H===e.UNSIGNED_INT)Y=e.RG32UI;if(H===e.BYTE)Y=e.RG8I;if(H===e.SHORT)Y=e.RG16I;if(H===e.INT)Y=e.RG32I}if(M===e.RGB_INTEGER){if(H===e.UNSIGNED_BYTE)Y=e.RGB8UI;if(H===e.UNSIGNED_SHORT)Y=e.RGB16UI;if(H===e.UNSIGNED_INT)Y=e.RGB32UI;if(H===e.BYTE)Y=e.RGB8I;if(H===e.SHORT)Y=e.RGB16I;if(H===e.INT)Y=e.RGB32I}if(M===e.RGBA_INTEGER){if(H===e.UNSIGNED_BYTE)Y=e.RGBA8UI;if(H===e.UNSIGNED_SHORT)Y=e.RGBA16UI;if(H===e.UNSIGNED_INT)Y=e.RGBA32UI;if(H===e.BYTE)Y=e.RGBA8I;if(H===e.SHORT)Y=e.RGBA16I;if(H===e.INT)Y=e.RGBA32I}if(M===e.RGB){if(H===e.UNSIGNED_SHORT&&he)Y=he.RGB16_EXT;if(H===e.SHORT&&he)Y=he.RGB16_SNORM_EXT;if(H===e.UNSIGNED_INT_5_9_9_9_REV)Y=e.RGB9_E5;if(H===e.UNSIGNED_INT_10F_11F_11F_REV)Y=e.R11F_G11F_B10F}if(M===e.RGBA){let Q=oe?_l:qe.getTransfer(ne);if(H===e.FLOAT)Y=e.RGBA32F;if(H===e.HALF_FLOAT)Y=e.RGBA16F;if(H===e.UNSIGNED_BYTE)Y=Q===ht?e.SRGB8_ALPHA8:e.RGBA8;if(H===e.UNSIGNED_SHORT&&he)Y=he.RGBA16_EXT;if(H===e.SHORT&&he)Y=he.RGBA16_SNORM_EXT;if(H===e.UNSIGNED_SHORT_4_4_4_4)Y=e.RGBA4;if(H===e.UNSIGNED_SHORT_5_5_5_1)Y=e.RGB5_A1}if(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)t.get("EXT_color_buffer_float");return Y}function g(P,M){let H;if(P){if(M===null||M===Oi||M===ds)H=e.DEPTH24_STENCIL8;else if(M===_i)H=e.DEPTH32F_STENCIL8;else if(M===Pr)H=e.DEPTH24_STENCIL8,Ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(M===null||M===Oi||M===ds)H=e.DEPTH_COMPONENT24;else if(M===_i)H=e.DEPTH_COMPONENT32F;else if(M===Pr)H=e.DEPTH_COMPONENT16;return H}function v(P,M){if(y(P)===!0||P.isFramebufferTexture&&P.minFilter!==Bn&&P.minFilter!==Pt)return Math.log2(Math.max(M.width,M.height))+1;else if(P.mipmaps.length>0)return P.mipmaps.length;else if(P.isCompressedTexture&&Array.isArray(P.image))return M.mipmaps.length;else return 1}function A(P){let M=new WeakRef(P);i.get(P).__ref=M,b.add(M),S.register(P,M,M)}function L(P){let M=i.get(P).__ref;if(M===void 0)return;b.delete(M),S.unregister(M)}function R(P){O(P.target)}function I(P){C(P.target)}function O(P){if(P.removeEventListener("dispose",R),L(P),k(P),P.isVideoTexture)h.delete(P);if(P.isHTMLTexture)u.delete(P)}function C(P){P.removeEventListener("dispose",I),L(P),X(P)}function F(){for(let P of b){let M=P.deref();if(M===void 0)continue;if(M.isRenderTarget===!0)C(M);else O(M)}b.clear(),u.clear()}function k(P){let M=i.get(P);if(M.__webglInit===void 0)return;let H=P.source,se=p.get(H);if(se){let ne=se[M.__cacheKey];if(ne.usedTimes--,ne.usedTimes===0)D(P);if(Object.keys(se).length===0)p.delete(H)}i.remove(P)}function D(P){let M=i.get(P);e.deleteTexture(M.__webglTexture);let H=P.source,se=p.get(H);delete se[M.__cacheKey],a.memory.textures--}function X(P){let M=i.get(P);if(M.__depthDisposeCallback)M.__depthDisposeCallback();let H=P.depthTexture;if(H&&H.renderTarget===P)O(H);if(P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(M.__webglFramebuffer[ne]))for(let oe=0;oe<M.__webglFramebuffer[ne].length;oe++)e.deleteFramebuffer(M.__webglFramebuffer[ne][oe]);else e.deleteFramebuffer(M.__webglFramebuffer[ne]);if(M.__webglDepthbuffer)e.deleteRenderbuffer(M.__webglDepthbuffer[ne])}else{if(Array.isArray(M.__webglFramebuffer))for(let ne=0;ne<M.__webglFramebuffer.length;ne++)e.deleteFramebuffer(M.__webglFramebuffer[ne]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer)e.deleteRenderbuffer(M.__webglDepthbuffer);if(M.__webglMultisampledFramebuffer)e.deleteFramebuffer(M.__webglMultisampledFramebuffer);if(M.__webglColorRenderbuffer){for(let ne=0;ne<M.__webglColorRenderbuffer.length;ne++)if(M.__webglColorRenderbuffer[ne])e.deleteRenderbuffer(M.__webglColorRenderbuffer[ne])}if(M.__webglDepthRenderbuffer)e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let se=P.textures;for(let ne=0,oe=se.length;ne<oe;ne++){let he=i.get(se[ne]);if(he.__webglTexture)e.deleteTexture(he.__webglTexture),a.memory.textures--;i.remove(se[ne])}i.remove(P)}let z=0;function J(){z=0}function ee(){return z}function fe(P){z=P}function j(){let P=z;if(P>=s.maxTextures)Ee("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures);return z+=1,P}function ie(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.mipmapsAutoUpdate),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function _e(P,M){let H=i.get(P);if(P.isVideoTexture)De(P);if(P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let se=P.image;if(se===null)Ee("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ee("WebGLRenderer: Texture marked for update but image is incomplete");else{un(H,P,M);return}}else if(P.isExternalTexture)H.__webglTexture=P.sourceTexture?P.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+M)}function Re(P,M){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){un(H,P,M);return}else if(P.isExternalTexture)H.__webglTexture=P.sourceTexture?P.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+M)}function Le(P,M){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){un(H,P,M);return}n.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+M)}function Me(P,M){let H=i.get(P);if(P.version>0&&H.__version!==P.version){xn(H,P,M);return}n.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+M)}let st={[Kn]:e.REPEAT,[Jn]:e.CLAMP_TO_EDGE,[qa]:e.MIRRORED_REPEAT},Ye={[Bn]:e.NEAREST,[Xa]:e.NEAREST_MIPMAP_NEAREST,[us]:e.NEAREST_MIPMAP_LINEAR,[Pt]:e.LINEAR,[js]:e.LINEAR_MIPMAP_NEAREST,[qt]:e.LINEAR_MIPMAP_LINEAR},He={[gd]:e.NEVER,[Sl]:e.ALWAYS,[bd]:e.LESS,[vl]:e.LEQUAL,[xd]:e.EQUAL,[yl]:e.GEQUAL,[_d]:e.GREATER,[vd]:e.NOTEQUAL};function gt(P,M){if(M.type===_i&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Pt||M.magFilter===js||M.magFilter===us||M.magFilter===qt||M.minFilter===Pt||M.minFilter===js||M.minFilter===us||M.minFilter===qt))Ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(P,e.TEXTURE_WRAP_S,st[M.wrapS]),e.texParameteri(P,e.TEXTURE_WRAP_T,st[M.wrapT]),P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)e.texParameteri(P,e.TEXTURE_WRAP_R,st[M.wrapR]);if(e.texParameteri(P,e.TEXTURE_MAG_FILTER,Ye[M.magFilter]),e.texParameteri(P,e.TEXTURE_MIN_FILTER,Ye[M.minFilter]),M.compareFunction)e.texParameteri(P,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(P,e.TEXTURE_COMPARE_FUNC,He[M.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Bn)return;if(M.minFilter!==us&&M.minFilter!==qt)return;if(M.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");e.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function $e(P,M){let H=!1;if(P.__webglInit===void 0)P.__webglInit=!0,M.addEventListener("dispose",R),A(M);let se=M.source,ne=p.get(se);if(ne===void 0)ne={},p.set(se,ne);let oe=ie(M);if(oe!==P.__cacheKey){if(ne[oe]===void 0)ne[oe]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,H=!0;ne[oe].usedTimes++;let he=ne[P.__cacheKey];if(he!==void 0){if(ne[P.__cacheKey].usedTimes--,he.usedTimes===0)D(M)}P.__cacheKey=oe,P.__webglTexture=ne[oe].texture}return H}function Mt(P,M,H){return Math.floor(Math.floor(P/H)/M)}function At(P,M,H,se){let oe=P.updateRanges;if(oe.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,H,se,M.data);else{oe.sort((N,Z)=>N.start-Z.start);let he=0;for(let N=1;N<oe.length;N++){let Z=oe[he],K=oe[N],re=Z.start+Z.count,ae=Mt(K.start,M.width,4),de=Mt(Z.start,M.width,4);if(K.start<=re+1&&ae===de&&Mt(K.start+K.count-1,M.width,4)===ae)Z.count=Math.max(Z.count,K.start+K.count-Z.start);else++he,oe[he]=K}oe.length=he+1;let Y=n.getParameter(e.UNPACK_ROW_LENGTH),Q=n.getParameter(e.UNPACK_SKIP_PIXELS),ce=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let N=0,Z=oe.length;N<Z;N++){let K=oe[N],re=Math.floor(K.start/4),ae=Math.ceil(K.count/4),de=re%M.width,Ce=Math.floor(re/M.width),Ae=ae,ge=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,de),n.pixelStorei(e.UNPACK_SKIP_ROWS,Ce),n.texSubImage2D(e.TEXTURE_2D,0,de,Ce,Ae,1,H,se,M.data)}P.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Y),n.pixelStorei(e.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(e.UNPACK_SKIP_ROWS,ce)}}function un(P,M,H){let se=e.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)se=e.TEXTURE_2D_ARRAY;if(M.isData3DTexture)se=e.TEXTURE_3D;let ne=$e(P,M),oe=M.source;n.bindTexture(se,P.__webglTexture,e.TEXTURE0+H);let he=i.get(oe);if(oe.version!==he.__version||ne===!0){if(n.activeTexture(e.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ge=qe.getPrimaries(qe.workingColorSpace),Pe=M.colorSpace===Rn?null:qe.getPrimaries(M.colorSpace),Ve=M.colorSpace===Rn||ge===Pe?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=x(M.image,!1,s.maxTextureSize);Q=ke(M,Q);let ce=r.convert(M.format,M.colorSpace),N=r.convert(M.type),Z=E(M.internalFormat,ce,N,M.normalized,M.colorSpace,M.isVideoTexture);gt(se,M);let K,re=M.mipmaps,ae=M.isVideoTexture!==!0,de=he.__version===void 0||ne===!0,Ce=oe.dataReady,Ae=v(M,Q);if(M.isDepthTexture){if(Z=g(M.format===ki,M.type),de)if(ae)n.texStorage2D(e.TEXTURE_2D,1,Z,Q.width,Q.height);else n.texImage2D(e.TEXTURE_2D,0,Z,Q.width,Q.height,0,ce,N,null)}else if(M.isDataTexture)if(re.length>0){if(ae&&de)n.texStorage2D(e.TEXTURE_2D,Ae,Z,re[0].width,re[0].height);for(let ge=0,Pe=re.length;ge<Pe;ge++)if(K=re[ge],ae){if(Ce)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,K.width,K.height,ce,N,K.data)}else n.texImage2D(e.TEXTURE_2D,ge,Z,K.width,K.height,0,ce,N,K.data);M.generateMipmaps=!1}else if(ae){if(de)n.texStorage2D(e.TEXTURE_2D,Ae,Z,Q.width,Q.height);if(Ce)At(M,Q,ce,N)}else n.texImage2D(e.TEXTURE_2D,0,Z,Q.width,Q.height,0,ce,N,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(ae&&de)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,Z,re[0].width,re[0].height,Q.depth);for(let ge=0,Pe=re.length;ge<Pe;ge++)if(K=re[ge],M.format!==zn)if(ce!==null)if(ae){if(Ce)if(M.layerUpdates.size>0){let Ve=Yl(K.width,K.height,M.format,M.type);for(let be of M.layerUpdates){let ct=K.data.subarray(be*Ve/K.data.BYTES_PER_ELEMENT,(be+1)*Ve/K.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,be,K.width,K.height,1,ce,ct)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,0,K.width,K.height,Q.depth,ce,K.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ge,Z,K.width,K.height,Q.depth,0,K.data,0,0);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ae){if(Ce)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,0,K.width,K.height,Q.depth,ce,N,K.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ge,Z,K.width,K.height,Q.depth,0,ce,N,K.data);if(M.layerUpdates.size>0)M.clearLayerUpdates()}else{if(ae&&de)n.texStorage2D(e.TEXTURE_2D,Ae,Z,re[0].width,re[0].height);for(let ge=0,Pe=re.length;ge<Pe;ge++)if(K=re[ge],M.format!==zn)if(ce!==null)if(ae){if(Ce)n.compressedTexSubImage2D(e.TEXTURE_2D,ge,0,0,K.width,K.height,ce,K.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ge,Z,K.width,K.height,0,K.data);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ae){if(Ce)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,K.width,K.height,ce,N,K.data)}else n.texImage2D(e.TEXTURE_2D,ge,Z,K.width,K.height,0,ce,N,K.data)}else if(M.isDataArrayTexture)if(ae){if(de)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,Z,Q.width,Q.height,Q.depth);if(Ce)if(M.layerUpdates.size>0){let ge=Yl(Q.width,Q.height,M.format,M.type);for(let Pe of M.layerUpdates){let Ve=Q.data.subarray(Pe*ge/Q.data.BYTES_PER_ELEMENT,(Pe+1)*ge/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Pe,Q.width,Q.height,1,ce,N,Ve)}M.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ce,N,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Z,Q.width,Q.height,Q.depth,0,ce,N,Q.data);else if(M.isData3DTexture)if(ae){if(de)n.texStorage3D(e.TEXTURE_3D,Ae,Z,Q.width,Q.height,Q.depth);if(Ce)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ce,N,Q.data)}else n.texImage3D(e.TEXTURE_3D,0,Z,Q.width,Q.height,Q.depth,0,ce,N,Q.data);else if(M.isFramebufferTexture){if(de)if(ae)n.texStorage2D(e.TEXTURE_2D,Ae,Z,Q.width,Q.height);else{let ge=Q.width,Pe=Q.height;for(let Ve=0;Ve<Ae;Ve++)n.texImage2D(e.TEXTURE_2D,Ve,Z,ge,Pe,0,ce,N,null),ge>>=1,Pe>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in e){let ge=e.canvas;if(!ge.hasAttribute("layoutsubtree"))ge.setAttribute("layoutsubtree","true");if(Q.parentNode!==ge){ge.appendChild(Q),u.add(M),ge.onpaint=(Pe)=>{let Ve=Pe.changedElements;for(let be of u)if(Ve.includes(be.image))be.needsUpdate=!0},ge.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,Q);else{let{RGBA:Ve,RGBA:be,UNSIGNED_BYTE:ct}=e;e.texElementImage2D(e.TEXTURE_2D,0,Ve,be,ct,Q)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(re.length>0){if(ae&&de){let ge=Yt(re[0]);n.texStorage2D(e.TEXTURE_2D,Ae,Z,ge.width,ge.height)}for(let ge=0,Pe=re.length;ge<Pe;ge++)if(K=re[ge],ae){if(Ce)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,ce,N,K)}else n.texImage2D(e.TEXTURE_2D,ge,Z,ce,N,K);M.generateMipmaps=!1}else if(ae){if(de){let ge=Yt(Q);n.texStorage2D(e.TEXTURE_2D,Ae,Z,ge.width,ge.height)}if(Ce)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ce,N,Q)}else n.texImage2D(e.TEXTURE_2D,0,Z,ce,N,Q);if(y(M)&&M.mipmapsAutoUpdate===!0)_(se);if(he.__version=oe.version,M.onUpdate)M.onUpdate(M)}P.__version=M.version}function xn(P,M,H){if(M.image.length!==6)return;let se=$e(P,M),ne=M.source;n.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+H);let oe=i.get(ne);if(ne.version!==oe.__version||se===!0){n.activeTexture(e.TEXTURE0+H);let he=qe.getPrimaries(qe.workingColorSpace),Y=M.colorSpace===Rn?null:qe.getPrimaries(M.colorSpace),Q=M.colorSpace===Rn||he===Y?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ce=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,Z=[];for(let be=0;be<6;be++){if(!ce&&!N)Z[be]=x(M.image[be],!0,s.maxCubemapSize);else Z[be]=N?M.image[be].image:M.image[be];Z[be]=ke(M,Z[be])}let K=Z[0],re=r.convert(M.format,M.colorSpace),ae=r.convert(M.type),de=E(M.internalFormat,re,ae,M.normalized,M.colorSpace),Ce=M.isVideoTexture!==!0,Ae=oe.__version===void 0||se===!0,ge=ne.dataReady,Pe=v(M,K);gt(e.TEXTURE_CUBE_MAP,M);let Ve;if(M.isDepthTexture){if(de=g(M.format===ki,M.type),Ae)if(Ce)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,de,K.width,K.height);else for(let be=0;be<6;be++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,de,K.width,K.height,0,re,ae,null)}else if(ce){if(Ce&&Ae)n.texStorage2D(e.TEXTURE_CUBE_MAP,Pe,de,K.width,K.height);for(let be=0;be<6;be++){Ve=Z[be].mipmaps;for(let ct=0;ct<Ve.length;ct++){let Ot=Ve[ct];if(M.format!==zn)if(re!==null)if(Ce){if(ge)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct,0,0,Ot.width,Ot.height,re,Ot.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct,de,Ot.width,Ot.height,0,Ot.data);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ce){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct,0,0,Ot.width,Ot.height,re,ae,Ot.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct,de,Ot.width,Ot.height,0,re,ae,Ot.data)}}}else{if(Ve=M.mipmaps,Ce&&Ae){if(Ve.length>0)Pe++;let be=Yt(Z[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Pe,de,be.width,be.height)}for(let be=0;be<6;be++)if(N){if(Ce){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Z[be].width,Z[be].height,re,ae,Z[be].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,de,Z[be].width,Z[be].height,0,re,ae,Z[be].data);for(let ct=0;ct<Ve.length;ct++){let hi=Ve[ct].image[be].image;if(Ce){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct+1,0,0,hi.width,hi.height,re,ae,hi.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct+1,de,hi.width,hi.height,0,re,ae,hi.data)}}else{if(Ce){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,re,ae,Z[be])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,de,re,ae,Z[be]);for(let ct=0;ct<Ve.length;ct++){let Ot=Ve[ct];if(Ce){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct+1,0,0,re,ae,Ot.image[be])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct+1,de,re,ae,Ot.image[be])}}}if(y(M)&&M.mipmapsAutoUpdate===!0)_(e.TEXTURE_CUBE_MAP);if(oe.__version=ne.version,M.onUpdate)M.onUpdate(M)}P.__version=M.version}function Et(P,M,H,se,ne,oe){let he=r.convert(H.format,H.colorSpace),Y=r.convert(H.type),Q=E(H.internalFormat,he,Y,H.normalized,H.colorSpace),ce=i.get(M),N=i.get(H);if(N.__renderTarget=M,!ce.__hasExternalTextures){let Z=Math.max(1,M.width>>oe),K=Math.max(1,M.height>>oe);if(ne===e.TEXTURE_3D||ne===e.TEXTURE_2D_ARRAY)n.texImage3D(ne,oe,Q,Z,K,M.depth,0,he,Y,null);else n.texImage2D(ne,oe,Q,Z,K,0,he,Y,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,P),ft(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,se,ne,N.__webglTexture,0,pe(M));else if(ne===e.TEXTURE_2D||ne>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,se,ne,N.__webglTexture,oe);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Xt(P,M,H){if(e.bindRenderbuffer(e.RENDERBUFFER,P),M.depthBuffer){let se=M.depthTexture,ne=se&&se.isDepthTexture?se.type:null,oe=g(M.stencilBuffer,ne),he=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(ft(M))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(M),oe,M.width,M.height);else if(H)e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(M),oe,M.width,M.height);else e.renderbufferStorage(e.RENDERBUFFER,oe,M.width,M.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,he,e.RENDERBUFFER,P)}else{let se=M.textures;for(let ne=0;ne<se.length;ne++){let oe=se[ne],he=r.convert(oe.format,oe.colorSpace),Y=r.convert(oe.type),Q=E(oe.internalFormat,he,Y,oe.normalized,oe.colorSpace);if(ft(M))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(M),Q,M.width,M.height);else if(H)e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(M),Q,M.width,M.height);else e.renderbufferStorage(e.RENDERBUFFER,Q,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function dn(P,M,H){let se=M.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(M.depthTexture);ne.__renderTarget=M;let oe=se?M.depthTexture.image[0]:M.depthTexture.image;if(!ne.__webglTexture||oe.width!==M.width||oe.height!==M.height)oe.width=M.width,oe.height=M.height,M.depthTexture.needsUpdate=!0;if(se)Me(M.depthTexture,0);else _e(M.depthTexture,0);let he=ne.__webglTexture,Y=pe(M),Q=se?e.TEXTURE_CUBE_MAP_POSITIVE_X+H:e.TEXTURE_2D,ce=M.depthTexture.format===ki?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ks)if(ft(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,Q,he,0,Y);else e.framebufferTexture2D(e.FRAMEBUFFER,ce,Q,he,0);else if(M.depthTexture.format===ki)if(ft(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,Q,he,0,Y);else e.framebufferTexture2D(e.FRAMEBUFFER,ce,Q,he,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fn(P){let M=i.get(P),H=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let se=P.depthTexture;if(M.__depthDisposeCallback)M.__depthDisposeCallback();if(se){let ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,se.removeEventListener("dispose",ne)};se.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=se}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let se=0;se<6;se++)dn(M.__webglFramebuffer[se],P,se);else if(P.texture.mipmaps.length>0)dn(M.__webglFramebuffer[0],P,0);else dn(M.__webglFramebuffer,P,0);else if(H){M.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[se]),M.__webglDepthbuffer[se]===void 0)M.__webglDepthbuffer[se]=e.createRenderbuffer(),Xt(M.__webglDepthbuffer[se],P,!1);else{let ne=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,oe=M.__webglDepthbuffer[se];e.bindRenderbuffer(e.RENDERBUFFER,oe),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,oe)}}else{if(P.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer);if(M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),Xt(M.__webglDepthbuffer,P,!1);else{let ne=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,oe=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,oe),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,oe)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ln(P,M,H){let se=i.get(P);if(M!==void 0)Et(se.__webglFramebuffer,P,P.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(H!==void 0)fn(P)}function B(P){let M=P.texture,H=i.get(P),se=i.get(M);P.addEventListener("dispose",I),A(P);let ne=P.textures,oe=P.isWebGLCubeRenderTarget===!0,he=ne.length>1;if(!he){if(se.__webglTexture===void 0)se.__webglTexture=e.createTexture();se.__version=M.version,a.memory.textures++}if(oe){H.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0){H.__webglFramebuffer[Y]=[];for(let Q=0;Q<M.mipmaps.length;Q++)H.__webglFramebuffer[Y][Q]=e.createFramebuffer()}else H.__webglFramebuffer[Y]=e.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let Y=0;Y<M.mipmaps.length;Y++)H.__webglFramebuffer[Y]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(he)for(let Y=0,Q=ne.length;Y<Q;Y++){let ce=i.get(ne[Y]);if(ce.__webglTexture===void 0)ce.__webglTexture=e.createTexture(),a.memory.textures++}if(P.samples>0&&ft(P)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Y=0;Y<ne.length;Y++){let Q=ne[Y];H.__webglColorRenderbuffer[Y]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[Y]);let ce=r.convert(Q.format,Q.colorSpace),N=r.convert(Q.type),Z=E(Q.internalFormat,ce,N,Q.normalized,Q.colorSpace,P.isXRRenderTarget===!0),K=pe(P);e.renderbufferStorageMultisample(e.RENDERBUFFER,K,Z,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Y,e.RENDERBUFFER,H.__webglColorRenderbuffer[Y])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),P.depthBuffer)H.__webglDepthRenderbuffer=e.createRenderbuffer(),Xt(H.__webglDepthRenderbuffer,P,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(oe){n.bindTexture(e.TEXTURE_CUBE_MAP,se.__webglTexture),gt(e.TEXTURE_CUBE_MAP,M);for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Et(H.__webglFramebuffer[Y][Q],P,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Q);else Et(H.__webglFramebuffer[Y],P,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);if(y(M))_(e.TEXTURE_CUBE_MAP);else if(M.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);n.unbindTexture()}else if(he){for(let Y=0,Q=ne.length;Y<Q;Y++){let ce=ne[Y],N=i.get(ce),Z=e.TEXTURE_2D;if(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)Z=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(Z,N.__webglTexture),gt(Z,ce),Et(H.__webglFramebuffer,P,ce,e.COLOR_ATTACHMENT0+Y,Z,0),y(ce))_(Z)}n.unbindTexture()}else{let Y=e.TEXTURE_2D;if(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)Y=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(Y,se.__webglTexture),gt(Y,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Et(H.__webglFramebuffer[Q],P,M,e.COLOR_ATTACHMENT0,Y,Q);else Et(H.__webglFramebuffer,P,M,e.COLOR_ATTACHMENT0,Y,0);if(y(M))_(Y);else if(M.mipmaps.length>0)e.texParameteri(Y,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);n.unbindTexture()}if(P.depthBuffer)fn(P)}function Dn(P){let M=P.textures;for(let H=0,se=M.length;H<se;H++){let ne=M[H];if(y(ne)&&ne.mipmapsAutoUpdate===!0){let oe=T(P),he=i.get(ne).__webglTexture;n.bindTexture(oe,he),_(oe),n.unbindTexture()}}}let ot=[];function Ut(P){if(P.samples>0){if(ft(P)===!1){let{textures:M,width:H,height:se}=P,ne=e.COLOR_BUFFER_BIT,oe=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=i.get(P),Y=M.length>1;if(Y)for(let ce=0;ce<M.length;ce++)n.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ce=0;ce<M.length;ce++){if(P.resolveDepthBuffer){if(P.depthBuffer)ne|=e.DEPTH_BUFFER_BIT;if(P.stencilBuffer&&P.resolveStencilBuffer)ne|=e.STENCIL_BUFFER_BIT}if(Y){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let N=i.get(M[ce]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,N,0)}if(e.blitFramebuffer(0,0,H,se,0,0,H,se,ne,e.NEAREST),c===!0){if(ot.length=0,ot.push(e.COLOR_ATTACHMENT0+ce),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1)ot.push(oe);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ot)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Y)for(let ce=0;ce<M.length;ce++){n.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let N=i.get(M[ce]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.TEXTURE_2D,N,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let M=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function pe(P){return Math.min(s.maxSamples,P.samples)}function ft(P){let M=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function De(P){let M=a.render.frame;if(h.get(P)!==M)h.set(P,M),P.update()}function ke(P,M){let{colorSpace:H,format:se,type:ne}=P;if(P.isCompressedTexture===!0||P.isVideoTexture===!0)return M;if(H!==Qt&&H!==Rn)if(qe.getTransfer(H)===ht){if(se!==zn||ne!==Sn)Ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Fe("WebGLTextures: Unsupported texture color space:",H);return M}function Yt(P){if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement)l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height;else if(typeof VideoFrame<"u"&&P instanceof VideoFrame)l.width=P.displayWidth,l.height=P.displayHeight;else l.width=P.width,l.height=P.height;return l}this.allocateTextureUnit=j,this.resetTextureUnits=J,this.getTextureUnits=ee,this.setTextureUnits=fe,this.setTexture2D=_e,this.setTexture2DArray=Re,this.setTexture3D=Le,this.setTextureCube=Me,this.rebindTextures=Ln,this.setupRenderTarget=B,this.updateRenderTargetMipmap=Dn,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=fn,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=ft,this.dispose=F}function Q_(e,t){function n(i,s=Rn){let r,a=qe.getTransfer(s);if(i===Sn)return e.UNSIGNED_BYTE;if(i===Nc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Uc)return e.UNSIGNED_SHORT_5_5_5_1;if(i===hd)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===ud)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===cd)return e.BYTE;if(i===ld)return e.SHORT;if(i===Pr)return e.UNSIGNED_SHORT;if(i===Fc)return e.INT;if(i===Oi)return e.UNSIGNED_INT;if(i===_i)return e.FLOAT;if(i===Zn)return e.HALF_FLOAT;if(i===dd)return e.ALPHA;if(i===fd)return e.RGB;if(i===zn)return e.RGBA;if(i===Ks)return e.DEPTH_COMPONENT;if(i===ki)return e.DEPTH_STENCIL;if(i===pd)return e.RED;if(i===Oc)return e.RED_INTEGER;if(i===fs)return e.RG;if(i===kc)return e.RG_INTEGER;if(i===Bc)return e.RGBA_INTEGER;if(i===Ya||i===ja||i===Ka||i===Ja)if(a===ht)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zc||i===Gc||i===Hc||i===Vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wc||i===qc||i===Xc||i===Yc||i===jc||i===Za||i===Kc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wc||i===qc)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yc)return r.COMPRESSED_R11_EAC;if(i===jc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Za)return r.COMPRESSED_RG11_EAC;if(i===Kc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Jc||i===Zc||i===$c||i===Qc||i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===cl||i===ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$c)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===el)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===il)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===al)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ol)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ll)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hl||i===ul||i===dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===hl)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fl||i===pl||i===$a||i===ml)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===ds)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tv=`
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

}`;class _f{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new po(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new cn({vertexShader:ev,fragmentShader:tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Hn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vf extends $n{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,c=null,l=null,h=null,u=null,d=null,p=null,b=typeof XRWebGLBinding<"u",S=new _f,m={},f=t.getContextAttributes(),x=null,y=null,_=[],T=[],E=new Ne,g=null,v=null,A=new Wt;A.viewport=new je;let L=new Wt;L.viewport=new je;let R=[A,L],I=new Gl,O=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ie=_[j];if(ie===void 0)ie=new Dr,_[j]=ie;return ie.getTargetRaySpace()},this.getControllerGrip=function(j){let ie=_[j];if(ie===void 0)ie=new Dr,_[j]=ie;return ie.getGripSpace()},this.getHand=function(j){let ie=_[j];if(ie===void 0)ie=new Dr,_[j]=ie;return ie.getHandSpace()};function F(j){let ie=T.indexOf(j.inputSource);if(ie===-1)return;let _e=_[ie];if(_e!==void 0)_e.update(j.inputSource,j.frame,c||r),_e.dispatchEvent({type:j.type,data:j.inputSource})}function k(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",D);for(let j=0;j<_.length;j++){let ie=T[j];if(ie===null)continue;T[j]=null,_[j].disconnect(ie)}O=null,C=null,S.reset();for(let j in m)delete m[j];if(e.setRenderTarget(x),d=null,u=null,h=null,i=null,y=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(g),e.setSize(E.width,E.height,!1),v!==null){let j=v.camera;j.fov=v.fov,j.zoom=v.zoom,j.updateProjectionMatrix(),v=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){if(s=j,n.isPresenting===!0)Ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){if(a=j,n.isPresenting===!0)Ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&b)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",k),i.addEventListener("inputsourceschange",D),f.xrCompatible!==!0)await t.makeXRCompatible();if(g=e.getPixelRatio(),e.getSize(E),!(b&&("createProjectionLayer"in XRWebGLBinding.prototype))){let _e={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,_e),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new pn(d.framebufferWidth,d.framebufferHeight,{format:zn,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _e=null,Re=null,Le=null;if(f.depth)Le=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=f.stencil?ki:Ks,Re=f.stencil?ds:Oi;let Me={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(Me),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new pn(u.textureWidth,u.textureHeight,{format:zn,type:Sn,depthTexture:new zi(u.textureWidth,u.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await i.requestReferenceSpace(a),fe.setContext(i),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function D(j){for(let ie=0;ie<j.removed.length;ie++){let _e=j.removed[ie],Re=T.indexOf(_e);if(Re>=0)T[Re]=null,_[Re].disconnect(_e)}for(let ie=0;ie<j.added.length;ie++){let _e=j.added[ie],Re=T.indexOf(_e);if(Re===-1){for(let Me=0;Me<_.length;Me++)if(Me>=T.length){T.push(_e),Re=Me;break}else if(T[Me]===null){T[Me]=_e,Re=Me;break}if(Re===-1)break}let Le=_[Re];if(Le)Le.connect(_e)}}function X(j,ie){if(ie===null)j.matrixWorld.copy(j.matrix);else j.matrixWorld.multiplyMatrices(ie.matrixWorld,j.matrix);j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let{near:ie,far:_e}=j;if(S.texture!==null){if(S.depthNear>0)ie=S.depthNear;if(S.depthFar>0)_e=S.depthFar}if(I.near=L.near=A.near=ie,I.far=L.far=A.far=_e,O!==I.near||C!==I.far)i.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,C=I.far;I.layers.mask=j.layers.mask|6,A.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let Re=j.parent,Le=I.cameras;X(I,Re);for(let Me=0;Me<Le.length;Me++)X(Le[Me],Re);if(I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),v===null&&j.isPerspectiveCamera)v={camera:j,fov:j.fov,zoom:j.zoom};z(j,I,Re)};function z(j,ie,_e){if(_e===null)j.matrix.copy(ie.matrixWorld);else j.matrix.copy(_e.matrixWorld),j.matrix.invert(),j.matrix.multiply(ie.matrixWorld);if(j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse),j.isPerspectiveCamera)j.fov=cs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1}this.getCamera=function(){return I},this.getFoveation=function(){if(u===null&&d===null)return;return o},this.setFoveation=function(j){if(o=j,u!==null)u.fixedFoveation=j;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=j},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(I)},this.getCameraTexture=function(j){return m[j]};let J=null;function ee(j,ie){if(l=ie.getViewerPose(c||r),p=ie,l!==null){let _e=l.views;if(d!==null)e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y);let Re=!1;if(_e.length!==I.cameras.length)I.cameras.length=0,Re=!0;for(let Ye=0;Ye<_e.length;Ye++){let He=_e[Ye],gt=null;if(d!==null)gt=d.getViewport(He);else{let Mt=h.getViewSubImage(u,He);if(gt=Mt.viewport,Ye===0)e.setRenderTargetTextures(y,Mt.colorTexture,Mt.depthStencilTexture),e.setRenderTarget(y)}let $e=R[Ye];if($e===void 0)$e=new Wt,$e.layers.enable(Ye),$e.viewport=new je,R[Ye]=$e;if($e.matrix.fromArray(He.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(He.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(gt.x,gt.y,gt.width,gt.height),Ye===0)I.matrix.copy($e.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale);if(Re===!0)I.cameras.push($e)}let Le=i.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let Ye=h.getDepthInformation(_e[0]);if(Ye&&Ye.isValid&&Ye.texture)S.init(Ye,i.renderState)}if(Le&&Le.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let Ye=0;Ye<_e.length;Ye++){let He=_e[Ye].camera;if(He){let gt=m[He];if(!gt)gt=new po,m[He]=gt;let $e=h.getCameraImage(He);gt.sourceTexture=$e}}}}for(let _e=0;_e<_.length;_e++){let Re=T[_e],Le=_[_e];if(Re!==null&&Le!==void 0)Le.update(Re,ie,c||r)}if(J)J(j,ie);if(ie.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:ie});p=null}let fe=new sf;fe.setAnimationLoop(ee),this.setAnimationLoop=function(j){J=j},this.dispose=function(){}}}var nv=new Ue,yf=new Oe;yf.set(-1,0,0,0,1,0,0,0,1);function iv(e,t){function n(m,f){if(m.matrixAutoUpdate===!0)m.updateMatrix();f.value.copy(m.matrix)}function i(m,f){if(f.color.getRGB(m.fogColor.value,Ll(e)),f.isFog)m.fogNear.value=f.near,m.fogFar.value=f.far;else if(f.isFogExp2)m.fogDensity.value=f.density}function s(m,f,x,y,_){if(f.isNodeMaterial)f.uniformsNeedUpdate=!1;else if(f.isMeshBasicMaterial)r(m,f);else if(f.isMeshLambertMaterial){if(r(m,f),f.envMap)m.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshToonMaterial)r(m,f),u(m,f);else if(f.isMeshPhongMaterial){if(r(m,f),h(m,f),f.envMap)m.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshStandardMaterial){if(r(m,f),d(m,f),f.isMeshPhysicalMaterial)p(m,f,_)}else if(f.isMeshMatcapMaterial)r(m,f),b(m,f);else if(f.isMeshDepthMaterial)r(m,f);else if(f.isMeshDistanceMaterial)r(m,f),S(m,f);else if(f.isMeshNormalMaterial)r(m,f);else if(f.isLineBasicMaterial){if(a(m,f),f.isLineDashedMaterial)o(m,f)}else if(f.isPointsMaterial)c(m,f,x,y);else if(f.isSpriteMaterial)l(m,f);else if(f.isShadowMaterial)m.color.value.copy(f.color),m.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(m,f){if(m.opacity.value=f.opacity,f.color)m.diffuse.value.copy(f.color);if(f.emissive)m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)m.map.value=f.map,n(f.map,m.mapTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.bumpMap){if(m.bumpMap.value=f.bumpMap,n(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===$t)m.bumpScale.value*=-1}if(f.normalMap){if(m.normalMap.value=f.normalMap,n(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===$t)m.normalScale.value.negate()}if(f.displacementMap)m.displacementMap.value=f.displacementMap,n(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias;if(f.emissiveMap)m.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,m.emissiveMapTransform);if(f.specularMap)m.specularMap.value=f.specularMap,n(f.specularMap,m.specularMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest;let x=t.get(f),{envMap:y,envMapRotation:_}=x;if(y){if(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(yf);m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio}if(f.lightMap)m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,m.lightMapTransform);if(f.aoMap)m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,m.aoMapTransform)}function a(m,f){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map)m.map.value=f.map,n(f.map,m.mapTransform)}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,x,y){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=y*.5,f.map)m.map.value=f.map,n(f.map,m.uvTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest}function l(m,f){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map)m.map.value=f.map,n(f.map,m.mapTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){if(f.gradientMap)m.gradientMap.value=f.gradientMap}function d(m,f){if(m.metalness.value=f.metalness,f.metalnessMap)m.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=f.roughness,f.roughnessMap)m.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,m.roughnessMapTransform);if(f.envMap)m.envMapIntensity.value=f.envMapIntensity}function p(m,f,x){if(m.ior.value=f.ior,f.diffuseRoughness>0){if(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap)m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(f.sheen>0){if(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)m.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,m.sheenColorMapTransform);if(f.sheenRoughnessMap)m.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)m.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,m.clearcoatMapTransform);if(f.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(m.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===$t)m.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)m.dispersion.value=f.dispersion;if(f.retroreflectivity>0)m.retroreflectivity.value=f.retroreflectivity;if(f.iridescence>0){if(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap)m.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,m.iridescenceMapTransform);if(f.iridescenceThicknessMap)m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(f.transmission>0){if(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap)m.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=f.thickness,f.thicknessMap)m.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)m.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap)m.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,m.specularColorMapTransform);if(f.specularIntensityMap)m.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,m.specularIntensityMapTransform)}function b(m,f){if(f.matcap)m.matcap.value=f.matcap}function S(m,f){let x=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sv(e,t,n,i){let s={},r={};function a(x,y){let _=y.program;i.uniformBlockBinding(x,_,s[x.id])}function o(x,y){let _=s[x.id];if(_===void 0)b(x),_=c(x),s[x.id]=_,x.addEventListener("dispose",m);let T=y.program;i.updateUBOMapping(x,T);let E=t.render.frame;if(r[x.id]!==E)l(x),r[x.id]=E}function c(x){let y=e.createBuffer(),{__size:_,usage:T}=x;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,_,T),e.bindBuffer(e.UNIFORM_BUFFER,null),y}function l(x){let y=s[x.id],{uniforms:_,__cache:T}=x;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let E=0,g=_.length;E<g;E++){let v=_[E];if(Array.isArray(v))for(let A=0,L=v.length;A<L;A++)h(v[A],E,A,T);else h(v,E,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(x,y,_,T){if(d(x,y,_,T)===!0){let{__offset:E,value:g}=x;if(Array.isArray(g)){let v=0;for(let A=0;A<g.length;A++){let L=g[A],R=S(L,!0);u(L,x.__data,v),v+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,x.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,x.__data)}}function u(x,y,_){if(typeof x==="number"||typeof x==="boolean")y[_]=x;else if(x.isMatrix3)y[_]=x.elements[0],y[_+1]=x.elements[1],y[_+2]=x.elements[2],y[_+3]=0,y[_+4]=x.elements[3],y[_+5]=x.elements[4],y[_+6]=x.elements[5],y[_+7]=0,y[_+8]=x.elements[6],y[_+9]=x.elements[7],y[_+10]=x.elements[8],y[_+11]=0;else if(ArrayBuffer.isView(x))y.set(x.subarray(0,y.length-_),_);else x.toArray(y,_)}function d(x,y,_,T){let E=x.value,g=y+"_"+_;if(Array.isArray(E)){if(T[g]===void 0)T[g]=[];let v=T[g],A=!1;for(let L=0;L<E.length;L++)if(p(E[L],v,L)===!0)A=!0;return A}return p(E,T,g)}function p(x,y,_){if(y[_]===void 0){if(typeof x==="number"||typeof x==="boolean")y[_]=x;else if(ArrayBuffer.isView(x))y[_]=x.slice();else y[_]=x.clone();return!0}else{let T=y[_];if(typeof x==="number"||typeof x==="boolean"){if(T!==x)return y[_]=x,!0}else if(ArrayBuffer.isView(x))return!0;else if(T.equals(x)===!1)return T.copy(x),!0}return!1}function b(x){let y=x.uniforms,_=0,T=16;for(let g=0,v=y.length;g<v;g++){let A=Array.isArray(y[g])?y[g]:[y[g]];for(let L=0,R=A.length;L<R;L++){let I=A[L],O=Array.isArray(I.value)?I.value:[I.value],C=Array.isArray(y[g])||Array.isArray(I.value),F=_;for(let D=0,X=O.length;D<X;D++){let z=O[D],J=S(z,C),ee=_%T,fe=ee%J.boundary,j=ee+fe;if(_+=fe,j!==0&&T-j<J.storage)_+=T-j;if(D===0)F=_;_+=J.storage}let k=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new k((_-F)/Float32Array.BYTES_PER_ELEMENT),I.__offset=F}}let E=_%T;if(E>0)_+=T-E;return x.__size=_,x.__cache={},this}function S(x,y){let _={boundary:0,storage:0};if(typeof x==="number"||typeof x==="boolean")_.boundary=4,_.storage=4;else if(x.isVector2)_.boundary=8,_.storage=8;else if(x.isVector3||x.isColor)_.boundary=16,_.storage=12;else if(x.isVector4)_.boundary=16,_.storage=16;else if(x.isMatrix3)_.boundary=16,_.storage=48;else if(x.isMatrix4)_.boundary=16,_.storage=64;else if(x.isTexture)Ee("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(x))_.boundary=16,_.storage=x.byteLength;else Ee("WebGLRenderer: Unsupported uniform value type.",x);if(y===!0)_.boundary=16,_.storage=Math.ceil(_.storage/16)*16;return _}function m(x){let y=x.target;y.removeEventListener("dispose",m),e.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let x in s)e.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:f}}var rv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function av(){if(ti===null)ti=new Nr(rv,16,16,fs,Zn),ti.name="DFG_LUT",ti.minFilter=Pt,ti.magFilter=Pt,ti.wrapS=Jn,ti.wrapT=Jn,ti.generateMipmaps=!1,ti.needsUpdate=!0;return ti}class Sf{constructor(e={}){let{canvas:t=Sd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Sn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let b=d,S=new Set([Bc,kc,Oc]),m=new Set([Sn,Oi,Pr,ds,Nc,Uc]),f=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},_=null,T=null,E=[],g=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,R=null,I=null,O=null,C=null;this._outputColorSpace=Bi;let F=0,k=0,D=null,X=-1,z=null,J=new je,ee=new je,fe=null,j=new Ie(0),ie=0,{width:_e,height:Re}=t,Le=1,Me=null,st=null,Ye=new je(0,0,_e,Re),He=new je(0,0,_e,Re),gt=!1,$e=new ls,Mt=new oo,At=!1,un=!1,xn=new Ue,Et=new G,Xt=new je,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fn=!1;function Ln(){return D===null?Le:1}let B=n;function Dn(w,U){return t.getContext(w,U)}let ot,Ut,pe,ft,De,ke,Yt,P,M,H,se,ne,oe,he,Y,Q,ce,N,Z,K,re,ae,de;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Ru}`);if(t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),B===null){if(B=Dn("webgl2",w),B===null)if(Dn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ce()}catch(w){throw t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),Fe("WebGLRenderer: "+w.message),w}function Ce(){if(ot=new bx(B),ot.init(),re=new Q_(B,ot),Ut=new ax(B,ot,e,re),pe=new Z_(B,ot),Ut.reversedDepthBuffer&&u)pe.buffers.depth.setReversed(!0);I=B.createFramebuffer(),O=B.createFramebuffer(),C=B.createFramebuffer(),ft=new vx(B),De=new O_,ke=new $_(B,ot,pe,De,Ut,re,ft),Yt=new gx(A),P=new Sg(B),ae=new sx(B,P),M=new xx(B,P,ft,ae),H=new Sx(B,M,P,ae,ft),N=new yx(B,Ut,ke),Y=new ox(De),se=new U_(A,Yt,ot,Ut,ae,Y),ne=new iv(A,De),oe=new B_,he=new q_(ot),ce=new ix(A,Yt,pe,H,p,o),Q=new J_(A,H,Ut),de=new sv(B,ft,Ut,pe),Z=new rx(B,ot,ft),K=new _x(B,ot,ft),ft.programs=se.programs,A.capabilities=Ut,A.extensions=ot,A.properties=De,A.renderLists=oe,A.shadowMap=Q,A.state=pe,A.info=ft}if(b!==Sn)v=new wx(b,t.width,t.height,a,i,s);let Ae=new vf(A,B);this.xr=Ae,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=ot.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=ot.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(w){if(w===void 0)return;Le=w,this.setSize(_e,Re,!1)},this.getSize=function(w){return w.set(_e,Re)},this.setSize=function(w,U,q=!0){if(Ae.isPresenting){Ee("WebGLRenderer: Can't change size while VR device is presenting.");return}if(_e=w,Re=U,t.width=Math.floor(w*Le),t.height=Math.floor(U*Le),q===!0)t.style.width=w+"px",t.style.height=U+"px";if(v!==null)v.setSize(t.width,t.height);this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(_e*Le,Re*Le).floor()},this.setDrawingBufferSize=function(w,U,q){_e=w,Re=U,Le=q,t.width=Math.floor(w*q),t.height=Math.floor(U*q),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(b===Sn){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){Ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(J)},this.getViewport=function(w){return w.copy(Ye)},this.setViewport=function(w,U,q,V){if(w.isVector4)Ye.set(w.x,w.y,w.z,w.w);else Ye.set(w,U,q,V);pe.viewport(J.copy(Ye).multiplyScalar(Ln()).round())},this.getScissor=function(w){return w.copy(He)},this.setScissor=function(w,U,q,V){if(w.isVector4)He.set(w.x,w.y,w.z,w.w);else He.set(w,U,q,V);pe.scissor(ee.copy(He).multiplyScalar(Ln()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(w){pe.setScissorTest(gt=w)},this.setOpaqueSort=function(w){Me=w},this.setTransparentSort=function(w){st=w},this.getClearColor=function(w){return w.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor(...arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,q=!0){let V=0;if(w){let W=!1;if(D!==null){let ue=D.texture.format;W=S.has(ue)}if(W){let ue=D.texture.type,ve=m.has(ue),le=ce.getClearColor(),xe=ce.getClearAlpha(),{r:we,g:Be,b:Je}=le;if(ve)f[0]=we,f[1]=Be,f[2]=Je,f[3]=xe,B.clearBufferuiv(B.COLOR,0,f);else x[0]=we,x[1]=Be,x[2]=Je,x[3]=xe,B.clearBufferiv(B.COLOR,0,x)}else V|=B.COLOR_BUFFER_BIT}if(U)V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(q)V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(V!==0)B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),R=w},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),ce.dispose(),oe.dispose(),he.dispose(),ke.dispose(),De.dispose(),Yt.dispose(),H.dispose(),M.dispose(),ae.dispose(),de.dispose(),se.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Lh),Ae.removeEventListener("sessionend",Dh),es.stop()};function ge(w){w.preventDefault(),Er("WebGLRenderer: Context Lost."),L=!0}function Pe(){Er("WebGLRenderer: Context Restored."),L=!1;let w=ft.autoReset,U=Q.enabled,q=Q.autoUpdate,V=Q.needsUpdate,W=Q.type;Ce(),ft.autoReset=w,Q.enabled=U,Q.autoUpdate=q,Q.needsUpdate=V,Q.type=W}function Ve(w){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function be(w){let U=w.target;U.removeEventListener("dispose",be),ct(U)}function ct(w){Ot(w),De.remove(w)}function Ot(w){let U=De.get(w).programs;if(U!==void 0){if(U.forEach(function(q){se.releaseProgram(q)}),w.isShaderMaterial)se.releaseShaderCache(w)}}this.renderBufferDirect=function(w,U,q,V,W,ue){if(U===null)U=dn;let ve=W.isMesh&&W.matrixWorld.determinantAffine()<0,le=gm(w,U,q,V,W);pe.setMaterial(V,ve);let xe=q.index,we=1;if(V.wireframe===!0){if(xe=M.getWireframeAttribute(q),xe===void 0)return;we=2}let Be=q.drawRange,Je=q.attributes.position,ye=Be.start*we,Ze=(Be.start+Be.count)*we;if(ue!==null)ye=Math.max(ye,ue.start*we),Ze=Math.min(Ze,(ue.start+ue.count)*we);if(xe!==null)ye=Math.max(ye,0),Ze=Math.min(Ze,xe.count);else if(Je!==void 0&&Je!==null)ye=Math.max(ye,0),Ze=Math.min(Ze,Je.count);let Rt=Ze-ye;if(Rt<0||Rt===1/0)return;ae.setup(W,V,le,q,xe);let pt,lt=Z;if(xe!==null)pt=P.get(xe),lt=K,lt.setIndex(pt);if(W.isMesh)if(V.wireframe===!0)pe.setLineWidth(V.wireframeLinewidth*Ln()),lt.setMode(B.LINES);else lt.setMode(B.TRIANGLES);else if(W.isLine){let jt=V.linewidth;if(jt===void 0)jt=1;if(pe.setLineWidth(jt*Ln()),W.isLineSegments)lt.setMode(B.LINES);else if(W.isLineLoop)lt.setMode(B.LINE_LOOP);else lt.setMode(B.LINE_STRIP)}else if(W.isPoints)lt.setMode(B.POINTS);else if(W.isSprite)lt.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(!ot.get("WEBGL_multi_draw")){let{_multiDrawStarts:jt,_multiDrawCounts:Se,_multiDrawCount:sn}=W,nt=xe?P.get(xe).bytesPerElement:1,ts=De.get(V).currentProgram.getUniforms();for(let Kt=0;Kt<sn;Kt++)ts.setValue(B,"_gl_DrawID",Kt),lt.render(jt[Kt]/nt,Se[Kt])}else lt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)lt.renderInstances(ye,Rt,W.count);else if(q.isInstancedBufferGeometry){let jt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Se=Math.min(q.instanceCount,jt);lt.renderInstances(ye,Rt,Se)}else lt.render(ye,Rt)};function hi(w,U,q,V){if(R!==null&&w.isNodeMaterial)R.setObject(V,w);if(At===!0)Y.setState(w,q,!1);if(w.transparent===!0&&w.side===_t&&w.forceSinglePass===!1)w.side=$t,w.needsUpdate=!0,mr(w,U,V),w.side=Ui,w.needsUpdate=!0,mr(w,U,V),w.side=_t;else mr(w,U,V)}this.compile=function(w,U,q=null){if(q===null)q=w;if(R!==null)R.renderStart(w,U,q);if(T=he.get(q),T.init(U),g.push(T),q.traverseVisible(function(W){if(W.isLight&&W.layers.test(U.layers)){if(T.pushLight(W),W.castShadow)T.pushShadow(W)}}),w!==q)w.traverseVisible(function(W){if(W.isLight&&W.layers.test(U.layers)){if(T.pushLight(W),W.castShadow)T.pushShadow(W)}});if(T.setupLights(),R!==null)R.updateLights(T.state.lightsArray);if(un=this.localClippingEnabled,At=Y.init(this.clippingPlanes,un),At===!0)Y.setGlobalState(this.clippingPlanes,U);if(R!==null)Q.render(T.state.shadowsArray,q,U);let V=new Set;if(w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ue=W.material;if(ue)if(Array.isArray(ue))for(let ve=0;ve<ue.length;ve++){let le=ue[ve];hi(le,q,U,W),V.add(le)}else hi(ue,q,U,W),V.add(ue)}),T=g.pop(),R!==null)R.renderEnd();return V},this.compileAsync=function(w,U,q=null){let V=this.compile(w,U,q);return new Promise((W)=>{function ue(){if(V.forEach(function(ve){let xe=De.get(ve).currentProgram;if(xe===void 0||xe.isReady())V.delete(ve)}),V.size===0){W(w);return}setTimeout(ue,10)}if(ot.get("KHR_parallel_shader_compile")!==null)ue();else setTimeout(ue,10)})};let Jo=null;function pm(w){if(Jo)Jo(w)}function Lh(){es.stop()}function Dh(){es.start()}let es=new sf;if(es.setAnimationLoop(pm),typeof self<"u")es.setContext(self);this.setAnimationLoop=function(w){Jo=w,Ae.setAnimationLoop(w),w===null?es.stop():es.start()},Ae.addEventListener("sessionstart",Lh),Ae.addEventListener("sessionend",Dh),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(R!==null)R.renderStart(w,U);let q=Ae.enabled===!0&&Ae.isPresenting===!0,V=v!==null&&(D===null||q)&&v.begin(A,D);if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(U.parent===null&&U.matrixWorldAutoUpdate===!0)U.updateMatrixWorld();if(Ae.enabled===!0&&Ae.isPresenting===!0&&(v===null||v.isCompositing()===!1)){if(Ae.cameraAutoUpdate===!0)Ae.updateCamera(U);U=Ae.getCamera()}if(w.isScene===!0)w.onBeforeRender(A,w,U,D);if(T=he.get(w,g.length),T.init(U),T.state.textureUnits=ke.getTextureUnits(),g.push(T),xn.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera)Mt.setFromArrayCamera(U);else $e.setFromProjectionMatrix(xn,Ml,U.reversedDepth);if(un=this.localClippingEnabled,At=Y.init(this.clippingPlanes,un),_=oe.get(w,E.length),_.init(),E.push(_),this.info.render.frame++,Ae.enabled===!0&&Ae.isPresenting===!0){let ve=A.xr.getDepthSensingMesh();if(ve!==null)Zo(ve,U,-1/0,A.sortObjects)}if(Zo(w,U,0,A.sortObjects),_.finish(),R!==null)R.updateLights(T.state.lightsArray);if(A.sortObjects===!0)_.sort(Me,st);if(fn=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,fn)ce.addToRenderList(_,w);if(this.info.autoReset===!0)this.info.reset();if(At===!0)Y.beginShadows();let W=T.state.shadowsArray;if(Q.render(W,w,U),At===!0)Y.endShadows();if((V&&v.hasRenderPass())===!1){let ve=_.opaque,le=_.transmissive;if(T.setupLights(),U.isArrayCamera){let xe=U.cameras;if(le.length>0)for(let we=0,Be=xe.length;we<Be;we++){let Je=xe[we];Nh(ve,le,w,Je)}if(fn)ce.render(w);for(let we=0,Be=xe.length;we<Be;we++){let Je=xe[we];Fh(_,w,Je,Je.viewport)}}else{if(le.length>0)Nh(ve,le,w,U);if(fn)ce.render(w);Fh(_,w,U)}}if(D!==null&&k===0)ke.updateMultisampleRenderTarget(D),ke.updateRenderTargetMipmap(D);if(V)v.end(A);if(w.isScene===!0)w.onAfterRender(A,w,U);if(ae.resetDefaultState(),X=-1,z=null,g.pop(),g.length>0){if(T=g[g.length-1],ke.setTextureUnits(T.state.textureUnits),At===!0)Y.setGlobalState(A.clippingPlanes,T.state.camera)}else T=null;if(E.pop(),E.length>0)_=E[E.length-1];else _=null;if(R!==null)R.renderEnd()};function Zo(w,U,q,V){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(U)}else if(w.isLight){if(T.pushLight(w),w.castShadow)T.pushShadow(w)}else if(w.isSprite){let ve=U.isArrayCamera?Mt:$e;if(!w.frustumCulled||w.intersectsFrustum(ve)){if(V)Xt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(xn);let le=H.update(w),xe=w.material;if(xe.visible)_.push(w,le,xe,q,Xt.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){let ve=U.isArrayCamera?Mt:$e;if(!w.frustumCulled||w.intersectsFrustum(ve)){let le=H.update(w),xe=w.material;if(V){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();Xt.copy(w.boundingSphere.center)}else{if(le.boundingSphere===null)le.computeBoundingSphere();Xt.copy(le.boundingSphere.center)}Xt.applyMatrix4(w.matrixWorld).applyMatrix4(xn)}if(Array.isArray(xe)){let we=le.groups;for(let Be=0,Je=we.length;Be<Je;Be++){let ye=we[Be],Ze=xe[ye.materialIndex];if(Ze&&Ze.visible)_.push(w,le,Ze,q,Xt.z,ye,U)}}else if(xe.visible)_.push(w,le,xe,q,Xt.z,null,U)}}}let ue=w.children;for(let ve=0,le=ue.length;ve<le;ve++)Zo(ue[ve],U,q,V)}function Fh(w,U,q,V){let{opaque:W,transmissive:ue,transparent:ve}=w;if(T.setupLightsView(q),At===!0)Y.setGlobalState(A.clippingPlanes,q);if(V)pe.viewport(J.copy(V));if(W.length>0)da(W,U,q);if(ue.length>0)da(ue,U,q);if(ve.length>0)da(ve,U,q);pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Nh(w,U,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let ye=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new pn(1,1,{generateMipmaps:!0,type:ye?Zn:Sn,minFilter:qt,samples:Math.max(4,Ut.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let ue=T.state.transmissionRenderTarget[V.id],ve=V.viewport||J;ue.setSize(ve.z*A.transmissionResolutionScale,ve.w*A.transmissionResolutionScale);let le=A.getRenderTarget(),xe=A.getActiveCubeFace(),we=A.getActiveMipmapLevel();if(A.setRenderTarget(ue),A.getClearColor(j),ie=A.getClearAlpha(),ie<1)A.setClearColor(16777215,.5);if(A.clear(),fn)ce.render(q);let Be=A.toneMapping;A.toneMapping=kn;let Je=V.viewport;if(V.viewport!==void 0)V.viewport=void 0;if(T.setupLightsView(V),At===!0)Y.setGlobalState(A.clippingPlanes,V);if(da(w,q,V),ke.updateMultisampleRenderTarget(ue),ke.updateRenderTargetMipmap(ue),ot.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Ze=0,Rt=U.length;Ze<Rt;Ze++){let pt=U[Ze],{object:lt,geometry:jt,material:Se,group:sn}=pt;if(Se.side===_t&&lt.layers.test(V.layers)){let nt=Se.side;Se.side=$t,Se.needsUpdate=!0,Uh(lt,q,V,jt,Se,sn),Se.side=nt,Se.needsUpdate=!0,ye=!0}}if(ye===!0)ke.updateMultisampleRenderTarget(ue),ke.updateRenderTargetMipmap(ue)}if(A.setRenderTarget(le,xe,we),A.setClearColor(j,ie),Je!==void 0)V.viewport=Je;A.toneMapping=Be}function da(w,U,q){let V=U.isScene===!0?U.overrideMaterial:null;for(let W=0,ue=w.length;W<ue;W++){let ve=w[W],{object:le,geometry:xe,group:we}=ve,Be=ve.material;if(Be.allowOverride===!0&&V!==null)Be=V;if(le.layers.test(q.layers))Uh(le,U,q,xe,Be,we)}}function Uh(w,U,q,V,W,ue){if(R!==null&&W.isNodeMaterial)R.setObject(w,W);if(w.onBeforeRender(A,U,q,V,W,ue),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(A,U,q,V,w,ue),W.transparent===!0&&W.side===_t&&W.forceSinglePass===!1)W.side=$t,W.needsUpdate=!0,A.renderBufferDirect(q,U,V,W,w,ue),W.side=Ui,W.needsUpdate=!0,A.renderBufferDirect(q,U,V,W,w,ue),W.side=_t;else A.renderBufferDirect(q,U,V,W,w,ue);w.onAfterRender(A,U,q,V,W,ue)}function Oh(w){let U=0;for(let q of w)if(q.texture!==null)U++;return U}function mr(w,U,q){if(U.isScene!==!0)U=dn;let V=De.get(w),W=T.state.lights,ue=T.state.shadowsArray,ve=W.state.version,le=se.getParameters(w,W.state,ue,U,q,T.state.lightProbeGridArray),xe=se.getProgramCacheKey(le),we=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Be=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;if(V.envMap=Yt.get(w.envMap||V.environment,Be),V.envMapRotation=V.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,we===void 0)w.addEventListener("dispose",be),we=new Map,V.programs=we,V.programVariants=new Map;let Je=we.get(xe);if(Je!==void 0){if(V.currentProgram===Je&&V.lightsStateVersion===ve)return Bh(w,le),Je}else{if(le.uniforms=se.getUniforms(w),R!==null&&w.isNodeMaterial)R.build(w,q,le);w.onBeforeCompile(le,A),Je=se.acquireProgram(le,xe),we.set(xe,Je),V.uniforms=le.uniforms}let ye=V.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)ye.clippingPlanes=Y.uniform;if(Bh(w,le),V.needsLights=xm(w),V.lightsStateVersion=ve,V.needsLights)ye.ambientLightColor.value=W.state.ambient,ye.lightProbe.value=W.state.probe,ye.sunLights.value=W.state.sun,ye.sunLightShadows.value=W.state.sunShadow,ye.directionalLights.value=W.state.directional,ye.directionalLightShadows.value=W.state.directionalShadow,ye.spotLights.value=W.state.spot,ye.spotLightShadows.value=W.state.spotShadow,ye.rectAreaLights.value=W.state.rectArea,ye.ltc_1.value=W.state.rectAreaLTC1,ye.ltc_2.value=W.state.rectAreaLTC2,ye.pointLights.value=W.state.point,ye.pointLightShadows.value=W.state.pointShadow,ye.hemisphereLights.value=W.state.hemi,ye.sunShadowMatrix.value=W.state.sunShadowMatrix,ye.sunShadowCascade.value=W.state.sunShadowCascade,ye.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ye.spotLightMatrix.value=W.state.spotLightMatrix,ye.spotLightMap.value=W.state.spotLightMap,ye.pointShadowMatrix.value=W.state.pointShadowMatrix;return V.numLightProbeGrids=Oh(T.state.lightProbeGridArray),V.currentProgram=Je,V.uniformsList=null,Je}function mm(w,U,q,V,W){let ue=De.get(w),ve=ue.currentProgram.id+","+V+","+W,le=ue.programVariants.get(ve);if(le===void 0)le=mr(w,U,q),ue.programVariants.set(ve,le);else ue.currentProgram=le,ue.uniformsList=null,ue.outputColorSpace=V,ue.toneMapping=W;return le}function kh(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=jr.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Bh(w,U){let q=De.get(w);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function gm(w,U,q,V,W){if(U.isScene!==!0)U=dn;ke.resetTextureUnits();let ue=U.fog,ve=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,le=D===null?A.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:qe.workingColorSpace,xe=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,we=Yt.get(V.envMap||ve,xe),Be=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Je=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),ye=!!q.morphAttributes.position,Ze=!!q.morphAttributes.normal,Rt=!!q.morphAttributes.color,pt=kn;if(V.toneMapped){if(D===null||D.isXRRenderTarget===!0)pt=A.toneMapping}let lt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,jt=lt!==void 0?lt.length:0,Se=De.get(V),sn=T.state.lights;if(At===!0){if(un===!0||w!==z){let bt=w===z&&V.id===X;Y.setState(V,w,bt)}}let nt=!1,ts=!1;if(V.version===Se.__version){if(Se.needsLights&&Se.lightsStateVersion!==sn.state.version)nt=!0;else if(W.isBatchedMesh&&Se.batching===!1)nt=!0;else if(!W.isBatchedMesh&&Se.batching===!0)nt=!0;else if(W.isBatchedMesh&&Se.batchingColor===!0&&W._colorsTexture===null)nt=!0;else if(W.isBatchedMesh&&Se.batchingColor===!1&&W._colorsTexture!==null)nt=!0;else if(W.isInstancedMesh&&Se.instancing===!1)nt=!0;else if(!W.isInstancedMesh&&Se.instancing===!0)nt=!0;else if(W.isSkinnedMesh&&Se.skinning===!1)nt=!0;else if(!W.isSkinnedMesh&&Se.skinning===!0)nt=!0;else if(W.isInstancedMesh&&Se.instancingColor===!0&&W.instanceColor===null)nt=!0;else if(W.isInstancedMesh&&Se.instancingColor===!1&&W.instanceColor!==null)nt=!0;else if(W.isInstancedMesh&&Se.instancingMorph===!0&&W.morphTexture===null)nt=!0;else if(W.isInstancedMesh&&Se.instancingMorph===!1&&W.morphTexture!==null)nt=!0;else if(Se.envMap!==we)nt=!0;else if(V.fog===!0&&Se.fog!==ue)nt=!0;else if(Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==Y.numPlanes||Se.numIntersection!==Y.numIntersection))nt=!0;else if(Se.vertexAlphas!==Be)nt=!0;else if(Se.vertexTangents!==Je)nt=!0;else if(Se.morphTargets!==ye)nt=!0;else if(Se.morphNormals!==Ze)nt=!0;else if(Se.morphColors!==Rt)nt=!0;else if(Se.morphTargetsCount!==jt)nt=!0;else if(Se.numLightProbeGrids!==Oh(T.state.lightProbeGridArray))nt=!0;else if(Se.outputColorSpace!==le||Se.toneMapping!==pt)ts=!0}else nt=!0,Se.__version=V.version;let Kt=Se.currentProgram;if(nt===!0||ts===!0){if(Kt=ts===!0?mm(V,U,W,le,pt):mr(V,U,W),R&&V.isNodeMaterial)R.onUpdateProgram(V,Kt,Se)}let fa=!1,Ci=!1,ns=!1,Qe=Kt.getUniforms(),Vt=Se.uniforms;if(pe.useProgram(Kt.program))fa=!0,Ci=!0,ns=!0;if(V.id!==X)X=V.id,Ci=!0;if(fa||z!==w){if(pe.buffers.depth.getReversed()&&w.reversedDepth!==!0)w._reversedDepth=!0,w.updateProjectionMatrix();Qe.setValue(B,"projectionMatrix",w.projectionMatrix),Qe.setValue(B,"viewMatrix",w.matrixWorldInverse);let kt=Qe.map.cameraPosition;if(kt!==void 0)kt.setValue(B,Et.setFromMatrixPosition(w.matrixWorld));if(Ut.logarithmicDepthBuffer)Qe.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)Qe.setValue(B,"isOrthographic",w.isOrthographicCamera===!0);if(z!==w)z=w,Ci=!0,ns=!0}if(Se.needsLights){if(sn.state.sunShadowMap.length>0)Qe.setValue(B,"sunShadowMap",sn.state.sunShadowMap,ke);if(sn.state.directionalShadowMap.length>0)Qe.setValue(B,"directionalShadowMap",sn.state.directionalShadowMap,ke);if(sn.state.spotShadowMap.length>0)Qe.setValue(B,"spotShadowMap",sn.state.spotShadowMap,ke);if(sn.state.pointShadowMap.length>0)Qe.setValue(B,"pointShadowMap",sn.state.pointShadowMap,ke)}if(W.isSkinnedMesh){Qe.setOptional(B,W,"bindMatrix"),Qe.setOptional(B,W,"bindMatrixInverse");let bt=W.skeleton;if(bt){if(bt.boneTexture===null)bt.computeBoneTexture();Qe.setValue(B,"boneTexture",bt.boneTexture,ke)}}if(W.isBatchedMesh){if(Qe.setOptional(B,W,"batchingTexture"),Qe.setValue(B,"batchingTexture",W._matricesTexture,ke),Qe.setOptional(B,W,"batchingIdTexture"),Qe.setValue(B,"batchingIdTexture",W._indirectTexture,ke),Qe.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null)Qe.setValue(B,"batchingColorTexture",W._colorsTexture,ke)}let Fn=q.morphAttributes;if(Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)N.update(W,q,Kt);if(Ci||Se.receiveShadow!==W.receiveShadow)Se.receiveShadow=W.receiveShadow,Qe.setValue(B,"receiveShadow",W.receiveShadow);if((V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null)Vt.envMapIntensity.value=U.environmentIntensity;if(Vt.dfgLUT!==void 0)Vt.dfgLUT.value=av();if(Ci){if(Qe.setValue(B,"toneMappingExposure",A.toneMappingExposure),Se.needsLights)bm(Vt,ns);if(ue&&V.fog===!0)ne.refreshFogUniforms(Vt,ue);if(ne.refreshMaterialUniforms(Vt,V,Le,Re,T.state.transmissionRenderTarget[w.id]),Se.needsLights&&Se.numLightProbeGrids>0){let bt=y,kt=0;for(let ui of T.state.lightProbeGridArray){if(ui.texture===null)continue;bt.textures[kt]=ui.texture,bt.min[kt]=ui.boundingBox.min,bt.max[kt]=ui.boundingBox.max,bt.resolution[kt]=ui.resolution,kt++}for(let ui in bt)bt[ui].length=kt;Vt.probesSH.value=bt.textures,Vt.probesMin.value=bt.min,Vt.probesMax.value=bt.max,Vt.probesResolution.value=bt.resolution}jr.upload(B,kh(Se),Vt,ke)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0)jr.upload(B,kh(Se),Vt,ke),V.uniformsNeedUpdate=!1;if(V.isSpriteMaterial)Qe.setValue(B,"center",W.center);if(Qe.setValue(B,"modelViewMatrix",W.modelViewMatrix),Qe.setValue(B,"normalMatrix",W.normalMatrix),Qe.setValue(B,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let bt=V.uniformsGroups;for(let kt=0,ui=bt.length;kt<ui;kt++){let Gh=bt[kt];de.update(Gh,Kt),de.bind(Gh,Kt)}}return Kt}function bm(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function xm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,U,q){let V=De.get(w);if(V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1)V.__useRenderToTexture=!1;De.get(w.texture).__webglTexture=U,De.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let q=De.get(w);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,q=0){D=w,F=U,k=q;let V=null,W=!1,ue=!1;if(w){let le=De.get(w);if(le.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(B.FRAMEBUFFER,le.__webglFramebuffer),J.copy(w.viewport),ee.copy(w.scissor),fe=w.scissorTest,pe.viewport(J),pe.scissor(ee),pe.setScissorTest(fe),X=-1;return}else if(le.__webglFramebuffer===void 0)ke.setupRenderTarget(w);else if(le.__hasExternalTextures)ke.rebindTextures(w,De.get(w.texture).__webglTexture,De.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Be=w.depthTexture;if(le.__boundDepthTexture!==Be){if(Be!==null&&De.has(Be)&&(w.width!==Be.image.width||w.height!==Be.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(w)}}let xe=w.texture;if(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)ue=!0;let we=De.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray(we[U]))V=we[U][q];else V=we[U];W=!0}else if(w.samples>0&&ke.useMultisampledRTT(w)===!1)V=De.get(w).__webglMultisampledFramebuffer;else if(Array.isArray(we))V=we[q];else V=we;J.copy(w.viewport),ee.copy(w.scissor),fe=w.scissorTest}else J.copy(Ye).multiplyScalar(Le).floor(),ee.copy(He).multiplyScalar(Le).floor(),fe=gt;if(q!==0)V=I;if(pe.bindFramebuffer(B.FRAMEBUFFER,V))pe.drawBuffers(w,V);if(pe.viewport(J),pe.scissor(ee),pe.setScissorTest(fe),W){let le=De.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,le.__webglTexture,q)}else if(ue){let le=U;for(let xe=0;xe<w.textures.length;xe++){let we=De.get(w.textures[xe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+xe,we.__webglTexture,q,le)}}else if(w!==null&&q!==0){let le=De.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,le.__webglTexture,q)}X=-1};function zh(w){let U=De.get(w);if(U.__readFormat!==w.format||U.__readType!==w.type)U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=Ut.textureFormatReadable(w.format),U.__typeReadable=Ut.textureTypeReadable(w.type);return U}if(this.readRenderTargetPixels=function(w,U,q,V,W,ue,ve,le=0){if(!(w&&w.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=De.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0){if(xe=xe[ve],Array.isArray(xe))xe=xe[0]}if(xe){pe.bindFramebuffer(B.FRAMEBUFFER,xe);try{let we=w.textures[le],{format:Be,type:Je}=we;if(w.textures.length>1)B.readBuffer(B.COLOR_ATTACHMENT0+le);let ye=zh(we);if(ye.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(U>=0&&U<=w.width-V&&(q>=0&&q<=w.height-W))B.readPixels(U,q,V,W,re.convert(Be),re.convert(Je),ue)}finally{let we=D!==null?De.get(D).__webglFramebuffer:null;pe.bindFramebuffer(B.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(w,U,q,V,W,ue,ve,le=0){if(!(w&&w.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=De.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0){if(xe=xe[ve],Array.isArray(xe))xe=xe[0]}if(xe)if(U>=0&&U<=w.width-V&&(q>=0&&q<=w.height-W)){pe.bindFramebuffer(B.FRAMEBUFFER,xe);let we=w.textures[le],{format:Be,type:Je}=we;if(w.textures.length>1)B.readBuffer(B.COLOR_ATTACHMENT0+le);let ye=zh(we);if(ye.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ze),B.bufferData(B.PIXEL_PACK_BUFFER,ue.byteLength,B.STREAM_READ),B.readPixels(U,q,V,W,re.convert(Be),re.convert(Je),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Rt=D!==null?De.get(D).__webglFramebuffer:null;pe.bindFramebuffer(B.FRAMEBUFFER,Rt);let pt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await wd(B,pt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ze),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ue),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ze),B.deleteSync(pt),ue}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,q=0){let V=Math.pow(2,-q),W=Math.floor(w.image.width*V),ue=Math.floor(w.image.height*V),ve=U!==null?U.x:0,le=U!==null?U.y:0;ke.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,ve,le,W,ue),pe.unbindTexture()},this.copyTextureToTexture=function(w,U,q=null,V=null,W=0,ue=0){let ve,le,xe,we,Be,Je,ye,Ze,Rt,pt=w.isCompressedTexture?w.mipmaps[ue]:w.image;if(q!==null)ve=q.max.x-q.min.x,le=q.max.y-q.min.y,xe=q.isBox3?q.max.z-q.min.z:1,we=q.min.x,Be=q.min.y,Je=q.isBox3?q.min.z:0;else{let Qe=Math.pow(2,-W);if(ve=Math.floor(pt.width*Qe),le=Math.floor(pt.height*Qe),w.isDataArrayTexture)xe=pt.depth;else if(w.isData3DTexture)xe=Math.floor(pt.depth*Qe);else xe=1;we=0,Be=0,Je=0}if(V!==null)ye=V.x,Ze=V.y,Rt=V.z;else ye=0,Ze=0,Rt=0;let lt=re.convert(U.format),jt=re.convert(U.type),Se;if(U.isData3DTexture)ke.setTexture3D(U,0),Se=B.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)ke.setTexture2DArray(U,0),Se=B.TEXTURE_2D_ARRAY;else ke.setTexture2D(U,0),Se=B.TEXTURE_2D;pe.activeTexture(B.TEXTURE0),pe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),pe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),pe.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let sn=pe.getParameter(B.UNPACK_ROW_LENGTH),nt=pe.getParameter(B.UNPACK_IMAGE_HEIGHT),ts=pe.getParameter(B.UNPACK_SKIP_PIXELS),Kt=pe.getParameter(B.UNPACK_SKIP_ROWS),fa=pe.getParameter(B.UNPACK_SKIP_IMAGES);pe.pixelStorei(B.UNPACK_ROW_LENGTH,pt.width),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pt.height),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,we),pe.pixelStorei(B.UNPACK_SKIP_ROWS,Be),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,Je);let Ci=w.isDataArrayTexture||w.isData3DTexture,ns=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let Qe=De.get(w),Vt=De.get(U),Fn=De.get(Qe.__renderTarget),bt=De.get(Vt.__renderTarget);pe.bindFramebuffer(B.READ_FRAMEBUFFER,Fn.__webglFramebuffer),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let kt=0;kt<xe;kt++){if(Ci)B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,De.get(w).__webglTexture,W,Je+kt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,De.get(U).__webglTexture,ue,Rt+kt);B.blitFramebuffer(we,Be,we+ve,Be+le,ye,Ze,ye+ve,Ze+le,B.DEPTH_BUFFER_BIT,B.NEAREST)}pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||De.has(w)){let Qe=De.get(w),Vt=De.get(U);pe.bindFramebuffer(B.READ_FRAMEBUFFER,O),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,C);for(let Fn=0;Fn<xe;Fn++){if(Ci)B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Qe.__webglTexture,W,Je+Fn);else B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Qe.__webglTexture,W);if(ns)B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Vt.__webglTexture,ue,Rt+Fn);else B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Vt.__webglTexture,ue);if(W!==0)B.blitFramebuffer(we,Be,we+ve,Be+le,ye,Ze,ye+ve,Ze+le,B.COLOR_BUFFER_BIT,B.NEAREST);else if(ns)B.copyTexSubImage3D(Se,ue,ye,Ze,Rt+Fn,we,Be,ve,le);else B.copyTexSubImage2D(Se,ue,ye,Ze,we,Be,ve,le)}pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(ns)if(w.isDataTexture||w.isData3DTexture)B.texSubImage3D(Se,ue,ye,Ze,Rt,ve,le,xe,lt,jt,pt.data);else if(U.isCompressedArrayTexture)B.compressedTexSubImage3D(Se,ue,ye,Ze,Rt,ve,le,xe,lt,pt.data);else B.texSubImage3D(Se,ue,ye,Ze,Rt,ve,le,xe,lt,jt,pt);else if(w.isDataTexture)B.texSubImage2D(B.TEXTURE_2D,ue,ye,Ze,ve,le,lt,jt,pt.data);else if(w.isCompressedTexture)B.compressedTexSubImage2D(B.TEXTURE_2D,ue,ye,Ze,pt.width,pt.height,lt,pt.data);else B.texSubImage2D(B.TEXTURE_2D,ue,ye,Ze,ve,le,lt,jt,pt);if(pe.pixelStorei(B.UNPACK_ROW_LENGTH,sn),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,nt),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,ts),pe.pixelStorei(B.UNPACK_SKIP_ROWS,Kt),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,fa),ue===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0)B.generateMipmap(Se);pe.unbindTexture()},this.initRenderTarget=function(w){if(De.get(w).__webglFramebuffer===void 0)ke.setupRenderTarget(w)},this.initTexture=function(w){if(w.isCubeTexture)ke.setTextureCube(w,0);else if(w.isData3DTexture)ke.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)ke.setTexture2DArray(w,0);else ke.setTexture2D(w,0);pe.unbindTexture()},this.resetState=function(){F=0,k=0,D=null,pe.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ml}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}var ar=function(){var e="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",n=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=="object")return{supported:!1};var s=WebAssembly.validate(n)?o(t):o(e),r,a=WebAssembly.instantiate(s,{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){var x=new Uint8Array(f.length);for(var y=0;y<f.length;++y){var _=f.charCodeAt(y);x[y]=_>96?_-97:_>64?_-39:_+4}var T=0;for(var y=0;y<f.length;++y)x[T++]=x[y]<60?i[x[y]]:(x[y]-60)*64+x[++y];return x.buffer.slice(0,T)}function c(f,x,y,_,T,E,g){var v=f.exports.sbrk,A=_+3&-4,L=v(A*T),R=v(E.length),I=new Uint8Array(f.exports.memory.buffer);I.set(E,R);var O=x(L,_,T,R,E.length);if(O==0&&g)g(L,A,T);if(y.set(I.subarray(L,L+_*T)),v(L-v(0)),O!=0)throw Error("Malformed buffer data: "+O)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function p(f){var x={object:new Worker(f),pending:0,requests:{}};return x.object.onmessage=function(y){var _=y.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function b(f){var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),y=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(y);for(var T=u.length;T<f;++T)u[T]=p(_);for(var T=f;T<u.length;++T)u[T].object.postMessage({});u.length=f,URL.revokeObjectURL(_)}function S(f,x,y,_,T){var E=u[0];for(var g=1;g<u.length;++g)if(u[g].pending<E.pending)E=u[g];return new Promise(function(v,A){var L=new Uint8Array(y),R=++d;E.pending+=f,E.requests[R]={resolve:v,reject:A},E.object.postMessage({id:R,count:f,size:x,source:L,mode:_,filter:T},[L.buffer])})}function m(f){var x=f.data;self.ready.then(function(y){if(!x.id)return self.close();try{var _=new Uint8Array(x.count*x.size);c(y,y.exports[x.mode],_,x.count,x.size,x.source,y.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(T){self.postMessage({id:x.id,count:x.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(f){b(f)},decodeVertexBuffer:function(f,x,y,_,T){c(r,r.exports.meshopt_decodeVertexBuffer,f,x,y,_,r.exports[l[T]])},decodeIndexBuffer:function(f,x,y,_){c(r,r.exports.meshopt_decodeIndexBuffer,f,x,y,_)},decodeIndexSequence:function(f,x,y,_){c(r,r.exports.meshopt_decodeIndexSequence,f,x,y,_)},decodeGltfBuffer:function(f,x,y,_,T,E){c(r,r.exports[h[T]],f,x,y,_,r.exports[l[E]])},decodeGltfBufferAsync:function(f,x,y,_,T){if(u.length>0)return S(f,x,y,h[_],l[T]);return a.then(function(){var E=new Uint8Array(f*x);return c(r,r.exports[h[_]],E,f,x,y,r.exports[l[T]]),E})}}}();var or=`
precision highp float; precision highp sampler2D;
uniform sampler2D uPano,uStroke; uniform vec3 uSun,uSunC,uSH[9]; uniform float uTime,uGlow,uExpo,uSpotA; uniform vec2 uTilt; uniform vec4 uSpot;
const float PI=3.14159265;
vec2 eq(vec3 d){return vec2(.5+atan(d.x,-d.z)*.15915494,.5+asin(clamp(d.y,-1.,1.))*.31830989);}
vec3 dec(vec3 c){return c*c*2.;}
vec3 pano(vec3 d,float l){return dec(textureLod(uPano,eq(d),l).rgb);}
vec3 irr(vec3 n){return max(vec3(0),uSH[0]+uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x+uSH[4]*(n.x*n.y)+uSH[5]*(n.y*n.z)+uSH[6]*(3.*n.z*n.z-1.)+uSH[7]*(n.x*n.z)+uSH[8]*(n.x*n.x-n.y*n.y));}
// with the stage lamp on, what lies in the dark turns to blue dusk instead of brown
vec3 outc(vec3 c){c*=uExpo;c*=mix(vec3(1.),vec3(.50,.80,1.75),(1.-smoothstep(.35,.8,uExpo))*min(uSpotA,1.)*(1.-smoothstep(.10,.42,dot(c,vec3(.3,.6,.1)))));c+=uGlow*vec3(1.,.80,.56)*(.35+c);c=mix(c,1.-exp(-c*1.35),smoothstep(.55,1.6,max(c.r,max(c.g,c.b))));c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(.41666))-.055,step(.0031308,c));float l=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(l),c,1.17),0.,1.);return mix(c,c*c*(3.-2.*c),.42);}
vec3 lamp(vec3 c,vec3 p){return c*(1.+uSpotA*(1.-smoothstep(uSpot.w*.6,uSpot.w,distance(p,uSpot.xyz))));}
vec2 soff(vec4 s){return (s.rg-.50196)*.25;}
float h11(float p){p=fract(p*.1031);p*=p+33.33;return fract(p*(p+p));}
`;var Mf="in vec3 position; in vec4 a; in vec4 b; out vec2 vq,vo; out vec4 vb; void main(){vq=position.xy;float c=cos(a.z),s=sin(a.z);vec2 p=position.xy*vec2(a.w,b.x);p.y+=b.y*(position.x*position.x-.3)*a.w;p=mat2(c,s,-s,c)*p;vo=-p;vb=b;gl_Position=vec4((a.xy+p)*2.-1.,0.,1.);}",wf=`precision highp float; in vec2 vq,vo; in vec4 vb; out vec4 o; float h(float p){p=fract(p*.1031);p*=p+33.33;return fract(p*(p+p));}
float n(float x,float s){float i=floor(x),f=fract(x);return mix(h(i+s),h(i+1.+s),f*f*(3.-2.*f));}
void main(){float y=vq.y,x=vq.x;float br=n(y*9.+x*.6,vb.z*91.)*.6+n(y*23.,vb.z*37.)*.4;float e=1.-.5*n(y*13.,vb.z*53.);if(abs(y)>.92-.16*n(x*5.,vb.z*7.)||x>e||x<-1.+.18*n(y*8.,vb.z*11.))discard;if(x>.35&&br<(x-.35)*.75)discard;
o=vec4(vo*4.+.50196,clamp(br*.8+.1+.22*(-y)*step(.6,abs(y)),0.,1.),vb.z);}`,Tf="out vec3 vd; void main(){vd=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",Af=`
precision highp float; precision highp sampler2D;
uniform sampler2D uPano,uStroke; uniform vec3 uSun,uSunC,uSH[9]; uniform float uTime,uGlow,uExpo,uSpotA; uniform vec2 uTilt; uniform vec4 uSpot;
const float PI=3.14159265;
vec2 eq(vec3 d){return vec2(.5+atan(d.x,-d.z)*.15915494,.5+asin(clamp(d.y,-1.,1.))*.31830989);}
vec3 dec(vec3 c){return c*c*2.;}
vec3 pano(vec3 d,float l){return dec(textureLod(uPano,eq(d),l).rgb);}
vec3 irr(vec3 n){return max(vec3(0),uSH[0]+uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x+uSH[4]*(n.x*n.y)+uSH[5]*(n.y*n.z)+uSH[6]*(3.*n.z*n.z-1.)+uSH[7]*(n.x*n.z)+uSH[8]*(n.x*n.x-n.y*n.y));}
// with the stage lamp on, what lies in the dark turns to blue dusk instead of brown
vec3 outc(vec3 c){c*=uExpo;c*=mix(vec3(1.),vec3(.50,.80,1.75),(1.-smoothstep(.35,.8,uExpo))*min(uSpotA,1.)*(1.-smoothstep(.10,.42,dot(c,vec3(.3,.6,.1)))));c+=uGlow*vec3(1.,.80,.56)*(.35+c);c=mix(c,1.-exp(-c*1.35),smoothstep(.55,1.6,max(c.r,max(c.g,c.b))));c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(.41666))-.055,step(.0031308,c));float l=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(l),c,1.17),0.,1.);return mix(c,c*c*(3.-2.*c),.42);}
vec3 lamp(vec3 c,vec3 p){return c*(1.+uSpotA*(1.-smoothstep(uSpot.w*.6,uSpot.w,distance(p,uSpot.xyz))));}
vec2 soff(vec4 s){return (s.rg-.50196)*.25;}
float h11(float p){p=fract(p*.1031);p*=p+33.33;return fract(p*(p+p));}
uniform vec4 uFil; uniform vec3 uFilV;
vec3 grad(vec3 c,float b){vec2 p=vec2(gl_FragCoord.x/uFilV.x,uFilV.y-gl_FragCoord.y/uFilV.x-uFilV.z);p+=(b-.5)*uFilV.y*vec2(.09,.06);float g=(1.-smoothstep(uFil.x,uFil.x+uFil.y,p.y))*(1.-smoothstep(uFil.w,uFil.w*1.75,p.x));g=max(uFil.z>0.?g:0.,1.-smoothstep(66.,150.,p.y));
 float l=dot(c,vec3(.3,.59,.11));vec3 t=mix(vec3(.10,.27,.57),vec3(.222,.412,.68),smoothstep(.36,.95,l));if(uFil.z<=0.){float q=p.y/(uFilV.y-2.*uFilV.z);g=1.-smoothstep(.10,.58,q);t=mix(vec3(.08,.20,.50),vec3(.36,.47,.78),smoothstep(.45,.95,l))*(1.-.22*(1.-smoothstep(44.,120.,p.y)));float e=uFil.x/(uFilV.y-2.*uFilV.z)-.05;c=mix(c,vec3(.975,.845,.765),uFil.y<0.?.86*(1.-smoothstep(uFil.w,uFil.w*1.3,p.x)):smoothstep(e,e+.11,q)*.80);if(uFil.y<0.)g*=smoothstep(uFil.w,uFil.w*1.3,p.x);}return mix(c,t,g*abs(uFil.z)*.96);}
in vec3 vd; out vec4 o; uniform float uDrift;
void main(){vec3 d=normalize(vd);float el=asin(clamp(d.y,-1.,1.));el+=uDrift*max(el,0.)*smoothstep(.02,.28,el);el=el<.7?el:.7+.55*(1.-exp((.7-el)/.55));d=vec3(normalize(d.xz)*cos(el),sin(el)).xzy;vec2 uv=eq(d);vec2 k1=vec2(12.,6.),k2=vec2(30.,15.);
 vec4 s1=texture(uStroke,uv*k1),s2=texture(uStroke,uv.yx*k2.yx+.37);vec2 o2=soff(s2).yx;
 vec2 u1=uv+soff(s1)/k1,u2=uv+o2/k2;vec3 c1=dec(textureLod(uPano,u1,1.).rgb),c2=dec(textureLod(uPano,u2,0.).rgb),c0=dec(textureLod(uPano,uv,0.).rgb);
 float det=smoothstep(.015,.10,length(c1-c0));float m=max(step(.62,s2.a),det);vec3 c=mix(c1,c2,m);float b=mix(s1.b,s2.b,m);float id=mix(s1.a,s2.a,m);
 c*=1.+(b-.5)*.17+(id-.5)*.07;c=mix(c,c*vec3(1.05,1.,.95),step(.8,id));
 float sd=max(dot(d,uSun),0.);c+=vec3(1.,.72,.42)*(pow(sd,900.)*1.2+pow(sd,24.)*.16);
 o=vec4(grad(outc(c),b),1.);}`,Ef=`
precision highp float; precision highp sampler2D;
uniform sampler2D uPano,uStroke; uniform vec3 uSun,uSunC,uSH[9]; uniform float uTime,uGlow,uExpo,uSpotA; uniform vec2 uTilt; uniform vec4 uSpot;
const float PI=3.14159265;
vec2 eq(vec3 d){return vec2(.5+atan(d.x,-d.z)*.15915494,.5+asin(clamp(d.y,-1.,1.))*.31830989);}
vec3 dec(vec3 c){return c*c*2.;}
vec3 pano(vec3 d,float l){return dec(textureLod(uPano,eq(d),l).rgb);}
vec3 irr(vec3 n){return max(vec3(0),uSH[0]+uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x+uSH[4]*(n.x*n.y)+uSH[5]*(n.y*n.z)+uSH[6]*(3.*n.z*n.z-1.)+uSH[7]*(n.x*n.z)+uSH[8]*(n.x*n.x-n.y*n.y));}
// with the stage lamp on, what lies in the dark turns to blue dusk instead of brown
vec3 outc(vec3 c){c*=uExpo;c*=mix(vec3(1.),vec3(.50,.80,1.75),(1.-smoothstep(.35,.8,uExpo))*min(uSpotA,1.)*(1.-smoothstep(.10,.42,dot(c,vec3(.3,.6,.1)))));c+=uGlow*vec3(1.,.80,.56)*(.35+c);c=mix(c,1.-exp(-c*1.35),smoothstep(.55,1.6,max(c.r,max(c.g,c.b))));c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(.41666))-.055,step(.0031308,c));float l=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(l),c,1.17),0.,1.);return mix(c,c*c*(3.-2.*c),.42);}
vec3 lamp(vec3 c,vec3 p){return c*(1.+uSpotA*(1.-smoothstep(uSpot.w*.6,uSpot.w,distance(p,uSpot.xyz))));}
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
 vec4 w=m*vec4(p,1.);vP=w.xyz;vN=normalize(mat3(m)*aN.xyz);vAO=aN.w;vA=pow(aC.rgb,vec3(2.2));vM=uPal[int(aC.a*255.+.5)];gl_Position=projectionMatrix*viewMatrix*w;}`,Rf=`
precision highp float; precision highp sampler2D;
uniform sampler2D uPano,uStroke; uniform vec3 uSun,uSunC,uSH[9]; uniform float uTime,uGlow,uExpo,uSpotA; uniform vec2 uTilt; uniform vec4 uSpot;
const float PI=3.14159265;
vec2 eq(vec3 d){return vec2(.5+atan(d.x,-d.z)*.15915494,.5+asin(clamp(d.y,-1.,1.))*.31830989);}
vec3 dec(vec3 c){return c*c*2.;}
vec3 pano(vec3 d,float l){return dec(textureLod(uPano,eq(d),l).rgb);}
vec3 irr(vec3 n){return max(vec3(0),uSH[0]+uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x+uSH[4]*(n.x*n.y)+uSH[5]*(n.y*n.z)+uSH[6]*(3.*n.z*n.z-1.)+uSH[7]*(n.x*n.z)+uSH[8]*(n.x*n.x-n.y*n.y));}
// with the stage lamp on, what lies in the dark turns to blue dusk instead of brown
vec3 outc(vec3 c){c*=uExpo;c*=mix(vec3(1.),vec3(.50,.80,1.75),(1.-smoothstep(.35,.8,uExpo))*min(uSpotA,1.)*(1.-smoothstep(.10,.42,dot(c,vec3(.3,.6,.1)))));c+=uGlow*vec3(1.,.80,.56)*(.35+c);c=mix(c,1.-exp(-c*1.35),smoothstep(.55,1.6,max(c.r,max(c.g,c.b))));c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(.41666))-.055,step(.0031308,c));float l=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(l),c,1.17),0.,1.);return mix(c,c*c*(3.-2.*c),.42);}
vec3 lamp(vec3 c,vec3 p){return c*(1.+uSpotA*(1.-smoothstep(uSpot.w*.6,uSpot.w,distance(p,uSpot.xyz))));}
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
 o=vec4(outc(lamp(c,vP)),uFade);}`,Ro=`
precision highp float; precision highp sampler2D;
uniform sampler2D uPano,uStroke; uniform vec3 uSun,uSunC,uSH[9]; uniform float uTime,uGlow,uExpo,uSpotA; uniform vec2 uTilt; uniform vec4 uSpot;
const float PI=3.14159265;
vec2 eq(vec3 d){return vec2(.5+atan(d.x,-d.z)*.15915494,.5+asin(clamp(d.y,-1.,1.))*.31830989);}
vec3 dec(vec3 c){return c*c*2.;}
vec3 pano(vec3 d,float l){return dec(textureLod(uPano,eq(d),l).rgb);}
vec3 irr(vec3 n){return max(vec3(0),uSH[0]+uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x+uSH[4]*(n.x*n.y)+uSH[5]*(n.y*n.z)+uSH[6]*(3.*n.z*n.z-1.)+uSH[7]*(n.x*n.z)+uSH[8]*(n.x*n.x-n.y*n.y));}
// with the stage lamp on, what lies in the dark turns to blue dusk instead of brown
vec3 outc(vec3 c){c*=uExpo;c*=mix(vec3(1.),vec3(.50,.80,1.75),(1.-smoothstep(.35,.8,uExpo))*min(uSpotA,1.)*(1.-smoothstep(.10,.42,dot(c,vec3(.3,.6,.1)))));c+=uGlow*vec3(1.,.80,.56)*(.35+c);c=mix(c,1.-exp(-c*1.35),smoothstep(.55,1.6,max(c.r,max(c.g,c.b))));c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(.41666))-.055,step(.0031308,c));float l=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(l),c,1.17),0.,1.);return mix(c,c*c*(3.-2.*c),.42);}
vec3 lamp(vec3 c,vec3 p){return c*(1.+uSpotA*(1.-smoothstep(uSpot.w*.6,uSpot.w,distance(p,uSpot.xyz))));}
vec2 soff(vec4 s){return (s.rg-.50196)*.25;}
float h11(float p){p=fract(p*.1031);p*=p+33.33;return fract(p*(p+p));}
in vec4 aN; in vec4 aC; uniform vec3 uC; uniform float uS; out vec3 vN,vP,vA,vQ; out float vAO,vSu;
void main(){vec3 p=position*uS+uC;vQ=p;vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*aN.xyz);vAO=aN.w;vSu=aC.a;vA=pow(aC.rgb,vec3(2.2));gl_Position=projectionMatrix*viewMatrix*w;}`,Co=`
precision highp float; precision highp sampler2D;
uniform sampler2D uPano,uStroke; uniform vec3 uSun,uSunC,uSH[9]; uniform float uTime,uGlow,uExpo,uSpotA; uniform vec2 uTilt; uniform vec4 uSpot;
const float PI=3.14159265;
vec2 eq(vec3 d){return vec2(.5+atan(d.x,-d.z)*.15915494,.5+asin(clamp(d.y,-1.,1.))*.31830989);}
vec3 dec(vec3 c){return c*c*2.;}
vec3 pano(vec3 d,float l){return dec(textureLod(uPano,eq(d),l).rgb);}
vec3 irr(vec3 n){return max(vec3(0),uSH[0]+uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x+uSH[4]*(n.x*n.y)+uSH[5]*(n.y*n.z)+uSH[6]*(3.*n.z*n.z-1.)+uSH[7]*(n.x*n.z)+uSH[8]*(n.x*n.x-n.y*n.y));}
// with the stage lamp on, what lies in the dark turns to blue dusk instead of brown
vec3 outc(vec3 c){c*=uExpo;c*=mix(vec3(1.),vec3(.50,.80,1.75),(1.-smoothstep(.35,.8,uExpo))*min(uSpotA,1.)*(1.-smoothstep(.10,.42,dot(c,vec3(.3,.6,.1)))));c+=uGlow*vec3(1.,.80,.56)*(.35+c);c=mix(c,1.-exp(-c*1.35),smoothstep(.55,1.6,max(c.r,max(c.g,c.b))));c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(.41666))-.055,step(.0031308,c));float l=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(l),c,1.17),0.,1.);return mix(c,c*c*(3.-2.*c),.42);}
vec3 lamp(vec3 c,vec3 p){return c*(1.+uSpotA*(1.-smoothstep(uSpot.w*.6,uSpot.w,distance(p,uSpot.xyz))));}
vec2 soff(vec4 s){return (s.rg-.50196)*.25;}
float h11(float p){p=fract(p*.1031);p*=p+33.33;return fract(p*(p+p));}
in vec3 vN,vP,vA,vQ; in float vAO,vSu; out vec4 o; uniform float uBase,uSpan; uniform vec4 uFil; uniform vec3 uFilV;
void main(){vec3 V=normalize(cameraPosition-vP),N=normalize(vN);float top=smoothstep(.6,.9,N.y);float ang=atan(N.z,N.x);
 vec2 t=mix(vec2(vP.x*N.z-vP.z*N.x+floor(ang*3.)*.37,vP.y)*.21,vP.xz*.23,top);vec4 s=texture(uStroke,mix(t.yx,t,top));vec4 s2=texture(uStroke,mix(t.yx,t,top)*2.7+.3);
 float b=mix(s.b,s2.b,.45),id=mix(s.a,s2.a,.4);vec3 A=vA*(1.+(id-.5)*.55+(b-.5)*.42);A=mix(A,A*vec3(1.25,.98,.86),smoothstep(.62,.9,id)*.7);A=mix(A,A*vec3(.86,1.,1.2),smoothstep(.4,.1,id)*.6);
 float ao=vAO*vAO;float sv=smoothstep(.02,.62,vSu+(id-.5)*.22);vec3 c=A*(irr(N)*mix(vec3(.42,.42,.55),vec3(1.),ao)+uSunC*sv*1.05);
 float fr=pow(1.-max(dot(N,V),0.),4.);c+=pano(reflect(-V,N),6.)*fr*.12;
 float d=distance(cameraPosition,vP);vec3 fog=pano(normalize(vec3(-V.x,min(-V.y,-.02),-V.z)),4.5);float f=smoothstep(uBase+uSpan,uBase,vP.y+((id-.5)*1.3+(s.b-.5)*.8)*uSpan*.3);f=max(f,clamp(1.-exp(-d*d*.0002),0.,.6));c=mix(c,fog*(1.+(b-.5)*.1),f);
 c=outc(lamp(c,vP));if(uFil.z<-.01){float q=(uFilV.y-gl_FragCoord.y/uFilV.x-uFilV.z)/(uFilV.y-2.*uFilV.z),e=uFil.x/(uFilV.y-2.*uFilV.z)-.05;c=mix(c,vec3(.975,.845,.765),(uFil.y<0.?1.-smoothstep(uFil.w,uFil.w*1.3,gl_FragCoord.x/uFilV.x+(b-.5)*30.):smoothstep(e,e+.10,q+(b-.5)*.05))*-.80*uFil.z);}o=vec4(c,1.);}`,Cf=`
precision highp float; precision highp sampler2D;
uniform sampler2D uPano,uStroke; uniform vec3 uSun,uSunC,uSH[9]; uniform float uTime,uGlow,uExpo,uSpotA; uniform vec2 uTilt; uniform vec4 uSpot;
const float PI=3.14159265;
vec2 eq(vec3 d){return vec2(.5+atan(d.x,-d.z)*.15915494,.5+asin(clamp(d.y,-1.,1.))*.31830989);}
vec3 dec(vec3 c){return c*c*2.;}
vec3 pano(vec3 d,float l){return dec(textureLod(uPano,eq(d),l).rgb);}
vec3 irr(vec3 n){return max(vec3(0),uSH[0]+uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x+uSH[4]*(n.x*n.y)+uSH[5]*(n.y*n.z)+uSH[6]*(3.*n.z*n.z-1.)+uSH[7]*(n.x*n.z)+uSH[8]*(n.x*n.x-n.y*n.y));}
// with the stage lamp on, what lies in the dark turns to blue dusk instead of brown
vec3 outc(vec3 c){c*=uExpo;c*=mix(vec3(1.),vec3(.50,.80,1.75),(1.-smoothstep(.35,.8,uExpo))*min(uSpotA,1.)*(1.-smoothstep(.10,.42,dot(c,vec3(.3,.6,.1)))));c+=uGlow*vec3(1.,.80,.56)*(.35+c);c=mix(c,1.-exp(-c*1.35),smoothstep(.55,1.6,max(c.r,max(c.g,c.b))));c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(.41666))-.055,step(.0031308,c));float l=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(l),c,1.17),0.,1.);return mix(c,c*c*(3.-2.*c),.42);}
vec3 lamp(vec3 c,vec3 p){return c*(1.+uSpotA*(1.-smoothstep(uSpot.w*.6,uSpot.w,distance(p,uSpot.xyz))));}
vec2 soff(vec4 s){return (s.rg-.50196)*.25;}
float h11(float p){p=fract(p*.1031);p*=p+33.33;return fract(p*(p+p));}
in vec4 aI; in vec4 aJ; out vec2 vu,vl; out vec3 vP; out float vk,vs; uniform float uDrift;
void main(){vec3 c=aI.xyz;c.x+=sin(uTime*.03+aJ.y*9.)*1.2;vec3 f=cameraPosition-c;f.y=0.;f=normalize(f);vec3 r=normalize(cross(vec3(0,1,0),f));vec2 q=position.xy;vec3 w=c+r*q.x*aI.w*aJ.w+vec3(0,1,0)*q.y*aI.w;vP=w;vu=(q*vec2(sign(aJ.z),1.)*.5+.5);vl=vu;vk=aJ.x;vs=aI.w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,Pf=`
precision highp float; precision highp sampler2D;
uniform sampler2D uPano,uStroke; uniform vec3 uSun,uSunC,uSH[9]; uniform float uTime,uGlow,uExpo,uSpotA; uniform vec2 uTilt; uniform vec4 uSpot;
const float PI=3.14159265;
vec2 eq(vec3 d){return vec2(.5+atan(d.x,-d.z)*.15915494,.5+asin(clamp(d.y,-1.,1.))*.31830989);}
vec3 dec(vec3 c){return c*c*2.;}
vec3 pano(vec3 d,float l){return dec(textureLod(uPano,eq(d),l).rgb);}
vec3 irr(vec3 n){return max(vec3(0),uSH[0]+uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x+uSH[4]*(n.x*n.y)+uSH[5]*(n.y*n.z)+uSH[6]*(3.*n.z*n.z-1.)+uSH[7]*(n.x*n.z)+uSH[8]*(n.x*n.x-n.y*n.y));}
// with the stage lamp on, what lies in the dark turns to blue dusk instead of brown
vec3 outc(vec3 c){c*=uExpo;c*=mix(vec3(1.),vec3(.50,.80,1.75),(1.-smoothstep(.35,.8,uExpo))*min(uSpotA,1.)*(1.-smoothstep(.10,.42,dot(c,vec3(.3,.6,.1)))));c+=uGlow*vec3(1.,.80,.56)*(.35+c);c=mix(c,1.-exp(-c*1.35),smoothstep(.55,1.6,max(c.r,max(c.g,c.b))));c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(.41666))-.055,step(.0031308,c));float l=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(l),c,1.17),0.,1.);return mix(c,c*c*(3.-2.*c),.42);}
vec3 lamp(vec3 c,vec3 p){return c*(1.+uSpotA*(1.-smoothstep(uSpot.w*.6,uSpot.w,distance(p,uSpot.xyz))));}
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
 a*=smoothstep(5.,13.,d)*uCloudA;o=vec4(grad(outc(q),b),a);}`;var If=[[.4591,.3563,.3875],[-.135,-.0475,.0138],[-.026,-.0098,-.005],[.0807,.0356,.0177],[-.0778,-.0433,-.0168],[.0309,.0197,.0092],[.0178,.0083,6e-4],[-.0411,-.0228,-.0094],[.0622,.0306,.0043]];var ze=(e,t,n)=>new G(e,t,n),$l=ze(-.8,.33,.5).normalize(),Ge={uPano:{value:null},uStroke:{value:null},uCloud:{value:null},uSun:{value:$l},uSunC:{value:new Ie(2.15,1.42,.86)},uSH:{value:If.map((e)=>ze(...e))},uTime:{value:0},uGlow:{value:0},uExpo:{value:1.06},uSpot:{value:new je(0,8,0,5)},uSpotV:{value:new je(0,0,0,5)},uSpotA:{value:0},uTilt:{value:new Ne},uDrift:{value:0},uFil:{value:new je(0,100,0,1e5)},uFilV:{value:new G(1,1,0)},uCloudA:{value:1},uPal:{value:[]},uBend:{value:0}},cv=(e)=>new Promise((t,n)=>{let i=new Image;i.crossOrigin="anonymous",i.decoding="async",i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>t(i)),i.onerror=n,i.src=e});async function Ql(e,t=!0,n=Kn){let i=new xt(await cv(e));return i.colorSpace=Rn,i.wrapS=n,i.wrapT=Jn,i.generateMipmaps=t,i.minFilter=t?qt:Pt,i.magFilter=Pt,i.needsUpdate=!0,i}async function Lf(e){await ar.ready;let t=await pa(e);if(new Uint8Array(t,0,2)[0]===31)t=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();let n=new DataView(t).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),s=4+n,r={};Ge.uPal.value=Array.from({length:40},(a,o)=>new je(...i.pal[o]||[0,1,0],0));for(let a of i.mesh){let o=new Uint8Array(a.v*16);ar.decodeVertexBuffer(o,a.v,16,new Uint8Array(t,s+a.off[0],a.off[1]));let c=new Uint8Array(a.i*a.w);ar.decodeIndexBuffer(c,a.i,a.w,new Uint8Array(t,s+a.off[2],a.off[3]));let l=new St,h=new yi(new Int16Array(o.buffer),8),u=new yi(new Int8Array(o.buffer),16),d=new yi(o,16);l.setAttribute("position",new ei(h,3,0,!0)),l.setAttribute("aN",new ei(u,4,8,!0)),l.setAttribute("aC",new ei(d,4,12,!0)),l.setIndex(new yt(a.w===4?new Uint32Array(c.buffer):new Uint16Array(c.buffer),1)),l.boundingSphere=new on(ze(...a.c),a.s*1.75),l.userData=a,r[a.n]=l}return{geo:r,put:i.put,J:i}}var Df=(e)=>Object.fromEntries(e.split(" ").map((t)=>[t,Ge[t]])),lv="uPano uStroke uSun uSunC uSH uTime uGlow uExpo uTilt uSpot uSpotA";function Tn(e,t,n={},i={}){return new cn({glslVersion:vi,vertexShader:e,fragmentShader:t,uniforms:{...Df(lv),...n},...i})}function Po(e,t={},n={}){let i=e.userData;return Tn(Ef,Rf,{uC:{value:ze(...i.c)},uS:{value:i.s},uPal:Ge.uPal,uBend:Ge.uBend,uFade:{value:1},uShade:{value:1},uTint:{value:ze(1,1,1)},...n},{side:_t,...t})}function Ff(e,t=1024){let n=new pn(t,t,{type:Sn,format:zn,generateMipmaps:!0,minFilter:qt,magFilter:Pt,wrapS:Kn,wrapT:Kn,depthBuffer:!1}),i=7,s=()=>(i=i*16807%2147483647,i/2147483647),r=[],a=[];for(let[h,u,d]of[[420,.062,.02],[1100,.046,.0125],[1500,.032,.0085]])for(let p=0;p<h;p++){let b=s(),S=s(),m=(s()-.5)*1.5+(s()<.12?1.2:0),f=u*(.7+.5*s()),x=d*(.7+.6*s()),y=(s()-.5)*.35,_=s();for(let T=-1;T<2;T++)for(let E=-1;E<2;E++){let g=b+T,v=S+E;if(g<-.08||g>1.08||v<-.08||v>1.08)continue;r.push(g,v,m,f),a.push(x,y,_,0)}}let o=new sr;o.setAttribute("position",new yt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),o.setIndex([0,1,2,0,2,3]),o.setAttribute("a",new an(new Float32Array(r),4)),o.setAttribute("b",new an(new Float32Array(a),4)),o.instanceCount=r.length/4;let c=new tt(o,new Gr({glslVersion:vi,vertexShader:Mf,fragmentShader:wf,depthTest:!1,depthWrite:!1,side:_t}));c.frustumCulled=!1;let l=new ps;return l.add(c),e.setRenderTarget(n),e.setClearColor(new Ie().setRGB(.50196,.50196,.5,Qt),.5),e.clear(),e.render(l,new nr),e.setRenderTarget(null),o.dispose(),n.texture.anisotropy=4,n.texture}var xs=Ue,Nf=wt,Of=new xs().set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1),hv=Of.clone().invert(),uv=(e)=>Of.clone().multiply(new xs().fromArray(e)).multiply(hv),Uf={cello:["cello0"],bass:["cello1"],violin:["violin1"],tuba:["tuba1"],trumpet:["trumpet1"],trombone:["trombone1"],clarinet:["clarinet1"],oboe:["oboe1"],flute:["flute1"],cymbal:["cymbal0"]},dv={cello:[.035,.02],bass:[.04,.02],violin:[.1,.1],piano:[0,0],harp:[.03,0],tuba:[.05,.05],timpani:[.012,.02],horn:[.07,.06],trumpet:[.07,.1],trombone:[.06,.08],clarinet:[.06,.08],oboe:[.06,.08],flute:[.07,.09],cymbal:[.35,.05]},fv={violin:0,cello:0,bass:0,harp:0,clarinet:1,oboe:1,flute:1,horn:2,trumpet:2,trombone:2,tuba:2,timpani:3,cymbal:3,piano:3},pv={cello0:[-.19,.05,.08],bass0:[-.49,.49,-.49],bass1:[.31,.49,-.31],violin0:[-.84,.38,-.08],violin1:[1.38,.8,.07],violin2:[-.68,.6,.08],tuba0:[0,.52,-.4],trumpet0:[0,.3,0],trumpet1:[0,.25,-.25],trumpet2:[0,.16,0],trombone0:[-.08,.32,0],clarinet0:[0,.13,-.4],clarinet1:[0,.25,0],oboe0:[-.16,.27,-.13],flute0:[-.32,.4,-.36],cymbal0:[-.6,0,-.72],cymbal1:[-.08,0,-.73]};function mv(e,t){let n=e.getAttribute("position"),{userData:i,index:s}=e,r=n.count,a=new Uint32Array(r).map((u,d)=>d),o=(u)=>{while(a[u]!==u)u=a[u]=a[a[u]];return u},c=new Map,l=(u)=>n.getY(u)*i.s+i.c[1];for(let u=0;u<r;u++){let d=n.getX(u)+","+n.getY(u)+","+n.getZ(u),p=c.get(d);if(p===void 0)c.set(d,u);else a[o(u)]=o(p)}for(let u=0;u<s.count;u+=3){let d=o(s.getX(u));a[o(s.getX(u+1))]=d,a[o(s.getX(u+2))]=o(d)}let h=new Map;for(let u=0;u<r;u++){let d=l(u),p=n.getX(u)*i.s+i.c[0],b=n.getZ(u)*i.s+i.c[2];for(let{x:S,z:m,w:f,d:x,turn:y,h:_}of t){if(d<=_-.02)continue;let T=p-S,E=b-m,g=Math.cos(y),v=Math.sin(y);if(Math.abs(T*g-E*v)<f&&Math.abs(T*v+E*g)<x){let A=o(u);h.set(A,Math.min(h.get(A)??1e9,_-.02))}}}for(let u=0;u<r;u++){let d=h.get(o(u));if(d!==void 0&&l(u)>d)n.setY(u,(d-i.c[1])/i.s)}return n.needsUpdate=!0,{parts:new Set([...a.keys()].map(o)).size,cut:h.size}}function kf(e,t=[]){let n=new Dt,i=e.geo,s={},r=[],a={},o=mv(i.rock,t);e.put.forEach((A,L)=>{let R=uv(A.m),I=pv[A.k+(a[A.k]=(a[A.k]??-1)+1)];if(I)R.premultiply(new xs().makeTranslation(...I));let O=ze(),C=new Nf,F=ze();R.decompose(O,C,F);let k={k:A.k,i:L,ph:A.ph,base:R,pos:O,q:C,s:F,fam:fv[A.k],w:0,hit:0,foot:O.clone()};if("cello bass".includes(A.k))k.foot=ze(0,0,.8).applyMatrix4(R);else if("trumpet trombone clarinet oboe flute".includes(A.k))k.foot=ze(0,0,.36).applyMatrix4(R);r.push(k)});let c=(A,L,R)=>{let I=new Or(i[A],Po(i[A],R),L);return I.frustumCulled=!1,I.instanceMatrix.setUsage(yd),n.add(I),I};for(let A in Uf){let L=r.filter((R)=>R.k===A);if(L.length)s[A]={L,ms:Uf[A].map((R)=>c(R,L.length))}}let l=r.filter((A)=>"cello bass violin".includes(A.k)),h=c("bow",l.length),u=r.filter((A)=>A.k==="trombone"),d=c("slide1",u.length),p=new tt(i.rock,Tn(Ro,Co,{uFil:Ge.uFil,uFilV:Ge.uFilV,uC:{value:ze(...i.rock.userData.c)},uS:{value:i.rock.userData.s},uBase:{value:-3.6},uSpan:{value:3.4}}));n.add(p);let b=new xs,S=new xs,m=new Nf,f=new yn,x=ze(),y=ze(),_=new xs;function T(A,L=0){let R=A.t;for(let I of r){if(I.v||I.hit){if(I.v=(I.v||0)+(-I.hit*70-(I.v||0)*6)*L,I.hit+=I.v*L,Math.abs(I.hit)+Math.abs(I.v)<.002)I.hit=I.v=0}let O=A.wake[I.fam],[C,F]=dv[I.k],k=R*(1.1+.5*A.energy),D=(.25+.75*O)*(1+.35*A.energy),X=Math.sin(k+I.ph)*C*D,z=Math.sin(k*.83+I.ph*1.7)*C*.6*D;f.set(z+I.hit*.35+A.tilt.y*.1*(1+C*3)+A.bowing*.26*Math.cos(A.az||0),0,-A.bowing*.26*Math.sin(A.az||0)-X-A.tilt.x*.15*(1+C*4)),m.setFromEuler(f),x.set(A.tilt.x*.06,Math.sin(k*1.3+I.ph)*F*D+O*F*3+A.energy*F*2+I.hit*.25,0),b.makeTranslation(I.foot.x+x.x,I.foot.y+x.y,I.foot.z+x.z).multiply(S.makeRotationFromQuaternion(m)).multiply(_.makeTranslation(-I.foot.x,-I.foot.y,-I.foot.z)).multiply(I.base),(I.m??=new xs).copy(b)}for(let I in s)for(let O of s[I].ms)s[I].L.forEach((C,F)=>O.setMatrixAt(F,C.m)),O.instanceMatrix.needsUpdate=!0;l.forEach((I,O)=>{let C=A.wake[0],F=I.k==="violin"?2.1:1.35,k=Math.sin(R*F*(1+.4*A.energy)+I.ph*2)*.3*C+A.tilt.x*.16,D=I.k==="violin"?.165:.225,X=Math.sin(R*.7+I.ph)*.1*C;_.makeTranslation(.12+k,D,.055).multiply(S.makeRotationY(Math.PI/2+X)),h.setMatrixAt(O,b.copy(I.m).multiply(_))}),h.instanceMatrix.needsUpdate=!0,u.forEach((I,O)=>{d.setMatrixAt(O,b.copy(I.m).multiply(_.makeTranslation(0,0,-(.14+.14*Math.sin(R*1.1+I.ph))*A.wake[2])))}),d.instanceMatrix.needsUpdate=!0}let E=ze();function g(A,L,R){let I=null,O=9;for(let C of r)if(E.set(0,0,0).applyMatrix4(C.m||C.base).project(R),C.sd=E.z<1?Math.hypot((E.x-A)*R.aspect,E.y-L):9,C.sd<O)O=C.sd,I=C;for(let C of r)if(C.sd<1.2)setTimeout(()=>{C.v=(C.v||0)+4.2*(1-C.sd/1.2)},C.sd*420);return I?I.fam:0}let v=new Float32Array(24).fill(-9);{let A=i.rock.getAttribute("position"),L=i.rock.userData;for(let R=0;R<A.count;R++){let I=Math.hypot(A.getX(R)*L.s+L.c[0],A.getZ(R)*L.s+L.c[2]),O=A.getY(R)*L.s+L.c[1];for(let C=Math.max(0,Math.floor(I)-1);C<=Math.min(23,Math.ceil(I)+1);C++)if(O>v[C])v[C]=O}}return{root:n,items:r,update:T,rock:p,sets:s,beat:g,cut:o,bows:h,bowed:l,top:v}}function Bf(){let e=new Dt,t=new tt(new zr(1,32,16),Tn(Tf,Af,{uDrift:Ge.uDrift,uFil:Ge.uFil,uFilV:Ge.uFilV},{side:$t,depthWrite:!1,depthTest:!1}));return t.frustumCulled=!1,t.renderOrder=-10,e.add(t),e}function zf(e){let t=e.length,n=new Float32Array(t*4),i=new Float32Array(t*4),s=new sr;s.setAttribute("position",new yt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),s.setIndex([0,1,2,0,2,3]);let r=new an(n,4),a=new an(i,4);s.setAttribute("aI",r),s.setAttribute("aJ",a),s.instanceCount=t;let o=new tt(s,Tn(Cf,Pf,{uCloud:Ge.uCloud,uCloudA:Ge.uCloudA,uDrift:Ge.uDrift,uFil:Ge.uFil,uFilV:Ge.uFilV},{transparent:!0,depthWrite:!1,side:_t}));o.frustumCulled=!1,o.renderOrder=20;let c=ze(1e9,0,0);return o.sort=(l)=>{if(l.distanceToSquared(c)<.6)return;c.copy(l),e.sort((h,u)=>l.distanceToSquared(u)-l.distanceToSquared(h)),e.forEach((h,u)=>{n.set([h.x,h.y,h.z,h.s],u*4),i.set([h.k,h.r,h.f,h.w],u*4)}),r.needsUpdate=a.needsUpdate=!0},o}function Gf(){let e=5,t=()=>(e=e*16807%2147483647,e/2147483647),n=[];for(let i=0;i<30;i++){let s=i/30*6.283+t()*.3,r=9+t()*5;n.push({x:Math.cos(s)*r,z:Math.sin(s)*r,y:-3.6-t()*1+(r-9)*.05,s:2+t()*1.2,k:t()<.6?2:0,r:t(),f:t()<.5?-1:1,w:1.25+t()*.4})}for(let i=0;i<26;i++){let s=t()*6.283,r=17+t()*26;n.push({x:Math.cos(s)*r,z:Math.sin(s)*r,y:-4.4-t()*1.6,s:3.2+t()*2.6,k:Math.floor(t()*4),r:t(),f:t()<.5?-1:1,w:1.2+t()*.3})}return n}var gv=3;function Hf(e,t,n){let i=new Dt,s=e.geo,r=new tt(s.ridge,Tn(Ro,Co,{uC:{value:ze(...s.ridge.userData.c)},uS:{value:s.ridge.userData.s},uBase:{value:t-.72},uSpan:{value:.95},uFil:Ge.uFil,uFilV:Ge.uFilV}));return i.add(r),n.stops.forEach((a,o)=>{let c=new Dt;c.position.x=-6+o*gv,i.add(c),c.add(a.H);let l=n.ground(2.9,2.5);l.position.y=.012,c.add(l),a.blob=l}),{root:i,update(a,o,c,l,h,u){n.row(a,o,c,h,l,u),n.stops.forEach((d,p)=>{d.blob.visible=d.H.visible&&d.hide.value<.5})}}}var Io=[[0,.3],[.03,.62],[.08,.84],[.16,.98],[.24,1],[.34,.93],[.42,.76],[.48,.68],[.55,.665],[.62,.7],[.68,.76],[.78,.8],[.87,.75],[.94,.58],[.98,.38],[1,.26]],Vf=14,bv=3.5,zt=2.7,_s=(e)=>{let t=0;while(t<Io.length-2&&Io[t+1][0]<e)t++;let[n,i]=[Io[t],Io[t+1]],s=(e-n[0])/(i[0]-n[0]),r=s*s*(3-2*s)*.5+s*.5;return bv*(n[1]+(i[1]-n[1])*r)},Xf={H:zt,label:{x:0,y:-0,z:1.3}};function xv(){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d");t.scale(2,2),t.fillStyle="#000",t.fillRect(0,0,512,512),t.fillStyle="#fff",t.strokeStyle="#fff",t.lineCap="round";for(let i of[-1,1])t.save(),t.translate(256+i*128,262),t.scale(i,1),t.rotate(-.13),t.beginPath(),t.moveTo(-34,-150),t.bezierCurveTo(-10,-196,40,-170,30,-110),t.bezierCurveTo(24,-60,-8,-20,-14,30),t.bezierCurveTo(-22,90,-8,150,30,150),t.bezierCurveTo(-20,186,-58,150,-44,84),t.bezierCurveTo(-34,30,2,-10,6,-66),t.bezierCurveTo(12,-130,2,-160,-34,-150),t.fill(),t.beginPath(),t.arc(-26,-142,21,0,7),t.arc(24,148,24,0,7),t.fill(),t.lineWidth=7,t.beginPath(),t.moveTo(-34,2),t.lineTo(16,-12),t.stroke(),t.restore();let n=new Qs(e);return n.colorSpace=Rn,n.generateMipmaps=!0,n.minFilter=qt,n.wrapS=n.wrapT=Jn,n.flipY=!1,n}var Wf="in float aK; in vec2 aE; out vec3 vP,vN; out float vk; out vec2 ve; void main(){vP=position;vN=normal;vk=aK;ve=aE;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",qf=or+`in vec3 vP,vN; in float vk; in vec2 ve; out vec4 o; uniform sampler2D uF,uTxt; uniform vec4 uTx; uniform vec3 uCam; uniform vec4 uLab; uniform float uAir; uniform vec3 uFilV;
float mk(vec2 p,float l){vec2 u=vec2(p.x/6.+.5,(p.y+.7)/6.+.5);return textureLod(uF,u,l+1.).r*step(.0,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);}
void main(){vec3 N=normalize(vN),V=normalize(uCam-vP);if(dot(N,V)<0.)N=-N;vec3 S=normalize(vec3(.20-uTilt.x*.42,1.,.34-uTilt.y*.2));vec3 sunC=vec3(3.0,2.30,1.55);
 float K=floor(vk+.5);vec3 A;vec2 gu;
 if(K==0.)gu=vP.zx*vec2(.055,.62);else if(K==1.)gu=vP.zx*vec2(.05,.9);else if(K==3.)gu=vec2(vP.y*.2,atan(vN.x,vN.z)*.3);else gu=vec2(vP.y*.06,vP.z*.55+vP.x*.4);
 vec4 g=texture(uStroke,gu),g2=texture(uStroke,gu*3.1+.4);
 A=K==0.?vec3(.52,.26,.105):K==1.?vec3(.68,.42,.20):K==3.?vec3(.74,.50,.25):vec3(.50,.27,.12);
 A*=1.+(g.b-.45)*.75+(g2.b-.45)*.45+(g.a-.5)*.22;if(K==0.)A*=1.+.13*sin(vP.x*9.+sin(vP.z*1.7)*1.6+g.a*2.);
 if(K==2.)A*=.86+.14*smoothstep(.1,.35,abs(fract(vP.z*3.+vP.x*2.)-.5));
 vec3 c;if(K==1.&&mk(vP.xz,-1.)>.5){c=pano(normalize(vec3(-V.x,abs(V.y)*.4+.12,-V.z)),3.)*2.6+vec3(.45,.35,.24);o=vec4(outc(c),1.);return;}
 float ao=mix(.38,1.,smoothstep(0.,.55,ve.x))*mix(.55,1.,smoothstep(0.,.6,ve.y));
 vec3 E=vec3(.115,.060,.034);
 for(int i=0;i<2;i++){vec3 h=vec3(i==0?-1.5:1.5,${zt.toFixed(2)}+.05,-.6);h.y=${(zt+.1).toFixed(2)};vec3 l=h-vP;float d2=dot(l,l);l/=sqrt(d2);E+=vec3(.62,.60,.62)*max(dot(N,l)*.85+.15,0.)*max(l.y,.04)*2.6/(d2+1.2);
  vec3 b=h-S*(${(zt+.1).toFixed(2)}/S.y);b.y=.25;vec3 m=b-vP;float e2=dot(m,m);m/=sqrt(e2);E+=vec3(1.5,.62,.22)*max(dot(N,m)*.6+.4,0.)*1.5/(e2+1.6);}
 float t=(${(zt+.12).toFixed(2)}-vP.y)/S.y;float sp=mk((vP+S*t).xz,clamp(t*.75,0.,4.));sp=smoothstep(.02,.92,sp+(g.b-.45)*.05);
 if(K==4.){vec2 q=(vP.xz-uLab.xy)/uLab.zw;vec2 e=1.-abs(q);A=vec3(.93,.83,.63)*(1.+(g.b-.45)*.10+(g2.b-.45)*.06);float ed=min(e.x*uLab.z,e.y*uLab.w);vec2 tu=(vP.xz-uLab.xy)/uLab.zw*.5+.5;A*=mix(.70,1.,smoothstep(0.,.07,ed));float ln=smoothstep(.006,.002,abs(ed-.055))+.6*smoothstep(.004,.001,abs(ed-.071));A=mix(A,vec3(.05,.09,.42),clamp(ln,0.,1.)*.75);A=mix(A,vec3(.012,.022,.115),texture(uTxt,tu).r*uTx.x);E=vec3(.78,.70,.60);c=A*(E+sunC*.10*sp*uTx.y);}
 else{c=A*(E*ao*1.5+sunC*sp*max(dot(N,S),0.)*step(vP.y,${(zt-.05).toFixed(2)}));
 float fr=pow(1.-max(dot(N,V),0.),4.);c+=fr*.10*vec3(1.,.7,.4)*E*4.;}
 // the light in the air
 vec3 D=vP-uCam;float len=length(D);float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float a=0.;for(int i=0;i<16;i++){vec3 p=uCam+D*(float(i)+j)/16.;float q=(${(zt+.12).toFixed(2)}-p.y)/S.y;a+=mk((p+S*q).xz,3.+q*.5);}a*=len/16.;
 c+=vec3(1.,.66,.34)*a*.15*uAir*(1.+.9*pow(max(dot(-V,S),0.),2.));c+=vec3(.055,.030,.018)*min(len*.12,1.);
 c*=mix(1.,.40,1.-smoothstep(56.,170.,uFilV.y-gl_FragCoord.y/uFilV.x-uFilV.z));o=vec4(outc(c),1.);}`;function Yf(){let e=[],t=[],n=[],i=[],s=[],r=(f,x,y,_,T)=>{let E=e.length/3;for(let g=0;g<=x;g++)for(let v=0;v<=f;v++){let A=v/f,L=g/x,R=y(A,L),O=y(Math.min(1,A+.002),L),C=y(Math.max(0,A-.002),L),F=y(A,Math.min(1,L+.002)),k=y(A,Math.max(0,L-.002)),D=ze(O[0]-C[0],O[1]-C[1],O[2]-C[2]).cross(ze(F[0]-k[0],F[1]-k[1],F[2]-k[2])).normalize();e.push(...R),t.push(D.x,D.y,D.z),n.push(_),i.push(...T(A,L,R))}for(let g=0;g<x;g++)for(let v=0;v<f;v++){let A=E+g*(f+1)+v,L=A+1,R=A+f+1,I=R+1;s.push(A,L,I,A,I,R)}},a=(f)=>Vf*(.5-f),o=(f,x)=>[Math.min(f,1-f)*2*_s(x),2],c=.42;r(16,72,(f,x)=>{let y=_s(x);return[(f*2-1)*y,-.16*(1-(f*2-1)**2),a(x)]},0,o),r(16,72,(f,x)=>{let y=_s(x);return[(f*2-1)*y,zt+.12*(1-(f*2-1)**2),a(x)]},1,o);for(let f of[-1,1]){r(3,96,(x,y)=>[f*_s(y),zt*x,a(y)],2,(x)=>[2,Math.min(x,1-x)*zt+.05]);for(let x of[0,zt-.42])r(1,96,(y,_)=>[f*(_s(_)-.16),x+.42*y,a(_)],2,()=>[2,1]),r(1,96,(y,_)=>[f*(_s(_)-.16*y),x?x:.42,a(_)],2,()=>[2,1])}for(let f of[-1,1])r(6,3,(x,y)=>[(x*2-1)*1.5,-.25+(zt+.5)*y,f*(Vf/2-.75+.25*(x*2-1)**2)],2,(x,y)=>[2,Math.min(y,1-y)*zt]);r(20,2,(f,x)=>[.95+.15*Math.cos(f*6.2832),zt*x+.05,-1.6+.15*Math.sin(f*6.2832)],3,(f,x)=>[2,Math.min(x,1-x)*zt+.1]),r(3,24,((f,x)=>(y,_)=>{let T=_*2-1,E=.34*(1-T*T*.85),g=[[-.1,0],[-.1,-E],[.1,-E],[.1,0]][Math.round(y*3)];return[-1+g[0]+T*.25,zt+.1+g[1],-1+T*4.6]})(),3,()=>[2,1]);for(let f of[-1,1])for(let x of[.4,.69])r(8,2,(y,_)=>[f*(_s(x)-.02-.42*Math.sin(y*Math.PI)),zt*_,a(x)+(y*2-1)*.55],2,(y,_)=>[2,Math.min(_,1-_)*zt+.1]);let h=new St;h.setAttribute("position",new rt(e,3)),h.setAttribute("normal",new rt(t,3)),h.setAttribute("aK",new rt(n,1)),h.setAttribute("aE",new rt(i,2)),h.setIndex(s);let u={uF:{value:xv()},uCam:{value:ze()},uLab:{value:new je(0,2,1,1)},uAir:{value:1},uTxt:{value:null},uTx:{value:new je(1,1,0,0)},uFilV:Ge.uFilV},d=new tt(h,Tn(Wf,qf,u,{side:_t}));d.frustumCulled=!1;let p=new Hn(2,2,1,1).rotateX(-Math.PI/2);p.setAttribute("aK",new rt([4,4,4,4],1)),p.setAttribute("aE",new rt([2,2,2,2,2,2,2,2],2));let b=new tt(p,Tn(Wf.replace("vP=position;","vP=(modelMatrix*vec4(position,1.)).xyz;"),qf,u,{side:_t}));b.frustumCulled=!1;let S=new Dt;S.add(d,b);function m(f){let x=f.getBoundingClientRect(),y=Math.min(2,2048/Math.max(x.width,x.height)),_=document.createElement("canvas");_.width=Math.round(x.width*y),_.height=Math.round(x.height*y);let T=_.getContext("2d");T.fillStyle="#000",T.fillRect(0,0,_.width,_.height),T.scale(y,y),T.fillStyle="#fff",T.textBaseline="alphabetic";let E=document.createTreeWalker(f,NodeFilter.SHOW_TEXT),g=document.createRange();for(let A;A=E.nextNode();){if(!A.data.trim())continue;let L=getComputedStyle(A.parentElement);if(T.font=`${L.fontStyle} ${L.fontWeight} ${L.fontSize} ${L.fontFamily}`,"letterSpacing"in T)T.letterSpacing=L.letterSpacing==="normal"?"0px":L.letterSpacing;let R=T.measureText("x");for(let I of A.data.matchAll(/\S+/g)){g.setStart(A,I.index),g.setEnd(A,I.index+I[0].length);let O=g.getBoundingClientRect(),{fontBoundingBoxAscent:C,fontBoundingBoxDescent:F}=R;T.fillText(I[0],O.left-x.left,O.top-x.top+(O.height-C-F)/2+C)}}let v=new Qs(_);v.colorSpace=Rn,v.flipY=!1,v.generateMipmaps=!0,v.minFilter=qt,v.anisotropy=8,u.uTxt.value?.dispose(),u.uTxt.value=v}return{root:S,un:u,print:m,place(f,x,y,_){b.scale.set(y/2,1,_/2),b.position.set(f,.02,x+_/2),b.updateMatrixWorld(),u.uLab.value.set(f,x+_/2,y/2,_/2)}}}var Zr=2753,_v=41327,vv=_v-Zr*15;function yv(){let e=document.createElement("canvas");e.width=1024,e.height=1024;let t=e.getContext("2d"),n=11,i=()=>(n=n*16807%2147483647,n/2147483647);for(let r=0;r<4;r++){let a=r%2*512,o=(r>>1)*512,c=r===3?16:15;t.save(),t.translate(a,o),t.fillStyle="#fff",t.fillRect(0,0,512,512),t.strokeStyle="#777",t.lineWidth=3;let l=[0,1,2,3];for(let h of l){let u=70+h*108;for(let d=0;d<5;d++)t.beginPath(),t.moveTo(34,u+d*13),t.lineTo(478,u+d*13),t.stroke()}t.fillStyle="#000",t.strokeStyle="#000";for(let h=0;h<c;h++){let u=h>>2,d=h%4,p=70+u*108+13*(i()*4),b=86+d*108+i()*22,S=i()<.5;t.save(),t.translate(b,p),t.rotate(-.35),t.beginPath(),t.ellipse(0,0,15,11,0,0,7),t.fill(),t.restore(),t.lineWidth=5,t.beginPath(),t.moveTo(b+(S?13:-13),p),t.lineTo(b+(S?13:-13),p+(S?-46:46)),t.stroke()}t.restore()}let s=new Qs(e);return s.colorSpace=Rn,s.generateMipmaps=!0,s.minFilter=qt,s.anisotropy=4,s.flipY=!1,s}var Sv=or+`in vec4 a; in vec4 b; uniform float uT,uAsp; uniform vec4 uClear; uniform vec2 uMenu; uniform vec4 uA[32]; uniform vec3 uB[32]; uniform float uH[24]; out vec2 vu; out vec3 vN,vP; out float vh;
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
 vec3 w=c+M*(q*s);vP=w;vN=M*n;float k=floor(b.z*2.999);if(b.w>1.5)k=3.;vu=(vec2(mod(k,2.),floor(k*.5))+vec2(position.x*.5+.5,.5-position.y*.5))*.5;vh=b.y;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,Mv=or+`in vec2 vu; in vec3 vN,vP; in float vh; uniform sampler2D uPg; out vec4 o;
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vP);bool bk=!gl_FrontFacing;if(dot(N,V)<0.)N=-N;float ink=1.-texture(uPg,vu,-.6).r;float nl=dot(N,uSun);vec3 A=mix(vec3(.94,.86,.70),vec3(.02,.05,.42),ink);if(bk)A=mix(vec3(.035,.075,.50),vec3(.10,.17,.72),vh*.6);A*=.95+.1*vh;
 vec3 c=A*(irr(N)*.80+uSunC*(max(nl,0.)*.98+max(-nl,0.)*.42*(1.-ink)*(bk?0.3:1.)*vec3(1.,.82,.6)));float d=distance(cameraPosition,vP);c=mix(c,pano(-V,5.),clamp(1.-exp(-d*d*.0002),0.,.45));o=vec4(outc(c),1.);}`;function jf(){let e=31,t=()=>(e=e*16807%2147483647,e/2147483647),n=new Float32Array(Zr*4),i=new Float32Array(Zr*4);for(let u=0;u<Zr;u++)n.set([t(),t(),t(),t()],u*4),i.set([t(),t(),t(),u<vv?2:t()],u*4);let s=new Hn(2,2,2,2),r=new sr;r.setAttribute("position",s.getAttribute("position")),r.setIndex(s.getIndex()),r.setAttribute("a",new an(n,4)),r.setAttribute("b",new an(i,4)),r.instanceCount=Zr;let a={uPg:{value:yv()},uT:{value:0},uAsp:{value:1},uClear:{value:new je(0,9,.1,.1)},uMenu:{value:new Ne(9,9)},uA:{value:[...Array(32)].map(()=>new je(0,-99,0,.01))},uH:{value:new Float32Array(24).fill(-99)},uB:{value:[...Array(32)].map(()=>ze(0,-99,0))}},o=new tt(r,Tn(Sv,Mv,a,{side:_t}));o.frustumCulled=!1,o.renderOrder=22;let c=new Ue,l=new Map,h=(u)=>{if(!l.has(u)){u.computeBoundingBox();let{boundingBox:d,userData:p}=u,b=p.s??1,S=p.c??[0,0,0],m=d.min.clone().multiplyScalar(b).add(ze(...S)),f=d.max.clone().multiplyScalar(b).add(ze(...S)),x=f.clone().sub(m),y=["x","y","z"].sort((A,L)=>x[L]-x[A]),_=m.clone().add(f).multiplyScalar(.5),T=x[y[1]]/2,E=Math.max(0,x[y[0]]/2-T),g=_.clone(),v=_.clone();g[y[0]]-=E,v[y[0]]+=E,l.set(u,[g,v,T])}return l.get(u)};return{root:o,un:a,around(u,d){if(a.uH.value[0]<-9)a.uH.value.set(u.top);let p=0,b=a.uA.value,S=a.uB.value,m=(f,x,y,_)=>{if(p>31)return;let T=_.getMaxScaleOnAxis(),E=f.clone().applyMatrix4(_);b[p].set(E.x,E.y,E.z,y*T),S[p].copy(x).applyMatrix4(_),p++};for(let f in u.sets)u.sets[f].L.forEach((x)=>m(...h(u.sets[f].ms[0].geometry),x.m));u.bowed.forEach((f,x)=>{if(f.k!=="violin")u.bows.getMatrixAt(x,c),m(...h(u.bows.geometry),c)}),d.stops.forEach((f)=>{let x=f.box,y=Math.max(x.max.x-x.min.x,x.max.z-x.min.z)/2,_=x.max.y-y,T=[(x.min.x+x.max.x)/2,(x.min.z+x.max.z)/2];m(ze(T[0],Math.min(y,_),T[1]),ze(T[0],_,T[1]),y,f.oh.matrixWorld)});for(;p<32;p++)b[p].set(0,-99,0,.01),S[p].set(0,-99,0)}}}var wv="uniform vec4 uR; out vec2 vq; out vec3 vP,vN; void main(){vec3 p=vec3(uR.x+position.x*uR.z,uR.y+position.y*uR.w,0.);float e=min(1.,(1.-position.y)*uR.w);float ty=uR.w*(1.-abs(position.y));float b=smoothstep(.9,0.,ty);p.z-=b*b*.55*(position.y>0.?1.:-1.2);vN=normalize(vec3(0.,b*.8*(position.y>0.?1.:1.2),1.));vq=position.xy;vP=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",Tv=or+`in vec2 vq; in vec3 vP,vN; uniform vec4 uR; uniform float uPx; out vec4 o; void main(){vec2 d=(1.-abs(vq))*uR.zw;float e=min(d.x,d.y);vec4 s=texture(uStroke,vP.xy*.23),s2=texture(uStroke,vP.yx*.71+.3);vec3 A=vec3(.955,.885,.745)*(1.+(s.b-.45)*.035+(s2.b-.45)*.03+(s.a-.5)*.02);A*=mix(.80,1.,smoothstep(0.,.10,e));
 float yt=(1.-vq.y)*uR.w,yb=(1.+vq.y)*uR.w;float l=0.;for(int i=0;i<5;i++){float yy=abs(min(yt,yb)/uPx-46.-float(i)*13.);l+=smoothstep(1.5,.5,yy);}l*=smoothstep(.10,.12,d.x);A=mix(A,vec3(.10,.17,.55),clamp(l,0.,1.)*.55);
 vec3 N=normalize(vN);float nl=dot(N,normalize(vec3(-.45+uTilt.x*.3,.5,.75)));vec3 c=A*(vec3(.40,.39,.42)+vec3(.78,.70,.60)*max(nl,0.));o=vec4(outc(c),1.);}`;function Kf(){let e=new Hn(2,2,1,160),t={uR:{value:new je(0,0,1,1)},uPx:{value:.004}},n=new tt(e,Tn(wv,Tv,t,{side:_t}));return n.frustumCulled=!1,n.renderOrder=24,{root:n,un:t}}function eh(e,t){if(t===bl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===Js||t===Ir){let n=e.getIndex();if(n===null){let r=[],a=e.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);e.setIndex(r),n=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}let i=n.count-2,s=[];if(t===Js)for(let r=1;r<=i;r++)s.push(n.getX(0)),s.push(n.getX(r)),s.push(n.getX(r+1));else for(let r=0;r<i;r++)if(r%2===0)s.push(n.getX(r)),s.push(n.getX(r+1)),s.push(n.getX(r+2));else s.push(n.getX(r+2)),s.push(n.getX(r+1)),s.push(n.getX(r));if(s.length/3!==i)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");return e.setIndex(s),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}function Lo(e){let t=new Map,n=new Map,i=e.clone();return Jf(e,i,function(s,r){t.set(r,s),n.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=t.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return n.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Jf(e,t,n){n(e,t);for(let i=0;i<e.children.length;i++)Jf(e.children[i],t.children[i],n)}class oh extends Mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sp(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new mp(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new cp(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new hp(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new pp(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new sh(t,Xe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new sh(t,Xe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new xp(t)})}load(e,t,n,i){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let c=qi.extractUrlBase(e);r=qi.resolveURL(c,this.path)}else r=qi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){if(i)i(c);else console.error(c);s.manager.itemError(e),s.manager.itemEnd(e)},o=new Hr(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{s.parse(c,r,function(l){t(l),s.manager.itemEnd(e)},a)}catch(l){a(l)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){if(this.pluginCallbacks.indexOf(e)===-1)this.pluginCallbacks.push(e);return this}unregister(e){if(this.pluginCallbacks.indexOf(e)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1);return this}parse(e,t,n,i){let s,r={},a={},o=new TextDecoder;if(typeof e==="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===_p){try{r[Xe.KHR_BINARY_GLTF]=new vp(e)}catch(h){if(i)i(h);return}s=JSON.parse(r[Xe.KHR_BINARY_GLTF].content)}else s=JSON.parse(o.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){if(i)i(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Tp(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let l=0;l<this.pluginCallbacks.length;l++){let h=this.pluginCallbacks[l](c);if(!h.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");a[h.name]=h,r[h.name]=!0}if(s.extensionsUsed)for(let l=0;l<s.extensionsUsed.length;++l){let h=s.extensionsUsed[l],u=s.extensionsRequired||[];switch(h){case Xe.KHR_MATERIALS_UNLIT:r[h]=new np;break;case Xe.KHR_DRACO_MESH_COMPRESSION:r[h]=new yp(s,this.dracoLoader);break;case Xe.KHR_TEXTURE_TRANSFORM:r[h]=new Sp;break;case Xe.KHR_MESH_QUANTIZATION:r[h]=new Mp;break;default:if(u.indexOf(h)>=0&&a[h]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function Av(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function vt(e,t,n){let i=e.json.materials[t];if(i.extensions&&i.extensions[n])return i.extensions[n];return null}var Xe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class tp{constructor(e){this.parser=e,this.name=Xe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];if(s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0)e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,o=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,l=new Ie(16777215);if(o.color!==void 0)l.setRGB(o.color[0],o.color[1],o.color[2],Qt);let h=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new bs(l),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new yo(l),c.distance=h;break;case"spot":c=new vo(l),c.distance=h,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}if(c.position.set(0,0,0),ii(c,o),o.intensity!==void 0)c.intensity=o.intensity;return c.name=t.createUniqueName(o.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e!=="light")return;return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;if(a===void 0)return null;return this._loadLight(a).then(function(o){return n._getNodeRef(t.cache,a,o)})}}class np{constructor(){this.name=Xe.KHR_MATERIALS_UNLIT}getMaterialType(){return Gn}extendParams(e,t,n){let i=[];e.color=new Ie(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Qt),e.opacity=r[3]}if(s.baseColorTexture!==void 0)i.push(n.assignTexture(e,"map",s.baseColorTexture,Bi))}return Promise.all(i)}}class ip{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();if(n.emissiveStrength!==void 0)t.emissiveIntensity=n.emissiveStrength;return Promise.resolve()}}class sp{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return vt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0)t.clearcoat=n.clearcoatFactor;if(n.clearcoatTexture!==void 0)i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture));if(n.clearcoatRoughnessFactor!==void 0)t.clearcoatRoughness=n.clearcoatRoughnessFactor;if(n.clearcoatRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture));if(n.clearcoatNormalTexture!==void 0){if(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ne(s,s)}}return Promise.all(i)}}class rp{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return vt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture));return Promise.all(i)}}class ap{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return vt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();return t.dispersion=n.dispersion!==void 0?n.dispersion:0,Promise.resolve()}}class op{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return vt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.iridescenceFactor!==void 0)t.iridescence=n.iridescenceFactor;if(n.iridescenceTexture!==void 0)i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture));if(n.iridescenceIor!==void 0)t.iridescenceIOR=n.iridescenceIor;if(n.iridescenceThicknessMinimum!==void 0)t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum;if(n.iridescenceThicknessMaximum!==void 0)t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum;if(n.iridescenceThicknessTexture!==void 0)i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture));return Promise.all(i)}}class cp{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SHEEN}getMaterialType(e){return vt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Qt)}if(n.sheenRoughnessFactor!==void 0)t.sheenRoughness=n.sheenRoughnessFactor;if(n.sheenColorTexture!==void 0)i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Bi));if(n.sheenRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture));return Promise.all(i)}}class lp{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return vt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.transmissionFactor!==void 0)t.transmission=n.transmissionFactor;if(n.transmissionTexture!==void 0)i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture));return Promise.all(i)}}class hp{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_VOLUME}getMaterialType(e){return vt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0)i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture));t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(s[0],s[1],s[2],Qt),Promise.all(i)}}class up{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IOR}getMaterialType(e){return vt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();if(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0)t.ior=1e3;return Promise.resolve()}}class dp{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return vt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0)i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];if(t.specularColor=new Ie().setRGB(s[0],s[1],s[2],Qt),n.specularColorTexture!==void 0)i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Bi));return Promise.all(i)}}class fp{constructor(e){this.parser=e,this.name=Xe.EXT_MATERIALS_BUMP}getMaterialType(e){return vt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0)i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture));return Promise.all(i)}}class pp{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return vt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.anisotropyStrength!==void 0)t.anisotropy=n.anisotropyStrength;if(n.anisotropyRotation!==void 0)t.anisotropyRotation=n.anisotropyRotation;if(n.anisotropyTexture!==void 0)i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture));return Promise.all(i)}}class mp{constructor(e){this.parser=e,this.name=Xe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],r=t.options.ktx2Loader;if(!r)if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return t.loadTextureImage(e,s.source,r)}}class gp{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],a=i.images[r.source],o=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);if(c!==null)o=c}return n.loadTextureImage(e,r.source,o)}}class bp{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],a=i.images[r.source],o=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);if(c!==null)o=c}return n.loadTextureImage(e,r.source,o)}}class sh{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported)if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return s.then(function(a){let o=i.byteOffset||0,c=i.byteLength||0,{count:l,byteStride:h}=i,u=new Uint8Array(a,o,c);if(r.decodeGltfBufferAsync)return r.decodeGltfBufferAsync(l,h,u,i.mode,i.filter).then(function(d){return d.buffer});else return r.ready.then(function(){let d=new ArrayBuffer(l*h);return r.decodeGltfBuffer(new Uint8Array(d),l,h,u,i.mode,i.filter),d})})}else return null}}class xp{constructor(e){this.name=Xe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Cn.TRIANGLES&&c.mode!==Cn.TRIANGLE_STRIP&&c.mode!==Cn.TRIANGLE_FAN&&c.mode!==void 0)return null;let r=n.extensions[this.name].attributes,a=[],o={};for(let c in r)a.push(this.parser.getDependency("accessor",r[c]).then((l)=>(o[c]=l,o[c])));if(a.length<1)return null;return a.push(this.parser.createNodeMesh(e)),Promise.all(a).then((c)=>{let l=c.pop(),h=l.isGroup?l.children:[l],u=c[0].count,d=[];for(let p of h){let b=new Ue,S=new G,m=new wt,f=new G(1,1,1),x=new Or(p.geometry,p.material,u);for(let _=0;_<u;_++){if(o.TRANSLATION)S.fromBufferAttribute(o.TRANSLATION,_);if(o.ROTATION)m.fromBufferAttribute(o.ROTATION,_);if(o.SCALE)f.fromBufferAttribute(o.SCALE,_);x.setMatrixAt(_,b.compose(S,m,f))}let y=null;for(let _ in o)if(_==="_COLOR_0"){let T=o[_];x.instanceColor=new an(T.array,T.itemSize,T.normalized)}else if(_!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"){if(y===null){let E=x.geometry;y=new St,y.name=E.name;for(let g in E.attributes)y.setAttribute(g,E.attributes[g]);for(let g in E.morphAttributes)y.morphAttributes[g]=E.morphAttributes[g];if(E.index!==null)y.setIndex(E.index);y.morphTargetsRelative=E.morphTargetsRelative;for(let g of E.groups)y.addGroup(g.start,g.count,g.materialIndex);if(E.boundingBox!==null)y.boundingBox=E.boundingBox.clone();if(E.boundingSphere!==null)y.boundingSphere=E.boundingSphere.clone();y.drawRange.start=E.drawRange.start,y.drawRange.count=E.drawRange.count,y.userData=Object.assign({},E.userData),x.geometry=y}let T=o[_];y.setAttribute(_,new an(T.array,T.itemSize,T.normalized))}mt.prototype.copy.call(x,p),this.parser.assignFinalMaterial(x),d.push(x)}if(l.isGroup)return l.clear(),l.add(...d),l;return d[0]})}}var _p="glTF",$r=12,Zf={JSON:1313821514,BIN:5130562};class vp{constructor(e){this.name=Xe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,$r),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_p)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-$r,s=new DataView(e,$r),r=0;while(r<i){let a=s.getUint32(r,!0);r+=4;let o=s.getUint32(r,!0);if(r+=4,o===Zf.JSON){let c=new Uint8Array(e,$r+r,a);this.content=n.decode(c)}else if(o===Zf.BIN){let c=$r+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class yp{constructor(e,t){if(!t)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Xe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},o={},c={};for(let l in r){let h=rh[l]||l.toLowerCase();a[h]=r[l]}for(let l in e.attributes){let h=rh[l]||l.toLowerCase();if(r[l]!==void 0){let u=n.accessors[e.attributes[l]],d=cr[u.componentType];c[h]=d.name,o[h]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(l){return new Promise(function(h,u){i.decodeDracoFile(l,function(d){for(let p in d.attributes){let b=d.attributes[p],S=o[p];if(S!==void 0)b.normalized=S}h(d)},a,c,Qt,u)})})}}class Sp{constructor(){this.name=Xe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0)e.channel=t.texCoord;if(t.offset!==void 0)e.offset.fromArray(t.offset);if(t.rotation!==void 0)e.rotation=t.rotation;if(t.scale!==void 0)e.repeat.fromArray(t.scale);if(t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class Mp{constructor(){this.name=Xe.KHR_MESH_QUANTIZATION}}class ch extends Si{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=a*2,c=a*3,l=i-t,h=(n-t)/l,u=h*h,d=u*h,p=e*c,b=p-c,S=-2*d+3*u,m=d-u,f=1-S,x=m-u+h;for(let y=0;y!==a;y++){let _=r[b+y+a],T=r[b+y+o]*l,E=r[p+y+a],g=r[p+y]*l;s[y]=f*_+x*T+S*E+m*g}return s}}var Ev=new wt;class wp extends ch{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Ev.fromArray(s).normalize().toArray(s),s}}var Cn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},cr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$f={9728:Bn,9729:Pt,9984:Xa,9985:js,9986:us,9987:qt},Qf={33071:Jn,33648:qa,10497:Kn},th={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Yi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Rv={CUBICSPLINE:void 0,LINEAR:Qa,STEP:gl},nh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Cv(e){if(e.DefaultMaterial===void 0)e.DefaultMaterial=new tr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ui});return e.DefaultMaterial}function vs(e,t,n){for(let i in n.extensions)if(e[i]===void 0)t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=n.extensions[i]}function ii(e,t){if(t.extras!==void 0)if(typeof t.extras==="object")Object.assign(e.userData,t.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras)}function Pv(e,t,n){let i=!1,s=!1,r=!1;for(let l=0,h=t.length;l<h;l++){let u=t[l];if(u.POSITION!==void 0)i=!0;if(u.NORMAL!==void 0)s=!0;if(u.COLOR_0!==void 0)r=!0;if(i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(e);let a=[],o=[],c=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];if(i){let d=u.POSITION!==void 0?n.getDependency("accessor",u.POSITION):e.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?n.getDependency("accessor",u.NORMAL):e.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?n.getDependency("accessor",u.COLOR_0):e.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];if(i)e.morphAttributes.position=h;if(s)e.morphAttributes.normal=u;if(r)e.morphAttributes.color=d;return e.morphTargetsRelative=!0,e})}function Iv(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,i=t.weights.length;n<i;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++)e.morphTargetDictionary[n[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Lv(e){let t,n=e.extensions&&e.extensions[Xe.KHR_DRACO_MESH_COMPRESSION];if(n)t="draco:"+n.bufferView+":"+n.indices+":"+ih(n.attributes);else t=e.indices+":"+ih(e.attributes)+":"+e.mode;if(e.targets!==void 0)for(let i=0,s=e.targets.length;i<s;i++)t+=":"+ih(e.targets[i]);return t}function ih(e){let t="",n=Object.keys(e).sort();for(let i=0,s=n.length;i<s;i++)t+=n[i]+":"+e[n[i]]+";";return t}function ah(e){switch(e){case Int8Array:return .007874015748031496;case Uint8Array:return .00392156862745098;case Int16Array:return 3051850947599719e-20;case Uint16Array:return 15259021896696422e-21;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Dv(e){if(e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0)return"image/webp";if(e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var Fv=new Ue;class Tp{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Av,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let o=a.match(/Version\/(\d+)/);i=n&&o?parseInt(o[1],10):-1,s=a.indexOf("Firefox")>-1,r=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||n&&i<17||s&&r<98)this.textureLoader=new _o(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);else this.textureLoader=new So(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Hr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),this.options.withCredentials||this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return vs(s,a,i),ii(a,i),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(a)})).then(function(){for(let o of a.scenes)o.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i].joints;for(let a=0,o=r.length;a<o;a++)e[r[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let r=e[i];if(r.mesh!==void 0){if(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0)n[r.mesh].isSkinnedMesh=!0}if(r.camera!==void 0)this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){if(t===void 0)return;if(e.refs[t]===void 0)e.refs[t]=e.uses[t]=0;e.refs[t]++}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(r,a)=>{let o=this.associations.get(r);if(o!=null)this.associations.set(a,o);for(let[c,l]of r.children.entries())s(l,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Xe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,r){n.load(qi.resolveURL(t.uri,i.path),s,void 0,function(){r(Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let r=th[i.type],a=cr[i.componentType],o=i.normalized===!0,c=new a(i.count*r);return Promise.resolve(new yt(c,r,o))}let s=[];if(i.bufferView!==void 0)s.push(this.getDependency("bufferView",i.bufferView));else s.push(null);if(i.sparse!==void 0)s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView));return Promise.all(s).then(function(r){let a=r[0],o=th[i.type],c=cr[i.componentType],l=c.BYTES_PER_ELEMENT,h=l*o,u=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,b,S;if(d&&d!==h){let m=Math.floor(u/d),f="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,x=t.cache.get(f);if(!x)b=new c(a,m*d,i.count*d/l),x=new yi(b,d/l),t.cache.add(f,x);S=new ei(x,o,u%d/l,p)}else{if(a===null)b=new c(i.count*o);else b=new c(a,u,i.count*o);S=new yt(b,o,p)}if(i.sparse!==void 0){let m=th.SCALAR,f=cr[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,_=new f(r[1],x,i.sparse.count*m),T=new c(r[2],y,i.sparse.count*o);if(a!==null)S=new yt(S.array.slice(),S.itemSize,S.normalized);S.normalized=!1;for(let E=0,g=_.length;E<g;E++){let v=_[E];if(S.setX(v,T[E*o]),o>=2)S.setY(v,T[E*o+1]);if(o>=3)S.setZ(v,T[E*o+2]);if(o>=4)S.setW(v,T[E*o+3]);if(o>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}S.normalized=p}return S})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s],a=this.textureLoader;if(r.uri){let o=n.manager.getHandler(r.uri);if(o!==null)a=o}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,r=s.textures[e],a=s.images[t],o=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,n).then(function(l){if(l.flipY=!1,l.name=r.name||a.name||"",l.name===""&&typeof a.uri==="string"&&a.uri.startsWith("data:image/")===!1)l.name=a.uri;let u=(s.samplers||{})[r.sampler]||{};return l.magFilter=$f[u.magFilter]||Pt,l.minFilter=$f[u.minFilter]||qt,l.wrapS=Qf[u.wrapS]||Kn,l.wrapT=Qf[u.wrapT]||Kn,l.generateMipmaps=!l.isCompressedTexture&&l.minFilter!==Bn&&l.minFilter!==Pt,i.associations.set(l,{textures:e}),l}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then((u)=>u.clone());let r=i.images[e],a=self.URL||self.webkitURL,o=r.uri||"",c=!1,l;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(u){return new Promise(function(d,p){t.parse(u,d,p)})});else{if(r.bufferView!==void 0)o=n.getDependency("bufferView",r.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:r.mimeType});return o=a.createObjectURL(d),o});else if(r.uri===void 0)throw Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");l=Promise.resolve(o).then(function(u){return new Promise(function(d,p){let b=d;if(t.isImageBitmapLoader===!0)b=function(S){let m=new xt(S);m.needsUpdate=!0,d(m)};t.load(qi.resolveURL(u,s.path),b,void 0,p)})})}let h=l.then(function(u){if(c===!0)a.revokeObjectURL(o);return ii(u,r),u.userData.mimeType=r.mimeType||Dv(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0)r=r.clone(),r.channel=n.texCoord;if(s.extensions[Xe.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Xe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let o=s.associations.get(r);r=s.extensions[Xe.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),s.associations.set(r,o)}}if(i!==void 0)r.colorSpace=i;return e[t]=r,r})}assignFinalMaterial(e){let{geometry:t,material:n}=e,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,o=this.cache.get(a);if(!o)o=new Br,mn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(a,o);n=o}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,o=this.cache.get(a);if(!o)o=new kr,mn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(a,o);n=o}if(i||s||r){let a="ClonedMaterial:"+n.uuid+":";if(i)a+="derivative-tangents:";if(s)a+="vertex-colors:";if(r)a+="flat-shading:";let o=this.cache.get(a);if(!o){if(o=n.clone(),s)o.vertexColors=!0;if(r)o.flatShading=!0;if(i){if(o.normalScale)o.normalScale.y*=-1;if(o.clearcoatNormalScale)o.clearcoatNormalScale.y*=-1}this.cache.add(a,o),this.associations.set(o,this.associations.get(n))}n=o}e.material=n}getMaterialType(){return tr}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],r,a={},o=s.extensions||{},c=[];if(o[Xe.KHR_MATERIALS_UNLIT]){let h=i[Xe.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),c.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new Ie(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let u=h.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Qt),a.opacity=u[3]}if(h.baseColorTexture!==void 0)c.push(t.assignTexture(a,"map",h.baseColorTexture,Bi));if(a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0)c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture));r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}if(s.doubleSided===!0)a.side=_t;let l=s.alphaMode||nh.OPAQUE;if(l===nh.BLEND)a.transparent=!0,a.depthWrite=!1;else if(a.transparent=!1,l===nh.MASK)a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5;if(s.normalTexture!==void 0&&r!==Gn){if(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Ne(1,1),s.normalTexture.scale!==void 0){let h=s.normalTexture.scale;a.normalScale.set(h,h)}}if(s.occlusionTexture!==void 0&&r!==Gn){if(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0)a.aoMapIntensity=s.occlusionTexture.strength}if(s.emissiveFactor!==void 0&&r!==Gn){let h=s.emissiveFactor;a.emissive=new Ie().setRGB(h[0],h[1],h[2],Qt)}if(s.emissiveTexture!==void 0&&r!==Gn)c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Bi));return Promise.all(c).then(function(){let h=new r(a);if(s.name)h.name=s.name;if(ii(h,s),t.associations.set(h,{materials:e}),s.extensions)vs(i,h,s);return h})}createUniqueName(e){let t=et.sanitizeNodeName(e||"");if(t in this.nodeNamesUsed)return t+"_"+ ++this.nodeNamesUsed[t];else return this.nodeNamesUsed[t]=0,t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Xe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(o){return ep(o,a,t)})}let r=[];for(let a=0,o=e.length;a<o;a++){let c=e[a],l=Lv(c),h=i[l];if(h)r.push(h.promise);else{let u;if(c.extensions&&c.extensions[Xe.KHR_DRACO_MESH_COMPRESSION])u=s(c);else u=ep(new St,c,t);if(c.mode===Cn.TRIANGLE_STRIP)u=u.then((d)=>eh(d,Ir));else if(c.mode===Cn.TRIANGLE_FAN)u=u.then((d)=>eh(d,Js));i[l]={primitive:c,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],r=s.primitives,a=[];for(let o=0,c=r.length;o<c;o++){let l=r[o].material===void 0?Cv(this.cache):this.getDependency("material",r[o].material);a.push(l)}return a.push(t.loadGeometries(r)),Promise.all(a).then(async function(o){let c=o.slice(0,o.length-1),l=o[o.length-1],h=[];for(let d=0,p=l.length;d<p;d++){let b=l[d],S=r[d],m,f=c[d];if(S.mode===Cn.TRIANGLES||S.mode===Cn.TRIANGLE_STRIP||S.mode===Cn.TRIANGLE_FAN||S.mode===void 0){let x=s.isSkinnedMesh===!0,y=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");if(x&&y===!1)console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.");if(m=x&&y?new ao(b,f):new tt(b,f),m.isSkinnedMesh===!0)m.normalizeSkinWeights()}else if(S.mode===Cn.LINES)m=new co(b,f);else if(S.mode===Cn.LINE_STRIP)m=new $s(b,f);else if(S.mode===Cn.LINE_LOOP)m=new lo(b,f);else if(S.mode===Cn.POINTS)m=new ho(b,f);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+S.mode);if(Object.keys(m.geometry.morphAttributes).length>0)Iv(m,s);if(m.name=t.createUniqueName(s.name||"mesh_"+e),ii(m,s),S.extensions)vs(i,m,S);t.assignFinalMaterial(m),h.push(m)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1){if(s.extensions)vs(i,h[0],s);return h[0]}let u=new Dt;if(s.extensions)vs(i,u,s);t.associations.set(u,{meshes:e});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);return u})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(n.type==="perspective")t=new Wt(to.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6);else if(n.type==="orthographic")t=new ir(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar);if(n.name)t.name=this.createUniqueName(n.name);return ii(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));if(t.inverseBindMatrices!==void 0)n.push(this.getDependency("accessor",t.inverseBindMatrices));else n.push(null);return Promise.all(n).then(function(i){let s=i.pop(),r=i,a=[],o=[];for(let c=0,l=r.length;c<l;c++){let h=r[c];if(h){a.push(h);let u=new Ue;if(s!==null)u.fromArray(s.array,c*16);o.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ur(a,o)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,r=[],a=[],o=[],c=[],l=[];for(let h=0,u=i.channels.length;h<u;h++){let d=i.channels[h],p=i.samplers[d.sampler],b=d.target,S=b.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,f=i.parameters!==void 0?i.parameters[p.output]:p.output;if(b.node===void 0)continue;r.push(this.getDependency("node",S)),a.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",f)),c.push(p),l.push(b)}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l)]).then(function(h){let u=h[0],d=h[1],p=h[2],b=h[3],S=h[4],m=[];for(let x=0,y=u.length;x<y;x++){let _=u[x],T=d[x],E=p[x],g=b[x],v=S[x];if(_===void 0)continue;if(_.updateMatrix)_.updateMatrix();let A=n._createAnimationTracks(_,T,E,g,v);if(A)for(let L=0;L<A.length;L++)m.push(A[L])}let f=new Vs(s,void 0,m);return ii(f,i),f})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];if(i.mesh===void 0)return null;return n.getDependency("mesh",i.mesh).then(function(s){let r=n._getNodeRef(n.meshCache,i.mesh,s);if(i.weights!==void 0)r.traverse(function(a){if(!a.isMesh)return;for(let o=0,c=i.weights.length;o<c;o++)a.morphTargetInfluences[o]=i.weights[o]});return r})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),r=[],a=i.children||[];for(let c=0,l=a.length;c<l;c++)r.push(n.getDependency("node",a[c]));let o=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),o]).then(function(c){let l=c[0],h=c[1],u=c[2];if(u!==null)l.traverse(function(d){if(!d.isSkinnedMesh)return;d.bind(u,Fv)});for(let d=0,p=h.length;d<p;d++)l.add(h[d]);if(l.userData.pivot!==void 0&&h.length>0){let d=l.userData.pivot,p=h[0];l.pivot=new G().fromArray(d),l.position.x-=d[0],l.position.y-=d[1],l.position.z-=d[2],p.position.set(0,0,0),delete l.userData.pivot}return l})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],r=s.name?i.createUniqueName(s.name):"",a=[],o=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});if(o)a.push(o);if(s.camera!==void 0)a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)}));return i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let l;if(s.isBone===!0)l=new Fr;else if(c.length>1)l=new Dt;else if(c.length===1)l=c[0];else l=new mt;if(l!==c[0])for(let h=0,u=c.length;h<u;h++)l.add(c[h]);if(s.name)l.userData.name=s.name,l.name=r;if(ii(l,s),s.extensions)vs(n,l,s);if(s.matrix!==void 0){let h=new Ue;h.fromArray(s.matrix),l.applyMatrix4(h)}else{if(s.translation!==void 0)l.position.fromArray(s.translation);if(s.rotation!==void 0)l.quaternion.fromArray(s.rotation);if(s.scale!==void 0)l.scale.fromArray(s.scale)}if(!i.associations.has(l))i.associations.set(l,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let h=i.associations.get(l);i.associations.set(l,{...h})}return i.associations.get(l).nodes=e,l}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Dt;if(n.name)s.name=i.createUniqueName(n.name);if(ii(s,n),n.extensions)vs(t,s,n);let r=n.nodes||[],a=[];for(let o=0,c=r.length;o<c;o++)a.push(i.getDependency("node",r[o]));return Promise.all(a).then(function(o){for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u.parent!==null)s.add(Lo(u));else s.add(u)}let c=(l)=>{let h=new Map;for(let[u,d]of i.associations)if(u instanceof mn||u instanceof xt)h.set(u,d);return l.traverse((u)=>{let d=i.associations.get(u);if(d!=null)h.set(u,d)}),h};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let r=[],a=e.name?e.name:e.uuid,o=[];function c(d){if(d.morphTargetInfluences)o.push(d.name?d.name:d.uuid)}if(Yi[s.path]===Yi.weights){if(c(e),e.isGroup)e.children.forEach(c)}else o.push(a);let l;switch(Yi[s.path]){case Yi.weights:l=Hi;break;case Yi.rotation:l=Vi;break;case Yi.translation:case Yi.scale:l=gs;break;default:switch(n.itemSize){case 1:l=Hi;break;case 2:case 3:default:l=gs;break}break}let h=i.interpolation!==void 0?Rv[i.interpolation]:Qa,u=this._getArrayFromAccessor(n);for(let d=0,p=o.length;d<p;d++){let b=new l(o[d]+"."+Yi[s.path],t.array,u,h);if(i.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(b);r.push(b)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ah(t.constructor),i=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){return new(this instanceof Vi?wp:ch)(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Nv(e,t,n){let i=t.attributes,s=new Mn;if(i.POSITION!==void 0){let o=n.json.accessors[i.POSITION],{min:c,max:l}=o;if(c!==void 0&&l!==void 0){if(s.set(new G(c[0],c[1],c[2]),new G(l[0],l[1],l[2])),o.normalized){let h=ah(cr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let o=new G,c=new G;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=n.json.accessors[u.POSITION],{min:p,max:b}=d;if(p!==void 0&&b!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(b[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(b[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(b[2]))),d.normalized){let S=ah(cr[d.componentType]);c.multiplyScalar(S)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}e.boundingBox=s;let a=new on;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,e.boundingSphere=a}function ep(e,t,n){let i=t.attributes,s=[];function r(a,o){return n.getDependency("accessor",a).then(function(c){e.setAttribute(o,c)})}for(let a in i){let o=rh[a]||a.toLowerCase();if(o in e.attributes)continue;s.push(r(i[a],o))}if(t.indices!==void 0&&!e.index){let a=n.getDependency("accessor",t.indices).then(function(o){e.setIndex(o)});s.push(a)}if(qe.workingColorSpace!==Qt&&"COLOR_0"in i)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${qe.workingColorSpace}" not supported.`);return ii(e,t),Nv(e,t,n),Promise.all(s).then(function(){return t.targets!==void 0?Pv(e,t.targets,n):e})}var Ap=(e)=>{e.prototype.updateMatrixWorld=function(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}for(let n of this.children)if(n.visible)n.updateMatrixWorld(t);else if(t)n.matrixWorldNeedsUpdate=!0}};Ap(mt);var Do=Math.PI/180,Fo=(e,t=0,n=1)=>e<t?t:e>n?n:e,fh=(e)=>(e=Fo(e),e*e*(3-2*e)),Qr=["sudoku","budgie","pony","trustme","rnw"],lh=[{s:1.36,yaw:-27,loop:["float"],turn:["place",1.6,9,"float"]},{s:1.98,yaw:-6,loop:["sing","blink"]},{s:1.73,yaw:2,loop:["breathe","blink"],turn:["beat",1.2,6,"breathe"]},{s:2,yaw:4,loop:["play"],turn:["weigh",1,9]},{s:2.08,yaw:-14,loop:["play"]}],hh=[[.25,2,2.55,2.15,-22],[2.5,1.62,3.95,1.7,-10],[-3.28,1.36,3.63,2.05,4],[4.61,1.92,2.55,2,-8],[-4.45,3,.35,2.55,14]],Uv=new oh().setMeshoptDecoder(ar),Rp=!0,ph=[],Ov=()=>Rp?null:new Promise((e)=>ph.push(e)),Cp={},Pp=(e)=>Cp[e]??=(async()=>{let t=await pa(`m/${e}.glb.gz?v=d857f837`);if(new Uint8Array(t,0,2)[0]===31)t=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return t})();async function Ep(e){let t=await Pp(e);return delete Cp[e],await Ov(),Uv.parseAsync(t,"")}var kv="{vec3 c=gl_FragColor.rgb*hE*hL*(1.+hA*(1.-smoothstep(hS.w*.6,hS.w,distance(-vViewPosition,hS.xyz))));c+=hG*vec3(1.,.80,.56)*(.35+c);float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p>.76){float n=1.-.0576/(p-.52);c*=n/p;c=mix(c,vec3(n),1.-1./(.15*(p-n)+1.));}c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(.41666))-.055,step(.0031308,c));gl_FragColor=vec4(c,gl_FragColor.a);}",Bv={value:0},zv={value:1};function Gv(e,t,n,i=Bv,s=zv){let r=e.clone();if(r.isMeshPhysicalMaterial)r.sheen=0;for(let a of[r.map,r.normalMap,r.roughnessMap])if(a)a.anisotropy=4;return r.onBeforeCompile=(a)=>{Object.assign(a.uniforms,{hE:Ge.uExpo,hS:Ge.uSpotV,hA:Ge.uSpotA,hL:s,hG:Ge.uGlow,hD:t,hV:i,hF:{value:n?1:0}}),a.fragmentShader=a.fragmentShader.replace("void main() {",`uniform float hE,hG,hD,hF,hV,hA,hL;uniform vec4 hS;
void main() {{float k=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));if(k<hV||(hF>.5?k>=hD:k<hD))discard;}`).replace("#include <tonemapping_fragment>",kv).replace("#include <colorspace_fragment>","")},r.customProgramCacheKey=()=>"hero",r}function uh(e,t,n,i,s){let r=new Map;return e.traverse((a)=>{if(!a.isMesh)return;if(!r.has(a.material))r.set(a.material,Gv(a.material,t,n,i,s));if(a.material=r.get(a.material),a.receiveShadow=!0,a.frustumCulled=!1,a.material.transparent)a.renderOrder=21}),[...r.values()]}function dh(e,t){let n=new Xl(t),i={};for(let s of e.animations){let r=n.clipAction(s);r.play(),r.setEffectiveWeight(0),i[s.name]=r}return{pose(s,r,a){for(let o in i)i[o].setEffectiveWeight(0);for(let o of s.loop)if(i[o])i[o].setEffectiveWeight(1),i[o].time=r%i[o].getClip().duration;if(s.turn&&i[s.turn[0]]){let[o,c,l,h]=s.turn,u=i[o].getClip().duration,d=(a-c)%l;if(a>c&&d<u){let p=h?fh(Math.min(d,u-d)/.12):1;if(i[o].setEffectiveWeight(p),i[o].time=d,i[h])i[h].setEffectiveWeight(1-p)}}n.update(0)}}}async function Ip(e,t){let n=new ps,i=new tt(new zr(20,32,16),new cn({side:$t,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;void main(){float y=normalize(d).y;vec3 a=vec3(.27,.40,.79),b=vec3(.86,.62,.50),c=vec3(.52,.36,.43);gl_FragColor=vec4(y>0.?mix(b,a,smoothstep(0.,.6,y)):mix(b,c,smoothstep(0.,-.5,y)),1.);}"}));n.add(i);let s=(v,A,L,R,I)=>{let O=new tt(new Hn(v,A),new Gn({color:new Ie(R).multiplyScalar(I),side:_t}));O.position.set(...L),O.lookAt(0,0,0),n.add(O)};s(5,6,[-7,7,6],"#fff0da",9),s(1.4,9,[9,3,3],"#a9c0ff",6),s(9,1.5,[0,6,-9],"#ffd3a4",7),s(3,3,[2,10,1],"#ffffff",4),s(2.2,7,[-9,1.5,7],"#fff0da",6),s(6,2.6,[-6,-5.5,6],"#ffe3c4",4),s(1.2,5,[8,-4,5],"#a9c0ff",4);let r=new Kr(e);t.environment=r.fromScene(n,.02).texture,t.environmentIntensity=.66,r.dispose();let a=new Dt,o=new bs("#ffe9cd",3.1),c=new bs("#9db4ff",.75),l=new bs("#ffcf9c",2.7);o.position.set(-4,6,4.6),c.position.set(4,2,3),l.position.set(3,3.5,-4),a.add(o,o.target,c,c.target,l,l.target),t.add(a),e.shadowMap.enabled=!0,e.shadowMap.type=Ws,e.shadowMap.autoUpdate=!1,o.castShadow=!0,o.shadow.mapSize.set(1536,1536),o.shadow.radius=4,o.shadow.bias=-5e-4,o.shadow.normalBias=.022,Object.assign(o.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:1,far:18});let h={value:0},u=new Dt,d=[],p=await Promise.all(Qr.map((v)=>Ep(v+"-far")));for(let v of Qr)Pp(v).catch(()=>{});let b=(()=>{let v=document.createElement("canvas");v.width=v.height=128;let A=v.getContext("2d"),L=A.createRadialGradient(64,64,8,64,64,64);return L.addColorStop(0,"rgba(34,18,58,.62)"),L.addColorStop(.6,"rgba(34,18,58,.34)"),L.addColorStop(1,"rgba(34,18,58,0)"),A.fillStyle=L,A.fillRect(0,0,128,128),new Qs(v)})(),S=(v,A)=>{let L=new tt(new Hn(v,A),new Gn({map:b,transparent:!0,depthWrite:!1,toneMapped:!1}));return L.rotation.x=-Math.PI/2,L.renderOrder=3,L};p.forEach((v,A)=>{let L=Lo(v.scene);uh(L,h,!1);let R=hh[A],I=new Dt;I.position.set(R[0],R[1],R[2]),I.scale.setScalar(R[3]),I.rotation.y=R[4]*Do,I.add(L);let O=S(1.75,1.55);O.position.y=.012,I.add(O),u.add(I);let C={value:0},F={value:0},k={value:1},D=v.scene;uh(D,C,!1,F,k);let X=new Mn().setFromObject(D),z=new Dt,J={};z.add(D),D.traverse((ee)=>{if(ee.isMesh)ee.onBeforeRender=()=>{if(J.b>=1)ee.geometry.setDrawRange(0,0)},ee.onAfterRender=()=>ee.geometry.setDrawRange(0,1/0)}),d.push(Object.assign(J,{H:z,dis:C,hide:F,dim:k,far:D,fa:dh(v,D),oa:dh(v,L),oh:I,near:null,state:0,b:0,on:0,box:X}))});let m=new tt(new mo(1.62,48),new Il({color:"#24123c",opacity:.38,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.position.y=.016,m.receiveShadow=!0,m.renderOrder=4;let f=!1,x=[];async function y(v,A){let L=d[v];if(L.state||f)return;f=!0,L.state=1;try{let R=await Ep(Qr[v]),I=uh(R.scene,L.dis,!0,L.hide,L.dim);L.near=R.scene,L.na=dh(R,R.scene),await e.compileAsync(R.scene,A,t);let O=new Set;I.forEach((C)=>Object.values(C).forEach((F)=>F?.isTexture&&O.add(F))),x.push(...[...O].map((C)=>()=>e.initTexture(C)),()=>{t.add(L.near)},()=>{L.near.visible=!1,L.H.add(L.near),L.state=2,O.forEach((C)=>C.image?.close?.())})}catch(R){L.state=3,console.warn("light copy only:",Qr[v],R.message)}f=!1}let _=0,T=0,E=0,g=d.map((v,A)=>{let L=hh[A],R=v.box,I=L[3],O=(R.min.x+R.max.x)/2*I,C=(R.min.z+R.max.z)/2*I,F=L[4]*Do,k=Math.cos(F),D=Math.sin(F);return{x:L[0]+O*k+C*D,z:L[2]-O*D+C*k,w:(R.max.x-R.min.x)/2*I+.22,d:(R.max.z-R.min.z)/2*I+.22,turn:F,h:L[1]}});return{open:u,stops:d,shade:m,ground:S,rig:a,STOP:lh,NAMES:Qr,feet:g,async early(v,A,L){let R=()=>new Promise((I)=>setTimeout(I));for(let I=0;I<5&&performance.now()<L;I++){let O=y(I,v);if(!await Promise.race([O.then(()=>1),new Promise((C)=>setTimeout(C,Math.max(0,L-performance.now())))]))return;while(x.length){if(x.length===1)A();x.shift()(),await R()}}},pending(v){return[v-1,v,v+1].some((A)=>d[A]&&d[A].state<2)},prepare(v,A,L){if(Rp=A,!A)return;if(ph.length){ph.shift()();return}if(x.length){x.shift()();return}if(f)return;for(let R of[v,v+1,v-1,0,1,2,3,4])if(d[R]&&!d[R].state){y(R,L);return}},opening(v,A,L,R){E^=1,d.forEach((I,O)=>{let C=hh[O];if(I.oh.rotation.y=C[4]*Do+Math.sin(v*.5+O*1.3)*.035+L.x*.13,I.oh.position.y=C[1]+Math.abs(Math.sin(v*2.1+O))*.035*A,R<=0||R>.025||O%2===E)I.oa.pose(lh[O],v+O*1.7,(v+O*2.3)%14)})},row(v,A,L,R,I,O){let C=innerWidth>innerHeight,F=Fo(Math.round(v),0,4),k=null;if(d.forEach((D,X)=>{let z=v-X,J=A>.001&&Math.abs(z)<2.3;D.H.visible=J;let ee=lh[X],fe=X===F&&A>.5;D.on=fe&&!O?D.on+R:0;let j=this.low?Fo((Math.abs(z)-.3)/.28):0;if(D.hide.value=j,j>=1)D.H.visible=!1;if(!D.H.visible)return;let ie=D.state===2&&(fe||C&&A>.5&&Math.abs(z)<1.3)?1:0;if(D.b=R?Fo(D.b+Math.sign(ie-D.b)*R/.28):ie,D.dis.value=D.b,D.near&&D.state===2)D.near.visible=D.b>0;let _e=A*(1-fh(Math.abs(z)*.9));if(D.dim.value=.62+.38*(1-fh(Math.abs(z))),D.H.scale.setScalar(ee.s*(.8+.2*_e)),D.H.position.y=.008,D.H.rotation.set(0,ee.yaw*Do-z*.55+I.x*.2+Math.sin(L*.45+X)*.03,0),D.fa.pose(ee,L,D.on),D.b>0)D.na.pose(ee,L,D.on);if(fe)k=D}),d.forEach((D)=>{let X=D===k;if(D.cs!==X)D.cs=X,D.far.traverse((z)=>{z.castShadow=X})}),k){let D=k.H.parent;if(m.parent!==D)D.add(m);if(D.getWorldPosition(o.target.position),o.target.position.y+=1.2,a.updateMatrixWorld(),(_^=1)||!R)e.shadowMap.needsUpdate=!0}},aim(v){let A=-Math.PI/2*v,L=Math.cos(A),R=Math.sin(A),I=(C,F)=>[C*L+F*R,-C*R+F*L],O=o.target.position;if(v<.5)O.set(0,3,2);for(let[C,F,k,D]of[[o,-5,10.4,6],[c,4,2,3],[l,3,3.5,-4]]){let[X,z]=I(F,D);if(C.position.set(O.x+X,O.y+k,O.z+z),C!==o)C.target.position.copy(O)}if(a.updateMatrixWorld(!0),v!==T)T=v,t.environmentRotation.set(0,A,0)}}}var lr=wt,No=Math.PI/180;function Lp(e,t){let n=new Ne,i=new Ne,s=new Ne,r=new lr,a=new lr,o=new lr,c=new yn,l=new lr(-Math.SQRT1_2,0,0,Math.SQRT1_2),h=new lr,u=new G(0,0,1),d=new lr,p=new yn,b=!1,S=!1,m=0,f=0,x=0,y=1,_=(A)=>{if(A.beta===null||A.gamma===null||A.alpha===null&&A.beta===null)return;if(c.set(A.beta*No,(A.alpha||0)*No,-A.gamma*No,"YXZ"),r.setFromEuler(c).multiply(l).multiply(h.setFromAxisAngle(u,-(screen.orientation&&screen.orientation.angle||window.orientation||0)*No)),!S)a.copy(r),o.copy(r),S=!0},T=()=>{if(b)return;b=!0,addEventListener("deviceorientation",_)},E=window.DeviceOrientationEvent,g=E&&typeof E.requestPermission==="function",v=()=>{e.classList.add("gone"),setTimeout(()=>e.hidden=!0,260)};if(!t.matches&&E&&matchMedia("(pointer:coarse)").matches){if(T(),g)e.addEventListener("click",()=>{E.requestPermission().catch(()=>{}).then(v)}),setTimeout(()=>{if(!S&&!t.matches)e.hidden=!1},700)}t.addEventListener("change",()=>{if(t.matches)e.hidden=!0}),addEventListener("pointermove",(A)=>{if(A.pointerType==="touch"&&S)return;m=performance.now(),f=A.clientX/innerWidth*2-1,x=A.clientY/innerHeight*2-1},{passive:!0});for(let A of["pointerup","pointercancel"])addEventListener(A,(L)=>{if(L.pointerType==="touch")m=0,y=1},{passive:!0});return{v:n,raw:i,update(A,L,R){if(t.matches)return n.set(0,0),n;let I,O,C=R?[0,0]:[Math.sin(L*.55)*.34+Math.sin(L*.23+1)*.16,Math.sin(L*.41+2)*.22];if(S){a.slerp(r,1-Math.exp(-10*A));let X=a.angleTo(o);o.slerp(a,1-Math.exp(-(.6+5.4*Math.min(1,Math.max(0,X-.45)/.5))*A)),d.copy(o).invert().multiply(a),p.setFromQuaternion(d,"YXZ"),I=-p.y*3.4,O=-p.x*3,I=Math.max(-1,Math.min(1,I)),O=Math.max(-1,Math.min(1,O)),y=0}else{let X=performance.now()-m<2600&&m?1:0;y+=((X?0:1)-y)*(1-Math.exp(-1.6*A)),I=f*(1-y)+C[0]*y,O=x*(1-y)+C[1]*y}i.set(I,O);let F=46,k=11.5,D=Math.max(1,Math.ceil(A/.012));for(let X=0;X<D;X++){let z=A/D;s.x+=((I-n.x)*F-s.x*k)*z,s.y+=((O-n.y)*F-s.y*k)*z,n.x+=s.x*z,n.y+=s.y*z}return n}}}function Dp(e){let t=window.AudioContext||window.webkitAudioContext,n,i,s=null,r=!1,a=!1,o,c=-1,l=!1,h=!1,u;function d(){if(o)return;let y=4e3,_=new DataView(new ArrayBuffer(44+y)),T=(E,g)=>{for(let v=0;v<g.length;v++)_.setUint8(E+v,g.charCodeAt(v))};T(0,"RIFF"),_.setUint32(4,36+y,!0),T(8,"WAVEfmt "),_.setUint32(16,16,!0),_.setUint16(20,1,!0),_.setUint16(22,1,!0),_.setUint32(24,8e3,!0),_.setUint32(28,8e3,!0),_.setUint16(32,1,!0),_.setUint16(34,8,!0),T(36,"data"),_.setUint32(40,y,!0);for(let E=0;E<y;E++)_.setUint8(44+E,128);o=new Audio(URL.createObjectURL(new Blob([_.buffer],{type:"audio/wav"}))),o.loop=!0,o.setAttribute("playsinline",""),o.setAttribute("x-webkit-airplay","deny")}function p(){n?.close().catch(()=>{}),n=new t,i=n.createGain(),i.gain.value=0;let y=n.createDynamicsCompressor();y.threshold.value=-10,y.ratio.value=8,i.connect(y).connect(n.destination),s=e(n,i),l=h=!1,c=-1}function b(){if(!r||!n||a||document.hidden)return;if(!l&&h&&n.state==="running"&&!o.paused)return;if(l)p();h=!0,S("playback"),o.play().catch(()=>{}),n.resume().catch(()=>{}),i.gain.cancelScheduledValues(n.currentTime),i.gain.setTargetAtTime(1,n.currentTime,.12)}let S=(y)=>{if(navigator.audioSession)try{navigator.audioSession.type=y}catch{}};function m(){n.suspend().catch(()=>{}),o.pause(),c=-1,l=!1}function f(y){if(!n)return;if(h=!1,y){m();return}i.gain.cancelScheduledValues(n.currentTime),i.gain.setTargetAtTime(0,n.currentTime,.06),setTimeout(()=>{if(!r||a||document.hidden)m()},320)}function x(y){if(!t)return;if(r=y,!r){S("auto"),f();return}if(u||=setInterval(()=>{if(!r||a||document.hidden||n.state!=="running")return;l=n.currentTime===c,c=n.currentTime},1500),d(),!n)p();b()}if(t){for(let y of["click","touchend"])document.addEventListener(y,b,{passive:!0,capture:!0});document.addEventListener("visibilitychange",()=>document.hidden?f(!0):b()),addEventListener("pagehide",()=>f(!0)),addEventListener("pageshow",b)}return{able:!!t,set:x,soon(y){if(r&&n)n.resume().then(()=>{if(this.kit)y(this.kit)},()=>{})},get on(){return r},get kit(){return r&&!a&&n?.state==="running"?s:null},hold(y){if(a===y)return;if(a=y,y)f();else b()}}}function Fp(e){let t,n,i=0,s=0,r,a={wake:[0,0,0,0],energy:0,pan:0},o=[[38,57,62,66,69],[43,55,62,67,71],[40,55,59,64,71],[45,57,61,64,69],[47,54,62,66,71],[43,55,59,62,67],[45,52,57,62,69],[45,57,61,64,73]],c=[0,2,4,3,1,3,4,2],l=(b)=>440*2**((b-69)/12),h=(b,S,m,f,x,y,_,T,E=0)=>{let g=t.createOscillator(),v=t.createGain(),A=t.createBiquadFilter();g.type=b,g.frequency.value=l(S),g.detune.value=E,A.type="lowpass",A.frequency.value=T,v.gain.setValueAtTime(0,m),v.gain.linearRampToValueAtTime(_,m+f),v.gain.setTargetAtTime(0,m+f+x,y),g.connect(A).connect(v).connect(n),g.start(m),g.stop(m+f+x+y*6)},u=()=>{let b=t.sampleRate*2.6,S=t.createBuffer(2,b,t.sampleRate);for(let f=0;f<2;f++){let x=S.getChannelData(f);for(let y=0;y<b;y++)x[y]=(Math.random()*2-1)*(1-y/b)**3.2}let m=t.createConvolver();return m.buffer=S,m},d=()=>{if(i<t.currentTime)i=t.currentTime+.08;let b=.46-.1*a.energy;while(i<t.currentTime+.35){let S=o[(s>>3)%8],m=s&7,f=a.wake,x=a.energy;if(m===0){let y=b*8;if(S.forEach((_,T)=>{let E=(T?.02:.045)*(.35+f[0]);h("sawtooth",_,i,y*.3,y*.5,.7,E,420+900*x+300*f[0],-6),h("sawtooth",_,i,y*.34,y*.5,.7,E*.8,420+900*x,7)}),f[2]>.2)[1,3].forEach((_)=>h("triangle",S[_],i,.5,y*.6,.5,.05*f[2]*(.5+x),900))}if(h("triangle",S[c[m]]+12,i,.006,.02,.42,.055*(.5+.5*f[0]),2600),f[1]>.2&&m%2===0)h("sine",S[(m/2+2)%5]+12,i,.06,b*1.4,.2,.045*f[1],1800);if(f[3]>.3&&(m===0||x>.5&&m===6||x>.5&&m===4))h("sine",S[0]-(S[0]>43?12:0),i,.005,.05,.35,.22*f[3]*(.4+.6*x),300);if(x>.7&&s%32===0)for(let y=0;y<6;y++)h("square",92+y*2.7,i,.01,.05,1.1,.006,9e3,y*13);i+=b,s++}},p=Dp((b,S)=>{t=b,i=0;let m=u(),f=t.createGain();return f.gain.value=.55,n=t.createGain(),n.gain.value=1.9,n.connect(S),n.connect(m).connect(f).connect(S),!0});return e.hidden=!p.able,e.addEventListener("click",()=>{let b=!p.on;if(p.set(b),e.setAttribute("aria-pressed",b),clearInterval(r),b)r=setInterval(()=>{if(p.kit)d()},90)}),{set(b){a=b},hit(b){if(p.kit)h("triangle",[69,74,62,50][b]+0,t.currentTime,.004,.03,.5,.12,2400)}}}function Np(){let e=-1/0,t=0,n=0,i=0,s=0,r=!1,a=0,o=0,c=1/0,l=0,h=0,u=0,d=0,p=!1,b=!1,S=!1,m=0,f=0,x=0,y=-1/0;return{along(_){if(_.timeStamp-y>400)m=f=x=0;m=m*.5+Math.abs(_.deltaX),f=f*.5+Math.abs(_.deltaY),x+=Math.abs(_.deltaX)+Math.abs(_.deltaY);let T=x>24?1.5:1,E=T>1?2:0;if(S?f>T*m+E:m>T*f+E){if(S=!S,T>1)e=-1/0}y=_.timeStamp;let g=S?_.deltaX:_.deltaY,v=Math.abs(_.deltaX)>Math.abs(_.deltaY);return{flat:v,delta:r&&t&&S!==v?t*Math.abs(g||_.deltaX+_.deltaY):g||_.deltaX+_.deltaY}},read(_,T){let E=Math.abs(_),g=Math.sign(_),v=T-e,A=E*16.666666666666668/Math.max(8.333333333333334,Math.min(v,400)),L=v>140&&(b||E>=24&&Math.abs(E-n)<E*.05);b=v>140;let R=Math.max(A,h),I=v>140&&A<s*.25;if(p||=I,s=v>400||I?A:R<s*.4?R:(s+A)/2,e=T,n=E,h=A,l=g===t?0:l+E,l&&l<8&&r&&v<=400)return{fresh:!1,step:0};let O=v>400||l>0||L;if(!O&&r){if(o=Math.max(o,s),s<o*.6||c<1/0)if(s<=c)c=s,d=0;else d+=E;if(s<=c*1.8+(p?1:4))u=T;O=c<1/0?T-u>=(p?1:45)&&T-a>180:s>o*.9&&T-a>700&&i>400}if(O){if(r||l||v>1500)i=(l||d)&&(l||d)-E;r=!1,l=0,t=g,o=0,c=1/0,p=!1,d=0}if(i+=E,r||i<24)return{fresh:O,step:0};return r=!0,a=T,o=s,{fresh:O,step:g}},spend(_){r=!0,a=_,o=Math.max(o,s)}}}var Hv={ArrowDown:1,PageDown:1," ":1,ArrowUp:-1,PageUp:-1};function Up(e,t,n,i){let s=document.documentElement,r=()=>performance.now(),a=(F,k,D={passive:!0})=>addEventListener(F,k,D),o=null,c=0,l=-1e4,h=!1,u=0,d=-1,p=!1,b=()=>!s.classList.contains("flat")&&!(window.visualViewport?.scale>1.01),S=()=>{s.classList.add("steps"),I(-1)},m=(F,k)=>{if(F=Math.round(F),Math.abs(scrollY-F)<2)return;o=F,c=r(),S(),scrollTo({top:F,behavior:k||(n()?"instant":"smooth")})},f=(F,k=scrollY)=>t().find(([D,X])=>X-D>3&&(F>0?k>D-2&&k<X-2:k>D+2&&k<X+2)),x=Np(),y=(F)=>{let k=o??scrollY,D=e(),X=F>0?D.find((z)=>z>k+2):D.findLast((z)=>z<k-2);if(X!==void 0)m(X)},_=[...document.querySelectorAll(".at")],T=.1,E=.05,g=-1,v=-1,A=null,L=0,R=!1,I=(F,k=!1)=>{if(g===F&&R===k)return;g=F,R=k,s.classList.toggle("text",k)},O=(F)=>{let k=f(F);return k&&k[1]-k[0]>innerHeight*.9?k:null},C=()=>O(1)&&O(-1);a("touchstart",(F)=>{if(o=null,L=F.touches.length,A=null,!b()){I(-1),S();return}let k=C();if(k&&!R)I(-1,!0);if(L!==1){if(!k)I(-1);return}let D=e(),X=scrollY;if(v=g>=0&&Math.abs(X-D[g])>3?g:D.findIndex((J)=>Math.abs(J-X)<30),v<0&&!k)I(-1);A={x:F.touches[0].clientX,y:F.touches[0].clientY,t:r(),far:0,axis:0}}),a("touchmove",(F)=>{if(!A||F.touches.length!==1)return;let k=A.x-F.touches[0].clientX,D=A.y-F.touches[0].clientY,X=Math.abs(D)/innerHeight,z=r()-A.t;if(!A.axis){if(Math.max(Math.abs(k),Math.abs(D))<8)return;A.axis=Math.abs(D)>=Math.abs(k)?1:2}if(A.axis===2)return;s.classList.remove("steps");let J=O(Math.sign(D)||1);if(J){I(e().indexOf(D>0?J[1]:J[0]),!0);return}if(v<0)return;A.far=D*A.far<0?X:Math.max(X,Math.abs(A.far)),A.far*=Math.sign(D)||1;let ee=Math.abs(A.far)-X>.05,fe=!ee&&(X>T||X>E&&Math.abs(D)/Math.max(z,1)>.9),j=v+Math.sign(D);if(fe&&j>=0&&j<_.length)I(j);else if(ee||z>90)I(v)});for(let F of["touchend","touchcancel"])a(F,(k)=>{if(L=k.touches.length,!L)u=r()});a("pointerdown",()=>{p=!0});for(let F of["pointerup","pointercancel","blur"])a(F,()=>{p=!1,u=r()});return a("wheel",(F)=>{if(F.ctrlKey||F.defaultPrevented||!b())return;let{flat:k,delta:D}=x.along(F),X=k?i(Math.sign(D),o??scrollY):!0;if(!D||X===void 0)return;S();let z=D*(F.deltaMode===1?18:F.deltaMode===2?innerHeight:1),J=Math.sign(z),{fresh:ee,step:fe}=x.read(z,F.timeStamp||r());if(ee)h=!1;if(o!==null){if(F.preventDefault(),fe){if(h=!0,X&&!f(J,o))y(J)}return}if(h){F.preventDefault();return}let j=f(J);if(j){let ie=J>0?j[1]:j[0];if((scrollY+z-ie)*J>=0)F.preventDefault(),h=!0,m(ie);return}if(F.preventDefault(),fe){if(h=!0,X)y(J)}},{passive:!1}),a("keydown",(F)=>{if(F.defaultPrevented||F.metaKey||F.ctrlKey||F.altKey||!b()||F.target.closest?.("input,textarea,select"))return;let k=F.key==="End"?1:F.key==="Home"?-1:0,D={ArrowRight:1,ArrowLeft:-1}[F.key],X=D?i(D,o??scrollY)&&D:F.key===" "&&F.shiftKey?-1:Hv[F.key];if(!k&&!X||F.key===" "&&F.target.closest?.("a,button"))return;if(F.preventDefault(),S(),k){m(k>0?e().at(-1):0);return}if(F.repeat&&(o!==null||r()-l<320))return;let z=f(X);if(z&&z[1]-z[0]<innerHeight*.9){m(z[X>0?1:0]);return}if(z){m(Math.max(z[0],Math.min(z[1],(o??scrollY)+X*(F.key.startsWith("Arrow")?80:innerHeight*.82))));return}if(o!==null&&r()-c<250)return;y(X)},{passive:!1}),{to:m,step:y,update(){if(scrollY!==d)d=scrollY,u=r();if((g>=0||R)&&!L&&r()-u>140&&(!R||!C()))I(-1);if(o!==null&&(Math.abs(scrollY-o)<1.6||r()-c>1600))o=null,l=r();if(o===null&&!p&&s.classList.contains("steps")&&b()&&r()-u>260&&!t().some(([F,k])=>scrollY>F-2&&scrollY<k+2)){let F=e().reduce((k,D)=>Math.abs(D-scrollY)<Math.abs(k-scrollY)?D:k);if(Math.abs(F-scrollY)>2)m(F)}}}}function Op(e=globalThis.requestAnimationFrame){let t=[],n=0,i=0,s=(S)=>{if(!t||++i>200)return;if(n&&S-n<60)t.push(S-n);n=S,e(s)};if(e)e(s);let r=1,a=0,o=16.666666666666668,c=[],l=0,h="",u=0,d=0,p=2e4,b=(S)=>S.sort((m,f)=>m-f)[S.length>>1];return{get scale(){return r},step(S,m){if(t){if(t.length>19)t.sort((y,_)=>y-_),o=Math.max(16.666666666666668,t[t.length*.05|0]);t=null}d||=S+2500;let f=S-a;if(a=S,f>250||f<=0)return c=[],!1;if(S<d)return!1;if(!m)return c=[],!1;if(c.push(f)<45)return!1;let x=b(c);if(c=[],h==="less"){if(h="",x<l*.85)return u=S+p,!1;return o=x,r=1,d=S+300,!0}if(h==="more"){if(h="",x>l*1.2)return r=.72,p=Math.min(p*3,6e5),u=S+p,d=S+300,!0;return o=Math.max(16.666666666666668,x),p=2e4,!1}if(x<o*.8)o=Math.max(16.666666666666668,x);if(r===1&&x>o*1.22)return l=x,h="less",r=.72,d=S+300,!0;if(r<1&&S>u)return l=Math.max(16.666666666666668,x),h="more",r=1,d=S+300,!0;return!1}}}var dt=(e)=>document.querySelector(e),Ri=(e)=>[...document.querySelectorAll(e)],tn=document.documentElement,Qi=dt("#world"),Wn=matchMedia("(prefers-reduced-motion:reduce)"),Vv=matchMedia("(min-aspect-ratio:1/1) and (max-height:500px)"),xh=()=>tn.hasAttribute("data-calm"),la=new URLSearchParams(location.search),nn=(e,t=0,n=1)=>e<t?t:e>n?n:e,ci=(e,t,n)=>(n=nn((n-e)/(t-e)),n*n*(3-2*n)),Bo=(e,t,n)=>e+(t-e)*n,Gt=1,te=1,qn=0,at=!1,Ht=!1,Te={},zo=!0,In=!1,Eh=Op(),Zp=Fp(dt("#sound")),kp=Lp(dt("#tilt"),Wn),Wv=Ri(".beat").map((e)=>{let[t,n=t]=e.dataset.at.split(" ").map(Number);return{el:e,at:t,to:n,on:!1}}),$p=Ri(".read"),Qp=Ri("#list>:not(.at)"),Uo=Ri("#way a"),qv=dt("#hero"),Rh=dt("#strip"),Go=Ri(".panel"),Xv=dt("#count"),em=dt("#prev"),tm=dt("#next"),ha=1,Ms=4,pr=(e)=>nn((e-Te.solos.t)/te-.3,0,4),Ti=0,Ji=null,Ts=null,jo=0,Bp=-1;function nm(e){jo=e,Go.forEach((n,i)=>{n.style.transform=`translate3d(${(-e*ha).toFixed(2)}px,0,0)`;let s=1-(Ht?ci(.05,.2,Math.abs(e-i)):ci(.12,.5,Math.abs(e-i)));n.style.opacity=s.toFixed(2),n.style.pointerEvents=s<.5?"none":""});let t=nn(Math.round(e),0,4);if(t===Bp)return;Bp=t,Xv.textContent=`Project ${t+1} of 5`}var Yv=()=>nn(Math.round(li(scrollY))-Ms,0,4),im=(e)=>tn.classList.contains("flat")||ua.to(Lt[Ms+nn(e,0,4)]);em.onclick=()=>ua.step(-1);tm.onclick=()=>ua.step(1);Go.forEach((e,t)=>e.addEventListener("focusin",(n)=>{if(n.target.matches(":focus-visible"))im(t)}));Rh.addEventListener("pointerdown",(e)=>{Ts=e.pointerType!=="mouse"&&e.isPrimary&&In&&!(window.visualViewport?.scale>1.02)?{id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,on:!1,from:jo,at:Yv()}:null,Ji=null},{passive:!0});addEventListener("pointermove",(e)=>{let t=Ts;if(!t||e.pointerId!==t.id)return;let n=t.x-e.clientX,i=t.y-e.clientY;if(!t.on){if(Math.abs(n)<8||Math.abs(n)<Math.abs(i))return;t.on=!0,t.x=e.clientX;return}let s=t.from+n/ha;t.v=s<0?s*.3:s>4?4+(s-4)*.3:s},{passive:!0});var ji=null;Rh.addEventListener("touchstart",(e)=>{let t=e.touches[0];ji=e.touches.length===1?{x:t.clientX,y:t.clientY}:null},{passive:!0});Rh.addEventListener("touchmove",(e)=>{if(e.touches.length>1||window.visualViewport?.scale>1.02)ji=Ts=null;if(!ji||!In)return;let t=e.touches[0],n=Math.abs(t.clientX-ji.x),i=Math.abs(t.clientY-ji.y);if(!ji.on&&Math.max(n,i)<8)return;if(ji.on||=n>i?"x":"y",ji.on==="x"&&e.cancelable)e.preventDefault()},{passive:!1});var sm=(e)=>{let t=Ts;if(!t||e.pointerId!==t.id)return;if(Ts=null,!t.on||t.v===void 0)return;let n=t.v-t.from,i=Math.abs(n)/Math.max(1,e.timeStamp-t.t)*ha>.45;Ji=nn(t.at+(e.type==="pointerup"&&(Math.abs(n)>.22||i&&Math.abs(n)>.04)?Math.sign(n):0),0,4),im(Ji)};addEventListener("pointerup",sm,{passive:!0});addEventListener("pointercancel",sm,{passive:!0});var Zi=(e)=>{let t=e.getBoundingClientRect(),n=scrollY;return{t:t.top+n,h:t.height,b:t.bottom+n,w:t.width,l:t.left}},Ho=[[10,11],[14,15]],Lt=[0,1],ri=[0,1],ea=[],rm=[],si=.34,zp=.05,am=[];function _h(){for(let u of Qp)u.style.transform="";Gt=tn.clientWidth,te=dt("#lvh").offsetHeight,qn=-dt("#lvh").offsetTop,at=Gt/te>1,Ht=Vv.matches,ha=Go[0].offsetWidth,jo=-1;let e=Ri(".at").map((u)=>Math.round(Zi(u).t)),t=Zi(dt("#label")),n=Zi(dt("#list")),i=(u,d,p={})=>({t:u,h:d,b:u+d,...p}),s=(u,d)=>({...u,t:d,b:d+u.h});Te.hero=i(0,te*1.28),Te.method=i(Te.hero.b,te*3.45),Te.solos=i(Te.method.b,te*6.05);let r=Te.solos.b;Te.label=s(t,r+te*2.05),Te.inside=i(r,Te.label.b+te*1.05-r),Te.year=i(Te.inside.b,te*3.3),Te.list=s(n,Te.year.b+te*.8),Te.programme=i(Te.year.b,Te.list.b-Te.year.b),Te.contact=i(Te.list.b-te*.06,te*1.9),Te.end=Te.contact.b-te,Te.foot_=Zi(dt("#contact")).b;let a=Te.method.t,o=Te.year.t,c=Te.label.t-t.t,l=Te.list.t-n.t;Lt=e,ri=[0,a+te*.05,a+te*.95,a+te*1.85,...[.3,1.3,2.3,3.3,4.3].map((u)=>Te.solos.t+te*u),r+te*.6,e[10]+c,e[11]+c,o+te*.55,o+te*1.6,e[14]+l,e[15]+l,Te.end],ea=ri.map((u,d)=>Ho.some((p)=>p.includes(d))),rm=Ho.map(([u,d])=>[e[u],e[d]]);for(let u of Ri("[data-scene]")){let[d,p=d]=u.dataset.at.split(" ");u.style.setProperty("--start",Lt[d]/innerHeight),u.style.setProperty("--end",Lt[p]/innerHeight)}let h=Go[0].querySelector("h2");Te.foot=Ht?dt("#contact .stage").offsetHeight-6:h.offsetTop+dt(".beat.full").offsetTop,Te.tall=t.h>te-210,am=Ri("#list h2,#list li").map((u)=>{let d=Zi(u);return{el:u,t:d.t+l,h:d.h,s:""}}),Kv(),zo=!0}var li=(e)=>{let t=0;while(t<Lt.length-2&&e>=Lt[t+1])t++;return t+nn((e-Lt[t])/Math.max(1,Lt[t+1]-Lt[t]))};function Ai(e){let t=li(e),n=Math.min(Lt.length-2,Math.floor(t)),i=t-n,s=Lt[n+1]-Lt[n],r=ri[n+1]-ri[n];if(s<3)return ri[n];if(ea[n]&&ea[n+1]&&r===s)return ri[n]+i*s;let a=ea[n]?s:r*zp/si,o=ea[n+1]?s:r*zp/si;if(i<=si)return ri[n]+a*i;if(i>=1-si)return ri[n+1]-o*(1-i);let c=1-2*si,l=(i-si)/c,h=a*si,u=r-o*si,d=l*l,p=d*l;return ri[n]+(2*p-3*d+1)*h+(p-2*d+l)*c*a+(3*d-2*p)*u+(p-d)*c*o}var fr=(e)=>{for(let[t,n]of Ho)if(e>t-si&&e<n+si)return t;return-1},ua=Up(()=>Lt,()=>rm,()=>Wn.matches,(e,t)=>{let n=Math.round(li(t));return n<Ms||n>Ms+4?void 0:n+e>=Ms&&n+e<=Ms+4}),Vo=(e,t,n=[0,1,0])=>{let i=new Ue().lookAt(ze(...e),ze(...t),ze(...n));return new wt().setFromRotationMatrix(i)},Gp=["x","y","z","f","sx","sy","w0","w1","w2","w3","en","gl","bow","tl","bt","fl","ex","fi","fa","sa","lx","ly","lz","lr","be"],it=(e,t)=>{let n={f:36,sx:0,sy:0,w0:.35,w1:.2,w2:.2,w3:.15,en:0,gl:0,bow:0,tl:1,bt:1,fl:0,ex:1.06,fi:.1,fa:1,sa:0,lx:0,ly:8,lz:-1,lr:9,be:0,...t};if(t.w!==void 0)n.w0=n.w1=n.w2=n.w3=t.w;return[n.x,n.y,n.z]=t.p,n.q=t.q||Vo(t.p,t.l,t.up),n.at=e,n},vh=[],yh=[],om=[],Vn=0,oi=0;var hn=[0,0],Tt=[0,0],ra={},Sh=22,Wo=2.2,cm=8.4;function jv(e=Te.solos.t){let t=nn(pr(e)+Ti,-.4,4.4),n=(e-Te.solos.t)/te,i=Ht?38:at?74:62,r=Math.min(ha/3,(Te.foot-i)/3.06),a=at?8.6:7.8,o=+(la.get("el")||(at?13:14))*Math.PI/180,c=a*Math.cos(o),l=at?1.22:1.36,h=a*Math.sin(o),u=cm-6+t*3,d=(nn(n<.3?n:n<4.3?.3:n-4,-.3,1.2)-.45)*.24,p=[Sh-c*Math.cos(d),Wo+l+h,u+c*Math.sin(d)],b=[Sh,Wo+l,u],S=Math.hypot(c,h),m=2*Math.atan(te/(2*r*S))*180/Math.PI,f=Te.foot-(at?1.6:1.7)*r-(Ht?0:at?10:26);return{p,l:b,f:m,sx:Ht?.45:0,sy:1-2*f/te}}function Kv(){let{hero:e,method:t,solos:n,inside:i,year:s,contact:r}=Te,a=!at,o=a&&te/Gt<1.6,c=Ri(".beat").map((ie)=>(ie.offsetTop+ie.offsetHeight+12)/te),l=(Zi(dt("#hero .fact")).b-Zi(dt(".pin")).t+12)/te,h=Math.max(a?o?.4:.45:.54,l);Te.fb=c[5];let u=a?{fi:h,p:[0,6.55,o?Gt<560?37:29:42],l:[0,6.55,0],f:36,sy:o?-.4:Math.min(-.15,.6-2*l)}:{fi:h,p:[-1,6.2,28],l:[-1,6.2,0],f:34,sx:.7*te/Gt,sy:-.26},d={ex:.36,sa:2.7,lx:0,ly:8.2,lz:-.6,lr:4.6,be:.8},p={ex:1.1,sa:0,lx:0,ly:6.5,lz:0,lr:16},b={ex:.34,sa:5.5,lx:.35,ly:3.4,lz:2.6,lr:3.3,be:1};vh=[it(0,{...u}),it(e.b-te*.55,{...u,p:[u.p[0],u.p[1],u.p[2]-2]}),it(t.t+te*.05,a?{fi:c[0],p:[-6.4,9.4,18.5],l:[.1,7.6,-1.5],f:38,sy:o?-.34:-.24,...d,w0:.9,w1:0,w2:0,w3:0}:{fi:c[0],p:[-8.4,8.6,21.5],l:[.1,6.9,-1.5],f:36,sx:.4,sy:-.05,...d,w0:.9,w1:0,w2:0,w3:0}),it(t.t+te*.95,a?{fi:c[1],p:o?[7,6.4,22]:[8.1,6.5,25.6],l:[.2,5.9,0],f:44,sy:o?-.34:-.22,...p,w:1,en:.45}:{fi:c[1],p:[9.5,6.2,22],l:[.2,5.9,0],f:40,sx:.38,sy:-.24,...p,w:1,en:.45}),it(t.t+te*1.85,a?{fi:c[2],p:o?[8.6,8.4,21]:[9.9,8.9,24.2],l:[.3,5.5,0],f:40,sy:o?-.3:-.21,...b,w:.02}:{fi:c[2],p:[13.6,9,17.6],l:[.4,6.9,-1],f:38,sx:.4,sy:-.06,...b,w:.02}),it(t.t+te*2.2,a?{fi:c[2],p:o?[8.8,8.4,21.3]:[10.1,8.9,24.5],l:[.3,5.5,0],f:40,sy:o?-.3:-.21,...b,w:.02}:{fi:c[2],p:[13.8,9,17.9],l:[.4,6.9,-1],f:38,sx:.4,sy:-.06,...b,w:.02}),it(n.t-te*.12,{p:[0,0,0],l:[1,0,0],S:1,w:.1,bt:0,tl:.55,fa:-1}),it(n.b-te*1.02,{p:[0,0,0],l:[1,0,0],S:1,w:.1,bt:0,tl:.55,fa:-1}),it(n.b-te*.45,a?{p:[8,10.5,17],l:[.1,8.6,-1.5],f:40,sy:-.1,w0:.8,w1:.1,w2:.1,w3:.1,bt:0}:{p:[8,10,15],l:[.1,8.6,-1.5],f:40,w0:.8,w1:.1,w2:.1,w3:.1,bt:0})];let S=[-.42,7.86,-1.02];Vn=i.t+te*.3,vh.push(it(i.t-te*.08,{p:[.4,8.2,5.2],l:[S[0]*.6,S[1],S[2]],f:36,w0:.5,w1:0,w2:0,w3:0,bt:0,tl:.5}),it(Vn,{p:[S[0]+.02,S[1]+.02,S[2]+.42],l:S,f:30,w:0,bt:0,tl:0,ex:.1}),it(Vn+te,{p:[S[0]+.02,S[1]+.02,S[2]+.3],l:S,f:30,w:0,bt:0,tl:0,ex:0}));let m=Te.label,f=50,x=Ht?1.5:2.3,y=te/(2*x*Math.tan(f/2*Math.PI/180)),_=Xf.label.z,T=(ie)=>_+(ie+te/2-m.t)/y,E=Vo([0,x,0],[0,0,0],[0,0,-1]);ra.lab=[0,_,m.w/y,m.h/y];let g={w:0,bt:0,f};hn=[m.t-te*1,m.b-te*.12],yh=[it(Vn-te,{...g,p:[0,1.35,6.2],l:[0,1.15,-3],ex:0}),it(Vn,{...g,p:[0,1.35,6],l:[0,1.18,-3],ex:.12,f:58}),it(Vn+te*.2,{...g,p:[0,2.02,_+2.35],l:[0,0,_-(at&&!Ht?.3:.5)],f:60,tl:.3}),it(Vn+te*.42,{...g,p:[0,2.04,_+2.27],l:[0,0,_-(at&&!Ht?.28:.48)],f:60,tl:.3}),it(hn[0],{...g,p:[0,x,T(hn[0])],q:E,tl:.12}),it(hn[1],{...g,p:[0,x,T(hn[1])],q:E,tl:.12})],oi=s.t-te*.1,yh.push(it(Bo(hn[1],oi,.55),{...g,p:[.7,.75,1.9],l:[1.3,2.9,-.9],f:52,ex:1.15}),it(oi,{...g,p:[1.25,2.2,-.1],l:[1.5,2.95,-.9],f:40,gl:2.4}),it(oi+te,{...g,p:[1.3,2.4,-.2],l:[1.5,2.95,-.9],f:40,gl:3}));let v=+(la.get("az")||(a?-.46:-.5)),A=4,L=a?38:34,R=Te.list,I=te/(2*A*Math.tan(L/2*Math.PI/180)),O=a?o?28:29:29,C=a?6.2:5.6,F=[Math.sin(v),0,Math.cos(v)],k=[Math.cos(v),0,-Math.sin(v)],D=a?-.36:-.44,X=a?0:.36,z=a?O+(o?1:9):O+2.5;Tt=[R.t-te*1,R.b];let J=(ie)=>C+(Tt[1]-ie)/I,ee=(ie,_e,Re=0)=>[F[0]*ie+k[0]*Re,_e,F[2]*ie+k[2]*Re],fe=Vo(ee(1,0),[0,0,0]),j=a?{fi:c[4],p:ee(30,11.4),l:[0,9.4,0],f:54,sy:-.4}:{fi:c[4],p:ee(28,11.4),l:[0,9.5,0],f:53,sx:.34,sy:-.42};om=[it(oi-te,{...j,p:ee(12,8.5),w:1,en:1,gl:3,fl:0}),it(oi,{...j,p:ee(13,8.6),w:1,en:1,gl:2.4,fl:.02}),it(s.t+te*.12,{...j,p:ee(a?20:18,9.8),w:1,en:1,gl:.9,fl:.22}),it(s.t+te*.55,{...j,w:1,en:1,fl:.62,gl:.07}),it(s.t+te*1.6,{...j,fi:c[5],p:ee(a?21:17,8.6),l:[0,a?12.6:12.2,0],w:1,en:1,fl:.96,gl:.04}),it(Tt[0],{p:ee(O,J(Tt[0])),q:fe,f:L,sx:X,sy:D,w:.7,en:.5,fl:1,bt:0,tl:.1}),it(Tt[0]+te*.6,{p:ee(O,J(Tt[0]+te*.6)),q:fe,f:L,sx:X,sy:D,w:.5,fl:1,bt:0,tl:.05}),it(Tt[1]-te*.9,{p:ee(O,J(Tt[1]-te*.9)),q:fe,f:L,sx:X,sy:D,w:.5,fl:0,bt:0,tl:.05}),it(Tt[1],{fi:c[6],p:ee(O,C),q:fe,f:L,sx:X,sy:D,w:.8,bt:0,tl:.5}),it(Math.max(Tt[1]+te*.4,Te.end),{fi:c[6],p:ee(z,C+.75),q:fe,f:L,sx:X,sy:(a?o?D:1-2*(c[6]+.05)-3.8/(z*Math.tan(L*Math.PI/360)):D+(Ht?0:.13))-2*qn/te,w:.8,en:.2,bow:1,gl:.1})],ra.long={az:v,pc:I,pos:ee(O-A,0),w:a?Gt*1.03/I:R.w/I,x:a?0:(R.l+R.w/2-Gt/2)/I-X*(Gt/2)/I,h:R.h/I,y:C+R.h/I/2+(1-D)*te/2/I}}var Jv=(e,t)=>{let n=0;while(n<e.length-2&&e[n+1].at<t)n++;let i=e[n],s=e[n+1],r=nn((t-i.at)/Math.max(1,s.at-i.at));return[i,s,r]},hr={q:new wt},ys=new wt;function Zv(e,t){let n=jv(t);for(let h of e)if(h.S)[h.x,h.y,h.z]=n.p,h.q=Vo(n.p,n.l),h.f=n.f,h.sx=n.sx,h.sy=n.sy;for(let h of Gp)hr[h]=0;hr.S=0;let i=0,s=0,r=0,a=0,o=null,c=te*.17,l=[.06,.24,.4,.24,.06];for(let h=0;h<5;h++){let[u,d,p]=Jv(e,t+(h-2)*c*.5),b=l[h];for(let m of Gp)hr[m]+=Bo(u[m],d[m],p)*b;hr.S+=Bo(u.S||0,d.S||0,p)*b,ys.slerpQuaternions(u.q,d.q,p),o??=ys.clone();let S=o.dot(ys)<0?-b:b;i+=ys.x*S,s+=ys.y*S,r+=ys.z*S,a+=ys.w*S}return hr.q.set(i,s,r,a).normalize(),hr}var Mh,wh,It,wi,aa,ut,Ei,ws,bn,Pn,ai,Ki,oa,$i,qo,Th,mh=$l.clone();async function $v(){It=new Sf({canvas:Qi,antialias:!0,powerPreference:"high-performance"}),It.outputColorSpace=Qt,It.toneMapping=kn,It.autoClear=!1,It.info.autoReset=!1;let[e,t,n]=await Promise.all([Lf("orchestra.bin?v=d857f837"),Ql("pano.webp?v=d857f837"),Ql("clouds.webp?v=d857f837",!0,Jn)]);Ge.uPano.value=t,Ge.uCloud.value=n,Ge.uStroke.value=Ff(It),ut=new Wt(36,1,.05,2e3),wi=new ps,aa=new ps,bn=await Ip(It,wi),Ei=kf(e,bn.feet),Ei.root.add(bn.open),ws=Hf(e,Wo,bn),Pn=Yf(),ai=jf(),Ki=Kf(),oa=zf(Gf()),wi.add(Bf(),Ei.root,ws.root,oa,ai.root,Ki.root),aa.add(Pn.root),ws.root.position.set(Sh,Wo,cm),ws.root.rotation.y=-Math.PI/2,Mh=Hp(),wi.add(Mh),wh=Hp(".20,.075,.02",.72),aa.add(wh),$i=new tt(e.geo.baton,Po(e.geo.baton,{depthTest:!0},{uTint:{value:ze(1.1,1.1,1.1)}})),$i.frustumCulled=!1,$i.matrixAutoUpdate=!1,$i.renderOrder=40,wi.add($i),qo=Qv(),wi.add(qo.m),Th=ey(),wi.add(Th),Ko(),bn.stops[0].far.traverse((i)=>{i.castShadow=!0}),bn.rig.updateMatrixWorld(),It.shadowMap.needsUpdate=!0,await It.compileAsync(wi,ut)}function Qv(){let t=new St,n=new Float32Array(180),i=new Float32Array(60),s=[];for(let o=0;o<30;o++)if(i[o*2]=i[o*2+1]=1-o/29,o<29)s.push(o*2,o*2+1,o*2+2,o*2+1,o*2+3,o*2+2);t.setAttribute("position",new yt(n,3)),t.setAttribute("a",new yt(i,1)),t.setIndex(s);let r=new tt(t,new cn({glslVersion:vi,transparent:!0,depthWrite:!1,depthTest:!1,side:_t,uniforms:{uA:{value:0}},vertexShader:"in float a;out float va;void main(){va=a;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in float va;uniform float uA;out vec4 o;void main(){o=vec4(1.,.93,.76,va*va*.55*uA);}"}));r.frustumCulled=!1,r.renderOrder=39;let a=[];return{m:r,push(o,c,l){if(a.unshift(o.clone()),a.length>30)a.length=30;let h=ze(),u=ze(),d=ze(),p=0;for(let S=0;S<30;S++){let m=a[Math.min(S,a.length-1)],f=a[Math.min(S+1,a.length-1)],x=1-S/29;if(h.copy(m).applyMatrix4(c),d.copy(f).sub(m),S<6)p+=d.length();if(u.set(-d.y,d.x,0).normalize().multiplyScalar(.0065*Math.sin(Math.PI*Math.min(1,x*1.15))**.7*x),!isFinite(u.x))u.set(0,0,0);u.applyQuaternion(ut.quaternion),n.set([h.x+u.x,h.y+u.y,h.z+u.z,h.x-u.x,h.y-u.y,h.z-u.z],S*6)}t.attributes.position.needsUpdate=!0;let b=r.material.uniforms.uA;b.value+=(nn(p*9-.06)-b.value)*(1-Math.exp(-l*7))}}}function ey(){let t=new go(.16,1,1,48,1,!0).translate(0,.5,0),n=new tt(t,new cn({glslVersion:vi,transparent:!0,depthWrite:!1,side:_t,blending:Ha,uniforms:{uA:{value:0}},vertexShader:"out float vy,ve;void main(){vy=position.y;vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);ve=abs(dot(n,normalize(-p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:"precision highp float;in float vy,ve;uniform float uA;out vec4 o;void main(){o=vec4(vec3(1.,.86,.62)*uA*.16*ve*ve*smoothstep(0.,.10,vy)*(1.-smoothstep(.35,1.,vy)),1.);}"}));return n.renderOrder=38,n.frustumCulled=!1,n.aim=(i)=>{let s=n.material.uniforms.uA;s.value=i.be,n.visible=i.be>.01,n.position.set(i.lx,i.ly-i.lr*.8,i.lz),n.scale.set(i.lr*.8,17,i.lr*.8)},n}function Hp(e=".105,.25,.54",t=.86){let n=new Hn(2,2),i=new tt(n,new cn({glslVersion:vi,transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{uFilV:Ge.uFilV,uX:{value:0},uA:{value:1}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision highp float;uniform vec3 uFilV;uniform float uX,uA;out vec4 o;void main(){float y=uFilV.y-gl_FragCoord.y/uFilV.x-uFilV.z,x=gl_FragCoord.x/uFilV.x;o=vec4("+e+",uA*"+t.toFixed(2)+"*(1.-smoothstep(34.,84.,y))*smoothstep(uX-420.,uX+120.,x));}"}));return i.frustumCulled=!1,i.renderOrder=50,i}var Ch=!0;function Ko(){Ch=!0}function ty(){Ch=!1;let e=te+qn*2,t=Math.min(devicePixelRatio||1,at?1.6:2)*Eh.scale,n=[Math.floor(Gt*t),Math.floor(e*t)];if(ut.aspect=Gt/e,Qi.width!==n[0]||Qi.height!==n[1]||It.getPixelRatio()!==t)It.setPixelRatio(t),It.setSize(Gt,e,!1);Ge.uDrift.value=at?1.75:.95}var lm=0,Ph=0;for(let e of["touchstart","touchend","touchcancel"])addEventListener(e,(t)=>{lm=t.touches.length,Ph=performance.now()},{passive:!0});addEventListener("scroll",()=>{Ph=performance.now()},{passive:!0});var ln=0,Ss=2,ko=0,dr=0,ta="",Vp=!1,Wp=new Ne,ny=ze(0,.52,0),qp=ze(),gh=new Ue,hm=new wt,Xo=new yn,Xp=ze(),Oo=ze(),Ih=dt("header"),iy=dt("#tilt"),sy=dt("#way"),ca=-1e9,Yp=-1,jp="",ry=dt("#where");function Ah(e,t){let n=Uo.findLastIndex((h)=>+h.dataset.from<=e+.5);if(n!==Yp)Yp=n,Uo.forEach((h,u)=>u===n?h.setAttribute("aria-current","step"):h.removeAttribute("aria-current"));{let h=Uo[n],u=+h.dataset.of||1,d=nn(Math.round(e)-h.dataset.from+1,1,u),p=n?h.textContent+(u>1?`, ${d} of ${u}`:""):"Swipe or scroll";if(p!==jp)ry.textContent=jp=p,em.disabled=!n,tm.disabled=n===Uo.length-1}sy.classList.toggle("away",!at&&n===3||fr(e)>=0&&(!at||Ht||fr(e)===10&&Te.tall));let i=Math.abs(Ai(scrollY)-t);iy.classList.toggle("off",e>.4),qv.classList.toggle("off",e>.42);for(let h of Wv){let u=e>h.at-.42&&e<h.to+.42,d=u&&(h.on||!In||i<te*.3);if(d!==h.on)h.on=d,h.el.classList.toggle("on",d),h.el.classList.toggle("past",!d&&e>h.to)}let s=fr(e),r=fm=!Wn.matches&&t>Tt[0]&&t<Tt[1],a=scrollY+ri[14]-Lt[14]-t,o=r&&Math.abs(a)>.5?`translateY(${a.toFixed(1)}px)`:"";for(let h of Qp)if(h.style.transform!==o)h.style.transform=o;for(let h of am){let u=t+(at?66:0)-h.t,d=r&&!Ht&&u>0?Math.min(u,h.h+20).toFixed(0)+"px":"-20px";if(h.s!==d)h.s=d,h.el.style.setProperty("--cut",d)}$p.forEach((h,u)=>h.classList.toggle("off",In&&!(u&&!Wn.matches?r:s===Ho[u][0]&&(i<.5||Wn.matches||!h.classList.contains("off")&&i<te*.1))));let c=at?(Ht||Wn.matches)&&t>Te.list.t+24&&t<Tt[1]-24:t>Tt[0]+te*.92&&t<Tt[1]-20,l=t>hn[0]+te*.92&&t<oi&&(!at||Ht);Ih.toggleAttribute("data-hide",c||l||t>oi-te*.55&&t<oi+te*.14)}var um=()=>{let e=dt("#sound");if(e.getAttribute("aria-pressed")==="true")e.click();In=!1,Qi.classList.remove("on"),tn.classList.add("flat"),Ih.removeAttribute("data-hide")};Qi.addEventListener("webglcontextlost",um);function dm(e){if(requestAnimationFrame(dm),!In||document.hidden){ko=e;return}ua.update();let t=scrollY,n=li(t),i=Ai(t);if(tn.clientWidth===ur)sa=n;let s=Wn.matches,r=Math.min(.05,(e-ko)/1e3||.016);if(ko=e,Math.abs(i-ln)>te*3)ln=i;else{if(fr(n)>=0&&fr(li(ca))>=0)ln+=i-Ai(ca);let h=(i-ln)*(1-Math.exp(-r*8)),u=te*2.9*r;if(ln+=nn(h,-u,u),Math.abs(i-ln)<.05)ln=i}ca=t;let a=fr(n)>=0;Ah(n,s?i:ln);let o=ln;if(s){ln=i,o=ay(i);let h=o.toFixed(0)+"|"+Gt+te,u=o>Te.method.t-te*.3&&o<Te.solos.b+te*.2&&bn.pending(Math.round(pr(o))),d=Vp;if(Vp=u,h===ta&&!zo&&!u&&!d)return;if(!a&&ta&&h!==ta)Qi.animate([{opacity:0},{opacity:1}],{duration:200});ta=h,r=0}let c=xh();if(c)dr=1;else if(!s)dr=Math.min(1,dr+r/2.2),Ss+=r*ci(0,1,dr);zo=!1;let l=pr(o);if(s)Ti=0;else if(Ts?.v!==void 0)Ti=Ts.v-l;else if(Ji!==null){if(Ti=l+Ti+(Ji-l-Ti)*(1-Math.exp(-r*9))-l,Math.abs(l-Ji)<.004&&Math.abs(Ti)<.004||Math.abs(li(t)-Ms-Ji)>1.3)Ji=null}else Ti*=Math.exp(-r*9);if(!s&&!la.has("full")&&!c&&Eh.step(e,Math.abs(i-ln)<1))Ko();na(o,r)}function ay(e){let t=Te;if(e<t.method.t-te*.4)return 0;if(e<t.solos.t-te*.4)return t.method.t+te*[.05,.95,1.85][nn(Math.round((e-t.method.t)/te/.9),0,2)];if(e<t.inside.t-te*.3)return t.solos.t+te*(.3+Math.round(pr(e)));if(e<hn[0]+te*.2)return Vn+te*.35;if(e<hn[1])return e;if(e<t.year.t-te*.3)return hn[1];if(e<Tt[0]+te*.1)return t.year.t+te*(e<t.year.t+te*1.1?.62:1.5);if(e<Tt[1])return e;return t.end}var fm=!1;function Kp(e,t){let n=e.material.uniforms,i=Ih.hasAttribute("data-hide")?0:1,s=at&&!fm?Gt-(Ht?290:380):-150;n.uX.value=t?Bo(n.uX.value,s,1-Math.exp(-t*6)):s,n.uA.value+=(i-n.uA.value)*(t?1-Math.exp(-t*9):1),e.visible=n.uA.value>.01}function na(e,t){if(Ch)ty();let n=e>=Vn&&e<oi,i=n?yh:e<Vn?vh:om,s=Zv(i,e);kp.update(t,Ss,xh()),Wp.copy(kp.v).multiplyScalar(s.tl*ci(0,1,dr));let r=Wp;Ge.uTime.value=Ss,Ge.uGlow.value=s.gl,Ge.uExpo.value=s.ex,Ge.uFil.value.set(s.fa<0?Te.foot:s.fi*te,s.fa<0&&Ht?-1:te*(at?.22:.17),s.fa,at?Gt*.47:1e5),Ge.uFilV.value.set(It.getPixelRatio(),te+qn*2,qn),Ge.uTilt.value.copy(r),Ge.uSun.value.set(mh.x+r.x*.16,mh.y+r.y*.05,mh.z+r.x*.1).normalize();let a=te+qn*2,o=2*Math.atan(Math.tan(s.f*Math.PI/360)*a/te);ut.fov=o*180/Math.PI,ut.quaternion.copy(s.q),ut.position.set(s.x,s.y,s.z);let c=n?.34:s.S>.5?.7:1.5;Xp.set(r.x*c,-r.y*c*.45,0).applyQuaternion(s.q),ut.position.add(Xp),Xo.set(r.y*-.01*c,r.x*.03*(n?1:Math.min(1,c)),r.x*-.018),ut.quaternion.multiply(hm.setFromEuler(Xo)),ut.updateProjectionMatrix();let l=ut.projectionMatrix.elements;if(l[8]-=s.sx,l[9]-=s.sy*te/a,ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.updateMatrixWorld(),Ge.uSpot.value.set(s.lx,s.ly,s.lz,s.lr),Ge.uSpotA.value=n||s.S>.5?0:s.sa,Oo.set(s.lx,s.ly,s.lz).applyMatrix4(ut.matrixWorldInverse),Ge.uSpotV.value.set(Oo.x,Oo.y,Oo.z,s.lr),It.info.reset(),It.clear(),n){if(Pn.un.uCam.value.copy(ut.position),!Pn.un.uTxt.value)Pn.print(dt("#label"));Pn.un.uTx.value.x=$p[0].classList.contains("off")?1:0,Pn.un.uAir.value=1-.75*ci(hn[0]+te*.2,hn[0]+te*.7,e)*(1-ci(hn[1]-te*.1,hn[1]+te*.4,e)),Pn.place(...ra.lab),Kp(wh,t),It.render(aa,ut)}else{let h=nn(pr(e)+Ti,-.4,4.4),u=s.S;if(In&&h!==jo)nm(h);if(Ei.update({t:Ss,wake:[s.w0,s.w1,s.w2,s.w3],energy:s.en,tilt:r,bowing:s.bow*(1+.12*Math.sin(Ss*.8)),az:ra.long.az},t),ws.root.visible=e<Vn&&e>Te.method.t+te,bn.low=Ht,bn.aim(u>.5?1:0),ws.root.visible)ws.update(h,ci(.35,1,u),Ss,r,t,xh());if(In&&(t||Wn.matches))bn.prepare(nn(Math.round(h),0,4),!lm&&performance.now()-Ph>220&&Math.abs(Ai(scrollY)-ln)<2&&Math.abs(h-Math.round(h))<.02,ut);if(Ei.root.visible=!(u>.985),Ei.root.visible)bn.opening(Ss,s.w3,r,t);if(ai.root.visible=s.fl>.012,ai.un.uT.value=s.fl,ai.root.visible)ai.around(Ei,bn);ai.un.uMenu.value.set(1-2*(at||Gt>700?320:255)/Gt,(te-132)/(te+qn*2));let d=ai.un.uClear.value,p=1-2*Te.fb;if(d.set(at?-.46:0,(1+p)/2,at?Ht?.62:.56:1.45,(1-p)/2+.06),e>Te.programme.t-te*.6)d.w*=1-ci(Te.programme.t-te*.6,Te.programme.t-te*.1,e);let b=ra.long;if(Ki.root.visible=e>Tt[0]-te*.4&&e<Tt[1]+te*.2,Ki.root.visible)Ki.root.position.set(...b.pos),Ki.root.rotation.y=b.az,Ki.un.uR.value.set(b.x,b.y,b.w/2,b.h/2),Ki.un.uPx.value=1/b.pc;if(!at&&e>Tt[0]+te*1.08&&e<Tt[1]-te*1.08)Ei.root.visible=ai.root.visible=oa.visible=!1;else oa.visible=!0;oa.sort(ut.position),oy(s,r,t),Th.aim(s),Kp(Mh,t),It.render(wi,ut)}Zp.set({wake:[s.w0,s.w1,s.w2,s.w3],energy:s.en}),window.__i={near:bn.stops.map((h)=>h.state).join(""),...It.info.render,y:e,scale:Eh.scale,tilt:[+r.x.toFixed(2),+r.y.toFixed(2)]}}function oy(e,t,n){let i=ut.aspect,s=te/(te+qn*2),r=Math.tan(ut.fov*Math.PI/360),o=1-ci(0,1,e.bt)*(Wn.matches?1:ci(.12,.75,dr)),c=((at?.8:.66)-e.sx)*r*i,l=(-(at?.8:.72)-e.sy)*s*r;if($i.visible=qo.m.visible=o<.98,!$i.visible)return;let h=(at?.95:.8)*r*s/.52*(at?1:.92);if(Xo.set(-.55+t.y*.35,t.x*.25,.62-t.x*.62),gh.compose(ze(c+t.x*.05*r,l-o*r*1.1-t.y*.03,-1),hm.setFromEuler(Xo),ze(h,h,h)),$i.matrix.copy(ut.matrixWorld).multiply(gh),qp.copy(ny).applyMatrix4(gh),In)qo.push(qp,ut.matrixWorld,n||.016)}var ia=null;addEventListener("pointerdown",(e)=>{ia=[e.clientX,e.clientY,scrollY]},{passive:!0});addEventListener("pointerup",(e)=>{if(!ia||!In||e.target.closest("a,button")||Math.hypot(e.clientX-ia[0],e.clientY-ia[1])>9||Math.abs(scrollY-ia[2])>4||Wn.matches)return;let t=e.clientX/Gt*2-1,n=1-(e.clientY+qn)/(te+qn*2)*2;Zp.hit(Ei.beat(t,n,ut))},{passive:!0});async function cy(){try{await It.compileAsync(aa,ut),await document.fonts.ready,Pn.print(dt("#label"));for(let e of[Pn.un.uF.value,Pn.un.uTxt.value,ai.un.uPg.value])It.initTexture(e)}catch{}}var ur=0,bh=0,sa=0,Jp=()=>{_h(),Ko(),Pn?.print(dt("#label"))},Yo={"#hero":0,"#method":1,"#solos":4,"#inside":10,"#year":12,"#programme":14,"#list":14,"#contact":16};document.addEventListener("click",(e)=>{let t=e.target.closest?.('a[href^="#"]');if(!t||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||tn.classList.contains("flat")||!(t.hash in Yo))return;if(e.preventDefault(),history.replaceState(null,"",location.pathname+location.search+t.hash),ua.to(Lt[Yo[t.hash]]),t.hash==="#list"){let n=dt("#list");n.tabIndex=-1,n.focus({preventScroll:!0})}});async function ly(){if(_h(),location.hash in Yo){let e=()=>scrollTo({top:Lt[Yo[location.hash]],behavior:"instant"});e();let t=!0;for(let i of["touchstart","wheel","keydown","pointerdown"])addEventListener(i,()=>{t=!1},{once:!0,passive:!0});let n=()=>{if(t)_h(),e()};if(document.fonts.ready.then(n),document.readyState==="complete")setTimeout(n,60);else addEventListener("load",()=>setTimeout(n,60))}Ah(li(scrollY),Ai(scrollY)),nm(pr(Ai(scrollY))),ur=Gt,sa=li(scrollY),bh=innerHeight,addEventListener("resize",()=>{if(tn.clientWidth===ur&&Math.abs(innerHeight-bh)<150&&!at)return;let e=tn.clientWidth!==ur&&!tn.classList.contains("flat"),t=Math.min(Lt.length-2,sa|0),n=sa;if(ur=tn.clientWidth,bh=innerHeight,Jp(),e)scrollTo({top:Lt[t]+(n-t)*(Lt[t+1]-Lt[t]),behavior:"instant"})}),new ResizeObserver(()=>{if(Math.abs(Zi(dt("#contact")).b-Te.foot_)>1)Jp()}).observe(document.body),Wn.addEventListener("change",()=>{ta="",zo=!0}),addEventListener("scroll",()=>{if(In||tn.classList.contains("flat"))return;if(tn.clientWidth===ur)sa=li(scrollY);Ah(li(scrollY),Ai(scrollY))},{passive:!0});try{if(await $v(),tn.classList.contains("flat"))return;if(ln=Ai(scrollY),ca=scrollY,!la.has("poster")){let e=performance.now()+4e3;if(await bn.early(ut,()=>na(0,0),e),tn.classList.contains("flat"))return;if(await Promise.race([cy(),new Promise((t)=>setTimeout(t,Math.max(800,e-performance.now())))]),tn.classList.contains("flat"))return;for(let t of[...[0,1,2,3,4].map((n)=>()=>Te.solos.t+te*(.3+n)),()=>hn[0],()=>Te.year.t+te*1.6,()=>Te.end])if(na(t(),.016),await new Promise((n)=>setTimeout(n,40)),tn.classList.contains("flat"))return;ln=Ai(scrollY),ca=scrollY,na(ln,.016)}if(In=!0,Qi.classList.add("on"),ko=performance.now(),la.has("poster"))qn=Math.round(te*.13),Ko(),na(0,0),window.__still=Qi.toDataURL("image/png");else requestAnimationFrame(dm)}catch(e){console.warn("still picture only:",e.message),um()}}ly();
